import { icon } from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import { escape as esc } from './state.js'

const copyIcon = icon('action/copy','',{size:16})
export function peopleTools(title) {
  return '<span class="people-tools"><button type="button" class="more-recipients" hidden></button>' +
    '<button type="button" class="copy-people" title="复制全部'+title+'" aria-label="复制全部'+title+'">'+copyIcon+'</button></span>'
}

export function layoutReader(host) {
  for (const row of host.querySelectorAll('.people:has(.people-tools)')) {
    const members = [...row.querySelectorAll('.person-item')]
    const more = row.querySelector('.more-recipients')
    more.hidden = true
    members.forEach(el => el.hidden = false)
    const lines = row.closest('.summary-address') ? 1 : 2
    const top = row.getBoundingClientRect().top
    const tools = row.querySelector('.people-tools')
    const limit = top + (lines - 0.5) * Math.max(tools.offsetHeight,members[0].offsetHeight)
    let count = 0
    while (members.length && (tools.getBoundingClientRect().top > limit ||
      tools.getBoundingClientRect().right > row.getBoundingClientRect().right + 0.5)) {
      members.pop().hidden = true
      more.hidden = false
      more.textContent = '+其他' + (++count) + '人'
    }
  }
  // Keep contact actions reachable even when the reader pane is narrow.
  const bounds = host.getBoundingClientRect()
  for (const panel of host.querySelectorAll('.recipient-hover-card__panel')) {
    const anchor = panel.parentElement.getBoundingClientRect()
    if (!anchor.width) continue
    const maxLeft = Math.max(bounds.left, bounds.right - panel.offsetWidth)
    panel.style.left = Math.min(0, maxLeft - anchor.left) + 'px'
  }
  for (const grid of host.querySelectorAll('.file-grid')) {
    const fold = grid.closest('.files').querySelector('[data-op=fold]')
    const files = [...grid.children]
    files.forEach(file => file.hidden = false)
    const extra = files.filter(file => file.offsetTop > files[0].offsetTop)
    fold.hidden = !extra.length
    if (!grid.classList.contains('files-open')) extra.forEach(file => file.hidden = true)
  }
}

async function copyContacts(entries, notice) {
  const value = entries.map(p => p.address ? p.name+' <'+p.address+'>' : p.name).join('; ')
  try {
    await navigator.clipboard.writeText(value)
    notice.textContent = '已复制'
    setTimeout(() => { if (notice.textContent === '已复制') notice.textContent = '' },1600)
  } catch {
    const input = document.createElement('textarea')
    input.readOnly = true
    input.value = value
    input.setAttribute('aria-label','复制联系人')
    notice.replaceChildren('请按 Ctrl+C 或 ⌘C 复制',input)
    input.select()
    input.onblur = () => notice.replaceChildren()
  }
}

export function handlePeople(target,scope) {
  const row = target.closest('.people')
  const entries = [...row.querySelectorAll('.person-item')].map(el => ({
    name:el.dataset.name,address:el.dataset.address, tone:el.dataset.presence
  }))
  if (target.closest('.copy-people')) return copyContacts(entries,scope.querySelector('.notice'))
  const dialog = document.createElement('dialog')
  dialog.className = 'reader-roster'
  const title = row.previousElementSibling.textContent.replace(/[：　]/g,'') + '（' + entries.length + ' 人）'
  dialog.setAttribute('aria-label',title)
  dialog.innerHTML = '<header><strong>'+esc(title)+'</strong><button data-all>复制全部</button>'+
    '<button aria-label="关闭" data-close>'+icon('action/close','',{size:20})+'</button></header>'+
    '<div class="notice" role="status"></div><section>'+entries.map((p,i) =>
      '<div><i data-presence="'+esc(p.tone)+'"></i><span>'+esc(p.name)+'<small>'+esc(p.address)+'</small></span>'+
      '<button data-index="'+i+'" aria-label="复制'+esc(p.name)+'">'+copyIcon+'</button></div>').join('')+'</section>'
  dialog.onclick = e => {
    const button = e.target.closest('button')
    if (!button) return
    if (button.hasAttribute('data-close')) return dialog.close()
    copyContacts(button.hasAttribute('data-all') ? entries : [entries[button.dataset.index]],dialog.querySelector('.notice'))
  }
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  dialog.showModal()
}
