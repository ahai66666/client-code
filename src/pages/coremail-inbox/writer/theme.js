// The frame inherits the shared stylesheet in compose.js. Only writer-specific layout and states live here.
export const theme = `
:root {
  --writer-line: calc(var(--space-1) / 2);
  --letter-ink: var(--color-text);
  --tag-icon: currentColor;
}
#draftDialog {
  background: var(--color-dialog-bg);
}
#composeFields .field {
  display: flex;
  align-items: center;
  min-height: var(--size-13);
  gap: var(--space-5);
  padding-inline: var(--padding-modal-content-x);
}
#composeFields .field-label {
  width: var(--size-13);
  flex: none;
  color: var(--color-text-muted);
  font-size: var(--type-subtitle-m-size);
  font-weight: var(--type-subtitle-m-weight);
  line-height: var(--line-height-24);
}
#composeFields .field:focus-within .field-label {
  color: var(--color-text);
}
#composeFields .field > [data-component="input"] {
  flex: 1;
  min-width: 0;
}
#composeFields .field input {
  caret-color: var(--color-primary);
}
#composeFields .recipient-editor {
  align-self: center;
  flex: 1;
  min-width: 0;
}
#composeFields .field:has(.recipient-editor) .field-label {
  align-self: flex-start;
  margin-top: var(--space-4);
}
#composeFields .field:has(.recipient-editor) :is(.open-book, .toggle-fields) {
  align-self: flex-start;
  margin-top: var(--space-2);
}
#composeFields .recipient-chips [data-kind] {
  cursor: pointer;
}
#modal .compose-group:first-child > .compose-action {
  flex: 0 0 auto;
  min-width: calc(var(--size-17) + var(--size-10));
}
#modal .compose-group .compose-action:is(.is-on, [aria-expanded="true"]) {
  background: var(--color-brand-10);
  color: var(--color-primary);
}
#modal .compose-group .compose-action svg[data-symbol] {
  stroke: none;
}
#modal .compose-group [data-slot="icon"] {
  flex: none;
}
#modal .compose-group [data-slot="trigger"] {
  flex: none;
}

.selection-color, .table-color {
  --selected-color: var(--color);
}
:root {
  font-family: var(--font-sans);
  color: var(--color-text);
  background: var(--color-surface-muted);
  font-size: var(--type-body-m-size);
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  height: 100vh;
  min-width: 920px;
  overflow: hidden;
}
button,
input,
textarea {
  font: inherit;
}
button {
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: var(--space-1) solid var(--color-focus-ring);
  outline-offset: var(--space-1);
}
svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}

.primary:hover {
  background: var(--color-primary);
}

.icon-btn:hover {
  background: var(--state-layer-hover);
  color: var(--color-text-brand);
}
.list-meta {
  padding: var(--space-1) calc(var(--space-5) + var(--space-2)) calc(var(--space-1) * 6.5);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  display: flex;
  justify-content: space-between;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: var(--size-8);
  transform: translate(-50%, var(--size-6));
  background: var(--color-text);
  color: var(--color-text-inverse);
  padding: calc(var(--space-3) + var(--space-1)) calc(var(--space-1) * 9);
  border-radius: var(--radius-2);
  opacity: 0;
  pointer-events: none;
  transition: 0.2s;
  z-index: 10;
  box-shadow: var(--shadow-3);
}
.toast.show {
  opacity: 1;
  transform: translate(-50%, 0);
}
.modal-wrap {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--color-neutral-dark-30);
  z-index: 5;
  align-items: center;
  justify-content: center;
}
.modal-wrap.open {
  display: flex;
}
.modal {
  width: min(690px, 85vw);
  height: min(580px, 85vh);
  background: var(--color-surface-raised);
  border-radius: var(--radius-4);
  box-shadow: var(--shadow-4);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-title {
  height: 60px;
  padding: 0 calc(var(--space-1) * 11);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: var(--writer-line) solid var(--color-border);
  font-size: var(--type-body-l-size);
  font-weight: var(--font-weight-500);
}

.modal textarea {
  flex: 1;
  resize: none;
  border: 0;
  outline: 0;
  padding: calc(var(--space-1) * 11);
  line-height: 1.8;
  color: var(--color-text);
}
.modal-footer {
  padding: calc(var(--space-1) * 7) calc(var(--space-1) * 11);
  border-top: var(--writer-line) solid var(--color-border);
  display: flex;
  gap: calc(var(--space-3) + var(--space-1));
  align-items: center;
}
.primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  padding: calc(var(--space-1) * 4.5) var(--space-6);
  border-radius: var(--radius-2);
}

.smart-preset-divider {
  height: var(--writer-line);
  background: var(--color-surface-muted);
  margin: calc(var(--space-1) * 2.5) var(--space-3);
}
.secondary {
  padding: calc(var(--space-1) * 4.5) calc(var(--space-1) * 7.5);
  color: var(--color-text-muted);
}

/* 写信窗口 */
.modal.maximized {
  width: 100vw;
  height: 100vh;
  max-width: none;
  max-height: none;
  border-radius: 0;
}

.compose-window-controls {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 1.5);
}
.compose-window-controls button {
  width: var(--size-9);
  height: var(--size-9);
  display: grid;
  place-items: center;
  border-radius: var(--radius-1);
  color: var(--color-text-muted);
}
.compose-window-controls button:hover {
  background: var(--state-layer-hover);
}
.compose-window-controls svg {
  width: 15px;
  height: 15px;
}
.compose-window-controls .close-window:hover {
  background: var(--color-danger);
  color: var(--color-text-inverse);
}

.fields-wrap[hidden],
.field-summary[hidden] {
  display: none;
}
.field-summary {
  height: 45px;
  min-height: 45px;
  display: flex;
  align-items: center;
  padding: 0 var(--padding-modal-content-x);
  border-bottom: var(--writer-line) solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  gap: var(--space-5);
}
.summary-text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.toggle-fields {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  flex: none;
}
.toggle-fields:hover {
  background: var(--state-layer-hover);
  color: var(--color-text-brand);
}
.toggle-fields svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.minimized-compose {
  display: none;
  position: fixed;
  right: var(--size-7);
  bottom: 0;
  z-index: 6;
  width: 260px;
  height: 46px;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-bottom: 0;
  border-radius: var(--radius-3) var(--radius-3) 0 0;
  box-shadow: var(--shadow-3);
  align-items: center;
  justify-content: space-between;
  padding: 0 calc(var(--space-3) + var(--space-1)) 0 calc(var(--space-1) * 7.5);
  font-weight: var(--font-weight-500);
  color: var(--color-text-muted);
}
.minimized-compose.show {
  display: flex;
}
.minimized-compose button {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-1);
  display: grid;
  place-items: center;
  color: var(--color-text-muted);
}
.minimized-compose button:hover {
  background: var(--state-layer-hover);
}
.minimized-compose svg {
  width: 15px;
  height: 15px;
}

.modal {
  width: min(1100px, 94vw);
  height: min(800px, 92vh);
  border-radius: var(--radius-3);
  min-height: 490px;
}

.modal-title {
  height: var(--size-13);
  min-height: var(--size-13);
  padding: 0 calc(var(--space-1) * 11);
  font-size: var(--type-body-m-size);
}

.compose-actions {
  min-height: 62px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-button-group);
  padding: 0 calc(var(--space-5) + var(--space-2));
  border-bottom: var(--writer-line) solid var(--color-border);
  flex-wrap: wrap;
}

.compose-group {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.action-sep {
  height: 21px;
  width: var(--writer-line);
  background: var(--color-surface-muted);
  margin: 0 calc(var(--space-1) * 2.5);
}

.editor-toolbar {
  min-height: var(--size-13);
  border-bottom: var(--writer-line) solid var(--color-border);
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: calc(var(--space-1) * 2.5) calc(var(--space-5) + var(--space-2));
  overflow-x: auto;
  white-space: nowrap;
}
.format-btn {
  min-width: var(--size-9);
  height: var(--size-9);
  border-radius: var(--radius-2);
  display: grid;
  place-items: center;
  color: var(--color-text-muted);
  padding: 0 var(--space-3);
  font-size: var(--type-body-m-size);
}
.format-btn svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.format-select {
  height: var(--size-9);
  border: 0;
  background: var(--color-surface-raised);
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  padding: 0 var(--space-2);
  cursor: pointer;
  outline: 0;
  font-size: var(--type-body-m-size);
}
.format-sep {
  width: var(--writer-line);
  height: 19px;
  background: var(--color-surface-muted);
  margin: 0 calc(var(--space-2) + var(--space-1));
  flex: none;
}

.editor-area {
  position: relative;
  flex: 1;
  min-height: 120px;
  overflow: auto;
  background: var(--color-surface-raised);
}
.editor {
  position: relative;
  min-height: 100%;
  padding: var(--space-5) calc(var(--space-6) + var(--space-2)) var(--padding-modal-content-x);
  outline: none;
  line-height: 1.85;
  color: var(--color-text);
  font-size: var(--type-body-m-size);
  white-space: pre-wrap;
}
.editor-prompt {
  position: absolute;
  top: var(--size-5);
  left: var(--size-8);
  right: var(--size-7);
  color: var(--color-text-subtle);
  line-height: 1.85;
  pointer-events: none;
  font-size: var(--type-body-m-size);
}
.editor-prompt button {
  padding: 0;
  color: var(--color-text-brand);
  font-weight: var(--font-weight-500);
  pointer-events: auto;
}
.editor-prompt button:hover {
  text-decoration: underline;
}
.editor-prompt.hidden {
  display: none;
}
.compose-status {
  height: 34px;
  min-height: 34px;
  border-top: var(--writer-line) solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.file-list {
  color: var(--color-text-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.file-list:empty {
  display: none;
}

/* 正文工具栏 */
.editor-toolbar {
  position: relative;
  overflow: visible;
  gap: 0;
  padding: calc(var(--space-1) * 2.5) var(--space-5);
  min-height: var(--size-13);
  flex: none;
}
.toolbar-items {
  display: flex;
  align-items: center;
  min-width: 0;
  overflow: hidden;
  flex: 1;
  gap: var(--writer-line);
}
.toolbar-items > * {
  flex: none;
}
.format-btn {
  width: var(--size-9);
  min-width: var(--size-9);
  padding: 0;
  position: relative;
}
.format-btn:hover,
.format-select:hover {
  background: var(--state-layer-hover);
}
.format-select {
  max-width: 88px;
  padding: 0 calc(var(--space-1) * 1.5);
}
.toolbar-more-wrap {
  position: relative;
  flex: none;
}
.format-overflow {
  position: absolute;
  right: 0;
  top: calc(var(--space-1) * 19);
  z-index: 12;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--space-2);
  width: max-content;
  max-width: calc(100vw - var(--size-11));
  padding: calc(var(--space-1) * 4.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
}
.format-overflow[hidden] {
  display: none;
}
.format-overflow:empty:after {
  content: "当前没有更多工具";
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
  padding: var(--space-3);
}
.toolbar-menu {
  height: var(--size-9);
  max-width: 85px;
}
.toolbar-color {
  width: var(--size-9);
  height: var(--size-9);
  display: grid;
  place-items: center;
  position: relative;
  cursor: pointer;
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-500);
}
.toolbar-color:hover {
  background: var(--state-layer-hover);
}
.toolbar-color input {
  position: absolute;
  width: 22px;
  height: 5px;
  bottom: calc(var(--space-1) * 1.5);
  padding: 0;
  border: 0;
  opacity: 0.9;
  cursor: pointer;
}
.toolbar-color span {
  pointer-events: none;
}
.find-panel {
  position: absolute;
  right: var(--size-6);
  top: var(--size-3);
  width: 320px;
  max-width: calc(100% - var(--size-11));
  z-index: 11;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  box-shadow: var(--shadow-2);
  border-radius: var(--radius-3);
  padding: calc(var(--space-1) * 7);
}
.find-panel[hidden] {
  display: none;
}
.find-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: calc(var(--space-3) + var(--space-1));
  font-weight: var(--font-weight-500);
}
.find-heading button {
  font-size: var(--type-subtitle-l-size);
  color: var(--color-text-subtle);
}
.find-panel input {
  display: block;
  width: 100%;
  height: 34px;
  margin: calc(var(--space-1) * 3.5) 0;
  padding: 0 calc(var(--space-1) * 4.5);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-1);
  outline: 0;
}
.find-buttons {
  display: flex;
  gap: var(--gap-button-group);
  justify-content: flex-end;
  margin-top: calc(var(--space-3) + var(--space-1));
}
.find-buttons button {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-1);
  background: var(--color-surface);
  color: var(--color-text-muted);
}
.find-buttons button:last-child {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.editor table {
  border-collapse: collapse;
  white-space: normal;
}
.editor td {
  border: var(--writer-line) solid var(--color-divider);
  min-width: 70px;
  height: 30px;
  padding: var(--space-2);
}
.editor hr {
  border: 0;
  border-top: var(--writer-line) solid var(--color-divider);
}
.format-btn.active {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}

/* 正文快捷命令与引用 */
.toast {
  z-index: 60;
}

.quick-menu {
  position: fixed;
  z-index: 40;
  width: 300px;
  max-width: calc(100vw - var(--size-6));
  max-height: min(350px, 55vh);
  overflow: auto;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  padding: calc(var(--space-2) + var(--space-1));
  color: var(--color-text);
  white-space: normal;
  font-size: var(--type-body-m-size);
}
.quick-menu[hidden],
.quick-overlay[hidden] {
  display: none;
}
.quick-group {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
  padding: calc(var(--space-1) * 4.5) calc(var(--space-3) + var(--space-1)) calc(var(--space-1) * 2.5);
}
.quick-item {
  width: 100%;
  min-height: 37px;
  padding: calc(var(--space-2) + var(--space-1)) calc(var(--space-1) * 4.5);
  display: flex;
  align-items: center;
  gap: calc(var(--space-3) + var(--space-1));
  text-align: left;
  border-radius: var(--radius-2);
}
.quick-item:hover,
.quick-item.active {
  background: var(--color-brand-10);
}
.quick-icon {
  width: 27px;
  height: 27px;
  display: grid;
  place-items: center;
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  background: var(--color-surface-raised);
  flex: none;
  font-size: var(--type-body-m-size);
}
.quick-main {
  min-width: 0;
  flex: 1;
}
.quick-name {
  display: block;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.quick-sub {
  display: block;
  color: var(--color-text-subtle);
  font-size: var(--type-caption-m-size);
  margin-top: var(--space-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.quick-shortcut {
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
}
.quick-empty {
  padding: var(--space-5) calc(var(--space-3) + var(--space-1));
  color: var(--color-text-subtle);
  text-align: center;
}
.quick-overlay {
  position: fixed;
  inset: 0;
  z-index: 45;
  background: var(--color-neutral-dark-30);
  display: flex;
  align-items: center;
  justify-content: center;
}
.quick-dialog {
  width: 430px;
  max-width: calc(100vw - var(--size-9));
  max-height: 80vh;
  overflow: auto;
  background: var(--color-surface-raised);
  border-radius: var(--radius-4);
  box-shadow: var(--shadow-4);
  padding: calc(var(--space-5) + var(--space-2)) calc(var(--space-1) * 11);
  color: var(--color-text);
}
.quick-dialog h3 {
  margin: 0 0 var(--space-5);
  font-size: var(--type-body-l-size);
}
.quick-dialog p {
  font-size: var(--type-body-m-size);
  line-height: 1.7;
  color: var(--color-text-muted);
}
.quick-dialog input,
.quick-dialog textarea {
  width: 100%;
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-2);
  padding: calc(var(--space-1) * 4.5) calc(var(--space-3) + var(--space-1));
  outline: none;
  color: var(--color-text);
  background: var(--color-surface-raised);
  margin: calc(var(--space-1) * 2.5) 0 calc(var(--space-3) + var(--space-1));
}
.quick-dialog textarea {
  resize: vertical;
  min-height: 90px;
}
.quick-dialog input:focus,
.quick-dialog textarea:focus {
  border-color: var(--color-brand-50);
}
.quick-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--gap-button-group);
  margin-top: calc(var(--space-1) * 7);
}
.quick-dialog-actions button,
.quick-choice {
  border-radius: var(--radius-2);
  padding: var(--space-3) calc(var(--space-1) * 6.5);
  background: var(--color-surface);
  color: var(--color-text-muted);
}
.quick-dialog-actions .quick-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.quick-choice {
  display: block;
  width: 100%;
  text-align: left;
  margin-top: calc(var(--space-1) * 3.5);
  background: var(--color-surface);
}
.quick-choice:hover {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}
.quick-result {
  background: var(--color-surface);
  border-radius: var(--radius-2);
  padding: var(--space-4);
  white-space: pre-wrap;
  font-size: var(--type-body-m-size);
  line-height: 1.7;
}
.reference-chip {
  display: inline-block;
  background: var(--color-brand-10);
  color: var(--color-text-brand);
  border-radius: var(--radius-1);
  padding: 0 var(--space-2);
  cursor: pointer;
  white-space: normal;
}
.editor .demo-file {
  display: inline-block;
  background: var(--color-surface);
  color: var(--color-text-muted);
  border-radius: var(--radius-1);
  padding: var(--space-1) calc(var(--space-1) * 3.5);
}
.quick-date {
  color: var(--color-text-brand);
}

/* 快捷菜单布局 */
.quick-menu {
  width: 320px;
  max-height: min(490px, 70vh);
  padding: calc(var(--space-2) + var(--space-1));
}
.quick-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: calc(var(--space-1) * 1.5);
  padding: 0 var(--space-1) calc(var(--space-1) * 2.5);
}
.quick-grid .quick-item {
  min-width: 0;
  min-height: 34px;
  gap: calc(var(--space-1) * 2.5);
  padding: var(--space-2) calc(var(--space-1) * 2.5);
}
.quick-grid .quick-icon {
  width: 23px;
  height: 23px;
  font-size: var(--type-caption-m-size);
}
.quick-grid .quick-name {
  font-size: var(--type-body-s-size);
}
.quick-grid .quick-shortcut {
  display: none;
}
.quick-tabs {
  position: sticky;
  top: calc(-1 * var(--size-2));
  z-index: 1;
  display: flex;
  gap: var(--space-2);
  background: var(--color-surface-raised);
  padding: calc(var(--space-1) * 2.5) var(--space-2) calc(var(--space-1) * 3.5);
  border-bottom: var(--writer-line) solid var(--color-border);
}
.quick-tab {
  flex: 1;
  min-width: 0;
  height: 29px;
  border-radius: var(--radius-1);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
}
.quick-tab:hover {
  background: var(--state-layer-hover);
}
.quick-tab.active {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
  font-weight: var(--font-weight-500);
}
.quick-menu .quick-group {
  padding-top: var(--space-3);
}
.quick-menu .quick-item:not(.quick-grid .quick-item) {
  min-height: 33px;
  padding-top: var(--space-2);
  padding-bottom: var(--space-2);
}

/* 写信区域和图标 */
.format-btn svg,
.quick-icon svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  display: block;
}
.quick-grid .quick-icon svg {
  width: 17px;
  height: 17px;
}
.quick-grid .quick-icon {
  font-weight: var(--font-weight-500);
}
.quick-icon svg {
  stroke-width: 1.7;
}

/* 收件人联想与引用菜单 */
.recipient-suggestions {
  position: fixed;
  z-index: 42;
  width: 320px;
  max-width: calc(100vw - var(--size-7));
  max-height: 260px;
  overflow: auto;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.recipient-suggestions[hidden] {
  display: none;
}
.recipient-option {
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  gap: calc(var(--space-3) + var(--space-1));
  padding: var(--space-3);
  border-radius: var(--radius-2);
}
.recipient-option:hover,
.recipient-option.active {
  background: var(--color-brand-10);
}
.recipient-avatar {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-brand-10);
  color: var(--color-text-brand);
  flex: none;
}
.recipient-detail {
  min-width: 0;
}
.recipient-name {
  font-weight: var(--font-weight-500);
  color: var(--color-text);
}
.recipient-email {
  display: block;
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  margin-top: var(--space-1);
  overflow: hidden;
  text-overflow: ellipsis;
}
.recipient-empty {
  padding: var(--space-4);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.quick-menu.mention-menu {
  height: min(480px, calc(100vh - var(--size-5)));
  max-height: min(480px, calc(100vh - var(--size-5)));
  overflow-y: auto;
}
.quick-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: var(--space-3);
}
.quick-more {
  color: var(--color-text-brand);
  font-size: var(--type-body-s-size);
  padding: calc(var(--space-2) + var(--space-1));
}
.quick-more:hover {
  text-decoration: underline;
}
.quick-grid {
  grid-template-columns: repeat(9, minmax(0, 1fr));
  gap: var(--space-1);
}
.quick-grid .quick-item {
  justify-content: center;
  padding: calc(var(--space-1) * 1.5) var(--writer-line);
  min-height: var(--size-9);
}
.quick-grid .quick-icon {
  border: 0;
  background: transparent;
  font-size: var(--type-body-m-size);
}
.quick-grid .quick-main,
.quick-grid .quick-shortcut {
  display: none;
}
.quick-grid .quick-item:hover .quick-icon,
.quick-grid .quick-item.active .quick-icon {
  color: var(--color-text-brand);
}

/* 收件人标签 */
.recipient-editor {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.recipient-editor::-webkit-scrollbar {
  display: none;
}
.recipient-editor input {
  flex: 1;
  min-width: 55px;
}
.recipient-chips {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
  flex: none;
}
.recipient-chips:empty {
  display: none;
}

.quick-tabs .quick-tab {
  white-space: nowrap;
}
.quick-tabs .quick-tab:nth-child(2) {
  flex: 1.55;
}

/* 颜色、签名与格式工具 */
.toolbar-color svg {
  width: 17px;
  height: 17px;
  margin-top: calc(-1 * calc(var(--space-1) * 1.5));
}
.toolbar-color .color-swatch {
  position: absolute;
  bottom: var(--size-1);
  left: var(--size-2);
  width: var(--size-6);
  height: 3px;
  border-radius: var(--radius-1);
  background: var(--selected-color);
  border: var(--writer-line) solid var(--color-neutral-dark-15);
  pointer-events: none;
}
.toolbar-color input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.signature-wrap {
  position: relative;
}
.signature-menu {
  position: absolute;
  top: var(--size-11);
  right: 0;
  width: 168px;
  padding: calc(var(--space-1) * 2.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  z-index: 25;
}
.signature-menu[hidden] {
  display: none;
}
.signature-menu button {
  width: 100%;
  height: 34px;
  padding: 0 calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-1);
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.signature-menu button:hover {
  background: var(--state-layer-hover);
}
.signature-menu button span {
  visibility: hidden;
  color: var(--color-text-brand);
}
.signature-menu button[aria-checked="true"] span {
  visibility: visible;
}
.signature-divider {
  height: var(--writer-line);
  margin: calc(var(--space-1) * 2.5) calc(var(--space-1) * 1.5);
  background: var(--color-surface-muted);
}
.format-btn.active {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}
.editor.format-brush-mode {
  cursor: crosshair;
}
.editor.format-eraser-mode {
  cursor: crosshair;
}

.compose-attachments {
  padding: var(--space-3) var(--space-6);
  border-bottom: var(--writer-line) solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.compose-attachments:empty {
  display: none;
}

/* 邮件模板二级菜单 */
.template-submenu,
.template-preview {
  position: fixed;
  z-index: 43;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.template-submenu[hidden],
.template-preview[hidden] {
  display: none;
}
.template-submenu {
  width: 218px;
  max-height: min(470px, calc(100vh - var(--size-5)));
  overflow-y: auto;
  padding: calc(var(--space-2) + var(--space-1));
}
.template-group {
  padding: var(--space-3) calc(var(--space-1) * 4.5) calc(var(--space-1) * 2.5);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.template-option {
  width: 100%;
  min-height: 43px;
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 4.5);
  text-align: left;
  border-radius: var(--radius-2);
  padding: calc(var(--space-1) * 2.5) calc(var(--space-1) * 3.5);
}
.template-option:hover,
.template-option.active {
  background: var(--color-brand-10);
}
.template-option-icon {
  width: var(--size-8);
  height: var(--size-8);
  border-radius: var(--radius-2);
  background: var(--color-surface);
  color: var(--color-text-brand);
  display: grid;
  place-items: center;
  flex: none;
}
.template-option-text {
  min-width: 0;
  flex: 1;
  font-size: var(--type-body-m-size);
  color: var(--color-text);
}
.template-option-text > span,
.template-option-text small {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.template-option-text small {
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
  margin-top: var(--space-1);
}
.template-chevron {
  color: var(--color-text-subtle);
  font-size: var(--type-subtitle-l-size);
}
.template-preview {
  width: 260px;
  max-width: calc(100vw - var(--size-5));
  overflow: hidden;
  pointer-events: auto;
}
.template-preview-head {
  height: 42px;
  padding: 0 calc(var(--space-1) * 6.5);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: var(--writer-line) solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
}
.template-preview-head span {
  color: var(--color-text-muted);
  font-weight: var(--font-weight-500);
}
.template-preview-body {
  height: 280px;
  overflow: hidden;
  padding: calc(var(--space-1) * 6.5) calc(var(--space-1) * 7.5);
  color: var(--color-text-muted);
  font-size: var(--type-caption-m-size);
  line-height: 1.55;
  white-space: normal;
}
.template-preview-body h2 {
  font-size: var(--type-body-m-size);
  margin: calc(var(--space-1) * 1.5) 0 var(--space-3);
  color: var(--color-text);
}
.template-preview-body h3 {
  font-size: var(--type-caption-m-size);
  margin: calc(var(--space-1) * 4.5) 0 calc(var(--space-1) * 2.5);
  color: var(--color-text-muted);
}
.template-preview-body p {
  font-size: var(--type-caption-m-size);
  margin: calc(var(--space-1) * 2.5) 0;
}
.template-preview-body table {
  font-size: var(--type-caption-m-size) !important;
  table-layout: fixed;
}
.template-preview-body td,
.template-preview-body th {
  font-size: var(--type-caption-m-size);
  padding: calc(var(--space-1) * 1.5) !important;
  min-width: 0;
  word-break: break-all;
}
.template-preview-body img {
  max-height: 58px;
  object-fit: cover;
}
.template-trigger-arrow {
  font-size: var(--type-body-l-size);
  color: var(--color-text-subtle);
  margin-left: var(--space-2);
}

.reading-reference-card {
  position: fixed;
  z-index: 35;
  width: 264px;
  padding: calc(var(--space-1) * 6.5) calc(var(--space-1) * 7.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
  white-space: normal;
}
.reading-reference-card[hidden] {
  display: none;
}
.reading-card-title {
  color: var(--color-text);
  font-weight: var(--font-weight-500);
  font-size: var(--type-body-m-size);
}
.reading-card-meta {
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  line-height: 1.7;
  margin-top: calc(var(--space-1) * 2.5);
}
.reading-card-body {
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
  line-height: 1.6;
  margin-top: var(--space-3);
}
.reading-card-hint {
  color: var(--color-text-subtle);
  font-size: var(--type-caption-m-size);
  margin-top: calc(var(--space-3) + var(--space-1));
}
.body-text .reference-chip {
  line-height: 1.8;
}

/* 账号与独立邮件窗口 */
.account-switcher {
  padding: 0 calc(var(--space-3) + var(--space-1)) calc(var(--space-1) * 4.5);
}
.account-choice {
  width: 100%;
  height: 37px;
  display: flex;
  align-items: center;
  text-align: left;
  gap: var(--space-3);
  padding: 0 calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
}
.account-choice:hover {
  background: var(--state-layer-hover);
}
.account-choice.active {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}
.account-choice .avatar-sm {
  width: 25px;
  height: 25px;
}
.account-choice .avatar-zhang {
  background: var(--color-brand-10);
  color: var(--color-multi-05);
}
.account-choice > span:nth-child(2) {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.account-check {
  margin-left: auto;
  visibility: hidden;
  color: var(--color-text-brand);
}
.account-choice.active .account-check {
  visibility: visible;
}
.compose-heading {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.compose-heading #composeSender {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
  font-weight: var(--font-weight-400);
}
.reference-window-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--color-neutral-dark-30);
  z-index: 44;
  align-items: center;
  justify-content: center;
}
.reference-window-backdrop.open {
  display: flex;
}
.reference-window {
  width: min(850px, 90vw);
  height: min(700px, 86vh);
  display: flex;
  flex-direction: column;
  background: var(--color-surface-raised);
  border-radius: var(--radius-3);
  overflow: hidden;
  box-shadow: var(--shadow-3);
}
.reference-window.maximized {
  width: 100vw;
  height: 100vh;
  border-radius: 0;
}
.reference-window-head {
  height: var(--size-13);
  min-height: var(--size-13);
  padding: 0 calc(var(--space-1) * 9) 0 var(--space-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: var(--writer-line) solid var(--color-border);
  font-weight: var(--font-weight-500);
}
.reference-window-body {
  overflow: auto;
  flex: 1;
  padding: calc(var(--space-1) * 17.5) calc(var(--space-1) * 22);
}
.reference-window-body h2 {
  font-size: var(--type-title-s-size);
  color: var(--color-text);
  margin: 0 0 calc(var(--space-1) * 11);
}
.reference-window-meta {
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  line-height: 1.9;
  border-bottom: var(--writer-line) solid var(--color-border);
  padding-bottom: calc(var(--space-5) + var(--space-2));
}
.reference-window-text {
  white-space: pre-wrap;
  line-height: 2;
  color: var(--color-text);
  padding-top: calc(var(--space-5) + var(--space-2));
}
.reference-minimized {
  display: none;
  position: fixed;
  right: var(--size-7);
  bottom: 0;
  width: 250px;
  height: 46px;
  z-index: 45;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3) var(--radius-3) 0 0;
  box-shadow: var(--shadow-3);
  padding: 0 calc(var(--space-1) * 7);
  align-items: center;
  justify-content: space-between;
  color: var(--color-text-muted);
}
.reference-minimized.show {
  display: flex;
}
.reference-minimized span {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.reference-minimized button {
  color: var(--color-text-brand);
  padding: calc(var(--space-2) + var(--space-1));
}

.editor [data-quick-inline="h1"] {
  font-size: 2em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="h2"] {
  font-size: 1.5em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="h3"] {
  font-size: 1.17em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="h4"] {
  font-size: 1em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="h5"] {
  font-size: 0.83em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="h6"] {
  font-size: 0.75em;
  font-weight: var(--font-weight-700);
}
.editor [data-quick-inline="p"] {
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-400);
}
.quick-list-marker {
  padding-right: calc(var(--space-1) * 2.5);
  user-select: none;
}
.template-preview {
  cursor: pointer;
}
.template-preview-head:after {
  content: "点击应用";
  font-size: var(--type-caption-m-size);
  color: var(--color-text-brand);
  margin-left: calc(var(--space-1) * 3.5);
}

/* 正文生成主题 */
.subject-ai {
  height: 30px;
  display: inline-flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
  padding: 0 var(--space-3);
  border-radius: var(--radius-2);
  color: var(--color-text-brand);
  font-size: var(--type-body-s-size);
  white-space: nowrap;
  flex: none;
}
.subject-ai svg {
  width: 15px;
  height: 15px;
}
.subject-ai:not(:disabled):hover {
  background: var(--color-brand-10);
}
.subject-ai:disabled {
  color: var(--color-text-subtle);
  cursor: not-allowed;
}

.subject-ai-wrap[hidden] {
  display: none;
}
.subject-ai-wrap {
  display: inline-flex;
  align-items: center;
  position: relative;
  flex: none;
}
.subject-tooltip {
  position: absolute;
  right: 0;
  bottom: calc(100% + var(--size-3));
  z-index: 30;
  padding: calc(var(--space-1) * 3.5) calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-2);
  background: var(--color-text);
  color: var(--color-text-inverse);
  font-size: var(--type-body-s-size);
  line-height: 1.3;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  box-shadow: var(--shadow-1);
}
.subject-ai-wrap:hover .subject-tooltip,
.subject-ai-wrap:focus-within .subject-tooltip {
  opacity: 1;
  visibility: visible;
}

/* 联系人操作 */
.contact-actions {
  display: flex;
  gap: calc(var(--space-2) + var(--space-1));
  margin-top: calc(var(--space-1) * 7);
  padding-top: var(--space-4);
  border-top: var(--writer-line) solid var(--color-border);
}
.contact-actions button {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: calc(var(--space-1) * 2.5);
  height: var(--size-9);
  padding: 0 calc(var(--space-1) * 2.5);
  border-radius: var(--radius-2);
  background: var(--color-surface);
  color: var(--color-text-brand);
  font-size: var(--type-body-s-size);
  white-space: nowrap;
}
.contact-actions button:hover {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}
.contact-actions svg {
  width: 15px;
  height: 15px;
}
.contact-compose-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-neutral-dark-30);
}
.contact-compose-overlay[hidden] {
  display: none;
}
.contact-compose-panel {
  width: min(600px, 90vw);
  height: min(480px, 82vh);
  background: var(--color-surface-raised);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.contact-compose-title {
  height: var(--size-13);
  min-height: var(--size-13);
  padding: 0 calc(var(--space-1) * 9) 0 calc(var(--space-1) * 11);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: var(--writer-line) solid var(--color-border);
  font-weight: var(--font-weight-500);
}
.contact-compose-title button {
  font-size: var(--type-title-s-size);
  color: var(--color-text-subtle);
}
.contact-compose-field {
  min-height: 43px;
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 0 calc(var(--space-1) * 11);
  border-bottom: var(--writer-line) solid var(--color-border);
}
.contact-compose-field label {
  width: var(--size-12);
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  flex: none;
}
.contact-compose-field input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
}
.contact-compose-recipient {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-1);
  font-size: var(--type-body-m-size);
}
.contact-compose-panel textarea {
  flex: 1;
  min-height: 0;
  padding: calc(var(--space-1) * 9) calc(var(--space-1) * 11);
  border: 0;
  resize: none;
  outline: 0;
  line-height: 1.8;
}
.contact-compose-footer {
  padding: calc(var(--space-3) + var(--space-1)) calc(var(--space-1) * 11);
  border-top: var(--writer-line) solid var(--color-border);
  display: flex;
  align-items: center;
  gap: calc(var(--space-3) + var(--space-1));
}
.contact-compose-sender {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
}

/* 账号切换与智能写信 */
.compose-sender-wrap {
  position: relative;
  min-width: 0;
}
.compose-sender-button {
  height: 30px;
  max-width: 250px;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0 calc(var(--space-2) + var(--space-1));
  border-radius: var(--radius-2);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  font-weight: var(--font-weight-400);
}
.compose-sender-button:hover,
.compose-sender-button[aria-expanded="true"] {
  background: var(--state-layer-hover);
}
.compose-heading #composeSender {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.compose-sender-button svg {
  width: 14px;
  height: 14px;
  flex: none;
}
.compose-sender-menu {
  position: absolute;
  left: 0;
  top: calc(var(--space-1) * 17);
  z-index: 32;
  width: 215px;
  background: var(--color-surface-raised);
  padding: calc(var(--space-1) * 2.5);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.compose-sender-menu[hidden] {
  display: none;
}
.compose-sender-menu button {
  width: 100%;
  height: 34px;
  padding: 0 var(--space-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: var(--radius-1);
  font-size: var(--type-body-s-size);
  color: var(--color-text-muted);
  text-align: left;
}
.compose-sender-menu button:hover {
  background: var(--state-layer-hover);
}
.compose-sender-menu button span {
  visibility: hidden;
  color: var(--color-text-brand);
}
.compose-sender-menu button[aria-checked="true"] span {
  visibility: visible;
}
.editor-prompt #aiWrite {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--space-1) * 1.5);
  padding: var(--space-1) calc(var(--space-1) * 2.5);
  border-radius: var(--radius-1);
  line-height: 1.5;
  vertical-align: baseline;
}
.editor-prompt #aiWrite svg {
  width: 14px;
  height: 14px;
}
.editor-prompt #aiWrite:hover {
  background: var(--state-layer-hover);
  text-decoration: none;
}
.editor-prompt.smart-open {
  visibility: hidden;
}
.smart-write-panel {
  position: fixed;
  z-index: 41;
  max-width: calc(100vw - var(--size-5));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.smart-write-panel[hidden],
.smart-preset-menu[hidden],
.smart-result-panel[hidden] {
  display: none;
}
.smart-write-row {
  display: flex;
  align-items: flex-start;
  gap: calc(var(--space-3) + var(--space-1));
  min-height: 52px;
  padding: calc(var(--space-1) * 5.5) var(--space-4);
}
.smart-write-symbol {
  width: var(--size-6);
  height: var(--size-6);
  margin-top: calc(var(--space-1) * 2.5);
  flex: none;
}
.smart-write-input {
  flex: 1;
  min-width: 0;
  min-height: var(--size-7);
  max-height: 144px;
  padding: var(--space-1) 0;
  border: 0;
  resize: none;
  outline: 0;
  line-height: var(--line-height-20);
  color: var(--color-text);
  background: transparent;
  font-size: var(--type-body-m-size);
  overflow: auto;
}
.smart-write-input::placeholder {
  color: var(--color-text-subtle);
}
.smart-write-send {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-2);
  display: grid;
  place-items: center;
  color: var(--color-text-brand);
  flex: none;
}
.smart-write-send:not(:disabled):hover {
  background: var(--color-brand-10);
}
.smart-write-send:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: not-allowed;
}
.smart-write-send svg {
  width: 18px;
  height: 18px;
}
.smart-preset-menu {
  position: absolute;
  top: calc(100% + calc(var(--space-1) * 2.5));
  left: 0;
  width: min(330px, 100%);
  max-height: 280px;
  overflow: auto;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.smart-preset-heading {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 4.5) calc(var(--space-1) * 2.5);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.smart-preset {
  width: 100%;
  min-height: 43px;
  padding: calc(var(--space-1) * 2.5) var(--space-3);
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 4.5);
  border-radius: var(--radius-2);
  text-align: left;
}
.smart-preset:hover,
.smart-preset.active {
  background: var(--state-layer-hover);
}
.smart-preset-icon {
  width: 26px;
  height: 26px;
  border-radius: var(--radius-2);
  display: grid;
  place-items: center;
  background: var(--color-surface);
  color: var(--color-text-subtle);
  flex: none;
}
.smart-preset-text {
  font-size: var(--type-body-m-size);
  color: var(--color-text-muted);
}
.smart-preset-text span,
.smart-preset-text small {
  display: block;
}
.smart-preset-text small {
  color: var(--color-text-subtle);
  font-size: var(--type-caption-m-size);
  margin-top: var(--space-1);
}
.smart-result-panel {
  border-top: var(--writer-line) solid var(--color-border);
  padding: var(--space-4) calc(var(--space-1) * 7);
}
.smart-result-title {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
  margin-bottom: calc(var(--space-1) * 3.5);
}
.smart-result {
  max-height: 230px;
  overflow: auto;
  white-space: pre-wrap;
  font-size: var(--type-body-m-size);
  line-height: 1.7;
  color: var(--color-text-muted);
}
.smart-result-actions {
  display: flex;
  justify-content: flex-end;
  gap: calc(var(--space-1) * 3.5);
  margin-top: var(--space-4);
}
.smart-result-actions button {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 5.5);
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  background: var(--color-surface);
  font-size: var(--type-body-s-size);
}
.smart-result-actions button:hover {
  background: var(--state-layer-hover);
}
.smart-result-actions .smart-insert {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.smart-result-actions .smart-insert:hover {
  background: var(--color-primary);
}

/* 智能写信交互状态 */
.editor-prompt {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.editor-prompt-copy {
  min-width: 0;
}
#editorPrompt #aiWrite[hidden] {
  display: none !important;
}
.editor-prompt #aiWrite {
  vertical-align: middle;
  opacity: calc(1 - var(--opacity-40));
  transition: opacity 0.15s ease;
}
#bodyInput:focus + #editorPrompt #aiWrite,
#editorPrompt #aiWrite:focus-visible {
  opacity: 1;
}
.smart-write-panel {
  border: var(--writer-line) solid var(--color-border);
}
.smart-write-panel.is-generating {
  border: 1.5px solid transparent;
  background:
    linear-gradient(var(--color-surface-raised), var(--color-surface-raised)) padding-box,
    linear-gradient(
        110deg,
        var(--color-primary),
        var(--color-multi-01),
        var(--color-multi-05),
        var(--color-primary)
      )
      border-box;
  background-size:
    100% 100%,
    300% 300%;
  animation: smartFlow 2.4s linear infinite;
}
@keyframes smartFlow {
  0% {
    background-position:
      0 0,
      0% 50%;
  }
  100% {
    background-position:
      0 0,
      200% 50%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .smart-write-panel.is-generating {
    animation: none;
  }
}
.smart-write-row {
  align-items: center;
}
.smart-write-symbol {
  margin-top: 0;
}
.smart-write-input:focus,
.smart-write-input:focus-visible {
  outline: none !important;
  box-shadow: none !important;
  border: 0 !important;
}
.smart-write-close {
  width: 26px;
  height: 30px;
  display: grid;
  place-items: center;
  color: var(--color-text-subtle);
  border-radius: var(--radius-2);
  flex: none;
}
.smart-write-close:hover {
  background: var(--state-layer-hover);
  color: var(--color-text-muted);
}
.smart-write-close svg {
  width: 14px;
  height: 14px;
}
.smart-result-panel {
  position: absolute;
  top: calc(100% + calc(var(--space-1) * 2.5));
  left: 0;
  width: 100%;
  max-height: min(340px, calc(100vh - 100px));
  overflow: visible;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  padding: var(--space-4) calc(var(--space-1) * 7);
}
.smart-result-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.smart-result {
  max-height: min(220px, calc(100vh - 190px));
  overflow: auto;
}
.smart-result-actions {
  justify-content: space-between;
  align-items: center;
}
.smart-result-right {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
}
.smart-result-actions button:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: not-allowed;
}
.smart-result-actions .smart-feedback {
  width: 29px;
  height: 29px;
  padding: 0;
  display: grid;
  place-items: center;
  background: transparent;
  color: var(--color-text-subtle);
}
.smart-feedback svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.smart-result-actions .smart-feedback[aria-pressed="true"] {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}
.smart-adjust-wrap {
  position: relative;
}
.smart-result-actions .smart-adjust-button {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 1.5);
}
.smart-adjust-button svg {
  width: 13px;
  height: 13px;
}
.smart-adjust-menu {
  position: absolute;
  bottom: calc(100% + calc(var(--space-1) * 2.5));
  left: 0;
  width: 132px;
  padding: calc(var(--space-1) * 2.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  z-index: 2;
}
.smart-adjust-menu[hidden] {
  display: none;
}
.smart-result-actions .smart-adjust-menu button {
  display: block;
  width: 100%;
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 4.5);
  text-align: left;
  background: var(--color-surface-raised);
}
.smart-result-actions .smart-adjust-menu button:hover {
  background: var(--state-layer-hover);
}

/* 智能写信：思考、动态描边与弃用确认 */
@property --smart-border-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.smart-write-panel.is-generating {
  --smart-border-angle: 0deg;
  border: 1.5px solid transparent;
  background:
    linear-gradient(var(--color-surface-raised), var(--color-surface-raised)) padding-box,
    conic-gradient(
        from var(--smart-border-angle),
        var(--color-primary),
        var(--color-multi-01),
        var(--color-multi-05),
        var(--color-brand-50),
        var(--color-primary)
      )
      border-box;
  animation: smartBorderTurn 2s linear infinite;
}
@keyframes smartBorderTurn {
  to {
    --smart-border-angle: 360deg;
  }
}
.smart-input-wrap {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
}
.smart-input-wrap .smart-write-input {
  width: 100%;
  flex: none;
}
.smart-generating-text {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: var(--type-body-m-size);
  line-height: var(--line-height-20);
  pointer-events: none;
  color: var(--color-text-subtle);
  background: linear-gradient(
    100deg,
    var(--color-neutral-dark-30) 15%,
    var(--color-primary) 36%,
    var(--color-brand-10) 50%,
    var(--color-primary) 64%,
    var(--color-neutral-dark-30) 85%
  );
  background-size: 220% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: smartShimmer 1.5s linear infinite;
}
.smart-generating-text[hidden] {
  display: none;
}
.smart-write-panel.is-generating .smart-write-input {
  opacity: 0;
  caret-color: transparent;
}
@keyframes smartShimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -20% 0;
  }
}
.smart-result-title-right {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.smart-result-close {
  width: 25px;
  height: 25px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-1);
  color: var(--color-text-subtle);
}
.smart-result-close:hover {
  background: var(--state-layer-hover);
  color: var(--color-text-muted);
}
.smart-result-close svg {
  width: 14px;
  height: 14px;
}
.smart-thought {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  min-height: var(--size-8);
}
.smart-thought[hidden] {
  display: none;
}
.smart-thought-dot {
  width: 7px;
  height: 7px;
  background: var(--color-primary);
  border-radius: 50%;
  animation: smartPulse 1.1s ease-in-out infinite;
}
@keyframes smartPulse {
  50% {
    opacity: 0.3;
    transform: scale(0.8);
  }
}
.smart-discard-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: var(--color-neutral-dark-30);
  display: flex;
  align-items: center;
  justify-content: center;
}
.smart-discard-backdrop[hidden] {
  display: none;
}
.smart-discard-dialog {
  width: 360px;
  max-width: calc(100vw - var(--size-9));
  padding: calc(var(--space-1) * 11);
  background: var(--color-surface-raised);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-4);
}
.smart-discard-dialog h3 {
  margin: 0;
  font-size: var(--type-body-l-size);
  color: var(--color-text);
}
.smart-discard-dialog p {
  margin: var(--space-4) 0 calc(var(--space-5) + var(--space-2));
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  line-height: 1.6;
}
.smart-discard-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--gap-button-group);
}
.smart-discard-actions button {
  padding: var(--space-3) calc(var(--space-1) * 6.5);
  border-radius: var(--radius-2);
  background: var(--color-surface);
  color: var(--color-text-muted);
}
.smart-discard-actions button:hover {
  background: var(--state-layer-hover);
}
.smart-discard-actions .smart-discard-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.smart-discard-actions .smart-discard-primary:hover {
  background: var(--color-primary);
}
@media (prefers-reduced-motion: reduce) {
  .smart-write-panel.is-generating,
  .smart-generating-text,
  .smart-thought-dot {
    animation: none;
  }
}

.selection-toolbar {
  position: fixed;
  z-index: 45;
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  max-width: calc(100vw - var(--size-5));
  overflow-x: auto;
}
.selection-toolbar[hidden] {
  display: none;
}
.selection-toolbar button,
.selection-toolbar select,
.selection-color {
  height: 30px;
  border: 0;
  border-radius: var(--radius-1);
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.selection-toolbar button {
  min-width: 30px;
  display: grid;
  place-items: center;
  padding: 0 calc(var(--space-1) * 2.5);
}
.selection-toolbar button:hover,
.selection-toolbar select:hover,
.selection-color:hover {
  background: var(--state-layer-hover);
}
.selection-toolbar select {
  padding: 0 calc(var(--space-1) * 2.5);
  max-width: 76px;
  outline: none;
}
.selection-toolbar svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.selection-toolbar .selection-ai svg {
  width: 19px;
  height: 19px;
}
.selection-divider {
  width: var(--writer-line);
  height: var(--size-6);
  background: var(--color-surface-muted);
  margin: 0 calc(var(--space-1) * 1.5);
  flex: none;
}
.selection-color {
  position: relative;
  display: grid;
  place-items: center;
  width: 30px;
  flex: none;
  cursor: pointer;
}
.selection-color input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.selection-color i {
  position: absolute;
  width: 15px;
  height: 3px;
  bottom: calc(var(--space-1) * 1.5);
  border-radius: var(--radius-1);
  background: var(--color);
}
.selection-color svg {
  margin-top: calc(-1 * calc(var(--space-1) * 1.5));
}
.smart-result-left,
.smart-result-right {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
}
.smart-result-actions {
  flex-wrap: wrap;
}
.smart-result-right [hidden] {
  display: none;
}

.editor img.image-selected {
  outline: var(--space-1) solid var(--color-focus-ring);
  outline-offset: var(--space-1);
}
.image-toolbar {
  position: fixed;
  z-index: 46;
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.image-toolbar[hidden],
.image-popup[hidden],
.image-crop-backdrop[hidden] {
  display: none;
}
.image-toolbar button,
.image-toolbar select {
  height: 30px;
  border: 0;
  border-radius: var(--radius-1);
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.image-toolbar button {
  width: 30px;
  display: grid;
  place-items: center;
}
.image-toolbar button:hover,
.image-toolbar select:hover {
  background: var(--state-layer-hover);
}
.image-toolbar svg {
  width: 17px;
  height: 17px;
}
.image-toolbar .image-ai svg {
  width: 19px;
  height: 19px;
}
.image-toolbar select {
  width: 62px;
  padding: 0 calc(var(--space-1) * 1.5);
}
.image-popup {
  position: fixed;
  z-index: 47;
  width: 224px;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
}
.image-popup-title {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 4.5) calc(var(--space-1) * 2.5);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.image-popup button {
  width: 100%;
  min-height: 34px;
  text-align: left;
  padding: calc(var(--space-2) + var(--space-1)) calc(var(--space-1) * 4.5);
  border-radius: var(--radius-1);
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.image-popup button:hover {
  background: var(--state-layer-hover);
}
.image-popup .image-popup-note {
  display: block;
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
  margin-top: calc(var(--space-1) * 1.5);
}
.image-popup-divider {
  height: var(--writer-line);
  background: var(--color-surface-muted);
  margin: var(--space-2) calc(var(--space-1) * 2.5);
}
.image-crop-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-neutral-dark-30);
}
.image-crop-dialog {
  width: 420px;
  max-width: calc(100vw - var(--size-9));
  padding: calc(var(--space-5) + var(--space-2));
  background: var(--color-surface-raised);
  border-radius: var(--radius-4);
  box-shadow: var(--shadow-4);
}
.image-crop-dialog h3 {
  font-size: var(--type-body-l-size);
  margin: 0 0 calc(var(--space-1) * 7);
}
.image-crop-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  background: var(--color-surface);
  border-radius: var(--radius-2);
  margin: auto;
}
.image-crop-preview img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.image-crop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: calc(var(--space-1) * 7);
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.image-crop-row select {
  border: var(--writer-line) solid var(--color-border);
  background: var(--color-surface-raised);
  border-radius: var(--radius-2);
  padding: calc(var(--space-2) + var(--space-1)) var(--space-3);
}
.image-crop-note {
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
  margin: calc(var(--space-1) * 4.5) 0 0;
}
.image-crop-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--gap-button-group);
  margin-top: calc(var(--space-1) * 9);
}
.image-crop-actions button {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 6.5);
  border-radius: var(--radius-2);
  background: var(--color-surface-muted);
}
.image-crop-actions .confirm {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

.icon-select {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--writer-line);
  width: 42px;
  height: var(--size-9);
  border-radius: var(--radius-2);
  flex: none;
  color: var(--color-text-muted);
  vertical-align: middle;
}
.icon-select:hover {
  background: var(--state-layer-hover);
}
.icon-select > svg {
  width: 17px;
  height: 17px;
  pointer-events: none;
}
.icon-select > .icon-select-arrow {
  width: 11px;
  height: 11px;
  opacity: 0.7;
}
.icon-select > select,
.selection-toolbar .icon-select > select,
.image-toolbar .icon-select > select {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  padding: 0;
  opacity: 0;
  cursor: pointer;
}
.icon-select:focus-within {
  outline: var(--space-1) solid var(--color-focus-ring);
  outline-offset: var(--writer-line);
}
.selection-toolbar .icon-select {
  height: 30px;
  width: var(--size-11);
}
.image-toolbar .icon-select {
  height: 30px;
  width: var(--size-11);
}

#imageReset svg {
  transform: scaleX(-1);
}
.editor td.table-selected-cell,
.editor th.table-selected-cell {
  box-shadow: inset 0 0 0 var(--space-1) var(--color-primary);
  background-image: linear-gradient(var(--color-brand-10), var(--color-brand-10));
}
.table-toolbar {
  position: fixed;
  z-index: 46;
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2);
  max-width: calc(100vw - var(--size-5));
  overflow-x: auto;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.table-toolbar[hidden] {
  display: none;
}
.table-toolbar button,
.table-toolbar select,
.table-color {
  height: 30px;
  border: 0;
  border-radius: var(--radius-1);
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  flex: none;
}
.table-toolbar button {
  min-width: 30px;
  display: grid;
  place-items: center;
  padding: 0 calc(var(--space-1) * 2.5);
}
.table-toolbar button:hover,
.table-toolbar select:hover,
.table-color:hover {
  background: var(--state-layer-hover);
}
.table-toolbar select {
  max-width: 88px;
  padding: 0 var(--space-2);
  cursor: pointer;
}
.table-toolbar svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.table-toolbar .table-ai svg {
  width: 19px;
  height: 19px;
}
.table-color {
  position: relative;
  display: grid;
  place-items: center;
  width: 30px;
  cursor: pointer;
}
.table-color input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.table-color i {
  position: absolute;
  width: 15px;
  height: 3px;
  bottom: calc(var(--space-1) * 1.5);
  border-radius: var(--radius-1);
  background: var(--color);
}
.table-color svg {
  margin-top: calc(-1 * calc(var(--space-1) * 1.5));
}

.table-toolbar .icon-select {
  height: 30px;
  width: 38px;
}
.table-toolbar .icon-select > select {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  padding: 0;
  opacity: 0;
  cursor: pointer;
}
.table-handle {
  position: fixed;
  z-index: 45;
  width: var(--size-6);
  height: var(--size-6);
  display: grid;
  place-items: center;
  border-radius: var(--radius-1);
  background: var(--color-surface-raised);
  color: var(--color-text-brand);
  border: var(--writer-line) solid var(--color-border);
  box-shadow: var(--shadow-3);
}
.table-handle:hover {
  background: var(--color-brand-10);
}
.table-handle svg {
  width: 14px;
  height: 14px;
}
.table-handle[hidden],
.table-style-menu[hidden] {
  display: none;
}
.table-style-menu {
  position: fixed;
  z-index: 47;
  width: 264px;
  padding: calc(var(--space-1) * 4.5);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: calc(var(--space-1) * 2.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.table-style-menu button {
  padding: calc(var(--space-1) * 2.5);
  border-radius: var(--radius-2);
  color: var(--color-text-muted);
  font-size: var(--type-caption-m-size);
  text-align: center;
}
.table-style-menu button:hover {
  background: var(--state-layer-hover);
}
.table-style-menu small {
  display: block;
  margin-top: var(--space-2);
  font-size: var(--type-caption-m-size);
}
.table-style-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 9px);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-1);
  overflow: hidden;
}
.table-style-preview i {
  border-right: var(--writer-line) solid var(--color-border);
  border-bottom: var(--writer-line) solid var(--color-border);
  background: var(--color-surface-raised);
}
.table-style-preview.blue i:nth-child(-n + 3) {
  background: var(--color-brand-10);
}
.table-style-preview.stripe i:nth-child(n + 4):nth-child(-n + 6) {
  background: var(--color-surface-muted);
}
.table-style-preview.green i:nth-child(-n + 3) {
  background: var(--color-success-subtle);
}
.table-style-preview.gray i:nth-child(-n + 3) {
  background: var(--color-surface-muted);
}
.table-style-preview.indigo i:nth-child(-n + 3) {
  background: var(--color-brand-10);
}
.table-style-preview.indigo i:nth-child(n + 4):nth-child(-n + 6) {
  background: var(--color-surface);
}
.table-style-preview.teal i:nth-child(-n + 3) {
  background: var(--color-success-subtle);
}
.table-style-preview.teal i:nth-child(n + 4):nth-child(-n + 6) {
  background: var(--color-surface);
}
.table-style-preview.amber i:nth-child(-n + 3) {
  background: var(--color-surface);
}
.table-style-preview.amber i:nth-child(n + 4):nth-child(-n + 6) {
  background: var(--color-surface);
}
.table-style-preview.minimal {
  border-color: transparent;
}
.table-style-preview.minimal i {
  border-right: 0;
  border-color: var(--color-border);
}

#aiWrite,
#generateSubject {
  color: var(--color-text);
}
#generateSubject:disabled {
  color: var(--color-text);
  opacity: var(--state-disabled-opacity);
}
.quick-name.quick-ai-name {
  color: var(--color-text);
}
.table-handle {
  background: transparent;
  border: 0;
  box-shadow: none;
}
.table-handle:hover {
  background: var(--state-layer-hover);
}
.table-toolbar .table-font-size {
  height: 30px;
  width: 52px;
  max-width: none;
  padding: 0 calc(var(--space-1) * 1.5);
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  cursor: pointer;
}
.table-toolbar .table-font-size:hover {
  background: var(--state-layer-hover);
}

.sample-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
  margin: var(--space-4) 0;
}
.sample-picture {
  min-width: 0;
  padding: calc(var(--space-1) * 2.5);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  text-align: left;
  background: var(--color-surface-raised);
}
.sample-picture:hover:not(:disabled) {
  border-color: var(--color-primary);
  background: var(--state-layer-hover);
}
.sample-picture:disabled {
  opacity: 0.65;
  cursor: wait;
}
.sample-picture img,
.sample-picture .sample-placeholder {
  display: block;
  width: 100%;
  height: 66px;
  object-fit: cover;
  border-radius: var(--radius-1);
  background: var(--color-surface-muted);
}
.sample-picture-name,
.sample-picture-meta {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sample-picture-name {
  font-size: var(--type-body-s-size);
  color: var(--color-text-muted);
  margin-top: calc(var(--space-1) * 2.5);
}
.sample-picture-meta {
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
  margin-top: var(--space-1);
}
.sample-gallery-dialog .quick-dialog-actions {
  margin-top: calc(var(--space-1) * 7);
}

.mail-date-group {
  height: 30px;
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
  padding: 0 calc(var(--space-5) + var(--space-2));
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
  font-weight: var(--font-weight-500);
  width: 100%;
  text-align: left;
}
.mail-date-group:hover {
  background: var(--state-layer-hover);
}
.mail-date-group svg {
  width: 14px;
  height: 14px;
  transition: transform 0.15s;
}
.mail-date-group[aria-expanded="false"] svg {
  transform: rotate(-90deg);
}
.toolbar-left {
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: thin;
}
.toolbar-left .tool {
  flex: none;
}
.toolbar-left .tool {
  padding-left: calc(var(--space-1) * 3.5);
  padding-right: calc(var(--space-1) * 3.5);
}
.reading {
  position: relative;
}
.read-find-panel {
  position: absolute;
  z-index: 15;
  right: var(--size-5);
  top: 60px;
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 3.5);
  padding: var(--space-3);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.read-find-panel[hidden] {
  display: none;
}
.read-find-panel input {
  width: 160px;
  padding: calc(var(--space-2) + var(--space-1)) var(--space-3);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-1);
  outline: none;
}
.read-find-panel button {
  height: var(--size-8);
  padding: 0 calc(var(--space-1) * 3.5);
  border-radius: var(--radius-1);
  color: var(--color-text-muted);
}
.read-find-panel button:hover {
  background: var(--state-layer-hover);
}
.read-find-count {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
  white-space: nowrap;
}
.body-text mark.read-find-match {
  background: var(--color-multi-08);
  color: inherit;
}
.body-text mark.read-find-current {
  background: var(--color-warning);
}
.format-overflow .format-sep {
  height: var(--size-6);
}
.emoji-palette {
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--space-2) + var(--space-1));
  margin: var(--space-4) 0;
}
.emoji-palette button {
  width: var(--size-icon-button);
  height: var(--height-button);
  border-radius: var(--radius-2);
  font-size: var(--type-title-s-size);
}
.emoji-palette button:hover {
  background: var(--state-layer-hover);
}

.mail-date-group {
  margin-top: var(--space-3);
}
.reading .toolbar-left {
  overflow: hidden;
  flex: 1 1 0;
  min-width: 0;
}
.reading-more-wrap {
  position: relative;
  flex: none;
  margin-right: var(--space-6);
}
.reading-more-wrap > .tool {
  width: 34px;
  min-width: 34px;
  justify-content: center;
  padding: 0;
}
.reading .window-controls {
  margin-left: 0;
}
.reading-overflow {
  position: absolute;
  right: 0;
  top: var(--size-11);
  z-index: 25;
  width: 180px;
  max-height: min(420px, calc(100vh - 100px));
  overflow-y: auto;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
}
.reading-overflow[hidden],
.toolbar-more-wrap[hidden] {
  display: none;
}
.reading-overflow:empty:after {
  content: "暂无更多操作";
  display: block;
  padding: calc(var(--space-1) * 4.5);
  color: var(--color-text-subtle);
  font-size: var(--type-body-s-size);
}
.reading-overflow > .tool,
.reading-overflow > .reading-move-wrap {
  width: 100%;
  justify-content: flex-start;
}
.reading-overflow .reading-move-wrap > .tool {
  width: 100%;
  justify-content: flex-start;
}
.reading-overflow .tool {
  padding: 0 calc(var(--space-1) * 4.5);
}
.reading-overflow .tool span {
  display: inline;
}
.reading-overflow .reading-move-menu {
  z-index: 27;
}
.selection-toolbar .selection-color svg,
.table-toolbar .table-color svg {
  width: 17px;
  height: 17px;
}
.selection-color i,
.table-color i {
  width: var(--size-6);
  left: calc(var(--space-1) * 2.5);
}

.subject-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}
.subject-input-wrap input {
  width: 100%;
  min-width: 0;
}
.subject-input-wrap.is-generating input {
  opacity: 0;
  caret-color: transparent;
}
.subject-input-wrap .smart-generating-text {
  right: auto;
  width: max-content;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.smart-direction-wrap {
  position: relative;
}
.smart-direction-wrap[hidden] {
  display: none;
}
.smart-result-actions .smart-adjust-menu #smartChangeReplyDirection {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.smart-direction-wrap svg {
  width: 13px;
  height: 13px;
}
.smart-direction-submenu {
  display: none;
  position: absolute;
  top: calc(-1 * calc(var(--space-1) * 2.5));
  left: 100%;
  width: 168px;
  padding: calc(var(--space-1) * 2.5);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  z-index: 3;
}
.smart-direction-wrap:hover .smart-direction-submenu,
.smart-direction-wrap.open .smart-direction-submenu {
  display: block;
}
.smart-direction-wrap.open-left .smart-direction-submenu {
  left: auto;
  right: 100%;
}
.mail-filter-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.mail-filter-menu[hidden] {
  display: none;
}
.mail-filter-menu {
  position: absolute;
  right: 0;
  top: var(--size-11);
  z-index: 35;
  width: 190px;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.mail-filter-menu label {
  display: flex;
  align-items: center;
  gap: calc(var(--space-3) + var(--space-1));
  height: var(--size-10);
  padding: 0 calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-2);
  font-size: var(--type-body-m-size);
  color: var(--color-text);
  cursor: pointer;
  white-space: nowrap;
}
.mail-filter-menu label:hover,
.mail-filter-clear:hover {
  background: var(--state-layer-hover);
}
.mail-filter-menu input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--color-primary);
}
.mail-filter-clear {
  width: 100%;
  height: 35px;
  padding: 0 calc(var(--space-3) + var(--space-1));
  text-align: left;
  border-top: var(--writer-line) solid var(--color-border);
  border-radius: 0 0 var(--radius-2) var(--radius-2);
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
}
.mail-filter-clear:disabled {
  opacity: 0.45;
  cursor: default;
}

.deadline-picker {
  gap: calc(var(--space-1) * 2.5);
  white-space: nowrap;
}
.deadline-picker input {
  width: 125px;
  max-width: 125px;
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  font: inherit;
  cursor: pointer;
}
.deadline-picker input:focus {
  outline: var(--writer-line) solid var(--color-brand-40);
  border-radius: var(--radius-1);
}
.deadline-picker.has-deadline {
  color: var(--color-text-brand);
}
.deadline-notice {
  padding: var(--space-3) var(--space-4);
  margin: var(--space-2) 0 calc(var(--space-1) * 7);
  background: var(--color-warning-subtle);
  border-radius: var(--radius-2);
  color: var(--color-warning);
  font-size: var(--type-body-m-size);
}
.deadline-reminder-actions {
  display: flex;
  gap: var(--gap-button-group);
  margin: calc(var(--space-1) * 9) 0;
}
.deadline-reminder-actions .deadline-primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-color: var(--color-primary);
}
.mail-mark {
  white-space: nowrap;
  font-size: var(--type-caption-m-size);
}
.deadline-picker {
  position: relative;
}
.deadline-picker input#composeDeadlineTime {
  width: 85px;
}
.deadline-config-wrap {
  position: relative;
}
.deadline-config-wrap > button {
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  border-radius: var(--radius-1);
  padding: calc(var(--space-1) * 1.5) calc(var(--space-2) + var(--space-1));
  cursor: pointer;
}
.deadline-config-wrap > button:hover {
  background: var(--state-layer-hover);
}
.deadline-config[hidden],
.deadline-warning-overlay[hidden] {
  display: none;
}
.deadline-config {
  position: absolute;
  top: calc(var(--space-1) * 15);
  left: 0;
  z-index: 60;
  width: 260px;
  padding: calc(var(--space-1) * 7);
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
  display: grid;
  gap: var(--space-3);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
}
.deadline-picker .deadline-config input {
  width: 100%;
  max-width: none;
  border: var(--writer-line) solid var(--color-border);
  padding: calc(var(--space-2) + var(--space-1));
  border-radius: var(--radius-1);
}
.deadline-config small {
  color: var(--color-text-subtle);
  line-height: 1.5;
}
.deadline-review {
  margin: calc(var(--space-1) * 9) 0;
  padding: var(--space-5);
  background: var(--color-surface);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
}
.deadline-review-title {
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-500);
  margin: 0 0 var(--space-3);
  color: var(--color-text);
}
.deadline-recipient {
  display: flex;
  gap: var(--space-3);
  align-items: center;
  margin-bottom: var(--space-3);
  font-size: var(--type-body-m-size);
  color: var(--color-text);
}
.deadline-recipient input {
  accent-color: var(--color-primary);
}
.deadline-recipient span {
  flex: 1;
}
.deadline-recipient small,
.deadline-hint {
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
}
.deadline-preview {
  white-space: pre-wrap;
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-2);
  padding: var(--space-4);
  font-size: var(--type-body-m-size);
  line-height: 1.7;
  color: var(--color-text-muted);
}
.deadline-hint {
  line-height: 1.5;
}
.deadline-reminder-actions {
  flex-wrap: wrap;
}
.deadline-reminder-actions button:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: default;
}
.deadline-warning-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-neutral-dark-30);
  display: grid;
  place-items: center;
  z-index: 100;
}
.deadline-warning-box {
  width: var(--width-dialog);
  max-width: calc(100vw - var(--size-11));
  background: var(--color-surface-raised);
  border-radius: var(--radius-4);
  padding: calc(var(--space-1) * 11);
  box-shadow: var(--shadow-3);
}
.deadline-warning-box h3 {
  margin: 0 0 calc(var(--space-3) + var(--space-1));
  font-size: var(--type-body-l-size);
}
.deadline-warning-box p {
  font-size: var(--type-body-m-size);
  line-height: 1.6;
  color: var(--color-text-muted);
}
.deadline-warning-actions {
  display: flex;
  gap: var(--gap-button-group);
  justify-content: flex-end;
}
.deadline-warning-actions button {
  border: 0;
  border-radius: var(--radius-2);
  padding: var(--space-3) var(--space-4);
  cursor: pointer;
}
.deadline-warning-actions .primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.deadline-picker .deadline-trigger {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 2.5);
}
.deadline-picker .deadline-chevron {
  width: var(--size-4);
  height: var(--size-4);
}
.deadline-picker.has-deadline .deadline-trigger {
  color: var(--color-text-brand);
}
.deadline-config {
  width: 320px;
  left: 0;
  gap: calc(var(--space-3) + var(--space-1));
  font-size: var(--type-body-m-size);
}
.deadline-config strong {
  font-size: var(--type-body-m-size);
  color: var(--color-text);
}
.deadline-quick {
  display: flex;
  gap: calc(var(--space-1) * 2.5);
}
.deadline-quick button,
.deadline-config-actions button {
  border: 0;
  border-radius: var(--radius-1);
  background: var(--color-surface);
  color: var(--color-text-muted);
  padding: calc(var(--space-2) + var(--space-1)) var(--space-3);
  cursor: pointer;
  font-size: var(--type-body-s-size);
}
.deadline-quick button:hover,
.deadline-config-actions button:hover {
  background: var(--state-layer-hover);
}
.deadline-quick button:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: default;
}
.deadline-datetime {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(var(--space-1) * 4.5);
}
.deadline-datetime label {
  display: grid;
  gap: calc(var(--space-1) * 2.5);
}
.deadline-picker .deadline-config input#composeDeadline,
.deadline-picker .deadline-config input#composeDeadlineTime {
  width: 100%;
  max-width: none;
}
.deadline-config-actions {
  display: flex;
  justify-content: flex-end;
  gap: calc(var(--space-2) + var(--space-1));
}
.deadline-config-actions .primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.sidebar-bottom {
  position: relative;
}
.demo-settings-menu[hidden] {
  display: none;
}
.demo-settings-menu {
  position: absolute;
  bottom: 58px;
  right: calc(var(--space-3) + var(--space-1));
  width: 225px;
  background: var(--color-surface-raised);
  padding: calc(var(--space-1) * 3.5);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  z-index: 50;
}
.demo-settings-title {
  padding: calc(var(--space-1) * 3.5) calc(var(--space-1) * 4.5) calc(var(--space-1) * 2.5);
  font-size: var(--type-body-s-size);
  color: var(--color-text-subtle);
}
.demo-settings-menu button {
  width: 100%;
  display: flex;
  gap: var(--space-3);
  align-items: center;
  text-align: left;
  padding: calc(var(--space-1) * 4.5);
  border: 0;
  border-radius: var(--radius-2);
  background: var(--color-surface-raised);
  color: var(--color-text);
  cursor: pointer;
}
.demo-settings-menu button:hover {
  background: var(--state-layer-hover);
}
.demo-settings-menu svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}
.demo-settings-menu small {
  display: block;
  padding: calc(var(--space-1) * 1.5) calc(var(--space-1) * 4.5) calc(var(--space-1) * 3.5);
  color: var(--color-text-subtle);
  font-size: var(--type-caption-m-size);
  line-height: 1.5;
}
.quick-date-form {
  display: grid;
  gap: calc(var(--space-1) * 3.5);
}
.quick-date-form label {
  font-size: var(--type-body-m-size);
  color: var(--color-text-muted);
  margin-top: calc(var(--space-1) * 1.5);
}
.quick-date-form input {
  width: 100%;
  min-height: var(--size-10);
}
.deadline-table-scroll {
  overflow-x: auto;
}
.deadline-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
  font-size: var(--type-body-m-size);
  color: var(--color-text-muted);
}
.deadline-table th,
.deadline-table td {
  padding: calc(var(--space-3) + var(--space-1)) var(--space-3);
  border-bottom: var(--writer-line) solid var(--color-border);
  text-align: left;
  vertical-align: top;
}
.deadline-table th {
  font-size: var(--type-body-s-size);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-500);
  white-space: nowrap;
}
.deadline-table td small {
  display: block;
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
  margin-top: calc(var(--space-1) * 1.5);
}
.deadline-table td:nth-child(3) {
  min-width: 140px;
  overflow-wrap: anywhere;
}
.deadline-table td:nth-child(4),
.deadline-table td:nth-child(5) {
  white-space: nowrap;
}
.deadline-table input {
  accent-color: var(--color-primary);
}
.deadline-table input:disabled {
  opacity: calc(1 - var(--opacity-40));
}
.toast.has-undo {
  pointer-events: auto;
}
.smart-toast-undo {
  border: 0;
  background: transparent;
  color: var(--color-brand-50);
  font: inherit;
  font-weight: var(--font-weight-500);
  margin-left: calc(var(--space-1) * 7);
  cursor: pointer;
  padding: var(--space-1) calc(var(--space-1) * 1.5);
}
.smart-toast-undo:hover {
  text-decoration: underline;
}
.compose-more-wrap,
.compose-importance-wrap {
  position: relative;
}
.compose-more-menu[hidden],
.compose-importance-menu[hidden] {
  display: none;
}
.compose-more-menu,
.compose-importance-menu {
  position: absolute;
  z-index: 55;
  width: 190px;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.compose-more-menu {
  right: 0;
  top: calc(100% + calc(var(--space-1) * 2.5));
}
.compose-importance-menu {
  right: 100%;
  top: calc(-1 * var(--size-2));
  width: 130px;
}
.compose-more-menu button,
.compose-importance-menu button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 4.5);
  padding: var(--space-3);
  border: 0;
  border-radius: var(--radius-2);
  background: var(--color-surface-raised);
  text-align: left;
  color: var(--color-text-muted);
  font-size: var(--type-body-m-size);
  cursor: pointer;
}
.compose-more-menu button:hover,
.compose-importance-menu button:hover {
  background: var(--state-layer-hover);
}
.compose-more-menu svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  flex: none;
}
.compose-more-menu button span:not(.compose-sub-arrow) {
  flex: 1;
}
.compose-more-menu button small {
  font-size: var(--type-caption-m-size);
  color: var(--color-text-subtle);
}
.compose-importance-menu button > span {
  margin-left: auto;
  visibility: hidden;
  color: var(--color-text-brand);
}
.compose-importance-menu button[aria-checked="true"] > span {
  visibility: visible;
}
.compose-more-indicator {
  position: absolute;
  right: var(--size-1);
  top: var(--size-1);
  width: var(--size-2);
  height: var(--size-2);
  border-radius: 50%;
  background: var(--color-primary);
}
.importance-high,
.mail-importance.high {
  color: var(--color-danger);
}
.importance-low,
.mail-importance.low {
  color: var(--color-text-brand);
}
.importance-normal {
  color: var(--color-text-subtle);
}
.mail-importance {
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-700);
  line-height: 1;
  align-self: center;
}
.scheduled-notice {
  padding: var(--space-3) var(--space-4);
  margin: var(--space-2) 0 calc(var(--space-1) * 7);
  background: var(--color-surface);
  border-radius: var(--radius-2);
  color: var(--color-text-brand);
  font-size: var(--type-body-m-size);
}
.scheduled-notice button {
  border: 0;
  background: transparent;
  color: var(--color-text-brand);
  cursor: pointer;
}
.scheduled-notice button:hover {
  text-decoration: underline;
}
.schedule-help {
  font-size: var(--type-body-s-size);
  color: var(--color-text-muted);
  line-height: 1.6;
}
.schedule-label {
  display: block;
  margin: var(--space-3) 0;
  font-size: var(--type-body-m-size);
  color: var(--color-text-muted);
}
.schedule-presets {
  display: flex;
  gap: var(--space-3);
  margin-top: calc(var(--space-1) * 4.5);
}
.schedule-presets button {
  border: 0;
  border-radius: var(--radius-1);
  background: var(--color-surface);
  color: var(--color-text-muted);
  padding: calc(var(--space-2) + var(--space-1)) calc(var(--space-1) * 4.5);
  cursor: pointer;
}
.schedule-presets button:hover {
  background: var(--state-layer-hover);
}

/* 正文工具栏统一图标视觉尺寸，颜色条与下拉箭头保留各自的识别作用。 */
.editor-toolbar .format-btn {
  width: var(--size-9);
  min-width: var(--size-9);
  height: var(--size-9);
  display: grid;
  place-items: center;
}

.editor-toolbar .format-btn svg,
.editor-toolbar .toolbar-color svg,
.editor-toolbar .icon-select > svg:not(.icon-select-arrow) {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.editor-toolbar .icon-select > .icon-select-arrow {
  width: 10px;
  height: 10px;
}

.editor-toolbar .format-btn b,
.editor-toolbar .format-btn i,
.editor-toolbar .format-btn u,
.editor-toolbar .format-btn s {
  font-size: var(--type-body-l-size);
  line-height: 1;
  display: block;
}

.toolbar-color.color-text-control,
.selection-color.color-text-control,
.table-color.color-text-control {
  position: relative;
  width: var(--size-11);
  min-width: var(--size-11);
  height: var(--size-9);
  display: block;
  flex: none;
}

.toolbar-color.color-text-control .color-main,
.selection-color.color-text-control .color-main,
.table-color.color-text-control .color-main {
  position: absolute;
  width: var(--size-5);
  height: var(--size-5);
  left: var(--size-1);
  top: calc(var(--space-1) * 2.5);
  margin: 0;
  stroke: currentColor;
  stroke-width: 1.7;
}

.toolbar-color.color-text-control .color-caret,
.selection-color.color-text-control .color-caret,
.table-color.color-text-control .color-caret {
  position: absolute;
  right: calc(var(--space-1) * 1.5);
  top: calc(var(--space-1) * 5.5);
  width: 10px;
  height: 10px;
  margin: 0;
  stroke: currentColor;
  stroke-width: 1.8;
  pointer-events: none;
}

.toolbar-color.color-text-control .color-swatch,
.selection-color.color-text-control i,
.table-color.color-text-control i {
  position: absolute;
  left: var(--size-1);
  bottom: var(--size-1);
  width: var(--size-5);
  height: 3px;
  border-radius: var(--radius-1);
  background: var(--selected-color);
  border: 0;
}

.toolbar-color.color-text-control input,
.selection-color.color-text-control input,
.table-color.color-text-control input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.color-text-control.color-highlight .color-swatch,
.color-text-control.color-highlight i {
  display: none;
}

.color-text-control .marker-fill {
  fill: var(--selected-color);
  stroke: none;
}

/* 紧凑颜色图标与一致的表格工具栏。 */
.toolbar-color.color-text-control .color-main,
.selection-color.color-text-control .color-main,
.table-color.color-text-control .color-main {
  left: var(--size-1);
  top: var(--size-1);
  width: var(--size-5);
  height: var(--size-5);
}

.toolbar-color.color-text-control .color-swatch,
.selection-color.color-text-control i,
.table-color.color-text-control i {
  left: var(--size-1);
  top: calc(var(--space-1) * 9);
  bottom: auto;
  width: var(--size-5);
  height: 3px;
}

.toolbar-color.color-text-control .color-caret,
.selection-color.color-text-control .color-caret,
.table-color.color-text-control .color-caret {
  right: calc(var(--space-1) * 1.5);
  top: calc(var(--space-3) + var(--space-1));
  width: 10px;
  height: 10px;
}

.table-toolbar button {
  width: 30px;
  min-width: 30px;
  height: 30px;
  padding: 0;
}

.table-toolbar button svg,
.table-toolbar .table-color > svg:not(.color-caret),
.table-toolbar .icon-select > svg:not(.icon-select-arrow),
.table-toolbar .table-ai svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.table-toolbar .icon-select > .icon-select-arrow,
.table-toolbar .table-color .color-caret {
  width: 10px;
  height: 10px;
}

.table-toolbar .icon-select {
  width: 38px;
  height: 30px;
}
.table-toolbar .table-color.color-text-control {
  height: 30px;
}
.table-toolbar .table-font-size {
  width: 52px;
}

/* 图片缩放控件在正文外层绘制，不写入邮件内容。 */
.image-resize-layer {
  position: fixed;
  z-index: 48;
  pointer-events: none;
}
.image-resize-layer[hidden],
.image-resize-handle[hidden] {
  display: none !important;
}

.image-resize-handle {
  position: absolute;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  background: transparent;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  touch-action: none;
}

.image-resize-handle::after {
  content: "";
  display: block;
  width: var(--size-3);
  height: var(--size-3);
  margin: calc(var(--space-1) * 2.5);
  border-radius: 50%;
  background: var(--color-surface-raised);
  border: 1.5px solid var(--color-primary);
  box-shadow: 0 0 0 var(--writer-line) var(--color-white);
}

.image-resize-handle:hover::after,
.image-resize-handle:focus-visible::after {
  background: var(--color-brand-10);
}

.image-resize-handle[data-dir="nw"],
.image-resize-handle[data-dir="se"] {
  cursor: nwse-resize;
}
.image-resize-handle[data-dir="ne"],
.image-resize-handle[data-dir="sw"] {
  cursor: nesw-resize;
}

.image-resize-handle[data-dir="n"],
.image-resize-handle[data-dir="s"] {
  cursor: ns-resize;
}
.image-resize-handle[data-dir="e"],
.image-resize-handle[data-dir="w"] {
  cursor: ew-resize;
}

body.image-resizing {
  user-select: none;
}
body.image-resizing * {
  user-select: none !important;
}

/* 颜色主图形和颜色条作为一个整体在工具栏中垂直居中。 */
.toolbar-color.color-text-control .color-main,
.selection-color.color-text-control .color-main {
  top: var(--size-2);
}

.toolbar-color.color-text-control .color-swatch,
.selection-color.color-text-control i {
  left: calc(var(--space-1) * 3.5);
  top: var(--size-6);
  width: 10px;
  height: 3px;
}

.toolbar-color.color-text-control .color-caret,
.selection-color.color-text-control .color-caret {
  top: calc(var(--space-1) * 5.5);
}

.toolbar-color.color-text-control.color-highlight .color-main,
.selection-color.color-text-control.color-highlight .color-main {
  top: var(--size-3);
}

.table-color.color-text-control .color-main {
  top: calc(var(--space-1) * 2.5);
}

.table-color.color-text-control i {
  left: calc(var(--space-1) * 3.5);
  top: calc(var(--space-1) * 9.5);
  width: 10px;
  height: 3px;
}

.table-color.color-text-control .color-caret {
  top: calc(var(--space-3) + var(--space-1));
}

.table-color.color-text-control.color-highlight .color-main {
  top: calc(var(--space-1) * 3.5);
}

/* 邮件排版美化 */
.beautify-float .beautify-stop {
  width: 30px;
  height: 30px;
  padding: 0;
  display: grid;
  place-items: center;
  color: var(--color-text-brand);
  border-radius: var(--radius-2);
  flex: none;
}
.beautify-float .beautify-stop:hover {
  background: var(--color-brand-10);
}
.beautify-stop svg {
  width: 18px;
  height: 18px;
}

#beautifyButton {
  width: var(--size-9);
  min-width: var(--size-9);
  padding: 0;
  color: var(--color-text-muted);
}
#beautifyButton svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.beautify-menu {
  position: fixed;
  z-index: 40;
  width: max-content;
  max-width: min(330px, calc(100vw - var(--size-7)));
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
}
.beautify-menu[hidden],
.beautify-stage[hidden],
.beautify-float[hidden] {
  display: none !important;
}
.beautify-menu button {
  width: 100%;
  text-align: left;
  border: 0;
  background: transparent;
  padding: var(--space-3) calc(var(--space-3) + var(--space-1));
  border-radius: var(--radius-2);
  color: var(--color-text);
  cursor: pointer;
}
.beautify-menu button:hover,
.beautify-menu button:focus-visible {
  background: var(--state-layer-hover);
}
.beautify-menu b {
  display: block;
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-500);
}
.beautify-menu small {
  display: block;
  margin-top: calc(var(--space-1) * 1.5);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
  line-height: 1.4;
}

.beautify-stage {
  position: fixed;
  z-index: 7;
  display: flex;
  flex-direction: column;
  background: var(--color-surface-raised);
  overflow: hidden;
}
.beautify-panes {
  position: relative;
  flex: 1;
  min-height: 0;
}

.beautify-stage .beautify-panes .beautify-pane {
  position: absolute;
  inset: 0;
  overflow: auto;
  overflow-anchor: none;
}

.beautify-stage.show-original .beautify-result,
.beautify-stage:not(.show-original) .beautify-original {
  visibility: hidden;
  pointer-events: none;
}

.beautify-content {
  min-height: 100%;
  padding-bottom: calc(var(--space-1) * 110) !important;
  overflow-wrap: anywhere;
}

.beautify-float {
  position: fixed;
  z-index: 20;
  width: min(440px, calc(100vw - var(--size-13)));
  padding: var(--writer-line);
  border-radius: var(--radius-4);
  background: linear-gradient(
    105deg,
    var(--color-brand-50),
    var(--color-multi-05),
    var(--color-multi-05),
    var(--color-brand-50)
  );
  background-size: 250% 100%;
  box-shadow: var(--shadow-2);
}
.beautify-float.generating {
  animation: beautify-border 2s linear infinite;
}
.beautify-float-inner {
  background: var(--color-surface-raised);
  border-radius: var(--radius-4);
  padding: var(--space-4) calc(var(--space-1) * 7);
}
.beautify-top {
  display: flex;
  align-items: center;
  gap: calc(var(--space-1) * 4.5);
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-500);
  color: var(--color-text);
}
.beautify-spark {
  font-size: var(--type-subtitle-l-size);
  line-height: 1;
  color: var(--color-multi-05);
}
.beautify-message {
  flex: 1;
  min-width: 0;
}
.beautify-generating .beautify-message {
  background: linear-gradient(
    100deg,
    var(--color-text) 25%,
    var(--color-multi-01) 45%,
    var(--color-text) 65%
  );
  background-size: 200% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  animation: beautify-shimmer 1.8s linear infinite;
}
.beautify-float button {
  border: 0;
  border-radius: var(--radius-2);
  padding: calc(var(--space-2) + var(--space-1)) var(--space-4);
  color: var(--color-text);
  background: transparent;
  font-size: var(--type-body-m-size);
  cursor: pointer;
}
.beautify-float button:hover {
  background: var(--state-layer-hover);
}
.beautify-float .beautify-apply {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.beautify-float .beautify-apply:hover {
  background: var(--color-primary);
}
.beautify-actions {
  display: flex;
  align-items: center;
  gap: calc(var(--space-2) + var(--space-1));
  margin-top: calc(var(--space-1) * 5.5);
}
.beautify-actions label {
  display: flex;
  align-items: center;
  gap: calc(var(--space-2) + var(--space-1));
  margin-right: auto;
  font-size: var(--type-body-m-size);
  color: var(--color-text-muted);
  cursor: pointer;
}
.beautify-actions input {
  accent-color: var(--color-primary);
}
.beautify-details {
  font-size: var(--type-body-s-size);
  color: var(--color-text-muted);
  line-height: 1.4;
  margin: calc(var(--space-2) + var(--space-1)) 0 0 calc(var(--space-1) * 13.5);
}
.beautify-locked #toolbarItems > :not(#beautifyButton),
.beautify-locked #formatMore {
  opacity: var(--state-disabled-opacity);
  pointer-events: none;
}
@keyframes beautify-border {
  to {
    background-position: 250% 0;
  }
}
@keyframes beautify-shimmer {
  to {
    background-position: -200% 0;
  }
}

/* Coremail compose · HarmonyOS PC */
#modal .modal,
.contact-compose-panel,
.smart-discard-dialog,
.quick-dialog {
  font-family: var(--font-sans);
  color: var(--color-text);
  border-radius: var(--radius-modal);
  box-shadow: var(--shadow-3);
}

#modal .modal:not(.maximized) {
  border-radius: var(--radius-5);
}

#modal .modal.maximized {
  border-radius: 0;
  box-shadow: none;
}

#modal .modal-title {
  height: var(--size-11);
  min-height: var(--size-11);
  padding: 0 var(--space-5) 0 var(--padding-modal-content-x);
  border-bottom: var(--writer-line) solid var(--color-border);
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-500);
}

#modal .compose-heading {
  gap: var(--space-3);
}

#modal .compose-sender-button {
  height: var(--size-8);
  font-size: var(--type-body-m-size);
  font-weight: var(--font-weight-400);
  color: var(--color-text-muted);
  border-radius: var(--radius-3);
  padding: 0 var(--space-3);
}

#modal .compose-window-controls {
  gap: var(--space-2);
}

#modal .compose-window-controls button,
#modal .toggle-fields {
  height: var(--size-8);
  width: var(--size-8);
  border-radius: var(--radius-3);
  color: var(--color-icon);
}

#modal .compose-actions {
  padding: var(--space-4) calc(var(--space-5) + var(--space-2)) var(--space-4)
    var(--padding-modal-content-x);
  min-height: var(--size-15);
  border-bottom: 0;
  gap: var(--gap-button-group);
}

#modal .compose-group {
  gap: var(--gap-button-group);
}

#modal
  :is(.compose-action.is-on, .compose-action[aria-expanded="true"], #composeMore[aria-expanded="true"]) {
  background: var(--color-brand-10);
  color: var(--color-primary);
}

#modal .recipient-chip {
  height: var(--height-tag);
  border-radius: var(--radius-tag);
  background: var(--state-layer-hover);
  font-size: var(--type-body-m-size);
}

#modal .recipient-chip-name {
  color: var(--color-text);
  font-size: var(--type-body-m-size);
}

#modal .recipient-chip-remove {
  color: var(--color-icon-muted);
}

#modal .recipient-chip:hover {
  background: var(--state-layer-pressed);
}

#modal #generateSubject,
#modal #aiWrite {
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  height: var(--size-8);
  gap: var(--space-2);
  padding: 0 var(--space-3);
  border-radius: var(--radius-3);
}

#modal :is(#generateSubject, #aiWrite) svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

#modal .editor-toolbar {
  padding: var(--space-2) var(--space-5);
  min-height: 49px;
  border-bottom-color: transparent;
}

#modal .field.subject-field,
#modal .field-summary {
  position: relative;
  border-bottom-color: transparent;
}

#modal .editor-toolbar::before,
#modal .field-summary::before {
  content: "";
  position: absolute;
  left: var(--size-7);
  right: var(--size-7);
  bottom: calc(-1 * var(--writer-line));
  height: var(--writer-line);
  background: var(--color-border);
  pointer-events: none;
}

#modal .toolbar-items {
  gap: var(--space-2);
}

#modal .format-sep {
  background: var(--color-divider);
  height: var(--size-5);
  margin: 0 var(--space-2);
}

#modal .editor-toolbar :is(.format-btn, .format-select, .icon-select, .toolbar-color) {
  height: var(--size-8);
  border-radius: var(--radius-button);
  color: var(--color-icon);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
}

#modal .editor-toolbar .format-btn {
  width: var(--size-8);
  min-width: var(--size-8);
  padding: 0;
}

#modal .editor-toolbar .format-select:not(.toolbar-menu) {
  padding-inline: var(--space-2);
  max-width: 104px;
}

#modal .editor-toolbar .format-btn svg,
#modal .editor-toolbar .icon-select > svg:not(.icon-select-arrow),
:is(#selectionToolbar, #imageToolbar, #tableToolbar) button > svg:not(.color-caret) {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

:is(#modal, #selectionToolbar, #tableToolbar) .color-text-control .color-main {
  top: var(--size-1);
}

:is(#modal, #selectionToolbar, #tableToolbar) .color-text-control.color-highlight .color-main {
  top: var(--size-2);
}

:is(#modal, #selectionToolbar, #tableToolbar) .color-text-control :is(i, .color-swatch) {
  top: calc(var(--space-1) * 9);
}

:is(#modal, #selectionToolbar, #tableToolbar) .color-text-control .color-caret {
  top: calc(var(--space-1) * 4.5);
}

#modal
  :is(
    .compose-window-controls button,
    .compose-sender-button,
    .toggle-fields,
    .format-btn,
    .format-select,
    .icon-select,
    #generateSubject,
    #aiWrite
  ):hover:not(:disabled),
:is(#selectionToolbar, #imageToolbar, #tableToolbar) :is(button, select, label):hover {
  background: var(--state-layer-hover);
}

#modal :is(.format-btn.active, .format-btn[aria-expanded="true"], .format-btn[aria-pressed="true"]),
:is(#selectionToolbar, #imageToolbar, #tableToolbar) button.active {
  background: var(--color-brand-10);
  color: var(--color-primary);
}

#modal #closeModal:hover {
  background: var(--color-danger);
  color: var(--color-text-inverse);
}

#modal :is(.format-btn, .toggle-fields, .compose-sender-button, .icon-select):active {
  background: var(--state-layer-pressed);
}

#modal :is(button, select):focus-visible {
  outline: var(--space-1) solid var(--color-focus-ring);
  outline-offset: calc(-1 * var(--space-1));
}

#modal .signature-menu {
  top: var(--size-12);
}

#modal .compose-sender-menu {
  top: var(--size-9);
  min-width: 244px;
}

#modal :is(.signature-menu, .compose-sender-menu, .compose-more-menu, .compose-importance-menu) {
  padding: var(--padding-popup-menu);
}

#modal :is(.signature-menu, .compose-sender-menu, .compose-more-menu) button {
  height: var(--height-menu-item);
  font: var(--font-weight-400) var(--type-body-l-size)/var(--line-height-24) var(--font-sans);
  color: var(--color-text);
  padding: 0 var(--padding-menu-item-x);
  border-radius: var(--radius-1);
}

#modal :is(.signature-menu, .compose-sender-menu, .compose-more-menu) button:hover {
  background: var(--state-layer-hover);
}

#modal :is(.signature-menu, .compose-sender-menu, .compose-more-menu) button[aria-checked="true"] {
  color: var(--color-primary);
}

body
  :is(
    .compose-sender-menu,
    .signature-menu,
    .compose-more-menu,
    .compose-importance-menu,
    .format-overflow,
    .recipient-suggestions,
    .quick-menu,
    .template-submenu,
    .smart-preset-menu,
    .smart-result-panel,
    .smart-adjust-menu,
    .smart-direction-submenu,
    .beautify-menu,
    .image-popup,
    .selection-toolbar,
    .image-toolbar,
    .table-toolbar,
    .find-panel
  ) {
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-2);
  font-family: var(--font-sans);
  color: var(--color-text);
}

body
  :is(
    .recipient-option,
    .quick-item,
    .smart-preset,
    .beautify-menu button,
    .template-submenu button,
    .smart-adjust-menu button,
    .image-popup button
  ) {
  border-radius: var(--radius-1);
}

body
  :is(
    .recipient-option,
    .quick-item,
    .smart-preset,
    .beautify-menu button,
    .template-submenu button,
    .smart-adjust-menu button,
    .image-popup button
  ):hover {
  background: var(--state-layer-hover);
}

body :is(.recipient-option, .quick-item, .smart-preset).active {
  background: var(--color-brand-10);
  color: var(--color-primary);
}

body :is(.quick-name, .recipient-name, .smart-preset-text) {
  font-size: var(--type-body-m-size);
  color: var(--color-text);
}

body :is(.recipient-email, .quick-sub, .quick-shortcut) {
  color: var(--color-text-muted);
}

body
  :is(
    .smart-result-actions,
    .smart-discard-actions,
    .beautify-actions,
    .quick-dialog-actions,
    .find-buttons,
    .image-crop-actions
  )
  button:not(.smart-feedback) {
  border-radius: var(--radius-3);
  font-family: var(--font-sans);
  font-size: var(--type-body-m-size);
  min-height: var(--size-8);
}

body
  :is(
    .smart-result-actions .smart-insert,
    .smart-discard-primary,
    .beautify-actions .beautify-apply,
    .quick-dialog-actions .quick-primary
  ) {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border: 0;
  padding-inline: var(--space-4);
}

body
  :is(
    .smart-result-actions .smart-insert,
    .smart-discard-primary,
    .beautify-actions .beautify-apply,
    .quick-dialog-actions .quick-primary
  ):hover {
  background: linear-gradient(var(--state-layer-hover), var(--state-layer-hover)), var(--color-primary);
}

body
  :is(.find-panel, .quick-dialog, .contact-compose-panel)
  input:not([type="checkbox"], [type="radio"], [type="file"], [type="color"]) {
  border: var(--writer-line) solid transparent;
  border-radius: var(--radius-3);
  background: var(--state-layer-hover);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  padding: 0 var(--space-3);
  min-height: var(--size-8);
  color: var(--color-text);
}

body :is(.find-panel, .quick-dialog, .contact-compose-panel) input:focus {
  outline: var(--space-1) solid var(--color-primary);
  outline-offset: calc(-1 * var(--space-1));
}

#compose {
  margin-block: calc(var(--space-1) * 1.5) calc(var(--space-1) * 2.5);
  min-height: var(--size-11);
  box-shadow: none;
}

#modal .editor-toolbar .format-select:not(.toolbar-menu) {
  min-width: 54px;
}

#modal .editor-toolbar .icon-select select {
  padding: 0;
  min-width: 0;
}

#modal .compose-more-menu {
  min-width: 208px;
}

#modal .compose-sender-menu button {
  font-size: var(--type-body-m-size);
}

#modal #sendMail:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: not-allowed;
}

#modal .editor-toolbar .format-btn:disabled {
  opacity: var(--state-disabled-opacity);
}

#modal .editor-toolbar .toolbar-items {
  padding-block: 0;
}

#modal .editor-toolbar :is(.format-btn, .icon-select, .toolbar-color) {
  width: var(--size-icon-button);
  min-width: var(--size-icon-button);
  height: var(--height-button);
  padding: 0;
}

#modal .editor-toolbar .format-btn svg,
#modal .editor-toolbar .icon-select > svg:not(.icon-select-arrow),
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color .color-main {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
}

#modal .editor-toolbar .format-btn :is(b, u, s, i) {
  font-size: var(--type-title-m-size);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-main {
  left: var(--space-1);
  top: var(--size-2);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control.color-highlight .color-main {
  top: var(--size-3);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-swatch {
  left: calc(var(--space-1) * 3.5);
  top: var(--size-8);
  width: 14px;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-caret {
  top: calc(var(--space-1) * 7.5);
  right: var(--space-1);
}

#modal .editor-toolbar .format-overflow {
  top: calc(100% + var(--size-1));
  max-height: 40vh;
  overflow-y: auto;
}

#modal .editor-toolbar .format-overflow {
  gap: var(--space-2);
}

#modal .editor-toolbar .toolbar-more-wrap {
  margin-left: var(--space-2);
}

#modal .compose-actions .compose-group {
  flex: none;
}

#modal .editor-toolbar .format-btn[hidden] {
  display: none;
}

#modal .editor-toolbar .format-select:not(.toolbar-menu):hover {
  background-color: var(--state-layer-hover);
}

#modal .editor-prompt {
  color: var(--color-text-subtle);
}

#smartWritePanel:not(.is-generating) {
  border-color: var(--color-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-2);
}

#smartWriteInput {
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-22) var(--font-sans);
  color: var(--color-text);
}

#smartWriteSend {
  border-radius: var(--radius-button);
}

#smartWriteSend:disabled {
  opacity: var(--state-disabled-opacity);
}

#smartResultPanel
  .smart-result-actions
  :is(#smartAdjust, #smartRegenerate, #smartInsertBelow, #smartTableAbove, #smartInsert) {
  padding: var(--space-2) var(--space-3);
  line-height: var(--line-height-20);
  height: var(--size-8);
}

#smartResultPanel :is(#smartAdjust, #smartRegenerate, #smartInsertBelow, #smartTableAbove) {
  background: var(--state-layer-hover);
  color: var(--color-text);
}

#smartResultPanel :is(#smartAdjust, #smartRegenerate, #smartInsertBelow, #smartTableAbove):hover {
  background: var(--state-layer-pressed);
}

#modal .compose-sender-menu {
  width: max-content;
  max-width: 360px;
}

#modal .recipient-editor {
  gap: var(--space-2);
}

#modal .field .recipient-chips {
  gap: var(--space-2);
}

#modal :is(.subject-ai, .toggle-fields, .compose-sender-button)[hidden] {
  display: none;
}

#modal #composeTemplate[hidden] {
  display: none;
}

#modal .recipient-chips:empty {
  display: none;
}

:is(body, #modal) .tui-titlebar__actions {
  display: grid;
  width: 120px;
  min-width: 120px;
  height: var(--size-11);
  margin-inline-start: auto;
  grid-template-columns: repeat(3, var(--size-11));
  align-items: center;
  flex: 0 0 120px;
  gap: 0;
}

:is(body, #modal) .tui-titlebar__actions .tui-titlebar__action {
  width: var(--size-11);
  height: var(--size-11);
  min-width: var(--size-11);
  padding: 0;
  color: var(--color-icon);
  border-radius: var(--radius-button);
  display: grid;
  place-items: center;
}

:is(body, #modal) .tui-titlebar__actions .tui-titlebar__action:hover {
  background: var(--state-layer-hover);
}

:is(body, #modal) .tui-titlebar__actions .tui-titlebar__action:active {
  background: var(--state-layer-pressed);
}

:is(body, #modal) .tui-titlebar__actions .tui-titlebar__action svg {
  display: block;
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke: none;
}

#modal .modal-title #closeModal:hover {
  background: var(--color-function-danger-100);
  color: var(--color-text-inverse);
}

#modal .modal-title #closeModal:active {
  background:
    linear-gradient(var(--state-layer-pressed), var(--state-layer-pressed)),
    var(--color-function-danger-100);
  color: var(--color-text-inverse);
}

:is(#modal, body) .tui-advanced-menu__panel:not(.format-options):not([hidden]) {
  display: grid;
  gap: var(--space-1);
  min-width: 220px;
  width: max-content;
  padding: var(--padding-popup-menu);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-4);
  background: linear-gradient(var(--color-neutral-light-10), var(--color-neutral-light-10))
    var(--color-neutral-light-60);
  -webkit-backdrop-filter: blur(120px);
  backdrop-filter: blur(120px);
  font: var(--font-weight-400) var(--type-body-l-size)/var(--line-height-24) var(--font-sans);
  color: var(--color-text);
}

:is(#modal, body) .tui-advanced-menu__panel:not(.format-options):not([hidden]) button {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--height-menu-item);
  width: 100%;
  padding: 0 var(--padding-menu-item-x);
  border: 0;
  border-radius: var(--radius-3);
  text-align: start;
  font: inherit;
  color: var(--color-text);
  background: transparent;
  white-space: nowrap;
}

:is(#modal, body)
  .tui-advanced-menu__panel:not(.format-options):not([hidden])
  button:is(:hover, :focus-visible, .highlight) {
  background: var(--state-layer-hover);
  outline: none;
}

:is(#modal, body) .tui-advanced-menu__panel:not(.format-options):not([hidden]) button:active {
  background: var(--state-layer-pressed);
}

:is(#modal, body)
  .tui-advanced-menu__panel:not(.format-options):not([hidden])
  button[aria-checked="true"] {
  color: var(--color-primary);
}

#modal .compose-more-menu {
  top: calc(100% + var(--size-1));
}

#modal .compose-importance-menu {
  top: calc(-1 * calc(var(--space-1) * 2.5));
}

#modal .compose-more-menu svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
}

#composeOptions {
  position: fixed;
  z-index: 100000;
  overflow: auto;
  overscroll-behavior: contain;
  max-width: calc(100vw - var(--size-5));
}

#composeOptions[hidden] {
  display: none;
}

#modal :is(#composeSenderMenu, #signatureMenu, .compose-more-menu) {
  top: calc(100% + var(--size-3));
}

#modal .compose-importance-menu {
  left: auto;
  right: calc(100% + var(--padding-popup-menu) + var(--writer-line) + var(--space-2));
}

#modal .compose-importance-menu:before {
  content: "";
  position: absolute;
  left: 100%;
  width: calc(var(--padding-popup-menu) + var(--writer-line) + var(--space-2));
  top: 0;
  height: 46px;
}

body .tui-advanced-menu__panel:not(.format-options) button,
body .tui-advanced-menu__panel:not(.format-options) button b {
  font-size: var(--type-body-l-size) !important;
  font-weight: var(--font-weight-500) !important;
}

.tui-advanced-menu__panel:not(.format-options) svg[data-icon="checkmark"] {
  width: var(--icon-size-lg) !important;
  height: var(--icon-size-lg) !important;
  display: block;
  flex: none;
  margin-left: auto;
}

#composeOptions button:disabled {
  opacity: var(--state-disabled-opacity);
  cursor: default;
}

#imageToolbar #imageAI,
#imageToolbar #imageAI + .selection-divider,
#imageToolbar #imageCompress,
#tableToolbar #tableAI,
#tableToolbar #tableAI + .selection-divider {
  display: none !important;
}

#modal .modal-title {
  height: var(--size-11);
  flex: 0 0 var(--size-11);
  padding: 0 var(--space-5) 0 var(--padding-modal-content-x);
  border-bottom: none;
  position: relative;
  box-shadow: none;
  align-items: center;
  gap: var(--space-6);
  overflow: visible;
}

#modal .modal-title::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: var(--writer-line);
  background: var(--color-divider);
  transform-origin: bottom;
  transform: scaleY(0.5);
  pointer-events: none;
}

#modal .modal-title.multi {
  padding-left: var(--space-5);
}

#modal .modal-title .compose-heading {
  flex: 1;
  min-width: 0;
  gap: 0;
}

#modal .modal-title .compose-sender-wrap {
  display: flex;
  max-width: 220px;
  flex: 0 1 auto;
  align-items: center;
}

#modal .modal-title:not(.multi) :is(.compose-sender-wrap, .mail-title-divider) {
  display: none;
}

#modal .mail-title-divider {
  height: var(--size-5);
  flex: 0 0 var(--writer-line);
  background: var(--color-neutral-dark-10);
  margin: 0 var(--space-5) 0 var(--space-3);
}

#modal #composeSenderButton {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: max-content;
  max-width: 220px;
  min-width: 0;
  height: var(--size-8);
  padding: 0 var(--space-2) 0 var(--space-3);
  border-radius: var(--radius-1);
  gap: 0;
  background: transparent;
  color: var(--color-text-muted);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  white-space: nowrap;
}

#modal #composeSenderButton:hover {
  background: var(--state-layer-hover);
}

#modal #composeSenderButton:active {
  background: var(--state-layer-pressed);
}

#modal #composeSenderButton #composeSender {
  font: inherit;
  color: var(--color-text);
  min-width: 0;
  max-width: none;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

#modal #composeSenderButton svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  margin: 0 0 0 var(--space-2);
  color: var(--color-text);
  flex: none;
}

#modal #composeSenderMenu {
  top: calc(100% + var(--size-3));
  max-height: 344px;
  overflow: auto;
  overscroll-behavior: contain;
  grid-auto-rows: var(--size-11);
  z-index: 100;
}

#modal #composeSenderMenu button {
  min-width: 0;
}

#modal #composeSenderMenu button b {
  font-weight: var(--font-weight-400);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#modal #modalTitle {
  font: var(--font-weight-500) var(--type-body-l-size)/var(--line-height-22) var(--font-sans);
  color: var(--color-text);
  min-width: 0;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

#modal #autoSavedAt {
  margin-left: var(--space-3);
  white-space: nowrap;
  flex: none;
  color: var(--color-text-muted);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
}

#modal #autoSavedAt:empty {
  display: none;
}

#modal .modal-title .compose-window-controls {
  width: 112px;
  min-width: 112px;
  flex: 0 0 112px;
  grid-template-columns: repeat(3, var(--size-9));
  grid-template-rows: var(--size-9);
  align-self: center;
  gap: var(--space-3);
  height: var(--size-9);
  margin-block: var(--space-2);
  padding: 0;
}

#modal .modal-title .compose-window-controls button.tui-titlebar__action {
  box-sizing: border-box;
  width: var(--size-9);
  min-width: var(--size-9);
  max-width: var(--size-9);
  height: var(--size-9);
  min-height: var(--size-9);
  max-height: var(--size-9);
  margin: 0;
  border: 0;
  border-radius: var(--radius-3);
  display: grid;
  place-items: center;
  padding: 0;
  line-height: 0;
}

#modal .modal-title .compose-window-controls button.tui-titlebar__action :is(svg, [data-slot="icon"]) {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  display: block;
}

#accountTest {
  display: flex;
  margin: calc(var(--space-1) * 1.5) var(--writer-line);
  background: var(--color-surface-muted);
  border-radius: var(--radius-3);
  padding: calc(var(--space-1) * 1.5);
}

#accountTest button {
  justify-content: center;
  background: transparent;
  padding: calc(var(--space-1) * 3.5) 0;
  font-size: var(--type-body-m-size);
  white-space: nowrap;
}

#accountTest button:hover {
  background: var(--state-layer-hover);
}

#accountTest button[aria-pressed="true"] {
  background: var(--color-surface-raised);
  color: var(--color-text-brand);
  font-weight: var(--font-weight-500);
  box-shadow: var(--shadow-3);
}

#modal .modal .compose-actions {
  padding: var(--space-4) var(--space-5);
  gap: var(--gap-button-group);
  flex-shrink: 0;
  height: auto;
}

#modal .modal .compose-actions .compose-group {
  gap: var(--gap-button-group);
}

#modal .compose-actions .compose-group:last-child {
  margin-left: auto;
}

#modal .modal .compose-actions .compose-action[hidden],
#modal #composeFields .field[hidden] {
  display: none !important;
}

#modal .compose-more-wrap,
#modal .signature-wrap {
  display: flex;
  height: var(--size-11);
}

#modal .modal .compose-actions #composeMore svg.mail-glyph,
#modal .compose-actions svg.mail-glyph,
#composeOptions svg.mail-glyph,
#modal #composeSenderMenu svg.mail-glyph {
  display: block;
  flex: none;
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke: currentColor;
  stroke-width: 1.5;
  fill: none;
}

#modal .modal .compose-actions svg.mail-glyph:is(.chevron-down, .sub-caret) {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

#modal #composeImportanceMenu {
  min-width: 152px;
  width: 152px;
  z-index: 101;
}

#modal #composeImportanceMenu button[aria-checked="false"] svg {
  visibility: hidden;
}

#modal #composeImportanceMenu button svg {
  margin-left: auto;
}

#modal #composeMoreMenu {
  left: auto;
  right: 0;
  overflow: visible;
  z-index: 100;
}

#modal #composeImportanceAction .sub-caret {
  order: 1;
  margin-left: auto;
  margin-right: 0;
}

#modal .modal #composeMore > svg,
#modal .modal #saveDraft > svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke: none;
}

#modal #composeSenderButton svg,
#modal .modal .compose-actions button > svg.chevron-down {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke-width: 1.5;
  flex: none;
}

#modal #signatureMenu:not([hidden]) {
  display: grid;
  grid-template-rows: var(--size-11) var(--size-11) auto var(--size-11);
}

#modal #signatureMenu button {
  justify-content: space-between;
}

#modal #signatureMenu .signature-divider {
  margin: var(--space-2) var(--space-4);
  background: var(--color-neutral-dark-15);
}

#signatureFallback {
  padding: 0;
  border: 0;
  width: min(var(--width-modal-lg), 92vw);
  height: min(520px, 85vh);
  border-radius: var(--radius-5);
}

#signatureFallback::backdrop {
  background: var(--color-neutral-dark-20);
}

#signatureFallback iframe {
  border: 0;
  width: 100%;
  height: 100%;
}

#modal .modal button > svg.hm-arrow.sub-caret {
  width: var(--icon-size-lg) !important;
  height: var(--icon-size-lg) !important;
  flex: none;
  display: block;
}

#modal .modal button > svg.hm-arrow.chevron-down {
  width: var(--icon-size-sm) !important;
  height: var(--icon-size-sm) !important;
  flex: none;
  display: block;
}

#modal .modal #composeSenderButton[aria-expanded="true"] .hm-arrow {
  transform: none;
}

#modal .modal :is(button:not(.toggle-fields), select)[aria-expanded="true"]:not(:disabled) {
  background: var(--color-neutral-dark-10) !important;
  box-shadow: none !important;
}

#modal .modal .compose-actions {
  padding-bottom: var(--space-3);
  min-height: 60px;
}

#modal #composeFields,
#modal #fieldSummary {
  flex: none;
}

#modal #composeFields .open-book,
#modal .modal .toggle-fields,
#modal #mailPriority {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size-icon-button);
  height: var(--height-button);
  padding: 0;
  border: none;
  background: transparent;
  color: var(--color-text);
  border-radius: var(--radius-3);
  cursor: pointer;
}

#modal #composeFields .open-book {
  color: var(--color-text-brand);
  display: none;
}

#modal #composeFields .field:has(input:focus) .open-book {
  display: inline-flex;
}

#modal #composeFields .open-book svg,
#modal #collapseFields svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
}

#modal #fieldSummary #summaryText {
  min-width: 0;
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  color: var(--color-text-muted);
}

#modal #expandFields .expand-tile {
  display: grid;
  place-items: center;
  width: var(--size-7);
  height: var(--size-7);
  border-radius: var(--radius-1);
  background: var(--color-primary);
}

#modal #expandFields svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

#modal #mailPriority {
  width: auto;
  padding: 0 var(--space-3);
  gap: var(--space-2);
  font: var(--font-weight-400) var(--type-body-l-size)/var(--line-height-24) var(--font-sans);
  color: var(--color-text-muted);
  white-space: nowrap;
}

#modal #composeFields .open-book:hover,
#modal #mailPriority:hover,
#modal .modal .toggle-fields:hover {
  background: var(--state-layer-hover);
}

#modal #composeFields .open-book:active,
#modal #mailPriority:active,
#modal .modal .toggle-fields:active {
  background: var(--state-layer-pressed);
}

#mailBookResults {
  overflow: auto;
  max-height: 42vh;
}

#mailBookResults button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  width: 100%;
  border-radius: var(--radius-3);
  padding: var(--space-3) var(--space-4);
  font-size: var(--type-body-l-size);
}

#mailBookResults button:hover {
  background: var(--state-layer-hover);
}

#mailBookResults small {
  color: var(--color-text-muted);
}

#modal #composeFields .subject-ai-wrap {
  display: none !important;
}

#modal #mailPriority,
#modal #mailPriority span {
  font-weight: var(--font-weight-400);
}

body .recipient-suggestions:not([hidden]) {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 320px;
  height: 580px;
  max-height: none;
  overflow: hidden;
  border: none;
  padding: var(--padding-popup-menu);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-2);
  font-family: var(--font-sans);
}

.recipient-suggestions .recent-title {
  display: flex;
  align-items: end;
  flex: none;
  height: var(--size-11);
  padding: 0 var(--space-4) var(--space-3);
  font: var(--font-weight-500) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  color: var(--color-text-muted);
}

.recipient-scroll {
  overflow: auto;
  flex: 1;
  min-height: 0;
  overscroll-behavior: contain;
  scrollbar-width: none;
}

.recipient-scroll::-webkit-scrollbar {
  display: none;
}

.recipient-scroll .recipient-empty {
  box-sizing: border-box;
  height: 100%;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 0 var(--space-4);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  color: var(--color-text-muted);
}

.recent-row {
  position: relative;
  height: var(--size-16);
}

.recent-row + .recent-row {
  margin-top: var(--space-1);
}

.recent-row .recipient-option {
  box-sizing: border-box;
}

.recent-row:has(.remove-recent) .recipient-option {
  padding-right: calc(var(--space-1) * 22);
}

.recent-row:hover .recipient-option:not(.active) {
  background: var(--state-layer-hover);
}

.recent-row .remove-recent {
  position: absolute;
  top: var(--size-7);
  right: var(--size-4);
  width: var(--size-7);
  height: var(--size-7);
  padding: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-1);
  color: var(--color-text-muted);
  visibility: hidden;
}

.recent-row:hover .remove-recent,
.recent-row:focus-within .remove-recent {
  visibility: visible;
}

.remove-recent:hover {
  background: var(--state-layer-hover);
}

.remove-recent svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

.recipient-suggestions .float-thumb {
  position: absolute;
  right: 0;
  width: var(--size-1);
  background: var(--color-neutral-dark-30);
  border-radius: var(--radius-1);
  opacity: 0;
  pointer-events: none;
  touch-action: none;
}

.recipient-suggestions:hover .float-thumb,
.recipient-suggestions .float-thumb.dragging {
  opacity: 1;
  pointer-events: auto;
}

.recipient-scroll .recipient-avatar svg {
  width: var(--size-11);
  height: var(--size-11);
  stroke: none;
  fill: none;
  border-radius: 50%;
}

#modal #composeFields input.draw-caret:focus {
  caret-color: transparent;
  background-image: linear-gradient(var(--color-primary), var(--color-primary));
  background-repeat: no-repeat;
  background-position: var(--cursor-x) center;
  background-origin: border-box;
  animation: mailCaret 1.1s steps(1) infinite;
}

@keyframes mailCaret {
  0%,
  100% {
    background-size: 1.5px var(--size-6);
  }
  50% {
    background-size: 0 var(--size-6);
  }
}

.recipient-suggestions .recipient-scroll .recipient-option.active {
  background: var(--color-brand-10);
}

.recipient-suggestions .book-footer::before {
  content: "";
  position: absolute;
  top: calc(-1 * calc(var(--space-1) * 2.5));
  left: calc(-1 * var(--size-1));
  right: calc(-1 * var(--size-1));
  height: var(--writer-line);
  transform-origin: bottom;
  transform: scaleY(0.5);
  background: var(--color-neutral-dark-10);
  pointer-events: none;
}

.recipient-scroll .recipient-option {
  height: var(--size-16);
  border-radius: var(--radius-1);
  padding: 0 var(--padding-menu-item-x);
  gap: var(--space-4);
}

.recipient-scroll .recipient-avatar {
  width: var(--size-11);
  height: var(--size-11);
  font-size: var(--type-body-l-size);
}

.recipient-scroll .recipient-detail {
  display: grid;
  gap: var(--space-1);
}

.recipient-scroll .recipient-detail .recipient-name {
  font: var(--font-weight-500) var(--type-body-l-size)/var(--line-height-22) var(--font-sans);
  color: var(--color-text);
}

.recipient-scroll .recipient-detail .recipient-email {
  font: var(--font-weight-400) var(--type-body-s-size)/var(--line-height-16) var(--font-sans);
  color: var(--color-text-muted);
  margin: 0;
  white-space: nowrap;
}

.recipient-suggestions .book-footer {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 var(--space-4);
  box-sizing: border-box;
  border-radius: var(--radius-1);
  width: 100%;
  gap: var(--space-3);
  flex: none;
  position: relative;
  overflow: visible;
  margin-top: calc(var(--space-1) * 2.5);
  height: var(--size-11);
  font: var(--font-weight-500) var(--type-body-l-size)/var(--line-height-24) var(--font-sans);
  color: var(--color-text);
  box-shadow: none;
}

.book-footer:hover {
  background: var(--state-layer-hover);
}

.recipient-suggestions .book-footer svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  color: inherit;
}

body .address-popup {
  position: fixed;
  z-index: 96;
  padding: calc(var(--space-3) + var(--space-1)) calc(var(--space-1) * 7);
  max-width: 340px;
  width: max-content;
  overflow-wrap: anywhere;
  color: var(--color-text);
  font: var(--font-weight-400) var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
  border-radius: var(--radius-3);
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-3);
}

.address-popup.tip:not([hidden]) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}

.address-popup.tip .tip-sub {
  color: var(--color-text-subtle);
}

.address-popup.tip {
  line-height: normal;
  pointer-events: none;
  text-align: left;
  box-sizing: border-box;
  padding: var(--space-3);
  width: max-content;
  max-width: calc(100vw - var(--size-5));
  height: auto;
}

.address-popup .secondary {
  color: var(--color-text-subtle);
  margin-top: var(--space-1);
}

.address-popup .address-heading {
  font-weight: var(--font-weight-500);
  margin-bottom: calc(var(--space-2) + var(--space-1));
}

.address-popup[hidden] {
  display: none;
}

#modal #composeFields {
  max-height: max(192px, calc(100% - 240px));
  overflow-y: auto;
  scrollbar-width: thin;
}

#modal #composeFields .recipient-editor {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  align-items: center;
  gap: var(--space-3);
  margin: 0;
  max-height: calc(5 * var(--height-tag) + 4 * var(--size-3));
  overflow: hidden auto;
  scrollbar-width: thin;
  scrollbar-color: var(--color-neutral-dark-20) transparent;
}

#modal #composeFields .recipient-editor::-webkit-scrollbar {
  display: block;
  width: var(--size-1);
}

#modal #composeFields .recipient-editor::-webkit-scrollbar-thumb {
  background: var(--color-neutral-dark-20);
  border-radius: var(--radius-1);
}

#modal #composeFields .recipient-chips {
  display: contents;
}

/* The recipient row already shows focus with its underline. */
#modal #composeFields .recipient-editor input:focus-visible {
  outline: none;
}

#modal #composeFields .recipient-editor input {
  height: var(--height-tag);
  min-width: var(--size-9);
  flex: 1 1 var(--size-9);
  padding: 0;
}

#modal #subjectInput {
  white-space: nowrap;
  overflow-x: auto;
  min-width: 0;
}

#modal #bodyInput {
  font-family: var(--font-sans);
  font-size: var(--type-body-l-size);
}

#modal #toolbarItems {
  gap: var(--space-2);
}

#modal
  .editor-toolbar
  :is(.format-btn, .icon-select, .toolbar-color)
  > svg:not(.icon-select-arrow, .color-caret) {
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  flex: none;
  margin: 0;
}

#modal .editor-toolbar [data-command="bold"] svg.tool-vector {
  stroke-width: 2;
}

#modal
  .editor-toolbar
  :is([data-command="underline"], [data-command="italic"], [data-command="strikeThrough"])
  svg.tool-vector {
  stroke-width: 2;
}

#modal
  .editor-toolbar
  .toolbar-color.color-text-control:is(.font-color-control, .highlight-color-control)
  .color-main {
  top: var(--size-3);
  left: var(--space-1);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-swatch {
  top: var(--size-8);
  left: calc(var(--space-1) * 2.5);
  width: 18px;
  height: 3px;
  border-radius: var(--radius-1);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-caret {
  width: var(--icon-size-xs);
  height: var(--icon-size-xs);
  right: var(--writer-line);
  top: calc(var(--space-1) * 7);
}

#modal .editor-toolbar .script-tools {
  border-radius: var(--radius-2);
  display: inline-flex;
  align-items: center;
  flex: none;
  height: var(--size-11);
  width: var(--size-14);
}

#modal .editor-toolbar #scriptApply {
  width: var(--size-11);
  min-width: var(--size-11);
}

.script-pick {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--size-5);
  height: var(--size-11);
  border-radius: var(--radius-1);
}

.script-pick:hover,
.script-pick:focus-within {
  background: var(--state-layer-hover);
}

.script-pick svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#scriptChoice {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

#modal .editor-toolbar :is(.icon-select, .toolbar-color, .script-tools) {
  width: var(--size-14);
  min-width: var(--size-14);
  flex: none;
  height: var(--size-11);
  gap: 0;
}

#modal .editor-toolbar .icon-select > svg:first-child {
  position: absolute;
  left: var(--size-3);
  top: var(--size-3);
}

#modal .editor-toolbar .icon-select > .icon-select-arrow,
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .color-caret {
  position: absolute;
  inset: 50% 0 auto auto;
  transform: translateY(-50%);
  display: block;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  pointer-events: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-linecap: round;
  fill: none;
  opacity: 1;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control {
  background: transparent;
  display: block;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color .apply-color {
  display: block;
  position: relative;
  width: var(--size-icon-button);
  height: var(--height-button);
  border-radius: var(--radius-3);
  border: 0;
  cursor: pointer;
  color: inherit;
  background: transparent;
  padding: 0;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .apply-color svg.color-main {
  top: var(--size-3);
  left: var(--size-3);
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke: currentColor;
  stroke-width: 1.75;
  fill: none;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color .apply-color .color-swatch {
  left: calc(var(--space-1) * 5.5);
  top: var(--size-8);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control input[type="color"] {
  inset: 0 0 auto auto;
  margin: 0;
  width: var(--size-5);
  height: var(--height-input);
  opacity: 0;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color::after {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  width: var(--size-5);
  height: var(--size-11);
  pointer-events: none;
  border-radius: var(--radius-1);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color:has(input:focus-visible)::after {
  outline: var(--space-1) solid var(--color-focus-ring);
}

#modal .editor-toolbar {
  position: relative;
  z-index: 15;
  overflow: visible;
}

#modal #formatOverflow[hidden],
#modal #scriptOptions[hidden] {
  display: none;
}

#modal #formatOverflow:not([hidden]) {
  display: flex;
  z-index: 16;
}

#modal .modal-title:has(#composeSenderMenu:not([hidden])),
#modal .compose-actions:has(:is(#signatureMenu, #composeMoreMenu, #composeImportanceMenu):not([hidden])) {
  position: relative;
  overflow: visible;
  z-index: 80;
}

#modal #signatureMenu {
  left: auto;
  right: 0;
  z-index: 100;
}

/* Keep the parent blur off the submenu's ancestor. */
#modal #composeMoreMenu:not([hidden]) {
  background: transparent;
  border-color: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

#modal #composeMoreMenu:not([hidden])::before,
#modal #composeImportanceMenu:not([hidden]) {
  background: linear-gradient(var(--color-neutral-light-10), var(--color-neutral-light-10))
    var(--color-neutral-light-60);
  -webkit-backdrop-filter: blur(120px);
  backdrop-filter: blur(120px);
}

#modal #composeMoreMenu:not([hidden])::before {
  content: "";
  position: absolute;
  inset: calc(-1 * var(--writer-line));
  z-index: -1;
  pointer-events: none;
  border: var(--writer-line) solid var(--color-border);
  border-radius: inherit;
}

#modal #formatBrush > svg {
  transform: scaleY(-1);
}

#modal .editor-toolbar #scriptApply {
  display: grid;
  place-items: center;
  flex: 0 0 var(--size-11);
  height: var(--size-11);
  border-radius: var(--radius-3);
}

#modal .editor-toolbar #scriptApply > svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke-width: 1.8;
}

#modal .editor-toolbar .script-pick {
  flex: 0 0 var(--size-5);
  height: var(--size-11);
}

#modal .editor-toolbar #scriptChoice {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  border: 0;
  width: var(--size-5);
  min-width: var(--size-5);
  height: var(--size-11);
}

#modal .editor-toolbar .script-pick:has(:focus-visible) {
  outline: var(--space-1) solid var(--color-focus-ring);
}

/* Include the flex gap in the 8px on each side. */
#modal #toolbarItems > .format-sep {
  margin-inline: var(--space-2);
}

#modal #formatOverflow > .format-sep {
  margin-inline: var(--space-2);
}

:is(.selection-toolbar, .image-toolbar, .table-toolbar) > .format-sep {
  margin-inline: calc(var(--space-2) + var(--space-1));
}

#composeFields .tui-chip__label {
  min-width: 0;
  max-width: 290px;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

#composeFields .tui-chip__label:focus-visible {
  outline: var(--space-1) solid var(--color-focus-ring);
}

#composeFields .tui-chip__leading svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
}

#composeFields .tui-chip[data-kind="outside"] {
  background: var(--color-function-success-20);
  --tag-icon: var(--color-success);
}

#composeFields .tui-chip[data-kind="bad"] {
  background: var(--color-danger-subtle);
  --tag-icon: var(--color-danger);
}

#composeFields .tui-chip__leading {
  color: var(--tag-icon);
}

#composeFields .tui-chip:is([data-kind="outside"], [data-kind="bad"]):hover {
  box-shadow: inset 0 0 0 var(--size-11) var(--state-layer-hover);
}

#composeFields .tui-chip.selected {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  --tag-icon: var(--color-white);
}

#composeFields .tui-chip__close:hover {
  background: var(--state-layer-hover);
  border-radius: var(--radius-1);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) :is(.toolbar-color.color-text-control, .script-tools) {
  position: relative;
  box-sizing: border-box;
  flex: 0 0 var(--size-14);
  width: var(--size-14);
  height: var(--size-11);
  padding: 0;
  border: 0;
  border-radius: var(--radius-3);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .apply-color {
  position: absolute;
  inset: 0 auto auto 0;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  width: var(--size-icon-button);
  height: var(--height-button);
  border-radius: var(--radius-3);
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .apply-color svg.color-main {
  inset: var(--space-3) auto auto var(--space-3);
  margin: 0;
  pointer-events: none;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control .apply-color .color-swatch {
  inset: calc(var(--space-6) + var(--space-2)) auto auto calc(var(--space-1) * 5.5);
  margin: 0;
  pointer-events: none;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control::after,
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .toolbar-color.color-text-control input[type="color"],
#modal .editor-toolbar .script-tools .script-pick,
#modal .editor-toolbar .script-tools #scriptChoice {
  border-radius: var(--radius-3);
}

#recipientAlert {
  margin: var(--space-2) var(--space-5) 0;
  flex: none;
}

#recipientAlert[hidden] {
  display: none;
}

#recipientAlert .tui-alert__message {
  overflow-wrap: anywhere;
  padding: var(--space-3) 0;
  max-height: 76px;
  overflow: auto;
}

.recipient-scroll .tui-avatar {
  font-size: var(--type-body-l-size);
  font-weight: var(--font-weight-500);
}

.recipient-scroll .tui-avatar img {
  width: var(--size-11);
  height: var(--size-11);
  object-fit: cover;
  display: block;
}

#draftDialog {
  padding: 0;
  border: 0;
  border-radius: var(--radius-5);
  box-shadow: var(--shadow-3);
  max-width: 96vw;
  max-height: 94vh;
}

#draftDialog::backdrop {
  background: var(--color-overlay);
}

#savedTip {
  transform: translateX(-50%);
  white-space: nowrap;
  z-index: 100005;
}

#savedTip[hidden],
#mailPicker[hidden],
#mailPicker [hidden] {
  display: none !important;
}

#mailPicker {
  position: fixed;
  z-index: 100003;
  width: 348px;
  min-width: 0;
  max-width: calc(100vw - var(--size-5));
  min-height: 0;
  max-height: calc(100vh - var(--size-5));
  overflow: auto;
  overscroll-behavior: contain;
  background: var(--color-surface-raised);
  border-radius: var(--radius-5);
  box-shadow: var(--shadow-3);
  padding: var(--space-5);
  gap: var(--space-4);
  font: var(--type-body-m-size)/var(--line-height-20) var(--font-sans);
}

#mailPicker .cards {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: calc(var(--space-2) + var(--space-1));
}

#mailPicker .cards button,
#mailPicker .tui-color-picker__favorite {
  height: var(--size-8);
  width: var(--size-8);
  border-radius: var(--radius-2);
  border: var(--writer-line) solid var(--color-neutral-dark-05);
}

#mailPicker [aria-pressed="true"] {
  outline: var(--space-1) solid var(--color-focus-ring);
  outline-offset: var(--writer-line);
}

#mailPicker canvas {
  justify-self: center;
  touch-action: none;
  border-radius: 50%;
  cursor: crosshair;
}

#mailPicker input[type="range"]::-webkit-slider-runnable-track {
  background: transparent;
}

#mailPicker input[type="range"]::-moz-range-track {
  background: transparent;
}

#mailPicker input[type="range"] {
  border-radius: var(--radius-5);
  cursor: pointer;
}

#mailPicker .tui-color-picker__eyedropper svg {
  width: 22px;
  height: 22px;
  fill: currentColor;
}

:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar, #imageToolbar) svg {
  stroke-width: 1.5 !important;
}

:is(#modal .editor-toolbar, #selectionToolbar) [data-command="bold"] svg {
  stroke-width: 2 !important;
}

#modal .editor-toolbar #toolbarItems,
#modal .editor-toolbar #insertItems {
  display: flex;
  align-items: center;
  flex: none;
  gap: var(--space-2);
  overflow: visible;
}

#modal .editor-toolbar #toolbarItems:empty {
  display: none;
}

#modal .editor-toolbar #insertDivider {
  margin: 0 var(--space-3);
}

#modal .editor-toolbar .toolbar-more-wrap {
  margin: 0 0 0 var(--space-2);
}

#modal .editor-toolbar #toolbarItems:empty + .toolbar-more-wrap {
  margin-left: 0;
}

#modal .editor-toolbar .format-overflow {
  box-sizing: border-box;
  z-index: 16;
  max-width: calc(100vw - var(--size-5));
  max-height: 40vh;
  overflow: auto;
  overscroll-behavior: contain;
}

#modal .editor-toolbar .format-overflow {
  flex-flow: row nowrap;
  white-space: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

#modal .editor-toolbar .format-overflow > * {
  flex-shrink: 0;
}

#modal .editor-toolbar .format-overflow > .format-sep:first-child,
#modal .editor-toolbar .format-overflow > .format-sep:last-child {
  display: none;
}

.beautify-locked #insertItems,
.beautify-locked #insertMore {
  opacity: var(--state-disabled-opacity);
  pointer-events: none;
}

#modal .editor-toolbar #beautifyButton svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  display: block;
  margin: 0;
}

#modal .modal {
  position: relative;
  min-height: min(490px, 100vh);
}

#modal .modal.custom-size:not(.maximized) {
  position: absolute;
  left: var(--frame-left);
  top: var(--frame-top);
  width: var(--frame-width);
  height: var(--frame-height);
  max-width: 100vw;
  max-height: 100vh;
}

#modal .modal.resizing {
  user-select: none;
  transition: none;
}

#modal .frame-grip {
  position: absolute;
  z-index: 150;
  touch-action: none;
  user-select: none;
}

#modal .maximized .frame-grip {
  display: none;
}

.grip-n,
.grip-s {
  height: var(--size-2);
  left: calc(var(--space-1) * 7);
  right: calc(var(--space-1) * 7);
}

.grip-e,
.grip-w {
  width: var(--size-2);
  top: calc(var(--space-1) * 7);
  bottom: calc(var(--space-1) * 7);
}

.grip-ne,
.grip-nw,
.grip-se,
.grip-sw {
  width: 14px;
  height: 14px;
}

.grip-n,
.grip-ne,
.grip-nw {
  top: 0;
}

.grip-s,
.grip-se,
.grip-sw {
  bottom: 0;
}

.grip-e,
.grip-ne,
.grip-se {
  right: 0;
}

.grip-w,
.grip-nw,
.grip-sw {
  left: 0;
}

#modal .editor-toolbar #toolbarItems > .format-sep {
  flex: 0 0 var(--writer-line);
  margin-inline: var(--space-2);
}

#modal .modal:not(.maximized) {
  min-width: min(812px, 100vw);
}

#modal .modal .compose-actions {
  flex-wrap: nowrap;
}

#modal .compose-actions > .compose-group {
  width: max-content;
}

#modal .modal #composeMoreMenu :is(#checkRecipients, #signature) {
  width: 100%;
  justify-content: flex-start;
  gap: var(--space-3);
  padding: 0 var(--space-4);
  border-radius: var(--radius-3);
  background: transparent;
}

#modal #composeMoreMenu .signature-wrap {
  width: 100%;
}

#modal .modal #composeMoreMenu #signature > [data-slot="trigger"] {
  margin-left: auto;
  transform: rotate(-90deg);
  width: var(--size-5);
  height: var(--size-5);
}

#modal #composeMoreMenu #signatureMenu {
  top: calc(-1 * calc(var(--space-1) * 2.5));
  right: calc(100% + var(--size-3));
  left: auto;
  z-index: 101;
}

#modal #composeMoreMenu #signatureMenu::before {
  content: "";
  position: absolute;
  left: 100%;
  width: 10px;
  top: 0;
  height: var(--size-13);
}

@media (max-width: 700px) {
  #modal .modal .compose-actions .compose-group:first-child .compose-action {
    flex: 1 1 auto;
    width: auto;
    min-width: 0;
  }
  #modal .compose-actions > .compose-group:first-child {
    flex: 1;
    min-width: 0;
  }
}

#localFormatFloat {
  z-index: 100010;
  width: min(364px, calc(100vw - var(--size-7)));
  font-family: var(--font-sans);
}

#localFormatFloat.generating {
  width: min(300px, calc(100vw - var(--size-7)));
}

#localFormatFloat .local-spark,
#localFormatFloat .local-spark svg {
  display: block;
  width: 22px;
  height: 22px;
}

#localFormatFloat .beautify-message,
#localFormatFloat button,
#localFormatFloat label {
  font-size: var(--type-body-m-size);
}

#localFormatFloat .beautify-actions {
  margin-top: calc(var(--space-3) + var(--space-1));
}

#localFormatFloat .beautify-actions button {
  height: var(--size-9);
  padding: 0 calc(var(--space-1) * 7);
  border-radius: var(--radius-3);
}

#localFormatFloat .beautify-top button {
  color: var(--color-primary);
}

#localFormatFloat .beautify-actions input {
  width: var(--size-5);
  height: var(--size-5);
  margin: 0;
}

#localFormatFloat .beautify-apply {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

#localFormatFloat .beautify-apply:hover {
  background: var(--color-primary);
}

#localFormatFloat[hidden],
#modal .lf-hidden,
#modal .local-working #editorPrompt {
  display: none !important;
}

#localPreview {
  cursor: default;
  user-select: none;
}

#modal .local-working {
  overflow-anchor: none;
}

#smartPresetMenu [data-local-kind] .smart-preset-icon {
  color: var(--color-text-brand);
  background: var(--color-surface);
}

#smartPresetMenu [data-local-kind] svg {
  width: 19px;
  height: 19px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#smartPresetMenu [data-local-kind] .smart-preset-text small {
  display: block;
  line-height: var(--line-height-16);
  color: var(--color-text-muted);
  font-size: var(--type-body-s-size);
}

#smartPresetMenu [data-local-kind] {
  min-height: 52px;
}

#modal .editor-toolbar #beautifyButton {
  display: inline-flex;
  align-items: center;
  width: var(--size-14);
  min-width: var(--size-14);
  height: var(--size-11);
  flex: none;
  gap: 0;
  border-radius: var(--radius-3);
  color: var(--color-text);
}

#beautifyButton button {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--height-button);
  padding: 0;
  border: 0;
  border-radius: var(--radius-3);
  background: transparent;
  color: inherit;
  font: var(--font-weight-500) var(--type-body-l-size)/var(--line-height-24) var(--font-sans);
  cursor: pointer;
}

#beautifyButton.off {
  opacity: var(--state-disabled-opacity);
}

#beautifyButton.off button {
  cursor: default;
}

#beautifyButton:not(.off):hover,
#beautifyButton button:enabled:hover,
#beautifyButton button[aria-expanded="true"] {
  background: var(--state-layer-hover);
}

#modal .editor-toolbar #gDefault {
  width: var(--size-11);
  min-width: var(--size-11);
  flex: none;
}

#modal .editor-toolbar #gArrow {
  width: var(--size-5);
  min-width: var(--size-5);
  flex: none;
}

#modal .editor-toolbar #gArrow svg {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
}

#modal .editor-toolbar #gDefault svg {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  stroke: currentColor;
  fill: none;
}

#beautifyButton:has([aria-expanded="true"]),
#beautifyButton button:enabled:active {
  background: var(--color-surface-muted);
}

body .beautify-menu {
  z-index: 100011;
  max-height: calc(100vh - var(--size-5));
  overflow: auto;
}

body .beautify-menu button[role="menuitemradio"] {
  position: relative;
  padding-right: calc(var(--space-1) * 15);
}

body .beautify-menu button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  top: calc(50% - var(--size-2));
  right: calc(var(--space-1) * 6.5);
  width: 5px;
  height: 10px;
  border: solid var(--color-primary);
  border-width: 0 1.6px 1.6px 0;
  transform: rotate(45deg);
}

#globalFloat button[data-do="styles"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: calc(var(--space-1) * 1.5);
  line-height: var(--line-height-20);
  padding: 0 calc(var(--space-3) + var(--space-1));
}

#globalFloat button[data-do="styles"] svg {
  display: block;
  width: 13px;
  height: 13px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

#globalFloat {
  z-index: 100005;
  transform: translateX(-50%);
  height: 96px;
  transition:
    width 0.2s,
    height 0.2s,
    top 0.2s;
  overflow: hidden;
}

#globalFloat.generating {
  height: var(--size-13);
}

:is(#localFormatFloat, #globalFloat) .beautify-top button.smart-write-send {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border-radius: var(--radius-button);
  color: var(--color-text-brand);
  background: transparent;
}

:is(#localFormatFloat, #globalFloat) .beautify-top button.smart-write-send:hover {
  background: var(--color-brand-10);
}

:is(#localFormatFloat, #globalFloat) .smart-write-send svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.beautify-float.generating:has(.is-paused) {
  animation-play-state: paused;
}

.beautify-generating .beautify-message.is-paused {
  animation: none;
  background: none;
  color: var(--color-text-muted);
}

#globalFloat .beautify-float-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 var(--space-5);
}

#globalFloat .beautify-actions {
  margin-top: calc(var(--space-3) + var(--space-1));
}

#globalFloat .beautify-actions label {
  margin-right: calc(var(--space-2) + var(--space-1));
}

#globalFloat svg {
  width: 22px;
  height: 22px;
  display: block;
}

#globalFloat button,
#globalFloat .beautify-message,
#globalFloat label {
  font-size: var(--type-body-m-size);
}

#globalFloat button {
  padding: 0 calc(var(--space-1) * 7);
  height: var(--size-9);
  border-radius: var(--radius-3);
}

#globalFloat [data-do="styles"],
#globalFloat [data-do="discard"] {
  background: var(--color-surface-muted);
}

#globalFloat [data-do="styles"]:hover,
#globalFloat [data-do="discard"]:hover {
  background: var(--color-neutral-dark-10);
}

#globalFloat input {
  width: var(--size-5);
  height: var(--size-5);
}

body .beautify-stage {
  z-index: 100004;
}

.beautify-stage .beautify-pane {
  position: relative;
  overscroll-behavior: contain;
  flex: 1 1 0;
}

.beautify-stage .beautify-content {
  font-family: var(--font-sans);
  padding-bottom: calc(var(--space-1) * 113) !important;
  user-select: text;
}

.beautify-stage .beautify-content img {
  max-width: 100%;
}

#globalFloat .beautify-top > svg,
#modal .editor-toolbar #gDefault svg {
  fill: none;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

#modal .editor-toolbar #gDefault svg {
  fill: none !important;
}

#demoSettingsMenu {
  width: 254px;
  max-height: calc(100vh - 85px);
  overflow: auto;
}

#modal .editor-toolbar #fixedAIDivider {
  flex: 0 0 var(--writer-line);
  margin: 0 var(--space-3);
  height: var(--size-5);
  align-self: center;
  pointer-events: none;
}

#modal .editor-toolbar #fixedAI {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  background: transparent;
  border: none;
  border-radius: var(--radius-3);
  flex: 0 0 var(--size-14);
  width: var(--size-14);
  height: var(--size-11);
  padding: 0;
  color: var(--color-text);
  cursor: pointer;
}

#modal .editor-toolbar #fixedAI:hover,
#modal .editor-toolbar #fixedAI[aria-expanded="true"] {
  background: var(--state-layer-hover);
}

#modal #fixedAI svg:first-child {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
  fill: none;
  stroke-width: 1.6;
  stroke-linejoin: round;
}

#modal #fixedAI svg:first-child path {
  stroke: url(#fixedAIGradient) !important;
}

#modal #fixedAI svg:last-child {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}

#fixedMenu {
  position: fixed;
  z-index: 100014;
  width: 218px;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-4);
  box-shadow: var(--shadow-3);
  overflow: auto;
}

#fixedMenu[hidden] {
  display: none;
}

#fixedMenu button {
  display: flex;
  width: 100%;
  padding: calc(var(--space-1) * 4.5) var(--space-4);
  align-items: center;
  border: 0;
  border-radius: var(--radius-2);
  text-align: left;
  font-size: var(--type-body-m-size);
  cursor: pointer;
  background: none;
  color: var(--color-text);
}

#fixedMenu button:hover:enabled,
#fixedMenu button:focus-visible {
  background: var(--state-layer-hover);
  color: var(--color-text-brand);
}

#fixedMenu button:disabled {
  opacity: 0.38;
  cursor: default;
}

#fixedMenu small {
  display: block;
  color: var(--color-text-muted);
  padding: calc(var(--space-1) * 3.5) var(--space-4) var(--space-2);
}

#fixedMenu hr {
  margin: calc(var(--space-1) * 2.5) calc(var(--space-1) * 4.5);
  border: 0;
  border-top: var(--writer-line) solid var(--color-border);
}

#demoSettingsMenu {
  position: fixed;
  left: calc(var(--space-3) + var(--space-1));
  right: auto;
  bottom: 60px;
  width: min(264px, calc(100vw - var(--size-6)));
  max-height: calc(100vh - var(--size-16));
  box-sizing: border-box;
  overflow: auto;
  overscroll-behavior: contain;
  z-index: 100030;
}

#fixedMenu,
#smartPresetMenu.edit-options {
  width: min(348px, calc(100vw - var(--size-7)));
  box-sizing: border-box;
  overscroll-behavior: contain;
}

#smartPresetMenu.edit-options {
  max-width: 100%;
  max-height: min(540px, calc(100vh - 90px));
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset {
  display: flex;
  align-items: center;
  gap: calc(var(--space-3) + var(--space-1));
  padding: calc(var(--space-1) * 2.5) calc(var(--space-3) + var(--space-1));
  min-height: var(--size-10);
  background: transparent;
  border-radius: var(--radius-2);
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset-icon {
  width: 22px;
  height: 22px;
  background: transparent;
  color: var(--color-text-muted);
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset svg.tone-chevron {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  margin-left: auto;
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset[data-local-kind] {
  min-height: 50px;
}

:is(#smartPresetMenu.edit-options, #fixedMenu) [data-local-kind] .smart-preset-icon {
  color: var(--color-text-brand);
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset-text small {
  padding: 0;
  margin-top: var(--space-1);
  font-size: var(--type-body-s-size);
  line-height: var(--line-height-16);
  color: var(--color-text-muted);
}

:is(#smartPresetMenu.edit-options, #fixedMenu) .smart-preset:is(:hover, .active, [aria-expanded="true"]),
#toneFly button:is(:hover, .active) {
  background: var(--color-brand-10);
  color: var(--color-text-brand);
}

#toneFly {
  position: fixed;
  z-index: 100040;
  width: min(160px, calc(100vw - var(--size-5)));
  max-height: calc(100vh - var(--size-5));
  overflow: auto;
  padding: calc(var(--space-2) + var(--space-1));
  background: var(--color-surface-raised);
  border: var(--writer-line) solid var(--color-border);
  border-radius: var(--radius-3);
  box-shadow: var(--shadow-3);
}

#toneFly[hidden] {
  display: none;
}

#toneFly button {
  display: block;
  width: 100%;
  padding: calc(var(--space-1) * 4.5) var(--space-4);
  font: inherit;
  font-size: var(--type-body-m-size);
  text-align: left;
  border: 0;
  border-radius: var(--radius-2);
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
}

:root,
body {
  background: transparent !important;
  min-width: 0;
}
#bodyInput {
  overflow-wrap: anywhere;
}
#composeFields .subject-field {
  position: relative;
}
#composeFields .subject-field::after {
  content: "";
  position: absolute;
  inset-inline-start: var(--padding-modal-content-x);
  bottom: 0;
  width: calc(var(--size-13) + var(--space-5));
  border-top: var(--layout-navigation-divider-width) solid var(--color-border);
  pointer-events: none;
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) {
  gap: var(--space-2);
  box-sizing: border-box;
  height: var(--size-13);
  padding-block: 0;
  max-width: calc(100vw - var(--space-5));
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  white-space: nowrap;
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) :is(button, select) {
  flex: none;
  height: var(--height-button);
  border-radius: var(--radius-3);
  color: var(--color-icon);
  font: var(--font-weight-400) var(--type-body-l-size)/var(--line-height-20) var(--font-sans);
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) button {
  width: var(--size-icon-button);
  min-width: 0;
  padding: 0;
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) button > svg:not(.color-caret) {
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) .format-btn svg.tool-vector {
  stroke: currentColor;
  stroke-width: 1.75;
  fill: none;
}
:is(#selectionToolbar, #tableToolbar, #imageToolbar) #selectionBold svg.tool-vector {
  stroke-width: 2;
}
.writer-split {
  display: inline-flex;
  align-items: center;
  flex: 0 0 var(--size-14);
  width: var(--size-14);
  height: var(--height-button);
}
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar) .writer-split .writer-arrow {
  display: grid;
  place-items: center;
  width: var(--size-5);
  min-width: 0;
  height: var(--height-button);
  padding: 0;
  border: 0;
  border-radius: var(--radius-3);
  background: transparent;
  color: var(--color-icon);
  cursor: pointer;
}
/* All split tools share a group layer and a second layer on the active side.
   The color picker uses a transparent native input over its arrow. */
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  :is(.toolbar-color.color-text-control, .writer-split, .script-tools) {
  border-radius: var(--radius-3);
}
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  :is(.toolbar-color.color-text-control, .writer-split, .script-tools):is(:hover, :has(> [aria-expanded="true"])) {
  background: var(--state-layer-hover);
}
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  :is(.toolbar-color, .writer-split, .script-tools)
  > :is(.apply-color, .format-btn, .writer-arrow, #scriptApply, .script-pick):is(:hover, [aria-expanded="true"]),
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  .toolbar-color:has(> input:is(:hover, [aria-expanded="true"]))::after {
  background: var(--state-layer-hover);
}
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  :is(.toolbar-color, .writer-split, .script-tools)
  > :is(.apply-color, .format-btn, .writer-arrow, #scriptApply, .script-pick):active,
:is(#modal .editor-toolbar, #selectionToolbar, #tableToolbar)
  .toolbar-color:has(> input:active)::after {
  background: var(--state-layer-pressed);
}
.writer-field {
  position: relative;
  flex: none;
}
:is(#selectionToolbar, #tableToolbar) .writer-field select {
  width: auto;
  appearance: none;
  padding: 0 var(--space-6) 0 var(--space-3);
  max-width: none;
  cursor: pointer;
}
.writer-field svg.color-caret {
  position: absolute;
  right: var(--space-2);
  top: 50%;
  transform: translateY(-50%);
}
:is(.writer-field,.writer-arrow) svg.color-caret {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  pointer-events: none;
}
body #writerChoices.tui-advanced-menu__panel:not([hidden]) {
  position: fixed;
  inset: auto;
  z-index: 100001;
  max-height: calc(100vh - var(--space-5));
  overflow: auto;
  min-width: var(--size-14);
  width: max-content;
}
#writerChoices[hidden] { display: none; }
#writerChoices button { min-width: calc(3 * var(--size-13)); }
#writerChoices button:disabled { opacity: 0.4; }
#writerChoices button[aria-checked="true"]::after {
  content: "✓";
  margin-left: auto;
  color: var(--color-primary);
}

:is(#tableToolbar, #imageToolbar) .icon-select {
  width: var(--size-14);
  height: var(--height-button);
  color: var(--color-icon);
  padding: 0;
  gap: 0;
}
:is(#tableToolbar, #imageToolbar) .icon-select > select {
  width: 100%;
  max-width: none;
  height: 100%;
  inset: 0;
}
:is(#tableToolbar, #imageToolbar) .icon-select > svg:first-child {
  position: absolute;
  left: var(--space-3);
  width: var(--icon-size-lg);
  height: var(--icon-size-lg);
}
:is(#tableToolbar, #imageToolbar) :is(.icon-select, button:not(.apply-color)) > svg:not(.color-caret) {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
  margin: 0;
  pointer-events: none;
}
:is(#tableToolbar, #imageToolbar) .icon-select > svg.color-caret {
  position: absolute;
  right: 0;
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
:is(#tableToolbar, #imageToolbar, #selectionToolbar) > .selection-divider {
  flex: none;
}
:is(#selectionToolbar, #tableToolbar) .toolbar-color.color-text-control :is(.apply-color, svg) {
  color: var(--color-icon);
}
#tableToolbar .toolbar-color .color-swatch {
  background: var(--selected-color);
}
`
