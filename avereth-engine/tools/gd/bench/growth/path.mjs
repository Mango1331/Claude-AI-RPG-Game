// GD3 D, pure proposals on the .326 state. No roll, no mutation and no award
// from narration. The native offer/accept paths and their limits stay in charge.
import {skillOf} from '../../../../src/content.js';
import {passiveEffects,passiveGain} from '../../../../src/passives.js';
import {classDrafts, classDefErrors, classOffer, offerClass} from '../../../../src/v4/class_growth.js';
import {careerOf, classQuality} from '../../../../src/v4/feats.js';
import {after} from '../../../../src/v4/growth.js';
import {safe, skillDrafts, skillEvidence, offerSkills} from '../../../../src/v4/skill_growth.js';
import {developSkill} from '../../../../src/skill_composer.js';
import {hash32} from '../../../../src/util.js';

const empty = () => ({events:[], offers:[]});
const words = {offense:'Iron', precision:'Keen', mobility:'Swift', arcane:'Arcane',
    hybrid:'Spellbound', defense:'Steadfast', endurance:'Enduring', control:'Focused'};

// One fight counts at most once per discipline even with several techniques,
// multiple hits, or a PP award AND a pattern. Never treat wearing gear, learning
// a technique, or the generic "offense" career counter as a physical hit.
export function paths(state, content) {
    const sh=state.entities.pc.sheet;
    const proofs=new Map();
    const add=(dir,fight,k) => {
        if (!proofs.has(dir)) proofs.set(dir,{direction:dir, fights:new Set(), skills:new Set()});
        const p=proofs.get(dir); p.fights.add(fight); p.skills.add(k.name);
    };
    const seen=(fight,sid) => {
        const k=skillOf(content,sid,state);
        if (!k || k.item) return;
        const uses=stat=>k.attack?.scaling?.some(t=>t.stat===stat && t.coef>0);
        const tag=t=>k.tags?.includes(t);
        if (k.attack?.damage_type==='physical') {
            if (uses('STR') && tag('Martial')) add('offense',fight,k);
            if (tag('Precision') || (uses('AGI') && !uses('STR'))) add('precision',fight,k);
        }
        if (tag('Mobility') || (uses('AGI') && tag('Martial') && !k.basic && sh.stats.AGI>5))
            add('mobility',fight,k);
        if (tag('Arcane') && k.attack?.damage_type==='magical') add('arcane',fight,k);
        if (!k.attack && (k.effects||[]).some(e=>['temp_def','temp_mdef','barrier','incoming_damage_reduction','damage_reduction_next'].includes(e.kind)))
            add('defense',fight,k);
        if (tag('Control') && k.cost?.resource==='mp') add('control',fight,k);
    };
    // Pre-party key and current party key. Ignore an ally's work and unknown formats.
    for (const key of Object.keys(state.pp_keys||{})) {
        const [,fight,sid]=key.match(/^fight:([^:]+):(?:pc:)?([^:]+)$/) || [];
        if (fight) seen(fight,sid);
    }
    for (const [sid,marks] of Object.entries(state.growth?.marks||{}))
        for (const mark of marks) seen(mark.fight,sid);
    const rows=[...proofs.values()].map(({direction,fights,skills})=>({
        direction, n:fights.size, why:[...skills].join(' / ')+' in '+fights.size+' qualifying fights'
    }));
    const count=d=>proofs.get(d)?.fights.size||0;
    const mixed=Math.min(count('arcane'),Math.max(count('precision'), count('offense')));
    if (mixed>=2) rows.push({direction:'hybrid', n:mixed, why:'Repeated weapon techniques and attack magic'});
    // General alternative for invested VIT. Compare on mechanical benefits, not names.
    if (sh.stats.VIT>5) rows.push({direction:'endurance', n:0, why:'VIT '+sh.stats.VIT});
    return rows.sort((a,b)=>b.n-a.n||a.direction.localeCompare(b.direction));
}

export function outlook(state,content) {
    const rows=paths(state,content);
    return rows.filter(x=>x.n).map(x=>words[x.direction]+' · '+x.why);
}

// Use the existing E trait budgets and effect primitives. Full candidate list
// before truncation, so an excluded pseudo-physical option cannot hide a real one.
function draft(state,c,{direction,why}) {
    const sh=state.entities.pc.sheet, quality=classQuality(state,c);
    const budget=c.rules.class_growth.budgets[quality], p=budget.per;
    const stat=stat=>({kind:'stat_bonus', stat, value:['ATK','MATK'].includes(stat)?p.offensive_stat:p.stat_bonus});
    const cost=(resource,tag)=>({kind:'cost_reduction',resource,tag,pct:p.cost_reduction});
    const pool=resource=>({kind:'max_bonus',resource,value:p.max_bonus});
    const physical={kind:'resist',damage_type:'physical',pct:p.resist};
    const effects={
        offense:[stat('ATK'),cost('sta','Martial'),pool('sta')],
        precision:[stat('ATK'),cost('sta','Precision'),pool('sta')],
        arcane:[stat('MATK'),cost('mp','Arcane'),pool('mp')],
        defense:[stat('DEF'),physical,pool('hp')],
        control:[stat('MDEF'),cost('mp','Control'),pool('mp')],
        hybrid:[stat('ATK'),stat('MATK'),cost('mp','Arcane')],
        mobility:[cost('sta','Mobility'),pool('sta'),stat('DEF')],
        endurance:[pool('hp'),physical,stat('DEF')],
    }[direction].slice(0,budget.effects[1]);
    const trait={scope:'always',condition:null,effects};
    const def={id:'class.e.'+direction, rank:'E', quality, direction, trait,
        name:words[direction]+' '+c.classes.get(sh.class).name,
        description:why.slice(0,125)+' · '+passiveEffects(trait)};
    const errors=classDefErrors(def,c);
    if (errors.length) throw Error(errors.join(', '));
    if (!passiveGain(sh,c,{...trait,id:def.id}).some(x=>x>0)) return null;
    return {def,key:'class:E:'+direction,hash:hash32(JSON.stringify(def)),evidence:{why}};
}

export function classWindow(s,c) {
    const sh=s.entities.pc.sheet;
    if (!safe(s)||sh.level<c.rules.class_growth.level||sh.evolution||classOffer(s)
        ||sh.class_history?.some(h=>h.rank==='E')) return empty();
    const rows=paths(s,c).filter(x=>x.n>=2||x.direction==='endurance');
    const choices=rows.map(row=>draft(s,c,row)).filter(Boolean);
    const mixed=choices.find(d=>d.def.direction==='hybrid');
    const take=mixed ? [...choices.filter(d=>d!==mixed).slice(0,2),mixed] : choices.slice(0,3);
    const out=offerClass(s,c,take);
    for(const o of out.offers) o.why=take.find(d=>d.def.id===o.id).evidence.why;
    return out;
}

export const standardWindow=(s,c)=>offerClass(s,c,classDrafts(s,c));

const wish={
    mobility:['closing','riposte'], offense:['crowd','closing'], precision:['cover','reach','closing'],
    hybrid:['riposte','reach','closing'], arcane:['reach','cover','riposte'],
    defense:['layered','riposte'], control:['layered','reach'], endurance:['riposte','layered'],
};

// Elect ONE development path before opening the offer. Only replace a NEW
// evidence proposal, never a saved one. All other growth (ordinary technique,
// combination and breakthrough) runs as on A0. The ordinary rank step remains
// selectable by calling with prefer=false on the very same pre-offer snapshot.
export function studyWindow(s,c,prefer=true) {
    if (!safe(s)) return empty();
    const dir=s.entities.pc.sheet.evolution?.direction;
    const suggestions=[];
    const evidence=skillEvidence(s,c).map(event=>{
        const ev=event.d.evidence;
        if (!dir||ev.kind!=='evolution') return event;
        const base=skillOf(c,ev.skill,s);
        const spent=new Set(Object.values(s.growth?.evidence||{})
            .filter(x=>x.kind==='evolution' && x.skill===ev.skill).flatMap(x=>x.fights||[]));
        const count=c.rules.growth.development.evolution_fights;
        const notes=s.growth?.marks?.[ev.skill]||[];
        for (const step of wish[dir]) {
            const fights=[...new Set(notes.filter(m=>m.patterns.includes(step)&&!spent.has(m.fight)).map(m=>m.fight))].slice(-count);
            if (fights.length<count) continue;
            const candidate=developSkill(s,c,base,step,{origin:{kind:'evolution'}});
            if (candidate.errors.length) continue;
            if (ev.step===step) break;
            const key='evo:'+ev.skill+':'+step+':'+fights.join('+');
            const alt={t:'growth.evidence',d:{evidence:{...ev,key,step,fights,
                why:base.name+' at P5 · '+step+' in '+fights.length+' qualifying fights · '+words[dir]}}};
            // Reapply the normal shape, room, ownership and P5 checks to this alternative.
            const option=skillDrafts(after(s,[alt]),c).find(d=>d.evidence===key);
            if (!option) continue;
            suggestions.push({skill:ev.skill,normal:ev.step,alternative:step,why:alt.d.evidence.why,
                name:option.def.name,rank:option.def.rank,cost:option.def.cost,proof:fights});
            return prefer?alt:event;
        }
        return event;
    });
    const updated=after(s,evidence);
    const offers=offerSkills(updated,c,skillDrafts(updated,c));
    return {events:[...evidence,...offers.events],offers:offers.offers,suggestions};
}

// Iteration I. Lower only the actual offensive F/F threshold to its rank floor.
// At E the same config field controls defense and fight LP, so do not edit it.
// Full F/E counterfactual is isolated at impact in the separate lab below.
export function widenedF(c) {
    const rules=structuredClone(c.rules);
    rules.proficiency.award.challenge.offensive_f_levels_below=13;
    return {...c,rules};
}
