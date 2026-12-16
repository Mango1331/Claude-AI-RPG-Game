// Runtime V4, the live run of 30.09.2026 06:34 (build 4.0.8 of the ChatGPT experiment branch) replayed through the
// product's host path with the model's recorded answers (tests/v4/live_0930.json): registration, the Novice board, the
// escort of Aldsa's wool cart to Millbrook with the four wolves at the Ford Narrows, the turn-in in Tidecross and the
// tavern. What the run got wrong (docs/INTEGRATION_4_1.md): the board lost two listings in the reply that showed them
// (C1), twelve penned sheep became twelve combat profiles (C5), "*i nod and we continue*" found no journey to continue
// because the companions had fallen out of the scene, so the arrival at Millbrook was refused while the escort was
// booked ready in the same reply (C2-C4), taking the paid-out copper made a second, phantom "copper" (C6); four wolves
// and the escort left Alaric at 80 XP, short of Level 2.
// The recorded answers were written for the run's own course. Where this build asks differently, the replay gives
// the answer the request now asks for, and says so: message 51, where the catalog now shows JOURNEY READY. The dice
// differ from the run's after message 20 (the sheep no longer draw profiles), so the fight is played with the run's
// skills until it ends rather than blow by blow.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { answerOf, settledLand } from './replay_lib.js';
import { Chat4 } from './harness.js';
import { validateState } from '../../src/validate.js';
import { questXp, defeatXp } from '../../src/progression.js';
import { currentFacts } from '../../src/knowledge.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P3/4): ARRIVED below

const content = await loadContent();
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_0930.json'), 'utf8'));
const ESCORT = 'quest.shepherd_cart_to_millbrook';
// the answer the interpreter's request asks for now: the catalog of message 51 shows JOURNEY READY (the run's had none)
const NOW = { 51: [{ seq: 1, type: 'journey.continue', quote: 'we continue' }] };
// ADAPTED MOCK (Arch-P3/4, §13.4.3, §13.7.1): two recorded arrivals tools/extract_adapter.mjs loses – #44 has the scree
// only in expected.1 (no arrive delta, so no place line), #58 an arrive at the known ford (dropped as a default arrival,
// but his GO named no known place). In the JSON Lines contract both are the reached place as a place line alaric_here.
const FORD = 'loc.ford_narrows_on_the_river_road';
const ARRIVED = {
    44: (a) => ({ ...a, deltas: [...a.deltas, { seq: 99, type: 'arrive', at: a.expected['1'].at, forced_by: null }] }),
    58: (a) => `${toJsonLines(JSON.stringify(a))}\n${JSON.stringify({ type: 'place', ref: FORD, name: 'Ford Narrows on the River Road', kind: 'wilderness', known: 'here', alaric_here: true })}`,
};

async function replay() {
    const g = settledLand(new Chat4(content, { seed: fx.seed, greeting: fx.greeting, listings: fx.listings }));
    for (const m of fx.creation) await g.player(m);
    const at = {};
    const problems = [];
    const check = (i) => problems.push(...validateState(g.state(), content).map((p) => `${i}: ${p}`));
    let story = true;
    for (const t of fx.turns) {
        if (t.player !== undefined) {
            if (t.route === 'v3') {
                if (!g.state().encounter) { story = false; continue; } // the fight ended before the run's next blow
                const s = g.state();
                const named = /(Wolf [A-D])/.exec(t.player)?.[1];
                const alive = Object.values(s.encounter.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated);
                const target = alive.some((c) => c.label === named) ? named : alive[0].label; // the run's target, or one still standing
                at[t.i] = { prep: await g.player(t.player.replace(named, target)) };
                story = at[t.i].prep.action === 'context';
            } else {
                at[t.i] = { prep: await g.player(t.player, NOW[t.i] ?? t.commands), catalog: g.calls.filter((c) => c.purpose === 'interpret').at(-1)?.messages[1].content };
                story = at[t.i].prep.action === 'context';
            }
            at[t.i].state = g.state();
            check(t.i);
        } else if (story) {
            at[t.i] = { rec: (await g.reply(t.reply, ARRIVED[t.i] ? ARRIVED[t.i](answerOf(t)) : answerOf(t))).record }; // Arch-P3/4: ARRIVED (ADAPTED MOCK)
            at[t.i].state = g.state();
            check(t.i);
        }
        // the run's blows are spent and wolves still stand: the fight goes on with the run's skills until it ends
        if (t.i === 40) {
            for (let n = 0; n < 12 && g.state().encounter; n++) {
                const alive = Object.values(g.state().encounter.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated);
                await g.player(`*I Heavy Slash ${alive[0].label}*`);
                await g.reply('The blade comes around again.', { expected: {}, deltas: [] });
                check(`40+${n}`);
            }
        }
    }
    return { g, at, problems };
}

const { g, at, problems } = await replay();
const S = (i) => at[i].state;
const refused = (i) => (at[i].rec?.rejected || []).map((x) => x.rule);

test('the run replays on this build with the invariants intact after every message', () => {
    assert.deepEqual(problems, []);
    assert.equal(g.chat.filter((m) => m.extra?.avereth?.extraction?.status === 'failed').length, 0);
});

test('C5: the twelve penned sheep are one background fact; the four wolves at the ford are four profiles', () => {
    const s = S(20);
    assert.equal(Object.values(s.entities).filter((e) => e.kind === 'creature').length, 0);
    assert.deepEqual(currentFacts(s, (f) => f.p === 'background_fauna').map((f) => `${f.s}: ${f.o}`), ['loc.tidecross.cordwainer_row: 12 sheep']);
    const wolves = Object.values(S(26).entities).filter((e) => e.kind === 'creature' && e.anchor === 'wolf');
    assert.equal(wolves.length, 4);
    assert.ok(wolves.every((w) => w.profile && w.profile.max_hp > 0), 'locked before the first blow');
});

test('the fight: all four wolves fall; their locked DefeatXP reaches Alaric once', () => {
    const s = g.state();
    const wolves = Object.values(s.entities).filter((e) => e.kind === 'creature' && e.anchor === 'wolf' && e.species === 'wolf');
    assert.equal(wolves.length, 4);
    assert.ok(wolves.every((w) => w.status === 'dead'));
    const combat = g.chat.flatMap((m) => m.extra?.avereth?.events || []).filter((e) => e.t === 'xp.changed' && /^Combat XP/.test(e.d.reason));
    assert.deepEqual(combat.map((e) => e.d.amount), [4 * defeatXp(1, 'normal', 'F', content)]);
});
