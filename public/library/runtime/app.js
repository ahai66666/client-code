document.title = "Coremail";
(()=>{'use strict';const __modules={0:(__exports,__require)=>{
__require(1);




},
1:(__exports,__require)=>{
const mountGeneratedPage=__require(2)["mountGeneratedPage"];

mountGeneratedPage();


},
2:(__exports,__require)=>{
const renderGeneratedPage=__require(3)["renderGeneratedPage"];
const patternContract=__require(3)["patternContract"];
const runtimePatternContract=__require(3)["runtimePatternContract"];
const pageBlueprint=__require(3)["pageBlueprint"];
const titlebarScene=__require(3)["titlebarScene"];
const stylePlan=__require(3)["stylePlan"];
const behaviorPlan=__require(3)["behaviorPlan"];
const bindComponentInteractions=__require(4)["bindComponentInteractions"];
const bindInputTagEntry=__require(4)["bindInputTagEntry"];
const bindTitlebarOverflow=__require(4)["bindTitlebarOverflow"];
const collectHtmlComponentEvidence=__require(4)["collectHtmlComponentEvidence"];
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const toggleDisclosure=__require(4)["toggleDisclosure"];
const selectSidebarItem=__require(4)["selectSidebarItem"];
const bindColorReferences=__require(4)["bindColorReferences"];
const createModuleRenderer=__require(4)["createModuleRenderer"];
const mountComposite0=__require(63)["mount"];
const mountComposite1=__require(89)["mount"];
const mountComposite2=__require(98)["mount"];







function mountGeneratedPage(root = document.querySelector("#app")) {
  if (!root) throw new Error("Generated page mount root was not found");
  root.__tuiDispose?.();
  root.innerHTML = renderGeneratedPage();
  const patternRoot = root.querySelector("[data-tui-pattern]");
  if (!patternRoot) throw new Error("Generated Pattern root was not found");
  const cleanups = [];
  // Shared component interactions own disclosure, sidebar, menus, pickers, tabs,
  // titlebar overflow, input tag entry, overlay dialogs, and keyboard navigation.
  const componentInteractionsCleanup = bindComponentInteractions(root);
  if (typeof componentInteractionsCleanup === "function") cleanups.push(componentInteractionsCleanup);
  const behaviors = new Map(behaviorPlan.interactions.map((item) => [item.id, item]));
  const execute = (event) => {
    const actionHost = event.target.closest?.("[data-tui-action-behaviors]");
    const action = event.target.closest?.("[data-action]")?.dataset.action;
    let actionBehaviorId = null;
    if (actionHost && action) {
      try { actionBehaviorId = JSON.parse(actionHost.dataset.tuiActionBehaviors || "{}")[action] || null; }
      catch { throw new Error("Invalid generated Titlebar action behavior map"); }
    }
    const host = actionBehaviorId ? actionHost : event.target.closest?.("[data-tui-behavior]");
    if (!host || !root.contains(host)) return;
    const behavior = behaviors.get(actionBehaviorId || host.dataset.tuiBehavior);
    if (!behavior) return;
    if (event.type === "click" && behavior.kind === "set-selected") {
      root.querySelectorAll("[data-tui-behavior]").forEach((item) => { if (item.dataset.tuiBehavior === host.dataset.tuiBehavior) item.dataset.tuiSelected = String(item === host); });
    }
    if (behavior.kind === "filter-collection" && ["input", "change"].includes(event.type)) {
      const query = String(event.target.value ?? "").trim().toLocaleLowerCase();
      root.querySelectorAll(behavior.targetSelector || "[data-tui-collection-item]").forEach((item) => { item.hidden = Boolean(query) && !item.textContent.toLocaleLowerCase().includes(query); });
    }
    if (event.type === "click" && behavior.targetSelector && ["toggle-hidden", "open-overlay", "close-overlay"].includes(behavior.kind)) {
      const target = root.querySelector(behavior.targetSelector);
      if (target) target.hidden = behavior.kind === "toggle-hidden" ? !target.hidden : behavior.kind === "close-overlay";
    }
    root.dispatchEvent(new CustomEvent("text-to-ui:behavior", { bubbles: true, detail: { behaviorId: behavior.id, outcome: behavior.outcome, plan: behaviorPlan } }));
  };
  for (const type of ["click", "input", "change"]) root.addEventListener(type, execute);
  { const host = root.querySelector("[data-composition-id=\"folders\"]"); if (!host) throw new Error("Missing composite host: folders"); const cleanup = mountComposite0(host, { renderComponent: createModuleRenderer(renderHtmlComponent, [{"id":"sidebar","context":"secondary-navigation","inputs":{"label":{},"icon":{},"selected":{},"collapsed":{"type":"boolean","default":false},"count":{},"items":{"type":"array","default":[],"items":{"type":"object","required":["label"],"properties":{"label":{"type":"string","nonEmpty":true},"icon":{"type":"string","nonEmpty":true},"selected":{"type":"boolean"},"collapsed":{"type":"boolean"},"disabled":{"type":"boolean"},"count":{"type":["number","string"]}}}},"groups":{"type":"array","default":[],"items":{"type":"object","required":["label","items"],"properties":{"label":{"type":"string","nonEmpty":true},"ariaLabel":{"type":"string","nonEmpty":true},"expanded":{"type":"boolean"},"items":{"type":"array","items":{"type":"object","required":["label"],"properties":{"label":{"type":"string","nonEmpty":true},"icon":{"type":"string","nonEmpty":true},"selected":{"type":"boolean"},"collapsed":{"type":"boolean"},"disabled":{"type":"boolean"},"count":{"type":["number","string"]}}}}}}},"ariaLabel":{"type":"string","default":"主导航"},"disabled":{},"state":{"enum":["default","hover","pressed","focus","selected","disabled"]},"leading":{},"trailing":{}},"slots":["leading","label","trailing"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null}], {secondaryTitlebar:false}) }); if (typeof cleanup === "function") cleanups.push(cleanup); }
  { const host = root.querySelector("[data-composition-id=\"mail-list\"]"); if (!host) throw new Error("Missing composite host: mail-list"); const cleanup = mountComposite1(host, { renderComponent: createModuleRenderer(renderHtmlComponent, [{"id":"accordion","context":null,"inputs":{"title":{},"label":{},"detail":{"type":"string","default":"基础信息、成员与通知方式"},"expanded":{"type":"boolean","default":false},"contentId":{"type":"string","default":"accordion-content"},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","pressed","focus","disabled","open"],"type":"string","default":"default"},"filled":{"type":"boolean","default":false}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"alert","context":null,"inputs":{"title":{"type":"string","default":"查看详情"},"detail":{},"expanded":{},"contentId":{},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled"],"type":"string","default":"default"}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"checkbox","context":"selection-control","inputs":{"label":{"type":"string","default":"同步到云端"},"value":{},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","selected"]},"checkedColor":{}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"button","context":"toolbar-action","inputs":{"label":{"type":"string"},"variant":{"enum":["primary","secondary","ghost","danger","secondary-neutral","secondary-brand"],"type":"string"},"size":{"enum":["standard","small"],"type":"string","default":"standard"},"mode":{"enum":["text","icon-text","icon","split-dropdown","icon-text-dropdown"],"type":"string","default":"text"},"iconOnly":{"type":"boolean","default":false},"icon":{},"iconSize":{},"disabled":{"type":"boolean","default":false},"menuItems":{}},"slots":["icon","label","trigger","menu"],"slotSchemas":{},"fixed":{"variant":"ghost","size":"standard","mode":"icon-text"},"requiredProps":[],"allowedModes":null},{"id":"input","context":null,"inputs":{"value":{"type":"string","default":""},"placeholder":{"type":"string"},"disabled":{"type":"boolean","default":false},"error":{},"variant":{"enum":["default","error","disabled","tag-entry","underline-text","underline-people"],"type":"string","default":"default"},"label":{"type":"string"},"options":{"type":"array","default":[]},"tags":{"type":"array","default":[]},"defaultTags":{},"surface":{"type":"string","default":"white"}},"slots":["label","leading","value","trailing","help","tags","suggestions"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"chips","context":null,"inputs":{"label":{"type":"string","default":"操作块"},"icon":{},"closable":{"type":"boolean","default":true},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","pressed","disabled"],"type":"string","default":"default"}},"slots":["leading","label","close"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"select","context":null,"inputs":{"label":{"type":"string","default":"状态"},"value":{},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","open","error"]}},"slots":["label","leading","value","trailing","help"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"status-tag","context":null,"inputs":{"label":{},"tone":{"type":"string","default":"success"}},"slots":["label"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"calendar","context":null,"inputs":{"label":{},"value":{},"disabled":{},"state":{"enum":["default","hover","focus","disabled"]},"size":{"enum":["default","small"],"type":"string","default":"default"},"eventDays":{"type":"array"},"selectedDay":{"type":"string","default":"7"}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"tabs","context":null,"inputs":{"label":{"type":"string","default":"项目视图"},"value":{},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","selected"],"type":"string","default":"default"}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"progress","context":null,"inputs":{"label":{},"value":{"type":"number","default":68},"disabled":{},"state":{"enum":["default","hover","focus","disabled","loading"]}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null}], {secondaryTitlebar:false}) }); if (typeof cleanup === "function") cleanups.push(cleanup); }
  { const host = root.querySelector("[data-composition-id=\"mail-reader\"]"); if (!host) throw new Error("Missing composite host: mail-reader"); const cleanup = mountComposite2(host, { renderComponent: createModuleRenderer(renderHtmlComponent, [{"id":"input","context":null,"inputs":{"value":{"type":"string","default":""},"placeholder":{"type":"string"},"disabled":{"type":"boolean","default":false},"error":{},"variant":{"enum":["default","error","disabled","tag-entry","underline-text","underline-people"],"type":"string","default":"default"},"label":{"type":"string"},"options":{"type":"array","default":[]},"tags":{"type":"array","default":[]},"defaultTags":{},"surface":{"type":"string","default":"white"}},"slots":["label","leading","value","trailing","help","tags","suggestions"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"combobox","context":null,"inputs":{"label":{"type":"string","default":"字体"},"value":{"type":"string","default":"思源黑体"},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","open","error"]}},"slots":["label","leading","value","trailing","help"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"textarea","context":null,"inputs":{"label":{"type":"string","default":"项目说明"},"value":{"type":"string","default":"统一 HarmonyOS PC 客户端中的布局、组件与交互规则。"},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","error"],"type":"string","default":"default"}},"slots":["label","leading","value","trailing","help"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"button","context":"toolbar-action","inputs":{"label":{"type":"string"},"variant":{"enum":["primary","secondary","ghost","danger","secondary-neutral","secondary-brand"],"type":"string"},"size":{"enum":["standard","small"],"type":"string","default":"standard"},"mode":{"enum":["text","icon-text","icon","split-dropdown","icon-text-dropdown"],"type":"string","default":"text"},"iconOnly":{"type":"boolean","default":false},"icon":{},"iconSize":{},"disabled":{"type":"boolean","default":false},"menuItems":{}},"slots":["icon","label","trigger","menu"],"slotSchemas":{},"fixed":{"variant":"ghost","size":"standard","mode":"icon-text"},"requiredProps":[],"allowedModes":null},{"id":"status-tag","context":null,"inputs":{"label":{},"tone":{"type":"string","default":"success"}},"slots":["label"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"dropdown-menu","context":null,"inputs":{"label":{"type":"string","default":"操作菜单"},"value":{"type":"string","default":"新建、导入、导出"},"disabled":{},"state":{"enum":["default","hover","focus","disabled","open"]},"variant":{"enum":["default","contact"],"type":"string","default":"default"},"showTitle":{"type":"boolean","default":true},"items":{"type":"array"},"panelOnly":{"type":"boolean","default":false},"contacts":{"type":"array"}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"attachment","context":"message-attachment","inputs":{"type":{},"name":{},"meta":{},"leading":{},"content":{},"actions":{},"disabled":{"type":"boolean","default":false}},"slots":["leading","title","content","description","actions","menu-trigger","menu"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"date-picker","context":null,"inputs":{"label":{"type":"string","default":"日期"},"value":{"type":"string","default":"2026-08-07"},"disabled":{},"state":{"enum":["default","hover","focus","disabled","open","error"]}},"slots":["label","leading","value","trailing","help"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"time-picker","context":null,"inputs":{"label":{"type":"string","default":"时间"},"value":{"type":"string","default":"09:30"},"disabled":{},"state":{"enum":["default","hover","focus","disabled","open","error"]}},"slots":["label","leading","value","trailing","help"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"badge","context":null,"inputs":{"label":{"type":"string","default":"进行中"},"tone":{"type":"string","default":"info"},"disabled":{}},"slots":["label"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"list-card","context":"repeated-list-row","inputs":{"title":{},"description":{},"meta":{},"selected":{},"unread":{},"items":{"type":"array","items":{"type":"object"}},"trailingSlot":{"type":"string"}},"slots":["leading","title","description","trailing"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"switch","context":null,"inputs":{"label":{"type":"string","default":"自动同步"},"value":{},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","hover","focus","disabled","selected"]}},"slots":["label","content","description"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"semi-modal","context":null,"inputs":{"open":{"type":"boolean","default":false},"size":{"type":"string","default":"m"},"surface":{"type":"string","default":"white"},"mode":{"type":"string","default":"non-modal"},"title":{"type":"string","default":"编辑项目设置"}},"slots":["title","description","content","actions","close"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null},{"id":"form-field","context":"form-field","inputs":{"label":{},"required":{"type":"boolean","default":false},"error":{"type":"string","default":""},"disabled":{"type":"boolean","default":false},"state":{"enum":["default","error","disabled"]},"surface":{"type":"string","default":"white"},"control":{"type":"string","default":"input","enum":["input","select","readonly","tag-entry"]},"readonly":{"type":"boolean","default":false},"value":{"type":"string","default":"客户端设计系统"},"layout":{"type":"string","enum":["inline","stacked"]},"placeholder":{"type":"string","default":"输入姓名后按 Enter"},"options":{"type":"array","default":[]},"tags":{"type":"array","default":[]}},"slots":["label","control","error"],"slotSchemas":{},"fixed":{},"requiredProps":[],"allowedModes":null}], {secondaryTitlebar:true}) }); if (typeof cleanup === "function") cleanups.push(cleanup); }
  const colorReferences = bindColorReferences(root);
  root.__tuiColorReferences = colorReferences;
  cleanups.push(() => { colorReferences.dispose(); delete root.__tuiColorReferences; });
  root.__tuiDispose = () => { for (const type of ["click", "input", "change"]) root.removeEventListener(type, execute); cleanups.forEach((cleanup) => cleanup()); delete root.__tuiDispose; };
  root.dataset.tuiReady = "pending";
  root.__tuiReady = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    ...[...root.querySelectorAll("img")].filter((image) => image.getAttribute("src")).map((image) => image.decode())
  ]).then(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))).then(() => {
    if (root.querySelector("[data-tui-pattern]") !== patternRoot) throw new Error("Page changed while waiting for capture readiness");
    colorReferences.refresh();
    root.dataset.tuiReady = "ready";
    return collectHtmlComponentEvidence(document);
  }).catch((error) => { root.dataset.tuiReady = "error"; throw error; });
  return root;
}

Object.defineProperty(__exports,"patternContract",{enumerable:true,get:()=>patternContract});
Object.defineProperty(__exports,"pageBlueprint",{enumerable:true,get:()=>pageBlueprint});
Object.defineProperty(__exports,"titlebarScene",{enumerable:true,get:()=>titlebarScene});
Object.defineProperty(__exports,"stylePlan",{enumerable:true,get:()=>stylePlan});
Object.defineProperty(__exports,"behaviorPlan",{enumerable:true,get:()=>behaviorPlan});
Object.defineProperty(__exports,"mountGeneratedPage",{enumerable:true,get:()=>mountGeneratedPage});
},
3:(__exports,__require)=>{
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const renderPatternHtml=__require(62)["renderPatternHtml"];



const patternContract = {
  "id": "pattern-b-three-pane",
  "source": "assets/design-system/pattern-contracts.json",
  "schemaVersion": 1,
  "patternDigest": "d6214cd479aa006ea260d7cd8fd68c1b85fac4f1f13b0bd2f2f9ea764810b2eb",
  "structureDigest": "84b360921e6b91fe484091ef4b3d1b140ee142da3f2cfcaafff4b33b8a5357e5"
};
const titlebarScene = {
  "schemaVersion": 1,
  "kind": "text-to-ui-titlebar-scene",
  "preset": "pattern-b-three-pane-default-titlebar",
  "source": {
    "path": "assets/design-system/titlebar-scene-contracts.json",
    "digest": "25ea4edbdc4b6a69b92f77b106fe5fd709c1f0a83a803c86310dda7a43e461bc"
  },
  "pagePolicy": {
    "required": true,
    "defaultSize": "large",
    "allowedSizes": [
      "medium",
      "large",
      "xlarge"
    ]
  },
  "pattern": {
    "id": "pattern-b-three-pane",
    "titleLayer": {
      "heightToken": "layout/titlebar-height",
      "crossAxisAlignment": "center",
      "segmentOrder": [
        "primary-navigation",
        "secondary-list",
        "main-detail"
      ],
      "sizePolicy": {
        "defaultSize": "large",
        "allowedSizes": [
          "medium",
          "large",
          "xlarge"
        ]
      }
    }
  },
  "segments": [
    {
      "id": "primary-navigation",
      "kind": "titlebar",
      "bindingId": "system-title",
      "logicalName": "Titlebar/Default",
      "patternSlot": "global-title-layer",
      "layout": "three-column",
      "segmentRole": "primary-navigation",
      "size": "large",
      "verticalAlignment": "center",
      "windowControls": false,
      "surfaceOwner": "pattern-runtime"
    },
    {
      "id": "secondary-list",
      "kind": "search",
      "bindingId": "search",
      "logicalName": "Search/White Surface/Default",
      "patternSlot": "secondary-list-title",
      "verticalAlignment": "center",
      "inlineInsetToken": "space/5",
      "surfaceOwner": "pattern-runtime"
    },
    {
      "id": "main-detail",
      "kind": "titlebar",
      "bindingId": "system-detail-title",
      "logicalName": "Titlebar/Default",
      "patternSlot": "main-detail-title",
      "layout": "three-column",
      "segmentRole": "main-detail",
      "size": "large",
      "verticalAlignment": "center",
      "businessActions": {
        "slot": "main-detail-actions",
        "mode": "icon-text-ghost",
        "actions": [
          {
            "id": "reply",
            "label": "回复",
            "icon": "action/reply",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "reply-all",
            "label": "回复全部",
            "icon": "action/reply-all",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "forward",
            "label": "转发",
            "icon": "action/forward",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "mark-unread",
            "label": "标为未读",
            "icon": "action/mark-unread",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "mark-important",
            "label": "标记旗标",
            "icon": "action/mark-important",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "delete",
            "label": "删除",
            "icon": "action/delete",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "move",
            "label": "移动",
            "icon": "navigation/forward",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "translate",
            "label": "翻译",
            "icon": "navigation/list",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "export",
            "label": "导出",
            "icon": "action/download",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "print",
            "label": "打印",
            "icon": "object/file",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "zoom",
            "label": "缩放",
            "icon": "field/search",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "reedit",
            "label": "再次编辑",
            "icon": "action/rename",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "recall",
            "label": "撤回邮件",
            "icon": "navigation/back",
            "buttonType": "icon-text-ghost"
          },
          {
            "id": "find",
            "label": "查找",
            "icon": "field/search",
            "buttonType": "icon-text-ghost"
          }
        ],
        "overflow": "collapse-to-more"
      },
      "windowControls": {
        "owner": "titlebar-component",
        "component": "Icon Button/Ghost/Default",
        "actions": [
          "minimize",
          "maximize",
          "close"
        ],
        "buttonSizeToken": "size/11",
        "iconSizeToken": "size/7"
      },
      "surfaceOwner": "pattern-runtime"
    }
  ]
};
const runtimePatternContract = {
  "id": "pattern-b-three-pane",
  "label": "Pattern B: Three-Pane Navigation + List + Detail",
  "workflow": "repeated-list-to-detail",
  "compositionOnly": true,
  "paneOrder": [
    "primary-navigation",
    "secondary-list",
    "main-detail"
  ],
  "minimumWindow": {
    "width": 1100,
    "height": 720
  },
  "titleLayer": {
    "global": true,
    "heightToken": "layout/titlebar-height",
    "segments": [
      "primary-navigation",
      "secondary-list",
      "main-detail"
    ]
  },
  "regions": [
    {
      "id": "primary-navigation",
      "width": {
        "mode": "fixed",
        "token": "layout/sidebar-expanded"
      },
      "height": {
        "mode": "fill"
      },
      "insetOwner": "primary-navigation-shell",
      "scrollOwner": "primary-navigation",
      "surface": "subtle",
      "dividerEdges": [
        "right"
      ]
    },
    {
      "id": "secondary-list",
      "width": {
        "mode": "fixed",
        "token": "layout/secondary-pane"
      },
      "height": {
        "mode": "fill"
      },
      "insetOwner": "secondary-list-shell",
      "scrollOwner": "secondary-list",
      "surface": "surface",
      "dividerEdges": [
        "left",
        "right"
      ]
    },
    {
      "id": "main-detail",
      "width": {
        "mode": "fill",
        "min": 500
      },
      "height": {
        "mode": "fill"
      },
      "insetOwner": "main-detail-shell",
      "scrollOwner": "main-detail",
      "surface": "surface",
      "dividerEdges": []
    }
  ],
  "slots": [
    {
      "id": "primary-navigation-shell",
      "owner": "primary-navigation",
      "cardinality": "0..1"
    },
    {
      "id": "global-title-layer",
      "owner": "page",
      "cardinality": "1"
    },
    {
      "id": "global-primary-action",
      "owner": "primary-navigation",
      "cardinality": "0..1"
    },
    {
      "id": "secondary-navigation-content",
      "owner": "primary-navigation",
      "cardinality": "0..n"
    },
    {
      "id": "primary-navigation-bottom",
      "owner": "primary-navigation",
      "cardinality": "0..n"
    },
    {
      "id": "secondary-list-title",
      "owner": "secondary-list",
      "cardinality": "0..1",
      "allowedComponentModes": [
        "search"
      ],
      "overflow": "none"
    },
    {
      "id": "main-detail-title",
      "owner": "main-detail",
      "cardinality": "0..1",
      "allowedComponentModes": [
        "titlebar"
      ],
      "overflow": "none"
    },
    {
      "id": "main-detail-actions",
      "owner": "main-detail",
      "cardinality": "0..n",
      "allowedComponentModes": [
        "icon",
        "icon-text-ghost"
      ],
      "overflow": "more-menu",
      "componentOwner": {
        "context": "main-detail-titlebar",
        "slot": "main-detail-actions"
      }
    }
  ],
  "geometry": {
    "owner": "pattern-renderer",
    "gridGapToken": "space/0",
    "titleLayer": {
      "heightToken": "layout/titlebar-height",
      "alignToPaneBoundaries": true,
      "crossAxisAlignment": "center",
      "middleSegmentInsetToken": "space/5"
    },
    "regions": {
      "primary-navigation": {
        "title": {
          "kind": "global-shell-slot",
          "heightToken": "layout/titlebar-height",
          "inlineStart": "space/5",
          "inlineEnd": "space/5"
        },
        "scrollBody": {
          "owner": "primary-navigation",
          "overflow": "auto",
          "inset": {
            "inlineStart": "space/5",
            "inlineEnd": "space/5",
            "blockStart": "space/2",
            "blockEnd": "space/5"
          }
        },
        "surfaceInset": {
          "inlineStart": "space/5",
          "inlineEnd": "space/5",
          "blockStart": "space/5",
          "blockEnd": "space/5"
        },
        "contentAxes": [
          {
            "id": "navigation-content",
            "inlineStart": "space/4",
            "inlineEnd": "space/4",
            "purpose": "navigation rows; Sidebar slot padding is space/4 on all sides"
          }
        ]
      },
      "secondary-list": {
        "title": {
          "kind": "pane-segment",
          "heightToken": "layout/titlebar-height",
          "inlineStart": "space/5",
          "inlineEnd": "space/5"
        },
        "scrollBody": {
          "owner": "secondary-list",
          "overflow": "auto",
          "inset": {
            "inlineStart": "space/5",
            "inlineEnd": "space/5",
            "blockStart": "space/3",
            "blockEnd": "space/0"
          }
        },
        "surfaceInset": {
          "inlineStart": "space/5",
          "inlineEnd": "space/5",
          "blockStart": "space/5",
          "blockEnd": "space/5"
        },
        "contentAxes": [
          {
            "id": "surface-axis",
            "inlineStart": "space/5",
            "inlineEnd": "space/5",
            "purpose": "Search and list-card state envelope"
          },
          {
            "id": "content-axis",
            "inlineStart": "space/6",
            "inlineEnd": "space/6",
            "purpose": "heading, metadata, states, and row content"
          }
        ]
      },
      "main-detail": {
        "title": {
          "kind": "pane-segment",
          "heightToken": "layout/titlebar-height",
          "inlineStart": "space/5",
          "inlineEnd": "space/5"
        },
        "scrollBody": {
          "owner": "main-detail",
          "overflow": "auto",
          "inset": {
            "inlineStart": "space/6",
            "inlineEnd": "space/6",
            "blockStart": "space/5",
            "blockEnd": "space/0"
          }
        },
        "surfaceInset": {
          "inlineStart": "space/6",
          "inlineEnd": "space/6",
          "blockStart": "space/5",
          "blockEnd": "space/0"
        },
        "contentAxes": [
          {
            "id": "content-axis",
            "inlineStart": "space/6",
            "inlineEnd": "space/6",
            "purpose": "readable detail content"
          }
        ]
      }
    }
  },
  "navigationModes": [
    {
      "id": "two-level",
      "region": "primary-navigation",
      "shellSlots": [
        {
          "id": "global-title-layer",
          "placement": "top"
        },
        {
          "id": "global-primary-action",
          "placement": "top",
          "required": false,
          "requiredSemanticContexts": [
            "page-primary-action"
          ]
        },
        {
          "id": "secondary-navigation-content",
          "placement": "middle-scroll",
          "requiredSemanticContexts": [
            "secondary-navigation"
          ]
        },
        {
          "id": "primary-navigation-bottom",
          "placement": "bottom",
          "requiredSemanticContexts": [
            "primary-navigation-shell"
          ]
        }
      ]
    }
  ],
  "resizeBehavior": "fixed-panes-flexible-final-pane",
  "rendererPolicy": {
    "web": "shared-resolved-pattern",
    "pixso": "native-frame-composition"
  },
  "references": [
    "references/harmonyos-layout-patterns.md#pattern-b-three-pane-navigation--list--detail",
    "references/layout-system.md",
    "references/pc-framework-layout-gate.md"
  ]
};
const pageBlueprint = {
  "schemaVersion": 1,
  "id": "coremail-inbox",
  "task": "邮箱工作台",
  "user": "桌面邮箱用户",
  "workObject": "示例邮件",
  "primaryJob": "搜索邮件并阅读正文",
  "designRationale": "Use the canonical task Pattern and declared consumer combinations",
  "pattern": {
    "id": "pattern-b-three-pane"
  },
  "regions": [
    {
      "id": "primary-navigation",
      "purpose": "新建邮件 / 切换邮件文件夹与刷新计数 / 邮件、日历、联系人和设置"
    },
    {
      "id": "secondary-list",
      "purpose": "按范围或高级条件搜索 / 搜索邮件并联动选中项和分组"
    },
    {
      "id": "main-detail",
      "purpose": "更新当前邮件、会话和草稿"
    }
  ],
  "contentGroups": [
    {
      "id": "write",
      "region": "primary-navigation",
      "purpose": "新建邮件",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "folders",
      "region": "primary-navigation",
      "purpose": "切换邮件文件夹与刷新计数",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "bottom",
      "region": "primary-navigation",
      "purpose": "邮件、日历、联系人和设置",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "lookup",
      "region": "secondary-list",
      "purpose": "按范围或高级条件搜索",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "mail-list",
      "region": "secondary-list",
      "purpose": "搜索邮件并联动选中项和分组",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "mail-reader",
      "region": "main-detail",
      "purpose": "更新当前邮件、会话和草稿",
      "dataEntities": [
        "mail"
      ]
    },
    {
      "id": "system-detail-header",
      "region": "main-detail",
      "purpose": "Pattern titlebar",
      "dataEntities": []
    }
  ],
  "dataEntities": [
    {
      "id": "mail",
      "fields": [
        "id",
        "subject",
        "sender",
        "body",
        "receivedAt"
      ]
    }
  ],
  "interactions": [
    {
      "id": "mail-reply-alert",
      "trigger": "component-native",
      "taskOutcome": "关闭当前账号自动回复"
    },
    {
      "id": "mail-settings-item",
      "trigger": "component-native",
      "taskOutcome": "展示邮件设置项及其控件"
    },
    {
      "id": "mail-switch",
      "trigger": "component-native",
      "taskOutcome": "切换邮件设置"
    },
    {
      "id": "mail-time-picker",
      "trigger": "component-native",
      "taskOutcome": "选择回复时间"
    },
    {
      "id": "mail-date-picker",
      "trigger": "component-native",
      "taskOutcome": "选择回复日期"
    },
    {
      "id": "do-compose",
      "trigger": "open-secondary-page",
      "taskOutcome": "写邮件"
    },
    {
      "id": "do-folder",
      "trigger": "component-native",
      "taskOutcome": "选择邮件文件夹"
    },
    {
      "id": "do-app-0",
      "trigger": "component-native",
      "taskOutcome": "邮件"
    },
    {
      "id": "do-app-1",
      "trigger": "component-native",
      "taskOutcome": "日历"
    },
    {
      "id": "do-search",
      "trigger": "component-native",
      "taskOutcome": "搜索邮件，或直接描述你要找的内容"
    },
    {
      "id": "reply",
      "trigger": "component-native",
      "taskOutcome": "回复"
    },
    {
      "id": "reply-all",
      "trigger": "component-native",
      "taskOutcome": "回复全部"
    },
    {
      "id": "forward",
      "trigger": "component-native",
      "taskOutcome": "转发"
    },
    {
      "id": "mark-unread",
      "trigger": "component-native",
      "taskOutcome": "标为未读"
    },
    {
      "id": "mark-important",
      "trigger": "component-native",
      "taskOutcome": "标记旗标"
    },
    {
      "id": "delete",
      "trigger": "component-native",
      "taskOutcome": "删除"
    },
    {
      "id": "mail-list-accordion",
      "trigger": "component-native",
      "taskOutcome": "今天"
    },
    {
      "id": "schedule-tabs",
      "trigger": "component-native",
      "taskOutcome": "切换日历视图"
    },
    {
      "id": "mail-list-checkbox",
      "trigger": "component-native",
      "taskOutcome": "选择邮件"
    },
    {
      "id": "mail-list-toolbar-icon-text-action",
      "trigger": "component-native",
      "taskOutcome": "多选"
    },
    {
      "id": "mail-list-input",
      "trigger": "component-native",
      "taskOutcome": "发件人"
    },
    {
      "id": "mail-list-chips",
      "trigger": "component-native",
      "taskOutcome": "有附件"
    },
    {
      "id": "mail-list-select",
      "trigger": "component-native",
      "taskOutcome": "时间"
    },
    {
      "id": "mail-list-status-tag",
      "trigger": "component-native",
      "taskOutcome": "智慧搜索"
    },
    {
      "id": "mail-reader-input",
      "trigger": "component-native",
      "taskOutcome": "收件人"
    },
    {
      "id": "mail-reader-combobox",
      "trigger": "component-native",
      "taskOutcome": "字体和字号"
    },
    {
      "id": "mail-reader-textarea",
      "trigger": "component-native",
      "taskOutcome": "正文"
    },
    {
      "id": "mail-reader-toolbar-icon-text-action",
      "trigger": "component-native",
      "taskOutcome": "发送"
    },
    {
      "id": "mail-reader-status-tag",
      "trigger": "component-native",
      "taskOutcome": "离线演示"
    },
    {
      "id": "mail-reader-dropdown-menu",
      "trigger": "component-native",
      "taskOutcome": "联系人"
    },
    {
      "id": "do-app-2",
      "trigger": "component-native",
      "taskOutcome": "联系人"
    },
    {
      "id": "do-app-3",
      "trigger": "component-native",
      "taskOutcome": "设置"
    },
    {
      "id": "move",
      "trigger": "component-native",
      "taskOutcome": "移动"
    },
    {
      "id": "translate",
      "trigger": "component-native",
      "taskOutcome": "翻译"
    },
    {
      "id": "export",
      "trigger": "component-native",
      "taskOutcome": "导出"
    },
    {
      "id": "print",
      "trigger": "component-native",
      "taskOutcome": "打印"
    },
    {
      "id": "zoom",
      "trigger": "component-native",
      "taskOutcome": "缩放"
    },
    {
      "id": "reedit",
      "trigger": "component-native",
      "taskOutcome": "再次编辑"
    },
    {
      "id": "recall",
      "trigger": "component-native",
      "taskOutcome": "撤回邮件"
    },
    {
      "id": "find",
      "trigger": "component-native",
      "taskOutcome": "查找"
    }
  ],
  "states": [
    {
      "id": "default",
      "kind": "default",
      "appliesTo": [
        "write",
        "folders",
        "bottom",
        "lookup",
        "mail-list",
        "mail-reader"
      ]
    }
  ],
  "successCriteria": [
    "搜索、筛选、阅读并处理邮件",
    "在本地写信、保存草稿或模拟发送"
  ],
  "recoveryPaths": [
    "清空搜索恢复示例邮件列表"
  ]
};
const pageContentRecipes = {
  "schemaVersion": 1,
  "blueprintRef": {
    "id": "coremail-inbox"
  },
  "recipes": [
    {
      "id": "write-recipe",
      "contentGroupId": "write",
      "region": "primary-navigation",
      "compositionId": "write",
      "kind": "registered-composition",
      "bindingIds": [
        "compose"
      ]
    },
    {
      "id": "folders-recipe",
      "contentGroupId": "folders",
      "region": "primary-navigation",
      "compositionId": "folders",
      "kind": "page-composite",
      "bindingIds": [
        "folder"
      ],
      "fields": [
        "id",
        "subject",
        "sender",
        "body",
        "receivedAt"
      ],
      "states": [
        "default"
      ],
      "missingCapability": "切换邮件文件夹与刷新计数",
      "registryQueries": [
        "切换邮件文件夹与刷新计数"
      ],
      "reviewedCandidates": [],
      "tokenRoles": [
        "space/5"
      ],
      "disposition": "page-owned"
    },
    {
      "id": "bottom-recipe",
      "contentGroupId": "bottom",
      "region": "primary-navigation",
      "compositionId": "bottom",
      "kind": "registered-composition",
      "bindingIds": [
        "app-0",
        "app-1",
        "app-2",
        "app-3"
      ]
    },
    {
      "id": "lookup-recipe",
      "contentGroupId": "lookup",
      "region": "secondary-list",
      "compositionId": "lookup",
      "kind": "registered-composition",
      "bindingIds": [
        "search"
      ]
    },
    {
      "id": "mail-list-recipe",
      "contentGroupId": "mail-list",
      "region": "secondary-list",
      "compositionId": "mail-list",
      "kind": "page-composite",
      "bindingIds": [
        "mail-list-accordion",
        "mail-reply-alert",
        "mail-list-checkbox",
        "mail-list-toolbar-icon-text-action",
        "mail-list-input",
        "mail-list-chips",
        "mail-list-select",
        "mail-list-status-tag",
        "schedule-calendar",
        "schedule-tabs",
        "mail-receive-progress"
      ],
      "fields": [
        "id",
        "subject",
        "sender",
        "body",
        "receivedAt"
      ],
      "states": [
        "default"
      ],
      "missingCapability": "搜索邮件并联动选中项和分组",
      "registryQueries": [
        "搜索邮件并联动选中项和分组"
      ],
      "reviewedCandidates": [],
      "tokenRoles": [
        "space/5"
      ],
      "disposition": "page-owned"
    },
    {
      "id": "mail-reader-recipe",
      "contentGroupId": "mail-reader",
      "region": "main-detail",
      "compositionId": "mail-reader",
      "kind": "page-composite",
      "bindingIds": [
        "mail-reader-input",
        "mail-reader-combobox",
        "mail-reader-textarea",
        "mail-reader-toolbar-icon-text-action",
        "mail-reader-status-tag",
        "mail-reader-dropdown-menu",
        "enclosure",
        "mail-date-picker",
        "mail-time-picker",
        "mail-badge",
        "mail-settings-item",
        "mail-switch",
        "compose-window",
        "compose-field"
      ],
      "fields": [
        "id",
        "subject",
        "sender",
        "body",
        "receivedAt"
      ],
      "states": [
        "default"
      ],
      "missingCapability": "更新当前邮件、会话和草稿",
      "registryQueries": [
        "更新当前邮件、会话和草稿"
      ],
      "reviewedCandidates": [],
      "tokenRoles": [
        "space/5"
      ],
      "disposition": "page-owned"
    },
    {
      "id": "system-detail-header-recipe",
      "contentGroupId": "system-detail-header",
      "region": "main-detail",
      "compositionId": "system-detail-header",
      "kind": "registered-composition",
      "bindingIds": [
        "system-detail-title"
      ]
    }
  ]
};
const stylePlan = {
  "schemaVersion": 1,
  "compositions": [
    {
      "id": "write",
      "region": "primary-navigation",
      "className": "tui-business-stack",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "folders",
      "region": "primary-navigation",
      "className": "tui-business-stack",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "bottom",
      "region": "primary-navigation",
      "className": "tui-primary-navigation-items",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "lookup",
      "region": "secondary-list",
      "className": "tui-business-stack",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "mail-list",
      "region": "secondary-list",
      "className": "tui-business-stack",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "mail-reader",
      "region": "main-detail",
      "className": "tui-business-stack",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    },
    {
      "id": "system-detail-header",
      "region": "main-detail",
      "tokenRoles": [
        "space/5"
      ],
      "componentBoundary": "preserve"
    }
  ]
};
const behaviorPlan = {
  "schemaVersion": 1,
  "interactions": [
    {
      "id": "mail-reply-alert",
      "kind": "component-native",
      "outcome": "关闭当前账号自动回复",
      "triggerBindingIds": [
        "mail-reply-alert"
      ]
    },
    {
      "id": "mail-settings-item",
      "kind": "component-native",
      "outcome": "展示邮件设置项及其控件",
      "triggerBindingIds": [
        "mail-settings-item"
      ]
    },
    {
      "id": "mail-switch",
      "kind": "component-native",
      "outcome": "切换邮件设置",
      "triggerBindingIds": [
        "mail-switch"
      ]
    },
    {
      "id": "mail-time-picker",
      "kind": "component-native",
      "outcome": "选择回复时间",
      "triggerBindingIds": [
        "mail-time-picker"
      ]
    },
    {
      "id": "mail-date-picker",
      "kind": "component-native",
      "outcome": "选择回复日期",
      "triggerBindingIds": [
        "mail-date-picker"
      ]
    },
    {
      "id": "do-compose",
      "kind": "open-secondary-page",
      "outcome": "写邮件",
      "secondaryPage": {
        "layout": "new-page"
      },
      "triggerBindingIds": [
        "compose"
      ]
    },
    {
      "id": "do-folder",
      "kind": "component-native",
      "outcome": "选择邮件文件夹",
      "triggerBindingIds": [
        "folder"
      ]
    },
    {
      "id": "do-app-0",
      "kind": "component-native",
      "outcome": "邮件",
      "triggerBindingIds": [
        "app-0"
      ]
    },
    {
      "id": "do-app-1",
      "kind": "component-native",
      "outcome": "日历",
      "triggerBindingIds": [
        "app-1"
      ]
    },
    {
      "id": "do-search",
      "kind": "component-native",
      "outcome": "搜索邮件，或直接描述你要找的内容",
      "triggerBindingIds": [
        "search"
      ]
    },
    {
      "id": "reply",
      "kind": "component-native",
      "outcome": "回复",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "reply-all",
      "kind": "component-native",
      "outcome": "回复全部",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "forward",
      "kind": "component-native",
      "outcome": "转发",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "mark-unread",
      "kind": "component-native",
      "outcome": "标为未读",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "mark-important",
      "kind": "component-native",
      "outcome": "标记旗标",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "delete",
      "kind": "component-native",
      "outcome": "删除",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "mail-list-accordion",
      "kind": "component-native",
      "outcome": "今天",
      "triggerBindingIds": [
        "mail-list-accordion"
      ]
    },
    {
      "id": "schedule-tabs",
      "kind": "component-native",
      "outcome": "切换日历视图",
      "triggerBindingIds": [
        "schedule-tabs"
      ]
    },
    {
      "id": "mail-list-checkbox",
      "kind": "component-native",
      "outcome": "选择邮件",
      "triggerBindingIds": [
        "mail-list-checkbox"
      ]
    },
    {
      "id": "mail-list-toolbar-icon-text-action",
      "kind": "component-native",
      "outcome": "多选",
      "triggerBindingIds": [
        "mail-list-toolbar-icon-text-action"
      ]
    },
    {
      "id": "mail-list-input",
      "kind": "component-native",
      "outcome": "发件人",
      "triggerBindingIds": [
        "mail-list-input"
      ]
    },
    {
      "id": "mail-list-chips",
      "kind": "component-native",
      "outcome": "有附件",
      "triggerBindingIds": [
        "mail-list-chips"
      ]
    },
    {
      "id": "mail-list-select",
      "kind": "component-native",
      "outcome": "时间",
      "triggerBindingIds": [
        "mail-list-select"
      ]
    },
    {
      "id": "mail-list-status-tag",
      "kind": "component-native",
      "outcome": "智慧搜索",
      "triggerBindingIds": [
        "mail-list-status-tag"
      ]
    },
    {
      "id": "mail-reader-input",
      "kind": "component-native",
      "outcome": "收件人",
      "triggerBindingIds": [
        "mail-reader-input"
      ]
    },
    {
      "id": "mail-reader-combobox",
      "kind": "component-native",
      "outcome": "字体和字号",
      "triggerBindingIds": [
        "mail-reader-combobox"
      ]
    },
    {
      "id": "mail-reader-textarea",
      "kind": "component-native",
      "outcome": "正文",
      "triggerBindingIds": [
        "mail-reader-textarea"
      ]
    },
    {
      "id": "mail-reader-toolbar-icon-text-action",
      "kind": "component-native",
      "outcome": "发送",
      "triggerBindingIds": [
        "mail-reader-toolbar-icon-text-action"
      ]
    },
    {
      "id": "mail-reader-status-tag",
      "kind": "component-native",
      "outcome": "离线演示",
      "triggerBindingIds": [
        "mail-reader-status-tag"
      ]
    },
    {
      "id": "mail-reader-dropdown-menu",
      "kind": "component-native",
      "outcome": "联系人",
      "triggerBindingIds": [
        "mail-reader-dropdown-menu"
      ]
    },
    {
      "id": "do-app-2",
      "kind": "component-native",
      "outcome": "联系人",
      "triggerBindingIds": [
        "app-2"
      ]
    },
    {
      "id": "do-app-3",
      "kind": "component-native",
      "outcome": "设置",
      "triggerBindingIds": [
        "app-3"
      ]
    },
    {
      "id": "move",
      "kind": "component-native",
      "outcome": "移动",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "translate",
      "kind": "component-native",
      "outcome": "翻译",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "export",
      "kind": "component-native",
      "outcome": "导出",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "print",
      "kind": "component-native",
      "outcome": "打印",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "zoom",
      "kind": "component-native",
      "outcome": "缩放",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "reedit",
      "kind": "component-native",
      "outcome": "再次编辑",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "recall",
      "kind": "component-native",
      "outcome": "撤回邮件",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    },
    {
      "id": "find",
      "kind": "component-native",
      "outcome": "查找",
      "triggerBindingIds": [
        "system-detail-title"
      ]
    }
  ]
};
function renderGeneratedPage() {
  return renderPatternHtml({
    contract: runtimePatternContract,
    mode: "runtime",
    framework: "html",
    structureDigest: "84b360921e6b91fe484091ef4b3d1b140ee142da3f2cfcaafff4b33b8a5357e5",
    slots: {
    "global-title-layer": renderHtmlComponent("titlebar", {"label":"Coremail","layout":"three-column","segmentRole":"primary-navigation","size":"large"}),
    "global-primary-action": "<div data-composition-id=\"write\" data-content-recipe=\"write-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"do-compose\">" + renderHtmlComponent("button", {"label":"写邮件","icon":"action/add","variant":"primary","size":"standard","mode":"text"}) + "</span>" + "</div>",
    "secondary-navigation-content": "<div data-composition-id=\"folders\" data-content-recipe=\"folders-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"do-folder\">" + renderHtmlComponent("sidebar", {"groups":[{"label":"zhaobohai@huawei.com","items":[{"label":"收件箱","icon":"navigation/inbox","selected":true},{"label":"未读邮件","icon":"navigation/mail-unread","selected":false},{"label":"旗标邮件","icon":"navigation/starred","selected":false},{"label":"草稿箱","icon":"navigation/drafts","selected":false},{"label":"发件箱","icon":"navigation/outbox","selected":false},{"label":"已发送","icon":"navigation/sent","selected":false},{"label":"已删除","icon":"navigation/deleted","selected":false},{"label":"垃圾邮件","icon":"navigation/spam","selected":false},{"label":"存档","icon":"navigation/archive","selected":false}]}]}) + "</span>" + "</div>",
    "primary-navigation-bottom": "<nav data-composition-id=\"bottom\" data-content-recipe=\"bottom-recipe\" class=\"tui-primary-navigation-items\" aria-label=\"一级导航\">" + "<span data-tui-behavior=\"do-app-0\">" + renderHtmlComponent("primary-navigation-item", {"label":"邮件","icon":"primary-level/mail","selected":true}) + "</span>" + "<span data-tui-behavior=\"do-app-1\">" + renderHtmlComponent("primary-navigation-item", {"label":"日历","icon":"primary-level/calendar","selected":false}) + "</span>" + "<span data-tui-behavior=\"do-app-2\">" + renderHtmlComponent("primary-navigation-item", {"label":"联系人","icon":"primary-level/contacts","selected":false}) + "</span>" + "<span data-tui-behavior=\"do-app-3\">" + renderHtmlComponent("primary-navigation-item", {"label":"设置","icon":"primary-level/settings","selected":false}) + "</span>" + "</nav>",
    "secondary-list-title": "<span data-tui-behavior=\"do-search\">" + renderHtmlComponent("search", {"placeholder":"搜索邮件，或直接描述你要找的内容","scopeOptions":["所有文件夹","当前文件夹"],"advancedSearch":true,"surface":"white"}) + "</span>",
    "main-detail-title": "<span data-tui-action-behaviors=\"{&quot;reply&quot;:&quot;reply&quot;,&quot;reply-all&quot;:&quot;reply-all&quot;,&quot;forward&quot;:&quot;forward&quot;,&quot;mark-unread&quot;:&quot;mark-unread&quot;,&quot;mark-important&quot;:&quot;mark-important&quot;,&quot;delete&quot;:&quot;delete&quot;,&quot;move&quot;:&quot;move&quot;,&quot;translate&quot;:&quot;translate&quot;,&quot;export&quot;:&quot;export&quot;,&quot;print&quot;:&quot;print&quot;,&quot;zoom&quot;:&quot;zoom&quot;,&quot;reedit&quot;:&quot;reedit&quot;,&quot;recall&quot;:&quot;recall&quot;,&quot;find&quot;:&quot;find&quot;}\">" + renderHtmlComponent("titlebar", {"label":"Coremail","paneTitle":"更新当前邮件、会话和草稿","size":"large","layout":"three-column","segmentRole":"main-detail","slots":{"main-detail-actions":[{"id":"reply","label":"回复","icon":"action/reply","buttonType":"icon-text-ghost"},{"id":"reply-all","label":"回复全部","icon":"action/reply-all","buttonType":"icon-text-ghost"},{"id":"forward","label":"转发","icon":"action/forward","buttonType":"icon-text-ghost"},{"id":"mark-unread","label":"标为未读","icon":"action/mark-unread","buttonType":"icon-text-ghost"},{"id":"mark-important","label":"标记旗标","icon":"action/mark-important","buttonType":"icon-text-ghost"},{"id":"delete","label":"删除","icon":"action/delete","buttonType":"icon-text-ghost"},{"id":"move","label":"移动","icon":"navigation/forward","buttonType":"icon-text-ghost"},{"id":"translate","label":"翻译","icon":"navigation/list","buttonType":"icon-text-ghost"},{"id":"export","label":"导出","icon":"action/download","buttonType":"icon-text-ghost"},{"id":"print","label":"打印","icon":"object/file","buttonType":"icon-text-ghost"},{"id":"zoom","label":"缩放","icon":"field/search","buttonType":"icon-text-ghost"},{"id":"reedit","label":"再次编辑","icon":"action/rename","buttonType":"icon-text-ghost"},{"id":"recall","label":"撤回邮件","icon":"navigation/back","buttonType":"icon-text-ghost"},{"id":"find","label":"查找","icon":"field/search","buttonType":"icon-text-ghost"}]}}) + "</span>"
    },
    regionContent: {
    "primary-navigation": "",
    "secondary-list": "<div data-composition-id=\"lookup\" data-content-recipe=\"lookup-recipe\" class=\"tui-business-stack\">" + "" + "</div>" + "<div data-composition-id=\"mail-list\" data-content-recipe=\"mail-list-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"mail-list-accordion\">" + renderHtmlComponent("accordion", {"title":"今天"}) + "</span>" + "<span data-tui-behavior=\"mail-reply-alert\">" + renderHtmlComponent("alert", {"title":"关闭","detail":"自动回复已开启"}) + "</span>" + "<span data-tui-behavior=\"mail-list-checkbox\">" + renderHtmlComponent("checkbox", {"label":"选择邮件"}) + "</span>" + "<span data-tui-behavior=\"mail-list-toolbar-icon-text-action\">" + renderHtmlComponent("button", {"label":"多选","icon":"action/multi-select","variant":"ghost","size":"standard","mode":"icon-text"}) + "</span>" + "<span data-tui-behavior=\"mail-list-input\">" + renderHtmlComponent("input", {"label":"发件人"}) + "</span>" + "<span data-tui-behavior=\"mail-list-chips\">" + renderHtmlComponent("chips", {"label":"有附件"}) + "</span>" + "<span data-tui-behavior=\"mail-list-select\">" + renderHtmlComponent("select", {"label":"时间"}) + "</span>" + "<span data-tui-behavior=\"mail-list-status-tag\">" + renderHtmlComponent("status-tag", {"label":"智慧搜索"}) + "</span>" + renderHtmlComponent("calendar", {}) + "<span data-tui-behavior=\"schedule-tabs\">" + renderHtmlComponent("tabs", {}) + "</span>" + renderHtmlComponent("progress", {"value":0}) + "</div>",
    "main-detail": "<div data-composition-id=\"system-detail-header\" data-content-recipe=\"system-detail-header-recipe\">" + "" + "</div>" + "<div data-composition-id=\"mail-reader\" data-content-recipe=\"mail-reader-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"mail-reader-input\">" + renderHtmlComponent("input", {"label":"收件人"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-combobox\">" + renderHtmlComponent("combobox", {"label":"字体和字号"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-textarea\">" + renderHtmlComponent("textarea", {"label":"正文"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-toolbar-icon-text-action\">" + renderHtmlComponent("button", {"label":"发送","icon":"navigation/sent","variant":"ghost","size":"standard","mode":"icon-text"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-status-tag\">" + renderHtmlComponent("status-tag", {"label":"离线演示"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-dropdown-menu\">" + renderHtmlComponent("dropdown-menu", {"label":"联系人"}) + "</span>" + renderHtmlComponent("attachment", {"name":"邮件附件","meta":"附件大小"}) + "<span data-tui-behavior=\"mail-date-picker\">" + renderHtmlComponent("date-picker", {"label":"日期"}) + "</span>" + "<span data-tui-behavior=\"mail-time-picker\">" + renderHtmlComponent("time-picker", {"label":"时间"}) + "</span>" + renderHtmlComponent("badge", {"label":"4"}) + "<span data-tui-behavior=\"mail-settings-item\">" + renderHtmlComponent("list-card", {"title":"邮件设置"}) + "</span>" + "<span data-tui-behavior=\"mail-switch\">" + renderHtmlComponent("switch", {"label":"会话模式"}) + "</span>" + renderHtmlComponent("semi-modal", {"title":"写邮件","size":"xl"}) + renderHtmlComponent("form-field", {"label":"收件人"}) + "</div>"
    }
  });
}

Object.defineProperty(__exports,"patternContract",{enumerable:true,get:()=>patternContract});
Object.defineProperty(__exports,"titlebarScene",{enumerable:true,get:()=>titlebarScene});
Object.defineProperty(__exports,"runtimePatternContract",{enumerable:true,get:()=>runtimePatternContract});
Object.defineProperty(__exports,"pageBlueprint",{enumerable:true,get:()=>pageBlueprint});
Object.defineProperty(__exports,"pageContentRecipes",{enumerable:true,get:()=>pageContentRecipes});
Object.defineProperty(__exports,"stylePlan",{enumerable:true,get:()=>stylePlan});
Object.defineProperty(__exports,"behaviorPlan",{enumerable:true,get:()=>behaviorPlan});
Object.defineProperty(__exports,"renderGeneratedPage",{enumerable:true,get:()=>renderGeneratedPage});
},
4:(__exports,__require)=>{
const render0=__require(5)["render"];
const render1=__require(13)["render"];
const render2=__require(14)["render"];
const render3=__require(16)["render"];
const render4=__require(17)["render"];
const render5=__require(18)["render"];
const render6=__require(20)["render"];
const render7=__require(21)["render"];
const render8=__require(22)["render"];
const render9=__require(25)["render"];
const render10=__require(27)["render"];
const render11=__require(29)["render"];
const render12=__require(30)["render"];
const render13=__require(33)["render"];
const render14=__require(35)["render"];
const render15=__require(36)["render"];
const render16=__require(37)["render"];
const render17=__require(32)["render"];
const render18=__require(38)["render"];
const render19=__require(40)["render"];
const render20=__require(41)["render"];
const render21=__require(42)["render"];
const render22=__require(43)["render"];
const render23=__require(44)["render"];
const render24=__require(45)["render"];
const render25=__require(46)["render"];


































const components = Object.freeze({ "accordion": render0, "alert": render1, "attachment": render2, "badge": render3, "button": render4, "calendar": render5, "checkbox": render6, "chips": render7, "combobox": render8, "date-picker": render9, "dropdown-menu": render10, "form-field": render11, "input": render12, "list-card": render13, "primary-navigation-item": render14, "progress": render15, "search": render16, "select": render17, "semi-modal": render18, "sidebar": render19, "status-tag": render20, "switch": render21, "tabs": render22, "textarea": render23, "time-picker": render24, "titlebar": render25 });
const selectedComponentIds = Object.freeze(Object.keys(components));
function renderHtmlComponent(id, options = {}) {
  if (!Object.hasOwn(components, id)) throw new Error("Component is not prepared for this page: " + id);
  return components[id](options);
}

Object.defineProperty(__exports,"bindColorReferences",{enumerable:true,get:()=>__require(49)["bindColorReferences"]});
Object.defineProperty(__exports,"selectSidebarItem",{enumerable:true,get:()=>__require(52)["selectSidebarItem"]});
Object.defineProperty(__exports,"toggleDisclosure",{enumerable:true,get:()=>__require(53)["toggleDisclosure"]});
Object.defineProperty(__exports,"collectHtmlComponentEvidence",{enumerable:true,get:()=>__require(54)["collectHtmlComponentEvidence"]});
Object.defineProperty(__exports,"bindInputTagEntry",{enumerable:true,get:()=>__require(57)["bindInputTagEntry"]});
Object.defineProperty(__exports,"bindTitlebarOverflow",{enumerable:true,get:()=>__require(58)["bindTitlebarOverflow"]});
Object.defineProperty(__exports,"bindComponentInteractions",{enumerable:true,get:()=>__require(59)["bindComponentInteractions"]});
Object.defineProperty(__exports,"createModuleRenderer",{enumerable:true,get:()=>__require(61)["createModuleRenderer"]});
Object.defineProperty(__exports,"selectedComponentIds",{enumerable:true,get:()=>selectedComponentIds});
Object.defineProperty(__exports,"renderHtmlComponent",{enumerable:true,get:()=>renderHtmlComponent});
},
5:(__exports,__require)=>{
const disclosureState=__require(6)["disclosureState"];
const renderMarkup=__require(12)["renderMarkup"];



const componentId = "accordion";
const renderer = ({ title, label, detail = "基础信息、成员与通知方式", expanded = false, contentId = "accordion-content", disabled = false, state = "default", ...options } = {}) =>
  disclosureState(componentId, { ...options, title: title ?? label ?? "项目设置", detail, expanded, contentId, disabled, state });
const render = options => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
6:(__exports,__require)=>{
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];
const slot=__require(10)["slot"];
const attrs=__require(11)["attrs"];





const disclosureState = (id, { title = "更多信息", detail = "点击展开查看详情", content, expanded = false, disabled = false, state = "default", filled = false, surfaceStyle, variant: rawVariant, contentId = `${id}-content` } = {}) => {
  const isAccordion = id === "accordion";
  const isFilled = isAccordion && (Boolean(filled) || surfaceStyle === "filled" || rawVariant === "filled");
  const triggerContent = isAccordion
    ? `${icon("navigation/chevron-right", "", { size: 20 })}<span data-slot="label" data-typography-role="body-m">${escapeHtml(title)}</span>`
    : `<span data-slot="label" data-typography-role="body-m">${escapeHtml(title)}</span>${icon("navigation/chevron-down", "", { size: 20 })}`;
  const isExpanded = Boolean(expanded) || state === "open";
  const isDisabled = Boolean(disabled) || state === "disabled";
  const resolvedState = isDisabled ? "disabled" : isExpanded ? "open" : ["hover", "pressed", "focus"].includes(state) ? state : "default";
  const contentMarkup = content === undefined ? escapeHtml(detail) : slot(content);
  const variant = isFilled ? "filled" : isExpanded ? "open" : "default";
  const surfaceAttr = isFilled ? ' data-surface-style="filled"' : "";
  return `<div class="tui-disclosure" data-disclosure-component="${id}"${surfaceAttr}><button class="tui-component tui-disclosure__trigger" ${attrs(id, `${isAccordion ? "Accordion" : "Collapsible"}/Default`, variant, resolvedState, surfaceAttr)} type="button"${isDisabled ? " disabled" : ""} aria-expanded="${isExpanded}" aria-controls="${escapeHtml(contentId)}" data-typography-role="body-m">${triggerContent}</button><div class="tui-disclosure__content" id="${escapeHtml(contentId)}" data-slot="content"${isExpanded ? "" : " hidden"} data-typography-role="body-l">${contentMarkup}</div></div>`;
};

Object.defineProperty(__exports,"disclosureState",{enumerable:true,get:()=>disclosureState});
},
7:(__exports,__require)=>{
const iconMarkup=__require(8)["iconMarkup"];


const icon = (name, className = "", options = {}) => iconMarkup(name, options).replace("class=\"", `class=\"${className ? `${className} ` : ""}`);

Object.defineProperty(__exports,"icon",{enumerable:true,get:()=>icon});
},
8:(__exports,__require)=>{

// Generated from packages/components-html/src/component-icons.svg. Do not edit by hand.
const iconDefinitions = {
  "action/add": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M5 12h14\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 5v14\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "plus"
  },
  "action/archive": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 12h4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "archive"
  },
  "action/check": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 12 2 2 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-check"
  },
  "action/close": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M18 6 6 18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m6 6 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "x"
  },
  "action/copy": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "copy"
  },
  "action/delete": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M10 11v6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 11v6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 6h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "trash-2"
  },
  "action/download": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M12 15V3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m7 10 5 5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "download"
  },
  "action/filter": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M2 5h20\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 12h12\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 19h6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "list-filter"
  },
  "action/forward": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m15 17 5-5-5-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 18v-2a4 4 0 0 1 4-4h12\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "forward"
  },
  "action/mark-important": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "flag"
  },
  "action/mark-unread": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "mail-open"
  },
  "action/more": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19\" cy=\"12\" r=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"5\" cy=\"12\" r=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "ellipsis"
  },
  "action/multi-select": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M16 5H3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 12H3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M11 19H3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 18 2 2 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "list-check"
  },
  "action/refresh": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21 3v5h-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 16H3v5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "refresh-cw"
  },
  "action/reply": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M20 18v-2a4 4 0 0 0-4-4H4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 17-5-5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "reply"
  },
  "action/reply-all": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m12 17-5-5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 18v-2a4 4 0 0 0-4-4H7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m7 17-5-5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "reply-all"
  },
  "action/rename": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M13 21h8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 5 4 4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "pencil-line"
  },
  "action/save": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "save"
  },
  "action/settings": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "settings"
  },
  "action/sort-ascending": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3 19h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 12H3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 5H3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "list-sort-ascending"
  },
  "field/search": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m21 21-4.34-4.34\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"11\" cy=\"11\" r=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "search"
  },
  "field/date": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M8 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 10h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "calendar-days"
  },
  "field/calendar": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M8 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 10h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "calendar-days"
  },
  "field/time": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 6v6h4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "clock-3"
  },
  "field/clock": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 6v6h4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "clock-3"
  },
  "navigation/archive": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 12h4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "archive"
  },
  "navigation/back": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m12 19-7-7 7-7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 12H5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "arrow-left"
  },
  "navigation/chevron-down": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m6 9 6 6 6-6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "chevron-down"
  },
  "navigation/chevron-right": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m9 18 6-6-6-6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "chevron-right"
  },
  "navigation/chevron-up": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m18 15-6-6-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "chevron-up"
  },
  "navigation/deleted": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M10 11v6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 11v6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 6h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "trash-2"
  },
  "navigation/drafts": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14.487 7.858A1 1 0 0 1 14 7V2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 18h1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "file-pen-line"
  },
  "navigation/forward": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M5 12h14\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m12 5 7 7-7 7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "arrow-right"
  },
  "navigation/grid": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "layout-grid"
  },
  "navigation/inbox": {
    "viewBox": "0 0 24 24",
    "content": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "inbox"
  },
  "navigation/contacts": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M18 21a8 8 0 0 0-16 0\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"8\" r=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "users-round"
  },
  "navigation/mail-unread": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "mail-open"
  },
  "navigation/outbox": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 12h16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "send-horizontal"
  },
  "navigation/list": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3 5h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 12h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 19h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 5h13\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 12h13\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 19h13\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "list"
  },
  "navigation/panel-left": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 3v18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "panel-left"
  },
  "navigation/recent": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 3v5h5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 7v5l4 2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "history"
  },
  "navigation/sent": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m21.854 2.147-10.94 10.939\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "send"
  },
  "navigation/spam": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M12 16h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 8v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "octagon-alert"
  },
  "navigation/starred": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "star"
  },
  "object/attachment": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "paperclip"
  },
  "object/file": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "file"
  },
  "object/avatar": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"7\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "user"
  },
  "object/device": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "smartphone"
  },
  "status/error": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 9-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 9 6 6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-x"
  },
  "status/danger": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 9-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 9 6 6\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-x"
  },
  "status/info": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 16v-4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 8h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "info"
  },
  "status/loading": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "loader-circle"
  },
  "status/neutral": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 12h8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-minus"
  },
  "status/success": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 12 2 2 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-check"
  },
  "status/warning": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "circle-alert"
  },
  "primary-level/overview": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "layout-grid"
  },
  "primary-level/calendar": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M8 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 10h18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "calendar-days"
  },
  "primary-level/contacts": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M18 21a8 8 0 0 0-16 0\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"8\" r=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "users-round"
  },
  "primary-level/mail": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "mail-open"
  },
  "primary-level/settings": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "lucide@1.24.0",
    "name": "settings"
  },
  "choice/check": {
    "viewBox": "0 0 13.9646 13.5884",
    "content": "<path d=\"M6.9995 10.2176C6.99984 10.2282 7 10.2388 7 10.2495C7 10.5225 6.89058 10.77 6.7132 10.9505C6.53174 11.1353 6.27902 11.25 5.9995 11.25C5.9888 11.25 5.97812 11.2498 5.9675 11.2495L1 11.2495C0.44772 11.2495 0 10.8018 0 10.2495C0 9.69722 0.44772 9.2495 1 9.2495L4.9995 9.2495L4.9995 1C4.9995 0.44772 5.44722 0 5.9995 0C6.5518 0 6.9995 0.44772 6.9995 1L6.9995 10.2176Z\" fill=\"rgb(255,255,255)\" fill-rule=\"evenodd\" transform=\"matrix(0.731354,0.681998,-0.681998,0.731354,8.25879,0)\" />\n  <path d=\"M8 10.2495C8 10.2344 7.99983 10.2193 7.9995 10.2044L7.9995 1C7.9995 -0.10458 7.10408 -1 5.9995 -1C4.89494 -1 3.9995 -0.10456 3.9995 1L3.9995 8.2495L1 8.2495C-0.104559 8.2495 -1 9.14494 -1 10.2495C-1 11.3541 -0.10456 12.2495 1 12.2495L5.95432 12.2495C5.96925 12.2498 5.98431 12.25 5.9995 12.25Q6.42018 12.25 6.77761 12.0996Q7.13331 11.95 7.42637 11.6515Q7.71313 11.3597 7.85654 11.0093Q8 10.6588 8 10.2495ZM7 10.2495C7 10.2388 6.99984 10.2282 6.9995 10.2176L6.9995 1C6.9995 0.44772 6.5518 0 5.9995 0C5.44722 0 4.9995 0.44772 4.9995 1L4.9995 9.2495L1 9.2495C0.44772 9.2495 0 9.69722 0 10.2495C0 10.8018 0.44772 11.2495 1 11.2495L5.9675 11.2495C5.97812 11.2498 5.9888 11.25 5.9995 11.25C6.27902 11.25 6.53174 11.1353 6.7132 10.9505C6.89058 10.77 7 10.5225 7 10.2495Z\" fill=\"rgb(0,0,0)\" fill-opacity=\"0.0470588244\" fill-rule=\"evenodd\" transform=\"matrix(0.731354,0.681998,-0.681998,0.731354,8.25879,0)\" />",
    "source": "asset",
    "path": "assets/icons/components/checkbox-check.svg",
    "preservePaint": true
  },
  "window/close": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(.707107 .707107 -.707107 .707107 6.75 5.68896)\"/>\n  <path d=\"M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(-.707107 .707107 .707107 .707107 17.25 5.68896)\"/>",
    "source": "asset",
    "path": "assets/icons/titlebar/window-close.svg"
  },
  "window/maximize": {
    "viewBox": "0 0 24 24",
    "content": "<path class=\"tui-window-bracket--tl\" d=\"M5.25 7.33333V10.8C5.25 11.22 5.58 11.55 6 11.55C6.42 11.55 6.75 11.22 6.75 10.8V7.33333C6.75 7.25279 6.76424 7.17815 6.79271 7.1094C6.82119 7.04065 6.8639 6.97781 6.92085 6.92085C6.97781 6.8639 7.04065 6.82119 7.1094 6.79271C7.17815 6.76424 7.25279 6.75 7.33333 6.75H10.8C11.22 6.75 11.55 6.42 11.55 6C11.55 5.58 11.22 5.25 10.8 5.25H7.33333C7.18252 5.25 7.0351 5.26561 6.89106 5.29683C6.76553 5.32404 6.64257 5.36311 6.52218 5.41403C6.40243 5.46467 6.2893 5.5253 6.18279 5.5959C6.06751 5.67231 5.95998 5.76041 5.86019 5.86019C5.76041 5.95998 5.67231 6.06751 5.5959 6.18279C5.5253 6.2893 5.46467 6.40243 5.41403 6.52218C5.36311 6.64257 5.32404 6.76553 5.29683 6.89106C5.26561 7.0351 5.25 7.18252 5.25 7.33333Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path class=\"tui-window-bracket--br\" d=\"M18.75 13.2C18.75 12.78 18.42 12.45 18 12.45C17.58 12.45 17.25 12.78 17.25 13.2V16.6667C17.25 16.7472 17.2358 16.8219 17.2073 16.8906C17.1788 16.9593 17.1361 17.0222 17.0791 17.0791C17.0222 17.1361 16.9593 17.1788 16.8906 17.2073C16.8219 17.2358 16.7472 17.25 16.6667 17.25H13.2C12.78 17.25 12.45 17.58 12.45 18C12.45 18.42 12.78 18.75 13.2 18.75H16.6667C16.8175 18.75 16.9649 18.7344 17.1089 18.7032C17.2344 18.676 17.3574 18.6369 17.4778 18.586C17.7272 18.4805 17.9478 18.3318 18.1398 18.1398C18.3318 17.9478 18.4805 17.7272 18.586 17.4778C18.6953 17.2193 18.75 16.9489 18.75 16.6667V13.2Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/>",
    "source": "asset",
    "path": "assets/icons/titlebar/window-maximize.svg"
  },
  "window/minimize": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M5.25 11.25H18.75C19.17 11.25 19.5 11.58 19.5 12C19.5 12.42 19.17 12.75 18.75 12.75H5.25C4.83 12.75 4.5 12.42 4.5 12C4.5 11.58 4.83 11.25 5.25 11.25Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/>",
    "source": "asset",
    "path": "assets/icons/titlebar/window-minimize.svg"
  }
};
const flatAliasAliases = Object.freeze({"action-add":"action/add","action-archive":"action/archive","action-check":"action/check","action-close":"action/close","action-copy":"action/copy","action-delete":"action/delete","action-download":"action/download","action-filter":"action/filter","action-forward":"action/forward","action-mark-important":"action/mark-important","action-mark-unread":"action/mark-unread","action-more":"action/more","action-multi-select":"action/multi-select","action-refresh":"action/refresh","action-reply":"action/reply","action-reply-all":"action/reply-all","action-rename":"action/rename","action-save":"action/save","action-settings":"action/settings","action-sort-ascending":"action/sort-ascending","field-search":"field/search","field-date":"field/date","field-calendar":"field/calendar","field-time":"field/time","field-clock":"field/clock","navigation-archive":"navigation/archive","navigation-back":"navigation/back","navigation-chevron-down":"navigation/chevron-down","navigation-chevron-right":"navigation/chevron-right","navigation-chevron-up":"navigation/chevron-up","navigation-deleted":"navigation/deleted","navigation-drafts":"navigation/drafts","navigation-forward":"navigation/forward","navigation-grid":"navigation/grid","navigation-inbox":"navigation/inbox","navigation-contacts":"navigation/contacts","navigation-mail-unread":"navigation/mail-unread","navigation-outbox":"navigation/outbox","navigation-list":"navigation/list","navigation-panel-left":"navigation/panel-left","navigation-recent":"navigation/recent","navigation-sent":"navigation/sent","navigation-spam":"navigation/spam","navigation-starred":"navigation/starred","object-attachment":"object/attachment","object-file":"object/file","object-avatar":"object/avatar","object-device":"object/device","status-error":"status/error","status-danger":"status/danger","status-info":"status/info","status-loading":"status/loading","status-neutral":"status/neutral","status-success":"status/success","status-warning":"status/warning","primary-level-overview":"primary-level/overview","primary-level-calendar":"primary-level/calendar","primary-level-contacts":"primary-level/contacts","primary-level-mail":"primary-level/mail","primary-level-settings":"primary-level/settings","choice-check":"choice/check","window-close":"window/close","window-maximize":"window/maximize","window-minimize":"window/minimize"});
const compatibilityAliases = Object.freeze({"disclosure-down":"navigation/chevron-down","disclosure-right":"navigation/chevron-right","disclosure-up":"navigation/chevron-up","window-minimize":"window/minimize","window-maximize":"window/maximize","window-close":"window/close","close":"action/close","trash":"action/delete","document":"object/file","download":"action/download","refresh":"action/refresh","add":"action/add","settings":"action/settings","search":"field/search","more":"action/more","grid":"navigation/grid","history":"navigation/recent","user":"object/avatar","panel-left":"navigation/panel-left","device":"object/device","calendar":"field/calendar","clock":"field/clock","info":"status/info","success":"status/success","warning":"status/warning","danger":"status/danger","neutral":"status/neutral","sync":"action/refresh"});
const sourceNameAliases = Object.freeze({"plus":"action/add","archive":"navigation/archive","circle-check":"status/success","x":"action/close","copy":"action/copy","trash-2":"navigation/deleted","download":"action/download","list-filter":"action/filter","forward":"action/forward","flag":"action/mark-important","mail-open":"primary-level/mail","ellipsis":"action/more","list-check":"action/multi-select","refresh-cw":"action/refresh","reply":"action/reply","reply-all":"action/reply-all","pencil-line":"action/rename","save":"action/save","settings":"primary-level/settings","list-sort-ascending":"action/sort-ascending","search":"field/search","calendar-days":"primary-level/calendar","clock-3":"field/clock","arrow-left":"navigation/back","chevron-down":"navigation/chevron-down","chevron-right":"navigation/chevron-right","chevron-up":"navigation/chevron-up","file-pen-line":"navigation/drafts","arrow-right":"navigation/forward","layout-grid":"primary-level/overview","inbox":"navigation/inbox","users-round":"primary-level/contacts","send-horizontal":"navigation/outbox","list":"navigation/list","panel-left":"navigation/panel-left","history":"navigation/recent","send":"navigation/sent","octagon-alert":"navigation/spam","star":"navigation/starred","paperclip":"object/attachment","file":"object/file","user":"object/avatar","smartphone":"object/device","circle-x":"status/danger","info":"status/info","loader-circle":"status/loading","circle-minus":"status/neutral","circle-alert":"status/warning"});
const semanticSuffixAliases = Object.freeze({"add":"action/add","copy":"action/copy","delete":"action/delete","download":"action/download","filter":"action/filter","mark-important":"action/mark-important","mark-unread":"action/mark-unread","more":"action/more","multi-select":"action/multi-select","refresh":"action/refresh","reply":"action/reply","reply-all":"action/reply-all","rename":"action/rename","save":"action/save","sort-ascending":"action/sort-ascending","search":"field/search","date":"field/date","time":"field/time","clock":"field/clock","back":"navigation/back","chevron-down":"navigation/chevron-down","chevron-right":"navigation/chevron-right","chevron-up":"navigation/chevron-up","deleted":"navigation/deleted","drafts":"navigation/drafts","grid":"navigation/grid","inbox":"navigation/inbox","mail-unread":"navigation/mail-unread","outbox":"navigation/outbox","list":"navigation/list","panel-left":"navigation/panel-left","recent":"navigation/recent","sent":"navigation/sent","spam":"navigation/spam","starred":"navigation/starred","attachment":"object/attachment","file":"object/file","avatar":"object/avatar","device":"object/device","error":"status/error","danger":"status/danger","info":"status/info","loading":"status/loading","neutral":"status/neutral","success":"status/success","warning":"status/warning","overview":"primary-level/overview","mail":"primary-level/mail","maximize":"window/maximize","minimize":"window/minimize"});
const unresolvedIconDefinition = Object.freeze({ viewBox: "0 0 24 24", content: "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 8v5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 16h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", source: "unresolved-fallback", name: "unresolved", manualFallback: true });
const iconSizes = Object.freeze({16: 16, 20: 20, 24: 24});
const iconStrokeWidths = Object.freeze({16: 1, 20: 1.25, 24: 1.5});
const escapeAttribute = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const normalizeLookup = (value) => String(value ?? "").trim().replace(/^lucide(?::|\/)/i, "").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
function resolveIcon(name) {
  const requestedAlias = String(name ?? "").trim();
  const exact = iconDefinitions[requestedAlias];
  if (exact) return { ...exact, resolvedAlias: requestedAlias, resolution: "canonical", requestedAlias };
  const normalized = normalizeLookup(requestedAlias);
  const flatAlias = flatAliasAliases[normalized];
  if (flatAlias && iconDefinitions[flatAlias]) return { ...iconDefinitions[flatAlias], resolvedAlias: flatAlias, resolution: "flat-alias", requestedAlias };
  const compatibilityAlias = compatibilityAliases[normalized];
  if (compatibilityAlias && iconDefinitions[compatibilityAlias]) return { ...iconDefinitions[compatibilityAlias], resolvedAlias: compatibilityAlias, resolution: "compatibility-alias", requestedAlias };
  const sourceAlias = sourceNameAliases[normalized];
  if (sourceAlias && iconDefinitions[sourceAlias]) return { ...iconDefinitions[sourceAlias], resolvedAlias: sourceAlias, resolution: "source-name", requestedAlias };
  const suffixAlias = semanticSuffixAliases[normalized.split("/").at(-1)];
  if (suffixAlias && iconDefinitions[suffixAlias]) return { ...iconDefinitions[suffixAlias], resolvedAlias: suffixAlias, resolution: "semantic-suffix", requestedAlias };
  return { ...unresolvedIconDefinition, resolvedAlias: null, resolution: "unresolved-fallback", requestedAlias };
}
let projectIconAssets = {};

function setProjectIconAssets(assets) {
  projectIconAssets = assets;
}

function iconMarkup(name, { size = 20, decorative = true, ariaLabel = "", iconStyle = "regular" } = {}) {
  if (!["regular", "solid"].includes(iconStyle)) throw new Error(`Unsupported icon style: ${iconStyle}`);
  if (![16, 20, 24].includes(Number(size))) throw new Error(`Unsupported icon display size: ${size}`);
  const definition = resolveIcon(name);
  const label = decorative ? " aria-hidden=\"true\"" : ` role=\"img\" aria-label=\"${String(ariaLabel).replaceAll("\"", "&quot;")}\"`;
  const pair = Object.hasOwn(projectIconAssets, definition.resolvedAlias) && projectIconAssets[definition.resolvedAlias];
  const source = pair ? "harmonyos-iconplus" : definition.source;
  const viewBox = pair ? "0 0 24 24" : definition.viewBox;
  const content = pair
    ? pair.map((url, index) => `<image class="tui-icon-theme-${index === 0 ? 'light' : 'dark'}" width="24" height="24" href="${escapeAttribute(url)}"/>`).join("")
    : definition.content;
  return `<svg class=\"tui-icon tui-icon--${iconStyle}\" viewBox=\"${viewBox}\" width=\"${size}\" height=\"${size}\" data-icon-alias=\"${name}\" data-icon-size=\"${size}\" data-display-size-token=\"size/${size}\" data-icon-kind=\"${iconStyle}\" data-icon-source=\"${source}\"${label}>${content}</svg>`;
}

Object.defineProperty(__exports,"iconDefinitions",{enumerable:true,get:()=>iconDefinitions});
Object.defineProperty(__exports,"iconSizes",{enumerable:true,get:()=>iconSizes});
Object.defineProperty(__exports,"iconStrokeWidths",{enumerable:true,get:()=>iconStrokeWidths});
Object.defineProperty(__exports,"resolveIcon",{enumerable:true,get:()=>resolveIcon});
Object.defineProperty(__exports,"setProjectIconAssets",{enumerable:true,get:()=>setProjectIconAssets});
Object.defineProperty(__exports,"iconMarkup",{enumerable:true,get:()=>iconMarkup});
},
9:(__exports,__require)=>{


const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

Object.defineProperty(__exports,"escapeHtml",{enumerable:true,get:()=>escapeHtml});
},
10:(__exports,__require)=>{


const slot = (value, fallback = "") => value === undefined || value === null ? fallback : String(value);

Object.defineProperty(__exports,"slot",{enumerable:true,get:()=>slot});
},
11:(__exports,__require)=>{

const attrs = (id, logicalName, variant = "default", state = "default", extra = "") =>
  `data-component="${id}" data-renderer-key="${id}" data-logical-component="${logicalName}" data-variant="${variant}" data-state="${state}" data-framework="html"${extra}`;

Object.defineProperty(__exports,"attrs",{enumerable:true,get:()=>attrs});
},
12:(__exports,__require)=>{
const escapeHtml=__require(9)["escapeHtml"];

function renderMarkup(name, options, renderer) {
  const resolvedOptions = name === 'checkbox' && options ? {checked: false, description: '', ...options} : options;
  const markup = renderer(resolvedOptions);
  if (/\bdata-renderer-key=/.test(markup)) return markup;
  return markup.replace(/(<[a-z][^>]*\bdata-component="[^"]+")/i, '$1 data-renderer-key="' + escapeHtml(name) + '"');
}

Object.defineProperty(__exports,"renderMarkup",{enumerable:true,get:()=>renderMarkup});
},
13:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];





const feedbackIcon = (id, tone) => ({ info: "status/info", success: "status/success", warning: "status/warning", danger: "status/danger", neutral: "status/neutral" }[tone] ?? "status/info");

const feedbackRole = (id, tone) => id === "alert" && (tone === "warning" || tone === "danger") ? "alert" : "status";

const feedbackState = (id, tone, title, message, { disabled = false, state = "default" } = {}) => `<div class="tui-component tui-${id} tui-${id}--${escapeHtml(tone)}" ${attrs(id, `${id[0].toUpperCase()}${id.slice(1)}/Default`, tone, disabled ? "disabled" : state)} role="${feedbackRole(id, tone)}"><span class="tui-${id}__icon">${icon(feedbackIcon(id, tone), "", { size: 20 })}</span><span class="tui-${id}__message" data-slot="content" data-typography-role="${id === "toast" ? "body-m" : "subtitle-s"}">${escapeHtml(message ?? title)}</span>${id === "alert" ? `<span class="tui-alert__actions" data-slot="actions"><button class="tui-button tui-button--ghost tui-alert__action" type="button" data-slot="action" data-variant="ghost" data-mode="text" data-size="small" data-button-type="small-ghost" data-typography-role="body-m"${disabled ? " disabled" : ""}>${escapeHtml(title)}</button><button class="tui-icon-button" data-slot="close" type="button" aria-label="关闭"${disabled ? " disabled" : ""}>${icon("action/close", "", { size: 20 })}</button></span>` : `<button class="tui-icon-button" data-slot="close" type="button" aria-label="关闭"${disabled ? " disabled" : ""}>${icon("action/close", "", { size: 20 })}</button>`}</div>`;

const alertState = ({ tone, variant, title = "查看详情", message, detail, disabled = false, state = "default" } = {}) =>
  feedbackState("alert", tone ?? variant ?? "info", title, message ?? detail ?? "系统将在今晚自动完成更新。", { disabled, state });

const componentId = "alert";
const renderer = (options = {}) => alertState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"feedbackIcon",{enumerable:true,get:()=>feedbackIcon});
Object.defineProperty(__exports,"feedbackRole",{enumerable:true,get:()=>feedbackRole});
Object.defineProperty(__exports,"feedbackState",{enumerable:true,get:()=>feedbackState});
Object.defineProperty(__exports,"alertState",{enumerable:true,get:()=>alertState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
14:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const icon=__require(15)["icon"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];





const slot = (value, fallback = "") => value === undefined || value === null ? fallback : String(value);

const attachmentActions = ({ disabled = false } = {}) => `<span class="tui-attachment__actions" data-slot="actions"><button class="tui-icon-button tui-attachment__menu-trigger" data-slot="menu-trigger" type="button" aria-label="打开附件操作菜单" aria-haspopup="menu" aria-expanded="false"${disabled ? " disabled" : ""}>${icon("navigation/chevron-down", 20)}</button><div class="tui-button-dropdown__menu tui-attachment__menu tui-advanced-menu__panel" data-slot="menu" role="menu" hidden><button class="tui-button-dropdown__item tui-advanced-menu__item" type="button" role="menuitem" data-action="open" data-typography-role="body-l">打开</button><button class="tui-button-dropdown__item tui-advanced-menu__item" type="button" role="menuitem" data-action="save-as" data-typography-role="body-l">另存为</button><button class="tui-button-dropdown__item tui-advanced-menu__item" type="button" role="menuitem" data-action="copy" data-typography-role="body-l">复制</button></div></span>`;

const attachment = (options = {}) => {
  const { items, ...single } = options;
  if (Array.isArray(items)) {
    return `<div class="tui-component tui-attachment-list" data-component="attachment" data-logical-component="Attachment/Default" data-variant="collection" data-state="default" data-framework="html" role="list">${items.map((item) => attachment(item)).join("")}</div>`;
  }
  const { type = "PDF", name = "项目说明.pdf", meta = "2.4 MB · 已上传", leading, content, actions, disabled = false } = single;
  return `<article class="tui-component tui-attachment" ${attrs("attachment", "Attachment/Default", "default", disabled ? "disabled" : "default")}${disabled ? " aria-disabled=\"true\"" : ""}>${slot(leading, `<span class="tui-attachment__type" data-slot="leading" data-typography-role="body-s">${escapeHtml(type)}</span>`)}${slot(content, `<div data-slot="content"><strong data-slot="title" data-typography-role="subtitle-s">${escapeHtml(name)}</strong><small data-slot="description" data-typography-role="body-s">${escapeHtml(meta)}</small></div>`)}${slot(actions, attachmentActions({ disabled }))}</article>`;
};

const componentId = "attachment";
const renderer = attachment;
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"slot",{enumerable:true,get:()=>slot});
Object.defineProperty(__exports,"attachmentActions",{enumerable:true,get:()=>attachmentActions});
Object.defineProperty(__exports,"attachment",{enumerable:true,get:()=>attachment});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
15:(__exports,__require)=>{
const iconMarkup=__require(8)["iconMarkup"];


const icon = (name, size = 20, kind = "auto") => iconMarkup(name, { size, kind });

Object.defineProperty(__exports,"icon",{enumerable:true,get:()=>icon});
},
16:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];




const badgeState = ({ label = "进行中", tone = "info" } = {}) => `<span class="tui-component tui-badge tui-badge--${escapeHtml(tone)}" ${attrs("badge", "Badge/Default", tone, "default")} data-typography-role="body-s">${escapeHtml(label)}</span>`;

const componentId = "badge";
const renderer = (options = {}) => badgeState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"badgeState",{enumerable:true,get:()=>badgeState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
17:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];





const buttonTypeName = (variant = "primary") => {
  if (variant === "secondary") return "Secondary";
  if (variant === "secondary-neutral") return "Secondary Neutral";
  if (variant === "ghost") return "Ghost";
  return "Primary";
};

const logicalNameForButton = ({ mode = "text", variant = "primary", iconOnly = false } = {}) => {
  if (mode === "icon-text") return `Icon Text Button/${buttonTypeName(variant)}/Default`;
  if (mode === "icon") return `Icon Button/${variant === "secondary" ? "Secondary" : "Ghost"}/Default`;
  if (mode === "split-dropdown") return `Split Dropdown Button/${iconOnly ? "Icon Only" : "Icon Text"}/Default`;
  return `Button/${buttonTypeName(variant)}/Default`;
};

const buttonContent = ({ label, iconName, icon: iconAlias, mode = "text", size = "standard", iconSize = null, includeChevron = false }) => {
  const resolvedIcon = iconName ?? iconAlias;
  const iconMarkup = resolvedIcon ? `<span data-slot="icon">${icon(resolvedIcon, "", iconSize ? { size: iconSize } : {})}</span>` : "";
  const labelMarkup = mode === "icon" ? "" : `<span data-slot="label" data-typography-role="${size === "small" ? "body-m" : "body-l"}">${escapeHtml(label)}</span>`;
  // Button dropdown chevrons use the shared 20px medium icon rule. Keep the
  // SVG's data-icon-size in sync with its CSS box and 1.25px outline weight.
  const chevronMarkup = includeChevron ? `<span data-slot="trigger">${icon("navigation/chevron-down", "", { size: 20 })}</span>` : "";
  return `${iconMarkup}${labelMarkup}${chevronMarkup}`;
};

const renderButton = ({
  label = "新建项目",
  variant = "primary",
  size = "standard",
  mode = "text",
  logicalName,
  iconName,
  icon,
  iconSize = null,
  disabled = false,
  state,
  className = "",
  extraAttrs = ""
} = {}) => {
  const resolvedState = state ?? (disabled ? "disabled" : "default");
  const resolvedLogicalName = logicalName ?? logicalNameForButton({ mode, variant });
  const disabledAttr = disabled ? " disabled" : "";
  const modeClass = mode === "icon" ? " tui-button--icon" : "";
  const typeAttrs = mode === "icon" ? ` aria-label="${escapeHtml(label)}"` : "";
  return `<button class="tui-component tui-button${modeClass}${className ? ` ${className}` : ""}" type="button" ${attrs("button", resolvedLogicalName, variant, resolvedState, ` data-mode="${mode}" data-size="${size}"`)}${typeAttrs}${extraAttrs}${disabledAttr}>${buttonContent({ label, iconName, icon, mode, size, iconSize })}</button>`;
};

const renderSplitDropdown = ({ label = "导出文件", iconName = "action/download", variant = "ghost", disabled = false, iconOnly = false, menuItems = ["导出为 PDF", "复制分享链接", "发送到设备"] } = {}) => {
  const resolvedVariant = ["secondary", "secondary-neutral", "ghost"].includes(variant) ? variant : "ghost";
  const state = disabled ? "disabled" : "default";
  const logicalName = logicalNameForButton({ mode: "split-dropdown", variant: resolvedVariant, iconOnly });
  const mainLabel = iconOnly ? "" : `<span data-slot="label" data-typography-role="body-l">${escapeHtml(label)}</span>`;
  // Split-button leading icons are 20px (1.25px outline), while the
  // adjacent chevron is the smaller 16px control icon.
  const mainIcon = `<span data-slot="icon">${icon(iconName, "", { size: 20 })}</span>`;
  const main = `<button class="tui-component tui-button tui-split-button__main${iconOnly ? " tui-split-button__main--icon" : ""}" type="button" ${attrs("button", logicalName, resolvedVariant, state, ` data-mode="split-dropdown" data-size="standard"`)}${iconOnly ? ` aria-label="${escapeHtml(label)}"` : ""}${disabled ? " disabled" : ""}>${mainIcon}${mainLabel}</button>`;
  const trigger = `<button class="tui-component tui-button tui-split-button__trigger" type="button" ${attrs("button", logicalName, resolvedVariant, state, ` data-mode="split-dropdown" data-size="standard"`)} aria-label="展开更多操作" aria-haspopup="menu" aria-expanded="false"${disabled ? " disabled" : ""}>${icon("navigation/chevron-down", "", { size: 16 })}</button>`;
  const menu = menuItems.map((item) => `<button class="tui-button-dropdown__item tui-advanced-menu__item" type="button" role="menuitem">${escapeHtml(item)}</button>`).join("");
  return `<div class="tui-component tui-split-button${iconOnly ? " tui-split-button--icon" : ""}" data-component="button" data-logical-component="${logicalName}" data-variant="${resolvedVariant}" data-state="${state}" data-mode="split-dropdown" data-framework="html"><div class="tui-split-button__control">${main}${trigger}</div><div class="tui-button-dropdown__menu tui-advanced-menu__panel" role="menu" hidden>${menu}</div></div>`;
};

const renderIconTextDropdown = ({ label = "新建项目", iconName = "action/add", variant = "secondary", size = "standard", disabled = false, menuItems = ["新建文档", "新建表格", "从模板创建"] } = {}) => {
  const resolvedVariant = ["secondary", "secondary-neutral", "ghost"].includes(variant) ? variant : "secondary";
  const state = disabled ? "disabled" : "default";
  const logicalName = logicalNameForButton({ mode: "icon-text", variant: resolvedVariant });
  const trigger = `<button class="tui-component tui-button tui-button-dropdown__trigger" type="button" ${attrs("button", logicalName, resolvedVariant, state, ` data-mode="icon-text" data-size="${size}"`)} aria-haspopup="menu" aria-expanded="false"${disabled ? " disabled" : ""}>${buttonContent({ label, iconName, mode: "icon-text", size, includeChevron: true })}</button>`;
  const menu = menuItems.map((item) => `<button class="tui-button-dropdown__item tui-advanced-menu__item" type="button" role="menuitem">${escapeHtml(item)}</button>`).join("");
  return `<div class="tui-button-dropdown" data-dropdown-mode="icon-text" data-variant="${resolvedVariant}">${trigger}<div class="tui-button-dropdown__menu tui-advanced-menu__panel" role="menu" hidden>${menu}</div></div>`;
};

const componentId = "button";
const renderer = (options = {}) => {
  if (options?.icon && !options.iconName) options = { ...options, iconName: options.icon };
  if (options?.mode === "split-dropdown") return renderSplitDropdown(options);
  if (options?.mode === "icon-text-dropdown") return renderIconTextDropdown(options);
  return renderButton(options);
};
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"buttonTypeName",{enumerable:true,get:()=>buttonTypeName});
Object.defineProperty(__exports,"logicalNameForButton",{enumerable:true,get:()=>logicalNameForButton});
Object.defineProperty(__exports,"buttonContent",{enumerable:true,get:()=>buttonContent});
Object.defineProperty(__exports,"renderButton",{enumerable:true,get:()=>renderButton});
Object.defineProperty(__exports,"renderSplitDropdown",{enumerable:true,get:()=>renderSplitDropdown});
Object.defineProperty(__exports,"renderIconTextDropdown",{enumerable:true,get:()=>renderIconTextDropdown});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
18:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const icon=__require(15)["icon"];
const calendarWeekMarkup=__require(19)["calendarWeekMarkup"];
const calendarDayMarkup=__require(19)["calendarDayMarkup"];





const calendar = ({ selectedDay = "7", size = "default", eventDays, className = "" } = {}) => {
  const isSmall = size === "small";
  const titleRole = isSmall ? "body-l" : "title-s";
  const cellRole = isSmall ? "body-s" : "body-l";
  const iconSize = isSmall ? 16 : 20;
  const classes = ["tui-component", "tui-calendar", isSmall ? "tui-calendar--small" : "", className].filter(Boolean).join(" ");
  const sizeAttr = isSmall ? ' data-size="small"' : "";
  return `<section class="${classes}" ${attrs("calendar", isSmall ? "Calendar/Small" : "Calendar/Default", isSmall ? "small" : "default", "default", sizeAttr)}><header><button class="tui-icon-button tui-calendar__prev" type="button" aria-label="上个月">${icon("navigation/chevron-right", iconSize)}</button><strong data-typography-role="${titleRole}">2026 年 08 月</strong><button class="tui-icon-button tui-calendar__next" type="button" aria-label="下个月">${icon("navigation/chevron-right", iconSize)}</button></header>${calendarWeekMarkup("tui-calendar__week", cellRole)}${calendarDayMarkup("tui-calendar__days", selectedDay, cellRole, eventDays)}</section>`;
};

const componentId = "calendar";
const renderer = calendar;
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"calendar",{enumerable:true,get:()=>calendar});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
19:(__exports,__require)=>{

const calendarDays = [
  "27", "28", "29", "30", "31", "1", "2",
  "3", "4", "5", "6", "7", "8", "9",
  "10", "11", "12", "13", "14", "15", "16",
  "17", "18", "19", "20", "21", "22", "23",
  "24", "25", "26", "27", "28", "29", "30",
  "31", "1", "2", "3", "4", "5", "6"
];

const calendarWeekdays = ["一", "二", "三", "四", "五", "六", "日"];

const calendarWeekMarkup = (className = "tui-calendar__week", typographyRole = "body-l") =>
  `<div class="${className}" data-typography-role="${typographyRole}">${calendarWeekdays.map((day) => `<span data-typography-role="${typographyRole}">${day}</span>`).join("")}</div>`;

const DEFAULT_CALENDAR_EVENT_DAYS = ["3", "7", "12", "18", "24"];

const calendarDayMarkup = (className = "tui-calendar__days", selectedDay = "7", typographyRole = "body-l", eventDays = DEFAULT_CALENDAR_EVENT_DAYS, todayDay = "7") => {
  const events = new Set((Array.isArray(eventDays) ? eventDays : []).map(String));
  return `<div class="${className}" role="grid">${calendarDays.map((day, i) => {
    const inCurrentMonth = i >= 5 && i <= 35;
    const isToday = inCurrentMonth && day === String(todayDay);
    const isSelected = inCurrentMonth && day === String(selectedDay);
    const hasEvent = inCurrentMonth && events.has(day);
    const classes = [
      !inCurrentMonth ? "is-outside" : "",
      isToday ? "is-today" : "",
      isSelected ? "is-selected" : "",
      hasEvent ? "has-event" : ""
    ].filter(Boolean).join(" ");
    const extra = [
      !inCurrentMonth ? ' data-outside-month="true"' : "",
      isToday ? ' data-today="true" aria-current="date"' : "",
      hasEvent ? ' data-has-event="true"' : ""
    ].join("");
    return `<button type="button" role="gridcell" class="${classes}" data-day="${day}"${extra} data-typography-role="${typographyRole}">${day}</button>`;
  }).join("")}</div>`;
};

Object.defineProperty(__exports,"calendarDays",{enumerable:true,get:()=>calendarDays});
Object.defineProperty(__exports,"calendarWeekdays",{enumerable:true,get:()=>calendarWeekdays});
Object.defineProperty(__exports,"calendarWeekMarkup",{enumerable:true,get:()=>calendarWeekMarkup});
Object.defineProperty(__exports,"DEFAULT_CALENDAR_EVENT_DAYS",{enumerable:true,get:()=>DEFAULT_CALENDAR_EVENT_DAYS});
Object.defineProperty(__exports,"calendarDayMarkup",{enumerable:true,get:()=>calendarDayMarkup});
},
20:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const icon=__require(7)["icon"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];





const checkboxIndicator = () => `<span class="tui-checkbox__indicator" aria-hidden="true">${icon("choice/check", "tui-checkbox__icon", { size: 16 })}</span>`;

const checkboxState = ({ checked = true, disabled = false, label = "同步到云端", description = "保存后自动同步", name, value, ariaLabel, checkedColor } = {}) => {
  const styleAttr = checkedColor ? ` style="--tui-checkbox-checked-bg: ${escapeHtml(checkedColor)};"` : "";
  return `<label class="tui-component tui-choice tui-checkbox" ${attrs("checkbox", "Checkbox/Default", "default", disabled ? "disabled" : checked ? "selected" : "default")}${ariaLabel ? ` aria-label="${escapeHtml(ariaLabel)}"` : ""}${styleAttr}><input type="checkbox"${checked ? " checked" : ""}${disabled ? " disabled" : ""}${name ? ` name="${escapeHtml(name)}"` : ""}${value ? ` value="${escapeHtml(value)}"` : ""}/>${checkboxIndicator()}${label ? `<span data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span>` : ""}${description ? `<span data-slot="description" data-typography-role="body-m">${escapeHtml(description)}</span>` : ""}</label>`;
};

const componentId = "checkbox";
const renderer = (options = {}) => checkboxState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"checkboxIndicator",{enumerable:true,get:()=>checkboxIndicator});
Object.defineProperty(__exports,"checkboxState",{enumerable:true,get:()=>checkboxState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
21:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];





const chipsState = ({ label = "操作块", iconName = "action/mark-important", closable = true, disabled = false, state = "default" } = {}) => {
  const resolvedState = disabled ? "disabled" : state;
  const variant = `${iconName ? "with-icon" : "text-only"}${closable ? "-closable" : ""}`;
  return `<span class="tui-component tui-chip" ${attrs("chips", "Chips/Default", variant, resolvedState)}${closable ? "" : " data-close=\"false\""}${disabled ? " aria-disabled=\"true\"" : ""}><span class="tui-chip__leading" data-slot="leading">${iconName ? icon(iconName, "", { size: 16 }) : ""}</span><span class="tui-chip__label" data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span>${closable ? `<button class="tui-chip__close" data-slot="close" type="button" aria-label="移除 ${escapeHtml(label)}"${disabled ? " disabled" : ""}>${icon("action/close", "", { size: 16 })}</button>` : ""}</span>`;
};

const componentId = "chips";
const renderer = (options = {}) => chipsState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"chipsState",{enumerable:true,get:()=>chipsState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
22:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const icon=__require(7)["icon"];
const menu=__require(23)["menu"];






const comboboxMenuItems = ["思源黑体", "源然雅黑", "鸿蒙黑体", "宋体", "黑体"];

const comboboxState = ({ label = "字体", value = "思源黑体", options = comboboxMenuItems, disabled = false, surface = "white" } = {}) => `<div class="tui-component tui-select tui-combobox" ${attrs("combobox", "Combobox/Default", "default", disabled ? "disabled" : "default", ` data-surface="${surface}"`)}><span data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span><div class="tui-select__trigger tui-combobox__trigger"><input class="tui-combobox__input" data-slot="value" data-typography-role="body-m" type="text" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="combobox-options" aria-autocomplete="list" autocomplete="off" data-filter-active="false" value="${escapeHtml(value)}"${disabled ? " disabled" : ""} /><span class="tui-combobox__chevron" aria-hidden="true">${icon("navigation/chevron-down", "", { size: 16 })}</span></div><div id="combobox-options" class="tui-select__menu tui-advanced-menu__panel" role="listbox" aria-label="${escapeHtml(label)}" hidden>${menu(options, { selectedValue: value, itemRole: "option", typographyRole: "body-l", selectable: true })}</div></div>`;

const componentId = "combobox";
const renderer = (options = {}) => comboboxState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"comboboxMenuItems",{enumerable:true,get:()=>comboboxMenuItems});
Object.defineProperty(__exports,"comboboxState",{enumerable:true,get:()=>comboboxState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
23:(__exports,__require)=>{
const icon=__require(15)["icon"];
const escapeHtml=__require(9)["escapeHtml"];
const avatarState=__require(24)["avatarState"];




const DEFAULT_CONTACT_MENU_ITEMS = [
  { name: "林娜", initials: "L", employeeId: "00124812", department: "终端设计部", email: "linna@company.com", external: false },
  { name: "王昊", initials: "W", employeeId: "00239105", department: "基础平台部", email: "wanghao@company.com", external: false },
  { name: "陈佳", initials: "C", employeeId: "00315208", department: "云服务研发部", email: "chenjia@company.com", external: false },
  { name: "周明", initials: "Z", employeeId: "EXT-0819", department: "外部合作方", email: "zhouming@partner.example", external: true }
];

const DEFAULT_CONTACT_FOOTER_ITEMS = [
  { label: "从通讯录选择", icon: "navigation/contacts" }
];

const normalizeContactItem = (item) => {
  if (typeof item === "string") {
    const label = item.trim();
    const matched = DEFAULT_CONTACT_MENU_ITEMS.find((entry) => entry.name === label);
    if (matched) return matched;
    return {
      name: label,
      initials: (Array.from(label)[0] || "联").toUpperCase(),
      employeeId: "",
      department: "",
      email: "",
      external: false
    };
  }
  const name = String(item?.name ?? item?.label ?? "").trim();
  const email = String(item?.email ?? "").trim();
  const initials = item?.initials ? String(item.initials).toUpperCase() : undefined;
  return {
    name,
    initials,
    employeeId: String(item?.employeeId ?? "").trim(),
    department: String(item?.department ?? "").trim(),
    email,
    external: Boolean(item?.external || item?.type === "external" || item?.tone === "green" || item?.tone === "success")
  };
};

const renderContactMenuContent = ({
  title = "最近联系人",
  showTitle = true,
  contacts = DEFAULT_CONTACT_MENU_ITEMS,
  footerItems = DEFAULT_CONTACT_FOOTER_ITEMS,
  itemRole = "option",
  selectable = true,
  selectedValue = "",
  optionIdPrefix = "",
  removable = false
} = {}) => {
  const normalizedContacts = (Array.isArray(contacts) ? contacts : [])
    .map(normalizeContactItem)
    .filter((entry) => entry.name);
  const titleMarkup = showTitle && title
    ? `<div class="tui-advanced-menu__section-title" data-contact-section-title data-typography-role="body-s">${escapeHtml(title)}</div>`
    : "";
  const contactItemsMarkup = normalizedContacts.map((entry, index) => {
    const isSelected = String(entry.name) === String(selectedValue);
    const primaryText = entry.employeeId ? `${entry.name} ${entry.employeeId}` : entry.name;
    const searchText = [entry.name, entry.employeeId, entry.department, entry.email].filter(Boolean).join(" ");
    const idAttr = optionIdPrefix ? ` id="${escapeHtml(optionIdPrefix)}-${index + 1}"` : "";
    const selectAttrs = selectable ? ` data-value="${escapeHtml(entry.name)}"` : "";
    const departmentMarkup = entry.department
      ? `<span class="tui-advanced-menu__contact-secondary tui-advanced-menu__contact-department" data-typography-role="body-s">${escapeHtml(entry.department)}</span>`
      : "";
    const emailMarkup = entry.email
      ? `<span class="tui-advanced-menu__contact-secondary tui-advanced-menu__contact-email" data-typography-role="body-s">${escapeHtml(entry.email)}</span>`
      : "";
    const avatarTone = entry.external ? "green" : "brand";
    const buttonMarkup = `<button${idAttr} type="button" role="${escapeHtml(itemRole)}" class="tui-advanced-menu__item tui-advanced-menu__item--contact" aria-selected="${isSelected}" data-option-value="${escapeHtml(entry.name)}" data-search-text="${escapeHtml(searchText)}"${selectAttrs}>${avatarState({ initials: entry.initials, name: entry.name, email: entry.email, size: 40, tone: avatarTone })}<span class="tui-advanced-menu__contact-copy"><span class="tui-advanced-menu__contact-primary" data-typography-role="subtitle-m">${escapeHtml(primaryText)}</span>${departmentMarkup}${emailMarkup}</span></button>`;
    if (!removable) return buttonMarkup;
    return `<div class="tui-advanced-menu__contact-row" data-contact-row data-option-value="${escapeHtml(entry.name)}">${buttonMarkup}<button type="button" class="tui-advanced-menu__contact-remove" data-remove-recent-contact data-contact-value="${escapeHtml(entry.name)}" aria-label="删除最近联系人 ${escapeHtml(entry.name)}">${icon("action/close", 16)}</button></div>`;
  }).join("");
  const resolvedFooterItems = Array.isArray(footerItems) ? footerItems : [];
  const footerMarkup = resolvedFooterItems.length
    ? `<div class="tui-advanced-menu__contact-footer" data-contact-footer><div class="tui-advanced-menu__divider" data-contact-divider role="separator"></div>${menu(resolvedFooterItems, { itemRole: "menuitem", selectable: false })}</div>`
    : "";
  return `${titleMarkup}<div class="tui-advanced-menu__contact-list" data-contact-list>${contactItemsMarkup}</div>${footerMarkup}`;
};

const menu = (items, { scopeOptions = false, selectedValue = "", itemRole = "menuitem", typographyRole = "body-l", selectable = false } = {}) => items.map((item) => {
  const entry = typeof item === "string" ? { label: item } : item;
  const isSelected = String(entry.label) === String(selectedValue);
  const leading = entry.icon
    ? `<span class="tui-advanced-menu__item-leading" data-slot="leading">${icon(entry.icon, 20)}</span>`
    : "";
  const trailing = entry.hasSubmenu
    ? `<span class="tui-advanced-menu__item-trailing" data-slot="trailing">${icon("navigation/chevron-right", 16)}</span>`
    : "";
  const submenu = entry.hasSubmenu && Array.isArray(entry.submenu)
    ? `<div class="tui-advanced-menu__submenu" role="menu" aria-label="${escapeHtml(entry.label)}" hidden>${menu(entry.submenu, { scopeOptions, selectedValue, itemRole, typographyRole, selectable })}</div>`
    : "";
  const scopeOption = scopeOptions ? ` data-scope-option="${escapeHtml(entry.label)}" aria-selected="${isSelected}"` : "";
  const selectAttrs = selectable ? ` data-value="${escapeHtml(entry.label)}" aria-selected="${isSelected}"` : "";
  return `<div class="tui-advanced-menu__item-wrap${entry.hasSubmenu ? " has-submenu" : ""}"><button type="button" role="${escapeHtml(itemRole)}" class="tui-advanced-menu__item${entry.hasSubmenu ? " has-submenu" : ""}" data-typography-role="${escapeHtml(typographyRole)}"${entry.hasSubmenu ? " aria-haspopup=\"menu\" aria-expanded=\"false\"" : ""}${scopeOption}${selectAttrs}>${leading}<span data-slot="label">${escapeHtml(entry.label)}</span>${trailing}</button>${submenu}</div>`;
}).join("");

Object.defineProperty(__exports,"DEFAULT_CONTACT_MENU_ITEMS",{enumerable:true,get:()=>DEFAULT_CONTACT_MENU_ITEMS});
Object.defineProperty(__exports,"DEFAULT_CONTACT_FOOTER_ITEMS",{enumerable:true,get:()=>DEFAULT_CONTACT_FOOTER_ITEMS});
Object.defineProperty(__exports,"renderContactMenuContent",{enumerable:true,get:()=>renderContactMenuContent});
Object.defineProperty(__exports,"menu",{enumerable:true,get:()=>menu});
},
24:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];




const getAvatarInitial = (name, email = "") => {
  const trimmedName = String(name ?? "").trim();
  const firstNameChar = trimmedName ? Array.from(trimmedName)[0] : "";
  if (/^[A-Za-z]$/.test(firstNameChar)) return firstNameChar.toUpperCase();
  const trimmedEmail = String(email ?? "").trim();
  const firstEmailChar = trimmedEmail ? Array.from(trimmedEmail)[0] : "";
  if (/^[A-Za-z]$/.test(firstEmailChar)) return firstEmailChar.toUpperCase();
  return firstNameChar ? firstNameChar.toUpperCase() : "H";
};

const avatarState = ({ initials, name = "HarmonyOS", email = "", size = 40, tone = "brand" } = {}) => {
  const resolvedSize = Number(size) === 32 ? 32 : 40;
  const resolvedTone = tone === "green" || tone === "success"
    ? "green"
    : tone === "neutral" || tone === "gray"
      ? "neutral"
      : "brand";
  const typographyRole = resolvedSize === 40 ? "title-s" : "body-s";
  const resolvedInitials = initials ?? getAvatarInitial(name, email);
  return `<div class="tui-component tui-avatar" ${attrs("avatar", `Avatar/${resolvedSize}/Fallback`, `size-${resolvedSize}`, "default", ` data-size="${resolvedSize}" data-tone="${resolvedTone}"`)} aria-label="${escapeHtml(name)}" data-typography-role="${typographyRole}">${escapeHtml(resolvedInitials)}</div>`;
};

const componentId = "avatar";
const renderer = (options = {}) => avatarState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"avatarState",{enumerable:true,get:()=>avatarState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
25:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const picker=__require(26)["picker"];
const calendar=__require(18)["calendar"];




const datePicker = ({
  label = "日期",
  value = "2026-08-07"
} = {}) => picker(
  "date-picker",
  "Date Picker/Default",
  label,
  value,
  "field/calendar",
  `${calendar({ className: "tui-calendar--embedded" })}<footer><button type="button" data-action="clear" data-typography-role="body-l">清除</button><button type="button" data-action="today" data-typography-role="body-l">今天</button></footer>`
);

const componentId = "date-picker";
const renderer = (options = {}) => datePicker(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"datePicker",{enumerable:true,get:()=>datePicker});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
26:(__exports,__require)=>{
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const icon=__require(15)["icon"];




const picker = (id, logicalName, label, value, iconName, panel) => `<div class="tui-component tui-picker" ${attrs(id, logicalName)}><label data-typography-role="body-m">${escapeHtml(label)}</label><button class="tui-picker__trigger" type="button" aria-haspopup="dialog" aria-expanded="false"><span data-slot="value" data-typography-role="body-l">${escapeHtml(value)}</span>${icon(iconName, 20)}</button><div class="tui-picker__panel" role="dialog" hidden>${panel}</div></div>`;

Object.defineProperty(__exports,"picker",{enumerable:true,get:()=>picker});
},
27:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const menu=__require(23)["menu"];
const renderContactMenuContent=__require(23)["renderContactMenuContent"];
const menuComponent=__require(28)["menuComponent"];






const renderDropdownMenuPanel = ({
  items = ["新建", "导入", "导出"],
  selectedValue = "",
  className = "",
  variant = "default",
  title,
  showTitle = true,
  contacts,
  footerItems
} = {}) => {
  const isContact = variant === "contact" || variant === "contacts";
  const classes = [
    "tui-component",
    "tui-advanced-menu__panel",
    "is-static-panel",
    isContact ? "tui-advanced-menu__panel--contact" : "",
    className
  ].filter(Boolean).join(" ");
  const content = isContact
    ? renderContactMenuContent({
        title,
        showTitle,
        contacts,
        footerItems,
        itemRole: "menuitem",
        selectable: false,
        selectedValue
      })
    : menu(items, { selectedValue });
  return `<div class="${escapeHtml(classes)}" ${attrs("dropdown-menu", "Dropdown Menu/Default", "default", "open")} role="menu">${content}</div>`;
};

const dropdownMenu = ({ label = "操作菜单", value = "新建、导入、导出", items = ["新建", "导入", "导出"], panelOnly = false, variant = "default", ...options } = {}) =>
  panelOnly
    ? renderDropdownMenuPanel({
        items,
        selectedValue: options.selectedValue ?? "",
        className: options.className ?? "",
        variant,
        title: options.title,
        showTitle: options.showTitle ?? true,
        contacts: options.contacts,
        footerItems: options.footerItems
      })
    : menuComponent("dropdown-menu", "Dropdown Menu/Default", label, value, items, options);

const componentId = "dropdown-menu";
const renderer = dropdownMenu;
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"renderDropdownMenuPanel",{enumerable:true,get:()=>renderDropdownMenuPanel});
Object.defineProperty(__exports,"dropdownMenu",{enumerable:true,get:()=>dropdownMenu});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
28:(__exports,__require)=>{
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];
const icon=__require(15)["icon"];
const menu=__require(23)["menu"];





const menuComponent = (id, logicalName, label, value, items, { className = "", slotName, ariaLabel, disabled = false, hideLabel = false, compact = false, scopeOptions = false } = {}) => `<div class="tui-component tui-advanced-menu${className ? ` ${escapeHtml(className)}` : ""}${compact ? " is-compact" : ""}" ${attrs(id, logicalName, "default", "default", `${slotName ? ` data-slot="${escapeHtml(slotName)}"` : ""}`)}><span class="tui-advanced-menu__label" data-typography-role="body-m"${hideLabel ? " hidden" : ""}>${escapeHtml(label)}</span><button class="tui-advanced-menu__trigger" type="button" aria-label="${escapeHtml(ariaLabel ?? label)}" aria-haspopup="menu" aria-expanded="false"${disabled ? " disabled" : ""}><span data-slot="value" data-typography-role="body-l">${escapeHtml(value)}</span>${icon("navigation/chevron-down", 16)}</button><div class="tui-advanced-menu__panel" role="menu" hidden>${menu(items, { scopeOptions, selectedValue: value })}</div></div>`;

Object.defineProperty(__exports,"menuComponent",{enumerable:true,get:()=>menuComponent});
},
29:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const inputState=__require(30)["inputState"];
const selectState=__require(32)["selectState"];






const formFieldState = ({
  surface = "white",
  control = "input",
  required = false,
  error = "",
  value = "客户端设计系统",
  label,
  placeholder = "输入姓名后按 Enter",
  options = [],
  tags = [],
  disabled = false,
  readonly = false,
  layout
} = {}) => {
  const isReadonly = Boolean(readonly) || control === "readonly";
  const resolvedLabel = label !== undefined
    ? label
    : control === "select"
      ? "项目状态"
      : control === "tag-entry"
        ? "参与成员"
        : "项目名称";
  if (isReadonly) {
    return `<section class="tui-component tui-form-field" ${attrs("form-field", "Form Field/Readonly", "readonly", disabled ? "disabled" : "default", ` data-surface="${surface}" data-layout="readonly" data-readonly="true"`)}><span data-slot="label" data-typography-role="body-m">${escapeHtml(resolvedLabel)}</span><span class="tui-form-field__readonly-value" data-slot="value" data-typography-role="body-m">${escapeHtml(value)}</span></section>`;
  }
  const resolvedLayout = layout ?? (control === "tag-entry" ? "inline" : "stacked");
  const resolvedState = disabled ? "disabled" : error ? "error" : "default";
  const input = `<label class="tui-component tui-input" ${attrs("input", "Input/White Surface/Default", "default", resolvedState, ` data-surface="${surface}"`)}><input data-slot="value" data-typography-role="body-l" type="text" value="${escapeHtml(value)}" aria-label="${escapeHtml(resolvedLabel)}"${disabled ? " disabled" : ""}${error ? " aria-invalid=\"true\"" : ""}/></label>`;
  const select = selectState({ label: "", showLabel: false, surface, items: ["进行中", "已完成"], value: "进行中" });
  const tagEntry = inputState({
    surface,
    variant: "tag-entry",
    showLabel: false,
    label: resolvedLabel,
    placeholder,
    options,
    tags,
    disabled,
    state: error ? "error" : "default"
  });
  const controlMarkup = control === "select" ? select : control === "tag-entry" ? tagEntry : input;
  const layoutAttr = resolvedLayout === "inline" ? ` data-layout="inline"` : "";
  const labelRole = resolvedLayout === "inline" ? "body-l" : "subtitle-s";
  return `<section class="tui-component tui-form-field" ${attrs("form-field", "Form Field/Default", control, resolvedState, ` data-surface="${surface}" data-required="${required}"${layoutAttr}`)}><span data-slot="label" data-typography-role="${labelRole}">${required ? '<span class="tui-form-field__required" aria-hidden="true">*</span>' : ""}${escapeHtml(resolvedLabel)}</span><div class="tui-form-field__control" data-slot="control">${controlMarkup}</div>${error ? `<span class="tui-form-field__error" data-slot="error" role="alert" data-typography-role="body-s">${escapeHtml(error)}</span>` : ""}</section>`;
};

const componentId = "form-field";
const renderer = (options = {}) => formFieldState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"formFieldState",{enumerable:true,get:()=>formFieldState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
30:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const renderInputTagChip=__require(31)["renderInputTagChip"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];
const renderButton=__require(17)["renderButton"];
const selectState=__require(32)["selectState"];
const DEFAULT_CONTACT_MENU_ITEMS=__require(23)["DEFAULT_CONTACT_MENU_ITEMS"];
const DEFAULT_CONTACT_FOOTER_ITEMS=__require(23)["DEFAULT_CONTACT_FOOTER_ITEMS"];
const renderContactMenuContent=__require(23)["renderContactMenuContent"];









let nextInputTagEntryId = 0;
let nextInputUnderlineId = 0;

const renderTrailingSelect = (trailingSelect, fallbackId) => {
  if (!trailingSelect) return "";
  if (typeof trailingSelect === "string") {
    return `<div class="tui-input-underline__trailing" data-slot="trailing">${trailingSelect}</div>`;
  }
  const selectMarkup = selectState({
    id: trailingSelect.id ?? `${fallbackId}-trailing-select`,
    size: "small",
    surface: "gray",
    label: "",
    showLabel: false,
    ...trailingSelect
  });
  return `<div class="tui-input-underline__trailing" data-slot="trailing">${selectMarkup}</div>`;
};

const inputUnderlineState = ({
  surface = "white",
  state = "default",
  label = "文本",
  showLabel = false,
  placeholder = "请输入内容",
  disabled = false,
  value = "",
  trailingSelect = null,
  id
} = {}) => {
  const resolvedState = disabled ? "disabled" : state;
  const inputId = id ?? `tui-input-underline-${++nextInputUnderlineId}`;
  const labelId = `${inputId}-label`;
  const valueAttr = value ? ` value="${escapeHtml(value)}"` : "";
  const labelA11yAttr = showLabel ? `aria-labelledby="${escapeHtml(labelId)}"` : `aria-label="${escapeHtml(label || placeholder)}"`;
  const labelMarkup = showLabel
    ? `<label class="tui-input-underline__label" id="${escapeHtml(labelId)}" for="${escapeHtml(inputId)}" data-slot="label" data-typography-role="body-l">${escapeHtml(label)}</label>`
    : "";
  const trailingMarkup = renderTrailingSelect(trailingSelect, inputId);
  const componentAttrs = attrs(
    "input",
    "Input/White Surface/Default",
    "underline",
    resolvedState,
    ` data-surface="${escapeHtml(surface)}"`
  );
  return [
    `<div class="tui-component tui-input tui-input--underline" ${componentAttrs}>`,
    labelMarkup,
    `<div class="tui-input-underline__editor">`,
    `<input id="${escapeHtml(inputId)}" class="tui-input-underline__input" data-slot="value" data-typography-role="body-l" type="text" placeholder="${escapeHtml(placeholder)}" ${labelA11yAttr}${valueAttr}${disabled ? " disabled" : ""}${state === "error" ? " aria-invalid=\"true\"" : ""} />`,
    trailingMarkup,
    `</div></div>`
  ].join("");
};

const inputTagEntryState = ({
  surface = "white",
  state = "default",
  label = "成员",
  showLabel = false,
  placeholder = "输入姓名、工号或邮箱",
  disabled = false,
  value = "",
  options = [],
  contacts,
  contactMenuTitle = "最近联系人",
  footerItems = DEFAULT_CONTACT_FOOTER_ITEMS,
  trailingSelect = null,
  tags = [],
  id
} = {}) => {
  const resolvedState = disabled ? "disabled" : state;
  const inputId = id ?? `tui-input-tag-entry-${++nextInputTagEntryId}`;
  const labelId = `${inputId}-label`;
  const listboxId = `${inputId}-suggestions`;
  const normalizedOptions = Array.isArray(options)
    ? options.filter((option) => option !== null && option !== undefined && String(typeof option === "string" ? option : option?.name ?? option?.label ?? "").trim())
    : [];
  const resolvedContacts = Array.isArray(contacts)
    ? contacts
    : normalizedOptions.length > 0
      ? normalizedOptions
      : DEFAULT_CONTACT_MENU_ITEMS;
  const selectedTags = Array.isArray(tags) ? tags.map(String) : [];
  const chips = selectedTags.map(renderInputTagChip).join("");
  const optionsMarkup = renderContactMenuContent({
    title: contactMenuTitle,
    contacts: resolvedContacts,
    footerItems,
    itemRole: "option",
    selectable: true,
    optionIdPrefix: `${listboxId}-option`,
    removable: true
  });
  const valueAttr = value ? ` value="${escapeHtml(value)}"` : "";
  const labelA11yAttr = showLabel ? `aria-labelledby="${escapeHtml(labelId)}"` : `aria-label="${escapeHtml(label)}"`;
  const labelMarkup = showLabel
    ? `<label class="tui-input-tag-entry__label" id="${escapeHtml(labelId)}" for="${escapeHtml(inputId)}" data-slot="label" data-typography-role="body-l">${escapeHtml(label)}</label>`
    : "";
  const contactsButtonMarkup = `<span class="tui-input-tag-entry__contacts" data-action="open-contacts">${renderButton({ mode: "icon", variant: "ghost", size: "standard", icon: "navigation/contacts", label: "从通讯录选择", disabled })}</span>`;
  const trailingMarkup = renderTrailingSelect(trailingSelect, inputId);
  const componentAttrs = attrs(
    "input",
    "Input/Tag Entry/Default",
    "tag-entry",
    resolvedState,
    ` data-surface="${escapeHtml(surface)}" data-input-tag-entry`
  );
  return [
    `<div class="tui-component tui-input tui-input--tag-entry" ${componentAttrs} role="group" ${labelA11yAttr}>`,
    labelMarkup,
    `<div class="tui-input-tag-entry__editor">`,
    `<div class="tui-input-tag-entry__tags" data-slot="tags" role="list" aria-label="${escapeHtml(label)}已选">${chips}</div>`,
    `<input id="${escapeHtml(inputId)}" class="tui-input-tag-entry__input" data-slot="value" data-typography-role="body-l" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${escapeHtml(listboxId)}" ${labelA11yAttr} autocomplete="off" placeholder="${escapeHtml(placeholder)}"${valueAttr}${disabled ? " disabled" : ""} />`,
    contactsButtonMarkup,
    trailingMarkup,
    `<div id="${escapeHtml(listboxId)}" class="tui-advanced-menu__panel tui-advanced-menu__panel--contact tui-input-tag-entry__menu" role="listbox" aria-label="${escapeHtml(label)}建议" hidden>${optionsMarkup}<div class="tui-input-tag-entry__empty" data-empty-state hidden>无匹配项</div></div>`,
    `</div></div>`
  ].join("");
};

const inputState = ({ surface = "white", state = "default", placeholder = "项目名称", disabled = false, value = "", variant = "default", ...options } = {}) => {
  if (variant === "tag-entry" || variant === "underline-people") {
    return inputTagEntryState({ surface, state, placeholder: options.placeholder ?? placeholder, disabled, value, ...options });
  }
  if (variant === "underline" || variant === "underline-text") {
    return inputUnderlineState({ surface, state, placeholder: options.placeholder ?? placeholder, disabled, value, ...options });
  }
  const resolvedState = disabled ? "disabled" : state;
  // Surface describes the host context; the logical component stays the same.
  const logicalName = "Input/White Surface/Default";
  const valueAttr = value ? ` value="${escapeHtml(value)}"` : "";
  return `<label class="tui-component tui-input" ${attrs("input", logicalName, "default", resolvedState, ` data-surface="${surface}"`)}><input data-slot="value" data-typography-role="body-l" type="text" placeholder="${escapeHtml(placeholder)}" aria-label="${escapeHtml(placeholder)}"${valueAttr}${disabled ? " disabled" : ""}${state === "error" ? " aria-invalid=\"true\"" : ""} /></label>`;
};

const componentId = "input";
const renderer = (options = {}) => inputState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"inputUnderlineState",{enumerable:true,get:()=>inputUnderlineState});
Object.defineProperty(__exports,"inputTagEntryState",{enumerable:true,get:()=>inputTagEntryState});
Object.defineProperty(__exports,"inputState",{enumerable:true,get:()=>inputState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
31:(__exports,__require)=>{
const escapeHtml=__require(9)["escapeHtml"];
const icon=__require(7)["icon"];



const renderInputTagChip = (label) => `<span class="tui-component tui-chip tui-input-tag-entry__chip" data-component="chips" data-logical-component="Chips/Default" data-variant="text-only-closable" data-state="default" data-framework="html" data-tag-value="${escapeHtml(label)}"><span class="tui-chip__leading" data-slot="leading"></span><span class="tui-chip__label" data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span><button class="tui-chip__close" data-slot="close" data-remove-tag type="button" aria-label="移除 ${escapeHtml(label)}">${icon("action/close", "", { size: 16 })}</button></span>`;

Object.defineProperty(__exports,"renderInputTagChip",{enumerable:true,get:()=>renderInputTagChip});
},
32:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const icon=__require(7)["icon"];
const menu=__require(23)["menu"];






const menuItems = ["进行中", "已完成", "已归档"];

const selectState = ({ id = "select", label = "状态", showLabel = true, value, items, options, size = "standard", open = false, disabled = false, surface = "white" } = {}) => {
  const resolvedSize = size === "small" ? "small" : "standard";
  const resolvedItems = Array.isArray(items) && items.length ? items : Array.isArray(options) && options.length ? options : menuItems;
  const firstLabel = typeof resolvedItems[0] === "string" ? resolvedItems[0] : resolvedItems[0]?.label;
  const resolvedValue = value ?? firstLabel ?? "进行中";
  const optionRole = resolvedSize === "small" ? "body-m" : "body-l";
  const labelMarkup = showLabel && label ? `<span data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span>` : "";
  const orderedItems = [
    resolvedItems.find((item) => (typeof item === "string" ? item : item?.label) === resolvedValue) ?? resolvedValue,
    ...resolvedItems.filter((item) => (typeof item === "string" ? item : item?.label) !== resolvedValue)
  ];
  const menuPanel = `<div class="tui-select__menu tui-advanced-menu__panel" role="listbox" hidden>${menu(orderedItems, { selectedValue: resolvedValue, itemRole: "option", typographyRole: optionRole, selectable: true })}</div>`;
  return `<div class="tui-component tui-select" ${attrs(id, `${id === "combobox" ? "Combobox" : "Select"}/Default`, "default", disabled ? "disabled" : "default", ` data-surface="${surface}" data-size="${resolvedSize}"`)}>${labelMarkup}<button class="tui-select__trigger" type="button" role="${id === "combobox" ? "combobox" : "button"}" aria-haspopup="listbox" aria-expanded="${open}"${disabled ? " disabled" : ""}><span data-slot="value" data-typography-role="body-m">${escapeHtml(resolvedValue)}</span>${icon("navigation/chevron-down", "", { size: 16 })}</button>${menuPanel}</div>`;
};

const componentId = "select";
const renderer = (options = {}) => selectState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"menuItems",{enumerable:true,get:()=>menuItems});
Object.defineProperty(__exports,"selectState",{enumerable:true,get:()=>selectState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
33:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const itemState=__require(34)["itemState"];



const listCardState = (options = {}) => {
  const { items, ...singleOptions } = options;
  if (Array.isArray(items)) {
    return `<div class="tui-component tui-list-card-group" data-component="list-card" data-logical-component="List Item/White Surface/Default" data-variant="collection" data-state="default" data-framework="html" role="list">${items.map((item, index) => itemState({
      title: "HarmonyOS 组件规范",
      description: "刚刚更新 · 12 位成员",
      trailingText: "进行中",
      selected: index === 0,
      ...item,
      id: `list-card-${index + 1}`,
      logicalName: "List Item/White Surface/Default",
    })).join("")}</div>`;
  }
  return itemState({
    title: "HarmonyOS 组件规范",
    description: "刚刚更新 · 12 位成员",
    trailingText: "进行中",
    selected: true,
    ...singleOptions,
    id: "list-card",
    logicalName: "List Item/White Surface/Default"
  });
};

const componentId = "list-card";
const renderer = (options = {}) => listCardState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"listCardState",{enumerable:true,get:()=>listCardState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
34:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const icon=__require(7)["icon"];
const checkboxIndicator=__require(20)["checkboxIndicator"];
const escapeHtml=__require(9)["escapeHtml"];
const slot=__require(10)["slot"];
const attrs=__require(11)["attrs"];







const itemTrailing = (type = "text-arrow", value = "详情") => {
  if (type === "icon") return `<span class="tui-item__trailing tui-item__trailing--icon" data-slot="trailing">${icon("action/more", "", { size: 20 })}</span>`;
  if (type === "radio") return `<label class="tui-item__trailing tui-choice" data-slot="trailing"><input type="radio" checked aria-label="已选中"/><span class="tui-radio__indicator" aria-hidden="true"></span></label>`;
  if (type === "checkbox") return `<label class="tui-item__trailing tui-choice tui-checkbox" data-slot="trailing"><input type="checkbox" checked aria-label="已选中"/>${checkboxIndicator()}</label>`;
  if (type === "switch") return `<label class="tui-item__trailing tui-choice tui-switch" data-slot="trailing"><input type="checkbox" role="switch" checked aria-label="已开启"/><span class="tui-switch__track" aria-hidden="true"></span></label>`;
  if (type === "notification-arrow") return `<span class="tui-item__trailing tui-item__trailing--notification-arrow" data-slot="trailing"><span class="tui-item__notification-dot" aria-label="有新事件"></span>${icon("navigation/chevron-right", "", { size: 20 })}</span>`;
  return `<span class="tui-item__trailing tui-item__trailing--text-arrow" data-slot="trailing" data-typography-role="body-m"><span>${escapeHtml(value)}</span>${icon("navigation/chevron-right", "", { size: 20 })}</span>`;
};

const itemState = ({ title = "HarmonyOS 组件规范", description = "", supporting = "", lines = description ? supporting ? 3 : 2 : 1, leadingIcon = "navigation/grid", trailing = "text-arrow", trailingText = "详情", id = "list-card", logicalName = "List Item/White Surface/Default", leading, titleSlot, descriptionSlot, supportingSlot, content, trailingSlot, actions, selected = false, disabled = false } = {}) => {
  const state = disabled ? "disabled" : selected ? "selected" : "default";
  const leadingMarkup = slot(leading, `<span class="tui-item__leading" data-slot="leading">${icon(leadingIcon, "", { size: 24 })}</span>`);
  const titleMarkup = slot(titleSlot, escapeHtml(title));
  const descriptionMarkup = slot(descriptionSlot, description ? escapeHtml(description) : "");
  const supportingMarkup = slot(supportingSlot, supporting ? escapeHtml(supporting) : "");
  const contentMarkup = slot(content, `<span data-slot="title" data-typography-role="body-l">${titleMarkup}</span>${descriptionMarkup ? `<span data-slot="description" data-typography-role="body-m">${descriptionMarkup}</span>` : ""}${supportingMarkup ? `<span data-slot="supporting" data-typography-role="body-s">${supportingMarkup}</span>` : ""}`);
  const trailingMarkup = trailingSlot !== undefined
    ? slot(trailingSlot)
    : (typeof trailing === "string" && /<[^>]+>/.test(trailing) ? trailing : itemTrailing(trailing, trailingText));
  return `<div class="tui-component ${id === "list-card" ? "tui-list-card" : "tui-item"}" role="button" tabindex="${disabled ? "-1" : "0"}" ${attrs(id, logicalName, `line-${lines}`, state, ` data-lines="${lines}"`)}${selected ? " aria-selected=\"true\"" : ""}${disabled ? " aria-disabled=\"true\"" : ""}>${leadingMarkup}<span class="tui-item__content" data-slot="content">${contentMarkup}</span>${trailingMarkup}${actions ? `<span class="tui-item__actions" data-slot="actions">${slot(actions)}</span>` : ""}</div>`;
};

const componentId = "item";
const renderer = (options = {}) => itemState({ id: "item", logicalName: "List Item/White Surface/Default", ...options });
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"itemTrailing",{enumerable:true,get:()=>itemTrailing});
Object.defineProperty(__exports,"itemState",{enumerable:true,get:()=>itemState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
35:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];





const primaryNavigationIconAliases = Object.freeze({
  "primary-level/overview": "navigation/grid",
  "primary-level/calendar": "field/calendar",
  "primary-level/contacts": "navigation/contacts",
  "primary-level/mail": "navigation/mail-unread",
  "primary-level/settings": "action/settings"
});

const resolvePrimaryNavigationIcon = (name) => primaryNavigationIconAliases[name] ?? name;

const primaryNavigationItemState = ({ label = "项目", ariaLabel = label, iconName, icon: semanticIcon = "navigation/grid", selected = false, disabled = false, state = "default", className = "" } = {}) => {
  const resolvedState = disabled ? "disabled" : selected ? "selected" : state;
  const iconAlias = resolvePrimaryNavigationIcon(iconName ?? semanticIcon);
  return `<button class="tui-component tui-primary-navigation-item${className ? ` ${escapeHtml(className)}` : ""}" type="button" ${attrs("primary-navigation-item", "Primary Navigation Item/Level 1", selected ? "selected" : "default", resolvedState, ` data-placement="primary-navigation-shell" data-mode="icon-only"`)} aria-label="${escapeHtml(ariaLabel)}" aria-pressed="${selected}"${disabled ? " disabled" : ""}><span data-slot="icon">${icon(iconAlias, "", { size: 24 })}</span></button>`;
};

const PRIMARY_NAVIGATION_DEFAULT_ITEMS = Object.freeze([
  { label: "工作台", iconName: "navigation/grid" },
  { label: "项目", iconName: "field/calendar", selected: true },
  { label: "消息", iconName: "navigation/mail-unread" },
  { label: "设置", iconName: "action/settings" }
]);

function renderPrimaryNavigationBar({ items, count, ariaLabel = "一级导航", orientation = "horizontal", className = "" } = {}) {
  const source = Array.isArray(items) && items.length ? items : PRIMARY_NAVIGATION_DEFAULT_ITEMS;
  const rawCount = Number.isFinite(count) ? Math.round(count) : source.length;
  const clampedCount = Math.max(1, Math.min(4, rawCount));
  const isSingle = clampedCount === 1;
  const resolvedOrientation = orientation === "vertical" ? "vertical" : "horizontal";
  const resolvedItems = source.slice(0, clampedCount).map((item, idx, list) => {
    if (isSingle) return { ...item, selected: false, state: item.disabled ? "disabled" : "default" };
    const hasSelected = list.some((entry) => entry.selected);
    return { ...item, selected: hasSelected ? Boolean(item.selected) : idx === 0 };
  });
  const classes = ["tui-primary-navigation-items", className].filter(Boolean).join(" ");
  const itemsMarkup = resolvedItems.map((item) => primaryNavigationItemState(item)).join("");
  return `<nav class="${escapeHtml(classes)}" data-count="${clampedCount}" data-orientation="${resolvedOrientation}"${isSingle ? ' data-action-mode="open-window"' : ""} aria-label="${escapeHtml(ariaLabel)}">${itemsMarkup}</nav>`;
}

const componentId = "primary-navigation-item";
const renderer = (options = {}) => primaryNavigationItemState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"primaryNavigationIconAliases",{enumerable:true,get:()=>primaryNavigationIconAliases});
Object.defineProperty(__exports,"resolvePrimaryNavigationIcon",{enumerable:true,get:()=>resolvePrimaryNavigationIcon});
Object.defineProperty(__exports,"primaryNavigationItemState",{enumerable:true,get:()=>primaryNavigationItemState});
Object.defineProperty(__exports,"PRIMARY_NAVIGATION_DEFAULT_ITEMS",{enumerable:true,get:()=>PRIMARY_NAVIGATION_DEFAULT_ITEMS});
Object.defineProperty(__exports,"renderPrimaryNavigationBar",{enumerable:true,get:()=>renderPrimaryNavigationBar});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
36:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];




const progressState = ({ value = 68, label = null } = {}) => `<div class="tui-component tui-progress" ${attrs("progress", "Progress/Default", "default", "default")} role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" style="--progress-value:${Math.min(100, Math.max(0, Number(value)))}%">${label ? `<span class="tui-progress__label" data-typography-role="body-s">${escapeHtml(label)} · ${value}%</span>` : ""}<div class="tui-progress__track"><span class="tui-progress__value"></span></div></div>`;

const componentId = "progress";
const renderer = (options = {}) => progressState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"progressState",{enumerable:true,get:()=>progressState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
37:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const escapeHtml=__require(9)["escapeHtml"];
const dropdownMenu=__require(27)["dropdownMenu"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];






const searchSupportedStates = new Set(["default", "focus", "typing", "filled", "hover-left", "hover-right", "pressed-left", "pressed-right", "disabled"]);

const searchState = ({ surface = "white", state = "default", placeholder = "搜索项目", disabled = false, value = "", advancedSearch = false, advancedSearchLabel = "高级", scope, defaultScope, scopeOptions = [], scopeLabel = "搜索范围" } = {}) => {
  const requestedState = searchSupportedStates.has(state) ? state : "default";
  const isDisabled = disabled || requestedState === "disabled";
  const resolvedState = isDisabled ? "disabled" : requestedState !== "default" ? requestedState : value ? "filled" : "default";
  const valueAttr = value ? ` value="${escapeHtml(value)}"` : "";
  const options = Array.isArray(scopeOptions) ? scopeOptions.filter(Boolean) : [];
  const scoped = options.length > 0;
  const selectedScope = scope ?? defaultScope ?? options[0] ?? "";
  const scopeSelector = scoped ? dropdownMenu({ label: scopeLabel, value: selectedScope, items: options, className: "tui-search__scope", slotName: "scope-selector", ariaLabel: scopeLabel, disabled: isDisabled, hideLabel: true, compact: true, scopeOptions: true }) : "";
  const variant = scoped ? advancedSearch ? "scoped-advanced-search" : "scoped-search" : advancedSearch ? "advanced-search" : "default";
  const logicalName = scoped ? "Search/Scoped/Default" : "Search/White Surface/Default";
  return `<div class="tui-component tui-search" role="search" ${attrs("search", logicalName, variant, resolvedState, ` data-surface="${surface}"`)}>${scopeSelector}<span class="tui-search__input-region" data-search-input-region><span data-slot="leading">${icon("field/search", "", { size: 16 })}</span><input data-slot="value" data-typography-role="body-l" type="search" placeholder="${escapeHtml(placeholder)}" aria-label="${escapeHtml(placeholder)}"${valueAttr}${isDisabled ? " disabled" : ""} /><button class="tui-icon-button" data-slot="clear" type="button" aria-label="清除"${isDisabled ? " disabled" : ""}${value ? "" : " hidden"}>${icon("action/close", "", { size: 16 })}</button>${advancedSearch ? `<button class="tui-component tui-button tui-button--ghost tui-search__advanced" data-component="button" data-logical-component="Button/Ghost/Default" data-variant="ghost" data-state="${resolvedState}" data-framework="html" data-mode="text" data-size="small" data-slot="advanced-search" type="button" aria-label="${escapeHtml(advancedSearchLabel)}" aria-haspopup="dialog"${isDisabled ? " disabled" : ""}><span data-slot="label" data-typography-role="body-m">${escapeHtml(advancedSearchLabel)}</span></button>` : ""}</span></div>`;
};

const componentId = "search";
const renderer = (options = {}) => searchState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"searchSupportedStates",{enumerable:true,get:()=>searchSupportedStates});
Object.defineProperty(__exports,"searchState",{enumerable:true,get:()=>searchState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
38:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const icon=__require(15)["icon"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const closeOverlayHandler=__require(39)["closeOverlayHandler"];
const escapeOverlayHandler=__require(39)["escapeOverlayHandler"];






const semiModal = ({
  id = "semi-modal",
  title = "编辑项目设置",
  description = "非模态为默认状态，可以继续操作背景内容。",
  size = "m",
  surface = "white",
  mode = "non-modal",
  open = false,
  triggerLabel = "打开半模态弹窗",
  confirmLabel = "保存",
  cancelLabel = "取消"
} = {}) => {
  const safeId = escapeHtml(id);
  const safeSize = ["s", "m", "l", "xl"].includes(size) ? size : "m";
  const safeSurface = ["white", "gray"].includes(surface) ? surface : "white";
  const safeMode = mode === "modal" ? "modal" : "non-modal";
  const fields = `<div class="tui-dialog__form"><label class="tui-field"><span data-typography-role="body-m">项目名称</span><span class="tui-input" data-field-control data-surface="${safeSurface}"><input type="text" value="客户端设计系统" data-typography-role="body-l" /></span></label><label class="tui-field"><span data-typography-role="body-m">负责人</span><span class="tui-search" data-field-control data-surface="${safeSurface}">${icon("field/search", 20)}<input type="search" value="赵博海" data-typography-role="body-l" /></span></label></div>`;
  const axisHandler = (axis) => `const l=this.closest('[data-overlay-example]').querySelector('[data-overlay-id=${safeId}]');l.dataset.${axis}=this.value;const d=l.querySelector('.tui-dialog');d.dataset.variant=l.dataset.size+'-'+l.dataset.surface+'-'+l.dataset.mode;d.setAttribute('aria-modal',String(l.dataset.mode==='modal'))`;
  const controls = `<div class="tui-specimen-controls" aria-label="半模态结构维度"><label data-typography-role="body-m">尺寸<select data-semi-axis="size" onchange="${axisHandler("size")}"><option value="s"${safeSize === "s" ? " selected" : ""}>S · 480</option><option value="m"${safeSize === "m" ? " selected" : ""}>M · 640</option><option value="l"${safeSize === "l" ? " selected" : ""}>L · 800</option><option value="xl"${safeSize === "xl" ? " selected" : ""}>XL · 1110</option></select></label><label data-typography-role="body-m">背景<select data-semi-axis="surface" onchange="${axisHandler("surface")}"><option value="white"${safeSurface === "white" ? " selected" : ""}>White</option><option value="gray"${safeSurface === "gray" ? " selected" : ""}>Gray</option></select></label><label data-typography-role="body-m">模式<select data-semi-axis="mode" onchange="${axisHandler("mode")}"><option value="non-modal"${safeMode === "non-modal" ? " selected" : ""}>Non-modal</option><option value="modal"${safeMode === "modal" ? " selected" : ""}>Modal</option></select></label></div>`;
  return `<div class="tui-overlay-example" data-overlay-example="${safeId}">${controls}<button class="tui-button" type="button" data-variant="secondary" data-overlay-trigger="${safeId}" data-typography-role="body-l" onclick="const l=this.nextElementSibling;l.hidden=false;const d=l.querySelector('.tui-dialog');d.dataset.state='open';d.focus()">${escapeHtml(triggerLabel)}</button><div class="tui-overlay-layer" id="${safeId}" data-overlay-id="${safeId}" data-size="${safeSize}" data-surface="${safeSurface}" data-mode="${safeMode}"${open ? "" : " hidden"}><div class="tui-overlay-backdrop" aria-hidden="true"></div><section class="tui-component tui-dialog tui-dialog--semi" ${attrs("semi-modal", "Semi-modal/Default", `${safeSize}-${safeSurface}-${safeMode}`, "open")} role="dialog" aria-modal="${safeMode === "modal"}" aria-labelledby="${safeId}-title" aria-describedby="${safeId}-description" tabindex="-1" onkeydown="${escapeOverlayHandler}"><header class="tui-dialog__header"><h4 id="${safeId}-title" data-typography-role="title-s">${escapeHtml(title)}</h4><button class="tui-icon-button tui-dialog__close" type="button" data-overlay-close aria-label="关闭" onclick="${closeOverlayHandler}">${icon("action/close", 20)}</button></header><div class="tui-dialog__content"><p id="${safeId}-description" data-typography-role="body-m">${escapeHtml(description)}</p>${fields}</div><footer class="tui-dialog__actions" data-action-layout="double"><button class="tui-button" type="button" data-variant="secondary" data-overlay-action="cancel" data-typography-role="body-l" onclick="${closeOverlayHandler}">${escapeHtml(cancelLabel)}</button><button class="tui-button" type="button" data-variant="primary" data-overlay-action="confirm" data-typography-role="body-l" onclick="${closeOverlayHandler}">${escapeHtml(confirmLabel)}</button></footer></section></div></div>`;
};

const componentId = "semi-modal";
const renderer = (options = {}) => semiModal(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"semiModal",{enumerable:true,get:()=>semiModal});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
39:(__exports,__require)=>{

const openOverlayHandler = `const l=this.nextElementSibling;l.hidden=false;const d=l.querySelector('.tui-dialog');d.dataset.state='open';d.focus()`;

const closeOverlayHandler = `const e=this.closest('[data-overlay-example]');this.closest('.tui-overlay-layer').hidden=true;e.querySelector('[data-overlay-trigger]').focus()`;

const escapeOverlayHandler = `if(event.key==='Escape'){event.preventDefault();const e=this.closest('[data-overlay-example]');this.closest('.tui-overlay-layer').hidden=true;e.querySelector('[data-overlay-trigger]').focus()}`;

Object.defineProperty(__exports,"openOverlayHandler",{enumerable:true,get:()=>openOverlayHandler});
Object.defineProperty(__exports,"closeOverlayHandler",{enumerable:true,get:()=>closeOverlayHandler});
Object.defineProperty(__exports,"escapeOverlayHandler",{enumerable:true,get:()=>escapeOverlayHandler});
},
40:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const slot=__require(10)["slot"];
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];
const disclosureState=__require(6)["disclosureState"];







// Item identity belongs to the interactive row; list/group containers are layout only.
const sidebarItemState = (item = {}) => {
  const collapsed = Boolean(item.collapsed);
  const showIcon = item.showIcon !== false;
  const selected = item.selected === true || item.state === "selected";
  const disabled = item.disabled === true || item.state === "disabled";
  const state = disabled ? "disabled" : selected ? "selected" : ["hover", "pressed", "focus"].includes(item.state) ? item.state : "default";
  const children = Array.isArray(item.children) ? item.children : Array.isArray(item.subItems) ? item.subItems : [];
  const labelText = item.label ?? "";
  const leadingMarkup = !collapsed && !showIcon
    ? ""
    : item.leading !== undefined
      ? `<span data-slot="leading">${slot(item.leading)}</span>`
      : `<span data-slot="leading">${icon(item.icon ?? "navigation/grid")}</span>`;
  const trailingMarkup = item.trailing !== undefined ? `<span data-slot="trailing">${slot(item.trailing)}</span>` : item.count !== undefined ? `<span class="tui-sidebar-item__count" data-slot="trailing" data-typography-role="body-m">${escapeHtml(item.count)}</span>` : "";
  const collapsedAttrs = collapsed
    ? ` aria-label="${escapeHtml(labelText)}" title="${escapeHtml(labelText)}"${children.length ? ' data-sidebar-collapsed-trigger="true" aria-haspopup="menu" aria-expanded="false"' : ""}`
    : "";
  const variantName = collapsed ? "collapsed" : !showIcon ? "no-icon" : selected ? "selected" : "default";
  const iconAttr = !collapsed && !showIcon ? ' data-show-icon="false"' : "";
  const buttonMarkup = `<button class="tui-component tui-sidebar-item" ${attrs("sidebar", !collapsed && !showIcon ? "Sidebar Item/No Icon" : "Sidebar Item/Default", variantName, state, iconAttr)} type="button"${selected ? ' aria-current="page"' : ""}${disabled ? " disabled" : ""}${collapsedAttrs}>${leadingMarkup}<span data-slot="label" data-typography-role="body-l">${escapeHtml(labelText)}</span>${trailingMarkup}</button>`;
  if (!collapsed || children.length === 0) return buttonMarkup;
  const submenuItems = children.map((child) => {
    const childLabel = typeof child === "string" ? child : child?.label ?? "";
    const childSelected = typeof child === "object" && child?.selected ? ' aria-selected="true"' : ' aria-selected="false"';
    return `<button type="button" role="menuitem" class="tui-advanced-menu__item" data-sidebar-submenu-item${childSelected}><span data-slot="label">${escapeHtml(childLabel)}</span></button>`;
  }).join("");
  return `<div class="tui-sidebar-item-wrap" data-sidebar-collapsed-item>${buttonMarkup}<div class="tui-advanced-menu__panel tui-sidebar-item__submenu" role="menu" hidden>${submenuItems}</div></div>`;
};
const sidebarItemsMarkup = (items = [], collapsed = false, showIcon = true) => items.map(item => sidebarItemState({ ...item, collapsed: item.collapsed ?? collapsed, showIcon: item.showIcon ?? showIcon })).join("");
const sidebarNavMarkup = ({ items = [], ariaLabel = "主导航", collapsed = false, showIcon = true } = {}) => `<nav class="tui-sidebar" data-sidebar-layout="items" data-collapsed="${collapsed}" data-show-icon="${showIcon}" aria-label="${escapeHtml(ariaLabel)}">${sidebarItemsMarkup(items, collapsed, showIcon)}</nav>`;

function sidebarInstanceCount(options = {}) {
  if (!Object.hasOwn(options, "items") && !Object.hasOwn(options, "groups") && Object.hasOwn(options, "label")) return 1;
  const groups = Array.isArray(options.groups) ? options.groups.filter(group => group && Array.isArray(group.items)) : [];
  return groups.length ? groups.reduce((sum, group) => sum + group.items.length, 0) : (options.items ?? [{}, {}]).length;
}

const sidebarListState = ({ items = [{ label: "项目", icon: "navigation/grid", count: 24, selected: true }, { label: "最近访问", icon: "navigation/recent" }], groups = [], ariaLabel = "主导航", collapsed = false, showIcon = true } = {}) => {
  const resolvedGroups = Array.isArray(groups) ? groups.filter((group) => group && Array.isArray(group.items)) : [];
  if (resolvedGroups.length <= 1) return sidebarNavMarkup({ items: resolvedGroups[0]?.items ?? items, ariaLabel: resolvedGroups[0]?.ariaLabel ?? ariaLabel, collapsed, showIcon });
  return `<nav class="tui-sidebar-groups" data-sidebar-layout="groups" aria-label="${escapeHtml(ariaLabel)}">${resolvedGroups.map((group, index) => {
    const expanded = group.expanded !== false;
    const heading = group.label ?? group.title ?? `导航组 ${index + 1}`;
    const contentId = group.contentId ?? `sidebar-group-content-${index + 1}`;
    return disclosureState("collapsible", {
      title: heading,
      expanded,
      disabled: Boolean(group.disabled),
      state: group.state ?? "default",
      contentId,
      content: sidebarNavMarkup({ items: group.items, ariaLabel: group.ariaLabel ?? heading, collapsed, showIcon: group.showIcon ?? showIcon })
    });
  }).join("")}</nav>`;
};

const sidebarState = (options = {}) => !Object.hasOwn(options, "items") && !Object.hasOwn(options, "groups") && Object.hasOwn(options, "label") ? sidebarItemState(options) : sidebarListState(options);

const componentId = "sidebar";
const renderer = (options = {}) => sidebarState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"sidebarItemState",{enumerable:true,get:()=>sidebarItemState});
Object.defineProperty(__exports,"sidebarItemsMarkup",{enumerable:true,get:()=>sidebarItemsMarkup});
Object.defineProperty(__exports,"sidebarNavMarkup",{enumerable:true,get:()=>sidebarNavMarkup});
Object.defineProperty(__exports,"sidebarInstanceCount",{enumerable:true,get:()=>sidebarInstanceCount});
Object.defineProperty(__exports,"sidebarState",{enumerable:true,get:()=>sidebarState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
41:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const escapeHtml=__require(9)["escapeHtml"];
const attrs=__require(11)["attrs"];




const STATUS_TAG_DEFAULT_LABELS = {
  success: "在线",
  warning: "待处理",
  danger: "异常",
  info: "同步中",
  neutral: "未知"
};

const statusTagState = ({ label, tone = "success", className = "" } = {}) => {
  const resolvedTone = Object.prototype.hasOwnProperty.call(STATUS_TAG_DEFAULT_LABELS, tone) ? tone : "neutral";
  const resolvedLabel = label ?? STATUS_TAG_DEFAULT_LABELS[resolvedTone];
  const extraClass = className ? ` ${escapeHtml(className)}` : "";
  return `<span class="tui-component tui-status-tag tui-status-tag--${resolvedTone}${extraClass}" ${attrs("status-tag", "Status Tag/Default", resolvedTone, "default")} data-tone="${resolvedTone}" data-typography-role="body-m"><span class="tui-status-tag__dot" aria-hidden="true"></span><span class="tui-status-tag__label" data-slot="label">${escapeHtml(resolvedLabel)}</span></span>`;
};

const componentId = "status-tag";
const renderer = (options = {}) => statusTagState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"statusTagState",{enumerable:true,get:()=>statusTagState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
42:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];




const switchState = ({ checked = true, disabled = false, label = "自动同步", description } = {}) => {
  const resolvedDescription = description !== undefined ? description : (label === "自动同步" ? "已开启" : "");
  return `<label class="tui-component tui-choice tui-switch" ${attrs("switch", "Switch/Default", "default", disabled ? "disabled" : checked ? "selected" : "default")}><input type="checkbox" role="switch"${checked ? " checked" : ""}${disabled ? " disabled" : ""}/><span class="tui-switch__track" aria-hidden="true"></span>${label ? `<span data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span>` : ""}${resolvedDescription ? `<span data-slot="description" data-typography-role="body-m">${escapeHtml(resolvedDescription)}</span>` : ""}</label>`;
};

const componentId = "switch";
const renderer = (options = {}) => switchState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"switchState",{enumerable:true,get:()=>switchState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
43:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];




const defaultTabs = [
  { id: "overview", label: "概览", content: "工作空间概览" },
  { id: "projects", label: "项目", content: "项目列表" },
  { id: "members", label: "成员", content: "成员管理" }
];

const tabsState = ({
  items,
  tabs,
  label = "项目视图",
  value,
  disabled = false,
  state = "default"
} = {}) => {
  const source = Array.isArray(tabs) && tabs.length ? tabs : Array.isArray(items) && items.length ? items : defaultTabs;
  const list = source.map((tab, idx) => typeof tab === "string" ? { id: `tab-${idx + 1}`, label: tab, content: tab } : tab);
  const active = list.find(t => t.id === value || t.label === value) ?? list[0];
  const buttons = list.map(tab => {
    const selected = tab === active;
    const isDisabled = disabled || Boolean(tab.disabled);
    return `<button type="button" role="tab" aria-selected="${selected ? "true" : "false"}"${selected ? ' class="is-selected"' : ""}${isDisabled ? " disabled" : ""} data-tab="${escapeHtml(tab.id ?? tab.label)}" data-typography-role="body-l">${escapeHtml(tab.label ?? tab.title ?? tab.id)}</button>`;
  }).join("");
  return `<div class="tui-component tui-tabs" ${attrs("tabs", "Tabs/Default", "default", disabled ? "disabled" : state)}><div class="tui-tabs__list" role="tablist" aria-label="${escapeHtml(label)}">${buttons}</div><div class="tui-tabs__panel" role="tabpanel" data-tab-panel="${escapeHtml(active.id ?? active.label)}" data-typography-role="body-l">${escapeHtml(active.content ?? active.label ?? "")}</div></div>`;
};

const componentId = "tabs";
const renderer = (options = {}) => tabsState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"tabsState",{enumerable:true,get:()=>tabsState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
44:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];




const textareaState = ({ surface = "white", state = "default", label = "项目说明", value = "统一 HarmonyOS PC 客户端中的布局、组件与交互规则。", disabled = false } = {}) => `<label class="tui-component tui-textarea" ${attrs("textarea", "Textarea/Default", "default", disabled ? "disabled" : state, ` data-surface="${surface}"`)}><span data-slot="label" data-typography-role="body-m">${escapeHtml(label)}</span><textarea data-slot="value" data-typography-role="body-l" rows="3" placeholder="请输入内容"${disabled ? " disabled" : ""}${state === "error" ? " aria-invalid=\"true\"" : ""}>${escapeHtml(value)}</textarea><span data-slot="help" data-typography-role="body-s">支持多行输入，最多 500 字</span></label>`;

const componentId = "textarea";
const renderer = (options = {}) => textareaState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"textareaState",{enumerable:true,get:()=>textareaState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
45:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const picker=__require(26)["picker"];
const escapeHtml=__require(9)["escapeHtml"];




const timePicker = ({
  label = "时间",
  value = "09:30"
} = {}) => {
  const [selectedHour = "09", selectedMinute = "30"] = String(value).split(":");
  const hours = [...new Set(["08", "09", "10", selectedHour])].sort();
  const minutes = [...new Set(["25", "30", "35", selectedMinute])].sort();
  const panel = `<div class="tui-picker__columns"><div><span data-typography-role="body-s">时</span>${hours.map((d) => `<button type="button" data-time-hour="${escapeHtml(d)}" data-typography-role="body-l" class="${d === selectedHour ? "is-selected" : ""}">${escapeHtml(d)}</button>`).join("")}</div><b data-typography-role="body-l">:</b><div><span data-typography-role="body-s">分</span>${minutes.map((d) => `<button type="button" data-time-minute="${escapeHtml(d)}" data-typography-role="body-l" class="${d === selectedMinute ? "is-selected" : ""}">${escapeHtml(d)}</button>`).join("")}</div></div><footer><button type="button" data-action="clear" data-typography-role="body-l">清除</button><button type="button" data-action="confirm" data-typography-role="body-l">确定</button></footer>`;
  return picker("time-picker", "Time Picker/Default", label, value, "field/clock", panel);
};

const componentId = "time-picker";
const renderer = (options = {}) => timePicker(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const __default=render;

Object.defineProperty(__exports,"timePicker",{enumerable:true,get:()=>timePicker});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
__exports.default=__default;
},
46:(__exports,__require)=>{
const renderMarkup=__require(12)["renderMarkup"];
const resolveTitlebarSegment=__require(47)["resolveTitlebarSegment"];
const escapeHtml=__require(9)["escapeHtml"];
const renderButton=__require(17)["renderButton"];
const attrs=__require(11)["attrs"];
const icon=__require(7)["icon"];
const searchState=__require(37)["searchState"];
const selectState=__require(32)["selectState"];
const titlebarActionType=__require(48)["titlebarActionType"];
const isTitlebarOverflowTrigger=__require(48)["isTitlebarOverflowTrigger"];
const normalizeTitlebarActions=__require(48)["normalizeTitlebarActions"];
const renderTitlebarActionOverflow=__require(48)["renderTitlebarActionOverflow"];












const defaultTitlebarLogoSrc = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='4' fill='%230A59F7'/%3E%3Ctext x='12' y='17' text-anchor='middle' font-family='Arial,sans-serif' font-size='14' font-weight='700' fill='white'%3ET%3C/text%3E%3C/svg%3E";

const titlebarState = (options = {}) => {
  let { label = "项目空间", paneTitle, size = "large", state = "default", disabled = false, layout, paneRole, mainContentLeading, leadingSelect = null, trailingMeta = "", mainDetailActions = [], secondaryPaneContent, actionOverflow = {}, showLogo, logoSrc = defaultTitlebarLogoSrc, logoAlt = "", showWindowControls } = resolveTitlebarSegment(options);
  // Pattern region names are public API; preserve the legacy styling role.
  if (paneRole === "main-detail" || paneRole === "main-content") paneRole = "final-pane";
  const controlIconSize = 24;
  const paneActions = ["two-column", "three-column"].includes(layout) && paneRole === "final-pane" && ["medium", "large", "xlarge"].includes(size) && mainDetailActions.length
    ? renderTitlebarActionOverflow({ actions: mainDetailActions, actionOverflow, disabled })
    : "";
  const contentLeadingType = mainContentLeading?.buttonType ?? "icon";
  const contentLeadingSlot = paneRole === "final-pane" && layout === "two-column" && mainContentLeading ? `<div class="tui-titlebar__pane-leading" data-slot="main-content-leading" data-action-scope="main-content-pane-global"><button class="tui-component tui-button${contentLeadingType === "icon" ? " tui-button--icon" : ""} tui-titlebar__pane-leading-action" type="button" ${attrs("button", contentLeadingType === "icon" ? "Icon Button/Ghost/Default" : "Icon Text Button/Ghost/Default", "ghost", disabled || mainContentLeading.disabled ? "disabled" : "default", ` data-mode="${contentLeadingType === "icon" ? "icon" : "icon-text"}" data-size="standard" data-slot="main-content-leading-action" data-action="${escapeHtml(mainContentLeading.id)}" data-button-type="${escapeHtml(contentLeadingType)}" aria-label="${escapeHtml(mainContentLeading.label)}"`)}${disabled || mainContentLeading.disabled ? " disabled" : ""}><span data-slot="icon">${icon(mainContentLeading.icon, "", { size: 24 })}</span>${contentLeadingType === "icon-text-ghost" ? `<span data-slot="label" data-typography-role="body-l">${escapeHtml(mainContentLeading.label)}</span>` : ""}</button></div>` : "";
  const paneTitleTypographyRole = size === "small" ? "subtitle-m" : "title-s";
  const paneTitleSlot = paneRole === "final-pane" && (layout === "two-column" || layout === "standalone") ? `<strong class="tui-titlebar__pane-title" data-slot="main-content-title" data-action-scope="main-content-pane-global" data-typography-role="${paneTitleTypographyRole}">${escapeHtml(paneTitle ?? "项目内容")}</strong>` : "";
  const secondaryContentSlot = paneRole === "secondary-pane"
    ? secondaryPaneContent
      ? `<div class="tui-titlebar__secondary-content" data-slot="secondary-pane-content" data-component-slot="registered-component">${searchState(secondaryPaneContent.props ?? {})}</div>`
      : paneTitle
        ? `<strong class="tui-titlebar__pane-title" data-slot="secondary-pane-title" data-typography-role="title-s">${escapeHtml(paneTitle)}</strong>`
        : ""
    : "";
  const logoSlot = showLogo ? `<span class="tui-titlebar__logo-slot" data-slot="logo"><img class="tui-titlebar__logo" src="${escapeHtml(logoSrc ?? defaultTitlebarLogoSrc)}" alt="${escapeHtml(logoAlt)}" aria-hidden="${logoAlt ? "false" : "true"}" /></span>` : "";
  const hasLeadingSelect = size === "small" && layout === "standalone" && paneRole === "global" && Boolean(leadingSelect);
  const leadingSelectMarkup = hasLeadingSelect
    ? `<span class="tui-titlebar__leading-select" data-slot="leading-select">${selectState({ size: "small", surface: "gray", label: "", showLabel: false, ...(typeof leadingSelect === "object" ? leadingSelect : {}) })}</span><span class="tui-titlebar__leading-divider" aria-hidden="true"></span>`
    : "";
  const trailingMetaMarkup = size === "small" && layout === "standalone" && paneRole === "global" && trailingMeta
    ? `<span class="tui-titlebar__trailing-meta" data-slot="trailing-meta" data-typography-role="body-m">${escapeHtml(trailingMeta)}</span>`
    : "";
  const brand = paneRole === "global" || paneRole === "primary-navigation"
    ? (hasLeadingSelect || trailingMetaMarkup
      ? `<span class="tui-titlebar__brand tui-titlebar__brand--with-select" data-slot="leading">${hasLeadingSelect ? leadingSelectMarkup : logoSlot}<span data-slot="label" data-typography-role="subtitle-m">${escapeHtml(label)}</span>${trailingMetaMarkup}</span>`
      : `<span class="tui-titlebar__brand" data-slot="leading">${logoSlot}<span data-slot="label" data-typography-role="subtitle-m">${escapeHtml(label)}</span></span>`)
    : "";
  const windowActions = showWindowControls ? `<div class="tui-titlebar__actions" data-slot="actions" data-component="titlebar-controls" data-logical-component="Titlebar Controls/Normal" data-size="medium">${[
    ["maximize", "最大化"],
    ["minimize", "最小化"],
    ["close", "关闭"]
  ].map(([action, text]) => renderButton({ label: text, variant: "ghost", size: "standard", mode: "icon", logicalName: "Icon Button/Ghost/Default", icon: `window/${action}`, iconSize: controlIconSize, disabled, className: "tui-titlebar__action", extraAttrs: ` data-slot="titlebar-action" data-action="${action}" data-button-type="icon"` })).join("")}</div>` : "";
  return `<header class="tui-component tui-titlebar" ${attrs("titlebar", "Titlebar/Default", size, disabled ? "disabled" : state)} data-size="${escapeHtml(size)}" data-layout="${escapeHtml(layout)}" data-pane-role="${escapeHtml(paneRole)}">${brand}${paneRole !== "global" && paneRole !== "primary-navigation" ? logoSlot : ""}${secondaryContentSlot}${contentLeadingSlot}${paneTitleSlot}${paneActions}${windowActions}</header>`;
};

const componentId = "titlebar";
const renderer = (options = {}) => titlebarState(options);
const render = (options) => renderMarkup(componentId, options, renderer);
const renderTitlebarSegment = (preset, options = {}) => render({ ...options, preset });
const __default=render;

Object.defineProperty(__exports,"titlebarActionType",{enumerable:true,get:()=>titlebarActionType});
Object.defineProperty(__exports,"isTitlebarOverflowTrigger",{enumerable:true,get:()=>isTitlebarOverflowTrigger});
Object.defineProperty(__exports,"normalizeTitlebarActions",{enumerable:true,get:()=>normalizeTitlebarActions});
Object.defineProperty(__exports,"defaultTitlebarLogoSrc",{enumerable:true,get:()=>defaultTitlebarLogoSrc});
Object.defineProperty(__exports,"titlebarState",{enumerable:true,get:()=>titlebarState});
Object.defineProperty(__exports,"componentId",{enumerable:true,get:()=>componentId});
Object.defineProperty(__exports,"render",{enumerable:true,get:()=>render});
Object.defineProperty(__exports,"renderTitlebarSegment",{enumerable:true,get:()=>renderTitlebarSegment});
__exports.default=__default;
},
47:(__exports,__require)=>{

const TITLEBAR_SEGMENT_PRESETS = Object.freeze({
  standalone: { layout: 'standalone', segmentRole: 'global' },
  brand: { layout: 'two-column', segmentRole: 'primary-navigation' },
  middle: { layout: 'three-column', segmentRole: 'secondary-pane' },
  'two-column-end': { layout: 'two-column', segmentRole: 'final-pane' },
  'three-column-end': { layout: 'three-column', segmentRole: 'final-pane' }
});

/** The Pattern owns segment order/width; this contract owns segment content. */
function resolveTitlebarSegment(options = {}) {
  if ('paneRole' in options) throw new Error('Titlebar paneRole is removed; use segmentRole');
  let presetConfig = null;
  if (options.preset !== undefined) {
    presetConfig = TITLEBAR_SEGMENT_PRESETS[options.preset];
    if (!presetConfig) throw new Error(`Unknown Titlebar preset: ${options.preset}`);
  }
  const layout = options.layout ?? presetConfig?.layout ?? 'standalone';
  const size = options.size ?? 'large';
  const segmentRole = options.segmentRole ?? presetConfig?.segmentRole ?? 'global';
  const paneRole = ['main-detail', 'main-content'].includes(segmentRole) ? 'final-pane' : segmentRole === 'secondary-list' ? 'secondary-pane' : segmentRole;
  if (!['global', 'primary-navigation', 'secondary-pane', 'final-pane'].includes(paneRole)) throw new Error(`Unknown Titlebar segment role: ${segmentRole}`);
  if (!['standalone', 'two-column', 'three-column'].includes(layout)) throw new Error(`Unknown Titlebar layout: ${layout}`);
  if (size === 'small' && layout !== 'standalone') throw new Error('Titlebar_S only supports standalone layout; two-column and three-column layouts require a larger Titlebar size');
  const slots = options.slots ?? {};
  if (!slots || typeof slots !== 'object' || Array.isArray(slots)) throw new Error('Titlebar slots must be an object');
  const isFirstLevel = ['global', 'primary-navigation'].includes(paneRole);
  const supported = isFirstLevel ? ['logo', 'label', ...(paneRole === 'global' ? ['leading-select', 'trailing-meta', 'actions'] : [])] : paneRole === 'secondary-pane' ? ['logo', 'secondary-pane-content', 'secondary-pane-title'] : paneRole === 'final-pane' ? ['logo', ...(layout === 'two-column' ? ['main-content-leading', 'main-content-title', 'main-detail-actions'] : layout === 'three-column' ? ['main-detail-actions'] : []), 'actions'] : [];
  for (const key of Object.keys(slots)) if (!supported.includes(key)) throw new Error(`Titlebar slot ${key} is not available in ${layout}/${segmentRole}`);
  for (const key of ['label', 'main-content-title', 'secondary-pane-title']) if (key in slots && typeof slots[key] !== 'string') throw new Error(`Titlebar slot ${key} requires text`);
  if ('main-content-leading' in slots) {
    const action = slots['main-content-leading'];
    if (!action || typeof action !== 'object' || typeof action.id !== 'string' || !action.id || typeof action.label !== 'string' || !action.label || typeof action.icon !== 'string' || !action.icon) throw new Error('Titlebar main-content-leading requires { id, label, icon, buttonType? }');
    if (action.buttonType !== undefined && !['icon', 'icon-text-ghost'].includes(action.buttonType)) throw new Error('Titlebar main-content-leading buttonType must be icon or icon-text-ghost');
  }
  if ('logo' in slots && (!slots.logo || typeof slots.logo !== 'object' || Array.isArray(slots.logo) || typeof slots.logo.src !== 'string')) throw new Error('Titlebar logo requires { src, alt? }');
  if ('main-detail-actions' in slots && !Array.isArray(slots['main-detail-actions'])) throw new Error('Titlebar main-detail-actions requires an action array');
  if ('main-detail-actions' in slots) {
    const ids = new Set();
    for (const action of slots['main-detail-actions']) {
      if (!action || typeof action.id !== 'string' || !action.id || typeof action.label !== 'string' || !action.label) throw new Error('Titlebar action requires a stable id and label');
      if (ids.has(action.id)) throw new Error(`Duplicate Titlebar action id: ${action.id}`);
      ids.add(action.id);
    }
  }
  if ('secondary-pane-content' in slots) {
    const content = slots['secondary-pane-content'];
    if (!content || typeof content !== 'object' || Array.isArray(content) || content.component !== 'search') throw new Error('Titlebar secondary-pane-content currently supports the registered Search component only');
    if (content.props !== undefined && (!content.props || typeof content.props !== 'object' || Array.isArray(content.props))) throw new Error('Titlebar secondary-pane-content props must be an object');
  }
  if ('actions' in slots && typeof slots.actions !== 'boolean') throw new Error('Titlebar actions requires a boolean; window buttons remain component-owned');
  const showWindowControls = slots.actions ?? options.showWindowControls ?? ['global', 'final-pane'].includes(paneRole);
  if (typeof showWindowControls !== 'boolean') throw new Error('showWindowControls requires a boolean');
  if (showWindowControls && !['global', 'final-pane'].includes(paneRole)) throw new Error('Window controls belong to the final Titlebar segment only');
  if (isFirstLevel && options.showLogo === false) throw new Error('First-level Titlebar segments must show the logo');
  const logoSlot = slots.logo;
  const showLogo = options.showLogo ?? (isFirstLevel || Boolean(logoSlot));
  if (typeof showLogo !== 'boolean') throw new Error('showLogo requires a boolean');
  return { ...options, size, layout, paneRole, segmentRole, label: slots.label ?? options.label, paneTitle: slots['main-content-title'] ?? slots['secondary-pane-title'] ?? options.paneTitle,
    mainContentLeading: slots['main-content-leading'] ?? options.mainContentLeading,
    leadingSelect: slots['leading-select'] ?? options.leadingSelect,
    trailingMeta: slots['trailing-meta'] ?? options.trailingMeta,
    showLogo, logoSrc: logoSlot?.src ?? options.logoSrc, logoAlt: logoSlot?.alt ?? options.logoAlt,
    mainDetailActions: slots['main-detail-actions'] ?? options.mainDetailActions,
    secondaryPaneContent: slots['secondary-pane-content'] ?? options.secondaryPaneContent,
    showWindowControls };
}

function createTitlebarSegments(pattern, content = {}) {
  const roles = pattern?.titleLayer?.segments;
  if (!Array.isArray(roles) || roles.length < 2 || new Set(roles).size !== roles.length) throw new Error('Use the resolved Pattern titleLayer.segments');
  for (const key of Object.keys(content)) if (!roles.includes(key)) throw new Error(`Undeclared Pattern title segment: ${key}`);
  return roles.map((region, index) => {
    const configured = content[region] ?? {};
    if (['paneRole', 'segmentRole', 'layout'].some(key => key in configured)) throw new Error('Pattern owns segment placement; supply content only');
    if ((configured.size ?? 'large') === 'small') throw new Error('Pattern title segments cannot use Titlebar_S; small Titlebar only supports standalone layout');
    const role = index === 0 ? 'primary-navigation' : index === roles.length - 1 ? 'final-pane' : 'secondary-pane';
    const { paneRole: _resolvedPaneRole, ...canonicalConfig } = resolveTitlebarSegment({ ...configured, layout: roles.length === 2 ? 'two-column' : 'three-column', segmentRole: role });
    return { ...canonicalConfig, region };
  });
}

/** Gallery-only specimen matrix. These widths are not a page Pattern shell. */
function createTitlebarPreviewScenes() {
  return [['small', 'S · 40px'], ['medium', 'M · 56px'], ['large', 'L · 64px'], ['xlarge', 'XL · 72px']].map(([size, label]) => {
    const brand = layout => ({ size, layout, segmentRole: 'primary-navigation', slots: { label: '项目空间' } });
    const scenes = [
      { layout: 'standalone', columns: 'one', label: '01 单栏布局', description: '品牌 logo · label ｜窗口控制 actions', segments: [{ size, layout: 'standalone', segmentRole: 'global', slots: { label: '项目空间' } }] },
      ...(size === 'small' ? [] : [
        { layout: 'two-column', columns: 'two', label: '02 两栏布局', description: '左：logo · label ｜右：标题栏内容场景二（左侧 --type-title-s 一级文本色标题 + 右侧窗口三键，放大全屏无圆角）', segments: [brand('two-column'), { size, layout: 'two-column', segmentRole: 'main-content', slots: { 'main-content-title': '项目详情' } }] },
        { layout: 'three-column', columns: 'three', label: '03 三栏布局', description: '左：logo · label ｜中：注册组件（左右 space/5，按尺寸垂直居中） ｜右：main-detail-actions · actions', segments: [brand('three-column'), { size, layout: 'three-column', segmentRole: 'secondary-list', slots: { 'secondary-pane-content': { component: 'search', props: { placeholder: '搜索项目' } } } }, { size, layout: 'three-column', segmentRole: 'main-detail', slots: { 'main-detail-actions': [
          { id: 'reply', label: '回复', icon: 'action/reply', buttonType: 'icon-text-ghost' },
          { id: 'save', label: '保存', icon: 'action/save', buttonType: 'icon-text-ghost' },
          { id: 'more', label: '更多操作', icon: 'action/more', buttonType: 'icon' }
        ] } }]
      }]),
      { layout: 'unfocus', columns: 'one', label: '01b 失焦状态', description: '单栏布局的 unfocus 状态；不改变区域位置与宽度', segments: [{ size, layout: 'standalone', segmentRole: 'global', state: 'unfocus', slots: { label: '项目空间' } }] }
    ];
    return { size, label, scenes };
  });
}

Object.defineProperty(__exports,"resolveTitlebarSegment",{enumerable:true,get:()=>resolveTitlebarSegment});
Object.defineProperty(__exports,"createTitlebarSegments",{enumerable:true,get:()=>createTitlebarSegments});
Object.defineProperty(__exports,"createTitlebarPreviewScenes",{enumerable:true,get:()=>createTitlebarPreviewScenes});
},
48:(__exports,__require)=>{
const renderButton=__require(17)["renderButton"];
const buttonContent=__require(17)["buttonContent"];
const attrs=__require(11)["attrs"];
const escapeHtml=__require(9)["escapeHtml"];
const icon=__require(7)["icon"];





const titlebarActionType = (action) => {
  const type = action.buttonType ?? (action.showLabel ? "icon-text-ghost" : "icon");
  if (!["icon", "icon-text-ghost"].includes(type)) {
    throw new Error(`Titlebar main-detail-actions only accepts icon or icon-text-ghost; received ${type}`);
  }
  return type;
};

const isTitlebarOverflowTrigger = (action) => Boolean(action?.overflowTrigger) || action?.id === "more" || action?.icon === "action/more";

const normalizeTitlebarActions = (actions = [], actionOverflow = {}) => {
  const input = Array.isArray(actions) ? actions.filter(Boolean) : [];
  const business = input.filter((action) => !isTitlebarOverflowTrigger(action));
  const firstType = business.length ? titlebarActionType(business[0]) : "icon";
  const normalizedBusiness = business.map((action) => ({
    ...action,
    buttonType: firstType,
    showLabel: firstType === "icon-text-ghost"
  }));
  const suppliedTrigger = input.find(isTitlebarOverflowTrigger);
  const trigger = {
    id: "more",
    label: suppliedTrigger?.label ?? "更多操作",
    icon: suppliedTrigger?.icon ?? "action/more",
    buttonType: "icon",
    overflowTrigger: true,
    ...(suppliedTrigger ?? {})
  };
  trigger.id = "more";
  trigger.buttonType = "icon";
  trigger.overflowTrigger = true;
  return {
    business: normalizedBusiness,
    trigger,
    mode: firstType === "icon-text-ghost" ? "icon-text" : "icon",
    strategy: actionOverflow?.strategy ?? "collapse-to-more",
    fit: actionOverflow?.fit ?? "available-width",
    normalized: business.some((action) => titlebarActionType(action) !== firstType)
  };
};

/**
 * 渲染正式共享 Block「图标组」（titlebar-action-overflow）。
 * 内部复用标准 button 组件（icon 或 icon-text-ghost）及统一 Dropdown Menu 内核的溢出「更多」菜单。
 */
function renderTitlebarActionOverflow({ actions = [], actionOverflow = {}, disabled = false } = {}) {
  const actionModel = normalizeTitlebarActions(actions, actionOverflow);
  const businessButtons = actionModel.business.map((action) => {
    const buttonType = titlebarActionType(action);
    const iconOnly = buttonType === "icon";
    return renderButton({
      label: action.label,
      variant: "ghost",
      mode: iconOnly ? "icon" : "icon-text",
      logicalName: iconOnly ? "Icon Button/Ghost/Default" : "Icon Text Button/Ghost/Default",
      iconName: action.icon ?? "action/more",
      disabled: disabled || action.disabled,
      state: disabled || action.disabled ? "disabled" : "default",
      className: `tui-titlebar__pane-action${iconOnly ? "" : " tui-titlebar__pane-action--text"}`,
      extraAttrs: ` data-slot="main-detail-action" data-action="${escapeHtml(action.id)}" data-button-type="${buttonType}" data-overflow-item="true"`
    });
  }).join("");
  const triggerButton = `<button class="tui-component tui-button tui-button--icon tui-titlebar__pane-action tui-titlebar__overflow-trigger" type="button" ${attrs("button", "Icon Button/Ghost/Default", "ghost", disabled ? "disabled" : "default", ` data-mode="icon" data-size="standard" data-slot="main-detail-action" data-action="more" data-button-type="icon" data-overflow-trigger="true" data-overflow-item="false" aria-label="${escapeHtml(actionModel.trigger.label)}" aria-haspopup="menu" aria-expanded="false"`)}${disabled ? " disabled" : ""}>${buttonContent({ label: actionModel.trigger.label, iconName: actionModel.trigger.icon, mode: "icon", size: "standard" })}</button>`;
  const overflowMenu = `<div class="tui-titlebar__overflow-menu tui-advanced-menu__panel" role="menu" hidden>${actionModel.business.map((action) => `<button class="tui-titlebar__overflow-item tui-advanced-menu__item" type="button" role="menuitem" data-overflow-menu-item="true" data-action="${escapeHtml(action.id)}"${disabled || action.disabled ? " disabled" : ""}>${icon(action.icon ?? "action/more", "", { size: 20 })}<span data-slot="label">${escapeHtml(action.label ?? action.id)}</span></button>`).join("")}</div>`;
  return `<div class="tui-titlebar__pane-actions" data-block="titlebar-action-overflow" data-slot="main-detail-actions" data-action-scope="main-detail-pane-global" data-action-overflow="${escapeHtml(actionModel.strategy)}" data-action-overflow-fit="${escapeHtml(actionModel.fit)}" data-action-mode="${actionModel.mode}"${actionModel.normalized ? ` data-mode-normalized="true"` : ""} aria-label="Main Detail 栏级操作">${businessButtons}${triggerButton}${overflowMenu}</div>`;
}

Object.defineProperty(__exports,"titlebarActionType",{enumerable:true,get:()=>titlebarActionType});
Object.defineProperty(__exports,"isTitlebarOverflowTrigger",{enumerable:true,get:()=>isTitlebarOverflowTrigger});
Object.defineProperty(__exports,"normalizeTitlebarActions",{enumerable:true,get:()=>normalizeTitlebarActions});
Object.defineProperty(__exports,"renderTitlebarActionOverflow",{enumerable:true,get:()=>renderTitlebarActionOverflow});
},
49:(__exports,__require)=>{
const variableReferences=__require(50)["variableReferences"];
const colorReferenceClass=__require(50)["colorReferenceClass"];
const projectColorSelectors=__require(50)["projectColorSelectors"];
const canonicalColorVariables=__require(51)["canonicalColorVariables"];



const controllers = new WeakMap();
const prefix = 'tui-colorref';
const colorProperties = new Set(['color','background','background-color','background-image','border','border-color','border-top','border-right','border-bottom','border-left','border-top-color','border-right-color','border-bottom-color','border-left-color','border-block','border-inline','border-block-color','border-inline-color','border-block-start','border-block-end','border-inline-start','border-inline-end','border-block-start-color','border-block-end-color','border-inline-start-color','border-inline-end-color','outline','outline-color','box-shadow','text-shadow','text-decoration','text-decoration-color','text-emphasis','text-emphasis-color','column-rule','column-rule-color','caret-color','accent-color','fill','stroke','stop-color','flood-color','lighting-color','scrollbar-color','-webkit-text-fill-color','-webkit-text-stroke','-webkit-text-stroke-color']);
const canonical = new Set(canonicalColorVariables);
/** Potential direct color references, not a computed/cascaded-style provenance engine. */
function bindColorReferences(root, { colorVariables = [] } = {}) {
  if (!root?.querySelectorAll) throw Error('Color reference root must be a DOM root');
  controllers.get(root)?.dispose();
  const doc = root.ownerDocument ?? root, view = doc.defaultView;
  const extra = new Set(colorVariables); for (const name of extra) colorReferenceClass(name);
  let disposed = false, scheduled = false, scanning = false, frame = null, evidence = null;
  let owned = new Map(), nodeKeys = new WeakMap(), sequence = 0;
  const classSnapshot = node => [...node.classList].filter(c => !c.startsWith(prefix)).sort().join(' ');
  const elements = () => [...(root.nodeType === 1 ? [root] : []), ...root.querySelectorAll('*')];
  const key = node => { if (!nodeKeys.has(node)) nodeKeys.set(node, ++sequence); return nodeKeys.get(node); };
  function refresh() {
    if (disposed || scanning) return evidence;
    scanning = true;
    try {
      const diagnostics = [], rules = [], definitions = new Map(), visited = new Set(), nodes = elements();
      const diagnostic = (code, source, detail) => diagnostics.push({code, source, detail});
      const declarations = (style, context, selectors, pseudoElements = []) => {
        const refs = [];
        for (const property of new Set([...style, ...colorProperties])) {
          const value = style.getPropertyValue(property);
          if (property.startsWith('--')) {
            if (!definitions.has(property)) definitions.set(property, []);
            definitions.get(property).push(value); continue;
          }
          if (!colorProperties.has(property)) continue;
          try { for (const ref of variableReferences(value)) refs.push({...ref, property, value}); }
          catch (e) { diagnostic('unparsed-value', context.source, e.message); }
        }
        if (refs.length) rules.push({...context, selectors, pseudoElements, refs});
      };
      const walk = (list, context) => {
        for (const rule of list) {
          if (rule.type === 3) { sheet(rule.styleSheet, {...context, conditions:[...context.conditions, {kind:'stylesheet-inclusion', text:rule.media?.mediaText ?? '', href:rule.href}]}); continue; }
          if (rule.type === 1) {
            try {
              const projected = projectColorSelectors(rule.selectorText);
              declarations(rule.style, {...context, selector:rule.selectorText}, projected.selectors, projected.pseudoElements);
              if (rule.cssRules?.length) diagnostic('unsupported-css-nesting', context.source, rule.selectorText);
            } catch (e) {
              // An unrelated unsupported selector must not hide readable color rules.
              if ([...new Set([...rule.style, ...colorProperties])].some(p => !p.startsWith('--') && colorProperties.has(p) && rule.style.getPropertyValue(p).includes('var('))) diagnostic('unsupported-selector', context.source, e.message + ': ' + rule.selectorText);
            }
          } else if (rule.cssRules) {
            if (rule.type === 7 || rule.type === 8) {
              if (rule.cssText.includes('var(')) diagnostic('unsupported-animation', context.source, 'Keyframe references require animation provenance');
              continue;
            }
            walk(rule.cssRules, {...context, conditions:[...context.conditions, {kind:rule.constructor?.name ?? 'conditional', text:rule.conditionText ?? rule.name ?? ''}]});
          }
        }
      };
      const sheet = (stylesheet, context) => {
        if (!stylesheet) { diagnostic('unreadable-stylesheet', context.source, 'Stylesheet has not loaded'); return; }
        if (visited.has(stylesheet)) return;
        visited.add(stylesheet);
        const next = {...context, source:stylesheet.href ?? context.source, conditions:[...context.conditions, ...(stylesheet.media?.mediaText ? [{kind:'media',text:stylesheet.media.mediaText}] : []), ...(stylesheet.disabled ? [{kind:'disabled-stylesheet',text:'potential only'}] : [])]};
        try { walk(stylesheet.cssRules, next); }
        catch (e) { diagnostic('unreadable-stylesheet', next.source, e.name + ': ' + e.message); }
      };
      for (const stylesheet of doc.styleSheets) sheet(stylesheet, {source:stylesheet.href ?? 'inline-stylesheet', conditions:[]});
      if (doc.adoptedStyleSheets?.length) diagnostic('unsupported-adopted-stylesheets', 'document', 'Constructed sheets are not scanned in v1');
      for (const link of doc.querySelectorAll('link[rel~="stylesheet"]')) if (!link.sheet) diagnostic('unreadable-stylesheet', link.href, 'Stylesheet has not loaded');
      for (const node of nodes) {
        if (node.style?.length) declarations(node.style, {source:'inline-style', conditions:[], selector:null, node}, null);
        if (node.shadowRoot) diagnostic('unsupported-shadow-root', 'node:' + key(node), 'Shadow DOM is outside this scan');
        if (node.tagName === 'IFRAME') diagnostic('unsupported-iframe', 'node:' + key(node), 'Frame document is outside this scan');
      }
      const isColor = (name, node, seen = new Set()) => {
        if (canonical.has(name) || extra.has(name)) return true;
        if (seen.has(name)) return false;
        const next = new Set([...seen, name]);
        const values = [...(definitions.get(name) ?? []), view.getComputedStyle(node).getPropertyValue(name)].filter(Boolean);
        return values.some(value => {
          const v = value.trim();
          if (view.CSS.supports('color', v) && !v.includes('var(') && !['inherit','initial','unset','revert','revert-layer'].includes(v.toLowerCase())) return true;
          try {
            const refs = variableReferences(v);
            return /^var\(/i.test(v) && refs.length > 0 && refs.every(r => isColor(r.name,node,next));
          } catch { return false; }
        });
      };
      const desired = new Map(), uses = [], ambiguous = new Set();
      for (const rule of rules) {
        let matches;
        try {
          matches = rule.node ? [rule.node] : [...new Set(rule.selectors.flatMap(s => [...(root.nodeType === 1 && root.matches(s) ? [root] : []), ...root.querySelectorAll(s)]))];
        } catch (e) { diagnostic('unsupported-selector', rule.source, e.message); continue; }
        for (const node of matches) for (const ref of rule.refs) {
          // rgb()/hsl() channel/alpha variables and similar numeric arguments are not color tokens.
          const numericFunction = ref.functions.some(f => ['rgb','rgba','hsl','hsla','hwb','lab','lch','oklab','oklch','color'].includes(f));
          if (numericFunction && !canonical.has(ref.name) && !extra.has(ref.name)) continue;
          if (!isColor(ref.name, node)) {
            const value = view.getComputedStyle(node).getPropertyValue(ref.name).trim();
            const knownNonColor = value && (/^[+-]?[\d.]+(?:[a-z%]+)?$/i.test(value) || ['none','auto','solid','dashed','normal'].includes(value));
            const id = rule.source + ref.name + ref.property;
            if (!knownNonColor && !ambiguous.has(id)) { ambiguous.add(id); diagnostic('unknown-color-variable', rule.source, ref.name + ' in ' + ref.property); }
            continue;
          }
          const className = colorReferenceClass(ref.name);
          if (!desired.has(node)) desired.set(node,new Set());
          desired.get(node).add(className);
          uses.push({nodeKey:key(node), tagName:node.localName, elementId:node.id || null, variable:ref.name, className, property:ref.property, value:ref.value, fallback:ref.fallback, source:rule.source, selector:rule.selector, projectedSelectors:rule.selectors, conditions:rule.conditions, pseudoElements:rule.pseudoElements});
        }
      }
      for (const [node, classes] of owned) for (const c of classes) if (!desired.get(node)?.has(c)) node.classList.remove(c);
      const nextOwned = new Map();
      for (const [node, classes] of desired) {
        const managed = new Set();
        for (const c of classes) {
          if (owned.get(node)?.has(c) || !node.classList.contains(c)) { node.classList.add(c); managed.add(c); }
          else diagnostic('preexisting-marker-class', 'node:' + key(node), c + ' already exists; retained without taking ownership');
        }
        if (managed.size) nextOwned.set(node, managed);
      }
      owned = nextOwned;
      const variableMap = [...new Set(uses.map(u => u.variable))].sort().map(variable => ({variable, className:colorReferenceClass(variable)}));
      evidence = {schemaVersion:1, scope:'potential-direct-color-variable-references', status:diagnostics.length ? 'partial' : 'complete', variableMap, nodeCount:desired.size, references:uses, diagnostics};
      return evidence;
    } finally { scanning = false; }
  }
  const schedule = () => {
    if (disposed || scheduled) return;
    scheduled = true;
    frame = view.requestAnimationFrame(() => { frame = null; scheduled = false; refresh(); });
  };
  const observer = new view.MutationObserver(records => {
    if (records.every(r => r.type === 'attributes' && r.attributeName === 'class' && (r.oldValue ?? '').split(/\s+/).filter(c => c && !c.startsWith(prefix)).sort().join(' ') === classSnapshot(r.target))) return;
    schedule();
  });
  const controller = {
    refresh,
    getEvidence:() => evidence,
    dispose() {
      if (disposed) return;
      disposed = true; observer.disconnect(); doc.removeEventListener('load', schedule, true); doc.removeEventListener('error', schedule, true);
      if (frame !== null) view.cancelAnimationFrame(frame);
      for (const [node,classes] of owned) for (const c of classes) node.classList.remove(c);
      owned.clear(); nodeKeys = new WeakMap(); evidence = null;
      if (controllers.get(root) === controller) controllers.delete(root);
    }
  };
  controllers.set(root,controller);
  observer.observe(doc.documentElement,{subtree:true,childList:true,attributes:true,attributeOldValue:true,characterData:true});
  doc.addEventListener('load',schedule,true); doc.addEventListener('error',schedule,true);
  refresh();
  return controller;
}

Object.defineProperty(__exports,"variableReferences",{enumerable:true,get:()=>__require(50)["variableReferences"]});
Object.defineProperty(__exports,"colorReferenceClass",{enumerable:true,get:()=>__require(50)["colorReferenceClass"]});
Object.defineProperty(__exports,"projectColorSelectors",{enumerable:true,get:()=>__require(50)["projectColorSelectors"]});
Object.defineProperty(__exports,"bindColorReferences",{enumerable:true,get:()=>bindColorReferences});
},
50:(__exports,__require)=>{

// Balanced CSS component values: strings, comments, escapes, functions and blocks.
// Shared by the value reader and selector projection; no DOM or dependencies.
const decodeCssIdentifier = value => value.replace(/\\([0-9a-f]{1,6})(?:\r\n|[\t\n\r\f ])?|\\([^\n\r\f])/gi, (_, hex, char) => hex ? String.fromCodePoint(Math.min(parseInt(hex, 16) || 0xfffd, 0x10ffff)) : char);
function parseCss(text) {
  let i = 0;
  const ident = () => {
    const start = i;
    while (i < text.length) {
      if (/[-_a-zA-Z0-9\u0080-\uffff]/.test(text[i])) { i++; continue; }
      if (text[i] !== '\\') break;
      i++;
      let count = 0;
      while (count < 6 && /[0-9a-f]/i.test(text[i] ?? '') && i < text.length) { i++; count++; }
      if (count && /\s/.test(text[i] ?? '') && i < text.length) i++;
      else if (!count && i < text.length) i++;
    }
    return text.slice(start, i);
  };
  const read = closing => {
    const nodes = [];
    while (i < text.length) {
      const c = text[i];
      if (c === closing) { i++; return nodes; }
      if (c === '/' && text[i + 1] === '*') {
        const end = text.indexOf('*/', i + 2); if (end < 0) throw Error('Unclosed CSS comment');
        nodes.push({type:'space', raw:' '}); i = end + 2;
      } else if (c === '"' || c === "'") {
        const start = i++; let closed = false;
        while (i < text.length) { if (text[i] === '\\') { i += 2; continue; } if (text[i++] === c) { closed = true; break; } }
        if (!closed) throw Error('Unclosed CSS string');
        nodes.push({type:'string', raw:text.slice(start, i)});
      } else if (c === '[' || c === '(' || c === '{') {
        i++; nodes.push({type:'block', open:c, close:({'[':']','(':')','{':'}'})[c], children:read(({'[':']','(':')','{':'}'})[c])});
      } else if (/[-_a-zA-Z0-9\u0080-\uffff\\]/.test(c)) {
        const raw = ident();
        if (text[i] === '(') { i++; nodes.push({type:'function', raw, name:decodeCssIdentifier(raw).toLowerCase(), children:read(')')}); }
        else nodes.push({type:'word', raw});
      } else if (/\s/.test(c)) {
        const start = i++; while (i < text.length && /\s/.test(text[i])) i++;
        nodes.push({type:'space', raw:text.slice(start, i)});
      } else { nodes.push({type:'punct', raw:c}); i++; }
    }
    if (closing) throw Error('Unclosed CSS block');
    return nodes;
  };
  return read(null);
}
const cssText = nodes => nodes.map(n => n.children ? n.type === 'function' ? `${n.raw}(${cssText(n.children)})` : `${n.open}${cssText(n.children)}${n.close}` : n.raw).join('');
function splitCss(nodes, separator = ',') {
  const groups = [[]]; for (const node of nodes) { if (node.type === 'punct' && node.raw === separator) groups.push([]); else groups.at(-1).push(node); } return groups;
}
function variableReferences(value) {
  const result = [];
  const walk = (nodes, fallback = false, ancestors = []) => {
    for (const n of nodes) {
      if (n.type === 'function' && n.name === 'var') {
        const parts = splitCss(n.children); const name = decodeCssIdentifier(cssText(parts[0]).trim());
        if (!name.startsWith('--') || name.length === 2) throw Error('Invalid CSS variable reference');
        result.push({name, fallback, functions:ancestors});
        for (const part of parts.slice(1)) walk(part, true, ancestors);
      } else if (n.children && !(n.type === 'function' && n.name === 'url')) walk(n.children, fallback, [...ancestors, n.name ?? n.open]);
    }
  };
  walk(parseCss(value)); return result;
}
function colorReferenceClass(name) {
  if (!name.startsWith('--') || name.length === 2) throw Error('Expected a CSS custom property name');
  return /^--[A-Za-z0-9_-]+$/.test(name) ? 'tui-colorref' + name : 'tui-colorref-u-' + [...new TextEncoder().encode(name)].map(b => b.toString(16).padStart(2,'0')).join('');
}
const states = new Set(['hover','active','focus','focus-visible','focus-within','visited','link','target','enabled','disabled','checked','indeterminate','valid','invalid','user-valid','user-invalid','required','optional','read-only','read-write','placeholder-shown','autofill']);
const structural = new Set(['root','empty','first-child','last-child','only-child','first-of-type','last-of-type','only-of-type','nth-child','nth-last-child','nth-of-type','nth-last-of-type','lang','dir','scope']);
const stateAttributes = new Set(['data-state','aria-selected','aria-checked','aria-pressed','aria-expanded','aria-disabled','checked','selected','disabled']);
function projectColorSelectors(selector) {
  const pseudos = new Set();
  const project = nodes => {
    let output = '', compound = '', changed = false;
    const flush = () => { output += compound || '*'; compound = ''; };
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.type === 'space' || (n.type === 'punct' && ['>','+','~'].includes(n.raw))) {
        if (compound || changed) flush();
        output += n.raw; changed = false; continue;
      }
      if (n.type === 'block' && n.open === '[') {
        const attr = decodeCssIdentifier(n.children.find(t => t.type === 'word')?.raw ?? '').toLowerCase();
        const variantState = attr === 'data-variant' && /^(?:\s*data-variant\s*=\s*["']?(?:default|open|closed|selected|disabled|hover|pressed|focus)["']?\s*)$/.test(cssText(n.children));
        if (stateAttributes.has(attr) || variantState) { compound += attr === 'disabled' ? ':is(button,input,select,textarea,option,optgroup,fieldset)' : ''; changed = true; continue; }
      }
      if (n.type === 'punct' && n.raw === ':') {
        const double = nodes[i + 1]?.raw === ':'; if (double) i++;
        const p = nodes[++i]; if (!p || !['word','function'].includes(p.type)) throw Error('Unsupported pseudo selector');
        const name = decodeCssIdentifier(p.raw).toLowerCase();
        if (double || ['before','after','first-line','first-letter'].includes(name)) {
          if (!['before','after','marker','first-line','first-letter','placeholder','selection','-webkit-slider-runnable-track','-webkit-slider-thumb','-webkit-inner-spin-button','-webkit-outer-spin-button','-moz-range-track','-moz-range-thumb','-moz-range-progress'].includes(name)) throw Error('Unsupported pseudo element: ' + name);
          if (nodes.slice(i + 1).some(t => t.type === 'space' || ['>','+','~'].includes(t.raw))) throw Error('Pseudo element must belong to the selector subject');
          pseudos.add('::' + name); changed = true; continue;
        }
        if (states.has(name)) {
          if (name === 'disabled' || name === 'enabled') compound += ':is(button,input,select,textarea,option,optgroup,fieldset)';
          if (name === 'checked' || name === 'indeterminate') compound += ':is(input,option)';
          changed = true; continue;
        }
        if (['is','where','not','has'].includes(name) && p.type === 'function') {
          const branches = splitCss(p.children).map(project);
          if (name === 'not' && branches.some(b => b.changed)) {
            if (p.children.some(t => t.type === 'function' && ['is','where','has','not'].includes(t.name))) throw Error('Unsupported nested state negation');
            const fixed = branches.filter(b => !b.changed);
            if (fixed.length) compound += ':not(' + fixed.map(b => b.selector).join(',') + ')';
            changed = true; continue;
          }
          compound += ':' + p.raw + '(' + branches.map(b => b.selector).join(',') + ')';
          changed ||= branches.some(b => b.changed); continue;
        }
        if (!structural.has(name)) throw Error('Unsupported pseudo class: ' + name);
        // State gates nested in nth-child(... of ...) need a dedicated projection.
        if (p.children && /:(?:hover|active|focus)|\[\s*(?:data-state|aria-selected)/i.test(cssText(p.children))) throw Error('Unsupported state nested in ' + name);
        compound += ':' + cssText([p]); continue;
      }
      compound += cssText([n]);
    }
    if (compound || changed) flush();
    return {selector:output.trim() || '*', changed};
  };
  const selectors = splitCss(parseCss(selector)).map(nodes => project(nodes).selector);
  return {selectors, pseudoElements:[...pseudos]};
}

Object.defineProperty(__exports,"decodeCssIdentifier",{enumerable:true,get:()=>decodeCssIdentifier});
Object.defineProperty(__exports,"parseCss",{enumerable:true,get:()=>parseCss});
Object.defineProperty(__exports,"cssText",{enumerable:true,get:()=>cssText});
Object.defineProperty(__exports,"splitCss",{enumerable:true,get:()=>splitCss});
Object.defineProperty(__exports,"variableReferences",{enumerable:true,get:()=>variableReferences});
Object.defineProperty(__exports,"colorReferenceClass",{enumerable:true,get:()=>colorReferenceClass});
Object.defineProperty(__exports,"projectColorSelectors",{enumerable:true,get:()=>projectColorSelectors});
},
51:(__exports,__require)=>{

// Generated from packages/tokens/src/tokens.colors.css. Do not edit.
const canonicalColorVariables = Object.freeze([
  "--border-hairline",
  "--color-accent",
  "--color-accent-hover",
  "--color-accent-hover-layer",
  "--color-alert",
  "--color-alert-20",
  "--color-alert-neutral",
  "--color-alert-neutral-subtle",
  "--color-badge-danger-bg",
  "--color-badge-danger-text",
  "--color-badge-info-bg",
  "--color-badge-info-text",
  "--color-badge-neutral-bg",
  "--color-badge-neutral-text",
  "--color-badge-success-bg",
  "--color-badge-success-text",
  "--color-badge-warning-bg",
  "--color-badge-warning-text",
  "--color-bg",
  "--color-bg-subtle",
  "--color-black",
  "--color-border",
  "--color-brand-05",
  "--color-brand-10",
  "--color-brand-100",
  "--color-brand-15",
  "--color-brand-20",
  "--color-brand-30",
  "--color-brand-40",
  "--color-brand-5",
  "--color-brand-50",
  "--color-brand-60",
  "--color-brand-70",
  "--color-brand-80",
  "--color-brand-90",
  "--color-button-danger-bg",
  "--color-button-danger-hover-bg",
  "--color-button-danger-text",
  "--color-button-ghost-bg",
  "--color-button-ghost-hover-bg",
  "--color-button-ghost-text",
  "--color-button-secondary-bg",
  "--color-button-secondary-hover-bg",
  "--color-button-secondary-text",
  "--color-chart-1",
  "--color-chart-2",
  "--color-chart-3",
  "--color-chart-4",
  "--color-chart-5",
  "--color-confirm",
  "--color-confirm-10",
  "--color-confirm-20",
  "--color-danger",
  "--color-danger-subtle",
  "--color-dialog-bg",
  "--color-divider",
  "--color-focus-ring",
  "--color-function-danger-10",
  "--color-function-danger-100",
  "--color-function-danger-20",
  "--color-function-success-10",
  "--color-function-success-100",
  "--color-function-success-20",
  "--color-function-warning-10",
  "--color-function-warning-100",
  "--color-function-warning-20",
  "--color-gray-01",
  "--color-icon",
  "--color-icon-inverse",
  "--color-icon-muted",
  "--color-icon-subtle",
  "--color-icon-text-button-ghost-bg",
  "--color-icon-text-button-ghost-content",
  "--color-icon-text-button-ghost-hover-bg",
  "--color-info",
  "--color-info-subtle",
  "--color-input-bg",
  "--color-input-bg-on-default",
  "--color-input-bg-on-subtle",
  "--color-input-border",
  "--color-input-error-bg",
  "--color-input-error-bg-on-default",
  "--color-input-error-bg-on-subtle",
  "--color-input-error-border",
  "--color-input-focus-bg",
  "--color-input-focus-bg-on-default",
  "--color-input-focus-bg-on-subtle",
  "--color-input-hover-bg",
  "--color-input-hover-bg-on-default",
  "--color-input-hover-bg-on-subtle",
  "--color-input-hover-bg-on-subtle-layer",
  "--color-input-hover-border-on-subtle",
  "--color-link",
  "--color-modal-bg-gray",
  "--color-modal-bg-white",
  "--color-multi-01",
  "--color-multi-02",
  "--color-multi-03",
  "--color-multi-04",
  "--color-multi-05",
  "--color-multi-06",
  "--color-multi-07",
  "--color-multi-08",
  "--color-multi-09",
  "--color-multi-10",
  "--color-multi-11",
  "--color-neutral-dark-05",
  "--color-neutral-dark-10",
  "--color-neutral-dark-100",
  "--color-neutral-dark-15",
  "--color-neutral-dark-20",
  "--color-neutral-dark-30",
  "--color-neutral-dark-40",
  "--color-neutral-dark-5",
  "--color-neutral-dark-50",
  "--color-neutral-dark-60",
  "--color-neutral-dark-70",
  "--color-neutral-dark-80",
  "--color-neutral-dark-90",
  "--color-neutral-light-05",
  "--color-neutral-light-10",
  "--color-neutral-light-100",
  "--color-neutral-light-15",
  "--color-neutral-light-20",
  "--color-neutral-light-30",
  "--color-neutral-light-40",
  "--color-neutral-light-5",
  "--color-neutral-light-50",
  "--color-neutral-light-60",
  "--color-neutral-light-70",
  "--color-neutral-light-80",
  "--color-neutral-light-90",
  "--color-overlay",
  "--color-primary",
  "--color-primary-level-unselected",
  "--color-primary-text",
  "--color-schedule-0-soft",
  "--color-schedule-0-solid",
  "--color-schedule-0-text",
  "--color-schedule-1-soft",
  "--color-schedule-1-solid",
  "--color-schedule-1-text",
  "--color-schedule-2-soft",
  "--color-schedule-2-solid",
  "--color-schedule-2-text",
  "--color-schedule-3-soft",
  "--color-schedule-3-solid",
  "--color-schedule-3-text",
  "--color-schedule-4-soft",
  "--color-schedule-4-solid",
  "--color-schedule-4-text",
  "--color-schedule-5-soft",
  "--color-schedule-5-solid",
  "--color-schedule-5-text",
  "--color-schedule-6-soft",
  "--color-schedule-6-solid",
  "--color-schedule-6-text",
  "--color-schedule-7-soft",
  "--color-schedule-7-solid",
  "--color-schedule-7-text",
  "--color-secondary",
  "--color-secondary-hover",
  "--color-sidebar-accent",
  "--color-sidebar-accent-text",
  "--color-sidebar-bg",
  "--color-sidebar-selected",
  "--color-sidebar-selected-text",
  "--color-success",
  "--color-success-subtle",
  "--color-surface",
  "--color-surface-muted",
  "--color-surface-raised",
  "--color-tab-hover-bg",
  "--color-tab-list-bg",
  "--color-tab-selected-bg",
  "--color-tab-selected-text",
  "--color-tab-text",
  "--color-text",
  "--color-text-brand",
  "--color-text-inverse",
  "--color-text-muted",
  "--color-text-subtle",
  "--color-titlebar-normal-bg",
  "--color-titlebar-unfocus-bg",
  "--color-tooltip-bg",
  "--color-tooltip-text",
  "--color-warning",
  "--color-warning-10",
  "--color-warning-20",
  "--color-warning-subtle",
  "--color-white",
  "--opacity-40",
  "--state-disabled-opacity",
  "--state-layer-focus",
  "--state-layer-hover",
  "--state-layer-pressed",
  "--state-layer-selected",
  "--state-window-unfocus-opacity"
]);

Object.defineProperty(__exports,"canonicalColorVariables",{enumerable:true,get:()=>canonicalColorVariables});
},
52:(__exports,__require)=>{

function selectSidebarItem(target) {
  if (!target?.matches?.('button.tui-sidebar-item[data-component="sidebar"]') || target.disabled) return false;
  const scope = target.closest('.tui-sidebar-groups') ?? target.closest('.tui-sidebar');
  for (const item of scope?.querySelectorAll('.tui-sidebar-item') ?? [target]) {
    const selected = item === target;
    if (item.disabled) continue;
    item.dataset.state = selected ? 'selected' : 'default';
    if (item.dataset.variant !== 'collapsed') item.dataset.variant = selected ? 'selected' : 'default';
    if (selected) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
  }
  return true;
}

Object.defineProperty(__exports,"selectSidebarItem",{enumerable:true,get:()=>selectSidebarItem});
},
53:(__exports,__require)=>{

// The trigger owns identity and state; the surrounding scope only relates content.
function toggleDisclosure(trigger) {
  if (!trigger?.matches('button.tui-disclosure__trigger[data-component="accordion"], button.tui-disclosure__trigger[data-component="collapsible"]') || trigger.disabled) return false;
  const content = trigger.closest('.tui-disclosure')?.querySelector(':scope > .tui-disclosure__content');
  if (!content || content.id !== trigger.getAttribute('aria-controls')) return false;
  const open = trigger.getAttribute('aria-expanded') !== 'true';
  trigger.setAttribute('aria-expanded', String(open));
  trigger.dataset.state = open ? 'open' : 'default';
  trigger.dataset.variant = open ? 'open' : 'default';
  content.hidden = !open;
  return true;
}

Object.defineProperty(__exports,"toggleDisclosure",{enumerable:true,get:()=>toggleDisclosure});
},
54:(__exports,__require)=>{
const componentIdentityEvidence=__require(55)["componentIdentityEvidence"];
const collectComponentIdentityViolations=__require(55)["collectComponentIdentityViolations"];


function collectHtmlComponentEvidence(root = document) {
  const nodes = [...root.querySelectorAll(".tui-component[data-component][data-logical-component]")];
  const patternRoot = root.querySelector("[data-pattern][data-structure-digest], [data-tui-pattern][data-structure-digest]");
  const rectEvidence = (node) => {
    const rect = node?.getBoundingClientRect?.();
    return rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null;
  };
  const stylesheetEvidence = [...(root.styleSheets ?? [])].map((stylesheet) => {
    try {
      return { href: stylesheet.href ?? "inline", loaded: true, ruleCount: stylesheet.cssRules.length };
    } catch {
      return { href: stylesheet.href ?? "inline", loaded: true, ruleCount: null };
    }
  });
  const patternStyle = patternRoot ? getComputedStyle(patternRoot) : null;
  const patternRegions = patternRoot ? [...patternRoot.querySelectorAll(":scope > [data-pattern-region], :scope > [data-ui-region], [data-tui-pane-role]")].map((node) => {
    const style = getComputedStyle(node);
    const readBoxStyle = (candidate) => {
      if (!candidate) return null;
      const candidateStyle = getComputedStyle(candidate);
      return {
        paddingInlineStart: candidateStyle.paddingInlineStart,
        paddingInlineEnd: candidateStyle.paddingInlineEnd,
        paddingBlockStart: candidateStyle.paddingBlockStart,
        paddingBlockEnd: candidateStyle.paddingBlockEnd
      };
    };
    const titleSegment = node.querySelector(":scope > [data-pattern-title-segment]");
    const scrollBody = node.querySelector(":scope > [data-pattern-scroll-body]");
    return {
      region: node.getAttribute("data-pattern-region") ?? node.getAttribute("data-ui-region") ?? node.getAttribute("data-tui-pane-role"),
      display: style.display,
      overflowX: style.overflowX,
      overflowY: style.overflowY,
      bounds: rectEvidence(node),
      padding: readBoxStyle(node),
      title: titleSegment ? { bounds: rectEvidence(titleSegment), padding: readBoxStyle(titleSegment) } : null,
      scrollBody: scrollBody ? { bounds: rectEvidence(scrollBody), padding: readBoxStyle(scrollBody), overflowY: getComputedStyle(scrollBody).overflowY } : null,
      slots: [...node.querySelectorAll(".tui-pattern-runtime__slot[data-pattern-slot]")].map((slot) => ({ id: slot.getAttribute("data-pattern-slot"), bounds: rectEvidence(slot), padding: readBoxStyle(slot) }))
    };
  }) : [];
  const interactiveSelector = "button, input, select, textarea, a[href], [role='button'], [role='checkbox'], [role='radio'], [role='switch'], [role='tab'], [role='menuitem'], [contenteditable='true']";
  const unclassifiedInteractive = [...root.querySelectorAll(interactiveSelector)]
    .filter((node) => !node.closest(".tui-component[data-component][data-logical-component], [data-custom-ui], [data-contract-ui]"))
    .map((node, index) => ({
      index,
      tag: node.tagName.toLowerCase(),
      role: node.getAttribute("role"),
      label: node.getAttribute("aria-label") ?? node.getAttribute("title") ?? node.textContent?.trim().slice(0, 80) ?? ""
    }));
  return {
    schemaVersion: 1,
    colorReferences: (root.querySelector?.("#app") ?? root).__tuiColorReferences?.getEvidence?.() ?? null,
    url: root.location?.href ?? null,
    pattern: patternRoot?.dataset.pattern ?? patternRoot?.dataset.tuiPattern ?? null,
    structureDigest: patternRoot?.dataset.structureDigest ?? null,
    stylesheets: stylesheetEvidence,
    patternLayout: patternRoot ? {
      display: patternStyle.display,
      gridTemplateColumns: patternStyle.gridTemplateColumns,
      gridTemplateRows: patternStyle.gridTemplateRows,
      bounds: rectEvidence(patternRoot),
      regions: patternRegions
    } : null,
    customRegions: [...root.querySelectorAll("[data-custom-ui]")].map((node) => node.getAttribute("data-custom-ui")).filter(Boolean),
    contractRegions: [...root.querySelectorAll("[data-contract-ui]")].map((node) => node.getAttribute("data-contract-ui")).filter(Boolean),
    unclassifiedInteractive,
    identityViolations: collectComponentIdentityViolations(root),
    components: nodes.map((node, index) => ({
      index,
      tagName: node.tagName.toLowerCase(),
      bounds: rectEvidence(node),
      identity: componentIdentityEvidence(node),
      rendererKey: node.dataset.rendererKey ?? node.dataset.component,
      componentId: node.dataset.component,
      framework: node.dataset.framework ?? null,
      logicalName: node.dataset.logicalComponent,
      variant: node.dataset.variant,
      state: node.dataset.state,
      region: node.closest("[data-ui-region], [data-pattern-region]")?.getAttribute("data-ui-region") ?? node.closest("[data-pattern-region]")?.getAttribute("data-pattern-region") ?? null,
      slots: [...new Set([...node.querySelectorAll("[data-slot]")].map((slotNode) => slotNode.getAttribute("data-slot")))],
      hiddenByDisclosure: Boolean(node.closest(".tui-disclosure__content[hidden]")),
      visible: Boolean(node.getClientRects().length && getComputedStyle(node).visibility !== "hidden")
    }))
  };
}

function visualNodeState(node, view) {
  const style = view.getComputedStyle(node);
  const rect = node.getBoundingClientRect();
  const visible = Boolean(node.getClientRects().length && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0);
  const labelNode = node.querySelector("[data-slot='label'], .tui-button__label");
  const label = (labelNode?.textContent ?? node.textContent ?? "").trim();
  const labelVisible = Boolean(visible && label && (!labelNode || (labelNode.getClientRects().length && view.getComputedStyle(labelNode).display !== "none")) && !node.classList.contains("tui-button--icon"));
  const iconNode = node.querySelector("[data-slot='leading'] svg, [data-slot='leading'] img, svg, img");
  const iconRect = iconNode?.getBoundingClientRect?.() ?? null;
  const mode = node.classList.contains("tui-button--icon") || !labelVisible ? "icon" : "icon-text";
  return {
    htmlSelector: node.dataset.action ? `[data-action='${node.dataset.action}']` : null,
    label: labelVisible ? label : "",
    labelVisible,
    mode,
    visible,
    buttonWidth: Number(rect.width.toFixed(3)),
    buttonHeight: Number(rect.height.toFixed(3)),
    iconSize: iconRect ? { width: Number(iconRect.width.toFixed(3)), height: Number(iconRect.height.toFixed(3)) } : null,
    color: style.color,
    backgroundColor: style.backgroundColor,
    border: style.border,
    borderRadius: style.borderRadius,
    padding: style.padding,
    gap: style.gap,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
  };
}

function collectHtmlVisualSnapshot(root = document, options = {}) {
  const view = root.defaultView ?? window;
  const actionsByRegion = {};
  for (const button of root.querySelectorAll("button[data-action]")) {
    // The overflow menu mirrors the visible business actions. It is not part
    // of the titlebar's rendered child order and must not overwrite the
    // computed state captured from the direct action buttons.
    if (button.matches("[data-overflow-menu-item='true']")) continue;
    const actionId = button.dataset.action;
    if (!actionId) continue;
    const uiRegion = button.closest("[data-ui-region]")?.getAttribute("data-ui-region") ?? "document";
    const region = uiRegion === "main-detail" && button.closest(".tui-titlebar__pane-actions")
      ? "detailTitlebarActions"
      : uiRegion;
    actionsByRegion[region] ??= { order: [], actions: {} };
    if (!actionsByRegion[region].order.includes(actionId)) actionsByRegion[region].order.push(actionId);
    actionsByRegion[region].actions[actionId] = visualNodeState(button, view);
  }
  return {
    schemaVersion: 2,
    source: "html-live-computed-style",
    capturedAt: new Date().toISOString(),
    url: view.location?.href ?? null,
    stateScope: options.stateScope ?? "default-visible",
    htmlSourceFingerprint: options.htmlSourceFingerprint ?? null,
    viewport: {
      width: Number(options.width ?? view.innerWidth),
      height: Number(options.height ?? view.innerHeight),
      devicePixelRatio: Number(view.devicePixelRatio ?? 1),
      zoom: Number(view.visualViewport?.scale ?? 1),
    },
    regions: actionsByRegion,
  };
}

Object.defineProperty(__exports,"collectHtmlComponentEvidence",{enumerable:true,get:()=>collectHtmlComponentEvidence});
Object.defineProperty(__exports,"visualNodeState",{enumerable:true,get:()=>visualNodeState});
Object.defineProperty(__exports,"collectHtmlVisualSnapshot",{enumerable:true,get:()=>collectHtmlVisualSnapshot});
},
55:(__exports,__require)=>{
const componentIdentityContracts=__require(56)["componentIdentityContracts"];


function componentIdentityEvidence(node) {
  const id = node.dataset.component;
  const contract = componentIdentityContracts[id];
  if (!contract) return null;
  const errors = [];
  if (node.tagName.toLowerCase() !== contract.tagName || !node.matches(contract.selector)) {
    errors.push(`Identity must be ${contract.tagName}${contract.selector}, found ${node.tagName.toLowerCase()}.${node.className}`);
  }
  if (contract.kind === 'item') {
    if (!node.matches('.tui-component[data-component="sidebar"][data-renderer-key="sidebar"][data-logical-component="Sidebar Item/Default"][data-framework="html"]')) errors.push('Missing Sidebar Item identity attributes');
    if (!node.querySelector('[data-slot="label"]')) errors.push('Missing label slot');
    if (!['default', 'hover', 'pressed', 'focus', 'selected', 'disabled'].includes(node.dataset.state)) errors.push('Invalid Sidebar Item state');
    if (node.disabled !== (node.dataset.state === 'disabled')) errors.push('Disabled attribute must agree with state');
    const selected = node.getAttribute('aria-current') === 'page';
    if (!['default', 'selected', 'collapsed'].includes(node.dataset.variant) || (node.dataset.variant === 'selected' && !selected) || (selected && !['selected', 'collapsed'].includes(node.dataset.variant))) errors.push('Selected variant must agree with aria-current');
    if (node.dataset.state !== 'disabled' && (node.dataset.state === 'selected') !== selected) errors.push('Selected state must agree with aria-current');
    return { contract, valid: errors.length === 0, errors, actualTagName: node.tagName.toLowerCase(), actualClassName: String(node.className) };
  }
  const scope = node.closest(contract.scopeSelector);
  const content = scope?.querySelector(contract.contentSelector);
  if (!scope) errors.push('Missing disclosure scope');
  if (scope && ['data-component', 'data-renderer-key', 'data-logical-component'].some(name => scope.hasAttribute(name))) errors.push('Wrapper must not own component identity');
  if (scope && scope.querySelectorAll(':scope > ' + contract.selector).length !== 1) errors.push('Disclosure scope must have exactly one direct trigger');
  if (!content || !content.id || node.getAttribute('aria-controls') !== content.id) errors.push('aria-controls must reference this disclosure scope content');
  const expanded = node.getAttribute(contract.stateAttribute);
  if (!['true', 'false'].includes(expanded)) errors.push('aria-expanded must be true or false');
  const expectedState = expanded === 'true' ? 'open' : 'default';
  if (node.dataset.variant !== expectedState) errors.push('Component variant must agree with aria-expanded');
  const allowedStates = node.disabled ? ['disabled'] : expanded === 'true' ? ['open'] : ['default', 'hover', 'pressed', 'focus'];
  if (!allowedStates.includes(node.dataset.state)) errors.push('Component state must agree with disabled/aria-expanded');
  if (content && content.hidden !== (expanded !== 'true')) errors.push('Content visibility must agree with aria-expanded');
  return {
    contract, valid: errors.length === 0, errors,
    actualTagName: node.tagName.toLowerCase(),
    actualClassName: String(node.className),
    controls: node.getAttribute('aria-controls'),
    expanded: expanded === 'true',
    relatedContentId: content?.id ?? null,
    relatedSlots: content ? ['content'] : []
  };
}

// Also used by the offline page validator against captured browser evidence.
function validateComponentIdentityEvidence(components, identityViolations = []) {
  if (!Array.isArray(components)) return ['Runtime evidence must contain components'];
  const failures = [...identityViolations];
  for (const item of components) {
    const contract = componentIdentityContracts[item.componentId ?? item.rendererKey];
    if (!contract) continue;
    if (!item.identity || item.identity.valid !== true || item.tagName !== contract.tagName || item.identity.contract?.selector !== contract.selector) {
      failures.push(`${item.logicalName}: identity must be ${contract.tagName}${contract.selector}; actual ${item.tagName ?? 'missing tag evidence'}; ${(item.identity?.errors ?? ['missing identity evidence; recapture with current runtime']).join('; ')}`);
    }
    if (item.visible !== false && (!item.bounds || item.bounds.width <= 0 || item.bounds.height <= 0)) failures.push(`${item.logicalName}: missing visible identity-node bounds`);
  }
  return failures;
}

// Scan expected node shapes independently, so absent identity cannot escape collection.
function collectComponentIdentityViolations(root) {
  const failures = [];
  for (const [id, contract] of Object.entries(componentIdentityContracts)) {
    for (const node of root.querySelectorAll(contract.selector)) {
      if (contract.kind !== 'item' && node.closest(contract.scopeSelector)?.getAttribute('data-disclosure-component') !== id) continue;
      if (!node.matches(`.tui-component[data-component="${id}"][data-renderer-key="${id}"][data-logical-component][data-framework="html"]`)) failures.push(`${id}: missing or incorrect identity on ${contract.tagName}${contract.selector}`);
    }
    if (contract.kind === 'item') for (const node of root.querySelectorAll(contract.scopeSelector + ', .tui-sidebar-groups')) {
      if (['data-component', 'data-renderer-key', 'data-logical-component'].some(name => node.hasAttribute(name))) failures.push(`${id}: list/group wrapper must not own component identity`);
    }
  }
  return failures;
}

Object.defineProperty(__exports,"componentIdentityEvidence",{enumerable:true,get:()=>componentIdentityEvidence});
Object.defineProperty(__exports,"validateComponentIdentityEvidence",{enumerable:true,get:()=>validateComponentIdentityEvidence});
Object.defineProperty(__exports,"collectComponentIdentityViolations",{enumerable:true,get:()=>collectComponentIdentityViolations});
},
56:(__exports,__require)=>{

// Generated from component-contracts/src/components/*.json. Do not edit.
const componentIdentityContracts = Object.freeze({
  "accordion": {
    "selector": ".tui-disclosure__trigger",
    "tagName": "button",
    "scopeSelector": ".tui-disclosure",
    "contentSelector": ":scope > .tui-disclosure__content",
    "stateAttribute": "aria-expanded",
    "wrapperOwnsIdentity": false
  },
  "collapsible": {
    "selector": ".tui-disclosure__trigger",
    "tagName": "button",
    "scopeSelector": ".tui-disclosure",
    "contentSelector": ":scope > .tui-disclosure__content",
    "stateAttribute": "aria-expanded",
    "wrapperOwnsIdentity": false
  },
  "sidebar": {
    "kind": "item",
    "selector": ".tui-sidebar-item",
    "tagName": "button",
    "scopeSelector": ".tui-sidebar",
    "wrapperOwnsIdentity": false
  }
});

Object.defineProperty(__exports,"componentIdentityContracts",{enumerable:true,get:()=>componentIdentityContracts});
},
57:(__exports,__require)=>{
const renderInputTagChip=__require(31)["renderInputTagChip"];


function bindInputTagEntry(root = document) {
  if (!root?.addEventListener) return () => {};
  const ownerDocument = root.ownerDocument ?? (root.nodeType === 9 ? root : globalThis.document);
  const getEntry = (target) => target?.closest?.("[data-input-tag-entry]");
  const getInput = (entry) => entry?.querySelector(".tui-input-tag-entry__input");
  const getOptions = (entry) => [...(entry?.querySelectorAll('.tui-input-tag-entry__menu [role="option"]') ?? [])].filter((option) => !option.hidden);
  const getSelectedTags = (entry) => [...(entry?.querySelectorAll("[data-tag-value]") ?? [])].map((tag) => tag.dataset.tagValue ?? "");
  const emitTags = (entry) => entry.dispatchEvent(new CustomEvent("inputtagchange", { bubbles: true, detail: { tags: getSelectedTags(entry) } }));

  const clearActive = (entry) => {
    entry.__tuiInputTagActiveIndex = -1;
    entry.querySelectorAll('.tui-input-tag-entry__menu [role="option"]').forEach((option) => option.setAttribute("aria-selected", "false"));
    getInput(entry)?.removeAttribute("aria-activedescendant");
  };
  const refreshOptions = (entry) => {
    const input = getInput(entry);
    const query = String(input?.value ?? "").trim().toLocaleLowerCase();
    const selected = new Set(getSelectedTags(entry).map((tag) => tag.toLocaleLowerCase()));
    let visibleCount = 0;
    entry.querySelectorAll('.tui-input-tag-entry__menu [role="option"]').forEach((option) => {
      const value = option.dataset.optionValue ?? option.textContent.trim();
      const searchText = (option.dataset.searchText || value).toLocaleLowerCase();
      const visible = !selected.has(value.toLocaleLowerCase()) && (!query || searchText.includes(query));
      option.hidden = !visible;
      const row = option.closest("[data-contact-row]");
      if (row) row.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    const empty = entry.querySelector("[data-empty-state]");
    if (empty) empty.hidden = visibleCount > 0;
    const sectionTitle = entry.querySelector("[data-contact-section-title]");
    if (sectionTitle) sectionTitle.hidden = Boolean(query) || visibleCount === 0;
    clearActive(entry);
    return getOptions(entry);
  };
  const setOpen = (entry, open) => {
    const input = getInput(entry);
    const menu = entry.querySelector(".tui-input-tag-entry__menu");
    if (!input || !menu) return;
    if (open) refreshOptions(entry);
    menu.hidden = !open;
    input.setAttribute("aria-expanded", String(open));
    entry.dataset.menuOpen = String(open);
    if (!open) clearActive(entry);
  };
  const setActive = (entry, index) => {
    const options = getOptions(entry);
    if (options.length === 0) return clearActive(entry);
    const normalizedIndex = (index + options.length) % options.length;
    clearActive(entry);
    entry.__tuiInputTagActiveIndex = normalizedIndex;
    options[normalizedIndex].setAttribute("aria-selected", "true");
    getInput(entry)?.setAttribute("aria-activedescendant", options[normalizedIndex].id);
  };
  const selectOption = (entry, option) => {
    const value = option.dataset.optionValue ?? option.textContent.trim();
    if (!value || getSelectedTags(entry).some((tag) => tag.toLocaleLowerCase() === value.toLocaleLowerCase())) return;
    const tags = entry.querySelector('[data-slot="tags"]');
    if (!tags) return;
    tags.insertAdjacentHTML("beforeend", renderInputTagChip(value));
    const input = getInput(entry);
    if (input) {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      entry.__tuiInputTagSuppressFocusOpen = true;
      input.focus();
      entry.__tuiInputTagSuppressFocusOpen = false;
    }
    setOpen(entry, false);
    emitTags(entry);
  };

  const onPointerDown = (event) => {
    const option = event.target.closest?.('.tui-input-tag-entry__menu [role="option"]');
    if (option && !option.hidden) {
      // Commit on pointer down so focus never leaves the input before the
      // option can be chosen; keyboard activation remains handled on Enter.
      event.preventDefault();
      const entry = getEntry(option);
      if (entry && root.contains(entry)) selectOption(entry, option);
      return;
    }
    if (event.target.closest?.("[data-remove-tag]")) event.preventDefault();
    if (event.target.closest?.("[data-remove-recent-contact]")) event.preventDefault();
    if (event.target.closest?.("[data-action=\"open-contacts\"]")) event.preventDefault();
  };
  const onClick = (event) => {
    const entry = getEntry(event.target);
    if (!entry || !root.contains(entry)) return;
    const removeContactButton = event.target.closest?.("[data-remove-recent-contact]");
    if (removeContactButton) {
      event.preventDefault();
      event.stopPropagation();
      const value = removeContactButton.dataset.contactValue ?? "";
      removeContactButton.closest("[data-contact-row]")?.remove();
      refreshOptions(entry);
      getInput(entry)?.focus();
      entry.dispatchEvent(new CustomEvent("recentcontactremove", { bubbles: true, detail: { value } }));
      return;
    }
    const option = event.target.closest?.('.tui-input-tag-entry__menu [role="option"]');
    if (option && !option.hidden) {
      event.preventDefault();
      selectOption(entry, option);
      return;
    }
    const removeButton = event.target.closest?.("[data-remove-tag]");
    if (removeButton) {
      event.preventDefault();
      removeButton.closest("[data-tag-value]")?.remove();
      refreshOptions(entry);
      getInput(entry)?.focus();
      emitTags(entry);
      return;
    }
    if (event.target.closest?.("[data-action=\"open-contacts\"]")) {
      event.preventDefault();
      getInput(entry)?.focus();
      setOpen(entry, true);
      return;
    }
    if (event.target.matches?.(".tui-input-tag-entry__input") && !event.target.disabled) {
      setOpen(entry, true);
    }
  };
  const onFocusIn = (event) => {
    const input = event.target;
    if (!input?.matches?.(".tui-input-tag-entry__input") || input.disabled) return;
    const entry = getEntry(input);
    if (!entry || !root.contains(entry) || entry.__tuiInputTagSuppressFocusOpen) return;
    setOpen(entry, true);
  };
  const onInput = (event) => {
    if (!event.target.matches?.(".tui-input-tag-entry__input")) return;
    const entry = getEntry(event.target);
    if (!entry) return;
    if (String(event.target.value ?? "").trim()) {
      setOpen(entry, true);
    } else if (entry.dataset.menuOpen === "true") {
      refreshOptions(entry);
    }
  };
  const onKeyDown = (event) => {
    const input = event.target;
    if (!input.matches?.(".tui-input-tag-entry__input")) return;
    const entry = getEntry(input);
    if (!entry) return;
    const open = entry.dataset.menuOpen === "true";
    if (event.key === "Enter") {
      event.preventDefault();
      if (!open) {
        setOpen(entry, true);
        return;
      }
      const active = getOptions(entry)[entry.__tuiInputTagActiveIndex ?? -1];
      if (active) selectOption(entry, active);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(entry, true);
        const options = getOptions(entry);
        setActive(entry, event.key === "ArrowDown" ? 0 : options.length - 1);
        return;
      }
      const options = getOptions(entry);
      const currentIndex = entry.__tuiInputTagActiveIndex ?? -1;
      setActive(entry, event.key === "ArrowDown" ? currentIndex + 1 : currentIndex < 0 ? options.length - 1 : currentIndex - 1);
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(entry, false);
    }
  };
  const onFocusOut = (event) => {
    const entry = getEntry(event.target);
    if (entry && root.contains(entry) && !entry.contains(event.relatedTarget)) setOpen(entry, false);
  };
  const onDocumentPointerDown = (event) => {
    for (const entry of root.querySelectorAll("[data-input-tag-entry]")) {
      if (!entry.contains(event.target)) setOpen(entry, false);
    }
  };

  root.addEventListener("pointerdown", onPointerDown);
  // Handle option/removal clicks before the gallery's delegated menu handler
  // can close the shared select menu and make the clicked option hidden.
  root.addEventListener("click", onClick, true);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("input", onInput);
  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("focusout", onFocusOut);
  ownerDocument?.addEventListener("pointerdown", onDocumentPointerDown);
  return () => {
    root.removeEventListener("pointerdown", onPointerDown);
    root.removeEventListener("click", onClick, true);
    root.removeEventListener("focusin", onFocusIn);
    root.removeEventListener("input", onInput);
    root.removeEventListener("keydown", onKeyDown);
    root.removeEventListener("focusout", onFocusOut);
    ownerDocument?.removeEventListener("pointerdown", onDocumentPointerDown);
  };
}

Object.defineProperty(__exports,"bindInputTagEntry",{enumerable:true,get:()=>bindInputTagEntry});
},
58:(__exports,__require)=>{

/**
 * Shared browser behavior for Titlebar main-detail action groups.
 *
 * The renderer emits every business action plus a fixed More trigger. This
 * adapter measures the available titlebar width and moves trailing actions
 * into the hidden menu instead of clipping them or silently hiding labels.
 */
function bindTitlebarOverflow(root, { onAction = () => {} } = {}) {
  if (!root?.querySelectorAll) return () => {};

  const groups = [...root.querySelectorAll('[data-action-overflow="collapse-to-more"]')];
  if (!groups.length) return () => {};

  const state = groups.map((group) => {
    const trigger = group.querySelector(':scope > [data-overflow-trigger="true"]');
    const menu = group.querySelector(':scope > .tui-titlebar__overflow-menu');
    const items = [...group.querySelectorAll(':scope > [data-overflow-item="true"]')];
    const menuItems = [...(menu?.querySelectorAll('[data-overflow-menu-item="true"]') ?? [])];
    const menuByAction = new Map(menuItems.map((item) => [item.dataset.action, item]));

    const close = () => {
      if (!menu) return;
      menu.hidden = true;
      trigger?.setAttribute("aria-expanded", "false");
    };

    const update = () => {
      if (!trigger || !menu) return;
      // Restore all actions before measuring. `hidden` is deliberately used so
      // the browser measures the same boxes that are actually painted.
      items.forEach((item) => { item.hidden = false; item.removeAttribute("data-overflow-hidden"); });
      menuItems.forEach((item) => { item.hidden = true; });
      trigger.hidden = true;
      close();

      const fits = () => group.scrollWidth <= group.clientWidth + 1;
      if (!fits()) {
        trigger.hidden = false;
        // Preserve the leading action order. The last business action is the
        // first one collapsed, keeping More visible only while overflowed.
        for (let index = items.length - 1; index >= 0 && !fits(); index -= 1) {
          const item = items[index];
          item.hidden = true;
          item.dataset.overflowHidden = "true";
          const menuItem = menuByAction.get(item.dataset.action);
          if (menuItem) menuItem.hidden = false;
        }
      }

      const hiddenCount = items.filter((item) => item.hidden).length;
      group.dataset.overflowed = hiddenCount ? "true" : "false";
      trigger.toggleAttribute("data-overflow-empty", hiddenCount === 0);
      trigger.hidden = hiddenCount === 0;
    };

    const onClick = (event) => {
      const target = event.target.closest?.("button");
      if (!target || !group.contains(target)) return;
      if (target === trigger) {
        event.preventDefault();
        event.stopPropagation();
        const visibleMenuItems = menuItems.filter((item) => !item.hidden);
        if (!visibleMenuItems.length) {
          close();
          return;
        }
        const open = menu.hidden === true;
        // Only expose actions that were actually collapsed.
        menu.hidden = !open;
        if (open) {
          // Default: align dropdown left edge with the More trigger's left edge.
          // Fallback: if right viewport space is insufficient, align right edges.
          menu.style.insetInlineStart = `${trigger.offsetLeft}px`;
          menu.style.insetInlineEnd = "auto";
          menu.dataset.align = "start";
          const win = root.ownerDocument?.defaultView;
          if (win && typeof menu.getBoundingClientRect === "function") {
            const rect = menu.getBoundingClientRect();
            if (rect.right > win.innerWidth - 8) {
              const alignedLeft = trigger.offsetLeft + trigger.offsetWidth - rect.width;
              menu.style.insetInlineStart = `${Math.max(0, alignedLeft)}px`;
              menu.style.insetInlineEnd = "auto";
              menu.dataset.align = "end";
            }
          }
        }
        trigger.setAttribute("aria-expanded", String(open));
        if (open) visibleMenuItems[0]?.focus();
        return;
      }
      if (target.matches('[data-overflow-menu-item="true"]')) {
        event.preventDefault();
        event.stopPropagation();
        close();
        onAction(target.dataset.action ?? "more", target);
      }
    };

    group.addEventListener("click", onClick);
    update();
    return { group, update, close, onClick };
  });

  const schedule = () => {
    const win = root.ownerDocument?.defaultView;
    if (win?.requestAnimationFrame) win.requestAnimationFrame(() => state.forEach((entry) => entry.update()));
    else state.forEach((entry) => entry.update());
  };
  const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
  state.forEach((entry) => {
    resizeObserver?.observe(entry.group);
    // The available action width is determined by the final titlebar segment
    // after reserving the fixed window-control area. Observe that segment as
    // well, so actions are rebalanced before they can paint over controls.
    const titlebar = entry.group.closest('.tui-titlebar');
    if (titlebar) resizeObserver?.observe(titlebar);
  });
  const win = root.ownerDocument?.defaultView;
  win?.addEventListener("resize", schedule);
  schedule();

  const onOutsideClick = (event) => {
    state.forEach((entry) => {
      if (!entry.group.contains(event.target)) entry.close();
    });
  };
  root.ownerDocument?.addEventListener("click", onOutsideClick);

  return () => {
    state.forEach((entry) => {
      entry.group.removeEventListener("click", entry.onClick);
      entry.close();
    });
    resizeObserver?.disconnect();
    win?.removeEventListener("resize", schedule);
    root.ownerDocument?.removeEventListener("click", onOutsideClick);
  };
}

Object.defineProperty(__exports,"bindTitlebarOverflow",{enumerable:true,get:()=>bindTitlebarOverflow});
},
59:(__exports,__require)=>{
const selectSidebarItem=__require(52)["selectSidebarItem"];
const toggleDisclosure=__require(53)["toggleDisclosure"];
const bindInputTagEntry=__require(57)["bindInputTagEntry"];
const bindTitlebarOverflow=__require(58)["bindTitlebarOverflow"];
const bindCustomAssetInspector=__require(60)["bindCustomAssetInspector"];






const alignDropdownPanel = (menu, trigger) => {
  if (!menu || menu.hidden) return;
  menu.style.left = "0";
  menu.style.right = "auto";
  menu.style.insetInlineStart = "0";
  menu.style.insetInlineEnd = "auto";
  menu.dataset.align = "start";
  const view = menu.ownerDocument?.defaultView ?? globalThis.window;
  if (!view || typeof menu.getBoundingClientRect !== "function") return;
  const rect = menu.getBoundingClientRect();
  if (rect.right > view.innerWidth - 8) {
    menu.style.left = "auto";
    menu.style.right = "0";
    menu.style.insetInlineStart = "auto";
    menu.style.insetInlineEnd = "0";
    menu.dataset.align = "end";
  }
};

const syncMenu = (trigger, menu, open) => {
  trigger?.setAttribute("aria-expanded", String(open));
  if (menu) {
    menu.hidden = !open;
    if (open) alignDropdownPanel(menu, trigger);
  }
};

const hsbToHex = (h, s, b) => {
  const hue = ((Number(h) % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(1, Number(s) / 360));
  const val = Math.max(0, Math.min(1, Number(b) / 360));
  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;
  let r = 0; let g = 0; let bl = 0;
  if (hue < 60) [r, g, bl] = [c, x, 0];
  else if (hue < 120) [r, g, bl] = [x, c, 0];
  else if (hue < 180) [r, g, bl] = [0, c, x];
  else if (hue < 240) [r, g, bl] = [0, x, c];
  else if (hue < 300) [r, g, bl] = [x, 0, c];
  else [r, g, bl] = [c, 0, x];
  const toHex = (n) => Math.round((n + m) * 255).toString(16).toUpperCase().padStart(2, "0");
  return `${toHex(r)}${toHex(g)}${toHex(bl)}`;
};

const parseCalendarYm = (calendar) => {
  if (calendar?.dataset?.year && calendar?.dataset?.month) {
    return { year: Number(calendar.dataset.year), month: Number(calendar.dataset.month) };
  }
  const heading = calendar?.querySelector("header strong")?.textContent ?? "";
  const match = heading.match(/(\d{4})\s*年\s*(\d{1,2})\s*月/);
  if (match) return { year: Number(match[1]), month: Number(match[2]) };
  return { year: 2026, month: 8 };
};

const renderCalendarMonthDays = (calendar, year, month) => {
  const daysGrid = calendar?.querySelector(".tui-calendar__days");
  const heading = calendar?.querySelector("header strong");
  if (!daysGrid) return;
  calendar.dataset.year = String(year);
  calendar.dataset.month = String(month);
  if (heading) heading.textContent = `${year} 年 ${String(month).padStart(2, "0")} 月`;

  const firstWeekday = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const daysInPrevMonth = new Date(year, month - 1, 0).getDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const cellRole = calendar.dataset.size === "small" ? "body-s" : "body-l";
  const now = new Date();
  const isCurrentMonth = now.getFullYear() === year && now.getMonth() + 1 === month;
  const todayDate = now.getDate();

  const doc = calendar.ownerDocument ?? document;
  const fragment = doc.createDocumentFragment();
  for (let i = 0; i < totalCells; i += 1) {
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "gridcell");
    btn.setAttribute("data-typography-role", cellRole);
    let dayNum;
    if (i < firstWeekday) {
      dayNum = daysInPrevMonth - firstWeekday + i + 1;
      btn.classList.add("is-outside");
      btn.dataset.outsideMonth = "true";
      btn.disabled = true;
    } else if (i >= firstWeekday + daysInMonth) {
      dayNum = i - firstWeekday - daysInMonth + 1;
      btn.classList.add("is-outside");
      btn.dataset.outsideMonth = "true";
      btn.disabled = true;
    } else {
      dayNum = i - firstWeekday + 1;
      btn.dataset.day = String(dayNum);
      if (isCurrentMonth && dayNum === todayDate) {
        btn.classList.add("is-today");
        btn.dataset.today = "true";
        btn.setAttribute("aria-current", "date");
      }
    }
    btn.textContent = String(dayNum);
    fragment.appendChild(btn);
  }
  daysGrid.replaceChildren(fragment);
};

const legacyTabsText = {
  projects: "项目列表",
  members: "成员列表",
  overview: "工作空间概览"
};

const legacySubTabsText = {
  activity: "项目活动",
  settings: "项目设置",
  overview: "项目概览"
};

const bindComponentInteractions = (root, options = {}) => {
  if (!root?.addEventListener) return () => {};
  const {
    onStatus = () => {},
    runtimeComponents = []
  } = typeof options === "function" ? { onStatus: options } : options;
  const ownerDocument = root.ownerDocument ?? (root.nodeType === 9 ? root : globalThis.document);
  const componentTitle = (id, fallback) => {
    const found = runtimeComponents.find((item) => item.id === id);
    return found?.logicalName?.split("/")[0] ?? fallback;
  };
  const escapeSelector = (val) => (globalThis.CSS?.escape ? globalThis.CSS.escape(String(val)) : String(val).replace(/["\\]/g, "\\$&"));

  root.dataset.interactionsBound = "true";
  const overlayTriggers = new Map();

  const closeOverlay = (layer, reason = "关闭") => {
    if (!layer) return;
    layer.hidden = true;
    const dialog = layer.querySelector(".tui-dialog");
    const componentId = dialog?.dataset.component ?? "dialog";
    if (dialog) dialog.dataset.state = "closed";
    overlayTriggers.get(layer)?.focus();
    overlayTriggers.delete(layer);
    onStatus(`${componentId === "alert-dialog" ? "Alert Dialog" : componentId === "semi-modal" ? "Semi-modal" : "Dialog"} · ${reason}`);
  };

  const closeMenus = () => {
    root.querySelectorAll(".tui-button-dropdown__menu, .tui-select__menu, .tui-generated__menu, .tui-generated__panel, .tui-advanced-menu__panel, .tui-advanced-menu__submenu, .tui-advanced-popover__panel, .tui-picker__panel, .tui-attachment__menu, .tui-titlebar__overflow-menu, .tui-block-collapsible-nav-rail__menu, .tui-sidebar-item__submenu").forEach((menu) => {
      menu.hidden = true;
      menu.classList.remove("is-open");
      const trigger = menu.previousElementSibling;
      const controls = trigger?.matches("button, input") ? [trigger] : [...(trigger?.querySelectorAll?.("button[aria-expanded], input[aria-expanded]") ?? [])];
      controls.forEach((control) => control.setAttribute("aria-expanded", "false"));
    });
    root.querySelectorAll('.tui-advanced-popover[data-state="open"], .tui-picker[data-state="open"]').forEach((el) => {
      el.dataset.state = "default";
    });
  };

  const closeAdvancedSubmenus = (component, except = null) => {
    component?.querySelectorAll(".tui-advanced-menu__submenu").forEach((submenu) => {
      if (submenu === except) return;
      submenu.hidden = true;
      submenu.classList.remove("is-open");
      submenu.previousElementSibling?.setAttribute("aria-expanded", "false");
    });
  };

  const openOverlay = (trigger) => {
    const layer = (trigger.closest("[data-production-preview]") || root).querySelector(`[data-overlay-id="${escapeSelector(trigger.dataset.overlayTrigger)}"]`);
    if (!layer) return;
    overlayTriggers.set(layer, trigger);
    layer.hidden = false;
    const dialog = layer.querySelector(".tui-dialog");
    if (dialog) dialog.dataset.state = "open";
    queueMicrotask(() => dialog?.focus());
    onStatus(`${dialog?.dataset.component === "alert-dialog" ? "Alert Dialog" : dialog?.dataset.component === "semi-modal" ? "Semi-modal" : "Dialog"} · 已打开`);
  };

  const syncTabsPanel = (component, target, isSubTab = false) => {
    if (!component) return;
    const tabKey = target.dataset.tab;
    const panelId = target.getAttribute("aria-controls");
    const panels = [...component.querySelectorAll('[role="tabpanel"]')];
    if (panels.length > 1) {
      let matched = panelId ? panels.find((p) => p.id === panelId) : null;
      if (!matched && tabKey) matched = panels.find((p) => p.dataset.tabPanel === tabKey);
      if (!matched) {
        const tabs = [...component.querySelectorAll('[role="tab"]')];
        matched = panels[tabs.indexOf(target)] ?? panels[0];
      }
      panels.forEach((p) => { p.hidden = p !== matched; });
      if (matched) {
        if (target.id) matched.setAttribute("aria-labelledby", target.id);
        if (tabKey) matched.dataset.tabPanel = tabKey;
      }
      return;
    }
    const panel = (panelId ? component.querySelector(`#${escapeSelector(panelId)}`) : null) ?? panels[0];
    if (!panel) return;
    if (tabKey) panel.dataset.tabPanel = tabKey;
    if (target.id) panel.setAttribute("aria-labelledby", target.id);
    if (target.dataset.panelContent !== undefined) {
      panel.textContent = target.dataset.panelContent;
    } else if (isSubTab && tabKey && Object.hasOwn(legacySubTabsText, tabKey)) {
      panel.textContent = legacySubTabsText[tabKey];
    } else if (!isSubTab && tabKey && Object.hasOwn(legacyTabsText, tabKey)) {
      panel.textContent = legacyTabsText[tabKey];
    } else {
      panel.textContent = target.textContent.trim();
    }
  };

  const onClick = (event) => {
    const collapseToggle = event.target.closest?.("[data-nav-collapse-toggle]");
    if (collapseToggle && root.contains(collapseToggle)) {
      const navBlock = collapseToggle.closest("[data-block=\"primary-navigation-sidebar\"]");
      if (navBlock) {
        const nextCollapsed = navBlock.dataset.collapsed !== "true";
        navBlock.dataset.collapsed = String(nextCollapsed);
        const label = nextCollapsed ? "展开左侧导航" : "收起左侧导航";
        collapseToggle.setAttribute("aria-label", label);
        collapseToggle.setAttribute("title", label);
        collapseToggle.setAttribute("aria-expanded", String(!nextCollapsed));
        const primaryBar = navBlock.querySelector(".tui-primary-navigation-items");
        if (primaryBar) primaryBar.dataset.orientation = nextCollapsed ? "vertical" : "horizontal";
        const actionBtn = navBlock.querySelector(".tui-block-primary-nav__action .tui-button");
        if (actionBtn) {
          actionBtn.dataset.variant = nextCollapsed ? "secondary-brand" : "secondary";
          actionBtn.dataset.mode = nextCollapsed ? "icon" : "icon-text";
          actionBtn.classList.toggle("tui-button--icon", nextCollapsed);
        }
        closeMenus();
        navBlock.dispatchEvent(new CustomEvent("primarynavcollapsechange", { bubbles: true, detail: { collapsed: nextCollapsed } }));
        onStatus(`左侧导航 · ${nextCollapsed ? "已收起（64px）" : "已展开"}`);
      }
      return;
    }
    const navGroupAvatarTrigger = event.target.closest?.("[data-nav-group-avatar-trigger]");
    if (navGroupAvatarTrigger && root.contains(navGroupAvatarTrigger)) {
      event.stopPropagation();
      const switcher = navGroupAvatarTrigger.closest(".tui-block-collapsible-nav-rail__switcher");
      const menu = switcher?.querySelector("[data-nav-group-menu]");
      if (menu) {
        const open = menu.hidden;
        closeMenus();
        menu.hidden = !open;
        navGroupAvatarTrigger.setAttribute("aria-expanded", String(open));
      }
      return;
    }
    const navGroupOption = event.target.closest?.("[data-nav-group-option]");
    if (navGroupOption && root.contains(navGroupOption)) {
      const rail = navGroupOption.closest("[data-nav-group-rail]");
      const index = Number(navGroupOption.dataset.navGroupOption);
      const label = navGroupOption.dataset.groupLabel ?? "";
      if (rail && Number.isFinite(index)) {
        rail.dataset.activeGroup = String(index);
        rail.querySelectorAll("[data-nav-group-option]").forEach((opt) => {
          const selected = opt === navGroupOption;
          opt.setAttribute("aria-checked", String(selected));
          opt.setAttribute("aria-selected", String(selected));
        });
        rail.querySelectorAll("[data-nav-group-items]").forEach((groupItems) => {
          groupItems.hidden = Number(groupItems.dataset.navGroupItems) !== index;
        });
        const avatarBtn = rail.querySelector("[data-nav-group-avatar-trigger]");
        const avatarNode = avatarBtn?.querySelector(".tui-avatar");
        if (avatarBtn && label) {
          avatarBtn.setAttribute("aria-label", `切换导航分组：${label}`);
          avatarBtn.setAttribute("title", label);
        }
        if (avatarNode && label) {
          const initial = Array.from(label.trim())[0]?.toUpperCase() || "G";
          avatarNode.textContent = initial;
          avatarNode.setAttribute("aria-label", label);
        }
        closeMenus();
        onStatus(`已切换分组 · ${label}`);
      }
      return;
    }
    const sidebarCollapsedTrigger = event.target.closest?.("[data-sidebar-collapsed-trigger]");
    if (sidebarCollapsedTrigger && root.contains(sidebarCollapsedTrigger)) {
      event.stopPropagation();
      const wrap = sidebarCollapsedTrigger.closest("[data-sidebar-collapsed-item]");
      const submenu = wrap?.querySelector(".tui-sidebar-item__submenu");
      if (submenu) {
        const open = submenu.hidden;
        closeMenus();
        submenu.hidden = !open;
        sidebarCollapsedTrigger.setAttribute("aria-expanded", String(open));
      }
      return;
    }
    const sidebarSubmenuItem = event.target.closest?.("[data-sidebar-submenu-item]");
    if (sidebarSubmenuItem && root.contains(sidebarSubmenuItem)) {
      const submenu = sidebarSubmenuItem.closest(".tui-sidebar-item__submenu");
      submenu?.querySelectorAll("[data-sidebar-submenu-item]").forEach((opt) => {
        opt.setAttribute("aria-selected", String(opt === sidebarSubmenuItem));
      });
      closeMenus();
      onStatus(`导航 · ${sidebarSubmenuItem.textContent.trim()}`);
      return;
    }
    // Dropdown triggers read the current open state before closing sibling menus.
    const isAdvancedMenuInteraction = event.target.closest?.(".tui-advanced-menu__trigger, .tui-advanced-menu__item, .tui-split-button__trigger, .tui-button-dropdown__trigger");
    const isInputTagEntryInteraction = event.target.closest?.("[data-input-tag-entry]");
    if (isInputTagEntryInteraction && !event.target.closest?.(".tui-select")) return;
    if (root.contains(event.target) && !event.target.closest(".tui-attachment__actions") && !isAdvancedMenuInteraction) closeMenus();

    const tableRow = event.target.closest?.(".tui-table tbody tr");
    if (tableRow && root.contains(tableRow) && !event.target.closest("button, a, input, select, textarea")) {
      const table = tableRow.closest(".tui-table");
      if (table?.dataset.state !== "disabled" && tableRow.getAttribute("aria-disabled") !== "true") {
        const nextSelected = !(tableRow.classList.contains("is-selected") || tableRow.getAttribute("aria-selected") === "true");
        tableRow.classList.toggle("is-selected", nextSelected);
        tableRow.setAttribute("aria-selected", String(nextSelected));
        onStatus(`Table · ${nextSelected ? "已选中行" : "取消选中行"}`);
      }
      return;
    }

    const target = event.target.closest("button, input, textarea, select, a, [role=button], .tui-combobox__trigger");
    if (!target || !root.contains(target) || target.disabled) return;
    const owner = target.closest("[data-component-card]");
    const id = owner?.dataset.componentCard;

    if (target.matches("[data-overlay-trigger]")) {
      openOverlay(target);
      return;
    }
    if (target.matches("[data-overlay-close], [data-overlay-action]")) {
      const action = target.dataset.overlayAction;
      closeOverlay(target.closest(".tui-overlay-layer"), action === "confirm" ? target.textContent.trim() : action === "cancel" ? "取消" : "关闭");
      return;
    }
    if (target.matches(".tui-split-button__trigger, .tui-button-dropdown__trigger")) {
      event.stopPropagation();
      const menu = target.closest(".tui-button-dropdown, .tui-split-button")?.querySelector(":scope > .tui-button-dropdown__menu");
      if (menu) {
        const open = menu.hidden;
        closeMenus();
        syncMenu(target, menu, open);
        onStatus(`${componentTitle(id, "Button")} · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches(".tui-button-dropdown__item") && !target.closest(".tui-attachment__menu")) {
      const rootButton = target.closest(".tui-button-dropdown")?.querySelector("[data-slot=label]");
      if (rootButton) rootButton.textContent = target.textContent;
      closeMenus();
      onStatus(`已选择 ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-attachment__menu-trigger")) {
      const component = target.closest(".tui-attachment");
      const menu = component?.querySelector(":scope > .tui-attachment__actions > .tui-attachment__menu");
      if (menu) {
        const open = menu.hidden;
        closeMenus();
        menu.hidden = !open;
        menu.classList.toggle("is-open", open);
        target.setAttribute("aria-expanded", String(open));
        if (open) {
          alignDropdownPanel(menu, target);
          menu.querySelector('[role="menuitem"]')?.focus();
        }
        onStatus(`Attachment · ${open ? "打开操作菜单" : "收起操作菜单"}`);
      }
      return;
    }
    if (target.matches('.tui-attachment__menu [role="menuitem"]')) {
      const action = target.dataset.action;
      const actionLabels = { open: "已打开", "save-as": "已另存为", copy: "已复制", preview: "已预览", download: "已下载" };
      closeMenus();
      onStatus(`Attachment · ${actionLabels[action] ?? target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-titlebar__action, .tui-titlebar__pane-action, .tui-titlebar__pane-leading-action")) {
      if (target.dataset.action === "maximize") {
        const frame = target.closest("[data-window-frame], .tui-semi-modal__panel, .tui-dialog__panel, [role=\"dialog\"]");
        if (frame) {
          const next = frame.dataset.windowMaximized !== "true";
          frame.dataset.windowMaximized = String(next);
          target.setAttribute("aria-pressed", String(next));
          target.setAttribute("aria-label", next ? "还原" : "最大化");
          target.setAttribute("title", next ? "还原" : "最大化");
          onStatus(`Titlebar · ${next ? "已全屏最大化（无圆角）" : "已还原窗口"}`);
          return;
        }
      }
      const scope = target.matches(".tui-titlebar__pane-leading-action") ? "Main Content · " : target.matches(".tui-titlebar__pane-action") ? "Main Detail · " : "";
      onStatus(`Titlebar · ${scope}${target.dataset.action ?? "action"}`);
      return;
    }
    if (target.matches(".tui-primary-navigation-item")) {
      const container = target.closest(".tui-primary-navigation-items");
      const allItems = container ? [...container.querySelectorAll(".tui-primary-navigation-item")] : [target];
      const isSingleAction = container?.dataset.count === "1" || container?.dataset.actionMode === "open-window" || allItems.length === 1;
      if (isSingleAction) {
        if (!target.disabled) {
          target.dataset.state = "default";
          target.dataset.variant = "default";
          target.setAttribute("aria-pressed", "false");
          target.dispatchEvent(new CustomEvent("tui:primary-nav-open-window", {
            bubbles: true,
            detail: { label: target.getAttribute("aria-label") ?? "" }
          }));
          onStatus(`Primary Navigation Item · 打开新窗口（${target.getAttribute("aria-label") ?? ""}）`);
        }
        return;
      }
      allItems.forEach((item) => {
        if (!item.disabled) {
          const selected = item === target;
          item.dataset.state = selected ? "selected" : "default";
          item.dataset.variant = selected ? "selected" : "default";
          item.setAttribute("aria-pressed", String(selected));
        }
      });
      onStatus(`Primary Navigation Item · ${target.getAttribute("aria-label") ?? "已选择"}`);
      return;
    }
    if (target.matches('.tui-search [data-slot="clear"]')) {
      const search = target.closest(".tui-search");
      const input = search?.querySelector("input");
      if (input) {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus();
      }
      target.hidden = true;
      onStatus("Search · 已清空");
      return;
    }
    if (target.matches('.tui-search [data-slot="advanced-search"]')) {
      onStatus("Search · 高级");
      return;
    }
    if (target.matches(".tui-snackbar .tui-snackbar__close")) {
      target.closest(".tui-snackbar")?.remove();
      onStatus("Snackbar · 已关闭");
      return;
    }
    if (target.matches(".tui-alert .tui-icon-button, .tui-toast .tui-icon-button")) {
      target.closest(".tui-alert, .tui-toast")?.remove();
      onStatus(`${id === "toast" ? "Toast" : "Alert"} · 已关闭`);
      return;
    }
    if (target.matches(".tui-chip__close")) {
      const chip = target.closest(".tui-chip");
      if (chip && chip.getAttribute("aria-disabled") !== "true" && chip.dataset.state !== "disabled") {
        const label = chip.querySelector(".tui-chip__label")?.textContent.trim() ?? "标签";
        chip.remove();
        onStatus(`Chips · 已移除 ${label}`);
      }
      return;
    }
    if (target.matches('.tui-chip[role="button"], .tui-chip[aria-pressed]')) {
      if (target.getAttribute("aria-disabled") !== "true" && target.dataset.state !== "disabled") {
        const selected = target.getAttribute("aria-pressed") !== "true" && target.dataset.state !== "selected";
        target.setAttribute("aria-pressed", String(selected));
        target.dataset.state = selected ? "selected" : "default";
        onStatus(`Chips · ${selected ? "选中" : "取消选中"}`);
      }
      return;
    }
    if (target.matches(".tui-combobox__input, .tui-combobox__trigger")) {
      const component = target.closest(".tui-combobox");
      const menu = component?.querySelector(":scope > .tui-select__menu");
      const input = component?.querySelector(".tui-combobox__input");
      if (menu && input) {
        const open = menu.hidden;
        closeMenus();
        menu.hidden = false;
        input.dataset.filterActive = "false";
        menu.querySelectorAll('[role="option"]').forEach((option) => { option.hidden = false; });
        input.setAttribute("aria-expanded", "true");
        if (target.matches(".tui-combobox__trigger")) input.focus();
        onStatus(`Combobox · ${open ? "打开" : "聚焦"}`);
      }
      return;
    }
    if (target.matches(".tui-select__trigger")) {
      const component = target.closest(".tui-select");
      const menu = component?.querySelector(":scope > .tui-select__menu");
      if (menu) {
        const open = menu.hidden;
        closeMenus();
        menu.hidden = !open;
        target.setAttribute("aria-expanded", String(open));
        if (open) menu.querySelector('[role="option"]')?.focus();
        onStatus(`${componentTitle(id, "选择控件")} · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches('.tui-select__menu [role="option"]')) {
      const component = target.closest(".tui-select");
      const valueControl = component?.querySelector('[data-slot="value"]');
      if (valueControl instanceof HTMLInputElement) valueControl.value = target.textContent.trim();
      else valueControl?.replaceChildren(ownerDocument.createTextNode(target.textContent.trim()));
      if (valueControl instanceof HTMLInputElement) valueControl.dataset.filterActive = "false";
      component?.querySelectorAll('[role="option"]').forEach((option) => option.setAttribute("aria-selected", String(option === target)));
      closeMenus();
      onStatus(`已选择 ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-disclosure__trigger")) {
      if (!toggleDisclosure(target)) return;
      const open = target.getAttribute("aria-expanded") === "true";
      onStatus(`${componentTitle(id, "披露组件")} · ${open ? "展开" : "收起"}`);
      return;
    }
    if (target.matches('.tui-tabs__list [role="tab"]')) {
      const component = target.closest(".tui-tabs");
      const tablist = target.closest('[role="tablist"]');
      tablist?.querySelectorAll('[role="tab"]').forEach((tab) => {
        const selected = tab === target;
        tab.classList.toggle("is-selected", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      syncTabsPanel(component, target, false);
      onStatus(`Tabs · ${target.textContent.trim()}`);
      return;
    }
    if (target.matches('.tui-sub-tabs__list [role="tab"]')) {
      const component = target.closest(".tui-sub-tabs");
      const isSmall = component?.dataset.size === "small";
      const tablist = target.closest('[role="tablist"]');
      tablist?.querySelectorAll('[role="tab"]').forEach((tab) => {
        const selected = tab === target;
        tab.classList.toggle("is-selected", selected);
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        tab.setAttribute("data-typography-role", isSmall ? "body-m" : selected ? "subtitle-m" : "body-l");
      });
      syncTabsPanel(component, target, true);
      onStatus(`Sub Tabs · ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-tree-view__item")) {
      const tree = target.closest(".tui-tree-view");
      const hasChildren = target.dataset.treeToggle === "true";
      if (hasChildren) {
        const open = target.getAttribute("aria-expanded") !== "true";
        target.setAttribute("aria-expanded", String(open));
        target.querySelector(".tui-tree-view__chevron")?.classList.toggle("is-expanded", open);
        const group = target.closest(".tui-tree-view__node")?.querySelector(":scope > .tui-tree-view__group");
        if (group) group.hidden = !open;
      }
      tree?.querySelectorAll('.tui-tree-view__item[aria-selected="true"]').forEach((item) => {
        item.setAttribute("aria-selected", "false");
        item.classList.remove("is-selected");
      });
      target.setAttribute("aria-selected", "true");
      target.classList.add("is-selected");
      onStatus(`Tree View · ${target.querySelector(".tui-tree-view__label")?.textContent.trim() ?? "已选择"}`);
      return;
    }
    if (target.matches(".tui-advanced-menu__trigger")) {
      const component = target.closest(".tui-advanced-menu, .tui-advanced-menubar");
      const panel = component?.querySelector(":scope > .tui-advanced-menu__panel");
      if (panel) {
        const open = panel.hidden;
        closeMenus();
        panel.hidden = !open;
        panel.classList.toggle("is-open", open);
        target.setAttribute("aria-expanded", String(open));
        onStatus(`${componentTitle(id, "菜单")} · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches(".tui-advanced-menu__item.has-submenu")) {
      const component = target.closest(".tui-advanced-menubar");
      const submenu = target.parentElement?.querySelector(":scope > .tui-advanced-menu__submenu");
      if (component && submenu) {
        closeAdvancedSubmenus(component, submenu);
        submenu.hidden = false;
        submenu.classList.add("is-open");
        target.setAttribute("aria-expanded", "true");
        submenu.querySelector('[role="menuitem"]')?.focus();
        onStatus("Menubar · 打开子菜单");
        return;
      }
    }
    if (target.matches(".tui-search [data-scope-option]")) {
      const scope = target.closest(".tui-search__scope");
      const value = target.dataset.scopeOption ?? target.textContent.trim();
      scope?.querySelector('[data-slot="value"]')?.replaceChildren(ownerDocument.createTextNode(value));
      scope?.querySelectorAll("[data-scope-option]").forEach((option) => option.setAttribute("aria-selected", String(option === target)));
      scope?.classList.add("is-selected");
      closeMenus();
      onStatus(`Search · 范围：${value}`);
      return;
    }
    if (target.matches(".tui-advanced-menu__item")) {
      const component = target.closest(".tui-advanced-menu, .tui-advanced-menubar");
      component?.querySelector('[data-slot="value"]')?.replaceChildren(ownerDocument.createTextNode(target.textContent.trim()));
      closeMenus();
      onStatus(`已选择 ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-advanced-popover > .tui-button")) {
      const component = target.closest(".tui-advanced-popover");
      const panel = component?.querySelector(":scope > .tui-advanced-popover__panel");
      if (panel) {
        const open = panel.hidden;
        closeMenus();
        panel.hidden = !open;
        target.setAttribute("aria-expanded", String(open));
        if (component) component.dataset.state = open ? "open" : "default";
        onStatus(`Popover · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches(".tui-picker__trigger")) {
      const component = target.closest(".tui-picker");
      const panel = component?.querySelector(":scope > .tui-picker__panel");
      if (panel) {
        const open = panel.hidden;
        closeMenus();
        panel.hidden = !open;
        target.setAttribute("aria-expanded", String(open));
        if (component) component.dataset.state = open ? "open" : "default";
        onStatus(`${componentTitle(id, "选择器")} · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches(".tui-calendar__prev, .tui-calendar__next")) {
      const calendar = target.closest(".tui-calendar");
      if (calendar) {
        const { year, month } = parseCalendarYm(calendar);
        const delta = target.matches(".tui-calendar__prev") ? -1 : 1;
        const date = new Date(year, month - 1 + delta, 1);
        renderCalendarMonthDays(calendar, date.getFullYear(), date.getMonth() + 1);
        onStatus(`Calendar · ${date.getFullYear()} 年 ${String(date.getMonth() + 1).padStart(2, "0")} 月`);
      }
      return;
    }
    if (target.matches(".tui-calendar__days button[data-day], .tui-picker__calendar button[data-day], .tui-picker__columns button[data-time-hour], .tui-picker__columns button[data-time-minute]")) {
      target.closest(".tui-calendar__days, .tui-picker__calendar, .tui-picker__columns")?.querySelectorAll("button").forEach((button) => button.classList.remove("is-selected"));
      target.classList.add("is-selected");
      const picker = target.closest(".tui-picker");
      const value = picker?.querySelector('[data-slot="value"]');
      if (value) {
        if (target.dataset.day) {
          const cal = target.closest(".tui-calendar");
          const { year, month } = cal ? parseCalendarYm(cal) : { year: 2026, month: 8 };
          value.textContent = `${year}-${String(month).padStart(2, "0")}-${target.dataset.day.padStart(2, "0")}`;
        }
        if (target.dataset.timeHour) value.textContent = `${target.dataset.timeHour}:${value.textContent.split(":")[1] ?? "30"}`;
        if (target.dataset.timeMinute) value.textContent = `${value.textContent.split(":")[0] ?? "09"}:${target.dataset.timeMinute}`;
        if (picker?.dataset) picker.dataset.state = "selected";
      }
      onStatus(`${componentTitle(id, "选择器")} · 已选择`);
      return;
    }
    if (target.matches(".tui-color-picker__tab")) {
      const picker = target.closest(".tui-color-picker");
      picker?.querySelectorAll(".tui-color-picker__tab").forEach((tab) => {
        const selected = tab === target;
        tab.classList.toggle("is-selected", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      if (picker) picker.dataset.activeTab = target.dataset.colorPickerTab ?? "color-card";
      onStatus(`ColorPicker · ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-color-picker__favorite--add")) {
      const picker = target.closest(".tui-color-picker");
      const grid = picker?.querySelector(".tui-color-picker__favorites-grid");
      if (picker && grid) {
        const hex = String(picker.dataset.colorValue ?? picker.querySelector("[data-color-picker-hex]")?.value ?? "FA2A2F")
          .replace(/^#/, "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 6).padEnd(6, "0");
        const existing = [...grid.querySelectorAll(".tui-color-picker__favorite:not(.tui-color-picker__favorite--add)")].find((btn) => btn.dataset.colorValue?.toUpperCase() === hex);
        if (!existing) {
          const btn = ownerDocument.createElement("button");
          btn.type = "button";
          btn.className = "tui-color-picker__favorite";
          btn.dataset.colorValue = hex;
          btn.setAttribute("aria-label", `收藏色 ${hex}`);
          btn.style.setProperty("--tui-color-picker-swatch", `#${hex}`);
          btn.style.background = `#${hex}`;
          target.insertAdjacentElement("afterend", btn);
        }
        onStatus(`ColorPicker · 已收藏 #${hex}`);
      }
      return;
    }
    if (target.matches(".tui-color-picker__favorite:not(.tui-color-picker__favorite--add)")) {
      const picker = target.closest(".tui-color-picker");
      const hex = String(target.dataset.colorValue ?? "").replace(/^#/, "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 6);
      const normalized = hex.padEnd(6, "0");
      const input = picker?.querySelector("[data-color-picker-hex]");
      if (input) input.value = normalized;
      if (picker) {
        picker.dataset.colorValue = normalized;
        picker.style.setProperty("--tui-color-picker-color", `#${normalized}`);
      }
      onStatus(`ColorPicker · #${normalized}`);
      return;
    }
    if (target.matches(".tui-color-picker__eyedropper")) {
      onStatus("ColorPicker · 吸取颜色");
      return;
    }
    if (target.matches(".tui-dialog__form input")) {
      onStatus(`${componentTitle(id, "表单")} · 已编辑`);
      return;
    }
    if (target.matches(".tui-checkbox input, .tui-switch input, .tui-radio input, .tui-radio-group input")) {
      const choiceOwner = target.closest(".tui-checkbox, .tui-switch, .tui-radio, .tui-radio-group");
      if (choiceOwner && target.type !== "radio") choiceOwner.dataset.state = target.checked ? "selected" : "default";
      onStatus(`${componentTitle(id, "选择控件")} · ${target.checked ? "选中" : "取消"}`);
      return;
    }
    if (target.matches(".tui-generated__control")) {
      const component = target.closest(".tui-generated--menu, .tui-generated--picker");
      const panel = component?.querySelector(":scope > .tui-generated__menu, :scope > .tui-generated__panel");
      if (panel) {
        const open = panel.hidden;
        closeMenus();
        panel.hidden = !open;
        panel.classList.toggle("is-open", open);
        target.setAttribute("aria-expanded", String(open));
        onStatus(`${componentTitle(id, "组件")} · ${open ? "打开" : "收起"}`);
      }
      return;
    }
    if (target.matches(".tui-generated__disclosure")) {
      const content = target.parentElement?.querySelector(":scope > .tui-generated__disclosure-content");
      const open = target.getAttribute("aria-expanded") !== "true";
      target.setAttribute("aria-expanded", String(open));
      target.dataset.state = open ? "open" : "default";
      target.dataset.variant = open ? "open" : "default";
      if (content) content.hidden = !open;
      onStatus(`${componentTitle(id, "披露组件")} · ${open ? "展开" : "收起"}`);
      return;
    }
    if (target.matches(".tui-generated__tab")) {
      const tablist = target.closest('[role="tablist"]');
      tablist?.querySelectorAll('[role="tab"]').forEach((tab) => {
        const selected = tab === target;
        tab.classList.toggle("is-selected", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      onStatus(`Tabs · ${target.textContent.trim()}`);
      return;
    }
    if (target.matches('.tui-generated__menu [role="menuitem"]')) {
      const component = target.closest(".tui-generated--menu");
      const value = component?.querySelector('[data-slot="value"]');
      if (value) value.textContent = target.textContent.trim();
      closeMenus();
      onStatus(`已选择 ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-segmented-button__item")) {
      const component = target.closest(".tui-segmented-button");
      component?.querySelectorAll(".tui-segmented-button__item").forEach((item) => {
        const selected = item === target;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      onStatus(`Segmented Button · ${target.textContent.trim()}`);
      return;
    }
    if (target.matches(".tui-number-selector__step")) {
      const component = target.closest(".tui-number-selector");
      const input = component?.querySelector('input[type="number"]');
      if (input) {
        const step = Number(input.step || 1);
        const min = Number.isFinite(Number(input.min)) ? Number(input.min) : -Infinity;
        const max = Number.isFinite(Number(input.max)) ? Number(input.max) : Infinity;
        const next = Math.min(max, Math.max(min, Number(input.value || 0) + (target.dataset.direction === "increment" ? step : -step)));
        input.value = String(next);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      return;
    }
    if (target.matches(".tui-sidebar-item")) {
      selectSidebarItem(target);
      onStatus(`Sidebar · ${target.textContent.trim()}`);
    } else if (target.matches(".tui-list-card")) {
      target.closest(".tui-list-card-group")?.querySelectorAll(".tui-list-card").forEach((item) => {
        const selected = item === target;
        item.dataset.state = selected ? "selected" : "default";
        item.setAttribute("aria-pressed", String(selected));
      });
      onStatus(`List Card · ${target.querySelector('[data-slot="title"]')?.textContent.trim() ?? "已选择"}`);
    } else if (target.matches(".tui-pagination button")) {
      const pagination = target.closest(".tui-pagination");
      const pages = [...(pagination?.querySelectorAll("button[data-page]") ?? [])];
      const numericPages = pages.filter((button) => !["prev", "next"].includes(button.dataset.page));
      const maxPage = numericPages.length ? Math.max(...numericPages.map((b) => Number(b.dataset.page) || 1)) : 1;
      const current = Number(pagination?.querySelector('[aria-current="page"]')?.dataset.page ?? 1);
      const raw = target.dataset.page;
      const next = raw === "prev" ? Math.max(1, current - 1) : raw === "next" ? Math.min(maxPage, current + 1) : Number(raw);
      pages.forEach((button) => button.removeAttribute("aria-current"));
      pagination?.querySelector(`button[data-page="${next}"]`)?.setAttribute("aria-current", "page");
      const prevBtn = pagination?.querySelector('button[data-page="prev"]');
      const nextBtn = pagination?.querySelector('button[data-page="next"]');
      if (prevBtn) prevBtn.disabled = next <= 1;
      if (nextBtn) nextBtn.disabled = next >= maxPage;
      onStatus(`Pagination · 第 ${next} 页`);
    } else if (target.matches(".tui-breadcrumb a")) {
      event.preventDefault();
      onStatus(`Breadcrumb · ${target.textContent.trim()}`);
    } else if (target.matches(".tui-button")) {
      onStatus(`${componentTitle(id, "组件")} · 已触发`);
    }
  };

  const onContextMenu = (event) => {
    const contextMenu = event.target.closest?.('.tui-advanced-menu[data-component="context-menu"], .tui-generated[data-component="context-menu"]');
    if (!contextMenu || !root.contains(contextMenu)) return;
    const panel = contextMenu.querySelector(":scope > .tui-advanced-menu__panel, :scope > .tui-generated__menu");
    if (!panel) return;
    event.preventDefault();
    closeMenus();
    panel.hidden = false;
    panel.classList.add("is-open");
    const trigger = contextMenu.querySelector(":scope > .tui-advanced-menu__trigger, :scope > .tui-generated__control");
    trigger?.setAttribute("aria-expanded", "true");
    panel.querySelector('[role="menuitem"]')?.focus();
    onStatus("Context Menu · 右键已打开");
  };

  const onKeydown = (event) => {
    if (event.key === "Escape") {
      const layer = [...root.querySelectorAll(".tui-overlay-layer:not([hidden])")].at(-1);
      if (layer) {
        event.preventDefault();
        closeOverlay(layer, "取消");
        return;
      }
    }
    const listCard = event.target.closest?.(".tui-list-card[role=button]");
    if (listCard && root.contains(listCard) && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      listCard.click();
      return;
    }
    const target = event.target.closest?.(".tui-combobox__input, .tui-select__trigger, .tui-select__menu [role=option], .tui-tabs__list [role=tab], .tui-sub-tabs__list [role=tab], .tui-tree-view__item, .tui-color-picker__tabs [role=tab], .tui-advanced-menu__trigger, .tui-advanced-menu__item[role=menuitem], .tui-picker__trigger, .tui-attachment__menu-trigger, .tui-attachment__menu [role=menuitem]");
    if (!target || !root.contains(target)) return;
    if (target.matches(".tui-combobox__input")) {
      const component = target.closest(".tui-combobox");
      const menu = component?.querySelector(":scope > .tui-select__menu");
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenus();
        target.setAttribute("aria-expanded", "false");
        target.focus();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (menu) {
          menu.hidden = false;
          target.setAttribute("aria-expanded", "true");
          const opts = [...menu.querySelectorAll('[role="option"]:not([hidden])')];
          opts[event.key === "ArrowDown" ? 0 : Math.max(0, opts.length - 1)]?.focus();
        }
        return;
      }
      if (event.key === "Enter" && menu && !menu.hidden) {
        const option = menu.querySelector('[role="option"]:not([hidden])');
        if (option) {
          event.preventDefault();
          option.click();
        }
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenus();
      (target.closest(".tui-select, .tui-advanced-menu, .tui-advanced-menubar, .tui-picker")?.querySelector(".tui-select__trigger, .tui-advanced-menu__trigger, .tui-picker__trigger") ?? target.closest(".tui-attachment")?.querySelector(".tui-attachment__menu-trigger"))?.focus();
      return;
    }
    if (target.matches(".tui-tree-view__item") && ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(event.key)) {
      const items = [...target.closest(".tui-tree-view")?.querySelectorAll('.tui-tree-view__item[role="treeitem"]') ?? []];
      const index = Math.max(0, items.indexOf(target));
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        items[(index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
      } else if (event.key === "ArrowRight" && target.getAttribute("aria-expanded") === "false") {
        event.preventDefault();
        target.click();
      } else if (event.key === "ArrowLeft" && target.getAttribute("aria-expanded") === "true") {
        event.preventDefault();
        target.click();
      }
      return;
    }
    if (target.matches('[role="tab"]') && ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      const tabs = [...target.closest('[role="tablist"]')?.querySelectorAll('[role="tab"]') ?? []];
      const index = Math.max(0, tabs.indexOf(target));
      const next = tabs[(index + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : tabs.length - 1)) % tabs.length];
      next?.focus();
      next?.click();
      return;
    }
    if (target.matches('.tui-advanced-menu__item[role="menuitem"]')) {
      const menu = target.closest(".tui-advanced-menu__panel, .tui-advanced-menu__submenu");
      const items = [...menu?.querySelectorAll(":scope > .tui-advanced-menu__item-wrap > .tui-advanced-menu__item") ?? []];
      if (event.key === "ArrowRight" && target.classList.contains("has-submenu")) {
        event.preventDefault();
        target.click();
        return;
      }
      if (event.key === "ArrowLeft" && menu?.classList.contains("tui-advanced-menu__submenu")) {
        event.preventDefault();
        const parent = menu.previousElementSibling;
        menu.hidden = true;
        menu.classList.remove("is-open");
        parent?.setAttribute("aria-expanded", "false");
        parent?.focus();
        return;
      }
      if (["ArrowDown", "ArrowUp"].includes(event.key) && items.length) {
        event.preventDefault();
        const index = Math.max(0, items.indexOf(target));
        items[(index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
        return;
      }
    }
    if (target.matches('[role="menuitem"]') && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      const items = [...target.closest(".tui-attachment__menu")?.querySelectorAll('[role="menuitem"]') ?? []];
      if (!items.length) return;
      event.preventDefault();
      const index = Math.max(0, items.indexOf(target));
      items[(index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
      return;
    }
    if (!target.matches('[role="option"]')) return;
    const opts = [...target.closest(".tui-select__menu")?.querySelectorAll('[role="option"]') ?? []];
    if (!opts.length || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const index = Math.max(0, opts.indexOf(target));
    opts[(index + (event.key === "ArrowDown" ? 1 : opts.length - 1)) % opts.length].focus();
  };

  const onChange = (event) => {
    const control = event.target.closest?.("[data-semi-axis]");
    if (!control || !root.contains(control)) return;
    const example = control.closest('[data-overlay-example="semi-modal"]');
    const layer = example?.querySelector('[data-overlay-id="semi-modal"]');
    if (!layer) return;
    layer.dataset[control.dataset.semiAxis] = control.value;
    const dialog = layer.querySelector(".tui-dialog--semi");
    if (dialog) {
      dialog.setAttribute("aria-modal", String(layer.dataset.mode === "modal"));
      dialog.dataset.variant = `${layer.dataset.size}-${layer.dataset.surface}-${layer.dataset.mode}`;
      dialog.querySelectorAll("[data-field-control]").forEach((field) => { field.dataset.surface = layer.dataset.surface; });
    }
    onStatus(`Semi-modal · ${layer.dataset.size.toUpperCase()} · ${layer.dataset.surface} · ${layer.dataset.mode}`);
  };

  const onInput = (event) => {
    const input = event.target.closest(".tui-search input, .tui-field__control input, .tui-textarea textarea, .tui-generated--field input, .tui-generated--field textarea, .tui-slider input, .tui-color-picker__track, .tui-color-picker__hex-input, .tui-combobox__input, .tui-number-selector input");
    if (!input || !root.contains(input)) return;
    const search = input.closest(".tui-search");
    const clear = search?.querySelector("[data-slot=clear]");
    if (clear) clear.hidden = !input.value;
    if (search?.dataset) {
      const scoped = Boolean(search.querySelector("[data-slot=scope-selector]"));
      const advanced = Boolean(search.querySelector("[data-slot=advanced-search]"));
      search.dataset.state = input.value ? "typing" : "focus";
      search.dataset.variant = scoped ? (advanced ? "scoped-advanced-search" : "scoped-search") : (advanced ? "advanced-search" : "default");
    }
    if (input.matches(".tui-combobox__input")) {
      const component = input.closest(".tui-combobox");
      const menu = component?.querySelector(":scope > .tui-select__menu");
      if (menu) {
        const query = input.value.trim().toLowerCase();
        menu.querySelectorAll('[role="option"]').forEach((option) => { option.hidden = query ? !option.textContent.trim().toLowerCase().includes(query) : false; });
        input.dataset.filterActive = "true";
        menu.hidden = false;
        input.setAttribute("aria-expanded", "true");
      }
      onStatus("Combobox · 输入中");
    }
    if (input.matches(".tui-number-selector input")) onStatus(`Number Selector · ${input.value}`);
    if (input.matches(".tui-slider input")) {
      const min = Number.isFinite(Number(input.min)) ? Number(input.min) : 0;
      const max = Number.isFinite(Number(input.max)) && Number(input.max) > min ? Number(input.max) : 100;
      const val = Number(input.value || 0);
      const pct = max === min ? 0 : Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
      input.closest(".tui-slider__control")?.style.setProperty("--tui-slider-value", `${pct}%`);
      input.closest(".tui-slider")?.querySelector("output")?.replaceChildren(ownerDocument.createTextNode(input.value));
    }
    if (input.matches(".tui-color-picker__track")) {
      input.closest(".tui-color-picker__field")?.querySelector("[data-color-picker-value]")?.replaceChildren(ownerDocument.createTextNode(input.value));
      input.setAttribute("aria-valuetext", input.value);
      const picker = input.closest(".tui-color-picker");
      if (picker) {
        const h = picker.querySelector('[data-color-picker-axis="hue"]')?.value ?? 0;
        const s = picker.querySelector('[data-color-picker-axis="saturation"]')?.value ?? 360;
        const b = picker.querySelector('[data-color-picker-axis="brightness"]')?.value ?? 360;
        const hex = hsbToHex(h, s, b);
        picker.dataset.colorValue = hex;
        picker.style.setProperty("--tui-color-picker-color", `#${hex}`);
        const hexInput = picker.querySelector("[data-color-picker-hex]");
        if (hexInput) hexInput.value = hex;
        onStatus(`ColorPicker · #${hex}`);
      }
    }
    if (input.matches(".tui-color-picker__hex-input")) {
      const picker = input.closest(".tui-color-picker");
      const normalized = String(input.value ?? "").replace(/^#/, "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 6).padEnd(6, "0");
      input.value = normalized;
      if (picker) {
        picker.dataset.colorValue = normalized;
        picker.style.setProperty("--tui-color-picker-color", `#${normalized}`);
      }
    }
  };

  const onFocusin = (event) => {
    const input = event.target.closest?.(".tui-input input, .tui-search input, .tui-textarea textarea, .tui-combobox__input");
    if (!input || !root.contains(input) || input.disabled) return;
    const inputOwner = input.closest(".tui-input, .tui-search, .tui-textarea, .tui-combobox");
    if (!inputOwner || (inputOwner.matches(".tui-input") && inputOwner.dataset.state === "error")) return;
    inputOwner.dataset.state = inputOwner.matches(".tui-search") && input.value ? "typing" : "focus";
  };

  const onFocusout = (event) => {
    const input = event.target.closest?.(".tui-input input, .tui-search input, .tui-textarea textarea, .tui-combobox__input");
    if (!input || !root.contains(input)) return;
    const inputOwner = input.closest(".tui-input, .tui-search, .tui-textarea, .tui-combobox");
    if (!inputOwner || (inputOwner.matches(".tui-input") && inputOwner.dataset.state === "error") || input.disabled) return;
    inputOwner.dataset.state = input.value ? "filled" : "default";
  };

  const onMouseover = (event) => {
    const target = event.target.closest?.(".tui-advanced-menu__item");
    if (!target || !root.contains(target)) return;
    const component = target.closest(".tui-advanced-menubar");
    if (!component || target.closest(".tui-advanced-menu__submenu")) return;
    const submenu = target.classList.contains("has-submenu")
      ? target.parentElement?.querySelector(":scope > .tui-advanced-menu__submenu")
      : null;
    if (!submenu) {
      closeAdvancedSubmenus(component);
      return;
    }
    if (submenu.hidden === false) return;
    closeAdvancedSubmenus(component, submenu);
    submenu.hidden = false;
    submenu.classList.add("is-open");
    target.setAttribute("aria-expanded", "true");
    onStatus("Menubar · 打开子菜单");
  };

  const onMouseout = (event) => {
    const component = event.target.closest?.(".tui-advanced-menubar");
    if (!component || !root.contains(component) || (event.relatedTarget && component.contains(event.relatedTarget))) return;
    closeAdvancedSubmenus(component);
  };

  const onDocumentClick = (event) => {
    if (!root.contains(event.target)) closeMenus();
  };

  const directOverlayAbort = new AbortController();
  root.querySelectorAll("[data-overlay-trigger]").forEach((trigger) => trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    openOverlay(trigger);
  }, { signal: directOverlayAbort.signal }));
  root.querySelectorAll("[data-overlay-close], [data-overlay-action]").forEach((control) => control.addEventListener("click", (event) => {
    event.stopPropagation();
    const action = control.dataset.overlayAction;
    closeOverlay(control.closest(".tui-overlay-layer"), action === "confirm" ? control.textContent.trim() : action === "cancel" ? "取消" : "关闭");
  }, { signal: directOverlayAbort.signal }));

  root.addEventListener("click", onClick);
  root.addEventListener("contextmenu", onContextMenu);
  root.addEventListener("input", onInput);
  root.addEventListener("focusin", onFocusin);
  root.addEventListener("focusout", onFocusout);
  root.addEventListener("keydown", onKeydown);
  root.addEventListener("change", onChange);
  root.addEventListener("mouseover", onMouseover);
  root.addEventListener("mouseout", onMouseout);
  ownerDocument?.addEventListener?.("click", onDocumentClick);

  const removeTitlebarOverflow = bindTitlebarOverflow(root, {
    onAction: (action) => onStatus(`Titlebar · Main Detail · ${action}`)
  });
  const removeInputTagEntry = bindInputTagEntry(root);
  const removeAssetInspector = bindCustomAssetInspector(root);

  return () => {
    delete root.dataset.interactionsBound;
    root.removeEventListener("click", onClick);
    root.removeEventListener("contextmenu", onContextMenu);
    root.removeEventListener("input", onInput);
    root.removeEventListener("focusin", onFocusin);
    root.removeEventListener("focusout", onFocusout);
    root.removeEventListener("keydown", onKeydown);
    root.removeEventListener("change", onChange);
    root.removeEventListener("mouseover", onMouseover);
    root.removeEventListener("mouseout", onMouseout);
    ownerDocument?.removeEventListener?.("click", onDocumentClick);
    removeTitlebarOverflow();
    removeInputTagEntry();
    removeAssetInspector();
    directOverlayAbort.abort();
  };
};

Object.defineProperty(__exports,"bindComponentInteractions",{enumerable:true,get:()=>bindComponentInteractions});
},
60:(__exports,__require)=>{

const STYLE_ATTR = "data-tui-asset-inspector-style";
const PANEL_ATTR = "data-tui-asset-inspector-panel";
const LAYER_ATTR = "data-tui-asset-inspector-layer";
const ACTIVE_ATTR = "data-tui-asset-inspector";

const CATEGORY_LABELS = Object.freeze({
  "block-candidate": "候选沉淀",
  "variant-gap": "变体缺口",
  "business-only": "业务特例"
});

const INSPECTOR_CSS = `
[${LAYER_ATTR}] {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2147483640;
}
[${LAYER_ATTR}] .tui-xray-box {
  position: fixed;
  box-sizing: border-box;
  border: 2px dashed #ff6b00;
  background: rgba(255, 107, 0, 0.08);
  border-radius: 6px;
  pointer-events: none;
  transition: box-shadow 180ms ease;
}
[${LAYER_ATTR}] .tui-xray-box.is-pulse {
  box-shadow: 0 0 0 4px rgba(255, 107, 0, 0.35);
}
[${LAYER_ATTR}] .tui-xray-box--official {
  border: 1px dashed #16a34a;
  background: rgba(22, 163, 74, 0.04);
}
[${LAYER_ATTR}] .tui-xray-tag {
  position: absolute;
  top: -22px;
  left: -2px;
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: 4px;
  background: #ff6b00;
  color: #ffffff;
  font: 600 11px/16px -apple-system, BlinkMacSystemFont, "HarmonyOS Sans SC", "PingFang SC", sans-serif;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}
[${LAYER_ATTR}] .tui-xray-box--official .tui-xray-tag {
  background: #15803d;
  font-weight: 500;
  font-size: 10px;
  top: -19px;
}
[${PANEL_ATTR}] {
  position: fixed;
  right: 16px;
  bottom: 16px;
  width: 340px;
  max-height: 70vh;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
  color: #191919;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  z-index: 2147483645;
  font: 400 12px/1.45 -apple-system, BlinkMacSystemFont, "HarmonyOS Sans SC", "PingFang SC", sans-serif;
  overflow: hidden;
}
[${PANEL_ATTR}] .tui-xray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  background: #fff7ed;
  border-bottom: 1px solid #fed7aa;
}
[${PANEL_ATTR}] .tui-xray-title {
  font-weight: 600;
  font-size: 13px;
  color: #9a3412;
}
[${PANEL_ATTR}] .tui-xray-close {
  border: 0;
  background: transparent;
  color: #7c2d12;
  cursor: pointer;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  font-size: 16px;
  line-height: 1;
}
[${PANEL_ATTR}] .tui-xray-close:hover {
  background: rgba(255, 107, 0, 0.14);
}
[${PANEL_ATTR}] .tui-xray-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  padding: 10px 12px 8px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
[${PANEL_ATTR}] .tui-xray-stat {
  padding: 6px 8px;
  border-radius: 8px;
  background: #f5f6f7;
  text-align: center;
}
[${PANEL_ATTR}] .tui-xray-stat--custom {
  background: #fff7ed;
  border: 1px solid #fdba74;
}
[${PANEL_ATTR}] .tui-xray-stat strong {
  display: block;
  font-size: 16px;
  line-height: 1.2;
}
[${PANEL_ATTR}] .tui-xray-stat--custom strong {
  color: #ea580c;
}
[${PANEL_ATTR}] .tui-xray-stat span {
  font-size: 11px;
  color: #666;
}
[${PANEL_ATTR}] .tui-xray-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  color: #555;
  font-size: 11px;
}
[${PANEL_ATTR}] .tui-xray-controls label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
[${PANEL_ATTR}] .tui-xray-list {
  overflow: auto;
  padding: 8px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
[${PANEL_ATTR}] .tui-xray-item {
  width: 100%;
  text-align: left;
  border: 1px solid #fed7aa;
  background: #ffffff;
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
[${PANEL_ATTR}] .tui-xray-item:hover {
  background: #fff7ed;
  border-color: #fb923c;
}
[${PANEL_ATTR}] .tui-xray-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
[${PANEL_ATTR}] .tui-xray-item-name {
  font-weight: 600;
  color: #191919;
}
[${PANEL_ATTR}] .tui-xray-pill {
  flex: none;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: #ffedd5;
  color: #c2410c;
}
[${PANEL_ATTR}] .tui-xray-item-meta {
  font-size: 11px;
  color: #666;
  word-break: break-word;
}
[${PANEL_ATTR}] .tui-xray-empty {
  padding: 16px 8px;
  text-align: center;
  color: #666;
}
[${PANEL_ATTR}] .tui-xray-foot {
  padding: 6px 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  background: #fafafa;
  color: #777;
  font-size: 11px;
}
`;

function escapeText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function isVisibleElement(el, view) {
  if (!el || typeof el.getBoundingClientRect !== "function") return false;
  if (el.hidden) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  if (view && typeof view.getComputedStyle === "function") {
    const style = view.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
  }
  return true;
}

function bindCustomAssetInspector(root) {
  const doc = root?.ownerDocument;
  const view = doc?.defaultView;
  if (!doc || !doc.body || typeof doc.createElement !== "function") return () => {};
  if (doc.documentElement?.hasAttribute?.(ACTIVE_ATTR + "-bound")) return () => {};
  doc.documentElement?.setAttribute?.(ACTIVE_ATTR + "-bound", "true");

  let active = false;
  let showOfficial = false;
  let styleEl = null;
  let layerEl = null;
  let panelEl = null;
  let observer = null;
  let rafId = 0;

  const isInsideInspector = (el) => Boolean(el?.closest?.(`[${PANEL_ATTR}], [${LAYER_ATTR}]`));

  const collectAssets = () => {
    const scope = doc.body;
    const customNodes = [...scope.querySelectorAll("[data-custom-asset]")].filter((el) => !isInsideInspector(el));
    const blockNodes = [...scope.querySelectorAll("[data-block]")].filter((el) => !isInsideInspector(el));
    const componentNodes = [...scope.querySelectorAll("[data-component]")].filter((el) => !isInsideInspector(el));
    return { customNodes, blockNodes, componentNodes };
  };

  const renderOverlay = () => {
    rafId = 0;
    if (!active || !layerEl || !panelEl) return;
    const { customNodes, blockNodes, componentNodes } = collectAssets();
    layerEl.replaceChildren();

    const makeBox = (el, label, official = false) => {
      if (!isVisibleElement(el, view)) return null;
      const rect = el.getBoundingClientRect();
      const box = doc.createElement("div");
      box.className = official ? "tui-xray-box tui-xray-box--official" : "tui-xray-box";
      box.style.left = `${Math.round(rect.left)}px`;
      box.style.top = `${Math.round(rect.top)}px`;
      box.style.width = `${Math.round(rect.width)}px`;
      box.style.height = `${Math.round(rect.height)}px`;
      const tag = doc.createElement("span");
      tag.className = "tui-xray-tag";
      tag.textContent = label;
      box.appendChild(tag);
      layerEl.appendChild(box);
      return box;
    };

    if (showOfficial) {
      for (const el of blockNodes) makeBox(el, `Block: ${el.dataset.block}`, true);
      for (const el of componentNodes) {
        if (el.closest("[data-block], [data-custom-asset]")) continue;
        makeBox(el, `组件: ${el.dataset.component}`, true);
      }
    }

    const customItems = customNodes.map((el, index) => {
      const id = el.dataset.customAsset || `custom-${index + 1}`;
      const name = el.dataset.assetName || id;
      const category = el.dataset.assetCategory || "block-candidate";
      const categoryLabel = CATEGORY_LABELS[category] || category;
      const reason = el.dataset.assetReason || "";
      const visible = isVisibleElement(el, view);
      const box = visible ? makeBox(el, `✦ 特殊资产 · ${name}`) : null;
      return { el, id, name, category, categoryLabel, reason, visible, box };
    });

    const uniqueComponents = new Set(componentNodes.map((el) => el.dataset.component).filter(Boolean));
    const uniqueBlocks = new Set(blockNodes.map((el) => el.dataset.block).filter(Boolean));

    const statsEl = panelEl.querySelector("[data-xray-stats]");
    if (statsEl) {
      statsEl.innerHTML = [
        `<div class="tui-xray-stat"><strong>${uniqueComponents.size}</strong><span>标准组件</span></div>`,
        `<div class="tui-xray-stat"><strong>${uniqueBlocks.size}</strong><span>官方 Block</span></div>`,
        `<div class="tui-xray-stat tui-xray-stat--custom"><strong>${customItems.length}</strong><span>特殊资产</span></div>`
      ].join("");
    }

    const listEl = panelEl.querySelector("[data-xray-list]");
    if (listEl) {
      if (!customItems.length) {
        listEl.innerHTML = `<div class="tui-xray-empty">当前屏幕未检测到特殊设计资产，全部为官方标准资产。</div>`;
      } else {
        listEl.replaceChildren();
        for (const item of customItems) {
          const btn = doc.createElement("button");
          btn.type = "button";
          btn.className = "tui-xray-item";
          btn.innerHTML = `
            <div class="tui-xray-item-top">
              <span class="tui-xray-item-name">${escapeText(item.name)}</span>
              <span class="tui-xray-pill">${escapeText(item.categoryLabel)}</span>
            </div>
            <div class="tui-xray-item-meta">ID: ${escapeText(item.id)}${item.visible ? "" : "（当前未展开）"}</div>
            ${item.reason ? `<div class="tui-xray-item-meta">原因: ${escapeText(item.reason)}</div>` : ""}
          `;
          btn.addEventListener("click", () => {
            item.el.scrollIntoView?.({ behavior: "smooth", block: "center" });
            scheduleRender();
            if (item.box) {
              item.box.classList.add("is-pulse");
              view?.setTimeout?.(() => item.box?.classList.remove("is-pulse"), 900);
            }
          });
          listEl.appendChild(btn);
        }
      }
    }
  };

  const scheduleRender = () => {
    if (!active || rafId) return;
    if (typeof view?.requestAnimationFrame === "function") {
      rafId = view.requestAnimationFrame(renderOverlay);
    } else {
      renderOverlay();
    }
  };

  const open = () => {
    if (active) return;
    active = true;
    doc.documentElement?.setAttribute?.(ACTIVE_ATTR, "on");

    styleEl = doc.createElement("style");
    styleEl.setAttribute(STYLE_ATTR, "true");
    styleEl.textContent = INSPECTOR_CSS;
    (doc.head || doc.body).appendChild(styleEl);

    layerEl = doc.createElement("div");
    layerEl.setAttribute(LAYER_ATTR, "true");
    doc.body.appendChild(layerEl);

    panelEl = doc.createElement("aside");
    panelEl.setAttribute(PANEL_ATTR, "true");
    panelEl.setAttribute("aria-label", "设计资产透视面板");
    panelEl.innerHTML = `
      <div class="tui-xray-head">
        <span class="tui-xray-title">✦ 设计资产透视</span>
        <button type="button" class="tui-xray-close" aria-label="关闭透视" title="关闭透视 (Esc)">×</button>
      </div>
      <div class="tui-xray-stats" data-xray-stats></div>
      <div class="tui-xray-controls">
        <label><input type="checkbox" data-xray-official /> 同时标出官方组件/Block（绿框）</label>
      </div>
      <div class="tui-xray-list" data-xray-list></div>
      <div class="tui-xray-foot">快捷键 Alt+Shift+A / Ctrl+Shift+A 切换 · Esc 关闭</div>
    `;
    panelEl.querySelector(".tui-xray-close")?.addEventListener("click", close);
    panelEl.querySelector("[data-xray-official]")?.addEventListener("change", (event) => {
      showOfficial = Boolean(event.target.checked);
      renderOverlay();
    });
    doc.body.appendChild(panelEl);

    if (typeof view?.MutationObserver === "function") {
      observer = new view.MutationObserver((records) => {
        if (records.every((r) => isInsideInspector(r.target))) return;
        scheduleRender();
      });
      observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class", "style", "data-custom-asset"] });
    }
    view?.addEventListener?.("resize", scheduleRender);
    view?.addEventListener?.("scroll", scheduleRender, true);
    renderOverlay();
  };

  const close = () => {
    if (!active) return;
    active = false;
    doc.documentElement?.removeAttribute?.(ACTIVE_ATTR);
    if (rafId && typeof view?.cancelAnimationFrame === "function") view.cancelAnimationFrame(rafId);
    rafId = 0;
    observer?.disconnect?.();
    observer = null;
    view?.removeEventListener?.("resize", scheduleRender);
    view?.removeEventListener?.("scroll", scheduleRender, true);
    styleEl?.remove?.();
    layerEl?.remove?.();
    panelEl?.remove?.();
    styleEl = null;
    layerEl = null;
    panelEl = null;
  };

  const toggle = () => {
    if (active) close();
    else open();
  };

  const onKeydown = (event) => {
    if (event.code === "KeyA" && event.shiftKey && (event.altKey || event.ctrlKey) && !event.metaKey) {
      event.preventDefault();
      toggle();
      return;
    }
    if (active && event.key === "Escape") {
      close();
    }
  };

  doc.addEventListener?.("keydown", onKeydown, true);

  try {
    const search = view?.location?.search || "";
    if (/(?:^\?|&)inspect=assets(?:&|$)/.test(search)) {
      if (typeof view?.setTimeout === "function") view.setTimeout(open, 80);
      else open();
    }
  } catch {}

  return () => {
    close();
    doc.removeEventListener?.("keydown", onKeydown, true);
    doc.documentElement?.removeAttribute?.(ACTIVE_ATTR + "-bound");
  };
}

Object.defineProperty(__exports,"bindCustomAssetInspector",{enumerable:true,get:()=>bindCustomAssetInspector});
},
61:(__exports,__require)=>{

function validateValue(value,schema,location){
 if(!schema)return;
 const type=Array.isArray(value)?'array':value===null?'null':typeof value;
 if(schema.enum&&!schema.enum.includes(value))throw Error('VALUE_ENUM: '+location+' allows '+schema.enum.join(', '));
 if(schema.type&&![schema.type].flat().includes(type))throw Error('VALUE_TYPE: '+location+' requires '+schema.type);
 if(schema.nonEmpty&&type==='string'&&!value.trim())throw Error('VALUE_REQUIRED: '+location);
 if(type==='array'){
  value.forEach((item,i)=>validateValue(item,schema.items,location+'['+i+']'));
  if(schema.uniqueBy && new Set(value.map(item=>item[schema.uniqueBy])).size!==value.length)throw Error('DUPLICATE_VALUE: '+location+'.'+schema.uniqueBy);
 }
 if(type==='object'){
  for(const key of schema.required??[])if(!Object.hasOwn(value,key))throw Error('VALUE_REQUIRED: '+location+'.'+key);
  for(const [key,item] of Object.entries(value)){
   if(schema.additionalProperties===false&&!Object.hasOwn(schema.properties??{},key))throw Error('UNKNOWN_FIELD: '+location+'.'+key);
   validateValue(item,schema.properties?.[key],location+'.'+key);
  }
 }
}
function checkOverrides(value) {
 if (!value || typeof value !== 'object') return;
 for (const [key, item] of Object.entries(value)) {
  if (['className','style','extraAttrs'].includes(key)) throw Error('CONSUMER_STYLE_OVERRIDE: '+key);
  checkOverrides(item);
 }
}
function optionsFor(contract,options={}){
 if(contract.requiresContext)throw Error(`REQUIRED_CONTEXT: ${contract.id}; choose ${contract.availableContexts.join(', ')}`);
 if(!options||typeof options!=='object'||Array.isArray(options))throw Error('options must be an object');
 for(const [key,value] of Object.entries(options)){
  if(Object.hasOwn(contract.fixed,key))throw Error(`FIXED_OPTION: ${contract.id}.${key} is system-managed (${JSON.stringify(contract.fixed[key])})`);
  const rule=contract.inputs[key];if(!rule)throw Error(`UNKNOWN_PROP: ${contract.id}.${key}`);
  if(rule.enum&&!rule.enum.includes(value))throw Error(`PROP_ENUM: ${contract.id}.${key}`);
  if(rule.type&&value!==null&&!(Array.isArray(rule.type)?rule.type:[rule.type]).includes(Array.isArray(value)?'array':typeof value))throw Error(`PROP_TYPE: ${contract.id}.${key} requires ${rule.type}`);
  if(rule.items||rule.properties||rule.nonEmpty||rule.additionalProperties===false)validateValue(value,rule,contract.id+'.'+key);
 }
 checkOverrides(options);
 for(const key of contract.requiredProps||[])if(options[key]===undefined||options[key]===null||options[key]===''||(Array.isArray(options[key])&&!options[key].some(Boolean)))throw Error('REQUIRED_PROP: '+contract.id+'.'+key);
 const result={...options,...contract.fixed};
 if(contract.allowedModes&&result.mode&&!contract.allowedModes.includes(result.mode))throw Error(`PROP_ENUM: ${contract.id}.mode`);
 return result;
}
function checkSlots(contract,slots={}){if(!slots||typeof slots!=='object'||Array.isArray(slots))throw Error('slots must be an object');const inspect=value=>{if(typeof value==='string'&&/<\/?[a-z]/i.test(value))throw Error('RAW_SLOT_HTML: use registered components or a declared business module');if(value&&typeof value==='object')for(const[k,v]of Object.entries(value)){if(['style','className','extraAttrs'].includes(k))throw Error('CONSUMER_STYLE_OVERRIDE: '+k);inspect(v);}};inspect(slots);for(const key of Object.keys(slots)){if(!contract.slots.includes(key))throw Error(`UNKNOWN_SLOT: ${contract.id}.${key}`);validateValue(slots[key],contract.slotSchemas?.[key],contract.id+'.'+key);if(['accordion','collapsible'].includes(contract.id)&&typeof slots[key]!=='string')throw Error('SLOT_TYPE: '+contract.id+'.'+key+' requires text');}return slots;}

// Modules can render only the consumer scenarios declared by their host group.
function createModuleRenderer(render, contracts, {secondaryTitlebar=false}={}) {
 return (id, options={}, context=null)=>{
  if(id==='titlebar'&&secondaryTitlebar&&options?.size==='small'&&options.layout==='standalone'){
   if(options.segmentRole&&options.segmentRole!=='global'||options.className||options.style||options.extraAttrs||options.mainDetailActions||options.slots?.['main-detail-actions'])throw Error('SECONDARY_TITLEBAR_OPTIONS: use the standalone Secondary Page titlebar contract');
   return render(id,options);
  }
  if(!options||typeof options!=='object'||Array.isArray(options))throw Error('Module component options must be an object');
  const matches=contracts.filter(c=>c.id===id&&(!context||c.context===context)
   &&Object.entries(c.fixed).every(([key,value])=>!Object.hasOwn(options,key)||options[key]===value));
  if(matches.length!==1)throw Error('MODULE_COMPONENT_CONTEXT: '+id+' / '+(context??'auto')+'; choose one scenario declared by this group');
  const contract=matches[0],{slots,...props}=options;
  for(const key of Object.keys(contract.fixed))delete props[key]; // Accept old redundant values only when they match.
  const validated=optionsFor(contract,props);
  if(slots!==undefined){
   if(id!=='titlebar')throw Error('MODULE_COMPONENT_SLOTS: '+id+'; pass the documented component options');
   validated.slots=checkSlots(contract,slots);
  }
  return render(id,validated);
 };
}

Object.defineProperty(__exports,"validateValue",{enumerable:true,get:()=>validateValue});
Object.defineProperty(__exports,"checkOverrides",{enumerable:true,get:()=>checkOverrides});
Object.defineProperty(__exports,"optionsFor",{enumerable:true,get:()=>optionsFor});
Object.defineProperty(__exports,"checkSlots",{enumerable:true,get:()=>checkSlots});
Object.defineProperty(__exports,"createModuleRenderer",{enumerable:true,get:()=>createModuleRenderer});
},
62:(__exports,__require)=>{

const SLOT_CARDINALITY_RE = /^(\d+)(?:\.\.(\d+|n))?$/;

const clone = (value) => {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
};

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const dataValue = (value) => escapeHtml(value ?? "");

const tokenCssVariable = (token) => {
  const tokenMap = {
    "layout/sidebar-expanded": "--layout-sidebar-width",
    "layout/sidebar-collapsed": "--layout-sidebar-width-collapsed",
    "layout/sidebar-wide": "--layout-sidebar-width-wide",
    "layout/secondary-pane": "--layout-secondary-pane-width",
    "layout/main-pane": "--layout-main-pane-width"
  };
  return tokenMap[token] || `--${String(token).replaceAll("/", "-")}`;
};

const patternList = (registry) => {
  if (!registry) return [];
  if (Array.isArray(registry)) return registry;
  if (registry.pattern && typeof registry.pattern === "object") return [registry.pattern];
  return Array.isArray(registry.patterns) ? registry.patterns : [];
};

const assertPattern = (pattern) => {
  if (!pattern || typeof pattern !== "object") throw new TypeError("Pattern Contract must be an object");
  if (!pattern.id) throw new Error("Pattern Contract is missing id");
  if (!Array.isArray(pattern.paneOrder) || pattern.paneOrder.length === 0) {
    throw new Error(`Pattern Contract ${pattern.id} is missing paneOrder`);
  }
  if (!Array.isArray(pattern.regions)) throw new Error(`Pattern Contract ${pattern.id} is missing regions`);
  if (!Array.isArray(pattern.slots)) throw new Error(`Pattern Contract ${pattern.id} is missing slots`);
  const regionIds = new Set(pattern.regions.map((region) => region.id));
  const duplicateRegions = pattern.paneOrder.filter((id, index) => pattern.paneOrder.indexOf(id) !== index);
  if (duplicateRegions.length) throw new Error(`Pattern Contract ${pattern.id} repeats pane(s): ${[...new Set(duplicateRegions)].join(", ")}`);
  const missingRegions = pattern.paneOrder.filter((id) => !regionIds.has(id));
  if (missingRegions.length) throw new Error(`Pattern Contract ${pattern.id} has undeclared pane(s): ${missingRegions.join(", ")}`);
  const slotIds = pattern.slots.map((slot) => slot.id);
  const duplicateSlots = slotIds.filter((id, index) => slotIds.indexOf(id) !== index);
  if (duplicateSlots.length) throw new Error(`Pattern Contract ${pattern.id} repeats slot(s): ${[...new Set(duplicateSlots)].join(", ")}`);
  return pattern;
};

/** Resolve a browser-safe Pattern Contract without reimplementing layout rules. */
const resolvePatternContract = (registry, patternId) => {
  const pattern = patternList(registry).find((candidate) => candidate.id === patternId);
  if (!pattern) throw new Error(`Unknown Pattern Contract: ${patternId}`);
  return clone(assertPattern(pattern));
};

const parseCardinality = (cardinality = "0..n") => {
  const match = String(cardinality).match(SLOT_CARDINALITY_RE);
  if (!match) throw new Error(`Invalid Pattern slot cardinality: ${cardinality}`);
  return { min: Number(match[1]), max: match[2] === undefined ? Number(match[1]) : match[2] === "n" ? Infinity : Number(match[2]) };
};

const normalizeSlotValues = (value) => {
  if (value === undefined || value === null || value === false) return [];
  return Array.isArray(value) ? value : [value];
};

const renderSlotValue = (value, context) => {
  const resolved = typeof value === "function" ? value(context) : value;
  if (resolved === undefined || resolved === null || resolved === false) return "";
  if (typeof resolved === "string" || typeof resolved === "number") return String(resolved);
  throw new TypeError(`Pattern slot ${context.slotId} must return an HTML string`);
};

const renderSlot = (slot, slots, context, mode) => {
  const values = normalizeSlotValues(slots[slot.id]);
  const cardinality = parseCardinality(slot.cardinality);
  if (values.length > cardinality.max) {
    throw new Error(`Pattern slot ${slot.id} accepts at most ${cardinality.max} value(s)`);
  }
  if (mode === "runtime" && values.length < cardinality.min) {
    throw new Error(`Pattern slot ${slot.id} requires ${cardinality.min} value(s) in runtime mode`);
  }
  const rendered = values.map((value, index) => renderSlotValue(value, { ...context, slot, slotId: slot.id, index }));
  if (rendered.length > 0) return rendered.join("");
  if (mode !== "skeleton") return "";
  return `<span class="tui-pattern-runtime__slot-placeholder" data-pattern-slot-placeholder="${dataValue(slot.id)}" aria-hidden="true"></span>`;
};

const slotByOwner = (pattern, owner) => pattern.slots.filter((slot) => slot.owner === owner);

const navigationPlacement = (pattern, slotId) => {
  const mode = pattern.navigationModes?.[0];
  return mode?.shellSlots?.find((slot) => slot.id === slotId)?.placement || null;
};

const renderSlotEnvelope = (slot, content, placement = null) => {
  const placementAttribute = placement ? ` data-pattern-shell-placement="${dataValue(placement)}"` : "";
  const shellSlotAttribute = placement ? ` data-pattern-shell-slot="${dataValue(slot.id)}"` : "";
  return `<div class="tui-pattern-runtime__slot" data-pattern-slot="${dataValue(slot.id)}"${shellSlotAttribute}${placementAttribute}>${content}</div>`;
};

const renderRegion = (pattern, region, slots, mode, regionContent = {}) => {
  const ownerSlots = slotByOwner(pattern, region.id);
  const regionAttributes = [
    `data-pattern-region="${dataValue(region.id)}"`,
    `data-tui-pane-role="${dataValue(region.id)}"`,
    `data-pattern-inset-owner="${dataValue(region.insetOwner)}"`,
    `data-pattern-scroll-owner="${dataValue(region.scrollOwner)}"`,
    `data-pattern-surface="${dataValue(region.surface)}"`,
    `data-pattern-width-token="${dataValue(region.width?.token || "fill")}"`,
    `data-pattern-divider-edges="${dataValue((region.dividerEdges || []).join(" "))}"`
  ];
  const isPrimary = region.id === "primary-navigation";
  if (isPrimary) {
    const blockValues = normalizeSlotValues(slots["primary-navigation-block"]);
    if (blockValues.length > 0) {
      const blockContent = blockValues.map((value, index) => renderSlotValue(value, { regionId: region.id, slotId: "primary-navigation-block", index, mode, placement: "block" })).join("");
      return `<section class="tui-pattern-runtime__pane tui-pattern-runtime__pane--navigation tui-pattern-runtime__pane--block" ${regionAttributes.join(" ")}>${blockContent}</section>`;
    }
  }
  const slotsMarkup = ownerSlots.map((slot) => {
    if (mode === "runtime" && slot.cardinality.startsWith("0..") && !normalizeSlotValues(slots[slot.id]).length) return "";
    const placement = navigationPlacement(pattern, slot.id);
    const content = renderSlot(slot, slots, { regionId: region.id, mode, placement }, mode);
    return renderSlotEnvelope(slot, content, placement);
  });
  const navBody = slotsMarkup.filter((markup, index) => {
    const placement = navigationPlacement(pattern, ownerSlots[index].id);
    return placement !== "top" && placement !== "bottom" && ownerSlots[index].id !== "primary-navigation-footer";
  }).join("");
  const navTop = slotsMarkup.filter((markup, index) => navigationPlacement(pattern, ownerSlots[index].id) === "top").join("");
  if (isPrimary) {
    const footer = ownerSlots.filter(slot => (slot.id === "primary-navigation-footer" || navigationPlacement(pattern, slot.id) === "bottom") && (mode === "skeleton" || normalizeSlotValues(slots[slot.id]).length))
      .map(slot => renderSlotEnvelope(slot, renderSlot(slot, slots, { regionId: region.id, mode, placement: "bottom" }, mode), "bottom")).join("");
    return `<section class="tui-pattern-runtime__pane tui-pattern-runtime__pane--navigation" ${regionAttributes.join(" ")}><div class="tui-pattern-runtime__navigation-top" data-pattern-shell-slot="navigation-top">${navTop}</div><div class="tui-pattern-runtime__scroll-body" data-pattern-scroll-body>${navBody}</div>${footer}</section>`;
  }
  const titleSlots = ownerSlots.filter((slot) => slot.id.endsWith("-actions") || slot.id.endsWith("-title"));
  const bodySlots = ownerSlots.filter((slot) => !titleSlots.includes(slot));
  const titleMarkup = titleSlots.map((slot) => renderSlotEnvelope(slot, renderSlot(slot, slots, { regionId: region.id, mode, placement: "title" }, mode), "title")).join("");
  const bodyMarkup = bodySlots.map((slot) => renderSlotEnvelope(slot, renderSlot(slot, slots, { regionId: region.id, mode, placement: "body" }, mode), "body")).join("");
  const pageContent = mode === "runtime" ? (regionContent[region.id] ?? "") : "";
  return `<section class="tui-pattern-runtime__pane tui-pattern-runtime__pane--content" ${regionAttributes.join(" ")}><header class="tui-pattern-runtime__pane-title" data-pattern-title-segment="${dataValue(region.id)}">${titleMarkup}</header><div class="tui-pattern-runtime__scroll-body" data-pattern-scroll-body>${bodyMarkup}${pageContent}</div></section>`;
};

/** Pattern-owned global title assembly; page compilers only provide slot values. */
function composePatternTitleSlots(pattern, slots) {
  const segments = pattern.titleLayer?.segments ?? [];
  if (segments.length < 2 || String(slots["global-title-layer"] ?? "").includes('tui-pattern-runtime__title-segments')) return slots;
  const result = {...slots};
  const candidateIds = (region, index) => index === 0 ? ["global-title-layer"] : pattern.slots.filter(slot => slot.owner === region && /(?:-title|-actions|-toolbar|-toggle)$/.test(slot.id)).map(slot => slot.id);
  if (!segments.slice(1).some(region => candidateIds(region, 1).some(id => normalizeSlotValues(slots[id]).length))) return slots;
  const markup = segments.map((region, index) => {
    const available = candidateIds(region, index).filter(id => normalizeSlotValues(slots[id]).length);
    const title = available.find(id => id.endsWith("-title"));
    const selected = title ? [title] : available;
    const content = selected.map(id => normalizeSlotValues(slots[id]).map((v,i) => renderSlotValue(v, {regionId:region,slotId:id,index:i})).join("")).join("");
    if (index > 0) for (const id of available) result[id] = "";
    return `<div class="tui-pattern-runtime__title-segment" data-pattern-title-segment="${dataValue(region)}">${content}</div>`;
  }).join("");
  result["global-title-layer"] = `<div class="tui-pattern-runtime__title-segments">${markup}</div>`;
  return result;
}

/** Render a framework-neutral HTML Pattern shell. Slots remain page-owned. */
const renderPatternHtml = ({ contract, patternContract, pattern, slots = {}, regionContent = {}, mode = "skeleton", framework = "html", structureDigest = null } = {}) => {
  const resolved = assertPattern(contract || patternContract || pattern);
  const hasNavBlock = normalizeSlotValues(slots["primary-navigation-block"]).length > 0;
  if (mode === "runtime" && !hasNavBlock) slots = composePatternTitleSlots(resolved, slots);
  if (framework !== "html") throw new Error(`HTML Pattern Runtime cannot render framework ${framework}`);
  if (!["skeleton", "runtime"].includes(mode)) throw new Error(`Unsupported Pattern Runtime mode: ${mode}`);
  const globalTitle = resolved.slots.find((slot) => slot.id === "global-title-layer");
  const titleMarkup = globalTitle
    ? renderSlot(globalTitle, slots, { regionId: "page", mode, placement: "global" }, mode)
    : "";
  const minWidth = resolved.minimumWindow?.width || 0;
  const minHeight = resolved.minimumWindow?.height || 0;
  const rootClasses = [
    "tui-pattern-runtime",
    `tui-pattern-runtime--${dataValue(resolved.id)}`,
    ...(hasNavBlock ? ["tui-pattern-runtime--nav-block"] : [])
  ].join(" ");
  const rootAttributes = [
    `class="${rootClasses}"`,
    `data-tui-pattern="${dataValue(resolved.id)}"`,
    `data-pattern="${dataValue(resolved.id)}"`,
    `data-pattern-mode="${dataValue(mode)}"`,
    `data-pattern-framework="${dataValue(framework)}"`,
    ...(structureDigest ? [`data-structure-digest="${dataValue(structureDigest)}"`] : []),
    `data-tui-pane-order="${dataValue(resolved.paneOrder.join(" "))}"`,
    `data-pattern-minimum-window="${dataValue(`${minWidth}x${minHeight}`)}"`,
    `data-pattern-authority="${dataValue(resolved.authority || "assets/design-system/pattern-contracts.json")}"`
  ];
  const panes = resolved.paneOrder.map((regionId) => {
    const region = resolved.regions.find((candidate) => candidate.id === regionId);
    return renderRegion(resolved, region, slots, mode, regionContent);
  }).join("");
  const resizersMarkup = resolved.id === "pattern-b-three-pane"
    ? `<div class="tui-pattern-runtime__resizer tui-pattern-runtime__resizer--primary" data-pattern-resizer="primary-navigation" role="separator" aria-orientation="vertical" aria-label="调整第一栏宽度"></div><div class="tui-pattern-runtime__resizer tui-pattern-runtime__resizer--secondary" data-pattern-resizer="secondary-list" role="separator" aria-orientation="vertical" aria-label="调整第二栏宽度"></div>`
    : "";
  return `<main ${rootAttributes.join(" ")}><header class="tui-pattern-runtime__global-title" data-pattern-slot="global-title-layer" data-pattern-global-title-layer>${titleMarkup}</header><div class="tui-pattern-runtime__pane-grid" data-pattern-pane-grid>${panes}</div>${resizersMarkup}</main>`;
};

const applyDataset = (root, key, value) => {
  if (value !== undefined && value !== null) root.dataset[key] = String(value);
};

/** Stamp an existing approved preview with the same runtime contract metadata. */
const decoratePatternRoot = (root, { contract, patternContract, pattern, mode = "skeleton", framework = "html" } = {}) => {
  if (!root || !root.dataset) throw new TypeError("Pattern root must be a DOM element");
  const resolved = assertPattern(contract || patternContract || pattern);
  applyDataset(root, "tuiPattern", resolved.id);
  applyDataset(root, "patternMode", mode);
  applyDataset(root, "patternFramework", framework);
  applyDataset(root, "tuiPaneOrder", resolved.paneOrder.join(" "));
  applyDataset(root, "patternMinimumWindow", `${resolved.minimumWindow?.width || 0}x${resolved.minimumWindow?.height || 0}`);
  applyDataset(root, "patternAuthority", resolved.authority || "assets/design-system/pattern-contracts.json");
  root.setAttribute("data-pattern-runtime", "shared");
  root.querySelectorAll("[data-pattern-region]").forEach((regionNode) => {
    const region = resolved.regions.find((candidate) => candidate.id === regionNode.dataset.patternRegion);
    if (!region) return;
    applyDataset(regionNode, "patternInsetOwner", region.insetOwner);
    applyDataset(regionNode, "patternScrollOwner", region.scrollOwner);
    applyDataset(regionNode, "patternSurface", region.surface);
    applyDataset(regionNode, "patternWidthToken", region.width?.token || "fill");
    applyDataset(regionNode, "patternDividerEdges", (region.dividerEdges || []).join(" "));
  });
  return { root, contract: resolved, mode, framework };
};

const bindPatternPaneResizers = (root = globalThis.document) => {
  if (!root?.addEventListener) return () => {};
  const ownerDocument = root.ownerDocument ?? (root.nodeType === 9 ? root : globalThis.document);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, Math.round(value)));
  let activeDrag = null;

  const onPointerDown = (event) => {
    const handle = event.target?.closest?.("[data-pattern-resizer]");
    if (!handle || !root.contains(handle)) return;
    const region = handle.dataset.patternResizer;
    const runtimeRoot = handle.closest(".tui-pattern-runtime");
    const pane = runtimeRoot?.querySelector(`[data-pattern-region="${region}"]`);
    if (!runtimeRoot || !pane) return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = pane.getBoundingClientRect().width;
    activeDrag = { handle, runtimeRoot, region, startX, startWidth };
    handle.classList.add("is-dragging");
    ownerDocument?.body?.classList?.add("is-resizing-pane");
  };

  const onPointerMove = (event) => {
    if (!activeDrag) return;
    const { runtimeRoot, region, startX, startWidth } = activeDrag;
    const delta = event.clientX - startX;
    if (region === "primary-navigation") {
      runtimeRoot.style.setProperty("--layout-sidebar-width", `${clamp(startWidth + delta, 180, 420)}px`);
    } else if (region === "secondary-list") {
      runtimeRoot.style.setProperty("--layout-secondary-pane-width", `${clamp(startWidth + delta, 220, 560)}px`);
    }
  };

  const stopDrag = () => {
    if (!activeDrag) return;
    activeDrag.handle.classList.remove("is-dragging");
    ownerDocument?.body?.classList?.remove("is-resizing-pane");
    activeDrag = null;
  };

  root.addEventListener("pointerdown", onPointerDown);
  ownerDocument?.addEventListener("pointermove", onPointerMove);
  ownerDocument?.addEventListener("pointerup", stopDrag);
  ownerDocument?.addEventListener("pointercancel", stopDrag);
  return () => {
    stopDrag();
    root.removeEventListener("pointerdown", onPointerDown);
    ownerDocument?.removeEventListener("pointermove", onPointerMove);
    ownerDocument?.removeEventListener("pointerup", stopDrag);
    ownerDocument?.removeEventListener("pointercancel", stopDrag);
  };
};

const createPatternRuntime = ({ registry, patternId, contract, patternContract, mode = "skeleton", framework = "html", slots = {}, regionContent = {} } = {}) => {
  const resolved = contract || patternContract || (registry ? resolvePatternContract(registry, patternId) : null);
  if (!resolved) throw new Error("createPatternRuntime requires patternId + registry or a resolved contract");
  const runtime = {
    contract: assertPattern(resolved),
    framework,
    mode,
    slots,
    regionContent,
    render(options = {}) {
      return renderPatternHtml({ contract: runtime.contract, framework: options.framework || framework, mode: options.mode || mode, slots: options.slots || slots, regionContent: options.regionContent || regionContent, structureDigest: options.structureDigest });
    },
    mount(root, options = {}) {
      if (!root) throw new TypeError("Pattern Runtime mount root was not found");
      root.innerHTML = runtime.render(options);
      return runtime;
    },
    decorate(root, options = {}) {
      return decoratePatternRoot(root, { contract: runtime.contract, framework: options.framework || framework, mode: options.mode || mode });
    }
  };
  return runtime;
};

const secondaryPageSlot = (slotId, slots, mode) => {
  const value = slots[slotId];
  if (value !== undefined && value !== null && value !== false) return typeof value === "function" ? value({ slotId, mode }) : String(value);
  if (mode === "runtime") throw new Error(`Secondary Page slot ${slotId} requires a value in runtime mode`);
  return `<span class="tui-secondary-page-runtime__slot-placeholder" data-secondary-page-slot-placeholder="${dataValue(slotId)}" aria-hidden="true"></span>`;
};

/** Render the two approved Secondary Page compositions using registered Titlebar slots. */
const renderSecondaryPageHtml = ({ layout = "continuation", slots = {}, mode = "skeleton", framework = "html" } = {}) => {
  if (!["continuation", "new-page"].includes(layout)) throw new Error(`Unsupported Secondary Page layout: ${layout}`);
  if (!["skeleton", "runtime"].includes(mode)) throw new Error(`Unsupported Secondary Page Runtime mode: ${mode}`);
  if (framework !== "html") throw new Error(`HTML Secondary Page Runtime cannot render framework ${framework}`);
  const navigation = layout === "continuation" ? `<aside class="tui-secondary-page-runtime__navigation" data-secondary-page-region="navigation">${secondaryPageSlot("navigation", slots, mode)}</aside>` : "";
  const titlebar = `<header class="tui-secondary-page-runtime__titlebar" data-secondary-page-slot="titlebar">${secondaryPageSlot("titlebar", slots, mode)}</header>`;
  const content = `<main class="tui-secondary-page-runtime__content" data-secondary-page-slot="content">${secondaryPageSlot("content", slots, mode)}</main>`;
  const titlebarSize = layout === "continuation" ? "large" : "small";
  const rootAttributes = [
    `class="tui-secondary-page-runtime tui-secondary-page-runtime--${dataValue(layout)}"`,
    `data-secondary-page-runtime="true"`,
    `data-secondary-page-layout="${dataValue(layout)}"`,
    `data-secondary-page-mode="${dataValue(mode)}"`,
    `data-secondary-page-titlebar-size="${titlebarSize}"`
  ];
  return `<section ${rootAttributes.join(" ")}>${navigation}${titlebar}${content}</section>`;
};

const createSecondaryPageRuntime = ({ layout = "continuation", mode = "skeleton", framework = "html", slots = {} } = {}) => ({
  layout,
  mode,
  framework,
  slots,
  render(options = {}) {
    return renderSecondaryPageHtml({ layout: options.layout || layout, mode: options.mode || mode, framework: options.framework || framework, slots: options.slots || slots });
  },
  mount(root, options = {}) {
    if (!root) throw new TypeError("Secondary Page Runtime mount root was not found");
    root.innerHTML = this.render(options);
    return this;
  }
});



Object.defineProperty(__exports,"resolvePatternContract",{enumerable:true,get:()=>resolvePatternContract});
Object.defineProperty(__exports,"composePatternTitleSlots",{enumerable:true,get:()=>composePatternTitleSlots});
Object.defineProperty(__exports,"renderPatternHtml",{enumerable:true,get:()=>renderPatternHtml});
Object.defineProperty(__exports,"decoratePatternRoot",{enumerable:true,get:()=>decoratePatternRoot});
Object.defineProperty(__exports,"bindPatternPaneResizers",{enumerable:true,get:()=>bindPatternPaneResizers});
Object.defineProperty(__exports,"createPatternRuntime",{enumerable:true,get:()=>createPatternRuntime});
Object.defineProperty(__exports,"renderSecondaryPageHtml",{enumerable:true,get:()=>renderSecondaryPageHtml});
Object.defineProperty(__exports,"createSecondaryPageRuntime",{enumerable:true,get:()=>createSecondaryPageRuntime});
Object.defineProperty(__exports,"tokenCssVariable",{enumerable:true,get:()=>tokenCssVariable});
},
63:(__exports,__require)=>{
const bindMailActions=__require(64)["bindMailActions"];
const bindNavigation=__require(75)["bindNavigation"];
const createPrimaryNavigationBlockSlots=__require(81)["createPrimaryNavigationBlockSlots"];
const folderGlyphs=__require(65)["folderGlyphs"];
const setupMailIcons=__require(65)["setupMailIcons"];
const folderBadge=__require(69)["folderBadge"];
const watch=__require(66)["watch"];
const choose=__require(66)["choose"];
const reset=__require(66)["reset"];
const act=__require(66)["act"];
const state=__require(66)["state"];
const accounts=__require(66)["accounts"];






const labels = '收件箱 未读邮件 旗标邮件 草稿箱 发件箱 已发送 已删除 垃圾邮件 存档'.split(' ')
const icons = 'inbox unread-dot starred drafts outbox sent deleted spam archive'.split(' ')
const customFolderGlyphs = { 草稿箱: folderGlyphs.draft, 发件箱: folderGlyphs.outbox, 垃圾邮件: folderGlyphs.spam }
function mount(host) {
  const doc = host.ownerDocument
  function open(folder, account = state.account) {
    doc.querySelector('[data-scope-option]')?.click()
    const input = doc.querySelector('[type=search]')
    if (input) {
      input.value = ''
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }
    choose({ ...reset, account, folder, id: null })
  }
  host.addEventListener('openfolder', (e) => open(e.detail))
  const iconController = new AbortController()
  const root = host.closest('[data-pattern]') || doc.body
  setupMailIcons(root, iconController.signal)
  const stop = watch((s) => {
    const triggers = [...host.querySelectorAll('[aria-expanded]')]
    host.innerHTML = createPrimaryNavigationBlockSlots({
      mode: 'two-level',
      showPrimaryAction: false,
      primaryItems: null,
      groups: accounts.map((account, idx) => {
        const rows = s.rows.filter((m) => (m.account || accounts[0]) === account)
        return {
          label: account,
          expanded: triggers[idx] ? triggers[idx].getAttribute('aria-expanded') !== 'false' : true,
          items: labels.map((label, i) => ({
            label,
            icon: 'navigation/' + icons[i],
            count: folderBadge(rows, label),
            selected: account === s.account && label === s.folder
          }))
        }
      })
    })['secondary-navigation-content']
    host.querySelectorAll('[data-component="sidebar"]').forEach((item, i) => {
      const glyph = customFolderGlyphs[labels[i % labels.length]]
      const svg = glyph && item.querySelector('svg')
      if (svg) svg.outerHTML = glyph
    })
  })
  host.onclick = (e) => {
    const item = e.target.closest('[data-component="sidebar"]')
    if (item) {
      const allItems = [...host.querySelectorAll('[data-component="sidebar"]')]
      const idx = allItems.indexOf(item)
      const groupIdx = Math.floor(idx / labels.length)
      if (accounts[groupIdx]) open(labels[idx % labels.length], accounts[groupIdx])
    }
  }
  const dispose = bindNavigation(host),
    unbindActions = bindMailActions(doc)
  function execute(id) {
    if (['move', 'translate', 'export', 'print', 'zoom', 'reedit', 'recall', 'find'].includes(id))
      doc.dispatchEvent(new CustomEvent('mail-command', { detail: id }))
    else act(id)
  }
  function onAction(e) {
    const id = e.detail.behaviorId
    if (
      !state.editor &&
      [
        'mark-unread',
        'delete',
        'mark-important',
        'move',
        'translate',
        'export',
        'print',
        'zoom',
        'reedit',
        'recall',
        'find'
      ].includes(id)
    )
      execute(id)
  }
  // The stock overflow handler consumes the menu click before the page behavior delegate.
  function onOverflow(e) {
    const action = e.target.closest('[data-overflow-menu-item]')?.dataset.action
    if (action && !state.editor) execute(action)
  }
  doc.addEventListener('click', onOverflow, true)
  doc.addEventListener('text-to-ui:behavior', onAction)
  return () => {
    iconController.abort()
    unbindActions()
    dispose()
    stop()
    doc.removeEventListener('click', onOverflow, true)
    doc.removeEventListener('text-to-ui:behavior', onAction)
  }
}

Object.defineProperty(__exports,"mount",{enumerable:true,get:()=>mount});
},
64:(__exports,__require)=>{
const bindTitlebarOverflow=__require(4)["bindTitlebarOverflow"];
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const UNDO_ICON_SVG=__require(65)["UNDO_ICON_SVG"];
const act=__require(66)["act"];
const current=__require(66)["current"];
const state=__require(66)["state"];
const watch=__require(66)["watch"];




const choices={
 reply:['回复','回复（带附件）','引用原文','不引用原文'],
 'reply-all':['回复全部','回复全部（带附件）','引用原文','不引用原文'],
 forward:['转发','不带附件转发','作为附件转发','引用原文','不引用原文']
}

function bindMailActions(doc){
 // The stock overflow binding captures its items at mount. Bind a fresh group
 // so it measures each complete split control, including the chevron.
 const original=doc.querySelector('[data-block="titlebar-action-overflow"]')
 const group=original.cloneNode(true)
 for(const [id,menuItems] of Object.entries(choices)){
  const item=group.querySelector('[data-overflow-item][data-action="'+id+'"]')
  const template=doc.createElement('template')
  template.innerHTML=renderHtmlComponent('button',{mode:'split-dropdown',label:menuItems[0],iconName:'action/'+id,menuItems})
  const split=template.content.firstElementChild
  Object.assign(split.dataset,{action:id,slot:'main-detail-action',overflowItem:'true',buttonType:'split-dropdown'})
  split.style.flex='0 0 auto'
  split.addEventListener('click',event=>{
   const button=event.target.closest('button')
   if(!button||button.hasAttribute('aria-haspopup')||state.editor)return
   act(id,button.textContent.trim())
  })
  item.replaceWith(split)
 }
 original.replaceWith(group)
 const unbindOverflow=bindTitlebarOverflow(group.parentElement)
 group.querySelectorAll('[data-action="recall"] svg,[data-overflow-action="recall"] svg').forEach(svg=>{svg.outerHTML=UNDO_ICON_SVG})
 const syncFlagLabel=()=>{
  const flagged=Boolean(current()?.important)
  const text=flagged?'取消旗标':'标记旗标'
  group.querySelectorAll('[data-action="mark-important"],[data-overflow-action="mark-important"]').forEach(el=>{
   const labelNode=el.querySelector('[data-slot="label"]')
   if(labelNode)labelNode.textContent=text
   el.setAttribute('aria-label',text)
   if(el.hasAttribute('title'))el.setAttribute('title',text)
  })
 }
 const stopWatch=watch(syncFlagLabel)
 syncFlagLabel()
 return ()=>{
  stopWatch()
  unbindOverflow?.()
 }
}

Object.defineProperty(__exports,"bindMailActions",{enumerable:true,get:()=>bindMailActions});
},
65:(__exports,__require)=>{


// Generated from packages/components-html/src/component-icons.svg. Do not edit by hand.
const iconDefinitions = {
  "titlebar/close": {"viewBox": "0 0 24 24", "content": "<path d=\"M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(.707107 .707107 -.707107 .707107 6.75 5.68896)\"/>\n  <path d=\"M.75 0H15.5992C16.0192 0 16.3492.33 16.3492.75C16.3492 1.17 16.0192 1.5 15.5992 1.5H.75C.33 1.5 0 1.17 0 .75C0 .33.33 0 .75 0Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(-.707107 .707107 .707107 .707107 17.25 5.68896)\"/>", "source": "asset", "path": "assets/icons/titlebar/window-close.svg"}, "titlebar/maximize": {"viewBox": "0 0 24 24", "content": "<path d=\"M5.25 7.33333V10.8C5.25 11.22 5.58 11.55 6 11.55C6.42 11.55 6.75 11.22 6.75 10.8V7.33333C6.75 7.25279 6.76424 7.17815 6.79271 7.1094C6.82119 7.04065 6.8639 6.97781 6.92085 6.92085C6.97781 6.8639 7.04065 6.82119 7.1094 6.79271C7.17815 6.76424 7.25279 6.75 7.33333 6.75H10.8C11.22 6.75 11.55 6.42 11.55 6C11.55 5.58 11.22 5.25 10.8 5.25H7.33333C7.18252 5.25 7.0351 5.26561 6.89106 5.29683C6.76553 5.32404 6.64257 5.36311 6.52218 5.41403C6.40243 5.46467 6.2893 5.5253 6.18279 5.5959C6.06751 5.67231 5.95998 5.76041 5.86019 5.86019C5.76041 5.95998 5.67231 6.06751 5.5959 6.18279C5.5253 6.2893 5.46467 6.40243 5.41403 6.52218C5.36311 6.64257 5.32404 6.76553 5.29683 6.89106C5.26561 7.0351 5.25 7.18252 5.25 7.33333ZM18.75 13.2C18.75 12.78 18.42 12.45 18 12.45C17.58 12.45 17.25 12.78 17.25 13.2V16.6667C17.25 16.7472 17.2358 16.8219 17.2073 16.8906C17.1788 16.9593 17.1361 17.0222 17.0791 17.0791C17.0222 17.1361 16.9593 17.1788 16.8906 17.2073C16.8219 17.2358 16.7472 17.25 16.6667 17.25H13.2C12.78 17.25 12.45 17.58 12.45 18C12.45 18.42 12.78 18.75 13.2 18.75H16.6667C16.8175 18.75 16.9649 18.7344 17.1089 18.7032C17.2344 18.676 17.3574 18.6369 17.4778 18.586C17.7272 18.4805 17.9478 18.3318 18.1398 18.1398C18.3318 17.9478 18.4805 17.7272 18.586 17.4778C18.6953 17.2193 18.75 16.9489 18.75 16.6667V13.2Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/>", "source": "asset", "path": "assets/icons/titlebar/window-maximize.svg"}, "titlebar/minimize": {"viewBox": "0 0 24 24", "content": "<path d=\"M5.25 11.25H18.75C19.17 11.25 19.5 11.58 19.5 12C19.5 12.42 19.17 12.75 18.75 12.75H5.25C4.83 12.75 4.5 12.42 4.5 12C4.5 11.58 4.83 11.25 5.25 11.25Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/>", "source": "asset", "path": "assets/icons/titlebar/window-minimize.svg"},
  "action/add": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14 M5 12h14\"/></g>",
    "name": "plus",
    "source": "coremail-v46"
  },
  "action/archive": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3h18v5H3Z M5 8v13h14V8 M10 12h4\"/></g>",
    "name": "archive",
    "source": "coremail-v46"
  },
  "action/check": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 12 2 2 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-check",
    "source": "lucide@1.8.0"
  },
  "action/close": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m18 6-12 12 M6 6l12 12\"/></g>",
    "name": "x",
    "source": "coremail-v46"
  },
  "action/copy": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "copy",
    "source": "lucide@1.8.0"
  },
  "action/delete": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7\"/></g>",
    "name": "trash",
    "source": "coremail-v46"
  },
  "action/download": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M12 15V3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m7 10 5 5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "download",
    "source": "lucide@1.8.0"
  },
  "action/filter": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18l-7 8v5l-4 2v-7z\"/></g>",
    "name": "list-filter",
    "source": "coremail-v46"
  },
  "action/forward": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 4l7 7-7 7v-5h-3q-6 0-8 6v-3q0-7 8-7h3z\"/></g>",
    "name": "forward",
    "source": "coremail-v46"
  },
  "action/mark-important": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21V4q4-3 8 0t7 0v11q-4 3-8 0t-7 0\"/></g>",
    "name": "flag",
    "source": "coremail-v46"
  },
  "action/mark-unread": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"3.5\"/><path d=\"m3 7 7.5 5.5q1.5 1 3 0L21 7\"/></g>",
    "name": "mail",
    "source": "coremail-v46"
  },
  "action/more": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"5.5\" cy=\"5.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"5.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g>",
    "name": "more",
    "source": "coremail-v46"
  },
  "action/multi-select": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"m7 12 3.3 3.3L17 8.6\"/></g>",
    "name": "multi",
    "source": "coremail-v46"
  },
  "action/refresh": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 3v6h-6M4 21v-6h6M4 9a8.5 8.5 0 0 1 14-3l2 3M20 15a8.5 8.5 0 0 1-14 3l-2-3\"/></g>",
    "name": "refresh",
    "source": "coremail-v46"
  },
  "action/reply": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 4 3 11l7 7v-5h3q6 0 8 6v-3q0-7-8-7h-3z\"/></g>",
    "name": "reply",
    "source": "coremail-v46"
  },
  "action/reply-all": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m7 5-6 6 6 6M13 4l-7 7 7 7v-5h2q5 0 7 6v-3q0-7-7-7h-2z\"/></g>",
    "name": "replyAll",
    "source": "coremail-v46"
  },
  "action/rename": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M16 3l5 5 M9 15l1-5 9-9 4 4-9 9Z\"/></g>",
    "name": "square-pen",
    "source": "coremail-v46"
  },
  "action/save": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "save",
    "source": "lucide@1.8.0"
  },
  "action/settings": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m10 2-1 3-3 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-3-1-1-3Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></g>",
    "name": "settings",
    "source": "coremail-v46"
  },
  "action/sort-ascending": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 20V4m-4 4 4-4 4 4M17 4v16m-4-4 4 4 4-4\"/></g>",
    "name": "sort",
    "source": "coremail-v46"
  },
  "field/search": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></g>",
    "name": "search",
    "source": "coremail-v46"
  },
  "field/date": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M8 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 2v4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 10h18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 14h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "calendar-days",
    "source": "lucide@1.8.0"
  },
  "field/calendar": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"17\" rx=\"3\"/><path d=\"M3 9h18M8 2v4m8-4v4M8 13h1m6 0h1m-8 4h1m6 0h1\"/></g>",
    "name": "calendar",
    "source": "coremail-v46"
  },
  "field/time": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 6v6h4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "clock-3",
    "source": "lucide@1.8.0"
  },
  "field/clock": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 6v6h4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "clock-3",
    "source": "lucide@1.8.0"
  },
  "navigation/archive": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3h18v5H3Z M5 8v13h14V8 M10 12h4\"/></g>",
    "name": "archive",
    "source": "coremail-v46"
  },
  "navigation/back": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 19-7-7 7-7 M5 12h14\"/></g>",
    "name": "arrow-left",
    "source": "coremail-v46"
  },
  "navigation/chevrons-down": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m7 6 5 5 5-5 M7 13l5 5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "chevrons-down",
    "source": "lucide@1.8.0"
  },
  "navigation/chevrons-up": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m7 11 5-5 5 5 M7 18l5-5 5 5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "chevrons-up",
    "source": "lucide@1.8.0"
  },
  "navigation/chevron-down": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></g>",
    "name": "chevron-down",
    "source": "coremail-v46"
  },
  "navigation/chevron-right": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m9 6 6 6-6 6\"/></g>",
    "name": "chevron-right",
    "source": "coremail-v46"
  },
  "navigation/chevron-up": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"m18 15-6-6-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "chevron-up",
    "source": "lucide@1.8.0"
  },
  "navigation/deleted": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6h18 M8 6V4h8v2 M5 6l1 14h12l1-14 M10 10v6 M14 10v6\"/></g>",
    "name": "trash-2",
    "source": "coremail-v46"
  },
  "navigation/drafts": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M8 13h8 M8 17h8\"/></g>",
    "name": "file-text",
    "source": "coremail-v46"
  },
  "navigation/forward": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5M2 11h12m-4-4 4 4-4 4\"/></g>",
    "name": "move",
    "source": "coremail-v46"
  },
  "navigation/grid": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "layout-grid",
    "source": "lucide@1.8.0"
  },
  "navigation/inbox": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 13h5l2 3h4l2-3h5\"/></g>",
    "name": "inbox",
    "source": "coremail-v46"
  },
  "navigation/contacts": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"3\" width=\"15\" height=\"18\" rx=\"3\"/><path d=\"M3 7h3M3 12h3M3 17h3\"/><circle cx=\"12.5\" cy=\"9\" r=\"2.5\"/><path d=\"M8 17q0-4 4.5-4t4.5 4\"/></g>",
    "name": "contacts",
    "source": "coremail-v46"
  },
  "navigation/unread-dot": {"name":"unread-dot","source":"coremail"},
  "navigation/mail-unread": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"3.5\"/><path d=\"m3 7 7.5 5.5q1.5 1 3 0L21 7\"/></g>",
    "name": "mail",
    "source": "coremail-v46"
  },
  "navigation/outbox": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 13h5l2 3h4l2-3h5v7H3Z M12 13V2 M8 6l4-4 4 4\"/></g>",
    "name": "outbox",
    "source": "coremail-v46"
  },
  "navigation/list": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7a3 3 0 0 1 3-3h4l3 3h5a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z\"/></g>",
    "name": "folder",
    "source": "coremail-v46"
  },
  "navigation/panel-left": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 3v18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "panel-left",
    "source": "lucide@1.8.0"
  },
  "navigation/recent": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 3v5h5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 7v5l4 2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "history",
    "source": "lucide@1.8.0"
  },
  "navigation/sent": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3.5 21 12 3 20.5l3-8.5zM6 12h15\"/></g>",
    "name": "send",
    "source": "coremail-v46"
  },
  "navigation/spam": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11 M12 8v4 M12 16h.01\"/></g>",
    "name": "shield",
    "source": "coremail-v46"
  },
  "navigation/starred": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21V4q4-3 8 0t7 0v11q-4 3-8 0t-7 0\"/></g>",
    "name": "flag",
    "source": "coremail-v46"
  },
  "object/attachment": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21 11-9 9a6 6 0 0 1-8-8L15 1a4 4 0 0 1 6 6L10 18a2 2 0 0 1-3-3l10-10\"/></g>",
    "name": "paperclip",
    "source": "coremail-v46"
  },
  "object/file": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "file",
    "source": "lucide@1.8.0"
  },
  "object/avatar": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"7\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "user",
    "source": "lucide@1.8.0"
  },
  "object/device": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 18h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "smartphone",
    "source": "lucide@1.8.0"
  },
  "status/error": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 9-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 9 6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-x",
    "source": "lucide@1.8.0"
  },
  "status/danger": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m15 9-6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 9 6 6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-x",
    "source": "lucide@1.8.0"
  },
  "status/info": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 16v-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 8h.01\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "info",
    "source": "lucide@1.8.0"
  },
  "status/loading": {
    "viewBox": "0 0 24 24",
    "content": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "loader-circle",
    "source": "lucide@1.8.0"
  },
  "status/neutral": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 12h8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-minus",
    "source": "lucide@1.8.0"
  },
  "status/success": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"m9 12 2 2 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-check",
    "source": "lucide@1.8.0"
  },
  "status/warning": {
    "viewBox": "0 0 24 24",
    "content": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "circle-alert",
    "source": "lucide@1.8.0"
  },
  "primary-level/overview": {
    "viewBox": "0 0 24 24",
    "content": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "name": "layout-grid",
    "source": "lucide@1.8.0"
  },
  "primary-level/calendar": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"17\" rx=\"3\"/><path d=\"M3 9h18M8 2v4m8-4v4M8 13h1m6 0h1m-8 4h1m6 0h1\"/></g>",
    "name": "calendar",
    "source": "coremail-v46"
  },
  "primary-level/contacts": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"3\" width=\"15\" height=\"18\" rx=\"3\"/><path d=\"M3 7h3M3 12h3M3 17h3\"/><circle cx=\"12.5\" cy=\"9\" r=\"2.5\"/><path d=\"M8 17q0-4 4.5-4t4.5 4\"/></g>",
    "name": "contacts",
    "source": "coremail-v46"
  },
  "primary-level/mail": {
    "viewBox": "0 0 24 24",
    "content": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"4\" fill=\"currentColor\"/><path d=\"m4 7 7 5a1.7 1.7 0 0 0 2 0l7-5\" style=\"stroke:white;stroke-width:1.5px;fill:none\" stroke-linecap=\"round\"/>",
    "name": "mail-filled",
    "source": "coremail-v46"
  },
  "primary-level/settings": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m10 2-1 3-3 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-3-1-1-3Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></g>",
    "name": "settings",
    "source": "coremail-v46"
  },
  "choice/check": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12 4 4L19 6\"/></g>",
    "name": "check",
    "source": "coremail-v46"
  },
  "window/close": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m18 6-12 12 M6 6l12 12\"/></g>",
    "name": "x",
    "source": "coremail-v46"
  },
  "window/maximize": {
    "viewBox": "0 0 24 24",
    "content": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.5\"/>",
    "name": "maximize",
    "source": "coremail-v46"
  },
  "window/minimize": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14\"/></g>",
    "name": "minus",
    "source": "coremail-v46"
  },
  "action/headset": {
    "viewBox": "0 0 24 24",
    "content": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 14v-3a9 9 0 0 1 18 0v3M3 13h3v6H4a1 1 0 0 1-1-1zM21 13h-3v6h2a1 1 0 0 0 1-1zM18 19c0 2-2 3-5 3\"/></g>",
    "name": "headset",
    "source": "coremail-v46"
  }
};
const flatAliasAliases = Object.freeze({"action-add":"action/add","action-archive":"action/archive","action-check":"action/check","action-close":"action/close","action-copy":"action/copy","action-delete":"action/delete","action-download":"action/download","action-filter":"action/filter","action-forward":"action/forward","action-mark-important":"action/mark-important","action-mark-unread":"action/mark-unread","action-more":"action/more","action-multi-select":"action/multi-select","action-refresh":"action/refresh","action-reply":"action/reply","action-reply-all":"action/reply-all","action-rename":"action/rename","action-save":"action/save","action-settings":"action/settings","action-sort-ascending":"action/sort-ascending","field-search":"field/search","field-date":"field/date","field-calendar":"field/calendar","field-time":"field/time","field-clock":"field/clock","navigation-archive":"navigation/archive","navigation-back":"navigation/back","navigation-chevron-down":"navigation/chevron-down","navigation-chevron-right":"navigation/chevron-right","navigation-chevron-up":"navigation/chevron-up","navigation-deleted":"navigation/deleted","navigation-drafts":"navigation/drafts","navigation-forward":"navigation/forward","navigation-grid":"navigation/grid","navigation-inbox":"navigation/inbox","navigation-contacts":"navigation/contacts","navigation-mail-unread":"navigation/mail-unread","navigation-outbox":"navigation/outbox","navigation-list":"navigation/list","navigation-panel-left":"navigation/panel-left","navigation-recent":"navigation/recent","navigation-sent":"navigation/sent","navigation-spam":"navigation/spam","navigation-starred":"navigation/starred","object-attachment":"object/attachment","object-file":"object/file","object-avatar":"object/avatar","object-device":"object/device","status-error":"status/error","status-danger":"status/danger","status-info":"status/info","status-loading":"status/loading","status-neutral":"status/neutral","status-success":"status/success","status-warning":"status/warning","primary-level-overview":"primary-level/overview","primary-level-calendar":"primary-level/calendar","primary-level-contacts":"primary-level/contacts","primary-level-mail":"primary-level/mail","primary-level-settings":"primary-level/settings","choice-check":"choice/check","window-close":"window/close","window-maximize":"window/maximize","window-minimize":"window/minimize"});
const compatibilityAliases = Object.freeze({"disclosure-down":"navigation/chevron-down","disclosure-right":"navigation/chevron-right","disclosure-up":"navigation/chevron-up","window-minimize":"window/minimize","window-maximize":"window/maximize","window-close":"window/close","close":"action/close","trash":"action/delete","document":"object/file","download":"action/download","refresh":"action/refresh","add":"action/add","settings":"action/settings","search":"field/search","more":"action/more","grid":"navigation/grid","history":"navigation/recent","user":"object/avatar","panel-left":"navigation/panel-left","device":"object/device","calendar":"field/calendar","clock":"field/clock","info":"status/info","success":"status/success","warning":"status/warning","danger":"status/danger","neutral":"status/neutral","sync":"action/refresh"});
const sourceNameAliases = Object.freeze({"plus":"action/add","archive":"navigation/archive","circle-check":"status/success","x":"action/close","copy":"action/copy","trash-2":"navigation/deleted","download":"action/download","list-filter":"action/filter","forward":"action/forward","flag":"action/mark-important","mail-open":"primary-level/mail","ellipsis":"action/more","list-check":"action/multi-select","refresh-cw":"action/refresh","reply":"action/reply","reply-all":"action/reply-all","pencil-line":"action/rename","save":"action/save","settings":"primary-level/settings","list-sort-ascending":"action/sort-ascending","search":"field/search","calendar-days":"primary-level/calendar","clock-3":"field/clock","arrow-left":"navigation/back","chevron-down":"navigation/chevron-down","chevron-right":"navigation/chevron-right","chevron-up":"navigation/chevron-up","file-pen-line":"navigation/drafts","arrow-right":"navigation/forward","layout-grid":"primary-level/overview","inbox":"navigation/inbox","users-round":"primary-level/contacts","send-horizontal":"navigation/outbox","list":"navigation/list","panel-left":"navigation/panel-left","history":"navigation/recent","send":"navigation/sent","octagon-alert":"navigation/spam","star":"navigation/starred","paperclip":"object/attachment","file":"object/file","user":"object/avatar","smartphone":"object/device","circle-x":"status/danger","info":"status/info","loader-circle":"status/loading","circle-minus":"status/neutral","circle-alert":"status/warning"});
const semanticSuffixAliases = Object.freeze({"add":"action/add","copy":"action/copy","delete":"action/delete","download":"action/download","filter":"action/filter","mark-important":"action/mark-important","mark-unread":"action/mark-unread","more":"action/more","multi-select":"action/multi-select","refresh":"action/refresh","reply":"action/reply","reply-all":"action/reply-all","rename":"action/rename","save":"action/save","sort-ascending":"action/sort-ascending","search":"field/search","date":"field/date","time":"field/time","clock":"field/clock","back":"navigation/back","chevron-down":"navigation/chevron-down","chevron-right":"navigation/chevron-right","chevron-up":"navigation/chevron-up","deleted":"navigation/deleted","drafts":"navigation/drafts","grid":"navigation/grid","inbox":"navigation/inbox","mail-unread":"navigation/mail-unread","outbox":"navigation/outbox","list":"navigation/list","panel-left":"navigation/panel-left","recent":"navigation/recent","sent":"navigation/sent","spam":"navigation/spam","starred":"navigation/starred","attachment":"object/attachment","file":"object/file","avatar":"object/avatar","device":"object/device","error":"status/error","danger":"status/danger","info":"status/info","loading":"status/loading","neutral":"status/neutral","success":"status/success","warning":"status/warning","overview":"primary-level/overview","mail":"primary-level/mail","maximize":"window/maximize","minimize":"window/minimize"});
const unresolvedIconDefinition = Object.freeze({ viewBox: "0 0 24 24", content: "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 8v5\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 16h.01\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", source: "unresolved-fallback", name: "unresolved", manualFallback: true });
const iconSizes = Object.freeze({16: 16, 20: 20, 24: 24});
const iconStrokeWidths = Object.freeze({16: 1, 20: 1.25, 24: 1.5});
const escapeAttribute = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const normalizeLookup = (value) => String(value ?? "").trim().replace(/^lucide(?::|\/)/i, "").replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
function resolveIcon(name) {
  const requestedAlias = String(name ?? "").trim();
  const exact = iconDefinitions[requestedAlias];
  if (exact) return { ...exact, resolvedAlias: requestedAlias, resolution: "canonical", requestedAlias };
  const normalized = normalizeLookup(requestedAlias);
  const flatAlias = flatAliasAliases[normalized];
  if (flatAlias && iconDefinitions[flatAlias]) return { ...iconDefinitions[flatAlias], resolvedAlias: flatAlias, resolution: "flat-alias", requestedAlias };
  const compatibilityAlias = compatibilityAliases[normalized];
  if (compatibilityAlias && iconDefinitions[compatibilityAlias]) return { ...iconDefinitions[compatibilityAlias], resolvedAlias: compatibilityAlias, resolution: "compatibility-alias", requestedAlias };
  const sourceAlias = sourceNameAliases[normalized];
  if (sourceAlias && iconDefinitions[sourceAlias]) return { ...iconDefinitions[sourceAlias], resolvedAlias: sourceAlias, resolution: "source-name", requestedAlias };
  const suffixAlias = semanticSuffixAliases[normalized.split("/").at(-1)];
  if (suffixAlias && iconDefinitions[suffixAlias]) return { ...iconDefinitions[suffixAlias], resolvedAlias: suffixAlias, resolution: "semantic-suffix", requestedAlias };
  return { ...unresolvedIconDefinition, resolvedAlias: null, resolution: "unresolved-fallback", requestedAlias };
}
// https://developer.huawei.com/consumer/cn/design/harmonyos-symbol/ — HMSymbol, name_map_new 2.3
const hmNames={"navigation/unread-dot":"envelope","action/add": "plus", "action/check": "checkmark", "action/close": "xmark", "action/delete": "trash", "action/download": "download", "action/filter": "funnel", "action/forward": "arrowshape_turn_up_right", "action/mark-important": "flag", "action/mark-unread": "envelope", "action/more": "dot_grid_2x2", "action/multi-select": "checkmark_square_on_square", "action/refresh": "arrow_clockwise", "action/reply": "arrowshape_turn_up_left", "action/rename": "square_and_pencil", "action/save": "save", "action/settings": "gearshape", "action/sort-ascending": "text_and_arrow_down", "field/search": "magnifyingglass", "field/date": "calendar", "field/calendar": "calendar", "field/time": "clock", "field/clock": "clock", "navigation/back": "arrow_left", "navigation/chevron-down": "chevron_down", "navigation/chevron-right": "chevron_right", "navigation/chevron-up": "chevron_up", "navigation/deleted": "trash", "navigation/drafts": "doc_plaintext_and_pencil", "navigation/forward": "folder_badge_arrow_left", "navigation/grid": "square_grid_2x2", "navigation/contacts": "person_2", "navigation/mail-unread": "envelope", "navigation/list": "folder", "navigation/panel-left": "close_sidebar", "navigation/recent": "clock", "navigation/sent": "paperplane", "navigation/starred": "flag", "object/attachment": "paperclip", "object/file": "doc", "object/avatar": "person", "status/error": "exclamationmark_circle", "status/info": "info_circle", "status/neutral": "minus_circle", "status/success": "checkmark_circle", "status/warning": "exclamationmark_triangle", "primary-level/overview": "square_grid_2x2", "primary-level/calendar": "calendar", "primary-level/contacts": "person_2", "primary-level/mail": "envelope_open_fill", "primary-level/settings": "gearshape", "choice/check": "checkmark", "window/close": "xmark", "window/minimize": "minus", "sidebar-open": "open_sidebar"},hmPaths={"minus": "M123.72 390.99Q123.72 377.87 132.8 368.79Q141.88 359.71 155 359.71H845Q859.11 359.71 867.7 368.79Q876.28 377.87 876.28 390.99Q876.28 405.1 867.7 413.69Q859.11 422.27 845 422.27H155Q141.88 422.27 132.8 413.69Q123.72 405.1 123.72 390.99Z", "arrow_clockwise": "M522.02 838.28Q430.96 842.29 345.4 812.26Q259.85 782.24 191.81 720.21Q123.77 658.17 85.24 576.12Q46.71 494.06 41.72 402.02Q37.71 310.96 67.74 225.4Q97.76 139.85 159.79 71.81Q221.83 3.77 303.88 -34.76Q385.94 -73.28 477.99 -77.28Q579.04 -77.28 653.59 -52.76Q728.14 -28.25 800.18 34.79Q810.27 42.86 811.28 55.98Q812.29 69.1 803.21 79.18Q795.13 89.27 782.01 90.28Q768.9 91.29 758.82 82.21Q700.85 31.24 628.91 6.26Q556.98 -18.72 480.02 -14.72Q401.06 -10.72 330.12 22.75Q259.18 56.22 206.21 115.18Q153.23 173.16 126.76 246.6Q100.28 320.03 104.28 398.98Q108.28 477.94 141.25 548.88Q174.22 619.82 233.19 672.79Q291.16 726.76 364.6 753.24Q438.03 779.72 517.98 775.72Q621.88 770.73 707.79 716.31Q793.7 661.9 843.67 573.03Q893.64 484.16 893.7 380.28H827Q821.9 380.28 817.82 376.71Q813.74 373.14 812.72 368.04Q811.7 362.94 814.76 357.86L900.77 217.85Q903.83 212.75 909.43 211.23Q915.03 209.7 920.62 211.75Q926.22 213.8 928.26 219.9Q941.26 254.91 949.77 298.44Q958.28 341.98 958.28 376Q958.28 496.07 900.25 600.13Q842.22 704.19 742.16 768.24Q642.1 832.28 522.02 838.28Z", "doc": "M579.11 838.28H259Q222.92 838.28 191.86 819.74Q160.79 801.21 142.26 770.14Q123.72 739.08 123.72 703V57Q123.72 19.93 142.26 -11.14Q160.79 -42.2 191.86 -60.24Q222.92 -78.28 259 -78.28H740Q777.07 -78.28 808.14 -60.24Q839.21 -42.2 857.74 -11.14Q876.28 19.93 876.28 57V542.12Q876.28 578.12 850.28 604.12L641.11 813.28Q616.11 838.28 579.11 838.28ZM614.14 609.96V750.63L786.63 578.14H644.94Q632.01 578.14 623.07 587.58Q614.14 597.02 614.14 609.96ZM186.28 57V703Q186.28 732.92 207.68 754.32Q229.09 775.72 259 775.72H550.72V610Q550.72 583.93 563.26 562.36Q575.8 540.8 597.36 528.26Q618.93 515.72 645 515.72H812.72V57Q812.72 27.09 791.32 5.68Q769.92 -15.72 740 -15.72H259Q229.09 -15.72 207.68 5.68Q186.28 27.09 186.28 57Z", "square_grid_2x2": "M906.52 526.24V672.24Q906.52 703.32 890.98 729.88Q875.45 756.45 849.38 771.98Q823.31 787.52 792.24 787.52H646.24Q615.16 787.52 588.6 771.98Q562.03 756.45 546.5 729.88Q530.96 703.32 530.96 672.24V526.24Q530.96 495.17 546.5 469.1Q562.03 443.03 588.6 427.5Q615.16 411.96 646.24 411.96H792.24Q823.31 411.96 849.38 427.5Q875.45 443.03 890.98 469.1Q906.52 495.17 906.52 526.24ZM843.96 672.24V526.24Q843.96 505.33 828.56 489.92Q813.16 474.52 792.24 474.52H646.24Q624.34 474.52 609.43 489.92Q594.52 505.33 594.52 526.24V672.24Q594.52 694.15 609.42 709.06Q624.33 723.96 646.24 723.96H792.24Q813.16 723.96 828.56 709.06Q843.96 694.15 843.96 672.24ZM906.52 88.76V234.76Q906.52 265.83 890.98 291.9Q875.45 317.97 849.38 333.5Q823.31 349.04 792.24 349.04H646.24Q615.16 349.04 588.6 333.5Q562.03 317.97 546.5 291.9Q530.96 265.83 530.96 234.76V88.76Q530.96 57.68 546.5 31.12Q562.03 4.55 588.6 -10.98Q615.16 -26.52 646.24 -26.52H792.24Q823.31 -26.52 849.38 -10.98Q875.45 4.55 890.98 31.12Q906.52 57.68 906.52 88.76ZM843.96 234.76V88.76Q843.96 66.86 828.56 51.95Q813.16 37.04 792.24 37.04H646.24Q624.33 37.04 609.42 51.94Q594.52 66.85 594.52 88.76V234.76Q594.52 255.68 609.43 271.08Q624.34 286.48 646.24 286.48H792.24Q813.16 286.48 828.56 271.08Q843.96 255.68 843.96 234.76ZM469.04 88.76V234.76Q469.04 265.83 453.5 291.9Q437.97 317.97 411.4 333.5Q384.84 349.04 353.76 349.04H207.76Q176.69 349.04 150.62 333.5Q124.55 317.97 109.02 291.9Q93.48 265.83 93.48 234.76V88.76Q93.48 57.68 109.02 31.12Q124.55 4.55 150.62 -10.98Q176.69 -26.52 207.76 -26.52H353.76Q384.84 -26.52 411.4 -10.98Q437.97 4.55 453.5 31.12Q469.04 57.68 469.04 88.76ZM405.48 234.76V88.76Q405.48 66.85 390.58 51.94Q375.67 37.04 353.76 37.04H207.76Q186.85 37.04 171.44 51.95Q156.04 66.86 156.04 88.76V234.76Q156.04 255.68 171.44 271.08Q186.85 286.48 207.76 286.48H353.76Q375.67 286.48 390.58 271.08Q405.48 255.68 405.48 234.76ZM469.04 526.24V672.24Q469.04 703.32 453.5 729.88Q437.97 756.45 411.4 771.98Q384.84 787.52 353.76 787.52H207.76Q176.69 787.52 150.62 771.98Q124.55 756.45 109.02 729.88Q93.48 703.32 93.48 672.24V526.24Q93.48 495.17 109.02 469.1Q124.55 443.03 150.62 427.5Q176.69 411.96 207.76 411.96H353.76Q384.84 411.96 411.4 427.5Q437.97 443.03 453.5 469.1Q469.04 495.17 469.04 526.24ZM405.48 672.24V526.24Q405.48 505.33 390.58 489.92Q375.67 474.52 353.76 474.52H207.76Q186.85 474.52 171.44 489.92Q156.04 505.33 156.04 526.24V672.24Q156.04 694.15 171.44 709.06Q186.85 723.96 207.76 723.96H353.76Q375.67 723.96 390.58 709.06Q405.48 694.15 405.48 672.24Z", "calendar": "M708.2 776.2V791.12Q708.2 803.1 702.66 812.63Q697.13 822.15 687.57 827.68Q678.02 833.2 666.96 833.2Q655.9 833.2 645.85 827.68Q635.79 822.15 630.26 812.63Q624.72 803.1 624.72 791.12V776.2H376.2V791.12Q376.2 803.1 370.66 812.63Q365.13 822.15 355.07 827.68Q345.02 833.2 333.96 833.2Q322.9 833.2 312.85 827.68Q302.79 822.15 297.26 812.63Q291.72 803.1 291.72 791.12V776.2H207.96Q173.89 776.2 145.34 759.17Q116.79 742.13 99.75 713.08Q82.72 684.02 82.72 650.96V87.96Q82.72 53.89 99.75 25.34Q116.79 -3.21 145.34 -20.25Q173.89 -37.28 207.96 -37.28H791.96Q826.03 -37.28 854.58 -20.25Q883.13 -3.21 900.17 25.34Q917.2 53.89 917.2 87.96V650.96Q917.2 685.03 900.17 713.58Q883.13 742.13 854.58 759.17Q826.03 776.2 791.96 776.2ZM291.72 712.72V704.75Q291.72 686.74 304.3 674.69Q316.87 662.64 333.96 662.64Q351.05 662.64 363.62 674.69Q376.2 686.74 376.2 704.75V712.72H624.72V704.76Q624.72 686.74 636.8 674.69Q648.87 662.64 665.96 662.64Q683.05 662.64 695.62 674.69Q708.2 686.74 708.2 704.76V712.72H790.96Q816.88 712.72 835.3 694.3Q853.72 675.89 853.72 650.96V559.2H146.2V650.96Q146.2 676.89 164.62 694.8Q183.03 712.72 207.96 712.72ZM146.2 87.96V495.72H853.72V87.96Q853.72 62.03 835.8 43.62Q817.89 25.2 791.96 25.2H207.96Q182.03 25.2 164.12 43.62Q146.2 62.03 146.2 87.96ZM312.12 365.96Q312.12 383.03 299.58 395.58Q287.03 408.12 269.96 408.12Q252.9 408.12 240.35 395.58Q227.8 383.03 227.8 365.96Q227.8 348.9 240.35 336.35Q252.9 323.8 269.96 323.8Q287.03 323.8 299.58 336.35Q312.12 348.9 312.12 365.96ZM467.12 365.96Q467.12 383.03 454.58 395.58Q442.03 408.12 424.96 408.12Q407.9 408.12 395.35 395.58Q382.8 383.03 382.8 365.96Q382.8 348.9 395.35 336.35Q407.9 323.8 424.96 323.8Q442.03 323.8 454.58 336.35Q467.12 348.9 467.12 365.96ZM623.12 365.96Q623.12 383.03 610.58 395.58Q598.03 408.12 580.96 408.12Q563.9 408.12 551.35 395.58Q538.8 383.03 538.8 365.96Q538.8 348.9 551.35 336.35Q563.9 323.8 580.96 323.8Q598.03 323.8 610.58 336.35Q623.12 348.9 623.12 365.96ZM778.12 365.96Q778.12 383.03 765.58 395.58Q753.03 408.12 735.96 408.12Q718.9 408.12 706.35 395.58Q693.8 383.03 693.8 365.96Q693.8 348.9 706.35 336.35Q718.9 323.8 735.96 323.8Q753.03 323.8 765.58 336.35Q778.12 348.9 778.12 365.96ZM312.12 198.96Q312.12 216.03 299.58 228.58Q287.03 241.12 269.96 241.12Q252.9 241.12 240.35 228.58Q227.8 216.03 227.8 198.96Q227.8 181.9 240.35 169.35Q252.9 156.8 269.96 156.8Q287.03 156.8 299.58 169.35Q312.12 181.9 312.12 198.96ZM467.12 198.96Q467.12 216.03 454.58 228.58Q442.03 241.12 424.96 241.12Q407.9 241.12 395.35 228.58Q382.8 216.03 382.8 198.96Q382.8 181.9 395.35 169.35Q407.9 156.8 424.96 156.8Q442.03 156.8 454.58 169.35Q467.12 181.9 467.12 198.96Z", "paperplane": "M555.24 777.13Q546.22 791.19 531.15 799.24Q516.09 807.28 500 807.28Q482.9 807.28 466.84 797.23Q450.78 787.18 442.74 770.11L121.74 42.11Q109.69 13.99 121.25 -9.12Q132.81 -32.22 157.92 -41.27Q183.03 -50.31 206.12 -40.26L500 98.69L793.88 -40.26Q816.98 -50.31 842.08 -41.27Q867.19 -32.23 878.75 -9.12Q890.3 13.99 877.26 42.11L558.26 770.11ZM486.8 637.18 458.73 149.18 179.56 17.58 500 743.62 819.44 17.58 540.27 150.18 512.2 637.18Q512.18 645.34 505.59 648.4Q499 651.46 492.91 648.4Q486.82 645.34 486.8 637.18Z", "checkmark_square_on_square": "M250.54 705.03H329.98Q344.95 719.05 362.92 726.04Q380.9 733.03 401.9 733.03H745.91Q774.99 733.03 799.49 719.06Q823.98 705.09 838.46 680.11Q852.94 655.14 852.94 626.09V282.91Q852.94 261.9 845.46 243.94Q837.99 225.98 824 211.01V131.56Q867.18 153.53 892.29 193.64Q917.4 233.74 917.4 282.91V626.09Q917.4 673.3 894.39 712.88Q871.38 752.46 832.28 775.48Q793.18 798.5 745.91 798.5H401.9Q353.73 798.5 313.12 772.86Q272.51 747.22 250.54 705.03ZM703.62 519.87V91.94Q703.62 65.02 684.7 46.1Q665.78 27.18 639.86 27.18H210.94Q185.02 27.18 166.09 46.11Q147.17 65.03 147.17 91.94V519.87Q147.17 546.79 166.09 565.71Q185.02 584.63 210.94 584.63H639.86Q665.78 584.63 684.7 565.71Q703.62 546.79 703.62 519.87ZM81.74 519.87V91.94Q81.74 56.89 99.26 26.85Q116.79 -3.19 146.34 -20.22Q175.89 -37.25 210.94 -37.25H639.86Q674.9 -37.25 704.45 -20.22Q734 -3.19 751.52 26.85Q769.05 56.89 769.05 91.94V519.87Q769.05 554.93 751.52 584.47Q734 614.02 704.46 631.54Q674.91 649.06 639.86 649.06H210.94Q175.88 649.06 146.33 631.54Q116.78 614.02 99.26 584.47Q81.74 554.93 81.74 519.87ZM326.8 195.82 230.82 290.81Q221.78 300.84 221.78 313.9Q221.78 326.97 230.82 337.02Q240.86 346.06 253.93 346.06Q267 346.06 277.03 337.02L372.01 241.04Q374.96 239.08 379.89 239.08Q384.82 239.08 386.79 241.03L573.75 428Q583.79 438.04 596.86 438.04Q609.93 438.04 618.98 428Q629.01 418.95 629.01 405.39Q629.01 391.83 618.98 382.78L433 195.82Q406.01 166.82 379.9 166.82Q365.86 166.82 352.34 174.82Q338.82 182.81 326.8 195.82Z", "exclamationmark_circle": "M552.24 181.77Q552.24 159.67 537.17 144.6Q522.1 129.53 500 129.53Q477.9 129.53 462.83 144.6Q447.76 159.67 447.76 181.77Q447.76 203.86 462.83 218.94Q477.9 234.01 500 234.01Q522.1 234.01 537.17 218.94Q552.24 203.86 552.24 181.77ZM469.76 302.16 447.76 575.12Q445.75 597.23 461.32 614.31Q476.9 631.38 500 631.38Q523.1 631.38 538.68 614.31Q554.25 597.23 552.24 575.12L530.24 302.16Q528.23 291.06 519.66 283.0Q511.09 274.94 500 274.94Q488.91 274.94 480.34 283.0Q471.77 291.06 469.76 302.16ZM958.28 380Q958.28 504.08 896.74 609.64Q835.2 715.2 729.64 776.74Q624.08 838.28 500 838.28Q375.92 838.28 270.36 776.24Q164.8 714.21 103.26 609.14Q41.72 504.07 41.72 380Q41.72 255.93 103.26 150.86Q164.8 45.79 270.36 -16.24Q375.92 -78.28 500 -78.28Q624.08 -78.28 729.64 -16.74Q835.2 44.8 896.74 150.36Q958.28 255.92 958.28 380ZM895.72 380Q895.72 273.05 842.27 182.12Q788.82 91.18 697.88 37.73Q606.95 -15.72 500 -15.72Q393.05 -15.72 302.12 37.73Q211.18 91.18 157.73 182.12Q104.28 273.05 104.28 380Q104.28 486.95 157.73 577.88Q211.18 668.82 302.12 722.27Q393.05 775.72 500 775.72Q606.95 775.72 697.88 722.27Q788.82 668.82 842.27 577.88Q895.72 486.95 895.72 380Z", "checkmark": "M457.2 146.8 897.2 584.8Q906.28 593.88 906.28 607.0Q906.28 620.11 897.2 629.19Q888.12 639.27 875.0 639.28Q861.88 639.28 851.8 629.2L411.94 191.34Q404.96 184.36 396.0 184.36Q387.04 184.37 380.06 191.34L147.2 422.19Q138.11 432.27 125.0 431.78Q111.89 431.28 102.81 422.2Q92.72 413.12 92.72 400.0Q92.73 386.89 102.81 377.8L335.8 146.81Q347.85 134.76 363.4 128.24Q378.95 121.72 396 121.72Q413.05 121.72 429.1 128.24Q445.16 134.76 457.2 146.8Z", "chevron_up": "M783.2 277.2 534.19 523.2Q520.1 537.27 500.49 537.27Q480.88 537.27 466.8 523.2L216.8 276.2Q207.72 267.11 207.72 254.0Q207.73 240.88 216.81 231.8Q226.89 222.72 240.0 222.72Q253.12 222.72 262.2 231.8L500 467.61L737.8 232.8Q747.89 222.72 760.5 222.72Q773.12 222.72 783.2 232.8Q792.28 241.89 792.28 255.0Q792.28 268.12 783.2 277.2Z", "arrowshape_turn_up_left": "M501.24 529.2V690Q501.24 712.07 489.2 730.13Q477.17 748.19 457.1 757.22Q437.04 766.25 415.97 763.24Q394.9 760.22 378.84 745.18L68.84 464.18Q55.8 452.14 48.28 435.6Q40.76 419.05 40.76 401Q40.76 382.95 48.28 366.4Q55.8 349.85 68.84 336.82L379.84 57.82Q396.88 43.77 417.46 40.26Q438.03 36.75 458.1 44.78Q478.16 54.81 489.7 72.37Q501.24 89.93 501.24 112V259.76H508.24Q589.72 259.76 665.18 230.76Q740.65 201.75 800.24 147.78Q859.82 93.81 895.78 19.89Q901.82 9.81 912.4 5.28Q922.98 0.74 934.06 3.77Q945.14 6.79 951.69 15.36Q958.24 23.92 958.24 35Q955.24 158.03 895.74 264.06Q836.25 370.09 733.25 439.62Q630.25 509.16 501.24 529.2ZM438.76 473.78 466.98 470.76Q553.75 461.78 635.55 422.43Q717.35 383.09 780.24 316.85Q843.14 250.62 872.21 163.94Q797.26 246.6 690.98 287.91Q584.7 329.22 467.98 321.24L438.76 319.22V112.51Q438.76 107.5 435.76 104.51Q432.76 101.52 428.26 101.54Q423.76 101.56 420.74 104.58L111.25 384.1Q103.29 391.07 103.29 401Q103.29 410.94 111.24 417.9L420.82 697.57Q424.85 701.59 430.81 700.1Q436.78 698.6 437.77 693.56Q438.76 692.54 438.76 689.54Z", "envelope": "M41.72 640V120Q41.72 88.92 57.26 62.36Q72.79 35.79 98.86 20.26Q124.93 4.72 156 4.72H844Q875.07 4.72 901.14 20.26Q927.21 35.79 942.74 62.36Q958.28 88.92 958.28 120V640V642.01Q958.28 673.08 942.74 699.14Q927.2 725.2 901.14 740.24Q875.07 755.28 844 755.28H156Q124.93 755.28 98.86 739.74Q72.79 724.21 57.26 697.64Q41.72 671.08 41.72 640ZM429.2 394.19 140.66 692.72H858.34L569.8 394.2Q550.85 375.24 524.93 368.76Q499.01 362.27 473.08 368.76Q447.16 375.24 429.2 394.19ZM104.28 120V636.31L383.8 349.8Q406.84 326.76 436.4 314.24Q465.95 301.72 500 301.72Q532.06 301.72 562.1 314.24Q592.15 326.76 615.2 349.8L895.72 637.31V120Q895.72 98.09 880.82 83.18Q865.91 68.28 844 68.28H156Q134.09 68.28 119.18 83.18Q104.28 98.09 104.28 120Z", "clock": "M500 678.81Q486.9 678.81 477.34 668.74Q467.77 658.67 467.77 645.58V381Q467.77 367.92 474.82 360.84L477.83 357.82L696.45 137.22Q706.51 127.16 719.61 127.16Q732.71 127.16 741.78 137.22Q751.84 147.3 751.84 160.39Q751.84 173.49 741.78 183.55L532.23 393.1V645.58Q532.23 658.67 522.66 668.74Q513.1 678.81 500 678.81ZM41.8 380Q41.8 254.95 103.33 149.9Q164.86 44.86 269.9 -16.67Q374.95 -78.2 500 -78.2Q624.06 -78.2 729.6 -16.67Q835.14 44.86 896.67 150.4Q958.2 255.94 958.2 380Q958.2 504.06 896.67 609.6Q835.14 715.14 729.6 776.67Q624.06 838.2 500 838.2Q374.95 838.2 269.9 776.67Q164.86 715.14 103.33 610.1Q41.8 505.05 41.8 380ZM106.35 380Q106.35 486.93 159.3 577.34Q212.24 667.76 302.66 720.7Q393.07 773.65 500 773.65Q606.93 773.65 697.34 720.7Q787.76 667.76 840.7 577.34Q893.65 486.93 893.65 380Q893.65 273.07 840.7 182.66Q787.76 92.24 697.34 39.3Q606.93 -13.65 500 -13.65Q393.07 -13.65 302.66 39.3Q212.24 92.24 159.3 182.66Q106.35 273.07 106.35 380Z", "square_and_pencil": "M429.96 291.77 504.92 333.74Q512.9 338.72 519.98 343.78L527.08 348.85L469.86 405.1L463.77 395.98Q460.76 391.98 459.24 389.46Q457.73 386.94 454.74 382.94L412.76 308.97Q409.73 303.9 411.75 298.84Q413.78 293.78 419.34 291.75Q424.9 289.73 429.96 291.77ZM875.96 818.17 500.95 443.17 496.94 439.16Q493.92 435.13 489.85 430.06L551.08 368.83Q556.14 371.91 564.18 379.94L939.18 754.94Q953.22 767.99 953.22 786.56Q953.22 805.12 939.18 818.17Q926.14 831.22 907.58 831.22Q889.02 831.22 875.96 818.17ZM255 -20.28H734Q776.08 -20.28 812.14 0.76Q848.2 21.8 869.24 57.86Q890.28 93.92 890.28 136V615Q890.28 627.95 889.29 634.95L827.72 573.39V559.39V137Q827.72 98.09 799.82 70.68Q771.92 43.28 734 43.28H255Q216.09 43.28 188.68 70.68Q161.28 98.09 161.28 137V615Q161.28 653.92 188.68 681.32Q216.09 708.72 255 708.72H683.34Q689.37 708.72 695.39 708.72L756.94 769.29Q741.01 771.28 734 771.28H255Q211.93 771.28 175.86 750.24Q139.8 729.2 118.76 693.14Q97.72 657.08 97.72 615V136Q97.72 93.92 118.76 57.86Q139.8 21.8 175.86 0.76Q211.93 -20.28 255 -20.28Z", "exclamationmark_triangle": "M936.24 176.14 617.24 720.14Q591.19 764.23 545.6 779.76Q500 795.3 453.91 779.27Q407.82 763.24 382.76 720.14L63.76 176.14Q37.7 132.06 46.72 83.96Q55.74 35.86 92.82 3.79Q129.9 -28.28 181 -28.28H819Q870.1 -28.28 907.18 3.79Q944.26 35.86 953.28 83.96Q962.3 132.06 936.24 176.14ZM562.76 688.86 882.76 143.86Q896.7 120.94 891.72 95.05Q886.74 69.15 866.82 52.22Q846.9 35.28 820 35.28H181Q154.1 35.28 133.68 51.72Q113.26 68.15 108.27 94.05Q103.29 119.95 117.24 144.86L437.24 688.86Q450.19 711.78 475.1 720.24Q500 728.7 524.41 720.24Q548.82 711.77 562.76 688.86ZM447.93 153.3Q447.93 131.28 462.95 116.26Q477.98 101.24 500 101.24Q522.02 101.24 537.05 116.26Q552.07 131.28 552.07 153.3Q552.07 175.34 537.05 190.36Q522.02 205.38 500 205.38Q477.98 205.38 462.95 190.36Q447.93 175.34 447.93 153.3ZM527.13 273.4 548.08 506.84Q551.08 538.9 525.54 551.92Q500 564.94 474.46 551.92Q448.92 538.9 451.92 506.84L472.87 273.4Q473.88 257.33 486.94 250.8Q500 244.27 513.06 250.8Q526.12 257.32 527.13 273.4Z", "folder": "M696 713.28H372.14Q362.1 731.28 343.07 741.78Q324.05 752.27 303.03 752.27H181.03Q142.97 752.27 110.91 733.24Q78.86 714.21 60.32 682.15Q41.78 650.1 41.78 612.03V148.03Q41.78 109.96 60.32 77.41Q78.86 44.86 110.91 26.32Q142.97 7.79 181.03 7.79H819.03Q857.1 7.79 889.15 26.33Q921.2 44.86 939.74 77.42Q958.27 109.97 958.27 148.03V444.03Q958.27 493.09 927.76 531.14Q897.24 569.18 850.2 580.23Q841.14 637.26 798.09 675.27Q755.04 713.28 696 713.28ZM445.17 592.13 410.31 649.89H696Q727.9 649.89 752.32 631.48Q776.74 613.07 784.75 583.2H461.03Q457.98 583.2 455.02 584.16Q452.07 585.12 449.63 587.1Q447.19 589.09 445.17 592.13ZM818.03 70.28H181.03Q149.1 70.28 126.69 93.19Q104.27 116.1 104.27 148.03V612.03Q104.27 643.96 126.69 666.38Q149.1 688.79 181.03 688.79H303.03Q307.97 688.81 312.42 686.33Q316.87 683.86 318.83 679.9L391.82 559.91Q401.86 541.86 420.92 531.32Q439.97 520.79 461.03 520.79H819.03Q850.96 520.79 873.38 498.38Q895.79 475.96 895.79 444.03L894.79 148.03Q894.79 116.11 872.38 93.2Q849.96 70.28 818.03 70.28Z", "person_2": "M582.14 511.13Q582.14 557.17 559.12 595.7Q536.1 634.24 497.57 656.76Q459.03 679.29 412.99 679.29Q366.95 679.29 328.41 656.76Q289.87 634.24 267.35 595.7Q244.82 557.17 244.82 511.13Q244.82 465.09 267.35 426.55Q289.87 388.01 328.41 365.48Q366.95 342.96 412.99 342.96Q459.03 342.96 497.57 365.48Q536.1 388.01 559.12 426.55Q582.14 465.09 582.14 511.13ZM518.82 511.13Q518.82 482.16 504.85 458.2Q490.87 434.23 466.42 419.76Q441.96 405.29 412.99 405.29Q370.03 405.29 339.09 436.23Q308.14 467.18 308.14 511.13Q308.14 540.1 322.12 564.56Q336.1 589.02 360.06 602.99Q384.02 616.97 412.99 616.97Q441.96 616.97 466.42 602.99Q490.87 589.02 504.85 564.56Q518.82 540.1 518.82 511.13ZM737.14 46.97Q737.14 119.01 693.19 180.04Q649.24 241.07 580.27 276.1Q511.3 311.13 441.24 311.13H385.74Q315.68 311.13 246.71 276.1Q177.74 241.07 133.78 180.04Q89.82 119.01 89.82 46.97Q89.82 9.9 115.87 -16.15Q141.92 -42.2 178.98 -42.2H646.99Q684.06 -42.2 710.6 -16.15Q737.14 9.9 737.14 46.97ZM673.83 46.97Q673.83 36.02 665.89 28.07Q657.94 20.13 646.99 20.13H178.98Q168.04 20.13 160.1 28.07Q152.15 36.02 152.15 46.97Q152.15 100.94 187.06 147.4Q221.98 193.86 276.37 221.34Q330.77 248.81 384.74 248.81H441.24Q495.22 248.81 549.61 221.34Q604.01 193.86 638.92 147.4Q673.83 100.94 673.83 46.97ZM585.9 371.89H615.22Q669.2 371.89 723.66 344.91Q778.12 317.94 813.09 271.47Q848.06 225.01 848.06 170.05Q848.06 159.1 840.12 151.15Q832.18 143.21 821.23 143.21H771.98Q783.1 114.98 788.09 80.89H821.23Q858.29 80.89 884.34 106.94Q910.39 132.98 910.39 170.05Q910.39 241.12 867.84 301.17Q825.3 361.22 758.23 396.73Q691.17 432.24 622.11 434.21Q615.1 417.16 606.08 401.14Q597.06 385.11 585.9 371.89ZM587.15 740.1Q616.12 740.1 640.08 726.12Q664.04 712.14 678.51 687.68Q692.98 663.22 692.98 635.25Q692.98 604.27 676.51 578.81Q660.03 553.34 633.09 540.39L633.1 536.38Q636.12 512.33 636.13 500.74Q636.14 489.16 632.12 473.09Q667.13 483.03 695.18 506.54Q723.22 530.06 739.27 563.62Q755.31 597.18 755.31 635.25Q755.31 680.3 732.29 718.83Q709.27 757.37 670.74 779.89Q632.2 802.42 586.16 802.42Q544.05 802.42 507.48 782.85Q470.9 763.29 447.98 730.25Q475.09 725.28 495.18 717.21Q504.21 713.19 512.24 709.15Q527.21 724.11 546.68 732.1Q566.16 740.1 587.15 740.1Z", "magnifyingglass": "M797.28 435Q797.28 531.07 749.24 612.64Q701.21 694.2 619.64 741.74Q538.08 789.28 442 789.28Q345.93 789.28 264.36 741.74Q182.8 694.2 135.26 612.64Q87.72 531.07 87.72 435Q87.72 338.93 135.26 257.36Q182.8 175.8 264.36 128.26Q345.93 80.72 442 80.72Q506.98 80.72 565.48 102.7Q623.97 124.67 671.98 164.63L857.8 -20.2Q866.89 -29.28 880.0 -29.28Q893.12 -29.28 902.2 -20.2Q911.28 -11.12 911.28 2.0Q911.28 15.12 902.2 24.2L716.37 210.02Q754.34 257.03 775.81 315.02Q797.28 373.01 797.28 435ZM442 726.72Q520.94 726.72 587.88 687.27Q654.82 647.82 694.27 580.88Q733.72 513.94 733.72 435Q733.72 356.06 694.27 289.12Q654.82 222.18 587.88 182.73Q520.94 143.28 442 143.28Q363.06 143.28 296.62 182.73Q230.18 222.18 190.73 289.12Q151.28 356.06 151.28 435Q151.28 513.94 190.73 580.88Q230.18 647.82 296.62 687.27Q363.06 726.72 442 726.72Z", "checkmark_circle": "M505.18 225.82 762.18 483.82Q771.26 492.9 771.26 506.0Q771.26 519.1 762.18 528.18Q753.1 537.26 740.0 537.26Q726.9 537.26 717.82 528.18L459.98 270.34Q454.98 265.34 447.01 265.34Q439.03 265.34 434.03 270.34L303.18 401.18Q294.1 410.26 281.0 410.26Q267.9 410.26 258.82 401.18Q249.74 392.1 249.74 379.0Q249.74 365.89 258.82 356.82L389.82 225.82Q400.86 213.79 415.9 207.77Q430.95 201.74 447 201.74Q463.05 201.74 478.1 207.76Q493.15 213.78 505.18 225.82ZM895.72 380Q895.72 273.05 842.27 182.12Q788.82 91.18 697.88 37.73Q606.95 -15.72 500 -15.72Q393.05 -15.72 302.12 37.73Q211.18 91.18 157.73 182.12Q104.28 273.05 104.28 380Q104.28 486.95 157.73 577.88Q211.18 668.82 302.12 722.27Q393.05 775.72 500 775.72Q606.95 775.72 697.88 722.27Q788.82 668.82 842.27 577.88Q895.72 486.95 895.72 380ZM41.72 380Q41.72 255.92 103.26 150.36Q164.8 44.8 270.36 -16.74Q375.92 -78.28 500 -78.28Q624.08 -78.28 729.64 -16.74Q835.2 44.8 896.74 150.36Q958.28 255.92 958.28 380Q958.28 504.08 896.74 609.64Q835.2 715.2 729.64 776.74Q624.08 838.28 500 838.28Q375.92 838.28 270.36 776.74Q164.8 715.2 103.26 609.64Q41.72 504.08 41.72 380Z", "paperclip": "M515.31 -0.28 883.31 366.72Q892.39 375.8 892.39 388.92Q892.39 402.03 883.31 411.12Q874.23 420.2 861.12 420.2Q848 420.2 837.92 411.12L469.91 44.12Q445.95 20.17 417.01 10.7Q388.07 1.24 362.06 3.22Q322.11 3.22 284.64 19.72Q247.17 36.22 219.2 65.2Q186.24 97.16 175.25 142.58Q164.26 188 176.75 233.92Q189.23 279.83 222.2 312.8L637.2 728.8Q652.16 743.77 672.6 751.24Q693.03 758.72 715.99 757.72Q738.96 756.72 759.9 748.24Q780.83 739.77 796.8 723.8Q817.76 701.85 825.26 672.92Q832.75 643.99 825.77 615.06Q818.78 586.14 797.82 565.18L406.88 173.23Q398.92 165.27 381.03 167.75Q363.14 170.22 352.2 181.17Q342.26 191.1 342.27 207.49Q342.27 223.87 352.22 233.82L683.2 564.8Q692.29 573.89 692.3 587.0Q692.3 600.1 683.22 610.18Q674.14 619.26 661.02 619.26Q647.9 619.26 638.82 610.18L307.82 278.18Q288.78 259.14 282.75 233.06Q276.73 206.98 283.25 180.91Q289.77 154.83 307.82 136.78Q325.87 118.73 352.44 109.71Q379.02 100.69 406.09 105.2Q433.16 109.71 452.22 128.78L843.22 520.78Q876.27 553.83 887.78 598.91Q899.3 643.98 887.27 689.56Q875.25 735.14 842.2 768.2Q818.16 792.24 785.61 805.76Q753.06 819.29 718.01 821.28Q681.96 822.28 649.4 809.76Q616.85 797.24 592.8 773.2L176.8 358.2Q131.74 312.15 115.23 250.08Q98.71 188.01 114.23 126.44Q129.74 64.86 173.8 20.81Q209.85 -16.25 260.91 -38.3Q311.97 -60.34 364.01 -60.34Q408.11 -60.34 447.17 -44.85Q486.22 -29.36 515.31 -0.28Z", "arrow_left": "M181.67 411.28 469.2 699.8Q478.28 708.89 478.28 722.0Q478.28 735.12 469.2 744.2Q460.12 753.28 447.0 753.28Q433.89 753.28 424.8 744.2L106.8 426.2Q97.77 417.17 93.24 405.62Q88.72 394.06 88.72 380Q88.72 366.94 93.24 355.38Q97.77 343.83 106.8 334.8L425.79 16.81Q433.88 6.72 448.0 6.72Q462.12 6.72 470.21 16.81Q479.28 25.9 479.28 39.01Q479.28 52.12 470.2 61.2L185.67 348.72H880Q893.11 348.72 902.2 357.8Q911.28 366.89 911.28 380Q911.28 393.11 902.2 402.2Q893.11 411.28 880 411.28Z", "person": "M695.24 619.16Q695.24 672.22 668.71 717.28Q642.18 762.34 597.62 788.87Q553.06 815.4 500 815.4Q445.94 815.4 400.88 788.87Q355.82 762.34 329.79 717.28Q303.76 672.22 303.76 619.16Q303.76 566.1 329.79 521.04Q355.82 475.98 400.88 449.45Q445.94 422.92 500 422.92Q553.06 422.92 597.62 449.45Q642.18 475.98 668.71 521.04Q695.24 566.1 695.24 619.16ZM632.76 619.16Q632.76 583.21 614.8 552.76Q596.84 522.32 566.4 504.36Q535.95 486.4 500 486.4Q464.04 486.4 433.1 504.36Q402.16 522.32 384.2 552.76Q366.24 583.21 366.24 619.16Q366.24 655.12 384.2 686.06Q402.16 717 433.1 734.96Q464.04 752.92 500 752.92Q535.95 752.92 566.4 734.96Q596.84 717 614.8 686.06Q632.76 655.12 632.76 619.16ZM882.24 61.92Q882.24 146.99 830.2 218.55Q778.17 290.1 697.11 331.63Q616.06 373.16 533 373.16H466Q382.94 373.16 301.89 331.63Q220.83 290.1 169.3 218.55Q117.76 146.99 117.76 61.92Q117.76 33.86 131.29 10.8Q144.82 -12.26 167.88 -25.79Q190.94 -39.32 218 -39.32H781Q809.06 -39.32 832.12 -25.79Q855.18 -12.26 868.71 10.8Q882.24 33.86 882.24 61.92ZM818.76 61.92Q818.76 45.99 807.84 34.58Q796.92 23.16 781 23.16H219Q203.07 23.16 191.66 34.58Q180.24 45.99 180.24 61.92Q180.24 128.86 223.2 185.81Q266.15 242.75 333.1 276.22Q400.04 309.68 467 309.68H533Q599.96 309.68 666.4 276.22Q732.85 242.75 775.8 185.81Q818.76 128.86 818.76 61.92Z", "funnel": "M600.44 -3.04V0.98V336.89L898.21 659.81Q915.26 678.88 919.28 703.46Q923.3 728.04 913.26 752.11Q903.22 776.18 882.15 789.73Q861.08 803.28 835 803.28H165Q138.91 803.28 117.84 789.23Q96.78 775.18 86.74 752.11Q76.7 729.05 80.72 703.96Q84.74 678.88 101.79 659.81L398.56 336.89V111.08Q398.56 100.01 403.08 89.46Q407.6 78.9 415.65 71.87L526.97 -31.22Q536.05 -40.26 550.13 -42.79Q564.21 -45.31 574.29 -39.26Q585.35 -35.22 591.9 -25.17Q598.44 -15.11 600.44 -3.04ZM461.12 362.11 148.4 701.88Q142.41 709.86 142.4 718.83Q142.39 727.79 148.86 734.26Q155.33 740.72 165.3 740.72H834.68Q844.64 740.72 850.62 734.26Q856.59 727.79 857.09 718.34Q857.58 708.9 851.61 701.93L537.88 362.11V44.41L462.12 115.14Z", "doc_plaintext_and_pencil": "M247 -79.28H746Q780.08 -79.28 809.14 -62.24Q838.2 -45.21 854.74 -16.64Q871.28 11.93 871.28 46V257.94L808.72 195.39V46Q808.72 20.09 790.32 2.18Q771.92 -15.72 746 -15.72H247Q221.08 -15.72 202.68 2.18Q184.28 20.09 184.28 46V713Q184.28 738.92 202.68 757.32Q221.08 775.72 247 775.72H746Q771.92 775.72 790.32 757.32Q808.72 738.92 808.72 713V461.06L871.28 523.57V713Q871.28 747.07 854.74 775.64Q838.2 804.21 809.14 821.24Q780.08 838.28 746 838.28H247Q212.92 838.28 183.86 821.24Q154.8 804.21 138.26 775.64Q121.72 747.07 121.72 713V46Q121.72 11.93 138.26 -16.64Q154.8 -45.21 183.86 -62.24Q212.92 -79.28 247 -79.28ZM558.08 61.86 633.07 103.86Q641.1 107.87 655.25 117.98L597.99 175.23Q592.98 167.26 586.9 159.14L582.86 153.09L540.86 79.08Q537.82 74.01 539.85 68.44Q541.88 62.88 547.45 60.85Q553.02 58.82 558.08 61.86ZM915.89 498.11 629.12 213.34Q623.02 207.25 617.02 200.21L680.23 138.01Q682.3 140.06 684.35 142.12Q686.36 144.13 688.36 146.13Q690.36 148.13 692.36 150.13L980.11 434.89Q993.16 448.93 993.16 467.0Q993.16 485.06 980.11 498.11Q967.06 512.15 948.0 512.15Q928.94 512.15 915.89 498.11ZM714.11 580Q714.11 593.1 705.05 602.17Q695.99 611.24 682.91 611.24H310.14Q297.06 611.24 288.0 602.17Q278.94 593.1 278.94 580Q278.94 566.9 288.0 557.83Q297.06 548.76 310.14 548.76H682.91Q695.99 548.76 705.05 557.83Q714.11 566.9 714.11 580ZM589.09 407Q589.09 420.1 580.03 429.17Q570.97 438.24 557.89 438.24H310.14Q297.06 438.24 288.0 429.17Q278.94 420.1 278.94 407Q278.94 393.9 288.0 384.33Q297.06 374.76 310.14 374.76H557.89Q570.96 374.76 580.02 384.33Q589.09 393.9 589.09 407Z", "download": "M500 141.72Q513.05 141.72 524.6 146.24Q536.16 150.77 546.19 159.8L741.19 355.8L743.22 357.82Q751.29 367.9 750.78 380.01Q750.28 392.12 741.2 400.2Q733.12 408.28 721.02 408.78Q708.91 409.29 698.83 402.22L696.81 400.2L531.28 237.66V760Q531.28 773.11 522.2 782.2Q513.11 791.28 500 791.28Q486.89 791.28 477.8 782.2Q468.72 773.11 468.72 760V235.67L303.2 400.19Q295.12 409.28 282.0 409.28Q268.89 409.28 259.81 400.2Q249.72 391.12 249.72 378.0Q249.72 364.89 259.81 355.8L453.81 159.8Q463.84 150.77 475.4 146.24Q486.95 141.72 500 141.72ZM854.72 212V125Q854.72 87.08 827.32 59.68Q799.91 32.28 761 32.28H239Q201.08 32.28 173.18 59.68Q145.28 87.09 145.28 125V211Q145.28 224.11 136.2 233.2Q127.11 242.28 114 242.28Q100.89 242.28 91.8 233.2Q82.72 224.11 82.72 211V125Q82.72 82.92 103.76 46.86Q124.8 10.8 160.86 -10.24Q196.92 -31.28 239 -31.28H761Q804.07 -31.28 840.14 -10.24Q876.2 10.8 897.24 46.86Q918.28 82.92 918.28 125V212Q918.28 225.11 908.7 234.2Q899.11 243.28 886 243.28Q872.89 243.28 863.8 234.2Q854.72 225.11 854.72 212Z", "info_circle": "M958.28 380Q958.28 504.08 896.74 609.64Q835.2 715.2 729.64 776.74Q624.08 838.28 500 838.28Q375.92 838.28 270.36 776.24Q164.8 714.21 103.26 609.14Q41.72 504.07 41.72 380Q41.72 255.93 103.26 150.86Q164.8 45.79 270.36 -16.24Q375.92 -78.28 500 -78.28Q624.08 -78.28 729.64 -16.74Q835.2 44.8 896.74 150.36Q958.28 255.92 958.28 380ZM500.0 775.72Q606.95 775.72 697.88 722.27Q788.82 668.82 842.27 577.88Q895.72 486.95 895.72 380Q895.72 273.05 842.27 182.12Q788.82 91.18 697.88 37.73Q606.95 -15.72 500.0 -15.72Q392.06 -15.72 301.12 37.73Q210.19 91.18 157.24 182.12Q104.28 273.05 104.28 380Q104.28 486.95 157.24 577.88Q210.19 668.82 301.12 722.27Q392.06 775.72 500.0 775.72ZM500 534.76Q522.1 534.76 537.17 550.33Q552.24 565.9 552.24 587.0Q552.24 609.1 537.17 624.67Q522.1 640.24 500 640.24Q477.9 640.24 462.83 624.67Q447.76 609.1 447.76 587.0Q447.76 565.9 462.83 550.33Q477.9 534.76 500 534.76ZM500.0 120.76Q517.1 120.76 529.67 133.33Q542.24 145.9 542.24 163V443.62Q542.24 460.72 529.67 472.79Q517.1 484.86 500.0 484.86Q482.9 484.86 470.33 472.79Q457.76 460.72 457.76 443.62V163Q457.76 145.9 470.33 133.33Q482.9 120.76 500.0 120.76Z", "flag": "M755.8 816.19Q723.82 781.22 658.91 761.25Q593.99 741.29 485.06 767.27Q327.98 803.3 231.91 771.26Q211.01 764.3 193.08 755.34Q175.14 746.38 162.18 735.44L154.23 769.21Q151.2 781.26 140.64 788.29Q130.08 795.31 116.94 793.27Q103.82 789.25 97.26 778.65Q90.7 768.06 92.73 754.94L274.73 -43.06Q277.75 -55.17 289.34 -62.23Q300.92 -69.3 313.06 -66.27Q325.18 -63.26 332.24 -52.65Q339.3 -42.05 336.27 -28.94L178.31 665.91Q185.32 674.89 204.75 688.83Q224.18 702.77 250.09 711.74Q329.02 737.71 468.94 706.73Q571.83 682.75 644.31 696.2Q716.79 709.65 765.82 742.58L839.7 444.06Q829.7 423.14 799.3 408.21Q768.9 393.28 739.98 391.28Q686.99 385.28 648.01 387.78Q609.03 390.27 559.06 401.27L537.06 406.27Q471.05 421.27 440.02 424.78Q408.99 428.28 367.96 422.28Q337.92 418.27 295.87 402.24Q253.82 386.22 231.69 372.13L246.78 304.7Q267.94 321.73 314.95 338.73Q361.96 355.74 384.94 359.73Q413.94 364.72 438.45 362.22Q462.97 359.72 522.93 344.73Q566.94 333.73 625.47 327.22Q684.01 320.72 747.03 327.72Q798.12 333.73 840.7 360.29Q883.27 386.86 908.3 436.97L817.27 797.06Q815.25 813.16 804.67 821.22Q794.09 829.29 780.48 828.28Q766.88 827.27 755.8 816.19Z", "dot_grid_2x2": "M666.72 609.0Q666.72 578.89 687.8 557.3Q708.89 535.72 740.0 535.72Q770.11 535.72 791.7 557.3Q813.28 578.88 813.28 609Q813.28 640.11 791.7 661.2Q770.12 682.28 740 682.28Q708.89 682.28 687.8 661.2Q666.72 640.11 666.72 609.0ZM187.72 609.0Q187.72 578.89 208.8 557.3Q229.89 535.72 260 535.72Q290.11 535.72 311.7 557.3Q333.28 578.88 333.28 609Q333.28 640.11 311.7 661.2Q290.12 682.28 260 682.28Q229.89 682.28 208.8 661.2Q187.72 640.11 187.72 609.0ZM666.72 151Q666.72 120.88 687.8 99.3Q708.89 77.72 740.0 77.72Q770.11 77.72 791.7 99.3Q813.28 120.88 813.28 151Q813.28 181.12 791.7 202.7Q770.12 224.28 740 224.28Q708.89 224.28 687.8 202.7Q666.72 181.12 666.72 151ZM187.72 151Q187.72 120.88 208.8 99.3Q229.89 77.72 260 77.72Q290.11 77.72 311.7 99.3Q333.28 120.88 333.28 151Q333.28 181.12 311.7 202.7Q290.12 224.28 260 224.28Q229.89 224.28 208.8 202.7Q187.72 181.12 187.72 151Z", "minus_circle": "M218.72 380Q218.72 366.88 227.8 357.8Q236.88 348.72 250 348.72H750Q764.11 348.72 772.7 357.8Q781.28 366.88 781.28 380Q781.28 394.11 772.7 402.7Q764.11 411.28 750 411.28H250Q236.88 411.28 227.8 402.7Q218.72 394.11 218.72 380ZM41.72 380Q41.72 255.92 103.26 150.36Q164.8 44.8 270.36 -16.74Q375.92 -78.28 500 -78.28Q624.08 -78.28 729.64 -16.74Q835.2 44.8 896.74 150.36Q958.28 255.92 958.28 380Q958.28 504.08 896.74 609.64Q835.2 715.2 729.64 776.74Q624.08 838.28 500 838.28Q375.92 838.28 270.36 776.74Q164.8 715.2 103.26 609.64Q41.72 504.08 41.72 380ZM500 775.72Q606.95 775.72 697.88 723.76Q788.82 671.81 842.27 580.88Q895.72 489.94 895.72 380Q895.72 268.06 841.77 177.62Q787.82 87.18 696.88 35.73Q605.95 -15.72 500 -15.72Q389.06 -15.72 298.62 38.23Q208.18 92.18 156.23 182.62Q104.28 273.06 104.28 380Q104.28 487.94 156.73 578.38Q209.18 668.82 299.62 722.27Q390.06 775.72 500 775.72Z", "open_sidebar": "M916.24 660Q916.24 673.1 907.17 682.17Q898.1 691.24 885 691.24H115Q101.9 691.24 92.83 682.17Q83.76 673.1 83.76 660Q83.76 646.9 92.83 637.83Q101.9 628.76 115 628.76H885Q898.1 628.76 907.17 637.83Q916.24 646.9 916.24 660ZM625.24 382Q625.24 395.1 616.17 404.17Q607.1 413.24 594 413.24H115Q101.9 413.24 92.83 404.17Q83.76 395.1 83.76 382Q83.76 368.9 92.83 359.33Q101.9 349.76 115 349.76H594Q607.1 349.76 616.17 359.33Q625.24 368.9 625.24 382ZM916.24 100Q916.24 113.1 907.17 122.67Q898.1 132.24 885 132.24H115Q101.9 132.24 92.83 122.67Q83.76 113.1 83.76 100Q83.76 86.9 92.83 77.83Q101.9 68.76 115 68.76H885Q898.1 68.76 907.17 77.83Q916.24 86.9 916.24 100ZM910.24 298V490Q910.24 501.1 903.68 508.16Q897.11 515.23 887.02 516.24Q876.93 517.26 868.86 511.19L741.85 415.19Q731.76 407.12 731.76 394.0Q731.76 380.88 741.85 372.81L868.86 276.81Q876.93 270.74 887.02 271.76Q897.11 272.77 903.68 279.84Q910.24 286.9 910.24 298Z", "chevron_down": "M533.2 241.8 772.2 477.8Q781.28 486.89 781.28 500.0Q781.28 513.12 772.2 523.19Q763.12 532.28 750.0 532.28Q736.89 532.28 726.81 523.2L500 297.39L272.2 523.2Q263.11 532.28 250.0 532.28Q236.88 532.27 227.8 523.19Q218.72 513.12 218.72 500.0Q218.72 486.89 227.8 477.8L466.8 241.8Q480.9 227.72 500 227.72Q519.1 227.72 533.2 241.8Z", "arrowshape_turn_up_right": "M64.94 3.77Q76.02 0.74 86.6 5.28Q97.18 9.81 103.22 19.89Q139.18 93.81 198.76 147.78Q258.35 201.75 333.82 230.76Q409.28 259.76 490.76 259.76H497.76V112Q497.76 89.93 509.3 72.37Q520.84 54.81 540.9 44.78Q560.97 36.75 581.54 40.26Q602.12 43.77 619.16 57.82L930.16 336.82Q943.2 349.85 950.72 366.4Q958.24 382.95 958.24 401Q958.24 419.05 950.72 435.6Q943.2 452.14 930.16 464.18L620.16 745.18Q604.1 760.22 583.03 763.24Q561.96 766.25 541.9 757.22Q521.83 748.19 509.8 730.13Q497.76 712.07 497.76 690V529.2Q368.75 509.16 265.75 439.62Q162.75 370.09 103.26 264.06Q43.76 158.03 40.76 35Q40.76 23.92 47.31 15.36Q53.86 6.79 64.94 3.77ZM561.23 693.56Q562.22 698.6 568.19 700.1Q574.15 701.59 578.18 697.57L887.76 417.9Q895.71 410.94 895.71 401Q895.71 391.07 887.75 384.1L578.26 104.58Q575.24 101.56 570.74 101.54Q566.24 101.52 563.24 104.51Q560.24 107.5 560.24 112.51V319.22L531.02 321.24Q414.3 329.22 308.02 287.91Q201.74 246.6 126.79 163.94Q155.86 250.62 218.76 316.85Q281.65 383.09 363.45 422.43Q445.25 461.78 532.02 470.76L560.24 473.78V689.54Q560.24 692.54 561.23 693.56Z", "plus": "M531.28 411.28V755Q531.28 768.11 522.2 777.2Q513.11 786.28 500 786.28Q486.89 786.28 477.8 777.2Q468.72 768.11 468.72 755V411.28H125Q111.89 411.28 102.8 402.2Q93.72 393.11 93.72 380Q93.72 366.89 102.8 357.8Q111.89 348.72 125 348.72H468.72V5Q468.72 -8.11 477.8 -17.2Q486.89 -26.28 500 -26.28Q513.11 -26.28 522.2 -17.2Q531.28 -8.11 531.28 5V348.72H875Q888.11 348.72 897.2 357.8Q906.28 366.89 906.28 380Q906.28 393.11 897.2 402.2Q888.11 411.28 875 411.28Z", "close_sidebar": "M916.24 660Q916.24 673.1 907.17 682.17Q898.1 691.24 885 691.24H115Q101.9 691.24 92.83 682.17Q83.76 673.1 83.76 660Q83.76 646.9 92.83 637.83Q101.9 628.76 115 628.76H885Q898.1 628.76 907.17 637.83Q916.24 646.9 916.24 660ZM625.24 382Q625.24 395.1 616.17 404.17Q607.1 413.24 594 413.24H115Q101.9 413.24 92.83 404.17Q83.76 395.1 83.76 382Q83.76 368.9 92.83 359.33Q101.9 349.76 115 349.76H594Q607.1 349.76 616.17 359.33Q625.24 368.9 625.24 382ZM916.24 100Q916.24 113.1 907.17 122.67Q898.1 132.24 885 132.24H115Q101.9 132.24 92.83 122.67Q83.76 113.1 83.76 100Q83.76 86.9 92.83 77.83Q101.9 68.76 115 68.76H885Q898.1 68.76 907.17 77.83Q916.24 86.9 916.24 100ZM900.14 415.19 774.14 511.19Q766.07 517.26 755.98 516.24Q745.89 515.23 738.82 508.16Q731.76 501.1 731.76 490V298Q731.76 286.9 738.82 279.84Q745.89 272.77 755.98 271.76Q766.07 270.74 774.14 276.81L900.14 372.81Q911.24 380.89 911.24 394.0Q911.24 407.11 900.14 415.19Z", "text_and_arrow_down": "M726.28 73Q726.28 86.11 717.2 95.2Q708.11 104.28 695 104.28H400Q386.89 104.28 377.3 95.2Q367.72 86.11 367.72 73Q367.72 59.89 377.3 50.8Q386.89 41.72 400 41.72H695Q708.11 41.72 717.2 50.8Q726.28 59.89 726.28 73ZM838.28 380Q838.28 393.11 829.2 402.2Q820.11 411.28 807 411.28H399Q385.89 411.28 376.8 402.2Q367.72 393.11 367.72 380Q367.72 366.89 376.8 357.8Q385.89 348.72 399 348.72H807Q820.11 348.72 829.2 357.8Q838.28 366.89 838.28 380ZM953.28 687Q953.28 700.11 944.2 709.2Q935.11 718.28 922 718.28H399Q385.89 718.28 376.8 709.2Q367.72 700.11 367.72 687Q367.72 673.89 376.8 664.3Q385.89 654.72 399 654.72H922Q935.11 654.72 944.2 664.3Q953.28 673.89 953.28 687ZM182.72 755V175.28H81Q65.88 175.28 56.3 165.2Q46.72 155.11 46.22 141.5Q45.72 127.88 56.8 116.8L192.81 -19.2Q203.89 -29.28 217.5 -28.78Q231.12 -28.28 241.2 -19.2Q251.28 -10.11 251.28 5V755Q251.28 769.12 241.2 779.2Q231.12 789.28 217 789.28Q202.89 789.28 192.8 779.2Q182.72 769.12 182.72 755Z", "gearshape": "M624.76 379Q624.76 345.05 608.3 316.6Q591.84 288.16 563.4 271.7Q534.95 255.24 500 255.24Q466.05 255.24 437.11 272.2Q408.17 289.16 391.7 318.1Q375.24 347.04 375.24 381Q375.24 414.95 392.2 443.4Q409.17 471.84 438.11 488.3Q467.05 504.76 501 504.76Q534.95 504.76 563.39 487.8Q591.83 470.84 608.3 441.9Q624.76 412.96 624.76 379ZM312.8 381Q312.8 329.94 337.83 286.4Q362.86 242.86 405.9 217.33Q448.94 191.8 500 191.8Q551.06 191.8 594.1 216.83Q637.15 241.86 662.68 284.9Q688.2 327.94 688.2 379Q688.2 430.06 663.17 473.1Q638.14 516.14 595.6 541.67Q553.05 567.2 502 567.2Q450.94 567.2 407.4 542.17Q363.86 517.14 338.33 474.6Q312.8 432.05 312.8 381ZM624.22 -26.1 658.18 52.83 666.16 56.82Q684.1 67.78 702.06 78.75L787.97 67.76Q808.04 65.75 825.1 74.28Q842.17 82.82 852.21 99.88L918.21 213.88Q928.24 230.94 926.74 250.02Q925.24 269.09 914.19 285.14L862.24 355.08V403.92L914.19 473.86Q926.23 489.91 927.24 508.99Q928.24 528.06 918.21 545.12L852.21 660.12Q843.18 676.18 826.11 685.21Q809.04 694.24 788.98 692.24L702.06 681.25Q684.1 694.21 661.18 705.18L626.22 787.1Q618.2 804.16 602.14 815.2Q586.07 826.24 567 826.24H435Q415.93 826.24 399.36 815.2Q382.8 804.17 374.78 787.1L339.82 705.18L329.85 699.19Q321.86 695.2 314.4 691.22Q306.94 687.23 299.94 682.25L212.03 692.24Q192.96 695.25 175.39 686.71Q157.82 678.18 147.79 661.12L81.79 546.12Q71.76 530.06 73.26 510.48Q74.76 490.91 85.81 474.86L138.76 403.92V358.08L85.81 287.14Q73.77 271.09 72.76 252.01Q71.76 232.94 81.79 215.88L146.79 101.88Q156.82 84.82 173.89 76.28Q190.96 67.75 211.02 69.76L296.94 79.75Q324.82 61.83 338.82 54.82L373.78 -25.1Q380.81 -43.16 396.87 -53.7Q412.93 -64.24 433 -64.24H565Q584.07 -64.24 600.14 -53.7Q616.2 -43.17 624.22 -26.1ZM295.01 144.24 200.13 134.26 134.29 250.98 191.19 326.86Q200.24 340.93 200.24 355.01Q199.24 367.01 199.24 382.0Q199.24 397 200.24 408.98Q200.24 425.06 191.2 438.14L134.29 516.02L202.13 631.74L297.98 619.76Q307.02 618.76 314.57 620.77Q322.12 622.78 328.14 626.81Q346.15 639.81 372.1 651.78Q387.18 659.82 393.22 673.9L433.15 763.76L566.84 762.76L604.78 673.91Q609.82 660.82 625.9 651.78Q647.86 641.81 670.86 625.8Q685.94 615.75 701.03 618.76L796.87 628.74L862.71 512.02L806.82 437.15Q795.75 425.07 797.76 407.98Q798.76 394.99 798.76 379.5Q798.76 364.01 797.76 352.02Q796.74 335.94 806.81 322.86L862.71 246.98L794.87 131.26L702.03 142.24Q693.99 143.25 685.94 141.73Q677.9 140.22 671.86 135.19Q649.91 119.23 624.9 108.22Q617.86 104.21 611.83 98.67Q605.8 93.14 602.78 86.1L564.84 -0.76L431.16 0.24L394.22 87.1Q387.18 102.18 373.1 109.22Q353.07 118.23 327.14 135.2Q316.08 143.24 302 143.24Z", "trash": "M403.29 673.98Q403.29 700.92 416.74 724.34Q430.19 747.77 453.62 761.22Q477.04 774.67 503.98 774.67Q530.91 774.67 554.34 761.22Q577.76 747.77 591.21 724.34Q604.66 700.92 604.66 673.98Q604.66 660.86 613.76 651.77Q622.85 642.68 635.97 642.68H874.96Q888.08 642.68 897.17 651.77Q906.26 660.86 906.26 673.98Q906.26 687.11 897.17 696.2Q888.08 705.3 874.96 705.3H663.21Q653.13 761.31 608.07 798.8Q563.01 836.3 502.98 836.3Q443.94 836.3 399.38 798.8Q354.83 761.31 343.75 705.3H123.99Q110.87 705.3 101.78 696.2Q92.69 687.11 92.69 673.98Q92.69 660.86 101.78 651.77Q110.87 642.68 123.99 642.68H372.98Q385.1 642.68 394.2 651.77Q403.29 660.86 403.29 673.98ZM609.26 154 619.26 460.82Q620.26 473.93 610.7 483.5Q601.13 493.08 588.02 494.08Q575.92 494.08 566.85 485.51Q557.78 476.94 557.76 463.84L545.77 157.02Q544.77 143.9 554.34 134.33Q563.9 124.76 577.01 123.76Q590.1 123.76 599.18 132.33Q608.26 140.9 609.26 154ZM455.18 157.02 442.19 463.84Q442.18 476.94 433.61 485.51Q425.03 494.08 410.93 494.08Q397.82 493.08 388.76 483.5Q379.69 473.92 380.69 460.82L391.69 154Q393.68 140.9 402.26 132.33Q410.84 123.76 423.94 123.76Q437.05 124.76 446.62 134.34Q456.18 143.91 455.18 157.02ZM673.97 -13.67H325.98Q304.07 -13.67 287.68 0.73Q271.29 15.14 269.3 38.04L226.3 587.73H164.68L207.68 31.99Q209.69 0.92 226.23 -23.65Q242.77 -48.22 268.84 -62.26Q294.91 -76.3 325.98 -76.3H673.97Q705.04 -76.3 730.62 -62.26Q756.19 -48.22 772.73 -23.65Q789.27 0.92 792.27 31.99L834.27 587.73H772.65L730.66 38.04Q727.67 15.14 711.78 0.74Q695.88 -13.67 673.97 -13.67Z", "envelope_open_fill": "M391.83 205.83 148.18 449.49Q139.1 458.56 139.1 471.66Q139.1 484.76 148.18 493.82Q157.24 502.9 170.34 502.9Q183.44 502.9 192.51 493.82L436.17 250.17Q462.12 224.22 500 224.22Q537.89 224.22 563.83 250.17L807.51 493.85Q816.58 502.92 829.68 502.92Q842.78 502.92 851.85 493.85Q860.92 484.78 860.92 471.68Q860.92 458.58 851.85 449.51L608.17 205.83Q586.14 183.8 558.09 172.28Q530.04 160.76 500 160.76Q469.96 160.76 441.91 172.28Q413.86 183.8 391.83 205.83ZM404.82 778.22 104.84 542.23Q80.78 527.2 66.25 501.64Q51.72 476.07 51.72 447V61Q51.72 30.92 67.26 4.86Q82.79 -21.2 108.86 -36.74Q134.92 -52.27 165 -52.27H835Q866.07 -52.27 892.14 -36.74Q918.2 -21.2 933.24 4.36Q948.28 29.93 948.28 61V447Q948.28 477.06 934.25 502.13Q920.22 527.19 896.16 542.23L595.18 778.22Q553.1 812.27 500 812.27Q446.91 812.27 404.82 778.22Z", "envelope_fill": "M384.82 349.83 120.23 623.42Q110.16 632.48 110.66 645.58Q111.16 658.69 120.23 667.76Q130.3 676.82 143.4 676.82Q156.5 676.82 165.57 667.75L430.18 394.17Q448.14 375.21 474.07 368.72Q500 362.23 525.93 368.72Q551.86 375.21 569.82 394.17L834.44 667.76Q843.5 676.83 856.6 676.83Q869.7 676.83 878.78 667.77Q888.85 658.7 888.85 645.6Q888.85 632.5 879.78 623.42L615.18 349.83Q593.14 326.79 562.6 314.28Q532.06 301.76 500 301.76Q466.95 301.76 436.91 314.28Q406.86 326.79 384.82 349.83ZM41.72 640V120Q41.72 88.92 57.26 62.36Q72.79 35.79 98.86 20.26Q124.93 4.72 156 4.72H844Q875.07 4.72 901.14 20.26Q927.21 35.79 942.74 62.36Q958.28 88.92 958.28 120V640Q958.28 671.08 942.74 697.64Q927.21 724.21 901.14 739.74Q875.07 755.28 844 755.28H156Q124.93 755.28 98.86 739.74Q72.79 724.21 57.26 697.64Q41.72 671.08 41.72 640Z", "xmark": "M824.2 704.19Q815.12 714.28 802.0 714.28Q788.89 714.28 779.8 704.19L500 424.39L220.2 704.19Q211.12 714.28 198.0 714.28Q184.88 714.28 174.8 704.19Q166.72 695.11 166.72 682.5Q166.72 669.89 174.79 659.81L455.6 380L174.79 101.19Q166.71 91.11 166.72 78.0Q166.72 64.88 174.81 55.8Q184.89 47.72 198.0 47.22Q211.12 46.72 220.2 55.8L500 335.61L779.8 55.8Q788.89 46.72 802.0 46.72Q815.12 46.72 824.2 55.8Q833.28 64.89 833.28 78.0Q833.28 91.12 824.2 101.19L544.4 380L824.2 659.81Q833.28 669.89 833.28 682.5Q833.28 695.11 824.2 704.19Z", "chevron_right": "M161.2 129.81 381.2 352.8 385.22 356.82Q394.28 368.91 394.28 385Q394.28 405.13 381.19 417.2L161.2 641.2Q152.12 650.28 139.0 650.28Q125.89 650.28 116.8 641.2Q108.73 633.12 108.22 621.01Q107.71 608.9 114.78 598.82L116.8 596.8L325.61 385L115.8 174.2Q106.72 165.12 106.72 152.0Q106.73 138.87 115.82 129.79Q127.9 119.72 140.01 119.72Q152.12 119.73 161.2 129.81Z", "folder_badge_arrow_left": "M693.02 714.27H372.14Q362.1 731.28 343.07 741.78Q324.05 752.27 304.02 752.27H182.02Q143.96 752.27 111.9 733.24Q79.85 714.21 60.82 682.15Q41.78 650.1 41.78 612.03V148.03Q41.78 109.96 60.82 77.41Q79.85 44.86 111.9 26.32Q143.96 7.79 182.02 7.79H647.94L635.86 18.86Q613.68 41.04 597.66 71.27H182.02Q150.1 71.27 127.68 93.69Q105.26 116.1 105.26 148.03V612.03Q105.26 643.96 127.68 666.38Q150.1 688.79 182.02 688.79H304.02Q308.96 688.81 312.92 686.83Q316.87 684.85 319.82 679.9L392.82 559.91Q403.84 541.86 421.9 531.32Q439.97 520.79 462.02 520.79H820.02Q851.95 520.79 874.37 498.38Q896.78 475.96 896.78 444.03V370.39Q924.05 356.36 949.19 331.2L959.26 321.11V444.03Q959.26 495.07 927.26 533.12Q895.26 571.17 846.23 581.22Q838.17 638.26 794.62 676.26Q751.07 714.27 693.02 714.27ZM446.16 593.12 410.31 651.87H693.02Q723.93 651.87 748.84 632.97Q773.76 614.06 781.78 584.19H462.02Q452.11 584.19 446.16 593.12ZM674.86 293.2Q642.81 261.16 631.79 218.1Q620.78 175.03 631.79 132.47Q642.81 89.9 674.86 57.86Q698.88 33.82 728.93 21.31Q758.98 8.79 793.02 8.79Q825.07 8.79 856.11 21.31Q887.15 33.82 911.19 57.86Q942.24 89.91 953.76 132.97Q965.27 176.03 953.76 218.59Q942.24 261.15 911.19 293.2Q887.15 317.24 856.11 329.76Q825.07 342.27 793.02 342.27Q759.98 342.27 728.93 329.75Q697.89 317.23 674.86 293.2ZM891.17 175.03Q891.17 167.97 885.62 162.43Q880.08 156.89 872.02 156.89H755.3L802.12 110.1Q808.18 105.06 808.17 97.01Q808.17 88.96 802.12 82.92Q795.07 77.89 789.02 77.89Q785 77.89 781.47 79.4Q777.94 80.91 775.92 82.93L702.92 155.93Q698.9 159.94 696.89 164.98Q694.88 170.01 694.88 175.03Q694.88 187.1 702.92 195.14L775.92 268.13Q780.97 274.18 789.03 274.18Q797.09 274.18 803.13 268.13Q808.17 262.09 808.17 254.55Q808.17 247.01 803.13 240.98L755.31 194.18H872.02Q880.08 194.18 885.62 188.64Q891.17 183.1 891.17 175.03Z", "save": "M82.76 672V88Q82.76 53.94 99.79 25.38Q116.82 -3.18 145.38 -20.21Q173.94 -37.24 208 -37.24H792Q826.06 -37.24 854.62 -20.21Q883.18 -3.18 900.21 25.38Q917.24 53.94 917.24 88V672Q917.24 706.06 900.21 734.62Q883.18 763.18 854.62 780.21Q826.06 797.24 792 797.24H208Q173.94 797.24 145.38 780.21Q116.82 763.18 99.79 734.62Q82.76 706.06 82.76 672ZM657.92 525.24H342.08Q333.14 525.24 326.19 531.7Q319.24 538.16 319.24 548.09V732.77H680.76V548.08Q680.76 538.15 673.81 531.7Q666.86 525.24 657.92 525.24ZM792 26.24H208Q183.07 26.24 164.66 44.66Q146.24 63.07 146.24 88V672.01Q146.24 697.94 164.66 715.85Q183.07 733.77 208 733.77H256.76V548Q256.76 512.9 281.83 487.33Q306.9 461.76 342 461.76H658Q693.1 461.76 718.17 487.33Q743.24 512.9 743.24 548V733.77H792Q817.93 733.77 835.84 715.85Q853.76 697.94 853.76 672.01V88Q853.76 63.07 835.84 44.66Q817.93 26.24 792 26.24ZM259.76 224Q259.76 210.9 269.33 201.83Q278.9 192.76 292 192.76H708Q721.1 192.76 730.67 201.83Q740.24 210.9 740.24 224Q740.24 237.1 730.67 246.17Q721.1 255.24 708 255.24H292Q278.9 255.24 269.33 246.17Q259.76 237.1 259.76 224Z"}
const sidebarPath=k=>hmPaths[hmNames[k]];
let unreadSerial=0;let projectIconAssets = {};

function setProjectIconAssets(assets) {
  projectIconAssets = assets;
}

function iconMarkup(name, { size = 20, decorative = true, ariaLabel = "", iconStyle = "regular" } = {}) {
  if (!["regular", "solid"].includes(iconStyle)) throw new Error(`Unsupported icon style: ${iconStyle}`);
  if (![16, 20, 24].includes(Number(size))) throw new Error(`Unsupported icon display size: ${size}`);
  const definition = resolveIcon(name);
  const label = decorative ? " aria-hidden=\"true\"" : ` role=\"img\" aria-label=\"${String(ariaLabel).replaceAll("\"", "&quot;")}\"`;
  const symbol=hmNames[definition.resolvedAlias]
  if(symbol && hmPaths[symbol]){
    const path=hmPaths[symbol]
    if(definition.resolvedAlias==='navigation/unread-dot'){
      const uid='unread-cut-'+(++unreadSerial)
      return `<svg class="tui-icon tui-icon--regular" viewBox="0 0 1000 1000" width="${size}" height="${size}" data-icon-alias="navigation/unread-dot" data-icon-size="${size}" data-icon-source="Coremail-HarmonyOS" data-symbol="envelope"${label}><defs><clipPath id="${uid}"><path clip-rule="evenodd" d="M0 0H1000V1000H0Z M693 205a179 179 0 1 0 358 0a179 179 0 1 0 -358 0Z"/></clipPath></defs><g clip-path="url(#${uid})"><path transform="translate(0 880) scale(1 -1)" fill="currentColor" d="${path}"/></g><circle cx="872" cy="205" r="125" fill="currentColor"/></svg>`
    }
    const transform = symbol === 'chevron_right' ? 'translate(249.5 885) scale(1 -1)' : 'translate(0 880) scale(1 -1)'
    return `<svg class="tui-icon tui-icon--${iconStyle}" viewBox="0 0 1000 1000" width="${size}" height="${size}" data-icon-alias="${definition.resolvedAlias}" data-icon-size="${size}" data-display-size-token="size/${size}" data-icon-kind="${iconStyle}" data-icon-source="HarmonyOS-Symbol" data-symbol="${symbol}"${label}><path transform="${transform}" fill="currentColor" d="${path}"/></svg>`
  }
  const pair = Object.hasOwn(projectIconAssets, definition.resolvedAlias) && projectIconAssets[definition.resolvedAlias];
  const source = pair ? "harmonyos-iconplus" : definition.source;
  const viewBox = pair ? "0 0 24 24" : definition.viewBox;
  const content = pair
    ? pair.map((url, index) => `<image class="tui-icon-theme-${index === 0 ? 'light' : 'dark'}" width="24" height="24" href="${escapeAttribute(url)}"/>`).join("")
    : definition.content;
  return `<svg class=\"tui-icon tui-icon--${iconStyle}\" viewBox=\"${viewBox}\" width=\"${size}\" height=\"${size}\" data-icon-alias=\"${name}\" data-icon-size=\"${size}\" data-display-size-token=\"size/${size}\" data-icon-kind=\"${iconStyle}\" data-icon-source=\"${source}\"${label}>${content}</svg>`;
}

const railSymbols = {"primary-level/calendar": "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" viewBox=\"0 0 1000 1000\" data-symbol=\"calendar_fill\" data-render-mode=\"hierarchical\" data-icon-source=\"HarmonyOS-Symbol\" aria-hidden=\"true\"><g transform=\"translate(0 880) scale(1 -1)\" fill=\"currentColor\"><path opacity=\"1\" d=\"M207.96 -37.28H791.96Q826.03 -37.28 854.58 -20.25Q883.13 -3.21 900.17 25.34Q917.2 53.89 917.2 87.96V495.89H82.72V87.96Q82.72 53.89 99.75 25.34Q116.79 -3.21 145.34 -20.25Q173.89 -37.28 207.96 -37.28ZM382.8 365.96Q382.8 383.03 395.35 395.58Q407.9 408.12 424.96 408.12Q442.03 408.12 454.58 395.58Q467.12 383.03 467.12 365.96Q467.12 348.9 454.58 336.35Q442.03 323.8 424.96 323.8Q407.9 323.8 395.35 336.35Q382.8 348.9 382.8 365.96ZM227.8 365.96Q227.8 383.03 240.35 395.58Q252.9 408.12 269.96 408.12Q287.03 408.12 299.58 395.58Q312.12 383.03 312.12 365.96Q312.12 348.9 299.58 336.35Q287.03 323.8 269.96 323.8Q252.9 323.8 240.35 336.35Q227.8 348.9 227.8 365.96ZM538.8 365.96Q538.8 383.03 551.35 395.58Q563.9 408.12 580.96 408.12Q598.03 408.12 610.58 395.58Q623.12 383.03 623.12 365.96Q623.12 348.9 610.58 336.35Q598.03 323.8 580.96 323.8Q563.9 323.8 551.35 336.35Q538.8 348.9 538.8 365.96ZM693.8 365.96Q693.8 383.03 706.35 395.58Q718.9 408.12 735.96 408.12Q753.03 408.12 765.58 395.58Q778.12 383.03 778.12 365.96Q778.12 348.9 765.58 336.35Q753.03 323.8 735.96 323.8Q718.9 323.8 706.35 336.35Q693.8 348.9 693.8 365.96ZM227.8 198.96Q227.8 216.03 240.35 228.58Q252.9 241.12 269.96 241.12Q287.03 241.12 299.58 228.58Q312.12 216.03 312.12 198.96Q312.12 181.9 299.58 169.35Q287.03 156.8 269.96 156.8Q252.9 156.8 240.35 169.35Q227.8 181.9 227.8 198.96ZM382.8 198.96Q382.8 216.03 395.35 228.58Q407.9 241.12 424.96 241.12Q442.03 241.12 454.58 228.58Q467.12 216.03 467.12 198.96Q467.12 181.9 454.58 169.35Q442.03 156.8 424.96 156.8Q407.9 156.8 395.35 169.35Q382.8 181.9 382.8 198.96Z\"/><path opacity=\"0.5\" d=\"M758.04 775.2V703.95Q758.04 678.88 745.51 658.36Q732.98 637.85 712.46 625.36Q691.94 612.88 666.96 612.88Q641.98 612.88 620.96 625.36Q599.94 637.85 587.41 658.36Q574.88 678.88 574.88 703.95V775.2H426.04V703.95Q426.04 678.88 413.51 658.36Q400.98 637.85 380.46 625.36Q359.94 612.88 334.96 612.88Q309.98 612.88 288.96 625.36Q267.94 637.85 255.41 658.36Q242.88 678.88 242.88 703.95V775.2H208.96Q174.9 775.2 145.84 758.17Q116.78 741.13 99.75 712.58Q82.72 684.03 82.72 649.96V559.1H917.2V649.96Q917.2 684.03 900.17 713.09Q883.13 742.14 854.58 758.67Q826.03 775.2 791.96 775.2ZM376.2 704.96V790.96Q376.2 809.06 363.63 821.13Q351.06 833.2 333.96 833.2Q316.86 833.2 304.29 821.13Q291.72 809.06 291.72 790.96V704.96Q291.72 686.86 304.29 674.79Q316.86 662.72 333.96 662.72Q351.06 662.72 363.63 674.79Q376.2 686.86 376.2 704.96ZM708.2 704.96V790.96Q708.2 809.06 696.13 821.13Q684.06 833.2 666.96 833.2Q649.86 833.2 637.29 821.13Q624.72 809.06 624.72 790.96V704.96Q624.72 686.86 637.29 674.79Q649.86 662.72 666.96 662.72Q684.06 662.72 696.13 674.79Q708.2 686.86 708.2 704.96Z\"/></g></svg>", "primary-level/contacts": "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" viewBox=\"0 0 1000 1000\" data-symbol=\"person_2_fill\" data-render-mode=\"hierarchical\" data-icon-source=\"HarmonyOS-Symbol\" aria-hidden=\"true\"><g transform=\"translate(0 880) scale(1 -1)\" fill=\"currentColor\"><path opacity=\"1\" d=\"M249.78 514.13Q249.78 469.09 271.81 431.05Q293.83 393.02 331.87 370.5Q369.91 347.98 414.95 347.98Q459.99 347.98 498.03 370.5Q536.06 393.02 558.09 431.05Q580.11 469.09 580.11 514.13Q580.11 559.17 558.09 597.2Q536.06 635.24 498.03 657.26Q459.99 679.29 414.95 679.29Q369.91 679.29 331.87 657.26Q293.83 635.24 271.81 597.2Q249.78 559.17 249.78 514.13ZM91.79 42.97Q91.79 7.9 116.84 -17.15Q141.89 -42.19 176.95 -42.19H651.95Q688.01 -42.19 713.06 -17.14Q738.1 7.9 738.1 42.97Q738.1 115.02 694.08 175.56Q650.06 236.1 581.53 271.11Q512.99 306.13 442.95 306.13H386.94Q316.9 306.13 248.37 271.11Q179.83 236.1 135.81 175.56Q91.79 115.02 91.79 42.97Z\"/><path opacity=\"0.5\" d=\"M633.1 491.25 632.06 480.14Q684.19 495.09 717.25 538.61Q750.3 582.13 750.3 637.26Q750.3 682.3 728.28 720.33Q706.26 758.37 668.22 780.89Q630.18 803.41 585.14 803.41Q543.07 803.41 507.03 783.87Q470.99 764.33 448.02 730.22Q500.05 722.28 543.06 691.81Q586.08 661.34 610.59 614.86Q635.1 568.37 635.1 514.36Q635.1 505.32 633.1 491.25ZM551.83 343Q614.94 324.04 665.5 283.54Q716.07 243.03 747.6 189.99Q779.13 136.95 788.1 80.9H822.24Q858.3 80.9 883.34 105.94Q908.39 130.99 908.39 166.06Q908.39 238.13 865.35 298.17Q822.3 358.22 754.74 393.23Q687.18 428.25 617.14 429.22Q607.09 404.1 590.52 382.54Q573.94 360.99 551.83 343Z\"/></g></svg>", "primary-level/settings": "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" viewBox=\"0 0 1000 1000\" data-symbol=\"gearshape_fill\" data-render-mode=\"hierarchical\" data-icon-source=\"HarmonyOS-Symbol\" aria-hidden=\"true\"><g transform=\"translate(0 880) scale(1 -1)\" fill=\"currentColor\"><path opacity=\"1\" d=\"M688.2 379Q688.2 327.94 662.68 284.9Q637.15 241.86 594.1 216.83Q551.06 191.8 500 191.8Q448.94 191.8 405.9 217.33Q362.86 242.86 337.83 286.4Q312.8 329.94 312.8 381Q312.8 432.05 338.33 474.6Q363.86 517.14 407.4 542.17Q450.94 567.2 502 567.2Q553.05 567.2 595.6 541.67Q638.14 516.14 663.17 473.1Q688.2 430.06 688.2 379ZM624.22 -26.1 658.18 52.83 666.16 56.82Q684.1 67.78 702.06 78.75L787.97 67.76Q808.04 65.75 825.1 74.28Q842.17 82.82 852.21 99.88L918.21 213.88Q928.24 230.94 926.74 250.02Q925.24 269.09 914.19 285.14L862.24 355.08V403.92L914.19 473.86Q926.23 489.91 927.24 508.99Q928.24 528.06 918.21 545.12L852.21 660.12Q843.18 676.18 826.11 685.21Q809.04 694.24 788.98 692.24L702.06 681.25Q684.1 694.21 661.18 705.18L626.22 787.1Q618.2 804.16 602.14 815.2Q586.07 826.24 567 826.24H435Q415.93 826.24 399.36 815.2Q382.8 804.17 374.78 787.1L339.82 705.18L329.85 699.19Q321.86 695.2 314.4 691.22Q306.94 687.23 299.94 682.25L212.03 692.24Q192.96 695.25 175.39 686.71Q157.82 678.18 147.79 661.12L81.79 546.12Q71.76 530.06 73.26 510.48Q74.76 490.91 85.81 474.86L138.76 403.92V358.08L85.81 287.14Q73.77 271.09 72.76 252.01Q71.76 232.94 81.79 215.88L146.79 101.88Q156.82 84.82 173.89 76.28Q190.96 67.75 211.02 69.76L296.94 79.75Q324.82 61.83 338.82 54.82L373.78 -25.1Q380.81 -43.16 396.87 -53.7Q412.93 -64.24 433 -64.24H565Q584.07 -64.24 600.14 -53.7Q616.2 -43.17 624.22 -26.1Z\"/><path opacity=\"0.5\" d=\"M375.24 381Q375.24 347.04 391.7 318.1Q408.17 289.16 437.11 272.2Q466.05 255.24 500 255.24Q534.95 255.24 563.4 271.7Q591.84 288.16 608.3 316.6Q624.76 345.05 624.76 379Q624.76 412.96 608.3 441.9Q591.83 470.84 563.39 487.8Q534.95 504.76 501 504.76Q467.05 504.76 438.11 488.3Q409.17 471.84 392.2 443.4Q375.24 414.95 375.24 381Z\"/></g></svg>"};
  const serviceSlot=`<div class="wm-service"><button type="button" data-action="do-help" aria-label="客服 12345" title="客服 12345"><svg width="24" height="24" data-symbol="service" viewBox="0 0 1000 1000" aria-hidden="true"><path fill="currentColor" transform="translate(0 880) scale(1 -1)" d="M505 839.28Q407.96 839.28 326.42 795.77Q244.87 752.26 194.33 677.25Q143.79 602.23 135.74 511.21Q98.72 501.14 74.72 470.6Q50.72 440.05 50.72 401V297Q50.72 265.92 66.26 239.36Q81.8 212.79 108.36 197.26Q134.93 181.72 166 181.72Q197.07 181.72 223.14 197.26Q249.21 212.8 264.74 239.36Q280.28 265.93 280.28 297V401Q280.28 439.02 257.79 469.06Q235.3 499.1 199.3 510.18Q206.34 584.07 248.3 644.96Q290.26 705.86 357.67 740.79Q425.08 775.72 505 775.72Q579.92 775.72 644.83 740.79Q709.74 705.86 751.2 644.96Q792.66 584.07 800.69 510.18Q764.7 499.1 741.71 469.06Q718.72 439.02 718.72 401V297Q718.72 259.98 739.7 230.45Q760.69 200.91 794.68 189.84Q781.7 113.12 748.84 80.22Q715.98 47.33 671.14 42.31Q661.09 67.3 638.56 83.29Q616.02 99.28 589 99.28Q564.93 99.28 544.36 87.24Q523.8 75.2 511.76 54.64Q499.72 34.07 499.72 10Q499.72 -14.07 511.76 -34.64Q523.8 -55.2 544.36 -67.24Q564.93 -79.28 589 -79.28Q617.05 -79.28 639.59 -62.78Q662.14 -46.27 672.18 -20.26Q740.19 -14.22 790.7 32.8Q841.22 79.82 857.25 183.78Q896.27 191.86 922.28 223.41Q948.28 254.96 948.28 297V401Q948.28 440.05 924.28 470.6Q900.28 501.14 863.26 511.21Q855.22 602.23 805.67 677.25Q756.12 752.26 676.58 795.77Q597.04 839.28 505 839.28ZM166 245.2Q144.06 245.2 129.13 260.13Q114.2 275.06 114.2 297V401Q114.2 422.94 129.13 437.87Q144.06 452.8 166 452.8Q187.94 452.8 202.87 437.87Q217.8 422.94 217.8 401V297Q217.8 275.06 202.87 260.13Q187.94 245.2 166 245.2ZM563 10Q563 21 570.5 28.5Q578 36 589 36Q600 36 607.5 28.5Q615 21 615 10Q615 -1 607.5 -8.5Q600 -16 589 -16Q578 -16 570.5 -8.5Q563 -1 563 10ZM834 245.2Q812.06 245.2 797.13 260.13Q782.2 275.06 782.2 297V401Q782.2 422.94 797.13 437.87Q812.06 452.8 834 452.8Q855.94 452.8 870.87 437.87Q885.8 422.94 885.8 401V297Q885.8 275.06 870.87 260.13Q855.94 245.2 834 245.2Z"/></svg><span>12345</span></button><span class="wm-service-divider" aria-hidden="true"></span></div>`

const COMPOSE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" data-compose-duotone="true" style="width:20px;height:20px;flex:none" fill="none" aria-hidden="true"><g fill="#0A59F7" fill-rule="evenodd"><path d="M19.5835 7.14062L19.5835 4.99805C19.5835 3.3412 18.2404 1.99805 16.5835 1.99805L5.5 1.99805C3.84315 1.99805 2.5 3.34119 2.5 4.99805L2.5 17.9995C2.5 19.6564 3.84315 20.9995 5.5 20.9995L7.88161 20.9995L9.68585 17.1488C9.70879 17.097 9.73635 17.0475 9.76963 17.0003C9.80293 16.9543 9.83965 16.9117 9.87983 16.8725L19.5835 7.14062ZM13.5032 6.24951L5.50319 6.24951C5.08319 6.24951 4.75319 6.57951 4.75319 6.99951C4.75319 7.41951 5.08319 7.74951 5.50319 7.74951L13.5032 7.74951C13.9232 7.74951 14.2532 7.41951 14.2532 6.99951C14.2532 6.57951 13.9232 6.24951 13.5032 6.24951ZM5.50246 9.24951L11.5025 9.24951C11.9225 9.24951 12.2525 9.57951 12.2525 9.99951C12.2525 10.4195 11.9225 10.7495 11.5025 10.7495L5.50246 10.7495C5.08246 10.7495 4.75246 10.4195 4.75246 9.99951C4.75246 9.57951 5.08246 9.24951 5.50246 9.24951ZM19.5835 16.7327L15.3286 20.9995L16.5835 20.9995C18.2404 20.9995 19.5835 19.6564 19.5835 17.9995L19.5835 16.7327Z"/><path opacity="0.7" d="M21.8757 9.57994C21.0718 8.79692 19.7717 8.80816 18.9791 9.60244L18.6735 9.9089L21.5939 12.8379L21.8988 12.5314C22.2927 12.1364 22.5079 11.6106 22.5036 11.0504C22.4987 10.4909 22.2766 9.96864 21.8757 9.57994ZM20.8504 13.5823L17.93 10.654L11.5655 17.037C11.541 17.0609 11.5186 17.0869 11.4982 17.115C11.4779 17.1438 11.4611 17.174 11.4471 17.2057L9.55336 21.2473C9.45944 21.4476 9.5001 21.6852 9.65497 21.8427C9.7566 21.9446 9.89116 21.9994 10.0292 21.9994C10.1028 21.9994 10.1771 21.9832 10.2479 21.9509L14.2799 20.0988C14.3521 20.0728 14.4187 20.032 14.4804 19.9701L20.8504 13.5823Z"/></g></svg>`;

const folderGlyphs = {
  draft: "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" aria-hidden=\"true\" data-icon-source=\"lucide\" data-symbol=\"text-pen\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\" style=\"fill:none\"><path d=\"M12 12H3\" fill=\"none\" /><path d=\"M21 5H3\" fill=\"none\" /><path d=\"M21.377 14.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" fill=\"none\" /><path d=\"M8 19H3\" fill=\"none\" /></svg>",
  spam: "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" aria-hidden=\"true\" data-icon-source=\"lucide\" data-symbol=\"folder-x\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\" style=\"fill:none\"><path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" fill=\"none\"/><path d=\"m9.5 10.5 5 5\" fill=\"none\"/><path d=\"m14.5 10.5-5 5\" fill=\"none\"/></svg>",
  outbox: "<svg class=\"tui-icon tui-icon--regular\" width=\"24\" height=\"24\" aria-hidden=\"true\" data-icon-source=\"HarmonyOS-Symbol\" data-symbol=\"envelope_badge_arrow_right\" viewBox=\"0 0 1000 1000\"><path transform=\"translate(0 880) scale(1 -1)\" fill=\"currentColor\" d=\"M810.94 -44.28Q856 -44.28 894.56 -21.75Q933.11 0.78 955.64 39.34Q978.18 77.9 978.18 122.96Q978.18 168.02 955.64 206.58Q933.11 245.14 894.56 267.67Q856 290.2 810.94 290.2Q765.86 290.2 727.81 267.67Q689.75 245.14 667.22 206.58Q644.7 168.02 644.7 122.96Q644.7 77.9 667.22 39.34Q689.75 0.78 727.81 -21.75Q765.86 -44.28 810.94 -44.28ZM908.1 122.96Q908.1 110.9 900.05 102.84L829.06 31.85Q823.99 24.8 814.44 24.8Q804.88 24.8 799.82 31.86Q792.78 37.9 792.78 46.45Q792.78 54.99 799.82 61.02L839.66 101.8H733.94Q724.87 101.8 718.82 107.85Q712.78 113.9 712.78 122.96Q712.78 132.02 718.82 138.07Q724.87 144.12 733.94 144.12H840.64L799.86 184.9Q792.81 191.95 792.8 200.49Q792.78 209.03 799.82 215.08Q805.87 221.12 814.44 221.12Q823 221.12 829.05 215.07L901.04 144.07Q908.1 136.02 908.1 122.96ZM156 4.72H624.81Q606.6 33.98 597.64 68.28H156Q134.09 68.28 119.18 83.18Q104.28 98.09 104.28 120V636.31L383.8 349.8Q406.84 326.76 436.4 314.24Q465.95 301.72 500 301.72Q532.06 301.72 562.1 314.24Q592.15 326.76 615.2 349.8L895.72 637.31V327.28Q928.09 314.24 958.28 287.95V640V642.01Q958.28 673.08 942.74 699.14Q927.2 725.2 901.14 740.24Q875.07 755.28 844 755.28H156Q124.93 755.28 98.86 739.74Q72.79 724.21 57.26 697.64Q41.72 671.08 41.72 640V120Q41.72 88.92 57.26 62.36Q72.79 35.79 98.86 20.26Q124.93 4.72 156 4.72ZM858.34 692.72 569.8 394.2Q550.85 375.24 524.93 368.76Q499.01 362.27 473.08 368.76Q447.16 375.24 429.2 394.19L140.66 692.72Z\"/></svg>"
};

const UNDO_ICON_SVG = `<svg class="tui-icon tui-icon--regular" width="24" height="24" viewBox="0 0 24 24" data-icon-source="HarmonyOS-Symbol" data-symbol="undo" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="fill:none"><path d="M9 5 3 11l6 6" fill="none"/><path d="M3 11h11a6 6 0 0 1 6 6v2" fill="none"/></svg>`;

const LOCK_ICON_SVG = '<svg data-symbol="lock" data-icon-source="HarmonyOS-Symbol" width="16" height="16" viewBox="0 0 1000 1000" fill="currentColor" aria-hidden="true"><g transform="translate(0 880) scale(1 -1)"><path d="M688 503V628Q688 679 662.5 722.0Q637 765 594.0 790.0Q551 815 500 815Q449 815 406.0 790.0Q363 765 338.0 722.0Q313 679 313 628V503H262Q230 503 203.5 487.5Q177 472 161.5 445.5Q146 419 146 388V61Q146 29 161.5 2.5Q177 -24 203.5 -39.5Q230 -55 262 -55H738Q769 -55 796.0 -39.5Q823 -24 838.5 3.0Q854 30 854 61V388Q854 419 838.5 445.5Q823 472 796.5 487.5Q770 503 738 503ZM500 753Q534 753 562.5 736.0Q591 719 608.0 690.5Q625 662 625 628V503H375V628Q375 662 392.0 690.5Q409 719 437.5 736.0Q466 753 500 753ZM738 7H262Q240 7 224.0 23.0Q208 39 208 61V388Q208 410 224.0 425.5Q240 441 262 441H313H688H738Q760 441 776.0 425.5Q792 410 792 388V61Q792 39 776.0 23.0Q760 7 738 7ZM423 224Q423 193 446.0 170.0Q469 147 500 147Q532 147 554.5 170.0Q577 193 577 224Q577 256 554.5 278.5Q532 301 500 301Q469 301 446.0 278.5Q423 256 423 224Z"/></g></svg>'
const FLAG_FILL_ICON_SVG = `<svg class="tui-icon tui-icon--solid" width="16" height="16" viewBox="0 0 24 24" data-icon-source="HarmonyOS-Symbol" data-symbol="flag_fill" fill="currentColor" aria-hidden="true"><path d="M5.75 3a.75.75 0 0 0-.75.75v16.5a.75.75 0 0 0 1.5 0v-5.73c1.66-.83 3.47-.83 5.26-.01 2.13.97 4.35 1.13 6.77.26A.75.75 0 0 0 19 14.06V4.64a.75.75 0 0 0-1.01-.7c-2.06.76-3.92.62-5.7-.2C10.57 2.95 8.63 2.75 6.5 3.63V3.75A.75.75 0 0 0 5.75 3Z" fill="currentColor"/></svg>`;

// V48 compose.js action glyphs.
const composeActionIcons = {
  send: `<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>`,
  draft: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" aria-hidden="true" style="stroke:none"><rect width="24" height="24" opacity="0"></rect><g><path d="M4.99 1.99Q4.18 1.99 3.49 2.4Q2.81 2.81 2.4 3.49Q1.99 4.18 1.99 4.99L1.99 19.01Q1.99 19.82 2.4 20.51Q2.81 21.19 3.49 21.6Q4.18 22.01 4.99 22.01L19.01 22.01Q19.82 22.01 20.51 21.6Q21.19 21.19 21.6 20.51Q22.01 19.82 22.01 19.01L22.01 4.99Q22.01 4.18 21.6 3.49Q21.19 2.81 20.51 2.4Q19.82 1.99 19.01 1.99L4.99 1.99ZM16.34 7.97Q16.34 8.21 16.18 8.36Q16.01 8.52 15.79 8.52L8.21 8.52Q7.99 8.52 7.82 8.36Q7.66 8.21 7.66 7.97L7.66 3.53L16.34 3.53L16.34 7.97ZM20.5 19.01Q20.5 19.61 20.06 20.05Q19.63 20.5 19.01 20.5L4.99 20.5Q4.39 20.5 3.95 20.05Q3.5 19.61 3.5 19.01L3.5 4.99Q3.5 4.37 3.95 3.94Q4.39 3.5 4.99 3.5L6.17 3.5L6.17 7.97Q6.17 8.81 6.77 9.42Q7.37 10.03 8.21 10.03L15.79 10.03Q16.63 10.03 17.23 9.42Q17.83 8.81 17.83 7.97L17.83 3.5L19.01 3.5Q19.63 3.5 20.06 3.94Q20.5 4.37 20.5 4.99L20.5 19.01ZM7.01 15Q6.7 15 6.47 15.22Q6.24 15.43 6.24 15.74Q6.24 16.06 6.47 16.27Q6.7 16.49 7.01 16.49L16.99 16.49Q17.3 16.49 17.53 16.27Q17.76 16.06 17.76 15.74Q17.76 15.43 17.53 15.22Q17.3 15 16.99 15L7.01 15Z" fill="rgba(0,0,0,0.9019607843137255)"></path></g></svg>`,
  attach: `<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/></svg>`,
  encrypt: `<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/></svg>`,
  check: `<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="m16 19 2 2 4-4"/></svg>`,
  signature: `<svg class="mail-glyph " width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"/><path d="M3 21h18"/></svg>`,
  more: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" style="stroke:none" aria-hidden="true"><rect width="24" height="24" opacity="0"></rect><g><path d="M17.76 4.75Q17.02 4.75 16.51 5.26Q16.01 5.76 16.01 6.5Q16.01 7.22 16.51 7.74Q17.02 8.26 17.76 8.26Q18.48 8.26 19 7.74Q19.51 7.22 19.51 6.5Q19.51 5.76 19 5.26Q18.48 4.75 17.76 4.75ZM6.24 4.75Q5.52 4.75 5.02 5.26Q4.51 5.76 4.51 6.5Q4.51 7.22 5.02 7.74Q5.52 8.26 6.24 8.26Q6.96 8.26 7.48 7.74Q7.99 7.22 7.99 6.5Q7.99 5.76 7.48 5.26Q6.96 4.75 6.24 4.75ZM17.76 15.74Q17.02 15.74 16.51 16.26Q16.01 16.78 16.01 17.5Q16.01 18.22 16.51 18.73Q17.02 19.25 17.76 19.25Q18.48 19.25 19 18.73Q19.51 18.22 19.51 17.5Q19.51 16.78 19 16.26Q18.48 15.74 17.76 15.74ZM6.24 15.74Q5.52 15.74 5.02 16.26Q4.51 16.78 4.51 17.5Q4.51 18.22 5.02 18.73Q5.52 19.25 6.24 19.25Q6.96 19.25 7.48 18.73Q7.99 18.22 7.99 17.5Q7.99 16.78 7.48 16.26Q6.96 15.74 6.24 15.74Z" fill="rgba(0,0,0,0.9019607843137255)"></path></g></svg>`
}

const RESTORE_ICON_SVG = `<svg class="tui-icon tui-icon--regular" width="20" height="20" viewBox="0 0 24 24" data-icon-alias="window/restore" data-icon-size="20" data-icon-source="HarmonyOS-Asset" data-symbol="window-restore" aria-hidden="true"><path d="M5.25 7.33333V10.8C5.25 11.22 5.58 11.55 6 11.55C6.42 11.55 6.75 11.22 6.75 10.8V7.33333C6.75 7.25279 6.76424 7.17815 6.79271 7.1094C6.82119 7.04065 6.8639 6.97781 6.92085 6.92085C6.97781 6.8639 7.04065 6.82119 7.1094 6.79271C7.17815 6.76424 7.25279 6.75 7.33333 6.75H10.8C11.22 6.75 11.55 6.42 11.55 6C11.55 5.58 11.22 5.25 10.8 5.25H7.33333C7.18252 5.25 7.0351 5.26561 6.89106 5.29683C6.76553 5.32404 6.64257 5.36311 6.52218 5.41403C6.40243 5.46467 6.2893 5.5253 6.18279 5.5959C6.06751 5.67231 5.95998 5.76041 5.86019 5.86019C5.76041 5.95998 5.67231 6.06751 5.5959 6.18279C5.5253 6.2893 5.46467 6.40243 5.41403 6.52218C5.36311 6.64257 5.32404 6.76553 5.29683 6.89106C5.26561 7.0351 5.25 7.18252 5.25 7.33333Z" fill="currentColor" fill-rule="evenodd" transform="rotate(180 8.4 8.4)"/><path d="M18.75 13.2C18.75 12.78 18.42 12.45 18 12.45C17.58 12.45 17.25 12.78 17.25 13.2V16.6667C17.25 16.7472 17.2358 16.8219 17.2073 16.8906C17.1788 16.9593 17.1361 17.0222 17.0791 17.0791C17.0222 17.1361 16.9593 17.1788 16.8906 17.2073C16.8219 17.2358 16.7472 17.25 16.6667 17.25H13.2C12.78 17.25 12.45 17.58 12.45 18C12.45 18.42 12.78 18.75 13.2 18.75H16.6667C16.8175 18.75 16.9649 18.7344 17.1089 18.7032C17.2344 18.676 17.3574 18.6369 17.4778 18.586C17.7272 18.4805 17.9478 18.3318 18.1398 18.1398C18.3318 17.9478 18.4805 17.7272 18.586 17.4778C18.6953 17.2193 18.75 16.9489 18.75 16.6667V13.2Z" fill="currentColor" fill-rule="evenodd" transform="rotate(180 15.6 15.6)"/></svg>`;

function getSortIconSvg(ascending = false, size = 24) {
  const path = hmPaths.text_and_arrow_down;
  const symbol = ascending ? "text_and_arrow_up" : "text_and_arrow_down";
  const transform = ascending ? "translate(0 53.64) scale(1 1)" : "translate(0 946.36) scale(1 -1)";
  return `<svg class="tui-icon tui-icon--regular" viewBox="0 0 1000 1000" width="${size}" height="${size}" data-icon-alias="action/sort-ascending" data-icon-size="${size}" data-icon-source="HarmonyOS-Symbol" data-symbol="${symbol}" aria-hidden="true"><path transform="${transform}" fill="currentColor" d="${path}"/></svg>`;
}

function applyRailIcons(bar) {
  if (!bar) return;
  const keys = ["primary-level/mail", "primary-level/calendar", "primary-level/contacts"];
  bar.querySelectorAll('[data-component="primary-navigation-item"]').forEach((item, i) => {
    const key = keys[i];
    const svg = key && item.querySelector("svg");
    if (!svg) return;
    svg.outerHTML = railSymbols[key] || iconMarkup(key, { size: 24 });
  });
  const settingsSvg = bar.querySelector("[data-open-settings] svg");
  if (settingsSvg && railSymbols["primary-level/settings"]) {
    settingsSvg.outerHTML = railSymbols["primary-level/settings"];
  }
}

const rendered = new WeakSet()
function decorate(svg){
 if(rendered.has(svg)||svg.dataset.symbol||svg.dataset.composeDuotone||svg.closest('.tui-checkbox__indicator')||!svg.isConnected&&!svg.parentNode)return
 if(svg.closest('.tui-block-mail-card__status-icon.is-important')){
  const holder=svg.ownerDocument.createElement('template')
  holder.innerHTML=FLAG_FILL_ICON_SVG
  const next=holder.content.firstElementChild
  rendered.add(next)
  svg.replaceWith(next)
  return
 }
 if(svg.closest('[data-action="recall"],[data-overflow-action="recall"]')){
  const holder=svg.ownerDocument.createElement('template')
  holder.innerHTML=UNDO_ICON_SVG
  const next=holder.content.firstElementChild
  rendered.add(next)
  svg.replaceWith(next)
  return
 }
 const slot=svg.closest('[data-tui-behavior]')?.dataset.tuiBehavior
 const rail=slot?.match(/^rail-(mail|calendar|contacts|settings)-use$/)
 const rawKey=svg.closest('[data-open-settings]')?'primary-level/settings':rail?'primary-level/'+rail[1]:svg.dataset.iconAlias
 const key=rawKey==='window/maximize'?'titlebar/maximize':rawKey==='window/minimize'?'titlebar/minimize':rawKey==='window/close'?'titlebar/close':rawKey
 if(!key)return
 const rawSize=Number(svg.dataset.iconSize||svg.getAttribute('width')||20)
 const size=[16,20,24].includes(rawSize)?rawSize:20
 const isMainMax=key==='titlebar/maximize'&&!svg.closest('#compose-layer,#settings-layer,[role="dialog"]')
 const markup=isMainMax?RESTORE_ICON_SVG:(railSymbols[key]||iconMarkup(key,{size,iconStyle:svg.classList.contains('tui-icon--solid')?'solid':'regular'}))
 const holder=svg.ownerDocument.createElement('template')
 holder.innerHTML=markup
 const next=holder.content.firstElementChild
 if(!next)return
 if(svg.getAttribute('class')?.includes('tui-icon')&&key in railSymbols){
  next.setAttribute('width',String(size))
  next.setAttribute('height',String(size))
 }
 rendered.add(next)
 svg.replaceWith(next)
}
function applyIcons(el){
 if(el.matches?.('svg[data-icon-alias]'))decorate(el)
 else el.querySelectorAll?.('svg[data-icon-alias]').forEach(decorate)
}
function setupMailIcons(root,signal){
 applyIcons(root)
 const observer=new MutationObserver(records=>{
  for(const mutation of records)for(const el of mutation.addedNodes)
   if(el.nodeType===1 && el.isConnected)applyIcons(el)
 })
 observer.observe(root,{subtree:true,childList:true})
 signal.addEventListener('abort',()=>observer.disconnect(),{once:true})
}

Object.defineProperty(__exports,"sidebarPath",{enumerable:true,get:()=>sidebarPath});
Object.defineProperty(__exports,"iconMarkup",{enumerable:true,get:()=>iconMarkup});
Object.defineProperty(__exports,"COMPOSE_ICON_SVG",{enumerable:true,get:()=>COMPOSE_ICON_SVG});
Object.defineProperty(__exports,"folderGlyphs",{enumerable:true,get:()=>folderGlyphs});
Object.defineProperty(__exports,"UNDO_ICON_SVG",{enumerable:true,get:()=>UNDO_ICON_SVG});
Object.defineProperty(__exports,"LOCK_ICON_SVG",{enumerable:true,get:()=>LOCK_ICON_SVG});
Object.defineProperty(__exports,"FLAG_FILL_ICON_SVG",{enumerable:true,get:()=>FLAG_FILL_ICON_SVG});
Object.defineProperty(__exports,"composeActionIcons",{enumerable:true,get:()=>composeActionIcons});
Object.defineProperty(__exports,"RESTORE_ICON_SVG",{enumerable:true,get:()=>RESTORE_ICON_SVG});
Object.defineProperty(__exports,"getSortIconSvg",{enumerable:true,get:()=>getSortIconSvg});
Object.defineProperty(__exports,"applyRailIcons",{enumerable:true,get:()=>applyRailIcons});
Object.defineProperty(__exports,"applyIcons",{enumerable:true,get:()=>applyIcons});
Object.defineProperty(__exports,"setupMailIcons",{enumerable:true,get:()=>setupMailIcons});
},
66:(__exports,__require)=>{
const readPreferences=__require(67)["readPreferences"];
const savePreferences=__require(67)["savePreferences"];
const loadMail=__require(69)["loadMail"];
const collectThreads=__require(69)["collectThreads"];
const conversationFor=__require(69)["conversationFor"];
const sentAt=__require(69)["sentAt"];
const filesFor=__require(69)["filesFor"];
const names=__require(69)["names"];
const visibleMessages=__require(69)["visibleMessages"];
const getMailboxDefaults=__require(69)["getMailboxDefaults"];



const filters = ['全部', '未读', '已标记', '带附件', '高重要性', '提及我']
const defaults = getMailboxDefaults()
const accounts = defaults.accounts
const inboxId = defaults.inboxId
const reset = {
  searchSession: null,
  query: '',
  scope: '所有文件夹',
  filter: '全部',
  field: '全部',
  sender: '',
  recipient: '',
  subject: '',
  content: '',
  fileName: '',
  period: '不限时间',
  onlyUnread: false,
  withFiles: false,
  pending: false,
  advancedFilter: false,
  multi: false,
  checked: new Set()
}
const state = {
  ...reset,
  account: accounts[0],
  rows: [],
  threaded: readPreferences(accounts[0]).threaded !== false,
  expandedThread: null,
  id: inboxId,
  folder: '收件箱',
  histories: new Map(),
  editor: null
}
const listeners = new Set()
function update(patch) {
  Object.assign(state, patch)
  for (const fn of listeners) fn(state)
}
function watch(fn) {
  listeners.add(fn)
  fn(state)
  return () => listeners.delete(fn)
}
function escape(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function visible() {
  return visibleMessages(state)
}

function grouped(rows = visible()) {
  return collectThreads(state, rows, sentAt)
}

function conversation(mail) {
  return conversationFor(state, mail, sentAt)
}

function selectable(rows = visible()) {
  return state.multi ? rows : grouped(rows).flatMap(group => group.all)
}

function toggleConversations(enabled) {
  savePreferences(state.account, {threaded:enabled})
  const selected = current()
  const patch = { threaded: enabled, expandedThread: null, multi: false, checked: new Set() }
  if (!enabled && selected && !visible().includes(selected)) {
    Object.assign(patch, reset, {folder:selected.folder})
  }
  choose(patch)
}

function choose(patch = {}) {
  if (patch.account) state.threaded = readPreferences(patch.account).threaded !== false
  Object.assign(state, patch)
  if ('folder' in patch || 'filter' in patch || 'searchSession' in patch) state.expandedThread = null
  const rows = selectable()
  if (state.multi)
    state.checked = new Set(rows.filter((m) => state.checked.has(m.id)).map((m) => m.id))
  if (!rows.some((m) => m.id === state.id)) state.id = grouped()[0]?.lead.id || null
  update({})
}
function current() {
  return state.rows.find(m => m.account === state.account && m.id === state.id)
}
function composeAttachments(message, variant, forward, asFile) {
  if (asFile)
    return [
      {
        name: message.subject + '.eml',
        size: Number((new Blob([message.body]).size / 1048576).toFixed(4)),
        source: message.id
      }
    ]
  const include = forward
    ? variant !== '不带附件转发'
    : variant.endsWith('带附件') || variant.endsWith('（带附件）')
  return include ? filesFor(message) : []
}

function act(id, variant = '', target = current(), selection = null) {
  const s = state,
    rows = selection || (s.multi ? selectable().filter((m) => s.checked.has(m.id)) : [target].filter(Boolean))
  if (['reply', 'reply-all', 'forward', 'do-compose'].includes(id)) {
    const m = id === 'do-compose' ? null : target
    if (id !== 'do-compose' && !m) return
    const forward = id === 'forward'
    const asFile = variant === '作为附件转发'
    const include = m && !asFile && variant !== '不引用原文'
    const files = composeAttachments(m, variant, forward, asFile)
    const recipients = m && !forward ?
      (m.author === '我' ? names(m.recipients).split('　') : [m.author]) : []
    const excluded = new Set([...recipients, '我', s.account, '赵博海', ''])
    update({
      editor: {
        mode: id,
        files,
        to: id === 'do-compose' && variant ? [variant] : recipients,
        cc:
          id === 'reply-all'
            ? [...new Set([names(m.recipients), names(m.cc)].join('　').split('　'))].filter(
                (x) => !excluded.has(x)
              )
            : [],
        subject: m ? (forward ? '转发：' : '回复：') + m.subject.replace(/^(?:回复：)+/, '') : '',
        body: '',
        account: s.account,
        quoteId: include ? m.id : null,
        source: m?.id
      }
    })
    return
  }
  if (!rows.length) return
  for (const m of rows) {
    if (id === 'mark-unread') m.unread = true
    if (id === 'read') m.unread = false
    if (id === 'mark-important') {
      m.important = !m.important
      m.starred = false
    }
    if (id === 'archive' || id === 'delete' || id === 'restore') {
      if (id === 'delete') m.previous = m.folder
      m.folder = id === 'delete' ? '已删除' : id === 'archive' ? '存档' :
        (m.folder === '已删除' && m.previous) || '收件箱'
      m.extra = false
    }
  }
  choose({ multi: false, checked: new Set() })
}
loadMail().then(update)

Object.defineProperty(__exports,"filters",{enumerable:true,get:()=>filters});
Object.defineProperty(__exports,"accounts",{enumerable:true,get:()=>accounts});
Object.defineProperty(__exports,"inboxId",{enumerable:true,get:()=>inboxId});
Object.defineProperty(__exports,"reset",{enumerable:true,get:()=>reset});
Object.defineProperty(__exports,"state",{enumerable:true,get:()=>state});
Object.defineProperty(__exports,"update",{enumerable:true,get:()=>update});
Object.defineProperty(__exports,"watch",{enumerable:true,get:()=>watch});
Object.defineProperty(__exports,"escape",{enumerable:true,get:()=>escape});
Object.defineProperty(__exports,"visible",{enumerable:true,get:()=>visible});
Object.defineProperty(__exports,"grouped",{enumerable:true,get:()=>grouped});
Object.defineProperty(__exports,"conversation",{enumerable:true,get:()=>conversation});
Object.defineProperty(__exports,"selectable",{enumerable:true,get:()=>selectable});
Object.defineProperty(__exports,"toggleConversations",{enumerable:true,get:()=>toggleConversations});
Object.defineProperty(__exports,"choose",{enumerable:true,get:()=>choose});
Object.defineProperty(__exports,"current",{enumerable:true,get:()=>current});
Object.defineProperty(__exports,"act",{enumerable:true,get:()=>act});
},
67:(__exports,__require)=>{
const settingsTree=__require(68)["settingsTree"];
const defaultPreferences=__require(68)["defaultPreferences"];
const assistantAccounts=__require(68)["assistantAccounts"];




function createSettings() {
  return { tree: settingsTree, prefs: { ...defaultPreferences } }
}



Object.defineProperty(__exports,"assistantAccounts",{enumerable:true,get:()=>assistantAccounts});
Object.defineProperty(__exports,"createSettings",{enumerable:true,get:()=>createSettings});
Object.defineProperty(__exports,"readPreferences",{enumerable:true,get:()=>__require(68)["readPreferences"]});
Object.defineProperty(__exports,"savePreferences",{enumerable:true,get:()=>__require(68)["savePreferences"]});
},
68:(__exports,__require)=>{

const settingsTree = [
  {
    id: 'account',
    label: '账号',
    icon: 'navigation/contacts',
    items: [
      { id: 'email-account', label: '电子邮件账号', desc: '管理已绑定邮箱账号与发件人信息' },
      { id: 'signature', label: '签名档', desc: '设置默认邮件签名与新建/回复附加策略' },
      { id: 'archive', label: '归档', desc: '配置本地归档目录与归档保留周期' },
      { id: 'auto-archive', label: '自动归档', desc: '按时间与文件夹规则自动整理历史邮件' }
    ]
  },
  {
    id: 'general',
    label: '常规',
    icon: 'action/settings',
    items: [
      { id: 'notify', label: '通知', desc: '新邮件桌面提醒、声音与免打扰时段' },
      { id: 'rtf', label: 'RTF配置', desc: '富文本粘贴清理与默认编码格式偏好' }
    ]
  },
  {
    id: 'mail',
    label: '邮件',
    icon: 'primary-level/mail',
    items: [
      { id: 'send-receive', label: '收发邮件设置', desc: '同步频率、自动标为已读与正文摘要预览' },
      { id: 'rules', label: '来信分类', desc: '管理自动归类、标记与移动规则' },
      { id: 'font', label: '默认写信字体与格式', desc: '新建邮件时默认使用的字体、字号与段落样式' },
      { id: 'conversation', label: '会话模式', desc: '将同一主题的邮件归为一组' },
      { id: 'auto-reply', label: '自动回复', desc: '收到来信，系统将自动回复你设置的内容' }
    ]
  },
  {
    id: 'assistant',
    label: '邮件小助手',
    icon: 'action/mark-important',
    items: [
      { id: 'assistant-account', label: '账号信息', desc: '查看邮件小助手关联账号与服务状态' },
      { id: 'assistant-archive', label: '邮件存档', desc: '配置小助手自动存档目录与同步范围' },
      { id: 'assistant-digest', label: '邮件摘要', desc: '设置智能邮件摘要与每日汇总提醒' },
      { id: 'assistant-rules', label: '规则', desc: '管理小助手自动化分拣与提醒规则' }
    ]
  },
  {
    id: 'help',
    label: '帮助反馈',
    icon: 'navigation/recent',
    items: [
      { id: 'client-account', label: '客户端账号', desc: '查看客户端设备标识、反馈提交账号与日志状态' }
    ]
  },
  {
    id: 'about',
    label: '关于',
    icon: 'object/file',
    items: [
      { id: 'release-notes', label: '版本说明', desc: '当前客户端版本号与近期功能更新记录' },
      { id: 'privacy', label: '隐私协议', desc: '数据处理原则与本地离线演示说明' },
      { id: 'inventory', label: '信息清单', desc: '第三方组件与运行环境信息清单' }
    ]
  }
]

const defaultPreferences = {
  primary: 'mail',
  secondary: 'conversation',
  autoMarkRead: true,
  showPreview: true,
  autoSaveDraft: true,
  desktopNotify: true,
  autoArchive: false,
  rtfCleanPaste: true,
  signature: '鸿蒙电脑办公',
  defaultFont: 'HarmonyOS Sans',
  defaultSize: '16px',
  assistantAccountIndex: 0,
  assistantAutoArchive: true,
  assistantDigestDaily: true,
  assistantDigestImportantOnly: false,
  assistantRuleVip: true,
  assistantRuleMeeting: true
}

const assistantAccounts = [
  { employeeId: '00824519', email: 'zhaobohai@huawei.com' },
  { employeeId: '00918234', email: 'zhaobohai@coremail.cn' }
]

const accountPreferences = new Map()
function readPreferences(account) {
  if (!accountPreferences.has(account)) {
    let preferences = {}
    try {
      preferences = JSON.parse(localStorage.getItem('coremail.prefs.' + account)) || {}
    } catch {}
    accountPreferences.set(account, preferences)
  }
  return accountPreferences.get(account)
}

function savePreferences(account, patch) {
  const preferences = Object.assign(readPreferences(account), patch)
  try {
    localStorage.setItem('coremail.prefs.' + account, JSON.stringify(preferences))
  } catch {} // Previews with storage disabled keep settings in memory.
}

Object.defineProperty(__exports,"settingsTree",{enumerable:true,get:()=>settingsTree});
Object.defineProperty(__exports,"defaultPreferences",{enumerable:true,get:()=>defaultPreferences});
Object.defineProperty(__exports,"assistantAccounts",{enumerable:true,get:()=>assistantAccounts});
Object.defineProperty(__exports,"readPreferences",{enumerable:true,get:()=>readPreferences});
Object.defineProperty(__exports,"savePreferences",{enumerable:true,get:()=>savePreferences});
},
69:(__exports,__require)=>{







Object.defineProperty(__exports,"loadMail",{enumerable:true,get:()=>__require(70)["loadMail"]});
Object.defineProperty(__exports,"groupMessages",{enumerable:true,get:()=>__require(70)["groupMessages"]});
Object.defineProperty(__exports,"messageCounts",{enumerable:true,get:()=>__require(70)["messageCounts"]});
Object.defineProperty(__exports,"visibleMessages",{enumerable:true,get:()=>__require(70)["visibleMessages"]});
Object.defineProperty(__exports,"isSearching",{enumerable:true,get:()=>__require(70)["isSearching"]});
Object.defineProperty(__exports,"searchExamples",{enumerable:true,get:()=>__require(70)["searchExamples"]});
Object.defineProperty(__exports,"getMailboxDefaults",{enumerable:true,get:()=>__require(70)["getMailboxDefaults"]});
Object.defineProperty(__exports,"folderBadge",{enumerable:true,get:()=>__require(70)["folderBadge"]});
Object.defineProperty(__exports,"names",{enumerable:true,get:()=>__require(70)["names"]});
Object.defineProperty(__exports,"filesFor",{enumerable:true,get:()=>__require(70)["filesFor"]});
Object.defineProperty(__exports,"sentAt",{enumerable:true,get:()=>__require(70)["sentAt"]});
Object.defineProperty(__exports,"reportArchive",{enumerable:true,get:()=>__require(73)["reportArchive"]});
Object.defineProperty(__exports,"searchConfig",{enumerable:true,get:()=>__require(74)["searchConfig"]});
Object.defineProperty(__exports,"suggestSearch",{enumerable:true,get:()=>__require(74)["suggestSearch"]});
Object.defineProperty(__exports,"parseSearch",{enumerable:true,get:()=>__require(74)["parseSearch"]});
Object.defineProperty(__exports,"groupSearch",{enumerable:true,get:()=>__require(74)["groupSearch"]});
Object.defineProperty(__exports,"summarizeSearch",{enumerable:true,get:()=>__require(74)["summarizeSearch"]});
Object.defineProperty(__exports,"collectThreads",{enumerable:true,get:()=>__require(71)["collectThreads"]});
Object.defineProperty(__exports,"conversationFor",{enumerable:true,get:()=>__require(71)["conversationFor"]});
Object.defineProperty(__exports,"quotedMessages",{enumerable:true,get:()=>__require(71)["quotedMessages"]});
Object.defineProperty(__exports,"sameConversation",{enumerable:true,get:()=>__require(71)["sameConversation"]});
},
70:(__exports,__require)=>{
const prepareConversations=__require(71)["prepareConversations"];
const data=__require(72)["data"];
const coremailMessages=__require(72)["coremailMessages"];


async function loadMail() {
  const [primary, secondary] = getMailboxDefaults().accounts
  const mail = structuredClone(data)
  // Search, replies and forwarded messages share the plain-text equivalent.
  for (const detail of Object.values(mail.details)) {
    if (!detail.content) continue
    const { lead, metrics = [], heading, items } = detail.content
    detail.body = [
      lead,
      ...metrics.map((pair) => pair.join('　')),
      heading,
      ...items
    ].join('\n')
  }

  const results = [...mail.top, ...mail.related],
    all = [...mail.inbox, ...results.filter((r) => !mail.inbox.some((m) => m.id === r.id))]
  const rows = all.map((m) => {
    const r = results.find((x) => x.id === m.id),
      detail = mail.details[m.id] || {}
    return {
      ...r,
      ...m,
      ...detail,
      account: primary,
      sender: m.sender,
      author: detail.sender || m.sender,
      stamp: detail.date || [m.date, m.time].join(' '),
      folder: r?.folder || '收件箱',
      rank: r ? results.indexOf(r) + 1 : 0,
      extra: !mail.inbox.includes(m),
      group: m.date === '今天' ? '今天' : m.date === '本周' || m.date === '昨天' ? '本周' : '上周',
      hasAttachment: !!(m.attachmentCount || detail.attachment),
      starred: false,
      body: detail.body || m.preview
    }
  })
  for (const m of coremailMessages) {
    const folder = m.folder || '收件箱'
    const recipients = m.recipients || [{name:'赵博海', email:secondary}]
    rows.push({
      ...m,
      account: secondary,
      folder,
      recipients,
      author: m.sender,
      email: m.email || secondary,
      body: m.preview,
      group: m.date === '昨天' ? '本周' : m.date,
      draft: folder === '草稿箱' ? {
        mode: 'do-compose', mailId: m.id, from: secondary,
        to: [recipients], cc: [], subject: m.subject, body: m.preview
      } : null
    })
  }
  const thread = mail.conversation.map(({ id }) => {
    const detail = mail.details[id]
    return { ...detail, id, parentId: 'result-1', account: primary, author: detail.sender,
      stamp: detail.date, preview: detail.body, folder: '收件箱', hasAttachment: !!detail.attachment }
  })
  prepareConversations(rows, thread)
  return { rows }
}

function sentAt(m) {
  const stamp = m.stamp || ''
  const day = stamp.match(/\d{4}[-/]\d{2}[-/]\d{2}/)?.[0].replaceAll('/', '-')
  const weekday = '一二三四五六日'.indexOf(stamp.match(/周([一二三四五六日])/)?.[1])
  const date = stamp.includes('昨天')
    ? 16
    : m.group === '今天'
      ? 17
      : (m.group === '上周' ? 6 : 13) + Math.max(0, weekday)
  return (
    (day || '2026-04-' + String(date).padStart(2, '0')) +
    ' ' +
    (stamp.match(/\d{1,2}:\d{2}/)?.[0] || m.time?.match(/\d{1,2}:\d{2}/)?.[0] || '09:00').padStart(
      5,
      '0'
    )
  )
}
function filesFor(m) {
  if (m.files) return m.kind === 'report' ? m.files.map((f) => ({ ...f, report: true })) : m.files
  return m.hasAttachment
    ? Array.from({ length: m.attachmentCount || 1 }, (_, i) => ({
        name: (!i && m.attachment) || m.subject + '-' + (i + 1) + '.pdf',
        size: 2.4
      }))
    : []
}

function names(v) {
  return Array.isArray(v) ? v.map((x) => x.name).join('　') : v || '我'
}
function getMailboxDefaults() {
  return { accounts: ['zhaobohai@huawei.com', 'zhaobohai@coremail.cn'], inboxId: 'forecast' }
}

function folderBadge(rows, folder) {
  if (folder === '收件箱') return messageCounts(folderRows(rows, folder)).unread || undefined
  if (folder === '草稿箱' || folder === '已删除') return folderRows(rows, folder).length || undefined
}

function folderRows(rows, folder) {
  return rows.filter((m) => {
    if (folder === '未读邮件') return m.unread && !m.extra && m.folder === '收件箱'
    if (folder === '旗标邮件') return m.important && m.folder !== '已删除'
    return m.folder === folder && !m.extra
  })
}
const searchExamples = [
  '帮我找李东上周发给我需要跟进和确认的邮件',
  '找本周需要我确认的邮件',
  '找供应商最近提到交付延期的邮件',
  '找王经理上周让我审批且带附件的邮件'
]

function isSearching(s) {
  return Boolean(s.searchSession || s.query || s.sender || s.subject || s.recipient || s.content ||
    s.fileName || s.period !== '不限时间' || s.scope !== '所有文件夹' ||
    s.field !== '全部' || s.onlyUnread || s.withFiles || s.pending || s.advancedFilter)
}

function matchesPeriod(m, period) {
  return period === '不限时间' || m.group === period || (period === '本周' && m.group === '今天')
}

function addresses(value) {
  if (!Array.isArray(value)) return value || ''
  return value.map((person) => [person.name, person.email, person.address].join(' ')).join(' ')
}

function visibleMessages(s) {
  const q = (s.searchSession?.effectiveQuery ?? s.query).trim().toLowerCase()
  const global = isSearching(s) && s.scope === '所有文件夹'
  const [defaultAccount] = getMailboxDefaults().accounts
  const accountRows = s.rows.filter((m) => (m.account || defaultAccount) === (s.account || defaultAccount))
  const rows = global
    ? accountRows.filter((m) => m.folder !== '已删除')
    : folderRows(accountRows, s.folder)
  const smart = s.field === '全部'
  const period = smart && q.match(/今天|本周|上周/)?.[0]
  const terms = (smart ? q.replace(/^(帮我找|请找|找)|发给我的?|发来的|发的|的邮件|需要我?|让我|一下|有关|关于|最近提到|且带附件|带有附件|带附件|有附件|附件|未读|上周|本周|今天|待?跟进[和或]?确认|待跟进|跟进|待确认|[，。？、]/g, ' ') : q)
    .split(/\s+/).filter(Boolean)
  return rows.filter((m) => {
    const fields = {
      发件人: [m.sender, m.author, m.email, m.senderEmail].join(' '),
      收件人: [addresses(m.recipients), addresses(m.cc)].join(' '),
      主题: m.subject,
      正文: [m.preview, m.body].join(' '),
      附件: filesFor(m).map((file) => file.name).join(' ')
    }
    const text = (fields[s.field] ?? [...Object.values(fields), m.status].join(' ')).toLowerCase()
    const contains = (field, value) => !value || fields[field].toLowerCase().includes(value.toLowerCase())
    return terms.every((term) => text.includes(term)) &&
      contains('发件人', s.sender) && contains('收件人', s.recipient) &&
      contains('主题', s.subject) && contains('正文', s.content) && contains('附件', s.fileName) &&
      (!period || matchesPeriod(m, period)) && matchesPeriod(m, s.period) &&
      (!(smart && q.includes('发给我')) || names(m.recipients).includes('我') || contains('收件人', s.account)) &&
      (!(s.withFiles || s.filter === '带附件' || (smart && q.includes('附件'))) || m.hasAttachment) &&
      (!(s.onlyUnread || s.filter === '未读' || (smart && q.includes('未读'))) || m.unread) &&
      (!['已标记', '高重要性'].includes(s.filter) || m.important) &&
      (s.filter !== '提及我' || m.mentioned) &&
      (!(s.pending || (smart && /跟进|待确认/.test(q))) || m.status)
  }).sort((a, b) => (s.reverse ? 1 : -1) * sentAt(a).localeCompare(sentAt(b)))
}

function groupMessages(rows, query) {
  const byStatus = query.includes('李东') && query.includes('上周')
  const titles = byStatus ? ['需要确认或跟进', '其他相关邮件'] : ['今天', '本周', '上周']
  return titles
    .map((title, index) => ({
      id: (byStatus ? 'r' : 'g') + index,
      title,
      items: rows.filter((message) =>
        byStatus ? Boolean(message.status) === (index === 0) : message.group === title
      )
    }))
    .filter((group) => group.items.length)
}

function messageCounts(rows) {
  return { total: rows.length, unread: rows.filter((message) => message.unread).length }
}

Object.defineProperty(__exports,"loadMail",{enumerable:true,get:()=>loadMail});
Object.defineProperty(__exports,"sentAt",{enumerable:true,get:()=>sentAt});
Object.defineProperty(__exports,"filesFor",{enumerable:true,get:()=>filesFor});
Object.defineProperty(__exports,"names",{enumerable:true,get:()=>names});
Object.defineProperty(__exports,"getMailboxDefaults",{enumerable:true,get:()=>getMailboxDefaults});
Object.defineProperty(__exports,"folderBadge",{enumerable:true,get:()=>folderBadge});
Object.defineProperty(__exports,"searchExamples",{enumerable:true,get:()=>searchExamples});
Object.defineProperty(__exports,"isSearching",{enumerable:true,get:()=>isSearching});
Object.defineProperty(__exports,"visibleMessages",{enumerable:true,get:()=>visibleMessages});
Object.defineProperty(__exports,"groupMessages",{enumerable:true,get:()=>groupMessages});
Object.defineProperty(__exports,"messageCounts",{enumerable:true,get:()=>messageCounts});
},
71:(__exports,__require)=>{

// Parent links describe replies. Different people can reply to the same message.
function prepareConversations(rows, history) {
  const mail = id => rows.find(m => m.id === id)
  function add(id, root, sender, when, body, parent, copy = {}) {
    const topic = mail(root)
    const mine = sender === '我'
    const entry = {
      account: topic.account, id, sender, author: sender, stamp: when, time: when.slice(-5),
      subject: topic.subject, body, preview: body, recipients: mine ? topic.sender : '我',
      group: when.startsWith('今天') ? '今天' : '本周',
      folder: mine ? '已发送' : '收件箱', ...copy,
      conversationId: root, replyTo: parent, quoteId: parent
    }
    rows.push(entry)
  }
  function connect(root, parent) {
    Object.assign(mail(root), { conversationId: root, replyTo: parent, quoteId: parent })
  }
  add('batch-start', 'forecast', '吴盼盼', '昨天 15:05',
    '请各项目负责人核实下周收货地址和现场联系人，明天中午前统一锁定运输计划。', null,
    { recipients: '赵博海　张敏　陈晓', files: [{name:'到货清单.xlsx',size:0.8}], hasAttachment:true, forwarded:true, highPriority:true, important:true })
  add('batch-west', 'forecast', '张敏', '昨天 16:20',
    '高新园区的收货地址不变。周一上午我在现场，可以签收首批 24 台设备。', 'batch-start')
  add('batch-east', 'forecast', '陈晓', '昨天 17:12',
    '经开园区确认周二上午到货，请提前一天提供车牌号，我来登记。', 'batch-start')
  add('batch-me', 'forecast', '我', '今天 08:14',
    '两处园区的安排已确认。宝鸡机房进场许可还在审批，可以先预留周三的车辆吗？', 'batch-east')
  connect('forecast', 'batch-me')
  mail('forecast').cc = '张敏　陈晓'
  add('plan-start', 'meeting-notice', '朱宇成', '昨天 10:26',
    '明天下午两点召开年度计划评审会，请各地负责人提前整理二季度的项目进展。', null)
  add('plan-me', 'meeting-notice', '我', '昨天 15:40',
    '宝鸡的同事在客户现场，能否改为线上评审？', 'plan-start')
  connect('meeting-notice', 'plan-me')
  const attendees = names => names.split(', ').map((name, i) => ({
    name, email: name.replace(' ', '').toLowerCase() + '@huawei.com',
    online: i % 6 !== 5, busy: i % 4 === 2
  }))
  Object.assign(mail('meeting-notice'), {
    recipients: attendees('Zhao Bohai, Chen Xiao, Zhang Min, Wang Jiaqing, Li Dong, Wu Panpan, Liu Yuxuan, Lin Xiaoqing, Zhou Zihan, Zhang Zichen, Wang Jingyi, Cheng Xiaoyu, Deng Zhiming, Li Jiayi, Sun Haoran, Xu Wenjing, Chen Yizhou, Gao Ziyang, Zhao Mingyuan, Cao Xiaohan, Lin Zixuan, Zhou Xiaowen, Jiang Yutong, Han Yiming'),
    cc: attendees('Wang Yaping, Hao Wenjun, Liang Jiaxin, Sun Qingyang, Tang Xiaoyu, Fu Zixuan, Yu Haotian, Ma Yuchen, Yang Shanshan, Guo Wenbo, Luo Siyuan, Liu Xiaofeng, Xie Yutong, Song Zihan, Zheng Minghao, Shen Xiaoyu, Yu Jiaqi, Zhang Haoran, Yan Jiaming, Feng Jiayi, Qian Cheng, Lin Jing, Zhu Yiran, Wei Yiming'),
    attachmentCount: 12,
    forwarded: true, highPriority: true, hasAttachment: true,
    files: [
      ['年度计划评审议程.pdf', 1.2], ['年度目标分解.xlsx', 0.6],
      ['一季度复盘.pptx', 3.5], ['签约进度.xlsx', 0.4],
      ['回款明细.xlsx', 0.3], ['西安客户计划.pptx', 2.6],
      ['宝鸡客户计划.pptx', 1.8], ['资源申请表.xlsx', 0.2],
      ['跨部门协作清单.docx', 0.3], ['项目排期.pdf', 0.8],
      ['风险跟踪表.xlsx', 0.2], ['会议纪要模板.docx', 0.1]
    ].map(([name, size]) => ({name, size}))
  })
  add('meeting-topic', 'weekly-review', '李东', '周一 11:10',
    '明天周会请确认首批试点部门和账号开通数量。', null)
  connect('weekly-review', 'meeting-topic')
  let parent = null
  for (const entry of history) {
    Object.assign(entry, { group:'上周', time:entry.stamp.slice(-5), extra:false,
      conversationId:'result-1', replyTo:parent, quoteId:parent,
      folder: entry.sender === '我' ? '已发送' : '收件箱' })
    rows.push(entry)
    parent = entry.id
  }
  mail('quote-final').stamp = '上周四 16:42'
  connect('result-1', parent)
  mail('result-1').extra = false
}

function sameConversation(a, b) {
  if (!a || !b || a.account !== b.account) return false
  if (a.id === b.id) return true
  if (!a.conversationId || a.conversationId !== b.conversationId) return false
  if ([a,b].some(m => ['草稿箱','发件箱'].includes(m.folder))) return false
  return ![a,b].some(m => ['已删除','垃圾邮件'].includes(m.folder)) || a.folder === b.folder
}

function conversationFor(state, mail, sentAt) {
  if (!mail || !state.threaded) return mail ? [mail] : []
  return state.rows.filter(m => sameConversation(mail, m))
    .sort((a,b) => sentAt(b).localeCompare(sentAt(a)))
}

function collectThreads(state, hits, sentAt) {
  const groups = []
  const visited = new Set()
  for (const hit of hits) {
    if (visited.has(hit.id)) continue
    const all = conversationFor(state, hit, sentAt)
    all.forEach(m => visited.add(m.id))
    const matches = all.filter(m => hits.includes(m))
    const restricted = state.searchSession || state.filter !== '全部' ||
      ['未读邮件','旗标邮件'].includes(state.folder)
    const lead = restricted ? matches[0] : all.find(m => m.sender !== '我') || all[0]
    const summary = {
      ...lead, unread: all.some(m => m.unread),
      subject: lead.subject.replace(/^(?:(?:回复|re)[:：]\s*)+/i, ''),
      group: restricted ? lead.group : all[0].group
    }
    if (restricted && matches.length < all.length) {
      summary.preview = matches.length + ' 封匹配 · ' + (lead.preview || lead.body)
    }
    groups.push({lead, summary, matches, all})
  }
  if (state.searchSession) return groups
  return groups.sort((a,b) => (state.reverse ? 1 : -1) *
    sentAt(a.all[0]).localeCompare(sentAt(b.all[0])))
}

function quotedMessages(state, mail) {
  const result = []
  const seen = new Set([mail.id])
  let cursor = mail
  while (cursor.quoteId && !seen.has(cursor.quoteId)) {
    cursor = state.rows.find(m => m.id === cursor.quoteId && m.account === mail.account)
    if (!cursor) break
    seen.add(cursor.id)
    result.push(cursor)
  }
  return result
}

Object.defineProperty(__exports,"prepareConversations",{enumerable:true,get:()=>prepareConversations});
Object.defineProperty(__exports,"sameConversation",{enumerable:true,get:()=>sameConversation});
Object.defineProperty(__exports,"conversationFor",{enumerable:true,get:()=>conversationFor});
Object.defineProperty(__exports,"collectThreads",{enumerable:true,get:()=>collectThreads});
Object.defineProperty(__exports,"quotedMessages",{enumerable:true,get:()=>quotedMessages});
},
72:(__exports,__require)=>{

const data = {
  "inbox": [
    {
      "id": "meeting-notice",
      "encrypted": true,
      "important": true,
      "sender": "朱宇成",
      "subject": "今日 14:00｜陕西代表处年度计划评审",
      "preview": "各位好，下午的评审改为线上举行。请沿用原日历邀请中的 WeMeeting 会议号，预留 45 分钟。",
      "time": "09:42",
      "date": "今天",
      "unread": true
    },
    {
      "id": "forecast",
      "important": true,
      "starred": false,
      "sender": "吴盼盼",
      "subject": "请在午前确认下周到货批次",
      "preview": "西安两批设备已出库，宝鸡机房的进场时间仍待物业确认。今天中午锁定下周的运输计划。",
      "time": "09:18",
      "date": "今天",
      "selected": true
    },
    {
      "id": "inbox-weekly-report",
      "attachmentCount": 5,
      "forwarded": true,
      "sender": "吴盼盼",
      "subject": "伙伴与商业销售部周报｜4 月 13 日至 17 日",
      "preview": "各位好，本月累计签约 1,280 万元，完成月度目标的 80%。本周新增的两笔订单来自高校实验室扩容项目。",
      "time": "08:56",
      "date": "今天"
    },
    {
      "id": "withdraw",
      "mentioned": true,
      "sender": "郝文君",
      "subject": "差旅报销单撤核销失败，请协助核对",
      "preview": "博海，你好。昨天退回的差旅单修改了成本中心，重新提交时仍提示原凭证已核销。",
      "time": "08:31",
      "date": "今天"
    },
    {
      "id": "device-progress",
      "sender": "林静",
      "subject": "两项商机报备已通过审核",
      "preview": "本次提交的 3 项报备中，2 项已通过，另有 1 项需要补充客户授权信息。",
      "time": "07:54",
      "date": "今天"
    },
    {
      "id": "logistics",
      "sender": "赵诚",
      "subject": "运输更新｜首批设备已抵达西安",
      "preview": "运单 230132509 已于 17:10 到达西安分拨中心，预计明天上午送至高新园区。",
      "time": "昨天",
      "date": "昨天"
    },
    {
      "id": "plan-2026",
      "sender": "王雅萍",
      "subject": "年度工作计划更新｜补充二季度里程碑",
      "preview": "一季度实际数据已同步到共享计划表。明天下午评审前，请大家补齐二季度的关键节点。",
      "time": "昨天",
      "date": "昨天"
    },
    {
      "id": "weekly-budget",
      "sender": "张敏",
      "subject": "预算调整确认｜客户走访与伙伴培训",
      "preview": "两场伙伴培训合并后，场地费用预计节省 1.2 万元。建议将这部分预算用于新增的客户走访。",
      "time": "周二 16:24",
      "date": "本周"
    },
    {
      "id": "weekly-review",
      "sender": "陈晓",
      "subject": "项目周会纪要｜试点范围与验收分工",
      "preview": "今天会上确认先在研发一部开展试点，首批开放 30 个账号，运行一周后再评估扩容。",
      "time": "周二 11:35",
      "date": "本周"
    },
    {
      "id": "weekly-delivery",
      "sender": "李东",
      "subject": "交付排期更新｜周四下午现场联调",
      "preview": "客户已确认周四 14:00 至 17:00 可以进场。现场联调提前半小时开始，请大家同步调整日历。",
      "time": "周一 14:10",
      "date": "本周"
    },
    {
      "id": "result-2",
      "sender": "李东",
      "subject": "合同审批待补件｜请补充签章页",
      "preview": "博海，法务已核对完合同正文，目前只缺双方盖章页。补齐后我就能重新发起审批。",
      "time": "上周三 11:08",
      "date": "上周"
    },
    {
      "id": "lastweek-issues",
      "sender": "王佳青",
      "subject": "客户反馈周报｜8 项问题已解决 6 项",
      "preview": "本周收到 8 项客户反馈，其中 6 项已经客户验证通过，余下两项将在下周复测。",
      "time": "上周四 15:26",
      "date": "上周",
      "unread": true
    },
    {
      "id": "lastweek-training",
      "sender": "陈晓",
      "subject": "新版产品培训回放与练习已上线",
      "preview": "周一的培训录像已按章节拆分。新加入的同事可以先看账号配置，再跟着演示完成一次共享日历设置。",
      "time": "上周二 10:18",
      "date": "上周"
    }
  ],
  "top": [
    {
      "id": "result-1",
      "conversationId": "quote-review",
      "conversationCount": 4,
      "conversationUpdatedBy": "王芳",
      "conversationUpdatedAt": "今天08:50",
      "sender": "李东",
      "subject": "XX 项目最终报价请确认",
      "preview": "请你在周五前确认最终报价，如无问题我将提交客户。",
      "time": "周五 16:42",
      "timestamp": 5,
      "folder": "收件箱",
      "attachmentCount": 1,
      "reasons": [
        "李东发给你",
        "包含确认请求"
      ],
      "status": "待你确认"
    },
    {
      "id": "result-2",
      "sender": "李东",
      "subject": "合同审批待补件｜请补充签章页",
      "preview": "博海，法务已核对完合同正文，目前只缺双方盖章页。补齐后我就能重新发起审批。",
      "time": "周三 11:08",
      "timestamp": 3,
      "folder": "收件箱",
      "reasons": [
        "上周",
        "需要跟进"
      ],
      "status": "待你跟进"
    },
    {
      "id": "result-3",
      "sender": "李东",
      "subject": "客户上线测试名单待确认",
      "preview": "烦请确认测试名单并回复，客户希望今天同步最终版本。",
      "time": "周二 09:26",
      "timestamp": 2,
      "folder": "项目邮件",
      "reasons": [
        "发给我",
        "等待回复"
      ],
      "status": "待你跟进"
    }
  ],
  "conversation": [
    {
      "id": "quote-origin",
      "sender": "李东",
      "subject": "XX 项目报价初稿",
      "preview": "附件为报价初稿，请先审阅。",
      "time": "上周一 10:12",
      "timestamp": 1,
      "folder": "收件箱",
      "attachmentCount": 1
    },
    {
      "id": "quote-feedback",
      "sender": "我",
      "subject": "回复：XX 项目报价初稿",
      "preview": "两处服务项请按最新范围调整。",
      "time": "上周二 14:30",
      "timestamp": 2,
      "folder": "已发送"
    },
    {
      "id": "quote-final",
      "sender": "李东",
      "subject": "回复：XX 项目最终报价请确认",
      "preview": "已完成调整，请你在周五前确认最终报价。",
      "time": "上周五 16:42",
      "timestamp": 5,
      "folder": "收件箱",
      "attachmentCount": 1
    }
  ],
  "related": [
    {
      "id": "result-4",
      "sender": "李东",
      "subject": "华东项目风险清单更新",
      "preview": "本周新增两项交付风险，请协助跟进关闭计划。",
      "time": "上周四",
      "timestamp": 4,
      "folder": "项目邮件",
      "attachmentCount": 1
    },
    {
      "id": "result-5",
      "sender": "李东",
      "subject": "供应商交付日期待回传",
      "preview": "供应商尚未确认最终交付日期，建议明天再次催办。",
      "time": "上周三",
      "timestamp": 3,
      "folder": "收件箱"
    },
    {
      "id": "result-6",
      "sender": "李东",
      "subject": "客户会议纪要确认",
      "preview": "请确认会议纪要中的责任人与时间节点。",
      "time": "上周二",
      "timestamp": 2,
      "folder": "收件箱",
      "attachmentCount": 1
    },
    {
      "id": "result-7",
      "sender": "李东",
      "subject": "系统升级问题汇总",
      "preview": "三家供应商反馈了兼容性与停机窗口问题。",
      "time": "上周一",
      "timestamp": 1,
      "folder": "存档"
    }
  ],
  "details": {
    "inbox-weekly-report": {
      "sender": "吴盼盼",
      "subject": "伙伴与商业销售部周报｜4 月 13 日至 17 日",
      "date": "2026-04-17 08:56",
      "files": [
        {
          "name": "销售周报.pdf",
          "size": 12
        },
        {
          "name": "经营指标.xlsx",
          "size": 8
        },
        {
          "name": "客户走访.pptx",
          "size": 36
        },
        {
          "name": "项目进度.docx",
          "size": 4
        },
        {
          "name": "市场资料.zip",
          "size": 40
        }
      ],
      "recipients": [
        {
          "name": "Wangzhuyu (A)",
          "busy": true,
          "online": true
        },
        {
          "name": "WangDanYi",
          "online": true
        },
        {
          "name": "Huangfeng (Erain)",
          "online": false
        },
        {
          "name": "LiJiaRong",
          "online": true
        }
      ],
      "cc": [
        {
          "name": "WangJiaQing",
          "online": true
        },
        {
          "name": "Wangyibo",
          "busy": true,
          "online": true
        },
        {
          "name": "WangHaoJie",
          "online": false
        },
        {
          "name": "ZhangJingFei",
          "online": true
        },
        {
          "name": "LiMing",
          "online": true
        },
        {
          "name": "ZhaoYun",
          "online": true
        },
        {
          "name": "ChenXiao",
          "online": true
        },
        {
          "name": "SunWei",
          "busy": true, "online": true
        }
      ],
      "kind": "report",
      "content": {
        "lead": "各位好，本月累计签约 1,280 万元，完成月度目标的 80%。本周新增的两笔订单来自高校实验室扩容项目。",
        "heading": "本周客户进展",
        "items": [
          "西安 · 高等教育｜两所高校已确认扩容清单，首批设备下周一到校。",
          "宝鸡 · 智慧园区｜完成机房勘察。客户同意分两批进场，首批安装时间待物业确认。",
          "咸阳 · 伙伴培训｜12 家伙伴参加方案演练，收集到 6 条产品建议。"
        ],
        "metrics": [
          [
            "本月签约",
            "1,280 万元"
          ],
          [
            "月度目标",
            "1,600 万元"
          ],
          [
            "目标达成率",
            "80%"
          ]
        ]
      }
    },
    "meeting-notice": {
      "sender": "朱宇成",
      "subject": "今日 14:00｜陕西代表处年度计划评审",
      "date": "今天 09:42",
      "recipients": "赵博海　陈晓　张敏　王佳青　李东",
      "body": "会议将于本周四 14:00 在 WeMeeting 召开，请提前准备工作计划。",
      "content": {
        "lead": "各位好，下午的评审改为线上举行。请沿用原日历邀请中的 WeMeeting 会议号，预留 45 分钟。",
        "heading": "会议议程",
        "items": [
          "14:00　回顾一季度签约和回款进度。",
          "14:10　西安、宝鸡两地负责人分别介绍二季度重点客户。",
          "14:30　确认需要跨部门协调的资源和负责人。"
        ]
      }
    },
    "forecast": {
      "sender": "吴盼盼",
      "subject": "请在午前确认下周到货批次",
      "date": "今天 09:18",
      "recipients": "赵博海　王雅萍　朱宇成",
      "body": "请关注本周重点客户交付预测，及时同步风险与资源需求。",
      "content": {
        "lead": "西安两批设备已出库，宝鸡机房的进场时间仍待物业确认。今天中午锁定下周的运输计划。",
        "heading": "请核对以下安排",
        "items": [
          "西安高新园区｜周一上午，首批 24 台，由张敏现场签收。",
          "西安经开园区｜周二下午，第二批 16 台，需提前登记车牌。",
          "宝鸡数据中心｜暂留周三上午的车辆，等进场许可后再发货。"
        ]
      }
    },
    "withdraw": {
      "sender": "郝文君",
      "subject": "差旅报销单撤核销失败，请协助核对",
      "date": "今天 08:31",
      "recipients": "张敏　赵博海",
      "body": "@zhaobohai 当前单据撤核销失败，还请协助定位并反馈处理进展，谢谢。",
      "content": {
        "lead": "博海，你好。昨天退回的差旅单修改了成本中心，重新提交时仍提示原凭证已核销。",
        "heading": "单据记录",
        "items": [
          "报销单号｜TR-0416-083，西安至宝鸡客户走访。",
          "最近操作｜今天 08:20 撤回单据，08:28 再次提交。"
        ]
      }
    },
    "logistics": {
      "sender": "赵诚",
      "subject": "运输更新｜首批设备已抵达西安",
      "date": "昨天 17:28",
      "recipients": "我",
      "body": "您关注的物流单号已有新进度，请登录系统查看详细轨迹。",
      "content": {
        "lead": "运单 230132509 已于 17:10 到达西安分拨中心，预计明天上午送至高新园区。",
        "heading": "签收信息",
        "items": [
          "送货地点｜园区二号楼一层收货区。",
          "货物明细｜交换机 8 箱，随箱配件 2 箱。"
        ]
      }
    },
    "plan-2026": {
      "sender": "王雅萍",
      "subject": "年度工作计划更新｜补充二季度里程碑",
      "date": "昨天 15:20",
      "recipients": "我",
      "body": "请于本周五前反馈工作计划与需要协同的事项。",
      "content": {
        "lead": "一季度实际数据已同步到共享计划表。明天下午评审前，请大家补齐二季度的关键节点。",
        "heading": "本次只需更新两列",
        "items": [
          "里程碑｜填写客户可以验收的交付结果和日期。",
          "资源需求｜注明所需人员、投入天数及最晚到位时间。"
        ]
      }
    },
    "weekly-budget": {
      "sender": "张敏",
      "subject": "预算调整确认｜客户走访与伙伴培训",
      "date": "周二 16:24",
      "recipients": "我",
      "body": "费用分配表已更新，请核对本周预算调整并反馈意见。",
      "content": {
        "lead": "两场伙伴培训合并后，场地费用预计节省 1.2 万元。建议将这部分预算用于新增的客户走访。",
        "heading": "调整明细",
        "items": [
          "培训场地费由 3.6 万元调至 2.4 万元。",
          "客户走访费由 2 万元调至 3.2 万元，两项合计保持 5.6 万元。"
        ]
      }
    },
    "weekly-review": {
      "sender": "陈晓",
      "subject": "项目周会纪要｜试点范围与验收分工",
      "date": "周二 11:35",
      "recipients": "我",
      "body": "本周项目周会行动项已整理，请查看负责人和截止时间。",
      "content": {
        "lead": "今天会上确认先在研发一部开展试点，首批开放 30 个账号，运行一周后再评估扩容。",
        "heading": "本周行动项",
        "items": [
          "李东｜周三前确认试点名单和部门归属。",
          "陈晓｜周四上午完成账号开通，抽查登录权限。",
          "赵博海｜周五整理首轮反馈，标注影响日常工作的项目。"
        ]
      }
    },
    "weekly-delivery": {
      "sender": "李东",
      "subject": "交付排期更新｜周四下午现场联调",
      "date": "周一 14:10",
      "recipients": "我",
      "body": "周四交付窗口已与客户确认，请按更新后的排期准备交付。",
      "content": {
        "lead": "客户已确认周四 14:00 至 17:00 可以进场。现场联调提前半小时开始，请大家同步调整日历。",
        "heading": "现场安排",
        "items": [
          "13:40　在园区南门集合，凭身份证换取访客证。",
          "14:00　完成网络连通性检查和账号验证。",
          "16:30　与客户核对验收记录，留出半小时处理遗漏项。"
        ]
      }
    },
    "lastweek-issues": {
      "sender": "王佳青",
      "subject": "客户反馈周报｜8 项问题已解决 6 项",
      "date": "上周四 15:26",
      "recipients": "我",
      "body": "上周客户反馈的问题与处理进度已汇总。请查看仍需跟进的事项和对应负责人。",
      "content": {
        "lead": "本周收到 8 项客户反馈，其中 6 项已经客户验证通过，余下两项将在下周复测。",
        "heading": "待复测问题",
        "items": [
          "通讯录同步延迟｜已调整同步间隔，周一由陈晓回访。",
          "会议邀请时区偏差｜已复现跨时区场景，周二由研发提供修复版本。"
        ]
      }
    },
    "lastweek-training": {
      "sender": "陈晓",
      "subject": "新版产品培训回放与练习已上线",
      "date": "上周二 10:18",
      "recipients": "我",
      "body": "新版产品培训材料和录屏已上传，请查收并转给需要的同事。",
      "content": {
        "lead": "周一的培训录像已按章节拆分。新加入的同事可以先看账号配置，再跟着演示完成一次共享日历设置。",
        "heading": "回放索引",
        "items": [
          "00:00　首次登录与多设备同步。",
          "08:30　创建团队日历，设置成员可见范围。",
          "21:15　常见权限问题排查与答疑。"
        ]
      }
    },
    "result-1": {
      "sender": "李东",
      "subject": "XX 项目最终报价请确认",
      "date": "上周五 16:42",
      "recipients": "我",
      "body": "报价已按最新服务范围完成调整。请你在本周五前确认最终报价，如无问题我将提交客户。",
      "attachment": "XX项目最终报价_v6.pdf"
    },
    "quote-origin": {
      "sender": "李东",
      "subject": "XX 项目报价初稿",
      "date": "上周一 10:12",
      "recipients": "我",
      "body": "附件为 XX 项目报价初稿，请先审阅服务范围和实施周期。",
      "attachment": "XX项目报价初稿.pdf"
    },
    "quote-feedback": {
      "sender": "我",
      "subject": "回复：XX 项目报价初稿",
      "date": "上周二 14:30",
      "recipients": "李东",
      "body": "两处服务项请按最新范围调整，并补充驻场支持费用。"
    },
    "quote-final": {
      "sender": "李东",
      "subject": "回复：XX 项目最终报价请确认",
      "date": "上周五 16:42",
      "recipients": "我",
      "body": "已完成两处服务项与驻场支持费用调整，请你在周五前确认最终报价。",
      "attachment": "XX项目最终报价_v6.pdf"
    },
    "result-2": {
      "sender": "李东",
      "subject": "合同审批待补件｜请补充签章页",
      "date": "上周三 11:08",
      "recipients": "我",
      "body": "合同审批材料还缺最后一页盖章件，请补齐后回复，我再发起审批流程。",
      "content": {
        "lead": "博海，法务已核对完合同正文，目前只缺双方盖章页。补齐后我就能重新发起审批。",
        "heading": "扫描件要求",
        "items": [
          "请保留整页边缘、合同编号和骑缝章。",
          "核对签署日期后，将签章页并入合同正文最后一页。"
        ]
      }
    },
    "result-3": {
      "sender": "李东",
      "subject": "客户上线测试名单待确认",
      "date": "上周二 09:26",
      "recipients": "我",
      "body": "客户希望今天同步最终测试名单，烦请确认名单并回复。"
    },
    "result-4": {
      "sender": "李东",
      "subject": "华东项目风险清单更新",
      "date": "上周四",
      "recipients": "我",
      "body": "本周新增两项交付风险，请协助跟进关闭计划。",
      "attachment": "华东项目风险清单.xlsx"
    },
    "result-5": {
      "sender": "李东",
      "subject": "供应商交付日期待回传",
      "date": "上周三",
      "recipients": "我",
      "body": "供应商尚未确认最终交付日期，建议明天再次催办。"
    },
    "result-6": {
      "sender": "李东",
      "subject": "客户会议纪要确认",
      "date": "上周二",
      "recipients": "我",
      "body": "请确认会议纪要中的责任人与时间节点。",
      "attachment": "客户会议纪要.docx"
    },
    "result-7": {
      "sender": "李东",
      "subject": "系统升级问题汇总",
      "date": "上周一",
      "recipients": "我",
      "body": "三家供应商反馈了兼容性与停机窗口问题。"
    },
    "device-progress": {
      "date": "今天 07:54",
      "recipients": "赵博海　王佳青　李东",
      "sender": "林静",
      "subject": "两项商机报备已通过审核",
      "content": {
        "lead": "本次提交的 3 项报备中，2 项已通过，另有 1 项需要补充客户授权信息。",
        "heading": "审核结果",
        "items": [
          "西安实验室扩容、咸阳园区改造｜报备已生效，保护期至 7 月 15 日。",
          "宝鸡数据中心｜授权书缺少有效期，请由合作伙伴补齐后重新提交。"
        ]
      }
    }
  }
}

const coremailMessages = [
  {
    id: 'cm-workshop', sender: '林晓晴', email: 'linxiaoqing@coremail.cn',
    subject: '广州用户沙龙｜请确认演示顺序', date: '今天', time: '10:35',
    stamp: '2026-04-17 10:35', unread: true,
    preview: '周五在天河会场彩排。请确认先演示邮件归档，还是先介绍团队日历。'
  },
  {
    id: 'cm-library', sender: '陈一舟', email: 'chenyizhou@coremail.cn',
    subject: '帮助中心新增迁移指南', date: '昨天', time: '16:20',
    stamp: '2026-04-16 16:20',
    preview: '新指南已上线，补充了通讯录导入和旧邮箱自动转发的操作步骤。'
  },
  {
    id: 'cm-studio', sender: '周子涵', email: 'zhouzihan@example.org',
    subject: '播客第三期剪辑完成', date: '本周', time: '11:25',
    stamp: '2026-04-14 11:25',
    preview: '本期访谈时长 28 分钟，开场音乐已换成上次试听的钢琴版本。'
  },
  {
    id: 'cm-invitation', sender: '我', recipients: '林晓晴', folder: '草稿箱',
    subject: '沙龙嘉宾邀请函初稿', date: '今天', time: '08:45',
    stamp: '2026-04-17 08:45', preview: '诚邀您参加广州用户沙龙，分享企业协作经验。'
  },
  {
    id: 'cm-feedback', sender: '我', recipients: '陈一舟', folder: '已发送',
    subject: '官网试用表单反馈', date: '上周', time: '15:12',
    stamp: '2026-04-09 15:12', preview: '试用申请已收到回执，建议在回执中补充客服工作时间。'
  }
]

Object.defineProperty(__exports,"data",{enumerable:true,get:()=>data});
Object.defineProperty(__exports,"coremailMessages",{enumerable:true,get:()=>coremailMessages});
},
73:(__exports,__require)=>{

const reportArchive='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'

Object.defineProperty(__exports,"reportArchive",{enumerable:true,get:()=>reportArchive});
},
74:(__exports,__require)=>{

const searchConfig = {
  fields: ['全部', '发件人', '收件人', '主题', '附件', '正文'],
  steps: ['解析搜索条件', '匹配相关邮件', '整理结果与来源'],
  reasons: ['结果不相关', '遗漏重要邮件', '直接答案不准确', '状态判断错误', '摘要过于笼统', '其他'],
  scan: { current: 2, total: 10 }
}

const fragment = /今天|本周|上周|发给我|发来的|跟进和确认|跟进|待确认|确认|审批|未读|带附件|有附件|交付延期|交付|报价|项目|会议|合同|周报|供应商|王经理/g

function parseSearch(query, rows) {
  const people = rows.flatMap(m => [m.author, m.sender]).filter(name => name && name !== '我' && query.includes(name))
  const parts = [...new Set([...people, ...(query.match(fragment) || [])])]
    .sort((a, b) => b.length - a.length)
  const terms = parts.filter((part, i) => !parts.slice(0, i).some(other => other.includes(part)))
  return terms.length ? terms.sort((a, b) => query.indexOf(a) - query.indexOf(b)) : [query].filter(Boolean)
}

function suggestSearch(query, rows, examples) {
  if (!query) return []
  const suffixes = ['本周', '带附件', '未读', '待跟进'].filter(term => {
    if (term === '本周') return !/今天|本周|上周/.test(query)
    if (term === '待跟进') return !query.includes('跟进')
    return !query.includes(term)
  })
  const choices = [query, ...examples.filter(text => text.includes(query)),
    ...suffixes.map(term => query + ' ' + term)]
  return [...new Set(choices)].slice(0, 5).map(text => ({
    text, fragments: parseSearch(text, rows).filter(part => part !== text)
  }))
}

function groupSearch(rows, thread) {
  const cards = rows.map(mail => ({
    mail, children: thread.filter(child => child.parentId === mail.id && child.account === mail.account && child.folder !== '已删除')
  }))
  const best = cards.filter(({mail}) => mail.rank && mail.rank <= 2)
  if (!best.length && cards.length) best.push(cards[0])
  return [
    { id: 'best', title: '最佳匹配', cards: best },
    { id: 'more', title: '更多搜索结果', cards: cards.filter(card => !best.includes(card)) }
  ].filter(group => group.cards.length)
}

async function summarizeSearch(groups) {
  const cards = groups.flatMap(group => group.cards)
  const pending = cards.filter(({mail}) => mail.status).length
  return {
    text: '找到 ' + cards.length + ' 封相关邮件' + (pending ? '，其中 ' + pending + ' 封待处理' : '') + '。',
    items: cards.slice(0, 3).map(({mail}) => ({
      id: mail.id, text: mail.sender + '：' + (mail.preview || mail.subject)
    }))
  }
}

Object.defineProperty(__exports,"searchConfig",{enumerable:true,get:()=>searchConfig});
Object.defineProperty(__exports,"parseSearch",{enumerable:true,get:()=>parseSearch});
Object.defineProperty(__exports,"suggestSearch",{enumerable:true,get:()=>suggestSearch});
Object.defineProperty(__exports,"groupSearch",{enumerable:true,get:()=>groupSearch});
Object.defineProperty(__exports,"summarizeSearch",{enumerable:true,get:()=>summarizeSearch});
},
75:(__exports,__require)=>{
const contactTitle=__require(76)["contactTitle"];
const directoryOptions=__require(76)["directoryOptions"];
const directoryClick=__require(76)["directoryClick"];
const component=__require(4)["renderHtmlComponent"];
const renderPrimaryNavigationSidebar=__require(81)["renderPrimaryNavigationSidebar"];
const createCalendar=__require(84)["createCalendar"];
const openSettingsModal=__require(87)["openSettingsModal"];
const applyRailIcons=__require(65)["applyRailIcons"];
const COMPOSE_ICON_SVG=__require(65)["COMPOSE_ICON_SVG"];
const watch=__require(66)["watch"];
const act=__require(66)["act"];
const state=__require(66)["state"];
const accounts=__require(66)["accounts"];







function bindNavigation(host) {
  const pane = host.closest('[data-pattern-region="primary-navigation"]'),
    root = pane.closest('[data-pattern]')
  root.classList.add('tui-pattern-runtime--nav-block')
  root.querySelector('[data-pattern-title-segment="primary-navigation"]')?.remove()
  pane.classList.add('tui-pattern-runtime__pane--block')
  const brand = { logoSrc: "./public/library/assets/72a19c128e688937737ccacb0df1f49c893b6506d45c2573199cad9fe367f9fd.png" }
  const apps = ['邮件', '日历', '联系人']
  let collapsed = false,
    lastApp = -1,
    previousWidth = ''
  pane.addEventListener('primarynavcollapsechange', (e) => {
    collapsed = e.detail.collapsed
    if (collapsed) previousWidth = root.style.getPropertyValue('--layout-sidebar-width')
    root.style.setProperty('--layout-sidebar-width', collapsed ? '64px' : previousWidth)
    if (
      !collapsed &&
      pane.querySelector('[data-block="collapsible-navigation-group"][data-collapsed="true"]')
    )
      renderNavigation(state, true)
  })
  const syncTitle = contactTitle(root)
  let lastDirectory
  const calendar = createCalendar(root, pane, () => renderNavigation(state, true))
  const renderNavigation = (s, force = false) => {
    const active = calendar.active ? 1 : Math.max(0, apps.indexOf(s.folder))
    const contacts = active === 2
    syncTitle(contacts)
    const options = contacts ? directoryOptions() : null
    const directory = JSON.stringify(options)
    if (!force && active === lastApp && directory === lastDirectory) return
    lastDirectory = directory
    lastApp = active
    const primaryItems = apps.map((label, i) => ({
      label,
      iconName: 'primary-level/' + ['mail', 'calendar', 'contacts'][i],
      selected: i === active
    }))
    pane.innerHTML = renderPrimaryNavigationSidebar({
      variant: 'two-level',
      brandLabel: 'Coremail',
      collapsed,
      primaryItems,
      ...(options || (calendar.active
        ? calendar.options(s.account)
        : { primaryAction: { label: '写邮件' }, groups: accounts.map((label) => ({ label, items: [] })) }))
    })
    const bar = pane.querySelector('.tui-block-primary-nav__bottom > nav')
    bar.insertAdjacentHTML(
      'beforeend',
      component('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'primary-level/settings',
        label: '设置',
        extraAttrs: ' data-open-settings title="设置"'
      })
    )
    applyRailIcons(bar)
    if (calendar.active) calendar.bindSidebar()
    else if (!contacts) pane.querySelector('[data-menu-block]').replaceChildren(host)
    const compose = pane.querySelector('button[data-variant^="secondary"]')
    compose.setAttribute('aria-label', contacts ? '新建联系人' : calendar.active ? '新建日程' : '写邮件')
    if (!calendar.active && !contacts) {
      const composeSvg = compose.querySelector('svg')
      if (composeSvg) composeSvg.outerHTML = COMPOSE_ICON_SVG
    }
    pane.querySelector('[data-slot="logo"] img').src = brand.logoSrc
  }
  const stop = watch(renderNavigation)
  const onPaneClick = (e) => {
    if (e.target.closest('[data-open-settings]')) {
      openSettingsModal(pane.ownerDocument, state.account)
      return
    }
    const app = e.target.closest('[data-component="primary-navigation-item"]')
    if (app) {
      const i = [...pane.querySelectorAll('[data-component="primary-navigation-item"]')].indexOf(app)
      if (i === 1) {
        if (state.folder === '联系人') host.dispatchEvent(new CustomEvent('openfolder', { detail: '收件箱' }))
        calendar.open()
        return
      }
      if (calendar.active) {
        calendar.close()
        if (!i && !apps.includes(state.folder)) return
      }
      host.dispatchEvent(new CustomEvent('openfolder', { detail: i ? apps[i] : '收件箱' }))
      return
    }
    if (calendar.active) return calendar.sidebarClick(e)
    if (state.folder === '联系人') return directoryClick(e, pane)
    if (e.target.closest('button[aria-label="写邮件"]')) act('do-compose')
  }
  pane.addEventListener('click', onPaneClick)
  return () => {
    pane.removeEventListener('click', onPaneClick)
    stop()
    syncTitle(false)
    calendar.close()
  }
}

Object.defineProperty(__exports,"bindNavigation",{enumerable:true,get:()=>bindNavigation});
},
76:(__exports,__require)=>{
const avatarState=__require(24)["avatarState"];
const render=__require(4)["renderHtmlComponent"];
const renderIconButtonGroup=__require(77)["renderIconButtonGroup"];
const readDirectory=__require(78)["readDirectory"];
const addGroup=__require(78)["addGroup"];
const addContact=__require(78)["addContact"];
const deleteContacts=__require(78)["deleteContacts"];
const act=__require(66)["act"];
const update=__require(66)["update"];
const esc=__require(66)["escape"];
const card=__require(80)["card"];
const settingRow=__require(80)["settingRow"];







const fields = {
  email: '电子邮箱', phone: '手机号码', tel: '办公电话', department: '部门',
  title: '职位', address: '办公地址', group: '所属分组', notes: '备注'
}
let book = readDirectory()
let current = book.rows[0]
let query = ''
let resetScroll = false
let multi = false
const selected = new Set()

function reload(group = book.group, id = current?.id, index = 0) {
  book = readDirectory(group, query)
  current = book.rows.find(row => row.id === id) || book.rows[Math.min(index, book.rows.length - 1)]
  selected.clear()
  update({})
}

function switchGroup(group, id = null) {
  query = ''
  resetScroll = true
  multi = false
  reload(group, id)
}

function remove(ids) {
  const index = book.rows.slice(0, book.rows.indexOf(current)).filter(row => !ids.has(row.id)).length
  deleteContacts(ids)
  multi = false
  reload(book.group, current?.id, index)
}

function directoryOptions() {
  return {
    primaryAction: { label: '新建联系人' },
    groups: [{
      label: '个人通讯录',
      items: [
        ...book.items.map(item => ({ ...item, selected: item.label === book.group, icon: 'navigation/contacts' })),
        { label: '新建组', icon: 'action/add' }
      ]
    }]
  }
}

function directoryClick(event, pane) {
  const button = event.target.closest('button')
  if (!button) return
  if (button.getAttribute('aria-label') === '新建联系人') return openForm(pane, false)
  if (!button.matches('[data-component="sidebar"]')) return
  const group = button.closest('[data-block="collapsible-navigation-group"], [data-nav-group-items]')
  const index = [...group.querySelectorAll('[data-component="sidebar"]')].indexOf(button)
  if (index === book.items.length) openForm(pane, true)
  else if (book.items[index]) switchGroup(book.items[index].label)
}

function openForm(pane, groupOnly) {
  const box = pane.ownerDocument.createElement('dialog')
  box.className = 'cm-dialog contact-dialog'
  const title = groupOnly ? '新建组' : '新建联系人'
  box.setAttribute('aria-label', title)
  const inputs = groupOnly ? { name: '组名' } : { name: '姓名', ...fields }
  box.innerHTML = `<form class="u-type-body-m"><strong class="u-type-title-s">${title}</strong>
    ${Object.entries(inputs).map(([key, label]) => {
      if (key === 'group') return '<label>所属分组<input readonly value="' + esc(book.group) + '"></label>'
      const required = key === 'name' || key === 'email'
      return `<label>${label}${required ? ' *' : ''}<input name="${key}" type="${key === 'email' ? 'email' : 'text'}"
        maxlength="${key === 'name' ? 32 : 160}" ${required ? 'required' : ''}></label>`
    }).join('')}
    <footer>${render('button', { label: '取消', variant: 'ghost' })}
    ${render('button', { label: '保存', variant: 'primary' })}</footer></form>`
  const form = box.querySelector('form')
  const [cancel, save] = form.querySelectorAll('button')
  cancel.type = 'button'
  cancel.onclick = () => box.close()
  save.type = 'submit'
  const name = form.elements.namedItem('name')
  name.oninput = () => name.setCustomValidity('')
  form.onsubmit = event => {
    event.preventDefault()
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]))
    if (!values.name || (groupOnly && !addGroup(values.name))) {
      name.setCustomValidity(values.name ? '请使用其他组名' : '请输入' + inputs.name)
      name.reportValidity()
      return
    }
    box.close()
    if (groupOnly) switchGroup(values.name)
    else switchGroup(book.group, addContact(values, book.group))
  }
  box.onclose = () => box.remove()
  pane.ownerDocument.body.append(box)
  box.showModal()
}

function contactTitle(root) {
  const search = root.ownerDocument.createElement('span')
  const actions = root.ownerDocument.createElement('div')
  actions.className = 'contact-actions'
  search.className = 'contact-search'
  search.innerHTML = render('search', { variant: 'default', placeholder: '搜索联系人' })
  const input = search.querySelector('input')
  const clear = search.querySelector('[data-slot="clear"]')
  let mailSearch, mailActions
  input.oninput = () => {
    resetScroll = true
    query = input.value
    reload()
  }
  clear.onclick = () => {
    input.value = ''
    input.oninput()
    input.focus()
  }
  actions.onclick = event => {
    const button = event.target.closest('button')
    if (!button || !current) return
    if (button === actions.firstElementChild) remove(new Set([current.id]))
    else act('do-compose', current.email)
  }
  return active => {
    if (!active) {
      if (search.isConnected) {
        search.replaceWith(mailSearch)
        actions.replaceWith(mailActions)
        query = ''
        multi = false
        selected.clear()
        book = readDirectory()
        current = book.rows[0]
      }
      return
    }
    if (!search.isConnected) {
      mailSearch = root.querySelector('[data-tui-behavior="do-search"]')
      mailActions = root.querySelector('[data-block="titlebar-action-overflow"]')
      mailSearch.replaceWith(search)
      mailActions.replaceWith(actions)
    }
    if (input.value !== query) input.value = query
    clear.hidden = !query
    const button = (label, icon) => render('button', {
      label, icon, variant: 'ghost', mode: 'icon-text', disabled: !current
    })
    actions.innerHTML = button('删除联系人', 'action/delete') + button('写信', 'navigation/sent')
  }
}

function checkbox(label, checked, disabled = false) {
  return render('checkbox', { label: '', description: '', ariaLabel: label, checked, disabled })
}

function renderContacts(host) {
  const count = selected.size
  const all = multi ? checkbox('全选', count > 0 && count === book.rows.length, !book.rows.length) : ''
  const actions = renderIconButtonGroup({
    size: 'standard', ariaLabel: '联系人列表操作',
    items: [
      multi ? { id: 'batch', label: '批量删除', icon: 'action/delete', disabled: !count }
        : { id: 'refresh', label: '刷新', icon: 'action/refresh' },
      { id: 'multi', label: multi ? '取消多选' : '多选', icon: 'action/multi-select' }
    ]
  })
  const cards = book.rows.map(row => {
    const active = multi ? selected.has(row.id) : current === row
    return `<div class="person" data-person="${row.id}" role="button" tabindex="0" aria-pressed="${active}">
      ${multi ? checkbox('选择 ' + row.name, active) : ''}
      ${avatarState(row)}
      <div><strong data-typography-role="body-l">${esc(row.name)}</strong>
      <div data-typography-role="body-m">${esc(row.email)}</div></div></div>`
  })
  const top = host.querySelector('.contact-list-scroll')?.scrollTop || 0
  host.innerHTML = `<div class="mail-line"><div class="mail-heading">${all}
    <strong data-typography-role="title-s">${multi ? '已选择 ' + count + ' 位' : esc(book.group)}</strong>
    </div>${actions}</div><div class="contact-list-scroll">${cards.join('') || (query ? '未找到匹配的联系人' : '暂无联系人')}</div>`
  host.querySelector('.contact-list-scroll').scrollTop = resetScroll ? 0 : top
  resetScroll = false
  host.querySelector('[data-action="multi"]').setAttribute('aria-pressed', String(multi))
  if (multi) host.querySelector('.mail-heading input').indeterminate = count > 0 && count < book.rows.length
}

function contactClick(event) {
  const target = event.target
  if (target.closest('label') && !target.matches('input')) return
  const action = target.closest('[data-action]')?.dataset.action
  if (action === 'refresh') return reload()
  if (action === 'batch' && selected.size) return remove(selected)
  if (action === 'multi') {
    multi = !multi
    selected.clear()
  } else if (target.matches('.mail-heading input')) {
    selected.clear()
    if (target.checked) book.rows.forEach(row => selected.add(row.id))
  } else {
    const id = target.closest('[data-person]')?.dataset.person
    if (!id) return
    if (!multi) current = book.rows.find(row => row.id === id)
    else if (selected.has(id)) selected.delete(id)
    else selected.add(id)
  }
  update({})
}

function contactDetail() {
  if (!current) return '<p data-typography-role="body-l">暂无联系人详情</p>'
  const subtitle = [current.title, current.department].filter(Boolean).join(' · ')
  const rows = Object.entries(fields).map(([key, label]) =>
    settingRow(label, '', '<span class="contact-value" title="' + esc(current[key]) + '" data-typography-role="body-l">' +
      esc(current[key] || '—') + '</span>'))
  return `<div class="contact-profile">${avatarState(current)}
    <div><strong data-typography-role="title-m">${esc(current.name)}</strong>
    <div data-typography-role="body-m">${esc(subtitle)}</div></div></div>
    <div class="contact-fields">${card(...rows)}</div>`
}

Object.defineProperty(__exports,"directoryOptions",{enumerable:true,get:()=>directoryOptions});
Object.defineProperty(__exports,"directoryClick",{enumerable:true,get:()=>directoryClick});
Object.defineProperty(__exports,"contactTitle",{enumerable:true,get:()=>contactTitle});
Object.defineProperty(__exports,"renderContacts",{enumerable:true,get:()=>renderContacts});
Object.defineProperty(__exports,"contactClick",{enumerable:true,get:()=>contactClick});
Object.defineProperty(__exports,"contactDetail",{enumerable:true,get:()=>contactDetail});
},
77:(__exports,__require)=>{
const renderButton=__require(17)["renderButton"];
const escapeHtml=__require(9)["escapeHtml"];



const DEFAULT_ICON_BUTTON_GROUP_ITEMS = Object.freeze([
  Object.freeze({ id: "reply", label: "回复", iconName: "action/reply" }),
  Object.freeze({ id: "reply-all", label: "全部回复", iconName: "action/reply-all" }),
  Object.freeze({ id: "forward", label: "转发", iconName: "action/forward" }),
  Object.freeze({ id: "delete", label: "删除", iconName: "action/delete" })
]);

/**
 * 渲染正式共享 Block「图标按钮组」（icon-button-group）。
 * 内部严格复用标准 button 组件（纯图标 Ghost），支持 2 / 3 / 4 个及任意数量。
 */
function renderIconButtonGroup({
  items,
  count,
  variant = "ghost",
  size = "standard",
  ariaLabel = "图标按钮组",
  disabled = false,
  className = ""
} = {}) {
  const source = Array.isArray(items) && items.length ? items : DEFAULT_ICON_BUTTON_GROUP_ITEMS;
  const rawCount = Number.isFinite(count) ? Math.round(count) : source.length;
  const clampedCount = Math.max(1, Math.min(source.length, rawCount));
  const resolvedItems = source.slice(0, clampedCount);
  const resolvedSize = size === "small" ? "small" : "standard";
  const resolvedVariant = variant || "ghost";
  const classes = ["tui-block-icon-button-group", className].filter(Boolean).join(" ");

  const buttonsMarkup = resolvedItems.map((item, index) => {
    const label = item?.label ?? item?.id ?? `操作 ${index + 1}`;
    const iconName = item?.iconName ?? item?.icon ?? "action/more";
    const itemDisabled = Boolean(disabled || item?.disabled);
    return renderButton({
      label,
      variant: resolvedVariant,
      size: resolvedSize,
      mode: "icon",
      iconName,
      disabled: itemDisabled,
      state: itemDisabled ? "disabled" : "default",
      extraAttrs: ` title="${escapeHtml(label)}" data-action="${escapeHtml(item?.id ?? `action-${index + 1}`)}"`
    });
  }).join("");

  return `<div class="${escapeHtml(classes)}" data-block="icon-button-group" data-count="${clampedCount}" data-variant="${escapeHtml(resolvedVariant)}" data-size="${resolvedSize}" role="group" aria-label="${escapeHtml(ariaLabel)}">${buttonsMarkup}</div>`;
}

Object.defineProperty(__exports,"DEFAULT_ICON_BUTTON_GROUP_ITEMS",{enumerable:true,get:()=>DEFAULT_ICON_BUTTON_GROUP_ITEMS});
Object.defineProperty(__exports,"renderIconButtonGroup",{enumerable:true,get:()=>renderIconButtonGroup});
},
78:(__exports,__require)=>{



Object.defineProperty(__exports,"recipientPresence",{enumerable:true,get:()=>__require(79)["recipientPresence"]});
Object.defineProperty(__exports,"displayName",{enumerable:true,get:()=>__require(79)["displayName"]});
Object.defineProperty(__exports,"readDirectory",{enumerable:true,get:()=>__require(79)["readDirectory"]});
Object.defineProperty(__exports,"addContact",{enumerable:true,get:()=>__require(79)["addContact"]});
Object.defineProperty(__exports,"addGroup",{enumerable:true,get:()=>__require(79)["addGroup"]});
Object.defineProperty(__exports,"deleteContacts",{enumerable:true,get:()=>__require(79)["deleteContacts"]});
},
79:(__exports,__require)=>{

const all = '所有联系人'
const test = '测试联系人'
const groups = [all, test]
const samples = [
  ['李东', 'lidong', '伙伴与商业销售部', '客户经理', '深圳 A 座 301', test, '负责渠道合作'],
  ['张敏', 'zhangmin', '财务管理部', '财务主管', '深圳 B 座 502', all, '预算审批对接人'],
  ['陈晓', 'chenxiao', '项目管理部', '项目经理', '上海 C 座 208', test, '每周三同步项目进展'],
  ['王佳青', 'wangjiaqing', '客户服务部', '服务顾问', '广州 A 座 602', all, '服务反馈对接人'],
  ['吴盼盼', 'wupanpan', '陕西代表处', '客户经理', '西安 B 座 306', test, '西北区域业务'],
  ['朱宇成', 'zhuyucheng', '综合管理部', '行政专员', '深圳 A 座 105', all, '会议室协调'],
  ['林静', 'linjing', '产品设计部', '交互设计师', '上海 C 座 401', all, '设计评审'],
  ['赵诚', 'zhaocheng', '质量管理部', '测试工程师', '南京 D 座 202', all, '版本验收']
]
const rows = samples.map(([name, id, department, title, address, group, notes], i) => ({
  id, name, email: id + '@huawei.com', initials: id[0].toUpperCase(), external: i === 3,
  department, title, address, group, notes, phone: '1380000100' + i, tel: '0755-0000100' + i
}))

function readDirectory(group = all, query = '') {
  const term = query.trim().toLowerCase()
  const items = groups.map(label => ({
    label, count: label === all ? rows.length : rows.filter(row => row.group === label).length
  }))
  return {
    group, items,
    rows: rows.filter(row => (group === all || row.group === group) &&
      [row.name, row.email, row.department].some(value => value.toLowerCase().includes(term)))
  }
}

function addGroup(name) {
  if (groups.includes(name) || name === '新建组') return false
  groups.push(name)
  return true
}

function addContact(values, group) {
  const id = crypto.randomUUID()
  rows.unshift({ ...values, group, id, initials: values.email[0].toUpperCase() })
  return id
}

function deleteContacts(ids) {
  for (let i = rows.length - 1; i >= 0; i--) {
    if (ids.has(rows[i].id)) rows.splice(i, 1)
  }
}

const spellings = {
  周子涵:'Zhou Zihan',
  吴盼盼:'Wu Panpan', 朱宇成:'Zhu Yucheng', 郝文君:'Hao Wenjun', 王雅萍:'Wang Yaping',
  张敏:'Zhang Min', 陈晓:'Chen Xiao', 李东:'Li Dong', 王佳青:'Wang Jiaqing',
  林晓晴:'Lin Xiaoqing', 陈一舟:'Chen Yizhou', 赵博海:'Zhao Bohai', 我:'Zhao Bohai',
  林静:'Lin Jing', 赵诚:'Zhao Cheng'
}
function displayName(value) {
  return Object.hasOwn(spellings,value) ? spellings[value] : value
}

const demoPresence = {
  赵博海:'success', 我:'success', 陈晓:'success', 张敏:'danger', 王雅萍:'danger',
  朱宇成:'success', 李东:'success', 吴盼盼:'success', 王佳青:'success',
  林晓晴:'success', 陈一舟:'danger'
}
function recipientPresence(person) {
  if (person.busy) return 'danger'
  if (person.online !== undefined) return person.online ? 'success' : 'neutral'
  return Object.hasOwn(demoPresence,person.name) ? demoPresence[person.name] : 'neutral'
}

Object.defineProperty(__exports,"readDirectory",{enumerable:true,get:()=>readDirectory});
Object.defineProperty(__exports,"addGroup",{enumerable:true,get:()=>addGroup});
Object.defineProperty(__exports,"addContact",{enumerable:true,get:()=>addContact});
Object.defineProperty(__exports,"deleteContacts",{enumerable:true,get:()=>deleteContacts});
Object.defineProperty(__exports,"displayName",{enumerable:true,get:()=>displayName});
Object.defineProperty(__exports,"recipientPresence",{enumerable:true,get:()=>recipientPresence});
},
80:(__exports,__require)=>{
const render=__require(4)["renderHtmlComponent"];


function settingRow(title, description, trailingSlot) {
  return {
    title,
    description,
    leading: '',
    selected: false,
    trailingSlot: `<span class="tui-item__trailing" data-slot="trailing">${trailingSlot}</span>`
  }
}

function card(...rows) {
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

Object.defineProperty(__exports,"settingRow",{enumerable:true,get:()=>settingRow});
Object.defineProperty(__exports,"card",{enumerable:true,get:()=>card});
},
81:(__exports,__require)=>{
const renderButtonComponent=__require(17)["render"];
const renderSidebarComponent=__require(40)["render"];
const renderTitlebarComponent=__require(46)["render"];
const renderCalendarComponent=__require(18)["render"];
const PRIMARY_NAVIGATION_DEFAULT_ITEMS=__require(35)["PRIMARY_NAVIGATION_DEFAULT_ITEMS"];
const renderPrimaryNavigationBar=__require(35)["renderPrimaryNavigationBar"];
const DEFAULT_COLLAPSIBLE_NAV_GROUPS=__require(82)["DEFAULT_COLLAPSIBLE_NAV_GROUPS"];
const renderCollapsibleNavigationGroup=__require(82)["renderCollapsibleNavigationGroup"];







const DEFAULT_BRAND_LABEL = "项目空间";
const DEFAULT_ARIA_LABEL = "主导航";
const DEFAULT_PRIMARY_ACTION = Object.freeze({
  label: "新建项目",
  iconName: "action/add"
});
const DEFAULT_ITEMS = Object.freeze([
  { label: "概览", icon: "navigation/grid", count: 1, selected: true },
  { label: "项目", icon: "object/file", count: 12 },
  { label: "成员", icon: "navigation/contacts" }
]);
const DEFAULT_PRIMARY_ITEMS = PRIMARY_NAVIGATION_DEFAULT_ITEMS;

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

function renderActionButton(action, collapsed = false) {
  if (!action) return "";
  if (collapsed) {
    return renderButtonComponent({
      label: action.label,
      variant: "secondary-brand",
      size: action.size ?? "standard",
      mode: "icon",
      iconName: action.iconName ?? action.icon ?? "action/add",
      extraAttrs: ` title="${esc(action.label)}"`
    });
  }
  return renderButtonComponent({
    label: action.label,
    variant: action.variant ?? "secondary",
    size: action.size ?? "standard",
    mode: action.mode ?? "icon-text",
    iconName: action.iconName ?? action.icon ?? "action/add"
  });
}

function renderFooterButton(footerAction) {
  if (!footerAction) return "";
  return renderButtonComponent({
    label: footerAction.label,
    icon: footerAction.icon ?? footerAction.iconName ?? "action/settings",
    variant: footerAction.variant ?? "ghost",
    mode: footerAction.mode ?? "icon-text",
    size: footerAction.size ?? "standard"
  });
}

function renderPrimaryItemsBar(primaryItems, ariaLabel = "一级导航", primaryCount, orientation = "horizontal") {
  if (primaryItems === null) return "";
  return renderPrimaryNavigationBar({
    items: Array.isArray(primaryItems) && primaryItems.length ? primaryItems : DEFAULT_PRIMARY_ITEMS,
    count: primaryCount,
    ariaLabel,
    orientation,
    className: "pattern-runtime-preview-primary-items"
  });
}

function renderSidebarNav({ ariaLabel = DEFAULT_ARIA_LABEL, menuVariant, groupItemType = "sidebar", items, groups, collapsed = false } = {}) {
  const resolvedMenuVariant = menuVariant === "grouped" || (menuVariant === undefined && Array.isArray(groups) && groups.length > 0)
    ? "grouped"
    : "single";
  if (resolvedMenuVariant === "grouped") {
    const resolvedGroups = Array.isArray(groups) && groups.length
      ? groups
      : (groupItemType === "checkbox" || groupItemType === "checkbox-card"
          ? undefined
          : DEFAULT_COLLAPSIBLE_NAV_GROUPS.map((group) => ({ ...group, items: group.items.map((item) => ({ ...item })) })));
    return {
      menuVariant: "grouped",
      markup: renderCollapsibleNavigationGroup({ groups: resolvedGroups, itemType: groupItemType, ariaLabel, collapsed })
    };
  }
  return {
    menuVariant: "single",
    markup: renderSidebarComponent({
      ariaLabel,
      collapsed,
      items: Array.isArray(items) ? items : DEFAULT_ITEMS.map((item) => ({ ...item }))
    })
  };
}

/**
 * 渲染正式复用的「左侧导航」Block。
 * 内部严格复用标准组件：titlebar(brand)、button、sidebar（单菜单或可折叠导航分组）、primary-navigation-item（1-4 按钮）。
 */
function renderPrimaryNavigationSidebar(options = {}) {
  const {
    variant: rawVariant = "single-level",
    brandLabel = DEFAULT_BRAND_LABEL,
    showBrandHeader = true,
    showPrimaryAction = true,
    primaryAction: rawPrimaryAction = DEFAULT_PRIMARY_ACTION,
    showCalendar = false,
    calendar = null,
    ariaLabel = DEFAULT_ARIA_LABEL,
    menuVariant: rawMenuVariant,
    groupItemType = "sidebar",
    items,
    groups,
    collapsed = false,
    footerAction = null,
    primaryItems: rawPrimaryItems,
    primaryCount,
    primaryItemsAriaLabel = "一级导航",
    layout: rawLayout,
    className = ""
  } = options;

  const variant = rawVariant === "two-level" ? "two-level" : "single-level";
  const layout = rawLayout ?? (variant === "two-level" ? "three-column" : "two-column");
  const primaryAction = showPrimaryAction === false ? null : rawPrimaryAction;
  const primaryItems = rawPrimaryItems !== undefined
    ? rawPrimaryItems
    : (footerAction ? null : DEFAULT_PRIMARY_ITEMS.map((item) => ({ ...item })));

  const collapseToggleButton = renderButtonComponent({
    label: collapsed ? "展开左侧导航" : "收起左侧导航",
    variant: "ghost",
    size: "standard",
    mode: "icon",
    iconName: "navigation/panel-left",
    extraAttrs: ` data-nav-collapse-toggle aria-expanded="${collapsed ? "false" : "true"}" title="${collapsed ? "展开左侧导航" : "收起左侧导航"}"`
  });

  const headerMarkup = showBrandHeader
    ? `<div class="tui-block-primary-nav__header">${renderTitlebarComponent({
        preset: "brand",
        label: brandLabel,
        size: "large",
        layout,
        showWindowControls: false
      })}<span class="tui-block-primary-nav__collapse">${collapseToggleButton}</span></div>`
    : "";

  const actionMarkup = primaryAction
    ? `<div class="tui-block-primary-nav__action">${renderActionButton(primaryAction, collapsed)}</div>`
    : "";

  const calendarOptions = { size: "small", ...(calendar && typeof calendar === "object" ? calendar : {}) };
  const hasCalendar = Boolean(showCalendar || calendar);
  const calendarMarkup = hasCalendar
    ? `<div class="tui-block-primary-nav__calendar">${renderCalendarComponent(calendarOptions)}</div>`
    : "";

  const { menuVariant, markup: sidebarMarkup } = renderSidebarNav({
    ariaLabel,
    menuVariant: rawMenuVariant,
    groupItemType,
    items,
    groups,
    collapsed
  });
  const navBlockAttr = menuVariant === "grouped" ? ' data-menu-block="collapsible-navigation-group"' : "";
  const navMarkup = `<div class="tui-block-primary-nav__nav" data-menu-variant="${esc(menuVariant)}"${navBlockAttr}>${sidebarMarkup}</div>`;

  const footerMarkup = footerAction
    ? `<div class="tui-block-primary-nav__footer">${renderFooterButton(footerAction)}</div>`
    : "";

  const primaryBarMarkup = primaryItems !== null && (!Array.isArray(primaryItems) || primaryItems.length > 0)
    ? `<div class="tui-block-primary-nav__bottom">${renderPrimaryItemsBar(primaryItems, primaryItemsAriaLabel, primaryCount, collapsed ? "vertical" : "horizontal")}</div>`
    : "";

  const classes = ["tui-block-primary-nav", className].filter(Boolean).join(" ");
  return `<div class="${esc(classes)}" data-block="primary-navigation-sidebar" data-variant="${esc(variant)}" data-menu-variant="${esc(menuVariant)}" data-has-action="${primaryAction ? "true" : "false"}" data-has-calendar="${hasCalendar ? "true" : "false"}" data-collapsed="${collapsed ? "true" : "false"}">${headerMarkup}<div class="tui-block-primary-nav__body">${actionMarkup}${calendarMarkup}${navMarkup}</div>${footerMarkup}${primaryBarMarkup}</div>`;
}

/**
 * 基于同一份参数生成供 createPatternRuntime 使用的左侧导航槽位对象，
 * 确保一级页面（Pattern A/B）与二级页面（continuation）共用同一套 Block 定义。
 */
function createPrimaryNavigationBlockSlots(options = {}) {
  const {
    showPrimaryAction = true,
    primaryAction: rawPrimaryAction = DEFAULT_PRIMARY_ACTION,
    ariaLabel = DEFAULT_ARIA_LABEL,
    menuVariant,
    items,
    groups,
    collapsed = false,
    footerAction = null,
    primaryItems: rawPrimaryItems,
    primaryCount,
    primaryItemsAriaLabel = "一级导航",
    mode = null
  } = options;

  const primaryAction = showPrimaryAction === false ? null : rawPrimaryAction;
  const primaryItems = rawPrimaryItems !== undefined
    ? rawPrimaryItems
    : (footerAction ? null : DEFAULT_PRIMARY_ITEMS.map((item) => ({ ...item })));
  const hasPrimaryItems = primaryItems !== null && (!Array.isArray(primaryItems) || primaryItems.length > 0);
  const resolvedMode = mode ?? (hasPrimaryItems ? "two-level" : "single-level");
  const navSlotId = resolvedMode === "two-level" ? "secondary-navigation-content" : "primary-navigation-shell";
  const { markup: sidebarMarkup } = renderSidebarNav({ ariaLabel, menuVariant, items, groups, collapsed });
  const slots = {
    [navSlotId]: `<div class="tui-block-primary-nav__slot" data-block-ref="primary-navigation-sidebar">${sidebarMarkup}</div>`
  };

  if (primaryAction) {
    slots["global-primary-action"] = renderActionButton(primaryAction);
  }
  if (footerAction) {
    slots["primary-navigation-footer"] = renderFooterButton(footerAction);
  }
  if (hasPrimaryItems) {
    slots["primary-navigation-bottom"] = renderPrimaryItemsBar(primaryItems, primaryItemsAriaLabel, primaryCount);
  }

  return slots;
}

Object.defineProperty(__exports,"renderPrimaryNavigationSidebar",{enumerable:true,get:()=>renderPrimaryNavigationSidebar});
Object.defineProperty(__exports,"createPrimaryNavigationBlockSlots",{enumerable:true,get:()=>createPrimaryNavigationBlockSlots});
},
82:(__exports,__require)=>{
const escapeHtml=__require(9)["escapeHtml"];
const disclosureState=__require(6)["disclosureState"];
const sidebarNavMarkup=__require(40)["sidebarNavMarkup"];
const avatarState=__require(24)["avatarState"];
const DEFAULT_CHECKBOX_CARD_ITEMS=__require(83)["DEFAULT_CHECKBOX_CARD_ITEMS"];
const renderCheckboxCard=__require(83)["renderCheckboxCard"];






const DEFAULT_CHECKBOX_NAV_GROUPS = Object.freeze([
  Object.freeze({
    label: "我的日历",
    expanded: true,
    itemType: "checkbox",
    items: DEFAULT_CHECKBOX_CARD_ITEMS
  }),
  Object.freeze({
    label: "订阅日历",
    expanded: true,
    itemType: "checkbox",
    items: Object.freeze([
      Object.freeze({ id: "holiday-cn", label: "中国法定节假日", checked: true }),
      Object.freeze({ id: "release-cal", label: "版本发布日历", checked: false })
    ])
  })
]);

const DEFAULT_COLLAPSIBLE_NAV_GROUPS = Object.freeze([
  Object.freeze({
    label: "alice@company.com",
    expanded: true,
    items: Object.freeze([
      Object.freeze({ label: "收件箱", icon: "navigation/inbox", count: 12, selected: true }),
      Object.freeze({ label: "待处理工单", icon: "object/file", count: 4 })
    ])
  }),
  Object.freeze({
    label: "team@company.com",
    expanded: true,
    items: Object.freeze([
      Object.freeze({ label: "归档记录", icon: "action/archive" }),
      Object.freeze({ label: "系统设置", icon: "action/settings" })
    ])
  }),
  Object.freeze({
    label: "design@company.com",
    expanded: false,
    items: Object.freeze([
      Object.freeze({ label: "组件规范", icon: "object/file", count: 7 }),
      Object.freeze({ label: "设计评审", icon: "navigation/recent" })
    ])
  }),
  Object.freeze({
    label: "ops@company.com",
    expanded: false,
    items: Object.freeze([
      Object.freeze({ label: "告警通知", icon: "navigation/mail-unread", count: 3 }),
      Object.freeze({ label: "巡检日志", icon: "navigation/list" })
    ])
  })
]);

const EXTRA_MOCK_EMAIL_PREFIXES = ["support", "product", "qa", "release", "finance", "hr"];

const cloneGroups = (groups) =>
  groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({ ...item }))
  }));

function buildGroupsForCount(sourceGroups, count) {
  const base = cloneGroups(sourceGroups);
  if (!Number.isFinite(count) || count < 1) return base;
  const target = Math.floor(count);
  if (target <= base.length) return base.slice(0, target);
  const result = [...base];
  for (let i = base.length; i < target; i += 1) {
    const prefix = EXTRA_MOCK_EMAIL_PREFIXES[(i - base.length) % EXTRA_MOCK_EMAIL_PREFIXES.length];
    const suffix = i - base.length >= EXTRA_MOCK_EMAIL_PREFIXES.length ? `${i - base.length + 1}` : "";
    result.push({
      label: `${prefix}${suffix}@company.com`,
      expanded: false,
      items: [
        { label: "收件箱", icon: "navigation/inbox", count: (i % 5) + 1 },
        { label: "归档记录", icon: "action/archive" }
      ]
    });
  }
  return result;
}

/**
 * 渲染正式复用的「可折叠导航分组」Block（collapsible-navigation-group）。
 * 支持 1 组、2 组、3 组、4 组及多组（N 组）；内部严格复用标准组件：collapsible + sidebar。
 */
function renderCollapsibleNavigationGroup({
  groups,
  count,
  itemType = "sidebar",
  ariaLabel = "可折叠导航分组",
  collapsed = false,
  idPrefix = "sidebar-group-content",
  className = ""
} = {}) {
  const isCheckboxDefault = itemType === "checkbox" || itemType === "checkbox-card";
  const defaultGroups = isCheckboxDefault ? DEFAULT_CHECKBOX_NAV_GROUPS : DEFAULT_COLLAPSIBLE_NAV_GROUPS;
  const sourceGroups = Array.isArray(groups) && groups.length ? groups : defaultGroups;
  const resolvedGroups = buildGroupsForCount(sourceGroups, count).filter((group) => group && Array.isArray(group.items));
  if (!resolvedGroups.length) return "";

  const renderGroupContent = (group, heading, groupCollapsed) => {
    const resolvedType = group.itemType ?? itemType;
    if (resolvedType === "checkbox" || resolvedType === "checkbox-card") {
      return `<div class="tui-block-checkbox-card-list" role="group" aria-label="${escapeHtml(heading)}">${group.items.map((item, itemIndex) => renderCheckboxCard({ id: item.id ?? `${heading}-${itemIndex}`, ...item })).join("")}</div>`;
    }
    return sidebarNavMarkup({ items: group.items, ariaLabel: group.ariaLabel ?? heading, collapsed: groupCollapsed });
  };

  const classes = ["tui-sidebar-groups", "tui-block-collapsible-nav-group", className].filter(Boolean).join(" ");
  const groupsMarkup = resolvedGroups.map((group, index) => {
    const expanded = group.expanded !== false;
    const heading = group.label ?? group.title ?? `导航组 ${index + 1}`;
    const contentId = group.contentId ?? `${idPrefix}-${index + 1}`;
    return disclosureState("collapsible", {
      title: heading,
      expanded,
      disabled: Boolean(group.disabled),
      state: group.state ?? "default",
      contentId,
      content: renderGroupContent(group, heading, collapsed)
    });
  }).join("");

  const activeIndex = Math.max(0, resolvedGroups.findIndex((group) => group.expanded !== false));
  const activeGroup = resolvedGroups[activeIndex] ?? resolvedGroups[0];
  const activeHeading = activeGroup.label ?? activeGroup.title ?? `导航组 ${activeIndex + 1}`;
  const groupMenuOptions = resolvedGroups.map((group, index) => {
    const heading = group.label ?? group.title ?? `导航组 ${index + 1}`;
    const selected = index === activeIndex;
    return `<button type="button" role="menuitemradio" class="tui-advanced-menu__item" data-nav-group-option="${index}" data-group-label="${escapeHtml(heading)}" aria-checked="${selected}" aria-selected="${selected}"><span data-slot="label">${escapeHtml(heading)}</span></button>`;
  }).join("");
  const railGroupsItems = resolvedGroups.map((group, index) => {
    const heading = group.label ?? group.title ?? `导航组 ${index + 1}`;
    const itemsHtml = sidebarNavMarkup({
      items: group.items,
      ariaLabel: group.ariaLabel ?? heading,
      collapsed: true
    });
    return `<div class="tui-block-collapsible-nav-rail__items" data-nav-group-items="${index}"${index === activeIndex ? "" : " hidden"}>${itemsHtml}</div>`;
  }).join("");
  const railMarkup = `<div class="tui-block-collapsible-nav-rail" data-nav-group-rail data-active-group="${activeIndex}"><div class="tui-block-collapsible-nav-rail__switcher"><button type="button" class="tui-block-collapsible-nav-rail__avatar-btn" data-nav-group-avatar-trigger aria-haspopup="menu" aria-expanded="false" aria-label="切换导航分组：${escapeHtml(activeHeading)}" title="${escapeHtml(activeHeading)}">${avatarState({ name: activeHeading, size: 40, tone: "neutral" })}</button><div class="tui-advanced-menu__panel tui-block-collapsible-nav-rail__menu" data-nav-group-menu role="menu" hidden>${groupMenuOptions}</div></div>${railGroupsItems}</div>`;

  return `<nav class="${escapeHtml(classes)}" data-block="collapsible-navigation-group" data-group-count="${resolvedGroups.length}" data-item-type="${isCheckboxDefault ? "checkbox" : "sidebar"}" data-sidebar-layout="groups" data-collapsed="${collapsed ? "true" : "false"}" aria-label="${escapeHtml(ariaLabel)}">${groupsMarkup}</nav>${railMarkup}`;
}

Object.defineProperty(__exports,"DEFAULT_CHECKBOX_NAV_GROUPS",{enumerable:true,get:()=>DEFAULT_CHECKBOX_NAV_GROUPS});
Object.defineProperty(__exports,"DEFAULT_COLLAPSIBLE_NAV_GROUPS",{enumerable:true,get:()=>DEFAULT_COLLAPSIBLE_NAV_GROUPS});
Object.defineProperty(__exports,"renderCollapsibleNavigationGroup",{enumerable:true,get:()=>renderCollapsibleNavigationGroup});
},
83:(__exports,__require)=>{
const icon=__require(7)["icon"];
const escapeHtml=__require(9)["escapeHtml"];
const renderCheckboxComponent=__require(20)["render"];
const renderButtonComponent=__require(17)["render"];





const LOCK_ICON_SVG = '<svg class="tui-icon tui-icon--regular" data-icon-size="16" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="16.5" r="1" fill="none" stroke="currentColor"/></svg>';

const DEFAULT_MAIL_CARD_ITEMS = Object.freeze([
  Object.freeze({
    id: "meeting-notice",
    sender: "zhuyucheng",
    subject: "【会议通知】陕西代表处2026年工作计划评审会",
    preview: "会议空间 WeMeeting",
    time: "09:42",
    unread: true,
    selected: false,
    encrypted: true,
    important: true,
    hasAttachment: false
  }),
  Object.freeze({
    id: "design-review",
    sender: "linna@company.com",
    subject: "HarmonyOS PC 组件规范评审纪要",
    preview: "请查收最新按钮尺寸与左侧导航 Block 复用说明附件。",
    time: "昨天",
    unread: false,
    selected: true,
    encrypted: false,
    important: false,
    hasAttachment: true,
    forwarded: true
  }),
  Object.freeze({
    id: "release-ready",
    sender: "release-bot@company.com",
    subject: "【版本通知】v0.1.1 离线原型包已就绪",
    preview: "包含 49 个动态组件及全部交互运行时，可直接双击打开。",
    time: "周一",
    unread: false,
    selected: false,
    encrypted: false,
    important: false,
    starred: true,
    hasAttachment: false
  })
]);

/**
 * 渲染「卡片」Block 中的邮件卡片变体（card / variant="mail"）。
 * 保持标准组件 ID（checkbox、icon）不变，默认三行结构，基准高度 92px。
 */
function renderMailCard(options = {}) {
  const {
    id = "mail-card-item",
    sender = "zhuyucheng",
    subject = "【会议通知】陕西代表处2026年工作计划评审会",
    preview = "会议空间 WeMeeting",
    time = "09:42",
    unread = false,
    selected = false,
    multiSelect = false,
    checked = false,
    encrypted = false,
    hasAttachment = false,
    forwarded = false,
    important = false,
    starred = false,
    disabled = false,
    className = ""
  } = options;

  const statusIcons = [];
  if (encrypted) statusIcons.push(`<span class="tui-block-mail-card__status-icon" title="加密邮件" aria-label="加密邮件">${LOCK_ICON_SVG}</span>`);
  if (hasAttachment) statusIcons.push(`<span class="tui-block-mail-card__status-icon" title="包含附件" aria-label="包含附件">${icon("object/attachment", "", { size: 16 })}</span>`);
  if (forwarded) statusIcons.push(`<span class="tui-block-mail-card__status-icon" title="已转发" aria-label="已转发">${icon("action/forward", "", { size: 16 })}</span>`);
  if (starred) statusIcons.push(`<span class="tui-block-mail-card__status-icon" title="星标邮件" aria-label="星标邮件">${icon("navigation/starred", "", { size: 16 })}</span>`);
  if (important) statusIcons.push(`<span class="tui-block-mail-card__status-icon is-important" title="重要邮件" aria-label="重要邮件">${icon("action/mark-important", "", { size: 16 })}</span>`);

  const selectionMarkup = multiSelect
    ? `<div class="tui-block-mail-card__selection">${renderCheckboxComponent({ label: "", checked: Boolean(checked), disabled: Boolean(disabled) })}</div>`
    : "";

  const subjectLeadingCjkBracket = /^[【\[（]/.test(String(subject));
  const classes = [
    "tui-block-card",
    "tui-block-mail-card",
    unread ? "is-unread" : "",
    selected ? "is-selected" : "",
    checked ? "is-checked" : "",
    multiSelect ? "is-multi-select" : "",
    disabled ? "is-disabled" : "",
    className
  ].filter(Boolean).join(" ");

  const subjectClass = `tui-block-mail-card__subject${subjectLeadingCjkBracket ? " has-leading-bracket" : ""}`;
  const previewMarkup = preview
    ? `<p class="tui-block-mail-card__preview" data-typography-role="body-m">${escapeHtml(preview)}</p>`
    : "";

  return `<article class="${escapeHtml(classes)}" data-block="card" data-card-type="mail" data-message-id="${escapeHtml(id)}" data-selection-mode="${multiSelect ? "multi" : "single"}"${unread ? ' data-unread="true"' : ""}${selected ? ' data-state="selected" aria-selected="true"' : ' aria-selected="false"'}${disabled ? ' aria-disabled="true"' : ' tabindex="0"'}>${selectionMarkup}<div class="tui-block-mail-card__top"><span class="tui-block-mail-card__sender" data-typography-role="${unread ? "subtitle-m" : "body-l"}">${escapeHtml(sender)}</span>${statusIcons.length ? `<span class="tui-block-mail-card__status-icons">${statusIcons.join("")}</span>` : ""}</div><div class="tui-block-mail-card__subject-row"><strong class="${subjectClass}" data-typography-role="${unread ? "subtitle-m" : "body-l"}">${escapeHtml(subject)}</strong><time class="tui-block-mail-card__time" data-typography-role="body-s">${escapeHtml(time)}</time></div>${previewMarkup}</article>`;
}

const DEFAULT_CHECKBOX_CARD_ITEMS = Object.freeze([
  Object.freeze({ id: "my-calendar", label: "我的日历", checked: true }),
  Object.freeze({ id: "team-schedule", label: "团队日程", checked: true }),
  Object.freeze({ id: "project-milestone", label: "项目里程碑", checked: false })
]);

/**
 * 渲染「卡片」Block 中的复选卡片变体（card / type="checkbox"）。
 * 内容：Checkbox + body-l 文本 + hover 右侧小尺寸删除图标按钮。
 * 高度 40px，上下左右内间距 8px，gap 8px，默认无底色，hover 背景 --color-neutral-dark-05。
 */
function renderCheckboxCard(options = {}) {
  const {
    id = "checkbox-card-item",
    label = "我的日历",
    checked = false,
    disabled = false,
    checkedColor,
    className = ""
  } = options;

  const checkboxMarkup = renderCheckboxComponent({
    label: "",
    checked: Boolean(checked),
    disabled: Boolean(disabled),
    ...(checkedColor ? { checkedColor } : {})
  });
  const deleteButtonMarkup = renderButtonComponent({
    mode: "icon",
    variant: "ghost",
    size: "small",
    iconName: "action/delete",
    label: `删除 ${label}`,
    disabled: Boolean(disabled),
    extraAttrs: ` data-checkbox-card-delete="${escapeHtml(id)}"`
  });

  const classes = [
    "tui-block-card",
    "tui-block-checkbox-card",
    checked ? "is-checked" : "",
    disabled ? "is-disabled" : "",
    className
  ].filter(Boolean).join(" ");

  return `<div class="${escapeHtml(classes)}" data-block="card" data-card-type="checkbox" data-checkbox-card-id="${escapeHtml(id)}"${disabled ? ' aria-disabled="true"' : ""}><span class="tui-block-checkbox-card__control">${checkboxMarkup}</span><span class="tui-block-checkbox-card__label" data-typography-role="body-l">${escapeHtml(label)}</span><span class="tui-block-checkbox-card__actions">${deleteButtonMarkup}</span></div>`;
}

const DEFAULT_SCHEDULE_CARD_ITEMS = Object.freeze([
  Object.freeze({
    id: "schedule-organized",
    title: "陕西代表处2026年Q1工作计划评审会与重点项目排期对齐",
    location: "西安高新园区 A5-02 会议室",
    organizer: "赵博海",
    status: "organized",
    colorIndex: 0
  }),
  Object.freeze({
    id: "schedule-shared",
    title: "重点客户回访与交付批次确认会",
    location: "WeMeeting · 883-241-902",
    organizer: "吴盼盼",
    status: "shared",
    colorIndex: 1
  }),
  Object.freeze({
    id: "schedule-cancelled",
    title: "原定周四供应商对账沟通会",
    location: "西安经开园区 B2-104",
    organizer: "朱宇成",
    status: "cancelled",
    colorIndex: 2
  }),
  Object.freeze({
    id: "schedule-expired",
    title: "上周五版本发布复盘会议",
    location: "宝鸡数据中心远程会议",
    organizer: "陈佳",
    status: "expired",
    colorIndex: 3
  })
]);

/**
 * 渲染「卡片」Block 中的日程卡片变体（card / type="schedule"）。
 * 内容：日程标题（最多 3 行，随高度逐级折叠至 2 行 → 1 行）、会议地址、发起会议人。
 * Gap 4px，内边距上下 4px、左右 8px；外边距左/上/下 2px、右 12px；无左侧竖线。
 * 状态：organized（我发起）| shared（别人分享）| cancelled（已取消）| expired（已过期），支持 8 色循环（colorIndex 0–7，默认 0 浅蓝）。
 */
function renderScheduleCard(options = {}) {
  const {
    id = "schedule-card-item",
    title = "日程标题",
    location = "",
    organizer = "",
    status = "organized",
    colorIndex = 0,
    timeLabel = "",
    startTime = "",
    view = "default",
    compact = false,
    className = "",
    extraAttrs = ""
  } = options;

  const isMonth = view === "month";
  const validStatus = ["organized", "shared", "cancelled", "expired"].includes(status) ? status : "organized";
  const resolvedColor = ((Number(colorIndex) || 0) % 8 + 8) % 8;
  const classes = [
    "tui-block-card",
    "tui-block-schedule-card",
    `is-${validStatus}`,
    isMonth ? "is-month" : "",
    compact ? "is-compact" : "",
    className
  ].filter(Boolean).join(" ");

  const titleAttr = [title, location, organizer, timeLabel || startTime].filter(Boolean).join(" · ");

  if (isMonth) {
    const timeText = startTime || (timeLabel ? String(timeLabel).split(/[–\-]/)[0].trim() : "");
    const timeMarkup = timeText
      ? `<span class="tui-block-schedule-card__time" data-typography-role="body-m">${escapeHtml(timeText)}</span>`
      : "";
    return `<button type="button" class="${escapeHtml(classes)}" data-block="card" data-card-type="schedule" data-schedule-view="month" data-schedule-id="${escapeHtml(id)}" data-schedule-status="${escapeHtml(validStatus)}" data-color-index="${resolvedColor}" title="${escapeHtml(titleAttr)}"${extraAttrs}><span class="tui-block-schedule-card__inner">${timeMarkup}<strong class="tui-block-schedule-card__title" data-typography-role="subtitle-m">${escapeHtml(title)}</strong></span></button>`;
  }

  const locationMarkup = location
    ? `<span class="tui-block-schedule-card__location" data-typography-role="body-m">${escapeHtml(location)}</span>`
    : "";
  const organizerMarkup = organizer
    ? `<span class="tui-block-schedule-card__organizer" data-typography-role="body-m">${escapeHtml(organizer)}</span>`
    : "";

  return `<button type="button" class="${escapeHtml(classes)}" data-block="card" data-card-type="schedule" data-schedule-id="${escapeHtml(id)}" data-schedule-status="${escapeHtml(validStatus)}" data-color-index="${resolvedColor}" title="${escapeHtml(titleAttr)}"${extraAttrs}><span class="tui-block-schedule-card__inner"><strong class="tui-block-schedule-card__title" data-typography-role="subtitle-m">${escapeHtml(title)}</strong>${locationMarkup}${organizerMarkup}</span></button>`;
}

/**
 * 统一「卡片」Block 入口。
 * 内置变体：type = "mail"（邮件卡片）| "checkbox"（复选卡片）| "schedule"（日程卡片）。
 */
function renderCard(options = {}) {
  const { type = "mail", ...rest } = options;
  if (type === "mail") return renderMailCard(rest);
  if (type === "checkbox" || type === "checkbox-card") return renderCheckboxCard(rest);
  if (type === "schedule" || type === "schedule-card") return renderScheduleCard(rest);
  throw new Error(`Unsupported card block type: ${type}`);
}

Object.defineProperty(__exports,"DEFAULT_MAIL_CARD_ITEMS",{enumerable:true,get:()=>DEFAULT_MAIL_CARD_ITEMS});
Object.defineProperty(__exports,"renderMailCard",{enumerable:true,get:()=>renderMailCard});
Object.defineProperty(__exports,"DEFAULT_CHECKBOX_CARD_ITEMS",{enumerable:true,get:()=>DEFAULT_CHECKBOX_CARD_ITEMS});
Object.defineProperty(__exports,"renderCheckboxCard",{enumerable:true,get:()=>renderCheckboxCard});
Object.defineProperty(__exports,"DEFAULT_SCHEDULE_CARD_ITEMS",{enumerable:true,get:()=>DEFAULT_SCHEDULE_CARD_ITEMS});
Object.defineProperty(__exports,"renderScheduleCard",{enumerable:true,get:()=>renderScheduleCard});
Object.defineProperty(__exports,"renderCard",{enumerable:true,get:()=>renderCard});
},
84:(__exports,__require)=>{
const component=__require(4)["renderHtmlComponent"];
const renderScheduleCard=__require(83)["renderScheduleCard"];
const escape=__require(66)["escape"];
const createCalendarSources=__require(85)["createCalendarSources"];
const loadSchedules=__require(85)["loadSchedules"];





const pad = (n) => String(n).padStart(2, '0')
const key = (d) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-')
const date = (s) => new Date(s + 'T12:00:00')
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)
const first = (d) => shift(d, 1 - d.getDate())
const monday = (d) => shift(d, -((d.getDay() + 6) % 7))
const sequence = (d, count) => Array.from({ length: count }, (_, i) => shift(d, i))
const clock = (m) => pad(Math.floor(m / 60)) + ':' + pad(m % 60)
const lunarFormat = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric' })
function lunar(d) {
  const parts = lunarFormat.formatToParts(d)
  const n = Number(parts.find((p) => p.type === 'day').value)
  if (n === 1) return parts.find((p) => p.type === 'month').value
  if (n % 10 === 0) return ['', '初十', '二十', '三十'][n / 10]
  return ['初', '十', '廿'][Math.floor(n / 10)] + '〇一二三四五六七八九'[n % 10]
}
const month = (d) => d.getFullYear() + '年' + (d.getMonth() + 1) + '月'
const full = (d) => month(d) + d.getDate() + '日'
const weekday = (d) => '周' + '日一二三四五六'[d.getDay()]
const button = (action, label, iconName, mode = iconName ? 'icon' : 'text', variant = 'ghost') =>
  component('button', {
    label,
    mode,
    variant,
    iconName,
    extraAttrs: ' data-cal="' + action + '" aria-label="' + label + '"'
  })
const when = (e) => (e.start == null ? '全天' : clock(e.start) + '–' + clock(e.end))
function createCalendar(root, pane, redraw) {
  const doc = root.ownerDocument
  const main = doc.createElement('section')
  main.className = 'cm-calendar'
  const sources = createCalendarSources()
  let cursor = new Date(),
    mini = first(cursor),
    mode = '周',
    serial = sources.length,
    timer,
    toastTimer
  const events = []
  loadSchedules(sequence(monday(cursor), 7).map(key), (cursor.getDay() + 6) % 7).then((rows) => {
    events.push(...rows)
    if (main.isConnected) render(true)
  })
  const find = (id) => sources.find((s) => s.id === String(id))
  const today = () => key(new Date())
  const options = (account) => {
    sources[0].label = account
    return {
      primaryAction: { label: '新建日程' },
      showCalendar: true,
      groupItemType: 'checkbox',
      groups: [
        { label: '我的日历', items: sources.slice(0, 1) },
        { label: '共享日历', items: sources.slice(1) }
      ]
    }
  }
  function miniMonth() {
    const calendar = pane.querySelector('[data-component="calendar"]')
    if (!calendar) return
    calendar.querySelector('strong').textContent = month(mini)
    const days = sequence(monday(mini), 42)
    const nowKey = today()
    calendar.querySelectorAll('[role="gridcell"]').forEach((cell, i) => {
      cell.style.display = i >= 35 && days[35].getMonth() !== mini.getMonth() ? 'none' : ''
      const d = days[i],
        dKey = key(d),
        selected = dKey === key(cursor),
        isToday = dKey === nowKey,
        outside = d.getMonth() !== mini.getMonth(),
        hasEvent = !outside && events.some((e) => find(e.owner)?.checked && dKey >= e.date && dKey <= e.last)
      cell.textContent = cell.dataset.day = String(d.getDate())
      cell.dataset.date = dKey
      cell.setAttribute('aria-label', full(d))
      cell.classList.toggle('is-selected', selected)
      cell.classList.toggle('is-today', isToday)
      cell.classList.toggle('is-outside', outside)
      cell.classList.toggle('has-event', hasEvent)
      cell.classList.remove('cm-faded')
      if (isToday) {
        cell.dataset.today = 'true'
        cell.setAttribute('aria-current', 'date')
      } else {
        delete cell.dataset.today
        cell.removeAttribute('aria-current')
      }
      if (outside) cell.dataset.outsideMonth = 'true'
      else delete cell.dataset.outsideMonth
    })
  }
  function bindSidebar() {
    miniMonth()
    pane
      .querySelector('[role="group"][aria-label="共享日历"]')
      .insertAdjacentHTML('beforeend', button('add', '添加共享日历', 'action/add', 'icon-text'))
    pane.querySelectorAll('[data-checkbox-card-id]').forEach((row) => {
      const id = row.dataset.checkboxCardId,
        input = row.querySelector('input')
      if (id === '0') row.querySelector('[data-checkbox-card-delete]')?.remove()
      input.setAttribute('aria-label', find(id).label)
      input.onchange = () => {
        find(id).checked = input.checked
        render(true)
      }
    })
    const rail = pane.querySelector('.tui-block-collapsible-nav-rail')
    if (rail) {
      function railGroup(id, label, icon, items) {
        const trigger = button('rail-' + id, label, icon, 'icon', 'ghost')
        const choices = items
          .map((item) => {
            const checkbox = component('checkbox', {
              label: '',
              checked: item.checked,
              ...(item.checkedColor ? { checkedColor: item.checkedColor } : {})
            })
            return (
              '<label class="cm-rail-menu__item" data-rail-cal-item="' +
              escape(item.id) +
              '">' +
              checkbox +
              '<span class="u-type-body-l">' +
              escape(item.label) +
              '</span></label>'
            )
          })
          .join('')
        return (
          '<div class="cm-rail-group" data-rail-group="' +
          id +
          '">' +
          trigger +
          '<div class="tui-advanced-menu__panel cm-rail-menu" data-rail-menu="' +
          id +
          '" role="menu" hidden>' +
          '<div class="cm-rail-menu__title u-type-body-s">' +
          escape(label) +
          '</div>' +
          choices +
          '</div></div>'
        )
      }
      rail.innerHTML = `<div class="cm-rail-calendars">
    ${railGroup('mine', '我的日历', 'primary-level/calendar', sources.slice(0, 1))}
    ${railGroup('shared', '共享日历', 'navigation/contacts', sources.slice(1))}
    ${button('add', '添加共享日历', 'action/add', 'icon', 'ghost')}
   </div>`
      rail.querySelectorAll('[data-rail-cal-item]').forEach((item) => {
        const id = item.dataset.railCalItem,
          input = item.querySelector('input')
        input.setAttribute('aria-label', find(id).label)
        input.onchange = () => {
          find(id).checked = input.checked
          const mirrored = pane.querySelector('[data-checkbox-card-id="' + id + '"] input')
          if (mirrored) mirrored.checked = input.checked
          render(true)
        }
      })
    }
  }
  function closeRailMenus() {
    pane.querySelectorAll('[data-rail-menu]').forEach((m) => {
      m.hidden = true
    })
    pane
      .querySelectorAll('[data-cal="rail-mine"],[data-cal="rail-shared"]')
      .forEach((b) => b.setAttribute('aria-expanded', 'false'))
  }
  function sidebarClick(e) {
    if (e.target.closest('[data-component="calendar"]')) e.stopPropagation()
    const t = e.target,
      cell = t.closest('[data-date]'),
      row = t.closest('[data-checkbox-card-id]')
    const railTrigger = t.closest('[data-cal="rail-mine"],[data-cal="rail-shared"]')
    if (railTrigger) {
      e.stopPropagation()
      const key = railTrigger.dataset.cal === 'rail-mine' ? 'mine' : 'shared'
      const menu = pane.querySelector('[data-rail-menu="' + key + '"]')
      const wasOpen = menu && !menu.hidden
      closeRailMenus()
      if (menu && !wasOpen) {
        menu.hidden = false
        railTrigger.setAttribute('aria-expanded', 'true')
      }
      return
    }
    if (t.closest('[data-rail-menu]')) {
      e.stopPropagation()
      return
    }
    if (t.closest('[aria-label="新建日程"]')) return editor(false)
    if (t.closest('[data-cal="add"]')) {
      closeRailMenus()
      return editor(true)
    }
    if (cell) {
      cursor = date(cell.dataset.date)
      mini = first(cursor)
      miniMonth()
      render()
      return
    }
    if (t.closest('[aria-label="上个月"],[aria-label="下个月"]')) {
      mini.setMonth(mini.getMonth() + (t.closest('[aria-label="上个月"]') ? -1 : 1))
      miniMonth()
      return
    }
    if (!row) return
    if (t.closest('[data-checkbox-card-delete]')) {
      const i = sources.indexOf(find(row.dataset.checkboxCardId))
      if (i > 0) {
        sources.splice(i, 1)
        row.remove()
        render(true)
      }
    } else if (!t.closest('label,input')) row.querySelector('input').click()
  }
  const onDocClick = (e) => {
    if (!e.target.closest('.cm-rail-group')) closeRailMenus()
  }
  doc.addEventListener('click', onDocClick)
  function mailVisibility(hidden) {
    root
      .querySelectorAll(
        '[data-pattern-global-title-layer],[data-pattern-region="secondary-list"],[data-pattern-region="main-detail"],[data-pattern-resizer="secondary-list"]'
      )
      .forEach((node) => node.classList.toggle('cm-away', hidden))
  }
  function open() {
    if (main.isConnected) return
    root.append(main)
    mailVisibility(true)
    doc.addEventListener('click', onDocClick)
    redraw()
    render()
    timer = setInterval(nowLine, 15000)
  }
  function close() {
    if (!main.isConnected) return
    clearInterval(timer)
    clearTimeout(toastTimer)
    doc.removeEventListener('click', onDocClick)
    main.remove()
    mailVisibility(false)
    redraw()
  }
  function page(step) {
    if (!step) cursor = new Date()
    else if (mode === '月') {
      const target = first(cursor)
      target.setMonth(target.getMonth() + step)
      cursor = shift(
        target,
        Math.min(cursor.getDate(), new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()) -
          1
      )
    } else cursor = shift(cursor, step * (mode === '周' ? 7 : 1))
    mini = first(cursor)
    miniMonth()
    render()
  }
  function entries(d) {
    const day = key(d)
    return events
      .filter((e) => find(e.owner)?.checked && day >= e.date && day <= e.last)
      .sort((a, b) => a.start - b.start)
  }
  function eventStatus(event) {
    if (event.owner === 0) return 'organized'
    return event.last < today() ? 'expired' : 'shared'
  }
  function eventButton(e, style = '', compact = false, isMonth = false) {
    const status = e.status || eventStatus(e)
    const ownerName = e.organizer || find(e.owner)?.label || '赵博海'
    const location = e.location || (e.start == null ? '全天日程' : 'WeMeeting 会议室')
    return renderScheduleCard({
      id: String(events.indexOf(e)),
      title: e.title,
      location: compact || e.start == null ? '' : location,
      organizer: compact || e.start == null ? '' : ownerName,
      status,
      colorIndex: find(e.owner)?.colorIndex ?? ((Number(e.owner) || 0) % 8),
      timeLabel: when(e),
      ...(isMonth ? { view: 'month', startTime: e.start == null ? '全天' : clock(e.start) } : {}),
      compact: compact || e.start == null,
      className: 'cm-event',
      extraAttrs:
        ' data-owner="' +
        e.owner +
        '" data-event="' +
        events.indexOf(e) +
        '"' +
        (style ? ' style="' + style + '"' : '')
    })
  }
  const dateNumber = (d) => '<span class="cm-number">' + d.getDate() + '</span>'
  function monthGrid(days) {
    return (
      '<div class="cm-month">' +
      days
        .slice(0, 7)
        .map((d) => '<strong class="u-type-subtitle-m">' + weekday(d) + '</strong>')
        .join('') +
      days
        .map(
          (d) =>
            '<div class="cm-cell"><button class="cm-date u-type-subtitle-m ' +
            (d.getMonth() === cursor.getMonth() ? '' : 'cm-faded') +
            '" data-jump="' +
            key(d) +
            '" aria-current="' +
            (key(d) === today() ? 'date' : 'false') +
            '">' +
            dateNumber(d) +
            '<span class="cm-lunar u-type-body-s">' +
            lunar(d) +
            '</span>' +
            '</button>' +
            entries(d)
              .map((e) => eventButton(e, '', true, true))
              .join('') +
            '</div>'
        )
        .join('') +
      '</div>'
    )
  }
  function timed(d) {
    const list = entries(d).filter((e) => e.start != null)
    // Split each cluster of intersecting meetings into separate lanes.
    let html = ''
    for (let i = 0; i < list.length; ) {
      let until = list[i].end
      const cluster = []
      do {
        const e = list[i++]
        cluster.push(e)
        until = Math.max(until, e.end)
      } while (i < list.length && list[i].start < until)
      const w = 100 / cluster.length
      cluster.forEach((e, j) => {
        html += eventButton(
          e,
          'top:' +
            e.start / 14.4 +
            '%;height:calc(' +
            (e.end - e.start) / 14.4 +
            '% - 4px);left:' +
            j * w +
            '%;width:calc(' +
            w +
            '% - 14px)'
        )
      })
    }
    return '<div class="cm-column">' + html + '</div>'
  }
  function timeline(days) {
    const heads = days.map(
      (d) =>
        '<div class="cm-head"><button class="cm-date u-type-subtitle-m" data-jump="' +
        key(d) +
        '" aria-current="' +
        (key(d) === today() ? 'date' : 'false') +
        '">' +
        dateNumber(d) +
        weekday(d) +
        '</button><span class="u-type-body-s">' +
        lunar(d) +
        '</span></div>'
    )
    const all = days.map(
      (d) =>
        '<div>' +
        entries(d)
          .filter((e) => e.start == null)
          .map((e) => eventButton(e))
          .join('') +
        '</div>'
    )
    const hours = Array.from(
      { length: 24 },
      (_, i) => '<div class="cm-hour u-type-body-s"><span>' + clock(i * 60) + '</span></div>'
    )
    const nowSegments = days
      .map((d) => '<i class="cm-now__seg' + (key(d) === today() ? ' is-today' : '') + '"></i>')
      .join('')
    return (
      '<div class="cm-days"><div></div>' +
      heads.join('') +
      '</div><div class="cm-days cm-all u-type-body-s"><span>全天</span>' +
      all.join('') +
      '</div><div class="cm-scroll"><div class="cm-axis">' +
      hours.join('') +
      '<div class="cm-columns">' +
      days.map(timed).join('') +
      '</div><div class="cm-now"><span class="u-type-body-s"></span><div class="cm-now__line">' +
      nowSegments +
      '</div></div></div></div>'
    )
  }
  function nowLine() {
    const line = main.querySelector('.cm-now')
    if (!line) return
    const d = new Date(),
      min = d.getHours() * 60 + d.getMinutes()
    line.style.top = min / 14.4 + '%'
    line.firstElementChild.textContent = clock(min)
  }
  function viewDays() {
    if (mode === '日') return [cursor]
    if (mode === '周') return sequence(monday(cursor), 7)
    const start = monday(first(cursor))
    const hasSixthWeek = shift(start, 35).getMonth() === cursor.getMonth()
    return sequence(start, hasSixthWeek ? 42 : 35)
  }

  function viewTitle(days) {
    if (mode === '月') return month(cursor)
    if (mode === '日') return full(cursor) + (key(cursor) === today() ? '，今天' : '')
    const end = days.at(-1)
    return full(days[0]) + ' - ' + (end.getMonth() + 1) + '月' + end.getDate() + '日'
  }

  function render(keep = false) {
    const scroll = keep ? main.querySelector('.cm-scroll')?.scrollTop : null
    const days = viewDays()
    const title = viewTitle(days)
    main.dataset.view = mode
    main.innerHTML =
      component('titlebar', {
        layout: 'two-column',
        segmentRole: 'final-pane',
        size: 'large',
        showWindowControls: true,
        showLogo: false,
        paneTitle: '',
        slots: {
          'main-detail-actions': [
            { id: 'tips', label: '提示', icon: 'action/mark-important', buttonType: 'icon-text-ghost' },
            {
              id: 'assistant',
              label: '日程安排助手',
              icon: 'field/calendar',
              buttonType: 'icon-text-ghost'
            },
            { id: 'shared', label: '共享日历', icon: 'action/add', buttonType: 'icon-text-ghost' }
          ]
        }
      }) +
      '<div class="cm-toolbar">' +
      '<button type="button" class="cm-today-btn" data-cal="today" aria-label="今天">今天</button>' +
      button('prev', '上一页', 'navigation/chevron-right', 'icon', 'secondary') +
      button('next', '下一页', 'navigation/chevron-right', 'icon', 'secondary') +
      '<strong class="u-type-title-l">' +
      title +
      '</strong>' +
      button('refresh', '刷新', 'action/refresh') +
      component('tabs', {
        items: ['日', '周', '月'].map((id) => ({ id, label: id })),
        value: mode,
        label: '日历视图'
      }) +
      '</div>' +
      '<div class="cm-surface">' +
      (mode === '月' ? monthGrid(days) : timeline(days)) +
      '</div><dialog class="cm-dialog"></dialog><output class="cm-toast u-type-body-m"></output>'
    const bar = main.querySelector('[data-component="titlebar"]')
    bar.classList.add('cm-bar')
    bar.querySelector('[data-slot="main-content-title"]')?.remove()
    const overflowGroup = bar.querySelector('[data-block="titlebar-action-overflow"]')
    // 日历固定展示三个操作，移除组件默认生成的更多按钮和重复菜单。
    overflowGroup?.querySelector('[data-overflow-trigger]')?.remove()
    overflowGroup?.querySelector('.tui-titlebar__overflow-menu')?.remove()
    const tipSvg = overflowGroup?.querySelector('[data-action="tips"] svg')
    if (tipSvg)
      tipSvg.outerHTML =
        '<svg class="tui-icon tui-icon--regular" viewBox="-6.81 -91.58 110 110" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M37.73 -4.22Q37.34 -4.22 37.1 -3.98Q36.86 -3.74 36.86 -3.36Q37.25 0.96 40.51 3.98Q43.78 7.01 48.29 7.01Q52.7 7.01 55.97 3.98Q59.23 0.96 59.52 -3.36Q59.52 -3.74 59.33 -3.98Q59.14 -4.22 58.75 -4.22L37.73 -4.22ZM80.26 -23.52Q79.58 -24.48 79.2 -25.54Q78.82 -26.59 78.82 -27.84L78.82 -45.31Q78.82 -51.46 76.37 -57.02Q73.92 -62.59 69.5 -66.77Q65.09 -70.94 59.33 -73.06L58.56 -73.25Q57.89 -73.44 57.22 -73.63Q56.45 -76.51 53.95 -78.34Q51.46 -80.16 48.29 -80.16Q45.02 -80.16 42.53 -78.29Q40.03 -76.42 39.26 -73.63Q33.98 -72 30.43 -69.31Q24.48 -65.09 21.07 -58.61Q17.66 -52.13 17.66 -44.83L17.66 -27.84Q17.66 -26.59 17.33 -25.54Q16.99 -24.48 16.22 -23.52L13.63 -20.26Q12.38 -18.62 12.19 -16.66Q12 -14.69 12.86 -12.86Q13.82 -11.04 15.5 -9.98Q17.18 -8.93 19.2 -8.93L77.18 -8.93Q79.2 -8.93 80.88 -9.98Q82.56 -11.04 83.52 -12.86Q84.38 -14.78 84.19 -16.75Q84 -18.72 82.75 -20.35L80.26 -23.52ZM78.14 -15.55Q78.05 -15.46 77.95 -15.26Q77.76 -15.17 77.62 -15.07Q77.47 -14.98 77.28 -14.98L19.2 -14.98Q18.91 -14.98 18.67 -15.17Q18.43 -15.36 18.24 -15.55Q18.24 -15.74 18.14 -15.84Q18.14 -16.32 18.34 -16.61L20.93 -19.87Q23.71 -23.42 23.71 -27.84L23.71 -44.93Q23.71 -50.69 26.4 -55.87Q29.09 -61.06 33.89 -64.51Q37.06 -66.72 40.7 -67.87Q44.35 -69.02 48.19 -69.02Q52.61 -69.02 57.31 -67.39Q64.22 -64.99 68.5 -58.9Q72.77 -52.8 72.77 -45.41L72.77 -27.84Q72.77 -23.42 75.46 -19.87L77.95 -16.7Q78.24 -16.42 78.24 -16.08Q78.24 -15.74 78.14 -15.55Z"/></svg>'
    const shareSvg = overflowGroup?.querySelector('[data-action="shared"] svg')
    if (shareSvg)
      shareSvg.outerHTML =
        '<svg class="tui-icon tui-icon--regular" viewBox="-4.08 -74.48 88 88" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M40 3.68Q48.8 3.68 56.48 -0.6Q64.16 -4.88 68.92 -12.28Q73.68 -19.68 74.16 -28.64Q74.24 -29.68 73.52 -30.44Q72.8 -31.2 71.76 -31.28Q70.72 -31.36 69.96 -30.68Q69.2 -30 69.12 -28.96Q68.8 -21.52 64.88 -15.24Q60.96 -8.96 54.6 -5.2Q48.24 -1.44 40.8 -1.28Q32.88 -1.04 26.08 -4.8Q19.28 -8.56 15.16 -15.16Q11.04 -21.76 10.8 -29.68Q10.64 -37.36 14.12 -43.96Q17.6 -50.56 23.84 -54.76Q30.08 -58.96 37.76 -59.52Q38.8 -59.68 39.44 -60.44Q40.08 -61.2 40 -62.24Q39.92 -63.28 39.16 -63.96Q38.4 -64.64 37.36 -64.56Q28.4 -63.84 21.12 -58.96Q13.84 -54.08 9.72 -46.28Q5.6 -38.48 5.84 -29.52Q6.08 -20.4 10.76 -12.8Q15.44 -5.2 23.2 -0.76Q30.96 3.68 40 3.68Z"/><path d="M51.28 -63.84Q50.24 -64.16 49.36 -63.68Q48.48 -63.2 48.16 -62.16Q47.84 -61.12 48.32 -60.24Q48.8 -59.36 49.76 -59.04L62.4 -55.2Q51.36 -51.84 45.64 -45.16Q39.92 -38.48 38.28 -32.92Q36.64 -27.36 36.64 -25.04L36.64 -25.04Q36.64 -24 37.32 -23.24Q38 -22.48 39.04 -22.48Q40.08 -22.48 40.84 -23.2Q41.6 -23.92 41.6 -24.88Q41.6 -26.88 43.12 -31.8Q44.64 -36.72 49.96 -42.44Q55.28 -48.16 65.6 -50.8L61.44 -37.12Q61.12 -36.16 61.6 -35.24Q62.08 -34.32 63.04 -34Q63.92 -33.76 64.92 -34.2Q65.92 -34.64 66.24 -35.68L72 -54.8Q72.32 -55.84 71.84 -56.76Q71.36 -57.68 70.4 -58L51.28 -63.84Z"/></svg>'
    main.querySelector('[role="tabpanel"]').remove()
    nowLine()
    miniMonth()
    const area = main.querySelector('.cm-scroll')
    if (area)
      area.scrollTop = scroll ?? main.querySelector('.cm-hour').getBoundingClientRect().height * 8
  }
  function notice(text) {
    const output = main.querySelector('output')
    output.textContent = text
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (output.textContent = ''), 2400)
  }
  function dialog(title, body, save = false) {
    const box = main.querySelector('dialog')
    box.innerHTML =
      '<form class="u-type-body-m"><strong class="u-type-title-s">' +
      escape(title) +
      '</strong>' +
      body +
      '<footer>' +
      button('close', save ? '取消' : '关闭') +
      (save ? button('save', '保存', null, 'text', 'primary') : '') +
      '</footer></form>'
    const form = box.querySelector('form')
    if (save) form.querySelector('[data-cal="save"]').type = 'submit'
    box.showModal()
    return form
  }
  function editor(shared) {
    const fields = shared
      ? ''
      : '<label>所属日历<select name="owner">' +
        sources.map((s) => '<option value="' + s.id + '">' + escape(s.label) + '</option>').join('') +
        '</select></label><label>日期<input type="date" required name="day" value="' +
        key(cursor) +
        '"></label><label><input name="all" type="checkbox"> 全天</label><div class="cm-times"><label>开始<input name="start" type="time" required value="09:00"></label><label>结束<input name="end" type="time" required value="10:00"></label></div>'
    const form = dialog(
      shared ? '添加共享日历' : '新建日程',
      '<label>' +
        (shared ? '日历名称' : '日程标题') +
        '<input name="title" maxlength="80" required autofocus></label>' +
        fields +
        '<span role="alert"></span>',
      true
    )
    const f = form.elements
    if (!shared)
      f.all.onchange = () => {
        f.start.disabled = f.end.disabled = f.all.checked
      }
    form.onsubmit = (e) => {
      e.preventDefault()
      const title = f.namedItem('title').value.trim()
      const fail = (msg) => (form.querySelector('[role="alert"]').textContent = msg)
      if (!title) return fail('请输入名称')
      if (shared) {
        if (sources.some((s) => s.label === title)) return fail('该日历已存在')
        const colorIndex = serial % 8
        sources.push({
          id: String(serial++),
          label: title,
          checked: true,
          colorIndex,
          checkedColor: `var(--color-schedule-${colorIndex}-solid)`
        })
      } else {
        const start = f.all.checked ? null : f.start.valueAsNumber / 60000,
          end = f.all.checked ? null : f.end.valueAsNumber / 60000
        if (start !== null && end <= start) return fail('结束时间需晚于开始时间')
        const owner = Number(f.owner.value)
        find(owner).checked = true
        cursor = date(f.day.value)
        mini = first(cursor)
        events.push({ title, start, end, owner, date: key(cursor), last: key(cursor) })
      }
      form.closest('dialog').close()
      redraw()
      render(shared)
      if (shared) {
        const nav = pane.querySelector('[data-menu-block]')
        nav.scrollTop = nav.scrollHeight
      } else if (!f.all.checked && mode !== '月') {
        const area = main.querySelector('.cm-scroll'),
          y =
            (f.start.valueAsNumber / 3600000) *
            main.querySelector('.cm-hour').getBoundingClientRect().height
        if (y < area.scrollTop || y >= area.scrollTop + area.clientHeight) area.scrollTop = y
      }
      notice(shared ? '已添加共享日历' : '已创建日程')
    }
  }
  main.onclick = (e) => {
    const t = e.target.closest('button')
    if (!t) return
    const { cal, tab, jump, event } = t.dataset
    if (event != null) {
      const item = events[event]
      return dialog(
        item.title,
        '<div>' +
          item.date +
          (item.last !== item.date ? ' 至 ' + item.last : '') +
          '　' +
          when(item) +
          '</div><div>' +
          escape(find(item.owner).label) +
          '</div>'
      )
    }
    if (tab || jump) {
      mode = tab || '日'
      if (jump) cursor = date(jump)
      pageDate()
      return
    }
    const action =
      cal ||
      (t.closest(
        '[data-block="titlebar-action-overflow"],.tui-titlebar__pane-actions,.tui-titlebar__actions'
      )
        ? t.textContent.trim()
        : '')
    switch (action) {
      case 'close':
        main.querySelector('dialog').close()
        break
      case 'today':
        page(0)
        break
      case 'prev':
        page(-1)
        break
      case 'next':
        page(1)
        break
      case 'refresh':
        render(true)
        notice('日程已刷新（离线模拟）')
        break
      case '共享日历':
        editor(true)
        break
      case '日历':
        page(0)
        notice('已定位到今天')
        break
      case '日程安排助手':
      case '安排助手':
      case '提示':
      case '提醒': {
        const isTip = action === '提示' || action === '提醒'
        const d = isTip ? new Date() : cursor
        dialog(
          action,
          '<div>' +
            full(d) +
            ' · 本地日程</div>' +
            (entries(d)
              .map((item) => '<div>' + when(item) + '　' + escape(item.title) + '</div>')
              .join('') || '暂无日程') +
            '<div>' +
            (isTip ? '离线模式下不发送通知' : '仅展示已勾选日历的占用时间') +
            '</div>'
        )
      }
    }
  }
  function pageDate() {
    mini = first(cursor)
    miniMonth()
    render()
  }
  return {
    open,
    close,
    options,
    bindSidebar,
    sidebarClick,
    get active() {
      return main.isConnected
    }
  }
}

Object.defineProperty(__exports,"createCalendar",{enumerable:true,get:()=>createCalendar});
},
85:(__exports,__require)=>{



Object.defineProperty(__exports,"createCalendarSources",{enumerable:true,get:()=>__require(86)["initialCalendars"]});
Object.defineProperty(__exports,"loadSchedules",{enumerable:true,get:()=>__require(86)["sampleSchedules"]});
},
86:(__exports,__require)=>{

function initialCalendars() {
  return [
    '我的日历',
    'shaanxi.team@huawei.com',
    'product.review@huawei.com',
    'customer.visit@huawei.com',
    'meeting.a502@huawei.com',
    'meeting.a506@huawei.com',
    'cn.holiday@huawei.com'
  ].map((label, id) => {
    const colorIndex = id % 8
    return {
      id: String(id),
      label,
      checked: true,
      colorIndex,
      checkedColor: `var(--color-schedule-${colorIndex}-solid)`
    }
  })
}

async function sampleSchedules(week, selected) {
  const rows = [
    [1, 0, '陕西代表处周计划', null, null, 2],
    [3, 3, '西安客户现场调研', null, null, 2],
    [1, 0, '代表处晨会', 540, 600],
    [0, 0, '整理重点项目周报', 850, 925],
    [2, 1, 'Coremail 产品评审', 600, 690],
    [4, 1, 'A5-02 · 渠道沟通', 900, 960],
    [3, 2, '高新区客户拜访', 570, 660],
    [0, 2, '需求跟进（待确认）', 810, 870, 1, 'shared'],
    [5, 3, 'A5-06 · 解决方案交流', 630, 720],
    [2, 3, '交付方案复审', 930, 1020],
    [1, 4, '陕西区经营分析会', 540, 630],
    [0, 4, '本周工作复盘', 960, 1050],
    [0, selected, '重点客户回访', 720, 780],
    [1, selected, '团队进度同步', 480, 525]
  ]
  return rows.map(([owner, day, title, start, end, span = 1, status]) => ({
    owner,
    date: week[day],
    title,
    start,
    end,
    last: week[day + span - 1],
    ...(status ? { status } : {})
  }))
}

Object.defineProperty(__exports,"initialCalendars",{enumerable:true,get:()=>initialCalendars});
Object.defineProperty(__exports,"sampleSchedules",{enumerable:true,get:()=>sampleSchedules});
},
87:(__exports,__require)=>{
const mountAutoReply=__require(88)["mountAutoReply"];
const state=__require(66)["state"];
const toggleConversations=__require(66)["toggleConversations"];
const card=__require(80)["card"];
const settingRow=__require(80)["settingRow"];
const render=__require(4)["renderHtmlComponent"];
const sidebarNavMarkup=__require(40)["sidebarNavMarkup"];
const esc=__require(66)["escape"];
const createSettings=__require(67)["createSettings"];
const assistantAccounts=__require(67)["assistantAccounts"];








// Keep edits across modal openings for the current session.
const { tree, prefs } = createSettings()

function toggleRow(title, desc, key) {
  const template = document.createElement('template')
  template.innerHTML = render('switch', { checked: Boolean(prefs[key]), label: '', description: '' })
  const input = template.content.querySelector('input')
  input.dataset.setting = key
  input.setAttribute('aria-label', title)
  return settingRow(title, desc, template.innerHTML)
}

function infoRow(title, desc, value) {
  return settingRow(
    title,
    desc,
    '<span class="settings-item__value" data-typography-role="body-m">' + esc(value) + '</span>'
  )
}

function accountSelector(email) {
  return render('select', {
        size: 'standard',
        surface: 'gray',
        label: '',
        showLabel: false,
        value: email,
        items: assistantAccounts.map((a) => a.email)
      })
}

function detailMarkup(secId, account, replyAccount) {
  switch (secId) {
    case 'conversation':
      prefs.threaded = state.threaded
      return card(toggleRow('会话模式', '将同一主题的邮件归为一组', 'threaded'))
    case 'auto-reply':
      return card(settingRow('电子邮件账号', '', accountSelector(replyAccount))) +
        '<div id="wm-auto-panel"></div>'
    case 'email-account':
      return card(
        infoRow('当前邮箱账号', '用于收发邮件与同步日历日程', account),
        infoRow('显示名称', '收件人看到的默认发件人名称', '赵博海'),
        infoRow('运行模式', '当前为离线原型演示环境', '本地离线数据')
      )
    case 'signature':
      return card(
        infoRow('默认签名档', '新建邮件时自动附加的签名内容', prefs.signature),
        toggleRow('新建邮件自动附加签名', '仅影响后续新建邮件草稿', 'autoSaveDraft')
      )
    case 'archive':
      return card(
        infoRow('本地归档目录', '已归档邮件默认存放位置', '本地邮箱 / 归档'),
        infoRow('保留策略', '超出保留期的邮件可手动归档', '永久保留')
      )
    case 'auto-archive':
      return card(
        toggleRow('启用自动归档', '每月自动将超过 90 天的已读邮件移入归档', 'autoArchive'),
        infoRow('归档触发频率', '离线演示环境仅保存开关状态', '每月初')
      )
    case 'notify':
      return card(toggleRow('新邮件到达桌面时通知', '', 'desktopNotify'))
    case 'rtf':
      return card(toggleRow('本地的RTF解析器', '', 'rtfCleanPaste'))
    case 'send-receive':
      return card(
        toggleRow('切换邮件自动标为已读', '在阅读窗格打开未读邮件后立即更新状态', 'autoMarkRead'),
        toggleRow('显示正文摘要预览', '在邮件列表中展示单行正文摘要', 'showPreview')
      )
    case 'rules':
      return card(
        infoRow('周报自动归类', '主题包含「周报」时标记为已整理', '已启用（演示）'),
        infoRow('客户回访高优先级', '来自重点客户域名的邮件自动星标', '已启用（演示）')
      )
    case 'font':
      return card(
        infoRow('默认字体', '新建邮件正文初始字体', prefs.defaultFont),
        infoRow('默认字号', '新建邮件正文初始字号', prefs.defaultSize)
      )
    case 'assistant-account': {
      const current = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
      return card(
        infoRow('账号', '', current.employeeId),
        infoRow('邮箱', '', current.email),
        infoRow('摘要模型', '', '盘古大模型'),
        infoRow('状态', '', '离线演示')
      )
    }
    case 'assistant-archive':
      return card(
        toggleRow('自动存档', '', 'assistantAutoArchive'),
        infoRow('存档保留', '', '1 年'),
        infoRow('存档位置', '', '本地邮箱 / 小助手存档')
      )
    case 'assistant-digest': {
      const current = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
      return (
        card(settingRow('电子邮件账号', '', accountSelector(current.email))) +
        card(
          toggleRow('每日邮件摘要推送', '', 'assistantDigestDaily'),
          toggleRow('仅摘要重要联系人邮件', '', 'assistantDigestImportantOnly')
        )
      )
    }
    case 'assistant-rules':
      return card(
        toggleRow('VIP 邮件即时提醒', '', 'assistantRuleVip'),
        toggleRow('会议邀请自动识别', '', 'assistantRuleMeeting')
      )
    case 'client-account':
      return card(
        infoRow('登录账号', '提交问题反馈时默认附带的联系人', account),
        infoRow('诊断日志', '默认仅保留本地控制台记录', '仅本地')
      )
    case 'release-notes':
      return card(
        infoRow('当前版本', 'HarmonyOS PC Coremail 离线原型', 'v0.1.1'),
        infoRow('最近更新', '支持三栏设置中心、日程卡片与收起侧栏防遮挡', '2026-12')
      )
    case 'privacy':
      return card(
        infoRow('数据存储', '所有邮件、草稿与日程仅在本地内存中演示', '不会上传'),
        infoRow('网络访问', '离线 HTML 原型不发起外部网络请求', '零外联')
      )
    case 'inventory':
      return card(
        infoRow('组件库', '@text-to-ui/components-html', '鸿蒙 PC 组件库'),
        infoRow('运行方式', '双击离线 HTML 直接运行', '无需服务器')
      )
    default:
      return ''
  }
}

function openSettingsModal(doc, account = 'zhaobohai@huawei.com') {
  doc.getElementById('settings-layer')?.closest('[data-overlay-id]')?.remove()
  const template = doc.createElement('template')
  template.innerHTML = render('semi-modal', {
    id: 'settings-overlay',
    title: '设置中心',
    size: 'xl',
    mode: 'modal',
    open: true
  })
  const layer = template.content.querySelector('[data-overlay-id]')
  const dialog = layer.querySelector('[role=dialog]')
  dialog.id = 'settings-layer'
  dialog.removeAttribute('onkeydown')
  dialog.removeAttribute('aria-describedby')
  dialog.removeAttribute('aria-labelledby')
  dialog.setAttribute('aria-label', '设置中心')
  const t1 = render('titlebar', {
    layout: 'three-column',
    segmentRole: 'primary-navigation',
    size: 'medium',
    label: '设置中心',
    showLogo: true,
    showWindowControls: false
  })
  let replyAccount = account
  const draw = () => {
    dialog.dispatchEvent(new Event('close'))
    const group = tree.find((g) => g.id === prefs.primary) || tree[0]
    const activeItem = group.items.find((it) => it.id === prefs.secondary) || group.items[0]
    prefs.secondary = activeItem.id
    const t2 = render('titlebar', {
      layout: 'three-column',
      segmentRole: 'secondary-pane',
      size: 'medium',
      paneTitle: group.label,
      showLogo: false,
      showWindowControls: false
    })
    const t3Dynamic = render('titlebar', {
      layout: 'two-column',
      segmentRole: 'final-pane',
      size: 'medium',
      paneTitle: activeItem.label,
      showLogo: false,
      showWindowControls: true
    })
    const primaryNav = sidebarNavMarkup({
      ariaLabel: '设置主分类',
      items: tree.map((g) => ({ label: g.label, icon: g.icon, selected: g.id === group.id }))
    })
    const secondaryNav = sidebarNavMarkup({
      ariaLabel: '设置二级分类',
      showIcon: false,
      items: group.items.map((it) => ({ label: it.label, selected: it.id === activeItem.id }))
    })
    const assistantPicker =
      group.id === 'assistant'
        ? (() => {
            const cur = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
            return `<div class="settings-assistant-picker">
              <button type="button" class="settings-assistant-trigger" data-assistant-toggle aria-haspopup="listbox" aria-expanded="false">
                <span class="settings-assistant-meta">
                  <strong data-typography-role="subtitle-m">${esc(cur.employeeId)}</strong>
                  <span data-typography-role="body-m">${esc(cur.email)}</span>
                </span>
                <svg class="settings-assistant-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div class="settings-assistant-menu" role="listbox" hidden>
                ${assistantAccounts
                  .map(
                    (a, i) => `<button type="button" role="option" aria-selected="${i === prefs.assistantAccountIndex ? 'true' : 'false'}" class="settings-assistant-option${i === prefs.assistantAccountIndex ? ' is-selected' : ''}" data-assistant-index="${i}">
                      <strong data-typography-role="subtitle-m">${esc(a.employeeId)}</strong>
                      <span data-typography-role="body-m">${esc(a.email)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          })()
        : ''
    dialog.innerHTML = `<div class="settings-window">
   <header class="settings-window__titlebar">
    <div class="settings-tb-col settings-tb-col--1">${t1}</div>
    <div class="settings-tb-col settings-tb-col--2">${t2}</div>
    <div class="settings-tb-col settings-tb-col--3">${t3Dynamic}</div>
   </header>
   <div class="settings-window__body">
    <aside class="settings-col settings-col--primary" data-settings-primary>${primaryNav}</aside>
    <aside class="settings-col settings-col--secondary" data-settings-secondary>${assistantPicker}${secondaryNav}</aside>
    <section class="settings-col settings-col--detail">
     ${detailMarkup(activeItem.id, account, replyAccount)}
    </section>
   </div>
  </div>`
    if (activeItem.id === 'auto-reply') {
      mountAutoReply(dialog.querySelector('#wm-auto-panel'), dialog, replyAccount)
    }
    dialog.querySelectorAll('.settings-tb-col--1 [data-slot="logo"]').forEach((el) => {
      el.remove()
    })
  }
  const close = () => {
    doc.removeEventListener('keydown', onKey)
    dialog.dispatchEvent(new Event('close'))
    layer.remove()
  }
  const onKey = (e) => {
    if (e.key === 'Escape') close()
  }
  layer.addEventListener('click', (e) => {
    if (
      e.target === layer ||
      e.target.closest('[data-settings-close]') ||
      e.target.closest('[data-action="close"]') ||
      e.target.closest('button[aria-label="关闭"]')
    ) {
      close()
      return
    }
    const picker = dialog.querySelector('.settings-card .tui-select')
    if (picker) {
      const trigger = picker.querySelector('.tui-select__trigger')
      const menu = picker.querySelector('.tui-select__menu')
      const toggle = trigger.contains(e.target)
      menu.hidden = !(toggle && menu.hidden)
      trigger.setAttribute('aria-expanded', String(!menu.hidden))
      if (toggle) {
        e.stopPropagation()
        return
      }
    }
    const assistantToggle = e.target.closest('[data-assistant-toggle]')
    if (assistantToggle) {
      const menu = dialog.querySelector('.settings-assistant-menu')
      if (menu) {
        const nextHidden = !menu.hidden
        menu.hidden = nextHidden
        assistantToggle.setAttribute('aria-expanded', String(!nextHidden))
      }
      return
    }
    const assistantOption = e.target.closest('[data-assistant-index]')
    if (assistantOption) {
      prefs.assistantAccountIndex = Number(assistantOption.dataset.assistantIndex) || 0
      draw()
      return
    }
    const openMenu = dialog.querySelector('.settings-assistant-menu:not([hidden])')
    if (openMenu && !e.target.closest('.settings-assistant-picker')) {
      openMenu.hidden = true
      dialog.querySelector('[data-assistant-toggle]')?.setAttribute('aria-expanded', 'false')
    }
    const digestOption = e.target.closest('.settings-card [data-component="select"] [role="option"]')
    if (digestOption) {
      const val = digestOption.textContent.trim()
      const idx = assistantAccounts.findIndex((a) => a.email === val)
      if (idx >= 0) {
        if (prefs.secondary === 'auto-reply') replyAccount = val
        else prefs.assistantAccountIndex = idx
        setTimeout(draw, 0)
      }
      return
    }
    const pItem = e.target.closest('[data-settings-primary] .tui-sidebar-item')
    if (pItem) {
      const idx = [...dialog.querySelectorAll('[data-settings-primary] .tui-sidebar-item')].indexOf(
        pItem
      )
      if (tree[idx]) {
        prefs.primary = tree[idx].id
        prefs.secondary = prefs.primary === 'mail' ? 'conversation' : tree[idx].items[0].id
        draw()
      }
      return
    }
    const sItem = e.target.closest('[data-settings-secondary] .tui-sidebar-item')
    if (sItem) {
      const group = tree.find((g) => g.id === prefs.primary) || tree[0]
      const idx = [...dialog.querySelectorAll('[data-settings-secondary] .tui-sidebar-item')].indexOf(
        sItem
      )
      if (group.items[idx]) {
        prefs.secondary = group.items[idx].id
        draw()
      }
    }
  })
  layer.addEventListener('change', (e) => {
    const digestSel = e.target.closest('[data-digest-account]')
    if (digestSel) {
      prefs.assistantAccountIndex = Number(digestSel.value) || 0
      draw()
      return
    }
    const input = e.target.closest('input[data-setting]')
    if (input) prefs[input.dataset.setting] = Boolean(input.checked)
    if (input?.dataset.setting === 'threaded') toggleConversations(input.checked)
  })
  doc.addEventListener('keydown', onKey)
  draw()
  doc.body.append(layer)
}

Object.defineProperty(__exports,"openSettingsModal",{enumerable:true,get:()=>openSettingsModal});
},
88:(__exports,__require)=>{
const render=__require(4)["renderHtmlComponent"];
const readPreferences=__require(67)["readPreferences"];
const savePreferences=__require(67)["savePreferences"];
const card=__require(80)["card"];
const settingRow=__require(80)["settingRow"];




const localDate = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'),
  String(d.getDate()).padStart(2,'0')].join('-')
const mailButton = options => render('button', options)
function projected(markup) {
  const template = document.createElement('template')
  template.innerHTML = markup
  return template.content.firstElementChild
}
function node(tag, className) {
  const el = document.createElement(tag)
  el.className = className
  return el
}

function mountAutoReply(panel, dialog, account) {
 const doc = document
 const $ = id => panel.querySelector('#' + id)
 const owner = readPreferences(account)
 const save = () => {
   savePreferences(account, {autoReply: owner.autoReply})
   doc.dispatchEvent(new CustomEvent('coremail:auto-reply', {detail: account}))
 }
 const now=new Date()
 const stamp=d=>localDate(d)+'T'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')
 const values=()=>owner.autoReply||{enabled:false,start:stamp(now),end:'',message:'您好，已收到您的邮件。目前休假中，假期结束后会尽快答复您。',contacts:false}

 const choice = label => render('checkbox', {label, checked:false, description:''})
 const switchCard = projected(card(settingRow('自动回复','收到来信，系统将自动回复你设置的内容',
   render('switch',{label:'',checked:false,description:''}))))
 panel.append(switchCard)
 const toggle=switchCard.querySelector('[role="switch"]')
 toggle.setAttribute('aria-label','自动回复')
 for(const s of toggle.closest('label').querySelectorAll('[data-slot="label"],[data-slot="description"]'))s.textContent=''
 const body=node('div','wm-auto')
 const formats=[['bold','B','加粗'],['italic','I','斜体'],['underline','U','下划线'],['insertUnorderedList','• ≡','项目符号'],['removeFormat','清除格式','清除格式']]
 body.innerHTML=`<h3 class="ar-heading">选择回复时间</h3>${card(`<div class="wm-ar-block">
 <div class="wm-times" id="ar-times"><div class="ar-pair" id="ar-start"><span>开始时间</span></div><div class="ar-pair" id="ar-end"><span>结束时间</span></div></div></div>`)}
 <h3 class="ar-heading">自动回复内容</h3>${card(`<div class="wm-ar-block" id="ar-message">
 <div class="wm-rich"><div class="wm-format" role="group" aria-label="文字格式">${formats.map(([cmd,label])=>'<span id="ar-'+cmd+'">'+mailButton({variant:'ghost',size:'small',mode:'text',label})+'</span>').join('')}</div>
 <div id="ar-text" data-typography-role="body-m" role="textbox" aria-multiline="true" aria-label="自动回复内容" contenteditable="true" data-placeholder="请输入自动回复内容"></div></div></div>`)}
 ${card(`<div class="wm-ar-block" id="ar-contacts">${choice('仅回复通讯录联系人邮件')}</div>`)}
 <div class="wm-auto-feedback" role="status" id="ar-note" data-typography-role="body-m"></div>
 <div class="wm-end"><span id="ar-save">${mailButton({variant:'primary',size:'standard',label:'保存'})}</span><span id="ar-reset">${mailButton({variant:'ghost',size:'standard',label:'取消'})}</span></div>`
 panel.append(body)
 const contacts=$('ar-contacts').querySelector('input')

 const start=$('ar-start'),end=$('ar-end'),message=$('ar-text'),note=$('ar-note')

 const pickerTemplates = [render('date-picker'), render('time-picker')]
 const pad=n=>String(n).padStart(2,'0')
 for(const row of [start,end]){
  const vals=['',''],buttons=[]
  const title=row.firstElementChild.textContent
  function refresh(){
   const [day,time]=vals
   buttons[0].querySelector('[data-slot=value]').textContent=day||'选择日期'
   buttons[1].querySelector('[data-slot=value]').textContent=time||'选择时间'
   buttons.forEach((btn,i)=>btn.setAttribute('aria-label',title+(i?'时分':'日期')+' '+btn.textContent))
  }
  Object.defineProperty(row,'value',{get:()=>vals.every(Boolean)?vals.join('T'):'',set:v=>{[vals[0],vals[1]]=(v||'T').split('T');refresh()}})
  Object.defineProperty(row,'partial',{get:()=>vals.some(Boolean)&&!vals.every(Boolean)})
  row.focus=()=>buttons[vals[0]&&!vals[1]?1:0].focus()
  pickerTemplates.forEach((markup,i)=>{
   const picker=projected(markup),btn=picker.querySelector('button'),panel=picker.querySelector('.tui-picker__panel')
   row.append(picker);buttons.push(btn)
   btn.onclick=e=>{
    e.stopPropagation()
    if(btn.getAttribute('aria-expanded')==='true'){btn._dismiss();return}
    const pop=panel.cloneNode(true),ctl=new AbortController(),opts={signal:ctl.signal}
    pop.hidden=false;pop.classList.add('ar-popup');pop.setAttribute('aria-label',title+(i?'时分':'日期'));doc.body.append(pop)
    btn.setAttribute('aria-expanded','true')
    function close(){ctl.abort();pop.remove();btn.setAttribute('aria-expanded','false')}
    btn._dismiss=close
    pop.onclick=e=>e.stopPropagation()
    function commit(v){vals[i]=v;refresh();dirty();close();btn.focus()}
    doc.addEventListener('pointerdown',e=>{if(!pop.contains(e.target)&&!btn.contains(e.target))close()},{...opts,capture:true})
    doc.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();btn.focus()}},{...opts,capture:true})
    dialog.addEventListener('close',close,opts)
    window.addEventListener('resize',close,opts)
    row.closest('.settings-col--detail').addEventListener('scroll',close,opts)
    pop.querySelector('[data-action=clear]').onclick=()=>commit('')
    if(!i){
     const cursor=vals[0]?new Date(vals[0]+'T12:00'):new Date()
     cursor.setDate(1)
     function draw(delta){
      cursor.setMonth(cursor.getMonth()+delta)
      const y=cursor.getFullYear(),m=cursor.getMonth(),days=pop.querySelector('.tui-calendar__days')
      pop.querySelector('strong').textContent=y+'年'+pad(m+1)+'月'
      days.replaceChildren()
      for(let j=0;j<42;j++){
       const day=new Date(y,m,j+1-((cursor.getDay()+6)%7)),v=localDate(day),button=node('button',v===vals[0]?'is-selected':'')
       button.type='button';button.textContent=day.getDate();button.setAttribute('aria-label',v);button.dataset.date=v
       if(day.getMonth()!==m)button.style.opacity='.45'
       button.onclick=()=>commit(v);days.append(button)
      }
     }
     pop.querySelector('.tui-calendar__prev').onclick=()=>draw(-1)
     pop.querySelector('.tui-calendar__next').onclick=()=>draw(1)
     pop.querySelector('[data-action=today]').onclick=()=>commit(localDate(new Date()))
     draw(0)
    }else{
     const t=(vals[1]||'00:00').split(':')
     pop.querySelectorAll('.tui-picker__columns>div').forEach((col,k)=>{
      const items=[...col.querySelectorAll('button')],key=k?'timeMinute':'timeHour'
      function paint(){
       const limit=k?60:24
       items.forEach((item,j)=>{
        const v=pad((Number(t[k])+j-1+limit)%limit)
        item.textContent=item.dataset[key]=v
        item.classList.toggle('is-selected', j===1)
        item.setAttribute('aria-pressed',String(j===1))
       })
      }
      function move(delta){
       t[k]=pad((Number(t[k])+delta+(k?60:24))%(k?60:24))
       paint()
      }
      items.forEach(item=>item.onclick=()=>{t[k]=item.dataset[key];paint();items[1].focus({preventScroll:true})})
      col.onkeydown=e=>{
       if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key)){
        e.preventDefault();move((e.key.endsWith('Up')?-1:1)*(e.key.startsWith('Page')?5:1))
       }
      }
      let last=-Infinity
      col.addEventListener('wheel',e=>{
       e.preventDefault()
       if(e.deltaY&&e.timeStamp-last>75){move(Math.sign(e.deltaY));last=e.timeStamp}
      },{passive:false})
      paint()
     })
     pop.querySelector('[data-action=confirm]').onclick=()=>commit(t.join(':'))
    }
    const r=btn.getBoundingClientRect(),h=pop.offsetHeight
    pop.style.left=Math.max(8,Math.min(i?r.right-pop.offsetWidth:r.left,innerWidth-pop.offsetWidth-8))+'px'
    pop.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+h+12<innerHeight?r.bottom+4:r.top>h+12?r.top-h-4:r.bottom+4))+'px'
    ;(pop.querySelector('.is-selected')||pop.querySelector('[data-date], [data-time-hour]'))?.focus({preventScroll:true})
   }
  })
 }
 end.insertAdjacentHTML('beforeend','<div id="ar-end-help" data-typography-role="body-m">不填结束时间，将持续回复，直到手动关闭。</div>')
 end.querySelectorAll('.tui-picker__trigger').forEach(button=>button.setAttribute('aria-describedby','ar-end-help'))
 const clean = html => {
   const fragment = doc.createElement('template')
   fragment.innerHTML = html
   for (const el of fragment.content.querySelectorAll('*')) {
     if (!/^(B|STRONG|I|EM|U|BR|DIV|P|LI|OL|UL)$/.test(el.tagName)) el.replaceWith(...el.childNodes)
     else for (const attr of [...el.attributes]) el.removeAttribute(attr.name)
   }
   return fragment.innerHTML
 }
 for(const [cmd,label,title] of formats){
  const button=$('ar-'+cmd).querySelector('button')
  button.title=title;button.setAttribute('aria-label',title)
  button.onmousedown=e=>e.preventDefault()
  button.onclick=e=>{e.preventDefault();message.focus();doc.execCommand(cmd,false,null);dirty()}
 }
 message.onpaste=e=>{e.preventDefault();doc.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}
 message.ondrop=e=>e.preventDefault()
 function status(text,error=false){
  note.textContent=text;note.classList.toggle('wm-error',error)
 }
 function sync(){
  contacts.closest("label").dataset.state=contacts.checked?"selected":"default"
  toggle.closest('label').dataset.state=toggle.checked?'selected':'default'
  body.hidden=!toggle.checked

 }
 function restore(){
  const v=values()
  toggle.checked=v.enabled;contacts.checked=v.contacts
  start.value=v.start;end.value=v.scheduled===false?'':v.end;if(v.rich)message.innerHTML=clean(v.rich)
  else message.textContent=v.message
  sync()
  status('')
 }
 function dirty(){sync();status('')}
 toggle.onchange=()=>{
  if(toggle.checked)return dirty()
  owner.autoReply={...values(),enabled:false}
  save();restore()
 }
 contacts.onchange=start.oninput=end.oninput=dirty
 message.oninput=()=>{if(!message.textContent.trim())message.replaceChildren();dirty()}
 $('ar-reset').querySelector('button').onclick=restore
 $('ar-save').querySelector('button').onclick=()=>{
  function invalid(input,text){status(text,true);input.focus()}
  if(toggle.checked){
   if(!start.value)return invalid(start,'请选择开始时间')
   if(end.partial)return invalid(end,'请完整选择结束日期和时间，或将两项都留空')
   if(end.value && Date.parse(end.value)<=Date.parse(start.value))return invalid(end,'结束时间须晚于开始时间')
   if(end.value && Date.parse(end.value)<=Date.now())return invalid(end,'结束时间须晚于当前时间')
  }
  const plain=(message.innerText||message.textContent||'').trim()
  if(toggle.checked&&!plain)return invalid(message,'请填写自动回复内容')
  owner.autoReply={enabled:toggle.checked,contacts:contacts.checked,start:start.value,end:end.value,message:plain,rich:clean(message.innerHTML)}
  save()
  restore()
 }
 restore()
}

Object.defineProperty(__exports,"mountAutoReply",{enumerable:true,get:()=>mountAutoReply});
},
89:(__exports,__require)=>{
const LOCK_ICON_SVG=__require(65)["LOCK_ICON_SVG"];
const readPreferences=__require(67)["readPreferences"];
const savePreferences=__require(67)["savePreferences"];
const decorateGroups=__require(90)["decorateGroups"];
const selectFromList=__require(90)["selectFromList"];
const listLeads=__require(90)["listLeads"];
const renderContacts=__require(76)["renderContacts"];
const contactClick=__require(76)["contactClick"];
const isSearching=__require(69)["isSearching"];
const groupMessages=__require(69)["groupMessages"];
const messageCounts=__require(69)["messageCounts"];
const togglePanel=__require(91)["togglePanel"];
const renderIconButtonGroup=__require(77)["renderIconButtonGroup"];
const bindSearch=__require(92)["bindSearch"];
const renderGroupedMailList=__require(97)["renderGroupedMailList"];
const FLAG_FILL_ICON_SVG=__require(65)["FLAG_FILL_ICON_SVG"];
const getSortIconSvg=__require(65)["getSortIconSvg"];
const bindPatternPaneResizers=__require(62)["bindPatternPaneResizers"];
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const filters=__require(66)["filters"];
const watch=__require(66)["watch"];
const update=__require(66)["update"];
const choose=__require(66)["choose"];
const state=__require(66)["state"];
const visible=__require(66)["visible"];
const grouped=__require(66)["grouped"];
const selectable=__require(66)["selectable"];
const escape=__require(66)["escape"];













function mount(host, { renderComponent }) {
  const doc = host.ownerDocument,
    off = bindPatternPaneResizers(doc),
    closed = new Set()
  const tool = (id, label, icon) =>
    '<span data-tool="' +
    escape(id) +
    '">' +
    renderComponent('button', { label, icon }, 'toolbar-action') +
    '</span>'
  const search = bindSearch(host, renderComponent, tool)
  let refreshTimer,
    progress = null
  function renderStatus(rows) {
    const footer = host.querySelector('.mail-status')
    if (!footer) return
    if (progress === null) {
      const { total, unread } = messageCounts(rows)
      footer.textContent = total + ' 封邮件，' + unread + ' 封未读'
      return
    }
    footer.innerHTML =
      '<div class="receive-progress">' +
      renderHtmlComponent('progress', { value: progress }) +
      '</div>正在收信'
    footer.querySelector('[role="progressbar"]').setAttribute('aria-label', '正在收信')
  }
  function refresh() {
    clearInterval(refreshTimer)
    progress = 0
    choose()
    const start = performance.now()
    refreshTimer = setInterval(() => {
      progress = Math.min(100, Math.round((performance.now() - start) / 14))
      if (performance.now() - start >= 1500) {
        clearInterval(refreshTimer)
        progress = null
      }
      renderStatus(visible())
    }, 70)
  }
  let replyTimer
  function syncReplyNotice(event) {
    const account = state.account
    if (event && event.detail !== account) return
    clearTimeout(replyTimer)
    host.querySelector('.mail-reply-notice')?.remove()
    const heading = host.querySelector('.mail-scroll .mail-line')
    const reply = readPreferences(account).autoReply
    if (!heading || !reply?.enabled) return

    const now = Date.now()
    const end = reply.scheduled === false ? NaN : Date.parse(reply.end)
    if (end <= now) {
      savePreferences(account, {autoReply: {...reply, enabled: false}})
      return
    }
    const start = Date.parse(reply.start)
    const pending = start > now
    const next = pending ? start : end
    if (next > now) {
      replyTimer = setTimeout(syncReplyNotice, Math.min(next - now, 2147483647))
    }
    const template = doc.createElement('template')
    template.innerHTML = renderHtmlComponent('alert', {
      title: '关闭',
      detail: pending ? '自动回复已定时' : '自动回复已开启'
    })
    const notice = template.content.firstElementChild
    notice.classList.add('mail-reply-notice')
    notice.querySelector('[data-slot="close"]')?.remove()
    const action = notice.querySelector('[data-slot="action"]')
    action.title = '关闭自动回复'
    action.addEventListener('click', e => {
      e.stopPropagation()
      const prefs = readPreferences(account)
      savePreferences(account, {autoReply: {...prefs.autoReply, enabled: false}})
      syncReplyNotice()
    })
    heading.after(notice)
  }
  doc.addEventListener('coremail:auto-reply', syncReplyNotice)

  const root = host.closest("#app")
  const hideModes = () => root.removeAttribute('data-mail-modes')
  function revealModes(e) {
    const nearCorner = e.clientX >= doc.documentElement.clientWidth - 196 && e.clientY >= doc.documentElement.clientHeight - 116
    root.toggleAttribute('data-mail-modes', nearCorner)
  }
  doc.addEventListener('pointermove', revealModes, true)
  root.addEventListener('pointerleave', hideModes)
  window.addEventListener('blur', hideModes)
  let countByTime = false
  function placeCounts() {
    for (const badge of host.querySelectorAll('.thread-count')) {
      const card = badge.closest('[data-message-id]')
      const slot = countByTime ? card.querySelector('.tui-block-mail-card__subject-row') : card
      badge.setAttribute('aria-label', countByTime ? badge.dataset.countLabel || badge.getAttribute('aria-label') : badge.querySelector('.thread-detail-link').textContent)
      if (badge.parentElement !== slot) slot.append(badge)
    }
    const label = host.querySelector('.mail-count-mode [data-slot="label"]')
    if (label) label.textContent = countByTime ? '会话入口 · 时间右侧' : '会话入口 · 摘要下方'
  }
  let conversations = []
  const stop = watch((s) => {
    search.sync()
    if (s.folder === '联系人') return renderContacts(host)
    const rows = visible(),
      multi = s.multi
    conversations = grouped(rows)
    const leads = listLeads(conversations)
    const groups = groupMessages(leads, s.query).map((group) => ({
      ...group,
      filled: true,
      expanded: !closed.has('grouped-mail-' + group.id)
    }))
    const heading = isSearching(s) ? '搜索结果' : s.folder
    if (['设置', '日历'].includes(s.folder) && !isSearching(s)) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">' +
        s.folder +
        '</h2><p>' +
        (s.folder === '日历' ? '今天 · 1 项日程' : '账号信息') +
        '</p>'
      return
    }
    const actions = renderIconButtonGroup({
      size: 'standard',
      ariaLabel: '邮件列表操作',
      items: [
        ...(s.searchSession ? [] : [{ id: 'refresh', label: '刷新', icon: 'action/refresh' }]),
        { id: 'multi', label: multi ? '取消多选' : '多选', icon: 'action/multi-select' },
        { id: 'filter', label: '筛选', icon: 'action/filter' },
        { id: 'sort', label: s.reverse ? '从旧到新' : '从新到旧', icon: 'action/sort-ascending' }
      ]
    })
    const count = s.checked.size
    const all = multi
      ? renderHtmlComponent('checkbox', {
          label: '',
          description: '',
          ariaLabel: '全选',
          checked: rows.length > 0 && count === selectable(rows).length,
          disabled: !rows.length
        })
      : ''
    const title = multi ? '已选择 ' + count + ' 封' : escape(heading)
    const filterMenu = '<div class="filter-panel" hidden>' +
      renderHtmlComponent('dropdown-menu', { panelOnly: true, items: filters, selectedValue: s.filter }) +
      '</div>'
    if (s.reverse) groups.reverse()
    const html = s.searchSession ? search.results(leads, {
      actions, filter: filterMenu, count: multi ? all + '<strong data-typography-role="title-s">已选择 ' + count + ' 封</strong>' : ''
    }, closed) : '<div class="mail-line"><div class="mail-heading">' + all +
      '<strong data-typography-role="title-s">' + title + '</strong></div>' + actions + filterMenu + '</div>' +
      (rows.length ? renderGroupedMailList({ groups, selectedId: s.id, multiSelect: multi, checkedIds: s.checked })
        : '<p>没有匹配的邮件</p>')
    const tabScroll = host.querySelector('[role="tablist"]')?.scrollLeft || 0
    const scrollTop = host.querySelector('.mail-scroll')?.scrollTop || 0
    host.innerHTML =
      '<div class="mail-scroll">' +
      html +
      '</div><footer class="mail-status" role="status" data-typography-role="body-m"></footer>'
    syncReplyNotice()
    decorateGroups(host, conversations)
    if (host.querySelector('.thread-count')) {
      host.insertAdjacentHTML('beforeend', '<span class="mail-count-mode">' +
        renderHtmlComponent('button', {variant:'ghost',size:'small',mode:'text',label:'数字标签'}) + '</span>')
      placeCounts()
    }
    host.querySelector('.mail-scroll').scrollTop = scrollTop
    const tabs = host.querySelector('[role="tablist"]')
    if (tabs) tabs.scrollLeft = tabScroll
    renderStatus(rows)
    const sortSvg = host.querySelector('[data-action="sort"] svg')
    if (sortSvg) sortSvg.outerHTML = getSortIconSvg(Boolean(s.reverse))
    host.querySelectorAll('.tui-block-mail-card__status-icon[aria-label="加密邮件"]').forEach(el => { el.innerHTML = LOCK_ICON_SVG })
    host.querySelectorAll('.tui-block-mail-card__status-icon.is-important svg').forEach((svg) => {
      svg.outerHTML = FLAG_FILL_ICON_SVG
    })
    host.querySelector('[data-action="multi"]').setAttribute('aria-pressed', String(multi))
    if (multi) {
      const input = host.querySelector('.mail-heading input')
      input.indeterminate = count > 0 && count < selectable(rows).length
      input.setAttribute('aria-label', '全选')
      for (const card of host.querySelectorAll('[data-message-id]')) {
        const box = card.querySelector('input[type="checkbox"]')
        box.setAttribute('aria-label', '选择 ' + card.querySelector('strong').textContent)
      }
    }
    const filter = host.querySelector('[data-action="filter"]')
    filter.setAttribute('aria-haspopup', 'menu')
    filter.setAttribute('aria-expanded', 'false')
  })
  function click(e) {
    if (e.target.closest('.mail-count-mode')) {
      countByTime = !countByTime
      placeCounts()
      return
    }
    if (state.folder === '联系人') return contactClick(e)
    search.click(e, closed)
    const disclosure = e.target.closest('[aria-controls][data-component="accordion"]')
    if (disclosure) {
      const id = disclosure.getAttribute('aria-controls')
      if (disclosure.getAttribute('aria-expanded') === 'true') closed.add(id)
      else closed.delete(id)
      return
    }
    if (e.target.closest('.mail-heading label')) {
      if (e.target.matches('input'))
        update({ checked: new Set(e.target.checked ? selectable().map((m) => m.id) : []) })
      return
    }
    if (e.target.closest('label') && !e.target.matches('input')) return
    const id = e.target.closest('[data-message-id]')?.dataset.messageId
    if (id) {
      selectFromList(host, e.target, id, conversations)
      return
    }
    const action = e.target.closest('.mail-line [data-action]')?.dataset.action
    if (action === 'refresh') refresh()
    if (action === 'sort') update({ reverse: !state.reverse })
    if (action === 'filter') {
      e.stopPropagation()
      const panel = host.querySelector('.filter-panel')
      togglePanel(e.target.closest('button'), panel)
    }
    const option = e.target.closest('.filter-panel [role="menuitem"]')
    if (option)
      choose({ filter: option.textContent.trim(), checked: new Set(), advancedFilter: isSearching(state) && option.textContent.trim() !== '全部' })
    if (action === 'multi') update({ multi: !state.multi, expandedThread:null, checked: new Set() })
  }
  function dismiss(e) {
    if (
      e.type === 'keydown'
        ? e.key !== 'Escape'
        : e.target.closest('.filter-panel,[data-action="filter"]')
    )
      return
    const panel = host.querySelector('.filter-panel')
    if (panel) {
      panel.hidden = true
      host.querySelector('[data-action="filter"]').setAttribute('aria-expanded', 'false')
    }
  }
  doc.addEventListener('pointerdown', dismiss, true)
  doc.addEventListener('keydown', dismiss)
  host.onclick = click
  host.onkeydown = (e) => {
    if (e.target.matches('[data-message-id], [data-person]') && ['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      click(e)
    }
  }
  return () => {
    clearTimeout(replyTimer)
    doc.removeEventListener('coremail:auto-reply', syncReplyNotice)
    doc.removeEventListener('pointermove', revealModes, true)
    root.removeEventListener('pointerleave', hideModes)
    window.removeEventListener('blur', hideModes)
    hideModes()
    clearInterval(refreshTimer)
    doc.removeEventListener('pointerdown', dismiss, true)
    doc.removeEventListener('keydown', dismiss)
    off()
    stop()
    search.dispose()
  }
}

Object.defineProperty(__exports,"mount",{enumerable:true,get:()=>mount});
},
90:(__exports,__require)=>{
const render=__require(4)["renderHtmlComponent"];
const icon=__require(7)["icon"];
const renderCard=__require(83)["renderCard"];
const choose=__require(66)["choose"];
const state=__require(66)["state"];
const update=__require(66)["update"];





function listLeads(groups) {
  return groups.map(({lead, summary}) =>
    state.expandedThread === lead.id && !state.multi ? lead : summary)
}

function renderCardDetails(host, groups) {
  const messages = new Map(groups.flatMap(group => group.all.map(m => [m.id,m])))
  for (const card of host.querySelectorAll('[data-message-id]')) {
    const mail = messages.get(card.dataset.messageId)
    if (mail?.sender === '我') {
      card.querySelector('.tui-block-mail-card__sender').textContent = '赵博海'
    }
    const flag = card.querySelector('.is-important')
    if (flag) {
      flag.title = '旗标'
      flag.setAttribute('aria-label','旗标')
    }
    if (!mail?.highPriority) continue
    const top = card.querySelector('.tui-block-mail-card__top')
    let icons = top.querySelector('.tui-block-mail-card__status-icons')
    if (!icons) {
      icons = document.createElement('span')
      icons.className = 'tui-block-mail-card__status-icons'
      top.insertBefore(icons,top.querySelector('.thread-count'))
    }
    const priority = document.createElement('span')
    priority.className = 'tui-block-mail-card__status-icon'
    priority.title = '重要'
    priority.setAttribute('aria-label','重要')
    priority.innerHTML = icon('status/error','',{size:16})
    icons.insertBefore(priority,flag)
  }
}

function decorateGroups(host, groups) {
  const byId = new Map(groups.map(group => [group.lead.id,group]))
  for (const card of host.querySelectorAll('[data-message-id]')) {
    const group = byId.get(card.dataset.messageId)
    if (!group || group.all.length < 2) continue
    const {lead, matches, all} = group
    const open = !state.multi && state.expandedThread === lead.id
    if (state.multi) {
      const input = card.querySelector('input')
      const count = matches.filter(m => state.checked.has(m.id)).length
      input.checked = count === matches.length
      input.indeterminate = count > 0 && !input.checked
      continue
    }
    const count = document.createElement('button')
    count.className = 'thread-count'
    count.dataset.expand = lead.id
    count.setAttribute('aria-label', (open ? '收起' : '展开') + '会话中的 ' + all.length + ' 封邮件')
    count.setAttribute('aria-expanded', String(open))
    count.innerHTML = render('badge',{label:String(all.length),tone:'info'})
    count.firstElementChild.insertAdjacentHTML('beforeend',
      icon(open ? 'navigation/chevron-up' : 'navigation/chevron-down','',{size:16}))
    count.insertAdjacentHTML("beforeend", `<span class="thread-detail-link" data-typography-role="body-s">${icon(open ? "navigation/chevron-up" : "navigation/chevron-down","",{size:16})}${open ? "收起会话组" : "展开会话组"}(${all.length})</span>`)
    count.dataset.countLabel = count.getAttribute("aria-label")
    card.append(count)
    const tag = '<span class="thread-own" data-typography-role="body-s">发件箱</span>'
    if (lead.sender === '我') card.querySelector('.tui-block-mail-card__top').insertAdjacentHTML('beforeend',tag)
    if (!open) {
      if (all.some(m => m.id === state.id)) {
        card.dataset.state = 'selected'
        card.setAttribute('aria-selected','true')
        card.classList.add('is-selected')
      }
      continue
    }
    const stack = document.createElement('div')
    stack.className = 'mail-thread-stack'
    card.replaceWith(stack)
    stack.append(card)
    for (const child of all) {
      if (child.id === lead.id) continue
      stack.insertAdjacentHTML('beforeend',renderCard({
        ...child, type:'mail', selected:child.id === state.id
      }))
      if (child.sender === '我') {
        stack.lastElementChild.querySelector('.tui-block-mail-card__top').insertAdjacentHTML('beforeend',tag)
      }
    }
  }
  renderCardDetails(host, groups)
}

function selectFromList(host, element, id, groups) {
  const group = groups.find(g => g.all.some(m => m.id === id))
  if (!group) return
  const {lead, all, matches} = group
  if (state.multi) {
    const checked = new Set(state.checked)
    const remove = matches.every(mail => checked.has(mail.id))
    for (const mail of matches) {
      if (remove) checked.delete(mail.id)
      else checked.add(mail.id)
    }
    choose({ checked })
    return
  }
  const badge = element.closest('[data-expand]')
  const opened = state.expandedThread === lead.id
  const scroll = host.querySelector('.mail-scroll')
  const position = element.closest('[data-message-id]').getBoundingClientRect().top
  if (badge && opened) {
    choose({expandedThread:null})
  } else {
    const mail = all.find(m => m.id === id)
    if (mail.folder === '草稿箱') {
      choose({id, editor:mail.draft, expandedThread:null})
      return
    }
    // Opening an unread result may remove its row, but keep the reader on this message.
    mail.unread = false
    update({id, expandedThread:(badge || opened) && all.length > 1 ? lead.id : null})
  }
  const nextScroll = host.querySelector('.mail-scroll')
  const next = [...nextScroll.querySelectorAll('[data-message-id]')].find(el => el.dataset.messageId === id)
  if (next && scroll !== nextScroll) {
    nextScroll.scrollTop += next.getBoundingClientRect().top - position
    if (badge) next.querySelector('[data-expand]')?.focus({preventScroll:true})
  }
}

Object.defineProperty(__exports,"listLeads",{enumerable:true,get:()=>listLeads});
Object.defineProperty(__exports,"decorateGroups",{enumerable:true,get:()=>decorateGroups});
Object.defineProperty(__exports,"selectFromList",{enumerable:true,get:()=>selectFromList});
},
91:(__exports,__require)=>{

// Standalone panels share the same open-menu state as the built-in triggers.
function togglePanel(trigger,panel){
 const open=panel.hidden
 for(const other of trigger.ownerDocument.querySelectorAll('[role="menu"]:not([hidden])')){
  if(!other.getClientRects().length)continue
  other.hidden=true
  const owner=other.closest('[data-quick], [data-slot="actions"], .quick, .mail-line')
  owner?.querySelector('[aria-expanded="true"]')?.setAttribute('aria-expanded','false')
  const wrapper=other.closest('.recipient-menu,.filter-panel')
  if(wrapper)wrapper.hidden=true
 }
 panel.hidden=!open
 panel.firstElementChild.hidden=false
 trigger.setAttribute('aria-expanded',String(open))
 if(open){
  const anchor=trigger.getBoundingClientRect()
  const parent=panel.offsetParent.getBoundingClientRect()
  const pane=panel.closest('.mail-scroll,[data-composition-id="mail-reader"]')
  const right=Math.min(window.innerWidth-8,pane.getBoundingClientRect().right)
  const end=anchor.left+panel.offsetWidth>right
  panel.dataset.align=end?'end':'start'
  panel.style.right='auto'
  panel.style.left=((end?anchor.right-panel.offsetWidth:anchor.left)-parent.left)+'px'
 }
}

function fitMenu(panel,host){
 requestAnimationFrame(()=>{
  if(!panel?.isConnected||panel.hidden)return
  panel.placement?.cancel()
  const box=panel.getBoundingClientRect(),bounds=host.getBoundingClientRect()
  const offset=Math.max(bounds.left-box.left,Math.min(0,bounds.right-box.right))
  if(offset)panel.placement=panel.animate({translate:[offset+'px',offset+'px']},{fill:'forwards'})
 })
}

Object.defineProperty(__exports,"togglePanel",{enumerable:true,get:()=>togglePanel});
Object.defineProperty(__exports,"fitMenu",{enumerable:true,get:()=>fitMenu});
},
92:(__exports,__require)=>{
const searchExamples=__require(69)["searchExamples"];
const visibleMessages=__require(69)["visibleMessages"];
const parseSearch=__require(69)["parseSearch"];
const suggestSearch=__require(69)["suggestSearch"];
const searchConfig=__require(69)["searchConfig"];
const groupSearch=__require(69)["groupSearch"];
const summarizeSearch=__require(69)["summarizeSearch"];
const filters=__require(66)["filters"];
const state=__require(66)["state"];
const choose=__require(66)["choose"];
const reset=__require(66)["reset"];
const update=__require(66)["update"];
const SmartSearchPanel=__require(93)["SmartSearchPanel"];
const SmartSearchSummaryCard=__require(94)["SmartSearchSummaryCard"];
const renderAnalysis=__require(94)["renderAnalysis"];
const SearchResultCard=__require(96)["SearchResultCard"];






const criteriaLabels = {
  scope: '范围', sender: '发件人', recipient: '收件人', subject: '主题', content: '正文',
  fileName: '附件名', period: '时间', filter: '状态', onlyUnread: '仅未读',
  withFiles: '有附件', pending: '需要我处理'
}

function bindSearch(host, render, tool) {
  const accountRows = () => state.rows.filter(m => m.account === state.account)
  const parse = query => parseSearch(query, accountRows())
  const scroll = () => host.querySelector('.mail-scroll')
  const criteria = values => Object.fromEntries(Object.keys(reset)
    .filter(key => !['searchSession', 'multi', 'checked'].includes(key))
    .map(key => [key, values[key] ?? reset[key]]))
  let timer, focusTimer, analysis, signature

  function submit(values) {
    const original = criteria(values)
    if (!original.query && Object.keys(original).every(key => original[key] === reset[key])) {
      choose({ ...reset, checked: new Set() })
      return
    }
    const before = state.searchSession?.before || {
      ...criteria(state), id: state.id, checked: new Set(state.checked), multi: state.multi,
      reverse: state.reverse, top: scroll()?.scrollTop || 0
    }
    const conditions = parse(original.query).map(label => ({key: 'q-' + label, label, term: label}))
    for (const [key, label] of Object.entries(criteriaLabels)) {
      if (original[key] !== reset[key]) conditions.push({
        key, label: typeof original[key] === 'boolean' ? label : label + '：' + original[key]
      })
    }
    const searchSession = { before, original, conditions, removed: new Set(), expanded: new Set() }
    signature = null
    choose({ ...original, searchSession, id: null, multi: false, checked: new Set() })
    scroll()?.scrollTo(0, 0)
  }
  const panel = SmartSearchPanel({
    bar: host.ownerDocument.querySelector('[data-component="search"][role="search"]'),
    render, tool, state, filters, reset, ...searchConfig, parse, submit, visibleMessages,
    history() {
      if (!state.histories.has(state.account)) state.histories.set(state.account, [])
      return state.histories.get(state.account)
    },
    suggest: query => suggestSearch(query, accountRows(), searchExamples)
  })

  function analyze(groups, key) {
    clearTimeout(timer)
    signature = key
    const session = state.searchSession
    const data = analysis = { ...searchConfig, step: 0 }
    if (!groups.length) return
    async function advance() {
      if (analysis !== data || state.searchSession !== session) return
      if (data.step + 1 < data.steps.length) {
        data.step++
        timer = setTimeout(advance, 500)
      } else {
        try {
          data.summary = await summarizeSearch(groups)
        } catch {
          data.failed = true
        }
      }
      if (analysis === data && state.searchSession === session) {
        // Leave the list, any open menus and the reader mounted during analysis.
        const section = host.querySelector('.smart-summary')
        if (!section) return
        const previous = section.getBoundingClientRect()
        const list = scroll()
        const top = list.scrollTop
        section.outerHTML = renderAnalysis(data)
        if (previous.bottom <= list.getBoundingClientRect().top) {
          list.scrollTop = top + host.querySelector('.smart-summary').getBoundingClientRect().height - previous.height
        }
      }
    }
    timer = setTimeout(advance, 500)
  }

  function results(rows, toolbar, closed) {
    const session = state.searchSession
    const groups = groupSearch(rows, [])
    const key = JSON.stringify([state.account, state.field, state.filter, session.effectiveQuery, rows.map(m => m.id)])
    if (signature !== key) analyze(groups, key)
    const conditions = session.conditions.filter(item => !session.removed.has(item.key))
    const terms = conditions.map(item => item.term || state[item.key]).filter(value => typeof value === 'string')
    if (terms.includes('跟进和确认')) terms.push('跟进', '确认')
    return SmartSearchSummaryCard({
      fields: searchConfig.fields, field: state.field, conditions, toolbar,
      adjusted: !!session.removed.size, showAll: session.showAll, analysisData: rows.length ? analysis : null
    }) + SearchResultCard({ groups, terms, selected: state.id, checked: state.checked, multi: state.multi,
      expanded: session.expanded, closed, source: session.source })
  }

  function click(event, closed) {
    const session = state.searchSession
    if (!session) return
    const button = event.target.closest('button')
    if (!button) return
    const data = button.dataset
    const { before, original, removed, expanded } = session
    const change = patch => {
      choose({ ...patch, checked: new Set(), id: null })
      scroll()?.scrollTo(0, 0)
    }
    if ('searchBack' in data) {
      const { top, ...previous } = before
      choose({ ...previous, searchSession: null })
      scroll()?.scrollTo(0, top)
    } else if (data.fieldTab) {
      change({field: data.fieldTab})
      host.querySelector('[aria-selected="true"][data-field-tab]')?.scrollIntoView({inline:'nearest', block:'nearest'})
    } else if ('more' in data) {
      session.showAll = true
      update({})
    } else if ('resetTerms' in data || 'clearFilters' in data || button.closest('[data-condition]')) {
      if ('clearFilters' in data) {
        removed.clear()
        session.conditions.forEach(item => removed.add(item.key))
      } else if ('resetTerms' in data) removed.clear()
      else removed.add(button.closest('[data-condition]').dataset.condition)
      const patch = { ...original, field: 'clearFilters' in data ? '全部' : state.field }
      if (button.closest('[data-condition]')) patch.filter = state.filter
      let query = original.query
      for (const { key, term } of session.conditions) {
        if (!removed.has(key)) continue
        if (term) query = query.replaceAll(term, ' ')
        else patch[key] = reset[key]
      }
      session.effectiveQuery = 'clearFilters' in data ? '' : query.trim()
      patch.advancedFilter = patch.filter !== '全部'
      change(patch)
    } else if (data.source) {
      const target = [...host.querySelectorAll('[data-message-id]')].find(el => el.dataset.messageId === data.source)
      closed.delete(target?.closest('[data-slot="content"]')?.id)
      session.source = data.source
      update({})
      host.querySelector('[data-source-focus="true"]')?.scrollIntoView({block: 'center'})
      clearTimeout(focusTimer)
      focusTimer = setTimeout(() => {
        session.source = null
        if (session === state.searchSession) {
          host.querySelector('[data-source-focus="true"]')?.setAttribute('data-source-focus', 'false')
        }
      }, 1600)
    } else if (data.vote) {
      analysis.feedback = analysis.feedback === data.vote ? null : data.vote
      analysis.reason = null
      update({})
    } else if ('reason' in data) {
      analysis.reason = Number(data.reason)
      update({})
    } else if ('retry' in data) {
      signature = null
      update({})
    }
  }
  return {
    click, results, sync: panel.sync,
    dispose() {
      analysis = null
      clearTimeout(timer)
      clearTimeout(focusTimer)
      panel.dispose()
    }
  }
}

Object.defineProperty(__exports,"bindSearch",{enumerable:true,get:()=>bindSearch});
},
93:(__exports,__require)=>{
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const escape=__require(66)["escape"];



const labels = {
  sender: '发件人', recipient: '收件人', subject: '主题', content: '正文', fileName: '附件名'
}
const quick = { onlyUnread: '仅未读', withFiles: '有附件', pending: '需要我处理' }
const periods = ['不限时间', '今天', '本周', '上周']

function SmartSearchPanel({
  bar, render, tool, state, reset, filters, fields, scan,
  history, suggest, parse, visibleMessages, submit
}) {
  const doc = bar.ownerDocument
  const input = bar.querySelector('input')
  const advanced = bar.querySelector('[data-slot="advanced-search"]')
  // Scope options come from the Search component configured in page-input.json.
  const scopeMenu = bar.querySelector('[role="menu"]')
  const scopeValue = bar.querySelector('[data-slot="value"]')
  const titleSegment = bar.closest('.tui-pattern-runtime__title-segment')
  if (titleSegment) titleSegment.style.overflow = 'visible'
  const panel = doc.createElement('section')
  panel.id = 'mail-search-panel'
  panel.className = 'mail-search-panel'
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-label', '邮件搜索')
  panel.setAttribute('popover', 'manual')
  const body = doc.createElement('div')
  body.className = 'smart-body'
  panel.append(body)
  bar.after(panel)
  const slot = doc.createElement('div')
  slot.className = 'smart-placeholder'
  for (const trigger of [input, advanced]) trigger.setAttribute('aria-controls', panel.id)
  let active = -1
  let composing = false
  let draft
  let expanded = false
  const opened = () => panel.matches(':popover-open')
  function syncScope(value) {
    scopeValue.textContent = String(value || '').slice(0, 2)
    scopeValue.title = value
    for (const option of scopeMenu.querySelectorAll('[data-scope-option]'))
      option.setAttribute('aria-selected', String(option.dataset.scopeOption === value))
  }
  syncScope(state.scope)

  function setInput(value) {
    input.value = value
    bar.querySelector('[data-slot="clear"]').hidden = !value
  }

  function close() {
    if (slot.isConnected) slot.replaceWith(bar)
    panel.hidePopover()
    input.setAttribute('aria-expanded', 'false')
    advanced.setAttribute('aria-expanded', 'false')
    setInput(state.query)
    syncScope(state.scope)
    draft = null
    expanded = false
  }

  function apply(values, save = true) {
    const query = values.query.trim()
    const recent = history()
    if (save && query) recent.splice(0, recent.length, ...[query, ...recent.filter(item => item !== query)].slice(0, 6))
    submit({ ...values, query })
    syncScope(state.scope)
    close()
    input.blur()
  }

  function suggestions() {
    const query = input.value.trim()
    const items = query ? suggest(query) : history().map(text => ({ text, fragments: [] }))
    const heading = query ? '搜索建议' : '搜索历史'
    const action = query ? '按 Enter 搜索' : '<button data-clear-history>清空全部</button>'
    const rows = items.map(({text, fragments}, index) => {
      const label = highlight(text, fragments)
      const trail = query ? '<small data-typography-role="body-s">' + (index ? '补全' : '完整查询') + '</small>' : ''
      const icon = query ? '<i></i>' : '<svg viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2"/></svg>'
      return `<div class="smart-option" data-active="${index === active}">
        <button data-query="${escape(text)}" data-typography-role="body-l">${icon}<span>${label}</span>${trail}</button>
        ${query ? '' : '<button data-delete-history="' + index + '" aria-label="删除记录">×</button>'}
      </div>`
    })
    const status = scan.current < scan.total ? `邮件扫描中（${scan.current}/${scan.total}），当前可能会无法搜到部分图片、附件` : ''
    body.innerHTML = `<div class="smart-caption">${heading}<span>${action}</span></div>
      <div class="smart-options">${rows.join('') || '<p>暂无搜索历史，可输入关键词或一句话搜索邮件。</p>'}</div>
      <div class="smart-footer"><span>${status}</span><span>Power by ArkData</span></div>`
  }

  function highlight(text, fragments) {
    const hit = fragments.find(part => text.includes(part))
    if (!hit) return escape(text)
    return text.split(hit).map(part => highlight(part, fragments.filter(x => x !== hit)))
      .join('<b>' + escape(hit) + '</b>')
  }

  function picker(key, label, items) {
    return '<div data-field="' + key + '">' +
      renderHtmlComponent('select', { label, items, value: draft[key] }) + '</div>'
  }

  function criteria() {
    const controls = Object.entries(labels).map(([key, label]) =>
      '<div data-field="' + key + '">' +
      render('input', { label, placeholder: '输入' + label, value: draft[key] }) + '</div>')
    return '<div class="mail-search-fields">' + controls.join('') +
      picker('period', '时间', periods) + picker('filter', '邮件状态', filters) + '</div>'
  }

  function preview() {
    const rows = visibleMessages({ ...state, ...draft })
    const parsed = draft.field === '全部' ? parse(draft.query) : null
    const values = { ...labels, period: '时间', filter: '状态', scope: '范围' }
    const chips = Object.entries(values).filter(([key]) => draft[key] !== reset[key])
      .map(([key, label]) => '<button type="button" data-remove="' + key + '">' +
        label + '：' + escape(draft[key]) + ' ×</button>')
    for (const term of new Set(parsed)) {
      chips.push('<button type="button" data-term="' + escape(term) + '">' + escape(term) + ' ×</button>')
    }
    if (draft.originalQuery && draft.originalQuery !== draft.query)
      chips.push('<button type="button" data-restore>恢复原始理解</button>')
    panel.querySelector('.mail-conditions').innerHTML = chips.join('')
    const pending = rows.filter((m) => m.status).length
    panel.querySelector('output').textContent = rows.length + ' 封邮件' +
      (pending ? ' · ' + pending + ' 封待处理' : '')
  }

  function draw() {
    body.classList.toggle('smart-advanced', expanded)
    advanced.setAttribute('aria-expanded', String(expanded))
    if (!expanded) return suggestions()
    const tabs = fields.map((field) =>
      '<button type="button" data-search-field="' + field + '" aria-pressed="' +
      (draft.field === field) + '">' + field + '</button>')
    const checks = Object.entries(quick).map(([key, label]) =>
      '<span data-check="' + key + '">' +
      renderHtmlComponent('checkbox', { label, checked: draft[key] }) + '</span>')
    body.innerHTML =
      '<div class="mail-search-line"><strong data-typography-role="title-s">' +
      '高级搜索</strong>' + tool('dismiss', '关闭', 'action/close') + '</div>' +
      '<div class="mail-search-tabs">' + tabs.join('') + '</div>' +
      '<div class="mail-search-checks">' + checks.join('') + '</div>' +
      '<div class="mail-conditions"></div>' +
      criteria() +
      '<div class="mail-search-line"><output data-typography-role="body-s"></output>' +
      tool('reset', '重置', 'action/refresh') + tool('apply', '搜索', 'field/search') + '</div>'
    preview()
  }

  function position() {
    const bounds = (slot.isConnected ? slot : bar).getBoundingClientRect()
    panel.style.left = Math.max(0, bounds.left - 8) + 'px'
    panel.style.maxWidth = 'calc(100vw - ' + Math.max(0, bounds.left) + 'px)'
  }

  function open(more) {
    if (!opened()) {
      draft = Object.fromEntries(Object.keys(reset).map((key) => [key, state[key]]))
      draft.searchSession = null
      draft.query = input.value
      position()
      const start = input.selectionStart
      const end = input.selectionEnd
      bar.before(slot)
      panel.prepend(bar)
      panel.showPopover()
      input.focus({ preventScroll: true })
      input.setSelectionRange(start, end)
    }
    active = input.value.trim() ? 0 : -1
    expanded = more
    draw()
    input.setAttribute('aria-expanded', 'true')
  }

  function change(e) {
    if (e.target === input) {
      if (composing || e.isComposing || (!opened() && !input.value && !input.matches(':focus'))) return
      if (!opened()) return open(false)
      draft.query = input.value
      delete draft.originalQuery
      active = draft.query.trim() ? 0 : -1
      if (!expanded) return suggestions()
    } else if (body.contains(e.target)) {
      const check = e.target.closest('[data-check]')
      const field = e.target.closest('[data-field]')
      if (check) draft[check.dataset.check] = e.target.checked
      if (field) draft[field.dataset.field] = e.target.value.trim()
    } else return
    preview()
  }

  function click(e) {
    const el = e.target
    const cmd = el.closest('[data-tool]')?.dataset.tool
    const option = el.closest('[data-scope-option]')
    if (option) {
      const scope = option.dataset.scopeOption
      state.scope = scope
      syncScope(scope)
      scopeMenu.classList.remove('is-open')
      bar.querySelector('.tui-advanced-menu__trigger')?.setAttribute('aria-expanded', 'false')
      if (draft) {
        draft.scope = scope
        if (expanded) preview()
        input.focus()
      } else if (state.searchSession && e.isTrusted) {
        apply({ ...state, scope }, false)
      }
      return
    }
    if (el.closest('[data-slot="scope-selector"]')) return
    if (advanced.contains(el)) return open(!expanded)
    if (bar.contains(el)) {
      if (!opened()) open(false)
      input.focus()
      return
    }
    if (body.contains(el) && el.closest('[data-clear-history], [data-delete-history]')) {
      const index = el.closest('button').dataset.deleteHistory
      history().splice(Number(index || 0), index == null ? history().length : 1)
      return suggestions()
    }
    if (!panel.contains(el)) return
    if (cmd === 'reset') return apply(reset, false)
    if (cmd === 'dismiss') return close()
    if (cmd === 'apply') return apply(draft)
    const suggestion = el.closest('[data-query]')
    if (suggestion) return apply({ ...draft, field: '全部', query: suggestion.dataset.query })
    const field = el.closest('[data-search-field]')
    if (field) {
      draft.field = field.dataset.searchField
      draw()
    }
    const term = el.closest('[data-term]')?.dataset.term
    if (term || el.closest('[data-restore]')) {
      draft.originalQuery ||= draft.query
      draft.query = term ? draft.query.replaceAll(term, '') : draft.originalQuery
      setInput(draft.query)
      preview()
    }
    const remove = el.closest('[data-remove]')?.dataset.remove
    if (remove) {
      draft[remove] = reset[remove]
      if (remove === 'filter') draft.advancedFilter = false
      draw()
    }
    const selected = el.closest('[role="option"]')
    if (selected) {
      const key = selected.closest('[data-field]').dataset.field
      draft[key] = selected.textContent.trim()
      if (key === 'filter') draft.advancedFilter = draft.filter !== '全部'
      preview()
    }
  }

  function outside(e) {
    if (draft && !panel.contains(e.target) && !bar.contains(e.target)) close()
  }
  function key(e) {
    if (e.isComposing || composing || e.keyCode === 229) return
    if (e.target === input && !expanded && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault()
      if (!opened()) open(false)
      const rows = body.querySelectorAll('.smart-option')
      if (!rows.length) return
      active = active < 0 ? (e.key === 'ArrowDown' ? 0 : rows.length - 1)
        : (active + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length
      rows.forEach((row, i) => row.dataset.active = String(i === active))
      rows[active].scrollIntoView({block: 'nearest'})
      return
    }
    if (draft && e.key === 'Escape') {
      e.preventDefault()
      close()
      input.focus()
    } else if (e.key === 'Enter' && (e.target === input || panel.contains(e.target) && e.target.matches('input[type=text]'))) {
      e.preventDefault()
      const item = !expanded && opened() && body.querySelectorAll('[data-query]')[active]
      apply({ ...draft, query: item ? item.dataset.query : input.value })
    }
  }
  const controller = new AbortController()
  const { signal } = controller
  doc.defaultView.addEventListener('resize', () => {
    if (opened()) position()
  }, { signal })
  doc.addEventListener('pointerdown', outside, { capture: true, signal })
  doc.addEventListener('click', click, { signal })
  doc.addEventListener('keydown', key, { capture: true, signal })
  input.addEventListener('input', change, { signal })
  input.addEventListener('compositionstart', () => { composing = true }, { signal })
  input.addEventListener('compositionend', () => { composing = false; change({target: input}) }, { signal })
  body.addEventListener('input', change, { signal })
  return {
    sync() {
      if (draft) return
      syncScope(state.scope)
      if (input.value !== state.query) setInput(state.query)
    },
    dispose() {
      close()
      controller.abort()
      panel.remove()
    }
  }
}

Object.defineProperty(__exports,"SmartSearchPanel",{enumerable:true,get:()=>SmartSearchPanel});
},
94:(__exports,__require)=>{
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const smartSummaryAssetAttrs=__require(95)["customAssetAttrs"];
const hmIcon=__require(7)["icon"];
const escape=__require(66)["escape"];





function icon(path) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`
}

function renderAnalysis({ steps, step, summary, failed, feedback, reasons, reason }) {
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

function SmartSearchSummaryCard({ fields, field, conditions, showAll, adjusted, toolbar, analysisData }) {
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

Object.defineProperty(__exports,"renderAnalysis",{enumerable:true,get:()=>renderAnalysis});
Object.defineProperty(__exports,"SmartSearchSummaryCard",{enumerable:true,get:()=>SmartSearchSummaryCard});
},
95:(__exports,__require)=>{
const renderHtmlComponent=__require(4)["renderHtmlComponent"];


const customAssetMeta = Object.freeze({"id":"smart-search-summary","name":"智慧搜索摘要卡","category":"block-candidate","reason":"现有卡片不支持 AI 分步分析进度、引用溯源与点赞/点踩反馈"});

function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

function renderSmartSearchSummary({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}

Object.defineProperty(__exports,"customAssetMeta",{enumerable:true,get:()=>customAssetMeta});
Object.defineProperty(__exports,"customAssetAttrs",{enumerable:true,get:()=>customAssetAttrs});
Object.defineProperty(__exports,"renderSmartSearchSummary",{enumerable:true,get:()=>renderSmartSearchSummary});
},
96:(__exports,__require)=>{
const renderGroupedMailList=__require(97)["renderGroupedMailList"];
const escape=__require(66)["escape"];



function highlightText(value, terms) {
  const text = String(value || '')
  const lower = text.toLowerCase()
  let html = ''
  for (let i = 0; i < text.length;) {
    const hit = terms.find(term => term && lower.startsWith(term.toLowerCase(), i))
    if (hit) {
      html += '<mark>' + escape(text.slice(i, i + hit.length)) + '</mark>'
      i += hit.length
    } else html += escape(text[i++])
  }
  return html
}

function SearchResultCard({ groups, terms, selected, checked, multi, closed, source }) {
  if (!groups.length) return '<div class="smart-empty">没有匹配的邮件<button data-clear-filters>清除筛选</button></div>'
  const mappedGroups = groups.map(({ id, title, cards }) => ({
    id: 'smart-' + id,
    title: title + ' ' + cards.length,
    filled: true,
    expanded: !closed.has('smart-' + id),
    items: cards.map(({ mail }) => ({
      id: mail.id,
      sender: mail.sender,
      subject: mail.subject,
      preview: mail.preview || mail.body,
      time: mail.time || mail.stamp,
      unread: Boolean(mail.unread),
      important: Boolean(mail.important),
      forwarded: Boolean(mail.forwarded),
      starred: false,
      encrypted: Boolean(mail.encrypted),
      hasAttachment: Boolean(mail.hasAttachment)
    }))
  }))
  let markup = renderGroupedMailList({
    groups: mappedGroups,
    selectedId: selected,
    multiSelect: multi,
    checkedIds: checked
  })
  // Highlight matched search terms inside card text slots without touching attributes.
  const activeTerms = (terms || []).filter(Boolean)
  if (activeTerms.length) {
    markup = markup.replace(
      /(<[^>]+class="[^"]*tui-block-mail-card__(?:sender|subject|preview)[^"]*"[^>]*>)([^<]+)(<\/[^>]+>)/g,
      (_, open, content, close) => open + highlightText(content, activeTerms) + close
    )
  }
  if (source) {
    const escapedId = escape(source)
    markup = markup.replace(
      new RegExp(`(data-message-id="${escapedId}")`),
      '$1 data-source-focus="true"'
    )
  }
  return markup
}

Object.defineProperty(__exports,"SearchResultCard",{enumerable:true,get:()=>SearchResultCard});
},
97:(__exports,__require)=>{
const renderAccordionComponent=__require(5)["render"];
const escapeHtml=__require(9)["escapeHtml"];
const DEFAULT_MAIL_CARD_ITEMS=__require(83)["DEFAULT_MAIL_CARD_ITEMS"];
const renderCard=__require(83)["renderCard"];




const DEFAULT_GROUPED_MAIL_LIST = Object.freeze([
  Object.freeze({
    id: "today",
    title: "今天（2）",
    expanded: true,
    items: Object.freeze([
      DEFAULT_MAIL_CARD_ITEMS[0],
      DEFAULT_MAIL_CARD_ITEMS[1]
    ])
  }),
  Object.freeze({
    id: "earlier",
    title: "更早（1）",
    expanded: false,
    items: Object.freeze([
      DEFAULT_MAIL_CARD_ITEMS[2]
    ])
  })
]);

/**
 * 渲染正式复用的「分组列表」Block（grouped-mail-list）。
 * 内部严格组合标准组件 Accordion（分组展开/收起）+ 卡片 Block 的邮件卡片变体（renderCard type="mail"）。
 */
function renderGroupedMailList({
  groups = DEFAULT_GROUPED_MAIL_LIST,
  selectedId = "design-review",
  filled = false,
  multiSelect = false,
  checkedIds = [],
  className = ""
} = {}) {
  const checkedSet = checkedIds instanceof Set ? checkedIds : new Set(checkedIds);
  const resolvedGroups = Array.isArray(groups) && groups.length ? groups : DEFAULT_GROUPED_MAIL_LIST;
  const classes = ["tui-block-grouped-mail-list", className].filter(Boolean).join(" ");

  const markup = resolvedGroups.map((group, index) => {
    const contentId = group.contentId ?? `grouped-mail-${group.id ?? index + 1}`;
    const items = Array.isArray(group.items) ? group.items : [];
    const cardsMarkup = `<div class="tui-block-grouped-mail-list__items">${items.map((item) => renderCard({
      type: "mail",
      ...item,
      multiSelect,
      selected: !multiSelect && item.id === selectedId,
      checked: multiSelect && checkedSet.has(item.id)
    })).join("")}</div>`;
    return renderAccordionComponent({
      title: group.title ?? `分组 ${index + 1}`,
      expanded: group.expanded !== false,
      filled: (group.filled ?? filled) === true,
      contentId,
      content: cardsMarkup
    });
  }).join("");

  return `<div class="${escapeHtml(classes)}" data-block="grouped-mail-list">${markup}</div>`;
}

Object.defineProperty(__exports,"DEFAULT_GROUPED_MAIL_LIST",{enumerable:true,get:()=>DEFAULT_GROUPED_MAIL_LIST});
Object.defineProperty(__exports,"renderGroupedMailList",{enumerable:true,get:()=>renderGroupedMailList});
},
98:(__exports,__require)=>{
const bindFloatingScroll=__require(99)["bindFloatingScroll"];
const handlePeople=__require(100)["handlePeople"];
const layoutReader=__require(100)["layoutReader"];
const createThreadReader=__require(101)["createThreadReader"];
const quoteMarkup=__require(101)["quoteMarkup"];
const readDirectory=__require(78)["readDirectory"];
const addContact=__require(78)["addContact"];
const hmIcon=__require(7)["icon"];
const contactDetail=__require(76)["contactDetail"];
const togglePanel=__require(91)["togglePanel"];
const fitMenu=__require(91)["fitMenu"];
const fileAction=__require(102)["fileAction"];
const header=__require(102)["header"];
const saveFiles=__require(102)["saveFiles"];
const download=__require(102)["download"];
const isSearching=__require(69)["isSearching"];
const names=__require(69)["names"];
const watch=__require(66)["watch"];
const update=__require(66)["update"];
const current=__require(66)["current"];
const conversation=__require(66)["conversation"];
const choose=__require(66)["choose"];
const state=__require(66)["state"];
const act=__require(66)["act"];
const esc=__require(66)["escape"];
const drawEditor=__require(104)["drawEditor"];
const createSecondaryPageRuntime=__require(62)["createSecondaryPageRuntime"];












const editor = createSecondaryPageRuntime({ layout: 'new-page', mode: 'runtime' })
function messageBody(m) {
  if (!m.content) return '<div class="plain">' + esc(m.body) + '</div>'
  const { lead, metrics, heading, items } = m.content
  const cards = metrics
    ? '<div class="figures">' +
      metrics
        .map(
          ([label, value]) =>
            '<div class="metric"><span data-typography-role="body-m">' +
            esc(label) +
            '</span><strong data-typography-role="title-s">' +
            esc(value) +
            '</strong></div>'
        )
        .join('') +
      '</div>'
    : ''
  const points = items
    .map((line) => {
      const [label, detail] = line.split('｜')
      return (
        '<li>' + (detail ? '<strong>' + esc(label) + '</strong>　' + esc(detail) : esc(line)) + '</li>'
      )
    })
    .join('')
  return (
    '<section class="report"><p>' +
    esc(lead) +
    '</p>' +
    cards +
    '<h3 data-typography-role="subtitle-m">' +
    esc(heading) +
    '</h3><ul>' +
    points +
    '</ul></section>'
  )
}
function mount(host, { renderComponent }) {
  const tool = (id, label, icon) =>
    '<span data-op="' +
    id +
    '">' +
    renderComponent('button', { label, icon }, 'toolbar-action') +
    '</span>'
  const removeScroll = bindFloatingScroll(host.ownerDocument)
  const expandedFiles = new Set()
  const limitRecipients = () => layoutReader(host)
  const sizing = new ResizeObserver(limitRecipients)
  sizing.observe(host)
  const thread = createThreadReader(host,messageBody,expandedFiles)
  const stop = watch((s) => {
    const m = current()
    if (s.editor) {
      if (host.lastDraft !== s.editor) drawEditor(host, s.editor, readDirectory().rows, editor)
      host.lastDraft = s.editor
      return
    }
    host.lastDraft = null
    if (['设置', '日历'].includes(s.folder) && !isSearching(s)) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">' +
        s.folder +
        '</h2><p>' +
        (s.folder === '日历' ? '14:00　工作计划评审会 · WeMeeting' : '当前账号　zhaobohai@huawei.com') +
        '</p>'
      return
    }
    if (s.folder === '联系人') {
      host.innerHTML = contactDetail()
      return
    }
    if (s.multi) {
      host.innerHTML =
        '<h2 data-typography-role="title-s">已选择 ' +
        s.checked.size +
        ' 封邮件</h2>' +
        (s.checked.size
          ? tool('read', '已读', 'action/mark-unread') + tool('delete', '删除', 'action/delete')
          : '') +
        [...s.checked]
          .map((id) => '<p>' + esc(s.rows.find((x) => x.id === id)?.subject) + '</p>')
          .join('')
      return
    }
    if (!m) {
      host.innerHTML = '<p data-typography-role="body-l">没有可阅读的邮件</p>'
      return
    }
    const all = conversation(m)
    if (all.length === 1) thread.clear()
    host.innerHTML = all.length > 1 ? thread.draw(m,all) : `<article class="letter">

${header(m, renderComponent, expandedFiles.has(m.id))}
${m.rank && s.query ? '<p class="reason" data-typography-role="body-m">智慧搜索 · 离线匹配　' + esc(m.reasons?.join(' · ') || '李东 · 上周') + '</p>' : ''}
<div class="body-copy" data-typography-role="body-l">${messageBody(m)}</div>
${quoteMarkup(m)}
${['已删除', '存档'].includes(m.folder) ? tool('restore', '移回收件箱', 'navigation/inbox') : ''}</article>`
    limitRecipients()
    if (host.dataset.reading !== m.id) {
      host.dataset.reading = m.id
      host.closest('[data-pattern-region]')?.scrollTo(0, 0)
    }
  })
  host.onclick = (e) => {
    if (e.target.closest('#compose-layer')) return
    const post = e.target.closest('[data-post]')
    const scope = post || host
    const m = post ? state.rows.find(item => item.id === post.dataset.post) : current()
    if (e.target.closest('.people-tools button')) {
      handlePeople(e.target,scope)
      return
    }
    if (m && thread.click(e,m,post)) return
    const addBtn = e.target.closest('[data-add-contact]')
    if (addBtn) {
      e.stopPropagation()
      if (!addBtn.disabled) {
        addContact({
          name: addBtn.dataset.personName || '联系人',
          email: addBtn.dataset.personEmail || '',
          department: addBtn.dataset.personDept || '陕西代表处',
          title: '同事',
          phone: '138-0000-0000',
          tel: '029-8888-0000',
          address: '西安办公区',
          group: '所有联系人',
          notes: '从邮件收件人添加'
        })
        addBtn.disabled = true
        addBtn.setAttribute('aria-label', '已在通讯录')
        addBtn.setAttribute('title', '已在通讯录')
        const iconSlot = addBtn.querySelector('[data-slot="icon"]')
        if (iconSlot) iconSlot.innerHTML = hmIcon('action/check', '', { size: 20 })
        const notice = scope.querySelector('.notice')
        if (notice) notice.textContent = '已添加「' + addBtn.dataset.personName + '」到通讯录'
      }
      return
    }
    const hoverAct = e.target.closest('[data-hover-action]')
    if (hoverAct) {
      e.stopPropagation()
      const kind = hoverAct.dataset.hoverAction
      const name = hoverAct.dataset.personName || ''
      const email = hoverAct.dataset.personEmail || ''
      const notice = scope.querySelector('.notice')
      if (kind === 'mail') {
        update({ editor: { mode: 'new', to: email, subject: '', body: '', source: '' } })
      } else if (kind === 'message') {
        if (notice) notice.textContent = '已发起消息沟通：' + name
      } else if (kind === 'call') {
        if (notice) notice.textContent = '正在呼叫：' + name
      }
      return
    }
    const id = e.target.closest('[data-op]')?.dataset.op
    const quick = e.target.closest('[data-quick]')?.dataset.quick
    const menu = scope.querySelector('.recipient-menu')
    const fileTrigger = e.target.closest('.file-grid [data-slot="menu-trigger"]')
    if (fileTrigger) fitMenu(fileTrigger.closest('article').querySelector('[role=menu]'), host)
    const entry = e.target.closest('.file-grid [role="menuitem"]')
    if (entry) {
      const index = [...scope.querySelectorAll('.file-grid article')].indexOf(entry.closest('article'))
      fileAction(m, index, entry.dataset.action, scope.querySelector('.notice'), state.rows)
      return
    }
    if (quick === 'more') {
      e.stopPropagation()
      togglePanel(e.target.closest('button'), menu)
      return
    }
    if (quick) {
      menu.hidden = true

      const button = e.target.closest('button')
      if (button?.hasAttribute('aria-haspopup')) {
        const panel = button.closest('[data-quick]').querySelector('[role=menu]')
        fitMenu(panel, host)
      }
      if (button && !button.hasAttribute('aria-haspopup')) act(quick, button.textContent.trim(), m)
      return
    }
    if (id === 'fold') {
      if (expandedFiles.has(m.id)) expandedFiles.delete(m.id)
      else expandedFiles.add(m.id)
      update({})
    }
    if (id === 'save-all') {
      scope.querySelector('.notice').textContent = saveFiles(m)
    }
    if (e.target.closest('.recipient-menu')) {
      const label = e.target.closest('[role=menuitem], [data-value], button')?.textContent.trim()
      const notice = scope.querySelector('.notice'),
        people = names(m.recipients).split('　')
      const single = {'标记已读':'read','标记未读':'mark-unread','标记旗标':'mark-important',
        '取消旗标':'mark-important','删除':'delete','恢复':'restore','存档':'archive','移回收件箱':'restore'}
      if (single[label]) return act(single[label], '', m)
      if (label === '复制收件人')
        navigator.clipboard.writeText(people.join('；')).then(
          () => (notice.textContent = '已复制收件人'),
          () => (notice.textContent = people.join('；'))
        )
      if (label === '新建群组') {
        state.group = people
        notice.textContent = '已在本次会话中创建群组（' + people.length + ' 人）'
      }
      if (label === '按群组呼叫') notice.textContent = '离线演示，无法发起群组呼叫'
      menu.hidden = true
    }
    if (id === 'read' || id === 'delete' || id === 'restore' || id === 'archive') act(id,'',m)
  }
  function command(e) {
    const m = current(),
      op = e.detail,
      notice = host.querySelector('.notice')
    if (!m || !notice) return
    if (op === 'export')
      download(
        m.subject + '.txt',
        m.subject + '\n' + m.author + '\n' + host.querySelector('.body-copy').innerText
      )
    if (op === 'print') host.ownerDocument.defaultView.print()
    if (op === 'zoom') host.querySelector('.body-copy').classList.toggle('magnified')
    if (op === 'find') {
      const q = window.prompt('查找邮件内容')
      if (q && !window.find(q, false, false, true)) notice.textContent = '未找到匹配内容'
    }
    const draft = {
      mode: op,
      to: names(m.recipients).split('　'),
      cc: m.cc?.length ? names(m.cc).split('　') : [],
      subject: m.subject,
      body: m.body
    }
    if (op === 'reedit') update({ editor: draft })
    if (op === 'translate') notice.textContent = '离线演示未连接翻译服务'
    if (op === 'recall') {
      if (m.folder !== '已发送') notice.textContent = '仅可撤回本次会话中已发送的邮件'
      else {
        m.folder = '草稿箱'
        m.draft = { ...draft, mailId: m.id }
        choose({ folder: '草稿箱' })
      }
    }
    if (op === 'move')
      notice.innerHTML =
        '移动到 ' +
        tool('archive', '存档', 'action/archive') +
        tool('restore', '收件箱', 'navigation/inbox')
  }
  host.ownerDocument.addEventListener('mail-command', command)
  function close(e) {
    for (const menu of host.querySelectorAll('.recipient-menu')) {
      if (e.key === 'Escape' || !menu.parentElement.contains(e.target)) menu.hidden = true
    }
  }
  host.ownerDocument.addEventListener('pointerdown', close, true)
  host.ownerDocument.addEventListener('keydown', close)
  return () => {
    removeScroll()
    sizing.disconnect()
    stop()
    host.ownerDocument.removeEventListener('mail-command', command)
    host.ownerDocument.removeEventListener('pointerdown', close, true)
    host.ownerDocument.removeEventListener('keydown', close)
  }
}

Object.defineProperty(__exports,"mount",{enumerable:true,get:()=>mount});
},
99:(__exports,__require)=>{

// One draggable thumb follows the innermost scrollable pane under the pointer.
function bindFloatingScroll(doc) {
  const thumb = doc.createElement('div')
  thumb.className = 'mail-floating-thumb'
  thumb.hidden = true
  doc.body.append(thumb)
  const controller = new AbortController()
  const options = {signal: controller.signal, capture:true}
  let pane, drag, x, y, ratio
  function paint() {
    if (!pane || !pane.isConnected || pane.scrollHeight <= pane.clientHeight) {
      thumb.hidden = true
      return
    }
    const rect = pane.getBoundingClientRect()
    const height = pane.clientHeight
    const size = Math.min(height, Math.max(28,height * height / pane.scrollHeight))
    ratio = (height - size) / (pane.scrollHeight - height)
    thumb.hidden = false
    thumb.style.height = size + 'px'
    thumb.style.top = (rect.top + pane.clientTop + pane.scrollTop * ratio) + 'px'
    thumb.style.right = (doc.documentElement.clientWidth - rect.right) + 'px'
  }
  const observer = new ResizeObserver(paint)
  function follow(element) {
    if (drag || element === thumb) return
    let next = element?.closest('.mail-overlay-scroll')
    while (next && next.scrollHeight <= next.clientHeight) {
      next = next.parentElement?.closest('.mail-overlay-scroll')
    }
    if (pane !== next) {
      observer.disconnect()
      pane = next
      if (pane) observer.observe(pane)
    }
    paint()
  }
  function refresh() {
    for (const el of doc.querySelectorAll('.tui-block-primary-nav__nav,.mail-scroll,.tui-pattern-runtime__scroll-body,.settings-col,.compose-body,.cm-scroll,#ar-text')) {
      if (!el.classList.contains('mail-overlay-scroll')) el.classList.add('mail-overlay-scroll')
    }
    if (x != null) follow(doc.elementFromPoint(x,y))
  }
  const changes = new MutationObserver(refresh)
  changes.observe(doc.body,{childList:true,subtree:true})
  refresh()
  doc.addEventListener('pointermove', e => {
    x = e.clientX
    y = e.clientY
    if (drag) {
      if (ratio) pane.scrollTop = drag.start + (y-drag.y)/ratio
    } else follow(e.target)
  },options)
  doc.addEventListener('pointerout', e => {
    if (!e.relatedTarget && !drag) { x = null; follow(null) }
  },options)
  doc.addEventListener('scroll',paint,options)
  window.addEventListener('resize',paint,options)
  window.addEventListener('blur',() => { x = null; follow(null) },options)
  thumb.onpointerdown = e => {
    if (!pane || e.button !== 0) return
    e.preventDefault()
    drag = {start:pane.scrollTop,y:e.clientY}
    thumb.setPointerCapture(e.pointerId)
  }
  thumb.onlostpointercapture = () => {
    drag = null
    follow(doc.elementFromPoint(x,y))
  }
  return () => {
    changes.disconnect()
    observer.disconnect()
    controller.abort()
    thumb.remove()
  }
}

Object.defineProperty(__exports,"bindFloatingScroll",{enumerable:true,get:()=>bindFloatingScroll});
},
100:(__exports,__require)=>{
const icon=__require(7)["icon"];
const esc=__require(66)["escape"];



const copyIcon = icon('action/copy','',{size:16})
function peopleTools(title) {
  return '<span class="people-tools"><button type="button" class="more-recipients" hidden></button>' +
    '<button type="button" class="copy-people" title="复制全部'+title+'" aria-label="复制全部'+title+'">'+copyIcon+'</button></span>'
}

function layoutReader(host) {
  for (const row of host.querySelectorAll('.people:has(.people-tools)')) {
    const members = [...row.querySelectorAll('.person-item')]
    const more = row.querySelector('.more-recipients')
    more.hidden = true
    members.forEach(el => el.hidden = false)
    const lines = row.closest('.summary-address') ? 1 : 2
    const top = row.getBoundingClientRect().top
    const tools = row.querySelector('.people-tools')
    const limit = top + (lines - 0.5) * Math.max(tools.offsetHeight,members[0].offsetHeight)
    let count = 0
    while (members.length && (tools.getBoundingClientRect().top > limit ||
      tools.getBoundingClientRect().right > row.getBoundingClientRect().right + 0.5)) {
      members.pop().hidden = true
      more.hidden = false
      more.textContent = '+其他' + (++count) + '人'
    }
  }
  // Keep contact actions reachable even when the reader pane is narrow.
  const bounds = host.getBoundingClientRect()
  for (const panel of host.querySelectorAll('.recipient-hover-card__panel')) {
    const anchor = panel.parentElement.getBoundingClientRect()
    if (!anchor.width) continue
    const maxLeft = Math.max(bounds.left, bounds.right - panel.offsetWidth)
    panel.style.left = Math.min(0, maxLeft - anchor.left) + 'px'
  }
  for (const grid of host.querySelectorAll('.file-grid')) {
    const fold = grid.closest('.files').querySelector('[data-op=fold]')
    const files = [...grid.children]
    files.forEach(file => file.hidden = false)
    const extra = files.filter(file => file.offsetTop > files[0].offsetTop)
    fold.hidden = !extra.length
    if (!grid.classList.contains('files-open')) extra.forEach(file => file.hidden = true)
  }
}

async function copyContacts(entries, notice) {
  const value = entries.map(p => p.address ? p.name+' <'+p.address+'>' : p.name).join('; ')
  try {
    await navigator.clipboard.writeText(value)
    notice.textContent = '已复制'
    setTimeout(() => { if (notice.textContent === '已复制') notice.textContent = '' },1600)
  } catch {
    const input = document.createElement('textarea')
    input.readOnly = true
    input.value = value
    input.setAttribute('aria-label','复制联系人')
    notice.replaceChildren('请按 Ctrl+C 或 ⌘C 复制',input)
    input.select()
    input.onblur = () => notice.replaceChildren()
  }
}

function handlePeople(target,scope) {
  const row = target.closest('.people')
  const entries = [...row.querySelectorAll('.person-item')].map(el => ({
    name:el.dataset.name,address:el.dataset.address, tone:el.dataset.presence
  }))
  if (target.closest('.copy-people')) return copyContacts(entries,scope.querySelector('.notice'))
  const dialog = document.createElement('dialog')
  dialog.className = 'reader-roster'
  const title = row.previousElementSibling.textContent.replace(/[：　]/g,'') + '（' + entries.length + ' 人）'
  dialog.setAttribute('aria-label',title)
  dialog.innerHTML = '<header><strong>'+esc(title)+'</strong><button data-all>复制全部</button>'+
    '<button aria-label="关闭" data-close>'+icon('action/close','',{size:20})+'</button></header>'+
    '<div class="notice" role="status"></div><section>'+entries.map((p,i) =>
      '<div><i data-presence="'+esc(p.tone)+'"></i><span>'+esc(p.name)+'<small>'+esc(p.address)+'</small></span>'+
      '<button data-index="'+i+'" aria-label="复制'+esc(p.name)+'">'+copyIcon+'</button></div>').join('')+'</section>'
  dialog.onclick = e => {
    const button = e.target.closest('button')
    if (!button) return
    if (button.hasAttribute('data-close')) return dialog.close()
    copyContacts(button.hasAttribute('data-all') ? entries : [entries[button.dataset.index]],dialog.querySelector('.notice'))
  }
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  dialog.showModal()
}

Object.defineProperty(__exports,"peopleTools",{enumerable:true,get:()=>peopleTools});
Object.defineProperty(__exports,"layoutReader",{enumerable:true,get:()=>layoutReader});
Object.defineProperty(__exports,"handlePeople",{enumerable:true,get:()=>handlePeople});
},
101:(__exports,__require)=>{
const LOCK_ICON_SVG=__require(65)["LOCK_ICON_SVG"];
const displayName=__require(78)["displayName"];
const FLAG_FILL_ICON_SVG=__require(65)["FLAG_FILL_ICON_SVG"];
const render=__require(4)["renderHtmlComponent"];
const icon=__require(7)["icon"];
const quotedMessages=__require(69)["quotedMessages"];
const names=__require(69)["names"];
const sentAt=__require(69)["sentAt"];
const state=__require(66)["state"];
const conversation=__require(66)["conversation"];
const esc=__require(66)["escape"];
const update=__require(66)["update"];
const act=__require(66)["act"];
const header=__require(102)["header"];
const togglePanel=__require(91)["togglePanel"];



const displayPeople = value => names(value).split('　').map(displayName).join('、')
function statusIcons(mail) {
  const icons = [
    [mail.encrypted,'加密邮件',null],
    [mail.hasAttachment || mail.files?.length,'包含附件','object/attachment'],
    [mail.forwarded,'已转发','action/forward'],
    [['重要','紧急'].includes(mail.priority) || mail.highPriority,'重要','status/error'],
    [mail.important || mail.starred,'旗标',null]
  ]
  const content = icons.filter(([on]) => on).map(([,label,key]) =>
    '<span role="img" title="'+label+'" aria-label="'+label+'">'+
    (key ? icon(key,'',{size:16}) : label==='加密邮件' ? LOCK_ICON_SVG : FLAG_FILL_ICON_SVG)+'</span>').join('')
  return content ? '<span class="post-states">'+content+'</span>' : ''
}







function small(op, label) {
  return '<span data-op="' + op + '">' + render('button',{
    mode:'text', variant:'ghost', size:'small', label
  }) + '</span>'
}

function original(mail) {
  const fields = [
    ['发件人', displayName(mail.author)], ['发送时间', sentAt(mail)],
    ['收件人', displayPeople(mail.recipients)], ['抄送', mail.cc?.length && displayPeople(mail.cc)],
    ['主题', mail.subject]
  ]
  return '<strong data-typography-role="subtitle-m">原始邮件</strong><dl class="original-meta">' +
    fields.filter(([,value]) => value).map(([label,value]) =>
      '<dt>' + label + '</dt><dd>' + esc(value) + '</dd>').join('') +
    '</dl><div class="plain">' + esc(mail.body) + '</div>'
}

function attribution(mail) {
  const [day, time] = sentAt(mail).split(' ')
  const date = day.replace('-', '年').replace('-', '月') + '日周' +
    '日一二三四五六'[new Date(day + 'T12:00').getDay()]
  return '<div class="quote-attribution" data-typography-role="body-m">' +
    esc(displayName(mail.author)) + '于' + date + ' ' + time + ' 写道：</div><div class="plain">' +
    esc(mail.body) + '</div>'
}

function quoteMarkup(mail, editing = false, toggled = false) {
  const history = quotedMessages(state, mail)
  if (!history.length) return ''
  const direct = state.threaded && !mail.isForward && mail.mode !== 'forward'
  const parts = direct && history.length > 1 ? [history[0],history.at(-1)] : history
  const content = parts.map((m,index) => index === parts.length - 1 ? original(m) : attribution(m)).join('')
  if (!state.threaded && !editing) return '<div class="quote-chain">' + content + '</div>'
  const visible = toggled !== Boolean(mail.isForward || mail.mode === 'forward' || (!editing && !mail.body))
  const label = direct ? '引用原文' : '引用全文'
  return '<section class="quote-area" data-quote-label="' + label + '">' +
    small('toggle-quote', (visible ? '收起' : '显示') + label) +
    '<div class="quote-chain"' + (visible ? '' : ' hidden') + '>' + content + '</div></section>'
}

function toggleQuote(target) {
  const area = target.closest('.quote-area')
  const body = area.querySelector('.quote-chain')
  body.hidden = !body.hidden
  const trigger = area.querySelector('[data-op]')
  trigger.outerHTML = small('toggle-quote',(body.hidden ? '显示' : '收起') + area.dataset.quoteLabel)
  area.querySelector('button').setAttribute('aria-expanded', String(!body.hidden))
}

function createThreadReader(host, body, folded) {
  let selected, opened, details
  const quotes = new Set()
  const reset = m => {
    quotes.clear()
    selected = m.id
    opened = new Set([selected])
    details = new Set()
  }
  const styles = ['列表', '灰底白卡', '原版灰卡']
  let styleIndex = 0
  const styleLabel = () => '切换样式 · ' + styles[styleIndex]

  function card(mail) {
    const open = opened.has(mail.id)
    const info = details.has(mail.id)
    const chevron = '<button type="button" class="thread-disclosure" data-op="toggle-card" aria-label="' +
      (open ? '收起' : '展开') + esc(displayName(mail.author)) + '的邮件" aria-expanded="' + open + '">' +
      icon(open ? 'navigation/chevron-down' : 'navigation/chevron-right','',{size:20}) + '</button>'
    const own = mail.author === '我' ? '<span class="thread-own" data-typography-role="body-s">发件箱</span>' : ''
    const closed = '<div class="sender-line">' + chevron + '<div class="byline">' +
      (mail.unread ? '<i class="thread-unread"></i>' : '') +
      '<strong data-typography-role="subtitle-l">' + esc(displayName(mail.author)) + '</strong>' + own +
      '</div><time data-typography-role="body-s">' + sentAt(mail) + '</time>' + statusIcons(mail) + '</div>' +
      '<div class="thread-excerpt" data-typography-role="body-m">' + esc(mail.preview || mail.body) + '</div>'
    const html = open ? header(mail, render, folded.has(mail.id), {chevron,own,info,states:statusIcons(mail)}) +
      '<div class="body-copy" data-typography-role="body-l">' + body(mail) + '</div>' + quoteMarkup(mail, false, quotes.has(mail.id)) : closed
    return '<article class="thread-post ' + (open ? 'is-open' : 'is-closed') +
      '" data-post="' + esc(mail.id) + '">' + html + '</article>'
  }
  function draw(mail, all) {
    if (selected !== mail.id) reset(mail)
    const history = all.slice(all.indexOf(mail))
    const actions = small('cycle-style', styleLabel())
    const title = (all.find(m => m.sender !== '我') || mail).subject.replace(/^(?:(?:回复|re)[:：]\s*)+/i,'')
    const reason = mail.rank && state.query && mail.reasons?.length ?
      '<p class="reason" data-typography-role="body-m">智慧搜索 · ' + esc(mail.reasons.join(' · ')) + '</p>' : ''
    return '<article class="letter" data-reader-view="' + styleIndex + '"><div class="subject"><strong data-typography-role="title-s">' +
      esc(title) + '</strong>' + actions + '</div>' + reason + history.map(card).join('') + '</article>'
  }
  function click(event, mail, post) {
    const target = event.target
    const op = target.closest('[data-op]')?.dataset.op
    if (op === 'cycle-style') {
      styleIndex = (styleIndex + 1) % styles.length
      target.closest('.letter').dataset.readerView = String(styleIndex)
      target.closest('[data-op]').querySelector('[data-slot="label"]').textContent = styleLabel()
      return true
    }
    if (op === 'toggle-quote') {
      if (post) {
        if (quotes.has(mail.id)) quotes.delete(mail.id)
        else quotes.add(mail.id)
      }
      toggleQuote(target)
      return true
    }
    if (op === 'thread-options') {
      event.stopPropagation()
      togglePanel(target.closest('button'),host.querySelector('.thread-menu'))
      return true
    }
    const command = target.closest('.thread-menu [role=menuitem]')
    if (command) {
      const commands = {'全部标为已读':'read','全部标为未读':'mark-unread',
        '整组存档':'archive','删除会话':'delete','恢复会话':'restore'}
      act(commands[command.textContent.trim()],'',mail,conversation(mail))
      return true
    }
    if (op === 'all-cards') {
      const all = conversation(mail)
      const list = all.slice(all.indexOf(mail))
      const full = list.every(m => opened.has(m.id))
      opened = new Set(full ? [mail.id] : list.map(m => m.id))
      if (!full) list.forEach(m => m.unread = false)
      update({})
      return true
    }
    if (!post) return false
    const top = post.getBoundingClientRect().top
    if (op === 'show-info') {
      if (details.has(mail.id)) details.delete(mail.id)
      else details.add(mail.id)
    } else if (op === 'toggle-card' || post.classList.contains('is-closed') ||
        (target.closest('.sender-line') && !target.closest('.quick,button'))) {
      if (opened.has(mail.id)) {
        opened.delete(mail.id)
        quotes.delete(mail.id)
      }
      else {
        opened.add(mail.id)
        mail.unread = false
      }
    } else return false
    update({})
    const next = [...host.querySelectorAll('[data-post]')].find(p => p.dataset.post === mail.id)
    const pane = host.closest('[data-pattern-region]')
    if (next && pane) pane.scrollTop += next.getBoundingClientRect().top - top
    return true
  }
  return {draw, click, clear:() => {selected = null}}
}

Object.defineProperty(__exports,"quoteMarkup",{enumerable:true,get:()=>quoteMarkup});
Object.defineProperty(__exports,"toggleQuote",{enumerable:true,get:()=>toggleQuote});
Object.defineProperty(__exports,"createThreadReader",{enumerable:true,get:()=>createThreadReader});
},
102:(__exports,__require)=>{
const recipientCardAssetAttrs=__require(103)["customAssetAttrs"];
const peopleTools=__require(100)["peopleTools"];
const sentAt=__require(69)["sentAt"];
const filesFor=__require(69)["filesFor"];
const names=__require(69)["names"];
const recipientPresence=__require(78)["recipientPresence"];
const displayName=__require(78)["displayName"];
const readDirectory=__require(78)["readDirectory"];
const icon=__require(7)["icon"];
const renderHtmlComponent=__require(4)["renderHtmlComponent"];
const esc=__require(66)["escape"];
const reportArchive=__require(69)["reportArchive"];








const actions=[
 ['reply',['回复','回复带附件','引用原文','不引用原文']],
 ['reply-all',['回复全部','回复全部带附件','引用原文','不引用原文']],
 ['forward',['转发','不带附件转发','作为附件转发','引用原文','不引用原文']]
].map(([id,menuItems])=>'<div data-quick="'+id+'">'+renderHtmlComponent('button',{mode:'split-dropdown',iconOnly:true,label:menuItems[0],iconName:'action/'+id,menuItems})+'</div>').join('')+
 '<div data-quick="more">'+renderHtmlComponent('button',{mode:'icon',variant:'ghost',label:'更多',icon:'action/more'})+'</div>'
const menu=m=>renderHtmlComponent('dropdown-menu',{panelOnly:true,items:[
 {label:m.unread?'标记已读':'标记未读',icon:'action/mark-unread'},
 {label:m.important?'取消旗标':'标记旗标',icon:'action/mark-important'},
 {label:m.folder==='存档'?'移回收件箱':'存档',icon:'action/archive'},
 {label:m.folder==='已删除'?'恢复':'删除',icon:'action/delete'},
 {label:'复制收件人',icon:'action/copy'},
 {label:'新建群组',icon:'navigation/contacts'},
 {label:'按群组呼叫',icon:'action/headset'}
]})
const small=(id,label)=>'<span data-op="'+id+'">'+renderHtmlComponent('button',{label,variant:'ghost',mode:'text',size:'small'})+'</span>'

function header(m,render,folded,thread=null){
 const files=filesFor(m),total=Number(files.reduce((n,f)=>n+f.size,0).toFixed(2))
 function people(value,title){
  if(!value?.length)return '—'
  const list=Array.isArray(value)?value:names(value).split('　').map(name=>({name}))
  const directory=(readDirectory().rows||[])
  return list.map((p,idx)=>{
   const tone=recipientPresence(p)
   const status={danger:'忙',success:'空闲',neutral:'离线'}[tone]
   const matched=directory.find(c=>c.name===p.name||(p.email && c.email===p.email))
   const empNo=p.employeeId||matched?.employeeId||String(518231+idx*107).padStart(8,'0')
   const contactAddress=p.email||matched?.email||(p.name.includes('@')?p.name:
     ['我','赵博海'].includes(p.name)?m.account:p.id?p.id+'@huawei.com':'')
   const email=contactAddress||(p.id?p.id+'@huawei.com':(p.name==='我'?'zhaobohai@huawei.com':'member'+(idx+1)+'@huawei.com'))
   const dept=p.department||matched?.department||'陕西代表处'
   const inDir=Boolean(matched)
   const personAttr=`data-person-name="${esc(p.name)}" data-person-emp="${esc(empNo)}" data-person-email="${esc(email)}" data-person-dept="${esc(dept)}"`
   const readonlyField = (label, value) => renderHtmlComponent('form-field', { readonly: true, label, value })
   const addLabel = inDir ? '已在通讯录' : '添加到通讯录'
   const addButton = renderHtmlComponent('button', {
     label: addLabel, mode: 'icon', variant: 'ghost', disabled: inDir,
     iconName: inDir ? 'action/check' : 'action/add', iconSize: 20,
     extraAttrs: ` data-add-contact ${personAttr} title="${addLabel}"`
   })
   const contactAction = (action, label, iconName) => renderHtmlComponent('button', {
     label, iconName, mode: 'icon-text', variant: 'secondary', iconSize: 20,
     className: 'recipient-hover-card__action',
     extraAttrs: ` data-hover-action="${action}" ${personAttr}`
   })
   const hoverPanel=`<div class="tui-advanced-hover-card__panel recipient-hover-card__panel" role="tooltip">
    <div class="recipient-hover-card__head">
     <div class="recipient-hover-card__identity">
      <strong data-typography-role="title-s">${esc(displayName(p.name))} ${esc(empNo)}</strong>
      <span data-typography-role="body-m">${esc(email)}</span>
     </div>
     ${addButton}
    </div>
    <div class="recipient-hover-card__actions">
     ${contactAction('mail', '发邮件', 'navigation/mail-unread')}
     ${contactAction('message', '消息', 'navigation/contacts')}
     ${contactAction('call', '呼叫', 'action/headset')}
    </div>
    <div class="recipient-hover-card__divider" role="separator"></div>
    <div class="recipient-hover-card__fields">
     ${readonlyField('工号',empNo)}
     ${readonlyField('部门',dept)}
    </div>
   </div>`
   return '<span class="person-item tui-advanced-hover-card" '+recipientCardAssetAttrs()+' data-name="'+esc(displayName(p.name))+'" data-address="'+esc(contactAddress)+'" data-presence="'+tone+'">'+render('status-tag',{label:displayName(p.name),tone})+hoverPanel+'<span class="person-sep" aria-hidden="true">；</span></span>'
  }).join('')+peopleTools(title)
 }
 const address=m.email||(/^[a-z0-9._-]+$/i.test(m.author)?m.author.toLowerCase()+'@huawei.com':'')
 const subject=thread?'':'<div class="subject"><strong data-typography-role="title-s">'+esc(m.subject)+'</strong></div>'
 const summary=thread&&!thread.info
 const info=thread?small('show-info',summary?'完整信息':'收起信息'):''
 return `${subject}
 <div class="sender-line">${thread?.chevron||''}<div class="byline"><strong data-typography-role="subtitle-l">${esc(displayName(m.author))}</strong>${thread?.own||''}
 ${[!thread&&m.encrypted&&'加密',!thread&&m.starred&&'旗标',m.status].filter(Boolean).map(label=>render('status-tag',{label})).join('')}</div>
 <time data-typography-role="body-s">${sentAt(m)}</time>${thread?.states||''}
 <div class="quick">${actions}<div class="recipient-menu" hidden>${menu(m)}</div></div></div>
 <div class="thread-address"><div class="address${summary?' summary-address':''}" data-typography-role="body-m"><span>发送给：</span><div class="people">${people(m.recipients||'我','收件人')}</div>
 ${summary?'':`<span>抄　送：</span><div class="people">${people(m.cc,'抄送人')}</div><span>大　小：</span><div>${total?total+' MB':Math.max(1,Math.ceil(new Blob([m.body||'']).size/1024))+' KB'}</div>`}</div>${info}</div>
 <div role="status" class="notice"></div>
 ${!summary&&files.length?`<section class="files"><div class="file-head" data-typography-role="subtitle-s"><span class="file-count">${icon('object/attachment','',{size:16})}${files.length} 个附件 · ${total} MB</span><span class="file-divider" aria-hidden="true"></span><div class="file-tools">
 ${small('fold',folded?'收起附件':'展开附件')}${small('save-all','保存全部')}</div></div>
 ${'<div class="file-grid'+(folded?' files-open':'')+'">'+files.map(f=>render('attachment',{name:f.name,type:f.name.split('.').pop().toUpperCase(),meta:f.size+' MB',content:'<div data-slot="content"><strong data-slot="title" data-typography-role="subtitle-s" title="'+esc(f.name)+'">'+esc(f.name)+'</strong><small data-slot="description" data-typography-role="body-s">'+esc(f.size)+' MB</small></div>'})).join('')+'</div>'}</section>`:''}`
}
function download(name,text){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(text instanceof Blob?text:new Blob([text],{type:'text/plain;charset=utf-8'}))
 a.download=name
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}


function saveFiles(m){
 if(m.kind==='report'){
  const data=Uint8Array.from(atob(reportArchive),c=>c.charCodeAt(0))
  download('周报附件.zip',new Blob([data],{type:'application/zip'}))
  return '已导出 5 个示例文件，实际大小与演示值不同'
 }
 download(m.subject+'-附件清单.txt',filesFor(m).map(f=>f.name+' · '+f.size+' MB').join('\n'))
 return '此邮件仅有附件信息，已导出清单'
}

// The bundled report uses a fixed local ZIP with deflated entries and known sizes.
async function reportFile(name){
 const bytes=Uint8Array.from(atob(reportArchive),c=>c.charCodeAt(0))
 const view=new DataView(bytes.buffer)
 for(let pos=0;view.getUint32(pos,true)===0x04034b50;){
  const end=pos+30+view.getUint16(pos+26,true)
  const start=end+view.getUint16(pos+28,true)
  const next=start+view.getUint32(pos+18,true)
  if(new TextDecoder().decode(bytes.slice(pos+30,end))===name){
   const stream=new Blob([bytes.slice(start,next)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
   return new Blob([await new Response(stream).arrayBuffer()],{type:name.endsWith('.pdf')?'application/pdf':'application/octet-stream'})
  }
  pos=next
 }
}
async function fileAction(m,index,action,notice,rows){
 const file=filesFor(m)[index]
 if(action==='copy'){
  try {await navigator.clipboard.writeText(file.name);notice.textContent='已复制文件名 '+file.name}
  catch {notice.textContent='请手动复制文件名 '+file.name}
  return
 }
 const source=rows.find(x=>x.id===file.source)
 const blob=source?new Blob(['Subject: '+source.subject+'\r\nFrom: '+source.author+'\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n'+source.body],{type:'message/rfc822'}):file.report?await reportFile(file.name):null
 if(action==='save-as'){
  if(blob)download(file.name,blob)
  else download(file.name+'.txt',file.name+' · '+file.size+' MB')
  notice.textContent=blob?'已下载 '+file.name:'仅有附件信息，已导出说明'
 }else if(blob?.type==='application/pdf'){
  const url=URL.createObjectURL(blob)
  window.open(url,'_blank','noopener')
  setTimeout(()=>URL.revokeObjectURL(url),60000)
  notice.textContent='已打开 '+file.name
 }else{
  notice.textContent=file.name+' · '+file.size+' MB · '+(blob?'请另存为后使用本地应用打开':'离线示例仅有附件信息')
 }
}

Object.defineProperty(__exports,"header",{enumerable:true,get:()=>header});
Object.defineProperty(__exports,"download",{enumerable:true,get:()=>download});
Object.defineProperty(__exports,"saveFiles",{enumerable:true,get:()=>saveFiles});
Object.defineProperty(__exports,"fileAction",{enumerable:true,get:()=>fileAction});
},
103:(__exports,__require)=>{
const renderHtmlComponent=__require(4)["renderHtmlComponent"];


const customAssetMeta = Object.freeze({"id":"recipient-hover-card","name":"收件人名片悬浮卡","category":"block-candidate","reason":"现有 hover-card 仅提供容器，缺少企业联系人快捷动作与只读工号部门组合"});

function customAssetAttrs(extra = "") {
  const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const base = `data-custom-asset="${esc(customAssetMeta.id)}" data-asset-name="${esc(customAssetMeta.name)}" data-asset-category="${esc(customAssetMeta.category)}" data-asset-reason="${esc(customAssetMeta.reason)}"`;
  return extra ? `${base} ${extra}` : base;
}

function renderRecipientHoverCard({ title = customAssetMeta.name } = {}) {
  const badge = renderHtmlComponent("status-tag", { label: "特殊资产", tone: "warning" });
  return `<section ${customAssetAttrs()}><header><strong>${title}</strong>${badge}</header></section>`;
}

Object.defineProperty(__exports,"customAssetMeta",{enumerable:true,get:()=>customAssetMeta});
Object.defineProperty(__exports,"customAssetAttrs",{enumerable:true,get:()=>customAssetAttrs});
Object.defineProperty(__exports,"renderRecipientHoverCard",{enumerable:true,get:()=>renderRecipientHoverCard});
},
104:(__exports,__require)=>{
const quoteMarkup=__require(101)["quoteMarkup"];
const toggleQuote=__require(101)["toggleQuote"];
const render=__require(4)["renderHtmlComponent"];
const composeActionIcons=__require(65)["composeActionIcons"];
const accounts=__require(66)["accounts"];
const state=__require(66)["state"];
const choose=__require(66)["choose"];
const grouped=__require(66)["grouped"];
const reset=__require(66)["reset"];
const update=__require(66)["update"];
const esc=__require(66)["escape"];
const toolbar=__require(105)["toolbar"];
const bindFormatting=__require(105)["bindFormatting"];






let signature = '鸿蒙电脑办公'
const removed = new Set()
const button = (op, label, variant, icon) =>
  '<span data-op="' +
  op +
  '">' +
  render('button', { label, variant, mode: icon ? 'icon-text' : 'text', icon }) +
  '</span>'
const attachments = ['添加本地附件', '添加云空间文件', '大附件管理', '上传到云空间']
const policies = ['无限访问', '全员不可转发', '全员可转发', '全员只读', '全员可编辑', '全员可打印']
function dropdown(op, label, iconName, menuItems) {
  return (
    '<div data-op="' +
    op +
    '">' +
    render('button', {
      mode: 'icon-text-dropdown',
      variant: 'secondary-neutral',
      label,
      iconName,
      menuItems
    }) +
    '</div>'
  )
}
function actions() {
  return (
    '<div class="compose-actions"><div>' +
    button('send', '发送', 'primary', 'navigation/sent') +
    button('draft', '保存', 'secondary-neutral', 'action/save') +
    dropdown('attach', '附件', 'object/attachment', attachments) +
    dropdown('encrypt', '加密', 'action/mark-important', policies) +
    '</div><div>' +
    button('check', '检查收件人', 'ghost', 'navigation/contacts') +
    '<div data-op="signature">' +
    render('button', {
      mode: 'split-dropdown',
      label: '签名',
      iconName: 'action/rename',
      menuItems: ['鸿蒙电脑办公', '不使用签名', '签名管理']
    }) +
    '</div>' +
    '<div data-op="more">' +
    render('button', { mode: 'icon', variant: 'ghost', icon: 'action/more', label: '更多' }) +
    '<div class="compose-more" hidden>' +
    render('dropdown-menu', {
      panelOnly: true,
      items: [
        { label: '定时发送', icon: 'field/clock' },
        { label: '标头栏设置', icon: 'action/settings' }
      ]
    }) +
    '</div></div></div></div>'
  )
}

function drawEditor(host, d, contacts, editor) {
  const doc = host.ownerDocument
  const template = doc.createElement('template')
  template.innerHTML = render('semi-modal', {
    id: 'compose-layer',
    title: '新建邮件',
    size: 'xl',
    mode: 'modal',
    open: true
  })
  const layer = template.content.querySelector('[data-overlay-id]')
  const dialog = layer.querySelector('[role=dialog]')
  dialog.removeAttribute('onkeydown')
  dialog.removeAttribute('aria-describedby')
  dialog.removeAttribute('aria-labelledby')
  dialog.setAttribute('aria-label', '新建邮件')
  const leadingSelect = accounts.length > 1 ? { items: accounts, value: d.from || state.account } : null
  const title = render('titlebar', {
    layout: 'standalone',
    size: 'small',
    label: ({reply:'回复','reply-all':'回复全部',forward:'转发'})[d.mode] || '新建邮件',
    leadingSelect
  })
  const content =
    '<div class="compose-grid">' +
    actions() +
    '<div class="compose-fields"></div><div class="compose-files"></div>' +
    '<div class="format-bar" role="toolbar" aria-label="正文格式">' +
    toolbar() +
    '</div>' +
    '<div class="compose-body" contenteditable="true" role="textbox" aria-multiline="true" aria-label="正文" data-typography-role="body-l"></div>' +
    '<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden><input type="file" data-attachments multiple hidden>' +
    '<div role="status" class="notice"></div></div>'
  dialog.innerHTML =
    '<div class="compose-window">' +
    editor.render({ slots: { titlebar: title, content } }) +
    '</div>' +
    ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']
      .map((dir) => `<div class="compose-resize compose-resize--${dir}" data-resize="${dir}" aria-hidden="true"></div>`)
      .join('')
  const find = (q) => dialog.querySelector(q)
  const swapActionIcon = (op, markup) => {
    const svg = find(`[data-op="${op}"] [data-slot="icon"] svg`)
    if (svg) svg.outerHTML = markup
  }
  for (const [op, icon] of Object.entries(composeActionIcons)) swapActionIcon(op, icon)
  // Standalone Titlebar-S inserts a default logo when the account selector is absent.
  if (!leadingSelect) find('[data-slot=leading] > [data-slot=logo]')?.remove()
  const fields = find('.compose-fields')
  fields.insertAdjacentHTML(
    'beforebegin',
    '<div class="compose-fields-summary" hidden>' +
      '<span class="compose-fields-summary__text" data-typography-role="body-m"></span>' +
      render('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'navigation/chevron-up',
        label: '展开收件人信息',
        extraAttrs: ' data-toggle-fields aria-expanded="false"'
      }) +
      '</div>'
  )
  const summaryRow = find('.compose-fields-summary')
  const summaryText = find('.compose-fields-summary__text')
  const formatRecipientSummary = () => {
    const all = [...new Set([...addresses('to'), ...addresses('cc'), ...addresses('bcc')])]
    if (!all.length) return '未填写收件人'
    return `${all.slice(0, 3).join('、')} 等 ${all.length} 位收件人`
  }
  const setFieldsCollapsed = (collapsed) => {
    dialog.classList.toggle('is-fields-collapsed', collapsed)
    fields.hidden = collapsed
    summaryRow.hidden = !collapsed
    if (collapsed) summaryText.textContent = formatRecipientSummary()
    dialog.querySelectorAll('[data-toggle-fields]').forEach((btn) => {
      btn.setAttribute('aria-expanded', String(!collapsed))
      btn.setAttribute('aria-label', collapsed ? '展开收件人信息' : '收起收件人信息')
      btn.classList.toggle('is-rotated', collapsed)
    })
  }
  for (const [key, label] of [
    ['to', '收件人'],
    ['cc', '抄　送'],
    ['bcc', '密　送'],
    ['subject', '主　题']
  ]) {
    fields.insertAdjacentHTML('beforeend', render('form-field', { label, layout: 'inline' }))
    const row = fields.lastElementChild,
      subject = key === 'subject'
    if (subject) row.dataset.subject = ''
    else row.dataset.address = key
    const options = subject
      ? {
          variant: 'underline-text',
          value: d.subject,
          trailingSelect: {
            items: ['普通', '重要', '紧急'],
            value: d.priority || '普通',
            surface: 'gray',
            size: 'small'
          }
        }
      : {
          variant: 'underline-people',
          tags: d[key] || [],
          contacts: contacts.filter((c) => !removed.has(c.name)),
          contactMenuTitle: '最近联系人',
          footerItems: [{ label: '从通讯录选择', icon: 'navigation/contacts' }]
        }
    row.querySelector('[data-slot=control]').innerHTML = render('input', {
      ...options,
      label: label.replace('　', ''),
      showLabel: false,
      placeholder: ''
    })
  }
  find('[data-op=signature] [role=menu]').lastElementChild.insertAdjacentHTML(
    'beforebegin',
    '<div class="signature-divider" role="separator"></div>'
  )
  const more = find('.compose-more'),
    trigger = find('[data-op=more] button')
  trigger.setAttribute('aria-haspopup', 'menu')
  const setMore = (open) => {
    more.hidden = !open
    more.firstElementChild.hidden = !open
    trigger.setAttribute('aria-expanded', String(open))
  }
  setMore(false)
  const toRow = find('[data-address="to"]')
  if (toRow) {
    toRow.insertAdjacentHTML(
      'beforeend',
      render('button', {
        mode: 'icon',
        variant: 'ghost',
        size: 'standard',
        iconName: 'navigation/chevron-up',
        label: '收起收件人信息',
        className: 'compose-fields-toggle',
        extraAttrs: ' data-toggle-fields aria-expanded="true"'
      })
    )
  }
  const body = find('.compose-body'),
    notice = find('.notice')
  const notify = (text) => (notice.textContent = text)
  if (d.html) body.innerHTML = d.html
  else body.textContent = d.body || ''
  if (d.quoteId) {
    body.insertAdjacentHTML('afterend',quoteMarkup(d,true))
    const quote = find('.quote-area')
    if (quote) quote.onclick = event => {
      if (!event.target.closest('[data-op]')) return
      event.stopPropagation()
      toggleQuote(event.target)
    }
  }
  const files = [...(d.files || [])]
  function listFiles() {
    find('.compose-files').innerHTML = files
      .map((f, i) => button('remove-' + i, f.name + ' ×', 'ghost'))
      .join('')
  }
  listFiles()
  const picker = find('[data-attachments]')
  picker.onchange = () => {
    if (!picker.files.length) return
    for (const file of picker.files)
      files.push({ name: file.name, size: Number((file.size / 1048576).toFixed(4)) })
    picker.value = ''
    listFiles()
    dirty = true
    notify('离线演示，仅记录附件名称和大小')
  }
  let policy = d.policy || policies[0]
  function syncEncryption() {
    for (const option of dialog.querySelectorAll('[data-op=encrypt] [role=menuitem]')) {
      const active = option.textContent === policy
      option.setAttribute('aria-current', String(active))
      option.classList.toggle('current-policy', active)
    }
  }
  syncEncryption()
  host.querySelector('#compose-layer')?.remove()
  host.append(layer)
  bindFormatting(dialog, body, notify)
  dialog.focus()
  // Constrain suggestions to the visible editor, keeping the footer reachable.
  function fitContacts(e) {
    const panel = e.target.closest('[data-address]')?.querySelector('[role=listbox]')
    if (!panel) return
    requestAnimationFrame(() => {
      if (panel.hidden || !panel.isConnected) return
      const available = dialog.getBoundingClientRect().bottom - panel.getBoundingClientRect().top
      panel.style.maxHeight = 'min(55vh, ' + Math.max(0, available) + 'px)'
    })
  }
  dialog.addEventListener('focusin', fitContacts)
  dialog.addEventListener('click', fitContacts)
  dialog.addEventListener('recentcontactremove', (e) => {
    removed.add(e.detail.value)
    for (const row of dialog.querySelectorAll('[data-contact-row]'))
      if (row.dataset.optionValue === e.detail.value) row.remove()
  })
  function addresses(key) {
    const group = find('[data-address="' + key + '"]')
    const typed = group
      .querySelector('input')
      .value.trim()
      .split(/[,，;；]+/)
      .map((x) => x.trim())
      .filter(Boolean)
    return [
      ...new Set(
        [...group.querySelectorAll('[data-tag-value]')].map((x) => x.dataset.tagValue).concat(typed)
      )
    ]
  }
  function snapshot() {
    return {
      ...d,
      files,
      policy,
      encrypted: policy !== policies[0],
      from: find('[data-slot=leading-select] [data-slot=value]')?.textContent || state.account,
      priority: find('[data-subject] [data-slot=trailing] [data-slot=value]').textContent,
      to: addresses('to'),
      cc: addresses('cc'),
      bcc: addresses('bcc'),
      subject: find('[data-subject] input').value.trim(),
      body: body.innerText,
      html: body.innerHTML
    }
  }
  function useSignature(on) {
    body.querySelector('[data-signature]')?.remove()
    if (on)
      body.insertAdjacentHTML('beforeend', '<div data-signature><br>--<br>' + esc(signature) + '</div>')
  }
  function hasUnsavedContent() {
    if (dirty) return true
    const s = snapshot()
    const bodyClone = body.cloneNode(true)
    bodyClone.querySelector('[data-signature]')?.remove()
    return Boolean(
      s.subject ||
        s.to.length ||
        s.cc.length ||
        s.bcc.length ||
        s.files.length ||
        bodyClone.textContent.trim()
    )
  }
  function openCloseConfirm() {
    if (dialog.querySelector('.compose-confirm')) return
    const overlay = doc.createElement('div')
    overlay.className = 'compose-confirm'
    overlay.setAttribute('role', 'presentation')
    overlay.innerHTML =
      '<div class="tui-dialog__panel compose-confirm__panel" role="dialog" aria-modal="true" aria-labelledby="compose-confirm-title">' +
      '<h2 id="compose-confirm-title" class="compose-confirm__title" data-typography-role="title-s">关闭前保存草稿吗？</h2>' +
      '<p class="compose-confirm__desc" data-typography-role="body-l">邮件有未保存的修改。选择“取消”将放弃这些修改并关闭写信窗口。</p>' +
      '<div class="compose-confirm__actions">' +
      render('button', { label: '保存草稿', variant: 'primary', mode: 'text', extraAttrs: ' data-confirm="save"' }) +
      render('button', { label: '继续编辑', variant: 'secondary', mode: 'text', extraAttrs: ' data-confirm="keep"' }) +
      render('button', { label: '取消', variant: 'secondary', mode: 'text', extraAttrs: ' data-confirm="discard"' }) +
      '</div></div>'
    overlay.addEventListener('click', (event) => {
      event.stopPropagation()
      const action = event.target.closest('[data-confirm]')?.dataset.confirm
      if (action === 'save') {
        overlay.remove()
        save(dialog, snapshot(), false)
      } else if (action === 'keep') {
        overlay.remove()
      } else if (action === 'discard') {
        overlay.remove()
        update({ editor: null })
      }
    })
    dialog.append(overlay)
    overlay.querySelector('[data-confirm="save"]')?.focus()
  }
  function close() {
    if (hasUnsavedContent()) {
      openCloseConfirm()
      return
    }
    update({ editor: null })
  }
  let dirty = false
  dialog.addEventListener('input', () => (dirty = true))
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[role=option],[data-remove-tag]')) dirty = true
  })
  dialog.onkeydown = (e) => {
    if (e.key !== 'Escape') return
    const confirmOverlay = dialog.querySelector('.compose-confirm')
    if (confirmOverlay) {
      confirmOverlay.remove()
      return
    }
    if (!more.hidden) {
      setMore(false)
      return
    }
    if (!find('[aria-expanded=true]')) close()
  }
  let savedBounds = null
  let resizing = null
  const onResizeMove = (event) => {
    if (!resizing) return
    const { dir, startX, startY, startLeft, startTop, startW, startH } = resizing
    const dx = event.clientX - startX
    const dy = event.clientY - startY
    const vw = doc.defaultView?.innerWidth || 1440
    const vh = doc.defaultView?.innerHeight || 900
    const minW = Math.min(560, vw)
    const minH = Math.min(420, vh)
    let left = startLeft
    let top = startTop
    let width = startW
    let height = startH
    if (dir.includes('e')) {
      width = Math.min(Math.max(startW + dx, minW), vw - startLeft)
    }
    if (dir.includes('w')) {
      const maxW = startLeft + startW
      width = Math.min(Math.max(startW - dx, minW), maxW)
      left = startLeft + (startW - width)
    }
    if (dir.includes('s')) {
      height = Math.min(Math.max(startH + dy, minH), vh - startTop)
    }
    if (dir.includes('n')) {
      const maxH = startTop + startH
      height = Math.min(Math.max(startH - dy, minH), maxH)
      top = startTop + (startH - height)
    }
    dialog.style.left = `${Math.round(left)}px`
    dialog.style.top = `${Math.round(top)}px`
    dialog.style.width = `${Math.round(width)}px`
    dialog.style.height = `${Math.round(height)}px`
  }
  const onResizeEnd = () => {
    if (!resizing) return
    resizing = null
    dialog.classList.remove('is-resizing')
    doc.removeEventListener('pointermove', onResizeMove)
    doc.removeEventListener('pointerup', onResizeEnd)
    doc.removeEventListener('pointercancel', onResizeEnd)
  }
  dialog.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('[data-resize]')
    if (!handle || dialog.classList.contains('compose-wide')) return
    event.preventDefault()
    event.stopPropagation()
    const rect = dialog.getBoundingClientRect()
    dialog.classList.add('is-resized', 'is-resizing')
    dialog.style.position = 'fixed'
    dialog.style.margin = '0'
    dialog.style.maxWidth = 'none'
    dialog.style.maxHeight = 'none'
    dialog.style.left = `${Math.round(rect.left)}px`
    dialog.style.top = `${Math.round(rect.top)}px`
    dialog.style.width = `${Math.round(rect.width)}px`
    dialog.style.height = `${Math.round(rect.height)}px`
    resizing = {
      dir: handle.dataset.resize,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left,
      startTop: rect.top,
      startW: rect.width,
      startH: rect.height
    }
    doc.addEventListener('pointermove', onResizeMove)
    doc.addEventListener('pointerup', onResizeEnd)
    doc.addEventListener('pointercancel', onResizeEnd)
  })
  dialog.onclick = (e) => {
    const target = e.target,
      op = target.closest('[data-op]')?.dataset.op
    const item = target.closest('[role=menuitem]')?.textContent.trim()
    if (target.closest('[data-toggle-fields]')) {
      setFieldsCollapsed(!dialog.classList.contains('is-fields-collapsed'))
      return
    }
    const control = target.closest('[data-slot=titlebar-action]')?.dataset.action
    if (trigger.contains(target)) {
      const open = more.hidden
      requestAnimationFrame(() => setMore(open))
      return
    }
    if (target.closest('[data-op=signature] [aria-haspopup], [data-subject] [aria-haspopup]')) {
      const panel = target
        .closest('[data-op], [data-subject]')
        .querySelector('[role=menu], [role=listbox]')
      requestAnimationFrame(() => {
        for (const prop of ['left', 'right', 'inset-inline-start', 'inset-inline-end'])
          panel.style.removeProperty(prop)
        panel.dataset.align = 'end'
      })
    }
    setMore(false)
    if (control === 'close') return close()
    if (control === 'maximize') {
      e.stopPropagation()
      const wide = dialog.classList.toggle('compose-wide')
      layer.classList.toggle('compose-full', wide)
      if (wide) {
        dialog.dataset.windowMaximized = 'true'
        savedBounds = {
          position: dialog.style.position,
          left: dialog.style.left,
          top: dialog.style.top,
          width: dialog.style.width,
          height: dialog.style.height,
          margin: dialog.style.margin,
          maxWidth: dialog.style.maxWidth,
          maxHeight: dialog.style.maxHeight
        }
        for (const prop of ['position', 'left', 'top', 'width', 'height', 'margin', 'max-width', 'max-height']) {
          dialog.style.removeProperty(prop)
        }
      } else {
        delete dialog.dataset.windowMaximized
        dialog.querySelectorAll('[data-window-maximized]').forEach((el) => delete el.dataset.windowMaximized)
        if (savedBounds) {
          Object.assign(dialog.style, savedBounds)
          savedBounds = null
        }
      }
      return
    }
    if (control === 'minimize' || op === 'draft' || op === 'send')
      return save(dialog, snapshot(), op === 'send')
    if (target.closest('[data-contact-footer]')) {
      const key = target.closest('[data-address]').dataset.address
      const values = snapshot()
      const choice = window.prompt(
        '从通讯录选择，输入序号（可用逗号分隔）\n' +
          contacts.map((c, i) => i + 1 + ' · ' + c.name + ' ' + c.email).join('\n')
      )
      if (choice) {
        const chosen = choice
          .split(/[,，、 ]+/)
          .map((i) => contacts[Number(i) - 1]?.name)
          .filter(Boolean)
        if (chosen.length) {
          values[key] = [...new Set([...values[key], ...chosen])]
          update({ editor: values })
        }
      }
      return
    }
    if (op === 'check') {
      const list = ['to', 'cc', 'bcc'].flatMap(addresses)
      const invalid = list.filter((x) => x.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))
      notify(
        !addresses('to').length
          ? '请先填写收件人'
          : invalid.length
            ? '请检查邮箱地址 ' + invalid.join('、')
            : new Set(list).size !== list.length
              ? '存在重复收件人'
              : '已检查 ' + list.length + ' 位收件人（离线）'
      )
    }
    if (op === 'attach' || op === 'encrypt') {
      const group = target.closest('[data-op]')
      const panel = group.querySelector('[role=menu]')
      if (!item) {
        requestAnimationFrame(() => {
          if (panel.hidden) return
          const bounds = dialog.getBoundingClientRect()
          const rect = panel.getBoundingClientRect()
          if (rect.right > bounds.right && panel.dataset.align === 'start') {
            for (const prop of ['left', 'right', 'inset-inline-start', 'inset-inline-end'])
              panel.style.removeProperty(prop)
            panel.dataset.align = 'end'
          }
          panel.style.maxHeight =
            Math.max(0, Math.min(bounds.bottom, window.innerHeight) - rect.top - 8) + 'px'
          panel.style.overflowY = 'auto'
        })
        return
      }
      // The shared dropdown replaces its label after selection. Keep action names stable.
      const label = group.querySelector('[data-slot=label]')
      requestAnimationFrame(() => (label.textContent = op === 'attach' ? '附件' : '加密'))
      if (op === 'encrypt') {
        policy = item
        syncEncryption()
        notify('离线演示，已设为「' + policy + '」')
        dirty = true
      } else if (item === attachments[0]) picker.click()
      else notify('离线演示，暂不支持「' + item + '」')
      return
    }
    if (op?.startsWith('remove-')) {
      files.splice(Number(op.slice(7)), 1)
      listFiles()
      dirty = true
    }
    if (op === 'signature' && !target.closest('[aria-haspopup]')) {
      if (item === '签名管理') {
        const text = window.prompt('鸿蒙电脑办公 · 编辑签名', signature)
        if (!text?.trim()) return
        signature = text.trim()
        if (!body.querySelector('[data-signature]')) return
      }
      useSignature(item !== '不使用签名')
      dirty = true
    }
    if (item === '定时发送') notify('离线演示暂不支持定时发送，可先保存草稿')
    if (item === '标头栏设置') {
      const rows = [find('[data-address=cc]'), find('[data-address=bcc]')]
      if (addresses('cc').length || addresses('bcc').length)
        return notify('已填写抄送或密送，保留标头栏')
      for (const row of rows) row.hidden = !row.hidden
    }
  }
}

function save(host, values, send) {
  if (send && !values.to.length) {
    host.querySelector('.notice').textContent = '请先填写收件人'
    return
  }
  if (send && !values.subject) {
    host.querySelector('.notice').textContent = '请填写邮件主题'
    return
  }
  const folder = send ? '已发送' : '草稿箱',
    mailId = values.mailId || 'local-' + Date.now()
  const message = {
    account: values.from || state.account,
    from: values.from || state.account,
    encrypted: values.encrypted,
    policy: values.policy,
    priority: values.priority,
    important: values.priority !== '普通',
    bcc: values.bcc,
    html: values.html,
    id: mailId,
    files: values.files,
    attachmentCount: values.files?.length,
    hasAttachment: !!values.files?.length,
    folder,
    sender: '我',
    author: '我',
    subject: values.subject || '（无主题）',
    preview: values.body.slice(0, 80),
    body: values.body,
    group: '今天',
    time: '刚刚',
    stamp: new Date().toLocaleString('sv-SE').slice(0, 16),
    recipients: values.to.join('　') || '未填写',
    cc: values.cc.join('　'),
    draft: send ? null : { ...values, mailId }
  }
  const source = state.rows.find((m) => m.id === values.source)
  const reply = send && source && source.account === message.account &&
    ['reply','reply-all'].includes(values.mode)
  message.quoteId = source?.account === message.account ? values.quoteId : null
  message.isForward = values.mode === 'forward'
  if (send && source && message.isForward) source.forwarded = true
  if (reply) {
    source.conversationId ||= source.id
    message.conversationId = source.conversationId
    message.replyTo = source.id
  }
  const inbox = reply && state.threaded && state.rows.find(item =>
    item.account === message.account && item.conversationId === message.conversationId &&
    item.folder === '收件箱' && !item.extra)
  const doc = host.ownerDocument,
    bar = doc.querySelector('[type=search]')
  doc.querySelector('[data-scope-option]')?.click()
  bar.value = ''
  bar.dispatchEvent(new Event('input', { bubbles: true }))
  choose({
    ...reset,
    editor: null,
    account: message.account,
    rows: [message, ...state.rows.filter((m) => m.id !== mailId)],
    folder: inbox ? '收件箱' : folder,
    id: mailId
  })
  if (inbox) {
    const lead = grouped().find(g => g.all.includes(message))?.lead
    if (lead) {
      update({expandedThread:lead.id})
      doc.querySelector('.mail-thread-stack [aria-selected="true"]')?.scrollIntoView({block:'nearest'})
    }
  }
}

Object.defineProperty(__exports,"drawEditor",{enumerable:true,get:()=>drawEditor});
},
105:(__exports,__require)=>{
const splitButton=__require(106)["splitButton"];
const bindSplits=__require(106)["bindSplits"];
const formatFields=__require(107)["formatFields"];
const bindFields=__require(107)["bindFields"];
const place=__require(107)["place"];
const render=__require(4)["renderHtmlComponent"];




// V48 toolbar.js and workbench.js scriptGlyphs. Keep the color swatch inside the SVG for overflow clones.
const tools=[
 ['后退','undo','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>'],
 ['前进','redo','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg>'],
 ['格式刷','paint','<svg class="format-icon tool-vector" width="24" height="24" viewBox="-8.05 -92.48 112 112" aria-hidden="true" fill="currentColor"><path d="M60.67 -48.77Q60 -48.77 59.42 -49.34Q58.85 -49.92 58.85 -50.59L58.85 -71.81Q58.85 -74.3 57.65 -76.32Q56.45 -78.34 54.43 -79.54Q52.42 -80.74 50.02 -80.74Q47.62 -80.74 45.55 -79.54Q43.49 -78.34 42.29 -76.27Q41.09 -74.21 41.09 -71.81L41.09 -50.59Q41.09 -49.82 40.56 -49.3Q40.03 -48.77 39.36 -48.77L28.8 -48.77Q25.82 -48.77 23.33 -47.28Q20.83 -45.79 19.34 -43.3Q17.86 -40.8 17.86 -37.82L17.76 -15.07Q17.76 -9.22 16.94 -4.66Q16.13 -0.1 14.69 2.21Q13.92 3.46 14.16 4.75Q14.4 6.05 15.36 6.91Q16.32 7.78 17.66 7.78L70.85 7.78Q73.82 7.78 76.32 6.29Q78.82 4.8 80.3 2.26Q81.79 -0.29 81.79 -3.26L81.79 -37.82Q81.79 -40.8 80.3 -43.3Q78.82 -45.79 76.32 -47.28Q73.82 -48.77 70.85 -48.77L60.67 -48.77ZM39.26 -42.82Q42.53 -42.82 44.78 -45.07Q47.04 -47.33 47.04 -50.59L47.04 -71.81Q47.04 -73.06 47.9 -73.87Q48.77 -74.69 49.92 -74.69Q51.17 -74.69 51.98 -73.87Q52.8 -73.06 52.8 -71.81L52.8 -50.59Q52.8 -47.33 55.1 -45.07Q57.41 -42.82 60.67 -42.82L70.85 -42.82Q72.86 -42.82 74.35 -41.38Q75.84 -39.94 75.84 -37.82Q75.84 -36.77 75.84 -35.71L23.81 -35.71L23.81 -37.82Q23.81 -39.94 25.3 -41.38Q26.78 -42.82 28.8 -42.82L39.26 -42.82ZM60.38 1.73Q62.88 -4.61 62.88 -10.75L62.88 -22.75Q62.88 -24 62.02 -24.86Q61.15 -25.73 59.9 -25.73Q58.66 -25.73 57.79 -24.86Q56.93 -24 56.93 -22.75L56.93 -10.75Q56.93 -7.87 56.06 -4.61Q55.2 -1.34 53.76 1.73L40.42 1.73Q43.01 -4.8 43.01 -10.75L43.01 -22.75Q43.01 -24 42.14 -24.86Q41.28 -25.73 40.03 -25.73Q38.78 -25.73 37.87 -24.86Q36.96 -24 36.96 -22.75L36.96 -10.75Q36.96 -7.78 36.14 -4.56Q35.33 -1.34 33.79 1.73L21.5 1.73Q23.81 -4.99 23.81 -15.07L23.81 -29.76L75.84 -29.76L75.84 -3.26Q75.84 -1.15 74.4 0.29Q72.96 1.73 70.85 1.73L60.38 1.73Z"/></svg>'],
 ['删除格式','removeFormat','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/></svg>'],
 ['增大字号','larger','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7M18.5 3.5v7"/></svg>'],
 ['减小字号','smaller','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 20 8.8 4 15.6 20M4.5 14.5H13M15 7h7"/></svg>'],
 ['字体颜色','foreColor','<svg class="format-icon color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M5.3 17 12 4 18.7 17M7.7 12.4h8.6"/><rect x="3" y="20" width="18" height="3" rx="1" fill="#242b36" stroke="none"/></svg>'],
 ['字体背景','hiliteColor','<svg class="format-icon color-main" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><rect width="24" height="24" rx="4" fill="#fff08a" stroke="none"/><path d="M5.3 18.5 12 5.5 18.7 18.5M7.7 13.9h8.6" style="fill:none;stroke:var(--letter-ink,#191919);stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round"/></svg>'],
 ['加粗','bold','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/></svg>'],
 ['斜体','italic','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/></svg>'],
 ['下划线','underline','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/></svg>'],
 ['删除线','strikeThrough','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" x2="20" y1="12" y2="12"/></svg>'],
 ['下标','subscript','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 4l10 12M12 4 2 16M15 14a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>'],
 ['上标','superscript','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 9l10 12M12 9 2 21M15 5a3.1 3.1 0 0 1 6.1.7c0 2-2.3 3.1-6.1 6.3h6.5"/></svg>'],
 ['对齐方式','align','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/></svg>'],
 ['数字符号','insertOrderedList','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/></svg>'],
 ['项目符号','insertUnorderedList','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/></svg>'],
 ['减少缩进','outdent','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H11"/><path d="M21 12H11"/><path d="M21 19H11"/><path d="m7 8-4 4 4 4"/></svg>'],
 ['增加缩进','indent','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M21 5H11"/><path d="M21 12H11"/><path d="M21 19H11"/><path d="m3 8 4 4-4 4"/></svg>'],
 ['行距','spacing','<svg class="format-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M9 5h12M9 12h12M9 19h12M4 4v16M2 7l2-3 2 3M2 17l2 3 2-3"/></svg>'],
 ['查找','find','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>'],
 ['插入图片','image','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'],
 ['插入表格','table','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>'],
 ['插入超链接','link','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/></svg>'],
 ['插入表情','emoji','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>'],
 ['插入分割线','insertHorizontalRule','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="M2 12h20M7 6h10M7 18h10"/></svg>'],
 ['插入代码','code','<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>']
]
const moreIcon='<svg class="format-icon tool-vector" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75"><g fill="rgba(0,0,0,.902)" stroke="none"><path fill-rule="evenodd" d="M12 22.99Q14.98 22.99 17.51 21.52Q20.04 20.04 21.52 17.51Q22.99 14.98 22.99 12Q22.99 9.02 21.52 6.49Q20.04 3.96 17.51 2.48Q14.98 1.01 12 1.01Q9.02 1.01 6.49 2.48Q3.96 3.96 2.48 6.49Q1.01 9.02 1.01 12Q1.01 14.98 2.48 17.51Q3.96 20.04 6.49 21.52Q9.02 22.99 12 22.99ZM12 2.5Q14.57 2.5 16.75 3.78Q18.94 5.06 20.22 7.25Q21.5 9.43 21.5 12Q21.5 14.57 20.22 16.75Q18.94 18.94 16.75 20.22Q14.57 21.5 12 21.5Q9.41 21.5 7.22 20.22Q5.04 18.94 3.77 16.75Q2.5 14.57 2.5 12Q2.5 9.43 3.77 7.25Q5.04 5.06 7.22 3.78Q9.41 2.5 12 2.5Z"/><path transform="translate(0 2.25)" d="M13.75 6.5Q13.75 5.76 13.24 5.26Q12.72 4.75 12 4.75Q11.28 4.75 10.76 5.26Q10.25 5.76 10.25 6.5Q10.25 7.22 10.76 7.74Q11.28 8.26 12 8.26Q12.72 8.26 13.24 7.74Q13.75 7.22 13.75 6.5Z"/><path transform="translate(0 -2.25)" d="M13.75 17.5Q13.75 16.78 13.24 16.26Q12.72 15.74 12 15.74Q11.28 15.74 10.76 16.26Q10.25 16.78 10.25 17.5Q10.25 18.22 10.76 18.73Q11.28 19.25 12 19.25Q12.72 19.25 13.24 18.73Q13.75 18.22 13.75 17.5Z"/></g></svg>'
function withIcon(button,svg){
 return button.replace(/<svg[\s\S]*?<\/svg>/,svg)
}
function toolbar(){
 const dividers=['redo','removeFormat','smaller','superscript','insertUnorderedList','find']
 const divider='<span class="format-divider" role="separator" aria-orientation="vertical"></span>'
 const more=(group,label)=>withIcon(render('button',{label,mode:'icon',variant:'ghost',icon:'action/more',extraAttrs:' title="'+label+'" data-more="'+group+'" aria-expanded="false" aria-haspopup="menu" hidden'}),moreIcon)
 return tools.map(([label,cmd,svg])=>{
  const button=splitButton(cmd,label)||render('button',{label,mode:'icon',variant:'ghost',icon:'action/add',extraAttrs:' title="'+label+'" data-format="'+cmd+'"'})
  return (cmd==='larger'?formatFields():'')+withIcon(button,svg)+
   (cmd==='find'?more('format','格式区更多'):'')+(dividers.includes(cmd)?divider:'')
 }).join('')+more('insert','插入区更多')
}

function bindOverflow(bar){
 const doc=bar.ownerDocument
 const nodes=[...bar.children]
 const format=bar.querySelector('[data-more=format]'),insert=bar.querySelector('[data-more=insert]')
 const boundary=format.nextElementSibling
 const first=nodes.slice(0,nodes.indexOf(format))
 const last=nodes.slice(nodes.indexOf(boundary)+1,-1)
 const divider=node=>node.classList.contains('format-divider')
 const movable=first.filter(node=>node.dataset.picker||node.dataset.split)
 function menu(trigger){
  const panel=doc.createElement('div')
  panel.className='format-options format-overflow tui-advanced-menu__panel'
  panel.popover='auto'
  panel.setAttribute('role','menu')
  panel.setAttribute('aria-label',trigger.title)
  bar.append(panel)
  panel.onbeforetoggle=e=>trigger.setAttribute('aria-expanded',String(e.newState==='open'))
  trigger.popoverTargetElement=panel
  trigger.onclick=e=>{
   e.preventDefault()
   e.stopPropagation()
   if(panel.matches(':popover-open'))return panel.hidePopover()
   panel.hidden=false
   panel.showPopover()
   panel.scrollTop=0
   place(panel,trigger)
  }
  return panel
 }
 const formatMenu=menu(format),insertMenu=menu(insert)
 function fill(panel,items){
  panel.replaceChildren()
  for(const item of items){
   if(divider(item))continue
   if(item.dataset.split){
    item.hidden=false
    const group=doc.createElement('div')
    group.className='format-picker-row'
    group.append(item.title,item)
    panel.append(group)
    continue
   }
   if(item.dataset.picker){
    item.hidden=false
    const label=doc.createElement('label')
    label.className='format-picker-row'
    const icon=bar.querySelector('[data-format=larger] svg').cloneNode(true)
    icon.querySelector('path').setAttribute('d',{
     '样式':'M4 5h16M4 10h16M4 15h10M4 20h10',
     '字体':'M4 7V4h16v3M12 4v16M8 20h8',
     '字号':'M2 19 8 5l6 14M5 13h6M16 10h6M19 10v9'
    }[item.dataset.picker])
    label.append(icon,item.dataset.picker,item)
    panel.append(label)
    continue
   }
   const row=doc.createElement('button')
   row.type='button'
   row.className='tui-advanced-menu__item'
   row.setAttribute('role','menuitem')
   row.append(item.querySelector('svg').cloneNode(true),item.title)
   row.onclick=()=>{panel.hidePopover();item.click()}
   panel.append(row)
  }
 }
 function layout(){
  if(!bar.isConnected){observer.disconnect();return}
  bar.dispatchEvent(new Event('format-resize'))
  for(const panel of [formatMenu,insertMenu])if(panel.matches(':popover-open'))panel.hidePopover()
  // Restore controls from right to left so each following sibling is already in place.
  for(const item of movable.slice().reverse()){
   if(item.parentNode!==bar)bar.insertBefore(item,nodes[nodes.indexOf(item)+1])
  }
  for(const node of nodes)node.hidden=false
  const style=getComputedStyle(bar),gap=parseFloat(style.columnGap)
  const available=bar.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
  const widths=new Map(nodes.map(node=>{
   const css=getComputedStyle(node)
   return [node,node.getBoundingClientRect().width+parseFloat(css.marginLeft)+parseFloat(css.marginRight)+gap]
  }))
  let used=-gap
  for(const node of nodes)if(!node.dataset.more)used+=widths.get(node)
  // Reserve each overflow trigger only when its first command moves into the menu.
  function fold(items,keep,trigger,panel){
   let end=items.length
   while(end>keep&&(used>available||divider(items[end-1]))){
    if(end===items.length)used+=widths.get(trigger)
    const node=items[--end]
    node.hidden=true
    used-=widths.get(node)
   }
   trigger.hidden=end===items.length
   fill(panel,items.slice(end))
  }
  fold(last,2,insert,insertMenu)
  fold(first,0,format,formatMenu)
 }
 const observer=new ResizeObserver(layout)
 observer.observe(bar)
}

function bindFormatting(root,body,notify){
 const doc=root.ownerDocument
 const exec=(cmd,value)=>doc.execCommand(cmd,false,value)
 let brush
 const styles=['bold','italic','underline','strikeThrough']
 const bar=root.querySelector('.format-bar')
 const restore=bindFields(bar,body,exec)
 bindSplits(bar,body,exec,restore,notify)
 bindOverflow(bar)
 root.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.isComposing) return
  const picker = bar.querySelector('#mailPicker:popover-open')
  if (picker) {
   e.preventDefault()
   e.stopPropagation()
   picker.hidePopover()
   restore()
   return
  }
  const panel = bar.querySelector('.format-split-menu:popover-open, .format-overflow:popover-open')
  if (!panel || bar.querySelector('[role=listbox]:popover-open')) return
  e.preventDefault()
  e.stopPropagation()
  const child = panel.querySelector('.format-split-menu:popover-open')
  if (child) child.hidePopover()
  panel.hidePopover()
 }, true)
 bar.onmousedown=e=>{if(e.target.closest('[data-format],[data-split],[data-more],.format-overflow [role=menuitem]'))e.preventDefault()}
 bar.onclick=e=>{
  const cmd=e.target.closest('[data-format]')?.dataset.format
  if(!cmd)return
  body.focus()
  if(cmd==='paint'){
   brush=styles.map(k=>doc.queryCommandState(k))
   notify('请选择要套用格式的文字')
  }else if(cmd==='larger'||cmd==='smaller'){
   const n=Number(doc.queryCommandValue('fontSize'))||3
   exec('fontSize',Math.min(7,Math.max(1,n+(cmd==='larger'?1:-1))))
  }else if(cmd==='find'){
   const query=window.prompt('查找正文')
   if(!query)return
   const walker=doc.createTreeWalker(body,NodeFilter.SHOW_TEXT)
   while(walker.nextNode()){
    const node=walker.currentNode
    const index=node.data.indexOf(query)
    if(index<0)continue
    doc.getSelection().setBaseAndExtent(node,index,node,index+query.length)
    node.parentElement.scrollIntoView({block:'nearest'})
    return
   }
   notify('正文中未找到匹配内容')
  }else if(cmd==='code')exec('formatBlock','pre')
  else if(cmd==='image'){
   const input=root.querySelector('[type=file]')
   input.onchange=()=>{
    const file=input.files[0]
    if(!file||!/^image\/(png|jpeg|gif|webp)$/.test(file.type))return
    const reader=new FileReader()
    reader.onload=()=>{body.focus();exec('insertImage',reader.result)}
    reader.readAsDataURL(file)
    input.value=''
   }
   input.click()
  }else if(cmd==='table')exec('insertHTML','<table><tbody>'+('<tr>'+'<td><br></td>'.repeat(3)+'</tr>').repeat(3)+'</tbody></table><p><br></p>')
  else if(cmd==='link'){
   const url=window.prompt('请输入链接地址','https://')
   if(!url)return
   if(!/^https?:\/\/[^\s]+$/i.test(url))return notify('请输入完整的 HTTP 或 HTTPS 地址')
   if(doc.getSelection().isCollapsed){
    const a=doc.createElement('a')
    a.href=url
    a.textContent=url
    exec('insertHTML',a.outerHTML)
   }else exec('createLink',url)
  }else if(cmd==='emoji')exec('insertText','😊')
  else exec(cmd)
 }
 body.onmouseup=()=>{
  if(!brush||doc.getSelection().isCollapsed)return
  styles.forEach((k,i)=>{if(doc.queryCommandState(k)!==brush[i])exec(k)})
  brush=null
  notify('')
 }
 body.onpaste=e=>{e.preventDefault();exec('insertText',e.clipboardData.getData('text/plain'))}
 body.ondrop=e=>e.preventDefault()
}

Object.defineProperty(__exports,"toolbar",{enumerable:true,get:()=>toolbar});
Object.defineProperty(__exports,"bindFormatting",{enumerable:true,get:()=>bindFormatting});
},
106:(__exports,__require)=>{
const render=__require(4)["renderHtmlComponent"];
const place=__require(107)["place"];
const createColorPicker=__require(110)["createColorPicker"];




const colorCommands = ['foreColor', 'hiliteColor']
const choices = {
  align: [
    ['左对齐', 'justifyLeft'], ['居中对齐', 'justifyCenter'],
    ['右对齐', 'justifyRight'], ['两端对齐', 'justifyFull']
  ],
  insertOrderedList: [
    ['1. 2. 3.', 'decimal'], ['a. b. c.', 'lower-alpha'], ['A. B. C.', 'upper-alpha'],
    ['i. ii. iii.', 'lower-roman'], ['I. II. III.', 'upper-roman'], ['一、二、三、', 'cjk-ideographic']
  ],
  insertUnorderedList: [
    ['● 实心圆点', 'disc'], ['○ 空心圆点', 'circle'], ['■ 实心方块', 'square'], ['— 短横线', '"- "']
  ],
  spacing: [
    ['单倍行距', '1'], ['1.5倍行距', '1.5'], ['2倍行距', '2'],
    ['2.5倍行距', '2.5'], ['3倍行距', '3'], ['自定义行距', 'custom']
  ]
}

function splitButton(cmd, label) {
  if (!choices[cmd] && !colorCommands.includes(cmd)) return ''
  return render('button', {
    mode: 'split-dropdown', iconOnly: true, label, iconName: 'action/add',
    menuItems: choices[cmd]?.map(([text]) => text) || [label]
  }).replace('<div ', '<div data-split="' + cmd + '" title="' + label + '" ')
}

function bindSplits(bar, body, exec, restore, notify) {
  const doc = body.ownerDocument
  const selection = doc.getSelection()
  const openPicker = createColorPicker(bar, restore)
  function selectedLists(tag) {
    const node = selection.anchorNode
    const element = node?.nodeType === 1 ? node : node?.parentElement
    const list = element?.closest(tag)
    if (list && body.contains(list) && (selection.isCollapsed || list.contains(selection.focusNode))) {
      return [list]
    }
    // Select All can anchor the range on the editor itself, outside the list.
    if (selection.isCollapsed) return []
    return [...body.querySelectorAll(tag)].filter(item => selection.containsNode(item, true))
  }

  for (const split of bar.querySelectorAll('[data-split]')) {
    const cmd = split.dataset.split
    const options = choices[cmd]
    const main = split.querySelector('.tui-split-button__main')
    const trigger = split.querySelector('.tui-split-button__trigger')
    const panel = split.querySelector('[role=menu]')
    const swatch = main.querySelector('rect')
    const tag = { insertOrderedList: 'ol', insertUnorderedList: 'ul' }[cmd]
    main.dataset.format = cmd
    main.title = split.title
    trigger.setAttribute('aria-label', '展开' + split.title)
    if (colorCommands.includes(cmd)) {
      panel.remove()
      trigger.setAttribute('aria-haspopup', 'dialog')
      trigger.setAttribute('aria-controls', 'mailPicker')
      let color = swatch.getAttribute('fill')
      function commit(next, keepOpen = false) {
        color = next
        swatch.setAttribute('fill', color)
        if (cmd === 'hiliteColor') {
          const [r, g, b] = color.slice(1).match(/../g).map(pair => parseInt(pair, 16))
          main.style.setProperty('--letter-ink', r * .299 + g * .587 + b * .114 < 140 ? '#fff' : '#191919')
        }
        if (!keepOpen) split.closest('.format-overflow:popover-open')?.hidePopover()
        restore()
        exec(cmd, color)
      }
      main.onclick = e => {
        e.stopPropagation()
        commit(color)
      }
      trigger.onclick = e => {
        e.preventDefault()
        e.stopPropagation()
        openPicker(split, trigger, color, commit)
      }
      continue
    }

    let value = options[0][1]
    panel.className = 'format-options format-split-menu tui-advanced-menu__panel'
    panel.setAttribute('aria-label', split.title)
    panel.popover = 'auto'
    trigger.popoverTargetElement = panel
    panel.onbeforetoggle = e => trigger.setAttribute('aria-expanded', String(e.newState === 'open'))
    const close = () => {
      if (panel.matches(':popover-open')) panel.hidePopover()
    }
    bar.addEventListener('format-resize', close)

    function apply(next, toggle = false) {
      close()
      split.closest('.format-overflow:popover-open')?.hidePopover()
      restore()
      if (next === 'custom') {
        const input = window.prompt('请输入行距倍数', value)
        if (input === null) return
        const n = Number(input)
        if (!Number.isFinite(n) || n <= 0) return notify('请输入大于零的行距倍数')
        next = String(n)
      }
      value = next
      if (cmd === 'align') exec(value)
      else if (cmd === 'spacing') {
        body.style.lineHeight = value
        body.dispatchEvent(new Event('input', { bubbles: true }))
      } else if (tag) {
        // Choosing a different marker must not toggle an existing list off.
        if (toggle || !selectedLists(tag).length) exec(cmd)
        for (const list of selectedLists(tag)) list.style.listStyleType = value
      }
    }

    main.onclick = e => {
      e.stopPropagation()
      apply(value, true)
    }
    const rows = [...panel.querySelectorAll('button')]
    rows.forEach((row, i) => {
      const next = options[i][1]
      row.setAttribute('role', 'menuitemradio')
      row.onclick = e => {
        e.stopPropagation()
        apply(next)
      }
    })
    trigger.onclick = e => {
      e.preventDefault()
      e.stopPropagation()
      if (panel.matches(':popover-open')) return close()
      let selected = value
      if (cmd === 'align') selected = options.find(([, key]) => doc.queryCommandState(key))?.[1] || value
      if (tag) selected = selectedLists(tag)[0]?.style.listStyleType || value
      const active = options.findIndex(([, key]) => key === selected)
      rows.forEach((row, i) => row.setAttribute('aria-checked', String(i === active || (active < 0 && options[i][1] === 'custom'))))
      panel.hidden = false
      panel.showPopover()
      panel.scrollTop = 0
      place(panel, split)
    }
  }
}

Object.defineProperty(__exports,"splitButton",{enumerable:true,get:()=>splitButton});
Object.defineProperty(__exports,"bindSplits",{enumerable:true,get:()=>bindSplits});
},
107:(__exports,__require)=>{
const render=__require(4)["renderHtmlComponent"];
const getComposeFonts=__require(108)["getComposeFonts"];



const blocks = {
  正文: 'p',
  一级标题: 'h1',
  二级标题: 'h2',
  三级标题: 'h3',
  四级标题: 'h4',
  引用: 'blockquote'
}
const sizes = [12, 14, 16, 18, 20, 24, 28, 32, 36]
const { fonts, themes, local, norm, css, weights, familyKey } = getComposeFonts()
const labels = ['样式', '字体', '字号']
let recent = []
try {
  const saved = JSON.parse(localStorage.getItem('coremail.fonts') || '[]')
  recent = saved
    .map(([id, w]) => [fonts.find((f) => f.id === id), w])
    .filter(([f, w]) => f && weights[w])
    .slice(0, 3)
} catch {}

function formatFields() {
  return (
    render('select', {
      label: '样式',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: Object.keys(blocks),
      value: '正文'
    }) +
    render('select', {
      label: '字体',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: ['HarmonyOS Sans'],
      value: 'HarmonyOS Sans'
    }) +
    render('select', {
      label: '字号',
      showLabel: false,
      surface: 'white',
      size: 'standard',
      items: sizes.map((n) => n + 'px'),
      value: '16px'
    })
  )
}

function place(panel, anchor) {
  const r = anchor.getBoundingClientRect()
  const below = innerHeight - r.bottom - 12,
    above = r.top - 12
  const up = below < Math.min(panel.scrollHeight, 360) && above > below
  panel.style.maxHeight = Math.min(360, up ? above : below) + 'px'
  const x = r.left + panel.offsetWidth <= innerWidth - 8 ? r.left : r.right - panel.offsetWidth
  panel.style.left = Math.max(8, Math.min(x, innerWidth - panel.offsetWidth - 8)) + 'px'
  panel.style.top = (up ? r.top - panel.offsetHeight - 4 : r.bottom + 4) + 'px'
}

function bindFields(bar, body, exec) {
  const doc = body.ownerDocument
  const selection = doc.getSelection()
  let saved
  function remember() {
    if (
      selection.rangeCount &&
      body.contains(selection.anchorNode) &&
      body.contains(selection.focusNode)
    )
      saved = selection.getRangeAt(0).cloneRange()
  }
  body.addEventListener('blur', remember)
  bar.addEventListener('pointerdown', remember)
  function restore() {
    body.focus()
    if (saved && body.contains(saved.commonAncestorContainer)) {
      selection.removeAllRanges()
      selection.addRange(saved)
    }
  }
  // Chrome accepts only 1–7 for fontSize. Convert newly formatted runs to exact pixels.
  let pendingSize
  function convertSize() {
    if (!pendingSize) return
    for (const font of body.querySelectorAll('font[size="7"]')) {
      if (pendingSize.previous.has(font)) continue
      font.removeAttribute('size')
      font.style.fontSize = pendingSize.value
    }
    if (!selection.isCollapsed) pendingSize = null
  }
  body.addEventListener('input', convertSize)
  body.addEventListener('pointerdown', () => {
    pendingSize = null
  })
  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-format]')) pendingSize = null
  })
  const defaults = [
    '正文',
    getComputedStyle(body).fontFamily.split(',')[0].replace(/["']/g, ''),
    getComputedStyle(body).fontSize
  ]
  const pickers = []
  const closeAll = (except = null) => {
    for (const p of pickers) if (p !== except) p.close()
  }
  const onDocPointerDown = (e) => {
    if (!body.isConnected) {
      doc.removeEventListener('pointerdown', onDocPointerDown, true)
      return
    }
    for (const p of pickers) {
      if (p.opened() && !p.field.contains(e.target) && !p.panel.contains(e.target)) p.close()
    }
  }
  doc.addEventListener('pointerdown', onDocPointerDown, true)
  bar.querySelectorAll(':scope > .tui-select').forEach((field, index) => {
    const label = labels[index],
      trigger = field.querySelector('.tui-select__trigger')
    const input = field.querySelector('input'),
      control = input || trigger
    const panel = field.querySelector('[role=listbox]')
    field.dataset.picker = label
    control.setAttribute('aria-label', label)
    panel.id = 'compose-options-' + index
    panel.setAttribute('aria-label', label)
    control.setAttribute('aria-controls', panel.id)
    panel.className = 'format-options tui-advanced-menu__panel'
    panel.popover = 'manual'
    panel.hidden = false
    let value = defaults[index],
      active = -1
    if (input) input.value = value
    else trigger.querySelector('[data-slot=value]').textContent = value
    const opened = () => panel.matches(':popover-open')
    function close() {
      if (opened()) panel.hidePopover()
      control.setAttribute('aria-expanded', 'false')
      control.removeAttribute('aria-activedescendant')
      if (input) input.value = value
    }
    const picker = { field, panel, close, opened }
    pickers.push(picker)
    function apply(text, font, weight = 'Regular') {
      value = text
      close()
      field.closest('.format-overflow:popover-open')?.hidePopover()
      restore()
      if (!input) trigger.querySelector('[data-slot=value]').textContent = text
      if (index === 0) {
        exec('formatBlock', blocks[text])
      } else if (index === 1) {
        exec('fontName', css(font))
        if (font.multi) {
          if (doc.queryCommandState('bold') !== (weight === 'Bold')) exec('bold')
          if (weight === 'Light') {
            for (const node of body.querySelectorAll('font[face]')) {
              if (selection.containsNode(node, true)) node.style.fontWeight = weights[weight]
            }
          }
        }
        recent = [[font, weight], ...recent.filter(([f]) => familyKey(f) !== familyKey(font))].slice(
          0,
          3
        )
        try {
          localStorage.setItem('coremail.fonts', JSON.stringify(recent.map(([f, w]) => [f.id, w])))
        } catch {}
      } else {
        pendingSize = { value, previous: new Set(body.querySelectorAll('font[size="7"]')) }
        exec('fontSize', '7')
        convertSize()
      }
      remember()
    }
    function show(query = '') {
      active = -1
      control.removeAttribute('aria-activedescendant')
      panel.replaceChildren()
      let count = 0
      function row(text, choose, f, w) {
        const button = doc.createElement('button')
        button.type = 'button'
        button.className = 'tui-advanced-menu__item'
        button.id = panel.id + '-' + count++
        button.setAttribute('role', 'option')
        button.setAttribute('aria-selected', String(value === text))
        const name = doc.createElement('span')
        name.textContent = text
        button.append(name)
        if (f) button.style.fontFamily = css(f)
        if (w) button.style.fontWeight = weights[w]
        button.onclick = choose
        panel.append(button)
        return button
      }
      if (index === 0) {
        for (const text of Object.keys(blocks)) row(text, () => apply(text))
      } else if (index === 2) {
        for (const n of sizes) row(n + 'px', () => apply(n + 'px'))
      } else {
        const q = norm(query)
        function group(title, list) {
          if (!list.length) return
          const heading = doc.createElement('div')
          heading.className = 'format-heading'
          heading.textContent = title
          panel.append(heading)
          for (const [f, w] of list) {
            const button = row(f.name, () => apply(f.name, f, w), f, w)
            if (f.multi) {
              const choices = doc.createElement('span')
              choices.className = 'format-weights'
              for (const weight of Object.keys(weights)) {
                const option = doc.createElement('span')
                option.textContent = weight
                option.style.fontWeight = weights[weight]
                option.onclick = (e) => {
                  e.stopPropagation()
                  apply(f.name, f, weight)
                }
                choices.append(option)
              }
              button.append(choices)
            }
          }
        }
        const filter = (list) =>
          list.filter((f) => f.aliases.some((a) => norm(a).includes(q))).map((f) => [f, 'Regular'])
        if (!q) group('最近使用', recent)
        group('主题字体', filter(themes))
        group('本地字体', filter(local))
        if (!count) panel.textContent = '未找到匹配的字体'
        const more = doc.createElement('a')
        more.href = 'https://fonts.google.com/?lang=zh_Hans'
        more.target = '_blank'
        more.rel = 'noopener noreferrer'
        more.textContent = '更多字体'
        more.className = 'tui-advanced-menu__item'
        more.onclick = close
        panel.append(more)
      }
      // The shared menu controller hides all closed panels after outside clicks.
      closeAll(picker)
      panel.hidden = false
      if (!opened()) panel.showPopover()
      panel.scrollTop = 0
      control.setAttribute('aria-expanded', 'true')
      place(panel, trigger)
    }
    panel.onmousedown = (e) => e.preventDefault()
    field.onclick = (e) => {
      e.stopPropagation()
      if (!trigger.contains(e.target)) return
      control.focus()
      if (opened() && e.target !== input) close()
      else if (!opened()) {
        show()
        input?.select()
      }
    }
    if (input)
      input.oninput = (e) => {
        e.stopPropagation()
        show(input.value)
      }
    field.onkeydown = (e) => {
      e.stopPropagation()
      if (e.isComposing) return
      if (e.key === 'Escape') {
        close()
        restore()
        return
      }
      if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return
      e.preventDefault()
      if (!opened()) {
        show()
        return
      }
      const options = panel.querySelectorAll('[role=option]')
      if (e.key === 'Enter') {
        if (index === 2 && active < 0) {
          const n = Number(input.value.trim().replace(/px$/i, ''))
          if (n >= 1 && n <= 512) apply(n + 'px')
          else input.select()
        } else options[Math.max(0, active)]?.click()
      } else if (options.length) {
        options[active]?.classList.remove('highlight')
        active =
          e.key === 'ArrowDown'
            ? (active + 1) % options.length
            : active <= 0
              ? options.length - 1
              : active - 1
        options[active].classList.add('highlight')
        control.setAttribute('aria-activedescendant', options[active].id)
        options[active].scrollIntoView({ block: 'nearest' })
      }
    }
    field.onfocusout = (e) => {
      if (!field.contains(e.relatedTarget)) close()
    }
    bar.addEventListener('format-resize', close)
    panel.addEventListener('beforetoggle', (e) => {
      if (e.newState === 'open') window.addEventListener('resize', close)
      else window.removeEventListener('resize', close)
    })
  })
  return restore
}

Object.defineProperty(__exports,"formatFields",{enumerable:true,get:()=>formatFields});
Object.defineProperty(__exports,"place",{enumerable:true,get:()=>place});
Object.defineProperty(__exports,"bindFields",{enumerable:true,get:()=>bindFields});
},
108:(__exports,__require)=>{
const norm=__require(109)["norm"];
const themes=__require(109)["themes"];
const local=__require(109)["local"];
const css=__require(109)["css"];
const weights=__require(109)["weights"];
const familyKey=__require(109)["familyKey"];


function getComposeFonts() {
  return { fonts: [...themes, ...local], themes, local, norm, css, weights, familyKey }
}

Object.defineProperty(__exports,"getComposeFonts",{enumerable:true,get:()=>getComposeFonts});
},
109:(__exports,__require)=>{

// Offline snapshot from 字体选择器/index.html. Family, label, PostScript name and style.
const snapshot=[
["Hiragino Sans GB", "冬青黑体简体中文", "HiraginoSansGB-W3", "W3"],
["Hiragino Sans GB", "冬青黑体简体中文", "HiraginoSansGB-W6", "W6"],
["Heiti TC", "黑体-繁", "STHeitiTC-Light", "Light"],
["Heiti TC", "黑体-繁", "STHeitiTC-Medium", "Medium"],
["Heiti SC", "黑体-简", "STHeitiSC-Light", "Light"],
["Heiti SC", "黑体-简", "STHeitiSC-Medium", "Medium"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC", "Regular"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Thin", "Thin"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_UltraLight", "UltraLight"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Light", "Light"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Medium", "Medium"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_SemiBold", "SemiBold"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Bold", "Bold"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Heavy", "Heavy"],
["HarmonyOS Sans SC", "鸿蒙黑体", "HarmonyOS_Sans_SC_Black", "Black"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC", "Regular"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Thin", "Thin"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_UltraLight", "UltraLight"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Light", "Light"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Medium", "Medium"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_SemiBold", "SemiBold"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Bold", "Bold"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Heavy", "Heavy"],
["HarmonyOS Sans TC", "鴻蒙黑體", "HarmonyOS_Sans_TC_Black", "Black"],
["STSong", "华文宋体", "STSong", "Regular"],
["PingFang MO", "苹方-澳", "PingFangMO-Regular", "Regular"],
["PingFang MO", "苹方-澳", "PingFangMO-Ultralight", "Ultralight"],
["PingFang MO", "苹方-澳", "PingFangMO-Thin", "Thin"],
["PingFang MO", "苹方-澳", "PingFangMO-Light", "Light"],
["PingFang MO", "苹方-澳", "PingFangMO-Medium", "Medium"],
["PingFang MO", "苹方-澳", "PingFangMO-Semibold", "Semibold"],
["PingFang TC", "苹方-繁", "PingFangTC-Regular", "Regular"],
["PingFang TC", "苹方-繁", "PingFangTC-Ultralight", "Ultralight"],
["PingFang TC", "苹方-繁", "PingFangTC-Thin", "Thin"],
["PingFang TC", "苹方-繁", "PingFangTC-Light", "Light"],
["PingFang TC", "苹方-繁", "PingFangTC-Medium", "Medium"],
["PingFang TC", "苹方-繁", "PingFangTC-Semibold", "Semibold"],
["PingFang HK", "苹方-港", "PingFangHK-Regular", "Regular"],
["PingFang HK", "苹方-港", "PingFangHK-Ultralight", "Ultralight"],
["PingFang HK", "苹方-港", "PingFangHK-Thin", "Thin"],
["PingFang HK", "苹方-港", "PingFangHK-Light", "Light"],
["PingFang HK", "苹方-港", "PingFangHK-Medium", "Medium"],
["PingFang HK", "苹方-港", "PingFangHK-Semibold", "Semibold"],
["PingFang SC", "苹方-简", "PingFangSC-Regular", "Regular"],
["PingFang SC", "苹方-简", "PingFangSC-Ultralight", "Ultralight"],
["PingFang SC", "苹方-简", "PingFangSC-Thin", "Thin"],
["PingFang SC", "苹方-简", "PingFangSC-Light", "Light"],
["PingFang SC", "苹方-简", "PingFangSC-Medium", "Medium"],
["PingFang SC", "苹方-简", "PingFangSC-Semibold", "Semibold"],
["Songti TC", "宋体-繁", "STSongti-TC-Regular", "Regular"],
["Songti TC", "宋体-繁", "STSongti-TC-Light", "Light"],
["Songti TC", "宋体-繁", "STSongti-TC-Bold", "Bold"],
["Songti SC", "宋体-简", "STSongti-SC-Regular", "Regular"],
["Songti SC", "宋体-简", "STSongti-SC-Light", "Light"],
["Songti SC", "宋体-简", "STSongti-SC-Bold", "Bold"],
["Songti SC", "宋体-简", "STSongti-SC-Black", "Black"],
["Academy Engraved LET", "Academy Engraved LET", "AcademyEngravedLetPlain", "Plain"],
["Al Bayan", "Al Bayan", "AlBayan", "Plain"],
["Al Bayan", "Al Bayan", "AlBayan-Bold", "Bold"],
["Al Nile", "Al Nile", "AlNile", "Regular"],
["Al Nile", "Al Nile", "AlNile-Bold", "Bold"],
["Al Tarikh", "Al Tarikh", "AlTarikh", "Regular"],
["American Typewriter", "American Typewriter", "AmericanTypewriter", "Regular"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-Light", "Light"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-Semibold", "Semibold"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-Bold", "Bold"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-Condensed", "Condensed"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-CondensedLight", "Condensed Light"],
["American Typewriter", "American Typewriter", "AmericanTypewriter-CondensedBold", "Condensed Bold"],
["Andale Mono", "Andale Mono", "AndaleMono", "Regular"],
["Apple Braille", "Apple Braille", "AppleBraille-Outline6Dot", "Outline 6 Dot"],
["Apple Braille", "Apple Braille", "AppleBraille-Outline8Dot", "Outline 8 Dot"],
["Apple Braille", "Apple Braille", "AppleBraille-Pinpoint6Dot", "Pinpoint 6 Dot"],
["Apple Braille", "Apple Braille", "AppleBraille-Pinpoint8Dot", "Pinpoint 8 Dot"],
["Apple Braille", "Apple Braille", "AppleBraille", "Regular"],
["Apple Chancery", "Apple Chancery", "Apple-Chancery", "Chancery"],
["Apple Color Emoji", "Apple Color Emoji", "AppleColorEmoji", "Regular"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Regular", "Regular"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Thin", "Thin"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-UltraLight", "UltraLight"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Light", "Light"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Medium", "Medium"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-SemiBold", "SemiBold"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Bold", "Bold"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-ExtraBold", "ExtraBold"],
["Apple SD Gothic Neo", "Apple SD Gothic Neo", "AppleSDGothicNeo-Heavy", "Heavy"],
["Apple Symbols", "Apple Symbols", "AppleSymbols", "Regular"],
["AppleGothic", "AppleGothic", "AppleGothic", "Regular"],
["AppleMyungjo", "AppleMyungjo", "AppleMyungjo", "Regular"],
["Arial", "Arial", "ArialMT", "Regular"],
["Arial", "Arial", "Arial-ItalicMT", "Italic"],
["Arial", "Arial", "Arial-BoldMT", "Bold"],
["Arial", "Arial", "Arial-BoldItalicMT", "Bold Italic"],
["Arial Black", "Arial Black", "Arial-Black", "Regular"],
["Arial Hebrew", "Arial Hebrew", "ArialHebrew", "Regular"],
["Arial Hebrew", "Arial Hebrew", "ArialHebrew-Light", "Light"],
["Arial Hebrew", "Arial Hebrew", "ArialHebrew-Bold", "Bold"],
["Arial Hebrew Scholar", "Arial Hebrew Scholar", "ArialHebrewScholar", "Regular"],
["Arial Hebrew Scholar", "Arial Hebrew Scholar", "ArialHebrewScholar-Light", "Light"],
["Arial Hebrew Scholar", "Arial Hebrew Scholar", "ArialHebrewScholar-Bold", "Bold"],
["Arial Narrow", "Arial Narrow", "ArialNarrow", "Regular"],
["Arial Narrow", "Arial Narrow", "ArialNarrow-Italic", "Italic"],
["Arial Narrow", "Arial Narrow", "ArialNarrow-Bold", "Bold"],
["Arial Narrow", "Arial Narrow", "ArialNarrow-BoldItalic", "Bold Italic"],
["Arial Rounded MT Bold", "Arial Rounded MT Bold", "ArialRoundedMTBold", "Regular"],
["Arial Unicode MS", "Arial Unicode MS", "ArialUnicodeMS", "Regular"],
["Avenir", "Avenir", "Avenir-Book", "Book"],
["Avenir", "Avenir", "Avenir-Roman", "Roman"],
["Avenir", "Avenir", "Avenir-BookOblique", "Book Oblique"],
["Avenir", "Avenir", "Avenir-Oblique", "Oblique"],
["Avenir", "Avenir", "Avenir-Light", "Light"],
["Avenir", "Avenir", "Avenir-LightOblique", "Light Oblique"],
["Avenir", "Avenir", "Avenir-Medium", "Medium"],
["Avenir", "Avenir", "Avenir-MediumOblique", "Medium Oblique"],
["Avenir", "Avenir", "Avenir-Heavy", "Heavy"],
["Avenir", "Avenir", "Avenir-HeavyOblique", "Heavy Oblique"],
["Avenir", "Avenir", "Avenir-Black", "Black"],
["Avenir", "Avenir", "Avenir-BlackOblique", "Black Oblique"],
["Avenir Next", "Avenir Next", "AvenirNext-Regular", "Regular"],
["Avenir Next", "Avenir Next", "AvenirNext-Italic", "Italic"],
["Avenir Next", "Avenir Next", "AvenirNext-UltraLight", "Ultra Light"],
["Avenir Next", "Avenir Next", "AvenirNext-UltraLightItalic", "Ultra Light Italic"],
["Avenir Next", "Avenir Next", "AvenirNext-Medium", "Medium"],
["Avenir Next", "Avenir Next", "AvenirNext-MediumItalic", "Medium Italic"],
["Avenir Next", "Avenir Next", "AvenirNext-DemiBold", "Demi Bold"],
["Avenir Next", "Avenir Next", "AvenirNext-DemiBoldItalic", "Demi Bold Italic"],
["Avenir Next", "Avenir Next", "AvenirNext-Bold", "Bold"],
["Avenir Next", "Avenir Next", "AvenirNext-BoldItalic", "Bold Italic"],
["Avenir Next", "Avenir Next", "AvenirNext-Heavy", "Heavy"],
["Avenir Next", "Avenir Next", "AvenirNext-HeavyItalic", "Heavy Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-Regular", "Regular"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-Italic", "Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-UltraLight", "Ultra Light"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-UltraLightItalic", "Ultra Light Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-Medium", "Medium"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-MediumItalic", "Medium Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-DemiBold", "Demi Bold"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-DemiBoldItalic", "Demi Bold Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-Bold", "Bold"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-BoldItalic", "Bold Italic"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-Heavy", "Heavy"],
["Avenir Next Condensed", "Avenir Next Condensed", "AvenirNextCondensed-HeavyItalic", "Heavy Italic"],
["Ayuthaya", "Ayuthaya", "Ayuthaya", "Regular"],
["Baghdad", "Baghdad", "Baghdad", "Regular"],
["Bangla MN", "Bangla MN", "BanglaMN", "Regular"],
["Bangla MN", "Bangla MN", "BanglaMN-Bold", "Bold"],
["Bangla Sangam MN", "Bangla Sangam MN", "BanglaSangamMN", "Regular"],
["Bangla Sangam MN", "Bangla Sangam MN", "BanglaSangamMN-Bold", "Bold"],
["Baskerville", "Baskerville", "Baskerville", "Regular"],
["Baskerville", "Baskerville", "Baskerville-Italic", "Italic"],
["Baskerville", "Baskerville", "Baskerville-SemiBold", "SemiBold"],
["Baskerville", "Baskerville", "Baskerville-SemiBoldItalic", "SemiBold Italic"],
["Baskerville", "Baskerville", "Baskerville-Bold", "Bold"],
["Baskerville", "Baskerville", "Baskerville-BoldItalic", "Bold Italic"],
["Beirut", "Beirut", "Beirut", "Regular"],
["Big Caslon", "Big Caslon", "BigCaslon-Medium", "Medium"],
["Bodoni 72", "Bodoni 72", "BodoniSvtyTwoITCTT-Book", "Book"],
["Bodoni 72", "Bodoni 72", "BodoniSvtyTwoITCTT-BookIta", "Book Italic"],
["Bodoni 72", "Bodoni 72", "BodoniSvtyTwoITCTT-Bold", "Bold"],
["Bodoni 72 Oldstyle", "Bodoni 72 Oldstyle", "BodoniSvtyTwoOSITCTT-Book", "Book"],
["Bodoni 72 Oldstyle", "Bodoni 72 Oldstyle", "BodoniSvtyTwoOSITCTT-BookIt", "Book Italic"],
["Bodoni 72 Oldstyle", "Bodoni 72 Oldstyle", "BodoniSvtyTwoOSITCTT-Bold", "Bold"],
["Bodoni 72 Smallcaps", "Bodoni 72 Smallcaps", "BodoniSvtyTwoSCITCTT-Book", "Book"],
["Bodoni Ornaments", "Bodoni Ornaments", "BodoniOrnamentsITCTT", "Regular"],
["Bradley Hand", "Bradley Hand", "BradleyHandITCTT-Bold", "Bold"],
["Brush Script MT", "Brush Script MT", "BrushScriptMT", "Italic"],
["Chalkboard", "Chalkboard", "Chalkboard", "Regular"],
["Chalkboard", "Chalkboard", "Chalkboard-Bold", "Bold"],
["Chalkboard SE", "Chalkboard SE", "ChalkboardSE-Regular", "Regular"],
["Chalkboard SE", "Chalkboard SE", "ChalkboardSE-Light", "Light"],
["Chalkboard SE", "Chalkboard SE", "ChalkboardSE-Bold", "Bold"],
["Chalkduster", "Chalkduster", "Chalkduster", "Regular"],
["Charter", "Charter", "Charter-Roman", "Roman"],
["Charter", "Charter", "Charter-Italic", "Italic"],
["Charter", "Charter", "Charter-Bold", "Bold"],
["Charter", "Charter", "Charter-BoldItalic", "Bold Italic"],
["Charter", "Charter", "Charter-Black", "Black"],
["Charter", "Charter", "Charter-BlackItalic", "Black Italic"],
["Cochin", "Cochin", "Cochin", "Regular"],
["Cochin", "Cochin", "Cochin-Italic", "Italic"],
["Cochin", "Cochin", "Cochin-Bold", "Bold"],
["Cochin", "Cochin", "Cochin-BoldItalic", "Bold Italic"],
["Comic Sans MS", "Comic Sans MS", "ComicSansMS", "Regular"],
["Comic Sans MS", "Comic Sans MS", "ComicSansMS-Bold", "Bold"],
["Copperplate", "Copperplate", "Copperplate", "Regular"],
["Copperplate", "Copperplate", "Copperplate-Light", "Light"],
["Copperplate", "Copperplate", "Copperplate-Bold", "Bold"],
["Corsiva Hebrew", "Corsiva Hebrew", "CorsivaHebrew", "Regular"],
["Corsiva Hebrew", "Corsiva Hebrew", "CorsivaHebrew-Bold", "Bold"],
["Courier New", "Courier New", "CourierNewPSMT", "Regular"],
["Courier New", "Courier New", "CourierNewPS-ItalicMT", "Italic"],
["Courier New", "Courier New", "CourierNewPS-BoldMT", "Bold"],
["Courier New", "Courier New", "CourierNewPS-BoldItalicMT", "Bold Italic"],
["Damascus", "Damascus", "Damascus", "Regular"],
["Damascus", "Damascus", "DamascusLight", "Light"],
["Damascus", "Damascus", "DamascusMedium", "Medium"],
["Damascus", "Damascus", "DamascusSemiBold", "Semi Bold"],
["Damascus", "Damascus", "DamascusBold", "Bold"],
["DecoType Naskh", "DecoType Naskh", "DecoTypeNaskh", "Regular"],
["Devanagari MT", "Devanagari MT", "DevanagariMT", "Regular"],
["Devanagari MT", "Devanagari MT", "DevanagariMT-Bold", "Bold"],
["Devanagari Sangam MN", "Devanagari Sangam MN", "DevanagariSangamMN", "Regular"],
["Devanagari Sangam MN", "Devanagari Sangam MN", "DevanagariSangamMN-Bold", "Bold"],
["Didot", "Didot", "Didot", "Regular"],
["Didot", "Didot", "Didot-Italic", "Italic"],
["Didot", "Didot", "Didot-Bold", "Bold"],
["DIN Alternate", "DIN Alternate", "DINAlternate-Bold", "Bold"],
["DIN Condensed", "DIN Condensed", "DINCondensed-Bold", "Bold"],
["Diwan Kufi", "Diwan Kufi", "DiwanKufi", "Regular"],
["Diwan Thuluth", "Diwan Thuluth", "DiwanThuluth", "Regular"],
["Euphemia UCAS", "Euphemia UCAS", "EuphemiaUCAS", "Regular"],
["Euphemia UCAS", "Euphemia UCAS", "EuphemiaUCAS-Italic", "Italic"],
["Euphemia UCAS", "Euphemia UCAS", "EuphemiaUCAS-Bold", "Bold"],
["Farah", "Farah", "Farah", "Regular"],
["Farisi", "Farisi", "Farisi", "Regular"],
["Futura", "Futura", "Futura-Medium", "Medium"],
["Futura", "Futura", "Futura-MediumItalic", "Medium Italic"],
["Futura", "Futura", "Futura-Bold", "Bold"],
["Futura", "Futura", "Futura-CondensedMedium", "Condensed Medium"],
["Futura", "Futura", "Futura-CondensedExtraBold", "Condensed ExtraBold"],
["Galvji", "Galvji", "Galvji", "Regular"],
["Galvji", "Galvji", "Galvji-Oblique", "Oblique"],
["Galvji", "Galvji", "Galvji-Bold", "Bold"],
["Galvji", "Galvji", "Galvji-BoldOblique", "Bold Oblique"],
["GB18030 Bitmap", "GB18030 Bitmap", "GB18030Bitmap", "Regular"],
["Geeza Pro", "Geeza Pro", "GeezaPro", "Regular"],
["Geeza Pro", "Geeza Pro", "GeezaPro-Bold", "Bold"],
["Geneva", "Geneva", "Geneva", "Regular"],
["Georgia", "Georgia", "Georgia", "Regular"],
["Georgia", "Georgia", "Georgia-Italic", "Italic"],
["Georgia", "Georgia", "Georgia-Bold", "Bold"],
["Georgia", "Georgia", "Georgia-BoldItalic", "Bold Italic"],
["Gill Sans", "Gill Sans", "GillSans", "Regular"],
["Gill Sans", "Gill Sans", "GillSans-Italic", "Italic"],
["Gill Sans", "Gill Sans", "GillSans-Light", "Light"],
["Gill Sans", "Gill Sans", "GillSans-LightItalic", "Light Italic"],
["Gill Sans", "Gill Sans", "GillSans-SemiBold", "SemiBold"],
["Gill Sans", "Gill Sans", "GillSans-SemiBoldItalic", "SemiBold Italic"],
["Gill Sans", "Gill Sans", "GillSans-Bold", "Bold"],
["Gill Sans", "Gill Sans", "GillSans-BoldItalic", "Bold Italic"],
["Gill Sans", "Gill Sans", "GillSans-UltraBold", "UltraBold"],
["Grantha Sangam MN", "Grantha Sangam MN", "GranthaSangamMN-Regular", "Regular"],
["Grantha Sangam MN", "Grantha Sangam MN", "GranthaSangamMN-Bold", "Bold"],
["Gujarati MT", "Gujarati MT", "GujaratiMT", "Regular"],
["Gujarati MT", "Gujarati MT", "GujaratiMT-Bold", "Bold"],
["Gujarati Sangam MN", "Gujarati Sangam MN", "GujaratiSangamMN", "Regular"],
["Gujarati Sangam MN", "Gujarati Sangam MN", "GujaratiSangamMN-Bold", "Bold"],
["Gurmukhi MN", "Gurmukhi MN", "GurmukhiMN", "Regular"],
["Gurmukhi MN", "Gurmukhi MN", "GurmukhiMN-Bold", "Bold"],
["Gurmukhi MT", "Gurmukhi MT", "MonotypeGurmukhi", "Regular"],
["Gurmukhi Sangam MN", "Gurmukhi Sangam MN", "GurmukhiSangamMN", "Regular"],
["Gurmukhi Sangam MN", "Gurmukhi Sangam MN", "GurmukhiSangamMN-Bold", "Bold"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOS_Sans", "Regular"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOS_Sans_Italic", "Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Thin", "Thin"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-ThinItalic", "Thin Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-UltraLight", "UltraLight"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-UltraLightItalic", "UltraLight Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Light", "Light"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-LightItalic", "Light Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Medium", "Medium"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-MediumItalic", "Medium Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-SemiBold", "SemiBold"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-SemiBoldItalic", "SemiBold Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Bold", "Bold"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-BoldItalic", "Bold Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Heavy", "Heavy"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-HeavyItalic", "Heavy Italic"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-Black", "Black"],
["HarmonyOS Sans", "HarmonyOS Sans", "HarmonyOSSans-BlackItalic", "Black Italic"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOS_Sans_Condensed", "Regular"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Thin", "Thin"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-UltraLight", "UltraLight"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Light", "Light"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Medium", "Medium"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-SemiBold", "SemiBold"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Bold", "Bold"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Heavy", "Heavy"],
["HarmonyOS Sans Condensed", "HarmonyOS Sans Condensed", "HarmonyOSSansCondensed-Black", "Black"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOS_Sans_Condensed_Italic", "Regular"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Thin", "Thin"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-UltraLight", "UltraLight"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Light", "Light"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Medium", "Medium"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-SemiBold", "SemiBold"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Bold", "Bold"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Heavy", "Heavy"],
["HarmonyOS Sans Condensed Italic", "HarmonyOS Sans Condensed Italic", "HarmonyOSSansCondensedItalic-Black", "Black"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic", "Regular"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Thin", "Thin"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_UltraLight", "UltraLight"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Light", "Light"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Medium", "Medium"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_SemiBold", "SemiBold"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Bold", "Bold"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Heavy", "Heavy"],
["HarmonyOS Sans Naskh Arabic", "HarmonyOS Sans Naskh Arabic", "HarmonyOS_Sans_Naskh_Arabic_Black", "Black"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI", "Regular"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Thin", "Thin"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_UltraLight", "UltraLight"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Light", "Light"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Medium", "Medium"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_SemiBold", "SemiBold"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Bold", "Bold"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Heavy", "Heavy"],
["HarmonyOS Sans Naskh Arabic UI", "HarmonyOS Sans Naskh Arabic UI", "HarmonyOS_Sans_Naskh_Arabic_UI_Black", "Black"],
["Helvetica", "Helvetica", "Helvetica", "Regular"],
["Helvetica", "Helvetica", "Helvetica-Oblique", "Oblique"],
["Helvetica", "Helvetica", "Helvetica-Light", "Light"],
["Helvetica", "Helvetica", "Helvetica-LightOblique", "Light Oblique"],
["Helvetica", "Helvetica", "Helvetica-Bold", "Bold"],
["Helvetica", "Helvetica", "Helvetica-BoldOblique", "Bold Oblique"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue", "Regular"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-Italic", "Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-UltraLight", "UltraLight"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-UltraLightItalic", "UltraLight Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-Thin", "Thin"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-ThinItalic", "Thin Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-Light", "Light"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-LightItalic", "Light Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-Medium", "Medium"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-MediumItalic", "Medium Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-Bold", "Bold"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-BoldItalic", "Bold Italic"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-CondensedBold", "Condensed Bold"],
["Helvetica Neue", "Helvetica Neue", "HelveticaNeue-CondensedBlack", "Condensed Black"],
["Herculanum", "Herculanum", "Herculanum", "Regular"],
["Hiragino Maru Gothic ProN", "Hiragino Maru Gothic ProN", "HiraMaruProN-W4", "W4"],
["Hiragino Mincho ProN", "Hiragino Mincho ProN", "HiraMinProN-W3", "W3"],
["Hiragino Mincho ProN", "Hiragino Mincho ProN", "HiraMinProN-W6", "W6"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W0", "W0"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W1", "W1"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W2", "W2"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W3", "W3"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W4", "W4"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W5", "W5"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W6", "W6"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W7", "W7"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W8", "W8"],
["Hiragino Sans", "Hiragino Sans", "HiraginoSans-W9", "W9"],
["Hoefler Text", "Hoefler Text", "HoeflerText-Regular", "Regular"],
["Hoefler Text", "Hoefler Text", "HoeflerText-Ornaments", "Ornaments"],
["Hoefler Text", "Hoefler Text", "HoeflerText-Italic", "Italic"],
["Hoefler Text", "Hoefler Text", "HoeflerText-Black", "Black"],
["Hoefler Text", "Hoefler Text", "HoeflerText-BlackItalic", "Black Italic"],
["Impact", "Impact", "Impact", "Regular"],
["InaiMathi", "InaiMathi", "InaiMathi", "Regular"],
["InaiMathi", "InaiMathi", "InaiMathi-Bold", "Bold"],
["ITF Devanagari", "ITF Devanagari", "ITFDevanagari-Book", "Book"],
["ITF Devanagari", "ITF Devanagari", "ITFDevanagari-Light", "Light"],
["ITF Devanagari", "ITF Devanagari", "ITFDevanagari-Medium", "Medium"],
["ITF Devanagari", "ITF Devanagari", "ITFDevanagari-Demi", "Demi"],
["ITF Devanagari", "ITF Devanagari", "ITFDevanagari-Bold", "Bold"],
["ITF Devanagari Marathi", "ITF Devanagari Marathi", "ITFDevanagariMarathi-Book", "Book"],
["ITF Devanagari Marathi", "ITF Devanagari Marathi", "ITFDevanagariMarathi-Light", "Light"],
["ITF Devanagari Marathi", "ITF Devanagari Marathi", "ITFDevanagariMarathi-Medium", "Medium"],
["ITF Devanagari Marathi", "ITF Devanagari Marathi", "ITFDevanagariMarathi-Demi", "Demi"],
["ITF Devanagari Marathi", "ITF Devanagari Marathi", "ITFDevanagariMarathi-Bold", "Bold"],
["Kailasa", "Kailasa", "Kailasa", "Regular"],
["Kailasa", "Kailasa", "Kailasa-Bold", "Bold"],
["Kannada MN", "Kannada MN", "KannadaMN", "Regular"],
["Kannada MN", "Kannada MN", "KannadaMN-Bold", "Bold"],
["Kannada Sangam MN", "Kannada Sangam MN", "KannadaSangamMN", "Regular"],
["Kannada Sangam MN", "Kannada Sangam MN", "KannadaSangamMN-Bold", "Bold"],
["Kefa III", "Kefa III", "KefaIII-Regular", "Regular"],
["Kefa III", "Kefa III", "KefaIII-Light", "Light"],
["Kefa III", "Kefa III", "KefaIII-Bold", "Bold"],
["Kefa III", "Kefa III", "KefaIII-ExtraBold", "ExtraBold"],
["Khmer MN", "Khmer MN", "KhmerMN", "Regular"],
["Khmer MN", "Khmer MN", "KhmerMN-Bold", "Bold"],
["Khmer Sangam MN", "Khmer Sangam MN", "KhmerSangamMN", "Regular"],
["Kohinoor Bangla", "Kohinoor Bangla", "KohinoorBangla-Regular", "Regular"],
["Kohinoor Bangla", "Kohinoor Bangla", "KohinoorBangla-Light", "Light"],
["Kohinoor Bangla", "Kohinoor Bangla", "KohinoorBangla-Medium", "Medium"],
["Kohinoor Bangla", "Kohinoor Bangla", "KohinoorBangla-Semibold", "Semibold"],
["Kohinoor Bangla", "Kohinoor Bangla", "KohinoorBangla-Bold", "Bold"],
["Kohinoor Devanagari", "Kohinoor Devanagari", "KohinoorDevanagari-Regular", "Regular"],
["Kohinoor Devanagari", "Kohinoor Devanagari", "KohinoorDevanagari-Light", "Light"],
["Kohinoor Devanagari", "Kohinoor Devanagari", "KohinoorDevanagari-Medium", "Medium"],
["Kohinoor Devanagari", "Kohinoor Devanagari", "KohinoorDevanagari-Semibold", "Semibold"],
["Kohinoor Devanagari", "Kohinoor Devanagari", "KohinoorDevanagari-Bold", "Bold"],
["Kohinoor Gujarati", "Kohinoor Gujarati", "KohinoorGujarati-Regular", "Regular"],
["Kohinoor Gujarati", "Kohinoor Gujarati", "KohinoorGujarati-Light", "Light"],
["Kohinoor Gujarati", "Kohinoor Gujarati", "KohinoorGujarati-Medium", "Medium"],
["Kohinoor Gujarati", "Kohinoor Gujarati", "KohinoorGujarati-Semibold", "Semibold"],
["Kohinoor Gujarati", "Kohinoor Gujarati", "KohinoorGujarati-Bold", "Bold"],
["Kohinoor Telugu", "Kohinoor Telugu", "KohinoorTelugu-Regular", "Regular"],
["Kohinoor Telugu", "Kohinoor Telugu", "KohinoorTelugu-Light", "Light"],
["Kohinoor Telugu", "Kohinoor Telugu", "KohinoorTelugu-Medium", "Medium"],
["Kohinoor Telugu", "Kohinoor Telugu", "KohinoorTelugu-Semibold", "Semibold"],
["Kohinoor Telugu", "Kohinoor Telugu", "KohinoorTelugu-Bold", "Bold"],
["Kokonor", "Kokonor", "Kokonor", "Regular"],
["Krungthep", "Krungthep", "Krungthep", "Regular"],
["KufiStandardGK", "KufiStandardGK", "KufiStandardGK", "Regular"],
["Lao MN", "Lao MN", "LaoMN", "Regular"],
["Lao MN", "Lao MN", "LaoMN-Bold", "Bold"],
["Lao Sangam MN", "Lao Sangam MN", "LaoSangamMN", "Regular"],
["Lucida Grande", "Lucida Grande", "LucidaGrande", "Regular"],
["Lucida Grande", "Lucida Grande", "LucidaGrande-Bold", "Bold"],
["Luminari", "Luminari", "Luminari-Regular", "Regular"],
["Malayalam MN", "Malayalam MN", "MalayalamMN", "Regular"],
["Malayalam MN", "Malayalam MN", "MalayalamMN-Bold", "Bold"],
["Malayalam Sangam MN", "Malayalam Sangam MN", "MalayalamSangamMN", "Regular"],
["Malayalam Sangam MN", "Malayalam Sangam MN", "MalayalamSangamMN-Bold", "Bold"],
["Marker Felt", "Marker Felt", "MarkerFelt-Thin", "Thin"],
["Marker Felt", "Marker Felt", "MarkerFelt-Wide", "Wide"],
["Menlo", "Menlo", "Menlo-Regular", "Regular"],
["Menlo", "Menlo", "Menlo-Italic", "Italic"],
["Menlo", "Menlo", "Menlo-Bold", "Bold"],
["Menlo", "Menlo", "Menlo-BoldItalic", "Bold Italic"],
["Microsoft Sans Serif", "Microsoft Sans Serif", "MicrosoftSansSerif", "Regular"],
["Mishafi", "Mishafi", "DiwanMishafi", "Regular"],
["Mishafi Gold", "Mishafi Gold", "DiwanMishafiGold", "Regular"],
["Monaco", "Monaco", "Monaco", "Regular"],
["Mshtakan", "Mshtakan", "Mshtakan", "Regular"],
["Mshtakan", "Mshtakan", "MshtakanOblique", "Oblique"],
["Mshtakan", "Mshtakan", "MshtakanBold", "Bold"],
["Mshtakan", "Mshtakan", "MshtakanBoldOblique", "BoldOblique"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-Regular", "Regular"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-ExtraLight", "ExtraLight"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-Light", "Light"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-Medium", "Medium"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-SemiBold", "SemiBold"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-Bold", "Bold"],
["Mukta Mahee", "Mukta Mahee", "MuktaMahee-ExtraBold", "ExtraBold"],
["Muna", "Muna", "Muna", "Regular"],
["Muna", "Muna", "MunaBold", "Bold"],
["Muna", "Muna", "MunaBlack", "Black"],
["Myanmar MN", "Myanmar MN", "MyanmarMN", "Regular"],
["Myanmar MN", "Myanmar MN", "MyanmarMN-Bold", "Bold"],
["Myanmar Sangam MN", "Myanmar Sangam MN", "MyanmarSangamMN", "Regular"],
["Myanmar Sangam MN", "Myanmar Sangam MN", "MyanmarSangamMN-Bold", "Bold"],
["Nadeem", "Nadeem", "Nadeem", "Regular"],
["New Peninim MT", "New Peninim MT", "NewPeninimMT", "Regular"],
["New Peninim MT", "New Peninim MT", "NewPeninimMT-Inclined", "Inclined"],
["New Peninim MT", "New Peninim MT", "NewPeninimMT-Bold", "Bold"],
["New Peninim MT", "New Peninim MT", "NewPeninimMT-BoldInclined", "Bold Inclined"],
["Noteworthy", "Noteworthy", "Noteworthy-Light", "Light"],
["Noteworthy", "Noteworthy", "Noteworthy-Bold", "Bold"],
["Noto Nastaliq Urdu", "Noto Nastaliq Urdu", "NotoNastaliqUrdu", "Regular"],
["Noto Nastaliq Urdu", "Noto Nastaliq Urdu", "NotoNastaliqUrdu-Bold", "Bold"],
["Noto Sans Batak", "Noto Sans Batak", "NotoSansBatak-Regular", "Regular"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Regular", "Regular"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-ExtraLight", "ExtraLight"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Thin", "Thin"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Light", "Light"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Medium", "Medium"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-SemiBold", "SemiBold"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Bold", "Bold"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-ExtraBold", "ExtraBold"],
["Noto Sans Kannada", "Noto Sans Kannada", "NotoSansKannada-Black", "Black"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Regular", "Regular"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-ExtraLight", "ExtraLight"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Thin", "Thin"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Light", "Light"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Medium", "Medium"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-SemiBold", "SemiBold"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Bold", "Bold"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-ExtraBold", "ExtraBold"],
["Noto Sans Myanmar", "Noto Sans Myanmar", "NotoSansMyanmar-Black", "Black"],
["Noto Sans NKo", "Noto Sans NKo", "NotoSansNKo-Regular", "Regular"],
["Noto Sans Oriya", "Noto Sans Oriya", "NotoSansOriya", "Regular"],
["Noto Sans Oriya", "Noto Sans Oriya", "NotoSansOriya-Bold", "Bold"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular", "Regular"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_Thin", "Thin"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_ExtraLight", "ExtraLight"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_Light", "Light"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_Medium", "Medium"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_SemiBold", "SemiBold"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_Bold", "Bold"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_ExtraBold", "ExtraBold"],
["Noto Sans Syriac", "Noto Sans Syriac", "NotoSansSyriac-Regular_Black", "Black"],
["Noto Sans Tagalog", "Noto Sans Tagalog", "NotoSansTagalog-Regular", "Regular"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Regular", "Regular"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-ExtraLight", "ExtraLight"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Thin", "Thin"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Light", "Light"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Medium", "Medium"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-SemiBold", "SemiBold"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Bold", "Bold"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-ExtraBold", "ExtraBold"],
["Noto Serif Myanmar", "Noto Serif Myanmar", "NotoSerifMyanmar-Black", "Black"],
["Optima", "Optima", "Optima-Regular", "Regular"],
["Optima", "Optima", "Optima-Italic", "Italic"],
["Optima", "Optima", "Optima-Bold", "Bold"],
["Optima", "Optima", "Optima-BoldItalic", "Bold Italic"],
["Optima", "Optima", "Optima-ExtraBlack", "ExtraBlack"],
["Oriya MN", "Oriya MN", "OriyaMN", "Regular"],
["Oriya MN", "Oriya MN", "OriyaMN-Bold", "Bold"],
["Oriya Sangam MN", "Oriya Sangam MN", "OriyaSangamMN", "Regular"],
["Oriya Sangam MN", "Oriya Sangam MN", "OriyaSangamMN-Bold", "Bold"],
["Palatino", "Palatino", "Palatino-Roman", "Regular"],
["Palatino", "Palatino", "Palatino-Italic", "Italic"],
["Palatino", "Palatino", "Palatino-Bold", "Bold"],
["Palatino", "Palatino", "Palatino-BoldItalic", "Bold Italic"],
["Papyrus", "Papyrus", "Papyrus", "Regular"],
["Papyrus", "Papyrus", "Papyrus-Condensed", "Condensed"],
["Party LET", "Party LET", "PartyLetPlain", "Plain"],
["Phosphate", "Phosphate", "Phosphate-Inline", "Inline"],
["Phosphate", "Phosphate", "Phosphate-Solid", "Solid"],
["Plantagenet Cherokee", "Plantagenet Cherokee", "PlantagenetCherokee", "Regular"],
["PT Mono", "PT Mono", "PTMono-Regular", "Regular"],
["PT Mono", "PT Mono", "PTMono-Bold", "Bold"],
["PT Sans", "PT Sans", "PTSans-Regular", "Regular"],
["PT Sans", "PT Sans", "PTSans-Italic", "Italic"],
["PT Sans", "PT Sans", "PTSans-Bold", "Bold"],
["PT Sans", "PT Sans", "PTSans-BoldItalic", "Bold Italic"],
["PT Sans Caption", "PT Sans Caption", "PTSans-Caption", "Regular"],
["PT Sans Caption", "PT Sans Caption", "PTSans-CaptionBold", "Bold"],
["PT Sans Narrow", "PT Sans Narrow", "PTSans-Narrow", "Regular"],
["PT Sans Narrow", "PT Sans Narrow", "PTSans-NarrowBold", "Bold"],
["PT Serif", "PT Serif", "PTSerif-Regular", "Regular"],
["PT Serif", "PT Serif", "PTSerif-Italic", "Italic"],
["PT Serif", "PT Serif", "PTSerif-Bold", "Bold"],
["PT Serif", "PT Serif", "PTSerif-BoldItalic", "Bold Italic"],
["PT Serif Caption", "PT Serif Caption", "PTSerif-Caption", "Regular"],
["PT Serif Caption", "PT Serif Caption", "PTSerif-CaptionItalic", "Italic"],
["Raanana", "Raanana", "Raanana", "Regular"],
["Raanana", "Raanana", "RaananaBold", "Bold"],
["Rockwell", "Rockwell", "Rockwell-Regular", "Regular"],
["Rockwell", "Rockwell", "Rockwell-Italic", "Italic"],
["Rockwell", "Rockwell", "Rockwell-Bold", "Bold"],
["Rockwell", "Rockwell", "Rockwell-BoldItalic", "Bold Italic"],
["Sana", "Sana", "Sana", "Regular"],
["Sathu", "Sathu", "Sathu", "Regular"],
["Savoye LET", "Savoye LET", "SavoyeLetPlain", "Plain"],
["Shree Devanagari 714", "Shree Devanagari 714", "ShreeDev0714", "Regular"],
["Shree Devanagari 714", "Shree Devanagari 714", "ShreeDev0714-Italic", "Italic"],
["Shree Devanagari 714", "Shree Devanagari 714", "ShreeDev0714-Bold", "Bold"],
["Shree Devanagari 714", "Shree Devanagari 714", "ShreeDev0714-BoldItalic", "Bold Italic"],
["SignPainter", "SignPainter", "SignPainter-HouseScript", "HouseScript"],
["SignPainter", "SignPainter", "SignPainter-HouseScriptSemibold", "HouseScript Semibold"],
["Silom", "Silom", "Silom", "Regular"],
["Sinhala MN", "Sinhala MN", "SinhalaMN", "Regular"],
["Sinhala MN", "Sinhala MN", "SinhalaMN-Bold", "Bold"],
["Sinhala Sangam MN", "Sinhala Sangam MN", "SinhalaSangamMN", "Regular"],
["Sinhala Sangam MN", "Sinhala Sangam MN", "SinhalaSangamMN-Bold", "Bold"],
["Skia", "Skia", "Skia-Regular", "Regular"],
["Skia", "Skia", "Skia-Regular_Light", "Light"],
["Skia", "Skia", "Skia-Regular_Bold", "Bold"],
["Skia", "Skia", "Skia-Regular_Black", "Black"],
["Skia", "Skia", "Skia-Regular_Extended", "Extended"],
["Skia", "Skia", "Skia-Regular_Light-Extended", "Light Extended"],
["Skia", "Skia", "Skia-Regular_Black-Extended", "Black Extended"],
["Skia", "Skia", "Skia-Regular_Condensed", "Condensed"],
["Skia", "Skia", "Skia-Regular_Light-Condensed", "Light Condensed"],
["Skia", "Skia", "Skia-Regular_Black-Condensed", "Black Condensed"],
["Snell Roundhand", "Snell Roundhand", "SnellRoundhand", "Regular"],
["Snell Roundhand", "Snell Roundhand", "SnellRoundhand-Bold", "Bold"],
["Snell Roundhand", "Snell Roundhand", "SnellRoundhand-Black", "Black"],
["STIX Two Math", "STIX Two Math", "STIXTwoMath-Regular", "Regular"],
["STIX Two Text", "STIX Two Text", "STIXTwoText", "Regular"],
["STIX Two Text", "STIX Two Text", "STIXTwoText-Italic", "Italic"],
["STIX Two Text", "STIX Two Text", "STIXTwoText_Medium", "Medium"],
["STIX Two Text", "STIX Two Text", "STIXTwoText-Italic_Medium-Italic", "Medium Italic"],
["STIX Two Text", "STIX Two Text", "STIXTwoText_SemiBold", "SemiBold"],
["STIX Two Text", "STIX Two Text", "STIXTwoText-Italic_SemiBold-Italic", "SemiBold Italic"],
["STIX Two Text", "STIX Two Text", "STIXTwoText_Bold", "Bold"],
["STIX Two Text", "STIX Two Text", "STIXTwoText-Italic_Bold-Italic", "Bold Italic"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-Text", "Text"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-Light", "Light"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-Medium", "Medium"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-SemiBold", "Semi Bold"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-Bold", "Bold"],
["Sukhumvit Set", "Sukhumvit Set", "SukhumvitSet-Thin", "Thin"],
["Symbol", "Symbol", "Symbol", "Regular"],
["Tahoma", "Tahoma", "Tahoma", "Regular"],
["Tahoma", "Tahoma", "Tahoma-Bold", "Bold"],
["Tamil MN", "Tamil MN", "TamilMN", "Regular"],
["Tamil MN", "Tamil MN", "TamilMN-Bold", "Bold"],
["Tamil Sangam MN", "Tamil Sangam MN", "TamilSangamMN", "Regular"],
["Tamil Sangam MN", "Tamil Sangam MN", "TamilSangamMN-Bold", "Bold"],
["Telugu MN", "Telugu MN", "TeluguMN", "Regular"],
["Telugu MN", "Telugu MN", "TeluguMN-Bold", "Bold"],
["Telugu Sangam MN", "Telugu Sangam MN", "TeluguSangamMN", "Regular"],
["Telugu Sangam MN", "Telugu Sangam MN", "TeluguSangamMN-Bold", "Bold"],
["Thonburi", "Thonburi", "Thonburi", "Regular"],
["Thonburi", "Thonburi", "Thonburi-Light", "Light"],
["Thonburi", "Thonburi", "Thonburi-Bold", "Bold"],
["Times New Roman", "Times New Roman", "TimesNewRomanPSMT", "Regular"],
["Times New Roman", "Times New Roman", "TimesNewRomanPS-ItalicMT", "Italic"],
["Times New Roman", "Times New Roman", "TimesNewRomanPS-BoldMT", "Bold"],
["Times New Roman", "Times New Roman", "TimesNewRomanPS-BoldItalicMT", "Bold Italic"],
["Trattatello", "Trattatello", "Trattatello", "Regular"],
["Trebuchet MS", "Trebuchet MS", "TrebuchetMS", "Regular"],
["Trebuchet MS", "Trebuchet MS", "TrebuchetMS-Italic", "Italic"],
["Trebuchet MS", "Trebuchet MS", "TrebuchetMS-Bold", "Bold"],
["Trebuchet MS", "Trebuchet MS", "Trebuchet-BoldItalic", "Bold Italic"],
["Verdana", "Verdana", "Verdana", "Regular"],
["Verdana", "Verdana", "Verdana-Italic", "Italic"],
["Verdana", "Verdana", "Verdana-Bold", "Bold"],
["Verdana", "Verdana", "Verdana-BoldItalic", "Bold Italic"],
["Waseem", "Waseem", "Waseem", "Regular"],
["Waseem", "Waseem", "WaseemLight", "Light"],
["Webdings", "Webdings", "Webdings", "Regular"],
["Wingdings", "Wingdings", "Wingdings-Regular", "Regular"],
["Wingdings 2", "Wingdings 2", "Wingdings2", "Regular"],
["Wingdings 3", "Wingdings 3", "Wingdings3", "Regular"],
["Zapf Dingbats", "Zapf Dingbats", "ZapfDingbatsITC", "Regular"],
["Zapfino", "Zapfino", "Zapfino", "Regular"]
]
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s_-]/g,'')
const weights={Light:300,Regular:400,Bold:700}
const themes=[
 ['Arial',[],true,'Helvetica'],
 ['方正兰亭黑体简',['FZLanTingHeiS-R-GB','FZLanTingHeiS'],true,'PingFang SC'],
 ['黑体',['SimHei'],false,'Heiti SC'],
 ['HuaweiSans',['Huawei Sans'],true,'HarmonyOS Sans'],
 ['宋体',['SimSun'],false,'Songti SC'],
 ['微软雅黑',['Microsoft YaHei'],true,'PingFang SC']
].map(([name,aliases,multi,fallback])=>({name,aliases:[name,...aliases],multi,fallback,id:'theme:'+name}))
let local
function load(rows){
 const groups=new Map()
 for(const [family,label,ps,style] of rows){
  if(!groups.has(family)) groups.set(family,{name:label||family,aliases:[family,label||family],styles:[],id:'local:'+family})
  const f=groups.get(family)
  f.aliases.push(ps); f.styles.push(style)
 }
 local=[...groups.values()].sort((a,b)=>a.name.localeCompare(b.name,'zh-CN'))
 for(const f of themes){
  f.match=local.find(l=>f.aliases.some(a=>l.aliases.some(b=>norm(a)===norm(b))))
 }
}
load(snapshot)
function familyKey(f){return norm(f.match?.aliases[0]||f.aliases[0])}
const css=f=>[...new Set([...f.aliases.slice(0,2),f.match?.aliases[0],f.fallback].filter(Boolean))].map(x=>JSON.stringify(x)).join(',')+', sans-serif'


Object.defineProperty(__exports,"norm",{enumerable:true,get:()=>norm});
Object.defineProperty(__exports,"themes",{enumerable:true,get:()=>themes});
Object.defineProperty(__exports,"local",{enumerable:true,get:()=>local});
Object.defineProperty(__exports,"css",{enumerable:true,get:()=>css});
Object.defineProperty(__exports,"weights",{enumerable:true,get:()=>weights});
Object.defineProperty(__exports,"familyKey",{enumerable:true,get:()=>familyKey});
},
110:(__exports,__require)=>{

// V48 mail picker shared by the two compose color commands.
const markup = `<section hidden popover="auto" id="mailPicker" role="dialog" class="tui-component tui-color-picker" data-component="color-picker" data-renderer-key="color-picker" data-logical-component="ColorPicker/Tablet" data-variant="default" data-state="default" data-framework="html" data-color-value="FA2A2F" aria-label="颜色编辑器">
<h3 class="tui-color-picker__title" data-slot="title" data-typography-role="title-s">颜色选择</h3>
<div class="tui-color-picker__tabs" role="tablist" aria-label="颜色模式">
<button type="button" class="tui-color-picker__tab is-selected" role="tab" aria-selected="true" data-color-picker-tab="color-card">色卡</button>
<button type="button" class="tui-color-picker__tab" role="tab" aria-selected="false" data-color-picker-tab="slider">滑块</button>
<button type="button" class="tui-color-picker__tab" role="tab" aria-selected="false" data-color-picker-tab="color-disc">色盘</button>
</div>
<div class="cards">
</div>
<canvas width="176" height="176" aria-label="色盘" hidden>
</canvas>
<button type="button" class="tui-color-picker__mode" data-color-picker-mode aria-label="颜色模式：HSB">
<span data-slot="mode" data-typography-role="body-l">HSB</span>
<span class="tui-color-picker__mode-icon" aria-hidden="true">
</span>
</button>
<div class="tui-color-picker__controls">
<label class="tui-color-picker__field" data-axis="hue">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Hue</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Hue" data-color-picker-axis="hue" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
<label class="tui-color-picker__field" data-axis="saturation">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Saturation</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Saturation" data-color-picker-axis="saturation" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
<label class="tui-color-picker__field" data-axis="brightness">
<span class="tui-color-picker__field-label" data-typography-role="body-m">Brightness</span>
<span class="tui-color-picker__track-row">
<input class="tui-color-picker__track" type="range" min="0" max="360" value="360" aria-label="Brightness" data-color-picker-axis="brightness" />
<output class="tui-color-picker__value" data-color-picker-value data-typography-role="body-s">360</output>
</span>
</label>
</div>
<div class="tui-color-picker__divider" role="separator">
</div>
<div class="tui-color-picker__summary">
<span class="tui-color-picker__summary-main">
<span class="tui-color-picker__swatch" data-slot="preview" aria-label="当前颜色">
</span>
<button type="button" class="tui-color-picker__eyedropper" data-slot="eyedropper" aria-label="吸取颜色">
<svg class="tui-color-picker__eyedropper-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" data-icon-manual-fallback="color-picker/eyedropper" data-source="pixso">
<path d="M12.7092 5.73192C12.187 5.20968 11.3402 5.20968 10.818 5.73192C10.2958 6.25416 10.2958 7.10088 10.818 7.62312L12.1787 8.98384L3.66864 17.4946C3.0485 18.1147 2.91928 19.0399 3.28102 19.7871L3.19584 19.8586C2.93472 20.1197 2.93472 20.543 3.19584 20.8042C3.45696 21.0653 3.88032 21.0653 4.14144 20.8042L4.21286 20.719C4.96012 21.0807 5.8853 20.9515 6.50544 20.3314L15.0155 11.8206L16.4916 13.2967C17.0138 13.819 17.8606 13.819 18.3828 13.2967C18.905 12.7745 18.905 11.9278 18.3828 11.4055L17.3798 10.4026L20.2166 7.56576C21.2611 6.52128 21.2611 4.82784 20.2166 3.78336C19.1722 2.73888 17.4787 2.73888 16.4342 3.78336L13.5974 6.62016L12.7092 5.73192ZM4.61398 18.4405L13.1241 9.92978L14.0697 10.8754L5.55958 19.3861C5.29846 19.6472 4.8751 19.6472 4.61398 19.3861C4.35286 19.125 4.35286 19.6472 4.61398 18.4405Z" fill="currentColor" />
</svg>
</button>
</span>
<label class="tui-color-picker__hex" data-slot="hex">
<span data-typography-role="body-s">色值 #</span>
<input class="tui-color-picker__hex-input" type="text" value="FA2A2F" maxlength="6" inputmode="text" aria-label="十六进制色值" data-color-picker-hex />
</label>
</div>
<div class="tui-color-picker__favorites" data-slot="favorites">
<span class="tui-color-picker__favorites-label" data-typography-role="body-s">收藏</span>
<div class="tui-color-picker__favorites-grid">
<button type="button" class="tui-color-picker__favorite tui-color-picker__favorite--add" data-color-picker-add aria-label="添加收藏色">+</button>
</div>
</div>
</section>`

function createColorPicker(bar, restore) {
  const document = bar.ownerDocument
  const template = document.createElement('template')
  template.innerHTML = markup
  const panel = template.content.firstElementChild
  const q = (s) => panel.querySelector(s),
    all = (s) => Array.from(panel.querySelectorAll(s))
  const hex = q('[data-color-picker-hex]'),
    tabs = all('[role=tab]'),
    tracks = all('input[type=range]'),
    mode = q('[data-color-picker-mode]'),
    disc = q('canvas'),
    grid = q('.cards'),
    favorites = q('.tui-color-picker__favorites-grid')
  let target = null,
    rgb = [0, 0, 0],
    hsb = [0, 0, 0],
    tab = 0,
    useRGB = false,
    saved = []
  const palette =
    'FFFFFF E1E4EA ADB4BF 737B88 444B57 242B36 16191F 080808 000000 FFD6D9 FFE2CE FFF08A DAF6C9 BEF1EC CBE7FF D3DFFF EAD8FF FFD9EC FF8D95 FFB679 FFDA4D 94DA72 5DD6C3 69B9FF 819EFF BE91FF F88AC4 E84026 F78122 FFC400 47B04B 00AA95 008FF5 0A59F7 8644DD E83288 A41625 A24B0A 926000 207330 00695C 00588B 123698 57248F 9F1B61'.split(
      ' ',
    )
  const fromHSV = ([h, s, v]) =>
    [5, 3, 1].map((n) => {
      let k = (n + h / 60) % 6
      return Math.round(
        2.55 * v * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))),
      )
    })
  function toHSV([r, g, b]) {
    const v = Math.max(r, g, b),
      d = v - Math.min(r, g, b)
    return [
      d
        ? ((v === r
            ? (g - b) / d
            : v === g
              ? (b - r) / d + 2
              : (r - g) / d + 4) *
            60 +
            360) %
          360
        : 0,
      v ? (100 * d) / v : 0,
      (100 * v) / 255,
    ]
  }
  const code = () =>
    rgb
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  function read(v) {
    rgb = v
      .replace('#', '')
      .match(/../g)
      .map((x) => parseInt(x, 16))
    hsb = toHSV(rgb)
  }

  function close() {
    if (panel.matches(':popover-open')) panel.hidePopover()
  }
  panel.onbeforetoggle = (e) => {
    const open = e.newState === 'open'
    target?.trigger.setAttribute('aria-expanded', String(open))
    if (!open) {
      target = null
      document.defaultView.removeEventListener('resize', close)
    }
  }
  function apply(keepOpen = false) {
    if (!target) return
    const { commit } = target
    const focus = keepOpen && document.activeElement
    const caret = focus === hex ? hex.selectionStart : null
    if (!keepOpen) close()
    commit('#' + code(), keepOpen)
    if (focus && panel.contains(focus)) {
      focus.focus({ preventScroll: true })
      if (focus === hex) hex.setSelectionRange(caret, caret)
    }
  }
  function paint() {
    q('[data-slot=preview]').style.backgroundColor = '#' + code()
    panel.dataset.colorValue = code()
    hex.value = code()
    hex.removeAttribute('aria-invalid')
    all('[data-shade]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.shade === code())),
    )
    tabs.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === tab))
      b.classList.toggle('is-selected', i === tab)
    })
    grid.hidden = tab !== 0
    disc.hidden = tab !== 2
    mode.hidden = tab !== 1
    q('[data-slot=mode]').textContent = useRGB ? 'RGB' : 'HSB'
    mode.setAttribute('aria-label', '颜色模式：' + (useRGB ? 'RGB' : 'HSB'))
    const raw = useRGB && tab === 1,
      values = raw ? rgb : hsb
    tracks.forEach((t, i) => {
      let row = t.closest('label'),
        name = (raw ? ['红', '绿', '蓝'] : ['色相', '饱和度', '亮度'])[i]
      row.hidden = tab === 0 || (tab === 2 && i < 2)
      row.querySelector('.tui-color-picker__field-label').textContent = name
      t.setAttribute('aria-label', name)
      t.max = raw ? 255 : i === 0 ? 360 : 100
      t.value = Math.round(values[i])
      row.querySelector('output').textContent =
        t.value + (!raw && i > 0 ? '%' : '')
      let stops = Array.from({ length: 7 }, (_, j) => {
        let a = values.slice()
        a[i] = (j * t.max) / 6
        return 'rgb(' + (raw ? a : fromHSV(a)).join(',') + ')'
      })
      t.style.background = 'linear-gradient(90deg,' + stops.join(',') + ')'
    })
    if (tab === 2) {
      let ctx = disc.getContext('2d'),
        im = ctx.createImageData(176, 176)
      for (let i = 0; i < 176 * 176; i++) {
        let x = (i % 176) - 88,
          y = Math.floor(i / 176) - 88,
          r = Math.hypot(x, y)
        if (r <= 88)
          im.data.set(
            [
              ...fromHSV([
                ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
                (100 * r) / 88,
                hsb[2],
              ]),
              255,
            ],
            4 * i,
          )
      }
      ctx.putImageData(im, 0, 0)
      let a = (hsb[0] * Math.PI) / 180
      ctx.beginPath()
      ctx.arc(
        88 + 0.84 * hsb[1] * Math.cos(a),
        88 + 0.84 * hsb[1] * Math.sin(a),
        5,
        0,
        2 * Math.PI,
      )
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.lineWidth = 1
      ctx.strokeStyle = '#333'
      ctx.stroke()
    }
  }
  function chip(v) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'tui-color-picker__favorite'
    b.dataset.shade = v
    b.style.background = '#' + v
    b.title = '#' + v
    b.setAttribute('aria-label', b.title)
    b.onclick = () => {
      read(v)
      paint()
      apply()
    }
    return b
  }
  grid.replaceChildren(...palette.map(chip))
  const add = q('[data-color-picker-add]')
  favorites.replaceChildren(add)
  add.onclick = () => {
    saved = [code(), ...saved.filter((x) => x !== code())].slice(0, 8)
    favorites.replaceChildren(add, ...saved.map(chip))
    paint()
  }
  tabs.forEach(
    (b, i) =>
      (b.onclick = () => {
        tab = i
        paint()
      }),
  )
  mode.onclick = () => {
    useRGB = !useRGB
    paint()
  }
  tracks.forEach(
    (t, i) =>
      (t.oninput = () => {
        if (useRGB && tab === 1) {
          rgb[i] = +t.value
          hsb = toHSV(rgb)
        } else {
          hsb[i] = +t.value
          rgb = fromHSV(hsb)
        }
        paint()
        apply(true)
      }),
  )
  function point(e) {
    const r = disc.getBoundingClientRect(),
      x = e.clientX - r.left - 88,
      y = e.clientY - r.top - 88
    hsb = [
      ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
      Math.min(100, Math.hypot(x, y) / 0.88),
      hsb[2] || 100,
    ]
    rgb = fromHSV(hsb)
    paint()
    apply(true)
  }
  disc.onpointerdown = (e) => {
    disc.setPointerCapture(e.pointerId)
    point(e)
  }
  disc.onpointermove = (e) => {
    if (disc.hasPointerCapture(e.pointerId)) point(e)
  }
  function submit() {
    if (!/^[0-9a-f]{6}$/i.test(hex.value)) {
      hex.setAttribute('aria-invalid', 'true')
      hex.focus()
      hex.select()
      return
    }
    close()
    restore()
  }
  hex.oninput = () => {
    if (/^[0-9a-f]{6}$/i.test(hex.value)) {
      read(hex.value)
      paint()
      apply(true)
    }
  }
  hex.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  const eye = q('[data-slot=eyedropper]')
  eye.hidden = !window.EyeDropper
  eye.onclick = async () => {
    try {
      const owner = target
      const c = await new EyeDropper().open()
      if (!owner || target !== owner) return
      read(c.sRGBHex)
      paint()
      apply()
    } catch {}
  }

  function position() {
    if (!target) return
    const r = target.split.getBoundingClientRect()
    panel.style.left =
      Math.max(8, Math.min(innerWidth - panel.offsetWidth - 8, r.left)) + 'px'
    panel.style.top =
      Math.max(
        8,
        Math.min(innerHeight - panel.offsetHeight - 8, r.bottom + 4),
      ) + 'px'
  }
  new ResizeObserver(position).observe(panel)
  panel.oninput = panel.onmousedown = panel.onclick = (e) => e.stopPropagation()
  bar.addEventListener('format-resize', close)
  return (split, trigger, value, commit) => {
    const same = target?.trigger === trigger
    close()
    if (same) return
    target = { split, trigger, commit }
    split.append(panel)
    trigger.popoverTargetElement = panel
    q('h3').textContent =
      split.dataset.split === 'foreColor' ? '字体颜色' : '背景颜色'
    read(value)
    tab = 0
    paint()
    panel.hidden = false
    panel.showPopover()
    panel.scrollTop = 0
    position()
    document.defaultView.addEventListener('resize', close)
  }
}

Object.defineProperty(__exports,"createColorPicker",{enumerable:true,get:()=>createColorPicker});
}};const __cache={};function __require(id){if(__cache[id])return __cache[id];const exports=__cache[id]={};__modules[id](exports,__require);return exports;}__require(0);})();
