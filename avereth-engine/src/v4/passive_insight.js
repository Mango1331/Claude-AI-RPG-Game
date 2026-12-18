// Experimental combat evidence. Select one discipline by what was actually used,
// never by the starting class. The normal Forge, limits and decision still apply.
import { skillOf } from '../content.js';
import { defeatXp } from '../progression.js';
import { promotionPp } from '../skills.js';
import { effectSources } from '../passives.js';
import { personalDefeats } from './feats.js';

const bonus = (kind, value) => ({ kind, value });
const power = (stat, value) => ({ kind: 'stat_bonus', stat, value });
const resist = (damage_type, pct) => ({ kind: 'resist', damage_type, pct });
const contact = { kind: 'foe_engaged' };
const wounded = { kind: 'hp_at_most_pct', pct: 50 };
const insight = (base, effects, condition = null) => ({ base, effects, scope: 'combat', condition });

// The practiced attack still qualifies in its own right. Equipment only
// distinguishes applications of that skill, never creates a new achievement.
function discipline(style, stage, equipment, { tricks, defense, taken, area, precision, clean, stat }) {
    if (!style) return null;
    const equipped = kind => style >= 2 && equipment.some(e => e.kind === kind);
    const later = stage === 'cadence';
    if (defense && taken.magical)
        return later ? insight('Quiet Ward', [power('MDEF', 2)]) : insight('Watch the Spark', [resist('magical', 5)]);
    if (defense && taken.physical)
        return later ? insight('Turn the Blow', [power('DEF', 2)]) : insight('Hold Fast', [resist('physical', 5)]);
    if (tricks.has('crowd') && !clean)
        return later ? insight('Break the Ring', [bonus('siphon', 4)], contact)
            : insight('Make Space', [power('DEF', 2)], contact);
    if (equipped('crit_power') && !area)
        return insight('Keen Balance', [bonus('crit_pp', 6)]);
    if (equipped('crit_pp') && precision && !area)
        return insight('Flashing Steel', [bonus('refund', 2)]);
    if (equipped('siphon') && tricks.has('riposte'))
        return insight('Keep Pace', [bonus('refund', 2)]);
    if (equipped('refund') && stat === 'MATK' && !area)
        return insight('Bright Point', [bonus('crit_pp', 6)]);
    if (later && area) return insight('Rising Tide', [bonus('refund', 2)]);
    if (later && tricks.has('closing')) return insight('Drive Home', [bonus('crit_pp', 6)], contact);
    if (later && tricks.has('riposte') && taken.magical)
        return insight('Spell Parry', [power('MDEF', 2)]);
    if (!later && clean && tricks.has('reach') && !area)
        return insight('Clear Sight', [bonus('crit_pp', 6)]);
    if (!later && !clean && tricks.has('riposte') && stat === 'ATK' && !area)
        return insight('Blood Price', [bonus('siphon', 4)]);
    return null;
}

/** A single lifetime offer per kind of achievement. No new roll and no
 * second attempt in the next room after a refusal. Old marks and old fights
 * without real contributions can't award anything retroactively. */
export function combatInsight(state, content, enc, evidence) {
    const rules = content.rules.fe.passives;
    const pc = enc?.combatants?.pc;
    const pp = enc?.pp;
    if (!pc || !pp || enc.negotiatedEnd || pc.current.defeated || pc.current.escaped || pc.current.hp <= 0) return null;
    if (Object.values(evidence).some(e => e.facts?.fight === enc.id && e.kind === 'insight')) return null;
    const slain = personalDefeats(content, enc).map(id => enc.combatants[id]);
    if (!slain.length) return null;
    const skills = Object.keys(pp.used || {}).map(s => skillOf(content, s, state)).filter(s => s && !s.item && !s.weapon_attack);
    const attacks = skills.filter(s => s.attack && pp.offense?.[s.id]);
    if (!attacks.length) return null;
    const gap = Math.max(...slain.map(c => c.fixed.level - pc.fixed.level));
    const peers = slain.filter(c => c.fixed.level >= pc.fixed.level);
    const tricks = new Set(skills.flatMap(s => pp.marks?.[s.id] || []));
    const tier = (s) => pc.fixed.actions?.[s.id]?.prof || 1;
    // R2. Count only PP already earned before this victory. A clean win can
    // demonstrate applied learning before the first formal promotion.
    const clean = (pp.trial?.start ?? 100) - (pp.trial?.low ?? 100) <= 15;
    const early = rules.mastery && clean && attacks.find(s =>
        (state.entities.pc.sheet.skills?.[s.id]?.pp || 0) * 100 >= promotionPp(content, s, state) * (rules.earlyPct ?? 50));
    const practiced = attacks.find(s => tier(s) >= 2) || early;
    const strike = practiced || attacks[0];
    const stat = strike.attack.uses === 'MATK' ? 'MATK' : 'ATK';
    const precision = attacks.some(s => s.tags?.includes('Precision'));
    const defense = skills.some(s => !s.attack && s.tags?.includes('Defense'));
    const area = attacks.some(s => s.range?.area);
    const low = pp.trial?.low ?? 100;
    const taken = pp.trial?.taken || {};
    // +3 alone made even one-shot wolves Rare. Keep a clean offensive route
    // against strong bodies and people, alongside the comeback route.
    const rareGap = rules.rareGap ?? 6;
    const packGap = rareGap >= 8 ? 2 : 1;
    const challenged = peers.some(c => {
        const delta = c.fixed.level - pc.fixed.level;
        const standard = defeatXp(c.fixed.level, c.fixed.type, pc.fixed.rank, content, 1, state);
        const dangerous = c.model === 'character' || c.fixed.defeat_xp > 1.15 * standard;
        if (rules.mastery) return delta >= rareGap || (delta >= rareGap - 2 && dangerous);
        const tested = pp.trial?.foes?.includes(c.id) && pp.trial.start - low >= 25;
        return delta >= (rules.pressure ?? 5) || (delta >= 3 && (dangerous || tested));
    });
    const elite = peers.some(c => c.fixed.type === 'elite' || c.fixed.type === 'boss');
    const boss = peers.some(c => c.fixed.type === 'boss' && c.fixed.level >= pc.fixed.level + 3);
    const held = Object.values(state.entities.pc.sheet.passives || {});
    // Original Frontier stopped at the first qualifying motif even if spent.
    // With priority enabled skip all already recorded keys, including pending
    // and refused offers. The encounter guard above still blocks a second award.
    const available = kind => !rules.priority || !evidence['insight:' + kind];
    const equipment = rules.styles >= 2 ? effectSources({equipment:state.entities.pc.sheet.equipment})
        .filter(p => !p.condition).flatMap(p => p.effects) : [];
    const styleFor = stage => {
        const option = discipline(rules.styles, stage, equipment, {tricks, defense, taken, area, precision, clean, stat});
        // The carried workshop pattern may still be the same in E. Only one
        // insight named for it, even after declining the earlier offer.
        return option && !Object.values(evidence).some(e => e.kind === 'insight' && e.base === option.base) ? option : null;
    };
    const grant = (kind, quality, why, option) => {
        const key = 'insight:' + kind;
        if (evidence[key]) return null;
        return { key, kind: 'insight', quality, sure: true, why: why + ' (' + enc.id + ')',
            facts: { fight: enc.id, level: pc.fixed.level, gap, peers: peers.length, low, skills: skills.map(s => s.id),
                proficiency: tier(strike), ...(rules.styles ? { clean, patterns:[...tricks], worn:equipment.map(e=>e.kind) } : {}) },
            ...option };
    };
    if (!rules.expertOnly) {
        if (available('legend') && boss && pc.fixed.rank === 'E' && held.some(p => p.quality === 'rare')) {
            return grant('legend', 'legendary', 'faced a superior boss with a rare gift of his own',
                insight('Oath of the Undying Sun', [bonus('siphon', 8), bonus('crit_pp', 15), bonus('crit_power', 40)], wounded));
        }
        if (available('elite') && elite) return grant('elite', 'rare', 'personally defeated an elite or boss of at least his level',
            defense ? insight('Mirror Guard', [resist('magical', 10), power('DEF', 4)], contact)
                : insight('Heart of the Hunt', [bonus('siphon', 6), bonus('refund', 3)]));
        if (available('pack') && peers.length >= 3 && (!rules.mastery || gap >= packGap)) return grant('pack', 'rare', 'personally brought down three or more peers in one fight',
            area ? insight('Reaping Tide', [bonus('refund', 4), power(stat, 3)])
                : insight('Thread the Needle', [bonus('crit_pp', 10), bonus('refund', 3)]));
        if (available('giant') && challenged) {
            const keptRange = rules.cadence && attacks.some(s =>
                s.attack.uses === 'MATK' && pp.marks?.[s.id]?.includes('reach'));
            const rally = () => insight('Red Reckoning', [bonus('siphon', 6), power(stat, 4)], wounded);
            let option;
            if (defense && taken.magical) option = insight('Spellcatcher', [resist('magical', 10), power(stat, 3)]);
            else if (defense && tricks.has('layered')) option = insight('Shield Reversal', [resist('physical', 10), power(stat, 4)], contact);
            else if (!rules.mastery && low <= 35 && !keptRange) option = rally();
            else if (area) option = insight('Ashen Harvest', [bonus('refund', 3), power(stat, 3)]);
            else if (precision) option = insight('Cut the Thread', [bonus('crit_pp', 8), bonus('crit_power', 25)]);
            else if (tricks.has('closing')) option = insight('Iron Momentum', [power(stat, 4), bonus('siphon', 5)], contact);
            else if (low <= 35 && !keptRange) option = rally();
            else option = insight('Break the Crown', [bonus('crit_pp', 10), power(stat, 3)]);
            return grant('giant', 'rare', 'personally overcame a foe ' + gap + ' levels above him', option);
        }
        // An E technique paired with another real action under pressure.
        const links = (pp.pairs || []).map(k => k.split('+').map(id => skills.find(s => s.id === id)))
            .filter(([a,b]) => a && b && (a.attack || b.attack));
        const pair = links.find(([a,b]) => a.rank === 'E' || b.rank === 'E');
        if (available('pair') && peers.length >= 2 && pair) return grant('pair', 'rare', 'linked ' + pair.map(s => s.name).join(' and ') + ' against several peers',
            insight('Second Cadence', [bonus('refund', 4), bonus('crit_pp', 8)]));
        // E rewards adapting a learned attack or actually linking two techniques.
        // Teaching, owning or queuing either skill alone cannot trigger the offer.
        if (rules.cadence && pc.fixed.rank === 'E' && pc.fixed.level >= (rules.cadenceLevel ?? 0) && gap >= -2 && !evidence['insight:cadence']) {
            const signature = attacks.find(s => s.rank === 'E' || ['breakthrough','evolution'].includes(s.origin?.kind));
            const link = links.find(pair => pair.some(s => attacks.includes(s)));
            const focus = signature || link?.find(s => attacks.includes(s));
            if (focus) {
                const why = signature ? 'put ' + signature.name + ' to the test at E rank'
                    : 'linked ' + link.map(s => s.name).join(' and ') + ' at E rank';
                const crit = held.some(p => p.effects.some(e => e.kind === 'crit_pp'));
                const option = focus.attack.uses === 'MATK' ? insight('Spellweave', [power('MATK', 2)])
                    : focus.tags?.includes('Precision') ? (crit ? insight('Follow Through', [bonus('crit_power', 20)])
                        : insight('Find the Seam', [bonus('crit_pp', 6)]))
                    : insight('Draw Breath', [bonus('siphon', 4)]);
                return grant('cadence', 'ordinary', why, styleFor('cadence') || option);
            }
        }
    }
    // The strongest personal result must still be close in level.
    if (!practiced || gap < -2) return null;
    let option;
    if (area) option = insight('Gather the Embers', [bonus('refund', 2)]);
    else if (precision) option = insight('Steady Point', [bonus('crit_pp', 6)]);
    else if (tricks.has('closing')) option = insight('Forward Lean', [power(stat, 2)], contact);
    else if (defense) option = insight('Hold the Line', [power('DEF', 2)], contact);
    else if (rules.mastery && stat === 'ATK') option = insight('Tempered Edge', [power(stat, 2)]);
    else option = stat === 'MATK' ? insight('Spell Rhythm', [bonus('refund', 2)]) : insight('Measured Edge', [bonus('crit_pp', 6)]);
    return grant('practice', 'ordinary', 'proved his proficiency with ' + practiced.name, styleFor('practice') || option);
}
