# Haotai Huang · 个人学术主页

基于 **Astro 7** 构建的现代双语（English / 中文）个人学术主页，采用清雅人文学术排版（Newsreader 光学衬线 + Plus Jakarta Sans + JetBrains Mono 本地可变字体自托管），支持日夜阅读主题、LaTeX 数学公式渲染（KaTeX）、双主题代码高亮（Shiki）、RSS 订阅、Sitemap 与简历级打印样式。

## 目录结构

```text
src/
├── assets/                  # 日景、夜景原图及历史素材
├── components/              # 模块化 UI 组件（首屏、研究方向、交互实验、开源项目、教育经历、笔记归档与阅读）
├── content/
│   └── notes/               # Markdown 学术笔记（en/ 与 zh/ 双语对应，支持 LaTeX 与代码复制）
├── content.config.ts        # Astro 7 Content Layer 内容集合 Schema
├── data/
│   ├── debate.ts            # LabPilot 回放数据与汇总计算
│   └── site.ts              # 统一信息配置中心（个人资料、开源项目、论文、教育经历、双语词典）
├── layouts/
│   └── BaseLayout.astro     # 全局 SEO、hreflang、OpenGraph、Schema.org JSON-LD 与主题控制
├── pages/                   # 英文默认路由 (/、/notes/、/rss.xml) 与中文路由 (/zh/...)
├── styles/
│   └── global.css           # 设计令牌、人文排版系统、Markdown Prose 与打印样式
└── utils/
    └── i18n.ts              # 双语路径映射、阅读时长估算与日期格式化工具
```

## 日常内容维护

### 1. 修改个人资料、在研项目与发表论文（`src/data/site.ts`）

所有个人资料均集中维护在 [`src/data/site.ts`](src/data/site.ts)：

- **`profile`**：中英文姓名、身份、院校、研究简介、邮箱、GitHub。
  - **头像**：将照片放入 `public/avatar.jpg`，设置 `profile.avatar = 'avatar.jpg'` 即可自动启用。
  - **简历 PDF**：将简历放入 `public/cv.pdf`，设置 `profile.cv = 'cv.pdf'` 即可在首页显示简历入口。
  - **Google Scholar / ORCID**：填写链接后自动渲染对应按钮；留空时自动隐藏。
- **`researchInterests`** 每个方向的 `href` 控制标题和线稿的跳转位置。半监督偏好学习暂时指向 GitHub 仓库列表，项目公开后可以单独更新这条地址。多智能体学习与智能体记忆分别链接到 LabPilot 和 RepoPin。
  - `diagram` 选择 [ResearchMark](src/components/ResearchMark.astro) 的线稿和 [ResearchFlow](src/components/ResearchFlow.astro) 的可展开案例。
- **`openSourceProjects`** 维护公开项目的仓库地址和示例链接，`example.path` 相对于仓库主页。
- **`recentUpdates`** 按日期倒序显示最近三条项目更新。每条包括 `date`、中英文 `text` 和 `href`，可以链接到对应提交的报告或案例。
- **`publications`** 只填写已公开的论文或预印本。数组为空时，页面和导航自动隐藏该栏目。

### 2. 撰写支持公式与代码高亮的研究笔记（`src/content/notes/`）

在 `src/content/notes/en/` 或 `src/content/notes/zh/` 下新建 `.md` 文件：

```markdown
---
title: "笔记标题"
description: "一句话摘要说明"
pubDate: 2026-12-05
lang: "zh"
slugKey: "my-research-note"
category: "智能体记忆"
tags: ["LLM Agents", "Memory"]
---

支持行内公式 $a_t \sim \pi_\theta(\cdot \mid s_t)$ 与独立公式块：

$$
\Delta U(m) = \mathbb{E}[R(\mathcal{M}) - R(\mathcal{M} \setminus \{m\})]
$$
```

首页优先展示设有 `featured: true` 的笔记，其余按发布日期排序，最多显示三篇。标记为 `draft: true` 的文章不会展示。当 `en/` 与 `zh/` 下存在相同 `slugKey` 的笔记时，文章阅读页顶部会自动生成一键切换中/英译文的入口。

## 主页插图与分享封面

- [Landscape.astro](src/components/Landscape.astro) 将 `src/assets/ridge-day.png` 和 `src/assets/ridge-night.png` 输出为两档 WebP，按主题和屏幕宽度选择。日夜底图与页尾的 `riverbank.png` 均由 ImageGen 生成，宽高比为 3∶1。
- 首屏用 `--blur` 控制远景虚化程度，`.ledge` 的渐变蒙版让旅人和山脊保持清晰。[Footer.astro](src/components/Footer.astro) 用 `--distance` 控制江面远景，同一张图的第二层保留小舟和倒影。更换插图时应同步调整蒙版中心，保留左侧文字区域。
- [Appearance.astro](src/components/Appearance.astro) 默认按上海时间切换日景和夜景，日景为 06:00–18:00。右上角的外观设置可以切换自动主题、背景虚化和山景动效，选择保存在当前浏览器。开启虚化和动效时，鼠标掠过或轻触画面可短暂看清局部。系统设置为减少动态效果时自动关闭动效。
- [BaseLayout.astro](src/layouts/BaseLayout.astro) 使用 [个人分享封面](public/haotai-huang.jpg) 作为 Open Graph 和 Twitter 预览图。封面为 1200 × 630 像素，姓名和学校已经印在图中。导航印记与网站图标共用 [favicon.svg](public/favicon.svg)。

## 研究区的交互实验

[`AgentFramework.astro`](src/components/AgentFramework.astro) 展示 [LabPilot 讨论回放](https://github.com/hhaotai/LabPilot/blob/c41dd08d07b9d199054393d731eaa7fdb7406cc8/examples/rounds/REPORT.md) 的早停规则和分组结果。切换两种规则可比较答对场数和跳过的第三轮数。每行横条代表该组跳过第三轮的比例，最右列表示相对固定三轮的答对场数变化。图表与 [项目示例](src/components/ProjectExample.astro) 共用 [debate.ts](src/data/debate.ts) 中的数据。更新数据时也请核对图下的双语解读。

研究方向中的偏好比较是自拟示例。讨论轨迹使用上述报告中 MMLU-Pro 第 10770 题的回放，原始数据来自 Xin Li、Mengbing Liu、Chau Yuen 的 [DebateLedger](https://huggingface.co/datasets/XINLI1997/DebateLedger)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)），这里重新绘制了分组和逐题结果。日志引用示例来自 [RepoPin 的 pytest 案例](https://github.com/hhaotai/RepoPin/blob/ef9f07f4dd1c89ca94dd99d1bdca8343a86d011d/PLAN.md)。

## 本地开发与构建

```sh
npm install
npx astro dev --background
```

管理后台开发服务器：

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

生产环境构建（输出至 `dist/`，推送至 `main` 分支将自动通过 GitHub Actions 部署至 GitHub Pages）：

```sh
npm run build
```
