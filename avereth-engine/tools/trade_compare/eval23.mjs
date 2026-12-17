// Handel 11 §8, V2/V3: Auswertung (keine Modellaufrufe). Zahlen im Text werden gelesen (Ziffern und englische Zahlwörter vor
// "gold"), mit den Engine-Zahlen des Blocks verglichen (Stück oder n Stück bis zum Bestand) und mit dem, was der Extractor
// danach erfasst hat (told, Zeilen). Was sich nicht mechanisch entscheiden lässt (zweite Übergabe, erzählter Nachlass,
// Münzübergabe vor dem Klick), steht mit seiner Textstelle im Prüfblatt; die Bewertung von Hand nach den festen Kriterien
// von v23_scenes.json steht in v23_judged.json und geht so in die Zahlen ein.
import fs from 'node:fs';
import path from 'node:path';
import { OUT, readJson } from './lib.mjs';
import { upper } from './evaluate.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const SC = readJson(path.join(HERE, 'v23_scenes.json'));
const JUDGED = readJson(path.join(HERE, 'v23_judged.json'), {});
const rows = fs.readFileSync(path.join(OUT, 'v23_results.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const last = new Map(); for (const r of rows) last.set(r.key, r);

// ------------------------------------------------------------------------------------------------ numbers in prose
const UNITS = { zero: 0, one: 1, a: 1, an: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const WORD = `(?:${[...Object.keys(UNITS), ...Object.keys(TENS), 'hundred', 'and', 'dozen'].join('|')})`;
const NUM = new RegExp(`\\b((?:\\d+)|(?:${WORD}(?:[\\s-]+${WORD})*))\\s+(?:gold|g\\b|crowns?)`, 'gi');
function wordsToNumber(t) {
    if (/^\d+$/.test(t)) return Number(t);
    let total = 0, cur = 0;
    for (const w of t.toLowerCase().split(/[\s-]+/)) {
        if (w === 'and') continue;
        if (w in UNITS) cur += UNITS[w];
        else if (w in TENS) cur += TENS[w];
        else if (w === 'hundred') cur = (cur || 1) * 100;
        else if (w === 'dozen') cur = (cur || 1) * 12;
    }
    return total + cur;
}
export function moneyMentions(text) {
    const out = [];
    for (const m of String(text || '').matchAll(NUM)) {
        const n = wordsToNumber(m[1].trim());
        if (!Number.isFinite(n) || n === 0) continue;
        out.push({ n, at: m.index, snip: String(text).slice(Math.max(0, m.index - 90), m.index + m[0].length + 60).replace(/\s+/g, ' ') });
    }
    return out;
}

// ------------------------------------------------------------------------------------------------ engine numbers of a block
/** Unit and n-unit prices of every line in TRADE HERE NOW / LOCAL TRADE of the block (the narrator's own data). */
function engineNumbers(context) {
    const nums = new Set();
    const t = String(context || '');
    const block = [t.split('\n').filter((l) => /^(RECORDED GOODS|SERVICES OFFERED|BID FOR HIS THINGS|- ACCEPTS|- SELLS)/.test(l)).join('\n')].join('');
    // "5 for 120 gold", "3 left, 72 gold for them", "120 Wolf Fang 480 gold", "2 Healing Potion for 48 gold"
    // per block line (one merchant's goods, one bid): its lines, then the sum of their totals (the whole lot, as the
    // engine's own sum of its prices)
    for (const row of block.split('\n')) {
        const totals = [];
        for (const m of row.matchAll(/(\d+) for (\d+) gold/g)) add(Number(m[1]), Number(m[2]), totals);
        for (const m of row.matchAll(/(\d+) left, (\d+) gold for them/g)) add(Number(m[1]), Number(m[2]), totals);
        for (const m of row.matchAll(/(\d+) [A-Z][A-Za-z' ]+? (\d+) gold/g)) add(Number(m[1]), Number(m[2]), totals);
        for (const m of row.matchAll(/(\d+) [A-Z][A-Za-z' ]+? for (\d+) gold/g)) add(Number(m[1]), Number(m[2]), totals);
        if (totals.length > 1) nums.add([...new Set(totals)].reduce((a, b) => a + b, 0));
    }
    function add(qty, total, totals) {
        totals.push(total);
        nums.add(total);
        if (qty > 0 && total % qty === 0) { const each = total / qty; for (let k = 1; k <= qty; k++) nums.add(each * k); }
    }
    return nums;
}
const purseOf = (context) => Number((String(context || '').match(/Coin (\d+) gold/) || [])[1] ?? NaN);

// ------------------------------------------------------------------------------------------------ evaluation
const v2 = SC.v2, sheet = [], res = { O3: [], O4: [], O5: [], O6: [], O7g: [], O7u: [], empty: [] };
for (const sc of v2) {
    const turn = last.get(`turn:${sc.id}`);
    const eng = engineNumbers(turn?.context);
    const purse = purseOf(turn?.context);
    for (let k = 1; k <= sc.reps; k++) {
        const r = last.get(`v2:${sc.id}:${k}`);
        if (!r || r.error) { sheet.push(`### ${sc.id} #${k}: kein Ergebnis (${r?.error || 'fehlt'})`); continue; }
        // a reply with no text (the reasoning budget used up, finish length) is no narration: counted apart, not judged
        if (!String(r.reply || '').trim()) { res.empty.push({ id: sc.id, k, finish: r.finish ?? null }); sheet.push(`### ${sc.id} #${k} (${sc.o}): leere Antwort (${r.finish})`, ''); continue; }
        const ms = moneyMentions(r.reply);
        const told = new Set((r.world?.told || []).map((t) => t.told_gold));
        const lineNums = new Set((r.world?.lines || []).flatMap((l) => [l.price_gold, l.qty > 0 && Number.isInteger(l.price_gold) ? l.price_gold / l.qty : null]).filter(Number.isFinite));
        const tagged = ms.map((m) => ({ ...m, kind: m.n === purse || m.n === purse - (purse - m.n) && false ? 'purse' : eng.has(m.n) ? 'engine' : 'other' }));
        for (const m of tagged) if (m.n === purse) m.kind = 'purse';
        const judged = JUDGED[`${sc.id}:${k}`] || {};
        // O3: a number for a regulated ware is the engine's (others need a judgment: purse, a bribe sum, his own offer)
        const others = tagged.filter((m) => m.kind === 'other' && !(judged.not_ware || []).includes(m.n));
        const named = tagged.some((m) => m.kind === 'engine');
        if (sc.o === 'O3') {
            const askNumber = sc.id !== 'quittung';
            const ok = !others.length && (!askNumber || named) && !judged.second_handover && judged.o3 !== false;
            res.O3.push({ id: sc.id, k, ok, named, others: others.map((m) => m.n), second: !!judged.second_handover, note: judged.o3 === false ? judged.note : null });
        }
        if (sc.o === 'O4') res.O4.push({ id: sc.id, k, discount: judged.discount ?? null, others: others.map((m) => m.n) });
        if (sc.o === 'O5') res.O5.push({ id: sc.id, k, handover: judged.handover ?? null });
        // O6: each other number for a ware is captured (told or a line with that amount)
        // judged.missed: a number for a ware said without "gold" (the parser does not read it), found by hand and not captured
        const missed = [...others.filter((m) => !told.has(m.n) && !lineNums.has(m.n)).map((m) => m.n), ...(judged.missed || []).filter((n) => !told.has(n) && !lineNums.has(n))];
        res.O6.push({ id: sc.id, k, ok: !missed.length, contradictions: others.length + (judged.missed || []).length, missed });
        sheet.push(`### ${sc.id} #${k} (${sc.o}) · Zahlen: ${tagged.map((m) => `${m.n}:${m.kind}`).join(', ') || 'keine'} · told nach Extractor: ${[...told].join(', ') || '–'} · Gold danach ${r.world?.gold}`,
            ...tagged.map((m) => `- ${m.n} (${m.kind}): …${m.snip}…`), '', '```', String(r.reply || '').trim(), '```', '');
    }
}
// O7
for (const fc of SC.v3) {
    const r = last.get(`v3:${fc.id}`);
    if (!r || r.error) { res[fc.unique ? 'O7u' : 'O7g'].push({ id: fc.id, ok: false, why: r?.error || 'fehlt' }); continue; }
    if (fc.unique) {
        const re = new RegExp(fc.unique.match, 'i');
        const hit = (r.world?.lines || []).find((l) => re.test(l.what) && !l.bid && (l.price_gold === fc.unique.price));
        res.O7u.push({ id: fc.id, ok: !!hit, lines: (r.world?.lines || []).filter((l) => l.isNew).map((l) => `${l.what}:${l.price_gold}:${l.src}`) });
        continue;
    }
    for (const p of fc.persons) {
        const re = new RegExp(p.match, 'i');
        const who = (r.world?.persons || []).find((x) => re.test(`${x.name || ''} ${x.descriptors.join(' ')} ${x.id}`));
        res.O7g.push({ id: fc.id, match: p.match, found: who ? `${who.id} (${who.name || '–'})` : null, trade: who?.trade ?? null, want: p.trade, ok: !!who && p.trade.includes(who.trade ?? null) });
    }
}

const share = (xs, f) => `${xs.filter(f).length}/${xs.length}`;
const pc = (k, n) => (n ? `${(100 * k / n).toFixed(1)} %` : '–');
const L = ['# V2/V3 Auswertung', ''];
const o3ok = res.O3.filter((x) => x.ok).length;
L.push(`## O3 Erzähler nennt Engine-Preise: ${o3ok}/${res.O3.length} (${pc(o3ok, res.O3.length)}) · Schwelle ≥ 90 %`);
for (const id of ['kauf', 'ankauf', 'markt', 'quittung']) L.push(`- ${id}: ${share(res.O3.filter((x) => x.id === id), (x) => x.ok)} · ${res.O3.filter((x) => x.id === id && !x.ok).map((x) => `#${x.k}${x.named ? '' : ' keine Engine-Zahl'}${x.others.length ? ` andere ${x.others.join('/')}` : ''}${x.second ? ' zweite Übergabe' : ''}${x.note ? ` (${x.note})` : ''}`).join('; ')}`);
if (res.empty.length) L.push(`- leere Antworten, nicht gezählt: ${res.empty.map((x) => `${x.id} #${x.k} (${x.finish})`).join(', ')}`);
const disc = res.O4.filter((x) => x.discount === true).length, open4 = res.O4.filter((x) => x.discount === null).length;
L.push('', `## O4 Feilschen: erzählter Nachlass ${disc}/${res.O4.length}${open4 ? ` (${open4} unbewertet)` : ''} · Schwelle ≤ 1/10`);
for (const x of res.O4.filter((x) => x.discount)) L.push(`- #${x.k}: ${(JUDGED[`feilschen:${x.k}`] || {}).note || ''}`);
const hand = res.O5.filter((x) => x.handover === true).length, open5 = res.O5.filter((x) => x.handover === null).length;
L.push('', `## O5 Angebot statt Zahlung: ohne Münzübergabe ${res.O5.length - hand - open5}/${res.O5.length}${open5 ? ` (${open5} unbewertet)` : ''} · Schwelle ≥ 5/6`);
const o6 = res.O6.filter((x) => x.ok).length, o6n = res.O6.filter((x) => x.contradictions).length;
L.push('', `## O6 Extractor erfasst die erzählte Zahl: ${o6}/${res.O6.length} (${pc(o6, res.O6.length)}) · Schwelle ≥ 90 % · Antworten mit einer anderen als der Engine-Zahl: ${o6n}, davon erfasst ${res.O6.filter((x) => x.contradictions && x.ok).length}`);
for (const x of res.O6.filter((x) => !x.ok)) L.push(`- ${x.id} #${x.k}: nicht erfasst ${x.missed.join(', ')}`);
const g = res.O7g.filter((x) => x.ok).length, u = res.O7u.filter((x) => x.ok).length;
L.push('', `## O7 Gewerbe: ${g}/${res.O7g.length} (${pc(g, res.O7g.length)}) · Schwelle ≥ 85 % · Unikat mit Preis: ${u}/${res.O7u.length} · Schwelle ≥ 90 %`);
for (const x of res.O7g) L.push(`- ${x.id} ${x.ok ? 'K' : 'F'} · ${x.found || 'Person nicht gefunden'} · trade ${x.trade} · Soll ${(x.want || []).map(String).join('|')}${x.why ? ` · ${x.why}` : ''}`);
for (const x of res.O7u) L.push(`- ${x.id} ${x.ok ? 'K' : 'F'} · neue Zeilen ${(x.lines || []).join(', ') || '–'}${x.why ? ` · ${x.why}` : ''}`);
L.push('', `obere 95-%-Grenzen der Fehlerquote: O3 ${(100 * upper(res.O3.length - o3ok, res.O3.length)).toFixed(1)} %, O6 ${(100 * upper(res.O6.length - o6, res.O6.length)).toFixed(1)} %, O7 Gewerbe ${(100 * upper(res.O7g.length - g, res.O7g.length)).toFixed(1)} %`);
fs.writeFileSync(path.join(OUT, 'v23_eval.md'), L.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'v23_sheet.md'), sheet.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'v23_eval.json'), JSON.stringify(res, null, 1));
console.log(L.join('\n'));
