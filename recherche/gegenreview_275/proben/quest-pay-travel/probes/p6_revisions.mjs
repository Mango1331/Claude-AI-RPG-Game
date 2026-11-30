// Probe 6 (question 2): swipe, regenerate and a failing/retried world reading on a multi-step turn bound to an arrival.
// No double payout, no double payment, the conditional steps still valid or cleanly expired.
import { engine, rootOf, U20, SC, scripted, scores, NEVER, forcePulse, say, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const host = await E.imp('src/host.js');
const S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const TEXT = 'I leave the dungeon, go to the guild hall and turn the contract in.';
const plan2 = [{ seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon, go to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }];
const facts = (chat) => { const f = E.foldChat(chat), s = f.state; return { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, hp: s.entities.pc.sheet.hp, xp: s.entities.pc.sheet.xp, level: s.entities.pc.sheet.level, minute: s.clock.minute, trap: s.features['feat.1'].status, failures: f.failures.length, errors: f.errors.length,
    payouts: chat.flatMap((m) => host.messageEvents(m).filter((e) => e.t === 'coin.changed' && /Guild payout/.test(e.d.why || ''))).length, checks: chat.flatMap((m) => host.messageEvents(m).filter((e) => e.t === 'check.recorded' && e.d.feature === 'feat.1')).length }; };
const extractOk = (x) => [{ purpose: 'extract', content: JSON.stringify(x) }];

/** ST's native swipe of the last reply to a NEW swipe, then the generation and its reading. */
async function swipeNew(chat, a, prose, extraction, { calls = [] } = {}) {
    const msg = chat[a];
    if (!Array.isArray(msg.swipes)) { msg.swipes = [msg.mes]; msg.swipe_info = [{ extra: structuredClone(msg.extra) }]; msg.swipe_id = 0; }
    // ST: display_text removed, swipe_id advanced; the old extra is carried into the new swipe until the reply arrives
    if (msg.extra) delete msg.extra.display_text;
    msg.swipe_id = msg.swipes.length;
    msg.swipe_info.push({ extra: {} });
    E.onSwipedV4(chat, a); // MESSAGE_SWIPED
    const r = await E.prepareGenerationAsync(chat, E.content, { type: 'swipe', llm: scripted([], calls) }); // the interceptor
    // the new text arrives (ST saveReply 'swipe'); the stream path of index.js drops the carried record of another text
    msg.mes = prose; msg.swipes[msg.swipe_id] = prose;
    if (E.rec(msg)?.text_hash !== undefined) delete msg.extra.avereth;
    const p = E.processReplyAny(chat, a, E.content, {});
    const res = p.extract ? await E.runExtraction(chat, a, E.content, scripted(extractOk(extraction))) : null;
    return { prepare: r.action, calls, processed: p, res };
}
/** ST's swipe back to an existing swipe. */
function swipeTo(chat, a, k) {
    const msg = chat[a];
    msg.swipe_id = k; msg.mes = msg.swipes[k]; msg.extra = structuredClone(msg.swipe_info[k]?.extra || {});
    return E.onSwipedV4(chat, a);
}

// ---------------------------------------------------------------- 1. swipes of an arrival with payout
{
    const chat = structuredClone(U20.chat.slice(0, 49));
    const before = facts(chat);
    await say(E, chat, TEXT, plan2);
    const u = chat.length - 1;
    const conditionals = JSON.stringify(outcomeOf(E, chat, u).conditionals);
    await reply(E, chat, 'He walks back and the clerk pays him.', ex({ 1: true }, [HALL]));
    const a = chat.length - 1;
    show('1. first reply: arrival and payout', { before, after: facts(chat) });
    const s1 = await swipeNew(chat, a, 'He walks back; the clerk counts the coins out, slowly.', ex({ 1: true }, [HALL]));
    show('1a. swipe to a new reply that arrives again', { prepare: s1.prepare, plannerCalls: s1.calls, res: s1.res, after: facts(chat), sameRoll: JSON.stringify(outcomeOf(E, chat, u).conditionals) === conditionals });
    const s2 = await swipeNew(chat, a, 'He stops at the gate of the catacombs and looks back.', ex({ 1: false }, [CATA]));
    show('1b. swipe to a new reply that stops at the gate', { prepare: s2.prepare, res: s2.res, after: facts(chat), expired: (E.rec(chat[a]).events || []).filter((e) => e.t === 'cmd.expired').length, card: card(E, chat, u, a)?.items });
    swipeTo(chat, a, 0);
    show('1c. swipe back to the first reply', { after: facts(chat), panelHasPayout: panelLines(chat, a).some((l) => /Guild payout/.test(l)) });
    swipeTo(chat, a, 2);
    show('1d. forward to the third again', { after: facts(chat) });
    // reload: the saved chat folds the same
    const again = JSON.parse(JSON.stringify(chat));
    E.refreshRevisionDisplay(again);
    show('1e. reload', { same: JSON.stringify(facts(again)) === JSON.stringify(facts(chat)) });
    // a new message after the swipe: the next turn starts from the active swipe only
    swipeTo(chat, a, 1);
    await say(E, chat, 'I look around.', []);
    show('1f. next message on swipe 1 (arrived, paid)', { after: facts(chat) });
}
// ---------------------------------------------------------------- 2. regenerate (ST deletes the reply and generates anew)
{
    const chat = structuredClone(U20.chat.slice(0, 49));
    await say(E, chat, TEXT, plan2);
    await reply(E, chat, 'He walks back and the clerk pays him.', ex({ 1: true }, [HALL]));
    chat.pop();
    const calls = [];
    const r = await E.prepareGenerationAsync(chat, E.content, { type: 'regenerate', llm: scripted([], calls) });
    await reply(E, chat, 'He walks back; the clerk pays him again?', ex({ 1: true }, [HALL]));
    show('2. regenerate', { prepare: r.action, plannerCalls: calls, after: facts(chat) });
}
// ---------------------------------------------------------------- 3. the same reply read twice; the world reading fails and is retried
{
    const chat = structuredClone(U20.chat.slice(0, 49));
    await say(E, chat, TEXT, plan2);
    const u = chat.length - 1;
    chat.push({ mes: 'He walks back and the clerk pays him.', is_user: false, is_system: false, extra: {} });
    const a = chat.length - 1;
    E.processReplyAny(chat, a, E.content, {});
    show('3a. reply shown, world reading pending', { status: E.rec(chat[a]).extraction.status, after: facts(chat), card: card(E, chat, u, a), panel: panelLines(chat, a) });
    // every extractor answer invalid: the reading fails
    const bad = [{ purpose: 'extract', content: 'not json' }, { purpose: 'extract_repair', content: '{"oops":' }, { purpose: 'extract_repair', content: '' }];
    const calls = [];
    const res = await E.runExtraction(chat, a, E.content, scripted(bad, calls));
    show('3b. world reading failed', { res, calls, status: E.rec(chat[a]).extraction.status, after: facts(chat), events: E.rec(chat[a]).events.map((e) => e.t), card: card(E, chat, u, a), panel: panelLines(chat, a), corrections: E.rec(chat[a]).corrections });
    // a second runExtraction without the host's retry does nothing
    const none = await E.runExtraction(chat, a, E.content, scripted([]));
    show('3c. runExtraction on a failed record', none);
    // the host's "Abschluss fortsetzen" (index.js resumeActionCompletion): the record goes back to pending, read again
    const r = E.rec(chat[a]);
    host.setRec(chat[a], { ...r, events: [], continuation: undefined, extraction: { ...r.extraction, status: 'pending' } });
    const ok = await E.runExtraction(chat, a, E.content, scripted(extractOk(ex({ 1: true }, [HALL]))));
    show('3d. retried: applied', { ok, after: facts(chat), card: card(E, chat, u, a)?.items });
    const twice = await E.runExtraction(chat, a, E.content, scripted([]));
    const p2 = E.processReplyAny(chat, a, E.content, {});
    show('3e. read again / processed again', { twice, p2, after: facts(chat) });
}
// ---------------------------------------------------------------- 4. the trap catches him: swipe keeps the roll, the harm once
await scores(E.content, { moderate: NEVER }, async () => {
    const chat = structuredClone(U20.chat.slice(0, 49));
    await say(E, chat, TEXT, plan2);
    const u = chat.length - 1;
    const cond = JSON.stringify(outcomeOf(E, chat, u).conditionals), res0 = JSON.stringify(outcomeOf(E, chat, u).resolutions);
    await reply(E, chat, 'He walks; a plate clicks in the second gallery.', ex({ 1: true }, [HALL]));
    const a = chat.length - 1;
    const first = facts(chat);
    const s1 = await swipeNew(chat, a, 'He walks; a plate clicks. Again.', ex({ 1: true }, [HALL]));
    show('4. failed trap: swipe', { first, afterSwipe: facts(chat), sameRoll: JSON.stringify(outcomeOf(E, chat, u).conditionals) === cond, sameResolutions: JSON.stringify(outcomeOf(E, chat, u).resolutions) === res0, plannerCalls: s1.calls });
});
// 4b. the roll is not re-drawn when the dice content changes back (a swipe after the scores are normal again must keep the stored failed roll)
{
    let chat, u, a;
    await scores(E.content, { moderate: NEVER }, async () => {
        chat = structuredClone(U20.chat.slice(0, 49));
        await say(E, chat, TEXT, plan2); u = chat.length - 1;
        await reply(E, chat, 'He walks; a plate clicks in the second gallery.', ex({ 1: true }, [HALL])); a = chat.length - 1;
    });
    const s1 = await swipeNew(chat, a, 'He walks on and reaches the hall.', ex({ 1: true }, [HALL]));
    show('4b. swipe later: the stored failed roll stands (no new roll, no payout)', { after: facts(chat), res: outcomeOf(E, chat, u).resolutions.map((r) => `${r.type}:${r.status}:${r.reason || ''}`) });
}
