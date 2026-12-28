# client-code (Coremail 离线原型)

基于 HarmonyOS PC 桌面端规范与 `text-to-ui-html-new` 生成的 Coremail 离线交互原型，无需启动服务器，克隆后即可直接打开使用。

## 快速使用

直接双击打开入口文件：

- [`index.coremail.html`](./index.coremail.html)

## 目录说明

- `index.coremail.html`：正式离线预览入口
- `src/`：业务源码（邮件三栏、新建邮件弹窗、日历双栏、三栏设置中心、字体数据与日程服务）
- `components/`：标准组件运行时
- `public/library/`：离线运行资源（脚本、样式、字体图标等）
- `page-input.json`：页面结构配置
- `scripts/verify.mjs`：产物完整性预检脚本

## 校验命令

```bash
node scripts/verify.mjs
```

## 前端接手

业务接口位于 `src/api/`，示例数据和查询逻辑位于 `src/api/mock/`。离线组件入口未导出邮件和导航所需的五个 Block，项目仅在 `src/skill/blocks/` 保留这些实现。详见[源码与运行时边界](./src/README.md)。
