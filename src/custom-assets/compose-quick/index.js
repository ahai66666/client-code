import { renderHtmlComponent } from "@text-to-ui/components-html";

export const customAssetMeta = Object.freeze({"id":"compose-quick","name":"正文快捷插入菜单","category":"block-candidate","reason":"跟随光标响应 / 和 @ 检索，支持模板预览、提及联系人和插入邮件附件。"});

export function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

export function renderComposeQuick({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}
