import {fieldProblems} from './v4/battlefield.js';
import { lineBand } from './party_line.js';
import { validEncounterLevels, validPopulationLevels, questStep } from './v4/domain.js';
import { isArea, populationsOf } from './v4/population.js';
import { anchorProblems } from './v4/anchors.js';
import { termsProblems } from './v4/contract_terms.js';
import { classDefErrors } from './v4/class_growth.js';
// Validation layer.
//  * validateState: invariants the engine guarantees after every fold (used by tests, #audit tooling and the ST
//    extension's integrity check). A violation means a bug or a corrupted log — never something the LLM may "fix".
//  * validateSchema: a small JSON-Schema subset validator (type, enum, const, required, properties,
//    additionalProperties, items, minItems, minimum, maximum, minLength, pattern, anyOf, oneOf, $ref to #/$defs)
//    so the content pack, events and reports are checked against schemas/ without any dependency.
import { deriveCharacter } from './derived.js';
import { FUNCTIONAL } from './knowledge.js';
import { skillOf } from './content.js';
import { promotionPp } from './skills.js';
import { passiveSlots } from './passives.js';
import { BANDS, hash32 } from './util.js';
import { placeLabel } from './v4/place_book.js';
import { servedLine } from './v4/trade.js';

const AWARENESS = new Set(['unaware', 'suspicious', 'aware']);
// V3: offered|active|completed|failed; Runtime V4 adds the listing states of a Guild board and giving up
const QUEST_STATUS = new Set(['offered', 'active', 'completed', 'failed', 'listed', 'taken_by_other', 'withdrawn', 'abandoned', 'expired']);
// the statuses of an offer, and (.281 Etappe 5) of each of its settled positions
const OFFER_STATUS = ['open', 'accepted', 'declined', 'expired', 'repriced'];

function isInt(x) {
    return Number.isInteger(x);
}

export function validateState(state, content) {
    const p = [];
    const pc = state.entities.pc;
    if (!state.meta.started) return p;
    if (!pc || !pc.sheet) return ['PC entity or sheet missing'];
    for (const [id, e] of Object.entries(state.entities)) {
        if (e.id !== id) p.push(`entity key ${id} != id ${e.id}`);
        if (!e.sheet) continue;
        const s = e.sheet;
        const where = id === 'pc' ? 'PC' : id;
        if (!isInt(s.level) || s.level < 1) p.push(`${where}: invalid Level ${s.level}`);
        for (const k of content.rules.stats) if (!isInt(s.stats[k]) || s.stats[k] < 1) p.push(`${where}: invalid ${k} ${s.stats[k]}`);
        if (s.evolution) {
            p.push(...classDefErrors(s.evolution, content).map((x) => `${where}: ${x}`));
            if (s.level < content.rules.class_growth.level || !(s.class_history || []).some((h) => h.id === s.evolution.id && h.rank === 'E' && h.quality === s.evolution.quality)) p.push(`${where}: class history/level does not support its active class`);
        }
        if (new Set((s.class_history || []).map((h) => h.rank)).size !== (s.class_history || []).length) p.push(`${where}: duplicate class rank in history`);
        const dv = deriveCharacter(s, content);
        for (const [r, max] of [['hp', dv.maxHp], ['mp', dv.maxMp], ['sta', dv.maxSta]]) {
            if (!isInt(s[r]) || s[r] < 0 || s[r] > max) p.push(`${where}: ${r.toUpperCase()} ${s[r]} outside 0..${max}`);
        }
        if (!isInt(s.xp) || s.xp < 0 || s.xp >= s.level * content.rules.progression.xp_to_next_per_level) p.push(`${where}: XP ${s.xp} invalid for Level ${s.level}`);
        if (!isInt(s.free_points) || s.free_points < 0) p.push(`${where}: free points ${s.free_points}`);
        if (!isInt(s.gold) || s.gold < 0) p.push(`${where}: coin ${s.gold}`);
        for (const [item, q] of Object.entries(s.inventory)) if (!isInt(q) || q <= 0) p.push(`${where}: inventory ${item} ×${q}`);
        for (const [sid, v] of Object.entries(s.skills)) {
            const sk = skillOf(content, sid, state); // Patch 9B-1: the campaign's own Skills too
            if (!sk) p.push(`${where}: unknown skill ${sid}`);
            if (!isInt(v.prof) || v.prof < 1 || v.prof > 5) p.push(`${where}: skill ${sid} proficiency ${v.prof}`);
            // Patch 9B-1: PP below the next promotion, none at P5
            if (sk && v.pp !== undefined && (!isInt(v.pp) || v.pp < 0 || (v.prof >= 5 ? v.pp !== 0 : v.pp >= promotionPp(content, sk, state)))) p.push(`${where}: skill ${sid} PP ${v.pp} at P${v.prof}`);
        }
        // Patch 9B-2: a Passive he has is one of this campaign's, as it was defined
        for (const [pid, had] of Object.entries(s.passives || {})) {
            const def = state.passive_defs?.[pid];
            if (!def) p.push(`${where}: unknown passive ${pid}`);
            else if (JSON.stringify([had.scope, had.condition, had.effects]) !== JSON.stringify([def.scope, def.condition, def.effects])) p.push(`${where}: passive ${pid} differs from its definition`);
            // Patch 9C-2c: one he gave up is not his again
            if ((s.passive_history || []).some((h) => h.id === pid)) p.push(`${where}: passive ${pid} held after it was given up`);
        }
        // Patch 9C-2c: four Passives at most, of every quality together
        if (Object.keys(s.passives || {}).length > passiveSlots(content)) p.push(`${where}: ${Object.keys(s.passives).length} Passives, more than the ${passiveSlots(content)} slots`);
        for (const [slot, ref] of Object.entries(s.equipment)) {
            if (typeof ref === 'string' && !content.items.has(ref)) p.push(`${where}: unknown item ${ref} in ${slot}`);
            if (typeof ref === 'object' && (!ref || !ref.name)) p.push(`${where}: invalid inline item in ${slot}`);
        }
        if (e.status === 'dead' && s.hp !== 0) p.push(`${where}: dead with HP ${s.hp}`);
    }
    // Patch 9C-1: his learning goals (src/v4/growth.js): at most max_active open, Learning Progress whole and up to its
    // need, ready exactly at the need; the Skill of a closed goal is his
    const goals = Object.values(state.growth?.goals || {});
    if (goals.length > (content.rules.growth?.max_active ?? 3)) p.push(`${goals.length} learning goals open`);
    for (const g of goals) {
        if (!isInt(g.lp) || g.lp < 0 || g.lp > g.need) p.push(`learning goal ${g.id}: LP ${g.lp}/${g.need}`);
        if ((g.status === 'ready') !== (g.lp >= g.need)) p.push(`learning goal ${g.id}: ${g.status} at ${g.lp}/${g.need}`);
    }
    // 9C completion: or it evolved into another of his
    // .281 Etappe 7 (ENT-356): a goal he gave up has no Skill and no evidence, and kept the progress it had
    for (const d of state.growth?.done || []) {
        if (d.abandoned) {
            if (d.skill || d.evidence || !isInt(d.lp) || d.lp < 0 || d.lp > d.need) p.push(`learning goal ${d.id} given up with ${d.skill || d.evidence || `LP ${d.lp}/${d.need}`}`);
        } else if (!d.evidence && !pc.sheet.skills[d.skill] && !(pc.sheet.skill_history || []).some((h) => h.id === d.skill)) p.push(`the Skill ${d.skill} of learning goal ${d.id} is not his`);
    }
    // Patch 9C-2c: every open Passive offer rests on its evidence, offered; an accepted evidence's Passive was his
    // 9C completion: and every open Skill offer, the same way; an accepted Skill evidence's Skill is defined
    for (const d of (state.decisions || []).filter((x) => x.kind === 'passive' || x.kind === 'skill')) {
        const ev = state.growth?.evidence?.[d.evidence];
        if (!ev || ev.status !== 'offered' || ev.decision !== d.id) p.push(`${d.kind} offer ${d.id}: its evidence ${d.evidence} is not offered`);
    }
    const SKILL_KINDS = new Set(['evolution', 'breakthrough', 'combination']);
    for (const ev of Object.values(state.growth?.evidence || {}).filter((x) => x.status === 'accepted')) {
        if (SKILL_KINDS.has(ev.kind) ? !state.skill_defs?.[ev.skill_booked] : !state.passive_defs?.[ev.passive]) p.push(`evidence ${ev.key}: its ${SKILL_KINDS.has(ev.kind) ? `Skill ${ev.skill_booked}` : `Passive ${ev.passive}`} is not defined`);
    }
    // 9C completion: a Skill he evolved from is his no longer, and what it became is a defined Skill
    for (const h of pc?.sheet?.skill_history || []) {
        if (pc.sheet.skills[h.id]) p.push(`skill ${h.id} held after it evolved`);
        if (!state.skill_defs?.[h.evolved_to]) p.push(`skill ${h.id} evolved into an undefined ${h.evolved_to}`);
    }
    const classes = (state.decisions || []).filter((d) => d.kind === 'class');
    if (classes.length > 1 || (classes.length && pc.sheet.evolution)) p.push('invalid open class choice');
    for (const d of classes) {
        if (pc.sheet.level < content.rules.class_growth.level || d.rank !== 'E' || !Array.isArray(d.options) || !d.options.length) p.push('class choice without a supported rank claim');
        const opts = d.options || [];
        if (new Set(opts.map((o) => o.name.toLowerCase())).size !== opts.length) p.push('class choice has repeated names');
        if (new Set(opts.map((o) => o.id)).size !== opts.length) p.push('class choice has repeated option ids');
        for (const o of opts) p.push(...classDefErrors(o, content));
    }
    for (const [k, n] of Object.entries(state.career?.stats || {})) if (!Number.isInteger(n) || n < 0) p.push(`career ${k}: invalid count`);
    const sc = state.scene;
    // Runtime V4 keeps its place nodes in state.places; wilderness outside a settlement lies in its realm (live 30.09.2026)
    if (sc.location && !state.entities[sc.location] && !content.locations.has(sc.location) && !state.places?.[sc.location]) p.push(`unknown scene location ${sc.location}`);
    if (!sc.present.includes('pc')) p.push('PC not present in own scene');
    for (const id of sc.present) if (!state.entities[id]) p.push(`present entity ${id} does not exist`);
    for (const id of Object.keys(sc.positions)) if (!sc.present.includes(id)) p.push(`position for absent ${id}`);
    for (const [id, a] of Object.entries(sc.awareness)) if (!AWARENESS.has(a)) p.push(`awareness ${id}=${a}`);
    for (const id of sc.concealed) if (!state.entities[id]) p.push(`concealed entity ${id} does not exist`);
    // phase marker: exactly one semantic phase (Core #23)
    if ((state.mode === 'combat') !== !!state.encounter) p.push(`mode ${state.mode} inconsistent with encounter ${state.encounter ? 'present' : 'absent'}`);
    const enc = state.encounter;
    if (enc) {
        let pending = 0;
        // I3: onDefeat records a helper-only kill among the defeated, but
        // the PC earned none of its XP. Verify the attribution before exclusion.
        const helperOnly = new Set();
        for (const id of enc.helperOnly || []) {
            const c = enc.combatants[id];
            if (!enc.defeated.includes(id) || c?.side !== 'hostile' || !c.current.defeated ||
                !enc.helpers?.[c.current.resolution?.actor] || c.current.partyHelped ||
                enc.career?.personal?.[id] > 0 || helperOnly.has(id)) p.push(`invalid helper-only defeat ${id}`);
            else helperOnly.add(id);
        }
        for (const [id, c] of Object.entries(enc.combatants)) {
            if (!state.entities[id]) p.push(`combatant ${id} has no entity`);
            if (c.current.hp < 0 || c.current.hp > c.fixed.max_hp) p.push(`combatant ${id} HP ${c.current.hp}/${c.fixed.max_hp}`);
            if (c.side === 'hostile' && typeof c.fixed.defeat_xp !== 'number') p.push(`hostile ${id} without locked DefeatXP`);
            // a surrender gives no XP; one killed after it gives its XP once (src/combat.js onDefeat)
            if (enc.defeated.includes(id) && !helperOnly.has(id) && c.side === 'hostile' && (!c.current.surrendered || c.current.xp_counted)) pending += c.fixed.defeat_xp;
        }
        if (pending !== enc.pending_xp) p.push(`Pending XP ${enc.pending_xp} != sum of defeated DefeatXP ${pending}`);
        for (const id of enc.order) if (!enc.combatants[id]) p.push(`turn order contains unknown ${id}`);
        if (enc.current && !enc.order.includes(enc.current)) p.push(`current actor ${enc.current} not in turn order`);
        const pcC = enc.combatants.pc;
        if (pcC && (pcC.current.hp !== pc.sheet.hp || pcC.current.sta !== pc.sheet.sta || pcC.current.mp !== pc.sheet.mp)) p.push('PC sheet resources differ from encounter snapshot');
    }
    // world truth: one current value per functional predicate; a fact about an entity is about one that exists (live run
    // 27.09. 02:30: a fact about mon.cellar_gnawer_pups, a creature the report could not create); a place of the world
    // (state.places, as for the scene above) is one too (4.3.0-c.6.6.53, live 23.10.2026: facts about the entrance of
    // the Mossback Warrens were read as two integrity problems)
    const seen = new Map();
    for (const f of Object.values(state.facts)) {
        if (f.until && f.since && f.until.minute < f.since.minute) p.push(`fact ${f.id} ends before it starts`);
        if (/^(?:npc|mon|loc)\.\w+$/.test(f.s) && !state.entities[f.s] && !content.locations.has(f.s) && !state.places?.[f.s]) p.push(`fact ${f.id} about missing entity ${f.s}`);
        if (f.until || !FUNCTIONAL.has(f.p)) continue;
        const k = `${f.s}|${f.p}`;
        if (seen.has(k)) p.push(`two current values for ${k}: ${seen.get(k)} / ${f.id}`);
        seen.set(k, f.id);
    }
    for (const [who, rows] of Object.entries(state.knowledge)) {
        for (const about of Object.keys(rows)) if (!state.facts[about] && !state.claims[about]) p.push(`${who} knows missing proposition ${about}`);
    }
    for (const r of Object.values(state.relations)) if (r.value < -100 || r.value > 100) p.push(`relation ${r.id} value ${r.value}`);
    for (const q of Object.values(state.quests)) if (!QUEST_STATUS.has(q.status)) p.push(`quest ${q.id} status ${q.status}`);
    // The campaign's domains (once started; .305: every campaign is runtime v4): the scene is a place node; every object
    // has a holder that exists; what Alaric holds is exactly what his sheet's inventory mirrors; a listed contract is on a board
    if (state.meta?.started) {
        if (!state.places?.[state.scene.at]) p.push(`scene at unknown place ${state.scene.at}`);
        for (const o of Object.values(state.objects || {})) {
            if (o.holder?.entity && !state.entities[o.holder.entity]) p.push(`object ${o.id} held by missing ${o.holder.entity}`);
            if (o.holder?.loc && !state.places[o.holder.loc]) p.push(`object ${o.id} at missing place ${o.holder.loc}`);
            const inv = pc?.sheet?.inventory?.[o.id];
            if (o.holder?.entity === 'pc' && inv !== (o.qty ?? 1)) p.push(`object ${o.id} held by Alaric but inventory shows ${inv}`);
            if (o.holder?.entity !== 'pc' && inv !== undefined) p.push(`object ${o.id} in Alaric's inventory but not held by him`);
        }
        const onBoard = new Set(Object.values(state.guild?.boards || {}).flatMap((b) => b.listings || []));
        for (const q of Object.values(state.quests)) if (q.status === 'listed' && !onBoard.has(q.id)) p.push(`listed ${q.id} is on no board`);
        for (const o of Object.values(state.offers || {})) if (!OFFER_STATUS.includes(o.status)) p.push(`offer ${o.id} status ${o.status}`);
        // Build .142: the binding terms of a bid, or of each offer line, are one of the known values when present
        const TERMS = ['firm', 'conditional', 'unverified'];
        for (const o of Object.values(state.offers || {})) {
            if (o.terms !== undefined && !TERMS.includes(o.terms)) p.push(`offer ${o.id} terms ${o.terms}`);
            for (const l of o.lines || []) if (l.terms !== undefined && !TERMS.includes(l.terms)) p.push(`offer ${o.id} line ${l.id} terms ${l.terms}`);
            if (o.bid && (o.terms ?? 'firm') === 'firm' && !Number.isInteger(o.price_gold)) p.push(`binding bid ${o.id} without a price`);
        }
        for (const d of state.decisions || []) if (d.kind === 'payment' && d.state === 'needs_confirmation' && !(Number.isInteger(d.amount_gold) && d.amount_gold > 0 && d.seller)) p.push(`payment proposal ${d.id} without payee or amount`);
        for (const place of Object.values(state.places)) if (place.encounter_levels && !validEncounterLevels(content, place.encounter_levels)) p.push(`invalid ${content.outdoorRanks} area levels at ${place.id}`);
        // Arch-Paket 3 (§13.4.5): populations hang on areas only, and a hunt names one of its area
        for (const place of Object.values(state.places)) for (const pop of place.populations || []) {
            if (!isArea(state, place.id) || !content.anchors.has(pop.anchor) || typeof pop.species !== 'string' || !pop.species.trim()
                || !validPopulationLevels(content, pop.levels)) p.push(`invalid ${content.outdoorRanks} population at ${place.id}`);
        }
        for (const q of Object.values(state.quests)) if (q.hunt && !populationsOf(state, q.hunt.area).some((x) => x.species === q.hunt.species)) p.push(`quest ${q.id} has no hunting population`);
        for (const q of Object.values(state.quests)) if (q.count_rule != null && (q.kind !== 'guild_contract'
            || !['killed', 'killed_or_fled'].includes(q.count_rule) || q.objectives?.length !== 1
            || q.objectives[0].verb !== 'DEFEAT' || !isInt(q.objectives[0].qty) || q.objectives[0].qty < 1)) p.push(`quest ${q.id} has invalid fixed count rule`);
    }
    for (const check of Object.values(STATE_REGIONS)) check(state, content, p);
    if (!isInt(state.rng.n) || state.rng.n < 0) p.push(`rng counter ${state.rng.n}`);
    return p;
}

/**
 * .281 F4a (Fachplan F §7.1 I8, §7.2 Stufe 1; Beleg 07 §3): the state checks the research prototype found missing, one
 * entry per region of the state. Each reads only and reports what a whole fold must never hold. A later stage adds the
 * checks of its own region here (dungeon roster and floor instance, expiry, credit, world anchors), so validateState
 * stays the one list of what the engine guarantees after every fold.
 */
export const STATE_REGIONS = {
    // S1: one place of a name in one parent: a place named again is that place, never a second one (.277 E1-B,
    // src/v4/place_book.js resolvePlaceRef; the same comparison form of the name)
    places(state, content, p) {
        const seen = new Map();
        for (const place of Object.values(state.places || {})) {
            const name = placeLabel(place.name);
            if (!name) continue;
            const key = `${place.parent ?? ''}|${name}`;
            if (seen.has(key)) p.push(`places ${seen.get(key)} and ${place.id} are both "${place.name}" in ${place.parent ?? 'no parent'}`);
            else seen.set(key, place.id);
        }
    },
    // S2 and the other side of the inventory mirror (Fachplan F supplement "F0/F4a – gezielter Integritätsschutz"; the
    // object side is checked above): a thing that is still there is there at least once, whole, and has one holder; an
    // object Alaric's sheet lists (objects are "obj.…", never a template id: src/v4/domain.js mirror) exists
    objects(state, content, p) {
        for (const o of Object.values(state.objects || {})) {
            if (o.holder?.consumed) continue;
            if (o.qty !== undefined && !(isInt(o.qty) && o.qty >= 1)) p.push(`object ${o.id} quantity ${o.qty}`);
            if (o.holder?.entity && o.holder?.loc) p.push(`object ${o.id} has two holders`);
        }
        for (const id of Object.keys(state.entities.pc?.sheet?.inventory || {}))
            if (id.startsWith('obj.') && !state.objects?.[id]) p.push(`inventory ${id} names no object`);
        // .281 Etappe 5 (Wirtschaftsreview B6, B13; ENT-358, ENT-362): what a sheet carries it carries in whole units,
        // at least one (a template's arrows as well as the mirror of an object): nothing used up twice, nothing at 0
        for (const e of Object.values(state.entities || {}))
            for (const [item, q] of Object.entries(e?.sheet?.inventory || {}))
                if (!(isInt(q) && q >= 1)) p.push(`${e.id} carries ${item} ×${q}`);
    },
    // .281 Etappe 6 (Wirtschaftsreview S3, B7; ENT-364; the inventory mirror of what is worn): a piece worn that names an
    // object names one that is there, held by the one who wears it (Alaric's as consumed 'equipped'), worn once; a piece
    // that carries its profile shows that profile's Rank, slot and values (the one profile path, src/v4/items.js)
    equipment(state, content, p) {
        const worn = new Map();
        for (const e of Object.values(state.entities || {})) for (const [slot, piece] of Object.entries(e?.sheet?.equipment || {})) {
            if (!piece || typeof piece !== 'object') continue;
            const where = `${e.id} ${slot}`;
            if (piece.object) {
                const o = state.objects?.[piece.object];
                if (!o) p.push(`${where} wears ${piece.object}, which is no object`);
                else if (!(o.holder?.entity === e.id || (e.id === 'pc' && o.holder?.consumed === 'equipped'))) p.push(`${where} wears ${piece.object}, held ${JSON.stringify(o.holder)}`);
                if (worn.has(piece.object)) p.push(`${piece.object} is worn twice: ${worn.get(piece.object)} and ${where}`);
                worn.set(piece.object, where);
            }
            const q = piece.profile;
            if (q?.kind === 'gear' && ['rank', 'slot', 'atk', 'matk', 'def', 'mdef'].some((k) => (piece[k] ?? 0) !== (q[k] ?? 0))) p.push(`${where}: its values are not its profile's`);
        }
    },
    // S3 (identity; the separation itself is a hint, stateHints) and S4: a member of his party is a person of the world,
    // never at two places at once (waiting elsewhere and present here); a party claim is paid at most what it is owed
    party(state, content, p) {
        for (const [who, m] of Object.entries(state.party?.members || {})) {
            if (state.entities[who]?.kind !== 'npc') p.push(`party member ${who} is no person of the world`);
            if (m.mode === 'wait' && m.at && m.at !== state.scene.at && state.scene.present.includes(who)) p.push(`party member ${who} waits at ${m.at} and is present at ${state.scene.at}`);
        }
        for (const [id, r] of Object.entries(state.party?.claims || {}))
            if (!isInt(r.amount) || !isInt(r.paid) || r.paid < 0 || r.paid > r.amount) p.push(`party claim ${id}: paid ${r.paid} of ${r.amount} gold`);
            // User29 P12: what the Guild holds for them is part of the claim, never more than its unpaid rest
            else if (r.custody && (!isInt(r.custody.amount) || r.custody.amount <= 0 || r.paid + r.custody.amount > r.amount)) p.push(`party claim ${id}: ${r.custody.amount} gold held beside ${r.paid} paid of ${r.amount}`);
    },
    // P03: finite steps and consistent projections. Archived combats can still carry their old display bounds.
    combat(state, content, p) {
        const enc = state.encounter;
        if (!enc) return;
        for (const [id, c] of Object.entries(enc.combatants || {})) if (c.current?.band != null && !BANDS.includes(c.current.band)) p.push(`combatant ${id} band ${c.current.band}`);
        const line = enc.line;
        if (!line?.x) return;
        for (const [id, x] of Object.entries(line.x)) {
            if (!state.entities[id]) p.push(`combat line position of missing ${id}`);
            if (!Number.isSafeInteger(x)) p.push('invalid combat line position '+id+' '+x);
            else if (line.lo == null && enc.combatants[id] && Number.isSafeInteger(line.x.pc) &&
                enc.combatants[id].current.band !== lineBand(line,'pc',id)) p.push('inconsistent combat band '+id);
        }
        for (const id of Object.keys(enc.combatants || {})) if (!Object.hasOwn(line.x, id)) p.push(`combatant ${id} has no place on the combat line`);
    },
    // .281 Etappe 3 (ENT-346–348; Fachplan F §7.3/§7.4): the roster belongs to the floor instance, and an expiry is no
    // death, flight, surrender or loot. Every standing instance of a level has the id of its own draw ("l<n>c<cycle>",
    // src/v4/living.js instanceId); every individual on its roster exists, is of that Dungeon, level and slot (and, stamped
    // since .281, of that instance), stands on one roster only and is not expired. An expired individual belongs to an
    // encounter whose instance no longer stands, and was up when it expired: never dead, fled, surrendered or looted.
    dungeons(state, content, p) {
        const on = new Map();
        for (const [root, x] of Object.entries(state.dungeons || {})) {
            for (const [n, run] of Object.entries(x.run?.floors || {})) {
                // (a state stored before .281 and not folded since has no instance on its runs: read as src/v4/living.js
                // instanceOf does, from the calendar cycle)
                if (run.instance != null && run.instance !== `l${Number(n)}c${run.cycle}`) p.push(`dungeon ${root} level ${n}: instance ${run.instance} is not its own draw (cycle ${run.cycle})`);
                const instance = run.instance ?? `l${Number(n)}c${run.cycle ?? x.cycle ?? 1}`;
                for (const sl of run.slots || []) for (const id of sl.entities || []) {
                    const where = `${root}/${instance}/${sl.id}`;
                    if (on.has(id)) p.push(`${id} stands on two rosters: ${on.get(id)} and ${where}`);
                    on.set(id, where);
                    const e = state.entities[id];
                    if (!e) { p.push(`roster ${where} names missing ${id}`); continue; }
                    if (e.slot && (e.slot.dungeon !== root || Number(e.slot.floor) !== Number(n) || e.slot.id !== sl.id || (e.slot.instance != null && e.slot.instance !== instance)))
                        p.push(`${id} on the roster of ${where} belongs to ${[e.slot.dungeon, e.slot.instance ?? `cycle ${e.slot.cycle}`, e.slot.id].join('/')}`);
                    if (e.expired) p.push(`${id} on the standing roster ${where} is expired`);
                }
            }
        }
        for (const e of Object.values(state.entities)) {
            if (!e.expired) continue;
            if (!e.slot) { p.push(`${e.id} is expired but belongs to no encounter`); continue; }
            if (state.dungeons?.[e.slot.dungeon]?.run?.floors?.[e.slot.floor]?.instance === e.expired.instance) p.push(`${e.id} expired while its instance ${e.expired.instance} stands`);
            if (e.status === 'dead' || e.fled || e.surrendered_to || e.looted) p.push(`${e.id} is expired and also ${e.status === 'dead' ? 'dead' : e.fled ? 'fled' : e.surrendered_to ? 'surrendered' : 'looted'}: an expiry is no end of a fight`);
        }
    },
    // .281 Etappe 3 (ENT-350; Fachplan F §7.3): the credit a clear earned survives a shortened history. It is folded on
    // the contract (src/v4/living.js creditContracts), never read from the record of clears (the last 24): a credit names
    // its contract's own level and the instance that earned it and was earned while the contract was his (it is never on
    // an offer); an active contract to clear a level whose slip shows READY holds its credit (seal and turn-in agree).
    // Turned in once: its payout and its completion are keys of the log scan, and the Prüfer accepts a turn-in by the
    // clear only with the credit on the contract (tools/replay/mechanical_invariants.mjs). (A completed contract is not
    // checked here: a state stored by an older build and never folded again holds no credit, the fold of its log does.)
    credits(state, content, p) {
        // .281 Etappe 5 (ENT-365): a handover the story tells is credited once (world.js giftFree)
        const handovers = (state.credits || []).filter((c) => c.gift?.id).map((c) => c.gift.id);
        for (const g of new Set(handovers.filter((x, i) => handovers.indexOf(x) !== i))) p.push(`handover ${g} credited twice`);
        for (const q of Object.values(state.quests || {})) {
            const c = q.clear_credit;
            if (c) {
                if (q.clear && (c.dungeon !== q.clear.dungeon || Number(c.floor) !== Number(q.clear.floor))) p.push(`quest ${q.id} holds the credit of ${c.dungeon} level ${c.floor}, not of its own level`);
                if (c.instance !== `l${Number(c.floor)}c${c.cycle}`) p.push(`quest ${q.id} credit instance ${c.instance} is no instance of level ${c.floor} (cycle ${c.cycle})`);
                // (earned while it was his: it can only be active or have ended since, never an offer)
                if (!['active', 'completed', 'abandoned', 'failed'].includes(q.status)) p.push(`quest ${q.id} is ${q.status} and holds a clear credit`);
            }
            if (!q.clear || q.kind !== 'guild_contract' || c) continue;
            const slip = state.objects?.[`obj.slip.${q.id.replace(/^quest\./, '')}`];
            if (q.status === 'active' && (slip?.marks || []).some((m) => m.by === 'guild' && /^READY\b/.test(m.text))) p.push(`quest ${q.id} shows READY without the credit of its clear`);
        }
    },
    // .281 Etappe 12 (G-M0; Fachplan G §2.5 validation, D §3.6; ENT-174): the one anchor stock (src/v4/anchors.js
    // anchorProblems): each record valid for its owner and kind (sites and things in this build), a contract's anchor of a
    // contract there is; a real thing bound to one anchor only and existing; a reserved identity a thing of the world only
    // by its binding; finds of the known stages, never by a report. (A contract's status steps are no state to check
    // here: the reducer takes only those of QUEST_STEPS, src/v4/domain.js questStep, and the Prüfer refuses the others)
    anchors(state, content, p) {
        p.push(...anchorProblems(state),...fieldProblems(state));
    },
    // .281 Etappe 12 Teil B (D1a; Fachplan D §3.6): a contract v2's terms (src/v4/contract_terms.js termsProblems): its
    // objectives of the closed list on anchors of the stock of the right kind, its tiers of its own objectives, its amounts
    // by the formula (T1 floor, fixed at publication), an objective latched only once he had taken it, a partial result
    // only with a partial tier
    contracts(state, content, p) {
        p.push(...termsProblems(state));
    },
    // S7: an offer's lines and a bid are whole, positive quantities at prices of zero or more (or no price yet).
    // .281 Etappe 5 (Wirtschaftsreview B5, B16, S4; ENT-354, ENT-360): each position is open (lines) or settled with a
    // status of its own, never both and never named twice; an open offer has an open position; what was bought of an
    // open position is a whole number of units short of its lot (a lot bought up is settled; the Guild's manuals are no lot)
    offers(state, content, p) {
        for (const o of Object.values(state.offers || {})) {
            if (o.price_gold != null && !(isInt(o.price_gold) && o.price_gold >= 0)) p.push(`offer ${o.id} price ${o.price_gold}`);
            for (const l of o.lines || []) {
                if (l.qty != null && !(isInt(l.qty) && l.qty >= 1)) p.push(`offer ${o.id} line ${l.id} quantity ${l.qty}`);
                if (l.price_gold != null && !(isInt(l.price_gold) && l.price_gold >= 0)) p.push(`offer ${o.id} line ${l.id} price ${l.price_gold}`);
            }
            const ids = [...(o.lines || []), ...(o.settled || [])].map((l) => l.id);
            if (new Set(ids).size !== ids.length) p.push(`offer ${o.id} names a position twice`);
            for (const l of o.settled || []) if (!OFFER_STATUS.includes(l.status)) p.push(`offer ${o.id} line ${l.id} settled as ${l.status}`);
            if (o.status !== 'open') continue;
            if (!(o.lines || []).length) p.push(`open offer ${o.id} has no open position`);
            if (o.bid || o.stock === 'manuals') continue;
            // Naturtest KR2-01: a served meal is no lot (src/v4/trade.js servedLine); its count of servings is whole and open
            for (const l of o.lines || []) if (l.sold != null && !(isInt(l.sold) && l.sold >= 0 && (servedLine(l) || l.sold < (l.qty ?? 1))))
                p.push(`offer ${o.id} line ${l.id}: ${l.sold} of a lot of ${l.qty ?? 1} bought and still open`);
        }
    },
};

/**
 * .281 F4a: what a person should look at, but a legitimate history can hold (never an integrity problem, never counted
 * on the status line): S3 a following member who is not with Alaric outside a fight (a real separation, .279 K5.3);
 * a source of his career recorded again (src/v4/feats.js: counted once, the repetition noted).
 */
export function stateHints(state) {
    const h = [];
    if (!state.meta?.started) return h;
    for (const [who, m] of Object.entries(state.party?.members || {}))
        if (m.mode === 'follow' && state.entities[who] && state.entities[who].status !== 'dead' && !state.scene.present.includes(who) && !state.encounter)
            h.push(`party member ${who} follows but is not with Alaric at ${state.scene.at}`);
    for (const r of state.career?.repeated || []) h.push(`career source ${r.source} recorded again at turn ${r.turn} (counted once)`);
    return h;
}

/**
 * .281 F4a (Fachplan F §7.2 Stufe 1, §7.3; Beleg 07 §4–5): the linear scan of a campaign's log. The caller hands it the
 * events of each active message (host.js messageEvents: the active message and its active swipe only; an identical
 * record in another swipe's swipe_info is an alternative and never read). What is booked once is booked once in the
 * whole log: the same key in two active messages is a second booking (and within one record too). Keys: a contract's
 * creation, Guild payout and quest XP per person; an encounter's end; the loot of a body; a gift; an identity (person,
 * object, place); a career source (src/v4/feats.js). Player turns count upwards and time never runs backwards (L1).
 * Records without dice (gift, party) have only these keys; double dice are the RNG check of the replay Prüfer.
 * A later stage adds its keys to LOG_KEYS (world anchors, deeds). Reads only; nothing here blocks a game.
 * .281 Etappe 2 (GPT-280-01, ENT-311): one window, one leg per message: at most one PULSE outcome, never a halt and the
 * point of a passing event at once, and at most one point on the way the engine booked for the leg (world.js
 * bookLegPoint, its "On the way to" move).
 * .281 Etappe 3 (ENT-346–348): an individual expires once, and its expiry note books nothing else (no death, flight,
 * surrender, loot or party work; in its message no clear of the instance it belonged to); a level's instance is drawn
 * once (dungeon.established, dungeon.reset: "l<n>c<cycle>") and cleared once; a contract is completed once (ENT-350).
 * .281 Etappe 5 (trade): behind a real halt of a walk no purchase, sale or payment is agreed in advance either.
 * .281 Etappe 10 (Fachplan B §2.4, §10; ENT-142, ENT-324): at most one PULSE window per message; the hint slot's hint
 * never with a halt, a world (B) hint only with an open window, and an occasion never offered again unchanged (the same
 * key as the last one offered for its identity, however many other hints came between); at most two optional occasion
 * lines in a turn.
 */
export const LOG_KEYS = {
    'quest.created': (d) => d.quest?.id && [`quest:${d.quest.id}`, `contract ${d.quest.id} created twice`],
    'transaction.completed': (d) => (d.from === 'guild' && d.quest ? [`payout:${d.quest}`, `Guild payout for ${d.quest} twice`]
        : d.gift?.id ? [`gift:${d.gift.id}`, `gift ${d.gift.id} booked twice`] : null),
    'xp.changed': (d) => d.quest && [`questxp:${d.quest}/${d.id}`, `quest XP for ${d.quest} to ${d.id} twice`],
    'encounter.ended': (d) => d.id && [`ended:${d.id}`, `encounter ${d.id} ended twice`],
    'entity.updated': (d) => (d.set?.looted ? [`looted:${d.id}`, `${d.id} looted twice`]
        : d.set?.expired ? [`expired:${d.id}`, `${d.id} expired twice`] : null),
    'entity.created': (d) => d.entity?.id && [`entity:${d.entity.id}`, `person ${d.entity.id} created twice`],
    'object.created': (d) => d.object?.id && [`object:${d.object.id}`, `object ${d.object.id} created twice`],
    'place.created': (d) => d.place?.id && [`place:${d.place.id}`, `place ${d.place.id} created twice`],
    'career.recorded': (d) => d.source && [`career:${d.source}`, `career source ${d.source} recorded twice`],
    // .281 Etappe 3 (ENT-348/350): a level instance is cleared once (an event of an older save names no instance), and a
    // contract is turned in once (with its payout above)
    'dungeon.cleared': (d) => d.instance != null && [`cleared:${d.id}/${d.instance}`, `level instance ${d.instance} of ${d.id} cleared twice`],
    'quest.status': (d) => d.to === 'completed' && d.id && [`completed:${d.id}`, `contract ${d.id} completed twice`],
    // .281 Etappe 12 (G-M0; Fachplan G §2.5, D §9.4): an anchor is established once, bound once per key and found once
    // per stage (the fold reads a repetition as nothing; in two active messages it is a second booking)
    'anchor.established': (d) => d.anchor?.id && [`anchor:${d.anchor.id}`, `anchor ${d.anchor.id} established twice`],
    'anchor.bound': (d) => d.id && [`bound:${d.id}/${d.key || 'self'}`, `anchor ${d.id} bound twice`],
    'anchor.found': (d) => d.id && d.stage && [`found:${d.id}/${d.stage}${d.key ? `:${d.key}` : ''}`, `anchor ${d.id} found ${d.stage} twice`],
    // .281 Etappe 12 Teil B (D1a; Fachplan D §9.4): an objective of a contract latches once
    'quest.objective': (d) => d.id && d.objective && [`latched:${d.id}/${d.objective}`, `objective ${d.objective} of ${d.id} latched twice`],
    // Teil C (§9.4): an objective of a contract is found impossible once
    'quest.impossible': (d) => d.id && d.objective && [`impossible:${d.id}/${d.objective}`, `objective ${d.objective} of ${d.id} found impossible twice`],
};

/** .281 Etappe 12 (R2): may a quest of this state take this status step? (src/v4/domain.js QUEST_STEPS; the Prüfer's check) */
export const questStepAllowed = (q, to) => questStep(q, to) === 'ok';

export function createLogScan() {
    const first = new Map();
    const problems = [];
    const offered = new Map(); // .281 Etappe 10: per occasion identity the key last offered, and where
    let turn = null;
    return {
        problems,
        /** The events of one active message, as the fold reads them. */
        events(events, where) {
            let outcomes = 0, points = 0, windows = 0;
            const once = (key) => {
                if (first.has(key[0])) problems.push(`${where}: ${key[1]} (first at ${first.get(key[0])})`);
                else first.set(key[0], where);
            };
            const expired = new Set(), cleared = new Set();
            const halts = [], trades = [];
            for (const e of events || []) {
                const d = e?.d || {};
                const key = LOG_KEYS[e?.t]?.(d);
                if (key) once(key);
                // .281 Etappe 3: each level instance is drawn once; an expiry is a note and nothing else
                if (e?.t === 'dungeon.established') for (const n of Object.keys(d.dungeon?.run?.floors || {})) once([`instance:${d.dungeon.id}:l${Number(n)}c${d.dungeon.cycle ?? 1}`, `level instance l${Number(n)}c${d.dungeon.cycle ?? 1} of ${d.dungeon.id} drawn twice`]);
                if (e?.t === 'dungeon.reset') for (const n of Object.keys(d.floors || {})) once([`instance:${d.id}:l${Number(n)}c${d.cycle}`, `level instance l${Number(n)}c${d.cycle} of ${d.id} drawn twice`]);
                if (e?.t === 'entity.updated' && d.set?.expired) {
                    const more = Object.keys(d.set).filter((k) => k !== 'expired');
                    if (more.length) problems.push(`${where}: the expiry of ${d.id} also sets ${more.join(', ')}`);
                    expired.add(`${d.set.expired.dungeon}/${d.set.expired.instance}`);
                }
                if (e?.t === 'dungeon.cleared' && d.instance != null) cleared.add(`${d.id}/${d.instance}`);
                if (e?.t === 'turn.begun') {
                    if (turn !== null && !(d.turn > turn)) problems.push(`${where}: turn ${d.turn} after turn ${turn}`);
                    turn = d.turn;
                }
                if (e?.t === 'time.advanced' && !(d.minutes >= 0)) problems.push(`${where}: time runs backwards (${d.minutes} minutes)`);
                if (e?.t === 'party.claim' && !(isInt(d.paid) && isInt(d.amount) && d.paid >= 0 && d.paid <= d.amount)) problems.push(`${where}: party claim ${d.id} paid ${d.paid} of ${d.amount} gold`);
                if (e?.t === 'pulse.rolled') windows++;
                if (e?.t === 'pulse.outcome') {
                    outcomes++;
                    if (d.stop != null && d.passing_point != null) problems.push(`${where}: the window was a halt at ${d.stop} and a passing event at ${d.passing_point}`);
                }
                if (e?.t === 'scene.moved' && d.at === undefined && typeof d.place === 'string' && d.place.startsWith('On the way to ')) points++;
                // .281 Etappe 3 (ENT-349, Kanon D9/GPR2): nothing is booked behind a real halt of a walk (go.stop: a trap that
                // caught him, a Dungeon section that holds an encounter): no trap behind it rolled, no later step done
                if (e?.t === 'outcome.recorded') {
                    const o = d.outcome || {};
                    // Fachplan Reise/Ort/Szene §4.8 (E1): a story turn with steps of his own (gos or local) is a turn of the
                    // planner path (auth.c); without it the world's scene protection is off for its reply (world.js cPath)
                    if (o.kind === 'v4' && ((o.auth?.gos || []).length || (o.auth?.local || []).length) && !o.auth?.c && !o.c)
                        problems.push(`${where}: a story turn with movement steps but no planner path (auth.c)`);
                    // .281 Etappe 10 (2F): the turn's one hint: no halt, a B hint with an open window, never an unchanged repeat;
                    // at most two optional occasion lines in a turn (ENT-324: the hint and the motif memory, 2C)
                    if ((o.occasions || []).length > 2) problems.push(`${where}: ${o.occasions.length} optional occasion lines in one turn`);
                    // Gegenreview 2 (Nr. 10; Fachplan B §2.4 Nr. 1, C §8.3 Nr. 1): beside a halt or a danger the event dominates:
                    // no optional occasion line (hint or motif) at all
                    const pw = o.auth?.pulse;
                    if (pw?.open && (pw.halt === true || pw.kind === 'danger') && (o.occasions || []).length) problems.push(`${where}: optional occasion line beside a ${pw.halt === true ? 'halt' : 'danger'}`);
                    const h = o.auth?.hint;
                    if (h?.key) {
                        if (o.auth.pulse?.halt === true || (o.auth.pulse?.open && o.auth.pulse.kind === 'danger')) problems.push(`${where}: hint ${h.key} offered with a ${o.auth.pulse.halt === true ? 'halt' : 'danger'}`);
                        if (h.src === 'B' && !o.auth.pulse?.open) problems.push(`${where}: world hint ${h.key} without an open window`);
                        const id = String(h.key).split('@')[0];
                        if (offered.get(id)?.key === h.key) problems.push(`${where}: hint ${h.key} offered again unchanged (first at ${offered.get(id).where})`);
                        offered.set(id, { key: h.key, where });
                    }
                    for (const g of o.auth?.gos || []) {
                        if (!g?.stop) continue;
                        for (const k of o.conditionals || []) {
                            const h = k?.kind === 'spring' && k.seq === g.seq && Array.isArray(k.path) ? k.path.indexOf(g.stop) : -1;
                            if (h >= 0 && k.index > h) problems.push(`${where}: the trap ${k.feature} behind the halt of step ${g.seq} in ${g.stop} was rolled`);
                        }
                        for (const r of o.resolutions || []) if ((r?.seq ?? 0) > (g.seq ?? 0) && !['refused', 'clarify'].includes(r.status)) problems.push(`${where}: step ${r.seq} was done behind the halt of step ${g.seq} in ${g.stop}`);
                        halts.push(g);
                    }
                }
                // .281 Etappe 5 (trade, with the rule above): a purchase, sale or payment behind a real halt agrees to nothing
                // in advance either (a decision the reply's booking would settle, world.js offerLines/sale)
                if (e?.t === 'decision.opened' && ['purchase', 'sale', 'payment'].includes(d.decision?.kind) && Number.isInteger(d.decision?.seq)) trades.push(d.decision);
            }
            for (const k of cleared) if (expired.has(k)) problems.push(`${where}: level instance ${k} cleared in the message its individuals expired`);
            for (const g of halts) for (const x of trades) if (x.seq > (g.seq ?? 0)) problems.push(`${where}: the ${x.kind} of step ${x.seq} was agreed behind the halt of step ${g.seq} in ${g.stop}`);
            if (outcomes > 1) problems.push(`${where}: ${outcomes} PULSE outcomes in one message`);
            if (windows > 1) problems.push(`${where}: ${windows} PULSE windows in one message`);
            if (points > 1) problems.push(`${where}: ${points} points on the way booked in one message (one leg, one window)`);
        },
        /**
         * S8: a played player message whose record is still folded holds the text it was booked for. An edit made through
         * the engine's handler leaves it unplayed (src/v4/runtime.js onEditedV4) and the fold no longer reads it; a text
         * changed without the handler (the extension off) would keep an old booking under a new text.
         */
        input(msg, record, events, where) {
            if (msg?.is_user && events?.length && typeof record?.input_hash === 'string' && record.input_hash !== hash32(msg.mes))
                problems.push(`${where}: the player's text is no longer the one its record was booked for`);
        },
    };
}

/**
 * The scan of a whole chat: eventsOf (host.js messageEvents) and recordOf (host.js rec) are the host's own readers, so this
 * layer reads the active messages exactly as the fold does.
 */
export function scanChat(chat, { eventsOf, recordOf }, end = chat.length) {
    const scan = createLogScan();
    for (let i = 0; i < Math.min(end, chat.length); i++) {
        const events = eventsOf(chat[i]);
        if (!events.length) continue;
        scan.input(chat[i], recordOf(chat[i]), events, `message ${i}`);
        scan.events(events, `message ${i}`);
    }
    return scan.problems;
}

// ---------------------------------------------------------------------------------------------- JSON Schema subset
function typeOf(v) {
    if (v === null) return 'null';
    if (Array.isArray(v)) return 'array';
    if (Number.isInteger(v)) return 'integer';
    return typeof v;
}

function typeMatches(v, t) {
    const actual = typeOf(v);
    if (t === 'number') return actual === 'number' || actual === 'integer';
    return actual === t;
}

export function validateSchema(value, schema, root = schema, path = '$', errors = []) {
    if (schema === true || schema === undefined) return errors;
    if (schema === false) { errors.push(`${path}: not allowed`); return errors; }
    if (schema.$ref) {
        const name = schema.$ref.replace(/^#\/\$defs\//, '');
        if (!root.$defs || !root.$defs[name]) { errors.push(`${path}: unresolved $ref ${schema.$ref}`); return errors; }
        return validateSchema(value, root.$defs[name], root, path, errors);
    }
    if (schema.type) {
        const types = Array.isArray(schema.type) ? schema.type : [schema.type];
        if (!types.some((t) => typeMatches(value, t))) { errors.push(`${path}: expected ${types.join('|')}, got ${typeOf(value)}`); return errors; }
    }
    if (schema.const !== undefined && value !== schema.const) errors.push(`${path}: must be ${JSON.stringify(schema.const)}`);
    if (schema.enum && !schema.enum.includes(value)) errors.push(`${path}: ${JSON.stringify(value)} not in ${JSON.stringify(schema.enum)}`);
    if (typeof value === 'number') {
        if (schema.minimum !== undefined && value < schema.minimum) errors.push(`${path}: ${value} < ${schema.minimum}`);
        if (schema.maximum !== undefined && value > schema.maximum) errors.push(`${path}: ${value} > ${schema.maximum}`);
    }
    if (typeof value === 'string') {
        if (schema.minLength !== undefined && value.length < schema.minLength) errors.push(`${path}: shorter than ${schema.minLength}`);
        if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(`${path}: "${value}" does not match ${schema.pattern}`);
    }
    if (Array.isArray(value)) {
        if (schema.minItems !== undefined && value.length < schema.minItems) errors.push(`${path}: fewer than ${schema.minItems} items`);
        if (schema.items) value.forEach((v, i) => validateSchema(v, schema.items, root, `${path}[${i}]`, errors));
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        for (const k of schema.required || []) if (!(k in value)) errors.push(`${path}: missing required "${k}"`);
        const props = schema.properties || {};
        for (const [k, v] of Object.entries(value)) {
            if (props[k] !== undefined) validateSchema(v, props[k], root, `${path}.${k}`, errors);
            else if (schema.patternProperties && Object.keys(schema.patternProperties).some((re) => new RegExp(re).test(k))) {
                const re = Object.keys(schema.patternProperties).find((r) => new RegExp(r).test(k));
                validateSchema(v, schema.patternProperties[re], root, `${path}.${k}`, errors);
            } else if (schema.additionalProperties === false) errors.push(`${path}: unexpected property "${k}"`);
            else if (typeof schema.additionalProperties === 'object') validateSchema(v, schema.additionalProperties, root, `${path}.${k}`, errors);
        }
    }
    if (schema.anyOf && !schema.anyOf.some((s) => validateSchema(value, s, root, path, []).length === 0)) errors.push(`${path}: matches none of anyOf`);
    if (schema.oneOf && schema.oneOf.filter((s) => validateSchema(value, s, root, path, []).length === 0).length !== 1) errors.push(`${path}: must match exactly one of oneOf`);
    return errors;
}
