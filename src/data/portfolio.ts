import type { Locale } from '../i18n/LanguageContext';

export interface LocalizedText {
  en: string;
  vi: string;
}

export type ProjectId = 'oruva' | 'solva' | 'grada' | 'tideway' | 'daybreak';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  name: string;
  year: string;
  status: 'live' | 'finishing' | 'planned';
  statusLabel: LocalizedText;
  role: LocalizedText;
  category: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    vi: string[];
  };
  architectureNote: LocalizedText;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  previewLabels?: [string, string, string];
  screenshots?: { src: string; srcSet?: string; alt: LocalizedText }[];
  caseStudy?: { problem: LocalizedText; approach: LocalizedText; outcome: LocalizedText; evidenceUrl?: string };
  accentHex: string;
}

export interface TechGroup {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: 'Thanh Kha',
  fullName: 'Le Thanh Kha',
  monogram: 'TK',
  domain: 'lethanhkha.id.vn',
  email: 'thanhkhale911@gmail.com',
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  university: {
    en: 'Software Engineering · IUH',
    vi: 'Kỹ thuật Phần mềm · ĐH Công nghiệp TP.HCM (IUH)',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/lethanhkha', handle: '@lethanhkha' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/thanh-kha-68201830b/',
      handle: 'thanh-kha',
    },
    { label: 'Facebook', href: 'https://www.facebook.com/thanhhkhaaa/', handle: 'thanhhkhaaa' },
  ],
};

export { PROJECTS } from './projects';

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    code: '01',
    title: { en: 'Frontend & Motion', vi: 'Frontend & Chuyển động' },
    subtitle: {
      en: 'React components, server-state management, and responsive interfaces.',
      vi: 'Component React, quản lý server-state và giao diện responsive.',
    },
    items: [
      'TypeScript',
      'React 19',
      'Next.js 15',
      'Vite',
      'Tailwind CSS v4',
      'TanStack Query',
      'GSAP & Lenis',
      'Motion',
      'PWA / IndexedDB',
    ],
  },
  {
    id: 'backend',
    code: '02',
    title: { en: 'Backend & Architecture', vi: 'Backend & Kiến trúc' },
    subtitle: {
      en: 'Clean modular APIs, strict validation, and production-grade auth.',
      vi: 'API phân lớp mạch lạc, kiểm duyệt dữ liệu chặt và bảo mật chuẩn thực tế.',
    },
    items: [
      'Node.js',
      'Express.js',
      'Hono',
      'Java Spring Boot',
      'REST APIs',
      'Zod Validation',
      'Dual JWT & OAuth2',
      'Argon2id & 2FA TOTP',
      'Modular Monolith',
    ],
  },
  {
    id: 'data',
    code: '03',
    title: { en: 'Databases & Testing', vi: 'Cơ sở dữ liệu & Kiểm thử' },
    subtitle: {
      en: 'ACID integrity, full-text indexing, caching, and automated QA.',
      vi: 'Toàn vẹn ACID, đánh chỉ mục tìm kiếm, bộ nhớ đệm và kiểm thử tự động.',
    },
    items: [
      'PostgreSQL',
      'Redis',
      'MySQL',
      'MongoDB',
      'Drizzle ORM',
      'Prisma ORM',
      'Vitest',
      'Playwright E2E',
    ],
  },
  {
    id: 'devops',
    code: '04',
    title: { en: 'DevOps & Infrastructure', vi: 'DevOps & Hạ tầng' },
    subtitle: {
      en: 'Containerized deployments, reverse proxies, SSL, and automated backups.',
      vi: 'Đóng gói container, reverse proxy, tự động SSL và vận hành sao lưu.',
    },
    items: [
      'Docker & Compose',
      'Linux VPS (Ubuntu)',
      'Caddy Auto-SSL',
      'Cloudflare Pages',
      'Git & GitHub',
      'PowerShell / Bash',
      'PostgreSQL Backups',
      'UFW Hardening',
    ],
  },
];

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
