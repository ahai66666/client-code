import { writerSamples } from '../../../api/writer.js'
import { accounts, state } from '../state.js'
import { names } from '../../../api/messages.js'

const modeNames = {
  reply: 'reply',
  'reply-all': 'replyall',
  forward: 'forward',
  reedit: 'edit',
  recall: 'edit',
}
const personList = (value) =>
  Array.isArray(value)
    ? value
    : String(value || '')
        .split(/[;；，,、\u3000\n]/)
        .map((s) => s.trim())
        .filter(Boolean)
const uniqueBy = (rows, key) => [...new Map(rows.map((row) => [row[key], row])).values()]

function keepReferenceOrder(items, order, key) {
  if (!order) return items
  const rank = new Map(order.map((id, i) => [id, i]))
  return items.slice().sort((a, b) => (rank.get(a[key]) ?? Infinity) - (rank.get(b[key]) ?? Infinity))
}

export function composeModel(draft, directory) {
  const samples = writerSamples()
  const activeAccount = draft.from || state.account
  const accountConfig = Object.fromEntries(accounts.map((email) => [email, { email, name: '赵博海' }]))
  const all = [...state.rows, ...state.thread]
  const contacts = directory.map((person) => ({ ...person, dept: person.department || '' }))
  const resolve = (value, fallback) => {
    const item = typeof value === 'string' ? { name: value } : value
    const name = item.name || item.email || ''
    const match = contacts.find((c) =>
      item.email
        ? c.email === item.email && (!item.name || c.name === name)
        : c.name === name || c.email === name,
    )
    if (match) return match
    const email = item.email || (name.includes('@') ? name : name === '我' ? activeAccount : fallback)
    return { name, email: email || '', dept: item.department || '', kind: email ? undefined : 'bad' }
  }
  // Some fixtures have display names only. Match the address conventions of the reader.
  for (const [index, mail] of all.entries()) {
    if (mail.author && mail.author !== '我') {
      contacts.push(
        resolve(
          { name: mail.author, email: mail.email || mail.senderEmail },
          'sender' + (index + 1) + '@huawei.com',
        ),
      )
    }
    for (const list of [mail.recipients, mail.cc]) {
      personList(list).forEach((person) => {
        if ((person.name || person) !== '我')
          contacts.push(
            resolve(
              person,
              person.id ? person.id + '@huawei.com' : 'member' + (contacts.length + 1) + '@huawei.com',
            ),
          )
      })
    }
  }
  const seen = new Set()
  const quickContacts = keepReferenceOrder(
    [...contacts, ...samples.moreContacts].filter((person) => {
      if (!person.email || seen.has(person.email)) return false
      seen.add(person.email)
      return true
    }),
    draft.directory,
    'email',
  )
  const quickMails = keepReferenceOrder(
    all
      .filter((m) => !['草稿箱', '已删除', '发件箱'].includes(m.folder))
      .map((m, i) => ({
        messageId: m.id,
        sender: m.author || m.sender,
        account: m.account,
        date: m.stamp || m.date || m.time,
        created: all.length - i,
        subject: m.subject,
        body: m.body || m.preview || '',
        bodyHtml: m.html || '',
        email: m.email,
      })),
    draft.references,
    'messageId',
  )
  const original = all.find(
    (m) => m.id === draft.source && m.account === (draft.sourceAccount || state.account),
  )
  const source = original
    ? {
        id: original.id,
        subject: original.subject,
        sender: original.author || original.sender,
        body: original.body || original.preview || '',
        to: names(original.recipients),
        cc: original.cc ? names(original.cc) : '',
        email: original.email,
        threadId: original.threadId,
      }
    : null
  const mode = modeNames[draft.mode] || 'new'
  const seed = {
    ...draft,
    mode,
    wasDraft: !!draft.mailId,
    files: (draft.files || []).filter(item => !item.mailCopy || !draft.html?.includes('data-mail-copy')),
    quoted: !!source && !draft.mailId && !!draft.body && ['reply', 'replyall', 'forward'].includes(mode),
  }
  for (const field of ['to', 'cc', 'bcc']) {
    const input = personList(draft[field]).filter(Boolean)
    seed[field] = input.map((person) => resolve(person)).filter((p) => p.name)
  }
  if (source && !draft.mailId && ['reply', 'replyall'].includes(mode)) {
    seed.to = [resolve({ name: source.sender, email: source.email })]
    if (mode === 'replyall') {
      const excluded = new Set([source.sender, '我', seed.to[0].email, activeAccount])
      const others = [...personList(original.recipients), ...personList(original.cc)]
      seed.cc = uniqueBy(
        others.map((p) => resolve(p)).filter((p) => !excluded.has(p.name) && !excluded.has(p.email)),
        'email',
      )
    }
  }
  return { quickMails, quickContacts, seed, source, samples, accountConfig, activeAccount }
}

export function mailboxRow(data, id, draft, folder) {
  const isDraft = folder === '草稿箱' || folder === '发件箱'
  const files = data.files || []
  const fields = data.fields || {}
  const getField = (key) => {
    const rows = fields[key] || []
    if (!rows.length && data[key]) return [{ name: data[key], email: data.recipientAddresses?.[key] }]
    return rows
  }
  const to = getField('to'),
    cc = getField('cc'),
    bcc = getField('bcc')
  const body = data.body === '（无正文）' && !data.bodyHtml ? '' : data.body
  const time = new Date()
  const editable = {
    from: data.account,
    files,
    to,
    cc,
    bcc,
    mode: draft.mode,
    source: draft.source,
    sourceAccount: draft.sourceAccount || state.account,
    level: data.level,
    signature: data.signature,
    importance: data.importance,
    beautyStyle: data.beautyStyle,
    scheduledAt: data.scheduledAt,
    subject: data.rawSubject ?? data.subject,
    body,
    html: data.bodyHtml,
    references: data.references,
    directory: data.directory,
  }
  return {
    id,
    account: data.account,
    from: data.account,
    email: data.account,
    sender: '我',
    author: '我',
    recipients: to,
    cc,
    bcc,
    subject: data.subject,
    body,
    html: data.bodyHtml,
    group: '今天',
    time: '刚刚',
    date: '今天',
    stamp: time.toLocaleString('sv-SE', { hour12: false }),
    preview: body.slice(0, 80) || '（无正文）',
    folder,
    unread: false,
    files,
    hasAttachment: files.length > 0,
    attachmentCount: files.length,
    important: data.importance === 'high',
    threadId: data.threadId,
    encrypted: !!data.level,
    policy: data.policy,
    scheduledAt: data.scheduledAt,
    status: folder === '发件箱' ? '定时发送' : undefined,
    editable,
    draft: isDraft ? { ...editable, mailId: id } : null,
  }
}
