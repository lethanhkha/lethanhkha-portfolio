import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ArchitectureVisual } from './ArchitectureVisual';

export function HeroSection() {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  return <section className="hero" id="hero"><div className="wrap hero-inner">
    <div className="hero-main"><div className="hero-text">
      <div className="eyebrow hero-enter"><span className="status-dot" />{vi ? 'SẴN SÀNG THỰC TẬP / FRESHER' : 'OPEN TO INTERN / FRESHER'}</div>
      <p className="hero-intro hero-enter" translate="no">Thanh Kha <span>/ Full-stack Developer</span></p>
      <h1 className="hero-enter">{vi ? <>Từ giao diện<br />đến <em>hệ thống.</em></> : <>From interface<br />to <em>infrastructure.</em></>}</h1>
      <p className="hero-description hero-enter">{vi
        ? 'Mình là sinh viên Kỹ thuật Phần mềm tại IUH. Mình xây dựng ứng dụng web từ giao diện React, API đến cơ sở dữ liệu và triển khai Docker.'
        : 'Software Engineering student at IUH. I build web applications end to end: React interfaces, APIs, databases, and Docker deployments.'}</p>
      <div className="actions hero-enter">
        <a className="button button-primary" href="#projects">{vi ? 'Khám phá dự án' : 'Explore projects'}<ArrowDownRight size={18} aria-hidden="true" /></a>
        <a className="button button-secondary" href="#contact"><Mail size={17} aria-hidden="true" />{vi ? 'Liên hệ mình' : 'Get in touch'}</a>
      </div>
    </div><ArchitectureVisual /></div>
    <div className="hero-bottom"><dl className="hero-facts">
      <div><dt>{String(PROJECTS.length).padStart(2, '0')}</dt><dd>{vi ? 'Dự án cá nhân' : 'Personal projects'}</dd></div>
      <div><dt>{String(PROJECTS.filter((project) => project.status === 'planned').length).padStart(2, '0')}</dt><dd>{vi ? 'Đang chuẩn bị' : 'In planning'}</dd></div>
      <div><dt>IUH</dt><dd>{vi ? 'Kỹ thuật Phần mềm' : 'Software Engineering'}</dd></div>
    </dl><a className="text-link" href={PROFILE.socials[0].href} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">{vi ? ' (tab mới)' : ' (new tab)'}</span></a></div>
  </div></section>;
}
