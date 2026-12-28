import { bindMailActions } from './title-actions.js'
import { bindNavigation } from './navigation.js'
import { createPrimaryNavigationBlockSlots } from '../../skill/blocks/primary-navigation-sidebar.js'
import { folderBadge } from '../../api/messages.js'
import { watch, choose, reset, inboxId, act, state } from './state.js'
const labels = '收件箱 未读邮件 旗标邮件 草稿箱 发件箱 已发送 已删除 垃圾邮件 存档'.split(' ')
const icons = 'inbox mail-unread starred drafts outbox sent deleted spam archive'.split(' ')
export function mount(host) {
  const doc = host.ownerDocument
  function open(folder) {
    doc.querySelector('[data-scope-option]')?.click()
    const input = doc.querySelector('[type=search]')
    if (input) {
      input.value = ''
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }
    choose({ ...reset, folder, id: folder === '收件箱' ? inboxId : null })
  }
  host.addEventListener('openfolder', (e) => open(e.detail))
  const stop = watch((s) => {
    const expanded =
      host.querySelector('[aria-expanded]')?.getAttribute('aria-expanded') !== 'false'
    const items = labels.map((label, i) => ({
      label,
      icon: 'navigation/' + icons[i],
      selected: label === s.folder,
      count: folderBadge(s.rows, label)
    }))
    host.innerHTML = createPrimaryNavigationBlockSlots({
      mode: 'two-level',
      showPrimaryAction: false,
      primaryItems: null,
      groups: [{ label: s.account, expanded, items }]
    })['secondary-navigation-content']
  })
  host.onclick = (e) => {
    const item = e.target.closest('[data-component="sidebar"]')
    if (item)
      open(
        labels[
          [...host.querySelectorAll('[data-component="sidebar"]')].indexOf(item) % labels.length
        ]
      )
  }
  const dispose = bindNavigation(host),
    unbindActions = bindMailActions(doc)
  function execute(id) {
    if (['move', 'translate', 'export', 'print', 'zoom', 'reedit', 'recall', 'find'].includes(id))
      doc.dispatchEvent(new CustomEvent('mail-command', { detail: id }))
    else act(id)
  }
  function onAction(e) {
    const id = e.detail.behaviorId
    if (
      !state.editor &&
      [
        'mark-unread',
        'delete',
        'mark-important',
        'move',
        'translate',
        'export',
        'print',
        'zoom',
        'reedit',
        'recall',
        'find'
      ].includes(id)
    )
      execute(id)
  }
  // The stock overflow handler consumes the menu click before the page behavior delegate.
  function onOverflow(e) {
    const action = e.target.closest('[data-overflow-menu-item]')?.dataset.action
    if (action && !state.editor) execute(action)
  }
  doc.addEventListener('click', onOverflow, true)
  doc.addEventListener('text-to-ui:behavior', onAction)
  return () => {
    unbindActions()
    dispose()
    stop()
    doc.removeEventListener('click', onOverflow, true)
    doc.removeEventListener('text-to-ui:behavior', onAction)
  }
}
