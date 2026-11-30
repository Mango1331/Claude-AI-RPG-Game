// Forschung F · HYPOTHETISCHE Zusatzlast der bestätigten, aber NICHT implementierten Fachpläne B, C, D, E und G.
// Keine Produktmechanik: ein Modell, das aus einer gemessenen synthetischen Kampagne (Zählwerte des gefalteten Zustands
// und des Eventlogs) abschätzt, wie viel Zustand, Eventlog und Promptlänge die Pläne bei gleicher Spielweise hinzufügen
// würden. Datensatzgrößen = minifizierte JSON-Beispiele der Fachpläne; Raten = dokumentierte Annahmen unten.
//   node hypothese_bg.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const { foldChat, messageEvents } = await import(path.join(ENGINE, 'src/host.js'));
const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const s = foldChat(chat).state;
const ev = chat.flatMap((m) => messageEvents(m));
const count = (t) => ev.filter((e) => e.t === t).length;

// measured drivers of this campaign
const D = {
    turns: s.turn, npcs: Object.values(s.entities).filter((e) => e.kind === 'npc').length,
    encounters: count('encounter.ended'), board_reads: ev.filter((e) => e.t === 'quest.created').length, completed: Object.values(s.quests).filter((q) => q.status === 'completed').length,
    talk_turns: chat.filter((m) => m.is_user && /\bask\b|introduce|talk/i.test(m.mes)).length, trade_turns: chat.filter((m) => m.is_user && /for sale|I'll take|worth/i.test(m.mes)).length,
    realms: new Set(Object.values(s.places || {}).filter((p) => p.known !== 'unknown').map((p) => p.realm || p.parent).filter((x) => /^realm\./.test(x || ''))).size || 1,
    places: Object.values(s.places || {}).filter((p) => p.known !== 'unknown').length,
};
// record templates (bytes of the plans' own JSON examples, minified) and rates (assumptions; the plans name no rates)
const R = [
    // plan, structure, bytes per record, events per record (bytes), count from drivers, cap
    ['C', 'fight-Erinnerung je Kampf (memory.recorded.fight)', 260, 0, D.encounters, 'keine'],
    ['C', 'Haltungsnotiz regard (≤1 je Holder und Antwort, „real selten“: Annahme 5 % der Gesprächszüge)', 318, 0, Math.round(0.05 * D.talk_turns), 'keine'],
    ['C', 'Absicht thread kind plan („wenige“: Annahme 1 je 20 Gesprächszüge)', 358, 0, Math.round(D.talk_turns / 20), 'keine (Ablauf bleibt Historie)'],
    ['C', 'social.since / spans (abgeleitet, je NPC)', 60, 0, D.npcs, 'abgeleitet'],
    ['B', 'Hinweisversion je angebotener Identität (Form offen)', 80, 0, D.npcs + D.places, 'nicht spezifiziert'],
    ['B', 's.hint_recent (8 Schlüssel) + pulse.recent (4)', 8 * 60, 0, 1, '8 / 4'],
    ['D', 'Vertrag v2 statt heutigem Auftrag (Mehrbytes je Angebot, Annahme +40 %)', 380, 0, D.board_reads, 'keine Bereinigung'],
    ['D', 'Questanker je Vertrag (2 × anchor.established/bound)', 2 * 400, 2 * 215, D.board_reads, 'keine'],
    ['D/E/G', 'Tatenbuch career.deeds (Annahme: je abgeschlossenem Auftrag + je 10 Kämpfe)', 390, 120, D.completed + Math.round(D.encounters / 10), 'einmal je Schlüssel'],
    ['G', 'Weltanker bei erstem Kontakt (2–4 Stätten, 2–3 Individuen, 1 Meister, 0–1 Händler je Startreich: 8)', 1216, 150, 8 * D.realms, 'nur berührte Anker'],
    ['G', 'Anfertigungen s.commissions (Annahme: 1 je 25 Handelszüge)', 357, 200, Math.round(D.trade_turns / 25), 'keine'],
    ['E/G', 'Unikat-/Herkunftsmerkmal an Gegenständen (Annahme: 1 je 20 Kämpfe)', 378, 0, Math.round(D.encounters / 20), 'Inhalt begrenzt'],
];
const rows = R.map(([plan, what, bytes, evBytes, n, cap]) => ({ plan, what, n, state_bytes: bytes * n, event_bytes: (bytes + evBytes) * n, cap }));
const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
// fold cost of the extra events at the measured µs per event of this chat
const t0 = performance.now(); foldChat(chat); const foldMs = performance.now() - t0;
const usPerEvent = 1000 * foldMs / Math.max(1, ev.length);
const extraEvents = rows.reduce((a, r) => a + r.n, 0);
const out = {
    chat: path.basename(args.chat), messages: chat.length, drivers: D,
    measured: { state_bytes: JSON.stringify(s).length, events: ev.length, event_bytes: JSON.stringify(ev).length, fold_ms: +foldMs.toFixed(1) },
    hypothetical: { rows, state_bytes: sum('state_bytes'), event_bytes: sum('event_bytes'), extra_events: extraEvents, extra_fold_ms_est: +(extraEvents * usPerEvent / 1000).toFixed(2) },
    // per-turn prompt additions with the plans' own caps (tokens; occasion lines, not mandatory sections)
    prompt_tokens_per_turn: { narrator: '0 bis ca. +200 (B-Hinweis 35–50, C-Karte +20–40 je Karte mit Notiz, C-Absicht +25, D +30–80 je aktivem v2-Vertrag, G-Anlasszeile 30–55)', extractor: '0 bis ca. +160 (C +60 bei Personen mit Geschichte, D ANCHORS HERE +20–60, G +20–40)', planner: '±0 (optionale Befehle commission.collect, goal.set, quest.turn_in.partial)', board: '+500–800 einmalig je Brettgenerierung (D1a)' },
};
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
