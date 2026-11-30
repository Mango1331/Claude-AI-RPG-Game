// Reviewer probe (read-only): the lifecycle table §5.5 for the projection, the turn cards and the background model with
// the HOST functions (onEditedV4, onSwipedV4), which the product tests do not combine with the projection.
// usage: node lifecycle_probe.mjs <engine root>
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, foldBlock, rec } = await mod('src/host.js');
const { onEditedV4, onSwipedV4, refreshRevisionDisplay } = await mod('src/v4/runtime.js');
const { createProjection } = await mod('src/ui/projection.js');
const { actionPrefix } = await mod('src/action_input.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const { backgroundCandidates } = await mod('src/ui/model/background.js');
const { statusModel } = await mod('src/ui/model/status.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const U20 = gz('tests/v4/fixtures/user20_270.json.gz').chat;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const out = {};
const cards = (p, chat) => {
    const pairs = turnPairs(chat);
    const models = p.turns(chat, pairs, (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    return Object.fromEntries(pairs.map(([u, r]) => [`${u}/${r}`, models.get(r) ? models.get(r).items.map((i) => i.text) : null]));
};
const headEq = (p, chat) => { const h = p.current(chat), f = foldChat(chat); return same(h.state, f.state) && h.failures.length === f.failures.length; };

// ---- 1 edit of a booked player message (M50's turn: 49/50)
{
    const chat = structuredClone(U20), p = createProjection({ verify: true });
    p.current(chat);
    const before = cards(p, chat);
    const rev0 = p.revision(chat);
    chat[49].mes += ' And then I wave.';
    const r = onEditedV4(chat, 49, content, { hud: 'closed' });
    p.invalidate(49); // index.js onMessageEdited
    const head = p.current(chat), full = foldChat(chat);
    const after = cards(p, chat);
    out.editPlayer = {
        onEditedV4: { changed: r.changed, refused: r.refused || null },
        headEqualsFullFold: same(head.state, full.state) && head.failures.length === full.failures.length,
        foldFailures: full.failures.map((f) => `${f.index}:${f.type}`),
        foldBlockOfProjection: foldBlock(head) ? `message ${foldBlock(head).index}` : null,
        flags: { inactive49: !!chat[49].avereth_inactive, unplayed49: !!chat[49].avereth_unplayed, protected49: !!chat[49].avereth_protected_edit, record49: !!rec(chat[49]), inactive50: !!chat[50].avereth_inactive },
        cardBefore_49_50: before['49/50'], cardAfter_49_50: after['49/50'] ?? '(no pair)', pairsAfter: Object.keys(after),
        revisionChanged: p.revision(chat) !== rev0, revisionIsActionPrefix: p.revision(chat) === actionPrefix(chat),
        mismatches: p.stats().mismatches.length,
    };
    // without the explicit invalidate (a missed event): the stamps alone
    const chat2 = structuredClone(U20), p2 = createProjection({ verify: true });
    p2.current(chat2);
    chat2[49].mes += ' And then I wave.';
    onEditedV4(chat2, 49, content, { hud: 'closed' });
    out.editPlayer.withoutInvalidate = headEq(p2, chat2);
}
// ---- 2 swipe of the last reply to a new, still empty swipe and back (SillyTavern swaps mes and extra)
{
    const chat = structuredClone(U20), p = createProjection({ verify: true });
    p.current(chat);
    const before = cards(p, chat);
    const last = chat.length - 1, m = chat[last], old = { mes: m.mes, extra: m.extra, swipe_id: m.swipe_id ?? 0 };
    m.swipes = [old.mes, 'He waits a moment; nothing else happens.'];
    m.swipe_info = [{ extra: structuredClone(old.extra) }, { extra: {} }];
    m.swipe_id = 1; m.mes = m.swipes[1]; m.extra = {};
    const rows = onSwipedV4(chat, last);
    p.invalidate(last); // index.js MESSAGE_SWIPED
    const eq1 = headEq(p, chat);
    const during = cards(p, chat);
    m.swipe_id = 0; m.mes = old.mes; m.extra = old.extra;
    onSwipedV4(chat, last);
    p.invalidate(last);
    const eq2 = headEq(p, chat);
    const back = cards(p, chat);
    const key = Object.keys(before).at(-1);
    out.swipe = { rerenderedRows: rows, headEqualsFullFoldOnNewSwipe: eq1, headEqualsFullFoldBack: eq2, lastPair: key, cardBefore: before[key], cardOnEmptySwipe: during[key] ?? '(no pair)', cardBack: back[key], sameAfterBack: same(before, back), mismatches: p.stats().mismatches.length };
}
// ---- 3 deletion of the last turn: head, status and background follow the new head
{
    const chat = structuredClone(U20), p = createProjection({ verify: true });
    const s0 = p.current(chat).state;
    const bg0 = backgroundCandidates(s0, content, {}).map((c) => c.stem), st0 = statusModel(s0, content);
    // delete back to before the walk out of the dungeon (message 49 on)
    chat.length = 49;
    p.invalidate(chat.length); // MESSAGE_DELETED(chat.length)
    const s1 = p.current(chat).state, f1 = foldChat(chat).state;
    out.deletion = { headEqualsFullFold: same(s1, f1), placeBefore: st0.place, placeAfter: statusModel(s1, content).place, bgBefore: bg0.slice(0, 2), bgAfter: backgroundCandidates(s1, content, {}).map((c) => c.stem).slice(0, 2),
        statusEqualsFold: same(statusModel(s1, content), statusModel(f1, content)), pairs: Object.keys(cards(p, chat)).length, mismatches: p.stats().mismatches.length };
}
// ---- 4 a broken fold: the projection hands the failures on (index.js actionBlocked reads foldBlock(projection.current))
{
    const chat = structuredClone(U20.slice(0, 30)), p = createProjection({ verify: true });
    p.current(chat);
    const idx = chat.findIndex((m, i) => i > 10 && rec(m)?.events?.length);
    chat[idx].extra.avereth = { ...rec(chat[idx]), events: [...rec(chat[idx]).events, { t: 'no.such.event', d: {} }] };
    const head = p.current(chat), block = foldBlock(head);
    out.brokenFold = { failingMessage: idx, failures: head.failures.length, block: block ? { index: block.index, type: block.type } : null, cards: cards(p, chat) };
}
// ---- 5 the turn card of a system action (the answer is a System panel, no record): pairs and model
{
    const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios;
    let found = null;
    for (const [name, sc] of Object.entries(SC)) {
        const chat = sc.chat;
        for (let u = 0; u < chat.length - 1 && !found; u++) {
            const r = rec(chat[u]);
            if (chat[u].is_user && r?.events?.some((e) => e.t === 'cmd.interpreted' && e.d?.source === 'native') && chat[u + 1]?.extra?.avereth_panel) found = { name, u };
        }
    }
    if (found) {
        const chat = structuredClone(SC[found.name].chat.slice(0, found.u + 2)), p = createProjection({ verify: true });
        const c = cards(p, chat);
        out.systemAction = { scenario: found.name, user: found.u, text: chat[found.u].mes, pairKey: `${found.u}/${found.u + 1}`, card: c[`${found.u}/${found.u + 1}`] ?? '(no pair)' };
    } else out.systemAction = 'no system action with a panel in the fixtures';
}
console.log(JSON.stringify(out, null, 1));
