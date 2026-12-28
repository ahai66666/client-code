import { renderHtmlComponent } from '@text-to-ui/components-html'
import { escape } from './state.js'

const labels = {
  sender: '发件人', recipient: '收件人', subject: '主题', content: '正文', fileName: '附件名'
}
const quick = { onlyUnread: '仅未读', withFiles: '有附件', pending: '需要我处理' }
const periods = ['不限时间', '今天', '本周', '上周']

export function SmartSearchPanel({
  bar, render, tool, state, reset, filters, fields, scan,
  history, suggest, parse, visibleMessages, submit
}) {
  const doc = bar.ownerDocument
  const input = bar.querySelector('input')
  const advanced = bar.querySelector('[data-slot="advanced-search"]')
  // Scope options come from the Search component configured in page-input.json.
  const scopeMenu = bar.querySelector('[role="menu"]')
  const scopeValue = bar.querySelector('[data-slot="value"]')
  const titleSegment = bar.closest('.tui-pattern-runtime__title-segment')
  if (titleSegment) titleSegment.style.overflow = 'visible'
  const panel = doc.createElement('section')
  panel.id = 'mail-search-panel'
  panel.className = 'mail-search-panel'
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-label', '邮件搜索')
  panel.setAttribute('popover', 'manual')
  const body = doc.createElement('div')
  body.className = 'smart-body'
  panel.append(body)
  bar.after(panel)
  const slot = doc.createElement('div')
  slot.className = 'smart-placeholder'
  for (const trigger of [input, advanced]) trigger.setAttribute('aria-controls', panel.id)
  let active = -1
  let composing = false
  let draft
  let expanded = false
  const opened = () => panel.matches(':popover-open')
  function syncScope(value) {
    scopeValue.textContent = String(value || '').slice(0, 2)
    scopeValue.title = value
    for (const option of scopeMenu.querySelectorAll('[data-scope-option]'))
      option.setAttribute('aria-selected', String(option.dataset.scopeOption === value))
  }
  syncScope(state.scope)

  function setInput(value) {
    input.value = value
    bar.querySelector('[data-slot="clear"]').hidden = !value
  }

  function close() {
    if (slot.isConnected) slot.replaceWith(bar)
    panel.hidePopover()
    input.setAttribute('aria-expanded', 'false')
    advanced.setAttribute('aria-expanded', 'false')
    setInput(state.query)
    syncScope(state.scope)
    draft = null
    expanded = false
  }

  function apply(values, save = true) {
    const query = values.query.trim()
    const recent = history()
    if (save && query) recent.splice(0, recent.length, ...[query, ...recent.filter(item => item !== query)].slice(0, 6))
    submit({ ...values, query })
    syncScope(state.scope)
    close()
    input.blur()
  }

  function suggestions() {
    const query = input.value.trim()
    const items = query ? suggest(query) : history().map(text => ({ text, fragments: [] }))
    const heading = query ? '搜索建议' : '搜索历史'
    const action = query ? '按 Enter 搜索' : '<button data-clear-history>清空全部</button>'
    const rows = items.map(({text, fragments}, index) => {
      const label = highlight(text, fragments)
      const trail = query ? '<small data-typography-role="body-s">' + (index ? '补全' : '完整查询') + '</small>' : ''
      const icon = query ? '<i></i>' : '<svg viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2"/></svg>'
      return `<div class="smart-option" data-active="${index === active}">
        <button data-query="${escape(text)}" data-typography-role="body-l">${icon}<span>${label}</span>${trail}</button>
        ${query ? '' : '<button data-delete-history="' + index + '" aria-label="删除记录">×</button>'}
      </div>`
    })
    const status = scan.current < scan.total ? `邮件扫描中（${scan.current}/${scan.total}），当前可能会无法搜到部分图片、附件` : ''
    body.innerHTML = `<div class="smart-caption">${heading}<span>${action}</span></div>
      <div class="smart-options">${rows.join('') || '<p>暂无搜索历史，可输入关键词或一句话搜索邮件。</p>'}</div>
      <div class="smart-footer"><span>${status}</span><span>Power by ArkData</span></div>`
  }

  function highlight(text, fragments) {
    const hit = fragments.find(part => text.includes(part))
    if (!hit) return escape(text)
    return text.split(hit).map(part => highlight(part, fragments.filter(x => x !== hit)))
      .join('<b>' + escape(hit) + '</b>')
  }

  function picker(key, label, items) {
    return '<div data-field="' + key + '">' +
      renderHtmlComponent('select', { label, items, value: draft[key] }) + '</div>'
  }

  function criteria() {
    const controls = Object.entries(labels).map(([key, label]) =>
      '<div data-field="' + key + '">' +
      render('input', { label, placeholder: '输入' + label, value: draft[key] }) + '</div>')
    return '<div class="mail-search-fields">' + controls.join('') +
      picker('period', '时间', periods) + picker('filter', '邮件状态', filters) + '</div>'
  }

  function preview() {
    const rows = visibleMessages({ ...state, ...draft })
    const parsed = draft.field === '全部' ? parse(draft.query) : null
    const values = { ...labels, period: '时间', filter: '状态', scope: '范围' }
    const chips = Object.entries(values).filter(([key]) => draft[key] !== reset[key])
      .map(([key, label]) => '<button type="button" data-remove="' + key + '">' +
        label + '：' + escape(draft[key]) + ' ×</button>')
    for (const term of new Set(parsed)) {
      chips.push('<button type="button" data-term="' + escape(term) + '">' + escape(term) + ' ×</button>')
    }
    if (draft.originalQuery && draft.originalQuery !== draft.query)
      chips.push('<button type="button" data-restore>恢复原始理解</button>')
    panel.querySelector('.mail-conditions').innerHTML = chips.join('')
    const pending = rows.filter((m) => m.status).length
    panel.querySelector('output').textContent = rows.length + ' 封邮件' +
      (pending ? ' · ' + pending + ' 封待处理' : '')
  }

  function draw() {
    body.classList.toggle('smart-advanced', expanded)
    advanced.setAttribute('aria-expanded', String(expanded))
    if (!expanded) return suggestions()
    const tabs = fields.map((field) =>
      '<button type="button" data-search-field="' + field + '" aria-pressed="' +
      (draft.field === field) + '">' + field + '</button>')
    const checks = Object.entries(quick).map(([key, label]) =>
      '<span data-check="' + key + '">' +
      renderHtmlComponent('checkbox', { label, checked: draft[key] }) + '</span>')
    body.innerHTML =
      '<div class="mail-search-line"><strong data-typography-role="title-s">' +
      '高级搜索</strong>' + tool('dismiss', '关闭', 'action/close') + '</div>' +
      '<div class="mail-search-tabs">' + tabs.join('') + '</div>' +
      '<div class="mail-search-checks">' + checks.join('') + '</div>' +
      '<div class="mail-conditions"></div>' +
      criteria() +
      '<div class="mail-search-line"><output data-typography-role="body-s"></output>' +
      tool('reset', '重置', 'action/refresh') + tool('apply', '搜索', 'field/search') + '</div>'
    preview()
  }

  function position() {
    const bounds = (slot.isConnected ? slot : bar).getBoundingClientRect()
    panel.style.left = Math.max(0, bounds.left - 8) + 'px'
    panel.style.maxWidth = 'calc(100vw - ' + Math.max(0, bounds.left) + 'px)'
  }

  function open(more) {
    if (!opened()) {
      draft = Object.fromEntries(Object.keys(reset).map((key) => [key, state[key]]))
      draft.searchSession = null
      draft.query = input.value
      position()
      const start = input.selectionStart
      const end = input.selectionEnd
      bar.before(slot)
      panel.prepend(bar)
      panel.showPopover()
      input.focus({ preventScroll: true })
      input.setSelectionRange(start, end)
    }
    active = input.value.trim() ? 0 : -1
    expanded = more
    draw()
    input.setAttribute('aria-expanded', 'true')
  }

  function change(e) {
    if (e.target === input) {
      if (composing || e.isComposing || (!opened() && !input.value && !input.matches(':focus'))) return
      if (!opened()) return open(false)
      draft.query = input.value
      delete draft.originalQuery
      active = draft.query.trim() ? 0 : -1
      if (!expanded) return suggestions()
    } else if (body.contains(e.target)) {
      const check = e.target.closest('[data-check]')
      const field = e.target.closest('[data-field]')
      if (check) draft[check.dataset.check] = e.target.checked
      if (field) draft[field.dataset.field] = e.target.value.trim()
    } else return
    preview()
  }

  function click(e) {
    const el = e.target
    const cmd = el.closest('[data-tool]')?.dataset.tool
    const option = el.closest('[data-scope-option]')
    if (option) {
      const scope = option.dataset.scopeOption
      state.scope = scope
      syncScope(scope)
      scopeMenu.classList.remove('is-open')
      bar.querySelector('.tui-advanced-menu__trigger')?.setAttribute('aria-expanded', 'false')
      if (draft) {
        draft.scope = scope
        if (expanded) preview()
        input.focus()
      } else if (state.searchSession && e.isTrusted) {
        apply({ ...state, scope }, false)
      }
      return
    }
    if (el.closest('[data-slot="scope-selector"]')) return
    if (advanced.contains(el)) return open(!expanded)
    if (bar.contains(el)) {
      if (!opened()) open(false)
      input.focus()
      return
    }
    if (body.contains(el) && el.closest('[data-clear-history], [data-delete-history]')) {
      const index = el.closest('button').dataset.deleteHistory
      history().splice(Number(index || 0), index == null ? history().length : 1)
      return suggestions()
    }
    if (!panel.contains(el)) return
    if (cmd === 'reset') return apply(reset, false)
    if (cmd === 'dismiss') return close()
    if (cmd === 'apply') return apply(draft)
    const suggestion = el.closest('[data-query]')
    if (suggestion) return apply({ ...draft, field: '全部', query: suggestion.dataset.query })
    const field = el.closest('[data-search-field]')
    if (field) {
      draft.field = field.dataset.searchField
      draw()
    }
    const term = el.closest('[data-term]')?.dataset.term
    if (term || el.closest('[data-restore]')) {
      draft.originalQuery ||= draft.query
      draft.query = term ? draft.query.replaceAll(term, '') : draft.originalQuery
      setInput(draft.query)
      preview()
    }
    const remove = el.closest('[data-remove]')?.dataset.remove
    if (remove) {
      draft[remove] = reset[remove]
      if (remove === 'filter') draft.advancedFilter = false
      draw()
    }
    const selected = el.closest('[role="option"]')
    if (selected) {
      const key = selected.closest('[data-field]').dataset.field
      draft[key] = selected.textContent.trim()
      if (key === 'filter') draft.advancedFilter = draft.filter !== '全部'
      preview()
    }
  }

  function outside(e) {
    if (draft && !panel.contains(e.target) && !bar.contains(e.target)) close()
  }
  function key(e) {
    if (e.isComposing || composing || e.keyCode === 229) return
    if (e.target === input && !expanded && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault()
      if (!opened()) open(false)
      const rows = body.querySelectorAll('.smart-option')
      if (!rows.length) return
      active = active < 0 ? (e.key === 'ArrowDown' ? 0 : rows.length - 1)
        : (active + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length
      rows.forEach((row, i) => row.dataset.active = String(i === active))
      rows[active].scrollIntoView({block: 'nearest'})
      return
    }
    if (draft && e.key === 'Escape') {
      e.preventDefault()
      close()
      input.focus()
    } else if (e.key === 'Enter' && (e.target === input || panel.contains(e.target) && e.target.matches('input[type=text]'))) {
      e.preventDefault()
      const item = !expanded && opened() && body.querySelectorAll('[data-query]')[active]
      apply({ ...draft, query: item ? item.dataset.query : input.value })
    }
  }
  const controller = new AbortController()
  const { signal } = controller
  doc.defaultView.addEventListener('resize', () => {
    if (opened()) position()
  }, { signal })
  doc.addEventListener('pointerdown', outside, { capture: true, signal })
  doc.addEventListener('click', click, { signal })
  doc.addEventListener('keydown', key, { capture: true, signal })
  input.addEventListener('input', change, { signal })
  input.addEventListener('compositionstart', () => { composing = true }, { signal })
  input.addEventListener('compositionend', () => { composing = false; change({target: input}) }, { signal })
  body.addEventListener('input', change, { signal })
  return {
    sync() {
      if (draft) return
      syncScope(state.scope)
      if (input.value !== state.query) setInput(state.query)
    },
    dispose() {
      close()
      controller.abort()
      panel.remove()
    }
  }
}
