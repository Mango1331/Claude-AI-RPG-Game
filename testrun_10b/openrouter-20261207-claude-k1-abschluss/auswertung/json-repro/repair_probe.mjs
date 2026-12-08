// Further candidate "Reparaturrückmeldung mit Fundstelle" (not a product change): the two extractor answers that ended a run
// (A0-24041 input 16, K3-24049b input 5) are sent back with the product's generic repair message (control) and with a message
// that names where the structure breaks (variant). The variant is built generally from the parse position: which delta is still
// open where the next delta begins, and which of its nested objects are open there. No guess of the right place for the brace.
// Requests go through the study's budget guard (run id J-probe). Usage: node repair_probe.mjs <engine> <n> <case.json>…
import { readFileSync, appendFileSync } from 'node:fs';
const [engine, n, ...cases] = process.argv.slice(2);
const { tolerantJson } = await import(`${engine}/src/delta.js`);
const GUARD = 'http://127.0.0.1:8791/r/J-probe/api/v1/chat/completions';
export function where(text) {
    let pos = null; try { JSON.parse(text); return null; } catch (e) { pos = Number((/position (\d+)/.exec(e.message) || [])[1]); }
    if (!Number.isFinite(pos)) return null;
    const stack = []; let quote = false, key = null, lastStr = null;
    for (let i = 0; i < pos; i++) {
        const ch = text[i];
        if (quote) { if (ch === '\\') i++; else if (ch === '"') { quote = false; lastStr = text.slice(key, i); } continue; }
        if (ch === '"') { quote = true; key = i + 1; continue; }
        if (ch === ':') stack.length && (stack[stack.length - 1].pending = lastStr);
        if (ch === '{' || ch === '[') stack.push({ ch, name: stack.length ? stack[stack.length - 1].pending ?? null : null, start: i });
        if (ch === '}' || ch === ']') stack.pop();
    }
    const deltaIdx = stack.findIndex((x, i) => i > 0 && stack[i - 1].name === 'deltas' && stack[i - 1].ch === '[');
    if (deltaIdx < 0) return null;
    const seq = /"seq"\s*:\s*(\d+)/.exec(text.slice(stack[deltaIdx].start))?.[1];
    const next = /^\{\s*"seq"\s*:\s*(\d+)/.exec(text.slice(pos))?.[1];
    const inner = stack.slice(deltaIdx + 1).map((x) => x.name).filter(Boolean);
    return { seq, next, inner };
}
const generic = (err) => `Your answer was not valid: ${err}. Answer again with only the corrected JSON object, nothing else. Required form: {"scene": <optional place-ref>, "expected": {}, "deltas": [{"seq": 1, "type": "<one listed delta type>", <only that type's fields>}]}. Keep what was valid; invent no field and no event.`;
const located = (err, w) => `Your answer was not valid: ${err}. The delta with "seq": ${w.seq} is not closed where "seq": ${w.next} begins${w.inner.length ? ` (still open there: ${w.inner.map((k) => `"${k}"`).join(' › ')})` : ''}: one of its closing braces is missing. Put each field back in the object it belongs to and close every object of that delta before the next one. Answer again with only the corrected JSON object, nothing else. Required form: {"scene": <optional place-ref>, "expected": {}, "deltas": [{"seq": 1, "type": "<one listed delta type>", <only that type's fields>}]}. Keep what was valid; invent no field and no event.`;
for (const c of cases) {
    const k = JSON.parse(readFileSync(c, 'utf8'));
    const w = where(k.answer);
    console.log(k.name, 'location', JSON.stringify(w));
    for (const arm of ['generic', 'located']) {
        if (arm === 'located' && !w) continue;
        for (let i = 0; i < Number(n); i++) {
            const body = { ...k.request, messages: [...k.request.messages, { role: 'assistant', content: k.answer }, { role: 'user', content: arm === 'generic' ? generic(k.error) : located(k.error, w) }] };
            const r = await fetch(GUARD, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer local-study-placeholder' }, body: JSON.stringify(body) });
            const j = await r.json().catch(() => ({}));
            const text = j?.choices?.[0]?.message?.content ?? '';
            const t = tolerantJson(text);
            const row = { case: k.name, arm, i, status: r.status, valid: !!t.value, deltas: t.value?.deltas?.length ?? null, first: t.value?.deltas?.[0] ? Object.keys(t.value.deltas[0]) : null, cost: j?.usage?.cost ?? null, text };
            appendFileSync(new URL('./probe-results.jsonl', import.meta.url), JSON.stringify(row) + '\n');
            console.log(k.name, arm, i, r.status, row.valid, row.deltas, JSON.stringify(row.first));
        }
    }
}
