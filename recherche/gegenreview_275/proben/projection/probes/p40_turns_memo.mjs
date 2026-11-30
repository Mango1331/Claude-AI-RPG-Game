// Q4: the memo of turns(). Reference: the change model built from two PLAIN folds (state before the player message, state
// after its answer). The projection's turns() must equal it after every kind of change: an answer inside the shown pairs
// replaced, an old message before all shown pairs changed, an append, a swipe, a deletion, a message made inactive; and
// equal a fresh projection's build. Fold calls are counted (what the memo saves).
import { foldChat, createProjection, rec, setRec, same, firstDiff, U20, SCENARIOS, LONG843, content, mod } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, TURN_CARDS } = await mod('src/ui/view/turncard.js');
let checks = 0, bad = 0;
const build = (chat) => (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
function reference(chat, pairs) {
    const out = new Map();
    for (const [u, r] of pairs) {
        const pre = foldChat(chat, u), post = foldChat(chat, r + 1);
        out.set(r, pre.failures.length || post.failures.length ? null : build(chat)(pre.state, post.state, u, r));
    }
    return out;
}
function check(p, chat, label, counter) {
    checks++;
    const pairs = turnPairs(chat);
    counter.calls = 0; counter.folded = 0;
    const got = p.turns(chat, pairs, build(chat));
    const used = { ...counter };
    const ref = reference(chat, pairs);
    const fresh = createProjection().turns(chat, pairs, build(chat));
    let ok = got.size === ref.size;
    for (const [r, m] of ref) { if (!same(got.get(r), m)) { ok = false; console.log(`  MISMATCH [${label}] answer ${r}: ${firstDiff(got.get(r), m)}`); } if (!same(fresh.get(r), m)) { ok = false; console.log(`  FRESH MISMATCH [${label}] answer ${r}`); } }
    if (!ok) bad++;
    return { pairs: pairs.length, ...used, memo: p.stats().memo };
}
for (const [name, base] of [['user20', U20().chat], ['s01_stadt', SCENARIOS().s01_stadt.chat], ['s07_kampf', SCENARIOS().s07_kampf.chat], ['s10_charakter', SCENARIOS().s10_charakter.chat], ['warrior843', LONG843()]]) {
    const chat = structuredClone(base.slice(0, base.length - 4));
    const counter = { calls: 0, folded: 0 };
    const fold = (c, end = c.length, start = null) => { counter.calls++; counter.folded += end - (start?.index ?? 0); return foldChat(c, end, start); };
    const p = createProjection({ fold });
    const row = {};
    row.first = check(p, chat, `${name} first`, counter);
    row.again = check(p, chat, `${name} again (memo)`, counter);
    // an append of one turn
    chat.push(...structuredClone(base.slice(base.length - 4, base.length - 2)));
    row.append = check(p, chat, `${name} append`, counter);
    // the answer of a shown pair replaced (a world reading that came late, a retried one)
    const pairs = turnPairs(chat), withRec = pairs.filter(([, r]) => rec(chat[r])?.events?.length), [u5, r5] = withRec[Math.min(5, withRec.length - 1)];
    setRec(chat[r5], { ...rec(chat[r5]), events: rec(chat[r5]).events.filter((e) => e.t !== 'time.advanced') });
    row.shownChanged = check(p, chat, `${name} shown answer ${r5} changed`, counter);
    // an old message before every shown pair changed (its time event removed: every later clock shifts)
    const old = chat.findIndex((m, i) => i > 4 && i < pairs[0][0] && rec(m)?.events?.some((e) => e.t === 'time.advanced'));
    if (old > 0) { setRec(chat[old], { ...rec(chat[old]), events: rec(chat[old]).events.filter((e) => e.t !== 'time.advanced') }); row.oldChanged = check(p, chat, `${name} old message ${old} changed`, counter); }
    // a swipe of the last answer
    const last = chat.length - 1; chat[last].swipe_id = (chat[last].swipe_id ?? 0) + 1; chat[last].mes += ' Else.'; chat[last].extra = structuredClone(chat[last].extra);
    row.swipe = check(p, chat, `${name} swipe`, counter);
    // one more turn, then a deletion of it
    chat.push(...structuredClone(base.slice(base.length - 2)));
    row.append2 = check(p, chat, `${name} append 2`, counter);
    chat.length -= 2; p.invalidate(chat.length);
    row.deleted = check(p, chat, `${name} deleted`, counter);
    // a turn made inactive (an abandoned branch)
    const [u3, r3] = turnPairs(chat)[3] || [];
    if (u3 !== undefined) { chat[u3].avereth_inactive = true; chat[r3].avereth_inactive = true; row.inactive = check(p, chat, `${name} pair ${u3}/${r3} inactive`, counter); }
    // a failing record in a shown turn: no model for it and for the later ones
    const [uf, rf] = turnPairs(chat).filter(([, r]) => rec(chat[r])?.events?.length)[6] || [];
    if (rf !== undefined) { setRec(chat[rf], { ...rec(chat[rf]), events: [...rec(chat[rf]).events, { t: 'no.such.event', d: {} }] }); row.failing = check(p, chat, `${name} failing answer ${rf}`, counter);
        const models = p.turns(chat, turnPairs(chat), build(chat)); row.nullModels = [...models.values()].filter((m) => m === null).length; }
    console.log(name.padEnd(14), Object.entries(row).map(([k, v]) => (typeof v === 'object' ? `${k}: ${v.calls} folds/${v.folded} msgs (pairs ${v.pairs}, memo ${v.memo})` : `${k}: ${v}`)).join(' | '));
}
console.log(`checks ${checks}, mismatching ${bad}`);
console.log(bad ? 'FAIL' : 'OK');
