import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { readPreferences, savePreferences } from '../../api/settings.js'
import { card, settingRow } from './list-item.js'

const localDate = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'),
  String(d.getDate()).padStart(2,'0')].join('-')
const mailButton = options => render('button', options)
function projected(markup) {
  const template = document.createElement('template')
  template.innerHTML = markup
  return template.content.firstElementChild
}
function node(tag, className) {
  const el = document.createElement(tag)
  el.className = className
  return el
}

export function mountAutoReply(panel, dialog, account) {
 const doc = document
 const $ = id => panel.querySelector('#' + id)
 const owner = readPreferences(account)
 const save = () => {
   savePreferences(account, {autoReply: owner.autoReply})
   doc.dispatchEvent(new CustomEvent('coremail:auto-reply', {detail: account}))
 }
 const now=new Date()
 const stamp=d=>localDate(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')
 const values=()=>owner.autoReply||{enabled:false,start:stamp(now),end:'',message:'您好，已收到您的邮件。目前休假中，假期结束后会尽快答复您。',contacts:false}

 const choice = label => render('checkbox', {label, checked:false, description:''})
 const switchCard = projected(card(settingRow('自动回复','收到来信，系统将自动回复你设置的内容',
   render('switch',{label:'',checked:false,description:''}))))
 panel.append(switchCard)
 const toggle=switchCard.querySelector('[role="switch"]')
 toggle.setAttribute('aria-label','自动回复')
 for(const s of toggle.closest('label').querySelectorAll('[data-slot="label"],[data-slot="description"]'))s.textContent=''
 const body=node('div','wm-auto')
 const formats=[['bold','B','加粗'],['italic','I','斜体'],['underline','U','下划线'],['insertUnorderedList','• ≡','项目符号'],['removeFormat','清除格式','清除格式']]
 body.innerHTML=`<h3 class="ar-heading">选择回复时间</h3>${card(`<div class="wm-ar-block">
 <div class="wm-times" id="ar-times"><div class="ar-pair" id="ar-start"><span>开始时间</span></div><div class="ar-pair" id="ar-end"><span>结束时间</span></div></div></div>`)}
 <h3 class="ar-heading">自动回复内容</h3>${card(`<div class="wm-ar-block" id="ar-message">
 <div class="wm-rich"><div class="wm-format" role="group" aria-label="文字格式">${formats.map(([cmd,label])=>'<span id="ar-'+cmd+'">'+mailButton({variant:'ghost',size:'small',mode:'text',label})+'</span>').join('')}</div>
 <div id="ar-text" data-typography-role="body-m" role="textbox" aria-multiline="true" aria-label="自动回复内容" contenteditable="true" data-placeholder="请输入自动回复内容"></div></div></div>`)}
 ${card(`<div class="wm-ar-block" id="ar-contacts">${choice('仅回复通讯录联系人邮件')}</div>`)}
 <div class="wm-auto-feedback" role="status" id="ar-note" data-typography-role="body-m"></div>
 <div class="wm-end"><span id="ar-save">${mailButton({variant:'primary',size:'standard',label:'保存'})}</span><span id="ar-reset">${mailButton({variant:'ghost',size:'standard',label:'取消'})}</span></div>`
 panel.append(body)
 const contacts=$('ar-contacts').querySelector('input')

 const start=$('ar-start'),end=$('ar-end'),message=$('ar-text'),note=$('ar-note')

 const pickerTemplates = [render('date-picker'), render('time-picker')]
 const pad=n=>String(n).padStart(2,'0')
 for(const row of [start,end]){
  const vals=['',''],buttons=[]
  const title=row.firstElementChild.textContent
  function refresh(){
   const [day,time]=vals
   buttons[0].querySelector('[data-slot=value]').textContent=day||'选择日期'
   buttons[1].querySelector('[data-slot=value]').textContent=time||'选择时间'
   buttons.forEach((btn,i)=>btn.setAttribute('aria-label',title+(i?'时分':'日期')+' '+btn.textContent))
  }
  Object.defineProperty(row,'value',{get:()=>vals.every(Boolean)?vals.join('T'):'',set:v=>{[vals[0],vals[1]]=(v||'T').split('T');refresh()}})
  Object.defineProperty(row,'partial',{get:()=>vals.some(Boolean)&&!vals.every(Boolean)})
  row.focus=()=>buttons[vals[0]&&!vals[1]?1:0].focus()
  pickerTemplates.forEach((markup,i)=>{
   const picker=projected(markup),btn=picker.querySelector('button'),panel=picker.querySelector('.tui-picker__panel')
   row.append(picker);buttons.push(btn)
   btn.onclick=e=>{
    e.stopPropagation()
    if(btn.getAttribute('aria-expanded')==='true'){btn._dismiss();return}
    const pop=panel.cloneNode(true),ctl=new AbortController(),opts={signal:ctl.signal}
    pop.hidden=false;pop.classList.add('ar-popup');pop.setAttribute('aria-label',title+(i?'时分':'日期'));doc.body.append(pop)
    btn.setAttribute('aria-expanded','true')
    function close(){ctl.abort();pop.remove();btn.setAttribute('aria-expanded','false')}
    btn._dismiss=close
    pop.onclick=e=>e.stopPropagation()
    function commit(v){vals[i]=v;refresh();dirty();close();btn.focus()}
    doc.addEventListener('pointerdown',e=>{if(!pop.contains(e.target)&&!btn.contains(e.target))close()},{...opts,capture:true})
    doc.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();btn.focus()}},{...opts,capture:true})
    dialog.addEventListener('close',close,opts)
    window.addEventListener('resize',close,opts)
    row.closest('.settings-col--detail').addEventListener('scroll',close,opts)
    pop.querySelector('[data-action=clear]').onclick=()=>commit('')
    if(!i){
     const cursor=vals[0]?new Date(vals[0]+'T12:00'):new Date()
     cursor.setDate(1)
     function draw(delta){
      cursor.setMonth(cursor.getMonth()+delta)
      const y=cursor.getFullYear(),m=cursor.getMonth(),days=pop.querySelector('.tui-calendar__days')
      pop.querySelector('strong').textContent=y+'年'+pad(m+1)+'月'
      days.replaceChildren()
      for(let j=0;j<42;j++){
       const day=new Date(y,m,j+1-((cursor.getDay()+6)%7)),v=localDate(day),button=node('button',v===vals[0]?'is-selected':'')
       button.type='button';button.textContent=day.getDate();button.setAttribute('aria-label',v);button.dataset.date=v
       if(day.getMonth()!==m)button.style.opacity='.45'
       button.onclick=()=>commit(v);days.append(button)
      }
     }
     pop.querySelector('.tui-calendar__prev').onclick=()=>draw(-1)
     pop.querySelector('.tui-calendar__next').onclick=()=>draw(1)
     pop.querySelector('[data-action=today]').onclick=()=>commit(localDate(new Date()))
     draw(0)
    }else{
     const t=(vals[1]||'00:00').split(':')
     pop.querySelectorAll('.tui-picker__columns>div').forEach((col,k)=>{
      const items=[...col.querySelectorAll('button')],key=k?'timeMinute':'timeHour'
      function paint(){
       const limit=k?60:24
       items.forEach((item,j)=>{
        const v=pad((Number(t[k])+j-1+limit)%limit)
        item.textContent=item.dataset[key]=v
        item.classList.toggle('is-selected', j===1)
        item.setAttribute('aria-pressed',String(j===1))
       })
      }
      function move(delta){
       t[k]=pad((Number(t[k])+delta+(k?60:24))%(k?60:24))
       paint()
      }
      items.forEach(item=>item.onclick=()=>{t[k]=item.dataset[key];paint();items[1].focus({preventScroll:true})})
      col.onkeydown=e=>{
       if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key)){
        e.preventDefault();move((e.key.endsWith('Up')?-1:1)*(e.key.startsWith('Page')?5:1))
       }
      }
      let last=-Infinity
      col.addEventListener('wheel',e=>{
       e.preventDefault()
       if(e.deltaY&&e.timeStamp-last>75){move(Math.sign(e.deltaY));last=e.timeStamp}
      },{passive:false})
      paint()
     })
     pop.querySelector('[data-action=confirm]').onclick=()=>commit(t.join(':'))
    }
    const r=btn.getBoundingClientRect(),h=pop.offsetHeight
    pop.style.left=Math.max(8,Math.min(i?r.right-pop.offsetWidth:r.left,innerWidth-pop.offsetWidth-8))+'px'
    pop.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+h+12<innerHeight?r.bottom+4:r.top>h+12?r.top-h-4:r.bottom+4))+'px'
    ;(pop.querySelector('.is-selected')||pop.querySelector('[data-date], [data-time-hour]'))?.focus({preventScroll:true})
   }
  })
 }
 end.insertAdjacentHTML('beforeend','<div id="ar-end-help" data-typography-role="body-m">不填结束时间，将持续回复，直到手动关闭。</div>')
 end.querySelectorAll('.tui-picker__trigger').forEach(button=>button.setAttribute('aria-describedby','ar-end-help'))
 const clean = html => {
   const fragment = doc.createElement('template')
   fragment.innerHTML = html
   for (const el of fragment.content.querySelectorAll('*')) {
     if (!/^(B|STRONG|I|EM|U|BR|DIV|P|LI|OL|UL)$/.test(el.tagName)) el.replaceWith(...el.childNodes)
     else for (const attr of [...el.attributes]) el.removeAttribute(attr.name)
   }
   return fragment.innerHTML
 }
 for(const [cmd,label,title] of formats){
  const button=$('ar-'+cmd).querySelector('button')
  button.title=title;button.setAttribute('aria-label',title)
  button.onmousedown=e=>e.preventDefault()
  button.onclick=e=>{e.preventDefault();message.focus();doc.execCommand(cmd,false,null);dirty()}
 }
 message.onpaste=e=>{e.preventDefault();doc.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}
 message.ondrop=e=>e.preventDefault()
 function status(text,error=false){
  note.textContent=text;note.classList.toggle('wm-error',error)
 }
 function sync(){
  contacts.closest("label").dataset.state=contacts.checked?"selected":"default"
  toggle.closest('label').dataset.state=toggle.checked?'selected':'default'
  body.hidden=!toggle.checked

 }
 function restore(){
  const v=values()
  toggle.checked=v.enabled;contacts.checked=v.contacts
  start.value=v.start;end.value=v.scheduled===false?'':v.end;if(v.rich)message.innerHTML=clean(v.rich)
  else message.textContent=v.message
  sync()
  status('')
 }
 function dirty(){sync();status('')}
 toggle.onchange=()=>{
  if(toggle.checked)return dirty()
  owner.autoReply={...values(),enabled:false}
  save();restore()
 }
 contacts.onchange=start.oninput=end.oninput=dirty
 message.oninput=()=>{if(!message.textContent.trim())message.replaceChildren();dirty()}
 $('ar-reset').querySelector('button').onclick=restore
 $('ar-save').querySelector('button').onclick=()=>{
  function invalid(input,text){status(text,true);input.focus()}
  if(toggle.checked){
   if(!start.value)return invalid(start,'请选择开始时间')
   if(end.partial)return invalid(end,'请完整选择结束日期和时间，或将两项都留空')
   if(end.value && Date.parse(end.value)<=Date.parse(start.value))return invalid(end,'结束时间须晚于开始时间')
   if(end.value && Date.parse(end.value)<=Date.now())return invalid(end,'结束时间须晚于当前时间')
  }
  const plain=(message.innerText||message.textContent||'').trim()
  if(toggle.checked&&!plain)return invalid(message,'请填写自动回复内容')
  owner.autoReply={enabled:toggle.checked,contacts:contacts.checked,start:start.value,end:end.value,message:plain,rich:clean(message.innerHTML)}
  save()
  restore()
 }
 restore()
}
