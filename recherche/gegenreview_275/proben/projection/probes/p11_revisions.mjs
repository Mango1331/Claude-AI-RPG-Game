// Q1 (part B): chat revisions as SillyTavern and the product apply them (in place), each followed by a comparison of the
// projection with a plain full fold and of projection.revision with actionPrefix. Every revision is run twice: once with
// the host's invalidate() call (index.js), once without any (a missed invalidation must still never show a stale state).
import path from 'node:path';
import { foldChat, createProjection, actionPrefix, rec, setRec, same, firstDiff, U20, SCENARIOS, LONG843, loadJsonl, REPO, content, mod, util } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const { hash32 } = util;
let checks = 0, bad = 0;
function check(p, chat, label) {
    checks++;
    const head = p.current(chat), full = foldChat(chat);
    const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
    const rev = p.revision(chat) === actionPrefix(chat);
    if (diff.length || !rev) { bad++; console.log(`  MISMATCH [${label}] ${diff} ${rev ? '' : 'revision'} ${diff.includes('state') ? firstDiff(head.state, full.state) : ''}`); }
    return !diff.length && rev;
}
const lastReply = (chat) => chat.findLastIndex((m) => !m.is_user && !m.is_system && rec(m));
const midUser = (chat) => chat.findIndex((m, i) => i > chat.length / 2 && m.is_user && !m.is_system && rec(m)?.events?.length);
const midReply = (chat) => chat.findIndex((m, i) => i > chat.length / 2 && !m.is_user && !m.is_system && rec(m)?.events?.length);

// each op: (chat, p, inv) -> label; inv(k) is called where index.js calls projection.invalidate (or is a no-op)
const ops = {
    // SillyTavern: a new swipe copies extra, empties the text; MESSAGE_SWIPED(id) is emitted
    swipeNewEmpty(chat, p, inv) { const i = lastReply(chat), m = chat[i]; m.swipes ??= [m.mes]; m.swipe_info ??= [{ extra: structuredClone(m.extra) }];
        m.swipe_id = m.swipes.length; m.swipes.push(''); m.swipe_info.push({ extra: structuredClone(m.extra) }); m.mes = ''; m.extra = structuredClone(m.extra); inv(i); runtime.onSwipedV4(chat, i); return i; },
    // the generated text of that swipe arrives (streaming: text grows; the host's placeholder record; then the reply record)
    swipeStreamAndReceive(chat, p, inv) { const i = lastReply(chat), m = chat[i];
        setRec(m, { v: 4, events: [], extraction: { status: 'incomplete' } }); check(p, chat, 'stream placeholder');
        for (const part of ['He ', 'He waits ', 'He waits and listens.']) { m.mes = part; check(p, chat, 'stream token'); }
        inv(i); delete m.extra.avereth; runtime.processReplyAny(chat, i, content, {}); return i; },
    // swipe back to the first answer: text and extra of swipe 0 (a NEW extra object, as ST's structuredClone)
    swipeBack(chat, p, inv) { const i = lastReply(chat), m = chat[i]; if (!m.swipes || m.swipes.length < 2) return -1;
        m.swipe_info[m.swipe_id].extra = structuredClone(m.extra); m.swipes[m.swipe_id] = m.mes;
        m.swipe_id = 0; m.mes = m.swipes[0]; m.extra = structuredClone(m.swipe_info[0].extra); inv(i); runtime.onSwipedV4(chat, i); return i; },
    // regenerate: ST deletes the last answer (MESSAGE_DELETED(new length)) and pushes a new one
    regenerate(chat, p, inv) { const old = chat.pop(); inv(chat.length); check(p, chat, 'regenerate: deleted');
        chat.push({ name: old.name, is_user: false, is_system: false, mes: 'A different answer. He stays where he is.', extra: {} }); check(p, chat, 'regenerate: new row');
        inv(chat.length - 1); runtime.processReplyAny(chat, chat.length - 1, content, {}); return chat.length - 1; },
    // edit of a player message in the middle (text): MESSAGE_EDITED(id), then the product's own edit handling
    editMidUser(chat, p, inv) { const i = midUser(chat); if (i < 0) return -1; chat[i].mes += ' (edited)'; inv(i); runtime.onEditedV4(chat, i, content, { hud: 'closed' }); return i; },
    editMidUserBack(chat, p, inv) { const i = chat.findIndex((m) => m.is_user && / \(edited\)$/.test(m.mes)); if (i < 0) return -1; chat[i].mes = chat[i].mes.replace(/ \(edited\)$/, ''); inv(i); runtime.onEditedV4(chat, i, content, { hud: 'closed' }); return i; },
    editMidReply(chat, p, inv) { const i = midReply(chat); if (i < 0) return -1; chat[i].mes += ' He nods.'; inv(i); runtime.onEditedV4(chat, i, content, { hud: 'closed' }); return i; },
    // a record replaced in the middle (as setRec writes: a new object)
    recordMid(chat, p, inv) { const i = midReply(chat); if (i < 0) return -1; const r = rec(chat[i]); setRec(chat[i], { ...r, events: r.events.slice(0, -1) }); inv(i); return i; },
    // the events list replaced under the same record object; one event replaced in a new list
    eventsListMid(chat, p, inv) { const i = midReply(chat); if (i < 0) return -1; const r = rec(chat[i]); r.events = r.events.filter((e) => e.t !== 'time.advanced'); inv(i); return i; },
    deleteEnd(chat, p, inv) { chat.length -= 1; inv(chat.length); return chat.length; },
    deleteEnd3(chat, p, inv) { chat.splice(chat.length - 3, 3); inv(chat.length); return chat.length; },
    deleteMid(chat, p, inv) { const i = Math.floor(chat.length / 2); chat.splice(i, 2); inv(i); return i; },
    insertMid(chat, p, inv) { const i = Math.floor(chat.length / 3); chat.splice(i, 0, { is_user: false, is_system: true, mes: 'inserted note', extra: {} }); inv(i); return i; },
    hideMid(chat, p, inv) { const i = midReply(chat); if (i < 0) return -1; chat[i].is_system = true; inv(i); return i; },
    unhideMid(chat, p, inv) { const i = chat.findIndex((m, k) => k > chat.length / 2 && !m.is_user && m.is_system && rec(m)?.events?.length); if (i < 0) return -1; chat[i].is_system = false; inv(i); return i; },
    inactiveMid(chat, p, inv) { const i = midUser(chat); if (i < 0) return -1; chat[i].avereth_inactive = true; chat[i + 1].avereth_inactive = true; inv(i); return i; },
    activeAgain(chat, p, inv) { let k = -1; chat.forEach((m, i) => { if (m.avereth_inactive) { delete m.avereth_inactive; if (k < 0) k = i; } }); if (k >= 0) inv(k); return k; },
    unplayedLastUser(chat, p, inv) { const i = chat.findLastIndex((m) => m.is_user && rec(m)?.events?.length); chat[i].avereth_unplayed = true; inv(i); return i; },
    playedAgain(chat, p, inv) { const i = chat.findIndex((m) => m.avereth_unplayed); if (i < 0) return -1; delete chat[i].avereth_unplayed; inv(i); return i; },
    // reload: the same array refilled in place with structurally equal, entirely new objects (ST 1.19 keeps one chat array)
    reloadInPlace(chat, p, inv) { const copy = JSON.parse(JSON.stringify(chat)); chat.length = 0; chat.push(...copy); inv('all'); return 0; },
    // truncated, then grown again to the SAME length with different messages
    truncateRegrow(chat, p, inv) { const n = chat.length, cut = chat.splice(n - 2, 2); inv(chat.length);
        chat.push({ ...structuredClone(cut[0]), mes: cut[0].mes, extra: {} }, { ...structuredClone(cut[1]), mes: 'Other text of the same turn.', extra: {} }); return n - 2; },
};
const sequence = ['swipeNewEmpty', 'swipeStreamAndReceive', 'swipeBack', 'regenerate', 'editMidUser', 'editMidUserBack', 'editMidReply', 'recordMid', 'eventsListMid', 'hideMid', 'unhideMid',
    'inactiveMid', 'activeAgain', 'unplayedLastUser', 'playedAgain', 'insertMid', 'deleteMid', 'deleteEnd', 'deleteEnd3', 'truncateRegrow', 'reloadInPlace', 'truncateRegrow', 'deleteEnd'];

const T = path.join(REPO, 'testrun_10b');
const chats = { user20: () => U20().chat, ...Object.fromEntries(Object.entries(SCENARIOS()).map(([k, v]) => [k, () => v.chat])), warrior843: LONG843,
    revzahlung211: () => loadJsonl(path.join(T, 'openrouter-20261124-langzeit-211/revision-zahlung-211/original-chat.jsonl.gz')) };
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(chats);
for (const name of names) {
    for (const withInvalidate of [true, false]) {
        const chat = structuredClone(chats[name]());
        const p = createProjection();
        const inv = withInvalidate ? (k) => p.invalidate(k) : () => {};
        check(p, chat, `${name} first read`);
        const before = bad;
        for (const op of sequence) {
            let at;
            try { at = ops[op](chat, p, inv); } catch (e) { console.log(`  (${name} ${op} threw: ${String(e.message).slice(0, 100)})`); continue; }
            if (at === -1) continue;
            check(p, chat, `${name} ${withInvalidate ? 'inv' : 'no-inv'} ${op}@${at}`);
            check(p, chat, `${name} ${withInvalidate ? 'inv' : 'no-inv'} ${op}@${at} second read`);
        }
        // chat switch to another array and back (two arrays), and the ST 1.19 way (one array refilled) with a different chat
        const other = structuredClone(SCENARIOS().s02_gildenbrett.chat);
        if (withInvalidate) p.invalidate('all'); check(p, other, `${name} switch to other array`);
        if (withInvalidate) p.invalidate('all'); check(p, chat, `${name} switch back`);
        const keep = [...chat]; chat.length = 0; chat.push(...other); if (withInvalidate) p.invalidate('all'); check(p, chat, `${name} same array refilled with another chat`);
        chat.length = 0; chat.push(...keep); if (withInvalidate) p.invalidate('all'); check(p, chat, `${name} same array refilled back`);
        const st = p.stats();
        console.log(`${name.padEnd(14)} ${withInvalidate ? 'with invalidate' : 'NO invalidate  '} mismatches ${bad - before}  folds ${st.folds} (full ${st.full}, resumed ${st.resumed})`);
    }
}
console.log(`${checks} comparisons, ${bad} mismatches`);
console.log(bad ? 'FAIL' : 'OK');
