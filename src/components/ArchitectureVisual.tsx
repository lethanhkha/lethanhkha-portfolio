import { useEffect, useRef, useState } from 'react';
import { ARCHITECTURE_LAYERS, type ArchitectureLayer } from '../data/architecture';
import { useLanguage } from '../i18n/LanguageContext';
import { t } from '../data/portfolio';
import type { ArchitectureController } from './ArchitectureScene';

export function ArchitectureVisual() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const { locale } = useLanguage();
  const [selected, setSelected] = useState<ArchitectureLayer | null>(null);
  const selectedRef = useRef<ArchitectureLayer | null>(null);
  const controllerRef = useRef<ArchitectureController | null>(null);
  const selectRef = useRef<(layer: ArchitectureLayer) => void>(() => {});
  const select = (layer: ArchitectureLayer) => {
    const next = selectedRef.current === layer ? null : layer;
    selectedRef.current = next;
    setSelected(next);
    controllerRef.current?.setLayer(next);
  };
  selectRef.current = select;
  const detail = ARCHITECTURE_LAYERS.find((layer) => layer.id === selected);
  useEffect(() => {
    const query = matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;
    let generation = 0;
    const sync = () => {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      controllerRef.current = null;
      setReady(false);
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (!query.matches || saveData) return;
      // Importing here keeps Three.js out of the mobile and reduced-motion bundles.
      void import('./ArchitectureScene').then(({ mountArchitecture }) => {
        if (current !== generation || !hostRef.current) return;
        const controller = mountArchitecture(hostRef.current, () => setReady(true), () => setReady(false), (layer) => selectRef.current(layer));
        controllerRef.current = controller;
        controller.setLayer(selectedRef.current);
        dispose = controller.dispose;
      }).catch(() => { if (current === generation) setReady(false); });
    };
    sync();
    query.addEventListener('change', sync);
    return () => { ++generation; query.removeEventListener('change', sync); dispose?.(); controllerRef.current = null; };
  }, []);
  return <div className="architecture-shell" data-selected-layer={selected ?? 'all'}>
    <div className="architecture" data-visual="architecture">
    <div className="architecture-grid" aria-hidden="true" />
    <div className="architecture-topline mono" aria-hidden="true"><span>TK / SYSTEM ARCHITECTURE</span><span>01—03</span></div>
    <img className={`architecture-poster${ready ? ' is-hidden' : ''}`} src="/architecture-poster.webp" width="600" height="560" alt="" fetchPriority="high"
      onError={(event) => { if (!event.currentTarget.src.endsWith('.svg')) event.currentTarget.src = '/architecture-poster.svg'; }} />
    <div ref={hostRef} className={`architecture-canvas${ready ? ' is-ready' : ''}`} data-scene-ready={ready} aria-hidden="true" />
    <div className="architecture-controls" role="group" aria-label={locale === 'vi' ? 'Khám phá từng tầng kiến trúc' : 'Explore architecture layers'}>
      {ARCHITECTURE_LAYERS.map((layer, index) => <button type="button" key={layer.id}
        className={`architecture-label layer-${layer.id}`} aria-pressed={selected === layer.id}
        aria-controls="architecture-detail" onClick={() => select(layer.id)}>
        <span className="mono" aria-hidden="true">0{index + 1}</span><b translate="no">{layer.label}</b><small translate="no">{layer.tech}</small>
      </button>)}
    </div>
    <div className="architecture-baseline mono" aria-hidden="true"><span className="status-dot" /> INTERFACE → INFRASTRUCTURE</div>
    </div>
    <div className="architecture-inspector" id="architecture-detail" role="status" aria-live="polite" aria-atomic="true">
      <span className="mono">{detail ? `${detail.label} / ${detail.tech}` : (locale === 'vi' ? 'CHỌN MỘT TẦNG ĐỂ KHÁM PHÁ' : 'SELECT A LAYER TO EXPLORE')}</span>
      <p key={selected ?? 'all'}>{detail ? t(detail.description, locale) : (locale === 'vi' ? 'Từ tương tác trên giao diện đến dữ liệu phía sau. Chọn UI, API hoặc DATA để xem cách mình xây dựng từng phần.' : 'From an interaction on screen to the data behind it. Select UI, API, or DATA to see how I build each part.')}</p>
    </div>
  </div>;
}
