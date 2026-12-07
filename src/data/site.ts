import type { ImageMetadata } from 'astro';
import heroScene from '../assets/scenery/background.jpg';
import memoryScene from '../assets/scenery/memory.jpg';
import evaluationScene from '../assets/scenery/evaluation.jpg';
import reliabilityScene from '../assets/scenery/reliability.jpg';
import type { Locale } from '../utils/i18n';

export type LocalizedText = Record<Locale, string>;

export interface SocialLink {
  id: 'github' | 'scholar' | 'cv' | 'orcid' | 'twitter';
  label: LocalizedText;
  href: string;
}

export interface ResearchInterest {
  id: string;
  index: string;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  questions: Record<Locale, string[]>;
  keywords: Record<Locale, string[]>;
  cover: ImageMetadata;
  coverPosition: string;
  sceneCaption: LocalizedText;
  href?: string;
}

export interface OngoingProject {
  id: string;
  period: LocalizedText;
  status: LocalizedText;
  stealth: boolean;
  title: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: Record<Locale, string[]>;
  tags: Record<Locale, string[]>;
  availabilityNote: LocalizedText;
  /** Populate once the preprint or repository becomes public */
  links?: Array<{
    label: LocalizedText;
    href: string;
  }>;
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
 * Edit your personal details, research interests, ongoing projects,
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
  // 将简历 PDF 放入 public/cv.pdf 后，将此处设为 'cv.pdf' 即可自动显示简历按钮
  cv: '',
  scholar: '',
  orcid: '',
  // 将个人照片放入 public/avatar.jpg 后，将此处设为 'avatar.jpg' 即可在姓名旁展示头像
  avatar: '',
  avatarPosition: '50% 50%',

  role: {
    en: 'Graduate Student in Software Engineering',
    zh: '软件工程硕士研究生',
  } satisfies LocalizedText,
  affiliation: {
    en: 'East China Normal University',
    zh: '华东师范大学 · 软件工程学院',
  } satisfies LocalizedText,
  affiliationShort: {
    en: 'ECNU · Shanghai',
    zh: '华东师范大学 · 上海',
  } satisfies LocalizedText,
  statusBadge: {
    en: 'Researching Agent Learning, Memory & Reliability',
    zh: '关注智能体经验学习、记忆机制与系统可靠性',
  } satisfies LocalizedText,
  lead: {
    en: 'Exploring how AI agents distill durable experience from interaction—and what makes autonomous decisions genuinely dependable.',
    zh: '探索智能体如何从交互经验中提炼可迁移的知识，以及什么让自主系统的决策真正可靠。',
  } satisfies LocalizedText,
  bio: {
    en: 'I am pursuing Software Engineering at East China Normal University (ECNU), following my undergraduate studies in Computer Science and Technology at Huaqiao University. My research centers on LLM-based agents: how they consolidate episodic experience into structured memory, recognize and recover from execution failures, and generalize reliably to unfamiliar environments.',
    zh: '目前就读于华东师范大学软件工程专业（本科毕业于华侨大学计算机科学与技术专业）。我主要关注大语言模型智能体（LLM Agents）：探索智能体如何在长程交互中沉淀与更新经验记忆、识别并纠正自身决策偏差，并在陌生任务与真实软件工程约束下保持可验证的可靠性。',
  } satisfies LocalizedText,
  collaborationNote: {
    en: 'Open to academic discussions on agent memory, evaluation, and reliable AI systems.',
    zh: '欢迎围绕智能体记忆、泛化评测与可靠 AI 系统展开学术交流与讨论。',
  } satisfies LocalizedText,

  heroVisual: {
    image: heroScene,
    position: '56% 48%',
    caption: {
      en: 'Still from Studio Ghibli · The Wind Rises (© 2013 Studio Ghibli)',
      zh: '画面取自吉卜力工作室《起风了》官方剧照（© 2013 Studio Ghibli）',
    } satisfies LocalizedText,
    cardLabel: {
      en: 'CURRENT RESEARCH FOCUS',
      zh: '当前研究重心',
    } satisfies LocalizedText,
    cardPillars: {
      en: ['Episodic Memory & Forgetting', 'Cross-Task Generalization', 'Traceable Agent Execution'],
      zh: ['经验记忆与选择性遗忘', '跨任务泛化能力诊断', '可追溯的可靠执行机制'],
    },
  },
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
    id: 'memory',
    index: '01',
    tag: {
      en: 'EXPERIENCE & MEMORY',
      zh: '经验学习与记忆演进',
    },
    title: {
      en: 'Agent Learning & Memory',
      zh: '智能体学习与记忆机制',
    },
    summary: {
      en: 'What should an agent retain after finishing a trajectory? Naive experience replay often accumulates noisy, environment-bound traces that hurt downstream reasoning. I study how agents abstract reusable skills, revise mistaken priors, and practice selective forgetting.',
      zh: '智能体在完成一次交互后究竟应当记住什么？直接堆叠原始历史轨迹往往会引入环境噪声与过时先验。我关注智能体如何从成败经验中提炼可复用的结构化策略、修正错误认知，并在恰当的时候主动遗忘。',
    },
    questions: {
      en: [
        'How can episodic trajectories be distilled into compact, transferable procedural knowledge?',
        'When does retrieved past experience mislead an agent under subtle constraint shifts?',
      ],
      zh: [
        '如何将冗长的情景交互轨迹提炼为紧凑、可跨任务迁移的程序性经验？',
        '当任务约束发生细微偏移时，历史经验检索在什么条件下反而会误导当前推理？',
      ],
    },
    keywords: {
      en: ['Episodic Consolidation', 'Selective Forgetting', 'Self-Correction'],
      zh: ['经验抽象与巩固', '选择性遗忘', '自我纠错'],
    },
    cover: memoryScene,
    coverPosition: '50% 65%',
    sceneCaption: {
      en: 'Spirited Away · Sea Railway',
      zh: '《千与千寻》海上列车',
    },
  },
  {
    id: 'evaluation',
    index: '02',
    tag: {
      en: 'BENCHMARKING & ROBUSTNESS',
      zh: '泛化评估与鲁棒诊断',
    },
    title: {
      en: 'Evaluation & Generalization',
      zh: '能力评估与跨任务泛化',
    },
    summary: {
      en: 'How can we tell whether an agent has truly improved rather than overfit to benchmark templates? I investigate evaluation protocols that separate genuine reasoning gains from brittle heuristics across distribution shifts and unfamiliar tool environments.',
      zh: '我们如何判断智能体是真正获得了能力提升，还是仅仅拟合了特定评测集的表层模式？我关注能够区分“真实泛化”与“脆弱启发式”的评测范式，剖析模型在陌生工具环境与分布偏移下的失效边界。',
    },
    questions: {
      en: [
        'Which capabilities survive tool-schema perturbations and multi-turn compositional variations?',
        'How do we measure trajectory quality beyond binary end-state success rates?',
      ],
      zh: [
        '在工具接口变化与多步组合扰动下，哪些推理能力能够真正保持稳健？',
        '除了二元的最终成功率（Pass@1），如何细粒度刻画多步执行过程的质量？',
      ],
    },
    keywords: {
      en: ['Out-of-Distribution Eval', 'Trajectory Metrics', 'Failure Attribution'],
      zh: ['分布外泛化评测', '轨迹级度量', '失效归因分析'],
    },
    cover: evaluationScene,
    coverPosition: '62% 35%',
    sceneCaption: {
      en: 'The Wind Rises · Open Sky',
      zh: '《起风了》晴空试飞',
    },
  },
  {
    id: 'reliability',
    index: '03',
    tag: {
      en: 'SYSTEMS & VERIFIABILITY',
      zh: '系统工程与可验证性',
    },
    title: {
      en: 'Reliable Agent Systems',
      zh: '可靠的智能体系统工程',
    },
    summary: {
      en: 'Bridging Software Engineering discipline with autonomous agents: clear specification boundaries, traceable intermediate decisions, runtime invariant checks, and graceful recovery when external tools or model assumptions fail.',
      zh: '将软件工程的严谨性引入自主智能体系统：关注清晰的任务规约边界、可追溯的中间决策链路、运行时不变量校验，以及当外部环境异常或模型假设失效时的安全回退与恢复机制。',
    },
    questions: {
      en: [
        'How can software engineering contracts and runtime monitors bound silent cascading errors?',
        'What abstractions make multi-step agent decisions auditable by human developers?',
      ],
      zh: [
        '如何借助契约式规约与运行时监控拦截多步链路中的静默级联错误？',
        '怎样的系统抽象能让复杂的智能体决策过程对人类开发者透明、可审计？',
      ],
    },
    keywords: {
      en: ['Decision Traceability', 'Runtime Verification', 'Fault Recovery'],
      zh: ['决策可追溯性', '运行时校验', '容错与恢复'],
    },
    cover: reliabilityScene,
    coverPosition: '58% 45%',
    sceneCaption: {
      en: 'My Neighbor Totoro · Summer Homestead',
      zh: '《龙猫》夏日在乡间',
    },
  },
];

/**
 * Ongoing Research Projects (Pre-submission / Stealth Mode)
 * =========================================================
 * Tailored for active research whose manuscripts are still in preparation
 * or under blind review. Once submitted to arXiv / accepted, add `links`
 * or move the entry into `publications` below.
 */
export const ongoingProjects: OngoingProject[] = [
  {
    id: 'experience-memory-consolidation',
    period: {
      en: '2026 — Present',
      zh: '2026 — 至今',
    },
    status: {
      en: 'Manuscript in Preparation · Pre-submission',
      zh: '论文撰稿中 · 投稿筹备阶段',
    },
    stealth: true,
    title: {
      en: 'Experience Consolidation & Contamination Control for Long-Horizon Agents',
      zh: '面向长程交互智能体的经验记忆提炼与负迁移抑制研究',
    },
    role: {
      en: 'Ongoing Research Project · ECNU',
      zh: '在研课题 · 华东师范大学',
    },
    summary: {
      en: 'Investigating a structured memory lifecycle for tool-using LLM agents that distills raw interaction trajectories into verifiable experience units while actively pruning misleading or environment-locked priors across task shifts.',
      zh: '针对工具调用型大语言模型智能体在长周期任务中的“记忆污染”与“经验僵化”问题，研究结构化的经验提炼、置信度演化与选择性裁剪机制，提升跨任务经验复用的稳定性。',
    },
    highlights: {
      en: [
        'Formulating criteria to separate transferable procedural insights from transient environment artifacts.',
        'Evaluating memory-induced negative transfer under controlled task and tool perturbations.',
      ],
      zh: [
        '构建区分“可迁移程序性知识”与“瞬态环境偶然特征”的结构化记忆表征。',
        '系统评估多轮交互积累下陈旧经验引发的负迁移现象及主动抑制策略。',
      ],
    },
    tags: {
      en: ['Agent Memory', 'Negative Transfer', 'Long-Horizon Reasoning'],
      zh: ['智能体记忆', '负迁移抑制', '长程规划'],
    },
    availabilityNote: {
      en: 'Repository & experimental artifacts are currently private prior to manuscript submission.',
      zh: '因相关论文尚未完成投稿，实验代码与评测数据暂未公开；投稿完成后将第一时间开源。',
    },
  },
  {
    id: 'traceable-agent-diagnostics',
    period: {
      en: '2026 — Present',
      zh: '2026 — 至今',
    },
    status: {
      en: 'Active Exploration · Internal Prototype',
      zh: '原型构建与实验验证中',
    },
    stealth: true,
    title: {
      en: 'Step-Level Failure Attribution & Contract Checking in Autonomous Workflows',
      zh: '自主工作流中的步级失效归因与运行时规约检查框架',
    },
    role: {
      en: 'Research Engineering Study',
      zh: '研究与系统探索',
    },
    summary: {
      en: 'Designing lightweight execution contracts and trace analyzers to pinpoint where multi-step agent trajectories silently diverge from user intent—before errors compound into irreversible downstream actions.',
      zh: '结合软件工程中的不变量思想与执行轨迹分析，定位多步智能体工作流中“表面执行成功但偏离真实意图”的隐蔽失效节点，探索低开销的运行时拦截与恢复机制。',
    },
    highlights: {
      en: [
        'Fine-grained taxonomy of silent tool-use and state-tracking failures in multi-turn workflows.',
        'Lightweight pre/post-condition guards for auditable agent execution traces.',
      ],
      zh: [
        '梳理多轮工具调用与状态追踪中的细粒度隐式失效分类体系。',
        '设计面向智能体中间动作的轻量级前后置条件守卫与可审计日志结构。',
      ],
    },
    tags: {
      en: ['Runtime Verification', 'Failure Taxonomy', 'Software Engineering for AI'],
      zh: ['运行时验证', '失效归因', 'AI 软件工程'],
    },
    availabilityNote: {
      en: 'Under active iteration; open-source diagnostic toolkit planned alongside future release.',
      zh: '目前处于内部原型迭代阶段，后续计划随研究成果同步开放诊断工具包。',
    },
  },
];

/**
 * Publications (auto-hidden while empty; populate once preprints/papers go live)
 */
export const publications: PublicationItem[] = [];

export const education: EducationItem[] = [
  {
    institution: {
      en: 'East China Normal University (ECNU)',
      zh: '华东师范大学',
    },
    degree: {
      en: 'Graduate Studies in Software Engineering',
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
      en: 'Focus: LLM-based Autonomous Agents, Experience Learning, and Reliable AI Software Engineering.',
      zh: '研究方向：大语言模型智能体、经验学习与记忆演进、可靠智能软件工程。',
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
      'Haotai Huang — Software Engineering at East China Normal University (ECNU). Researching AI agent learning, episodic memory, evaluation, and reliable autonomous systems.',
    skipToContent: 'Skip to main content',
    nav: {
      about: 'About',
      interests: 'Interests',
      research: 'Ongoing Work',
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
      interestsEyebrow: '01 / RESEARCH AGENDA',
      interestsTitle: 'Research Interests',
      interestsSubtitle: 'Core questions guiding my inquiry into learning and dependable AI agents.',
      keyQuestionsLabel: 'Guiding questions',

      projectsEyebrow: '02 / WORK IN PROGRESS',
      projectsTitle: 'Ongoing Research',
      projectsSubtitle:
        'Active investigations currently in manuscript preparation. Detailed preprints and codebases remain private prior to formal submission.',
      stealthNoticeTitle: 'Note on Pre-submission Work',
      stealthNoticeBody:
        'Because manuscripts are currently in preparation for peer review, repositories and full experimental details are temporarily withheld. Happy to connect via email for scholarly exchange.',

      publicationsEyebrow: '03 / PUBLICATIONS',
      publicationsTitle: 'Selected Publications',
      publicationsSubtitle: 'Peer-reviewed papers and preprints.',

      educationEyebrow: '03 / ACADEMIC BACKGROUND',
      educationTitle: 'Education',
      educationSubtitle: 'Academic training in software engineering and computer science.',

      notesEyebrow: '04 / RESEARCH NOTEBOOK',
      notesTitle: 'Notes & Essays',
      notesSubtitle: 'Working notes on agent memory, evaluation methodology, and reading reflections.',
      viewAllNotes: 'Browse all notes',
      emptyNotes: 'New reading notes and essays coming soon.',
    },
    notes: {
      archiveEyebrow: 'RESEARCH NOTEBOOK',
      archiveTitle: 'Notes & Reading Reflections',
      archiveSubtitle:
        'Structured thoughts, mathematical formulations, and reading notes on agent learning, memory systems, and reliable AI engineering.',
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
      ghibliCredit: 'Decorative scene stills courtesy of Studio Ghibli',
      builtWith: 'Typeset in Newsreader & Plus Jakarta Sans · Built with Astro',
      contactPrompt: 'Get in touch',
    },
  },
  zh: {
    siteTitle: 'Haotai Huang · 个人学术主页',
    siteDescription:
      'Haotai Huang — 华东师范大学软件工程研究生。关注大语言模型智能体经验学习、记忆演进、泛化评测与可靠系统工程。',
    skipToContent: '跳转至正文',
    nav: {
      about: '关于',
      interests: '研究兴趣',
      research: '在研课题',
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
      interestsEyebrow: '01 / RESEARCH AGENDA',
      interestsTitle: '研究兴趣',
      interestsSubtitle: '围绕智能体“如何有效学习经验”与“如何保持决策可靠”所关心的核心问题。',
      keyQuestionsLabel: '关注的具体问题',

      projectsEyebrow: '02 / WORK IN PROGRESS',
      projectsTitle: '在研课题与阶段工作',
      projectsSubtitle: '目前正在推进的研究课题与系统探索；因论文处于撰稿与投稿筹备阶段，部分细节与仓库暂未公开。',
      stealthNoticeTitle: '关于未投稿工作的说明',
      stealthNoticeBody:
        '当前在研项目正处于实验整理与论文撰稿阶段（尚未正式投稿），因此完整方法细节与代码仓库暂不对外开放；非常欢迎感兴趣的老师与同学通过邮件交流探讨。',

      publicationsEyebrow: '03 / PUBLICATIONS',
      publicationsTitle: '代表性论文',
      publicationsSubtitle: '已发表论文与公开预印本。',

      educationEyebrow: '03 / ACADEMIC BACKGROUND',
      educationTitle: '教育背景',
      educationSubtitle: '计算机科学与软件工程领域的学术训练经历。',

      notesEyebrow: '04 / RESEARCH NOTEBOOK',
      notesTitle: '研究笔记与随笔',
      notesSubtitle: '记录文献精读、形式化推导与智能体系统设计思考（支持 LaTeX 公式与代码高亮）。',
      viewAllNotes: '查看全部笔记',
      emptyNotes: '研究笔记持续整理中。',
    },
    notes: {
      archiveEyebrow: 'RESEARCH NOTEBOOK',
      archiveTitle: '研究笔记与文献札记',
      archiveSubtitle: '记录关于智能体记忆机制、泛化评测方法论与可靠系统工程的读书笔记与技术随笔。',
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
      ghibliCredit: '页面装饰剧照取自 Studio Ghibli 官方图库',
      builtWith: '基于 Astro 构建 · 支持中英双语与日夜阅读主题',
      contactPrompt: '邮件联系',
    },
  },
} as const;
