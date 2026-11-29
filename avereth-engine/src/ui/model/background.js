// E5 (UI masterplan §6.7, D6, F7): the scene background of the confirmed active state, as an ordered list of file stems
// (the first existing file wins). Pure: nothing is written, nothing hidden is read, no model is asked. Per step the
// variant of the time of day first (night 22–6, evening 19–22: settlement.js dayPart, PULSE's own source), then the
// plain one. A picture of the parent never covers the change between a Dungeon's gate and its inside.
//   1 the player's own picture of exactly this place (generated ids only within their campaign)
//   2 a Dungeon by where he is in it: at the gate …_gate, inside …_inside, for this Dungeon, then any Dungeon
//   3 the player's own picture of a place this one lies in (never inside a Dungeon)
//   4 a Guild hall · 5 the trade of the place (settlement.js placeTrade) · 6 on the road, in the wilds
//   7 the kind of place and the size of the settlement · 8 the default
import { dungeonOf, trueDungeonOf } from '../../v4/dungeon.js';
import { settlementOf, lineage } from '../../v4/domain.js';
import { settlementSize, dayPart, placeTrade } from '../../v4/settlement.js';

export const BACKGROUND_EXT = ['jpg', 'png', 'webp'];
const slug = (id) => String(id).replace(/^loc\./, '').replace(/[^a-z0-9]+/gi, '_').toLowerCase();

/** Is this place id the same in every campaign (lore, a Dungeon's section), or one the story made for this campaign? */
export function fixedPlace(s, content, id) {
    const p = s.places?.[id];
    if (!p) return false;
    // lore (by content), the engine's own (a Guild hall of a town) and a Dungeon's sections keep their id in every campaign
    return p.by === 'content' || p.by === 'engine' || p.by === 'dungeon' || Number.isInteger(p.section) || /\.l\d+_s\d+$/.test(id);
}
/** The key a picture of this place is stored under (the player's own list): fixed ids plain, generated ones per campaign. */
export const placeKey = (s, content, id, campaign) => (fixedPlace(s, content, id) || !campaign ? id : `${campaign}:${id}`);
/** The player's own picture of this place, if any (a generated place's picture only within its own campaign). */
export function manualFor(s, content, id, { manual = {}, campaign = null } = {}) {
    return manual[placeKey(s, content, id, campaign)] || null;
}

/** The candidate stems of the active state, most specific first, each with its reason. */
export function backgroundCandidates(s, content, { manual = {}, campaign = null } = {}) {
    const at = s?.scene?.at;
    const out = [];
    const part = s ? dayPart(s) : 'day';
    const push = (stem, why) => {
        if (!stem) return;
        const base = String(stem).replace(/\.(jpg|jpeg|png|webp)$/i, '');
        if (part === 'night') out.push({ stem: `${base}_night`, why });
        if (part === 'evening') out.push({ stem: `${base}_evening`, why });
        out.push({ stem: base, why });
    };
    if (!at || !s.places?.[at]) { push('avereth_default', 'default'); return out; }
    const p = s.places[at], root = trueDungeonOf(s, at), complex = dungeonOf(s, at), town = settlementOf(s, at);
    // 1 his own picture of exactly this place
    push(manualFor(s, content, at, { manual, campaign }), 'manual');
    // 2 a Dungeon: its gate and its inside apart
    if (root) {
        push(`avereth_${slug(root)}_${root === at ? 'gate' : 'inside'}`, 'dungeon');
        push(`avereth_dungeon_${root === at ? 'gate' : 'inside'}`, 'dungeon');
    } else if (complex && complex !== at) push('avereth_dungeon_inside', 'dungeon');
    // 3 his own picture of a place this one lies in (outside Dungeons only)
    if (!complex) for (const id of lineage(s, at).filter((x) => x !== at)) push(manualFor(s, content, id, { manual, campaign }), 'manual parent');
    // 4 a Guild hall
    if (!complex && lineage(s, at).some((x) => (s.places[x]?.tags || []).includes('guild_hall'))) push('avereth_guild_hall', 'guild hall');
    // 5 the trade of the place (cosmetic only)
    if (town && !complex && at !== town) { const trade = placeTrade(s, content, at); if (trade) push(`avereth_${trade}`, 'trade'); }
    // 6 on the road or in the wilds
    if (!town && !complex) push(p.kind === 'realm' || /^on the way to /i.test(s.scene?.place || '') ? 'avereth_road' : 'avereth_wilderness', 'travel');
    // 7 the kind of place and the size of the settlement
    if (town && !complex) {
        if (p.kind === 'interior') push('avereth_interior', 'kind');
        else if (at !== town) push('avereth_street', 'kind');
        push(`avereth_${settlementSize(s, content, at) || 'village'}`, 'size');
    }
    // 8 the default
    push('avereth_default', 'default');
    const seen = new Set();
    return out.filter((x) => (seen.has(x.stem) ? false : seen.add(x.stem)));
}

/** The file of the first candidate that exists among the files the player has (names as SillyTavern lists them). */
export function pickBackground(candidates, files) {
    const have = new Map([...files].map((f) => [String(f).toLowerCase(), f]));
    for (const c of candidates) for (const ext of BACKGROUND_EXT) {
        const f = have.get(`${c.stem}.${ext}`.toLowerCase());
        if (f) return { file: f, stem: c.stem, why: c.why };
    }
    return null;
}
