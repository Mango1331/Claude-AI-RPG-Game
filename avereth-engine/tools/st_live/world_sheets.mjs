// Exhaustive offline drawing check, deliberately separate from the real
// campaign tour. All traffic stays inside Playwright's local route handler.
// Run from avereth-engine with the same browser as the UI tests.
import { chromiumPath } from './live/driver.mjs';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import {loadPlaywright} from '../../tools/st_live/live/driver.mjs';
import {loadProductContent} from '../../tests/helpers.js';
import {foldChat} from '../../src/host.js';
const content=await loadProductContent()
let chat=JSON.parse(gunzipSync(fs.readFileSync('tests/v4/fixtures/user30_288.json.gz'))).chat
let state=foldChat(chat,10).state;
const browser=await loadPlaywright().chromium.launch({executablePath:chromiumPath(loadPlaywright().chromium)});
try{
const page=await browser.newPage({viewport:{width:1500,height:940}});
page.on('pageerror', e=>console.error(e.message));
await page.route('http://atlas.test/**',async route=>{
 const name=new URL(route.request().url()).pathname;
 if(name==='/')return route.fulfill({contentType:'text/html',body:'<div style="width:1460px;height:870px" id="x"></div>'})
 const file=path.resolve('.'+name);
 if(!file.startsWith(path.resolve('src')+'/'))return route.abort()
 return route.fulfill({path:file})
});
await page.goto('http://atlas.test/');
const result=await page.evaluate(async ({state,content})=>{
 const {loadSheets,show}=await import('/src/ui/stage/world/view.js');
 const index=await loadSheets();
 const ids={}
 for (const o of index.all.filter(o=>['city','village'].includes(o.t))){
 const id=Object.values(state.places).find(p=>p.kind==='settlement'&&p.name===o.n)?.id || 'loc.'+o.id;ids[o.id]=id
 state.places[id]={id,name:o.n,realm:index.db[o.up].realm,kind:'settlement',parent:index.db[o.up].realm,known:'visited'}
 }
 for (const t of ['ward','service'])for(const o of index.all.filter(o=>o.t===t)){
 const id='loc.'+o.id;ids[o.id]=id
 state.places[id]={id,name:o.n,realm:index.db[index.chain(o.id)[1]].realm,kind:o.t==='ward'?'district':'site',parent:ids[o.up],known:'visited'}
 }
 state.places['loc.ashbridge'].known='visited';
 state.places['loc.blackgate'].known='reported';
 state.quests={'quest.route':{id:'quest.route',kind:'guild_contract',status:'active',taker:'pc',title:'Escort <iframe>',
 objectives:[{id:'a',verb:'ESCORT',what:'traveller',where:'loc.blackgate',status:'open'}],journey:{from:'loc.ashbridge'},proof:[],details:[{note:'Route: loc.ashbridge → loc.blackgate via Königsstraße'}],history:[]}};
 // Fill a private copy only. Neither player saves nor ST are touched.
 const host=document.querySelector('#x'), dispose=show(host,{state,content},index,()=>{})
 const r=host.shadowRoot
 const wait=async(id,mode='geo')=>{
    let n=0
    const board=r.querySelector('#board');
    while(board.dataset.ready!==id||board.dataset.mode!==mode){
     if(++n>700)throw Error('timeout '+id+' / '+board.dataset.ready);
     await new Promise(resolve=>setTimeout(resolve,10));
    }
    const image=r.querySelector('#drawing')
    if(!image?.getAttribute('href')?.startsWith('blob:'))throw Error('missing '+id)
    const paths=r.querySelectorAll('#map .hit').length;
    if(!paths&&['realm','scene','world'].includes(index.db[id].t)) throw Error('missing regions '+id);
 }
 await wait('world')
 let seen=1,addresses=0;
 const click=async (id,sel='#book')=>{
  const button=r.querySelector(sel+' [data-id="'+id+'"]')
  if(!button)throw Error('not listed '+id);
  button.click();await wait(id);
 }
 const modes=async id=>{r.querySelector('[data-mode=pol]').click();await wait(id,'pol');seen++;r.querySelector('[data-mode=geo]').click();await wait(id)}
 await modes('world')
 for(const land of index.children.world){
    await click(land);seen++;
    await modes(land);
    if(land==='dusk'){
      if(!r.querySelector('.roadLine'))throw Error('no route');
      r.querySelector('#quests').click()
      if(r.querySelector('iframe'))throw Error('unescaped quest')
      r.querySelector('#places').click()
    }
    for(const town of index.children[land].filter(k=>['village','city','scene'].includes(index.db[k].t))){
      await click(town);seen++;
      const count=()=>[...r.querySelectorAll('#book .row')].filter(el=>index.db[el.dataset.id]?.t==='service').length
      addresses+=count()
      for(const district of (index.children[town]||[]).filter(k=>['wild','ward'].includes(index.db[k].t))){
        await click(district);seen++;addresses+=count()
        await click(town,'#crumbs')
      }
      await click(land,'#crumbs');
    }
    await click('world','#crumbs')
 }
 dispose()
 return {seen,addresses}
},{state,content})
console.log(result);
if(result.seen!==745||result.addresses!==578)process.exitCode=1;
}finally{await browser.close()}
