import {renderHtmlComponent as render} from '@text-to-ui/components-html'
import {sidebarNavMarkup} from '../../skill/sidebar/index.js'
import {escape as esc} from './state.js'

const TREE=[
 {id:'account',label:'账号',icon:'navigation/contacts',items:[
  {id:'email-account',label:'电子邮件账号',desc:'管理已绑定邮箱账号与发件人信息'},
  {id:'signature',label:'签名档',desc:'设置默认邮件签名与新建/回复附加策略'},
  {id:'archive',label:'归档',desc:'配置本地归档目录与归档保留周期'},
  {id:'auto-archive',label:'自动归档',desc:'按时间与文件夹规则自动整理历史邮件'}
 ]},
 {id:'general',label:'常规',icon:'action/settings',items:[
  {id:'notify',label:'通知',desc:'新邮件桌面提醒、声音与免打扰时段'},
  {id:'rtf',label:'RTF配置',desc:'富文本粘贴清理与默认编码格式偏好'}
 ]},
 {id:'mail',label:'邮件',icon:'primary-level/mail',items:[
  {id:'send-receive',label:'收发邮件设置',desc:'同步频率、自动标为已读与正文摘要预览'},
  {id:'rules',label:'来信分类',desc:'管理自动归类、标记与移动规则'},
  {id:'font',label:'默认写信字体与格式',desc:'新建邮件时默认使用的字体、字号与段落样式'}
 ]},
 {id:'assistant',label:'邮件小助手',icon:'action/mark-important',items:[
  {id:'assistant-account',label:'账号信息',desc:'查看邮件小助手关联账号与服务状态'}
 ]},
 {id:'help',label:'帮助反馈',icon:'navigation/recent',items:[
  {id:'client-account',label:'客户端账号',desc:'查看客户端设备标识、反馈提交账号与日志状态'}
 ]},
 {id:'about',label:'关于',icon:'object/file',items:[
  {id:'release-notes',label:'版本说明',desc:'当前客户端版本号与近期功能更新记录'},
  {id:'privacy',label:'隐私协议',desc:'数据处理原则与本地离线演示说明'},
  {id:'inventory',label:'信息清单',desc:'第三方组件与运行环境信息清单'}
 ]}
]

const prefs={
 primary:'account',
 secondary:'email-account',
 autoMarkRead:true,
 showPreview:true,
 autoSaveDraft:true,
 desktopNotify:true,
 autoArchive:false,
 rtfCleanPaste:true,
 signature:'鸿蒙电脑办公',
 defaultFont:'HarmonyOS Sans',
 defaultSize:'16px'
}

function toggleRow(title,desc,key){
 return `<div class="settings-row"><div><strong data-typography-role="subtitle-m">${esc(title)}</strong><p data-typography-role="body-m">${esc(desc)}</p></div>${render('switch',{label:title,checked:prefs[key],extraAttrs:` data-setting="${key}"`})}</div>`
}

function infoRow(title,desc,value){
 return `<div class="settings-row"><div><strong data-typography-role="subtitle-m">${esc(title)}</strong><p data-typography-role="body-m">${esc(desc)}</p></div><span data-typography-role="body-l">${esc(value)}</span></div>`
}

function detailMarkup(secId,account){
 switch(secId){
  case 'email-account':
   return `<div class="settings-card">${infoRow('当前邮箱账号','用于收发邮件与同步日历日程',account)}${infoRow('显示名称','收件人看到的默认发件人名称','赵博海')}${infoRow('运行模式','当前为离线原型演示环境','本地离线数据')}</div>`
  case 'signature':
   return `<div class="settings-card">${infoRow('默认签名档','新建邮件时自动附加的签名内容',prefs.signature)}${toggleRow('新建邮件自动附加签名','仅影响后续新建邮件草稿','autoSaveDraft')}</div>`
  case 'archive':
   return `<div class="settings-card">${infoRow('本地归档目录','已归档邮件默认存放位置','本地邮箱 / 归档')}${infoRow('保留策略','超出保留期的邮件可手动归档','永久保留')}</div>`
  case 'auto-archive':
   return `<div class="settings-card">${toggleRow('启用自动归档','每月自动将超过 90 天的已读邮件移入归档','autoArchive')}${infoRow('归档触发频率','离线演示环境仅保存开关状态','每月初')}</div>`
  case 'notify':
   return `<div class="settings-card">${toggleRow('新邮件桌面通知','收到新邮件时在系统通知中心提醒','desktopNotify')}</div>`
  case 'rtf':
   return `<div class="settings-card">${toggleRow('粘贴时清理多余富文本格式','粘贴外部内容时保留清晰排版并移除冗余样式','rtfCleanPaste')}${infoRow('默认正文格式','推荐保持 HTML 富文本模式','HTML')}</div>`
  case 'send-receive':
   return `<div class="settings-card">${toggleRow('切换邮件自动标为已读','在阅读窗格打开未读邮件后立即更新状态','autoMarkRead')}${toggleRow('显示正文摘要预览','在邮件列表中展示单行正文摘要','showPreview')}</div>`
  case 'rules':
   return `<div class="settings-card">${infoRow('周报自动归类','主题包含「周报」时标记为已整理','已启用（演示）')}${infoRow('客户回访高优先级','来自重点客户域名的邮件自动星标','已启用（演示）')}</div>`
  case 'font':
   return `<div class="settings-card">${infoRow('默认字体','新建邮件正文初始字体',prefs.defaultFont)}${infoRow('默认字号','新建邮件正文初始字号',prefs.defaultSize)}</div>`
  case 'assistant-account':
   return `<div class="settings-card">${infoRow('绑定账号','邮件小助手当前关联的邮箱账号',account)}${infoRow('服务状态','离线原型环境未连接远端助手服务','离线演示')}</div>`
  case 'client-account':
   return `<div class="settings-card">${infoRow('登录账号','提交问题反馈时默认附带的联系人',account)}${infoRow('诊断日志','默认仅保留本地控制台记录','仅本地')}</div>`
  case 'release-notes':
   return `<div class="settings-card">${infoRow('当前版本','HarmonyOS PC Coremail 离线原型','v0.1.1')}${infoRow('最近更新','支持三栏设置中心、日程卡片与收起侧栏防遮挡','2026-12')}</div>`
  case 'privacy':
   return `<div class="settings-card">${infoRow('数据存储','所有邮件、草稿与日程仅在本地内存中演示','不会上传')}${infoRow('网络访问','离线 HTML 原型不发起外部网络请求','零外联')}</div>`
  case 'inventory':
   return `<div class="settings-card">${infoRow('组件库','@text-to-ui/components-html','49 个动态组件')}${infoRow('运行方式','双击离线 HTML 直接运行','无需服务器')}</div>`
  default:
   return ''
 }
}

export function openSettingsModal(doc,account='zhaobohai@huawei.com'){
 doc.getElementById('settings-layer')?.closest('[data-overlay-id]')?.remove()
 const template=doc.createElement('template')
 template.innerHTML=render('semi-modal',{id:'settings-layer',title:'设置中心',size:'xl',mode:'modal',open:true})
 const layer=template.content.querySelector('[data-overlay-id]')
 const dialog=layer.querySelector('[role=dialog]')
 dialog.id='settings-layer'
 dialog.removeAttribute('onkeydown')
 dialog.removeAttribute('aria-describedby')
 dialog.removeAttribute('aria-labelledby')
 dialog.setAttribute('aria-label','设置中心')
 const t1=render('titlebar',{layout:'three-column',segmentRole:'primary-navigation',size:'medium',label:'设置中心',showLogo:true,showWindowControls:false})
 const t2=render('titlebar',{layout:'three-column',segmentRole:'secondary-pane',size:'medium',paneTitle:'',showLogo:false,showWindowControls:false})
 const t3=render('titlebar',{layout:'three-column',segmentRole:'final-pane',size:'medium',showLogo:false,showWindowControls:true})
 const draw=()=>{
  const group=TREE.find(g=>g.id===prefs.primary)||TREE[0]
  const activeItem=group.items.find(it=>it.id===prefs.secondary)||group.items[0]
  prefs.secondary=activeItem.id
  const primaryNav=sidebarNavMarkup({
   ariaLabel:'设置主分类',
   items:TREE.map(g=>({label:g.label,icon:g.icon,selected:g.id===group.id}))
  })
  const secondaryNav=sidebarNavMarkup({
   ariaLabel:'设置二级分类',
   showIcon:false,
   items:group.items.map(it=>({label:it.label,selected:it.id===activeItem.id}))
  })
  dialog.innerHTML=`<div class="settings-window">
   <header class="settings-window__titlebar">
    <div class="settings-tb-col settings-tb-col--1">${t1}</div>
    <div class="settings-tb-col settings-tb-col--2">${t2}</div>
    <div class="settings-tb-col settings-tb-col--3">${t3}</div>
   </header>
   <div class="settings-window__body">
    <aside class="settings-col settings-col--primary" data-settings-primary>${primaryNav}</aside>
    <aside class="settings-col settings-col--secondary" data-settings-secondary>${secondaryNav}</aside>
    <section class="settings-col settings-col--detail">
     <div class="settings-pane__head"><h2 data-typography-role="title-s">${esc(activeItem.label)}</h2><p data-typography-role="body-m">${esc(activeItem.desc)}</p></div>
     ${detailMarkup(activeItem.id,account)}
    </section>
   </div>
  </div>`
  dialog.querySelectorAll('.settings-tb-col--1 [data-slot="logo"]').forEach(el=>{el.remove()})
  dialog.querySelectorAll('.settings-tb-col--2 [data-slot="secondary-pane-title"]').forEach(el=>{el.textContent=''})
 }
 const close=()=>{
  doc.removeEventListener('keydown',onKey)
  layer.remove()
 }
 const onKey=e=>{
  if(e.key==='Escape')close()
 }
 layer.addEventListener('click',e=>{
  if(e.target===layer||e.target.closest('[data-settings-close]')||e.target.closest('[data-action="close"]')||e.target.closest('button[aria-label="关闭"]')){
   close()
   return
  }
  const pItem=e.target.closest('[data-settings-primary] .tui-sidebar-item')
  if(pItem){
   const idx=[...dialog.querySelectorAll('[data-settings-primary] .tui-sidebar-item')].indexOf(pItem)
   if(TREE[idx]){
    prefs.primary=TREE[idx].id
    prefs.secondary=TREE[idx].items[0].id
    draw()
   }
   return
  }
  const sItem=e.target.closest('[data-settings-secondary] .tui-sidebar-item')
  if(sItem){
   const group=TREE.find(g=>g.id===prefs.primary)||TREE[0]
   const idx=[...dialog.querySelectorAll('[data-settings-secondary] .tui-sidebar-item')].indexOf(sItem)
   if(group.items[idx]){
    prefs.secondary=group.items[idx].id
    draw()
   }
  }
 })
 layer.addEventListener('change',e=>{
  const input=e.target.closest('input[data-setting]')
  if(input)prefs[input.dataset.setting]=Boolean(input.checked)
 })
 doc.addEventListener('keydown',onKey)
 draw()
 doc.body.append(layer)
}
