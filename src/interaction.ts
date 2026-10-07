// Original, framework-free implementations of familiar interaction patterns.
// Pointer and scroll effects run only when their inputs change.
import { motionEnabled, onMotionChange } from './preferences';
export function enhanceInteractions() {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const interactive = () => finePointer.matches && motionEnabled();
  const cleanup: Array<() => void> = [];
  const resets: Array<() => void> = [];
  const bind = (node: HTMLElement, type: string, handler: EventListener) => {
    node.addEventListener(type, handler);
    cleanup.push(() => node.removeEventListener(type, handler));
  };

  document.querySelectorAll<HTMLElement>('.pill-button, .nav-contact, .big-contact, .save-art').forEach(button => {
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      button.style.setProperty('--magnet-x', '0px');
      button.style.setProperty('--magnet-y', '0px');
    };
    const move = (event: Event) => {
      if (!interactive()) return;
      const pointer = event as PointerEvent;
      if (pointer.pointerType !== 'mouse') return;
      const bounds = button.getBoundingClientRect();
      const x = Math.max(-7, Math.min(7, (pointer.clientX - bounds.left - bounds.width / 2) * 0.12));
      const y = Math.max(-7, Math.min(7, (pointer.clientY - bounds.top - bounds.height / 2) * 0.12));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        button.style.setProperty('--magnet-x', `${x.toFixed(2)}px`);
        button.style.setProperty('--magnet-y', `${y.toFixed(2)}px`);
      });
    };
    bind(button, 'pointermove', move);
    bind(button, 'pointerleave', reset);
    bind(button, 'blur', reset);
    resets.push(reset);
  });

  document.querySelectorAll<HTMLElement>('.project-visual').forEach(card => {
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      card.classList.remove('pointer-active');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--art-x', '0px');
      card.style.setProperty('--art-y', '0px');
    };
    bind(card, 'pointermove', (event: Event) => {
      if (!interactive()) return;
      const pointer = event as PointerEvent;
      if (pointer.pointerType !== 'mouse') return;
      const bounds = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (pointer.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (pointer.clientY - bounds.top) / bounds.height));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.classList.add('pointer-active');
        card.style.setProperty('--tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${((x - 0.5) * 5).toFixed(2)}deg`);
        card.style.setProperty('--art-x', `${((x - 0.5) * 14).toFixed(2)}px`);
        card.style.setProperty('--art-y', `${((y - 0.5) * 14).toFixed(2)}px`);
        card.style.setProperty('--light-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--light-y', `${(y * 100).toFixed(1)}%`);
      });
    });
    bind(card, 'pointerleave', reset);
    bind(card, 'blur', reset);
    resets.push(reset);
  });

  // Split only plain text. Spaces and one coherent accessible label remain intact.
  const lead = document.querySelector<HTMLElement>('.about-lead')!;
  const words = lead.textContent!.trim().split(/\s+/);
  lead.setAttribute('aria-label', words.join(' '));
  const fragments = document.createDocumentFragment();
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'scroll-word'; span.textContent = word;
    span.setAttribute('aria-hidden', 'true');
    fragments.append(span);
    if (i < words.length - 1) fragments.append(' ');
  });
  lead.replaceChildren(fragments);
  const spans = [...lead.querySelectorAll<HTMLElement>('.scroll-word')];
  const art = document.querySelector<HTMLElement>('.about-art')!;
  const sections = [...document.querySelectorAll<HTMLElement>('.section-heading, .about-grid, .playground-grid, .contact-heading')];
  let frame = 0;
  const update = () => {
    frame = 0;
    const box = lead.getBoundingClientRect();
    const progress = !motionEnabled() ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.85 - box.top) / (innerHeight * 0.45)));
    spans.forEach((word, i) => word.classList.toggle('lit', (i + 0.5) / spans.length <= progress));
    const artBox = art.getBoundingClientRect();
    const parallax = !motionEnabled() ? 0 : Math.max(-18, Math.min(18, (innerHeight / 2 - artBox.top - artBox.height / 2) * 0.045));
    art.style.setProperty('--scroll-drift', `${parallax.toFixed(1)}px`);
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < innerHeight * 0.9) section.classList.add('section-arrived');
    });
    reveals.forEach(node => {
      if (!node.classList.contains('in-view')) node.dataset.exit = node.getBoundingClientRect().top < 0 ? 'above' : 'below';
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const changed = () => { resets.forEach(reset => reset()); schedule(); };
  document.querySelectorAll<HTMLElement>('[data-filter], [data-credential-filter]').forEach(button => bind(button, 'click', schedule));
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  const removeMotionListener = onMotionChange(changed);
  finePointer.addEventListener('change', changed);
  // Re-enter on upward scrolling, and reverse the entrance when leaving either edge.
  document.querySelectorAll<HTMLElement>('.hero-copy > *, .section-top, .section-heading, .about-art, .about-copy, .credentials-grid > div, .playground-copy, .generative-frame, .contact-heading, .contact-bottom, .contact-links').forEach(node => node.classList.add('reveal'));
  const reveals = [...document.querySelectorAll<HTMLElement>('.reveal')];
  const entrances = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const node = entry.target as HTMLElement;
      node.dataset.exit = entry.boundingClientRect.top < 0 ? 'above' : 'below';
      node.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { rootMargin: '-4% 0px -8% 0px', threshold: 0 });
  reveals.forEach((node, i) => { node.style.setProperty('--reveal-delay', `${node.classList.contains('project-card') ? i % 2 * 80 : 0}ms`); entrances.observe(node); });
  const showFocused = (event: FocusEvent) => (event.target as Element)?.closest('.reveal')?.classList.add('in-view');
  document.addEventListener('focusin', showFocused);
  document.fonts.ready.then(schedule);
  schedule();
  return () => {
    cleanup.forEach(fn => fn()); resets.forEach(reset => reset()); cancelAnimationFrame(frame);
    removeEventListener('scroll', schedule); removeEventListener('resize', schedule);
    removeMotionListener(); finePointer.removeEventListener('change', changed);
    entrances.disconnect(); document.removeEventListener('focusin', showFocused);
  };
}
