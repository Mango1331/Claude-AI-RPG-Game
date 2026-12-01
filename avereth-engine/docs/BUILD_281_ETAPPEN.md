# Build .281 – Etappenprotokoll

Auftrag: [`recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) (main `84748956`).
Ausgangsbasis: `502b4c76` (4.3.0-c.6.6.280), Branch `experiment/211-openrouter-helper-single-runner`.
Zielbuild: 4.3.0-c.6.6.281 (Version und Vertragsrevision erst in Etappe 14).

**Zwischenpushes sind Sicherungen, keine installierbare Freigabe.** Bei Wiederaufnahme nach Sitzungswechsel: erste offene Etappe aus der Statustabelle und der Commitkette (`.281 Etappe N: …`) bestimmen, vom letzten verifizierten Etappencommit fortsetzen, nicht auf `502b4c76` zurücksetzen.

## Status

| Etappe | Inhalt | Status | Commit |
|---|---|---|---|
| 0 | Übernahme, Befundmatrix, F-M0 (offline, Teil) | abgeschlossen | dieser Commit |
| 1 | Integritätsbasis F0, F4a, T6 | offen (nächste) | |
| 2 | Reise: eine autoritative Etappe | offen | |
| 3 | Dungeon-Lebenszyklus, Räumungsaufträge | offen | |
| 4 | Evidenz, Party, Kampfauswahl | offen | |
| 5 | Handel, Besitz, Benutzen | offen | |
| 6 | Ausrüstungsprofil, E1 | offen | |
| 7 | Lernen, Attributverteilung | offen | |
| 8 | F5a Kontextarchitektur | offen | |
| 9 | F5b Auflösung, gestufte Verzeichnisse | offen | |
| GR1 | Gegenreview 1 | offen | |
| 10 | B Paket 2, Hinweisplatz | offen | |
| 11 | C-1, C-2, C-3 (3.1–3.3) | offen | |
| 12 | Ankerkern G-M0, D1a, I-P0 | offen | |
| 13 | Siedlungseigenart G-K2/I-P3 | offen | |
| GR2 | Gegenreview 2 | offen | |
| 14 | Abschluss | offen | |

## Vertragsversionen (je höchstens einmal anheben)

| Vertrag | Ausgang | aktuell | angehoben in |
|---|---|---|---|
| Extractor | extract-5.30 | extract-5.30 | – |
| Delta | delta-1.19 | delta-1.19 | – |
| Kommandos | cmd-1.9 | cmd-1.9 | – |
| Brett | board-5.5 | board-5.5 | – |
| Planner | plan-c0.2 | plan-c0.2 | – |
| Narrator (inhaltlich genau einmal, Etappe 11) | Revision .280 | unverändert | – |

## Schalter (Standard an)

| Schalter | Etappe | Standard | Wirkung |
|---|---|---|---|
| – | | | |

## Reviewtore

| Tor | Status |
|---|---|
| Gegenreview 1 (nach Etappe 9) | offen |
| Gegenreview 2 (nach Etappe 13) | offen |

---

## Etappe 0 – Übernahme, Reproduktion, Basismessung (keine Produktänderung)

**Versionen im Produkt bestätigt (`502b4c76`):** `ENGINE_VERSION` 4.3.0-c.6.6.280 (`src/util.js:6`), Narrator-Revisionszeile .280 (`src/util.js:9`), `extract-5.30` (`src/v4/extract.js:40`), `delta-1.19` (`content/deltas.json:2`), `cmd-1.9` (`content/commands.json:2`), `board-5.5` (`src/v4/guild.js:23`), `plan-c0.2` (`src/v4/planner.js:45`); Manifest und `package.json` 4.3.0-c.6.6.280. Remote-HEAD des Entwicklungsbranches bei Übernahme `502b4c76`.

**Befund-/Ursachenmatrix.** Drei lesende Analysen am festen Stand `502b4c76` (vorhandene Probenausgaben wiederverwendet, nur wenige Kurzproben für ungeklärte Grundlagen). Vollständige Zeilen mit Datei:Zeile, Beleg, Ursache und Umsetzungshinweisen:
[`build281/e0_matrix_gpt280_fable279.json`](build281/e0_matrix_gpt280_fable279.json) ·
[`build281/e0_matrix_dungeonreview.json`](build281/e0_matrix_dungeonreview.json) ·
[`build281/e0_matrix_wirtschaftsreview.json`](build281/e0_matrix_wirtschaftsreview.json).

| Quelle | Befund | Etappe | Status am Ausgangsstand | Ursache (Schlüssel) |
|---|---|---|---|---|
| GPT-Diffreview .280 | GPT-280-01 | 2 | statisch belegt | REISE_ETAPPE |
| | GPT-280-02 | 2 | bestätigt (Kurzprobe) | REISE_HALTBESTAETIGUNG |
| | GPT-280-03 | 4 | bestätigt (Kurzprobe) | NAMEN_EMPFAENGER |
| | GPT-280-04 | 4 | bestätigt (Kurzprobe) | EVIDENZ_SAID_INHALT |
| | GPT-280-05 | 4 | statisch belegt | KAMPF_BANDBINDUNG |
| | GPT-280-06 | 4 | statisch belegt | TAKTIK_FUEHRUNG_JE_BEGLEITER |
| | GPT-280-07 | 4 | bestätigt (Kurzprobe) | ANTEIL_EINORDNUNG |
| Fable .279 | V1 Wache/Unterstand (p8_words) | 4 | bestätigt (vorhandene Probe, rot am Ausgangsstand) | PROSA_WORTMUSTER_PAUSE |
| | W1 | 4 | statisch belegt | SPRECHER_ZWEIFACH |
| | W3 | 4 | statisch belegt | ANTEIL_EINORDNUNG |
| | W7 | 2 | statisch belegt | REISE_ETAPPE |
| | V6, W14 | 8 | statisch belegt | KONTEXT_PERSONENAUSWAHL |
| | F12 | 11 | bestätigt (vorhandene Probe) | TREFFPUNKT_WORTLISTE |
| | FV3, U2–U6, W13 | zurückgestellt | – | – |
| Dungeonreview | B1, V5 | 3 | bestätigt (Kurzprobe) | roster |
| | B2, R8 | 3 | bestätigt (Kurzprobe) / statisch | reset_ablauf |
| | B3, V2 | 3 | statisch belegt | wegreihenfolge |
| | B4 | 3 | bestätigt (Kurzprobe, >24 Clears) | gutschrift_log |
| | B5 | 3 | statisch belegt | etageninstanz |
| | B6, V4 | 3 | bestätigt (vorhandene Probe) / statisch | angebot_wege |
| | R7 | 3 | statisch belegt | party_trennung |
| | R1, R2, R5, V3 | 12 | statisch belegt | brett_wissen, status_uebergang, reset_objekte, textfelder |
| | R3 | 6 (W3-a) | statisch belegt | brett_kalibrierung |
| | GPT-DQ-07 | 8/9 | statisch belegt | kontext_pflicht |
| | R4, R6, R9, V1 | Beobachtung | – | – |
| Wirtschaftsreview | B1, B13, B15, S2 | 5 | bestätigt (Probe/Kurzprobe), S2 statisch | TAKE_USE_BINDUNG |
| | B2, S5 | 5 | bestätigt (Kurzprobe), S5 statisch | MUENZLESER_MEHRFACH |
| | B3, B4, B5, B16, S4, U6 (Geschenkteil) | 5 | bestätigt (Probe), S4 statisch | ANGEBOT_ALS_EINHEIT |
| | B6, B8 | 5 | bestätigt (vorhandene Probe) | ZWEI_GEGENSTANDSMODELLE |
| | U1, U2, U3 (nur gleicher Pfad), S1, S6 | 5 | bestätigt (Probe), S6 statisch | WORTMUSTER_STATT_FELD |
| | U4 | 5 | bestätigt (vorhandene Probe) | PREISGRENZE_EVIDENZ |
| | I2 | 5 | bestätigt (vorhandene Probe) | BEGLEITERBOERSE |
| | B7, I1 (nur protokollieren), I3, I5, S3 | 6 | bestätigt (Probe), S3 statisch | PROFILPFAD_VERSTREUT |
| | B9, B10, B11, S8 | 7 | bestätigt (Probe/Kurzprobe), S8 statisch | LERNPFAD_FORM_UND_BINDUNG |
| | B12 | 7 | bestätigt (vorhandene Probe) | ASSIGN_OHNE_KAMPFGRENZE |
| | T6 | 1 | statisch belegt (Revisionsprobe in Etappe 1) | FOLD_ABSOLUTWERT |
| | U5 | 9 | bestätigt (vorhandene Probe) | OBJEKTIDENTITAET_STAPEL |
| | U7 | bleibt (ENT-368) | – | – |
| | B14, I4, I6, S7, T5, T7, T8 | zurückgestellt/Beobachtung | – | – |

Kurzproben der Analysen (nicht ins Produkt übernommen): Dungeon `p_flucht_reset` (Überlebende/Reset), `p_flucht_ref_hilfe`, `p_gutschrift_24` (Gutschrift nach mehr als 24 späteren Clears); GPT-280-02/-03/-04/-07 je eine Kurzprobe. Statisch belegte Zeilen sind keine ausgeführte Reproduktion.

**Kontext-Basismessung F-M0 (Offline-Teil, auf Nutzeranweisung begrenzt).** Die synthetischen Langläufe wurden nach Nutzeranweisung vom 01.12.2026 abgebrochen; es werden keine weiteren Langläufe, Messwerkzeuge oder Testinfrastrukturen erstellt. Verwendet werden die vorhandenen Messungen aus Fachplan F (Basis .279, `recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/rohdaten/basis279/`) und die bis zum Abbruch fertigen Teilmessungen am Ausgangsstand ([`build281/e0_fm0_rohdaten/`](build281/e0_fm0_rohdaten/), Aufrufe in `F_M0_aufrufe.sh`):

| Messung | Ergebnis | Datei |
|---|---|---|
| Erzählerblock .279 gegen .280, Budget 1.400, 1.070 Züge (`tools/context_measure.mjs`) | identisch: Mittel 1.567 Tokens, Δ 0 in allen Klassen (Kampf, Gespräch, Begleiter, sonstige); gleiche Entfälle (lore 828, relevant 830, settlement 201, present 186, dungeon 125, goals 111 …) | `context_measure_279f_280_summary.json` |
| Abschnittsbelegung mit großem Budget, je 30 Züge aus vier 1.000er-Läufen (`f5_bigbudget`) | `relevant` ~1.280, `lore` 345–424, `present` 152–474, `party` 108–165, `npc_continuity` 122–169 Tokens; `private_recall` nie belegt | `f5_bigbudget_1000_280.txt` |
| feste Texte (`f5_content_sizes`) | Erzähler-Gearmarkt ~786, Katalog GEAR MARKET ~423, Situationsregeln 37–63 Tokens | `f5_content_sizes_280.txt` |
| Rollen statisch .277/.279/.280, Kataloge, Kurznamen, nicht gelistete Personen, GO-Ziele (1.000er-Läufe) | siehe Dateien | `rollen_statisch_*.json`, `katalog_*.json`, `personen_kurzname_*.json`, `nicht_gelistet_*.json`, `go_ziele_280.json` |

**Nicht gemessen (dokumentiert, kein Hindernis):** 5.000er-Wachstum und Personenkontinuitäts-Rechenzeit bei 5.000 Nachrichten am Ausgangsstand (Abbruch); dafür gelten die .279-Werte aus Fachplan F (`basis279/`, `tier5000.json`, `proben/`), da die Kontextpfade .279→.280 nachweislich unverändert sind (Zeile 1). Host-, World-Info- und natürliche Messungen sind nicht Teil dieses Auftrags.

**Neue Tests:** keine (keine Produktänderung). **Entscheidungsbedarf:** keiner neu.

**Nächste offene Etappe:** 1.
