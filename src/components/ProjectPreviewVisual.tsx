import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { t, type ProjectItem } from '../data/portfolio';

export function ProjectPreviewVisual({ project }: { project: ProjectItem }) {
  const { locale } = useLanguage();
  const src = project.screenshots?.[0]?.src ?? project.imageUrl;
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (src && !failed) return <div className="project-preview screenshot-preview">
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots">● ● ●</span><span>{project.liveUrl?.replace('https://', '') ?? project.name}</span></div>
    <img src={src} srcSet={project.screenshots?.[0]?.srcSet} sizes="(min-width: 768px) 640px, calc(100vw - 40px)" alt={project.screenshots?.[0] ? t(project.screenshots[0].alt, locale) : `${project.name} — ${t(project.category, locale)}`}
      width="1280" height="800" loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />
  </div>;
  const labels = project.previewLabels ?? ['UI', 'API', 'DATA'];
  return <div className="project-preview diagram-preview" role="img" aria-label={`${project.name}: ${locale === 'vi' ? 'sơ đồ minh họa' : 'illustrative diagram'} ${labels.join(' → ')}`}>
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots">● ● ●</span><span>{project.status === 'planned' ? (locale === 'vi' ? 'ĐỊNH HƯỚNG DỰ ÁN' : 'PROJECT OUTLINE') : (locale === 'vi' ? 'SƠ ĐỒ MINH HỌA' : 'ARCHITECTURE DIAGRAM')}</span></div>
    <div className="diagram-flow" aria-hidden="true">{labels.map((label, index) => <div key={label} className="diagram-node"><span className="mono">0{index + 1}</span><b>{label}</b>{index < 2 && <span className="diagram-connector">↓</span>}</div>)}</div>
    <span className="diagram-project mono" aria-hidden="true">{project.name} / {project.year}</span>
  </div>;
}
