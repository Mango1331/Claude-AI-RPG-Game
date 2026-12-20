// Patch 9D: compact lifetime facts, not narrator claims or a second combat log.
import { skillFightQualifies } from '../skills.js';
import {rankOf} from '../derived.js';
import { skillOf } from '../content.js';
import { hash32, clone } from '../util.js';
import { dungeonOf } from './dungeon.js';

export const FEAT_TITLES = { giant: 'Giant Slayer', odds: 'Against the Odds', survival: 'Extraordinary Survival', development: 'Remarkable Development' };
export const careerOf = (s) => s.career || { seen: {}, stats: {}, feats: {}, style: {} };

/** Every actual HP loss is tracked before the encounter log is shortened. */
export function noteContribution(ctx, attacker, target, lost, skill) {
    if (target.id==='pc' && target.fixed.armor_class && lost>0 && attacker.side==='hostile') {
        const book=(ctx.enc.career ||= { damage:{}, personal:{} });
        (book.practice ||= {})['armor.'+target.fixed.armor_class]=1;
    }
    if (target.side !== 'hostile' || lost <= 0) return;
    const book = (ctx.enc.career ||= { damage: {}, personal: {} });
    book.damage[target.id] = (book.damage[target.id] || 0) + lost;
    if (attacker.id !== 'pc') return;
    book.personal[target.id] = (book.personal[target.id] || 0) + lost;
    // At impact, before any subsequent weapon change. Repeated blows never multiply a style per fight.
    const family = attacker.fixed.weapon_family;
    if (skill && !skill.item) {
        const hits = book.impacts ||= {};
        if ((hits[skill.id]?.level ?? -1) < target.fixed.level)
            hits[skill.id] = {level:target.fixed.level, family:family || null};
    }
    if (family && (skill?.weapon_attack || skill?.weapon_families?.includes(family))) {
        (book.practice ||= {})['weapon.' + family] = 1;
        if (skill.id === 'weapon.strike' && ['melee','heavy_melee'].includes(family)) book.practice.Strike = 1;
        // GV-01 (G1): the weapon's own shot of a bow or blow of a precision weapon (no learned technique: that one counts
        // by its own tags) is aimed work; fightFeats books it as Precision once, unless a Precision technique already did
        if (skill.weapon_attack && ['bow','precision'].includes(family)) book.aimed = 1;
    }
    if (!skill?.basic && skill?.tags?.includes('Martial') && !skill.tags.includes('Mobility') &&
        skill.attack?.scaling?.some(a => a.stat === 'AGI' && a.coef > 0)) (book.practice ||= {}).Agile = 1;
}

function contextOf(s, enc, ids) {
    const kinds = [...new Set(ids.map((id) => {
        const e = s.entities[id] || {};
        return e.anchor || e.profile?.anchor || e.species || e.sheet?.template || e.template || e.kind || 'unknown';
    }))].sort();
    const place = (s.scene?.at && dungeonOf(s, s.scene.at)) || s.scene?.location || 'unknown';
    return `${kinds.join(',')}@${place}`;
}

// One shared definition of a personal kill. No credit for an ally's work or surrender.
export function personalDefeats(content, enc) {
    if (!enc.career) return [];
    return (enc.defeated || []).filter((id) => {
        const c = enc.combatants[id];
        const damage = enc.career.damage[id] || 0;
        return c?.side === 'hostile' && c.current.hp === 0 && !c.current.surrendered &&
            damage > 0 && (enc.career.personal[id] || 0) >= content.rules.class_growth.personal_share * damage;
    });
}

/** The engine's own result of one finished fight. Old fights without contribution data give no invented credit. */
function fightProofs(s,content,enc) {
    const proofs={}, level=enc.combatants.pc.fixed.level;
    const add=(path,k,family)=>{ proofs[path] ||= {skill:k?.name || 'Heavy armour',family:family || null}; };
    for(const [id,hit] of Object.entries(enc.career.impacts || {})) {
        const k=skillOf(content,id,s), rule=content.rules.proficiency.award.challenge;
        if(!k) continue;
        const f=rankOf(level,content)==='F' && k.rank==='F';
        if(hit.level < level-(f ? rule.offensive_f_levels_below ?? 4 : rule.levels_below ?? 2)) continue;
        const tag=t=>k.tags?.includes(t), scales=stat=>k.attack?.scaling?.some(a=>a.stat===stat && a.coef>0);
        const martial=tag('Martial') && scales('STR') && (id!=='weapon.strike'||['melee','heavy_melee'].includes(hit.family));
        const precision=tag('Precision') || (k.weapon_attack && ['precision','bow'].includes(hit.family));
        const magic=tag('Arcane') && (scales('INT') || scales('WIL') || scales('MATK'));
        if(martial) add('offense',k,hit.family);
        if(precision) add('precision',k,hit.family);
        if(magic) add('arcane',k);
        if(tag('Mobility') || (martial && scales('AGI') && s.entities.pc.sheet.stats.AGI>5)) add('mobility',k,hit.family);
        if(tag('Control')) add('control',k);
        if(!magic && (martial || precision)) add('weapon',k,hit.family);
        if(magic && !martial && !precision) add('spell',k);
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

export function fightFeats(s, content, enc) {
    if (!enc?.career || careerOf(s).seen?.[`fight:${enc.id}`]) return [];
    const pc = enc.combatants.pc;
    const won = !enc.negotiatedEnd && !pc.current.defeated && !pc.current.escaped;
    const r = content.rules.class_growth;
    const personal = personalDefeats(content, enc);
    const source = `fight:${enc.id}`;
    const stats = { fights_won: won && personal.length ? 1 : 0, foes_defeated: personal.length,
        stronger_defeated: personal.filter((id) => enc.combatants[id].fixed.level > pc.fixed.level).length };
    const style = won && personal.length ? { ...enc.career.practice } : {};
    for (const sid of Object.keys(enc.pp?.used || {})) {
        const k = skillOf(content, sid, s);
        if (!k || k.item || k.weapon_attack) continue;
        for (const tag of k.tags || []) style[tag] = (style[tag] || 0) + 1;
        const role = k.attack ? 'offense' : (k.effects || []).some((e) => ['temp_def', 'temp_mdef', 'barrier', 'incoming_damage_reduction', 'damage_reduction_next'].includes(e.kind)) ? 'defense' : 'utility';
        style[role] = (style[role] || 0) + 1;
    }
    // GV-01 (G1): his own qualified bow shots or precision-weapon blows in a fight he won are Precision practice, once per
    // fight and never beside a Precision technique of the same fight (no double credit); a weapon only worn counts nothing
    if (won && personal.length && enc.career.aimed && !style.Precision) style.Precision = 1;
    const context = contextOf(s, enc, personal);
    const feats = [];
    const gap = personal.length ? Math.max(...personal.map((id) => enc.combatants[id].fixed.level - pc.fixed.level)) : 0;
    const facts = { fight: enc.id, level: pc.fixed.level, gap, personal: personal.length };
    const add = (kind, more = {}) => feats.push({ key: `${kind}:${hash32(context)}`, kind, title: FEAT_TITLES[kind], context, source, turn: s.turn, minute: s.clock.minute, facts: { ...facts, ...more } });
    if (won && personal.length && gap >= r.giant_gap) add('giant', { extreme: pc.fixed.level === 1 && personal.some((id) => enc.combatants[id].fixed.level >= content.rules.ranks.bands.find((b) => b.rank === 'E').min) });
    if (won && personal.filter((id) => enc.combatants[id].fixed.level >= pc.fixed.level).length >= r.outnumbered) { add('odds'); stats.outnumbered_wins = 1; }
    const t = enc.pp?.trial;
    if (won && personal.length && t && t.start >= r.survival.start_pct && t.low <= r.survival.low_pct && gap >= r.survival.gap && personal.some((id) => t.foes.includes(id))) {
        add('survival', { start: t.start, low: t.low }); stats.dangerous_wins = 1;
    }
    stats.extraordinary_wins = feats.length ? 1 : 0;
    return [{ t: 'career.recorded', d: { source, stats, feats, style, proofs:won && personal.length ? fightProofs(s,content,enc) : {} } }];
}

/** An accepted mechanical Skill evolution is development; PP and mere names are not. */
export function developmentFeats(s, content, events) {
    const out = events.filter((e) => e.t === 'skill.evolved' && e.d.id === 'pc').flatMap((e) => {
        const k = skillOf(content, e.d.to, s);
        const source = `evolution:${e.d.to}`;
        if (!k || careerOf(s).seen?.[source]) return [];
        const context = `development:${(k.tags || []).slice().sort().join(',')}:${k.complexity}`;
        return [{ t: 'career.recorded', d: { source, stats: {}, style: {}, feats: [{ key: `development:${hash32(context)}`, kind: 'development', title: FEAT_TITLES.development, context, source, turn: s.turn, minute: s.clock.minute, facts: { skill: k.id, complexity: k.complexity } }] } }];
    });
    // .281 Etappe 7 (Wirtschaftsreview B9): a learning session books its minutes per game day (growth.js dayParts:
    // parts [{day, minutes}]); each actual part counts once for its goal and day, by the goal's disciplines, as before
    for (const e of events.filter((e) => e.t === 'growth.session' && e.d.goal)) {
        const goal = s.growth?.goals?.[e.d.goal];
        if (!goal) continue;
        for (const p of (e.d.parts || []).filter((x) => Number.isInteger(x?.day) && x.minutes > 0)) {
            const source = `training:${e.d.goal}:${p.day}`;
            if (careerOf(s).seen?.[source] || out.some((x) => x.d.source === source)) continue;
            const style = Object.fromEntries((goal.target.tags || []).map((tag) => [tag,1]));
            if (Object.keys(style).length) out.push({ t:'career.recorded', d:{source,stats:{},feats:[],style} });
        }
    }
    return out;
}

/** One stable source is counted once. Only compact facts and the best record of each category/context are kept. */
export function applyCareerEvent(s, d) {
    const c = (s.career ||= { seen: {}, stats: {}, feats: {}, style: {}, since: { turn: s.turn, minute: s.clock.minute } });
    if (c.seen[d.source]) {
        // .281 F4a (Fachplan F §7.1 I5, §7.4; ENT-340): every producer asks careerOf(s).seen before it records, so a
        // second record of a source is a repeated booking. It still counts once (the fold reads every whole history as
        // before, nothing stops), but no longer silently: the repetition is noted here (stateHints, #audit) and the log
        // scan (src/validate.js LOG_KEYS, tools/replay/mechanical_invariants.mjs) refuses it.
        c.repeated = [...(c.repeated || []), { source: d.source, turn: s.turn }].slice(-5);
        return;
    }
    c.seen[d.source] = true;
    for (const [key,last] of Object.entries(d.proofs || {})) {
        const ledger=c.proofs ||= {};
        ledger[key]={count:(ledger[key]?.count || 0)+1,source:d.source,...last};
    }
    for (const [k, n] of Object.entries(d.stats || {})) c.stats[k] = (c.stats[k] || 0) + n;
    for (const [k, n] of Object.entries(d.style || {})) c.style[k] = (c.style[k] || 0) + n;
    for (const f of d.feats || []) {
        const old = c.feats[f.key];
        if (!old || f.facts?.extreme || (f.facts?.gap || 0) > (old.facts?.gap || 0)) c.feats[f.key] = clone(f);
    }
}

/** First evolution is capped at Rare. Extreme facts survive for a future Legendary gate. */
export function classQuality(s, content) {
    const c = careerOf(s), r = content.rules.class_growth.rare;
    const feats = Object.values(c.feats || {});
    const contexts = {};
    for (const f of feats) {
        // All Skill developments together are one contribution, including previously saved .55 contexts.
        const key = f.kind === 'development' ? 'development' : f.context;
        contexts[key] = Math.min(f.kind === 'development' ? 1 : r.per_context, (contexts[key] || 0) + 1);
    }
    const points = Object.values(contexts).reduce((a, b) => a + b, 0);
    return (s.entities?.pc?.sheet?.class_history || []).some((h) => ['rare','legendary'].includes(h.quality)) || feats.some((f) => f.kind === 'giant') || (points >= r.feats && Object.keys(contexts).length >= r.contexts) ? 'rare' : 'normal';
}

export function featLines(s, content) {
    const c = careerOf(s);
    return ['[SYSTEM // FEATS]', `Tracked career${c.since ? ` since turn ${c.since.turn}` : ': tracking begins with Patch 9D'}.`,
        `Fights won ${c.stats.fights_won || 0} | Personally defeated ${c.stats.foes_defeated || 0} | Stronger foes ${c.stats.stronger_defeated || 0}`,
        `Extraordinary wins ${c.stats.extraordinary_wins || 0} | Outnumbered wins ${c.stats.outnumbered_wins || 0} | Dangerous wins ${c.stats.dangerous_wins || 0}`,
        `Class quality unlocked: ${classQuality(s, content)} (first evolution: at most Rare)`,
        ...Object.values(c.feats).map((f) => `- ${f.title}: ${f.context} (${f.source})${f.facts.extreme ? ' · exceptional Legendary evidence preserved; prior Rare class required' : ''}`)];
}
