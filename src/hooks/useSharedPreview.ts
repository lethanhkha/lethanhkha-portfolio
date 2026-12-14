import { useEffect, useRef, type RefObject } from 'react';

export interface PreviewOrigin {
  element: HTMLElement;
  rect: DOMRect;
}

/** Animate a decorative clone in the dialog's top layer; keep real controls native. */
export function useSharedPreview(open: boolean, origin: PreviewOrigin | null, dialogRef: RefObject<HTMLDialogElement | null>, previewRef: RefObject<HTMLDivElement | null>, onClose: () => void) {
  const callback = useRef(onClose);
  callback.current = onClose;
  const closeAction = useRef(() => callback.current());
  useEffect(() => {
    closeAction.current = () => callback.current();
    const dialog = dialogRef.current;
    const target = previewRef.current?.querySelector<HTMLElement>('.project-preview');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!open || !dialog?.open || !target || !origin?.element.isConnected) return;
    if (motion.matches || typeof target.animate !== 'function') {
      dialog.dataset.previewTransition = 'skipped';
      return () => { delete dialog.dataset.previewTransition; };
    }
    const from = origin.rect;
    const to = target.getBoundingClientRect();
    if (from.width < 1 || from.height < 1 || to.width < 1 || to.height < 1 || from.bottom <= 0 || from.top >= innerHeight) return;
    const clone = origin.element.cloneNode(true) as HTMLElement;
    clone.classList.add('preview-flight');
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
    Object.assign(clone.style, {
      position: 'fixed', top: `${from.top}px`, left: `${from.left}px`, width: `${from.width}px`,
      height: `${from.height}px`, margin: '0', zIndex: '10', pointerEvents: 'none', transformOrigin: 'top left',
    });
    const originalSourceVisibility = origin.element.style.visibility;
    const originalTargetVisibility = target.style.visibility;
    dialog.appendChild(clone);
    target.style.visibility = 'hidden';
    origin.element.style.visibility = 'hidden';
    dialog.dataset.previewTransition = 'running';
    const animation = clone.animate([
      { transform: 'translate(0, 0) scale(1, 1)' },
      { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})` },
    ], { duration: 480, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });

    let finished = false;
    let cancelClosing: (() => void) | null = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      target.style.visibility = originalTargetVisibility;
      origin.element.style.visibility = originalSourceVisibility;
      clone.remove();
      animation.cancel();
      dialog.dataset.previewTransition = 'complete';
    };
    const onMotionChange = () => { if (motion.matches) finish(); };
    void animation.finished.then(finish, finish);
    closeAction.current = () => {
      if (cancelClosing) return;
      finish();
      const destination = origin.element.getBoundingClientRect();
      const start = target.getBoundingClientRect();
      if (motion.matches || destination.bottom <= 0 || destination.top >= innerHeight || start.bottom <= 0 || start.top >= innerHeight) { callback.current(); return; }
      const returning = target.cloneNode(true) as HTMLElement;
      returning.classList.add('preview-flight');
      returning.setAttribute('aria-hidden', 'true');
      Object.assign(returning.style, { position: 'fixed', left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px`, margin: '0', zIndex: '10', pointerEvents: 'none', transformOrigin: 'top left' });
      const panel = dialog.querySelector<HTMLElement>('.drawer-panel');
      dialog.appendChild(returning);
      target.style.visibility = 'hidden';
      origin.element.style.visibility = 'hidden';
      if (panel) panel.style.visibility = 'hidden';
      dialog.dataset.previewTransition = 'closing';
      const back = returning.animate([{ transform: 'none' }, { transform: `translate(${destination.left - start.left}px, ${destination.top - start.top}px) scale(${destination.width / start.width}, ${destination.height / start.height})` }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      const complete = () => {
        if (!cancelClosing) return;
        const restore = cancelClosing; cancelClosing = null; restore();
        callback.current();
      };
      cancelClosing = () => {
        returning.remove(); back.cancel();
        target.style.visibility = originalTargetVisibility;
        origin.element.style.visibility = originalSourceVisibility;
        if (panel) panel.style.visibility = '';
        delete dialog.dataset.previewTransition;
        window.removeEventListener('resize', complete);
        motion.removeEventListener('change', complete);
      };
      window.addEventListener('resize', complete, { once: true });
      motion.addEventListener('change', complete, { once: true });
      void back.finished.then(complete, () => {});
    };
    motion.addEventListener('change', onMotionChange);
    window.addEventListener('resize', finish, { once: true });
    return () => {
      closeAction.current = () => callback.current();
      cancelClosing?.(); cancelClosing = null;
      motion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', finish);
      finish();
      delete dialog.dataset.previewTransition;
    };
  }, [open, origin, dialogRef, previewRef]);
  return () => closeAction.current();
}
