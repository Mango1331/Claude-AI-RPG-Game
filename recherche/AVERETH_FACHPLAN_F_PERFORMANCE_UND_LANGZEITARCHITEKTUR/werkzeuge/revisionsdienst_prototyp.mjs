// Fachplan F · Prototyp F1 (außerhalb des Produktcodes): gemeinsamer inkrementeller Revisionsdienst.
// Je Nachricht zwei Fingerabdrücke mit genau dem Datenumfang der heutigen Ganzchat-Funktionen:
//   mech = Umfang von historyKey (src/v4/runtime.js:1049-1050)  ·  full = Umfang von actionPrefix (src/action_input.js:27-29)
// zwischengespeichert in einer WeakMap je Nachrichtenobjekt mit einem billigen Gültigkeitsschlüssel aus Identitäten
// (Text, Swipe-Index, Record-Objekt, Record-Revisionszähler, Eingabe-Record) und zu Präfix-Fingerabdrücken verkettet.
// Misst Kosten und vergleicht die Änderungserkennung mit den heutigen Funktionen für typische Mutationsklassen.
//   node revisionsdienst_prototyp.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { messageEvents, rec } = await imp('src/host.js');
const { actionPrefix, actionInputHash, actionInputOf } = await imp('src/action_input.js');
const { activeMessage } = await imp('src/v4/revisions.js');
const { hash32 } = await imp('src/util.js');

// reference: the product's historyKey is module-local; this is its expression verbatim (runtime.js:1050)
const historyKey = (chat, end) => hash32(JSON.stringify(chat.slice(0, end).filter((m) => activeMessage(m) && !m.avereth_unplayed).map((m) => [!!m.is_user, !!m.is_system, m.mes, messageEvents(m), rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))])));
const canonical = (x) => JSON.stringify(x, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));

const stats = { recomputed: 0 };
class Revisions {
    constructor() { this.cache = new WeakMap(); }
    // cheap validity key: identities and scalars only, no serialisation
    keyOf(m) { const r = m.extra?.avereth; return [m.mes, m.swipe_id ?? 0, !!m.is_user, !!m.is_system, !!m.avereth_inactive, !!m.avereth_unplayed, r, r?.rev ?? 0, m.extra?.avereth_action_input]; }
    digest(m) {
        const k = this.keyOf(m), c = this.cache.get(m);
        if (c && c.k.length === k.length && c.k.every((x, i) => x === k[i])) return c;
        stats.recomputed++;
        const mech = hash32(JSON.stringify([!!m.is_user, !!m.is_system, m.mes, messageEvents(m), rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))]));
        const full = hash32(canonical({ user: !!m.is_user, system: !!m.is_system, text: m.mes, swipe: m.swipe_id ?? 0, record: m.extra?.avereth }));
        const d = { k, mech, full };
        this.cache.set(m, d);
        return d;
    }
    // prefix fingerprint over the same message filter as today; a chain, so any change before `end` changes it
    prefix(chat, end, scope) {
        let h = 0x811c9dc5, n = 0;
        for (let i = 0; i < end; i++) {
            const m = chat[i];
            if (!activeMessage(m) || m.avereth_unplayed) continue;
            const d = parseInt(this.digest(m)[scope], 16); // hash32 liefert Hex-Text
            h = Math.imul(h ^ d, 0x01000193) >>> 0; h = Math.imul(h ^ (n++ & 0xffff), 0x01000193) >>> 0;
        }
        return h;
    }
    // full verify sweep: recompute every digest regardless of the cache and report cache entries that were stale
    verify(chat) {
        let stale = 0;
        for (const m of chat) {
            const c = this.cache.get(m); if (!c) continue;
            const mech = hash32(JSON.stringify([!!m.is_user, !!m.is_system, m.mes, messageEvents(m), rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))]));
            const full = hash32(canonical({ user: !!m.is_user, system: !!m.is_system, text: m.mes, swipe: m.swipe_id ?? 0, record: m.extra?.avereth }));
            if (mech !== c.mech || full !== c.full) { stale++; this.cache.delete(m); }
        }
        return stale;
    }
}
const t = (fn) => { const t0 = performance.now(); const r = fn(); return [r, +(performance.now() - t0).toFixed(2)]; };
const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const N = chat.length;
const R = new Revisions();
const out = { chat: path.basename(path.dirname(args.chat)) + '/' + path.basename(args.chat), messages: N, cost_ms: {}, mutations: [] };
// costs
out.cost_ms.historyKey_full = t(() => historyKey(chat, N))[1];
out.cost_ms.actionPrefix_full = t(() => actionPrefix(chat, N))[1];
stats.recomputed = 0;
out.cost_ms.service_first_build_both = t(() => { R.prefix(chat, N, 'mech'); return R.prefix(chat, N, 'full'); })[1];
out.recomputed_first = stats.recomputed;
stats.recomputed = 0;
out.cost_ms.service_query_unchanged = t(() => R.prefix(chat, N, 'mech'))[1];
out.recomputed_unchanged = stats.recomputed;
// append one player message and one reply: only two digests are new
chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: '*I look around.*', extra: {} });
chat.push({ name: 'Avereth', is_user: false, is_system: false, mes: 'Nothing moves.', extra: {}, swipes: ['Nothing moves.'], swipe_id: 0, swipe_info: [{ extra: {} }] });
stats.recomputed = 0;
out.cost_ms.service_after_append = t(() => R.prefix(chat, chat.length, 'full'))[1];
out.recomputed_after_append = stats.recomputed;
out.cost_ms.verify_sweep = t(() => R.verify(chat))[1];

// mutation classes: does the service detect what the full functions detect?
const end = () => chat.length;
const snap = () => ({ hk: historyKey(chat, end()), ap: actionPrefix(chat, end()), sm: R.prefix(chat, end(), 'mech'), sf: R.prefix(chat, end(), 'full') });
const idxReply = (from) => { for (let i = from; i > 0; i--) if (!chat[i].is_user && rec(chat[i])?.events?.length) return i; return -1; };
const cases = [
    ['Text einer alten Antwort geändert (Edit)', () => { const i = idxReply(Math.floor(N / 3)); chat[i] = { ...chat[i] }; chat[i].mes = chat[i].mes + ' '; }],
    ['Record über Schreibstelle ersetzt (setRec-artig, neues Objekt)', () => { const i = idxReply(Math.floor(N / 2)); const r = structuredClone(rec(chat[i])); r.extraction = { ...(r.extraction || {}), status: 'failed' }; chat[i].extra.avereth = r; }],
    ['Record in place geändert, Zähler erhöht', () => { const i = idxReply(Math.floor(N / 2) - 10); const r = rec(chat[i]); r.events = [...r.events, { t: 'fact.added', d: { probe: 1 } }]; r.rev = (r.rev || 0) + 1; }],
    ['Record in place geändert, OHNE Zähler (fremder Schreiber)', () => { const i = idxReply(Math.floor(N / 2) - 20); const r = rec(chat[i]); r.events.push({ t: 'fact.added', d: { probe: 2 } }); }],
    ['Anzeigefeld in place geändert, OHNE Zähler (nur full-Umfang)', () => { const i = idxReply(Math.floor(N / 2) - 30); const r = rec(chat[i]); r.hud = (r.hud || '') + ' '; }],
    ['Swipe-Wechsel (ST ersetzt mes und extra)', () => { const i = idxReply(Math.floor(N / 4)); chat[i].mes = chat[i].mes + ' (alt)'; chat[i].extra = structuredClone(chat[i].extra); chat[i].swipe_id = (chat[i].swipe_id ?? 0) + 1; }],
    ['Nachricht gelöscht', () => { chat.splice(Math.floor(N / 5), 1); }],
    ['Chat gewechselt (andere Objekte, gleicher Inhalt)', () => { const copy = structuredClone(chat); chat.length = 0; chat.push(...copy); }],
];
for (const [name, mutate] of cases) {
    const before = snap();
    mutate();
    const after = snap();
    const row = { fall: name, historyKey_erkennt: before.hk !== after.hk, actionPrefix_erkennt: before.ap !== after.ap, dienst_mech_erkennt: before.sm !== after.sm, dienst_full_erkennt: before.sf !== after.sf };
    row.verify_findet_veraltete = R.verify(chat);
    row.nach_verify_mech = before.sm !== R.prefix(chat, end(), 'mech');
    row.nach_verify_full = before.sf !== R.prefix(chat, end(), 'full');
    out.mutations.push(row);
}
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, mutations: undefined }));
for (const r of out.mutations) console.log(JSON.stringify(r));
