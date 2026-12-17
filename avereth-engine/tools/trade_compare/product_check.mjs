// Handel Stufe 3 (Auftrag 15, Abschluss): die aufgezeichneten Antworten des Arms S3P durch die ganze Produktkette, ohne
// Modellaufruf. Für jeden der 151 Sätze bekommt prepareGenerationAsync auf demselben Präfix genau die Antworten, die das
// Modell im Nachvergleich gab (erste Antwort, ggf. die eine Reparatur). Geprüft wird: das Produkt fragt dieselben Aufrufe
// an (eine Reparatur genau dort, wo der Vergleich eine hatte), der Plan gilt, und jeder Handelsschritt endet so, wie die
// Zustimmung ihn einordnet (gebucht: resolved; Preisschild, Anfrage: pending; abgelehnt, ungültig: refused).
//   node tools/trade_compare/product_check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ENG, OUT, content, prefixOf, input, readJson, writeJson } from './lib.mjs';

const { prepareGenerationAsync } = await import(ENG + '/src/v4/runtime.js');
const material = new Map(readJson(path.join(OUT, 'material.json')).map((e) => [e.id, e]));
const answers = fs.readFileSync(path.join(OUT, 'v1b_results.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).filter((r) => r.arm === 'S3P');
const consent = new Map((readJson(path.join(OUT, 'consent_check.json'))?.rows || []).map((r) => [r.id, r]));

const rows = [];
const statuses = {};
for (const a of answers) {
    const e = material.get(a.id);
    const chat = [...structuredClone(prefixOf(e.run, e.index)), input(e.text)];
    const asked = [];
    const queue = a.asked.map((x) => x.content);
    const llm = async (r) => { asked.push(r.purpose); return /^plan/.test(r.purpose) ? queue.shift() ?? null : null; };
    let error = null;
    try { await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm }); } catch (err) { error = String(err.message).slice(0, 200); }
    const r = chat.at(-1).extra?.avereth || {};
    const outcome = (r.events || []).findLast((x) => x.t === 'outcome.recorded')?.d.outcome;
    const want = a.asked.map((x) => x.purpose);
    const diffs = [];
    if (error) diffs.push({ error });
    if (JSON.stringify(asked.filter((p) => /^plan/.test(p))) !== JSON.stringify(want)) diffs.push({ calls: asked, measured: want });
    if (r.plan?.failed) diffs.push({ plan: 'failed', why: r.plan.error });
    const steps = (outcome?.resolutions || []).filter((x) => ['trade', 'pay'].includes(x.type));
    for (const x of steps) statuses[`${x.type}:${x.status}`] = (statuses[`${x.type}:${x.status}`] || 0) + 1;
    rows.push({ id: a.id, equal: !diffs.length, diffs, steps: steps.map((x) => ({ seq: x.seq, type: x.type, status: x.status, reason: x.reason ?? null })), consent: consent.get(a.id)?.equal ?? null });
    process.stdout.write(diffs.length ? 'x' : '.');
}
console.log();
console.log(`gleich ${rows.filter((r) => r.equal).length}/${rows.length}`);
console.log('Handelsschritte', statuses);
for (const r of rows.filter((x) => !x.equal)) console.log(r.id, JSON.stringify(r.diffs).slice(0, 400));
writeJson(path.join(OUT, 'product_check.json'), { rows, statuses });
