import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function BackToTop() {
  const { locale } = useLanguage();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => { frame = 0; setVisible(scrollY > Math.min(600, innerHeight * .7)); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" type="button" onClick={() => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }}><ArrowUp size={19} aria-hidden="true" /><span>{locale === 'vi' ? 'Lên đầu trang' : 'Back to top'}</span></button>;
}
