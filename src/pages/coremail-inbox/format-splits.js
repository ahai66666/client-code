import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { place } from './format-fields.js'
import { createColorPicker } from './format-color.js'

const colorCommands = ['foreColor', 'hiliteColor']
const choices = {
  align: [
    ['左对齐', 'justifyLeft'], ['居中对齐', 'justifyCenter'],
    ['右对齐', 'justifyRight'], ['两端对齐', 'justifyFull']
  ],
  insertOrderedList: [
    ['1. 2. 3.', 'decimal'], ['a. b. c.', 'lower-alpha'], ['A. B. C.', 'upper-alpha'],
    ['i. ii. iii.', 'lower-roman'], ['I. II. III.', 'upper-roman'], ['一、二、三、', 'cjk-ideographic']
  ],
  insertUnorderedList: [
    ['● 实心圆点', 'disc'], ['○ 空心圆点', 'circle'], ['■ 实心方块', 'square'], ['— 短横线', '"- "']
  ],
  spacing: [
    ['单倍行距', '1'], ['1.5倍行距', '1.5'], ['2倍行距', '2'],
    ['2.5倍行距', '2.5'], ['3倍行距', '3'], ['自定义行距', 'custom']
  ]
}

export function splitButton(cmd, label) {
  if (!choices[cmd] && !colorCommands.includes(cmd)) return ''
  return render('button', {
    mode: 'split-dropdown', iconOnly: true, label, iconName: 'action/add',
    menuItems: choices[cmd]?.map(([text]) => text) || [label]
  }).replace('<div ', '<div data-split="' + cmd + '" title="' + label + '" ')
}

export function bindSplits(bar, body, exec, restore, notify) {
  const doc = body.ownerDocument
  const selection = doc.getSelection()
  const openPicker = createColorPicker(bar, restore)
  function selectedLists(tag) {
    const node = selection.anchorNode
    const element = node?.nodeType === 1 ? node : node?.parentElement
    const list = element?.closest(tag)
    if (list && body.contains(list) && (selection.isCollapsed || list.contains(selection.focusNode))) {
      return [list]
    }
    // Select All can anchor the range on the editor itself, outside the list.
    if (selection.isCollapsed) return []
    return [...body.querySelectorAll(tag)].filter(item => selection.containsNode(item, true))
  }

  for (const split of bar.querySelectorAll('[data-split]')) {
    const cmd = split.dataset.split
    const options = choices[cmd]
    const main = split.querySelector('.tui-split-button__main')
    const trigger = split.querySelector('.tui-split-button__trigger')
    const panel = split.querySelector('[role=menu]')
    const swatch = main.querySelector('rect')
    const tag = { insertOrderedList: 'ol', insertUnorderedList: 'ul' }[cmd]
    main.dataset.format = cmd
    main.title = split.title
    trigger.setAttribute('aria-label', '展开' + split.title)
    if (colorCommands.includes(cmd)) {
      panel.remove()
      trigger.setAttribute('aria-haspopup', 'dialog')
      trigger.setAttribute('aria-controls', 'mailPicker')
      let color = swatch.getAttribute('fill')
      function commit(next, keepOpen = false) {
        color = next
        swatch.setAttribute('fill', color)
        if (cmd === 'hiliteColor') {
          const [r, g, b] = color.slice(1).match(/../g).map(pair => parseInt(pair, 16))
          main.style.setProperty('--letter-ink', r * .299 + g * .587 + b * .114 < 140 ? '#fff' : '#191919')
        }
        if (!keepOpen) split.closest('.format-overflow:popover-open')?.hidePopover()
        restore()
        exec(cmd, color)
      }
      main.onclick = e => {
        e.stopPropagation()
        commit(color)
      }
      trigger.onclick = e => {
        e.preventDefault()
        e.stopPropagation()
        openPicker(split, trigger, color, commit)
      }
      continue
    }

    let value = options[0][1]
    panel.className = 'format-options format-split-menu tui-advanced-menu__panel'
    panel.setAttribute('aria-label', split.title)
    panel.popover = 'auto'
    trigger.popoverTargetElement = panel
    panel.onbeforetoggle = e => trigger.setAttribute('aria-expanded', String(e.newState === 'open'))
    const close = () => {
      if (panel.matches(':popover-open')) panel.hidePopover()
    }
    bar.addEventListener('format-resize', close)

    function apply(next, toggle = false) {
      close()
      split.closest('.format-overflow:popover-open')?.hidePopover()
      restore()
      if (next === 'custom') {
        const input = window.prompt('请输入行距倍数', value)
        if (input === null) return
        const n = Number(input)
        if (!Number.isFinite(n) || n <= 0) return notify('请输入大于零的行距倍数')
        next = String(n)
      }
      value = next
      if (cmd === 'align') exec(value)
      else if (cmd === 'spacing') {
        body.style.lineHeight = value
        body.dispatchEvent(new Event('input', { bubbles: true }))
      } else if (tag) {
        // Choosing a different marker must not toggle an existing list off.
        if (toggle || !selectedLists(tag).length) exec(cmd)
        for (const list of selectedLists(tag)) list.style.listStyleType = value
      }
    }

    main.onclick = e => {
      e.stopPropagation()
      apply(value, true)
    }
    const rows = [...panel.querySelectorAll('button')]
    rows.forEach((row, i) => {
      const next = options[i][1]
      row.setAttribute('role', 'menuitemradio')
      row.onclick = e => {
        e.stopPropagation()
        apply(next)
      }
    })
    trigger.onclick = e => {
      e.preventDefault()
      e.stopPropagation()
      if (panel.matches(':popover-open')) return close()
      let selected = value
      if (cmd === 'align') selected = options.find(([, key]) => doc.queryCommandState(key))?.[1] || value
      if (tag) selected = selectedLists(tag)[0]?.style.listStyleType || value
      const active = options.findIndex(([, key]) => key === selected)
      rows.forEach((row, i) => row.setAttribute('aria-checked', String(i === active || (active < 0 && options[i][1] === 'custom'))))
      panel.hidden = false
      panel.showPopover()
      panel.scrollTop = 0
      place(panel, split)
    }
  }
}
