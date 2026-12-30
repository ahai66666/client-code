import { bindMailActions } from './title-actions.js'
import { bindNavigation } from './navigation.js'
import { createPrimaryNavigationBlockSlots } from '@text-to-ui/components-html/blocks/primary-navigation-sidebar'
import { folderGlyphs, setupMailIcons } from './mail-icons.js'
import { folderBadge } from '../../api/messages.js'
import { watch, choose, reset, act, state, accounts } from './state.js'
const labels = '收件箱 未读邮件 旗标邮件 草稿箱 发件箱 已发送 已删除 垃圾邮件 存档'.split(' ')
const icons = 'inbox unread-dot starred drafts outbox sent deleted spam archive'.split(' ')
const customFolderGlyphs = { 草稿箱: folderGlyphs.draft, 发件箱: folderGlyphs.outbox, 垃圾邮件: folderGlyphs.spam }
export function mount(host) {
  const doc = host.ownerDocument
  function open(folder, account = state.account) {
    doc.querySelector('[data-scope-option]')?.click()
    const input = doc.querySelector('[type=search]')
    if (input) {
      input.value = ''
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }
    choose({ ...reset, account, folder, id: null, threadOpen: false })
  }
  host.addEventListener('openfolder', (e) => open(e.detail))
  const iconController = new AbortController()
  const root = host.closest('[data-pattern]') || doc.body
  setupMailIcons(root, iconController.signal)
  const stop = watch((s) => {
    const triggers = [...host.querySelectorAll('[aria-expanded]')]
    host.innerHTML = createPrimaryNavigationBlockSlots({
      mode: 'two-level',
      showPrimaryAction: false,
      primaryItems: null,
      groups: accounts.map((account, idx) => {
        const rows = s.rows.filter((m) => (m.account || accounts[0]) === account)
        return {
          label: account,
          expanded: triggers[idx] ? triggers[idx].getAttribute('aria-expanded') !== 'false' : true,
          items: labels.map((label, i) => ({
            label,
            icon: 'navigation/' + icons[i],
            count: folderBadge(rows, label),
            selected: account === s.account && label === s.folder
          }))
        }
      })
    })['secondary-navigation-content']
    host.querySelectorAll('[data-component="sidebar"]').forEach((item, i) => {
      const glyph = customFolderGlyphs[labels[i % labels.length]]
      const svg = glyph && item.querySelector('svg')
      if (svg) svg.outerHTML = glyph
    })
  })
  host.onclick = (e) => {
    const item = e.target.closest('[data-component="sidebar"]')
    if (item) {
      const allItems = [...host.querySelectorAll('[data-component="sidebar"]')]
      const idx = allItems.indexOf(item)
      const groupIdx = Math.floor(idx / labels.length)
      if (accounts[groupIdx]) open(labels[idx % labels.length], accounts[groupIdx])
    }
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
    iconController.abort()
    unbindActions()
    dispose()
    stop()
    doc.removeEventListener('click', onOverflow, true)
    doc.removeEventListener('text-to-ui:behavior', onAction)
  }
}
