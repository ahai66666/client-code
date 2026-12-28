// V48 mail picker shared by the two compose color commands.
const markup = `<section hidden popover="auto" id="mailPicker" role="dialog" class="tui-component tui-color-picker" data-component="color-picker" data-renderer-key="color-picker" data-logical-component="ColorPicker/Tablet" data-variant="default" data-state="default" data-framework="html" data-color-value="FA2A2F" aria-label="颜色编辑器">
<h3 class="tui-color-picker__title" data-slot="title" data-typography-role="title-s">颜色选择</h3>
<div class="tui-color-picker__tabs" role="tablist" aria-label="颜色模式">
<button type="button" class="tui-color-picker__tab is-selected" role="tab" aria-selected="true" data-color-picker-tab="color-card">色卡</button>
<button type="button" class="tui-color-picker__tab" role="tab" aria-selected="false" data-color-picker-tab="slider">滑块</button>
<button type="button" class="tui-color-picker__tab" role="tab" aria-selected="false" data-color-picker-tab="color-disc">色盘</button>
</div>
<div class="cards">
</div>
<canvas width="176" height="176" aria-label="色盘" hidden>
</canvas>
<button type="button" class="tui-color-picker__mode" data-color-picker-mode aria-label="颜色模式：HSB">
<span data-slot="mode" data-typography-role="body-l">HSB</span>
<span class="tui-color-picker__mode-icon" aria-hidden="true">
</span>
</button>
<div class="tui-color-picker__controls">
<label class="tui-color-picker__field" data-axis="hue">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Hue</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Hue" data-color-picker-axis="hue" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
<label class="tui-color-picker__field" data-axis="saturation">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Saturation</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Saturation" data-color-picker-axis="saturation" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
<label class="tui-color-picker__field" data-axis="brightness">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Brightness</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Brightness" data-color-picker-axis="brightness" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
</div>
<div class="tui-color-picker__divider" role="separator">
</div>
<div class="tui-color-picker__summary">
<span class="tui-color-picker__summary-main">
<span class="tui-color-picker__swatch" data-slot="preview" aria-label="当前颜色">
</span>
<button type="button" class="tui-color-picker__eyedropper" data-slot="eyedropper" aria-label="吸取颜色">
<svg class="tui-color-picker__eyedropper-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" data-icon-manual-fallback="color-picker/eyedropper" data-source="pixso">
<path d="M12.7092 5.73192C12.187 5.20968 11.3402 5.20968 10.818 5.73192C10.2958 6.25416 10.2958 7.10088 10.818 7.62312L12.1787 8.98384L3.66864 17.4946C3.0485 18.1147 2.91928 19.0399 3.28102 19.7871L3.19584 19.8586C2.93472 20.1197 2.93472 20.543 3.19584 20.8042C3.45696 21.0653 3.88032 21.0653 4.14144 20.8042L4.21286 20.719C4.96012 21.0807 5.8853 20.9515 6.50544 20.3314L15.0155 11.8206L16.4916 13.2967C17.0138 13.819 17.8606 13.819 18.3828 13.2967C18.905 12.7745 18.905 11.9278 18.3828 11.4055L17.3798 10.4026L20.2166 7.56576C21.2611 6.52128 21.2611 4.82784 20.2166 3.78336C19.1722 2.73888 17.4787 2.73888 16.4342 3.78336L13.5974 6.62016L12.7092 5.73192ZM4.61398 18.4405L13.1241 9.92978L14.0697 10.8754L5.55958 19.3861C5.29846 19.6472 4.8751 19.6472 4.61398 19.3861C4.35286 19.125 4.35286 19.6472 4.61398 18.4405Z" fill="currentColor" />
</svg>
</button>
</span>
<label class="tui-color-picker__hex" data-slot="hex">
<span data-typography-role="body-s">色值 #</span>
<input class="tui-color-picker__hex-input" type="text" value="FA2A2F" maxlength="6" inputmode="text" aria-label="十六进制色值" data-color-picker-hex />
</label>
</div>
<div class="tui-color-picker__favorites" data-slot="favorites">
<span class="tui-color-picker__favorites-label" data-typography-role="body-s">收藏</span>
<div class="tui-color-picker__favorites-grid">
<button type="button" class="tui-color-picker__favorite tui-color-picker__favorite--add" data-color-picker-add aria-label="添加收藏色">+</button>
</div>
</div>
</section>`

export function createColorPicker(bar, restore) {
  const document = bar.ownerDocument
  const template = document.createElement('template')
  template.innerHTML = markup
  const panel = template.content.firstElementChild
  const q = (s) => panel.querySelector(s),
    all = (s) => Array.from(panel.querySelectorAll(s))
  const hex = q('[data-color-picker-hex]'),
    tabs = all('[role=tab]'),
    tracks = all('input[type=range]'),
    mode = q('[data-color-picker-mode]'),
    disc = q('canvas'),
    grid = q('.cards'),
    favorites = q('.tui-color-picker__favorites-grid')
  let target = null,
    rgb = [0, 0, 0],
    hsb = [0, 0, 0],
    tab = 0,
    useRGB = false,
    saved = []
  const palette =
    'FFFFFF E1E4EA ADB4BF 737B88 444B57 242B36 16191F 080808 000000 FFD6D9 FFE2CE FFF08A DAF6C9 BEF1EC CBE7FF D3DFFF EAD8FF FFD9EC FF8D95 FFB679 FFDA4D 94DA72 5DD6C3 69B9FF 819EFF BE91FF F88AC4 E84026 F78122 FFC400 47B04B 00AA95 008FF5 0A59F7 8644DD E83288 A41625 A24B0A 926000 207330 00695C 00588B 123698 57248F 9F1B61'.split(
      ' ',
    )
  const fromHSV = ([h, s, v]) =>
    [5, 3, 1].map((n) => {
      let k = (n + h / 60) % 6
      return Math.round(
        2.55 * v * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))),
      )
    })
  function toHSV([r, g, b]) {
    const v = Math.max(r, g, b),
      d = v - Math.min(r, g, b)
    return [
      d
        ? ((v === r
            ? (g - b) / d
            : v === g
              ? (b - r) / d + 2
              : (r - g) / d + 4) *
            60 +
            360) %
          360
        : 0,
      v ? (100 * d) / v : 0,
      (100 * v) / 255,
    ]
  }
  const code = () =>
    rgb
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  function read(v) {
    rgb = v
      .replace('#', '')
      .match(/../g)
      .map((x) => parseInt(x, 16))
    hsb = toHSV(rgb)
  }

  function close() {
    if (panel.matches(':popover-open')) panel.hidePopover()
  }
  panel.onbeforetoggle = (e) => {
    const open = e.newState === 'open'
    target?.trigger.setAttribute('aria-expanded', String(open))
    if (!open) {
      target = null
      document.defaultView.removeEventListener('resize', close)
    }
  }
  function apply(keepOpen = false) {
    if (!target) return
    const { commit } = target
    const focus = keepOpen && document.activeElement
    const caret = focus === hex ? hex.selectionStart : null
    if (!keepOpen) close()
    commit('#' + code(), keepOpen)
    if (focus && panel.contains(focus)) {
      focus.focus({ preventScroll: true })
      if (focus === hex) hex.setSelectionRange(caret, caret)
    }
  }
  function paint() {
    q('[data-slot=preview]').style.backgroundColor = '#' + code()
    panel.dataset.colorValue = code()
    hex.value = code()
    hex.removeAttribute('aria-invalid')
    all('[data-shade]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.shade === code())),
    )
    tabs.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === tab))
      b.classList.toggle('is-selected', i === tab)
    })
    grid.hidden = tab !== 0
    disc.hidden = tab !== 2
    mode.hidden = tab !== 1
    q('[data-slot=mode]').textContent = useRGB ? 'RGB' : 'HSB'
    mode.setAttribute('aria-label', '颜色模式：' + (useRGB ? 'RGB' : 'HSB'))
    const raw = useRGB && tab === 1,
      values = raw ? rgb : hsb
    tracks.forEach((t, i) => {
      let row = t.closest('label'),
        name = (raw ? ['红', '绿', '蓝'] : ['色相', '饱和度', '亮度'])[i]
      row.hidden = tab === 0 || (tab === 2 && i < 2)
      row.querySelector('.tui-color-picker__field-label').textContent = name
      t.setAttribute('aria-label', name)
      t.max = raw ? 255 : i === 0 ? 360 : 100
      t.value = Math.round(values[i])
      row.querySelector('output').textContent =
        t.value + (!raw && i > 0 ? '%' : '')
      let stops = Array.from({ length: 7 }, (_, j) => {
        let a = values.slice()
        a[i] = (j * t.max) / 6
        return 'rgb(' + (raw ? a : fromHSV(a)).join(',') + ')'
      })
      t.style.background = 'linear-gradient(90deg,' + stops.join(',') + ')'
    })
    if (tab === 2) {
      let ctx = disc.getContext('2d'),
        im = ctx.createImageData(176, 176)
      for (let i = 0; i < 176 * 176; i++) {
        let x = (i % 176) - 88,
          y = Math.floor(i / 176) - 88,
          r = Math.hypot(x, y)
        if (r <= 88)
          im.data.set(
            [
              ...fromHSV([
                ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
                (100 * r) / 88,
                hsb[2],
              ]),
              255,
            ],
            4 * i,
          )
      }
      ctx.putImageData(im, 0, 0)
      let a = (hsb[0] * Math.PI) / 180
      ctx.beginPath()
      ctx.arc(
        88 + 0.84 * hsb[1] * Math.cos(a),
        88 + 0.84 * hsb[1] * Math.sin(a),
        5,
        0,
        2 * Math.PI,
      )
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.lineWidth = 1
      ctx.strokeStyle = '#333'
      ctx.stroke()
    }
  }
  function chip(v) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'tui-color-picker__favorite'
    b.dataset.shade = v
    b.style.background = '#' + v
    b.title = '#' + v
    b.setAttribute('aria-label', b.title)
    b.onclick = () => {
      read(v)
      paint()
      apply()
    }
    return b
  }
  grid.replaceChildren(...palette.map(chip))
  const add = q('[data-color-picker-add]')
  favorites.replaceChildren(add)
  add.onclick = () => {
    saved = [code(), ...saved.filter((x) => x !== code())].slice(0, 8)
    favorites.replaceChildren(add, ...saved.map(chip))
    paint()
  }
  tabs.forEach(
    (b, i) =>
      (b.onclick = () => {
        tab = i
        paint()
      }),
  )
  mode.onclick = () => {
    useRGB = !useRGB
    paint()
  }
  tracks.forEach(
    (t, i) =>
      (t.oninput = () => {
        if (useRGB && tab === 1) {
          rgb[i] = +t.value
          hsb = toHSV(rgb)
        } else {
          hsb[i] = +t.value
          rgb = fromHSV(hsb)
        }
        paint()
        apply(true)
      }),
  )
  function point(e) {
    const r = disc.getBoundingClientRect(),
      x = e.clientX - r.left - 88,
      y = e.clientY - r.top - 88
    hsb = [
      ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
      Math.min(100, Math.hypot(x, y) / 0.88),
      hsb[2] || 100,
    ]
    rgb = fromHSV(hsb)
    paint()
    apply(true)
  }
  disc.onpointerdown = (e) => {
    disc.setPointerCapture(e.pointerId)
    point(e)
  }
  disc.onpointermove = (e) => {
    if (disc.hasPointerCapture(e.pointerId)) point(e)
  }
  function submit() {
    if (!/^[0-9a-f]{6}$/i.test(hex.value)) {
      hex.setAttribute('aria-invalid', 'true')
      hex.focus()
      hex.select()
      return
    }
    close()
    restore()
  }
  hex.oninput = () => {
    if (/^[0-9a-f]{6}$/i.test(hex.value)) {
      read(hex.value)
      paint()
      apply(true)
    }
  }
  hex.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  const eye = q('[data-slot=eyedropper]')
  eye.hidden = !window.EyeDropper
  eye.onclick = async () => {
    try {
      const owner = target
      const c = await new EyeDropper().open()
      if (!owner || target !== owner) return
      read(c.sRGBHex)
      paint()
      apply()
    } catch {}
  }

  function position() {
    if (!target) return
    const r = target.split.getBoundingClientRect()
    panel.style.left =
      Math.max(8, Math.min(innerWidth - panel.offsetWidth - 8, r.left)) + 'px'
    panel.style.top =
      Math.max(
        8,
        Math.min(innerHeight - panel.offsetHeight - 8, r.bottom + 4),
      ) + 'px'
  }
  new ResizeObserver(position).observe(panel)
  panel.oninput = panel.onmousedown = panel.onclick = (e) => e.stopPropagation()
  bar.addEventListener('format-resize', close)
  return (split, trigger, value, commit) => {
    const same = target?.trigger === trigger
    close()
    if (same) return
    target = { split, trigger, commit }
    split.append(panel)
    trigger.popoverTargetElement = panel
    q('h3').textContent =
      split.dataset.split === 'foreColor' ? '字体颜色' : '背景颜色'
    read(value)
    tab = 0
    paint()
    panel.hidden = false
    panel.showPopover()
    panel.scrollTop = 0
    position()
    document.defaultView.addEventListener('resize', close)
  }
}
