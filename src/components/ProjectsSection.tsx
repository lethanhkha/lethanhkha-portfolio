import { ArrowUpRight, Github } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectCarousel } from './ProjectCarousel';

export function ProjectLinks({ project, onSelect, compact = false }: { project: ProjectItem; onSelect?: () => void; compact?: boolean }) {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  return <div className={`project-links${compact ? ' compact-links' : ''}`}>
    {onSelect && <button type="button" className="text-link" onClick={onSelect}>{project.caseStudy ? (vi ? 'Xem chi tiết' : 'Read case study') : (vi ? 'Xem sơ lược' : 'Project overview')}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> — {project.name}</span></button>}
    {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.status === 'finishing' ? (vi ? 'Xem bản thử' : 'Try preview') : (vi ? 'Bản chạy' : 'Live demo')}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> — {project.name}{vi ? ' (tab mới)' : ' (new tab)'}</span></a>}
    {project.githubUrl && <a className="text-link source-link" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" />{vi ? 'Mã nguồn' : 'Source'}<span className="sr-only"> — {project.name}{vi ? ' (tab mới)' : ' (new tab)'}</span></a>}
  </div>;
}

export function ProjectsSection({ onSelectProject }: { onSelectProject: (project: ProjectItem, preview?: HTMLElement | null) => void }) {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  return <section id="projects" className="projects section"><div className="wrap">
    <div className="section-heading" data-reveal><div><p className="eyebrow">01 / {vi ? 'DỰ ÁN' : 'SELECTED WORK'}</p><h2>{vi ? 'Dự án nổi bật.' : 'Selected projects.'}</h2></div>
      <p>{vi ? 'Năm dự án về thói quen, quản lý công việc, thi trực tuyến, tài chính và lập kế hoạch cá nhân. Oruva, Solva và Grada đang hoàn thiện; Tideway và Daybreak đang ở giai đoạn lên kế hoạch.' : 'Five projects around habits, task management, online exams, personal finance, and daily planning. Oruva, Solva, and Grada are nearing completion; Tideway and Daybreak are being planned.'}</p>
    </div>
    <ProjectCarousel onSelect={onSelectProject} />
    <p className="up-next" data-reveal><span className="mono">{vi ? 'TIẾN ĐỘ' : 'IN PROGRESS'}</span><span>{vi ? 'Hình ảnh, bản chạy và case study chi tiết sẽ tiếp tục cập nhật khi các dự án hoàn thiện.' : 'Product screenshots, demos, and detailed case studies will be added as the projects become ready.'}</span></p>
  </div></section>;
}
