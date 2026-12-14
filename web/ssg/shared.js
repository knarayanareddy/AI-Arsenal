// web/ssg/shared.js — SSG constants and helpers extracted from vite.config.ts
// so node --test can import them (plain ESM, no TypeScript).

/** Canonical deploy URL (GitHub Pages project site). */
export const SITE = 'https://knarayanareddy.github.io/AI-Arsenal';

/** Content-Security-Policy for every generated page (review P1:
 * CSP meta). 'unsafe-inline' covers the theme bootstrap + SSG inline
 * scripts/styles; everything else is same-origin only. */
export const CSP_META = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'; frame-src 'none'; manifest-src 'self'" />`;


/** Inline styles for the pre-hydration static article on entry pages.
 *  Independent of the Tailwind purge so it always applies, and dark-mode
 *  aware so no-JS crawlers and readers get a finished page. */
export const SSG_ARTICLE_CSS = `
  .ssg-entry { max-width: 46rem; margin: 0 auto; padding: 2.5rem 1.25rem 4rem;
    font-family: 'Funnel Sans', Inter, system-ui, sans-serif; color: #111827; line-height: 1.7; font-size: 16px; }
  .ssg-entry h1 { font-family: 'Funnel Display', 'Funnel Sans', system-ui, sans-serif;
    font-size: 2rem; font-weight: 700; line-height: 1.2; margin: 0 0 .5rem; }
  .ssg-entry h2 { font-size: 1.3rem; font-weight: 600; margin: 2rem 0 .6rem; }
  .ssg-entry h3, .ssg-entry h4 { font-size: 1.05rem; font-weight: 600; margin: 1.4rem 0 .4rem; }
  .ssg-entry .ssg-lede { color: #4b5563; font-size: 1.05rem; margin: 0 0 1.5rem; }
  .ssg-entry a { color: #0369a1; }
  .ssg-entry pre { background: #f4f5f7; border: 1px solid rgba(0,0,0,.08); border-radius: 8px;
    padding: .9rem 1rem; overflow-x: auto; font-size: 13px; line-height: 1.6; }
  .ssg-entry code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: .9em; }
  .ssg-entry :not(pre) > code { background: #f4f5f7; padding: .1em .35em; border-radius: 4px; }
  .ssg-entry blockquote { border-left: 3px solid #00bbff; margin: 1rem 0; padding: .2rem 0 .2rem 1rem; color: #4b5563; }
  .ssg-entry table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: 14px; }
  .ssg-entry th, .ssg-entry td { border: 1px solid rgba(0,0,0,.1); padding: .45rem .6rem; text-align: left; }
  .ssg-entry th { background: #f4f5f7; }
  .ssg-entry img { max-width: 100%; height: auto; }
  .ssg-entry ul, .ssg-entry ol { padding-left: 1.4rem; }
  .ssg-entry li { margin: .3rem 0; }
  .ssg-entry .ssg-list { list-style: none; padding: 0; }
  .ssg-entry .ssg-list li { margin: .55rem 0; font-size: 14.5px; }
  .ssg-entry .ssg-list a { font-weight: 600; text-decoration: none; }
  .ssg-entry .ssg-list a:hover { text-decoration: underline; }
  .dark .ssg-entry { color: #e5e7eb; }
  .dark .ssg-entry .ssg-lede { color: #9ca3af; }
  .dark .ssg-entry a { color: #38bdf8; }
  .dark .ssg-entry pre, .dark .ssg-entry :not(pre) > code { background: #15161d; border-color: rgba(255,255,255,.08); }
  .dark .ssg-entry th { background: #15161d; }
  .dark .ssg-entry th, .dark .ssg-entry td { border-color: rgba(255,255,255,.12); }
  .dark .ssg-entry blockquote { color: #9ca3af; }
  @media (prefers-color-scheme: dark) {
    html:not(.light) .ssg-entry { color: #e5e7eb; }
    html:not(.light) .ssg-entry .ssg-lede { color: #9ca3af; }
  }
`;


/** Shared page styles for generated comparison / radar / status pages. */
export const SITE_PAGE_CSS = `
    :root { --page:#ffffff; --surface:#ffffff; --field:#f4f5f7; --line:rgba(0,0,0,.08);
      --ink:#111827; --ink-2:#4b5563; --ink-3:#71717a; --accent:#0369a1; --accent-solid:#00bbff; }
    .dark { --page:#08080a; --surface:#0e0f14; --field:#15161d; --line:rgba(255,255,255,.1);
      --ink:#e5e7eb; --ink-2:#9ca3af; --ink-3:#8b98ae; --accent:#38bdf8; }
    @media (prefers-color-scheme: dark) {
      html:not(.light) { --page:#08080a; --surface:#0e0f14; --field:#15161d; --line:rgba(255,255,255,.1);
        --ink:#e5e7eb; --ink-2:#9ca3af; --ink-3:#8b98ae; --accent:#38bdf8; }
    }
    * { box-sizing: border-box; }
    body { margin:0; background:var(--page); color:var(--ink);
      font-family:'Funnel Sans',Inter,system-ui,sans-serif; font-size:15px; line-height:1.65; }
    .ap-header { border-bottom:1px solid var(--line); padding:.8rem 1.25rem;
      display:flex; align-items:center; gap:.75rem; background:var(--surface); }
    .ap-home { font-weight:700; font-family:'Funnel Display','Funnel Sans',sans-serif;
      color:var(--ink); text-decoration:none; letter-spacing:-.01em; }
    .ap-home:hover { color:var(--accent); }
    .ap-header .ap-tag { font-size:12px; font-family:'JetBrains Mono',ui-monospace,monospace;
      color:var(--ink-3); }
    main { max-width:56rem; margin:0 auto; padding:2rem 1.25rem 4rem; }
    .ap-crumb { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:12px;
      text-transform:uppercase; letter-spacing:.08em; color:var(--ink-3); margin:0 0 .4rem; }
    h1 { font-family:'Funnel Display','Funnel Sans',sans-serif; font-size:1.9rem;
      font-weight:700; line-height:1.2; margin:0 0 .6rem; }
    .ap-lede { color:var(--ink-2); margin:0 0 .6rem; max-width:44rem; }
    .ap-self-note { font-size:13px; color:var(--ink-3); margin:0 0 1.5rem; }
    .ap-self-note a { color:var(--accent); }
    table { border-collapse:collapse; width:100%; font-size:14px; background:var(--surface);
      border:1px solid var(--line); border-radius:10px; overflow:hidden; }
    th, td { border-bottom:1px solid var(--line); padding:.55rem .75rem; text-align:left; }
    th { background:var(--field); font-size:12px; text-transform:uppercase;
      letter-spacing:.05em; color:var(--ink-2); font-family:'JetBrains Mono',ui-monospace,monospace; }
    tr.ap-self td { background:color-mix(in srgb, var(--accent-solid) 8%, transparent); }
    td a, .ap-card a { color:var(--accent); text-decoration:none; font-weight:600; }
    td a:hover, .ap-card a:hover { text-decoration:underline; }
    .ap-badge { font-size:11px; font-family:'JetBrains Mono',ui-monospace,monospace;
      background:var(--field); color:var(--ink-2); border:1px solid var(--line);
      border-radius:99px; padding:.1rem .45rem; font-weight:600; margin-left:.35rem; }
    .ap-cards { display:grid; gap:1rem; margin-top:2rem; }
    .ap-card { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:1rem 1.15rem; }
    .ap-card h2 { font-size:1rem; margin:0 0 .35rem; font-family:'Funnel Sans',sans-serif; }
    .ap-card p { margin:0; color:var(--ink-2); font-size:14px; }
    footer { max-width:56rem; margin:0 auto; padding:0 1.25rem 2.5rem; color:var(--ink-3);
      font-size:12px; font-family:'JetBrains Mono',ui-monospace,monospace; }
    footer a { color:var(--ink-3); }
    table { display:block; overflow-x:auto; }
`;

/**
 * /alternatives/{id}/ pages (review roadmap: "Auto-generate
 * /alternatives/{id} ... highest-intent search pages" and "sitemap").
 * Standalone, dependency-free HTML: a comparison table of the entry against
 * every alternatives id that resolves in the data layer, plus per-alternative
 * summaries. Runs after entryPageSsg so dist/data is present.
 */

export const escapeHtml = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
