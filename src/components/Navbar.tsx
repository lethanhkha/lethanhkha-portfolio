import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/portfolio';
import { useDialog } from '../hooks/useDialog';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const dialogRef = useDialog(open, () => setOpen(false));
  const links = [
    { id: 'projects', label: locale === 'vi' ? 'Dự án' : 'Projects' },
    { id: 'stack', label: locale === 'vi' ? 'Về mình' : 'About & skills' },
    { id: 'contact', label: locale === 'vi' ? 'Liên hệ' : 'Contact' },
  ];
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    ['hero', 'projects', 'stack', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const query = matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => { if (query.matches) setOpen(false); };
    query.addEventListener('change', closeOnDesktop);
    return () => query.removeEventListener('change', closeOnDesktop);
  }, []);
  const languageControls = <div className="language-switch" role="group" aria-label={locale === 'vi' ? 'Ngôn ngữ' : 'Language'}>
    {(['en', 'vi'] as const).map((lang) => <button type="button" key={lang} aria-pressed={locale === lang}
      onClick={() => setLocale(lang)} aria-label={lang === 'en' ? 'EN — English' : 'VI — Tiếng Việt'} translate="no">{lang.toUpperCase()}</button>)}
  </div>;
  return <>
    <header className="site-header"><div className="wrap header-inner">
      <a className="brand" href="#hero" aria-label={`TK. ${PROFILE.name} — ${locale === 'vi' ? 'Về đầu trang' : 'Back to top'}`}>
        <img className="brand-mark brand-image" src="/logo-tk.webp" width="44" height="44" alt="" draggable={false} /><span className="brand-name" translate="no">Thanh Kha</span>
      </a>
      <nav className="desktop-nav" aria-label={locale === 'vi' ? 'Điều hướng chính' : 'Main navigation'}>
        {links.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
      </nav>
      <div className="header-controls">{languageControls}
        <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label={locale === 'vi' ? `Chuyển sang giao diện ${theme === 'dark' ? 'sáng' : 'tối'}` : `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
        </button>
        <button className="icon-button menu-toggle" type="button" onClick={() => setOpen(true)} aria-expanded={open}
          aria-controls="mobile-navigation" aria-label={locale === 'vi' ? 'Mở menu' : 'Open menu'}><Menu aria-hidden="true" size={20} /></button>
      </div>
    </div></header>
    <dialog id="mobile-navigation" className="mobile-menu" ref={dialogRef} aria-labelledby="menu-title">
      <div className="menu-top"><h2 id="menu-title">{locale === 'vi' ? 'Điều hướng' : 'Navigation'}</h2>
        <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label={locale === 'vi' ? 'Đóng menu' : 'Close menu'}><X aria-hidden="true" /></button>
      </div>
      <nav aria-label={locale === 'vi' ? 'Điều hướng di động' : 'Mobile navigation'}>
        {links.map(({ id, label }, index) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span className="mono">0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" /></a>)}
      </nav>
      <div className="menu-bottom">{languageControls}<a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></div>
    </dialog>
  </>;
}
