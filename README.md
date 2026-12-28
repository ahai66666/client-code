# client-code (Coremail 离线原型)

基于 HarmonyOS PC 桌面端规范与 `text-to-ui-html-new` 生成的 Coremail 离线交互原型，无需启动服务器，克隆后即可直接打开使用。

## 快速使用

直接双击打开入口文件：

- [`index.coremail.html`](./index.coremail.html)

## 目录说明

- `index.coremail.html`：正式离线预览入口（双击直接打开）
- `public/library/`：离线运行资源（脚本、样式、图标等）
- `src/`：研发直接复用的业务源码（`pages/` 界面交互、`api/` 与 `api/mock/` 数据服务、`assets/` 资源）
- `page-input.json`：页面结构配置
- `AGENTS.md`：本地与 Codex 网页版协作规范

> 注：构建中间产物（`generated-*`、`.text-to-ui/`、`components/`、`styles/`、`*-scene.json` 等）已加入 `.gitignore`，修改源码后运行 `page.mjs build --project .` 会自动重新生成并刷新 `index.coremail.html` 与 `public/library/`。
