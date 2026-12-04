import type { Language } from '../i18n';

export interface Project {
  slug: string;
  title: string;
  description: string;
  categories: string[];
  techStack: string[];
  coverImage: string;
  links: {
    appstore?: string;
    googleplay?: string;
    figma?: string;
    github?: string;
  };
  featured?: boolean;
  metrics?: ProjectMetric[];
}

export interface ProjectMetric {
  value: string;
  label: string;
  liveKey?: 'pickupUsers' | 'pickupPackages';
}

const base = '/kennyreseme';

export const appProjects: Project[] = [
  {
    slug: 'bus',
    title: '跳蛙公車2.0',
    description: '為通勤族重新梳理購票與路線募集介面，負責 App 端改版提案與功能開發，對齊到站推播與帳號流程並順利於雙平台上架。',
    categories: ['maui'],
    techStack: ['.NET MAUI', 'Figma', 'Google登入', '地圖整合', 'Firebase推播'],
    coverImage: `${base}/documents/projects/Bus/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/%E8%B7%B3%E8%9B%99%E5%85%AC%E8%BB%8A2-0/id6667097903',
      googleplay: 'https://play.google.com/store/apps/details?id=tw.wowbus.www&hl=zh_TW'
    },
    featured: true
  },
  {
    slug: 'tuan',
    title: '今皓TUAN AI助理APP',
    description: '讓使用者以語音或文字與授權虛擬角色自然互動並串接日常行事曆，負責 App 端對話介面、第三方登入與語音操作流程開發。',
    categories: ['maui', 'ai'],
    techStack: ['.NET MAUI', 'AI助理', '語音輸入', '第三方登入', 'Google行事曆'],
    coverImage: `${base}/documents/projects/Tuan/cover.png`,
    links: {}
  },
  {
    slug: 'pos',
    title: '島嶼生吐司 手持POS',
    description: '協助司機、門市與倉庫人員把繁瑣的進銷貨與庫存核對改為手持條碼掃描作業，負責 App 端畫面、掃描流程與簽收核銷開發。',
    categories: ['maui'],
    techStack: ['.NET MAUI', 'REST API', '條碼掃描', '進銷貨盤點', 'App端開發'],
    coverImage: `${base}/documents/projects/POS/cover.png`,
    links: {}
  },
  {
    slug: 'pickup',
    title: 'Pickup 取貨吧',
    description: '把台灣網購族散落各家的包裹集中管理，截圖即可自動建單、到店即時推播並於動態島一眼查看取件碼；獨立開發並長期迭代。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'Firebase Functions', 'Gemini AI', 'WidgetKit', 'Live Activity', 'StoreKit 2'],
    coverImage: `${base}/documents/projects/Pickup/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/pickup-%E5%8F%96%E8%B2%A8%E5%90%A7-%E5%8C%85%E8%A3%B9%E8%BF%BD%E8%B9%A4-%E8%B2%A8%E6%85%8B%E6%9F%A5%E8%A9%A2%E5%B7%A5%E5%85%B7/id6758759908'
    },
    metrics: [
      { value: '5,600+', label: '使用者', liveKey: 'pickupUsers' },
      { value: '7,300+', label: '追蹤包裹', liveKey: 'pickupPackages' }
    ],
    featured: true
  },
  {
    slug: 'findtoilets',
    title: 'FindToilets 找廁所',
    description: '解決外出臨時找不到廁所的痛點，收錄全臺 12,000+ 筆公廁資訊並支援斷網查詢、營業時間與親子／無障礙篩選，另依用戶建議推出網頁版。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'MapKit', 'CloudKit', '離線快取', '四語系'],
    coverImage: `${base}/documents/projects/FindToilets/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/findtoilets-%E6%89%BE%E5%BB%81%E6%89%80-%E9%99%84%E8%BF%91%E5%BB%81%E6%89%80%E5%9C%B0%E5%9C%96%E5%B7%A5%E5%85%B7/id6752564383'
    },
    featured: true
  },
  {
    slug: 'mish',
    title: 'Mish 閱讀筆記',
    description: '專為喜歡安靜閱讀的人打造的極簡 7 語系書櫃，免登入即可先記錄心得、登入後自動合併雲端書單，並持續擴充日本書目與載入速度。',
    categories: ['flutter'],
    techStack: ['Flutter', 'Firebase', 'Google Books API', 'RevenueCat', '7 語系'],
    coverImage: `${base}/documents/projects/MIsh/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/mish-%E9%96%B1%E8%AE%80%E7%AD%86%E8%A8%98-%E6%95%B4%E7%90%86%E6%83%B3%E6%B3%95%E8%88%87%E6%9B%B8%E5%96%AE%E7%AE%A1%E7%90%86/id6749848120'
    },
    featured: true
  },
  {
    slug: 'mino',
    title: 'Mino 待辦清單',
    description: '第一個從構想到獨立上架 App Store 的 iOS 練習作，完整跑通跨裝置同步、週期提醒與上架審核流程。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'SwiftData', 'iCloud', '推播提醒'],
    coverImage: `${base}/documents/projects/Mino/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/mino/id6746743276'
    }
  },
  {
    slug: 'spostats',
    title: 'spo.stats for Spotify',
    description: '把個人 Spotify 聽歌排行轉成互動趨勢圖表的練習上架作，自製審核展示模式順利通過商店審查。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'Spotify API', 'OAuth 2.0', 'CloudKit'],
    coverImage: `${base}/documents/projects/SpoStats/cover.png`,
    links: {
      appstore: 'https://apps.apple.com/tw/app/spostats/id6754908333'
    }
  },
  {
    slug: 'soulfeed',
    title: 'SoulFeed',
    description: '探索把 AI 回覆改造成社群留言互動感的實驗型原型，練習多角色提示詞設計與歷史同步。',
    categories: ['flutter'],
    techStack: ['Flutter', 'Gemini AI', 'DeepSeek', 'Firebase'],
    coverImage: `${base}/documents/projects/SoulFeed/cover.png`,
    links: {
      github: 'https://github.com/kenny324324/chat.git'
    }
  }
];

export const systemProjects: Project[] = [
  {
    slug: 'smart-kiosk',
    title: '跨場域智慧互動看板系統（Android 展示機 × 雲端後台）',
    description: '因應公司多處實體場域需求打造的 43 吋直立互動看板與視覺化後台，讓非技術現場人員拖拉即可完成排版發布、30 秒配對上線，一套系統穩定服務兩座合作場域，並串接既有 AI 客服與園區環境資訊落地為易懂介面。',
    categories: ['android', 'ai'],
    techStack: ['Kotlin / Compose', '後台 UI/UX 設計', '所見即所得排版', '6 碼配對', '串接 AI / 測站 API'],
    coverImage: `${base}/documents/projects/SmartKiosk/detailcover.png`,
    links: {}
  },
  {
    slug: 'kebbi-poc',
    title: '服務型機器人語音互動實機評估（POC）',
    description: '在團隊投入正式開發前，獨立完成服務型機器人串接語音對話與表情動作的實機可行性驗證，提前揪出並記錄 11 項原廠未註明的硬體與系統限制，協助團隊精準評估導入風險。',
    categories: ['android', 'ai'],
    techStack: ['Android / Java', 'NuwaSDK', 'AI 串流串接', '實機驗證'],
    coverImage: `${base}/documents/projects/Kebbi3/detailcover.svg`,
    links: {}
  },
  {
    slug: 'ai-prototypes',
    title: 'AI 產品互動原型與展示介面（企業後台 ＆ 文化園區導覽）',
    description: '為加速客戶提案與需求對焦，獨立製作企業 AI 客服前後台高擬真互動原型（含圖表與 4K 產品動效，正式版前端由同事負責），並設計以「單一麥克風取代文字框」為核心的文化園區雙語語音導覽原型。',
    categories: ['ui-design', 'ai'],
    techStack: ['HTML / CSS / JS', 'Chart.js', '語音導覽 PWA', 'Remotion 4K'],
    coverImage: `${base}/documents/projects/AIPrototypes/detailcover.png`,
    links: {}
  }
];

export const systemProjectIcons: Record<string, string> = {
  'smart-kiosk': 'fas fa-desktop',
  'kebbi-poc': 'fas fa-robot',
  'ai-prototypes': 'fas fa-wand-magic-sparkles'
};

const appProjectTranslations: Record<string, Partial<Pick<Project, 'title' | 'description' | 'techStack' | 'metrics'>>> = {
  bus: {
    title: 'WowBus 2.0',
    description: 'Redesigned commuter ticketing and route-crowdsourcing flows on the app side, aligning arrival alerts and login states through dual-store launch.',
    techStack: ['.NET MAUI', 'Figma', 'Google Login', 'Maps', 'Firebase Push']
  },
  tuan: {
    title: 'TUAN AI Assistant App',
    description: 'Built the mobile voice/text chat interface, third-party login, and Google Calendar flows for an authorized virtual-character assistant app.',
    techStack: ['.NET MAUI', 'AI Assistant', 'Voice Input', 'Third-Party Login', 'Google Calendar']
  },
  pos: {
    title: 'Island Toast Handheld POS',
    description: 'Replaced error-prone manual stock checks for drivers and store staff with a barcode-driven mobile app covering receiving, stocktaking, and sign-offs.',
    techStack: ['.NET MAUI', 'REST API', 'Barcode Scanning', 'Inventory Flows', 'App-Side Dev']
  },
  pickup: {
    title: 'Pickup',
    description: 'Brings Taiwan online shoppers’ scattered parcels into one calm app with screenshot import, arrival push alerts, and Dynamic Island pickup cards.',
    techStack: ['SwiftUI', 'Firebase Functions', 'Gemini AI', 'WidgetKit', 'Live Activity', 'StoreKit 2'],
    metrics: [
      { value: '5,600+', label: 'Users', liveKey: 'pickupUsers' },
      { value: '7,300+', label: 'Packages', liveKey: 'pickupPackages' }
    ]
  },
  findtoilets: {
    title: 'FindToilets',
    description: 'Helps people locate nearby public restrooms offline across 12,000+ Taiwan locations with hours and accessible/family filters—plus a user-requested web map.',
    techStack: ['SwiftUI', 'MapKit', 'CloudKit', 'Offline Cache', '4 Languages']
  },
  mish: {
    title: 'Mish Reading Notes',
    description: 'A calm 7-language reading shelf that works before sign-in, merges guest notes smoothly to the cloud, and expanded with Japanese book search in 2026.',
    techStack: ['Flutter', 'Firebase', 'Google Books API', 'RevenueCat', '7 Languages']
  },
  mino: {
    title: 'Mino To-Do List',
    description: 'First independently shipped iOS app covering cross-device sync, recurring reminders, and end-to-end App Store release.',
    techStack: ['SwiftUI', 'SwiftData', 'iCloud', 'Local Notifications']
  },
  spostats: {
    title: 'spo.stats for Spotify',
    description: 'Listening-history chart app published on the App Store with custom trend visuals and a dedicated review demo mode.',
    techStack: ['SwiftUI', 'Spotify API', 'OAuth 2.0', 'CloudKit']
  },
  soulfeed: {
    title: 'SoulFeed',
    description: 'Experimental prototype turning AI responses into social-style multi-character comments with synced history.',
    techStack: ['Flutter', 'Gemini AI', 'DeepSeek', 'Firebase']
  }
};

const systemProjectTranslations: Record<string, Partial<Pick<Project, 'title' | 'description' | 'techStack'>>> = {
  'smart-kiosk': {
    title: 'Multi-Venue Smart Kiosk & Visual CMS',
    description: 'A 43-inch vertical interactive kiosk and drag-and-drop web CMS built for physical venues—letting non-technical staff publish layouts and pair screens in 30 seconds across two live venues while turning existing AI and sensor APIs into clear visitor screens.',
    techStack: ['Kotlin / Compose', 'Admin UI/UX', 'WYSIWYG Layout', '6-Digit Pairing', 'AI / Sensor API UI']
  },
  'kebbi-poc': {
    title: 'Service Robot Voice & AI Hardware POC',
    description: 'Validated end-to-end voice, expression, and AI chat feasibility on a physical service robot before full investment, uncovering 11 undocumented hardware constraints for team decision-making.',
    techStack: ['Android / Java', 'NuwaSDK', 'AI Streaming', 'Hardware POC']
  },
  'ai-prototypes': {
    title: 'Interactive AI Product Prototypes (Enterprise CMS & Cultural Park)',
    description: 'Built clickable enterprise AI console prototypes and 4K promo visuals to align client expectations early (production frontend led by teammate), alongside a bilingual voice-first cultural park guide PWA.',
    techStack: ['HTML / CSS / JS', 'Chart.js', 'Voice Guide PWA', 'Remotion 4K']
  }
};

export function getAppProjects(lang: Language): Project[] {
  return localizeProjects(appProjects, appProjectTranslations, lang);
}

export function getSystemProjects(lang: Language): Project[] {
  return localizeProjects(systemProjects, systemProjectTranslations, lang);
}

function localizeProjects(
  projects: Project[],
  translations: Record<string, Partial<Pick<Project, 'title' | 'description' | 'techStack' | 'metrics'>>>,
  lang: Language
): Project[] {
  if (lang !== 'en') return projects;
  return projects.map((project) => ({
    ...project,
    ...translations[project.slug]
  }));
}
