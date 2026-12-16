// Kampfforschung III: the archived combat inputs (II-B recordings + personal fixtures) through the ACTUAL combatCue of
// experiment/combat-commentary, for the five variants: narrated (full narration), hybrid, mechanical, commentary,
// adaptive. No model call. A told input costs what it cost when it was recorded (its narrator and extractor calls, their
// prompt tokens and times); a commentary is built for real on that input's state (commentRequest) and its time is an
// ESTIMATE from the recorded speed of the same provider (seconds per 1k prompt tokens, per completion token), never a
// measurement. A local round without a commentary costs no model time.
// Run: ENGINE=/home/user/hc/avereth-engine node kommentar_replay.mjs  (needs the R7 measurement library and turns files)
import fs from 'node:fs';
const M = '/tmp/claude-0/s/848493738830/scratchpad/analysis/measure/';
const OUT = process.env.OUT || '/tmp/claude-0/s/848493738830/scratchpad/k3/';
const { SOURCES, loadSource, host, activeMessage, content } = await import(M + 'lib.mjs');
const D = await import('/home/user/hc/avereth-engine/src/v4/combat_director.js');
const { estimateTokens } = await import('/home/user/hc/avereth-engine/src/util.js');
const { rec, foldChat, messageEvents, lastToldIndex } = host;
const MODES = ['narrated', 'hybrid', 'mechanical', 'commentary', 'adaptive'];
// the speed model of the recorded structured calls (planner/extractor via v4Llm; Kapitel 10 §4.1): ~0 base,
// 0.35 s per 1k prompt tokens, 52 ms per completion token (p50 fit); the commentary's output 60–110 tokens (30–80 words)
const SPEED = { perK: 0.35, perTok: 0.052 };
const commentSec = (prompt, out) => SPEED.perK * prompt / 1000 + SPEED.perTok * out;
const rows = [];
for (const src of SOURCES.filter((s) => s.name !== 'iib.pilot')) {
    const tfile = M + `turns.${src.name}.json`;
    if (!fs.existsSync(tfile)) { console.error('no turns for', src.name); continue; }
    const T = new Map(JSON.parse(fs.readFileSync(tfile, 'utf8')).turns.map((t) => [t.u, t]));
    const { chat } = loadSource(src);
    let st = foldChat(chat, 0).state;
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const before = st;
        st = foldChat(chat, i + 1, { state: structuredClone(st), index: i }).state;
        if (!m.is_user || !activeMessage(m)) continue;
        const r = rec(m);
        if (!r) continue;
        const ev = messageEvents(m);
        const outcome = ev.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const inFight = before.mode === 'combat' || ev.some((e) => /^encounter\./.test(e.t));
        if (!inFight) continue;
        const t = T.get(i) || null;
        const input = m.extra?.avereth_action_input || r.action_input || null;
        const calls = t?.calls || [];
        const sum = (p, k) => calls.filter((c) => p.test(c.purpose)).reduce((a, c) => a + (c[k] || 0), 0);
        let req = null;
        if (outcome?.kind === 'combat' && outcome.records?.length) {
            const p = lastToldIndex(chat, i);
            req = D.commentRequest(before, st, outcome, content, { lastProse: p >= 0 ? D.proseTail(chat[p].mes) : null });
        }
        const cues = Object.fromEntries(MODES.map((mode) => {
            let c;
            try { c = D.combatCue({ before, after: st, record: { ...r, events: ev }, input, mode, content }); }
            catch (e) { c = { local: false, reason: 'error:' + e.message.slice(0, 60), beats: [] }; }
            const voice = c.local ? (c.voice === 'comment' && req ? 'B' : 'A') : 'C';
            return [mode, { voice, reason: c.reason, beats: (c.beats || []).map((b) => b.beat + (b.weight === 'social' ? '*' : '')) }];
        }));
        rows.push({
            src: src.name, kind: src.kind, u: i, enc: before.encounter?.id || ev.find((e) => e.t === 'encounter.started')?.d?.encounter?.id || null,
            inputKind: t?.inputKind || (input ? 'hud' : 'free'), ended: !!outcome?.ended, cues,
            nCalls: calls.filter((c) => c.purpose === 'narrator').length, xCalls: calls.filter((c) => /^extract/.test(c.purpose)).length,
            nMs: sum(/^narrator$/, 'ms'), xMs: sum(/^extract/, 'ms'), nPrompt: sum(/^narrator$/, 'prompt'), xPrompt: sum(/^extract/, 'prompt'),
            nCompl: sum(/^narrator$/, 'completion'), words: t?.narr?.words || null,
            commentPrompt: req ? req.messages.reduce((a, x) => a + estimateTokens(x.content), 0) : null,
        });
    }
}
// ------------------------------------------------------------------ aggregate
const pct = (xs, p) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : null; };
const agg = (list) => {
    const out = { inputs: list.length, fights: new Set(list.map((r) => r.src + '|' + r.enc)).size, measured: list.filter((r) => r.nMs > 0).length };
    for (const mode of MODES) {
        const of = (v) => list.filter((r) => r.cues[mode].voice === v);
        const C = of('C'), B = of('B'), A = of('A');
        const cp = B.map((r) => r.commentPrompt);
        // time to the next action: told = recorded N + X (the composer waits for both); B = the commentary (estimate);
        // A = none (the stage's own film is common to all and left out)
        const timed = C.filter((r) => r.nMs > 0);
        out[mode] = {
            C: C.length, B: B.length, A: A.length,
            calls: C.reduce((a, r) => a + r.nCalls + r.xCalls, 0) + B.length,
            promptTokens: C.reduce((a, r) => a + r.nPrompt + r.xPrompt, 0) + cp.reduce((a, x) => a + x, 0),
            commentPrompt: cp.length ? { min: Math.min(...cp), p50: pct(cp, 0.5), max: Math.max(...cp) } : null,
            toldSec: Math.round(timed.reduce((a, r) => a + r.nMs + r.xMs, 0) / 1000), toldMeasured: timed.length,
            commentSecEst: { low: Math.round(B.reduce((a, r) => a + commentSec(r.commentPrompt, 60) * 0.6, 0)), mid: Math.round(B.reduce((a, r) => a + commentSec(r.commentPrompt, 90), 0)), high: Math.round(B.reduce((a, r) => a + commentSec(r.commentPrompt, 110) * 1.8, 0)) },
            reasonsC: Object.entries(C.reduce((a, r) => ((a[r.cues[mode].reason] = (a[r.cues[mode].reason] || 0) + 1), a), {})),
            beatsC: Object.entries(C.flatMap((r) => r.cues[mode].beats).reduce((a, b) => ((a[b] = (a[b] || 0) + 1), a), {})),
        };
    }
    return out;
};
const res = { all: agg(rows), iib: agg(rows.filter((r) => r.kind === 'iib')), fix: agg(rows.filter((r) => r.kind === 'fix')) };
const fights = new Map();
for (const r of rows) { const k = r.src + '|' + r.enc; (fights.get(k) || fights.set(k, []).get(k)).push(r); }
res.perFight = Object.fromEntries(MODES.map((mode) => [mode, [...fights.values()].map((f) => f.map((r) => r.cues[mode].voice).join(''))]));
res.speed = SPEED;
res.commentSecPerRound = { low: +(commentSec(450, 60) * 0.6).toFixed(1), mid: +commentSec(450, 90).toFixed(1), high: +(commentSec(600, 110) * 1.8).toFixed(1) };
fs.writeFileSync(OUT + 'kommentar_rows.json', JSON.stringify(rows));
fs.writeFileSync(OUT + 'kommentar_replay.json', JSON.stringify(res, null, 1));
console.log(JSON.stringify({ all: res.all, commentSecPerRound: res.commentSecPerRound }, null, 1));
