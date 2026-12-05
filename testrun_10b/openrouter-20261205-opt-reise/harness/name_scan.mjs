// Place-name relations of every place a run created to the places known before it: the new name begins with a known
// place's name and a locative tail (head), or a report's leading proper name equals the new name (alias).
//   node name_scan.mjs <engine root> <run dir>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, ...dirs] = process.argv.slice(2);
const { placeLabel: label } = await import(pathToFileURL(path.join(engine, 'src/v4/place_book.js')).href);
const LOCATIVE = /^(?:up|down|behind|beside|by|near|at|on|in|off|past|beyond|under|below|above|over|along|across|outside|opposite|between|(?:north|south|east|west)(?:east|west)? of)\b/;
const sig = (l) => l.split(' ').filter((w) => w.length > 2 && !['the', 'and', 'old'].includes(w));
const lead = (w) => { const seg = String(w || '').split(',')[0].trim().replace(/^the\s+/i, ''); return seg && seg.split(/\s+/).length <= 4 && seg.split(/\s+/).every((x) => /^[A-Z]/.test(x) || /^(?:of|the)$/.test(x)) ? label(seg) : null; };
for (const dir of dirs) {
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    const places = {}; let n = 0;
    for (const m of chat) {
        if (m.is_user) n++;
        for (const e of m.extra?.avereth?.events || []) {
            if (e.t === 'place.updated' && e.d.report && places[e.d.id]) (places[e.d.id].reports ||= []).push(e.d.report);
            if (e.t !== 'place.created') continue;
            const p = e.d.place, q = label(p.name);
            for (const k of Object.values(places)) {
                const kl = label(k.name);
                if ((sig(kl).length >= 2 || kl.length >= 8) && q.startsWith(`${kl} `) && LOCATIVE.test(q.slice(kl.length + 1)))
                    console.log(`HEAD  ${path.basename(path.dirname(dir))}/${path.basename(dir).slice(0, 15)} T${n} new "${p.name}" (${p.id}) ~ known "${k.name}" (${k.id})`);
                if ((k.reports || []).some((r) => lead(r.where) === q))
                    console.log(`ALIAS ${path.basename(path.dirname(dir))}/${path.basename(dir).slice(0, 15)} T${n} new "${p.name}" (${p.id}) ~ reported "${k.reports.map((r) => r.where).join(' | ')}" (${k.id})`);
            }
            places[p.id] = { ...p };
        }
    }
}
