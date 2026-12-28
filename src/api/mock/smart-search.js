export const searchConfig = {
  fields: ['全部', '发件人', '收件人', '主题', '附件', '正文'],
  steps: ['解析搜索条件', '匹配相关邮件', '整理结果与来源'],
  reasons: ['结果不相关', '遗漏重要邮件', '直接答案不准确', '状态判断错误', '摘要过于笼统', '其他'],
  scan: { current: 2, total: 10 }
}

const fragment = /今天|本周|上周|发给我|发来的|跟进和确认|跟进|待确认|确认|审批|未读|带附件|有附件|交付延期|交付|报价|项目|会议|合同|周报|供应商|王经理/g

export function parseSearch(query, rows) {
  const people = rows.flatMap(m => [m.author, m.sender]).filter(name => name && name !== '我' && query.includes(name))
  const parts = [...new Set([...people, ...(query.match(fragment) || [])])]
    .sort((a, b) => b.length - a.length)
  const terms = parts.filter((part, i) => !parts.slice(0, i).some(other => other.includes(part)))
  return terms.length ? terms.sort((a, b) => query.indexOf(a) - query.indexOf(b)) : [query].filter(Boolean)
}

export function suggestSearch(query, rows, examples) {
  if (!query) return []
  const suffixes = ['本周', '带附件', '未读', '待跟进'].filter(term => {
    if (term === '本周') return !/今天|本周|上周/.test(query)
    if (term === '待跟进') return !query.includes('跟进')
    return !query.includes(term)
  })
  const choices = [query, ...examples.filter(text => text.includes(query)),
    ...suffixes.map(term => query + ' ' + term)]
  return [...new Set(choices)].slice(0, 5).map(text => ({
    text, fragments: parseSearch(text, rows).filter(part => part !== text)
  }))
}

export function groupSearch(rows, thread) {
  const cards = rows.map(mail => ({
    mail, children: thread.filter(child => child.parentId === mail.id && child.account === mail.account && child.folder !== '已删除')
  }))
  const best = cards.filter(({mail}) => mail.rank && mail.rank <= 2)
  if (!best.length && cards.length) best.push(cards[0])
  return [
    { id: 'best', title: '最佳匹配', cards: best },
    { id: 'more', title: '更多搜索结果', cards: cards.filter(card => !best.includes(card)) }
  ].filter(group => group.cards.length)
}

export async function summarizeSearch(groups) {
  const cards = groups.flatMap(group => group.cards)
  const pending = cards.filter(({mail}) => mail.status).length
  return {
    text: '找到 ' + cards.length + ' 封相关邮件' + (pending ? '，其中 ' + pending + ' 封待处理' : '') + '。',
    items: cards.slice(0, 3).map(({mail}) => ({
      id: mail.id, text: mail.sender + '：' + (mail.preview || mail.subject)
    }))
  }
}
