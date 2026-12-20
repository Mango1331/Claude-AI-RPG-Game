// .318 Munition und Köcher. One module for the ammunition of the gear market and the quiver that holds it at hand.
//
// - An arrow is a consumable piece of the gear market (content gear.json ammunition): base, Rank, quality and at most one
//   effect decide its price, its bonus damage and its name, as with all gear. The common F-Rank arrow is the content
//   template standard_arrow (1 gold, +0); every other arrow is a world object with its profile (kind 'ammo').
// - A SORT is one kind of arrow: the template id for the plain arrow ("standard_arrow"), else the ware key of its profile
//   ("ammo:arrow:e:fine:frost"). Identical profiles are one sort (one stack); different ones stay apart.
// - The quiver (slot quiver, a piece of gear) holds the arrows at hand: its load, per sort, never more than its capacity
//   and never more than he carries. The rest is his reserve (pouch). Only the load is at hand in a fight.
// - Everything a fight or the world books goes through events (ammo.loaded, ammo.conjured, ammo.recoverable,
//   ammo.recovered); a reload or a swipe replays them and draws nothing again.
import { hash32, slug, normText } from '../util.js';
import { rankIndex } from '../derived.js';
import { gearRoll } from '../gear.js';
import { gearOf, wareKey, freeObjectId } from './items.js';

export const ammoTable = (content) => content?.gear?.ammunition || null;
const order = (content) => content?.rules?.ranks?.order || ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
const R = (content, rank) => Math.max(0, rankIndex(rank || 'F', content));
/** The scale of a Rank for sizes (bonus, effect, capacity): 1 + 0.75 R, as the gear's (rank_scaling). */
const rf = (content, rank) => 1 + (content.gear?.rank_scaling?.per_rank_index ?? 0.75) * R(content, rank);
/** The scale of a Rank for prices: the market's factor (F 1, E 2.5), above it (1 + 0.75 R)^2 as the gear's value. */
const pf = (content, rank) => content.gear?.instances?.market_factors?.[rank] ?? rf(content, rank) ** 2;
const tiers = (content) => (content.gear?.instances?.quality || []).map((q) => q.tier);
const draw = (key) => parseInt(hash32(key), 16) / 0x100000000;

// ------------------------------------------------------------------------------------------------ arrows
/** The plain arrow of a base: its content template ("standard_arrow"), or null. */
export const plainSort = (content, base = 'arrow') => ammoTable(content)?.bases?.[base]?.template || 'standard_arrow';

/** An effect of the ammunition table by id. */
export const arrowEffect = (content, id) => (ammoTable(content)?.effects || []).find((e) => e.id === id) || null;

/** The size of an arrow effect at a Rank: DEF points (pierce, frost) by the Rank's scale; a percentage by steps, capped. */
export function effectSize(content, fx, rank) {
    if (!fx) return 0;
    if (fx.kind === 'incoming_damage') return Math.min(fx.cap ?? 25, fx.value + (fx.per_rank ?? 0) * R(content, rank));
    return Math.max(1, Math.round(fx.value * rf(content, rank)));
}

/**
 * The profile of an arrow: {kind:'ammo', base, family, title, rank, quality, bonus, effect, effect_value, conjured,
 * value_gold}; null for the plain arrow (the template) and for what the table does not know (an unreleased base, an
 * unknown Rank, quality or effect). value_gold is the guide price of one arrow.
 */
export function ammoProfile(content, { base = 'arrow', rank = 'F', quality = 'common', effect = null, conjured = false } = {}) {
    const a = ammoTable(content), b = a?.bases?.[base];
    if (!b || b.released === false || rankIndex(rank, content) < 0 || !tiers(content).includes(quality)) return null;
    const fx = effect ? arrowEffect(content, effect) : null;
    if (effect && !fx) return null;
    if (rank === 'F' && quality === 'common' && !fx && !conjured && b.template) return null;
    const bonus = Math.round((a.bonus?.[quality] ?? 0) * rf(content, rank)) + (a.rank_bonus ?? 0) * R(content, rank);
    const value_gold = Math.max(1, Math.round((a.price?.[quality] ?? 1) * pf(content, rank) * (fx ? 1 + (a.effect_price ?? 0) : 1)));
    return { kind: 'ammo', base, family: b.family, title: b.title, rank, quality, bonus, effect: fx?.id ?? null,
        ...(fx ? { effect_value: effectSize(content, fx, rank) } : {}), ...(conjured ? { conjured: true } : {}), value_gold };
}

/** "fine E-Rank Frost Arrow", "fine C-Rank Arrow (conjured)"; the plain arrow by its template's name. */
export function ammoName(content, p) {
    if (!p) return content.items.get(plainSort(content))?.name || 'Standard Arrow';
    const fx = p.effect ? arrowEffect(content, p.effect)?.name || p.effect : null;
    return `${p.quality} ${p.rank}-Rank ${fx ? fx + ' ' : ''}${p.title}${p.conjured ? ' (conjured)' : ''}`;
}

/** The sort of a profile or template: the template id, else the ware key of the profile (conjured ones apart). */
export function sortOf(content, p) {
    if (!p) return plainSort(content);
    if (typeof p === 'string') return p;
    return wareKey(content, p);
}

/** The profile a sort names (its key read back by the table), or null for the plain arrow and unknown keys. */
export function sortProfile(content, key) {
    if (typeof key !== 'string' || !key.startsWith('ammo:')) return null;
    // the ware key joins its marks with "+", which its key part writes as "_" (items.js wareKey)
    const [, base, rank, quality, fx = ''] = key.split(':');
    const marks = fx ? fx.split(/[+_]/) : [];
    const effect = marks.filter((m) => m !== 'conjured').join('_') || null;
    const r = order(content).find((x) => x.toLowerCase() === rank) || rank?.toUpperCase();
    return ammoProfile(content, { base, rank: r, quality, effect, conjured: marks.includes('conjured') });
}

/** The ammunition sort of a world object or null (no ammunition): a profiled arrow, or a thing of an ammo template. */
export function objectSort(content, o) {
    if (!o) return null;
    if (o.profile?.kind === 'ammo') return sortOf(content, o.profile);
    if (o.profile?.kind) return null;
    const tpl = gearOf(content, o.template || o.name);
    return tpl?.slot === 'ammo' ? tpl.id : null;
}

/** What one sort is, for a card and a fight: name, bonus, effect and its size, family, value, conjured. */
export function sortInfo(content, key, profile = undefined) {
    const p = profile === undefined ? sortProfile(content, key) : profile;
    const tpl = p ? null : content.items.get(key);
    const fx = p?.effect ? arrowEffect(content, p.effect) : null;
    return { key, name: ammoName(content, p), rank: p?.rank || 'F', quality: p?.quality || 'common', bonus: p?.bonus || 0,
        effect: fx ? { id: fx.id, name: fx.name, kind: fx.kind, value: p.effect_value ?? effectSize(content, fx, p.rank), spent_on_hit: !!fx.spent_on_hit } : null,
        family: p?.family || tpl?.family || 'bow', value_gold: p?.value_gold ?? 1, conjured: !!p?.conjured, special: !!(p && (p.effect || p.bonus > 0)) };
}

/** The effect line of a sort: "+2 damage · Frost: DEF −2". */
export function sortText(info) {
    const fx = info.effect;
    const line = fx ? `${fx.name}: ${fx.kind === 'pierce' ? `ignores ${fx.value} DEF` : fx.kind === 'temp_def' ? `target DEF −${fx.value} through your next turn` : `target takes +${fx.value}% damage through your next turn`}` : null;
    return [info.bonus ? `+${info.bonus} damage` : '+0', line, info.conjured && 'conjured · not for sale'].filter(Boolean).join(' · ');
}

/** A shot's arrows for the logs: "2 arrows", "1 × fine F-Rank Frost Arrow (+1)", "… · 1 kept by the quiver". */
export function shotText(a) {
    if (!a) return '';
    const n = a.used || 0;
    const what = a.name ? `${n} × ${a.name}${a.bonus ? ` (+${a.bonus})` : ''}` : `${n} arrow${n === 1 ? '' : 's'}`;
    return what + (a.kept ? ` · ${a.kept} kept by the quiver` : '');
}

/**
 * CP318-04 (.319): an arrow or a quiver by its name, as the shared profile path reads every other piece (items.js
 * itemProfile: an offer the story makes, a thing it establishes, a find): its Rank (named, else F), its quality word and
 * an effect only where the engine's own name for it stands and its quality can carry one (superior, exceptional; a
 * quiver's from its Rank on). Never conjured. The plain F arrow stays its template (undefined: the old path); a name
 * that is no arrow or quiver is undefined too.
 */
export function ammoFromName(content, name, { rank = 'F', quality = 'common' } = {}) {
    const a = ammoTable(content);
    if (!a || typeof name !== 'string') return undefined;
    const said = normText(name.replace(/\([^)]*\)/g, ' ')).replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const ends = (word) => new RegExp(`\\b${word}s?$`).test(said);
    const canFx = (a.effect_chance?.[quality] || 0) > 0;
    const has = (n) => new RegExp(`\\b${normText(n).replace(/[^a-z' ]+/g, ' ').trim()}\\b`).test(said);
    if (ends('quiver')) {
        // G319-02: quiverName writes the effect in a closing parenthesis. Read that exact canonical name too,
        // never arbitrary parenthetical prose; the existing quality and Rank limits still apply.
        const suffix = normText(name.match(/\(([^()]*)\)\s*$/)?.[1]);
        const fx = canFx ? (a.quiver?.effects || []).find((e) => (has(e.name) || suffix === normText(e.name)) && (!e.min_rank || rankIndex(rank, content) >= rankIndex(e.min_rank, content))) : null;
        return quiverProfile(content, { rank, quality, effect: fx?.id || null }) || undefined;
    }
    const base = Object.entries(a.bases || {}).find(([, b]) => b.released !== false && (b.words || []).some((w) => ends(w)))?.[0];
    if (!base) return undefined;
    const fx = canFx ? (a.effects || []).find((e) => has(e.name)) : null;
    return ammoProfile(content, { base, rank, quality, effect: fx?.id || null }) || undefined;
}

// ------------------------------------------------------------------------------------------------ what he carries
/**
 * The sorts a holder carries: Map key → {key, units, profile|null, stacks:[ids]}: the sheet's template units and every
 * world object of ammunition he holds, each unit once.
 */
export function carriedSorts(s, content, holder) {
    const out = new Map();
    const add = (key, units, profile, id = null) => {
        const have = out.get(key) || { key, units: 0, profile: profile ?? null, stacks: [] };
        have.units += units;
        if (id) have.stacks.push(id);
        out.set(key, have);
    };
    for (const [item, qty] of Object.entries(s.entities?.[holder]?.sheet?.inventory || {}))
        if (content.items.get(item)?.slot === 'ammo' && qty > 0) add(item, qty, null);
    for (const o of Object.values(s.objects || {}).sort((a, b) => (a.id < b.id ? -1 : 1))) {
        if (o.holder?.entity !== holder || !((o.qty ?? 1) > 0)) continue;
        const key = objectSort(content, o);
        if (key) add(key, o.qty ?? 1, o.profile?.kind === 'ammo' ? o.profile : null, o.id);
    }
    return out;
}

// ------------------------------------------------------------------------------------------------ quivers
const Q = (content) => ammoTable(content)?.quiver || {};
const quiverFx = (content, id) => (Q(content).effects || []).find((e) => e.id === id) || null;

/** The profile of a quiver: kind gear, slot quiver, its capacity and at most one effect (a definition of the table). */
export function quiverProfile(content, { rank = 'F', quality = 'common', effect = null } = {}) {
    const q = Q(content);
    if (!q.capacity || rankIndex(rank, content) < 0 || !tiers(content).includes(quality)) return null;
    const fx = effect ? quiverFx(content, effect) : null;
    const capacity = (q.capacity[quality] ?? q.capacity.common) + (q.per_rank ?? 0) * R(content, rank);
    const value_gold = Math.max(1, Math.round((q.price?.[quality] ?? 20) * pf(content, rank) * (fx ? 1 + (q.effect_price ?? 0) : 1)));
    return { kind: 'gear', base: 'quiver', title: q.title || 'Quiver', rank, quality, slot: 'quiver', family: null, atk: 0, matk: 0, def: 0, mdef: 0,
        capacity, effects: fx ? [structuredClone(fx)] : [], value_gold };
}

/**
 * A quiver for a place in the world (a shop's piece, a find): its effect drawn once by position (superior 25 %,
 * exceptional always: equipment_effects.chance), from the effects its Rank allows. Deterministic, never the dice.
 */
export function mintQuiver(content, s, { rank = 'F', quality = 'common' }, { kind, key }) {
    const chance = content.gear?.equipment_effects?.chance?.[quality] || 0;
    const pool = (Q(content).effects || []).filter((e) => !e.min_rank || R(content, rank) >= R(content, e.min_rank)).map((e) => e.id).sort();
    const id = [s?.rng?.seed, kind, key];
    const effect = pool.length && gearRoll(...id, 'quiver.presence.v1') < chance ? pool[Math.floor(gearRoll(...id, 'quiver.pick.v1') * pool.length)] : null;
    return quiverProfile(content, { rank, quality, effect });
}

/** The profile behind what fills a quiver slot (a template id or a piece worn), or null. */
export function quiverOfPiece(content, piece) {
    if (!piece) return null;
    if (typeof piece === 'string') {
        const tpl = content.items.get(piece);
        if (tpl?.slot !== 'quiver') return null;
        return { kind: 'gear', base: tpl.id, title: tpl.name, rank: tpl.rank || 'F', quality: 'common', slot: 'quiver', capacity: tpl.capacity ?? Q(content).capacity?.common ?? 20, effects: [] };
    }
    if (piece.profile?.slot === 'quiver') return piece.profile;
    return piece.slot === 'quiver' ? { kind: 'gear', base: 'quiver', title: piece.name, rank: piece.rank || 'F', quality: 'common', slot: 'quiver', capacity: piece.capacity ?? Q(content).capacity?.common ?? 20, effects: [] } : null;
}

/** "superior F-Rank Quiver (Deep Quiver)": a quiver's name by its profile, its effect beside it. */
export function quiverName(content, p) {
    const fx = p?.effects?.[0]?.name;
    return `${p.quality} ${p.rank}-Rank ${p.title || Q(content).title || 'Quiver'}${fx ? ` (${fx})` : ''}`;
}

/** The values a quiver's effect of one kind gives at its Rank (several entries add up). */
export function quiverEffect(content, p, kind) {
    const all = (p?.effects || []).flatMap((d) => (d.effects || []).filter((e) => e.kind === kind).map((e) => ({ ...e, name: d.name })));
    return all.map((e) => ({ ...e, size: e.kind === 'ammo_bonus' ? Math.max(1, Math.round(e.value * rf(content, p.rank)))
        : e.kind === 'conjure' ? 1 : Math.min(e.cap ?? Infinity, e.value + (e.per_rank ?? 0) * R(content, p.rank)) }));
}

/** The capacity of a quiver (its own, and its effect's); without a quiver, what an archer holds loose at hand. */
export function quiverCapacity(content, p) {
    if (!p) return Q(content).loose ?? 5;
    return (p.capacity ?? Q(content).capacity?.common ?? 20) + quiverEffect(content, p, 'capacity').reduce((n, e) => n + e.size, 0);
}

/** "Capacity 25 · Deep Quiver: +10 capacity". */
export function quiverText(content, p) {
    if (!p) return '';
    const fx = (p.effects || []).map((d) => {
        const e = d.effects?.[0];
        const [x] = quiverEffect(content, { ...p, effects: [d] }, e?.kind);
        const what = e?.kind === 'capacity' ? `+${x.size} capacity` : e?.kind === 'conserve' ? `${x.size}% chance an arrow is not used up`
            : e?.kind === 'ammo_bonus' ? `+${x.size} damage with ${arrowEffect(content, e.effect)?.name || e.effect} arrows` : e?.kind === 'conjure' ? `makes a fine arrow each hour while there is room` : '';
        return `${d.name}${what ? ': ' + what : ''}`;
    });
    return [`Capacity ${quiverCapacity(content, p)}`, ...fx].join(' · ');
}

/**
 * The quiver of a holder now: {piece, profile, capacity, load:{sort:n}, total, free, reserve:{sort:n}, active, sorts}.
 * The load is what his last booking put in it (ammo.loaded), never more than he carries and never more than its
 * capacity (the active sort first); without a booking (a campaign of before .318, a person) his plain arrows, up to
 * its capacity. Null for one without a sheet.
 */
export function quiverOf(s, content, holder = 'pc') {
    const sheet = s.entities?.[holder]?.sheet;
    if (!sheet) return null;
    const piece = sheet.equipment?.quiver || null;
    const profile = quiverOfPiece(content, piece);
    const capacity = quiverCapacity(content, profile);
    const sorts = carriedSorts(s, content, holder);
    const held = (k) => sorts.get(k)?.units || 0;
    const stored = sheet.quiver || null;
    const want = stored?.load ? { ...stored.load } : { [plainSort(content)]: held(plainSort(content)) };
    const active = stored?.active && held(stored.active) ? stored.active : null;
    const keys = [...(active && want[active] ? [active] : []), ...Object.keys(want).filter((k) => k !== active)];
    const load = {};
    let total = 0;
    for (const k of keys) {
        const n = Math.min(want[k] || 0, held(k), capacity - total);
        if (n > 0) { load[k] = n; total += n; }
    }
    const reserve = {};
    for (const [k, v] of sorts) if (v.units - (load[k] || 0) > 0) reserve[k] = v.units - (load[k] || 0);
    return { piece, profile, capacity, load, total, free: capacity - total, reserve, active: stored?.active ?? null, sorts };
}

/**
 * The quiver as the inventory and the workshop show it: {name, line, capacity, total, free, rows:[{key, name, text,
 * load, reserve, active, special}], fill, gather, lying:[{name, qty}]}; null for one who neither wears a quiver nor
 * carries an arrow. `fill`: a top-up would move arrows; `gather`: arrows of the last fight lie here.
 */
export function quiverView(s, content) {
    const q = quiverOf(s, content, 'pc');
    if (!q || (!q.profile && !q.sorts.size)) return null;
    const rows = [...q.sorts.keys()].map((key) => {
        const i = sortInfo(content, key, q.sorts.get(key)?.profile);
        return { key, name: i.name, text: sortText(i), load: q.load[key] || 0, reserve: q.reserve[key] || 0, active: key === q.active, special: i.special };
    }).sort((a, b) => b.load - a.load || (a.name < b.name ? -1 : 1));
    const lying = arrowsHere(s);
    return { name: q.profile ? q.piece?.name || q.profile.title : null, line: q.profile ? quiverText(content, q.profile) : `No quiver: ${q.capacity} arrows loose at hand`,
        capacity: q.capacity, total: q.total, free: q.free, rows, fill: fillPlan(content, q).moved.length > 0,
        lying: lying.map((a) => ({ name: a.name, qty: a.qty })), gather: lying.reduce((n, a) => n + (a.qty || 0), 0) };
}

/** The booking of a quiver's new load (and the sort he shoots by choice), when it differs from what stands. */
export function loadEvent(s, content, holder, load, active) {
    const clean = Object.fromEntries(Object.entries(load || {}).filter(([, n]) => Number.isSafeInteger(n) && n > 0).sort(([a], [b]) => (a < b ? -1 : 1)));
    const stored = s.entities?.[holder]?.sheet?.quiver || null;
    const same = stored && JSON.stringify(stored.load || {}) === JSON.stringify(clean) && (stored.active ?? null) === (active ?? null);
    return same ? null : { t: 'ammo.loaded', d: { id: holder, load: clean, active: active ?? null } };
}

/**
 * Fill the quiver from the reserve: one sort (key, up to n), or a top-up: the sort he shoots, then the sorts already in
 * it, then the plain arrow. A special arrow he has not put in the quiver himself is never filled in by itself.
 * @returns {{load, moved:[{key, n}]}}
 */
export function fillPlan(content, q, { key = null, n = null } = {}) {
    const load = { ...q.load };
    const moved = [];
    let free = q.free;
    const take = (k, cap = Infinity) => {
        const m = Math.min(free, q.reserve[k] || 0, cap);
        if (m > 0) { load[k] = (load[k] || 0) + m; free -= m; moved.push({ key: k, n: m }); q = { ...q, reserve: { ...q.reserve, [k]: q.reserve[k] - m } }; }
    };
    if (key) take(key, Number.isSafeInteger(n) && n > 0 ? n : Infinity);
    else {
        const first = [q.active, ...Object.keys(q.load).sort((a, b) => q.load[b] - q.load[a]), plainSort(content)].filter(Boolean);
        for (const k of [...new Set(first)]) take(k);
    }
    return { load, moved };
}

// ------------------------------------------------------------------------------------------------ in a fight
/** The quiver at hand of a combatant (PC): its load, its reserve, its capacity and what each sort is. */
export function combatAmmo(s, content, holder) {
    const q = quiverOf(s, content, holder);
    if (!q) return null;
    const info = {};
    for (const [k, v] of q.sorts) info[k] = sortInfo(content, k, v.profile);
    return { ammo: { ...q.load }, reserve: { ...q.reserve }, capacity: q.capacity, active: q.active, arrows: info,
        quiver: q.profile ? { conserve: quiverEffect(content, q.profile, 'conserve').reduce((n, e) => n + e.size, 0),
            bonus: quiverEffect(content, q.profile, 'ammo_bonus').map((e) => ({ effect: e.effect, value: e.size })) } : null };
}

/**
 * The sort a shot takes: the one he names, else the one he shoots by choice, else the plain arrow; a person who has no
 * plain arrow takes the cheapest he has. Alaric never fires a special arrow he did not choose.
 * @returns {{key}|{illegal}}
 */
export function pickSort(content, c, skill, wanted = null, { pc = false } = {}) {
    const have = (k) => c.current.ammo?.[k] || 0;
    const qty = skill.ammo.qty;
    const named = (k) => c.current.arrows?.[k]?.name || sortInfo(content, k).name;
    if (wanted) return have(wanted) >= qty ? { key: wanted } : { illegal: `${c.name} has ${have(wanted)} ${named(wanted)} at hand; ${skill.name} needs ${qty}` };
    const active = c.current.ammo_active;
    if (active && have(active) >= qty) return { key: active };
    const plain = plainSort(content);
    if (have(plain) >= qty) return { key: plain };
    const left = Object.keys(c.current.ammo || {}).filter((k) => have(k) >= qty);
    if (!pc && left.length) return { key: left.sort((a, b) => (c.current.arrows?.[a]?.value_gold ?? 1) - (c.current.arrows?.[b]?.value_gold ?? 1) || (a < b ? -1 : 1))[0] };
    if (pc && left.length) return { illegal: `Only special arrows are left in the quiver (${left.map(named).join(', ')}); choose which ${c.name} shoots` };
    const total = Object.values(c.current.ammo || {}).reduce((n, x) => n + x, 0);
    return { illegal: `${c.name} has ${total} arrow(s)${Object.keys(c.current.reserve || {}).length ? ' in the quiver' : ''}; ${skill.name} needs ${qty}` };
}

/** The bonus damage of a sort as shot by a combatant (its own, and his quiver's for its effect). */
export function shotBonus(content, c, key) {
    const info = c.current.arrows?.[key] || sortInfo(content, key);
    const extra = (c.current.quiver?.bonus || []).filter((b) => b.effect === info.effect?.id).reduce((n, b) => n + b.value, 0);
    return { info, bonus: (info.bonus || 0) + extra };
}

/**
 * The arrow row of a bow attack: the sorts in the PC's quiver now (in a fight his combatant's, else his quiver's),
 * each [{key, name, n, bonus, text, on}]; `on` is the sort a shot takes unless he picks another (pickSort's rule: his
 * choice, else the plain arrow). Empty without arrows at hand.
 */
export function arrowChoices(s, content, wanted = null) {
    const cur = s.encounter?.combatants?.pc?.current;
    const snap = cur?.ammo ? { ammo: cur.ammo, active: cur.ammo_active, arrows: cur.arrows || {}, quiver: cur.quiver || null } : combatAmmo(s, content, 'pc');
    if (!snap) return [];
    const c = { current: { ...snap, ammo_active: snap.active } };
    const keys = Object.keys(snap.ammo || {}).filter((k) => snap.ammo[k] > 0);
    const plain = plainSort(content);
    const on = wanted && keys.includes(wanted) ? wanted : snap.active && keys.includes(snap.active) ? snap.active : keys.includes(plain) ? plain : null;
    return keys.sort((a, b) => (a === plain ? -1 : b === plain ? 1 : 0) || (snap.arrows[a]?.value_gold ?? 1) - (snap.arrows[b]?.value_gold ?? 1) || (a < b ? -1 : 1))
        .map((key) => {
            const { info, bonus } = shotBonus(content, c, key);
            return { key, name: info.name, n: snap.ammo[key], bonus, text: sortText({ ...info, bonus }), on: key === on };
        });
}

/** How many of n arrows shot a quiver's thrift keeps (each drawn once by the shot's position). */
export function kept(c, n, key) {
    const pct = c.current.quiver?.conserve || 0;
    if (!pct) return 0;
    let k = 0;
    for (let i = 0; i < n; i++) if (draw(`${key}|${i}`) * 100 < pct) k++;
    return k;
}

// ------------------------------------------------------------------------------------------------ arrow recovery
const words = (t) => ` ${normText(String(t || '')).replace(/[^a-z0-9]+/g, ' ').trim()} `;

/** The factor the place of a fight gives recovery (water, a chasm, a forest), by its words. */
export function terrainFactor(s, content, at) {
    const place = s.places?.[at];
    const text = words([place?.name, place?.kind, place?.sub, ...(place?.tags || []), place?.description].filter(Boolean).join(' '));
    for (const t of ammoTable(content)?.recovery?.terrain || []) if (t.words.some((w) => text.includes(` ${w} `))) return t.factor;
    return 1;
}

/** The chance one arrow comes back: its quality and Rank, its effect, whether it struck, the place. */
export function recoverChance(content, info, { hit, terrain = 1 }) {
    const r = ammoTable(content)?.recovery || {};
    const fx = info.effect ? arrowEffect(content, info.effect.id) : null;
    const base = (r.quality?.[info.quality] ?? 0.5) + (r.per_rank ?? 0) * R(content, info.rank);
    return Math.max(0, Math.min(r.max ?? 0.9, base * (fx?.recover ?? 1) * (hit ? 1 : r.miss ?? 0.75) * terrain));
}

// every shot of his in this fight (enc.shots, kept whole; a fight of before .318 by its log)
const shotsOf = (enc) => enc?.shots || (enc?.log || []).filter((r) => r.actor === 'pc' && r.ammo?.used).map((r) => ({ item: r.ammo.item, used: r.ammo.used, hits: (r.strikes || []).length, round: r.round, info: r.ammo.info }));

/** U38-06 (.321): the arrows his shots used up in this fight (0 when he fled or fell: nothing is offered then). */
export function arrowsFired(enc) {
    const pc = enc?.combatants?.pc;
    if (!pc || pc.current.hp === 0 || pc.current.escaped) return 0;
    return shotsOf(enc).reduce((n, r) => n + (r.used || 0), 0);
}

/**
 * The arrows Alaric can gather after this ended fight, drawn once (hash of the fight, the shot, the arrow): every
 * arrow his shots used up, by the chance above. A magic effect spent on a hit does not come back (the plain arrow of its
 * Rank and quality does). Nothing when he fled or fell. Merged by sort: [{key, qty, profile|null, name}].
 */
export function recoverable(s, content, enc) {
    const pc = enc?.combatants?.pc;
    if (!pc || pc.current.hp === 0 || pc.current.escaped || !ammoTable(content)) return [];
    const terrain = terrainFactor(s, content, s.scene.at);
    const out = new Map();
    for (const [n, r] of shotsOf(enc).entries()) {
        const info = r.info || sortInfo(content, r.item);
        const hits = r.hits || 0;
        for (let i = 0; i < r.used; i++) {
            const hit = i < hits;
            if (draw(`${enc.id}|recover|${n}|${r.round}|${i}`) >= recoverChance(content, info, { hit, terrain })) continue;
            const spent = hit && info.effect?.spent_on_hit;
            const profile = spent ? ammoProfile(content, { base: 'arrow', rank: info.rank, quality: info.quality, conjured: info.conjured })
                : sortProfile(content, r.item);
            const key = sortOf(content, profile);
            const have = out.get(key) || { key, qty: 0, profile, name: ammoName(content, profile) };
            have.qty++;
            out.set(key, have);
        }
    }
    return [...out.values()].sort((a, b) => (a.key < b.key ? -1 : 1));
}

export function arrowsHere(s) {
    return s.arrows_lying?.at === s.scene?.at ? s.arrows_lying?.arrows || [] : [];
}

/** The events of gathering them all: into his quiver as far as it holds them, the rest into his pouch; once. */
export function recoverEvents(s, content, holder = 'pc') {
    const lying = s.arrows_lying;
    if (!arrowsHere(s).length) return null;
    const events = [];
    for (const a of lying.arrows) events.push(...gainEvents(s, content, holder, a.key, a.profile, a.qty, { how: 'recovered', encounter: lying.encounter }));
    const q = quiverOf(s, content, holder);
    const load = { ...q.load };
    let free = q.free;
    for (const a of lying.arrows) {
        const m = Math.min(free, a.qty);
        if (m > 0) { load[a.key] = (load[a.key] || 0) + m; free -= m; }
    }
    events.push({ t: 'ammo.loaded', d: { id: holder, load, active: q.active } });
    events.push({ t: 'ammo.recovered', d: { encounter: lying.encounter, arrows: lying.arrows.map((a) => ({ key: a.key, qty: a.qty })) } });
    return events;
}

/**
 * The events that give a holder n arrows of one sort: the plain arrow as the sheet's units, a profiled one onto a stack
 * of the same profile he holds, else as a new stack.
 */
export function gainEvents(s, content, holder, key, profile, n, source) {
    if (!(n > 0)) return [];
    if (!profile) return [{ t: 'item.changed', d: { id: holder, item: key, qty: n, why: source.how } }];
    const same = Object.values(s.objects || {}).find((o) => o.holder?.entity === holder && o.profile?.kind === 'ammo' && sortOf(content, o.profile) === key);
    if (same) return [{ t: 'object.added', d: { id: same.id, qty: n } }];
    const id = freeObjectId(s, `obj.ammo.${slug(key.replace(/[:+]/g, '_'))}`);
    return [{ t: 'object.created', d: { object: { id, name: ammoName(content, profile), kind: 'item', stack: true, qty: n, unit: null, holder: { entity: holder },
        marks: [], for_quests: [], use: 'consumable', profile, value_gold: profile.value_gold, source: { turn: s.turn, ...source } } } }];
}

// ------------------------------------------------------------------------------------------------ conjuring quivers
/**
 * A quiver that conjures (Everfull, from C-Rank): one fine arrow of its Rank per hour of the world's time while there is
 * room in it, booked by the engine as time has passed (living.js syncEvents), never in a fight. The hours are counted
 * from the last booking of this piece (ammo.conjured); a quiver newly worn starts counting then; a full quiver lets the
 * hours pass without banking them. Conjured arrows are marked: no merchant buys them.
 */
export function conjureEvents(s, content, holder = 'pc') {
    if (s.encounter) return [];
    const sheet = s.entities?.[holder]?.sheet;
    const piece = sheet?.equipment?.quiver;
    const p = quiverOfPiece(content, piece);
    const [c] = quiverEffect(content, p, 'conjure');
    if (!c) return [];
    const id = typeof piece === 'object' ? piece.object || piece.id || p.piece_id || 'quiver' : piece;
    const now = s.clock?.minute ?? 0;
    const mark = sheet.quiver?.conjured;
    if (!mark || mark.piece !== id) return [{ t: 'ammo.conjured', d: { id: holder, piece: id, at: now, qty: 0 } }];
    const step = 60 * (c.per_hours || 1);
    const hours = Math.floor((now - mark.at) / step);
    if (hours < 1) return [];
    const profile = ammoProfile(content, { base: 'arrow', rank: p.rank, quality: c.quality || 'fine', conjured: true });
    const key = sortOf(content, profile);
    const q = quiverOf(s, content, holder);
    const made = Math.min(hours, q.free);
    const events = [{ t: 'ammo.conjured', d: { id: holder, piece: id, at: mark.at + hours * step, qty: made, key } }];
    if (made > 0) {
        events.push(...gainEvents(s, content, holder, key, profile, made, { how: 'conjured' }));
        events.push({ t: 'ammo.loaded', d: { id: holder, load: { ...q.load, [key]: (q.load[key] || 0) + made }, active: q.active } });
    }
    return events;
}

/**
 * A lot of arrows for a place in the world (a shop's lot, a find): its effect drawn once by position (superior 25 %,
 * exceptional always: ammunition.effect_chance), deterministic, never the dice.
 */
export function mintArrow(content, s, { base = 'arrow', rank = 'F', quality = 'common' }, { kind, key }) {
    const a = ammoTable(content);
    const chance = a?.effect_chance?.[quality] || 0;
    const pool = (a?.effects || []).map((e) => e.id).sort();
    const id = [s?.rng?.seed, kind, key];
    const effect = pool.length && gearRoll(...id, 'arrow.presence.v1') < chance ? pool[Math.floor(gearRoll(...id, 'arrow.pick.v1') * pool.length)] : null;
    return ammoProfile(content, { base, rank, quality, effect });
}

/**
 * The bundle of arrows a fallen archer leaves beside his pack (content ammunition.loot), drawn by the fight and the foe
 * (seed) with keys of its own: {key, profile|null, qty, name}, or null. Its Rank; its quality by the draw, an elite at
 * least fine, a boss at least superior.
 */
export function lootArrows(content, s, { seed, rank = 'F', type = 'normal' }) {
    const L = ammoTable(content)?.loot;
    if (!L) return null;
    const d = (k) => parseInt(hash32(`${seed}|arrows|${k}`), 16);
    if (d('chance') % 1000 >= Math.round((L.chance ?? 0) * 1000)) return null;
    const [lo, hi] = L.qty || [3, 6];
    const qty = lo + (d('qty') % (Math.max(lo, hi) - lo + 1));
    const weights = Object.entries(L.quality || { common: 1 });
    let x = d('quality') % weights.reduce((n, [, w]) => n + w, 0), quality = weights[0][0];
    for (const [q, w] of weights) { if (x < w) { quality = q; break; } x -= w; }
    const floor = L.floor?.[type], all = tiers(content);
    if (floor && all.indexOf(floor) > all.indexOf(quality)) quality = floor;
    const profile = mintArrow(content, s, { rank: order(content).includes(rank) ? rank : 'F', quality }, { kind: 'loot', key: seed });
    const key = profile ? sortOf(content, profile) : plainSort(content);
    return { key, profile, qty, name: profile ? ammoName(content, profile) : content.items.get(key)?.name || key };
}

/**
 * The arrows and quivers a smith's counter offers beside his pieces (.318): every smith a plain quiver; a fletcher
 * (bowyer) lots of fine, superior and exceptional arrows and quivers of those qualities, at each Rank his shop is open
 * for. [{id, what, qty, profile}], the profile fixed with the line (bought as offered).
 */
export function ammoStock(content, s, { key, fletcher = false, ranks = ['F'] }) {
    if (!ammoTable(content)) return [];
    const out = [];
    const quiver = quiverProfile(content, { rank: 'F', quality: 'common' });
    if (quiver) out.push({ id: 'quiver', what: `common F-Rank ${quiver.title}`, qty: 1, profile: quiver });
    if (!fletcher) return out;
    for (const rank of ranks) for (const [quality, qty] of [['fine', 10], ['superior', 10], ['exceptional', 5]]) {
        const p = mintArrow(content, s, { rank, quality }, { kind: 'stock', key: `${key}arrows.${rank}.${quality}` });
        if (p) out.push({ id: `arrows.${rank.toLowerCase()}.${quality}`, what: ammoName(content, p), qty, profile: p });
        const q = mintQuiver(content, s, { rank, quality }, { kind: 'stock', key: `${key}quiver.${rank}.${quality}` });
        if (q) out.push({ id: `quiver.${rank.toLowerCase()}.${quality}`, what: `${quality} ${rank}-Rank ${q.title}`, qty: 1, profile: q });
    }
    return out;
}

/** No merchant buys a conjured arrow (it is no ware). */
export const conjured = (o) => o?.profile?.kind === 'ammo' && !!o.profile.conjured;
