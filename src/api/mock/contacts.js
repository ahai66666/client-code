const all = '所有联系人'
const test = '测试联系人'
const groups = [all, test]
const samples = [
  ['李东', 'lidong', '伙伴与商业销售部', '客户经理', '深圳 A 座 301', test, '负责渠道合作'],
  ['张敏', 'zhangmin', '财务管理部', '财务主管', '深圳 B 座 502', all, '预算审批对接人'],
  ['陈晓', 'chenxiao', '项目管理部', '项目经理', '上海 C 座 208', test, '每周三同步项目进展'],
  ['王佳青', 'wangjiaqing', '客户服务部', '服务顾问', '广州 A 座 602', all, '服务反馈对接人'],
  ['吴盼盼', 'wupanpan', '陕西代表处', '客户经理', '西安 B 座 306', test, '西北区域业务'],
  ['朱宇成', 'zhuyucheng', '综合管理部', '行政专员', '深圳 A 座 105', all, '会议室协调'],
  ['林静', 'linjing', '产品设计部', '交互设计师', '上海 C 座 401', all, '设计评审'],
  ['赵诚', 'zhaocheng', '质量管理部', '测试工程师', '南京 D 座 202', all, '版本验收']
]
const rows = samples.map(([name, id, department, title, address, group, notes], i) => ({
  id, name, email: id + '@huawei.com', initials: id[0].toUpperCase(), external: i === 3,
  department, title, address, group, notes, phone: '1380000100' + i, tel: '0755-0000100' + i
}))

export function readDirectory(group = all, query = '') {
  const term = query.trim().toLowerCase()
  const items = groups.map(label => ({
    label, count: label === all ? rows.length : rows.filter(row => row.group === label).length
  }))
  return {
    group, items,
    rows: rows.filter(row => (group === all || row.group === group) &&
      [row.name, row.email, row.department].some(value => value.toLowerCase().includes(term)))
  }
}

export function addGroup(name) {
  if (groups.includes(name) || name === '新建组') return false
  groups.push(name)
  return true
}

export function addContact(values, group) {
  const id = crypto.randomUUID()
  rows.unshift({ ...values, group, id, initials: values.email[0].toUpperCase() })
  return id
}

export function deleteContacts(ids) {
  for (let i = rows.length - 1; i >= 0; i--) {
    if (ids.has(rows[i].id)) rows.splice(i, 1)
  }
}

const spellings = {
  周子涵:'Zhou Zihan',
  吴盼盼:'Wu Panpan', 朱宇成:'Zhu Yucheng', 郝文君:'Hao Wenjun', 王雅萍:'Wang Yaping',
  张敏:'Zhang Min', 陈晓:'Chen Xiao', 李东:'Li Dong', 王佳青:'Wang Jiaqing',
  林晓晴:'Lin Xiaoqing', 陈一舟:'Chen Yizhou', 赵博海:'Zhao Bohai', 我:'Zhao Bohai',
  林静:'Lin Jing', 赵诚:'Zhao Cheng'
}
export function displayName(value) {
  return Object.hasOwn(spellings,value) ? spellings[value] : value
}

const demoPresence = {
  赵博海:'success', 我:'success', 陈晓:'success', 张敏:'danger', 王雅萍:'danger',
  朱宇成:'success', 李东:'success', 吴盼盼:'success', 王佳青:'success',
  林晓晴:'success', 陈一舟:'danger'
}
export function recipientPresence(person) {
  if (person.busy) return 'danger'
  if (person.online !== undefined) return person.online ? 'success' : 'neutral'
  return Object.hasOwn(demoPresence,person.name) ? demoPresence[person.name] : 'neutral'
}
