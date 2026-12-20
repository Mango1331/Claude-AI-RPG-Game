// Patch 9D: one E-rank choice group, exactly one active class trait. Base Class remains a content id.
import { skillOf } from '../content.js';
import { clone, hash32, normText } from '../util.js';
import { applyEvent } from '../state.js';
import { deriveCharacter, fullMana } from '../derived.js';
import { effectErrors, passiveEffects, passiveWhen, passiveGain } from '../passives.js';
import { careerOf, classQuality } from './feats.js';
import { safe } from './skill_growth.js';

export const classOffer = (s) => (s.decisions || []).find((d) => d.kind === 'class') || null;
export const legacyValue = (history, content) => (history || []).reduce((n, h) => n + (content.rules.class_growth.legacy[h.quality] || 0), 0);
export const className = (sheet, content) => sheet.evolution?.name || content.classes.get(sheet.class)?.name || sheet.class || 'no Class';
const plain = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max && !/[<>{}`$\\\u0000-\u001f\u007f]/.test(v);
const DIRECTIONS = ['offense', 'defense', 'arcane', 'precision', 'mobility', 'control', 'hybrid', 'endurance'];

/** A class validates metadata and uses the same effect primitives with its own E budget. */
export function classDefErrors(def, content) {
    if (!def || typeof def !== 'object' || Array.isArray(def)) return ['class profile: an object'];
    const e = [];
    for (const key of Object.keys(def)) if (!['id', 'name', 'description', 'flavor', 'rank', 'quality', 'direction', 'trait'].includes(key)) e.push(`class: unknown field ${key}`);
    if (typeof def.id !== 'string' || !/^class\.e\.[a-z_]+$/.test(def.id)) e.push('class id: class.e.<direction>');
    if (!plain(def.name, 40) || !/^[A-Za-z][A-Za-z' -]{1,39}$/.test(def.name)) e.push('class name: 2-40 letters');
    if (!plain(def.description, 300)) e.push('class description: up to 300 characters');
    if (def.flavor !== undefined && (!plain(def.flavor, 160) || /\d/.test(def.flavor))) e.push('class flavor: one line, no numbers');
    if (def.rank !== 'E') e.push('only E class profiles are implemented');
    const budget = content.rules.class_growth.budgets[def.quality];
    if (!budget) e.push('first evolution quality: normal or rare; Legendary needs prior Rare');
    if (!DIRECTIONS.includes(def.direction)) e.push('unsupported class direction');
    if (!def.trait || typeof def.trait !== 'object' || Array.isArray(def.trait)) e.push('class trait: an object');
    else {
        for (const key of Object.keys(def.trait)) if (!['scope', 'condition', 'effects'].includes(key)) e.push(`class trait: unknown field ${key}`);
        e.push(...effectErrors(def.trait, content, budget));
    }
    return e;
}

/** Evidence selects mechanical directions, never a catalog of later classes. */
const paths = {
    offense:['STR','Land a STR weapon strike or STR Martial attack'],
    precision:['PER','Hit with a bow, precision weapon or Precision technique'],
    mobility:['AGI','Use Mobility or an agile Martial attack with AGI above 5'],
    defense:['VIT','Reduce a challenging strike yourself or for a safely rescued ally. Armour alone must stop as much as partial cover or avert a lethal hit'],
    arcane:['INT','Use an effective Arcane attack or ward'],
    control:['WIL','Apply a Control technique'],
    hybrid:['INT','Prove separate weapon and spell uses twice each'],
    endurance:['VIT','Reach VIT 5'],
};

function proofLabel(proof) {
    if (!proof) return undefined;
    const how = {rescue:'ally protected',guard:'active defence',armor:'substantial armour protection'};
    return how[proof.kind] ? proof.skill+' · '+how[proof.kind] : proof.skill;
}

export function classPaths(s) {
    const sh=s.entities.pc.sheet, proof=careerOf(s).proofs || {};
    const count=k=>proof[k]?.count || 0;
    return Object.entries(paths).map(([id,[stat,how]])=>{
        const n=id==='hybrid' ? Math.min(count('weapon'),count('spell')) : count(id);
        const earned=id==='endurance' ? sh.stats.VIT>=5 : n>=2;
        return {id,name:WORDS[id],stat,how,n,earned,preferred:sh.preference===id,
            last:proofLabel(proof[id]),invested:sh.invested?.[stat] || 0,deeds:(s.deeds || []).filter(d=>d.stat===stat).length};
    }).sort((a,b)=>b.n-a.n || b.deeds-a.deeds || b.invested-a.invested || a.id.localeCompare(b.id));
}

export function directions(s,content) {
    const quality=classQuality(s,content);
    const valid=classPaths(s).filter(x=>x.earned).filter(x=>{
        const trait=traitFor(x.id,quality,content);
        if(classDefErrors({id:'class.e.'+x.id,name:WORDS[x.id],rank:'E',quality,direction:x.id,description:passiveEffects(trait),trait},content).length) return false;
        return passiveGain({...s.entities.pc.sheet,evolution:null},content,{...trait,id:'class.e.'+x.id}).some(n=>n>0);
    });
    const main=valid.filter(x=>x.id!=='endurance');
    const all=main.length<2 ? valid : main;
    const chosen=all.slice(0,3);
    for(const extra of [all.find(x=>x.id==='hybrid'),all.find(x=>x.preferred)]) {
        if(extra && !chosen.includes(extra)) {
            const idx=chosen.findLastIndex(x=>!x.preferred && x.id!=='hybrid');
            if(idx>=0) chosen[idx]=extra;
        }
    }
    return chosen.map(x=>x.id);
}

// The offer freezes these facts. An older offer only claims what its saved evidence actually says.
export function directionReason(direction, evidence) {
    const {style = {}, attributes = {}, known = {}} = evidence || {};
    const [stat, ...tags] = ({
        offense:['STR','Martial','Strike'], defense:['VIT','defense','Defense','armor.Heavy'],
        precision:['PER','Precision'], mobility:['AGI','Mobility','Agile'], arcane:['INT','Arcane'],
        control:['WIL','Control'], hybrid:[null,'Arcane','Martial','Precision','Strike'], endurance:['VIT']
    })[direction] || [];
    const label = {'armor.Heavy':'Heavy armour practice',Strike:'STR weapon wins',Agile:'Agile technique wins',offense:'Attacking',defense:'Defending'};
    const p=evidence?.proofs?.[direction];
    return [direction, p && proofLabel(p)+' · '+p.count+' qualifying contributions',evidence?.invested?.[stat] && stat+' invested +'+evidence.invested[stat], ...tags.flatMap(t => style[t] ? [(label[t] || t)+' ×'+style[t]] :
        known[t] ? [known[t]+' known '+t] : []), attributes[stat] && stat+' '+attributes[stat]].filter(Boolean).join(' · ');
}

export function growthEvidence(s, content) {
    const sh = s.entities.pc.sheet;
    const known = {};
    for (const id of Object.keys(sh.skills || {})) {
        const k = skillOf(content,id,s);
        if (k && !k.item && !k.weapon_attack) for (const t of k.tags || []) known[t] = (known[t] || 0) + 1;
    }
    return {proofs:clone(careerOf(s).proofs || {}),invested:clone(sh.invested || {}),style:clone(careerOf(s).style), attributes:clone(sh.stats), known};
}

function traitFor(direction, quality, content) {
    const b = content.rules.class_growth.budgets[quality], p = b.per;
    const stat = (stat) => ({ kind: 'stat_bonus', stat, value: ['ATK', 'MATK'].includes(stat) ? p.offensive_stat : p.stat_bonus });
    const pool = (resource) => ({ kind: 'max_bonus', resource, value: p.max_bonus });
    const cost = (resource, tag) => ({ kind: 'cost_reduction', resource, tag, pct: p.cost_reduction });
    const resist = (damage_type) => ({ kind: 'resist', damage_type, pct: p.resist });
    const effects = {
        offense: [stat('ATK'), cost('sta', 'Martial'), pool('sta')],
        defense: [stat('DEF'), resist('physical'), pool('hp')],
        arcane: [stat('MATK'), cost('mp', 'Arcane'), pool('mp')],
        precision: [stat('ATK'), cost('sta', 'Precision'), pool('sta')],
        // GV-02 (G2): an agile direction plays agile – cheaper Mobility techniques and more stamina for them, the DEF of
        // a moving fighter only at Rare; the same E budget and primitives as every direction (until .317 a weaker Defense)
        mobility: [cost('sta', 'Mobility'), pool('sta'), stat('DEF')],
        control: [stat('MDEF'), cost('mp', 'Control'), pool('mp')],
        hybrid: [stat('ATK'), stat('MATK'), cost('mp', 'Arcane')],
        endurance: [pool('hp'), resist('physical'), stat('DEF')],
    }[direction].slice(0, b.effects[1]);
    return { scope: 'always', condition: null, effects };
}

const WORDS = { offense: 'Iron', defense: 'Steadfast', arcane: 'Arcane', precision: 'Keen', mobility: 'Swift', control: 'Focused', hybrid: 'Spellbound', endurance: 'Enduring' };

/** One deterministic batch per claim. No claim can be blocked by the three Skill/Passive slots. */
export function classDrafts(s, content) {
    const sh = s.entities?.pc?.sheet;
    if (!safe(s) || !sh || sh.level < content.rules.class_growth.level || sh.evolution || (sh.class_history || []).some((h) => h.rank === 'E') || classOffer(s)) return [];
    const quality = classQuality(s, content);
    const cls = content.classes.get(sh.class);
    const evidence = { base: cls?.name, stats: clone(sh.stats), style: clone(careerOf(s).style),
        skills: Object.keys(sh.skills).map((id) => { const k = skillOf(content,id,s); return k ? { name:k.name, tags:k.tags, aspects:k.aspects || [], prof:sh.skills[id].prof, origin:k.origin?.kind || 'starter' } : null; }).filter(Boolean),
        passives: Object.values(sh.passives || {}).map((p) => ({ name:p.name,effects:p.effects })),
        feats: Object.values(careerOf(s).feats).map((f) => ({ title:f.title,context:f.context,facts:f.facts })) };
    return directions(s, content).map((direction) => {
        const trait = traitFor(direction, quality, content);
        const def = { id: `class.e.${direction}`, name: `${WORDS[direction]} ${cls?.name || 'Adept'}`, description: `E-rank ${direction} class trait: ${passiveEffects(trait)}.`, rank: 'E', quality, direction, trait };
        return { key: `class:E:${direction}`, hash: hash32(JSON.stringify({def,evidence})), def, evidence };
    }).filter((d) => !classDefErrors(d.def, content).length && passiveGain({ ...sh, evolution: null }, content, { ...d.def.trait, id: d.def.id }).some((n) => n > 0));
}

export function classText(def) {
    return `${def.name} [${def.rank} · ${def.quality === 'rare' ? 'Rare' : 'Normal'}] — ${passiveWhen(def.trait)}: ${passiveEffects(def.trait)}`;
}

export function offerClass(s, content, drafts, entries = {}) {
    if (!drafts.length || classOffer(s) || !safe(s)) return { events: [], offers: [] };
    const names = new Set();
    const options = drafts.map((d) => {
        const n = entries[d.key];
        let def = clone(d.def);
        if (n && !n.fallback) {
            const named = { ...def, name: n.name, ...(n.flavor ? { flavor: n.flavor } : {}) };
            if (!classDefErrors(named, content).length && !names.has(normText(named.name))) def = named;
        }
        if (names.has(normText(def.name))) {
            const base = d.def.name.slice(0, 35).trim();
            def.name = [d.def.name, ...['II','III','IV','V'].map((r) => `${base} ${r}`)].find((n) => !names.has(normText(n))) || `${base} VI`;
        }
        names.add(normText(def.name));
        return def;
    });
    const decision = { id: 'dec.class.e', kind: 'class', at: null, turn: s.turn, rank: 'E', options, evidence: { stats: clone(careerOf(s).stats), feats: Object.keys(careerOf(s).feats), ...growthEvidence(s,content) } };
    return { events: [{ t: 'decision.opened', d: { decision } }], offers: options.map((o, i) => ({ key: drafts[i].key, name: o.name, text: classText(o), id: o.id })) };
}

/**
 * GV-03 (G3, .317): before the class is chosen, he may ask for new options when his actual evidence since the offer is
 * substantial and points to a direction the open choice lacks: at least 3 new style credits (won fights, techniques
 * used), a newly learned technique or 3 newly invested attribute points. No reroll of the same evidence, never after a
 * class was accepted; the open choice is closed on his word only and the new one comes at his next safe regular turn.
 * {ok, fresh, now} | {why}
 */
export const RENEWAL = Object.freeze({ style: 3, known: 1, attributes: 3 });
export function classRenewal(s, content) {
    const d = classOffer(s), sh = s.entities?.pc?.sheet;
    if (!d || !sh) return { why: 'no class choice is open' };
    if (sh.evolution || (sh.class_history || []).some((h) => h.rank === 'E')) return { why: 'his E class is chosen already' };
    if (!safe(s)) return { why: 'not during a fight' };
    const now = directions(s, content), had = new Set(d.options.map((o) => o.direction));
    const fresh = now.filter((x) => !had.has(x));
    const then = d.evidence || {}, ev = growthEvidence(s, content);
    const grown = (cur, old) => Object.entries(cur || {}).reduce((n, [k, v]) => n + Math.max(0, (v || 0) - (old?.[k] || 0)), 0);
    const style = grown(ev.style, then.style), known = grown(ev.known, then.known), attributes = grown(ev.attributes, then.attributes);
    if (!fresh.length) return { why: `his evidence still points to the offered directions (${now.join(', ') || 'none'}); the same options stay` };
    if (style < RENEWAL.style && known < RENEWAL.known && attributes < RENEWAL.attributes)
        return { why: `too little new evidence since the offer (style +${style}, techniques +${known}, attributes +${attributes}; needs style +${RENEWAL.style}, a new technique or attributes +${RENEWAL.attributes})` };
    return { ok: true, fresh, now };
}

/** The option id fits the existing development.accept offer reference; the group itself asks which option. */
export function classSelection(s, ref) {
    const d = classOffer(s);
    if (!d) return null;
    const option = d.options.find((o) => o.id === ref);
    return option ? { decision: d, option } : (ref === d.id ? { decision: d, option: null } : null);
}

export function acceptClass(s, content, ref) {
    const no = (why) => ({ refuse: why, line: `NO CLASS CHANGE — ${why}. His class stays as it is.` });
    const selected = classSelection(s, ref);
    if (!selected?.option) return no('choose one of the class options shown by #class');
    if (!safe(s)) return no('choose the class after the fight, with no combat pending');
    const sh = s.entities.pc.sheet, def = selected.option;
    if (sh.level < content.rules.class_growth.level || sh.evolution || (sh.class_history || []).some((h) => h.rank === 'E')) return no('this E evolution is not available');
    const errors = classDefErrors(def, content);
    if (errors.length) return no(errors.join('; '));
    if (!passiveGain({ ...sh, evolution: null }, content, { ...def.trait, id: def.id }).some((n) => n > 0)) return no('this trait adds nothing within the shared effect limits; the choice remains open');
    const events = [{ t: 'class.evolved', d: { id: 'pc', profile: clone(def), evidence: clone(selected.decision.evidence) } }, { t: 'decision.closed', d: { id: selected.decision.id, status: 'accepted' } }];
    const view = clone(s);
    try { for (const e of events) applyEvent(view, e); } catch (err) { return no(err.message); }
    const dv = deriveCharacter(view.entities.pc.sheet, content);
    for (const [resource, max] of [['hp', dv.maxHp], ['mp', dv.maxMp], ['sta', dv.maxSta]]) if (sh[resource] > max) events.push({ t: 'resource.changed', d: { id: 'pc', resource, value: max, ...fullMana(sh,resource,max,dv.maxMp,dv.maxSta) } });
    return { events, booked: { name: def.name, quality: def.quality, text: classText(def) }, line: `CLASS EVOLVED — ${classText(def)}, booked by the engine. His Base Class ${content.classes.get(sh.class).name}, Skills, Passives and Favored Stats remain. This one class trait is active; it takes no Passive slot.` };
}

export function classLines(s, content) {
    const sh = s.entities.pc.sheet;
    const level = content.rules.class_growth.level;
    const out = [`Current class: ${className(sh, content)} | Class quality: ${sh.evolution?.quality || 'Normal (Base Class)'}`];
    if (sh.evolution) out.push(`Class trait: ${classText(sh.evolution)} (shared effect caps; no Passive slot)`, ...(sh.evolution.flavor ? [`Description (appearance only): ${sh.evolution.flavor}`] : []));
    out.push(`Evolution history: ${(sh.class_history || []).map((h) => `${h.name} [${h.rank}/${h.quality}]`).join(' → ') || 'none'}`, `Class legacy: ${legacyValue(sh.class_history, content)} (future budget potential; no extra active traits)`);
    const d = classOffer(s);
    if (d) {
        // MV-07/GV-03 (.317): the choice is his System command (no time, no PULSE) or his own words in the story
        out.push('CLASS CHOICE — #class choose <number or id> (or say "I choose <class name> as my class"). #class later keeps these same options; #class renew asks for new ones once his evidence has really changed:', ...d.options.map((o, i) => `${i + 1}. ${classText(o)} (${o.id})`));
        const r = classRenewal(s, content);
        out.push(r.ok ? `New evidence since the offer points to: ${r.fresh.join(', ')} — #class renew closes this choice and offers new options at the next safe turn.` : `Renewal: ${r.why}.`);
    }
    else if (!sh.evolution) out.push(sh.level >= level ? (safe(s) && !classDrafts(s,content).length ? 'E class evolution due; no supported trait currently adds an effect within the shared caps. The entitlement stays.' : 'E class evolution due; offered at the next safe regular turn.') : `Next class evolution: Level ${level} / E.`);
    if (sh.level >= content.rules.ranks.bands.find((b) => b.rank === 'D').min) out.push('Higher class evolutions D–S and Domains are not implemented; Power Rank still follows Level.');
    return out;
}
