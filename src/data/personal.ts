import type { PersonalInfo } from '../types';
import type { Language } from '../i18n';

export const personalInfo: PersonalInfo = {
  name: {
    zh: '余亮廷',
    en: 'Kenny Yu'
  },
  title: {
    zh: 'Mobile App 工程師｜iOS（SwiftUI）與跨平台開發',
    en: 'Mobile App Engineer | iOS (SwiftUI) & Cross-Platform'
  },
  email: 'kenny4work324@gmail.com',
  github: 'https://github.com/kenny324324',
  resumeUrl: '/kennyreseme/resume.pdf'
};

export const stats = {
  projects: 9,
  years: 3
};

export const aboutParagraphs = {
  zh: [
    '我的工作橫跨介面設計、行動端開發與產品交付。面對模糊或複雜的需求，我習慣先用可點擊的互動原型對齊畫面與操作動線，讓客戶與工程團隊在動工前就看得到成品，再一路銜接到 App 開發與上架，大幅減少來回溝通與返工。',
    '在公司裡，我參與過交通購票、門市手持 POS、多場域互動看板與多項政府／企業系統上線，也曾在同事離職後中途接手專案並穩定推進交付；工作之外，我從日常痛點出發獨立開發並長期維護多款 App Store 工具，透過真實用戶回饋持續打磨產品體驗。'
  ],
  en: [
    'My work sits at the intersection of interface design, mobile development, and product delivery. When requirements are ambiguous, I build clickable prototypes early so stakeholders and engineers align on flows before coding—cutting rework all the way through development and launch.',
    'At work, I have delivered transit ticketing, retail handheld POS, multi-venue interactive kiosks, and high-stakes public/enterprise systems—including smoothly inheriting ongoing projects mid-stream. Outside work, I build and iterate self-published App Store tools shaped by real user feedback.'
  ]
};

export function getAboutParagraphs(lang: Language): string[] {
  return aboutParagraphs[lang === 'en' ? 'en' : 'zh'];
}
