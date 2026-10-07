import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif/400-italic.css';
import './style.css';
import './upgrade.css';
import './motion.css';
import './gallery.css';
import { profile, projects } from './content';
import { wireGallery } from './gallery';
import { portfolioMarkup, arrow, art, escape } from './markup';
import { wirePreferences, onMotionChange } from './preferences';
import { gentlerWheel } from './scroll';
import { enhanceInteractions } from './interaction';
import { generateArtwork } from './playground';
import type { ArtworkMode } from './playground';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = portfolioMarkup;

// Native dialogs supply keyboard focus containment and Escape behavior.
document.querySelectorAll<HTMLDialogElement>('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    const e = event as MouseEvent;
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  } });
  dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
});

document.querySelectorAll<HTMLButtonElement>('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects.find(p => p.id === button.dataset.project)!;
  document.querySelector('#project-dialog-body')!.innerHTML = `<div class="case-art project-${project.theme}">${project.screenshot ? `<img src="${project.screenshot}" alt="${escape(project.screenshotAlt)}">` : art[project.id]}</div><span class="eyebrow">${escape(project.category)} / ${escape(project.label)}</span><h2 id="dialog-title">${escape(project.title)}</h2><p class="case-headline">${escape(project.headline)}</p><p>${escape(project.description)}</p><div class="case-tags">${project.tags.map(tag => `<span>${escape(tag)}</span>`).join('')}</div><div class="case-details"><div><h3>The question</h3><p>${escape(project.problem)}</p></div><div><h3>The approach</h3><p>${escape(project.approach)}</p></div></div><div class="case-delivered"><h3>Implemented in the source</h3><ul>${project.delivered.map(item => `<li>${escape(item)}</li>`).join('')}</ul></div><p class="case-status">${escape(project.status)}</p><a class="pill-button" href="${project.repo}" target="_blank" rel="noopener noreferrer">Explore the source ${arrow}</a>`;
  const dialog = document.querySelector<HTMLDialogElement>('#project-dialog')!;
  document.body.classList.add('dialog-open'); dialog.showModal(); dialog.scrollTop = 0;
}));

document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  document.querySelectorAll<HTMLElement>('.project-card').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const closeMenu = () => { menu.setAttribute('aria-expanded', 'false'); document.querySelector('nav')!.classList.remove('open'); };
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); document.querySelector('nav')!.classList.toggle('open', open); });
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.querySelectorAll('.contact-trigger').forEach(button => button.addEventListener('click', () => { closeMenu(); document.body.classList.add('dialog-open'); document.querySelector<HTMLDialogElement>('#contact-dialog')!.showModal(); }));

const download = (content: string, type: string, filename: string) => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
document.querySelector<HTMLFormElement>('#contact-form')!.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget as HTMLFormElement);
  const text = `Hello ${profile.name},\n\n${data.get('message')}\n\nFrom: ${data.get('name')}\nEmail: ${data.get('email')}`;
  if (profile.email) { location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent('Portfolio inquiry')}&body=${encodeURIComponent(text)}`; }
  else { download(text, 'text/plain;charset=utf-8', 'portfolio-inquiry.txt'); document.querySelector('#contact-status')!.textContent = 'Inquiry saved. Nothing was sent.'; }
});

let seed = 42;
let mode: ArtworkMode = 'lines';
const range = document.querySelector<HTMLInputElement>('#complexity')!;
const phrase = document.querySelector<HTMLInputElement>('#art-phrase')!;
function makeArtwork() {
  const count = Number(range.value);
  const svg = generateArtwork(seed, count, mode, phrase.value);
  const host = document.querySelector<HTMLElement>('#generative-art')!;
  host.innerHTML = svg;
  host.setAttribute('aria-label', mode === 'words' ? `Generative word artwork: ${phrase.value.trim() || 'Code. Curiosity. Character.'}` : 'Original generative line artwork');
  document.querySelector('#seed-label')!.textContent = `SEED: ${String(seed).padStart(3, '0')}`;
  document.querySelector('#art-mode-label')!.textContent = `EXPERIMENT / ${mode.toUpperCase()}`;
  document.querySelector('#complexity-output')!.textContent = String(count);
  return svg;
}
makeArtwork();
range.addEventListener('input', makeArtwork);
phrase.addEventListener('input', makeArtwork);
document.querySelectorAll<HTMLButtonElement>('[data-art-mode]').forEach(button => button.addEventListener('click', () => {
  mode = button.dataset.artMode as ArtworkMode;
  document.querySelectorAll('[data-art-mode]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  document.querySelector<HTMLElement>('.word-input-wrap')!.hidden = mode !== 'words';
  makeArtwork();
}));
document.querySelector('#new-seed')!.addEventListener('click', () => { seed = crypto.getRandomValues(new Uint32Array(1))[0] % 10000; makeArtwork(); });
document.querySelector('#save-art')!.addEventListener('click', () => { download(makeArtwork(), 'image/svg+xml', `happy-accident-${mode}-${seed}.svg`); const toast = document.querySelector<HTMLElement>('.toast')!; toast.textContent = 'A little happy accident. Yours to keep.'; toast.classList.add('visible'); setTimeout(() => toast.classList.remove('visible'), 3500); });

// Reversible entrances and exits are owned by the interaction layer.
wirePreferences();
wireGallery();
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) document.querySelectorAll('nav a').forEach(a => a.classList.toggle('current', a.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-20% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
let scrollQueued = false;
addEventListener('scroll', () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { const height = document.documentElement.scrollHeight - innerHeight; document.querySelector<HTMLElement>('.scroll-progress')!.style.transform = `scaleX(${height ? scrollY / height : 0})`; scrollQueued = false; }); }, { passive: true });

// Keep the page readable before WebGL arrives, or on devices without WebGL.
import('./sculpture').then(({ createSculpture }) => {
  const sculpture = createSculpture(document.querySelector<HTMLElement>('#sculpture')!);
  document.querySelector('.sculpture-stage')!.classList.add('webgl-ready');
  document.querySelectorAll<HTMLButtonElement>('[data-shape]').forEach(button => button.addEventListener('click', () => {
    sculpture.setMode(Number(button.dataset.shape));
    document.querySelectorAll('[data-shape]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  }));
  const toggle = document.querySelector<HTMLButtonElement>('#motion-toggle')!;
  const updateToggle = () => { const paused = sculpture.isPaused(); toggle.textContent = paused ? '▷' : 'Ⅱ'; toggle.setAttribute('aria-pressed', String(paused)); toggle.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} sculpture animation`); };
  updateToggle();
  onMotionChange(updateToggle);
  toggle.addEventListener('click', () => { sculpture.setPaused(!sculpture.isPaused()); updateToggle(); });
  addEventListener('pagehide', () => sculpture.dispose(), { once: true });
}).catch(() => {
  document.querySelector('.drag-hint')!.textContent = 'A STUDY IN FORM';
  document.querySelector('.shape-options')!.setAttribute('hidden', '');
  document.querySelector('#motion-toggle')!.setAttribute('hidden', '');
  document.querySelector('#sculpture')!.removeAttribute('tabindex');
  document.querySelector('#sculpture')!.setAttribute('aria-label', 'Static chrome sculpture. Interactive rendering is unavailable on this device.');
});

document.querySelector('#copy-email')!.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(profile.email); document.querySelector('#contact-status')!.textContent = 'Email address copied.'; }
  catch { document.querySelector('#contact-status')!.textContent = 'Select the email address above to copy it.'; }
});

const disposeInteractions = enhanceInteractions();
const disposeWheel = gentlerWheel();
addEventListener('pagehide', disposeWheel, { once: true });
addEventListener('pagehide', disposeInteractions, { once: true });


