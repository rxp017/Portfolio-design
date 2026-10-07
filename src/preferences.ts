const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* Private browsing still works. */ } };
let motionChoice = read('rxp-motion');
let fullMotion = motionChoice ? motionChoice === 'full' : !systemMotion.matches;
let theme = read('rxp-theme') === 'dark' ? 'dark' : 'light';

export const motionEnabled = () => fullMotion;
export function onMotionChange(callback: () => void) {
  addEventListener('portfolio:motion', callback);
  return () => removeEventListener('portfolio:motion', callback);
}
const paint = () => {
  document.documentElement.dataset.motion = fullMotion ? 'full' : 'reduced';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121817' : '#eeede7');
  const themeButton = document.querySelector<HTMLButtonElement>('#theme-toggle');
  if (themeButton) {
    themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.innerHTML = `<span aria-hidden="true">${theme === 'dark' ? '☀' : '◐'}</span><span class="control-label">${theme === 'dark' ? 'Light' : 'Dark'}</span>`;
  }
  const motionButton = document.querySelector<HTMLButtonElement>('#site-motion-toggle');
  if (motionButton) {
    motionButton.setAttribute('aria-label', `${fullMotion ? 'Disable' : 'Enable'} site animations`);
    motionButton.setAttribute('aria-pressed', String(fullMotion));
    motionButton.innerHTML = `<span class="motion-indicator" aria-hidden="true"></span><span>Motion ${fullMotion ? 'on' : 'off'}</span>`;
  }
};
paint();
systemMotion.addEventListener('change', () => {
  if (motionChoice) return;
  fullMotion = !systemMotion.matches; paint(); dispatchEvent(new Event('portfolio:motion'));
});
export function wirePreferences() {
  paint();
  document.querySelector('#theme-toggle')!.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark'; save('rxp-theme', theme); paint();
  });
  document.querySelector('#site-motion-toggle')!.addEventListener('click', () => {
    fullMotion = !fullMotion; motionChoice = fullMotion ? 'full' : 'reduced';
    save('rxp-motion', motionChoice); paint(); dispatchEvent(new Event('portfolio:motion'));
  });
}
