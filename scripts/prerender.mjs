import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer, loadEnv } from 'vite';

// Build ordinary HTML for search engines and visitors without JavaScript.
// The interactive homepage uses the same markup, not a crawler-only version.
const environment = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const configuredOrigin = environment.SITE_URL || (environment.VERCEL_PROJECT_PRODUCTION_URL ? `https://${environment.VERCEL_PROJECT_PRODUCTION_URL}` : '');
let origin = '';
if (configuredOrigin) {
  const parsed = new URL(configuredOrigin);
  if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('SITE_URL must be a public http(s) origin without credentials, paths, queries, or fragments.');
  }
  origin = parsed.origin;
}
if (environment.VERCEL_ENV === 'production' && (!origin || !origin.startsWith('https://'))) {
  throw new Error('Production SEO requires a valid HTTPS SITE_URL or VERCEL_PROJECT_PRODUCTION_URL.');
}
const indexable = Boolean(origin) && (!environment.VERCEL_ENV || environment.VERCEL_ENV === 'production');
const server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
try {
  const [{ portfolioMarkup, art, escape }, { profile, projects }, { projectPath }] = await Promise.all([
    server.ssrLoadModule('/src/markup.ts'), server.ssrLoadModule('/src/content.ts'), server.ssrLoadModule('/src/paths.ts'),
  ]);
  const shell = await readFile('dist/index.html', 'utf8');
  if (!shell.includes('<div id="app"></div>')) throw new Error('Vite HTML shell changed; cannot insert prerendered content.');
  const person = { '@type': 'Person', name: profile.fullName, jobTitle: 'B.Tech Computer Science student', affiliation: { '@type': 'EducationalOrganization', name: 'HITAM' }, sameAs: [profile.github, profile.linkedin, profile.instagram], knowsAbout: ['Machine learning', 'Cybersecurity', 'Full-stack web development', 'Python', 'React', 'TypeScript', 'FastAPI', 'Power BI', 'DAX'], ...(origin ? { url: `${origin}/`, '@id': `${origin}/#person` } : {}) };
  const jsonLd = value => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, '\\u003c')}</script>`;
  const verificationTag = environment.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${escape(environment.GOOGLE_SITE_VERIFICATION)}">` : '';
  const addMetadata = (html, path, schema) => html.replace('</head>', `${origin ? `<link rel="canonical" href="${escape(origin + path)}"><meta property="og:url" content="${escape(origin + path)}">` : ''}<meta name="robots" content="${indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow'}">${verificationTag}${jsonLd(schema)}</head>`);
  const homeSchema = { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person, ...(origin ? { url: `${origin}/` } : {}) };
  await writeFile('dist/index.html', addMetadata(shell.replace('<div id="app"></div>', `<div id="app">${portfolioMarkup}</div>`), '/', homeSchema));

  const urls = ['/'];
  for (const project of projects) {
    const path = projectPath(project.title);
    urls.push(path);
    const title = `${project.title} | ${project.category} — ${profile.fullName}`;
    const summary = `${project.headline} ${project.description}`;
    let head = shell.match(/<head>([\s\S]*?)<\/head>/)[1];
    head = head.replace(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/g, '').replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, '');
    head = head.replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`).replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(summary)}$2`).replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escape(title)}$2`).replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escape(summary)}$2`);
    const others = projects.filter(item => item.id !== project.id).map(item => `<a href="${projectPath(item.title)}">${escape(item.title)} ↗</a>`).join('');
    const body = `<a class="skip-link" href="#case-study">Skip to case study</a><header class="site-header project-page-header"><a class="wordmark" href="/">Rajashekar<span class="wordmark-dot">.</span></a><a class="text-link" href="/#work">← All ten projects</a></header><main class="project-page" id="case-study"><article><span class="eyebrow">${escape(project.number)} / ${escape(project.category)} · ${escape(project.label)}</span><h1>${escape(project.title)}</h1><p class="case-headline">${escape(project.headline)}</p><p class="project-page-author">A project by <a href="/">${escape(profile.fullName)}</a> · Hyderabad, India</p><div class="case-art project-${project.theme}">${project.screenshot ? `<img src="${project.screenshot}" alt="${escape(project.screenshotAlt)}">` : art[project.id]}</div><p>${escape(project.description)}</p><div class="case-tags">${project.tags.map(tag => `<span>${escape(tag)}</span>`).join('')}</div><div class="case-details"><section><h2>The question</h2><p>${escape(project.problem)}</p></section><section><h2>The approach</h2><p>${escape(project.approach)}</p></section></div><section class="case-delivered"><h2>Implemented in the source</h2><ul>${project.delivered.map(item => `<li>${escape(item)}</li>`).join('')}</ul></section><section class="project-page-status"><h2>Project status</h2><p>${escape(project.status)}</p></section><div class="project-page-actions"><a class="pill-button" href="${project.repo}" target="_blank" rel="noopener noreferrer">Explore GitHub source ↗</a><a class="text-link" href="mailto:${profile.email}">Contact Rajashekar ↗</a></div></article><nav class="project-page-related" aria-label="More projects"><h2>Keep exploring.</h2>${others}</nav></main><footer><a class="wordmark" href="/">Rajashekar.</a><span>© 2026 · MADE WITH INTENTION</span><a href="/#credentials">Certificates ↗</a></footer>`;
    const schema = { '@context': 'https://schema.org', '@type': 'TechArticle', headline: `${project.title}: ${project.headline}`, description: project.description, author: person, about: project.tags, ...(origin ? { url: origin + path, mainEntityOfPage: origin + path } : {}) };
    const html = addMetadata(`<!doctype html><html lang="en" data-theme="light" data-motion="reduced"><head>${head}</head><body>${body}</body></html>`, path, schema);
    const destination = join('dist', path.slice(1));
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, 'index.html'), html);
  }
  await writeFile('dist/robots.txt', indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexable ? urls.map(path => `<url><loc>${escape(origin + path)}</loc></url>`).join('') : ''}</urlset>\n`);
  await writeFile('dist/404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found — Rajashekar</title></head><body><main><h1>Page not found.</h1><p><a href="/">Return to Rajashekar’s portfolio</a></p></main></body></html>`);
  console.log(`Prerendered homepage and ${projects.length} case studies. ${indexable ? 'Production sitemap and canonical URLs generated.' : 'Local/preview build is noindex.'}`);
} finally {
  await server.close();
}
