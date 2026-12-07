# Haotai Huang · 个人学术主页

基于 **Astro 7** 构建的现代双语（English / 中文）个人学术主页，采用清雅人文学术排版（Newsreader 光学衬线 + Plus Jakarta Sans + JetBrains Mono 本地可变字体自托管），支持日夜阅读主题、LaTeX 数学公式渲染（KaTeX）、双主题代码高亮（Shiki）、RSS 订阅、Sitemap 与简历级打印样式。

## 目录结构

```text
src/
├── assets/scenery/          # Studio Ghibli 官方剧照素材与版权记录 (SOURCES.md)
├── components/              # 模块化 UI 组件（Hero、研究兴趣、在研课题、履历时间轴、笔记归档/阅读器）
├── content/
│   └── notes/               # Markdown 学术笔记（en/ 与 zh/ 双语对应，支持 LaTeX 与代码复制）
├── content.config.ts        # Astro 7 Content Layer 内容集合 Schema
├── data/
│   └── site.ts              # 统一信息配置中心（个人资料、在研项目、论文、教育经历、双语词典）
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
- **`ongoingProjects`（在研课题 / 未投稿项目）**：
  - 当前内置了针对“论文撰稿/投稿筹备阶段（暂不公开仓库）”的状态标签（`stealth: true`）与礼貌说明提示。
  - 待论文上传 arXiv 或开源代码后，只需在对应项目添加 `links: [{ label: { en: 'arXiv', zh: '预印本' }, href: '...' }]`，或将条目移入下方的 `publications` 数组。
- **`publications` / `awards`**：数组为空时对应板块与导航栏链接自动隐藏；填入数据后自动激活。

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

当 `en/` 与 `zh/` 下存在相同 `slugKey` 的笔记时，文章阅读页顶部会自动生成一键切换中/英译文的入口。

## 场景图片说明

装饰配图取自吉卜力工作室（Studio Ghibli）官方静止画图库，仅作版面视觉点缀，不代表本人研究成果或项目截图。完整出处与官方说明见 [`src/assets/scenery/SOURCES.md`](src/assets/scenery/SOURCES.md)。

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
