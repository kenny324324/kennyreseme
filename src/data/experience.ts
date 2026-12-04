import type { Language } from '../i18n';

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export const experiences: Experience[] = [
  {
    title: 'UI/UX 工程師（負責 Mobile App 開發）',
    company: '喬思齊科技',
    duration: '2023.07 – 至今（2023.07–2024.06 大四實習，2024.07 轉正職）',
    description: '在公司專案中銜接介面規劃與行動端開發，把客戶流程與設計稿確實落地成可上線使用的 App 與現場互動介面。',
    achievements: [
      '跨場域智慧互動看板系統：規劃 43 吋直立展示資訊與視覺化排版後台 UI/UX，讓非技術現場人員能自行切版發布並用 6 碼配對快速上線；將雙場域整併為單一共用 App，並串接公司既有 AI 客服與測站服務落地為好用的互動畫面',
      '跳蛙公車 2.0（負責 App 端）：提出 App 端介面改版並完成購票、路線募集地圖、登入與到站推播實作，與後端對齊狀態後順利於 iOS／Android 雙平台上架',
      '島嶼生吐司手持 POS（負責 App 端）：開發內部營運行動端 App，整合條碼掃描、進銷貨盤點與客戶簽收，讓司機與門市人員直接用掃描完成日常核銷',
      '今皓 TUAN AI 助理（負責 App 端）＆ 服務機器人實機評估：完成語音互動、登入與行事曆串接；另獨立驗證機器人語音串流可行性並整理 11 項實機限制供團隊決策'
    ],
    techStack: ['Kotlin / Compose', '.NET MAUI', 'Figma', 'HTML 互動原型', 'REST / SSE API', 'Firebase 推播', '條碼掃描']
  },
  {
    title: '專案管理與跨職能系統交付（兼任）',
    company: '政府／法人大型系統與企業數位轉型專案',
    duration: '2025 – 2026（含離職交接接棒專案）',
    description: '協助多個高合規要求的政府與企業專案收斂需求、製作互動原型並把關上線驗收，也具備中途接手他人專案、穩定維持客戶信任的即戰力。',
    achievements: [
      '國家級大型 AI 競賽平台：製作 10 頁前台原型並在中期調整繳件架構，以書面決議化解多方規則衝突，最終讓資安中風險由 5 項全數清零並如期上線',
      '全國性公協會官網 2.0 改版：研究 15 國同業並建置 134 頁雙語互動原型，上線前主動盤點千餘欄位避免資料遺失，透過自建檢核頁收斂 46 項修改順利切換與交接',
      '政府場域實證媒合與資料治理：將人工郵件與試算表流程數位化為分期系統準時上線；另主導歷史資料對帳，在匯入前攔截 13 類異常（核對 399 家企業與 1,374 筆紀錄）',
      '中途接棒穩定維運（文化金融法人 ＆ 連鎖烘焙品牌）：接手前同事專案後穩定管理年度開發額度、完成 5 份資安改善佐證包，並主導百貨快閃店離線 POS 首期規劃'
    ],
    techStack: ['需求規格與原型', '上線驗收 QA', '資安合規交付', '歷史資料清理', '中途接棒維運', '操作訓練交接']
  },
  {
    title: '獨立 App 產品開發與長期維護',
    company: '個人上架產品（Kenny Studio）',
    duration: '2024 – 持續維護中',
    description: '從自己生活裡的不便出發，獨立包辦設計、開發、上架與跨年度更新，根據真實用戶回饋持續改善產品體驗。',
    achievements: [
      '取貨吧 Pickup：解決台灣網購族要在多個物流網站來回查詢的麻煩，提供截圖自動建單、到店推播與動態島取件卡片，上架後累積 5,600+ 位用戶與 7,300+ 件追蹤包裹',
      'Mish 閱讀筆記：打造輕量不打擾的 7 語系閱讀書櫃與雲端同步體驗，並在 2026 年因應使用者需求擴充日本書目與加速書櫃載入',
      '找廁所 FindToilets：整合全臺 12,000+ 筆公廁資料與離線地圖查詢，2026 年主動完成資料源遷移、補上營業時間與無障礙／親子篩選，並加做網頁版回應使用者建議',
      '個人作品實驗與累積：持續透過 Mino、spo.stats、SoulFeed 等作品實驗新互動與上架流程，累積完整的個人產品從 0 到 1 實戰經驗'
    ],
    techStack: ['SwiftUI', 'Flutter', 'Firebase', 'CloudKit', 'WidgetKit / Live Activity', 'StoreKit 2', 'RevenueCat']
  }
];

const experiencesEn: Experience[] = [
  {
    title: 'UI/UX Engineer (Mobile App Development)',
    company: 'Josic Technology',
    duration: 'Jul 2023 – Present (Intern Jul 2023 – Jun 2024, Full-Time from Jul 2024)',
    description: 'Bridge interface planning and mobile engineering across client projects, turning business flows and designs into reliable shipped apps and on-site touch interfaces.',
    achievements: [
      'Multi-Venue Smart Kiosk & Visual CMS: led 43-inch vertical display UX and a visual layout editor so non-technical venue staff can publish layouts and pair screens in 30 seconds; unified two venues into one shared app and integrated existing company AI/sensor services into clear visitor screens',
      'WowBus 2.0 (App-Side): proposed the mobile redesign and built ticketing, route maps, login, and arrival notifications, aligning API states for dual-store launch',
      'Island Toast Handheld POS (App-Side): built the internal mobile app with barcode scanning, stocktaking, and delivery sign-off so drivers and store teams complete daily workflows by scanning',
      'TUAN AI Assistant (App-Side) & Service Robot POC: shipped voice chat, login, and calendar flows; independently evaluated a service robot SDK on hardware and documented 11 vendor constraints for team decisions'
    ],
    techStack: ['Kotlin / Compose', '.NET MAUI', 'Figma', 'Interactive Prototypes', 'REST / SSE API', 'Firebase Push', 'Barcode Scanning']
  },
  {
    title: 'Product Delivery & Cross-Functional PM (Dual Role)',
    company: 'Government, Institutional & Enterprise System Projects',
    duration: '2025 – 2026 (Including Mid-Stream Handovers)',
    description: 'Help high-compliance public and enterprise projects align ambiguous requirements through clickable prototypes, structured QA, and calm mid-stream handovers.',
    achievements: [
      'National AI Competition Platform: built a 10-page interactive prototype, pivoted submission workflows mid-project, resolved rule conflicts with written decisions, and drove security medium findings from 5 down to 0 before launch',
      'National Association Website 2.0: benchmarked 15 international peers, built a 134-page bilingual prototype, audited 1,700+ CMS fields before coding to prevent data loss, and closed 46 QA fixes for a smooth cutover',
      'Public Matching & Data Cleansing: digitized manual email/spreadsheet review workflows into a phased on-time launch; audited legacy datasets to catch 13 anomaly types across 399 companies and 1,374 records prior to import',
      'Mid-Stream Handovers (Cultural Institution & Bakery Brand): stepped in for departing teammates to govern annual dev capacity, deliver 5 audit-ready security fix packs, and scope an offline-capable pop-up store POS'
    ],
    techStack: ['Specs & Prototypes', 'Launch QA', 'Security Compliance', 'Data Cleansing', 'Mid-Stream Handovers', 'Training & Handover']
  },
  {
    title: 'Independent Mobile Product Development & Maintenance',
    company: 'Self-Published Apps (Kenny Studio)',
    duration: '2024 – Ongoing',
    description: 'Turn everyday friction into independently designed, shipped, and long-term maintained App Store tools refined continuously through user feedback.',
    achievements: [
      'Pickup: eliminates hopping across carrier websites for Taiwan online shoppers with screenshot import, arrival push alerts, and Dynamic Island pickup cards—growing to 5,600+ users and 7,300+ tracked packages',
      'Mish Reading Notes: shipped a calm 7-language reading tracker with cloud sync and subscriptions, expanded in 2026 with Japanese book sources and faster bookshelf loading',
      'FindToilets: brings 12,000+ Taiwan public restrooms offline onto one map, migrated in 2026 with operating hours, accessible/family filters, and a companion web map requested by users',
      'Ongoing Product Experiments: continuously explore new interactions and store workflows through Mino, spo.stats, and SoulFeed'
    ],
    techStack: ['SwiftUI', 'Flutter', 'Firebase', 'CloudKit', 'WidgetKit / Live Activity', 'StoreKit 2', 'RevenueCat']
  }
];

export function getExperiences(lang: Language): Experience[] {
  return lang === 'en' ? experiencesEn : experiences;
}
