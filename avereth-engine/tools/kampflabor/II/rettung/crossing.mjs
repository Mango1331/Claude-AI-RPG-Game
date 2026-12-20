// Laboratory fixture. The helper is an autonomous combatant with one accepted agreement.
import assert from 'node:assert/strict';
import {character} from '../../../sim/combat.mjs';
import {applyEvent} from '../../../../src/state.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {Dice} from '../../../../src/rng.js';
import {validateState} from '../../../../src/validate.js';
import {joinableHelpers} from '../../../../src/v4/fight_help.js';
import {activeHostiles, alive, damagePreview, distance, endEncounterEvents, helperNow, initEncounter,
    orderedPhase, runCombat, terminal} from '../../../../src/combat.js';
import {travelPlan} from '../../../../src/v4/routes.js';
import {arrivalEvents,travelTimeEvents} from '../../../../src/v4/arrival.js';

export const runner = 'npc.ise';
const hall = 'loc.glassmere.guild_hall';
const kits = {
    mage: ['mage.arcane_bolt','mage.arcane_ward'],
    warrior: ['warrior.heavy_slash','warrior.guard'],
    rogue: ['rogue.piercing_thrust','rogue.long_lunge'],
};
export const scenes = {
    stones: [['boar',10],['goblin',10]],
    pack: [['wolf',10],['wolf',10],['boar',10]],
    wing: [['raptor',10],['boar',10],['goblin_shaman',10,'MEDIUM']],
    shadow: [['rat',8],['slime',8],['ogre',10]],
    blind: [['goblin_shaman',10,'MEDIUM'],['spirit',10,'MEDIUM']],
    gate: [['armored_beast',10,'ENGAGED','elite']],
    ford: [['feline',10,'SHORT'],['wolf',10,'SHORT'],['boar',10,'SHORT']],
    block: [['ogre',10,'ENGAGED','boss']],
    // New layouts held out from the pilot.
    hunt: [['feline',11,'ENGAGED','elite']],
    rear: [['skeleton',10],['raptor',10],['goblin_shaman',9,'MEDIUM']],
};
export function prepare(content,build,scene) {
    const state = character(content,{level:10,class:build,skills:kits[build]});
    const {at,location} = state.scene;
    const enter = (entity,band,hostile=false) => {
        applyEvent(state,{t:'entity.created',d:{entity:{...entity,at,location,status:'alive'}}});
        const id = entity.id;
        applyEvent(state,{t:'scene.entered',d:{id,band}});
        applyEvent(state,{t:'scene.awareness',d:{id,level:'aware'}});
        if (hostile) applyEvent(state,{t:'scene.tactical',d:{id,relevant:true,threat:true}});
    };
    const people = scenes[scene].map(([anchor,level,band='ENGAGED',type='normal'],i)=>{
        const id = 'foe'+i, a = content.anchors.get(anchor);
        enter({id,kind:'creature',name:a.name,anchor,profile:scaleCreature(a,level,type,content)},band,true);
        return {id,side:'hostile'};
    });
    const aide = character(content,{level:4,class:'rogue',skills:kits.rogue});
    enter({id:runner,kind:'npc',name:'Ise',sheet:aide.entities.pc.sheet},'ENGAGED');
    enter({id:'npc.onlooker',kind:'npc',name:'Nim'},'SHORT');
    applyEvent(state,{t:'helper.agreement',d:{who:runner,phase:'accepted',via:'agreement',at,
        turn:state.turn,quote:'I will fight beside you until the gate opens. Then I run.'}});
    const helpers = joinableHelpers(state);
    assert.deepEqual(helpers.map(h=>h.id),[runner]);
    assert.deepEqual(validateState(state,content),[]);
    return (seed,reserve=false) => {
        const s = structuredClone(state);
        if (reserve) {
            const sh = s.entities.pc.sheet;
            sh.mp = 20;
            sh.sta = 21;
            sh.hp = Math.floor(sh.hp*0.65);
        }
        s.rng = {seed,n:0};
        const dice = Dice.from(s);
        const enc = initEncounter(s,content,dice,{actor:'pc',target:'foe0',engage:true},people,
            'ford.'+scene+'.'+seed,{c:true,helpers});
        enc.trigger_done = true;
        assert.ok(!enc.participation[runner] && !enc.combatants['npc.onlooker']);
        assert.ok(enc.order.indexOf(runner)<enc.order.indexOf('pc'));
        applyEvent(s,{t:'encounter.started',d:{encounter:enc},rng_to:dice.n});
        const ctx = {state:s,content,enc,dice,c:true};
        const entry = runCombat(ctx,null);
        assert.ok(['terminal','pc_turn'].includes(entry.stopped));
        return ctx;
    };
}

export function assisting(ctx,id=runner) {
    return id===runner && helperNow(ctx.enc,id) && ctx.state.helpers?.[id]?.phase==='accepted'
        && !ctx.state.scene.concealed.includes(id) && ctx.state.scene.present.includes(id)
        && alive(ctx.enc.combatants[id]) && !ctx.enc.combatants[id].current.surrendered;
}

// Reserve one minor action by forgoing movement, Guard and other secondary actions.
// One real wound buys relief against that particular assailant on Ise's next attempt only.
export function screen(ctx,records) {
    const {enc} = ctx;
    const r = records[0];
    if (!assisting(ctx) || records.length!==1 || r.actor!=='pc' || r.kind!=='attack' ||
        r.move || r.after_move || r.strikes.length!==1) return;
    const k = r.strikes[0];
    if (k.hp_after >= k.hp_before || k.hp_after===0 ||
        distance(enc,'pc',k.target)!=='ENGAGED' || distance(enc,runner,k.target)!=='ENGAGED') return;
    enc.screen = {actor:'pc',for:runner,foe:k.target};
    r.covering = k.target;
}
export function checkFlight(ctx,id,held) {
    const {enc} = ctx, token = enc.screen;
    if (!token || token.for!==id || !assisting(ctx,id)) return held;
    delete enc.screen;
    if (!alive(enc.combatants.pc) || distance(enc,'pc',token.foe)!=='ENGAGED' ||
        !held.some(h=>h.id===token.foe)) return held;
    ctx.screened++;
    return held.filter(h=>h.id!==token.foe);
}

function giveWard(ctx,[r]) {
    const {enc} = ctx;
    assert.ok(assisting(ctx) && ['ENGAGED','SHORT'].includes(distance(enc,'pc',runner)));
    const from = enc.combatants.pc.current, to = enc.combatants[runner].current;
    const fx = from.effects.find(e=>e.source==='pc' && e.kind==='barrier' && e.round===enc.round);
    assert.ok(fx && r.skill==='mage.arcane_ward' && !to.effects.some(e=>e.kind==='barrier'));
    from.effects = from.effects.filter(e=>e!==fx);
    to.effects.push(fx);
    if (enc.pp.wait?.skill===r.skill) enc.pp.wait = null;
    if (enc.pp.guarding===r.skill) enc.pp.guarding = null;
    r.recipient=runner;
}

function choose(ctx,policy) {
    const {enc} = ctx;
    const help = assisting(ctx);
    const held = who => activeHostiles(enc).filter(c=>distance(enc,c.id,who)==='ENGAGED');
    // Revision. If the weakest enemy is in finishing range (normal high roll,
    // no assumption of a critical), try one more attack before abandoning contact.
    if (!help && ['finish','testExit','pinExit'].includes(policy)) {
        const foe = activeHostiles(enc).sort((a,b)=>a.current.hp-b.current.hp)[0];
        const build = ctx.state.entities.pc.sheet.class;
        const preview = damagePreview(enc,ctx.content,foe.id,ctx.state);
        const hit = preview.find(k=>k.skill===kits[build][0]) || preview.find(k=>k.skill===build+'.basic_attack');
        if (!hit || hit.max<foe.current.hp) return {act:{kind:'flee'}};
    }
    const chase = ['follow','coverExit','standExit','wardExit'].includes(policy);
    if (policy==='leave' || (!help && (chase || policy!=='clear' && !held('pc').length))) return {act:{kind:'flee'}};
    const foes = activeHostiles(enc);
    const target = foes.sort((a,b)=>a.current.hp-b.current.hp)[0].id;
    const order = enc.order.slice(enc.turn_index+1).concat(enc.order.slice(0,enc.turn_index));
    const danger = order.slice(0,order.indexOf(runner)).some(id=>foes.some(f=>f.id===id));
    const build = ctx.state.entities.pc.sheet.class;
    const [main,support] = kits[build];
    const canUse = phase => !orderedPhase(ctx,phase,{preview:true}).illegal;
    const defend = {kind:'skill',skill:support};
    if (help && build==='mage' && (['ward','wardExit'].includes(policy) || policy==='mix' && danger) &&
        ['ENGAGED','SHORT'].includes(distance(enc,'pc',runner)) && canUse([defend])) {
        return {act:defend, hook:giveWard};
    }
    const hit = skill => ({kind:'attack',skill,target});
    for (const skill of [main,build+'.basic_attack']) {
        const a = hit(skill);
        if (!canUse([a])) continue;
        if (help && ['stand','screen','mix','standExit','coverExit','testExit','pinExit'].includes(policy) && held(runner).some(c=>c.id===target)
            && held('pc').some(c=>c.id===target)) return {act:a,hook:policy.startsWith('stand')||policy==='testExit'?undefined:screen};
        if (policy!=='clear' && canUse([a,{kind:'move',target,dir:'away'}]))
            return {act:{...a,move:'away'}};
        if (build==='warrior' && canUse([a,defend])) return {act:{phase:[a,defend]}};
        return {act:a};
    }
    const move = {kind:'move',dir:'closer',target};
    for (const skill of [main,build+'.basic_attack']) if (canUse([move,hit(skill)]))
        return {act:{phase:[move,hit(skill)]}};
    return {act:move};
}

// Each absorbed hit is emitted by the engine. Exactly one barrier, its giver and challenge are checked per strike.
function traceWard(ctx,records) {
    if (!records.some(r=>r.recipient===runner)) return [];
    return records.flatMap(r=>(r.strikes||[]).filter(k=>k.target===runner && k.absorbed>0).map(k=>{
        const foe = ctx.enc.combatants[r.actor];
        assert.equal(foe.side,'hostile');
        return {actor:r.actor,round:r.round,absorbed:k.absorbed,
            hpSaved:k.hp_after-Math.max(0,k.hp_before-k.final),
            qualified:foe.fixed.level>=ctx.enc.combatants.pc.fixed.level};
    }));
}

export const policies = ['clear','leave','retreat','stand','screen','follow','standExit','coverExit','read','ward','mix','wardExit'];
export const revision = ['clear','follow','finish','testExit','pinExit'];
export function resolve(ctx,policy) {
    assert.ok(policies.includes(policy) || revision.includes(policy));
    const {enc} = ctx;
    // One visible enemy at first choice: pin and get out. Otherwise keep fighting.
    if (policy==='read') policy = activeHostiles(enc).length===1 ? 'coverExit' : 'clear';
    const ward = [];
    ctx.screened = 0;
    ctx.flightContest = checkFlight;
    const early = !!enc.combatants[runner].current.defeated;
    while (!terminal(enc)) {
        assert.ok(enc.current==='pc' && enc.round<=60);
        // Her decision, independent of the player's. She fought on her first turn.
        if (assisting(ctx)) enc.intents[runner]='flee';
        const {act,hook} = choose(ctx,policy);
        ctx.afterPcAction = hook;
        const result = runCombat(ctx,act);
        assert.ok(!result.illegal,result.illegal || JSON.stringify(act));
        assert.ok(!result.records.some(r=>r.illegal));
        ward.push(...traceWard(ctx,result.records));
        delete enc.screen;
    }
    const pc=enc.combatants.pc.current, ise=enc.combatants[runner].current;
    const cleared = Object.values(enc.combatants).filter(c=>c.side==='hostile').every(c=>c.current.defeated);
    assert.equal(+pc.defeated+(+!!pc.escaped)+(+cleared),1);
    const rounds = enc.log.at(-1).round;
    const escape = enc.log.find(r=>r.actor===runner && r.kind==='flee' && r.escaped);
    const free = escape?.round ?? (cleared && !ise.defeated ? rounds : null);
    const out = {cleared:+cleared, fled:+!!pc.escaped, fallen:+pc.defeated, early:+early,
        runnerLost:+ise.defeated, runnerFled:+!!escape, abandoned:+(!free && !ise.defeated),
        free:+!!free, inTime:+(!!free && free<=3), rounds, hp:pc.hp, runnerHp:ise.hp,
        mp:0,sta:0,screened:ctx.screened,wards:enc.log.filter(r=>r.recipient===runner).length,
        absorbed:ward.reduce((n,r)=>n+r.absorbed,0),proof:+ward.some(r=>r.qualified && r.hpSaved>0)};
    for(const r of enc.log) if(r.actor==='pc' && r.cost) out[r.cost.resource]+=r.cost.amount;
    return {out,ward,free};
}

// A small local contract. Gate closes after round three, then the autonomous runner
// has an uncontested five-minute leg. Apply real arrival and travel accounting for the PC.
// No party change, no Guild payment, no magical rescue if the PC leaves first.
export function settle(ctx,result) {
    const {state:s,enc,content,dice} = ctx;
    const {out,free} = result;
    assert.ok(terminal(enc) && !ctx.settled);
    ctx.settled=true;
    const events=[];
    const book = e => { applyEvent(s,e); events.push(e); };
    book({t:'encounter.updated',d:{encounter:enc},rng_to:dice.n});
    for (const [id,c] of Object.entries(enc.combatants)) {
        if (s.entities[id].sheet) for (const resource of ['hp','sta','mp'])
            book({t:'resource.changed',d:{id,resource,value:c.current[resource]}});
        else book({t:'entity.updated',d:{id,set:{profile:{...s.entities[id].profile,hp:c.current.hp}}}});
        if (c.current.defeated) book({t:'entity.status',d:{id,status:'dead'}});
    }
    const end = endEncounterEvents(s,content,enc);
    assert.ok(!end.summary.xp_shares[runner]);
    end.events.forEach(book);
    const start = s.clock.minute;
    const travellers = [...(out.fallen ? [] : ['pc']),...(free ? [runner] : [])];
    if (travellers.length) {
        const minutes = travelPlan(s,content,s.scene.at,hall).minutes;
        if (free) book({t:'scene.left',d:{id:runner}});
        travelTimeEvents(s,content,minutes,travellers).forEach(book);
        if (!out.fallen) arrivalEvents(s,content,{to:hall}).forEach(book);
        if (free) {
            book({t:'entity.updated',d:{id:runner,set:{at:hall}}});
            if (!out.fallen) book({t:'scene.entered',d:{id:runner,band:'SHORT'}});
        }
    }
    const arrived = s.entities[runner].at===hall;
    out.delivered = +(arrived && out.inTime);
    out.together = +(out.delivered && s.scene.at===hall && s.scene.present.includes(runner));
    out.late = +(arrived && !out.inTime);
    out.minutes = s.clock.minute-start;
    out.xp = end.summary.xp_awarded;
    out.solo = +(out.delivered && !out.together);
    out.evidence = +(out.delivered && out.proof);
    assert.equal(out.delivered+out.late+out.abandoned+out.runnerLost,1);
    assert.ok(!s.party?.members?.[runner] && !s.helpers[runner]);
    assert.deepEqual(validateState(s,content),[]);
    return events;
}
