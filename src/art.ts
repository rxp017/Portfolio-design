export function signalArt() {
  const nodes = Array.from({ length: 60 }, (_, i) => {
    const angle = i * 2.39996;
    const radius = 18 + Math.sqrt(i / 60) * 180;
    const x = 280 + Math.cos(angle) * radius;
    const y = 220 + Math.sin(angle) * radius;
    return `<line x1="280" y1="220" x2="${x}" y2="${y}" stroke="#b6e0c8" stroke-opacity="${i % 3 ? 0.12 : 0.3}"/><circle cx="${x}" cy="${y}" r="${i % 7 === 0 ? 4 : 2}" fill="${i % 7 === 0 ? '#f0613d' : '#abd3bf'}"/>`;
  }).join('');
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><circle cx="280" cy="220" r="176" stroke="#a5c3b5" stroke-opacity=".15"/><circle cx="280" cy="220" r="118" stroke="#a5c3b5" stroke-opacity=".15"/><circle cx="280" cy="220" r="58" stroke="#a5c3b5" stroke-opacity=".15"/>${nodes}<circle cx="280" cy="220" r="14" fill="#ed5934"/><circle cx="280" cy="220" r="24" stroke="#ed5934" stroke-opacity=".4"/><path d="M272 220h16m-8-8v16" stroke="#fff"/></svg>`;
}

export function formArt() {
  return `<svg viewBox="0 0 500 440" fill="none" aria-hidden="true"><defs><linearGradient id="form-grad" x1="80" y1="80" x2="390" y2="310" gradientUnits="userSpaceOnUse"><stop stop-color="#f5a77f"/><stop offset=".4" stop-color="#e55430"/><stop offset=".7" stop-color="#a72b16"/><stop offset="1" stop-color="#ed7a4d"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="12"/></filter></defs><ellipse cx="250" cy="358" rx="118" ry="16" fill="#574031" opacity=".16" filter="url(#shadow)"/><path d="M132 321h237v64H132z" fill="#d5d0c4"/><path d="m132 321 32-20h237l-32 20z" fill="#e9e5dc"/><path d="m369 321 32-20v64l-32 20z" fill="#bcb7aa"/><g class="lattice-rings" stroke="url(#form-grad)" stroke-width="32"><ellipse cx="250" cy="206" rx="102" ry="110" transform="rotate(-32 250 206)"/><ellipse cx="250" cy="206" rx="102" ry="110" transform="rotate(32 250 206)"/><ellipse cx="250" cy="206" rx="43" ry="110"/></g></svg>`;
}

export function orbitArt() {
  return `<svg viewBox="0 0 600 400" fill="none" aria-hidden="true"><defs><radialGradient id="planet"><stop stop-color="#e6edb5"/><stop offset=".6" stop-color="#a8ba6c"/><stop offset="1" stop-color="#5b7046"/></radialGradient></defs><circle cx="300" cy="200" r="90" fill="url(#planet)"/><g stroke="#d8e6a3" stroke-opacity=".6"><ellipse cx="300" cy="200" rx="220" ry="66" transform="rotate(-28 300 200)"/><ellipse cx="300" cy="200" rx="190" ry="100" transform="rotate(38 300 200)"/><ellipse cx="300" cy="200" rx="126" ry="152" transform="rotate(22 300 200)"/></g><circle cx="123" cy="278" r="12" fill="#e6edb5"/><circle cx="450" cy="292" r="7" fill="#e6edb5"/><path d="M68 56h16m-8-8v16m440 274h16m-8-8v16" stroke="#d8e6a3"/></svg>`;
}

export function studioArt() {
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><g class="studio-grid" stroke="#e0b579" stroke-opacity=".25">${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 64} 0v440M0 ${i * 55}h560"/>`).join('')}</g><g class="floating-print"><path d="m226 98 42-19h51l43 19 67 75-48 44-31-33v169H222V184l-30 33-49-44z" fill="#e7c795"/><path d="m269 81 13 27h24l13-27" stroke="#9b5a32" stroke-width="2"/><rect x="249" y="153" width="76" height="118" rx="38" fill="#ac4629"/><path d="m254 226 66-47M260 244l65-47" stroke="#e7c795" stroke-width="7"/><path d="M221 330h129M181 153l37 31M361 184l38-32" stroke="#ad824d" stroke-width="2"/></g><circle class="studio-orbit" cx="286" cy="218" r="164" stroke="#e0b579" stroke-dasharray="3 12"/></svg>`;
}

export function astroArt() {
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><g class="celestial-orbits" stroke="#b9b8e6" stroke-opacity=".5"><circle cx="310" cy="222" r="145"/><ellipse cx="310" cy="222" rx="183" ry="55" transform="rotate(-30 310 222)"/><ellipse cx="310" cy="222" rx="183" ry="55" transform="rotate(55 310 222)"/><circle cx="310" cy="222" r="190" stroke-dasharray="2 14"/></g><circle cx="310" cy="222" r="75" fill="#e3dcc5"/><circle cx="333" cy="208" r="72" fill="#292a48"/><g class="celestial-dots" fill="#d1c6f4"><circle cx="153" cy="150" r="5"/><circle cx="431" cy="338" r="4"/><circle cx="473" cy="112" r="7"/><circle cx="116" cy="310" r="3"/></g></svg>`;
}

// An angular R cut through a tilted orbit. No radial asterisk or borrowed mark.
export const identityMark = `<svg class="identity-mark" viewBox="0 0 56 56" fill="none" aria-hidden="true"><ellipse class="identity-orbit" cx="28" cy="28" rx="25" ry="15" transform="rotate(-45 28 28)" stroke="currentColor" stroke-width="1.5" stroke-dasharray="62 18 12 18"/><path d="M17 42V13h14c14 0 14 19 0 19h-6l16 10h-9L23 33v9zm6-23v7h8c5 0 5-7 0-7z" fill="currentColor"/></svg>`;

export function analyticsArt() {
  const bars = [100, 150, 125, 190, 235].map((height, i) => `<rect class="analytics-bar" x="${195 + i * 48}" y="${340 - height}" width="29" height="${height}" rx="5" fill="${i === 4 ? '#f4d5a5' : '#ce9670'}" style="--bar-delay:${i * -0.7}s"/>`).join('');
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><g stroke="#e5b483" stroke-opacity=".25"><path d="M175 100h275M175 180h275M175 260h275M175 340h275"/><path d="M180 85v255"/></g>${bars}<path class="analytics-line" d="m207 214 48-39 48 15 48-82 49-20" stroke="#f6d8a6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g fill="#f6d8a6"><circle cx="207" cy="214" r="5"/><circle cx="255" cy="175" r="5"/><circle cx="303" cy="190" r="5"/><circle cx="351" cy="108" r="5"/><circle cx="400" cy="88" r="5"/></g><circle cx="318" cy="222" r="170" stroke="#d9a880" stroke-dasharray="2 13"/></svg>`;
}

export function routingArt() {
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><g class="routing-paths" stroke="#a8bae5" stroke-width="2" stroke-dasharray="5 9"><path d="M175 125Q285 125 305 220M150 260Q280 300 305 220M220 365Q280 300 305 220M305 220Q390 220 443 117M305 220Q370 220 458 325"/></g><g fill="#b6c8ed"><circle cx="175" cy="125" r="12"/><circle cx="150" cy="260" r="8"/><circle cx="220" cy="365" r="10"/></g><circle cx="305" cy="220" r="50" fill="#d38457"/><path d="m287 235 35-29M299 206h23v23" stroke="#292a48" stroke-width="4"/><circle cx="443" cy="117" r="29" stroke="#dde5fa" stroke-width="2"/><circle cx="458" cy="325" r="40" stroke="#dde5fa" stroke-width="2"/><path d="m434 120 6 6 13-17M447 322h23m-11-11v23" stroke="#dde5fa" stroke-width="2"/><g fill="#dde5fa" font-family="Arial,sans-serif" font-size="10" letter-spacing="2"><text x="424" y="166">LOCAL</text><text x="433" y="384">REMOTE</text></g></svg>`;
}

export function evidenceArt() {
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><g class="evidence-rings" stroke="#d8b8dc" stroke-opacity=".35"><circle cx="322" cy="220" r="160"/><circle cx="322" cy="220" r="125" stroke-dasharray="3 12"/></g><rect x="230" y="105" width="180" height="225" rx="12" fill="#cbaac6"/><path d="M255 143h95M255 170h120M255 197h68M255 277h120M255 299h80" stroke="#76526f" stroke-width="5" stroke-linecap="round"/><circle cx="350" cy="229" r="38" fill="#edc47f"/><path d="m334 228 11 11 23-26" stroke="#76526f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function exchangeArt() {
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><circle class="exchange-orbit" cx="310" cy="222" r="161" stroke="#acdad1" stroke-opacity=".4" stroke-dasharray="4 14"/><path d="m205 201 78-43 78 43v94l-78 43-78-43z" fill="#b3d2bd"/><path d="m205 201 78 45 78-45M283 246v92" stroke="#45695f" stroke-width="2"/><path d="m320 102 52 0 0 52m-5-50c39 17 62 46 69 80M249 366h-52v-52m5 50c-39-17-62-46-69-80" stroke="#e7bc80" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="354" y="236" width="65" height="94" rx="6" fill="#e7bc80"/><path d="M366 257h41M366 273h41M366 289h25" stroke="#45695f" stroke-width="3"/></svg>`;
}

export function voiceArt() {
  const waves = Array.from({ length: 15 }, (_, i) => { const height = 30 + Math.sin(i * .8) ** 2 * 145; return `<rect class="voice-wave" x="${160 + i * 19}" y="${230 - height / 2}" width="8" height="${height}" rx="4" fill="${i % 3 ? '#adc5e3' : '#e2b480'}" style="--wave-delay:${i * -.17}s"/>`; }).join('');
  return `<svg viewBox="0 0 560 440" fill="none" aria-hidden="true"><circle cx="305" cy="230" r="166" stroke="#adc5e3" stroke-opacity=".25"/><circle cx="305" cy="230" r="128" stroke="#adc5e3" stroke-opacity=".25" stroke-dasharray="2 10"/>${waves}<path d="m275 340 15 15 28-29" stroke="#e2b480" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
