import { renderHtmlComponent } from "@text-to-ui/components-html";

export const customAssetMeta = Object.freeze({"id":"recipient-hover-card","name":"收件人名片悬浮卡","category":"block-candidate","reason":"现有 hover-card 仅提供容器，缺少企业联系人快捷动作与只读工号部门组合"});

export function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

export function renderRecipientHoverCard({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}
