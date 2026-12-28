import { splitButton, bindSplits } from './format-splits.js'
import {formatFields,bindFields,place} from './format-fields.js'
import {renderHtmlComponent as render} from '@text-to-ui/components-html'

// V48 toolbar.js and workbench.js scriptGlyphs. Keep the color swatch inside the SVG for overflow clones.
const tools=[
 ['后退','undo','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>'],
 ['前进','redo','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg>'],
 ['格式刷','paint','<svg class="format-icon tool-vector" width="24" height="24" viewBox="-8.05 -92.48 112 112" aria-hidden="true" fill="currentColor"><path d="M60.67 -48.77Q60 -48.77 59.42 -49.34Q58.85 -49.92 58.85 -50.59L58.85 -71.81Q58.85 -74.3 57.65 -76.32Q56.45 -78.34 54.43 -79.54Q52.42 -80.74 50.02 -80.74Q47.62 -80.74 45.55 -79.54Q43.49 -78.34 42.29 -76.27Q41.09 -74.21 41.09 -71.81L41.09 -50.59Q41.09 -49.82 40.56 -49.3Q40.03 -48.77 39.36 -48.77L28.8 -48.77Q25.82 -48.77 23.33 -47.28Q20.83 -45.79 19.34 -43.3Q17.86 -40.8 17.86 -37.82L17.76 -15.07Q17.76 -9.22 16.94 -4.66Q16.13 -0.1 14.69 2.21Q13.92 3.46 14.16 4.75Q14.4 6.05 15.36 6.91Q16.32 7.78 17.66 7.78L70.85 7.78Q73.82 7.78 76.32 6.29Q78.82 4.8 80.3 2.26Q81.79 -0.29 81.79 -3.26L81.79 -37.82Q81.79 -40.8 80.3 -43.3Q78.82 -45.79 76.32 -47.28Q73.82 -48.77 70.85 -48.77L60.67 -48.77ZM39.26 -42.82Q42.53 -42.82 44.78 -45.07Q47.04 -47.33 47.04 -50.59L47.04 -71.81Q47.04 -73.06 47.9 -73.87Q48.77 -74.69 49.92 -74.69Q51.17 -74.69 51.98 -73.87Q52.8 -73.06 52.8 -71.81L52.8 -50.59Q52.8 -47.33 55.1 -45.07Q57.41 -42.82 60.67 -42.82L70.85 -42.82Q72.86 -42.82 74.35 -41.38Q75.84 -39.94 75.84 -37.82Q75.84 -36.77 75.84 -35.71L23.81 -35.71L23.81 -37.82Q23.81 -39.94 25.3 -41.38Q26.78 -42.82 28.8 -42.82L39.26 -42.82ZM60.38 1.73Q62.88 -4.61 62.88 -10.75L62.88 -22.75Q62.88 -24 62.02 -24.86Q61.15 -25.73 59.9 -25.73Q58.66 -25.73 57.79 -24.86Q56.93 -24 56.93 -22.75L56.93 -10.75Q56.93 -7.87 56.06 -4.61Q55.2 -1.34 53.76 1.73L40.42 1.73Q43.01 -4.8 43.01 -10.75L43.01 -22.75Q43.01 -24 42.14 -24.86Q41.28 -25.73 40.03 -25.73Q38.78 -25.73 37.87 -24.86Q36.96 -24 36.96 -22.75L36.96 -10.75Q36.96 -7.78 36.14 -4.56Q35.33 -1.34 33.79 1.73L21.5 1.73Q23.81 -4.99 23.81 -15.07L23.81 -29.76L75.84 -29.76L75.84 -3.26Q75.84 -1.15 74.4 0.29Q72.96 1.73 70.85 1.73L60.38 1.73Z"/></svg>'],
 ['删除格式','removeFormat','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/></svg>'],
 ['增大字号','larger','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7M18.5 3.5v7"/></svg>'],
 ['减小字号','smaller','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7"/></svg>'],
 ['字体颜色','foreColor','<svg class="format-icon color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M5.3 17 12 4 18.7 17M7.7 12.4h8.6"/><rect x="3" y="20" width="18" height="3" rx="1" fill="#242b36" stroke="none"/></svg>'],
 ['字体背景','hiliteColor','<svg class="format-icon color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><rect width="24" height="24" rx="4" fill="#fff08a" stroke="none"/><path d="M5.3 18.5 12 5.5 18.7 18.5M7.7 13.9h8.6" style="fill:none;stroke:var(--letter-ink,#191919);stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round"/></svg>'],
 ['加粗','bold','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/></svg>'],
 ['斜体','italic','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/></svg>'],
 ['下划线','underline','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/></svg>'],
 ['删除线','strikeThrough','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" x2="20" y1="12" y2="12"/></svg>'],
 ['下标','subscript','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 4l10 12M12 4 2 16M15 14a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>'],
 ['上标','superscript','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 9l10 12M12 9 2 21M15 5a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>'],
 ['对齐方式','align','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/></svg>'],
 ['数字符号','insertOrderedList','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/></svg>'],
 ['项目符号','insertUnorderedList','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/></svg>'],
 ['减少缩进','outdent','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H11"/><path d="M21 12H11"/><path d="M21 19H11"/><path d="m7 8-4 4 4 4"/></svg>'],
 ['增加缩进','indent','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H11"/><path d="M21 12H11"/><path d="M21 19H11"/><path d="m3 8 4 4-4 4"/></svg>'],
 ['行距','spacing','<svg class="format-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M9 5h12M9 12h12M9 19h12M4 4v16M2 7l2-3 2 3M2 17l2 3 2-3"/></svg>'],
 ['查找','find','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>'],
 ['插入图片','image','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'],
 ['插入表格','table','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>'],
 ['插入超链接','link','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg>'],
 ['插入表情','emoji','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>'],
 ['插入分割线','insertHorizontalRule','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 12h20M7 6h10M7 18h10"/></svg>'],
 ['插入代码','code','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>']
]
const moreIcon='<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><g fill="rgba(0,0,0,.902)" stroke="none"><path fill-rule="evenodd" d="M12 22.99Q14.98 22.99 17.51 21.52Q20.04 20.04 21.52 17.51Q22.99 14.98 22.99 12Q22.99 9.02 21.52 6.49Q20.04 3.96 17.51 2.48Q14.98 1.01 12 1.01Q9.02 1.01 6.49 2.48Q3.96 3.96 2.48 6.49Q1.01 9.02 1.01 12Q1.01 14.98 2.48 17.51Q3.96 20.04 6.49 21.52Q9.02 22.99 12 22.99ZM12 2.5Q14.57 2.5 16.75 3.78Q18.94 5.06 20.22 7.25Q21.5 9.43 21.5 12Q21.5 14.57 20.22 16.75Q18.94 18.94 16.75 20.22Q14.57 21.5 12 21.5Q9.41 21.5 7.22 20.22Q5.04 18.94 3.77 16.75Q2.5 14.57 2.5 12Q2.5 9.43 3.77 7.25Q5.04 5.06 7.22 3.78Q9.41 2.5 12 2.5Z"/><path transform="translate(0 2.25)" d="M13.75 6.5Q13.75 5.76 13.24 5.26Q12.72 4.75 12 4.75Q11.28 4.75 10.76 5.26Q10.25 5.76 10.25 6.5Q10.25 7.22 10.76 7.74Q11.28 8.26 12 8.26Q12.72 8.26 13.24 7.74Q13.75 7.22 13.75 6.5Z"/><path transform="translate(0 -2.25)" d="M13.75 17.5Q13.75 16.78 13.24 16.26Q12.72 15.74 12 15.74Q11.28 15.74 10.76 16.26Q10.25 16.78 10.25 17.5Q10.25 18.22 10.76 18.73Q11.28 19.25 12 19.25Q12.72 19.25 13.24 18.73Q13.75 18.22 13.75 17.5Z"/></g></svg>'
function withIcon(button,svg){
 return button.replace(/<svg[\s\S]*?<\/svg>/,svg)
}
export function toolbar(){
 const dividers=['redo','removeFormat','smaller','superscript','insertUnorderedList','find']
 const divider='<span class="format-divider" role="separator" aria-orientation="vertical"></span>'
 const more=(group,label)=>withIcon(render('button',{label,mode:'icon',variant:'ghost',icon:'action/more',extraAttrs:' title="'+label+'" data-more="'+group+'" aria-expanded="false" aria-haspopup="menu" hidden'}),moreIcon)
 return tools.map(([label,cmd,svg])=>{
  const button=splitButton(cmd,label)||render('button',{label,mode:'icon',variant:'ghost',icon:'action/add',extraAttrs:' title="'+label+'" data-format="'+cmd+'"'})
  return (cmd==='larger'?formatFields():'')+withIcon(button,svg)+
   (cmd==='find'?more('format','格式区更多'):'')+(dividers.includes(cmd)?divider:'')
 }).join('')+more('insert','插入区更多')
}

function bindOverflow(bar){
 const doc=bar.ownerDocument
 const nodes=[...bar.children]
 const format=bar.querySelector('[data-more=format]'),insert=bar.querySelector('[data-more=insert]')
 const boundary=format.nextElementSibling
 const first=nodes.slice(0,nodes.indexOf(format))
 const last=nodes.slice(nodes.indexOf(boundary)+1,-1)
 const divider=node=>node.classList.contains('format-divider')
 const movable=first.filter(node=>node.dataset.picker||node.dataset.split)
 function menu(trigger){
  const panel=doc.createElement('div')
  panel.className='format-options format-overflow tui-advanced-menu__panel'
  panel.popover='auto'
  panel.setAttribute('role','menu')
  panel.setAttribute('aria-label',trigger.title)
  bar.append(panel)
  panel.onbeforetoggle=e=>trigger.setAttribute('aria-expanded',String(e.newState==='open'))
  trigger.popoverTargetElement=panel
  trigger.onclick=e=>{
   e.preventDefault()
   e.stopPropagation()
   if(panel.matches(':popover-open'))return panel.hidePopover()
   panel.hidden=false
   panel.showPopover()
   panel.scrollTop=0
   place(panel,trigger)
  }
  return panel
 }
 const formatMenu=menu(format),insertMenu=menu(insert)
 function fill(panel,items){
  panel.replaceChildren()
  for(const item of items){
   if(divider(item))continue
   if(item.dataset.split){
    item.hidden=false
    const group=doc.createElement('div')
    group.className='format-picker-row'
    group.append(item.title,item)
    panel.append(group)
    continue
   }
   if(item.dataset.picker){
    item.hidden=false
    const label=doc.createElement('label')
    label.className='format-picker-row'
    const icon=bar.querySelector('[data-format=larger] svg').cloneNode(true)
    icon.querySelector('path').setAttribute('d',{
     '样式':'M4 5h16M4 10h16M4 15h10M4 20h10',
     '字体':'M4 7V4h16v3M12 4v16M8 20h8',
     '字号':'M2 19 8 5l6 14M5 13h6M16 10h6M19 10v9'
    }[item.dataset.picker])
    label.append(icon,item.dataset.picker,item)
    panel.append(label)
    continue
   }
   const row=doc.createElement('button')
   row.type='button'
   row.className='tui-advanced-menu__item'
   row.setAttribute('role','menuitem')
   row.append(item.querySelector('svg').cloneNode(true),item.title)
   row.onclick=()=>{panel.hidePopover();item.click()}
   panel.append(row)
  }
 }
 function layout(){
  if(!bar.isConnected){observer.disconnect();return}
  bar.dispatchEvent(new Event('format-resize'))
  for(const panel of [formatMenu,insertMenu])if(panel.matches(':popover-open'))panel.hidePopover()
  // Restore controls from right to left so each following sibling is already in place.
  for(const item of movable.slice().reverse()){
   if(item.parentNode!==bar)bar.insertBefore(item,nodes[nodes.indexOf(item)+1])
  }
  for(const node of nodes)node.hidden=false
  const style=getComputedStyle(bar),gap=parseFloat(style.columnGap)
  const available=bar.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
  const widths=new Map(nodes.map(node=>{
   const css=getComputedStyle(node)
   return [node,node.getBoundingClientRect().width+parseFloat(css.marginLeft)+parseFloat(css.marginRight)+gap]
  }))
  let used=-gap
  for(const node of nodes)if(!node.dataset.more)used+=widths.get(node)
  // Reserve each overflow trigger only when its first command moves into the menu.
  function fold(items,keep,trigger,panel){
   let end=items.length
   while(end>keep&&(used>available||divider(items[end-1]))){
    if(end===items.length)used+=widths.get(trigger)
    const node=items[--end]
    node.hidden=true
    used-=widths.get(node)
   }
   trigger.hidden=end===items.length
   fill(panel,items.slice(end))
  }
  fold(last,2,insert,insertMenu)
  fold(first,0,format,formatMenu)
 }
 const observer=new ResizeObserver(layout)
 observer.observe(bar)
}

export function bindFormatting(root,body,notify){
 const doc=root.ownerDocument
 const exec=(cmd,value)=>doc.execCommand(cmd,false,value)
 let brush
 const styles=['bold','italic','underline','strikeThrough']
 const bar=root.querySelector('.format-bar')
 const restore=bindFields(bar,body,exec)
 bindSplits(bar,body,exec,restore,notify)
 bindOverflow(bar)
 root.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.isComposing) return
  const picker = bar.querySelector('#mailPicker:popover-open')
  if (picker) {
   e.preventDefault()
   e.stopPropagation()
   picker.hidePopover()
   restore()
   return
  }
  const panel = bar.querySelector('.format-split-menu:popover-open, .format-overflow:popover-open')
  if (!panel || bar.querySelector('[role=listbox]:popover-open')) return
  e.preventDefault()
  e.stopPropagation()
  const child = panel.querySelector('.format-split-menu:popover-open')
  if (child) child.hidePopover()
  panel.hidePopover()
 }, true)
 bar.onmousedown=e=>{if(e.target.closest('[data-format],[data-split],[data-more],.format-overflow [role=menuitem]'))e.preventDefault()}
 bar.onclick=e=>{
  const cmd=e.target.closest('[data-format]')?.dataset.format
  if(!cmd)return
  body.focus()
  if(cmd==='paint'){
   brush=styles.map(k=>doc.queryCommandState(k))
   notify('请选择要套用格式的文字')
  }else if(cmd==='larger'||cmd==='smaller'){
   const n=Number(doc.queryCommandValue('fontSize'))||3
   exec('fontSize',Math.min(7,Math.max(1,n+(cmd==='larger'?1:-1))))
  }else if(cmd==='find'){
   const query=window.prompt('查找正文')
   if(!query)return
   const walker=doc.createTreeWalker(body,NodeFilter.SHOW_TEXT)
   while(walker.nextNode()){
    const node=walker.currentNode
    const index=node.data.indexOf(query)
    if(index<0)continue
    doc.getSelection().setBaseAndExtent(node,index,node,index+query.length)
    node.parentElement.scrollIntoView({block:'nearest'})
    return
   }
   notify('正文中未找到匹配内容')
  }else if(cmd==='code')exec('formatBlock','pre')
  else if(cmd==='image'){
   const input=root.querySelector('[type=file]')
   input.onchange=()=>{
    const file=input.files[0]
    if(!file||!/^image\/(png|jpeg|gif|webp)$/.test(file.type))return
    const reader=new FileReader()
    reader.onload=()=>{body.focus();exec('insertImage',reader.result)}
    reader.readAsDataURL(file)
    input.value=''
   }
   input.click()
  }else if(cmd==='table')exec('insertHTML','<table><tbody>'+('<tr>'+'<td><br></td>'.repeat(3)+'</tr>').repeat(3)+'</tbody></table><p><br></p>')
  else if(cmd==='link'){
   const url=window.prompt('请输入链接地址','https://')
   if(!url)return
   if(!/^https?:\/\/[^\s]+$/i.test(url))return notify('请输入完整的 HTTP 或 HTTPS 地址')
   if(doc.getSelection().isCollapsed){
    const a=doc.createElement('a')
    a.href=url
    a.textContent=url
    exec('insertHTML',a.outerHTML)
   }else exec('createLink',url)
  }else if(cmd==='emoji')exec('insertText','😊')
  else exec(cmd)
 }
 body.onmouseup=()=>{
  if(!brush||doc.getSelection().isCollapsed)return
  styles.forEach((k,i)=>{if(doc.queryCommandState(k)!==brush[i])exec(k)})
  brush=null
  notify('')
 }
 body.onpaste=e=>{e.preventDefault();exec('insertText',e.clipboardData.getData('text/plain'))}
 body.ondrop=e=>e.preventDefault()
}
