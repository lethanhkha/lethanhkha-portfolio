import { X } from 'lucide-react';
import { useRef } from 'react';
import { useDialog } from '../hooks/useDialog';
import { useLanguage } from '../i18n/LanguageContext';
import { t, type ProjectItem } from '../data/portfolio';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { ProjectCoverVisual } from './ProjectCoverVisual';
import { ProjectLinks } from './ProjectsSection';
import { ProjectFlow } from './ProjectFlow';
import { useSharedPreview, type PreviewOrigin } from '../hooks/useSharedPreview';

export function ProjectDrawer({ project, onClose, previewOrigin }: { project: ProjectItem | null; onClose: () => void; previewOrigin: PreviewOrigin | null }) {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  const requestCloseRef = useRef(onClose);
  const ref = useDialog(Boolean(project), () => requestCloseRef.current());
  const previewRef = useRef<HTMLDivElement>(null);
  const requestClose = useSharedPreview(Boolean(project), previewOrigin, ref, previewRef, onClose);
  requestCloseRef.current = requestClose;
  return <dialog ref={ref} className="project-dialog" aria-labelledby="project-title" onClick={(event) => { if (event.target === event.currentTarget) requestClose(); }}>
    {project && <div className={`drawer-panel${previewOrigin ? ' has-shared-preview' : ''}`}>
      <div className="drawer-header"><div><p className="eyebrow">{project.caseStudy ? (vi ? 'CHI TIẾT DỰ ÁN' : 'PROJECT CASE STUDY') : (vi ? 'GIỚI THIỆU DỰ ÁN' : 'PROJECT OVERVIEW')} / {project.year}</p><h2 id="project-title" translate="no">{project.name}</h2></div>
        <button className="icon-button" type="button" onClick={requestClose} aria-label={vi ? 'Đóng giới thiệu dự án' : 'Close project'}><X aria-hidden="true" /></button>
      </div>
      <div className="drawer-body"><p className="project-category">{t(project.category, locale)}</p>
        <div className="drawer-meta"><span>{t(project.role, locale)}</span><span>{t(project.statusLabel, locale)}</span></div>
        <ProjectLinks project={project} />
        <div className="drawer-preview" ref={previewRef}><ProjectCoverVisual project={project} /></div>
        {project.screenshots && <section className="drawer-section"><h3>{vi ? 'Trang đăng nhập công khai' : 'Public sign-in page'}</h3><ProjectPreviewVisual project={project} /></section>}
        {project.caseStudy && <ProjectFlow key={project.id} project={project} />}
        {project.caseStudy ? <div className="case-sections">
          <section><h3>{vi ? '01 / Bài toán' : '01 / The problem'}</h3><p>{t(project.caseStudy.problem, locale)}</p></section>
          <section><h3>{vi ? '02 / Quyết định kỹ thuật' : '02 / The approach'}</h3><p>{t(project.caseStudy.approach, locale)}</p></section>
          <section><h3>{vi ? '03 / Kết quả & hiện trạng' : '03 / Outcome & current state'}</h3><p>{t(project.caseStudy.outcome, locale)}</p></section>
        </div> : <p className="drawer-summary">{t(project.summary, locale)}</p>}
        <section className="drawer-section"><h3>{project.status === 'planned' ? (vi ? 'Phạm vi dự kiến' : 'Planned scope') : (vi ? 'Tính năng chính' : 'Core features')}</h3><ul className="engineering-list">{project.highlights[locale].map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section className="drawer-section"><h3>{project.status === 'planned' ? (vi ? 'Định hướng kỹ thuật' : 'Technical direction') : (vi ? 'Kiến trúc tổng quan' : 'Architecture overview')}</h3><p>{t(project.architectureNote, locale)}</p></section>
        <section className="drawer-section"><h3>{project.status === 'planned' ? (vi ? 'Công nghệ dự kiến' : 'Planned technologies') : (vi ? 'Công nghệ sử dụng' : 'Technologies used')}</h3><ul className="tags">{project.stack.map((tech) => <li key={tech} translate="no">{tech}</li>)}</ul></section>
        {project.caseStudy?.evidenceUrl && <a className="text-link" href={project.caseStudy.evidenceUrl} target="_blank" rel="noreferrer">{vi ? 'Xem nguồn dự án (tab mới)' : 'Inspect project source (new tab)'}</a>}
      </div>
    </div>}
  </dialog>;
}
