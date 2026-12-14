import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url));
export async function probe({page,calls,idle,out,hold,turns,hud,pageErrors,media}) {
  const results={}, save=()=>fs.writeFileSync(path.join(out,'frame.json'),JSON.stringify(results,null,2));
  const check=(key,value)=>{results[key]=value;console.log(key,JSON.stringify(value));save()};
  const shot=name=>page.screenshot({path:path.join(out,'st-'+name+'.jpg'),quality:86});
  const ev=f=>page.evaluate(f), click=s=>page.locator(s).last().click();
  const status=async()=>ev(async()=>{
    const c=SillyTavern.getContext(), {foldChat,rec}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
    const s=foldChat(c.chat).state, u=c.chat.findLast(m=>m.is_user), a=rec(u), m=c.chat.at(-1);
    return {n:c.chat.length,swipe:m.swipe_id,x:rec(m)?.extraction?.status,mp:s.entities.pc.sheet.mp,
      mode:s.mode,place:s.scene.at,typed:!!a?.action_input_hash,turns:a?.events?.filter(e=>e.t==='turn.begun').length,
      events:c.chat.reduce((n,m)=>n+(rec(m)?.events?.length||0),0), prefix:AverethEngine.E.actionPrefix(c.chat),
      same:frame.view.status.mp.v===s.entities.pc.sheet.mp && frame.view.atlas.here===s.scene.at};
  });
  const sequence=n=>calls.slice(n).map(c=>c.purpose);
  const ready=async()=>{await idle();await page.waitForFunction(()=>!frame.locked)};
  const waitPurpose=async(n,p)=>{for(let i=0;i<200;i++){if(sequence(n).includes(p))return;await page.waitForTimeout(50)}throw Error(p+' fehlt '+sequence(n))};
  page.setDefaultTimeout(7500);
  await page.setViewportSize({width:1550,height:940});
  for(const name of ['../prototypen/engine/avereth_engine_289.js','../prototypen/js/figuren.js','../prototypen/js/stage.js','rahmen.js'])
    await page.addScriptTag({path:path.join(here,name)});
  await page.addStyleTag({path:path.join(here,'rahmen.css')});
  await page.evaluate(async img=>{
    window.original=[...document.querySelectorAll('#chat,#sheld,#send_textarea,#form_sheld')];
    window.frame=await mountFrame(img);
  },'data:image/png;base64,'+fs.readFileSync(path.join(here,'../prototypen/kulissen.png')).toString('base64'));
  await ready();
  if(process.env.LAB_MEDIA){
    check('media',await media());check('mounted',await ev(()=>frame.active));assert.ok(Object.values(results.media).every(Boolean));return;
  }
  const input='#send_textarea', send='#send_but';
  let n=calls.length;
  await click('#sheetLab');await page.waitForSelector('[data-book]:visible');
  assert.match(await page.locator('#av-lab [data-book]').innerText(),/Kampfwerte.*MATK/);
  await click('#bagLab'); assert.ok((await page.locator('#av-lab [data-book]').innerText()).length>4);await shot('inventar');await click('#bagLab');
  await page.fill(input,'cijpq m123');await page.locator(input).press('ArrowLeft');
  check('keyboard',await page.inputValue(input)==='cijpq m123' && calls.length===n);
  await page.fill(input,turns[0].player);
  await page.locator(input).press('Enter');
  await waitPurpose(n,'narrator');await ready();
  check('free',{...await status(),calls:sequence(n)});
  await shot('ort');
  await click('#lanceLab');
  await click('[data-avereth-aim="mon.barkscorpion_1"],[data-avereth-select-target="mon.barkscorpion_1"]:not([disabled])');
  await page.selectOption('#avereth-action-mode','hud_roleplay');
  await page.fill(input,hud.player);n=calls.length;
  hold('extract');
  try{
    await page.dblclick(send);
    await waitPurpose(n,'extract');
    await page.waitForFunction(()=>frame.locked && document.querySelector('#av-lab output').textContent==='Weltabgleich');
    await page.fill(input,'m123');await page.locator(input).press('Enter');
    await ev(()=>document.querySelector('#send_but').click());
    check('during',{...await status(),draft:await page.inputValue(input),calls:sequence(n)});
    await shot('abgleich');
  } finally {hold(null)}
  await ready();check('hud',{...await status(),calls:sequence(n)});
  await page.fill(input,'');await shot('kampf');
  n=calls.length;
  await click('#chat .last_mes .swipe_right');
  await waitPurpose(n,'narrator');await ready();
  check('swipe',{...await status(),calls:sequence(n)});
  n=calls.length;await click('#againLab');await waitPurpose(n,'narrator');await ready();
  check('regenerate',{...await status(),calls:sequence(n)});
  n=calls.length;hold('narrator');
  try{
    await click('#againLab');await waitPurpose(n,'narrator');
    await click('#mes_stop');
  } finally {hold(null)}
  await ready();check('stop',{...await status(),calls:sequence(n)});
  const mes='.mes[mesid="'+(results.free.n-1)+'"]';
  await page.locator(mes).hover();await click(mes+' .mes_edit');
  const edit='#curEditTextarea', revised=(await page.inputValue(edit))+' The air is still.';
  n=calls.length;await page.fill(edit,revised);await click(mes+' .mes_edit_done');
  await ready();check('edit',{...await status(),calls:sequence(n),edited:await ev(()=>SillyTavern.getContext().chat.some(m=>m.mes.endsWith('The air is still.')))});
  await ev(()=>SillyTavern.getContext().reloadCurrentChat());await ready();
  check('reload',await status());
  await click('#leaveLab');
  check('restored',await ev(()=>!frame.active && !document.querySelector('#av-lab') && original.length===4 && original.every(n=>n.isConnected && n.getBoundingClientRect().width>0)));
  await shot('zurueck');
  results.trace=await ev(()=>frame.trace);results.errors=pageErrors;save();
  assert.ok(results.swipe.swipe===1 && results.hud.mp===results.free.mp-16 && results.free.n+2===results.hud.n);
  assert.ok(results.restored && results.keyboard && results.edit.edited);
  assert.deepEqual(results.free.calls,['plan','narrator','extract']);
  for(const k of ['hud','swipe','regenerate']){
    assert.deepEqual(results[k].calls,['narrator','extract']);
    assert.equal(results[k].turns,1);assert.equal(results[k].mp,results.hud.mp);
    assert.ok(results[k].typed && results[k].same && results[k].x==='applied');
  }
  assert.equal(results.during.draft,'m123');
  assert.deepEqual(results.stop.calls,['narrator']);
  assert.ok(results.stop.n===results.hud.n-1 && results.edit.events<results.stop.events && results.edit.mp===results.free.mp);
  assert.ok(results.trace.some(x=>x.name==='GENERATION_STOPPED') && results.trace.some(x=>x.name==='gesperrt'));
  assert.deepEqual(pageErrors.filter(x=>!x.includes('Clicked stop button')),[]);
  assert.equal(results.during.x,'pending');
  assert.equal(results.stop.mp,results.hud.mp);
  assert.equal(results.edit.prefix,results.reload.prefix);
  assert.ok(results.edit.same && results.reload.same);
}
