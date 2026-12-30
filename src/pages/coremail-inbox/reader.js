import { readMailCopy, previewMailCopy } from './writer/mail-attachment.js'
import { readDirectory, addContact } from '../../api/contacts.js'
import { icon as hmIcon } from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import { contactDetail } from './contacts.js'
import { togglePanel, fitMenu } from './menus.js'
import { fileAction, header, saveFiles, download } from './details.js'
import { isSearching, names } from '../../api/messages.js'
import { watch, update, current, state, act, escape as esc } from './state.js'
import { drawEditor } from './compose.js'
import { createSecondaryPageRuntime } from '@text-to-ui/pattern-runtime'
const editor = createSecondaryPageRuntime({ layout: 'new-page', mode: 'runtime' })
function messageBody(m) {
  if (m.html) return '<div class="writer-copy">'+m.html+'</div>'
  if (!m.content) return '<div class="plain">' + esc(m.body) + '</div>'
  const { lead, metrics, heading, items, note, signature } = m.content
  const cards = metrics
    ? '<div class="figures">' +
      metrics
        .map(
          ([label, value]) =>
            '<div class="metric"><span data-typography-role="body-m">' +
            esc(label) +
            '</span><strong data-typography-role="title-s">' +
            esc(value) +
            '</strong></div>'
        )
        .join('') +
      '</div>'
    : ''
  const points = items
    .map((line) => {
      const [label, detail] = line.split('｜')
      return (
        '<li>' + (detail ? '<strong>' + esc(label) + '</strong>　' + esc(detail) : esc(line)) + '</li>'
      )
    })
    .join('')
  return (
    '<section class="report"><p>' +
    esc(lead) +
    '</p>' +
    cards +
    '<h3 data-typography-role="subtitle-m">' +
    esc(heading) +
    '</h3><ul>' +
    points +
    '</ul>' +
    '<blockquote>' +
    esc(note) +
    '</blockquote><footer>' +
    esc(signature) +
    '</footer></section>'
  )
}
function threadMarkup(message, state, tool) {
  if (message.id !== 'result-1') return ''
  const toggle = tool('thread', state.threadOpen ? '收起会话' : '查看会话（4）', 'navigation/list')
  if (!state.threadOpen) return toggle
  return (
    toggle +
    state.thread
      .map(
        ({ sender, date, subject, body }) =>
          '<div class="contact"><strong>' +
          esc(sender) +
          '　' +
          esc(date) +
          '</strong><p>' +
          esc(subject) +
          '</p>' +
          esc(body) +
          '</div>'
      )
      .join('')
  )
}

export function mount(host, { renderComponent }) {
  const tool = (id, label, icon) =>
    '<span data-op="' +
    id +
    '">' +
    renderComponent('button', { label, icon }, 'toolbar-action') +
    '</span>'
  const folded = new Set()
  const stop = watch((s) => {
    const m = current()
    if (s.editor) {
      if (host.lastDraft !== s.editor) drawEditor(host, s.editor, readDirectory().rows, editor)
      host.lastDraft = s.editor
      return
    }
    host.lastDraft = null
    if (['设置', '日历'].includes(s.folder) && !isSearching(s)) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">' +
        s.folder +
        '</h2><p>' +
        (s.folder === '日历' ? '14:00　工作计划评审会 · WeMeeting' : '当前账号　zhaobohai@huawei.com') +
        '</p>'
      return
    }
    if (s.folder === '联系人') {
      host.innerHTML = contactDetail()
      return
    }
    if (s.multi) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">已选择 ' +
        s.checked.size +
        ' 封邮件</h2>' +
        (s.checked.size
          ? tool('read', '已读', 'action/mark-unread') + tool('delete', '删除', 'action/delete')
          : '') +
        [...s.checked]
          .map((id) => '<p>' + esc(s.rows.find((x) => x.id === id)?.subject) + '</p>')
          .join('')
      return
    }
    if (!m) {
      host.innerHTML = '<p data-typography-role="body-l">没有可阅读的邮件</p>'
      return
    }
    host.innerHTML = `<article class="letter">

${header(m, renderComponent, folded.has(m.id))}
${m.rank && s.query ? '<p class="reason" data-typography-role="body-m">智慧搜索 · 离线匹配　' + esc(m.reasons?.join(' · ') || '李东 · 上周') + '</p>' : ''}
<div class="body-copy" data-typography-role="body-l">${messageBody(m)}</div>
${threadMarkup(m, s, tool)}
${['已删除', '存档'].includes(m.folder) ? tool('restore', '移回收件箱', 'navigation/inbox') : ''}</article>`
    if (host.dataset.reading !== m.id) {
      host.dataset.reading = m.id
      host.closest('[data-pattern-region]')?.scrollTo(0, 0)
    }
  })
  host.onclick = (e) => {
    if (e.target.closest('#compose-layer')) return
    const addBtn = e.target.closest('[data-add-contact]')
    if (addBtn) {
      e.stopPropagation()
      if (!addBtn.disabled) {
        addContact({
          name: addBtn.dataset.personName || '联系人',
          email: addBtn.dataset.personEmail || '',
          department: addBtn.dataset.personDept || '陕西代表处',
          title: '同事',
          phone: '138-0000-0000',
          tel: '029-8888-0000',
          address: '西安办公区',
          group: '所有联系人',
          notes: '从邮件收件人添加'
        })
        addBtn.disabled = true
        addBtn.setAttribute('aria-label', '已在通讯录')
        addBtn.setAttribute('title', '已在通讯录')
        const iconSlot = addBtn.querySelector('[data-slot="icon"]')
        if (iconSlot) iconSlot.innerHTML = hmIcon('action/check', '', { size: 20 })
        const notice = host.querySelector('.notice')
        if (notice) notice.textContent = '已添加「' + addBtn.dataset.personName + '」到通讯录'
      }
      return
    }
    const hoverAct = e.target.closest('[data-hover-action]')
    if (hoverAct) {
      e.stopPropagation()
      const kind = hoverAct.dataset.hoverAction
      const name = hoverAct.dataset.personName || ''
      const email = hoverAct.dataset.personEmail || ''
      const notice = host.querySelector('.notice')
      if (kind === 'mail') {
        update({ editor: { mode: 'new', to: [{ name, email }], subject: '', body: '', source: '' } })
      } else if (kind === 'message') {
        if (notice) notice.textContent = '已发起消息沟通：' + name
      } else if (kind === 'call') {
        if (notice) notice.textContent = '正在呼叫：' + name
      }
      return
    }
    const id = e.target.closest('[data-op]')?.dataset.op
    const m = current(),
      quick = e.target.closest('[data-quick]')?.dataset.quick
    const menu = host.querySelector('.recipient-menu')
    const copy = e.target.closest('.writer-copy [data-mail-copy]')
    if (copy) return previewMailCopy(host.ownerDocument, readMailCopy(copy))
    const fileTrigger = e.target.closest('.file-grid [data-slot="menu-trigger"]')
    if (fileTrigger) fitMenu(fileTrigger.closest('article').querySelector('[role=menu]'), host)
    const entry = e.target.closest('.file-grid [role="menuitem"]')
    if (entry) {
      const index = [...host.querySelectorAll('.file-grid article')].indexOf(entry.closest('article'))
      fileAction(m, index, entry.dataset.action, host.querySelector('.notice'), state.rows)
      return
    }
    if (quick === 'more') {
      e.stopPropagation()
      togglePanel(e.target.closest('button'), menu)
      return
    }
    if (quick) {
      menu.hidden = true

      const button = e.target.closest('button')
      if (button?.hasAttribute('aria-haspopup')) {
        const panel = button.closest('[data-quick]').querySelector('[role=menu]')
        fitMenu(panel, host)
      }
      if (button && !button.hasAttribute('aria-haspopup')) act(quick, button.textContent.trim())
      return
    }
    if (id === 'fold') {
      if (folded.has(m.id)) folded.delete(m.id)
      else folded.add(m.id)
      update({})
    }
    if (id === 'save-all') {
      host.querySelector('.notice').textContent = saveFiles(m)
    }
    if (e.target.closest('.recipient-menu')) {
      const label = e.target.closest('[role=menuitem], [data-value], button')?.textContent.trim()
      const notice = host.querySelector('.notice'),
        people = names(m.recipients).split('　')
      if (label === '复制收件人')
        navigator.clipboard.writeText(people.join('；')).then(
          () => (notice.textContent = '已复制收件人'),
          () => (notice.textContent = people.join('；'))
        )
      if (label === '新建群组') {
        state.group = people
        notice.textContent = '已在本次会话中创建群组（' + people.length + ' 人）'
      }
      if (label === '按群组呼叫') notice.textContent = '离线演示，无法发起群组呼叫'
      menu.hidden = true
    }
    if (id === 'thread') update({ threadOpen: !state.threadOpen })
    if (id === 'read' || id === 'delete' || id === 'restore' || id === 'archive') act(id)
  }
  function command(e) {
    const m = current(),
      op = e.detail,
      notice = host.querySelector('.notice')
    if (!m || !notice) return
    if (op === 'export')
      download(
        m.subject + '.txt',
        m.subject + '\n' + m.author + '\n' + host.querySelector('.body-copy').innerText
      )
    if (op === 'print') host.ownerDocument.defaultView.print()
    if (op === 'zoom') host.querySelector('.body-copy').classList.toggle('magnified')
    if (op === 'find') {
      const q = window.prompt('查找邮件内容')
      if (q && !window.find(q, false, false, true)) notice.textContent = '未找到匹配内容'
    }
    const draft = {
      to: names(m.recipients).split('　'),
      cc: m.cc?.length ? names(m.cc).split('　') : [],
      subject: m.subject,
      body: m.body,
      ...m.editable,
      mode: op
    }
    if (op === 'reedit') update({ editor: draft })
    if (op === 'translate') notice.textContent = '离线演示未连接翻译服务'
    if (op === 'recall') {
      if (m.folder !== '已发送') notice.textContent = '仅可撤回本次会话中已发送的邮件'
      else {
        m.folder = '草稿箱'
        m.draft = { ...draft, mailId: m.id }
        choose({ folder: '草稿箱' })
      }
    }
    if (op === 'move')
      notice.innerHTML =
        '移动到 ' +
        tool('archive', '存档', 'action/archive') +
        tool('restore', '收件箱', 'navigation/inbox')
  }
  host.ownerDocument.addEventListener('mail-command', command)
  function close(e) {
    const menu = host.querySelector('.recipient-menu')
    if (menu && (e.key === 'Escape' || !e.target.closest('.quick'))) menu.hidden = true
  }
  host.ownerDocument.addEventListener('pointerdown', close, true)
  host.ownerDocument.addEventListener('keydown', close)
  return () => {
    stop()
    host.ownerDocument.removeEventListener('mail-command', command)
    host.ownerDocument.removeEventListener('pointerdown', close, true)
    host.ownerDocument.removeEventListener('keydown', close)
  }
}
import { choose } from './state.js'
