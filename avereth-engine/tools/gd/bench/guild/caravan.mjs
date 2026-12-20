// Candidate-only extensions. Eligibility, key collisions, offer draws, evidence,
// T1, custody, performance deduplication, payout and XP still belong to A0.
import { FAMILIES, boundKeys, offerWhy, contractReward } from '../../../../src/v4/quests/index.js';
import { contracts, listedToday } from '../../../../src/v4/domain.js';
import { deskStaff } from '../../../../src/v4/guild.js';
import { staffedDesk } from '../../../../src/v4/shop_staff.js';
import { knows } from '../../../../src/knowledge.js';

const family = id => FAMILIES.find(f => f.id === id);
const original = family('supply');
const field = (w, id) => {
    const bound = boundKeys(w.s);
    return family(id).offers(w).filter(o => !offerWhy(w, o, bound))
        .sort((a, b) => a.parts[0].site.ring - b.parts[0].site.ring);
};

// Trial 1. The existing half-payment is a choice, not a way to count two transactions.
function bundle(w) {
    const [food] = original.offers(w);
    const [road] = field(w, 'open');
    if (!road) return [food];
    const site = road.parts[0].site.name;
    return [w.combine(food, road, {
        partial: { name: 'Rations only', needs: [0] },
        frame: { title: 'Bread for the road · ' + site,
            why: 'Stock the wagons and clear the road at ' + site +
                '. Or hand in just the rations for half pay and half XP. Only the full job counts for promotion.' },
    })];
}

// Trial 2. A local delivery is a complete job. Price once, at publication.
// The small fee is half the lowest local minor job plus the shelf value of the provisions.
function local(w) {
    const [food] = original.offers(w);
    const ref = contractReward(w.content, { level: 1, qtype: 'minor', scope: 0 }, w.s);
    const goods = w.content.prices.goods.travel_rations.gold * food.parts[0].qty;
    const reward = { pay_gold: goods + Math.floor(ref.pay_gold / 2), xp: Math.floor(ref.xp / 2) };
    return [{ ...food, caravan: { reward }, frame: { ...food.frame,
        why: 'Pack the wagons here. Use your own supplies or buy them. This pays ' + reward.pay_gold +
            ' gold gross and ' + reward.xp + ' XP. Watch the board for possible road work.' } }];
}

export function linkSource(w) {
    // Limit this trial to a witnessed report at this very desk. No remote or private knowledge.
    const { s } = w;
    if (s.scene.at !== w.hall || !staffedDesk(s)) return null;
    const [clerk] = deskStaff(s);
    const jobs = contracts(s);
    if (jobs.some(q => q.family === 'caravan_road' && q.source.branch === w.branch
        && (q.status === 'active' || listedToday(s, q)))) return null;
    const q = jobs.findLast(q => q.family === 'supply' && q.caravan?.reward && q.source.branch === w.branch
        && q.rank === w.rank && q.status === 'completed' && q.result === 'full'
        && q.history.at(-1).at === w.hall && s.clock.minute - q.history.at(-1).minute <= 7 * 1440);
    if (!q || jobs.some(x => x.caravan?.parent === q.id)) return null;
    const fact = 'f.pc.completed.' + q.id;
    if (!knows(s, clerk, fact) || s.facts[fact]?.p !== 'completed_contract'
        || s.facts[fact].visibility === 'secret' || s.knowledge[clerk][fact].source !== 'witnessed') return null;
    return { parent: q.id, fact, clerk };
}

// One optional candidate, not an extra seat. Use the actual open/escort suitability
// and the same place for both. The alternate route leaves the roadblock standing.
export function onward(w) {
    const source = linkSource(w);
    if (!source) return [];
    const roads = field(w, 'open');
    const escorts = field(w, 'escort');
    const same = (r, e) => r.parts[0].site.atlas === e.parts[0].site.atlas;
    const road = roads.find(r => escorts.some(e => same(r, e))) || roads[0];
    if (!road) return [];
    const escort = escorts.find(e => same(road, e));
    const { site } = road.parts[0];
    const job = escort ? w.combine(road, { ...escort, parts: [{ ...escort.parts[0], what: 'the caravan scout' }] }) : road;
    const why = 'The supplies you delivered are packed. Clear the road at ' + site.name +
        (escort ? ' or take our scout there to lead a detour. One job, one payment. The detour leaves the obstruction.' : ' so the wagons can leave.');
    // One alternative costs the same as the other. The second option does not sum two fees.
    return [{ ...job, level: road.level, qtype: 'minor', scope: 0.3, weight: 1,
        caravan: { ...source, choice: !!escort }, frame: { title: (escort ? 'Two ways to ' : 'Road to ') + site.name,
            client: original.offers(w)[0].frame.client, why } }];
}

export function trial(base, version) {
    if (version === 'current') return base;
    if (!['bundle', 'split'].includes(version)) throw Error('Unknown experiment');
    const list = FAMILIES.map(f => f.id === original.id ? { ...f, offers: version === 'bundle' ? bundle : local } : f);
    if (version === 'split') list.push({ id: 'caravan_road', ranks: original.ranks, weight: 2, offers: onward });
    // Preserve the order of the normal families, including that of supply in a paired draw.
    return Object.create(base, { quest_families: { value: list } });
}

// A read-only prototype of one board line. It is generated from the signed terms,
// not the pitch. It does not replace the ordinary detail view or touch the client.
export function cue(q) {
    const phrase = id => {
        const o = q.objectives.find(x => x.id === id);
        if (o.block === 'SUPPLY') return o.qty + ' rations at desk';
        if (o.block === 'DISABLE') return 'clear ' + o.what + ' at ' + o.where;
        if (o.block === 'BRING') return 'guide ' + o.what + ' to ' + q.objectives.find(x => x.site === o.to).where;
        throw Error('Unsupported cue');
    };
    const all = ids => ids.map(phrase).join(' + ');
    const pay = a => a.pay_gold + ' G gross, ' + a.xp + ' XP';
    const full = q.tiers.full.map(all).join(' OR ') + ' · ' + pay(q.settle.full);
    if (q.tiers.partial) return full + ' / ' + all(q.tiers.partial.needs) + ' only · ' +
        pay(q.settle.partial) + ', no promotion credit';
    return full + (q.tiers.full.length > 1 ? ' · one payment' : '');
}
