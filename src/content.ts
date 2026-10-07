import credentialRecords from './credentials.json';
export { default as githubRepos } from './github-repos.json';
// Public details supplied by the portfolio owner.
export const profile = {
  name: 'Rajashekar',
  fullName: 'Danda Rajashekar Reddy',
  role: '3rd-year B.Tech student',
  location: 'Hyderabad, India',
  email: 'rajashekarreddy99668@gmail.com',
  github: 'https://github.com/rxp017',
  linkedin: 'https://www.linkedin.com/in/rajashekar-reddy-danda/',
  instagram: 'https://www.instagram.com/_rxp_017/',
};

export interface Project {
  id: string; title: string; category: string; number: string;
  headline: string; description: string; tags: string[]; theme: string;
  problem: string; approach: string; status: string; repo: string;
  screenshot: string; screenshotAlt: string; label: string;
  group: 'security' | 'tools' | 'ai' | 'data'; coverTitle: string; coverCaption: string;
  outcome: string; delivered: string[];
}

// Descriptions grounded in the local project READMEs and public repository list.
// They describe the projects; they do not imply production certification.
export const projects: Project[] = [
  {
    id: 'signal', title: 'NIDA', category: 'Machine learning & security', number: '01',
    headline: 'Less noise. More understanding.',
    description: 'A network intrusion detection prototype that turns saved connection records into an explainable review queue. Two interfaces make the same evidence readable for different audiences.',
    tags: ['Python', 'FastAPI', 'XGBoost', 'TreeSHAP'], theme: 'signal',
    problem: 'A classifier can catch attacks and still overwhelm an analyst with false alarms. Finding a useful signal means making the tradeoff visible.',
    approach: 'XGBoost classification and Isolation Forest anomaly scoring feed a selective review policy. Per-flow TreeSHAP evidence and separate Understand / Technical views make the decisions inspectable.',
    status: 'Benchmark-replay prototype using UNSW-NB15. It does not capture live packets, block traffic, or prove zero-day detection. Project screenshot supplied from the local repository.',
    repo: 'https://github.com/rxp017/Network_intrusion_detection_agent', screenshot: '/projects/nida.webp', screenshotAlt: 'NIDA Understand mode showing the review queue and explanation interface', label: 'BENCHMARK PROTOTYPE',
    group: 'security', coverTitle: 'NIDA', coverCaption: 'SIGNAL / EVIDENCE / ACTION', outcome: 'Explainable review queue + two presentation modes',
    delivered: ['XGBoost and anomaly scores from saved connection records', 'Per-flow TreeSHAP evidence and a selective review queue', 'Understand / Technical interfaces and session decision export'],
  },
  {
    id: 'form', title: 'Lattice / Cryptonite', category: 'Cryptography & developer tools', number: '02',
    headline: 'Make the invisible inspectable.',
    description: 'A cryptography inventory and migration scanner. File-backed findings become a component map, a prioritized checklist, and an exportable report.',
    tags: ['TypeScript', 'React', 'React Flow', 'Post-quantum crypto'], theme: 'form',
    problem: 'Planning a post-quantum transition starts with knowing where cryptography exists. Weak hints and direct evidence need to be clearly distinguished.',
    approach: 'The scanner reads source files, configuration, direct dependencies, and PEM certificates. Findings carry paths, lines, and confidence labels. A separate sandbox demonstrates established classical, post-quantum, and hybrid primitives.',
    status: 'Static inventory and local demonstration. A scan or passing sandbox does not prove quantum safety, production interoperability, or certification. Hosted CI is not claimed as verified.',
    repo: 'https://github.com/rxp017/Cryptonite', screenshot: '/projects/lattice.webp', screenshotAlt: 'Lattice crypto migration scanner showing severity, mechanisms, and component charts', label: 'CRYPTO MIGRATION TOOL',
    group: 'security', coverTitle: 'lattice', coverCaption: 'MAKE THE INVISIBLE INSPECTABLE.', outcome: 'File-backed inventory + migration report',
    delivered: ['Source, dependency, configuration, and PEM certificate inventory', 'Component map with file-line evidence and confidence labels', 'Migration report and established cryptographic provider sandbox'],
  },
  {
    id: 'orbit', title: 'Sun Aleka', category: 'Interactive planning & visualization', number: '03',
    headline: 'A better way to follow the sun.',
    description: 'A browser-based solar planner for road journeys, photography, property orientation, and outdoor events. Everyday questions, answered through solar geometry.',
    tags: ['React', 'SunCalc', 'Leaflet', 'Calendar exports'], theme: 'orbit',
    problem: 'Solar position is technical information. Choosing a less sunny seat, planning golden hour, or exploring a facade needs a practical answer first.',
    approach: 'A task-first interface puts the main answer ahead of optional maps and precise controls. Solar calculations run locally, with saved plans, CSV reports, and importable calendars. Maps and routing use online services.',
    status: 'A modeled planning tool. Solar exposure is not a measurement of heat, glare, or UV. Weather, terrain, and obstructions are not modeled; routing requires an external service.',
    repo: 'https://github.com/rxp017/sun_aleka', screenshot: '', screenshotAlt: '', label: 'SOLAR PLANNING TOOL',
    group: 'tools', coverTitle: 'FOLLOW\nTHE SUN.', coverCaption: 'SOLAR GEOMETRY. EVERYDAY POSSIBILITIES.', outcome: 'Four planning modes + saved plans and calendar exports',
    delivered: ['Journey seat, property, photography, and event planning modes', 'Solar geometry, editable parameters, and local saved workspaces', 'CSV and calendar exports with visible model boundaries'],
  },
  {
    id: 'analytics', title: 'Swiftkart', category: 'Data analytics & business intelligence', number: '04',
    headline: 'Make the numbers tell a useful story.',
    description: 'A Power BI report project exploring quick-commerce sales, customers, products, delivery, and city performance. An editable semantic model turns generated sample data into a connected analytical story.',
    tags: ['Power BI', 'DAX', 'Python', 'Star schema'], theme: 'studio',
    problem: 'Sales totals alone hide the relationships between customers, products, store operations, and delivery. A report needs clear questions and consistent calculations.',
    approach: 'Separate report pages answer business questions using a date/customer/product/store star schema. DAX measures cover sales, profit, delivery, and year-over-year comparisons; a seeded Python generator makes the sample dataset reproducible.',
    status: 'GitHub report definitions, semantic model, DAX measures, and generator source reviewed. Data is synthetic, not real company performance. The README references PBIX/PDF previews that were absent from the inspected public tree; Power BI runtime behavior was not re-tested here.',
    repo: 'https://github.com/rxp017/swiftkart', screenshot: '', screenshotAlt: '', label: 'POWER BI REPORT PROJECT',
    group: 'data', coverTitle: 'numbers.\nwith meaning.', coverCaption: 'SALES / CUSTOMERS / OPERATIONS.', outcome: 'Editable report model + reproducible sample-data generator',
    delivered: ['Power BI report-page and semantic-model definitions', 'DAX calculations for sales, profit, delivery, and comparisons', 'Seeded Python data generator and portable source-path setup'],
  },
  {
    id: 'route', title: 'AuraRoute', category: 'Hybrid AI routing & inference', number: '05',
    headline: 'The right model for the right question.',
    description: 'An AMD hackathon agent that routes tasks between a local GGUF model and configured remote models. Intent categories and confidence thresholds decide when a task should stay local or escalate.',
    tags: ['Python', 'llama.cpp', 'GGUF', 'OpenAI-compatible API'], theme: 'astro',
    problem: 'Sending every task to a remote model wastes resources. Using a small local model for every task can sacrifice reliability. Routing makes that tradeoff explicit.',
    approach: 'A category router sends high-compute tasks directly to remote models. Other tasks try local inference and escalate when the response fails its confidence gate. Remote attempts have timeouts and model fallbacks; optional debug logs record the route and remote token usage.',
    status: 'Hackathon prototype. GitHub agent.py, Docker entrypoint, local judge, and sample input/output are present. Models, provider credentials, live inference, and accuracy were not re-tested here. The AMD event completion certificate is displayed in the certificate gallery.',
    repo: 'https://github.com/rxp017/amd-hackathon-auraroute', screenshot: '', screenshotAlt: '', label: 'AMD HACKATHON AGENT',
    group: 'ai', coverTitle: 'less compute.\nmore intent.', coverCaption: 'LOCAL WHEN POSSIBLE. REMOTE WHEN NEEDED.', outcome: 'Intent router + local confidence gate and remote fallback',
    delivered: ['Category-based local versus remote task routing', 'Local GGUF inference, confidence thresholds, and remote fallbacks', 'JSON task runner, sample outputs, local judge, and debug routing logs'],
  },
  {
    id: 'truth', title: 'TruthForge', category: 'Evidence review & AI safety', number: '06',
    headline: 'Question the answer. Inspect the evidence.',
    description: 'A specification-review experiment that puts findings, evidence references, and suggested corrections beside an answer. The local revision makes limited rule coverage explicit instead of treating a clean scan as proof of safety.',
    tags: ['Next.js', 'FastAPI', 'Python', 'Evidence review'], theme: 'verify',
    problem: 'A confident answer can hide unsupported assumptions. Review tools need to expose their evidence and admit when their checks are incomplete.',
    approach: 'The local API compares a specification and answer against configured pattern checks, retrieves matching bundled text, and returns an inspectable verdict. Suggested transformations are rechecked and remain subject to human review.',
    status: 'Local review prototype. The public repository describes a Gemini-based architecture; the inspected local release contains deterministic verification and correction endpoints. Bundled standards are illustrative, not authoritative legal sources. No compliance certification, hallucination-free guarantee, or live model verification is claimed.',
    repo: 'https://github.com/rxp017/truthforge-gemini', screenshot: '', screenshotAlt: '', label: 'EVIDENCE REVIEW PROTOTYPE',
    group: 'security', coverTitle: 'trust less.\ninspect more.', coverCaption: 'QUESTION / CHECK / RECONSIDER.', outcome: 'Inspectable findings + explicit insufficient-evidence verdicts',
    delivered: ['Specification and answer validation with configured rule checks', 'Evidence references and an insufficient-evidence verdict', 'Suggested text transformations with a second verification pass'],
  },
  {
    id: 'studio', title: 'Dhana Studio', category: 'Commerce & product experience', number: '07',
    headline: 'A storefront with a studio mindset.',
    description: 'A fashion-commerce project connecting product discovery, cart choices, authenticated checkout, and store administration. A local release revision adds server-side order reservation and payment reconciliation boundaries.',
    tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Razorpay integration'], theme: 'studio',
    problem: 'A storefront needs more than attractive product cards. Stock, repeated checkout requests, and uncertain payment responses must be handled consistently.',
    approach: 'Product and order administration sits alongside a customer storefront. The local release reserves stock transactionally, reuses checkout request keys, and keeps ambiguous gateway attempts pending for reconciliation.',
    status: 'Commerce prototype. Storefront, administration, checkout source, and local release documentation reviewed. Full browser/database checkout acceptance and real payment-provider behavior remain unverified. Seed products and ratings are demonstration content; no live sales are claimed.',
    repo: 'https://github.com/rxp017/Dhana_studio_e-commerce', screenshot: '', screenshotAlt: '', label: 'COMMERCE PROTOTYPE',
    group: 'tools', coverTitle: 'wear your\npoint of view.', coverCaption: 'DISCOVER / CHOOSE / MAKE IT YOURS.', outcome: 'Storefront + product administration and checkout source',
    delivered: ['Product browsing, cart choices, and customer storefront', 'Product, order, and store-settings administration', 'Local checkout reservation, request deduplication, and gateway integration source'],
  },
  {
    id: 'share', title: 'HITAM Resource Share', category: 'Campus marketplace & exchange', number: '08',
    headline: 'Useful things deserve another chapter.',
    description: 'A campus marketplace for buying, selling, borrowing, and renting physical items. Student membership, listing discovery, and explicit exchange records connect resources with the people who need them.',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'], theme: 'market',
    problem: 'Campus exchanges often disappear into chat threads. Availability, item condition, payment proof, and handoff expectations need a shared record.',
    approach: 'The local app separates membership gates, listing/media operations, and exchange requests. Supabase-backed commands handle request transitions; private proof workflows keep payment evidence out of public listings.',
    status: 'Implemented campus-preview source, not a completed public marketplace. App routes, listing APIs, exchange RPC calls, and migrations were inspected. Execution status and demo handover disagree about verification. Chat, notifications, feedback, and QR handoff are deferred; live database and payment-proof privacy were not re-tested.',
    repo: 'https://github.com/rxp017/Resource_share', screenshot: '', screenshotAlt: '', label: 'CAMPUS MARKETPLACE PREVIEW',
    group: 'tools', coverTitle: 'less unused.\nmore useful.', coverCaption: 'ONE CAMPUS. MORE POSSIBILITIES.', outcome: 'Membership gates + listing and exchange-request workflows',
    delivered: ['Campus membership gates and responsive app routes', 'Listing creation, media handling, filtering, and discovery APIs', 'Sale, loan, and rental request commands with version and request-key checks'],
  },
  {
    id: 'astro', title: 'Aradhana / AstroAgent', category: 'Conversational AI & celestial computation', number: '09',
    headline: 'A quieter space for questions.',
    description: 'A conversational interface combining celestial chart calculations with an AI reflection flow. A tactile frontend presents chart information and streamed conversation as a single experience.',
    tags: ['React', 'FastAPI', 'LangGraph', 'PyEphem'], theme: 'astro',
    problem: 'A conversational experience becomes hard to follow when calculations, tool activity, and generated interpretation blend together.',
    approach: 'A Python chart engine validates time and location inputs and calculates celestial positions. A graph routes chart requests through tool execution before synthesis; the frontend consumes streamed response events.',
    status: 'Conversational experiment. Chart engine, graph, API, and local release records reviewed. Frontend browser acceptance and external AI providers remain unverified. Astrological interpretations are for reflection and entertainment, not scientific predictions or professional advice.',
    repo: 'https://github.com/rxp017/AstroAgent', screenshot: '', screenshotAlt: '', label: 'CONVERSATIONAL EXPERIMENT',
    group: 'ai', coverTitle: 'a little space\nfor reflection.', coverCaption: 'CELESTIAL MATH / HUMAN QUESTIONS.', outcome: 'Chart computation + routed, streamed conversation source',
    delivered: ['Timezone-aware chart inputs and celestial position calculations', 'Graph-based intent, chart-tool, and synthesis routing', 'Streaming chat API and a tactile React interface'],
  },
  {
    id: 'voice', title: 'OmniCall', category: 'Voice workflows & academic operations', number: '10',
    headline: 'Make every broadcast intentional.',
    description: 'An academic attendance-broadcast project with roster import, recipient filtering, and downloadable results. The local release revision adds authenticated preview, exact-roster confirmation, and persistent job tracking.',
    tags: ['FastAPI', 'Python', 'SQLite', 'Twilio integration'], theme: 'voice',
    problem: 'A roster upload should not silently trigger a broadcast. Operators need to inspect recipients, confirm the exact input, and track the result.',
    approach: 'The local release validates CSV/XLSX rosters, previews attendance-based recipients, and binds submission to a confirmation digest. Background jobs retain progress and results; simulation is the default.',
    status: 'Local broadcast simulation. The GitHub V1 source and hardened local release are different revisions. Authentication, roster preview, confirmation, job persistence, and export source reviewed. Real Twilio calls and translation providers were not tested, and no calls were placed.',
    repo: 'https://github.com/rxp017/OmniCall-V1', screenshot: '', screenshotAlt: '', label: 'BROADCAST SIMULATION',
    group: 'tools', coverTitle: 'clear intent.\nclear signals.', coverCaption: 'PREVIEW / CONFIRM / FOLLOW THROUGH.', outcome: 'Roster preview + confirmed jobs and downloadable results',
    delivered: ['Validated CSV/XLSX import and attendance-based recipient preview', 'Authenticated submission tied to the exact roster digest', 'Persistent simulation jobs, status tracking, and result downloads'],
  },
];

// Editorial priority for this student's technical portfolio, not an issuer rating.
const credentialHighlights: Record<string, { priority: number; brief: string }> = {
  'amd-act-ii': { priority: 1, brief: 'Completed AMD Developer Hackathon ACT II and submitted a solution. AuraRoute is featured in the project showcase.' },
  'bharatiya-antariksh': { priority: 2, brief: 'Participation and idea submission in the ISRO-presented Bharatiya Antariksh Hackathon 2026, powered by Hack2skill.' },
  'codealpha-full-stack': { priority: 3, brief: 'Completed a virtual Full Stack Development internship with CodeAlpha during July–August 2026.' },
  'novara-2026': { priority: 4, brief: 'Participated in the 24-hour innovation sprint at KLH University, Bachupally, on 7–8 March 2026.' },
  'hack-with-hyderabad': { priority: 5, brief: 'Participation record from Hack With Hyderabad, organized by Hack With India.' },
  'anthropic-api': { priority: 6, brief: 'Completed Claude with the Anthropic API, a course focused on building applications with Claude.' },
  'anthropic-mcp': { priority: 7, brief: 'Completed Introduction to Model Context Protocol, covering the protocol used to connect AI applications with tools and context.' },
  'anthropic-claude-code': { priority: 8, brief: 'Completed Claude Code in Action, focused on using Claude Code in development workflows.' },
  'anthropic-agent-skills': { priority: 9, brief: 'Completed Introduction to Agent Skills, focused on reusable skills for AI agents.' },
  'h2o-ai-agent': { priority: 10, brief: 'Completed the H2O.ai course Create Your Own AI Agent with h2oGPTe in March 2026.' },
  'ai-ml-mastery': { priority: 11, brief: 'Completed the AI ML Mastery course on Unstop.' },
  'aws-forage': { priority: 12, brief: 'Completed the AWS Solutions Architecture job simulation on Forage. This is a simulation completion, not an AWS professional certification.' },
  'ea-forage': { priority: 13, brief: 'Completed the EA Software Engineering job simulation on Forage in January 2026.' },
  'quizoff-2026': { priority: 14, brief: 'Participated in QuizOff 2026, an AI quiz by CampusCrew through Unstop on 19 July 2026.' },
  'lcat-2026': { priority: 15, brief: 'Participated in the Labmentix Common Aptitude Test on 30 September 2026.' },
};
export const credentials = credentialRecords.map(record => ({ ...record, ...credentialHighlights[record.id] })).sort((a, b) => a.priority - b.priority);
