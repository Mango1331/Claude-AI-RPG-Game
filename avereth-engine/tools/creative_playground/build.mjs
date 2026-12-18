// Run from a clean .307-based experiment checkout. Only projected data enters the HTML.
import {fileURLToPath} from 'node:url';
import {readFileSync as read, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {loadProductContent} from '../../tests/helpers.js';
import {duel} from '../stage_gallery/duels.mjs';
import {rec,foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {travelPlan,geometry} from '../../src/v4/routes.js';
import {cityDirectory} from '../../src/v4/city_directory.js';
import {indexSheets,projectAtlas} from '../../src/ui/stage/world/projection.js';
import {icon,emblem} from '../../src/ui/stage/world/icons.js';
import {voyagePlan,voyageResult,pulseStop} from '../../src/ui/stage/voyage-plan.js';

const target=resolve(process.argv[2]||'Sichtung.html');
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const src='../../src/ui/stage/', plates=src+'world/plates/';
const string=f=>read(f,'utf8');
const load=id=>JSON.parse(string(plates+id+'.json'));
const uri=(file,mime='image/webp')=>'data:'+mime+';base64,'+read(file).toString('base64');
const content=await loadProductContent();
const {chat}=JSON.parse(gunzipSync(read('../../tests/ui/fixtures/scenarios.json.gz'))).scenarios.s01_stadt;
function state(n) {
    const {state,errors}=foldChat(chat,n);
    assert.deepEqual(errors,[]);
    return state;
}
const s=state(15);
assert.equal(s.scene.at,'loc.ashbridge.guild_hall');
// Upgrade only the public directory of this already entered city on a temporary fold.
for(const e of cityDirectory(s,s.scene.at))applyEvent(s,e);
const w=load('world');
const stock=indexSheets(w,w.filter(o=>o.realm).map(o=>load(o.id)));
const m=projectAtlas(s,content,stock);
const pick=({id,p,box,d,n,alias,up,t,role})=>({id,p,box,d,n,alias,up,t,role});
const group=(up,t)=>Object.values(m.db).filter(o=>o.up===up&&o.t===t).map(pick);
const city='town.stadt_bild';
const groups=[group('world','realm'),group('dusk','scene'),group('dusk-04','wild'),group(city,'ward')];
assert.deepEqual(groups.map(g=>g.length),[7,13,4,7]);
const hall=pick(m.db[city+'.at3']);
assert.equal(hall.role,'guild');
assert.equal(m.at,hall.id);
const places=groups[3].map(ward=>group(ward.id,'service').filter(pin=>pin.role).map(pin=>{
    const mapped=m.db[pin.id];
    const sign=icon(emblem(mapped)).match(/<path d="([^"]+)"/)[1];
    return {...pin,tag:mapped.tag,sign};
}));
assert.equal(places.flat().length,18);
assert.ok(places.flat().every(p=>p.tag&&p.sign&&p.p));
const plan=travelPlan(s,content,'loc.ashbridge','loc.blackgate');
assert.equal(plan.legs.length,1);
const [leg]=plan.legs;
const road={from:pick(m.db[leg.from]),to:pick(m.db[leg.to]),minutes:plan.minutes,name:leg.name,points:geometry(leg)};
assert.deepEqual([road.points[0],road.points.at(-1)],[road.from.p,road.to.p]);
assert.equal(road.points.length,2);
const pulsePlan=voyagePlan({state:state(83),content,events:rec(chat[83]).events},rec(chat[83]).action_input?.selection);
const after={state:state(85),events:rec(chat[84]).events};
const result=voyageResult(pulsePlan,after);
assert.equal(result.status,'halt');
// An open window is not by itself a confirmed PULSE stop.
assert.equal(pulseStop(pulsePlan,after,result),false);
const halt={location:result.location};
const sheets=['world','dusk','dusk-04',city].map(id=>pick(m.db[id]));
const atlas={sheets,groups,places,road,halt,hall};
const encounters=['mage.flame_lance','mage.arcane_wave'].map(id=>{
    const {cast,timeline}=duel(content,id,{scene:'forest'}).result;
    const hits=timeline.filter(e=>e.kind==='hit');
    assert.deepEqual(cast.filter(f=>f.side==='hostile').map(f=>f.id),hits.map(e=>e.target));
    return {cast,timeline:timeline.map(({key,...visible})=>visible)};
});
assert.doesNotMatch(JSON.stringify({atlas,encounters}),/input_hash|extraction|narration|chat_id|skill_defs|message_id|extra\.avereth|api_key/);
const images=Object.fromEntries(['world-geo','dusk-geo','dusk-04',city].map((id,i)=>['sheet'+i,uri(plates+id+'.webp')]));
for(const id of ['forest','guild','road-night'])images[id]=uri(src+'scenery/'+id+'.webp');
const licenses=['inter','cinzel','alegreya'].map(key=>string(src+'fonts/LICENSE-'+key+'.txt')).join('\n');
const css=string(src+'frame.css').replace(/url\('\.\/(fonts\/[^']+)'\)/g,(_,s)=>'url('+uri(src+s,'font/woff2')+')');
const fonts=css.match(/@font-face\s*\{[^}]+\}/g).join('\n');
const data={atlas,encounters,images,css:css.replace(/@font-face\s*\{[^}]+\}/g,'')+string(src+'combat.css')};
const code=execFileSync(process.env.ESBUILD||'esbuild',['app.js','--bundle','--format=iife','--target=es2022','--charset=utf8','--define:import.meta.url="file:///avereth/"','--legal-comments=none','--log-level=error'],{encoding:'utf8',maxBuffer:10e6});
const script='const study='+JSON.stringify(data)+';\n'+code;
const html=string('shell.html').replace('/* styles */',()=>fonts+'\n'+string('style.css')).replace('/* gallery */',()=>script.replace(/<\/script/gi,'<\\/script')).replace('<!-- licenses -->',()=>'<\!--\n'+licenses.replaceAll('--','–')+'\n-->');
writeFileSync(target,html);
console.log('Nachtfalter',groups.map(g=>g.length),places.flat().length,road.name,road.minutes,halt.location,Math.round(html.length/1024)+' KiB');
