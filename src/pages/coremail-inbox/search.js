import {renderHtmlComponent} from '@text-to-ui/components-html'
import {filters,state,choose,update,reset,escape} from './state.js'
export function bindSearch(host,render,tool){
const doc=host.ownerDocument,bar=doc.querySelector('[data-component="search"]'),input=bar.querySelector('input')
// Keep the scope menu anchored outside the clipped title segment.
const scopeMenu=bar.querySelector('[data-scope-option]')?.closest('[role="menu"]')
const scopeValue=bar.querySelector('[data-slot="value"]')
const syncScopeLabel=(scope)=>{if(scopeValue)scopeValue.textContent=scope==='当前文件夹'?'当前':'所有'}
syncScopeLabel(state.scope)
if(scopeMenu && CSS.supports('position-anchor','--mail-scope')){
 scopeMenu.parentElement.style.anchorName='--mail-scope'
 Object.assign(scopeMenu.style,{position:'fixed',positionAnchor:'--mail-scope',inset:'calc(anchor(bottom) + var(--space-2)) auto auto anchor(left)'})
}
const history=['李东上周发给我','工作计划','周报','HUAWEI','NEO']
const field=(key,label,placeholder)=>'<div data-field="'+key+'">'+render('input',{label,placeholder,value:state[key]})+'</div>'
const picker=(key,label,items)=>'<div data-field="'+key+'">'+renderHtmlComponent('select',{label,items,value:state[key]})+'</div>'
function panel(s,rows){
if(s.advanced)return '<div class="criteria">'+field('sender','发件人','姓名或邮箱')+field('subject','主题','输入主题关键词')+picker('period','时间',['不限时间','今天','本周','上周'])+picker('filter','邮件状态',filters)+'<div class="mail-tools">'+tool('apply','搜索','field/search')+tool('reset','重置','action/refresh')+'</div></div>'
if(s.suggest&&!s.query)return '<div class="criteria"><strong data-typography-role="subtitle-m">搜索历史</strong><div class="mail-tools">'+history.map((q,i)=>tool('history-'+i,q,'navigation/recent')).join('')+'</div></div>'
const keys=['sender','subject','period','filter','scope'].filter(k=>s[k]!==reset[k])
if(!s.query&&!keys.length)return ''
const smart=s.query.includes('李东')&&s.query.includes('上周')
return '<div class="criteria">'+(smart?render('status-tag',{label:'智慧搜索 · 离线演示'})+'<div data-typography-role="body-m">李东 · 上周 · 发给我　'+rows.filter(x=>x.status).length+' 封需确认或跟进</div>':'')+'<div class="mail-tools">'+keys.map(k=>'<span data-remove="'+k+'">'+render('chips',{label:s[k]})+'</span>').join('')+tool('reset','清空条件','action/close')+'</div></div>'
}
function run(q,save=false){
if(save&&q){const i=history.indexOf(q);if(i>=0)history.splice(i,1);history.unshift(q);history.splice(6)}
choose({query:q,suggest:false,advanced:false,id:null,checked:new Set(),multi:false,threadOpen:false})
host.querySelector('.mail-scroll')?.scrollTo(0,0)
}
function clear(){input.value='';bar.querySelector('[data-scope-option]')?.click();Object.assign(state,reset);syncScopeLabel(state.scope);input.dispatchEvent(new Event('input',{bubbles:true}))}
function change(){run(input.value.trim())}
function key(e){if(e.key==='Enter'){e.preventDefault();run(input.value.trim(),true)}if(e.key==='Escape')clear()}
function onClick(e){
const el=e.target,cmd=el.closest('[data-tool]')?.dataset.tool,k=el.closest('[data-remove]')?.dataset.remove
if(el===input&&!input.value&&!state.advanced){update({suggest:true});host.querySelector('.mail-scroll')?.scrollTo(0,0)}
else if(el.closest('[data-slot="advanced-search"]')){update({advanced:!state.advanced,suggest:false});host.querySelector('.mail-scroll')?.scrollTo(0,0)}
else if(el.closest('[data-scope-option]')){const next=el.closest('[data-scope-option]').dataset.scopeOption==='当前文件夹'?'当前文件夹':'所有文件夹';choose({scope:next,id:null,suggest:false});queueMicrotask(()=>syncScopeLabel(next))}
else if(cmd?.startsWith('history-')){input.value=history[Number(cmd.slice(8))];input.dispatchEvent(new Event('input',{bubbles:true}));run(input.value,true)}
else if(cmd==='reset')clear()
else if(cmd==='apply'){
for(const key of ['sender','subject'])state[key]=host.querySelector('[data-field="'+key+'"] input').value.trim()
for(const key of ['period','filter'])state[key]=host.querySelector('[data-field="'+key+'"] [data-slot="value"]').textContent.trim()
run(input.value.trim(),true)
}
else if(k){if(k==='scope')bar.querySelector('[data-scope-option]')?.click();choose({[k]:reset[k]})}
else if(state.suggest&&!bar.contains(el))update({suggest:false})
}
input.addEventListener('input',change);input.addEventListener('keydown',key);doc.addEventListener('click',onClick)
return {panel,dispose(){input.removeEventListener('input',change);input.removeEventListener('keydown',key);doc.removeEventListener('click',onClick)}}
}
