import { profile, projects, credentials } from './content';
import { signalArt, formArt, orbitArt, analyticsArt, routingArt, studioArt, astroArt, evidenceArt, exchangeArt, voiceArt, identityMark } from './art';
import { certificateGallery, certificateDialog, repositoryShelf } from './gallery';
import { projectPath } from './paths';

export const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const star = identityMark;
export const art: Record<string, string> = { signal: signalArt(), form: formArt(), orbit: orbitArt(), analytics: analyticsArt(), route: routingArt(), truth: evidenceArt(), studio: studioArt(), share: exchangeArt(), astro: astroArt(), voice: voiceArt() };
export const escape = (text: string) => text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const portfolioMarkup = `
  <a href="#main" class="skip-link">Skip to content</a>
  <div class="scroll-progress" aria-hidden="true"></div>
  <header class="site-header">
    <a class="wordmark" href="#" aria-label="${escape(profile.name)} home">${star}<span>${escape(profile.name)}<span class="wordmark-dot">.</span></span></a>
    <span class="header-note">Independent mind.<br>Infinite possibilities.</span>
    <div class="site-controls"><button id="theme-toggle" class="preference-toggle" aria-label="Switch to dark theme" aria-pressed="false"></button><button id="site-motion-toggle" class="preference-toggle" aria-label="Enable site animations" aria-pressed="false"></button></div>
    <button class="menu-toggle" aria-expanded="false" aria-controls="navigation">Menu <span>+</span></button>
    <nav id="navigation" aria-label="Main navigation">
      <a href="#work">Work <sup>${String(projects.length).padStart(2, '0')}</sup></a><a href="#about">About</a><a href="#credentials">Certificates <sup>${credentials.length}</sup></a><a href="#playground">Playground</a>
      <button class="contact-trigger nav-contact">Let’s talk ${arrow}</button>
    </nav>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-meta"><span><i class="status-dot"></i> A PERSONAL EXPLORATION</span><span>PORTFOLIO — VOL. 2026</span></div>
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow">${escape(profile.role)} / ${escape(profile.location)}</div>
          <h1 id="hero-title">Code.<br>Curiosity.<br><em>Character.</em></h1>
          <div class="hero-intro"><span class="tiny-cross">+</span><p>Exploring AI, security, and the web.<br>Building useful tools. Asking better questions.<br>Making every detail count.</p></div>
          <a class="pill-button" href="#work">Explore the work <span class="button-icon">↘</span></a>
        </div>
        <div class="sculpture-stage">
          <div class="kinetic-orbit" aria-hidden="true"><svg viewBox="0 0 500 500"><ellipse cx="250" cy="250" rx="232" ry="172" transform="rotate(-28 250 250)"/><circle cx="250" cy="250" r="215" stroke-dasharray="2 15"/><circle class="orbital-dot" cx="250" cy="35" r="7"/></svg></div>
          <div class="orbit-seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="seal-path" d="M60 13a47 47 0 1 1 0 94a47 47 0 1 1 0-94"/></defs><text><textPath href="#seal-path">DANDA RAJASHEKAR REDDY · ALWAYS IN ORBIT · </textPath></text></svg><span>R↗</span></div>
          <div class="stage-index">FIG. 001 — AN EXERCISE IN CURIOSITY</div>
          <div class="stage-guides" aria-hidden="true"><span>+</span><span>+</span><span>+</span><span>+</span></div>
          <div class="sculpture-fallback" aria-hidden="true"><svg viewBox="0 0 500 500"><defs><linearGradient id="chrome"><stop stop-color="#fdfdf8"/><stop offset=".25" stop-color="#777d78"/><stop offset=".5" stop-color="#e3e6dd"/><stop offset=".7" stop-color="#363d36"/><stop offset="1" stop-color="#f17447"/></linearGradient></defs><g fill="none" stroke="url(#chrome)" stroke-width="42"><ellipse cx="250" cy="250" rx="120" ry="160" transform="rotate(-35 250 250)"/><ellipse cx="250" cy="250" rx="120" ry="160" transform="rotate(35 250 250)"/></g></svg></div>
          <div id="sculpture" tabindex="0" role="img" aria-label="Interactive chrome sculpture. Drag to rotate, or use the arrow keys."></div>
          <div class="sculpture-shadow" aria-hidden="true"></div>
          <span class="orbit-label">A thought,<br><em>taking shape.</em></span>
          <div class="sculpture-toolbar"><span class="drag-hint">↔ DRAG TO DISCOVER</span><div class="shape-options" aria-label="Sculpture shape"><button data-shape="0" class="active" aria-pressed="true">01</button><button data-shape="1" aria-pressed="false">02</button><button data-shape="2" aria-pressed="false">03</button></div><button id="motion-toggle" aria-label="Pause sculpture animation" aria-pressed="false">Ⅱ</button></div>
        </div>
      </div>
      <div class="hero-bottom"><a href="#credentials">15 CERTIFICATES & PARTICIPATIONS <span>↗</span></a><a href="#work">SCROLL TO EXPLORE <span>↓</span></a></div>
    </section>
    <div class="ticker" aria-hidden="true"><div>LESS ORDINARY ${star} MORE INTENTION ${star} A LITTLE EXPERIMENTAL ${star} ALWAYS HUMAN ${star} LESS ORDINARY ${star} MORE INTENTION ${star} A LITTLE EXPERIMENTAL ${star} ALWAYS HUMAN ${star}</div></div>
    <section class="work section-pad" id="work" aria-labelledby="work-title">
      <div class="section-top"><span class="eyebrow">01 / SELECTED WORK</span><span class="section-note">Different challenges. Same curiosity.</span></div>
      <div class="section-heading"><h2 id="work-title">Ten ideas.<br>Built to <em>be useful.</em></h2><div class="filters" aria-label="Filter projects"><button data-filter="all" class="active" aria-pressed="true">All work <sup>${String(projects.length).padStart(2, '0')}</sup></button><button data-filter="security" aria-pressed="false">Security</button><button data-filter="tools" aria-pressed="false">Web tools</button><button data-filter="data" aria-pressed="false">Data</button><button data-filter="ai" aria-pressed="false">AI agents</button></div></div>
      <div class="project-grid">
        ${projects.map(project => `<article class="project-card project-${project.theme} reveal" data-category="${project.group}">
          <button class="project-visual" data-project="${project.id}" aria-label="Explore ${escape(project.title)}">
            <span class="art-top"><span>${project.number} / ${escape(project.category.toUpperCase())}</span><span>${escape(project.label)}</span></span>
            <span class="art-title">${escape(project.coverTitle).replace(/\n/g, '<br>')}</span>
            <span class="project-art">${art[project.id]}</span><span class="project-open">${arrow}</span>
            <span class="art-bottom">${escape(project.coverCaption)}</span>
          </button>
          <div class="project-caption"><div><h3><button data-project="${project.id}">${escape(project.title)}</button></h3><p>${escape(project.category)}</p></div><span>${project.number} — 2026</span></div>
          <p class="project-proof"><span aria-hidden="true">↳</span>${escape(project.outcome)}</p><a class="project-read-more" href="${projectPath(project.title)}">Read case study <span aria-hidden="true">↗</span></a>
        </article>`).join('')}
      </div>
      <div class="work-end"><p class="work-footnote"><span class="status-dot"></span> Real projects. Thoughtful experiments. Still evolving.</p><a href="${profile.github}?tab=repositories" target="_blank" rel="noopener noreferrer" class="text-link">More on GitHub ${arrow}</a></div>
      ${repositoryShelf}
    </section>
    <section class="about section-pad" id="about" aria-labelledby="about-title">
      <div class="section-top"><span class="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span><span class="section-note">A work in progress. Just like the best ideas.</span></div>
      <div class="about-grid"><div class="about-art reveal"><div class="about-monogram">r<span>.</span></div><span class="about-star">${star}</span><div class="about-stamp">A MIND THAT<br>DOESN’T SIT STILL.</div><span class="about-coordinate">CODE + CRAFT + CURIOSITY</span></div>
        <div class="about-copy reveal"><h2 id="about-title">Serious about craft.<br><em>Curious about everything.</em></h2><p class="about-lead">I’m ${escape(profile.fullName)} — a third-year B.Tech student with a habit of turning questions into projects.</p><p>I’m exploring machine learning, cybersecurity, and full-stack development. My work moves between explainable models, useful interfaces, and experiments that make the web feel a little more human.</p><div class="education"><span class="eyebrow">CURRENT CHAPTER</span><p>B.Tech · Computer Science & Engineering</p><span>HITAM, Hyderabad · 2024–2028</span></div><div class="capabilities"><div><span>01</span><h3>AI, with evidence.</h3><p>Python, XGBoost, and explainable models.</p></div><div><span>02</span><h3>Tools, with purpose.</h3><p>React, TypeScript, and FastAPI.</p></div><div><span>03</span><h3>Curiosity, in motion.</h3><p>Creative code and thoughtful interactions.</p></div></div></div>
      </div>
    </section>
    <section class="credentials section-pad" id="credentials" aria-labelledby="credentials-title"><div class="section-top"><span class="eyebrow">03 / CERTIFICATES & PARTICIPATIONS</span><span class="section-note">Proof of learning. Proof of showing up.</span></div>${certificateGallery}</section>
    <section class="playground section-pad" id="playground" aria-labelledby="playground-title">
      <div class="section-top"><span class="eyebrow">04 / NO BRIEF. JUST CURIOSITY.</span><span class="section-note"><i class="status-dot"></i> LIVE EXPERIMENT</span></div>
      <div class="playground-grid">
        <div class="playground-copy">
          <h2 id="playground-title">The happy<br><em>accident machine.</em></h2>
          <p>A little code. A little chaos.<br>Make a shape. Or let your words become one.</p>
          <div class="playground-controls">
            <div class="art-modes" aria-label="Artwork style"><button data-art-mode="lines" aria-pressed="true" class="active">Lines <span>〰</span></button><button data-art-mode="words" aria-pressed="false">Words <span>Aa</span></button></div>
            <div class="word-input-wrap" hidden><label for="art-phrase">YOUR WORDS</label><input id="art-phrase" type="text" maxlength="64" autocomplete="off" value="Code. Curiosity. Character." placeholder="Leave a little of yourself here."></div>
            <label for="complexity">COMPLEXITY <output id="complexity-output">36</output></label>
            <input id="complexity" type="range" min="12" max="72" value="36">
            <div class="play-buttons"><button id="new-seed" class="pill-button">Make something new <span>↻</span></button><button id="save-art" class="save-art" aria-label="Download artwork as SVG">↓</button></div>
          </div>
          <span class="play-caption">GO ON. SEE WHAT HAPPENS.</span>
        </div>
        <div class="generative-frame"><div class="generative-header"><span id="art-mode-label">EXPERIMENT / LINES</span><span id="seed-label">SEED: 042</span></div><div id="generative-art" role="img" aria-label="Original generative line artwork"></div><div class="generative-footer"><span>ORDER, MEET POSSIBILITY.</span>${star}</div></div>
      </div>
    </section>
    <section class="contact section-pad" id="contact" aria-labelledby="contact-title"><div class="section-top"><span class="eyebrow">05 / SOMETHING GOOD STARTS HERE</span><span class="section-note">Ideas welcome.</span></div><div class="contact-heading"><h2 id="contact-title">Have a good<br><em>feeling?</em></h2><button class="contact-trigger big-contact" aria-label="Start a conversation">${arrow}</button></div><div class="contact-bottom"><p>Let’s make something<br>worth paying attention to.</p><button class="contact-trigger text-link">Start a conversation ${arrow}</button></div><div class="contact-links"><a href="mailto:${profile.email}">${profile.email}</a><div><a href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="${profile.instagram}" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div></div></section>
  </main>
  <footer><a class="wordmark" href="#">${star}<span>${escape(profile.name)}.</span></a><span>© 2026 · MADE WITH INTENTION</span><a href="#">BACK TO TOP ↑</a></footer>
  ${certificateDialog}
  <dialog id="project-dialog" aria-labelledby="dialog-title"><div class="dialog-head"><span class="eyebrow">A CLOSER LOOK</span><button class="dialog-close" aria-label="Close project">×</button></div><div id="project-dialog-body"></div></dialog>
  <dialog id="contact-dialog" aria-labelledby="contact-dialog-title"><div class="dialog-head"><span class="eyebrow">LET’S MAKE SOMETHING</span><button class="dialog-close" aria-label="Close contact">×</button></div><h2 id="contact-dialog-title">It starts with<br><em>a hello.</em></h2><p>${profile.email ? 'Tell me what you have in mind. This will open your email app.' : 'Direct contact details are being added. Create and save your inquiry below.'}</p><div class="email-row"><a href="mailto:${profile.email}">${profile.email}</a><button id="copy-email">Copy email</button></div><form id="contact-form"><label>Your name<input name="name" autocomplete="name" required maxlength="100" placeholder="What should I call you?"></label><label>Your email<input type="email" name="email" autocomplete="email" required maxlength="200" placeholder="you@example.com"></label><label>What’s on your mind?<textarea name="message" required minlength="10" maxlength="4000" rows="3" placeholder="An idea, a collaboration, or just a hello…"></textarea></label><button class="pill-button" type="submit">${profile.email ? 'Open email app' : 'Download inquiry'} ${arrow}</button><p id="contact-status" role="status"></p></form></dialog>
  <div class="toast" role="status"></div>
`;

