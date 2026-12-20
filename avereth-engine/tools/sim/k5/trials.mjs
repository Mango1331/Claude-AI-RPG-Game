// Fixed paired seeds. All policies see only public reach/HP, never the next roll.
import assert from 'node:assert/strict';
import { load, character } from '../combat.mjs';
import { book, fight, trained } from './fixtures.mjs';
import { applyEvent } from '../../../src/state.js';
import { skillOf } from '../../../src/content.js';
import { deriveCharacter } from '../../../src/derived.js';
import { gearOfferProfile, wornPiece } from '../../../src/v4/items.js';
import { mintGear } from '../../../src/gear.js';
import { acceptSkill, skillEvidence, skillDrafts, offerSkills } from '../../../src/v4/skill_growth.js';
import { attackAction, runCombat, terminal, combatTargets, orderedPhase } from '../../../src/combat.js';
import { linkOptions } from '../../../src/v4/links.js';

const c=await load();
const runs=Number(process.argv[2] || 16);
const traceSeed=Number(process.argv[3]);
assert.ok(Number.isInteger(runs) && runs>0 && runs<=128);
function style(guard) {
    const id='rogue.long_lunge';
    const s=character(c,{class:'rogue',level:18,skills:[id,'rogue.evasive_step'],stats:{AGI:2,PER:1,VIT:2}});
    const sh=s.entities.pc.sheet;
    for (const base of ['dagger','light_armor']) {
        const profile=gearOfferProfile(c,{base,rank:'E',quality:'common'});
        const item=mintGear(c,s,profile,{kind:'labor',key:'k5-'+base});
        sh.equipment[profile.slot]=wornPiece(item,{id:item.piece_id,name:item.title});
    }
    const derived=deriveCharacter(sh,c);
    Object.assign(sh,{hp:derived.maxHp,mp:derived.maxMp,sta:derived.maxSta});
    applyEvent(s,{t:'skill.progress',d:{id:'pc',skill:id,to:{prof:5,pp:0}}});
    for (const fight of ['one','two']) applyEvent(s,{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}});
    book(s,{events:skillEvidence(s,c)});
    book(s,offerSkills(s,c,skillDrafts(s,c)));
    const o=s.decisions.find(x=>x.replaces===id);
    const choice=guard?o.alternative:o;
    book(s,acceptSkill(s,c,choice.id));
    return {s,ids:[choice.skill.id]};
}

function phase(ctx,ids,first,last,policy) {
    const {state,enc}=ctx;
    const me=enc.combatants.pc;
    const target=combatTargets(enc)[0].id;
    const fixed=['weapon','spell'].includes(policy);
    const preferred=fixed?Number(policy==='spell'):last===undefined ? first : Number(last===ids[0]);
    const basic=Object.keys(me.fixed.actions).filter(id=>{
        const k=skillOf(c,id,state);
        return k?.attack && (k.basic || k.weapon_attack);
    });
    let chosen;
    for (const skill of [ids[preferred],ids[1-preferred],...basic].filter(Boolean)) {
        const check=attackAction(ctx,'pc',target,skill,{validateOnly:true,autoNormalMove:true});
        if (!check.legal || check.approach_only) continue;
        chosen=[{kind:'attack',target,skill}];
        if (check.move && !attackAction(ctx,'pc',target,skill,{validateOnly:true}).legal)
            chosen.unshift({kind:'move',dir:'closer',target});
        break;
    }
    if (!chosen) return [{kind:'move',target,dir:'closer'}];
    if (chosen.length>1) return chosen;
    const a=chosen[0];
    const option=linkOptions(state,c,enc).find(o=>o.skill===a.skill && o.target===target && o.link.mode===policy);
    if (option) {
        const action={...a,link:option.link};
        if (!orderedPhase(ctx,[action],{preview:true}).illegal) return [action];
    }
    if (fixed || policy==='guard' || policy==='step') {
        const extra=policy!=='step' && me.fixed.actions['warrior.guard']?{kind:'skill',skill:'warrior.guard'}:{kind:'move',dir:'away',target};
        if (!orderedPhase(ctx,[a,extra],{preview:true}).illegal) chosen.push(extra);
    }
    return chosen;
}

function match(setup,policy,foes,budget,seed,first=0) {
    const {s,ids}=setup, ctx=fight(c,s,seed,foes,'foe',budget);
    const trace=[];
    let turns=0,links=0,uses=0,sta=0,mp=0,last;
    while (!terminal(ctx.enc)) {
        assert.ok(++turns<=45,'stalemate');
        const result=runCombat(ctx,{phase:phase(ctx,ids,first,last,policy)});
        assert.ok(!result.illegal,result.illegal);
        const hit=result.records.find(r=>r.actor==='pc' && r.kind==='attack');
        last=hit?.skill;
        if(hit?.link)links++;
        if(ids.includes(last))uses++;
        for (const r of result.records.filter(r=>r.actor==='pc')) for(const b of [r.cost,r.bonusCost]) {
            if (b?.resource==='sta') sta+=b.amount;
            if (b?.resource==='mp') mp+=b.amount;
        }
        if (seed===traceSeed) trace.push({turns,skill:last,mode:hit?.link?.mode,
            hp:ctx.enc.combatants.pc.current.hp,sta,mp,hits:result.records.flatMap(r=>
                (r.strikes||[]).map(h=>[r.actor,h.target,h.hp_before,h.hp_after,h.absorbed]))});
    }
    const hero=ctx.enc.combatants.pc.current;
    const killed=Object.values(ctx.enc.combatants).filter(f=>f.side==='hostile').every(f=>f.current.defeated);
    assert.ok(killed || hero.defeated,'nonterminal outcome');
    return {win:Number(killed && !hero.defeated),hp:hero.hp,sta,mp,uses,links,turns,trace};
}
const styles={efficient:style(false),guarded:style(true)};
const cases=[
    ['lair',[['serpent',17,'ENGAGED'],['bear',17,'ENGAGED','elite']]],
    ['den',[['ogre',18,'SHORT'],['wolf',17,'SHORT','elite']]],
    ['casters',[['goblin_shaman',18,'ENGAGED'],['goblin_shaman',18,'ENGAGED']]],
    ['hunt',[['feline',18,'LONG','elite']]],
];
function rows(name,first,policies,attempt) {
    const results=policies.map(p=>Array.from({length:runs},(_,i)=>attempt(p,first+i)));
    for (const [j,entries] of results.entries()) {
        const sum=fn=>entries.reduce((n,r,i)=>n+Number(fn(r,i)),0);
        const exclusive=sum((r,i)=>r.win && !results.some((a,k)=>k!==j && a[i].win));
        const firstOnly=entries.findIndex((r,i)=>r.win && !results.some((a,k)=>k!==j && a[i].win));
        const last=results[policies.length===2?1-j:0];
        const stats=['win','hp','turns','sta','mp','uses','links'].map(key=>sum(r=>r[key]));
        console.log([name,policies[j],runs,...stats,exclusive,firstOnly<0?'':firstOnly+first,
            sum((r,i)=>r.win && !last[i].win),sum((r,i)=>!r.win && last[i].win)].join(','));
        const traced=entries.find(r=>r.trace.length);
        if(traced)console.error(name,policies[j],JSON.stringify(traced.trace));
    }
}
console.log('trial,policy,n,wins,hp,turns,sta,mp,skills,links,onlyWin,example,vsRef,refWins');
for(const [name,foes] of cases) for(const [budget,b] of Object.entries({full:{},tired:{sta:24}}))
    rows('J1-'+name+'-'+budget,9300,Object.keys(styles),(p,seed)=>match(styles[p],p,foes,b,seed));
const knot=[['skeleton',14,'ENGAGED'],['goblin_shaman',14,'MEDIUM']];
for(const [build,setup,foes] of [
    ['iron',trained(c,false,'offense'),knot],
    ['spellbound',trained(c),knot],
    ['bow',trained(c,true),[['boar',15,'SHORT','elite']]],
]) for(const [budget,b] of Object.entries({full:{},tired:{sta:19,mp:24}})) for(const first of [0,1])
    rows('K-'+build+'-'+budget+'-'+(first?'spell':'weapon'),12500,
        build==='bow'?['normal','pierce','ward','step','weapon','spell']:['normal','pierce','ward','guard','step','weapon','spell'],(p,seed)=>match(setup,p,foes,b,seed,first));

// A physical guard cannot stop spells. A visibly wounded hero facing a caster
// has about three enemy hits left before the fourth strike can land.
const injured=trained(c);
for(const first of [0,1]) rows('K-hex-wounded-'+(first?'spell':'weapon'),12500,
    ['normal','pierce','ward','guard','step','weapon','spell'],
    (p,seed)=>match(injured,p,[['goblin_shaman',15,'ENGAGED','elite']],{hp:140},seed,first));
