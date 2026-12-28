import {
  loadMail,
  filesFor,
  names,
  visibleMessages,
  getMailboxDefaults
} from '../../api/messages.js'

export const filters = ['全部', '未读', '已标记', '带附件', '高重要性', '提及我']
const defaults = getMailboxDefaults()
export const accounts = defaults.accounts
export const inboxId = defaults.inboxId
export const state = {
  account: accounts[0],
  rows: [],
  thread: [],
  id: inboxId,
  folder: '收件箱',
  query: '',
  scope: '所有文件夹',
  checked: new Set(),
  multi: false,
  filter: '全部',
  sender: '',
  subject: '',
  period: '不限时间',
  advanced: false,
  history: [],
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

export const reset = {
  query: '',
  scope: '所有文件夹',
  advanced: false,
  filter: '全部',
  period: '不限时间',
  sender: '',
  subject: '',
  multi: false,
  checked: new Set(),
  suggest: false
}
export function visible() {
  return visibleMessages(state)
}

export function choose(patch = {}) {
  Object.assign(state, patch)
  const rows = visible()
  if (state.multi)
    state.checked = new Set(rows.filter((m) => state.checked.has(m.id)).map((m) => m.id))
  if (!rows.some((m) => m.id === state.id)) state.id = rows[0]?.id || null
  update({})
}
export function current() {
  return state.rows.find((m) => m.id === state.id)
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

export function act(id, variant = '') {
  const s = state,
    rows = s.multi ? s.rows.filter((m) => s.checked.has(m.id)) : [current()].filter(Boolean)
  if (['reply', 'reply-all', 'forward', 'do-compose'].includes(id)) {
    const m = id === 'do-compose' ? null : current()
    if (id !== 'do-compose' && !m) return
    const forward = id === 'forward'
    const asFile = variant === '作为附件转发'
    const files = composeAttachments(m, variant, forward, asFile)
    update({
      editor: {
        mode: id,
        files,
        to: m && !forward ? [m.author] : [],
        cc:
          id === 'reply-all'
            ? [...new Set([names(m.recipients), names(m.cc)].join('　').split('　'))].filter(
                (x) => x !== '我' && x !== m.author
              )
            : [],
        subject: m ? (forward ? '转发：' : '回复：') + m.subject : '',
        body:
          m && !asFile
            ? '\n\n—— 原始邮件 ——\n' + m.author + '　' + m.stamp + '\n' + (m.body || m.preview)
            : '',
        source: m?.id
      }
    })
    return
  }
  if (!rows.length) return
  for (const m of rows) {
    if (id === 'mark-unread') m.unread = true
    if (id === 'read') m.unread = false
    if (id === 'mark-important') m.starred = !m.starred
    if (id === 'archive' || id === 'delete' || id === 'restore') {
      m.folder = id === 'delete' ? '已删除' : id === 'archive' ? '存档' : '收件箱'
      m.extra = false
    }
  }
  choose({ multi: false, checked: new Set() })
}
loadMail().then(update)
