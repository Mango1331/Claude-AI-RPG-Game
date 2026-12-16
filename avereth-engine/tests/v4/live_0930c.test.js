// Runtime V4, the live run of 30.09.2026 22:41 (build 4.1.4) replayed through the product's host path with the model's
// recorded answers (tests/v4/live_0930c.json): a Mage registers at Alderwatch, reads the Novice board, takes the boar
// cull and kills three boars. What the run got wrong (docs/INTEGRATION_4_1.md §12):
//   - "*i take the Cull the Gnaw Hide Boars at the Mill Road Turnips Quest and register it at the front dest*" was a
//     stealth check against the clerk (the "Hide" of the title): no quest.accept, the contract stayed on the board;
//   - the Board generator gave the cull a "TALK Harl Cotter to confirm the losses have stopped", which made it mixed work;
//   - the extractor stored "Contract registered and active; payout 60 cp …" as a quest note, and nobody told the
//     narrator that the contract was still listed;
//   - the "big boar" had the numbers of a common one (and gave its 12 XP).
// The replay gives the recorded answers. Where this build asks differently it says so: message 15 now goes to the
// interpreter, whose answer the run never got; the replay gives the one it asks for (quest.accept of the listing). The
// stealth check of message 15 took one die in the run, so the fight's dice shift by one draw: the fight is played with
// the run's commands against the boars that are actually there, and to its end.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { answerOf, settledLand } from './replay_lib.js';
import { Chat4 } from './harness.js';
import { validateState } from '../../src/validate.js';
import { routeTurn } from '../../src/v4/turn.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { defeatTally, tallyText, isHunt } from '../../src/v4/guild.js';

const content = await loadContent();
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_0930c.json'), 'utf8'));
const Q = 'quest.cull_the_gnaw_hide_boars_at_the_mill_road_turnips';
const ACCEPT = [{ seq: 1, type: 'quest.accept', quest: Q, quote: 'i take the Cull the Gnaw Hide Boars at the Mill Road Turnips Quest' }];
const events = (g, i) => g.chat[i]?.extra?.avereth?.events || [];

async function replay() {
    const g = settledLand(new Chat4(content, { seed: fx.seed, greeting: fx.greeting, listings: fx.listings }));
    for (const m of fx.creation) await g.player(m);
    const at = {};
    const problems = [];
    const check = (i) => problems.push(...validateState(g.state(), content).map((p) => `${i}: ${p}`));
    let story = true;
    for (const t of fx.turns) {
        if (t.player !== undefined) {
            const before = g.state();
            let text = t.player;
            // the fight: the run's commands against a boar that is still standing
            const label = /(Wild Boar [AB]|Big Boar A)/.exec(text)?.[1];
            if (label && before.encounter) {
                const named = Object.values(before.encounter.combatants).find((c) => c.label === label);
                const standing = Object.values(before.encounter.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated);
                if ((!named || named.current.defeated) && standing.length) text = text.replace(label, standing[0].label);
                if (!standing.length) { story = false; continue; }
            }
            at[t.i] = { route: routeTurn(before, content, text), before };
            const prep = await g.player(text, t.i === 15 ? ACCEPT : t.commands || []);
            at[t.i].msg = g.chat.length - 1;
            at[t.i].actions = g.state().last?.outcome?.actions || [];
            story = prep.action === 'context';
            at[t.i].state = g.state();
            check(t.i);
        } else if (story) {
            // Controlled reward/loot replay: its setup commits both boars. The archived reply only had the second
            // circling at #28, which no longer proves an attack; keep that original JSON unchanged.
            const prose = t.i === 28 ? `${t.reply} Both wild boars charge at Alaric.` : t.reply;
            const r = await g.reply(prose, answerOf(t));
            at[t.i] = { rec: r.record, state: g.state() };
            check(t.i);
        }
    }
    // the fight to its end, as the run's player fought it
    for (let n = 0; n < 12 && g.state().encounter; n++) {
        const alive = Object.values(g.state().encounter.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated);
        await g.player(`*I basic attack ${alive[0].label}*`);
        await g.reply('The staff comes down again.', { expected: {}, deltas: [] });
        check(`end+${n}`);
    }
    return { g, at, problems };
}

const { g, at, problems } = await replay();
const S = (i) => at[i].state;

test('the run replays on this build with the invariants intact after every message', () => {
    assert.deepEqual(problems, []);
    assert.equal(g.chat.filter((m) => m.extra?.avereth?.extraction?.status === 'failed').length, 0);
});

test('taking the "Gnaw-Hide Boars" contract is no stealth: the message goes to the interpreter and the contract is his', () => {
    assert.equal(at[15].route, 'v4', 'the run: v3, a stealth check against the clerk');
    assert.ok(!events(g, at[15].msg).some((e) => e.t === 'scene.concealed'));
    assert.equal(S(15).quests[Q].status, 'active');
    assert.ok(Object.values(S(15).objects).some((o) => o.holder?.entity === 'pc' && /contract slip/i.test(o.name)));
    // the real stealth of the run stays stealth
    assert.equal(at[25].route, 'v3');
});

test('the quest note keeps the story, not "registered and active; payout 60 gold"', () => {
    const notes = S(16).quests[Q].details.map((x) => x.note);
    assert.equal(notes.length, 2);
    assert.ok(notes.every((n) => !/registered|active|payout|60 gold/i.test(n)), JSON.stringify(notes));
    assert.match(notes[0], /^Proof at turn-in: boar tusks, or Harl Cotter's own mark signing for them alive or dead\. Cotter has already gone through three adventurers this season/);
    assert.match(notes[1], /^Route: Mill Road is the south road out of Alderwatch's walled gate/);
    assert.deepEqual(at[16].rec.corrections, [], 'the contract is active now: the claim is true, nothing to correct');
});
