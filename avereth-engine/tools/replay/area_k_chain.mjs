// Korrekturrunde 1 (K1-07, CLAUDE-ARCH-R06): die dauerhafte Gebietsreplay-Prüfung der 60 K-Fälle (Bericht Pakete 3/4,
// Anhang B, Klasse K; tests/replay/reference/arch5/notes_annexB.json). Die aktive Batch-Referenz spielt diese Fälle auf
// ihrem aufgezeichneten Vorzustand vor dem Gebietsmodell und verliert dort Abschluss, Auszahlung und XP; diese Prüfung
// hält sie dauerhaft fest.
//
// Jeder K-Fall gehört zu einem Paar aus Spielerzug und folgender Antwort. Das Paar läuft als Kette: der Spielerzug neu auf
// seinem aufgezeichneten Vorzustand, ins Gebietsmodell übertragen (tests/helpers/area_model.js areaChat, ADAPTED, nur
// Prüfung; kein Originalarchiv und kein Produktcode ändert sich), die Antwort auf dem eben neu geschriebenen Spielerrecord.
// Verglichen werden je Zug die Buchungen (Questfortschritt, READY, Abschluss, Auszahlung, XP, Stufen) und die
// Questauflösungen gegen feste Erwartungswerte aus ca87eeba – dem Stand vor dem Gebietsmodell, dort ohne Übertragung als
// dieselbe Kette gespielt: tests/replay/reference/arch5/area_k_chain.json. Der Test (tests/replay/area_k_chain.test.js)
// schreibt nie an diesen Werten; neu erzeugt werden sie nur hier und nur aus ca87eeba:
//
//   git archive ca87eeba avereth-engine | tar -x -C <ziel>
//   node tools/replay/area_k_chain.mjs --p2 <ziel>/avereth-engine --out tests/replay/reference/arch5/area_k_chain.json
//
// ca87eeba's replay.mjs kennt die Optionen only und convert noch nicht; das Werkzeug legt in den Export (nie ins
// Repository) eine Kopie, in der genau diese beiden Optionen wie im heutigen replay.mjs ergänzt sind, und spielt damit.
//
// Die fachlich akzeptierte Verschiebung (Anhang B, Markierung [K+A…]; Paket-5-Fix §13.4.2): bei ca87eeba wartete die
// Abgabe nach dem Weg zur Gilde als "conditional" und wurde mit der Antwort gebucht; jetzt kommt der Weg zu dem bekannten
// Ort mit dem Spielerzug an und die Abgabe wird dort gebucht. expectedNow verschiebt genau diese Buchungen in den
// Spielerzug (die Abgabe dann "resolved"); die Antwort bucht dann nichts mehr – eine zweite Auszahlung dort ist ein Fehler.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const REWARD = new Set(['coin.changed', 'transaction.completed', 'xp.changed', 'level.up']);

/** The K pairs of the notes: per player turn its reply (p + 1) and the K cases they carry, and whether a K case of the
 * pair is marked with the accepted shift ([K+A…]). */
export function kPairs(notes, runs) {
    const pairs = {};
    for (const [id, x] of Object.entries(notes)) {
        if (x?.klasse !== 'K') continue;
        const [label, k] = id.split('#');
        const run = runs.find((r) => r.source.label === label);
        if (!run) throw new Error(`${id}: run not in the corpus`);
        const i = Number(k);
        const p = run.chat[i]?.is_user ? i : i - 1;
        if (!run.chat[p]?.is_user || run.chat[p + 1]?.is_user) throw new Error(`${id}: not a player/reply pair`);
        const key = `${label}#${p}`;
        const pair = (pairs[key] ||= { label, p, r: p + 1, cases: [], shift: null });
        pair.cases.push(id);
        const tag = String(x.zeile || '').match(/\[(K\+A[^\]]*)\]/)?.[1];
        if (tag) pair.shift = tag;
    }
    return pairs;
}

/** The pairs played as chains with the replay module R and its engine E: the player turn on its recorded state as
 * convertPlayer(chat, i) gives it, the reply on that new player record. */
export async function chainPairs(R, E, runs, pairs, convertPlayer = (c) => c) {
    const out = {};
    for (const run of runs) {
        const label = run.source.label;
        const mine = Object.values(pairs).filter((x) => x.label === label);
        if (!mine.length) continue;
        const held = {};
        const a = await R.replayRun(E, run, { only: new Set(mine.map((x) => `${label}#${x.p}`)), convert: (c, i) => { const y = convertPlayer(c, i); held[i] = y; return y; } });
        const b = await R.replayRun(E, run, {
            only: new Set(mine.map((x) => `${label}#${x.r}`)),
            convert: (c, i) => {
                const y = convertPlayer(c, i - 1);
                const m = held[i - 1]?.[i - 1];
                if (!m?.extra?.avereth) throw new Error(`${label}#${i}: no new player record to answer`);
                y[i - 1] = m;
                return y;
            },
        });
        for (const x of mine) {
            const pc = a.cases[`${label}#${x.p}`], rc = b.cases[`${label}#${x.r}`];
            out[`${label}#${x.p}`] = { player: pc?.events || null, reply: rc?.events || null, errors: [pc?.error, rc?.error].filter(Boolean) };
        }
    }
    return out;
}

/** The bookings of one turn: the rewards in their order (gold, payment, XP, level, the completion they belong to), and
 * the other quest states and quest resolutions as a sorted list. */
export function bookingsOf(events) {
    const lohn = [], sonst = [];
    for (const e of events || []) {
        const d = e.d || {};
        if (e.t === 'coin.changed') lohn.push(`gold ${d.delta} (${d.why || ''})`);
        else if (e.t === 'transaction.completed') lohn.push(`zahlung ${d.from}->${d.to} ${d.gold} ${d.quest || d.for || ''} @${d.at || ''}`);
        else if (e.t === 'xp.changed') lohn.push(`xp ${d.amount} (${d.reason || ''})`);
        else if (e.t === 'level.up') lohn.push(`stufe ${d.level}`);
        else if (e.t === 'quest.status' && d.to === 'completed') lohn.push(`abschluss ${d.id} @${d.at || ''}`);
        else if (e.t === 'quest.status') sonst.push(`status ${d.id} ${d.from}->${d.to}`);
        else if (e.t === 'quest.ready') sonst.push(`ready ${d.id}`);
        else if (e.t === 'quest.progressed') sonst.push(`fortschritt ${d.id} ${d.count ?? ''}/${d.need ?? ''}`);
        else if (e.t === 'cmd.resolved' && /^quest\./.test(d.type)) sonst.push(`${d.type} ${d.status}${d.reason ? `/${d.reason}` : ''}`);
    }
    return { lohn, sonst: sonst.sort() };
}

/** What the current engine is to book for one pair of the expectations: ca87eeba's bookings, with the accepted shift
 * applied where the pair carries it (see above). */
export function expectedNow(pair) {
    if (!pair.verschiebung) return { spieler: pair.spieler, antwort: pair.antwort };
    const turnIn = (s) => (s === 'quest.turn_in conditional' ? 'quest.turn_in resolved' : s);
    return {
        spieler: { lohn: [...pair.spieler.lohn, ...pair.antwort.lohn], sonst: [...pair.spieler.sonst.map(turnIn), ...pair.antwort.sonst].sort() },
        antwort: { lohn: [], sonst: [] },
    };
}

/** The payouts of a pair by quest (a guild payment to the player): a quest paid twice is a double payment. */
export function payoutsByQuest(turns) {
    const n = {};
    for (const t of turns) for (const s of t.lohn) {
        const m = s.match(/^zahlung guild->pc \d+ (\S+)/);
        if (m) n[m[1]] = (n[m[1]] || 0) + 1;
    }
    return n;
}

/** Totals over all pairs, so that a shrinking coverage is seen. */
export function totalsOf(turns) {
    const t = { abschluesse: 0, auszahlungen: 0, gold: 0, xp: 0, ready: 0 };
    for (const x of turns) {
        for (const s of x.lohn) {
            if (s.startsWith('abschluss ')) t.abschluesse += 1;
            else if (s.startsWith('zahlung ')) t.auszahlungen += 1;
            else if (s.startsWith('gold ')) t.gold += Number(s.split(' ')[1]);
            else if (s.startsWith('xp ')) t.xp += Number(s.split(' ')[1]);
        }
        t.ready += x.sonst.filter((s) => s.startsWith('ready ')).length;
    }
    return t;
}

// ---- CLI: the expectations from an export of ca87eeba
const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (isMain) {
    const args = process.argv.slice(2);
    const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
    const p2root = opt('--p2'), outFile = opt('--out');
    if (!p2root || !outFile) { console.error('usage: --p2 <root of an export of ca87eeba> --out <file>'); process.exit(2); }
    const here = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
    const notes = JSON.parse(fs.readFileSync(path.join(here, 'tests/replay/reference/arch5/notes_annexB.json'), 'utf8'));
    // the copy of ca87eeba's replay.mjs with only/convert (exactly as replayRun has them today), in the export only
    const src = fs.readFileSync(path.join(p2root, 'tools/replay/replay.mjs'), 'utf8');
    const head = 'export async function replayRun(E, run) {', slice = '        const copy = chat.slice(0, i + 1);';
    if (src.split(head).length !== 2 || src.split(slice).length !== 2) throw new Error('not the replay.mjs of ca87eeba');
    const copyFile = path.join(p2root, 'tools/replay/replay_k1_chain.mjs');
    fs.writeFileSync(copyFile, src.replace(head, 'export async function replayRun(E, run, { only = null, convert = null } = {}) {')
        .replace(slice, `        if (only && !only.has(\`\${run.source.label}#\${i}\`)) continue;\n        const copy = convert ? convert(chat.slice(0, i + 1), i) : chat.slice(0, i + 1);`));
    const R2 = await import(pathToFileURL(copyFile).href);
    const E2 = await R2.engineAt(p2root);
    const runs = R2.loadCorpus(R2.DEFAULT_CORPUS, { gold: R2.goldEngine(E2.content) });
    const pairs = kPairs(notes, runs);
    const chains = await chainPairs(R2, E2, runs, pairs);
    const paare = {};
    for (const [id, x] of Object.entries(pairs)) {
        const c = chains[id];
        if (!c || c.errors.length || !c.player || !c.reply) throw new Error(`${id}: ca87eeba chain failed ${JSON.stringify(c?.errors)}`);
        const spieler = bookingsOf(c.player), antwort = bookingsOf(c.reply);
        // the shift is accepted only where ca87eeba let the turn-in wait and booked it with the reply
        if (x.shift && !(spieler.sonst.includes('quest.turn_in conditional') && antwort.lohn.length && !spieler.lohn.length)) throw new Error(`${id}: marked ${x.shift}, but ca87eeba did not book with the reply`);
        paare[id] = { faelle: x.cases, verschiebung: x.shift, spieler, antwort };
    }
    const all = Object.values(paare).flatMap((x) => [x.spieler, x.antwort]);
    const doc = {
        _beschreibung: 'K1-07: feste Erwartungswerte der K-Paare als Kette auf ca87eeba (tools/replay/area_k_chain.mjs; Prüfung: tests/replay/area_k_chain.test.js). Nur aus ca87eeba neu erzeugen, nie aus dem Arbeitsstand.',
        quelle: { commit: 'ca87eeba', werkzeug: 'node tools/replay/area_k_chain.mjs --p2 <Export von ca87eeba> --out tests/replay/reference/arch5/area_k_chain.json', notizen: 'tests/replay/reference/arch5/notes_annexB.json (klasse K)' },
        verschiebung: 'Anhang B [K+A…], Paket-5-Fix §13.4.2: ca87eeba ließ die Abgabe nach dem Weg zur Gilde warten (conditional) und buchte sie mit der Antwort; jetzt kommt der Weg mit dem Spielerzug an und die Abgabe wird dort gebucht – dieselben Buchungen, einen Zug früher, die Antwort bucht nichts mehr',
        k_faelle: Object.values(paare).reduce((n, x) => n + x.faelle.length, 0),
        summen: totalsOf(all),
        paare,
    };
    fs.writeFileSync(outFile, `${JSON.stringify(doc, null, 1)}\n`);
    fs.rmSync(copyFile);
    console.log(`${Object.keys(paare).length} pairs, ${doc.k_faelle} K cases, shifted ${Object.values(paare).filter((x) => x.verschiebung).length}, totals ${JSON.stringify(doc.summen)}`);
}
