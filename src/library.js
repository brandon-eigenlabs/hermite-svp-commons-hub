(() => {
'use strict';
const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/brandon-eigenlabs/hermite-svp-commons-hub';
const wiki = gh + '/blob/wiki-' + code + '/';
const raw = 'https://raw.githubusercontent.com/brandon-eigenlabs/hermite-svp-commons-hub/wiki-' + code + '/';
const sourceRepo = 'https://github.com/Layr-Labs/hermite-svp';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => /^(https:\/\/|#)/.test(url) ? '<a href="' + esc(url) + '"' + (url.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + '</a>' : esc(label);
const norm = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const tname = id => data.topics[id]?.title || id;
const tracksByDim = new Map(data.tracks.map(t => [t.dim, t]));
const minDim = data.summary.minDim ?? (data.tracks[0]?.dim || 2);
const maxDim = data.summary.maxDim ?? (data.tracks[data.tracks.length - 1]?.dim || 224);
const maxBestGamma = Math.max(...data.tracks.map(tr => tr.best_gamma || 0), 0);
const useLogScale = maxBestGamma > 50;
const trackSpanLabel = 'dim-' + minDim + '..' + maxDim;
const trackCountLabel = data.summary.tracks.toLocaleString('en-US') + '-track';
const fmtGamma = g => {
  if (g == null || !Number.isFinite(g)) return '—';
  if (g >= 1e6) return g.toExponential(2);
  if (g >= 1000) return g.toLocaleString('en-US', {maximumFractionDigits: 4});
  return String(g);
};
const fmtExactGamma = raw => {
  const s = String(raw ?? '—');
  return s.length > 36 ? s.slice(0, 18) + '…' + s.slice(-14) : s;
};

const index = new Map();
const rtype = r => ({s:'Submission', p:'Paper', c:'Concept', q:'Open lead', n:'Negative result', o:'Overview'}[r.kind]);
const record = (kind, id, fields, sub) => {
  const key = kind + '/' + id;
  const rec = {kind, key, ...fields, sub, concepts: fields.concepts || []};
  rec.search = norm([key, rtype(rec), fields.title, fields.id, fields.short_id, fields.track, fields.author, fields.summary, fields.mechanism, fields.hypothesis, fields.relevance, fields.venue, fields.authors, fields.gamma_exact, ...(fields.concepts || []).map(tname)].flat().filter(Boolean).join(' '));
  index.set(key, rec);
};

for (const s of data.submissions.slice().reverse()) {
  record('s', s.short_id, s, s.track + (s.on_frontier ? ' · ND' : ''));
}
for (const q of data.questions) record('q', q.id, q, q.state);
for (const n of data.negatives) record('n', n.id, n, n.role === 'guide' ? 'Index' : n.state);
for (const [id, c] of Object.entries(data.topics)) record('c', id, {...c, concepts: [id]}, 'Concept');
for (const p of data.papers.slice().sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))) record('p', p.id, p, String(p.year));
for (const o of data.overviews) record('o', o.id, o, 'Overview');

const records = Array.from(index.values());
const subByShort = new Map(data.submissions.map(s => [s.short_id, s]));

function resolveLocalLink(pathRaw, baseDir) {
  let clean = pathRaw.split('#')[0].split('?')[0];
  if (!clean) return '#home';
  if (clean.startsWith('../')) clean = clean.slice(3);
  else if (clean.startsWith('./')) clean = (baseDir ? baseDir + '/' : '') + clean.slice(2);
  else if (!clean.includes('/') && baseDir && clean.endsWith('.md') && clean !== 'README.md' && clean !== 'COMMONS.md') {
    clean = baseDir + '/' + clean;
  }
  if (clean === 'README.md') return '#home';
  if (clean === 'COMMONS.md') return '#o/commons-contract';
  if (clean === 'negatives/README.md') return '#n/index';
  if (clean.startsWith('papers/') && clean.endsWith('.md')) {
    const k = 'p/' + clean.slice(7, -3);
    if (index.has(k)) return '#' + k;
  }
  if (clean.startsWith('concepts/') && clean.endsWith('.md')) {
    const k = 'c/' + clean.slice(9, -3);
    if (index.has(k)) return '#' + k;
  }
  if (clean.startsWith('leads/') && clean.endsWith('.md')) {
    const k = 'q/' + clean.slice(6, -3);
    if (index.has(k)) return '#' + k;
  }
  if (clean.startsWith('negatives/') && clean.endsWith('.md')) {
    const k = 'n/' + clean.slice(10, -3);
    if (index.has(k)) return '#' + k;
  }
  if (clean.startsWith('submissions/') && clean.endsWith('.md')) {
    const k = 's/' + clean.slice(12, -3);
    if (index.has(k)) return '#' + k;
  }
  if (clean.startsWith('overview/') && clean.endsWith('.md')) {
    const k = 'o/' + clean.slice(9, -3);
    if (index.has(k)) return '#' + k;
  }
  return wiki + clean;
}

function renderInline(s, baseDir = '') {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_, lbl, u) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + lbl + '</a>');
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, lbl, p) => {
    const dest = resolveLocalLink(p, baseDir);
    if (dest.startsWith('#')) return '<a href="' + esc(dest) + '">' + lbl + '</a>';
    return '<a href="' + esc(dest) + '" target="_blank" rel="noopener noreferrer">' + lbl + '</a>';
  });
  return out;
}

function renderMd(md, baseDir = '') {
  if (!md) return '';
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let html = '', i = 0, firstH1Skipped = false;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.trim() === '---') { html += '<hr>'; i++; continue; }
    if (line.startsWith('```')) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++; }
      i++;
      html += '<pre><code>' + esc(buf.join('\n')) + '</code></pre>';
      continue;
    }
    const hm = line.match(/^(#{1,6})\s+(.*)$/);
    if (hm) {
      const lvl = hm[1].length;
      if (lvl === 1 && !firstH1Skipped) { firstH1Skipped = true; i++; continue; }
      html += '<h' + Math.min(lvl + 1, 5) + '>' + renderInline(hm[2], baseDir) + '</h' + Math.min(lvl + 1, 5) + '>';
      i++; continue;
    }
    if (line.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('>')) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      html += '<blockquote><p>' + renderInline(buf.join(' '), baseDir) + '</p></blockquote>';
      continue;
    }
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const splitRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(splitRow(lines[i])); i++; }
      html += '<table><thead><tr>' + headers.map(h => '<th>' + renderInline(h, baseDir) + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map(c => '<td>' + renderInline(c, baseDir) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      html += '<ul>' + items.map(it => '<li>' + renderInline(it, baseDir) + '</li>').join('') + '</ul>';
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      html += '<ol>' + items.map(it => '<li>' + renderInline(it, baseDir) + '</li>').join('') + '</ol>';
      continue;
    }
    const pbuf = [];
    while (i < lines.length && lines[i].trim() && lines[i].trim() !== '---' && !/^#{1,6}\s+/.test(lines[i]) && !lines[i].startsWith('```') && !lines[i].startsWith('>') && !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i])) {
      if (lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) break;
      pbuf.push(lines[i].trim());
      i++;
    }
    if (!pbuf.length) { pbuf.push(lines[i].trim()); i++; }
    html += '<p>' + renderInline(pbuf.join(' '), baseDir) + '</p>';
  }
  return html;
}

const cats = [
  ['', 'All records'],
  ['frontier', 'Frontier studies'],
  ['s', 'Milestone submissions'],
  ['p', 'Papers'],
  ['c', 'Concepts'],
  ['q', 'Open leads'],
  ['n', 'Negative results'],
  ['o', 'Overview & contract']
];
const option = ([v, n]) => '<option value="' + esc(v) + '">' + esc(n) + '</option>';
el('kind').innerHTML = cats.map(option).join('');
el('topic').innerHTML = [['', 'All concepts'], ...Object.entries(data.topics).map(([id, o]) => [id, o.title]).sort((a, b) => a[1].localeCompare(b[1]))].map(option).join('');

const countLabel = n => n + (n === 1 ? ' record' : ' records');
const active = () => location.hash.slice(1) || 'home';
const matches = (r, k, t, terms) =>
  (!k || r.kind === k || (k === 'frontier' && r.kind === 's' && r.on_frontier)) &&
  (!t || r.concepts.includes(t)) &&
  terms.every(term => r.search.includes(term));

function highlight(align = false) {
  const old = el('list').querySelector('[aria-current]');
  if (old) old.removeAttribute('aria-current');
  const r = index.get(active());
  if (!r) return;
  const a = el('result-' + r.key);
  if (a) {
    a.setAttribute('aria-current', 'page');
    if (align) a.scrollIntoView({block: 'nearest'});
  }
}

function filter() {
  const k = el('kind').value, t = el('topic').value, terms = norm(el('search').value).split(/\s+/).filter(Boolean);
  const hits = records.filter(r => matches(r, k, t, terms));
  if (terms.length === 1 && terms[0].length >= 4) {
    const key = terms[0];
    const rank = r => (r.short_id === key || r.id === key) ? 0 : (String(r.id || '').startsWith(key) ? 1 : 2);
    hits.sort((a, b) => rank(a) - rank(b));
  }
  el('count').textContent = countLabel(hits.length);
  el('list').innerHTML = hits.map(r =>
    '<a class="entry" id="result-' + esc(r.key) + '" href="#' + esc(r.key) + '">' +
    '<span class="meta"><span>' + esc(rtype(r)) + '</span><span>' + esc(r.sub) + '</span></span>' +
    '<strong>' + esc(r.title) + '</strong></a>'
  ).join('') || '<div class="empty">No matches. Try a shorter phrase, clear a filter, or press Reset.</div>';
  el('list').scrollTop = 0;
  highlight();
}

const mobile = matchMedia('(max-width:775px)');
function browse(open, focus = false) {
  const shown = open && mobile.matches;
  document.body.classList.toggle('open', shown);
  el('libraryBtn').setAttribute('aria-expanded', String(shown));
  el('libraryBtn').textContent = shown ? 'Close' : 'Browse';
  if (focus) el(open ? 'search' : 'article').focus({preventScroll: true});
}
function reset(kind = '') {
  el('search').value = '';
  el('topic').value = '';
  el('kind').value = kind;
  filter();
  browse(true, true);
}
el('clear').onclick = () => reset();
el('kind').onchange = el('topic').onchange = el('search').oninput = filter;
el('libraryBtn').onclick = () => browse(!document.body.classList.contains('open'), true);
mobile.addEventListener('change', () => browse(false));
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/' && !e.target.closest('input,select,textarea,[contenteditable]')) {
    e.preventDefault(); browse(true, true); el('search').select();
  }
  if (e.key === 'Escape' && document.body.classList.contains('open')) browse(false, true);
  if (e.key === 'Enter' && e.target === el('search')) el('list').querySelector('a')?.click();
});
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href^="#"]');
  if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  if (a.getAttribute('href') === '#article') { ev.preventDefault(); browse(false, true); return; }
  ev.preventDefault();
  const target = a.getAttribute('href');
  if (location.hash !== target) history.pushState(null, '', target);
  show();
});

const menu = items => items.length ? '<div class="menu">' + items.join('') + '</div>' : '';
const route = (url, title, desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const brief = r => r.kind === 's'
  ? r.short_id + ' · ' + r.track + (r.gamma_exact ? ' · gamma=' + r.gamma_exact : '') + ' · ' + r.promotion_status
  : r.kind === 'p' ? r.authors.slice(0, 3).join(', ') + (r.authors.length > 3 ? ' et al.' : '') + ' · ' + r.year
  : r.kind === 'q' ? r.state
  : r.kind === 'n' ? (r.role === 'guide' ? 'Negative results guide' : r.state)
  : r.kind === 'o' ? 'Overview' : 'Concept';
const routes = arr => menu(arr.filter(Boolean).map(r => route('#' + r.key, r.title, brief(r))));
const section = (title, list) => list.length ? '<h2>' + esc(title) + '</h2>' + routes(list) : '';
const pills = ids => ids && ids.length ? '<div class="pills">' + ids.map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(tname(id)) + '</a>').join('') + '</div>' : '';
const actions = arr => '<div class="actions">' + arr.join('') + '</div>';

function foot() {
  return '<footer class="foot">' +
    '<p><strong>Unsigned rendering:</strong> this standalone offline reader is generated from <code>wiki-' + esc(code) + '</code> and is not cryptographic evidence. Verify all signed statements directly against ' +
    link(gh + '/tree/edition-' + code, 'edition-' + code) + ' and ' + link(gh + '/tree/wiki-' + code, 'wiki-' + code) + '.</p>' +
    '<p>Research Commons synthesis for <code>' + esc(data.challenge) + '</code> (' + data.summary.tracks + ' tracked dimensions, ' + data.summary.accepted.toLocaleString('en-US') + ' accepted submissions, ' + data.memberCount + ' signed members, captured ' + esc(data.snapshot) + '). Verify against primary papers and ' + link(sourceRepo, 'Layr-Labs/hermite-svp') + '.</p>' +
    '<p>' + [
      link(gh + '/tree/wiki-' + code, 'Markdown wiki-' + code + ' ↗'),
      link(gh + '/tree/edition-' + code, 'Signed edition-' + code + ' ↗'),
      link(raw + 'data/frontier.json', 'Frontier JSON ↗'),
      link(raw + 'data/semantic-graph.jsonld', 'JSON-LD ↗'),
      link(raw + 'data/bibliography.bib', 'BibTeX ↗'),
      link(raw + 'inventory.json', 'Inventory ↗')
    ].join(' ') + '</p>' +
    '<details><summary>Verify this snapshot (edition ' + esc(code) + ')</summary>' +
    '<p>Every file embedded in this offline reader was hash-checked against both <code>wiki-' + esc(code) + '</code> and the signed <code>edition-' + esc(code) + '</code> approval statement. See ' + link('#o/commons-contract', 'COMMONS.md') + ' for the offline verification recipe.</p>' +
    '<p>Collection</p><p class="ident">' + esc(data.collection) + '</p>' +
    '<p>Edition</p><p class="ident">' + esc(data.digest) + '</p>' +
    '<p>Approval</p><p class="ident">' + esc(data.approval) + '</p>' +
    '<p>Inventory</p><p class="ident">' + esc(data.inventory) + '</p>' +
    '</details></footer>';
}

let activeDim = 64;

function plotBestGammaOverview() {
  const pane = el('drawing');
  if (!pane || !pane.clientWidth) return;
  const w = pane.clientWidth, h = w < 480 ? 235 : 265;
  const l = 58, r = w - 24, t = 22, b = h - 40;
  const valid = data.tracks.filter(tr => tr.best_gamma > 0);
  if (!valid.length) return;
  const xMin = minDim, xMax = maxDim;
  const maxG = Math.max(...valid.map(tr => tr.best_gamma), 14);
  const useLog = useLogScale;
  const yMaxLin = Math.ceil(maxG);
  const rawLog = Math.max(2, Math.ceil(Math.log10(maxG)));
  const logStep = rawLog > 10 ? 4 : (rawLog > 5 ? 2 : 1);
  const yMaxLog = Math.ceil(rawLog / logStep) * logStep;
  const sx = d => l + (r - l) * (d - xMin) / Math.max(1, xMax - xMin);
  const sy = g => useLog
    ? b - (Math.log10(Math.max(g, 1)) / yMaxLog) * (b - t)
    : b - Math.min(g, yMaxLin) / yMaxLin * (b - t);

  const svg = ['<svg viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="Best certified gamma across dim-' + xMin + ' through dim-' + xMax + (useLog ? ' on a log10 vertical scale' : '') + '. Lower is better.">'];
  if (useLog) {
    for (let e = 0; e <= yMaxLog; e += logStep) {
      const yPos = b - (e / yMaxLog) * (b - t);
      svg.push('<path d="M' + l + ' ' + yPos.toFixed(1) + 'H' + r + '" stroke="#28514e" stroke-width="1"/>');
      const lbl = e === 0 ? '1' : '10^' + e;
      svg.push('<text class="ytick" x="' + (l - 10) + '" y="' + (yPos + 4).toFixed(1) + '" text-anchor="end">' + lbl + '</text>');
    }
  } else {
    for (let y = 0; y <= yMaxLin; y += Math.max(2, Math.round(yMaxLin / 6))) {
      svg.push('<path d="M' + l + ' ' + sy(y) + 'H' + r + '" stroke="#28514e" stroke-width="1"/>');
      svg.push('<text class="ytick" x="' + (l - 10) + '" y="' + (sy(y) + 4) + '" text-anchor="end">' + y + '</text>');
    }
  }
  const xTicks = xMax > 256
    ? [2, 128, 256, 384, 512, 640, 768, 896, 1024].filter(x => x >= xMin && x <= xMax)
    : [2, 32, 64, 96, 128, 160, 192, 224].filter(x => x >= xMin && x <= xMax);
  for (const x of xTicks) {
    svg.push('<path d="M' + sx(x).toFixed(1) + ' ' + t + 'V' + b + '" stroke="#1d4443" stroke-width="1" stroke-dasharray="2 3"/>');
    svg.push('<text x="' + sx(x).toFixed(1) + '" y="' + (b + 17) + '" text-anchor="middle">d=' + x + '</text>');
  }
  svg.push('<text class="axis" x="' + ((l + r) / 2) + '" y="' + (h - 5) + '" text-anchor="middle">Tracked dimension n (' + trackSpanLabel + (useLog ? ', log10 gamma' : '') + ') — click a landmark to inspect its 3D Pareto frontier</text>');
  const pathD = valid.map((tr, idx) => (idx ? 'L' : 'M') + sx(tr.dim).toFixed(1) + ' ' + sy(tr.best_gamma).toFixed(1)).join(' ');
  svg.push('<path d="' + pathD + '" fill="none" stroke="#9fe4ba" stroke-width="2" stroke-linejoin="round"/>');
  const landmarks = xMax > 256
    ? [2, 8, 24, 64, 128, 224, 256, 384, 512, 768, 1024]
    : [2, 8, 24, 64, 128, 160, 192, 208, 224];
  const sampleMod = xMax > 256 ? 16 : 4;
  valid.forEach((tr, idx) => {
    const isLm = landmarks.includes(tr.dim);
    if (!isLm && tr.dim % sampleMod !== 0) return;
    const cx = sx(tr.dim), cy = sy(tr.best_gamma);
    svg.push('<a href="#frontier" data-dim="' + tr.dim + '" data-idx="' + idx + '" aria-label="dim-' + tr.dim + ' best gamma ' + fmtGamma(tr.best_gamma) + ' by ' + esc(tr.best_solver) + '">' +
      '<circle class="point' + (isLm ? ' landmark' : '') + '" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (isLm ? 5 : 3) + '"/>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="10" fill="transparent"/></a>');
  });
  svg.push('</svg>');
  pane.innerHTML = svg.join('');
  const peek = tr => {
    const study = subByShort.has(tr.best_short) ? link('#s/' + tr.best_short, tr.best_short) : '<code>' + esc(tr.best_short) + '</code>';
    const tieInfo = tr.exact_ties
      ? ', ' + tr.exact_ties + ' exact ' + (tr.exact_ties === 1 ? 'tie' : 'ties') + (data.summary.tieDeduplicated ? ' deduped' : ' present (pre-dedup)')
      : '';
    el('peek').innerHTML = '<strong>' + esc(tr.name) + '</strong> (' + tr.accepted + ' accepted, ' + tr.nd + ' non-dominated' + tieInfo + ') · best <code title="' + esc(tr.best_gamma_exact) + '">gamma = ' + esc(fmtExactGamma(tr.best_gamma_exact)) + '</code> (' + fmtGamma(tr.best_gamma) + ') by <strong>' + esc(tr.best_solver) + '</strong> · ' + study;
  };
  pane.querySelectorAll('a[data-dim]').forEach(a => {
    const tr = tracksByDim.get(Number(a.dataset.dim));
    if (!tr) return;
    a.onmouseenter = a.onfocus = () => peek(tr);
    a.onclick = () => { activeDim = tr.dim; };
  });
  peek(tracksByDim.get(128) || valid[0]);
}

function home() {
  const s = data.summary;
  const nav = [
    ['frontier', data.submissions.filter(x => x.on_frontier).length + ' frontier studies'],
    ['s', data.submissions.length + ' milestone records'],
    ['p', data.papers.length + ' papers'],
    ['c', Object.keys(data.topics).length + ' concepts'],
    ['q', data.questions.length + ' open leads'],
    ['n', data.negatives.length + ' negative pages']
  ];
  const holders = s.topHolders.slice(0, 8).map(h => '<tr><td><code>' + esc(h.solver) + '</code></td><td>' + h.nd.toLocaleString('en-US') + '</td><td>' + (s.nonDominated ? (100 * h.nd / s.nonDominated).toFixed(1) : '0.0') + '%</td></tr>').join('');
  const lmText = maxDim > 256
    ? 'dim-2, 8, 24, 64, 128, 224, 256, 384, 512, 768, 1024'
    : 'dim-2, 8, 24, 64, 128, 160, 192, 208, 224';
  const sampleText = (maxDim > 256 ? 'every sixteenth dimension' : 'every fourth dimension') + (useLogScale ? ' (log10 gamma vertical scale)' : '');
  const tieNote = s.tieDeduplicated
    ? 'Exact <code>(W, S, gamma)</code> ties are deduplicated under the <strong>first-submitter-wins</strong> rule (earliest <code>created_at</code>, deterministic tie-break by submission ID), trimming ' + s.rawNonDominated.toLocaleString('en-US') + ' raw non-dominated rows by ' + s.exactTieDuplicates.toLocaleString('en-US') + ' later exact-tie duplicates to <strong>' + s.nonDominated.toLocaleString('en-US') + ' unique Pareto points</strong>.'
    : 'Frontier counts reflect signed <code>data/frontier.json</code> (' + s.nonDominated.toLocaleString('en-US') + ' non-dominated rows, including ' + (s.exactTieDuplicates || 0).toLocaleString('en-US') + ' exact-metric ties before first-submitter-wins deduplication).';
  return '<div class="welcome"><div class="eyebrow">Research Commons · Edition ' + esc(code) + '</div>' +
    '<h1>Certified Hermite-SVP solvers on RV64IM &amp; Lean 4</h1>' +
    '<p class="lede">An independent Research Commons synthesis tracking formally verified 3D <code>(W, S, gamma)</code> Pareto frontiers for <code>' + esc(data.challenge) + '</code> across ' + s.tracks.toLocaleString('en-US') + ' tracked dimensions (<code>' + esc(trackSpanLabel) + '</code>), primary lattice-reduction literature, open leads, and measured dead ends.</p>' +
    '<div class="notice"><strong>Unsigned reader rendering:</strong> this GitHub Pages site is an unsigned convenience view built deterministically from verified <code>wiki-' + esc(code) + '</code> blobs. Use the signed store tag ' + link(gh + '/tree/edition-' + code, 'edition-' + code) + ' and matching ' + link(gh + '/tree/wiki-' + code, 'wiki-' + code) + ' as cryptographic evidence.</div></div>' +
    '<div class="navlinks">' + nav.map(([k, lbl]) => '<button data-kind="' + k + '">' + esc(lbl) + '</button>').join('') + '</div>' +
    '<section class="plate" aria-label="Best certified gamma across ' + esc(trackSpanLabel) + '"><div class="curveHeader"><div>' +
    '<div class="keynum">Live production capture (' + esc(data.snapshot) + ')</div>' +
    '<div class="num">' + s.accepted.toLocaleString('en-US') + ' <small>accepted · </small>' + s.nonDominated.toLocaleString('en-US') + ' <small>' + (s.tieDeduplicated ? 'unique Pareto · ' : 'Pareto · ') + '</small>' + s.solvers + ' <small>solvers</small></div></div>' +
    '<div class="tabs"><button id="openExplorer" type="button" aria-pressed="true">Inspect per-track 3D frontier →</button></div></div>' +
    '<div class="chart" id="drawing"></div><div id="peek"></div></section>' +
    '<p class="sidenote">Larger dots mark landmark dimensions (<code>' + lmText + '</code>); smaller dots sample ' + sampleText + '. All participants share identical point styling. Hover or focus any point to inspect its #1 certified <code>gamma</code> and submitter, or open the <a href="#frontier">' + esc(trackCountLabel) + ' frontier explorer</a>.</p>' +
    '<h2>Where to start</h2>' + menu([
      route('#frontier', 'Interactive ' + trackCountLabel + ' 3D (W, S, gamma) frontier explorer', 'Inspect exact rational gamma, worst-case cycles W, peak space S, and evaluator commits for every non-dominated submission across ' + trackSpanLabel + '.'),
      route('#o/01-frontier-chronicle', 'Frontier chronicle (Editions 001–' + code + ')', 'How copy baselines, exact Gauss/Pell descent, LLL, Blichfeldt Primal BKZ, SlideDual-132, Wave-14 5-Level BKZ-168, and Cohn-Elkies SOS reshaped the 3D frontier.'),
      route('#o/02-reproducing-this-campaign', 'How to reproduce this campaign', 'of_le restriction, shared per-family buildDir batching, looser-certificate corners, and multi-core Linux prover host pipelining.'),
      route('#c/rented-multicore-lean-docker-pipelining', 'Saturating a rented multi-core Linux prover host', 'Incremental host lake build, concurrent Docker verifier slots, and thread-pinned parallel LP synthesis.'),
      route('#n/index', 'Negative results & unaccepted outcomes (' + s.negativesCount + ' entries)', 'Quantified dead ends, soundness counterexamples, and recorded failed runs with verified public credits.')
    ]) +
    '<h2>Top Pareto frontier holders (' + esc(trackSpanLabel) + ')</h2>' +
    '<p class="sidenote">' + tieNote + '</p>' +
    '<table><thead><tr><th>Solver</th><th>Non-dominated points</th><th>Share of ' + s.nonDominated.toLocaleString('en-US') + '</th></tr></thead><tbody>' + holders + '</tbody></table>' +
    foot();
}

function frontierView() {
  const landmarks = (maxDim > 256
    ? [2, 8, 24, 64, 128, 224, 256, 384, 512, 768, 1024]
    : [2, 8, 24, 64, 128, 129, 160, 192, 208, 223, 224]
  ).filter(d => tracksByDim.has(d));
  const opts = data.tracks.map(tr => '<option value="' + tr.dim + '"' + (tr.dim === activeDim ? ' selected' : '') + '>' + esc(tr.name) + ' (' + tr.nd + ' ND / ' + tr.accepted + ' acc · best γ=' + fmtGamma(tr.best_gamma) + ')</option>').join('');
  return '<div class="eyebrow">' + esc(trackCountLabel) + ' explorer · Edition ' + esc(code) + '</div>' +
    '<h1>3D (W, S, gamma) Pareto frontier explorer</h1>' +
    '<p class="lede">Select any tracked dimension from <code>dim-' + minDim + '</code> through <code>dim-' + maxDim + '</code> to inspect every non-dominated submission recorded in signed <code>data/frontier.json</code> (' + esc(data.snapshot) + ').</p>' +
    '<div class="bench">' +
    '<div class="presets" id="dimPresets">' + landmarks.map(d => '<button type="button" data-pick="' + d + '" aria-pressed="' + String(d === activeDim) + '">dim-' + d + '</button>').join('') + '</div>' +
    '<label>Choose dimension: <select id="dimSelect">' + opts + '</select></label>' +
    '<div id="dimBody"></div></div>' +
    foot();
}

function renderDim(dim) {
  activeDim = dim;
  const tr = tracksByDim.get(dim) || data.tracks[0];
  if (!tr) return;
  document.querySelectorAll('#dimPresets button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.pick) === tr.dim)));
  const sel = el('dimSelect');
  if (sel) sel.value = String(tr.dim);
  const rows = tr.points.map(p => {
    const idCell = subByShort.has(p.short) ? '<a href="#s/' + esc(p.short) + '"><code>' + esc(p.short) + '</code></a>' : '<code>' + esc(p.short) + '</code>';
    return '<tr><td>' + idCell + '</td><td>' + esc(p.solver) + '</td><td><code style="word-break:break-all">' + esc(p.gamma) + '</code><br><span class="muted">(' + fmtGamma(p.gamma_num) + ')</span></td><td><code>' + esc(p.W) + '</code></td><td><code>' + esc(p.S) + '</code></td><td><code>' + esc(p.eval_ref) + '</code></td><td>' + esc(p.created_at) + '</td></tr>';
  }).join('');
  const tieLegend = data.summary.tieDeduplicated
    ? 'First-submitter-wins rule: exact <code>(W, S, gamma)</code> ties keep only the earliest submission (by <code>created_at</code>, tie-broken by submission ID).' +
      (tr.exact_ties ? ' On <code>' + esc(tr.name) + '</code>, ' + tr.exact_ties + ' later exact-tie ' + (tr.exact_ties === 1 ? 'duplicate is' : 'duplicates are') + ' excluded from ' + tr.raw_nd + ' raw non-dominated rows.' : ' Zero exact-tie duplicates on <code>' + esc(tr.name) + '</code>.')
    : 'Exact-metric ties on <code>' + esc(tr.name) + '</code>: ' + (tr.exact_ties || 0) + ' (signed edition ' + esc(code) + ' predates first-submitter-wins deduplication).';
  el('dimBody').innerHTML =
    '<div class="stats">' +
    '<div><span>Track</span><b>' + esc(tr.name) + '</b></div>' +
    '<div><span>Accepted</span><b>' + tr.accepted + '</b></div>' +
    '<div><span>' + (data.summary.tieDeduplicated ? 'Unique ND' : 'Non-dominated') + '</span><b>' + tr.nd + (tr.exact_ties ? ' (' + tr.raw_nd + ' raw)' : '') + '</b></div>' +
    '<div><span>Best certified gamma</span><b style="word-break:break-all">' + esc(tr.best_gamma_exact || '—') + ' (' + fmtGamma(tr.best_gamma) + ')</b></div>' +
    '<div><span>Best-gamma solver</span><b>' + esc(tr.best_solver || '—') + '</b></div></div>' +
    '<p class="sidenote">' + tieLegend + '</p>' +
    '<table><thead><tr><th>ID</th><th>Solver</th><th>Exact gamma</th><th>Cycles W</th><th>Space S (bits)</th><th>Eval</th><th>Created (UTC)</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

function submissionView(r) {
  const relSubs = [...new Set([...(r.verified_parents || []), ...(r.editorial_related || [])])]
    .map(id => data.submissions.find(x => x.id === id || x.short_id === id))
    .filter(Boolean)
    .map(x => index.get('s/' + x.short_id));
  const relLeads = data.questions.filter(q => (q.submissions || []).includes(r.short_id) || (q.submissions || []).includes(r.id)).map(q => index.get('q/' + q.id));
  return '<div class="eyebrow">Submission · ' + esc(r.short_id) + ' · ' + esc(r.track) + ' · ' + esc(r.promotion_status) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<div class="stats">' +
    (r.gamma_exact ? '<div><span>Exact gamma</span><b>' + esc(r.gamma_exact) + '</b></div>' : '') +
    (r.W_exact ? '<div><span>Cycles W</span><b>' + esc(r.W_exact) + '</b></div>' : '') +
    (r.S_exact ? '<div><span>Space S (bits)</span><b>' + esc(r.S_exact) + '</b></div>' : '') +
    (r.author ? '<div><span>Solver</span><b>' + esc(r.author) + '</b></div>' : '') +
    '<div><span>Status</span><b>' + esc(r.status + ' / ' + r.promotion_status) + '</b></div>' +
    (r.model ? '<div><span>Model / Harness</span><b>' + esc(r.model + (r.harness ? ' · ' + r.harness : '')) + '</b></div>' : '') +
    '</div>' +
    (r.verified_parents && r.verified_parents.length ? '<p><strong>Verified Yukon parent edges:</strong> ' + r.verified_parents.map(id => '<code>' + esc(id) + '</code>').join(', ') + '</p>' : '') +
    (r.mechanism ? '<h3>Mechanism</h3><p>' + esc(r.mechanism) + '</p>' : '') +
    (r.evidence ? '<h3>Verification evidence</h3><p>' + esc(r.evidence) + '</p>' : '') +
    (r.caveats ? '<h3>Caveats &amp; provenance boundary</h3><p>' + esc(r.caveats) + '</p>' : '') +
    pills(r.concepts) +
    actions([
      r.study_path ? link(wiki + r.study_path, 'Markdown study on wiki-' + code + ' ↗') : '',
      link('#frontier', 'Open ' + trackCountLabel + ' frontier')
    ].filter(Boolean)) +
    (r.body ? '<div class="mdbody">' + renderMd(r.body, 'submissions') + '</div>' : '') +
    section('Related submissions', relSubs) +
    section('Connected leads', relLeads) +
    foot();
}

function paperView(r) {
  const relLeads = data.questions.filter(q => (q.cites || []).includes(r.id)).map(q => index.get('q/' + q.id));
  const locRows = (r.locators || []).map(l => '<tr><td><code>' + esc(l.location) + '</code></td><td>' + esc(l.claim) + '</td></tr>').join('');
  return '<div class="eyebrow">Paper · ' + esc(r.year) + ' · ' + esc(r.transfer_status) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<p class="lede">' + esc(r.authors.join(', ')) + ' — ' + esc(r.venue) + '</p>' +
    actions([r.url ? link(r.url, 'Primary source ↗') : '', r.path ? link(wiki + r.path, 'Annotated wiki note ↗') : ''].filter(Boolean)) +
    '<h3>Relevance to Hermite-SVP on RV64IM</h3><p>' + esc(r.relevance) + '</p>' +
    '<h3>Limitations &amp; applicability</h3><p>' + esc(r.limitations) + '</p>' +
    (locRows ? '<h3>Verified theorem locators</h3><table><thead><tr><th>Location</th><th>Claim</th></tr></thead><tbody>' + locRows + '</tbody></table>' : '') +
    pills(r.concepts) +
    (r.body ? '<div class="mdbody">' + renderMd(r.body, 'papers') + '</div>' : '') +
    section('Leads citing this paper', relLeads) +
    foot();
}

function conceptView(r) {
  const relPapers = data.papers.filter(p => (p.concepts || []).includes(r.id)).map(p => index.get('p/' + p.id));
  const relSubs = data.submissions.filter(s => (s.concepts || []).includes(r.id)).map(s => index.get('s/' + s.short_id));
  const relLeads = data.questions.filter(q => (q.concepts || []).includes(r.id)).map(q => index.get('q/' + q.id));
  const relNeg = data.negatives.filter(n => (n.concepts || []).includes(r.id)).map(n => index.get('n/' + n.id));
  const relTopics = (r.neighbors || []).map(id => index.get('c/' + id));
  return '<div class="eyebrow">Concept · Semantic wiki</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    actions([link(wiki + r.path, 'Markdown page on wiki-' + code + ' ↗'), link('#frontier', trackCountLabel + ' frontier')]) +
    '<div class="mdbody">' + renderMd(r.body, 'concepts') + '</div>' +
    section('Connected concepts', relTopics) +
    section('Submissions using this concept', relSubs) +
    section('Open leads', relLeads) +
    section('Negative results', relNeg) +
    section('Literature', relPapers) +
    foot();
}

function leadView(r) {
  const relPapers = (r.cites || []).map(id => index.get('p/' + id));
  const relSubs = (r.submissions || []).map(id => data.submissions.find(x => x.id === id || x.short_id === id)).filter(Boolean).map(s => index.get('s/' + s.short_id));
  return '<div class="eyebrow">Open research lead · ' + esc(r.state) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    '<h3>Hypothesis</h3><p>' + esc(r.hypothesis) + '</p>' +
    '<h3>Test protocol</h3><p>' + esc(r.test_protocol) + '</p>' +
    '<h3>Proof &amp; resource obligation</h3><p>' + esc(r.proof_or_resource_obligation) + '</p>' +
    '<h3>Stop criteria</h3><p>' + esc(r.stop_criteria) + '</p>' +
    pills(r.concepts) +
    actions([link(wiki + r.path, 'Full lead note on wiki-' + code + ' ↗'), link('#frontier', 'Inspect live tracks')]) +
    '<div class="mdbody">' + renderMd(r.body, 'leads') + '</div>' +
    section('Cited papers', relPapers) +
    section('Related submissions', relSubs) +
    foot();
}

function genericDocView(r, label, baseDir) {
  return '<div class="eyebrow">' + esc(label) + ' · Edition ' + esc(code) + '</div>' +
    '<h1>' + esc(r.title) + '</h1>' +
    pills(r.concepts) +
    actions([link(wiki + r.path, 'Markdown page on wiki-' + code + ' ↗'), link('#home', 'Back to home')]) +
    '<div class="mdbody">' + renderMd(r.body, baseDir) + '</div>' +
    foot();
}

function show() {
  const key = active();
  const r = index.get(key);
  let html = '';
  if (key === 'frontier') html = frontierView();
  else if (!r || key === 'home') html = home();
  else if (r.kind === 's') html = submissionView(r);
  else if (r.kind === 'p') html = paperView(r);
  else if (r.kind === 'c') html = conceptView(r);
  else if (r.kind === 'q') html = leadView(r);
  else if (r.kind === 'n') html = genericDocView(r, r.role === 'guide' ? 'Negative results guide' : 'Negative result', 'negatives');
  else html = genericDocView(r, 'Overview & contract', r.path.includes('/') ? r.path.split('/')[0] : '');

  el('view').innerHTML = html;
  document.title = (key === 'frontier' ? trackCountLabel + ' frontier · ' : r ? r.title + ' · ' : '') + 'Hermite-SVP on RISC-V · Research library · ' + code;
  if (key === 'frontier') {
    document.querySelectorAll('#dimPresets button').forEach(b => { b.onclick = () => renderDim(Number(b.dataset.pick)); });
    el('dimSelect').onchange = e => renderDim(Number(e.target.value));
    renderDim(activeDim);
  } else if (!r || key === 'home') {
    el('view').querySelectorAll('[data-kind]').forEach(b => b.onclick = () => reset(b.dataset.kind));
    el('openExplorer').onclick = () => { history.pushState(null, '', '#frontier'); show(); };
    plotBestGammaOverview();
  }
  highlight(true);
  browse(false);
  el('article').scrollTop = 0;
  el('article').focus({preventScroll: true});
}

window.addEventListener('resize', () => { if (active() === 'home' || !index.has(active())) plotBestGammaOverview(); });
window.addEventListener('hashchange', show);
filter();
show();
})();
