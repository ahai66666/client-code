// Runs in the editor document. Only the mailbox adapter can update the parent application.
export function mountWriter(bridge, installOptions) {
  const { accountConfig, activeAccount, quickContacts, quickMails, seed, source } = bridge
  const {
    quickEvents,
    samplePictureDefs,
    contactPortraits,
    smartPresets,
    smartReplyDirect,
    smartReplyDirections,
  } = bridge.samples
  let composeAccount = activeAccount
  const icon = (n) => `<svg><use href="#${n}"/></svg>`
  const $ = (s) => document.querySelector(s)
  function escapeHTML(s) {
    return String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  }
  function localStart(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate())
  }
  let toastTimer
  function toast(t) {
    $('#toast').classList.remove('has-undo')
    $('#toast').textContent = t
    $('#toast').classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2200)
  }
  let composeMode = 'new',
    smartReplyContext = null,
    composeThreadId = null,
    composeImportance = 'normal',
    composeScheduleAt = '',
    beautyAppliedStyle = null
  function openCompose(mode = 'new') {
    if ($('#minimizedCompose').classList.contains('show')) {
      $('#restoreCompose').click()
      return
    }
    cancelSubjectGeneration()
    composeAccount = activeAccount
    closeSenderMenu()
    resetSmartWrite()
    subjectGenerated = false
    $('#generateSubjectLabel').textContent = '生成主题'
    $('#generateSubject').setAttribute('aria-label', '根据当前正文内容生成主题')
    $('#composeSender').textContent = accountConfig[composeAccount].email
    resetRecipients()
    resetFormatTools()
    activeQuickBlock = null
    editorHasChosenFormat = false
    activeSignature = 'none'
    closeSignatureMenu()
    resetRow()
    setFieldsCollapsed(false)
    $('#attachmentInput').value = ''
    $('#fileList').textContent = ''
    let m = source
    beautyAppliedStyle = (mode === 'edit' && m?.beautyStyle) || null
    composeImportance = (mode === 'edit' && m?.importance) || 'normal'
    composeScheduleAt = (mode === 'edit' && m?.scheduledAt) || ''
    closeComposeMore()
    updateComposeOptions()
    composeThreadId = (mode === 'reply' || mode === 'replyall') && m ? m.threadId || String(m.id) : null
    composeMode = mode
    smartReplyContext =
      (mode === 'reply' || mode === 'replyall') && m
        ? {
            sender: m.sender,
            subject: m.subject,
            body: m.body,
            cc: m.recipientAddresses?.cc || m.cc || '',
            to: m.recipientAddresses?.to || m.to || '',
            accountEmail: accountConfig[activeAccount].email,
          }
        : null
    $('#smartEntryLabel').textContent = smartReplyContext ? '智能回复' : '智能写信'
    $('#generateSubject').closest('.subject-ai-wrap').hidden =
      mode === 'reply' || mode === 'replyall' || mode === 'forward'
    $('#modalTitle').textContent = {
      new: '新建邮件',
      reply: '回复邮件',
      replyall: '回复全部',
      forward: '转发邮件',
      edit: '再次编辑',
    }[mode]
    for (const key of ['to', 'cc', 'bcc']) {
      recipientState[key] = seed[key].map((person) => ({ ...person }))
      renderRecipientChips(key)
    }
    $('#subjectInput').value = seed.subject || ''
    const editorBody = $('#bodyInput')
    if (seed.html != null) editorBody.innerHTML = seed.html
    else if (seed.quoted && m)
      editorBody.textContent = `


———— 原始邮件 ————
发件人：${m.sender}
主题：${m.subject}

${m.body}`
    else editorBody.textContent = seed.body || ''
    if (seed.wasDraft || mode === 'edit') {
      beautyAppliedStyle = seed.beautyStyle || null
      activeSignature = seed.signature || 'none'
      composeScheduleAt = seed.scheduledAt || ''
      composeImportance = seed.importance || 'normal'
      updateComposeOptions()
    }
    const enc = $('#encrypt')
    enc.dataset.level = String(seed.level || 0)
    enc.title = enc.dataset.labels.split('|')[seed.level || 0]
    enc.classList.toggle('is-on', !!seed.level)
    if (seed.files.length) {
      const transfer = new DataTransfer()
      seed.files.forEach((item) => transfer.items.add(item.file || new File([], item.name)))
      $('#attachmentInput').files = transfer.files
      $('#fileList').textContent = seed.files.map((file) => file.name).join('，')
    }
    updateSendMailState()
    $('#modal').classList.add('open')
    requestAnimationFrame(layoutToolbar)
    hideRecipientMenu()
    suppressRecipientFocusPopup = true
    $('#to').focus()
    suppressRecipientFocusPopup = false
    updateEditorPrompt()
    initComposeHistory()
    startDraftSession(mode, m)
  }
  function closeModal() {
    window.removeEventListener('resize', closeChoices)
    window.removeEventListener('resize', hideTone)
    window.removeEventListener('resize', hideFixed)
    window.removeEventListener('resize', beautyPosition)
    clearInterval(saveTimer)
    document.removeEventListener('selectionchange', saveEditorSelection)
    disposeOptions()
    beautyReset()
    closeComposeMore()
    cancelSubjectGeneration()
    stopComposeHistory()
    clearTableSelection()
    clearImageSelection()
    $('#selectionToolbar').hidden = true
    closeSenderMenu()
    closeSmartWrite(false)
    resetFormatTools()
    closeSignatureMenu()
    $('#modal').classList.remove('open')
    $('#minimizedCompose').classList.remove('show')
    quickClose()
    quickOverlay.hidden = true
    bridge.close()
  }
  function collapsedRecipientText() {
    const parts = []
    for (const [key, label] of [
      ['to', '收件人'],
      ['cc', '抄送人'],
      ['bcc', '密送人'],
    ]) {
      const names = recipientState[key].map((c) => c.name || c.email).filter(Boolean)
      for (const entry of $('#' + key).value.split(/[;；,，\n]/)) {
        const raw = entry.trim()
        if (!raw) continue
        const match = raw.match(/^(.*?)<([^>]+)>$/)
        names.push(match ? match[1].trim().replace(/^"|"$/g, '') || match[2] : raw)
      }
      if (names.length) parts.push(names.slice(0, 3).join('、') + '等' + names.length + '个' + label)
    }
    return parts.join('，') || '未填写收件人'
  }
  function setFieldsCollapsed(collapsed) {
    $('#composeFields').hidden = collapsed
    $('#fieldSummary').hidden = !collapsed
    if (collapsed) {
      const summary = $('#summaryText')
      summary.textContent = collapsedRecipientText()
      summary.title = summary.textContent
    }
  }
  for (const [id, collapsed] of [
    ['collapseFields', true],
    ['expandFields', false],
  ]) {
    const toggle = $('#' + id)
    toggle.addEventListener('mousedown', (e) => e.preventDefault())
    toggle.onclick = (e) => {
      hideRecipientMenu()
      if ($('#composeFields').contains(document.activeElement)) document.activeElement.blur()
      setFieldsCollapsed(collapsed)
      if (e.detail === 0)
        $(collapsed ? '#expandFields' : '#collapseFields').focus({ preventScroll: true })
    }
  }
  $('#minimizeCompose').onclick = () => {
    clearTableSelection()
    clearImageSelection()
    $('#selectionToolbar').hidden = true
    closeSenderMenu()
    if (!$('#smartWritePanel').hidden) closeSmartWrite(false)
    $('#minimizedTitle').textContent = $('#modalTitle').textContent
    $('#modal').classList.remove('open')
    $('#minimizedCompose').classList.add('show')
    bridge.minimize(true)
  }
  $('#restoreCompose').onclick = () => {
    bridge.minimize(false)
    $('#minimizedCompose').classList.remove('show')
    $('#modal').classList.add('open')
    requestAnimationFrame(layoutToolbar)
  }
  $('#closeMinimized').onclick = requestComposeClose
  ;(() => {
    const box = $('#modal .modal')
    let drag = null,
      custom = null
    function fit(r) {
      const w = Math.min(innerWidth, Math.max(812, r.width)),
        h = Math.min(innerHeight, Math.max(490, r.height))
      return {
        left: Math.max(0, Math.min(r.left, innerWidth - w)),
        top: Math.max(0, Math.min(r.top, innerHeight - h)),
        width: w,
        height: h,
      }
    }
    function place(r) {
      box.classList.add('custom-size')
      for (const [name, value] of Object.entries(fit(r)))
        box.style.setProperty('--frame-' + name, value + 'px')
    }
    function resized(start, dir, dx, dy) {
      const minW = Math.min(812, innerWidth),
        minH = Math.min(490, innerHeight)
      let { left, top, right, bottom } = start
      if (dir.includes('w')) left = Math.max(0, Math.min(right - minW, left + dx))
      if (dir.includes('e')) right = Math.min(innerWidth, Math.max(left + minW, right + dx))
      if (dir.includes('n')) top = Math.max(0, Math.min(bottom - minH, top + dy))
      if (dir.includes('s')) bottom = Math.min(innerHeight, Math.max(top + minH, bottom + dy))
      return { left, top, width: right - left, height: bottom - top }
    }
    const resizeCursors = {
      n: 'ns-resize', s: 'ns-resize',
      e: 'ew-resize', w: 'ew-resize',
      nw: 'nwse-resize', ne: 'nesw-resize',
      sw: 'nesw-resize', se: 'nwse-resize',
    }
    for (const [dir, cursor] of Object.entries(resizeCursors)) {
      const handle = document.createElement('div')
      handle.className = 'frame-grip grip-' + dir
      handle.style.cursor = cursor
      handle.setAttribute('aria-hidden', 'true')
      box.append(handle)
      handle.onpointerdown = (e) => {
        if (e.button !== 0 || drag || box.classList.contains('maximized')) return
        e.preventDefault()
        e.stopPropagation()
        closeToolMenus()
        beautyCloseMenu()
        hideRecipientMenu()
        drag = { id: e.pointerId, start: box.getBoundingClientRect(), x: e.clientX, y: e.clientY }
        handle.setPointerCapture(e.pointerId)
        box.classList.add('resizing')
      }
      handle.onpointermove = (e) => {
        if (drag?.id !== e.pointerId) return
        custom = resized(drag.start, dir, e.clientX - drag.x, e.clientY - drag.y)
        place(custom)
      }
      handle.onlostpointercapture = () => {
        drag = null
        box.classList.remove('resizing')
        requestAnimationFrame(layoutToolbar)
      }
    }
    window.addEventListener('resize', () => {
      if (custom) place(custom)
    })
  })()

  $('#maximizeCompose').onclick = () => {
    let on = $('#modal .modal').classList.toggle('maximized')
    let b = $('#maximizeCompose')
    b.title = on ? '还原' : '最大化'
    b.setAttribute('aria-label', b.title)
    requestAnimationFrame(layoutToolbar)
  }
  let editorHasChosenFormat = false,
    subjectGenerated = false,
    subjectGenerating = false,
    subjectGenerationTimer = null,
    subjectGenerationRequest = null
  function getSubjectSource() {
    let clone = $('#bodyInput').cloneNode(true)
    clone
      .querySelectorAll('[data-compose-signature],blockquote,[data-attachment]')
      .forEach((node) => node.remove())
    let text = promptFragmentText(clone)
      .replace(/[\u200b\u00a0\ufffc]/g, ' ')
      .replace(/\r/g, '')
    return text
      .split('———— 原始邮件 ————')[0]
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  }
  function promptFragmentText(node) {
    if (node.nodeType === 3) return node.data
    if (node.nodeType !== 1 && node.nodeType !== 11) return ''
    let tag = node.nodeName
    if (tag === 'BR') return '\n'
    if (tag === 'IMG' || tag === 'HR') return '\ufffc'
    let text = Array.from(node.childNodes || [])
      .map(promptFragmentText)
      .join('')
    return /^(DIV|P|LI|H[1-6]|BLOCKQUOTE|TABLE|TR)$/.test(tag) ? '\n' + text + '\n' : text
  }
  // 只统计当前邮件中用户编写的内容；签名、附件容器和原邮件引用不计入。
  function hasAuthoredComposeContent(root = $('#bodyInput')) {
    let found = false,
      quoted = false
    function walk(node) {
      if (found || quoted || !node) return
      if (node.nodeType === 3) {
        let value = node.data || '',
          at = value.indexOf('———— 原始邮件 ————')
        if (at >= 0) {
          if (value.slice(0, at).replace(/[\s\u200b\u200c\u200d\ufeff\u00a0]/g, '')) found = true
          quoted = true
          return
        }
        if (value.replace(/[\s\u200b\u200c\u200d\ufeff\u00a0]/g, '')) found = true
        return
      }
      if (node.nodeType !== 1 && node.nodeType !== 11) return
      if (node.nodeType === 1) {
        if (node.matches('[data-compose-signature],blockquote,[data-attachment]')) return
        if (node.matches('img,table,hr,video,audio,.demo-file,[data-ref-kind],[data-quick-date]')) {
          found = true
          return
        }
      }
      for (const child of node.childNodes || []) {
        walk(child)
        if (found || quoted) break
      }
    }
    walk(root)
    return found
  }
  function updatePromptSmartEntry(editor) {
    let hasContent = hasAuthoredComposeContent(editor),
      button = $('#aiWrite'),
      copy = $('#editorPrompt .editor-prompt-copy'),
      text = hasContent
        ? '输入 / 唤起更多，输入 @ 设置提及'
        : '输入 / 唤起更多，输入 @ 设置提及，或者直接使用'
    button.hidden = hasContent
    if (copy.textContent !== text) copy.textContent = text
    return hasContent
  }
  function updateEditorPrompt() {
    let editor = $('#bodyInput'),
      prompt = $('#editorPrompt'),
      selection = window.getSelection(),
      anchor = selection?.anchorNode,
      inside = !!(anchor && editor.contains(anchor)),
      show = false
    updatePromptSmartEntry(editor)
    $('#generateSubject').disabled = subjectGenerating || !getSubjectSource()
    if (!inside) {
      show =
        !editorHasChosenFormat &&
        ((!editor.textContent.replace(/[\u200b\u00a0]/g, ' ').trim() &&
          !editor.querySelector('img,table,hr')) ||
          ((smartReplyContext || composeMode === 'forward') &&
            /^\s*\n/.test(editor.textContent) &&
            editor.textContent.includes('———— 原始邮件 ————')))
      if (show) {
        prompt.style.top = '16px'
        prompt.style.left = '28px'
      }
      prompt.classList.toggle('hidden', !show)
      return
    }
    if (!selection.rangeCount || !selection.isCollapsed) {
      prompt.classList.add('hidden')
      return
    }
    let element = anchor.nodeType === 1 ? anchor : anchor.parentElement
    if (
      element?.closest?.('td,th') ||
      (typeof activeQuickBlock !== 'undefined' && activeQuickBlock?.target.contains(anchor)) ||
      element?.closest?.('[data-quick-inline]')
    ) {
      prompt.classList.add('hidden')
      return
    }
    try {
      let block = element?.closest?.('p,div,li,h1,h2,h3,h4,h5,h6,blockquote') || editor
      if (!editor.contains(block)) block = editor
      let before = document.createRange(),
        after = document.createRange()
      before.selectNodeContents(block)
      before.setEnd(anchor, selection.anchorOffset)
      after.selectNodeContents(block)
      after.setStart(anchor, selection.anchorOffset)
      let left = promptFragmentText(before.cloneContents())
          .split('\n')
          .pop()
          .replace(/[\u200b\u00a0]/g, '')
          .trim(),
        right = promptFragmentText(after.cloneContents())
          .split('\n')[0]
          .replace(/[\u200b\u00a0]/g, '')
          .trim()
      show = !left && !right
      if (show) {
        let area = document.querySelector('.editor-area'),
          base = area.getBoundingClientRect(),
          range = selection.getRangeAt(0).cloneRange()
        range.collapse(true)
        let caret = range.getBoundingClientRect()
        let style = getComputedStyle(editor),
          leading = (parseFloat(style.lineHeight) - parseFloat(style.fontSize)) / 2
        if (!Number.isFinite(leading)) leading = 0
        if (!caret.height) {
          let br = element?.querySelector?.('br')
          if (br) caret = br.getBoundingClientRect()
          else if (block === editor)
            caret = {
              left: base.left + 28 - area.scrollLeft,
              top: base.top + 16 + leading - area.scrollTop,
            }
          else caret = block.getBoundingClientRect()
        }
        prompt.style.left = Math.max(0, caret.left - base.left + area.scrollLeft) + 'px'
        prompt.style.top = Math.max(0, caret.top - base.top + area.scrollTop - leading) + 'px'
      }
    } catch (error) {
      show = !editor.textContent.replace(/[\u200b\u00a0]/g, ' ').trim() && !editorHasChosenFormat
    }
    prompt.classList.toggle('hidden', !show)
  }
  function subjectCleanPhrase(value) {
    let text = String(value || '')
      .replace(/\s+/g, ' ')
      .replace(/^[\s：:，,、\-—]+|[\s：:，,、\-—]+$/g, '')
      .replace(
        /^(?:各位同事|大家|您好|你好|请问|请|现就|关于|有关|针对|本次|此次|我们|我想|我希望)\s*/,
        '',
      )
      .trim()
    if (
      !text ||
      /^(?:请填写|请补充|待补充|相关事项|具体内容|主题|附件|正文|大家好|您好|你好)$/.test(text) ||
      /^[【\[].*[】\]]$/.test(text)
    )
      return ''
    return Array.from(text).slice(0, 28).join('')
  }
  function subjectTopicFromBody(body) {
    let text = String(body || '').replace(/\r/g, ''),
      explicit = text.match(
        /(?:邮件主题|会议主题|主题)\s*(?:是|为)?\s*[:：]\s*([^\n，。；;！？!?]{2,35})/,
      )
    return explicit ? subjectCleanPhrase(explicit[1]) : ''
  }
  function makeDemoSubject(body, previous = '') {
    let raw = String(body || '').replace(/\r/g, ''),
      pieces = raw
        .split(/[\n。！？!?；;]+/)
        .map((x) => x.replace(/\s+/g, ' ').trim())
        .filter(Boolean),
      scored = []
    for (let i = 0; i < pieces.length; i++) {
      let line = pieces[i]
      if (
        /^(?:各位|大家|您好|你好|尊敬的|亲爱的|谢谢|感谢|此致|敬礼|祝好|期待回复|林$)/.test(line) &&
        line.length < 18
      )
        continue
      if (/^(?:一|二|三|四|五|六|七|八|九|十)[、．.]/.test(line)) continue
      let score =
        Math.max(0, 40 - i * 6) +
        (line.length >= 10 ? 8 : 0) +
        (line.length <= 100 ? 4 : 0) +
        (/(?:现将|汇报|汇总|同步|邀请|申请|确认|通知|安排|提交|反馈|计划|总结|评审|交付)/.test(line)
          ? 12
          : 0) +
        (/(?:项目|年度|月度|本月|本年|会议|方案|客户|产品|合同|入职)/.test(line) ? 6 : 0) -
        (/^(?:如有|如果|若有|欢迎|感谢|谢谢|针对)/.test(line) ? 16 : 0)
      scored.push({ line, score })
    }
    scored.sort((a, b) => b.score - a.score)
    let explicit = subjectTopicFromBody(raw),
      line = scored[0]?.line || '',
      core = explicit || line,
      first = raw.slice(0, 300)
    if (!explicit && /本年度/.test(first) && /下一年度规划/.test(first) && /工作成果/.test(first)) {
      core = '本年度团队工作成果与下一年度规划'
    } else if (!explicit && /欢迎加入/.test(first) && /入职/.test(first)) {
      core = /第一周/.test(first) ? '新员工入职准备与第一周安排' : '新员工入职准备与相关安排'
    } else if (!explicit && /召开/.test(line) && /会议|例会|评审会/.test(line)) {
      let meeting = line.match(/召开(?:一场|一次|一个)?([^，,。]{2,20}?(?:会议|例会|评审会(?!议)))/)
      if (meeting) core = meeting[1] + '安排'
    }
    core = core
      .replace(/^(?:各位同事|大家|您好|你好|尊敬的[^，,]{0,10}[，,]?)[，,\s]*/, '')
      .replace(
        /^(?:现将|现就|现把|以下同步|向您汇报|向大家汇报|为方便大家|我想|我希望|我们希望|请协助|烦请|麻烦|请)\s*/,
        '',
      )
      .replace(
        /(?:进行汇报|汇总如下|总结如下|同步如下|整理如下|安排如下|汇报如下|供(?:大家|您).*$|请(?:大家|各位|您).*$|欢迎.*$|如有.*$|如果.*$|谢谢.*$)/,
        '',
      )
      .replace(/[，,、：:\s]+$/, '')
      .trim()
      .replace(/^于(?=下周|本周|明天|今天|\d)/, '')
    if (!core) core = subjectCleanPhrase(scored[0]?.line || '邮件内容沟通')
    let coreParts = core
      .split(/[，,]/)
      .map((x) => x.trim())
      .filter(Boolean)
    if (coreParts.length > 1 && coreParts[0].length >= 8) core = coreParts[0]
    core = Array.from(core)
      .slice(0, 30)
      .join('')
      .replace(/[，,、：:\s]+$/, '')
    let alternate = core.startsWith('关于') ? core : '关于' + core
    let third = /汇报|总结|进展|计划|安排|通知|邀请|申请|确认/.test(core)
      ? core + '（内容摘要）'
      : core + '相关事项'
    let candidates = [...new Set([core, alternate, third].filter(Boolean))]
    let index = candidates.indexOf(String(previous || '').trim())
    return candidates[index >= 0 ? (index + 1) % candidates.length : 0]
  }
  function setSubjectGenerating(on) {
    subjectGenerating = on
    $('#subjectInputWrap').classList.toggle('is-generating', on)
    $('#subjectGeneratingText').hidden = !on
    $('#subjectInput').readOnly = on
    $('#subjectInput').setAttribute('aria-busy', String(on))
    $('#generateSubject').disabled = on || !getSubjectSource()
  }
  function cancelSubjectGeneration() {
    if (subjectGenerationTimer !== null) clearTimeout(subjectGenerationTimer)
    subjectGenerationTimer = null
    subjectGenerationRequest = null
    setSubjectGenerating(false)
  }
  function finishSubjectGeneration() {
    if (!subjectGenerating || !subjectGenerationRequest) return
    let request = subjectGenerationRequest
    if (subjectGenerationTimer !== null) clearTimeout(subjectGenerationTimer)
    subjectGenerationTimer = null
    subjectGenerationRequest = null
    let field = $('#subjectInput'),
      currentBody = getSubjectSource()
    if (!currentBody) {
      setSubjectGenerating(false)
      toast('请先输入邮件正文')
      return
    }
    field.value = makeDemoSubject(currentBody, field.value)
    syncTitleBar()
    subjectGenerated = true
    $('#generateSubjectLabel').textContent = '重新生成'
    $('#generateSubject').setAttribute('aria-label', '根据当前正文内容重新生成主题')
    setSubjectGenerating(false)
    if ($('#composeFields').hidden) setFieldsCollapsed(true)
    if (
      $('#modal').classList.contains('open') &&
      (document.activeElement === $('#generateSubject') ||
        document.activeElement === field ||
        document.activeElement === document.body)
    ) {
      field.focus()
      field.setSelectionRange(field.value.length, field.value.length)
    }
    scheduleComposeHistory()
    toast(request.again ? '已根据当前正文重新生成主题（演示）' : '已根据正文生成主题（演示）')
  }
  $('#generateSubject').onclick = () => {
    let body = getSubjectSource()
    if (!body || subjectGenerating) return
    commitComposeHistory()
    subjectGenerationRequest = { body, again: subjectGenerated }
    setSubjectGenerating(true)
    subjectGenerationTimer = setTimeout(finishSubjectGeneration, 2000)
  }
  $('#bodyInput').addEventListener('input', updateEditorPrompt)
  let promptUpdateFrame = 0
  function scheduleEditorPromptUpdate() {
    if (promptUpdateFrame) cancelAnimationFrame(promptUpdateFrame)
    promptUpdateFrame = requestAnimationFrame(() => {
      promptUpdateFrame = 0
      updateEditorPrompt()
    })
  }
  document.addEventListener('selectionchange', scheduleEditorPromptUpdate)
  $('#bodyInput').addEventListener('keyup', scheduleEditorPromptUpdate)
  $('#bodyInput').addEventListener('click', scheduleEditorPromptUpdate)
  $('#bodyInput').addEventListener('compositionend', scheduleEditorPromptUpdate)
  document.querySelector('.editor-area').addEventListener('scroll', scheduleEditorPromptUpdate)
  $('#editorPrompt').addEventListener('click', (e) => {
    if (!e.target.closest('#aiWrite')) $('#bodyInput').focus()
  })
  $('#attachmentInput').onchange = () => {
    $('#fileList').textContent = Array.from($('#attachmentInput').files)
      .map((f) => f.name)
      .join('，')
    if ($('#attachmentInput').files.length) toast('已添加附件（演示）')
  }
  $('#checkRecipients').onclick = checkAllAddresses
  const signatureOptions = { harmony: '鸿蒙电脑办公' }
  let activeSignature = 'none'
  function closeSignatureMenu() {
    $('#signatureMenu').hidden = true
    $('#signature').setAttribute('aria-expanded', 'false')
  }
  function refreshSignatureMenu() {
    document
      .querySelectorAll('[data-signature]')
      .forEach((btn) =>
        btn.setAttribute('aria-checked', String(btn.dataset.signature === activeSignature)),
      )
  }
  $('#signature').onclick = () => {
    let menu = $('#signatureMenu')
    menu.hidden = !menu.hidden
    $('#signature').setAttribute('aria-expanded', String(!menu.hidden))
    if (!menu.hidden) refreshSignatureMenu()
  }
  $('#signatureMenu').addEventListener('click', (e) => {
    let btn = e.target.closest('[data-signature]')
    if (!btn) return
    activeSignature = btn.dataset.signature
    let editor = $('#bodyInput'),
      old = editor.querySelector('[data-compose-signature]')
    if (old) old.remove()
    if (activeSignature !== 'none') {
      let block = document.createElement('div')
      block.dataset.composeSignature = 'true'
      block.className = 'compose-signature'
      block.style.whiteSpace = 'pre-wrap'
      block.textContent = '\n\n' + signatureOptions[activeSignature]
      editor.appendChild(block)
    }
    refreshSignatureMenu()
    closeSignatureMenu()
    updateEditorPrompt()
  })
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.signature-wrap')) closeSignatureMenu()
  })
  function closeComposeMore() {
    if ($('#composeMoreMenu').contains($('#signature'))) closeSignatureMenu()
    $('#composeMoreMenu').hidden = true
    $('#composeImportanceMenu').hidden = true
    $('#composeMore').setAttribute('aria-expanded', 'false')
    $('#composeImportanceAction').setAttribute('aria-expanded', 'false')
  }
  function updateComposeOptions() {
    let labels = { high: '高', normal: '普通', low: '低' }
    $('#composeScheduleMark').textContent = composeScheduleAt ? '已设置' : ''
    $('#composeMoreIndicator').hidden = !composeScheduleAt
    $('#composeMore').title = composeScheduleAt ? '更多 · 已设置定时发送' : '更多'
    $('#mailPriority span').textContent =
      composeImportance === 'normal' ? '重要性' : '重要性：' + labels[composeImportance]
    $('#sendMail [data-slot=label]').textContent = composeScheduleAt ? '定时发送' : '发送'
  }
  $('#composeMore').onclick = () => {
    let menu = $('#composeMoreMenu')
    if (!menu.hidden) {
      closeComposeMore()
      return
    }
    updateComposeOptions()
    menu.hidden = false
    $('#composeMore').setAttribute('aria-expanded', 'true')
  }

  const fieldMenu = $('#composeImportanceMenu'),
    fieldTrigger = $('#composeImportanceAction')
  function showHeaderFields(on) {
    fieldMenu.hidden = !on
    fieldTrigger.setAttribute('aria-expanded', String(on))
  }
  fieldTrigger.onclick = () => showHeaderFields(true)
  fieldTrigger.onmouseenter = () => showHeaderFields(true)
  $('#composeScheduleAction').onmouseenter = () => showHeaderFields(false)
  fieldTrigger.parentElement.onmouseleave = () => showHeaderFields(false)
  ;(() => {
    const bar = $('#modal .compose-actions'),
      left = bar.firstElementChild,
      right = bar.lastElementChild
    const menu = $('#composeMoreMenu'),
      check = $('#checkRecipients'),
      signature = $('#signature'),
      wrap = signature.parentElement,
      more = $('#composeMore').parentElement
    function arrangeHeader() {
      if (!bar.clientWidth) return
      const wasCompact = check.parentElement === menu
      if (wasCompact) more.before(check, wrap)
      const style = getComputedStyle(bar)
      const room = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const required =
        left.getBoundingClientRect().width +
        right.getBoundingClientRect().width +
        parseFloat(style.columnGap)
      const compact = required > room
      if (compact) menu.prepend(check, wrap)
      for (const button of [check, signature]) {
        if (compact) button.setAttribute('role', 'menuitem')
        else button.removeAttribute('role')
      }
      if (wasCompact !== compact) {
        closeSignatureMenu()
        closeComposeMore()
      }
    }
    new ResizeObserver(arrangeHeader).observe(bar)
    document.fonts.ready.then(arrangeHeader)
    check.addEventListener('click', () => {
      if (menu.contains(check)) closeComposeMore()
    })
    function openSignatures() {
      if (!menu.contains(wrap)) return
      showHeaderFields(false)
      refreshSignatureMenu()
      $('#signatureMenu').hidden = false
      signature.setAttribute('aria-expanded', 'true')
    }
    signature.addEventListener('mouseenter', openSignatures)
    signature.addEventListener(
      'click',
      (e) => {
        if (menu.contains(wrap)) {
          e.stopImmediatePropagation()
          openSignatures()
        }
      },
      true,
    )
    wrap.addEventListener('mouseleave', () => {
      if (menu.contains(wrap)) closeSignatureMenu()
    })
    for (const el of [check, fieldTrigger, $('#composeScheduleAction')])
      el.addEventListener('mouseenter', () => {
        if (menu.contains(wrap)) closeSignatureMenu()
      })
    $('#signatureMenu').addEventListener('click', (e) => {
      if (menu.contains(wrap) && e.target.closest('button')) closeComposeMore()
    })
  })()
  fieldMenu.onclick = (e) => {
    const b = e.target.closest('[data-field]')
    if (!b) return
    const key = b.dataset.field,
      hide = b.getAttribute('aria-checked') === 'true'
    if (hide && getRecipientValue(key)) {
      toast('请先清空' + (key === 'cc' ? '抄送' : '密送') + '收件人')
      return
    }
    b.setAttribute('aria-checked', String(!hide))
    $('#' + key).closest('.field').hidden = hide
  }
  function resetRow() {
    for (const b of fieldMenu.children) {
      b.setAttribute('aria-checked', 'true')
      $('#' + b.dataset.field).closest('.field').hidden = false
    }
    const enc = $('#encrypt')
    enc.dataset.level = '0'
    enc.title = '无限制访问'
    enc.classList.remove('is-on')
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.compose-more-wrap')) closeComposeMore()
  })
  $('#composeScheduleAction').onclick = () => {
    closeComposeMore()
    let current = composeScheduleAt || '',
      when = current ? new Date(current) : null,
      local =
        when && !isNaN(when)
          ? new Date(when.getTime() - when.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
          : ''
    quickDialog(
      '定时发送',
      `<p class="schedule-help">选择发送时间。邮件将在演示页面打开期间模拟发送。</p><label class="schedule-label" for="scheduleInput">发送时间</label><input id="scheduleInput" type="datetime-local" value="${escapeHTML(local)}" step="60"><div class="schedule-presets"><button type="button" data-schedule-preset="tomorrow">明天 09:00</button><button type="button" data-schedule-preset="hour">1 小时后</button></div><div class="quick-dialog-actions"><button type="button" id="scheduleClear">不定时</button><button type="button" data-quick-cancel>取消</button><button type="button" class="quick-primary" id="scheduleSave">确定</button></div>`,
      () => {
        $('#scheduleSave').onclick = () => {
          let value = $('#scheduleInput').value,
            at = new Date(value)
          if (!value || isNaN(at) || at.getTime() <= Date.now()) {
            toast('请选择未来的发送时间')
            return
          }
          composeScheduleAt = at.toISOString()
          quickDialogClose()
          updateComposeOptions()
          toast('已设置定时发送')
        }
        $('#scheduleClear').onclick = () => {
          composeScheduleAt = ''
          quickDialogClose()
          updateComposeOptions()
          toast('已取消定时发送')
        }
        document.querySelectorAll('[data-schedule-preset]').forEach(
          (btn) =>
            (btn.onclick = () => {
              let d = new Date()
              if (btn.dataset.schedulePreset === 'tomorrow') {
                d.setDate(d.getDate() + 1)
                d.setHours(9, 0, 0, 0)
              } else d.setTime(d.getTime() + 3600000)
              $('#scheduleInput').value = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16)
            }),
        )
      },
    )
  } // 把超出宽度的工具依次放进“更多”，扩大窗口时再放回。
  // Share the rendered glyphs and keep each split control together in overflow.
  const floatingBar = $('#selectionToolbar')
  const colorControl = (source, id) => {
    const control = $('#' + source).parentElement.cloneNode(true)
    control.querySelector('input').id = id
    return control
  }
  for (const [source, id, cellId] of [
    ['fontColor', 'selectionColor', 'tableTextColor'],
    ['highlightColor', 'selectionHighlight', 'tableTextHighlight'],
  ]) {
    floatingBar.append(colorControl(source, id))
    $('#cellColors').before(colorControl(source, cellId))
    const inputs = [source, id, cellId].map(key => $('#' + key))
    for (const from of inputs) {
      from.addEventListener('input', () => {
        const [r, g, b] = from.value.slice(1).match(/../g).map(v => parseInt(v, 16))
        for (const to of inputs) {
          to.value = to.dataset.paint = from.value
          to.parentElement.style.setProperty('--selected-color', from.value)
          if (source === 'highlightColor') {
            const dark = r * 0.299 + g * 0.587 + b * 0.114 < 140
            to.parentElement.style.setProperty('--letter-ink', dark ? 'var(--color-text-inverse)' : 'var(--color-text)')
          }
        }
      })
    }
  }
  $('#cellColors').remove()
  for (const [id, title, color, glyph] of [
    ['tableFill', '单元格填充', '#eaf1ff',
      '<path d="M4 2l7 7M3 11l7-7 7 7-7 7z"/><path d="M3 11h14l-7 7z" fill="currentColor" opacity=".25" stroke="none"/><path d="M20 11s-2 2.5-2 4a2 2 0 0 0 4 0c0-1.5-2-4-2-4" fill="currentColor" stroke="none"/>'],
    ['tableBorder', '表格描边', '#aeb8c6',
      '<rect x="4" y="3" width="16" height="14" rx="1.5"/><path d="M12 3v14M4 10h16" stroke-dasharray="2 3" stroke-width="1.3"/>'],
  ]) {
    const control = colorControl('fontColor', id)
    const input = control.querySelector('input')
    const button = control.querySelector('button')
    delete button.dataset.colorCommand
    control.title = title
    input.setAttribute('aria-label', title)
    button.title = '应用当前' + title + '色'
    button.setAttribute('aria-label', button.title)
    control.querySelector('.color-main').innerHTML = glyph
    input.value = color
    control.style.setProperty('--selected-color', color)
    $('#cellPaint').before(control)
  }
  $('#cellPaint').remove()
  $('#imageLink').append($('#insertLink svg').cloneNode(true))
  for (const select of document.querySelectorAll('#tableToolbar .icon-select select, #imageAlign')) {
    const wrap = select.parentElement
    if (!wrap.querySelector('svg')) select.before($('#textAlign').parentElement.firstElementChild.cloneNode(true))
    select.before($('.font-color-control .color-caret').cloneNode(true))
  }
  for (const select of document.querySelectorAll('#selectionToolbar select, #tableFontSize')) {
    const wrap = document.createElement('span')
    wrap.className = 'writer-field'
    select.replaceWith(wrap)
    wrap.append(select, $('.font-color-control .color-caret').cloneNode(true))
  }
  const boldCopy = $('[data-command="bold"]').cloneNode(true)
  boldCopy.id = 'selectionBold'
  floatingBar.append(boldCopy)
  for (const [kind, selector, label] of [
    ['ol', '[data-command="insertOrderedList"]', '有序列表'],
    ['ul', '[data-command="insertUnorderedList"]', '无序列表'],
    ['link', '#insertLink', '超链接'],
  ]) {
    const main = $(selector)
    const group = document.createElement('span')
    group.className = 'writer-split'
    group.dataset.split = kind
    main.replaceWith(group)
    const arrow = document.createElement('button')
    arrow.type = 'button'
    arrow.className = 'writer-arrow'
    arrow.title = label + (kind === 'link' ? '选项' : '样式')
    arrow.setAttribute('aria-label', arrow.title)
    arrow.setAttribute('aria-haspopup', 'menu')
    arrow.setAttribute('aria-expanded', 'false')
    arrow.setAttribute('aria-controls', 'writerChoices')
    arrow.append($('.font-color-control .color-caret').cloneNode(true))
    group.append(main, arrow)
    const copy = group.cloneNode(true)
    if (kind === 'link') copy.firstElementChild.id = 'selectionLink'
    floatingBar.append(copy)
  }

  const toolbarItems = $('#toolbarItems'),
    formatOverflow = $('#formatOverflow')
  const insertItems = $('#insertItems'),
    insertOverflow = $('#insertOverflow')
  const textTools = [...toolbarItems.children],
    insertTools = [...insertItems.children]
  const moreGroups = [
    [toolbarItems, $('#formatMore'), formatOverflow],
    [insertItems, $('#insertMore'), insertOverflow],
  ]
  let savedRange = null,
    brushStyle = null,
    formatTool = null
  function saveEditorSelection() {
    let sel = window.getSelection()
    if (sel.rangeCount && $('#bodyInput').contains(sel.anchorNode))
      savedRange = sel.getRangeAt(0).cloneRange()
  }
  function restoreEditorSelection() {
    let editor = $('#bodyInput')
    editor.focus()
    if (savedRange) {
      let sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(savedRange)
    }
  }
  document.addEventListener('selectionchange', saveEditorSelection)
  function runCommand(command, value = null) {
    if (command === 'undo' || command === 'redo') {
      stepComposeHistory(command === 'undo' ? -1 : 1)
      return
    }
    restoreEditorSelection()
    document.execCommand(command, false, value)
    saveEditorSelection()
    updateEditorPrompt()
  }
  function closeToolMenus() {
    for (const [, button, panel] of moreGroups) {
      button.setAttribute('aria-expanded', 'false')
      panel.hidden = true
    }
  }
  function toolbarPlan(available, text, insert, dividers) {
    // Each width includes its own horizontal margins. Both groups use 4px gaps.
    const span = (items, n) =>
      items.slice(0, n).reduce((sum, w) => sum + w, 0) +
      4 * Math.max(0, n - 1) +
      (n < items.length ? (n ? 44 : 40) : 0)
    let t = text.length,
      i = insert.length
    const fits = () => span(text, t) + 17 + span(insert, i) <= available
    while (i > 2 && !fits()) i--
    while (t > 0 && !fits()) {
      t--
      while (t > 0 && dividers[t - 1]) t--
    }
    return [t, i]
  }
  function layoutToolbar() {
    if (!$('#modal').classList.contains('open')) return
    toolbarItems.dispatchEvent(new Event('format-resize'))
    closeToolMenus()
    const bar = toolbarItems.parentElement,
      style = getComputedStyle(bar)
    const ai = document.getElementById('fixedAI')
    const aiWidth = ai ? ai.getBoundingClientRect().width + 17 : 0
    const available =
      bar.clientWidth - aiWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    if (available <= 0) return
    toolbarItems.append(...textTools)
    insertItems.append(...insertTools)
    const measure = (el) => {
      const st = getComputedStyle(el)
      return el.getBoundingClientRect().width + parseFloat(st.marginLeft) + parseFloat(st.marginRight)
    }

    const counts = toolbarPlan(
      available,
      textTools.map(measure),
      insertTools.map(measure),
      textTools.map((el) => el.classList.contains('format-sep')),
    )
    bar.style.flexWrap = available < 229 ? 'wrap' : 'nowrap'
    moreGroups.forEach(([row, button, panel], idx) => {
      const rest = [textTools, insertTools][idx].slice(counts[idx])
      while (rest[0]?.classList.contains('format-sep')) rest.shift().remove()
      panel.replaceChildren(...rest)
      button.parentElement.hidden = !rest.length
    })
  }
  let lastToolbarWidth = -1
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width
    if (width === lastToolbarWidth) return
    lastToolbarWidth = width
    if (width) requestAnimationFrame(layoutToolbar)
  }).observe(toolbarItems.parentElement)
  for (const [, button, panel] of moreGroups) {
    button.setAttribute('aria-controls', panel.id)
    button.onmousedown = (e) => e.preventDefault()
    button.onclick = () => {
      const open = panel.hidden
      closeToolMenus()
      if (!open) return
      panel.hidden = false
      button.setAttribute('aria-expanded', 'true')
      const bounds = $('#modal .modal').getBoundingClientRect()
      const minX = Math.max(0, bounds.left) + 8,
        maxX = Math.min(innerWidth, bounds.right) - 8
      panel.style.maxWidth = Math.max(0, maxX - minX) + 'px'
      panel.scrollLeft = panel.scrollTop = 0
      panel.style.maxHeight = '40vh'
      panel.style.right = '0px'
      panel.style.top = 'calc(100% + 4px)'
      const rect = panel.getBoundingClientRect(),
        box = button.getBoundingClientRect()
      const left = Math.max(minX, Math.min(rect.left, maxX - rect.width))
      panel.style.right = rect.left - left + 'px'
      const below = bounds.bottom - box.bottom - 12,
        above = box.top - bounds.top - 12
      const upward = below < rect.height && above > below
      panel.style.maxHeight = Math.min(innerHeight * 0.4, Math.max(48, upward ? above : below)) + 'px'
      if (upward) panel.style.top = -panel.offsetHeight - 4 + 'px'
    }
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.toolbar-more-wrap,#mailPicker')) closeToolMenus()
  })
  for (const btn of document.querySelectorAll('[data-command]')) {
    btn.addEventListener('mousedown', (e) => e.preventDefault())
    btn.onclick = () => runCommand(btn.dataset.command)
  }
  $('#clearFormat').onmousedown = (e) => e.preventDefault()
  $('#clearFormat').onclick = () => {
    if (formatTool === 'eraser') {
      resetFormatTools()
      return
    }
    setFormatTool('eraser')
    let sel = window.getSelection()
    if (sel.rangeCount && !sel.isCollapsed && $('#bodyInput').contains(sel.anchorNode))
      runCommand('removeFormat')
    else toast('请选择需要清除格式的文字')
  }
  const scriptGlyphs = {
    superscript:
      '<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10 12M12 9 2 21M15 5a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>',
    subscript:
      '<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l10 12M12 4 2 16M15 14a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>',
  }
  $('#scriptChoice').onchange = (e) => {
    const kind = e.target.value,
      btn = $('#scriptApply'),
      label = e.target.selectedOptions[0].textContent
    btn.dataset.command = kind
    btn.title = label
    btn.setAttribute('aria-label', label)
    btn.innerHTML = scriptGlyphs[kind]
    runCommand(kind)
  }
  let pendingTextSize = null
  const defaultSize = parseFloat(getComputedStyle($('#bodyInput')).fontSize)
  let displayedSize = defaultSize
  bridge.bindFields(toolbarItems, $('#bodyInput'), (command, value) => {
    document.execCommand(command, false, value)
    saveEditorSelection()
    updateEditorPrompt()
  }, n => {
    saveEditorSelection()
    applyTextSize(n)
  })
  function setSizeDisplay(n) {
    displayedSize = n
    $('#selectionSize').value = String(n)
    toolbarItems.dispatchEvent(new CustomEvent('format-size', { detail: n }))
  }
  function currentTextSize() {
    const node = savedRange?.startContainer,
      editor = $('#bodyInput')
    if (!node || !editor.contains(node)) return defaultSize
    const el = node.nodeType === 1 ? node : node.parentElement
    return Math.max(10, Math.min(48, Math.round(parseFloat(getComputedStyle(el).fontSize) || defaultSize)))
  }
  function syncTextSize() {
    const sel = window.getSelection()
    if (!sel.rangeCount || !$('#bodyInput').contains(sel.anchorNode)) return
    if (
      pendingTextSize &&
      sel.isCollapsed &&
      sel.anchorNode === pendingTextSize.node &&
      sel.anchorOffset === pendingTextSize.offset
    )
      return
    pendingTextSize = null
    setSizeDisplay(currentTextSize())
  }
  document.addEventListener('selectionchange', syncTextSize)
  function applyTextSize(n) {
    n = Math.max(10, Math.min(48, Number(n)))
    restoreEditorSelection()
    const sel = window.getSelection(),
      editor = $('#bodyInput')
    if (!sel.rangeCount || !editor.contains(sel.anchorNode)) {
      const r = document.createRange()
      r.selectNodeContents(editor)
      r.collapse(false)
      sel.removeAllRanges()
      sel.addRange(r)
    }
    commitComposeHistory()
    const existing = new Set(editor.querySelectorAll('font[size="7"]'))
    pendingTextSize = { n, existing, node: sel.anchorNode, offset: sel.anchorOffset }
    document.execCommand('fontSize', false, '7')
    normalizePixelSize()
    saveEditorSelection()
    setSizeDisplay(n)
    updateEditorPrompt()
    if (!sel.isCollapsed) {
      pendingTextSize = null
      commitComposeHistory()
    }
  }
  function normalizePixelSize() {
    const pending = pendingTextSize
    if (!pending) return
    for (const el of $('#bodyInput').querySelectorAll('font[size="7"]')) {
      if (pending.existing.has(el)) continue
      el.removeAttribute('size')
      el.style.fontSize = pending.n + 'px'
      pendingTextSize = null
    }
  }
  $('#bodyInput').addEventListener('input', normalizePixelSize, true)
  for (const [id, step] of [
    ['increaseSize', 1],
    ['decreaseSize', -1],
  ]) {
    const button = $('#' + id)
    button.onmousedown = (e) => e.preventDefault()
    button.onclick = () => applyTextSize(displayedSize + step)
  }

  for (const btn of document.querySelectorAll('.editor-toolbar .apply-color, #selectionToolbar .apply-color')) {
    const picker = btn.parentElement.querySelector('input[type=color]')
    btn.onmousedown = (e) => e.preventDefault()
    btn.onclick = () => runCommand(btn.dataset.colorCommand, picker.dataset.paint || picker.value)
    picker.addEventListener('input', () =>
      picker.parentElement.style.setProperty('--selected-color', picker.value),
    )
  }
  $('#fontColor').onchange = (e) => {
    e.target.parentElement.style.setProperty('--selected-color', e.target.value)
    runCommand('foreColor', e.target.value)
  }
  $('#highlightColor').onchange = (e) => {
    e.target.parentElement.style.setProperty('--selected-color', e.target.value)
    runCommand('hiliteColor', e.target.value)
  }
  ;(() => {
    const panel = $('#mailPicker'),
      q = (s) => panel.querySelector(s),
      all = (s) => Array.from(panel.querySelectorAll(s))
    const hex = q('[data-color-picker-hex]'),
      tabs = all('[role=tab]'),
      tracks = all('input[type=range]'),
      mode = q('[data-color-picker-mode]'),
      disc = q('canvas'),
      grid = q('.cards'),
      favorites = q('.tui-color-picker__favorites-grid')
    let target = null,
      bookmark = null,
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
        return Math.round(2.55 * v * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))))
      })
    function toHSV([r, g, b]) {
      const v = Math.max(r, g, b),
        d = v - Math.min(r, g, b)
      return [
        d ? ((v === r ? (g - b) / d : v === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0,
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
      panel.hidden = true
      target?.setAttribute('aria-expanded', 'false')
      target = null
    }
    function apply(keepOpen = false) {
      if (!target) return
      const input = target,
        range = bookmark
      input.value = '#' + code()
      input.dispatchEvent(new Event('input', { bubbles: true }))
      const value = input.value
      input.dataset.paint = value
      input.parentElement.style.setProperty('--selected-color', value)
      const focus = keepOpen && document.activeElement
      const caret = focus === hex ? hex.selectionStart : null
      if (!keepOpen) close()
      savedRange = range
      input.parentElement.style.setProperty('--color', value)
      if (input.closest('#tableToolbar')) input.dispatchEvent(new Event('change'))
      else {
        runCommand(
          ['fontColor', 'selectionColor'].includes(input.id) ? 'foreColor' : 'hiliteColor',
          value,
        )
        bookmark = savedRange?.cloneRange() || null
        if (focus && panel.contains(focus)) {
          focus.focus({ preventScroll: true })
          if (focus === hex) hex.setSelectionRange(caret, caret)
        }
      }
    }
    function paint() {
      panel.style.setProperty('--tui-color-picker-color', '#' + code())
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
        row.querySelector('output').textContent = t.value + (!raw && i > 0 ? '%' : '')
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
                ...fromHSV([((Math.atan2(y, x) * 180) / Math.PI + 360) % 360, (100 * r) / 88, hsb[2]]),
                255,
              ],
              4 * i,
            )
        }
        ctx.putImageData(im, 0, 0)
        let a = (hsb[0] * Math.PI) / 180
        ctx.beginPath()
        ctx.arc(88 + 0.84 * hsb[1] * Math.cos(a), 88 + 0.84 * hsb[1] * Math.sin(a), 5, 0, 2 * Math.PI)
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
      restoreEditorSelection()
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
        const c = await new EyeDropper().open()
        read(c.sRGBHex)
        paint()
        apply()
      } catch {}
    }
    for (const input of [
      $('#fontColor'),
      $('#highlightColor'),
      $('#selectionColor'),
      $('#selectionHighlight'),
      $('#tableTextColor'),
      $('#tableTextHighlight'),
      $('#tableFill'),
      $('#tableBorder'),
    ]) {
      input.setAttribute('aria-haspopup', 'dialog')
      input.setAttribute('aria-expanded', 'false')
      input.onmousedown = (e) => {
        saveEditorSelection()
        e.preventDefault()
      }
      input.onclick = (e) => {
        e.preventDefault()
        if (target === input) {
          close()
          return
        }
        close()
        target = input
        bookmark = savedRange?.cloneRange() || null
        input.setAttribute('aria-expanded', 'true')
        q('h3').textContent = input.getAttribute('aria-label')
        read(input.value)
        tab = 0
        panel.hidden = false
        paint()
        const r = input.parentElement.getBoundingClientRect()
        panel.style.left = Math.max(8, Math.min(innerWidth - panel.offsetWidth - 8, r.left)) + 'px'
        panel.style.top =
          Math.max(8, Math.min(innerHeight - panel.offsetHeight - 8, r.bottom + 4)) + 'px'
      }
    }
    panel.addEventListener('mousedown', (e) => e.stopPropagation())
    panel.addEventListener('click', (e) => e.stopPropagation())
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (target && !panel.contains(e.target) && e.target !== target) close()
      },
      true,
    )
    document.addEventListener(
      'keydown',
      (e) => {
        if (!target) return
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopImmediatePropagation()
          close()
          restoreEditorSelection()
        }
      },
      true,
    )
    window.addEventListener('resize', close)
    new ResizeObserver(() => {
      if (target)
        panel.style.top =
          Math.max(
            8,
            Math.min(
              innerHeight - panel.offsetHeight - 8,
              target.parentElement.getBoundingClientRect().bottom + 4,
            ),
          ) + 'px'
    }).observe(panel)
  })()
  $('#textAlign').onchange = (e) => {
    if (e.target.value) runCommand(e.target.value)
    e.target.value = ''
  }
  $('#lineHeight').onchange = (e) => {
    restoreEditorSelection()
    let sel = window.getSelection(),
      node = sel.anchorNode?.nodeType === 1 ? sel.anchorNode : sel.anchorNode?.parentElement
    let block = node?.closest('p,div,h1,h2,h3,h4,h5,h6,li')
    if (!block || block === $('#bodyInput')) {
      document.execCommand('formatBlock', false, 'p')
      node = window.getSelection().anchorNode
      block = (node?.nodeType === 1 ? node : node?.parentElement)?.closest('p,div,h1,h2,h3,h4,h5,h6,li')
    }
    if (block) block.style.lineHeight = e.target.value
    e.target.value = ''
    saveEditorSelection()
  }
  function setFormatTool(tool) {
    formatTool = tool
    brushStyle = null
    $('#formatBrush').classList.toggle('active', tool === 'brush')
    $('#clearFormat').classList.toggle('active', tool === 'eraser')
    $('#formatBrush').setAttribute('aria-pressed', String(tool === 'brush'))
    $('#clearFormat').setAttribute('aria-pressed', String(tool === 'eraser'))
    $('#bodyInput').classList.toggle('format-brush-mode', tool === 'brush')
    $('#bodyInput').classList.toggle('format-eraser-mode', tool === 'eraser')
  }
  function resetFormatTools() {
    setFormatTool(null)
  }
  function captureBrushStyle(sel) {
    let el = sel.anchorNode?.nodeType === 1 ? sel.anchorNode : sel.anchorNode?.parentElement
    if (!el) return false
    let st = getComputedStyle(el)
    brushStyle = {
      fontFamily: st.fontFamily,
      fontSize: st.fontSize,
      color: st.color,
      backgroundColor: st.backgroundColor,
      fontWeight: st.fontWeight,
      fontStyle: st.fontStyle,
      textDecoration: st.textDecorationLine,
    }
    return true
  }
  $('#formatBrush').onmousedown = (e) => e.preventDefault()
  $('#formatBrush').onclick = () => {
    if (formatTool === 'brush') {
      resetFormatTools()
      return
    }
    let sel = window.getSelection()
    setFormatTool('brush')
    if (
      sel.rangeCount &&
      !sel.isCollapsed &&
      $('#bodyInput').contains(sel.anchorNode) &&
      captureBrushStyle(sel)
    )
      toast('请选择需要应用格式的文字')
    else toast('请先选择要复制格式的文字')
  }
  $('#bodyInput').addEventListener('mouseup', () => {
    if (!formatTool) return
    let sel = window.getSelection()
    if (!sel.rangeCount || sel.isCollapsed || !$('#bodyInput').contains(sel.anchorNode)) return
    if (formatTool === 'eraser') {
      saveEditorSelection()
      runCommand('removeFormat')
      return
    }
    if (!brushStyle) {
      if (captureBrushStyle(sel)) toast('请选择需要应用格式的文字')
      return
    }
    let range = sel.getRangeAt(0),
      span = document.createElement('span')
    Object.assign(span.style, brushStyle)
    span.appendChild(range.extractContents())
    range.insertNode(span)
    saveEditorSelection()
    updateEditorPrompt()
  })
  $('#insertEmoji').onmousedown = (e) => e.preventDefault()
  $('#insertEmoji').onclick = () => {
    if (savedRange) quickInsertRange = savedRange.cloneRange()
    quickDialog(
      '插入表情',
      '<div class="emoji-palette">' +
        ['😀', '😊', '👍', '🎉', '❤️', '🙏', '✅', '📌', '☀️', '🌟', '💡', '👋']
          .map(
            (emoji, i) =>
              `<button type="button" data-emoji-index="${i}" aria-label="插入 ${emoji}">${emoji}</button>`,
          )
          .join('') +
        '</div><div class="quick-dialog-actions"><button data-quick-cancel>取消</button></div>',
      () => {
        quickOverlay.querySelectorAll('[data-emoji-index]').forEach(
          (button) =>
            (button.onclick = () => {
              let emoji = button.textContent
              quickDialogClose()
              quickInsert(escapeHTML(emoji))
            }),
        )
      },
    )
  }
  $('#insertCode').onmousedown = (e) => e.preventDefault()
  $('#insertCode').onclick = () => {
    restoreEditorSelection()
    let selection = window.getSelection(),
      text = selection.toString() || '代码'
    document.execCommand(
      'insertHTML',
      false,
      '<code style="background:#f2f4f7;padding:1px 4px;border-radius:3px">' +
        escapeHTML(text) +
        '</code>',
    )
    saveEditorSelection()
    updateEditorPrompt()
  }
  const choices = $('#writerChoices')
  const listStyles = {
    ol: [['decimal', '1.　2.　3.'], ['lower-alpha', 'a.　b.　c.'], ['upper-alpha', 'A.　B.　C.'],
      ['lower-roman', 'i.　ii.　iii.'], ['upper-roman', 'I.　II.　III.']],
    ul: [['disc', '●　实心圆'], ['circle', '○　空心圆'], ['square', '■　实心方块']],
  }
  let activeArrow = null
  function closeChoices() {
    activeArrow?.setAttribute('aria-expanded', 'false')
    activeArrow = null
    choices.hidden = true
  }
  function enclosing(tag) {
    const node = savedRange?.startContainer
    const el = node?.nodeType === 1 ? node : node?.parentElement
    const parent = el?.closest(tag)
    if (parent || !savedRange || savedRange.collapsed) return parent
    // Select-all can place both endpoints on the editor instead of the link or list.
    const hits = [...$('#bodyInput').querySelectorAll(tag)].filter(node => savedRange.intersectsNode(node))
    return hits.length === 1 && hits[0].textContent.trim() === savedRange.toString().trim() ? hits[0] : null
  }
  function applyList(kind, style) {
    restoreEditorSelection()
    if (!enclosing(kind)) runCommand(kind === 'ol' ? 'insertOrderedList' : 'insertUnorderedList')
    const list = enclosing(kind)
    if (list) list.style.listStyleType = style
    $('#bodyInput').dispatchEvent(new Event('input', { bubbles: true }))
  }
  function editWriterLink(action) {
    restoreEditorSelection()
    saveEditorSelection()
    const link = enclosing('a')
    if (link) savedRange.selectNodeContents(link)
    if (action === 'unlink') return runCommand('unlink')
    quickInsertRange = savedRange?.cloneRange() || null
    const oldText = savedRange?.toString() || ''
    quickDialog(link ? '编辑超链接' : '插入超链接',
      '<input id="writerLinkText" placeholder="显示文字"><input id="writerLinkUrl" type="url" placeholder="链接地址，例如 https://example.com"><div class="quick-dialog-actions"><button data-quick-cancel>取消</button><button class="quick-primary" id="writerLinkApply">确定</button></div>',
      () => {
        const text = $('#writerLinkText'), url = $('#writerLinkUrl')
        text.value = oldText
        url.value = link?.getAttribute('href') || ''
        $('#writerLinkApply').onclick = () => {
          const href = url.value.trim()
          if (!/^https?:\/\/[^\s]+$/i.test(href)) return toast('请输入以 http:// 或 https:// 开头的链接')
          const label = text.value.trim() || href
          quickDialogClose()
          saveEditorSelection()
          if (label === oldText) runCommand('createLink', href)
          else {
            if (link) savedRange.selectNode(link)
            runCommand('insertHTML', '<a href="' + escapeHTML(href) + '">' + escapeHTML(label) + '</a>')
          }
        }
        url.onkeydown = e => { if (e.key === 'Enter') $('#writerLinkApply').click() }
      })
    $('#writerLinkUrl').focus()
  }
  for (const group of document.querySelectorAll('.writer-split')) {
    const kind = group.dataset.split
    const [main, arrow] = group.children
    group.onmousedown = e => e.preventDefault()
    if (kind === 'link') main.onclick = () => editWriterLink('insert')
    arrow.onclick = () => {
      if (activeArrow === arrow) return closeChoices()
      closeChoices()
      saveEditorSelection()
      activeArrow = arrow
      arrow.setAttribute('aria-expanded', 'true')
      const linked = enclosing('a')
      const rows = listStyles[kind] || [[linked ? 'edit' : 'insert', linked ? '编辑超链接' : '插入超链接'], ['unlink', '移除超链接']]
      choices.replaceChildren()
      choices.setAttribute('aria-label', arrow.title)
      for (const [value, label] of rows) {
        const option = document.createElement('button')
        option.type = 'button'
        option.className = 'tui-advanced-menu__item'
        option.textContent = label
        option.disabled = value === 'unlink' && !linked
        option.setAttribute('role', kind === 'link' ? 'menuitem' : 'menuitemradio')
        if (kind !== 'link') {
          const list = enclosing(kind)
          option.setAttribute('aria-checked', String(!!list && getComputedStyle(list).listStyleType === value))
        }
        option.onmousedown = e => e.preventDefault()
        option.onclick = () => {
          closeChoices()
          if (kind === 'link') editWriterLink(value)
          else applyList(kind, value)
        }
        choices.append(option)
      }
      const box = group.getBoundingClientRect()
      choices.hidden = false
      const bounds = $('#modal .modal').getBoundingClientRect()
      const right = Math.min(innerWidth, Math.max(bounds.right, box.right)) - 8
      choices.style.left = Math.max(8, Math.min(box.left, right - choices.offsetWidth)) + 'px'
      const h = choices.offsetHeight
      choices.style.top = Math.max(8, box.bottom + h + 12 <= innerHeight ? box.bottom + 4 : box.top - h - 4) + 'px'
    }
  }
  document.addEventListener('pointerdown', e => {
    if (!choices.contains(e.target) && !activeArrow?.contains(e.target)) closeChoices()
  }, true)
  document.addEventListener('keydown', e => {
    if (activeArrow && e.key === 'Escape') {
      e.stopImmediatePropagation()
      closeChoices()
    }
  }, true)
  window.addEventListener('resize', closeChoices)
  document.addEventListener('scroll', e => {
    if (activeArrow && !choices.contains(e.target)) closeChoices()
  }, true)
  $('#insertImage').onclick = () => $('#imageInput').click()
  $('#imageInput').onchange = (e) => {
    let file = e.target.files[0]
    if (!file) return
    let reader = new FileReader()
    reader.onload = () => runCommand('insertImage', reader.result)
    reader.readAsDataURL(file)
    e.target.value = ''
  }
  $('#insertTable').onclick = () =>
    runCommand(
      'insertHTML',
      '<table><tbody><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table><p><br></p>',
    )
  $('#insertRule').onclick = () => runCommand('insertHorizontalRule')
  $('#findReplace').onclick = () => {
    $('#findPanel').hidden = false
    $('#findText').focus()
  }
  $('#closeFind').onclick = () => {
    $('#findPanel').hidden = true
  }
  $('#findNext').onclick = () => {
    let text = $('#findText').value
    if (!text) return
    $('#bodyInput').focus()
    if (!window.find(text, false, false, true)) toast('未找到相关内容')
    else saveEditorSelection()
  }
  $('#replaceOne').onclick = () => {
    let text = $('#findText').value
    if (!text) return
    let sel = window.getSelection()
    if (sel.toString() !== text) {
      $('#findNext').click()
      sel = window.getSelection()
    }
    if (sel.toString() === text) {
      document.execCommand('insertText', false, $('#replaceText').value)
      saveEditorSelection()
      updateEditorPrompt()
    }
  }
  $('#replaceAll').onclick = () => {
    let text = $('#findText').value
    if (!text) return
    let count = 0
    $('#bodyInput').focus()
    let walker = document.createTreeWalker($('#bodyInput'), NodeFilter.SHOW_TEXT)
    let nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    for (const node of nodes) {
      let parts = node.nodeValue.split(text)
      count += parts.length - 1
      if (parts.length > 1) node.nodeValue = parts.join($('#replaceText').value)
    }
    updateEditorPrompt()
    toast(count ? '已替换 ' + count + ' 处' : '未找到相关内容')
  }
  $('#closeModal').onclick = requestComposeClose
  $('#modal').onclick = (e) => {
    if (e.target === $('#modal')) requestComposeClose()
  }
  function sanitizeComposeBody(keepBeautyMetadata = false) {
    let clone = $('#bodyInput').cloneNode(true)
    // Inspector metadata belongs to the prototype, never to outgoing mail.
    clone.querySelectorAll('[data-custom-asset]').forEach(node => {
      for (const key of ['customAsset', 'assetName', 'assetCategory', 'assetReason']) delete node.dataset[key]
    })
    if (!keepBeautyMetadata)
      clone.querySelectorAll('[data-beauty-owned],[data-beauty-emphasis]').forEach((el) => {
        el.removeAttribute('data-beauty-owned')
        el.removeAttribute('data-beauty-emphasis')
      })
    clone.querySelectorAll('.table-selected-cell').forEach((cell) => {
      cell.classList.remove('table-selected-cell')
      if (!cell.className) cell.removeAttribute('class')
    })
    clone.querySelectorAll('img.image-selected').forEach((img) => {
      img.classList.remove('image-selected')
      if (!img.className) img.removeAttribute('class')
    })
    clone
      .querySelectorAll(
        'script,style,iframe,object,embed,form,input,button,link,meta,base,svg,math,template,textarea,select,video,audio',
      )
      .forEach((el) => el.remove())
    clone.querySelectorAll('*').forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        let name = attr.name.toLowerCase(),
          value = attr.value.trim()
        if (
          name.startsWith('on') ||
          [
            'id',
            'name',
            'srcset',
            'srcdoc',
            'formaction',
            'autofocus',
            'popover',
            'data-op',
            'data-quick',
            'data-hover-action',
            'data-action',
            'data-component',
            'data-message-id',
          ].includes(name) ||
          (name === 'href' && !/^(https?:|mailto:|#)/i.test(value)) ||
          (name === 'src' && !/^(https?:|data:image\/(?:png|jpe?g|gif|webp|svg\+xml)[;,])/i.test(value))
        )
          el.removeAttribute(attr.name)
      }
    })
    return clone.innerHTML
  }
  function formatScheduledAt(value) {
    let d = new Date(value)
    return isNaN(d)
      ? '未设置'
      : `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }
  $('#sendMail').onclick = () => {
    for (const k of ['to', 'cc', 'bcc']) commitAddresses($('#' + k))
    syncMentionRecipients()
    if (
      !hasValidRecipient() ||
      ['to', 'cc', 'bcc'].some((key) => recipientState[key].some((c) => !isDeliverable(c)))
    ) {
      setFieldsCollapsed(false)
      refreshRecipientAlert(true)
      return
    }
    if (subjectGenerating) finishSubjectGeneration()
    if (composeScheduleAt && new Date(composeScheduleAt).getTime() <= Date.now()) {
      toast('定时发送时间已过，请重新选择')
      return
    }
    let subject = $('#subjectInput').value.trim() || '（无主题）',
      body = ($('#bodyInput').innerText || '').replace(/\u200b/g, '').trim(),
      to = deliveryValue('to', true),
      cc = deliveryValue('cc', true),
      bcc = deliveryValue('bcc', true),
      recipientAddresses = {
        to: deliveryValue('to'),
        cc: deliveryValue('cc'),
        bcc: deliveryValue('bcc'),
      },
      attachment = Array.from($('#attachmentInput').files)
        .map((f) => f.name)
        .join('，'),
      bodyHtml = sanitizeComposeBody(),
      mentions = Array.from(
        $('#bodyInput').querySelectorAll('[data-ref-kind="contact"][data-ref-index]'),
      )
        .map((el) => quickContacts[Number(el.dataset.refIndex)]?.email)
        .filter(Boolean),
      now = Date.now(),
      sender = accountConfig[composeAccount],
      info = detectDeadlineFromMail(subject, body),
      assignments = collectDeadlineAssignments($('#bodyInput'), subject, info),
      deadline = info?.date || assignments[0]?.deadline || '',
      deadlineTime = info?.time || assignments[0]?.deadlineTime || '',
      threadId = composeThreadId || String(now)
    let sent = {
      id: now,
      threadId,
      deadline,
      deadlineTime,
      deadlineCustomReminder: '',
      assignments,
      account: composeAccount,
      folder: '已发送',
      sender: '我',
      email: sender.email,
      to,
      cc,
      bcc,
      recipientAddresses,
      attachment,
      mentions,
      importance: composeImportance,
      subject,
      time: '刚刚',
      date: '今天 刚刚',
      snippet: body || '无正文',
      body: body || '（无正文）',
      bodyHtml,
      color: '#7f9ce4',
      unread: false,
      flag: false,
    }
    bridge.send({ ...snapshotForMailbox(), ...sent, scheduledAt: composeScheduleAt })
    closeModal()
  }
  function snapshotForMailbox() {
    const level = Number($('#encrypt').dataset.level || 0)
    const files = Array.from($('#attachmentInput').files, (file) => {
      const inherited = seed.files.find(
        (item) => item.name === file.name && (item.file === file || !file.size),
      )
      return inherited || { file, name: file.name, size: Number((file.size / 1048576).toFixed(3)) }
    })
    for (const node of $('#bodyInput').querySelectorAll('[data-mail-copy]')) {
      const data = bridge.readMailCopy(node)
      if (data) files.push(bridge.mailFile(data))
    }
    return {
      fields: Object.fromEntries(
        ['to', 'cc', 'bcc'].map((key) => {
          const people = recipientState[key].map((person) => ({ ...person }))
          const typed = $('#' + key)
            .value.split(/[;；,，\n]/)
            .filter((item) => item.trim())
            .map(classifyAddress)
          return [key, [...people, ...typed]]
        }),
      ),
      files,
      level,
      policy: $('#encrypt').dataset.labels.split('|')[level],
      signature: activeSignature,
      scheduledAt: composeScheduleAt,
      rawSubject: $('#subjectInput').value,
      references: quickMails.map((mail) => mail.messageId),
      directory: quickContacts.map((person) => person.email),
    }
  }
  let currentDraftId = null,
    saveTimer = null,
    emptyTitle = '新建邮件'
  function syncTitleBar() {
    const label = $('#subjectInput').value.trim() || emptyTitle
    $('#modalTitle').textContent = label
    $('#modalTitle').title = label
    $('#minimizedTitle').textContent = label
  }
  $('#subjectInput').addEventListener('input', syncTitleBar)
  function orderedSenders(current) {
    return Object.entries(accountConfig).sort(
      ([a], [b]) => Number(b === current) - Number(a === current),
    )
  }
  function startDraftSession(mode, m) {
    savedRange = null
    pendingTextSize = null
    setSizeDisplay(defaultSize)
    clearInterval(saveTimer)
    currentDraftId = seed.mailId || null
    emptyTitle = $('#modalTitle').textContent
    syncTitleBar()
    $('#autoSavedAt').textContent = ''
    refreshSenders()
    draftBaseline = draftKey()
    saveTip.hidden = true
    saveTimer = setInterval(() => {
      if (beautyState.phase === 'idle' && !draftDialog.open && draftKey() !== draftBaseline)
        saveComposeDraft(true)
    }, 180000)
  }
  function refreshSenders() {
    const accounts = orderedSenders(composeAccount)
    $('#modal .modal-title').classList.toggle('multi', accounts.length > 1)
    $('#composeSenderMenu').innerHTML = accounts
      .map(
        ([key, a]) =>
          '<button type="button" role="menuitemradio" data-sender-account="' +
          escapeHTML(key) +
          '" title="' +
          escapeHTML(a.email) +
          '"><b>' +
          escapeHTML(a.email) +
          '</b><span><svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></button>',
      )
      .join('')
    updateSenderMenu()
  }
  function makeComposeDraft() {
    let s = $('#subjectInput').value.trim() || '（无主题）',
      b = ($('#bodyInput').innerText || '').replace(/\u200b/g, '').trim()
    return {
      id: currentDraftId ?? Date.now(),
      created: Date.now(),
      attachment: Array.from($('#attachmentInput').files, (f) => f.name).join('，'),
      folder: '草稿箱',
      account: composeAccount,
      sender: '我',
      email: accountConfig[composeAccount].email,
      subject: s,
      time: '刚刚',
      date: '今天 刚刚',
      snippet: b || '无正文',
      body: b || '（无正文）',
      bodyHtml: sanitizeComposeBody(true),
      beautyStyle: beautyAppliedStyle,
      to: getRecipientValue('to', true),
      cc: getRecipientValue('cc', true),
      bcc: getRecipientValue('bcc', true),
      recipientAddresses: {
        to: getRecipientValue('to'),
        cc: getRecipientValue('cc'),
        bcc: getRecipientValue('bcc'),
      },
      importance: composeImportance,
      deadline: detectDeadlineFromMail(s, b)?.date || '',
      deadlineTime: detectDeadlineFromMail(s, b)?.time || '',
      color: '#7f9ce4',
      unread: false,
      flag: false,
    }
  }
  function saveComposeDraft(auto) {
    const d = makeComposeDraft()
    if (
      auto &&
      !$('#subjectInput').value.trim() &&
      !d.to &&
      !d.cc &&
      !d.bcc &&
      !d.attachment &&
      !$('#bodyInput')
        .textContent.replace(/\u200b/g, '')
        .trim() &&
      !$('#bodyInput').querySelector('img,table,hr')
    )
      return

    currentDraftId = bridge.save({ ...d, ...snapshotForMailbox() })
    draftBaseline = draftKey()
    if (auto) $('#autoSavedAt').textContent = new Date().toTimeString().slice(0, 8) + ' 自动保存'
  }
  let draftBaseline = '',
    saveTipTimer
  const draftDialog = $('#draftDialog'),
    saveTip = $('#savedTip')
  function draftKey() {
    const state = composeHistorySnapshot().state
    delete state.chosenFormat
    delete state.subjectGenerated
    if (
      !$('#bodyInput').textContent.replace(/[\u200b\s]/g, '') &&
      !$('#bodyInput').querySelector('img,table,hr,blockquote,a')
    )
      state.html = ''
    return JSON.stringify([state, composeImportance, composeScheduleAt])
  }
  function requestComposeClose() {
    if (draftDialog.open) return
    if (draftBaseline === draftKey()) {
      closeModal()
      return
    }
    if ($('#minimizedCompose').classList.contains('show')) $('#restoreCompose').click()
    hideRecipientMenu()
    closeAddressPopup()
    draftDialog.showModal()
  }
  function manualDraftSave(exit = false) {
    if (subjectGenerating) finishSubjectGeneration()
    saveComposeDraft(false)
    $('#autoSavedAt').textContent = ''
    const box = $('#modal .modal').getBoundingClientRect()
    if (exit) {
      closeModal()
      return
    }
    clearTimeout(saveTipTimer)
    saveTip.style.left = box.left + box.width / 2 + 'px'
    saveTip.style.bottom = innerHeight - box.bottom + 80 + 'px'
    saveTip.hidden = false
    saveTipTimer = setTimeout(() => (saveTip.hidden = true), 2000)
  }
  $('#saveDraft').onclick = () => manualDraftSave()
  draftDialog.onclick = (e) => {
    const action = e.target.closest('[data-overlay-action]')?.dataset.overlayAction
    if (!action) return
    draftDialog.close()
    if (action === 'confirm') manualDraftSave(true)
    else if (action === 'third') closeModal()
  }
  document.addEventListener(
    'keydown',
    (e) => {
      if (!draftDialog.open) return
      e.stopImmediatePropagation()
      if (e.key === 'Escape') {
        e.preventDefault()
        draftDialog.close()
      }
    },
    true,
  )

  document.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return
    if (e.key === 'Escape' && !$('#imageCropPanel').hidden) {
      $('#imageCropPanel').hidden = true
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && !$('#imageAIMenu').hidden) {
      $('#imageAIMenu').hidden = true
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && !$('#imageSizeMenu').hidden) {
      $('#imageSizeMenu').hidden = true
      $('#imageSize').setAttribute('aria-expanded', 'false')
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && selectedImage && $('#smartWritePanel').hidden) {
      clearImageSelection()
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && activeTable) {
      clearTableSelection()
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && !$('#composeSenderMenu').hidden) {
      closeSenderMenu()
      return
    }
    if (e.key === 'Escape' && !$('#smartWritePanel').hidden) {
      requestCloseSmartWrite()
      return
    }
    if (e.key === 'Escape' && !$('#composeMoreMenu').hidden) {
      closeComposeMore()
      e.preventDefault()
      return
    }
    if (e.key === 'Escape' && !$('#signatureMenu').hidden) {
      closeSignatureMenu()
      return
    }
    if (e.key === 'Escape' && formatTool) {
      resetFormatTools()
      return
    }
    if (e.key === 'Escape' && !$('#findPanel').hidden) {
      $('#findPanel').hidden = true
      return
    }
    if (e.key === 'Escape' && (!formatOverflow.hidden || !insertOverflow.hidden)) {
      closeToolMenus()
      return
    }
    if (e.key === 'Escape' && $('#modal').classList.contains('open')) requestComposeClose()
  })
  // / 命令与 @ 引用
  const quickEditor = $('#bodyInput'),
    quickMenu = document.createElement('div'),
    quickOverlay = document.createElement('div')
  quickMenu.className = 'quick-menu'
  quickMenu.hidden = true
  quickMenu.setAttribute('role', 'listbox')
  document.body.appendChild(quickMenu)
  quickOverlay.className = 'quick-overlay'
  quickOverlay.hidden = true
  document.body.appendChild(quickOverlay)
  const quickCommands = [
    { group: '基础', name: '文本', key: 'text', icon: 'T', action: 'p' },
    ...['一', '二', '三', '四', '五', '六'].map((n, i) => ({
      group: '基础',
      name: n + '级标题',
      key: 'h' + (i + 1),
      icon: 'H' + (i + 1),
      action: 'h' + (i + 1),
    })),
    { group: '基础', name: '有序列表', key: 'ordered', icon: '1.', action: 'ordered' },
    { group: '基础', name: '无序列表', key: 'bullet', icon: '•', action: 'bullet' },
    { group: '插入', name: '图片', key: 'image', icon: '▧', action: 'image' },
    { group: '插入', name: '表格', key: 'table', icon: '▦', action: 'table' },
    { group: '插入', name: '超链接', key: 'link', icon: '↗', action: 'link' },
    { group: '插入', name: '文件', key: 'file', icon: '▤', action: 'file' },
    { group: '插入', name: '分割线', key: 'divider', icon: '―', action: 'divider' },
    { group: '插入', name: '插入模板', key: 'template', icon: '▣', action: 'template', aliases: '模板' },
    { group: 'AI 辅助', name: '智能写信', key: 'ai', icon: '✦', action: 'ai' },
  ]
  let quickState = null,
    quickItems = [],
    quickIndex = 0,
    quickComposing = false,
    quickInsertRange = null,
    recipientDetailsReturn = null,
    activeContactCard = null,
    contactComposeRecipient = null,
    contactComposeAccount = activeAccount
  function localDate(offset) {
    let d = new Date()
    d.setHours(12, 0, 0, 0)
    d.setDate(d.getDate() + offset)
    return d
  }
  function formatDate(d) {
    return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`
  }
  function quickClose() {
    closeTemplateMenus()
    quickMenu.hidden = true
    quickState = null
    quickItems = []
  }
  function quickSelection() {
    const s = window.getSelection()
    return s.rangeCount ? s.getRangeAt(0) : null
  }
  function quickDetect() {
    if (quickComposing) return
    const s = window.getSelection()
    if (!s.isCollapsed || !s.rangeCount || !quickEditor.contains(s.anchorNode)) {
      quickClose()
      return
    }
    let node = s.anchorNode,
      offset = s.anchorOffset
    if (node.nodeType === 1 && offset > 0) {
      node = node.childNodes[offset - 1]
      while (node && node.nodeType === 1 && node.lastChild) node = node.lastChild
      if (node?.nodeType === 3) offset = node.data.length
    }
    if (!node || node.nodeType !== 3 || !quickEditor.contains(node)) {
      quickClose()
      return
    }
    const before = node.data.slice(0, offset)
    const match = before.match(/(?:^|[\s\u00a0]|[：:（(，,\u4e00-\u9fff](?=@))([/@])([^\s\u00a0/@]*)$/)
    if (!match) {
      quickClose()
      return
    }
    const start = offset - match[1].length - match[2].length
    let same =
        quickState &&
        quickState.node === node &&
        quickState.start === start &&
        quickState.type === match[1],
      previous = same ? quickState : null
    quickState = {
      node,
      start,
      end: offset,
      type: match[1],
      query: match[2],
      mode: previous ? previous.mode : null,
      noMatchSeen: previous?.noMatchSeen || false,
      noMatchSuppressed: previous?.noMatchSuppressed || false,
    }
    quickIndex = 0
    if (quickState.type === '/') {
      let hasResults = quickResults().length > 0
      if (!hasResults) {
        if (
          previous?.noMatchSeen &&
          (previous.noMatchSuppressed || quickState.query.length > previous.query.length)
        )
          quickState.noMatchSuppressed = true
        quickState.noMatchSeen = true
        if (quickState.noMatchSuppressed) {
          closeTemplateMenus()
          quickMenu.hidden = true
          quickItems = []
          return
        }
      } else {
        quickState.noMatchSeen = false
        quickState.noMatchSuppressed = false
      }
    }
    quickRender()
  }
  function quickDateItems() {
    return ['今天', '明天', '后天'].map((name, i) => ({
      group: '日期',
      name,
      sub: formatDate(localDate(i)),
      icon: '◷',
      kind: 'date',
      offset: i,
    }))
  }
  function quickResults() {
    let q = quickState.query.toLowerCase()
    if (quickState.type === '/')
      return quickCommands
        .map((x) =>
          x.action === 'ai'
            ? { ...x, name: smartReplyContext ? '智能回复' : '智能写信', aliases: '智能写信 智能回复' }
            : x,
        )
        .filter((x) => !q || [x.name, x.key, x.aliases || ''].some((v) => v.toLowerCase().includes(q)))
        .map((x) => ({ ...x, kind: 'command', sub: '', shortcut: x.key }))
    let c = quickContacts
      .filter((x) => !q || `${x.name} ${x.dept} ${x.email}`.toLowerCase().includes(q))
      .map((x) => ({
        group: '最近联系人',
        name: x.name,
        sub: x.dept + ' · ' + x.email,
        icon: x.name[0],
        kind: 'contact',
        data: x,
      }))
    let m = quickMails
      .filter(
        (x) =>
          (x.account || 'lin') === composeAccount &&
          (!q || `${x.subject} ${x.sender} ${x.body}`.toLowerCase().includes(q)),
      )
      .sort((a, b) => (b.created || 0) - (a.created || 0))
      .map((x) => ({
        group: '邮件',
        name: x.subject,
        sub: x.sender + ' · ' + x.date + ' · 作为附件插入',
        icon: '✉',
        kind: 'mail',
        data: x,
      }))
    let ev = quickEvents
      .filter((x) => !q || `${x.subject} ${x.date} ${x.body}`.toLowerCase().includes(q))
      .map((x) => ({
        group: '日期',
        name: x.subject,
        sub: x.date.replace(/\s+\d{1,2}:\d{2}/, ''),
        icon: '◷',
        kind: 'eventDate',
        data: x,
      }))
    let d = quickDateItems()
      .filter((x) => !q || `${x.name} ${x.sub}`.toLowerCase().includes(q))
      .map((x) => ({ ...x, group: '日期' }))
    if (quickState.mode === 'contacts') return c
    if (quickState.mode === 'mail') return q ? m : m.slice(0, 8)
    if (quickState.mode === 'date')
      return [
        ...ev,
        ...d,
        ...(!q ? [{ group: '日期', name: '选择日期', icon: '◷', kind: 'datePicker' }] : []),
      ]
    if (!q)
      return [
        ...c.slice(0, 10),
        ...m.slice(0, 8),
        ...ev,
        ...d,
        { group: '日期', name: '选择日期', icon: '◷', kind: 'datePicker' },
      ]
    return [...c, ...m, ...ev, ...d]
  }

  function quickPosition() {
    let r = quickSelection()
    if (!r) return
    let rect = r.getBoundingClientRect()
    if (!rect.height && r.startContainer.parentElement)
      rect = r.startContainer.parentElement.getBoundingClientRect()
    let w = quickMenu.offsetWidth,
      h = quickMenu.offsetHeight
    let left = Math.max(8, Math.min(rect.left, innerWidth - w - 8))
    let top = rect.bottom + 7
    if (top + h > innerHeight - 8) top = Math.max(8, rect.top - h - 7)
    quickMenu.style.left = left + 'px'
    quickMenu.style.top = top + 'px'
  }
  const quickCommandIcons = {
    ordered: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h11M10 12h11M10 18h11M3 5l2-1v4M3 13c0-2 3-2 3 0 0 1-3 2-3 3h3"/></svg>`,
    bullet: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r=".85"/><circle cx="4" cy="12" r=".85"/><circle cx="4" cy="18" r=".85"/></svg>`,
    image: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
    table: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>`,
    link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2.1-2.1a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1 0l-2.1 2.1a5 5 0 0 0 7.1 7.1l1.1-1.1"/></svg>`,
    file: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 17h6"/></svg>`,
    divider: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16"/></svg>`,
    template: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="quickAiGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4b8fff"/><stop offset="100%" stop-color="#a564ef"/></linearGradient></defs><path stroke="url(#quickAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>`,
  }
  function quickItemIcon(item) {
    return item.kind === 'command' && quickCommandIcons[item.action]
      ? quickCommandIcons[item.action]
      : escapeHTML(item.icon)
  }
  function quickRender() {
    if (!quickState) return
    closeTemplateMenus()
    quickItems = quickResults()
    quickIndex = Math.min(quickIndex, Math.max(0, quickItems.length - 1))
    let html = ''
    if (quickState.type === '@') {
      const tabs = [
        ['all', '全部'],
        ['contacts', '最近联系人'],
        ['mail', '邮件'],
        ['date', '日期'],
      ]
      let mode = quickState.mode || 'all'
      html += `<div class="quick-tabs" role="tablist" aria-label="引用类型">${tabs.map(([key, label]) => `<button type="button" role="tab" class="quick-tab ${mode === key ? 'active' : ''}" aria-selected="${mode === key}" data-quick-tab="${key}">${label}</button>`).join('')}</div>`
    }
    let last = '',
      inGrid = false
    for (let i = 0; i < quickItems.length; i++) {
      let x = quickItems[i]
      if (x.group !== last) {
        if (inGrid) {
          html += '</div>'
          inGrid = false
        }
        html +=
          x.group === '最近联系人' && quickState.mode !== 'contacts' && !quickState.query
            ? `<div class="quick-group-header"><div class="quick-group">最近联系人</div><button type="button" class="quick-more" data-quick-tab="contacts">查看更多</button></div>`
            : `<div class="quick-group">${escapeHTML(x.group)}</div>`
        last = x.group
        if (quickState.type === '/' && x.group === '基础') {
          html += '<div class="quick-grid">'
          inGrid = true
        }
      }
      html += `<button type="button" role="option" aria-selected="${i === quickIndex}" class="quick-item ${i === quickIndex ? 'active' : ''}" data-quick-index="${i}" ${x.action === 'template' ? 'data-template-trigger aria-haspopup="menu"' : ''} title="${escapeHTML(x.name)}${x.shortcut ? ' · ' + escapeHTML(x.shortcut) : ''}"><span class="quick-icon">${quickItemIcon(x)}</span><span class="quick-main"><span class="quick-name ${x.action === 'ai' ? 'quick-ai-name' : ''}">${escapeHTML(x.name)}</span>${x.sub ? `<span class="quick-sub">${escapeHTML(x.sub)}</span>` : ''}</span>${x.shortcut ? `<span class="quick-shortcut">${escapeHTML(x.shortcut)}</span>` : ''}${x.action === 'template' ? '<span class="template-trigger-arrow">›</span>' : ''}</button>`
    }
    if (inGrid) html += '</div>'
    if (!quickItems.length) {
      let empty =
        quickState.type === '/'
          ? '未找到相关功能'
          : { contacts: '未找到相关联系人', mail: '未找到相关邮件', date: '未找到相关日期' }[
              quickState.mode
            ] || '未找到相关联系人、邮件或日期'
      html += `<div class="quick-empty">${empty}</div>`
    }
    quickMenu.innerHTML = html
    quickMenu.classList.toggle('mention-menu', quickState.type === '@')
    quickMenu.hidden = false
    quickPosition()
  }

  function quickHighlight() {
    quickMenu.querySelectorAll('.quick-item').forEach((x, i) => {
      x.classList.toggle('active', i === quickIndex)
      x.setAttribute('aria-selected', String(i === quickIndex))
    })
    quickMenu.querySelector('.quick-item.active')?.scrollIntoView({ block: 'nearest' })
  }
  function quickRemoveTrigger() {
    let r = document.createRange()
    try {
      r.setStart(quickState.node, quickState.start)
      r.setEnd(quickState.node, quickState.end)
      r.deleteContents()
      r.collapse(true)
      quickEditor.focus()
      let s = window.getSelection()
      s.removeAllRanges()
      s.addRange(r)
      quickInsertRange = r.cloneRange()
      return true
    } catch (e) {
      quickClose()
      return false
    }
  }
  function quickRestore() {
    quickEditor.focus()
    if (quickInsertRange) {
      let s = window.getSelection()
      s.removeAllRanges()
      s.addRange(quickInsertRange)
    }
  }
  function quickInsert(html) {
    quickRestore()
    document.execCommand('insertHTML', false, html)
    let r = quickSelection()
    if (r) quickInsertRange = r.cloneRange()
    updateEditorPrompt()
    saveEditorSelection()
  }
  function quickDialog(title, html, setup) {
    quickOverlay.innerHTML = `<div class="quick-dialog" role="dialog" aria-modal="true"><h3>${escapeHTML(title)}</h3>${html}</div>`
    quickOverlay.hidden = false
    setup?.()
    quickOverlay.querySelector('input,textarea,button')?.focus()
  }
  const samplePictureCache = []
  let samplePictureToken = 0
  function makeSamplePicture(spec) {
    let canvas = document.createElement('canvas')
    canvas.width = spec.width
    canvas.height = spec.height
    let g = canvas.getContext('2d'),
      pixels = g.createImageData(spec.width, spec.height),
      data = pixels.data,
      seed = spec.seed >>> 0
    for (let y = 0; y < spec.height; y++)
      for (let x = 0; x < spec.width; x++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        let grain = ((seed >>> 24) - 128) * 0.64,
          sky = y / spec.height,
          idx = (y * spec.width + x) * 4
        data[idx] = Math.max(0, Math.min(255, spec.base[0] + grain + sky * 35))
        data[idx + 1] = Math.max(0, Math.min(255, spec.base[1] + grain + sky * 28))
        data[idx + 2] = Math.max(0, Math.min(255, spec.base[2] + grain + sky * 22))
        data[idx + 3] = 255
      }
    g.putImageData(pixels, 0, 0)
    g.fillStyle = 'rgba(255,255,255,.5)'
    g.beginPath()
    g.arc(spec.width * 0.76, spec.height * 0.25, Math.max(8, spec.width * 0.055), 0, Math.PI * 2)
    g.fill()
    g.fillStyle = 'rgba(30,55,82,.30)'
    g.beginPath()
    g.moveTo(0, spec.height * 0.83)
    g.lineTo(spec.width * 0.24, spec.height * 0.48)
    g.lineTo(spec.width * 0.43, spec.height * 0.77)
    g.lineTo(spec.width * 0.62, spec.height * 0.52)
    g.lineTo(spec.width, spec.height * 0.91)
    g.lineTo(spec.width, spec.height)
    g.lineTo(0, spec.height)
    g.closePath()
    g.fill()
    return canvas.toDataURL('image/jpeg', spec.quality)
  }
  function openSamplePictureGallery() {
    let token = ++samplePictureToken
    quickDialog(
      '插入图片',
      '<p>选择一张示例图片，尺寸和文件大小各不相同。</p><div class="sample-gallery" id="sampleGallery"></div><div class="quick-dialog-actions"><button data-quick-cancel>取消</button></div>',
      () => {
        let gallery = $('#sampleGallery')
        samplePictureDefs.forEach((item, index) => {
          let button = document.createElement('button')
          button.type = 'button'
          button.className = 'sample-picture'
          button.disabled = true
          button.innerHTML =
            '<span class="sample-placeholder"></span><span class="sample-picture-name">' +
            escapeHTML(item.name) +
            '</span><span class="sample-picture-meta">正在准备图片…</span>'
          gallery.appendChild(button)
          button.onclick = () => {
            let src = samplePictureCache[index]
            if (!src) return
            quickDialogClose()
            quickInsert(
              '<img alt="' +
                escapeHTML(item.name) +
                '" style="max-width:100%;height:auto" src="' +
                src +
                '"><br>',
            )
          }
          setTimeout(() => {
            if (token !== samplePictureToken || quickOverlay.hidden || !gallery.isConnected) return
            try {
              let src =
                  samplePictureCache[index] || (samplePictureCache[index] = makeSamplePicture(item)),
                img = document.createElement('img')
              img.src = src
              img.alt = ''
              button.replaceChild(img, button.firstElementChild)
              button.querySelector('.sample-picture-meta').textContent =
                item.width + ' × ' + item.height + ' · ' + formatImageBytes(imageDataBytes(src))
              button.disabled = false
            } catch (error) {
              button.querySelector('.sample-picture-meta').textContent = '示例图片生成失败'
            }
          }, index * 15)
        })
      },
    )
  }
  function quickDialogClose() {
    quickOverlay.hidden = true
    quickOverlay.innerHTML = ''
    if (recipientDetailsReturn) {
      let input = recipientDetailsReturn
      recipientDetailsReturn = null
      input.focus()
    } else quickRestore()
  }
  quickOverlay.addEventListener('click', (e) => {
    if (e.target === quickOverlay || e.target.closest('[data-quick-cancel]')) quickDialogClose()
  })
  quickOverlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      quickDialogClose()
    }
  })
  function viewAttachedMail(e) {
    const node = e.target.closest('[data-mail-copy]')
    if (!node || (e.type === 'keydown' && !['Enter', ' '].includes(e.key))) return
    e.preventDefault()
    e.stopPropagation()
    bridge.previewMailCopy(document, bridge.readMailCopy(node))
  }
  quickEditor.addEventListener('click', viewAttachedMail)
  quickEditor.addEventListener('keydown', viewAttachedMail)
  function insertQuickReference(kind, index, label, attachment) {
    quickRestore()
    let sel = window.getSelection()
    if (!sel.rangeCount) return
    let range = sel.getRangeAt(0),
      start = range.startContainer,
      element = start.nodeType === 1 ? start : start.parentElement,
      cell = element?.closest('td,th')
    const chip = document.createElement('span')
    chip.setAttribute('contenteditable', 'false')
    if (attachment) {
      chip.className = 'mail-copy-chip'
      chip.dataset.attachment = 'eml'
      chip.dataset.mailCopy = JSON.stringify(attachment)
      chip.tabIndex = 0
      chip.setAttribute('role', 'button')
      chip.title = '查看邮件附件'
      const title = document.createElement('span')
      title.textContent = attachment.subject
      chip.append(title, '.eml')
    } else {
      chip.className = 'reference-chip'
      chip.dataset.refKind = kind
      chip.dataset.refIndex = String(index)
      chip.textContent = label
    }
    if (!cell || !quickEditor.contains(cell)) {
      quickInsert(chip.outerHTML + '&nbsp;')
      return
    }
    range.deleteContents()
    range.insertNode(chip)
    let space = document.createTextNode('\u00a0')
    chip.parentNode.insertBefore(space, chip.nextSibling)
    let caret = document.createRange()
    caret.setStartAfter(space)
    caret.collapse(true)
    sel.removeAllRanges()
    sel.addRange(caret)
    quickInsertRange = caret.cloneRange()
    updateEditorPrompt()
    saveEditorSelection()
  }
  let activeQuickBlock = null
  function makeQuickBlock(action) {
    let wrapper = document.createElement('span'),
      target = document.createElement('span')
    wrapper.dataset.quickInline = action
    if (/^h[1-6]$/.test(action)) {
      wrapper.setAttribute('role', 'heading')
      wrapper.setAttribute('aria-level', action.slice(1))
    }
    if (action === 'ordered' || action === 'bullet') {
      wrapper.setAttribute('role', 'list')
      let marker = document.createElement('span')
      marker.className = 'quick-list-marker'
      marker.setAttribute('contenteditable', 'false')
      marker.setAttribute('aria-hidden', 'true')
      marker.textContent = action === 'ordered' ? '1.' : '•'
      wrapper.appendChild(marker)
      target.setAttribute('role', 'listitem')
    }
    target.appendChild(document.createTextNode('\u200b'))
    wrapper.appendChild(target)
    return { wrapper, target }
  }
  function setEditorCaret(target) {
    let range = document.createRange()
    range.setStart(target, 0)
    range.collapse(true)
    let sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    quickInsertRange = range.cloneRange()
    saveEditorSelection()
    $('#bodyInput').focus()
  }
  function applyQuickBlock(action) {
    quickRestore()
    let editor = $('#bodyInput'),
      sel = window.getSelection()
    if (!sel.rangeCount) return
    let range = sel.getRangeAt(0).cloneRange()
    let { wrapper, target } = makeQuickBlock(action)
    editorHasChosenFormat = true
    range.insertNode(wrapper)
    activeQuickBlock = { wrapper, target }
    setEditorCaret(target)
    updateEditorPrompt()
  }
  function finishQuickBlockLine() {
    if (!activeQuickBlock) return false
    let sel = window.getSelection(),
      { wrapper, target } = activeQuickBlock
    if (!sel.rangeCount || !target.contains(sel.anchorNode) || !wrapper.parentNode) return false
    let tail = document.createRange()
    tail.selectNodeContents(target)
    tail.setStart(sel.anchorNode, sel.anchorOffset)
    let trailing = tail.extractContents(),
      lineBreak = document.createElement('br'),
      next = document.createElement('span')
    next.dataset.quickPlain = 'true'
    if (trailing.textContent.replace(/\u200b/g, '').length || trailing.querySelector?.('img,table,hr'))
      next.appendChild(trailing)
    else next.appendChild(document.createTextNode('\u200b'))
    let parent = wrapper.parentNode
    parent.insertBefore(lineBreak, wrapper.nextSibling)
    parent.insertBefore(next, lineBreak.nextSibling)
    activeQuickBlock = null
    setEditorCaret(next)
    updateEditorPrompt()
    return true
  }

  function insertQuickDateTime(date) {
    let iso = deadlineISO(date),
      label = formatDate(date)
    quickInsert(
      `<span class="reference-chip quick-date" contenteditable="false" data-quick-date="${iso}" title="点击修改日期">${escapeHTML(label)}</span>&nbsp;`,
    )
  }
  function quickEventDate(value) {
    let text = String(value || ''),
      base = localDate(0),
      time = (text.match(/\b(\d{1,2}:\d{2})\b/) || [])[1] || '',
      offset = 0
    if (text.includes('明天')) offset = 1
    else if (text.includes('后天')) offset = 2
    else {
      let day = text.match(/(?:本周|下周|周|星期)([一二三四五六日天])/)
      if (day) {
        let target = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 7, 天: 7 }[day[1]],
          today = base.getDay() || 7
        offset = target - today + (text.includes('下周') ? 7 : 0)
        if (offset < 0 && !text.includes('本周')) offset += 7
      } else if (!text.includes('今天')) return null
    }
    base.setDate(base.getDate() + offset)
    return { date: base, time }
  }
  function openQuickDatePicker(chip = null) {
    quickDialog(
      chip ? '修改日期' : '选择日期',
      '<div class="quick-date-form"><label for="quickDateInput">日期</label><input type="date" id="quickDateInput"></div><div class="quick-dialog-actions"><button data-quick-cancel>取消</button><button class="quick-primary" id="quickDateConfirm">确定</button></div>',
      () => {
        if (chip) $('#quickDateInput').value = chip.dataset.quickDate || ''
        $('#quickDateConfirm').onclick = () => {
          let value = $('#quickDateInput').value
          if (!value) {
            toast('请选择日期')
            return
          }
          let [y, m, d] = value.split('-').map(Number),
            date = new Date(y, m - 1, d)
          if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
            toast('请选择有效日期')
            return
          }
          quickDialogClose()
          if (chip && quickEditor.contains(chip)) {
            commitComposeHistory()
            chip.dataset.quickDate = deadlineISO(date)
            chip.textContent = formatDate(date)
            let selection = window.getSelection(),
              range = document.createRange()
            range.setStartAfter(chip)
            range.collapse(true)
            quickEditor.focus()
            selection.removeAllRanges()
            selection.addRange(range)
            quickInsertRange = range.cloneRange()
            saveEditorSelection()
            commitComposeHistory()
            updateEditorPrompt()
          } else insertQuickDateTime(date)
        }
      },
    )
  }
  function quickChoose(item) {
    if (!item) return
    if (item.kind === 'command' && item.action === 'template') {
      if (templateMenu.hidden) {
        templateIndex = -1
        openTemplateMenu()
      }
      return
    }
    if (item.kind === 'mailEntry' || item.kind === 'dateEntry') {
      quickState.mode = item.kind === 'mailEntry' ? 'mail' : 'date'
      quickState.query = ''
      quickIndex = 0
      quickRender()
      return
    }
    if (!quickRemoveTrigger()) return
    quickClose()
    if (item.kind === 'contact') {
      insertQuickReference('contact', quickContacts.indexOf(item.data), '@' + item.data.name)
      addMentionRecipient(item.data)
      return
    }
    if (item.kind === 'mail') {
      const m = item.data
      const copy = {
        subject: m.subject || '无主题',
        sender: m.sender || '未知发件人',
        email: m.email || '',
        date: m.date || '',
        body: m.body || '（无正文）',
      }
      insertQuickReference('mail', null, null, copy)
      bridge.refreshAssets()
      return
    }
    if (item.kind === 'event') {
      insertQuickReference('event', quickEvents.indexOf(item.data), '◷ ' + item.data.subject)
      return
    }
    if (item.kind === 'date') {
      insertQuickDateTime(localDate(item.offset))
      return
    }
    if (item.kind === 'eventDate') {
      let d = quickEventDate(item.data.date)
      if (!d) {
        toast('无法识别该日程的日期')
        return
      }
      insertQuickDateTime(d.date)
      return
    }
    if (item.kind === 'datePicker') {
      openQuickDatePicker()
      return
    }
    let action = item.action
    if (/^h[1-6]$/.test(action) || action === 'p' || action === 'ordered' || action === 'bullet') {
      applyQuickBlock(action)
      return
    }
    if (action === 'table') {
      quickInsert(
        '<table><tbody><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table><p><br></p>',
      )
      return
    }
    if (action === 'divider') {
      quickRestore()
      document.execCommand('insertHorizontalRule')
      updateEditorPrompt()
      return
    }
    if (action === 'link') {
      quickDialog(
        '插入超链接',
        '<input id="quickLinkText" placeholder="显示文字"><input id="quickLinkUrl" type="url" placeholder="链接地址，例如 https://example.com"><div class="quick-dialog-actions"><button data-quick-cancel>取消</button><button class="quick-primary" id="quickLinkConfirm">插入链接</button></div>',
        () => {
          $('#quickLinkConfirm').onclick = () => {
            let text = $('#quickLinkText').value.trim(),
              url = $('#quickLinkUrl').value.trim()
            if (!/^https?:\/\//i.test(url)) {
              toast('请输入以 http:// 或 https:// 开头的链接')
              return
            }
            quickDialogClose()
            quickInsert(
              `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(text || url)}</a>&nbsp;`,
            )
          }
        },
      )
      return
    }
    if (action === 'ai') {
      openSmartWrite(true)
      return
    }
    if (action === 'image') {
      openSamplePictureGallery()
      return
    }
    if (action === 'file') {
      quickDialog(
        '插入文件',
        '<p>选择一个示例文件插入正文。</p><button class="quick-choice" id="quickSampleFile">📄 项目计划.pdf</button><div class="quick-dialog-actions"><button data-quick-cancel>取消</button></div>',
        () => {
          $('#quickSampleFile').onclick = () => {
            quickDialogClose()
            quickInsert('<span class="demo-file" contenteditable="false">📄 项目计划.pdf</span>&nbsp;')
          }
        },
      )
      return
    }
  }
  quickMenu.addEventListener('mousedown', (e) => e.preventDefault())
  quickMenu.addEventListener('click', (e) => {
    let tab = e.target.closest('[data-quick-tab]')
    if (tab) {
      quickState.mode = tab.dataset.quickTab
      quickIndex = 0
      quickRender()
      return
    }
    let b = e.target.closest('[data-quick-index]')
    if (b) quickChoose(quickItems[Number(b.dataset.quickIndex)])
  })
  quickEditor.addEventListener('compositionstart', () => {
    quickComposing = true
  })
  quickEditor.addEventListener('compositionend', () => {
    quickComposing = false
    requestAnimationFrame(quickDetect)
  })
  quickEditor.addEventListener('input', () => {
    if (!quickComposing) quickDetect()
  })
  function removePreviousEditorAtomic() {
    let editor = $('#bodyInput'),
      selection = window.getSelection()
    if (!selection.rangeCount || !selection.isCollapsed || !editor.contains(selection.anchorNode))
      return false
    let range = selection.getRangeAt(0),
      node = range.startContainer,
      offset = range.startOffset,
      element = node.nodeType === 1 ? node : node.parentElement,
      block = element?.closest?.('[data-quick-inline]')
    if (
      block &&
      editor.contains(block) &&
      !block.textContent.replace(/[\u200b\u00a0\s•]/g, '').replace(/^1\.$/, '') &&
      !block.querySelector('img,table,hr')
    ) {
      let parent = block.parentNode,
        at = Array.prototype.indexOf.call(parent.childNodes, block)
      commitComposeHistory()
      block.remove()
      let caret = document.createRange()
      caret.setStart(parent, Math.min(at, parent.childNodes.length))
      caret.collapse(true)
      selection.removeAllRanges()
      selection.addRange(caret)
      activeQuickBlock = null
      editorHasChosenFormat = false
      saveEditorSelection()
      updateEditorPrompt()
      scheduleComposeHistory()
      return true
    }
    if (node.nodeType === 3 && offset > 0 && node.data.slice(0, offset).replace(/\u200b/g, ''))
      return false
    let candidate = node.nodeType === 1 && offset > 0 ? node.childNodes[offset - 1] : null,
      current = node
    while (!candidate && current && current !== editor) {
      if (current.previousSibling) candidate = current.previousSibling
      else {
        if (current.nodeType === 1 && current.matches?.('td,th')) return false
        current = current.parentNode
      }
    }
    if (!candidate) return false
    let atomic =
      candidate.nodeType === 1 &&
      (candidate.matches('img,table,hr,[contenteditable="false"]') ||
        (candidate.tagName === 'A' &&
          candidate.children.length === 1 &&
          candidate.firstElementChild?.tagName === 'IMG'))
    if (!atomic) return false
    commitComposeHistory()
    let caret = document.createRange()
    caret.setStartBefore(candidate)
    caret.collapse(true)
    candidate.remove()
    selection.removeAllRanges()
    selection.addRange(caret)
    clearImageSelection()
    clearTableSelection()
    saveEditorSelection()
    updateEditorPrompt()
    scheduleComposeHistory()
    return true
  }
  quickEditor.addEventListener('keydown', (e) => {
    if (
      e.key !== 'Backspace' ||
      e.isComposing ||
      quickComposing ||
      e.keyCode === 229 ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return
    if (removePreviousEditorAtomic()) {
      e.preventDefault()
      e.stopPropagation()
    }
  })
  quickEditor.addEventListener('keydown', (e) => {
    if (
      selectedImage &&
      e.key !== 'Backspace' &&
      (e.key.startsWith('Arrow') || (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1))
    )
      clearImageSelection()
  })
  document.addEventListener('keydown', (e) => {
    if (
      e.key !== 'Backspace' ||
      e.isComposing ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      !selectedImage ||
      !$('#modal').classList.contains('open')
    )
      return
    if (e.target !== quickEditor && !imageToolbar.contains(e.target)) return
    e.preventDefault()
    commitComposeHistory()
    $('#imageDelete').click()
    quickEditor.focus()
    scheduleComposeHistory()
  })
  quickEditor.addEventListener('keydown', (e) => {
    if (e.isComposing || quickComposing || e.keyCode === 229 || e.key !== 'Enter' || !quickMenu.hidden)
      return
    if (finishQuickBlockLine()) {
      e.preventDefault()
      e.stopPropagation()
    }
  })
  quickEditor.addEventListener('keydown', (e) => {
    if (e.isComposing || quickComposing || e.keyCode === 229) return
    if (quickMenu.hidden) return
    if (!templateMenu.hidden) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        templateIndex =
          templateIndex < 0
            ? e.key === 'ArrowDown'
              ? 0
              : mailTemplates.length - 1
            : (templateIndex + (e.key === 'ArrowDown' ? 1 : -1) + mailTemplates.length) %
              mailTemplates.length
        showTemplatePreview(templateIndex)
        templateMenu
          .querySelector('[data-template-index=\"' + templateIndex + '\"]')
          ?.scrollIntoView({ block: 'nearest' })
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        e.stopPropagation()
        if (templateIndex >= 0) selectTemplate(templateIndex)
        return
      }
      if (e.key === 'Escape' || e.key === 'ArrowLeft') {
        e.preventDefault()
        e.stopPropagation()
        closeTemplateMenus()
        return
      }
    }
    if (e.key === 'ArrowRight' && quickItems[quickIndex]?.action === 'template') {
      e.preventDefault()
      openTemplateMenu()
      return
    }
    if (e.key === 'Tab' && quickState?.type === '@') {
      e.preventDefault()
      const tabs = ['all', 'contacts', 'mail', 'date']
      let current = tabs.indexOf(quickState.mode || 'all')
      quickState.mode = tabs[(current + (e.shiftKey ? -1 : 1) + tabs.length) % tabs.length]
      quickIndex = 0
      quickRender()
      return
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (quickItems.length) {
        quickIndex =
          (quickIndex + (e.key === 'ArrowDown' ? 1 : -1) + quickItems.length) % quickItems.length
        quickHighlight()
      }
    } else if (e.key === 'Enter' && quickItems.length) {
      e.preventDefault()
      e.stopPropagation()
      quickChoose(quickItems[quickIndex])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      quickClose()
    } else if (e.key === ' ') {
      quickClose()
    }
  })
  document.addEventListener('mousedown', (e) => {
    if (
      !quickMenu.hidden &&
      !quickMenu.contains(e.target) &&
      !templateMenu.contains(e.target) &&
      !templatePreview.contains(e.target)
    )
      quickClose()
  })
  quickEditor.addEventListener('click', (e) => {
    let dateChip = e.target.closest('.quick-date[data-quick-date]')
    if (dateChip && quickEditor.contains(dateChip)) {
      e.preventDefault()
      openQuickDatePicker(dateChip)
      return
    }
    let chip = e.target.closest('[data-ref-kind]')
    if (!chip) return
    let index = Number(chip.dataset.refIndex)
    if (chip.dataset.refKind === 'contact') {
      let c = quickContacts[index]
      activeContactCard = c
      quickDialog(
        '联系人',
        `<p><strong>${escapeHTML(c.name)}</strong> · ${escapeHTML(c.dept)}<br>${escapeHTML(c.email)}</p><p>正文中提及的联系人会自动加入收件人。</p>${contactActionsHTML()}<div class="quick-dialog-actions"><button data-quick-cancel>关闭</button></div>`,
      )
    } else if (chip.dataset.refKind === 'event') {
      let ev = quickEvents[index]
      quickDialog(
        '日程预览',
        `<p><strong>${escapeHTML(ev.subject)}</strong><br>时间：${escapeHTML(ev.date)}</p><div class="quick-result">${escapeHTML(ev.body)}</div><div class="quick-dialog-actions"><button data-quick-cancel>关闭</button></div>`,
      )
    } else {
      let m = quickMails[index]
      quickDialog(
        '邮件预览',
        `<p><strong>${escapeHTML(m.subject)}</strong><br>发件人：${escapeHTML(m.sender)}　·　${escapeHTML(m.date)}</p><div class="quick-result">${escapeHTML(m.body)}</div><div class="quick-dialog-actions"><button data-quick-cancel>关闭</button></div>`,
      )
    }
  })

  const recipientMenu = document.createElement('div')
  recipientMenu.className = 'recipient-suggestions'
  recipientMenu.id = 'writer-contact-options'
  recipientMenu.setAttribute('role', 'listbox')
  recipientMenu.hidden = true
  document.body.appendChild(recipientMenu)
  let recipientInput = null,
    recipientMatches = [],
    recipientIndex = 0,
    suppressRecipientFocusPopup = false
  function hideRecipientMenu() {
    recipientInput?.setAttribute('aria-expanded', 'false')
    recipientMenu.hidden = true
    recipientInput = null
  }
  const hiddenRecent = new Set(),
    measureContact = document.createElement('canvas').getContext('2d')
  function mailCursor(input) {
    const r = input.getBoundingClientRect(),
      style = getComputedStyle(input)
    measureContact.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily
    const x = Math.min(
      r.width - 2,
      Math.max(
        0,
        input.clientLeft +
          parseFloat(style.paddingLeft) +
          measureContact.measureText(input.value.slice(0, input.selectionStart)).width -
          input.scrollLeft,
      ),
    )
    input.style.setProperty('--cursor-x', x + 'px')
    input.classList.toggle(
      'draw-caret',
      input.selectionStart === input.selectionEnd &&
        !input.matches(':placeholder-shown') &&
        !input.dataset.composing,
    )
    return { x: r.left + x, y: r.top + r.height / 2 }
  }
  for (const el of document.querySelectorAll('#composeFields input:is(#to,#cc,#bcc,#subjectInput)')) {
    const update = () => {
      if (document.activeElement !== el) return
      const pos = mailCursor(el)
      if (recipientInput === el && !recipientMenu.hidden)
        recipientMenu.style.left = Math.max(8, Math.min(pos.x, innerWidth - 328)) + 'px'
    }
    for (const event of ['focus', 'click', 'input', 'selectionchange', 'keyup', 'scroll'])
      el.addEventListener(event, update)
    el.addEventListener('compositionstart', () => {
      el.dataset.composing = '1'
      update()
    })
    el.addEventListener('compositionend', () => {
      delete el.dataset.composing
      update()
    })
  }
  function renderRecipientMenu(input) {
    recipientInput = input
    const query = input.value.split(/[;；]/).pop().trim().toLowerCase()
    const staffId = (c) => String(10000001 + quickContacts.indexOf(c))
    recipientMatches = quickContacts.filter((c, i) =>
      query
        ? [c.name, c.dept, c.email, staffId(c)].join(' ').toLowerCase().includes(query)
        : i < 10 && !hiddenRecent.has(c.email),
    )
    recipientIndex = Math.min(recipientIndex, Math.max(0, recipientMatches.length - 1))
    const book = document.querySelector('.open-book[data-book="' + input.id + '"]')
    const avatar = (c) => {
      const face = [0, 1, 4, 7].indexOf(quickContacts.indexOf(c))
      const name = c.name.trim(),
        letters = Array.from(name)
      const initial = /\p{Script=Han}/u.test(name) ? letters.at(-1) : letters[0]?.toUpperCase()
      return `<span class="tui-component tui-avatar" data-component="avatar" data-renderer-key="avatar" data-logical-component="Avatar/40/Fallback" data-variant="size-40" data-state="default" data-framework="html" data-size="40" aria-hidden="true" data-typography-role="body-s">${face >= 0 ? '<img alt="" src="' + contactPortraits[face] + '">' : escapeHTML(initial || '?')}</span>`
    }
    const rows = recipientMatches
      .map(
        (c, i) =>
          `<div class="recent-row"><button type="button" class="recipient-option ${i === recipientIndex ? 'active' : ''}" data-recipient-index="${i}">${avatar(c)}<span class="recipient-detail"><span class="recipient-name">${escapeHTML(c.name)} ${staffId(c)}</span><span class="recipient-email">${escapeHTML(c.dept)}</span><span class="recipient-email">${escapeHTML(c.email)}</span></span></button>${query ? '' : `<button class="remove-recent" type="button" aria-label="从最近联系人移除${escapeHTML(c.name)}" data-remove-recent="${i}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>`}</div>`,
      )
      .join('')
    recipientMenu.innerHTML =
      (query ? '' : '<div class="recent-title">最近联系人</div>') +
      '<div class="recipient-scroll">' +
      (rows ||
        '<div class="recipient-empty">' + (query ? '未搜索到相关联系人' : '暂无最近联系人') + '</div>') +
      '</div><div class="float-thumb"></div><button type="button" class="book-footer">' +
      book.querySelector('svg').outerHTML +
      '从通讯录选择</button>'
    recipientMenu.querySelector('.book-footer').onclick = () => book.click()
    const container = input.closest('.recipient-editor')
    if (container) container.scrollTop = container.scrollHeight
    const { x, y } = mailCursor(input),
      n = recipientMatches.length
    const desired = Math.min(580, 53 + (query ? 0 : 40) + (n ? n * 74 - 2 : 48))
    const above = innerHeight - y - 22 < Math.min(180, desired) && y > innerHeight / 2
    const h = Math.min(desired, (above ? y : innerHeight - y) - 22)
    Object.assign(recipientMenu.style, {
      left: Math.max(8, Math.min(x, innerWidth - 328)) + 'px',
      top: (above ? y - h - 14 : y + 14) + 'px',
      height: h + 'px',
    })
    input.setAttribute('aria-expanded', 'true')
    recipientMenu.hidden = false
    const list = recipientMenu.querySelector('.recipient-scroll'),
      thumb = recipientMenu.querySelector('.float-thumb')
    const max = list.scrollHeight - list.clientHeight,
      size = Math.max(24, list.clientHeight ** 2 / list.scrollHeight),
      travel = list.clientHeight - size
    thumb.hidden = max <= 0
    if (max > 0) {
      const sync = () => {
        thumb.style.height = size + 'px'
        thumb.style.top = list.offsetTop + (travel * list.scrollTop) / max + 'px'
      }
      list.onscroll = sync
      thumb.onpointerdown = (e) => {
        const start = e.clientY,
          offset = list.scrollTop
        thumb.setPointerCapture(e.pointerId)
        thumb.classList.add('dragging')
        thumb.onpointermove = (ev) => (list.scrollTop = offset + ((ev.clientY - start) * max) / travel)
        thumb.onlostpointercapture = () => {
          thumb.onpointermove = null
          thumb.classList.remove('dragging')
        }
      }
      list.scrollTop = Math.max(0, recipientIndex * 74 + 72 - list.clientHeight)
      sync()
    }
    recipientMenu.querySelectorAll('[data-remove-recent]').forEach(
      (btn) =>
        (btn.onclick = (e) => {
          e.stopPropagation()
          const old = list.scrollTop
          hiddenRecent.add(recipientMatches[Number(btn.dataset.removeRecent)].email)
          renderRecipientMenu(input)
          recipientMenu.querySelector('.recipient-scroll').scrollTop = old
        }),
    )
  }
  const recipientState = { to: [], cc: [], bcc: [] }
  function refreshRecipientAlert(checked = false) {
    const host = $('#recipientAlert')
    const contacts = ['to', 'cc', 'bcc'].flatMap((k) => recipientState[k].map(tagPerson))
    const bad = [...new Set(contacts.filter((c) => c.kind === 'bad').map((c) => c.name || c.email))]
    const key = JSON.stringify(bad)
    if (!checked && bad.length && host.dataset.errors === key) return
    host.dataset.errors = key
    if (!bad.length && (!checked || !contacts.length)) {
      host.hidden = true
      host.replaceChildren()
      return
    }
    const labels = bad.slice(0, 3).map((v) => v.replace(/^([^<>]+)<[^<>]*>$/, '$1').trim() || v)
    const message = bad.length
      ? '发现有' +
        labels.join('、') +
        (bad.length > 3 ? '等' + bad.length + '人' : '') +
        '的邮箱地址错误或无效，发送时将跳过这些地址'
      : '已检查 ' + contacts.length + ' 个邮箱地址，未发现格式错误'
    host.replaceChildren(bridge.recipientAlert(document, bad.length ? 'danger' : 'success', message))
    host.querySelector('[data-slot="close"]').onclick = () => {
      host.hidden = true
    }
    host.hidden = false
  }
  function checkAllAddresses() {
    for (const k of ['to', 'cc', 'bcc']) commitAddresses($('#' + k))
    hideRecipientMenu()
    refreshRecipientAlert(true)
  }
  function isDeliverable(entry) {
    const person = tagPerson(entry)
    return person.kind !== 'bad' && !!person.email
  }
  function hasValidRecipient() {
    return ['to', 'cc', 'bcc'].some(
      (k) =>
        recipientState[k].some(isDeliverable) ||
        $('#' + k)
          .value.split(/[;；,，\n]/)
          .some((v) => v.trim() && isDeliverable(classifyAddress(v))),
    )
  }
  function deliveryValue(k, display = false) {
    return recipientState[k]
      .filter(isDeliverable)
      .map(tagPerson)
      .map((c) =>
        display ? c.name : c.name && c.name !== c.email ? c.name + ' <' + c.email + '>' : c.email,
      )
      .join('; ')
  }
  function updateSendMailState() {
    refreshRecipientAlert()
    $('#checkRecipients').disabled = !['to', 'cc', 'bcc'].some((k) => getRecipientValue(k))
    $('#sendMail').disabled = !hasValidRecipient()
  }

  function classifyAddress(raw) {
    const text = raw.trim(),
      match = text.match(/^([^<>]*)<([^<>]+)>$/)
    const addr = (match ? match[2] : text).trim(),
      key = addr.toLowerCase()
    const person = quickContacts.find(
      (c, i) =>
        c.email.toLowerCase() === key ||
        (!match && (c.name.toLowerCase() === key || String(10000001 + i) === key)),
    )
    if (person) return person
    const valid =
      addr.length <= 254 &&
      addr.split('@')[0].length <= 64 &&
      /^[a-z0-9!#$%&'*+/=?^_\x60{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_\x60{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(
        addr,
      )
    return valid
      ? { name: match?.[1].trim() || addr, email: addr, kind: 'outside' }
      : { name: text, email: '', kind: 'bad' }
  }
  function tagPerson(c) {
    if (c.kind) return c
    const person = classifyAddress(c.email || c.name)
    return person.kind === 'outside' && c.name ? { ...person, name: c.name } : person
  }
  const addressPopup = document.createElement('div')
  addressPopup.hidden = true
  document.body.append(addressPopup)
  addressPopup.addEventListener('mousedown', (e) => e.preventDefault())
  let selectedTag = null,
    tipTimer
  function closeAddressPopup(keepSelection = false) {
    clearTimeout(tipTimer)
    addressPopup.hidden = true
    if (keepSelection === true) return
    selectedTag?.classList.remove('selected')
    selectedTag = null
  }
  function showAddress(tag, detail) {
    const btn = tag.querySelector('[data-chip-details]'),
      c = tagPerson(recipientState[btn.dataset.chipDetails][+btn.dataset.chipIndex])
    closeAddressPopup(!detail && selectedTag === tag && c.kind === 'bad')
    const bad = c.kind === 'bad',
      secondary = c.kind === 'outside' ? '外部联系人' : c.dept
    if (detail) {
      selectedTag = tag
      tag.classList.add('selected')
      if (bad) return
      activeContactCard = c
    }
    addressPopup.className = 'address-popup ' + (detail ? 'card' : 'tip')
    addressPopup.setAttribute('role', detail ? 'dialog' : 'tooltip')
    addressPopup.innerHTML =
      (detail ? '<div class="address-heading">' + escapeHTML(c.name) + '</div>' : '') +
      (bad
        ? '格式错误或邮箱地址不存在'
        : !detail
          ? '<div>' +
            escapeHTML(c.kind === 'outside' ? c.email : c.name) +
            '</div>' +
            (secondary ? '<div class="tip-sub">' + escapeHTML(secondary) + '</div>' : '')
          : escapeHTML(c.email) + '<div class="secondary">' + escapeHTML(secondary || '') + '</div>') +
      (detail && !bad ? contactActionsHTML() : '')
    addressPopup.hidden = false
    const r = tag.getBoundingClientRect(),
      h = addressPopup.offsetHeight
    addressPopup.style.left =
      Math.max(8, Math.min(r.left, innerWidth - addressPopup.offsetWidth - 8)) + 'px'
    addressPopup.style.top =
      Math.max(8, r.bottom + 6 + h < innerHeight ? r.bottom + 6 : r.top - h - 6) + 'px'
  }
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!addressPopup.contains(e.target) && !selectedTag?.contains(e.target)) closeAddressPopup()
    },
    true,
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && (!addressPopup.hidden || selectedTag)) {
        closeAddressPopup()
        e.stopPropagation()
      }
    },
    true,
  )
  addressPopup.addEventListener('click', (e) => {
    if (e.target.closest('[data-contact-action="mail"]')) closeAddressPopup()
  })
  window.addEventListener('resize', closeAddressPopup)
  $('#composeFields').addEventListener('keydown', (e) => {
    if (e.target.matches('[data-chip-details]') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      e.stopPropagation()
      e.target.click()
    }
  })
  function renderRecipientChips(id) {
    closeAddressPopup()
    const group = $('#' + id + 'Chips')
    const svg = (path) => '<svg aria-hidden="true" viewBox="0 0 16 16">' + path + '</svg>'
    const globe = svg(
      '<circle cx="8" cy="8" r="6.5"/><ellipse cx="8" cy="8" rx="3" ry="6.5"/><path d="M1.5 8h13"/>',
    )
    const warn = svg('<circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4M8 11.3v.1"/>')
    const chips = recipientState[id].map((entry, index) => {
      const person = tagPerson(entry)
      const symbol = person.kind === 'outside' ? globe : person.kind === 'bad' ? warn : ''
      return bridge.recipientChip(document, person, id, index, symbol)
    })
    group.replaceChildren(...chips)
    const editor = group.closest('.recipient-editor')
    if (editor) editor.scrollTop = editor.scrollHeight
    group.querySelectorAll('.tui-chip').forEach((tag) => {
      const canTip = () => !selectedTag || (tag.dataset.kind === 'bad' && tag === selectedTag)
      tag.onmouseenter = () => {
        if (canTip())
          tipTimer = setTimeout(() => {
            if (tag.isConnected && tag.matches(':hover') && canTip()) showAddress(tag, false)
          }, 350)
      }
      tag.onmouseleave = () => {
        if (canTip()) closeAddressPopup(tag === selectedTag)
      }
    })
    updateSendMailState()
  }
  function commitAddresses(input) {
    if (!input.value.trim()) return
    const values = recipientState[input.id]
    for (const chunk of input.value.split(/[;；,，\n]/)) {
      if (!chunk.trim()) continue
      const c = classifyAddress(chunk)
      if (!values.some((v) => (v.email || v.name).toLowerCase() === (c.email || c.name).toLowerCase()))
        values.push(c)
    }
    input.value = ''
    renderRecipientChips(input.id)
    hideRecipientMenu()
  }
  for (const box of document.querySelectorAll('#composeFields .recipient-editor')) {
    box.addEventListener('scroll', () => {
      if (!selectedTag || box.contains(selectedTag)) closeAddressPopup()
      if (
        recipientInput &&
        box.contains(recipientInput) &&
        box.scrollTop + box.clientHeight < box.scrollHeight - 1
      )
        hideRecipientMenu()
    })
    box.addEventListener('click', (e) => {
      if (e.target === box) {
        const input = box.querySelector('input')
        input.focus()
        input.click()
      }
    })
  }
  function resetRecipients() {
    for (const id of ['to', 'cc', 'bcc']) {
      recipientState[id] = []
      $('#' + id).value = ''
      renderRecipientChips(id)
    }
    hideRecipientMenu()
  }
  function getRecipientValue(id, display = false) {
    let tokens = recipientState[id].map((c) =>
      display ? c.name : c.email ? `${c.name} <${c.email}>` : c.name,
    )
    let raw = $('#' + id)
      .value.trim()
      .replace(/[;；]+$/, '')
      .trim()
    if (raw) tokens.push(raw)
    return tokens.join('; ')
  }
  function chooseRecipient(i) {
    let c = recipientMatches[i],
      input = recipientInput
    if (!c || !input) return
    let id = input.id
    if (!recipientState[id].some((x) => x.email === c.email)) recipientState[id].push(c)
    input.value = ''
    renderRecipientChips(id)
    hideRecipientMenu()
    input.focus()
  }
  for (const id of ['to', 'cc', 'bcc']) {
    $('#' + id + 'Chips').addEventListener('click', (e) => {
      let remove = e.target.closest('[data-chip-remove]')
      if (remove) {
        let c = recipientState[id][Number(remove.dataset.chipIndex)]
        if (
          id === 'to' &&
          c &&
          mentionedContacts().some((x) => x.email?.toLowerCase() === c.email?.toLowerCase())
        ) {
          toast('请先删除正文中对该联系人的提及')
          return
        }
        recipientState[id].splice(Number(remove.dataset.chipIndex), 1)
        renderRecipientChips(id)
        return
      }
      const tag = e.target.closest('.tui-chip')
      if (tag) {
        hideRecipientMenu()
        if (tag === selectedTag) closeAddressPopup()
        else showAddress(tag, true)
      }
    })
  }

  for (const id of ['to', 'cc', 'bcc']) {
    const input = $('#' + id)
    let navigated = false
    input.addEventListener('input', (e) => {
      closeAddressPopup()
      navigated = false
      recipientIndex = 0
      if (!e.isComposing && !input.dataset.composing && /[;；,，]/.test(input.value)) {
        commitAddresses(input)
        return
      }
      updateSendMailState()
      renderRecipientMenu(input)
    })
    input.addEventListener('focus', () => {
      closeAddressPopup()
      if (!suppressRecipientFocusPopup && input.value.trim()) renderRecipientMenu(input)
    })
    input.addEventListener('click', () => {
      recipientIndex = 0
      navigated = false
      renderRecipientMenu(input)
    })
    input.addEventListener('blur', (e) => {
      if (input.value.trim()) {
        if (e.relatedTarget?.closest('#' + id + 'Chips')) {
          const group = $('#' + id + 'Chips')
          group.addEventListener(
            'focusout',
            (ev) => {
              if (!group.contains(ev.relatedTarget) && ev.relatedTarget !== input && input.value.trim())
                commitAddresses(input)
            },
            { once: true },
          )
        } else commitAddresses(input)
      }
      if (recipientInput === input) hideRecipientMenu()
    })
    input.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229) return
      const open = !recipientMenu.hidden && recipientInput === input
      if (e.key === 'Enter' && (open || input.value.trim())) {
        e.preventDefault()
        e.stopPropagation()
        if (open && recipientMatches.length && (navigated || !input.value.trim()))
          chooseRecipient(recipientIndex)
        else commitAddresses(input)
      } else if (open && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault()
        navigated = true
        if (recipientMatches.length) {
          recipientIndex =
            (recipientIndex + (e.key === 'ArrowDown' ? 1 : -1) + recipientMatches.length) %
            recipientMatches.length
          renderRecipientMenu(input)
        }
      } else if (open && e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        hideRecipientMenu()
      }
    })
  }
  recipientMenu.addEventListener('mousedown', (e) => e.preventDefault())
  recipientMenu.addEventListener('click', (e) => {
    let item = e.target.closest('[data-recipient-index]')
    if (item) chooseRecipient(Number(item.dataset.recipientIndex))
  })
  document.addEventListener('mousedown', (e) => {
    if (!recipientMenu.hidden && !recipientMenu.contains(e.target) && e.target !== recipientInput)
      hideRecipientMenu()
  })

  window.addEventListener('resize', () => {
    if (!quickMenu.hidden) quickPosition()
    if (!templateMenu.hidden) positionTemplatePanels()
    if (recipientInput) renderRecipientMenu(recipientInput)
  })
  document.querySelector('.editor-area').addEventListener('scroll', () => {
    if (!quickMenu.hidden) quickPosition()
  })

  // 插入模板：二级菜单与悬停预览
  const templateMenu = document.createElement('div'),
    templatePreview = document.createElement('div')
  templateMenu.className = 'template-submenu'
  templateMenu.hidden = true
  templateMenu.setAttribute('role', 'menu')
  templatePreview.className = 'template-preview'
  templatePreview.hidden = true
  document.body.appendChild(templateMenu)
  document.body.appendChild(templatePreview)
  function templateBanner(title, subtitle) {
    let pic = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="150" viewBox="0 0 600 150"><rect width="600" height="150" rx="12" fill="#edf3ff"/><circle cx="500" cy="35" r="62" fill="#d8e5ff"/><circle cx="550" cy="120" r="52" fill="#c8d9fc"/><path d="M390 130 470 55l48 43 35-32 47 45v39H390z" fill="#a9c3f9"/><text x="32" y="63" fill="#3059a7" font-family="Arial, sans-serif" font-size="24" font-weight="bold">${title}</text><text x="32" y="94" fill="#7187ae" font-family="Arial, sans-serif" font-size="14">${subtitle}</text></svg>`
    return `<p><img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(pic)}" alt="${title} 示例图片" style="width:100%;max-width:600px;height:auto;border-radius:8px"></p>`
  }
  const tplTable = (headers, rows) =>
    `<table style="border-collapse:collapse;width:100%;max-width:660px;font-size:14px"><thead><tr>${headers.map((h) => `<th style="border:1px solid #dbe3ef;background:#f2f6fc;padding:8px;text-align:left">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c) => `<td style="border:1px solid #dbe3ef;padding:8px">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  const mailTemplates = [
    {
      name: '会议纪要',
      group: '工作模板',
      desc: '会议要点、决议与待办',
      html: `<h2>会议纪要</h2><p><strong>会议主题：</strong>【填写主题】<br><strong>会议时间：</strong>【填写时间】<br><strong>参会人员：</strong>【填写人员】</p><h3>一、讨论要点</h3><p>1. 【填写讨论内容】<br>2. 【填写讨论内容】</p><h3>二、决议与待办</h3>${tplTable(
        ['待办事项', '负责人', '截止时间'],
        [
          ['【事项一】', '【姓名】', '【日期】'],
          ['【事项二】', '【姓名】', '【日期】'],
        ],
      )}<p>以上内容请查收，如有补充欢迎回复。</p>`,
    },
    {
      name: '工作周报',
      group: '工作模板',
      desc: '本周进展与下周计划',
      html: `<h2>工作周报</h2><p><strong>汇报人：</strong>【姓名】　<strong>周期：</strong>【日期范围】</p><h3>一、本周工作进展</h3>${tplTable(
        ['工作事项', '完成情况', '备注'],
        [
          ['【项目一】', '【已完成 / 进行中】', '【说明】'],
          ['【项目二】', '【已完成 / 进行中】', '【说明】'],
        ],
      )}<h3>二、下周计划</h3><p>1. 【计划事项】<br>2. 【计划事项】</p><h3>三、需要支持</h3><p>【填写需要协调的事项】</p>`,
    },
    {
      name: '工作月报',
      group: '工作模板',
      desc: '月度成果、数据与下月重点',
      html: `${templateBanner('MONTHLY REPORT', 'Summary and next steps')}<h2>月度工作汇报</h2><p><strong>汇报人：</strong>【姓名】　<strong>月份：</strong>【月份】</p><h3>一、本月重点成果</h3>${tplTable(
        ['重点工作', '目标', '完成情况'],
        [
          ['【项目一】', '【目标】', '【进展】'],
          ['【项目二】', '【目标】', '【进展】'],
        ],
      )}<h3>二、问题与改进</h3><p>【问题及改进措施】</p><h3>三、下月工作计划</h3><p>【重点计划】</p>`,
    },
    {
      name: '新员工入职引导',
      group: '工作模板',
      desc: '欢迎、入职事项与联系人',
      html: `${templateBanner('WELCOME ABOARD', 'Your first steps with us')}<h2>欢迎加入团队！</h2><p>亲爱的【姓名】：</p><p>欢迎加入【团队名称】！为了帮助你顺利开展工作，请参考以下入职安排。</p>${tplTable(
        ['事项', '时间 / 地点', '联系人'],
        [
          ['入职报到', '【时间和地点】', '【姓名】'],
          ['账号与设备', '【办理方式】', '【姓名】'],
          ['团队介绍', '【时间】', '【姓名】'],
        ],
      )}<h3>入职前准备</h3><p>请准备【相关材料】，如有疑问欢迎随时联系【联系人】。</p><p>期待与你一起共事！</p>`,
    },
    {
      name: '职业认证报名通知',
      group: '工作模板',
      desc: '报名时间、条件和流程',
      html: `${templateBanner('CERTIFICATION', 'Registration information')}<h2>职业认证报名通知</h2><p>各位同事：</p><p>【认证名称】报名即将开始，相关信息如下：</p>${tplTable(
        ['项目', '具体安排'],
        [
          ['报名时间', '【开始时间】至【结束时间】'],
          ['报名对象', '【适用人员 / 报名条件】'],
          ['考试时间', '【日期和地点】'],
          ['报名方式', '【报名链接或操作步骤】'],
        ],
      )}<h3>注意事项</h3><p>请在截止时间前完成报名，并准备【相关材料】。如有疑问，请联系【姓名 / 邮箱】。</p>`,
    },
    {
      name: '会议邀请',
      group: '工作模板',
      desc: '会议时间、地点与议题',
      html: `<h2>会议邀请</h2><p>各位同事，大家好：</p><p>诚邀大家参加【会议名称】，相关安排如下：</p>${tplTable(['时间', '地点', '会议议题'], [['【日期及时间】', '【会议室 / 链接】', '【会议议题】']])}<p>请提前安排时间，谢谢！</p>`,
    },
    {
      name: '工作进度跟进',
      group: '工作模板',
      desc: '跟进事项及反馈时间',
      html: `<h2>工作进度跟进</h2><p>你好，【姓名】：</p><p>想与你跟进【事项名称】的进展，请方便时同步当前情况。</p>${tplTable(['跟进事项', '当前进度', '需要协助'], [['【事项】', '【进度】', '【需要的支持】']])}<p>烦请于【日期】前回复，谢谢！</p>`,
    },
    {
      name: '感谢邮件',
      group: '个人模板',
      desc: '表达感谢与后续期待',
      html: `<h2>感谢与致意</h2><p>你好，【姓名】：</p><p>感谢你在【项目 / 事情】中给予的支持与帮助。你的建议和付出对我很有帮助。</p><p>期待后续继续合作，再次感谢！</p><p>【你的姓名】</p>`,
    },
    {
      name: '个人活动邀请',
      group: '个人模板',
      desc: '聚会或活动邀请',
      html: `${templateBanner('YOU ARE INVITED', 'Looking forward to seeing you')}<h2>诚挚邀请</h2><p>你好，【姓名】：</p><p>想邀请你参加【活动名称】，一起度过愉快的时光。</p>${tplTable(['时间', '地点', '活动内容'], [['【日期和时间】', '【地址】', '【活动安排】']])}<p>期待你的回复！</p>`,
    },
    {
      name: '个人请假申请',
      group: '个人模板',
      desc: '请假时间与工作交接',
      html: `<h2>请假申请</h2><p>你好，【姓名】：</p><p>因【请假事由】，计划于【开始时间】至【结束时间】请假。</p>${tplTable(['工作事项', '交接人', '备注'], [['【事项】', '【姓名】', '【说明】']])}<p>请假期间如有紧急事项，可通过【联系方式】联系我。感谢理解！</p>`,
    },
    {
      name: '节日祝福',
      group: '个人模板',
      desc: '简洁的节日问候',
      html: `${templateBanner('BEST WISHES', 'A little note for you')}<h2>节日快乐</h2><p>亲爱的【姓名】：</p><p>值此【节日名称】之际，祝你和家人平安喜乐、万事顺意！</p><p>感谢一直以来的关心与支持，期待下次相聚。</p><p>【你的姓名】</p>`,
    },
  ]
  let templateIndex = -1,
    templateCloseTimer = null,
    templateFromToolbar = false
  function closeTemplateMenus() {
    clearTimeout(templateCloseTimer)
    templateMenu.hidden = true
    templatePreview.hidden = true
    templateIndex = -1
    templateFromToolbar = false
    $('#composeTemplate').setAttribute('aria-expanded', 'false')
  }
  function scheduleTemplateClose() {
    clearTimeout(templateCloseTimer)
    templateCloseTimer = setTimeout(closeTemplateMenus, 220)
  }
  function showTemplatePreview(index) {
    templateIndex = Math.max(0, Math.min(index, mailTemplates.length - 1))
    let item = mailTemplates[templateIndex]
    templateMenu.querySelectorAll('[data-template-index]').forEach((btn, i) => {
      btn.classList.toggle('active', i === templateIndex)
      btn.setAttribute('aria-selected', String(i === templateIndex))
    })
    templatePreview.innerHTML = `<div class="template-preview-head">模板预览 <span>${escapeHTML(item.name)}</span></div><div class="template-preview-body">${item.html}</div>`
    templatePreview.hidden = false
    positionTemplatePanels()
  }
  function positionTemplatePanels() {
    if (templateMenu.hidden) return
    let source = templateFromToolbar
      ? $('#composeTemplate')
      : quickMenu.querySelector('[data-template-trigger]')
    if (!source) return
    let q = templateFromToolbar ? source.getBoundingClientRect() : quickMenu.getBoundingClientRect(),
      a = source.getBoundingClientRect(),
      w = templateMenu.offsetWidth,
      h = templateMenu.offsetHeight
    let roomRight = innerWidth - q.right,
      roomLeft = q.left
    let right = roomRight >= w + 8 || roomRight >= roomLeft
    let x = templateFromToolbar ? a.left : right ? q.right - 1 : q.left - w + 1
    x = Math.max(8, Math.min(x, innerWidth - w - 8))
    let y = Math.max(8, Math.min(templateFromToolbar ? a.bottom + 5 : a.top, innerHeight - h - 8))
    templateMenu.style.left = x + 'px'
    templateMenu.style.top = y + 'px'
    if (!templatePreview.hidden) {
      let pw = templatePreview.offsetWidth,
        ph = templatePreview.offsetHeight
      let px = right ? x + w - 1 : x - pw + 1
      if (px < 8 || px + pw > innerWidth - 8) {
        let alt = right ? x - pw + 1 : x + w - 1
        px =
          alt >= 8 && alt + pw <= innerWidth - 8
            ? alt
            : Math.max(8, Math.min(x + w - 1, innerWidth - pw - 8))
      }
      templatePreview.style.left = px + 'px'
      templatePreview.style.top = Math.max(8, Math.min(y, innerHeight - ph - 8)) + 'px'
    }
  }
  function openTemplateMenu() {
    if (!templateFromToolbar && (!quickState || quickState.type !== '/')) return
    clearTimeout(templateCloseTimer)
    let groups = ''
    let last = ''
    mailTemplates.forEach((t, i) => {
      if (t.group !== last) {
        groups += `<div class="template-group">${escapeHTML(t.group)}</div>`
        last = t.group
      }
      groups += `<button type="button" role="menuitem" class="template-option ${i === templateIndex ? 'active' : ''}" data-template-index="${i}"><span class="template-option-icon">▤</span><span class="template-option-text"><span>${escapeHTML(t.name)}</span><small>${escapeHTML(t.desc)}</small></span><span class="template-chevron">›</span></button>`
    })
    templateMenu.innerHTML = groups
    templateMenu.hidden = false
    templatePreview.hidden = true
    positionTemplatePanels()
  }
  function selectTemplate(index) {
    let item = mailTemplates[index]
    if (!item) return
    if (templateFromToolbar) {
      closeTemplateMenus()
      quickInsert(item.html + '<p><br></p>')
      return
    }
    if (!quickState || !quickRemoveTrigger()) return
    quickClose()
    quickInsert(item.html + '<p><br></p>')
  }
  $('#composeTemplate').addEventListener('mousedown', (e) => {
    e.preventDefault()
    let sel = window.getSelection(),
      editor = $('#bodyInput')
    if (sel.rangeCount && editor.contains(sel.anchorNode))
      quickInsertRange = sel.getRangeAt(0).cloneRange()
    else if (!quickInsertRange || !editor.contains(quickInsertRange.startContainer)) {
      let range = document.createRange()
      range.selectNodeContents(editor)
      range.collapse(false)
      quickInsertRange = range.cloneRange()
    }
  })
  $('#composeTemplate').onclick = () => {
    if (templateFromToolbar && !templateMenu.hidden) {
      closeTemplateMenus()
      return
    }
    quickClose()
    templateFromToolbar = true
    templateIndex = -1
    openTemplateMenu()
    $('#composeTemplate').setAttribute('aria-expanded', 'true')
  }
  document.addEventListener('mousedown', (e) => {
    if (
      templateFromToolbar &&
      !e.target.closest('#composeTemplate') &&
      !templateMenu.contains(e.target) &&
      !templatePreview.contains(e.target)
    )
      closeTemplateMenus()
  })
  templateMenu.addEventListener('mousedown', (e) => e.preventDefault())
  templateMenu.addEventListener('mouseover', (e) => {
    clearTimeout(templateCloseTimer)
    let b = e.target.closest('[data-template-index]')
    if (b) showTemplatePreview(Number(b.dataset.templateIndex))
  })
  templateMenu.addEventListener('mouseleave', (e) => {
    if (!templatePreview.contains(e.relatedTarget) && !quickMenu.contains(e.relatedTarget))
      scheduleTemplateClose()
  })
  templateMenu.addEventListener('click', (e) => {
    let b = e.target.closest('[data-template-index]')
    if (b) selectTemplate(Number(b.dataset.templateIndex))
  })
  templatePreview.setAttribute('role', 'button')
  templatePreview.setAttribute('aria-label', '应用当前模板')
  templatePreview.addEventListener('mousedown', (e) => e.preventDefault())
  templatePreview.addEventListener('click', () => {
    if (templateIndex >= 0) selectTemplate(templateIndex)
  })
  templatePreview.addEventListener('mouseenter', () => clearTimeout(templateCloseTimer))
  templatePreview.addEventListener('mouseleave', (e) => {
    if (!templateMenu.contains(e.relatedTarget) && !quickMenu.contains(e.relatedTarget))
      scheduleTemplateClose()
  })
  quickMenu.addEventListener('mouseover', (e) => {
    let b = e.target.closest('[data-quick-index]')
    if (!b) return
    let i = Number(b.dataset.quickIndex)
    if (quickItems[i]?.action === 'template') {
      if (templateMenu.hidden) {
        templateIndex = -1
        openTemplateMenu()
      } else clearTimeout(templateCloseTimer)
    } else if (!templateMenu.hidden) closeTemplateMenus()
  })
  quickMenu.addEventListener('mouseleave', (e) => {
    if (!templateMenu.contains(e.relatedTarget) && !templatePreview.contains(e.relatedTarget))
      scheduleTemplateClose()
  })
  quickMenu.addEventListener('scroll', () => {
    if (!templateMenu.hidden) positionTemplatePanels()
  })

  // 阅读已发送邮件时可查看引用卡片，双击邮件引用打开原邮件。
  const readingReferenceCard = document.createElement('div')
  readingReferenceCard.className = 'reading-reference-card'
  readingReferenceCard.hidden = true
  document.body.appendChild(readingReferenceCard)
  function closeReadingReferenceCard() {
    readingReferenceCard.hidden = true
    readingReferenceCard.innerHTML = ''
  }
  function showReadingReferenceCard(chip) {
    let idx = Number(chip.dataset.refIndex)
    if (!Number.isInteger(idx) || idx < 0) return
    let data, body
    if (chip.dataset.refKind === 'contact') {
      data = quickContacts[idx]
      if (!data) return
      activeContactCard = data
      body = `<div class="reading-card-title">${escapeHTML(data.name)}</div><div class="reading-card-meta">${escapeHTML(data.dept)}<br>${escapeHTML(data.email)}</div>${contactActionsHTML()}`
    } else if (chip.dataset.refKind === 'mail') {
      data = quickMails[idx]
      if (!data) return
      body = `<div class="reading-card-title">${escapeHTML(data.subject)}</div><div class="reading-card-meta">${escapeHTML(data.sender)} · ${escapeHTML(data.date)}</div><div class="reading-card-body">${escapeHTML(data.body)}</div><div class="reading-card-hint">双击邮件引用可打开邮件</div>`
    } else return
    readingReferenceCard.innerHTML = body
    readingReferenceCard.hidden = false
    let rect = chip.getBoundingClientRect(),
      w = readingReferenceCard.offsetWidth,
      h = readingReferenceCard.offsetHeight
    readingReferenceCard.style.left = Math.max(8, Math.min(rect.left, innerWidth - w - 8)) + 'px'
    let y = rect.bottom + 8
    if (y + h > innerHeight - 8) y = rect.top - h - 8
    readingReferenceCard.style.top = Math.max(8, y) + 'px'
  }
  function openReferencedMail(index) {
    let data = quickMails[index]
    if (!data) return
    let m = data || {
      subject: data.subject,
      sender: data.sender,
      email: '',
      date: data.date,
      body: data.body,
      bodyHtml: data.bodyHtml,
    }
    openMailDetail(m)
  }
  function openMailDetail(m) {
    if (!m) return
    closeReadingReferenceCard()
    let subject = escapeHTML(m.subject || ''),
      sender = escapeHTML(m.sender || ''),
      email = escapeHTML(m.email || ''),
      date = escapeHTML(m.date || ''),
      body = m.bodyHtml || escapeHTML(m.body || '')
    let popup = null
    try {
      popup = window.open('', '_blank', 'width=900,height=720,resizable=yes,scrollbars=yes')
    } catch (error) {}
    if (popup) {
      popup.document.open()
      popup.document.write(
        `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${subject}</title><style>body{margin:0;font:14px "HarmonyOS Sans","HarmonyOS Sans SC","PingFang SC","Microsoft YaHei",sans-serif;color:#344054;background:#fff}.head{padding:18px 28px;border-bottom:1px solid #edf0f4;color:#7b8797}.content{max-width:820px;margin:auto;padding:38px 48px}h1{font-size:22px;color:#202938;margin:0 0 24px}.meta{color:#8794a5;font-size:12px;line-height:1.9;border-bottom:1px solid #edf0f4;padding-bottom:20px}.body{white-space:pre-wrap;line-height:2;padding-top:20px}table{border-collapse:collapse}td,th{border:1px solid #dbe3ef;padding:6px}.reference-chip{background:#edf3ff;color:#0a59f7;padding:2px 4px;border-radius:4px}img{max-width:100%}</style></head><body><div class="head">Coremail　·　邮件详情</div><article class="content"><h1>${subject}</h1><div class="meta">发件人：${sender}${email ? ' &lt;' + email + '&gt;' : ''}<br>时间：${date}</div><div class="body">${body}</div></article></body></html>`,
      )
      popup.document.close()
      popup.focus()
      return
    }
    $('#referenceWindowTitle').textContent = m.subject
    $('#referenceWindowSubject').textContent = m.subject
    $('#referenceWindowMeta').textContent =
      `发件人：${m.sender}${m.email ? ' <' + m.email + '>' : ''}　·　${m.date}`
    $('#referenceWindowText').innerHTML = body
    $('#referenceWindow').classList.add('open')
  }
  document.addEventListener('mousedown', (e) => {
    if (
      !readingReferenceCard.hidden &&
      !readingReferenceCard.contains(e.target) &&
      !e.target.closest('[data-ref-kind]')
    )
      closeReadingReferenceCard()
  })
  $('#closeReference').onclick = () => $('#referenceWindow').classList.remove('open')
  $('#minReference').onclick = () => {
    $('#referenceWindow').classList.remove('open')
    $('#referenceMinimized').classList.add('show')
  }
  $('#restoreReference').onclick = () => {
    $('#referenceMinimized').classList.remove('show')
    $('#referenceWindow').classList.add('open')
  }
  $('#maxReference').onclick = () => {
    let on = $('#referenceWindowPanel').classList.toggle('maximized')
    $('#maxReference').title = on ? '还原' : '最大化'
    $('#maxReference').setAttribute('aria-label', on ? '还原' : '最大化')
  }

  // 联系人卡片的三个操作；消息和呼叫为演示入口。
  function contactActionsHTML() {
    return `<div class="contact-actions"><button type="button" data-contact-action="mail"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>发邮件</button><button type="button" data-contact-action="message"><svg viewBox="0 0 24 24"><path d="M20 11a7.5 7.5 0 0 1-7.5 7.5H8l-4 3v-5A7.5 7.5 0 1 1 20 11z"/></svg>发消息</button><button type="button" data-contact-action="call"><svg viewBox="0 0 24 24"><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4.5-2-2 2a14 14 0 0 1-7.5-7.5l2-2z"/></svg>呼叫</button></div>`
  }
  function closeContactCompose() {
    $('#contactCompose').hidden = true
    if ($('#modal').classList.contains('open')) $('#bodyInput').focus()
  }
  function openContactCompose(contact) {
    contactComposeRecipient = contact
    contactComposeAccount =
      $('#modal').classList.contains('open') || $('#minimizedCompose').classList.contains('show')
        ? composeAccount
        : activeAccount
    $('#contactComposeRecipient').textContent = contact.name
    $('#contactComposeSender').textContent = '发件人：' + accountConfig[contactComposeAccount].email
    $('#contactComposeSubject').value = ''
    $('#contactComposeBody').value = ''
    $('#contactCompose').hidden = false
    $('#contactComposeSubject').focus()
  }
  document.addEventListener('click', (e) => {
    let action = e.target.closest('[data-contact-action]')
    if (!action || !activeContactCard) return
    let contact = activeContactCard,
      kind = action.dataset.contactAction
    if (kind === 'mail') {
      if (!contact.email) {
        toast('该联系人没有邮箱地址')
        return
      }
      if (!quickOverlay.hidden) quickDialogClose()
      closeReadingReferenceCard()
      openContactCompose(contact)
    } else if (kind === 'message') toast('发消息为演示入口')
    else if (kind === 'call') toast('呼叫为演示入口')
  })
  $('#closeContactCompose').onclick = closeContactCompose
  $('#contactCompose').addEventListener('click', (e) => {
    if (e.target === $('#contactCompose')) closeContactCompose()
  })
  $('#contactCompose').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      closeContactCompose()
    }
  })
  $('#sendContactMail').onclick = () => {
    let contact = contactComposeRecipient
    if (!contact?.email) return
    let sender = accountConfig[contactComposeAccount],
      subject = $('#contactComposeSubject').value.trim() || '（无主题）',
      body = $('#contactComposeBody').value.trim(),
      html = escapeHTML(body || '（无正文）').replace(/\n/g, '<br>'),
      now = Date.now(),
      sent = {
        id: now,
        account: contactComposeAccount,
        folder: '已发送',
        sender: '我',
        email: sender.email,
        to: contact.name,
        cc: '',
        bcc: '',
        recipientAddresses: { to: contact.email, cc: '', bcc: '' },
        subject,
        time: '刚刚',
        date: '今天 刚刚',
        snippet: body || '无正文',
        body: body || '（无正文）',
        bodyHtml: html,
        color: '#7f9ce4',
        unread: false,
        flag: false,
      }
    bridge.sendContact(sent)
    closeContactCompose()
    toast('邮件发送成功')
  }
  function smartReplyScenario(context) {
    let text = ((context.subject || '') + ' ' + (context.body || '')).toLowerCase()
    if (/投诉|不满|影响.{0,12}使用|至今.{0,10}(未|没)|一直.{0,8}(未|没)|无法使用/.test(text))
      return 'complaint'
    if (/请假|休假|调休|事假|病假/.test(text)) {
      let email = (context.accountEmail || '').toLowerCase(),
        to = (context.to || '').toLowerCase(),
        cc = (context.cc || '').toLowerCase(),
        copied = !!email && cc.includes(email) && !to.includes(email)
      return copied ? 'generic' : 'leave'
    }
    if (/周报|月报|工作汇报|工作总结|本周.{0,8}(工作|进展)|本月.{0,8}(工作|进展)/.test(text))
      return 'report'
    if (/会议|开会|参会|会议邀请|议程|评审会|例会/.test(text)) return 'meeting'
    if (
      /交付|提供.{0,12}(方案|资料)|(方案|资料).{0,12}(提供|发给)|能否.{0,15}(完成|提供|交付)|延期/.test(
        text,
      )
    )
      return 'delivery'
    return 'generic'
  }
  function getSmartReplyPresets() {
    let scenario = smartReplyScenario(smartReplyContext || {})
    return [
      smartReplyDirect,
      ...smartReplyDirections[scenario].map(([name, desc]) => ({
        name,
        desc,
        prompt: '按“' + name + '”方向回复',
        direct: true,
      })),
    ]
  }

  // Only explicit, current status statements qualify for a warning card.
  function localRiskStatus(text) {
    const inactive =
      /已(?:经)?(?:全部|完全|基本)?(?:解除|排除|解决|消除|恢复|修复|关闭|清零|处理完|化解|整改|回归正常)|风险可控|已得到控制|已消失|已受控|已缓解|恢复正常|误报|不再存在/
    const uncertain =
      /是否|有没有|会不会|可能|或许|预计|疑似|待确认|尚待|不确定|假如|假设|如果|一旦|若|如遇|如有|如出现|如发生|如存在|如已|如确认|或将|有无|能否|如何|请检查|请核实|请判断|请问|请反馈|曾|原先|之前|担心|不等于|并不是|未能确认|未曾|不应|未有|未再|无证据|尚不能|未必|不一定|无须|如发现|万一|请确认|请关注|以免|防止|避免|预防|历史|此前|上次|举例|示例|演练|模拟|培训|议题|讨论|排查|评估|预案|排除|未发现|未出现|未发生|未检测|未确认|没有|暂无|并无|并非|不存在|尚无|无明显|无任何|不涉及|不会|不代表|并未|尚未|无需|未见/
    const status =
      /(?:存在|面临|发现|已确认|出现|检测到|发生|暴露出|仍有)(?:了)?(?:一定的?|较大的?|严重的?|明显的?|重大|较高的?|潜在的?|高|安全|交付|上线|项目|进度|延期|延误|逾期|违约|数据泄露|资金|质量|合规|系统|接口|服务|故障|中断|超时|无法按时交付|的){0,4}(?:风险|异常|隐患)(?!评估|管理|清单|报告|提示|提醒|项名称|处理|监控|分析|排查|预警|演练|培训|问题的)/
    const actual =
      /(?:已(?:经)?|已确认|已确定|实际|正在|仍然|目前|当前|状态[:：])(?:发生|出现|处于|严重|持续)?(?:延期|逾期|延误|异常|中断|超期|阻塞|超时|停机|故障|无法按期交付)(?!申请|审批|处理|通知|流程|记录|说明|风险|至|到)|(?:风险等级|风险级别|风险状态|风险)[：:为是](?:高风险|高危|严重|重大|高)$|(?:项目|订单|任务|交付|进度|付款|工期)(?:已)?(?:逾期|延期|延误)\d+(?:天|周|小时)/
    for (const sentence of text.replace(/[ \t\u00a0]/g, '').split(/[。！!；;\n]+/)) {
      if (/[?？]|吗$|^(?:如果|若|如遇|如出现|如有|如发现|如发生|如存在|一旦|假设|万一)/.test(sentence))
        continue
      let active = false
      for (const clause of sentence.split(/[，,]|但是|然而|不过/)) {
        if (inactive.test(clause)) {
          active = false
          continue
        }
        if (
          uncertain.test(clause) ||
          /(?:无|未|不|非)(?:已|存在|发现|确认|发生|出现|面临|高风险|异常|延期|逾期)|(?:风险|隐患|异常)(?:为零|不存在|已消失|已受控)/.test(
            clause,
          )
        )
          continue
        if (status.test(clause) || actual.test(clause)) active = true
      }
      if (active) return true
    }
    return false
  }
  function localRiskText(root) {
    const copy = root.cloneNode(true)
    copy.querySelectorAll('del,s,strike,code,pre,blockquote,[data-ref-kind]').forEach((e) => e.remove())
    copy.querySelectorAll('br,p,div,li').forEach((e) => e.after('\n'))
    return copy.textContent
  }
  function infoCardHTML(content, risk) {
    return (
      '<span data-info-card="' +
      (risk ? 'risk' : 'normal') +
      '" style="display:block;box-sizing:border-box;max-width:100%;overflow-wrap:anywhere;text-align:left;text-indent:0;font-weight:400;margin:12px 0;padding:12px 16px;border-radius:6px;line-height:1.6;background:' +
      (risk ? '#FFF7ED' : '#F2F7FF') +
      '">' +
      content +
      '</span>'
    )
  }
  function selectedInfo(t, card, mark, bold) {
    const risk = card && localRiskStatus(t)
    const row = (k, v) =>
      '<span style="display:block;margin-top:6px;padding-left:6em;text-indent:-6em"><strong style="display:inline-block;width:6em;text-indent:0;font-weight:600;vertical-align:top">' +
      escapeHTML(k) +
      '</strong><span style="font-weight:400">' +
      (/时间|截止|金额|完成率|预算|数量|指标|费用/.test(k) ? mark(v) : escapeHTML(v)) +
      '</span></span>'
    const keys = [
      ...t.matchAll(
        /(?:^|[，,；;。\n\s])((?:会议|提交|完成|反馈|截止|开始|结束|培训|活动|报名|交付)?时间|(?:会议|培训|活动)?地点|参会人(?:员)?|会议主题|联系人|责任人|负责人|截止日期|报名方式|行动事项|具体事项|任务|事项|金额|数量|指标|预算|完成率|费用|收入|成本|订单量|销售额|参与人数|增长率|转化率|核心结论|结论|风险提醒|风险|处理要求|注意事项|备注|地址|主题)\s*[:：][ \t]*/g,
      ),
    ]
    const meeting = t.match(
      /^(.{0,45}?(?:会议|评审会|讨论会|例会|沟通会|启动会))定于(.+?)在(.+?)(举行|召开|进行)[，,]请(.+?)(准时|按时)?(参加|出席)([。！!]?)([\s\S]*)$/,
    )
    let html = ''
    if (meeting) {
      const [, name, time, where, verb, who, when, join, punct, rest] = meeting
      html =
        bold(name) +
        row('会议时间', time) +
        row('会议地点', where) +
        row('参会人员', who) +
        '<span style="display:block;margin-top:6px">' +
        escapeHTML('请' + (when || '') + join + punct) +
        mark(rest) +
        '</span>'
    } else if (keys.length) {
      html =
        mark(t.slice(0, keys[0].index)) +
        keys
          .map((k, i) => row(k[1], t.slice(k.index + k[0].length, keys[i + 1]?.index ?? t.length)))
          .join('')
    } else if (card) {
      const decision = /评审结论|最终决定|最终确认|核心结论|决定采用|评审通过/.test(t)
      const title = risk ? '风险提醒' : decision ? (/评审/.test(t) ? '评审结论' : '核心结论') : ''
      html =
        (title && !t.startsWith(title)
          ? '<span style="display:block;margin-bottom:6px">' + bold(title) + '</span>'
          : '') + mark(t)
    }
    return card ? infoCardHTML(html, risk) : html
  }
  function localRich(text, mode, block) {
    const esc = escapeHTML
    const raw = text,
      spaceClean = text
        .replace(/[ \t\u00a0]{2,}/g, ' ')
        .replace(/\r\n?/g, '\n')
        .replace(/\n(?:[ \t]*\n){2,}/g, '\n\n')
        .replace(
          /([\u4e00-\u9fa5])\n(?=(?:的|了|和|与|并|以及|完成|进行|提交|方案|工作|内容|要求|需要|相关))/g,
          '$1',
        )
    const t = spaceClean.trim(),
      head = spaceClean.slice(0, spaceClean.indexOf(t)),
      tail = spaceClean.slice(head.length + t.length)
    if (!t) return null
    const bold = (x) => '<strong style="font-weight:600">' + esc(x) + '</strong>'
    const hot =
      /(?:\d{4}年)?\d{1,2}月\d{1,2}日(?:上午|下午|晚上)?(?:\s*\d{1,2}[:：]\d{2}(?:[至–-]\d{1,2}[:：]\d{2})?)?(?:之前|前|起|截止)?|(?:今天|明天|本周[一二三四五六日]|周[一二三四五六日])(?:上午|下午|晚上)?(?:\d{1,2}点(?:半)?|\d{1,2}:\d{2})?前?|\d{1,2}:\d\d(?:[–至-]\d{1,2}:\d\d)?|(?:[￥¥$])?[\d,]+(?:\.\d+)?(?:亿元|万元|元|%|％|人次|人|件|份|万|个|台)|(?:延期|交付|安全|进度|项目)风险|严重异常|逾期|方案[甲乙丙一二三四五六七八九十A-Z0-9]+|暂缓上线|评审通过|禁止发布/g
    const neutralCard = mode === 'focus' && !localRiskStatus(t)
    const mark = (s) => {
      let out = '',
        i = 0
      for (const m of s.matchAll(hot)) {
        if (neutralCard && /风险|异常|逾期/.test(m[0])) continue
        out += esc(s.slice(i, m.index)) + bold(m[0])
        i = m.index + m[0].length
      }
      return out + esc(s.slice(i))
    }
    const line = (s, style = '') => '<span style="display:block;' + style + '">' + s + '</span>'
    if (mode === 'focus') return esc(head) + selectedInfo(t, true, mark, bold) + esc(tail)
    if (block && !/^(?:注意事项|任务|事项)[:：].*[；;]/.test(t)) {
      const fields = selectedInfo(t, false, mark, bold)
      if (fields) return esc(head) + fields + esc(tail)
    }
    let out = esc(t)
    if (mode === 'tidy' && block) {
      const role =
        /(?:^|[，,。；;：:\n])\s*((?:产品|设计|开发|研发|测试|运营|销售|市场|技术|法务|财务|商务|交互|视觉|项目|客户|后端|前端)(?:侧|组|部|团队)?|[\u4e00-\u9fa5]{2,4}(?=负责(?!人)))(?=需要|负责|需|[:：])/g
      const hits = [...t.matchAll(role)]
      const list = (items, ordered = false) =>
        '<span role="list" style="display:block;margin:6px 0">' +
        items
          .map(
            (item, i) =>
              '<span role="listitem" style="display:flex;align-items:baseline;margin:4px 0;gap:6px"><span style="min-width:1.35em;text-align:right">' +
              (ordered ? i + 1 + '.' : '•') +
              '</span><span style="min-width:0">' +
              item +
              '</span></span>',
          )
          .join('') +
        '</span>'
      if (hits.length > 1) {
        const intro = t.slice(0, hits[0].index)
        let end = ''
        const items = hits.map((m, i) => {
          let v = t.slice(m.index + m[0].length, hits[i + 1]?.index ?? t.length)
          if (i === hits.length - 1) {
            let cut = v.search(/[，。；\n](?=所有|以上|如有|其他|大家|请各|有问题|请及时|如需)/)
            if (cut >= 0) {
              end = v.slice(cut + 1)
              v = v.slice(0, cut)
            }
          }
          return (
            bold(m[1]) +
            '：' +
            esc(v.replace(/^(?:需要|需|[:：])\s*/, '').replace(/[，,；;。]$/, '')) +
            '。'
          )
        })
        out = (intro ? line(esc(intro) + '：') : '') + list(items) + (end ? line(esc(end)) : '')
      } else {
        const numbered = t
          .replace(/([，；。;])\s*(?=(?:\d{1,2}[、.)）](?!\d)|第[一二三四五六七八九十]+步))/g, '$1\n')
          .split(/\n/)
        const seq = /^\s*(?:\d{1,2}[、.)）](?!\d)|[（(]\d+[)）])\s*/
        const bullet = /^\s*[-•●·▪*]\s*/
        const clauses = t.split(/[；;]/).filter(Boolean)
        const steps = t.split(/(?<=，|。|；|\n)(?=首先|然后|其次|接着|最后|第[一二三四五六七八九十]+步)/)
        if (numbered.filter((x) => seq.test(x) || bullet.test(x)).length >= 2) {
          let group = [],
            ordered = false
          const flush = () => {
            if (group.length) out += list(group, ordered)
            group = []
          }
          out = ''
          for (let v of numbered) {
            if (!seq.test(v) && !bullet.test(v)) {
              flush()
              if (v.trim()) out += line(esc(v))
              continue
            }
            if (/^\s{1,}/.test(v) && group.length) {
              group[group.length - 1] += line(
                '◦ ' + esc(v.replace(seq, '').replace(bullet, '')),
                'margin:4px 0 0 1em',
              )
              continue
            }
            if (group.length && ordered !== seq.test(v)) flush()
            ordered = seq.test(v)
            group.push(esc(v.replace(seq, '').replace(bullet, '')))
          }
          flush()
          if (
            t === spaceClean &&
            numbered.join('\n') === t &&
            numbered.every((v, i) => v.startsWith(i + 1 + '. ')) &&
            raw === spaceClean
          )
            out = esc(t)
        } else if (
          numbered.length >= 3 &&
          numbered.filter((v) => v.trim()).length >= 3 &&
          numbered.slice(1).every((v) => v.length <= 65) &&
          /事项|清单|要求|安排|内容|工作|需求|步骤|流程/.test(numbered[0]) &&
          /[：:]$/.test(numbered[0])
        ) {
          out =
            line(esc(numbered[0])) +
            list(
              numbered
                .slice(1)
                .filter((v) => v.trim())
                .map((v) => mark(v.trim())),
              /步骤|流程/.test(numbered[0]),
            )
        } else if (steps.length >= 3) out = list(steps.map(esc), true)
        else if (clauses.length >= 3) {
          const intro = clauses[0].match(/^([^：]{1,26}：)(.+)/)
          if (intro) clauses[0] = intro[2]
          out =
            (intro ? line(esc(intro[1])) : '') +
            list(
              clauses.map((v) => mark(v.trim())),
              /步骤|流程|顺序/.test(t),
            )
        } else if (
          (
            t.match(
              /(?:项目进展|下周计划|本周进展|风险提醒|注意事项|工作安排|待办事项|下一步|需求说明|背景|目标)[：:]/g,
            ) || []
          ).length > 1
        ) {
          out = t
            .split(
              /(?=(?:项目进展|下周计划|本周进展|风险提醒|注意事项|工作安排|待办事项|下一步|需求说明|背景|目标)[：:])/,
            )
            .map((s) => {
              const a = s.match(/^([^：:]{1,8}[:：])([\s\S]*)/)
              return a ? line(bold(a[1]), 'margin-top:8px') + line(esc(a[2])) : esc(s)
            })
            .join('')
        } else if (t.length > 82 && !t.includes('\n') && /[。！？]./.test(t)) {
          let parts = ['']
          for (const v of t.split(/(?<=[。！？])/)) {
            if (parts.at(-1).length >= 45 || /^(?:另外|此外|接下来|同时|关于|请各)/.test(v))
              parts.push('')
            parts[parts.length - 1] += v
          }
          if (parts.filter(Boolean).length > 1)
            out = parts
              .filter(Boolean)
              .map((v) => line(esc(v), 'margin:6px 0'))
              .join('')
        }
      }
    }
    if (out === esc(t)) {
      out = mark(t)
      if (out === esc(t) && /最终决定|评审结论|核心结论/.test(t)) {
        const match = t.match(/(?:最终决定|评审结论|核心结论)[：:]?[^，。；\n]{1,26}/)
        if (match)
          out =
            esc(t.slice(0, match.index)) + bold(match[0]) + esc(t.slice(match.index + match[0].length))
      }
    } else if (/截止|日前|提交|反馈/.test(t)) {
      out = out.replace(
        /(<strong[^>]*>[\s\S]*?<\/strong>|<[^>]+>)|((?:\d{4}年)?\d{1,2}月\d{1,2}日(?:\d{1,2}:\d{2})?前?)/g,
        (v, tag, date) => tag || bold(date),
      )
    }
    if (out === esc(t) && spaceClean === raw) return null
    return esc(head) + out + esc(tail)
  }
  const localEditor = $('#bodyInput'),
    localArea = localEditor.parentElement

  const localFence =
    '[data-compose-signature],blockquote,[data-attachment],[data-encrypted],[data-compose-encrypted],.demo-file,[contenteditable="false"],pre,code,kbd,samp,del,s,strike,a,[data-ref-kind],h1,h2,h3,h4,h5,h6'
  function localSegments(range) {
    const result = [],
      walker = document.createTreeWalker(localEditor, NodeFilter.SHOW_TEXT)
    if (!range || !localEditor.contains(range.commonAncestorContainer)) return result
    let node
    while ((node = walker.nextNode())) {
      const stop = node.data.indexOf('———— 原始邮件 ————')
      if (range.intersectsNode(node) && !node.parentElement.closest(localFence)) {
        const start = node === range.startContainer ? range.startOffset : 0
        const end = Math.min(
          node === range.endContainer ? range.endOffset : node.length,
          stop < 0 ? node.length : stop,
        )
        if (end > start && node.data.slice(start, end).replace(/[\s\u200b]/g, ''))
          result.push({ node, start, end })
      }
      if (stop >= 0) break
    }
    return result
  }
  function localEligible(range) {
    const nodes = localSegments(range)
    if (nodes.some((x) => !x.node.parentElement.closest('table'))) return true
    const cell = nodes[0]?.node.parentElement.closest('td,th')
    return !!cell && cell.contains(range.commonAncestorContainer) && nodes.length > 0
  }
  function localContext(range) {
    const editor = localEditor,
      base = getComputedStyle(editor),
      root = range.startContainer
    const current = (root.nodeType === 3 ? root.parentElement : root).closest('p,div,li,td,th')
    const usable = (e) =>
      e &&
      !e.closest(localFence + ',table,[data-local-layout],.special-emphasis') &&
      e.textContent.trim() &&
      !e.textContent.includes('原始邮件')
    const options = [...editor.querySelectorAll('p,div,li')].filter(
      (e) => usable(e) && !e.querySelector('p,div,li,table') && !range.intersectsNode(e),
    )
    const above = options.filter((e) => range.comparePoint(e, 0) === -1).at(-1)
    const below = options.find((e) => range.comparePoint(e, 0) === 1)
    const partial =
      current &&
      current !== editor &&
      usable(current) &&
      !current.style.backgroundColor &&
      current.textContent.trim() !== range.toString().trim() &&
      current.contains(range.endContainer)
    const counts = new Map()
    for (const e of options) {
      const st = getComputedStyle(e),
        key = st.fontFamily + st.fontSize + st.lineHeight
      let record = counts.get(key) || { e, n: 0 }
      record.n += e.textContent.length
      counts.set(key, record)
    }
    const main = [...counts.values()].sort((a, b) => b.n - a.n)[0]?.e
    const ref = partial ? current : above || below || main || editor
    const style = getComputedStyle(ref)
    return {
      fontFamily: style.fontFamily || base.fontFamily,
      fontSize: style.fontSize || base.fontSize,
      lineHeight: style.lineHeight || base.lineHeight,
      textAlign: style.textAlign || 'start',
      color: style.color || base.color,
    }
  }
  function localPrepare(range, mode, scheme = null) {
    const ctx = localContext(range),
      editor = localEditor,
      clone = editor.cloneNode(true),
      pairs = new Map(),
      ops = [],
      targets = [],
      applied = []
    function map(a, b) {
      pairs.set(a, b)
      for (let i = 0; i < a.childNodes.length; i++) map(a.childNodes[i], b.childNodes[i])
    }
    map(editor, clone)
    clone.id = 'localPreview'
    clone.setAttribute('contenteditable', 'false')
    clone.removeAttribute('role')
    clone.style.fontFamily = getComputedStyle(editor).fontFamily
    const marker = editor.textContent.indexOf('———— 原始邮件 ————')
    function complete(el) {
      if (el.closest(localFence) || el.closest('[data-local-layout]')) return false
      const r = document.createRange()
      r.selectNode(el)
      if (marker >= 0) {
        let pre = document.createRange()
        pre.selectNodeContents(editor)
        pre.setEndBefore(el)
        if (pre.toString().length >= marker) return false
      }
      return (
        range.compareBoundaryPoints(Range.START_TO_START, r) <= 0 &&
        range.compareBoundaryPoints(Range.END_TO_END, r) >= 0
      )
    }
    function style(el, values) {
      const copy = pairs.get(el)
      if (!copy) return
      const before = copy.getAttribute('style')
      Object.assign(copy.style, values)
      if (copy.getAttribute('style') === before) return
      ops.push(() => Object.assign(el.style, values))
      targets.push(copy)
    }
    function finishLayout() {
      if (mode === 'focus') {
        for (const card of targets.flatMap((t) => [...t.querySelectorAll('[data-info-card]')])) {
          if (scheme === 'fresh') {
            card.style.backgroundColor = '#F2F7FF'
            card.style.color = '#17448c'
          }
          const auto = card.parentElement.closest('[data-g="decision"],[data-g="fields"],[data-g="p"]')
          if (auto && auto.style.backgroundColor) {
            const original = [...pairs].find((x) => x[1] === auto)?.[0]
            const removeBox = (e) => {
              e.style.removeProperty('background')
              e.style.removeProperty('background-color')
              e.style.removeProperty('padding')
              e.style.removeProperty('border-radius')
            }
            removeBox(auto)
            if (original) ops.push(() => removeBox(original))
          }
        }
      }
      return { clone, ops, targets, applied }
    }
    const selected = localSegments(range)
    const singleCell = selected[0]?.node.parentElement.closest('td,th')
    const insideCell = singleCell?.contains(range.commonAncestorContainer)
    // Consecutive selected paragraphs share one card. Keep links, mentions and code as DOM nodes.
    if (
      mode === 'focus' &&
      selected.length &&
      (selected.length > 1 || range.cloneContents().querySelector('a,[data-ref-kind],code,del,s,strike'))
    ) {
      const first = selected[0],
        last = selected.at(-1),
        slice = range.cloneRange()
      const partialProtected = [...editor.querySelectorAll('a,[data-ref-kind],code,del,s,strike')].some(
        (e) => range.intersectsNode(e) && !range.cloneContents().textContent.includes(e.textContent),
      )
      const contents = range.cloneContents()
      const protectedBlock =
        contents.querySelector(
          '[data-compose-signature],blockquote,table,img,[data-info-card],pre,[data-attachment],h1,h2,h3,h4,h5,h6',
        ) ||
        selected.some((x) =>
          x.node.parentElement.closest('[data-info-card],[data-local-layout="focus"]'),
        )
      if (
        (gs.scope || selected.length <= 4) &&
        contents.textContent.length <= 260 &&
        !protectedBlock &&
        !partialProtected &&
        !contents.textContent.includes('———— 原始邮件 ————') &&
        (!first.node.parentElement.closest('table') || insideCell)
      ) {
        const fragment = document.createElement('span')
        fragment.dataset.localLayout = 'focus'
        Object.assign(fragment.style, {
          display: 'block',
          fontFamily: ctx.fontFamily,
          fontSize: ctx.fontSize,
          color: ctx.color,
        })
        const root = document.createElement('div')
        root.append(contents)
        if (
          !root.querySelector(
            'a,[data-ref-kind],code,del,s,strike,[contenteditable=false],ol,ul,mark,b,strong,em,i,u,[data-status],[style*="color"]',
          )
        ) {
          root.querySelectorAll('br').forEach((e) => e.replaceWith('\n'))
          root
            .querySelectorAll('p,div,[data-g],span[style*="display:block"]')
            .forEach((e) => e.append('\n'))
          fragment.innerHTML = localRich(root.textContent.trim(), 'focus', true)
        } else {
          fragment.innerHTML = infoCardHTML('', localRiskStatus(localRiskText(root)))
          const box = fragment.firstElementChild
          for (const e of root.querySelectorAll('span,p,div,font')) {
            if (
              e.closest('a,[data-ref-kind],code,del,s,strike,[contenteditable=false],mark,[data-status]')
            )
              continue
            for (const k of [
              'background',
              'background-color',
              'font-family',
              'font-size',
              'text-indent',
              'padding',
              'margin',
              'line-height',
            ])
              e.style.removeProperty(k)
            if (e.matches('p,div')) {
              const line = document.createElement('span')
              line.style.cssText = 'display:block;margin:6px 0'
              line.append(...e.childNodes)
              e.replaceWith(line)
            }
          }
          box.append(...root.childNodes)
        }
        const previewRange = document.createRange()
        previewRange.setStart(pairs.get(slice.startContainer), slice.startOffset)
        previewRange.setEnd(pairs.get(slice.endContainer), slice.endOffset)
        const place = (r, node) => {
          r.deleteContents()
          r.insertNode(node)
        }
        place(previewRange, fragment)
        targets.push(fragment)
        ops.push(() => {
          const final = fragment.cloneNode(true)
          place(slice, final)
          applied.push(final)
        })
        return finishLayout()
      }
    }
    const styled = new Set()
    for (const { node, start, end } of selected) {
      const parent = node.parentElement
      if (parent.closest('table') && !insideCell) continue
      if (
        parent.closest('[data-local-layout="focus"],[data-info-card]') ||
        (!scheme && parent.closest('[data-local-layout="' + mode + '"]'))
      )
        continue
      const text = node.data.slice(start, end),
        source = node.data
      const p = parent.closest('p,div,li,td,th') || editor
      const inline = !!parent.closest('li,td,th,b,strong,em,i,u,mark,[data-local-layout]')
      const before = document.createRange(),
        after = document.createRange()
      before.selectNodeContents(p)
      before.setEnd(node, start)
      after.selectNodeContents(p)
      after.setStart(node, end)
      const full =
        !before.toString().split('\n').at(-1).trim() && !after.toString().split('\n')[0].trim()
      const st = getComputedStyle(parent),
        colors = st.color.match(/\d+/g)?.map(Number) || []
      const meaningful =
        parent.closest('mark,[data-status],[data-priority],[data-color-role]') ||
        (colors[0] > 150 && colors[0] > colors[1] * 1.35) ||
        (colors[1] > colors[0] * 1.5 && colors[1] > colors[2]) ||
        /风险|异常|警告|重要|通过|成功|失败/.test(text)
      const clean = {}
      if (st.fontFamily !== ctx.fontFamily) clean.fontFamily = ctx.fontFamily
      if (st.fontSize !== ctx.fontSize) clean.fontSize = ctx.fontSize
      if (st.lineHeight !== ctx.lineHeight) clean.lineHeight = ctx.lineHeight
      if (!meaningful && st.color !== ctx.color && parent.closest('font[color],[style*="color"]'))
        clean.color = ctx.color
      for (let e = parent; e && e !== editor && e !== singleCell; e = e.parentElement) {
        if (e.closest('[data-local-layout]')) break
        const whole =
          full &&
          e.textContent.trim() === text.trim() &&
          !e.querySelector('img,table,a,code,br,[data-ref-kind]')
        if (whole && !styled.has(e)) {
          styled.add(e)
          const reset = {}
          if (e.style.backgroundColor && !meaningful) reset.backgroundColor = ''
          if (e.style.backgroundImage && e.style.backgroundImage !== 'none' && !meaningful)
            reset.backgroundImage = ''
          if (e.matches('div,p')) {
            if (e.style.textIndent) reset.textIndent = ''
            if (e.style.marginLeft) reset.marginLeft = ''
            if (e.style.paddingLeft) reset.paddingLeft = ''
            if (e.style.textAlign) reset.textAlign = ctx.textAlign
            if (e.style.lineHeight) reset.lineHeight = ctx.lineHeight
            if (e.style.marginTop || e.style.marginBottom) reset.marginBlock = '6px'
          }
          if (Object.keys(reset).length) style(e, reset)
        } else if (!whole && e.style.backgroundColor && !meaningful) clean.backgroundColor = '#fff'
        if (e === p) break
      }
      if (scheme && mode === 'tidy') {
        const theme = gStyles[scheme]
        clean.lineHeight = String(theme[4])
        if (full && !inline) {
          clean.display = 'block'
          clean.marginBlock = theme[5] + 'px'
          if (scheme === 'fresh' && !meaningful)
            Object.assign(clean, {
              backgroundColor: '#eff6ff',
              padding: '8px 12px',
              borderRadius: '7px',
              color: '#17448c',
            })
          if (scheme === 'formal') clean.textIndent = '2em'
          if (scheme === 'business') clean.letterSpacing = '.2px'
        } else if (scheme === 'fresh' && !meaningful) clean.backgroundColor = '#eaf3ff'
      }
      const cardText = mode === 'focus' && selected.length > 1
      const effective =
        cardText &&
        !/时间|地点|主题|会议室|风险|提醒|截止|注意|决定|结论|负责人|日期|任务|要求|参会|安排|议程|[0-9]+[:：][0-9]+/.test(
          text,
        )
          ? 'tidy'
          : mode
      let html = localRich(text, effective, full && !inline)
      if (
        mode === 'tidy' &&
        full &&
        !inline &&
        p !== editor &&
        p.matches('div,p') &&
        p.textContent.trim() === text.trim()
      ) {
        const sequence = /^\s*(?:\d{1,2}[、.)）](?!\d)|[（(]\d+[)）])\s*/
        const item = /^\s*[-•●·▪*]\s*/
        const pattern = sequence.test(text) ? sequence : item.test(text) ? item : null
        if (pattern) {
          const peer = (el) =>
            el &&
            el.matches('p,div') &&
            !el.closest(localFence) &&
            pattern.test(el.textContent) &&
            range.intersectsNode(el) &&
            selected.some((x) => el.contains(x.node) && x.start === 0 && x.end === x.node.length)
          let n = 1
          for (let e = p.previousElementSibling; peer(e); e = e.previousElementSibling) n++
          if (n > 1 || peer(p.nextElementSibling)) {
            const revised =
              (pattern === sequence ? n + '. ' : '• ') +
              text.replace(pattern, '').replace(/[ \t]{2,}/g, ' ')
            if (revised !== text) html = escapeHTML(revised)
          }
        }
      }
      if (mode === 'tidy' && parent.closest('strong,b') && html)
        html = html.replace(/<\/?strong[^>]*>/g, '')
      if ((!html || html === escapeHTML(text)) && !Object.keys(clean).length) continue
      const fragment = document.createElement('span')
      fragment.dataset.localLayout = mode
      Object.assign(fragment.style, clean)
      if (html) fragment.innerHTML = html
      else fragment.textContent = text
      if (scheme || beautyAppliedStyle) {
        const theme = gStyles[scheme || beautyAppliedStyle]
        fragment.style.lineHeight = String(theme[4])
        for (const e of fragment.querySelectorAll('span,strong')) {
          if (e.closest('[data-info-card]')) continue

          if (e.tagName === 'STRONG' && (scheme || beautyAppliedStyle) === 'fresh')
            e.style.color = '#0A59F7'
          if (e.getAttribute('role') === 'listitem') e.style.marginBlock = theme[8] + 'px'
        }
      }
      if (fragment.querySelector('[style*="display:block"]')) {
        fragment.style.display = 'block'
        fragment.style.textAlign = ctx.textAlign
        fragment.style.textIndent = '0'
      }
      function replace(n, f) {
        const siblings = []
        if (start) siblings.push(source.slice(0, start))
        siblings.push(f)
        if (end < source.length) siblings.push(source.slice(end))
        n.replaceWith(...siblings)
      }
      replace(pairs.get(node), fragment)
      targets.push(fragment)
      ops.push(() => {
        const final = fragment.cloneNode(true)
        replace(node, final)
        applied.push(final)
      })
    }
    if (!insideCell) {
      for (const el of editor.querySelectorAll('img,table,ol,ul')) {
        if (!complete(el) || el.parentElement.closest('table')) continue
        if (el.matches('ol,ul')) {
          const depth = el.parentElement.closest('ul,ol') ? 2 : 1
          style(el, { paddingInlineStart: depth === 2 ? '1.3em' : '1.6em', marginBlock: '6px' })
          continue
        }
        if (el.matches('img')) {
          const boundary = (x, prev) =>
            !x ||
            x.nodeName === 'BR' ||
            x.nodeName === 'IMG' ||
            (x.nodeType === 3 && (prev ? /\n\s*$/ : /^\s*\n/).test(x.data)) ||
            (x.nodeType === 1 && x.matches('p,div,table,ul,ol'))
          const solo =
            (boundary(el.previousSibling, true) && boundary(el.nextSibling, false)) ||
            getComputedStyle(el).display === 'block'
          let values = { maxWidth: '100%' }
          if (
            el.getBoundingClientRect().width > editor.clientWidth - 48 ||
            el.naturalWidth > editor.clientWidth - 48
          )
            values.height = 'auto'
          if (solo)
            Object.assign(values, {
              display: 'block',
              marginBlock: '10px',
              marginInline:
                ctx.textAlign === 'center' ? 'auto' : ctx.textAlign === 'right' ? 'auto 0' : '0 auto',
            })
          style(el, values)
        } else {
          style(el, {
            marginBlock: '10px',
            maxWidth: '100%',
            marginInline:
              ctx.textAlign === 'center' ? 'auto' : ctx.textAlign === 'right' ? 'auto 0' : '0 auto',
          })
          for (const cell of el.querySelectorAll('td,th')) {
            const v = {}
            if (!cell.style.padding && !el.hasAttribute('cellpadding')) v.padding = '6px 10px'
            if (!cell.style.fontSize && !el.style.fontSize && !cell.closest('tr').style.fontSize)
              v.fontSize = ctx.fontSize
            if (!cell.style.fontFamily && !el.style.fontFamily && !cell.closest('tr').style.fontFamily)
              v.fontFamily = ctx.fontFamily
            if (Object.keys(v).length) style(cell, v)
          }
        }
      }
    }
    return finishLayout()
  }
  function localSelect(range) {
    localEditor.focus({ preventScroll: true })
    const sel = getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    savedRange = range.cloneRange()
    quickInsertRange = savedRange.cloneRange()
    captureComposeBookmark()
  }
  const smartEditPresets = [
    '润色',
    '续写',
    '缩写',
    '扩写',
    '更正式',
    '更专业',
    '简单易懂',
    '口语化',
    '友好',
    '总结',
    '纠错',
  ].map((name) => ({ name, desc: '基于选中文字' + name, prompt: name, direct: true }))
  const menuIcons = [
    'M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3M5 5h5M7.5 2.5v5',
    'M4 6h16M4 12h12M4 18h7M15 18h6M18 15l3 3-3 3',
    'M4 5h16M4 12h16M4 19h9M16 16l-3 3 3 3',
    'M4 5h16M4 12h16M4 19h17M18 16l3 3-3 3',
    'M4 5h16v12H9l-5 4zM8 9h8M8 13h5',
    'M4 5h16M4 10h10M4 15h6M17 12l1.4 3.6L22 17l-3.6 1.4L17 22l-1.4-3.6L12 17l3.6-1.4z',
    'M4 7h16v13H4zM9 7V4h6v3M4 12h16M11 12v2h2v-2',
    'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
    'M4 5h16M4 9h16M4 13h16M4 17h16M4 21h11',
    'M3 5h18v14H3zM7 9h10M7 13h6',
  ]
  const toneOptions = smartEditPresets.slice(4, 9)
  function editChoices(allowLayout) {
    const choices = [...smartEditPresets.slice(0, 4), { name: '更换语气', tone: true }]
    if (allowLayout)
      for (const [local, [name, desc]] of Object.entries(gStyles)) choices.push({ local, name, desc })
    return choices
  }
  function editRows(items, enabled = true, heading = '智能编辑') {
    return (
      '<div class="smart-preset-heading">' +
      heading +
      '</div>' +
      items
        .map(
          (p, i) =>
            (i === 5
              ? '<div class="smart-preset-divider"></div><div class="smart-preset-heading">排版优化</div>'
              : '') +
            '<button type="button" class="smart-preset' +
            (i === smartPresetIndex ? ' active' : '') +
            '" data-smart-preset="' +
            i +
            '" ' +
            (enabled ? '' : 'disabled ') +
            (p.local ? 'data-local-kind="' + p.local + '" ' : '') +
            (p.tone ? 'data-tone-parent aria-haspopup="menu" aria-expanded="false" ' : '') +
            'role="option" aria-selected="' +
            (i === smartPresetIndex) +
            '"><span class="smart-preset-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
            menuIcons[i] +
            '"/></svg></span><span class="smart-preset-text"><span>' +
            p.name +
            '</span>' +
            (p.local ? '<small>' + p.desc + '</small>' : '') +
            '</span>' +
            (p.tone
              ? '<svg class="tone-chevron" viewBox="0 0 16 16"><path d="m6 4 4 4-4 4"/></svg>'
              : '') +
            '</button>',
        )
        .join('')
    )
  }
  const toneFly = document.createElement('div')
  toneFly.id = 'toneFly'
  toneFly.hidden = true
  toneFly.setAttribute('role', 'menu')
  toneFly.setAttribute('aria-label', '更换语气')
  toneFly.innerHTML = toneOptions
    .map(
      (p, i) =>
        '<button type="button" data-tone-index="' + i + '" role="menuitem">' + p.name + '</button>',
    )
    .join('')
  document.body.append(toneFly)
  let toneAnchor = null,
    toneIndex = -1,
    toneTimer
  function hideTone() {
    clearTimeout(toneTimer)
    toneFly.hidden = true
    toneIndex = -1
    toneAnchor?.setAttribute('aria-expanded', 'false')
    toneAnchor = null
  }
  function toneFocus(i) {
    toneIndex = (i + toneOptions.length) % toneOptions.length
    ;[...toneFly.children].forEach((b, j) => b.classList.toggle('active', j === toneIndex))
    if (i >= 0) toneFly.children[toneIndex].scrollIntoView({ block: 'nearest' })
  }
  function openTone(button, keys = false) {
    if (!button || button.disabled) return
    hideTone()
    toneAnchor = button
    button.setAttribute('aria-expanded', 'true')
    toneFly.hidden = false
    const box = button.getBoundingClientRect(),
      w = toneFly.offsetWidth,
      h = toneFly.offsetHeight
    toneFly.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - w - 8,
          box.right + w + 10 <= innerWidth ? box.right + 2 : box.left - w - 2,
        ),
      ) + 'px'
    toneFly.style.top = Math.max(8, Math.min(box.top - 6, innerHeight - h - 8)) + 'px'
    if (keys) toneFocus(0)
    else [...toneFly.children].forEach((b) => b.classList.remove('active'))
  }
  function chooseTone(i) {
    const fixed = toneAnchor?.closest('#fixedMenu')
    hideTone()
    if (fixed) fixedCommand(toneOptions[i])
    else useEditChoice(toneOptions[i])
  }
  function bindTones(menu) {
    menu.addEventListener('mouseover', (e) => {
      const b = e.target.closest('button')
      if (!b) return
      if (b.hasAttribute('data-tone-parent')) {
        clearTimeout(toneTimer)
        if (toneAnchor !== b) openTone(b)
      } else hideTone()
    })
    menu.addEventListener('mouseleave', () => {
      toneTimer = setTimeout(hideTone, 210)
    })
    menu.addEventListener('scroll', hideTone)
    new MutationObserver(() => {
      if (menu.hidden && toneAnchor && menu.contains(toneAnchor)) hideTone()
    }).observe(menu, { attributes: true, attributeFilter: ['hidden'] })
  }
  toneFly.onmouseenter = () => clearTimeout(toneTimer)
  toneFly.onmouseleave = () => {
    toneTimer = setTimeout(hideTone, 180)
  }
  toneFly.onmousedown = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }
  toneFly.onclick = (e) => {
    const b = e.target.closest('button')
    if (b) chooseTone(+b.dataset.toneIndex)
  }
  bindTones($('#smartPresetMenu'))
  window.addEventListener('resize', hideTone)
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.isComposing) return
      const row =
        document.activeElement?.closest('[data-tone-parent]') ||
        $('#smartPresetMenu .active[data-tone-parent]')
      if (toneFly.hidden && row && row.offsetWidth && e.key === 'ArrowRight') {
        e.stopImmediatePropagation()
        e.preventDefault()
        openTone(row, true)
        return
      }
      if (
        toneFly.hidden ||
        !['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Escape', 'Enter'].includes(e.key)
      )
        return
      e.preventDefault()
      e.stopImmediatePropagation()
      if (['ArrowLeft', 'Escape'].includes(e.key)) hideTone()
      else if (e.key === 'Enter') chooseTone(Math.max(0, toneIndex))
      else
        toneFocus(
          toneIndex < 0
            ? e.key === 'ArrowUp'
              ? toneOptions.length - 1
              : 0
            : toneIndex + (e.key === 'ArrowUp' ? -1 : 1),
        )
    },
    true,
  )

  let smartEditRange = null,
    smartEditSource = '',
    smartTableContext = null,
    smartImageContext = null,
    smartActionPlan = null,
    smartUnsupported = false,
    smartAutoApplied = false,
    smartInfoOnly = false
  const smartTablePresets = [
    { name: '总结表格', desc: '根据表格内容生成摘要', prompt: '总结表格', direct: true },
    { name: '智能美化', desc: '优化表格配色与边框', prompt: '智能美化', direct: true },
  ]
  const smartImagePresets = [
    { name: '智能压缩', desc: '优化图片大小，尽量保留清晰度', prompt: '智能压缩图片', direct: true },
  ]
  function activeSmartPresets() {
    return smartImageContext
      ? smartImagePresets
      : smartTableContext
        ? smartTablePresets
        : smartEditRange
          ? editChoices(localEligible(smartEditRange))
          : smartReplyContext
            ? getSmartReplyPresets()
            : smartPresets
  }
  let smartPresetIndex = -1,
    smartGeneratedText = '',
    smartHasResult = false,
    smartPanelResetting = false,
    smartPhase = 'idle',
    smartStreamTimer = null,
    smartFeedback = null,
    smartThinking = false,
    smartThinkingTimers = [],
    smartRunToken = 0,
    smartPresetName = ''
  const smartFeedbackHistory = []
  function closeSenderMenu() {
    $('#composeSenderMenu').hidden = true
    $('#composeSenderButton').setAttribute('aria-expanded', 'false')
  }
  function updateSenderMenu() {
    $('#composeSenderButton').title = accountConfig[composeAccount].email
    document
      .querySelectorAll('[data-sender-account]')
      .forEach((b) => b.setAttribute('aria-checked', String(b.dataset.senderAccount === composeAccount)))
  }
  $('#composeSenderButton').onclick = () => {
    let menu = $('#composeSenderMenu')
    menu.hidden = !menu.hidden
    $('#composeSenderButton').setAttribute('aria-expanded', String(!menu.hidden))
    if (!menu.hidden) updateSenderMenu()
  }
  $('#composeSenderMenu').addEventListener('click', (e) => {
    let choice = e.target.closest('[data-sender-account]')
    if (!choice) return
    composeAccount = choice.dataset.senderAccount
    $('#composeSender').textContent = accountConfig[composeAccount].email
    updateSenderMenu()
    closeSenderMenu()
  })
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.compose-sender-wrap')) closeSenderMenu()
  })
  function positionSmartWrite() {
    let panel = $('#smartWritePanel'),
      modal = document.querySelector('#modal .modal'),
      editor = $('#bodyInput'),
      width = Math.max(280, Math.min(660, modal.getBoundingClientRect().width - 48, innerWidth - 24))
    panel.style.width = width + 'px'
    let anchorRect
    try {
      anchorRect =
        smartImageContext?.image?.getBoundingClientRect() ||
        smartTableContext?.table?.getBoundingClientRect() ||
        quickInsertRange?.getBoundingClientRect()
    } catch (error) {}
    if (!anchorRect || !anchorRect.height) {
      let hint = $('#editorPrompt').getBoundingClientRect()
      anchorRect = hint.height ? hint : editor.getBoundingClientRect()
    }
    let box = modal.getBoundingClientRect(),
      x = Math.max(box.left + 12, Math.min(anchorRect.left, box.right - width - 12))
    x = Math.max(8, Math.min(x, innerWidth - width - 8))
    let extra = !$('#smartPresetMenu').hidden
        ? $('#smartPresetMenu').offsetHeight
        : !$('#smartResultPanel').hidden
          ? Math.min(340, innerHeight - 100)
          : 0,
      desired = anchorRect.bottom + 8,
      estimate = panel.offsetHeight + (extra ? extra + 5 : 0)
    let y = desired + estimate <= innerHeight - 12 ? desired : Math.max(8, anchorRect.top - estimate - 8)
    if (smartEditRange && !$('#smartPresetMenu').hidden) {
      const m = $('#smartPresetMenu')
      m.style.maxHeight = Math.max(60, Math.min(558, innerHeight - panel.offsetHeight - 30)) + 'px'
      const size = panel.offsetHeight + m.offsetHeight + 6
      y = Math.max(8, Math.min(desired, innerHeight - size - 10))
      if (desired + size > innerHeight - 10 && anchorRect.top > size + 18) y = anchorRect.top - size - 8
    }
    panel.style.left = x + 'px'
    panel.style.top = y + 'px'
  }
  function updateSmartSend() {
    let input = $('#smartWriteInput'),
      btn = $('#smartWriteSend')
    btn.disabled = smartPhase === 'generating' ? false : !input.value.trim()
    input.style.height = 'auto'
    input.style.height = Math.min(144, Math.max(24, input.scrollHeight)) + 'px'
  }
  function renderSmartPresets() {
    let menu = $('#smartPresetMenu'),
      presets = activeSmartPresets()
    hideTone()
    menu.classList.toggle('edit-options', !!smartEditRange)
    if (!smartEditRange) menu.style.maxHeight = ''
    if (smartEditRange) {
      menu.innerHTML = editRows(presets)
      return
    }
    menu.innerHTML =
      (smartImageContext
        ? '<div class="smart-preset-heading">图片 AI</div>'
        : smartTableContext
          ? '<div class="smart-preset-heading">表格 AI</div>'
          : smartEditRange
            ? '<div class="smart-preset-heading">' + (presets[0]?.local ? '排版' : '智能编辑') + '</div>'
            : smartReplyContext
              ? ''
              : '<div class="smart-preset-heading">快捷场景</div>') +
      presets
        .map(
          (p, i) =>
            `${presets[i - 1]?.local && !p.local ? '<div class="smart-preset-divider"></div><div class="smart-preset-heading">智能编辑</div>' : ''}${!smartImageContext && !smartTableContext && !smartEditRange && smartReplyContext && i === 1 ? '<div class="smart-preset-divider"></div><div class="smart-preset-heading">根据邮件内容推荐回复方向</div>' : ''}<button type="button" class="smart-preset ${i === smartPresetIndex ? 'active' : ''}" data-smart-preset="${i}" ${p.local ? 'data-local-kind="' + p.local + '" title="' + p.desc + '"' : ''} role="option" aria-selected="${i === smartPresetIndex}"><span class="smart-preset-icon">${p.local ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + p.svg + '</svg>' : '✦'}</span><span class="smart-preset-text"><span>${escapeHTML(p.name)}</span><small>${escapeHTML(p.desc)}</small></span></button>`,
        )
        .join('')
  }
  function openSmartWrite(preserveCommandRange = false, editMode = false) {
    if (!editMode) {
      smartEditRange = null
      smartEditSource = ''
      smartTableContext = null
      smartImageContext = null
      smartActionPlan = null
      smartUnsupported = false
      smartAutoApplied = false
    }
    let editor = $('#bodyInput'),
      sel = window.getSelection()
    if (!preserveCommandRange) {
      if (sel.rangeCount && editor.contains(sel.anchorNode))
        quickInsertRange = sel.getRangeAt(0).cloneRange()
      else {
        let range = document.createRange()
        range.selectNodeContents(editor)
        range.collapse(
          composeMode === 'forward' &&
            /^\s*\n/.test(editor.textContent) &&
            editor.textContent.includes('———— 原始邮件 ————'),
        )
        quickInsertRange = range.cloneRange()
      }
    }
    smartPresetIndex = -1
    $('#smartWriteInput').placeholder = smartImageContext
      ? '描述如何调整图片，例如“裁切为圆形”'
      : smartTableContext
        ? '描述如何调整表格，例如“将当前列填充为浅蓝色”'
        : !smartEditRange && hasAuthoredComposeContent(editor)
          ? '描述你想在此处添加的内容'
          : smartReplyContext && !smartEditRange
            ? '输入其他回复要求，例如“感谢邀请，但这周没有时间”'
            : '告诉我你想写什么…'
    $('#smartWritePanel').hidden = false
    $('#editorPrompt').classList.add('smart-open')
    $('#smartPresetMenu').hidden =
      !!smartImageContext ||
      !!smartTableContext ||
      !!$('#smartWriteInput').value.trim() ||
      smartHasResult
    renderSmartPresets()
    updateSmartSend()
    positionSmartWrite()
    $('#smartWriteInput').focus()
    positionSmartWrite()
  }
  function closeSmartWrite(restoreFocus = false) {
    hideTone()
    if (smartPhase === 'generating') pauseSmartDraft()
    if (smartImageContext && isCurrentImage()) {
      imageToolbar.hidden = false
      requestAnimationFrame(positionImageToolbar)
    }
    $('#smartAdjustMenu').hidden = true
    $('#smartAdjust').setAttribute('aria-expanded', 'false')
    $('#smartWritePanel').hidden = true
    $('#smartPresetMenu').hidden = true
    $('#editorPrompt').classList.remove('smart-open')
    smartPresetIndex = -1
    if (restoreFocus && $('#modal').classList.contains('open')) quickRestore()
    updateEditorPrompt()
  }
  function resetSmartWrite() {
    hideTone()
    cancelSmartTimers()
    smartThinking = false
    smartPresetName = ''
    $('#smartThought').hidden = true
    $('#smartDiscardConfirm').hidden = true
    smartPanelResetting = true
    smartPhase = 'idle'
    smartFeedback = null
    $('#smartWriteInput').value = ''
    $('#smartWriteResult').textContent = ''
    $('#smartResultPanel').hidden = true
    $('#smartPresetMenu').hidden = true
    $('#smartAdjustMenu').hidden = true
    $('#smartAdjust').setAttribute('aria-expanded', 'false')
    $('#smartWritePanel').hidden = true
    $('#editorPrompt').classList.remove('smart-open')
    smartPresetIndex = -1
    smartGeneratedText = ''
    smartHasResult = false
    smartEditRange = null
    smartEditSource = ''
    smartTableContext = null
    smartImageContext = null
    smartActionPlan = null
    smartUnsupported = false
    smartAutoApplied = false
    smartInfoOnly = false
    syncSmartControls()
    smartPanelResetting = false
  }

  function selectSmartPreset(index) {
    let preset = activeSmartPresets()[index]
    if (!preset) return
    if (preset.tone) {
      openTone($('#smartPresetMenu [data-tone-parent]'), true)
      return
    }
    if (preset.local) {
      runLayout(smartEditRange, preset.local)
      return
    }
    useEditChoice(preset)
  }
  function useEditChoice(preset) {
    hideTone()
    let input = $('#smartWriteInput')
    smartPresetName = preset.name
    input.value = preset.prompt
    $('#smartPresetMenu').hidden = true
    $('#smartResultPanel').hidden = true
    smartHasResult = false
    smartPresetIndex = -1
    updateSmartSend()
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
    positionSmartWrite()
    if (preset.direct) generateSmartDraft()
  }
  function makeSmartDemoText(prompt) {
    let request = prompt.trim(),
      detail = request.replace(/^[^：:\n]{0,30}[：:]/, '').trim(),
      topic = detail || '【请补充主题或具体内容】'
    if (/会议|议程/.test(request))
      return `各位同事，大家好：\n\n现就${topic}召开会议，相关安排如下：\n\n会议时间：【请填写】\n会议地点：【请填写】\n参会人员：【请填写】\n\n会议议程：\n1. 介绍会议背景与目标；\n2. 讨论重点事项及待解决问题；\n3. 确认后续分工与时间安排。\n\n请大家提前安排时间，如有问题请及时反馈。谢谢！`
    if (/周报|汇报/.test(request))
      return `各位同事，大家好：\n\n现将本阶段工作情况汇报如下：\n\n一、工作进展\n${topic}\n\n二、后续计划\n【请补充下一步工作及时间安排】\n\n三、需要支持\n【请补充需要协调的事项】\n\n如有问题，欢迎随时沟通。谢谢！`
    if (/催办|跟进/.test(request))
      return `你好：\n\n想与您跟进一下${topic}的进展。方便的话，烦请同步目前的处理情况及预计完成时间。\n\n如有需要我协助的地方，也请随时告诉我。感谢支持！`
    if (/感谢/.test(request))
      return `你好：\n\n感谢你在${topic}方面给予的支持与帮助。你的协助让我受益良多，也让相关工作更加顺利。\n\n再次表示感谢，期待后续继续合作！`
    return `你好：\n\n关于${topic}，现将相关内容和后续安排同步如下：\n\n【请补充具体事项】\n\n如有疑问或需要补充的内容，欢迎随时联系我。\n\n谢谢！`
  }
  const smartSendIcon = '<svg viewBox="0 0 24 24"><path d="m3 4 18 8-18 8 3-8-3-8Zm3 8h15"/></svg>',
    smartPauseIcon = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="2.5"/></svg>'
  function syncSmartControls() {
    let busy = smartPhase === 'generating',
      send = $('#smartWriteSend'),
      hasText = !!$('#smartWriteResult').textContent.trim()
    $('#smartWritePanel').classList.toggle('is-generating', busy)
    $('#smartDirectionWrap').hidden = !(
      smartReplyContext &&
      !smartEditRange &&
      !smartImageContext &&
      !smartTableContext
    )
    $('#smartChangeReplyDirection').disabled = busy
    send.innerHTML = busy ? smartPauseIcon : smartSendIcon
    send.title = busy ? '暂停生成' : '生成邮件内容'
    send.setAttribute('aria-label', send.title)
    $('#smartResultStatus').textContent = busy
      ? smartThinking
        ? '思考中…'
        : '正在生成…'
      : smartPhase === 'paused'
        ? '已暂停'
        : ''
    $('#smartWriteInput').readOnly = busy
    $('#smartGeneratingText').hidden = !busy
    $('#smartInsert').hidden = smartAutoApplied || smartInfoOnly
    $('#smartInsert').textContent = smartActionPlan
      ? smartImageContext
        ? '应用到图片'
        : '应用到表格'
      : smartEditRange
        ? '替换原文'
        : smartTableContext
          ? '插入下方'
          : '插入正文'
    $('#smartTableAbove').hidden =
      !smartTableContext || !!smartActionPlan || smartUnsupported || !hasText
    $('#smartTableAbove').disabled = busy || !hasText
    $('#smartInsertBelow').hidden = !smartEditRange
    $('#smartInsertBelow').disabled = busy || !hasText
    $('#smartRegenerate').disabled = busy || !$('#smartWriteInput').value.trim()
    $('#smartAdjust').disabled =
      busy || !hasText || !!smartActionPlan || smartUnsupported || smartAutoApplied
    $('#smartInsert').disabled = busy || !hasText || smartUnsupported
    $('#smartLike').disabled = busy || !hasText
    $('#smartDislike').disabled = busy || !hasText
    $('#smartLike').setAttribute('aria-pressed', String(smartFeedback === 'like'))
    $('#smartDislike').setAttribute('aria-pressed', String(smartFeedback === 'dislike'))
    updateSmartSend()
  }
  function cancelSmartTimers() {
    smartRunToken++
    if (smartStreamTimer !== null) {
      clearInterval(smartStreamTimer)
      smartStreamTimer = null
    }
    smartThinkingTimers.forEach(clearTimeout)
    smartThinkingTimers = []
  }
  function pauseSmartDraft() {
    cancelSmartTimers()
    if (smartPhase === 'generating') smartPhase = 'paused'
    smartThinking = false
    $('#smartThought').hidden = true
    smartGeneratedText = $('#smartWriteResult').textContent
    syncSmartControls()
  }
  function startSmartStream(text, stageLabel = '正在整理邮件结构…') {
    $('#smartGeneratingText').textContent = '正在生成中...'
    cancelSmartTimers()
    let run = smartRunToken
    smartGeneratedText = text
    smartHasResult = true
    smartFeedback = null
    smartPhase = 'generating'
    smartThinking = true
    $('#smartWriteResult').textContent = ''
    $('#smartResultPanel').hidden = false
    $('#smartPresetMenu').hidden = true
    $('#smartAdjustMenu').hidden = true
    $('#smartAdjust').setAttribute('aria-expanded', 'false')
    $('#smartThought').hidden = false
    $('#smartThoughtText').textContent = '正在理解写信需求…'
    syncSmartControls()
    positionSmartWrite()
    smartThinkingTimers.push(
      setTimeout(() => {
        if (run === smartRunToken) $('#smartThoughtText').textContent = stageLabel
      }, 800),
    )
    smartThinkingTimers.push(
      setTimeout(() => {
        if (run === smartRunToken) $('#smartThoughtText').textContent = '正在组织邮件内容…'
      }, 1600),
    )
    smartThinkingTimers.push(
      setTimeout(() => {
        if (run !== smartRunToken) return
        smartThinking = false
        $('#smartThought').hidden = true
        syncSmartControls()
        let cursor = 0
        smartStreamTimer = setInterval(() => {
          if (run !== smartRunToken) return
          cursor = Math.min(text.length, cursor + 3)
          let result = $('#smartWriteResult')
          result.textContent = text.slice(0, cursor)
          result.scrollTop = result.scrollHeight
          if (cursor >= text.length) {
            clearInterval(smartStreamTimer)
            smartStreamTimer = null
            smartPhase = 'complete'
            smartGeneratedText = text
            syncSmartControls()
          }
        }, 28)
      }, 2400),
    )
  }
  function makeSmartReplyText(prompt) {
    let original = smartReplyContext || {},
      subject = (original.subject || '相关事项').replace(/^(?:re|回复)\s*[:：]\s*/i, ''),
      sender = original.sender || '您好',
      body = original.body || '',
      direction = (prompt.match(/^按“(.+?)”方向回复$/) || [])[1],
      response = ''
    const intro = `关于“${subject}”，`
    const replies = {
      确认参加: '感谢邀请，我确认参加本次会议。请将会议的具体安排同步给我，谢谢。',
      无法参加: '感谢邀请。很抱歉，我无法参加本次会议。烦请会后同步会议纪要或相关结论，谢谢。',
      建议调整时间: '感谢邀请。会议时间对我来说不太方便，请问是否可以协调其他时间？',
      询问详情:
        smartReplyScenario(original) === 'meeting'
          ? '感谢邀请。请问方便补充会议议程、地点或参会方式吗？'
          : `${intro}为便于进一步了解，烦请补充相关信息。`,
      确认按时提供: `${intro}我确认可以按照邮件中提到的时间提供相关内容。`,
      申请延期: `${intro}目前需要适当延期。新的提供时间还需进一步确认，确认后会及时与您沟通。`,
      确认后答复: `${intro}已收到您的邮件，我会先确认相关安排，再尽快回复您。`,
      询问具体需求: `${intro}为便于准备，烦请补充具体的范围和要求。`,
      同意申请: '已收到您的请假申请，同意此次申请。请提前安排好工作交接，谢谢。',
      暂不同意: '已收到您的请假申请。目前暂时无法同意该安排，建议我们进一步沟通协调。',
      需要补充信息: '已收到您的申请。为便于确认安排，烦请补充请假期间的工作交接情况，谢谢。',
      确认收到: `${intro}已收到，谢谢您的同步。我会查看相关内容。`,
      肯定工作: '感谢您整理并同步工作情况，辛苦了。相关内容我会进一步查看。',
      询问进展: '感谢您同步工作情况。方便的话，请进一步说明相关事项的后续进展和安排。',
      要求补充: '感谢您同步工作情况。为便于了解，烦请补充相关事项的进展和后续安排。',
      致歉并跟进: '很抱歉给您带来不便。您反馈的问题已收到，我会跟进了解并及时与您沟通。',
      询问问题详情: '很抱歉给您带来不便。为便于进一步了解，烦请补充问题出现的具体情况及影响范围。',
      同步处理进展:
        '感谢您反馈问题。关于目前的处理进展：【请补充已确认的进展】。后续情况会及时与您同步。',
      约定沟通: '感谢您反馈问题。为便于进一步了解情况，建议我们另行沟通，具体时间可以再协调。',
      感谢告知: `${intro}感谢您的告知和同步，我会查看相关内容。`,
      稍后回复: `${intro}已收到您的邮件，我会确认相关情况后尽快回复。`,
    }
    if (direction) response = replies[direction] || `${intro}已收到，我会进一步确认后回复您。`
    else if (prompt === '基于当前邮件内容生成回复')
      response = `${intro}已收到您的邮件，谢谢告知。我会查看相关内容，并在确认后与您沟通。`
    else {
      let request = prompt
        .replace(/^(?:请|帮我|请帮我|写一封|生成一封|回复邮件|回复|请回复)\s*/g, '')
        .trim()
      if (/感谢/.test(request) && /(没|没有|无法|不便|不能).{0,8}(时间|参加|出席)/.test(request))
        response = '感谢您的邀请。很抱歉，我目前没有合适的时间参加，后续如有机会希望再与您沟通。'
      else if (/感谢/.test(request))
        response = `${intro}感谢您的来信与沟通。${request.replace(/^.*?感谢[^，。；;]*[，,。]?/, '').trim() || '我会进一步查看相关内容。'}`
      else if (/拒绝|婉拒|不参加|无法参加/.test(request))
        response = `感谢您就“${subject}”与我沟通。很抱歉，目前无法配合，具体情况可以进一步沟通。`
      else if (/稍后|确认后|再回复/.test(request))
        response = `${intro}已收到您的邮件，我会确认相关情况后尽快回复。`
      else
        response = `${intro}已收到您的邮件。\n\n【请根据您的要求补充具体回复：${request || '补充回复内容'}】`
    }
    return `${sender}，您好：\n\n${response}\n\n谢谢！`
  }

  function makeSmartEditText(text, prompt) {
    let clean = text.trim(),
      kind = smartEditPresets.find((p) => prompt.includes(p.name))?.name
    if (kind === '润色')
      return clean
        .replace(/大家好[，,]?/g, '各位好，')
        .replace(/麻烦大家/g, '请大家')
        .replace(/尽快回复/g, '烦请及时回复')
        .replace(/谢谢[！!]?$/, '感谢您的支持与配合。')
        .replace(/[ \t]+([，。！？])/g, '$1')
        .replace(/([^，。！？!?.])$/, '$1。')
    if (kind === '续写') return '接下来，我们可以进一步明确具体安排，并及时沟通后续进展。'
    if (kind === '总结') {
      let first = clean
        .split(/[。！？\n]/)
        .map((x) => x.trim())
        .filter(Boolean)
        .slice(0, 2)
        .join('；')
      return '摘要：' + first + (first ? '。' : '')
    }
    if (kind === '纠错') return clean.replace(/的的/g, '的').replace(/\s+([，。！？；：])/g, '$1')
    if (kind) return adjustSmartDemoText(clean, kind)
    return clean + '\n\n【请根据“' + prompt + '”进一步调整】'
  }
  function makeSmartTableSummary(table) {
    let rows = Array.from(table.rows).map((row) =>
        Array.from(row.cells).map((cell) =>
          (cell.innerText || cell.textContent || '').replace(/\s+/g, ' ').trim(),
        ),
      ),
      filled = rows.map((row, i) => ({ row, i })).filter((item) => item.row.some(Boolean))
    if (!filled.length) return '表格共有 ' + rows.length + ' 行，目前尚无可总结的内容。'
    let columns = Math.max(...rows.map((row) => row.length)),
      lines = filled
        .slice(0, 5)
        .map(({ row, i }) => '第 ' + (i + 1) + ' 行：' + row.filter(Boolean).join('；'))
    return (
      '表格摘要\n\n该表格共有 ' +
      rows.length +
      ' 行、最多 ' +
      columns +
      ' 列，' +
      filled.length +
      ' 行包含内容。\n\n' +
      lines.join('\n') +
      (filled.length > 5 ? '\n其余内容请查看原表格。' : '')
    )
  }
  function imageInstructionPlan(prompt) {
    let ops = [],
      notes = []
    if (/正方形|方形/.test(prompt) && !/圆角矩形/.test(prompt)) {
      ops.push({ type: 'squareCrop' })
      notes.push('以图片中心裁切为正方形')
    } else if (/圆形|圆图|圆头像/.test(prompt)) {
      ops.push({ type: 'circle' })
      notes.push('调整为圆形显示')
    } else if (/圆角/.test(prompt)) {
      let n = prompt.match(/圆角\s*(\d+)\s*(?:px|像素)/i)
      ops.push({ type: 'radius', value: n ? Math.min(200, Number(n[1])) : 12 })
      notes.push('调整为圆角矩形')
    }
    if (/压缩|减小.{0,3}(体积|文件)|缩小.{0,3}体积/.test(prompt)) {
      ops.push({ type: 'compress' })
      notes.push('压缩图片')
    }
    let fitVerb =
        '(?:填满|铺满|撑满|占满|充满|填充|铺开|铺到|扩展到|拉伸到|适应|匹配|贴合|跟随|同宽|一样宽|等宽)',
      fitArea = '(?:写邮件|写信|撰写|邮件|编辑|正文|窗口|页面|屏幕|版面|宽度|区域)',
      fitNegated =
        /(?:不要|不用|无需|不必|不需要|别|禁止)[^，,。；;\n]{0,8}(?:自适应|适应|填满|铺满|撑满|占满|填充|扩展|拉伸(?:到|至)|跟随)/.test(
          prompt,
        ),
      wantsFit =
        !fitNegated &&
        (/自适应|适应正文|适应宽度|铺满宽度/.test(prompt) ||
          new RegExp(fitVerb + '.{0,24}' + fitArea).test(prompt) ||
          new RegExp(fitArea + '.{0,24}' + fitVerb).test(prompt) ||
          /(?:调整|缩放).{0,8}(?:到|为).{0,8}(?:窗口|编辑区|正文|页面)(?:的)?(?:大小|宽度)/.test(
            prompt,
          ) ||
          /(?:图片|照片|图像).{0,12}(?:全屏|整屏|全宽|填满|铺满|撑满|占满|充满)/.test(prompt))
    if (wantsFit) {
      ops.push({ type: 'fit' })
      notes.push('按正文区域宽度自适应，保持图片原始比例')
    }
    let pair = prompt.match(/(\d{1,4})\s*[x×＊*]\s*(\d{1,4})\s*(?:px|像素)?/i),
      wide = prompt.match(
        /宽(?:度)?\s*(?:调整为|设置为|设为|改为|为|是|[:：])?\s*(\d{1,4})\s*(?:px|像素)?/i,
      ),
      high = prompt.match(
        /高(?:度)?\s*(?:调整为|设置为|设为|改为|为|是|[:：])?\s*(\d{1,4})\s*(?:px|像素)?/i,
      )
    if (wide && /宽(?:度)?[^，。；;]*?\d+\s*[%％]/.test(prompt)) wide = null
    if (high && /高(?:度)?[^，。；;]*?\d+\s*[%％]/.test(prompt)) high = null
    if (pair || wide || high) {
      let w = pair ? Number(pair[1]) : wide ? Number(wide[1]) : null,
        h = pair ? Number(pair[2]) : high ? Number(high[1]) : null
      if ((w && w <= 4096) || (h && h <= 4096)) {
        ops.push({
          type: 'size',
          width: w ? Math.min(4096, w) : null,
          height: h ? Math.min(4096, h) : null,
        })
        notes.push(
          '调整图片尺寸' +
            (w ? '，宽 ' + Math.min(4096, w) + 'px' : '') +
            (h ? '，高 ' + Math.min(4096, h) + 'px' : ''),
        )
      }
    }
    let percent = prompt.match(/(\d{1,3})\s*[%％]/)
    if (percent && !/圆角/.test(prompt) && !(wantsFit && Number(percent[1]) === 100)) {
      ops.push({ type: 'percent', value: Math.max(1, Math.min(300, Number(percent[1]))) })
      notes.push('图片宽度调整为原图的 ' + percent[1] + '%')
    }
    if (/黑白|灰度/.test(prompt)) {
      ops.push({ type: 'gray' })
      notes.push('调整为黑白')
    }
    if (/旋转/.test(prompt)) {
      let angle = prompt.match(/(?:旋转|转)(?:到|为)?\s*(\d+)\s*(?:度|°)/),
        left = /逆时针|向左|左转/.test(prompt),
        deg = angle ? Number(angle[1]) : 90
      if (left) deg = (360 - deg) % 360
      if ([90, 180, 270].includes(deg)) {
        ops.push({ type: 'rotate', value: deg })
        notes.push('旋转图片 ' + deg + '°')
      }
    }
    if (/重置图片|恢复原图|恢复原始|还原图片/.test(prompt)) {
      ops.push({ type: 'reset' })
      notes.push('恢复图片原始状态')
    }
    let align = /左对齐|靠左|居左/.test(prompt)
      ? 'left'
      : /右对齐|靠右|居右/.test(prompt)
        ? 'right'
        : /居中|居中对齐/.test(prompt)
          ? 'center'
          : ''
    if (align) {
      ops.push({ type: 'align', value: align })
      notes.push('图片' + { left: '左对齐', right: '右对齐', center: '居中' }[align])
    }
    return { ops, notes }
  }
  function recommendTableStyle(table, round = 0) {
    let rows = table?.rows ? Array.from(table.rows) : [],
      text = rows
        .map((row) =>
          Array.from(row.cells)
            .map((cell) => (cell.innerText || cell.textContent || '').trim())
            .join(' '),
        )
        .join(' '),
      items = rows
        .flatMap((row) =>
          Array.from(row.cells).map((cell) => (cell.innerText || cell.textContent || '').trim()),
        )
        .filter(Boolean),
      numeric = items.filter((x) => /^[¥￥$€]?[-+\d,.]+[%％万千]?$/.test(x)).length
    let choices, reason
    if (
      /金额|预算|财务|费用|销售|利润|收入|支出/.test(text) ||
      (items.length && numeric / items.length > 0.35)
    ) {
      choices = [
        ['slate', '数据灰蓝'],
        ['amber', '暖金数据'],
        ['stripe', '清晰条纹'],
      ]
      reason = '根据表格中的数据内容'
    } else if (/姓名|员工|入职|团队|人员|联系人/.test(text)) {
      choices = [
        ['teal', '清新青绿'],
        ['green', '清新绿'],
        ['indigo', '柔和靛蓝'],
      ]
      reason = '根据表格中的人员信息'
    } else if (/日期|时间|会议|项目|进度|计划|任务/.test(text)) {
      choices = [
        ['indigo', '柔和靛蓝'],
        ['blue', '蓝色标题'],
        ['teal', '清新青绿'],
      ]
      reason = '根据表格中的计划或进度信息'
    } else {
      choices = [
        ['indigo', '柔和靛蓝'],
        ['teal', '清新青绿'],
        ['amber', '暖金数据'],
        ['minimal', '简约留白'],
      ]
      reason = items.length ? '根据表格内容与结构' : '根据表格结构'
    }
    let [key, name] = choices[round % choices.length]
    return { key, name, reason }
  }
  function chineseTableOrdinal(value) {
    if (/^\d+$/.test(value)) return Number(value)
    let d = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }
    if (value === '十') return 10
    if (value.includes('十')) {
      let [a, b] = value.split('十')
      return (a ? d[a] || 0 : 1) * 10 + (b ? d[b] || 0 : 0)
    }
    return d[value] || 0
  }
  function tableInstructionPlan(prompt) {
    if (/(?:删除|合并|拆分)/.test(prompt)) return { ops: [], notes: [] }
    if (/表格样式|(?:样式|风格).{0,8}(?:表格|设为|改为|调整为|换成)/.test(prompt)) {
      let style = /蓝色标题|蓝色/.test(prompt)
        ? ['blue', '蓝色标题']
        : /隔行|斑马/.test(prompt)
          ? ['stripe', '隔行底色']
          : /清新绿|绿色/.test(prompt)
            ? ['green', '清新绿']
            : /商务灰|灰色/.test(prompt)
              ? ['gray', '商务灰']
              : /淡紫|紫色/.test(prompt)
                ? ['indigo', '淡紫']
                : /青绿/.test(prompt)
                  ? ['teal', '青绿']
                  : /暖橙|橙色/.test(prompt)
                    ? ['amber', '暖橙']
                    : /无边框/.test(prompt)
                      ? ['minimal', '无边框']
                      : /简约/.test(prompt)
                        ? ['simple', '简约']
                        : null
      return style
        ? { ops: [{ type: 'style', value: style[0] }], notes: ['应用“' + style[1] + '”表格样式'] }
        : { ops: [], notes: [] }
    }
    if (/智能美化|美化表格|美化一下/.test(prompt)) {
      let table = smartTableContext?.table,
        rec = recommendTableStyle(table, smartTableContext?.beautifyCount || 0)
      if (smartTableContext) smartTableContext.beautifyCount = (smartTableContext.beautifyCount || 0) + 1
      return {
        ops: [{ type: 'style', value: rec.key }],
        notes: [rec.reason + '，推荐“' + rec.name + '”样式'],
      }
    }
    let ops = [],
      notes = [],
      ordinal = prompt.match(/第\s*(\d{1,2}|[一二三四五六七八九十两]+)\s*([行列])/),
      targetIndex = ordinal ? chineseTableOrdinal(ordinal[1]) - 1 : null,
      scope = ordinal
        ? ordinal[2] === '列'
          ? 'columnIndex'
          : 'rowIndex'
        : /这一列|当前列|该列|这列|本列/.test(prompt)
          ? 'column'
          : /这一行|当前行|该行|这行|本行/.test(prompt)
            ? 'row'
            : /选中|所选/.test(prompt)
              ? 'selected'
              : /表头|首行/.test(prompt)
                ? 'header'
                : 'table'
    if (!ordinal && scope === 'table' && /列/.test(prompt) && smartTableContext?.table?.rows?.length) {
      let g = tableGrid(smartTableContext.table),
        header = Array.from(smartTableContext.table.rows[0].cells).find((cell) => {
          let t = (cell.innerText || cell.textContent || '').trim()
          return t.length >= 2 && prompt.includes(t)
        })
      if (header) {
        scope = 'columnIndex'
        targetIndex = g.origin.get(header)?.col ?? 0
      }
    }
    let scopeLabel = {
        column: '当前列',
        row: '当前行',
        selected: '所选单元格',
        header: '第一行',
        table: '整个表格',
        columnIndex: '第 ' + (targetIndex + 1) + ' 列',
        rowIndex: '第 ' + (targetIndex + 1) + ' 行',
      }[scope],
      hex = prompt.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/i),
      color = hex
        ? hex[0]
        : /[浅淡](?:蓝色|蓝)/.test(prompt)
          ? '#e8f0ff'
          : /[浅淡](?:灰色|灰)/.test(prompt)
            ? '#f2f3f5'
            : /[浅淡](?:绿色|绿)/.test(prompt)
              ? '#e5f5eb'
              : /[浅淡](?:红色|红|粉色|粉)/.test(prompt)
                ? '#ffe8e8'
                : /[浅淡](?:黄色|黄)/.test(prompt)
                  ? '#fff4d6'
                  : /[浅淡](?:紫色|紫)/.test(prompt)
                    ? '#f1eaff'
                    : /黑色|黑底/.test(prompt)
                      ? '#000000'
                      : /白色|白底/.test(prompt)
                        ? '#ffffff'
                        : /蓝色|蓝底/.test(prompt)
                          ? '#0a59f7'
                          : /绿色|绿底/.test(prompt)
                            ? '#159d68'
                            : /灰色|灰底/.test(prompt)
                              ? '#8a94a3'
                              : /红色|红底/.test(prompt)
                                ? '#e45454'
                                : /黄色|黄底/.test(prompt)
                                  ? '#f4ce45'
                                  : null
    if (/隔行|斑马/.test(prompt)) {
      ops.push({ type: 'style', value: 'stripe' })
      notes.push('应用隔行底色')
    }
    let border = /描边|边框|边线/.test(prompt),
      fill = /底色|背景|填充|蓝底|黑底|白底|红底|绿底|黄底|灰底/.test(prompt)
    if (color && border) {
      ops.push({ type: 'border', scope, index: targetIndex, value: color })
      notes.push(scopeLabel + '描边改为 ' + color)
    }
    let textColor =
      /文字颜色|字体颜色|文本颜色|(?:文字|字体|文本).{0,8}(?:改|变|设).{0,8}色/.test(prompt) &&
      !/文字背景|字体背景|文本背景/.test(prompt)
    if (color && textColor) {
      ops.push({ type: 'textColor', scope, index: targetIndex, value: color })
      notes.push(scopeLabel + '文字颜色改为 ' + color)
    } else if (color && (fill || !border)) {
      ops.push({ type: 'fill', scope, index: targetIndex, value: color })
      notes.push(scopeLabel + '底色改为 ' + color)
    }
    if (/加粗|粗体/.test(prompt)) {
      let normal = /取消加粗|不加粗|取消粗体/.test(prompt)
      ops.push({ type: 'bold', scope, index: targetIndex, value: normal ? 'normal' : '700' })
      notes.push(scopeLabel + (normal ? '取消加粗' : '文字加粗'))
    }
    let align = /垂直居中|上下居中/.test(prompt)
      ? 'middle'
      : /顶部对齐|靠上对齐/.test(prompt)
        ? 'top'
        : /底部对齐|靠下对齐/.test(prompt)
          ? 'bottom'
          : /左对齐|靠左|居左/.test(prompt)
            ? 'left'
            : /右对齐|靠右|居右/.test(prompt)
              ? 'right'
              : /居中/.test(prompt)
                ? 'center'
                : ''
    if (align) {
      ops.push({ type: 'align', scope, index: targetIndex, value: align })
      notes.push(
        scopeLabel +
          '内容' +
          {
            left: '左对齐',
            right: '右对齐',
            center: '水平居中',
            top: '顶部对齐',
            middle: '垂直居中',
            bottom: '底部对齐',
          }[align],
      )
    }
    let tableFitNegated =
        /(?:不要|不用|无需|不必|不需要|别|禁止)[^，,。；;\n]{0,8}(?:自适应|适应|填满|铺满|撑满|占满|填充|扩展|拉伸(?:到|至)|跟随)/.test(
          prompt,
        ),
      tableFitVerb =
        '(?:填满|铺满|撑满|占满|充满|填充|铺开|扩展到|拉伸到|适应|匹配|贴合|跟随|同宽|一样宽|等宽)',
      tableFitArea = '(?:写邮件|写信|撰写|邮件|编辑|正文|窗口|页面|屏幕|版面|宽度|区域)',
      tableWantsFit =
        !tableFitNegated &&
        (/自适应|适应正文|自适应宽度/.test(prompt) ||
          new RegExp(tableFitVerb + '.{0,24}' + tableFitArea).test(prompt) ||
          new RegExp(tableFitArea + '.{0,24}' + tableFitVerb).test(prompt) ||
          /(?:表格|表).{0,10}(?:全宽|填满|铺满|撑满|占满|充满)(?:\s*$|[，,。；;])/.test(prompt) ||
          /(?:表格|表).{0,12}宽度.{0,18}(?:和|与|跟|等于|匹配).{0,12}(?:正文|窗口|编辑|邮件).{0,12}(?:一致|相同|一样|宽)?/.test(
            prompt,
          ))
    if (tableWantsFit) {
      ops.push({ type: 'fit' })
      notes.push('将表格宽度自适应到正文区域')
    }
    let font = prompt.match(/(?:字号|字体大小)(?:调整为|设置为|设为|改为|为|是)?\s*(\d{1,2})/)
    if (font) {
      ops.push({
        type: 'font',
        scope,
        index: targetIndex,
        value: Math.max(8, Math.min(72, Number(font[1]))),
      })
      notes.push(scopeLabel + '字号调整为 ' + font[1])
    }
    if (/添加|增加|插入|新增/.test(prompt)) {
      let unit = prompt.match(/(?:添加|增加|插入|新增)\s*(?:\d{1,2}|一|二|两|三)?\s*([行列])/),
        kind = unit
          ? unit[1] === '列'
            ? 'column'
            : 'row'
          : /列/.test(prompt)
            ? 'column'
            : /行/.test(prompt)
              ? 'row'
              : null
      if (kind) {
        let n = prompt.match(/(?:添加|增加|插入|新增)\s*(\d{1,2}|一|二|两|三)?\s*[行列]/),
          nums = { 一: 1, 二: 2, 两: 2, 三: 3 },
          count = n && n[1] ? nums[n[1]] || Number(n[1]) || 1 : 1
        count = Math.max(1, Math.min(count, 10))
        let before = /上方|上面|之前|前面|左侧|左边/.test(prompt)
        ops.push({ type: 'insert', kind, count, before })
        notes.push(
          (before ? (kind === 'row' ? '上方' : '左侧') : kind === 'row' ? '下方' : '右侧') +
            '增加 ' +
            count +
            (kind === 'row' ? ' 行' : ' 列'),
        )
      }
    }
    return { ops, notes }
  }
  function isSmartObjectQuestion(prompt) {
    return /(?:什么意思|是什么|有什么|哪些|有何|为什么|如何|怎么|怎样|介绍|解释|区别|作用|能做什么|能不能介绍|可以介绍)/.test(
      prompt,
    )
  }
  function smartObjectAnswer(prompt) {
    if (smartImageContext) {
      if (/压缩/.test(prompt))
        return '图片压缩会尝试减小文件体积；您可以使用图片工具栏中的智能压缩按钮。'
      if (/自适应|铺满|宽度|填满/.test(prompt))
        return '图片自适应会按正文区域宽度调整图片，并保持原始比例。'
      if (/裁切|圆形/.test(prompt))
        return '裁切用于调整图片可见范围；您可以指定正方形、圆形或使用裁切工具。'
      return '您可以描述想要的图片调整，例如“铺满正文宽度”或“裁切为圆形”。'
    }
    if (/自适应|铺满|宽度|填满/.test(prompt))
      return '表格自适应会调整表格宽度以适应正文区域，不会修改表格中的内容。'
    if (/填充|颜色|底色/.test(prompt))
      return '您可以选择单元格、行或列，然后描述需要修改的文字颜色或底色。'
    return '您可以描述想要的表格调整，例如“将当前列底色改为浅蓝色”或“填满正文宽度”。'
  }
  function showSmartObjectMessage(message) {
    smartActionPlan = null
    smartUnsupported = true
    smartInfoOnly = true
    smartAutoApplied = false
    startSmartStream(message, '正在理解您的问题…')
  }
  function showSmartActionUndo(message, expectedKey) {
    toast(message)
    let box = $('#toast')
    if (!expectedKey) return
    box.classList.add('has-undo')
    let button = document.createElement('button')
    button.type = 'button'
    button.className = 'smart-toast-undo'
    button.textContent = '撤销'
    button.onclick = () => {
      commitComposeHistory()
      if (composeHistory[composeHistoryIndex]?.key !== expectedKey) {
        toast('内容已发生变化，可使用 Ctrl+Z 撤销')
        return
      }
      stepComposeHistory(-1)
      toast('已撤销调整')
    }
    box.appendChild(button)
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => box.classList.remove('show', 'has-undo'), 5000)
  }
  function restoreSmartTableSelection(context) {
    let table = context?.table
    if (!table || !$('#bodyInput').contains(table)) return
    let cells = (context.cells || []).filter((cell) => table.contains(cell)),
      anchor =
        context.anchorCell && table.contains(context.anchorCell)
          ? context.anchorCell
          : cells[0] || table.rows?.[0]?.cells?.[0]
    if (!anchor) return
    activeTable = table
    activeTableCell = anchor
    tableAnchor = anchor
    tableSelectionMode = context.mode || 'cell'
    updateTableMarks(cells.length ? cells : [anchor])
    tableToolbar.hidden = false
    requestAnimationFrame(positionTableToolbar)
  }
  function startSmartAutoAction(plan) {
    cancelSmartTimers()
    let run = smartRunToken,
      kind = smartImageContext ? 'image' : 'table',
      tableContext = smartTableContext
    smartActionPlan = plan
    smartUnsupported = false
    smartInfoOnly = false
    smartAutoApplied = false
    smartHasResult = false
    smartPhase = 'generating'
    smartThinking = true
    $('#smartResultPanel').hidden = true
    $('#smartPresetMenu').hidden = true
    $('#smartAdjustMenu').hidden = true
    $('#smartGeneratingText').textContent = '正在调整中...'
    syncSmartControls()
    positionSmartWrite()
    smartThinkingTimers.push(
      setTimeout(() => {
        if (run !== smartRunToken) return
        smartThinking = false
        if (!composeHistoryReady) {
          smartPhase = 'complete'
          showSmartObjectMessage('编辑器尚未准备好，请重新选择图片或表格后再试。')
          return
        }
        if (
          kind === 'table' &&
          plan.ops.some((op) => ['row', 'column', 'selected'].includes(op.scope)) &&
          !(tableContext?.cells || []).some((cell) => tableContext.table.contains(cell))
        ) {
          smartPhase = 'complete'
          showSmartObjectMessage('请先选择需要调整的单元格、行或列，再重新输入指令。')
          return
        }
        commitComposeHistory()
        let before = composeHistory[composeHistoryIndex]?.key || '',
          success = false,
          reason = ''
        try {
          success = applySmartActionPlan()
          if (!success)
            reason = $('#toast').textContent || '调整未完成，请检查操作对象或修改指令后重试。'
        } catch (error) {
          reason = '调整未完成，请检查图片或表格后重试。'
        }
        if (!success) {
          smartPhase = 'complete'
          showSmartObjectMessage(reason)
          return
        }
        commitComposeHistory()
        let current = composeHistory[composeHistoryIndex]?.key || '',
          changed = !!current && current !== before
        smartPhase = 'complete'
        smartAutoApplied = true
        closeSmartWrite(false)
        if (kind === 'table') restoreSmartTableSelection(tableContext)
        resetSmartWrite()
        showSmartActionUndo(
          changed
            ? kind === 'image'
              ? '图片已调整'
              : '表格已调整'
            : kind === 'image'
              ? '图片无需调整'
              : '表格已是该状态',
          changed ? current : null,
        )
      }, 1800),
    )
  }
  function generateSmartDraft() {
    let prompt = $('#smartWriteInput').value.trim()
    if (!prompt) return
    smartActionPlan = null
    smartUnsupported = false
    smartInfoOnly = false
    smartAutoApplied = false
    let text, stage
    if (smartImageContext || smartTableContext) {
      if (isSmartObjectQuestion(prompt)) {
        showSmartObjectMessage(smartObjectAnswer(prompt))
        return
      }
      if (smartTableContext && /^(总结表格|表格总结)$/.test(prompt)) {
        text = makeSmartTableSummary(smartTableContext.table)
        stage = '正在读取并整理表格内容…'
        startSmartStream(text, stage)
        return
      }
      if (/删除|移除|合并|拆分/.test(prompt)) {
        showSmartObjectMessage('请先明确选择需要操作的范围，再使用悬浮工具栏完成删除、合并或拆分。')
        return
      }
      if (/美化|好看|漂亮|优化样式/.test(prompt)) {
        showSmartObjectMessage(
          smartImageContext
            ? '请描述具体图片效果，例如尺寸、裁切形状或对齐方式。'
            : '请选择具体表格样式，或描述希望调整的颜色、边框等细节。',
        )
        return
      }
      if (
        /(?:不要|不用|无需|不必|不需要|别|禁止)[^，,。；;\n]{0,6}(?:压缩|裁切|旋转|加粗|居中|对齐)/.test(
          prompt,
        )
      ) {
        showSmartObjectMessage('请描述希望保留或调整的具体效果，我不会执行被否定的操作。')
        return
      }
      let plan = smartImageContext ? imageInstructionPlan(prompt) : tableInstructionPlan(prompt)
      if (!plan.ops.length) {
        showSmartObjectMessage(
          smartImageContext
            ? '暂未理解具体调整。可以试试“铺满正文宽度”“裁切为圆形”或“旋转90度”。'
            : '暂未理解具体调整。可以试试“填满正文区域”或“当前列底色改为浅蓝色”。',
        )
        return
      }
      let extra = prompt.replace(
        /(?:并且|并|且|同时)?\s*(?:保持|保留)(?:图片|表格)?(?:原始)?(?:比例|内容不变|原有内容)/g,
        '',
      )
      if (plan.ops.length > 1 || /(?:并且|并|且|然后|同时|以及|顺便|再将|再把)/.test(extra)) {
        showSmartObjectMessage('为了准确应用，请一次描述一个具体调整。')
        return
      }
      if (
        smartTableContext &&
        plan.ops.some((op) => op.scope === 'table') &&
        /(?:某一|某些|某|几|两|多|部分|若干)\s*(?:个)?(?:行|列|单元格)/.test(prompt) &&
        !/(?:选中|所选|当前|这一|该|第)/.test(prompt)
      ) {
        showSmartObjectMessage('请先选择需要调整的单元格、行或列，再重新输入指令。')
        return
      }
      startSmartAutoAction(plan)
      return
    }
    stage = smartEditRange
      ? `正在根据选中文字${smartPresetName || '调整内容'}…`
      : smartReplyContext
        ? smartPresetName && smartPresetName !== '基于原邮件生成回复'
          ? `正在结合原邮件和「${smartPresetName}」方向…`
          : '正在阅读当前邮件内容…'
        : smartPresetName
          ? `正在参考「${smartPresetName}」模板…`
          : '正在梳理邮件结构…'
    text = smartEditRange
      ? makeSmartEditText(smartEditSource, prompt)
      : smartReplyContext
        ? makeSmartReplyText(prompt)
        : makeSmartDemoText(prompt)
    startSmartStream(text, stage)
  }
  function tablePlanCells(context, scope, index) {
    let grid = tableGrid(context.table).grid
    if (scope === 'columnIndex') return [...new Set(grid.map((row) => row[index]).filter(Boolean))]
    if (scope === 'rowIndex') return [...new Set((grid[index] || []).filter(Boolean))]
    if (scope === 'selected') return context.cells.filter((cell) => context.table.contains(cell))
    if (scope === 'column') return [...new Set(grid.map((row) => row[context.col]).filter(Boolean))]
    if (scope === 'row') return [...new Set((grid[context.row] || []).filter(Boolean))]
    if (scope === 'header') return [...new Set((grid[0] || []).filter(Boolean))]
    return [...new Set(grid.flat().filter(Boolean))]
  }
  function applySmartActionPlan() {
    let plan = smartActionPlan
    if (!plan) return false
    if (smartImageContext) {
      let image = smartImageContext.image
      if (!$('#bodyInput').contains(image)) {
        toast('原图片已不存在')
        return false
      }
      if (selectedImage && selectedImage !== image) selectedImage.classList.remove('image-selected')
      selectedImage = image
      rememberImage(image)
      image.classList.add('image-selected')
      if (plan.ops.some((op) => op.type === 'compress') && !$('#imageCompress').onclick()) return false
      if (plan.ops.some((op) => op.type === 'squareCrop')) {
        try {
          let canvas = imageCanvas(image, 1)
          image.onload = () => {
            if (selectedImage === image) positionImageToolbar()
          }
          image.src = canvas.toDataURL('image/png')
        } catch (e) {
          toast('无法裁切该图片，请使用本地图片')
          return false
        }
      }
      for (const op of plan.ops) {
        if (op.type === 'circle') {
          let w = Math.min(image.getBoundingClientRect().width || image.naturalWidth, 600)
          image.style.width = w + 'px'
          image.style.height = w + 'px'
          image.style.maxWidth = '100%'
          image.style.objectFit = 'cover'
          image.style.borderRadius = '50%'
        } else if (op.type === 'radius') image.style.borderRadius = op.value + 'px'
        else if (op.type === 'fit') {
          image.style.width = '100%'
          image.style.maxWidth = '100%'
          image.style.height = 'auto'
        } else if (op.type === 'size') {
          image.style.width = op.width ? op.width + 'px' : 'auto'
          image.style.height = op.height ? op.height + 'px' : 'auto'
          image.style.maxWidth = '100%'
          if (op.width && op.height) image.style.objectFit = 'contain'
        } else if (op.type === 'percent') {
          image.style.width = Math.round((image.naturalWidth * op.value) / 100) + 'px'
          image.style.maxWidth = '100%'
          image.style.height = plan.ops.some((x) => x.type === 'circle') ? image.style.width : 'auto'
        } else if (op.type === 'gray') image.style.filter = 'grayscale(100%)'
        else if (op.type === 'rotate') {
          let state = imageOriginals.get(image)
          state.angle = (state.angle + op.value) % 360
          image.style.transform = state.angle ? 'rotate(' + state.angle + 'deg)' : ''
          image.style.transformOrigin = 'center'
        } else if (op.type === 'reset') {
          $('#imageReset').onclick()
        } else if (op.type === 'align') {
          let link = image.parentElement?.tagName === 'A' ? image.parentElement : null
          if (link) link.style.display = 'block'
          image.style.display = 'block'
          image.style.marginLeft = op.value === 'left' ? '0' : 'auto'
          image.style.marginRight = op.value === 'right' ? '0' : 'auto'
        }
      }
      imageToolbar.hidden = false
      requestAnimationFrame(positionImageToolbar)
      if (plan.ops.some((op) => op.type !== 'compress')) toast('图片调整已应用')
      return true
    }
    if (smartTableContext) {
      let context = smartTableContext,
        table = context.table
      if (!$('#bodyInput').contains(table)) {
        toast('原表格已不存在')
        return false
      }
      let inserts = plan.ops.filter((op) => op.type === 'insert')
      if (plan.ops.some((op) => op.scope && !tablePlanCells(context, op.scope, op.index).length)) {
        toast('指定的行列或单元格不存在，请重新描述')
        return false
      }
      if (inserts.length && tableHasSpans(table)) {
        toast('请先拆分合并单元格，再插入行列')
        return false
      }
      let addRows = inserts.filter((op) => op.kind === 'row').reduce((n, x) => n + x.count, 0),
        addCols = inserts.filter((op) => op.kind === 'column').reduce((n, x) => n + x.count, 0),
        grid = tableGrid(table).grid,
        cols = Math.max(0, ...grid.map((r) => r.length))
      if (table.rows.length + addRows > 30 || cols + addCols > 20) {
        toast('将超过 Demo 的表格行列上限')
        return false
      }
      for (const op of plan.ops) {
        if (op.type === 'style') applyTableStyle(table, op.value)
        else if (op.type === 'fit') {
          table.style.width = '100%'
          table.style.maxWidth = '100%'
          table.style.tableLayout = 'auto'
        } else if (op.type === 'insert') {
          let g = tableGrid(table),
            width = Math.max(0, ...g.grid.map((r) => r.length))
          if (op.kind === 'row') {
            let index = Math.min(g.rows.length, context.row + (op.before ? 0 : 1))
            for (let n = 0; n < op.count; n++) {
              let row = table.insertRow(index + n)
              for (let col = 0; col < width; col++) {
                let cell = row.insertCell()
                cell.innerHTML = '<br>'
              }
            }
          } else {
            let index = Math.min(width, context.col + (op.before ? 0 : 1))
            for (const row of g.rows)
              for (let n = 0; n < op.count; n++) {
                let cell = row.insertCell(Math.min(index + n, row.cells.length))
                cell.innerHTML = '<br>'
              }
          }
        } else {
          let cells = tablePlanCells(context, op.scope || 'table', op.index)
          if (!cells.length) {
            toast('原选区已变化，请重新选择')
            return false
          }
          cells.forEach((cell) => {
            if (op.type === 'fill') cell.style.backgroundColor = op.value
            else if (op.type === 'textColor') cell.style.color = op.value
            else if (op.type === 'border') {
              cell.style.borderStyle = 'solid'
              cell.style.borderWidth = '1px'
              cell.style.borderColor = op.value
            } else if (op.type === 'bold') cell.style.fontWeight = op.value || '700'
            else if (op.type === 'align') {
              if (['top', 'middle', 'bottom'].includes(op.value)) cell.style.verticalAlign = op.value
              else cell.style.textAlign = op.value
            } else if (op.type === 'center') cell.style.textAlign = 'center'
            else if (op.type === 'font') cell.style.fontSize = op.value + 'px'
          })
        }
      }
      toast('表格调整已应用')
      return true
    }
    return false
  }
  function handleSmartSend() {
    if (smartPhase === 'generating') pauseSmartDraft()
    else generateSmartDraft()
  }
  function adjustSmartDemoText(text, kind) {
    let clean = text.trim()
    if (!clean) return clean
    if (kind === '缩写') {
      let lines = clean
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean)
      return lines.length > 3
        ? lines.slice(0, 3).join('\n\n')
        : clean.length > 100
          ? clean.slice(0, 100) + '…'
          : clean
    }
    if (kind === '扩写') return clean + '\n\n补充说明：\n【请补充背景、具体安排或所需支持】'
    if (kind === '更正式')
      return clean
        .replace(/大家好/g, '各位同事，您好')
        .replace(/你好/g, '您好')
        .replace(/谢谢！/g, '感谢您的支持与配合。')
    if (kind === '更专业')
      return (
        '各位同事，大家好：\n\n现就相关事项说明如下：\n\n' + clean.replace(/^各位同事，大家好：\s*/, '')
      )
    if (kind === '简单易懂')
      return clean
        .replace(/现就/g, '关于')
        .replace(/相关安排如下/g, '安排如下')
        .replace(/及时反馈/g, '告诉我')
    if (kind === '口语化')
      return clean
        .replace(/各位同事，大家好/g, '大家好')
        .replace(/现就/g, '关于')
        .replace(/烦请/g, '麻烦')
        .replace(/感谢支持/g, '谢谢支持')
    if (kind === '友好') return clean + '\n\n感谢大家的支持与配合，期待与你们一起推进！'
    return clean
  }
  const selectionToolbar = $('#selectionToolbar')
  let floatingSelection = null,
    selectionToolbarFrame = 0
  function fullBodyRange(editor, range) {
    // Native Select All may leave empty leading/trailing blocks outside the range.
    const edge = document.createRange()
    const empty = () =>
      !edge.toString().replace(/[\s\u200b\ufeff]/g, '') &&
      !edge.cloneContents().querySelector('img,hr,video,[data-attachment],.demo-file')
    edge.selectNodeContents(editor)
    edge.setEnd(range.startContainer, range.startOffset)
    if (!empty()) return false
    edge.selectNodeContents(editor)
    edge.setStart(range.endContainer, range.endOffset)
    return empty()
  }
  function updateSelectionToolbar() {
    if (beautyState.phase !== 'idle') {
      selectionToolbar.hidden = true
      return
    }
    let selection = window.getSelection(),
      editor = $('#bodyInput')
    if (!$('#modal').classList.contains('open') || !$('#smartWritePanel').hidden) {
      selectionToolbar.hidden = true
      return
    }
    if (
      !selection.rangeCount ||
      selection.isCollapsed ||
      !editor.contains(selection.anchorNode) ||
      !editor.contains(selection.focusNode) ||
      !selection.toString().trim()
    ) {
      if (!selectionToolbar.contains(document.activeElement)) selectionToolbar.hidden = true
      return
    }
    if (typeof tableToolbar !== 'undefined') tableToolbar.hidden = true
    floatingSelection = selection.getRangeAt(0).cloneRange()
    const current = selection.anchorNode
    const element = current.nodeType === 1 ? current : current.parentElement
    $('#selectionBlock').value = element.closest('h1,h2,h3,h4,h5,h6')?.localName || 'p'
    const px = Math.round(parseFloat(getComputedStyle(element).fontSize))
    if (px >= 10 && px <= 48) $('#selectionSize').value = String(px)
    const area = document.querySelector('.editor-area').getBoundingClientRect()
    const topEdge = Math.max(8, area.top),
      bottomEdge = Math.min(innerHeight - 8, area.bottom)
    const rects = Array.from(floatingSelection.getClientRects()).filter(
      (r) => r.width && r.height && r.bottom > topEdge && r.top < bottomEdge,
    )
    if (!rects.length) {
      selectionToolbar.hidden = true
      return
    }
    const first = rects[0],
      last = rects.at(-1)
    selectionToolbar.hidden = false
    const box = selectionToolbar.getBoundingClientRect(),
      left = Math.max(8, Math.min(first.left, innerWidth - box.width - 8))
    let top = last.bottom + 8
    if (top + box.height > bottomEdge)
      top =
        first.top - box.height - 8 >= topEdge ? first.top - box.height - 8 : bottomEdge - box.height - 6
    selectionToolbar.style.left = left + 'px'
    selectionToolbar.style.top = Math.max(8, top) + 'px'
  }
  document.addEventListener('selectionchange', () => {
    if (selectionToolbarFrame) cancelAnimationFrame(selectionToolbarFrame)
    selectionToolbarFrame = requestAnimationFrame(() => {
      selectionToolbarFrame = 0
      updateSelectionToolbar()
    })
  })
  selectionToolbar.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) e.preventDefault()
  })
  document.addEventListener('mousedown', (e) => {
    if (
      !selectionToolbar.hidden &&
      !selectionToolbar.contains(e.target) &&
      !choices.contains(e.target) &&
      !beautyMenu.contains(e.target) &&
      !$('#bodyInput').contains(e.target)
    )
      selectionToolbar.hidden = true
  })
  function runFloatingCommand(command, value = null) {
    if (!floatingSelection) return
    savedRange = floatingSelection.cloneRange()
    runCommand(command, value)
    let sel = window.getSelection()
    if (sel.rangeCount && !sel.isCollapsed) floatingSelection = sel.getRangeAt(0).cloneRange()
  }
  $('#selectionBlock').onchange = (e) => runFloatingCommand('formatBlock', e.target.value)
  $('#selectionSize').onchange = (e) => {
    if (floatingSelection) savedRange = floatingSelection.cloneRange()
    applyTextSize(e.target.value)
    if (savedRange) floatingSelection = savedRange.cloneRange()
  }
  $('#selectionSmartEdit').onclick = () => {
    if (!floatingSelection || !floatingSelection.toString().trim()) return
    let range = floatingSelection.cloneRange(),
      source = range.toString()
    resetSmartWrite()
    smartEditRange = range
    smartEditSource = source
    quickInsertRange = range.cloneRange()
    selectionToolbar.hidden = true
    openSmartWrite(true, true)
    $('#smartPresetMenu').scrollTop = 0
    syncSmartControls()
  }
  document.querySelector('.editor-area').addEventListener('scroll', () => {
    if (!selectionToolbar.hidden) updateSelectionToolbar()
  })
  window.addEventListener('resize', () => {
    if (!selectionToolbar.hidden) updateSelectionToolbar()
  })
  $('#aiWrite').onmousedown = (e) => e.preventDefault()
  $('#aiWrite').onclick = (e) => {
    e.stopPropagation()
    openSmartWrite(false)
  }
  $('#smartWriteInput').addEventListener('focus', () => {
    if (smartPanelResetting) return
    if (
      !smartImageContext &&
      !smartTableContext &&
      !$('#smartWriteInput').value.trim() &&
      !smartHasResult
    ) {
      smartPresetIndex = -1
      renderSmartPresets()
      $('#smartPresetMenu').hidden = false
      positionSmartWrite()
    }
  })
  $('#smartWriteInput').addEventListener('input', () => {
    if (smartPanelResetting) return
    if (
      smartPresetName &&
      !activeSmartPresets().some(
        (p) => p.name === smartPresetName && $('#smartWriteInput').value.startsWith(p.prompt),
      )
    )
      smartPresetName = ''
    updateSmartSend()
    $('#smartRegenerate').disabled = smartPhase === 'generating' || !$('#smartWriteInput').value.trim()
    smartPresetIndex = -1
    $('#smartPresetMenu').hidden =
      !!smartImageContext ||
      !!smartTableContext ||
      !!$('#smartWriteInput').value.trim() ||
      smartHasResult
    if (!$('#smartPresetMenu').hidden) renderSmartPresets()
    positionSmartWrite()
  })
  $('#smartWriteInput').addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      if (!$('#smartPresetMenu').hidden) {
        $('#smartPresetMenu').hidden = true
        positionSmartWrite()
      } else requestCloseSmartWrite()
      return
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      e.stopPropagation()
      handleSmartSend()
      return
    }
    if (!$('#smartPresetMenu').hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault()
      smartPresetIndex =
        smartPresetIndex < 0
          ? e.key === 'ArrowDown'
            ? 0
            : activeSmartPresets().length - 1
          : (smartPresetIndex + (e.key === 'ArrowDown' ? 1 : -1) + activeSmartPresets().length) %
            activeSmartPresets().length
      renderSmartPresets()
      $('#smartPresetMenu').querySelector('.smart-preset.active')?.scrollIntoView({ block: 'nearest' })
      return
    }
    if (!$('#smartPresetMenu').hidden && e.key === 'Enter' && !e.shiftKey && smartPresetIndex >= 0) {
      e.preventDefault()
      selectSmartPreset(smartPresetIndex)
    }
  })
  $('#smartPresetMenu').addEventListener('mousedown', (e) => e.preventDefault())
  $('#smartPresetMenu').addEventListener('click', (e) => {
    let btn = e.target.closest('[data-smart-preset]')
    if (btn) selectSmartPreset(Number(btn.dataset.smartPreset))
  })
  $('#smartWriteSend').onclick = handleSmartSend
  $('#smartRegenerate').onclick = generateSmartDraft
  $('#smartResultClose').onclick = requestCloseSmartWrite

  const SMART_TEXT_DISCARD_SEEN = 'coremail_smart_text_discard_seen_v1'
  let smartTextDiscardSeen = false
  try {
    smartTextDiscardSeen = localStorage.getItem(SMART_TEXT_DISCARD_SEEN) === '1'
  } catch (e) {}
  function discardSmartResult() {
    $('#smartDiscardConfirm').hidden = true
    closeSmartWrite(false)
    resetSmartWrite()
    updateSmartSend()
    if ($('#modal').classList.contains('open')) quickRestore()
  }
  function requestCloseSmartWrite() {
    if (smartImageContext && smartAutoApplied) {
      closeSmartWrite(false)
      resetSmartWrite()
      return
    }
    if (smartHasResult || smartPhase === 'generating') {
      let isText = !smartImageContext && !smartTableContext
      if (isText && smartTextDiscardSeen) {
        discardSmartResult()
        return
      }
      if (isText) {
        smartTextDiscardSeen = true
        try {
          localStorage.setItem(SMART_TEXT_DISCARD_SEEN, '1')
        } catch (e) {}
      }
      $('#smartDiscardConfirm').hidden = false
      $('#smartDiscardCancel').focus()
    } else closeSmartWrite(true)
  }
  $('#smartDiscardCancel').onclick = () => {
    $('#smartDiscardConfirm').hidden = true
    $('#smartWriteSend').focus()
  }
  $('#smartDiscardAccept').onclick = discardSmartResult
  $('#smartDiscardConfirm').addEventListener('click', (e) => {
    if (e.target === $('#smartDiscardConfirm')) {
      $('#smartDiscardConfirm').hidden = true
      $('#smartWriteSend').focus()
    }
  })
  $('#smartDiscardConfirm').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      $('#smartDiscardConfirm').hidden = true
      $('#smartWriteSend').focus()
    }
  })
  function renderSmartReplyDirections() {
    let menu = $('#smartDirectionSubmenu')
    menu.innerHTML = getSmartReplyPresets()
      .slice(1)
      .map(
        (p, i) =>
          `<button type="button" role="menuitem" data-smart-reply-direction="${i + 1}">${escapeHTML(p.name)}</button>`,
      )
      .join('')
  }
  function positionSmartDirectionMenu() {
    let wrap = $('#smartDirectionWrap')
    wrap.classList.toggle('open-left', wrap.getBoundingClientRect().right + 168 > innerWidth - 8)
  }
  $('#smartAdjust').onclick = () => {
    let menu = $('#smartAdjustMenu')
    menu.hidden = !menu.hidden
    $('#smartAdjust').setAttribute('aria-expanded', String(!menu.hidden))
    if (
      !menu.hidden &&
      smartReplyContext &&
      !smartEditRange &&
      !smartImageContext &&
      !smartTableContext
    ) {
      renderSmartReplyDirections()
      positionSmartDirectionMenu()
    } else {
      $('#smartDirectionWrap').classList.remove('open')
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'false')
    }
  }
  $('#smartDirectionWrap').addEventListener('mouseenter', () => {
    positionSmartDirectionMenu()
    $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'true')
  })
  $('#smartDirectionWrap').addEventListener('mouseleave', () => {
    if (!$('#smartDirectionWrap').classList.contains('open'))
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'false')
  })
  $('#smartChangeReplyDirection').onclick = () => {
    positionSmartDirectionMenu()
    let wrap = $('#smartDirectionWrap'),
      open = wrap.classList.toggle('open')
    $('#smartChangeReplyDirection').setAttribute('aria-expanded', String(open))
  }
  $('#smartDirectionWrap').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && e.target.id === 'smartChangeReplyDirection') {
      e.preventDefault()
      $('#smartDirectionWrap').classList.add('open')
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'true')
      $('#smartDirectionSubmenu').querySelector('button')?.focus()
    } else if (e.key === 'Escape' || e.key === 'ArrowLeft') {
      e.preventDefault()
      e.stopPropagation()
      $('#smartDirectionWrap').classList.remove('open')
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'false')
      $('#smartChangeReplyDirection').focus()
    }
  })
  $('#smartAdjustMenu').addEventListener('click', (e) => {
    let direction = e.target.closest('[data-smart-reply-direction]')
    if (direction) {
      $('#smartDirectionWrap').classList.remove('open')
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'false')
      selectSmartPreset(Number(direction.dataset.smartReplyDirection))
      return
    }
    let option = e.target.closest('[data-smart-adjust]')
    if (!option) return
    let text = $('#smartWriteResult').textContent
    startSmartStream(
      adjustSmartDemoText(text, option.dataset.smartAdjust),
      `正在按「${option.dataset.smartAdjust}」调整内容…`,
    )
  })
  document.addEventListener('mousedown', (e) => {
    if (!e.target.closest('.smart-adjust-wrap')) {
      $('#smartAdjustMenu').hidden = true
      $('#smartAdjust').setAttribute('aria-expanded', 'false')
      $('#smartDirectionWrap').classList.remove('open')
      $('#smartChangeReplyDirection').setAttribute('aria-expanded', 'false')
    }
  })
  for (const [id, rating] of [
    ['smartLike', 'like'],
    ['smartDislike', 'dislike'],
  ])
    $('#' + id).onclick = () => {
      smartFeedback = smartFeedback === rating ? null : rating
      if (smartFeedback)
        smartFeedbackHistory.push({
          rating: smartFeedback,
          prompt: $('#smartWriteInput').value,
          result: $('#smartWriteResult').textContent,
        })
      syncSmartControls()
      if (smartFeedback) toast('已记录反馈（演示）')
    }
  function applySmartResult(below = false, tableAbove = false) {
    if (!smartHasResult) return
    let text = $('#smartWriteResult').textContent
    if (!text.trim() || smartPhase === 'generating' || smartUnsupported) return
    if (smartActionPlan) {
      if (!applySmartActionPlan()) return
      closeSmartWrite(false)
      resetSmartWrite()
      return
    }
    let html = escapeHTML(text).replace(/\n/g, '<br>')
    if (smartTableContext && !smartActionPlan) {
      let table = smartTableContext.table
      if (!$('#bodyInput').contains(table)) {
        toast('原表格已不存在')
        return
      }
      let range = document.createRange()
      if (tableAbove) range.setStartBefore(table)
      else range.setStartAfter(table)
      range.collapse(true)
      quickInsertRange = range
      html = '<p>' + html + '</p>'
    }
    if (smartEditRange) {
      let editor = $('#bodyInput'),
        range = smartEditRange.cloneRange()
      if (!editor.contains(range.startContainer) || !editor.contains(range.endContainer)) {
        toast('原文已发生变化，请重新选择')
        return
      }
      if (below) {
        let node = range.endContainer,
          element = node.nodeType === 1 ? node : node.parentElement,
          block = element.closest('p,div,li,h1,h2,h3,h4,h5,h6,blockquote')
        if (block && block !== editor && editor.contains(block)) {
          range.setStartAfter(block)
          range.collapse(true)
          html = block.tagName === 'LI' ? '<li>' + html + '</li>' : '<p>' + html + '</p>'
        } else {
          if (node.nodeType === 3) {
            let end = node.data.indexOf('\n', range.endOffset)
            if (end >= 0) range.setStart(node, end)
            else range.setStart(node, node.data.length)
          } else range.collapse(false)
          range.collapse(true)
          html = '<br>' + html
        }
      }
      quickInsertRange = range
    }
    closeSmartWrite(false)
    quickInsert(html)
    resetSmartWrite()
  }
  $('#smartInsert').onclick = () => applySmartResult(false)
  $('#smartInsertBelow').onclick = () => applySmartResult(true)
  $('#smartTableAbove').onclick = () => applySmartResult(false, true)
  document.addEventListener('mousedown', (e) => {
    let panel = $('#smartWritePanel')
    if (
      !panel.hidden &&
      !panel.contains(e.target) &&
      !e.target.closest('#aiWrite') &&
      !$('#smartWriteInput').value.trim() &&
      !smartHasResult &&
      smartPhase !== 'generating'
    )
      closeSmartWrite(false)
  })
  window.addEventListener('resize', () => {
    if (!$('#smartWritePanel').hidden) positionSmartWrite()
  })

  // 正文图片的悬浮工具栏与快捷编辑。
  const imageToolbar = $('#imageToolbar'),
    imageAIMenu = $('#imageAIMenu'),
    imageSizeMenu = $('#imageSizeMenu'),
    imageCropPanel = $('#imageCropPanel'),
    imageOriginals = new WeakMap()
  let selectedImage = null
  let imageResizeActive = false,
    imageResizeDrag = null
  const imageResizeLayer = document.createElement('div')
  imageResizeLayer.className = 'image-resize-layer'
  imageResizeLayer.hidden = true
  imageResizeLayer.setAttribute('role', 'group')
  imageResizeLayer.setAttribute('aria-label', '调整图片大小')
  imageResizeLayer.innerHTML = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
    .map(
      (d) =>
        `<button type="button" class="image-resize-handle" data-dir="${d}" aria-label="调整图片大小，可用方向键" title="拖动调整大小"></button>`,
    )
    .join('')
  document.body.appendChild(imageResizeLayer)
  function positionImageHandles() {
    if (!isCurrentImage() || imageToolbar.hidden || !$('#modal').classList.contains('open')) {
      imageResizeLayer.hidden = true
      return
    }
    let r = selectedImage.getBoundingClientRect(),
      area = document.querySelector('.editor-area').getBoundingClientRect()
    if (
      !r.width ||
      !r.height ||
      r.bottom <= area.top ||
      r.top >= area.bottom ||
      r.right <= area.left ||
      r.left >= area.right
    ) {
      imageResizeLayer.hidden = true
      return
    }
    imageResizeLayer.hidden = false
    Object.assign(imageResizeLayer.style, {
      left: r.left + 'px',
      top: r.top + 'px',
      width: r.width + 'px',
      height: r.height + 'px',
    })
    let positions = {
      nw: [0, 0],
      n: [0.5, 0],
      ne: [1, 0],
      e: [1, 0.5],
      se: [1, 1],
      s: [0.5, 1],
      sw: [0, 1],
      w: [0, 0.5],
    }
    imageResizeLayer.querySelectorAll('.image-resize-handle').forEach((b) => {
      let xy = positions[b.dataset.dir],
        x = r.left + xy[0] * r.width,
        y = r.top + xy[1] * r.height
      b.style.left = xy[0] * 100 + '%'
      b.style.top = xy[1] * 100 + '%'
      b.hidden = x < area.left || x > area.right || y < area.top || y > area.bottom
    })
  }
  function imageResizeFactor(dir, dx, dy, w, h, minScale, maxScale) {
    let horizontal = dir.includes('e') ? dx / w : dir.includes('w') ? -dx / w : null,
      vertical = dir.includes('s') ? dy / h : dir.includes('n') ? -dy / h : null,
      change =
        horizontal === null
          ? vertical
          : vertical === null
            ? horizontal
            : Math.abs(horizontal) >= Math.abs(vertical)
              ? horizontal
              : vertical
    return Math.max(minScale, Math.min(maxScale, 1 + (change || 0)))
  }
  function updateImageResize(event) {
    let d = imageResizeDrag
    if (!d || event.pointerId !== d.pointerId || !isCurrentImage() || selectedImage !== d.image) return
    let scale = imageResizeFactor(
      d.dir,
      event.clientX - d.x,
      event.clientY - d.y,
      d.visualW,
      d.visualH,
      d.minScale,
      d.maxScale,
    )
    d.image.style.width = Math.round(d.width * scale) + 'px'
    d.image.style.height = d.fixedHeight ? Math.round(d.height * scale) + 'px' : 'auto'
    d.image.style.maxWidth = '100%'
    positionImageToolbar()
  }
  function endImageResize(cancel = false) {
    let d = imageResizeDrag
    if (!d) return
    if (cancel && d.image.isConnected) {
      if (d.style === null) d.image.removeAttribute('style')
      else d.image.setAttribute('style', d.style)
    }
    imageResizeDrag = null
    imageResizeActive = false
    document.body.classList.remove('image-resizing')
    if (d.handle.hasPointerCapture?.(d.pointerId)) d.handle.releasePointerCapture(d.pointerId)
    if (!cancel) commitComposeHistory()
    if (isCurrentImage()) positionImageToolbar()
  }
  imageResizeLayer.addEventListener('pointerdown', (e) => {
    let h = e.target.closest('.image-resize-handle')
    if (!h || e.button !== 0 || !isCurrentImage()) return
    e.preventDefault()
    e.stopPropagation()
    let image = selectedImage,
      rect = image.getBoundingClientRect(),
      width = image.offsetWidth || rect.width,
      height = image.offsetHeight || rect.height
    if (!width || !height || !rect.width || !rect.height) return
    commitComposeHistory()
    let host = image.closest('td,th') || $('#bodyInput'),
      hostStyle = getComputedStyle(host),
      available = Math.max(
        24,
        host.clientWidth -
          (parseFloat(hostStyle.paddingLeft) || 0) -
          (parseFloat(hostStyle.paddingRight) || 0),
      )
    imageResizeDrag = {
      image,
      handle: h,
      pointerId: e.pointerId,
      dir: h.dataset.dir,
      x: e.clientX,
      y: e.clientY,
      visualW: rect.width,
      visualH: rect.height,
      width,
      height,
      style: image.getAttribute('style'),
      fixedHeight: !!(
        (image.style.height && image.style.height !== 'auto') ||
        image.hasAttribute('height')
      ),
      minScale: Math.min(Math.max(24 / width, available / width), Math.max(24 / width, 24 / height)),
      maxScale: Math.max(24 / width, available / width),
    }
    imageResizeActive = true
    document.body.classList.add('image-resizing')
    h.setPointerCapture(e.pointerId)
  })
  imageResizeLayer.addEventListener('keydown', (e) => {
    if (
      !e.target.closest('.image-resize-handle') ||
      !isCurrentImage() ||
      !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)
    )
      return
    e.preventDefault()
    e.stopPropagation()
    let image = selectedImage,
      width = image.offsetWidth,
      height = image.offsetHeight
    if (!width || !height) return
    let host = image.closest('td,th') || $('#bodyInput'),
      style = getComputedStyle(host),
      maximum = Math.max(
        24,
        host.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0),
      ),
      step = e.shiftKey ? 10 : 2,
      change = ['ArrowRight', 'ArrowUp'].includes(e.key) ? step : -step,
      next = Math.max(
        Math.min(maximum, Math.max(24, (24 * width) / height)),
        Math.min(maximum, width + change),
      ),
      fixed = !!((image.style.height && image.style.height !== 'auto') || image.hasAttribute('height'))
    commitComposeHistory()
    image.style.width = Math.round(next) + 'px'
    image.style.height = fixed ? Math.round((height * next) / width) + 'px' : 'auto'
    image.style.maxWidth = '100%'
    commitComposeHistory()
    positionImageToolbar()
  })
  new ResizeObserver(() => {
    if (isCurrentImage() && !imageToolbar.hidden) positionImageToolbar()
  }).observe(document.querySelector('.editor-area'))
  imageResizeLayer.addEventListener('pointermove', updateImageResize)
  imageResizeLayer.addEventListener('pointerup', (e) => {
    if (imageResizeDrag && e.pointerId === imageResizeDrag.pointerId) endImageResize(false)
  })
  imageResizeLayer.addEventListener('pointercancel', (e) => {
    if (imageResizeDrag && e.pointerId === imageResizeDrag.pointerId) endImageResize(true)
  })
  document.addEventListener(
    'keydown',
    (e) => {
      if (imageResizeActive && e.key === 'Escape') {
        e.preventDefault()
        e.stopImmediatePropagation()
        endImageResize(true)
      }
    },
    true,
  )

  function rememberImage(img) {
    if (!imageOriginals.has(img))
      imageOriginals.set(img, {
        src: img.getAttribute('src'),
        style: img.getAttribute('style'),
        width: img.getAttribute('width'),
        height: img.getAttribute('height'),
        angle: 0,
      })
  }
  function clearImageSelection() {
    if (imageResizeActive) endImageResize(true)
    imageResizeLayer.hidden = true
    if (selectedImage) selectedImage.classList.remove('image-selected')
    selectedImage = null
    imageToolbar.hidden = true
    imageAIMenu.hidden = true
    imageSizeMenu.hidden = true
    $('#imageSize').setAttribute('aria-expanded', 'false')
    imageCropPanel.hidden = true
  }
  function isCurrentImage() {
    return !!selectedImage && $('#bodyInput').contains(selectedImage)
  }
  function positionImageToolbar() {
    if (!isCurrentImage()) {
      clearImageSelection()
      return
    }
    positionImageHandles()
    let imageRect = selectedImage.getBoundingClientRect(),
      box = imageToolbar.getBoundingClientRect(),
      x = Math.max(8, Math.min(imageRect.left, innerWidth - box.width - 8)),
      y = imageRect.bottom + 8
    if (y + box.height > innerHeight - 8) y = Math.max(8, imageRect.top - box.height - 8)
    imageToolbar.style.left = x + 'px'
    imageToolbar.style.top = y + 'px'
    for (const [menu, id] of [
      [imageAIMenu, 'imageAI'],
      [imageSizeMenu, 'imageSize'],
    ]) {
      if (menu.hidden) continue
      let anchor = $('#' + id).getBoundingClientRect(),
        box = menu.getBoundingClientRect()
      menu.style.left = Math.max(8, Math.min(anchor.left, innerWidth - box.width - 8)) + 'px'
      menu.style.top =
        (anchor.bottom + 6 + box.height > innerHeight - 8
          ? Math.max(8, anchor.top - box.height - 6)
          : anchor.bottom + 6) + 'px'
    }
  }
  $('#bodyInput').addEventListener('click', (e) => {
    let img = e.target.closest('img')
    if (!img || !$('#bodyInput').contains(img)) return
    e.preventDefault()
    if (selectedImage && selectedImage !== img) selectedImage.classList.remove('image-selected')
    selectedImage = img
    rememberImage(img)
    img.classList.add('image-selected')
    $('#selectionToolbar').hidden = true
    imageAIMenu.hidden = true
    imageSizeMenu.hidden = true
    $('#imageSize').setAttribute('aria-expanded', 'false')
    imageToolbar.hidden = false
    positionImageToolbar()
  })
  imageToolbar.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) e.preventDefault()
    if (!e.target.closest('#imageSize')) {
      imageSizeMenu.hidden = true
      $('#imageSize').setAttribute('aria-expanded', 'false')
    }
  })
  imageToolbar.addEventListener('click', (e) => {
    if (!e.target.closest('#imageSize')) {
      imageSizeMenu.hidden = true
      $('#imageSize').setAttribute('aria-expanded', 'false')
    }
  })
  imageToolbar.addEventListener('change', () => {
    imageSizeMenu.hidden = true
    $('#imageSize').setAttribute('aria-expanded', 'false')
  })
  document.addEventListener('mousedown', (e) => {
    if (!selectedImage) return
    if (
      imageResizeLayer.contains(e.target) ||
      imageToolbar.contains(e.target) ||
      imageAIMenu.contains(e.target) ||
      imageSizeMenu.contains(e.target) ||
      imageCropPanel.contains(e.target) ||
      e.target.closest('#smartWritePanel') ||
      e.target.closest('#smartDiscardConfirm') ||
      e.target === selectedImage ||
      e.target.closest('#imageInput')
    )
      return
    clearImageSelection()
  })
  document.querySelector('.editor-area').addEventListener('scroll', () => {
    if (!imageToolbar.hidden) positionImageToolbar()
  })
  window.addEventListener('resize', () => {
    if (!imageToolbar.hidden) positionImageToolbar()
  })
  $('#imageAI').onclick = () => {
    if (!isCurrentImage()) return
    let image = selectedImage,
      range = document.createRange()
    range.selectNode(image)
    imageAIMenu.hidden = true
    imageSizeMenu.hidden = true
    imageToolbar.hidden = true
    imageResizeLayer.hidden = true
    $('#imageSize').setAttribute('aria-expanded', 'false')
    resetSmartWrite()
    smartImageContext = { image }
    quickInsertRange = range
    openSmartWrite(true, true)
    syncSmartControls()
  }
  $('#imageSize').onclick = () => {
    if (!isCurrentImage()) return
    imageAIMenu.hidden = true
    imageSizeMenu.hidden = !imageSizeMenu.hidden
    $('#imageSize').setAttribute('aria-expanded', String(!imageSizeMenu.hidden))
    positionImageToolbar()
  }
  $('#imageRotate').onclick = () => {
    if (!isCurrentImage()) return
    let state = imageOriginals.get(selectedImage)
    state.angle = (state.angle + 90) % 360
    let original = state.style || ''
    selectedImage.style.transform = state.angle ? 'rotate(' + state.angle + 'deg)' : ''
    selectedImage.style.transformOrigin = 'center'
    imageAIMenu.hidden = true
    positionImageToolbar()
  }
  $('#imageReset').onclick = () => {
    if (!isCurrentImage()) return
    let image = selectedImage,
      state = imageOriginals.get(image)
    image.setAttribute('src', state.src)
    for (const key of ['style', 'width', 'height']) {
      if (state[key] === null) image.removeAttribute(key)
      else image.setAttribute(key, state[key])
    }
    state.angle = 0
    imageAIMenu.hidden = true
    image.onload = () => {
      if (image === selectedImage) positionImageToolbar()
    }
    positionImageToolbar()
    toast('已恢复图片原始状态')
  }
  $('#imageDownload').onclick = () => {
    if (!isCurrentImage()) return
    let a = document.createElement('a')
    a.href = selectedImage.currentSrc || selectedImage.src
    let source = selectedImage.getAttribute('src') || '',
      ext =
        /^data:image\/(png|jpeg|webp|gif|svg\+xml)/i
          .exec(source)?.[1]
          ?.replace('jpeg', 'jpg')
          .replace('svg+xml', 'svg') || 'png'
    a.download = '邮件图片.' + ext
    document.body.appendChild(a)
    a.click()
    a.remove()
    imageAIMenu.hidden = true
  }
  $('#imageAlign').onchange = (e) => {
    if (!isCurrentImage()) return
    let value = e.target.value
    if (!value) return
    let image = selectedImage,
      link = image.parentElement?.tagName === 'A' ? image.parentElement : null
    if (link) link.style.display = 'block'
    image.style.display = 'block'
    image.style.marginLeft = value === 'left' ? '0' : 'auto'
    image.style.marginRight = value === 'right' ? '0' : 'auto'
    e.target.value = ''
    imageAIMenu.hidden = true
    requestAnimationFrame(positionImageToolbar)
  }
  $('#imageLink').onclick = () => {
    if (!isCurrentImage()) return
    let image = selectedImage,
      link = image.parentElement?.tagName === 'A' ? image.parentElement : null,
      value = prompt('请输入图片链接地址', link?.getAttribute('href') || 'https://')
    if (value === null) return
    value = value.trim()
    if (!value) {
      if (link) {
        link.replaceWith(image)
      }
      toast('已移除图片链接')
      return
    }
    if (!/^https?:\/\//i.test(value)) {
      toast('请输入以 http:// 或 https:// 开头的链接')
      return
    }
    if (!link) {
      link = document.createElement('a')
      image.parentNode.insertBefore(link, image)
      link.appendChild(image)
    }
    link.href = value
    toast('已设置图片链接')
    positionImageToolbar()
  }
  $('#imageDelete').onclick = () => {
    if (!isCurrentImage()) return
    let image = selectedImage,
      parent = image.parentElement
    if (parent?.tagName === 'A' && parent.childNodes.length === 1) parent.remove()
    else image.remove()
    clearImageSelection()
    updateEditorPrompt()
  }
  function imageCanvas(img, ratio) {
    if (!img.complete || !img.naturalWidth || !img.naturalHeight) throw Error('图片尚未加载完成')
    let width = img.naturalWidth,
      height = img.naturalHeight,
      x = 0,
      y = 0
    if (ratio) {
      if (width / height > ratio) {
        let w = Math.max(1, Math.round(height * ratio))
        x = Math.floor((width - w) / 2)
        width = w
      } else {
        let h = Math.max(1, Math.round(width / ratio))
        y = Math.floor((height - h) / 2)
        height = h
      }
    }
    let canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    canvas.getContext('2d').drawImage(img, x, y, width, height, 0, 0, width, height)
    return canvas
  }
  function updateImageCropPreview() {
    let ratio = Number($('#imageCropRatio').value),
      frame = document.querySelector('.image-crop-preview'),
      w = Math.min(380, 260 * ratio),
      h = w / ratio
    frame.style.width = w + 'px'
    frame.style.height = h + 'px'
  }
  $('#imageCropRatio').onchange = updateImageCropPreview
  $('#imageCrop').onclick = () => {
    if (!isCurrentImage()) return
    imageAIMenu.hidden = true
    $('#imageCropPreview').src = selectedImage.src
    updateImageCropPreview()
    imageCropPanel.hidden = false
    $('#imageCropRatio').focus()
  }
  $('#imageCropCancel').onclick = () => {
    imageCropPanel.hidden = true
  }
  imageCropPanel.addEventListener('click', (e) => {
    if (e.target === imageCropPanel) imageCropPanel.hidden = true
  })
  $('#imageCropApply').onclick = () => {
    if (!isCurrentImage()) return
    try {
      let image = selectedImage,
        canvas = imageCanvas(image, Number($('#imageCropRatio').value))
      image.src = canvas.toDataURL('image/png')
      image.onload = () => {
        if (selectedImage === image) positionImageToolbar()
      }
      imageCropPanel.hidden = true
      toast('裁切完成，可通过重置恢复原图')
    } catch (e) {
      toast('无法裁切该图片，请使用本地图片')
    }
  }
  imageSizeMenu.addEventListener('click', (e) => {
    let b = e.target.closest('[data-image-size]')
    if (!b || !isCurrentImage()) return
    let choice = b.dataset.imageSize,
      width = selectedImage.naturalWidth
    if (!width && choice !== 'auto' && choice !== 'fill') {
      toast('图片尚未加载完成')
      return
    }
    selectedImage.style.width =
      choice === 'auto' ? 'auto' : choice === 'fill' ? '100%' : Math.round(width * Number(choice)) + 'px'
    selectedImage.style.maxWidth = '100%'
    selectedImage.style.height = 'auto'
    imageSizeMenu.hidden = true
    $('#imageSize').setAttribute('aria-expanded', 'false')
    requestAnimationFrame(positionImageToolbar)
    toast('图片尺寸已调整')
  })
  function imageDataBytes(url) {
    if (!url || !url.startsWith('data:')) return null
    let comma = url.indexOf(',')
    if (comma < 0) return null
    let data = url.slice(comma + 1)
    if (url.slice(0, comma).includes(';base64')) {
      let padding = data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0
      return Math.max(0, Math.floor((data.length * 3) / 4) - padding)
    }
    try {
      return new Blob([decodeURIComponent(data)]).size
    } catch (e) {
      return null
    }
  }
  function formatImageBytes(n) {
    if (n === null || n === undefined) return '原图大小未知'
    if (n >= 1048576) return (n / 1048576).toFixed(2) + ' MB'
    if (n >= 1024) return (n / 1024).toFixed(1) + ' KB'
    return n + ' B'
  }
  function compressSelectedImage() {
    if (!isCurrentImage()) return { ok: false, message: '原图片已不存在' }
    try {
      let image = selectedImage,
        old = image.getAttribute('src') || '',
        before = imageDataBytes(old),
        canvas = imageCanvas(image),
        url = canvas.toDataURL('image/webp', 0.78)
      if (!url.startsWith('data:image/webp')) return { ok: false, message: '当前浏览器不支持图片压缩' }
      let after = imageDataBytes(url)
      if (before !== null && after >= before) return { ok: true, changed: false, before, after: before }
      image.onload = () => {
        if (selectedImage === image) positionImageToolbar()
      }
      image.src = url
      imageAIMenu.hidden = true
      return { ok: true, changed: true, before, after }
    } catch (e) {
      return { ok: false, message: '无法处理该图片，请使用本地图片' }
    }
  }
  $('#imageCompress').onclick = () => {
    let r = compressSelectedImage()
    if (!r.ok) {
      toast(r.message)
      return false
    }
    toast(
      r.changed
        ? '图片已压缩：' + formatImageBytes(r.before) + ' → ' + formatImageBytes(r.after)
        : '图片已足够精简，无需压缩',
    )
    return true
  }

  // 表格选区和悬浮工具栏。
  const tableToolbar = $('#tableToolbar')
  let activeTable = null,
    activeTableCell = null,
    tableAnchor = null,
    selectedTableCells = [],
    tableSelectionMode = 'cell',
    hoveredTable = null,
    hoveredCell = null,
    tableInputActive = false
  function tableGrid(table) {
    let rows = Array.from(table.rows),
      grid = [],
      origin = new Map()
    rows.forEach((row, r) => {
      grid[r] ??= []
      let col = 0
      for (const cell of Array.from(row.cells)) {
        while (grid[r][col]) col++
        let rs = Math.max(1, cell.rowSpan || 1),
          cs = Math.max(1, cell.colSpan || 1)
        origin.set(cell, { row: r, col, rs, cs })
        for (let dr = 0; dr < rs && r + dr < rows.length; dr++) {
          grid[r + dr] ??= []
          for (let dc = 0; dc < cs; dc++) grid[r + dr][col + dc] = cell
        }
        col += cs
      }
    })
    return { rows, grid, origin }
  }
  function clearTableSelection() {
    selectedTableCells.forEach((cell) => cell.classList.remove('table-selected-cell'))
    selectedTableCells = []
    activeTable = null
    activeTableCell = null
    tableAnchor = null
    tableToolbar.hidden = true
    tableSelectionMode = 'cell'
    hideTableHandles()
    $('#tableStyleMenu').hidden = true
    $('#tableStyleButton').setAttribute('aria-expanded', 'false')
  }
  function updateTableMarks(cells) {
    selectedTableCells.forEach((cell) => cell.classList.remove('table-selected-cell'))
    selectedTableCells = [...new Set(cells.filter(Boolean))]
    selectedTableCells.forEach((cell) => cell.classList.add('table-selected-cell'))
  }
  function selectTableArea(mode) {
    if (!activeTable || !activeTableCell) return
    tableSelectionMode = mode
    let { grid, origin } = tableGrid(activeTable),
      p = origin.get(activeTableCell)
    if (!p) return
    let cells =
      mode === 'table'
        ? grid.flat()
        : mode === 'row'
          ? grid.slice(p.row, p.row + p.rs).flat()
          : mode === 'column'
            ? grid.flatMap((row) => row.slice(p.col, p.col + p.cs))
            : [activeTableCell]
    updateTableMarks(cells)
    positionTableToolbar()
  }
  function selectTableRectangle(a, b) {
    let { grid, origin } = tableGrid(activeTable),
      p = origin.get(a),
      q = origin.get(b)
    if (!p || !q) return
    let top = Math.min(p.row, q.row),
      bottom = Math.max(p.row + p.rs - 1, q.row + q.rs - 1),
      left = Math.min(p.col, q.col),
      right = Math.max(p.col + p.cs - 1, q.col + q.cs - 1)
    updateTableMarks(grid.slice(top, bottom + 1).flatMap((row) => row.slice(left, right + 1)))
    tableSelectionMode = 'range'
  }
  function positionTableToolbar() {
    if (!activeTable || !$('#bodyInput').contains(activeTable)) {
      clearTableSelection()
      return
    }
    let rect = activeTableCell.getBoundingClientRect(),
      box = tableToolbar.getBoundingClientRect(),
      x = Math.max(8, Math.min(rect.left, innerWidth - box.width - 8)),
      y = rect.bottom + 8
    if (y + box.height > innerHeight - 8) y = Math.max(8, rect.top - box.height - 8)
    tableToolbar.style.left = x + 'px'
    tableToolbar.style.top = y + 'px'
  }
  $('#bodyInput').addEventListener('click', (e) => {
    if (e.target.closest('img')) return
    let cell = e.target.closest('td,th')
    if (!cell || !$('#bodyInput').contains(cell)) return
    let selectedText = window.getSelection()
    if (!e.shiftKey && selectedText && !selectedText.isCollapsed && selectedText.toString().trim()) {
      tableToolbar.hidden = true
      return
    }
    if (e.shiftKey) selectedText?.removeAllRanges()
    let table = cell.closest('table')
    if (!table) return
    if (activeTable !== table) {
      clearTableSelection()
      activeTable = table
    }
    if (e.shiftKey && tableAnchor) {
      activeTableCell = cell
      selectTableRectangle(tableAnchor, cell)
    } else {
      activeTableCell = cell
      tableAnchor = cell
      tableSelectionMode = 'cell'
      selectTableArea('cell')
    }
    $('#selectionToolbar').hidden = true
    tableToolbar.hidden = false
    positionTableToolbar()
  })
  function hideTableArrows() {
    $('#tableRowHandle').hidden = true
    $('#tableColHandle').hidden = true
  }
  let tableHandlesHideTimer = null
  function cancelTableHandlesHide() {
    if (tableHandlesHideTimer !== null) clearTimeout(tableHandlesHideTimer)
    tableHandlesHideTimer = null
  }
  function scheduleTableHandlesHide() {
    if (tableHandlesHideTimer !== null) return
    tableHandlesHideTimer = setTimeout(() => {
      tableHandlesHideTimer = null
      hideTableHandles()
    }, 500)
  }
  function hideTableHandles() {
    cancelTableHandlesHide()
    for (const id of ['tableCorner', 'tableRowHandle', 'tableColHandle']) $('#' + id).hidden = true
    hoveredTable = null
    hoveredCell = null
    tableInputActive = false
  }
  function isTableQuickActive(table) {
    let selection = window.getSelection()
    return !!(
      quickState &&
      quickState.node &&
      table?.contains(quickState.node) &&
      selection?.isCollapsed &&
      selection.anchorNode === quickState.node &&
      selection.anchorOffset > quickState.start &&
      selection.anchorOffset <= quickState.end
    )
  }
  function noteTableInput() {
    let selection = window.getSelection(),
      node = selection?.anchorNode,
      element = node?.nodeType === 1 ? node : node?.parentElement,
      cell = element?.closest?.('td,th')
    if (cell && $('#bodyInput').contains(cell)) {
      tableInputActive = true
      hideTableArrows()
    }
  }
  function showTableHandles(table, cell) {
    if (!table || !cell || !$('#bodyInput').contains(table)) {
      hideTableHandles()
      return
    }
    cancelTableHandlesHide()
    hoveredTable = table
    hoveredCell = cell
    let t = table.getBoundingClientRect(),
      r = cell.getBoundingClientRect(),
      corner = $('#tableCorner'),
      row = $('#tableRowHandle'),
      col = $('#tableColHandle')
    corner.hidden = false
    let suppress = tableInputActive || isTableQuickActive(table)
    row.hidden = col.hidden = suppress
    corner.style.left = Math.max(2, t.left - 20) + 'px'
    corner.style.top = Math.max(2, t.top - 20) + 'px'
    row.style.left = Math.max(2, t.left - 20) + 'px'
    row.style.top = Math.max(2, r.top + (r.height - 20) / 2) + 'px'
    col.style.left = Math.max(2, r.left + (r.width - 20) / 2) + 'px'
    col.style.top = Math.max(2, t.top - 20) + 'px'
  }
  $('#bodyInput').addEventListener('mouseover', (e) => {
    let cell = e.target.closest('td,th'),
      table = cell?.closest('table')
    if (table && $('#bodyInput').contains(table)) showTableHandles(table, cell)
  })
  $('#bodyInput').addEventListener('input', noteTableInput)
  $('#bodyInput').addEventListener('compositionstart', noteTableInput)
  $('#bodyInput').addEventListener('keydown', (e) => {
    if (
      e.isComposing ||
      (!e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key.length === 1 || ['Backspace', 'Delete', 'Enter'].includes(e.key)))
    )
      noteTableInput()
  })
  $('#bodyInput').addEventListener('pointermove', (e) => {
    if (!tableInputActive || (!e.movementX && !e.movementY)) return
    let cell = e.target.closest('td,th'),
      table = cell?.closest('table')
    if (table && !isTableQuickActive(table)) {
      tableInputActive = false
      showTableHandles(table, cell)
    }
  })
  for (const [id, mode] of [
    ['tableCorner', 'table'],
    ['tableRowHandle', 'row'],
    ['tableColHandle', 'column'],
  ]) {
    let button = $('#' + id)
    button.addEventListener('mousedown', (e) => e.preventDefault())
    button.onclick = () => {
      if (!hoveredTable || !hoveredCell || !$('#bodyInput').contains(hoveredTable)) return
      let table = hoveredTable,
        cell = hoveredCell
      if (activeTable !== table) clearTableSelection()
      activeTable = table
      activeTableCell = cell
      tableAnchor = cell
      $('#selectionToolbar').hidden = true
      tableToolbar.hidden = false
      selectTableArea(mode)
      showTableHandles(table, cell)
    }
  }
  document.addEventListener('mousedown', (e) => {
    if (
      e.target.closest('.table-handle') ||
      e.target.closest('#tableStyleMenu') ||
      e.target.closest('#tableToolbar') ||
      e.target.closest('#bodyInput table')
    )
      return
    hideTableHandles()
  })
  // 鼠标离开表格后延迟隐藏；再次进入表格或控件即可取消计时。
  document.addEventListener('pointermove', (e) => {
    if (!hoveredTable) return
    let target = e.target,
      table = target?.closest?.('td,th')?.closest('table')
    if (table === hoveredTable || target?.closest?.('.table-handle')) {
      cancelTableHandlesHide()
      return
    }
    scheduleTableHandlesHide()
  })
  $('#bodyInput').addEventListener('mouseout', (e) => {
    if (!hoveredTable) return
    let dest = e.relatedTarget,
      table = dest?.closest?.('td,th')?.closest('table')
    if (table === hoveredTable || dest?.closest?.('.table-handle')) {
      cancelTableHandlesHide()
      return
    }
    scheduleTableHandlesHide()
  })
  for (const handle of document.querySelectorAll('.table-handle')) {
    handle.addEventListener('pointerenter', cancelTableHandlesHide)
    handle.addEventListener('mouseout', (e) => {
      if (!hoveredTable) return
      let dest = e.relatedTarget,
        table = dest?.closest?.('td,th')?.closest('table')
      if (table === hoveredTable || dest?.closest?.('.table-handle')) {
        cancelTableHandlesHide()
        return
      }
      scheduleTableHandlesHide()
    })
  }
  new MutationObserver(() => {
    if (hoveredTable && !$('#bodyInput').contains(hoveredTable)) hideTableHandles()
  }).observe($('#bodyInput'), { childList: true, subtree: true })
  tableToolbar.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) e.preventDefault()
  })
  document.addEventListener('mousedown', (e) => {
    if (!activeTable) return
    if (
      tableToolbar.contains(e.target) ||
      e.target.closest('.table-handle') ||
      e.target.closest('#tableStyleMenu') ||
      e.target.closest('#smartWritePanel') ||
      e.target.closest('#smartDiscardConfirm') ||
      activeTable.contains(e.target)
    )
      return
    clearTableSelection()
  })
  document.querySelector('.editor-area').addEventListener('scroll', () => {
    if (!tableToolbar.hidden) positionTableToolbar()
    if (hoveredTable && hoveredCell) showTableHandles(hoveredTable, hoveredCell)
  })
  window.addEventListener('resize', () => {
    if (!tableToolbar.hidden) positionTableToolbar()
    if (hoveredTable && hoveredCell) showTableHandles(hoveredTable, hoveredCell)
  })
  function applyCellStyle(property, value) {
    if (!activeTable || !selectedTableCells.length) return
    selectedTableCells.forEach((cell) => (cell.style[property] = value))
  }
  $('#tableFontSize').onchange = (e) => {
    if (e.target.value) applyCellStyle('fontSize', e.target.value + 'px')
  }
  for (const button of tableToolbar.querySelectorAll('.apply-color')) {
    const input = button.parentElement.querySelector('input')
    button.onclick = () => input.dispatchEvent(new Event('change'))
  }
  for (const [id, property] of [
    ['tableTextColor', 'color'],
    ['tableFill', 'backgroundColor'],
    ['tableBorder', 'borderColor'],
  ])
    $('#' + id).onchange = (e) => {
      e.target.parentElement.style.setProperty('--color', e.target.value)
      applyCellStyle(property, e.target.value)
    }
  $('#tableTextHighlight').onchange = (e) => {
    e.target.parentElement.style.setProperty('--color', e.target.value)
    for (const cell of selectedTableCells) {
      let contents = Array.from(cell.childNodes)
      if (!contents.length) continue
      let span =
        contents.length === 1 && contents[0].nodeName === 'SPAN' && contents[0].style.backgroundColor
          ? contents[0]
          : null
      if (!span) {
        span = document.createElement('span')
        contents.forEach((node) => span.appendChild(node))
        cell.appendChild(span)
      }
      span.style.backgroundColor = e.target.value
    }
  }
  $('#tableContentAlign').onchange = (e) => {
    let value = e.target.value
    if (value)
      applyCellStyle(['top', 'middle', 'bottom'].includes(value) ? 'verticalAlign' : 'textAlign', value)
    e.target.value = ''
  }
  function applyTableStyle(table, style) {
    let palette = {
      simple: { border: '#d3dbe7' },
      blue: { border: '#b8cef9', header: '#e8f0ff' },
      stripe: { border: '#d3dbe7', stripe: '#f5f7fa' },
      green: { border: '#bcdcc9', header: '#e5f5eb' },
      gray: { border: '#cbd2dc', header: '#e9edf2' },
      indigo: { border: '#d5dcf5', header: '#e7ebff', stripe: '#f7f8ff' },
      teal: { border: '#c7e5df', header: '#def4ef', stripe: '#f6fcfa' },
      amber: { border: '#eadcc0', header: '#fff0d6', stripe: '#fffaf2' },
      slate: { border: '#cbd8e7', header: '#e2ebf5', stripe: '#f5f8fc' },
      minimal: { border: 'transparent' },
    }[style] || { border: '#d3dbe7' }
    Array.from(table.rows).forEach((row, r) =>
      Array.from(row.cells).forEach((cell) => {
        cell.style.border = '1px solid ' + palette.border
        if (style === 'minimal') cell.style.borderBottom = '1px solid #e4e9f0'
        cell.style.backgroundColor = (r === 0 && palette.header) || (r % 2 === 1 && palette.stripe) || ''
        cell.style.fontWeight = r === 0 && palette.header ? '600' : ''
      }),
    )
  }
  $('#tableStyleButton').onclick = () => {
    let menu = $('#tableStyleMenu')
    menu.hidden = !menu.hidden
    $('#tableStyleButton').setAttribute('aria-expanded', String(!menu.hidden))
    if (!menu.hidden) {
      let a = $('#tableStyleButton').getBoundingClientRect(),
        b = menu.getBoundingClientRect()
      menu.style.left = Math.max(8, Math.min(a.left, innerWidth - b.width - 8)) + 'px'
      menu.style.top =
        (a.bottom + 6 + b.height > innerHeight - 8 ? Math.max(8, a.top - b.height - 6) : a.bottom + 6) +
        'px'
    }
  }
  $('#tableStyleMenu').addEventListener('mousedown', (e) => e.preventDefault())
  $('#tableStyleMenu').addEventListener('click', (e) => {
    let b = e.target.closest('[data-table-style]')
    if (!b || !activeTable) return
    applyTableStyle(activeTable, b.dataset.tableStyle)
    $('#tableStyleMenu').hidden = true
    $('#tableStyleButton').setAttribute('aria-expanded', 'false')
    toast('表格样式已更新')
  })
  $('#tableFit').onchange = (e) => {
    if (!activeTable || !e.target.value) return
    let mode = e.target.value
    activeTable.style.width = mode === 'content' ? 'auto' : '100%'
    activeTable.style.maxWidth = '100%'
    activeTable.style.tableLayout = mode === 'equal' ? 'fixed' : 'auto'
    if (mode === 'equal')
      Array.from(activeTable.rows).forEach((row) =>
        Array.from(row.cells).forEach((cell) => (cell.style.width = '')),
      )
    e.target.value = ''
    toast('表格宽度已调整')
    requestAnimationFrame(positionTableToolbar)
  }
  function selectedBounds(g) {
    let p = selectedTableCells.map((c) => g.origin.get(c)).filter(Boolean)
    if (!p.length) return null
    return {
      top: Math.min(...p.map((x) => x.row)),
      left: Math.min(...p.map((x) => x.col)),
      bottom: Math.max(...p.map((x) => x.row + x.rs - 1)),
      right: Math.max(...p.map((x) => x.col + x.cs - 1)),
    }
  }
  function mergeSelectedCells() {
    if (!activeTable || selectedTableCells.length < 2) {
      toast('请先选择多个相邻单元格，可按住 Shift 选择范围')
      return
    }
    let g = tableGrid(activeTable),
      b = selectedBounds(g),
      set = new Set(selectedTableCells)
    for (let r = b.top; r <= b.bottom; r++)
      for (let col = b.left; col <= b.right; col++)
        if (!g.grid[r]?.[col] || !set.has(g.grid[r][col])) {
          toast('请选择完整的矩形区域')
          return
        }
    let first = g.grid[b.top][b.left],
      section = first.parentElement.parentElement
    if (selectedTableCells.some((cell) => cell.parentElement.parentElement !== section)) {
      toast('暂不支持跨表头和表体合并')
      return
    }
    for (const cell of selectedTableCells) {
      let o = g.origin.get(cell)
      if (o.row < b.top || o.col < b.left || o.row + o.rs - 1 > b.bottom || o.col + o.cs - 1 > b.right) {
        toast('请完整选择已有的合并单元格')
        return
      }
    }
    for (const cell of selectedTableCells) {
      if (cell === first) continue
      if ((cell.textContent || '').trim() || cell.querySelector('img,table')) {
        if ((first.textContent || '').trim() || first.querySelector('img,table'))
          first.appendChild(document.createElement('br'))
        while (cell.firstChild) first.appendChild(cell.firstChild)
      }
      cell.remove()
    }
    first.rowSpan = b.bottom - b.top + 1
    first.colSpan = b.right - b.left + 1
    activeTableCell = first
    tableAnchor = first
    tableSelectionMode = 'cell'
    selectTableArea('cell')
    toast('已合并单元格')
  }
  function splitSelectedCell() {
    if (!activeTable || selectedTableCells.length !== 1) {
      toast('请选择一个已合并的单元格')
      return
    }
    let g = tableGrid(activeTable),
      cell = selectedTableCells[0],
      p = g.origin.get(cell)
    if (!p || (p.rs === 1 && p.cs === 1)) {
      toast('当前单元格无需拆分')
      return
    }
    cell.rowSpan = 1
    cell.colSpan = 1
    for (let r = p.row; r < p.row + p.rs; r++) {
      let row = g.rows[r]
      for (let col = p.col; col < p.col + p.cs; col++) {
        if (r === p.row && col === p.col) continue
        let fresh = document.createElement(cell.tagName.toLowerCase())
        fresh.innerHTML = '<br>'
        let next = Array.from(row.cells).find((x) => {
          let o = g.origin.get(x)
          return o && o.row === r && o.col > col
        })
        row.insertBefore(fresh, next || null)
      }
    }
    activeTableCell = cell
    tableAnchor = cell
    selectTableArea('cell')
    toast('已拆分单元格')
  }
  $('#tableMerge').onchange = (e) => {
    if (e.target.value === 'merge') mergeSelectedCells()
    if (e.target.value === 'split') splitSelectedCell()
    e.target.value = ''
  }
  function tableHasSpans(table) {
    return Array.from(table.rows).some((row) =>
      Array.from(row.cells).some((cell) => cell.rowSpan > 1 || cell.colSpan > 1),
    )
  }
  function insertTableItem(direction) {
    if (!activeTable || !activeTableCell) return
    if (tableHasSpans(activeTable)) {
      toast('请先拆分合并单元格，再插入行列')
      return
    }
    let g = tableGrid(activeTable),
      p = g.origin.get(activeTableCell),
      rows = g.rows,
      cols = Math.max(...g.grid.map((r) => r.length))
    if (rows.length >= 30 || cols >= 20) {
      toast('表格已达到 Demo 的行列上限')
      return
    }
    if (direction === 'above' || direction === 'below') {
      let index = p.row + (direction === 'below' ? 1 : 0),
        row = activeTable.insertRow(index)
      for (let col = 0; col < cols; col++) {
        let cell = row.insertCell()
        cell.innerHTML = '<br>'
      }
      activeTableCell = row.cells[Math.min(p.col, cols - 1)]
    } else {
      let index = p.col + (direction === 'right' ? 1 : 0)
      for (const row of rows) {
        let cell = row.insertCell(Math.min(index, row.cells.length))
        cell.innerHTML = '<br>'
      }
      activeTableCell = rows[p.row].cells[index]
    }
    tableAnchor = activeTableCell
    tableSelectionMode = 'cell'
    selectTableArea('cell')
    toast('已插入' + (['above', 'below'].includes(direction) ? '行' : '列'))
  }
  $('#tableInsert').onchange = (e) => {
    if (e.target.value) insertTableItem(e.target.value)
    e.target.value = ''
  }
  function deleteTableItem(kind) {
    if (!activeTable || !activeTableCell) return
    if (kind === 'table') {
      let table = activeTable
      clearTableSelection()
      table.remove()
      updateEditorPrompt()
      return
    }
    if (tableHasSpans(activeTable)) {
      toast('请先拆分合并单元格，再删除行列')
      return
    }
    let g = tableGrid(activeTable),
      b = selectedBounds(g),
      rowMode = tableSelectionMode === 'row',
      columnMode = tableSelectionMode === 'column',
      p = g.origin.get(activeTableCell)
    if (kind === 'row') {
      let start = rowMode ? b.top : p.row,
        end = rowMode ? b.bottom : p.row
      if (g.rows.length - (end - start + 1) < 1) {
        toast('至少保留一行，或选择删除表格')
        return
      }
      for (let i = end; i >= start; i--) activeTable.deleteRow(i)
      activeTableCell = activeTable.rows[Math.min(start, activeTable.rows.length - 1)].cells[0]
    } else {
      let start = columnMode ? b.left : p.col,
        end = columnMode ? b.right : p.col,
        cols = g.grid[0].length
      if (cols - (end - start + 1) < 1) {
        toast('至少保留一列，或选择删除表格')
        return
      }
      for (const row of g.rows) for (let i = end; i >= start; i--) if (row.cells[i]) row.deleteCell(i)
      activeTableCell =
        activeTable.rows[Math.min(p.row, activeTable.rows.length - 1)].cells[
          Math.min(start, cols - (end - start + 1) - 1)
        ]
    }
    tableAnchor = activeTableCell
    tableSelectionMode = 'cell'
    selectTableArea('cell')
    toast(kind === 'row' ? '已删除行' : '已删除列')
  }
  $('#tableDelete').onchange = (e) => {
    if (e.target.value) deleteTableItem(e.target.value)
    e.target.value = ''
  }
  $('#tableAI').onclick = () => {
    if (!activeTable || !$('#bodyInput').contains(activeTable)) return
    let table = activeTable,
      info = tableGrid(table).origin.get(activeTableCell),
      context = {
        table,
        anchorCell: activeTableCell,
        row: info?.row ?? 0,
        col: info?.col ?? 0,
        mode: tableSelectionMode,
        cells: selectedTableCells.slice(),
      },
      range = document.createRange()
    range.setStartAfter(table)
    range.collapse(true)
    clearTableSelection()
    resetSmartWrite()
    smartTableContext = context
    quickInsertRange = range
    openSmartWrite(true, true)
    syncSmartControls()
  }

  // 统一记录写信内容和编辑操作，涵盖文本、图片、表格、AI 及收件字段。
  let composeHistory = [],
    composeHistoryIndex = -1,
    composeHistoryReady = false,
    composeHistoryRestoring = false,
    composeHistoryTimer = null,
    composeHistoryObserver = null,
    lastComposeBookmark = null
  function composeNodePath(node, root) {
    let path = []
    while (node && node !== root) {
      let parent = node.parentNode
      if (!parent) return null
      path.unshift(Array.prototype.indexOf.call(parent.childNodes, node))
      node = parent
    }
    return node === root ? path : null
  }
  function captureComposeBookmark() {
    let editor = $('#bodyInput'),
      selection = window.getSelection()
    if (
      !selection.rangeCount ||
      !editor.contains(selection.anchorNode) ||
      !editor.contains(selection.focusNode)
    )
      return
    let range = selection.getRangeAt(0),
      start = composeNodePath(range.startContainer, editor),
      end = composeNodePath(range.endContainer, editor)
    if (start && end)
      lastComposeBookmark = { start, end, startOffset: range.startOffset, endOffset: range.endOffset }
  }
  function normalizeHistoryBody() {
    let clone = $('#bodyInput').cloneNode(true)
    clone.querySelectorAll('.table-selected-cell,.image-selected').forEach((node) => {
      node.classList.remove('table-selected-cell', 'image-selected')
      if (!node.className) node.removeAttribute('class')
    })
    return clone.innerHTML
  }
  function composeHistorySnapshot() {
    let files = Array.from($('#attachmentInput').files || []),
      fields = {}
    for (const id of ['to', 'cc', 'bcc'])
      fields[id] = {
        raw: $('#' + id).value,
        contacts: recipientState[id].map((person) => ({ ...person })),
      }
    let state = {
      html: normalizeHistoryBody(),
      fields,
      subject: $('#subjectInput').value,
      subjectGenerated,
      account: composeAccount,
      signature: activeSignature,
      level: $('#encrypt').dataset.level,
      encrypted: $('#encrypt').classList.contains('is-on'),
      chosenFormat: editorHasChosenFormat,
      beautyStyle: beautyAppliedStyle,
      fileKey: files.map((f) => [f.name, f.size, f.lastModified, f.type]),
    }
    return {
      key: JSON.stringify(state),
      state,
      files,
      bookmark: lastComposeBookmark ? JSON.parse(JSON.stringify(lastComposeBookmark)) : null,
    }
  }
  function commitComposeHistory() {
    if (!composeHistoryReady || composeHistoryRestoring) return
    clearTimeout(composeHistoryTimer)
    composeHistoryTimer = null
    let snap = composeHistorySnapshot(),
      current = composeHistory[composeHistoryIndex]
    if (current && current.key === snap.key) {
      if (snap.bookmark) current.bookmark = snap.bookmark
      return
    }
    composeHistory.splice(composeHistoryIndex + 1)
    composeHistory.push(snap)
    if (composeHistory.length > 60) composeHistory.shift()
    composeHistoryIndex = composeHistory.length - 1
  }
  function scheduleComposeHistory() {
    if (!composeHistoryReady || composeHistoryRestoring || imageResizeActive) return
    clearTimeout(composeHistoryTimer)
    composeHistoryTimer = setTimeout(commitComposeHistory, 400)
  }
  function initComposeHistory() {
    clearTimeout(composeHistoryTimer)
    composeHistoryReady = false
    composeHistoryObserver?.takeRecords()
    lastComposeBookmark = null
    captureComposeBookmark()
    composeHistory = []
    composeHistoryIndex = -1
    composeHistoryReady = true
    commitComposeHistory()
  }
  function stopComposeHistory() {
    clearTimeout(composeHistoryTimer)
    composeHistoryTimer = null
    composeHistoryReady = false
    composeHistoryObserver?.takeRecords()
  }
  function restoreComposeBookmark(bookmark) {
    let editor = $('#bodyInput')
    function nodeAt(path) {
      let node = editor
      for (const i of path) {
        if (!node.childNodes[i]) return null
        node = node.childNodes[i]
      }
      return node
    }
    let range = document.createRange()
    try {
      let a = bookmark && nodeAt(bookmark.start),
        b = bookmark && nodeAt(bookmark.end)
      if (a && b) {
        let len = (n) => (n.nodeType === 3 ? n.data.length : n.childNodes.length)
        range.setStart(a, Math.min(bookmark.startOffset, len(a)))
        range.setEnd(b, Math.min(bookmark.endOffset, len(b)))
      } else {
        range.selectNodeContents(editor)
        range.collapse(false)
      }
      editor.focus()
      let selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      savedRange = range.cloneRange()
      quickInsertRange = range.cloneRange()
      lastComposeBookmark = bookmark
    } catch (error) {
      editor.focus()
      lastComposeBookmark = null
    }
  }
  function restoreComposeHistory(snapshot) {
    if (!snapshot) return
    cancelSubjectGeneration()
    composeHistoryRestoring = true
    clearTimeout(composeHistoryTimer)
    composeHistoryTimer = null
    try {
      if (!$('#smartWritePanel').hidden) {
        closeSmartWrite(false)
        resetSmartWrite()
      }
      clearTableSelection()
      clearImageSelection()
      $('#selectionToolbar').hidden = true
      quickClose()
      quickOverlay.hidden = true
      hideRecipientMenu()
      let st = snapshot.state
      $('#bodyInput').innerHTML = st.html
      for (const id of ['to', 'cc', 'bcc']) {
        recipientState[id] = st.fields[id].contacts.map((person) => ({ ...person }))
        $('#' + id).value = st.fields[id].raw
        renderRecipientChips(id)
      }
      $('#subjectInput').value = st.subject
      syncTitleBar()
      subjectGenerated = st.subjectGenerated
      $('#generateSubjectLabel').textContent = subjectGenerated ? '重新生成' : '生成主题'
      $('#generateSubject').setAttribute(
        'aria-label',
        subjectGenerated ? '根据当前正文内容重新生成主题' : '根据当前正文内容生成主题',
      )
      composeAccount = st.account
      $('#composeSender').textContent = accountConfig[composeAccount].email
      updateSenderMenu()
      activeSignature = st.signature
      refreshSignatureMenu()
      $('#encrypt').dataset.level = st.level || '0'
      $('#encrypt').title = $('#encrypt').dataset.labels.split('|')[Number(st.level || 0)]
      $('#encrypt').classList.toggle('is-on', st.encrypted)
      editorHasChosenFormat = st.chosenFormat
      beautyAppliedStyle = st.beautyStyle || null
      activeQuickBlock = null
      let attachment = $('#attachmentInput'),
        currentFiles = Array.from(attachment.files || []),
        sameFiles =
          currentFiles.length === snapshot.files.length &&
          currentFiles.every((file, i) => file === snapshot.files[i])
      if (!sameFiles) {
        if (!snapshot.files.length) attachment.value = ''
        else {
          let transfer = new DataTransfer()
          snapshot.files.forEach((file) => transfer.items.add(file))
          attachment.files = transfer.files
        }
      }
      $('#fileList').textContent = snapshot.files.map((file) => file.name).join('，')
      updateSendMailState()
      if ($('#composeFields').hidden) setFieldsCollapsed(true)
      restoreComposeBookmark(snapshot.bookmark)
      updateEditorPrompt()
      composeHistoryObserver?.takeRecords()
    } catch (error) {
      toast('部分编辑状态无法恢复，请检查附件或正文')
    } finally {
      composeHistoryRestoring = false
    }
  }
  function stepComposeHistory(direction) {
    if (!composeHistoryReady) return
    commitComposeHistory()
    let next = composeHistoryIndex + direction
    if (next < 0 || next >= composeHistory.length) return
    composeHistoryIndex = next
    restoreComposeHistory(composeHistory[next])
  }
  composeHistoryObserver = new MutationObserver(() => scheduleComposeHistory())
  composeHistoryObserver.observe($('#modal'), {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'src', 'width', 'height'],
  })
  document.addEventListener('selectionchange', () => {
    if (composeHistoryReady && !composeHistoryRestoring) captureComposeBookmark()
  })
  $('#modal').addEventListener('input', scheduleComposeHistory)
  $('#modal').addEventListener('change', scheduleComposeHistory)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (composeHistoryReady && !composeHistoryRestoring) commitComposeHistory()
    },
    true,
  )
  document.addEventListener('click', () => scheduleComposeHistory())
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        composeHistoryReady &&
        !composeHistoryRestoring &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        ['Enter', ' ', 'ArrowUp', 'ArrowDown'].includes(e.key) &&
        e.target?.matches?.('button,select')
      )
        commitComposeHistory()
    },
    true,
  )
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        !composeHistoryReady ||
        e.isComposing ||
        e.keyCode === 229 ||
        !(e.ctrlKey || e.metaKey) ||
        e.altKey
      )
        return
      let key = e.key.toLowerCase(),
        undo = key === 'z' && !e.shiftKey,
        redo = (key === 'z' && e.shiftKey) || key === 'y'
      if (!undo && !redo) return
      if (typeof beautyState !== 'undefined' && beautyState.phase !== 'idle') {
        e.preventDefault()
        e.stopImmediatePropagation()
        toast('请先应用或弃用排版结果后再编辑')
        return
      }
      let target = e.target
      if (target === $('#smartWriteInput') && !smartAutoApplied) return
      if (
        !$('#modal').classList.contains('open') ||
        (!$('#modal').contains(target) &&
          target !== document.body &&
          target !== document.documentElement &&
          !target.closest?.(
            '#smartWritePanel,.selection-toolbar,.image-toolbar,.image-resize-layer,.table-toolbar,.quick-overlay',
          ))
      )
        return
      e.preventDefault()
      e.stopImmediatePropagation()
      stepComposeHistory(undo ? -1 : 1)
    },
    true,
  )

  // 截止提醒仅用于离线 Demo：页面开启期间生成收件箱提醒邮件。
  function deadlineISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  function deadlineFriendly(date) {
    let parts = String(date || '').split('-')
    return parts.length === 3 ? `${parts[0]}年${Number(parts[1])}月${Number(parts[2])}日` : date
  }
  function deadlineReminderAt(date) {
    let [y, m, d] = date.split('-').map(Number),
      at = new Date(y, m - 1, d, 9, 0)
    at.setDate(at.getDate() - 1)
    return at
  }
  function chosenReminderAt(date) {
    return deadlineReminderAt(date)
  }
  function addressHasEmail(value, email) {
    return (
      String(value || '')
        .toLowerCase()
        .match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/g)
        ?.includes(String(email || '').toLowerCase()) || false
    )
  }
  function deadlineIsFuture(date, time = '') {
    let [y, m, d] = date.split('-').map(Number),
      parts = (time || '23:59').split(':').map(Number)
    return new Date(y, m - 1, d, parts[0], parts[1], 59).getTime() > Date.now()
  }
  function detectDeadlineInfo(text) {
    const sentences = String(text || '').split(/[。！？；;\n]+/),
      now = new Date()
    const datePattern =
      /(?:(20\d{2})\s*(?:年|[-/.])\s*)?(\d{1,2})\s*(?:月|[-/.])\s*(\d{1,2})\s*(?:日|号)?(?:\s*(上午|下午|晚上|中午)?\s*(\d{1,2})\s*(?::|：|点)\s*(\d{1,2})?\s*(?:分)?)?/g
    for (const sentence of sentences) {
      let match
      while ((match = datePattern.exec(sentence))) {
        let before = sentence.slice(Math.max(0, match.index - 32), match.index),
          after = sentence.slice(match.index + match[0].length, match.index + match[0].length + 24),
          explicit =
            /(截止|截至|到期|最迟|最晚|不晚于|最晚于|完成时间|完成日期|什么时候完成|何时完成|预计完成|计划完成|完成期限|交付时间|反馈时间|提交时间)/.test(
              before + after,
            ),
          action = /(完成|提交|提供|反馈|回复|处理|交付|确认|办结|解决)/.test(before + after),
          link =
            /(请于|请在|务必|需要|于|在|到|至)/.test(before) ||
            /(前|之前|以前|完成|提交|反馈|回复|交付|处理)/.test(after)
        if (!explicit && !(action && link)) continue
        let y = Number(match[1] || now.getFullYear()),
          m = Number(match[2]),
          d = Number(match[3]),
          value = new Date(y, m - 1, d)
        if (value.getFullYear() !== y || value.getMonth() !== m - 1 || value.getDate() !== d) continue
        let time = ''
        if (match[5] !== undefined) {
          let hour = Number(match[5]),
            minute = Number(match[6] || 0)
          if ((match[4] === '下午' || match[4] === '晚上') && hour < 12) hour += 12
          if (match[4] === '中午' && hour < 11) hour += 12
          if (hour > 23 || minute > 59) continue
          time = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0')
        }
        return { date: deadlineISO(value), time }
      }
      let relative = sentence.match(
        /(今天|明天|后天|本周[一二三四五六日天]|下周[一二三四五六日天])(?:\s*(上午|下午|晚上)?\s*(\d{1,2})\s*(?::|：|点)\s*(\d{1,2})?分?)?/,
      )
      if (
        relative &&
        /(截止|截至|到期|最迟|最晚|不晚于|完成|提交|反馈|回复|处理|交付)/.test(sentence) &&
        /(截止|截至|到期|最迟|最晚|不晚于|完成时间|完成日期|什么时候完成|何时完成|预计完成|计划完成|完成期限|交付时间|反馈时间|提交时间|之前|以前|前|到|于|在)/.test(
          sentence,
        )
      ) {
        let v = new Date(now.getFullYear(), now.getMonth(), now.getDate()),
          key = relative[1]
        if (key === '明天') v.setDate(v.getDate() + 1)
        else if (key === '后天') v.setDate(v.getDate() + 2)
        else if (key.includes('周')) {
          let target = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 7, 天: 7 }[key.slice(-1)]
          v.setDate(v.getDate() + target - (v.getDay() || 7) + (key.startsWith('下') ? 7 : 0))
        }
        let time = ''
        if (relative[3] !== undefined) {
          let hour = Number(relative[3]),
            minute = Number(relative[4] || 0)
          if ((relative[2] === '下午' || relative[2] === '晚上') && hour < 12) hour += 12
          if (hour > 23 || minute > 59) continue
          time = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0')
        }
        return { date: deadlineISO(v), time }
      }
    }
    return null
  }
  function detectDeadlineFromMail(subject, body) {
    let content = String(body || '').replace(
        /((?:截止|截至|到期)(?:日期|时间)?|完成时间|完成日期|什么时候完成|何时完成|预计完成|计划完成|交付时间|提交时间|反馈时间)\s*[:：]?\s*\n\s*/g,
        '$1：',
      ),
      separate = detectDeadlineInfo(content) || detectDeadlineInfo(subject)
    if (separate) return separate
    if (
      /(截止|截至|到期|最迟|最晚|不晚于|完成时间|完成日期|什么时候完成|何时完成|预计完成|计划完成|交付时间|提交时间|反馈时间)/.test(
        subject,
      )
    )
      return detectDeadlineInfo(subject + '：' + content.trim().split(/[。！？；;\n]/)[0])
    return null
  }
  function detectDeadlineInText(text) {
    return detectDeadlineInfo(text)?.date || ''
  }
  function collectDeadlineAssignments(editor, subject, fallback) {
    let chips = Array.from(editor.querySelectorAll('[data-ref-kind="contact"][data-ref-index]')),
      seen = new Set(),
      out = []
    for (const chip of chips) {
      let person = quickContacts[Number(chip.dataset.refIndex)]
      if (!person?.email || seen.has(person.email.toLowerCase())) continue
      let block = chip.closest('tr,p,li') || chip.parentElement?.closest('div') || editor,
        text = (block?.innerText || block?.textContent || '').replace(/\u00a0/g, ' '),
        chunks = text
          .split(/[。！？；;\n]+/)
          .map((x) => x.trim())
          .filter(Boolean),
        chunk = chunks.find((x) => x.includes('@' + person.name)) || text,
        info = detectDeadlineInfo(chunk) || fallback
      if (!info) continue
      let task =
        chunk
          .replace(/@[\w\u4e00-\u9fff·-]+/g, '')
          .replace(/^[，,：:\s]+/, '')
          .trim() || subject
      seen.add(person.email.toLowerCase())
      out.push({
        email: person.email.toLowerCase(),
        name: person.name,
        task: task.slice(0, 100),
        deadline: info.date,
        deadlineTime: info.time || '',
      })
    }
    return out
  }
  function resolveRecipientDeadline(email, common, assignments = [], mentions = []) {
    let key = String(email || '').toLowerCase(),
      items = Array.isArray(assignments) ? assignments : [],
      targets = Array.isArray(mentions) ? mentions.map((x) => String(x).toLowerCase()) : []
    if (items.length) {
      let match = items.find((a) => String(a.email || '').toLowerCase() === key)
      return match?.deadline ? { date: match.deadline, time: match.deadlineTime || '' } : null
    }
    if (targets.length && !targets.includes(key)) return null
    return common?.date ? { date: common.date, time: common.time || '' } : null
  }
  function knownMentionEmails(body) {
    let text = String(body || ''),
      found = []
    for (const c of quickContacts) {
      let needle = '@' + c.name,
        offset = 0,
        pos
      while ((pos = text.indexOf(needle, offset)) !== -1) {
        let next = text[pos + needle.length]
        if (!next || !/[一-鿿a-zA-Z0-9_]/.test(next)) {
          found.push(c.email.toLowerCase())
          break
        }
        offset = pos + needle.length
      }
    }
    return found
  }
  function mentionedContacts() {
    return Array.from($('#bodyInput').querySelectorAll('[data-ref-kind="contact"][data-ref-index]'))
      .map((el) => quickContacts[Number(el.dataset.refIndex)])
      .filter(Boolean)
  }
  function addMentionRecipient(c) {
    if (!c?.email) return
    let email = c.email.toLowerCase(),
      exists =
        recipientState.to.some((x) => (x.email || '').toLowerCase() === email) ||
        addressHasEmail($('#to').value, email)
    if (!exists) {
      recipientState.to.push(c)
      renderRecipientChips('to')
      if (!$('#composeFields').hidden) {
      } else setFieldsCollapsed(false)
    }
  }
  function syncMentionRecipients() {
    mentionedContacts().forEach(addMentionRecipient)
  }

  /* 非破坏式邮件排版预览。正式编辑器只在用户应用时写入。 */
  const beautyEditor = $('#bodyInput'),
    beautyArea = document.querySelector('.editor-area'),
    beautyToolbar = document.querySelector('.editor-toolbar')
  const beautyStage = document.createElement('section')
  beautyStage.className = 'beautify-stage'
  beautyStage.hidden = true
  beautyStage.setAttribute('aria-label', '智能排版预览')
  beautyStage.innerHTML =
    '<div class="beautify-panes"><div class="beautify-pane beautify-original" inert><div class="editor beautify-content" id="beautyOriginal"></div></div><div class="beautify-pane beautify-result"><div class="editor beautify-content" id="beautyResult"></div></div></div>'
  document.body.appendChild(beautyStage)
  const beautyFloat = document.createElement('div')
  beautyFloat.className = 'beautify-float'
  beautyFloat.hidden = true
  beautyFloat.setAttribute('role', 'status')
  beautyFloat.setAttribute('aria-live', 'polite')
  document.body.appendChild(beautyFloat)
  beautyFloat.id = 'globalFloat'
  const gStyles = {
    general: ['通用排版', '规整文字，自动分段、分点并统一间距', 16, 14, 1.6, 10, 16, 8, 6, 24, 12, 8],
    business: ['简洁商务', '简约清晰，强化内容层级与专业感', 18, 16, 1.7, 12, 20, 10, 8, 24, 16, 12],
    formal: ['正式稳重', '规范段落与编号，适合正式沟通', 16, 14, 1.8, 12, 16, 8, 6, 28, 16, 12],
    compact: ['紧凑高效', '减少冗余间距，提高信息密度', 14, 14, 1.45, 6, 10, 4, 2, 20, 8, 6],
    fresh: ['清爽浅色', '用浅蓝色信息卡片突出时间、地点和结论', 18, 16, 1.7, 12, 20, 10, 6, 24, 16, 12],
  }
  const gFence =
    '[data-compose-signature],blockquote,[data-attachment],[data-encrypted],[data-compose-encrypted],.demo-file,[contenteditable=false],code,pre,kbd,samp,del,s,strike,a,[data-ref-kind],script,style'
  const gQuote = '———— 原始邮件 ————'
  function gValid() {
    const w = document.createTreeWalker(beautyEditor, NodeFilter.SHOW_TEXT)
    let t
    while ((t = w.nextNode())) {
      const [part, ...q] = t.data.split(gQuote)
      if (
        !t.parentElement.closest(
          'table,blockquote,[data-compose-signature],[data-attachment],.demo-file,pre,code,script,style',
        ) &&
        part.replace(/[\s\u200b]/g, '')
      )
        return true
      if (q.length) break
    }
    return false
  }
  function gStructure(src) {
    const esc = escapeHTML
    const emph = (x) => '<strong data-g-key>' + esc(x) + '</strong>'
    const mark = (x) => {
      const pattern =
        /(?:\d{4}年)?\d{1,2}月\d{1,2}日(?:上午|下午|晚上)?(?:\s*\d{1,2}:\d{2}(?:[至–-]\d{1,2}:\d{2})?)?(?:之前|前|截止)?|(?:今天|明天|周[一二三四五六日])(?:上午|下午|晚上)?\d{1,2}:\d{2}前?|方案[一二三四甲乙AB]|延期风险|\d+(?:\.\d+)?(?:%|％|万元|亿元|元)/g
      let i = 0,
        out = '',
        count = 0
      for (const m of x.matchAll(pattern)) {
        if (count++ >= 3) break
        out += esc(x.slice(i, m.index)) + emph(m[0])
        i = m.index + m[0].length
      }
      return out + esc(x.slice(i))
    }
    const part = (k, v) => '<div data-g="' + k + '">' + v + '</div>'
    const field = (k, v) => part('field', '<strong data-g-label>' + esc(k) + '</strong>' + mark(v))
    let result = '',
      group = [],
      ordered = false,
      fields = []
    function flush() {
      if (group.length) {
        const tag = ordered ? 'ol' : 'ul'
        result +=
          '<' +
          tag +
          ' data-g-list="' +
          tag +
          '">' +
          group.map((x) => '<li>' + x + '</li>').join('') +
          '</' +
          tag +
          '>'
        group = []
      }
      if (fields.length) {
        result += part('fields', fields.join(''))
        fields = []
      }
    }
    const lines = src
      .replace(/\r/g, '')
      .replace(/[ \t\u00a0]+/g, ' ')
      .replace(/([\u4e00-\u9fa5])\n(?=(?:的|以及|并且|与|了|和|相关工作))/g, '$1')
      .trim()
      .replace(/^((?:各位[^，,。\n]{0,12}好|大家好|您好|你好|尊敬的[^，,。\n]{1,16}))[,，：:]/, '$1：\n')
      .replace(
        /([，,。]?)((?:谢谢大家|感谢大家|谢谢|感谢支持|感谢配合)[！!。]?)$/,
        (all, sep, v) => (sep ? '。' : '') + '\n' + v.replace(/。$/, '！'),
      )
      .replace(
        /([。！；])(?=(?:项目进展|关键数据|下一步|工作安排|风险提醒|核心结论|注意事项|后续安排)[：:])/g,
        '$1\n',
      )
      .replace(
        /[，,；;]\s*(?=(?:会议时间|时间|会议地点|地点|培训时间|培训地点|参会人员|参会人|报名方式|截止时间|联系人|电话|邮箱|负责人)[：:])/g,
        '\n',
      )
      .replace(/([。；，])\s*(?=\d{1,2}[、.](?!\d))/g, '$1\n')
      .split(/\n+/)
    for (let s of lines) {
      s = s.trim()
      if (!s) continue
      let m = s.match(
        /^(会议时间|会议地点|会议主题|时间|地点|培训时间|培训地点|参会人员|参会人|报名方式|截止日期|截止时间|联系人|电话|邮箱|负责人|提交时间|报名时间|反馈时间)[：:]\s*(.+)$/,
      )
      if (m) {
        fields.push(field(m[1], m[2]))
        continue
      }
      const item = s.match(/^(\d{1,2}[.、)）](?!\d)|[•●▪*-]\s+)\s*(.+)$/)
      if (item) {
        const seq = /^\d/.test(item[1])
        if (fields.length || (group.length && ordered !== seq)) flush()
        ordered = seq
        group.push(mark(item[2]))
        continue
      }
      flush()
      if (/^(?:[一二三四五六七八九十]+、|（[一二三四五六七八九十]+）)/.test(s)) {
        result += part(s.startsWith('（') ? 'h2' : 'h1', esc(s))
        continue
      }
      const section = s.match(
        /^(项目进展|本周进展|本次需求|关键数据|存在问题|下周计划|下一步|工作安排|风险提醒|核心结论|注意事项|后续安排|今日进展|明日计划|需要协助|培训内容|验收步骤|准备事项|现场记录|操作步骤|执行流程)[：:]\s*(.*)$/,
      )
      if (section) {
        result += part('h1', esc(section[1]))
        s = section[2]
        if (!s) continue
      }
      const meeting = s.match(
        /^(.{0,36}?(?:会议|评审会|例会|启动会))定于(.+?)在(.+?)(?:举行|召开|进行)[，,]请(.+?)(准时|按时)?(参加|出席)([。！!]?)$/,
      )
      if (meeting) {
        const [, name, time, room, who, when, verb, punct] = meeting
        result +=
          part('p', esc(name) + '：') +
          part('fields', field('会议时间', time) + field('会议地点', room) + field('参会人员', who)) +
          part('p', esc('请' + (when || '') + verb + punct))
        continue
      }
      const roles = [
        ...s.matchAll(
          /(?:^|[，,；;。])\s*((?:产品|设计|开发|研发|测试|市场|运营|销售|法务|财务|商务|技术|前端|后端)(?:侧|组|部|团队)?|[\u4e00-\u9fa5]{2,4}(?=负责(?!人)))(?=需要|负责|需|[：:])/g,
        ),
      ]
      if (roles.length > 1) {
        if (roles[0].index) result += part('p', esc(s.slice(0, roles[0].index)) + '：')
        let end = ''
        ordered = false
        roles.forEach((hit, i) => {
          let v = s.slice(hit.index + hit[0].length, roles[i + 1]?.index ?? s.length)
          if (i === roles.length - 1) {
            const cut = v.search(/[，。；](?=所有|请各|请于|以上|如有|其他|有问题|请及时|如需)/)
            if (cut >= 0) {
              end = v.slice(cut + 1)
              v = v.slice(0, cut)
            }
          }
          group.push(
            emph(hit[1]) +
              '：' +
              mark(v.replace(/^(?:需要|需|[:：])\s*/, '').replace(/[，。；]$/, '')) +
              '。',
          )
        })
        flush()
        if (end) result += part('p', mark(end))
        continue
      }
      let tasks = s.split(/[；;]/).filter(Boolean)
      const steps = s.split(/(?<=[，。；])(?=首先|然后|接着|其次|最后|第[一二三四五六七八九十]+步)/)
      if (steps.length > 1) tasks = steps
      if (tasks.length > 2 || (section && tasks.length > 1) || steps.length > 1) {
        const prefix = tasks[0].match(/^([^：]{1,24}：)(.+)/)
        if (prefix) {
          result += part('p', esc(prefix[1]))
          tasks[0] = prefix[2]
        }
        ordered = steps.length > 1 || /步骤|流程/.test(section?.[1] || s)
        group = tasks.map((x) => mark(x.trim()))
        flush()
        continue
      }
      let p = ''
      for (const sentence of s.split(/(?<=[。！？])/)) {
        if (p && (p.length > 52 || /^(?:此外|下一步|同时|请各|另外|关于|最终决定)/.test(sentence))) {
          result += part('p', mark(p))
          p = ''
        }
        p += sentence
      }
      const decision = section?.[1] === '核心结论' || /最终决定|评审结论/.test(p)
      result += part(decision ? 'decision' : 'p', mark(p))
    }
    flush()
    return result
  }
  function gBuild(original, kind, structures = new Map()) {
    const root = document.createElement('div')
    root.innerHTML = original
    const [, , h1, h2, line, gap, top, lower, item, indent, media, adjacent] = gStyles[kind]
    const blue = kind === 'fresh',
      formal = kind === 'formal',
      compact = kind === 'compact'
    const color = formal ? '#191919' : '#252525',
      accent = blue ? '#0A59F7' : '#191919',
      heading = blue ? '#17448C' : '#191919'
    const base =
      'font:400 14px/' +
      line +
      ' "Microsoft YaHei","微软雅黑",sans-serif;color:' +
      color +
      ';text-align:left;text-indent:0;'
    const px = (n) => n + 'px'
    const card = 'background:#F2F7FF;border-radius:6px;padding:12px 16px;margin:16px 0;'
    let stopped = false,
      n = 0,
      sub = 0,
      previousImage = null
    const num = (i) => (i <= 10 ? '一二三四五六七八九十'[i - 1] : String(i))
    if (
      kind === 'general' &&
      root.childNodes.length === 1 &&
      root.firstChild.nodeType === 3 &&
      root.textContent.length < 45 &&
      root.textContent === root.textContent.trim() &&
      gStructure(root.textContent) === '<div data-g="p">' + escapeHTML(root.textContent) + '</div>'
    )
      return original
    const semantic = (e) =>
      e.matches('mark,[data-status],[data-color-role]') ||
      /(?:red|#(?:f00|e84026)|rgb\(2\d\d, [0-9]{1,2},)/i.test(
        e.style.color || e.getAttribute('color') || '',
      ) ||
      (/风险|异常|通过|逾期|失败/.test(e.textContent) && !!e.style.color)
    function restyle(e) {
      const k = e.dataset.g
      if (!k) return
      let css = base + 'margin:0 0 ' + gap + 'px;'
      const deadline =
        k === 'p' &&
        e.textContent.length <= 160 &&
        /(?:截止|报名前|报名方式|报名链接|反馈时间|提交期限|(?:日|点|:\d\d)前.{0,12}(?:提交|完成|反馈|确认|报名|发送))/.test(
          e.textContent,
        )
      if (k === 'fields' || k === 'decision' || deadline) {
        if (
          blue &&
          !e.querySelector('[data-info-card],[data-local-layout="focus"]') &&
          !e.parentElement?.closest('[data-info-card],[data-local-layout="focus"]')
        )
          css += k === 'decision' ? card.replace('#F2F7FF', '#EAF2FF') : card
      } else if (k === 'field') css = base + 'margin:0 0 ' + (compact ? 2 : 6) + 'px;'
      else if (k === 'h1' || k === 'h2') {
        const big = k === 'h1'
        css =
          base +
          'color:' +
          heading +
          ';font-size:' +
          px(big ? h1 : h2) +
          ';font-weight:600;margin:' +
          px(top) +
          ' 0 ' +
          px(lower) +
          ';'
        e.querySelector('[data-auto-number]')?.remove()
        if (big) {
          n++
          sub = 0
        } else sub++
        if (formal && !/^(?:[一二三四五六七八九十0-9]+[、.]|（.+?）)/.test(e.textContent)) {
          const x = document.createElement('span')
          x.dataset.autoNumber = ''
          x.textContent = big ? num(n) + '、' : '（' + num(sub) + '）'
          e.prepend(x)
        }
      } else if (formal && e.textContent.length >= 55 && /^[\u4e00-\u9fa5]/.test(e.textContent))
        css += 'text-indent:2em;'
      e.style.cssText = css
    }
    function decorate(e) {
      if (e.closest('[data-info-card],[data-local-layout="focus"]')) return
      if (e.matches('[data-g]')) restyle(e)
      if (e.matches('[data-g-label]'))
        e.style.cssText =
          'display:inline-block;min-width:5em;margin-right:12px;font-weight:600;color:' + heading
      if (e.matches('[data-g-key]')) e.style.cssText = 'font-weight:600;color:' + accent
      if (e.matches('ul,ol')) {
        e.style.paddingInlineStart = px(indent)
        e.style.margin = '0 0 ' + px(gap)
        e.style.lineHeight = line
        e.style.listStyleType = formal || e.matches('ol') ? 'decimal' : 'disc'
        e.style.fontSize = '14px'
        e.style.fontFamily = 'Microsoft YaHei, sans-serif'
        for (const li of e.children) {
          if (li.tagName !== 'LI') continue
          li.style.marginBlock = px(item)
          li.style.textIndent = '0'
          li.style.color = blue ? accent : color
          if (e.hasAttribute('data-g-list') && !li.querySelector('[data-g-value]')) {
            const v = document.createElement('span')
            v.dataset.gValue = ''
            v.append(...li.childNodes)
            li.append(v)
          }
          if (li.firstElementChild?.hasAttribute('data-g-value'))
            li.firstElementChild.style.color = color
        }
      }
    }
    function formatPlain(t) {
      if (!structures.has(t)) structures.set(t, gStructure(t))
      const tpl = document.createElement('template')
      tpl.innerHTML = structures.get(t)
      const frag = tpl.content
      frag.querySelectorAll('*').forEach(decorate)
      return frag
    }
    function visit(e) {
      if (stopped) return
      if (e.nodeType === 3) {
        const q = e.data.indexOf(gQuote)
        const part = q < 0 ? e.data : e.data.slice(0, q)
        if (q >= 0) stopped = true
        if (!part.trim()) return
        if (e.parentNode === root) {
          const f = formatPlain(part)
          if (q >= 0) f.append(e.data.slice(q))
          e.replaceWith(f)
        } else if (q < 0) e.data = e.data.replace(/[ \t\u00a0]{2,}/g, ' ')
        return
      }
      if (e.nodeType !== 1) return
      if (e.matches(gFence)) {
        if (e.textContent.includes(gQuote)) stopped = true
        return
      }
      if (e.textContent.includes(gQuote)) {
        ;[...e.childNodes].forEach(visit)
        return
      }
      if (e.matches('img,table')) {
        if (e.matches('img')) {
          const neighbor = (x) =>
            !x ||
            (x.nodeType === 1 && x.matches('img,div,p,br,table')) ||
            (x.nodeType === 3 && !x.data.trim())
          const solo = neighbor(e.previousSibling) && neighbor(e.nextSibling)
          e.style.maxWidth = '100%'
          if ((parseFloat(e.style.width || e.width) || e.naturalWidth) > beautyEditor.clientWidth - 48)
            e.style.height = 'auto'
          if (solo) {
            e.style.display = 'block'
            e.style.marginBlock = px(media)
            if (e.previousElementSibling === previousImage && previousImage) {
              previousImage.style.marginBottom = px(adjacent)
              e.style.marginTop = px(adjacent)
            }
            previousImage = e
          }
        } else {
          e.style.maxWidth = '100%'
          e.style.marginBlock = px(media)
          for (const cell of e.querySelectorAll('td,th'))
            if (!cell.style.padding && !e.hasAttribute('cellpadding')) cell.style.padding = '6px 10px'
        }
        return
      }
      if (e.matches('[data-info-card],[data-local-layout="focus"]')) return
      if (e.matches('[data-local-layout]')) {
        e.style.fontSize = '14px'
        e.style.fontFamily = 'Microsoft YaHei, sans-serif'
        e.style.lineHeight = line
        for (const el of [e, ...e.querySelectorAll('span,strong')]) {
          if (el.closest('[data-info-card],[data-local-layout="focus"]')) continue
          if (el.style.backgroundColor)
            el.style.cssText +=
              ';background:' +
              (blue ? '#F2F7FF' : 'transparent') +
              ';padding:' +
              (blue ? '12px 16px' : '0') +
              ';margin:12px 0;'
          if (el.tagName === 'STRONG') el.style.color = accent
          if (el.getAttribute('role') === 'listitem') el.style.marginBlock = px(item)
        }
        return
      }
      if (e.matches('[data-g],[data-g-list]')) {
        decorate(e)
        e.querySelectorAll('[data-g],[data-g-label],[data-g-key],[data-g-list]').forEach(decorate)
        return
      }
      if (e.matches('h1,h2,h3,h4,h5,h6')) {
        e.dataset.g = e.matches('h1,h2') ? 'h1' : 'h2'
        restyle(e)
        return
      }
      if (e.matches('ul,ol')) decorate(e)
      if (e.matches('li') && !e.querySelector('[data-g-value]') && e.style.color && blue) {
        const val = document.createElement('span')
        val.dataset.gValue = ''
        val.style.color = color
        while (e.firstChild && !(e.firstChild.nodeType === 1 && e.firstChild.matches('ul,ol')))
          val.append(e.firstChild)
        e.prepend(val)
      }
      if (
        e.parentNode === root &&
        e.matches('span,font,b,strong') &&
        !semantic(e) &&
        !e.children.length &&
        e.textContent.trim() &&
        (e.style.fontSize || e.style.backgroundColor || e.textContent.length > 40) &&
        root.children.length === 1 &&
        root.childNodes.length === 1
      ) {
        e.replaceWith(formatPlain(e.textContent))
        return
      }
      if (
        e.matches('p,div') &&
        e.parentNode === root &&
        !semantic(e) &&
        !e.querySelector(
          gFence +
            ',img,table,ul,ol,[data-local-layout],[data-g],h1,h2,h3,div,p,mark,[data-status],b,strong,em,i,u,br,span[style*="color"]',
        )
      ) {
        if (e.textContent.trim()) {
          e.replaceWith(formatPlain(e.textContent))
          return
        }
      }
      if (e.matches('p,div') && !e.textContent.trim() && !e.querySelector('img,table')) {
        if (e.previousElementSibling?.matches('[data-g],ul,ol,[data-g-empty]')) e.remove()
        else e.dataset.gEmpty = ''
        return
      }
      if (e.matches('span,p,div,font,b,strong') && !semantic(e) && !e.hasAttribute('data-g-value')) {
        for (const a of ['face', 'size', 'color']) e.removeAttribute(a)
        if (e.matches('div,p')) e.style.cssText = base + 'margin:0 0 ' + px(gap)
        else {
          for (const k of [
            'font-family',
            'font-size',
            'background',
            'background-color',
            'color',
            'text-indent',
            'line-height',
          ])
            e.style.removeProperty(k)
          if (e.textContent.length > 36) e.style.fontWeight = '400'
        }
      }
      ;[...e.childNodes].forEach(visit)
    }
    const nodes = [...root.childNodes]
    for (let i = 0; i < nodes.length; i++) {
      const e = nodes[i]
      const plain = (x) =>
        x?.nodeType === 1 &&
        x.matches('p,div') &&
        !x.attributes.length &&
        !x.children.length &&
        !x.textContent.includes(gQuote)
      const numbered = (x) => plain(x) && /^\s*(?:\d{1,2}[.、)）](?!\d)|[•●▪*-]\s)/.test(x.textContent)
      const field = (x) =>
        plain(x) &&
        /^(会议时间|时间|会议地点|地点|培训时间|培训地点|参会人员|参会人|报名方式|截止时间|联系人|电话|邮箱|负责人)[：:]/.test(
          x.textContent,
        )
      const match = numbered(e) ? numbered : field(e) ? field : null
      if (!stopped && match && match(nodes[i + 1])) {
        const lines = [e.textContent]
        while (match(nodes[i + 1])) {
          lines.push(nodes[++i].textContent)
          nodes[i].remove()
        }
        e.replaceWith(formatPlain(lines.join('\n')))
      } else visit(e)
    }
    return root.innerHTML
  }
  const beautyMenu = document.createElement('div')
  beautyMenu.className = 'beautify-menu'
  beautyMenu.hidden = true
  beautyMenu.setAttribute('role', 'menu')
  document.body.append(beautyMenu)
  const gIcon = $('#selectionSmartEdit svg').outerHTML.replaceAll(
    'selectionAiGradient',
    'globalAiGradient',
  )

  const beautyState = {
    phase: 'idle',
    timer: null,
    compare: false,
    cache: new Map(),
    style: '',
    anchor: null,
  }
  const gs = beautyState
  function beautyCloseMenu() {
    beautyMenu.hidden = true
    gs.anchor?.setAttribute('aria-expanded', 'false')
    gs.anchor = null
  }
  function gOpen(btn) {
    if (gs.anchor === btn) {
      beautyCloseMenu()
      return
    }
    beautyCloseMenu()
    gs.anchor = btn
    btn.setAttribute('aria-expanded', 'true')
    const inPreview = gs.phase === 'preview'
    beautyMenu.innerHTML = Object.entries(gStyles)
      .map(([k, v]) => {
        const role = inPreview
          ? 'role="menuitemradio" aria-checked="' + (gs.style === k) + '"'
          : 'role="menuitem"'
        return (
          '<button type="button" ' +
          role +
          ' data-style="' +
          k +
          '"><b>' +
          v[0] +
          '</b><small>' +
          v[1] +
          '</small></button>'
        )
      })
      .join('')
    beautyMenu.hidden = false
    beautyPosition()
  }
  function beautyPosition() {
    const r = beautyArea.getBoundingClientRect()
    if (!beautyStage.hidden) {
      Object.assign(beautyStage.style, {
        left: r.left + 'px',
        top: r.top + 'px',
        width: r.width + 'px',
        height: r.height + 'px',
      })
    }
    if (!beautyFloat.hidden) {
      const height = gs.phase === 'generating' ? 48 : 96
      Object.assign(beautyFloat.style, {
        width: Math.min(gs.phase === 'generating' ? 480 : 560, r.width - 24) + 'px',
        left: r.left + r.width / 2 + 'px',
        top: Math.max(r.top + 4, r.bottom - 80 - height) + 'px',
      })
    }
    if (gs.anchor) {
      const b = gs.anchor.getBoundingClientRect()
      beautyMenu.style.maxHeight = Math.max(96, Math.max(b.top, innerHeight - b.bottom) - 20) + 'px'
      const h = beautyMenu.offsetHeight
      beautyMenu.style.left =
        Math.max(
          8,
          Math.min(innerWidth - beautyMenu.offsetWidth - 8, b.right - beautyMenu.offsetWidth),
        ) + 'px'
      beautyMenu.style.top =
        Math.max(8, b.bottom + h + 12 < innerHeight ? b.bottom + 6 : b.top - h - 6) + 'px'
    }
  }
  beautyMenu.addEventListener('mousedown', (e) => e.preventDefault())
  beautyMenu.onclick = (e) => {
    const k = e.target.closest('[data-style]')?.dataset.style
    if (k) {
      beautyStart(k)
    }
  }
  const gOld = $('#beautyOriginal').parentElement,
    gNew = $('#beautyResult').parentElement
  let gLastView = null
  function gLink(from, to) {
    if (!to.clientHeight) return
    const src = from.lastElementChild,
      dst = to.lastElementChild
    const total = from.scrollHeight - from.clientHeight,
      other = to.scrollHeight - to.clientHeight
    let value = (from.scrollTop / Math.max(1, total)) * other
    if (
      src.children.length === dst.children.length &&
      src.children.length > 1 &&
      from.scrollTop > 0 &&
      from.scrollTop < total - 4
    ) {
      const i = [...src.children].findLastIndex(
        (e) => e.getBoundingClientRect().top <= from.getBoundingClientRect().top + 40,
      )
      if (i >= 0) {
        const a = src.children[i],
          b = dst.children[i]
        value =
          to.scrollTop +
          b.getBoundingClientRect().top -
          to.getBoundingClientRect().top -
          40 +
          ((from.getBoundingClientRect().top + 40 - a.getBoundingClientRect().top) * b.offsetHeight) /
            Math.max(1, a.offsetHeight)
      }
    }
    to.scrollTop = value
  }
  function formatViewMessage(original) {
    return original ? '正在查看原文' : gs.scope ? '正在预览选中内容的排版' : '正在预览全文排版'
  }
  function gCompare(flag) {
    const from = gs.compare ? gOld : gNew,
      to = flag ? gOld : gNew
    if (from !== to) {
      if (
        !gLastView ||
        gLastView.pane !== from ||
        gLastView.y !== from.scrollTop ||
        gLastView.width !== from.clientWidth ||
        gLastView.height !== from.scrollHeight
      )
        gLink(from, to)
      gLastView = { pane: to, y: to.scrollTop, width: to.clientWidth, height: to.scrollHeight }
    }
    gs.compare = flag
    beautyStage.classList.toggle('show-original', flag)
    gOld.inert = !flag
    gNew.inert = flag
    const msg = beautyFloat.querySelector('.beautify-message')
    if (msg) msg.textContent = formatViewMessage(flag)
  }
  function gRender() {
    const loading = gs.phase === 'generating'
    beautyFloat.hidden = false
    beautyFloat.classList.toggle('generating', loading)
    beautyFloat.innerHTML =
      '<div class="beautify-float-inner ' +
      (loading ? 'beautify-generating' : '') +
      '"><div class="beautify-top">' +
      gIcon.replaceAll('globalAiGradient', 'bubbleAiGradient') +
      '<span class="beautify-message">' +
      (loading ? '正在调整排版…' : formatViewMessage(gs.compare)) +
      '</span>' +
      (loading
        ? '' + formatPauseButton('data-do') + '</div>'
        : '</div><div class="beautify-actions"><label><input type="checkbox" ' +
          (gs.compare ? 'checked' : '') +
          '>查看原文</label><button class="smart-adjust-button" data-do="styles" aria-haspopup="menu" aria-expanded="false">' +
          gStyles[gs.style][0] +
          '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button><span style="flex:1"></span><button data-do="discard">弃用</button><button class="beautify-apply" data-do="apply">应用</button></div>') +
      '</div>'
    beautyPosition()
  }
  function formatPauseButton(attr) {
    return (
      '<button type="button" class="smart-write-send" ' +
      attr +
      '="pause" title="暂停生成" aria-label="暂停生成">' +
      smartPauseIcon +
      '</button>'
    )
  }
  function scheduleFormat(job, run, delay) {
    job.resumeWork = run
    job.remaining = delay
    job.startedAt = performance.now()
    job.timer = setTimeout(() => {
      job.resumeWork = null
      run()
    }, delay)
  }
  function toggleFormatPause(job, button) {
    if (!job?.resumeWork) return
    const label = button.parentElement.querySelector('.beautify-message')
    const paused = label.classList.toggle('is-paused')
    if (paused) {
      clearTimeout(job.timer)
      job.remaining = Math.max(0, job.remaining - (performance.now() - job.startedAt))
      label.dataset.progress = label.textContent
      label.textContent = '已暂停'
    } else {
      label.textContent = label.dataset.progress
      scheduleFormat(job, job.resumeWork, job.remaining)
    }
    button.innerHTML = paused ? smartSendIcon : smartPauseIcon
    button.title = paused ? '继续生成' : '暂停生成'
    button.setAttribute('aria-label', button.title)
  }
  function beautyReset() {
    gs.resumeWork = null
    const active = gs.phase !== 'idle'
    clearTimeout(gs.timer)
    beautyCloseMenu()
    gs.phase = 'idle'
    gs.cache.clear()
    gs.plans = null
    gs.scope = null
    gs.structures = null
    gs.style = ''
    gs.compare = false
    gs.original = ''
    gs.result = ''
    beautyStage.hidden = beautyFloat.hidden = true
    $('#beautyOriginal').replaceChildren()
    $('#beautyResult').replaceChildren()
    if (active) {
      $('#modal').inert = false
      beautyEditor.style.visibility = ''
      beautyArea.scrollTop = gs.scroll
      updateEditorPrompt()
    }
  }
  function gStop(msg) {
    gs.resumeWork = null
    clearTimeout(gs.timer)
    if (gs.style) {
      gs.phase = 'preview'
      gRender()
    } else beautyReset()
    if (msg) toast(msg)
  }
  function runLayout(range, kind = 'general') {
    if (!range || range.collapsed || !beautyEditor.contains(range.commonAncestorContainer)) {
      toast('请先选择正文内容')
      return
    }
    const full = fullBodyRange(beautyEditor, range) && gValid()
    if (!full && !localEligible(range)) {
      toast('请选择可编辑的正文文字')
      return
    }
    beautyStart(kind, full ? null : range.cloneRange())
  }
  function makeLayout(kind) {
    if (!gs.scope) return gBuild(gs.original, kind, gs.structures)
    const r = gs.scope || authoredRange()
    if (!r || !beautyEditor.contains(r.commonAncestorContainer)) throw Error()
    const card =
      kind === 'fresh' &&
      /时间|地点|会议室|参会|截止|结论|决定|安排|提醒|负责人|风险|日期|议程|\d{1,2}[:：]\d{2}/.test(
        r.toString(),
      )
    const plan = localPrepare(r, card ? 'focus' : 'tidy', kind)
    gs.plans.set(kind, plan)
    return plan.clone.innerHTML
  }
  function beautyStart(kind, scope = null) {
    beautyCloseMenu()
    if (
      gs.phase === 'generating' ||
      (!scope && !gs.scope && !gValid()) ||
      (gs.phase === 'preview' && kind === gs.style)
    )
      return
    closeToolMenus()
    if (gs.phase === 'idle') {
      clearTableSelection()
      clearImageSelection()
      selectionToolbar.hidden = true
      if (!$('#smartWritePanel').hidden) {
        closeSmartWrite(false)
        resetSmartWrite()
      }
      quickClose()
      hideRecipientMenu()
      closeAddressPopup()
      commitComposeHistory()
      gs.plans = new Map()
      gs.scope = scope
      gs.structures = new Map()
      gs.original = beautyEditor.innerHTML
      gs.scroll = beautyArea.scrollTop
      $('#modal').inert = true
      $('#beautyOriginal').innerHTML = gs.original
    }
    const cached = gs.cache.has(kind)
    gs.phase = 'generating'
    gRender()
    scheduleFormat(
      gs,
      () => {
        try {
          if (gs.original !== beautyEditor.innerHTML) throw Error()
          const html = cached ? gs.cache.get(kind) : makeLayout(kind)
          if (!html) throw Error()
          if (html === gs.original) toast('当前内容已较规范，可切换排版方案')
          if (gs.compare) gCompare(false)
          const scroll = gs.style ? gNew.scrollTop : gs.scroll
          gs.cache.set(kind, html)
          gs.result = html
          gs.style = kind
          gs.phase = 'preview'
          $('#beautyResult').innerHTML = html
          beautyEditor.style.visibility = 'hidden'
          beautyStage.hidden = false
          gLastView = null
          gCompare(false)
          gNew.scrollTop = scroll
          gRender()
        } catch {
          gStop(gs.style ? '风格切换失败，请重试' : '排版优化失败，请重试')
        }
      },
      cached ? 0 : 2300,
    )
  }
  beautyFloat.onchange = (e) => {
    if (e.target.type === 'checkbox') gCompare(e.target.checked)
  }
  beautyFloat.onclick = (e) => {
    const b = e.target.closest('[data-do]')
    if (!b) return
    const action = b.dataset.do
    if (action === 'styles') gOpen(b)
    if (action === 'pause') toggleFormatPause(gs, b)
    if (action === 'discard') beautyReset()
    if (action === 'apply' && gs.phase === 'preview') {
      if (gs.original !== beautyEditor.innerHTML) {
        beautyReset()
        toast('排版优化失败，请重试')
        return
      }
      if (gs.compare) gCompare(false)
      const y = gNew.scrollTop
      commitComposeHistory()
      const plan = gs.plans.get(gs.style)
      let caret = gs.scope?.cloneRange()
      try {
        if (plan) {
          plan.ops.forEach((op) => op())
          const last = plan.applied.at(-1)
          if (last?.isConnected) {
            caret = document.createRange()
            caret.setStartAfter(last)
            caret.collapse(true)
          }
        } else {
          beautyEditor.innerHTML = gs.result
          beautyAppliedStyle = gs.style
        }
      } catch {
        beautyEditor.innerHTML = gs.original
        beautyReset()
        toast('排版优化失败，请重试')
        return
      }
      beautyReset()
      editorHasChosenFormat = true
      if (!caret) caret = authoredRange()
      caret.collapse(false)
      localSelect(caret)
      beautyArea.scrollTop = y
      updateEditorPrompt()
      commitComposeHistory()
      toast('已应用智能排版')
    }
  }
  beautyStage.onclick = (e) => e.preventDefault()
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!beautyMenu.contains(e.target) && !gs.anchor?.contains(e.target)) beautyCloseMenu()
    },
    true,
  )
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && (!beautyMenu.hidden || gs.phase !== 'idle')) {
        e.preventDefault()
        e.stopImmediatePropagation()
        if (!beautyMenu.hidden) beautyCloseMenu()
        else beautyReset()
        return
      }
      if (gs.phase !== 'idle' && (e.ctrlKey || e.metaKey) && !['c', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    },
    true,
  )
  window.addEventListener('resize', beautyPosition)
  new ResizeObserver(beautyPosition).observe(beautyArea)
  // Use the current selection, falling back to authored text before signatures and quoted mail.
  function authoredRange() {
    const r = document.createRange()
    r.selectNodeContents(beautyEditor)
    const w = document.createTreeWalker(beautyEditor, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
    let n
    while ((n = w.nextNode())) {
      if (n.nodeType === 1 && n.matches('[data-compose-signature],blockquote')) {
        r.setEndBefore(n)
        break
      }
      if (n.nodeType === 3 && n.data.includes(gQuote)) {
        r.setEnd(n, n.data.indexOf(gQuote))
        break
      }
    }
    return r
  }
  const fixedButton = document.createElement('button'),
    fixedMenu = document.createElement('div')
  fixedButton.id = 'fixedAI'
  fixedButton.type = 'button'
  fixedButton.title = 'AI 助手'
  fixedButton.setAttribute('aria-label', 'AI 助手')
  fixedButton.setAttribute('aria-expanded', 'false')
  fixedButton.setAttribute('aria-haspopup', 'menu')
  fixedButton.innerHTML =
    gIcon.replaceAll('globalAiGradient', 'fixedAIGradient') +
    '<svg viewBox="0 0 16 16"><path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  fixedMenu.id = 'fixedMenu'
  fixedMenu.hidden = true
  fixedMenu.setAttribute('role', 'menu')
  document.body.append(fixedMenu)
  let fixedRange = null
  bindTones(fixedMenu)
  function hideFixed() {
    hideTone()
    fixedMenu.hidden = true
    fixedButton.setAttribute('aria-expanded', 'false')
  }
  const fixedAIDivider = document.createElement('span')
  fixedAIDivider.id = 'fixedAIDivider'
  fixedAIDivider.className = 'format-sep'
  fixedAIDivider.setAttribute('aria-hidden', 'true')
  function pinFixed(on) {
    hideFixed()
    if (on) toolbarItems.before(fixedButton, fixedAIDivider)
    else {
      fixedButton.remove()
      fixedAIDivider.remove()
    }
    layoutToolbar()
  }
  let pinValue = false
  try {
    pinValue = bridge.pinned()
  } catch {}
  pinFixed(pinValue)
  fixedButton.onmousedown = fixedMenu.onmousedown = (e) => e.preventDefault()
  fixedButton.onclick = (e) => {
    e.stopPropagation()
    if (!fixedMenu.hidden) {
      hideFixed()
      return
    }
    if (!$('#smartWritePanel').hidden) {
      toast('请先完成当前 AI 操作')
      return
    }
    const sel = getSelection()
    fixedRange =
      sel.rangeCount && beautyEditor.contains(sel.getRangeAt(0).commonAncestorContainer)
        ? sel.getRangeAt(0).cloneRange()
        : null
    const has = !!fixedRange && !fixedRange.collapsed
    const range = has ? fixedRange : authoredRange()
    const ok = !!range.toString().trim()
    const action = (key, label, enabled = ok) =>
      '<button type="button" role="menuitem" data-ai="' +
      key +
      '" ' +
      (enabled ? '' : 'disabled') +
      '>' +
      label +
      '</button>'
    smartPresetIndex = -1
    fixedMenu.innerHTML =
      action('write', smartReplyContext ? '智能回复' : '智能写信', true) +
      '<hr>' +
      editRows(editChoices(true), ok, has ? '智能编辑 · 选中内容' : '智能编辑 · 全文')
    fixedMenu.scrollTop = 0
    selectionToolbar.hidden = true
    closeToolMenus()
    fixedButton.setAttribute('aria-expanded', 'true')
    fixedMenu.hidden = false
    const r = fixedButton.getBoundingClientRect(),
      space = innerHeight - r.bottom - 16
    fixedMenu.style.left = Math.max(8, Math.min(r.left, innerWidth - fixedMenu.offsetWidth - 8)) + 'px'
    fixedMenu.style.maxHeight = Math.max(60, space, r.top - 16) + 'px'
    fixedMenu.style.top =
      (fixedMenu.offsetHeight > space ? r.top - fixedMenu.offsetHeight - 6 : r.bottom + 6) + 'px'
  }
  function fixedCommand(item) {
    const selected = fixedRange && !fixedRange.collapsed
    const r = selected ? fixedRange : authoredRange()
    hideFixed()
    if (item.local) {
      if (selected) runLayout(r, item.local)
      else if (gValid()) beautyStart(item.local)
      else toast('请选择可排版的正文文字')
      return
    }
    floatingSelection = r.cloneRange()
    $('#selectionSmartEdit').click()
    if (smartEditRange) useEditChoice(item)
  }
  fixedMenu.onclick = (e) => {
    const b = e.target.closest('button')
    if (!b || b.disabled) return
    e.stopPropagation()
    if (b.dataset.ai === 'write') {
      hideFixed()
      quickInsertRange = fixedRange?.cloneRange() || authoredRange()
      quickInsertRange.collapse(false)
      openSmartWrite(true)
      return
    }
    const item = editChoices(true)[Number(b.dataset.smartPreset)]
    if (item?.tone) {
      openTone(b, true)
      return
    }
    if (item) fixedCommand(item)
  }
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (
        !toneFly.contains(e.target) &&
        !fixedMenu.contains(e.target) &&
        !fixedButton.contains(e.target) &&
        !fixedMenu.hidden
      )
        hideFixed()
    },
    true,
  )
  window.addEventListener('resize', hideFixed)
  window.addEventListener(
    'keydown',
    (e) => {
      if (!fixedMenu.hidden && e.key === 'Escape') {
        hideFixed()
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    },
    true,
  )

  const disposeOptions = installOptions({
    getPriority: () => composeImportance,
    setPriority: (value) => {
      composeImportance = value
      updateComposeOptions()
    },
    returnTo: (input) => {
      recipientDetailsReturn = input
    },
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
  })
  openCompose(seed.mode)
}
