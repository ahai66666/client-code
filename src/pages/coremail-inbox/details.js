import { mailFile, previewMailCopy } from './writer/mail-attachment.js'
import { sentAt, filesFor, names } from '../../api/messages.js'
import { readDirectory } from '../../api/contacts.js'
import {icon} from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import {renderHtmlComponent} from '@text-to-ui/components-html'
import { customAssetAttrs as recipientCardAssetAttrs } from '../../custom-assets/recipient-hover-card/index.js'
import { escape as esc } from './state.js'

const actions=[
 ['reply',['回复','回复带附件']],
 ['reply-all',['回复全部','回复全部带附件']],
 ['forward',['转发','不带附件转发','作为附件转发']]
].map(([id,menuItems])=>'<div data-quick="'+id+'">'+renderHtmlComponent('button',{mode:'split-dropdown',iconOnly:true,label:menuItems[0],iconName:'action/'+id,menuItems})+'</div>').join('')+
 '<div data-quick="more">'+renderHtmlComponent('button',{mode:'icon',variant:'ghost',label:'更多',icon:'action/more'})+'</div>'
const menu=renderHtmlComponent('dropdown-menu',{panelOnly:true,items:[
 {label:'复制收件人',icon:'action/copy'},
 {label:'新建群组',icon:'navigation/contacts'},
 {label:'按群组呼叫',icon:'action/headset'}
]})
const small=(id,label)=>'<span data-op="'+id+'">'+renderHtmlComponent('button',{label,variant:'ghost',mode:'text',size:'small'})+'</span>'

export function header(m,render,folded){
 const files=filesFor(m),total=Number(files.reduce((n,f)=>n+f.size,0).toFixed(2))
 function people(value){
  if(!value?.length)return '—'
  const list=Array.isArray(value)?value:names(value).split('　').map(name=>({name}))
  const directory=(readDirectory().contacts||[])
  return list.map((p,idx)=>{
   const tone=p.busy?'danger':p.online?'success':'neutral'
   const status={danger:'忙',success:'空闲',neutral:'离线'}[tone]
   const matched=directory.find(c=>c.name===p.name||c.email===p.email)
   const empNo=p.employeeId||matched?.employeeId||String(518231+idx*107).padStart(8,'0')
   const email=p.email||matched?.email||(p.id?p.id+'@huawei.com':(p.name==='我'?'zhaobohai@huawei.com':'member'+(idx+1)+'@huawei.com'))
   const dept=p.department||matched?.department||'陕西代表处'
   const inDir=Boolean(matched)
   const personAttr=`data-person-name="${esc(p.name)}" data-person-emp="${esc(empNo)}" data-person-email="${esc(email)}" data-person-dept="${esc(dept)}"`
   const readonlyField=(label,val)=>`<section class="tui-component tui-form-field" data-component="form-field" data-logical-component="Form Field/Readonly" data-variant="readonly" data-state="default" data-framework="html" data-layout="readonly" data-readonly="true"><span data-slot="label" data-typography-role="body-m">${esc(label)}</span><span class="tui-form-field__readonly-value" data-slot="value" data-typography-role="body-m">${esc(val)}</span></section>`
   const hoverPanel=`<div class="tui-advanced-hover-card__panel recipient-hover-card__panel" role="tooltip">
    <div class="recipient-hover-card__head">
     <div class="recipient-hover-card__identity">
      <strong data-typography-role="title-s">${esc(p.name)} ${esc(empNo)}</strong>
      <span data-typography-role="body-m">${esc(email)}</span>
     </div>
     <button type="button" class="tui-component tui-button tui-button--icon" data-component="button" data-variant="ghost" data-mode="icon" data-size="standard" data-add-contact ${personAttr} aria-label="${inDir?'已在通讯录':'添加到通讯录'}" title="${inDir?'已在通讯录':'添加到通讯录'}"${inDir?' disabled':''}><span data-slot="icon">${icon(inDir?'action/check':'action/add','',{size:20})}</span></button>
    </div>
    <div class="recipient-hover-card__actions">
     <button type="button" class="tui-component tui-button recipient-hover-card__action" data-component="button" data-variant="secondary" data-mode="icon-text" data-size="standard" data-hover-action="mail" ${personAttr}><span data-slot="icon">${icon('navigation/mail-unread','',{size:20})}</span><span data-slot="label" data-typography-role="body-l">发邮件</span></button>
     <button type="button" class="tui-component tui-button recipient-hover-card__action" data-component="button" data-variant="secondary" data-mode="icon-text" data-size="standard" data-hover-action="message" ${personAttr}><span data-slot="icon">${icon('navigation/contacts','',{size:20})}</span><span data-slot="label" data-typography-role="body-l">消息</span></button>
     <button type="button" class="tui-component tui-button recipient-hover-card__action" data-component="button" data-variant="secondary" data-mode="icon-text" data-size="standard" data-hover-action="call" ${personAttr}><span data-slot="icon">${icon('action/headset','',{size:20})}</span><span data-slot="label" data-typography-role="body-l">呼叫</span></button>
    </div>
    <div class="recipient-hover-card__divider" role="separator"></div>
    <div class="recipient-hover-card__fields">
     ${readonlyField('工号',empNo)}
     ${readonlyField('部门',dept)}
    </div>
   </div>`
   return `<span class="person-item tui-advanced-hover-card" ${recipientCardAssetAttrs()}>`+render('status-tag',{label:p.name,tone})+hoverPanel+'<span class="person-sep" aria-hidden="true">；</span></span>'
  }).join('')
 }
 const address=m.email||(/^[a-z0-9._-]+$/i.test(m.author)?m.author.toLowerCase()+'@huawei.com':'')
 return `<div class="subject"><strong data-typography-role="title-s">${esc(m.subject)}</strong></div>
 <div class="sender-line"><div class="byline"><strong data-typography-role="subtitle-l">${esc(m.author)}</strong>
 ${[m.encrypted&&'加密',m.starred&&'旗标',m.status].filter(Boolean).map(label=>render('status-tag',{label})).join('')}</div>
 <time data-typography-role="body-s">${sentAt(m)}</time>
 <div class="quick">${actions}<div class="recipient-menu" hidden>${menu}</div></div></div>
 <div class="address" data-typography-role="body-m"><span>发送给：</span><div class="people">${people(m.recipients||'我')}</div>
 <span>抄　送：</span><div class="people">${people(m.cc)}</div><span>大　小：</span><div>${total?total+' MB':Math.max(1,Math.ceil(new Blob([m.body||'']).size/1024))+' KB'}</div></div>
 <div role="status" class="notice"></div>
 ${files.length?`<section class="files"><div class="file-head" data-typography-role="subtitle-s"><span class="file-count">${icon('object/attachment','',{size:16})}${files.length} 个附件 · ${total} MB</span><span class="file-divider" aria-hidden="true"></span><div class="file-tools">
 ${small('fold',folded?'展开附件':'收起附件')}${small('save-all','保存全部')}</div></div>
 ${folded?'':'<div class="file-grid">'+files.map(f=>render('attachment',{name:f.name,type:f.name.split('.').pop().toUpperCase(),meta:f.size+' MB',content:'<div data-slot="content"><strong data-slot="title" data-typography-role="subtitle-s" title="'+esc(f.name)+'">'+esc(f.name)+'</strong><small data-slot="description" data-typography-role="body-s">'+esc(f.size)+' MB</small></div>'})).join('')+'</div>'}</section>`:''}`
}
export function download(name,text){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(text instanceof Blob?text:new Blob([text],{type:'text/plain;charset=utf-8'}))
 a.download=name
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}

import {reportArchive} from '../../api/messages.js'
export function saveFiles(m){
 if(m.kind==='report'){
  const data=Uint8Array.from(atob(reportArchive),c=>c.charCodeAt(0))
  download('周报附件.zip',new Blob([data],{type:'application/zip'}))
  return '已导出 5 个示例文件，实际大小与演示值不同'
 }
 download(m.subject+'-附件清单.txt',filesFor(m).map(f=>f.name+' · '+f.size+' MB').join('\n'))
 return '此邮件仅有附件信息，已导出清单'
}

// The bundled report uses a fixed local ZIP with deflated entries and known sizes.
async function reportFile(name){
 const bytes=Uint8Array.from(atob(reportArchive),c=>c.charCodeAt(0))
 const view=new DataView(bytes.buffer)
 for(let pos=0;view.getUint32(pos,true)===0x04034b50;){
  const end=pos+30+view.getUint16(pos+26,true)
  const start=end+view.getUint16(pos+28,true)
  const next=start+view.getUint32(pos+18,true)
  if(new TextDecoder().decode(bytes.slice(pos+30,end))===name){
   const stream=new Blob([bytes.slice(start,next)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
   return new Blob([await new Response(stream).arrayBuffer()],{type:name.endsWith('.pdf')?'application/pdf':'application/octet-stream'})
  }
  pos=next
 }
}
export async function fileAction(m,index,action,notice,rows){
 const file=filesFor(m)[index]
 if(action==='copy'){
  try {await navigator.clipboard.writeText(file.name);notice.textContent='已复制文件名 '+file.name}
  catch {notice.textContent='请手动复制文件名 '+file.name}
  return
 }
 if(file.mailCopy){
  if(action==='save-as') download(file.name,mailFile(file.mailCopy).file)
  else previewMailCopy(document,file.mailCopy)
  return
 }
 const source=rows.find(x=>x.id===file.source)
 const blob=source?new Blob(['Subject: '+source.subject+'\r\nFrom: '+source.author+'\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n'+source.body],{type:'message/rfc822'}):file.report?await reportFile(file.name):null
 if(action==='save-as'){
  if(blob)download(file.name,blob)
  else download(file.name+'.txt',file.name+' · '+file.size+' MB')
  notice.textContent=blob?'已下载 '+file.name:'仅有附件信息，已导出说明'
 }else if(blob?.type==='application/pdf'){
  const url=URL.createObjectURL(blob)
  window.open(url,'_blank','noopener')
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  notice.textContent='已打开 '+file.name
 }else{
  notice.textContent=file.name+' · '+file.size+' MB · '+(blob?'请另存为后使用本地应用打开':'离线示例仅有附件信息')
 }
}
