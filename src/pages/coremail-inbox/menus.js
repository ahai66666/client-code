// Standalone panels share the same open-menu state as the built-in triggers.
export function togglePanel(trigger,panel){
 const open=panel.hidden
 for(const other of trigger.ownerDocument.querySelectorAll('[role="menu"]:not([hidden])')){
  if(!other.getClientRects().length)continue
  other.hidden=true
  const owner=other.closest('[data-quick], [data-slot="actions"], .quick, .mail-line')
  owner?.querySelector('[aria-expanded="true"]')?.setAttribute('aria-expanded','false')
  const wrapper=other.closest('.recipient-menu,.filter-panel')
  if(wrapper)wrapper.hidden=true
 }
 panel.hidden=!open
 panel.firstElementChild.hidden=false
 trigger.setAttribute('aria-expanded',String(open))
 if(open){
  const anchor=trigger.getBoundingClientRect()
  const parent=panel.offsetParent.getBoundingClientRect()
  const pane=panel.closest('.mail-scroll,[data-composition-id="mail-reader"]')
  const right=Math.min(window.innerWidth-8,pane.getBoundingClientRect().right)
  const end=anchor.left+panel.offsetWidth>right
  panel.dataset.align=end?'end':'start'
  panel.style.right='auto'
  panel.style.left=((end?anchor.right-panel.offsetWidth:anchor.left)-parent.left)+'px'
 }
}

export function fitMenu(panel,host){
 requestAnimationFrame(()=>{
  if(!panel?.isConnected||panel.hidden)return
  panel.placement?.cancel()
  const box=panel.getBoundingClientRect(),bounds=host.getBoundingClientRect()
  const offset=Math.max(bounds.left-box.left,Math.min(0,bounds.right-box.right))
  if(offset)panel.placement=panel.animate({translate:[offset+'px',offset+'px']},{fill:'forwards'})
 })
}
