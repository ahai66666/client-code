import { renderHtmlComponent as render } from '@text-to-ui/components-html'

export function settingRow(title, description, trailingSlot) {
  return {
    title,
    description,
    leading: '',
    selected: false,
    trailingSlot: `<span class="tui-item__trailing" data-slot="trailing">${trailingSlot}</span>`
  }
}

export function card(...rows) {
  const template = document.createElement('template')
  const custom = typeof rows[0] === 'string'
  template.innerHTML = render('list-card', { items: custom ? [] : rows })
  const group = template.content.firstElementChild
  group.classList.add('settings-card')
  if (custom) group.innerHTML = rows[0]
  group.setAttribute('role', 'group')
  for (const row of group.children) {
    row.setAttribute('role', 'group')
    row.removeAttribute('tabindex')
  }
  return group.outerHTML
}
