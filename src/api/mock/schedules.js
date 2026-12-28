export function initialCalendars() {
  return [
    '我的日历',
    'shaanxi.team@huawei.com',
    'product.review@huawei.com',
    'customer.visit@huawei.com',
    'meeting.a502@huawei.com',
    'meeting.a506@huawei.com',
    'cn.holiday@huawei.com'
  ].map((label, id) => {
    const colorIndex = id % 8
    return {
      id: String(id),
      label,
      checked: true,
      colorIndex,
      checkedColor: `var(--color-schedule-${colorIndex}-solid)`
    }
  })
}

export async function sampleSchedules(week, selected) {
  const rows = [
    [1, 0, '陕西代表处周计划', null, null, 2],
    [3, 3, '西安客户现场调研', null, null, 2],
    [1, 0, '代表处晨会', 540, 600],
    [0, 0, '整理重点项目周报', 850, 925],
    [2, 1, 'Coremail 产品评审', 600, 690],
    [4, 1, 'A5-02 · 渠道沟通', 900, 960],
    [3, 2, '高新区客户拜访', 570, 660],
    [0, 2, '需求跟进（待确认）', 810, 870, 1, 'shared'],
    [5, 3, 'A5-06 · 解决方案交流', 630, 720],
    [2, 3, '交付方案复审', 930, 1020],
    [1, 4, '陕西区经营分析会', 540, 630],
    [0, 4, '本周工作复盘', 960, 1050],
    [0, selected, '重点客户回访', 720, 780],
    [1, selected, '团队进度同步', 480, 525]
  ]
  return rows.map(([owner, day, title, start, end, span = 1, status]) => ({
    owner,
    date: week[day],
    title,
    start,
    end,
    last: week[day + span - 1],
    ...(status ? { status } : {})
  }))
}
