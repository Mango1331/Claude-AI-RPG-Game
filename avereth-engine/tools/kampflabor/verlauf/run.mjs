// A real host session with the existing offline replies. No injected events or encounter hooks.
import assert from 'node:assert/strict';
import { Chat4 } from '../../../tests/v4/harness.js';
import { ALDERWATCH } from '../../../tests/v4/patch8_lib.js';
import { content, HALL, whole } from '../../../tests/v4/chain_lib.js';
import { playHud } from '../../../tests/v4/walk_route.js';
import { availableActions, registrationClerks, validateActionSelection } from '../../../src/action_input.js';
import { huntSearchChoice } from '../../../src/v4/quarry.js';
import { messageEvents } from '../../../src/host.js';

const settings = { combatStage: true, combatNarration: 'adaptive', travelNarration: 'visited' };
const dungeon = 'loc.old_crown_catacombs';
const styles = ['lance', 'mixed', 'step', 'reserve'];
const holdout = ['mixed', 'reserve', 'urgent'];
const lance = 'mage.flame_lance', wave = 'mage.arcane_wave', basic = 'mage.basic_attack';

async function run(seed, style, pause) {
    const game = new Chat4(content, { seed, greeting: ALDERWATCH, organicPlaces: true });
    const trace = [];
    let state, spent = 0, hits = 0, moves = 0, inputs = 0, attempts = 0;
    const sheet = () => state.entities.pc.sheet;
    const dead = () => state.entities.pc.status === 'dead';
    function record(action, details = []) {
        const { level, hp, mp, sta, gold } = sheet();
        trace.push([state.turn, state.clock.minute, action, state.scene.at, level, hp, mp, sta, gold, details.join(' / ') || '—']);
    }
    async function panel(text) {
        const r = await game.player(text);
        if (r.action === 'context') {
            assert.equal(text, '#rest 60');
            // A town-life PULSE can ask for an offline reply despite the protected Guild bench.
            const reply = await game.reply('The market is busy as he finishes resting.',
                JSON.stringify({ type: 'answer', step: '1', minutes: 60, done: true }));
            assert.ok(reply.extract.applied);
        } else assert.equal(r.action, 'panels');
        state = game.state();
        record(text);
    }
    async function hud(selection) {
        const r = await playHud(game.chat, content, settings, selection);
        state = r.state;
        const outcome = r.record.events.find(e => e.t === 'outcome.recorded')?.d.outcome;
        assert.ok(!outcome?.illegal, outcome?.illegal);
        const details = [];
        for (const x of outcome?.records || []) {
            assert.ok(!x.illegal, x.illegal);
            if (x.actor === 'pc') {
                if (x.cost?.resource === 'mp') spent += x.cost.amount;
                if (x.kind === 'move') moves++;
                hits += x.strikes?.length || 0;
            }
            const damage = (x.strikes || []).map(k => k.target + ' −' + (k.hp_before - k.hp_after));
            details.push([x.round, x.actor, x.skill_name || x.kind, x.band, x.change, ...damage].filter(Boolean).join(' '));
        }
        const label = selection.steps?.map(a => a.skill || a.dir).join(' + ') || selection.skill ||
            [selection.kind, selection.quest || (selection.to?.new ?? selection.to)].filter(Boolean).join(' ');
        record(label, details);
        return outcome;
    }
    async function walk(to, extra = {}) {
        const action = { kind: 'go', move: 'go', to, ...extra };
        await hud(action);
        // A PULSE stop may split the trip. Only send another travel action if the HUD allows it.
        if (typeof to === 'string' && !extra.enter && state.scene.at !== to) {
            assert.ok(legal(action));
            await hud(action);
            assert.equal(state.scene.at, to);
        }
    }
    const legal = choice => validateActionSelection({ id: 'check', ...choice }, state, content).ok;
    async function assign() {
        const n = sheet().free_points;
        if (n) await panel('#assign INT ' + n);
        assert.equal(sheet().free_points, 0);
    }
    async function fight() {
        for (let i = 0; i < 15; ++i) {
            if (dead()) return;
            const enemies = availableActions(state, content).targets.filter(x => state.entities[x.id].kind === 'creature');
            if (!enemies.length) {
                assert.ok(!state.encounter);
                return;
            }
            const { id: target, band } = enemies[0];
            const group = enemies.filter(e => e.band === band).length >= 2;
            const save = style === 'reserve' || (style === 'urgent' && sheet().hp > 30);
            const spell = group && style !== 'lance' ? wave : save && i > 0 ? basic : lance;
            const atk = [spell, basic].map(skill => ({ kind: 'attack', skill, target })).find(legal);
            assert.ok(atk, 'No attack legal against first visible target');
            const phase = { kind: 'phase', steps: [
                { id: 'strike', ...atk }, { id: 'retreat', kind: 'move', dir: 'away', target },
            ] };
            const step = style === 'step' && legal(phase);
            attempts += Number(step);
            inputs++;
            const outcome = await hud(step ? phase : atk);
            assert.equal(outcome.kind, 'combat');
        }
        assert.fail('Unexpectedly long combat');
    }

    await panel('Mage');
    await panel('Waybinder: Flame Lance + Arcane Wave');
    game.start = sheet().gold;
    assert.equal(sheet().equipment.weapon, 'starter_runebook');
    await walk(HALL);
    await hud({ kind: 'guild.register', clerk: registrationClerks(state, content)[0], fee: 20 });
    await hud({ kind: 'board.read', rank: 'Novice' });
    const listed = Object.values(state.quests).filter(q => q.shown && q.status === 'listed');
    const clear = listed.find(q => q.family === 'clear' && q.clear.dungeon === dungeon);
    if (!clear) return null;
    const hunt = listed.find(q => q.family === 'hunt' && q.source.start);
    assert.ok(hunt);
    await hud({ kind: 'quest.accept', quest: hunt.id });
    await walk(hunt.hunt.at);
    for (let i = 0; i < 8; ++i) {
        const search = huntSearchChoice(state, content, state.quests[hunt.id]);
        if (availableActions(state, content).targets.some(x => state.entities[x.id].kind === 'creature')) break;
        assert.ok(search);
        await hud(search);
    }
    await fight();
    await walk(HALL);
    await hud({ kind: 'quest.turn_in', quest: hunt.id });
    assert.equal(state.quests[hunt.id].status, 'completed');
    await assign();
    if (pause) {
        const before = state.clock.minute;
        await panel('#rest 60');
        assert.equal(state.clock.minute - before, 60);
    }
    await hud({ kind: 'quest.accept', quest: clear.id });
    await walk(dungeon, { gate: true });
    await walk(dungeon, { enter: true });
    for (let n = 0; n < 10; n++) {
        await fight();
        if (dead()) break;
        await assign();
        if (state.dungeons[dungeon].run.floors[1].cleared) break;
        await walk({ new: 'on' });
    }
    if (!dead()) {
        assert.ok(state.dungeons[dungeon].run.floors[1].cleared);
        await walk(HALL);
        await hud({ kind: 'quest.turn_in', quest: clear.id });
        assert.equal(state.quests[clear.id].result, 'full');
    }
    whole(game, [seed, style, pause].join('/'));
    const events = game.chat.flatMap(messageEvents);
    assert.ok(!events.some(e => e.t === 'extract.failed'));
    const payouts = events.filter(e => e.t === 'transaction.completed' && e.d.quest === clear.id);
    assert.equal(payouts.length, dead() ? 0 : 1);
    const { level, hp, mp, sta, gold } = sheet();
    const [lancePP, wavePP, basicPP] = [lance, wave, basic].map(id => sheet().skills[id].pp);
    const stats = {
        seed, style, pause, complete: Number(!dead()), minute: state.clock.minute, level, hp, mp, sta,
        gold, inputs, spent, hits, attempts, moves, lancePP, wavePP, basicPP,
        arcane: state.career.proofs?.arcane?.count ?? 0,
        pairs: events.filter(e => e.t === 'growth.noted').flatMap(e => e.d.pairs || []).length,
    };
    return { trace, stats };
}

// No output files are overwritten. Default CSV covers every eligible board in the range.
const [one, pick, rest] = process.argv.slice(2);
const check = one === 'check';
if (one && !check) {
    assert.ok([...styles, ...holdout].includes(pick) && ['0', '60'].includes(rest));
    const game = await run(Number(one), pick, Number(rest));
    assert.ok(game, 'This board has no clear contract');
    console.log(['Zug', 'Minute', 'Wahl', 'Ort', 'Level', 'HP', 'MP', 'STA', 'Gold', 'Kampfprotokoll'].join('\t'));
    for (const row of game.trace) console.log(row.join('\t'));
} else {
    let count = 0;
    const batch = check ? holdout : styles;
    const start = check ? 27 : 1;
    for (let seed = start; seed < start + 26; seed++) {
        const first = await run(seed, batch[0], 0);
        if (!first) continue;
        for (const pause of [0, 60]) for (const style of batch) {
            const { stats } = style === batch[0] && !pause ? first : await run(seed, style, pause);
            if (count++ === 0) console.log(Object.keys(stats).join(','));
            console.log(Object.values(stats).join(','));
        }
    }
    assert.equal(count, check ? 114 : 128);
}
