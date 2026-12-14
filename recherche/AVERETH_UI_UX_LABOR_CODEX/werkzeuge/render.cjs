// Fortsetzung von Phase II. 00–28 behalten die Vergleichsnummern.
// LAB_URL (optional) ist die lokale URL des Ordners prototypen mit abschließendem Slash.
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const source=process.env.LAB_URL || require('node:url').pathToFileURL(path.resolve(__dirname,'../prototypen')+'/').href;
const out=path.resolve(__dirname,'../bilder');
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  const p=await browser.newPage({viewport:{width:1600,height:900}});
  p.setDefaultTimeout(9000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith(source) && !/^(data:|blob:)/.test(r.url()) && !r.url().endsWith('favicon.ico')) errors.push(r.url())});
  const ev=(fn,v)=>p.evaluate(fn,v);
  const click=s=>p.locator(s).first().click(), key=k=>p.keyboard.press(k);
  const shot=async(name)=>{
    await ev(async()=>{await document.fonts.ready;
      // Für identische Motivhelligkeit erst den abgeschlossenen Ortswechsel aufnehmen.
      const back=document.querySelector('#backdrop');
      if(back) await Promise.allSettled(back.getAnimations({subtree:true}).map(a=>a.finished));
      await Promise.allSettled(document.getAnimations().filter(a=>['pop','fadein','wipe'].includes(a.animationName)).map(a=>a.finished));
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
    await p.screenshot({path:path.join(out,name+'.jpg'),quality:87});console.log(name);
  };
  const scene=(key,opts={})=>ev(async({key,opts})=>{
    Object.assign(AV.settings,{layout:'buehne',bg:'voll',fig:'sprite',narr:'spalte',anim:'voll',density:'normal'},opts);
    AV.applySettings();await AV.loadScene(key);document.querySelector('#right').scrollTop=0;
  },{key,opts});
  await p.goto(source+'index.html');await shot('00_startseite');
  await click('a.card');await p.waitForFunction(()=>window.AV?.view && !document.querySelector('#boot'));
  await ev(async()=>{const img=new Image();img.src='kulissen.png';await img.decode()});
  await scene('gilde');await shot('01_szene_gildenhalle');
  await scene('katakombe');await shot('02_szene_katakombe');
  await scene('goblins_sicht');await click('.hk:has-text("Kampf beginnen")');await key('2');
  await click('[data-cf$="_3"]');await shot('03_kampf_zielwahl_vorschau');
  await click('#quick');
  // Nur im Fotografen: den tatsächlich erzeugten, nicht blockierenden Film anhalten.
  await ev(()=>{
    const flight=document.querySelector('#fx .lance').getAnimations()[0].effect.getTiming();
    for(const a of document.querySelector('#fx').getAnimations({subtree:true})){
      a.pause();a.currentTime=flight.delay+flight.duration*.46;
    }
  });
  assert.equal(await p.locator('#fx .lance').count(),1);
  await shot('04_kampf_choreografie');
  await ev(()=>document.querySelector('#fx').replaceChildren());await shot('05_kampf_zugergebnis');
  await scene('goblins_r2');await key('3');await click('[data-band="ENGAGED"]');await shot('06_kampf_flaechenvorschau');
  await scene('waechter');await key('2');await click('#quick');await p.waitForSelector('.victory');await shot('07_kampf_sieg');
  await scene('goblins_r2');await click('#right [data-act="sidestep"]');await click('#quick');await p.waitForSelector('.victory');await shot('08_kampf_gefallen');
  await scene('gasthaus');await click('.hk:has-text("Handel")');await p.fill('[data-q="offer.t58.3|l1"]','1');await shot('09_handel_gasthaus_menge');
  await scene('markt');await click('.hk:has-text("Handel")');await click('[data-where="offer.t192.6|"]');
  await p.waitForSelector('mark.ev');await ev(()=>document.querySelector('mark.ev').scrollIntoView({block:'center',behavior:'instant'}));await shot('10_handel_markt_textbeleg');
  await scene('aufbruch');await key('m');await click('[data-place$="northeast_of_alderwatch"]');await shot('11_atlas_reich_ziel');
  await click('[data-z="ort"]');await shot('12_atlas_ort');
  await scene('katakombe');await click('.hk:has-text("Karte")');await shot('13_atlas_dungeon');
  await scene('gilde');await key('m');await click('[data-place="loc.alderwatch.verge"]');await click('.atlas .info [data-way]');await shot('14_zug_phasen_reise');
  await scene('aufstieg');await click('[data-open="aufstieg"]');
  for(const k of ['INT','INT','INT','WIL','WIL'])await click('[data-p="'+k+'"]');await shot('15_aufstieg_zeremonie');
  await scene('eklasse');await click('[data-open="aufstieg"]');await shot('16_klassenwahl');
  await scene('zimmer');await click('.hk:has-text("Rast")');await shot('17_rast');
  await scene('ende');let i=18;
  for(const [k,title] of Object.entries({c:'charakter',i:'inventar',j:'chronik',p:'personen',q:'auftraege'})){
    await key(k);await p.waitForSelector('.book .on[data-tab="'+title+'"]');await shot(i+++'_buch_'+title);await key('Escape');
  }
  for(const [n,k,layout,narr] of [['23_absatzseiten','party','vn','untertitel'],['24_modus','goblins_r2','modus','untertitel'],['25_a_plus','party','aplus','spalte'],['26_buch','gilde','hybrid','buch']]){
    await scene(k,{layout,narr});await shot(n);
  }
  await p.setViewportSize({width:760,height:820});await scene('gasthaus');await shot('27_schmal_760');
  await p.setViewportSize({width:1600,height:900});
  for(const sc of ['gilde','goblins_r2','jagd','waechter','gasthaus','gruppe']){
    for(const layout of ['buehne','foliant']){
      await scene(sc,{layout});
      if(sc==='gruppe')await click('.hk:has-text("Aufstellung")');
      await shot(layout+'-'+sc);
    }
  }
  for(const fig of ['sprite','token','silhouette']){
    await scene('goblins_r2',{fig});await shot('stil-'+fig);
  }
  for(const bg of ['aus','gedimmt']){
    await scene('goblins_r2',{bg});await shot('bild-'+bg);
  }
  await p.goto(source+'charaktererstellung.html');await click('[data-cls="mage"]');
  await click('[data-sk="mage.flame_lance"]');await click('[data-sk="mage.arcane_wave"]');
  await shot('28_charaktererstellung');
  await browser.close();assert.deepEqual(errors,[]);
})().catch(e=>{console.error(e);process.exit(1)});
