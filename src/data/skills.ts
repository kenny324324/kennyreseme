import type { Skill, SkillPillar } from '../types';
import type { Language } from '../i18n';

/** Hero Bento 主要技術圖示 */
export const coreMobileStack: Skill[] = [
  { name: 'SwiftUI', sub: 'iOS', icon: 'fab fa-swift', iconColor: '#F05138' },
  { name: 'Flutter', sub: 'iOS · Android', icon: 'fas fa-layer-group', brand: 'flutter', iconColor: '#02569B' },
  { name: 'Kotlin', sub: 'Compose', icon: 'fas fa-android', brand: 'kotlin', iconColor: '#7F52FF' },
  { name: '.NET MAUI', sub: 'iOS · Android', icon: 'fab fa-microsoft', brand: 'dotnet', iconColor: '#512BD4' }
];

/** 精簡 4 條核心能力（依作品集實證篩選） */
export const skillPillars: SkillPillar[] = [
  {
    title: '行動應用開發與上架',
    summary: '能獨立完成 iOS 與跨平台 App 的介面實作、離線快取、推播通知與商店送審維護，兼顧商業改版與個人產品長期迭代。',
    tags: ['SwiftUI', 'Flutter', 'Kotlin / Compose', '.NET MAUI', 'App Store / Google Play 上架']
  },
  {
    title: '介面設計與可點擊原型',
    summary: '從使用者痛點梳理資訊架構，開發前以高擬真互動原型快速對齊動線；實戰涵蓋手機 App、43 吋直立看板與視覺化管理後台。',
    tags: ['Figma', 'HTML / CSS / JS 互動原型', '後台與大螢幕 UI/UX', '多語系介面（i18n）']
  },
  {
    title: '雲端同步與外部服務整合',
    summary: '串接公司既有與第三方 API、AI 語音／影像辨識、跨裝置雲端同步與訂閱機制，把零散資料整理成順手易懂的互動體驗。',
    tags: ['Firebase / CloudKit', 'REST / SSE API 串接', '既有 AI / 語音介面整合', 'StoreKit 2 / RevenueCat']
  },
  {
    title: '專案規格、測試與交付',
    summary: '在跨職能協作中補位撰寫規格、收斂複雜規則、主導上線驗收與資安改善追蹤，並善用腳本輔助大量歷史資料對帳清整。',
    tags: ['PRD 與流程規則', 'E2E 驗收 QA', '資安合規追蹤', 'Python / Node.js 資料對帳腳本']
  }
];

const skillPillarsEn: SkillPillar[] = [
  {
    title: 'Mobile App Engineering & Launch',
    summary: 'Build and maintain iOS and cross-platform apps end to end—covering UI, offline caching, push notifications, store reviews, and multi-year product iteration.',
    tags: ['SwiftUI', 'Flutter', 'Kotlin / Compose', '.NET MAUI', 'App Store & Google Play']
  },
  {
    title: 'UI/UX Design & Clickable Prototypes',
    summary: 'Clarify flows before coding using high-fidelity clickable prototypes—spanning mobile apps, 43-inch vertical kiosks, visual admin CMS tools, and multilingual UX.',
    tags: ['Figma', 'HTML / CSS / JS Prototypes', 'Admin & Kiosk UI/UX', 'Multilingual UX (i18n)']
  },
  {
    title: 'Cloud Sync & Service Integration',
    summary: 'Integrate REST/SSE APIs, existing AI voice and vision services, cross-device cloud sync, and subscriptions into calm, reliable user flows.',
    tags: ['Firebase / CloudKit', 'REST / SSE APIs', 'AI & Voice UI Integration', 'StoreKit 2 / RevenueCat']
  },
  {
    title: 'Product Specs, QA & Delivery',
    summary: 'Bridge design and engineering with clear specs, business-rule alignment, launch QA, security remediation tracking, and scripted data-cleansing audits.',
    tags: ['PRDs & Rule Tables', 'E2E Launch QA', 'Security Remediation', 'Python / Node.js Audit Scripts']
  }
];

export function getSkillPillars(lang: Language): SkillPillar[] {
  return lang === 'en' ? skillPillarsEn : skillPillars;
}
