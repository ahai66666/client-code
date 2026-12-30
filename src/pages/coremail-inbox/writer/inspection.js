import { bindComponentInteractions } from '@text-to-ui/components-html'
import { customAssetMeta as formatAsset } from '../../../custom-assets/compose-format/index.js'
import { customAssetMeta as selectionAsset } from '../../../custom-assets/compose-selection/index.js'
import { customAssetMeta as imageAsset } from '../../../custom-assets/compose-image/index.js'
import { customAssetMeta as tableAsset } from '../../../custom-assets/compose-table/index.js'
import { customAssetMeta as quickAsset } from '../../../custom-assets/compose-quick/index.js'
import { customAssetMeta as smartAsset } from '../../../custom-assets/compose-smart/index.js'
import { customAssetMeta as layoutAsset } from '../../../custom-assets/compose-layout/index.js'
import { customAssetMeta as findAsset } from '../../../custom-assets/compose-find/index.js'
import { customAssetMeta as mailcopyAsset } from '../../../custom-assets/compose-mail-copy/index.js'

const parts = [
  ['.editor-toolbar', formatAsset],
  ['#selectionToolbar', selectionAsset],
  ['#imageToolbar', imageAsset],
  ['#tableToolbar', tableAsset],
  ['.quick-menu', quickAsset],
  ['#smartWritePanel', smartAsset],
  ['.beautify-float', layoutAsset],
  ['#findPanel', findAsset],
  ['.mail-copy-chip', mailcopyAsset],
]

function mark(node, meta) {
  Object.assign(node.dataset, {
    customAsset: meta.id,
    assetName: meta.name,
    assetReason: meta.reason,
    assetCategory: meta.category,
  })
}

// The editor has its own document. Keep the shared runtime off rich-text and recipient events.
export function bindWriterInspection(doc) {
  const view = doc.defaultView
  const dispose = bindComponentInteractions(doc.getElementById('modalTitle'))
  function labelParts() {
    for (const [selector, meta] of parts) {
      for (const node of doc.querySelectorAll(selector)) {
        if (!node.dataset.customAsset) mark(node, meta)
      }
    }
  }
  function inspect(event) {
    if (event.code === 'KeyA' && event.shiftKey && (event.altKey || event.ctrlKey)) labelParts()
    if (event.key !== 'Escape') return
    const close = doc.querySelector('[data-tui-asset-inspector-panel] .tui-xray-close')
    if (!close) return
    // Consume this Escape before editor shortcuts can close an open popup or draft.
    event.preventDefault()
    event.stopImmediatePropagation()
    close.click()
  }
  view.addEventListener('keydown', inspect, true)
  return {
    labelParts,
    dispose() {
      view.removeEventListener('keydown', inspect, true)
      dispose()
    },
  }
}
