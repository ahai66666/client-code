import { groupMessages, messageCounts } from '../../api/messages.js'
import { togglePanel } from './menus.js'
import { renderIconButtonGroup } from '../../skill/blocks/icon-button-group.js'
import { bindSearch } from './search.js'
import { renderGroupedMailList } from '../../skill/blocks/grouped-mail-list.js'
import { bindPatternPaneResizers } from '@text-to-ui/pattern-runtime'
import { renderHtmlComponent } from '@text-to-ui/components-html'
import { filters, watch, update, choose, state, visible, escape } from './state.js'
export function mount(host, { renderComponent }) {
  const doc = host.ownerDocument,
    off = bindPatternPaneResizers(doc),
    closed = new Set()
  const tool = (id, label, icon) =>
    '<span data-tool="' +
    escape(id) +
    '">' +
    renderComponent('button', { label, icon }, 'toolbar-action') +
    '</span>'
  const search = bindSearch(host, renderComponent, tool)
  let refreshTimer,
    progress = null
  function renderStatus(rows) {
    const footer = host.querySelector('.mail-status')
    if (!footer) return
    if (progress === null) {
      const { total, unread } = messageCounts(rows)
      footer.textContent = total + ' 封邮件，' + unread + ' 封未读'
      return
    }
    footer.innerHTML =
      '<div class="receive-progress">' +
      renderHtmlComponent('progress', { value: progress }) +
      '</div>正在收信'
    footer.querySelector('[role="progressbar"]').setAttribute('aria-label', '正在收信')
  }
  function refresh() {
    clearInterval(refreshTimer)
    progress = 0
    choose({ suggest: false })
    const start = performance.now()
    refreshTimer = setInterval(() => {
      progress = Math.min(100, Math.round((performance.now() - start) / 14))
      if (performance.now() - start >= 1500) {
        clearInterval(refreshTimer)
        progress = null
      }
      renderStatus(visible())
    }, 70)
  }
  const stop = watch((s) => {
    const rows = visible(),
      multi = s.multi
    const groups = groupMessages(rows, s.query).map((group) => ({
      ...group,
      filled: true,
      expanded: !closed.has('grouped-mail-' + group.id)
    }))
    const heading = s.query || s.sender || s.subject || s.scope !== '所有文件夹' ? '搜索结果' : s.folder
    if (['设置', '日历'].includes(s.folder) && !s.query && s.scope === '所有文件夹') {
      host.innerHTML =
        '<h2 data-typography-role="title-s">' +
        s.folder +
        '</h2><p>' +
        (s.folder === '日历' ? '今天 · 1 项日程' : '账号信息') +
        '</p>'
      return
    }
    if (s.folder === '联系人' && !s.query && s.scope === '所有文件夹') {
      host.innerHTML = '<h2 data-typography-role="title-s">通讯录</h2><p>最近联系人</p>'
      return
    }
    const actions = renderIconButtonGroup({
      size: 'standard',
      ariaLabel: '邮件列表操作',
      items: [
        { id: 'refresh', label: '刷新', icon: 'action/refresh' },
        { id: 'multi', label: multi ? '取消多选' : '多选', icon: 'action/multi-select' },
        { id: 'filter', label: '筛选', icon: 'action/filter' },
        { id: 'sort', label: s.reverse ? '从旧到新' : '从新到旧', icon: 'action/sort-ascending' }
      ]
    })
    const count = s.checked.size
    const all = multi
      ? renderHtmlComponent('checkbox', {
          label: '',
          description: '',
          ariaLabel: '全选',
          checked: rows.length > 0 && count === rows.length,
          disabled: !rows.length
        })
      : ''
    const title = multi ? '已选择 ' + count + ' 封' : escape(heading)
    let html =
      search.panel(s, rows) +
      '<div class="mail-line"><div class="mail-heading">' +
      all +
      '<strong data-typography-role="title-s">' +
      title +
      '</strong></div>' +
      actions +
      '<div class="filter-panel" hidden>' +
      renderHtmlComponent('dropdown-menu', {
        panelOnly: true,
        items: filters,
        selectedValue: s.filter
      }) +
      '</div></div>'
    if (s.reverse) groups.reverse()
    html += rows.length
      ? renderGroupedMailList({ groups, selectedId: s.id, multiSelect: multi, checkedIds: s.checked })
      : '<p>没有匹配的邮件</p>'
    const scrollTop = host.querySelector('.mail-scroll')?.scrollTop || 0
    host.innerHTML =
      '<div class="mail-scroll">' +
      html +
      '</div><footer class="mail-status" role="status" data-typography-role="body-m"></footer>'
    host.querySelector('.mail-scroll').scrollTop = scrollTop
    renderStatus(rows)
    host.querySelector('[data-action="multi"]').setAttribute('aria-pressed', String(multi))
    if (multi) {
      const input = host.querySelector('.mail-heading input')
      input.indeterminate = count > 0 && count < rows.length
      input.setAttribute('aria-label', '全选')
      for (const card of host.querySelectorAll('[data-message-id]')) {
        const box = card.querySelector('input[type="checkbox"]')
        box.setAttribute('aria-label', '选择 ' + card.querySelector('strong').textContent)
      }
    }
    const filter = host.querySelector('[data-action="filter"]')
    filter.setAttribute('aria-haspopup', 'menu')
    filter.setAttribute('aria-expanded', 'false')
  })
  function click(e) {
    const disclosure = e.target.closest('[aria-controls][data-component="accordion"]')
    if (disclosure) {
      const id = disclosure.getAttribute('aria-controls')
      if (disclosure.getAttribute('aria-expanded') === 'true') closed.add(id)
      else closed.delete(id)
      return
    }
    if (e.target.closest('.mail-heading label')) {
      if (e.target.matches('input'))
        update({ checked: new Set(e.target.checked ? visible().map((m) => m.id) : []) })
      return
    }
    if (e.target.closest('label') && !e.target.matches('input')) return
    const id = e.target.closest('[data-message-id]')?.dataset.messageId
    if (id) {
      if (state.multi) {
        const set = new Set(state.checked)
        if (set.has(id)) set.delete(id)
        else set.add(id)
        update({ checked: set })
      } else {
        const m = state.rows.find((m) => m.id === id)
        if (m.folder === '草稿箱') {
          update({ id, editor: m.draft })
          return
        }
        m.unread = false
        update({ id, suggest: false, threadOpen: false })
      }
    }
    const action = e.target.closest('.mail-line [data-action]')?.dataset.action
    if (action === 'refresh') refresh()
    if (action === 'sort') update({ reverse: !state.reverse })
    if (action === 'filter') {
      e.stopPropagation()
      const panel = host.querySelector('.filter-panel')
      togglePanel(e.target.closest('button'), panel)
    }
    const option = e.target.closest('.filter-panel [role="menuitem"]')
    if (option)
      choose({ filter: option.textContent.trim(), checked: new Set(), suggest: false, advanced: false })
    if (action === 'multi') update({ multi: !state.multi, checked: new Set() })
  }
  function dismiss(e) {
    if (
      e.type === 'keydown'
        ? e.key !== 'Escape'
        : e.target.closest('.filter-panel,[data-action="filter"]')
    )
      return
    const panel = host.querySelector('.filter-panel')
    if (panel) {
      panel.hidden = true
      host.querySelector('[data-action="filter"]').setAttribute('aria-expanded', 'false')
    }
  }
  doc.addEventListener('pointerdown', dismiss, true)
  doc.addEventListener('keydown', dismiss)
  host.onclick = click
  host.onkeydown = (e) => {
    if (e.target.matches('[data-message-id]') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      click(e)
    }
  }
  return () => {
    clearInterval(refreshTimer)
    doc.removeEventListener('pointerdown', dismiss, true)
    doc.removeEventListener('keydown', dismiss)
    off()
    stop()
    search.dispose()
  }
}
