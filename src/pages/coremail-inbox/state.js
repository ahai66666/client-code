import {sentAt,filesFor} from './message-meta.js'
export const filters=['全部','未读','已标记','带附件','高重要性','提及我']
import { loadMail } from '../../api/messages.js'
export const accounts=['zhaobohai@huawei.com']
export const state={account:accounts[0],rows:[],thread:[],id:'forecast',folder:'收件箱',query:'',scope:'所有文件夹',checked:new Set(),multi:false,filter:'全部',sender:'',subject:'',period:'不限时间',advanced:false,history:[],editor:null}
const listeners=new Set()
export function update(patch){Object.assign(state,patch);for(const fn of listeners)fn(state)}
export function watch(fn){listeners.add(fn);fn(state);return ()=>listeners.delete(fn)}
export function escape(value){return String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
export function names(v){return Array.isArray(v)?v.map(x=>x.name).join('　'):v||'我'}
export const reset={query:'',scope:'所有文件夹',advanced:false,filter:'全部',period:'不限时间',sender:'',subject:'',multi:false,checked:new Set(),suggest:false}
export function folderRows(folder){
return state.rows.filter(m=>folder==='未读邮件'?m.unread&&!m.extra&&m.folder==='收件箱':folder==='旗标邮件'?m.starred&&m.folder!=='已删除':m.folder===folder&&!m.extra)
}
export function visible(){
const s=state,q=s.query.trim().toLowerCase(),searching=q||s.sender||s.subject||s.scope!=='所有文件夹'
let rows=searching?s.rows.filter(m=>s.scope==='所有文件夹'?m.folder!=='已删除':s.scope==='当前文件夹'?m.folder===s.folder:m.folder===s.scope):folderRows(s.folder)
const terms=q.replace(/(发给我的|发给我|发来的|发的|的邮件|邮件|需要|帮我找|一下|有关|关于|请找|带有|包含|有附件|附件|未读|上周|本周|今天|待跟进|跟进|待确认|确认或|或|需要我|我|[，。？、 ])/g,' ').split(/\s+/).filter(x=>x&&x!=='的')
return rows.filter(m=>{
const text=[m.subject,m.sender,m.preview,m.body,m.attachment,names(m.recipients),m.status].join(' ').toLowerCase()
return terms.every(t=>text.includes(t))&&[m.sender,m.author].some(v=>v.toLowerCase().includes(s.sender.toLowerCase().split('@')[0]))&&m.subject.toLowerCase().includes(s.subject.toLowerCase())&&
(!(q.includes('附件')||s.filter==='带附件')||m.hasAttachment)&&(!(q.includes('未读')||s.filter==='未读')||m.unread)&&
(s.filter!=='已标记'||m.starred)&&(s.filter!=='高重要性'||m.important)&&(s.filter!=='提及我'||m.mentioned)&&(!/跟进|待确认/.test(q)||m.status)&&
(s.period==='不限时间'||s.period===m.group||s.period==='本周'&&m.group==='今天')&&['今天','本周','上周'].every(t=>!q.includes(t)||m.group===t||t==='本周'&&m.group==='今天')
}).sort((a,b)=>(s.reverse?1:-1)*sentAt(a).localeCompare(sentAt(b)))
}
export function choose(patch={}){
Object.assign(state,patch)
const rows=visible()
if(state.multi)state.checked=new Set(rows.filter(m=>state.checked.has(m.id)).map(m=>m.id))
if(!rows.some(m=>m.id===state.id))state.id=rows[0]?.id||null
update({})
}
export function current(){return state.rows.find(m=>m.id===state.id)}
export function act(id,variant=''){
const s=state,rows=s.multi?s.rows.filter(m=>s.checked.has(m.id)):[current()].filter(Boolean)
if(['reply','reply-all','forward','do-compose'].includes(id)){
const m=id==='do-compose'?null:current()
if(id!=='do-compose'&&!m)return
const forward=id==='forward'
const asFile=variant==='作为附件转发'
const files=asFile?[{name:m.subject+'.eml',size:Number((new Blob([m.body]).size/1048576).toFixed(4)),source:m.id}]:
 (forward?variant!=='不带附件转发':variant.endsWith('带附件')||variant.endsWith('（带附件）'))?filesFor(m):[]
update({editor:{mode:id,files,to:m&&!forward?[m.author]:[],cc:id==='reply-all'?[...new Set([names(m.recipients),names(m.cc)].join('　').split('　'))].filter(x=>x!=='我'&&x!==m.author):[],subject:m?(forward?'转发：':'回复：')+m.subject:'',body:m&&!asFile?'\n\n—— 原始邮件 ——\n'+m.author+'　'+m.stamp+'\n'+(m.body||m.preview):'',source:m?.id}})
return
}
if(!rows.length)return
for(const m of rows){
if(id==='mark-unread')m.unread=true
if(id==='read')m.unread=false
if(id==='mark-important')m.starred=!m.starred
if(id==='archive'||id==='delete'||id==='restore'){m.folder=id==='delete'?'已删除':id==='archive'?'存档':'收件箱';m.extra=false}
}
choose({multi:false,checked:new Set()})
}
loadMail().then(d=>{
const results=[...d.top,...d.related],all=[...d.inbox,...results.filter(r=>!d.inbox.some(m=>m.id===r.id))]
const rows=all.map(m=>{
const r=results.find(x=>x.id===m.id),detail=d.details[m.id]||{}
return {...r,...m,...detail,sender:m.sender,author:detail.sender||m.sender,stamp:detail.date||[m.date,m.time].join(' '),folder:r?.folder||'收件箱',rank:r?results.indexOf(r)+1:0,extra:!d.inbox.includes(m),group:m.date==='今天'?'今天':m.date==='本周'||m.date==='昨天'?'本周':'上周',hasAttachment:!!(m.attachmentCount||detail.attachment),starred:m.starred??!!m.important,body:detail.body||m.preview}
})
update({rows,thread:d.conversation.map(m=>d.details[m.id])})
})
