// Forschung .283 (Claude): prüft, ob Prototyp-Kopien einer schlankeren Speicherform denselben gefalteten Zustand ergeben.
// Vergleicht foldChat(chat).state (Ende und 10 Zwischenpunkte) und die Ereignisfolgen aller Nachrichten.
// usage: node speicherform_foldgleich.mjs <engine-dir> <original.jsonl> <kopie.jsonl> [...weitere Kopien]
import fs from 'node:fs';
import path from 'node:path';
const [engine, orig, ...copies] = process.argv.slice(2);
const { foldChat } = await import(path.join(path.resolve(engine), 'src/host.js'));
const read = f => fs.readFileSync(f, 'utf8').split('\n').slice(1).filter(Boolean).map(l => JSON.parse(l));
const a = read(orig);
const points = n => [...new Set([...Array(10)].map((_, i) => Math.max(1, Math.round(n * (i + 1) / 10))))];
const events = chat => JSON.stringify(chat.map(m => m.extra?.avereth?.events ?? null));
for (const c of copies) {
    const b = read(c);
    const res = { kopie: path.basename(c), nachrichten: [a.length, b.length], ereignisse_gleich: events(a) === events(b), zustand_gleich: [] };
    for (const p of points(a.length)) res.zustand_gleich.push([p, JSON.stringify(foldChat(a, p).state) === JSON.stringify(foldChat(b, p).state)]);
    res.alle_gleich = res.ereignisse_gleich && res.zustand_gleich.every(x => x[1]);
    console.log(JSON.stringify(res));
}
