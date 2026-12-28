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
