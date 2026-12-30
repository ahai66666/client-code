export function installOptions({
  getPriority,
  setPriority,
  returnTo,
  hideRecipientMenu,
  quickContacts,
  recipientState,
  renderRecipientChips,
  quickDialog,
  quickDialogClose,
  quickOverlay,
  toast,
  escapeHTML,
  closeSignatureMenu,
}) {
  const listeners = new AbortController()
  ;(() => {
    const id = (k) => document.getElementById(k),
      menu = document.createElement('div')
    menu.id = 'composeOptions'
    menu.className = 'tui-advanced-menu__panel'
    menu.hidden = true
    menu.setAttribute('role', 'menu')
    document.body.append(menu)
    let anchor = null,
      idx = -1,
      items = []
    function close() {
      if (anchor) anchor.setAttribute('aria-expanded', 'false')
      anchor = null
      menu.hidden = true
      idx = -1
    }
    function move(i) {
      let rows = [...menu.children]
      if (!rows.length) return
      idx = (i + rows.length) % rows.length
      rows.forEach((r, j) => r.classList.toggle('highlight', j === idx))
      rows[idx].scrollIntoView({ block: 'nearest' })
    }
    function choose(i) {
      let item = items[i]
      if (!item || item.disabled) return
      close()
      item.run()
    }
    function open(a, opts, keyboard = false) {
      let same = anchor === a
      close()
      if (same) return
      for (let k of ['signature', 'composeMore', 'composeSenderButton']) {
        let b = id(k)
        if (b?.getAttribute('aria-expanded') === 'true') b.click()
      }
      anchor = a
      items = opts
      menu.replaceChildren()
      menu.setAttribute('aria-label', a.getAttribute('aria-label') || a.title || a.textContent)
      opts.forEach(({ label, checked, disabled, glyph }, i) => {
        let b = document.createElement('button')
        b.type = 'button'
        b.className = 'tui-advanced-menu__item'
        b.textContent = label
        if (glyph) b.insertAdjacentHTML('afterbegin', glyph)
        if (checked)
          b.insertAdjacentHTML(
            'beforeend',
            '<svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
          )
        b.disabled = !!disabled
        b.setAttribute('role', checked == null ? 'menuitem' : 'menuitemradio')
        if (checked != null) b.setAttribute('aria-checked', checked)
        b.onmouseenter = () => {
          if (idx >= 0) menu.children[idx]?.classList.remove('highlight')
          idx = i
        }
        b.onclick = (e) => {
          e.stopPropagation()
          choose(i)
        }
        menu.append(b)
      })
      a.setAttribute('aria-expanded', 'true')
      menu.hidden = false
      let r = a.getBoundingClientRect(),
        below = innerHeight - r.bottom - 16,
        above = r.top - 16
      menu.style.maxHeight = Math.min(380, Math.max(below, above)) + 'px'
      menu.style.left = Math.max(8, Math.min(r.left, innerWidth - menu.offsetWidth - 8)) + 'px'
      menu.style.top =
        (menu.offsetHeight > below && above > below ? r.top - 8 - menu.offsetHeight : r.bottom + 8) +
        'px'
      menu.scrollTop = 0
      if (keyboard)
        move(
          Math.max(
            0,
            opts.findIndex((o) => o.checked),
          ),
        )
    }
    menu.onmousedown = (e) => {
      e.preventDefault()
      e.stopPropagation()
    }
    const priority = id('mailPriority')
    priority.addEventListener('pointerdown', () => id('subjectInput').blur())
    priority.onclick = (e) => {
      id('subjectInput').blur()
      open(
        priority,
        ['normal', 'high'].map((v, i) => ({
          label: i ? '高' : '普通',
          glyph: i
            ? '<svg class="mail-glyph" data-icon="ArrowUp" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>'
            : '<svg class="mail-glyph" data-icon="Minus" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round"><path d="M5 12h14"/></svg>',
          checked: getPriority() === v,
          run: () => {
            setPriority(v)
          },
        })),
        !e.detail,
      )
      if (anchor === priority)
        menu.style.left = Math.max(8, priority.getBoundingClientRect().right - menu.offsetWidth) + 'px'
    }
    document.querySelectorAll('#composeFields .open-book').forEach((button) => {
      button.onmousedown = (e) => e.preventDefault()
      button.onclick = () => {
        const key = button.dataset.book,
          input = id(key)
        hideRecipientMenu()
        returnTo(input)
        quickDialog(
          '通讯录 · ' + input.getAttribute('aria-label'),
          '<input id="mailBookQuery" placeholder="搜索姓名、部门或邮箱" aria-label="搜索联系人"><div id="mailBookResults"></div><div class="quick-dialog-actions"><button data-quick-cancel>取消</button></div>',
          () => {
            const query = id('mailBookQuery'),
              results = id('mailBookResults')
            query.oninput = () => {
              const q = query.value.trim().toLowerCase()
              results.replaceChildren()
              for (const c of quickContacts) {
                if (![c.name, c.email, c.dept].join(' ').toLowerCase().includes(q)) continue
                const row = document.createElement('button'),
                  email = document.createElement('small')
                row.type = 'button'
                row.textContent = c.name + ' · ' + c.dept
                email.textContent = c.email
                row.append(email)
                row.onclick = () => {
                  if (!recipientState[key].some((p) => p.email === c.email)) recipientState[key].push(c)
                  renderRecipientChips(key)
                  quickDialogClose()
                  hideRecipientMenu()
                }
                results.append(row)
              }
              if (!results.children.length) results.textContent = '未找到联系人'
            }
            query.oninput()
          },
        )
      }
    })
    let files = id('attachmentInput'),
      enc = id('encrypt')

    const glyphs = {
      Paperclip:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/></svg>',
      Cloud:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
      Files:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"/><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"/></svg>',
      CloudUpload:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13v8"/><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17 4-4 4 4"/></svg>',
      LockOpen:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
      Forward:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 17 5-5-5-5"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/><path d="M3 3 21 21"/></svg>',
      Send: '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>',
      Eye: '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
      SquarePen:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>',
      Printer:
        '<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',
    }
    const cloud = [
      new File(['Coremail 项目进度与交付计划'], '项目交付计划.txt'),
      new File(['姓名,部门,职责\n陈思远,产品部,方案评审'], '项目联系人.csv'),
    ]
    function picker(multiple, done) {
      let input = document.createElement('input')
      input.type = 'file'
      input.multiple = multiple
      input.onchange = () => done(Array.from(input.files))
      input.click()
    }
    function applyFiles(items) {
      let dt = new DataTransfer()
      items.forEach((f) => dt.items.add(f))
      files.files = dt.files
      files.dispatchEvent(new Event('change', { bubbles: true }))
    }
    function listFiles(local) {
      const items = local ? Array.from(files.files) : cloud
      quickDialog(
        local ? '大附件管理' : '添加云空间文件',
        '<p>' +
          (local ? '本封邮件的附件' : '演示云空间 · 仅当前页面可用') +
          '</p>' +
          (items.length
            ? items
                .map(
                  (f, i) =>
                    '<button class="quick-choice" data-pick="' +
                    i +
                    '">' +
                    escapeHTML(f.name) +
                    ' · ' +
                    Math.ceil(f.size / 1024) +
                    ' KB　' +
                    (local ? '移除' : '添加') +
                    '</button>',
                )
                .join('')
            : '<p>暂无附件</p>') +
          '<div class="quick-dialog-actions"><button data-quick-cancel>关闭</button></div>',
        () => {
          quickOverlay.querySelectorAll('[data-pick]').forEach(
            (b) =>
              (b.onclick = () => {
                let i = Number(b.dataset.pick)
                quickDialogClose()
                applyFiles(local ? items.filter((_, j) => i !== j) : [...files.files, items[i]])
              }),
          )
        },
      )
    }
    id('addAttachment').onclick = (e) =>
      open(
        e.currentTarget,
        [
          {
            label: '添加本地附件',
            glyph: glyphs.Paperclip,
            run: () => picker(true, (a) => applyFiles([...files.files, ...a])),
          },
          { label: '添加云空间文件', glyph: glyphs.Cloud, run: () => listFiles(false) },
          { label: '大附件管理', glyph: glyphs.Files, run: () => listFiles(true) },
          {
            label: '上传到云空间',
            glyph: glyphs.CloudUpload,
            run: () =>
              picker(true, (a) => {
                cloud.push(...a)
                toast('已加入演示云空间，仅当前页面可用')
              }),
          },
        ],
        !e.detail,
      )
    const levels = ['无限制访问', '全员不可转发', '全员可转发', '全员只读', '全员可编辑', '全员可打印']
    enc.dataset.labels = levels.join('|')
    enc.onclick = (e) =>
      open(
        enc,
        levels.map((label, i) => ({
          label,
          glyph: glyphs[['LockOpen', 'Forward', 'Send', 'Eye', 'SquarePen', 'Printer'][i]],
          checked: Number(enc.dataset.level || 0) === i,
          run: () => {
            enc.dataset.level = String(i)
            enc.title = label
            enc.classList.toggle('is-on', i !== 0)
            toast(label + '（演示）')
          },
        })),
        !e.detail,
      )
    for (let a of document.querySelectorAll('select:not(#readingZoom):not(#imageCropRatio)')) {
      const show = (kb) =>
        open(
          a,
          Array.from(a.options, (o, i) => ({
            label: o.text,
            checked: a.selectedIndex === i,
            disabled: o.disabled,
            run: () => {
              a.selectedIndex = i
              a.dispatchEvent(new Event('change', { bubbles: true }))
            },
          })),
          kb,
        )
      a.setAttribute('aria-haspopup', 'menu')
      a.setAttribute('aria-expanded', 'false')
      a.addEventListener(
        'mousedown',
        (e) => {
          if (e.button === 0) {
            e.preventDefault()
            show(false)
          }
        },
        true,
      )
      a.addEventListener('keydown', (e) => {
        if (['Enter', ' ', 'ArrowDown', 'ArrowUp', 'F4'].includes(e.key)) {
          e.preventDefault()
          show(true)
        }
      })
    }
    document.addEventListener(
      'keydown',
      (e) => {
        if (!anchor) return
        if (e.key === 'Tab') {
          close()
          return
        }
        if (!['Escape', 'ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(e.key)) return
        e.stopImmediatePropagation()
        e.preventDefault()
        if (e.key === 'Escape') close()
        else if (e.key === 'Enter' || e.key === ' ') choose(idx < 0 ? 0 : idx)
        else
          move(
            e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? items.length - 1
                : e.key === 'ArrowDown'
                  ? idx + 1
                  : idx < 0
                    ? items.length - 1
                    : idx - 1,
          )
      },
      {capture: true, signal: listeners.signal},
    )
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (anchor && !anchor.contains(e.target) && !menu.contains(e.target)) close()
      },
      {capture: true, signal: listeners.signal},
    )
    window.addEventListener('resize', close, {signal: listeners.signal})
    window.addEventListener(
      'scroll',
      (e) => {
        if (anchor && !menu.contains(e.target instanceof Node ? e.target : null)) close()
      },
      {capture: true, signal: listeners.signal},
    )
  })()

  document.getElementById('manageSignature').onclick = () => {
    closeSignatureMenu()
    const page = `<!doctype html><html lang="zh"><meta charset="utf-8"><title>设置 · Coremail</title>
 <style>*{box-sizing:border-box}body{margin:0;font:var(--type-body-l-size)/1.5 var(--font-sans);color:var(--color-text);display:flex;min-height:100vh}aside{background:var(--color-surface);padding:var(--space-6) var(--space-5);width:26%}h2{margin:0 0 var(--space-6);font-size:var(--type-title-s-size)}aside h2{padding-left:var(--space-4)}aside div{color:var(--color-text-brand);background:var(--color-brand-10);border-radius:var(--radius-3);padding:calc(var(--space-1) * 4.5) var(--space-4);font-weight:var(--font-weight-500)}main{flex:1;padding:var(--space-6) var(--space-7)}section{border:var(--writer-line) solid var(--color-neutral-dark-15);border-radius:var(--radius-4);padding:calc(var(--space-5) + var(--space-2))}p{white-space:pre-wrap;border-top:var(--writer-line) solid var(--color-neutral-dark-05);padding-top:var(--space-5)}small{color:var(--color-text-muted)}button{float:right;background:var(--color-surface-muted);border:0;border-radius:var(--radius-3);font:inherit;cursor:pointer;width:var(--size-10);height:var(--size-10)}button:hover{background:var(--color-neutral-dark-15)}</style>
 <aside><h2>设置</h2><div>签名</div></aside><main><button aria-label="关闭" onclick="if(window===parent)window.close();else frameElement.closest('dialog').close()">×</button><h2>签名设置</h2><section><b>鸿蒙电脑办公</b><p>鸿蒙电脑办公</p></section><br><small>新邮件默认签名</small><div>不使用签名</div></main></html>`
    function renderSettings(doc) {
      doc.open()
      doc.write(page)
      doc.close()
      const shared = document.querySelector('link[rel="stylesheet"], style')
      if (shared) doc.head.prepend(shared.cloneNode(true))
    }
    try {
      let w = window.open('', 'CoremailSignatureSettings', 'popup,width=820,height=560,resizable=yes')
      if (w) {
        renderSettings(w.document)
        w.focus()
        return
      }
    } catch {}
    const d = document.getElementById('signatureFallback')
    renderSettings(d.querySelector('iframe').contentDocument)
    d.showModal()
  }
  return () => listeners.abort()
}
