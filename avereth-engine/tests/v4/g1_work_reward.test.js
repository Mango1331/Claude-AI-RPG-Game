// G1 (GPT-Gegenreview Naturtest .305): the reward of a Guild contract follows the work it asks, not the strongest animal
// of the place. bero-c2/tavi-e: at Spill House (Glassmere) a false signal, a haul road and a farrier's escort paid as a
// level-12 fight (475 gold, 1800 XP). Work without a fight is paid by the area's danger and the distance (rules
// guild.reward.work); a fight with the area's animals keeps their level, so demanding F work stays well paid.
import test from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from './patch8_lib.js';
import { content } from './chain_lib.js';
import { FAMILIES, worldView, offerWhy, contractReward } from '../../src/v4/quests/index.js';
import { today } from '../../src/v4/domain.js';

const GLASSMERE = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Glassmere, Caelreth`';
const g = await campaign(content, { seed: 7, greeting: GLASSMERE });
const s = g.state();
const branch = Object.values(s.places).find((p) => p.name === 'Glassmere').id;
function board(rank) {
    const w = worldView(s, content, { branch, rank, day: today(s) });
    const rows = FAMILIES.flatMap((f) => f.offers(w).filter((o) => !offerWhy(w, o, new Set())).map((o) => ({ family: f.id, o, r: contractReward(content, o, s) })));
    return { w, rows };
}
const { w, rows } = board('Novice');
const at = (family, place) => rows.find((x) => x.family === family && x.o.frame.title.endsWith(`· ${place}`));

test('G1: at one place, work without a fight is paid below the fight, more than in a safe area', () => {
    const fight = at('reclaim', 'Spill House');
    assert.ok(fight, 'the yard with the animals is on the board');
    for (const family of ['interrupt', 'open', 'escort']) {
        const x = at(family, 'Spill House');
        assert.ok(x, family);
        assert.ok(x.o.level < fight.o.level, `${family}: level ${x.o.level} below the fight's ${fight.o.level}`);
        assert.ok(x.r.pay_gold < fight.r.pay_gold && x.r.xp < fight.r.xp, `${family}: ${x.r.pay_gold} gold / ${x.r.xp} XP`);
        const site = x.o.parts[0].site;
        assert.equal(x.o.level, w.workLevel(site));
        // the area's danger still counts: never below the same work where nothing dangerous lives
        assert.ok(x.o.level >= 1 + (site.ring || 0));
    }
    // the reported case: no longer 475 gold / 1800 XP (L1 → L6 in one turn-in)
    assert.notEqual(at('interrupt', 'Spill House').r.pay_gold, 475);
});

test('G1: a fight with the area\'s animals keeps their level (a demanding F contract stays possible)', () => {
    for (const family of ['reclaim', 'capture']) {
        for (const x of rows.filter((r) => r.family === family)) {
            const animal = x.o.parts.find((p) => p.animal)?.animal;
            assert.equal(x.o.level, animal.levels[0], `${family} ${x.o.frame.title}`);
        }
    }
    assert.ok(rows.some((x) => x.o.combat && x.o.level >= 12 && x.r.pay_gold >= 350), 'a high-level F fight is still on offer');
});

test('G1: a search at a landmark uses the same work level (distance and danger, not the strongest animal)', () => {
    const search = rows.filter((x) => x.family === 'recover');
    assert.ok(search.length);
    for (const x of search) assert.equal(x.o.level, w.workLevel(x.o.parts[0].site));
    assert.ok(search.every((x) => x.o.level < 12), search.map((x) => x.o.level).join(','));
});

// GPT-K307-01: the Proven floor must not turn simple F work into well-paid E work. Alderwatch (seed 7) has both:
// harmless searches near the town and convoy/road work in areas whose animals are themselves E (danger ≥ 15).
const ALDERWATCH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Alderwatch, Caelreth`';
const a = await campaign(content, { seed: 7, greeting: ALDERWATCH });
const as = a.state();
const abranch = Object.values(as.places).find((p) => p.name === 'Alderwatch').id;
const offersOf = (rank) => {
    const w = worldView(as, content, { branch: abranch, rank, day: today(as) });
    return { w, all: FAMILIES.flatMap((f) => f.offers(w).map((o) => ({ family: f.id, o, why: offerWhy(w, o, new Set()) }))) };
};

test('G1/K307-01: an F search stays F work, an E area makes E work (one region, two boards)', () => {
    const [lo, hi] = content.rules.guild.rank_levels.Proven;
    const work = ['interrupt', 'open', 'escort', 'rescue', 'recover', 'reach'];
    const proven = offersOf('Proven'), novice = offersOf('Novice');
    const rows = proven.all.filter((x) => work.includes(x.family));
    // the floor no longer lifts a harmless search: it keeps its own level and is not Proven work
    const harmless = rows.filter((x) => proven.w.dangerAt(x.o.parts[0].site) < lo);
    assert.ok(harmless.length, 'F searches near Alderwatch exist');
    for (const x of harmless) {
        assert.ok(x.o.level < lo, `${x.family} ${x.o.frame.title}: L${x.o.level}`);
        assert.match(x.why, /is not Proven work/);
    }
    const harmlessSearch = harmless.find((x) => x.family === 'recover' && proven.w.dangerAt(x.o.parts[0].site) === 1);
    assert.ok(harmlessSearch, 'a search in a harmless area');
    // the same search on the Novice board: F level, F pay (not 380 gold for a lost seal)
    const same = novice.all.find((x) => x.o.frame.title === harmlessSearch.o.frame.title);
    assert.ok(same && !same.why && same.o.level < 10 && contractReward(content, same.o, as).pay_gold < 150);
    // real E work: an area whose animals are E gives the work an E level, inside the band
    const eWork = rows.filter((x) => !x.why);
    assert.ok(eWork.length, 'Proven non-fight work is on offer');
    for (const x of eWork) {
        assert.ok(proven.w.dangerAt(x.o.parts[0].site) >= lo, `${x.family} ${x.o.frame.title}`);
        assert.ok(x.o.level >= lo && x.o.level <= hi, `${x.family} ${x.o.level}`);
    }
});
