import { escape as esc } from './state.js'

export function settingRow(title, desc, trailingSlot, interactive = true) {
  const hasDesc = Boolean(desc)
  return (
    `<div class="tui-component tui-item" ${interactive ? 'role="button" tabindex="0"' : ''} data-component="item" data-renderer-key="item" data-logical-component="List Item/White Surface/Default" data-variant="line-${hasDesc ? 2 : 1}" data-state="default" data-framework="html" data-lines="${hasDesc ? 2 : 1}">` +
    '<span class="tui-item__content" data-slot="content">' +
    '<span data-slot="title" data-typography-role="body-l">' +
    esc(title) +
    '</span>' +
    (hasDesc
      ? '<span data-slot="description" data-typography-role="body-m">' + esc(desc) + '</span>'
      : '') +
    '</span>' +
    '<span class="tui-item__trailing" data-slot="trailing">' +
    trailingSlot +
    '</span>' +
    '</div>'
  )
}
