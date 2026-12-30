import { bindWriterInspection } from './writer/inspection.js'
import { mailFile, readMailCopy, previewMailCopy } from './writer/mail-attachment.js'
import { state, update, choose, reset } from './state.js'
import { composeModel, mailboxRow } from './writer/model.js'
import { applyIcons } from './mail-icons.js'
import { bindFields } from './format-fields.js'
import { mountControls, recipientChip, recipientAlert } from './writer/controls.js'
import { markup } from './writer/markup.js'
import { theme } from './writer/theme.js'
import { mountWriter } from './writer/editor.js'
import { installOptions } from './writer/options.js'

let pinPreference = false
try {
  pinPreference = localStorage.getItem('cm_pin_ai') === '1'
} catch {}
let sequence = 0
const newId = () => 'local-' + Date.now() + '-' + ++sequence
function feedback(doc, text) {
  const node = doc.createElement('div')
  node.className = 'writer-status'
  node.setAttribute('role', 'status')
  node.textContent = text
  doc.body.append(node)
  setTimeout(() => node.remove(), 2200)
}
function planDelivery(message, doc) {
  const delay = Date.parse(message.scheduledAt) - Date.now()
  setTimeout(
    () => {
      if (!state.rows.includes(message) || message.folder !== '发件箱') return
      if (Date.parse(message.scheduledAt) > Date.now()) return planDelivery(message, doc)
      Object.assign(message, { folder: '已发送', draft: null, scheduledAt: '', status: '' })
      message.editable.scheduledAt = ''
      choose()
      feedback(doc, '定时邮件已发送')
    },
    Math.min(2147483600, Math.max(0, delay)),
  )
}
export function drawEditor(host, draft, directory, editor) {
  const doc = host.ownerDocument
  const existing = doc.getElementById('compose-layer')
  if (existing) {
    if (existing.classList.contains('writer-minimized')) {
      existing.contentDocument.getElementById('restoreCompose').click()
    }
    return
  }
  const frame = doc.createElement('iframe')
  frame.id = 'compose-layer'
  frame.title = '写邮件'
  frame.className = 'writer-frame'
  const model = composeModel(draft, directory)
  const previous = doc.activeElement
  let messageId = draft.mailId
  let inspection
  let destination = null
  const put = (row) => [row, ...state.rows.filter((m) => m.id !== row.id)]
  const bridge = {
    ...model,
    refreshAssets: () => inspection?.labelParts(),
    mailFile, readMailCopy, previewMailCopy,
    bindFields,
    recipientChip,
    recipientAlert,
    pinned: () => pinPreference,
    minimize(on) {
      frame.classList.toggle('writer-minimized', on)
      if (on) update({ editor: null })
      else update({ editor: draft })
    },
    save(data) {
      messageId ||= newId()
      const row = mailboxRow(data, messageId, draft, '草稿箱')
      update({ rows: put(row) })
      return messageId
    },
    sendContact(data) {
      const message = mailboxRow(data, newId(), { mode: 'new' }, '已发送')
      update({ rows: put(message) })
    },
    send(data) {
      const folder = data.scheduledAt ? '发件箱' : '已发送'
      destination = mailboxRow(data, messageId || newId(), draft, folder)
    },
    close() {
      inspection?.dispose()
      // Let the current click finish bubbling in its own document before disposal.
      frame.hidden = true
      frame.removeAttribute('id')
      setTimeout(() => frame.remove(), 0)
      if (!destination) {
        choose({ editor: null })
        if (previous?.isConnected) previous.focus({ preventScroll: true })
        return
      }
      if (draft.mode === 'forward') {
        const original = state.rows.find((m) => m.id === draft.source)
        if (original) original.forwarded = true
      }
      const bar = doc.querySelector('[type=search]')
      if (bar?.value) {
        bar.value = ''
        bar.dispatchEvent(new Event('input', { bubbles: true }))
      }
      choose({
        ...reset,
        editor: null,
        rows: put(destination),
        account: destination.account,
        folder: destination.folder,
        id: destination.id,
        threadOpen: false,
      })
      if (destination.scheduledAt) planDelivery(destination, doc)
      feedback(doc, destination.scheduledAt ? '定时邮件已加入发件箱' : '邮件发送成功')
    },
  }
  // The editor owns its selection, dialogs and shortcuts. Data is passed by reference,
  // never interpolated into script or markup.
  doc.body.append(frame)
  const child = frame.contentDocument
  child.open()
  child.write(
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>写邮件</title></head><body></body></html>',
  )
  child.close()
  // The regular entry links the shared components, while the offline export embeds them.
  const shared = doc.querySelector('link[rel="stylesheet"][href$="/library/styles/app.css"]') ||
    [...doc.querySelectorAll('style')].find(node => node.textContent.includes('.tui-select__trigger'))
  if (shared) {
    const sheet = shared.cloneNode(true)
    if (shared.href) {
      sheet.href = shared.href
      sheet.onload = sheet.onerror = startWriter
    }
    child.head.append(sheet)
  }
  const style = child.createElement('style')
  style.textContent = theme
  child.head.append(style)
  child.body.innerHTML = markup
  const modal = child.querySelector('#modal .modal')
  const heading = modal.querySelector('.modal-title')
  heading.remove()
  editor.mount(modal, { slots: { titlebar: heading.outerHTML, content: modal.innerHTML } })
  const shell = modal.firstElementChild
  for (const part of [shell, ...shell.children]) part.style.display = 'contents'
  mountControls(child)
  applyIcons(child.getElementById('toolbarItems'))
  if (!shared?.href) startWriter()

  function startWriter() {
    if (!frame.isConnected) return
    inspection = bindWriterInspection(child)
    frame.contentWindow.writerBridge = bridge
    const boot = child.createElement('script')
    boot.textContent =
      '(' + mountWriter.toString() + ')(window.writerBridge, ' + installOptions.toString() + ')'
    child.body.append(boot)
    delete frame.contentWindow.writerBridge
    inspection.labelParts()
  }
}
