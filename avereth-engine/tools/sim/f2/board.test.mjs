import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt, journey } from '../travel/journey.mjs';
import { enterHall, leaveHall, register, readBoard, accept, turnIn } from '../adventure/guild.mjs';
import { fight } from '../tactics/fight.mjs';
import { clearScene } from '../econ/career.mjs';
import { huntDangerText } from '../../../src/v4/guild.js';
import { worldView, bookOffer, contractReward, planBoard, familiesOf, offerWhy } from '../../../src/v4/quests/index.js';
import { applyEvent } from '../../../src/state.js';
import { Dice } from '../../../src/rng.js';
import { findIndividual, huntGroupSize } from '../../../src/v4/quarry.js';
import { populationsOf } from '../../../src/v4/population.js';

import fs from 'node:fs';
const prior=JSON.parse(fs.readFileSync(new URL('./initial-habitats.json',import.meta.url)));
const make = async (board, world=prior) => (await loadEngine({ id:'board-' + (board.pay || 'base'),
    patches:[{target:'rules.json:fe',set:{board, economy:{reward:true}, foes:{habitats:true}}}, ...(world ? [{target:'monsters.json:f2_habitats',set:world}] : [])] })).c;
const full = await make({entry:2,pay:'trail',danger:true});
const base = await make({});
const homes = ['loc.alderwatch','loc.glassmere','loc.ashbridge'];
const start = (c, home, level=1) => {
    const a = createAdventurer(c, {cls:'mage',level}, {seed:4});
    placeAt(a, home);
    return a;
};
const posts = (a, branch, rank='Novice') => planBoard(a.s,a.c,{branch,rank,day:1},familiesOf(a.c));

test('The three starts offer one local low-risk hunt and a field choice, independently of PC level', () => {
    for (const home of homes) {
        const a = start(full,home);
        const {offers,refused} = posts(a,home);
        assert.deepEqual(refused,[]);
        assert.equal(offers.length,5);
        const first = offers.find(o=>o.start).parts[0];
        assert.equal(first.qty,1);
        assert.equal(first.pop.site.ring,0);
        const pop = populationsOf(a.s,first.pop.area.place).find(p=>p.species===first.pop.species);
        assert.deepEqual(pop?.group,[1,1]);
        assert.ok(pop.levels[1] <= 3);
        assert.ok(offers.some(o=>['drive','capture'].includes(o.family) && o.level<=4));
        assert.ok(offers.some(o=>!o.combat));
        assert.deepEqual(posts(start(full,home,29),home).offers, offers);
    }
});

test('Local hunt can be accepted at level one, travelled, fought and paid exactly once', () => {
    const home = homes[1], a = start(full,home);
    enterHall(a);
    assert.ok(register(a).ok);
    const q = readBoard(a).listed.find(x=>x.source.start);
    assert.equal(q.hunt.species,'lantern mouse');
    assert.equal(accept(a,q).status,'resolved');
    leaveHall(a);
    assert.equal(journey(a,{to:q.hunt.at,danger:{on:false}}).outcome,'arrived');
    const r = fight(a,{foes:[{anchor:q.hunt.anchor,species:q.hunt.species,level:1}],opening:'foe'});
    assert.equal(r.outcome,'win');
    clearScene(a);
    assert.equal(journey(a,{to:home,danger:{on:false}}).outcome,'arrived');
    enterHall(a);
    const g = a.pc.gold;
    assert.equal(turnIn(a,q).status,'resolved');
    assert.equal(a.pc.gold-g,q.settle.full.pay_gold);
    assert.equal(turnIn(a,q).status,'refused');
});

test('Frontier keeps field parity, F2 pays for actual task, distance, rank and risk', async () => {
    const guild = await make({pay:'guild'});
    const cash = (c,block,level=8,ring=0,qty=1) => contractReward(c,{level,parts:[{
        block,animal:{},site:{ring},pop:{site:{ring}},qty}]});
    assert.deepEqual(cash(base,'BRING'),cash(base,'DRIVE'));
    assert.equal(cash(base,'BRING').xp,780);
    assert.equal(cash(full,'BRING').xp,1200);
    assert.equal(cash(full,'DRIVE').xp,1020);
    assert.equal(cash(guild,'BRING').xp,1080);
    assert.equal(cash(guild,'DRIVE').xp,1200);
    for (const c of [full,guild]) {
        assert.ok(cash(c,'BRING',8,2).pay_gold > cash(c,'BRING').pay_gold);
        assert.ok(cash(c,'DEFEAT',8,2,3).pay_gold > cash(c,'DEFEAT').pay_gold);
        assert.ok(cash(c,'DEFEAT',24).xp < cash(base,'DEFEAT',24).xp);
        assert.notDeepEqual(cash(c,'CLEAR',24),cash(c,'TARGET',24));
        assert.deepEqual(cash(c,'DRIVE',30),cash(base,'DRIVE',30));
        assert.deepEqual(cash(c,'SUPPLY',15),cash(base,'SUPPLY',15));
    }
});

test('Optional Proven pack hunts belong to real wilderness and retain their groups and level across builds', () => {
    for (const home of homes) {
        const a = start(full,home), b = start(base,home);
        const view = (adv) => worldView(adv.s,adv.c,{branch:home,rank:'Proven'});
        const packs = v => v.populations().filter(p => p.levels[0]>=22 && p.group[0]>=2);
        const p = packs(view(a));
        assert.ok(p.length);
        assert.deepEqual(packs(view(b)),[]);
        assert.deepEqual(p,packs(view(start(full,home,29))));
        for (const pop of p) {
            assert.equal(a.s.places[pop.area.place].known,'unknown');
            assert.equal(pop.area.place, pop.site.place);
            const live = populationsOf(a.s,pop.area.place).find(x => x.species===pop.species);
            assert.ok(huntGroupSize(a.s,full,live,'probe')>=2);
            const offer = view(a).hunt(pop);
            assert.equal(offerWhy(view(a),offer,new Set()),null);
            assert.match(offer.frame.why,/2–3/);
            assert.ok(offer.parts[0].qty>=2);
            const events = [];
            const need = {branch:home,rank:'Proven',day:1};
            const report = bookOffer(a.s,full,need,offer,'quest.pack',e=>events.push(e));
            assert.equal(report.id,'quest.pack');
            const notice = events.find(e=>e.t==='quest.created').d.quest;
            assert.equal(notice.hunt.at,pop.area.place);
            assert.match(huntDangerText(a.s,notice),/groups of 2–3.*exceeds your level/);
            assert.equal(notice.settle.full.pay_gold,contractReward(full,offer).pay_gold);
            // Isolated engine contact at an actual wilderness site, without the lab's fight builder.
            const levels = level => {
                const adv = start(full,home,level);
                placeAt(adv,notice.hunt.at);
                const s = adv.s;
                const quarry = {...notice.hunt,population:live.key,goal:'individual',hunt:notice.id};
                const found = findIndividual(s,full,quarry,Dice.from(s),e=>applyEvent(s,e));
                assert.ok(found?.ids.length >= 2 && found.ids.length <= 3);
                return found.ids.map(id=>s.entities[id].profile.level);
            };
            const group = levels(1);
            assert.ok(group.every(l=>l>=pop.levels[0] && l<=pop.levels[1]));
            assert.deepEqual(group,levels(29));
        }
    }
});

test('Entry 3 adds the nearest available early catch and preserves the regular drive pool', async () => {
    const track = await make({entry:3,pay:'track',danger:true});
    const regular = await make({entry:1,pay:'trail',danger:true});
    for (const branch of homes) {
        const a = start(track,branch);
        const pool = (c,id) => familiesOf(c).find(f=>f.id===id)
            .offers(worldView(start(c,branch).s,c,{branch,rank:'Novice',day:1}));
        assert.deepEqual(pool(track,'drive'),pool(regular,'drive'));
        assert.deepEqual(pool(track,'capture'),pool(full,'capture'));
        const catches = pool(track,'capture').filter(o=>o.level<=4);
        const nearest = Math.min(...catches.map(o=>o.parts[0].site.ring));
        assert.equal(nearest,0);
        for (const day of [1,3,7]) {
            const {offers,refused} = planBoard(a.s,track,{branch,rank:'Novice',day},familiesOf(track));
            assert.deepEqual(refused,[]);
            assert.equal(offers.length,5);
            assert.ok(offers.some(o=>o.start));
            assert.ok(offers.some(o=>o.family==='capture' && o.level<=4 && o.parts[0].site.ring===nearest));
        }
    }
});

test('Track keeps trail pay and E/D rates, rewarding only higher-risk F hunts once', async () => {
    const track = await make({entry:3,pay:'track',danger:true});
    const notice = (c,block,level,qty=1,ring=0) => contractReward(c,{level,parts:[{
        block,animal:{},site:{ring},pop:{site:{ring}},qty}]});
    assert.equal(notice(track,'BRING',8).xp,1080);
    assert.equal(notice(track,'DRIVE',8).xp,1200);
    for (const [qty,ring,xp] of [[1,1,1200],[2,1,1380],[1,2,1380],[2,2,1380]]) {
        assert.equal(notice(track,'DEFEAT',8,qty,ring).xp,xp);
    }
    for (const block of ['DRIVE','BRING','DEFEAT','TARGET','CLEAR','SUPPLY']) {
        for (const level of [1,5,6,14,15,29,30]) {
            const current = notice(track,block,level,2,2), prior = notice(full,block,level,2,2);
            assert.equal(current.pay_gold,prior.pay_gold);
            if (level>=15 || !['DRIVE','BRING','DEFEAT'].includes(block)) assert.deepEqual(current,prior);
            if (block==='DEFEAT' && level<15) assert.equal(current.xp, level<6 ? prior.xp : Math.round(prior.xp*115/100));
        }
    }
});

test('A resident pair stays a two-kill obligation. A possible pair is disclosed but pays for one.',async()=>{
  for (const [range,text,n] of [[[2,2],'groups of 2.',2],[[1,2],'groups of 1–2.',1]]) {
    const home='loc.glassmere', a=start(full,home);
    const v=worldView(a.s,full,{branch:home,rank:'Proven'});
    const pop={...v.populations().find(p=>p.species==='noon shade'),group:range};
    const offer=v.hunt(pop);
    assert.ok(offer.frame.why.includes(text));
    assert.equal(offer.parts[0].qty,n);
    const events=[];
    bookOffer(a.s,full,{branch:home,rank:'Proven',day:1},offer,'quest.pair',e=>events.push(e));
    const q=events.find(e=>e.t==='quest.created').d.quest;
    assert.deepEqual(q.hunt.group,range);
    assert.ok(huntDangerText(a.s,q).includes(text));
  }
});

test('Final deployments are fixed per region with no extrapolation from player rank',async()=>{
    const c=await make({danger:true,entry:3,pay:'track'},null);
    const expected={'noon shade':[1,2],'reed bulwark':[1,1],'ice quill shaman':[2,2],'bell wraith':[1,2]};
    const seen={};
    for (const home of homes) {
        const a=start(c,home,1), b=start(c,home,29);
        const populations=adv=>worldView(adv.s,c,{branch:home,rank:'Proven'}).populations().filter(p=>expected[p.species]);
        assert.deepEqual(populations(a),populations(b));
        for(const pop of populations(a)){
            const group=seen[pop.species]=pop.group;
            assert.deepEqual(pop.group,expected[pop.species]);
            const offer=worldView(a.s,c,{branch:home,rank:'Proven'}).hunt(pop);
            assert.ok(offer);
            assert.equal(offer.parts[0].qty,group[0]);
            if(group[1]>1) assert.match(offer.frame.why,/groups of (1–2|2)\./);
            const live=populationsOf(a.s,pop.area.place).find(x=>x.species===pop.species);
            for (let i=0;i<32;i++) {
                const n=huntGroupSize(a.s,c,live,'quest.'+i);
                assert.ok(n>=group[0] && n<=group[1]);
            }
        }
    }
    assert.deepEqual(seen,expected);
});
