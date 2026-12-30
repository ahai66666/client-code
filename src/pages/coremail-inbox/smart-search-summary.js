import { renderHtmlComponent } from '@text-to-ui/components-html'
import { customAssetAttrs as smartSummaryAssetAttrs } from '../../custom-assets/smart-search-summary/index.js'
import { icon as hmIcon } from '../../../components/_runtime/packages/components-html/src/shared/core-icon.js'
import { escape } from './state.js'

function icon(path) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`
}

export function renderAnalysis({ steps, step, summary, failed, feedback, reasons, reason }) {
  const status = failed ? '<span class="smart-error">生成失败</span>'
    : summary ? '分析完成' : '<i class="smart-spinner"></i>分析中'
  const thumb = icon('M7 21H3V10h4m0 11V10l5-8q4 0 2 7h5q3 0 2 4l-2 7q0 1-3 1Z')
  let content
  if (failed) {
    content = '<div>暂时无法生成摘要，搜索结果仍可正常查看。<button data-retry>重试</button></div>'
  } else if (!summary) {
    content = steps.slice(0, step + 1).map((text, i) =>
      `<div data-done="${i < step}">步骤 ${i + 1}/${steps.length}　${escape(text)}</div>`).join('')
  } else {
    const items = summary.items.map(({id, text}, i) =>
      `<li>${escape(text)}<button data-source="${escape(id)}">[${i + 1}]</button></li>`).join('')
    const options = reasons.map((text, i) =>
      `<button data-reason="${i}" aria-pressed="${reason === i}">${escape(text)}</button>`).join('')
    content = `<div>${escape(summary.text)}<ol>${items}</ol></div>
      <div class="smart-feedback">
        <button aria-label="点赞" data-vote="up" aria-pressed="${feedback === 'up'}">${thumb}</button>
        <button aria-label="点踩" data-vote="down" aria-pressed="${feedback === 'down'}">${thumb}</button>
      </div>${feedback === 'down' ? '<div class="smart-reasons">' + options + '</div>' : ''}`
  }
  return `<section class="smart-summary" ${smartSummaryAssetAttrs()} data-typography-role="body-m">
    <header>${hmIcon('field/search', '', { size: 20 })}
      <strong data-typography-role="subtitle-m">智慧搜索</strong><span role="status">${status}</span>
    </header>${content}</section>`
}

export function SmartSearchSummaryCard({ fields, field, conditions, showAll, adjusted, toolbar, analysisData }) {
  const tabs = fields.map(text => {
    const selected = text === field
    return `<button role="tab" data-field-tab="${escape(text)}" aria-selected="${selected}"
      class="${selected ? 'is-selected' : ''}" data-typography-role="${selected ? 'subtitle-m' : 'body-l'}">${escape(text)}</button>`
  })
  const chips = conditions.slice(0, showAll ? conditions.length : 3).map(({label, key}) =>
    `<span data-condition="${escape(key)}">${renderHtmlComponent('chips', {label, iconName: '', closable: true})}</span>`)
  const more = conditions.length > 3 && !showAll ? '<button data-more>+' + (conditions.length - 3) + '</button>' : ''
  const restore = adjusted ? '已调整<button data-reset-terms aria-label="恢复原始理解">' +
    hmIcon('action/refresh', '', { size: 16 }) + '</button>' : ''
  const headingContent = toolbar.count
    ? toolbar.count
    : `<button data-search-back aria-label="返回" style="transform:rotate(180deg)">${hmIcon('navigation/chevron-right', '', { size: 20 })}</button><strong data-typography-role="title-s">搜索结果</strong>`
  return `<div class="mail-line smart-toolbar"><div class="mail-heading">${headingContent}</div>${toolbar.actions}${toolbar.filter}</div>
    <div class="tui-sub-tabs"><div class="tui-sub-tabs__list" role="tablist" aria-label="搜索字段">${tabs.join('')}</div></div>
    <div class="smart-conditions" data-typography-role="body-m">搜索条件：${chips.join('')}${more}${restore}</div>
    ${analysisData ? renderAnalysis(analysisData) : ''}`
}
