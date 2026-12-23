import type { ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function ProjectCoverVisual({ project }: { project: ProjectItem }) {
  const { locale } = useLanguage();
  const labels = {
    oruva: ['Build your rhythm', 'Duy trì nhịp sống'],
    solva: ['Focus with calm speed', 'Tập trung, gọn và nhanh'],
    grada: ['Editorial exam workspace', 'Không gian thi học thuật'],
    tideway: ['Find your balance', 'Làm chủ dòng tiền'],
    daybreak: ['Make room for today', 'Dành thời gian cho hôm nay'],
  };
  const icons: Partial<Record<ProjectItem['id'], string>> = {
    oruva: '/projects/oruva-icon.png',
    solva: '/projects/solva-icon.png',
    grada: '/projects/grada-icon.svg',
  };
  const footnotes: Record<ProjectItem['id'], string> = {
    oruva: 'Habit tracker / PWA',
    solva: 'Task & project workspace',
    grada: 'Online exam platform',
    tideway: 'Project concept',
    daybreak: 'Project concept',
  };
  return <div className={`project-preview project-cover cover-${project.id}`} role="img" aria-label={`${project.name} — ${locale === 'vi' ? 'bìa giới thiệu dự án' : 'project cover'}`}>
    <div className="cover-art" aria-hidden="true"><span /><span /><span />{icons[project.id] && <img src={icons[project.id]} width="60" height="60" alt="" draggable={false} />}</div>
    <div className="cover-wordmark" aria-hidden="true"><strong>{project.name}</strong><span>{labels[project.id][locale === 'vi' ? 1 : 0]}</span></div>
    <span className="cover-footnote mono" aria-hidden="true">{project.status === 'planned' ? (locale === 'vi' ? 'Ý tưởng dự án' : 'Project concept') : footnotes[project.id]}</span>
  </div>;
}
