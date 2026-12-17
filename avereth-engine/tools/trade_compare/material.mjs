// Handel 11 §8: das Material von V1 ohne Modellaufruf. Für jeden Satz der Fold des Präfixes, das Buch (bookOf) und die
// genaue A0-Planneranfrage (ein Trockenlauf von prepareGenerationAsync, dessen Planner keine Antwort bekommt).
// Ausgabe: out/trade_compare/material.json, systems.json, sheet.md (Annotationsbogen).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ENG, OUT, content, corpusIds, prefixOf, input, stateOf, bookOf, bookText, chatOf, readJson, writeJson } from './lib.mjs';

const { prepareGenerationAsync } = await import(ENG + '/src/v4/runtime.js');

/** The A0 planner request of this sentence on this prefix (no answer: nothing is planned or booked). */
export async function a0Request(prefix, text) {
    const chat = [...structuredClone(prefix), input(text)];
    let req = null;
    const purposes = [];
    const llm = async (r) => { purposes.push(r.purpose); if (!req && r.purpose === 'plan') req = r; return null; };
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm });
    return { req, purposes };
}

const hash = (t) => crypto.createHash('sha256').update(t).digest('hex').slice(0, 12);

export async function entryOf(x, prefix, text, systems) {
    const s = stateOf(prefix);
    const book = bookOf(s);
    const { req, purposes } = await a0Request(prefix, text);
    if (!req) return { ...x, text, error: 'no planner request', purposes };
    const system = req.messages[0].content;
    const sh = hash(system);
    systems[sh] = system;
    const user = req.messages[1].content;
    const recent = user.split('\nRECENT (')[1]?.split('\n').slice(1).join('\n').split('\n\nPLAYER MESSAGE:')[0] ?? '';
    const pc = s.entities?.pc;
    return {
        ...x, text, system: sh, extra: req.messages.slice(2), user, recent,
        gold: pc?.sheet?.gold ?? null, at: s.scene?.at ?? null,
        present: (s.scene?.present || []).filter((id) => id !== 'pc'),
        held: Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').map((o) => `${o.id}:${o.name}×${o.qty ?? 1}`),
        book, bookText: bookText(book),
    };
}

async function main() {
    const systems = {};
    const out = [];
    for (const x of corpusIds()) {
        const [run, i] = x.id.split('#');
        const chat = chatOf(run);
        out.push(await entryOf({ ...x, run, index: Number(i) }, prefixOf(run, Number(i)), String(chat[Number(i)].mes), systems));
        process.stdout.write('.');
    }
    const targets = readJson(path.join(path.dirname(new URL(import.meta.url).pathname), 'targets.json'), { bases: {}, sentences: [] });
    for (const t of targets.sentences) {
        const base = targets.bases[t.base];
        const [run, i] = base.at.split('#');
        out.push(await entryOf({ id: t.id, group: 'target', kinds: [t.kind], run, index: Number(i), base: t.base }, prefixOf(run, Number(i)), t.text, systems));
        process.stdout.write('t');
    }
    console.log();
    writeJson(path.join(OUT, 'material.json'), out);
    writeJson(path.join(OUT, 'systems.json'), systems);
    const sheet = out.map((e) => [`### ${e.id} · ${e.group} · ${e.kinds.join('+')}${e.error ? ' · FEHLER ' + e.error : ''}`,
        `PLAYER: ${e.text}`, `GOLD ${e.gold} · AT ${e.at} · PRESENT ${(e.present || []).join(', ')}`, e.bookText || '',
        `RECENT: ${String(e.recent || '').slice(-600)}`, ''].join('\n')).join('\n');
    fs.writeFileSync(path.join(OUT, 'sheet.md'), sheet);
    console.log('material', out.length, 'errors', out.filter((e) => e.error).length, 'systems', Object.keys(systems).length);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
