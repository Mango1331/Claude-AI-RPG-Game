// For every narrator reply of a chat: the Lore Bridge keys and scene facts at its generation, recomputed with the
// product engine (read-only import). The state is the one the host uses right before that generation:
// prepareGeneration -> turnBlock(chat, u) -> foldChat(chat, u + 1) -> loreKeys(state, content) (src/host.js, src/context.js).
// Usage: node fold_keys.mjs <avereth-engine dir> <chat.jsonl (uncompressed, first line = ST metadata)> <out.json>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [product, chatPath, outPath] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {foldChat, rec, projectPromptHistory} = await load('src/host.js');
const {loreKeys} = await load('src/context.js');
const {activeMessage} = await load('src/v4/revisions.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(chatPath, 'utf8').split(/\r?\n/).filter(Boolean).slice(1).map(l => JSON.parse(l));

// same criterion as host.js lastPlayerIndex, restricted to messages before the reply
const playerBefore = (p) => { for (let i = p - 1; i >= 0; i--) if (activeMessage(chat[i]) && chat[i].is_user && (!chat[i].is_system || rec(chat[i])?.command)) return i; return -1; };
const place = (s, id) => s.places?.[id] || content.locations.get(id) || null;
const chainOf = (s, id) => { const out = []; let cur = id; const seen = new Set(); while (cur && !seen.has(cur)) { seen.add(cur); const p = place(s, cur); if (!p) break; out.push(p); cur = p.parent; } return out; };

const cache = new Map();
let prev = null; // incremental fold from the last proven-clean prefix
const foldAt = (u) => {
    if (cache.has(u)) return cache.get(u);
    let f;
    if (prev && prev.end <= u + 1 && !prev.failures.length && !prev.errors.length) f = foldChat(chat, u + 1, {state: prev.state, index: prev.end});
    else f = foldChat(chat, u + 1);
    prev = {state: f.state, end: u + 1, failures: f.failures || [], errors: f.errors || []};
    const s = f.state;
    const sceneNode = s.meta?.runtime === 'v4' && s.scene.at ? s.scene.at : s.scene.location;
    const chain = chainOf(s, sceneNode);
    const realm = chain.find(p => p.kind === 'realm') || place(s, chain[0]?.realm);
    const dungeon = chain.find(p => p.dungeon);
    const settlement = chain.find(p => p.kind === 'settlement');
    const out = s.last?.outcome || null;
    const auth = out?.auth || {};
    const actions = (out?.actions || []).map(a => String(a).replace(/^\d+\.\s*/, '').split(/[\s—:]/)[0]);
    const r = {
        u, turn: s.turn, mode: s.mode, runtime: s.meta?.runtime,
        bridgeKeys: loreKeys(s, content),
        at: sceneNode, atName: chain[0]?.name || null, atKind: chain[0]?.kind || null, atTags: chain[0]?.tags || [],
        location: s.scene.location, chain: chain.map(p => p.name),
        realmId: realm?.id || null, realmName: realm?.name || null,
        settlement: settlement?.name || null, dungeon: dungeon?.name || null,
        encounter: !!s.encounter, outcomeKind: out?.kind || null,
        travel: !!(auth.go || (auth.gos && auth.gos.length)), actions,
        errors: (f.errors || []).length, failures: (f.failures || []).length,
    };
    cache.set(u, r);
    return r;
};

// What SillyTavern's WI scan reads (public/script.js:4496 coreChat = chat.filter(!is_system), :4564 generate interceptors
// mutate coreChat in place, :4624 chatForWI = coreChat.map(...)): the Avereth interceptor runs projectPromptHistory on it
// (index.js:529, keepTurns = settings.historyTurns, default 4): inactive/unplayed/refused rows out, retired tracker blocks
// stripped, '[ENGINE: in this reply ...]' marks appended to refused arrivals, only the last keepTurns player turns kept.
const KEEP = Number(process.env.AVERETH_HISTORY_TURNS ?? 4);
const projected = (p, u) => {
    const core = chat.slice(0, p).map((m, i) => ({...m, __i: i})).filter((m) => !m.is_system);
    const stats = projectPromptHistory(core, {keepTurns: KEEP, currentInput: chat[u]});
    return {stats, msgs: core.map((m) => ({i: m.__i, name: m.name, is_user: !!m.is_user, mes: m.mes, changed: m.mes !== chat[m.__i].mes}))};
};

const rows = [];
for (let p = 1; p < chat.length; p++) {
    const m = chat[p];
    if (m.is_user || m.is_system) continue;
    const u = playerBefore(p);
    if (u < 0) continue;
    const pr = projected(p, u);
    rows.push({p, active: activeMessage(m), nSwipes: Array.isArray(m.swipes) ? m.swipes.length : 1, swipeId: m.swipe_id ?? 0, ...foldAt(u),
        scan: pr.msgs.slice(-8), scanCount: pr.msgs.length, projection: pr.stats});
}
fs.writeFileSync(outPath, JSON.stringify({chat: chatPath, product, n: chat.length, rows}));
console.log(JSON.stringify({rows: rows.length, errors: rows.filter(r => r.errors || r.failures).length}));
