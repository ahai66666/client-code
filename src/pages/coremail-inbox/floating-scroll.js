// One draggable thumb follows the innermost scrollable pane under the pointer.
export function bindFloatingScroll(doc) {
  const thumb = doc.createElement('div')
  thumb.className = 'mail-floating-thumb'
  thumb.hidden = true
  doc.body.append(thumb)
  const controller = new AbortController()
  const options = {signal: controller.signal, capture:true}
  let pane, drag, x, y, ratio
  function paint() {
    if (!pane || !pane.isConnected || pane.scrollHeight <= pane.clientHeight) {
      thumb.hidden = true
      return
    }
    const rect = pane.getBoundingClientRect()
    const height = pane.clientHeight
    const size = Math.min(height, Math.max(28,height * height / pane.scrollHeight))
    ratio = (height - size) / (pane.scrollHeight - height)
    thumb.hidden = false
    thumb.style.height = size + 'px'
    thumb.style.top = (rect.top + pane.clientTop + pane.scrollTop * ratio) + 'px'
    thumb.style.right = (doc.documentElement.clientWidth - rect.right) + 'px'
  }
  const observer = new ResizeObserver(paint)
  function follow(element) {
    if (drag || element === thumb) return
    let next = element?.closest('.mail-overlay-scroll')
    while (next && next.scrollHeight <= next.clientHeight) {
      next = next.parentElement?.closest('.mail-overlay-scroll')
    }
    if (pane !== next) {
      observer.disconnect()
      pane = next
      if (pane) observer.observe(pane)
    }
    paint()
  }
  function refresh() {
    for (const el of doc.querySelectorAll('.tui-block-primary-nav__nav,.mail-scroll,.tui-pattern-runtime__scroll-body,.settings-col,.compose-body,.cm-scroll,#ar-text')) {
      if (!el.classList.contains('mail-overlay-scroll')) el.classList.add('mail-overlay-scroll')
    }
    if (x != null) follow(doc.elementFromPoint(x,y))
  }
  const changes = new MutationObserver(refresh)
  changes.observe(doc.body,{childList:true,subtree:true})
  refresh()
  doc.addEventListener('pointermove', e => {
    x = e.clientX
    y = e.clientY
    if (drag) {
      if (ratio) pane.scrollTop = drag.start + (y-drag.y)/ratio
    } else follow(e.target)
  },options)
  doc.addEventListener('pointerout', e => {
    if (!e.relatedTarget && !drag) { x = null; follow(null) }
  },options)
  doc.addEventListener('scroll',paint,options)
  window.addEventListener('resize',paint,options)
  window.addEventListener('blur',() => { x = null; follow(null) },options)
  thumb.onpointerdown = e => {
    if (!pane || e.button !== 0) return
    e.preventDefault()
    drag = {start:pane.scrollTop,y:e.clientY}
    thumb.setPointerCapture(e.pointerId)
  }
  thumb.onlostpointercapture = () => {
    drag = null
    follow(doc.elementFromPoint(x,y))
  }
  return () => {
    changes.disconnect()
    observer.disconnect()
    controller.abort()
    thumb.remove()
  }
}
