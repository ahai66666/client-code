import { LOCK_ICON_SVG } from './mail-icons.js'
import { displayName } from '../../api/contacts.js'
import { FLAG_FILL_ICON_SVG } from './mail-icons.js'
const displayPeople = value => names(value).split('　').map(displayName).join('、')
function statusIcons(mail) {
  const icons = [
    [mail.encrypted,'加密邮件',null],
    [mail.hasAttachment || mail.files?.length,'包含附件','object/attachment'],
    [mail.forwarded,'已转发','action/forward'],
    [['重要','紧急'].includes(mail.priority) || mail.highPriority,'重要','status/error'],
    [mail.important || mail.starred,'旗标',null]
  ]
  const content = icons.filter(([on]) => on).map(([,label,key]) =>
    '<span role="img" title="'+label+'" aria-label="'+label+'">'+
    (key ? icon(key,'',{size:16}) : label==='加密邮件' ? LOCK_ICON_SVG : FLAG_FILL_ICON_SVG)+'</span>').join('')
  return content ? '<span class="post-states">'+content+'</span>' : ''
}
import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { icon } from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import { quotedMessages, names, sentAt } from '../../api/messages.js'
import { state, conversation, escape as esc, update, act } from './state.js'
import { header } from './details.js'
import { togglePanel } from './menus.js'

function small(op, label) {
  return '<span data-op="' + op + '">' + render('button',{
    mode:'text', variant:'ghost', size:'small', label
  }) + '</span>'
}

function original(mail) {
  const fields = [
    ['发件人', displayName(mail.author)], ['发送时间', sentAt(mail)],
    ['收件人', displayPeople(mail.recipients)], ['抄送', mail.cc?.length && displayPeople(mail.cc)],
    ['主题', mail.subject]
  ]
  return '<strong data-typography-role="subtitle-m">原始邮件</strong><dl class="original-meta">' +
    fields.filter(([,value]) => value).map(([label,value]) =>
      '<dt>' + label + '</dt><dd>' + esc(value) + '</dd>').join('') +
    '</dl><div class="plain">' + esc(mail.body) + '</div>'
}

function attribution(mail) {
  const [day, time] = sentAt(mail).split(' ')
  const date = day.replace('-', '年').replace('-', '月') + '日周' +
    '日一二三四五六'[new Date(day + 'T12:00').getDay()]
  return '<div class="quote-attribution" data-typography-role="body-m">' +
    esc(displayName(mail.author)) + '于' + date + ' ' + time + ' 写道：</div><div class="plain">' +
    esc(mail.body) + '</div>'
}

export function quoteMarkup(mail, editing = false, toggled = false) {
  const history = quotedMessages(state, mail)
  if (!history.length) return ''
  const direct = state.threaded && !mail.isForward && mail.mode !== 'forward'
  const parts = direct && history.length > 1 ? [history[0],history.at(-1)] : history
  const content = parts.map((m,index) => index === parts.length - 1 ? original(m) : attribution(m)).join('')
  if (!state.threaded && !editing) return '<div class="quote-chain">' + content + '</div>'
  const visible = toggled !== Boolean(mail.isForward || mail.mode === 'forward' || (!editing && !mail.body))
  const label = direct ? '引用原文' : '引用全文'
  return '<section class="quote-area" data-quote-label="' + label + '">' +
    small('toggle-quote', (visible ? '收起' : '显示') + label) +
    '<div class="quote-chain"' + (visible ? '' : ' hidden') + '>' + content + '</div></section>'
}

export function toggleQuote(target) {
  const area = target.closest('.quote-area')
  const body = area.querySelector('.quote-chain')
  body.hidden = !body.hidden
  const trigger = area.querySelector('[data-op]')
  trigger.outerHTML = small('toggle-quote',(body.hidden ? '显示' : '收起') + area.dataset.quoteLabel)
  area.querySelector('button').setAttribute('aria-expanded', String(!body.hidden))
}

export function createThreadReader(host, body, folded) {
  let selected, opened, details
  const quotes = new Set()
  const reset = m => {
    quotes.clear()
    selected = m.id
    opened = new Set([selected])
    details = new Set()
  }
  const styles = ['列表', '灰底白卡', '原版灰卡']
  let styleIndex = 0
  const styleLabel = () => '切换样式 · ' + styles[styleIndex]

  function card(mail) {
    const open = opened.has(mail.id)
    const info = details.has(mail.id)
    const chevron = '<button type="button" class="thread-disclosure" data-op="toggle-card" aria-label="' +
      (open ? '收起' : '展开') + esc(displayName(mail.author)) + '的邮件" aria-expanded="' + open + '">' +
      icon(open ? 'navigation/chevron-down' : 'navigation/chevron-right','',{size:20}) + '</button>'
    const own = mail.author === '我' ? '<span class="thread-own" data-typography-role="body-s">发件箱</span>' : ''
    const closed = '<div class="sender-line">' + chevron + '<div class="byline">' +
      (mail.unread ? '<i class="thread-unread"></i>' : '') +
      '<strong data-typography-role="subtitle-l">' + esc(displayName(mail.author)) + '</strong>' + own +
      '</div><time data-typography-role="body-s">' + sentAt(mail) + '</time>' + statusIcons(mail) + '</div>' +
      '<div class="thread-excerpt" data-typography-role="body-m">' + esc(mail.preview || mail.body) + '</div>'
    const html = open ? header(mail, render, folded.has(mail.id), {chevron,own,info,states:statusIcons(mail)}) +
      '<div class="body-copy" data-typography-role="body-l">' + body(mail) + '</div>' + quoteMarkup(mail, false, quotes.has(mail.id)) : closed
    return '<article class="thread-post ' + (open ? 'is-open' : 'is-closed') +
      '" data-post="' + esc(mail.id) + '">' + html + '</article>'
  }
  function draw(mail, all) {
    if (selected !== mail.id) reset(mail)
    const history = all.slice(all.indexOf(mail))
    const actions = small('cycle-style', styleLabel())
    const title = (all.find(m => m.sender !== '我') || mail).subject.replace(/^(?:(?:回复|re)[:：]\s*)+/i,'')
    const reason = mail.rank && state.query && mail.reasons?.length ?
      '<p class="reason" data-typography-role="body-m">智慧搜索 · ' + esc(mail.reasons.join(' · ')) + '</p>' : ''
    return '<article class="letter" data-reader-view="' + styleIndex + '"><div class="subject"><strong data-typography-role="title-s">' +
      esc(title) + '</strong>' + actions + '</div>' + reason + history.map(card).join('') + '</article>'
  }
  function click(event, mail, post) {
    const target = event.target
    const op = target.closest('[data-op]')?.dataset.op
    if (op === 'cycle-style') {
      styleIndex = (styleIndex + 1) % styles.length
      target.closest('.letter').dataset.readerView = String(styleIndex)
      target.closest('[data-op]').querySelector('[data-slot="label"]').textContent = styleLabel()
      return true
    }
    if (op === 'toggle-quote') {
      if (post) {
        if (quotes.has(mail.id)) quotes.delete(mail.id)
        else quotes.add(mail.id)
      }
      toggleQuote(target)
      return true
    }
    if (op === 'thread-options') {
      event.stopPropagation()
      togglePanel(target.closest('button'),host.querySelector('.thread-menu'))
      return true
    }
    const command = target.closest('.thread-menu [role=menuitem]')
    if (command) {
      const commands = {'全部标为已读':'read','全部标为未读':'mark-unread',
        '整组存档':'archive','删除会话':'delete','恢复会话':'restore'}
      act(commands[command.textContent.trim()],'',mail,conversation(mail))
      return true
    }
    if (op === 'all-cards') {
      const all = conversation(mail)
      const list = all.slice(all.indexOf(mail))
      const full = list.every(m => opened.has(m.id))
      opened = new Set(full ? [mail.id] : list.map(m => m.id))
      if (!full) list.forEach(m => m.unread = false)
      update({})
      return true
    }
    if (!post) return false
    const top = post.getBoundingClientRect().top
    if (op === 'show-info') {
      if (details.has(mail.id)) details.delete(mail.id)
      else details.add(mail.id)
    } else if (op === 'toggle-card' || post.classList.contains('is-closed') ||
        (target.closest('.sender-line') && !target.closest('.quick,button'))) {
      if (opened.has(mail.id)) {
        opened.delete(mail.id)
        quotes.delete(mail.id)
      }
      else {
        opened.add(mail.id)
        mail.unread = false
      }
    } else return false
    update({})
    const next = [...host.querySelectorAll('[data-post]')].find(p => p.dataset.post === mail.id)
    const pane = host.closest('[data-pattern-region]')
    if (next && pane) pane.scrollTop += next.getBoundingClientRect().top - top
    return true
  }
  return {draw, click, clear:() => {selected = null}}
}
