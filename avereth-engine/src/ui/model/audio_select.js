// Fachplan IMM §6.1–§6.6 (Build .283; O4-B = ENT-388): which music and which ambient sound fit the situation of the
// confirmed state (atmosphere.js atmosphereSituation). Two independent channels. Pure: the tables below, the catalog's
// titles, the files SillyTavern lists and the player's lock or hand choice; nothing is played or stored here
// (src/ui/view/audio_engine.js plays). A fight changes the music only, never the ambient sound; a boss only by evidence.
import { mixedIndex } from '../../rng.js';
import { MEDIA_CATALOG as C } from './media_catalog.js';

const OUTDOORS = ['street', 'road', 'wild', 'gate'];

/** §6.2: the music category of a situation, first matching row (rows 2–13; row 1, lock and hand choice: musicChoice). */
export function musicCategory(sit) {
    if (!sit) return null;
    if (sit.combat?.kind === 'boss') return { cat: 'boss', row: 2 };
    if (sit.combat?.kind === 'fight') return { cat: 'combat', row: 3 };
    if (sit.frame === 'dungeon' || sit.frame === 'gate') return { cat: 'dungeon', row: 4 };
    if (sit.fn === 'guild_hall') return { cat: 'guild', row: 5 };
    // a taproom keeps its music at night; a guest room of an inn only by day and in the evening
    if (sit.fn === 'inn' || (sit.innRoom && sit.part !== 'night')) return { cat: 'inn', row: 6 };
    if (sit.part === 'night') return { cat: 'night', row: 7 };
    if (sit.fn === 'market' || sit.motif === 'market') return { cat: 'market', row: 8 };
    if (sit.town && sit.size === 'village') return { cat: 'village', row: 9 };
    if (sit.town) return { cat: 'settlement', row: 10 };
    if (sit.frame === 'road') return { cat: sit.part === 'evening' ? 'road_evening' : 'road', row: sit.part === 'evening' ? 11 : 12 };
    // the wilds; a roofed place out in the land (a hut, a mill's cellar) has no row of its own: the land around it
    return { cat: 'wilderness', row: 13 };
}

/** §6.5: the ambient category, first matching row (rows 2–12); null: silence. A fight is not in this table. */
export function ambientCategory(sit) {
    if (!sit) return null;
    if (sit.frame === 'dungeon') return { cat: 'dungeon', row: 2, key: sit.dungeon?.root || sit.place };
    if (sit.frame === 'inside') {
        if (sit.fn === 'smith') return { cat: 'smith', row: 3 };
        if (['guest_room', 'cottage', 'temple', 'library'].includes(sit.fn)) return { cat: null, row: 4 };
        return { cat: 'interior', row: 5 };
    }
    const out = OUTDOORS.includes(sit.frame);
    if (out && sit.rain) return { cat: 'rain', row: 6 };
    if (!sit.town && sit.camp) return { cat: 'camp', row: 7 };
    if (out && sit.motif === 'harbour') return { cat: 'water', row: 8 };
    // a river or a lake: one of the two water sounds, the same at the same place
    if (out && sit.motif === 'water') return { cat: mixedIndex(`water|${sit.place}`, 2) ? 'water' : 'river', row: 9 };
    if (out && sit.part === 'night') return { cat: 'outdoor_night', row: 10 };
    if (sit.frame === 'street') return { cat: 'settlement', row: 11 };
    return { cat: 'forest', row: 12 };
}

/** The titles of a category that have a file SillyTavern lists (names as /api/assets/get gives them, any case). */
export function availableTracks(ch, cat, files) {
    const have = new Set([...(files || [])].map((f) => String(f).split('/').pop().toLowerCase()));
    return ((ch === 'music' ? C.music_pools : C.ambient_pools)[cat] || []).filter((id) => C.tracks[id].files.some((f) => have.has(f)));
}

/** The first title of a category: per fight for the fight music, per Dungeon for its sound, else per campaign (§6.3, §6.4). */
export function startTrack(ch, sel, tracks, { campaign = null, fightKey = null } = {}) {
    if (!tracks.length) return null;
    const key = ch === 'music' && (sel.cat === 'combat' || sel.cat === 'boss') && fightKey ? `${campaign}|${fightKey}`
        : ch === 'ambient' && sel.key ? `${campaign}|${sel.key}` : `${campaign}|${ch}|${sel.cat}`;
    return tracks[mixedIndex(key, tracks.length)];
}

/** The file of a title to play: the first listed one the browser can play (an optional OGG copy before the original). */
export function trackFile(id, files, canPlay = () => true) {
    const have = new Map([...(files || [])].map((f) => [String(f).split('/').pop().toLowerCase(), String(f).split('/').pop()]));
    for (const f of C.tracks[id]?.files || []) {
        if (!have.has(f)) continue;
        const ext = f.split('.').pop();
        if (canPlay(ext) !== false) return have.get(f);
    }
    return null;
}

/**
 * The automatic choice of one channel for a situation, unless the player holds the channel: a lock holds its title in
 * every situation, the fight included; a hand choice holds until the situation's category changes (§6.2 row 1, §8.3).
 * Returns {cat, row, label, tracks, track, held}.
 */
export function channelChoice(ch, sit, files, { campaign = null, lock = null, hand = null } = {}) {
    const sel = ch === 'music' ? musicCategory(sit) : ambientCategory(sit);
    const label = (cat) => (cat ? C.labels[ch][cat] || cat : null);
    if (lock && C.tracks[lock]?.ch === ch) return { cat: C.tracks[lock].cat, row: 1, label: label(C.tracks[lock].cat), tracks: [lock], track: lock, held: 'lock' };
    if (!sel?.cat) return { cat: null, row: sel?.row ?? null, label: null, tracks: [], track: null, held: null };
    const tracks = availableTracks(ch, sel.cat, files);
    if (hand && hand.cat === sel.cat && tracks.includes(hand.track)) return { ...sel, label: label(sel.cat), tracks, track: hand.track, held: 'hand' };
    return { ...sel, label: label(sel.cat), tracks, track: startTrack(ch, sel, tracks, { campaign, fightKey: sit?.combat?.fightKey }), held: null };
}

/** Both channels at once (the bar and the player read the same). */
export function audioChoice(sit, files, { campaign = null, music = {}, ambient = {} } = {}) {
    return {
        music: channelChoice('music', sit, files?.music, { campaign, ...music }),
        ambient: channelChoice('ambient', sit, files?.ambient, { campaign, ...ambient }),
    };
}
