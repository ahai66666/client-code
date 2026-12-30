import { renderHtmlComponent } from "@text-to-ui/components-html";

export const customAssetMeta = Object.freeze({"id":"smart-search-summary","name":"智慧搜索摘要卡","category":"block-candidate","reason":"现有卡片不支持 AI 分步分析进度、引用溯源与点赞/点踩反馈"});

export function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

export function renderSmartSearchSummary({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}
