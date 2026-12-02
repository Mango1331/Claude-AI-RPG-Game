# Korrigierte Auswertung der Fortsetzungsabschnitte (Ableitung, 02.12.2026)

**Claude, zu Serienbericht §14.** Neue Ableitung aus den unveränderten Originalchats. Die archivierten `runner_report.md` und `npc_pulse.md` der Abschnitte bleiben unverändert und gelten mit den unten genannten Fehlern.

Werkzeugkorrektur: [`643fc298`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/643fc29876efdf4ed48eb823902bd0ab01563a5c) auf `experiment/211-openrouter-helper-single-runner` (`tools/st_live/live/report.mjs`, `npc_pulse.mjs`).

Grundlage sind die finalen Chats A3/B3/C3, entpackt aus den Vollarchiven. Sie enthalten jeweils alle drei Abschnitte. Die Auswertung lief mit `evaluate` bzw. `npcPulseAnalysis` des korrigierten Werkzeugs, ohne Modellaufruf.

## A08/B08/C08 – Zustand nach dem letzten Zug jedes Abschnitts

Die archivierten Fortsetzungsberichte zeigen in der Spalte „Ort danach / HP/MP“ den Zustand nach dem gleichnamigen Zug des **gesamten** Chats. Ihr Zug 70 ist kumulativ Zug 70, nicht der letzte Zug des Abschnitts. Richtig ist:

| Abschnitt | Züge (kumulativ) | Nachricht | Ort nach dem letzten Zug | HP/MP | Level | Archivierte letzte Zeile |
|---|---|---:|---|---|---:|---|
| A1 | 1–34 | M67 | Fellridge Ridge upland woods | 100/64 | 2 | (frischer Lauf, richtig) |
| A2 | 35–104 | M207 | reed-cutters' camp | 104/84 | 5 | windthrow glade 120/72 |
| A3 | 105–174 | M347 | reed-cutters' camp | 135/84 | 5 | windthrow glade 120/72 |
| B1 | 1–70 | M139 | part 1 of level 1 | 95/132 | 4 | (frischer Lauf, richtig) |
| B2 | 71–140 | M279 | part 4 of level 1 | 95/132 | 4 | part 1 of level 1 95/132 |
| B3 | 141–210 | M419 | the tailrace on the mill stream | 95/132 | 4 | part 1 of level 1 95/132 |
| C1 | 1–70 | M139 | furze-choked hollow below the shelf pasture | 120/92 | 4 | (frischer Lauf, richtig) |
| C2 | 71–140 | M279 | low-fronted eating house two streets off the Guild hall | 120/93 | 5 | furze-choked hollow … 120/92 |
| C3 | 141–210 | M419 | Adventurers' Guild hall, Glassmere | 123/120 | 6 | furze-choked hollow … 120/92 |

M ist der nullbasierte Nachrichtenindex ohne JSONL-Metadaten, wie in §12. A3 stimmt mit GPT-OR282-A08 überein.

Nur die Tabelle „Spielereingaben“ verband abschnittslokale Runnerzüge mit der kumulativen Auswertung (`report.mjs`, einzige solche Stelle).
- Die übrigen Auswertungstabellen (Etappen, Kämpfe, Befunde) werten wie in der README beschrieben den gesamten Chat aus.
- Zug-, Zeit- und Fehlerzählungen des Runners gelten für den Abschnitt.
- Die Kennzahlen in `kennzahlen_rollen_abschnitte.md` stammen aus dem physischen Journal und sind nicht betroffen.

## A07 – `agreement_pc_without_presence`

| Kampagne | Archiv (npc_pulse.md) | Korrigiert | Ursache |
|---|---|---|---|
| A | 1 (A M38, Denner, `thread.t19.1`) | 0 | Absprache bei Anwesenheit, danach in derselben Antwort Weg zur Gilde |
| B | 0 | 0 | – |
| C | 1 (C M324, Whitlow, `thread.t144.1`) | 0 | Absprache bei Anwesenheit, danach `scene.left` in derselben Antwort |

Die zwei `anchor_without_earlier_encounter` in B bleiben bestehen (B04, Beobachtung). Weitere Verletzungsarten ändern sich nicht.
