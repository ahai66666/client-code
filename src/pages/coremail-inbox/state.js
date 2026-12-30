import { readPreferences, savePreferences } from '../../api/settings.js'
import {
  loadMail, collectThreads, conversationFor, sentAt,
  filesFor,
  names,
  visibleMessages,
  getMailboxDefaults
} from '../../api/messages.js'

export const filters = ['全部', '未读', '已标记', '带附件', '高重要性', '提及我']
const defaults = getMailboxDefaults()
export const accounts = defaults.accounts
export const inboxId = defaults.inboxId
export const reset = {
  searchSession: null,
  query: '',
  scope: '所有文件夹',
  filter: '全部',
  field: '全部',
  sender: '',
  recipient: '',
  subject: '',
  content: '',
  fileName: '',
  period: '不限时间',
  onlyUnread: false,
  withFiles: false,
  pending: false,
  advancedFilter: false,
  multi: false,
  checked: new Set()
}
export const state = {
  ...reset,
  account: accounts[0],
  rows: [],
  threaded: readPreferences(accounts[0]).threaded !== false,
  expandedThread: null,
  id: inboxId,
  folder: '收件箱',
  histories: new Map(),
  editor: null
}
const listeners = new Set()
export function update(patch) {
  Object.assign(state, patch)
  for (const fn of listeners) fn(state)
}
export function watch(fn) {
  listeners.add(fn)
  fn(state)
  return () => listeners.delete(fn)
}
export function escape(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function visible() {
  return visibleMessages(state)
}

export function grouped(rows = visible()) {
  return collectThreads(state, rows, sentAt)
}

export function conversation(mail) {
  return conversationFor(state, mail, sentAt)
}

export function selectable(rows = visible()) {
  return state.multi ? rows : grouped(rows).flatMap(group => group.all)
}

export function toggleConversations(enabled) {
  savePreferences(state.account, {threaded:enabled})
  const selected = current()
  const patch = { threaded: enabled, expandedThread: null, multi: false, checked: new Set() }
  if (!enabled && selected && !visible().includes(selected)) {
    Object.assign(patch, reset, {folder:selected.folder})
  }
  choose(patch)
}

export function choose(patch = {}) {
  if (patch.account) state.threaded = readPreferences(patch.account).threaded !== false
  Object.assign(state, patch)
  if ('folder' in patch || 'filter' in patch || 'searchSession' in patch) state.expandedThread = null
  const rows = selectable()
  if (state.multi)
    state.checked = new Set(rows.filter((m) => state.checked.has(m.id)).map((m) => m.id))
  if (!rows.some((m) => m.id === state.id)) state.id = grouped()[0]?.lead.id || null
  update({})
}
export function current() {
  return state.rows.find(m => m.account === state.account && m.id === state.id)
}
function composeAttachments(message, variant, forward, asFile) {
  if (asFile)
    return [
      {
        name: message.subject + '.eml',
        size: Number((new Blob([message.body]).size / 1048576).toFixed(4)),
        source: message.id
      }
    ]
  const include = forward
    ? variant !== '不带附件转发'
    : variant.endsWith('带附件') || variant.endsWith('（带附件）')
  return include ? filesFor(message) : []
}

export function act(id, variant = '', target = current(), selection = null) {
  const s = state,
    rows = selection || (s.multi ? selectable().filter((m) => s.checked.has(m.id)) : [target].filter(Boolean))
  if (['reply', 'reply-all', 'forward', 'do-compose'].includes(id)) {
    const m = id === 'do-compose' ? null : target
    if (id !== 'do-compose' && !m) return
    const forward = id === 'forward'
    const asFile = variant === '作为附件转发'
    const include = m && !asFile && variant !== '不引用原文'
    const files = composeAttachments(m, variant, forward, asFile)
    const recipients = m && !forward ?
      (m.author === '我' ? names(m.recipients).split('　') : [m.author]) : []
    const excluded = new Set([...recipients, '我', s.account, '赵博海', ''])
    update({
      editor: {
        mode: id,
        files,
        to: id === 'do-compose' && variant ? [variant] : recipients,
        cc:
          id === 'reply-all'
            ? [...new Set([names(m.recipients), names(m.cc)].join('　').split('　'))].filter(
                (x) => !excluded.has(x)
              )
            : [],
        subject: m ? (forward ? '转发：' : '回复：') + m.subject.replace(/^(?:回复：)+/, '') : '',
        body: '',
        account: s.account,
        quoteId: include ? m.id : null,
        source: m?.id
      }
    })
    return
  }
  if (!rows.length) return
  for (const m of rows) {
    if (id === 'mark-unread') m.unread = true
    if (id === 'read') m.unread = false
    if (id === 'mark-important') {
      m.important = !m.important
      m.starred = false
    }
    if (id === 'archive' || id === 'delete' || id === 'restore') {
      if (id === 'delete') m.previous = m.folder
      m.folder = id === 'delete' ? '已删除' : id === 'archive' ? '存档' :
        (m.folder === '已删除' && m.previous) || '收件箱'
      m.extra = false
    }
  }
  choose({ multi: false, checked: new Set() })
}
loadMail().then(update)
