import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { applyIcons, composeActionIcons } from '../mail-icons.js'

// Render against the editor document so selection, focus and form events stay in the frame.
function element(doc, component, options, selector) {
  const template = doc.createElement('template')
  template.innerHTML = render(component, options)
  return selector ? template.content.querySelector(selector) : template.content.firstElementChild
}

const commands = [
  ['sendMail', '发送', 'navigation/sent', 'primary'],
  ['saveDraft', '保存', 'action/save', 'secondary-neutral'],
  ['addAttachment', '附件', 'object/attachment', 'secondary-neutral', true],
  ['encrypt', '加密', 'action/mark-important', 'secondary-neutral', true],
  ['checkRecipients', '检查收件人', 'navigation/contacts', 'ghost'],
  ['signature', '签名', 'action/rename', 'ghost', true],
]

function mountCommands(doc) {
  for (const [id, label, icon, variant, menu] of commands) {
    // V49 supplies live signature, attachment and permission menus.
    const button = element(doc, 'button', {
      label, icon, variant, mode: menu ? 'icon-text-dropdown' : 'icon-text', menuItems: [],
    }, 'button')
    button.id = id
    button.classList.add('compose-action')
    button.disabled = id === 'sendMail' || id === 'checkRecipients'
    applyIcons(button)
    const glyph = { encrypt: 'encrypt', sendMail: 'send', signature: 'signature' }[id]
    if (glyph) button.querySelector('[data-slot=icon]').innerHTML = composeActionIcons[glyph]
    doc.querySelector('[data-command-slot="' + id + '"]').replaceWith(button)
  }
}

function mountFields(doc) {
  for (const [id, label] of [['to', '收件人'], ['cc', '抄送'], ['bcc', '密送'], ['subjectInput', '主题']]) {
    const subject = id === 'subjectInput'
    const row = doc.querySelector('[data-mail-field="' + id + '"]')
    const caption = doc.createElement('label')
    caption.className = 'field-label'
    caption.htmlFor = id
    caption.textContent = label
    row.prepend(caption)
    const field = element(doc, 'input', {
      id, label, variant: subject ? 'underline-text' : 'underline-people',
      placeholder: '', contacts: [], footerItems: [],
    })
    const input = field.querySelector('input')
    const editor = input.parentElement
    input.autocomplete = 'off'
    if (subject) {
      const wrap = row.querySelector('#subjectInputWrap')
      input.replaceWith(wrap)
      wrap.prepend(input)
    } else {
      // The compose editor owns the five-line scrolling area, live contacts and custom book icon.
      field.querySelector('[role=listbox]')?.remove()
      field.querySelector('[data-action=open-contacts]')?.remove()
      input.setAttribute('aria-controls', 'writer-contact-options')
      const tags = field.querySelector('[data-slot=tags]')
      tags.id = id + 'Chips'
      tags.classList.add('recipient-chips')
      const area = doc.createElement('div')
      area.className = 'recipient-editor'
      area.dataset.recipientEditor = id
      area.append(tags, input)
      editor.prepend(area)
    }
    editor.append(...row.querySelectorAll(':scope > button, :scope > .subject-ai-wrap'))
    row.append(field)
  }
}

export function mountControls(doc) {
  const picker = element(doc, 'color-picker', {})
  picker.id = 'mailPicker'
  picker.hidden = true
  picker.setAttribute('role', 'dialog')
  picker.querySelector('[data-slot=title]').textContent = '颜色选择'
  picker.querySelectorAll('[role=tab]').forEach((tab, i) => {
    tab.textContent = ['色卡', '滑块', '色盘'][i]
  })
  // Message formatting stores six-digit colors. Keep the custom swatches and HSV disc.
  picker.querySelector('[data-axis=alpha]')?.remove()
  picker.querySelector('[data-color-picker-hex]').setAttribute('aria-label', '十六进制颜色')
  picker.querySelector('[data-slot=favorites] span').textContent = '收藏'
  const extras = doc.getElementById('pickerExtras')
  picker.querySelector('[data-color-picker-mode]').before(extras.content)
  extras.replaceWith(picker)
  mountCommands(doc)
  mountFields(doc)
  const dialog = element(doc, 'dialog', {
    title: '关闭前保存草稿吗？',
    description: '邮件有未保存的修改，直接关闭将丢失这些修改。',
    actionLayout: 'triple',
    confirmLabel: '保存为草稿',
    thirdActionLabel: '不保存并关闭',
    cancelLabel: '继续写邮件',
  }, '[role=dialog]')
  // Keep native showModal() for focus trapping, Escape and the existing draft lifecycle.
  dialog.removeAttribute('onkeydown')
  dialog.querySelectorAll('[onclick]').forEach(node => node.removeAttribute('onclick'))
  doc.getElementById('draftDialog').append(dialog)
}

export function recipientChip(doc, person, field, index, symbol) {
  const chip = element(doc, 'chips', {
    label: person.name, closable: true, iconName: symbol ? 'status/info' : null,
  })
  chip.dataset.kind = symbol ? person.kind : 'internal'
  chip.setAttribute('role', 'listitem')
  if (symbol) chip.querySelector('[data-slot=leading]').innerHTML = symbol
  const name = chip.querySelector('[data-slot=label]')
  name.tabIndex = 0
  name.setAttribute('role', 'button')
  name.dataset.chipDetails = field
  name.dataset.chipIndex = index
  const close = chip.querySelector('[data-slot=close]')
  close.dataset.chipRemove = field
  close.dataset.chipIndex = index
  return chip
}

export function recipientAlert(doc, tone, message) {
  const alert = element(doc, 'alert', { tone, message, title: '' })
  alert.querySelector('[data-slot=action]')?.remove()
  return alert
}
