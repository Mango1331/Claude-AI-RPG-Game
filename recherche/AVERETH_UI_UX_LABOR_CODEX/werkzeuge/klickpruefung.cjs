// Automatische Klickprüfung der Prototypen (Playwright/Chromium). Forschung, kein Produkttest.
//   node klickpruefung.cjs            – alle Abläufe
//   node klickpruefung.cjs kampfstart,handel – nur diese
// Bildschirmfotos landen im temporären Verzeichnis des Systems (avereth-klickpruefung/).
const { chromium } = require('playwright');
const path = require('path');
const P = process.env.LAB_URL || 'file://' + path.resolve(__dirname, '../prototypen') + '/';
const OUT = path.join(require('os').tmpdir(), 'avereth-klickpruefung') + '/';
require('fs').mkdirSync(OUT, { recursive: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;
(async () => {
  const b = await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000); const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(`[error] ${m.text()}`); });
  p.on('pageerror', (e) => errs.push(`[pageerror] ${e.message}\n${e.stack?.split('\n').slice(0,3).join('\n')}`));
  const open = async (sc, settings) => {
    await p.goto(P + 'spielflaeche.html?szene=' + sc);
    if (settings) { await p.evaluate((s) => { localStorage.setItem('avereth-lab-settings', JSON.stringify(s)); }, settings); await p.goto(P + 'spielflaeche.html?szene=' + sc); }
    await p.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 30000 });

  };
  const S = async (name) => p.screenshot({ path: OUT + name + '.png' });
  const ev = (f, a) => p.evaluate(f, a);
  const assert = require('node:assert/strict');
  const T = {}, results = {};
  const checks = {
    kampfstart:r=>!r.recorded && r.targets.length===4 && r.mode==='combat' && r.hp.v===38 && r.phases.world==='open' && r.recs===9,
    neben:r=>!r.recorded && r.first.ok && r.recs.join()==='sidestep,attack:Basic Attack',
    flaeche:r=>r.inarea===4 && r.recorded && r.mode==='combat' && /wave broke/.test(r.narr) && !r.victory,
    tod:r=>r.dead && /GEFALLEN/.test(r.banner),
    boss:r=>r.recorded && r.mode==='story' && /SIEG.*Warden.*630/.test(r.banner),
    handel:r=>!r.recorded && /15 gold/.test(r.sum1) && r.gold===178 && r.turn.includes('Münzen −15 gold'),
    markt:r=>/does not bind/.test(r.sum) && /Thirty-seven/.test(r.marked) && r.disabled && r.unchanged,
    aufstieg:r=>r.stats.INT===14 && r.stats.WIL===8 && r.free===5,
    eklasse:r=>r.cls==="Spellweaver's Insight" && r.last.includes('class.evolved') && r.offers.includes('Ascendant Flame Lance'),
    rast:r=>r.recorded && r.clock==='Day 2, 06:00',
    rast2:r=>!r.recorded && r.clock==='Day 1, 11:15' && r.phases.narr==='skip',
    atlas:r=>r.recorded && r.at.endsWith('northeast_of_alderwatch') && r.at.includes('hollowbrook'),
    atlas2:r=>!r.recorded && r.at==='loc.alderwatch.guild_hall' && r.ev.includes('cmd.resolved') && r.phases.world==='open' && r.stealthAfter===false,
    dungeonkarte:r=>r.ok===4,
    buecher:r=>Object.keys(r).length===5,
    auftrag:r=>!r.recorded && r.quests.includes('A Lone Wolf on the Verge Road:active') && r.ev.includes('quest.status'),
    varianten:r=>r['vn/untertitel'].vn && r['modus/spalte'].mh && r['aplus/spalte'].hm && !r['hybrid/aus'].vn && !r['hybrid/buch'].hm,
    schmal:r=>r.ok,
    erstellung:r=>/Alaric Red.*Mage.*HP . 80.*MP . 72/.test(r.sheet) && r.ok,
    modell:r=>r.attempts.includes('party_decision') && r.unchanged,
    kurz:r=>r.ended && r.ui==='szene' && r.recorded && r.skill==='mage.flame_lance'
  };
  T.kampfstart = async () => {
    await open('goblins_sicht', { layout: process.env.LAB_DESIGN || 'buehne', narr: 'spalte', bg: 'gedimmt', anim: 'sofort', density: 'normal' });
    await p.click('#hotbar .hk:has-text("Kampf beginnen")');
    await p.keyboard.press('2');

    const targets = await ev(() => [...document.querySelectorAll('#figures .fig.targetable')].map((x) => x.dataset.cf));
    await p.click('#figures [data-cf="mon.cregoblin_band_ford_3"]');
    await S('t_kampf_auswahl');
    const prev = await ev(() => document.querySelector('#right').innerText.slice(0, 600));
    await p.keyboard.press('Enter');
     await S('t_kampf_choreo');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
     await S('t_kampf_nach');
    return { targets, prev: prev.replace(/\n+/g, ' | ').slice(0, 300), mode: await ev(() => AV.state.mode), recorded: await ev(() => AV.last.recorded), phases: await ev(() => AV.last.phases), recs: await ev(() => AV.last.outcome?.records.length), hp: await ev(() => AV.view.status.hp) };
  };
  // Haupt- und Nebenaktion in einem Zug (Kanon §5): Angriff plus Ausweichen bzw. Schritt, Engine prüft die Phase
  T.neben = async () => {
    await open('goblins_r2');
    await p.keyboard.press('1');
    await p.click('#figures [data-cf="mon.cregoblin_band_ford_1"]');
    const choices = await ev(() => AV.Kampf.minorChoices().map((a) => a.key));
    const res = {};
    for (const key of choices) {
      await ev((k) => AV.Kampf.pickMinor(k), key);
      res[key] = await ev(() => ({ ok: AV.Kampf.check()?.ok, why: AV.Kampf.check()?.why, text: AV.Kampf.text() }));
    }
    const side = choices.find((k) => k.startsWith('sidestep')) || choices[0];
    await ev((k) => AV.Kampf.pickMinor(k), side); await p.click('#kfirst');
    const first = await ev(() => ({ ok: AV.Kampf.check()?.ok, text: AV.Kampf.text() }));
    await S('t_neben');
    if (!choices.length || !Object.values(res).some((r) => r.ok)) throw new Error('keine gültige Nebenaktion: ' + JSON.stringify(res));
    await p.click('#kexec');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
    const recs = await ev(() => (AV.last.outcome?.records || []).filter((r) => r.actor === 'pc').map((r) => r.kind + (r.skill_name ? ':' + r.skill_name : '')));
    if (!recs.some((k) => k.startsWith('sidestep') || k.startsWith('move'))) throw new Error('Nebenaktion nicht gebucht: ' + recs.join(','));
    return { choices, res, first, recs, recorded: await ev(() => AV.last.recorded) };
  };
  T.flaeche = async () => {
    await open('goblins_r2');
    await p.keyboard.press('3');
    await p.click('#lane [data-band="ENGAGED"]');
    await S('t_flaeche_vorschau');
    const inarea = await ev(() => [...document.querySelectorAll('#figures .fig.inarea')].length);
    await p.keyboard.press('Enter');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
    await S('t_flaeche_nach');
    return { inarea, recorded: await ev(() => AV.last.recorded), mode: await ev(() => AV.state.mode), narr: await ev(() => (AV.last.narration || '').slice(0, 80)), victory: await ev(() => !!document.querySelector('.victory')) };
  };
  T.tod = async () => {
    await open('goblins_r2');
    await p.click('#right [data-act="sidestep"]'); await p.keyboard.press('Enter');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
    await S('t_tod');
    return { dead: await ev(() => AV.view.status.dead), banner: await ev(() => document.querySelector('.victory')?.innerText.slice(0, 60)) };
  };
  T.boss = async () => {
    await open('waechter');
    await p.keyboard.press('2');
    await p.dblclick('#figures [data-cf="mon.old_crown_catacombs_c1_l1_e3"]');
    await p.waitForFunction(() => !AV.Kampf.playing, null, { timeout: 30000 });
    await S('t_boss_nach');
    // Kein Pflichtklick nach dem Sieg (Kanon §10): Szene sofort zurück, das Banner fängt keine Klicks ab
    const uiMode = await ev(() => AV.ui.mode), blocks = await ev(() => getComputedStyle(document.querySelector('.victory')).pointerEvents !== 'none');
    if (uiMode !== 'szene' || blocks) throw new Error(`Siegkarte verlangt einen Klick (Modus ${uiMode}, blockiert ${blocks})`);
    return { recorded: await ev(() => AV.last.recorded), mode: await ev(() => AV.state.mode), uiMode, banner: await ev(() => document.querySelector('.victory')?.innerText.replace(/\n/g, ' ').slice(0, 160)) };
  };
  T.handel = async () => {
    await open('gasthaus');
    await p.click('#hotbar .hk:has-text("Handel")');
    await p.fill('[data-q="offer.t58.3|l1"]', '1');

    const sum1 = await ev(() => document.getElementById('sum-offer.t58.3').innerText);
    await S('t_handel_gasthaus');
    await p.click('[data-accept="offer.t58.3"]');
    await S('t_handel_gebucht');
    return { sum1, recorded: await ev(() => AV.last.recorded), turn: await ev(() => AV.last.turn.items.map((i) => i.text)), gold: await ev(() => AV.view.status.gold) };
  };
  T.markt = async () => {
    await open('markt');
    await p.click('#hotbar .hk:has-text("Handel")');
    const disabled = await ev(()=>!document.querySelector('[data-accept^="offer.t192"]:enabled'));
    const sum = await ev(() => document.querySelector('[id^="sum-offer.t192"]')?.innerText);
    await S('t_markt_gebot');
    await p.click('[data-where="offer.t192.6|"]');
    await S('t_markt_textstelle');
    return { sum,disabled,unchanged:await ev(()=>AV.chat.length===193), marked: await ev(() => document.querySelector('#narr mark.ev')?.innerText) };
  };
  T.aufstieg = async () => {
    await open('aufstieg');
    await p.click('[data-open="aufstieg"]');
    for (const k of ['INT', 'INT', 'INT', 'WIL', 'WIL']) await p.click(`.ceremony [data-p="${k}"]`);
    await S('t_aufstieg');
    const pv = await ev(() => document.querySelector('.ceremony').innerText.replace(/\n+/g, ' | ').slice(0, 500));
    await p.click('#uassign');
    assert.ok(await p.isDisabled('#uassign'));
    assert.equal(await ev(()=>Object.keys(AV.Aufstieg.add).length),0);
    const count=await ev(()=>AV.chat.length);
    await ev(()=>AV.Aufstieg.assign());
    assert.equal(await ev(()=>AV.chat.length),count);
    return { pv, stats: await ev(() => AV.state.entities.pc.sheet.stats), free: await ev(() => AV.view.growth.free), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 200)) };
  };
  T.eklasse = async () => {
    await open('eklasse');
    await p.click('[data-open="aufstieg"]');
    await S('t_eklasse');
    await p.click('.ceremony .choice[data-dev="class.e.arcane"]');
    assert.ok(await ev(()=>!!document.querySelector('.ceremony') && (AV.settings.anim==='voll' || !document.querySelector('.flash'))));
    return { cls: await ev(() => AV.view.status.cls), offers: await ev(() => AV.view.growth.offers.map((o) => o.name)), last: await ev(() => AV.last.events.map((e) => e.t).join(',')) };
  };
  T.rast = async () => {
    await open('zimmer');
    await p.click('#hotbar .hk:has-text("Rast")');
    await S('t_rast');
    await p.click('[data-rest="#rest until dawn"]');
    await S('t_rast_nach');
    return { recorded: await ev(() => AV.last.recorded), clock: await ev(() => AV.view.status.clock), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 160)) };
  };
  T.rast2 = async () => {
    await open('gilde');
    await p.click('#hotbar .hk:has-text("Rast")');
    await p.click('[data-rest="#rest 120"]');
    return { recorded: await ev(() => AV.last.recorded), clock: await ev(() => AV.view.status.clock), narr: await ev(() => document.querySelector('#narr').innerText.slice(0, 200)), phases: await ev(() => AV.last.phases) };
  };
  T.atlas = async () => {
    await open('aufbruch');
    await p.keyboard.press('m');
    await S('t_atlas_reich');
    await p.click('[data-z="ort"]');  await S('t_atlas_ort');
    const id = 'loc.alderwatch.umland.the_cider_orchards_and_wood_edge_at_hollowbrook_hamlet_half_a_day_northeast_of_alderwatch';
    await p.click('[data-z="reich"]');
    await p.click(`[data-place="${id}"]`);
    await S('t_atlas_ziel');
    const info = await ev(() => document.querySelector('.atlas .info').innerText.replace(/\n+/g, ' | '));
    await p.click('.atlas .info [data-way]');
    return { info: info.slice(0, 300), recorded: await ev(() => AV.last.recorded), at: await ev(() => AV.state.scene.at) };
  };
  T.atlas2 = async () => {
    await open('gilde');
    await p.keyboard.press('m');
    await p.click('[data-place="loc.alderwatch.verge"]');
    await p.check('.atlas .info [data-st]');
    await p.keyboard.press('Escape');
    await p.keyboard.press('m');
    await p.click('[data-place="loc.alderwatch.verge"]');
    assert.equal(await p.isChecked('.atlas .info [data-st]'),false);
    await p.check('.atlas .info [data-st]'); // „ungesehen bleiben“ nur für diesen Aufbruch (ENT-39: kein Dauerschleichen)
    await p.click('.atlas .info [data-way]');
    await S('t_reise_prototyp');
    const stealthAfter = await ev(() => AV.Atlas.stealth);
    if (stealthAfter !== false) throw new Error('Schleichhaken bleibt nach dem Aufbruch gesetzt');
    return { recorded: await ev(() => AV.last.recorded), ev: await ev(() => AV.last.events.map((e) => e.t).join(',')), at: await ev(() => AV.state.scene.at), phases: await ev(() => AV.last.phases), stealthAfter };
  };
  T.dungeonkarte = async () => {
    await open('katakombe');
    await p.click('#hotbar .hk:has-text("Karte")');
    await S('t_dungeonkarte');
    return { ok: await ev(() => document.querySelectorAll('.atlas [data-place]').length) };
  };
  T.buecher = async () => {
    await open('ende');
    const r = {};
    for (const [k, key] of [['charakter', 'c'], ['inventar', 'i'], ['chronik', 'j'], ['personen', 'p'], ['auftraege', 'q']]) {
      const t0 = Date.now(); await p.keyboard.press(key); await p.waitForSelector('#ov .book .on[data-tab="'+k+'"]');assert.ok(await p.locator('#ov .pages').innerText()); r[k] = Date.now() - t0; await S('t_buch_' + k); await p.keyboard.press('Escape');
    }
    return r;
  };
  T.auftrag = async () => {
    await open('gilde');
    await p.keyboard.press('q');
    await p.click('[data-accept="quest.a_lone_wolf_on_the_verge_road"]');
    return { recorded: await ev(() => AV.last.recorded), quests: await ev(() => AV.view.quests.map((q) => q.title + ':' + q.status)), ev: await ev(() => AV.last.events.map((e) => e.t).join(',')) };
  };
  T.varianten = async () => {
    const out = {};
    for (const [lay, narr] of [['vn', 'untertitel'], ['modus', 'spalte'], ['aplus', 'spalte'], ['hybrid', 'buch'], ['hybrid', 'aus']]) {
      await open('party', { layout: lay, narr, bg: 'voll', anim: 'sofort', density: 'normal' });
      await S(`t_var_${lay}_${narr}`);
      out[lay + '/' + narr] = await ev(() => ({ vn: !!document.querySelector('#vnhud'), mh: !!document.querySelector('#modehud'), hm: !!document.querySelector('.hudmsg') }));
    }
    await open('goblins_r2', { layout: 'modus', narr: 'untertitel', bg: 'gedimmt', anim: 'sofort', density: 'normal' });
    await S('t_var_modus_kampf');
    await open('gilde', { layout: process.env.LAB_DESIGN || 'buehne', narr: 'spalte', bg: 'gedimmt', anim: 'sofort', density: 'normal' });
    return out;
  };
  T.schmal = async () => {
    await p.setViewportSize({ width: 760, height: 820 });
    await open('gasthaus');
    await S('t_schmal');
    await p.click('[data-narrow="right"]', { timeout: 5000 });  await S('t_schmal_szene');
    assert.ok(await p.locator('#ov [data-person]').count());
    await p.setViewportSize({ width: 1600, height: 900 });
    return { ok: true };
  };
  T.erstellung = async () => {
    await p.goto(P + 'charaktererstellung.html'); await p.waitForFunction(() => !document.getElementById('boot'));
    await p.click('[data-cls="mage"]'); await p.click('[data-sk="mage.flame_lance"]'); await p.click('[data-sk="mage.arcane_wave"]');
     await S('t_erstellung');
    await p.click('#go');
    return {ok:await ev(()=>document.querySelector("#sheet .good").innerText.includes("creation.completed")), sheet: await ev(() => document.querySelector('#sheet').innerText.replace(/\n+/g, ' | ').slice(0, 400)) };
  };
  T.modell=async()=>{
    await open('gilde');
    await ev(()=>document.querySelector('[data-invite]').click());
    await p.waitForFunction(()=>!AV.busy);
    return ev(()=>({attempts:AV.requests,unchanged:AV.chat.length===13}));
  };
  T.kurz=async()=>{
    await open('katakombe');
    await p.click('#hotbar .hk:has-text("Kampf beginnen")');
    await p.keyboard.press('2');
    await p.click('[data-cf="mon.old_crown_catacombs_c1_l1_e2"]');
    await p.click('#kexec');
    return ev(()=>({ui:AV.ui.mode,ended:AV.last.events.some(e=>e.t==='encounter.ended'),recorded:AV.last.recorded,skill:AV.last.outcome.records.find(r=>r.actor==='pc')?.skill}));
  };
  if(only) for(const key of only) if(!Object.hasOwn(T,key)) errs.push('Unbekannter Test '+key);
  for(const [k,f] of Object.entries(T)){
    if(only && !only.includes(k))continue;
    try {
      const r=await f();
      assert.ok(checks[k](r),JSON.stringify(r));
      const data=await ev(()=>window.AV?.requests?{modelRequests:AV.requests,foldMs:AV.foldMs,actionMs:AV.actionMs}:null);
      if(k!=='modell' && data)assert.deepEqual(data.modelRequests,[]);
      results[k]={ok:true,...data,...(k==='buecher'?{booksMs:r}:{})};
      console.log('✓',k,JSON.stringify(results[k]));
    } catch(e){errs.push(k+' '+e.message);console.error('✗',k,e.message);await S('fail_'+k).catch(()=>{});}
  }
  await b.close();
  if(errs.length){console.error(errs);process.exitCode=1;}
  if(process.env.RESULTS)require('fs').writeFileSync(process.env.RESULTS,JSON.stringify({results,errs},null,2)+'\n');
})().catch(e=>{console.error(e);process.exit(1)});
