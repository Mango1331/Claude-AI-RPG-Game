// Prototype C (4.3.0-c.6.6.5): living settlements (live 15.10.2026: the Ashbridge Market District at midday felt like an
// empty stage; a buyer for monster parts took a failed SEARCH and an hour; a market passer-by could not be attacked).
// Content rules.settlements holds the data; this module reads it:
//
//   size          a settlement's size (village, town, city) from its content sub; one the story created is a village
//   crowd         how busy its open streets are now (ambient: colour, never stored as people)
//   trades        the everyday trades its size has, found by day without a check; the shops the story already
//                 established for a trade (a place or the person working there) come first, so a known shop stays known
//   bystanders    the people of the crowd a fight among them needs as targets, made people only then (an attack on
//                 "the fishmonger", an area attack in the press of the market)
import { normText, slug, formatClock } from '../util.js';
import { settlementOf, placeName, lodgedAt } from './domain.js';
import { truth } from '../knowledge.js';
import { fixedAddress } from './geography.js';
import { mixedIndex } from '../rng.js';
import { tradeOf } from './counter.js';

const cfg = (content) => content.rules.settlements || null;

/** "village" | "town" | "city" for the settlement a place lies in, or null outside any settlement. */
export function settlementSize(state, content, at = state.scene?.at) {
    const c = cfg(content);
    const town = at ? settlementOf(state, at) : null;
    if (!c || !town) return null;
    return c.size_of[state.places[town]?.sub] || c.default_size;
}

/** "day" | "evening" | "night" by the clock. */
export function dayPart(state) {
    const h = Math.floor(((state.clock?.minute ?? 0) % 1440) / 60);
    return h >= 6 && h < 19 ? 'day' : h >= 19 && h < 22 ? 'evening' : 'night';
}

const atLeast = (content, size, min) => cfg(content).sizes.indexOf(size) >= cfg(content).sizes.indexOf(min);
const wordsRe = (spec) => new RegExp(`\\b(?:${spec})\\b`, 'i');

/**
 * .280 (Fable F6, W8): the word a place's name is about, its head noun: the last word before a preposition ("Temple
 * Square" is a square, "the weapon shop on the market square" a shop, "the alley behind the tavern" an alley). A word
 * elsewhere in the name ("Chapel Street", "Bishop's Square") or inside a word decides nothing. Shared by the town's
 * exposure here and the shelter of a place out in the land (pulse.js roofed).
 */
const PREPOSITION = /\s(?:on|of|by|at|in|near|behind|beside|under|above|below|over|across|past|along|outside|inside|off|before|beyond|upon|within|from|to|with)\s/;
export function headNoun(name) {
    const head = ` ${normText(String(name || '')).replace(/['’]s\b/g, ' ')} `.split(PREPOSITION)[0];
    return head.split(/[^\p{L}\p{N}-]+/u).filter(Boolean).at(-1) || '';
}

const ownWords = (words) => (words?.length ? new RegExp(`\\b(?:${words.join('|')})s?\\b`, 'i') : null);
// a building word at the end of a compound name is a building too (millhouse, gatehouse, boathouse, storeroom, workshop)
const ownEndings = (words) => (words?.length ? new RegExp(`[a-z](?:${words.join('|')})s?\\b`, 'i') : null);

/**
 * .278 B1 (1C, Fachplan B §3.3 K-b, U7, D5-A, D1-A): what a place of a settlement is, by the record's own marks in a
 * fixed order: 'street' (the settlement itself, a district), 'inside' (a room; the Guild hall; a lodging granted here; a
 * place the story made as a building, open: false; a building's name), 'open' (a place marked open: the start verge, a
 * place the story made as open ground, open: true; else, last, an open place's name: square, market, gate, bridge, quay,
 * verge … – a building's word wins: "the weapon shop on the market square" is a shop). null: nothing marks it (no
 * automatic safe lodging, pulse.js pauseSafety), or not in a settlement.
 */
export function townExposure(state, content, at = state.scene?.at) {
    const c = cfg(content);
    const p = state.places?.[at];
    if (!c || !p || !settlementSize(state, content, at)) return null;
    if (c.outdoor_kinds.includes(p.kind)) return 'street';
    if (p.kind === 'interior') return 'inside';
    const tags = p.tags || [];
    if (tags.includes('guild_hall')) return 'inside';
    if (tags.includes('open')) return 'open';
    if (lodgedAt(state, at)) return 'inside';
    if (p.open === true) return 'open';
    if (p.open === false) return 'inside';
    // .280 (Fable F6): last, the name's head noun (a building's word wins only as what the place is)
    const name = normText(p.name || ''), head = headNoun(p.name);
    if (ownWords(c.building_words)?.test(head) || ownEndings(c.building_endings)?.test(head)) return 'inside';
    if (ownWords(c.open_words)?.test(head) || (c.open_words || []).some((w) => w.includes(' ') && ` ${name} `.includes(` ${w} `))) return 'open';
    return null;
}

/** Is Alaric out in the open streets or open places of a settlement (not inside a building)? */
export function outdoorsInTown(state, content, at = state.scene?.at) {
    return ['street', 'open'].includes(townExposure(state, content, at));
}

/**
 * The people the crowd here would put into a fight now (0 inside, at night, in an empty village street). .278 B1 (1C,
 * D1-A): an open place counts its crowd only as far as it is plausibly busy: a public place where people gather (market,
 * square, gate, bridge, quay; rules.settlements.busy_words) as the street; a quieter open place (a verge, a green, a yard)
 * half of it; a deserted one (abandoned, empty …) nobody. No crowd is made up where the place has none.
 */
export function crowdCount(state, content) {
    const at = state.scene?.at;
    const exposure = townExposure(state, content, at);
    if (!['street', 'open'].includes(exposure)) return 0;
    const c = cfg(content);
    const full = c.bystanders[settlementSize(state, content)]?.[dayPart(state)] ?? 0;
    const name = normText(state.places[at]?.name || '');
    if (ownWords(c.deserted_words)?.test(name) || (state.places[at]?.tags || []).includes('deserted')) return 0;
    if (exposure === 'street') return full;
    return ownWords(c.busy_words)?.test(name) || (state.places[at]?.tags || []).includes('busy') ? full : Math.floor(full / 2);
}

/** A person's work as the story named it (the occupation, the role they came in with), not every passing description. */
export function workOf(state, e) {
    return [...Object.values(state.facts || {}).filter((f) => f.s === e.id && f.p === 'occupation').map((f) => f.o), e.descriptors?.[0]].filter(Boolean);
}

/**
 * The shops the story already established in this settlement for a trade: places whose name, or the work of the people
 * found there, fits the trade's words ("Shop with the Crossed Knife and Shears", its monster-parts shopkeeper).
 */
function knownShops(state, town, trade) {
    const re = wordsRe(trade.words);
    const out = [];
    for (const p of Object.values(state.places || {})) {
        if (p.id === town || settlementOf(state, p.id) !== town || !['site', 'interior', 'district'].includes(p.kind)) continue;
        const keepers = Object.values(state.entities || {}).filter((e) => e.kind === 'npc' && e.status !== 'dead' && whereIs(state, e) === p.id);
        const work = keepers.flatMap((e) => workOf(state, e));
        if (p.tags?.includes('trade:'+trade.key) || re.test(normText(p.name)) || work.some((w) => re.test(normText(w)))) out.push({ id: p.id, name: p.name, who: work.find((w) => re.test(normText(w))) || null });
    }
    return out;
}

/**
 * E5 (UI masterplan §6.7, F7 b): the trade a place of a settlement is known for, read only and only for the look of the
 * scene (a background image): first the work of the people found there, then the place's name, by the same trade words
 * the shop search uses (knownShops). Null when none fits. Never a game rule.
 */
export function placeTrade(state, content, place) {
    const c = cfg(content);
    const p = state.places?.[place];
    if (!c || !p) return null;
    const tagged = c.trades.find(t=>p.tags?.includes('trade:'+t.key));
    if (tagged) return tagged.key;
    const keepers = Object.values(state.entities || {}).filter((e) => e.kind === 'npc' && e.status !== 'dead' && whereIs(state, e) === place);
    const work = keepers.flatMap((e) => workOf(state, e));
    for (const w of work) { const t = c.trades.find((tr) => wordsRe(tr.words).test(normText(w))); if (t) return t.key; }
    return c.trades.find((tr) => wordsRe(tr.words).test(normText(p.name)))?.key || null;
}

/** Where a person is to be found: their place, the scene they are in, or the place of their latest memory there. */
function whereIs(state, e) {
    if (e.at) return e.at;
    if ((state.scene?.present || []).includes(e.id)) return state.scene.at;
    const mems = Object.values(state.memories || {}).filter((m) => (m.who || []).includes(e.id) && m.place);
    const last = mems.at(-1);
    return last ? Object.values(state.places || {}).find((p) => normText(p.name) === normText(last.place))?.id || null : null;
}

// K3 (pilot 01 B2, .176): the trades that sell equipment or ordinary wares (smith, leather, arcane, general) and the
// shop words of rules.settlements: a person whose role or a place whose name they name is a seller or a shop
const GEAR_TRADES = ['smith', 'leather', 'arcane', 'general'];
export function tradeVenueRe(content) {
    const c = cfg(content);
    if (!c) return null;
    return wordsRe([...c.trades.filter((tr) => GEAR_TRADES.includes(tr.key)).map((tr) => tr.words), c.shop_words].join('|'));
}

// K3 (pilot 01 B2, .176): the words of his own message that speak of buying, selling or equipment (never the reply's)
const GEAR_WORDS = /\b(?:shop|buy|sell|merchant|smith|blacksmith|gear|equipment|armou?r|weapon|shield|staff|staves|focus|sword|bow|robes?)\b/i;
/**
 * K3 (pilot 01 B2, .176), the one rule of an equipment trade THIS turn (moved here unchanged from src/context.js for the
 * catalogs of .281 Etappe 9; F-P7/ENT-325): a present seller's open equipment offer; or his own message speaks of buying
 * or selling gear (never the last reply's "armor" or "shield-sense") at a seller or a shop: a present person whose role
 * a gear trade or the shop words of rules.settlements name, or one with an open offer here, or the place he is at or
 * goes to by such a name; or his trade this turn (buy, sell, accepting an offer) together with such words. The first
 * talk with a smith before any offer exists is such a turn. Only on the semantic path (outcome c), ruleset 2, no fight.
 */
export function gearTradeTurn(state, content, { input = '', outcome = null } = {}) {
    if (state.encounter || !(outcome?.auth?.c || outcome?.c)) return false;
    const gearOfferHere = Object.values(state.offers || {}).some(o => o.status === 'open' && !o.bid && state.scene.present.includes(o.seller) && o.lines.some(l => l.profile?.kind === 'gear'));
    const gearWords = GEAR_WORDS.test(input || '');
    const venueRe = gearWords ? tradeVenueRe(content) : null;
    const roles = (id) => [state.entities[id]?.name, truth(state, id, 'occupation')[0]?.o, state.entities[id]?.role, ...(state.entities[id]?.descriptors || [])].filter((x) => typeof x === 'string');
    const sellerHere = gearWords && state.scene.present.some((id) => state.entities[id]?.kind === 'npc'
        && (Object.values(state.offers || {}).some((o) => o.status === 'open' && !o.bid && o.seller === id) || (venueRe && roles(id).some((t) => venueRe.test(normText(t))))));
    const shopPlace = gearWords && venueRe && [state.scene.at, ...(outcome?.auth?.gos || []).map((g) => g.to)].filter(Boolean)
        .some((id) => venueRe.test(normText(state.places?.[id]?.name || '')));
    const tradeTurn = gearWords && (outcome?.resolutions || []).some((r) => ['trade', 'offer.accept'].includes(r.type));
    // AP-09 (II-B Linn L14): his own step this turn to a seller or shop inside the place he is at ("I walk up to the smith
    // in the market": a GO within the place, no place node of its own) goes to it by such a name as well; until here the
    // first talk with the smith had no engine prices, the story named 8 gold and the offer then stood at 80
    const venueStep = gearWords && venueRe && (outcome?.resolutions || []).some((r) => r.type === 'go' && r.status === 'resolved' && venueRe.test(normText(r.quote || '')));
    return !!(gearOfferHere || sellerHere || shopPlace || tradeTurn || venueStep);
}

/** The trades a want names ("a store to sell the monster parts to" → monster parts); all of them when it names none. */
export function tradesWanted(content, text) {
    const t = normText(text);
    const hit = cfg(content).trades.filter((tr) => wordsRe(tr.words).test(t));
    return hit.length ? hit : cfg(content).trades;
}

/** Does a search look for an ordinary shop or service of a settlement (not a secret, an illegal dealer, a hidden way)? */
export function shopSearch(content, text) {
    const c = cfg(content);
    if (!c) return false;
    const t = normText(text);
    return !wordsRe(c.hidden_words).test(t) && (wordsRe(c.shop_words).test(t) || c.trades.some((tr) => tr.key !== 'market' && wordsRe(tr.words).test(t) && /\b(?:sell|buy|shop|store|find|look for|where)\b/.test(t)));
}

/**
 * What finding an ordinary trade here comes to, without a check: the trades the size has (known shops first), the ones
 * it has not (with the settlements of the realm that are large enough), and whether they are open now.
 * @returns {{line: string, minutes: number, town: string, trades: string[], open: string[]} | null} null outside a settlement
 */
export function findTrades(state, content, text) {
    const size = settlementSize(state, content);
    if (!size) return null;
    const town = settlementOf(state, state.scene.at);
    const part = dayPart(state);
    const wanted = tradesWanted(content, text);
    const here = [];
    const missing = [];
    for (const tr of wanted) {
        if (!atLeast(content, size, tr.min)) { missing.push(tr); continue; }
        const known = knownShops(state, town, tr);
        here.push(`${tr.name}${known.length ? ` — known: ${known.map((k) => `${k.name}${k.who ? ` (${k.who})` : ''}`).join(', ')}` : ''}`);
    }
    const bigger = (tr) => Object.values(state.places).filter((p) => p.kind === 'settlement' && p.realm === state.places[town]?.realm && p.id !== town && atLeast(content, cfg(content).size_of[p.sub] || cfg(content).default_size, tr.min)).map((p) => p.name).slice(0, 3);
    const lines = [];
    if (here.length) lines.push(`${placeName(state, town)} (${size}) has: ${here.join(' · ')}.`);
    for (const tr of missing) lines.push(`A ${size} like ${placeName(state, town)} has no ${tr.name.split(' (')[0]}${bigger(tr).length ? `; the nearest larger places that do: ${bigger(tr).join(', ')}` : ''}.`);
    const open = part === 'day' ? 'Open now: signs, open fronts and a question or two find them; no check.'
        : part === 'evening' ? 'Most fronts are closing for the evening; inns and taverns stay open.'
            : 'At night the shops are shut until morning; inns and taverns stay open.';
    // User24 (Fachplan §1.2): the trades found, as keys, and those open now, for the walk out to them (commands.js tradeWalk)
    const found = wanted.filter((tr) => !missing.includes(tr)).map((tr) => tr.key);
    return { line: `${lines.join(' ')} ${open}`, minutes: part === 'day' ? 10 : 5, town, trades: found, open: found.filter((k) => tradeOpenNow(state, k)) };
}

const counters = {
    inn:[['inn','innkeeper']],
    smith:[['smith','blacksmith']],
    herbs:[['herbs','alchemist']],
    goods:[['goods','general merchant']],
    arcane:[['arcane','magic merchant']],
    armor:[['armor','armorer']],
    game:[['smith','fletcher'],['loot','trophy buyer']]
};

export const shopJobs = role => Object.hasOwn(counters, role) ? counters[role] : null;

// A directory entry alone does not put the visitor behind the shop door.
export function shopFront(s, at) {
    const p = s.places?.[at], role = p && fixedAddress(s,at)?.role;
    return !!shopJobs(role) && role !== 'inn' && !lodgedAt(s,at) &&
        p.open !== false && p.kind !== 'interior' && !s.scene.present.some(id =>
            s.entities[id]?.source?.why === 'shop' && s.entities[id].at === at);
}

// Only mapped public counters have advertised hours. Private deals, inns and the Guild keep their own terms.
// CP316-02 (.317): the seller's trade as the counter reads it (tradeOf: his typed trade, else the known role and the
// place's own trade), so an older public trader closes with his shop too; a person with no trade (a private deal), the
// Guild's desk and an inn keep their own terms
export function shopClosed(state, party, projected = false, content = null) {
    if (tradeOpenNow(state,fixedAddress(state,state.scene?.at)?.role)) return false;
    const jobs=shopJobs(fixedAddress(state,state.scene?.at)?.role);
    if (!jobs) return false;
    if (projected) return true;
    const trade = state.entities?.[party]?.trade || tradeOf(state, party, content);
    return jobs.some(([job])=>job===trade);
}

/** User24: is a trade open now, as the FINDS line tells it (by day all; in the evening and at night inns and taverns). */
export function tradeOpenNow(state, key) {
    return dayPart(state) === 'day' || key === 'inn';
}

/**
 * The narrator's view of the settlement around Alaric (Prototype C): how busy the street is now and that the crowd is
 * colour, and outdoors the everyday trades of its size. '' outside a settlement.
 */
export function settlementLife(state, content) {
    const c = cfg(content);
    const size = settlementSize(state, content);
    if (!c || !size) return '';
    const town = settlementOf(state, state.scene.at);
    const part = dayPart(state);
    const out = outdoorsInTown(state, content);
    const lines = [`SETTLEMENT LIFE — ${placeName(state, town)} is a ${size}; ${formatClock(state.clock.minute).replace(/^Day \d+, /, '')}.`];
    if (out) {
        // .278 B1 (1C, D1-A): an open place is as busy as it plausibly is, never a crowd made up where it has none
        const open = townExposure(state, content) === 'open';
        const busy = crowdCount(state, content), full = c.bystanders[size]?.[part] ?? 0;
        // a quieter open place (a verge, a green: half the street's people) is told as quieter, not as the streets' crowd
        const how = !open ? `The street here is ${c.crowd[size][part]}`
            : busy && busy >= full ? `This open place is about as busy as the streets: ${c.crowd[size][part]}`
                : busy ? `This open place is quieter than the streets: people pass now and then, fewer than in the streets` : `This open place is quiet now: whoever is about is as the place has them; no crowd unless the story shows one`;
        lines.push(`${how}. The crowd is ambient: show it in passing (faces, voices, traffic, smells); it is no list of people, and nobody in it is stored or needs a name until they matter (Alaric speaks to them, they act, trade or are in danger).`);
        const trades = c.trades.filter((tr) => atLeast(content, size, tr.min));
        lines.push(`Everyday trades a ${size} has (no search needed to find them by day; Alaric chooses where he goes): ${trades.map((tr) => tr.name.split(' (')[0]).join(', ')}.`);
    } else lines.push('Inside: the town goes on outside; people come and go as the place would have them.');
    return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ character (G-K2)
/**
 * .281 Etappe 13 (G-K2 / I-P3; Fachplan G §7.1, Fachplan I §5, Beleg 04 §2–§4; ENT-155, ENT-200, ENT-221, ENT-290): the
 * established character of a content settlement, content/lore.json locations[].character (purpose, specialty, landmark,
 * custom, trades, institutions, site, pressures: seeds of what often presses there, never its current state, and its
 * view of adventurers). Stable: content, the same in every campaign and every telling; what presses there NOW is the
 * campaign's (the story, threads, rumours). Null for a settlement without one (a settlement the story made: its
 * catalogue, O-G12-A, is a later step). The one place a settlement's character is read (ENT-221: no second database).
 */
export function settlementCharacter(content, town) {
    const c = town ? content.locations?.get(town)?.character : null;
    return c && typeof c.specialty === 'string' && c.specialty ? c : null;
}

/**
 * Has Alaric been in this settlement, for its character line (Beleg 04 §3)? A place of the world he knows only by report
 * or has not learned of yet (known 'reported' or 'unknown') is not visited until he arrives there (known.js visitEvents
 * books 'visited' then). Every other status counts as visited: 'visited'; his start knowledge (no status: the start city
 * of a campaign with its verge, Guild hall and realm, Kanon E1-B, and every place of an older campaign that knew the
 * world from its start; Auftrag .281 Etappe 13 "Die Startstadt gilt auch bei Startwissen als besucht", Fachplan I §5.4);
 * and a report proved false (no arrival turns it into 'visited', so its first visit could never end). Derived from the
 * booked state alone: no event and nothing stored, the same after swipe and reload; a revision that takes back the
 * arrival takes the visit with it.
 */
export function settlementVisited(state, town) {
    const p = state.places?.[town];
    return !!p && p.known !== 'reported' && p.known !== 'unknown';
}

/**
 * The settlement whose character line this turn's narrator block carries, and its form (Beleg 04 §3, Fachplan G TG25):
 *   arrival  the turn's last GO, authorized and not stopped short (no stop or halt of a GO of the turn, no PULSE halt: the
 *            rule of the arrival cards, context.js arrivalPeople), goes to a known place of a settlement other than the
 *            one he is in now (the block is written before the reply books the arrival): the full line on his first
 *            visit, the short form on any later arrival from outside
 *   start    the first story turn of the campaign (the one after character creation) in the settlement he starts in,
 *            unless the turn takes him to a known place outside it: the start city counts as visited (Startwissen), so
 *            its short form, no first-visit line
 *   null     anything else: inside the settlement nothing is repeated, its quarters and places get no line of their own
 * Only a settlement with a content character. Booked facts only (the outcome and the state), never prose.
 * @returns {{town: string, first: boolean, why: 'arrival'|'start'} | null}
 */
/**
 * .282 K8 (GPT-281-E13-01/02): the steps of this turn he may reach, in their order: his GO and journey.continue steps the
 * engine authorized, up to the first one refused, stopped (a trap's, a way's) or halted on the road (the leg PULSE
 * decided): a refusal or a halt ends the chain where it stands, the steps before it stay. Booked facts only.
 */
export function arrivalChain(outcome) {
    const gos = outcome?.auth?.gos || [];
    const pulse = outcome?.auth?.pulse;
    const out = [];
    for (const r of (outcome?.resolutions || []).filter((x) => x.type === 'go' || x.type === 'journey.continue')) {
        if (r.status !== 'authorized') break;
        const step = gos.find((g) => g.seq === r.seq);
        if (!step || step.stop || step.halt || (pulse?.halt && (pulse.leg == null || pulse.leg === step.seq))) break;
        out.push(step);
    }
    return out;
}
export function characterOccasion(state, content, outcome) {
    const here = settlementOf(state, state.scene?.at);
    // the place the chain ends at (a round trip back to where he is gives none; one line at most)
    const step = arrivalChain(outcome).filter((g) => g.to && state.places?.[g.to]).at(-1) || null;
    const to = step?.to || null;
    const dest = to ? settlementOf(state, to) : null;
    if (to && dest !== here) {
        if (!dest || !settlementCharacter(content, dest)) return null;
        return { town: dest, first: !settlementVisited(state, dest), why: 'arrival' };
    }
    const firstStory = state.creation?.turn != null && state.turn === state.creation.turn + 1;
    // .282 K12c (E3-C, ENT-380): the first story turn introduces the start city once, compactly (start: no first visit)
    if (firstStory && here && settlementCharacter(content, here)) return { town: here, first: !settlementVisited(state, here), why: 'start', ...(settlementVisited(state, here) ? { intro: true } : {}) };
    return null;
}

// the closed list of Beleg 04 §2.1 (on_adventurers), as the line says it
const VIEW_OF_ADVENTURERS = Object.freeze({ needed: 'Adventurers are needed here.', useful: 'Adventurers are useful here.', tolerated: 'Adventurers are tolerated here.', wary: 'Adventurers are viewed warily here.' });

/**
 * The character line (Beleg 04 §3). First visit: purpose, specialty, landmark and custom, ONE of its pressures (a seed,
 * chosen by the campaign seed and the settlement's id with the shared mixed reading, rng.js mixedIndex, ENT-295: the
 * same over swipe, reload and revision, never a roll of the dice) and its view of adventurers. Short form (a later
 * arrival, the start city): landmark and custom, the same bridge every time. What the story has already shown stays
 * (a running campaign is not migrated). '' for a settlement without a character.
 */
export function characterLine(state, content, { town, first, intro = false }) {
    const c = settlementCharacter(content, town);
    if (!c) return '';
    const marks = [c.landmark ? `Landmark: ${c.landmark}.` : '', c.custom ? `Custom: ${c.custom}.` : ''];
    const keep = 'Use where the story has not already shown otherwise.';
    // .282 K12c (E3-C, ENT-380): the start city once, compactly – specialty, landmark and custom of a place he already
    // knows (Startwissen): no "first visit", no purpose, pressure or view, no new visit count; later the short form
    if (intro) return [`SETTLEMENT — ${placeName(state, town)}, where his story begins: known for ${c.specialty}.`, ...marks, keep].filter(Boolean).join(' ');
    if (!first) return [`SETTLEMENT — ${placeName(state, town)}.`, ...marks, keep].filter(Boolean).join(' ');
    const seeds = (c.pressures || []).filter((x) => typeof x === 'string' && x);
    const seed = seeds.length ? seeds[mixedIndex(`${state.rng?.seed ?? 0}:${town}:pressure`, seeds.length)] : null;
    return [`SETTLEMENT — ${placeName(state, town)}, first visit:${c.purpose ? ` ${c.purpose}.` : ''} Known for ${c.specialty}.`, ...marks,
        seed ? `Often pressing here: ${seed}.` : '', VIEW_OF_ADVENTURERS[c.on_adventurers] || '', keep].filter(Boolean).join(' ');
}

const PERSON = /\b(?:man|woman|men|women|boy|girl|child|kid|person|people|someone|somebody|passer-?by|passers-?by|stranger|bystanders?|onlookers?|crowd|folk|citizens?|townsfolk|villagers?|peasants?|farmers?|merchants?|traders?|vendors?|stallholders?|shopkeepers?|[a-z]+mongers?|bakers?|butchers?|porters?|carters?|drivers?|guards?|watchm[ae]n|beggars?|pickpockets?|thie(?:f|ves)|urchins?|sailors?|dockers?|labou?rers?|workers?|smiths?|apprentices?|priests?|monks?|nobles?|ladies|lady|lords?|gentlem[ae]n|old (?:man|woman)|drunks?|maids?|servants?|cooks?|innkeepers?|barkeeps?|minstrels?|bards?|elves|elf|dwarfs?|dwarves|orcs?|halflings?|gnomes?)\b/i;
const CREATURE = /\b(?:rats?|dogs?|hounds?|wolf|wolves|cats?|horses?|mules?|oxen|ox|cows?|pigs?|goats?|sheep|chickens?|birds?|crows?|pigeons?|beasts?|monsters?|creatures?|snakes?|spiders?)\b/i;

/** Is this description a person of the crowd (not an animal, not a creature)? */
export const personWords = (ref) => PERSON.test(String(ref || '')) && !CREATURE.test(String(ref || ''));

/**
 * Events that make people of the crowd for a fight among them: one person a single attack names ("the fishmonger"),
 * or the people standing closest for an area attack, ENGAGED with him. Each is an ordinary townsperson (template
 * commoner), present and relevant; nothing else about them is decided.
 * @returns {{events: object[], ids: string[]}}
 */
export function bystanderEvents(state, content, { ref = null, count = 1 } = {}) {
    const events = [];
    const ids = [];
    const taken = new Set(Object.keys(state.entities || {}));
    const names = ref ? [ref] : Array.from({ length: count }, () => 'bystander');
    for (const [i, n] of names.entries()) {
        const base = `npc.${slug(String(n).replace(/^(?:the|a|an|that|this)\s+/i, '')) || 'bystander'}`;
        let id = base;
        for (let k = 2; taken.has(id); k++) id = `${base}_${k}`;
        taken.add(id);
        ids.push(id);
        const what = String(n).replace(/^(?:the|a|an|that|this)\s+/i, '').toLowerCase().slice(0, 40);
        events.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name: null, descriptors: [what], traits: '', status: 'alive', location: state.scene.location, at: state.scene.at, created: { turn: state.turn, minute: state.clock.minute }, source: { kind: 'engine', why: 'crowd' }, card: {}, template: 'commoner' } } });
        events.push({ t: 'scene.entered', d: { id, band: ref ? 'SHORT' : 'ENGAGED' } });
        events.push({ t: 'scene.tactical', d: { id, relevant: true, threat: false } });
        if (ref && i === 0) events.push({ t: 'scene.awareness', d: { id, level: 'aware' } });
    }
    return { events, ids };
}
