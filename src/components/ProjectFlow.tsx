import { useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { t, type ProjectItem } from '../data/portfolio';
import { PROJECT_FLOWS } from '../data/projectFlows';

export function ProjectFlow({ project }: { project: ProjectItem }) {
  const { locale } = useLanguage();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const steps = PROJECT_FLOWS[project.id] ?? [];
  const step = steps[active];
  if (!step) return null;
  const prefix = `flow-${project.id}`;

  const handleKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % steps.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + steps.length - 1) % steps.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = steps.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return <section className="project-flow" aria-labelledby={`${prefix}-title`}>
    <div className="flow-heading"><span className="mono" aria-hidden="true">↳</span><h3 id={`${prefix}-title`}>{locale === 'vi' ? 'Bên trong luồng xử lý' : 'Inside the workflow'}</h3></div>
    <p className="flow-hint">{locale === 'vi' ? 'Chọn một bước để xem quyết định kỹ thuật phía sau.' : 'Select a step to explore the engineering behind it.'}</p>
    <div className="flow-track" role="tablist" aria-label={locale === 'vi' ? `Luồng dữ liệu ${project.name}` : `${project.name} data flow`}>
      {steps.map((item, index) => <button type="button" key={item.id} id={`${prefix}-${item.id}`} role="tab"
        ref={(element) => { buttons.current[index] = element; }} aria-selected={active === index}
        aria-controls={`${prefix}-panel`} tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={(event) => handleKey(event, index)}>
        <span className="mono" aria-hidden="true">0{index + 1}</span><span>{t(item.title, locale)}</span>
      </button>)}
    </div>
    <div id={`${prefix}-panel`} role="tabpanel" tabIndex={0} aria-labelledby={`${prefix}-${step.id}`} className="flow-detail">
      <div key={step.id} className="flow-detail-copy"><span className="mono" translate="no">{step.technology}</span><p>{t(step.detail, locale)}</p></div>
    </div>
  </section>;
}
