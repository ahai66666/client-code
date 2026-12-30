// Parent links describe replies. Different people can reply to the same message.
export function prepareConversations(rows, history) {
  const mail = id => rows.find(m => m.id === id)
  function add(id, root, sender, when, body, parent, copy = {}) {
    const topic = mail(root)
    const mine = sender === '我'
    const entry = {
      account: topic.account, id, sender, author: sender, stamp: when, time: when.slice(-5),
      subject: topic.subject, body, preview: body, recipients: mine ? topic.sender : '我',
      group: when.startsWith('今天') ? '今天' : '本周',
      folder: mine ? '已发送' : '收件箱', ...copy,
      conversationId: root, replyTo: parent, quoteId: parent
    }
    rows.push(entry)
  }
  function connect(root, parent) {
    Object.assign(mail(root), { conversationId: root, replyTo: parent, quoteId: parent })
  }
  add('batch-start', 'forecast', '吴盼盼', '昨天 15:05',
    '请各项目负责人核实下周收货地址和现场联系人，明天中午前统一锁定运输计划。', null,
    { recipients: '赵博海　张敏　陈晓', files: [{name:'到货清单.xlsx',size:0.8}], hasAttachment:true, forwarded:true, highPriority:true, important:true })
  add('batch-west', 'forecast', '张敏', '昨天 16:20',
    '高新园区的收货地址不变。周一上午我在现场，可以签收首批 24 台设备。', 'batch-start')
  add('batch-east', 'forecast', '陈晓', '昨天 17:12',
    '经开园区确认周二上午到货，请提前一天提供车牌号，我来登记。', 'batch-start')
  add('batch-me', 'forecast', '我', '今天 08:14',
    '两处园区的安排已确认。宝鸡机房进场许可还在审批，可以先预留周三的车辆吗？', 'batch-east')
  connect('forecast', 'batch-me')
  mail('forecast').cc = '张敏　陈晓'
  add('plan-start', 'meeting-notice', '朱宇成', '昨天 10:26',
    '明天下午两点召开年度计划评审会，请各地负责人提前整理二季度的项目进展。', null)
  add('plan-me', 'meeting-notice', '我', '昨天 15:40',
    '宝鸡的同事在客户现场，能否改为线上评审？', 'plan-start')
  connect('meeting-notice', 'plan-me')
  const attendees = names => names.split(', ').map((name, i) => ({
    name, email: name.replace(' ', '').toLowerCase() + '@huawei.com',
    online: i % 6 !== 5, busy: i % 4 === 2
  }))
  Object.assign(mail('meeting-notice'), {
    recipients: attendees('Zhao Bohai, Chen Xiao, Zhang Min, Wang Jiaqing, Li Dong, Wu Panpan, Liu Yuxuan, Lin Xiaoqing, Zhou Zihan, Zhang Zichen, Wang Jingyi, Cheng Xiaoyu, Deng Zhiming, Li Jiayi, Sun Haoran, Xu Wenjing, Chen Yizhou, Gao Ziyang, Zhao Mingyuan, Cao Xiaohan, Lin Zixuan, Zhou Xiaowen, Jiang Yutong, Han Yiming'),
    cc: attendees('Wang Yaping, Hao Wenjun, Liang Jiaxin, Sun Qingyang, Tang Xiaoyu, Fu Zixuan, Yu Haotian, Ma Yuchen, Yang Shanshan, Guo Wenbo, Luo Siyuan, Liu Xiaofeng, Xie Yutong, Song Zihan, Zheng Minghao, Shen Xiaoyu, Yu Jiaqi, Zhang Haoran, Yan Jiaming, Feng Jiayi, Qian Cheng, Lin Jing, Zhu Yiran, Wei Yiming'),
    attachmentCount: 12,
    forwarded: true, highPriority: true, hasAttachment: true,
    files: [
      ['年度计划评审议程.pdf', 1.2], ['年度目标分解.xlsx', 0.6],
      ['一季度复盘.pptx', 3.5], ['签约进度.xlsx', 0.4],
      ['回款明细.xlsx', 0.3], ['西安客户计划.pptx', 2.6],
      ['宝鸡客户计划.pptx', 1.8], ['资源申请表.xlsx', 0.2],
      ['跨部门协作清单.docx', 0.3], ['项目排期.pdf', 0.8],
      ['风险跟踪表.xlsx', 0.2], ['会议纪要模板.docx', 0.1]
    ].map(([name, size]) => ({name, size}))
  })
  add('meeting-topic', 'weekly-review', '李东', '周一 11:10',
    '明天周会请确认首批试点部门和账号开通数量。', null)
  connect('weekly-review', 'meeting-topic')
  let parent = null
  for (const entry of history) {
    Object.assign(entry, { group:'上周', time:entry.stamp.slice(-5), extra:false,
      conversationId:'result-1', replyTo:parent, quoteId:parent,
      folder: entry.sender === '我' ? '已发送' : '收件箱' })
    rows.push(entry)
    parent = entry.id
  }
  mail('quote-final').stamp = '上周四 16:42'
  connect('result-1', parent)
  mail('result-1').extra = false
}

export function sameConversation(a, b) {
  if (!a || !b || a.account !== b.account) return false
  if (a.id === b.id) return true
  if (!a.conversationId || a.conversationId !== b.conversationId) return false
  if ([a,b].some(m => ['草稿箱','发件箱'].includes(m.folder))) return false
  return ![a,b].some(m => ['已删除','垃圾邮件'].includes(m.folder)) || a.folder === b.folder
}

export function conversationFor(state, mail, sentAt) {
  if (!mail || !state.threaded) return mail ? [mail] : []
  return state.rows.filter(m => sameConversation(mail, m))
    .sort((a,b) => sentAt(b).localeCompare(sentAt(a)))
}

export function collectThreads(state, hits, sentAt) {
  const groups = []
  const visited = new Set()
  for (const hit of hits) {
    if (visited.has(hit.id)) continue
    const all = conversationFor(state, hit, sentAt)
    all.forEach(m => visited.add(m.id))
    const matches = all.filter(m => hits.includes(m))
    const restricted = state.searchSession || state.filter !== '全部' ||
      ['未读邮件','旗标邮件'].includes(state.folder)
    const lead = restricted ? matches[0] : all.find(m => m.sender !== '我') || all[0]
    const summary = {
      ...lead, unread: all.some(m => m.unread),
      subject: lead.subject.replace(/^(?:(?:回复|re)[:：]\s*)+/i, ''),
      group: restricted ? lead.group : all[0].group
    }
    if (restricted && matches.length < all.length) {
      summary.preview = matches.length + ' 封匹配 · ' + (lead.preview || lead.body)
    }
    groups.push({lead, summary, matches, all})
  }
  if (state.searchSession) return groups
  return groups.sort((a,b) => (state.reverse ? 1 : -1) *
    sentAt(a.all[0]).localeCompare(sentAt(b.all[0])))
}

export function quotedMessages(state, mail) {
  const result = []
  const seen = new Set([mail.id])
  let cursor = mail
  while (cursor.quoteId && !seen.has(cursor.quoteId)) {
    cursor = state.rows.find(m => m.id === cursor.quoteId && m.account === mail.account)
    if (!cursor) break
    seen.add(cursor.id)
    result.push(cursor)
  }
  return result
}
