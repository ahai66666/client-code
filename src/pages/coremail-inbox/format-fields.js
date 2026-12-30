import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { getComposeFonts } from '../../api/compose-fonts.js'

const blocks = {
  正文: 'p',
  一级标题: 'h1',
  二级标题: 'h2',
  三级标题: 'h3',
  四级标题: 'h4',
  引用: 'blockquote'
}
const sizes = [12, 14, 16, 18, 20, 24, 28, 32, 36]
const { fonts, themes, local, norm, css, weights, familyKey } = getComposeFonts()
const labels = ['样式', '字体', '字号']
let recent = []
try {
  const saved = JSON.parse(localStorage.getItem('coremail.fonts') || '[]')
  recent = saved
    .map(([id, w]) => [fonts.find((f) => f.id === id), w])
    .filter(([f, w]) => f && weights[w])
    .slice(0, 3)
} catch {}

export function formatFields() {
  return (
    render('select', {
      label: '样式',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: Object.keys(blocks),
      value: '正文'
    }) +
    render('select', {
      label: '字体',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: ['HarmonyOS Sans'],
      value: 'HarmonyOS Sans'
    }) +
    render('select', {
      label: '字号',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: sizes.map((n) => n + 'px'),
      value: '16px'
    })
  )
}

export function place(panel, anchor) {
  const { innerHeight, innerWidth } = anchor.ownerDocument.defaultView
  const r = anchor.getBoundingClientRect()
  const below = innerHeight - r.bottom - 12,
    above = r.top - 12
  const up = below < Math.min(panel.scrollHeight, 360) && above > below
  panel.style.maxHeight = Math.min(360, up ? above : below) + 'px'
  const x = r.left + panel.offsetWidth <= innerWidth - 8 ? r.left : r.right - panel.offsetWidth
  panel.style.left = Math.max(8, Math.min(x, innerWidth - panel.offsetWidth - 8)) + 'px'
  panel.style.top = (up ? r.top - panel.offsetHeight - 4 : r.bottom + 4) + 'px'
}

export function bindFields(bar, body, exec, applySize) {
  const doc = body.ownerDocument
  const view = doc.defaultView
  const selection = doc.getSelection()
  let saved
  function remember() {
    if (
      selection.rangeCount &&
      body.contains(selection.anchorNode) &&
      body.contains(selection.focusNode)
    )
      saved = selection.getRangeAt(0).cloneRange()
  }
  body.addEventListener('blur', remember)
  bar.addEventListener('pointerdown', remember)
  function restore() {
    body.focus()
    if (saved && body.contains(saved.commonAncestorContainer)) {
      selection.removeAllRanges()
      selection.addRange(saved)
    }
  }
  // Chrome accepts only 1–7 for fontSize. Convert newly formatted runs to exact pixels.
  let pendingSize
  function convertSize() {
    if (!pendingSize) return
    for (const font of body.querySelectorAll('font[size="7"]')) {
      if (pendingSize.previous.has(font)) continue
      font.removeAttribute('size')
      font.style.fontSize = pendingSize.value
    }
    if (!selection.isCollapsed) pendingSize = null
  }
  body.addEventListener('input', convertSize)
  body.addEventListener('pointerdown', () => {
    pendingSize = null
  })
  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-format]')) pendingSize = null
  })
  const defaults = [
    '正文',
    view.getComputedStyle(body).fontFamily.split(',')[0].replace(/["']/g, ''),
    view.getComputedStyle(body).fontSize
  ]
  const pickers = []
  const closeAll = (except = null) => {
    for (const p of pickers) if (p !== except) p.close()
  }
  const onDocPointerDown = (e) => {
    if (!body.isConnected) {
      doc.removeEventListener('pointerdown', onDocPointerDown, true)
      return
    }
    for (const p of pickers) {
      if (p.opened() && !p.field.contains(e.target) && !p.panel.contains(e.target)) p.close()
    }
  }
  doc.addEventListener('pointerdown', onDocPointerDown, true)
  bar.querySelectorAll(':scope > .tui-select').forEach((field, index) => {
    const label = labels[index],
      trigger = field.querySelector('.tui-select__trigger')
    const input = field.querySelector('input'),
      control = input || trigger
    const panel = field.querySelector('[role=listbox]')
    field.dataset.picker = label
    control.setAttribute('aria-label', label)
    panel.id = 'compose-options-' + index
    panel.setAttribute('aria-label', label)
    control.setAttribute('aria-controls', panel.id)
    panel.className = 'format-options tui-advanced-menu__panel'
    panel.popover = 'manual'
    panel.hidden = false
    let value = defaults[index],
      active = -1
    if (input) input.value = value
    else trigger.querySelector('[data-slot=value]').textContent = value
    const opened = () => panel.matches(':popover-open')
    function close() {
      if (opened()) panel.hidePopover()
      control.setAttribute('aria-expanded', 'false')
      control.removeAttribute('aria-activedescendant')
      if (input) input.value = value
    }
    function display(text) {
      if (value === text) return
      value = text
      if (input) input.value = text
      else trigger.querySelector('[data-slot=value]').textContent = text
    }
    const picker = { field, panel, close, opened }
    pickers.push(picker)
    function apply(text, font, weight = 'Regular') {
      display(text)
      close()
      field.closest('.format-overflow:popover-open')?.hidePopover()
      restore()
      if (index === 0) {
        exec('formatBlock', blocks[text])
      } else if (index === 1) {
        exec('fontName', css(font))
        if (font.multi) {
          if (doc.queryCommandState('bold') !== (weight === 'Bold')) exec('bold')
          if (weight === 'Light') {
            for (const node of body.querySelectorAll('font[face]')) {
              if (selection.containsNode(node, true)) node.style.fontWeight = weights[weight]
            }
          }
        }
        recent = [[font, weight], ...recent.filter(([f]) => familyKey(f) !== familyKey(font))].slice(
          0,
          3
        )
        try {
          localStorage.setItem('coremail.fonts', JSON.stringify(recent.map(([f, w]) => [f.id, w])))
        } catch {}
      } else if (applySize) {
        applySize(parseFloat(value))
      } else {
        pendingSize = { value, previous: new Set(body.querySelectorAll('font[size="7"]')) }
        exec('fontSize', '7')
        convertSize()
      }
      remember()
    }
    function show(query = '') {
      active = -1
      control.removeAttribute('aria-activedescendant')
      panel.replaceChildren()
      let count = 0
      function row(text, choose, f, w) {
        const button = doc.createElement('button')
        button.type = 'button'
        button.className = 'tui-advanced-menu__item'
        button.id = panel.id + '-' + count++
        button.setAttribute('role', 'option')
        button.setAttribute('aria-selected', String(value === text))
        const name = doc.createElement('span')
        name.textContent = text
        button.append(name)
        if (f) button.style.fontFamily = css(f)
        if (w) button.style.fontWeight = weights[w]
        button.onclick = choose
        panel.append(button)
        return button
      }
      if (index === 0) {
        for (const text of Object.keys(blocks)) row(text, () => apply(text))
      } else if (index === 2) {
        for (const n of sizes) row(n + 'px', () => apply(n + 'px'))
      } else {
        const q = norm(query)
        function group(title, list) {
          if (!list.length) return
          const heading = doc.createElement('div')
          heading.className = 'format-heading'
          heading.textContent = title
          panel.append(heading)
          for (const [f, w] of list) {
            const button = row(f.name, () => apply(f.name, f, w), f, w)
            if (f.multi) {
              const choices = doc.createElement('span')
              choices.className = 'format-weights'
              for (const weight of Object.keys(weights)) {
                const option = doc.createElement('span')
                option.textContent = weight
                option.style.fontWeight = weights[weight]
                option.onclick = (e) => {
                  e.stopPropagation()
                  apply(f.name, f, weight)
                }
                choices.append(option)
              }
              button.append(choices)
            }
          }
        }
        const filter = (list) =>
          list.filter((f) => f.aliases.some((a) => norm(a).includes(q))).map((f) => [f, 'Regular'])
        if (!q) group('最近使用', recent)
        group('主题字体', filter(themes))
        group('本地字体', filter(local))
        if (!count) panel.textContent = '未找到匹配的字体'
        const more = doc.createElement('a')
        more.href = 'https://fonts.google.com/?lang=zh_Hans'
        more.target = '_blank'
        more.rel = 'noopener noreferrer'
        more.textContent = '更多字体'
        more.className = 'tui-advanced-menu__item'
        more.onclick = close
        panel.append(more)
      }
      // The shared menu controller hides all closed panels after outside clicks.
      closeAll(picker)
      panel.hidden = false
      if (!opened()) panel.showPopover()
      panel.scrollTop = 0
      control.setAttribute('aria-expanded', 'true')
      place(panel, trigger)
    }
    panel.onmousedown = (e) => e.preventDefault()
    field.onclick = (e) => {
      e.stopPropagation()
      if (!trigger.contains(e.target)) return
      control.focus()
      if (opened() && e.target !== input) close()
      else if (!opened()) {
        show()
        input?.select()
      }
    }
    if (input)
      input.oninput = (e) => {
        e.stopPropagation()
        show(input.value)
      }
    field.onkeydown = (e) => {
      e.stopPropagation()
      if (e.isComposing) return
      if (e.key === 'Escape') {
        close()
        restore()
        return
      }
      if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return
      e.preventDefault()
      if (!opened()) {
        show()
        return
      }
      const options = panel.querySelectorAll('[role=option]')
      if (e.key === 'Enter') {
        if (input && index === 2 && active < 0) {
          const n = Number(input.value.trim().replace(/px$/i, ''))
          if (n >= 1 && n <= 512) apply(n + 'px')
          else input.select()
        } else options[Math.max(0, active)]?.click()
      } else if (options.length) {
        options[active]?.classList.remove('highlight')
        active =
          e.key === 'ArrowDown'
            ? (active + 1) % options.length
            : active <= 0
              ? options.length - 1
              : active - 1
        options[active].classList.add('highlight')
        control.setAttribute('aria-activedescendant', options[active].id)
        options[active].scrollIntoView({ block: 'nearest' })
      }
    }
    field.onfocusout = (e) => {
      if (!field.contains(e.relatedTarget)) close()
    }
    if (index === 2) {
      bar.addEventListener('format-size', e => display(e.detail + 'px'))
    }
    bar.addEventListener('format-resize', close)
    panel.addEventListener('beforetoggle', (e) => {
      if (e.newState === 'open') view.addEventListener('resize', close)
      else view.removeEventListener('resize', close)
    })
  })
  return restore
}
