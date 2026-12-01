# Avereth .281 – konsolidierte Stabilisierung, Kontextarchitektur und erste Gameplay-Erweiterungen: Abnahme und Installation

**01.12.2026.** Build `4.3.0-c.6.6.281` auf `experiment/211-openrouter-helper-single-runner`.

**Stände.**
- **Ausgang:** Produkt .280 [`502b4c76`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) (4.3.0-c.6.6.280).
- **Ziel:** Produkt .281 [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df), Abschlusscommit „Build 4.3.0-c.6.6.281: …“. Letzter Stand vor Etappe 14: Gegenreview 2 [`eb7bf81a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1).
- **Auftrag:** [Gesamtauftrag .281](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md), Etappen 0–14 mit zwei internen Gegenreviews.
- **Hauptquelle:** [Etappenprotokoll `BUILD_281_ETAPPEN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/BUILD_281_ETAPPEN.md) mit Matrizen und Messblättern unter [`docs/build281/`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/build281) (Stand `eb7bf81a`; Endfassung am Abschlusscommit).
- **Grundlagen:** [Abnahme .280](AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md), [GPT-Diffreview .280](AVERETH_280_GPT_DIFFREVIEW.md), Fable-Reviews [Code .279](AVERETH_279_FABLE_CODE_REVIEW.md), [Dungeons/Quests](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md), [Wirtschaft/Gegenstände/Progression](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md); Fachpläne [B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md), [C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md), [D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md), [E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md), [F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), [G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md), [I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md); [Register](../ideenregister/REGISTER.md).
- **Belege:** [Ordner abnahme_281](abnahme_281/README.md): Diffs, Hostnotizen, Verweise auf Protokoll und Messblätter.

**Rahmen.**
- Keine Providerrequests, keine `/v1/plan`- oder Modellanfrage. Alle Prüfungen offline; Hostprüfung nur in der isolierten Sandbox mit Mockprovider.
- Persönliche Installation, Profile und Kampagne unberührt.
- Je Etappe ein gepushter Commit, kein Force-Push, kein neuer Remote-Branch. Zusätzlich auf dem Branch: Protokollkorrektur `cab883da` (Etappe 3) und die Dokumentationscommits des Nutzers `bfedc017` und `2574dcd1` (gemeinsamer GPT-Abgleich zu Gegenreview 1, Entscheidungen S1–S15), zusammengeführt in `ff97b940`; sie ändern nur das Etappenprotokoll. Remote-HEAD bei Abschluss: `8d49ec3a` auf `experiment/211-openrouter-helper-single-runner` (mit `git ls-remote` geprüft).
- Ein Build für den ganzen Auftrag; Engineversion und Narrator-Revision erst in Etappe 14.
- Die Basismessung F-M0 ist auf Nutzeranweisung vom 01.12.2026 auf vorhandene Messungen und fertige Teilmessungen begrenzt; keine Langläufe, keine neuen Messwerkzeuge.
- Die GPT-Ergänzung zu Gegenreview 1 und die bestätigten Nutzerentscheidungen S1–S15 beauftragen ausdrücklich keine Änderung innerhalb von .281. Sie sind Vorgabe für den Korrekturpatch nach .281 und hier nur eingeordnet (§4.3, §9).
- **Nicht enthalten, wie beauftragt:** F12-1/2/3, F6, F3A; E2 mit oberen F-Dungeons und G-M6; D1b–D3; E4–E8; G-K1, G-K3, G-M1 bis G-M5, G-L; B Paket 3; C-3 Schritt 3.4, C-4; I-P1/I-P2, I-P4 bis I-P10, Namenspools; gemeinsame Kampfgeometrie, Sprint, Bindung, Abfangen; Ränge D und höher; Balanceänderungen außer den bestätigten Werten; Save-Migration; allgemeiner Umbau von `world.js`.

**Keine Providerrequests, keine persönliche Spielfreigabe.** Es folgen der unabhängige GPT-Diffreview und die gesondert freigegebene natürliche Abnahme.

## 0. Ergebnis in Kürze

Etappen 0–13 und beide Gegenreviews liegen als gepushte Commits vor (§3). Jeder Befund und jedes Paket aus Auftrag §5 steht in der Abdeckungsmatrix (§2): umgesetzt und geprüft, mit Grund zurückgestellt, Beobachtung oder bleibt nach Entscheidung. 108 Matrixzeilen: 81 umgesetzt und geprüft, 21 zurückgestellt mit Grund, 5 Beobachtung, 1 bleibt nach Entscheidung (U7), 0 nicht bestätigt. Statisch belegte Strukturbefunde sind als solche gekennzeichnet. Rot/Grün je Ursache in 41 neuen Prüfdateien (§5.1).

| Prüfung | Ergebnis |
|---|---|
| Etappen 0–13, Gegenreview 1 und 2 | gepushte Commits (§3) |
| Etappe 14 | Version 4.3.0-c.6.6.281 gesetzt; Abschlusscommit [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) |
| Rot/Grün | 41 Dateien `tests/v4/r281_*.test.js`, 205 Tests; je Ursache rot am Ausgangs- bzw. Vorstand oder Sollnachweis neuer Mechanik; am Stand Gegenreview 2 205/205 grün |
| Gegenreview 1 | 3 lesende Reviewer, 15 Befunde, alle bestätigt und behoben |
| Gegenreview 2 | 3 lesende Reviewer, 20 Befunde (19 eigenständig): 17 bestätigt und behoben, 1 teilweise bestätigt (gebauter Teil behoben), 1 bestätigt und als Grenze dokumentiert |
| Node-Suite, erster Lauf (Stand Gegenreview 2 plus Version) | 4213 Tests, 4211 grün, 2 rot: beide Replay-Fingerabdrücke in `tests/replay/replay.test.js` |
| Node-Suite, final | 4215/4215 grün am Abschlusscommit (zweiter und letzter voller Lauf; 0 rot, 0 übersprungen) |
| Replay mit `accepted_r281.json` | 2235 Fälle, 1478 abweichend gegen die Baseline .126, alle mit exaktem Fingerabdruck abgenommen, 0 offen; `accepted_r281.json` (erbt von `accepted_r280.json`) nimmt 383 Records neu ab – 17 Ursachenklassen (protocol 233, semantic 93, mechanical 57), jeder Record einzeln nachgewiesen; `replay:check --categories` ohne `unexplained` |
| Offline-Integration (a): Node-Hostkampagne `r281_campaign` | 1/1 grün – eine neue Kampagne im Node-Hostpfad: Gilde, Brett mit Vertrag v2 (REACH, Anker), Reise mit PULSE-Halt und Fortsetzung, REACH und Abrechnung an der Theke, Teilkauf eines Loses, Swipe/Regenerate/Edit ohne Doppelbuchung, JSON-Speichern/Laden, Dungeoninstanz betreten und verlassen; je Schritt nur die erwarteten Modellaufrufe (16 plan, 18 extract, 1 board) |
| Offline-Integration (b): ein isolierter ST-Lauf `campaign281` mit Mockprovider | Vorprüfung `npm run smoke:st:check` bereit (Node 22, Chromium, Ports frei, SillyTavern 1.19.1 erreichbar); Lauf OK 62/62 im zweiten Lauf, 0 Seitenfehler, kein Providerrequest (erster Lauf 61/62 wegen einer seit .280 veralteten Mock-Antwort im Smoke-Skript; kein Produktfehler, Mock korrigiert, Prüfung unverändert) |
| Modellaufrufe | keiner zusätzlich; Abnahmeprobe Etappe 12: Planner einmal je Nachricht, Extractor einmal je Antwort, genau ein Brettaufruf |
| Verträge | `extract-5.31`, `delta-1.20`, `cmd-1.10`, `board-5.6`, `plan-c0.3`, je einmal angehoben; Narratorvertrag inhaltlich einmal (ein Absatz, +111 Tokens) plus Revisionszeile |
| Kontext F5a (1.070 Züge, offline) | Kontextplan v2 mit 2.400 flexiblen Tokens: Pflichtfelder 0 verdrängt, Überlaufzüge 237 → 0, M-Sem 75/86 → 86/86, Median 1.524 → 2.260 Tokens |
| Schalter | vier neue, alle Standard an (§8) |

## 1. Versionen

| Stelle | Wert | Etappe |
|---|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.281` | 14 |
| `NARRATOR_CONTRACT_REVISION`, Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.281` | 14 |
| Narratorvertrag v4, Inhalt | ein neuer Absatz unter NPC CONTINUITY; sonst unverändert, v3-Vertrag unberührt | 11 |
| Extractor | `extract-5.30` → `extract-5.31`: gestufter Katalog, GEAR MARKET kompakt; Format, Schema und Regeln unverändert | 9 |
| Delta-Vokabular | `delta-1.19` → `delta-1.20`: `object.new.qty` mindestens 1 | 5 |
| Kommandos | `cmd-1.9` → `cmd-1.10`: `activity.watch`, `activity.shelter` | 4 |
| Planner | `plan-c0.2` → `plan-c0.3`: Regel 8b mit Beispielen zu Wache und Unterstand | 4 |
| Brett | `board-5.5` → `board-5.6`: variabler Platz mit Ersatzjagd; I-P0-Beispieltexte unter derselben Version | 12 |
| Interpreter, Envelope | `interp-4.6`, `envelope-1` unverändert; Envelope-Wortlaut einer Zeile in Gegenreview 2 Nr. 13 geändert | – |
| Content-Paket (`content/manifest.json`) | `4.2.0` unverändert: wird seit Gen 3.5 nicht je Build angehoben; die Inhaltsänderung von `content/lore.json` (Etappe 13) ist über die Engineversion identifiziert | – |

Nur Notizen erweitert, nicht erneut angehoben: `cmd-1.10` (Etappe 5 `offer.accept lines`, Etappe 12 `quest.turn_in.partial`), `delta-1.20` (Etappen 9, 11, 12 `object.new.anchor`, I-P0-Beispiel), `extract-5.31` (Gegenreview 1, Etappen 11, 12, Gegenreview 2), `plan-c0.3` (Etappe 9, Gegenreview 1, Etappe 12, Gegenreview 2).

## 2. Abdeckungsmatrix

Vollständig entlang Auftrag §5. Status genau einer von: **umgesetzt und geprüft**, **nicht bestätigt**, **zurückgestellt (Grund)**, **Beobachtung**, **bleibt (Entscheidung)**. „Beleg“: Prüfdatei (`r281_x` = `tests/v4/r281_x.test.js`), Probe oder „statisch“ (Code- oder Quellprüfung, nicht ausgeführt). Am Ausgangsstand „statisch belegte“ Befunde sind über rote Prüfungen bestätigt, wo eine genannt ist. Kennungen, die das Etappenprotokoll nicht eigens führt, sind als „im Protokoll nicht einzeln belegt“ markiert. GPT-Restbefunde nach Gegenreview 1 stehen in §4.3 und sind hier nur verwiesen.

### 2.1 GPT-Diffreview .280

| Befund | Status | Etappe | Beleg |
|---|---|---|---|
| GPT-280-01 autoritative Etappe nicht überall gelesen | umgesetzt und geprüft | 2 | `r281_travel_leg` (Teilfälle per Kurzprobe am Ausgangsstand rot); Gegenreview 1 Nr. 2 (`auth.pulse.leg`); Restbedingungen GPT B.2 |
| GPT-280-02 benannter Halt bestätigt andere Ankunft | umgesetzt und geprüft | 2 | `r281_travel_leg` |
| GPT-280-03 Empfängerentscheidung Lernpfad gegen Engine | umgesetzt und geprüft | 4 | `r281_evidence`; Restbedingungen GPT B.3 (E4-01/02) |
| GPT-280-04 wörtliches `said` belegt gegenteiligen Inhalt | umgesetzt und geprüft | 4 | `r281_evidence`; Rest GPT B.3 (E4-03) |
| GPT-280-05 Bandwahl beim Einzelangriff | umgesetzt und geprüft | 4 | `r281_combat_choice`; GPT B.9 (E4-05) als Schutzfall |
| GPT-280-06 Führung je Begleiter, Entwurfsbindung | umgesetzt und geprüft | 4 | `r281_combat_choice`; Composer ohne DOM-Test, Hostprobe mit zwei Begleitern laut Protokoll ausstehend |
| GPT-280-07 nicht buchbare Quote neben Wettquote | umgesetzt und geprüft | 4 | `r281_share_watch`; Rest GPT B.3 (E4-04) |

### 2.2 Fable-Review .279

| Befund | Status | Etappe | Beleg |
|---|---|---|---|
| F12 Treffpunkt über Wortliste | umgesetzt und geprüft | 11 | typisiertes `changed`, Wortliste CHANGE entfernt; `r281_c2` T1 (rot an Probekopie) |
| V1 Wache/Unterstand über Wortmuster | umgesetzt und geprüft | 4 | `activity.watch`/`activity.shelter`; `r281_share_watch`; `p8_words` am Ausgang rot; `b278_camp` umgestellt |
| V4 Halt als ein Wert | umgesetzt und geprüft | 2 | Etappenwert `leg`; `r281_travel_leg` |
| W1 zweite Sprecherzuordnung in `party.js` | zurückgestellt (liegt nicht auf dem Pfad von GPT-280-03/04; Auftrag: nur dort zusammenführen) | 4 | statisch |
| W3 vier Anteilswortlisten | umgesetzt und geprüft | 4 | eine Einordnung `shareOf`; `r281_share_watch` |
| W7 zwei Buchungsfunktionen für Halt und Unterwegs-Punkt | umgesetzt und geprüft | 2 | `bookLegPoint`; `r281_travel_leg` |
| V6 Personentext vor der Auswahl | umgesetzt und geprüft | 8 | gemeinsame Personenauswahl; `r281_context_people`; M-L (§6.2) |
| W14 ungenutzte Felder von `sharedHistory` | umgesetzt und geprüft | 8 | Etappe 8 Teil B; Testzuordnung im Protokoll nicht einzeln genannt |
| FV3 gemeinsame Solo-/Gruppengeometrie | zurückgestellt (ENT-307 offen; S1–S4 inzwischen für den Korrekturpatch entschieden) | – | im Protokoll nur in der Etappe-0-Matrix |
| U2–U6 Bedienreste | zurückgestellt (Komfort ohne Fehlerwirkung, Auftrag §2) | – | im Protokoll nur in der Etappe-0-Matrix |
| W13 ungenutzte UI-Bausteine | zurückgestellt (wie U2–U6) | – | im Protokoll nur in der Etappe-0-Matrix |

### 2.3 Dungeonreview

| Befund | Status | Etappe | Beleg |
|---|---|---|---|
| B1 Überlebende nach Flucht unerreichbar | umgesetzt und geprüft | 3 | `r281_dungeon_instance` (Flucht/Rückkehr) |
| B2 Altgegner nach Reset dauerhaft Gefahr | umgesetzt und geprüft | 3 | `r281_dungeon_instance` |
| B3 Direktgang verschiebt Begegnung | umgesetzt und geprüft | 3 | `r281_dungeon_way` |
| B4 Gutschrift nur im gekürzten Log | umgesetzt und geprüft | 3 | `r281_dungeon_lifecycle` C1 (mehr als 24 spätere Clears) |
| B5 Ebene plus Zyklus kein eindeutiger Schlüssel | umgesetzt und geprüft | 3 | Etageninstanz; `r281_dungeon_instance` |
| B6 fremde Räumung lässt Auftrag scheitern | umgesetzt und geprüft | 3 | `r281_dungeon_lifecycle` C2; `patch8 (3)` angepasst |
| R1 Tagesbrett vor Erreichen der Halle gebucht | umgesetzt und geprüft | 12 | `r281_anchor_core` T1 |
| R2 Statusübergang ohne Ausgangsprüfung | umgesetzt und geprüft | 12 | `r281_anchor_core` T2 |
| R3 Lohn und Level ungeprüft vom Generator | umgesetzt und geprüft | 6 | W3-a; `r281_e1` T4; Jagden wie beauftragt unverändert |
| R4 verhandeltes Kampfende ohne Beute | Beobachtung | – | Auftrag §5; Fachplan E nennt R4 als Beobachtung |
| R5 Reset vernichtet nie gehaltene Objekte nicht | umgesetzt und geprüft | 12 | `r281_anchor_core` T3 |
| R6 Erstsieg durch Durchsuchen aller Entitäten | Beobachtung | – | Auftrag §5 (spätere Pakete, E4) |
| R7 Return Stone ohne Vorab-Hinweis | umgesetzt und geprüft | 3 | `r281_dungeon_way` |
| R8 zweiter Reset auf der Etage, Altgegner | umgesetzt und geprüft | 3 | `r281_dungeon_instance`; Darstellung bei erzwungener Erneuerung → §9 |
| R9 Dungeonjagd über Zyklen | Beobachtung | – | Auftrag §5 |
| V1 Altpfade der Vertragslogik | Beobachtung | – | Auftrag §5 (spätere Pakete) |
| V2 Abschnittszuordnung dreifach | umgesetzt und geprüft | 3 | eine Regel `slotSection`; `r281_dungeon_way` |
| V3 Ebene und Dungeon zur Laufzeit aus Text | umgesetzt und geprüft | 12 | `r281_anchor_core` T6 |
| V4 mehrere Wege eines verschwindenden Angebots | umgesetzt und geprüft | 3 | `listingsGone`; `r281_dungeon_lifecycle` T2; Ereignisfolge bytegleich |
| V5 drei Rückkehrmechaniken | umgesetzt und geprüft | 3 | `r281_dungeon_instance` |
| GPT-DQ-07 Begegnungs-, Etagen-, Weg-, Gegnerreferenzen schützen | umgesetzt und geprüft | 8, 9 | `r281_context_people` (Pflichtangaben); Etappe 9: Roster- und Etagenzeilen nie gekappt (statisch); Rest GPT B.2 (E8-04 lokales Roster) |

### 2.4 Wirtschaftsreview

| Befund | Status | Etappe | Beleg |
|---|---|---|---|
| B1 Nehmen und Benutzen verbraucht ohne Wirkung | umgesetzt und geprüft | 5 | `r281_use_ammo` T1; Gegenreview 1 Nr. 4; Rest GPT B.4 |
| B2 Bruchteile und Tausender falsch gelesen | umgesetzt und geprüft | 5 | `r281_money`; Gegenreview 1 Nr. 9; Rest GPT B.5 (E5-05) |
| B3 Zusage ohne Ware kauft die ganze Liste | umgesetzt und geprüft | 5 | `r281_trade` |
| B4 Fürwort überstimmt Verkaufsmenge | umgesetzt und geprüft | 5 | `tradeTarget`; `r281_trade` |
| B5 Teilkauf schließt das ganze Angebot | umgesetzt und geprüft | 5 | `r281_trade`; Gegenreview 2 Nr. 19 (Katalogrest) |
| B6 gekaufte Pfeile keine Munition | umgesetzt und geprüft | 5 | `r281_use_ammo` T3 |
| B7 Beute erhält Rang des Trägers | umgesetzt und geprüft | 6 | `r281_profile_path` T2 |
| B8 Objekt eines Getöteten nicht nehmbar | umgesetzt und geprüft | 5 | `r281_use_ammo` T4; Bandgrenze → §9 (S5) |
| B9 Training zählt nie für die Spielweise | umgesetzt und geprüft | 7 | `r281_learning` |
| B10 Handbuchziel unabschließbar, kein Aufgeben | umgesetzt und geprüft | 7 | `r281_learning`; Rest GPT B.7 |
| B11 „Ich trainiere weiter“ ohne Lernen | umgesetzt und geprüft | 7 | `r281_learning`; Gegenreview 1 Nr. 8 |
| B12 `#assign` im Kampf gebucht | umgesetzt und geprüft | 7 | `r281_learning` |
| B13 Objekt mit Menge 0 | umgesetzt und geprüft | 5 | `r281_use_ammo` T2, T5 |
| B14 Beutestapel zerfallen | zurückgestellt (Bedienrest, Auftrag §2) | – | im Protokoll nur in der Etappe-0-Matrix |
| B15 TAKE-Rückfall ignoriert Menge | umgesetzt und geprüft | 5 | `r281_use_ammo` T1 |
| B16 Einzellos ohne Grenze | umgesetzt und geprüft | 5 | `r281_trade` (Vorrat); `review_4_1` angepasst |
| U1 Lohn als Verkaufserlös | umgesetzt und geprüft | 5 | `r281_money` |
| U2 Zeitwörter machen Übergabe zum Versprechen | umgesetzt und geprüft | 5 | `r281_money`; Rest GPT B.5 (E5-06) |
| U3 Anrede und „for less“ in der Zustimmung | zurückgestellt (nicht derselbe Pfad; Auftrag: nur dort) | 5 | `acceptanceWhy` unverändert, Probe p06 identisch |
| U4 Preisgrenze entfällt bei wiederholten Worten | umgesetzt und geprüft | 5 | `r281_trade` T4 |
| U5 zweites gleichnamiges Ding | umgesetzt und geprüft | 9 | `r281_resolution`; Gegenreview 1 Nr. 12 (`r281_gr1_context`); GPT C.2 bewertet die Belegform anders; Ort ohne Behälter → §9 |
| U6 Geschenk aus offenem Angebot; Angebotsablauf | umgesetzt und geprüft (nur Geschenkteil) | 5 | `wareOnSale` (statisch, kein eigener Test genannt); Ablauf nicht beauftragt → §9 (S13) |
| U7 System-Aufheben bei Fremdperson | bleibt (Entscheidung ENT-368) | – | Probe g/p14 identisch |
| I1 F-Waffenwerte je Aufrufer | zurückgestellt (Auftrag: nur protokollieren; S6 entscheidet für den Korrekturpatch) | 6 | Schutzassertion `r281_profile_path` T3 |
| I2 Begleiterbörse nicht im Handel | umgesetzt und geprüft | 5 | `r281_trade` T5; Gegenreview 1 Nr. 5; Rest GPT B.4 (E5-04) |
| I3 Alltagsdinge mit Kampfwerten aus Namen | umgesetzt und geprüft | 6 | `r281_profile_path` T3; Rest → §9 |
| I4 gewachsener Begleiter ohne Signaturtechnik | zurückgestellt (gehört zu E7) | – | im Protokoll nur in der Etappe-0-Matrix |
| I5 zwei Vorlagen mit gleichem Namen | umgesetzt und geprüft | 6 | `r281_profile_path` T1, T3 |
| I6 Rohkennung im Party-Reiter | zurückgestellt (Bedienrest, Auftrag §2) | – | im Protokoll nur in der Etappe-0-Matrix |
| S1 toter Zweig in `coin.gift` | umgesetzt und geprüft | 5 | entfernt; `r281_money` |
| S2 Benutzen mehrfach implementiert | umgesetzt und geprüft | 5 | ein Rumpf `useItem`; `r281_use_ammo` |
| S3 getragenes Stück an sechs Stellen | umgesetzt und geprüft | 6 | ein Profilpfad; `r281_profile_path` T1 |
| S4 Angebot als schließbare Einheit | umgesetzt und geprüft | 5 | Zeilenstatus, eine Zuordnung; `r281_trade` |
| S5 drei Münz-, vier Zahlenleser | umgesetzt und geprüft | 5 | ein Münzleser; `r281_money` |
| S6 typisierte Felder per Wortmuster nachgeprüft | umgesetzt und geprüft | 5 | `r281_money` |
| S7 `freeObjectId` mehrfach nachgebaut | zurückgestellt (Etappe-0-Matrix; nur an der berührten Stelle `bookPurchase` verhaltensgleich umgestellt) | 5 | statisch |
| S8 Progressionshelfer mehrfach | umgesetzt und geprüft (an angefassten Stellen) | 7 | `inFight`/`after` je ein Export; Schutz `r281_learning` und 800/800 Bestandstests; Rest → §5.1 |
| T5 unbegrenztes Wachstum von Angeboten und Schlüsseln | zurückgestellt (Fachplan F) | – | im Protokoll nur in der Etappe-0-Matrix |
| T6 Absolutwerte ohne Gegenprobe im Fold | umgesetzt und geprüft | 1 | `absoluteMismatch`; `r281_integrity` (rot an 502b4c76); Rest GPT B.1 (E1-03) |
| T7 Handel im natürlichen Spiel dünn belegt | Beobachtung | – | Auftrag §5 |
| T8 Handelslogik als Closures in `applyWorld` | zurückgestellt (kein allgemeiner Umbau von `world.js`) | – | im Protokoll nur in der Etappe-0-Matrix |

### 2.5 Fachplan F

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| F-M0 Basismessung (offline) | umgesetzt und geprüft (Offline-Teil, begrenzt) | 0 | `build281/e0_fm0_rohdaten/`; 5.000er-Läufe auf Nutzeranweisung abgebrochen, .279-Werte aus Fachplan F übernommen (§6.1) |
| F0 Bestandskorrekturen | umgesetzt und geprüft | 1 | `r281_f0`, `r281_integrity`; Rest GPT B.1 (E1-01) |
| F4a Prüfstufen 1 und 2 | umgesetzt und geprüft | 1, fortgeschrieben 2–13 | `r281_invariants`, `r281_mutations`; Korpus 44 Chats ohne Verstoß; offen `OPEN_M6` |
| F5a Kontextarchitektur | umgesetzt und geprüft | 8 | `r281_context_register`, `r281_context_people`, `r281_context_semantic`; Messblatt F5a |
| F5b Auflösung und gestufte Verzeichnisse | umgesetzt und geprüft | 9 | `r281_resolution`, `r281_directories`; Messblatt F5b |
| F12-1/2/3, F6 | zurückgestellt (ENT-319/327: erst nach Hostmessung) | – | im Protokoll nicht einzeln belegt (nur Zuordnung `OPEN_M6` → F1/F12-3) |
| F3A Extractor-Kürzung mit A/B | zurückgestellt (bezahlte Provideraufrufe, ENT-326/342) | – | im Protokoll nicht einzeln belegt |

### 2.6 Fachplan B

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| Paket 2 (2A–2F) mit Diagnosefeldern aus Paket 1 | umgesetzt und geprüft | 10 | 2A `r281_hint_slot` 1/2/7; 2B/2C `r281_b2` 1/4; 2D `r281_b2` 2/3; 2E `r281_b2` 5; 2F `r281_hint_slot` 1–5/8, `r281_b2` 7; Gegenreview 2 Nr. 8/9/10/12/15 (`r281_gr2_hint`). H und N nicht ausgeführt, Würfelstrom nur statisch |
| Paket 3 (3A–3C) | zurückgestellt (3A nach natürlichen Läufen mit B2, 3B bei natürlichem Bedarf, 3C mit G) | – | im Protokoll nicht einzeln belegt |

### 2.7 Fachplan C

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| C-1 soziale Entwicklungsschicht | umgesetzt und geprüft | 11 | `r281_c1` (Gewaltgrenze T1 und soziale Spanne T5 rot an 502b4c76); Gegenreview 2 Nr. 13/14 (`r281_gr2_social`) |
| C-2 Absichten | umgesetzt und geprüft | 11 | `r281_c2`; Gegenreview 2 Nr. 16 teilweise, Nr. 17 als Grenze |
| C-3 Schritte 3.1–3.3 | umgesetzt und geprüft | 11 | `r281_c3`; Gegenreview 2 Nr. 11 |
| C-3 Schritt 3.4 | zurückgestellt (ohne Entscheidung) | – | im Protokoll nur „nicht gebaut“ |
| C-4 | zurückgestellt (nur bei belegtem Bedarf, ENT-141) | – | im Protokoll nur „nicht gebaut“ |

Prüfraster Fachplan C §11: M-01–M-05, H-01–H-07, A-01–A-05, S-01–S-03, P-01–P-06, I-01–I-04/I-07, X-01/X-02, B-01–B-04, R-01 sind `r281_c1`–`r281_c3` zugeordnet; I-05, I-06 und R-01 für C-3 nur statisch; X-03 unverändert seit C-0; T-01 nicht natürlich gemessen; T-02 überschritten (§9).

### 2.8 Fachplan D

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| D1a Vertrag v2: Aufsuchen und Bergung | umgesetzt und geprüft | 12 | `r281_contract_v2`, `r281_contract_settle`, `r281_d1a_acceptance`; Gegenreview 2 Nr. 1–7, 20 (`r281_gr2_settle`, `r281_gr2_anchor`). T02 statisch; T04 gehört zu D1b; T07 ohne Eigentümerfeld (offen) |
| D1b, D2a, D2b, D3 | zurückgestellt (nach natürlicher Bewährung von D1a) | – | im Protokoll nicht einzeln belegt |

Prüfraster D §15: T01, T03 `r281_contract_v2` T1/T2; T05 Abnahme §2; T06–T08 `r281_contract_v2` T3–T5; T09–T15 `r281_contract_settle` T1–T4b; T16 `r281_d1a_acceptance`; T17 `r281_contract_settle` T6 und Messung (§6.4).

### 2.9 Fachplan E

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| E1-N1 rangpassende Erstausrüstung | umgesetzt und geprüft (bestätigter Teil) | 6 | `r281_e1` T1–T3 (Sollnachweis); Fragen → §9 (S7, S8) |
| E1-W3 / W3-a Räumungsreferenz | umgesetzt und geprüft | 6 | `r281_e1` T4; Jagden wie beauftragt unverändert |
| Profilpfad (ENT-364) | umgesetzt und geprüft | 6 | `r281_profile_path`; Rest GPT B.6 |
| Lernpaket (ENT-356/357) | umgesetzt und geprüft | 7 | `r281_learning`; Fable-Proben p02/p03/p08 rot → grün; Rest GPT B.1/B.7 |
| E3 Werte für D1a | umgesetzt und geprüft | 12 | R-A als gekennzeichnete [X]-Inhaltswerte (`rules.guild.board.variable`: reach 0,6–0,8, recover 0,7–1,0), T1 50 %; `r281_contract_settle` T1. Die Kennung „E3“ ist im Protokoll nicht einzeln genannt |
| E2 obere F-Etagen | zurückgestellt (Kalibrierung am echten Slotpfad, ENT-194; empfohlener nächster Auftrag nach Bewährung von Etappe 3) | – | im Protokoll nicht einzeln belegt |
| E4–E8 | zurückgestellt (E4 an D2b, E5 an natürlicher E-Wirtschaft, E6 D-Freigabe, E7 an natürlicher C-/E-Erfahrung, E8 Forschung) | – | im Protokoll nicht einzeln belegt |

### 2.10 Fachplan G

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| G-M0 Ankerkern | umgesetzt und geprüft | 12 | `anchors.js`, ein Bestand `s.anchors`, Ortsanker-Typ `site`; `r281_anchor_core` T4 (TG01–TG03); Gegenreview 2 Nr. 2, 4, 5 (`r281_gr2_anchor`) |
| G-K4 gemischte Auswahl | umgesetzt und geprüft | 12 | `rng.js mixed*`; `r281_anchor_core` T5 (Gleichverteilung); erster Nutzer in Etappe 13 (Druck-Saat) |
| G-K2 Siedlungseigenart | umgesetzt und geprüft | 13 | `r281_settlement_identity` (TG25) |
| G-K1, G-K3, G-M1 bis G-M6, G-L | zurückgestellt (G-K1 ohne Quelle vor G-M1/M4/M6; G-K3 nach O-G11-C beobachten; G-M1 ff. und G-L brauchen Inhalte, D1b oder E5; G-M6 mit E2) | – | im Protokoll nicht einzeln belegt |

### 2.11 Fachplan I

| Paket | Status | Etappe | Beleg |
|---|---|---|---|
| I-P0 Prompthygiene | umgesetzt und geprüft | 12 | vier Pflicht- und zwei Wahlstellen; `r281_prompt_hygiene` (rot an 502b4c76) |
| I-P3 Startstädte | umgesetzt und geprüft | 13 | Ashbridge, Alderwatch, Glassmere sowie Asterhall und Blackgate wörtlich aus Beleg 04; `r281_settlement_identity`. Crownheart, Cinder Throne, Thornheart weggelassen (§9) |
| I-P1/I-P2, I-P4 bis I-P10, Namenspools | zurückgestellt (Textbestätigung; Regionen nach Bewährung der Reise; Voraussetzungen fehlen) | – | im Protokoll nicht einzeln belegt |

## 3. Umgesetzte Etappen

| Etappe | Inhalt | ENT | Commit |
|---|---|---|---|
| 0 | Versionen bestätigt; Befund-/Ursachenmatrix auf `502b4c76` (drei JSON-Matrizen); F-M0 offline (Teil). Keine Produktänderung | 341 | [`5f31ed8f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5f31ed8f7bce16371c6f7abafd273d1d171387d1) |
| 1 | F0: Nullfelder im Parser, doppelte Vertragsanlage diagnostiziert ohne Fold-Stopp, `branch_register`, `randomId`-Fallback. T6: Vorwert plus Änderung im Fold. F4a Stufen 1/2: linearer Prüfer, Logscan, `STATE_REGIONS`, `#audit`, Mutations- und Revisionsproben. Fund `habitatPlace` (zweiter Jagdort) | 328, 330, 340, 341, 367 | [`6a0d62f4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a0d62f454c7ed7806cc78b762565824028ab632) |
| 2 | ein Etappenwert `leg` je Antwort; Halt bestätigt nur sich selbst; eine Mitreiseregel; `bookLegPoint`; Reise-Invariante | 311, 313 | [`508e6a3d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/508e6a3df9bd615409fe1d46b37ce52969a31281) |
| 3 | Etageninstanz, Überlebende am Ort, Reset nur Vermerk, Wegreihenfolge mit echtem Halt, Return Stone nur Alaric, Gutschrift aus Events, Räumungsaufträge über Resets, `listingsGone` | 344–350 | [`8ac9d9df`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8ac9d9df398f7742abfc3e87f1471c652fd80bc2), Protokoll [`cab883da`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cab883da74008ddeb503528320aca549ef9fe36e) |
| 4 | gemeinsame Empfängerfunktion für Namen; `said` mit Polarität; Ziel-/Bandbindung beim Einzelangriff; Führung je Option; eine Anteilseinordnung; typisierte Wache und Unterstand | 130, 131, 305–310, 312, 314, 315 | [`a98e8fcc`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8) |
| 5 | ein USE-Rumpf mit TAKE-Bindung; Munition je Besitzer; TAKE von zugänglicher Leiche; exakter Münzleser; Zahlungsevidenz; Zeilenstatus, eine Zuordnung, atomares Paket, Vorrat und Preisgrenze an der Buchungsgrenze; Begleiterhandel aus beiden Börsen | 316, 354, 355, 358–363, 365, 368 | [`ddd544fd`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddd544fd4fc41981abc574d3c072f312002f6f4c) |
| 6 | ein Profilpfad für sechs Stellen; Beute mit Rang des Stücks; typisierte Felder vor Namen; eindeutige Vorlagen; E1-N1 mit 10/60/25/5/0; W3-a | 107, 169, 170, 316, 364 | [`a0982660`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a098266051af8966888061ca72b1aac95a1c1fcb) |
| 7 | Training zählt für die Spielweise; Fortsetzung des einen offenen Ziels; gleichwertige Quelle (`growth.bound`); `#abandon` mit HUD-Knopf; kein `#assign` im Kampf | 356, 357 | [`e2de7f9d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2de7f9daadde89133f674e40c5ebcf5525f52d7) |
| 8 | Kontextquellen-Register (45 Quellen, Klassen P/R/S/K); `packPlan` mit Pflichtfeldern, Regelkontingent 800, flexiblem Budget 2.400; gemeinsame Personenauswahl; geschützte Pflichtangaben; Entfalldiagnose | 322, 324, 331, 332, 341, 343, 352 | [`65286c80`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65286c807214ffaa32a12d0b80e12e3dc558e40e) |
| 9 | Personen- und Gegenstandsauflösung vor den Kappen; gestufte Verzeichnisse; GEAR MARKET situativ | 267, 323, 325, 333, 334 | [`091d9cf9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/091d9cf94bb053e8b0a508eb63deaf8589338933) |
| GR1 | 15 Korrekturen (§4.1) | – | [`3fc13988`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3fc1398882ce3594d2dcbf8fbb3931c507390bd1) |
| 10 | gemeinsamer Hinweisplatz mit Sperre; Weltbeleg; Spielarten und Ortsmotive aus dem vorhandenen Wurf; Motivgedächtnis; Anschlusshinweis; Gesprächsschutz | 60, 61, 68, 134, 135, 142, 148, 324 | [`1f8f09d6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1f8f09d65542ffb37893896ee37ae769b8abd387) |
| 11 | Gewaltgrenze (Haltung nur mit Art und Beleg); Haltungsnotizen R1; soziale Spanne; Absichten (Thread-Art `plan`); F12 typisiert; C-Hinweisquellen; Einladung mit Geschichte und Wiederholungssperre; eigenes Anliegen; ein Absatz im Narratorvertrag | 88, 89, 91, 92, 95, 97, 98, 136–147, 309, 314 | [`5cfdca91`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5cfdca91693d55cf1301e58338379c8c7b95f436) |
| Doku | gemeinsamer GPT-Abgleich zu Gegenreview 1 und S1–S15 im Etappenprotokoll (Nutzer) | – | [`bfedc017`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bfedc017d60123d8aef280fc05c0f1abd8349c93), [`2574dcd1`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2574dcd14521aed64ebcc13e15f68b657eeb3eb4), Merge [`ff97b940`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ff97b940383e9df301b52e294594928de3af55b2) |
| 12 | R1/R2/R5/V3 und stabiler Vertragsschlüssel; Ankerkern; gemischte Auswahl; Vertrag v2 mit REACH/RECOVER und Adaptern; variabler Brettplatz mit Ersatzjagd; Einrasten in Eventreihenfolge, nie hinter einem Halt; Teilabrechnung T1 nur auf Wahl; I-P0 | 117, 118, 120, 121, 123–125, 174, 202, 227, 286, 287, 351 | [`87016676`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/870166760bc48a9dbb1e1db92a509363cda881db) |
| 13 | Eigenart von fünf Inhaltssiedlungen (Startstädte zuerst) mit Schema; Zeile bei Erstankunft, Kurzform bei Wiederkehr; Startstadt gilt als besucht | 155, 221, 290, 295, 304 | [`fdb3ae4c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fdb3ae4c508817617adc0846ddce30b9638c2435) |
| GR2 | 20 Befunde, Korrekturen (§4.2) | – | [`eb7bf81a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1) |
| 14 | Version, Node-Suite, Replay-Abnahmeliste, Offline-Integration, Dokumentation | – | [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) |

Schnittpunkte: nach Etappe 7 Stabilisierungsstand, nach Etappe 9 zusätzlich Kontextarchitektur. Beide sind Sicherungen, keine installierbaren Freigaben.

## 4. Gegenreviews

### 4.1 Gegenreview 1 (nach Etappe 9)

**Verfahren:** drei unabhängige, ausschließlich lesende Reviewer mit frischem Kontext auf `502b4c76..091d9cf9`, ohne Zusammenfassung des Implementierers. Schwerpunkte: Zustand/Events/Reise/Dungeon; Geld/Besitz/Autorität/Lernen; Kontext/Wissen/Identität. **Ergebnis:** 15 Befunde, alle mit der kleinsten Gegenprobe bestätigt (rot an einer `git archive`-Kopie von `091d9cf9`) und minimal behoben. Keine Versionsanhebung, kein neuer Schalter.

| Nr. | Befund | Korrektur | Test |
|---|---|---|---|
| 1 | ENT-350 Partyarbeit vor der Annahme gezählt | nur nach dem letzten Aktiv-Eintrag besiegt (`sinceTaken`) | `r281_gr1_state` |
| 2 | ENT-311 Etappe ungleich PULSE-Fenster | `auth.pulse.leg`; Halt geht vor | `r281_gr1_state` |
| 3 | ENT-347 Abgelaufene per `enter` zurück | `bringIn` weist `entity.expired` ab | `r281_gr1_state` |
| 4 | ENT-358 USE nach TAKE verbraucht Kaufware | `boughtIds` an `bookPurchase`; Kauf ist keine TAKE-Ankunft | `r281_gr1_trade` |
| 5 | ENT-355 Begleiter ohne Börse | Fehler vor jedem Event | `r281_gr1_trade` |
| 6 | ENT-360/361 Kauf am Reiseziel ohne Prüfungen | dieselben Prüfungen wie `buy` | `r281_gr1_trade` |
| 7 | ENT-354 Gebot je Zeile | `closeLines`; Gesamtpreis nur ohne abgerechnete Zeile | `r281_gr1_trade` |
| 8 | Lernfortsetzung bei gewöhnlicher Tätigkeit | nur bei Lernbezug oder ohne `what` | `r281_gr1_trade` |
| 9 | ENT-359 „and a half <Ware>“ | Bruch nur am Ende der Münzphrase | `r281_gr1_trade` |
| 10 | Kurzname bindet ohne Beleg (hoch) | Ruf- oder Nachname nur mit Beleg | `r281_gr1_context` |
| 11 | Namenswissen aus der Auflösung (hoch) | `known_name` nur über das Quellenmodell | `r281_gr1_context` |
| 12 | zweites Stück bei einer Person abgelehnt (mittel) | „existiert bereits“ nur bei Weitergabe | `r281_gr1_context` |
| 13 | Ortserwähnung per Namenswort ungeschützt (mittel) | eindeutiges Namenswort schützt den Ort | `r281_gr1_context` |
| 14 | V3 nutzt neues Budget (gering) | `budget` und `flexBudget` getrennt | `r281_gr1_context` |
| 15 | Katalogköpfe nicht registriert (gering) | `CATALOG_HEADS`: 34 P/X-Köpfe | `r281_context_register` (erweitert) |

### 4.2 Gegenreview 2 (nach Etappe 13)

**Verfahren:** drei unabhängige, ausschließlich lesende Reviewer ohne Zugriff auf Protokoll, Commitnachrichten oder Fremdreviews: (1) Vertrag v2 und Anker, `3fc13988..fdb3ae4c` (7 Befunde); (2) Hinweisplatz und soziale Schicht, `3fc13988..fdb3ae4c` (10); (3) Querschnitt, `502b4c76..fdb3ae4c` (3, davon Nr. 18 gleich Nr. 2). Rot je Ursache an HEAD-Abzug bzw. Vorstand-Kopie. **Ergebnis:** 20 Befunde, 19 eigenständig: 17 bestätigt und behoben, Nr. 16 teilweise bestätigt, Nr. 17 bestätigt und als Grenze dokumentiert. Keine Versionsanhebung, kein neuer Schalter; Narratorvertrag und `content/*` unverändert.

| Nr. | Befund | Status | Korrektur, Test |
|---|---|---|---|
| 1 | `quest.ready` v2 bucht Partyanspruch; Hälfte vom Ausschreibungslohn | behoben | Erinnerung statt Anspruch; Hälfte = floor(gezahlt/2); `r281_gr2_settle` |
| 2/18 | getragenes RECOVER-Objekt gilt als verloren | behoben | `wornByPc`/`goneForGood`; Abgabe legt ab; `r281_gr2_anchor` |
| 3 | Teilstufe abrechnen und aufgeben abseits der Halle | behoben | Warten nur bei abrechenbarer Abgabe; `r281_gr2_settle` |
| 4 | Ankerbindung prüft Halter nicht | behoben | Halter PC, anwesend oder Suchbereich; `r281_gr2_anchor` |
| 5 | Neuausschreibung nutzt abgegebenen Anker | behoben | Ersatzjagd; `r281_gr2_anchor` |
| 6 | HUD sperrt T1 bei unmöglichem Vollziel | behoben | `contractSettlement` im HUD; `r281_gr2_settle` |
| 7 | ungelesene Ausschreibung angenommen, Ort unbekannt | behoben | Annahme bucht Lesen und Ort; `r281_gr2_anchor` |
| 8 | Absprache doppelt (B und C) | behoben | ein Schlüssel `agreement:<id>@<status>`; `r281_gr2_hint` |
| 9 | Panelzüge buchen Hinweis samt Sperre | behoben | `panelUnlessOpen`; `r281_gr2_hint` |
| 10 | Gefahrenfenster mit Hinweis | behoben | `dominates(w)`, Logscan-Invariante; `r281_gr2_hint` |
| 11 | Einladungssperre löst sich durch Ort, Stufe, fremden Auftrag | behoben | Schlüssel {status, goals, terms, own}; `r281_gr2_social` |
| 12 | geheimer Wohnort oder Beruf im Personenhinweis | behoben | Sichtbarkeitsfilter; `r281_gr2_hint` |
| 13 | Envelope verspricht Feindschaft durch Worte | behoben | „harm or hostility in deed“; `r281_gr2_social` |
| 14 | kurze Rast beginnt neue soziale Spanne | behoben | Rast zählt mit Dauer, Nacht immer; `r281_gr2_social` |
| 15 | drei optionale Anlasszeilen | behoben | höchstens zwei, Motivzeile weicht; `r281_gr2_hint` |
| 16 | Plan im Journal ohne Gehörtsein | teilweise bestätigt | „gehört“ nur vor dem Gehen; „außer Hörweite“ → §9; `r281_gr2_social` |
| 17 | Planfenster zur Abfahrts- statt Ankunftszeit | bestätigt, nicht behoben | Ankunftsminute nicht deterministisch; Grenze kommentiert; Probe p17 |
| 19 | Katalog zeigt nach Teilkauf das volle Los | behoben | `leftText` für Katalog und TRADE HERE NOW; `r281_gr2_catalog` |
| 20 | Vertragsregeln widersprechen der Teilabrechnung | behoben | Wortlaut wie `cmd-1.10`-Notiz; `r281_gr2_settle` |

Gegenprobe des Orchestrators nach der Runde: alle `r281_*` plus Namens-Grep der betroffenen Bereiche, 105 Dateien, 868/868 grün.

### 4.3 GPT-Ergänzung zu Gegenreview 1 und Nutzerentscheidungen S1–S15

Der Nutzer hat nach Etappe 11 einen [gemeinsamen GPT-Abgleich](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1149) an das Etappenprotokoll angehängt (Vergleichsstände `091d9cf9`, `3fc13988`, `5cfdca91`). Er stimmt den 15 Korrekturen aus Gegenreview 1 zu und führt 52 GPT-Kennungen aus neun Etappen in neun Ursachenbereichen: B.1 Integrität und Revisionsabhängigkeiten, B.2 Reise/Etappe/Dungeon, B.3 Personenidentität und Wissensquelle, B.4 Gegenstand und Besitz, B.5 Handelsautorität und Projektion, B.6 Ausrüstungsprofil, B.7 Lernen und UI, B.8 Kontextschutz F5a/F5b, B.9 Kampfband; dazu abweichende Bewertungen C.1 (ENT-350 im selben Zug), C.2 (ENT-333 zweites Stück), C.3 (Abnahmestärke der Kontextmessung).

**In .281 nicht umgesetzt.** Die Ergänzung beauftragt ausdrücklich keine Änderung innerhalb von .281. Gegenreview 2 lief ohne Kenntnis davon. Nachweisbare Überschneidung: Gegenreview 2 Nr. 19 behebt die Restanzeige nach Teilkauf im Katalog und in TRADE HERE NOW (Teil von E9-06); die übrigen Projektionsfälle aus E8-02/E9-06 sind nicht bearbeitet. Ein GPT-Abgleich der Etappen 10–13 steht laut Ergänzung noch aus.

| ID | Wahl | Kurzregel | Einordnung in .281 |
|---|---|---|---|
| S1 | B | intelligente Gegner dürfen gefährliche Fernkämpfer verfolgen | zurückgestellte Kampfgeometrie (FV3, User22 U2/U3); Korrekturpatch |
| S2 | C | Sprint als Ganzzugaktion | wie S1 |
| S3 | A | vorerst keine Bindung, kein Abfangen | Erhaltentscheidung; in .281 nichts geändert |
| S4 | A | Fluchtregel unverändert | Erhaltentscheidung; in .281 nichts geändert |
| S5 | A | Aufheben außerhalb des Kampfes am gemeinsamen Ort | beantwortet Etappe 5 „Bandgrenze für Leichen“ |
| S6 | B | gleiche Waffenwertetabelle für Spieler und NPC | beantwortet I1 (Etappe 6 nur protokolliert) |
| S7 | B | unspezifizierte Waffe bei Erstausstattung rangpassend | beantwortet Etappe 6 „gezeigte Waffe ohne Rang“ |
| S8 | A | ehemalige Abenteurer erhalten rangpassende Ausrüstung | beantwortet Etappe 6 „ehemalig/arm“ |
| S9 | B | identisch abgelehnte Einladung erst bei relevanter Änderung | beantwortet Etappe 11 Nr. 6; Gegenreview 2 Nr. 11 hat genau diese Lesart bereits umgesetzt |
| S10 | B | Anker auch bei dauerhafter Anwesenheit über bedeutsame Erfahrung | beantwortet Etappe 11 Nr. 2 „Gewohnheitsbeleg ohne Rast“ |
| S11 | B | soziale Feindschaft und Kampfhaltung getrennt | beantwortet Etappe 11 Nr. 1; C-1-Gewaltgrenze und Gegenreview 2 Nr. 13 liegen auf dieser Linie |
| S12 | A | Lernziel im Kampf aufgebbar, Attributverteilung gesperrt | entspricht dem in Etappe 7 Gebauten |
| S13 | B | Angebote während der Begegnung verbindlich, später neuer Preis | beantwortet Etappe 5 „Angebotsablauf (U6)“ |
| S14 | B | geeigneter Anfängerauftrag auf dem Startbrett | Brett/D1a (Etappe 12 offen: T02 nur im nicht offenen Profil Pflicht) |
| S15 | A | Aufgabe nur über HUD und `#abandon` | entspricht dem in Etappe 7 Gebauten |

S-Kürzel sind lokale Entscheidungsreferenzen der Ergänzung, keine Register-IDs. Keine davon ist als in .281 umgesetzt auszugeben; Übereinstimmungen mit Gebautem sind im Korrekturpatch zu bestätigen.

## 5. Prüfungen

### 5.1 Rot/Grün je Etappe

„rot“: am Ausgangsstand `502b4c76` bzw. an der genannten Vorstand-Kopie; „Soll“: Sollnachweis neuer Mechanik (Modul fehlt am Ausgangsstand). Bestandstests: die je Etappe per grep betroffenen, gezielt ausgeführt.

| Etappe | neue Prüfdateien (Tests) | rot / Soll | betroffene Bestandstests |
|---|---|---|---|
| 1 | `r281_f0` (4), `r281_integrity` (1), `r281_invariants` (6), `r281_mutations` (3) | f0, integrity rot; invariants 6/6 rot; mutations 2/3 rot, M4′/M3′/M5 auch am Ausgang grün (Schutzgrenze) | 236 Dateien 2.647/2.647; Korpus 44 Chats in 1,1 s ohne Verstoß |
| 2 | `r281_travel_leg` (7) | 6 rot, 1 Schutz | 146 Dateien 1.751/1.751; `tests/replay` 88/88; `replay:check` 0 nicht akzeptiert; modern-Replay identisch zu .280 |
| 3 | `r281_dungeon_instance` (6), `r281_dungeon_way` (6), `r281_dungeon_lifecycle` (4) | rot; lifecycle T1–T3 in basisverträglicher Variante, T4 Soll | 195 Dateien 2.297/2.298 (der eine Ausfall `user09_10_daily` seit Etappe 1, nachgetragen, §5.2) |
| 4 | `r281_evidence` (3), `r281_combat_choice` (5), `r281_share_watch` (5) | alle rot | 35 Dateien 441/441 |
| 5 | `r281_use_ammo` (5), `r281_money` (3), `r281_trade` (6) | rot, trade 6/6; weitere Teilfälle per Kurzprobe | 175 Dateien 2.051/2.051; UI-Handel 81/81 |
| 6 | `r281_profile_path` (3), `r281_e1` (4) | rot; e1 0/4 | 197 Dateien 2.189/2.191 (2 rot: `replay.test.js`, wie am Vorstand) |
| 7 | `r281_learning` (6) | 0/6; Fable p02/p03/p08 rot → grün, p07/p09 bytegleich | 83 Dateien 800/800; 36 `#assign`-Dateien 525/525; `replay.test.js` 31/33 wie zuvor |
| 8 | `r281_context_register` (12, nach GR1 13), `r281_context_people` (9), `r281_context_semantic` (2) | rot an base280; semantic 0/2 | 82 Dateien 1.089/1.089 |
| 9 | `r281_resolution` (5), `r281_directories` (5) | resolution rot; directories Soll | 182 Dateien 2.252/2.252; `replay.test.js` 31/33 |
| GR1 | `r281_gr1_state` (3), `r281_gr1_trade` (6), `r281_gr1_context` (5); `r281_context_register` +1 | rot an Kopie `091d9cf9` | 133 Dateien 1.689/1.689; 80 weitere 871/871; `replay.test.js` 31/33 |
| 10 | `r281_hint_slot` (8), `r281_b2` (7) | Soll (strukturell rot) | 427/427; Unit content/rules/context 34/34 |
| 11 | `r281_c1` (8), `r281_c2` (9), `r281_c3` (5) | c1 T1/T5, c2 T1 rot; c3 T1/T2 Rotprobe an base280; B-02 Schutz; übrige Soll | Party/C 64/64; Kontext/Hinweis/Invarianten 117/117; Vertragstests 132/132; Replay/UI 20/20; weitere 35/35; Anpassungen 58/58 |
| 12 | `r281_anchor_core` (6), `r281_contract_v2` (6), `r281_contract_settle` (7), `r281_prompt_hygiene` (1), `r281_d1a_acceptance` (1) | anchor_core T1/T2/T3/T6 rot; prompt_hygiene rot; Halbabrede K1.1 bestätigt (25 statt 12); übrige Soll | Etappen- und Schutztests 81/81; 60 und 74 Dateien grün; Prompttexttests grün |
| 13 | `r281_settlement_identity` (3) | Soll (strukturell rot) | 52 Dateien 523/523 |
| GR2 | `r281_gr2_settle` (4), `r281_gr2_anchor` (4), `r281_gr2_hint` (5), `r281_gr2_social` (4), `r281_gr2_catalog` (2) | rot je Ursache; Nr. 17 nur Probe | alle `r281_*` (41 Dateien) 205/205; Schutzsatz 185 Dateien 1.969/1.969 in rund 51 s |
| 14 | `r281_campaign` (1) | Sollnachweis (neue Kampagne), 1/1 grün | volle Suite 4215/4215 |

Etappe 0 ohne neue Tests (keine Produktänderung). Mehrzeit der Integritätsprüfungen in `npm test` rund +1,8 s.

### 5.2 Angepasste Tests, jeweils mit Begründung am Test

| Etappe | Test | Grund |
|---|---|---|
| 1 | `fix153_gear_identity` | genau zwei historische S1-Paare |
| 1 | `patch9d` | `career.repeated` |
| 1 | `mechanical262` | linearer Prüfer `checkRecord` |
| 1 (nachgetragen in 3) | `user09_10_daily` Test 1 | `habitatPlace`: derselbe Jagdort statt zweitem gleichnamigem Ort; Ablehnung mit Reparaturhinweis, Ortseinmaligkeit zusätzlich geprüft |
| 3 | `patch8 (3)` | ENT-344: Auftrag bleibt aktiv statt failed |
| 3 | `fix157` (2) | ENT-350: Gutschrift und Texte |
| 3 | `patch_batch3` (3) | Zustandsfixture erhält die Gutschrift wie der Fold |
| 4 | `b278_camp` | typisierte Felder statt Wortmuster; Fall ohne Feld ergänzt |
| 4 | Versionsprüfungen `planner_c`, `fix144_finance`, `patch9c_completion`, `tools/st_live/run_c.mjs` | `cmd-1.10`, `plan-c0.3` |
| 5 | `review_4_1` (2) | B16: ein Los von 1 ist kein Vorrat von 3 |
| 5 | `trade_cart_207` | B5: Rest bleibt offen |
| 5 | `patch9c1`, `patch_run17` | B3: beide Positionen als ids |
| 5 | `patch_prebatch99` | Helfer: wieder geöffneter Bestand mit frischen Zeilen |
| 5 | `fix183_e3_v1`, `fix144_finance` | `delta-1.20` |
| 6 | `r281_profile_path` Test 2 | nur Prämisse (Rolle caravan guard behält F-Kit) |
| 6, 12 | `user08_entry_board` | W3-a: Räumung 5/standard mit Audit; Etappe 12 ENT-117/351 |
| 7 | `patch9c1` „9C-1 A“ | `career.recorded` (B9) |
| 7 | `e8_growth` „E8 mixed mode“ | B11: Fortsetzung des einen Ziels |
| 8 | `c278_npc`, `continuity211_absent_recall`, `fix158_continuity`, `npc_e3_compact_lib`, `retrieval_p1` | gemeinsame Personenauswahl, Kontextplan v2 |
| 9 | `npc209_reference_recall` | kein Duplikat `npc.marta` mehr |
| 9 | `fixes_4_1_5` | `extract-5.31` |
| GR1 | zwei Bestandstests (im Protokoll nicht namentlich) | ENT-360/361: Prüfungen beim Kauf am Reiseziel |
| 11 | `fixes_4_2_1`, `gen35_envelope`, `livetest_0930_patch`, `npc_e3`, `patch_protect107`, `planner_c4`, `npc_pulse_cards`, `npc_pulse_runner` | Haltung nur mit Art und Beleg |
| 11 | `c278_npc` K-05, `r281_hint_slot` | C-Quellen am Hinweisplatz |
| 11 | `r281_c1` T7 | Hinweisgrenze 90 → 105 Tokens wegen agenda-Klausel |
| 12 | `patch841`, `patch_f_progression`, `patch_run14_board`, `gen35_ownership`, `r281_context_register` | ENT-117/351, neue Quelle `contract_scene`; Byte-Digests der alten Packung unverändert |
| 13 | `r281_context_register` | `LEGACY_ORDER` um `settlement_character`; zwei Digests neu (+51 Tokens Kurzform) |
| GR2 | `r281_b2` | Nr. 8: ein Sperrschlüssel für B und C |
| GR2 | `r281_c3` B-03 | Nr. 11: fremder Auftrag sperrt weiter |
| GR2 | `r281_c1` T5 | Nr. 14: 30-Minuten-Rast beginnt nichts, 150 Minuten schon |
| GR2 | `planner_c4`, `r281_context_register` | Nr. 13: Envelope-Wortlaut; 14 Digests neu, mit altem Wortlaut gegengeprüft |
| 14 | `tests/replay/replay.test.js` | Abnahmeliste `accepted_r281.json` (383 Records, 17 Ursachenklassen); CURRENT und R281-Vererbung wie bei .280; neuer Listentest. Keine Assertion abgeschwächt |
| 14 | `tools/st_live/campaign279_smoke.mjs` (Hostprüfung) | Mock-Extractorantwort meldet den an der Halle getroffenen Lehrling jetzt mit `at: HALL` (seit .280 gehört ein Neuer ohne Ort dem PULSE-Fenster, Engineverhalten an .280 und .281 gleich); Prüfung unverändert; optionale Haken für `campaign281` |

Laut Protokoll wurde kein Test abgeschwächt; Integritäts-, Autoritäts-, Save-, Reload- und Revisionsgrenzen blieben zwingend.

### 5.3 Gesamtprüfungen

- **Während der Etappen:** nur gezielte betroffene Tests (§5.1), keine Vollsuite, wie beauftragt.
- **Node-Suite, erster Lauf** am Stand Gegenreview 2 plus Version: 4213 Tests, 4211 grün, 2 rot. Beide roten sind Replay-Fingerabdrücke in `tests/replay/replay.test.js`; das Protokoll führt sie seit Etappe 5 als rot und ordnet sie als Fingerabdrücke geänderter Mechanik ein.
- **Node-Suite, final:** 4215/4215 grün am Abschlusscommit (zweiter und letzter voller Lauf; 0 rot, 0 übersprungen). Erster Lauf 4211/4213 (2 Replay-Fingerabdrücke), behoben durch die Abnahmeliste. Produktkorrekturen in Etappe 14: keine (nur Version und Revisionszeile).
- **Replay:** 2235 Fälle, 1478 abweichend gegen die Baseline .126, alle mit exaktem Fingerabdruck abgenommen, 0 offen; `accepted_r281.json` (erbt von `accepted_r280.json`) nimmt 383 Records neu ab – 17 Ursachenklassen (protocol 233, semantic 93, mechanical 57), jeder Record einzeln nachgewiesen; `replay:check --categories` ohne `unexplained`. Vorstand: das .280-Replay (`502b4c76`) ist fingerabdruckgleich mit der Kette `accepted_r280.json` (1473/1473). 378 der 383 Records sind geänderte bereits abgenommene, 5 neu abweichende (b17-rogue#16, b17-rogue#20, b17-warrior#110, b17-warrior#212, b19-warrior#70). 367 Records ergeben nach gezieltem Entfernen genau der benannten Änderung wieder ihren vorigen Fingerabdruck; 16 sind pfadweise gegen den .280-Record geprüft (10 davon zusätzlich bis zum vorigen Fingerabdruck wiederhergestellt). Kein Produktfehler.

  Abweichungen nach Ursache (Stichprobe je Klasse; „FP“ = voriger Fingerabdruck; ein Record kann mehreren Klassen angehören):

  | Klasse (.281-Ursache) | Kat. | Records | Stichprobe | was abweicht | Nachweis |
  |---|---|---|---|---|---|
  | Etappe 4 V1, cmd-1.10 activity.watch/shelter | protocol | 149 | b16-rogue-sale#55 | `watch: null`, `shelter: null` im interpretierten Kommando | Entfernen → FP (144; 5 einzeln) |
  | Etappe 12 C, cmd-1.10 `quest.turn_in.partial` | protocol | 58 | b17-mage#53 | `partial: null` | Entfernen → FP (58) |
  | GR1 ENT-311 (Reise-Etappe) | protocol | 115 | b16-rogue-sale#13 | `auth.pulse.leg` | Entfernen → FP (114; 1 einzeln) |
  | delta-1.20-Echo (E11 regard, E12 anchor) | protocol | 13 | b17-rogue#218 | `regard: null` bzw. `anchor: null` im Item abgelehnter memory/object.new | Entfernen → FP (13) |
  | Etappe 3 B1/V5, Dungeoninstanz | protocol | 6 | b17-rogue#178 | `instance` l1c1 (+`cycle`) an established/part/slot/cleared | Entfernen → FP (6) |
  | Etappe 6 A S3, Profil-Schnappschuss | protocol | 11 | b19-rogue#41 | `item.equipped.item.profile` | Entfernen → FP (11) |
  | Etappe 10 2F/2D und Etappe 11 C-2, Hinweisplatz | semantic | 89 | b17-mage#207 | IF-IT-FITS-Zeile `occasions`, `auth.hint`/`auth.pulse.hint` (B 14, C 75) | Entfernen → FP (88; 1 einzeln) |
  | Etappe 10 2A/2B, Weltbeleg/Spielart/Ortsmotiv | semantic | 24 | b17-warrior#193 | `anchor`/`cue`/`place_motif` offener Fenster; p, roll, kind gleich | Entfernen → FP (24) |
  | Etappe 5 U4, unbelegte Grenze (Text) | semantic | 2 | b17-warrior#267 | `no_price` → `limit not proven`, Zeilentext; Status gleich | Pfadvergleich .280 |
  | Etappe 5 B5/S4, Positionen | mechanical | 20 | b17-warrior#75 | `offer.closed.lines`: Rest bleibt offen. Folge in #143: Ablehnung des Rests resolved und `declined` statt „no open offer“ | Entfernen → FP (19); #143 per Pfadvergleich |
  | Etappe 5 B5/B16, Handbuchbestand | mechanical | 2 | b19-mage#171 | kein `offer.closed` des Gilden-Handbuchangebots | Wiedereinsetzen → FP (2) |
  | Etappe 6 E1-W3 (W3-a) | mechanical | 21 | b17-mage#71 | Räumung 5/standard statt Generatorwert, `quest.audit`, Brettzeile „quest level 5“; Lohn gleich | Rückrechnen aus audit → FP (21) |
  | Etappe 12 A R1/ENT-351, Brettwissen | mechanical | 15 | b17-warrior#159 | Jagdort bei Buchung `unknown`; bestätigtes Lesen → `place.updated` reported (Gildenaushang) | Rücksetzen → FP (15) |
  | Etappe 11 C-1 ENT-143, Gewaltgrenze | mechanical | 7 | b17-warrior#212 | Haltung ohne Kampfhaltung → `attitude_social` statt relation.set/changed; ID-Zähler | Wiederherstellen → FP (7) |
  | Etappe 5 U4 und GR1 ENT-360/361, Kauf am Ziel | mechanical | 2 | b16-rogue-sale#79 | pending statt arrive_and_price, kein `decision.opened`, harter Halt ohne PULSE-Wurf | Pfadvergleich .280 |
  | Etappe 7 B9, Trainingsstil | mechanical | 1 | b19-mage#175 | `+career.recorded` (Control +1) | Entfernen → FP |
  | Etappe 9 F5b A und GR1 ENT-323, Namensauflösung | mechanical | 1 | b18-rogue#366 | „Tam“ → `npc_identity`, Fakt → `npc_continuity`; npc.tam samt Folgeevents fehlt | Pfadvergleich; `resolvePersonRef` am Vorzustand = ambiguous [tam_weldon, tam_breech] |

  Ohne Record-Wirkung im Replay: Versionsanhebung, `extract-5.31`, F5a-Kontext, `board-5.6`, I-P0, Etappe 13 und der Absatz im Narratorvertrag (das Replay vergleicht Records, keine Prompts). Das Modern-Replay mit Prompt-Fingerabdrücken (`npm run replay:modern`) gehört nicht zur Replay-Kette der Suite und lief nicht; die im Protokoll erwarteten Prompt-Abweichungen (GEAR MARKET kompakt, Engineblock, `party_decision`, Siedlungszeile, Envelope-Wortlaut, OFFERS-Rest) sind damit nicht verglichen.
  Neuer Entscheidungsbedarf aus dem Replay (`b18-rogue#366`): Bei zwei bekannten Namensvettern bleibt ein neuer bloßer Rufname auch mit `distinct_from` auf einen der beiden mehrdeutig, obwohl die Korrekturzeile `distinct_from` empfiehlt (Etappe 9/GR1; Vertrags- bzw. Designfrage, nicht gebaut).
- **Offline-Integration (a):** Node-Hostkampagne `tests/v4/r281_campaign.test.js` mit geskriptetem Planner, Extractor und Brett für Vertrag v2/Anker, Reise/Halt, Handel/Besitz, Dungeonlebenszyklus und Revision: 1/1 grün – eine neue Kampagne im Node-Hostpfad: Gilde, Brett mit Vertrag v2 (REACH, Anker), Reise mit PULSE-Halt und Fortsetzung, REACH und Abrechnung an der Theke, Teilkauf eines Loses, Swipe/Regenerate/Edit ohne Doppelbuchung, JSON-Speichern/Laden, Dungeoninstanz betreten und verlassen; je Schritt nur die erwarteten Modellaufrufe (16 plan, 18 extract, 1 board). Bereits in Etappe 12 belegt `r281_d1a_acceptance` eine neue Kampagne im Node-Hostpfad mit Brett, Anker, Swipe, Regenerate, Teilabrechnung, Speichern, Laden und Fortsetzung.
- **Offline-Integration (b):** genau ein isolierter ST-Lauf `campaign281` mit Mockprovider (Start, Speichern, Neuladen mit gleichem mechanischem Zustand, Fortsetzung, Edit, Swipe, Regenerate, geänderte Host- und Aktionsentwurfsschnittstellen). Vorprüfung `npm run smoke:st:check`: bereit. Ergebnis: OK 62/62 im zweiten Lauf, 0 Seitenfehler, kein Providerrequest (erster Lauf 61/62 wegen einer seit .280 veralteten Mock-Antwort im Smoke-Skript; kein Produktfehler, Mock korrigiert, Prüfung unverändert) ([Notizen](abnahme_281/README.md)).
- **Nicht ausgeführt, wie beauftragt:** Providerrequests, natürliche Spieltests, weitere Hostmodi (z. B. `line279`), Simulationen, Langläufe, 5.000er-Läufe, pauschale Wiederholung der Fable-Proben, zusätzliche Replay-Serien.

## 6. Messungen vor und nach

Alle Messungen offline auf der CPU des Containers, ohne Modell und Provider. Schätzverfahren: Rollen- und Textgrößen aus Etappe 0 mit Zeichen/4,3 („Z/4,3“), Blockmessungen mit `tools/context_measure.mjs`, Einzelzeilen und T17 mit `estimateTokens`. Werte verschiedener Verfahren sind nicht direkt vergleichbar.

### 6.1 F-M0 (Etappe 0, vorher)

| Messung | Ergebnis |
|---|---|
| Erzählerblock .279 gegen .280, Budget 1.400, 1.070 Züge | identisch: Mittel 1.567 Tokens; Entfälle lore 828, relevant 830, settlement 201, present 186, dungeon 125, goals 111 |
| Abschnittsbelegung bei großem Budget (je 30 Züge aus vier 1.000er-Läufen) | relevant ~1.280, lore 345–424, present 152–474, party 108–165, npc_continuity 122–169 Tokens |
| feste Texte | Erzähler-Gearmarkt ~786, Katalog GEAR MARKET ~423, Situationsregeln 37–63 Tokens |
| Rollen statisch .280 | Planner-System 11.178, im Kampf 4.393; Extractor-System 12.913; Narratorvertrag v4 8.960; Brett (Novice) System 1.697, Nutzerteil 223 |

**Fehlt:** 5.000er-Wachstum und Personenkontinuität bei 5.000 Nachrichten am Ausgangsstand (Langläufe auf Nutzeranweisung abgebrochen; es gelten die .279-Werte aus Fachplan F, da die Kontextpfade .279 → .280 unverändert sind). Host-, World-Info- und natürliche Messungen nicht beauftragt.

### 6.2 Kontextbudget F5a, ENT-322/343 (Etappe 8)

Dieselben 1.070 Züge, Ausgangsstand gegen Etappe 8.

| Kennzahl | alt 1.400 | v2 1.400 | **v2 2.400** | v2 3.200 |
|---|---|---|---|---|
| Tokens Median / p95 / max | 1.524 / 2.034 / 3.043 | 1.972 / 2.620 / 3.408 | **2.260 / 3.054 / 4.278** | 2.477 / 3.322 / 4.605 |
| Überlaufzüge | 237, ohne Warnung | 0 | **0** | 0 |
| Pflichtabschnitt verdrängt | – | 0 | **0** | 0 |
| M-S Szenenkern | 378/378 | 378/378 | **378/378** | 378/378 |
| M-K KNOWN PEOPLE außerhalb von Kämpfen | 54,6 % | 100 % | **100 %** | 100 % |
| M-E RELEVANT | 20,7 % | 100 % | **100 %** | 100 % |
| M-Sem (22 Lagen, 86 Fakten) | 75/86 | 86/86 | **86/86** | – |

- **Gewählt 2.400:** v2 1.400 verdrängt außerhalb von Kämpfen noch Szene und Kontinuität (present 4, party 7, Siedlung/Dungeons 3, goals 3, relevant 14, lore 20). 2.400 verdrängt keine S-Quelle. 3.200 bringt nur 3 + 1 Kürzungen zusätzlich bei +206 Tokens im Mittel; ein belegter Zusatzbedarf nach F-P4 A+ fehlt.
- **Gesamtgröße:** Engineblock im Mittel +752 Tokens; mit dem durchschnittlichen Narrator-Input von User21/User22 (~11.400) ergibt das ~12.200 Tokens im Mittel. Richtwert ~24.000 (Annahme 32.768 Fenster, 4.096 Ausgabe) unverifiziert. Nach GPT C.3 ist daraus kein Maximum ableitbar.
- **M-P:** 298 Pflichtfelder bei flexiblem Budget 0 und Regelkontingent 0, keins verdrängt. Nach GPT C.3 auf bereits gebaute Abschnitte begrenzt.
- **Pflichtrichtwert 900:** in 352 Zügen (33 %) überschritten, nur Diagnose. Regelkontingent 800 in 7 Zügen durch Pflichtregeln überschritten.
- **M-L Personenkontinuität:** vorhandene Chats (bis 401 Nachrichten) 0,13–0,22 ms gegen 0,54–0,94 ms; Skalenprobe in 5.000er-Größe 6,2–8,1 ms gegen 442–460 ms bei gleicher Ausgabe. Ziel ≤ 50 ms über Skalenprobe und Komplexität belegt, ohne echten 5.000er-Lauf.
- **M-WI:** `lorebook_audit` bytegleich.
- **Fehlt:** M-W/M-R/M-N für F5a, Hostzeit, Gesamtprompt je Rolle im echten ST, Providergrenze, Modellverhalten mit größerem Block, natürlicher Spieltest.

### 6.3 Verzeichnisse F5b (Etappe 9)

| Prüfmaß | Ziel | Ergebnis |
|---|---|---|
| M-R Orte | 100 %, 0 Duplikate | 21/21 gekappte bekannte Orte per Name; GO `{new}` → bestehende ID |
| M-R Personen, Dinge | 100 % | jede ID im Text; Schema-IDs mit und ohne Kappen gleich |
| M-N natürliche Ziele | ≥ 95 % | 56/56 (keine Kappe griff) |
| M-W 5.000/1.000 | ≤ 1,2 | Planner ×1,08, Extractor ×1,06 (vor Teil B ×1,54 / ×1,62); Kurzprobe auf .279-Zählgrößen |
| Wissensleck | 0 | 0 (Test) |
| Schalter aus | Verzeichnisse .280 | 58 Zustände bytegleich |

Modern-Korpus (89 Zustände): keine Kappe greift; Katalogtext Planner −17,9 %, Extractor −9,0 %. `scaling262` mit 1.000 Orten: 97.127 / 156.299 → 7.059 / 9.929 Zeichen, Bauzeit gleich. **Fehlt:** echter 5.000er-Lauf; die Grenzen nach GPT C.3 (Zählgrößenprobe, keine Modelltokens) gelten.

### 6.4 Promptwachstum je Rolle

| Rolle | vorher (.280) | Änderung in .281 | Beleg / fehlend |
|---|---|---|---|
| Planner, System | 11.178 (Z/4,3) | Regel 8b mit Beispielen (Etappe 4); Kampfnotiz zu `#assign` (Etappe 7); I-P0 −2 Zeichen | Größe am Endstand fehlt (in Etappe 14 nicht gemessen) |
| Planner, Katalog | – | gestuft; GEAR MARKET kompakt 195 statt 1.817 Zeichen; Modern-Korpus −17,9 %; M-W ×1,08 | Messblatt F5b |
| Extractor, System | 12.913 (Z/4,3) | Etappe 10: 12.942 → Etappe 11: 13.108 (+166; Ziel T-02 ≤ +80); I-P0 −10 Zeichen | Verfahren der Etappe-10/11-Werte im Protokoll nicht angegeben; Endstand fehlt |
| Extractor, Katalog | – | gestuft; Markt kompakt 1.147 Zeichen; Modern-Korpus −9,0 %; M-W ×1,06 | Messblatt F5b |
| Narratorvertrag (Karte) | 8.960 (Z/4,3) | +111 Tokens (`estimateTokens`, Etappe 11), Revisionszeile | Protokoll Etappe 11 |
| Erzählerblock (Engine) | Median 1.524 | v2 2.400: Median 2.260, Mittel +752 (Etappe 8); PULSE-Cue-Zeile je offenem Fenster: trace +9 (+24 mit Ortsmotiv), meeting/life/trouble/strange neu 39–70, 2E +31; Hinweis 47–68, Motivzeile 25–60, Korpus 1 Zug +54 (Etappe 10); Siedlungszeile voll 95–130, kurz 46–67, Korpus +3,25 je Zug (Etappe 13) | Messblätter F5a, E10; Etappe 13. Fehlt: soziale Zeilen (Etappe 11) und `contract_scene` (Etappe 12) nicht gesondert gemessen; Kosten der Hinweis-/Motivzeilen in natürlicher Häufigkeit (kein Korpus) |
| Brett | System 1.697, Nutzer 223 (Z/4,3, Novice) | T17 (`estimateTokens`): System variabel 3.071, Zählprofil 2.357 (Zuwachs +714 ≤ 800); Nutzerteil 346 / 251 (≤ 600); Antwort kompakt 606 / 439 (≤ 1.000), lang 1.458 (≤ 1.600); Aufrufkappe 3.000; I-P0 −35 Zeichen | Etappe 12; echte Generatorantwort ohne Provider nicht gemessen; Basis und T17 nicht direkt vergleichbar |
| Interpreter | – | I-P0 +1 Zeichen; `interp-4.6` | Etappe 12 |
| Party-Entscheidung (Einladung) | – | zusätzliche Felder nur wenn vorhanden, ein Systemsatz; weiter genau ein Aufruf (T-03) | Größe nicht gemessen (fehlt) |
| Stadttext (`rules.json`) | – | +26 Zeichen (I-P0, dynamisch) | Etappe 12 |

## 7. Promptänderungen je Rolle

- **Narrator (Vertrag v4):** ein Absatz unter NPC CONTINUITY (Etappe 11), dazu die Revisionszeile `4.3.0-c.6.6.281`:
  > A regard line is that person's own view of Alaric since a moment the story showed, not a score or a side in a fight: play it in what they say and do, never announce it. A plan line is only what someone said they would do: they, like anyone marked NOT YET SHOWN, are here only once the story shows them arrive. An IF IT FITS line is optional, ignoring it is fine, and it brings nothing and nobody; it, a plan or an own concern is never a task, reward or decision for Alaric.
- **Erzählerblock (Engine):** Packung nach Register (Etappe 8) mit Pflichtangaben ENCOUNTER STANDING HERE, LEVEL-Zyklus, TRADE HERE NOW (Rest, Preis, Gegenpartei, Paket, Preisgrenze), Lernquelle, Pfeile; eine Darstellung je Person. Return-Stone-Hinweis in Option, Inventar und USES (Etappe 3). Text der LEARNING-Zeile (Etappe 7). PULSE-Cue mit Spielart, Ortsmotiv und Gesprächszusatz; Hinweis- und Motivzeile (Etappe 10). Haltungsnotizen, Absichten, IF-IT-FITS-Zeilen, Ankunftskarte mit Absicht, sozialer Teil des Begleiterblocks (Etappe 11). `contract_scene` des verfolgten Vertrags (Etappe 12). Siedlungszeile (Etappe 13). WORLD ENVELOPE: Gewaltgrund „harm or hostility in deed“ statt Beleidigung oder Drohung, gleiche Länge (Gegenreview 2 Nr. 13).
- **Planner:** `cmd-1.10` (`activity.watch`, `activity.shelter`; unter derselben Version `offer.accept` mit `lines` in Etappe 5 und `quest.turn_in.partial` in Etappe 12); `plan-c0.3` (Regel 8b); gestufter Katalog und kompakter GEAR MARKET (Etappe 9); OFFERS zeigt nach Teilkauf den Rest (Gegenreview 2 Nr. 19); I-P0-Beispiel.
- **Extractor:** `extract-5.31` gestufter Katalog; `delta-1.20` (`object.new.qty` ≥ 1, `object.new.anchor`); Haltung nur mit Art und Beleg, `memory.regard`, Thread-Art `plan`, typisiertes `changed` (Etappe 11); Zeile PEOPLE WITH HISTORY nur bei Bedarf mit agenda-Klausel; I-P0-Beispiel bei `quest.ready`.
- **Brett:** `board-5.6` variabler Platz mit Ersatzjagd aus derselben Antwort; I-P0-Platzhalter in allen Profilen und Lieferbeispielen; Vertragsregeln zur Teilabrechnung (Gegenreview 2 Nr. 20).
- **Interpreter:** I-P0-Beispiel („smoked fish“).
- **Party-Entscheidung (Einladung):** `history`, `regard`, `anchors`, `concern`, `last_invitation` aus Sicht der Person, nur wenn vorhanden, und der Satz „Past experience with him may weigh either way; it never forces an answer.“
- **Stadttext (`rules.json`):** „travellers from other realms in their own dress“.

## 8. Schalter (alle Standard an)

| Schalter (Einstellung, Oberfläche) | Etappe | Standard | Wirkung; aus |
|---|---|---|---|
| `contextPlan`, „Context plan v2“ | 8 | an | Packung nach Register, Pflichtfelder nie verdrängt. Aus: Packverfahren .280 mit `budget` 1.400 bytegleich, plus mechanisch notwendige Angaben (ENCOUNTER STANDING HERE, LEVEL-Zyklus, Pfeile, Restbestand). Ohne v2 fehlt TRADE HERE NOW (M-Sem 76/86) |
| `contextBudget`, „Flexible context budget, plan v2 (tokens)“ | 8 | 2.400 | flexibles Budget für Szene und Kontinuität (400–6.000) |
| `rulesBudget`, „Rules allowance (tokens)“ | bestehend, ab 8 im Regelkontingent | 800 | Regeltexte einmal je Zug |
| `catalogCaps`, „Directory caps (planner/extractor)“ | 9 | an | gestufte P/X-Verzeichnisse (PLACES 24, ANCESTRY 24, OBJECTS 16, QUESTS 6, PRESENT 12; GEAR MARKET voll nur bei Handel). Aus: Verzeichnisse .280 bytegleich. Die Auflösung aus Teil A hat keinen Schalter |
| `hintSlot`, „Hint slot (optional occasion lines)“ | 10 | an | gemeinsamer Hinweisplatz (B-, ab Etappe 11 C-Quellen) und Motivzeile. Aus: keine optionalen Anlasszeilen, auch bei `#rest`; Fenster, Wurf, Art, Cue, Anwesenheit und Buchungen unverändert |
| `boardVariable`, „Variable board slot (new Guild boards)“ | 12 | an | neue Gildenbretter im Profil `count_hunt_clear_v`. Aus: `count_hunt_clear` wie .280 mit I-P0-Texten; nur Erzeugung neuer Angebote, veröffentlichte und angenommene Verträge laufen über dieselben Handler weiter |

Keine weiteren Schalter. `#audit` (Etappe 1) ist ein Anzeigebefehl, `panelUnlessOpen` (Gegenreview 2) ein interner Aufrufparameter.

## 9. Entscheidungsbedarf

Gesammelt aus Etappen 0–14 und beiden Gegenreviews, dedupliziert. Etappen 0, 1, 2 melden keinen. Spalte S: durch die Nutzerentscheidungen S1–S15 beantwortet (für den Korrekturpatch, nicht in .281 umgesetzt), sonst offen.

| Nr. | Etappe | Punkt | S |
|---|---|---|---|
| 1 | 3 | R8: Darstellung anwesender Altgegner bei erzwungener Erneuerung | offen |
| 2 | 4 | weitere leise Sprechformen nur über ein typisiertes Feld | offen |
| 3 | 4 | Schrift bei genau einer weiteren Person wie bisher als Leser | offen |
| 4 | 4 | Feldform V1 (`activity.watch`/`shelter`) | offen |
| 5 | 5 | Munitionserkennung über ein typisiertes Feld | offen |
| 6 | 5 | Bandgrenze für Leichen | S5 |
| 7 | 5 | „a silver and a half“ = 15 cp | offen |
| 8 | 5 | Angebotsablauf (U6, nicht beauftragt) | S13 |
| 9 | 6 | E1-N1: ehemalige oder arme Abenteurer ohne typisierte Quelle | S8 |
| 10 | 6 | E1-N1: gezeigte Waffe ohne Rang bleibt F | S7 |
| 11 | 6 | E1-W3: Ebene ohne Bossslot erhält die Bossgrenze (F: 5 statt 4) | offen |
| 12 | 6 | I3-Rest: `equipment` null mit Waffenwort im Namen | offen |
| 13 | 6 | Kreaturwaffenrang F bestätigen | offen |
| 14 | 6 | I1 Balance der F-Waffenwerte | S6 |
| 15 | 7 | Aufgabe eines Lernziels im Freitext | S15 (so belassen) |
| 16 | 7 | Training bei offenen Zielen, das kein Lernen sein soll | offen |
| 17 | 7 | Lehrerersatz: jede gebuchte Lektion genügt | offen |
| 18 | 7 | `#abandon` im Kampf zulässig | S12 (so belassen) |
| 19 | 7 | mehrere gleichwertige Handbücher: erstes nach Id | offen |
| 20 | 8 | Regelkontingent 800 gegen GEAR MARKET (~786 Tokens) | offen |
| 21 | 8 | Kanon C-F2-B: Sozialorientierung 180/270 als Diagnose oder Kappe | offen |
| 22 | 9 | PRESENT-Startwert 12 | offen |
| 23 | 9 | Umfang des kompakten Extractor-Markts | offen |
| 24 | 9 | Ausrüstungsauskunft ohne Händler oder Laden | offen |
| 25 | 9 | plausible Rückkehr per `person.new` | offen |
| 26 | 9, GR1 | zweites gleichnamiges Stück: bei Personen durch Gegenreview 1 geregelt (GPT C.2 widerspricht der Belegform); am Ort ohne Behälter offen | offen |
| 27 | GR1 | ENT-358: Geschenk als `object.new` an PC unter TAKE (Herkunftsfeld) | offen |
| 28 | GR1 | ENT-323: Belegbegriff für Kurznamen | offen |
| 29 | 10 | reisende Rollen bei der Wiederbegegnung auf Reisen | offen |
| 30 | 11 | Dauerfeindschaft nur in Worten | S11 |
| 31 | 11 | Gewohnheitsbeleg ohne Rast | S10 |
| 32 | 11 | Kampfhaltung von Partymitgliedern | offen (berührt S11) |
| 33 | 11 | Stärke von X-02 | offen |
| 34 | 11 | `warned` | offen |
| 35 | 11 | Ort und Stufe im Einladungsschlüssel | S9; Lesart in Gegenreview 2 Nr. 11 bereits umgesetzt |
| 36 | 11 | T-02: Extractor-System +166 statt ≤ +80 Tokens | offen |
| 37 | 12 | GPT-D-04: XP-Aufteilung bei teilweise überlappenden Mehrzielverträgen | offen |
| 38 | 12 | Etagenbindung von Ankerorten in Dungeons (derzeit abgelehnt) | offen |
| 39 | 12 | §8.5: Status gebundener Anker als Thekenwissen | offen |
| 40 | 13 | Startstadt beim Kampagnenstart: Kurzform oder volle Zeile | offen |
| 41 | 13 | Lorebook #47–#49 neben der Siedlungseigenart | offen |
| 42 | 13 | Crownheart, Cinder Throne, Thornheart | offen |
| 43 | 13 | Zeilenlänge der Siedlungszeile (~3× Planwert) | offen |
| 44 | GR2 | Nr. 1: vestierte Hälfte-Abrede bei Vertragsende ohne Zahlung | offen |
| 45 | GR2 | Nr. 8: neu verhandelte offene Absprache als neue Version (ENT-92) | offen |
| 46 | GR2 | Nr. 14: Mindestdauer einer Rast für eine neue soziale Spanne | offen (S10: keine erzwungene Rast; Zahl offen) |
| 47 | GR2 | Nr. 16: „außer Hörweite“ ohne typisierte Quelle | offen |
| 48 | GR2 | Nr. 17: Ankunftsintervall statt Aufbruchszeit | offen |
| 49 | 14 | Namensauflösung bei zwei bekannten Namensvettern (Replay `b18-rogue#366`): ein neuer bloßer Rufname bleibt auch mit `distinct_from` auf einen der beiden mehrdeutig, die Korrekturzeile empfiehlt aber `distinct_from`; `distinct_from` gegen alle Treffer gelten lassen oder Vertragsfeld erweitern | offen |

S14 (Anfängerauftrag auf dem Startbrett) betrifft den offenen Punkt T02 aus Etappe 12; S1–S4 betreffen die zurückgestellte Kampfgeometrie.

## 10. Beobachtungspunkte für die natürliche Serie

1. **Kontext 2.400:** Erzählqualität, tatsächlicher Gesamtprompt je Rolle und Providergrenze (beides nicht verifiziert). Pflichtrichtwert 900 in 33 % der Züge überschritten.
2. **Verzeichniskappen:** ob natürliche Kataloge Kappen auslösen (im Korpus nie) und Ziele erreichbar bleiben; kompakter GEAR MARKET außerhalb des Handels.
3. **Neue typisierte Felder:** ob die Modelle `activity.watch`/`shelter`, `changed`, `memory.regard`, Thread-Art `plan`, Haltung mit Art und Beleg, `object.new.anchor` und `quest.turn_in.partial` liefern. Ohne Feld gibt es keine Wache und keinen Zeltschutz; ältere Planner-Antworten bei Edit oder Regenerate ebenso.
4. **Reise:** Halt, Fortsetzung, Mitreise, Etappe des PULSE-Fensters; Restfälle GPT B.2.
5. **Dungeon:** Überlebende, Reset, Wegreihenfolge, Return Stone (versetzt nur Alaric), Räumungsauftrag über Resets. Natürliche Bewährung ist Voraussetzung für E2.
6. **Handel:** Zeilenstatus, Teilkauf, Preisgrenze, Begleiterhandel; Wirtschaftsreview T7 (Handel natürlich dünn belegt).
7. **Lernen:** „ich trainiere weiter“, `#abandon`, gleichwertige Quelle.
8. **E-Erstausrüstung:** Stärke neu materialisierter E-Abenteurer; Räumungsreferenz 5/standard.
9. **PULSE und Hinweisplatz:** Häufigkeit und Wirkung von Spielarten, Hinweisen und Motivzeile (Kosten nur offline, kein Korpus mit neuen Records); ein Hinweis ist nie Anwesenheit. Fachplan B 3A setzt natürliche Läufe mit B2 voraus.
10. **Soziale Schicht:** Haltungsnotizen, Absichten, Einladungen, Gewaltgrenze; T-01 nicht natürlich gemessen.
11. **D1a:** Länge der echten Brettantwort (T17 nur offline), R-A-Lohn als kalibrierbarer Startwert, Teilabrechnung nur auf Wahl, Ankerbindung. Natürliche Bewährung ist Voraussetzung für D1b–D3. Echo der neuen Weltbeispiele und alter I-P0-Motive.
12. **Siedlungseigenart:** Kurzform in den Startstädten, Zeilenlänge, mehrzügige Reise (Zeile je Zug mit GO, nur statisch geprüft).
13. **Dungeonreview R4, R6, R9, V1** weiter beobachten.
14. **Neue Kampagne:** Startbrett (S14 für den Korrekturpatch).
15. **Auftragsbereich Vertrag v2:** Die Karte zeigt Zielzeile und Status, aber keinen Knopf „Zum Ziel“ zum Ankerort (ST-Lauf `campaign281`, Beobachtung ST281-B1; nicht spezifiziert).
16. **Speichern/Laden:** Dungeonkreaturen ohne Ankertemperament tragen live `profile.temperament: undefined`, das ein JSON-Save nicht behält; mechanisch wirkungslos (vor .280 entstanden, Node-Hostkampagne Befund I14a-1).

## 11. Installation (nur nach ausdrücklicher Freigabe)

Gegenüber .280 werden **zwei Dinge ersetzt:**
- **Extensionordner:** `avereth-engine` vollständig ersetzen durch den Stand [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) von `experiment/211-openrouter-helper-single-runner`; nicht darüberkopieren.
- **Description der Avereth-Karte:** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Neu sind der Absatz unter NPC CONTINUITY (§7) und die Revisionszeile `Contract revision: 4.3.0-c.6.6.281`.

**Neue Kampagne je Build.** Eine laufende Kampagne wird nicht fortgesetzt; eine neue beginnt (Kanon §0, keine Save-Migration).

**Einstellungen:** Nach der Installation prüfen, dass die vier neuen Schalter an sind und das flexible Budget 2.400 beträgt (§8). Persönliche ST-Einstellungen wie Verlauf oder Kontextgröße nicht ändern.

**Geändert gegenüber .280** (73 Produktdateien am Abschlusscommit: 71 bis Gegenreview 2, Etappe 14 ergänzt `manifest.json` und `package.json`; sonst ändert Etappe 14 nur `src/util.js` und die Revisionszeile des Narratorvertrags):
- neu: `src/context_sources.js`, `src/ui/model/area_aim.js`, `src/v4/anchors.js`, `src/v4/contract_terms.js`, `src/v4/hint_slot.js`, `src/v4/objectives.js`;
- `content/commands.json`, `deltas.json`, `gear.json`, `lore.json`, `rules.json`, Narratorvertrag v4; `schemas/lore.schema.json`; `index.js`;
- `src/`: `action_composer.js`, `action_input.js`, `combat.js`, `commands.js`, `context.js`, `delta.js`, `economy.js`, `engine.js`, `host.js`, `knowledge.js`, `npcgen.js`, `party.js`, `party_rewards.js`, `policy.js`, `rng.js`, `state.js`, `threads.js`, `util.js`, `validate.js`;
- `src/ui/`: `model/dungeon_map.js`, `model/panes.js`, `model/tactic_ask.js`, `view/hub.js`;
- `src/v4/`: `catalog.js`, `commands.js`, `domain.js`, `dungeon.js`, `envelope.js`, `extract.js`, `feats.js`, `finance_evidence.js`, `firewall.js`, `growth.js`, `guild.js`, `identity.js`, `interpret.js`, `items.js`, `known.js`, `living.js`, `loot.js`, `movement.js`, `native_actions.js`, `ownership.js`, `party_actions.js`, `place_book.js`, `planner.js`, `pulse.js`, `request_control.js`, `runtime.js`, `scene_handles.js`, `sections.js`, `settlement.js`, `special_rewards.js`, `surrender.js`, `trade.js`, `turn.js`, `world.js`.

`style.css` und `regex/` sind unverändert; außerhalb von `avereth-engine` ist nichts geändert (Lorebook, Presets). World Info: `lorebook_audit` bytegleich.

**Im Spiel anders als in .280:**
- **Reise:** Ein Halt bestätigt nur sich selbst; eine Etappe gilt für Gruppe, Haltepunkt, Unterwegs-Punkt und Ankunft gemeinsam; Mitreise und Alleingehen gelten einheitlich auch für Rückweg, Fortsetzung und Gang zum Dungeontor.
- **Dungeon:** Überlebende bleiben am Ort erreichbar; ein Reset tötet niemanden und gibt nichts; der erste Abschnitt mit Begegnung ist ein echter Halt; Return Stone sagt vorab, dass er nur Alaric versetzt, Begleiter bleiben im Raum; Räumungsaufträge bleiben über Resets aktiv; Gutschrift hängt nicht mehr am gekürzten Log.
- **Party und Kampf:** gemeinsame Empfängerprüfung für Namen; Ziel und Band bleiben beim Einzelangriff gebunden („Ziel“/„Band“ im Entwurf); Führung je Begleiter; „sixty-forty“ und Wettquoten werden einheitlich eingeordnet; Wache und Unterstand nur über typisierte Felder.
- **Handel:** Positionen werden einzeln abgerechnet; unbestimmte Zustimmung zu einer Preisliste wird geklärt; Vorrat und Preisgrenze gelten für Text, HUD und Vorabzustimmung; Beträge wie „half a silver“ exakt; Kauf und Verkauf mit Begleitern aus beiden Börsen; Pfeile je Besitzer; TAKE von einer zugänglichen Leiche.
- **Ausrüstung:** Profile bleiben über Besitzwechsel erhalten; Beute hat den Rang des Stücks; neue E-Abenteurer tragen rangpassende Ausrüstung; Räumungsverträge mit fester Referenz.
- **Lernen:** Training zählt für die Spielweise; „weiter trainieren“ setzt das eine offene Ziel fort; `#abandon <id>` und HUD-Knopf „Aufgeben…“; keine Attributverteilung im Kampf.
- **Erzählerkontext:** größerer, situationsabhängig gepackter Block (2.400 flexibel) mit geschützten Pflichtangaben; gestufte Kataloge für Planner und Extractor.
- **Welt und NPCs:** PULSE-Fenster mit Spielart und Ortsmotiv, höchstens ein optionaler Hinweis je Zug; Haltungsnotizen, Absichten und Anliegen; Einladungen mit gemeinsamer Geschichte, erneut nur bei relevanter Änderung.
- **Gilde:** Brett und Jagdorte werden erst mit dem Lesen in der Halle Spielerwissen; variabler Brettplatz (Aufsuchen, Bergung) mit Zielzeilen; Teilabrechnung nur auf ausdrückliche Wahl.
- **Siedlungen:** eine Eigenartzeile bei Erstankunft in fünf Inhaltssiedlungen, Kurzform bei Wiederkehr.
- **Befehle:** `#audit` (Prüfanzeige), `#abandon <id>`.

**Zurück:** den gesicherten Extensionordner und die gesicherte Description zurücksetzen.

## 12. Empfehlung und nächste Schritte

1. **Technisch GO für den unabhängigen GPT-Diffreview**, belegt durch Node-Suite 4215/4215, Replay ohne offene Abweichung, Node-Hostkampagne 1/1 und ST-Lauf `campaign281` 62/62 ([Diffs](abnahme_281/README.md)).
2. Danach die **natürliche Abnahme** mit gesondert ausdrücklich freigegebenem Budget. Keine persönliche Spielfreigabe durch diesen Bericht.
3. **Korrekturpatch nach .281:** S1–S15, die verbleibenden GPT-Ursachenbereiche B.1–B.9 und C.1–C.3 nach Abgleich mit dem Endstand (GPT-Abgleich der Etappen 10–13 steht aus) und die offenen Punkte aus §9, im Rahmen der Aufwandsgrenze.
4. **Spätere Fachaufträge** laut Auftrag §2: E2 mit oberen F-Dungeons nach natürlicher Bewährung von Etappe 3 (empfohlener nächster Auftrag); D1b–D3 nach Bewährung von D1a; F12/F6 nach Hostmessung aus der Testserie.
