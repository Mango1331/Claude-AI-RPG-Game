// Counter-probes for the test gaps: node:test cases that are green on d853050e and turn red on the defects the existing
// tests let through (p80_mutants.mjs). Run: node --test p81_counter.test.mjs   (product from the private copy, or AV_ROOT)
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat, createProjection, actionPrefix, rec, setRec, same, U20, SCENARIOS, content, mod } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { hash32 } = await mod('src/util.js');
const u20 = U20().chat, SC = SCENARIOS();
const eq = (p, chat, label) => { const h = p.current(chat), f = foldChat(chat); assert.ok(same(h.state, f.state), `${label}: state`); assert.deepEqual(h.failures, f.failures, `${label}: failures`); assert.equal(p.revision(chat), actionPrefix(chat), `${label}: revision`); };

test('the revision stamp follows every change (asked for before and after it)', () => {
    const chat = structuredClone(u20), p = createProjection();
    eq(p, chat, 'first');
    chat.at(-1).mes += ' more'; eq(p, chat, 'text of the last message');
    chat.push({ is_user: true, is_system: false, mes: 'next', extra: {} }); eq(p, chat, 'append');
    chat.length -= 1; p.invalidate(chat.length); eq(p, chat, 'delete with invalidate');
    setRec(chat[20], { ...rec(chat[20]), corrections: ['x'] }); eq(p, chat, 'a record field that is no event');
});
test('a chat that got shorter is folded again without any invalidate()', () => {
    for (const cut of [1, 2, 5]) { const chat = structuredClone(u20), p = createProjection(); eq(p, chat, 'first'); chat.length -= cut; eq(p, chat, `shorter by ${cut}`); }
    // popped and grown again to the same length with other messages (composer: notice rows popped, action_composer.js:480)
    const chat = structuredClone(u20), p = createProjection(); eq(p, chat, 'first');
    const [a, b] = chat.splice(-2, 2); chat.push({ ...structuredClone(a) }, { ...structuredClone(b), mes: 'another answer', extra: {} }); eq(p, chat, 'same length, other tail');
});
test('every element of the stamp is needed: hide, swipe number, unplayed, record object, hashes', () => {
    const fresh = () => { const chat = structuredClone(SC.s01_stadt.chat), p = createProjection(); eq(p, chat, 'first'); return [chat, p]; };
    let [chat, p] = fresh(); const i = chat.findIndex((m, k) => k > 30 && !m.is_user && rec(m)?.events?.length);
    chat[i].is_system = true; eq(p, chat, 'hidden (/hide)');
    [chat, p] = fresh(); chat[i].swipe_id = (chat[i].swipe_id ?? 0) + 1; eq(p, chat, 'swipe number alone');
    [chat, p] = fresh(); const u = chat.findIndex((m, k) => k > 30 && m.is_user && rec(m)?.events?.length); chat[u].avereth_unplayed = true; eq(p, chat, 'unplayed alone');
    [chat, p] = fresh(); chat[i].extra.avereth = { ...rec(chat[i]), corrections: ['changed'] }; eq(p, chat, 'another record object with the same event list');
    [chat, p] = fresh(); rec(chat[i]).text_hash = 'ffffffff'; eq(p, chat, 'text_hash changed in place (host.js onEdited writes so)');
    [chat, p] = fresh(); const typed = chat.findIndex((m) => m.is_user && rec(m)?.action_input_hash != null && rec(m).events?.length);
    if (typed > 0) { rec(chat[typed]).action_input_hash = 'ffffffff'; eq(p, chat, 'action_input_hash changed in place'); }
});
test('turn models: a change BEFORE the shown turns, a failing prefix (no model), the turns behind a failure', () => {
    const chat = structuredClone(SC.s01_stadt.chat), p = createProjection();
    const build = (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
    const ref = (pairs) => new Map(pairs.map(([u, r]) => { const pre = foldChat(chat, u), post = foldChat(chat, r + 1); return [r, pre.failures.length || post.failures.length ? null : build(pre.state, post.state, u, r)]; }));
    const check = (label) => { const pairs = turnPairs(chat), got = p.turns(chat, pairs, build), want = ref(pairs); for (const [r, m] of want) assert.deepEqual(got.get(r), m, `${label}: answer ${r}`); return got; };
    check('first');
    const pairs = turnPairs(chat);
    // an old message before every shown turn loses its minutes: every later clock moves
    const old = chat.findIndex((m, k) => k > 4 && k < pairs[0][0] && rec(m)?.events?.some((e) => e.t === 'time.advanced'));
    assert.ok(old > 0);
    setRec(chat[old], { ...rec(chat[old]), events: rec(chat[old]).events.filter((e) => e.t !== 'time.advanced') });
    check('old message changed');
    // a failing record inside the shown turns: no model for it and none for the turns behind it
    const [, rf] = pairs.filter(([, r]) => rec(chat[r])?.events?.length)[4];
    setRec(chat[rf], { ...rec(chat[rf]), events: [...rec(chat[rf]).events, { t: 'no.such.event', d: {} }] });
    const got = check('failing answer');
    for (const [, r] of turnPairs(chat)) if (r >= rf) assert.equal(got.get(r), null, `no model at or behind the failing answer (${r})`);
    // a player input changed (the fold STOPS there): the turns behind it get no model from a continued chain
    const chat2 = structuredClone(u20), p2 = createProjection();
    const b2 = (b, a, u, r) => turnChanges(b, a, chat2[u].extra?.avereth || null, chat2[r].extra?.avereth || null, content);
    p2.turns(chat2, turnPairs(chat2), b2);
    chat2[33] = { ...chat2[33], mes: `${chat2[33].mes} (changed)` };
    const g2 = p2.turns(chat2, turnPairs(chat2), b2);
    for (const [u, r] of turnPairs(chat2)) if (r > 33) assert.equal(g2.get(r), null, `no model behind the stop (${u}/${r})`);
});
test('the head state shares no object with the records of the chat', () => {
    for (const chat of [structuredClone(u20), structuredClone(SC.s06_dungeon.chat), structuredClone(SC.s01_stadt.chat)]) {
        const inRecords = new Set();
        const walk = (o, f) => { if (o && typeof o === 'object') { f(o); for (const v of Object.values(o)) walk(v, f); } };
        for (const m of chat) walk(rec(m), (o) => inRecords.add(o));
        const p = createProjection(); let shared = 0;
        walk(p.current(chat).state, (o) => { if (inRecords.has(o)) shared++; });
        assert.equal(shared, 0);
        let plain = 0; walk(foldChat(chat).state, (o) => { if (inRecords.has(o)) plain++; });
        assert.ok(plain >= 0);
    }
});
test('verify mode records a difference when the continued fold is wrong', () => {
    const chat = structuredClone(u20.slice(0, 30));
    // a fold that is right from message 0 and wrong when continued (one minute too many)
    const wrong = (c, end, start) => { const r = foldChat(c, end, start); if (start) r.state.clock.minute += 1; return r; };
    const p = createProjection({ fold: wrong, verify: true });
    p.current(chat);
    chat.push(structuredClone(u20[30])); p.current(chat);
    assert.ok(p.stats().mismatches.length > 0, 'the wrong continued fold is recorded');
});
test('before(): the state before a message is the plain fold of its prefix, whatever the cache holds', () => {
    const chat = structuredClone(SC.s01_stadt.chat), p = createProjection();
    for (const i of [0, 1, 17, 60, chat.length - 1, chat.length]) assert.ok(same(p.before(chat, i).state, foldChat(chat, i).state), `before ${i}`);
});
