// node tools/sim/direction_shadow.mjs [cycles]. No files or models. Each fight is
// played ONCE. Only evidence is projected to four independent offline ledgers.
import assert from 'node:assert/strict';
import {character,load} from './combat.mjs';
import {Dice} from '../../src/rng.js';
import {skillOf} from '../../src/content.js';
import {rankOf} from '../../src/derived.js';
import {skillFightQualifies} from '../../src/skills.js';
import {scaleCreature} from '../../src/npcgen.js';
import {initEncounter,runCombat,terminal} from '../../src/combat.js';
import {personalDefeats,fightFeats} from '../../src/v4/feats.js';
import {directionProofs,offensivePaths} from '../../src/v4/direction_evidence.js';
import {classDrafts,offerClass} from '../../src/v4/class_growth.js';
import {awardXp} from '../../src/progression.js';
import {applyEvent} from '../../src/state.js';

// GD5 contrast only. The product never calls this branch.
function fightProofs(s,content,enc) {
    const proofs={}, level=enc.combatants.pc.fixed.level;
    const add=(path,k,family)=>{ proofs[path] ||= {skill:k?.name || 'Heavy armour',family:family || null}; };
    for(const [id,hit] of Object.entries(enc.career.impacts || {})) {
        const k=skillOf(content,id,s), rule=content.rules.proficiency.award.challenge;
        if(!k) continue;
        const f=rankOf(level,content)==='F' && k.rank==='F';
        if(hit.level < level-(f ? rule.offensive_f_levels_below ?? 4 : rule.levels_below ?? 2)) continue;
        for (const path of offensivePaths(k,hit.family,s.entities.pc.sheet.stats.AGI>5))
            add(path,k,['arcane','control','spell'].includes(path)?null:hit.family);
    }
    for(const id of Object.keys(enc.pp?.used || {})) {
        const k=skillOf(content,id,s);
        if (!k || k.attack || k.item || !skillFightQualifies(s,content,enc,id)) continue;
        if(k.tags.includes('Mobility')) add('mobility',k);
        if(k.tags.includes('Defense') || enc.pp.used[id]==='a defense under attack') add('defense',k);
        if(k.tags.includes('Control')) add('control',k);
        if(k.tags.includes('Arcane')) add('arcane',k);
    }
    if(enc.career.practice?.['armor.Heavy']) add('defense');
    return proofs;
}

const cycles = Number(process.argv[2] || 12);
assert.ok(Number.isSafeInteger(cycles) && cycles>0);
const c = await load();
const models = ['GD5','B1','B2','B1v'];
const builds = [
    ['sword','warrior',['warrior.charge','warrior.guard']],
    ['guard','warrior',['warrior.charge','warrior.guard']],
    ['dagger','rogue',['rogue.long_lunge','rogue.piercing_thrust']],
    ['bow','rogue',['ranger.power_shot','ranger.twin_shot']],
    ['mage','mage',['mage.arcane_bolt','mage.arcane_ward']],
    ['mixed','warrior',['warrior.charge','warrior.guard']]
];
const armor = ['starter_light_armor','starter_ring_mail','starter_heavy_armor'];
function duel(s,style,skills,level,n,seed) {
    const id='foe'+n, state=structuredClone(s), anchor=n?'wolf':'boar';
    state.entities[id]={id,kind:'creature',name:anchor,anchor,status:'alive',
        location:state.scene.location,profile:scaleCreature(c.anchors.get(anchor),level,'normal',c)};
    state.scene.positions[id]={band:style==='bow'?'MEDIUM':'ENGAGED',cover:'none'};
    state.scene.awareness[id]='aware';
    const dice=new Dice(seed), trigger={actor:'pc',target:id,engage:true};
    const enc=initEncounter(state,c,dice,trigger,[{id,side:'hostile'}],'shadow.'+n,{c:true});
    const ctx={state,enc,dice,content:c,c:true};
    for (let turn=0;!terminal(enc)&&turn<30;turn++) {
        const skill=style==='mixed' && turn===0 ? 'mage.arcane_bolt' : skills[0];
        const attack={kind:'attack',target:id,skill};
        // Actual minor + major. No waiting to collect an extra hit.
        const act=style==='guard' && turn===0 ? {phase:[{kind:'skill',skill:skills[1]},attack]} : attack;
        let r=runCombat(ctx,act);
        if (r.illegal) r=runCombat(ctx,{kind:'attack',target:id,skill:Object.keys(enc.combatants.pc.fixed.actions)[0]});
        assert.ok(!r.illegal,style+': '+r.illegal);
    }
    assert.ok(terminal(enc));
    return {state,enc};
}
const results=[];
for (const [style,cls,skills] of builds) for (const piece of armor) {
    const s=character(c,{class:cls,level:14,skills,...style==='mixed'?{stats:{STR:2,VIT:2,INT:2}}:{}});
    s.entities.pc.sheet.equipment.armor=piece;
    // Controlled cross-class fixture: grant one already defined, normally resolved spell.
    if (style==='mixed') s.entities.pc.sheet.skills['mage.arcane_bolt']={prof:1,pp:0};
    const row={style,armor:piece.slice(8),wins:0,defense:{},offered:{},rejections:{}};
    for (let i=0;i<cycles;i++) {
        const worlds=models.map(()=>structuredClone(s));
        for(let n=0;n<2;n++) {
            const {state,enc}=duel(s,style,skills,12+i%3,n,1000+i*2+n);
            const e=fightFeats(state,c,enc)[0], personal=personalDefeats(c,enc);
            const won=!!e.d.stats.fights_won;
            if(won)row.wins++;
            const fingerprint=JSON.stringify({state,enc});
            models.forEach((mode,j)=>{
                const delta=mode==='GD5' ? {proofs:won?fightProofs(state,c,enc):{}} :
                    directionProofs(worlds[j],c,enc,won,personal,mode);
                if (mode==='B1v') for (const reason of delta.rejected)
                    row.rejections[reason]=(row.rejections[reason]||0)+1;
                applyEvent(worlds[j],{t:e.t,d:{...e.d,proofs:delta.proofs}});
            });
            assert.equal(JSON.stringify({state,enc}),fingerprint);
        }
        worlds.forEach((world,j)=>{
            for(const event of awardXp(world.entities.pc.sheet,14*c.rules.progression.xp_to_next_per_level,c,'shadow threshold'))
                applyEvent(world,event);
            const offers=offerClass(world,c,classDrafts(world,c)).events[0]?.d.decision.options || [];
            const mode=models[j];
            const key=offers.map(o=>o.direction).join('+');
            const choices=row.offered[mode] ||= {};
            choices[key]=(choices[key]||0)+1;
            row.defense[mode]=(row.defense[mode]||0)+Number(offers.some(o=>o.direction==='defense'));
        });
    }
    results.push(row);
}
console.log(JSON.stringify({cycles,fights:cycles*builds.length*armor.length*2,results}));
