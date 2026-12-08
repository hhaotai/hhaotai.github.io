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
  // 注意：ACL/ICML 双盲审稿期间，请勿将含论文具体题目与未公开细节的求职简历挂到公网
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
    en: 'Researching Semi-Supervised LLMs & Continual Self-Evolution',
    zh: '关注大模型半监督学习与自我持续进化',
  } satisfies LocalizedText,
  lead: {
    en: 'Exploring how large language models learn reliably from unlabeled data—and evolve continuously through experience and feedback.',
    zh: '探索大语言模型如何从海量无标注数据中稳健学习，以及如何在持续交互与反馈中实现可靠的自我进化。',
  } satisfies LocalizedText,
  bio: {
    en: 'I am pursuing Software Engineering at East China Normal University (ECNU), following my undergraduate degree in Computer Science and Technology at Huaqiao University. My current research centers on semi-supervised learning for large language models and continual self-evolution mechanisms—studying how models and agents can improve beyond static supervision without collapsing, forgetting, or losing reliability.',
    zh: '目前就读于华东师范大学软件工程专业（本科毕业于华侨大学计算机科学与技术专业）。我当前的研究聚焦于大语言模型的半监督学习与自我持续进化机制——探索模型与智能体如何突破静态人工标注上限，在抑制噪声放大、灾难性遗忘与分布坍缩的前提下实现稳健的持续能力演进。',
  } satisfies LocalizedText,
  collaborationNote: {
    en: 'Open to academic discussions and algorithm internship opportunities in LLM post-training, semi-supervised learning, and self-evolving agents.',
    zh: '欢迎围绕大模型后训练、半监督学习与自我进化智能体展开学术交流，也期待相关方向的算法实习机会。',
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
      en: [
        'Semi-Supervised Learning for LLMs',
        'Continual Self-Evolution',
        'Reliable Generalization & Evaluation',
      ],
      zh: ['大语言模型半监督学习', '模型与智能体的自我持续进化', '可验证泛化与可靠系统评估'],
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
    id: 'semi-supervised-llm',
    index: '01',
    tag: {
      en: 'LABEL-EFFICIENT LEARNING',
      zh: '低标注高效学习',
    },
    title: {
      en: 'Semi-Supervised Learning for LLMs',
      zh: '大语言模型半监督学习',
    },
    summary: {
      en: 'High-quality human annotations are expensive and quickly saturate on specialized tasks. I study how LLMs can harness abundant unlabeled data safely—filtering noisy self-generated supervision, calibrating model confidence, and preventing confirmation bias across training rounds.',
      zh: '高质量人工标注成本高昂且在复杂任务上极易触及天花板。我关注大语言模型如何安全高效地利用海量无标注数据：如何辨别与筛选高质量伪监督信号、校准模型置信度，并防止多轮自训练中的确认偏误与误差放大。',
    },
    questions: {
      en: [
        'How can we separate genuinely informative unlabeled samples from high-confidence hallucinations?',
        'What calibration or consistency signals prevent iterative self-training from amplifying early errors?',
      ],
      zh: [
        '在缺乏人工真值标签时，如何区分“高价值伪标签”与“高置信度幻觉”？',
        '怎样的置信度校准或一致性约束，才能防止多轮半监督自训练放大早期偏差？',
      ],
    },
    keywords: {
      en: ['Semi-Supervised Learning', 'Pseudo-Labeling', 'Confidence Calibration'],
      zh: ['半监督学习', '伪标签筛选', '置信度校准'],
    },
    cover: evaluationScene,
    coverPosition: '62% 35%',
    sceneCaption: {
      en: 'The Wind Rises · Open Sky',
      zh: '《起风了》晴空试飞',
    },
  },
  {
    id: 'self-evolution',
    index: '02',
    tag: {
      en: 'CONTINUAL IMPROVEMENT',
      zh: '闭环自主演进',
    },
    title: {
      en: 'Continual Self-Evolution',
      zh: '模型与智能体的自我持续进化',
    },
    summary: {
      en: 'Static frozen models struggle in open-ended, shifting environments. I investigate closed-loop self-evolution across weights, episodic memory, and workflows—understanding how systems turn interaction feedback into durable capability gains without suffering model collapse or catastrophic forgetting.',
      zh: '参数冻结的静态模型难以适应开放且动态变化的真实环境。我研究跨越参数更新、记忆沉淀与工作流优化的闭环自我持续进化范式——探索系统如何将环境反馈转化为稳健的能力跃升，同时规避模型坍缩、奖励黑客与灾难性遗忘。',
    },
    questions: {
      en: [
        'When does recursive self-improvement yield genuine generalization versus entropy collapse?',
        'How should fast non-parametric memory updates coordinate with slower weight-level adaptation?',
      ],
      zh: [
        '递归自我迭代在什么条件下能带来真实泛化跃升，又在什么边界上退化为分布坍缩？',
        '快尺度的非参数记忆/策略演化与慢尺度的参数更新之间应如何协同？',
      ],
    },
    keywords: {
      en: ['Self-Evolving Agents', 'Continual Learning', 'Verifiable Feedback'],
      zh: ['自我持续进化', '持续学习', '可验证反馈'],
    },
    cover: memoryScene,
    coverPosition: '50% 65%',
    sceneCaption: {
      en: 'Spirited Away · Sea Railway',
      zh: '《千与千寻》海上列车',
    },
  },
  {
    id: 'reliable-systems',
    index: '03',
    tag: {
      en: 'GENERALIZATION & RELIABILITY',
      zh: '泛化评估与系统可靠性',
    },
    title: {
      en: 'Reliable & Generalizable Agent Systems',
      zh: '可靠与泛化的智能体系统',
    },
    summary: {
      en: 'Improvement only counts if it holds under unfamiliar constraints. Grounded in software engineering discipline, I care about rigorous evaluation beyond binary end-state accuracy, traceable intermediate decisions, and practical safeguards against silent failure modes.',
      zh: '只有在陌生约束与分布偏移下依然成立的提升，才是真正的进化。结合软件工程视角，我同样关注超越二元成功率的细粒度诊断评测、可追溯的决策链路以及针对隐式失效的运行时防护机制。',
    },
    questions: {
      en: [
        'How can we detect silent reward hacking or shortcut overfitting during iterative evolution?',
        'What evaluation protocols faithfully measure long-horizon stability across task shifts?',
      ],
      zh: [
        '如何在持续进化过程中及早发现隐蔽的奖励黑客（Reward Hacking）与捷径过拟合？',
        '怎样的评测协议能忠实度量跨任务分布偏移下的长程稳定性？',
      ],
    },
    keywords: {
      en: ['Out-of-Distribution Eval', 'Failure Analysis', 'AI Software Engineering'],
      zh: ['分布外泛化评测', '失效归因', 'AI 软件工程'],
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
 * Ongoing Research Projects (Double-Blind Safe Pre-submission Summary)
 * =====================================================================
 * Only high-level problem areas are shown publicly to strictly comply with
 * ACL / ICML double-blind anonymity policies. Populate `links` or move
 * entries into `publications` once preprints/papers are officially public.
 */
export const ongoingProjects: OngoingProject[] = [
  {
    id: 'llm-semi-supervised-learning',
    period: {
      en: '2026 — Present',
      zh: '2026 — 至今',
    },
    status: {
      en: 'Manuscript in Preparation · Targeting ACL',
      zh: '论文撰稿中 · 拟投 ACL（匿名脱敏）',
    },
    stealth: true,
    title: {
      en: 'Semi-Supervised Learning for Large Language Models',
      zh: '大语言模型的半监督学习机制研究',
    },
    role: {
      en: 'Ongoing Research · ECNU',
      zh: '在研科研课题 · 华东师范大学',
    },
    summary: {
      en: 'Studying label-efficient training paradigms that unlock large-scale unlabeled corpora for LLMs while controlling pseudo-label noise, confirmation bias, and calibration drift across iterative training stages.',
      zh: '围绕大模型在标注稀缺场景下的高效训练问题，探索如何从大规模无标注数据中提取高信噪比的监督信号，并在多轮迭代中有效控制伪标签噪声、确认偏误与校准漂移。',
    },
    highlights: {
      en: [
        'Investigating principled supervision filtering and uncertainty-aware sample utilization under limited gold labels.',
        'Analyzing stability and generalization behavior across diverse downstream NLP and reasoning tasks.',
      ],
      zh: [
        '探索有限真值标注条件下兼顾数据利用率与信号可靠性的无标注样本筛选与利用范式。',
        '系统分析不同下游任务与分布条件下的训练稳定性及泛化收益边界。',
      ],
    },
    tags: {
      en: ['Semi-Supervised Learning', 'LLM Post-Training', 'Data Efficiency'],
      zh: ['大模型半监督', '后训练数据高效', '伪标签校准'],
    },
    availabilityNote: {
      en: 'Exact paper title, methodological details, and repository are withheld to preserve double-blind review anonymity.',
      zh: '为严格遵守双盲审稿匿名政策，具体论文题目、方法细节与实验代码暂不对外公开，待正式投稿公开后补充。',
    },
  },
  {
    id: 'continual-self-evolution',
    period: {
      en: '2026 — Present',
      zh: '2026 — 至今',
    },
    status: {
      en: 'Manuscript in Preparation · Targeting ICML',
      zh: '论文撰稿中 · 拟投 ICML（匿名脱敏）',
    },
    stealth: true,
    title: {
      en: 'Continual Self-Evolution for LLMs and Autonomous Agents',
      zh: '大模型与智能体的自我持续进化机制研究',
    },
    role: {
      en: 'Ongoing Research · ECNU',
      zh: '在研科研课题 · 华东师范大学',
    },
    summary: {
      en: 'Investigating mechanisms that enable LLMs and agents to continuously improve over sequential experience while balancing plasticity and stability—preventing catastrophic forgetting, reward hacking, and distribution collapse.',
      zh: '面向开放环境中的长期任务交互，研究支持大模型与智能体持续自我进化的闭环机制，重点攻克迭代过程中的稳定性–可塑性权衡、灾难性遗忘抑制与退化风险防控。',
    },
    highlights: {
      en: [
        'Examining long-horizon self-evolution dynamics and failure modes under imperfect feedback signals.',
        'Designing disciplined update and retention strategies to sustain continual gains across tasks.',
      ],
      zh: [
        '深入刻画非完美反馈条件下长程自我迭代的演化动力学与典型退化现象。',
        '探索面向多阶段持续演进的稳健更新与经验留存策略，保障跨任务持续增益。',
      ],
    },
    tags: {
      en: ['Continual Self-Evolution', 'Self-Improving Agents', 'Stability-Plasticity'],
      zh: ['自我持续进化', '持续学习', '稳健演进机制'],
    },
    availabilityNote: {
      en: 'Exact paper title, methodological details, and repository are withheld to preserve double-blind review anonymity.',
      zh: '为严格遵守双盲审稿匿名政策，具体论文题目、方法细节与实验代码暂不对外公开，待正式投稿公开后补充。',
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
      en: 'Focus: Semi-Supervised Learning for LLMs, Continual Self-Evolution, and Reliable AI Systems.',
      zh: '研究方向：大语言模型半监督学习、自我持续进化机制与可靠智能体系统。',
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
      'Haotai Huang — Software Engineering at East China Normal University (ECNU). Researching semi-supervised learning for LLMs, continual self-evolution, and reliable AI systems.',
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
      interestsSubtitle: 'Core questions guiding my inquiry into label-efficient learning and continual self-evolution.',
      keyQuestionsLabel: 'Guiding questions',

      projectsEyebrow: '02 / WORK IN PROGRESS',
      projectsTitle: 'Ongoing Research',
      projectsSubtitle:
        'Active research directions currently in manuscript preparation. Specific titles, method details, and repositories stay private prior to double-blind review.',
      stealthNoticeTitle: 'Double-Blind Anonymity Notice',
      stealthNoticeBody:
        'To strictly respect ACL / ICML double-blind review policies, only high-level research themes are summarized here. Full preprints and codebases will be linked once publicly released; feel free to reach out via email for scholarly discussion.',

      publicationsEyebrow: '03 / PUBLICATIONS',
      publicationsTitle: 'Selected Publications',
      publicationsSubtitle: 'Peer-reviewed papers and preprints.',

      educationEyebrow: '03 / ACADEMIC BACKGROUND',
      educationTitle: 'Education',
      educationSubtitle: 'Academic training in software engineering and computer science.',

      notesEyebrow: '04 / RESEARCH NOTEBOOK',
      notesTitle: 'Notes & Essays',
      notesSubtitle: 'In-depth literature syntheses, conceptual frameworks, and critical reflections with references.',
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
      ghibliCredit: 'Decorative scene stills courtesy of Studio Ghibli',
      builtWith: 'Typeset in Newsreader & Plus Jakarta Sans · Built with Astro',
      contactPrompt: 'Get in touch',
    },
  },
  zh: {
    siteTitle: 'Haotai Huang · 个人学术主页',
    siteDescription:
      'Haotai Huang — 华东师范大学软件工程研究生。关注大语言模型半监督学习、自我持续进化机制与可靠智能体系统。',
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
      interestsSubtitle: '围绕大语言模型“高效半监督学习”与“稳健自我持续进化”所关注的核心科学问题。',
      keyQuestionsLabel: '关注的具体问题',

      projectsEyebrow: '02 / WORK IN PROGRESS',
      projectsTitle: '在研课题',
      projectsSubtitle: '当前正在推进的科研课题；为严格遵守双盲审稿匿名规范，公开主页仅做高层次方向概述。',
      stealthNoticeTitle: '关于双盲审稿匿名期的说明',
      stealthNoticeBody:
        '以下课题正处于论文撰稿与投稿筹备阶段（目标会议：ACL / ICML），遵循双盲评审匿名要求，暂不公开具体题目、核心方法缩写与代码仓库；待正式公开后将第一时间补全预印本与开源链接，欢迎通过邮件交流探讨。',

      publicationsEyebrow: '03 / PUBLICATIONS',
      publicationsTitle: '代表性论文',
      publicationsSubtitle: '已发表论文与公开预印本。',

      educationEyebrow: '03 / ACADEMIC BACKGROUND',
      educationTitle: '教育背景',
      educationSubtitle: '计算机科学与软件工程领域的学术训练经历。',

      notesEyebrow: '04 / RESEARCH NOTEBOOK',
      notesTitle: '研究笔记与文献综述',
      notesSubtitle: '系统梳理领域脉络、方法优缺点剖析与经典文献笔记（支持 LaTeX 公式与参考文献索引）。',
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
      ghibliCredit: '页面装饰剧照取自 Studio Ghibli 官方图库',
      builtWith: '基于 Astro 构建 · 支持中英双语与日夜阅读主题',
      contactPrompt: '邮件联系',
    },
  },
} as const;
