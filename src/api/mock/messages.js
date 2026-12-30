import { prepareConversations } from './conversations.js'
import { data, coremailMessages } from './mail.js'
export async function loadMail() {
  const [primary, secondary] = getMailboxDefaults().accounts
  const mail = structuredClone(data)
  // Search, replies and forwarded messages share the plain-text equivalent.
  for (const detail of Object.values(mail.details)) {
    if (!detail.content) continue
    const { lead, metrics = [], heading, items } = detail.content
    detail.body = [
      lead,
      ...metrics.map((pair) => pair.join('　')),
      heading,
      ...items
    ].join('\n')
  }

  const results = [...mail.top, ...mail.related],
    all = [...mail.inbox, ...results.filter((r) => !mail.inbox.some((m) => m.id === r.id))]
  const rows = all.map((m) => {
    const r = results.find((x) => x.id === m.id),
      detail = mail.details[m.id] || {}
    return {
      ...r,
      ...m,
      ...detail,
      account: primary,
      sender: m.sender,
      author: detail.sender || m.sender,
      stamp: detail.date || [m.date, m.time].join(' '),
      folder: r?.folder || '收件箱',
      rank: r ? results.indexOf(r) + 1 : 0,
      extra: !mail.inbox.includes(m),
      group: m.date === '今天' ? '今天' : m.date === '本周' || m.date === '昨天' ? '本周' : '上周',
      hasAttachment: !!(m.attachmentCount || detail.attachment),
      starred: false,
      body: detail.body || m.preview
    }
  })
  for (const m of coremailMessages) {
    const folder = m.folder || '收件箱'
    const recipients = m.recipients || [{name:'赵博海', email:secondary}]
    rows.push({
      ...m,
      account: secondary,
      folder,
      recipients,
      author: m.sender,
      email: m.email || secondary,
      body: m.preview,
      group: m.date === '昨天' ? '本周' : m.date,
      draft: folder === '草稿箱' ? {
        mode: 'do-compose', mailId: m.id, from: secondary,
        to: [recipients], cc: [], subject: m.subject, body: m.preview
      } : null
    })
  }
  const thread = mail.conversation.map(({ id }) => {
    const detail = mail.details[id]
    return { ...detail, id, parentId: 'result-1', account: primary, author: detail.sender,
      stamp: detail.date, preview: detail.body, folder: '收件箱', hasAttachment: !!detail.attachment }
  })
  prepareConversations(rows, thread)
  return { rows }
}

export function sentAt(m) {
  const stamp = m.stamp || ''
  const day = stamp.match(/\d{4}[-/]\d{2}[-/]\d{2}/)?.[0].replaceAll('/', '-')
  const weekday = '一二三四五六日'.indexOf(stamp.match(/周([一二三四五六日])/)?.[1])
  const date = stamp.includes('昨天')
    ? 16
    : m.group === '今天'
      ? 17
      : (m.group === '上周' ? 6 : 13) + Math.max(0, weekday)
  return (
    (day || '2026-04-' + String(date).padStart(2, '0')) +
    ' ' +
    (stamp.match(/\d{1,2}:\d{2}/)?.[0] || m.time?.match(/\d{1,2}:\d{2}/)?.[0] || '09:00').padStart(
      5,
      '0'
    )
  )
}
export function filesFor(m) {
  if (m.files) return m.kind === 'report' ? m.files.map((f) => ({ ...f, report: true })) : m.files
  return m.hasAttachment
    ? Array.from({ length: m.attachmentCount || 1 }, (_, i) => ({
        name: (!i && m.attachment) || m.subject + '-' + (i + 1) + '.pdf',
        size: 2.4
      }))
    : []
}

export function names(v) {
  return Array.isArray(v) ? v.map((x) => x.name).join('　') : v || '我'
}
export function getMailboxDefaults() {
  return { accounts: ['zhaobohai@huawei.com', 'zhaobohai@coremail.cn'], inboxId: 'forecast' }
}

export function folderBadge(rows, folder) {
  if (folder === '收件箱') return messageCounts(folderRows(rows, folder)).unread || undefined
  if (folder === '草稿箱' || folder === '已删除') return folderRows(rows, folder).length || undefined
}

function folderRows(rows, folder) {
  return rows.filter((m) => {
    if (folder === '未读邮件') return m.unread && !m.extra && m.folder === '收件箱'
    if (folder === '旗标邮件') return m.important && m.folder !== '已删除'
    return m.folder === folder && !m.extra
  })
}
export const searchExamples = [
  '帮我找李东上周发给我需要跟进和确认的邮件',
  '找本周需要我确认的邮件',
  '找供应商最近提到交付延期的邮件',
  '找王经理上周让我审批且带附件的邮件'
]

export function isSearching(s) {
  return Boolean(s.searchSession || s.query || s.sender || s.subject || s.recipient || s.content ||
    s.fileName || s.period !== '不限时间' || s.scope !== '所有文件夹' ||
    s.field !== '全部' || s.onlyUnread || s.withFiles || s.pending || s.advancedFilter)
}

function matchesPeriod(m, period) {
  return period === '不限时间' || m.group === period || (period === '本周' && m.group === '今天')
}

function addresses(value) {
  if (!Array.isArray(value)) return value || ''
  return value.map((person) => [person.name, person.email, person.address].join(' ')).join(' ')
}

export function visibleMessages(s) {
  const q = (s.searchSession?.effectiveQuery ?? s.query).trim().toLowerCase()
  const global = isSearching(s) && s.scope === '所有文件夹'
  const [defaultAccount] = getMailboxDefaults().accounts
  const accountRows = s.rows.filter((m) => (m.account || defaultAccount) === (s.account || defaultAccount))
  const rows = global
    ? accountRows.filter((m) => m.folder !== '已删除')
    : folderRows(accountRows, s.folder)
  const smart = s.field === '全部'
  const period = smart && q.match(/今天|本周|上周/)?.[0]
  const terms = (smart ? q.replace(/^(帮我找|请找|找)|发给我的?|发来的|发的|的邮件|需要我?|让我|一下|有关|关于|最近提到|且带附件|带有附件|带附件|有附件|附件|未读|上周|本周|今天|待?跟进[和或]?确认|待跟进|跟进|待确认|[，。？、]/g, ' ') : q)
    .split(/\s+/).filter(Boolean)
  return rows.filter((m) => {
    const fields = {
      发件人: [m.sender, m.author, m.email, m.senderEmail].join(' '),
      收件人: [addresses(m.recipients), addresses(m.cc)].join(' '),
      主题: m.subject,
      正文: [m.preview, m.body].join(' '),
      附件: filesFor(m).map((file) => file.name).join(' ')
    }
    const text = (fields[s.field] ?? [...Object.values(fields), m.status].join(' ')).toLowerCase()
    const contains = (field, value) => !value || fields[field].toLowerCase().includes(value.toLowerCase())
    return terms.every((term) => text.includes(term)) &&
      contains('发件人', s.sender) && contains('收件人', s.recipient) &&
      contains('主题', s.subject) && contains('正文', s.content) && contains('附件', s.fileName) &&
      (!period || matchesPeriod(m, period)) && matchesPeriod(m, s.period) &&
      (!(smart && q.includes('发给我')) || names(m.recipients).includes('我') || contains('收件人', s.account)) &&
      (!(s.withFiles || s.filter === '带附件' || (smart && q.includes('附件'))) || m.hasAttachment) &&
      (!(s.onlyUnread || s.filter === '未读' || (smart && q.includes('未读'))) || m.unread) &&
      (!['已标记', '高重要性'].includes(s.filter) || m.important) &&
      (s.filter !== '提及我' || m.mentioned) &&
      (!(s.pending || (smart && /跟进|待确认/.test(q))) || m.status)
  }).sort((a, b) => (s.reverse ? 1 : -1) * sentAt(a).localeCompare(sentAt(b)))
}

export function groupMessages(rows, query) {
  const byStatus = query.includes('李东') && query.includes('上周')
  const titles = byStatus ? ['需要确认或跟进', '其他相关邮件'] : ['今天', '本周', '上周']
  return titles
    .map((title, index) => ({
      id: (byStatus ? 'r' : 'g') + index,
      title,
      items: rows.filter((message) =>
        byStatus ? Boolean(message.status) === (index === 0) : message.group === title
      )
    }))
    .filter((group) => group.items.length)
}

export function messageCounts(rows) {
  return { total: rows.length, unread: rows.filter((message) => message.unread).length }
}
