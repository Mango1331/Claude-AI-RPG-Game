# F4 · Invariantenprüfung – Bestand, Abgleich, Lücken und Stufen (Arbeitsgrundlage Fachplan F)

**Herkunft:** Arbeitsanlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), erstellt als lesende Codekarte; die tragenden Aussagen wurden für den Plan im Code gegengelesen. Worktrees: `git worktree add --detach <p279> 8ccd337b` bzw. `<p277> cd5a9536`; Langlauf-Momentaufnahmen mit `kampagnen_regie.mjs` aus [Forschung F](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) neu erzeugen (`<runs>`).

**Produktbasis:** .279 im Bau, eingefrorener Commit `8ccd337b`; Vergleich .277 `cd5a9536`. Pfade relativ zu `avereth-engine/`.
**Forschungsprototyp:** `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/invarianten.mjs` (L1–L4, S1–S7, M1–M5) und `mutationen.mjs`.
**Arbeitsweise:** nur gelesen; keine Modellaufrufe. Eigene Proben: `werkzeuge/tiercost.mjs`, `werkzeuge/editprobe.mjs` (lesend gegen den Worktree).
**Kennzeichnung:** **[C]** Code mit Datei:Zeile · **[M]** eigene Offline-Messung · **[V]** Vorbericht Forschung F §8 · **[S]** Schluss/Bewertung.

---

## 0. Kernbefunde

1. **Sieben Prüfschichten, nur eine blockiert im Spiel.** [C] Blockierend ist allein der Fold-Schutz: `foldBlock`/`inputRecordError` (`src/host.js:82-90`, `:152-161`) vor jedem Modellaufruf und jeder Buchung. `validateState` läuft bei jedem Neuzeichnen der Statuszeile, aber nur informativ (`index.js:806-809`). Die Ownership-Assertion ist nur in Tests aktiv (`src/v4/world.js:80-81`, `tests/helpers.js:13`). `checkEvents` läuft nur in Replay und Tests.
2. **`#audit` prüft keine Invarianten.** [C] `src/commands.js:388-402` zeigt Würfe, abgelehnte Weltberichte, Extraktionsfehler, Overreach und RNG des letzten Zugs. Der Kommentar „#audit tooling" in `src/validate.js:4` stimmt für .279 nicht: `validateState` wird außer in Tests und Werkzeugen nur in `index.js:806` aufgerufen.
3. **Keine CI.** [C] `npm test` sind 374 Testdateien über 19 Globs (`package.json:8`). Commit `8ccd337b` meldet 3.963 Teiltests. `README.md:194` nennt noch „448 Tests". Im Repository liegt keine CI-Konfiguration; die Suite läuft lokal je Commit.
4. **Der Prototyp überschneidet sich teils mit dem Produkt.** [C] L2 deckt sich mit `checkEvents`. L4 deckt sich mit den Reducer-Guards für Person, Ort und Objekt (`src/state.js:135`, `src/v4/domain.js:130`, `:154`). **`quest.created` überschreibt dagegen still** (`domain.js:236-238`); das prüft keine Schicht. M2 entspricht dem Verify-Modus der Projektion. Echte Lücken, die der Prototyp füllt: L1, L3, S1, S3, S4, S6, S7.
5. **M4 prüft nicht die Edit-Logik des Produkts.** [M] Auf dem User22-Fixture, Nachricht 31: Die rohe Textänderung (Prototyp) lässt den Zustand unverändert, 0 Fehler. Über den Produktpfad (`onEditedV4`, `src/v4/runtime.js:1414-1475`) wird die Nachricht „unplayed", 31 Folgenachrichten werden inaktiv, der Zug fällt von 27 auf 14. Die exakte Wiederherstellung ist bytegleich. M4 misst also nur die Reinheit des Folds. Die echten Revisionsfälle testet das Produkt szenarioweise (`tests/v4/continuity211_revisions.test.js`, 8 Fälle), aber nicht als Invariante über lange Kampagnen.
6. **Kosten: Der Prototyp ist quadratisch, ein linearer Prüfer reicht.** Prototyp: 53 s bei 1.000 Nachrichten und Prüfung jedes Zugs [M]; ≈ 10 min bei 5.000 und jedem 10. Zug [V]. Linear über einen laufenden Zustand bei 5.000 Nachrichten [M]:
   - Logscan: 17 ms
   - `validateState` an allen 2.507 Spielergrenzen: 1,3 s
   - `checkEvents` über alle 4.961 Records: 66 s – fast ganz der `structuredClone` je Record (`tools/replay/mechanical_invariants.mjs:4`)
7. **Künftige Schlüssel.** [C/S] Für „ein Anker je Identität" ist der Reducer `anchor.*` in `src/v4/domain.js` zuständig, mit dem geplanten Modul `src/v4/anchors.js` (Fachplan G). Für „eine Tat je Tatschlüssel" ist es `applyCareerEvent` (`src/v4/feats.js:86-96`). Dieser Reducer ist heute je `source` *still* idempotent (`:88`); eine Doppelbuchung bliebe im Zustand unsichtbar. Sie braucht deshalb eine Logprüfung oder einen werfenden Reducer.

**Veraltet im Vorbericht §8.1:** „≈ 55 Zustandsprüfungen" in `validateState`. Gezählt sind es 71 Prüfstellen (`p.push`), in .277 wie in .279. Außerdem: „#audit" als Einsatzort (siehe 2.).

---

## 1. (a) Bestand der Produktprüfungen

| # | Schicht | Prüft (Kern) | Stelle [C] | Läuft wo/wann | Wirkung bei Verstoß | Kosten |
|---|---|---|---|---|---|---|
| 1 | `validateState` | 71 Prüfstellen. **Bögen:** Stufe, Werte, HP/MP/STA-Grenzen, XP-Spanne, freie Punkte, Münzen ≥ 0, Inventar > 0, Skills (P, PP), Passive (Definition, Historie, Plätze), Ausrüstung, tot ⇒ HP 0. Lernziele, Klassenwahl, Karrierezähler. **Szene:** Ort bekannt, PC anwesend, Anwesende existieren, Positionen nur für Anwesende, Wahrnehmung, Verborgene. Modus ↔ Begegnung. **Begegnung:** Kombattanten existieren, HP, DefeatXP fixiert, Pending-XP-Summe, Reihenfolge, PC-Schnappschuss = Bogen. **Wissen:** Fakten (Ende ≥ Beginn, Subjekt existiert, ein aktueller Wert je funktionalem Prädikat), Wissen verweist auf Fakt/Claim, Beziehungen ±100, Queststatus-Enum. **V4:** Szenenort, Objekthalter existiert, Inventarspiegel ↔ Halter, gelisteter Vertrag auf einem Board, Angebots-/Bedingungs-Enums, bindendes Gebot hat Preis, Zahlungsvorschlag mit Empfänger und Betrag, Gebiets-/Populationsstufen, Jagd hat Population, `count_rule`-Form. RNG-Zähler | `src/validate.js:23-185` | Tests (83 Dateien; `Game.check` nach jeder Eingabe und Antwort, `tests/helpers.js:69-72`); `tools/replay/replay.mjs:169-186` (`foldCheck` nach jedem Record); ST-Statuszeile bei jedem Render (`index.js:806-809`, „integrity: n", Probleme im Debugfeld) | Test: Fehler. Spiel: nur Anzeige | ≈ 0,5 ms je Aufruf bei 5.000 Nachrichten [M] |
| 2 | `checkEvents` | 18 Assertions je Record: Transaktion ↔ Münzänderung, Münz- und XP-Arithmetik, Gildenauszahlung nur mit Abschluss im selben Record, einmal und in Höhe des Vertrags, Quest-XP-Berechtigung (aktiv, Mitwirkender, Abschluss, einmal je Quest/Person, lebt), keine zwei Halter, vorheriger Queststatus, Split-Objekt neu, Stufenaufstieg/Übertrag, Bewegungsmenge, wiederholter Abschluss, verstorbener Gläubiger, Ziel von `scene.moved`, RNG monoton, Partymitglied/Warteort | `tools/replay/mechanical_invariants.mjs:3-53` | `tests/replay/mechanical262.test.js:7-16` (10 Korpusläufe, linear) und Mutationsselbsttest `:17-37`; `tools/replay/modern.mjs:72` (`npm run replay:modern`) | Testfehler | `structuredClone` des Zustands je Record (`:4`) |
| 3 | Fold-Schutz | `messageEvents`: inaktiv, unplayed, veraltete Swipe-Kopie (Text-Hash nur bei Antworten). `inputRecordError`: geänderte HUD-Eingabe, Party-/Verhandlungseingabe, Zahlungskarte/-bestätigung (`:61-79`). Gestaffelte Transaktion bei Party, Verhandlung, Zahlung (`:116-132`). `foldBlock` | `src/host.js:47-52`, `:82-90`, `:97-145`, `:152-161` | Vor jedem Planner-/Extractor-Aufruf und jeder Buchung: `runtime.js:873-876`, `:1005-1010`, `:1026-1029`, `:1128`, `:1176-1181`, `:1249-1250`, `:1286-1290`. Tests: `tests/replay/fold_integrity.test.js` (14) | **blockierend**: kein Modellaufruf, keine Buchung, kein Speichern | 1 Fold |
| 4 | Revisionsmodell | Elternschlüssel (Index/Swipe/Hash), inaktive Zweige, Editarchiv `avereth_edits`, ungespielte Eingabe, geschützte Edits | `src/v4/revisions.js:49-80`; `runtime.js:1392-1396` (`onSwipedV4`), `:1414-1475` (`onEditedV4`); `index.js:1000`, `:1015-1042` | Host-Ereignisse Edit, Swipe, Löschen. Tests: 9 Dateien, u. a. `tests/v4/continuity211_revisions.test.js` (8 Fälle: Edit älterer Eingabe, Prosa-Edit, Swipe-Identität, Löschen eines Pivots, ST-Kopien) | Folgezweig fällt aus dem Fold | gering |
| 5 | Wiederverwendung gebuchter Records | Neue Auflösung nur bei geänderter Eingabe (`runtime.js:880`), Wiederverwendung nur auf ganzem Fold (`:1005-1010`), Aktualitätsprüfung `historyKey`/`current()` vor Buchung (`:881-882`, `:1187-1194`) | `src/v4/runtime.js:852-1031`, `:1172-1272` | Jede Generierung, jeder Swipe/Regenerate | Abbruch oder `fold_blocked` | Ganzchat-Fingerabdrücke (siehe F1) |
| 6 | Entscheidungseigentum | Jedes Ereignis eines Deltas schreibt nur erlaubte Zustandsarten, Gates (`DELTA_WRITES`), Wirkungsvergleich vorher/nachher | `src/v4/ownership.js:13-45`, `:128`, `:200`, `:213-269`; Assertion in `world.js:338-357` | **nur** wenn `OWNERSHIP_ASSERT` (`world.js:80-81`): in allen Tests über `tests/helpers.js:13` (336 Dateien importieren helpers) und in `tools/replay/modern.mjs:27-28`; im Produkt aus | Exception (Test) | `stateRegions` je Ereignis |
| 7 | Firewall und Weltregeln | Autorität je Delta; ≈ 70 Regelnamen in `world.js`; Ablehnung als Ereignis `delta.rejected` plus `corrections` | `src/v4/firewall.js:178-444`; `world.js:366-371` | Im Spiel, je Delta | nicht buchen, Korrektur | gering |
| 8 | Reducer-Guards | wirft bei: Person existiert schon (`state.js:135`), Ort (`domain.js:130`), Objekt (`domain.js:154`), unbekannter Referenz bei Updates (`state.js:140`, `domain.js:136`, `:163`, `:241`), zweiter Klassenentwicklung (`state.js:301`), doppeltem Skill/Passiv (`:326-344`). **Ohne Guard:** `quest.created` überschreibt (`domain.js:236-238`), `encounter.ended` (`state.js:403-406`). `coin.changed`/`xp.changed` setzen Absolutwerte (`state.js:287-289`, `:306-309`), Duplikate sind also idempotent. `career.recorded` gilt einmal je `source`, **still** (`src/v4/feats.js:86-89`) | wie links | Jeder Fold | Foldfehler → Schicht 3 | – |
| 9 | UI-Projektion | Cache gegen Voll-Fold (Verify-Modus) | `src/ui/projection.js:31`, `:86-90` | `tests/ui/projection.test.js` (u. a. Löschen der letzten Nachrichten `:106`) | Mismatch-Statistik | 1 Fold je Prüfung |
| 10 | Verifizierte Speicherung | Revisionszähler, Signatur, Rücklesen („Chat read-back differs") | `src/v4/action_persistence.js:24-91` | Jede Speicherung; `tests/v4/action_persistence.test.js`, Host-Smokes | Speicherfehler | O(Chat) |
| 11 | Replay | Records je Fall gegen Baseline .126 (2.235 Fälle, 10 Läufe) mit akzeptierten Differenzen bis `accepted_r279.json`; `foldCheck` | `tools/replay/replay.mjs` (Kopf `:1-15`, `IGNORED` `:34`); `package.json` `replay:check`, `replay:modern` | 4 Läufe in `npm test` (`tests/replay/replay.test.js:1-4`), voller Korpus ≈ 75 s per Skript | Differenz | Sekunden bis ≈ 75 s |
| 12 | `#audit` | Würfe, abgelehnte Weltberichte, Extraktionsfehler, Overreach, RNG des letzten Zugs | `src/commands.js:388-402`, Hilfe `:39` | Spielerbefehl | Anzeige | – |

## 2. Testsuiten und Ausführung

| Verzeichnis | Testdateien | in `npm test` | Bemerkung |
|---|---:|---|---|
| `tests/v4` | 274 | ja | .279: k279_names 17, k279_party 10, k279_reach 8, k279_line 4, k279_gpt278 10 |
| `tests/live_runner` | 28 | ja | Runner-Logik ohne Provider |
| `tests/unit` | 23 | ja | u. a. `v4_extract`, `v4_firewall` |
| `tests/ui` | 18 | ja | u. a. `projection.test.js` |
| `tests/replay` | 8 | ja | `replay`, `mechanical262`, `fold_integrity`, `chain`, g23/location/user18/user19 |
| `tests/scenarios` | 7 | ja | u. a. `host.test.js` (11) |
| `tests/testrun_v1…v11` | 13 | ja | Regressionen älterer Läufe |
| `tests/p0` · `tests/sim` | 3 · 1 | ja | |
| `tests/eval`, `tests/testrun_v12` | 0 | – | nur Daten/Fixture |
| **Summe** | **374** | `node --test` über 19 Globs (`package.json:8`) | 3.963 Teiltests laut Commit `8ccd337b` |

- **CI:** keine. Weder `.github`, GitLab, Circle noch andere Konfiguration in `git ls-files` des Produkt- und des Hauptrepositorys. Die Suiten laufen lokal; die Commit-Texte melden das Ergebnis („Suite N/N") [C].
- **Host-Smokes:** `tools/st_live/` (48 Skripte). `isolated.mjs` erzeugt eine markierte Sandbox mit gepinntem ST 1.19.1, Playwright und Stub-Provider ohne Schlüssel, 22 Module (`:28`). Skripte `smoke:st:*`. Revisions- und Speicherfälle: `continuity_revision_smoke.mjs`, `user12_revision_smoke.mjs`, `native_world_save_smoke.mjs`, `safe_input_timing.mjs`; Präfix: `prompt_prefix_smoke.mjs`. Die Sandbox braucht ST-Checkout und `npm install`, ist also nicht ohne Vorbereitung offline lauffähig [C/S].

## 3. (b) Abgleich mit dem Forschungsprototyp

| ID | Prototyp prüft | Entsprechung im Produkt [C] | Verhältnis | Bemerkung [S] |
|---|---|---|---|---|
| L1 | Spielerzüge steigend, Uhr nie rückwärts | keine; `checkEvents` nur RNG monoton (`:46`), `validateState` nur Fakt-Ende ≥ Beginn (`validate.js:138`) | **Lücke gefüllt** | billig (Logscan) |
| L2 | eine Gildenzahlung je Vertrag, eine Quest-XP je Vertrag und Person | `checkEvents` `:22-26`, `:27-33`, `:43` (über Status `completed` auch recordübergreifend) | **Duplikat**, sofern `checkEvents` über das ganze Log läuft | L2 ist die billige Logvariante |
| L3 | ein Encounter-Ende, eine Beute je Encounter | nur Laufzeitschutz (`src/v4/loot.js:88`, `:154`; `src/combat.js:440-445`, `:1637`); Reducer ohne Guard | **Lücke gefüllt** | – |
| L4 | jede Identität einmal erzeugt | Reducer-Throws Person/Ort/Objekt → Fold-Sperre | **Duplikat** (bessere Meldung) | **`quest.created` fehlt beiden** (`domain.js:236-238`) |
| S1 | kein zweiter Ort gleichen Namens im selben Elternort | Laufzeit-Auflöser `src/v4/place_book.js:95` (nie zusammenführen); keine Zustandsprüfung | **Lücke gefüllt** | – |
| S2 | Objekte: ein Halter, positive Menge | `validateState` `:154-160`; `checkEvents` `:34-35`, `:42` | weitgehend **Duplikat** | Mengen-Hinweis neu |
| S3 | Partymitglieder existieren, sind Personen, folgen nicht tot; Folgende bei Alaric | `checkEvents` `:47-50` (nur Identität/Warteort); `validateState` nichts zur Party | **Lücke** (Hinweisniveau) | legitime Trennung → Hinweis |
| S4 | nicht zugleich anderswo wartend und anwesend | keine (die Mutation fiel über die Fold-Sperre) | **Lücke** | – |
| S5 | jede Namenskenntnis hat eine Quelle | Laufzeit `src/delta.js:584-587`, `world.js:1900-1911`, `src/knowledge.js:325-356` | Zustandsprüfung neu | .279: Quellen `read:<doc>`; „bekannt" bucht nichts → S5 bleibt kompatibel |
| S6 | Kampfbänder gültig, Linie nur für Kombattanten | `validateState` Begegnung `:116-131` ohne Bänder | **Lücke** | .279 K4: Linie `enc.line.x` (`src/ui/model/combat_line.js`) |
| S7 | Angebotszeilen nicht negativ | `validateState` `:163-170` nur Status und Bedingungen | **Lücke** (klein) | – |
| M1 | Speichern/Neuladen bytegleich | Rücklesen der Speicherung (Schicht 10) | schwaches Duplikat | fängt Nicht-JSON-Zustand |
| M2 | Fortsetzung ab Stützpunkt = Voll-Fold; Projektion | Projektion `verify` + `tests/ui/projection.test.js` | **Duplikat** | Prototyp auf Langläufen nützlich (F6) |
| M3 | Swipe und zurück | `continuity211_revisions.test.js:95`, `:179` | Teilüberlappung | Prototyp setzt `extra = {}` statt ST-Kopie (§4) |
| M4 | Edit und Wiederherstellen | `onEditedV4` + `continuity211_revisions.test.js:31`, `:69` | **Prototyp verfehlt den Produktpfad** | §4 Zeile 1 |
| M5 | Regenerate nutzt den gespeicherten Record | `fold_integrity.test.js:74`, Laufzeit `runtime.js:880` | Duplikat | Prototyp nur letzte Spielernachricht |
| V/E | `validateState`, `checkEvents` | Schichten 1, 2 | Wiederverwendung | Prototyp faltet je Record den Präfix neu → quadratisch (`invarianten.mjs:108-115`) |

## 4. (c) Lücken des Forschungsprototyps

| Fall | Prototyp heute | Produktmechanismus [C] | Befund | Vorschlag [S] |
|---|---|---|---|---|
| **Historische Edits (M4)** | `invarianten.mjs:148-157`: `mes` einer mittleren Spielernachricht ändern, roh falten, wiederherstellen; Edit-Wirkung nur als Info | `onEditedV4` archiviert den Record (`runtime.js:1442-1444`) und setzt `avereth_unplayed` (`:1461-1464`); `reconcileRevisions` macht den Folgezweig inaktiv (`revisions.js:56-80`); `messageEvents` prüft bei Spielernachrichten **keinen** Text-Hash (`host.js:50`) | [M] User22-Fixture, Nachricht 31: roh → Zustand gleich, 0 Fehler (Info „record kept, state unchanged"). Produktpfad → unplayed, **31 Nachrichten inaktiv**, Zug 27 → 14; exakte Wiederherstellung → bytegleich. M4 ist damit tautologisch (der Fold ist eine reine Funktion) | M4 über `onEditedV4`/`reconcileRevisions` führen: „nach Edit = Fold bis vor die Edit-Stelle oder Fold-Sperre; nach exakter Wiederherstellung bytegleich". **Neu S8:** aktive, nicht ungespielte Spielernachricht mit Record ⇒ `input_hash == hash32(mes)`. Das fängt Edits ohne Handler, etwa bei abgeschalteter Erweiterung |
| **Erlaubte Wiederverwendung gegen zweite Buchung** | M5 nur für die letzte Spielernachricht (`:162-171`); L2–L4 auf Ereignisebene | Der Record gehört der Nachricht (`extra.avereth`); Wiederverwendung bei unveränderter Eingabe (`runtime.js:880`) und nur auf ganzem Fold (`:1005-1010`); Swipe-Kopien in `swipe_info` liegen außerhalb des Folds; eine veraltete Kopie scheidet über den Text-Hash aus (`host.js:50`) | Regel zur Unterscheidung [S]: (a) nur aktive Nachricht und aktiven Swipe lesen (`messageEvents`), das macht der Prototyp richtig; (b) ein identischer Record in `swipe_info` ist **erlaubt**; (c) derselbe Tatschlüssel (Auszahlung, Encounter-Ende, Identität, künftig Tat oder Anker) in **zwei aktiven** Nachrichten ist eine **zweite Buchung**; (d) doppelte Würfelereignisse fängt `checkEvents` RNG (`:46`), Records ohne Würfel (Geschenk, Party) nur ein Schlüssel | Record-Fingerabdruck (Ereignisse ohne `rng_to`) einmal je aktiver Nachricht. Neue Schlüssel: `quest.created`, `gift.id`, `party.claim` bezahlt ≤ Anspruch. M5 für eine **mittlere** Nachricht nach Revision |
| **Swipe-Alternativen** | M3 (`:135-147`) nur letzte Antwort, setzt `extra = {}` | ST kopiert `extra` in den neuen Swipe (`host.js:7-9`) → Text-Hash schützt. Swipe einer früheren Antwort = Verlaufsrevision (`revisions.js:56-80`) | Den Text-Hash-Schutz übt nur die Mutation `stale_record_counted` (erwartungsgemäß still) [V]; Swipes im Verlauf fehlen | M3′: Swipe mit ST-Kopie des `extra` und Swipe auf eine mittlere Antwort über `onSwipedV4`; Erwartung: Folgezweig inaktiv, Zustand = Fold des gewählten Zweigs |
| **Gelöschte Nachrichten** | keine Prüfung | Der Fold überspringt; spätere abhängige Ereignisse scheitern → `foldBlock` (`host.js:152-161`; A2-Test „ghost of a deleted message", `fold_integrity.test.js:21-31`); Löschen eines Revisionspivots (`continuity211_revisions.test.js:154`); Projektion (`projection.test.js:106`) | Kein Langlauf-Nachweis | **M6:** zufällige mittlere Nachricht löschen ⇒ ganzer Fold mit gültigen Invarianten **oder** `foldBlock`, nie ein Teilzustand mit Modellaufruf oder Buchung (Assertion: `prepareGenerationAsync`/`extractionRequest` liefern `fold_blocked`/null) |
| Doppelte Quest | – | `quest.created` überschreibt (`domain.js:236-238`) | weder Fold noch L4 | Guard im Reducer oder L4 erweitern |
| Taten/Anker (künftig) | – | `career.recorded` einmal je `source`, still (`feats.js:88`) | Doppelbuchung im Zustand unsichtbar | Logprüfung (§5) |
| Kosten | Präfix-Fold je Record (`invarianten.mjs:108-115`) und je Zustand (`:61`) | – | quadratisch [M] | linearer Prüfer (§6, §7) |

## 5. (d) Schutz gegen Doppelbuchungen heute und Ort künftiger Prüfungen

| Gut | Laufzeitschutz [C] | Prüfung heute | Lücke [S] | Natürlicher Eigentümer einer Prüfung |
|---|---|---|---|---|
| Gildenauszahlung | `completeContract` mit Statusprüfung (`src/v4/guild.js:559`) nach `contractReady` (`:508-555`), nur über die Abgabe; Firewall `guild_payout` gegen X (`firewall.js:230-242`) | `checkEvents` `:22-26`, `:43`; Prototyp L2 | – | `mechanical_invariants.mjs` (vorhanden) |
| Quest-XP | `awardXp` nur in `completeContract` (`guild.js:573-578`) | `checkEvents` `:27-33` | – | vorhanden |
| Party-Ansprüche | eine Zeile je Quest und Person (`src/party_rewards.js:50-71`); `payClaim` mit Obergrenze (`:73-86`); `settleQuest` (`:88-110`) | `checkEvents` `:44` (nur verstorbener Gläubiger) | bezahlt ≤ Anspruch ungeprüft | `mechanical_invariants.mjs` (Schlüssel `party.claim`) |
| Geschenke | Geschenk-ID (`world.js:2965`), `repeat_of`/recount (`:2971`), dieselbe Stelle in einer Antwort (`:2982`); Gutschriftenfenster nur letzte 6 (`domain.js:341-346`) | `checkEvents` `:9-17` (Transaktion ↔ Münzen) | Wiederholung nach mehr als 6 Gutschriften | Logprüfung „`gift.id` einmal" |
| Beute | `e.looted` übersprungen (`loot.js:88`), gesetzt (`:154`); „LOOTED ALREADY"/„NOTHING MORE" (`src/v4/commands.js:999-1000`, `:1168-1170`); Regel 17 im X-Vokabular | Prototyp L3 | keine Produktprüfung | `mechanical_invariants.mjs` (looted einmal je Entität) |
| Kampf-XP | `xp_counted` nach Kapitulation (`combat.js:440-445`), Pool am Ende (`:1637`) | `validateState` Pending-XP (`validate.js:118-126`); `checkEvents` XP-Arithmetik (`:21`) | `encounter.ended` doppelt (`state.js:403-406`) nur Prototyp L3 | `mechanical_invariants.mjs` |
| Identität Person/Objekt/Ort | Reducer-Throws (`state.js:135`; `domain.js:130`, `:154`); Ortsauflöser ohne Zusammenführen (`place_book.js:95`); Personenkontinuität (Regel 46, `person.named`, `enter`) | Fold-Sperre; Prototyp L4/S1 | `quest.created` überschreibt; Namensgleichheit nur S1 | Guard in `src/v4/domain.js`; S1 in `validateState` |
| **Künftig: ein Weltanker je Identität** (Fachplan G/D: `s.anchors`, `anchor.*`, `src/v4/anchors.js`, Zustandsart `anchors` in Ownership) | geplant | – | – | **Reducer `anchor.*` in `src/v4/domain.js`**: werfen bei zweitem `anchor.established` bzw. `anchor.found` je Belegart, wie `place.created`. Reine Prüffunktionen in **`src/v4/anchors.js`**. `validateState`: Bindung zeigt auf existierende Entität/Ort, Materialisierung höchstens einmal. Logschlüssel `anchor:<id>:<art>` in `mechanical_invariants.mjs`. Neue Zustandsart in `ownership.js` |
| **Künftig: eine Tat je Tatschlüssel** (Fachplan D §12 / E4: `career.deeds[key]` über `career.recorded`) | `applyCareerEvent` heute einmal je `source`, **still** (`feats.js:86-96`) | – | Eine zweite Tat mit gleichem Schlüssel und anderem `source` bliebe im Zustand unsichtbar (Map-Eintrag) | **`applyCareerEvent` in `src/v4/feats.js`**: werfen oder Konflikt protokollieren. Logprüfung „Tatschlüssel einmal" in `mechanical_invariants.mjs`. Regression „`classQuality()` unverändert" (`feats.js:99`) |

## 6. (e) Vorschlag: drei Stufen

| Stufe | Inhalt | Kosten (Grundlage) | Auslöser | Abbruchkriterium |
|---|---|---|---|---|
| **1 · Schnelle reguläre Regression** (jede `npm test`) | (1) `validateState` nach jedem Schritt (besteht: Game-Harness). (2) `checkEvents` linear über den Korpus (besteht: `mechanical262`). (3) **Neu:** linearer Logscan L1/L2/L3/L4 + `quest.created`, `gift.id`, looted, `party.claim` (künftig Anker und Taten) über Replay-Korpus, modernen Korpus und User22-Fixture. (4) **Neu:** S1/S3/S4/S6/S7/S8 auf dem laufenden Zustand an jeder Spielergrenze. (5) M1 auf Fixtures | [M] Logscan 5 ms bei 1.000 und 17 ms bei 5.000 Nachrichten; `validateState` an jeder Spielergrenze 0,1 s / 0,5 s / 1,3 s bei 1.000 / 2.500 / 5.000. Die Korpus-Chats sind kurz → Zusatz deutlich unter 5 s je Suite [S]. Nur Node, keine Laufzeitabhängigkeit | jeder Commit | Verletzung = Fehler; S3 als Hinweis |
| **2 · Gezielte paketbezogene Schutzprüfungen** (Pakete, die Fold, Persistenz, Revision, Extractor, Party oder Gilde berühren: F1, F2, F3, F6, D, G) | Mutationstest: 9 Klassen des Prototyps + neu `quest.created` doppelt, Record-Kopie ohne Würfel, Geschenk nach > 6 Gutschriften, Tat/Anker doppelt, Spielertext-Edit ohne Handler (S8), Löschen einer mittleren Nachricht (M6), Swipe einer früheren Antwort mit ST-Kopie (M3′). Revisions-Metamorphien über die echten Handler (`onEditedV4`, `onSwipedV4`, `reconcileRevisions`, `prepareGenerationAsync` regenerate) auf User22-Fixture und `b19-mage`. F3: Replay mit klassifizierten Differenzen und Tests der Korrekturauslöser. F1/F2/F6: Verify-Modus, M2 an allen Grenzen, Speicher-Rennen-Smokes (ST-Sandbox) | Je Mutation ein Prüflauf. Linear bei 300–500 Nachrichten ≈ 1–3 s [S aus M]; mit dem heutigen Prototyp ≈ 15–55 s je Lauf [M: 53 s bei 1.000]. Revisionsmetamorphie auf dem 63-Nachrichten-Fixture < 1 s [M]. Host-Smokes: Minuten (Sandbox, Playwright) | Paket-PR bzw. Abnahme | jede erkannte Mutation „rot"; Edit/Swipe/Löschen gemäß Erwartung |
| **3 · Optionale Langläufe** (vor Kapazitäts- und Architekturentscheidungen, F5/F6, B–J-Abnahmen nach GPT-F-09) | Generatorkampagnen mit 1.000–5.000 Nachrichten (`kampagnen_regie.mjs`), dann der lineare Prüfer an **jeder** Spielergrenze, M2 an ≈ 26 Grenzen, Mutationen stichprobenhaft. Nicht je Spielzug im Spiel (GPT-F-08) | Erzeugung 2–3 min / 14–16 min / 78 min [V]. Prüfung [M, .279 auf .277-Chats]: 1.000 → `checkEvents`-Durchlauf 2,4 s + `validateState` 0,16 s; 2.500 → 19 s + 0,6 s; 5.000 → 66 s + 1,5 s; Fold 0,1–0,4 s; M2 ≈ 2 Folds je Grenze (≈ 25 s bei 5.000). Gegen den Vorbericht (≈ 10 min, jeder 10. Zug): linear ≈ 1,5 min für jeden Zug; ohne Klon in `checkEvents` nahe der Foldzeit [S] | Meilenstein | 0 Verletzungen; Hinweise werden gesichtet |

**Im Spiel (keine Stufe, Option für das `#audit`-Werkzeug aus F4):** `validateState` auf dem aktuellen Zustand plus Logscan bei Bedarf kostet bei 5.000 Nachrichten < 1 s (Fold 0,44 s, Scan 17 ms, `validateState` ≈ 1 ms) [M/S]. Die Statuszeile prüft `validateState` schon heute bei jedem Render (`index.js:806`).

## 7. Messungen dieser Arbeit (Offline, CPU dieses Rechners)

| Chat (synthetisch, Vorbericht) | Nachrichten | Ereignisse | Voll-Fold | `checkEvents` linear | `validateState` je Spielergrenze | Logscan | Prototyp |
|---|---:|---:|---:|---:|---:|---:|---:|
| `quest_107/chat_1000` | 1.001 | 6.562 | 107 ms | 2.446 ms (977 Records) | 107 ms (503 Zustände) | 5 ms | **53,4 s** (jeder Zug) [M] |
| `npc_103/chat_2500` | 2.500 | 15.838 | 114 ms | 19.073 ms (2.483) | 478 ms (1.255) | 12 ms | – |
| `mixed_101/chat_5000` | 5.001 | 34.064 | 444 ms | 66.037 ms (4.961) | 1.275 ms (2.507) | 17 ms | ≈ 10 min (jeder 10. Zug) [V] |

Alle Läufe: 0 Foldfehler, 0 Verletzungen. Die Chats entstanden auf .277 und falten mit .279 fehlerfrei.
`checkEvents` klont den Zustand je Record (`mechanical_invariants.mjs:4`); das dominiert die Spalte. Ein „prüfen, dann anwenden" ohne Klon wäre im Rahmen der Foldzeit [S].

## 8. Reproduktion

```bash
E=<p279>/avereth-engine
node werkzeuge/tiercost.mjs $E <runs>/quest_107/chat_1000.jsonl
node --max-old-space-size=6000 werkzeuge/tiercost.mjs $E <runs>/mixed_101/chat_5000.jsonl
node werkzeuge/editprobe.mjs $E        # M4: roher Edit gegen onEditedV4 (User22-Fixture)
node <recherche>/werkzeuge/invarianten.mjs --engine $E --chat <runs>/quest_107/chat_1000.jsonl --every 1
```
