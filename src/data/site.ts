import type { Locale } from '../utils/i18n';

export type LocalizedText = Record<Locale, string>;

export interface SocialLink {
  id: 'github' | 'scholar' | 'cv' | 'orcid' | 'twitter';
  label: LocalizedText;
  href: string;
}

export interface ResearchInterest {
  title: LocalizedText;
  summary: LocalizedText;
  href: string;
  diagram: 'preference' | 'team' | 'memory';
}

export interface OpenSourceProject {
  name: string;
  href: string;
  summary: LocalizedText;
  example: { label: LocalizedText; path: string };
  diagram?: 'diff' | 'debate';
}

export interface PublicationItem {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  status?: LocalizedText;
  paperUrl?: string;
  codeUrl?: string;
  projectUrl?: string;
  bibtex?: string;
}

export interface EducationItem {
  institution: LocalizedText;
  degree: LocalizedText;
  department: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  notes?: LocalizedText;
}

export interface AwardItem {
  title: LocalizedText;
  issuer: LocalizedText;
  year: string;
}

/**
 * ============================================================================
 * Unified Personal Homepage Configuration (`src/data/site.ts`)
 * ============================================================================
 * Edit your personal details, research interests, open-source projects,
 * publications, and education below. Sections with empty arrays (such as
 * `publications` or `awards`) automatically stay hidden in both UI and nav.
 */
export const profile = {
  // 如需在中文界面展示中文姓名，可将 zh 字段改为你的中文名
  name: {
    en: 'Haotai Huang',
    zh: 'Haotai Huang',
  } satisfies LocalizedText,
  initials: 'HH',
  email: '51295902036@stu.ecnu.edu.cn',
  github: 'https://github.com/hhaotai',
  cv: '',
  scholar: '',
  orcid: '',
  // 将个人照片放入 public/avatar.jpg 后，将此处设为 'avatar.jpg' 即可在姓名旁展示头像
  avatar: '',
  avatarPosition: '50% 50%',

  role: {
    en: 'Master’s student in Software Engineering',
    zh: '软件工程硕士研究生',
  } satisfies LocalizedText,
  affiliation: {
    en: 'East China Normal University',
    zh: '华东师范大学 · 软件工程学院',
  } satisfies LocalizedText,
  location: {
    en: 'Shanghai, China',
    zh: '中国 · 上海',
  } satisfies LocalizedText,
  question: {
    en: 'Can an agent learn from its own mistakes?',
    zh: '智能体能从自己的错误中学习吗？',
  } satisfies LocalizedText,
  bio: {
    en: 'I study how language models learn from human feedback and from each other. I build open-source tools to trace the decisions agents make.',
    zh: '我研究大模型后训练，关注模型如何从人的反馈和智能体之间的讨论中学习。我也写开源工具，追溯智能体做出判断的依据。',
  } satisfies LocalizedText,
};

export const socialLinks: SocialLink[] = [
  ...(profile.github
    ? [{ id: 'github' as const, label: { en: 'GitHub', zh: 'GitHub' }, href: profile.github }]
    : []),
  ...(profile.scholar
    ? [{ id: 'scholar' as const, label: { en: 'Google Scholar', zh: '学术主页' }, href: profile.scholar }]
    : []),
  ...(profile.orcid
    ? [{ id: 'orcid' as const, label: { en: 'ORCID', zh: 'ORCID' }, href: profile.orcid }]
    : []),
  ...(profile.cv
    ? [{ id: 'cv' as const, label: { en: 'Curriculum Vitae', zh: '个人简历 (CV)' }, href: profile.cv }]
    : []),
];

export const researchInterests: ResearchInterest[] = [
  {
    title: { en: 'Preference learning', zh: '半监督偏好学习' },
    summary: {
      en: 'A fluent answer can still ignore a user’s instructions. I study how to use a small set of human preferences and unlabeled prompts to teach models to follow instructions without sacrificing answer quality.',
      zh: '回答看起来很流畅，却可能漏掉用户的要求。我研究如何结合少量偏好标注和大量未标注指令，让模型在遵循约束的同时给出有用的回答。',
    },
    href: `${profile.github}?tab=repositories`,
    diagram: 'preference',
  },
  {
    title: { en: 'Multi-agent learning', zh: '多智能体学习' },
    summary: {
      en: 'What can one agent learn from a team? I study how agents share evidence and combine reasoning, and whether a single model can use those skills on new tasks after training.',
      zh: '多个智能体可以分头查找证据、交换信息，再一起做出判断。我关注单个模型能从这些协作经历中学到什么，以及它能否独立解决新的任务。',
    },
    href: `${profile.github}/LabPilot`,
    diagram: 'team',
  },
  {
    title: { en: 'Agent memory & evaluation', zh: '智能体记忆与评测' },
    summary: {
      en: 'An agent can reach the right answer for the wrong reason. I examine individual steps in a task to find where errors arise and when an earlier decision needs to be checked again.',
      zh: '智能体有时会用错误的推理得到正确答案。我沿着任务轨迹检查每一步的依据，分析错误从何处开始，以及环境变化后哪些旧判断需要重新验证。',
    },
    href: `${profile.github}/RepoPin`,
    diagram: 'memory',
  },
];

export const openSourceProjects: OpenSourceProject[] = [
  {
    name: 'RepoPin',
    diagram: 'diff',
    href: 'https://github.com/hhaotai/RepoPin',
    summary: {
      en: 'A local memory tool for coding agents. RepoPin ties a debugging decision to the lines that support it. When the code changes, it flags past decisions worth revisiting in Codex or Claude Code.',
      zh: '为编程智能体保存跨会话的排查记录。RepoPin 把每条判断和对应的源码行关联起来，代码改动后，提醒 Codex 或 Claude Code 复核可能过时的结论。',
    },
    example: {
      label: { en: 'Explore a pytest bug fix', zh: '查看 pytest 修复案例' },
      path: 'blob/main/PLAN.md',
    },
  },
  {
    name: 'LabPilot',
    diagram: 'debate',
    href: 'https://github.com/hhaotai/LabPilot',
    summary: {
      en: 'What does a strong coding agent still need to become a good research assistant? With LabPilot, I’m exploring how Codex can check claims against raw data, find counterexamples and flag conclusions that need revision.',
      zh: '当 Codex 已经能写代码、跑实验，离优秀的科研助手还差什么？我用 LabPilot 探索如何让它回到原始数据，找出平均值掩盖的反例，在证据变化时提醒研究者重新审视结论。',
    },
    example: {
      label: { en: 'Read the multi-agent debate analysis', zh: '阅读多智能体讨论实验分析' },
      path: 'blob/main/examples/rounds/REPORT.md',
    },
  },
];

export const recentUpdates: { date: string; text: LocalizedText; href: string }[] = [
  {
    date: '2026-12-17',
    text: {
      en: 'Traced the effect of stopping early in 6,925 debates with LabPilot.',
      zh: '用 LabPilot 回放 6,925 场讨论，检查提前停止会改变哪些答案。',
    },
    href: `${profile.github}/LabPilot/blob/a5eee534b4af5907af5a31b48270923567493808/examples/rounds/REPORT.md`,
  },
  {
    date: '2026-12-12',
    text: {
      en: 'Tested how RepoPin handles an outdated debugging note after a pytest fix.',
      zh: '用 pytest 的一次修复，检验 RepoPin 能否识别过时的排查记录。',
    },
    href: `${profile.github}/RepoPin/blob/ef9f07f4dd1c89ca94dd99d1bdca8343a86d011d/PLAN.md`,
  },
];

export const publications: PublicationItem[] = [];

export const education: EducationItem[] = [
  {
    institution: {
      en: 'East China Normal University (ECNU)',
      zh: '华东师范大学',
    },
    degree: {
      en: 'Master’s student in Software Engineering',
      zh: '软件工程 · 硕士研究生',
    },
    department: {
      en: 'Software Engineering Institute',
      zh: '软件工程学院',
    },
    location: {
      en: 'Shanghai, China',
      zh: '中国 · 上海',
    },
    period: {
      en: '2026 — Present',
      zh: '2026 — 至今',
    },
    current: true,
    notes: {
      en: 'My research focuses on language model post-training and multi-agent learning.',
      zh: '研究方向为大模型后训练与多智能体学习。',
    },
  },
  {
    institution: {
      en: 'Huaqiao University (HQU)',
      zh: '华侨大学',
    },
    degree: {
      en: 'B.Eng. in Computer Science and Technology',
      zh: '计算机科学与技术 · 工学学士',
    },
    department: {
      en: 'College of Computer Science and Technology',
      zh: '计算机科学与技术学院',
    },
    location: {
      en: 'Fujian, China',
      zh: '中国 · 福建',
    },
    period: {
      en: '2022 — 2026',
      zh: '2022 — 2026',
    },
    notes: {
      en: 'Core foundations in algorithms, software systems, computer networks, and machine learning.',
      zh: '系统修读算法与数据结构、操作系统、软件工程、计算机网络与机器学习等核心课程。',
    },
  },
];

export const awards: AwardItem[] = [];

export const ui = {
  en: {
    siteTitle: 'Haotai Huang · Academic Homepage',
    siteDescription:
      'Haotai Huang, a master’s student at East China Normal University studying LLM post-training, multi-agent learning and agent evaluation. Open-source projects include RepoPin and LabPilot.',
    skipToContent: 'Skip to main content',
    nav: {
      about: 'About',
      interests: 'Research',
      projects: 'Projects',
      publications: 'Publications',
      education: 'Education',
      notes: 'Notes',
    },
    actions: {
      switchLang: '中文',
      switchLangLabel: 'Switch language to Chinese',
      copyEmail: 'Copy email',
      emailCopied: 'Email address copied to clipboard',
      emailSelected: 'Email selected — press Ctrl+C to copy',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      rss: 'RSS Feed',
      printCv: 'Print view',
    },
    sections: {
      interestsEyebrow: '01',
      interestsTitle: 'Research interests',
      projectsEyebrow: '02',
      projectsTitle: 'Open-source projects',
      publicationsEyebrow: '03',
      publicationsTitle: 'Selected publications',
      publicationsSubtitle: 'Peer-reviewed papers and preprints.',

      educationEyebrow: publications.length ? '04' : '03',
      educationTitle: 'Education',

      notesEyebrow: publications.length ? '05' : '04',
      notesTitle: 'Research notes',
      viewAllNotes: 'Browse all notes',
      emptyNotes: 'New reading notes and essays coming soon.',
    },
    notes: {
      archiveEyebrow: 'RESEARCH NOTEBOOK',
      archiveTitle: 'Notes & Literature Reviews',
      archiveSubtitle:
        'Structured reading notes, formal formulations, and critical analyses on continual self-evolution, semi-supervised LLMs, and reliable agent systems.',
      allCategories: 'All topics',
      minRead: 'min read',
      publishedOn: 'Published',
      updatedOn: 'Updated',
      backToNotes: 'All notes',
      backToHome: 'Home',
      tocTitle: 'On this page',
      citeTitle: 'Cite or share this note',
      copyBibtex: 'Copy BibTeX',
      bibtexCopied: 'BibTeX copied to clipboard',
      copyLink: 'Copy link',
      linkCopied: 'Article link copied',
      readTranslated: '阅读中文版',
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Typeset in Newsreader & Plus Jakarta Sans · Built with Astro',
      contactPrompt: 'Get in touch',
    },
  },
  zh: {
    siteTitle: 'Haotai Huang · 个人学术主页',
    siteDescription:
      'Haotai Huang，华东师范大学软件工程硕士研究生，研究大模型后训练、多智能体学习与智能体评测。开源项目包括 RepoPin 和 LabPilot。',
    skipToContent: '跳转至正文',
    nav: {
      about: '关于',
      interests: '研究方向',
      projects: '开源项目',
      publications: '学术论文',
      education: '教育经历',
      notes: '研究笔记',
    },
    actions: {
      switchLang: 'EN',
      switchLangLabel: '切换至英文界面 (Switch to English)',
      copyEmail: '复制邮箱',
      emailCopied: '邮箱地址已复制到剪贴板',
      emailSelected: '已选中邮箱地址，请按 Ctrl+C 复制',
      themeToDark: '切换至深色模式',
      themeToLight: '切换至浅色模式',
      rss: 'RSS 订阅',
      printCv: '打印简版',
    },
    sections: {
      interestsEyebrow: '01',
      interestsTitle: '研究方向',
      projectsEyebrow: '02',
      projectsTitle: '开源项目',
      publicationsEyebrow: '03',
      publicationsTitle: '代表性论文',
      publicationsSubtitle: '已发表论文与公开预印本。',

      educationEyebrow: publications.length ? '04' : '03',
      educationTitle: '教育背景',

      notesEyebrow: publications.length ? '05' : '04',
      notesTitle: '研究笔记',
      viewAllNotes: '查看全部笔记',
      emptyNotes: '研究笔记持续整理中。',
    },
    notes: {
      archiveEyebrow: 'RESEARCH NOTEBOOK',
      archiveTitle: '研究笔记与文献札记',
      archiveSubtitle: '系统记录关于大模型自我持续进化、半监督学习与可靠智能体系统的深度思考、优势局限剖析及代表性文献整理。',
      allCategories: '全部主题',
      minRead: '分钟阅读',
      publishedOn: '发布于',
      updatedOn: '更新于',
      backToNotes: '返回笔记列表',
      backToHome: '返回首页',
      tocTitle: '本文目录',
      citeTitle: '引用或分享本文',
      copyBibtex: '复制 BibTeX',
      bibtexCopied: 'BibTeX 引用已复制',
      copyLink: '复制链接',
      linkCopied: '文章链接已复制',
      readTranslated: 'Read in English',
    },
    footer: {
      rights: '保留所有权利。',
      builtWith: '基于 Astro 构建 · 支持中英双语与日夜阅读主题',
      contactPrompt: '邮件联系',
    },
  },
} as const;
