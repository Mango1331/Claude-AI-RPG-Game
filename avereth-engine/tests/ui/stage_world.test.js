import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { loadProductContent } from '../helpers.js';
import { indexSheets, projectAtlas } from '../../src/ui/stage/world/projection.js';

const content = await loadProductContent();
const chat = JSON.parse(gunzipSync(readFileSync(new URL('../v4/fixtures/user30_288.json.gz',import.meta.url)))).chat;
const archive = n => foldChat(chat,n).state;
const plates = new URL('../../src/ui/stage/world/plates/',import.meta.url);
const read = k => JSON.parse(readFileSync(new URL(k+'.json', plates)));
const world = read('world');
const stock = indexSheets(world,world.filter(o=>o.realm).map(o=>read(o.id)));
const book = state => projectAtlas(state,content,stock);

test('Atlas · all published pages have a real background, valid path and no demonstration entries', () => {
    const images = new Set(readdirSync(plates).filter(n=>n.endsWith('.webp')));
    assert.equal(images.size,221);
    const count = t => stock.all.filter(o=>o.t===t && !o.added).length;
    assert.deepEqual(['realm','scene','wild','city','village','ward','service','guest'].map(count),[7,98,392,42,65,132,578,0]);
    assert.equal(Object.keys(stock.db).length,stock.all.length);
    for(const o of stock.all){
        const path=stock.chain(o.id);
        assert.equal(path[0],'world');
        assert.equal(path.at(-1),o.id);
        assert.ok(!o.escort && !o.visibility && !o.life && !o.risk);
        if(['realm','world'].includes(o.t)){
            for(const view of ['geo','pol'])assert.ok(images.delete(o.id+'-'+view+'.webp'));
        }
        if(['scene','city','village'].includes(o.t))assert.ok(images.delete(o.id+'.webp'));
        if(o.landscape)assert.equal(stock.chain(o.landscape)[1],o.up);
        if(o.t==='ward'||o.t==='wild')assert.ok(o.d && path.length===4);
        if(o.t==='service')assert.ok(['ward','city','village'].includes(stock.db[o.up].t));
    }
    assert.equal(images.size,0);
});

test('Atlas · archived guild, entrance, organic trade address, reverse revision, no state writes',()=>{
    for(const [n,id] of [[10,'town.alderwatch.at5'],[97,'vale.old-crown-catacombs'],[199,null],[10,'town.alderwatch.at5']]){
        const s=archive(n), old=structuredClone(s), m=book(s);
        assert.deepEqual(s,old);
        assert.equal(m.location,s.places[s.scene.at].name.split(' — ')[0]);
        assert.equal(m.project(m.at,'world'),'vale');
        assert.equal(m.reverse.get(m.at),s.scene.at);
        if(id)assert.equal(m.at,id);
        assert.ok(!m.db['town.stadt_bild']);
        assert.ok(!m.visited.has('dusk'));
        if(n===97)assert.ok(m.jobs.some(j=>j.type==='Turn-in'&&j.target==='town.alderwatch.at5'));
        if(n===199){
            assert.equal(m.db[m.at].n,'Hart & Hide');
            assert.ok(m.db[m.at].loose && !m.db[m.at].p);
            assert.equal(m.db[m.at].up,'town.alderwatch');
        }else assert.ok(!Object.values(m.db).some(o=>o.n==='Hart & Hide'));
    }
});

test('Atlas · only known addresses in the correct district, no hidden or disproved local facts',()=>{
    const s=archive(10);
    const address=stock.all.find(o=>o.t==='service' && o.up.startsWith('town.alderwatch.') && o.sym!=='guild');
    const ward=stock.db[address.up];
    const loc=(id,n,kind,parent,known)=>s.places[id]={id,name:n,kind,parent,realm:'realm.valedorn_crown',known};
    loc('loc.ward',ward.n,'district','loc.alderwatch','visited');
    loc('loc.shop',address.n,'site','loc.ward','unknown');
    loc('loc.secret','Never reveal','site','loc.ward','false');
    assert.ok(!book(s).db[address.id]);
    s.places['loc.shop'].known='visited';
    loc('loc.shelf','Old <shelf>','site','loc.shop','visited');
    s.scene.at='loc.shelf';
    const m=book(s);
    assert.ok(!m.links.has('loc.secret'));
    assert.equal(m.links.get('loc.shop'),address.id);
    assert.equal(m.project(m.at,ward.up),ward.id);
    assert.equal(m.db[m.at].up,ward.id);
    assert.equal(m.db[m.at].n,'Old <shelf>');
    assert.ok(!m.targets('vale').includes(m.at));
});

test('Atlas · overlay on a real fold, only accepted visible work and an expressly agreed known road',()=>{
    const s=archive(10);
    const start='loc.ashbridge', end='loc.blackgate';
    s.places[start].known='visited';
    s.places[end].known='reported';
    const objective={id:'a',verb:'ESCORT',what:'traveller',where:'Blackgate',status:'open'};
    const q={id:'quest.route',kind:'guild_contract',status:'active',taker:'pc',title:'Escort',
        objectives:[objective],journey:{from:start},proof:[],details:[],history:[]};
    s.quests={ [q.id]:q };
    assert.equal(book(s).jobs[0].target,'town.blackgate');
    assert.ok(!book(s).jobs[0].route);
    q.details.push({note:'Route: Ashbridge → Blackgate via Königsstraße'});
    const route = book(s).jobs[0].route;
    assert.equal(route.land,'dusk');
    assert.deepEqual(route.points,[stock.db['town.stadt_bild'].p,stock.db['town.blackgate'].p]);
    s.places[end].known='unknown';
    assert.deepEqual(book(s).jobs,[]);
    s.places[end].known='reported';
    q.status='offered';
    assert.deepEqual(book(s).jobs,[]);
    q.status='active';q.taker='npc.other';
    assert.deepEqual(book(s).jobs,[]);
    q.taker='pc';objective.status='done';
    assert.deepEqual(book(s).jobs,[]);
});

test('Atlas · both independent margins unlock like realms without inventing settlement ids',()=>{
    const s=archive(10);
    for(const land of ['nord','sued']){
        const town=stock.all.find(o=>o.up===land && ['village','city'].includes(o.t));
        assert.ok(!book(s).visited.has(land));
        const id='loc.'+land;
        s.places[id]={id,kind:'settlement',realm:stock.db[land].realm,name:town.n,known:'visited'};
        s.scene.at=id;
        const m=book(s);
        assert.equal(m.at,town.id);
        assert.equal(m.project(m.at,'world'),land);
        assert.ok(m.visited.has(land));
    }
});

test('Atlas · a realm-only wilderness shows a position without adding a land feature',()=>{
    const s=archive(10), parent='realm.valedorn_crown', id='loc.patch';
    s.places[id]={id,name:'Unsurveyed vale',kind:'wilderness',parent,realm:parent,known:'visited'};
    s.scene.at=id;
    const m=book(s);
    assert.ok(m.coarse);
    assert.equal(m.location,'Unsurveyed vale');
    assert.equal(m.at,'vale');
    assert.equal(m.project(m.at,'world'),'vale');
    assert.ok(!m.targets('vale').some(k=>m.db[k].n===m.location));
});

test('Atlas · same names in different settlements resolve to their own local address',()=>{
    const s=archive(10), ids=new Map();
    for(const t of ['city','village','ward','service'])for(const o of stock.all.filter(o=>o.t===t)){
        const id='loc.'+o.id, realm=stock.db[stock.chain(o.id)[1]].realm;
        ids.set(o.id,id);
        const kind=({city:'settlement',village:'settlement',ward:'district',service:'site'})[t];
        s.places[id]={id,kind,realm,name:o.n,parent:ids.get(o.up)||realm,known:'visited'};
    }
    const m=book(s);
    assert.equal(stock.all.filter(o=>ids.has(o.id) && !o.added).length,817);
    assert.ok(ids.size>817);
    for(const [key,id] of ids)assert.equal(m.links.get(id),key);
});

import {chartedTrip} from '../../src/v4/atlas_access.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {validateActionSelection} from '../../src/action_input.js';
import {travelById} from '../../src/v4/travel_options.js';

test('U37 · a public landscape with no known child is reached for its travel time, explored and reused',()=>{
    const s=archive(10), c=structuredClone(content);
    c.rules.pulse.force={open:false};
    s.quests={};
    const before=structuredClone(s);
    const trip=chartedTrip(s,c,'Alder Head');
    assert.ok(trip && trip.option.minutes>0 && !book(s).reverse.get('vale-01'));
    assert.equal(chartedTrip(s,c,'Copper Sedge'),null,'unvisited country');
    assert.equal(chartedTrip(s,c,'Alderwatch'),null,'no directory entries');
    const sel={kind:'go',move:'go',to:trip.option.to,id:'page'};
    assert.equal(validateActionSelection({...sel,to:{new:'Secret cave'}},s,c).ok,false);
    const choice=validateActionSelection(sel,s,c);
    assert.ok(choice.ok,choice.reason);
    assert.deepEqual(s,before);
    const start=playerTurnV4(s,c,'I head for Alder Head.',{commands:choice.mapped.commands,c:true,msg:10});
    assert.equal(start.state.places[trip.id].known,'reported');
    assert.equal(start.state.scene.at,s.scene.at);
    const end=replyTurnV4(start.state,c,{expected:{1:{arrived:true,at:trip.id,with:null}},deltas:[]},{msg:11,prose:'You arrive at Alder Head.'});
    const here=JSON.parse(JSON.stringify(end.state));
    assert.equal(here.scene.at,trip.id);
    assert.equal(here.clock.minute-s.clock.minute,trip.option.minutes);
    assert.equal(here.places[trip.id].atlas,'vale-01');
    assert.equal(Object.values(here.places).filter(p=>p.atlas==='vale-01').length,1);
    assert.equal(chartedTrip(here,c,'Alder Head'),null);
    assert.ok(book(here).entries.get(trip.id).explore);
    const walk=validateActionSelection({id:'search',kind:'area.explore',at:trip.id,tracks:true},here,c);
    assert.equal(walk.mapped.commands[0].kind,'search');
    assert.ok(!validateActionSelection({id:'search',kind:'area.explore',at:s.scene.at,tracks:true},here,c).ok);
    assert.ok(travelById(here,c,s.scene.at));
    assert.deepEqual(here.quests,{});
});
