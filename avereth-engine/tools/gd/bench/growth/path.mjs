// GD3 D, pure proposals on the .326 state. No roll, no mutation and no award
import {promotionPp} from '../../../../src/skills.js';
// from narration. The native offer/accept paths and their limits stay in charge.
import {skillOf} from '../../../../src/content.js';
import {passiveEffects,passiveGain} from '../../../../src/passives.js';
import {classDrafts, classDefErrors, classOffer, offerClass} from '../../../../src/v4/class_growth.js';
import {classQuality} from '../../../../src/v4/feats.js';
import {after,learningActivity} from '../../../../src/v4/growth.js';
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
        if (k.attack?.uses==='ATK') {
            if (uses('STR') && tag('Martial')) add('offense',fight,k);
            if (tag('Precision') || (uses('AGI') && !uses('STR'))) add('precision',fight,k);
        }
        if (tag('Mobility') || (uses('AGI') && tag('Martial') && !k.basic && sh.stats.AGI>5))
            add('mobility',fight,k);
        if (tag('Arcane') && k.attack?.uses==='MATK') add('arcane',fight,k);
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
        direction, n:fights.size, why:[...skills].join(' / ')+' in '+fights.size+' qualifying fight'+(fights.size===1?'':'s')
    }));
    const count=d=>proofs.get(d)?.fights.size||0;
    const mixed=Math.min(count('arcane'),Math.max(count('precision'), count('offense')));
    if (mixed>=2) rows.push({direction:'hybrid', n:mixed, why:'Repeated weapon techniques and attack magic'});
    // The A0 general option is valid from VIT 5. Neither starting VIT 5
    // nor the Warrior's favored +1 is evidence of an allocated point.
    if (sh.stats.VIT>=5) rows.push({direction:'endurance', n:0, why:'General option · VIT '+sh.stats.VIT});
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
    // GD4 correction. When there is no second offer from repeated use,
    // take at most one existing A0 discipline supported by an actual known
    // technique AND an investment beyond the exact starter value. Label its
    // provenance honestly. Never infer a new hybrid or use the equipped item.
    if (choices.length<2) {
        const known=Object.keys(sh.skills).map(id=>skillOf(c,id,s)).filter(k=>k&&!k.item&&!k.weapon_attack&&!k.basic);
        const starter=stat=>c.start.pc.stats[stat]+Number(c.classes.get(sh.class).favored.includes(stat));
        for(const candidate of classDrafts(s,c)) {
            const dir=candidate.def.direction;
            if(choices.some(x=>x.def.direction===dir)) continue;
            const source={arcane:['Arcane','INT'],precision:['Precision','PER','AGI'],
                offense:['Martial','STR'],defense:['Defense','VIT'],control:['Control','WIL'],
                mobility:['Mobility','AGI']}[dir];
            if(!source) continue;
            const [tag,...stats]=source;
            const stat=stats.find(stat=>sh.stats[stat]>starter(stat));
            const technique=known.find(k=>k.tags?.includes(tag)
                &&(dir!=='offense'||k.attack?.scaling?.some(t=>t.stat==='STR'&&t.coef>0))
                &&(dir!=='arcane'||k.attack?.uses==='MATK'));
            if(!stat||!technique)continue;
            candidate.evidence.why='Known '+technique.name+' · '+stat+' '+sh.stats[stat]+' · training potential';
            candidate.def.description=candidate.evidence.why+' · '+passiveEffects(candidate.def.trait);
            candidate.hash=hash32(JSON.stringify(candidate.def));
            choices.unshift(candidate);
            break;
        }
    }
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
export function studyWindow(s,c,prefer=true,{quiet=false}={}) {
    if (!safe(s)) return empty();
    const dir=s.entities.pc.sheet.evolution?.direction;
    const suggestions=[];
    // Iteration III: optionally avoid prompting again from an old backlog
    // immediately after a decline. This is a display/offer rule only: ask for
    // the alternatives explicitly to see them, or earn a fresh matching mark.
    const muted=ev=>quiet && Object.values(s.growth?.evidence||{}).some(old=>
        old.status==='declined' && old.kind===ev.kind && old.skill===ev.skill &&
        old.step===ev.step && !(s.growth?.marks?.[ev.skill]||[]).some(m=>
            m.turn>old.turn && (ev.step==='rank'||m.patterns.includes(ev.step))));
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
            if (!muted(alt.d.evidence)) suggestions.push({skill:ev.skill,normal:ev.step,alternative:step,why:alt.d.evidence.why,
                name:option.def.name,rank:option.def.rank,cost:option.def.cost,proof:fights});
            return prefer?alt:event;
        }
        return event;
    }).filter(e=>!muted(e.d.evidence));
    const updated=after(s,evidence);
    const offers=offerSkills(updated,c,skillDrafts(updated,c).filter(d=>!muted(updated.growth.evidence[d.evidence])));
    return {events:[...evidence,...offers.events],offers:offers.offers,suggestions};
}

// Iteration I: for a single controlled fight, lower the threshold to
// min(old cutoff, local rank floor). E shares its challenge setting
// with defensive uses and LP, so this is deliberately tested only solo
// with a single attack style and no open lesson. Do not ship this override.
export function widened(c,level) {
    const rank=c.rules.ranks.bands.find(b=>b.min<=level && b.max>=level);
    if(!['F','E'].includes(rank?.rank)) throw Error('Not calibrated');
    const rules=structuredClone(c.rules);
    const rule=rules.proficiency.award.challenge;
    const field=rank.rank==='F'?'offensive_f_levels_below':'levels_below';
    rule[field]=Math.max(rule[field],level-rank.min);
    return {...c,rules};
}

// A read-only line near the existing Practice action. Its estimate uses the
// very grant of a complete fresh day, including affinity. It promises no
// technique or new evidence and never advances time.
export function practicePlan(s,c,sid) {
    if(!safe(s))return null;
    const sh=s.entities.pc.sheet;
    const k=skillOf(c,sid,s),entry=sh.skills[sid];
    if(!k || !entry || k.item || k.weapon_attack || entry.prof>=5)return null;
    const minutes=c.rules.growth.train_pp.min_minutes;
    const tomorrow=(Math.floor(s.clock.minute/1440)+1)*1440+9*60;
    const preview=learningActivity(s,c,{kind:'train',learn:sid},minutes,tomorrow);
    if(preview.status!=='resolved')return {why:preview.reason};
    const gain=preview.events.find(e=>e.t==='skill.progress')?.d.gained;
    if(!gain)return null;
    const remaining=(5-entry.prof)*promotionPp(c,k,s)-entry.pp;
    const days=Math.ceil(remaining/gain);
    const marks=new Set((s.growth?.marks?.[sid]||[]).map(x=>x.fight)).size;
    return {days,gain,remaining,marks,line:k.name+' · P'+entry.prof+' · '+remaining+' PP to P5 · '+
        days+' practice days at '+minutes+' min per day · '+marks+' recorded fights'};
}
