import { formatFields } from '../format-fields.js'

const addressBookIcon = `<svg class="mail-glyph" data-icon="BookUser" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round">
  <rect x="4.5" y="3" width="16.5" height="18" rx="2.5"/>
  <path d="M2.5 8.5h4M2.5 12h4M2.5 15.5h4"/>
  <circle cx="13" cy="9.25" r="2.25"/>
  <path d="M9 16.5c0-2.1 1.8-3.25 4-3.25s4 1.15 4 3.25"/>
</svg>`

// V49 editor controls and inline icon definitions.
export const markup = `<!-- Lucide icons
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

-->
<dialog id="draftDialog"></dialog>
<div hidden id="savedTip" role="status" class="address-popup tip">保存草稿成功</div>
<template id="pickerExtras">
  <div class="cards"></div>
  <canvas width="176" height="176" aria-label="色盘" hidden></canvas>
</template>
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
<symbol id="mail" viewBox="0 0 24 24">
<rect x="3" y="5" width="18" height="14" rx="2"/>
<path d="m4 7 8 6 8-6"/></symbol>
<symbol id="edit" viewBox="0 0 24 24">
<path d="m4 20 4-.8L19 8.2a2.1 2.1 0 0 0-3-3l-11 11zM14.5 6.5l3 3"/></symbol>
<symbol id="inbox" viewBox="0 0 24 24">
<path d="M4 4h16l2 9v6H2v-6z"/>
<path d="M2 13h6l2 3h4l2-3h6"/></symbol>
<symbol id="send" viewBox="0 0 24 24">
<path d="m3 4 18 8-18 8 3-8-3-8Zm3 8h15"/></symbol>
<symbol id="draft" viewBox="0 0 24 24">
<path d="M5 3h10l4 4v14H5z"/>
<path d="M14 3v5h5M8 12h8M8 16h6"/></symbol>
<symbol id="trash" viewBox="0 0 24 24">
<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></symbol>
<symbol id="folder" viewBox="0 0 24 24">
<path d="M3 6h7l2 2h9v11H3z"/></symbol>
<symbol id="archive" viewBox="0 0 24 24">
<path d="M4 8h16v12H4zM3 4h18v4H3zM9 12h6"/></symbol>
<symbol id="star" viewBox="0 0 24 24">
<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.5l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/></symbol>
<symbol id="flag" viewBox="0 0 24 24">
<path d="M5 21V4m0 1c6-4 9 4 15 0v10c-6 4-9-4-15 0"/></symbol>
<symbol id="calendar" viewBox="0 0 24 24">
<rect x="3" y="5" width="18" height="16" rx="2"/>
<path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2"/></symbol>
<symbol id="contacts" viewBox="0 0 24 24">
<circle cx="12" cy="8" r="3.5"/>
<path d="M5 20c.4-4 2.7-6 7-6s6.6 2 7 6"/></symbol>
<symbol id="settings" viewBox="0 0 24 24">
<circle cx="12" cy="12" r="3"/>
<path d="M19 12a7 7 0 0 0-.1-1.2l1.7-1.3-1.7-3-2 .7A7 7 0 0 0 15 6l-.3-2H9.3L9 6a7 7 0 0 0-1.9 1.2l-2-.7-1.7 3 1.7 1.3a7 7 0 0 0 0 2.4l-1.7 1.3 1.7 3 2-.7A7 7 0 0 0 9 18l.3 2h5.4l.3-2a7 7 0 0 0 1.9-1.2l2 .7 1.7-3-1.7-1.3A7 7 0 0 0 19 12Z"/></symbol>
<symbol id="icon-search" viewBox="0 0 24 24">
<circle cx="10.5" cy="10.5" r="6.5"/>
<path d="m16 16 4 4"/></symbol>
<symbol id="icon-filter" viewBox="0 0 24 24">
<path d="M4 6h16M7 12h10M10 18h4"/></symbol>
<symbol id="unread-folder" viewBox="0 0 24 24">
<rect x="3" y="5" width="18" height="14" rx="2"/>
<path d="m4 7 8 6 8-6"/>
<circle cx="19" cy="5" r="2.5" fill="currentColor" stroke="#fff" stroke-width="1.5"/></symbol>
<symbol id="outbox-folder" viewBox="0 0 24 24">
<path d="M4 13v6h16v-6M12 3v12M8 7l4-4 4 4"/></symbol>
<symbol id="junk-folder" viewBox="0 0 24 24">
<path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6zM12 8v5M12 16h.01"/></symbol>
<symbol id="icon-refresh" viewBox="0 0 24 24">
<path d="M19 8a8 8 0 1 0 1 4"/>
<path d="M19 4v4h-4"/></symbol>
<symbol id="reply" viewBox="0 0 24 24">
<path d="m9 7-6 5 6 5v-3c5 0 8 1 11 5 0-7-3-10-11-10z"/></symbol>
<symbol id="forward" viewBox="0 0 24 24">
<path d="m15 7 6 5-6 5v-3c-5 0-8 1-11 5 0-7 3-10 11-10z"/></symbol>
<symbol id="replyall" viewBox="0 0 24 24">
<path d="m10 7-5 5 5 5v-3c5 0 8 1 10 5 0-7-3-10-10-10zM5 7l-4 5 4 5"/></symbol>
<symbol id="more" viewBox="0 0 24 24">
<circle cx="5" cy="12" r="1"/>
<circle cx="12" cy="12" r="1"/>
<circle cx="19" cy="12" r="1"/></symbol>
<symbol id="chevron" viewBox="0 0 24 24">
<path d="m7 10 5 5 5-5"/></symbol>
<symbol id="min" viewBox="0 0 24 24">
<path d="M5 12h14"/></symbol>
<symbol id="max" viewBox="0 0 24 24">
<rect x="5" y="5" width="14" height="14"/></symbol>
<symbol id="close" viewBox="0 0 24 24">
<path d="m6 6 12 12M18 6 6 18"/></symbol></svg>
<div class="toast" id="toast" role="status"></div>
<div class="modal-wrap" id="modal">
<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
<div class="modal-title">
<div class="compose-heading">
<div class="compose-sender-wrap">
<button type="button" class="compose-sender-button" id="composeSenderButton" aria-label="切换发件账号" aria-haspopup="menu" aria-expanded="false">
<span>发件人：</span>
<span id="composeSender"></span>
<svg class="hm-arrow chevron-down" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style="stroke:none">
<path d="M12 14.81L5.04 7.85Q4.8 7.63 4.5 7.63Q4.2 7.63 3.96 7.85Q3.74 8.06 3.74 8.38Q3.74 8.69 3.96 8.9L10.94 15.89Q11.38 16.32 12 16.32Q12.62 16.32 13.06 15.89L19.99 8.93Q20.21 8.74 20.21 8.41Q20.21 8.09 19.99 7.87Q19.78 7.66 19.46 7.66Q19.15 7.66 18.94 7.87Z" fill="rgba(0,0,0,0.9019607843137255)"/></svg></button>
<div class="compose-sender-menu tui-advanced-menu__panel" id="composeSenderMenu" role="menu" hidden></div></div>
<span class="mail-title-divider"></span>
<span id="modalTitle">新建邮件</span>
<span id="autoSavedAt" role="status"></span></div>
<div class="compose-window-controls tui-titlebar__actions" data-slot="actions" data-component="titlebar-controls" data-logical-component="Titlebar Controls/Normal" data-size="medium">
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="最大化" title="最大化" id="maximizeCompose" data-slot="titlebar-action" data-window-command="maximize" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/maximize" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M5.25 7.33333V10.8C5.25 11.22 5.58 11.55 6 11.55C6.42 11.55 6.75 11.22 6.75 10.8V7.33333C6.75 7.25279 6.76424 7.17815 6.79271 7.1094C6.82119 7.04065 6.8639 6.97781 6.92085 6.92085C6.97781 6.8639 7.04065 6.82119 7.1094 6.79271C7.17815 6.76424 7.25279 6.75 7.33333 6.75H10.8C11.22 6.75 11.55 6.42 11.55 6C11.55 5.58 11.22 5.25 10.8 5.25H7.33333C7.18252 5.25 7.0351 5.26561 6.89106 5.29683C6.76553 5.32404 6.64257 5.36311 6.52218 5.41403C6.40243 5.46467 6.2893 5.5253 6.18279 5.5959C6.06751 5.67231 5.95998 5.76041 5.86019 5.86019C5.76041 5.95998 5.67231 6.06751 5.5959 6.18279C5.5253 6.2893 5.46467 6.40243 5.41403 6.52218C5.36311 6.64257 5.32404 6.76553 5.29683 6.89106C5.26561 7.0351 5.25 7.18252 5.25 7.33333ZM18.75 13.2C18.75 12.78 18.42 12.45 18 12.45C17.58 12.45 17.25 12.78 17.25 13.2V16.6667C17.25 16.7472 17.2358 16.8219 17.2073 16.8906C17.1788 16.9593 17.1361 17.0222 17.0791 17.0791C17.0222 17.1361 16.9593 17.1788 16.8906 17.2073C16.8219 17.2358 16.7472 17.25 16.6667 17.25H13.2C12.78 17.25 12.45 17.58 12.45 18C12.45 18.42 12.78 18.75 13.2 18.75H16.6667C16.8175 18.75 16.9649 18.7344 17.1089 18.7032C17.2344 18.676 17.3574 18.6369 17.4778 18.586C17.7272 18.4805 17.9478 18.3318 18.1398 18.1398C18.3318 17.9478 18.4805 17.7272 18.586 17.4778C18.6953 17.2193 18.75 16.9489 18.75 16.6667V13.2Z" fill="currentColor" fill-rule="evenodd"/></svg></span></button>
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="最小化" title="最小化" id="minimizeCompose" data-slot="titlebar-action" data-window-command="minimize" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/minimize" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M5.25 11.25H18.75C19.17 11.25 19.5 11.58 19.5 12C19.5 12.42 19.17 12.75 18.75 12.75H5.25C4.83 12.75 4.5 12.42 4.5 12C4.5 11.58 4.83 11.25 5.25 11.25Z" fill="currentColor" fill-rule="evenodd"/></svg></span></button>
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="关闭" title="关闭" id="closeModal" data-slot="titlebar-action" data-window-command="close" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/close" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z" fill="currentColor" fill-rule="evenodd" transform="matrix(.707107 .707107 -.707107 .707107 6.75 5.68896)"/>
  <path d="M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z" fill="currentColor" fill-rule="evenodd" transform="matrix(-.707107 .707107 .707107 .707107 17.25 5.68896)"/></svg></span></button></div></div>
<div class="compose-actions">
<div class="compose-group">
<template data-command-slot="sendMail"></template>
<template data-command-slot="saveDraft"></template>
<template data-command-slot="addAttachment"></template>
<button type="button" class="tui-component tui-button compose-action" data-variant="ghost" data-mode="icon-text" data-size="standard" id="composeTemplate" hidden title="插入邮件模板" aria-label="插入邮件模板" aria-haspopup="menu" aria-expanded="false">
<svg viewBox="0 0 24 24">
<rect x="4" y="3" width="16" height="18" rx="2"/>
<path d="M8 8h8M8 12h8M8 16h5"/></svg>
<span>插入模板</span>
<svg class="hm-arrow chevron-down" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style="stroke:none">
<path d="M12 14.81L5.04 7.85Q4.8 7.63 4.5 7.63Q4.2 7.63 3.96 7.85Q3.74 8.06 3.74 8.38Q3.74 8.69 3.96 8.9L10.94 15.89Q11.38 16.32 12 16.32Q12.62 16.32 13.06 15.89L19.99 8.93Q20.21 8.74 20.21 8.41Q20.21 8.09 19.99 7.87Q19.78 7.66 19.46 7.66Q19.15 7.66 18.94 7.87Z" fill="rgba(0,0,0,0.9019607843137255)"/></svg></button>
<template data-command-slot="encrypt"></template></div>
<div class="compose-group">
<template data-command-slot="checkRecipients"></template>
<div class="signature-wrap">
<template data-command-slot="signature"></template>
<div class="signature-menu tui-advanced-menu__panel" id="signatureMenu" role="menu" hidden>
<button type="button" role="menuitemradio" data-signature="harmony" aria-checked="false">鸿蒙电脑办公<span>
<svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="harmony" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 6 9 17l-5-5"/></svg></span></button>
<button type="button" role="menuitemradio" data-signature="none" aria-checked="true">不使用签名<span>
<svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 6 9 17l-5-5"/></svg></span></button>
<div class="signature-divider" role="separator"></div>
<button id="manageSignature" type="button" role="menuitem">管理签名</button></div></div>
<div class="compose-more-wrap">
<button type="button" class="tui-component tui-button tui-button--icon icon-btn" data-variant="ghost" data-mode="icon" data-size="standard" id="composeMore" title="更多" aria-label="更多写信操作" aria-haspopup="menu" aria-expanded="false">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" style="stroke:none" aria-hidden="true">
<rect width="24" height="24" opacity="0"></rect>
<g>
<path d="M17.76 4.75Q17.02 4.75 16.51 5.26Q16.01 5.76 16.01 6.5Q16.01 7.22 16.51 7.74Q17.02 8.26 17.76 8.26Q18.48 8.26 19 7.74Q19.51 7.22 19.51 6.5Q19.51 5.76 19 5.26Q18.48 4.75 17.76 4.75ZM6.24 4.75Q5.52 4.75 5.02 5.26Q4.51 5.76 4.51 6.5Q4.51 7.22 5.02 7.74Q5.52 8.26 6.24 8.26Q6.96 8.26 7.48 7.74Q7.99 7.22 7.99 6.5Q7.99 5.76 7.48 5.26Q6.96 4.75 6.24 4.75ZM17.76 15.74Q17.02 15.74 16.51 16.26Q16.01 16.78 16.01 17.5Q16.01 18.22 16.51 18.73Q17.02 19.25 17.76 19.25Q18.48 19.25 19 18.73Q19.51 18.22 19.51 17.5Q19.51 16.78 19 16.26Q18.48 15.74 17.76 15.74ZM6.24 15.74Q5.52 15.74 5.02 16.26Q4.51 16.78 4.51 17.5Q4.51 18.22 5.02 18.73Q5.52 19.25 6.24 19.25Q6.96 19.25 7.48 18.73Q7.99 18.22 7.99 17.5Q7.99 16.78 7.48 16.26Q6.96 15.74 6.24 15.74Z" fill="rgba(0,0,0,0.9019607843137255)"></path></g></svg>
<span id="composeMoreIndicator" class="compose-more-indicator" hidden></span></button>
<div id="composeMoreMenu" class="compose-more-menu tui-advanced-menu__panel" role="menu" hidden>
<button type="button" id="composeScheduleAction" role="menuitem">
<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"/>
<path d="M12 6v6l4 2"/></svg>
<span>定时发信</span>
<small id="composeScheduleMark"></small></button>
<div class="compose-importance-wrap">
<button type="button" id="composeImportanceAction" role="menuitem" aria-haspopup="menu" aria-expanded="false">
<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<rect width="18" height="18" x="3" y="3" rx="2"/>
<path d="M3 9h18"/></svg>
<span>标头栏设置</span>
<svg class="hm-arrow sub-caret" aria-hidden="true" width="24" height="24" viewBox="-6 0 24 24" style="stroke:none">
<path d="M2.78 18Q3.07 18.24 3.36 18.24Q3.65 18.24 3.86 18L9.14 12.65L9.24 12.55Q9.46 12.26 9.46 11.88Q9.46 11.4 9.14 11.11L3.86 5.74Q3.65 5.52 3.34 5.52Q3.02 5.52 2.81 5.74Q2.62 5.93 2.6 6.22Q2.59 6.5 2.76 6.74L2.81 6.79L7.82 11.88L2.78 16.94Q2.57 17.16 2.57 17.47Q2.57 17.78 2.78 18Z" fill="rgba(0,0,0,0.9019607843137255)"/></svg></button>
<div class="compose-importance-menu tui-advanced-menu__panel" id="composeImportanceMenu" role="menu" hidden>
<button type="button" role="menuitemcheckbox" aria-checked="true" data-field="cc">抄送<svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 6 9 17l-5-5"/></svg></button>
<button type="button" role="menuitemcheckbox" aria-checked="true" data-field="bcc">密送<svg data-icon="checkmark" class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 6 9 17l-5-5"/></svg></button></div></div></div></div></div></div>
<input type="file" id="attachmentInput" multiple hidden>
<div id="recipientAlert" hidden></div>
<div class="compose-attachments" id="fileList" aria-label="已添加附件"></div>
<div class="fields-wrap" id="composeFields">
<div class="field" data-mail-field="to">
<button type="button" class="open-book" data-book="to" aria-label="从通讯录选择收件人" title="通讯录">
${addressBookIcon}</button>
<button type="button" class="toggle-fields" id="collapseFields" title="收起邮件信息" aria-label="收起收件人、抄送、密送和主题" aria-expanded="true">
<svg class="field-chevron" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style="stroke:none">
<path transform="rotate(180 12 12)" d="M12 14.81L5.04 7.85Q4.8 7.63 4.5 7.63Q4.2 7.63 3.96 7.85Q3.74 8.06 3.74 8.38Q3.74 8.69 3.96 8.9L10.94 15.89Q11.38 16.32 12 16.32Q12.62 16.32 13.06 15.89L19.99 8.93Q20.21 8.74 20.21 8.41Q20.21 8.09 19.99 7.87Q19.78 7.66 19.46 7.66Q19.15 7.66 18.94 7.87Z" fill="rgba(0,0,0,0.9019607843137255)"/></svg></button></div>
<div class="field" data-mail-field="cc">
<button type="button" class="open-book" data-book="cc" aria-label="从通讯录选择抄送" title="通讯录">
${addressBookIcon}</button></div>
<div class="field" data-mail-field="bcc">
<button type="button" class="open-book" data-book="bcc" aria-label="从通讯录选择密送" title="通讯录">
${addressBookIcon}</button></div>
<div class="field subject-field" data-mail-field="subjectInput">
<span class="subject-input-wrap" id="subjectInputWrap">

<span class="smart-generating-text" id="subjectGeneratingText" role="status" aria-live="polite" hidden>正在智能生成中...</span></span>
<span class="subject-ai-wrap">
<button class="subject-ai" id="generateSubject" type="button" aria-label="根据当前正文内容生成主题" aria-describedby="subjectTooltip" disabled>
<svg viewBox="0 0 24 24" aria-hidden="true">
<defs>
<linearGradient id="subjectAiGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path stroke="url(#subjectAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>
<span id="generateSubjectLabel">生成主题</span></button>
<span class="subject-tooltip" id="subjectTooltip" role="tooltip">根据当前正文内容生成</span></span>
<button id="mailPriority" type="button" aria-haspopup="menu" aria-expanded="false">
<span>重要性</span>
<svg class="hm-arrow chevron-down" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style="stroke:none">
<path d="M12 14.81L5.04 7.85Q4.8 7.63 4.5 7.63Q4.2 7.63 3.96 7.85Q3.74 8.06 3.74 8.38Q3.74 8.69 3.96 8.9L10.94 15.89Q11.38 16.32 12 16.32Q12.62 16.32 13.06 15.89L19.99 8.93Q20.21 8.74 20.21 8.41Q20.21 8.09 19.99 7.87Q19.78 7.66 19.46 7.66Q19.15 7.66 18.94 7.87Z" fill="currentColor"/></svg></button></div></div>
<div class="field-summary" id="fieldSummary" hidden>
<span class="summary-text" id="summaryText"></span>
<button type="button" class="toggle-fields" id="expandFields" title="展开邮件信息" aria-label="展开收件人、抄送、密送和主题" aria-expanded="false">
<span class="expand-tile">
<svg class="field-chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style="stroke:none">
<path d="M12 14.81L5.04 7.85Q4.8 7.63 4.5 7.63Q4.2 7.63 3.96 7.85Q3.74 8.06 3.74 8.38Q3.74 8.69 3.96 8.9L10.94 15.89Q11.38 16.32 12 16.32Q12.62 16.32 13.06 15.89L19.99 8.93Q20.21 8.74 20.21 8.41Q20.21 8.09 19.99 7.87Q19.78 7.66 19.46 7.66Q19.15 7.66 18.94 7.87Z" fill="#fff"/></svg></span></button></div>
<div class="editor-toolbar" aria-label="正文格式工具栏">
<div class="toolbar-items" id="toolbarItems">
<button class="format-btn" data-command="undo" title="撤销" aria-label="撤销">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M9 14 4 9l5-5"/>
<path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg></button>
<button class="format-btn" data-command="redo" title="重做" aria-label="重做">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="m15 14 5-5-5-5"/>
<path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg></button>
<span class="format-sep" aria-hidden="true"></span>
<button class="format-btn" id="formatBrush" title="格式刷" aria-label="格式刷">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M10 2v2"/>
<path d="M14 2v4"/>
<path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z"/>
<path d="M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1"/></svg></button>
<button class="format-btn" id="clearFormat" title="清空格式" aria-label="清空格式">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/>
<path d="m5.082 11.09 8.828 8.828"/></svg></button>
<span class="format-sep" aria-hidden="true"></span>
${formatFields()}
<button class="format-btn" id="increaseSize" title="加大字号" aria-label="加大字号">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7M18.5 3.5v7"/></svg></button>
<button class="format-btn" id="decreaseSize" title="减小字号" aria-label="减小字号">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7"/></svg></button>
<span class="format-sep" aria-hidden="true"></span>
<span class="toolbar-color font-color-control color-text-control" title="字体颜色" style="--selected-color:#242b36">
<button type="button" class="apply-color" data-color-command="foreColor" title="应用当前字体颜色" aria-label="应用当前字体颜色">
<svg class="color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M5.3 17 12 4 18.7 17M7.7 12.4h8.6"/></svg>
<span class="color-swatch"></span></button>
<svg class="color-caret" viewBox="0 0 24 24" aria-hidden="true">
<path d="m6 9 6 6 6-6"/></svg>
<input type="color" id="fontColor" value="#242b36" aria-label="字体颜色"></span>
<span class="toolbar-color highlight-color-control color-text-control color-highlight" title="文本背景色" style="--selected-color:#fff08a">
<button type="button" class="apply-color" data-color-command="hiliteColor" title="应用当前文本背景色" aria-label="应用当前文本背景色">
<svg class="color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
<rect width="24" height="24" rx="4" style="fill:var(--selected-color);stroke:none"/>
<path d="M5.3 18.5 12 5.5 18.7 18.5M7.7 13.9h8.6" style="fill:none;stroke:var(--letter-ink);stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round"/></svg></button>
<svg class="color-caret" viewBox="0 0 24 24" aria-hidden="true">
<path d="m6 9 6 6 6-6"/></svg>
<input type="color" id="highlightColor" value="#fff08a" aria-label="文本背景色"></span>
<button class="format-btn" data-command="bold" title="加粗" aria-label="加粗">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/></svg></button>
<button class="format-btn" data-command="italic" title="斜体" aria-label="斜体">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<line x1="19" x2="10" y1="4" y2="4"/>
<line x1="14" x2="5" y1="20" y2="20"/>
<line x1="15" x2="9" y1="4" y2="20"/></svg></button>
<button class="format-btn" data-command="underline" title="下划线" aria-label="下划线">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M6 4v6a6 6 0 0 0 12 0V4"/>
<line x1="4" x2="20" y1="20" y2="20"/></svg></button>
<button class="format-btn" data-command="strikeThrough" title="删除线" aria-label="删除线">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M16 4H9a3 3 0 0 0-2.83 4"/>
<path d="M14 12a4 4 0 0 1 0 8H6"/>
<line x1="4" x2="20" y1="12" y2="12"/></svg></button>
<span class="script-tools">
<button type="button" id="scriptApply" class="format-btn" data-command="superscript" title="上标" aria-label="上标">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 9l10 12M12 9 2 21M15 5a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg></button>
<label class="script-pick" title="切换上下标">
<svg viewBox="0 0 16 16" aria-hidden="true">
<path d="m4 6 4 4 4-4"/></svg>
<select id="scriptChoice" aria-label="切换上标和下标">
<option value="superscript">上标</option>
<option value="subscript">下标</option></select></label></span>
<span class="format-sep" aria-hidden="true"></span>
<span class="icon-select">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 5H3"/>
<path d="M15 12H3"/>
<path d="M17 19H3"/></svg>
<svg class="icon-select-arrow" viewBox="0 0 16 16" aria-hidden="true">
<path d="m4 6 4 4 4-4"/></svg>
<select class="format-select toolbar-menu" id="textAlign" title="对齐方式" aria-label="对齐方式">
<option value="">对齐</option>
<option value="justifyLeft">左对齐</option>
<option value="justifyCenter">居中</option>
<option value="justifyRight">右对齐</option>
<option value="justifyFull">两端对齐</option></select></span>
<button class="format-btn" data-command="outdent" title="减少缩进" aria-label="减少缩进">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 5H11"/>
<path d="M21 12H11"/>
<path d="M21 19H11"/>
<path d="m7 8-4 4 4 4"/></svg></button>
<button class="format-btn" data-command="indent" title="增加缩进" aria-label="增加缩进">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 5H11"/>
<path d="M21 12H11"/>
<path d="M21 19H11"/>
<path d="m3 8 4 4-4 4"/></svg></button>
<button class="format-btn" data-command="insertOrderedList" title="有序列表" aria-label="有序列表">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M11 5h10"/>
<path d="M11 12h10"/>
<path d="M11 19h10"/>
<path d="M4 4h1v5"/>
<path d="M4 9h2"/>
<path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/></svg></button>
<button class="format-btn" data-command="insertUnorderedList" title="无序列表" aria-label="无序列表">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M3 5h.01"/>
<path d="M3 12h.01"/>
<path d="M3 19h.01"/>
<path d="M8 5h13"/>
<path d="M8 12h13"/>
<path d="M8 19h13"/></svg></button>
<span class="format-sep" aria-hidden="true"></span>
<span class="icon-select">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M9 5h12M9 12h12M9 19h12M4 4v16M2 7l2-3 2 3M2 17l2 3 2-3"/></svg>
<svg class="icon-select-arrow" viewBox="0 0 16 16" aria-hidden="true">
<path d="m4 6 4 4 4-4"/></svg>
<select class="format-select toolbar-menu" id="lineHeight" title="行高" aria-label="行高">
<option value="">行高</option>
<option value="1">1.0</option>
<option value="1.5">1.5</option>
<option value="1.85">1.85</option>
<option value="2">2.0</option></select></span>
<button class="format-btn" id="findReplace" title="查找与替换" aria-label="查找与替换">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<circle cx="10.5" cy="10.5" r="7.5"/>
<path d="m16 16 5 5"/></svg></button></div>
<div class="toolbar-more-wrap">
<button class="format-btn" id="formatMore" title="更多文本工具" aria-label="更多文本工具" aria-expanded="false">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
<g fill="rgba(0,0,0,.902)" stroke="none">
<path fill-rule="evenodd" d="M12 22.99Q14.98 22.99 17.51 21.52Q20.04 20.04 21.52 17.51Q22.99 14.98 22.99 12Q22.99 9.02 21.52 6.49Q20.04 3.96 17.51 2.48Q14.98 1.01 12 1.01Q9.02 1.01 6.49 2.48Q3.96 3.96 2.48 6.49Q1.01 9.02 1.01 12Q1.01 14.98 2.48 17.51Q3.96 20.04 6.49 21.52Q9.02 22.99 12 22.99ZM12 2.5Q14.57 2.5 16.75 3.78Q18.94 5.06 20.22 7.25Q21.5 9.43 21.5 12Q21.5 14.57 20.22 16.75Q18.94 18.94 16.75 20.22Q14.57 21.5 12 21.5Q9.41 21.5 7.22 20.22Q5.04 18.94 3.77 16.75Q2.5 14.57 2.5 12Q2.5 9.43 3.77 7.25Q5.04 5.06 7.22 3.78Q9.41 2.5 12 2.5Z"/>
<path transform="translate(0 2.25)" d="M13.75 6.5Q13.75 5.76 13.24 5.26Q12.72 4.75 12 4.75Q11.28 4.75 10.76 5.26Q10.25 5.76 10.25 6.5Q10.25 7.22 10.76 7.74Q11.28 8.26 12 8.26Q12.72 8.26 13.24 7.74Q13.75 7.22 13.75 6.5Z"/>
<path transform="translate(0 -2.25)" d="M13.75 17.5Q13.75 16.78 13.24 16.26Q12.72 15.74 12 15.74Q11.28 15.74 10.76 16.26Q10.25 16.78 10.25 17.5Q10.25 18.22 10.76 18.73Q11.28 19.25 12 19.25Q12.72 19.25 13.24 18.73Q13.75 18.22 13.75 17.5Z"/></g></svg></button>
<div class="format-overflow" id="formatOverflow" role="group" aria-label="更多文本工具" hidden></div></div>
<span class="format-sep" id="insertDivider" aria-hidden="true"></span>
<div id="insertItems">
<button class="format-btn" id="insertImage" title="插入图片" aria-label="插入图片">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
<circle cx="9" cy="9" r="2"/>
<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></button>
<button class="format-btn" id="insertTable" title="插入表格" aria-label="插入表格">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg></button>
<button class="format-btn" id="insertRule" title="插入分隔线" aria-label="插入分隔线">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 12h20M7 6h10M7 18h10"/></svg></button>
<button class="format-btn" id="insertLink" title="插入超链接" aria-label="插入超链接">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M9 17H7A5 5 0 0 1 7 7h2"/>
<path d="M15 7h2a5 5 0 1 1 0 10h-2"/>
<line x1="8" x2="16" y1="12" y2="12"/></svg></button>
<button type="button" class="format-btn" id="insertEmoji" title="表情" aria-label="表情">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<circle cx="12" cy="12" r="10"/>
<path d="M8 14s1.5 2 4 2 4-2 4-2"/>
<line x1="9" x2="9.01" y1="9" y2="9"/>
<line x1="15" x2="15.01" y1="9" y2="9"/></svg></button>
<button type="button" class="format-btn" id="insertCode" title="代码" aria-label="代码">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="m18 16 4-4-4-4"/>
<path d="m6 8-4 4 4 4"/>
<path d="m14.5 4-5 16"/></svg></button></div>
<div class="toolbar-more-wrap">
<button class="format-btn" id="insertMore" title="更多插入工具" aria-label="更多插入工具" aria-expanded="false">
<svg class="tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
<g fill="rgba(0,0,0,.902)" stroke="none">
<path fill-rule="evenodd" d="M12 22.99Q14.98 22.99 17.51 21.52Q20.04 20.04 21.52 17.51Q22.99 14.98 22.99 12Q22.99 9.02 21.52 6.49Q20.04 3.96 17.51 2.48Q14.98 1.01 12 1.01Q9.02 1.01 6.49 2.48Q3.96 3.96 2.48 6.49Q1.01 9.02 1.01 12Q1.01 14.98 2.48 17.51Q3.96 20.04 6.49 21.52Q9.02 22.99 12 22.99ZM12 2.5Q14.57 2.5 16.75 3.78Q18.94 5.06 20.22 7.25Q21.5 9.43 21.5 12Q21.5 14.57 20.22 16.75Q18.94 18.94 16.75 20.22Q14.57 21.5 12 21.5Q9.41 21.5 7.22 20.22Q5.04 18.94 3.77 16.75Q2.5 14.57 2.5 12Q2.5 9.43 3.77 7.25Q5.04 5.06 7.22 3.78Q9.41 2.5 12 2.5Z"/>
<path transform="translate(0 2.25)" d="M13.75 6.5Q13.75 5.76 13.24 5.26Q12.72 4.75 12 4.75Q11.28 4.75 10.76 5.26Q10.25 5.76 10.25 6.5Q10.25 7.22 10.76 7.74Q11.28 8.26 12 8.26Q12.72 8.26 13.24 7.74Q13.75 7.22 13.75 6.5Z"/>
<path transform="translate(0 -2.25)" d="M13.75 17.5Q13.75 16.78 13.24 16.26Q12.72 15.74 12 15.74Q11.28 15.74 10.76 16.26Q10.25 16.78 10.25 17.5Q10.25 18.22 10.76 18.73Q11.28 19.25 12 19.25Q12.72 19.25 13.24 18.73Q13.75 18.22 13.75 17.5Z"/></g></svg></button>
<div class="format-overflow" id="insertOverflow" role="group" aria-label="更多插入工具" hidden></div></div></div>
<div class="editor-area">
<div class="find-panel" id="findPanel" hidden>
<div class="find-heading">
<span>查找与替换</span>
<button id="closeFind" aria-label="关闭">×</button></div>
<input id="findText" placeholder="查找内容">
<input id="replaceText" placeholder="替换为">
<div class="find-buttons">
<button id="findNext">查找下一个</button>
<button id="replaceOne">替换</button>
<button id="replaceAll">全部替换</button></div></div>
<input type="file" id="imageInput" accept="image/*" hidden>
<div id="bodyInput" class="editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="邮件正文"></div>
<div class="editor-prompt" id="editorPrompt">
<span class="editor-prompt-copy">输入 / 唤起更多，输入 @ 设置提及，或者直接使用</span>
<button id="aiWrite" type="button">
<svg viewBox="0 0 24 24" aria-hidden="true">
<defs>
<linearGradient id="composeAiGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path stroke="url(#composeAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>
<span id="smartEntryLabel">智能写信</span></button></div></div></div></div>
<div class="minimized-compose" id="minimizedCompose">
<span id="minimizedTitle">新建邮件</span>
<div class="compose-window-controls">
<button id="restoreCompose" title="还原" aria-label="还原写信窗口">
<svg viewBox="0 0 24 24">
<rect x="5" y="5" width="14" height="14" rx="1"/></svg></button>
<button id="closeMinimized" title="关闭" aria-label="关闭写信窗口">
<svg>
<use href="#close"/></svg></button></div></div>
<div class="reference-window-backdrop" id="referenceWindow">
<div class="reference-window" id="referenceWindowPanel" role="dialog" aria-label="邮件详情">
<div class="reference-window-head">
<span id="referenceWindowTitle">邮件详情</span>
<div class="compose-window-controls tui-titlebar__actions" data-slot="actions" data-component="titlebar-controls" data-logical-component="Titlebar Controls/Normal" data-size="medium">
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="最小化" title="最小化" id="minReference" data-slot="titlebar-action" data-window-command="minimize" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/minimize" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M5.25 11.25H18.75C19.17 11.25 19.5 11.58 19.5 12C19.5 12.42 19.17 12.75 18.75 12.75H5.25C4.83 12.75 4.5 12.42 4.5 12C4.5 11.58 4.83 11.25 5.25 11.25Z" fill="currentColor" fill-rule="evenodd"/></svg></span></button>
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="最大化" title="最大化" id="maxReference" data-slot="titlebar-action" data-window-command="maximize" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/maximize" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M5.25 7.33333V10.8C5.25 11.22 5.58 11.55 6 11.55C6.42 11.55 6.75 11.22 6.75 10.8V7.33333C6.75 7.25279 6.76424 7.17815 6.79271 7.1094C6.82119 7.04065 6.8639 6.97781 6.92085 6.92085C6.97781 6.8639 7.04065 6.82119 7.1094 6.79271C7.17815 6.76424 7.25279 6.75 7.33333 6.75H10.8C11.22 6.75 11.55 6.42 11.55 6C11.55 5.58 11.22 5.25 10.8 5.25H7.33333C7.18252 5.25 7.0351 5.26561 6.89106 5.29683C6.76553 5.32404 6.64257 5.36311 6.52218 5.41403C6.40243 5.46467 6.2893 5.5253 6.18279 5.5959C6.06751 5.67231 5.95998 5.76041 5.86019 5.86019C5.76041 5.95998 5.67231 6.06751 5.5959 6.18279C5.5253 6.2893 5.46467 6.40243 5.41403 6.52218C5.36311 6.64257 5.32404 6.76553 5.29683 6.89106C5.26561 7.0351 5.25 7.18252 5.25 7.33333ZM18.75 13.2C18.75 12.78 18.42 12.45 18 12.45C17.58 12.45 17.25 12.78 17.25 13.2V16.6667C17.25 16.7472 17.2358 16.8219 17.2073 16.8906C17.1788 16.9593 17.1361 17.0222 17.0791 17.0791C17.0222 17.1361 16.9593 17.1788 16.8906 17.2073C16.8219 17.2358 16.7472 17.25 16.6667 17.25H13.2C12.78 17.25 12.45 17.58 12.45 18C12.45 18.42 12.78 18.75 13.2 18.75H16.6667C16.8175 18.75 16.9649 18.7344 17.1089 18.7032C17.2344 18.676 17.3574 18.6369 17.4778 18.586C17.7272 18.4805 17.9478 18.3318 18.1398 18.1398C18.3318 17.9478 18.4805 17.7272 18.586 17.4778C18.6953 17.2193 18.75 16.9489 18.75 16.6667V13.2Z" fill="currentColor" fill-rule="evenodd"/></svg></span></button>
<button class="tui-component tui-button tui-button--icon tui-titlebar__action" type="button" data-component="button" data-renderer-key="button" data-logical-component="Icon Button/Ghost/Default" data-variant="ghost" data-state="default" data-framework="html" data-mode="icon" data-size="standard" aria-label="关闭" title="关闭" id="closeReference" data-slot="titlebar-action" data-window-command="close" data-button-type="icon">
<span data-slot="icon">
<svg class="tui-icon tui-icon--regular" viewBox="0 0 24 24" width="24" height="24" data-icon-alias="window/close" data-icon-size="24" data-display-size-token="size/24" data-icon-kind="regular" data-icon-source="asset" aria-hidden="true">
<path d="M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z" fill="currentColor" fill-rule="evenodd" transform="matrix(.707107 .707107 -.707107 .707107 6.75 5.68896)"/>
  <path d="M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z" fill="currentColor" fill-rule="evenodd" transform="matrix(-.707107 .707107 .707107 .707107 17.25 5.68896)"/></svg></span></button></div></div>
<div class="reference-window-body">
<h2 id="referenceWindowSubject"></h2>
<div class="reference-window-meta" id="referenceWindowMeta"></div>
<div class="reference-window-text" id="referenceWindowText"></div></div></div></div>
<div class="reference-minimized" id="referenceMinimized">
<span>邮件详情</span>
<button id="restoreReference">还原</button></div>
<div class="table-toolbar" id="tableToolbar" role="toolbar" aria-label="表格工具栏" hidden>
<button type="button" class="table-ai" id="tableAI" hidden disabled title="智能编辑表格" aria-label="智能编辑表格">
<svg viewBox="0 0 24 24">
<defs>
<linearGradient id="tableAiGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path stroke="url(#tableAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg></button>
<span class="selection-divider"></span>
<select class="table-font-size" id="tableFontSize" title="文字字号" aria-label="文字字号">
<option value="10">10</option>
<option value="12">12</option>
<option value="14" selected>14</option>
<option value="16">16</option>
<option value="18">18</option>
<option value="24">24</option></select>
<span id="cellColors"></span>
<span class="selection-divider"></span>
<button type="button" id="tableStyleButton" title="表格样式" aria-label="表格样式" aria-haspopup="menu" aria-expanded="false">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14.5h18M10 9v11"/><path d="M4 5h16v3H4z" fill="currentColor" stroke="none" opacity=".35"/></svg></button>
<span id="cellPaint"></span>
<span class="icon-select" title="表格内容对齐">
<select id="tableContentAlign" aria-label="表格内容对齐">
<option value="">表格内容对齐</option>
<option value="left">左对齐</option>
<option value="center">水平居中</option>
<option value="right">右对齐</option>
<option value="top">顶部对齐</option>
<option value="middle">垂直居中</option>
<option value="bottom">底部对齐</option></select></span>
<span class="icon-select" title="表格自适应">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4v16M21 4v16M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3"/></svg>
<select id="tableFit" aria-label="表格自适应">
<option value="">表格自适应</option>
<option value="content">适应内容</option>
<option value="width">适应正文宽度</option>
<option value="equal">均分列宽</option></select></span>
<span class="icon-select" title="合并拆分单元格">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3M3 16v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3M12 4v3m0 10v3M2 12h7m-3-3 3 3-3 3m16-3h-7m3-3-3 3 3 3"/></svg>
<select id="tableMerge" aria-label="合并拆分单元格">
<option value="">合并拆分单元格</option>
<option value="merge">合并单元格</option>
<option value="split">拆分单元格</option></select></span>
<span class="icon-select" title="插入行列">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v5M3 10h17M9 4v16M14 17h8m-4-4v8"/></svg>
<select id="tableInsert" aria-label="插入行列">
<option value="">插入行列</option>
<option value="above">上方插入行</option>
<option value="below">下方插入行</option>
<option value="left">左侧插入列</option>
<option value="right">右侧插入列</option></select></span>
<span class="icon-select" title="删除行列或表格">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v5M3 10h17M9 4v16M15 14l6 6m0-6-6 6"/></svg>
<select id="tableDelete" aria-label="删除行列或表格">
<option value="">删除行列或表格</option>
<option value="row">删除行</option>
<option value="column">删除列</option>
<option value="table">删除表格</option></select></span></div>
<button type="button" class="table-handle table-corner" id="tableCorner" title="选择整个表格" aria-label="选择整个表格" hidden>
<svg viewBox="0 0 24 24">
<rect x="5" y="5" width="14" height="14" rx="1"/></svg></button>
<button type="button" class="table-handle table-row-handle" id="tableRowHandle" title="选择当前行" aria-label="选择当前行" hidden>
<svg viewBox="0 0 24 24">
<path d="M4 12h14m-5-5 5 5-5 5"/></svg></button>
<button type="button" class="table-handle table-col-handle" id="tableColHandle" title="选择当前列" aria-label="选择当前列" hidden>
<svg viewBox="0 0 24 24">
<path d="M12 4v14m-5-5 5 5 5-5"/></svg></button>
<div class="table-style-menu" id="tableStyleMenu" role="menu" aria-label="表格样式" hidden>
<button type="button" role="menuitem" data-table-style="simple" title="简约" aria-label="简约">
<span class="table-style-preview simple">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>简约</small></button>
<button type="button" role="menuitem" data-table-style="blue" title="蓝色标题" aria-label="蓝色标题">
<span class="table-style-preview blue">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>蓝色标题</small></button>
<button type="button" role="menuitem" data-table-style="stripe" title="隔行底色" aria-label="隔行底色">
<span class="table-style-preview stripe">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>隔行底色</small></button>
<button type="button" role="menuitem" data-table-style="green" title="清新绿" aria-label="清新绿">
<span class="table-style-preview green">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>清新绿</small></button>
<button type="button" role="menuitem" data-table-style="gray" title="商务灰" aria-label="商务灰">
<span class="table-style-preview gray">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>商务灰</small></button>
<button type="button" role="menuitem" data-table-style="indigo" title="淡紫" aria-label="淡紫">
<span class="table-style-preview indigo">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>淡紫</small></button>
<button type="button" role="menuitem" data-table-style="teal" title="青绿" aria-label="青绿">
<span class="table-style-preview teal">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>青绿</small></button>
<button type="button" role="menuitem" data-table-style="amber" title="暖橙" aria-label="暖橙">
<span class="table-style-preview amber">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>暖橙</small></button>
<button type="button" role="menuitem" data-table-style="minimal" title="无边框" aria-label="无边框">
<span class="table-style-preview minimal">
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i>
<i></i></span>
<small>无边框</small></button></div>
<div class="image-toolbar" id="imageToolbar" role="toolbar" aria-label="图片工具栏" hidden>
<button type="button" class="image-ai" id="imageAI" hidden disabled title="智能编辑图片" aria-label="智能编辑图片">
<svg viewBox="0 0 24 24">
<defs>
<linearGradient id="imageAiGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path stroke="url(#imageAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg></button>
<span class="selection-divider"></span>
<button type="button" id="imageCrop" title="裁切" aria-label="裁切">
<svg viewBox="0 0 24 24">
<path d="M6 3v12a3 3 0 0 0 3 3h12M3 6h12a3 3 0 0 1 3 3v12"/></svg></button>
<button type="button" id="imageSize" title="调整图片尺寸" aria-label="调整图片尺寸" aria-haspopup="menu" aria-expanded="false">
<svg viewBox="0 0 24 24">
<path d="M4 10V4h6M20 14v6h-6M4 4l6 6m10 10-6-6M14 4h6v6M4 14v6h6"/></svg></button>
<button type="button" id="imageRotate" title="旋转 90°" aria-label="旋转">
<svg viewBox="0 0 24 24">
<path d="M4 11a8 8 0 1 1 2.3 6M4 5v6h6"/></svg></button>
<button type="button" id="imageCompress" hidden disabled title="智能压缩" aria-label="智能压缩">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M7.5 3.5h9l-.9 8.5.9 8.5h-9l.9-8.5zM4.5 6.5c1.3 3.5 1.3 7.5 0 11M19.5 6.5c-1.3 3.5-1.3 7.5 0 11"/></svg></button>
<button type="button" id="imageReset" title="重置图片" aria-label="重置">
<svg viewBox="0 0 24 24">
<path d="M3 11a9 9 0 1 1 3 7M3 4v7h7"/></svg></button>
<button type="button" id="imageDownload" title="下载图片" aria-label="下载">
<svg viewBox="0 0 24 24">
<path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3"/></svg></button>
<span class="icon-select">

<select id="imageAlign" title="图片对齐" aria-label="图片对齐">
<option value="">对齐</option>
<option value="left">左对齐</option>
<option value="center">居中</option>
<option value="right">右对齐</option></select></span>
<button type="button" id="imageLink" title="超链接" aria-label="超链接">
</button>
<button type="button" id="imageDelete" title="删除图片" aria-label="删除">
<svg viewBox="0 0 24 24">
<path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 10v7m4-7v7"/></svg></button></div>
<div class="image-popup" id="imageAIMenu" role="menu" aria-label="智能编辑图片" hidden></div>
<div class="image-popup" id="imageSizeMenu" role="menu" aria-label="调整图片尺寸" hidden>
<div class="image-popup-title">图片尺寸</div>
<button type="button" role="menuitem" data-image-size="auto">自适应<span class="image-popup-note">保持原始比例，不超出正文宽度</span></button>
<button type="button" role="menuitem" data-image-size="fill">铺满正文宽度</button>
<div class="image-popup-divider"></div>
<button type="button" role="menuitem" data-image-size="0.5">小尺寸 · 原图的 50%</button>
<button type="button" role="menuitem" data-image-size="0.75">中尺寸 · 原图的 75%</button>
<button type="button" role="menuitem" data-image-size="1">原图尺寸</button></div>
<div class="image-crop-backdrop" id="imageCropPanel" hidden>
<div class="image-crop-dialog" role="dialog" aria-modal="true" aria-labelledby="imageCropTitle">
<h3 id="imageCropTitle">裁切图片</h3>
<div class="image-crop-preview">
<img id="imageCropPreview" alt="图片裁切预览"></div>
<div class="image-crop-row">
<label for="imageCropRatio">裁切比例</label>
<select id="imageCropRatio">
<option value="1">1 : 1</option>
<option value="1.3333333333">4 : 3</option>
<option value="1.7777777778">16 : 9</option>
<option value="0.75">3 : 4</option></select></div>
<p class="image-crop-note">将以图片中心为基准裁切。</p>
<div class="image-crop-actions">
<button type="button" id="imageCropCancel">取消</button>
<button type="button" class="confirm" id="imageCropApply">完成裁切</button></div></div></div>
<div class="selection-toolbar" id="selectionToolbar" role="toolbar" aria-label="选中文字格式工具栏" hidden>
<button type="button" class="selection-ai" id="selectionSmartEdit" title="智能编辑" aria-label="智能编辑">
<svg viewBox="0 0 24 24" aria-hidden="true">
<defs>
<linearGradient id="selectionAiGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path stroke="url(#selectionAiGradient)" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg></button>
<span class="selection-divider"></span>
<select id="selectionBlock" title="正文标题" aria-label="正文标题">
<option value="p">正文</option>
<option value="h1">标题 1</option>
<option value="h2">标题 2</option>
<option value="h3">标题 3</option>
<option value="h4">标题 4</option>
<option value="h5">标题 5</option>
<option value="h6">标题 6</option></select>
<select id="selectionSize" title="字号" aria-label="字号">
<option value="10">10</option>
<option value="11">11</option>
<option value="12">12</option>
<option value="13">13</option>
<option value="14" selected>14</option>
<option value="15">15</option>
<option value="16">16</option>
<option value="17">17</option>
<option value="18">18</option>
<option value="19">19</option>
<option value="20">20</option>
<option value="21">21</option>
<option value="22">22</option>
<option value="23">23</option>
<option value="24">24</option>
<option value="25">25</option>
<option value="26">26</option>
<option value="27">27</option>
<option value="28">28</option>
<option value="29">29</option>
<option value="30">30</option>
<option value="31">31</option>
<option value="32">32</option>
<option value="33">33</option>
<option value="34">34</option>
<option value="35">35</option>
<option value="36">36</option>
<option value="37">37</option>
<option value="38">38</option>
<option value="39">39</option>
<option value="40">40</option>
<option value="41">41</option>
<option value="42">42</option>
<option value="43">43</option>
<option value="44">44</option>
<option value="45">45</option>
<option value="46">46</option>
<option value="47">47</option>
<option value="48">48</option></select>
</div>
<div id="writerChoices" class="tui-advanced-menu__panel" role="menu" hidden></div>
<div class="smart-write-panel" id="smartWritePanel" hidden>
<div class="smart-write-row">
<svg class="smart-write-symbol" viewBox="0 0 24 24" aria-hidden="true">
<defs>
<linearGradient id="smartWriteGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="#4b8fff"/>
<stop offset="100%" stop-color="#a564ef"/></linearGradient></defs>
<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" stroke="url(#smartWriteGradient)"/></svg>
<div class="smart-input-wrap">
<textarea class="smart-write-input" id="smartWriteInput" rows="1" aria-label="描述写信需求" placeholder="告诉我你想写什么…"></textarea>
<span class="smart-generating-text" id="smartGeneratingText" aria-hidden="true" hidden>正在生成中...</span></div>
<button type="button" class="smart-write-send" id="smartWriteSend" aria-label="生成邮件内容" title="生成邮件内容" disabled>
<svg viewBox="0 0 24 24">
<path d="m3 4 18 8-18 8 3-8-3-8Zm3 8h15"/></svg></button></div>
<div class="smart-preset-menu" id="smartPresetMenu" role="listbox" hidden></div>
<div class="smart-result-panel" id="smartResultPanel" hidden>
<div class="smart-result-title">
<span>生成结果</span>
<div class="smart-result-title-right">
<span id="smartResultStatus" aria-live="polite"></span>
<button type="button" id="smartResultClose" class="smart-result-close" title="关闭" aria-label="关闭并弃用生成结果">
<svg viewBox="0 0 24 24">
<path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div>
<div class="smart-thought" id="smartThought" hidden>
<span class="smart-thought-dot"></span>
<span id="smartThoughtText">正在理解写信需求…</span></div>
<div class="smart-result" id="smartWriteResult"></div>
<div class="smart-result-actions">
<div class="smart-result-left">
<div class="smart-adjust-wrap">
<button type="button" class="smart-adjust-button" id="smartAdjust" aria-haspopup="menu" aria-expanded="false">调整 <svg viewBox="0 0 24 24">
<path d="m6 9 6 6 6-6"/></svg></button>
<div class="smart-adjust-menu" id="smartAdjustMenu" role="menu" hidden>
<div class="smart-direction-wrap" id="smartDirectionWrap" hidden>
<button type="button" id="smartChangeReplyDirection" role="menuitem" aria-haspopup="menu" aria-expanded="false">更换方向 <svg viewBox="0 0 24 24" aria-hidden="true">
<path d="m9 6 6 6-6 6"/></svg></button>
<div class="smart-direction-submenu" id="smartDirectionSubmenu" role="menu" aria-label="回复方向"></div></div>
<button type="button" role="menuitem" data-smart-adjust="缩写">缩写</button>
<button type="button" role="menuitem" data-smart-adjust="扩写">扩写</button>
<button type="button" role="menuitem" data-smart-adjust="更正式">更正式</button>
<button type="button" role="menuitem" data-smart-adjust="更专业">更专业</button>
<button type="button" role="menuitem" data-smart-adjust="简单易懂">简单易懂</button>
<button type="button" role="menuitem" data-smart-adjust="口语化">口语化</button>
<button type="button" role="menuitem" data-smart-adjust="友好">友好</button></div></div>
<button type="button" id="smartRegenerate">重新生成</button>
<button type="button" class="smart-feedback" id="smartLike" aria-label="点赞" aria-pressed="false" title="点赞">
<svg viewBox="0 0 24 24">
<path d="M7 10v10H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 19h10a2 2 0 0 0 2-1.7l1-6a2 2 0 0 0-2-2.3h-5l.6-3A3 3 0 0 0 11 3l-4 7"/></svg></button>
<button type="button" class="smart-feedback" id="smartDislike" aria-label="点踩" aria-pressed="false" title="点踩">
<svg viewBox="0 0 24 24">
<path d="M7 14V4H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2zM7 5h10a2 2 0 0 1 2 1.7l1 6a2 2 0 0 1-2 2.3h-5l.6 3A3 3 0 0 1 11 21l-4-7"/></svg></button></div>
<div class="smart-result-right">
<button type="button" id="smartInsertBelow" hidden>插入到下方</button>
<button type="button" class="smart-insert" id="smartInsert">插入正文</button>
<button type="button" id="smartTableAbove" hidden>插入上方</button></div></div></div></div>
<div class="smart-discard-backdrop" id="smartDiscardConfirm" hidden>
<div class="smart-discard-dialog" role="dialog" aria-modal="true" aria-labelledby="smartDiscardTitle">
<h3 id="smartDiscardTitle">放弃生成结果？</h3>
<p>关闭后，当前生成的内容将不再保留。</p>
<div class="smart-discard-actions">
<button type="button" id="smartDiscardCancel">取消</button>
<button type="button" class="smart-discard-primary" id="smartDiscardAccept">放弃并关闭</button></div></div></div>
<div class="contact-compose-overlay" id="contactCompose" hidden>
<div class="contact-compose-panel" role="dialog" aria-modal="true" aria-label="给联系人写邮件">
<div class="contact-compose-title">
<span>新建邮件</span>
<button id="closeContactCompose" type="button" aria-label="关闭">×</button></div>
<div class="contact-compose-field">
<label>收件人</label>
<span class="contact-compose-recipient" id="contactComposeRecipient"></span></div>
<div class="contact-compose-field">
<label for="contactComposeSubject">主题</label>
<input id="contactComposeSubject"></div>
<textarea id="contactComposeBody" aria-label="邮件正文"></textarea>
<div class="contact-compose-footer">
<button class="tui-component tui-button primary" data-variant="primary" data-mode="text" data-size="standard" id="sendContactMail" type="button">发送</button>
<span class="contact-compose-sender" id="contactComposeSender"></span></div></div></div>
<dialog id="signatureFallback" aria-label="设置">
<iframe title="签名设置"></iframe></dialog>
`
