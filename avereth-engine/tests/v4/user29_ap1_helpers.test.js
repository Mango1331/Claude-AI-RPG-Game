// User29 AP1 · P06: a present person's help in one fight, outside his party (Fachplan §6 P06, §10 F4/F5, §16.5; GPT-FP02).
// Until AP1 an ally outside the party never fought: npcTurn gave them only asideTurn ("keeps out of the fight"), and no
// request or stance brought them into one. Now: his request and their own answer through the existing decision call, or
// their stance shown in the reply against a foe of this very conflict, brings them in for this one fight (enc.helpers,
// never enc.participation): no share, no loot, no claim, no party; a solo fight goes on the line once and in full.
// Scene: User29 #97 (Alaric before the two goblin lookouts, both SHORT) and #112 (his solo fight with the spearmen, one
// already defeated, 130 pending XP); Hild, a town warden (template guard), stands with him. User22 #43 for the party.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { playerTurn } from '../../src/engine.js';
import { attackAction, endEncounterEvents, terminal, helperNow } from '../../src/combat.js';
import { lootEvents } from '../../src/v4/loot.js';
import { humanSheet } from '../../src/npcgen.js';
import { npcTemplate } from '../../src/content.js';
import { applyWorld } from '../../src/v4/world.js';
import { partyControl, partyControls } from '../../src/v4/party_actions.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const L = 'mon.mossback_warrens_c1_l1_e1_1', L2 = 'mon.mossback_warrens_c1_l1_e1_2';
const SP = 'mon.mossback_warrens_c1_l1_e2_1', SP2 = 'mon.mossback_warrens_c1_l1_e2_2';
const HILD = 'npc.hild';
const at97 = foldChat(chat, 97).state, at112 = foldChat(chat, 112).state;

const apply = (s, events) => { const t = structuredClone(s); for (const e of events) applyEvent(t, e); return t; };
const hildEvents = (s, { band = 'SHORT' } = {}) => [
    { t: 'entity.created', d: { entity: { id: HILD, kind: 'npc', name: 'Hild', descriptors: ['town warden with a short sword'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'guard', sheet: humanSheet(npcTemplate(content, 2, 'guard'), { class: 'warrior' }, content) } } },
    { t: 'scene.entered', d: { id: HILD, band, cover: 'none' } },
    { t: 'scene.awareness', d: { id: HILD, level: 'aware' } },
];
const agreed = (s, phase = 'accepted', more = {}) => ({ t: 'helper.agreement', d: { who: HILD, phase, via: 'agreement', at: s.scene.at, turn: s.turn, quote: 'Hild, help me with them!', ...more } });
/** the scene with Hild (and her agreement where given) */
const withHild = (s, agreement = null, opts) => apply(s, [...hildEvents(s, opts), ...(agreement ? [agreement(s)] : [])]);
/** one turn of his through the engine (no model), the state after it */
function turn(s, intent, text = 'I act.') {
    const r = playerTurn(s, content, text, { intent, c: true });
    return { r, s: apply(s, r.events), out: r.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome };
}
const ATTACK_L = { kind: 'attack', skill: 'warrior.basic_attack', target: L, move: 'closer' };
const HOLD = { kind: 'hold' };
const world = (s, deltas, prose) => applyWorld(s, content, { expected: {}, deltas }, { msg: 98, prose });
const helperEvents = (r) => r.events.filter((e) => e.t === 'helper.agreement');
/** the existing decision call, mocked: one answer, the calls counted */
function decider(answer) {
    const calls = [];
    const ask = async (messages) => {
        calls.push(messages);
        const q = JSON.parse(messages.at(-1).content);
        const a = typeof answer === 'function' ? answer(q) : { request: q.request, who: q.who, ...answer };
        return { content: JSON.stringify(a), call: { purpose: 'party_decision' } };
    };
    return { ask, calls };
}
const control = (s, d, source = 'Hild, help me with these goblins!') => partyControl(s, content, { act: 'help', ref: HILD, source, revision: 'r.' + s.turn }, d.ask);

// ------------------------------------------------------------------------------------------------ ways in (and not)
test('P06 red/green: her deed against a foe of this conflict in the reply is her help; she fights at his side in the fight (until AP1: kept out of it)', () => {
    const s = withHild(at97);
    // her deed in words the existing reader of a deed knows (envelope.js attackCommitted: "lunges at", "attacks", "strikes";
    // "cuts at" or "slashes at" it does not read; P06 changes that reader for nobody)
    const prose = 'Hild draws her short sword and lunges at the goblin lookout. "Not while I stand," she says.';
    const r = world(s, [{ seq: 1, type: 'attitude', who: HILD, kind: 'ally', why: 'she will not let the goblins have him', evidence: 'Hild draws her short sword and lunges at the goblin lookout' }], prose);
    const [h] = helperEvents(r);
    assert.ok(h, 'the stance with its conflict is her help');
    assert.deepEqual([h.d.phase, h.d.via, h.d.at], ['accepted', 'stance', s.scene.at]);
    const t = turn(apply(s, r.events), ATTACK_L, 'I close in on the lookout and strike.');
    const enc = t.s.encounter;
    assert.ok(helperNow(enc, HILD), 'Hild fights at his side');
    assert.deepEqual(Object.keys(enc.participation), ['pc'], 'no party member: the PC alone shares');
    assert.ok(enc.line, 'a fight with a helper is on the line');
    assert.ok(enc.order.includes(HILD));
    assert.ok(enc.log.some((x) => x.actor === HILD && x.kind !== 'hold'), 'she acts in her own Initiative (until AP1: kept out)');
    // the same fight without her help: she is no part of it (until AP1 for anyone not of his party)
    const without = turn(withHild(at97), ATTACK_L, 'I close in on the lookout and strike.').s.encounter;
    assert.ok(!without.combatants[HILD] && !without.helpers && without.line && !without.participation, 'no helper: the solo fight as before');
});

test('P06 no help without this conflict: a pledge in general, an older ally note, kindness, a party member, no conflict here', () => {
    const s = withHild(at97);
    // a pledge naming no foe of this conflict books the stance (world memory), never a helper
    const general = world(s, [{ seq: 1, type: 'attitude', who: HILD, kind: 'ally', why: 'she likes him', evidence: 'I will always stand with you, Alaric' }], '"I will always stand with you, Alaric," Hild says.');
    assert.deepEqual(helperEvents(general), []);
    assert.ok(!general.events.some((e) => e.t === 'delta.rejected'), 'the stance itself is booked');
    // an older ally note (her attitude already over the line) brings no one into the next fight
    const fond = apply(s, general.events);
    assert.ok((fond.relations[`rel.${HILD}.attitude.pc`]?.value ?? 0) >= 20, 'the ally note stands');
    assert.ok(!turn(fond, ATTACK_L).s.encounter.combatants[HILD], 'no fight of hers from a note');
    // kindness is no fight stance at all
    const kind = world(s, [{ seq: 1, type: 'attitude', who: HILD, kind: 'ally', why: 'friendly', evidence: 'Hild smiles warmly at him' }], 'Hild smiles warmly at him.');
    assert.deepEqual(helperEvents(kind), []);
    // no conflict here (no foe he could fight): no help offered, none taken
    const calm = structuredClone(s);
    for (const id of [L, L2]) delete calm.scene.positions[id];
    assert.ok(!partyControls(calm, content).some((a) => a.act === 'help'), 'no request without a conflict');
    assert.deepEqual(helperEvents(world(calm, [{ seq: 1, type: 'attitude', who: HILD, kind: 'ally', why: 'x', evidence: 'Hild draws her short sword and lunges at the goblin lookout' }], 'Hild draws her short sword and lunges at the goblin lookout.')), []);
});

test('P06 his request: the existing decision call once; accept, decline, a condition; an answer it cannot record books nothing', async () => {
    const s = withHild(at97);
    assert.deepEqual(partyControls(s, content).filter((a) => a.act === 'help').map((a) => a.ref), [HILD], 'the party pane offers the request');
    const yes = decider({ decision: 'accept' });
    const accepted = await control(s, yes);
    assert.equal(yes.calls.length, 1, 'one decision call per request');
    assert.match(yes.calls[0][0].content, /this one fight/);
    const [h] = helperEvents(accepted);
    assert.deepEqual([h.d.phase, h.d.via], ['accepted', 'agreement']);
    assert.match(accepted.command.panels[0], /agreed to fight at his side in this fight \(help, no party: no share, no claim\)/);
    assert.ok(!accepted.combatRequest, 'before a fight no Turn of his is used');
    const s2 = apply(s, accepted.events);
    assert.ok(!partyControls(s2, content).some((a) => a.act === 'help'), 'no second request after a yes');
    assert.ok(turn(s2, ATTACK_L).s.encounter.helpers?.[HILD], 'she comes in with the fight here');
    // decline: nothing joins
    const no = await control(s, decider({ decision: 'decline' }));
    assert.equal(helperEvents(no)[0].d.phase, 'declined');
    assert.ok(!turn(apply(s, no.events), ATTACK_L).s.encounter.combatants[HILD]);
    // a condition: no help before it is met, no price booked
    const cond = await control(s, decider({ decision: 'condition', condition: 'pay me ten gold first' }));
    assert.deepEqual([helperEvents(cond)[0].d.phase, helperEvents(cond)[0].d.condition], ['conditional', 'pay me ten gold first']);
    assert.ok(!cond.events.some((e) => /^coin\.|^party\./.test(e.t)), 'nothing booked');
    assert.match(cond.command.panels[0], /will help only if: pay me ten gold first/);
    assert.ok(!turn(apply(s, cond.events), ATTACK_L).s.encounter.combatants[HILD], 'no fight of hers before the condition is met');
    // an answer outside the call's form: nothing booked, the request may be made again
    const odd = await control(s, decider({ decision: 'accept', share: 'half' }));
    assert.deepEqual(odd.events, []);
    assert.match(odd.command.panels[0], /could not be recorded/);
    // in a fight the request is his Turn (the hold of a tactical request)
    const fight = await control(withHild(at112), decider({ decision: 'accept' }));
    assert.ok(fight.combatRequest, 'in a fight: his Turn');
});

// ------------------------------------------------------------------------------------------------ joining
test('P06 joining his solo fight: once on the line and in full; no second Initiative, no retroactive strike; his share keeps what he earned', () => {
    const s = withHild(at112, agreed);
    const before = s.encounter;
    const t = turn(s, HOLD, 'I hold.');
    const enc = t.s.encounter;
    assert.ok(enc && enc.line, 'on the line from now on');
    assert.equal(enc.line.x.pc, 0);
    assert.equal(enc.line.x[SP2], 0, 'everyone at +band from him (the spearman ENGAGED: 0)');
    assert.deepEqual(enc.participation, { pc: { from: 0, qualified: true } }, 'his share entry takes over what he did');
    assert.deepEqual(enc.defeated, before.defeated, 'the defeat stays');
    assert.ok(enc.pending_xp >= before.pending_xp, 'the pending XP stays his');
    assert.deepEqual(enc.order.filter((id) => id !== HILD), before.order, 'no second Initiative for those in it');
    assert.ok(enc.order.includes(HILD), 'she takes her place by the joining rule');
    assert.equal(enc.helpers[HILD].via, 'agreement');
    assert.equal(enc.helpers[HILD].from, before.pending_xp);
    const joined = enc.combatants[HILD].current.joined_log;
    assert.ok(enc.log.slice(0, joined).every((x) => x.actor !== HILD), 'no deed of hers before she joined');
    // the same turn without her: the solo fight as before (no line, no share entry)
    const solo = turn(at112, HOLD, 'I hold.').s.encounter;
    assert.ok(!solo?.line && !solo?.participation && !solo?.helpers);
});

// ------------------------------------------------------------------------------------------------ fall, leave, turn
/** the fight with Hild in it (#112 + her agreement, one held Turn) and its ctx for one more action */
function fightWithHild() {
    const s = turn(withHild(at112, agreed), HOLD, 'I hold.').s;
    return { s, ctx: (st) => ({ enc: st.encounter, content, dice: Dice.from(st), state: st, c: true }) };
}

test('P06 a helper who falls is no foe\'s defeat: no XP, no loot, no contract; the last helper out, Alaric alone, the fight goes on and ends by the line\'s rule', () => {
    const { s, ctx } = fightWithHild();
    const st = structuredClone(s), enc = st.encounter;
    if (!enc.combatants[SP2] || enc.combatants[SP2].current.defeated) return assert.fail('the spearman is in the fight');
    enc.line.x[HILD] = enc.line.x[SP2];
    enc.combatants[HILD].current.hp = 1;
    const pending = enc.pending_xp;
    const r = attackAction(ctx(st), SP2, HILD, null);
    assert.ok(!r.illegal, r.illegal);
    assert.equal(enc.combatants[HILD].current.defeated, true);
    assert.ok(!enc.defeated.includes(HILD), 'no foe\'s defeat');
    assert.equal(enc.pending_xp, pending, 'no XP from her');
    assert.equal(enc.combatants[HILD].current.resolution, undefined, 'no contract source');
    assert.equal(enc.helpers[HILD].to, pending, 'her span ends');
    assert.ok(!helperNow(enc, HILD));
    assert.equal(terminal(enc), false, 'Alaric alone against the spearman: the fight goes on');
    // the spearman falls too: the line's own end, his XP alone, her nowhere in it
    enc.combatants[SP2].current.hp = 1;
    attackAction(ctx(st), 'pc', SP2, 'warrior.basic_attack');
    assert.equal(terminal(enc), true);
    const end = endEncounterEvents(st, content, enc);
    const summary = end.events.find((e) => e.t === 'encounter.ended').d.summary;
    assert.ok(!summary.defeated.includes(HILD));
    assert.deepEqual(Object.keys(summary.xp_shares), ['pc']);
    assert.ok(!end.events.some((e) => e.d?.id === HILD && /^(?:xp|level)\./.test(e.t)), 'no XP of hers');
    st.entities[HILD].status = 'dead';
    assert.ok(!lootEvents(st, content, enc).events.some((e) => e.d?.object?.source?.encounter && JSON.stringify(e).includes(HILD)), 'no loot from her');
});

test('P06 a foe she defeats counts for his contract as a companion\'s; she gets no share', () => {
    const { s, ctx } = fightWithHild();
    const st = structuredClone(s), enc = st.encounter;
    enc.line.x[HILD] = enc.line.x[SP2];
    enc.combatants[SP2].current.hp = 1;
    const pending = enc.pending_xp;
    // her own attack as her Turn chooses it (a warrior's sheet: its basic attack); hit or miss by the dice of the state
    let r;
    for (let i = 0; i < 12 && !enc.combatants[SP2].current.defeated; i++) {
        r = attackAction(ctx(st), HILD, SP2, 'warrior.basic_attack');
        assert.ok(!r.illegal, r.illegal);
    }
    assert.equal(enc.combatants[SP2].current.defeated, true);
    assert.ok(enc.defeated.includes(SP2));
    assert.ok(enc.pending_xp > pending, 'the defeat adds to the pool');
    assert.deepEqual(enc.combatants[SP2].current.resolution.members, ['pc'], 'counted for his work (the party\'s rule), she is no member');
    const summary = endEncounterEvents(st, content, enc).events.find((e) => e.t === 'encounter.ended').d.summary;
    assert.deepEqual(Object.keys(summary.xp_shares), ['pc'], 'no share of hers');
});

test('P06 leaving: her own flight; her stand-down (out of the fight, nobody\'s target); his flight (it ends for him, she stays, her values booked)', () => {
    // her own flight (the story's intent)
    {
        const { s } = fightWithHild();
        const st = structuredClone(s);
        st.encounter.intents[HILD] = 'flee';
        st.encounter.line.x[HILD] = st.encounter.line.x.pc - 2;
        const enc = turn(st, HOLD, 'I hold.').s.encounter;
        const fled = enc ? enc.combatants[HILD].current.escaped : true;
        assert.ok(fled, 'she got away');
        if (enc) assert.ok(enc.helpers[HILD].to != null && !helperNow(enc, HILD));
    }
    // her stand-down, shown in the reply: out of the fight from the next Turn
    {
        const { s } = fightWithHild();
        const prose = 'Hild lowers her sword. "I have no quarrel left with them," she says, and steps back from the fight.';
        const r = world(s, [{ seq: 1, type: 'attitude', who: HILD, kind: 'stand_down', why: 'she has had enough', evidence: 'I have no quarrel left with them' }], prose);
        assert.equal(helperEvents(r)[0]?.d.phase, 'withdrawn');
        const enc = turn(apply(s, r.events), HOLD, 'I hold.').s.encounter;
        if (enc) {
            assert.equal(enc.combatants[HILD].side, 'neutral');
            assert.ok(enc.helpers[HILD].stood_down && !helperNow(enc, HILD));
            assert.ok(!enc.log.slice(enc.log.findIndex((x) => x.actor === 'pc')).some((x) => x.target === HILD || (x.strikes || []).some((k) => k.target === HILD)), 'nobody\'s target');
        }
    }
    // his flight: the fight ends for him; she stays here, her condition booked on her sheet
    {
        const { s } = fightWithHild();
        const st = structuredClone(s);
        st.encounter.line.x[SP2] = st.encounter.line.x.pc + 2;
        st.encounter.combatants[HILD].current.hp = 20;
        const t = turn(st, { kind: 'flee' }, 'I run.');
        assert.ok(t.r.events.some((e) => e.t === 'encounter.ended'), 'the fight is over for him');
        assert.ok(!t.r.events.some((e) => e.t === 'scene.left' && e.d.id === HILD), 'she stays');
        assert.equal(t.s.entities[HILD].sheet.hp, 20, 'her values booked');
        assert.equal(t.s.helpers?.[HILD], undefined, 'the help is spent with the fight');
        assert.ok(!t.s.party?.members?.[HILD], 'no party');
    }
});

test('P06 §16.5: an active helper whose hostile stance the reply books is his foe from then on (XP, loot by the foes\' rules); without it she stays his helper', () => {
    const { s, ctx } = fightWithHild();
    const prose = 'Hild turns on Alaric and swings her short sword at him.';
    const r = world(s, [{ seq: 1, type: 'attitude', who: HILD, kind: 'hostile', why: 'she was paid to', evidence: 'Hild turns on Alaric and swings her short sword at him' }], prose);
    assert.equal(helperEvents(r)[0]?.d.phase, 'turned');
    const t = turn(apply(s, r.events), HOLD, 'I hold.');
    const enc = t.s.encounter;
    assert.equal(enc.combatants[HILD].side, 'hostile', 'a foe now');
    assert.ok(enc.helpers[HILD].turned && !helperNow(enc, HILD), 'no lasting helper status over a real foe');
    assert.equal(typeof enc.combatants[HILD].fixed.defeat_xp, 'number');
    // struck down now she counts as a foe's defeat
    const st = structuredClone(t.s), e2 = st.encounter;
    e2.line.x[HILD] = e2.line.x.pc;
    e2.combatants[HILD].current.hp = 1;
    const pending = e2.pending_xp;
    attackAction(ctx(st), 'pc', HILD, 'warrior.basic_attack');
    assert.ok(e2.defeated.includes(HILD) && e2.pending_xp > pending, 'a defeated foe');
    // without such a booking (a reply that shows nothing of it) she stays at his side
    const still = turn(s, HOLD, 'I hold.').s.encounter;
    if (still?.combatants[HILD]) assert.equal(still.combatants[HILD].side, 'ally');
});

// ------------------------------------------------------------------------------------------------ party, area
test('P06 beside his party: the party\'s share unchanged, the helper outside it; group orders never hers', () => {
    const u22 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const s43 = foldChat(u22, 43).state;
    const CHIEF = 'mon.mossback_warrens_c1_l1_e3';
    const s = withHild(s43, agreed);
    const t = turn(s, { kind: 'attack', skill: 'mage.basic_attack', target: CHIEF, move: 'closer' }, 'I go at the chief.');
    const enc = t.s.encounter || t.r.events.findLast((e) => e.t === 'encounter.started')?.d.encounter;
    assert.deepEqual(Object.keys(enc.participation).sort(), ['npc.dole', 'pc'], 'the party shares as before');
    assert.ok(enc.helpers?.[HILD], 'the helper beside them');
    assert.ok(!enc.participation[HILD]);
    assert.ok(!t.s.party.members[HILD], 'no party member');
    // the party's orders (wait, follow, remove, a share) name its members only, never the helper; what stays offered is
    // the existing invitation, her own consent as before (help is no membership, and no way around it)
    assert.deepEqual(partyControls(t.s, content).filter((a) => a.ref === HILD || String(a.ref).startsWith(HILD + ' ')).map((a) => a.act), ['invite'], 'no order of the party for her');
});

test('P06 his area attack does not strike a helper standing in its reach (no aim of his at her)', () => {
    const { s } = fightWithHild();
    const st = structuredClone(s);
    st.encounter.line.x[HILD] = st.encounter.line.x[SP2];
    const t = turn(st, { kind: 'attack', skill: 'warrior.cleave', target: SP2 }, 'I cleave at the spearman.');
    // his records of the turn (the fight may end with it: the outcome keeps them)
    const mine = (t.out?.records || []).filter((x) => x.actor === 'pc' && x.kind === 'attack');
    assert.ok(mine.length, 'his attack');
    assert.equal(mine[0].skill, 'warrior.cleave');
    assert.ok(!mine.some((x) => (x.strikes || []).some((k) => k.target === HILD)), 'she is not struck');
    assert.ok(mine[0].strikes.some((k) => k.target === SP2), 'the foe in its reach is');
});

// ------------------------------------------------------------------------------------------------ record, fold, swipe
test('P06 save, reload, swipe: her agreement and her joining are the turn records\'; a reply swiped away takes them with it', async () => {
    const play = async (withAgreement) => {
        const copy = chat.slice(0, 98).map((m) => structuredClone(m));
        const k = copy.findLastIndex((m, j) => j < 97 && m.extra?.avereth?.events);
        const s = foldChat(copy, 97).state;
        copy[k].extra.avereth.events.push(...hildEvents(s), ...(withAgreement ? [agreed(s)] : []));
        delete copy[97].extra.avereth;
        copy[97].extra.avereth_action_input.base_revision = actionPrefix(copy, 97);
        await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { throw new Error(`no model call (${purpose})`); } });
        return copy;
    };
    const played = await play(true);
    const once = foldChat(played).state, twice = foldChat(played.map((m) => structuredClone(m))).state;
    const enc = once.encounter || rec(played[97]).events.findLast((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(enc?.helpers?.[HILD], 'the fight of the record has her');
    assert.deepEqual(once.encounter, twice.encounter, 'reloaded: the same fight');
    assert.deepEqual(once.helpers, twice.helpers);
    // the reply that carried her agreement swiped away (the agreement gone from the record): the turn played again has no helper
    const swiped = await play(false);
    const enc2 = foldChat(swiped).state.encounter || rec(swiped[97]).events.findLast((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(!enc2?.helpers && !enc2?.combatants?.[HILD]);
});

test('P06 his request in words beside his attack (no HUD): their answer through the one decision call first, then his attack starts the fight with her at his side', async () => {
    const play = async (decision) => {
        const copy = chat.slice(0, 98).map((m) => structuredClone(m));
        const k = copy.findLastIndex((m, j) => j < 97 && m.extra?.avereth?.events);
        const s = foldChat(copy, 97).state;
        copy[k].extra.avereth.events.push(...hildEvents(s));
        delete copy[97].extra.avereth;
        delete copy[97].extra.avereth_action_input;
        copy[97].mes = 'Hild, help me with them! I close in on the goblin lookout and strike.';
        const calls = [];
        const llm = async ({ purpose, messages }) => {
            calls.push(purpose);
            if (/^plan/.test(purpose)) return { content: JSON.stringify({ commands: [
                { seq: 1, type: 'party', act: 'help', who: HILD, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null, quote: 'Hild, help me with them!' },
                { seq: 2, type: 'move', dir: 'closer', target: L, sprint: null, quote: 'I close in on the goblin lookout' },
                { seq: 3, type: 'use_skill', skill: 'warrior.basic_attack', target: L, quote: 'strike' },
            ] }) };
            if (purpose === 'party_decision') { const q = JSON.parse(messages.at(-1).content); return { content: JSON.stringify({ request: q.request, who: q.who, decision }) }; }
            throw new Error(`no model call (${purpose})`);
        };
        await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm });
        return { copy, calls, events: rec(copy[97])?.events || [] };
    };
    const yes = await play('accept');
    assert.deepEqual(yes.calls.filter((p) => p === 'party_decision'), ['party_decision'], 'one decision call');
    const agreement = yes.events.find((e) => e.t === 'helper.agreement');
    assert.equal(agreement?.d.phase, 'accepted');
    const started = yes.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(yes.events.indexOf(agreement) < yes.events.findIndex((e) => e.t === 'encounter.started'), 'her answer before the fight');
    assert.ok(started?.helpers?.[HILD] && started.combatants[HILD]?.side === 'ally', 'she fights at his side');
    // her refusal: the same attack, the fight without her
    const no = await play('decline');
    assert.equal(no.events.find((e) => e.t === 'helper.agreement')?.d.phase, 'declined');
    const alone = no.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(alone && !alone.helpers && !alone.combatants[HILD], 'no helper after a no');
});

test('P06 no lasting helper: an agreement is spent with the fight here and ends with the scene; it is no membership and no claim', () => {
    const s = withHild(at97, agreed);
    assert.equal(s.helpers[HILD].phase, 'accepted');
    // the scene changes before a fight: the agreement goes with it (here she would not come along anyway)
    const other = Object.keys(s.places).find((id) => id !== s.scene.at && s.places[id]?.parent === s.places[s.scene.at]?.parent) || 'place.elsewhere';
    const moved = apply(s, [{ t: 'scene.moved', d: { at: other, reset_present: true } }]);
    assert.ok(!moved.helpers?.[HILD], 'the scene changed: no help left');
    // the fight here ends: spent, the next fight here has no helper unless asked again
    const fought = apply(s, [{ t: 'encounter.ended', d: { summary: {} } }]);
    assert.ok(!fought.helpers?.[HILD], 'spent with the fight');
    assert.ok(!fought.party?.members?.[HILD] && !Object.values(fought.party?.claims || {}).some((c) => c.who === HILD), 'no membership, no claim');
});
