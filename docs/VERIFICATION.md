# Local verification — 8 October 2026

The sections below record successive revisions. The latest ten-project and compact-certificate revision supersedes earlier selections and thumbnail galleries.

## Passed

- `npm run build`: TypeScript strict checking and Vite production build.
- Built site served at `http://127.0.0.1:4174/` and inspected in Chromium through the Codex in-app browser.
- Responsive views at 320, 390, 768, and 1440 CSS pixels. A 320px heading overflow was found and fixed; final document width was 305px inside a 320px viewport with its scrollbar.
- Live WebGL canvas, all three shape selections, and play/pause state updates.
- Project filters: AI/security shows NIDA and Lattice; web tools shows Sun Aleka; all shows three projects.
- All three project dialogs display the correct case study and GitHub source link.
- Escape closes the project dialog and restores focus to its trigger. Mobile menu expands and closes after navigation.
- Contact dialog renders correctly on mobile. Empty form submission produces the native required-field message; name, email, and message fields accept input.
- All five certificate PDFs return HTTP 200 with `application/pdf`; both supplied project screenshots return HTTP 200 with `image/webp`.
- Generative complexity updates, new seed generation, and successful SVG download. The generated file was saved to Downloads during browser verification.
- Browser's reduced-motion preference was honored: ticker animation was `none`, and sculpture motion started paused.
- Browser console had no captured warnings or errors in the inspected session.

## Evidence

- `verification/desktop.jpg`
- `verification/mobile.jpg`
- `verification/mobile-320.jpg`

## Boundary

This verifies the local portfolio, not the featured projects' production readiness. No deployment, award submission, credential registry verification, cross-browser certification, Lighthouse audit, or external mail delivery was performed. The contact form opens a local email draft; no test message was sent. The WebGL-unavailable fallback is implemented but was not forced during browser testing. Pointer and keyboard rotation handlers were reviewed; shape and animation controls were exercised in the browser.

The Windows sandbox restricted package networking, localhost HTTP checks, and Vite's real-path resolution. The necessary installs, build, server, and read-only HTTP checks succeeded using approved escalated shell execution.

## Interaction upgrade — 8 October 2026

- Strict TypeScript and production build passed after the final artwork refinement.
- Words mode reveals its phrase field and updates pressed states and artwork; Lines mode remains the default.
- Switching back to Lines hides the phrase field. Final browser inspection captured no console warnings or errors.
- Phrase edits, keyboard complexity adjustment, new seeds, and SVG download were exercised in the browser.
- A phrase containing `<script>` and `&` rendered as text, with zero script elements. Its downloaded SVG parsed successfully as XML.
- Empty phrases fall back to the default text. Maximum complexity produces 18 word contours; their exported geometry remains inside the frame.
- Upgraded layouts checked at 320, 390, 768, and 1440 CSS pixels. A 3px tablet sculpture overflow was corrected; final inspected widths have no horizontal overflow.
- Mobile menu closes after playground navigation. Reduced-motion styling keeps project transforms off and displays all about-text words at full contrast.
- The browser's active reduced-motion preference prevented exercising the magnetic, hover-tilt, hover-sculpture, and spatial scroll effects. Their handlers and guards were reviewed; active animation behavior remains unverified in this browser session.
- Evidence: `verification/upgrade-playground.jpg` and `verification/upgrade-mobile.jpg`.

No new dependency, deployment, or external message was introduced.

## Kinetic identity and five-project revision — 8 October 2026

- Final strict TypeScript and production build passed. No animation-library dependency was added.
- The first-visit system preference initializes reduced motion. The new Motion control explicitly enabled full motion in this browser, overriding the previous testing limitation.
- Full motion: ticker and seal had active animation names; chrome rotation changed visibly between captures. Motion off stopped the ticker/seal and paused the sculpture; project transform became `none`.
- Site motion and theme choices survived reload. Both light and dark reading palettes were inspected.
- Reversible reveals: the hero left view and became hidden; project cards left view and regained `in-view` and full opacity when returning to Work. No one-shot unobserve remains.
- Trusted pointer movement produced active NIDA card tilt, a non-identity transform matrix, and spotlight coordinates. Pointer exit reset it. The contact button's magnetic offsets were also observed.
- A browser wheel action moved the work section by approximately 150px, matching the new event cap. Code bounds wheel scaling to 65%, excludes small pixel deltas, modifier gestures, nested scroll containers, form controls, and dialogs. Those exclusion branches were reviewed rather than separately exercised.
- All five projects appear. Security shows NIDA/Lattice; Web tools shows Sun Aleka/Dhana Studio; AI agents shows Aradhana. All restores five.
- New Dhana Studio and Aradhana dialogs each contain three implemented features, the correct public repository link, and explicit incomplete integration boundaries. Escape dismissal was checked on desktop and mobile.
- Responsive layouts checked at 320, 390, 768, 1024, and 1440 CSS pixels with full motion enabled. No document overflow was measured. The 320px mobile menu closed after project navigation; the case-study dialog fit its viewport.
- Final inspected browser logs contained no captured warnings or errors.
- Evidence: `verification/motion-dark.jpg`, `verification/motion-mobile-320.jpg`, and `verification/five-projects.jpg`.

This verifies the portfolio locally. Featured application tests, databases, payment gateways, AI providers, and deployment were not re-executed as part of this revision. Their source and historical release records informed the displayed boundaries.

## GitHub review and certificate gallery — final revision

- Strict TypeScript and Vite production build passed after the final gallery correction and repository metadata refinement.
- GitHub metadata reviewed for 20 public repositories; 13 available READMEs and seven selected recursive source trees reviewed. Retrieved evidence is saved in `docs/research/`. This is not a runtime audit of all 20 projects.
- The featured five are NIDA, Lattice/Cryptonite, Sun Aleka, Swiftkart, and AuraRoute. Filters return two security projects, one web tool, one data project, and one AI agent; All restores five.
- Swiftkart and AuraRoute dialogs show the correct public source links, implemented features, and limitations. Power BI, models, provider credentials, and inference were not run.
- Searchable repository shelf contains all 20 source links. Swiftkart and Lean searches each returned one repository; an unmatched query showed the empty state; clearing restored 20.
- All 15 certificate thumbnails loaded with nonzero natural dimensions. All 30 original/preview assets returned HTTP 200 and the correct PDF/JPEG/WebP content types.
- Certificate categories returned six participation records, six courses, one internship, and two job simulations. All restored 15.
- Full certificate preview, Next/Previous, arrow-key paging, disabled boundary buttons, and filtered one-item paging were checked. Escape closed the dialog and restored focus to its preview trigger.
- Original AMD certificate downloaded successfully as `amd-act-ii.pdf` through the browser.
- Portrait-thumbnail cropping was found and fixed. All first-row images now match their parent bounds and use contain fitting; the full AMD certificate was visually inspected on mobile.
- Responsive gallery/navigation checked at 320, 390, 768, 900, 1024, and 1440 CSS pixels. Document width never exceeded its client width. The 320px menu closed after Certificates navigation; the preview dialog fit inside the viewport.
- Light and dark gallery palettes inspected. Final browser logs captured no warnings or errors.
- Evidence: `verification/certificates-gallery.jpg`, `verification/certificates-dark.jpg`, `verification/certificate-preview.jpg`, and `verification/certificate-mobile-320.jpg`.

Participation records are not presented as wins. Certificate contents were inspected, but external issuer registries were not verified. The portfolio remains a local static preview; no deployment or external message was performed.

## Ten projects and compact certificates — latest revision

- Final strict TypeScript and Vite production build passed.
- Ten project cards display unique artwork and case studies. All ten dialogs were opened; each returned its matching title, source URL, artwork/screenshot, and three implementation features. Escape dismissal worked.
- Project filters return three security projects, four web tools, one data project, and two AI agents. All restores ten. Repository featured labels derive from the project list, avoiding a separate stale five-project list.
- Fifteen records appear as compact rows in editorial priority order. No certificate thumbnails remain inside the section; actual images are displayed on click in the dialog.
- Native pointer hover revealed the AMD brief. An initial expanding brief caused moving click targets; this was corrected to an absolute floating brief. All fifteen rows were subsequently clicked and opened their corresponding certificate dialogs successfully.
- Keyboard focus also reveals briefs; Next follows the same priority order, with AMD then Bharatiya Antariksh. Escape dismissal and original links remain available.
- Certificate filters return six participations, six courses, one internship, and two simulations. All restores fifteen.
- Responsive layouts inspected at 320, 390, 768, 1024, and 1440 CSS pixels. No horizontal document overflow measured. The Dhana Studio card and case-study dialog were inspected at 320px.
- Touch/no-hover CSS exposes briefs directly; this branch was reviewed but not emulated as a touch device. The viewport tests change screen dimensions, not input hardware.
- Evidence: `verification/certificates-compact-hover.jpg` and `verification/ten-projects.jpg`.

Portfolio behavior was tested locally. Source application tests, payment/database acceptance, telephony, and model providers were not executed. Historical local release checks are identified as historical, and local/public source differences are stated in the relevant case studies.

## Searchable HTML and deployment preparation — 8 October 2026

- Strict TypeScript and the final Vite/prerender build passed using Node.js 24.19.0.
- A simulated production build with a reserved example origin generated eleven sitemap URLs, canonical metadata, indexable robots directives, parseable JSON-LD, and ten standalone case-study HTML pages without JavaScript modules. The optional Google verification token appeared in the output.
- The final local build was restored to noindex with an empty sitemap; no example domain or test verification token is configured in source.
- Homepage browser regression inspection found ten project cards and fifteen certificate triggers. The theme toggle still switched both palettes after the shared-markup refactor.
- The NIDA Read case study link navigated to its standalone page. The screenshot loaded, full author identity and implementation/status sections were present, and no module script was required. Desktop 1440px and mobile 320px layouts had no horizontal overflow.
- Evidence: `verification/searchable-case-study.png`. Verification artifacts are excluded from Git.
- Vercel configuration and step-by-step deployment/Search Console instructions were added. Hosted deployment, Google verification, indexing, and ranking have not been performed or verified.
