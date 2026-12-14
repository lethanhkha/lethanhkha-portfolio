import type { ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function ProjectCoverVisual({ project }: { project: ProjectItem }) {
  const { locale } = useLanguage();
  const labels = { oruva: ['Build your rhythm', 'Duy trì nhịp sống'], tideway: ['Find your balance', 'Làm chủ dòng tiền'], daybreak: ['Make room for today', 'Dành thời gian cho hôm nay'] };
  return <div className={`project-preview project-cover cover-${project.id}`} role="img" aria-label={`${project.name} — ${locale === 'vi' ? 'bìa giới thiệu dự án' : 'project cover'}`}>
    <div className="cover-art" aria-hidden="true"><span /><span /><span />{project.id === 'oruva' && <img src="/projects/oruva-icon.png" width="60" height="60" alt="" draggable={false} />}</div>
    <div className="cover-wordmark" aria-hidden="true"><strong>{project.name}</strong><span>{labels[project.id][locale === 'vi' ? 1 : 0]}</span></div>
    <span className="cover-footnote mono" aria-hidden="true">{project.status === 'planned' ? (locale === 'vi' ? 'Ý tưởng dự án' : 'Project concept') : 'Habit tracker / PWA'}</span>
  </div>;
}
