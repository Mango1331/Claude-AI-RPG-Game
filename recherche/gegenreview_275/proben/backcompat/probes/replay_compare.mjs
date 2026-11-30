// Compare two replay dumps (one per build). Reports every turn whose prompts, results, records or states differ.
// Usage: node replay_compare.mjs <a.json> <b.json> [--verbose] [--list]
import fs from 'node:fs';
import { canonical, diffPaths } from './lib.mjs';
const argv = process.argv.slice(2);
const [fa, fb] = argv.filter((a) => !a.startsWith('--'));
const VERBOSE = argv.includes('--verbose');
const a = JSON.parse(fs.readFileSync(fa, 'utf8')), b = JSON.parse(fs.readFileSync(fb, 'utf8'));
const eq = (x, y) => canonical(x) === canonical(y);
const stripText = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (k === 'text' ? undefined : v)));

/** First differing lines of two texts. */
function textDiff(x, y, max = 6) {
    const A = String(x).split('\n'), B = String(y).split('\n'), out = [];
    const sa = new Set(A), sb = new Set(B);
    for (const l of A) if (!sb.has(l) && out.length < max) out.push('  - ' + l.slice(0, 700));
    for (const l of B) if (!sa.has(l) && out.length < max * 2) out.push('  + ' + l.slice(0, 700));
    return out;
}
const sections = (e) => ({
    'player.requests': e.player?.calls, 'player.result': e.player?.result, 'player.record': e.player?.rec?.record, 'player.state_after': e.player?.after, 'player.display': e.player?.display, 'player.threw': e.player?.threw ?? null,
    'replyA.received': e.replyA?.received, 'replyA.extractor_request': e.replyA?.request, 'replyA.requests': e.replyA?.calls, 'replyA.extraction': e.replyA?.extraction, 'replyA.record': e.replyA?.rec?.record, 'replyA.text': e.replyA?.mes, 'replyA.display': e.replyA?.display, 'replyA.state_after': e.replyA?.after, 'replyA.threw': e.replyA?.threw ?? null,
    'replyB.received': e.replyB?.received, 'replyB.extractor_request': e.replyB?.request, 'replyB.requests': e.replyB?.calls, 'replyB.extraction': e.replyB?.extraction, 'replyB.record': e.replyB?.rec?.record, 'replyB.text': e.replyB?.mes, 'replyB.display': e.replyB?.display, 'replyB.state_after': e.replyB?.after, 'replyB.threw': e.replyB?.threw ?? null,
});
const keys = [...new Set([...Object.keys(a.turns), ...Object.keys(b.turns)])];
const tally = {}, kinds = {}, differing = [];
let players = 0, replies = 0, planCalls = 0, extractCalls = 0, unscripted = 0, sameAsStoredP = 0, sameAsStoredA = 0, threw = 0, promptBytes = 0;
for (const k of keys) {
    const x = a.turns[k], y = b.turns[k];
    if (!x || !y) { differing.push([k, ['missing on one side']]); continue; }
    players++; kinds[x.kind] = (kinds[x.kind] || 0) + 1;
    if (x.replyA) replies++;
    planCalls += (x.player.calls || []).filter((c) => c.purpose.startsWith('plan')).length;
    extractCalls += (x.replyA?.calls || []).filter((c) => c.purpose.startsWith('extract')).length;
    for (const c of [...(x.player.calls || []), ...(x.replyA?.calls || []), ...(x.replyB?.calls || [])]) for (const m of c.messages) promptBytes += m.bytes;
    if (x.player.unscripted || x.replyA?.unscripted) unscripted++;
    if (x.player.threw || x.replyA?.threw || x.replyB?.threw) threw++;
    if (x.player.same_as_stored) sameAsStoredP++;
    if (x.replyA?.same_as_stored) sameAsStoredA++;
    const sx = sections(x), sy = sections(y), bad = [];
    for (const s of Object.keys(sx)) {
        if (eq(stripText(sx[s]), stripText(sy[s]))) continue;
        bad.push(s); tally[s] = (tally[s] || 0) + 1;
    }
    if (bad.length) differing.push([k, bad, x, y]);
}
console.log(`A=${a.build} B=${b.build}`);
console.log(JSON.stringify({ player_turns: players, replies, kinds, plan_requests: planCalls, extract_requests: extractCalls, prompt_bytes_compared: promptBytes, turns_with_unscripted_call: unscripted, turns_that_threw: threw,
    fresh_player_record_equals_stored_A: sameAsStoredP, replyA_equals_stored_A: sameAsStoredA, turns_differing_between_builds: differing.length }));
console.log('sections differing:', JSON.stringify(tally));
for (const [k, bad, x, y] of differing) {
    console.log(`\nDIFF ${k}  [${x?.kind}] "${x?.input}" stored_build=${x?.stored_build}`);
    console.log('   sections:', bad.join(', '));
    if (!VERBOSE || !x) continue;
    const sx = sections(x), sy = sections(y);
    for (const s of bad) {
        const paths = diffPaths(stripText(sx[s]), stripText(sy[s]), '', [], 12);
        console.log(`   -- ${s}`);
        for (const p of paths) console.log(`      ${p.path}: ${p.a}  =>  ${p.b}`);
        // full texts where the dump has them
        const tx = [], ty = [];
        JSON.stringify(sx[s], (kk, v) => { if (kk === 'text') tx.push(v); return v; });
        JSON.stringify(sy[s], (kk, v) => { if (kk === 'text') ty.push(v); return v; });
        for (let i = 0; i < Math.max(tx.length, ty.length); i++) if (tx[i] !== ty[i] && tx[i] !== undefined && ty[i] !== undefined) for (const l of textDiff(tx[i], ty[i])) console.log('      ' + l);
    }
}
