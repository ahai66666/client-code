import { avatarState } from '../../../components/_runtime/packages/components-html/src/avatar/index.js'
import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { renderIconButtonGroup } from '@text-to-ui/components-html/blocks/icon-button-group'
import { readDirectory, addGroup, addContact, deleteContacts } from '../../api/contacts.js'
import { act, update, escape as esc } from './state.js'
import { settingRow } from './list-item.js'

const fields = {
  email: '电子邮箱', phone: '手机号码', tel: '办公电话', department: '部门',
  title: '职位', address: '办公地址', group: '所属分组', notes: '备注'
}
let book = readDirectory()
let current = book.rows[0]
let query = ''
let resetScroll = false
let multi = false
const selected = new Set()

function reload(group = book.group, id = current?.id, index = 0) {
  book = readDirectory(group, query)
  current = book.rows.find(row => row.id === id) || book.rows[Math.min(index, book.rows.length - 1)]
  selected.clear()
  update({})
}

function switchGroup(group, id = null) {
  query = ''
  resetScroll = true
  multi = false
  reload(group, id)
}

function remove(ids) {
  const index = book.rows.slice(0, book.rows.indexOf(current)).filter(row => !ids.has(row.id)).length
  deleteContacts(ids)
  multi = false
  reload(book.group, current?.id, index)
}

export function directoryOptions() {
  return {
    primaryAction: { label: '新建联系人' },
    groups: [{
      label: '个人通讯录',
      items: [
        ...book.items.map(item => ({ ...item, selected: item.label === book.group, icon: 'navigation/contacts' })),
        { label: '新建组', icon: 'action/add' }
      ]
    }]
  }
}

export function directoryClick(event, pane) {
  const button = event.target.closest('button')
  if (!button) return
  if (button.getAttribute('aria-label') === '新建联系人') return openForm(pane, false)
  if (!button.matches('[data-component="sidebar"]')) return
  const group = button.closest('[data-block="collapsible-navigation-group"], [data-nav-group-items]')
  const index = [...group.querySelectorAll('[data-component="sidebar"]')].indexOf(button)
  if (index === book.items.length) openForm(pane, true)
  else if (book.items[index]) switchGroup(book.items[index].label)
}

function openForm(pane, groupOnly) {
  const box = pane.ownerDocument.createElement('dialog')
  box.className = 'cm-dialog contact-dialog'
  const title = groupOnly ? '新建组' : '新建联系人'
  box.setAttribute('aria-label', title)
  const inputs = groupOnly ? { name: '组名' } : { name: '姓名', ...fields }
  box.innerHTML = `<form class="u-type-body-m"><strong class="u-type-title-s">${title}</strong>
    ${Object.entries(inputs).map(([key, label]) => {
      if (key === 'group') return '<label>所属分组<input readonly value="' + esc(book.group) + '"></label>'
      const required = key === 'name' || key === 'email'
      return `<label>${label}${required ? ' *' : ''}<input name="${key}" type="${key === 'email' ? 'email' : 'text'}"
        maxlength="${key === 'name' ? 32 : 160}" ${required ? 'required' : ''}></label>`
    }).join('')}
    <footer>${render('button', { label: '取消', variant: 'ghost' })}
    ${render('button', { label: '保存', variant: 'primary' })}</footer></form>`
  const form = box.querySelector('form')
  const [cancel, save] = form.querySelectorAll('button')
  cancel.type = 'button'
  cancel.onclick = () => box.close()
  save.type = 'submit'
  const name = form.elements.namedItem('name')
  name.oninput = () => name.setCustomValidity('')
  form.onsubmit = event => {
    event.preventDefault()
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]))
    if (!values.name || (groupOnly && !addGroup(values.name))) {
      name.setCustomValidity(values.name ? '请使用其他组名' : '请输入' + inputs.name)
      name.reportValidity()
      return
    }
    box.close()
    if (groupOnly) switchGroup(values.name)
    else switchGroup(book.group, addContact(values, book.group))
  }
  box.onclose = () => box.remove()
  pane.ownerDocument.body.append(box)
  box.showModal()
}

export function contactTitle(root) {
  const search = root.ownerDocument.createElement('span')
  const actions = root.ownerDocument.createElement('div')
  actions.className = 'contact-actions'
  search.className = 'contact-search'
  search.innerHTML = render('search', { variant: 'default', placeholder: '搜索联系人' })
  const input = search.querySelector('input')
  const clear = search.querySelector('[data-slot="clear"]')
  let mailSearch, mailActions
  input.oninput = () => {
    resetScroll = true
    query = input.value
    reload()
  }
  clear.onclick = () => {
    input.value = ''
    input.oninput()
    input.focus()
  }
  actions.onclick = event => {
    const button = event.target.closest('button')
    if (!button || !current) return
    if (button === actions.firstElementChild) remove(new Set([current.id]))
    else act('do-compose', current.email)
  }
  return active => {
    if (!active) {
      if (search.isConnected) {
        search.replaceWith(mailSearch)
        actions.replaceWith(mailActions)
        query = ''
        multi = false
        selected.clear()
        book = readDirectory()
        current = book.rows[0]
      }
      return
    }
    if (!search.isConnected) {
      mailSearch = root.querySelector('[data-tui-behavior="do-search"]')
      mailActions = root.querySelector('[data-block="titlebar-action-overflow"]')
      mailSearch.replaceWith(search)
      mailActions.replaceWith(actions)
    }
    if (input.value !== query) input.value = query
    clear.hidden = !query
    const button = (label, icon) => render('button', {
      label, icon, variant: 'ghost', mode: 'icon-text', disabled: !current
    })
    actions.innerHTML = button('删除联系人', 'action/delete') + button('写信', 'navigation/sent')
  }
}

function checkbox(label, checked, disabled = false) {
  return render('checkbox', { label: '', description: '', ariaLabel: label, checked, disabled })
}

export function renderContacts(host) {
  const count = selected.size
  const all = multi ? checkbox('全选', count > 0 && count === book.rows.length, !book.rows.length) : ''
  const actions = renderIconButtonGroup({
    size: 'standard', ariaLabel: '联系人列表操作',
    items: [
      multi ? { id: 'batch', label: '批量删除', icon: 'action/delete', disabled: !count }
        : { id: 'refresh', label: '刷新', icon: 'action/refresh' },
      { id: 'multi', label: multi ? '取消多选' : '多选', icon: 'action/multi-select' }
    ]
  })
  const cards = book.rows.map(row => {
    const active = multi ? selected.has(row.id) : current === row
    return `<div class="person" data-person="${row.id}" role="button" tabindex="0" aria-pressed="${active}">
      ${multi ? checkbox('选择 ' + row.name, active) : ''}
      ${avatarState(row)}
      <div><strong data-typography-role="body-l">${esc(row.name)}</strong>
      <div data-typography-role="body-m">${esc(row.email)}</div></div></div>`
  })
  const top = host.querySelector('.contact-list-scroll')?.scrollTop || 0
  host.innerHTML = `<div class="mail-line"><div class="mail-heading">${all}
    <strong data-typography-role="title-s">${multi ? '已选择 ' + count + ' 位' : esc(book.group)}</strong>
    </div>${actions}</div><div class="contact-list-scroll">${cards.join('') || (query ? '未找到匹配的联系人' : '暂无联系人')}</div>`
  host.querySelector('.contact-list-scroll').scrollTop = resetScroll ? 0 : top
  resetScroll = false
  host.querySelector('[data-action="multi"]').setAttribute('aria-pressed', String(multi))
  if (multi) host.querySelector('.mail-heading input').indeterminate = count > 0 && count < book.rows.length
}

export function contactClick(event) {
  const target = event.target
  if (target.closest('label') && !target.matches('input')) return
  const action = target.closest('[data-action]')?.dataset.action
  if (action === 'refresh') return reload()
  if (action === 'batch' && selected.size) return remove(selected)
  if (action === 'multi') {
    multi = !multi
    selected.clear()
  } else if (target.matches('.mail-heading input')) {
    selected.clear()
    if (target.checked) book.rows.forEach(row => selected.add(row.id))
  } else {
    const id = target.closest('[data-person]')?.dataset.person
    if (!id) return
    if (!multi) current = book.rows.find(row => row.id === id)
    else if (selected.has(id)) selected.delete(id)
    else selected.add(id)
  }
  update({})
}

export function contactDetail() {
  if (!current) return '<p data-typography-role="body-l">暂无联系人详情</p>'
  const subtitle = [current.title, current.department].filter(Boolean).join(' · ')
  const rows = Object.entries(fields).map(([key, label]) =>
    settingRow(label, '', '<span class="contact-value" title="' + esc(current[key]) + '" data-typography-role="body-l">' +
      esc(current[key] || '—') + '</span>', false))
  return `<div class="contact-profile">${avatarState(current)}
    <div><strong data-typography-role="title-m">${esc(current.name)}</strong>
    <div data-typography-role="body-m">${esc(subtitle)}</div></div></div>
    <div class="settings-card contact-fields">${rows.join('')}</div>`
}
