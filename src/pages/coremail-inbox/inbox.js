import { LOCK_ICON_SVG } from './mail-icons.js'
import { readPreferences, savePreferences } from '../../api/settings.js'
import { decorateGroups, selectFromList, listLeads } from './conversation-list.js'
import { renderContacts, contactClick } from './contacts.js'
import { isSearching, groupMessages, messageCounts } from '../../api/messages.js'
import { togglePanel } from './menus.js'
import { renderIconButtonGroup } from '@text-to-ui/components-html/blocks/icon-button-group'
import { bindSearch } from './search.js'
import { renderGroupedMailList } from '@text-to-ui/components-html/blocks/grouped-mail-list'
import { FLAG_FILL_ICON_SVG, getSortIconSvg } from './mail-icons.js'
import { bindPatternPaneResizers } from '@text-to-ui/pattern-runtime'
import { renderHtmlComponent } from '@text-to-ui/components-html'
import { filters, watch, update, choose, state, visible, grouped, selectable, escape } from './state.js'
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
    choose()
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
  let replyTimer
  function syncReplyNotice(event) {
    const account = state.account
    if (event && event.detail !== account) return
    clearTimeout(replyTimer)
    host.querySelector('.mail-reply-notice')?.remove()
    const heading = host.querySelector('.mail-scroll .mail-line')
    const reply = readPreferences(account).autoReply
    if (!heading || !reply?.enabled) return

    const now = Date.now()
    const end = reply.scheduled === false ? NaN : Date.parse(reply.end)
    if (end <= now) {
      savePreferences(account, {autoReply: {...reply, enabled: false}})
      return
    }
    const start = Date.parse(reply.start)
    const pending = start > now
    const next = pending ? start : end
    if (next > now) {
      replyTimer = setTimeout(syncReplyNotice, Math.min(next - now, 2147483647))
    }
    const template = doc.createElement('template')
    template.innerHTML = renderHtmlComponent('alert', {
      title: '关闭',
      detail: pending ? '自动回复已定时' : '自动回复已开启'
    })
    const notice = template.content.firstElementChild
    notice.classList.add('mail-reply-notice')
    notice.querySelector('[data-slot="close"]')?.remove()
    const action = notice.querySelector('[data-slot="action"]')
    action.title = '关闭自动回复'
    action.addEventListener('click', e => {
      e.stopPropagation()
      const prefs = readPreferences(account)
      savePreferences(account, {autoReply: {...prefs.autoReply, enabled: false}})
      syncReplyNotice()
    })
    heading.after(notice)
  }
  doc.addEventListener('coremail:auto-reply', syncReplyNotice)

  const root = host.closest("#app")
  const hideModes = () => root.removeAttribute('data-mail-modes')
  function revealModes(e) {
    const nearCorner = e.clientX >= doc.documentElement.clientWidth - 196 && e.clientY >= doc.documentElement.clientHeight - 116
    root.toggleAttribute('data-mail-modes', nearCorner)
  }
  doc.addEventListener('pointermove', revealModes, true)
  root.addEventListener('pointerleave', hideModes)
  window.addEventListener('blur', hideModes)
  let countByTime = false
  function placeCounts() {
    for (const badge of host.querySelectorAll('.thread-count')) {
      const card = badge.closest('[data-message-id]')
      const slot = countByTime ? card.querySelector('.tui-block-mail-card__subject-row') : card
      badge.setAttribute('aria-label', countByTime ? badge.dataset.countLabel || badge.getAttribute('aria-label') : badge.querySelector('.thread-detail-link').textContent)
      if (badge.parentElement !== slot) slot.append(badge)
    }
    const label = host.querySelector('.mail-count-mode [data-slot="label"]')
    if (label) label.textContent = countByTime ? '会话入口 · 时间右侧' : '会话入口 · 摘要下方'
  }
  let conversations = []
  const stop = watch((s) => {
    search.sync()
    if (s.folder === '联系人') return renderContacts(host)
    const rows = visible(),
      multi = s.multi
    conversations = grouped(rows)
    const leads = listLeads(conversations)
    const groups = groupMessages(leads, s.query).map((group) => ({
      ...group,
      filled: true,
      expanded: !closed.has('grouped-mail-' + group.id)
    }))
    const heading = isSearching(s) ? '搜索结果' : s.folder
    if (['设置', '日历'].includes(s.folder) && !isSearching(s)) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">' +
        s.folder +
        '</h2><p>' +
        (s.folder === '日历' ? '今天 · 1 项日程' : '账号信息') +
        '</p>'
      return
    }
    const actions = renderIconButtonGroup({
      size: 'standard',
      ariaLabel: '邮件列表操作',
      items: [
        ...(s.searchSession ? [] : [{ id: 'refresh', label: '刷新', icon: 'action/refresh' }]),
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
          checked: rows.length > 0 && count === selectable(rows).length,
          disabled: !rows.length
        })
      : ''
    const title = multi ? '已选择 ' + count + ' 封' : escape(heading)
    const filterMenu = '<div class="filter-panel" hidden>' +
      renderHtmlComponent('dropdown-menu', { panelOnly: true, items: filters, selectedValue: s.filter }) +
      '</div>'
    if (s.reverse) groups.reverse()
    const html = s.searchSession ? search.results(leads, {
      actions, filter: filterMenu, count: multi ? all + '<strong data-typography-role="title-s">已选择 ' + count + ' 封</strong>' : ''
    }, closed) : '<div class="mail-line"><div class="mail-heading">' + all +
      '<strong data-typography-role="title-s">' + title + '</strong></div>' + actions + filterMenu + '</div>' +
      (rows.length ? renderGroupedMailList({ groups, selectedId: s.id, multiSelect: multi, checkedIds: s.checked })
        : '<p>没有匹配的邮件</p>')
    const tabScroll = host.querySelector('[role="tablist"]')?.scrollLeft || 0
    const scrollTop = host.querySelector('.mail-scroll')?.scrollTop || 0
    host.innerHTML =
      '<div class="mail-scroll">' +
      html +
      '</div><footer class="mail-status" role="status" data-typography-role="body-m"></footer>'
    syncReplyNotice()
    decorateGroups(host, conversations)
    if (host.querySelector('.thread-count')) {
      host.insertAdjacentHTML('beforeend', '<span class="mail-count-mode">' +
        renderHtmlComponent('button', {variant:'ghost',size:'small',mode:'text',label:'数字标签'}) + '</span>')
      placeCounts()
    }
    host.querySelector('.mail-scroll').scrollTop = scrollTop
    const tabs = host.querySelector('[role="tablist"]')
    if (tabs) tabs.scrollLeft = tabScroll
    renderStatus(rows)
    const sortSvg = host.querySelector('[data-action="sort"] svg')
    if (sortSvg) sortSvg.outerHTML = getSortIconSvg(Boolean(s.reverse))
    host.querySelectorAll('.tui-block-mail-card__status-icon[aria-label="加密邮件"]').forEach(el => { el.innerHTML = LOCK_ICON_SVG })
    host.querySelectorAll('.tui-block-mail-card__status-icon.is-important svg').forEach((svg) => {
      svg.outerHTML = FLAG_FILL_ICON_SVG
    })
    host.querySelector('[data-action="multi"]').setAttribute('aria-pressed', String(multi))
    if (multi) {
      const input = host.querySelector('.mail-heading input')
      input.indeterminate = count > 0 && count < selectable(rows).length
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
    if (e.target.closest('.mail-count-mode')) {
      countByTime = !countByTime
      placeCounts()
      return
    }
    if (state.folder === '联系人') return contactClick(e)
    search.click(e, closed)
    const disclosure = e.target.closest('[aria-controls][data-component="accordion"]')
    if (disclosure) {
      const id = disclosure.getAttribute('aria-controls')
      if (disclosure.getAttribute('aria-expanded') === 'true') closed.add(id)
      else closed.delete(id)
      return
    }
    if (e.target.closest('.mail-heading label')) {
      if (e.target.matches('input'))
        update({ checked: new Set(e.target.checked ? selectable().map((m) => m.id) : []) })
      return
    }
    if (e.target.closest('label') && !e.target.matches('input')) return
    const id = e.target.closest('[data-message-id]')?.dataset.messageId
    if (id) {
      selectFromList(host, e.target, id, conversations)
      return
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
      choose({ filter: option.textContent.trim(), checked: new Set(), advancedFilter: isSearching(state) && option.textContent.trim() !== '全部' })
    if (action === 'multi') update({ multi: !state.multi, expandedThread:null, checked: new Set() })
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
    if (e.target.matches('[data-message-id], [data-person]') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      click(e)
    }
  }
  return () => {
    clearTimeout(replyTimer)
    doc.removeEventListener('coremail:auto-reply', syncReplyNotice)
    doc.removeEventListener('pointermove', revealModes, true)
    root.removeEventListener('pointerleave', hideModes)
    window.removeEventListener('blur', hideModes)
    hideModes()
    clearInterval(refreshTimer)
    doc.removeEventListener('pointerdown', dismiss, true)
    doc.removeEventListener('keydown', dismiss)
    off()
    stop()
    search.dispose()
  }
}
