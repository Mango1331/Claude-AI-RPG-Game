// User29 AP2 P12 (Fachplan §6 P12, E6/F7; GPT-FP05; §16.2): at the turn-in the Guild keeps the open share of every
// absent, living companion with a profile and holds it for them; Alaric gets the payout less what is held (the Guild's
// gross record stays). A held share is no debt of his anywhere (summary, planner, HUD, settlement); the effective open rest
// is amount − paid − held. A fixed fee above the payout leaves its uncovered rest owed as before. The companion collects
// exactly the held amount at any Guild hall where they stand in his scene, once, by the claim's own id.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from '../../src/v4/world.js';
import { partySummary } from '../../src/party.js';
import { partyControls } from '../../src/v4/party_actions.js';
import { settleQuest, payClaim, claim, vestQuest, heldOf, openOf, custodyPickups } from '../../src/party_rewards.js';
import { validateState } from '../../src/validate.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { hallOf } from '../../src/v4/domain.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url))));
const OAK = 'npc.woodcutter_oak';
const Q = 'quest.the_old_boar_of_quarry_wood';
const ROW = `${Q}/${OAK}`;
const HALL = 'loc.ashbridge.guild_hall';
const reload = (s) => JSON.parse(JSON.stringify(s));
const gold = (s, who = 'pc') => s.entities[who].sheet.gold;
const row = (s, id = ROW) => s.party.claims[id];

/** The User29 state before #45 ("Abgeben: The Old Boar of Quarry Wood"): Oak left the party at the wood, Alaric at the hall. */
function before45() {
    const s = foldChat(structuredClone(F.chat), 45).state;
    s.turn = F.chat[45].extra.avereth.events[0].d.turn;
    return s;
}
function run(s, commands, text = 'x', msg = 900) {
    const events = [];
    const ctx = resolveCommands(s, content, commands, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text });
    return { events, ctx, lines: (ctx.actions || []).join('\n') };
}
const turnIn = (s) => run(s, F.chat[45].extra.avereth.events.find((e) => e.t === 'cmd.interpreted').d.commands, F.chat[45].mes, 45);
const world = (s, msg = 901) => applyWorld(s, content, { expected: {}, deltas: [] }, { msg, prose: 'They stand at the Guild counter.' });
const emitTo = (s, out = []) => (e) => { out.push(e); applyEvent(s, e); };
/** Oak, back with Alaric at a scene. */
function oakHere(s, at = HALL) {
    s.scene.at = at;
    if (!s.scene.present.includes(OAK)) s.scene.present.push(OAK);
    s.entities[OAK].at = at;
    const m = s.party?.members?.[OAK];
    if (m?.mode === 'wait') Object.assign(m, { mode: 'follow', at });
    return s;
}

test('P12 red/green: User29 #45, Oak absent: the Guild holds his 75; Alaric 150 gross, 75 net; no debt of his in summary, planner, HUD or settlement', () => {
    const s = before45();
    assert.equal(gold(s), 30);
    assert.ok(!s.scene.present.includes(OAK));
    const r = turnIn(s);
    // the gross record of the Guild's payout stays as it was
    const pay = r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
    assert.deepEqual(pay, [150, -75]);
    assert.ok(r.events.some((e) => e.t === 'transaction.completed' && e.d.from === 'guild' && e.d.to === 'pc' && e.d.gold === 150));
    const held = r.events.find((e) => e.t === 'transaction.completed' && e.d.custody);
    assert.deepEqual([held.d.from, held.d.to, held.d.gold, held.d.claim], ['pc', 'guild', 75, ROW]);
    assert.equal(gold(s), 105);
    assert.equal(heldOf(row(s)), 75);
    assert.equal(openOf(row(s)), 0);
    assert.equal(row(s).paid, 0, 'not yet paid to Oak');
    assert.match(r.lines, /Held by the Guild for: .* 75 gold .*not owed by Alaric/);
    assert.match(r.lines, /Alaric retains 75 gold from the payout; wallet 105 gold\. No outstanding shares\./);
    assert.ok(!partySummary(s).some((l) => /owed to/.test(l)), partySummary(s).join('\n'));
    assert.ok(partySummary(s).some((l) => /75 gold held by the Guild/.test(l)));
    assert.ok(!partyControls(s, content).some((a) => a.act === 'pay'));
    assert.deepEqual(validateState(s, content), []);
    // a payment of it by hand is refused: nothing to pay
    assert.equal(payClaim(s, emitTo(s), row(s), 75), false);
});

test('P12 red check: the original run left 75 gold owed to Oak after #45 (and in every later summary)', () => {
    const s = foldChat(structuredClone(F.chat), 47).state;
    assert.equal(openOf(s.party.claims[ROW]), 75);
    assert.ok(partySummary(s).some((l) => /75 gold owed to npc\.woodcutter_oak/.test(l)));
    assert.equal(F.chat[45].extra.avereth.events.filter((e) => e.t === 'transaction.completed' && e.d.custody).length, 0);
});

test('P12: Oak collects exactly the held 75 at a Guild hall at the end of the turn, once; another visit pays nothing; elsewhere nothing', () => {
    const s = before45();
    turnIn(s);
    // with him elsewhere (the quarry wood, no Guild hall), nothing is collected
    let t = reload(s);
    t.turn += 1;
    const wood = 'loc.ashbridge.umland.quarry_wood_along_the_old_quarry_track_east_of_ashbridge';
    oakHere(t, wood);
    assert.equal(hallOf(t, wood), null);
    assert.deepEqual(custodyPickups(t, emitTo(t), !!hallOf(t, wood)), []);
    assert.equal(heldOf(row(t)), 75);
    // at the hall (any branch; here Ashbridge's), at the end of the turn's world
    t = reload(s);
    t.turn += 1;
    oakHere(t);
    const oak0 = gold(t, OAK), pc0 = gold(t);
    const w = world(t);
    t = w.state;
    assert.equal(gold(t, OAK), oak0 + 75);
    assert.equal(gold(t), pc0, 'his coin does not change');
    assert.equal(row(t).paid, 75);
    assert.equal(heldOf(row(t)), 0);
    assert.equal(row(t).custody, undefined);
    assert.ok(w.system.some((x) => /GUILD CUSTODY COLLECTED — .* collects the held share \(75 gold\)/.test(x)), w.system.join('\n'));
    // a second visit, after a save and a reload: nothing more
    let u = reload(t);
    u.turn += 1;
    u = world(u).state;
    assert.equal(gold(u, OAK), oak0 + 75);
    // the coin is conserved: Alaric 75 net + Oak 75 = the payout of 150
    assert.equal((gold(t) - 30) + (gold(t, OAK) - oak0), 150);
    assert.deepEqual(validateState(u, content), []);
});

test('P12: another person of the same name collects nothing; a dead companion gets no custody, the claim stays as it was', () => {
    const s = before45();
    turnIn(s);
    const t = reload(s);
    t.turn += 1;
    t.entities['npc.oak_other'] = { ...structuredClone(t.entities[OAK]), id: 'npc.oak_other' };
    t.scene.at = HALL;
    t.scene.present.push('npc.oak_other');
    assert.deepEqual(custodyPickups(t, emitTo(t), true), []);
    assert.equal(heldOf(row(t)), 75);
    const d = before45();
    d.entities[OAK].status = 'dead';
    turnIn(d);
    assert.equal(heldOf(row(d)), 0);
    assert.equal(openOf(row(d)), 75, 'as before P12: blocked, not held');
    assert.equal(gold(d), 180);
});

/** The User29 quest at its settlement, with Bren (present) beside Oak (absent) as ordinary workers. */
function mixed() {
    const s = before45();
    s.entities['npc.bren'] = { ...structuredClone(s.entities[OAK]), id: 'npc.bren', name: 'Bren', at: HALL };
    s.entities['npc.bren'].sheet.gold = 0;
    s.party.members['npc.bren'] = { ...structuredClone(s.party.members[OAK]), who: 'npc.bren', mode: 'follow', at: HALL, revision: 1 };
    s.scene.present.push('npc.bren');
    const q = s.quests[Q];
    q.standard_workers = [OAK, 'npc.bren'];
    q.party_work = { 'mon.boar_quarry': ['pc', OAK, 'npc.bren'] };
    return s;
}
function settle(s, pool = 150) {
    const out = [];
    const emit = emitTo(s, out);
    emit({ t: 'coin.changed', d: { id: 'pc', value: gold(s) + pool, delta: pool, why: 'Guild payout' } });
    settleQuest(s, emit, s.quests[Q], pool);
    return out;
}

test('P12: mixed present and absent: Bren paid directly, Oak held; Alaric keeps his share; the sum is the payout', () => {
    const s = mixed();
    const pc0 = gold(s);
    settle(s);
    assert.equal(gold(s, 'npc.bren'), 50);
    assert.equal(row(s, `${Q}/npc.bren`).paid, 50);
    assert.equal(heldOf(row(s)), 50);
    assert.equal(gold(s) - pc0, 50);
    assert.equal((gold(s) - pc0) + gold(s, 'npc.bren') + heldOf(row(s)), 150);
});

test('P12 §16.2: a fixed fee above the payout: the covered part is held, the uncovered rest stays owed and can be paid legitimately, before or after the pickup; never more', () => {
    const s = before45();
    const a = { id: 'party.oak.fee', who: OAK, phase: 'accepted', terms: { quest: Q, gold: 200, text: '200 gold for the boar' }, proposer: 'pc', revision: 1 };
    s.party.agreements[a.id] = a;
    // Oak with the party but waiting at the wood (absent from the hall)
    Object.assign(s.party.members[OAK], { agreement: a.id, mode: 'wait' });
    s.quests[Q].standard_workers = [];
    const pc0 = gold(s);
    settle(s, 150);
    assert.equal(row(s).amount, 200);
    assert.equal(heldOf(row(s)), 150, 'no more than the payout covers');
    assert.equal(openOf(row(s)), 50, 'the uncovered rest stays his debt');
    assert.equal(gold(s), pc0, 'no negative payout and no coin of his own taken for the custody');
    assert.ok(partySummary(s).some((l) => /50 gold owed to npc\.woodcutter_oak/.test(l)));
    assert.ok(partySummary(s).some((l) => /150 gold held by the Guild/.test(l)));
    // more than the open rest is refused; a renewed claim or vesting does not bring the held part back as debt
    oakHere(s, 'loc.ashbridge');
    assert.equal(payClaim(s, emitTo(s), row(s), 51), false);
    claim(s, emitTo(s), a, Q, 200);
    vestQuest(s, emitTo(s), s.quests[Q], 150);
    claim(s, emitTo(s), a, Q, 200, { amend: true });
    assert.equal(openOf(row(s)), 50);
    assert.equal(heldOf(row(s)), 150);
    // the rest paid by him (Oak with him outside a hall; coin of his own), then the pickup at a hall: all 200, nothing twice
    s.entities.pc.sheet.gold = 120;
    const t = reload(s);
    assert.equal(payClaim(t, emitTo(t), row(t), 50), true);
    assert.equal(row(t).paid, 50);
    assert.equal(openOf(row(t)), 0);
    assert.equal(heldOf(row(t)), 150);
    assert.equal(payClaim(t, emitTo(t), row(t), 1), false);
    oakHere(t);
    custodyPickups(t, emitTo(t), true);
    assert.equal(row(t).paid, 200);
    assert.equal(gold(t, OAK), 200);
    assert.deepEqual(validateState(t, content), []);
    // or the pickup first: the rest stays owed after it, and is then paid
    const u = reload(s);
    oakHere(u);
    custodyPickups(u, emitTo(u), true);
    assert.equal(row(u).paid, 150);
    assert.equal(openOf(row(u)), 50);
    assert.equal(payClaim(u, emitTo(u), row(u), 50), true);
    assert.equal(row(u).paid, 200);
});

test('P12: a share partly paid before the turn-in: only the open rest is held', () => {
    const s = before45();
    const emit = emitTo(s);
    emit({ t: 'party.claim', d: { id: ROW, who: OAK, source: Q, agreement: null, amount: 75, paid: 20, previous: 0 } });
    settle(s, 150);
    assert.equal(heldOf(row(s)), 55);
    assert.equal(openOf(row(s)), 0);
});

test('P12: mixed claims of several companions keep their own held parts; the planner catalog offers no payment for a held share', () => {
    const s = mixed();
    s.scene.present = s.scene.present.filter((x) => x !== 'npc.bren');
    settle(s);
    assert.equal(heldOf(row(s)), 50);
    assert.equal(heldOf(row(s, `${Q}/npc.bren`)), 50);
    oakHere(s);
    const cat = buildCatalog(s, content, { known: true, c: true });
    assert.ok(!(cat.party || []).some((l) => /act=pay/.test(l)), JSON.stringify(cat.party));
    const picked = custodyPickups(s, emitTo(s), true);
    assert.deepEqual(picked.map((x) => [x.who, x.gold]), [[OAK, 50]]);
    assert.equal(heldOf(row(s, `${Q}/npc.bren`)), 50, 'Bren collects when Bren is here');
});

test('P12: a revision or swipe of the turn-in drops the custody with it', () => {
    const s = before45();
    const r = turnIn(s);
    const chat = structuredClone(F.chat);
    chat[45].extra.avereth.events = [...chat[45].extra.avereth.events.slice(0, 2), ...r.events];
    assert.equal(heldOf(foldChat(structuredClone(chat), 46).state.party.claims[ROW]), 75);
    assert.equal(foldChat(structuredClone(chat), 46).state.entities.pc.sheet.gold, 105);
    assert.equal(foldChat(structuredClone(chat), 45).state.party.claims[ROW], undefined);
});
