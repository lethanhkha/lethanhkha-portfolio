import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, t, type ProjectItem } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectCoverVisual } from './ProjectCoverVisual';
import { ProjectLinks } from './ProjectsSection';

const wrap = (n: number, count: number) => ((n % count) + count) % count;

export function ProjectCarousel({ onSelect }: { onSelect: (project: ProjectItem, preview?: HTMLElement | null) => void }) {
  const { locale } = useLanguage();
  const vi = locale === 'vi';
  const host = useRef<HTMLDivElement>(null);
  const motion = useRef({ current: 0, target: 0, frame: 0, time: 0, width: 900, reduced: false });
  const drag = useRef<{ pointerId: number; x: number; start: number; lastX: number; lastTime: number; velocity: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [selected, setSelected] = useState(0);
  const project = PROJECTS[wrap(selected, PROJECTS.length)];
  const count = PROJECTS.length * 3;

  function paint() {
    const state = motion.current;
    const cardWidth = Math.min(460, Math.max(220, state.width * .48));
    const radius = cardWidth * 1.72;
    host.current?.querySelectorAll<HTMLElement>('.arc-card').forEach((card, index) => {
      const distance = wrap(index - state.current + count / 2, count) - count / 2;
      const angle = distance * .7;
      const opacity = Math.max(0, Math.min(1, (1.8 - Math.abs(distance)) / .8));
      card.style.transform = `translate3d(${Math.sin(angle) * radius}px,0,${(Math.cos(angle) - 1) * radius}px) rotateY(${-Math.sign(distance) * Math.min(30, Math.abs(distance) * 30)}deg)`;
      card.style.opacity = String(opacity);
      card.style.visibility = opacity > 0 ? 'visible' : 'hidden';
      card.style.filter = `brightness(${1 - Math.min(.38, Math.abs(distance) * .22)})`;
      card.style.zIndex = String(100 - Math.round(Math.abs(distance) * 10));
    });
  }
  function tick(now: number) {
    const state = motion.current;
    state.frame = 0;
    const elapsed = state.time ? Math.min(50, now - state.time) : 1000 / 60;
    state.time = now;
    // Follow the hand directly; ease only after release, at the same speed on
    // 60/120/144 Hz displays. Pointer events are batched into one paint per frame.
    state.current += (state.target - state.current) * (drag.current?.moved ? 1 : 1 - Math.exp(-elapsed / 95));
    if (Math.abs(state.current - state.target) < .001) state.current = state.target;
    paint();
    if (state.current !== state.target) state.frame = requestAnimationFrame(tick);
    else state.time = 0;
  }
  function move(value: number, snap = true) {
    const state = motion.current;
    state.target = value;
    if (snap) setSelected(Math.round(value));
    if (state.reduced) { state.current = value; paint(); }
    else if (!state.frame) { state.time = 0; state.frame = requestAnimationFrame(tick); }
  }
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      motion.current.reduced = preference.matches;
      if (preference.matches) { motion.current.current = motion.current.target; paint(); }
    };
    sync();
    preference.addEventListener('change', sync);
    const observer = new ResizeObserver(([entry]) => { motion.current.width = entry.contentRect.width; paint(); });
    observer.observe(element);
    return () => { observer.disconnect(); preference.removeEventListener('change', sync); cancelAnimationFrame(motion.current.frame); };
  }, []);
  const open = () => {
    cancelAnimationFrame(motion.current.frame);
    motion.current.frame = 0;
    motion.current.current = selected;
    motion.current.target = selected;
    paint();
    const index = wrap(selected, count);
    const preview = host.current?.querySelector<HTMLElement>(`[data-slot="${index}"] .project-preview`);
    onSelect(project, preview);
  };
  const release = (cancelled = false) => {
    const gesture = drag.current;
    if (!gesture) return;
    drag.current = null;
    suppressClick.current = gesture.moved;
    if (!gesture.moved) return;
    const fresh = performance.now() - gesture.lastTime < 90;
    const momentum = !cancelled && fresh ? Math.max(-.65, Math.min(.65, -gesture.velocity * .15)) : 0;
    move(Math.round(motion.current.target + momentum));
  };
  return <div className="project-arc" data-reveal data-project={project.id}>
    <div className="arc-topline mono"><span>{vi ? 'Kéo để khám phá' : 'Drag to explore'}</span><span>Oruva / Tideway / Daybreak</span></div>
    <div className="arc-stage" ref={host} role="group" aria-label={vi ? 'Dự án xoay vòng' : 'Project carousel'}
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={(event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(Math.round(motion.current.target) + (event.key === 'ArrowRight' ? 1 : -1)); } }}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary) return;
        const state = motion.current;
        cancelAnimationFrame(state.frame); state.frame = 0; state.time = 0;
        state.target = state.current;
        suppressClick.current = false;
        drag.current = { pointerId: event.pointerId, x: event.clientX, start: state.current, lastX: event.clientX, lastTime: event.timeStamp, velocity: 0, moved: false };
      }}
      onPointerMove={(event) => {
        const gesture = drag.current;
        if (!gesture || event.pointerId !== gesture.pointerId) return;
        const delta = gesture.x - event.clientX;
        if (Math.abs(delta) > 8) { gesture.moved = true; event.currentTarget.setPointerCapture(event.pointerId); }
        if (gesture.moved) {
          const sample = (event.clientX - gesture.lastX) / Math.max(1, event.timeStamp - gesture.lastTime);
          gesture.velocity = gesture.velocity * .35 + sample * .65;
          gesture.lastX = event.clientX; gesture.lastTime = event.timeStamp;
          move(gesture.start + delta / Math.min(320, motion.current.width * .65), false);
        }
      }} onPointerUp={(event) => { if (event.pointerId === drag.current?.pointerId) release(); }} onPointerCancel={() => release(true)} onLostPointerCapture={() => release(true)} onPointerLeave={() => { if (drag.current && !drag.current.moved) drag.current = null; }}>
      <div className="arc-light arc-light-oruva" aria-hidden="true" />
      <div className="arc-light arc-light-tideway" aria-hidden="true" />
      <div className="arc-light arc-light-daybreak" aria-hidden="true" />
      {Array.from({ length: count }, (_, index) => {
        const item = PROJECTS[index % PROJECTS.length];
        const distance = wrap(index - selected + count / 2, count) - count / 2;
        return <button type="button" className="arc-card" data-slot={index} key={index} tabIndex={Math.abs(distance) <= 1 ? 0 : -1} aria-hidden={Math.abs(distance) > 1}
          onClick={() => { if (suppressClick.current) { suppressClick.current = false; return; } if (distance === 0) open(); else move(selected + distance); }}>
          <span className="sr-only">{vi ? (distance === 0 ? 'Xem sơ lược' : 'Chọn dự án') : (distance === 0 ? 'Project overview' : 'Select project')} — </span><div className={`arc-cover arc-cover-${item.id}`}>
            <ProjectCoverVisual project={item} />
            <div className="arc-card-caption"><span translate="no">{item.name}</span><span>{t(item.statusLabel, locale)}</span></div>
            <div className="arc-card-stack"><span className="arc-stack-label">{item.status === 'planned' ? (vi ? 'Stack dự kiến' : 'Planned stack') : 'Tech stack'}</span><ul>{item.stack.map(tech => <li key={tech} translate="no">{tech}</li>)}</ul></div>
          </div>
        </button>;
      })}
    </div>
    <nav className="arc-picker" aria-label={vi ? 'Chọn nhanh dự án' : 'Choose project'}>{PROJECTS.map((item, index) => <button type="button" key={item.id} aria-current={item.id === project.id ? 'true' : undefined} onClick={() => {
      const current = Math.round(motion.current.target);
      let delta = wrap(index - current, PROJECTS.length);
      if (delta > PROJECTS.length / 2) delta -= PROJECTS.length;
      move(current + delta);
    }}><span className="mono">{item.index}</span>{item.name}</button>)}</nav>
    <div className="arc-details">
      <div className="arc-navigation"><div className="arc-arrows"><button type="button" className="icon-button" aria-label={vi ? 'Dự án trước' : 'Previous project'} onClick={() => move(Math.round(motion.current.target) - 1)}><ArrowLeft aria-hidden="true" /></button><button type="button" className="icon-button" aria-label={vi ? 'Dự án sau' : 'Next project'} onClick={() => move(Math.round(motion.current.target) + 1)}><ArrowRight aria-hidden="true" /></button></div><span className="mono" aria-live="polite">{project.index} / 03 · {project.name}</span></div>
      <article className="arc-project-copy"><div className="project-index mono"><span className="project-status" data-state={project.status}><span className="status-dot" />{t(project.statusLabel, locale)}</span></div><h3 translate="no">{project.name}</h3><p className="project-category">{t(project.category, locale)}</p><p className="project-description">{t(project.tagline, locale)}</p><ProjectLinks project={project} onSelect={open} /></article>
    </div>
  </div>;
}
