// User24 Gegenreview (Claude): M61/M62 – welche Endpunkte hätte die Engine für "aus dem Bad hinaus und Händler suchen" überhaupt buchen können?
// Aufruf: node reise_probes.mjs <avereth-engine des Produktcommits 606540fb> <Extractor-Band aus analysis/originale.py> <Runordner>
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {pathToFileURL} from 'node:url';
const [product, tapePath, runDir] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {foldChat, rec} = await load('src/host.js');
const {processReplyAny, runExtraction} = await load('src/v4/runtime.js');
const {reportedContinuation} = await load('src/v4/travel_continuation.js');
const {knownRouteTarget} = await load('src/v4/known_routes.js');
const {localReach} = await load('src/v4/movement.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(runDir, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => JSON.parse(l));
const tape = JSON.parse(fs.readFileSync(tapePath, 'utf8'));
const folded = i => { const f = foldChat(chat, i + 1); assert.deepEqual(f.errors, []); assert.deepEqual(f.failures, []); return f.state; };
const s61 = folded(61);
const here = s61.scene.at, town = localReach(s61, here);
const out = {vorzustand: {at: here, name: s61.places[here]?.name, parent: s61.places[here]?.parent, localReach: town,
    approach: s61.last.outcome.auth.approach, gos: s61.last.outcome.auth.go || s61.last.outcome.auth.gos}};
// 1. Wie die Befehlsauflösung einen Fokus liest (commands.js: knownRouteTarget macht aus einem bekannten Ziel ein GO)
out.fokus = Object.fromEntries(['out of the bathhouse, into Glassmere', 'into Glassmere', 'Glassmere', "Tanner's Row",
    "the physiker's shop on Tanner's Row", 'the street outside'].map(f => [f, knownRouteTarget(s61, f)]));
// 2. Gegenproben der Übernahme mit dem Originalvorzustand
const orig = JSON.parse(tape['62'][0]);
const exitProse = chat[62].mes.split('\n\n').slice(0, 2).join('\n\n');
const standpoint = "Tanner's Row announced itself before any sign did: the smell of hides and lye, deep and sour, hanging over a street of low shopfronts";
const variants = {
    A_original: {prose: chat[62].mes, raw: orig},
    B_nur_ausgang_standpunkt: {prose: exitProse, raw: {scene: null, expected: {1: {standpoint}}, deltas: []}},
    C_nur_ausgang_ankunft_glassmere: {prose: exitProse, raw: {scene: town, expected: {1: {standpoint}}, deltas: [
        {seq: 1, type: 'arrive', evidence: 'he came out under the pale thatch', at: town, with: null, open: false}]}},
    D_nur_ausgang_neue_strasse: {prose: exitProse, raw: {scene: null, expected: {1: {standpoint}}, deltas: [
        {seq: 1, type: 'arrive', evidence: standpoint, at: {new: {name: "Tanner's Row", kind: 'site', parent: town}}, with: null, open: false}]}},
};
out.varianten = {};
for (const [name, v] of Object.entries(variants)) {
    const prefix = structuredClone(chat.slice(0, 63));
    const reply = prefix[62]; delete reply.extra.avereth; delete reply.extra.display_text;
    reply.mes = v.prose; if (Array.isArray(reply.swipes)) reply.swipes[reply.swipe_id || 0] = v.prose;
    const cont = reportedContinuation(s61, content, v.raw, v.prose);
    processReplyAny(prefix, 62, content);
    await runExtraction(prefix, 62, content, async () => JSON.stringify(v.raw));
    const f = foldChat(prefix); const r = rec(reply);
    out.varianten[name] = {fortsetzung_erkannt: !!cont, at: f.state.scene.at, standpunkt: f.state.scene.focus ?? null,
        abgelehnt: (r.rejected || []).map(x => `${x.type}:${x.rule}`), korrekturen: r.corrections || [],
        events: r.events.map(e => e.t).filter(t => !['extract.applied', 'memory.recorded', 'pulse.outcome'].includes(t))};
    if (name === 'A_original') {
        assert.deepEqual(r.rejected, rec(chat[62]).rejected); assert.deepEqual(r.corrections, rec(chat[62]).corrections);
        assert.equal(f.state.scene.at, folded(62).scene.at);
    }
}
console.log(JSON.stringify(out, null, 2));
