// Präsentationsbilder (deviceScaleFactor 2) → PNG im Scratchpad, danach JPEG in bilder/
const { chromium } = require('playwright');
const P = 'file://<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/';
const OUT = '<arbeitsordner>/p2/render/';
require('fs').mkdirSync(OUT, { recursive: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;
const DEF = { layout: 'hybrid', narr: 'spalte', bg: 'gedimmt', anim: 'voll', density: 'normal' };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push(e.message));
  const open = async (sc, settings = DEF) => {
    await p.goto(P + 'spielflaeche.html?szene=' + sc);
    await p.evaluate((s) => localStorage.setItem('avereth-proto-settings', JSON.stringify(s)), settings);
    await p.reload();
    await p.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 30000 });
    await p.waitForTimeout(700);
  };
  const S = (name) => p.screenshot({ path: OUT + name + '.png' });
  const idle = () => p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
  const R = {};
  R.gilde = async () => { await open('gilde'); await S('01_szene_gildenhalle'); };
  R.katakombe = async () => { await open('katakombe'); await S('02_szene_katakombe'); };
  R.kampf = async () => {
    await open('goblins_sicht');
    await p.click('#hotbar .hk:has-text("Kampf beginnen")'); await p.keyboard.press('2'); await p.waitForTimeout(200);
    await p.click('#figures [data-cf="mon.cregoblin_band_ford_3"]'); await p.waitForTimeout(300);
    await S('03_kampf_zielwahl_vorschau');
    await p.keyboard.press('Enter'); await p.waitForTimeout(1350); await S('04_kampf_choreografie');
    await idle(); await p.waitForTimeout(600); await S('05_kampf_zugergebnis');
  };
  R.flaeche = async () => {
    await open('goblins_r2');
    await p.keyboard.press('3'); await p.waitForTimeout(150);
    await p.click('#lane [data-band="ENGAGED"]'); await p.waitForTimeout(300);
    await S('06_kampf_flaechenvorschau');
  };
  R.boss = async () => {
    await open('waechter');
    await p.keyboard.press('2'); await p.waitForTimeout(100);
    await p.dblclick('#figures [data-cf="mon.old_crown_catacombs_c1_l1_e3"]');
    await idle(); await p.waitForTimeout(700); await S('07_kampf_sieg');
  };
  R.tod = async () => {
    await open('goblins_r2');
    await p.click('#right [data-act="sidestep"]'); await p.keyboard.press('Enter');
    await idle(); await p.waitForTimeout(700); await S('08_kampf_gefallen');
  };
  R.handel = async () => {
    await open('gasthaus');
    await p.click('#hotbar .hk:has-text("Handel")'); await p.waitForTimeout(250);
    await p.fill('[data-q="offer.t58.3|l1"]', '1'); await p.waitForTimeout(200);
    await S('09_handel_gasthaus_menge');
  };
  R.markt = async () => {
    await open('markt');
    await p.click('#hotbar .hk:has-text("Handel")'); await p.waitForTimeout(250);
    await p.click('[data-where="offer.t192.6|"]'); await p.waitForTimeout(600);
    await S('10_handel_markt_textbeleg');
  };
  R.atlas = async () => {
    await open('aufbruch');
    await p.keyboard.press('m'); await p.waitForTimeout(400);
    const id = 'loc.alderwatch.umland.the_cider_orchards_and_wood_edge_at_hollowbrook_hamlet_half_a_day_northeast_of_alderwatch';
    await p.click(`[data-place="${id}"]`); await p.waitForTimeout(400);
    await S('11_atlas_reich_ziel');
    await p.click('[data-z="ort"]'); await p.waitForTimeout(400); await S('12_atlas_ort');
  };
  R.dungeon = async () => {
    await open('katakombe');
    await p.click('#hotbar .hk:has-text("Karte")'); await p.waitForTimeout(400);
    await S('13_atlas_dungeon');
  };
  R.reise = async () => {
    await open('gilde');
    await p.keyboard.press('m'); await p.waitForTimeout(300);
    await p.click('[data-place="loc.alderwatch.verge"]'); await p.waitForTimeout(200);
    await p.click('.atlas .info [data-way]'); await p.waitForTimeout(900);
    await S('14_zug_phasen_reise');
  };
  R.aufstieg = async () => {
    await open('aufstieg');
    await p.click('[data-open="aufstieg"]'); await p.waitForTimeout(500);
    for (const k of ['INT', 'INT', 'INT', 'WIL', 'WIL']) await p.click(`.ceremony [data-p="${k}"]`);
    await p.waitForTimeout(200); await S('15_aufstieg_zeremonie');
  };
  R.eklasse = async () => {
    await open('eklasse');
    await p.click('[data-open="aufstieg"]'); await p.waitForTimeout(500);
    await S('16_klassenwahl');
  };
  R.rast = async () => {
    await open('zimmer');
    await p.click('#hotbar .hk:has-text("Rast")'); await p.waitForTimeout(400);
    await S('17_rast');
  };
  R.buecher = async () => {
    await open('ende');
    let n = 18;
    for (const [k, key] of [['charakter', 'c'], ['inventar', 'i'], ['chronik', 'j'], ['personen', 'p'], ['auftraege', 'q']]) {
      await p.keyboard.press(key); await p.waitForTimeout(700); await S(`${n++}_buch_${k}`); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    }
  };
  R.varianten = async () => {
    await open('party', { ...DEF, layout: 'vn', narr: 'untertitel', bg: 'voll' }); await S('23_variante_vn_untertitel');
    await open('goblins_r2', { ...DEF, layout: 'modus', narr: 'untertitel' }); await S('24_variante_modus_kampf');
    await open('party', { ...DEF, layout: 'aplus', narr: 'spalte' }); await S('25_variante_a_plus');
    await open('gilde', { ...DEF, layout: 'hybrid', narr: 'buch' }); await S('26_variante_erzaehlung_als_buch');
    await open('gilde', DEF);
  };
  R.schmal = async () => {
    await p.setViewportSize({ width: 760, height: 820 });
    await open('gasthaus'); await S('27_schmal_760');
    await p.setViewportSize({ width: 1600, height: 900 });
  };
  R.erstellung = async () => {
    await p.goto(P + 'charaktererstellung.html'); await p.waitForFunction(() => !document.getElementById('boot'));
    await p.click('[data-cls="mage"]'); await p.click('[data-sk="mage.flame_lance"]'); await p.click('[data-sk="mage.arcane_wave"]');
    await p.waitForTimeout(400); await S('28_charaktererstellung');
  };
  R.start = async () => { await p.goto(P + 'index.html'); await p.waitForTimeout(500); await S('00_startseite'); };
  for (const [k, f] of Object.entries(R)) {
    if (only && !only.includes(k)) continue;
    try { await f(); console.log('✓', k); } catch (e) { console.log('✗', k, e.message.split('\n')[0]); }
  }
  console.log('ERRORS', errs.length, errs.slice(0, 5));
  await b.close();
})();
