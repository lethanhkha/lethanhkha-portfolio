import { useLayoutEffect } from 'react';

/** Reveal each block once; blocks stay visible if observer setup is skipped. */
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const revealed = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const show = (element: HTMLElement) => {
      revealed.add(element);
      element.dataset.revealState = 'visible';
      observer?.unobserve(element);
    };
    const configure = () => {
      observer?.disconnect();
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });

      // Read positions together before adding styles that move the blocks.
      const positions = elements.map((element) => ({ element, top: element.getBoundingClientRect().top }));
      positions.forEach(({ element, top }) => {
        if (motion.matches || revealed.has(element) || top < innerHeight * 0.93 || element.contains(document.activeElement)) show(element);
        else {
          element.dataset.revealState = 'pending';
          observer?.observe(element);
        }
      });
    };
    const revealFocused = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const element = target.closest<HTMLElement>('[data-reveal]');
      if (element) show(element);
    };
    configure();
    motion.addEventListener('change', configure);
    document.addEventListener('focusin', revealFocused);
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', configure);
      document.removeEventListener('focusin', revealFocused);
      elements.forEach((element) => { delete element.dataset.revealState; });
    };
  }, []);
}
