// Questarchitektur (research 09_FACHPLAN_QUESTARCHITEKTUR): the Guild board without a model call. A small core that reads
// the world a hall reaches (worldView), binds each offer to world identities (the block builders), derives its quest
// level, type, scope and reward (contractReward), picks a board from a weighted pool (planBoard) and books the chosen
// offers as contracts v2 in the one store (bookOffer). Families (./families, ./index.js) choose among the world's targets
// and write the creative frame; nothing here reads a text and nothing here asks a model.
//
// The blocks a contract is made of (src/v4/objectives.js evaluates each; nothing else decides READY):
//   DEFEAT  a population of an area, counted by the existing rule (guild.js huntWhyNot, huntAllocation; ENT-420)
//   CLEAR   a level of a Dungeon the Guild knows (living.js clearDone: the credit folded on the contract)
//   TARGET  the named head (boss or guard) of such a level: one individual, his own end of it after he took the contract
//   REACH   a site (anchor), latched at his arrival
//   RECOVER a thing (anchor), in his hands at the turn-in (anchors.js binding, recovery.js finds)
import { atlasPlaces, atlasChildren, fixedAddress } from '../geography.js';
import { regionalProfiles } from '../habitats.js';
import { REACH } from './reach_data.js';
import { normText, slug, hash32 } from '../../util.js';
import { umlandOf, today, contracts, hallOfSettlement, sameSpecies, placeName, listedToday } from '../domain.js';
import { nearDungeons, guildRecord } from '../dungeon.js';
import { livingOf, establishEvents, clearReference } from '../living.js';
import { questXp } from '../../progression.js';
import { establishAnchorEvents, questAnchorId } from '../anchors.js';
import { TERMS_V, PARTIAL_SHARE, isV2 } from '../contract_terms.js';
import { blockOf } from './blocks.js';
import { travelPlan } from '../routes.js';
import { windowWhy } from '../objectives.js';

export const BOARD_PROFILE = 'engine';
export const QTYPES = ['minor', 'standard', 'dangerous', 'major'];
const SITE_TYPES = new Set(['site', 'R', 'H', 'F']); // atlas landmarks a thing can be lost at (never a Dungeon, D)

// ------------------------------------------------------------------------------------------------ small helpers
/** A deterministic share in [0, 1) of the campaign seed and a key (no dice are drawn: a swipe gives the same board). */
export const share = (s, key) => parseInt(hash32(`${s.rng?.seed ?? 0}|${key}`), 16) / 0x100000000;
const cap = (t) => String(t || '').replace(/^./, (c) => c.toUpperCase());
/** English plural of a kind's name (its last word): grey wolf → grey wolves, crayfish stays. */
export function plural(name) {
    const m = /^(.*?)(\S+)$/.exec(String(name || '').trim());
    if (!m) return String(name || '');
    const [, head, last] = m;
    const p = /(?:fish|deer|sheep|ibex|elk|moose|bison|swine)$/i.test(last) ? last
        : /[^aeiou]y$/i.test(last) ? `${last.slice(0, -1)}ies`
            : /(?:[^f]lf|arf|eaf)$/i.test(last) ? `${last.slice(0, -1)}ves`
                : /(?:s|x|z|ch|sh)$/i.test(last) ? `${last}es` : `${last}s`;
    return head + p;
}
const article = t => /^[aeiou]/i.test(t) ? 'an' : 'a';
const titleCase = text => text.replace(/\b[a-z]/g, c => c.toUpperCase());
/** The Rank of a level of a Dungeon by its classification (living.js levelRank). */
const levelRank = (c, n) => c?.levels?.[n] || c?.rank || c?.levels?.[1] || { min: 'F', max: 'F' };
/** The rank letters a Guild rank's quest levels overlap (Novice: F; as guild.js rankFits). */
export function rankLetters(content, rank) {
    const [lo, hi] = content.rules.guild.rank_levels[rank] || [1, 14];
    return content.rules.ranks.bands.filter((b) => b.max >= lo && b.min <= hi).map((b) => b.rank);
}
const inRank = (content, rank, level) => { const [lo, hi] = content.rules.guild.rank_levels[rank] || [1, 14]; return level >= lo && level <= hi; };

// ------------------------------------------------------------------------------------------------ reward
// Percentages of published gold, Quest XP, then gold percentage points per travel ring.
// Different field duties: capture needs a living return, driving animals out must hold to a deadline.
// The later schedules leave more of E progression to actual combat and repeated use of skills.
const trail = {
    F: { capture: [72,100,4], drive: [68,85,6], hunt: [100,100,3], clear: [110,100], target: [115,100] },
    E: { capture: [52,60,4], drive: [62,73,4], hunt: [86,80,3], clear: [110,95], target: [115,100] },
};
const guildRates = {
    trail,
    track: {
        F: { ...trail.F, capture: [72,90,4], drive: [68,100,6], huntBonus: 15 },
        E: trail.E,
    },
    guild: {
        F: { capture: [68,90,6], drive: [78,100,4], hunt: [95,100,5], clear: [120,100], target: [110,100] },
        E: { capture: [50,48,5], drive: [58,58,5], hunt: [72,64,5], clear: [120,90], target: [110,95] },
    },
};

function noticeRates(rates, parts, level) {
    // One schedule per obligation. Never stack unrelated components of a composite.
    if (parts.some(p => p.block === 'CLEAR')) return rates.clear;
    if (parts.some(p => p.block === 'TARGET')) return rates.target;
    if (parts.length !== 1) return null;
    const p = parts[0];
    const kind = p.block === 'DEFEAT' ? 'hunt' : p.block === 'DRIVE' ? 'drive'
        : p.block === 'BRING' && p.animal ? 'capture' : null;
    if (!kind) return null;
    const [gold, xp, travel] = rates[kind];
    const ring = Math.min(4, Math.max(0, (p.pop?.site || p.site)?.ring ?? 0));
    const extra = kind === 'hunt' ? Math.min(3, (p.qty || 1) - 1) : 0;
    const pack = kind === 'hunt' && p.pop?.group?.[0] > 1;
    // A group obligation or an outlying dangerous hunt earns one premium, agreed at posting.
    // The F-only schedule leaves the easy starter hunts and the E pack premium unchanged.
    const risk = kind === 'hunt' && level >= 6 && (extra > 0 || pack || ring >= 2);
    const bonus = Math.max(pack ? 10 : 0, risk ? rates.huntBonus ?? 0 : 0);
    return [gold + travel * ring + extra * 5 + (pack ? 20 : 0), xp + bonus];
}

/**
 * The one reward rule (Fachplan §6): gold from the pay band of the quest level (rules.json guild.reward.pay_bands,
 * [up to level, min, max]), placed by the scope (0 … 1) and rounded to 5; Quest XP by the existing rule (questXp). Both
 * are fixed at publication (settle); a later content change computes nothing again.
 */
export function contractReward(content, { level, qtype = 'standard', scope = 0.5, parts = [] }, state = null) {
    const bands = content.rules.guild.reward?.pay_bands || [];
    const band = bands.find((b) => level <= b[0]) || bands.at(-1) || [level, 0, 0];
    const x = Math.min(1, Math.max(0, Number.isFinite(scope) ? scope : 0.5));
    const base = band[1] + (band[2] - band[1]) * x;
    const xp = questXp(level, qtype, content, state);
    // F/E pilot: price only the obligation on the actual notice. No actor, attempt count,
    // lucky encounter, party size or subsequent route changes these terms.
    let factor = 1, xpFactor = 1;
    const pay = content.rules.fe?.board?.pay;
    const rates = level <= 29 && guildRates[pay]?.[level < 15 ? 'F' : 'E'];
    if (rates) {
        const [goldPct, xpPct] = noticeRates(rates, parts, level) || [100, 100];
        return { pay_gold: Math.round(base * goldPct / 500) * 5, xp: Math.round(xp * xpPct / 100) };
    }
    if (content.rules.fe?.economy?.reward && level <= 29) {
        const p = parts.length === 1 ? parts[0] : null;
        if (p?.block === 'DRIVE' || (p?.block === 'BRING' && p.animal)) {
            factor = 0.55 + 0.1 * Math.min(2, p.site?.ring ?? 0);
            xpFactor = 0.65;
        } else if (p?.block === 'DEFEAT') factor += 0.05 * Math.min(3, (p.qty || 1) - 1);
        else if (parts.some(b => b.block === 'TARGET' || b.block === 'CLEAR')) factor = 1.1;
    }
    return { pay_gold: Math.round(base * factor / 5) * 5, xp: Math.round(xp * xpFactor) };
}

/** The amounts of a contract v2 as contract_terms.js checks them: the full reward, its partial tier half of it (T1). */
export function settleFor(reward, partial) {
    const half = (n) => Math.floor((n * PARTIAL_SHARE) / 100);
    return { full: { ...reward }, partial: partial ? { pay_gold: half(reward.pay_gold), xp: half(reward.xp) } : null, promotion: 'full_only' };
}

// ------------------------------------------------------------------------------------------------ the world a hall reaches
const wildsOf = (scene) => (atlasChildren.get(scene) || []).filter((r) => r.type === 'wild');
/** The place of the world that carries an atlas row, or null (one identity per atlas row). */
export const placeOfAtlas = (s, id) => Object.values(s.places || {}).find((p) => p.atlas === id)?.id || null;

/** The Dungeon record of a place as it stands, or as its establishment would draw it (deterministic; nothing is booked). */
const livingOrDrawn = (s, content, id) => livingOf(s, id) || establishEvents(s, content, id)[0]?.d?.dungeon || null;

/**
 * What a branch's hall reaches (Fachplan §4.1): the hunting sites of its rings (R0 the city's own subarea, R1 the rest of
 * its landscape, R2… along the roads: src/v4/quests/reach_data.js) up to the rank's radius (rules guild.board.radius),
 * their populations, the levels of the Dungeons the Guild knows near it, and the landmarks for work at a place.
 * Read-only. The builders (w.hunt, w.clear, …) bind an offer to these identities.
 */
export function worldView(s, content, { branch, rank, day = today(s) }) {
    const town = fixedAddress(s, branch);
    const radius = content.rules.guild.board?.radius?.[rank] ?? 2;
    const umland = umlandOf(s, branch);
    const letters = rankLetters(content, rank);
    const sites = [];
    if (town) {
        const wild0 = atlasPlaces.get(town.detail);
        const scene0 = wild0 && atlasPlaces.get(wild0.up);
        if (wild0) sites.push({ row: wild0, ring: 0, scene: scene0 });
        if (scene0) for (const x of wildsOf(scene0.id)) if (x.id !== wild0.id) sites.push({ row: x, ring: 1, scene: scene0 });
        for (const [sc, ring] of REACH[town.id] || []) if (ring <= radius) for (const x of wildsOf(sc)) sites.push({ row: x, ring, scene: atlasPlaces.get(sc) });
    }
    // the area a site's work counts in (guild.js huntRegion): the city's countryside for its own landscape, else the landscape
    const areaOf = (site) => (site.ring <= 1 && umland ? { place: umland } : { place: placeOfAtlas(s, site.scene.id), atlas: site.scene.id, realm: site.scene.realm });
    const reachable = sites.filter((x) => (x.ring <= 1 ? !!umland : !!s.places[x.scene.realm]));
    const areaKey = (a) => a.place || `atlas:${a.atlas}`;

    const w = {
        s, content, branch, rank, day, town, radius, letters,
        realm: s.places[branch]?.realm || null,
        landscape: town ? atlasPlaces.get(town.detail)?.up || null : null,
        hall: hallOfSettlement(s, branch) || `${branch}.guild_hall`,
        /** The hunting populations in reach, one per area and species (at its nearest site); established ones as they stand. */
        populations() {
            const out = new Map();
            const add = (key, x) => { if (!out.has(key)) out.set(key, { key, ...x }); };
            for (const site of reachable) {
                const area = areaOf(site);
                const booked = area.place ? s.places[area.place]?.populations || [] : [];
                for (const p of regionalProfiles(site.row.id)) {
                    const own = booked.find((b) => sameSpecies(b.species, p.species));
                    const pop = own ? { ...p, species: own.species, anchor: own.anchor, levels: own.levels } : p;
                    add(`population:${areaKey(area)}#${normText(pop.species)}`, { area, site: { atlas: site.row.id, name: site.row.name, ring: site.ring },
                        species: pop.species, anchor: pop.anchor, levels: [...pop.levels], group: pop.group || [1, 1], sign: pop.sign || null, landscape: site.scene?.name || null });
                }
            }
            // a population the world established on the countryside beyond the atlas (an earlier take-over, a story's)
            for (const b of (umland && s.places[umland]?.populations) || []) {
                add(`population:${umland}#${normText(b.species)}`, { area: { place: umland }, site: { place: umland, name: placeName(s, umland), ring: 0 },
                    species: b.species, anchor: b.anchor, levels: [...b.levels], group: [1, 1], sign: null, landscape: null });
            }
            // A fixed population of a wild site belongs to that site, not its entire landscape.
            const fe = content.rules.fe;
            if (fe?.foes?.habitats || fe?.board?.danger) for (const site of reachable) {
                if (!(fe.foes?.habitats && content.monsters.fe_habitats[site.row.id])
                    && !(fe.board?.danger && content.monsters.f2_habitats[site.row.id])) continue;
                const place = placeOfAtlas(s, site.row.id);
                for (const p of s.places[place]?.populations || []) {
                    add(`population:${place}#${normText(p.species)}`, { ...p, area: { place },
                        site: { place, atlas: site.row.id, name: site.row.name, ring: site.ring }, landscape: site.scene.name });
                }
            }
            return [...out.values()];
        },
        /**
         * The levels of the Dungeons the Guild knows near the city that its record shows as this rank's work (as guild.js
         * fittingLevels reads it), with the named head of each level and the state of the level's instance that stands.
         */
        levels() {
            const out = [];
            for (const id of nearDungeons(s, branch, w.realm, { guild: true })) {
                const p = s.places[id], c = p.dungeon, known = guildRecord(c, p.by);
                const fits = (r) => letters.includes(r.min) && letters.includes(r.max);
                const whole = known.includes('rank') && c.rank && fits(c.rank);
                const x = livingOrDrawn(s, content, id);
                if (!x) continue;
                for (const n of Object.keys(x.floors).map(Number).sort((a, b) => a - b)) {
                    if (!(whole || (known.includes(`level:${n}`) && c.levels?.[n] && fits(c.levels[n])))) continue;
                    const f = x.floors[n], run = livingOf(s, id) ? x.run?.floors?.[n] : null;
                    const spec = f.slots.find((sl) => sl.role === 'boss') || f.slots.find((sl) => sl.role === 'guard') || null;
                    const now = spec && run ? run.slots.find((sl) => sl.id === spec.id) : null;
                    // In a formation only its first member is the head (living.js floorRun, slot events).
                    const head = now?.entities?.length ? s.entities[now.entities[0]] : null;
                    const gone = now?.taken || (now?.entities?.length && (!head || head.status === 'dead' || head.fled || head.surrendered_to));
                    out.push({ dungeon: id, name: p.name, floor: n, rank: levelRank(c, n), cleared: run?.cleared || null, instance: run?.instance || null,
                        head: spec ? { slot: spec.id, role: spec.role, name: spec.name || null, species: [].concat(spec.species)[0] || null,
                            level: (f.spans[spec.role] || f.spans.minion)[0],
                            gone: !!gone } : null });
                }
            }
            return out;
        },
        /** The landmarks of the subareas in reach (atlas site, ruin, height, wood) for work at a place. */
        sites() {
            const out = [];
            for (const site of reachable) for (const r of atlasChildren.get(site.row.id) || []) {
                if (SITE_TYPES.has(r.type)) out.push({ atlas: r.id, name: r.name, type: r.type, detail: r.detail || null, ring: site.ring, wild: site.row, area: areaOf(site), landscape: site.scene?.name || null });
            }
            return out;
        },
        /** A place of the world as a site for work at a place (a handwritten family's fixed place, by its id), or null. */
        place(id) {
            const p = s.places[id];
            if (!p || p.kind === 'realm') return null;
            const row = p.atlas ? atlasPlaces.get(p.atlas) : null;
            return { atlas: p.atlas || null, place: id, name: p.name, type: row?.type || null, detail: row?.detail || null, ring: 0,
                wild: row?.type === 'wild' ? row : row ? atlasPlaces.get(row.up) || null : null, area: { place: id }, landscape: null };
        },
        /** The danger of a landmark's subarea: the lowest window of its populations (at least 1). */
        dangerAt(site) {
            const lows = regionalProfiles(site.wild?.id || site.atlas).map((p) => p.levels[0]);
            return lows.length ? Math.max(1, Math.min(...lows)) : 1;
        },
        /**
         * G1 (.305 counter-review): the quest level of work at a site without a fight (a delivery, an escort, a feature, a
         * search). The area's danger counts by a share and the distance by its ring (rules guild.reward.work), at most the
         * rank's top. A fight with the area's animals keeps their own level (the builders that fight, field.js).
         * GPT-K307-01: the rank's floor lifts the work only where the area itself is that dangerous (an E area makes E
         * work); a harmless search stays at its own level, and offerWhy keeps it off a higher rank's board.
         */
        workLevel(site) {
            const r = content.rules.guild.reward?.work || {};
            const [lo, hi] = content.rules.guild.rank_levels[rank] || [1, 14];
            const danger = w.dangerAt(site);
            const level = Math.max(1, Math.round(danger * (r.danger_share ?? 1)) + (r.per_ring ?? 0) * (site.ring || 0));
            return Math.min(hi, danger >= lo ? Math.max(lo, level) : level);
        },
    };
    Object.assign(w, builders(w));
    return w;
}

// ------------------------------------------------------------------------------------------------ block builders
/**
 * The block builders (Fachplan §3.2). Each binds its target to world identities and derives level, type and scope; a
 * family may change only the frame (title, client, why) and the weight. keys: the identities the offer binds (§4.2).
 */
function builders(w) {
    const offer = (parts, { level, qtype, scope, frame, partial = null }) => {
        for (const p of parts) if (!blockOf(p.block) || !Array.isArray(p.keys)) throw new Error(`offer: ${p.block} is no registered block or has no keys`);
        return { parts, keys: [...new Set(parts.flatMap((p) => p.keys))], level, qtype, scope, frame, partial, weight: 1, combat: parts.some((p) => !!blockOf(p.block).combat) };
    };
    const levelKeys = (lv) => [`clear:${lv.dungeon}:${lv.floor}`]; // a level's clearance and its head are one matter
    const siteKey = (site) => `site:${site.atlas || site.place}`;
    return {
        /** Any registered block (./blocks.js): parts [{block, keys, …what its book() reads}], {level, qtype, scope, frame, partial}. */
        offer,
        /** DEFEAT: qty of a population (default: a third of its largest group, at least one). */
        hunt(pop, { qty = null } = {}) {
            const max = Math.max(1, pop.group?.[1] || 1);
            // A resident pair is one group hunt. A chance of meeting a pair does
            // not bind the hunter to tracking a second animal after a lone find.
            const knownGroup = w.content.rules.fe?.board?.danger && max > 1;
            const duty = knownGroup && pop.group[0] > 1 ? 2 : 1;
            const n = Number.isInteger(qty) && qty >= 1 ? Math.min(qty, max) : Math.max(duty, Math.round(1 + (max - 1) / 3));
            const what = n === 1 ? pop.species : plural(pop.species);
            const size = knownGroup && (pop.group[0] === max ? max : pop.group.join('–'));
            return offer([{ block: 'DEFEAT', keys: [pop.key], pop, qty: n }], {
                level: pop.levels[0], qtype: n === 1 ? 'minor' : 'standard', scope: max > 1 ? (n - 1) / (max - 1) : 0,
                frame: { title: `${titleCase(pop.species)} Hunt at ${pop.site.name}`, client: 'Guild patrol',
                    why: knownGroup ? `${pop.sign ? pop.sign + ' ' : ''}Scouts report groups of ${size}. Defeat ${n} near ${pop.site.name}.`
                        : n === 1 ? `Scouts spotted ${article(pop.species)} ${pop.species} near ${pop.site.name}. Hunt it down to keep the trail safe.`
                        : `Travellers report ${what} near ${pop.site.name}. Defeat ${n} to clear a path through the area.` },
            });
        },
        /** CLEAR: a level of a Dungeon the Guild knows. */
        clear(lv) {
            const ref = clearReference(w.s, w.content, { dungeon: lv.dungeon, floor: lv.floor });
            return offer([{ block: 'CLEAR', keys: levelKeys(lv), lv }], {
                level: ref?.level ?? 1, qtype: ref?.qtype || 'standard', scope: 1,
                frame: { title: `Clear ${lv.name}, level ${lv.floor}`, client: 'the Guild desk', why: `A survey team needs safe passage through level ${lv.floor}. Clear the entire floor before they go in.` },
            });
        },
        /** TARGET: the named head of a level (boss or guard): one individual. */
        head(lv) {
            const h = lv.head;
            const name = h.name || `the ${h.role} of ${lv.name}, level ${lv.floor}`;
            return offer([{ block: 'TARGET', keys: [...levelKeys(lv), `target:${lv.dungeon}:${lv.floor}:${h.slot}`], lv }], {
                level: h.level, qtype: h.role === 'boss' ? 'dangerous' : 'standard', scope: 0.6,
                frame: { title: `Bounty on ${name}`, client: 'Guild expedition office', why: `${cap(name)} controls level ${lv.floor} of ${lv.name}. Defeat this ${h.role} to reopen the route.` },
            });
        },
        /** REACH: a landmark. */
        reach(site) {
            return offer([{ block: 'REACH', keys: [siteKey(site)], site }], {
                level: w.workLevel(site), qtype: 'minor', scope: 0.2,
                frame: { title: `Scout ${site.name}`, client: 'Guild cartographers', why: `The last survey is out of date. Reach ${site.name} to confirm the route is still open.` },
            });
        },
        /** RECOVER a thing lost at a landmark, with the REACH of the landmark (the partial tier where asked). */
        recover(site, thing, { partial = true } = {}) {
            const name = String(thing?.name || '').trim();
            const lost = { block: 'RECOVER', keys: [`thing:${site.atlas || site.place}:${normText(name)}`], site, thing: { name, desc: thing?.desc || null } };
            return offer([{ block: 'REACH', keys: [siteKey(site)], site, searchOnly: true }, lost], {
                level: w.workLevel(site), qtype: 'minor', scope: 0.3, partial: partial ? { name: `${site.name} searched`, needs: [0] } : null,
                frame: { title: 'Recover ' + name, client: thing?.client || 'the Guild desk', why: thing?.why ? `${thing.why} Look near ${site.name} and bring ${name} to the guild hall.` : `Find ${name}, last seen near ${site.name}.` },
            });
        },
        /** Several offers in one contract: every step makes the full goal; { partial: {name, needs: [indices of parts]} } optional. */
        combine(...items) {
            const opts = items.length && !Array.isArray(items.at(-1)?.parts) ? items.pop() : {};
            const parts = [];
            for (const p of items.flatMap((o) => o.parts)) {
                const i = parts.findIndex((x) => x.block === p.block && x.keys.length === p.keys.length && x.keys.every((k, j) => k === p.keys[j]));
                if (i < 0) parts.push(p);
                // The explicit trip wins over the search hint in either order. Never silently lose a deadline or count.
                else if (parts[i].searchOnly && !p.searchOnly) parts[i] = p;
                else if (!p.searchOnly && (parts[i].window?.end !== p.window?.end || parts[i].window?.judge !== p.window?.judge || parts[i].qty !== p.qty))
                    throw new Error(`combine: conflicting terms for ${p.block}`);
            }
            const bad = partsWhy(parts);
            if (bad) throw new Error(`combine: ${bad}`);
            return offer(parts, {
                level: Math.max(...items.map((o) => o.level)), qtype: QTYPES[Math.max(...items.map((o) => QTYPES.indexOf(o.qtype)))],
                scope: Math.min(1, items.reduce((n, o) => n + o.scope, 0)), frame: { ...items[0].frame, ...(opts.frame || {}) }, partial: opts.partial || null,
            });
        },
    };
}

// Contract-wide credit (hunt, clear, target) must never be overwritten by a second part, even via w.offer.
function partsWhy(parts, partial, paths) {
    if (!Array.isArray(parts) || !parts.length) return 'an offer needs parts';
    if (paths !== undefined) {
        if (partial || !Array.isArray(paths) || paths.length < 2 || parts.some(p => p.searchOnly || p.window))
            return 'incompatible alternative terms';
        const keys = new Set();
        for (const path of paths) {
            if (!path?.key || typeof path.key !== 'string' || keys.has(path.key) || !Array.isArray(path.needs) ||
                !path.needs.length || new Set(path.needs).size !== path.needs.length ||
                path.needs.some(i => !Number.isInteger(i) || !parts[i]) ||
                !path.needs.some(i => parts[i].block !== 'REACH')) return 'invalid path';
            keys.add(path.key);
        }
        if (paths.some(a => paths.some(b => a !== b && a.needs.every(i => b.needs.includes(i)))) ||
            parts.some((p,i) => !paths.some(a => a.needs.includes(i)) ||
                ((p.required || blockOf(p.block)?.handover) && !paths.every(a => a.needs.includes(i)))))
            return 'redundant path, unused part or differing handover';
    }
    if (partial && (!Array.isArray(partial.needs) || !partial.needs.length ||
        partial.needs.some((i) => !Number.isInteger(i) || i < 0 || i >= parts.length) ||
        parts.every((p, i) => p.searchOnly || partial.needs.includes(i)))) return 'invalid partial tier';
    const seen = new Set();
    for (const p of parts) {
        const b = blockOf(p.block);
        if (!b) return `no block ${p.block}`;
        if (b.single && seen.has(p.block)) return `at most one ${p.block} per contract`;
        seen.add(p.block);
        const why = windowWhy(p.window, b);
        if (why) return why;
    }
    return null;
}

// ------------------------------------------------------------------------------------------------ availability
/** The identities a booked contract binds (the keys its builders gave it). */
export function contractKeys(s, q) {
    // a contract v2: the identities its blocks bind (./blocks.js keys)
    if (isV2(q)) return [...new Set((q.objectives || []).flatMap((o) => blockOf(o.block)?.keys(s, q, o) || []))];
    const keys = [];
    if (q.hunt?.area) keys.push(`population:${q.hunt.area}#${normText(q.hunt.species)}`);
    const lv = q.clear || q.target;
    if (lv) keys.push(`clear:${lv.dungeon}:${lv.floor}`);
    if (q.target) keys.push(`target:${q.target.dungeon}:${q.target.floor}:${q.target.slot}`);
    for (const id of Object.values(q.anchors || {})) {
        const a = s.anchors?.[id];
        const at = a?.place ? s.places[a.place]?.atlas || a.place : null;
        if (a?.kind === 'site' && at) keys.push(`site:${at}`);
        if (a?.kind === 'object' && at) keys.push(`thing:${at}:${normText(a.spec?.name)}`, `object:${id}`);
    }
    return keys;
}
/** The identities bound now: his active contracts' and the notices hanging today (on any board). */
export function boundKeys(s) {
    const out = new Set();
    for (const q of contracts(s)) if ((q.status === 'active' && (q.taker || 'pc') === 'pc') || listedToday(s, q)) for (const k of contractKeys(s, q)) out.add(k);
    return out;
}
/** The active contract of his that binds an identity this contract binds, or null (the board's check, at acceptance). */
export function boundConflict(s, q) {
    const mine = new Set(contractKeys(s, q));
    if (!mine.size) return null;
    return contracts(s).find((x) => x.id !== q.id && x.status === 'active' && (x.taker || 'pc') === 'pc' && contractKeys(s, x).some((k) => mine.has(k))) || null;
}
/**
 * Why an offer may not hang, or null (Fachplan §4.2): its level outside the rank's band, an identity of it bound, a level
 * cleared in the instance that stands, a head resolved or taken there, a thing handed to the Guild or gone for good.
 */
// Only an expired notice leaves the same need open. A taken, abandoned,
// withdrawn or fulfilled contract must never generate a second commission.
export function openReport(s, need, q) {
    const r=q?.receipt, fact=s.facts?.[r?.reportFact];
    return !!q?.passage?.atlas && q.status === 'completed' && q.rank === need.rank &&
        r?.questId === q.id && r.branch === need.branch && fact?.source?.receiptId === q.id &&
        !fact.until && Math.floor(r.minute / 1440) + 1 < need.day &&
        !Object.values(s.quests).some(x => x.source?.predecessor === q.id && x.status !== 'expired');
}
function predecessorWhy(s, need, o) {
    if (!o.predecessor) return null;
    const q=s.quests[o.predecessor];
    return openReport(s,need,q) && o.parts.every(p=>p.site?.atlas===q.passage.atlas) ? null : 'stale report';
}
export function offerWhy(w, o, bound) {
    if (!Number.isInteger(o.level) || !inRank(w.content, w.rank, o.level)) return `level ${o.level} is not ${w.rank} work`;
    const bad = partsWhy(o.parts, o.partial, o.fullPaths) || predecessorWhy(w.s, w, o);
    if (bad) return bad;
    const taken = o.keys.find((k) => bound.has(k));
    if (taken) return `${taken} is bound`;
    for (const p of o.parts) {
        const why = blockOf(p.block)?.why?.(w, p);
        if (why) return why;
    }
    return null;
}

// ------------------------------------------------------------------------------------------------ the board
/** Why a family object cannot be registered, or null (the interface's only rules; the board skips such a family). */
export function familyWhy(f) {
    if (!f || typeof f !== 'object') return 'a family is an object';
    if (typeof f.id !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(f.id)) return 'a family needs an id of lower-case letters';
    if (typeof f.offers !== 'function') return `family ${f.id} needs offers(w)`;
    if (f.weight !== undefined && !(Number.isFinite(f.weight) && f.weight >= 0)) return `family ${f.id}: weight is a number ≥ 0`;
    if (f.ranks !== undefined && !(Array.isArray(f.ranks) && f.ranks.every((r) => typeof r === 'string'))) return `family ${f.id}: ranks is a list of Guild ranks`;
    return null;
}

const draw = (list, r) => {
    let x = r * list.reduce((n, o) => n + o.weight, 0);
    for (const o of list) { x -= o.weight; if (x < 0) return o; }
    return list.at(-1);
};
/** Whether he never took a Guild contract (a first board's manageable fight is for him). */
const neverTook = (s) => !contracts(s).some((q) => (q.history || []).some((h) => h.status === 'active'));

/**
 * The new notices of a board (Fachplan §4.3), a pure function of the campaign seed, branch, rank, day and state:
 * 1. his first F board: one manageable fight (one animal of a population whose window ends at rules guild.board.start_level
 *    or lower, the weakest body first; binding, whatever the families weigh);
 * 2. one Dungeon job (clearance or head, by weight) where available and none hangs;
 * 3. one contract without a fight, by weight, where the pool has one and no notice hanging is one (AP-06);
 * 4. weighted draws without replacement up to need.missing, never one identity twice. A family's weight
 *    (rules guild.board.weights) is its share of the pool, however many offers it makes: an offer weighs
 *    family weight × offer weight / the sum of its family's offer weights (AP-06; a hunt makes one per population);
 * 5. a combat contract besides the Dungeon job (the hardest available one in place of the last other notice, never
 *    the one of 3).
 * No player level, no quota per family. need: {branch, rank, day, missing, have: [ids of notices hanging today]}.
 * @returns {{offers: object[], pool: number, ms: number, refused: string[]}}
 */
export function planBoard(s, content, need, families) {
    const t0 = performance.now();
    const w = worldView(s, content, need);
    const bound = boundKeys(s);
    const weights = content.rules.guild.board?.weights || {};
    const pool = [], refused = [];
    for (const f of families) {
        const bad = familyWhy(f);
        if (bad) { refused.push(bad); continue; }
        if (f.ranks && !f.ranks.includes(need.rank)) continue;
        const fw = Number.isFinite(weights[f.id]) ? weights[f.id] : f.weight ?? 1;
        if (!(fw > 0)) continue;
        try {
            const made = f.offers(w);
            if (!Array.isArray(made)) throw new Error('offers must return an array');
            const candidates = [];
            for (const o of made) {
                if (!o?.parts?.length || !Array.isArray(o.keys)) throw new Error('offer needs parts and keys');
                const weight = o.weight ?? 1;
                if (Number.isFinite(weight) && weight > 0 && !offerWhy(w, o, bound)) candidates.push({ ...o, family: f.id, weight });
            }
            // AP-06: the family's weight is its share, divided among its offers by their own weights
            const sum = candidates.reduce((n, o) => n + o.weight, 0);
            for (const o of candidates) o.weight = fw * o.weight / sum;
            pool.push(...candidates);
        } catch (e) { refused.push(`${f.id}: ${e.message}`); }
    }
    const hanging = (need.have || []).map((id) => s.quests[id]).filter(Boolean);
    const chosen = [];
    // Count surviving notices too. A small or constrained pool still fills its seats.
    const diverse = jobs => {
        const used = [...hanging,...chosen];
        const fresh = jobs.filter(o => used.filter(q=>q.family===o.family).length < 2);
        return fresh.length ? fresh : jobs;
    };
    const free = (o) => !chosen.some((c) => c.keys.some((k) => o.keys.includes(k)));
    const dungeon = (o) => (o.parts || o.objectives || []).some((p) => blockOf(p.block)?.dungeon);
    const fight = (o) => o.combat && !dungeon(o);
    const z = (...k) => share(s, [need.branch, need.rank, need.day, ...k].join('|'));
    const want = Math.max(0, need.missing ?? content.rules.guild.board?.size ?? 5);
    const start = content.rules.guild.board?.start_level ?? 4; // the highest level of the first board's fight (0: none)
    // 1. his first board: one manageable fight, of the world's populations whatever the families weigh (a family's
    //    own one-animal offer of that population keeps its frame)
    if (want && start > 0 && rankLetters(content, need.rank).includes('F') && neverTook(s) && !hanging.some((q) => q.source?.start)) {
        const own = new Map(pool.filter((o) => o.parts.length === 1 && o.parts[0].block === 'DEFEAT' && o.parts[0].qty === 1).map((o) => [o.parts[0].pop.key, o]));
        const easy = w.populations().filter((p) => p.levels[1] <= start)
            .map((p) => own.get(p.key) || { ...w.hunt(p, { qty: 1 }), family: 'hunt' }).filter((o) => !offerWhy(w, o, bound));
        const body = (o) => {
            const p = o.parts[0].pop, a = content.anchors.get(p.anchor);
            const stats = [a?.hp ?? 999, a?.atk ?? 999, p.site.ring ?? 9];
            return content.rules.fe?.board?.entry ? [p.group?.[1] ?? 1, p.site.ring ?? 9, ...stats] : stats;
        };
        const cmp = (a, b) => { const x = body(a), y = body(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
        const sorted = [...easy].sort(cmp);
        const ties = sorted.filter((o) => cmp(o, sorted[0]) === 0);
        if (ties.length) chosen.push({ ...ties[Math.floor(z('start') * ties.length)], start: true });
    }
    // 2. one Dungeon slot, including notices still hanging from a previous day
    if (chosen.length < want && !hanging.some(dungeon)) {
        const jobs = pool.filter((o) => dungeon(o) && free(o));
        if (jobs.length) chosen.push(draw(jobs, z('dungeon')));
    }
    // 3. one contract without a fight where the pool has one, unless a notice still hanging is one (AP-06)
    const calm = (q) => !(q.parts || q.objectives || []).some((p) => blockOf(p.block)?.combat);
    if (chosen.length < want && !hanging.some((q) => q.objectives?.length && calm(q))) {
        let jobs = diverse(pool.filter((o) => calm(o) && free(o)));
        // A live catch already fulfils the non-combat seat. Use the nearest available
        // travel ring, then the normal weighted draw. Keep the calm fallback when none fit.
        if (content.rules.fe?.board?.entry === 3 && chosen.some(o => o.start)) {
            const catches = jobs.filter(o => o.family === 'capture' && o.level <= 4);
            if (catches.length) {
                const nearest = Math.min(...catches.map(o => o.parts[0].site.ring));
                jobs = catches.filter(o => o.parts[0].site.ring === nearest);
            }
        }
        if (jobs.length) chosen.push({ ...draw(jobs, z('calm')), calm: true });
    }
    // Optional live catch or drive beside the introductory hunt. Respect the calm and Dungeon seats.
    if (content.rules.fe?.board?.entry === 2 && chosen.some(o => o.start) && chosen.length < want) {
        const field = o => (o.family === 'capture' || o.family === 'drive') && o.level <= 4;
        const jobs = pool.filter(o => field(o) && free(o));
        if (jobs.length && !chosen.some(field)) chosen.push(draw(jobs, z('field')));
    }
    // 4. weighted draws up to the size
    let rest = pool.filter((o) => !dungeon(o));
    for (let i = 0; chosen.length < want; i++) {
        rest = rest.filter(free);
        if (!rest.length) break;
        chosen.push(draw(diverse(rest), z('draw', i)));
    }
    // 5. a further combat contract besides the Dungeon job, never in place of the contract of 3
    if (!chosen.some(fight) && !hanging.some((q) => !dungeon(q) && q.objectives?.some((o) => blockOf(o.block)?.combat))) {
        const alt = diverse(pool.filter((o) => fight(o) && free(o))).sort((a, b) => b.level - a.level || (a.keys[0] < b.keys[0] ? -1 : 1))[0];
        const swap = [...chosen].reverse().find((o) => !o.combat && !o.calm);
        if (alt && swap) chosen.splice(chosen.indexOf(swap), 1, alt);
        else if (alt && chosen.length < want) chosen.push(alt);
    }
    return { offers: chosen, pool: pool.length, refused, ms: performance.now() - t0 };
}

// ------------------------------------------------------------------------------------------------ booking
/** The id of a new contract from its title, free in the store and in this booking. */
export function contractId(s, title, taken = []) {
    const base = `quest.${slug(title) || 'contract'}`;
    let id = base;
    for (let n = 2; s.quests[id] || taken.includes(id); n++) id = `${base}_${n}`;
    return id;
}

/**
 * The places an offer binds, made once each (place.created; known 'unknown': the Guild's notice makes them known when it
 * is read, known.js boardPlaceEvents). booked: the places this booking made or changed, as it leaves them (its events
 * may be applied after the whole board).
 */
function placesOf(s, emit, booked) {
    const get = (id) => booked.get(id) || s.places[id];
    const free = (base) => { let id = base; for (let k = 2; s.places[id] || booked.has(id); k++) id = `${base}_${k}`; return id; };
    const ofAtlas = (row, parent, kind) => {
        const have = placeOfAtlas(s, row.id) || [...booked.values()].find((p) => p.atlas === row.id)?.id;
        if (have) return have;
        const id = free(`${parent.startsWith('realm.') ? 'loc' : parent}.${slug(row.name) || 'place'}`);
        const place = { id, name: row.name, kind, parent, realm: get(parent)?.realm ?? null, tags: [], atlas: row.id, known: 'unknown', reports: [], by: 'guild', created: { turn: s.turn, minute: s.clock.minute } };
        emit({ t: 'place.created', d: { place } });
        booked.set(id, place);
        return id;
    };
    const area = (a) => a.place || ofAtlas(atlasPlaces.get(a.atlas), a.realm, 'region');
    const site = (x, areaId) => {
        if (x.place) return x.place;
        const row = atlasPlaces.get(x.atlas);
        if (row.type === 'wild') return ofAtlas(row, areaId, 'wilderness');
        return ofAtlas(row, ofAtlas(atlasPlaces.get(row.up), areaId, 'wilderness'), 'site');
    };
    return { get, area, site };
}

/**
 * Book one chosen offer as a contract v2 (quest.created, status listed) with the places, population and anchors it binds.
 * The terms and the reward are fixed here (settle); nothing of them is read again from a text.
 * @returns {{id: string}|{error: string}}
 */
export function bookOffer(s, content, need, o, id, publish, stock = new Map()) {
    const bad = partsWhy(o.parts, o.partial, o.fullPaths) || predecessorWhy(s, need, o);
    if (bad) return { error: bad };
    // A block may refuse after an earlier part prepared a place or anchor. Publish only a complete contract.
    const pending = [], booked = new Map(stock);
    const emit = (event) => pending.push(event);
    const pl = placesOf(s, emit, booked);
    const objectives = [], anchors = {}, anchor_terms = {}, extra = {};
    // the booking context a block's book(b, part) writes into (./blocks.js)
    const placeOf = {}; // the place of each anchor this booking made (blocks.js RECOVER finish)
    const b = { s, content, id, pl, emit, booked, anchors, anchor_terms, extra, placeOf,
        /** A free anchor key of this contract: base, else base2, base3 … (a block may stand twice). */
        key(base) { let k = base; for (let n = 2; anchors[k] !== undefined; n++) k = `${base}${n}`; return k; },
        // an objective of the part being booked, with the part's time window (objectives.js; terms fixed here)
        add(fields) { const oid = `o${objectives.length + 1}`; objectives.push({ id: oid, ...fields, ...(b.part?.window ? { window: { end: b.part.window.end, judge: b.part.window.judge } } : {}), status: 'open' }); return oid; },
        anchor(key, rec, terms) {
            const record = { id: questAnchorId(id, key), kind: rec.kind, origin: 'guild', owner: { kind: 'quest', quest: id, key }, place: rec.place, ...(rec.spec ? { spec: rec.spec } : {}) };
            const r = establishAnchorEvents({ ...s, places: { ...s.places, ...Object.fromEntries(booked) } }, record, { by: 'guild' });
            if (r.error) return { error: r.error };
            r.events.forEach(emit);
            anchors[key] = r.id;
            anchor_terms[key] = terms;
            placeOf[key] = rec.place;
            return r.id;
        } };
    for (const p of o.parts) {
        const block = blockOf(p.block);
        if (!block) return { error: `no block ${p.block}` };
        b.part = p;
        const before = objectives.length;
        const r = block.book(b, p);
        if (r?.error) return { error: r.error };
        if (objectives.length !== before + 1 || objectives[before].block !== p.block) return { error: `${p.block} must book its own objective once` };
    }
    for (const bid of new Set(o.parts.map((p) => p.block))) blockOf(bid).finish?.(b);
    const reward = contractReward(content, o, s);
    const partial = o.partial ? { name: String(o.partial.name).slice(0, 80), needs: o.partial.needs.map((i) => objectives[i]?.id).filter(Boolean), share: PARTIAL_SHARE } : null;
    // how long the notice hangs: rules guild.board.hold_days, at most until the level it names renews (Fachplan §4.4)
    const hold = content.rules.guild.board?.hold_days?.[need.rank] ?? 3;
    const x = extra.dungeon ? livingOf(s, extra.dungeon) : null;
    const renews = x ? Math.floor((x.cycle_start + x.reset_min) / 1440) + 1 : Infinity;
    const until = Math.max(need.day, Math.min(need.day + hold - 1, renews - 1));
    const paths = o.fullPaths?.map(p => ({ key: p.key, needs: p.needs.map(i => objectives[i].id) }));
    if (o.crossing) {
        const { site, obstacle, escort } = o.crossing;
        const rock = objectives[obstacle], escortGoal = objectives[escort];
        const hall = hallOfSettlement(s, need.branch);
        if (!paths || rock?.block !== 'DISABLE' || escortGoal?.block !== 'BRING' || !hall ||
            escortGoal.from !== hall || escortGoal.to !== rock.site || pl.get(rock.site)?.atlas !== site)
            return { error: 'invalid crossing' };
        // Plan against the provisional places, without publishing them or making them known.
        const view = { ...s, scene: {}, places: { ...s.places, ...Object.fromEntries(booked),
            [rock.site]: { ...pl.get(rock.site), known: 'reported' } } };
        const leg = travelPlan(view, content, hall, rock.site)?.legs.find(l => l.kind === 'wild' && l.km > 0);
        if (!leg) return o.fallback ? bookOffer(s, content, need, { ...o.fallback, family: o.family }, id, publish, stock)
            : { error: 'no measured detour' };
        // Remove the atlas detour factor only. Keep the terrain and town approach.
        const km = leg.km / 1.3;
        const minutes = Math.max(10, Math.min(leg.minutes - 5, 5 * Math.round(12 * km / 3)));
        extra.passage = { source: id, requiresDisabled: rock.feature, ends: [need.branch, rock.site],
            atlas: site, minutes, km, via: rock.what, detour: leg.minutes };
    }
    const goal = objectives.filter((g) => !g.searchOnly).map((g) => blockOf(g.block).result(g));
    const quest = {
        id, title: String(o.frame?.title || 'Guild contract').slice(0, 80), kind: 'guild_contract', client: String(o.frame?.client || '').slice(0, 80) || null, giver: null,
        rank: need.rank, level: o.level, qtype: o.qtype, payout_gold: reward.pay_gold, reward: `${reward.pay_gold} gold`,
        task: o.frame?.why ? String(o.frame.why).slice(0, 240) : null, desired_end_state: cap(paths ? paths.map(p => p.needs.map(k => goal[objectives.findIndex(g => g.id === k)]).join(' + ')).join(' OR ') : goal.join('; ')).slice(0, 240),
        terms_v: TERMS_V, family: o.family, anchors, anchor_terms, objectives,
        ...(paths ? { paths } : {}),
        tiers: { full: paths?.map(p => p.needs) || [objectives.map((g) => g.id)], partial }, settle: settleFor(reward, partial), ...extra, proof: [],
        source: { board: hallOfSettlement(s, need.branch) || `${need.branch}.guild_hall`, branch: need.branch, listed: { turn: s.turn, minute: s.clock.minute, day: need.day, until },
            profile: BOARD_PROFILE, family: o.family, ...(o.predecessor ? { predecessor: o.predecessor } : {}), ...(o.start ? { start: true } : {}) },
        schedule: { starts_at: null, deadline: null }, status: 'listed', taker: null, history: [{ turn: s.turn, minute: s.clock.minute, status: 'listed' }],
        details: [], notes: [],
    };
    pending.forEach(publish);
    for (const [key, place] of booked) stock.set(key, place);
    publish({ t: 'quest.created', d: { quest } });
    return { id };
}
