// Automatische Klickprüfung der Prototypen (Playwright/Chromium). Forschung, kein Produkttest.
//   node klickpruefung.cjs            – alle Abläufe
//   node klickpruefung.cjs kampfstart,handel – nur diese
// Bildschirmfotos landen im temporären Verzeichnis des Systems (avereth-klickpruefung/).
const { chromium } = require('playwright');
const path = require('path');
const P = 'file://' + path.resolve(__dirname, '../prototypen') + '/';
const OUT = path.join(require('os').tmpdir(), 'avereth-klickpruefung') + '/';
require('fs').mkdirSync(OUT, { recursive: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(`[error] ${m.text()}`); });
  p.on('pageerror', (e) => errs.push(`[pageerror] ${e.message}\n${e.stack?.split('\n').slice(0,3).join('\n')}`));
  const open = async (sc, settings) => {
    await p.goto(P + 'spielflaeche.html?szene=' + sc);
    if (settings) { await p.evaluate((s) => { localStorage.setItem('avereth-proto-settings', JSON.stringify(s)); }, settings); await p.reload(); }
    await p.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 30000 });
    await p.waitForTimeout(300);
  };
  const S = async (name) => p.screenshot({ path: OUT + name + '.png' });
  const ev = (f, a) => p.evaluate(f, a);
  const T = {};
  T.kampfstart = async () => {
    await open('goblins_sicht', { layout: 'hybrid', narr: 'spalte', bg: 'gedimmt', anim: 'voll', density: 'normal' });
    await p.click('#hotbar .hk:has-text("Kampf beginnen")');
    await p.keyboard.press('2');
    await p.waitForTimeout(200);
    const targets = await ev(() => [...document.querySelectorAll('#figures .fig.targetable')].map((x) => x.dataset.cf));
    await p.click('#figures [data-cf="mon.cregoblin_band_ford_3"]');
    await S('t_kampf_auswahl');
    const prev = await ev(() => document.querySelector('#right').innerText.slice(0, 600));
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1500); await S('t_kampf_choreo');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
    await p.waitForTimeout(400); await S('t_kampf_nach');
    return { targets, prev: prev.replace(/\n+/g, ' | ').slice(0, 300), mode: await ev(() => AV.state.mode), recorded: await ev(() => AV.last.recorded), phases: await ev(() => AV.last.phases), recs: await ev(() => AV.last.outcome?.records.length), hp: await ev(() => AV.view.status.hp) };
  };
  // Haupt- und Nebenaktion in einem Zug (Kanon §5): Angriff plus Ausweichen bzw. Schritt, Engine prüft die Phase
  T.neben = async () => {
    await open('goblins_r2');
    await p.keyboard.press('1'); await p.waitForTimeout(150);
    await p.click('#figures [data-cf="mon.cregoblin_band_ford_1"]'); await p.waitForTimeout(150);
    const choices = await ev(() => AV.Kampf.minorChoices().map((a) => a.key));
    const res = {};
    for (const key of choices) {
      await ev((k) => AV.Kampf.pickMinor(k), key);
      res[key] = await ev(() => ({ ok: AV.Kampf.check()?.ok, why: AV.Kampf.check()?.why, text: AV.Kampf.text() }));
    }
    const side = choices.find((k) => k.startsWith('sidestep')) || choices[0];
    await ev((k) => AV.Kampf.pickMinor(k), side); await p.click('#kfirst'); await p.waitForTimeout(100);
    const first = await ev(() => ({ ok: AV.Kampf.check()?.ok, text: AV.Kampf.text() }));
    await S('t_neben');
    if (!choices.length || !Object.values(res).some((r) => r.ok)) throw new Error('keine gültige Nebenaktion: ' + JSON.stringify(res));
    await p.click('#kexec');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 }); await p.waitForTimeout(300);
    const recs = await ev(() => (AV.last.outcome?.records || []).filter((r) => r.actor === 'pc').map((r) => r.kind + (r.skill_name ? ':' + r.skill_name : '')));
    if (!recs.some((k) => k.startsWith('sidestep') || k.startsWith('move'))) throw new Error('Nebenaktion nicht gebucht: ' + recs.join(','));
    return { choices, res, first, recs, recorded: await ev(() => AV.last.recorded) };
  };
  T.flaeche = async () => {
    await open('goblins_r2');
    await p.keyboard.press('3'); await p.waitForTimeout(150);
    await p.click('#lane [data-band="ENGAGED"]'); await p.waitForTimeout(150);
    await S('t_flaeche_vorschau');
    const inarea = await ev(() => [...document.querySelectorAll('#figures .fig.inarea')].length);
    await p.keyboard.press('Enter');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 }); await p.waitForTimeout(500);
    await S('t_flaeche_nach');
    return { inarea, recorded: await ev(() => AV.last.recorded), mode: await ev(() => AV.state.mode), narr: await ev(() => (AV.last.narration || '').slice(0, 80)), victory: await ev(() => !!document.querySelector('.victory')) };
  };
  T.tod = async () => {
    await open('goblins_r2');
    await p.click('#right [data-act="sidestep"]'); await p.keyboard.press('Enter');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 }); await p.waitForTimeout(500);
    await S('t_tod');
    return { dead: await ev(() => AV.view.status.dead), banner: await ev(() => document.querySelector('.victory')?.innerText.slice(0, 60)) };
  };
  T.boss = async () => {
    await open('waechter');
    await p.keyboard.press('2'); await p.waitForTimeout(100);
    await p.dblclick('#figures [data-cf="mon.old_crown_catacombs_c1_l1_e3"]');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 }); await p.waitForTimeout(500);
    await S('t_boss_nach');
    // Kein Pflichtklick nach dem Sieg (Kanon §10): Szene sofort zurück, das Banner fängt keine Klicks ab
    const uiMode = await ev(() => AV.ui.mode), blocks = await ev(() => getComputedStyle(document.querySelector('.victory')).pointerEvents !== 'none');
    if (uiMode !== 'szene' || blocks) throw new Error(`Siegkarte verlangt einen Klick (Modus ${uiMode}, blockiert ${blocks})`);
    return { recorded: await ev(() => AV.last.recorded), mode: await ev(() => AV.state.mode), uiMode, banner: await ev(() => document.querySelector('.victory')?.innerText.replace(/\n/g, ' ').slice(0, 160)) };
  };
  T.handel = async () => {
    await open('gasthaus');
    await p.click('#hotbar .hk:has-text("Handel")'); await p.waitForTimeout(200);
    await p.fill('[data-q="offer.t58.3|l1"]', '1');
    await p.waitForTimeout(100);
    const sum1 = await ev(() => document.getElementById('sum-offer.t58.3').innerText);
    await S('t_handel_gasthaus');
    await p.click('[data-accept="offer.t58.3"]'); await p.waitForTimeout(400);
    await S('t_handel_gebucht');
    return { sum1, recorded: await ev(() => AV.last.recorded), turn: await ev(() => AV.last.turn.items.map((i) => i.text)), gold: await ev(() => AV.view.status.gold) };
  };
  T.markt = async () => {
    await open('markt');
    await p.click('#hotbar .hk:has-text("Handel")'); await p.waitForTimeout(200);
    const sum = await ev(() => document.querySelector('[id^="sum-offer.t192"]')?.innerText);
    await S('t_markt_gebot');
    await p.click('[data-where="offer.t192.6|"]'); await p.waitForTimeout(500);
    await S('t_markt_textstelle');
    return { sum, marked: await ev(() => document.querySelector('#narr mark.ev')?.innerText) };
  };
  T.aufstieg = async () => {
    await open('aufstieg');
    await p.click('[data-open="aufstieg"]'); await p.waitForTimeout(400);
    for (const k of ['INT', 'INT', 'INT', 'WIL', 'WIL']) await p.click(`.ceremony [data-p="${k}"]`);
    await S('t_aufstieg');
    const pv = await ev(() => document.querySelector('.ceremony').innerText.replace(/\n+/g, ' | ').slice(0, 500));
    await p.click('#uassign'); await p.waitForTimeout(500);
    return { pv, stats: await ev(() => AV.state.entities.pc.sheet.stats), free: await ev(() => AV.view.growth.free), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 200)) };
  };
  T.eklasse = async () => {
    await open('eklasse');
    await p.click('[data-open="aufstieg"]'); await p.waitForTimeout(400);
    await S('t_eklasse');
    await p.click('.ceremony .choice[data-dev="class.e.arcane"]'); await p.waitForTimeout(600);
    return { cls: await ev(() => AV.view.status.cls), offers: await ev(() => AV.view.growth.offers.map((o) => o.name)), last: await ev(() => AV.last.events.map((e) => e.t).join(',')) };
  };
  T.rast = async () => {
    await open('zimmer');
    await p.click('#hotbar .hk:has-text("Rast")'); await p.waitForTimeout(300);
    await S('t_rast');
    await p.click('[data-rest="#rest until dawn"]'); await p.waitForTimeout(3200);
    await S('t_rast_nach');
    return { recorded: await ev(() => AV.last.recorded), clock: await ev(() => AV.view.status.clock), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 160)) };
  };
  T.rast2 = async () => {
    await open('gilde');
    await p.click('#hotbar .hk:has-text("Rast")'); await p.waitForTimeout(300);
    await p.click('[data-rest="#rest 120"]'); await p.waitForTimeout(3200);
    return { recorded: await ev(() => AV.last.recorded), clock: await ev(() => AV.view.status.clock), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 200)), phases: await ev(() => AV.last.phases) };
  };
  T.atlas = async () => {
    await open('aufbruch');
    await p.keyboard.press('m'); await p.waitForTimeout(400);
    await S('t_atlas_reich');
    await p.click('[data-z="ort"]'); await p.waitForTimeout(300); await S('t_atlas_ort');
    const id = 'loc.alderwatch.umland.the_cider_orchards_and_wood_edge_at_hollowbrook_hamlet_half_a_day_northeast_of_alderwatch';
    await p.click('[data-z="reich"]'); await p.waitForTimeout(200);
    await p.click(`[data-place="${id}"]`); await p.waitForTimeout(200);
    await S('t_atlas_ziel');
    const info = await ev(() => document.querySelector('.atlas .info').innerText.replace(/\n+/g, ' | '));
    await p.click('.atlas .info [data-way]'); await p.waitForTimeout(500);
    return { info: info.slice(0, 300), recorded: await ev(() => AV.last.recorded), at: await ev(() => AV.state.scene.at) };
  };
  T.atlas2 = async () => {
    await open('gilde');
    await p.keyboard.press('m'); await p.waitForTimeout(300);
    await p.click('[data-place="loc.alderwatch.verge"]'); await p.waitForTimeout(200);
    await p.check('.atlas .info [data-st]'); // „ungesehen bleiben“ nur für diesen Aufbruch (ENT-39: kein Dauerschleichen)
    await p.click('.atlas .info [data-way]'); await p.waitForTimeout(500);
    await S('t_reise_prototyp');
    const stealthAfter = await ev(() => AV.Atlas.stealth);
    if (stealthAfter !== false) throw new Error('Schleichhaken bleibt nach dem Aufbruch gesetzt');
    return { recorded: await ev(() => AV.last.recorded), ev: await ev(() => AV.last.events.map((e) => e.t).join(',')), at: await ev(() => AV.state.scene.at), phases: await ev(() => AV.last.phases), stealthAfter };
  };
  T.dungeonkarte = async () => {
    await open('katakombe');
    await p.click('#hotbar .hk:has-text("Karte")'); await p.waitForTimeout(300);
    await S('t_dungeonkarte');
    return { ok: await ev(() => document.querySelectorAll('.atlas [data-place]').length) };
  };
  T.buecher = async () => {
    await open('ende');
    const r = {};
    for (const [k, key] of [['charakter', 'c'], ['inventar', 'i'], ['chronik', 'j'], ['personen', 'p'], ['auftraege', 'q']]) {
      const t0 = Date.now(); await p.keyboard.press(key); await p.waitForTimeout(250); r[k] = Date.now() - t0; await S('t_buch_' + k); await p.keyboard.press('Escape');
    }
    return r;
  };
  T.auftrag = async () => {
    await open('gilde');
    await p.keyboard.press('q'); await p.waitForTimeout(200);
    await p.click('[data-accept="quest.a_lone_wolf_on_the_verge_road"]'); await p.waitForTimeout(400);
    return { recorded: await ev(() => AV.last.recorded), quests: await ev(() => AV.view.quests.map((q) => q.title + ':' + q.status)), ev: await ev(() => AV.last.events.map((e) => e.t).join(',')) };
  };
  T.varianten = async () => {
    const out = {};
    for (const [lay, narr] of [['vn', 'untertitel'], ['modus', 'spalte'], ['aplus', 'spalte'], ['hybrid', 'buch'], ['hybrid', 'aus']]) {
      await open('party', { layout: lay, narr, bg: 'voll', anim: 'voll', density: 'normal' });
      await S(`t_var_${lay}_${narr}`);
      out[lay + '/' + narr] = await ev(() => ({ vn: !!document.querySelector('#vnhud'), mh: !!document.querySelector('#modehud'), hm: !!document.querySelector('.hudmsg') }));
    }
    await open('goblins_r2', { layout: 'modus', narr: 'untertitel', bg: 'gedimmt', anim: 'voll', density: 'normal' });
    await S('t_var_modus_kampf');
    await open('gilde', { layout: 'hybrid', narr: 'spalte', bg: 'gedimmt', anim: 'voll', density: 'normal' });
    return out;
  };
  T.schmal = async () => {
    await p.setViewportSize({ width: 760, height: 820 });
    await open('gasthaus');
    await S('t_schmal');
    await p.click('[data-narrow="right"]', { timeout: 5000 }); await p.waitForTimeout(200); await S('t_schmal_szene');
    await p.setViewportSize({ width: 1600, height: 900 });
    return { ok: true };
  };
  T.erstellung = async () => {
    await p.goto(P + 'charaktererstellung.html'); await p.waitForFunction(() => !document.getElementById('boot'));
    await p.click('[data-cls="mage"]'); await p.click('[data-sk="mage.flame_lance"]'); await p.click('[data-sk="mage.arcane_wave"]');
    await p.waitForTimeout(200); await S('t_erstellung');
    await p.click('#go'); await p.waitForTimeout(200);
    return { sheet: await ev(() => document.querySelector('#sheet').innerText.replace(/\n+/g, ' | ').slice(0, 400)) };
  };
  for (const [k, f] of Object.entries(T)) {
    if (only && !only.includes(k)) continue;
    try { const r = await f(); console.log('✓', k, JSON.stringify(r)); } catch (e) { console.log('✗', k, e.message.split('\n')[0]); await S('fail_' + k); }
  }
  console.log('ERRORS', errs.length); errs.slice(0, 20).forEach((e) => console.log(e));
  await b.close();
})();
