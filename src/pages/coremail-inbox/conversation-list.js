import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { icon } from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import { renderCard } from '@text-to-ui/components-html/blocks/card'
import { choose, state, update } from './state.js'

export function listLeads(groups) {
  return groups.map(({lead, summary}) =>
    state.expandedThread === lead.id && !state.multi ? lead : summary)
}

function renderCardDetails(host, groups) {
  const messages = new Map(groups.flatMap(group => group.all.map(m => [m.id,m])))
  for (const card of host.querySelectorAll('[data-message-id]')) {
    const mail = messages.get(card.dataset.messageId)
    if (mail?.sender === '我') {
      card.querySelector('.tui-block-mail-card__sender').textContent = '赵博海'
    }
    const flag = card.querySelector('.is-important')
    if (flag) {
      flag.title = '旗标'
      flag.setAttribute('aria-label','旗标')
    }
    if (!mail?.highPriority) continue
    const top = card.querySelector('.tui-block-mail-card__top')
    let icons = top.querySelector('.tui-block-mail-card__status-icons')
    if (!icons) {
      icons = document.createElement('span')
      icons.className = 'tui-block-mail-card__status-icons'
      top.insertBefore(icons,top.querySelector('.thread-count'))
    }
    const priority = document.createElement('span')
    priority.className = 'tui-block-mail-card__status-icon'
    priority.title = '重要'
    priority.setAttribute('aria-label','重要')
    priority.innerHTML = icon('status/error','',{size:16})
    icons.insertBefore(priority,flag)
  }
}

export function decorateGroups(host, groups) {
  const byId = new Map(groups.map(group => [group.lead.id,group]))
  for (const card of host.querySelectorAll('[data-message-id]')) {
    const group = byId.get(card.dataset.messageId)
    if (!group || group.all.length < 2) continue
    const {lead, matches, all} = group
    const open = !state.multi && state.expandedThread === lead.id
    if (state.multi) {
      const input = card.querySelector('input')
      const count = matches.filter(m => state.checked.has(m.id)).length
      input.checked = count === matches.length
      input.indeterminate = count > 0 && !input.checked
      continue
    }
    const count = document.createElement('button')
    count.className = 'thread-count'
    count.dataset.expand = lead.id
    count.setAttribute('aria-label', (open ? '收起' : '展开') + '会话中的 ' + all.length + ' 封邮件')
    count.setAttribute('aria-expanded', String(open))
    count.innerHTML = render('badge',{label:String(all.length),tone:'info'})
    count.firstElementChild.insertAdjacentHTML('beforeend',
      icon(open ? 'navigation/chevron-up' : 'navigation/chevron-down','',{size:16}))
    count.insertAdjacentHTML("beforeend", `<span class="thread-detail-link" data-typography-role="body-s">${icon(open ? "navigation/chevron-up" : "navigation/chevron-down","",{size:16})}${open ? "收起会话组" : "展开会话组"}(${all.length})</span>`)
    count.dataset.countLabel = count.getAttribute("aria-label")
    card.append(count)
    const tag = '<span class="thread-own" data-typography-role="body-s">发件箱</span>'
    if (lead.sender === '我') card.querySelector('.tui-block-mail-card__top').insertAdjacentHTML('beforeend',tag)
    if (!open) {
      if (all.some(m => m.id === state.id)) {
        card.dataset.state = 'selected'
        card.setAttribute('aria-selected','true')
        card.classList.add('is-selected')
      }
      continue
    }
    const stack = document.createElement('div')
    stack.className = 'mail-thread-stack'
    card.replaceWith(stack)
    stack.append(card)
    for (const child of all) {
      if (child.id === lead.id) continue
      stack.insertAdjacentHTML('beforeend',renderCard({
        ...child, type:'mail', selected:child.id === state.id
      }))
      if (child.sender === '我') {
        stack.lastElementChild.querySelector('.tui-block-mail-card__top').insertAdjacentHTML('beforeend',tag)
      }
    }
  }
  renderCardDetails(host, groups)
}

export function selectFromList(host, element, id, groups) {
  const group = groups.find(g => g.all.some(m => m.id === id))
  if (!group) return
  const {lead, all, matches} = group
  if (state.multi) {
    const checked = new Set(state.checked)
    const remove = matches.every(mail => checked.has(mail.id))
    for (const mail of matches) {
      if (remove) checked.delete(mail.id)
      else checked.add(mail.id)
    }
    choose({ checked })
    return
  }
  const badge = element.closest('[data-expand]')
  const opened = state.expandedThread === lead.id
  const scroll = host.querySelector('.mail-scroll')
  const position = element.closest('[data-message-id]').getBoundingClientRect().top
  if (badge && opened) {
    choose({expandedThread:null})
  } else {
    const mail = all.find(m => m.id === id)
    if (mail.folder === '草稿箱') {
      choose({id, editor:mail.draft, expandedThread:null})
      return
    }
    // Opening an unread result may remove its row, but keep the reader on this message.
    mail.unread = false
    update({id, expandedThread:(badge || opened) && all.length > 1 ? lead.id : null})
  }
  const nextScroll = host.querySelector('.mail-scroll')
  const next = [...nextScroll.querySelectorAll('[data-message-id]')].find(el => el.dataset.messageId === id)
  if (next && scroll !== nextScroll) {
    nextScroll.scrollTop += next.getBoundingClientRect().top - position
    if (badge) next.querySelector('[data-expand]')?.focus({preventScroll:true})
  }
}
