import { credentials, githubRepos, projects } from './content';
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const groups = [['all', 'All records'], ['events', 'Participations'], ['courses', 'Courses'], ['internship', 'Internship'], ['simulations', 'Job simulations']];

export const certificateGallery = `
  <div class="credentials-grid"><div class="credentials-intro"><h2 id="credentials-title">Beyond the<br><em>classroom.</em></h2><p>Ideas submitted. Skills practiced.<br>A few milestones along the way.</p><span class="credentials-hint">HOVER FOR THE STORY · CLICK FOR THE CERTIFICATE</span><div class="credential-totals"><span><strong>15</strong>records</span><span><strong>06</strong>participations</span></div></div><div class="credential-collection">
  <div class="certificate-toolbar"><div class="certificate-filters" aria-label="Filter certificates">${groups.map(([id, label]) => `<button data-credential-filter="${id}" aria-pressed="${id === 'all'}" class="${id === 'all' ? 'active' : ''}">${label}<sup>${id === 'all' ? credentials.length : credentials.filter(c => c.group === id).length}</sup></button>`).join('')}</div><span id="certificate-count" role="status">15 records</span></div>
  <div class="credential-list">${credentials.map((c, i) => `<div class="credential-item" data-credential-group="${c.group}"><button class="credential-row" data-credential="${c.id}" aria-label="View ${escape(c.title)} certificate" aria-describedby="brief-${c.id}"><span class="credential-num">${String(i + 1).padStart(2, '0')}</span><span class="credential-main"><strong>${escape(c.title)}</strong><span>${escape(c.issuer)} · ${escape(c.type)}</span></span><span class="credential-date">${escape(c.date)}</span><span class="credential-arrow" aria-hidden="true">↗</span></button><div class="credential-brief"><p id="brief-${c.id}">${escape(c.brief)}</p></div></div>`).join('')}</div></div></div>
`;

export const certificateDialog = `<dialog id="certificate-dialog" aria-labelledby="certificate-dialog-title"><div class="dialog-head"><span class="eyebrow">THE ORIGINAL RECORD <span id="certificate-position"></span></span><button class="dialog-close" aria-label="Close certificate">×</button></div><div id="certificate-dialog-body"></div><div class="certificate-pager"><button id="certificate-previous" aria-label="Previous certificate">← Previous</button><span>Use ← → to browse</span><button id="certificate-next" aria-label="Next certificate">Next →</button></div></dialog>`;

export const repositoryShelf = `<div class="github-shelf"><div class="github-shelf-heading"><div><span class="eyebrow">GITHUB / THE COMPLETE SHELF</span><h3>20 repositories.<br><em>One curious mind.</em></h3></div><a href="${githubRepos[0].url.replace(/\/[^/]+$/, '')}" target="_blank" rel="noopener noreferrer" class="text-link">Visit GitHub ↗</a></div><details open><summary>Browse every public repository <span>20 ↘</span></summary><div class="repo-search"><label for="repo-search">Find a repository</label><input id="repo-search" type="search" placeholder="Try AuraRoute, Swiftkart, Lean, or Resource…" autocomplete="off"><span id="repo-count" role="status">20 repositories</span></div><div class="repo-index-grid">${githubRepos.map((r, i) => `<a class="repo-index-item" data-repo="${escape((r.name + ' ' + (r.description || '')).toLowerCase())}" href="${r.url}" target="_blank" rel="noopener noreferrer"><span class="repo-index-number">${String(i + 1).padStart(2, '0')}</span><span><strong>${escape(r.name.replace(/[_-]/g, ' '))}</strong><small>${escape(r.language)}${projectsFeatured(r.url) ? ' · Featured above' : ' · Public source'}</small></span><span aria-hidden="true">↗</span></a>`).join('')}</div><p id="repo-empty" hidden>No repositories match that search.</p></details></div>`;

function projectsFeatured(url: string) { return projects.some(project => project.repo === url); }

export function wireGallery() {
  const dialog = document.querySelector<HTMLDialogElement>('#certificate-dialog')!;
  let current = 0;
  let sequence = [...credentials];
  const render = () => {
    const c = sequence[current];
    document.querySelector('#certificate-position')!.textContent = ` / ${String(current + 1).padStart(2, '0')} OF ${sequence.length}`;
    document.querySelector('#certificate-dialog-body')!.innerHTML = `<div class="certificate-preview-image"><img src="${c.preview}" alt="Original ${escape(c.title)} certificate for Rajashekar Reddy"></div><div class="certificate-preview-meta"><div><h2 id="certificate-dialog-title">${escape(c.title)}</h2><p>${escape(c.issuer)} · ${escape(c.type)}${c.date ? ` · ${escape(c.date)}` : ''}</p></div><div class="certificate-original-links"><a href="${c.file}" target="_blank" rel="noopener noreferrer">Open original ${c.file.endsWith('.pdf') ? 'PDF' : 'image'} ↗</a><a href="${c.file}" download>Download ↓</a></div></div>`;
    document.querySelector<HTMLButtonElement>('#certificate-previous')!.disabled = current === 0;
    document.querySelector<HTMLButtonElement>('#certificate-next')!.disabled = current === sequence.length - 1;
  };
  document.querySelectorAll<HTMLButtonElement>('[data-credential]').forEach(button => button.addEventListener('click', () => {
    const filter = document.querySelector<HTMLElement>('[data-credential-filter][aria-pressed="true"]')!.dataset.credentialFilter;
    sequence = credentials.filter(c => filter === 'all' || c.group === filter);
    current = sequence.findIndex(c => c.id === button.dataset.credential);
    render(); document.body.classList.add('dialog-open'); dialog.showModal(); dialog.scrollTop = 0;
  }));
  const advance = (direction: number) => { const next = current + direction; if (next < 0 || next >= sequence.length) return; current = next; render(); };
  document.querySelector('#certificate-previous')!.addEventListener('click', () => advance(-1));
  document.querySelector('#certificate-next')!.addEventListener('click', () => advance(1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); advance(event.key === 'ArrowRight' ? 1 : -1); }
  });
  document.querySelectorAll<HTMLButtonElement>('[data-credential-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-credential-filter]').forEach(node => { node.classList.toggle('active', node === button); node.setAttribute('aria-pressed', String(node === button)); });
    let count = 0;
    document.querySelectorAll<HTMLElement>('[data-credential-group]').forEach(card => { card.hidden = button.dataset.credentialFilter !== 'all' && card.dataset.credentialGroup !== button.dataset.credentialFilter; if (!card.hidden) count++; });
    document.querySelector('#certificate-count')!.textContent = `${count} ${count === 1 ? 'record' : 'records'}`;
  }));
  document.querySelector<HTMLInputElement>('#repo-search')!.addEventListener('input', event => {
    const query = (event.target as HTMLInputElement).value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll<HTMLElement>('[data-repo]').forEach(repo => { repo.hidden = !repo.dataset.repo!.includes(query); if (!repo.hidden) count++; });
    document.querySelector('#repo-count')!.textContent = `${count} ${count === 1 ? 'repository' : 'repositories'}`;
    document.querySelector<HTMLElement>('#repo-empty')!.hidden = count > 0;
  });
}
