import { data } from './mail.js'
export async function loadMail() {
  const mail = structuredClone(data)
  // Search, replies and forwarded messages share the plain-text equivalent.
  for (const detail of Object.values(mail.details)) {
    if (!detail.content) continue
    const { lead, metrics = [], heading, items, note, signature } = detail.content
    detail.body = [
      lead,
      ...metrics.map((pair) => pair.join('　')),
      heading,
      ...items,
      note,
      signature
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
      sender: m.sender,
      author: detail.sender || m.sender,
      stamp: detail.date || [m.date, m.time].join(' '),
      folder: r?.folder || '收件箱',
      rank: r ? results.indexOf(r) + 1 : 0,
      extra: !mail.inbox.includes(m),
      group: m.date === '今天' ? '今天' : m.date === '本周' || m.date === '昨天' ? '本周' : '上周',
      hasAttachment: !!(m.attachmentCount || detail.attachment),
      starred: m.starred ?? !!m.important,
      body: detail.body || m.preview
    }
  })
  return { rows, thread: mail.conversation.map((m) => mail.details[m.id]) }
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
  return { accounts: ['zhaobohai@huawei.com'], inboxId: 'forecast' }
}

export function folderBadge(rows, folder) {
  if (folder === '收件箱') return messageCounts(folderRows(rows, folder)).unread || undefined
  if (folder === '草稿箱' || folder === '已删除') return folderRows(rows, folder).length || undefined
}

function folderRows(rows, folder) {
  return rows.filter((m) => {
    if (folder === '未读邮件') return m.unread && !m.extra && m.folder === '收件箱'
    if (folder === '旗标邮件') return m.starred && m.folder !== '已删除'
    return m.folder === folder && !m.extra
  })
}
export function visibleMessages(s) {
  const q = s.query.trim().toLowerCase(),
    searching = q || s.sender || s.subject || s.scope !== '所有文件夹'
  const rows = searching
    ? s.rows.filter((m) => {
        if (s.scope === '所有文件夹') return m.folder !== '已删除'
        return m.folder === (s.scope === '当前文件夹' ? s.folder : s.scope)
      })
    : folderRows(s.rows, s.folder)
  const terms = q
    .replace(
      /(发给我的|发给我|发来的|发的|的邮件|邮件|需要|帮我找|一下|有关|关于|请找|带有|包含|有附件|附件|未读|上周|本周|今天|待跟进|跟进|待确认|确认或|或|需要我|我|[，。？、 ])/g,
      ' '
    )
    .split(/\s+/)
    .filter((x) => x && x !== '的')
  return rows
    .filter((m) => {
      const text = [m.subject, m.sender, m.preview, m.body, m.attachment, names(m.recipients), m.status]
        .join(' ')
        .toLowerCase()
      return (
        terms.every((t) => text.includes(t)) &&
        [m.sender, m.author].some((v) =>
          v.toLowerCase().includes(s.sender.toLowerCase().split('@')[0])
        ) &&
        m.subject.toLowerCase().includes(s.subject.toLowerCase()) &&
        (!(q.includes('附件') || s.filter === '带附件') || m.hasAttachment) &&
        (!(q.includes('未读') || s.filter === '未读') || m.unread) &&
        (s.filter !== '已标记' || m.starred) &&
        (s.filter !== '高重要性' || m.important) &&
        (s.filter !== '提及我' || m.mentioned) &&
        (!/跟进|待确认/.test(q) || m.status) &&
        (s.period === '不限时间' ||
          s.period === m.group ||
          (s.period === '本周' && m.group === '今天')) &&
        ['今天', '本周', '上周'].every(
          (t) => !q.includes(t) || m.group === t || (t === '本周' && m.group === '今天')
        )
      )
    })
    .sort((a, b) => (s.reverse ? 1 : -1) * sentAt(a).localeCompare(sentAt(b)))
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
