import { searchExamples, visibleMessages, parseSearch, suggestSearch, searchConfig,
  groupSearch, summarizeSearch } from '../../api/messages.js'
import { filters, state, choose, reset, update } from './state.js'
import { SmartSearchPanel } from './smart-search-panel.js'
import { SmartSearchSummaryCard, renderAnalysis } from './smart-search-summary.js'
import { SearchResultCard } from './search-result-card.js'

const criteriaLabels = {
  scope: '范围', sender: '发件人', recipient: '收件人', subject: '主题', content: '正文',
  fileName: '附件名', period: '时间', filter: '状态', onlyUnread: '仅未读',
  withFiles: '有附件', pending: '需要我处理'
}

export function bindSearch(host, render, tool) {
  const accountRows = () => state.rows.filter(m => m.account === state.account)
  const parse = query => parseSearch(query, accountRows())
  const scroll = () => host.querySelector('.mail-scroll')
  const criteria = values => Object.fromEntries(Object.keys(reset)
    .filter(key => !['searchSession', 'multi', 'checked'].includes(key))
    .map(key => [key, values[key] ?? reset[key]]))
  let timer, focusTimer, analysis, signature

  function submit(values) {
    const original = criteria(values)
    if (!original.query && Object.keys(original).every(key => original[key] === reset[key])) {
      choose({ ...reset, checked: new Set() })
      return
    }
    const before = state.searchSession?.before || {
      ...criteria(state), id: state.id, checked: new Set(state.checked), multi: state.multi,
      threadOpen: state.threadOpen, reverse: state.reverse, top: scroll()?.scrollTop || 0
    }
    const conditions = parse(original.query).map(label => ({key: 'q-' + label, label, term: label}))
    for (const [key, label] of Object.entries(criteriaLabels)) {
      if (original[key] !== reset[key]) conditions.push({
        key, label: typeof original[key] === 'boolean' ? label : label + '：' + original[key]
      })
    }
    const searchSession = { before, original, conditions, removed: new Set(), expanded: new Set() }
    signature = null
    choose({ ...original, searchSession, id: null, multi: false, checked: new Set(), threadOpen: false })
    scroll()?.scrollTo(0, 0)
  }
  const panel = SmartSearchPanel({
    bar: host.ownerDocument.querySelector('[data-component="search"][role="search"]'),
    render, tool, state, filters, reset, ...searchConfig, parse, submit, visibleMessages,
    history() {
      if (!state.histories.has(state.account)) state.histories.set(state.account, [])
      return state.histories.get(state.account)
    },
    suggest: query => suggestSearch(query, accountRows(), searchExamples)
  })

  function analyze(groups, key) {
    clearTimeout(timer)
    signature = key
    const session = state.searchSession
    const data = analysis = { ...searchConfig, step: 0 }
    if (!groups.length) return
    async function advance() {
      if (analysis !== data || state.searchSession !== session) return
      if (data.step + 1 < data.steps.length) {
        data.step++
        timer = setTimeout(advance, 500)
      } else {
        try {
          data.summary = await summarizeSearch(groups)
        } catch {
          data.failed = true
        }
      }
      if (analysis === data && state.searchSession === session) {
        // Leave the list, any open menus and the reader mounted during analysis.
        const section = host.querySelector('.smart-summary')
        if (!section) return
        const previous = section.getBoundingClientRect()
        const list = scroll()
        const top = list.scrollTop
        section.outerHTML = renderAnalysis(data)
        if (previous.bottom <= list.getBoundingClientRect().top) {
          list.scrollTop = top + host.querySelector('.smart-summary').getBoundingClientRect().height - previous.height
        }
      }
    }
    timer = setTimeout(advance, 500)
  }

  function results(rows, toolbar, closed) {
    const session = state.searchSession
    const groups = groupSearch(rows, state.thread)
    const key = JSON.stringify([state.account, state.field, state.filter, session.effectiveQuery, rows.map(m => m.id)])
    if (signature !== key) analyze(groups, key)
    const conditions = session.conditions.filter(item => !session.removed.has(item.key))
    const terms = conditions.map(item => item.term || state[item.key]).filter(value => typeof value === 'string')
    if (terms.includes('跟进和确认')) terms.push('跟进', '确认')
    return SmartSearchSummaryCard({
      fields: searchConfig.fields, field: state.field, conditions, toolbar,
      adjusted: !!session.removed.size, showAll: session.showAll, analysisData: rows.length ? analysis : null
    }) + SearchResultCard({ groups, terms, selected: state.id, checked: state.checked, multi: state.multi,
      expanded: session.expanded, closed, source: session.source })
  }

  function click(event, closed) {
    const session = state.searchSession
    if (!session) return
    const button = event.target.closest('button')
    if (!button) return
    const data = button.dataset
    const { before, original, removed, expanded } = session
    const change = patch => {
      choose({ ...patch, checked: new Set(), id: null })
      scroll()?.scrollTo(0, 0)
    }
    if ('searchBack' in data) {
      const { top, ...previous } = before
      choose({ ...previous, searchSession: null })
      scroll()?.scrollTo(0, top)
    } else if (data.fieldTab) {
      change({field: data.fieldTab})
      host.querySelector('[aria-selected="true"][data-field-tab]')?.scrollIntoView({inline:'nearest', block:'nearest'})
    } else if ('more' in data) {
      session.showAll = true
      update({})
    } else if ('resetTerms' in data || 'clearFilters' in data || button.closest('[data-condition]')) {
      if ('clearFilters' in data) {
        removed.clear()
        session.conditions.forEach(item => removed.add(item.key))
      } else if ('resetTerms' in data) removed.clear()
      else removed.add(button.closest('[data-condition]').dataset.condition)
      const patch = { ...original, field: 'clearFilters' in data ? '全部' : state.field }
      if (button.closest('[data-condition]')) patch.filter = state.filter
      let query = original.query
      for (const { key, term } of session.conditions) {
        if (!removed.has(key)) continue
        if (term) query = query.replaceAll(term, ' ')
        else patch[key] = reset[key]
      }
      session.effectiveQuery = 'clearFilters' in data ? '' : query.trim()
      patch.advancedFilter = patch.filter !== '全部'
      change(patch)
    } else if (data.threadId) {
      if (expanded.has(data.threadId)) expanded.delete(data.threadId)
      else expanded.add(data.threadId)
      update({})
    } else if (data.source) {
      const target = [...host.querySelectorAll('[data-message-id]')].find(el => el.dataset.messageId === data.source)
      closed.delete(target?.closest('[data-slot="content"]')?.id)
      session.source = data.source
      update({})
      host.querySelector('[data-source-focus="true"]')?.scrollIntoView({block: 'center'})
      clearTimeout(focusTimer)
      focusTimer = setTimeout(() => {
        session.source = null
        if (session === state.searchSession) {
          host.querySelector('[data-source-focus="true"]')?.setAttribute('data-source-focus', 'false')
        }
      }, 1600)
    } else if (data.vote) {
      analysis.feedback = analysis.feedback === data.vote ? null : data.vote
      analysis.reason = null
      update({})
    } else if ('reason' in data) {
      analysis.reason = Number(data.reason)
      update({})
    } else if ('retry' in data) {
      signature = null
      update({})
    }
  }
  return {
    click, results, sync: panel.sync,
    dispose() {
      analysis = null
      clearTimeout(timer)
      clearTimeout(focusTimer)
      panel.dispose()
    }
  }
}
