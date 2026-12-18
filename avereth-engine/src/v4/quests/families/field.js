// Frames only. One site per population area where needed, never invent a species to fill a board.
import { hallOfSettlement } from '../../domain.js';
import { atlasPlaces } from '../../geography.js';
import { regionalProfiles } from '../../habitats.js';

const ranks = ['Novice', 'Proven'];
const by = end => ({ judge: 'by', end });
const cache = new WeakMap();
function locations(w) {
    if (cache.has(w)) return cache.get(w);
    const [lo, hi] = w.content.rules.guild.rank_levels[w.rank];
    const fits = p => p.levels[0] >= lo && p.levels[1] <= hi;
    const rows = [];
    for (const site of w.sites()) {
        const pop = regionalProfiles(site.wild.id).find(fits);
        if (pop) rows.push({ site, pop });
    }
    // A remote landscape may have suitable wildlife, but no named landmark.
    for (const pop of w.populations().filter(fits)) {
        if (!pop.site.atlas || rows.some(x => (x.site.wild?.id || x.site.atlas) === pop.site.atlas)) continue;
        rows.push({ site: { ...pop.site, area: pop.area }, pop });
    }
    cache.set(w, rows);
    return rows;
}

// Use named landmarks first. In regions without a suitable landmark, use only
// compatible terrain (atlas biome codes). Never turn a shrine into a workshop.
const works = ['farm', 'mill', 'kiln', 'pit', 'lodge'];
const route = [['ford', 'mill', 'farm', 'tent', 'lodge'], ['a', 'e', 'u', 'b', 'w', 'p', 'r']];
const settings = {
    reclaim: [works, ['w', 'p', 'r']],
    guard: [['farm', 'orchard', 'F'], ['a', 'e', 'u']],
    drive: [['farm', 'hut', 'lodge', 'tent'], ['a', 'e', 'u', 'b']],
    escort: [[...works, 'tent', 'ford'], ['a', 'e', 'u']],
    rescue: [['F', 'H', 'hut', 'tent', 'root', 'tree', 'cave'], ['w', 'p', 'u', 'e', 'r', 'h']],
    capture: [['F', 'H', 'tree', 'cave', 'pool'], ['w', 'p', 'u', 'e', 'r', 'h', 'm', 'a', 'b']],
    open: route, interrupt: route,
};
function suitable(w, id) {
    const [landmarks, terrain] = settings[id];
    const rows = locations(w);
    const named = rows.filter(({ site }) => landmarks.includes(site.type === 'site' ? site.detail : site.type));
    return named.length ? named : rows.filter(({ site }) => {
        const row = atlasPlaces.get(site.atlas);
        return row?.type === 'wild' && terrain.includes(row.biome);
    });
}

function local(id, frame) {
    return { id, ranks, weight: 1, offers(w) {
        const hall = hallOfSettlement(w.s, w.branch);
        if (!hall) return [];
        const rows = suitable(w, id);
        return rows.map(({ site, pop }) => {
            const key = site.atlas || site.place;
            const at = (block, fields, identity) => ({ block, site, keys: [`site:${key}`, `${identity}:${key}`], ...fields });
            const animal = { species: pop.species, anchor: pop.anchor, levels: [...pop.levels] };
            const reach = w.reach(site).parts[0];
            const travel = 360 + 720 * site.ring;
            const bring = (what, outbound, window, beast = null) =>
                at('BRING', { what, outbound, hall, window, animal: beast }, 'being');
            const { parts, title, client, why, scope = 0.5, fight = true } = frame({ site, at, animal, reach, travel, bring });
            // G1: a frame that meets the area's animals (free, guard, catch, drive) is paid at their level; work that only
            // passes through the area (bring a person, a feature) at the work level of its danger and distance (core.js)
            return { ...w.offer(parts, { level: fight ? pop.levels[0] : w.workLevel(site), qtype: 'standard', scope,
                frame: { title: `${title} · ${site.name}`, client, why } }), weight: Math.min(1, 6 / rows.length) };
        });
    } };
}

export default [
    local('reclaim', ({ at, animal, site }) => {
        const asset = site.detail === 'mill' ? 'the mill gearing' : site.detail === 'farm' ? 'the pressing gear' :
            atlasPlaces.get(site.atlas)?.biome === 'r' ? 'the quarry hoist' : 'the timber winch';
        return { title: 'The occupied yard', client: 'the yard foreman', why: 'the crew needs its machinery back intact',
            parts: [at('FREE', { animal, count: animal.levels[0] < 4 ? 2 : 1 }, 'occupied'), at('KEEP', { what: asset }, 'kept')] };
    }),
    local('guard', ({ at, reach, animal, travel }) => ({
        title: 'Until the relief arrives', client: 'the bee keepers', why: `${animal.species} tracks lead to the hives`,
        parts: [{ ...reach, window: by(travel) }, at('KEEP', { what: 'the hives', animal, presence: true, window: { judge: 'hold', end: travel + 120 } }, 'kept')],
    })),
    local('rescue', ({ bring, travel }) => ({
        title: 'Before the fever rises', client: 'the healers', why: 'a feverish gatherer needs help reaching the Guild infirmary',
        parts: [bring('the sick gatherer', false, by(2 * travel))], fight: false,
    })),
    local('escort', ({ bring }) => ({
        title: 'A guide for the farrier', client: 'the carters', why: 'their farrier is waiting in the Guild hall and needs a guide',
        parts: [bring('the travelling farrier', true)], fight: false,
    })),
    local('capture', ({ bring, animal }) => ({
        title: 'A living specimen', client: 'the field naturalist', why: 'the naturalist needs a live specimen for observation',
        parts: [bring(animal.species, false, null, animal)], scope: 0.7,
    })),
    local('drive', ({ at, animal, travel }) => ({
        title: 'Keep them off the drying racks', client: 'the tanners', why: 'drive them away alive before the hides are laid out',
        parts: [at('DRIVE', { animal, count: 1, window: { judge: 'at', end: travel + 120 } }, 'occupied')],
    })),
    local('open', ({ at, site }) => {
        const rocks = ['r', 'u'].includes(atlasPlaces.get(site.atlas)?.biome);
        return {
            title: 'Clear the haul road', client: 'the hauliers', why: 'the carts cannot get past the blockage',
            parts: [at('DISABLE', { what: rocks ? 'the fallen rocks' : 'the jammed logs', stat: 'STR' }, 'feature')], fight: false,
        };
    }),
    local('interrupt', ({ at, travel }) => ({
        title: 'Before the next convoy', client: 'the drovers', why: 'someone has signalled an unsafe detour',
        parts: [at('DISABLE', { what: 'the false signal', stat: 'INT', window: by(travel) }, 'feature')], fight: false,
    })),
    { id: 'supply', weight: 1, ranks, offers(w) {
        const client = 'the caravan kitchen';
        const large = w.rank === 'Proven';
        const qty = large ? 12 : 3;
        // AP-02 (.300): rations are a goods class (rules.json items.goods.provisions), not a word of a name
        const goods = w.content.rules.items?.goods?.provisions ? { goods: 'provisions', counts: w.content.rules.items.goods.provisions.text } : {};
        return [w.offer([{ block: 'SUPPLY', keys: [`supply:${client}:ration`], client, what: 'rations', qty, ...goods }], {
            level: large ? 15 : 2, qtype: 'minor', scope: 0.3,
            frame: { title: 'Provisions for the road', client, why: 'the next caravan is short of food' },
        })];
    } },
];
