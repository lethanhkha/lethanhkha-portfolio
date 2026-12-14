import { Code2, Database, Server, Terminal, ArrowUpRight } from 'lucide-react';
import { TECH_GROUPS, PROFILE, t } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
const icons = [Code2, Server, Database, Terminal];

export function TechStackSection() {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  return <section id="stack" className="capabilities section"><div className="wrap">
    <div className="section-heading" data-reveal><div><p className="eyebrow">02 / {vi ? 'CON NGƯỜI & CÔNG NGHỆ' : 'ABOUT & CAPABILITIES'}</p><h2>{vi ? 'Mình làm gì, và làm thế nào.' : 'The person behind the projects.'}</h2></div></div>
    <div className="about-row" data-reveal><div className="about-identity"><img className="about-logo" src="/logo-tk.webp" width="76" height="76" alt="" loading="lazy" draggable={false} /><div><h3 translate="no">Thanh Kha</h3><p>{t(PROFILE.university, locale)}</p><p>{t(PROFILE.location, locale)}</p></div></div>
      <div className="about-copy"><p>{vi ? 'Mình thích làm chủ toàn bộ quá trình: từ mô hình dữ liệu, API đến những chi tiết nhỏ trên giao diện. Các dự án cá nhân là nơi mình luyện cách thiết kế, kiểm thử và đưa phần mềm lên môi trường thật.' : 'I like owning the whole process, from the data model and API to the details of an interface. Personal projects are where I practise designing, testing, and deploying software.'}</p><a className="text-link" href="#contact">{vi ? 'Tìm cơ hội Intern / Fresher Full-stack' : 'Looking for Full-stack Intern / Fresher opportunities'}<ArrowUpRight aria-hidden="true" size={16} /></a></div>
    </div>
    <div className="skill-grid">{TECH_GROUPS.map((group, i) => {
      const Icon = icons[i];
      return <article key={group.id} className="skill-group" data-reveal><div className="skill-heading"><Icon aria-hidden="true" size={21} /><h3>{t(group.title, locale)}</h3><span className="mono">0{i + 1}</span></div>
        <p>{t(group.subtitle, locale)}</p><ul className="tags">{group.items.slice(0, 4).map((item) => <li key={item} translate="no">{item}</li>)}</ul>
        <details><summary>{vi ? `Thêm ${group.items.length - 4} công nghệ` : `${group.items.length - 4} more tools`}</summary><ul className="tags secondary-tags">{group.items.slice(4).map((item) => <li key={item} translate="no">{item}</li>)}</ul></details>
      </article>;
    })}</div>
  </div></section>;
}
