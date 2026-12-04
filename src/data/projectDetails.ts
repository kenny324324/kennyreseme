import {
  parseBackground,
  parseHighlights,
  parseChallenges,
  parseProcess,
  parseReflection,
  parseLinks,
  parseCustomSections,
  findProjectImage
} from '../utils/contentLoader';
import type { Language } from '../i18n';
import type { ProjectMetric } from './projects';

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categories: string[];
  techStack: string[];
  coverImage: string;
  detailImage: string;
  links: {
    appstore?: string;
    googleplay?: string;
    figma?: string;
    github?: string;
  };
  background: string;
  highlights: {
    title: string;
    description: string;
    media?: string;
    mediaType?: 'video' | 'image';
  }[];
  challenges: {
    title: string;
    situation: string;
    difficulty: string;
    solution: string;
    result: string;
  }[];
  process: {
    design: string[];
    development: string[];
    designImage?: string;
    developmentImage?: string;
  };
  reflection: string[];
  customSections: {
    title: string;
    icon: string;
    order: number;
    style: 'list' | 'cards';
    items: string[];
  }[];
  metrics?: ProjectMetric[];
}

const base = '/kennyreseme';

// 專案基本資訊（不從 txt 載入的部分）
interface ProjectMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categories: string[];
  techStack: string[];
  folder: string; // txt 檔案所在資料夾名稱
  metrics?: ProjectMetric[];
  defaultLinks?: {
    appstore?: string;
    googleplay?: string;
    figma?: string;
    github?: string;
  };
}

const projectMeta: Record<string, ProjectMeta> = {
  bus: {
    slug: 'bus',
    title: '跳蛙公車2.0',
    subtitle: '公司商業專案｜讓通勤族更好找車、買票的跨平台改版',
    description: '針對舊版介面雜亂、募集新路線只能看文字猜站牌的痛點，重新梳理通勤族的找車與訂票體驗。我負責 App 端的介面改版提案與跨平台實作，對齊後端接口、地圖選站與到站通知，協助產品順利在 App Store 與 Google Play 正式上架。',
    categories: ['maui'],
    techStack: ['.NET MAUI', 'Figma', 'Google登入', '地圖整合', 'Firebase推播', 'UI改版'],
    folder: 'Bus',
    defaultLinks: {
      appstore: 'https://apps.apple.com/tw/app/%E8%B7%B3%E8%9B%99%E5%85%AC%E8%BB%8A2-0/id6667097903',
      googleplay: 'https://play.google.com/store/apps/details?id=tw.wowbus.www&hl=zh_TW'
    }
  },
  tuan: {
    slug: 'tuan',
    title: '今皓TUAN AI助理APP',
    subtitle: '公司商業專案｜像和真人互動的授權虛擬角色語音助理',
    description: '把冷冰冰的文字機器人改造成能聽、能說的授權藝人虛擬助理，讓使用者開口就能聊天與安排行程。我負責 App 端互動介面、一鍵第三方登入、語音輸入與 Google 行事曆串接，並對接團隊整合的語音與影像服務。',
    categories: ['maui', 'ai'],
    techStack: ['.NET MAUI', 'AI助理', '語音輸入', '第三方登入', 'Google行事曆'],
    folder: 'Tuan'
  },
  pos: {
    slug: 'pos',
    title: '島嶼生吐司 手持POS',
    subtitle: '公司商業專案｜取代紙本核對的門市與倉管手持作業 App',
    description: '解決司機配送、門市驗貨與倉庫盤點靠紙本人工對帳耗時又容易出錯的現場痛點。我負責跨平台 App 端畫面、單手條碼掃描流程與單據追蹤實作，每週依第一線人員回饋快速微調至正式投入日常營運。',
    categories: ['maui'],
    techStack: ['.NET MAUI', 'API串接', '硬體整合', '條碼掃描', '內部系統'],
    folder: 'POS'
  },
  mino: {
    slug: 'mino',
    title: 'Mino 待辦清單',
    subtitle: '個人練習上架｜第一個從零獨立上架 App Store 的 iOS 作品',
    description: '第一個從想法設計、功能開發到商店審核全程獨立完成的 iOS 作品。以柔和低干擾的莫蘭迪視覺搭配跨裝置雲端同步與 10 種彈性重複提醒，完整跑通原生 iOS 產品開發與上架流程。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'iCloud', '推播提醒', 'App Store', '自主學習'],
    folder: 'Mino'
  },
  mish: {
    slug: 'mish',
    title: 'Mish 閱讀筆記',
    subtitle: '個人作品｜輕量不打擾的 7 語系閱讀書櫃 App',
    description: '為喜歡安靜閱讀的人打造的「極簡書櫃」，解決坊間閱讀工具介面雜亂、必須先註冊才能記筆記的門檻。我從介面設計、免登入體驗、雲端合併同步到訂閱方案全程獨立完成並上架，2026 年持續依回饋擴充日本書目與改善書櫃開啟速度。',
    categories: ['flutter'],
    techStack: ['Flutter', 'Firebase', 'Google Books API', '日本書目擴充', 'RevenueCat', '7 語系'],
    folder: 'MIsh',
    defaultLinks: {
      appstore: 'https://apps.apple.com/tw/app/mish-%E9%96%B1%E8%AE%80%E7%AD%86%E8%A8%98-%E6%95%B4%E7%90%86%E6%83%B3%E6%B3%95%E8%88%87%E6%9B%B8%E5%96%AE%E7%AE%A1%E7%90%86/id6749848120'
    }
  },
  pickup: {
    slug: 'pickup',
    title: 'Pickup 取貨吧',
    subtitle: '個人作品｜台灣網購族一站式包裹追蹤 App',
    description: '為解決網購一次買多樣商品、卻得在各家物流網站反覆查單號的痛點而獨立打造。從介面設計、截圖自動建單、到店即時推播到鎖定畫面與動態島取件卡片全程一手包辦，上架後持續迭代至 2.3.x 版，目前已累積超過 5,600 位使用者與 7,300 件追蹤包裹（上方數據即時同步自後端）。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'Firebase Functions', 'SwiftData', 'Gemini AI', 'WidgetKit', 'Live Activity', 'StoreKit 2'],
    folder: 'Pickup',
    metrics: [
      { value: '5,600+', label: '使用者', liveKey: 'pickupUsers' },
      { value: '7,300+', label: '追蹤包裹', liveKey: 'pickupPackages' }
    ]
  },
  findtoilets: {
    slug: 'findtoilets',
    title: 'FindToilets 找廁所',
    subtitle: '個人作品｜離線可用的全臺公廁地圖 App',
    description: '為了解決外出臨時急著找廁所、卻不知道哪裡乾淨或有沒有開門的焦慮，整合環境部超過 12,000 筆全臺公廁資料做成斷網也能快速查詢的地圖工具。2026 年主動完成資料源遷移，補齊營業時間與無障礙／親子篩選，並回應使用者回饋順手推出免安裝的網頁版地圖。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'MapKit', 'CloudKit', '離線快取', '四語系', '資料遷移'],
    folder: 'FindToilets'
  },
  spostats: {
    slug: 'spostats',
    title: 'spo.stats for Spotify',
    subtitle: '個人練習上架｜把聽歌排行變成互動趨勢圖表的個人工具',
    description: '不滿足於市面上冷冰冰的聽歌名次清單，獨立打造以互動折線圖與長條圖為核心的 Spotify 個人聆聽追蹤工具，支援跨裝置同步與 7 天排名演變；已順利通過 App Store 審核上架，受限於平台開發者名額政策目前定位為個人長期使用作品。',
    categories: ['swift'],
    techStack: ['SwiftUI', 'Spotify API', 'OAuth 2.0 PKCE', 'CloudKit', '自主學習'],
    folder: 'SpoStats',
    defaultLinks: {
      appstore: 'https://apps.apple.com/tw/app/spostats/id6754908333'
    }
  },
  soulfeed: {
    slug: 'soulfeed',
    title: 'SoulFeed',
    subtitle: '個人實驗原型｜讓五個性格鮮明的 AI 角色陪你聊日常的動態牆',
    description: '跳脫傳統一問一答聊天室，把分享日常小事做成「內心動態牆」：寫下今天做的事後，五種截然不同的 AI 角色會輪流留言打分並延續對話，同時支援免登入先試玩與雲端同步；目前為未上架的實驗原型。',
    categories: ['flutter'],
    techStack: ['Flutter', 'Gemini AI', 'DeepSeek', 'Firebase', '第三方登入', '自主學習'],
    folder: 'SoulFeed',
    defaultLinks: {
      github: 'https://github.com/kenny324324/chat.git'
    }
  },
  'smart-kiosk': {
    slug: 'smart-kiosk',
    title: '跨場域智慧互動看板系統',
    subtitle: '場域子系統｜展示端互動體驗 × 視覺化排版後台 UI/UX',
    description: '因應公司多處實體場域需求打造的 43 吋直立互動看板與雲端後台。我花最多心力的核心在「展示機該給訪客看什麼、怎麼操作最直覺」以及「讓非技術現場人員拖拉就能完成排版、30 秒配對上線」；一套系統穩定服務兩座合作場域，並把公司既有的 AI 客服與園區測站服務轉譯成訪客一眼看懂的互動畫面。',
    categories: ['android', 'ai'],
    techStack: ['Kotlin / Compose', '後台 UI/UX 設計', '所見即所得排版', '6 碼配對 & OTA', '串接 AI / 測站 API', '11 支單元測試'],
    folder: 'SmartKiosk',
    metrics: [
      { value: '2 座', label: '實體合作場域' },
      { value: 'v1.63', label: '單一共用 App' },
      { value: '11 支', label: '核心邏輯測試' }
    ]
  },
  'kebbi-poc': {
    slug: 'kebbi-poc',
    title: '服務型機器人語音互動實機評估（POC）',
    subtitle: '硬體整合探索｜實機語音、表情與 AI 對話可行性驗證',
    description: '在團隊決定是否正式投入機器人專案前，我獨立完成實體服務型機器人串接 AI 語音回覆與動作表情的實機驗證，自製測試工具加快除錯速度，並完整列出 11 項原廠文件未記載的硬體與系統限制，讓團隊能精準評估導入風險。',
    categories: ['android', 'ai'],
    techStack: ['Android 15 / Java', 'NuwaSDK', 'AI 串流串接', 'ADB 測試工具'],
    folder: 'Kebbi3'
  },
  'ai-prototypes': {
    slug: 'ai-prototypes',
    title: 'AI 產品互動原型與展示介面群',
    subtitle: 'UI/UX 與互動原型｜企業 AI 客服前後台原型 ＆ 文化園區語音導覽',
    description: '為了讓客戶與團隊在開發前就能直接點開體驗、提早收斂需求，我獨立製作企業 AI 客服 16 頁操作台、14 頁營運儀表板原型與 4K 產品動效（正式版前端由同事負責），並設計以「單一麥克風取代打字框」為核心的文化園區雙語語音導覽原型。',
    categories: ['ui-design', 'ai'],
    techStack: ['HTML / CSS / JS', 'Chart.js', '語音導覽 PWA', 'Remotion 4K'],
    folder: 'AIPrototypes'
  }
};

const projectMetaTranslations: Record<string, Partial<Pick<ProjectMeta, 'title' | 'subtitle' | 'description' | 'techStack' | 'metrics'>>> = {
  bus: {
    title: 'WowBus 2.0',
    subtitle: 'Commercial Project | Clearer Commuter Ticketing & Map Route Discovery',
    description: 'Refreshed an aging transit app where commuters struggled to find tickets or pick stops for new routes. I led the app-side UI/UX redesign proposal and cross-platform implementation, aligning map stop selection, account login, and arrival notifications through App Store and Google Play launch.',
    techStack: ['.NET MAUI', 'Figma', 'Google Login', 'Maps', 'Firebase Push', 'UI Redesign']
  },
  tuan: {
    title: 'TUAN AI Assistant App',
    subtitle: 'Commercial Project | Voice-First Virtual Character Companion',
    description: 'Turned a text chatbot concept into a conversational companion featuring licensed artist personas so users can chat and schedule events naturally by voice. I built the mobile interaction flows, one-tap social sign-in, voice input, and Google Calendar integration connected to the team’s voice and portrait services.',
    techStack: ['.NET MAUI', 'AI Assistant', 'Voice Input', 'Third-party Login', 'Google Calendar']
  },
  pos: {
    title: 'Island Toast Handheld POS',
    subtitle: 'Commercial Project | Barcode-Driven Handheld Operations for Stores & Drivers',
    description: 'Replaced slow, error-prone paper stock sheets for bakery drivers, store clerks, and warehouse staff. I built the cross-platform mobile interface, one-handed barcode scanning flow, and structured receipt tracking, iterating weekly on real field feedback until full daily rollout.',
    techStack: ['.NET MAUI', 'API Integration', 'Hardware Integration', 'Barcode Scanning', 'Internal System']
  },
  mino: {
    title: 'Mino To-Do List',
    subtitle: 'Personal Practice Release | First End-to-End Published iOS App',
    description: 'My first iOS app taken independently from concept to App Store release. Paired a calm Morandi visual palette with seamless cross-device cloud sync and 10 flexible recurring reminder rules to master the full native iOS product cycle.',
    techStack: ['SwiftUI', 'iCloud', 'Local Notifications', 'App Store', 'Self-initiated']
  },
  mish: {
    title: 'Mish Reading Notes',
    subtitle: 'Personal Project | Calm 7-Language Reading Shelf App',
    description: 'Designed as a quiet, distraction-free bookshelf that lets readers start logging books and notes before creating an account, then merges everything smoothly to the cloud once signed in. Expanded in 2026 with Japanese book sources and faster bookshelf loading based on reader feedback.',
    techStack: ['Flutter', 'Firebase', 'Google Books API', 'JP Book Sources', 'RevenueCat', '7 Languages']
  },
  pickup: {
    title: 'Pickup',
    subtitle: 'Personal Project | One-Stop Package Tracker for Taiwan Shoppers',
    description: 'Built to eliminate jumping across carrier websites after online shopping. Designed, built, and iterated independently through v2.3.x—combining screenshot import, timely store-arrival alerts, and Dynamic Island pickup cards to serve 5,600+ users and 7,300+ tracked packages (metrics above synced live).',
    techStack: ['SwiftUI', 'Firebase Functions', 'SwiftData', 'Gemini AI', 'WidgetKit', 'Live Activity', 'StoreKit 2'],
    metrics: [
      { value: '5,600+', label: 'Users', liveKey: 'pickupUsers' },
      { value: '7,300+', label: 'Tracked Packages', liveKey: 'pickupPackages' }
    ]
  },
  findtoilets: {
    title: 'FindToilets',
    subtitle: 'Personal Project | Offline-Ready Taiwan Public Restroom Map',
    description: 'Created to relieve the stress of finding a clean, open restroom while out in Taiwan—putting 12,000+ public locations into a fast offline map. Migrated data sources in 2026 to add operating hours, accessible/family filters, and a no-install companion web map requested by users.',
    techStack: ['SwiftUI', 'MapKit', 'CloudKit', 'Offline Cache', '4 Languages', 'Data Migration']
  },
  spostats: {
    title: 'spo.stats for Spotify',
    subtitle: 'Personal Practice Release | Visual Listening-Trend Charts for Spotify',
    description: 'Built because dry ranking lists never showed how my music taste shifts over time—turning Spotify history into interactive custom charts synced across Apple devices. Approved and shipped on the App Store, currently kept as a personal-use tool due to Spotify API developer quota limits.',
    techStack: ['SwiftUI', 'Spotify API', 'OAuth 2.0 PKCE', 'CloudKit', 'Self-initiated']
  },
  soulfeed: {
    title: 'SoulFeed',
    subtitle: 'Experimental Prototype | Social-Style Feed Powered by 5 Distinct AI Personas',
    description: 'Reimagined AI chat as a playful inner social feed: post one moment from your day and get tailored scores, banter, and follow-up replies from five sharply different characters, with guest-first onboarding and optional cloud sync. Currently an unreleased prototype.',
    techStack: ['Flutter', 'Gemini AI', 'DeepSeek', 'Firebase', 'Third-party Login', 'Self-initiated']
  },
  'smart-kiosk': {
    title: 'Multi-Venue Smart Kiosk & Visual CMS',
    subtitle: 'Venue Subsystem | Standing Touch UX × Visual Layout Admin UI/UX',
    description: 'A 43-inch vertical interactive kiosk and drag-and-drop CMS built for multiple physical venues. My main effort centered on deciding what visitors need to see on a tall screen and crafting a foolproof visual editor so non-technical venue staff can update layouts and pair screens in 30 seconds across two live venues—turning existing company AI and sensor services into clear everyday interfaces.',
    techStack: ['Kotlin / Compose', 'Admin UI/UX', 'WYSIWYG Layout', '6-Digit Pairing & OTA', 'AI / Sensor API UI', '11 Unit Test Suites'],
    metrics: [
      { value: '2 Venues', label: 'Live Deployments' },
      { value: 'v1.63', label: 'Shared App' },
      { value: '11 Suites', label: 'Core Logic Tests' }
    ]
  },
  'kebbi-poc': {
    title: 'Service Robot Voice & AI Hardware POC',
    subtitle: 'Hardware Exploration | End-to-End Voice, Expression & AI Feasibility',
    description: 'Before committing full engineering resources, I validated live voice chat, facial expressions, and LED feedback on a physical service robot, built a diagnostic helper to speed up testing, and documented 11 undocumented vendor limitations so the team could assess real deployment risks.',
    techStack: ['Android 15 / Java', 'NuwaSDK', 'AI Streaming', 'ADB Probe Tool']
  },
  'ai-prototypes': {
    title: 'Interactive AI Product Prototypes',
    subtitle: 'UI/UX & Prototyping | Enterprise AI Consoles & Voice Guide PWA',
    description: 'Built clickable prototypes before production engineering so clients and teammates could experience flows early—covering a 16-page AI workbench, 14-page operations dashboard, 4K promo motion assets (production frontend led by teammate), and a bilingual voice-first cultural park guide.',
    techStack: ['HTML / CSS / JS', 'Chart.js', 'Voice Guide PWA', 'Remotion 4K']
  }
};

/**
 * 根據專案 slug 載入完整的專案詳情
 * 基本資訊從 projectMeta 取得，詳細內容從 txt 檔案動態載入
 */
function loadProjectDetail(slug: string, lang: Language = 'zh-TW'): ProjectDetail | undefined {
  const baseMeta = projectMeta[slug];
  if (!baseMeta) return undefined;

  const meta = lang === 'en'
    ? { ...baseMeta, ...projectMetaTranslations[slug] }
    : baseMeta;

  const folder = meta.folder;

  // 從 txt 檔案載入動態內容
  const background = parseBackground(folder, lang);
  const highlights = parseHighlights(folder, lang);
  const challenges = parseChallenges(folder, lang);
  const process = parseProcess(folder, lang);
  const reflection = parseReflection(folder, lang);
  const txtLinks = parseLinks(folder, lang);
  const customSections = parseCustomSections(folder, lang);

  // 合併連結（txt 檔案的連結優先）
  const links = {
    ...meta.defaultLinks,
    ...txtLinks
  };

  const resolvedCover = findProjectImage(folder, 'cover') ?? `${base}/documents/projects/${folder}/cover.png`;
  const resolvedDetail = findProjectImage(folder, 'detailcover') ?? `${base}/documents/projects/${folder}/detailcover.png`;

  return {
    slug: meta.slug,
    title: meta.title,
    subtitle: meta.subtitle,
    description: meta.description,
    categories: meta.categories,
    techStack: meta.techStack,
    coverImage: resolvedCover,
    detailImage: resolvedDetail,
    links,
    background,
    highlights,
    challenges,
    process,
    reflection,
    customSections,
    metrics: meta.metrics
  };
}

// 預先載入所有專案詳情（建置時執行）
export const projectDetails: Record<string, ProjectDetail> = {};
export const projectDetailsEn: Record<string, ProjectDetail> = {};

for (const slug of Object.keys(projectMeta)) {
  const detail = loadProjectDetail(slug, 'zh-TW');
  if (detail) {
    projectDetails[slug] = detail;
  }

  const enDetail = loadProjectDetail(slug, 'en');
  if (enDetail) {
    projectDetailsEn[slug] = enDetail;
  }
}

export function getProjectDetails(lang: Language = 'zh-TW'): Record<string, ProjectDetail> {
  return lang === 'en' ? projectDetailsEn : projectDetails;
}

export function getProjectDetail(slug: string, lang: Language = 'zh-TW'): ProjectDetail | undefined {
  return getProjectDetails(lang)[slug];
}

export function getAllProjectSlugs(): string[] {
  return Object.keys(projectDetails);
}
