// Runtime V4: one turn (docs/RUNTIME_V4_PLAN.md §3.1). The router sends '#' commands, character creation, combat
// (a running fight, a commitment to be resolved, a declared attack) and declared stealth to the V3 engine, unchanged;
// every other message of a V4 campaign is a story turn:
//
//   player message -> interpreter (LLM, host) -> agency guard -> command handlers (engine) -> PLAYER ACTIONS
//   narrator (pure prose) -> extractor (LLM, host, in the background) -> firewall -> world handlers (engine)
//
// The host (src/host.js) makes the LLM calls and stores the results on the messages; this module is pure: the same
// state and answers give the same events, so swipes, regenerations and the fold never re-decide anything.
import { Dice } from '../rng.js';
import { impossibleEvents } from './guild.js';
import { latchEvents, isHalt, watchWindows, windowEvents } from './objectives.js';
import { heldEvents } from './recovery.js';
import { recordWork } from '../party_rewards.js';
import { following } from '../party.js';
import { applyEvent } from '../state.js';
import { clone, hash32 } from '../util.js';
import { readTurn } from '../ir.js';
import { campInspection } from './camp.js';
import { commandSequence } from './commands.js';
import { applyWorld } from './world.js';
import { syncEvents } from './living.js';
import { INTERPRETER_VERSION } from './interpret.js';
import { EXTRACTOR_VERSION } from './extract.js';

/**
 * Which engine resolves this message: 'v3' for commands, creation, combat and stealth (the V3 engine, unchanged in a V4
 * campaign), 'v4' for a story turn (interpreter and extractor). The route of the message's Intent IR (src/ir.js).
 */
export function routeTurn(state, content, text) {
    return readTurn(String(text ?? ''), state, content).route;
}

function serializableAuth(auth) {
    return {
        // Arch-Paket 3 (§13.4.3): no local steps (approach, search) any more – a step within the place books nothing
        go: auth.go, gos: auth.gos, roam: auth.roam, take: auth.take, takeNames: auth.takeNames || {},
        // .281 Etappe 5 (B15, ENT-358): the units a TAKE step of more than one takes (commands.js take), only when there are
        ...(auth.takeQty ? { takeQty: auth.takeQty } : {}), gather: auth.gather,
        ...(auth.stayDenied ? { stayDenied:auth.stayDenied } : {}),
        ...(auth.stayUntil ? { stayUntil:auth.stayUntil } : {}),
        rest: auth.rest, timeCap: auth.timeCap, ...(auth.journey ? { journey: auth.journey } : {}), ...(auth.road ? { road: auth.road } : {}), ...(auth.pulse ? { pulse: auth.pulse } : {}),
        ...(auth.localInitiative ? {localInitiative:auth.localInitiative} : {}),
        // .281 Etappe 10 (Fachplan B §2.2, 2F): the turn's one hint {src, type, key, id}; the fold's lock reads it (state.js)
        ...(auth.hint ? { hint: auth.hint } : {}),
        // Handel Stufe 1.3 (Fachplan Handel 11 §7.2): the trade partners of this turn's trade steps, the narrator's focus
        ...(auth.trade?.length ? { trade: auth.trade } : {}),
        // Arch-P5 fix (category A, §13.1 P: Würfe): his sneaking step within the place (commands.js), checked by the world
        // against the actual observers there (world.js local stealth)
        ...(auth.sneak ? { sneak: auth.sneak } : {}),
        // Prototype C (src/v4/planner.js): the engine's own time and recovery this turn
        ...(auth.c ? { c: true, booked_min: auth.booked_min || 0, recovered: !!auth.recovered } : {}),
    };
}

/**
 * Prototype C (4.3.0-c.6.6.6): the coin the engine booked for Alaric in this turn, each change as its events have it (a
 * sale, a purchase, a payment, a Guild payout), for the System block (src/display.js). An offer or a bid alone books
 * none. kind: sale | payout (a transaction to him from a buyer or the Guild), purchase (one he made from an offer),
 * paid, received.
 */
function coinBooked(events) {
    return events.flatMap((e, i) => {
        if (e.t !== 'coin.changed' || e.d.id !== 'pc' || !e.d.delta) return [];
        const txn = [events[i + 1], events[i - 1]].find((x) => x?.t === 'transaction.completed');
        const kind = e.d.delta > 0
            ? (txn?.d.to === 'pc' ? (txn.d.from === 'guild' ? 'payout' : 'sale') : 'received')
            : (txn?.d.offer ? 'purchase' : 'paid');
        return [{ kind, delta: e.d.delta, before: e.d.value - e.d.delta, after: e.d.value, why: e.d.why || null }];
    });
}

/**
 * Resolve a V4 story turn: the interpreted commands (after the agency guard) against the state, with the engine's dice.
 * @param {{msg?: number, commands: object[], dropped?: object[], interp?: object, board?: object}} input
 *   interp: {version, ms, source, failed?, error?}; board: the engine board's selected offers for this turn
 * @returns {{events, outcome, state, command: null|{panels: string[], llm: null}}}
 */
export function playerTurnV4(...args) {
    return storySequence(...args).next().value;
}

export function* storySequence(state, content, text, { msg = null, commands = [], dropped = [], interp = {}, board = null, c = false, skipPulse = false, invitations = false, hintSlot = true, panelUnlessOpen = false, recent = '' } = {}) {
    if (!state.meta.started) throw new Error('campaign not started');
    const s = clone(state);
    const dice = Dice.from(s);
    const events = [];
    const watch = c && watchWindows(s, content, (judgement) => emit(judgement));
    const emit = (e) => {
        if (dice.n !== s.rng.n) e.rng_to = dice.n;
        applyEvent(s, e);
        events.push(e);
        if (watch) watch(e);
    };
    const input = String(text ?? '');
    // Arch-Paket 3 (K3 port): a successful search whose reply the extractor never read last turn is resumed, not rolled anew
    const unreceived = c && state.last?.extract_error ? (state.last.outcome?.search_checks || []).filter((x) => x.search && x.success) : [];
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: hash32(input), input: input.slice(0, 240) } });
    emit({ t: 'cmd.interpreted', d: {
        version: interp.version || INTERPRETER_VERSION, source: interp.source || 'json', ms: interp.ms ?? null, failed: !!interp.failed,
        ...(interp.error ? { error: String(interp.error).slice(0, 200) } : {}),
        commands: commands.map((c) => ({ ...c })), dropped: dropped.map((x) => ({ type: x.command?.type, rule: x.rule, quote: x.command?.quote ?? null })),
    } });
    // Patch 8: the Dungeon he is at, its cycle and its companies, as time has brought them (src/v4/living.js)
    if (c) syncEvents(s, content, emit);
    const freeLook = c && !interp.failed && !commands.length && !dropped.length && /^\s*\*?(?:I (?:look|inspect|survey|examine|search)|what (?:is|lies))\b/i.test(input)
        && !/["“”]|\b(?:and|then)\b/i.test(input) && campInspection(s, input);
    const steps = freeLook ? [{seq:1, type:'activity', kind:'search', quote:input, what:input}] : commands;
    // Arch-Paket 4 (§13.6): recent, the end of the last reply the planner read (unlisted.js: its guard against invented targets)
    const ctx = yield* commandSequence(s, content, steps, emit, { msg, dice, board, c, dropped, text, skipPulse, invitations, hintSlot, panelUnlessOpen, unreceived, recent, frame: c ? interp.travel_frame ?? null : null });
    if (c) syncEvents(s, content, emit);
    // .281 Etappe 12 Teil B (D1a; Fachplan D §8.1): an arrival the engine booked in this phase (a return stone) latches a
    // contract's REACH in event order, never behind a halt (objectives.js); the reply's own arrivals latch in world.js
    // Teil C (§10.1): a latched objective is work of Alaric and of the members actually with him (world.js latch the same)
    // Nutzertest D4 (ENT-431): a contract's thing that came into his hands by a step of his here (a take, a hand-over) is
    // that thing, wherever he got it (recovery.js heldEvents), before the slip reads it
    if (c) for (const e of heldEvents(s, events, { halted: events.some(isHalt) })) emit(e);
    if (c) for (const e of latchEvents(s, events)) {
        emit(e);
        if (s.party && s.quests[e.d.id]?.latched?.[e.d.objective]) recordWork(s, emit, s.quests[e.d.id], e.d.perf, ['pc', ...following(s).map((m) => m.who)]);
    }
    if (c && Object.values(s.quests).some((q) => q.status === 'active' && q.objectives?.some((o) => o.window || o.work))) {
        windowEvents(s, content, emit);
        impossibleEvents(s, content, emit);
    }
    const clarify = ctx.resolutions.find((r) => r.status === 'clarify');
    // Patch 3 (live 18.10.2026: "I settle on the ring of stones for my camp this night and go looking for animals to
    // hunt": the camp's length was a question, and the hunt was lost with it): a question about one step stops that
    // step and the steps that rest on it (needs); the steps that stand on their own are his and are taken
    const standing = ctx.resolutions.filter((r) => r.status !== 'clarify' && !(r.status === 'refused' && /^needs step/.test(r.reason || '')));
    if (clarify && !standing.length) {
        // an ambiguous reference: the System asks, nothing is booked, no story turn (plan §4.4)
        // Nutzertest D3 (ENT-430; M4-G-31027 #16 "CLARIFY — which one?" for a payment whose own line said what was open):
        // a step that asks with another line than CLARIFY (NOT PAID — …) is shown with that line, never a bare question
        const line = ctx.actions.find((a) => a.startsWith(`${clarify.seq}. CLARIFY`)) || ctx.actions.find((a) => a.startsWith(`${clarify.seq}. `)) || 'CLARIFY — which one?';
        return { events: [], outcome: null, state, command: { panels: [`[SYSTEM // CLARIFY]\n${line.replace(/^\d+\. (?:CLARIFY — )?/, '')}\nNothing was booked; name it and send the message again.`], llm: null } };
    }
    for (const q of ctx.resolutions.filter((r) => r.status === 'clarify')) {
        const i = ctx.actions.findIndex((a) => a.startsWith(`${q.seq}. CLARIFY`));
        const question = (i >= 0 ? ctx.actions[i] : '').replace(/^\d+\. CLARIFY — /, '') || 'which one?';
        if (i >= 0) ctx.actions[i] = `${q.seq}. OPEN QUESTION — ${q.quote ? `"${String(q.quote).slice(0, 80)}": ` : ''}${question} He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him).`;
        ctx.engineLines.push(`QUESTION — ${question} (only this step waits; the rest of the message was taken)`);
    }
    const actions = interp.failed
        ? ['NOTHING TO BOOK — the engine could not read what Alaric decided in this message; narrate only what changes nothing about him (no travel, no payment, no acceptance), and stop at his next decision.']
        : ctx.actions.length ? ctx.actions : ['NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world\'s response.'];
    if (ctx.camp && ctx.auth.gather) {
        ctx.camp.gather = steps.filter(cmd => cmd.type === 'activity' && cmd.kind === 'gather' &&
            ctx.resolutions.some(r => r.seq === cmd.seq && r.status === 'authorized')).map(cmd => cmd.what).filter(Boolean);
    }
    const outcome = {
        kind: 'v4', actions, extra: ctx.extra, resolutions: ctx.resolutions, expected_keys: ctx.expectedKeys,
        auth: { ...serializableAuth(ctx.auth), ...(c && interp.travel_frame ? { continuation:interp.travel_frame } : {}) }, ...(ctx.camp ? {camp:ctx.camp} : {}), conditionals: ctx.conditionals, booked: ctx.booked, board: ctx.boardShown,
        search_checks: ctx.searchChecks, check_die: null, interp_failed: !!interp.failed,
        // Arch-P4 (§13.8): who was with him before the command phase (a P hand-over of theirs in the reply is theirs), and
        // where the command phase left him (a later reply to the same outcome finds him moved on: its ways are behind him)
        ...(c ? { present_at_start: [...state.scene.present], scene_at: s.scene.at } : {}),
        dropped: dropped.map((x) => ({ type: x.command?.type, rule: x.rule, quote: x.command?.quote ?? null })),
        ...(ctx.engineLines.length ? { engine_lines: ctx.engineLines } : {}),
        // .281 Etappe 10 (ENT-324): the optional occasion lines of this turn for the narrator ({kind, line}; the hint slot's)
        ...(ctx.occasions?.length ? { occasions: ctx.occasions } : {}),
        // NPC E2-A: the people offered per GO step and the Guild desk steps (only when there are any)
        ...(Object.keys(ctx.knownAt || {}).length ? { known_at: ctx.knownAt } : {}),
        ...(Object.keys(ctx.desk || {}).length ? { desk: ctx.desk } : {}),
        ...(c && coinBooked(events).length ? { coin: coinBooked(events) } : {}),
    };
    emit({ t: 'outcome.recorded', d: { outcome, situations: [] } });
    // User29 P30: a step's player line (the panel's), beside the record, never in it
    return { events, outcome, state: s, command: null, ...(ctx.display ? { display: ctx.display } : {}) };
}

/**
 * Apply the extractor's answer to the reply of a V4 campaign turn (story or V3-routed): the firewall, then the world.
 * @returns see world.js applyWorld; plus `extraction` for the record
 */
export function replyTurnV4(state, content, answer, { msg = null, prose = '', ms = null, source = 'extractor', repaired = false, chronicle = null, invalid = [], planned = [], moves = null, booked = [], untold = [], untoldTrade = null, untoldFightMin = 0 } = {}) {
    const r = applyWorld(state, content, answer, { msg, prose, chronicle, invalid, planned, booked, untold, untoldTrade, untoldFightMin });
    const s = r.state;
    // Fachplan Reise/Ort/Szene §4.1 (E2): the diagnosis of this reply's movement (moves: the parser's and the world's counts)
    const counted = { ...(moves || {}) };
    for (const [k, n] of Object.entries(r.moves || {})) counted[k] = (counted[k] || 0) + n;
    const summary = { t: 'extract.applied', d: { version: EXTRACTOR_VERSION, source, ms, repaired, deltas: (answer.deltas || []).length, rejected: r.rejected.length, ...(Object.keys(counted).length ? { moves: counted } : {}), ...(r.cOpen?.length ? { c_open: r.cOpen } : {}), ...(r.snaps?.length ? { snaps: r.snaps } : {}), ...(r.hints?.length ? { hints: r.hints } : {}) } };
    applyEvent(s, summary);
    return { ...r, events: [...r.events, summary] };
}
