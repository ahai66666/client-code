import { renderHtmlComponent } from "@text-to-ui/components-html";

export const customAssetMeta = Object.freeze({"id":"compose-mail-copy","name":"正文邮件附件","category":"business-only","reason":"在可编辑正文和表格中插入独立的 EML 副本，支持预览和下载。"});

export function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

export function renderComposeMailCopy({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}
