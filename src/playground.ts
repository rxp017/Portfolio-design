export type ArtworkMode = 'lines' | 'words';

const escapeXml = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function generateArtwork(seed: number, count: number, mode: ArtworkMode, phrase: string) {
  let value = seed;
  const random = () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
  const phase = random() * Math.PI * 2;
  const frequency = 2 + Math.floor(random() * 3);
  // Keep the entire drawing inside the frame even at maximum complexity.
  const scale = Math.min(1, 248 / (106 + (count - 1) * 3.4));
  const paths = Array.from({ length: count }, (_, i) => {
    const points = Array.from({ length: 181 }, (_, j) => {
      const a = j / 180 * Math.PI * 2;
      const r = (78 + i * 2.9 + Math.sin(a * frequency + phase + i * 0.045) * (28 + i * 0.5)) * scale;
      return `${j ? 'L' : 'M'}${(300 + Math.cos(a) * r).toFixed(2)},${(290 + Math.sin(a) * r * 0.9).toFixed(2)}`;
    }).join(' ');
    return `${points} Z`;
  });
  const text = escapeXml((phrase.trim() || 'Code. Curiosity. Character.').slice(0, 64));
  const wordPaths = paths.filter((_, i) => i % 4 === 0);
  const defs = mode === 'words' ? `<defs>${wordPaths.map((path, i) => `<path id="word-orbit-${i}" d="${path}"/>`).join('')}</defs>` : '';
  const drawing = mode === 'lines'
    ? paths.map((path, i) => `<path d="${path}" stroke="${i % 9 === 0 ? '#f48453' : '#d3e7b3'}" stroke-opacity="${(0.3 + i / count * 0.6).toFixed(2)}"/>`).join('')
    : wordPaths.map((_, i) => `<text fill="${i % 4 === 0 ? '#f48453' : '#d3e7b3'}" font-family="Arial, sans-serif" font-size="8" letter-spacing=".65"><textPath href="#word-orbit-${i}" startOffset="${(i * 7) % 30}%">${`${text} · `.repeat(14)}</textPath></text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 580" fill="none"><title>Happy accident — ${mode} — seed ${seed}</title><rect width="600" height="580" fill="#252f29"/>${defs}<g stroke-width="1">${drawing}</g><circle cx="300" cy="290" r="3" fill="#f48453"/></svg>`;
}
