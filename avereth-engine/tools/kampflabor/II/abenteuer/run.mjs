// Rogue expedition, offline host, no injected game events and no combat hooks.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { Chat4 } from '../../../../tests/v4/harness.js';
import { ALDERWATCH } from '../../../../tests/v4/patch8_lib.js';
import { content as c, HALL, whole } from '../../../../tests/v4/chain_lib.js';
import { playHud } from '../../../../tests/v4/walk_route.js';
import { availableActions, registrationClerks, validateActionSelection } from '../../../../src/action_input.js';
import { awarenessOf } from '../../../../src/ui/model/visibility.js';
import { counterOffers, tradeDraft, tradePartners } from '../../../../src/trade_input.js';
import { quiverView } from '../../../../src/v4/ammo.js';
import { messageEvents } from '../../../../src/host.js';
import { travelOptions } from '../../../../src/v4/travel_options.js';

const settings = { combatStage: true, combatNarration: 'adaptive', travelNarration: 'visited' };
const rogue = 'Reedwatch: Reedline Shot + Power Shot';
const power = 'ranger.power_shot';
const skills = [power, 'rogue.reedline_shot', 'weapon.bow_shot'];
const plans = {
    direct: {},
    sneak: { quiet: true },
    eyes: { quiet: true, eyes: true },
    drink: { drink: true },
    belt: { quiet: true, eyes: true, drink: true },
    room: { quiet: true, eyes: true, room: true },
    flee: { flee: true },
    leave: { quiet: true, eyes: true, flee: true },
};
const options = { last: { last: true }, shadow: { last: true, quiet: true } };
const pauses = {
    camp: { quiet: true, eyes: true, pause: 'rest' },
    stay: { quiet: true, eyes: true, pause: 'wait' },
    returnRest: { flee: true, retry: 'rest' },
    returnWait: { flee: true, retry: 'wait' },
    returnNow: { flee: true, retry: 'now' },
};
const total = xs => xs.reduce((a,b) => a+b, 0);

// Counterfactual count only. One proof per qualifying room, preserving the first
// real source. The run, rewards and state never consume this number.
export function roomCount(records) {
    return new Set(records.filter(r => r.precision).map(r => r.at)).size;
}

export async function play(seed, policy) {
    const plan = plans[policy] || options[policy] || pauses[policy];
    assert.ok(plan);
    const game = new Chat4(c, { seed, greeting: ALDERWATCH, organicPlaces: true });
    const trace = [], battles = [];
    let state, potion, paid, during = 0, healing = 0, escaped = false, redirects = 0;
    let proofAtFirst = 0, shots = 0, ambushes = 0, retargets = 0, costs = 0, breaks = 0;
    const rooms = [];
    let retried = false, stop;
    const sheet = () => state.entities.pc.sheet;
    const dead = () => state.entities.pc.status === 'dead';
    const legal = choice => validateActionSelection({ id: 'check', ...choice }, state, c).ok;
    const quiver = () => quiverView(state, c);
    function record(action, notes = []) {
        const { level, hp, sta, gold } = sheet();
        trace.push([state.turn, state.clock.minute, action, state.scene.at, level, hp, sta, gold,
            sheet().inventory.standard_arrow, state.career?.proofs?.precision?.count || 0, notes.join(' / ') || '—']);
    }
    async function panel(text) {
        const r = await game.player(text);
        assert.equal(r.action, 'panels', text);
        state = game.state();
        record(text);
    }
    async function hud(selection, label, options) {
        const r = await playHud(game.chat, c, settings, selection, options);
        state = r.state;
        const outcome = r.record.events.find(e => e.t === 'outcome.recorded')?.d.outcome;
        assert.ok(!outcome?.illegal, outcome?.illegal);
        const notes = [];
        for (const x of outcome?.records || []) {
            assert.ok(!x.illegal, x.illegal);
            if (x.actor === 'pc') {
                shots += x.ammo?.used || 0;
                costs += x.cost?.resource === 'sta' ? x.cost.amount : 0;
                if (x.opening) ambushes++;
                if (x.restore) {
                    during++;
                    healing += x.restore.amount;
                }
                if (x.kind === 'flee') {
                    breaks++;
                    escaped = !!x.escaped;
                }
            }
            const damage = (x.strikes || []).map(k => k.target + ' −' + (k.hp_before - k.hp_after));
            notes.push([x.round, x.actor, x.opening ? 'Hinterhalt' : '', x.skill_name || x.kind, x.why,
                x.restore ? '+' + x.restore.amount : '', ...damage].filter(x => x || x === 0).join(' '));
        }
        const end = r.record.events.find(e => e.t === 'encounter.ended');
        if (end) {
            const career = r.record.events.find(e => e.t === 'career.recorded' && e.d.source === 'fight:' + end.d.id);
            battles.push({ at: state.scene.at, id: end.d.id, precision: !!career?.d.proofs?.precision, ...end.d.summary });
        }
        record(label || selection.kind, notes);
        return outcome;
    }
    async function walk(to, extra = {}) {
        const cmd = { kind: 'go', move: 'go', to, ...extra };
        const label = (extra.stealth ? 'Sneak ' : 'Go ') + (extra.enter ? 'inside' : to.new || to);
        await hud(cmd, label);
        // PULSE may split a route. Do not book the arrival on our own.
        if (typeof to === 'string' && !extra.enter && state.scene.at !== to) {
            redirects++;
            assert.ok(legal(cmd));
            await hud(cmd, label);
            assert.equal(state.scene.at, to);
        }
    }

    await panel('Rogue');
    await panel(rogue);
    game.start = sheet().gold;
    assert.equal(game.start, 50);
    assert.equal(quiver().total, 20);
    await walk(HALL);
    await hud({ kind: 'guild.register', clerk: registrationClerks(state, c)[0], fee: 20 });
    await hud({ kind: 'board.read', rank: 'Novice' });
    const job = Object.values(state.quests).find(q => q.shown && q.status === 'listed' &&
        q.family === 'head' && q.dungeon === 'loc.old_crown_catacombs' && q.target.slot === 'warden');
    if (!job) return null;
    await hud({ kind: 'quest.accept', quest: job.id }, job.title);
    await walk('loc.town.alderwatch.at10');
    const party = tradePartners(state)[0];
    const offer = counterOffers(state, c, party).find(o => o.lines.some(l => l.what === 'Healing Potion'));
    const line = offer.lines.find(l => l.what === 'Healing Potion');
    const draft = tradeDraft(state, c, { kind: 'trade.accept', party, offer: offer.id, rows: [{ id: line.id, units: 1 }] });
    assert.ok(draft.ok, draft.reason);
    await hud(draft.selection, draft.label, { text: draft.label, label: draft.label, tradeRoutine: true });
    potion = Object.keys(sheet().inventory).find(id => state.objects[id]?.name === 'Healing Potion');
    assert.ok(potion);
    paid = state.objects[potion].source.paid_each;
    assert.equal(paid, 24);
    assert.equal(sheet().gold, 6);
    await walk(job.dungeon, { gate: true });
    await walk(job.dungeon, { enter: true, stealth: !!plan.quiet });

    const use = { kind: 'use', object: potion };
    async function fight() {
        for (let i = 0; i < 20; i++) {
            if (dead() || escaped) return;
            const enemies = availableActions(state, c).targets.filter(x => state.entities[x.id].kind === 'creature');
            if (!enemies.length) {
                assert.ok(!state.encounter);
                return;
            }
            const opening = !state.encounter;
            const first = enemies[0];
            const unaware = plan.eyes && opening && enemies.find(e => awarenessOf(state, e.id) === 'unaware');
            const pick = plan.last ? enemies.at(-1) : unaware || first;
            if (opening && first.id !== pick.id) retargets++;
            const shot = skills.map(skill => ({ kind: 'attack', target: pick.id, skill })).find(legal);
            assert.ok(shot);
            const pair = { kind: 'phase', steps: [{ id: 'p', ...use }, { id: 'a', ...shot }] };
            const danger = sheet().hp <= 40;
            const flee = { kind: 'flee' };
            let action = shot;
            if (danger && plan.flee && !retried && state.encounter && legal(flee)) action = flee;
            else if (danger && plan.drink && sheet().inventory[potion] && legal(pair)) action = pair;
            const seen = awarenessOf(state, pick.id);
            const label = action === flee ? 'Flee' : [action === pair ? 'Drink +' : '', shot.skill, pick.label, seen].filter(Boolean).join(' ');
            const out = await hud(action, label);
            assert.equal(out.kind, 'combat');
            if (out.records.some(x => x.actor === 'pc' && x.opening)) assert.equal(seen, 'unaware');
        }
        assert.fail('Unexpectedly long combat');
    }
    async function pause(kind) {
        const { hp, sta } = sheet();
        const minute = state.clock.minute;
        const text = '#' + kind + ' 120';
        if (kind === 'now') {
            stop = { at: state.scene.at, start: minute, hpBefore: hp, staBefore: sta, elapsed: 0,
                hpGain: 0, staGain: 0, pulses: 0, wander: 0, returnTargets: 0, blocked: 0 };
            return;
        }
        const seen = game.chat.length;
        const r = await game.player(text);
        if (r.action === 'context') {
            const pending = game.state();
            const delta = pending.clock.minute - minute;
            const answer = [{ type: 'answer', step: '1', minutes: delta, done: delta === 120 }];
            const dungeon = pending.dungeons[job.dungeon];
            const w = dungeon.ahead;
            let prose = 'Time passes.';
            if (w?.wander && w.turn === pending.turn) {
                const { ref, species, anchor, count } = dungeon.run.floors[w.floor].slots.find(s => s.ref === w.ref);
                answer.push({ type: 'creature', ref, species, anchor, count });
                prose = 'A ' + species + ' approaches after ' + delta + ' minutes.';
            }
            const reply = await game.reply(prose, answer.map(x => JSON.stringify(x)).join('\n'));
            assert.ok(reply.extract.applied);
        } else assert.equal(r.action, 'panels');
        state = game.state();
        const events = game.chat.slice(seen).flatMap(messageEvents);
        const elapsed = state.clock.minute - minute;
        assert.ok(elapsed > 0 && elapsed <= 120);
        stop = { at: state.scene.at, start: minute, hpBefore: hp, staBefore: sta, elapsed,
            hpGain: sheet().hp - hp, staGain: sheet().sta - sta,
            pulses: events.filter(e => e.t === 'pulse.rolled').length,
            wander: Number(events.some(e => e.t === 'pulse.rolled' && e.d.wander)), returnTargets: 0, blocked: 0 };
        if (stop.wander) assert.ok(availableActions(state,c).targets.some(x => state.entities[x.id].kind === 'creature'));
        record(text, [elapsed + ' min', 'HP +' + stop.hpGain, 'STA +' + stop.staGain]);
    }

    async function returnToFight() {
        const old = state.scene.at;
        const slots = state.dungeons[job.dungeon].run.floors[1].slots;
        const rest = slots.find(x => x.at === old).entities.filter(id => state.entities[id].status !== 'dead');
        assert.ok(rest.length);
        const health = () => rest.map(id => state.entities[id].profile.hp);
        const leftHp = health();
        await walk(job.dungeon);
        await walk(HALL);
        await pause(plan.retry);
        const points = sheet().free_points;
        if (points) await panel('#assign AGI ' + points);
        assert.equal(state.quests[job.id].status, 'active');
        await walk(job.dungeon, { gate: true });
        const gate = travelOptions(state, c).options.find(x => x.enter);
        assert.ok(gate);
        if (gate.disabled) {
            assert.match(gate.disabled, /is full/);
            stop.blocked = 1;
            trace.at(-1)[10] = gate.disabled;
            return;
        }
        await walk(job.dungeon, { enter: true });
        for (const at of rooms.slice(1)) await walk(at);
        assert.equal(state.scene.at, old);
        const again = availableActions(state,c).targets.filter(x => state.entities[x.id].kind === 'creature');
        assert.deepEqual(again.map(x => x.id).sort(), [...rest].sort());
        assert.deepEqual(health(), leftHp);
        stop.returnTargets = rest.length;
        escaped = false;
        retried = true;
        await fight();
    }

    async function prepareNextRoom() {
        const points = sheet().free_points;
        if (points) await panel('#assign AGI ' + points);
        assert.equal(sheet().free_points, 0);
        if (quiver().gather) {
            await panel('#quiver recover');
            assert.equal(quiver().gather, 0);
        }
    }

    for (let n = 0; n < 10; n++) {
        rooms.push(state.scene.at);
        await fight();
        if (escaped && plan.retry) await returnToFight();
        if (n === 0) proofAtFirst = state.career?.proofs?.precision?.count || 0;
        if (dead() || escaped) break;
        await prepareNextRoom();
        if (state.dungeons[job.dungeon].run.floors[1].cleared) break;
        if (plan.pause && !stop && sheet().hp <= 40) {
            await pause(plan.pause);
            await fight();
            if (dead()) break;
            await prepareNextRoom();
            if (state.dungeons[job.dungeon].run.floors[1].cleared) break;
        }
        if (plan.room && sheet().hp <= 40 && sheet().inventory[potion] && legal(use)) {
            const hp = sheet().hp;
            await hud(use, 'Drink');
            healing += sheet().hp - hp;
        }
        await walk({ new: 'on' }, { stealth: !!plan.quiet });
    }
    if (!dead()) {
        if (escaped && state.scene.at !== job.dungeon) await walk(job.dungeon);
        await walk(HALL);
        await hud({ kind: escaped ? 'quest.abandon' : 'quest.turn_in', quest: job.id });
    }
    whole(game, [seed, policy].join('/'));
    const events = game.chat.flatMap(messageEvents);
    const count = t => events.filter(e => e.t === t);
    assert.equal(count('extract.failed').length, 0);
    const paidOut = count('transaction.completed').filter(e => e.d.quest === job.id);
    const contract = state.quests[job.id];
    const result = dead() ? 'dead' : escaped ? 'withdrawn' : 'paid';
    const win = result === 'paid';
    assert.equal(paidOut.length, Number(win));
    assert.equal(contract.status, win ? 'completed' : escaped ? 'abandoned' : 'active');
    assert.equal(battles.filter(x => x.pc_escaped).length, Number(escaped || retried));
    assert.equal(battles.filter(x => x.pc_dead).length, Number(dead()));
    assert.equal(count('encounter.ended').length, battles.length);
    assert.equal(count('encounter.started').length, battles.length);
    const defeated = battles.flatMap(x => x.defeated);
    assert.equal(new Set(defeated).size, defeated.length);
    const { level, hp, sta, gold, inventory } = sheet();
    assert.equal(gold, 6 + (win ? job.settle.full.pay_gold : 0));
    const recovered = total(count('ammo.recovered').flatMap(e => e.d.arrows.map(a => a.qty)));
    assert.equal(inventory.standard_arrow, 20 - shots + recovered);
    assert.equal(Number(!inventory[potion]), Number(healing > 0));
    const pp = total(count('skill.progress').filter(e => e.d.skill === power).map(e => e.d.gained));
    const proof = state.career?.proofs?.precision?.count || 0;
    assert.equal(battles.filter(b => b.precision).length, proof);
    // Dungeon-slot diagnostic for this one floor and cycle only. An interrupted
    // rest can introduce a distinct pack at the previously cleared location.
    const groups = state.dungeons[job.dungeon].run.floors[1].slots;
    const refs = new Set();
    for (const battle of battles.filter(b => b.precision)) {
        const matching = groups.filter(g => g.entities.some(id => battle.defeated.includes(id)));
        assert.equal(matching.length, 1);
        refs.add(matching[0].ref);
    }
    if (stop) stop.taken = groups.filter(g => g.taken).length;
    const stats = {
        seed, policy, result, minute: state.clock.minute, level, hp, sta, gold, fights: battles.length,
        kills: defeated.filter(id => id !== 'pc').length, shots, recovered, costs, healing, during,
        ambushes, retargets, breaks, pp, prof: sheet().skills[power].prof, proof, roomProof: roomCount(battles),
        firstProof: proofAtFirst, redirects, slotProof: refs.size, ...stop,
    };
    return { trace, stats, battles };
}

async function main(args) {
    const reverse = args[0] === 'reverse';
    if (args.length && !reverse) {
        const run = await play(Number(args[0]), args[1]);
        assert.ok(run, 'No bounty on this board');
        console.log('Zug\tMinute\tEingabe\tOrt\tLevel\tHP\tSTA\tGold\tPfeile\tPräzision\tKampf');
        for (const row of run.trace) console.log(row.join('\t'));
        return;
    }
    let count = 0;
    for (let seed = 6101; seed <= 6152; seed++) {
        for (const policy of Object.keys(reverse ? options : plans)) {
            const run = await play(seed, policy);
            if (!run) break;
            if (count++ === 0) console.log(Object.keys(run.stats).join(','));
            console.log(Object.values(run.stats).join(','));
        }
    }
    assert.equal(count, reverse ? 36 : 144);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
