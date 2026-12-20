// Additional GD5 review scenarios. Purely offline. Run from avereth-engine with node tools/gd5_checks.mjs.
import assert from 'node:assert/strict';
import {loadProductContent,Game} from '../tests/helpers.js';
import {campaign,walk} from '../tests/v4/patch8_lib.js';
import {scaleCreature} from '../src/npcgen.js';
import {playerTurn} from '../src/engine.js';
import {skillEvidence,skillDrafts,offerSkills,acceptSkill} from '../src/v4/skill_growth.js';
import {chartedTrip} from '../src/v4/atlas_access.js';
import {trailAt} from '../src/v4/trails.js';
import {playerTurnV4,replyTurnV4} from '../src/v4/turn.js';
import {nativeAction} from '../src/v4/native_actions.js';
import {counterOffers,tradePartners,tradeDraft} from '../src/trade_input.js';
import {validateActionSelection} from '../src/action_input.js';
import {applyEvent} from '../src/state.js';
import {arrivalEvents} from '../src/v4/arrival.js';
import {commissions,claims} from '../src/v4/workshop.js';
import {staffGuildDesk,staffedDesk} from '../src/v4/shop_staff.js';
import {runCommands} from '../src/commands.js';
import {registered,listed} from '../tests/v4/chain_lib.js';
import {planBoard} from '../src/v4/quests/core.js';
import {FAMILIES} from '../src/v4/quests/index.js';

// An already reserved room at the destination, the same request without it, then a late arrival.
const c=await loadProductContent(),g=await campaign(c,{seed:7});
const town='loc.alderwatch',inn='loc.town.alderwatch.at12',hall=town+'.guild_hall';
await walk(g,town);
await walk(g,inn);
const n=g.state();
const party=tradePartners(n)[0],o=counterOffers(n,c,party).find(o=>o.lines[0].service==='lodging');
const d=tradeDraft(n,c,{kind:'trade.accept',party,offer:o.id,rows:[{id:o.lines[0].id,units:1}]});
const v=validateActionSelection({id:'buy.room',...d.selection},n,c);
assert.ok(v.ok,v.reason);
const r=playerTurnV4(n,c,'I book the room.',{c:true,commands:v.mapped.commands});
for(const [state,t] of [[r.state,1320],[n,1320],[r.state,1798]]) {
    const a=structuredClone(state);a.clock.minute=t;
    arrivalEvents(a,c,{to:hall}).forEach(e=>applyEvent(a,e));
    const b=playerTurnV4(a,c,'I walk back to the inn and sleep until dawn.',{c:true,commands:[{seq:1,type:'go',to:inn,quote:'walk back to the inn'},{seq:2,type:'activity',kind:'sleep',until:'dawn',quote:'sleep until dawn'}]});
    const elapsed=b.events.filter(e=>e.t==='time.advanced').map(e=>e.d.minutes);
    assert.deepEqual(elapsed,t===1320 && state===r.state?[5,475]:[5]);
    assert.equal(b.state.scene.at,inn);
    console.log('Approach to dawn',t,!!a.lodging,elapsed);
}
function rogue(pick, seed = 5) {
    const g = new Game(c, { seed });
    g.turn('Rogue');
    g.turn(pick);
    assert.equal(g.state.mode, 'story', pick);
    return g.state;
}
function foe(s, id, level = 1, band = 'MEDIUM', anchor = 'boar') {
    const profile = scaleCreature(c.anchors.get(anchor), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: [anchor], anchor, species: anchor, status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: 'aware' } });
}

{
    const s=rogue('Evasive Step + Fan of Blades'),sh=s.entities.pc.sheet;
    const id='rogue.long_lunge';
    sh.level=15; sh.skills[id]={prof:5,pp:0};
    const book=events=>events.forEach(e=>applyEvent(s,e));
    for (const fight of ['one','two']) book([{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
    book(skillEvidence(s,c)); book(offerSkills(s,c,skillDrafts(s,c)).events);
    const o=s.decisions.find(x=>x.replaces===id);
    assert.ok(o?.alternative);
    const results=[];
    for(const choice of [o,o.alternative]) {
        const a=structuredClone(s);
        const accepted=acceptSkill(a,c,choice.id);
        accepted.events.forEach(e=>applyEvent(a,e));
        a.entities.pc.sheet.stats.AGI=22;
        foe(a,'mon.a',12,'ENGAGED');
        const r=playerTurn(a,c,'attack',{intent:{kind:'attack',target:'mon.a',skill:choice.skill.id},c:true});
        const pc=r.state.encounter.combatants.pc;
        assert.ok(r.outcome.records.some(x=>x.kind==='attack' && x.actor==='mon.a'));
        results.push([pc.current.hp,pc.current.sta]);
        console.log(choice.skill.name,'HP, STA after reply',results.at(-1));
    }
    assert.ok(results[0][0]<results[1][0] && results[0][1]>results[1][1]);
}

// Keep a real trigger. A slow mage cannot be asked to cancel a committed attack.
for(const fast of [false,true]) {
    const world=await campaign(c,{seed:7});
    let z=world.state();
    const trip=chartedTrip(z,c,'Pale Wicks');
    trip.events.forEach(e=>applyEvent(z,e));
    arrivalEvents(z,c,{to:trip.id}).forEach(e=>applyEvent(z,e));
    for(let i=0;i<2;i++){
        const t=trailAt(z,trip.id);
        const v=validateActionSelection({id:'aa',kind:'area.explore',at:trip.id,tracks:true,trailRef:t.id,label:t.label},z,c);
        const r=playerTurnV4(z,c,t.label,{c:true,msg:20+i,commands:v.mapped.commands});
        z=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'A trail.'}).state;
    }
    const target=trailAt(z,trip.id).ref;
    if(fast) z.entities.pc.sheet.stats.AGI=22;
    const r=playerTurn(z,c,'I cast a lance.',{intent:{kind:'attack',target,skill:'mage.flame_lance'},c:true});
    const prepared=r.outcome.records.some(a=>a.rush==='prepare');
    assert.equal(prepared,fast);
    console.log('Mage opens',fast?'fast':'slow','warning',prepared);
    if(fast) {
        const step=playerTurn(r.state,c,'I step back.',{intent:{kind:'move',dir:'away',target},c:true});
        assert.ok(step.outcome.records.some(x=>x.rush==='miss'));
    }
}

// The maker need not be present. The office must be real and staffed.
{
    const world=await campaign(c,{seed:7});
    await walk(world,town);
    await walk(world,'loc.town.alderwatch.at11');
    const base=world.state(),maker=tradePartners(base)[0],id='obj.loot.peat_boar.tusk.f';
    base.entities.pc.sheet.gold=500;
    applyEvent(base,{t:'object.created',d:{object:{id,name:'Peat Boar Tusk',kind:'resource',rank:'F',qty:1,
        material:'tusk',stack:true,value_gold:3,holder:{entity:'pc'},source:{how:'loot',encounter:'a'}}}});
    const quote=commissions(base,c,maker).find(x=>x.order.profile.title==='sword');
    for(const early of [false,true]){
        const s=structuredClone(base),put=e=>applyEvent(s,e);
        const send=arg=>runCommands(s,c,'#workshop '+arg).events.forEach(put);
        const death=()=>put({t:'entity.status',d:{id:maker,status:'dead'}});
        send(quote.command);
        if(early) death();
        put({t:'time.advanced',d:{minutes:1440,why:'wait'}});
        if(!early) death();
        arrivalEvents(s,c,{to:hall}).forEach(put);
        assert.equal(claims(s,c)[0].command,null);
        staffGuildDesk(s,put,true);
        assert.ok(staffedDesk(s));
        const op=claims(s,c)[0].command;
        assert.equal(op,early?'refund order.1':'collect order.1');
        send(op);send(op);
        assert.equal(s.entities.pc.sheet.gold,early?500:500-quote.order.gold);
        assert.equal(s.objects[early?id:'obj.order.1'].holder.entity,'pc');
        assert.equal(claims(s,c).length,0);
        console.log('Staffed hall after loss of maker',op);
    }
}

// An extension into a new night gets a fresh window unless interrupted earlier.
for(const parts of [[480],[60,60,360],[15,465],[60,60,360,1440,1440]]){
    const base=(await campaign(c,{seed:7})).state();
    base.clock.minute=1095;
    let windows=0,stops=0,expected=0;
    for(let i=1;i<=128;i++){
        let s=structuredClone(base);
        s.rng.seed=s.meta.seed=i;
        for(const [index,minutes] of parts.entries()) {
            // Fixed cases above: the first choice, the step crossing 22:00 and each subsequent day.
            if (!index || s.clock.minute < 1320 && s.clock.minute+minutes > 1320 || minutes===1440) expected++;
            const r=nativeAction(s,c,'#rest '+minutes,20+s.turn);
            const rolls=r.events.filter(e=>e.t==='pulse.rolled');
            windows+=rolls.length;
            if(rolls.some(e=>e.d.interrupt)){stops++;break;}
            s=r.state;
        }
    }
    assert.equal(windows,expected);
    console.log('Separate pauses, starting 18:15',parts,windows,'windows',stops,'interruptions');
}

// Does normal weighted selection ever publish the alternative? Fixed inventory,
// independent board dates, no consecutive campaign or guaranteed frequency.
{
    const {g}=await registered({board:null});
    const s=g.state(),branch=listed(g)[0].source.branch;
    let hits=0;
    for(let day=1;day<=128;day++){
        const board=planBoard(s,c,{branch,rank:'Novice',day,missing:5,have:[]},FAMILIES);
        assert.deepEqual(board.refused,[]);
        if(board.offers.some(x=>x.fullPaths)) hits++;
    }
    assert.ok(hits>0 && hits<128);
    console.log('Alternative path on board',hits,'of 128 dates');
}
