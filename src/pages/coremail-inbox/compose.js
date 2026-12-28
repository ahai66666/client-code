import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { accounts, state, choose, reset, update, escape as esc } from './state.js'
import { toolbar, bindFormatting } from './formatting.js'

let signature = '鸿蒙电脑办公'
const removed = new Set()
const button = (op, label, variant, icon) =>
  '<span data-op="' +
  op +
  '">' +
  render('button', { label, variant, mode: icon ? 'icon-text' : 'text', icon }) +
  '</span>'
const attachments = ['添加本地附件', '添加云空间文件', '大附件管理', '上传到云空间']
const policies = ['无限访问', '全员不可转发', '全员可转发', '全员只读', '全员可编辑', '全员可打印']
function dropdown(op, label, iconName, menuItems) {
  return (
    '<div data-op="' +
    op +
    '">' +
    render('button', {
      mode: 'icon-text-dropdown',
      variant: 'secondary-neutral',
      label,
      iconName,
      menuItems
    }) +
    '</div>'
  )
}
function actions() {
  return (
    '<div class="compose-actions"><div>' +
    button('send', '发送', 'primary', 'navigation/sent') +
    button('draft', '保存', 'secondary-neutral', 'action/save') +
    dropdown('attach', '附件', 'object/attachment', attachments) +
    dropdown('encrypt', '加密', 'action/mark-important', policies) +
    '</div><div>' +
    button('check', '检查收件人', 'ghost', 'navigation/contacts') +
    '<div data-op="signature">' +
    render('button', {
      mode: 'split-dropdown',
      label: '签名',
      iconName: 'action/rename',
      menuItems: ['鸿蒙电脑办公', '不使用签名', '签名管理']
    }) +
    '</div>' +
    '<div data-op="more">' +
    render('button', { mode: 'icon', variant: 'ghost', icon: 'action/more', label: '更多' }) +
    '<div class="compose-more" hidden>' +
    render('dropdown-menu', { panelOnly: true, items: ['定时发送', '标头栏设置'] }) +
    '</div></div></div></div>'
  )
}

export function drawEditor(host, d, contacts, editor) {
  const doc = host.ownerDocument
  const template = doc.createElement('template')
  template.innerHTML = render('semi-modal', {
    id: 'compose-layer',
    title: '新建邮件',
    size: 'xl',
    mode: 'modal',
    open: true
  })
  const layer = template.content.querySelector('[data-overlay-id]')
  const dialog = layer.querySelector('[role=dialog]')
  dialog.removeAttribute('onkeydown')
  dialog.removeAttribute('aria-describedby')
  dialog.removeAttribute('aria-labelledby')
  dialog.setAttribute('aria-label', '新建邮件')
  const leadingSelect = accounts.length > 1 ? { items: accounts, value: d.from || state.account } : null
  const title = render('titlebar', {
    layout: 'standalone',
    size: 'small',
    label: '新建邮件',
    leadingSelect
  })
  const content =
    '<div class="compose-grid">' +
    actions() +
    '<div class="compose-fields"></div><div class="compose-files"></div>' +
    '<div class="format-bar" role="toolbar" aria-label="正文格式">' +
    toolbar() +
    '</div>' +
    '<div class="compose-body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="正文" data-typography-role="body-l"></div>' +
    '<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden><input type="color" hidden><input type="file" data-attachments multiple hidden>' +
    '<div role="status" class="notice"></div></div>'
  dialog.innerHTML =
    '<div class="compose-window">' + editor.render({ slots: { titlebar: title, content } }) + '</div>'
  const find = (q) => dialog.querySelector(q)
  // Standalone Titlebar-S inserts a default logo when the account selector is absent.
  if (!leadingSelect) find('[data-slot=leading] > [data-slot=logo]')?.remove()
  const fields = find('.compose-fields')
  for (const [key, label] of [
    ['to', '收件人'],
    ['cc', '抄　送'],
    ['bcc', '密　送'],
    ['subject', '主　题']
  ]) {
    fields.insertAdjacentHTML('beforeend', render('form-field', { label, layout: 'inline' }))
    const row = fields.lastElementChild,
      subject = key === 'subject'
    if (subject) row.dataset.subject = ''
    else row.dataset.address = key
    const options = subject
      ? {
          variant: 'underline-text',
          value: d.subject,
          trailingSelect: {
            items: ['普通', '重要', '紧急'],
            value: d.priority || '普通',
            surface: 'gray',
            size: 'small'
          }
        }
      : {
          variant: 'underline-people',
          tags: d[key] || [],
          contacts: contacts.filter((c) => !removed.has(c.name)),
          contactMenuTitle: '最近联系人',
          footerItems: [{ label: '从通讯录选择', icon: 'navigation/contacts' }]
        }
    row.querySelector('[data-slot=control]').innerHTML = render('input', {
      ...options,
      label: label.replace('　', ''),
      showLabel: false,
      placeholder: ''
    })
  }
  find('[data-op=signature] [role=menu]').lastElementChild.insertAdjacentHTML(
    'beforebegin',
    '<div class="signature-divider" role="separator"></div>'
  )
  const more = find('.compose-more'),
    trigger = find('[data-op=more] button')
  trigger.setAttribute('aria-haspopup', 'menu')
  const setMore = (open) => {
    more.hidden = !open
    more.firstElementChild.hidden = !open
    trigger.setAttribute('aria-expanded', String(open))
  }
  setMore(false)
  const body = find('.compose-body'),
    notice = find('.notice')
  const notify = (text) => (notice.textContent = text)
  if (d.html) body.innerHTML = d.html
  else body.textContent = d.body || ''
  const files = [...(d.files || [])]
  function listFiles() {
    find('.compose-files').innerHTML = files
      .map((f, i) => button('remove-' + i, f.name + ' ×', 'ghost'))
      .join('')
  }
  listFiles()
  const picker = find('[data-attachments]')
  picker.onchange = () => {
    if (!picker.files.length) return
    for (const file of picker.files)
      files.push({ name: file.name, size: Number((file.size / 1048576).toFixed(4)) })
    picker.value = ''
    listFiles()
    dirty = true
    notify('离线演示，仅记录附件名称和大小')
  }
  let policy = d.policy || policies[0]
  function syncEncryption() {
    for (const option of dialog.querySelectorAll('[data-op=encrypt] [role=menuitem]')) {
      const active = option.textContent === policy
      option.setAttribute('aria-current', String(active))
      option.classList.toggle('current-policy', active)
    }
  }
  syncEncryption()
  host.querySelector('#compose-layer')?.remove()
  host.append(layer)
  bindFormatting(dialog, body, notify)
  dialog.focus()
  // Constrain suggestions to the visible editor, keeping the footer reachable.
  function fitContacts(e) {
    const panel = e.target.closest('[data-address]')?.querySelector('[role=listbox]')
    if (!panel) return
    requestAnimationFrame(() => {
      if (panel.hidden || !panel.isConnected) return
      const available = dialog.getBoundingClientRect().bottom - panel.getBoundingClientRect().top
      panel.style.maxHeight = 'min(55vh, ' + Math.max(0, available) + 'px)'
    })
  }
  dialog.addEventListener('focusin', fitContacts)
  dialog.addEventListener('click', fitContacts)
  dialog.addEventListener('recentcontactremove', (e) => {
    removed.add(e.detail.value)
    for (const row of dialog.querySelectorAll('[data-contact-row]'))
      if (row.dataset.optionValue === e.detail.value) row.remove()
  })
  function addresses(key) {
    const group = find('[data-address="' + key + '"]')
    const typed = group
      .querySelector('input')
      .value.trim()
      .split(/[,，;；]+/)
      .map((x) => x.trim())
      .filter(Boolean)
    return [
      ...new Set(
        [...group.querySelectorAll('[data-tag-value]')].map((x) => x.dataset.tagValue).concat(typed)
      )
    ]
  }
  function snapshot() {
    return {
      ...d,
      files,
      policy,
      encrypted: policy !== policies[0],
      from: find('[data-slot=leading-select] [data-slot=value]')?.textContent || state.account,
      priority: find('[data-subject] [data-slot=trailing] [data-slot=value]').textContent,
      to: addresses('to'),
      cc: addresses('cc'),
      bcc: addresses('bcc'),
      subject: find('[data-subject] input').value.trim(),
      body: body.innerText,
      html: body.innerHTML
    }
  }
  function useSignature(on) {
    body.querySelector('[data-signature]')?.remove()
    if (on)
      body.insertAdjacentHTML('beforeend', '<div data-signature><br>--<br>' + esc(signature) + '</div>')
  }
  function close() {
    if (dirty && !window.confirm('放弃本次编辑并关闭写邮件窗口？')) return
    update({ editor: null })
  }
  let dirty = false
  dialog.addEventListener('input', () => (dirty = true))
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[role=option],[data-remove-tag]')) dirty = true
  })
  dialog.onkeydown = (e) => {
    if (e.key !== 'Escape') return
    if (!more.hidden) {
      setMore(false)
      return
    }
    if (!find('[aria-expanded=true]')) close()
  }
  dialog.onclick = (e) => {
    const target = e.target,
      op = target.closest('[data-op]')?.dataset.op
    const item = target.closest('[role=menuitem]')?.textContent.trim()
    const control = target.closest('[data-slot=titlebar-action]')?.dataset.action
    if (trigger.contains(target)) {
      const open = more.hidden
      requestAnimationFrame(() => setMore(open))
      return
    }
    if (target.closest('[data-op=signature] [aria-haspopup], [data-subject] [aria-haspopup]')) {
      const panel = target
        .closest('[data-op], [data-subject]')
        .querySelector('[role=menu], [role=listbox]')
      requestAnimationFrame(() => {
        for (const prop of ['left', 'right', 'inset-inline-start', 'inset-inline-end'])
          panel.style.removeProperty(prop)
        panel.dataset.align = 'end'
      })
    }
    setMore(false)
    if (control === 'close') return close()
    if (control === 'maximize') {
      const wide = dialog.classList.toggle('compose-wide')
      layer.classList.toggle('compose-full', wide)
      return
    }
    if (control === 'minimize' || op === 'draft' || op === 'send')
      return save(dialog, snapshot(), op === 'send')
    if (target.closest('[data-contact-footer]')) {
      const key = target.closest('[data-address]').dataset.address
      const values = snapshot()
      const choice = window.prompt(
        '从通讯录选择，输入序号（可用逗号分隔）\n' +
          contacts.map((c, i) => i + 1 + ' · ' + c.name + ' ' + c.email).join('\n')
      )
      if (choice) {
        const chosen = choice
          .split(/[,，、 ]+/)
          .map((i) => contacts[Number(i) - 1]?.name)
          .filter(Boolean)
        if (chosen.length) {
          values[key] = [...new Set([...values[key], ...chosen])]
          update({ editor: values })
        }
      }
      return
    }
    if (op === 'check') {
      const list = ['to', 'cc', 'bcc'].flatMap(addresses)
      const invalid = list.filter((x) => x.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))
      notify(
        !addresses('to').length
          ? '请先填写收件人'
          : invalid.length
            ? '请检查邮箱地址 ' + invalid.join('、')
            : new Set(list).size !== list.length
              ? '存在重复收件人'
              : '已检查 ' + list.length + ' 位收件人（离线）'
      )
    }
    if (op === 'attach' || op === 'encrypt') {
      const group = target.closest('[data-op]')
      const panel = group.querySelector('[role=menu]')
      if (!item) {
        requestAnimationFrame(() => {
          if (panel.hidden) return
          const bounds = dialog.getBoundingClientRect()
          const rect = panel.getBoundingClientRect()
          if (rect.right > bounds.right && panel.dataset.align === 'start') {
            for (const prop of ['left', 'right', 'inset-inline-start', 'inset-inline-end'])
              panel.style.removeProperty(prop)
            panel.dataset.align = 'end'
          }
          panel.style.maxHeight =
            Math.max(0, Math.min(bounds.bottom, window.innerHeight) - rect.top - 8) + 'px'
          panel.style.overflowY = 'auto'
        })
        return
      }
      // The shared dropdown replaces its label after selection. Keep action names stable.
      const label = group.querySelector('[data-slot=label]')
      requestAnimationFrame(() => (label.textContent = op === 'attach' ? '附件' : '加密'))
      if (op === 'encrypt') {
        policy = item
        syncEncryption()
        notify('离线演示，已设为「' + policy + '」')
        dirty = true
      } else if (item === attachments[0]) picker.click()
      else notify('离线演示，暂不支持「' + item + '」')
      return
    }
    if (op?.startsWith('remove-')) {
      files.splice(Number(op.slice(7)), 1)
      listFiles()
      dirty = true
    }
    if (op === 'signature' && !target.closest('[aria-haspopup]')) {
      if (item === '签名管理') {
        const text = window.prompt('鸿蒙电脑办公 · 编辑签名', signature)
        if (!text?.trim()) return
        signature = text.trim()
        if (!body.querySelector('[data-signature]')) return
      }
      useSignature(item !== '不使用签名')
      dirty = true
    }
    if (item === '定时发送') notify('离线演示暂不支持定时发送，可先保存草稿')
    if (item === '标头栏设置') {
      const rows = [find('[data-address=cc]'), find('[data-address=bcc]')]
      if (addresses('cc').length || addresses('bcc').length)
        return notify('已填写抄送或密送，保留标头栏')
      for (const row of rows) row.hidden = !row.hidden
    }
  }
}

function save(host, values, send) {
  if (send && !values.to.length) {
    host.querySelector('.notice').textContent = '请先填写收件人'
    return
  }
  if (send && !values.subject) {
    host.querySelector('.notice').textContent = '请填写邮件主题'
    return
  }
  const folder = send ? '已发送' : '草稿箱',
    mailId = values.mailId || 'local-' + Date.now()
  const message = {
    from: values.from,
    encrypted: values.encrypted,
    policy: values.policy,
    priority: values.priority,
    important: values.priority !== '普通',
    bcc: values.bcc,
    html: values.html,
    id: mailId,
    files: values.files,
    attachmentCount: values.files?.length,
    hasAttachment: !!values.files?.length,
    folder,
    sender: '我',
    author: '我',
    subject: values.subject || '（无主题）',
    preview: values.body.slice(0, 80),
    body: values.body,
    group: '今天',
    time: '刚刚',
    stamp: new Date().toLocaleString('sv-SE').slice(0, 16),
    recipients: values.to.join('　') || '未填写',
    cc: values.cc.join('　'),
    draft: send ? null : { ...values, mailId }
  }
  const source = state.rows.find((m) => m.id === values.source)
  if (send && source && values.mode === 'forward') source.forwarded = true
  const doc = host.ownerDocument,
    bar = doc.querySelector('[type=search]')
  doc.querySelector('[data-scope-option]')?.click()
  bar.value = ''
  bar.dispatchEvent(new Event('input', { bubbles: true }))
  choose({
    ...reset,
    editor: null,
    rows: [message, ...state.rows.filter((m) => m.id !== mailId)],
    folder,
    id: mailId
  })
}
