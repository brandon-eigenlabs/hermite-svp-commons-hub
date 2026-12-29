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
      // Check negativesCount > 0 and rendered on home card (no stale "(0 entries)")
      check(data.summary.negativesCount > 0, 'negatives-count-positive', data.summary.negativesCount);
      check(homeText.includes('(' + data.summary.negativesCount + ' entries)') && !homeText.includes('(0 entries)'), 'negatives-card-rendered', data.summary.negativesCount);
      // Check edition-specific first-submitter-wins policy & tie legend on home
      const edNum = Number(data.edition);
      const tracksByDimHome = new Map(data.tracks.map(t => [t.dim, t]));
      const tiedAnchors = Array.from(document.querySelectorAll('#drawing a[data-dim]')).filter(
        a => (tracksByDimHome.get(Number(a.dataset.dim))?.exact_ties || 0) > 0
      );
      if (data.summary.exactTieDuplicates > 0) {
        check(tiedAnchors.length > 0, 'tied-dot-plotted');
      }
      if (tiedAnchors.length > 0) {
        tiedAnchors[0].dispatchEvent(new MouseEvent('mouseenter'));
      }
      const peekText = (el('peek')?.textContent || '').trim();
      check(peekText.length > 0, 'peek-populated', peekText);
      if (edNum >= 30) {
        check(data.summary.tieDeduplicated === true, 'ed30-must-dedup', data.summary.tieDeduplicated);
        check(/first-submitter-wins/i.test(homeText) && !/predates first-submitter-wins/i.test(homeText), 'home-fsw-legend');
        if (tiedAnchors.length > 0) {
          check(/\bexact ties?\b/i.test(peekText) && /\bdeduped\b/i.test(peekText), 'ed30-peek-deduped', peekText);
        }
      } else {
        check(data.summary.tieDeduplicated === false, 'pre-ed30-raw-nd', data.summary.tieDeduplicated);
        check(/before first-submitter-wins deduplication/i.test(homeText), 'home-pre-fsw-legend');
        if (tiedAnchors.length > 0) {
          check(/present \(pre-dedup\)/i.test(peekText) && !/\bdeduped\b/i.test(peekText), 'pre-ed30-peek-not-deduped', peekText);
        }
      }
      // Check SVG y-axis tick labels do not collide vertically (>= 18 px apart)
      const yTickYs = Array.from(document.querySelectorAll('#drawing svg text.ytick')).map(t => Number(t.getAttribute('y'))).sort((a, b) => a - b);
      check(yTickYs.length >= 2, 'ytick-count', yTickYs.length);
      for (let i = 1; i < yTickYs.length; i++) {
        check(yTickYs[i] - yTickYs[i - 1] >= 18, 'ytick-spacing', yTickYs[i - 1], yTickYs[i]);
      }
      // Check no handle-specific chart class or legend prominence (2026-12-26 owner neutrality check)
      check(document.querySelectorAll('.ours').length === 0, 'no-ours-class');
      const sidenoteText = el('view').querySelector('.sidenote')?.textContent || '';
      for (const h of data.summary.topHolders.slice(0, 4)) {
        check(!sidenoteText.toLowerCase().includes(h.solver.toLowerCase()), 'sidenote-no-handle', h.solver, sidenoteText);
      }

      let links = 0;
      const availDims = new Set(data.tracks.map(t => t.dim));
      const maxDim = data.tracks[data.tracks.length - 1]?.dim || 224;
      const spotDims = (maxDim > 256 ? [2, 8, 24, 64, 128, 224, 256, 512, 768, 1024] : [2, 8, 24, 64, 128, 223, 224]).filter(d => availDims.has(d));
      const tracksByDim = new Map(data.tracks.map(t => [t.dim, t]));
      for (const [key] of keys) {
        go(key);
        const view = el('view');
        const title = view.querySelector('h1')?.textContent;
        check(Boolean(title && title.trim()), 'title', key);
        if (key === 'frontier') {
          for (const d of spotDims) {
            const btn = view.querySelector('[data-pick="' + d + '"]');
            if (btn) btn.click();
            const dimText = view.querySelector('#dimBody')?.textContent || '';
            check(dimText.includes('dim-' + d), 'frontier-dim', d);
            if (edNum >= 30) {
              check(/First-submitter-wins rule/i.test(dimText), 'frontier-fsw-legend', d);
            } else {
              check(/predates first-submitter-wins deduplication/i.test(dimText), 'frontier-pre-fsw-legend', d);
            }
            // Verify full untruncated exact rational gamma rendered in table cells
            const trObj = tracksByDim.get(d);
            const tableGammas = Array.from(view.querySelectorAll('#dimBody table tbody tr td:nth-child(3) code')).map(c => c.textContent.trim());
            check(tableGammas.length === trObj.points.length, 'frontier-gamma-count', d, tableGammas.length, trObj.points.length);
            for (let i = 0; i < trObj.points.length; i++) {
              check(tableGammas[i] === trObj.points[i].gamma, 'frontier-exact-gamma-untruncated', d, i, tableGammas[i], trObj.points[i].gamma);
            }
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
      return {routes: keys.size, links, tracks: data.tracks.length, negativesCount: data.summary.negativesCount, exactTieDuplicates: data.summary.exactTieDuplicates, peekTiedDots: tiedAnchors.length, failures};
    }, files);

    // Handle-swap neutrality verification across default (#home) and linked (#frontier, #s/..., #n/outcome-...) views
    const fs = require('node:fs');
    const origHtml = fs.readFileSync(htmlPath, 'utf8');
    const dataMatch = origHtml.match(/(<script id="data" type="application\/json">)(.*?)(<\/script>)/s);
    assert.ok(dataMatch, 'embedded JSON data script present');
    const origData = JSON.parse(dataMatch[2]);
    assert.ok(origData.summary.topHolders.length >= 2, 'need >=2 top holders');
    const swapA = origData.summary.topHolders[0].solver;
    const swapB = origData.summary.topHolders[1].solver;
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
      // 4. All unaccepted / negative outcome page snapshots (#n/outcome-*)
      const outcomeKeys = origData.negatives.filter(n => n.id.startsWith('outcome-')).map(n => n.id);
      assert.ok(outcomeKeys.length >= 1, 'missing outcome-* negative page');
      const allOutcomeUuidRows = [];
      const outcomeTitles = [];
      let totalOutcomeRowCount = 0;
      for (const outcomeKey of outcomeKeys) {
        await p2.evaluate(k => {
          history.replaceState(null, '', '#n/' + k);
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        }, outcomeKey);
        const outSnap = await p2.evaluate(() => {
          const uuidRe = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/;
          const rows = [];
          for (const tr of document.querySelectorAll('#view table tbody tr')) {
            const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
            const m = tr.textContent.match(uuidRe);
            if (m) rows.push({id: m[0], cells});
          }
          return {
            title: document.querySelector('#view h1')?.textContent.trim(),
            rowCount: document.querySelectorAll('#view table tbody tr').length,
            uuidRows: rows,
          };
        });
        outcomeTitles.push(outSnap.title);
        totalOutcomeRowCount += outSnap.rowCount;
        allOutcomeUuidRows.push(...outSnap.uuidRows);
      }
      snap.unacceptedOutcome = {
        titles: outcomeTitles,
        rowCount: totalOutcomeRowCount,
        uuidRows: allOutcomeUuidRows,
      };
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

    // Unaccepted outcome rendering & credit attribution verification (1-to-1 against authoritative wiki-NNN:data/submission-credits.json)
    assert.deepEqual(sOrig.unacceptedOutcome.titles, sSwap.unacceptedOutcome.titles);
    assert.equal(sOrig.unacceptedOutcome.rowCount, sSwap.unacceptedOutcome.rowCount);
    const authCreditsDoc = JSON.parse(
      execFileSync('git', ['-C', hubRepo, 'show', 'refs/tags/wiki-' + code + ':data/submission-credits.json'], {encoding: 'utf8'})
    );
    assert.ok(Array.isArray(authCreditsDoc.rows), 'authoritative submission-credits.json missing rows array');
    const authById = new Map(authCreditsDoc.rows.map(r => [r.submission_id, r]));
    assert.equal(authById.size, authCreditsDoc.rows.length, 'duplicate submission_id in authoritative submission-credits.json');
    assert.equal(authById.size, origData.summary.unacceptedCount, 'authoritative credit count mismatch');
    assert.equal(sOrig.unacceptedOutcome.uuidRows.length, origData.summary.unacceptedCount, 'unaccepted outcome UUID rows mismatch');
    const unaccById = new Map(origData.unaccepted.map(u => [u.id, u]));
    assert.equal(unaccById.size, origData.summary.unacceptedCount);
    let nonEmptyCoauthorRows = 0;
    for (const [sid, authRow] of authById.entries()) {
      const embedded = unaccById.get(sid);
      assert.ok(embedded, 'authoritative credit missing from embedded unaccepted: ' + sid);
      assert.equal(embedded.submitter, authRow.submitted_by, 'embedded submitter mismatch for ' + sid);
      assert.deepEqual(embedded.coauthors, authRow.coauthors, 'embedded coauthors mismatch for ' + sid);
      if (authRow.coauthors.length > 0) nonEmptyCoauthorRows++;
    }
    for (const row of sOrig.unacceptedOutcome.uuidRows) {
      const authRow = authById.get(row.id);
      const credit = unaccById.get(row.id);
      assert.ok(authRow && credit, 'rendered UUID missing from credits: ' + row.id);
      assert.ok(credit.submitter && credit.submitter.trim().length > 0, 'empty submitter credit for ' + row.id);
      assert.ok(row.cells.includes(authRow.submitted_by), 'rendered row missing credited submitter ' + authRow.submitted_by + ' for ' + row.id + ': ' + JSON.stringify(row.cells));
      for (const co of authRow.coauthors) {
        assert.ok(row.cells.some(c => c.includes(co)), 'rendered row missing credited coauthor ' + co + ' for ' + row.id + ': ' + JSON.stringify(row.cells));
      }
    }
    const renderedIds = new Set(sOrig.unacceptedOutcome.uuidRows.map(r => r.id));
    assert.equal(renderedIds.size, unaccById.size, 'duplicate or missing UUID in rendered outcome table');

    console.log(JSON.stringify({...results, handleSwapNeutrality: 'pass', unacceptedUuidRows: renderedIds.size, creditsVerified: renderedIds.size, coauthorRowsChecked: authById.size, nonEmptyCoauthorRows, dotsChecked: sOrig.home.dots.length, errors, browser: browser.version()}));
    assert.deepEqual(errors, []);
    assert.deepEqual(results.failures, []);
  } finally {
    await browser.close();
  }
})();
