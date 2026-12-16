// Offline counterfactual of the Kampfregie (experiment/hybrid-combat-architecture): the ACTUAL combatCue of
// src/v4/combat_director.js applied to every archived combat input (II-B recordings + personal fixtures), per mode.
// No model call. Timings/tokens of the avoided calls are the RECORDED ones of those turns (an estimate of what the
// local round would have saved, not a measurement of a hybrid run). X contributions of local turns from R7's offline
// X counterfactual (recorded answer vs "nothing" through the product's own runExtraction).
import fs from 'node:fs';
const M = '/tmp/claude-0/s/848493738830/scratchpad/analysis/measure/';
const { SOURCES, loadSource, host, activeMessage, content } = await import(M + 'lib.mjs');
const D = await import('/home/user/hc/avereth-engine/src/v4/combat_director.js');
const { rec, foldChat, messageEvents } = host;
const { estimateTokens } = await import('/home/user/hc/avereth-engine/src/util.js');
const MODES = ['narrated', 'hybrid', 'hybrid_strict', 'mechanical'];
const SINCE = Object.fromEntries(MODES.map((m) => [m, []])); // added combat_since tokens per flush
const pendingRun = Object.fromEntries(MODES.map((m) => [m, []]));
const flush = (mode, beats, where) => { const run = pendingRun[mode]; if (!run.length && !beats.length) return; const text = D.combatSinceBlock(run, { beats }); if (text) SINCE[mode].push({ where, rounds: run.length, fights: run.filter((x) => x.outcome.ended).length, tokens: estimateTokens(text) }); pendingRun[mode] = []; };
const rows = [];
for (const src of SOURCES.filter((s) => s.name !== 'iib.pilot')) { // pilot = identical prefix of ivo (R7 0.1)
    const tfile = M + `turns.${src.name}.json`;
    if (!fs.existsSync(tfile)) { console.error('no turns for', src.name); continue; }
    const T = new Map(JSON.parse(fs.readFileSync(tfile, 'utf8')).turns.map((t) => [t.u, t]));
    const { chat } = loadSource(src);
    let st = foldChat(chat, 0).state;
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const before = st;
        const f = foldChat(chat, i + 1, { state: structuredClone(st), index: i });
        st = f.state;
        if (!m.is_user || !activeMessage(m)) continue;
        const r = rec(m);
        if (!r) continue;
        const ev = messageEvents(m);
        const outcome = ev.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const inFight = before.mode === 'combat' || ev.some((e) => /^encounter\./.test(e.t));
        // the next reply of this input (host.js lastToldIndex: a System panel, a System answer or an empty reply tells nothing)
        let ri = i + 1; while (ri < chat.length && (chat[ri].is_user || !activeMessage(chat[ri]))) ri++;
        const reply = ri < chat.length ? chat[ri] : null;
        const rr = reply ? rec(reply) : null;
        const toldReply = !!reply && !reply.is_system && !rr?.system_answer && !rr?.narration?.empty;
        if (!inFight) { if (toldReply) for (const mode of MODES) if (pendingRun[mode].length) flush(mode, [], src.name + '#' + i + ':story'); continue; }
        const t = T.get(i) || null;
        const input = m.extra?.avereth_action_input || r.action_input || null;
        const cues = Object.fromEntries(MODES.map((mode) => {
            let c;
            try { c = D.combatCue({ before, after: st, record: { ...r, events: ev }, input, mode, content }); }
            catch (e) { c = { local: false, reason: 'error:' + e.message.slice(0, 60), beats: [] }; }
            if (c.local) { if (outcome?.kind === 'combat') pendingRun[mode].push({ index: i, outcome, local: { mode } }); }
            else flush(mode, c.beats || [], src.name + '#' + i);
            return [mode, { local: c.local, reason: c.reason, beats: c.beats.map((b) => b.beat), seen: (c.seen || []).filter((b) => b.weight !== 'scope').map((b) => b.beat) }];
        }));
        const calls = t?.calls || [];
        const sum = (p, k) => calls.filter((c) => p.test(c.purpose)).reduce((a, c) => a + (c[k] || 0), 0);
        const added = (t?.xcf?.added || []).filter((e) => !['delta.rejected', 'extract.applied', 'extract.failed'].includes(e.t));
        rows.push({
            src: src.name, kind: src.kind, u: i, enc: before.encounter?.id || ev.find((e) => e.t === 'encounter.started')?.d?.encounter?.id || null,
            cat: t?.cat || null, inputKind: t?.inputKind || (input ? 'hud' : 'free'), hudText: t?.hud?.text || null, outcomeKind: outcome?.kind || null,
            ended: !!outcome?.ended, cues,
            nCalls: calls.filter((c) => c.purpose === 'narrator').length, xCalls: calls.filter((c) => /^extract/.test(c.purpose)).length,
            nMs: sum(/^narrator$/, 'ms'), xMs: sum(/^extract/, 'ms'), xPrompt: sum(/^extract/, 'prompt'), nPrompt: sum(/^narrator$/, 'prompt'), nCompl: sum(/^narrator$/, 'completion'), xCompl: sum(/^extract/, 'completion'),
            usd: calls.filter((c) => /^(narrator|extract)/.test(c.purpose)).reduce((a, c) => a + (c.usd || 0), 0),
            nRan: calls.filter((c) => c.purpose === 'narrator').length || (toldReply ? 1 : 0), opening: !before.encounter,
            seal: !!reply && messageEvents(reply).some((e) => e.t === 'object.marked' && /READY/.test(JSON.stringify(e.d))),
            words: t?.narr?.words || null, xAdded: added.map((e) => e.t + (e.t === 'entity.updated' && e.d?.set ? ':' + Object.keys(e.d.set).join('+') : '')),
            xcfOk: !!t?.xcf && !t.xcf.error,
        });
    }
    for (const mode of MODES) if (pendingRun[mode].length) flush(mode, [], src.name + ':end-of-recording');
}
fs.writeFileSync('/tmp/claude-0/s/848493738830/scratchpad/hc/cue_rows3.json', JSON.stringify(rows));
// ------------------------------------------------------------------ aggregate
const agg = (list) => {
    const out = { inputs: list.length, fights: new Set(list.map((r) => r.src + '|' + r.enc)).size };
    for (const mode of MODES) {
        const loc = list.filter((r) => r.cues[mode].local);
        out[mode] = {
            local: loc.length, told: list.length - loc.length,
            nCallsAvoided: loc.reduce((a, r) => a + r.nCalls, 0), nRanAvoided: loc.reduce((a, r) => a + r.nRan, 0), openingsLocal: loc.filter((r) => r.opening).length, sealsDeferred: loc.filter((r) => r.ended && r.seal).length, xCallsAvoided: loc.reduce((a, r) => a + r.xCalls, 0),
            nMsAvoided: Math.round(loc.reduce((a, r) => a + r.nMs, 0)), xMsAvoided: Math.round(loc.reduce((a, r) => a + r.xMs, 0)),
            promptAvoided: loc.reduce((a, r) => a + r.nPrompt + r.xPrompt, 0), usdAvoided: +loc.reduce((a, r) => a + r.usd, 0).toFixed(5),
            reasonsTold: Object.entries(list.filter((r) => !r.cues[mode].local).reduce((a, r) => ((a[r.cues[mode].reason] = (a[r.cues[mode].reason] || 0) + 1), a), {})),
            beats: Object.entries(list.flatMap((r) => r.cues[mode].beats).reduce((a, b) => ((a[b] = (a[b] || 0) + 1), a), {})),
            xAddedOnLocal: Object.entries(loc.flatMap((r) => r.xAdded).reduce((a, b) => ((a[b] = (a[b] || 0) + 1), a), {})),
            localWithXContribution: loc.filter((r) => r.xAdded.length).length, localXcfKnown: loc.filter((r) => r.xcfOk).length,
        };
    }
    out.totals = { nRan: list.reduce((a, r) => a + r.nRan, 0), nCalls: list.reduce((a, r) => a + r.nCalls, 0), prompt: list.reduce((a, r) => a + r.nPrompt + r.xPrompt, 0), xCalls: list.reduce((a, r) => a + r.xCalls, 0), nMs: Math.round(list.reduce((a, r) => a + r.nMs, 0)), xMs: Math.round(list.reduce((a, r) => a + r.xMs, 0)), usd: +list.reduce((a, r) => a + r.usd, 0).toFixed(5) };
    return out;
};
const res = { all: agg(rows), iib: agg(rows.filter((r) => r.kind === 'iib')), fix: agg(rows.filter((r) => r.kind === 'fix')), bySrc: Object.fromEntries([...new Set(rows.map((r) => r.src))].map((s) => [s, agg(rows.filter((r) => r.src === s))])) };
// per fight: told inputs per mode
const fights = new Map();
for (const r of rows) { const k = r.src + '|' + r.enc; (fights.get(k) || fights.set(k, []).get(k)).push(r); }
res.fightsTold = Object.fromEntries(MODES.map((mode) => [mode, Object.entries([...fights.values()].map((f) => f.filter((r) => !r.cues[mode].local).length).reduce((a, n) => ((a[n] = (a[n] || 0) + 1), a), {}))]));
res.inputKinds = Object.entries(rows.reduce((a, r) => { const k = r.inputKind + (r.hudText ? ':' + r.hudText : ''); a[k] = (a[k] || 0) + 1; return a; }, {}));
res.combatSince = Object.fromEntries(MODES.map((m) => [m, { blocks: SINCE[m].length, tokens: SINCE[m].reduce((a, x) => a + x.tokens, 0), max: Math.max(0, ...SINCE[m].map((x) => x.tokens)), list: SINCE[m] }]));
// hybrid turns told only because the fight ended (closing, nothing else)
const closingOnly = rows.filter((r) => !r.cues.hybrid.local && r.cues.hybrid.reason === 'beat' && r.cues.hybrid.beats.length === 1 && r.cues.hybrid.beats[0] === 'closing');
res.hybridClosingOnly = { n: closingOnly.length, nMs: Math.round(closingOnly.reduce((a, r) => a + r.nMs, 0)), xMs: Math.round(closingOnly.reduce((a, r) => a + r.xMs, 0)), withX: closingOnly.filter((r) => r.xAdded.length).length, xAdded: Object.entries(closingOnly.flatMap((r) => r.xAdded).reduce((a, b) => ((a[b] = (a[b] || 0) + 1), a), {})) };
res.localRowsWithX = Object.fromEntries(MODES.map((m) => [m, rows.filter((r) => r.cues[m].local && r.xAdded.length).map((r) => ({ src: r.src, u: r.u, cat: r.cat, xAdded: r.xAdded }))]));
fs.writeFileSync('/tmp/claude-0/s/848493738830/scratchpad/hc/cue_results3.json', JSON.stringify(res, null, 1));
console.log(JSON.stringify({ all: res.all, iib: res.iib, fightsTold: res.fightsTold, inputKinds: res.inputKinds }, null, 1));
