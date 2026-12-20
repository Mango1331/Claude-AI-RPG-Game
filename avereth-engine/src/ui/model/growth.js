// E8 (UI masterplan §6.6, action catalog §3.6 and §3.7): what the Charakter pane offers him, from the projected state:
// the free Stat Points (one #assign, atomic, confirmed), the developments the engine offers (a Passive, a Skill or its
// evolution, the E class choice: accepted or declined for good, confirmed; with full Passive slots the Passive he gives
// up), and what he can learn now: a manual he holds, a Skill he knows, a core stat, a teacher present who committed to
// teach him, each with a duration (a turn with its story). Display data only; every action is checked again on sending.
import { pausePlan } from '../../v4/stays.js';
import { linkBook } from '../../v4/links.js';
import { developmentText, developmentOffers } from '../../v4/skill_growth.js';
import { directions, directionReason, growthEvidence, classOffer, classText, classRenewal } from '../../v4/class_growth.js';
import { passiveSnapshot, skillCostAmount, passiveText, passiveSlots, passivesOf } from '../../passives.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { profileOf } from '../../v4/items.js';
import { affinityFor, promotionPp, practiceProgress, ppAward } from '../../skills.js';
import { dayParts, growthOf, openGoals, teachingCommitment, sourceNow } from '../../v4/growth.js';

/** .282 K10 (E7-06): "Ward (Arcane, Control) · Rank F · Primer of Ward · 15/100 LP" */
export const goalLabel = (g) => {
    const t = g.target || {};
    if (t.passive) return `${t.name || `Passive ${t.stat}`} · ${g.lp ?? 0}/${g.need ?? '?'} LP`;
    const head = t.name || [t.aspects?.length ? t.aspects.join('/') : null, t.fn ? t.fn.charAt(0).toUpperCase() + t.fn.slice(1) : g.id].filter(Boolean).join(' ');
    return `${head}${t.tags?.length ? ` (${t.tags.join(', ')})` : ''} · Rank ${t.rank || 'F'}${g.source?.name ? ` · ${g.source.name}` : ''} · ${g.lp ?? 0}/${g.need ?? '?'} LP`;
};
import { sheetNeed } from '../../derived.js';
import { skillOf } from '../../content.js';
import { knownHandle, visiblePeople } from './visibility.js';
import { statusOf } from '../../knowledge.js';

const STAT_DE = { STR: 'Strength', VIT: 'Endurance', AGI: 'Agility', INT: 'Intelligence', PER: 'Perception', WIL: 'Willpower' };
export const LEARN_DURATIONS = [{ value: '60', label: '1 hour' }, { value: '120', label: '2 hours' }, { value: '240', label: '4 hours' }, { value: 'until:evening', label: 'Until evening' }];
const span = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
/**
 * .276 (review B8): the durations offered now. "Bis zum Abend" only while 18:00 of this day lies ahead, named with its end
 * and its length (from 18:00 on it would run to the next evening: a day in one turn); the fixed ones always.
 */
export function learnDurations(s, content) {
    const fixed = LEARN_DURATIONS.filter((d) => !d.value.startsWith('until:'));
    const evening = content.rules.time.until.evening, now = (s?.clock?.minute ?? 0) % 1440;
    return now < evening ? [...fixed, { value: 'until:evening', label: `Until evening – ${hhmm(evening)}, ${span(evening - now)}` }] : fixed;
}
/** A duration choice of the pane as the fields of a study/train selection ({minutes} or {until}). */
export const durationFields = (v) => (String(v).startsWith('until:') ? { until: String(v).slice(6) } : { minutes: Number(v) });

// Use the very same per-day ledger, including incomplete days at midnight.
export function practiceForecast(s, content, k, minutes) {
    const sh = s.entities.pc.sheet, entry = sh.skills[k.id];
    const r = content.rules.growth.train_pp;
    const g = growthOf(s);
    const marks = new Set((g.marks?.[k.id] || []).map(x => x.fight)).size;
    const need = content.rules.growth.development?.evolution_fights ?? 2;
    const prof = entry.prof || 1;
    const details = [k.attack?.scaling?.filter(a => a.coef > 0).map(a => a.stat).join('/'),
        'Affinity ×' + affinityFor(content,sh.class,k), marks + ' qualifying fights (need ' + need + ' matching)'];
    if (prof >= 5) return ['P5 · mastered', ...details].filter(Boolean).join(' · ');
    const left = (5-prof)*promotionPp(content,k,s)-(entry.pp || 0);
    const parts = dayParts(s.clock.minute,minutes);
    const daily = day => practiceProgress(s,content,k.id,r.pp,'preview','train:'+day+':'+k.id)[0]?.d.gained || 0;
    const remaining = day => Math.max(0,r.min_minutes-(g.training?.[k.id]?.[day] || 0));
    const today = parts[0].day;
    const gain = parts.reduce((sum,p) => sum + (p.minutes >= remaining(p.day) ? daily(p.day) : 0),0);
    const access = pausePlan(s,content,'train',minutes);
    if (!access.ok) return access.label+' · practice unavailable for this duration';
    const blocked = sheetNeed(k,sh,content);
    return [blocked ? 'Needs '+blocked : minutes+' min undisturbed → +'+Math.min(left,gain)+' PP toward P5',
        daily(today) ? remaining(today)+' min needed today' : 'Today’s credit used',
        left+' PP to P5 · '+Math.ceil(left/daily(today+1))+' practice credits or '+ppAward(content,sh,k)+' PP per qualifying fight',
        ...details].filter(Boolean).join(' · ');
}

export function growthModel(s, content) {
    const sh = s.entities.pc.sheet;
    const calm = !s.encounter && !s.pending_combat?.length && s.entities.pc.status !== 'dead';
    const stats = content.rules.stats.map((k) => ({ key: k, label: STAT_DE[k] || k, value: sh.stats?.[k] ?? 0 }));
    const offers = growthOffers(s,content);
    const evidence = growthEvidence(s,content);
    const tendencies = !sh.evolution && !classOffer(s) ? directions(s,content).map(d=>directionReason(d,evidence)) : [];
    const practice = Object.entries(evidence.style).filter(([k])=>/^(weapon|armor)\./.test(k))
        .map(([k,n])=>k.replace('.',' ').replaceAll('_',' ')+' ×'+n);
    // learning: a manual he holds, a Skill he knows, a core stat; a teacher here who committed to teach him
    const manuals = carriedObjects(s, content).filter((o) => heldUnits(s, o.id) && profileOf(content, o)?.kind === 'skill_source' && profileOf(content, o).source === 'manual')
        // GV-10 (.317): what it teaches and, where it cannot now, the engine's reason (no hidden teacher data)
        .map((o) => { const n = sourceNow(s, content, o); return { id: o.id, name: o.name, ...(n?.teaches ? { teaches: n.teaches } : {}), ...(n?.refuse ? { why: n.refuse } : {}) }; });
    const skills = Object.keys(sh.skills || {}).map((id) => {
        const k=skillOf(content,id,s), need=sheetNeed(k,sh,content);
        const forecasts = k && !k.basic ? Object.fromEntries(learnDurations(s,content).map(d => {
            const m = Number(d.value) || content.rules.time.until.evening - s.clock.minute % 1440;
            return [d.value, practiceForecast(s,content,k,m)];
        })) : {};
        return {id,name:k?.name || id,forecasts,...(need?{why:'Needs '+need}:{})};
    }).filter((x) => x.name && !/basic attack/i.test(x.name));
    const teachers = visiblePeople(s).filter((id) => s.entities[id]?.kind === 'npc' && statusOf(s, id) !== 'dead' && teachingCommitment(s, id))
        .map((id) => ({ id, label: knownHandle(s, content, id) }));
    // .282 K10 (GPT-281-E7-06): two goals of one kind are told apart by technique, Rank, discipline, source and progress
    const goals = openGoals(s).map((g) => ({ id: g.id, label: goalLabel(g) }));
    return { calm, links:linkBook(s,content), free: sh.free_points || 0, stats, offers, tendencies, practice, learning: { manuals, skills, stats, teachers, goals }, durations: learnDurations(s, content) };
}

export function growthOffers(s,content) {
    const sh=s.entities.pc.sheet;
    const held = passivesOf(sh);
    const full = held.length >= passiveSlots(content);
    const reason = x => x?.origin?.note?.replace(/ (\(enc\.[a-z0-9._-]+\))$/i,'');
    const offers = developmentOffers(s).map((d) => d.kind === 'skill'
        ? { id: d.id, kind: 'skill', ...(d.alternative ? {options:[d,d.alternative].map(x=>({
            id:x.id,name:x.skill.name,text:developmentText(x.skill)+' · P5 cost now '+skillCostAmount(content,x.skill,5,passiveSnapshot(sh,content)?.cost,true)+' '+x.skill.cost.resource.toUpperCase(),reason:'Replaces '+d.replaces_name+' · P5 kept · 0 PP · choose one'
        }))} : {}), reason:reason(d.skill), name: d.alternative ? 'Evolve '+d.replaces_name : d.skill?.name || d.what, text: d.alternative ? 'Choose one style or decline both.' : (d.skill?.description || '')+(d.styleStop?' · One style available · '+d.styleStop:''), evolution: d.development === 'evolution' }
        : { id: d.id, kind: 'passive', reason:reason(d.passive), name: d.passive?.name || d.what, text: d.passive ? passiveText(d.passive) : '', replace: full && d.passive?.quality !== 'ordinary' ? held.map((p) => ({ id: p.id, name: p.name })) : null, blocked: full && d.passive?.quality === 'ordinary' ? 'Passive slots full. A common passive cannot replace an existing one.' : null });
    const cls = classOffer(s);
    // GV-03 (.317): whether his new evidence allows new options before he chooses (the engine's own rule, with its reason)
    const renewal = cls ? classRenewal(s, content) : null;
    if (cls) offers.push({ id: cls.id, kind: 'class', name: 'Class choice (rank E)', text: 'Declining a class upgrade defers your choice.', renew: renewal.ok ? renewal.fresh : null, renewWhy: renewal.ok ? null : renewal.why, options: (cls.options || []).map((o) => ({ id: o.id, name: o.name, reason:directionReason(o.direction,cls.evidence), text: classText(o) })) });
    return offers;
}
