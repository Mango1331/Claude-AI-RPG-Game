// Feed both GD5 P5 options through the unchanged choice policy and real damage resolver.
import assert from 'node:assert/strict';
import {load} from '../sim/combat.mjs';
import {matrix,fixture} from './profiles.mjs';
import {fight} from './fights.mjs';
import {skillEvidence,skillDrafts,offerSkills,acceptSkill} from '../../src/v4/skill_growth.js';
import {applyEvent} from '../../src/state.js';
import {validateState} from '../../src/validate.js';

const c=await load(), base='rogue.long_lunge';
function evolved(cell,variant,low) {
    const make=fixture(c,cell), s=make(0).state, sh=s.entities.pc.sheet;
    const book=events=>events.forEach(e=>applyEvent(s,e));
    sh.skills[base]={prof:5,pp:0};
    for (const id of ['one','two']) book([{t:'growth.noted',d:{fight:id,marks:{[base]:{prof:5,patterns:[]}}}}]);
    book(skillEvidence(s,c));
    book(offerSkills(s,c,skillDrafts(s,c)).events);
    const offer=s.decisions.find(x=>x.replaces===base);
    assert.ok(offer?.alternative);
    const choice=variant===0?offer:offer.alternative;
    // Change the experimental offer definition only. Let the engine calculate
    // the complete runtime skill including weapon contribution and text.
    if (variant===2) choice.skill.attack=structuredClone(offer.skill.attack);
    const accept=acceptSkill(s,c,choice.id);
    assert.ok(accept.events,accept.refuse);
    book(accept.events);
    assert.ok(acceptSkill(s,c,offer.id).refuse && acceptSkill(s,c,offer.alternative.id).refuse);
    assert.equal(sh.skills[choice.skill.id].prof,5);
    assert.ok(!sh.skills[base]);
    const attack=s.skill_defs[choice.skill.id].attack;
    assert.equal(attack.share,1);
    assert.equal(attack.uses,'ATK');
    assert.equal(attack.base,variant===1?20:12);
    assert.equal(attack.scaling[0].coef,variant===1?2:1.5);
    if (low) sh.sta=24;
    assert.deepEqual(validateState(s,c),[]);
    return seed=>{
        const ctx=make(seed);
        const r=fight(ctx,'tell','read','spring');
        const uses=ctx.enc.log.filter(x=>x.actor==='pc'&&x.skill===choice.skill.id);
        return {...r,uses:uses.length,skill:choice.skill.name,cost:uses[0]?.cost?.amount};
    };
}
console.log('scene,start,skill,n,wins,exclusive,moreHPonCommonWins,uses,cost,totalSTA,totalHP,turns');
const cells=[...matrix()].filter(x=>x.level===18&&x.build==='knife'&&x.quality==='common');
cells.push({...cells[0],scene:'casters',band:'ENGAGED',foes:[['goblin_shaman',18],['goblin_shaman',18]]});
for (const cell of cells) for(const low of [false,true]) {
    const rows=[0,1,2].map(variant=>{
        const run=evolved(cell,variant,low);
        return Array.from({length:64},(_,i)=>run(9300+i));
    });
    for(const [index,arr] of rows.entries()) {
        const sum=fn=>arr.reduce((s,r,i)=>s+Number(fn(r,rows[index===0?1:0][i])),0);
        const used=arr.find(r=>r.uses);
        assert.ok(used);
        console.log([cell.scene,low?'24':'full',index===2?'Matched Guard':used.skill,arr.length,sum(r=>r.hp>0),
            sum((r,b)=>r.hp>0&&!b.hp),sum((r,b)=>b.hp>0&&r.hp>b.hp),sum(r=>r.uses),
            used.cost,sum(r=>r.sta),sum(r=>r.hp),sum(r=>r.turns)].join(','));
    }
}
