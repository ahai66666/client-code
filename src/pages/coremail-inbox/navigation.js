import { renderHtmlComponent as component } from '@text-to-ui/components-html'
import { renderPrimaryNavigationSidebar } from '../../skill/blocks/primary-navigation-sidebar.js'
import { createCalendar } from './calendar.js'
import { openSettingsModal } from './settings-modal.js'
import { watch, act, state } from './state.js'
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
  const calendar = createCalendar(root, pane, () => renderNavigation(state, true))
  const renderNavigation = (s, force = false) => {
    const active = calendar.active ? 1 : Math.max(0, apps.indexOf(s.folder))
    if (!force && active === lastApp) return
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
      ...(calendar.active
        ? calendar.options(s.account)
        : { primaryAction: { label: '写邮件' }, groups: [{ label: s.account, items: [] }] })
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
    if (calendar.active) calendar.bindSidebar()
    else pane.querySelector('[data-menu-block]').replaceChildren(host)
    const compose = pane.querySelector('button[data-variant^="secondary"]')
    compose.setAttribute('aria-label', calendar.active ? '新建日程' : '写邮件')
    pane.querySelector('[data-slot="logo"] img').src = brand.logoSrc
  }
  const stop = watch(renderNavigation)
  pane.onclick = (e) => {
    if (e.target.closest('[data-open-settings]')) {
      openSettingsModal(pane.ownerDocument, state.account)
      return
    }
    const app = e.target.closest('[data-component="primary-navigation-item"]')
    if (app) {
      const i = [...pane.querySelectorAll('[data-component="primary-navigation-item"]')].indexOf(app)
      if (i === 1) {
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
    if (e.target.closest('button[aria-label="写邮件"]')) act('do-compose')
  }
  return () => {
    stop()
    calendar.close()
  }
}
