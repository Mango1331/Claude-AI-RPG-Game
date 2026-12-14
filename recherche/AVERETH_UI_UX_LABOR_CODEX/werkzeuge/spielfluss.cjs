const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
// Eine Datei, keine externen Ressourcen. Browser erhält immer genau dieselben Bytes.
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
 const p=await browser.newPage({viewport:{width:1440,height:840}});
 const errors=[],results={};
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(9000);
 const file=fs.readFileSync(process.argv[2]);
 await p.route('**/*',r=>{
   if(r.request().isNavigationRequest() && r.request().url().split("?")[0]===start)return r.fulfill({contentType:'text/html; charset=utf-8',body:file});
   errors.push(r.request().url());return r.abort();
 });
 const start='http://127.0.0.1:4371/Avereth.html';
 const ev=(fn,v)=>p.evaluate(fn,v),click=s=>p.locator(s).first().click();
 await p.goto(start);
 assert.ok(await ev(()=>[...document.links].every(a=>a.pathname===location.pathname)));
 await click('a.card:has-text("Foliant")');
 await p.waitForSelector('#narr .prose');assert.equal(await ev(()=>AV.settings.layout),'foliant');
 await click('.brand');
 await click('header a');await click('[data-cls="mage"]');
 await click('[data-sk="mage.flame_lance"]');await click('[data-sk="mage.arcane_wave"]');
 await click('#go');await click('#sheet a');
 await p.waitForSelector('#narr .prose');assert.equal(await ev(()=>AV.scene.key),'gilde');
 const select=async name=>{await click('#btn-scenes');await click('[data-sc="'+name+'"]')};
 await select('stadt');
 await click('#recnext');
 assert.equal(await ev(()=>AV.view.atlas.here),'loc.alderwatch.guild_hall');
 for(let i=0;i<5;i++)await click('#recnext');
 assert.equal(await ev(()=>AV.chat.length),17);
 await click('#recnext');
 assert.ok(await ev(()=>AV.last.outcome.summary && !AV.view.combat && AV.view.growth.free===5));
 results.route='5 → 19, Gilde, Auftrag, Überfall, Stufe 2';
 await select('jagd');
 const first=await ev(()=>AV.view.people.length);await click('#recnext');
 assert.equal(first,0);assert.equal(await ev(()=>AV.view.people.length),3);
 await click('[data-skin=foliant]');assert.equal(await ev(()=>AV.chat.length),181);
 await click('[data-skin=buehne]');
 await click('#tone');
 assert.ok(await ev(()=>AV.media.ambientPlayer.key.startsWith('Demo')&&AV.media.musicPlayer.key.startsWith('Demo')&&AV.media.context.state==='running'));
 await click('#tone');assert.ok(await ev(()=>!AV.media.musicPlayer && !AV.media.ambientPlayer));
 results.audio='zwei Demokanäle gestartet und gestoppt';
 await select('gruppe');await click('.hk:has-text("Aufstellung")');
 assert.equal(await p.locator('.ranks>div').count(),7);assert.equal(await p.locator('.line>div').count(),7);
 await p.keyboard.press('Escape');
 await select('goblins_r2');await p.keyboard.press('3');await click('[data-band=ENGAGED]');
 await click('[data-skin=foliant]');assert.equal(await p.locator('.inarea').count(),4);
 await click('#quick');assert.equal(await ev(()=>AV.chat.length),45);
 assert.ok(await ev(()=>AV.last.recorded));
 await select('gasthaus');await click('.hk:has-text("Handel")');
 await p.fill('[data-q="offer.t58.3|l1"]','1');await click('[data-accept="offer.t58.3"]');
 assert.ok(await ev(()=>!AV.last.recorded && AV.view.status.gold===178 && document.querySelector('#recnext').disabled));
 await select('zimmer');await click('.hk:has-text("Rast")');await click('[data-rest="#rest until dawn"]');
 assert.equal(await p.locator('.effect.plus').count(),1);
 await select('katakombe');
 await click('#btn-settings');await click('[data-set="anim"][data-val="sofort"]');await click('#btn-settings');
 await click('.hk:has-text("Kampf beginnen")');await p.keyboard.press('2');await click('#quick');
 assert.equal(await p.locator('.effect').count(),0);
 assert.ok(await ev(()=>AV.last.recorded && AV.ui.mode==='szene'));
 results.battle='Fläche, Handel, Heilung, Animation aus, Party und Jagd';
 // Dieselbe Anzeige auch nach Änderung eines verdeckten Gegners. Zum
 // Vergleich gehören SVG, Titel, Wahlzustand, Initiative, Log und Effektknoten.
 await select('goblins_r2');
 await click('#btn-settings');await click('[data-set=anim][data-val=voll]');await click('#btn-settings');
 const protection=await ev(()=>{
   const {E,V}=AV.boot,s=AV.state,id='mon.cregoblin_band_ford_4';
   const events=structuredClone(E.rec(AV.chat[41]).events);
   const record=events.find(e=>e.t==='outcome.recorded').d.outcome;
   s.scene.concealed=[id];
   const draw=()=>{
     AV.view=V.situation(AV.chat,43,s);AV.last.outcome=V.outcomeOf(events,s);
     AV.Kampf.pickSkill('mage.arcane_wave');AV.Kampf.pickBand('ENGAGED');
     AV.effects(AV.last.outcome);
     const fields=['figures','lane','combatbar','right','hotbar','fx'];
     return {html:fields.map(i=>document.getElementById(i).innerHTML).join('|'),
       n:document.querySelectorAll('.inarea').length, effects:document.querySelectorAll('.effect').length};
   };
   const before=draw();
   s.entities[id].name='SECRET';
   const foe=s.encounter.combatants[id];foe.label='SECRET';foe.current.hp=189;
   record.records.find(a=>a.actor===id).skill_name='SECRET';
   s.encounter.order=[id,...s.encounter.order.filter(k=>k!==id)];
   record.board.labels[id]='SECRET';
   const after=draw();
   return {same:before.html===after.html,targets:after.n,animated:after.effects>0,
     clean:!after.html.includes('SECRET')&&!after.html.includes(id)};
 });
 assert.deepEqual(protection,{same:true,targets:3,animated:true,clean:true});
 results.sicht=protection;
 // Rein grafische Helferprobe ohne Mechanik oder zusätzlichen Spieleintrag.
 const paired=await ev(()=>{
   const helper={id:'hilfe',side:'ally'},foe={id:'ziel',side:'hostile',band:'SHORT'};
   const pos=Stage.places([helper,foe]);
   return pos.hilfe.x!==pos.ziel.x && Stage.distance(helper)==='' &&
     Stage.distance(foe)!=='' && JSON.stringify(pos)===JSON.stringify(Stage.places([helper,{...foe,band:'LONG'}]));
 });
 assert.equal(paired,true);results.helferLayout=paired;
 const sizes=[];
 for(const width of [760,1024,1180,1440,1920]){
  await p.setViewportSize({width,height:820});
  for(const layout of ['buehne','foliant']){
    await click('[data-skin='+layout+']');
    const arr=[];
    for(const key of ['gilde','goblins_r2','ende']){
      const box=await ev(async k=>{
        await AV.loadScene(k);
        const q=s=>document.querySelector(s),n=q('#narr'),r=n.getBoundingClientRect();
        n.scrollTop=n.scrollHeight;
        const top=q('#top'),bottom=q('#bottom');
        const fit=top.scrollWidth<=top.clientWidth+1&&bottom.scrollWidth<=bottom.clientWidth+1;
        return {width:r.width,fit,overflow:n.scrollWidth>n.clientWidth+1,visible:r.height>300,
          targets:[...document.querySelectorAll('.fig:not(.out)')].every(b=>{
           const f=b.getBoundingClientRect();return document.elementFromPoint(f.x+f.width/2,f.y+f.height/2)?.closest('.fig')===b;
          })};
      },key);
      arr.push(box);
    }
    sizes.push({width,layout,arr});console.log(width,layout,JSON.stringify(arr));
    assert.ok(arr.every(a=>a.fit && a.visible && !a.overflow && a.targets && a.width===arr[0].width));
  }
 }
 assert.deepEqual(errors,[]);
 await browser.close();
 fs.writeFileSync(__dirname+'/../daten/spielfluss.json',JSON.stringify({results,sizes,errors},null,2)+'\n');
})().catch(err=>{console.error(err);process.exit(1)});
