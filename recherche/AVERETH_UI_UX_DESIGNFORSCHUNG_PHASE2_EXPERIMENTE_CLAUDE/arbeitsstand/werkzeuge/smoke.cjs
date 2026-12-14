const { chromium } = require('playwright');
const P = 'file://<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/';
const OUT = '<arbeitsordner>/p2/shots/';
const scenes = (process.argv[2] || 'gilde,goblins_sicht,goblins_r2,aufstieg,gasthaus,zimmer,katakombe,waechter,aufbruch,markt,markt2,ende,party,eklasse').split(',');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`[${m.type()}] ${m.text()}`); });
  p.on('pageerror', (e) => errs.push(`[pageerror] ${e.message}`));
  for (const sc of scenes) {
    const t0 = Date.now();
    await p.goto(P + 'spielflaeche.html?szene=' + sc);
    await p.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 30000 }).catch(() => errs.push(`[timeout] ${sc}`));
    await p.waitForTimeout(400);
    const info = await p.evaluate(() => ({ mode: AV.ui.mode, people: (AV.view.people||[]).length, combat: !!AV.view.combat, boot: AV.bootMs, fold: AV.foldMs, hot: document.querySelectorAll('#hotbar .hk').length, hs: document.querySelectorAll('#hotspots .hot').length, narr: document.querySelector('#narr')?.innerText.slice(0,80) }));
    console.log(sc, Date.now() - t0, 'ms', JSON.stringify(info));
    await p.screenshot({ path: OUT + sc + '.png' });
  }
  console.log('ERRORS', errs.length); errs.slice(0, 30).forEach((e) => console.log(e));
  await b.close();
})();
