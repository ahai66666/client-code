import { renderHtmlComponent as component } from '@text-to-ui/components-html'
import { renderScheduleCard } from '@text-to-ui/components-html/blocks/card'
import { escape } from './state.js'
import { createCalendarSources, loadSchedules } from '../../api/schedules.js'

const pad = (n) => String(n).padStart(2, '0')
const key = (d) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-')
const date = (s) => new Date(s + 'T12:00:00')
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)
const first = (d) => shift(d, 1 - d.getDate())
const monday = (d) => shift(d, -((d.getDay() + 6) % 7))
const sequence = (d, count) => Array.from({ length: count }, (_, i) => shift(d, i))
const clock = (m) => pad(Math.floor(m / 60)) + ':' + pad(m % 60)
const lunarFormat = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric' })
function lunar(d) {
  const parts = lunarFormat.formatToParts(d)
  const n = Number(parts.find((p) => p.type === 'day').value)
  if (n === 1) return parts.find((p) => p.type === 'month').value
  if (n % 10 === 0) return ['', '初十', '二十', '三十'][n / 10]
  return ['初', '十', '廿'][Math.floor(n / 10)] + '〇一二三四五六七八九'[n % 10]
}
const month = (d) => d.getFullYear() + '年' + (d.getMonth() + 1) + '月'
const full = (d) => month(d) + d.getDate() + '日'
const weekday = (d) => '周' + '日一二三四五六'[d.getDay()]
const button = (action, label, iconName, mode = iconName ? 'icon' : 'text', variant = 'ghost') =>
  component('button', {
    label,
    mode,
    variant,
    iconName,
    extraAttrs: ' data-cal="' + action + '" aria-label="' + label + '"'
  })
const when = (e) => (e.start == null ? '全天' : clock(e.start) + '–' + clock(e.end))
export function createCalendar(root, pane, redraw) {
  const doc = root.ownerDocument
  const main = doc.createElement('section')
  main.className = 'cm-calendar'
  const sources = createCalendarSources()
  let cursor = new Date(),
    mini = first(cursor),
    mode = '周',
    serial = sources.length,
    timer,
    toastTimer
  const events = []
  loadSchedules(sequence(monday(cursor), 7).map(key), (cursor.getDay() + 6) % 7).then((rows) => {
    events.push(...rows)
    if (main.isConnected) render(true)
  })
  const find = (id) => sources.find((s) => s.id === String(id))
  const today = () => key(new Date())
  const options = (account) => {
    sources[0].label = account
    return {
      primaryAction: { label: '新建日程' },
      showCalendar: true,
      groupItemType: 'checkbox',
      groups: [
        { label: '我的日历', items: sources.slice(0, 1) },
        { label: '共享日历', items: sources.slice(1) }
      ]
    }
  }
  function miniMonth() {
    const calendar = pane.querySelector('[data-component="calendar"]')
    if (!calendar) return
    calendar.querySelector('strong').textContent = month(mini)
    const days = sequence(monday(mini), 42)
    const nowKey = today()
    calendar.querySelectorAll('[role="gridcell"]').forEach((cell, i) => {
      cell.style.display = i >= 35 && days[35].getMonth() !== mini.getMonth() ? 'none' : ''
      const d = days[i],
        dKey = key(d),
        selected = dKey === key(cursor),
        isToday = dKey === nowKey,
        outside = d.getMonth() !== mini.getMonth(),
        hasEvent = !outside && events.some((e) => find(e.owner)?.checked && dKey >= e.date && dKey <= e.last)
      cell.textContent = cell.dataset.day = String(d.getDate())
      cell.dataset.date = dKey
      cell.setAttribute('aria-label', full(d))
      cell.classList.toggle('is-selected', selected)
      cell.classList.toggle('is-today', isToday)
      cell.classList.toggle('is-outside', outside)
      cell.classList.toggle('has-event', hasEvent)
      cell.classList.remove('cm-faded')
      if (isToday) {
        cell.dataset.today = 'true'
        cell.setAttribute('aria-current', 'date')
      } else {
        delete cell.dataset.today
        cell.removeAttribute('aria-current')
      }
      if (outside) cell.dataset.outsideMonth = 'true'
      else delete cell.dataset.outsideMonth
    })
  }
  function bindSidebar() {
    miniMonth()
    pane
      .querySelector('[role="group"][aria-label="共享日历"]')
      .insertAdjacentHTML('beforeend', button('add', '添加共享日历', 'action/add', 'icon-text'))
    pane.querySelectorAll('[data-checkbox-card-id]').forEach((row) => {
      const id = row.dataset.checkboxCardId,
        input = row.querySelector('input')
      if (id === '0') row.querySelector('[data-checkbox-card-delete]')?.remove()
      input.setAttribute('aria-label', find(id).label)
      input.onchange = () => {
        find(id).checked = input.checked
        render(true)
      }
    })
    const rail = pane.querySelector('.tui-block-collapsible-nav-rail')
    if (rail) {
      function railGroup(id, label, icon, items) {
        const trigger = button('rail-' + id, label, icon, 'icon', 'ghost')
        const choices = items
          .map((item) => {
            const checkbox = component('checkbox', {
              label: '',
              checked: item.checked,
              ...(item.checkedColor ? { checkedColor: item.checkedColor } : {})
            })
            return (
              '<label class="cm-rail-menu__item" data-rail-cal-item="' +
              escape(item.id) +
              '">' +
              checkbox +
              '<span class="u-type-body-l">' +
              escape(item.label) +
              '</span></label>'
            )
          })
          .join('')
        return (
          '<div class="cm-rail-group" data-rail-group="' +
          id +
          '">' +
          trigger +
          '<div class="tui-advanced-menu__panel cm-rail-menu" data-rail-menu="' +
          id +
          '" role="menu" hidden>' +
          '<div class="cm-rail-menu__title u-type-body-s">' +
          escape(label) +
          '</div>' +
          choices +
          '</div></div>'
        )
      }
      rail.innerHTML = `<div class="cm-rail-calendars">
    ${railGroup('mine', '我的日历', 'primary-level/calendar', sources.slice(0, 1))}
    ${railGroup('shared', '共享日历', 'navigation/contacts', sources.slice(1))}
    ${button('add', '添加共享日历', 'action/add', 'icon', 'ghost')}
   </div>`
      rail.querySelectorAll('[data-rail-cal-item]').forEach((item) => {
        const id = item.dataset.railCalItem,
          input = item.querySelector('input')
        input.setAttribute('aria-label', find(id).label)
        input.onchange = () => {
          find(id).checked = input.checked
          const mirrored = pane.querySelector('[data-checkbox-card-id="' + id + '"] input')
          if (mirrored) mirrored.checked = input.checked
          render(true)
        }
      })
    }
  }
  function closeRailMenus() {
    pane.querySelectorAll('[data-rail-menu]').forEach((m) => {
      m.hidden = true
    })
    pane
      .querySelectorAll('[data-cal="rail-mine"],[data-cal="rail-shared"]')
      .forEach((b) => b.setAttribute('aria-expanded', 'false'))
  }
  function sidebarClick(e) {
    if (e.target.closest('[data-component="calendar"]')) e.stopPropagation()
    const t = e.target,
      cell = t.closest('[data-date]'),
      row = t.closest('[data-checkbox-card-id]')
    const railTrigger = t.closest('[data-cal="rail-mine"],[data-cal="rail-shared"]')
    if (railTrigger) {
      e.stopPropagation()
      const key = railTrigger.dataset.cal === 'rail-mine' ? 'mine' : 'shared'
      const menu = pane.querySelector('[data-rail-menu="' + key + '"]')
      const wasOpen = menu && !menu.hidden
      closeRailMenus()
      if (menu && !wasOpen) {
        menu.hidden = false
        railTrigger.setAttribute('aria-expanded', 'true')
      }
      return
    }
    if (t.closest('[data-rail-menu]')) {
      e.stopPropagation()
      return
    }
    if (t.closest('[aria-label="新建日程"]')) return editor(false)
    if (t.closest('[data-cal="add"]')) {
      closeRailMenus()
      return editor(true)
    }
    if (cell) {
      cursor = date(cell.dataset.date)
      mini = first(cursor)
      miniMonth()
      render()
      return
    }
    if (t.closest('[aria-label="上个月"],[aria-label="下个月"]')) {
      mini.setMonth(mini.getMonth() + (t.closest('[aria-label="上个月"]') ? -1 : 1))
      miniMonth()
      return
    }
    if (!row) return
    if (t.closest('[data-checkbox-card-delete]')) {
      const i = sources.indexOf(find(row.dataset.checkboxCardId))
      if (i > 0) {
        sources.splice(i, 1)
        row.remove()
        render(true)
      }
    } else if (!t.closest('label,input')) row.querySelector('input').click()
  }
  const onDocClick = (e) => {
    if (!e.target.closest('.cm-rail-group')) closeRailMenus()
  }
  doc.addEventListener('click', onDocClick)
  function mailVisibility(hidden) {
    root
      .querySelectorAll(
        '[data-pattern-global-title-layer],[data-pattern-region="secondary-list"],[data-pattern-region="main-detail"],[data-pattern-resizer="secondary-list"]'
      )
      .forEach((node) => node.classList.toggle('cm-away', hidden))
  }
  function open() {
    if (main.isConnected) return
    root.append(main)
    mailVisibility(true)
    doc.addEventListener('click', onDocClick)
    redraw()
    render()
    timer = setInterval(nowLine, 15000)
  }
  function close() {
    if (!main.isConnected) return
    clearInterval(timer)
    clearTimeout(toastTimer)
    doc.removeEventListener('click', onDocClick)
    main.remove()
    mailVisibility(false)
    redraw()
  }
  function page(step) {
    if (!step) cursor = new Date()
    else if (mode === '月') {
      const target = first(cursor)
      target.setMonth(target.getMonth() + step)
      cursor = shift(
        target,
        Math.min(cursor.getDate(), new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()) -
          1
      )
    } else cursor = shift(cursor, step * (mode === '周' ? 7 : 1))
    mini = first(cursor)
    miniMonth()
    render()
  }
  function entries(d) {
    const day = key(d)
    return events
      .filter((e) => find(e.owner)?.checked && day >= e.date && day <= e.last)
      .sort((a, b) => a.start - b.start)
  }
  function eventStatus(event) {
    if (event.owner === 0) return 'organized'
    return event.last < today() ? 'expired' : 'shared'
  }
  function eventButton(e, style = '', compact = false, isMonth = false) {
    const status = e.status || eventStatus(e)
    const ownerName = e.organizer || find(e.owner)?.label || '赵博海'
    const location = e.location || (e.start == null ? '全天日程' : 'WeMeeting 会议室')
    return renderScheduleCard({
      id: String(events.indexOf(e)),
      title: e.title,
      location: compact || e.start == null ? '' : location,
      organizer: compact || e.start == null ? '' : ownerName,
      status,
      colorIndex: find(e.owner)?.colorIndex ?? ((Number(e.owner) || 0) % 8),
      timeLabel: when(e),
      ...(isMonth ? { view: 'month', startTime: e.start == null ? '全天' : clock(e.start) } : {}),
      compact: compact || e.start == null,
      className: 'cm-event',
      extraAttrs:
        ' data-owner="' +
        e.owner +
        '" data-event="' +
        events.indexOf(e) +
        '"' +
        (style ? ' style="' + style + '"' : '')
    })
  }
  const dateNumber = (d) => '<span class="cm-number">' + d.getDate() + '</span>'
  function monthGrid(days) {
    return (
      '<div class="cm-month">' +
      days
        .slice(0, 7)
        .map((d) => '<strong class="u-type-subtitle-m">' + weekday(d) + '</strong>')
        .join('') +
      days
        .map(
          (d) =>
            '<div class="cm-cell"><button class="cm-date u-type-subtitle-m ' +
            (d.getMonth() === cursor.getMonth() ? '' : 'cm-faded') +
            '" data-jump="' +
            key(d) +
            '" aria-current="' +
            (key(d) === today() ? 'date' : 'false') +
            '">' +
            dateNumber(d) +
            '<span class="cm-lunar u-type-body-s">' +
            lunar(d) +
            '</span>' +
            '</button>' +
            entries(d)
              .map((e) => eventButton(e, '', true, true))
              .join('') +
            '</div>'
        )
        .join('') +
      '</div>'
    )
  }
  function timed(d) {
    const list = entries(d).filter((e) => e.start != null)
    // Split each cluster of intersecting meetings into separate lanes.
    let html = ''
    for (let i = 0; i < list.length; ) {
      let until = list[i].end
      const cluster = []
      do {
        const e = list[i++]
        cluster.push(e)
        until = Math.max(until, e.end)
      } while (i < list.length && list[i].start < until)
      const w = 100 / cluster.length
      cluster.forEach((e, j) => {
        html += eventButton(
          e,
          'top:' +
            e.start / 14.4 +
            '%;height:calc(' +
            (e.end - e.start) / 14.4 +
            '% - 4px);left:' +
            j * w +
            '%;width:calc(' +
            w +
            '% - 14px)'
        )
      })
    }
    return '<div class="cm-column">' + html + '</div>'
  }
  function timeline(days) {
    const heads = days.map(
      (d) =>
        '<div class="cm-head"><button class="cm-date u-type-subtitle-m" data-jump="' +
        key(d) +
        '" aria-current="' +
        (key(d) === today() ? 'date' : 'false') +
        '">' +
        dateNumber(d) +
        weekday(d) +
        '</button><span class="u-type-body-s">' +
        lunar(d) +
        '</span></div>'
    )
    const all = days.map(
      (d) =>
        '<div>' +
        entries(d)
          .filter((e) => e.start == null)
          .map((e) => eventButton(e))
          .join('') +
        '</div>'
    )
    const hours = Array.from(
      { length: 24 },
      (_, i) => '<div class="cm-hour u-type-body-s"><span>' + clock(i * 60) + '</span></div>'
    )
    const nowSegments = days
      .map((d) => '<i class="cm-now__seg' + (key(d) === today() ? ' is-today' : '') + '"></i>')
      .join('')
    return (
      '<div class="cm-days"><div></div>' +
      heads.join('') +
      '</div><div class="cm-days cm-all u-type-body-s"><span>全天</span>' +
      all.join('') +
      '</div><div class="cm-scroll"><div class="cm-axis">' +
      hours.join('') +
      '<div class="cm-columns">' +
      days.map(timed).join('') +
      '</div><div class="cm-now"><span class="u-type-body-s"></span><div class="cm-now__line">' +
      nowSegments +
      '</div></div></div></div>'
    )
  }
  function nowLine() {
    const line = main.querySelector('.cm-now')
    if (!line) return
    const d = new Date(),
      min = d.getHours() * 60 + d.getMinutes()
    line.style.top = min / 14.4 + '%'
    line.firstElementChild.textContent = clock(min)
  }
  function viewDays() {
    if (mode === '日') return [cursor]
    if (mode === '周') return sequence(monday(cursor), 7)
    const start = monday(first(cursor))
    const hasSixthWeek = shift(start, 35).getMonth() === cursor.getMonth()
    return sequence(start, hasSixthWeek ? 42 : 35)
  }

  function viewTitle(days) {
    if (mode === '月') return month(cursor)
    if (mode === '日') return full(cursor) + (key(cursor) === today() ? '，今天' : '')
    const end = days.at(-1)
    return full(days[0]) + ' - ' + (end.getMonth() + 1) + '月' + end.getDate() + '日'
  }

  function render(keep = false) {
    const scroll = keep ? main.querySelector('.cm-scroll')?.scrollTop : null
    const days = viewDays()
    const title = viewTitle(days)
    main.dataset.view = mode
    main.innerHTML =
      component('titlebar', {
        layout: 'two-column',
        segmentRole: 'final-pane',
        size: 'large',
        showWindowControls: true,
        showLogo: false,
        paneTitle: '',
        slots: {
          'main-detail-actions': [
            { id: 'tips', label: '提示', icon: 'action/mark-important', buttonType: 'icon-text-ghost' },
            {
              id: 'assistant',
              label: '日程安排助手',
              icon: 'field/calendar',
              buttonType: 'icon-text-ghost'
            },
            { id: 'shared', label: '共享日历', icon: 'action/add', buttonType: 'icon-text-ghost' }
          ]
        }
      }) +
      '<div class="cm-toolbar">' +
      '<button type="button" class="cm-today-btn" data-cal="today" aria-label="今天">今天</button>' +
      button('prev', '上一页', 'navigation/chevron-right', 'icon', 'secondary') +
      button('next', '下一页', 'navigation/chevron-right', 'icon', 'secondary') +
      '<strong class="u-type-title-l">' +
      title +
      '</strong>' +
      button('refresh', '刷新', 'action/refresh') +
      component('tabs', {
        items: ['日', '周', '月'].map((id) => ({ id, label: id })),
        value: mode,
        label: '日历视图'
      }) +
      '</div>' +
      '<div class="cm-surface">' +
      (mode === '月' ? monthGrid(days) : timeline(days)) +
      '</div><dialog class="cm-dialog"></dialog><output class="cm-toast u-type-body-m"></output>'
    const bar = main.querySelector('[data-component="titlebar"]')
    bar.classList.add('cm-bar')
    bar.querySelector('[data-slot="main-content-title"]')?.remove()
    const overflowGroup = bar.querySelector('[data-block="titlebar-action-overflow"]')
    // 日历固定展示三个操作，移除组件默认生成的更多按钮和重复菜单。
    overflowGroup?.querySelector('[data-overflow-trigger]')?.remove()
    overflowGroup?.querySelector('.tui-titlebar__overflow-menu')?.remove()
    const tipSvg = overflowGroup?.querySelector('[data-action="tips"] svg')
    if (tipSvg)
      tipSvg.outerHTML =
        '<svg class="tui-icon tui-icon--regular" viewBox="-6.81 -91.58 110 110" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M37.73 -4.22Q37.34 -4.22 37.1 -3.98Q36.86 -3.74 36.86 -3.36Q37.25 0.96 40.51 3.98Q43.78 7.01 48.29 7.01Q52.7 7.01 55.97 3.98Q59.23 0.96 59.52 -3.36Q59.52 -3.74 59.33 -3.98Q59.14 -4.22 58.75 -4.22L37.73 -4.22ZM80.26 -23.52Q79.58 -24.48 79.2 -25.54Q78.82 -26.59 78.82 -27.84L78.82 -45.31Q78.82 -51.46 76.37 -57.02Q73.92 -62.59 69.5 -66.77Q65.09 -70.94 59.33 -73.06L58.56 -73.25Q57.89 -73.44 57.22 -73.63Q56.45 -76.51 53.95 -78.34Q51.46 -80.16 48.29 -80.16Q45.02 -80.16 42.53 -78.29Q40.03 -76.42 39.26 -73.63Q33.98 -72 30.43 -69.31Q24.48 -65.09 21.07 -58.61Q17.66 -52.13 17.66 -44.83L17.66 -27.84Q17.66 -26.59 17.33 -25.54Q16.99 -24.48 16.22 -23.52L13.63 -20.26Q12.38 -18.62 12.19 -16.66Q12 -14.69 12.86 -12.86Q13.82 -11.04 15.5 -9.98Q17.18 -8.93 19.2 -8.93L77.18 -8.93Q79.2 -8.93 80.88 -9.98Q82.56 -11.04 83.52 -12.86Q84.38 -14.78 84.19 -16.75Q84 -18.72 82.75 -20.35L80.26 -23.52ZM78.14 -15.55Q78.05 -15.46 77.95 -15.26Q77.76 -15.17 77.62 -15.07Q77.47 -14.98 77.28 -14.98L19.2 -14.98Q18.91 -14.98 18.67 -15.17Q18.43 -15.36 18.24 -15.55Q18.24 -15.74 18.14 -15.84Q18.14 -16.32 18.34 -16.61L20.93 -19.87Q23.71 -23.42 23.71 -27.84L23.71 -44.93Q23.71 -50.69 26.4 -55.87Q29.09 -61.06 33.89 -64.51Q37.06 -66.72 40.7 -67.87Q44.35 -69.02 48.19 -69.02Q52.61 -69.02 57.31 -67.39Q64.22 -64.99 68.5 -58.9Q72.77 -52.8 72.77 -45.41L72.77 -27.84Q72.77 -23.42 75.46 -19.87L77.95 -16.7Q78.24 -16.42 78.24 -16.08Q78.24 -15.74 78.14 -15.55Z"/></svg>'
    const shareSvg = overflowGroup?.querySelector('[data-action="shared"] svg')
    if (shareSvg)
      shareSvg.outerHTML =
        '<svg class="tui-icon tui-icon--regular" viewBox="-4.08 -74.48 88 88" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M40 3.68Q48.8 3.68 56.48 -0.6Q64.16 -4.88 68.92 -12.28Q73.68 -19.68 74.16 -28.64Q74.24 -29.68 73.52 -30.44Q72.8 -31.2 71.76 -31.28Q70.72 -31.36 69.96 -30.68Q69.2 -30 69.12 -28.96Q68.8 -21.52 64.88 -15.24Q60.96 -8.96 54.6 -5.2Q48.24 -1.44 40.8 -1.28Q32.88 -1.04 26.08 -4.8Q19.28 -8.56 15.16 -15.16Q11.04 -21.76 10.8 -29.68Q10.64 -37.36 14.12 -43.96Q17.6 -50.56 23.84 -54.76Q30.08 -58.96 37.76 -59.52Q38.8 -59.68 39.44 -60.44Q40.08 -61.2 40 -62.24Q39.92 -63.28 39.16 -63.96Q38.4 -64.64 37.36 -64.56Q28.4 -63.84 21.12 -58.96Q13.84 -54.08 9.72 -46.28Q5.6 -38.48 5.84 -29.52Q6.08 -20.4 10.76 -12.8Q15.44 -5.2 23.2 -0.76Q30.96 3.68 40 3.68Z"/><path d="M51.28 -63.84Q50.24 -64.16 49.36 -63.68Q48.48 -63.2 48.16 -62.16Q47.84 -61.12 48.32 -60.24Q48.8 -59.36 49.76 -59.04L62.4 -55.2Q51.36 -51.84 45.64 -45.16Q39.92 -38.48 38.28 -32.92Q36.64 -27.36 36.64 -25.04L36.64 -25.04Q36.64 -24 37.32 -23.24Q38 -22.48 39.04 -22.48Q40.08 -22.48 40.84 -23.2Q41.6 -23.92 41.6 -24.88Q41.6 -26.88 43.12 -31.8Q44.64 -36.72 49.96 -42.44Q55.28 -48.16 65.6 -50.8L61.44 -37.12Q61.12 -36.16 61.6 -35.24Q62.08 -34.32 63.04 -34Q63.92 -33.76 64.92 -34.2Q65.92 -34.64 66.24 -35.68L72 -54.8Q72.32 -55.84 71.84 -56.76Q71.36 -57.68 70.4 -58L51.28 -63.84Z"/></svg>'
    main.querySelector('[role="tabpanel"]').remove()
    nowLine()
    miniMonth()
    const area = main.querySelector('.cm-scroll')
    if (area)
      area.scrollTop = scroll ?? main.querySelector('.cm-hour').getBoundingClientRect().height * 8
  }
  function notice(text) {
    const output = main.querySelector('output')
    output.textContent = text
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (output.textContent = ''), 2400)
  }
  function dialog(title, body, save = false) {
    const box = main.querySelector('dialog')
    box.innerHTML =
      '<form class="u-type-body-m"><strong class="u-type-title-s">' +
      escape(title) +
      '</strong>' +
      body +
      '<footer>' +
      button('close', save ? '取消' : '关闭') +
      (save ? button('save', '保存', null, 'text', 'primary') : '') +
      '</footer></form>'
    const form = box.querySelector('form')
    if (save) form.querySelector('[data-cal="save"]').type = 'submit'
    box.showModal()
    return form
  }
  function editor(shared) {
    const fields = shared
      ? ''
      : '<label>所属日历<select name="owner">' +
        sources.map((s) => '<option value="' + s.id + '">' + escape(s.label) + '</option>').join('') +
        '</select></label><label>日期<input type="date" required name="day" value="' +
        key(cursor) +
        '"></label><label><input name="all" type="checkbox"> 全天</label><div class="cm-times"><label>开始<input name="start" type="time" required value="09:00"></label><label>结束<input name="end" type="time" required value="10:00"></label></div>'
    const form = dialog(
      shared ? '添加共享日历' : '新建日程',
      '<label>' +
        (shared ? '日历名称' : '日程标题') +
        '<input name="title" maxlength="80" required autofocus></label>' +
        fields +
        '<span role="alert"></span>',
      true
    )
    const f = form.elements
    if (!shared)
      f.all.onchange = () => {
        f.start.disabled = f.end.disabled = f.all.checked
      }
    form.onsubmit = (e) => {
      e.preventDefault()
      const title = f.namedItem('title').value.trim()
      const fail = (msg) => (form.querySelector('[role="alert"]').textContent = msg)
      if (!title) return fail('请输入名称')
      if (shared) {
        if (sources.some((s) => s.label === title)) return fail('该日历已存在')
        const colorIndex = serial % 8
        sources.push({
          id: String(serial++),
          label: title,
          checked: true,
          colorIndex,
          checkedColor: `var(--color-schedule-${colorIndex}-solid)`
        })
      } else {
        const start = f.all.checked ? null : f.start.valueAsNumber / 60000,
          end = f.all.checked ? null : f.end.valueAsNumber / 60000
        if (start !== null && end <= start) return fail('结束时间需晚于开始时间')
        const owner = Number(f.owner.value)
        find(owner).checked = true
        cursor = date(f.day.value)
        mini = first(cursor)
        events.push({ title, start, end, owner, date: key(cursor), last: key(cursor) })
      }
      form.closest('dialog').close()
      redraw()
      render(shared)
      if (shared) {
        const nav = pane.querySelector('[data-menu-block]')
        nav.scrollTop = nav.scrollHeight
      } else if (!f.all.checked && mode !== '月') {
        const area = main.querySelector('.cm-scroll'),
          y =
            (f.start.valueAsNumber / 3600000) *
            main.querySelector('.cm-hour').getBoundingClientRect().height
        if (y < area.scrollTop || y >= area.scrollTop + area.clientHeight) area.scrollTop = y
      }
      notice(shared ? '已添加共享日历' : '已创建日程')
    }
  }
  main.onclick = (e) => {
    const t = e.target.closest('button')
    if (!t) return
    const { cal, tab, jump, event } = t.dataset
    if (event != null) {
      const item = events[event]
      return dialog(
        item.title,
        '<div>' +
          item.date +
          (item.last !== item.date ? ' 至 ' + item.last : '') +
          '　' +
          when(item) +
          '</div><div>' +
          escape(find(item.owner).label) +
          '</div>'
      )
    }
    if (tab || jump) {
      mode = tab || '日'
      if (jump) cursor = date(jump)
      pageDate()
      return
    }
    const action =
      cal ||
      (t.closest(
        '[data-block="titlebar-action-overflow"],.tui-titlebar__pane-actions,.tui-titlebar__actions'
      )
        ? t.textContent.trim()
        : '')
    switch (action) {
      case 'close':
        main.querySelector('dialog').close()
        break
      case 'today':
        page(0)
        break
      case 'prev':
        page(-1)
        break
      case 'next':
        page(1)
        break
      case 'refresh':
        render(true)
        notice('日程已刷新（离线模拟）')
        break
      case '共享日历':
        editor(true)
        break
      case '日历':
        page(0)
        notice('已定位到今天')
        break
      case '日程安排助手':
      case '安排助手':
      case '提示':
      case '提醒': {
        const isTip = action === '提示' || action === '提醒'
        const d = isTip ? new Date() : cursor
        dialog(
          action,
          '<div>' +
            full(d) +
            ' · 本地日程</div>' +
            (entries(d)
              .map((item) => '<div>' + when(item) + '　' + escape(item.title) + '</div>')
              .join('') || '暂无日程') +
            '<div>' +
            (isTip ? '离线模式下不发送通知' : '仅展示已勾选日历的占用时间') +
            '</div>'
        )
      }
    }
  }
  function pageDate() {
    mini = first(cursor)
    miniMonth()
    render()
  }
  return {
    open,
    close,
    options,
    bindSidebar,
    sidebarClick,
    get active() {
      return main.isConnected
    }
  }
}
