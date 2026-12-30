# AGENTS.md — client-code (Coremail 离线原型工程规范)

本仓库是基于 HarmonyOS PC 桌面端规范与 `text-to-ui-html-new` Skill 生成的高保真交互原型，目标是让前端研发**直接复用 UI 代码、仅替换 Mock 数据与接入真实接口**。

## 1. 硬性约束（本地与 Codex 网页版均须遵守）

- **严禁生成单文件手写 HTML**：不要把 CSS/JS 塞进单个 `index.html`，也不要另起第二套 HTML 入口。唯一正式入口为根目录的 `index.coremail.html`（由 `page.mjs build` 自动生成）。
- **只修改业务源码与配置**：修改范围限定在 `page-input.json`、`src/pages/`、`src/api/`、`src/api/mock/`；**不要手工修改** `public/library/` 或自动生成的构建中间文件。
- **公共组件单一来源**：优先复用 `@text-to-ui/components-html` 标准组件与官方 Block；不要随意修改公共组件内部样式，也不要在业务目录下新建重复的公共组件副本。
- **纯 CSS Token 规范**：页面 CSS 仅使用设计系统 CSS 变量 Token，禁止写带字面量回退的写法（如 `var(--space-2, 4px)`）或手写硬编码颜色/间距覆盖标准组件。

## 2. 研发可复用代码质量要求

- **UI 与 Mock 解耦**：示例数据、静态大字典（如字体列表）以及统计/筛选/分页计算统一放在 `src/api/mock/`，通过 `src/api/` 暴露函数；页面模块只负责展示和交互事件。
- **适度拆分模块**：按业务职责、交互复杂度与复用价值拆分（邮件列表、阅读器、写信弹窗、日历视图、设置中心等），避免无意义的超薄透传包装，也避免把不相关的弹窗/流程塞进同一文件。
- **代码清晰可读**：保持规范缩进、空格与清晰命名；避免压缩式单行多语句、过深三元 HTML 拼接与死代码。
- **图标优先级**：优先使用鸿蒙官方图标库 **HarmonyOS Symbol**（`https://developer.huawei.com/consumer/cn/design/harmonyos-symbol/`）；未找到或纯离线环境再回退 **Lucide** 图标库。

## 3. 构建与校验（每次修改后必跑）

先定位当前环境中的 `text-to-ui-html-new` Skill 目录（如 `~/.codex/skills/text-to-ui-html-new` 或 `/tmp/text-to-ui-html-new`），然后执行：

```bash
node "$SKILL_DIR/scripts/page.mjs" build --project .
node "$SKILL_DIR/scripts/check-project.mjs" --project .
```

要求：`entryStatus` 为 `ready`，零错误、零警告。

## 4. 分支与多人协作规范

- **`main` 为受保护分支**：禁止直接向 `main` 推送或强推；所有合入 `main` 的变更须由 `@ahai66666` 审核确认。
- **每人独立分支开发**：所有协作者与 AI 会话（含 Codex 网页版）均须在独立分支工作（如 `dev/zhaobohai`、`feat/<页面或姓名>`），完成后推送到自己的分支并创建 Pull Request 等待合并。
- **合并前必跑校验**：提 PR 前在自己分支跑通 `page.mjs build` 与 `page.mjs check`（零错误），确保不提交 `.text-to-ui/` 等构建中间产物。
