// Offline reassessment of the .282 OpenRouter series. Uses the pinned product code and original final chats.
// Arguments: /path/to/avereth-engine /path/to/chats-containing-a-b-c.jsonl
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const engine = path.resolve(process.argv[2]);
const runs = path.resolve(process.argv[3]);
const load = file => import(pathToFileURL(path.join(engine, file)).href);
const { foldChat } = await load('src/host.js');
const { playerTurnV4 } = await load('src/v4/turn.js');
const { payArgument } = await load('src/v4/finance_evidence.js');
const { tradeDraft, localOffers, selectableLine } = await load('src/trade_input.js');
const { travelOptions, travelCommands } = await load('src/v4/travel_options.js');
const { applyWorld } = await load('src/v4/world.js');
const { loadContentPack } = await load('src/content.js');
const content = await loadContentPack(async name => JSON.parse(fs.readFileSync(path.join(engine, 'content', name), 'utf8')));
const chats = Object.fromEntries(['a', 'b', 'c'].map(run => {
    const lines = fs.readFileSync(path.join(runs, run + '.jsonl'), 'utf8').trim().split(/\r?\n/);
    return [run, lines.map(line => JSON.parse(line)).slice(1)];
}));
function state(run, index) {
    const folded = foldChat(chats[run], index);
    assert.equal(folded.errors.length, 0);
    assert.equal(folded.failures.length, 0);
    return folded.state;
}
const result = { registration: [] };
for (const [run, index] of [['a', 7], ['b', 27]]) {
    const before = state(run, index);
    const message = chats[run][index];
    const commands = message.extra.avereth.interp.commands;
    const turn = playerTurnV4(before, content, message.mes, {
        msg: index, commands, c: true, skipPulse: true,
    });
    // Control after this turn has opened the canonical offer. It bypasses the planner, not the handler.
    const control = playerTurnV4(turn.state, content, 'I accept the registration fee.', {
        msg: index + 2, commands: [{ seq: 1, type: 'offer.accept', offer: 'offer.registration', lines: ['l1'] }],
        c: true, skipPulse: true,
    });
    const originalDebit = turn.state.entities.pc.sheet.coin_cp - before.entities.pc.sheet.coin_cp;
    const canonicalDebit = control.state.entities.pc.sheet.coin_cp - turn.state.entities.pc.sheet.coin_cp;
    assert.equal(originalDebit, 0);
    assert.equal(canonicalDebit, -20);
    result.registration.push({ run, index, input: message.mes, originalDebit, canonicalDebit,
        originalActions: turn.outcome.actions, canonicalActions: control.outcome.actions,
        moneyCheck: payArgument(message.mes, commands.find(command => command.type === 'pay'), { content }),
    });
}
{
    const before = state('c', 235);
    const offer = localOffers(before, 'npc.whitlow').find(candidate => candidate.id === 'offer.t232.17');
    const draft = tradeDraft(before, content, {
        kind: 'trade.accept', party: 'npc.whitlow', offer: offer.id, rows: [{ id: 'l1', units: 1 }],
    });
    const turn = playerTurnV4(before, content, 'I accept the loft offer.', {
        msg: 235, commands: [{ seq: 1, type: 'offer.accept', offer: offer.id, lines: ['l1'] }],
        c: true, skipPulse: true,
    });
    assert.equal(draft.ok, false);
    assert.equal(turn.state.entities.pc.sheet.coin_cp - before.entities.pc.sheet.coin_cp, -2);
    const response = chats.c[236];
    const replay = applyWorld(state('c', 236), content, response.extra.avereth.extraction.raw, {
        msg: 236, prose: response.mes,
    });
    assert.ok(replay.system.some(line => line.startsWith('PRICE STANDS')));
    assert.equal(replay.events.some(event => event.t === 'service.granted'), false);
    result.lodging = { offer: offer.lines, hudSelectable: selectableLine(offer, offer.lines[0]), hudDraft: draft,
        directAcceptActions: turn.outcome.actions, packageSystem: replay.system,
        packageEvents: replay.events.filter(event => ['offer.created', 'offer.updated', 'decision.closed', 'service.granted', 'coin.changed'].includes(event.t)),
    };
}
{
    const before = state('c', 269);
    const message = chats.c[269];
    const conditional = playerTurnV4(before, content, message.mes, {
        msg: 269, commands: message.extra.avereth.interp.commands, c: true, skipPulse: true,
    });
    // Synthetic control at the desk. Everything else, including earned work and party, comes from the original state.
    const atDesk = structuredClone(before);
    atDesk.scene.at = 'loc.glassmere.guild_hall';
    const direct = playerTurnV4(atDesk, content, 'I turn in the wolf contract.', {
        msg: 269, commands: [{ seq: 1, type: 'quest.turn_in', quest: 'quest.thin_the_downs_wolves' }],
        c: true, skipPulse: true,
    });
    assert.ok(direct.outcome.actions.some(line => line.includes('Paid now: Corren 35')));
    assert.equal(conditional.outcome.actions.some(line => line.includes('Paid now: Corren 35')), false);
    const paidClaim = state('c', 271).party.claims['quest.thin_the_downs_wolves/npc.corren'];
    assert.equal(paidClaim.paid, 35);
    result.partySettlement = { conditional: conditional.outcome.actions, direct: direct.outcome.actions, paidClaim };
}
result.travel = [];
for (const [run, index] of [['c', 209], ['c', 211], ['c', 285], ['b', 389]]) {
    const before = state(run, index);
    const options = travelOptions(before, content);
    // This is a known area offered by the HUD. It does not assert an exact unknown subsite was reached.
    const option = run === 'c' ? options.options.find(candidate =>
        candidate.to === 'realm.caelreth.the_north_downs_sheep_pastures' && !candidate.disabled) : null;
    let hud = null;
    if (option) {
        const turn = playerTurnV4(before, content, option.label, {
            msg: index, commands: travelCommands(option), c: true, skipPulse: true,
        });
        assert.ok(turn.outcome.auth.gos.length);
        hud = { to: option.to, actions: turn.outcome.actions, gos: turn.outcome.auth.gos };
    }
    const record = chats[run][index].extra.avereth;
    result.travel.push({ run, index, before: before.scene.at, input: chats[run][index].mes,
        originalCommands: record.interp.commands,
        originalActions: record.events.find(event => event.t === 'outcome.recorded')?.d?.outcome?.actions,
        hud,
    });
}
console.log(JSON.stringify(result, null, 2));
