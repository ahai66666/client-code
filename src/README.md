# 项目业务源码

- `pages/<页面 ID>/` 放页面业务模块、私有组件和样式。现有 `page-input.json` 在项目根目录，负责组件、Pattern 与交互声明。
- `api/<业务>.js` 提供异步业务接口。示例数据放 `api/mock/`，由服务模块读取。页面通过服务获取数据。
- `assets/uploads/` 放页面素材。
- 启用双语时，在 `i18n/locales/zh-cn.js` 和 `i18n/locales/en.js` 中填写对应的字典。界面文案和枚举显示名进入词典，开放业务记录由服务提供。

从技能目录运行 `node scripts/page.mjs build --project "<工程目录>"`，然后双击工程根目录的 `index.coremail.html`。分享时保留整个工程文件夹。

## 数据与离线组件边界

页面只从 `src/api/` 读取业务数据。邮件加载、筛选、分组、排序、计数和附件信息由 `messages.js` 提供。字体目录由 `getComposeFonts()` 提供。日历用 `createCalendarSources()` 创建独立的勾选状态，用 `loadSchedules()` 加载日程。设置中心在当前会话初始化一次 `createSettings()`，关闭后再次打开会保留修改。替换示例数据时保持这些接口的返回结构和同步或异步时序。

离线构建把 `@text-to-ui/components-html` 映射到按需生成的 `components/index.js`。这里没有导出以下五个 Block，故在 `src/skill/blocks/` 保留其实现，只调整依赖路径。

- `primary-navigation-sidebar`、`collapsible-navigation-group` 和 `card` 构成导航和卡片依赖链。运行时目录里的同名文件依赖构建明确排除的完整 `registry.js`，无法直接打包。
- `grouped-mail-list` 和 `icon-button-group` 未随当前按需运行时交付。

这五个文件直接使用项目组件入口和受管运行时。按钮、头像、侧栏、图标等不再单独复制或转发。升级后若离线入口已导出相应 Block，可切换引用并移除对应文件。不要手改生成目录。
