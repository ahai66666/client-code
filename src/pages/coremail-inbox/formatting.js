import {formatFields,bindFields,place} from './format-fields.js'
import {renderHtmlComponent as render} from '@text-to-ui/components-html'

const tools=[
 ['后退','undo','M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2'],
 ['前进','redo','m15 5 6 6-6 6m6-6H10a6 6 0 0 0-6 6v2'],
 ['格式刷','paint','M3 3h15v6H3zM18 6h3v6h-9v3m-2 0h4v7h-4z'],
 ['删除格式','removeFormat','M4 5h15M12 5 8 20m5-6 7 7m0-7-7 7'],
 ['增大字号','larger','M2 19 9 4l7 15M5 13h8m2-5 4-4 4 4'],
 ['减小字号','smaller','M2 19 8 6l6 13M5 14h6m4-10 4 4 4-4'],
 ['字体颜色','foreColor','M5 16 12 3l7 13M8 11h8M3 21h18'],
 ['字体背景','hiliteColor','M4 16 16 4l5 5L9 21zM3 21h6M12 8l5 5'],
 ['加粗','bold','M6 4h8a4 4 0 0 1 0 8H6zm0 8h9a4 4 0 0 1 0 8H6z'],
 ['斜体','italic','M10 4h9M5 20h9m1-16L9 20'],
 ['下划线','underline','M5 3v7a7 7 0 0 0 14 0V3M4 21h16'],
 ['删除线','strikeThrough','M18 6C16 1 5 2 6 8c1 5 13 2 12 9-1 5-11 5-13 0M2 12h20'],
 ['下标','subscript','M3 5l11 13M14 5 3 18m13-2c1-4 7-2 5 1l-5 4h6'],
 ['上标','superscript','M3 6l11 13M14 6 3 19M16 5c1-4 7-2 5 1l-5 4h6'],
 ['对齐方式','align','M3 5h18M3 10h12M3 15h18M3 20h12'],
 ['数字符号','insertOrderedList','M9 6h12M9 12h12M9 18h12M3 4h1v5m-2 6c1-3 5-1 3 1l-3 3h4'],
 ['项目符号','insertUnorderedList','M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1'],
 ['缩进','indent','M3 4h18M11 9h10m-10 6h10M3 20h18M3 9l3 3-3 3'],
 ['行距','spacing','M5 3v18M2 6l3-3 3 3M2 18l3 3 3-3M11 5h10M11 12h10M11 19h10'],
 ['插入图片','image','M3 3h18v18H3zM3 17l5-5 4 4 5-6 4 5M9 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0'],
 ['插入表格','table','M3 4h18v16H3zM3 10h18M3 15h18M9 10v10m6-10v10'],
 ['插入超链接','link','M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2m2 7a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2'],
 ['插入表情','emoji','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 6 8 0M9 9v1m6-1v1'],
 ['插入分割线','insertHorizontalRule','M2 12h20M6 6h12M6 18h12']
]
export function toolbar(){
 const dividers=['redo','removeFormat','smaller','superscript','insertUnorderedList','spacing']
 const divider='<span class="format-divider" role="separator" aria-orientation="vertical"></span>'
 const more=(group,label)=>render('button',{label,mode:'icon',variant:'ghost',icon:'action/more',extraAttrs:' title="'+label+'" data-more="'+group+'" aria-expanded="false" aria-haspopup="menu" hidden'})
 return tools.map(([label,cmd,path])=>(cmd==='larger'?formatFields():'')+
 render('button',{label,mode:'icon',variant:'ghost',icon:'action/add',extraAttrs:' title="'+label+'" data-format="'+cmd+'"'}).replace(/<svg[\s\S]*?<\/svg>/,'<svg class="format-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(cmd==='bold'?3:1.7)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>')+(cmd==='spacing'?more('format','格式区更多'):'')+(dividers.includes(cmd)?divider:'')).join('')+more('insert','插入区更多')
}

function bindOverflow(bar){
 const doc=bar.ownerDocument
 const nodes=[...bar.children]
 const format=bar.querySelector('[data-more=format]'),insert=bar.querySelector('[data-more=insert]')
 const boundary=format.nextElementSibling
 const first=nodes.slice(0,nodes.indexOf(format))
 const last=nodes.slice(nodes.indexOf(boundary)+1,-1)
 const divider=node=>node.classList.contains('format-divider')
 const fields=first.filter(node=>node.dataset.picker)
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
  const larger=bar.querySelector('[data-format=larger]')
  for(const field of fields)if(field.parentNode!==bar)bar.insertBefore(field,larger)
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
 let brush,alignment=0
 const styles=['bold','italic','underline','strikeThrough']
 const bar=root.querySelector('.format-bar')
 bindFields(bar,body,exec)
 bindOverflow(bar)
 bar.onmousedown=e=>{if(e.target.closest('[data-format],[data-more],.format-overflow [role=menuitem]'))e.preventDefault()}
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
  }else if(cmd==='foreColor'||cmd==='hiliteColor'){
   const picker=root.querySelector('[type=color]')
   picker.onchange=()=>{body.focus();exec(cmd,picker.value)}
   picker.click()
  }else if(cmd==='align')exec(['justifyLeft','justifyCenter','justifyRight','justifyFull'][++alignment%4])
  else if(cmd==='spacing')body.style.lineHeight=body.style.lineHeight==='2'?'1.5':'2'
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
