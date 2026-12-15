// Disposable ST only. Load the same campaign before and after a sourced map report.
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const mod=p=>import(pathToFileURL(path.resolve(process.argv[2],p)).href);
const {runPlaytest}=await mod('tools/st_live/stage_smoke.mjs');
const {campaign,inject}=await mod('tests/v4/patch8_lib.js');
const {parseExtraction,worldVocab}=await mod('src/v4/extract.js');
const {applyWorld}=await mod('src/v4/world.js');
const {loadProductContent}=await mod('tests/helpers.js');
const c=await loadProductContent();
const greeting='SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const g=await campaign(c,{greeting});
const initial=structuredClone(g.chat);
const s=structuredClone(g.state());
s.last={outcome:{auth:{c:true},c:true}};
const row={type:'place',name:'Wolf Steam',kind:'wilderness',known:'told',how:'map',danger:'severe'};
const read=parseExtraction(JSON.stringify(row),worldVocab(c.deltaVocab,s),{places:Object.keys(s.places)}, {}, {state:s});
assert.deepEqual(read.rejected,[]);
const applied=applyWorld(s,c,read.value,{msg:50});
assert.deepEqual(applied.rejected,[]);
inject(g,applied.events.filter(e=>e.t.startsWith('place.')));
await runPlaytest(async({page,seed,check,details,status,calls,idle,shot})=>{
 const click=async sel=>page.locator(sel).first().click({timeout:8000});
 const view=async()=>{
    if(!await page.locator('#avs-stage').isVisible())await click('#avs-enter');
    await click('nav [data-avs-open=atlas]');
    const world=page.locator('.avs-world');
    await world.waitFor();await world.locator('#title h1').waitFor();
    for(const id of ['world','dusk','dusk-02','dusk-02d']){
      const row=world.locator('button[data-id="'+id+'"]:visible').first();
      if(id!=='world')await row.waitFor();if(await row.count())await row.evaluate(b=>b.click());
      else if(id!=='world') throw Error(id+' missing from '+await world.locator('#title').innerText());
    }
    await world.locator('#title').filter({hasText:'Wolf Steam'}).waitFor();
    return world.locator('#title').innerText();
 };
 for(const [key,chat,known] of [['before',initial,false],['reported',g.chat,true],['revised',initial,false]]){
    await seed(chat);
    const count=calls.length,before=await status();
    const text=await view();
    details[key]=text;
    assert.equal(text.includes('Gefahr sehr hoch'),known);
    assert.doesNotMatch(text,/scree sentinel|cleft wolf/i);
    if(known)await shot('wolf-steam');
    await page.keyboard.press('Escape');
    await idle();
    const after=await status();
    assert.equal(after.errors,0);
    assert.equal(after.events,before.events);
    assert.equal(after.place,before.place);
    assert.equal(calls.length,count);
    check[key]=true;
 }
});
