// Smaller mouse-wheel steps; touch, keyboard, and small trackpad deltas stay native.
export function gentlerWheel() {
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const wheel = (event: WheelEvent) => {
    if (!fine.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented || document.body.classList.contains('dialog-open')) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || (event.deltaMode === 0 && Math.abs(event.deltaY) < 50)) return;
    const element = event.target instanceof Element ? event.target : null;
    if (element?.closest('input,textarea,select,[contenteditable="true"],dialog')) return;
    let parent = element instanceof HTMLElement ? element : element?.parentElement;
    while (parent && parent !== document.body) {
      if (parent.scrollHeight > parent.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(parent).overflowY)) return;
      parent = parent.parentElement;
    }
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    const max = document.documentElement.scrollHeight - innerHeight;
    const step = Math.sign(pixels) * Math.min(Math.abs(pixels) * 0.65, 150);
    const target = Math.max(0, Math.min(max, scrollY + step));
    if (target === scrollY) return;
    event.preventDefault();
    window.scrollTo({ top: target, behavior: 'instant' });
  };
  addEventListener('wheel', wheel, { passive: false });
  return () => removeEventListener('wheel', wheel);
}
