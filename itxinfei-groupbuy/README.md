# 心飞系列 · Astro 官网母版

基于 AstroWind（Astro 7 + Tailwind CSS 4）改造的数据驱动单页母版。一套骨架、两份 YAML，复制后只换内容就能产出各项目官网。

## 一键新建

```powershell
pwsh D:\MyCode\_astro-base\new-site.ps1 `
  -Name "XFPay" -Full "支付中台" `
  -Gitee "https://gitee.com/itxinfei/itxinfei-pay" `
  -Github "https://github.com/itxinfei/itxinfei-pay" `
  -Dir "D:\MyCode\xfpay-site"
```

脚本复制母版（不含 `node_modules` / `dist` / `.astro` / `.git`），改写 `site.yaml` 的品牌与仓库、清空上游 fork 字段，然后 `npm install`。生成后按提示手改 `demos.platforms` 和 `home.yaml`。

## 换一个项目只改三处

| 文件 | 改什么 |
| --- | --- |
| `src/data/site.yaml` | 品牌名、主色 RGB、Gitee/GitHub/上游仓库、两平台演示入口、页脚联系块 |
| `src/data/home.yaml` | 首屏文案、统计数字、能力分段（可增减）、工程结构、运行步骤、FAQ、末屏 CTA |
| `public/*.svg` | Hero 架构图（按项目画一张，建议 1200×760） |

换色相才动代码：`src/components/CustomStyles.astro`（浅/暗两套 `--aw-color-primary`）与 `src/assets/styles/tailwind.css`（`btn-primary` 浅色深金白字、暗色亮金近黑字）。

## 演示入口：一处配置驱动首屏与矩阵

`site.yaml` 的 `demos` 同时喂两处，不要再硬编码按钮：

```yaml
demos:
  subtitle: '两个平台各部署一份，内容一致；同一套构建产物，两个镜像。'
  platforms:
    - name: 'GitHub Pages'
      short: 'GitHub'          # 首屏按钮文字用这个
      base: 'https://itxinfei.github.io/<repo>'
    - name: 'Cloudflare Pages'
      short: 'Cloudflare'
      base: 'https://itxinfei-<repo>.pages.dev/<repo>'
  ends:
    - name: '后台管理端'
      page: 'Vue 3 后台'
      desc: '登录后进工作台；用户、部门、岗位等页面都能点开。'
      note: '进去就是登录页，账号已预填，点登录即可'
      path: '/demo/admin/'     # 前导斜杠、尾斜杠都要
```

效果：首屏出两个带平台名的实心按钮（GitHub / Cloudflare），下方「在线演示」段按平台两张卡，卡内按端列入口。`ends` 为空则整段不渲染，不会出现空壳或死链。

仓库入口只走 `navigation.ts` 的 `site.repos`：桌面顶栏两个文字按钮，`<1024` 顶栏两个常驻图标（44×44 触控区）。

## 骨架顺序（固定，不随项目变）

`src/pages/index.astro` 按顺序组装，每段没有数据就不渲染：

1. Hero（badge / 标题 / 副标题 / 平台按钮 / 架构图）
2. DemoMatrix（两平台演示矩阵）
3. Stats（4 个数字）
4. sections[]（通用 3–4 列能力块，想加几段加几段）
5. ModuleTree（左代码树 + 右模块说明）
6. Steps2（三步运行）
7. FAQs（可带 schema 结构化数据）
8. CallToAction（末屏，最多两条）

## 响应式约定（改版式前先看）

- 断点只认 CSS 视口宽度，不认显示器物理分辨率：`<640` 单列、`640–1023` 双列、`≥1024` 顶栏展开、`≥1280` 内容区 1280 居中。
- 已实测 320 / 375 / 414 / 768 / 1024 / 1366 / 1440 / 1920 与 812×375 横屏：`body.scrollWidth === innerWidth`，唯一允许横向滚动的是工程结构代码块（`pre` 自身 `overflow-x-auto`）。
- 首屏标题用 `clamp(1.75rem, 6.4vw, 3.5rem)`，中文不做负字距（`-0.01em` 上限）；副标题 `text-lg` 起、`sm` 以上才到 `text-xl`。
- 特性卡在 `<640` 自动去卡片（去边框、去底色、去内边距），变紧凑列表，避免 12 张卡拉出六屏。
- 触控目标 ≥44px；`<640` 首屏按钮满宽纵向堆叠。
- 视口带 `viewport-fit=cover`，页脚留 `env(safe-area-inset-bottom)`。
- 自定义 section 必须带 `scroll-mt-[76px]`，否则锚点跳转会被 sticky 顶栏压住。
- Hero 架构图在 `<640` 隐藏（缩到这个宽度字会不可读），移动端靠标题与按钮承接。

## 已有约定（改内容时别破坏）

- 字体走系统栈，不联网拉字体；不引入 CDN。
- 顶栏实心底色 + 细阴影，不做毛玻璃。
- 卡片只用边框声明层级，不叠「边框 + 宽阴影」；卡片圆角 16px。
- 主按钮浅色模式深金底白字（5.7:1），暗色模式亮金底近黑字（9:1）。
- 段首小标签用 `text-primary`，不用第二强调色。
- 页脚联系块读 `site.contact`，四行格式与心飞系列其它官网一致。

## 命令

```powershell
npm install
npm run dev      # 本地 http://localhost:4321
npm run build    # 输出 dist/
npm run preview
```

## 验收清单

1. 八档宽度 + 横屏各截一张：`document.body.scrollWidth <= window.innerWidth`。
2. 顶栏：`≥1024` 两个文字仓库按钮；`<1024` 两个图标常驻 + 汉堡。
3. 首屏：两个平台演示按钮文字不折行，375 下纵向堆叠。
4. 深色模式：按钮亮金可辨，正文与背景对比 ≥4.5:1。
5. 锚点跳转（`#demo` / `#features` / `#run` / `#faq`）不被顶栏遮挡。

## 已知坑

1. `.yaml` 不能直接 `import`（Vite 没装 yaml 插件，会按 JS 解析报 `Invalid Character`）。统一 `import raw from '~/data/x.yaml?raw'` + `js-yaml` 的 `load()`。
2. 不要开 Astro Fonts API：内网拉不到 `cdn.jsdelivr.net`，构建报 `CannotFetchFontFile`。
3. Hero 的 `aspect` 必须带引号写 `'auto'`，不加引号会被当变量解析报错。
4. 全页截图会打断 IntersectionObserver 入场动画，验收按视口逐屏滚，不要用 `full_page`。
5. 别用 PowerShell 批量正则改写 `.astro`：非 UTF8 的批量写入会把文件写成 0 字节，逐文件 Write/Edit 更稳。

## 许可

模板来自 AstroWind（MIT），见 `LICENSE.md`。
