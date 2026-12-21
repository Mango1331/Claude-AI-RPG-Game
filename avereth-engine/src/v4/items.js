import { ammoFromName } from './ammo.js';
import { fittedSheet, gearComparison, burdenChanged } from '../gear_view.js';
import { mintGear, gearFeature } from '../gear.js';
// How a thing behaves when Alaric uses it (Patch 3, live run of 18.10.2026: "I use the flint and steel to make a small
// light" was read as an unknown skill, and the use command would have used the flint up; the boar meat was one thing,
// eaten whole or not at all). One small model over the objects the engine already keeps, no second inventory:
//
//   equipment   gear with a slot (content gear): worn and wielded, put on and off, never used up
//   tool        anything else he holds that is not food and not used up by its use: flint and steel, a rope, a knife
//   consumable  used up when used: a potion, a torch, a bandage, oil (one unit per use unless he says more)
//   food        eaten in portions (one portion is a meal): a meal takes what he eats, the rest stays; it keeps for a
//               while (rules.items.keeps_min), preserved food longer, and then it is spoiled (eating it is his choice)
//
// The words of a thing's name decide (content/rules.json items), once, when the thing comes into his hands: the object
// keeps its `use` and, for food, `fresh_until`. A document or a trophy is kept, never used up.
import { normText, slug, hash32 } from '../util.js';
import { itemTemplateOf, restoreTemplateOf, weaponFamily } from '../content.js';
import { armorLine, sheetSprintCost, sheetSneakPct, rankOf, rankIndex, deriveCharacter } from '../derived.js';
import { composerFunctions, composeTags, composeAspects } from '../skill_composer.js';

const cache = new WeakMap();
function patterns(content) {
    const r = content.rules.items || {};
    if (!cache.has(r)) {
        const re = (w) => (w ? new RegExp(`(?:^| )(?:${w})(?: |$)`) : null);
        cache.set(r, { food: re(r.food), preserved: re(r.preserved), consumable: re(r.consumable), keeps: r.keeps_min || { fresh: 2880, preserved: 20160 } });
    }
    return cache.get(r);
}

const words = (name) => ` ${normText(String(name || '')).replace(/[^a-z0-9]+/g, ' ').trim()} `;

// G319-01: ordinary F arrows share their existing template, including the narrator's exact, unqualified plurals.
// Do not match arbitrary names containing "arrow", or higher ranks, qualities, or magical effects.
function plainArrowTemplate(content, name) {
    if (!/^(?:common )?(?:f[- ]rank )?(?:standard )?arrows?$/.test(normText(name))) return null;
    const base = content.gear?.ammunition?.bases?.arrow;
    return base?.released !== false && base?.template ? content.items.get(base.template) || null : null;
}

/**
 * The content gear a name or template is (the staff, the robes, the clothes), or null. A template id is its identity.
 * .281 Etappe 6 (Wirtschaftsreview I5, ENT-364): a display name several templates share is resolved explicitly, never
 * by their order in the file. Starter Longsword, Starter Arcane Staff and Starter Dagger each name two templates: the
 * world's (starter_longsword ATK 6, a kit of content gear.json starter_kits, which the people of the world carry) and
 * the creation kit of ruleset 2 (starter_longsword_r2 ATK 10, ruleset_kits only, Alaric's by its id). The name alone
 * means the world's one; a sharing that no kit decides stays unresolved (null). A thing whose template or profile is
 * known is resolved by that (templateProfile, gearProfile), never by its name.
 */
export function gearOf(content, ref) {
    if (typeof ref === 'string' && content.items.has(ref)) return content.items.get(ref);
    const n = normText(String(ref || ''));
    const named = [...content.items.values()].filter((i) => normText(i.name) === n);
    if (named.length <= 1) return named[0] || plainArrowTemplate(content, n);
    const world = new Set(Object.values(content.kits || {}).flat());
    const own = named.filter((i) => world.has(i.id));
    return own.length === 1 ? own[0] : null;
}

// The first receipt keeps its historical ID; separate partial transfers never overwrite an earlier split.
export function freeObjectId(state, base) {
    let id = base;
    for (let suffix = 2; state.objects[id]; suffix++) id = `${base}_${suffix}`;
    return id;
}

/**
 * T8 (Mechanikrunde nach dem Naturtest, ENT-422; K13-R #49: a sound crystal shard he lowered on canvas as a lure was
 * used up): whether his use of a thing uses it up. Only what he eats (food) and a consumable by its kind (content rules
 * item_patterns consumable: potions, oil, torches, bandages, arrows …; ammunition) is used up by use; a tool, gear, a
 * document, and a resource or material he uses as he would a tool are not (crafting spends materials: activity craft).
 */
export function usedUpByUse(content, o) {
    const use = useOf(content, o);
    if (use === 'food') return true;
    if (use !== 'consumable') return false;
    const gear = o?.profile === null && !o?.template ? null : gearOf(content, o?.template || o?.name);
    if (gear?.slot === 'ammo') return true;
    const p = patterns(content), w = words(o?.name);
    return !!(p.food?.test(w) || p.consumable?.test(w));
}

/**
 * The behaviour of a thing: 'equipment' | 'tool' | 'consumable' | 'food'.
 * @param {{name: string, kind?: string, use?: string, template?: string}} o an object, or a sheet item
 */
export function useOf(content, o) {
    // Whole game taken as provisions is counted in animals. This also covers
    // old saves where the resource default was recorded as consumable.
    if (o?.kind === 'resource' && !o.material && !o.effect && !o.profile && !o.fieldCargo &&
        (!o.use || o.use === 'consumable') && ['bird', 'fish', 'carcass'].includes(o.unit)) return 'food';
    if (o?.use) return o.use;
    // .281 Etappe 6 (I3, ENT-364): what the thing is typed as decides before a word of its name: its own profile (gear
    // is equipment; an explicit null is an ordinary thing, whatever template shares its name), its template by id, and a
    // creature's body material (loot.js object.material) is a material, never food by its species' name (a hare's pelt)
    if (o?.profile?.kind === 'gear') return 'equipment';
    // .318: an arrow of the gear market is ammunition, used up as the plain arrow is
    if (o?.profile?.kind === 'ammo') return 'consumable';
    const gear = o?.profile === null && !o?.template ? null : gearOf(content, o?.template || o?.name);
    if (gear?.slot && !['ammo', 'container'].includes(gear.slot)) return 'equipment';
    if (gear?.slot === 'ammo') return 'consumable';
    if (o?.kind === 'document' || o?.kind === 'trophy') return 'tool';
    if (o?.kind === 'resource' && o?.material) return 'consumable';
    const p = patterns(content);
    const w = words(o?.name);
    if (p.food?.test(w)) return 'food';
    if (p.consumable?.test(w)) return 'consumable';
    return o?.kind === 'resource' ? 'consumable' : 'tool';
}

// ------------------------------------------------------------------------------------------------ Patch 7.1
// A concrete item's own values (docs/PROTOTYPE_C.md, Patch 7.1): fixed once when the item is established (an offer
// line, then the purchase that carries the line's profile over; loot; the story) and kept on the object as `profile`,
// never rolled again and never changed by the story. A Rank is a band, not a strength: the quality its name gives it
// places it in the reference range of its kind (content gear instances), higher Ranks scale it (gear references_text:
// HIGHER-RANK GENERATION). Ordinary things (food, tools, documents) have none and stay as they were.

// Final review of Patch 7.1: "[D] wand" was read as no Rank (a "\b" before the bracket never matches) and stored as F.
// A Rank is stated as "[D]" / "[D-Rank]", "D-Rank" / "D rank" / "D-ranked", or "Rank D" / "Rank-D", in any case; only a
// lower-case "a rank" stands apart: it is the adjective ("a rank, rotting hide"), never an A-Rank thing.
const RANK_RE = /\[\s*([fedcbasFEDCBAS])(?:\s*-?\s*[Rr][Aa][Nn][Kk](?:ed)?)?\s*\]|\b([fedcbsFEDCBAS](?:\s+|\s*-\s*)|[Aa]\s*-\s*)[Rr][Aa][Nn][Kk](?:ed)?\b|\b[Rr][Aa][Nn][Kk](?:\s+|\s*-\s*)([fedcbasFEDCBAS])\b/;

/** The Rank a name states ("E-Rank longsword", "[D] wand", "Rank C staff"), or null. */
export function rankInName(name, content) {
    const m = RANK_RE.exec(String(name || ''));
    if (m) return (m[1] || m[2] || m[3])[0].toUpperCase();
    // Additional rank names use the content order, never an arbitrary name prefix.
    const extra = content && /(?:\[([a-z0-9+]+)\]|\b([a-z0-9+]+)-rank\b|\brank ([a-z0-9+]+)(?:\s|$))/i.exec(name);
    return extra && content.rules.ranks.order.find(r=>r.toUpperCase()===(extra[1]||extra[2]||extra[3]).toUpperCase()) || null;
}

/** The quality tier the words of a name give a thing (content gear instances.quality); common when none says. */
export function qualityOf(content, name) {
    const q = content.gear?.instances?.quality || [];
    const w = words(name);
    const said = q.filter((x) => x.words.some((p) => w.includes(` ${normText(p).replace(/[^a-z0-9]+/g, ' ').trim()} `)));
    // the strongest word wins ("a fine but battered blade" is no better than fine): the last tier named
    return said.length ? said[said.length - 1] : q.find((x) => x.tier === 'common') || { tier: 'common', at: 0.35, power: 1 };
}

const rankFactor = (content, rank) => 1 + (content.gear?.rank_scaling?.per_rank_index ?? 0.75) * Math.max(0, rankIndex(rank || 'F', content));

/** The gear kind a name is (a wand, a shield, a mail shirt, a sword), or null. */
function gearKindOf(content, name) {
    const w = words(name);
    const kinds = content.gear?.instances?.gear_kinds || [];
    for (const k of kinds) if (k.words.some((p) => w.includes(` ${normText(p).replace(/[^a-z0-9]+/g, ' ').trim()} `))) return k;
    return null;
}

/** Stable supported article IDs; synonyms remain distinct labels with the same existing stats. */
export function gearBases(content) {
    return (content.gear?.instances?.gear_kinds || []).flatMap(g => g.words.map(name => ({id: slug(name), name, kind: g.id})));
}
export function gearOfferProfile(content, line) {
    const base = gearBases(content).find(b => b.id === line.base);
    const quality = content.gear.instances.quality.find(q => q.tier === line.quality);
    if (!base || !quality) return null;
    const rank = line.rank || rankInName(line.what,content) || content.gear.instances.market_rank;
    if (rankIndex(rank, content) < 0) return null;
    const name = `${quality.tier} ${rank}-Rank ${base.name}`;
    return {...itemProfile(content, {name, balance:true, rank}), title:base.name};
}
export const gearOfferName = p => `${p.quality} ${p.rank}-Rank ${p.title}`;

/**
 * Arch-P5 fix (GPT-P34-04; b19-warrior #112: "common longsword" offered without base or quality was creative at the
 * story's 10 gold instead of the market's 80): the base and quality a standard ware's own name gives. Its name is at most
 * an article, quality words (content gear instances.quality, its tier names as well), a Rank and exactly one GEAR MARKET
 * base, nothing else; an individual name or any further word ("Wolfbite", "dwarven", "with a wolf pommel") keeps it
 * creative. Read only for a line without quality (world.js offer pricing).
 */
export function standardGearFields(content, what) {
    const q = content.gear?.instances?.quality || [];
    const strip = new Set(['a', 'an', 'the', 'one', 'rank', 'ranked', ...q.flatMap((x) => [x.tier, ...x.words]).map((w) => normText(w).replace(/[^a-z0-9]+/g, ' ').trim())]);
    let rest = words(String(what || '').replace(RANK_RE, ' '));
    for (const w of [...strip].sort((a, b) => b.length - a.length)) rest = rest.split(` ${w} `).join(' ');
    rest = rest.replace(/\s+/g, ' ').trim();
    const base = gearBases(content).find((b) => normText(b.name).replace(/[^a-z0-9]+/g, ' ').trim() === rest);
    return base ? { base: base.id, quality: qualityOf(content, what).tier } : null;
}

/**
 * Arch-Paket 4 (Fachplan §13.2.3 kreative Waren, GPT-W-01): the engine profile of equipment the story offers without a
 * GEAR MARKET base and quality (creative equipment), fixed once with its offer line from the existing rules: the category
 * (the gear kind of its base, or the one kind the words of its name name, the head before "with/of/from" first), the
 * base of that category its words name or else the category's first one, the standard quality (common, as an unmarked
 * thing has it) and the Rank of the offer's market (stated in its name, else the market Rank). Price, material, words of
 * quality or magic add nothing. null where no single supported category or no market Rank is named (not equipment).
 */
export function creativeGearProfile(content, line) {
    const kinds = content.gear?.instances?.gear_kinds || [];
    const bases = gearBases(content);
    const said = (text, w) => words(text).includes(` ${normText(w).replace(/[^a-z0-9]+/g, ' ').trim()} `);
    const kindsIn = (text) => kinds.filter((k) => k.words.some((w) => said(text, w)));
    const head = words(line.what).split(/\b(?:with|of|from)\b/)[0];
    const told = kindsIn(head).length ? kindsIn(head) : kindsIn(line.what);
    const given = bases.find((b) => b.id === line.base) || null;
    if (line.base != null && !given && !kinds.some((k) => k.id === line.base)) return null;
    const kind = given ? kinds.find((k) => k.id === given.kind) : kinds.find((k) => k.id === line.base) || (told.length === 1 ? told[0] : null);
    if (!kind) return null;
    const own = bases.filter((b) => b.kind === kind.id);
    const base = given || own.filter((b) => said(line.what, b.name)).sort((a, b) => b.name.length - a.name.length)[0] || own[0];
    return gearOfferProfile(content, { what: line.what, base: base.id, quality: qualityOf(content, '').tier });
}

/** Existing equipment slots only, including supported noncombat clothing/quiver templates. */
export const equipmentSlotKnown = (content, slot) => [...content.items.values()].some(i => i.slot === slot)
    || (content.gear?.instances?.gear_kinds || []).some(k => k.slot === slot);

/** An intent flag classifies merchandise; the engine still owns its category, slot and values. */
export function gearOfferWhy(content, line, profile) {
    if (line.kind !== 'goods' || line.equipment === false) return null;
    const head = words(line.what).split(/\b(?:with|of|from)\b/)[0];
    const accessory = /\b(?:straps?|buckles?|repair kit|polish|oil)\b/.test(head);
    const part = !accessory && /\b(?:shin guards?|greaves?|bracers?|gauntlets?|helmets?|pauldrons?)\b/.test(head);
    if (part) return 'that separate armor part has no equipment slot; offer supported whole armor instead';
    const intended = line.equipment === true || (!accessory && /\b(?:armou?r|weapons?)\b/.test(head));
    if (intended && profile?.kind !== 'gear') return 'no supported combat equipment kind';
    if (profile?.kind === 'gear' && !equipmentSlotKnown(content, profile.slot)) return 'no supported equipment slot';
    return null;
}

export function gearText(profile, {feature=true,burden=true}={}) {
    if (profile === null) return 'ordinary item; no combat stats';
    if (profile?.kind !== 'gear') return '';
    const stats = ['atk', 'matk', 'def', 'mdef'].filter(k => profile[k]).map(k => `${k.toUpperCase()} ${profile[k]}`).join(', ');
    return [`${profile.rank} ${profile.slot}: ${stats}`,burden && armorLine(profile),feature && gearFeature(profile)].filter(Boolean).join(' · ');
}

export function equipmentComparison(state, content, p) {
    const sheet = state.entities.pc.sheet;
    const worn = sheet.equipment?.[p.slot];
    const current = typeof worn === 'string' ? content.items.get(worn) : worn;
    const stats = ['atk','matk','def','mdef'].filter(k => p[k] || current?.[k]).map(k => {
        const old = current?.[k] || 0, next = p[k] || 0, delta = next - old;
        return `${k.toUpperCase()} equipped ${old}, ${delta >= 0 ? '+' : ''}${delta} → ${next}`;
    });
    const blocked = rankRefusal(content,sheet.level,p);
    const effects = blocked ? [] : gearComparison(state,content,p);
    return [p.rank, !p.gear_version && p.quality, armorLine(p,sheet,content,{compared:!blocked && burdenChanged(sheet,fittedSheet(sheet,p),content)}), ...stats, !effects.includes(gearFeature(p)) && gearFeature(p), ...effects, blocked].filter(Boolean).join(' · ');
}

/** MV-14 (.317): a piece he may wear that betters the worn one in its slot without losing anything (a hint, never put
 * on for him): "DEF +2 · MDEF +1", or null. */
export function upgradeOver(state, content, p) {
    const sheet = state.entities.pc.sheet;
    if (!p?.slot || rankRefusal(content, sheet.level, p)) return null;
    const worn = sheet.equipment?.[p.slot];
    const current = typeof worn === 'string' ? content.items.get(worn) : worn;
    if (p.slot==='armor') {
        const fitted=fittedSheet(sheet,p);
        if (sheetSprintCost(fitted,content)>sheetSprintCost(sheet,content) ||
            sheetSneakPct(fitted,content)<sheetSneakPct(sheet,content)) return null;
    }
    const delta = ['atk','matk','def','mdef'].map(k => [k, (p[k] || 0) - (current?.[k] || 0)]);
    if (delta.some(([, d]) => d < 0) || !delta.some(([, d]) => d > 0)) return null;
    return delta.filter(([, d]) => d > 0).map(([k, d]) => `${k.toUpperCase()} +${d}`).join(' · ');
}

/** Player-visible confirmed offers. A price is for the stated lot; comparisons use the actual equipped snapshot. */
export function offerCard(state, content, offer, { seller: shown = null } = {}) {
    // User29 P13: the player's panels name the seller as Alaric knows them (scene_handles.sellerHandle); the narrator's
    // line keeps the record's name
    const seller = offer.canon ? 'Guild' : shown ?? (state.entities[offer.seller]?.name || 'merchant');
    const clean = text => String(text).replace(/[<>`\n\r]/g, ' ');
    return offer.lines.map(l => {
        const p = l.profile;
        const compare = p?.kind === 'gear' ? equipmentComparison(state, content, p) : '';
        const info = gearText(p,{feature:false}) || sourceText(p) || restoreText(state, content, p) || 'ordinary merchandise';
        // Build .142: a price that does not bind is shown as information, not as something to buy
        if ((l.terms ?? 'firm') !== 'firm') return clean(`NOT BINDING — ${seller}: ${l.what} · ${Number.isInteger(l.price_gold) ? `${l.qty ?? 1} for ${l.price_gold} gold` : 'no confirmed price'} · ${l.terms === 'conditional' ? `conditional${l.condition ? `: ${l.condition}` : ''}` : 'price not confirmed'} · cannot be bought yet`);
        return clean(`SHOP — ${seller}: ${l.what} · ${l.qty ?? 1} for ${l.price_gold} gold${l.kind === 'service' ? ` · ${l.service || 'service'}` : ` · ${info}`}${compare ? ` · vs ${compare}` : ''}${p?.value_gold && p.value_gold * (l.qty ?? 1) !== l.price_gold ? ` · value guide ~${p.value_gold} gold each (not the asking price)` : ''}${l.kind === 'service' ? '' : supplyFit(state, content, l)}`);
    });
}

/**
 * AP-02 (.300): before he buys, whether goods on offer would count for a SUPPLY of an active contract of his (its goods
 * class, rules.json items.goods): " · counts for "Provisions for the road"" or " · does not count for "…" (does not keep)".
 */
function supplyFit(state, content, line) {
    const asks = Object.values(state.quests || {}).filter((q) => q.status === 'active' && q.kind === 'guild_contract')
        .flatMap((q) => (q.objectives || []).filter((o) => o.block === 'SUPPLY' && o.goods && goodsClass(content, o.goods)).map((o) => ({ q, o })));
    return asks.map(({ q, o }) => {
        const why = line.profile?.effects?.length ? 'protected equipment' : goodsWhy(state, content, { name: line.what, profile: line.profile }, o.goods);
        return why ? ` · does not count for "${q.title}" (${why})` : ` · counts for "${q.title}" (${goodsClass(content, o.goods).label})`;
    }).join('');
}

function tiersForRank(content, rank) {
    return content.gear.instances.quality.map(q => gearRetailPrice(content, gearOfferProfile(content, {what:rank + '-Rank staff', base:'staff', quality:q.tier})));
}

/** Same content-derived market vocabulary for narrator, planner and extractor; no new slots or numbers. */
export function gearMarketText(content, balance = false, audience = 'narrator') {
    const kinds = content.gear?.instances?.gear_kinds || [];
    const marketRank = content.gear.instances.market_rank;
    // Handel Stufe 0.4 (Fachplan Handel 11 §7.1; Gutachten Einfachheit D6): die Werte, die eine Angebotszeile wirklich
    // bekommt (gearOfferProfile, der eine Profilweg des Markts), für Erzähler, Planner und Extractor gleich – nicht mehr
    // die Referenzkurve (balance false: 6/8/10/12) im Katalog neben den Marktwerten (10/14/18/22) beim Erzähler
    const staff = ['common', 'fine', 'superior', 'exceptional'].map(q => `${q} ${gearOfferProfile(content, { base: 'staff', quality: q, rank: marketRank })?.matk ?? '?'}`).join(', ');
    const mixed = 'Specialists and connected suppliers may actually stock E equipment alongside F. Establish their wares and access from the place, trade and history. Wealth, occupation or PC level alone establish no equipment rank. State an E article’s rank in its offer. E weapon guides by quality, crude through exceptional: ' +
        tiersForRank(content, 'E').join('/') + ' gold. E manuals ~240 gold; rare Skill Stones ~800 gold or more; stock is individual.';
    const categories = `${kinds.map(k => `${k.words.slice(0, 2).join('/')} (${k.slot})`).join('; ')}`;
    const bases = gearBases(content).map(({ id, name }) =>
        audience === 'catalog' && id === name ? id : `${id}=${name}`
    ).join('; ');
    const tiers = content.gear.instances.quality.map(q => q.tier);
    const quality = tiers.join(', ');
    if (audience === 'catalog') {
        return `GEAR MARKET — Supported categories: ${categories}. BASES (ID or ID=name): ${bases}. QUALITY: ${quality}. Regular ${marketRank} gear: one base + quality per article; split packages. Names, material and price grant no stats. No separate armor parts, head, leg, hand or jewelry slots. Ordinary goods have no combat stats. Engine sets values: ${marketRank} weapon/focus ${staff}; starter staff MATK 10. Preserve recorded prices and quoted quality. Upgrades require genuine higher quality; other options include armor/offhand, consumables and Skill manuals. ${mixed}`;
    }
    const prices = new Map();
    for (const {id} of gearBases(content)) {
        const schedule = tiers.map(tier => gearRetailPrice(content, gearOfferProfile(content, {base:id, quality:tier}))).join('/');
        if (!prices.has(schedule)) prices.set(schedule, []);
        prices.get(schedule).push(id);
    }
    const retail = `Regular ${marketRank} retail (gold per unit in quality order ${quality}): ${[...prices].map(([schedule,bases]) => `${bases.join(', ')} ${schedule}`).join('; ')}. Use these prices for new regular stock and the recorded price for existing offers.`;
    return `GEAR MARKET — Mechanical equipment uses only these supported categories: ${categories}. Every regular ${marketRank} equipment offer needs base and quality; names are appearance only. BASES: ${bases}. QUALITY: ${quality}. One base per line; packages need separate lines. Only the engine fixes its values. No extra head, leg, hand or jewelry slots or bonuses. Separate armor parts are not whole armor. Ordinary tools, clothes and decoration remain available, explicitly without combat stats. ${marketRank} weapon/focus values by actual quality: ${staff}; starter staff MATK 10. For requested upgrades, a suitable specialist may offer genuinely finer/superior/exceptional supported ware; do not keep offering common gear under expensive material names. If no upgrade is available, say so. Copper/silver cores and higher prices alone grant no stats. ${retail} Keep the named quality and price stable; armour/offhand, consumables and supported Skill manuals are other voluntary improvements. ${mixed}`;
}

/**
 * .281 Etappe 9 Teil B (F-P7/ENT-325, ENT-334): the compact GEAR MARKET of a catalog outside a trade. The planner names
 * equipment only by BOOK/OBJECTS ids (Handel Stufe 3: a trade never needs the market's list): one line. The
 * extractor still gets what a gear offer line mechanically needs in any reply, the BASES and QUALITY vocabulary (an
 * unknown base grants no equipment); the market's prose, values and price guides come in full with a trade.
 */
export function gearMarketHint(content, role = 'planner') {
    const marketRank = content.gear.instances.market_rank;
    if (role !== 'extractor') return `GEAR MARKET — compact (no trade here now): the full equipment rules come with a trade or an equipment seller. BOOK and OBJECTS keep every position with its id, price and equipment values.`;
    const bases = gearBases(content).map(({ id, name }) => (id === name ? id : `${id}=${name}`)).join('; ');
    const categories = (content.gear?.instances?.gear_kinds || []).map((k) => `${k.words.slice(0, 2).join('/')} (${k.slot})`).join('; ');
    return `GEAR MARKET — compact (no trade before this reply): a regular ${marketRank} equipment offer line needs one base and one quality. Supported categories: ${categories}. BASES (ID or ID=name): ${bases}. QUALITY: ${content.gear.instances.quality.map((q) => q.tier).join(', ')}. Names, material and price grant no stats; the engine sets every value; ordinary goods have none.`;
}

/**
 * The profile a thing gets when it is established, or null for an ordinary thing:
 *   attack  an offensive item of a kind the content knows (item_effects): its own power (standard × quality × Rank),
 *           reach, area and uses, and the Rank it needs
 *   gear    a weapon, focus, armor or shield: its slot, family and own ATK/MATK/DEF/MDEF (the kind's reference range
 *           placed by quality, scaled by Rank)
 * A content gear template by its exact name (the starter staff) keeps the template's values.
 */
// Patch 9C-2b (docs/PATCH9C2B_STONES_MATERIALS.md): a Skill Stone or a manual is a source of one technique. It is one
// only when its words name the kind (rules.json growth.sources; a manual also as a document) AND what it teaches was
// established with it (the extractor's teaches of object.new or of an offer line, an engine source): the function,
// and the tags and aspects the source states; nothing the source does not state is filled in (a function it does
// not name stays null and teaches nothing). The profile describes the source, never a finished Skill; the engine
// composes the Skill when it is learned (src/v4/growth.js). A return stone, a pebble or a storybook is none.
const has = (name, list) => (list || []).some((w) => words(name).includes(` ${normText(w)} `));
// A book can refer to an authored card only via a listed, fixed catalog key. Names never grant a skill.
export function manualSkill(content, id) {
    return content.rules.growth.sources.manual_skills?.includes(id) ? content.skills.get(id) : null;
}

export function skillSource(content, { name, kind = 'item', teaches = null, balance = false }) {
    const r = content.rules.growth?.sources;
    if (!r || !name || !teaches || typeof teaches !== 'object' || !['stone', 'manual'].includes(teaches.source)) return null;
    // Patch 9C-2c: what is called a Passive Stone is no Skill Stone of the story's: its power is the engine's alone
    if (has(name, r.passive_stone_words)) return null;
    // 4.3.0-c.6.6.48: a stone established as teaching (teaches.source stone) is one by any name calling it a stone
    const recognised = teaches.source === 'stone' ? has(name, r.stone_words) || has(name, r.stone_objects) : (kind === 'document' || has(name, r.manual_words));
    if (!recognised) return null;
    const fn = composerFunctions(content).includes(teaches.fn) ? teaches.fn : null;
    // only tags and aspects the technique supports; an unsupported one is not taken (nor replaced)
    const tags = fn ? [...new Set((Array.isArray(teaches.tags) ? teaches.tags : []).filter((t) => !composeTags(content, fn, [t]).error))].slice(0, 2) : [];
    const aspects = [...new Set((Array.isArray(teaches.aspects) ? teaches.aspects : []).filter((a) => typeof a === "string" && !composeAspects(content, [a]).error))].slice(0, 2);
    const rank = rankInName(name,content) || 'F';
    const value_gold = r.rank_values?.[rank]?.[teaches.source]
        ?? Math.round((r.value_gold?.[teaches.source] ?? 0) * rankFactor(content, rank) ** 2);
    if (teaches.skill != null) {
        const card = manualSkill(content, teaches.skill);
        if (!card || card.rank !== rank || teaches.source !== 'manual' || teaches.fn) return null;
        return {kind:'skill_source', source:'manual', title:'manual', rank, skill:card.id, name:card.name,
            tags:[...card.tags], aspects:[...(card.aspects || [])], value_gold};
    }
    return { kind: 'skill_source', source: teaches.source, title: teaches.source === 'stone' ? 'Skill Stone' : 'manual', rank, fn, tags, aspects, value_gold };
}

/**
 * Review of 9C-2b (R1): what a thing's words call it, a Skill Stone or a manual, whether or not anything it teaches was
 * established ('stone' | 'manual' | null). Only to refuse or to say plainly that it teaches nothing; never a profile.
 */
export function namedSource(content, { name, kind = 'item' }) {
    const r = content.rules.growth?.sources;
    if (!r || !name) return null;
    if (has(name, r.passive_stone_words)) return 'passive_stone';
    if (has(name, r.stone_words)) return 'stone';
    return has(name, r.manual_words) ? 'manual' : null;
}

/** "Skill Stone · F · Fire bolt (Arcane)", "manual · F · teaches no technique the story named". */
export function sourceText(p) {
    if (p?.kind !== 'skill_source') return '';
    if (p.skill) return `${p.title} · ${p.rank} · teaches ${p.name}`;
    const what = p.fn ? `${p.aspects.length ? `${p.aspects.join('/')} ` : ''}${p.fn}${p.tags.length ? ` (${p.tags.join(', ')})` : ''}` : 'no technique the story named';
    return `${p.title} · ${p.rank} · ${p.fn ? (p.source === 'stone' ? 'holds' : 'teaches') : 'holds'} ${what}`;
}

export function itemProfile(content, { name, rank: explicitRank, kind = 'item', effect = null, teaches = null, balance = false }) {
    const src = skillSource(content, { name, kind, teaches });
    if (src) return src;
    if (!name || kind === 'document' || kind === 'trophy' || kind === 'resource') return null;
    const q = qualityOf(content, name);
    const rank = explicitRank || rankInName(name,content);
    // Patch 7.2: a restorative the story establishes as one (object.new / offer line effect: heal, restore_mp,
    // restore_sta) is that kind, when the thing is a consumable at all (a potion, a tonic: content rules item_use); its
    // name's words name it otherwise. An effect the engine does not know, or one on a thing that is no consumable, is none
    const said = typeof effect === 'string' && useOf(content, { name, kind }) === 'consumable' ? restoreTemplateOf(content, effect) : null;
    const fx = said || itemTemplateOf(content, name);
    if (fx?.restore) {
        const r = rank || fx.rank || 'F';
        const p = {
            kind: 'restore', base: fx.id, title: fx.name, rank: r, quality: q.tier, effect: fx.effect, resource: fx.restore.resource,
            amount: Math.max(1, Math.round(fx.restore.amount * q.power * rankFactor(content, r) / rankFactor(content, fx.rank || 'F'))),
            uses: fx.uses ?? 1, ...(fx.requires_rank ? { requires_rank: fx.requires_rank } : {}),
        };
        return { ...p, value_gold: valueOf(content, p) };
    }
    if (fx?.attack) {
        const r = rank || fx.rank || 'F';
        const p = {
            kind: 'attack', base: fx.id, title: fx.name, rank: r, quality: q.tier,
            power: Math.round(fx.attack.base * q.power * rankFactor(content, r) / rankFactor(content, fx.rank || 'F')),
            damage_type: fx.attack.damage_type, range: fx.range?.band || 'SHORT',
            area: (fx.effects || []).find((e) => e.kind === 'area') ? { shape: fx.effects.find((e) => e.kind === 'area').shape, size: fx.effects.find((e) => e.kind === 'area').size || null } : null,
            uses: fx.uses ?? 1, ...(fx.requires_rank ? { requires_rank: fx.requires_rank } : {}),
        };
        return { ...p, value_gold: valueOf(content, p) };
    }
    // CP318-04 (.319): arrows and quivers through the gear market's own profile (src/v4/ammo.js), as every other piece
    const am = ammoFromName(content, name, { rank: rank || 'F', quality: q.tier });
    if (am !== undefined) return am;
    const tpl = templateProfile(content, gearOf(content, name)?.id);
    if (tpl) return tpl;
    const g = gearKindOf(content, name);
    if (!g) return null;
    const r = rank || 'F';
    const ref = content.gear?.f_rank_reference || {};
    const stat = (key) => {
        const [lo, hi] = ref[key] || [0, 0];
        return Math.max(1, Math.round((lo + q.at * (hi - lo)) * rankFactor(content, r)));
    };
    // .281 Etappe 6 (Wirtschaftsreview I1, ENT-364; only recorded, not aligned): an F weapon has two value tables. With
    // balance (market, find, reward, special loot) f_weapon_values 6/10/14/18/22 and the quality factor of its guide
    // price; without it (the weapon a person is shown holding, src/engine.js heldWeapon; a thing established before
    // snapshots, src/v4/commands.js equip) the reference curve ("fine sword" ATK 14 / 140 cp against ATK 8 / 64 cp).
    // Whether a person's weapon follows the market table is an open balance question; the profile a piece got keeps
    // its values on every path (gearProfile, wornPiece), whichever table set them.
    const vals = Object.fromEntries(Object.entries(g.values).map(([k, key]) => [k,
        r === 'E' && g.slot === 'weapon' ? (content.gear.instances.e_weapon_values?.[q.tier] ?? stat(key))
            : balance && r === 'F' && g.slot === 'weapon' ? (content.gear.instances.f_weapon_values?.[q.tier] ?? stat(key)) : stat(key)]));
    // .198: one physical defense step from common to fine; other shield qualities/ranks keep the reference curve.
    if (r === 'F' && g.id === 'shield' && q.tier === 'fine') vals.def = content.gear.instances.f_shield_fine_def ?? vals.def;
    const family = g.family === 'by_words' ? weaponFamily(content, name) || 'melee' : g.family;
    const p = { kind: 'gear', base: g.id, title: null, rank: r, quality: q.tier, ...(balance && r === 'F' && g.slot === 'weapon' ? { balance: 114 } : {}), slot: g.slot, family, atk: vals.atk || 0, matk: vals.matk || 0, def: vals.def || 0, mdef: vals.mdef || 0 };
    return { ...p, value_gold: valueOf(content, p) };
}

// ------------------------------------------------------------------------------------------------ Handel Stufe 0.2
// Fachplan Handel 11 §2.2, R6 (GPT-Korrektur 1): der Warenschlüssel ist die Warenklasse einer geregelten Ware – Art,
// Basis, Rang, Qualität und Effekt-IDs –, nie die Handelsrichtung (Zeile oder Gebot) und nie die Identität eines
// Stapels (die Objekt-ID). Ein Unikat ohne Profil hat keine Klasse und behält seine Zeile (line:<Angebot>/<Zeile>).
// Der Name ist Anzeige und nur Rückfall für Dinge ohne Schlüssel.

const keyPart = (v) => String(v ?? '-').toLowerCase().replace(/[^a-z0-9_.]+/g, '_');

/**
 * Der Schlüssel eines Profils, einer Angebotszeile (ihr Profil, sonst ihre Vorlage, sonst als Unikat ihre Zeile mit
 * { offer }) oder null. "gear:martial_weapon.melee:f:fine",
 * "restore:item.healing_potion:f:common:heal", "item:<Vorlage>", "line:offer.t3/l2".
 */
export function wareKey(content, x, { offer = null } = {}) {
    if (!x || typeof x !== 'object') return null;
    const line = typeof x.what === 'string';
    const p = line ? (x.profile ?? null) : x;
    if (p?.kind) {
        // .318: a conjured arrow is a ware of its own (no merchant buys it), never one stack with a bought one
        const fx = [...new Set([p.effect, ...(Array.isArray(p.effects) ? p.effects.map((e) => e?.id ?? e?.kind ?? e) : []), p.conjured ? 'conjured' : null].filter((e) => typeof e === 'string'))].sort();
        const base = p.kind === 'skill_source' ? `${p.source}.${p.skill || p.fn || 'none'}${p.aspects?.length ? `.${p.aspects.join('+')}` : ''}${p.tags?.length ? `.${p.tags.join('+')}` : ''}`
            : p.kind === 'gear' ? `${p.base ?? p.slot}.${p.family || 'any'}` : p.base ?? null;
        if (!base) return null;
        return [p.kind, base, p.rank || 'F', p.kind === 'skill_source' ? null : p.quality || 'common', fx.length ? fx.join('+') : null].filter((v) => v !== null).map(keyPart).join(':');
    }
    if (!line) return null;
    // Plain arrows have no dynamic profile, including an explicit null on a told goods line.
    const arrow = x.kind === 'goods' && content ? plainArrowTemplate(content, x.what) : null;
    if (arrow) return `item:${keyPart(arrow.id)}`;
    if (x.profile === undefined && content) {
        const tpl = gearOf(content, x.what);
        if (tpl) return `item:${keyPart(tpl.id)}`;
    }
    return offer && x.id ? `line:${offer}/${x.id}` : null;
}

/**
 * Der Schlüssel eines Objekts: der bei seiner Entstehung gesetzte (ware.key), sonst aus seinem Profil, seiner Vorlage oder
 * – Beute – aus Art, Material und Rang; null für ein gewöhnliches Ding ohne Klasse (dann gilt sein Name).
 */
export function wareKeyOf(content, o) {
    if (!o) return null;
    if (typeof o.ware?.key === 'string') return o.ware.key;
    const p = content ? profileOf(content, o) : null;
    if (p) return wareKey(content, p);
    if (o.kind === 'resource' && o.material) return ['resource', `${o.species || 'any'}.${o.material}`, o.rank || 'F'].map(keyPart).join(':');
    if (o.template) return `item:${keyPart(o.template)}`;
    return null;
}

/** Art und Basis eines Schlüssels ("restore:healing_potion"): die Klasse ohne Rang, Qualität und Effekte, oder null. */
export const wareBase = (key) => typeof key === 'string' && !key.startsWith('line:') ? key.split(':').slice(0, 2).join(':') : null;

// ------------------------------------------------------------------------------------------------ Handel Stufe 2
// Fachplan Handel 11 §7.3 (HF1 c, HF3-A): Richtpreise als Daten (content/prices.json). Ein Tabellenschlüssel kommt nur aus
// schon typisierten Angaben – der Dienstart der Angebotszeile (extract.js SERVICES) oder dem genauen Katalognamen einer
// Tabellenware (Einzahl oder Mehrzahl auf -s/-es) –, nie aus neuen Wortlisten. Ohne Freigabe (approved) liest niemand die
// Tabelle: die Stufe bleibt aus (§7.3 Rückbau).

const tableOf = (content) => (content?.prices?.approved === true ? content.prices : null);
// GPT-HU-04: a catalog name in the singular or its regular plural ("Rope"/"Ropes", "Torch"/"Torches"), compared whole
const plural = (a, b) => a === b || `${a}s` === b || `${a}es` === b;
const sameName = (a, b) => { const x = normText(a), y = normText(b); return plural(x, y) || plural(y, x); };

/** Der Tabellenschlüssel einer Angebotszeile ("service:meal", "goods:torch") oder null (keine freigegebene Tabelle). */
export function tableKey(content, l) {
    const t = tableOf(content);
    if (!t || !l || typeof l.what !== 'string' || l.profile) return null;
    if (l.kind === 'service') return t.services?.[l.service] ? `service:${l.service}` : null;
    if (l.kind !== 'goods') return null;
    const arrow = plainArrowTemplate(content, l.what);
    const id = arrow && t.goods?.[arrow.id] ? arrow.id : Object.keys(t.goods || {}).find((k) => sameName(t.goods[k].name, l.what));
    return id ? `goods:${id}` : null;
}

/**
 * Der Engine-Preis je Einheit (Fachplan Handel 11 §2.2, §6): für ein Profil der Marktpreis der F-Ausrüstung
 * (gearRetailPrice, Qualität eingerechnet) oder der Katalogwert einer Heil- und Stärkungsware, für einen Tabellenschlüssel
 * der Richtpreis; mal (1 + Summe der Effektaufschläge) mal Gewerbe- und Regionalfaktor (Daten, anfangs neutral). null: kein
 * Engine-Preis (der erfasste Preis gilt).
 */
export function priceOf(content, x, { trade = null, region = null } = {}) {
    const t = content?.prices || {};
    let base = null, fx = [];
    if (typeof x === 'string') {
        const [kind, id] = x.split(':');
        const row = tableOf(content)?.[kind === 'service' ? 'services' : kind === 'goods' ? 'goods' : '']?.[id];
        base = Number.isSafeInteger(row?.gold) && row.gold > 0 ? row.gold : null;
    } else if (x?.kind === 'gear') base = gearRetailPrice(content, x);
    else if (x?.kind === 'restore' || x?.kind === 'ammo' || (content.rules?.fe?.economy?.tuition && x?.kind === 'skill_source')) base = Number.isSafeInteger(x.value_gold) && x.value_gold > 0 ? x.value_gold : null;
    if (base === null) return null;
    if (x && typeof x === 'object') fx = [...new Set([x.effect, ...(Array.isArray(x.effects) ? x.effects.map((e) => e?.id ?? e?.kind ?? e) : [])].filter((e) => typeof e === 'string'))];
    const f = t.factors || {};
    const surcharge = fx.reduce((n, e) => n + (Number(f.effects?.[e]) || 0), 0);
    // F/E pilot. Shared retail adjustments at quotation only. Resale stays bounded by
    // paid_each and the base guide. Existing offers retain the price already booked.
    const options = content.rules?.fe?.economy;
    if (options && ['F','E'].includes(x?.rank)) {
        if (x.kind === 'restore' && options.potion > 0) base *= options.potion;
        // .318: a quiver's price is its own table's (ammunition.quiver.price), its effect included
        if (options.market && x.kind === 'gear' && x.slot !== 'quiver') {
            if (x.slot !== 'weapon') base *= { fine: 1.3, superior: 1.8, exceptional: 2.4 }[x.quality] || 1;
            const premium = (x.effects || []).reduce((total, e) => total + (e.id?.startsWith('fe_') ? 140 : e.condition ? 40 : 75), 0);
            // Rank and quality change the material price. Keep the effect premium separate.
            const scales = options.gearPrices;
            if (scales) base *= (scales[x.rank] ?? 1) * (scales[x.quality] ?? 1);
            base += premium * (x.rank === 'E' ? 2 : 1) * (scales?.effect ?? 1);
            // Restore decimal ties before the final gold rounding (650 × 1.15 = 747.5).
            if (scales) base = Math.round(base * 1e6) / 1e6;
        }
    }
    const factor = (Number(f.trade?.[trade]) || 1) * (Number(f.region?.[region]) || 1);
    return Math.max(1, Math.round(base * (1 + surcharge) * factor));
}

/**
 * A guideline price in copper for a profile (content gear instances.value): what an ordinary merchant would ask for an
 * item like it; a stronger variant of the same kind is worth more. Never a price itself: offers keep their own.
 */
export function valueOf(content, p) {
    if (p.kind === 'gear' && p.slot === 'weapon' && p.rank === 'E')
        return gearRetailPrice(content, p);
    const v = content.gear?.instances?.value || {};
    const f = rankFactor(content, p.rank) ** 2;
    if (p.kind === 'attack') return Math.max(1, Math.round(p.power * (v.attack_gold_per_power ?? 0.6) * (p.area ? v.area_factor ?? 1.5 : 1) * (p.uses ?? 1) * f / rankFactor(content, p.rank)));
    if (p.kind === 'restore') return Math.max(1, Math.round(p.amount * (v.restore_gold_per_point?.[p.resource] ?? 0.8) * (p.uses ?? 1) * f / rankFactor(content, p.rank)));
    if (p.kind === 'gear') return Math.max(1, Math.round(((p.atk || 0) + (p.matk || 0) + (p.def || 0) + (p.mdef || 0)) * (v.gear_gold_per_point ?? 8) * (p.balance === 114 && p.rank === 'F' && p.slot === 'weapon' ? (v.gear_quality_factor?.[p.quality] ?? 1) : 1) * f / rankFactor(content, p.rank)));
    return null;
}

/** List prices take precedence. Unlisted ranks use the existing profile valuation. */
export function gearRetailPrice(content, profile) {
    if (profile?.kind !== 'gear' || rankIndex(profile.rank, content) < 0) return null;
    if (profile.slot === 'weapon') {
        const pack = content.gear.instances;
        const listed = pack.weapon_prices?.[profile.rank]?.[profile.quality];
        if (listed != null) return listed;
        if (profile.rank === 'E') {
            const base = pack.weapon_prices.F[profile.quality] ?? pack.f_weapon_values[profile.quality] * pack.value.gear_gold_per_point;
            return Math.round(base * pack.market_factors.E);
        }
    }
    return profile.value_gold ?? valueOf(content, profile);
}

/**
 * The plausibility of a price for a profile: null when it lies within the guideline's span (content gear
 * instances.value.plausible, per unit), else a note for the audit. Merchants differ; nothing is refused for it.
 */
export function priceAudit(content, p, price_gold, qty = 1) {
    if (!p?.value_gold || !Number.isInteger(price_gold)) return null;
    const [lo, hi] = content.gear?.instances?.value?.plausible || [0.5, 2];
    const each = price_gold / Math.max(1, qty || 1);
    if (each >= p.value_gold * lo && each <= p.value_gold * hi) return null;
    if (p.kind === 'skill_source') return `${each} gold for a ${p.rank}-Rank ${p.title} is ${each < p.value_gold * lo ? 'far below' : 'far above'} the guideline of about ${p.value_gold} gold`;
    return `${each} gold for a ${p.quality} ${p.rank}-Rank ${p.kind === 'attack' ? `${p.title} (power ${p.power})` : p.kind === 'restore' ? `${p.title} (base potency ${p.amount})` : `${p.slot} (${['atk', 'matk', 'def', 'mdef'].filter((k) => p[k]).map((k) => `${k.toUpperCase()} ${p[k]}`).join(', ')})`} is ${each < p.value_gold * lo ? 'far below' : 'far above'} the guideline of about ${p.value_gold} gold`;
}

/**
 * The profile of a thing as it stands: its own snapshot; a loot piece of c.6.6.4 by its stored rank and gear values
 * (the one profile path, gearProfile); else null (an ordinary thing, or one established before snapshots: its kind's
 * standard profile, src/content.js).
 */
export function profileOf(content, o) {
    if (o?.profile?.kind) return o.profile;
    return o?.gear?.slot ? gearProfile(content, o) : null;
}

// ------------------------------------------------------------------------------------------------ .281 Etappe 6
// The one profile path of a piece of equipment (Wirtschaftsreview S3, B7, I5; ENT-364, ENT-316; Fachplan E §B4 and its
// supplement of 01.12.2026; Fachplan G §5.2): object or template → the piece worn → back to a concrete thing. The piece
// worn carries the complete profile snapshot of what it was made from (`profile`): Rank, quality, values, base and
// title, guide value and whatever a later profile holds (a trait of Fachplan G §5.1) go along without a change of code.
// The flat values beside it are what the fight, the sheet and the cards read (src/derived.js), the same numbers. The
// identity and the origin stay with the object behind the piece (`object`: held as consumed 'equipped' by Alaric, held
// by the person who wears it), so it goes back, is given, sold, surrendered or looted as that object; only a piece no
// object stands behind (a person's gear from their sheet, a template) becomes a new object, from its own profile. The
// Rank of the one who wears or wore it is never the piece's (B7).

const NO_PROFILE_SLOTS = ['ammo', 'container', 'quiver', 'clothing'];

/** A content gear template's profile by its id, the template's identity (I5: two templates may share a name). */
export function templateProfile(content, id) {
    const tpl = typeof id === 'string' ? content.items.get(id) : null;
    if (!tpl?.slot || NO_PROFILE_SLOTS.includes(tpl.slot)) return null;
    const p = { kind: 'gear', base: tpl.id, title: tpl.name, rank: tpl.rank || 'F', quality: 'common', slot: tpl.slot, family: tpl.family || null, atk: tpl.atk || 0, matk: tpl.matk || 0, def: tpl.def || 0, mdef: tpl.mdef || 0 };
    return { ...p, value_gold: valueOf(content, p) };
}

/**
 * Object, template or piece worn → its gear profile, or null (no gear). A template by its id; a thing or piece with a
 * snapshot by that snapshot (an explicit null: no gear); a thing or piece without one by its own stored values, its own
 * Rank (stored, else stated in its name, else F: the values of a piece without a Rank are F values) and quality
 * (stored, else common): a person's gear from their sheet, a creature's weapon, a loot piece of c.6.6.4.
 */
export function gearProfile(content, thing) {
    if (typeof thing === 'string') return templateProfile(content, thing);
    if (!thing || typeof thing !== 'object') return null;
    if (thing.profile !== undefined) return thing.profile?.kind === 'gear' ? thing.profile : null;
    if (thing.template) return templateProfile(content, thing.template);
    if (typeof thing.id === 'string' && content.items.get(thing.id) === thing) return templateProfile(content, thing.id);
    const g = thing.gear?.slot ? thing.gear : thing.slot ? thing : null;
    if (!g || NO_PROFILE_SLOTS.includes(g.slot)) return null;
    const p = { kind: 'gear', base: thing.base ?? null, title: thing.title ?? null, rank: thing.rank || rankInName(thing.name,content) || 'F', quality: thing.quality || 'common',
        slot: g.slot, family: g.family || (g.slot === 'weapon' ? weaponFamily(content, thing.name) || 'melee' : null),
        atk: g.atk || 0, matk: g.matk || 0, def: g.def || 0, mdef: g.mdef || 0, ...(thing.requires_rank ? { requires_rank: thing.requires_rank } : {}) };
    return { ...p, value_gold: valueOf(content, p) };
}

/** Profile → the piece worn (sheet.equipment[slot]): its flat values and the whole snapshot. */
export function wornPiece(profile, { id, object = null, name }) {
    return { id, ...(object ? { object } : {}), name, rank: profile.rank, slot: profile.slot, family: profile.family ?? null,
        atk: profile.atk || 0, matk: profile.matk || 0, def: profile.def || 0, mdef: profile.mdef || 0,
        ...(profile.requires_rank ? { requires_rank: profile.requires_rank } : {}), profile };
}

/** A piece worn or a template → the concrete thing (object.created) when no object stands behind it, from its profile. */
export function pieceObject(content, piece, { id, holder, qty = 1, source }) {
    const profile = gearProfile(content, piece);
    const name = typeof piece === 'string' ? content.items.get(piece)?.name || piece : piece.name;
    return { id, kind: 'item', name, qty, holder, ...(profile ? { use: 'equipment', profile } : {}), source };
}

/**
 * The piece leaving `who`'s slot → back into their possession, as it is: a template to their sheet; the object behind
 * it to them (Alaric's from consumed 'equipped'; a person's object stays theirs); a piece no object stands behind as a
 * new object of its own profile. Never lost, never doubled.
 */
export function pieceReturn(s, content, who, slot, piece) {
    if (!piece) return [];
    if (typeof piece === 'string') return [{ t: 'item.changed', d: { id: who, item: piece, qty: 1, why: 'unequipped' } }];
    const o = piece.object ? s.objects?.[piece.object] : null;
    if (o) return o.holder?.consumed === 'equipped' ? [{ t: 'object.moved', d: { id: o.id, to: { entity: who } } }] : [];
    return [{ t: 'object.created', d: { object: pieceObject(content, piece, { id: freeObjectId(s, `obj.${who}.${slot}`), holder: { entity: who }, source: { how: 'unequipped', from: who } }) } }];
}

/**
 * .281 Etappe 6 (E1-N1; ENT-107, ENT-170; Fachplan E §B4): the quality tier drawn by the weights of a Rank's starter gear
 * (gear.json instances.npc_starter_quality[rank]) from key, deterministically (hash32, never the dice; the tiers in the
 * order of the quality table, so the order of the weights in the file decides nothing), or null (no weights: F keeps its
 * kit, D and above are not released).
 */
export function starterQuality(content, rank, key) {
    const weights = content.gear?.instances?.npc_starter_quality?.[rank];
    const tiers = weights ? (content.gear.instances.quality || []).map((q) => [q.tier, weights[q.tier] || 0]).filter(([, w]) => w > 0) : [];
    const total = tiers.reduce((n, [, w]) => n + w, 0);
    if (!total) return null;
    let r = parseInt(hash32(String(key)), 16) % total;
    return tiers.find(([, w]) => (r -= w) < 0)[0];
}

/**
 * .281 Etappe 6 (E1-N1): a kit item of a person's class (a content template) as the piece of a Rank above F, through the
 * one profile path: the kit item's base (the content gear base its name names, the longest), that Rank's values as an
 * offer of it has them (gearOfferProfile: E weapons e_weapon_values, armor the reference curve) and the quality drawn
 * from key (starterQuality). The piece worn carries the whole snapshot; its name is its quality and base ("Fine
 * Longsword"), its Rank is the profile's. null when the Rank has no weights or the kit item no base (the F kit stays).
 */
export function starterPiece(content, kitItem, rank, key) {
    const quality = kitItem ? starterQuality(content, rank, key) : null;
    const w = quality ? words(kitItem.name) : '';
    const base = quality ? gearBases(content).filter((b) => w.includes(words(b.name))).sort((a, b) => b.name.length - a.name.length)[0] : null;
    const profile = base ? gearOfferProfile(content, { base: base.id, quality, what: `${rank}-Rank` }) : null;
    if (profile?.kind !== 'gear' || profile.rank !== rank || profile.slot !== kitItem.slot) return null;
    const title = (t) => t.replace(/\b[a-z]/g, (c) => c.toUpperCase());
    const piece = mintGear(content,{},profile,{kind:'kit',key,base:base.id,label:'Adventurer’s kit'});
    return wornPiece(piece, { id: kitItem.slot === 'weapon' ? 'npc_weapon' : 'npc_armor', name: title(`${quality === 'common' ? '' : `${quality} `}${base.name}`) });
}

/**
 * Patch 7.1: may Alaric (or anyone of this level) use a ranked item? Up to his own Power-Rank (F uses F; E uses F and E),
 * or the Rank the item's profile names as its own requirement (an exceptional piece). Unranked things always.
 * @returns {null | string} why not
 */
export function rankRefusal(content, level, p) {
    const need = p?.requires_rank || p?.rank;
    if (!need) return null;
    const own = rankOf(level || 1, content);
    if (rankIndex(own, content) >= rankIndex(need, content)) return null;
    return `${p.title || 'it'} is ${/^[AEFS]/.test(p.rank) ? 'an' : 'a'} ${p.rank}-Rank item${p.requires_rank && p.requires_rank !== p.rank ? ` that needs Power Rank ${p.requires_rank}` : ''}; Alaric's Power Rank is ${own}: he may carry, keep or sell it, but not ${p.kind === 'gear' ? 'wear or wield' : 'activate'} it`;
}

/**
 * Patch 7.2: the restorative a thing is, as its profile: its own snapshot (kind restore, fixed when it was established),
 * else the standard of its kind by the words of its name (one established before 7.2); null for anything else, and
 * never an effect the story told of without the engine knowing the kind.
 */
export function restoreOf(content, o) {
    if (!o) return null;
    if (o.profile?.kind === 'restore' && Number.isFinite(o.profile.amount)) return o.profile;
    if (o.profile?.kind) return null;
    const p = itemProfile(content, { name: o.name, kind: o.kind || 'item' });
    return p?.kind === 'restore' ? p : null;
}

// The profile stores a fixed potency for trade. Both the receipt and every
// preview need the full dose for the drinker, before the missing-HP limit.
function restoreDose(content, p, maxHp) {
    if (p.resource !== 'hp') return p.amount;
    // HP scaling uses the standard F dose (30) as its unit.
    const pct = content.rules?.fe?.economy?.healPct;
    const rel = pct > 0 && ['F','E'].includes(p.rank) ? {pct,ref:30} : null;
    return rel ? Math.max(1, Math.round(maxHp * rel.pct * p.amount / (rel.ref || 30))) : p.amount;
}

export function restoreText(state, content, p, who = 'pc') {
    if (p?.kind !== 'restore') return '';
    const maxHp = p.resource === 'hp' && (state.encounter?.combatants?.[who]?.fixed?.max_hp ??
        deriveCharacter(state.entities[who].sheet, content).maxHp);
    return restoreDose(content, p, maxHp) + ' ' + p.resource.toUpperCase();
}

/**
 * Patch 7.2: may Alaric drink it now, and what does it do? One of his own resources, never above its maximum; refused
 * (nothing used up) at the maximum, as a draught that does nothing is no action of his. A Rank requirement only where
 * the item's profile names one (requires_rank): the Core binds no restorative to a Power-Rank.
 * @returns {{refused: string} | {resource: string, amount: number, of: number, before: number, after: number, max: number}}
 */
export function restoreEffect(content, p, { level, current, max }) {
    if (p.requires_rank) {
        const no = rankRefusal(content, level, { ...p, rank: p.requires_rank });
        if (no) return { refused: no };
    }
    const r = p.resource;
    const before = current[r] ?? 0;
    if (before >= max[r]) return { refused: `his ${r.toUpperCase()} is full (${before}/${max[r]}): the ${p.title.toLowerCase()} would do nothing` };
    const gain = restoreDose(content, p, max.hp);
    const after = Math.min(max[r], before + gain);
    return { resource: r, amount: after - before, of: gain, before, after, max: max[r] };
}

/**
 * The fields a new object of Alaric's world carries for its behaviour: use, and for food its unit (portion) and the
 * minute it keeps until; Patch 7.1: an item with values of its own (gear, an attack item) its profile, fixed now. Spread
 * into object.created; a purchase carries the offer line's profile instead (src/v4/trade.js).
 */
export function itemTraits(content, { name, kind = 'item', unit = null, effect = null, teaches = null, balance = false }, minute, profile = undefined) {
    const own = profile !== undefined ? profile : itemProfile(content, { name, kind, effect, teaches, balance });
    const use = own?.kind === 'gear' ? 'equipment' : own?.kind === 'ammo' ? 'consumable' : useOf(content, { name, kind, unit });
    if (own) return { use, profile: own };
    if (use !== 'food') return { use };
    const p = patterns(content);
    const keep = keepsLong(content, { name }) ? p.keeps.preserved : p.keeps.fresh;
    return { use, unit: unit || 'portion', fresh_until: (minute ?? 0) + keep };
}

/** Has this food spoiled by now? */
export const spoiled = (s, o) => Number.isFinite(o?.fresh_until) && (s.clock?.minute ?? 0) > o.fresh_until;

/** Does this thing keep long (the item model's preserved food, the rule that also fixes its fresh_until above)? */
export const keepsLong = (content, o) => !!patterns(content).preserved?.test(words(o?.name));

// AP-02 (.300): a contract asks for a kind of goods by what the goods are (rules.json items.goods), never by a word of
// the name a story gave them: "three hardtack parcels, sealed in oil-paper" are provisions as "rations" are
/** A goods class of the item model ({use, keeps, label, text}), or null. */
export const goodsClass = (content, cls) => (cls && content?.rules?.items?.goods?.[cls]) || null;

/** Why this thing is not of the goods class now, or null when it is ("not food", "does not keep", "spoiled"). */
export function goodsWhy(s, content, o, cls) {
    const g = goodsClass(content, cls);
    if (!g || !o) return 'no such goods';
    if (g.use && useOf(content, o) !== g.use) return `not ${g.use}`;
    if (g.keeps === 'preserved' && !keepsLong(content, o)) return 'does not keep';
    return spoiled(s, o) ? 'spoiled' : null;
}
export const fitsGoods = (s, content, o, cls) => !goodsWhy(s, content, o, cls);

/** "3 portions", "1 portion", "2 flasks". */
export function unitsOf(n, unit) {
    if (!unit) return String(n);
    return `${n} ${n === 1 ? unit.replace(/s$/, '') : unit.endsWith('s') ? unit : `${unit}s`}`;
}

/** Small ordinary specialist stock: fixed offers, never a new seller, remote purchase or free equipment. */
// GPT-HU-04: market(id) is the seller's trade and region for priceOf (counter.js marketOf), the same as the counter's
export function openEquipmentStock(s, content, emit, market = () => ({})) {
    if (s.encounter || s.pending_combat?.length) return;
    const place = s.places[s.scene.at];
    if (!place || !/\b(?:smith|smithy|blacksmith|weaponsmith|armou?rer|fletcher|staffmaker|wandmaker|weapons?|armou?ry|workshop|shop|store|stall|forge)\b/i.test(place.name || '')) return;
    for (const id of s.scene.present || []) {
        const e = s.entities[id];
        if (e?.kind !== 'npc' || e.at !== s.scene.at || e.status === 'dead') continue;
        const occupation = Object.values(s.facts || {}).filter(f => f.s === id && f.p === 'occupation' && !f.until).map(f => f.o).join(' ');
        const role = normText(`${occupation} ${(e.descriptors || []).join(' ')}`);
        // Handel Stufe 1.1: das typisierte Gewerbe (delta-2.4-trade) vor den Mustern, die bis Stufe 3 Rückfall bleiben
        const typed = { smith: /fletcher/.test(role) ? 'bow' : 'sword', armor: 'chainmail', arcane: 'staff' }[e.trade];
        if (e.trade && !typed) continue;
        if (!typed && (!/\b(?:blacksmith|smith|weaponsmith|armou?rer|fletcher|staffmaker|wandmaker|weapon merchant)\b/.test(role) || /\b(?:former|retired|ex|not)\b/.test(role))) continue;
        const kind = typed || (/staffmaker|wandmaker/.test(role) ? 'staff' : /fletcher/.test(role) ? 'bow' : /armou?rer/.test(role) ? 'chainmail' : 'sword');
        // Handel Stufe 1.2 (Fachplan Handel 11 §3.1 Regel 4): je Händler und Warenschlüssel eine offene Zeile; eine erzählte
        // Engine-Zeile derselben Ware steht schon im Buch
        const held = new Set(Object.values(s.offers).filter((o) => o.status === 'open' && !o.bid && o.seller === id && o.at === s.scene.at)
            .flatMap((o) => o.lines.map((x) => x.profile?.gear_version ? wareKey(content,{...x.profile,effects:[]}) : x.key ?? (o.stock && x.profile ? wareKey(content, x.profile) : null))).filter(Boolean));
        for (const quality of ['fine', 'superior', 'exceptional']) {
            const key = `offer.gear.${slug(id)}.${slug(s.scene.at)}.${Math.floor(s.clock.minute / 1440)}.${quality}`;
            if (s.offers[key]) continue; // consumed stock stays consumed for this day, including replay
            const base = slug(kind);
            const plain = gearOfferProfile(content, {base, quality});
            if (held.has(wareKey(content, plain))) continue;
            const profile = mintGear(content,s,plain,{kind:'stock',key,base,label:e.name || 'Specialist stock'});
            const what = gearOfferName(profile);
            emit({ t: 'offer.created', d: { offer: { id: key, seller: id, at: s.scene.at, status: 'open', canon: false, stock: 'f_gear', turn: s.turn,
                lines: [{ id: 'l1', what, base, quality, kind: 'goods', equipment: true, qty: 1, price_gold: priceOf(content, profile, market(id)), profile, key: wareKey(content, profile), src: 'engine' }] } } });
        }
    }
}
