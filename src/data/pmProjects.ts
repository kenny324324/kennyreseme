import type { Language } from '../i18n';

export interface PMProject {
  title: string;
  role: string;
  type: string;
  description: string;
  responsibilities: string[];
  outputs: string[];
  icon: string;
}

export const pmProjects: PMProject[] = [
  {
    title: '國家級大型 AI 競賽報名與評審平台',
    role: '主力 PM / 前台原型與資安驗收',
    type: '主力 PM',
    description: '統籌 4 大組別、三套獨立角色權限的線上競賽平台，在專案中期臨機調整繳件流程，仍守住高規格資安門檻如期上線。',
    responsibilities: [
      '原型對齊：先做 **10 頁**可點擊前台原型確認動線，中期轉自建大檔繳件後迅速重整權限與解鎖流程',
      '規則收斂：交叉比對多方會議紀錄收斂出 **6 項**書面決議並排定順序，兩輪驗收關閉前後台同步問題',
      '資安清零：統籌資安合規文件與弱點追蹤，將中風險從 **5 項清零**後順利通過上線驗收'
    ],
    outputs: ['10 頁互動原型', '書面規則決議', '弱掃中風險 5 → 0', '如期驗收上線'],
    icon: 'fas fa-shield-halved'
  },
  {
    title: '全國性專業公協會官網 2.0 改版',
    role: '主力 PM / 雙語架構與切換上線',
    type: '主力 PM',
    description: '主導 126+ 頁舊版雙語官網全面改版與內容管理導入，從國際同業研究、互動原型到高壓切換上線與人員訓練全程推進。',
    responsibilities: [
      '研究原型：研究 **15 國**同業網站重整導覽，獨立建置 **134 頁**雙語互動原型讓客戶動工前就確認體驗',
      '欄位防呆：開發前主動盤點 **1,700+ 個**雙語欄位，提前防範改版後既有表單與資料遺失風險',
      '平滑切換：自建互動式驗收檢核頁追蹤 **46 項**修正，順利完成新舊站轉址切換並辦理分場操作訓練'
    ],
    outputs: ['15 國競品研究', '134 頁雙語原型', '46 項驗收閉環', '順利切換交接'],
    icon: 'fas fa-globe'
  },
  {
    title: '政府新創採購場域實證媒合平台',
    role: '主力 PM / 多階段流程數位化',
    type: '主力 PM',
    description: '將原本全靠人工信件與試算表往返的出題、媒合、審查與 7 階段管考數位化，大幅降低承辦單位人工核對與錯漏風險。',
    responsibilities: [
      '模組收斂：製作 **12 頁**前後台互動原型對齊 13 大功能模組，系統化追蹤**百餘項**驗收測試條目',
      '流程防覆蓋：解決無帳號登入下反覆補件互相覆蓋的難題，設計雙版本安全更新讓審查不中斷',
      '分期交付：規劃支援現場投影的即時評審計分總表，分**兩期準時上線**並交付完整操作手冊'
    ],
    outputs: ['12 頁前後台原型', '百項驗收追蹤', '即時評審計分表', '兩期準時交付'],
    icon: 'fas fa-diagram-project'
  },
  {
    title: '既有客戶系統中途接棒維運（文化金融法人 ＆ 連鎖烘焙）',
    role: '接棒 PM / 維運治理與新需求規劃',
    type: '離職交接接棒',
    description: '於前同事離職後中途承接兩個既有客戶專案，迅速穩住客戶信任、整理積壓問題並順利推進資安合規與新門市規劃。',
    responsibilities: [
      '文化金融法人：接手 **70 人天**額度與 73+ 筆需求並明訂規格邊界，完成 **5 份**資安改善包（44 項全數過關）',
      '務實替代方案：面對外部資料源受阻時提出低工時 AI 搜尋替代方案，兼顧預算並保護既有人工作業資料',
      '連鎖烘焙品牌：從手持 POS 開發延伸承接客戶窗口，協助分流現場缺陷並主導快閃店 **6 大模組**首期規劃'
    ],
    outputs: ['70 人天額度治理', '5 份資安改善過關', '快閃店 6 模組規劃', '穩定承接客戶信任'],
    icon: 'fas fa-building-columns'
  }
];

export const pmSupportProjects = [
  '商業服務業數位應用資料庫：首期 **4 週**如期交付並取得兩項續約；主導歷史資料清理對帳，匯入前攔截 **13 類異常**（核對 399 家企業與 1,374 筆紀錄）。',
  '傳統食品批發業訂單與盤價系統（0→1 進行中）：切分首期核心範圍並解析 **6 份**歷史試算表，提前揪出三大計價邏輯落差，協助現場會議拍板取價規則。',
  '大型協會即時電子投票 ＆ 採集工具：統籌 **4 輪**即時電子投票測試與現場開票零失誤交付，另起頭建置行動端自動化資料採集工具以減少人工抄錄錯誤。'
];

const pmProjectsEn: PMProject[] = [
  {
    title: 'National AI Competition & Judging Platform',
    role: 'Lead PM / Frontend Prototype & Security Sign-Off',
    type: 'Lead PM',
    description: 'Led delivery of a multi-track competition portal across 3 user roles, navigating a mid-project submission pivot while meeting strict security sign-off on schedule.',
    responsibilities: [
      'Early Prototype: built a **10-page** clickable prototype to align flows early, then swiftly restructured permissions and large-file uploads after pivoting off an external host',
      'Rule Alignment: reconciled multi-party notes into **6 written decisions** and clear priorities, closing front/back sync defects across two full QA rounds',
      'Security Sign-Off: coordinated compliance docs and vulnerability tracking, driving medium findings from **5 down to 0** before launch'
    ],
    outputs: ['10-Page Prototype', 'Written Rule Decisions', 'Security Issues 5 → 0', 'On-Time Launch'],
    icon: 'fas fa-shield-halved'
  },
  {
    title: 'National Professional Association Website 2.0',
    role: 'Lead PM / Bilingual IA & Launch Cutover',
    type: 'Lead PM',
    description: 'Led a full 126+ page bilingual website overhaul and CMS rollout from international research through launch cutover and staff training.',
    responsibilities: [
      'Research & Prototype: benchmarked **15 international peers** to streamline navigation and built a **134-page** bilingual clickable prototype before coding',
      'Migration Audit: inventoried **1,700+ bilingual fields** upfront to prevent form breakages and data loss during CMS migration',
      'Smooth Cutover: built a lightweight QA checklist app to close **46 revisions**, leading redirect cutover and operator training'
    ],
    outputs: ['15-Country Research', '134-Page Prototype', '46 QA Revisions Closed', 'Smooth Cutover'],
    icon: 'fas fa-globe'
  },
  {
    title: 'Gov Startup Procurement Field-Proof Platform',
    role: 'Lead PM / Multi-Stage Workflow Digitization',
    type: 'Lead PM',
    description: 'Replaced manual email and spreadsheet workflows across challenge matching, review, and 7-stage milestone tracking with a structured web platform.',
    responsibilities: [
      'Scope Alignment: prototyped **12 key screens** across 13 front/back modules and tracked **100+ QA checks** to keep stakeholders aligned',
      'Safe Resubmission: solved conflicting edits in an account-free review flow so updates never overwrote approved records',
      'Phased Delivery: designed live-projected judging scoreboards and shipped **on schedule across two phases** with operator manuals'
    ],
    outputs: ['12-Screen Prototype', '100+ QA Checks', 'Live Judging Board', '2-Phase On-Time Delivery'],
    icon: 'fas fa-diagram-project'
  },
  {
    title: 'Mid-Stream Client Handovers (Cultural Institution & Bakery Brand)',
    role: 'Handover PM / Operations & New Scoping',
    type: 'Mid-Stream Handover',
    description: 'Stepped into two ongoing client accounts after teammate departures—stabilizing communication, closing audit requirements, and scoping new retail initiatives.',
    responsibilities: [
      'Cultural Institution: governed a **70-man-day** pool across 73+ items with explicit scope boundaries and delivered **5 security fix packs** (44 checks passed)',
      'Pragmatic Fallback: proposed a low-effort AI search workaround when external sites blocked automated lookups, saving effort while protecting curated data',
      'Bakery Chain: expanded from mobile POS engineering into client PM to triage store defects and scope a **6-module** offline-capable pop-up POS'
    ],
    outputs: ['70-Day Pool Governance', '5 Security Audits Passed', '6-Module Pop-Up POS', 'Retained Client Trust'],
    icon: 'fas fa-building-columns'
  }
];

const pmSupportProjectsEn = [
  'Business-Service Digital Database: shipped Phase 1 in **4 weeks** and earned two follow-on renewals; audited legacy records to catch **13 anomaly categories** across 399 companies and 1,374 records.',
  'Wholesale Food Ordering & Pricing System (0→1, ongoing): defined MVP modules and analyzed **6 legacy spreadsheets** to surface 3 hidden pricing rule conflicts for stakeholder sign-off.',
  'Live Association E-Voting & Automation Tooling: ran testing and zero-error live **4-round electronic voting** operations for a national assembly, and initiated mobile data-capture tooling to reduce manual entry errors.'
];

export function getPMProjects(lang: Language): PMProject[] {
  return lang === 'en' ? pmProjectsEn : pmProjects;
}

export function getPMSupportProjects(lang: Language): string[] {
  return lang === 'en' ? pmSupportProjectsEn : pmSupportProjects;
}
