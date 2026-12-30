import {bindTitlebarOverflow,renderHtmlComponent} from '@text-to-ui/components-html'
import {UNDO_ICON_SVG} from './mail-icons.js'
import {act,current,state,watch} from './state.js'

const choices={
 reply:['回复','回复（带附件）','引用原文','不引用原文'],
 'reply-all':['回复全部','回复全部（带附件）','引用原文','不引用原文'],
 forward:['转发','不带附件转发','作为附件转发','引用原文','不引用原文']
}

export function bindMailActions(doc){
 // The stock overflow binding captures its items at mount. Bind a fresh group
 // so it measures each complete split control, including the chevron.
 const original=doc.querySelector('[data-block="titlebar-action-overflow"]')
 const group=original.cloneNode(true)
 for(const [id,menuItems] of Object.entries(choices)){
  const item=group.querySelector('[data-overflow-item][data-action="'+id+'"]')
  const template=doc.createElement('template')
  template.innerHTML=renderHtmlComponent('button',{mode:'split-dropdown',label:menuItems[0],iconName:'action/'+id,menuItems})
  const split=template.content.firstElementChild
  Object.assign(split.dataset,{action:id,slot:'main-detail-action',overflowItem:'true',buttonType:'split-dropdown'})
  split.style.flex='0 0 auto'
  split.addEventListener('click',event=>{
   const button=event.target.closest('button')
   if(!button||button.hasAttribute('aria-haspopup')||state.editor)return
   act(id,button.textContent.trim())
  })
  item.replaceWith(split)
 }
 original.replaceWith(group)
 const unbindOverflow=bindTitlebarOverflow(group.parentElement)
 group.querySelectorAll('[data-action="recall"] svg,[data-overflow-action="recall"] svg').forEach(svg=>{svg.outerHTML=UNDO_ICON_SVG})
 const syncFlagLabel=()=>{
  const flagged=Boolean(current()?.important)
  const text=flagged?'取消旗标':'标记旗标'
  group.querySelectorAll('[data-action="mark-important"],[data-overflow-action="mark-important"]').forEach(el=>{
   const labelNode=el.querySelector('[data-slot="label"]')
   if(labelNode)labelNode.textContent=text
   el.setAttribute('aria-label',text)
   if(el.hasAttribute('title'))el.setAttribute('title',text)
  })
 }
 const stopWatch=watch(syncFlagLabel)
 syncFlagLabel()
 return ()=>{
  stopWatch()
  unbindOverflow?.()
 }
}
