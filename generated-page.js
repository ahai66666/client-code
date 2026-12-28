import { renderHtmlComponent } from "./components/index.js";
import { renderPatternHtml } from "./components/_runtime/packages/pattern-runtime/src/index.js";

export const patternContract = {
  "id": "pattern-b-three-pane",
  "source": "assets/design-system/pattern-contracts.json",
  "schemaVersion": 1,
  "patternDigest": "d6214cd479aa006ea260d7cd8fd68c1b85fac4f1f13b0bd2f2f9ea764810b2eb",
  "structureDigest": "5dbb1e1ac84384131cec98e912071840f8810769ab43aba1d809f20d520ed935"
};
export const titlebarScene = {
  "schemaVersion": 1,
  "kind": "text-to-ui-titlebar-scene",
  "preset": "pattern-b-three-pane-default-titlebar",
  "source": {
    "path": "assets/design-system/titlebar-scene-contracts.json",
    "digest": "c7abd250d8ed40424f0af5484faa7824c0b2ce66970ab85b221fa1bb7b25ba80"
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
export const runtimePatternContract = {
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
export const pageBlueprint = {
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
export const pageContentRecipes = {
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
export const stylePlan = {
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
export const behaviorPlan = {
  "schemaVersion": 1,
  "interactions": [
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
export function renderGeneratedPage() {
  return renderPatternHtml({
    contract: runtimePatternContract,
    mode: "runtime",
    framework: "html",
    structureDigest: "5dbb1e1ac84384131cec98e912071840f8810769ab43aba1d809f20d520ed935",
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
    "secondary-list": "<div data-composition-id=\"lookup\" data-content-recipe=\"lookup-recipe\" class=\"tui-business-stack\">" + "" + "</div>" + "<div data-composition-id=\"mail-list\" data-content-recipe=\"mail-list-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"mail-list-accordion\">" + renderHtmlComponent("accordion", {"title":"今天"}) + "</span>" + "<span data-tui-behavior=\"mail-list-checkbox\">" + renderHtmlComponent("checkbox", {"label":"选择邮件"}) + "</span>" + "<span data-tui-behavior=\"mail-list-toolbar-icon-text-action\">" + renderHtmlComponent("button", {"label":"多选","icon":"action/multi-select","variant":"ghost","size":"standard","mode":"icon-text"}) + "</span>" + "<span data-tui-behavior=\"mail-list-input\">" + renderHtmlComponent("input", {"label":"发件人"}) + "</span>" + "<span data-tui-behavior=\"mail-list-chips\">" + renderHtmlComponent("chips", {"label":"有附件"}) + "</span>" + "<span data-tui-behavior=\"mail-list-select\">" + renderHtmlComponent("select", {"label":"时间"}) + "</span>" + "<span data-tui-behavior=\"mail-list-status-tag\">" + renderHtmlComponent("status-tag", {"label":"智慧搜索"}) + "</span>" + renderHtmlComponent("calendar", {}) + "<span data-tui-behavior=\"schedule-tabs\">" + renderHtmlComponent("tabs", {}) + "</span>" + renderHtmlComponent("progress", {"value":0}) + "</div>",
    "main-detail": "<div data-composition-id=\"system-detail-header\" data-content-recipe=\"system-detail-header-recipe\">" + "" + "</div>" + "<div data-composition-id=\"mail-reader\" data-content-recipe=\"mail-reader-recipe\" class=\"tui-business-stack\">" + "<span data-tui-behavior=\"mail-reader-input\">" + renderHtmlComponent("input", {"label":"收件人"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-combobox\">" + renderHtmlComponent("combobox", {"label":"字体和字号"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-textarea\">" + renderHtmlComponent("textarea", {"label":"正文"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-toolbar-icon-text-action\">" + renderHtmlComponent("button", {"label":"发送","icon":"navigation/sent","variant":"ghost","size":"standard","mode":"icon-text"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-status-tag\">" + renderHtmlComponent("status-tag", {"label":"离线演示"}) + "</span>" + "<span data-tui-behavior=\"mail-reader-dropdown-menu\">" + renderHtmlComponent("dropdown-menu", {"label":"联系人"}) + "</span>" + renderHtmlComponent("attachment", {"name":"邮件附件","meta":"附件大小"}) + renderHtmlComponent("semi-modal", {"title":"写邮件","size":"xl"}) + renderHtmlComponent("form-field", {"label":"收件人"}) + "</div>"
    }
  });
}
