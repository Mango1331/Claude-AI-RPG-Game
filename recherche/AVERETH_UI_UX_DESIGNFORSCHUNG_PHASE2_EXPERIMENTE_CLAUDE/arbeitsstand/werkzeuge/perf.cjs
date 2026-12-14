const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  const P='file://<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/spielflaeche.html?szene=';
  for (const sc of ['gilde','goblins_r2','markt','ende']) {
    const t0 = Date.now(); await p.goto(P+sc); await p.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 30000 });
    const t = Date.now()-t0;
    const r = await p.evaluate(async () => { const a = performance.now(); AV.refresh?.(); const f = performance.now()-a; return { fold: Math.round(f), n: AV.chat.length }; });
    console.log(sc, 'bis bedienbar', t, 'ms', JSON.stringify(r));
  }
  await b.close(); })();
