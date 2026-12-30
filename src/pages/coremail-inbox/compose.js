import { quoteMarkup, toggleQuote } from './conversation-reader.js'
import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { composeActionIcons } from './mail-icons.js'
import { accounts, state, choose, grouped, reset, update, escape as esc } from './state.js'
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
    render('dropdown-menu', {
      panelOnly: true,
      items: [
        { label: '定时发送', icon: 'field/clock' },
        { label: '标头栏设置', icon: 'action/settings' }
      ]
    }) +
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
    label: ({reply:'回复','reply-all':'回复全部',forward:'转发'})[d.mode] || '新建邮件',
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
    '<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden><input type="file" data-attachments multiple hidden>' +
    '<div role="status" class="notice"></div></div>'
  dialog.innerHTML =
    '<div class="compose-window">' +
    editor.render({ slots: { titlebar: title, content } }) +
    '</div>' +
    ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']
      .map((dir) => `<div class="compose-resize compose-resize--${dir}" data-resize="${dir}" aria-hidden="true"></div>`)
      .join('')
  const find = (q) => dialog.querySelector(q)
  const swapActionIcon = (op, markup) => {
    const svg = find(`[data-op="${op}"] [data-slot="icon"] svg`)
    if (svg) svg.outerHTML = markup
  }
  for (const [op, icon] of Object.entries(composeActionIcons)) swapActionIcon(op, icon)
  // Standalone Titlebar-S inserts a default logo when the account selector is absent.
  if (!leadingSelect) find('[data-slot=leading] > [data-slot=logo]')?.remove()
  const fields = find('.compose-fields')
  fields.insertAdjacentHTML(
    'beforebegin',
    '<div class="compose-fields-summary" hidden>' +
      '<span class="compose-fields-summary__text" data-typography-role="body-m"></span>' +
      render('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'navigation/chevron-up',
        label: '展开收件人信息',
        extraAttrs: ' data-toggle-fields aria-expanded="false"'
      }) +
      '</div>'
  )
  const summaryRow = find('.compose-fields-summary')
  const summaryText = find('.compose-fields-summary__text')
  const formatRecipientSummary = () => {
    const all = [...new Set([...addresses('to'), ...addresses('cc'), ...addresses('bcc')])]
    if (!all.length) return '未填写收件人'
    return `${all.slice(0, 3).join('、')} 等 ${all.length} 位收件人`
  }
  const setFieldsCollapsed = (collapsed) => {
    dialog.classList.toggle('is-fields-collapsed', collapsed)
    fields.hidden = collapsed
    summaryRow.hidden = !collapsed
    if (collapsed) summaryText.textContent = formatRecipientSummary()
    dialog.querySelectorAll('[data-toggle-fields]').forEach((btn) => {
      btn.setAttribute('aria-expanded', String(!collapsed))
      btn.setAttribute('aria-label', collapsed ? '展开收件人信息' : '收起收件人信息')
      btn.classList.toggle('is-rotated', collapsed)
    })
  }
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
  const toRow = find('[data-address="to"]')
  if (toRow) {
    toRow.insertAdjacentHTML(
      'beforeend',
      render('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'navigation/chevron-up',
        label: '收起收件人信息',
        className: 'compose-fields-toggle',
        extraAttrs: ' data-toggle-fields aria-expanded="true"'
      })
    )
  }
  const body = find('.compose-body'),
    notice = find('.notice')
  const notify = (text) => (notice.textContent = text)
  if (d.html) body.innerHTML = d.html
  else body.textContent = d.body || ''
  if (d.quoteId) {
    body.insertAdjacentHTML('afterend',quoteMarkup(d,true))
    const quote = find('.quote-area')
    if (quote) quote.onclick = event => {
      if (!event.target.closest('[data-op]')) return
      event.stopPropagation()
      toggleQuote(event.target)
    }
  }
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
  function hasUnsavedContent() {
    if (dirty) return true
    const s = snapshot()
    const bodyClone = body.cloneNode(true)
    bodyClone.querySelector('[data-signature]')?.remove()
    return Boolean(
      s.subject ||
        s.to.length ||
        s.cc.length ||
        s.bcc.length ||
        s.files.length ||
        bodyClone.textContent.trim()
    )
  }
  function openCloseConfirm() {
    if (dialog.querySelector('.compose-confirm')) return
    const overlay = doc.createElement('div')
    overlay.className = 'compose-confirm'
    overlay.setAttribute('role', 'presentation')
    overlay.innerHTML =
      '<div class="tui-dialog__panel compose-confirm__panel" role="dialog" aria-modal="true" aria-labelledby="compose-confirm-title">' +
      '<h2 id="compose-confirm-title" class="compose-confirm__title" data-typography-role="title-s">关闭前保存草稿吗？</h2>' +
      '<p class="compose-confirm__desc" data-typography-role="body-l">邮件有未保存的修改。选择“取消”将放弃这些修改并关闭写信窗口。</p>' +
      '<div class="compose-confirm__actions">' +
      render('button', { label: '保存草稿', variant: 'primary', mode: 'text', extraAttrs: ' data-confirm="save"' }) +
      render('button', { label: '继续编辑', variant: 'secondary', mode: 'text', extraAttrs: ' data-confirm="keep"' }) +
      render('button', { label: '取消', variant: 'secondary', mode: 'text', extraAttrs: ' data-confirm="discard"' }) +
      '</div></div>'
    overlay.addEventListener('click', (event) => {
      event.stopPropagation()
      const action = event.target.closest('[data-confirm]')?.dataset.confirm
      if (action === 'save') {
        overlay.remove()
        save(dialog, snapshot(), false)
      } else if (action === 'keep') {
        overlay.remove()
      } else if (action === 'discard') {
        overlay.remove()
        update({ editor: null })
      }
    })
    dialog.append(overlay)
    overlay.querySelector('[data-confirm="save"]')?.focus()
  }
  function close() {
    if (hasUnsavedContent()) {
      openCloseConfirm()
      return
    }
    update({ editor: null })
  }
  let dirty = false
  dialog.addEventListener('input', () => (dirty = true))
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[role=option],[data-remove-tag]')) dirty = true
  })
  dialog.onkeydown = (e) => {
    if (e.key !== 'Escape') return
    const confirmOverlay = dialog.querySelector('.compose-confirm')
    if (confirmOverlay) {
      confirmOverlay.remove()
      return
    }
    if (!more.hidden) {
      setMore(false)
      return
    }
    if (!find('[aria-expanded=true]')) close()
  }
  let savedBounds = null
  let resizing = null
  const onResizeMove = (event) => {
    if (!resizing) return
    const { dir, startX, startY, startLeft, startTop, startW, startH } = resizing
    const dx = event.clientX - startX
    const dy = event.clientY - startY
    const vw = doc.defaultView?.innerWidth || 1440
    const vh = doc.defaultView?.innerHeight || 900
    const minW = Math.min(560, vw)
    const minH = Math.min(420, vh)
    let left = startLeft
    let top = startTop
    let width = startW
    let height = startH
    if (dir.includes('e')) {
      width = Math.min(Math.max(startW + dx, minW), vw - startLeft)
    }
    if (dir.includes('w')) {
      const maxW = startLeft + startW
      width = Math.min(Math.max(startW - dx, minW), maxW)
      left = startLeft + (startW - width)
    }
    if (dir.includes('s')) {
      height = Math.min(Math.max(startH + dy, minH), vh - startTop)
    }
    if (dir.includes('n')) {
      const maxH = startTop + startH
      height = Math.min(Math.max(startH - dy, minH), maxH)
      top = startTop + (startH - height)
    }
    dialog.style.left = `${Math.round(left)}px`
    dialog.style.top = `${Math.round(top)}px`
    dialog.style.width = `${Math.round(width)}px`
    dialog.style.height = `${Math.round(height)}px`
  }
  const onResizeEnd = () => {
    if (!resizing) return
    resizing = null
    dialog.classList.remove('is-resizing')
    doc.removeEventListener('pointermove', onResizeMove)
    doc.removeEventListener('pointerup', onResizeEnd)
    doc.removeEventListener('pointercancel', onResizeEnd)
  }
  dialog.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('[data-resize]')
    if (!handle || dialog.classList.contains('compose-wide')) return
    event.preventDefault()
    event.stopPropagation()
    const rect = dialog.getBoundingClientRect()
    dialog.classList.add('is-resized', 'is-resizing')
    dialog.style.position = 'fixed'
    dialog.style.margin = '0'
    dialog.style.maxWidth = 'none'
    dialog.style.maxHeight = 'none'
    dialog.style.left = `${Math.round(rect.left)}px`
    dialog.style.top = `${Math.round(rect.top)}px`
    dialog.style.width = `${Math.round(rect.width)}px`
    dialog.style.height = `${Math.round(rect.height)}px`
    resizing = {
      dir: handle.dataset.resize,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left,
      startTop: rect.top,
      startW: rect.width,
      startH: rect.height
    }
    doc.addEventListener('pointermove', onResizeMove)
    doc.addEventListener('pointerup', onResizeEnd)
    doc.addEventListener('pointercancel', onResizeEnd)
  })
  dialog.onclick = (e) => {
    const target = e.target,
      op = target.closest('[data-op]')?.dataset.op
    const item = target.closest('[role=menuitem]')?.textContent.trim()
    if (target.closest('[data-toggle-fields]')) {
      setFieldsCollapsed(!dialog.classList.contains('is-fields-collapsed'))
      return
    }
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
      e.stopPropagation()
      const wide = dialog.classList.toggle('compose-wide')
      layer.classList.toggle('compose-full', wide)
      if (wide) {
        dialog.dataset.windowMaximized = 'true'
        savedBounds = {
          position: dialog.style.position,
          left: dialog.style.left,
          top: dialog.style.top,
          width: dialog.style.width,
          height: dialog.style.height,
          margin: dialog.style.margin,
          maxWidth: dialog.style.maxWidth,
          maxHeight: dialog.style.maxHeight
        }
        for (const prop of ['position', 'left', 'top', 'width', 'height', 'margin', 'max-width', 'max-height']) {
          dialog.style.removeProperty(prop)
        }
      } else {
        delete dialog.dataset.windowMaximized
        dialog.querySelectorAll('[data-window-maximized]').forEach((el) => delete el.dataset.windowMaximized)
        if (savedBounds) {
          Object.assign(dialog.style, savedBounds)
          savedBounds = null
        }
      }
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
    account: values.from || state.account,
    from: values.from || state.account,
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
  const reply = send && source && source.account === message.account &&
    ['reply','reply-all'].includes(values.mode)
  message.quoteId = source?.account === message.account ? values.quoteId : null
  message.isForward = values.mode === 'forward'
  if (send && source && message.isForward) source.forwarded = true
  if (reply) {
    source.conversationId ||= source.id
    message.conversationId = source.conversationId
    message.replyTo = source.id
  }
  const inbox = reply && state.threaded && state.rows.find(item =>
    item.account === message.account && item.conversationId === message.conversationId &&
    item.folder === '收件箱' && !item.extra)
  const doc = host.ownerDocument,
    bar = doc.querySelector('[type=search]')
  doc.querySelector('[data-scope-option]')?.click()
  bar.value = ''
  bar.dispatchEvent(new Event('input', { bubbles: true }))
  choose({
    ...reset,
    editor: null,
    account: message.account,
    rows: [message, ...state.rows.filter((m) => m.id !== mailId)],
    folder: inbox ? '收件箱' : folder,
    id: mailId
  })
  if (inbox) {
    const lead = grouped().find(g => g.all.includes(message))?.lead
    if (lead) {
      update({expandedThread:lead.id})
      doc.querySelector('.mail-thread-stack [aria-selected="true"]')?.scrollIntoView({block:'nearest'})
    }
  }
}
