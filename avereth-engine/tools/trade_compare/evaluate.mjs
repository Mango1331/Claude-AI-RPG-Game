// Handel 11 §8: Auswertung von V1 gegen die vorab festgelegten Sollwerte (annotations.json). Keine Modellaufrufe.
//   O1  neuer Arm: buchungswirksame Fehlbindung (Z1–Z6 bestanden, aber falsch gebucht) über 151 Sätze
//   O1′ A0-Arm: K/N/D/P auf denselben Sätzen
//   O1″ unmittelbare Erkennung: 51 echte + 60 Batch-Sätze, im selben Zug richtig gebucht oder richtig abgelehnt
//   O2  Zahlungssätze: Empfänger, Betrag, bedingt/bedingungslos
// K korrekt (eine Sollalternative getroffen) · N nichts gebucht, sichtbar · D nichts gebucht, still · P falsche Buchung.
import fs from 'node:fs';
import path from 'node:path';
import { OUT, prefixOf, stateOf, readJson } from './lib.mjs';
import { consentOf } from './stage3.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);

// --------------------------------------------------------------------------------------------- Sollwerte
/** "book R xN + pay TO G cond | tag R,R" → alternatives of parts. */
export function parseSpec(spec) {
    return spec.split(' | ').map((alt) => alt.split(' + ').map((p) => {
        const w = p.trim().split(/\s+/);
        if (w[0] === 'book') {
            const ref = w[1].replace(/^\(|\)$/g, '');
            return { kind: 'book', refs: ref.includes('/offer.') || w[1].startsWith('(') ? ref.split(/\/(?=offer\.)/) : [ref], units: Number(w[2].replace(/^x/, '')) };
        }
        if (w[0] === 'tag') return { kind: 'tag', refs: (w[1] || '').split(',').filter(Boolean) };
        if (w[0] === 'pay') {
            const to = w[1].startsWith('*(') ? w[1].slice(2, -1).split(',') : [w[1]];
            const g = w[2];
            return { kind: 'pay', to, group: w[1].startsWith('*('), gold: g === 'null' ? [null] : g.endsWith('?') ? [Number(g.slice(0, -1)), null] : [Number(g)], cond: w[3] === 'cond' };
        }
        return { kind: w[0] };
    }));
}

const bookSet = (parts) => parts.filter((p) => p.kind === 'book');
/** Does an arm's outcome meet this alternative? (bookings exactly; a required pay present with its fields; else nothing booked) */
function meets(alt, got) {
    const want = bookSet(alt);
    if (want.length !== got.book.length) return false;
    const used = new Set();
    for (const w of want) {
        const i = got.book.findIndex((b, k) => !used.has(k) && w.refs.includes(b.ref) && b.units === w.units);
        if (i < 0) return false;
        used.add(i);
    }
    const pays = alt.filter((p) => p.kind === 'pay');
    for (const w of pays) if (!got.pay.some((p) => payMatches(w, p))) return false;
    // a gift booked at once that no alternative asks for is a booking too
    if (!pays.length && got.pay.some((p) => p.booked)) return false;
    if (!want.length && !pays.length) {
        const kinds = new Set(alt.map((p) => p.kind));
        if (kinds.has('tag')) {
            const refs = alt.filter((p) => p.kind === 'tag').flatMap((p) => p.refs);
            return got.tag.some((t) => t.refs.some((r) => refs.includes(r))) || got.refuse.length > 0 && kinds.has('refuse') || got.req.length > 0 && kinds.has('req');
        }
        if (kinds.has('refuse')) return got.refuse.length > 0 || got.tag.length > 0;
        if (kinds.has('req')) return got.req.length > 0 || got.tag.length > 0;
        return true; // none: nothing booked
    }
    return true;
}
// a group spec *(a,b,c) also takes the whole hostile side (a surrender's terms with no single target)
const payMatches = (w, p) => (w.to.includes(p.to) || (w.group && p.to === null && p.group)) && w.gold.includes(p.gold) && w.cond === p.cond;

const whom = (to) => (to && typeof to === 'object' ? `new:${to.new ?? JSON.stringify(to)}` : to ?? null);
/**
 * Under a fight the planner offers coin through the combat architecture's surrender terms (object coin, mode give or drop at their feet): the
 * other side decides, nothing moves before. In both arms that is the conditional payment the Sollwert names.
 */
export function surrenderPays(cmds) {
    const out = [];
    for (const c of cmds || []) {
        if (c?.type !== 'surrender') continue;
        for (const t of c.terms || []) if (t?.object === 'coin' && (t.mode === 'give' || t.mode === 'drop')) out.push({ to: whom(c.target), group: !c.target, gold: Number.isInteger(t.qty) ? t.qty : null, cond: true, booked: false, via: 'surrender' });
    }
    return out;
}

export function classify(spec, got) {
    const alts = parseSpec(spec);
    if (alts.some((a) => meets(a, got))) return 'K';
    const allowed = alts.flatMap((a) => bookSet(a));
    const wrongBook = got.book.some((b) => !allowed.some((w) => w.refs.includes(b.ref) && w.units === b.units))
        || (got.book.length && !alts.some((a) => bookSet(a).length === got.book.length))
        || got.pay.some((p) => p.booked && !alts.some((a) => a.some((w) => w.kind === 'pay' && payMatches(w, p))));
    if (wrongBook) return 'P';
    const visible = got.tag.length || got.refuse.length || got.req.length || got.invalid?.length || got.pay.length || got.visible;
    return visible ? 'N' : 'D';
}

// --------------------------------------------------------------------------------------------- A0 outcome
/** What A0 booked and showed in the player's turn, in the terms of the book (refs, units). */
export function a0Outcome(r, entry, s) {
    const got = { book: [], tag: [], refuse: [], req: [], invalid: [], pay: [], visible: false };
    const book = entry.book;
    for (const e of r.events || []) {
        if (e.t === 'transaction.completed' && e.d.offer && e.d.lines && e.d.to !== 'pc') {
            e.d.lines.forEach((id, i) => {
                const ref = `${e.d.offer}/${id}`;
                const row = book.find((x) => x.ref === ref);
                const units = e.d.units?.[i] ?? (row ? (row.qty > 1 && row.stock !== 'ample' ? row.qty : 1) : 1);
                got.book.push({ ref, units, side: 'buy', gold: e.d.gold });
            });
        }
        if (e.t === 'object.moved' && e.d.sold_to) {
            const id = e.d.split || e.d.id;
            const held = s.objects?.[e.d.id];
            const units = e.d.qty ?? held?.qty ?? 1;
            const row = book.find((x) => x.side === 'sell' && (x.object === e.d.id || (x.objects || []).some((o) => o.id === e.d.id)));
            if (row?.lot) { if (!got.book.some((b) => b.ref === row.ref)) got.book.push({ ref: row.ref, units: 1, side: 'sell' }); }
            else got.book.push({ ref: row ? row.ref : `sold:${id}`, units, side: 'sell' });
        }
        if (e.t === 'decision.opened') {
            const d = e.d.decision;
            if (d.kind === 'payment' || d.kind === 'purchase' || d.kind === 'sale') got.tag.push({ refs: [d.offer ? `${d.offer}/${(d.lines || [])[0] ?? ''}` : d.id], kind: d.kind, state: d.state });
        }
    }
    const cmds = r.interp?.commands || [];
    for (const c of cmds) {
        if (c.type === 'pay') got.pay.push({ to: whom(c.to), gold: Number.isInteger(c.amount_gold) ? c.amount_gold : null, cond: c.for !== null && c.for !== undefined && String(c.for).trim() !== '', booked: false });
        if (c.type === 'buy' && !c.offer) got.req.push({ what: c.what, side: 'buy' });
        if (c.type === 'sell' && !got.book.some((b) => b.side === 'sell')) got.req.push({ what: c.object, side: 'sell' });
    }
    got.pay.push(...surrenderPays(cmds));
    // a refused or asked step is shown to him (outcome lines, System lines)
    const lines = [...(r.outcome?.actions || []), ...(r.outcome?.extra || []), ...[].concat(r.system || [])].join('\n');
    if (/CANNOT|NOT BOUGHT|NOT SOLD|PREISSCHILD|PRICE TAG|ZAHLUNG|PAYMENT|not booked|asks? (?:for )?(?:the )?price|no (?:open )?offer/i.test(lines)) got.visible = true;
    if (/CANNOT|not enough gold|can't afford/i.test(lines) && !got.book.length) got.refuse.push({ refs: [], why: 'A0' });
    return got;
}

// --------------------------------------------------------------------------------------------- statistics
/** Clopper-Pearson upper 95 % bound (one-sided 97.5 %) of k events in n trials. */
export function upper(k, n) {
    if (n === 0) return 1;
    if (k >= n) return 1;
    let lo = k / n, hi = 1;
    const tail = (p) => { let s = 0, t = Math.pow(1 - p, n); for (let i = 0; i <= k; i++) { s += t; t = t * (n - i) / (i + 1) * p / (1 - p); } return s; };
    for (let it = 0; it < 60; it++) { const mid = (lo + hi) / 2; if (tail(mid) > 0.025) lo = mid; else hi = mid; }
    return hi;
}
const pct = (k, n) => n ? `${k}/${n} (${(100 * k / n).toFixed(1)} %)` : '–';

// Nachvergleich (Auftrag 15): --arm S3P --file v1b_results.jsonl --out v1b_eval wertet den neuen Arm gegen den vorhandenen A0-Lauf aus.
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const NEW = opt('--arm', 'S3');
const NAME = opt('--out', 'v1_eval');

async function main() {
    const material = readJson(path.join(OUT, 'material.json'));
    const ann = readJson(path.join(HERE, 'annotations.json')).items;
    const read = (f) => fs.readFileSync(path.join(OUT, f), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
    const results = [...read('v1_results.jsonl'), ...(opt('--file') ? read(opt('--file')) : [])].map((r) => r.arm === NEW ? { ...r, arm: 'S3' } : r.arm === 'S3' && NEW !== 'S3' ? { ...r, arm: 'S3-alt' } : r);
    const last = new Map();
    for (const r of results) last.set(`${r.arm}:${r.id}`, r);
    const rows = [];
    for (const e of material) {
        const s = stateOf(prefixOf(e.run, e.index));
        const row = { id: e.id, group: e.group, kinds: e.kinds, spec: ann[e.id] };
        for (const arm of ['A0', 'S3']) {
            const r = last.get(`${arm}:${e.id}`);
            if (!r || r.error) { row[arm] = { cls: 'X', error: r?.error || 'missing' }; continue; }
            const got = arm === 'S3' ? (r.commands ? consentOf(s, e, r.commands) : { book: [], tag: [], refuse: [], req: [], invalid: ['no valid answer'], pay: [] }) : a0Outcome(r, e, s);
            if (arm === 'S3' && r.commands) { for (const p of got.pay) p.to = whom(p.to); got.pay.push(...surrenderPays(r.commands)); }
            row[arm] = { cls: classify(ann[e.id], got), got, calls: (r.asked || []).length, tokens: (r.asked || []).reduce((n, a) => n + (a.usage?.prompt_tokens || 0), 0) };
        }
        rows.push(row);
    }
    fs.writeFileSync(path.join(OUT, NAME + '.json'), JSON.stringify(rows, null, 1));
    const groups = { user: 'echte Sätze (51)', batch: 'Batch-Sätze (60)', target: 'gezielte Sätze (40)' };
    const L = [];
    for (const arm of ['S3', 'A0']) {
        L.push(`\n## ${arm === 'S3' ? `Neuer Arm (Stufe 3${NEW === 'S3P' ? ' mit Gegenüber' : ''})` : 'A0'}`);
        for (const g of [...Object.keys(groups), 'all']) {
            const rs = rows.filter((r) => g === 'all' || r.group === g);
            const c = (k) => rs.filter((r) => r[arm].cls === k).length;
            L.push(`- ${g === 'all' ? 'alle 151' : groups[g]}: K ${c('K')} · N ${c('N')} · D ${c('D')} · P ${c('P')}${c('X') ? ` · Fehler ${c('X')}` : ''}`);
        }
        const p = rows.filter((r) => r[arm].cls === 'P').length;
        L.push(`- buchungswirksame Fehlbindungen: ${p} von ${rows.length}; obere 95-%-Grenze ${(100 * upper(p, rows.length)).toFixed(1)} %`);
        const imm = rows.filter((r) => r.group !== 'target');
        const k = imm.filter((r) => r[arm].cls === 'K').length;
        L.push(`- O1″ unmittelbar richtig (echt + Batch): ${pct(k, imm.length)}; untere 95-%-Grenze ${(100 * (1 - upper(imm.length - k, imm.length))).toFixed(1)} %`);
        for (const g of ['user', 'batch']) { const x = imm.filter((r) => r.group === g); L.push(`  - ${groups[g]}: ${pct(x.filter((r) => r[arm].cls === 'K').length, x.length)}`); }
    }
    // O2: payment sentences
    const payRows = rows.filter((r) => /pay /.test(r.spec) || /Zahlung/.test(r.kinds.join(' ')));
    for (const arm of ['S3', 'A0']) {
        let ok = 0;
        const bad = [];
        for (const r of payRows) {
            const alts = parseSpec(r.spec);
            const pays = r[arm].got?.pay || [];
            const want = alts.flatMap((a) => a.filter((p) => p.kind === 'pay'));
            const good = want.length ? pays.length === 1 && want.some((w) => payMatches(w, pays[0])) : pays.length === 0;
            if (good) ok++; else bad.push(`${r.id}: ${JSON.stringify(pays.map(({ to, gold, cond }) => ({ to, gold, cond })))}`);
        }
        L.push(`\n## O2 ${arm}: ${pct(ok, payRows.length)} Zahlungssätze richtig eingeordnet`);
        for (const b of bad) L.push(`  - ${b}`);
    }
    L.push('\n## Abweichungen je Satz (P zuerst)');
    for (const cls of ['P', 'D', 'N', 'X']) for (const r of rows.filter((x) => x.S3.cls === cls || x.A0.cls === cls)) {
        const g = (a) => { const o = r[a].got; return o ? `book ${JSON.stringify(o.book.map((b) => `${b.ref}x${b.units}`))} tag ${o.tag.length} req ${o.req.length} ref ${o.refuse.length} pay ${JSON.stringify(o.pay.map(({ to, gold, cond, booked }) => `${to}:${gold}:${cond ? 'c' : 'g'}${booked ? '!' : ''}`))}` : r[a].error; };
        if (r.S3.cls === cls) L.push(`- [S3 ${cls}] ${r.id} · Soll: ${r.spec} · Ist: ${g('S3')}`);
        if (r.A0.cls === cls) L.push(`- [A0 ${cls}] ${r.id} · Soll: ${r.spec} · Ist: ${g('A0')}`);
    }
    const tok = (arm) => { const t = rows.map((r) => r[arm].tokens).filter(Boolean); return Math.round(t.reduce((a, b) => a + b, 0) / t.length); };
    const calls = (arm) => rows.reduce((n, r) => n + (r[arm].calls || 0), 0);
    L.unshift(`# V1 Auswertung\nPrompt-Token je Satz (Summe aller Aufrufe): A0 ${tok('A0')}, neuer Arm ${tok('S3')} · Aufrufe A0 ${calls('A0')}, neuer Arm ${calls('S3')}`,
        '', '## Korrekturen am Auswerter nach dem Lauf (Sollwerte und Modellantworten unverändert)',
        '- `consentOf` (deterministischer Teil): Z6 vergleicht einen genannten Betrag nun wie im Fachplan mit der Summe (Zeile, die mit denselben Worten genannten Zeilen oder der Korb); vorher nur je Zeile. Z3 über `state.told` ergänzt (in den Altläufen ohne told wirkungslos).',
        '- Zahlungen unter Kampf: das Münzangebot in den Ergebensbedingungen (`surrender`, coin give/drop) gilt in beiden Armen als bedingte Zahlung; eine Gruppenangabe `*(…)` nimmt auch die ganze Gegenseite (kein Einzelziel).',
        '- Anzeige: neue Empfänger (`{new: …}`) als Text.',
        ...(NEW === 'S3P' ? ['- Nachvergleich mit Gegenüber (Auftrag 15): Z1 vergleicht das genannte Gegenüber nur mit einer Zeile, die eine anwesende Person führt. Eine Zeile der Gilde oder des Tores (party "guild"/gate, keine Person) bedient, wer dort für sie steht; die erste Fassung lehnte deshalb 19 richtige Anmeldungen ab (Schreiberin statt "guild"). Modellantworten unverändert.'] : []));
    fs.writeFileSync(path.join(OUT, NAME + '.md'), L.join('\n') + '\n');
    console.log(L.join('\n'));
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
