// web/ssg/stack-page.js — the interactive /stack/ builder (P2: stack
// builder). Generates dist/stack/index.html: a vanilla-JS page that scores
// architectures, tools and projects against the visitor's filters and shows
// WHY each item matched (the match reasons are part of the contract — a
// list without reasons is just another browse page).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SITE_PAGE_CSS, escapeHtml } from './shared.js';
import { sitePage } from './site-pages.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '..');

const MAX_TAGS = 14;
const MAX_RESULTS = 24;

export function stackPageSsg({ collections, distDir = path.resolve(webRoot, 'dist') } = {}) {
  return {
    name: 'stack-page-ssg',
    closeBundle() {
      const readJson = (name) => {
        const f = path.join(distDir, 'data', name);
        return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
      };
      const itemsOf = (json) => (Array.isArray(json) ? json : json?.items) || [];
      const slim = (i, fields) => {
        const out = {};
        for (const [key, pick] of Object.entries(fields)) {
          const v = pick(i);
          if (v !== undefined && v !== null && v !== '') out[key] = v;
        }
        return out;
      };

      const architectures = itemsOf(readJson('architectures.json')).map((i) =>
        slim(i, {
          id: (x) => x.id,
          title: (x) => x.title || x.name || x.id,
          category: (x) => x.category,
          summary: (x) => String(x.summary || x.description || '').slice(0, 180),
          tags: (x) => (Array.isArray(x.tags) ? x.tags.slice(0, 8) : []),
          confidence: (x) => x.confidence,
          why: (x) => String((x.key_factors || [])[0] || '').slice(0, 160),
        })
      );
      const tools = itemsOf(readJson('tools.json')).map((i) =>
        slim(i, {
          id: (x) => x.id,
          name: (x) => x.name || x.id,
          description: (x) => String(x.description || x.summary || '').slice(0, 160),
          tags: (x) => (Array.isArray(x.tags) ? x.tags.slice(0, 8) : []),
          cost_model: (x) => x.cost_model,
          maturity: (x) => x.maturity,
        })
      );
      const projects = itemsOf(readJson('projects.json')).map((i) =>
        slim(i, {
          id: (x) => x.id,
          name: (x) => x.name || x.id,
          description: (x) => String(x.description || x.summary || '').slice(0, 160),
          tags: (x) => (Array.isArray(x.tags) ? x.tags.slice(0, 8) : []),
          maturity: (x) => x.maturity,
          cost_model: (x) => x.cost_model,
          license: (x) => x.license,
        })
      );

      // Tag chips: the most common tags across tools+projects (stable order
      // by frequency, then alphabetically) so the palette stays honest about
      // what the catalogue actually covers.
      const freq = new Map();
      for (const i of [...tools, ...projects]) {
        for (const t of i.tags || []) freq.set(t, (freq.get(t) || 0) + 1);
      }
      const tags = [...freq.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, MAX_TAGS)
        .map(([t]) => t);

      const categories = [...new Set(architectures.map((a) => a.category).filter(Boolean))].sort();
      const costs = [...new Set([...tools, ...projects].map((i) => i.cost_model).filter(Boolean))].sort();
      const maturities = [...new Set([...tools, ...projects].map((i) => i.maturity).filter(Boolean))].sort();

      const data = JSON.stringify({ architectures, tools, projects, tags, categories, costs, maturities });
      const stats = readJson('stats.json') || {};

      const body = `
    <p class="ap-crumb">Stack builder</p>
    <h1>Build your stack</h1>
    <p class="ap-lede">Pick a decision area, tags, cost model and maturity — the catalogue's
      architectures, tools and projects are scored against your filters and every result shows
      <strong>why it matched</strong>. All scoring runs in your browser against the generated
      data layer; nothing leaves this page.</p>

    <section class="st-controls" aria-label="Stack filters">
      <label class="st-field">
        <span>Decision area</span>
        <select id="st-category">
          <option value="">Any decision area</option>
        </select>
      </label>
      <label class="st-field">
        <span>Cost model</span>
        <select id="st-cost">
          <option value="">Any cost model</option>
        </select>
      </label>
      <label class="st-field">
        <span>Maturity</span>
        <select id="st-maturity">
          <option value="">Any maturity</option>
        </select>
      </label>
      <div class="st-field">
        <span>Tags</span>
        <div id="st-tags" class="st-chips" role="group" aria-label="Filter by tag"></div>
      </div>
      <button id="st-reset" type="button" class="st-reset">Reset filters</button>
    </section>

    <p id="st-count" class="st-count" role="status" aria-live="polite"></p>

    <section aria-labelledby="st-arch-h">
      <h2 id="st-arch-h">Architecture patterns <span class="ap-badge" id="st-arch-n">0</span></h2>
      <div id="st-arch" class="st-grid"></div>
    </section>
    <section aria-labelledby="st-tools-h">
      <h2 id="st-tools-h">Tools <span class="ap-badge" id="st-tools-n">0</span></h2>
      <div id="st-tools" class="st-grid"></div>
    </section>
    <section aria-labelledby="st-projects-h">
      <h2 id="st-projects-h">Projects <span class="ap-badge" id="st-projects-n">0</span></h2>
      <div id="st-projects" class="st-grid"></div>
    </section>

    <script type="application/json" id="st-data">${data.replace(/</g, '\\u003c')}</script>
    <script>
(function () {
  var D = JSON.parse(document.getElementById('st-data').textContent);
  var state = { category: '', cost: '', maturity: '', tags: {} };

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function score(item, kind) {
    var reasons = [];
    var filtered = false;
    var s = 0;
    if (kind === 'arch') {
      if (state.category) {
        if (item.category === state.category) { s += 3; filtered = true; reasons.push('decision area: ' + item.category); }
        else return null;
      }
    } else {
      if (state.cost) {
        if (item.cost_model === state.cost) { s += 1; filtered = true; reasons.push('cost: ' + item.cost_model); }
        else return null;
      }
      if (state.maturity) {
        if (item.maturity === state.maturity) { s += 1; filtered = true; reasons.push('maturity: ' + item.maturity); }
        else return null;
      }
    }
    var active = Object.keys(state.tags);
    var hits = (item.tags || []).filter(function (t) { return state.tags[t]; });
    if (active.length) {
      if (!hits.length) return null;
      s += hits.length * 2;
      filtered = true;
      reasons.push('tags: ' + hits.join(', '));
    }
    if (kind === 'arch' && item.confidence) reasons.push('confidence: ' + item.confidence);
    if (kind !== 'arch' && item.license) reasons.push('license: ' + item.license);
    if (!reasons.length) reasons.push('no filters — catalogue order');
    return { score: s, reasons: reasons, filtered: filtered };
  }

  function card(item, kind, m) {
    var title = kind === 'arch' ? item.title : item.name;
    var link = kind === 'arch'
      ? 'architectures/' + encodeURIComponent(item.id) + '/'
      : (kind === 'tool' ? 'tools/' : 'projects/') + encodeURIComponent(item.id) + '/';
    var summary = kind === 'arch' ? item.summary : item.description;
    return '<article class="st-card">' +
      '<h3><a href="' + link + '">' + esc(title) + '</a></h3>' +
      (summary ? '<p>' + esc(summary) + '</p>' : '') +
      (kind === 'arch' && item.why ? '<p class="st-why">Deciding factor: ' + esc(item.why) + '</p>' : '') +
      (m.filtered
        ? '<p class="st-reason"><strong>Matched:</strong> ' + esc(m.reasons.join(' · ')) + '</p>'
        : '<p class="st-reason st-unfiltered">Catalogue order — no filters applied' + (m.reasons.length ? ' · ' + esc(m.reasons.join(' · ')) : '') + '</p>') +
      '</article>';
  }

  function render() {
    var sections = [
      { kind: 'arch', items: D.architectures, box: el('st-arch'), n: el('st-arch-n') },
      { kind: 'tool', items: D.tools, box: el('st-tools'), n: el('st-tools-n') },
      { kind: 'project', items: D.projects, box: el('st-projects'), n: el('st-projects-n') }
    ];
    var total = 0;
    sections.forEach(function (sec) {
      var scored = [];
      sec.items.forEach(function (item) {
        var m = score(item, sec.kind);
        if (m) scored.push({ item: item, m: m });
      });
      scored.sort(function (a, b) { return b.m.score - a.m.score; });
      var shown = scored.slice(0, ${MAX_RESULTS});
      total += scored.length;
      sec.n.textContent = String(scored.length);
      sec.box.innerHTML = shown.length
        ? shown.map(function (x) { return card(x.item, sec.kind, x.m); }).join('')
        : '<p class="st-empty">No matches — widen the filters.</p>';
    });
    var anyFilter = state.category || state.cost || state.maturity || Object.keys(state.tags).length;
    el('st-count').textContent = anyFilter
      ? total + ' matches for your filters (showing top ' + ${MAX_RESULTS} + ' per section).'
      : 'Showing the catalogue in order — pick filters to score it against your stack.';
  }

  function fillSelect(id, values, labelFn) {
    var sel = el(id);
    values.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v;
      o.textContent = labelFn ? labelFn(v) : v;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      state[id === 'st-category' ? 'category' : id === 'st-cost' ? 'cost' : 'maturity'] = sel.value;
      render();
    });
  }

  fillSelect('st-category', D.categories);
  fillSelect('st-cost', D.costs);
  fillSelect('st-maturity', D.maturities);

  var chipBox = el('st-tags');
  D.tags.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'st-chip';
    b.textContent = t;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      if (state.tags[t]) { delete state.tags[t]; b.setAttribute('aria-pressed', 'false'); b.classList.remove('on'); }
      else { state.tags[t] = true; b.setAttribute('aria-pressed', 'true'); b.classList.add('on'); }
      render();
    });
    chipBox.appendChild(b);
  });

  el('st-reset').addEventListener('click', function () {
    state = { category: '', cost: '', maturity: '', tags: {} };
    el('st-category').value = '';
    el('st-cost').value = '';
    el('st-maturity').value = '';
    Array.prototype.forEach.call(chipBox.children, function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.classList.remove('on');
    });
    render();
  });

  render();
})();
    </script>`;

      const extraCss = `
    .st-controls { display: grid; gap: .8rem; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); align-items: end;
      background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 1rem; margin: 1.25rem 0 .5rem; }
    .st-field { display: grid; gap: .35rem; font-size: 13px; color: var(--ink-2); }
    .st-field select { height: 2rem; padding: 0 .5rem; border-radius: 8px; background: var(--field);
      border: 1px solid var(--line); color: var(--ink); font-size: 13px; }
    .st-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
    .st-chip { background: var(--field); border: 1px solid var(--line); border-radius: 999px; padding: .25rem .65rem;
      font-size: 12.5px; color: var(--ink); cursor: pointer; }
    .st-chip.on { background: var(--accent-solid); border-color: var(--accent-solid); color: #04222f; font-weight: 600; }
    .st-reset { height: 2rem; padding: 0 .8rem; border-radius: 8px; background: transparent; border: 1px solid var(--line);
      color: var(--ink-2); font-size: 13px; cursor: pointer; }
    .st-reset:hover { border-color: var(--accent); color: var(--accent); }
    .st-count { font-size: 13.5px; color: var(--ink-2); margin: .6rem 0 1rem; }
    .st-grid { display: grid; gap: .9rem; grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr)); }
    .st-card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: .9rem 1rem; }
    .st-card h3 { margin: 0 0 .35rem; font-size: 15px; }
    .st-card h3 a { color: var(--ink); text-decoration: none; }
    .st-card h3 a:hover { color: var(--accent); }
    .st-card p { margin: .25rem 0; font-size: 13.5px; color: var(--ink-2); line-height: 1.45; }
    .st-why { font-size: 12.5px !important; font-style: italic; }
    .st-reason { font-size: 12.5px !important; color: var(--ink-3) !important; }
    .st-reason strong { color: var(--accent); font-weight: 600; }
    .st-empty { color: var(--ink-3); font-size: 14px; grid-column: 1 / -1; }
    section h2 { font-size: 1.1rem; margin: 1.6rem 0 .6rem; display: flex; align-items: center; gap: .5rem; }
    .ap-badge { background: var(--field); border: 1px solid var(--line); border-radius: 999px; padding: .1rem .55rem;
      font-size: 12px; color: var(--ink-2); }
`;

      const html = sitePage({
        title: 'Stack Builder · AI Arsenal',
        desc: 'Score the catalogue\'s architectures, tools and projects against your decision area, tags, cost model and maturity — with match reasons.',
        canonical: `${SITE}/stack/`,
        pathLabel: '/stack/',
        body,
        extraCss,
      });

      const dir = path.join(distDir, 'stack');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), html);
      console.log(
        `[ssg] generated stack builder (${architectures.length} architectures, ${tools.length} tools, ${projects.length} projects inlined)`
      );
      void collections;
      void stats;
    },
  };
}
