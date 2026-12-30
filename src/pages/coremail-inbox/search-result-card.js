import { renderGroupedMailList } from '@text-to-ui/components-html/blocks/grouped-mail-list'
import { escape } from './state.js'

function highlightText(value, terms) {
  const text = String(value || '')
  const lower = text.toLowerCase()
  let html = ''
  for (let i = 0; i < text.length;) {
    const hit = terms.find(term => term && lower.startsWith(term.toLowerCase(), i))
    if (hit) {
      html += '<mark>' + escape(text.slice(i, i + hit.length)) + '</mark>'
      i += hit.length
    } else html += escape(text[i++])
  }
  return html
}

export function SearchResultCard({ groups, terms, selected, checked, multi, closed, source }) {
  if (!groups.length) return '<div class="smart-empty">没有匹配的邮件<button data-clear-filters>清除筛选</button></div>'
  const mappedGroups = groups.map(({ id, title, cards }) => ({
    id: 'smart-' + id,
    title: title + ' ' + cards.length,
    filled: true,
    expanded: !closed.has('smart-' + id),
    items: cards.map(({ mail }) => ({
      id: mail.id,
      sender: mail.sender,
      subject: mail.subject,
      preview: mail.preview || mail.body,
      time: mail.time || mail.stamp,
      unread: Boolean(mail.unread),
      important: Boolean(mail.important),
      forwarded: Boolean(mail.forwarded),
      starred: false,
      encrypted: Boolean(mail.encrypted),
      hasAttachment: Boolean(mail.hasAttachment)
    }))
  }))
  let markup = renderGroupedMailList({
    groups: mappedGroups,
    selectedId: selected,
    multiSelect: multi,
    checkedIds: checked
  })
  // Highlight matched search terms inside card text slots without touching attributes.
  const activeTerms = (terms || []).filter(Boolean)
  if (activeTerms.length) {
    markup = markup.replace(
      /(<[^>]+class="[^"]*tui-block-mail-card__(?:sender|subject|preview)[^"]*"[^>]*>)([^<]+)(<\/[^>]+>)/g,
      (_, open, content, close) => open + highlightText(content, activeTerms) + close
    )
  }
  if (source) {
    const escapedId = escape(source)
    markup = markup.replace(
      new RegExp(`(data-message-id="${escapedId}")`),
      '$1 data-source-focus="true"'
    )
  }
  return markup
}
