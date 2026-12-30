export const settingsTree = [
  {
    id: 'account',
    label: '账号',
    icon: 'navigation/contacts',
    items: [
      { id: 'email-account', label: '电子邮件账号', desc: '管理已绑定邮箱账号与发件人信息' },
      { id: 'signature', label: '签名档', desc: '设置默认邮件签名与新建/回复附加策略' },
      { id: 'archive', label: '归档', desc: '配置本地归档目录与归档保留周期' },
      { id: 'auto-archive', label: '自动归档', desc: '按时间与文件夹规则自动整理历史邮件' }
    ]
  },
  {
    id: 'general',
    label: '常规',
    icon: 'action/settings',
    items: [
      { id: 'notify', label: '通知', desc: '新邮件桌面提醒、声音与免打扰时段' },
      { id: 'rtf', label: 'RTF配置', desc: '富文本粘贴清理与默认编码格式偏好' }
    ]
  },
  {
    id: 'mail',
    label: '邮件',
    icon: 'primary-level/mail',
    items: [
      { id: 'send-receive', label: '收发邮件设置', desc: '同步频率、自动标为已读与正文摘要预览' },
      { id: 'rules', label: '来信分类', desc: '管理自动归类、标记与移动规则' },
      { id: 'font', label: '默认写信字体与格式', desc: '新建邮件时默认使用的字体、字号与段落样式' },
      { id: 'conversation', label: '会话模式', desc: '将同一主题的邮件归为一组' },
      { id: 'auto-reply', label: '自动回复', desc: '收到来信，系统将自动回复你设置的内容' }
    ]
  },
  {
    id: 'assistant',
    label: '邮件小助手',
    icon: 'action/mark-important',
    items: [
      { id: 'assistant-account', label: '账号信息', desc: '查看邮件小助手关联账号与服务状态' },
      { id: 'assistant-archive', label: '邮件存档', desc: '配置小助手自动存档目录与同步范围' },
      { id: 'assistant-digest', label: '邮件摘要', desc: '设置智能邮件摘要与每日汇总提醒' },
      { id: 'assistant-rules', label: '规则', desc: '管理小助手自动化分拣与提醒规则' }
    ]
  },
  {
    id: 'help',
    label: '帮助反馈',
    icon: 'navigation/recent',
    items: [
      { id: 'client-account', label: '客户端账号', desc: '查看客户端设备标识、反馈提交账号与日志状态' }
    ]
  },
  {
    id: 'about',
    label: '关于',
    icon: 'object/file',
    items: [
      { id: 'release-notes', label: '版本说明', desc: '当前客户端版本号与近期功能更新记录' },
      { id: 'privacy', label: '隐私协议', desc: '数据处理原则与本地离线演示说明' },
      { id: 'inventory', label: '信息清单', desc: '第三方组件与运行环境信息清单' }
    ]
  }
]

export const defaultPreferences = {
  primary: 'mail',
  secondary: 'conversation',
  autoMarkRead: true,
  showPreview: true,
  autoSaveDraft: true,
  desktopNotify: true,
  autoArchive: false,
  rtfCleanPaste: true,
  signature: '鸿蒙电脑办公',
  defaultFont: 'HarmonyOS Sans',
  defaultSize: '16px',
  assistantAccountIndex: 0,
  assistantAutoArchive: true,
  assistantDigestDaily: true,
  assistantDigestImportantOnly: false,
  assistantRuleVip: true,
  assistantRuleMeeting: true
}

export const assistantAccounts = [
  { employeeId: '00824519', email: 'zhaobohai@huawei.com' },
  { employeeId: '00918234', email: 'zhaobohai@coremail.cn' }
]

const accountPreferences = new Map()
export function readPreferences(account) {
  if (!accountPreferences.has(account)) {
    let preferences = {}
    try {
      preferences = JSON.parse(localStorage.getItem('coremail.prefs.' + account)) || {}
    } catch {}
    accountPreferences.set(account, preferences)
  }
  return accountPreferences.get(account)
}

export function savePreferences(account, patch) {
  const preferences = Object.assign(readPreferences(account), patch)
  try {
    localStorage.setItem('coremail.prefs.' + account, JSON.stringify(preferences))
  } catch {} // Previews with storage disabled keep settings in memory.
}
