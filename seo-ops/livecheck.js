// Usage: node check.js /path1 /path2 ...  (checks live https://www.scalewithads.us pages)
const { chromium } = require('playwright');
const BASE = 'https://www.scalewithads.us';
(async () => {
  const paths = process.argv.slice(2);
  const b = await chromium.launch();
  const linkCache = new Map();
  const ctxReq = await b.newContext();
  async function linkStatus(u) {
    if (linkCache.has(u)) return linkCache.get(u);
    let s; try { const r = await ctxReq.request.get(u, { maxRedirects: 3, timeout: 20000 }); s = r.status(); } catch (e) { s = 'ERR'; }
    linkCache.set(u, s); return s;
  }
  for (const p of paths) {
    const out = { page: p, problems: [] };
    for (const vp of [{ name: 'desktop', w: 1366, h: 900 }, { name: 'mobile', w: 390, h: 844 }]) {
      const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h } });
      const pg = await ctx.newPage();
      const errs = [];
      pg.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL_CONNECTION_FAILED/.test(m.text())) errs.push(m.text().slice(0, 160)); });
      pg.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 160)));
      const r = await pg.goto(BASE + p + '?lc=' + Date.now(), { waitUntil: 'networkidle', timeout: 60000 });
      const st = r.status();
      if (st !== 200) out.problems.push(`${vp.name} status ${st}`);
      const info = await pg.evaluate(() => {
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { JSON.parse(s.textContent); return 'ok'; } catch { return 'bad'; } });
        return {
          title: document.title,
          canonical: document.querySelector('link[rel=canonical]')?.href || '',
          ld,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          links: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith(location.origin)).map(h => h.split('#')[0].split('?')[0]))],
        };
      });
      if (vp.name === 'desktop') {
        out.title = info.title; out.canonical = info.canonical; out.schema = `${info.ld.length} blocks, ${info.ld.filter(x => x === 'bad').length} invalid`;
        const want = BASE + (p === '/' ? '' : p);
        if (info.canonical.replace(/\/$/, '') !== want.replace(/\/$/, '')) out.problems.push('canonical ' + info.canonical);
        if (info.ld.includes('bad')) out.problems.push('invalid JSON-LD');
        const bad = [];
        for (const l of info.links) { const s = await linkStatus(l); if (s !== 200) bad.push(`${l} ${s}`); }
        out.links = info.links.length; if (bad.length) out.problems.push('broken links: ' + bad.join(', '));
      }
      if (info.overflow > 2) out.problems.push(`${vp.name} horizontal overflow ${info.overflow}px`);
      if (errs.length) out.problems.push(`${vp.name} console: ` + errs.join(' | '));
      await pg.screenshot({ path: `${process.env.SHOT_DIR || __dirname}/${p.replace(/\//g, '_') || 'home'}-${vp.name}.png` });
      await ctx.close();
    }
    out.verdict = out.problems.length ? 'PROBLEMS' : 'live and checked';
    console.log(JSON.stringify(out));
  }
  await b.close();
})();
