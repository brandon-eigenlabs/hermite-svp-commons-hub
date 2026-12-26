// Offline browser regression checks for Hermite-SVP Research Library.
const {chromium} = require('playwright-core');
const {execFileSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');

(async () => {
  const htmlPath = process.argv[2] || 'index.html';
  const hubRepo = process.env.HUB || '.';
  const browser = await chromium.launch({executablePath: process.env.CHROME || undefined});
  try {
    const page = await browser.newPage({offline: true});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(pathToFileURL(htmlPath).href);
    const code = await page.evaluate(() => JSON.parse(document.getElementById('data').textContent).edition);
    assert.match(code, /^\d{3}$/);
    const files = execFileSync('git', ['-C', hubRepo, 'ls-tree', '-rz', '--name-only', 'refs/tags/wiki-' + code], {encoding: 'utf8'}).split('\0').filter(Boolean);
    const results = await page.evaluate(files => {
      const el = id => document.getElementById(id);
      const data = JSON.parse(el('data').textContent);
      const go = key => {
        history.replaceState(null, '', '#' + key);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      };
      const keys = new Map([['home', null], ['frontier', null]]);
      for (const o of data.overviews) keys.set('o/' + o.id, o);
      for (const p of data.papers) keys.set('p/' + p.id, p);
      for (const n of data.negatives) keys.set('n/' + n.id, n);
      for (const q of data.questions) keys.set('q/' + q.id, q);
      for (const id of Object.keys(data.topics)) keys.set('c/' + id, data.topics[id]);
      for (const s of data.submissions) keys.set('s/' + s.short_id, s);

      const failures = [];
      const check = (ok, ...details) => { if (!ok) failures.push(details); };

      // Check home unsigned disclaimer & wiki/edition links (docs/03 §7.5)
      const homeText = el('view').textContent;
      check(/unsigned/i.test(homeText) && homeText.includes('edition-' + data.edition) && homeText.includes('wiki-' + data.edition), 'disclaimer');
      // Check no handle-specific chart class or legend prominence (2026-12-26 owner neutrality check)
      check(document.querySelectorAll('.ours').length === 0, 'no-ours-class');
      const sidenoteText = el('view').querySelector('.sidenote')?.textContent || '';
      check(!/hashsmasher420/i.test(sidenoteText), 'sidenote-no-handle', sidenoteText);

      let links = 0;
      for (const [key] of keys) {
        go(key);
        const view = el('view');
        const title = view.querySelector('h1')?.textContent;
        check(Boolean(title && title.trim()), 'title', key);
        if (key === 'frontier') {
          for (const d of [2, 8, 24, 64, 128, 223, 224]) {
            const btn = view.querySelector('[data-pick="' + d + '"]');
            if (btn) btn.click();
            check(view.querySelector('#dimBody')?.textContent.includes('dim-' + d), 'frontier-dim', d);
          }
        }
        for (const a of view.querySelectorAll('a[href]')) {
          const dest = a.getAttribute('href');
          const m = dest.match(/\/blob\/wiki-\d+\/([^?#]+)/);
          if (m) check(files.includes(decodeURIComponent(m[1])), 'wiki-link', key, dest);
          if (dest.startsWith('#')) check(keys.has(dest.slice(1)), 'hash-link', key, dest);
          if (m || dest.startsWith('#')) links++;
        }
      }
      return {routes: keys.size, links, tracks: data.tracks.length, failures};
    }, files);

    // Handle-swap neutrality verification across default (#home) and linked (#frontier, #s/...) views
    const fs = require('node:fs');
    const origHtml = fs.readFileSync(htmlPath, 'utf8');
    const dataMatch = origHtml.match(/(<script id="data" type="application\/json">)(.*?)(<\/script>)/s);
    assert.ok(dataMatch, 'embedded JSON data script present');
    const origData = JSON.parse(dataMatch[2]);
    const swapA = 'hashsmasher420', swapB = 'sean-regents';
    const swapHandle = h => (h === swapA ? swapB : h === swapB ? swapA : h);
    const swappedData = JSON.parse(JSON.stringify(origData));
    for (const h of swappedData.summary.topHolders) h.solver = swapHandle(h.solver);
    for (const tr of swappedData.tracks) {
      tr.best_solver = swapHandle(tr.best_solver);
      for (const pt of tr.points) pt.solver = swapHandle(pt.solver);
    }
    for (const s of swappedData.submissions) s.author = swapHandle(s.author);
    for (const u of swappedData.unaccepted || []) {
      u.submitter = swapHandle(u.submitter);
      u.coauthors = (u.coauthors || []).map(swapHandle);
    }
    const packedSwapped = JSON.stringify(swappedData)
      .replace(/&/g, '\\u0026')
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e');
    const swappedHtml = origHtml.replace(dataMatch[0], () => dataMatch[1] + packedSwapped + dataMatch[3]);

    const snapshotViews = async (htmlContent, isSwapped) => {
      const p2 = await browser.newPage({offline: true});
      const p2Errors = [];
      p2.on('pageerror', e => p2Errors.push(e.message));
      const snap = {};
      // 1. Default view (#home)
      await p2.setContent(htmlContent, {waitUntil: 'load'});
      snap.home = await p2.evaluate(() => {
        const dots = Array.from(document.querySelectorAll('#drawing a[data-dim]')).map(a => {
          const c = a.querySelector('circle.point');
          const cs = getComputedStyle(c);
          return {
            dim: a.dataset.dim,
            aria: a.getAttribute('aria-label'),
            cls: c.getAttribute('class'),
            r: c.getAttribute('r'),
            fill: cs.fill,
            stroke: cs.stroke,
          };
        });
        const holders = Array.from(document.querySelectorAll('#view table tbody tr')).map(tr => {
          const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
          return {cells, cls: tr.className, bg: getComputedStyle(tr).backgroundColor};
        });
        return {
          svgAria: document.querySelector('#drawing svg')?.getAttribute('aria-label'),
          sidenote: document.querySelector('.sidenote')?.textContent.trim(),
          peek: document.getElementById('peek')?.textContent.trim(),
          dots,
          holders,
        };
      });
      // 2. Linked view (#frontier)
      await p2.evaluate(() => {
        history.replaceState(null, '', '#frontier');
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      });
      snap.frontier = await p2.evaluate(() => {
        const rows = Array.from(document.querySelectorAll('#dimBody table tbody tr')).map(tr => {
          const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
          return {cells, cls: tr.className, bg: getComputedStyle(tr).backgroundColor};
        });
        const stats = Array.from(document.querySelectorAll('#dimBody .stats div')).map(d => d.textContent.trim());
        return {stats, rows};
      });
      // 3. Linked submission view (#s/69815f54 if present, else first submission)
      const subShort = origData.submissions.find(s => s.short_id === '69815f54')?.short_id || origData.submissions[0].short_id;
      await p2.evaluate(k => {
        history.replaceState(null, '', '#s/' + k);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }, subShort);
      snap.linkedSub = await p2.evaluate(() => ({
        eyebrow: document.querySelector('#view .eyebrow')?.textContent.trim(),
        stats: Array.from(document.querySelectorAll('#view .stats div')).map(d => ({
          label: d.querySelector('span')?.textContent.trim(),
          value: d.querySelector('b')?.textContent.trim(),
          bg: getComputedStyle(d).backgroundColor,
        })),
      }));
      assert.deepEqual(p2Errors, [], 'swap page errors (' + (isSwapped ? 'swapped' : 'orig') + ')');
      await p2.close();
      return snap;
    };

    const sOrig = await snapshotViews(origHtml, false);
    const sSwap = await snapshotViews(swappedHtml, true);
    const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const swapTokens = [swapA, swapB].sort((x, y) => y.length - x.length);
    const swapRe = new RegExp(swapTokens.map(reEsc).join('|'), 'g');
    const normSwap = str => String(str).replace(swapRe, m => (m === swapA ? swapB : swapA));

    // Default view invariance
    assert.equal(sOrig.home.svgAria, sSwap.home.svgAria);
    assert.equal(sOrig.home.sidenote, sSwap.home.sidenote);
    assert.equal(normSwap(sOrig.home.peek), sSwap.home.peek);
    assert.equal(sOrig.home.dots.length, sSwap.home.dots.length);
    for (let i = 0; i < sOrig.home.dots.length; i++) {
      const a = sOrig.home.dots[i], b = sSwap.home.dots[i];
      assert.equal(a.dim, b.dim);
      assert.equal(a.cls, b.cls);
      assert.equal(a.r, b.r);
      assert.equal(a.fill, b.fill);
      assert.equal(a.stroke, b.stroke);
      assert.equal(normSwap(a.aria), b.aria);
    }
    assert.equal(sOrig.home.holders.length, sSwap.home.holders.length);
    for (let i = 0; i < sOrig.home.holders.length; i++) {
      const a = sOrig.home.holders[i], b = sSwap.home.holders[i];
      assert.equal(a.cls, b.cls);
      assert.equal(a.bg, b.bg);
      assert.equal(a.cells[1], b.cells[1]);
      assert.equal(a.cells[2], b.cells[2]);
      assert.equal(swapHandle(a.cells[0]), b.cells[0]);
    }
    // Linked #frontier view invariance
    assert.deepEqual(sOrig.frontier.stats.map(normSwap), sSwap.frontier.stats);
    assert.equal(sOrig.frontier.rows.length, sSwap.frontier.rows.length);
    for (let i = 0; i < sOrig.frontier.rows.length; i++) {
      const a = sOrig.frontier.rows[i], b = sSwap.frontier.rows[i];
      assert.equal(a.cls, b.cls);
      assert.equal(a.bg, b.bg);
      assert.equal(a.cells[0], b.cells[0]);
      assert.equal(swapHandle(a.cells[1]), b.cells[1]);
      assert.deepEqual(a.cells.slice(2), b.cells.slice(2));
    }
    // Linked #s/<id> view invariance
    assert.equal(sOrig.linkedSub.eyebrow, sSwap.linkedSub.eyebrow);
    assert.equal(sOrig.linkedSub.stats.length, sSwap.linkedSub.stats.length);
    for (let i = 0; i < sOrig.linkedSub.stats.length; i++) {
      const a = sOrig.linkedSub.stats[i], b = sSwap.linkedSub.stats[i];
      assert.equal(a.label, b.label);
      assert.equal(a.bg, b.bg);
      assert.equal(a.label === 'Solver' ? swapHandle(a.value) : a.value, b.value);
    }

    console.log(JSON.stringify({...results, handleSwapNeutrality: 'pass', dotsChecked: sOrig.home.dots.length, errors, browser: browser.version()}));
    assert.deepEqual(errors, []);
    assert.deepEqual(results.failures, []);
  } finally {
    await browser.close();
  }
})();
