# 心飞系列 · 官网源工程（astro-sites）

> 官网总入口：<https://itxinfei.github.io/>　｜　项目导航：<https://itxinfei-hub.pages.dev/>

这里是心飞系列**所有项目官网的 Astro 源工程**。一套母版（`base/`）+ 18 个站点实例，每个站点对应一个业务项目。改内容不写代码：每站只靠两份 YAML 驱动，复制母版就能产出新官网。

## 一、仓库结构

```
astro-sites/
├── base/                  # 母版（真源）：Astro 7 + Tailwind CSS 4，源自 AstroWind 改造
├── sync-base.ps1          # 把 base/ 单向镜像到本机 _astro-base 构建缓存
├── itxinfei-auth/         # 各项目官网站点实例（共 18 个）
├── itxinfei-callcenter/
├── itxinfei-catering/
├── ...
└── itxinfei-wms/
```

**站点实例清单（18 个）：** auth、callcenter、catering、cloud、eldercare、finance、health、housekeeping、im、logistics、lottery、markdown、news、onsite、social、takeout、wms（对应项目官网均为 `https://itxinfei-<项目>.pages.dev`）。

## 二、技术栈

- **Astro 7** + **Tailwind CSS 4**（基于 AstroWind 改造）
- 数据驱动：每站 `src/data/site.yaml`（品牌 / 配色 / 仓库 / 演示入口）+ `src/data/home.yaml`（文案 / 统计 / 能力 / FAQ / CTA）
- 部署：Cloudflare Pages 与 GitHub Pages 双通道，国内访问优先走 Cloudflare

## 三、换一个项目只改三处

| 文件 | 改什么 |
| --- | --- |
| `src/data/site.yaml` | 品牌名、主色 RGB、Gitee/GitHub 仓库、两平台演示入口、页脚联系块 |
| `src/data/home.yaml` | 首屏文案、统计数字、能力分段、工程结构、运行步骤、FAQ、末屏 CTA |
| `public/*.svg` | Hero 架构图（按项目画一张，建议 1200×760） |

只有换色相才需要动代码：`src/components/CustomStyles.astro`（浅/暗两套 `--aw-color-primary`）与 `src/assets/styles/tailwind.css`。

> 一句话：一处配置驱动首屏与演示矩阵，别在站点里硬编码按钮链接。

## 四、本地运行

以单个站点为例（每个站点实例是独立 Astro 工程）：

```powershell
cd itxinfei-logistics
npm install
npm run dev        # 本地预览
npm run build      # 产出 dist/，可直接部署到 Pages
```

各站点的 `node_modules` 通过 junction 指向本机构建缓存目录，母版改动用 `sync-base.ps1` 单向同步（详见脚本头部说明）。

## 五、新增一个项目官网

从 `base/` 复制一份，改上面三处 YAML/SVG，配好 Pages 部署即可。命名统一 `itxinfei-<项目>`，演示站统一 `itxinfei-<项目>.pages.dev`。

## 六、技术交流

- QQ 群：**661543188**（QQ 搜群号加入）
- 要某个项目的完整方案或定制开发：留言「项目名 + 需求 + 联系方式」

---

**License：** 本集合仓库采用 Apache-2.0。母版 `base/` 源自 [AstroWind](https://github.com/onwidget/astrowind)（MIT License，版权归原作者 onWidget），改造部分遵循本仓库 License。
