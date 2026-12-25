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
    console.log(JSON.stringify({...results, errors, browser: browser.version()}));
    assert.deepEqual(errors, []);
    assert.deepEqual(results.failures, []);
  } finally {
    await browser.close();
  }
})();
