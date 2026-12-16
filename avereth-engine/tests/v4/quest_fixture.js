// Test fixture family (Questarchitektur, research 09 §3.3): a test's scripted listings, written in the shape the removed
// Board generator answered, become engine offers through the same block builders every family uses. The engine still
// checks, picks, books, counts and pays them; only the choice of targets and the frame come from the fixture.
//   hunt     an objective DEFEAT with a qty (habitat: species, anchor, min_level, max_level): a population of the
//            fixture on the hall's countryside (its levels, a group as large as the qty, the body plan of its species as
//            content.js speciesAnchor resolves it; a species without one gives no notice)
//   clear    an objective naming "<Dungeon>, level N" (or a task "level N of the <Dungeon>"): the level the Guild knows
//   v2       anchors and objectives with block REACH/RECOVER: the site of that name where the world has it, else the
//            first landmark in reach the fixture has not used; the thing by its name and description; the parts in
//            the listing's order (anchor keys stay the engine's: site, thing)
// Other verbs (deliveries, escorts, errands) have no block and no offer: the board posts none of them.
// While a test gives listings, the real families weigh 0 and the board holds the fixture's notices and the engine's
// binding start fight of a first F board (as the old engine added its introductory hunt). Without listings the content
// is the product's.
import { normText, slug } from '../../src/util.js';
import { speciesAnchor } from '../../src/content.js';
import { rec } from '../../src/host.js';
import { umlandOf, placeName } from '../../src/v4/domain.js';
import { FAMILIES } from '../../src/v4/quests/index.js';

const SINGULAR = (t) => normText(t).replace(/ies$/, 'y').replace(/(?<!s)s$/, '');
const levelOf = (l) => {
    for (const o of l.objectives || []) {
        const m = /^(.+?),\s*level\s+(\d+)\b/i.exec(o.where || '');
        if (m) return { name: m[1], floor: Number(m[2]) };
    }
    const m = /level\s+(\d+)\s+of\s+(?:the\s+)?(.+?)[.]?$/i.exec(l.task || '');
    return m ? { name: m[2], floor: Number(m[1]) } : null;
};

/** One fixture listing as an offer of the world view w, or null (no block for it). used: landmarks already given. */
export function fixtureOffer(w, l, used = new Set()) {
    const frame = { title: l.title, client: l.client || 'the Guild desk', why: l.task || null };
    const terms = (o, partial = undefined) => {
        if (!o) return null;
        const out = { ...o, frame, keys: [...o.keys, `fixture:${normText(l.title)}`] };
        if (Number.isInteger(l.level)) out.level = l.level;
        if (l.qtype) out.qtype = l.qtype;
        if (partial !== undefined) out.partial = partial;
        return out;
    };
    const blocks = (l.objectives || []).map((o) => o.block).filter(Boolean);
    if (blocks.length) {
        const anchor = (k) => (l.anchors || []).find((a) => a.key === k) || null;
        const siteA = (l.anchors || []).find((a) => a.kind === 'site');
        const thingA = (l.anchors || []).find((a) => a.kind === 'object');
        const named = siteA && Object.values(w.s.places).find((p) => normText(p.name) === normText(siteA.name));
        let site = named ? w.place(named.id) : null;
        if (!site) {
            site = w.sites().filter((x) => x.ring <= 1 && !used.has(x.atlas)).sort((a, b) => a.ring - b.ring || (a.name < b.name ? -1 : 1))[0] || null;
            if (!site) return null;
            used.add(site.atlas);
        }
        if (blocks.includes('RECOVER')) {
            const recover = (l.objectives || []).find((o) => o.block === 'RECOVER');
            const thing = anchor(recover.anchor) || thingA;
            const o = w.recover(site, { name: thing.name, desc: thing.desc || null }, { partial: !!l.partial });
            // the parts in the listing's order (its objective ids o1, o2 … follow it); the partial tier needs the REACH
            const order = (l.objectives || []).map((x) => x.block);
            const parts = [...o.parts].sort((a, b) => order.indexOf(a.block) - order.indexOf(b.block));
            const reach = parts.findIndex((x) => x.block === 'REACH');
            return terms({ ...o, parts }, l.partial ? { name: l.partial.name, needs: [reach] } : null);
        }
        if (blocks.includes('REACH')) return terms(w.reach(site));
        return null;
    }
    const lv = levelOf(l);
    if (lv) {
        const level = w.levels().find((x) => x.floor === lv.floor && normText(x.name).includes(normText(lv.name).replace(/^the /, '')));
        return level ? terms(w.clear(level)) : null;
    }
    const kill = (l.objectives || []).find((o) => o.verb === 'DEFEAT' && Number.isInteger(o.qty) && o.qty >= 1);
    if (!kill) return null;
    const umland = umlandOf(w.s, w.branch);
    if (!umland) return null;
    const h = l.habitat || {};
    const species = h.species || SINGULAR(kill.what);
    const levels = [h.min_level ?? l.level ?? 1, h.max_level ?? h.min_level ?? l.level ?? 1];
    // a population has a body plan (content.js speciesAnchor, as the engine resolves a species); without one, no hunt
    const anchor = w.content.anchors.get(h.anchor)?.id || speciesAnchor(w.content, species, h.anchor || null)?.id || null;
    if (!anchor) return null;
    const pop = { key: `population:${umland}#${normText(species)}`, area: { place: umland }, site: { place: umland, name: placeName(w.s, umland), ring: 0 },
        species, anchor, levels, group: [1, kill.qty], sign: null, landscape: null };
    // two notices of one kind are two fixture identities (the old generator's separate places); the population stays one
    const o = w.hunt(pop, { qty: kill.qty });
    return terms({ ...o, keys: o.keys.filter((k) => !k.startsWith('population:')) });
}

/** The fixture family over listings(): an array of fixture listings, or null (then it offers nothing). */
export function fixtureFamily(listings) {
    return {
        id: 'fixture',
        weight: 1,
        offers(w) {
            const used = new Set();
            return (listings() || []).map((l) => fixtureOffer(w, l, used)).filter(Boolean);
        },
    };
}

/**
 * The content of a test with scripted listings: the product's content with the fixture family; while listings() gives a
 * list the board is the fixture's (the real families weigh 0, its size the listings and the start fight).
 */
export function fixtureContent(content, listings) {
    const base = content.rules.guild.board;
    const on = () => Array.isArray(listings());
    const board = Object.create(base, {
        weights: { get: () => (on() ? { ...Object.fromEntries(FAMILIES.map((f) => [f.id, 0])), fixture: 1 } : { ...base.weights, fixture: 0 }), enumerable: true },
        size: { get: () => (on() ? listings().length + 1 : base.size), enumerable: true }, // and the start fight's place
    });
    const guild = Object.create(content.rules.guild, { board: { value: board, enumerable: true } });
    const rules = Object.create(content.rules, { guild: { value: guild, enumerable: true } });
    return Object.create(content, {
        rules: { value: rules, enumerable: true },
        quest_families: { value: [...(content.quest_families || []), fixtureFamily(listings)], enumerable: true },
    });
}

/** A board answer of the old shape ({listings, variable, fallback_hunt}) as the list of its notices. */
export const boardListings = (b) => (b ? [...(b.listings || []), ...(b.variable ? [b.variable] : [])] : null);

/**
 * Places of a test's world that its fixture listings name (the removed generator made them from the listing; the engine's
 * board binds only places the world has): each a place of the hall's countryside, unknown to Alaric until a notice names
 * it. Pushed into the last record with events (the precondition), as tests/v4/patch8_lib.js inject does.
 */
export function namedPlaces(g, names, { parent = 'loc.alderwatch.umland', kind = 'site' } = {}) {
    const s = g.state();
    const r = rec(g.chat.findLast((m) => m.extra?.avereth?.events));
    for (const name of names) {
        const id = `${parent}.${slug(name)}`;
        if (s.places[id]) continue;
        r.events.push({ t: 'place.created', d: { place: { id, name, kind, parent, realm: s.places[parent]?.realm ?? null, tags: [], known: 'unknown', reports: [], by: 'test', created: { turn: s.turn, minute: s.clock.minute } } } });
    }
}

/** A test's fixed payout: the pay band of a level pays this gold whatever the scope (rules guild.reward.pay_bands). */
export function payBand(content, level, gold) {
    const bands = content.rules.guild.reward.pay_bands;
    const i = bands.findIndex(([upto]) => level <= upto);
    bands[i] = [bands[i][0], gold, gold];
}
