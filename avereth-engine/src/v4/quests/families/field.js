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
    const options = named.length ? named : rows.filter(({ site }) => {
        const row = atlasPlaces.get(site.atlas);
        return row?.type === 'wild' && terrain.includes(row.biome);
    });
    // The early field route can also start on an actual outdoor hunting ground.
    // Preserve all existing choices, site identity and the family's terrain checks.
    const entry = w.content.rules.fe?.board?.entry;
    const expand = entry === 2 ? ['capture', 'drive'].includes(id) : entry === 3 && id === 'capture';
    if (w.rank === 'Novice' && expand) {
        const sites = new Set(options.map(x => x.site.atlas));
        for (const pop of w.populations()) {
            const row = atlasPlaces.get(pop.site.atlas);
            if (pop.levels[1] > 7 || row?.type !== 'wild' || !terrain.includes(row.biome) || sites.has(row.id)) continue;
            sites.add(row.id);
            options.push({ site: { ...pop.site, area: pop.area }, pop });
        }
    }
    return options;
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
            // A named crossing has a real destination, with a scout at this hall.
            // Booking measures the approach and falls back to the single job if unmapped.
            if (id === 'open' && site.atlas && site.type !== 'wild') {
                const terms = { level: w.workLevel(site), qtype: 'standard', scope };
                const scout = bring('the road scout', true);
                return { ...w.offer([scout, ...parts], { ...terms, frame: { title: `Reopen the Crossing · ${site.name}`, client,
                    why: 'Clear the shortcut for future journeys OR guide our scout there by the detour. The scout can mark the way, but the obstruction stays. One payment at this hall.' } }),
                    fullPaths: [{ key: 'clear', needs: [1] }, { key: 'escort', needs: [0] }],
                    crossing: { site: site.atlas, obstacle: 1, escort: 0 },
                    fallback: w.offer(parts, { ...terms, frame: { title: `${title} · ${site.name}`, client, why } }),
                    weight: Math.min(1, 6 / rows.length) };
            }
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
        return { title: 'Reclaim the Workyard', client: 'the yard foreman', why: 'The crew fled when animals moved into the yard. Clear them out and keep the machinery intact.',
            parts: [at('FREE', { animal, count: animal.levels[0] < 4 ? 2 : 1 }, 'occupied'), at('KEEP', { what: asset }, 'kept')] };
    }),
    local('guard', ({ at, reach, animal, travel }) => ({
        title: 'Guard the Hives', client: 'the beekeepers', why: `Tracks lead straight to our hives. Stand guard until the relief crew arrives.`,
        parts: [{ ...reach, window: by(travel) }, at('KEEP', { what: 'the hives', animal, presence: true, window: { judge: 'hold', end: travel + 120 } }, 'kept')],
    })),
    local('rescue', ({ bring, travel }) => ({
        title: 'Rescue a Stranded Gatherer', client: 'the healers', why: 'A gatherer is stranded with a high fever, too weak to make the return trip alone. Escort the patient back to the guild hall for treatment.',
        parts: [bring('the sick gatherer', false, by(2 * travel))], fight: false,
    })),
    local('escort', ({ bring }) => ({
        title: 'Escort the Farrier', client: 'the carters', why: 'Our horses need new shoes. Guide the farrier from the guild hall along the exposed road.',
        parts: [bring('the travelling farrier', true)], fight: false,
    })),
    local('capture', ({ bring, animal }) => ({
        title: `Live Capture: ${animal.species.replace(/\b[a-z]/g, c => c.toUpperCase())}`, client: 'the field naturalist', why: 'I need a live specimen to study its behavior. Once you spot it, choose “Capture alive” for an Agility check. Bring it back alive to the guild hall.',
        parts: [bring(animal.species, false, null, animal)], scope: 0.7,
    })),
    local('drive', ({ at, animal, travel }) => ({
        title: 'Protect the Drying Racks', client: 'the tanners', why: 'Animals are nesting by the racks. Drive them away without killing them so we can lay out the hides.',
        parts: [at('DRIVE', { animal, count: 1, window: { judge: 'at', end: travel + 120 } }, 'occupied')],
    })),
    local('open', ({ at, site }) => {
        const rocks = ['r', 'u'].includes(atlasPlaces.get(site.atlas)?.biome);
        return {
            title: 'Clear the Haul Road', client: 'the hauliers', why: 'Our loaded carts cannot get through. Remove the obstruction so deliveries can resume.',
            parts: [at('DISABLE', { what: rocks ? 'the fallen rocks' : 'the jammed logs', stat: 'STR' }, 'feature')], fight: false,
        };
    }),
    local('interrupt', ({ at, travel }) => ({
        title: 'Remove the False Signal', client: 'the drovers', why: 'A false signal points herds toward an unsafe detour. Disable it before the next convoy passes.',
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
            frame: { title: 'Supply the Caravan', client, why: 'Our next caravan is short of food. Supply the missing rations for the journey.' },
        })];
    } },
];
