import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
export type Locale = 'en' | 'vi';
interface LanguageContextValue { locale: Locale; setLocale: (next: Locale) => void; toggleLocale: () => void }
const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'tk-portfolio-locale';
const descriptions = {
  en: 'Thanh Kha, Software Engineering student at IUH and Full-stack Developer. Explore React, API, database, and Docker projects. Open to Intern / Fresher opportunities.',
  vi: 'Thanh Kha, sinh viên Kỹ thuật Phần mềm tại IUH, lập trình viên Full-stack. Khám phá dự án React, API, cơ sở dữ liệu và Docker. Tìm cơ hội Thực tập / Fresher.',
};
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); if (saved === 'vi' || saved === 'en') return saved; }
    catch { /* Storage may be unavailable in privacy mode. */ }
    return 'en';
  });
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, locale); } catch { /* Language still works in memory. */ }
    document.documentElement.lang = locale;
    const title = locale === 'vi' ? 'Thanh Kha — Lập trình viên Full-stack' : 'Thanh Kha — Full-stack Developer';
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) document.querySelector(selector)?.setAttribute('content', descriptions[locale]);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) document.querySelector(selector)?.setAttribute('content', title);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale === 'vi' ? 'vi_VN' : 'en_US');
  }, [locale]);
  return <LanguageContext.Provider value={{ locale, setLocale, toggleLocale: () => setLocale((current) => current === 'en' ? 'vi' : 'en') }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires LanguageProvider');
  return context;
}
