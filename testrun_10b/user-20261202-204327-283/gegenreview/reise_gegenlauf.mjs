// User24 Gegenreview (Claude): M61 noch einmal durch die Befehlsauflösung, einmal mit der Originalantwort des Planners,
// einmal mit einem GO zum angebotenen Ort loc.glassmere (nach der Planner-Regel "out of a building ... changes the
// location"). Danach M62 mit der Originalprosa und drei Extractor-Antworten.
// Aufruf: node reise_gegenlauf.mjs <avereth-engine 606540fb> <Extractor-Band> <Runordner>
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {pathToFileURL} from 'node:url';
const [product, tapePath, runDir] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {foldChat, rec} = await load('src/host.js');
const {prepareGenerationAsync, processReplyAny, runExtraction} = await load('src/v4/runtime.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(runDir, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => JSON.parse(l));
const tape = JSON.parse(fs.readFileSync(tapePath, 'utf8'));
const origPlan = rec(chat[61]).plan.raw[0];
const goTown = JSON.stringify({commands: [{seq: 1, type: 'go', to: 'loc.glassmere', quote: 'i leave the Bath'},
    {seq: 2, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at'}]});
const exitProse = chat[62].mes.split('\n\n').slice(0, 2).join('\n\n');
const orig = JSON.parse(tape['62'][0]);
const answers = {
    X1_original_laden: {prose: chat[62].mes, raw: orig},
    X2_ankunft_glassmere_bei_originalprosa: {prose: chat[62].mes, raw: {...orig, scene: 'loc.glassmere', expected: {}, deltas: [
        {seq: 1, type: 'arrive', evidence: 'he came out under the pale thatch', at: 'loc.glassmere', with: null, open: false}, ...orig.deltas.slice(1)]}},
    X3_nur_ausgang_ankunft_glassmere: {prose: exitProse, raw: {scene: 'loc.glassmere', expected: {}, deltas: [
        {seq: 1, type: 'arrive', evidence: 'he came out under the pale thatch', at: 'loc.glassmere', with: null, open: false}]}},
};
const out = {};
for (const [planName, plan] of Object.entries({P0_original_fokus: origPlan, P1_go_glassmere: goTown})) {
    const base = structuredClone(chat.slice(0, 62));
    delete base[61].extra.avereth;
    const calls = [];
    const llm = async (req) => { calls.push(req.purpose); assert.equal(req.purpose, 'plan'); return plan; };
    const prep = await prepareGenerationAsync(base, content, {llm});
    const r61 = rec(base[61]);
    const outcome = r61.events.find(e => e.t === 'outcome.recorded')?.d?.outcome;
    out[planName] = {aktion: prep.action, aufrufe: calls, befehle: r61.events.filter(e => e.t === 'cmd.resolved').map(e => e.d),
        erzaehlerauftrag: outcome?.actions, auth: {gos: outcome?.auth?.gos?.map(g => g.to), approach: outcome?.auth?.approach?.focus ?? null}, m62: {}};
    if (planName === 'P0_original_fokus') assert.deepEqual(outcome.actions, rec(chat[61]).events.find(e => e.t === 'outcome.recorded').d.outcome.actions);
    for (const [name, v] of Object.entries(answers)) {
        const prefix = [...structuredClone(base), structuredClone(chat[62])];
        const reply = prefix[62]; delete reply.extra.avereth; delete reply.extra.display_text;
        reply.mes = v.prose; if (Array.isArray(reply.swipes)) reply.swipes[reply.swipe_id || 0] = v.prose;
        processReplyAny(prefix, 62, content);
        await runExtraction(prefix, 62, content, async () => JSON.stringify(v.raw));
        const f = foldChat(prefix); const r = rec(reply);
        out[planName].m62[name] = {at: f.state.scene.at, abgelehnt: (r.rejected || []).map(x => `${x.type}:${x.rule}`),
            korrekturen: r.corrections || [], haendler_gebucht: !!f.state.entities['npc.physiker_tanners_row']};
    }
}
console.log(JSON.stringify(out, null, 2));
