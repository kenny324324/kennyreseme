import type { Language } from '../types';

export type { Language };

export const defaultLang: Language = 'zh-TW';

export const languages: Record<Language, string> = {
  'zh-TW': '繁中',
  en: 'EN'
};

export const ui = {
  'zh-TW': {
    siteDescription: 'Mobile App 工程師，聚焦 iOS（SwiftUI）、Flutter、Kotlin Compose 跨平台開發、App 上架與跨職能產品交付',
    nav: {
      home: '首頁',
      about: '關於我',
      skills: '專業技能',
      projects: '專案作品',
      pmProjects: 'PM 協作',
      experience: '工作經歷',
      resume: '下載履歷',
      backHome: '返回首頁',
      menu: '切換選單'
    },
    hero: {
      eyebrow: '您好，我是',
      location: '台北，台灣 · Taipei, Taiwan',
      availability: 'Available for work',
      description:
        '我專注把複雜需求轉化為<mark>直覺好用的 App 與互動介面</mark>，能從需求拆解、<mark>互動原型</mark>、功能開發一路做到上架與長期維護。在公司累積交通購票、門市作業與多場域互動看板等商業交付，工作之外也獨立打造並持續營運多款 <mark>App Store 上架工具</mark>。',
      work: '我的作品',
      experience: '我的經歷',
      featured: '主打作品',
      featuredTagline: 'iOS 獨立上架 · 台灣網購包裹追蹤',
      stack: '主要技術',
      viewCase: '看案例',
      locationShort: '台北，台灣',
      focusLine: 'Mobile App · UI/UX · 跨職能交付',
      stats: {
        years: '年經驗',
        projects: '個 App 專案',
        platforms: '個平台'
      }
    },
    about: {
      title: '關於我',
      eyebrow: 'About',
      appProjects: 'App 專案',
      years: '工作年資（含實習）',
      credentials: ['長庚大學資訊管理學系', 'TOEIC 835', '台北']
    },
    skills: {
      eyebrow: 'Skills',
      title: '專業技能',
      description: '結合介面設計思維、行動端開發與跨團隊交付經驗，把使用者痛點確實落地成穩定好用的產品。',
      proof: '應用經驗'
    },
    projects: {
      eyebrow: 'Projects',
      title: '專案作品',
      commercial: '公司商業 App',
      personal: '個人精選上架作品',
      practice: '更多個人練習作品',
      system: '場域互動、硬體評估與互動原型'
    },
    pm: {
      eyebrow: 'PM Work',
      title: 'PM 與系統專案交付',
      description: '除行動端開發外，我也主導多項政府與企業系統的需求規劃、互動原型、上線驗收與中途接棒維運，幫團隊把模糊需求收斂成能如期交付的產品。',
      currentScope: '交付範圍',
      currentScopeDescription:
        '以下精選 4 個最具代表性的系統交付案例，涵蓋大型競賽平台、全國性雙語官網改版、多階段媒合系統，以及前同事離職後中途接棒維運的客戶專案（均已去識別化）。',
      outputs: '關鍵成果',
      supportTitle: '其他交付與協作經驗'
    },
    experience: {
      eyebrow: 'Experience',
      title: '工作經歷',
      description: '近三年橫跨商業 App 開發、系統交付與獨立產品營運，每一段經歷都聚焦在解決真實場域問題並穩定交到使用者手上。'
    },
    projectDetail: {
      background: '專案背景',
      techStack: 'Tech Stack',
      noImage: 'No Image',
      process: '開發流程',
      designProcess: '設計流程',
      developmentProcess: '開發流程',
      challenges: '技術挑戰與解決方案',
      situation: '情境',
      difficulty: '困難點',
      solution: '解決方案',
      result: '結果',
      highlights: '設計與技術亮點',
      reflection: '學習與反思',
      interest: '對這個專案有興趣？',
      videoUnsupported: '您的瀏覽器不支援影片播放'
    },
    language: {
      label: '切換語言'
    }
  },
  en: {
    siteDescription: 'Mobile App Engineer focused on iOS (SwiftUI), Flutter, Kotlin Compose cross-platform development, App Store releases, and cross-functional product delivery.',
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      pmProjects: 'PM Work',
      experience: 'Experience',
      resume: 'Resume',
      backHome: 'Back Home',
      menu: 'Toggle menu'
    },
    hero: {
      eyebrow: 'Hello, I am',
      location: 'Taipei, Taiwan',
      availability: 'Available for work',
      description:
        'I turn complex requirements into <mark>intuitive apps and interfaces</mark>—taking products from specs and <mark>interactive prototypes</mark> through engineering, store release, and long-term maintenance. My work spans commercial transit, retail, and multi-venue kiosk projects alongside <mark>self-published App Store tools</mark>.',
      work: 'View Work',
      experience: 'Experience',
      featured: 'Featured',
      featuredTagline: 'Self-published iOS · Parcel tracker',
      stack: 'Core stack',
      viewCase: 'View case',
      locationShort: 'Taipei, Taiwan',
      focusLine: 'Mobile App · UI/UX · Product Delivery',
      stats: {
        years: 'Years',
        projects: 'Apps',
        platforms: 'Platforms'
      }
    },
    about: {
      title: 'About',
      eyebrow: 'About',
      appProjects: 'App Projects',
      years: 'Years (incl. intern)',
      credentials: ['B.S. in Information Management, Chang Gung Univ.', 'TOEIC 835', 'Taipei']
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Skills',
      description: 'Combining interface design thinking, mobile engineering, and cross-functional delivery to turn real user pain points into reliable shipped products.',
      proof: 'Used in'
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Projects',
      commercial: 'Commercial Apps',
      personal: 'Featured Self-Published Apps',
      practice: 'Earlier Practice Apps',
      system: 'Venue Kiosk, Hardware POC & Prototypes'
    },
    pm: {
      eyebrow: 'PM Work',
      title: 'PM & System Delivery',
      description: 'Beyond mobile engineering, I lead product scoping, interactive prototypes, launch QA, and mid-stream project handovers—helping teams turn ambiguous goals into on-time launches.',
      currentScope: 'Delivery Scope',
      currentScopeDescription:
        'Four selected delivery engagements spanning a national AI competition portal, a bilingual association revamp, a multi-stage matching platform, and mid-stream client handovers (all de-identified).',
      outputs: 'Key Outcomes',
      supportTitle: 'Additional Delivery & Operations Experience'
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Experience',
      description: 'Three years across commercial app engineering, system delivery, and independent product ownership—always focused on solving practical problems and shipping reliably.'
    },
    projectDetail: {
      background: 'Project Background',
      techStack: 'Tech Stack',
      noImage: 'No Image',
      process: 'Development Process',
      designProcess: 'Design Process',
      developmentProcess: 'Engineering Process',
      challenges: 'Technical Challenges & Solutions',
      situation: 'Situation',
      difficulty: 'Challenge',
      solution: 'Solution',
      result: 'Result',
      highlights: 'Design & Technical Highlights',
      reflection: 'Learning & Reflection',
      interest: 'Interested in this project?',
      videoUnsupported: 'Your browser does not support video playback.'
    },
    language: {
      label: 'Switch language'
    }
  }
} as const;

export function getLangFromUrl(url: URL, baseUrl = ''): Language {
  const path = stripBase(url.pathname, baseUrl);
  return path === '/en' || path.startsWith('/en/') ? 'en' : defaultLang;
}

export function getHomePath(lang: Language, baseUrl = ''): string {
  return getLocalizedPath('/', lang, baseUrl);
}

export function getSectionPath(sectionId: string, lang: Language, baseUrl = ''): string {
  return `${getHomePath(lang, baseUrl)}#${sectionId}`;
}

export function getProjectPath(slug: string, lang: Language, baseUrl = ''): string {
  return getLocalizedPath(`/projects/${slug}`, lang, baseUrl);
}

export function getLocalizedPath(path: string, lang: Language, baseUrl = ''): string {
  if (/^https?:\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  let pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  pathname = pathname || '/';

  const base = normalizeBase(baseUrl);
  pathname = stripLocale(stripBase(pathname, base));

  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }

  const localizedPath =
    lang === 'en'
      ? `${base}/en${pathname === '/' ? '' : pathname}`
      : `${base}${pathname}`;

  return `${localizedPath || '/'}${hash}`;
}

function normalizeBase(baseUrl: string): string {
  if (!baseUrl || baseUrl === '/') return '';
  return baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
}

function stripBase(pathname: string, baseUrl: string): string {
  const base = normalizeBase(baseUrl);
  let clean = pathname || '/';
  if (base && clean.startsWith(base)) {
    clean = clean.slice(base.length) || '/';
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function stripLocale(pathname: string): string {
  if (pathname === '/en') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3) || '/';
  return pathname;
}
