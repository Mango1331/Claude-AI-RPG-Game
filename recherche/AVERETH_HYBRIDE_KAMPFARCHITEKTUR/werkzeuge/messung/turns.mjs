// R7: build the per-turn table of every archived source (II-B recordings + personal fixtures), with combat classification,
// model calls, narrator length, reply events and the offline X counterfactual (no model calls: recorded answers replayed
// through the product's own runExtraction, once with the recorded answer and once with the explicit "nothing" line).
// Usage: node turns.mjs [sourceName ...]   -> writes turns.<name>.json next to this script
import fs from 'node:fs';
import { SOURCES, loadSource, host, runtime, activeMessage, content, project, toJsonLines, recordCallsUser, recordCallsReply } from './lib.mjs';
const { rec, foldChat, messageEvents } = host;
const OUT = new URL('.', import.meta.url).pathname;
const only = new Set(process.argv.slice(2));
const ANCH = content.monsters?.loot?.anchors || {};

function foeClass(state, id, c) {
    if (c.model === 'character' || c.fixed?.sapient) return 'sapient';
    const anchor = state.entities[id]?.profile?.anchor;
    if (ANCH[anchor]?.humanoid) return 'humanoid';
    return 'beast';
}
function encSummary(state) {
    const enc = state?.encounter;
    if (!enc) return null;
    const cs = Object.entries(enc.combatants || {});
    return {
        id: enc.id, round: enc.round,
        allies: cs.filter(([id, c]) => id !== 'pc' && c.side === 'ally').map(([id]) => id),
        foes: cs.filter(([, c]) => c.side === 'hostile').map(([id, c]) => ({ id, cls: foeClass(state, id, c), type: c.fixed?.type || null, name: c.label || c.name, alive: !c.current?.defeated && !c.current?.escaped && (c.current?.hp ?? 1) > 0 })),
        negotiation: enc.negotiation ? enc.negotiation.stage || true : null,
        helpers: Object.keys(enc.helpers || {}),
    };
}
const norm = (e) => {
    if (['cmd.interpreted', 'extract.applied', 'extract.failed'].includes(e.t)) { const { ms, ...d } = e.d || {}; return JSON.stringify({ t: e.t, d }); }
    if (e.t === 'delta.rejected') return JSON.stringify({ t: e.t, type: e.d?.item?.type ?? null, rule: e.d?.rule ?? null, reason: e.d?.reason ?? null });
    return JSON.stringify({ t: e.t, d: e.d });
};
const noTele = (evs) => evs.filter((e) => !['extract.applied', 'extract.failed'].includes(e.t));
function multiset(evs) { const m = new Map(); for (const e of evs) { const k = norm(e); m.set(k, (m.get(k) || 0) + 1); } return m; }
function minus(a, b) { // events of a not matched in b (multiset)
    const mb = multiset(b); const out = [];
    for (const e of a) { const k = norm(e); const n = mb.get(k) || 0; if (n > 0) mb.set(k, n - 1); else out.push(e); }
    return out;
}

async function replayReply(chat, j, answerText, { readGuildOnArrival }) {
    const copy = structuredClone(chat.slice(0, j + 1));
    const msg = copy[j];
    delete msg.extra.avereth; delete msg.extra.display_text;
    const used = [];
    const llm = async ({ purpose }) => { used.push(purpose); return answerText; };
    let err = null;
    try {
        const a = runtime.processReplyAny(copy, j, content, { runtime: 'v4', planner: true });
        if (a.extract) await runtime.runExtraction(copy, j, content, llm, { readGuildOnArrival });
    } catch (e) { err = String(e.message).slice(0, 200); }
    const r = rec(copy[j]);
    return { events: project([copy[j]])[0].extra.avereth?.events || [], status: r?.extraction?.status || null, err, used };
}

async function xCounterfactual(chat, j, answerText, recordedEvents, isIIB) {
    const recorded = project([chat[j]])[0].extra.avereth?.events || [];
    let flag = isIIB ? true : false;
    let act = await replayReply(chat, j, answerText, { readGuildOnArrival: flag });
    let same = minus(noTele(act.events), noTele(recorded)).length === 0 && minus(noTele(recorded), noTele(act.events)).length === 0;
    if (!same) { // the other arrival-reading mode (fixtures: unknown whether the stage was active)
        const alt = await replayReply(chat, j, answerText, { readGuildOnArrival: !flag });
        const same2 = minus(noTele(alt.events), noTele(recorded)).length === 0 && minus(noTele(recorded), noTele(alt.events)).length === 0;
        if (same2) { act = alt; same = true; flag = !flag; }
    }
    const nothing = await replayReply(chat, j, '{"type":"nothing"}', { readGuildOnArrival: flag });
    const base = same ? recorded : act.events;
    const strip = (evs) => evs.filter((e) => !['extract.applied', 'extract.failed'].includes(e.t));
    const added = minus(strip(base), strip(nothing.events));
    const removed = minus(strip(nothing.events), strip(base));
    return {
        reproduced: same, readGuildOnArrival: flag, replay_err: act.err, nothing_err: nothing.err, nothing_status: nothing.status,
        mismatch: same ? null : { extra: minus(noTele(act.events), noTele(recorded)).map((e) => e.t), missing: minus(noTele(recorded), noTele(act.events)).map((e) => e.t) },
        added, removed,
    };
}

for (const src of SOURCES) {
    if (only.size && !only.has(src.name)) continue;
    const t0 = Date.now();
    const { chat, callsByInput, stepByInput } = loadSource(src);
    // states before every index (incremental fold, the product's own continuation)
    const before = new Array(chat.length + 1);
    let st = foldChat(chat, 0).state, errs = [];
    before[0] = st;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, { state: st, index: i });
        if (f.errors?.length) errs.push(...f.errors);
        st = f.state;
        const se = messageEvents(chat[i]).find((e) => e.t === 'encounter.started');
        before[i + 1] = { mode: st.mode, enc: encSummary(st), turn: st.turn, minute: st.clock?.minute, party: Object.keys(st.party?.members || {}), started: se ? encSummary({ ...st, encounter: se.d.encounter }) : null };
    }
    before[0] = { mode: before[0].mode, enc: null };
    const turns = [];
    const users = chat.map((m, i) => (m.is_user && activeMessage(m) && rec(m) ? i : -1)).filter((i) => i >= 0);
    for (const [k, u] of users.entries()) {
        const m = chat[u], r = rec(m);
        const next = users[k + 1] ?? chat.length;
        let reply = null, panels = 0;
        for (let j = u + 1; j < next; j++) {
            const x = chat[j];
            if (!activeMessage(x) || x.is_user) continue;
            const rr = rec(x);
            if (rr?.text_hash && !x.is_system) { if (reply === null) reply = j; }
            else panels++;
        }
        const ai = m.extra?.avereth_action_input || r.action_input || null;
        const uEv = messageEvents(m), rEv = reply !== null ? messageEvents(chat[reply]) : [];
        const sB = before[u], sU = before[u + 1], sR = reply !== null ? before[reply + 1] : sU;
        const has = (evs, t) => evs.some((e) => e.t === t);
        const inB = sB.mode === 'combat';
        let cat = 'none';
        if (inB) cat = has(uEv, 'encounter.ended') || has(rEv, 'encounter.ended') ? 'end' : 'mid';
        else if (has(uEv, 'encounter.started')) cat = has(uEv, 'encounter.ended') ? 'start_end' : (has(rEv, 'encounter.ended') ? 'start_end' : 'start');
        else if (has(rEv, 'encounter.started')) cat = 'start_by_reply';
        const enc = sU.enc || sB.enc || sR.enc || sU.started || sR.started;
        const inputKind = ai ? 'hud' : /^\s*#/.test(m.mes) ? 'hash' : sB.mode === 'creation' ? 'creation' : 'free';
        const outcome = uEv.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
        let calls = callsByInput ? (callsByInput.get(u) || []) : [...recordCallsUser(r), ...(reply !== null ? recordCallsReply(rec(chat[reply])) : [])];
        const rr = reply !== null ? rec(chat[reply]) : null;
        const replyText = reply !== null ? chat[reply].mes : '';
        const xStatus = rEv.some((e) => e.t === 'extract.applied') ? 'applied' : rEv.some((e) => e.t === 'extract.failed') ? 'failed' : (rr?.extraction?.status || null);
        const negotiation = [...uEv, ...rEv].some((e) => e.t === 'combat.negotiation') || !!(sB.enc?.negotiation || sU.enc?.negotiation);
        const t = {
            src: src.name, build: r.build || null, u, reply, step: stepByInput?.get(u) || null,
            text: m.mes.slice(0, 160), inputKind, hud: ai ? { mode: ai.mode, kind: ai.selection?.kind, text: ai.generated ? 'generated' : (ai.text === ai.label || ai.text === m.mes && /→|^Reise:|^Annehmen:|^Abgeben:|^Flucht/.test(m.mes)) ? 'label' : 'custom' } : null, route: r.route,
            modeBefore: sB.mode, modeAfterU: sU.mode, modeAfterR: sR.mode, cat,
            enc: enc ? { id: enc.id, round: enc.round, allies: enc.allies.length, helpers: enc.helpers.length, foes: enc.foes.map((f) => f.cls), foeTypes: enc.foes.map((f) => f.type), foeNames: enc.foes.map((f) => f.name) } : null,
            party: (enc?.allies.length || 0) + (enc?.helpers.length || 0) > 0,
            negotiation,
            outcomeKind: outcome?.kind || null, outcomeEnded: outcome?.ended ? (outcome.ended.reason || true) : null,
            userEvents: uEv.map((e) => e.t), replyEvents: rEv.map((e) => e.t),
            rejected: rEv.filter((e) => e.t === 'delta.rejected').map((e) => ({ type: e.d?.item?.type ?? null, rule: e.d?.rule || null, reason: String(e.d?.reason || '').slice(0, 200), item: e.d?.item })),
            calls: calls.map(({ text, ...c }) => c),
            narr: reply !== null ? { chars: replyText.length, words: replyText.trim().split(/\s+/).filter(Boolean).length } : null,
            xStatus, xDeltas: rr?.extraction?.deltas ?? null,
            panels,
        };
        // X counterfactual for every reply with an applied extraction
        if (reply !== null && xStatus === 'applied') {
            let answer = null;
            if (callsByInput) answer = (callsByInput.get(u) || []).filter((c) => /^extract/.test(c.purpose) && c.text).at(-1)?.text ?? null;
            else if (rr?.extraction?.raw) answer = toJsonLines(JSON.stringify(rr.extraction.raw)) || '{"type":"nothing"}';
            if (answer !== null) {
                try {
                    const cf = await xCounterfactual(chat, reply, answer, rEv, src.kind === 'iib');
                    t.xcf = { reproduced: cf.reproduced, rga: cf.readGuildOnArrival, err: cf.replay_err || cf.nothing_err || null, nothing_status: cf.nothing_status, mismatch: cf.mismatch, added: cf.added, removed: cf.removed };
                } catch (e) { t.xcf = { error: String(e.message).slice(0, 200) }; }
            }
            if (callsByInput) t.xAnswer = answer;
            else t.xAnswer = rr?.extraction?.raw ? JSON.stringify(rr.extraction.raw) : null;
        }
        turns.push(t);
    }
    fs.writeFileSync(OUT + 'turns.' + src.name + '.json', JSON.stringify({ src: src.name, kind: src.kind, file: src.file, msgs: chat.length, foldErrors: errs.slice(0, 5), turns }));
    const c = turns.filter((t) => t.cat !== 'none');
    console.log(src.name, 'msgs', chat.length, 'turns', turns.length, 'combat-related', c.length, JSON.stringify(c.reduce((n, t) => ({ ...n, [t.cat]: (n[t.cat] || 0) + 1 }), {})),
        'xcf', turns.filter((t) => t.xcf).length, 'reproduced', turns.filter((t) => t.xcf?.reproduced).length, 'foldErr', errs.length, 'sec', ((Date.now() - t0) / 1000).toFixed(1));
}
