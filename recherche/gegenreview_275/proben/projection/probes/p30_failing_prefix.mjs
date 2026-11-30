// Q3: failing prefixes. Three kinds of failing records at several positions (an event that no longer applies: skipped by
// the fold; a changed booked input: the fold STOPS there; a failing staged record (party/pay): the fold STOPS there).
// With the failure in place the chat goes on changing (appends, a swipe, an edit before and behind the failure, heal).
// Asserted at every step: head == plain full fold (state, errors, failures); every fold call that starts from a
// checkpoint starts at or before the first failing message; no checkpoint is kept behind the first failing message.
import { foldChat, createProjection, actionPrefix, rec, setRec, same, firstDiff, U20, SCENARIOS, content } from './lib.mjs';
let checks = 0, bad = 0, resumedBehind = 0, cpBehind = 0, resumedCalls = 0, fullCalls = 0;
function run(name, base, breakIt, { at }) {
    const chat = structuredClone(base.slice(0, at + 6));
    let firstFail = Infinity;
    const fold = (c, end = c.length, start = null) => {
        if (start) { resumedCalls++; if (start.index > firstFail) { resumedBehind++; console.log(`  RESUMED BEHIND FAILURE ${name}: start ${start.index} > failing ${firstFail}`); } } else fullCalls++;
        return foldChat(c, end, start);
    };
    const p = createProjection({ fold, verify: true });
    const check = (label) => {
        checks++;
        const full = foldChat(chat);
        firstFail = full.failures.length ? full.failures[0].index : Infinity;
        const head = p.current(chat);
        const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
        if (diff.length) { bad++; console.log(`  MISMATCH ${name} [${label}] ${diff} ${firstDiff(head.state, full.state) || ''}`); }
        const cps = p.stats().checkpoints;
        if (cps.some((c) => c > firstFail)) { cpBehind++; console.log(`  CHECKPOINT BEHIND FAILURE ${name} [${label}]: ${cps} failing ${firstFail}`); }
        // turn models: none for a turn whose prefix fails; equal to a fresh build otherwise
        return full;
    };
    check('whole');
    breakIt(chat, at);
    const full = check('broken');
    if (!full.failures.length) { console.log(`  (${name}: the record did not fail; skipped)`); return; }
    // the chat goes on behind the failure
    for (const m of base.slice(at + 6, at + 12)) { chat.push(structuredClone(m)); check('append behind'); }
    // swipe of the last message (text and record object)
    const last = chat.length - 1;
    chat[last].swipe_id = (chat[last].swipe_id ?? 0) + 1; chat[last].mes += ' Another.'; chat[last].extra = structuredClone(chat[last].extra); check('swipe behind');
    // an edit behind the failure, and one before it
    const behind = chat.findIndex((m, i) => i > at + 1 && rec(m)?.events?.length);
    if (behind > 0) { setRec(chat[behind], { ...rec(chat[behind]), events: rec(chat[behind]).events.slice(1) }); check('record change behind'); }
    const before = chat.findIndex((m, i) => i > 2 && i < at && !m.is_user && rec(m)?.events?.length);
    if (before > 0) { setRec(chat[before], { ...rec(chat[before]), corrections: ['x'] }); check('record change before'); }
    chat.length -= 1; check('delete at the end');
    chat.push(structuredClone(base[Math.min(base.length - 1, at + 11)])); check('append again');
    // heal: the original record and text back (new objects, as a reload would bring them)
    chat[at] = structuredClone(base[at]); check('healed');
    for (const m of base.slice(at + 12, at + 16)) { chat.push(structuredClone(m)); check('append after healing'); }
    if (p.stats().mismatches.length) { bad++; console.log(`  VERIFY MODE mismatches ${name}: ${JSON.stringify(p.stats().mismatches)}`); }
}
const SC = SCENARIOS();
const kinds = {
    // an event that no longer applies: the plain fold records the failure and goes on
    skipped: (chat, i) => { const r = rec(chat[i]); setRec(chat[i], { ...r, events: [...r.events, { t: 'no.such.event', d: {} }] }); },
    // a booked typed input whose text changed: the plain fold stops at this message
    stopInput: (chat, i) => { chat[i].mes += ' (changed)'; },
    // a staged record (party.*, combat.negotiation, decision.closed with expect): a failing event stops the fold there
    stopStaged: (chat, i) => { const r = rec(chat[i]); setRec(chat[i], { ...r, events: [{ t: 'party.member', d: { id: 'npc.nobody_here', mode: 'follow' } }, { t: 'no.such.event', d: {} }, ...r.events] }); },
};
const u20 = U20().chat;
const typedAt = (chat) => chat.map((m, i) => (m.is_user && rec(m)?.action_input_hash != null && rec(m).events?.length ? i : -1)).filter((i) => i > 0);
const recordAt = (chat, from) => chat.findIndex((m, i) => i >= from && !m.is_user && rec(m)?.events?.length);
for (const [name, chat] of [['user20', u20], ['s01_stadt', SC.s01_stadt.chat], ['s07_kampf', SC.s07_kampf.chat], ['s09_party', SC.s09_party.chat], ['s08_handel', SC.s08_handel.chat]]) {
    for (const frac of [0.2, 0.5, 0.8]) {
        const i = recordAt(chat, Math.floor(chat.length * frac));
        if (i > 0 && i + 6 < chat.length) { run(`${name} skipped@${i}`, chat, kinds.skipped, { at: i }); run(`${name} staged@${i}`, chat, kinds.stopStaged, { at: i }); }
    }
    for (const i of typedAt(chat).slice(0, 3)) if (i + 6 < chat.length) run(`${name} input@${i}`, chat, kinds.stopInput, { at: i });
}
console.log(`comparisons ${checks}, mismatches ${bad}; fold calls: from a checkpoint ${resumedCalls}, from message 0 ${fullCalls}`);
console.log(`fold calls resumed behind a failing message: ${resumedBehind}; checkpoints kept behind a failing message: ${cpBehind}`);
console.log(bad || resumedBehind || cpBehind ? 'FAIL' : 'OK');
