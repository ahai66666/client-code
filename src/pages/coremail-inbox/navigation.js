import { contactTitle, directoryOptions, directoryClick } from './contacts.js'
import { renderHtmlComponent as component } from '@text-to-ui/components-html'
import { renderPrimaryNavigationSidebar } from '@text-to-ui/components-html/blocks/primary-navigation-sidebar'
import { createCalendar } from './calendar.js'
import { openSettingsModal } from './settings-modal.js'
import { applyRailIcons, COMPOSE_ICON_SVG } from './mail-icons.js'
import { watch, act, state, accounts } from './state.js'
export function bindNavigation(host) {
  const pane = host.closest('[data-pattern-region="primary-navigation"]'),
    root = pane.closest('[data-pattern]')
  root.classList.add('tui-pattern-runtime--nav-block')
  root.querySelector('[data-pattern-title-segment="primary-navigation"]')?.remove()
  pane.classList.add('tui-pattern-runtime__pane--block')
  const brand = { logoSrc: '../../assets/uploads/logo.png' }
  const apps = ['邮件', '日历', '联系人']
  let collapsed = false,
    lastApp = -1,
    previousWidth = ''
  pane.addEventListener('primarynavcollapsechange', (e) => {
    collapsed = e.detail.collapsed
    if (collapsed) previousWidth = root.style.getPropertyValue('--layout-sidebar-width')
    root.style.setProperty('--layout-sidebar-width', collapsed ? '64px' : previousWidth)
    if (
      !collapsed &&
      pane.querySelector('[data-block="collapsible-navigation-group"][data-collapsed="true"]')
    )
      renderNavigation(state, true)
  })
  const syncTitle = contactTitle(root)
  let lastDirectory
  const calendar = createCalendar(root, pane, () => renderNavigation(state, true))
  const renderNavigation = (s, force = false) => {
    const active = calendar.active ? 1 : Math.max(0, apps.indexOf(s.folder))
    const contacts = active === 2
    syncTitle(contacts)
    const options = contacts ? directoryOptions() : null
    const directory = JSON.stringify(options)
    if (!force && active === lastApp && directory === lastDirectory) return
    lastDirectory = directory
    lastApp = active
    const primaryItems = apps.map((label, i) => ({
      label,
      iconName: 'primary-level/' + ['mail', 'calendar', 'contacts'][i],
      selected: i === active
    }))
    pane.innerHTML = renderPrimaryNavigationSidebar({
      variant: 'two-level',
      brandLabel: 'Coremail',
      collapsed,
      primaryItems,
      ...(options || (calendar.active
        ? calendar.options(s.account)
        : { primaryAction: { label: '写邮件' }, groups: accounts.map((label) => ({ label, items: [] })) }))
    })
    const bar = pane.querySelector('.tui-block-primary-nav__bottom > nav')
    bar.insertAdjacentHTML(
      'beforeend',
      component('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'primary-level/settings',
        label: '设置',
        extraAttrs: ' data-open-settings title="设置"'
      })
    )
    applyRailIcons(bar)
    if (calendar.active) calendar.bindSidebar()
    else if (!contacts) pane.querySelector('[data-menu-block]').replaceChildren(host)
    const compose = pane.querySelector('button[data-variant^="secondary"]')
    compose.setAttribute('aria-label', contacts ? '新建联系人' : calendar.active ? '新建日程' : '写邮件')
    if (!calendar.active && !contacts) {
      const composeSvg = compose.querySelector('svg')
      if (composeSvg) composeSvg.outerHTML = COMPOSE_ICON_SVG
    }
    pane.querySelector('[data-slot="logo"] img').src = brand.logoSrc
  }
  const stop = watch(renderNavigation)
  const onPaneClick = (e) => {
    if (e.target.closest('[data-open-settings]')) {
      openSettingsModal(pane.ownerDocument, state.account)
      return
    }
    const app = e.target.closest('[data-component="primary-navigation-item"]')
    if (app) {
      const i = [...pane.querySelectorAll('[data-component="primary-navigation-item"]')].indexOf(app)
      if (i === 1) {
        if (state.folder === '联系人') host.dispatchEvent(new CustomEvent('openfolder', { detail: '收件箱' }))
        calendar.open()
        return
      }
      if (calendar.active) {
        calendar.close()
        if (!i && !apps.includes(state.folder)) return
      }
      host.dispatchEvent(new CustomEvent('openfolder', { detail: i ? apps[i] : '收件箱' }))
      return
    }
    if (calendar.active) return calendar.sidebarClick(e)
    if (state.folder === '联系人') return directoryClick(e, pane)
    if (e.target.closest('button[aria-label="写邮件"]')) act('do-compose')
  }
  pane.addEventListener('click', onPaneClick)
  return () => {
    pane.removeEventListener('click', onPaneClick)
    stop()
    syncTitle(false)
    calendar.close()
  }
}
