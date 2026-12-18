# Historische Kämpfe · automatisch erhobener Forschungsdatensatz

Stand 18.12.2026 · Werkzeug [`werkzeuge/historische_kaempfe.py`](../werkzeuge/historische_kaempfe.py) · Daten
[`historische_kaempfe.jsonl`](historische_kaempfe.jsonl) (689 Zeilen, 1,2 MB) · Quellen- und Skipbericht
[`historische_kaempfe_quellen.json`](historische_kaempfe_quellen.json).
Aufruf aus dem Repo-Wurzelverzeichnis: `python3 -I recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/werkzeuge/historische_kaempfe.py --stats`
(rund 10 s, nur lesend, keine Netz- oder Modellaufrufe; `--no-git` liest nur den Dateibaum).

> **Lesart.** Historische Daten sind beobachtete Situationen unterschiedlicher Builds, Spieler und Regeln, keine
> Sollwerte. Viele Teilmengen sind klein (Elite 19, Boss 9, Ära 277–281: 3 Kämpfe, E-Rang 7). Prozentangaben unter
> n ≈ 30 nur als Hinweis lesen. Gegner- und Ortswahl war nicht zufällig (Spieler suchten oder mieden Kämpfe).

## 1 · Quellen

| Herkunft | Dateien | Inhalt |
|---|---|---|
| Dateibaum `testrun_10b/**` | 235 | Eventexporte (`events*.json`, `avereth-events*.json(.xz/.gz)`), ST-Chats (`*.jsonl`), `avereth-stage-2`-Aufnahmen (Chat aus `patch.from/tail` rekonstruiert), flache Eventlisten, ZIP-Quellarchiv User12, Batch 22 nur als `evaluation.json` |
| Archivstand `a4b83ba0` | 10 | Batch-Korpus `tests/replay/corpus/b16–b19` (Batch-Läufe b16–b19, Build .120–.125) |
| Git-Historie `cedc7aef` (`entfernt.tsv`) | 77 | Eventexporte der OpenRouter-Serien 24.11. (.210/.211), 27.11. (.213–.251), 28.11. (.262/.263); Vollarchive der .282-Naturserie; Batch-Chats 03.11. (.153/.154); drei Chats abgebrochener 10.12.-Läufe (.287) ohne Eventexport |

Zeilen nach Herkunft: Baum 444, `cedc7aef` 134, `a4b83ba0` 111. 66 Laufordner, 158 Kampagnen (Lauf × Seed).

**Übersprungen (automatisch, mit Grund):** 201 `evaluation.json(.xz/.gz)` und 73 `digest.json.xz` (abgeleitete
Auswertungen, meist neben dem Eventexport), Ordner `technik/`, `technische_vorlaeufe/`, `diag/`, `fixtures/`,
`messung/`, `auswertung/` (Runner-Vorläufe, Prüffixtures, Messungen), ST-/Server-Logs, Provider-/Player-Protokolle.
Modern-Korpus `a4b83ba0:tests/replay/modern`: `openrouter-*.json.gz` ohne Kampfereignisse, `messages.json.gz` ist ein
ungeordneter Nachrichtenpool aus Präfixen vorhandener Usertests. Nicht entpackt: Batch-Tarballs/ZIP-Teile 27.10.–01.11.
in `cedc7aef` (frühe Regeln, Builds bis .146; ein Teil davon ist über den Korpus b16–b19 abgedeckt) und
Einzelruns 24.–26.10. (im Baum nur Auswertungen). Batch 01.11. (.146) nur aus `evaluation.json`: 25 Zeilen ohne
Kampfrecords (`records: 0`), in den Aggregaten unten nicht enthalten. NPC-/PULSE-Läufe: nur Auswertungen.
**Nicht verfügbar** (nicht auf main): Originale von User31 (.289, Tod am E-Boss), User34 (.298), User35 (.305) und der
dritte Export von User30.

## 2 · Deduplizierung

1.038 Rohbegegnungen, **349 Duplikate entfernt**, 689 Zeilen. 211 Duplikate im selben Lauf (kumulative Snapshots,
Chat + Eventexport, `rawchat` + Stage-2-Aufnahme, Fortsetzungen), 138 laufübergreifend (geerbte Präfixe, v. a. die
27.11.-Serie auf User15/16-Präfixen, Gegenproben auf Elternpräfixen). Schlüssel: Begegnungs-ID, Startzug, PC-Klasse,
-Level, -Max-HP, Start-HP und Gegnerarten; danach Vergleich der ersten vier Kampfrecords (Akteur, Art, Ziel, Schadens-
werte). Behalten wird die vollständigste Fassung (beendet > mehr Records > Originalquelle User > Batch > Agent >
OpenRouter > Eventexport). Gleicher Seed mit abweichendem Verlauf (A0/K1/K2/K3-Varianten) bleibt als eigene Zeile.

## 3 · Bestand

| Ära (Build) | User | OpenRouter | Agent¹ | Batch² | Summe |
|---|---|---|---|---|---|
| pre277 (.120–.276, First Strike) | 48 | 25 | 3 | 218 | 294 |
| 277–281 (.277) | 3 | – | – | – | 3 |
| 282–302 (.282–.298) | 38 | 305 | 10 | – | 353 |
| 303–308 (.305/.307) | – | 26 | 13 | – | 39 |
| 309+ (F/E-Gear mit Passiven) | – | – | – | – | **0** |

¹ Codex/Claude als wissende Tester (.204, .298, .307k). ² Automatisierte LLM-Batchläufe Okt./Nov., inkl. 25 Zeilen nur
aus Zusammenfassung. Klassen (mit Records): Magier 253, Krieger 231, Schurke 180. Rang F 657, **E nur 7**.
PC-Level 1–3 in 60 % der Kämpfe. 282–302 ist zu 86 % OpenRouter-Material und zu 84 % Build .285/.287.

**Weitere Mechanikgrenzen aus den Daten:** `first_strike` in 213 Kämpfen bis .276 (PC beginnt fast immer; Gegner zuerst:
pre277 13/269, 282–302 228/353). `sprint` ab .283. Numerische Positionslinie (`line.x`) in .262–.277 und ab .290, nicht
in .282–.288 (Experimentzweige, Buildnummern nicht linear). `pp.trial.start/low` sind **abgerundete HP-Prozente**, nicht
absolute HP. Frühe Batchläufe (.120–.154) mit `dyn.*`-Skills und anderer HP-Skala (Krieger L14: 360 HP).
Spalte `start.positionslinie` und `build` erlauben feinere Filter.

## 4 · Beobachtungen

**4.1 Ergebnisse** (664 Kämpfe mit Records): Sieg 614 (92,5 %; dazu 2 Siege mit Teilflucht der Gegner), PC-Tod 26
(3,9 %), PC-Flucht 7, Gegner geflohen 1, unbeendet 14. Tod je Ära: pre277 10/269 (3,7 %), 282–302 14/353 (4,0 %),
303–308 2/39 (5,1 %). Die 25 Batch-Zusammenfassungen (.146) enthalten weitere 2 Tode.

| Merkmal | n | Sieg | Tod |
|---|---|---|---|
| Levelabstand stärkster Gegner − PC ≤ −1 / 0 | 289 / 195 | 97 % / 97 % | 3 / 0 |
| +1…+2 | 103 | 88 % | 7 (6,8 %) |
| ≥ +3 | 77 | 71 % | 16 (20,8 %; 282–302: 7 von 22) |
| 1 / 2 / 3 / 4+ Gegner | 496 / 90 / 58 / 20 | 97 / 91 / 74 / 55 % | 3 / 7 / 10 / 6 |
| Dungeon / außerhalb | 127 / 537 | 86 / 94 % | 13 / 13 |
| Elite / Boss | 19 / 9 | 95 / 89 % | 0 / 0 |
| PC-Hinterhalt / kein Hinterhalt | 132 / 532 | 97 / 92 % | 0 / 26 |
| mit Verbündeten | 41 | 98 % | 1 |

Kämpfe sind kurz (Median 2 Runden ab .282, 1 Runde pre277, max. 10).

**4.2 Tode (26).** 23 gegen ≥ 2 Gegner, 16 mit Levelabstand ≥ +3, 23 mit ≥ +1. 13 im Dungeon, alle auf Ebene 1
in Slots mit einem L5-Gegner gegen PC L1–3 (einmal L4): Old Crown `bones` 4, Mossback `scouts` 4, Glimmerdeep
`beetles` 3, Mossback `warband` 2. Opfer: Magier 16, Schurke 6, Krieger 4; PC-Level 1–2 in 19 Fällen. Start-HP Median 91 %, 9× volle HP;
Tod nach Median 3 Runden (1–6). In 14 Fällen handelte ein Gegner zuerst; **kein Tod nach PC-Hinterhalt**. Kein
gestorbener PC hatte einen Trank. 10 hatten einen Defensivskill (Guard, Evasive Step, Arcane Ward) im Loadout, 9 davon
setzten ihn im tödlichen Kampf nicht ein (Ausnahme Korpus b19: Evasive Step). Zug nach erstem Absinken ≤ 30 %:
Angriff 12, Flucht 7, Bewegung 2, Skill 1, kein eigener Zug mehr 4 (von > 30 % auf 0 in einer Gegnerphase).

**4.3 Flucht.** 18 Kämpfe mit 26 Versuchen, 8 erfolgreich. Ergebnis: Flucht 7, Tod 7, unbeendet 2. Beobachtete
Chancen: 15–20 % (12 Versuche, v. a. im Nahkampf gehalten) 0 Erfolge; 35–45 % (4) 2; 50–60 % (7) 3; Batch ohne
Chance (3) 3. Kämpfe mit nur fehlgeschlagener Flucht bei ≤ 30 % HP: 10, davon 7 Tod, 2 unbeendet, 1 Sieg.
Typischer Ablauf: Flucht erst nach dem HP-Absturz, nie als Vermeidung vor dem Kampf.

**4.4 Tränke.** Nur 20 Kämpfe begannen mit Heil-/Manatrank im Inventar (2× .123, sonst .204–.307). Im gesamten
Korpus genau **eine** Tranknutzung im Kampf (Codex .204, `enc.t28`, bei 69 % HP). Außerhalb des Kampfes ist
Trinken kein mechanischer Vorgang (A0: Story-Befehl, nichts verbraucht). Rast innerhalb von vier Nachrichten nach Kampfende: 36 Fälle.

**4.5 Aktionen.** 1.392 PC-Aktionen: Angriff 85 %, Bewegung 12 %, Flucht 1,9 %, Skill (defensiv/utility) 0,8 %,
Item 0,1 %. Defensivskills (Guard, Evasive Step, Wards) standen in 282 Kämpfen im Loadout und
wurden in 7 eingesetzt (11 Aktionen: Guard 5, Evasive Step 4, Wards 2). Flächenangriffe: Magier 21 % aller Angriffe,
bei ≥ 2 Gegnern 38 %; Krieger 11 % / 15 %; Schurke 6 % / 10 %.
Einzige Kapitulationsangebote des PCs: 2 (OpenRouter, .213 und .287).

**4.6 Ressourcen.** Verbrauch je Kampf: Magier-MP Median 16 (max. 64), Krieger-/Schurken-STA Median 10 (max. 47/50).
Knappheit am Kampfende (< 15 % übrig): 9 Magierkämpfe, 2 Schurkenkämpfe, 0 Krieger. In 2 Todesfällen war MP am Ende
knapp; sonst war MP/STA kein erkennbarer Todesgrund.

**4.7 Gegnerverhalten (für Gegner-/NPC-Ausbau).** 1.306 Gegneraktionen: Angriff 77 %, Bewegung/Sprint 21 %, Halten,
Ausweichen und Deckung zusammen 2 %. **Kein Gegner griff mehr als einmal pro Runde an.** Skills nutzten nur NPC-Gegner
(`model: character`, in 10 Kämpfen vertreten; z. B. `rogue.piercing_thrust`, `long_lunge`). **Null** Item-/Trank-Nutzung durch Gegner,
kein Gegner-Hinterhalt auf den PC, Gegnerflucht in 3 Kämpfen. Elite-/Bosskämpfe unterschieden sich mechanisch nur über
Werte (keine eigenen Fähigkeiten in den Records); die knappsten:
`user-20261212-092111-287` Elite L8 (min. 1,4 %, 2 HP Rest), `user-20261215-024428-290` Elite L7 (26,7 %), .307k-Warden (25,2 %).

**4.8 User vs. OpenRouter.** Persönliche Tester kämpften riskanter: Levelabstand Ø +0,5 (OpenRouter −0,3), ≥ +3 in
33 % (8 %), ≥ 2 Gegner 49 % (22 %), Dungeon 63 % (13 %), PC-Hinterhalt 28 % (17 %), Beinahe-Tod 10 % (8 %), Todesrate
5,6 % (3,9 %). OpenRouter-Spieler bewegten sich häufiger (16 % vs. 11 % der Aktionen) und flohen etwas häufiger. Bei
≤ 30 % HP griffen beide meist weiter an (User 8 von 11, OpenRouter 18 von 31). Batchspieler griffen fast nur an (98 %).

## 5 · Entscheidungspunkte für kontrafaktische Simulation

Runde = PC-Zug nach dem ersten Absinken ≤ 30 % HP, sofern nicht anders angegeben. Pfade relativ zu `testrun_10b/`.

| # | Datei · Begegnung · Runde | Lage | Beobachtet → Gegenfrage |
|---|---|---|---|
| 1 | `openrouter-20261218-naturtest-307k/kampagnen/A2-schurke.rawchat.json.gz` · enc.t35 · R3 (nach 23 %) | Schurke L3 vs. 3 Goblins L1/L3/L5 (Scouts), Goblin A mit 7 HP | 2× Flucht 50 % misslungen, Tod → sicherer Kill, Evasive Step? |
| 2 | `openrouter-20261210-architektur-naturtest/kampagnen/phase1/P1-E-31011/…/avereth-events.json.xz` · enc.t11 · R2; dazu `…mechanik-naturtest/…/M4-E-31011/…` enc.t9 R3 und `…codex-ab-architektur/gegenprobe/B1-19015/…` enc.t25 R2 | Magier L1 vs. 4 Käfer L1–L5 (Beetles), Loadout Bolt + Ward | 3× Tod (2× Flucht 15 %, 1× Angriff), Ward nie genutzt; Gegenstück `claude-k1` K2-24042 enc.t30 mit Flame Lance: Sieg. pre277-Usermagier gegen 3–4 Käfer bis L4 gewannen 4/4 (3× Arcane Wave) → meiden, Ward, Fläche? |
| 3 | `user-20261202-141141-283/originals/events.json` · enc.t19 · R2 | Magier L2 vs. 3 Goblins inkl. L5, 29 % HP | 2× Flucht 15 %, Tod → Arcane Wave, Fokus auf L5? |
| 4 | `openrouter-20261211-nutzertest/kampagnen/abgebrochen/P3-W-43001/…` · enc.t16 · R4 | Krieger L2 vs. NPC-Schurke L4 mit Skills, 30 % | 2× Flucht 15 %, Tod; Guard verfügbar |
| 5 | `openrouter-20261211-nutzertest/kampagnen/phase2/N3-R-42005-T1/…` · enc.t22 · vor R1 | Schurke L2 vs. Goblins L6/L6/L7 | nach R1 10,5 % HP, Tod → Kampf vermeiden (Gegnerbewertung vor Einstieg) |
| 6 | `openrouter-20261217-naturtest-305/kampagnen/phase_a/tavi-c.rawchat.json.gz` · enc.t10 · R2 | Schurke L1 vs. Skelette L4/L5 (Bones) | Flucht 35 % misslungen, Tod |
| 7 | `openrouter-20261210-mechanik-naturtest/kampagnen/phase3/M3-R-32053/…` · enc.t41 · R4 | Schurke L5 vs. 3 Eber L4/5/7, 25 % | Flucht 55 % gelungen (Gegenstück zu 1/6) |
| 8 | `openrouter-20261217-naturtest-305/kampagnen/phase_a/tavi-a.gz` · enc.t16 · R4 | Schurke L1 vs. 3 Schleime, 27,5 % | Flucht 55 % gelungen |
| 9 | `user-20261212-092111-287/originals/events_02.json` · enc.t54 · R4 | Krieger L6 vs. Elite-Goblinhäuptling L8, 27 % | weiter Quick Slash, Sieg mit 2 HP; Trial-Passive „Boar-Won Grit“ (≤ 50 % HP: DEF +4, −10 % Schaden) → Ausgang ohne sie? |
| 10 | `openrouter-20261218-naturtest-307k/kampagnen/A3-magier-r3.rawchat.json.gz` · enc.t40 · R3 | Magier L5 vs. Elite-Skelett-Warden L7, Start 61 % | Flame Lance, Sieg mit 25 %; Arcane Ward ungenutzt |
| 11 | `user-20261215-024428-290/avereth-events-[…].json` · enc.t26 · vor R1 | Magier L7 betritt Elite-Kampf mit 49 % HP | Sieg mit 27 % → vorher rasten? |
| 12 | `openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K14-M-24069/…` · enc.t27 · R1 | Magier L3 mit 50 % HP vs. NPC-Schurke L2 | nach R1 19 %, Angriff, Tod; Ward verfügbar |
| 13 | `openrouter-20261207-claude-k1-abschluss/kampagnen/K2-24046/avereth-events.json.xz` · enc.t21 · R6 | Schurke L2 vs. 3 Eber, 14 % nach 5 Runden | Angriff, Tod → Flucht früher? |
| 14 | `archiv/codex-204-glassmere-20261120/originalchat.jsonl.gz` · enc.t28 · R2 | Krieger L2 vs. 2 Käfer, 69 % HP | einzige Tranknutzung im Kampf → Wert vs. Angriff |
| 15 | `openrouter-20261210-mechanik-naturtest/kampagnen/gegenproben/M4-G-31015-T1/…` · enc.t11 · R5 | Schurke L1 vs. NPC Tam L1, 7,5 % nach 2× Flucht 60 % | Kapitulationsangebot, unbeendet |

**Benötigt zur Rekonstruktion:** (a) Datei und Nachrichtenindex; der Engine-Zustand entsteht durch Falten der Events
bis zu dieser Nachricht (`state.fold` bzw. `host.foldChat`) einschließlich RNG-Zähler (`rng_to`), Seed und Content-Hash;
(b) passender Build/Commit (Stage-2-Kopf `versions`, Eventexport `build`, sonst README); (c) der Begegnungszustand aus
`encounter.updated` (Kombattanten `fixed/current`, Effekte, Bänder bzw. `line.x`, `order/turn_index`, `pp`); (d)
PC-Bogen mit Skills und Proficiency, Ausrüstung, Inventar inkl. Tränken, Verbündete; (e) Gegnervorlagen (Anchor,
Body Plan, Temperament, Gear aus `entity.updated`). Für ältere Builds ist das Falten mit A0 .311 nicht verlässlich:
entweder der Original-Build oder ein expliziter Zustandsimport in A0 mit Kennzeichnung „angenähert“.

## 6 · Felder und Grenzen der Extraktion

Je Zeile: Lauf, Datei, Herkunft, Spielertyp, Build, Ära, Seed, Begegnung, Startzug, PC-Werte und Skills, Ausrüstung,
Gegnergruppen (Art, Anchor, Level, Typ, Modell, Anzahl), Verbündete, Dungeon/Ebene/Slot, Startlage (Bänder,
Hinterhalt, First Strike, erster Akteur, Positionslinie), Runden, Ergebnis, XP, HP Start/Min/Ende in %, MP/STA Start und
Verbrauch, Tränke (verfügbar, im Kampf), PC-Aktionen nach Art und Skill, Flächenangriffe, Flucht (Versuche, Erfolg,
Chancen), Schaden, Gegneraktionen und -skills, Beinahe-Tod, Zug nach ≤ 30 % HP, Rast danach, Auslösereingabe (100 Zeichen).

- **Start-HP** ist gegen `pp.trial.start` validiert: `hp_before` des ersten Treffers stimmt in 453/453 Fällen, der
  fortgeschriebene Vorwert in 259/259; der Zustand in `encounter.started` liegt nach Runde 1 und stimmt nur ohne Treffer
  (Quelle steht in `hp.quelle`). **Startbänder** stammen aus der ersten Gegnerbewegung, sonst aus dem Zustand nach Runde 1.
- Ergebnis aus `encounter.ended.summary`; ohne Ende `unbeendet` (Abbruch oder Exportende). Tränke werden über
  `object.created/moved/consumed` mit Restore-Profil verfolgt; ältere Namen ohne Profil können fehlen.
- Gegner-„Typ“ ist das Engine-Feld `type` (normal/elite/boss); Slotnamen (`chief`, `queen`, `warden`) stehen unter `dungeon.slot`.
- Kein Wissen über Spielerabsicht, Erzähltext oder UI-Hinweise; OpenRouter-Läufe folgten teils Testleitfäden.
