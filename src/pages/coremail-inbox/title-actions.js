import {bindTitlebarOverflow,renderHtmlComponent} from '@text-to-ui/components-html'
import {act,state} from './state.js'

const choices={
 reply:['回复','回复（带附件）'],
 'reply-all':['回复全部','回复全部（带附件）'],
 forward:['转发','不带附件转发','作为附件转发']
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
 return bindTitlebarOverflow(group.parentElement)
}
