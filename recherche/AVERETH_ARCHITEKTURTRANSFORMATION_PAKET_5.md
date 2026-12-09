# Avereth – Architekturtransformation Paket 5: Restkorrekturen, Rückbau und technische Abschlussabnahme

Stand: 9. Dezember 2026. Branch `experiment/287-architecture-simplification` (Experiment, keine reguläre Engineversion, keine Produktübernahme). Verbindlicher Plan: `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13 und §14, ENT-409–417.

**Die technische Fertigstellung ist keine Produktfreigabe.** Es gab keine kostenpflichtigen Modellaufrufe (Budget 0 USD), keine natürlichen Läufe (Stufe 5), keinen persönlichen Test und keine Versionsanhebung. Das persönliche SillyTavern-Profil blieb unberührt.

Kurzfassung:
- **GPT-P34-01 bis -07** sind korrigiert. Jeder Befund war am Stand `5ba2a922` rot und ist mit Gegenfällen belegt (`dd8336f7`, 20 Tests).
- **Rückbau nach §13.8:** Das Produkt ist gegenüber A0 netto 227 Zeilen kleiner, gegenüber Paket 2 666 Zeilen. Entfernt sind 65 Funktionen und ein Modul. Neue Kompatibilitätsschichten gibt es nicht, Save-Migration auch nicht.
- **Replay vollständig konsolidiert:**
  - 1.348 Batch-Abweichungen gegen `.287` sind einzeln angenommen, 0 ungeklärt.
  - 150 P-Änderungen gegen Paket 2 sind je Fall begründet.
  - Die erweiterte P-Prüfung (Zeit, Würfe, Kampf) zählt 255 Fälle, 0 ungeklärt.
  - Danach wurden Batch- und Modern-Referenz am Produktstand `720e7466` neu geschrieben.
- **Abnahme Stufen 1–4:**
  - `test:release`: 4.250/4.250 Tests, Batch 0 abweichend, Modern 0 offen.
  - `test:tools`: 249/249.
  - Isolierter Host: Kampagne 72/72; Module Standard 398/400 und Failsoft 403/406, Handel 46/46, Narrator-Streaming 59/59. Rot sind nur Altbefunde (pilot01 R2, auf A0 rot; einmal der Autosave-Seitenfehler TECH-17). Alle Revisionsfälle sind grün.
- **Zielwerte:**
  - Kostenlos belegt sind die korrekten Ablehnungen im Schutzkorpus, die Fehlerinjektion und die Host-Revisionsfälle.
  - Nicht belegt sind die Erfolgs-, Wiederherstellungs- und NPC-Quoten. Der Zielkorpus misst sie nur auf alten Modellantworten: 21 von 28 Fällen sofort erfolgreich.
  - Zwei engine-bedingte Befunde sind offen, darunter eine P-Zeitbuchung.
- **Urteil:** GO für das GPT-Gegenreview und die Astra-Prüfung. Für Stufe 5 gilt ein bedingtes GO: erst nach der Entscheidung über den offenen P-Befund (Korrekturrunde 1 nach §13.10.4) und nach der Budgetfreigabe (Abschnitt 14).

## 1. GPT-P34-01 bis -07

Alle Tests stehen in `tests/v4/arch5_gpt_p34.test.js`. Jeder Befund war vor der Korrektur rot (`5ba2a922`) und ist danach grün.

| Punkt | Ergebnis | Ort | Gegenfälle |
|---|---|---|---|
| GPT-P34-01 Fremdes Eigentum | Ein Ding, das er an einem fremden Ort nur benutzt (die Decke zum Schlafen), wird nicht seins. Nur eine ausdrückliche Aufnahme oder ein späterer Schritt, der es braucht, nimmt es. | `commands.js` `usedInPlace`; `world.js` `takeNames`, `reachedFor` | Original P1-besitz-decke mit Folgezug; ausdrückliche Aufnahme; Nehmen mit späterem Gebrauch, Geben oder Ausrüsten; Geschenk des Besitzers; Bericht „in den Rucksack“ ohne Nehmen |
| GPT-P34-02 Bestellung mit Zahlung | Bestellung und Münze in einer Nachricht kaufen die genannte Menge sofort, ohne zweite Zahlung im Folgezug | `finance_evidence.js` `orderPaidNow`; `trade.js` `wantedUnits`, `leadingCount` | Original #24/#25 auf gespeichertem Angebot; zu wenig Münze, anderer Betrag, Frage, spätere Übergabe; A0-Präfix ohne Angebotszeile kauft nichts |
| GPT-P34-03 Gekoppelte Reise | Sie bucht seine Ankunft, nie die Anwesenheit der Person am Ziel (`coupledPeople` entfernt). Partymitglieder kommen über `arrival.js`. | `commands.js`, `arrival.js` | abwesender Händler, anderswo gesehene Person, Zahlung dort, wartender Begleiter, mehrere Wege; fünf A0-Zusicherungen wiederhergestellt (patch10b2, patch10b2b, patch10b_private_jobs, continuity210/211_objects) |
| GPT-P34-04 Standardware | Eine Standardausrüstung ohne Qualität und Grundtyp wird über ihren Namen als Standardware gelesen, zum Marktpreis. | `items.js` `standardGearFields` | Qualität ohne Grundtyp bleibt abgelehnt; benannte und kreative Ausrüstung behalten den erzählten Preis; Feilschen verschiebt keinen Standardpreis. Die Ursache in b19-warrior#112 war die Vokabelversionsprüfung der Replay-Adapter (nur Werkzeug, gekennzeichnet). |
| GPT-P34-05 Dienstleistungen | Eine Erfüllung gilt genau einem Anspruch (Angebot und Position). Ein Werk aus mehreren Stücken wird stückweise erfüllt (`units`/`given`). | `trade.js`, `domain.js` | zwei gleiche Maßarbeiten; ähnliches Ding; Anleitung; mündliche Auskunft; erneute Bestellung; Speichern/Laden |
| GPT-P34-06 Leere Extraktion | Ein Bericht über nichts ist die Zeile `{"type":"nothing"}`; eine leere Antwort ist kein Bericht. Die Notfallwiederholung nach §13.7.4 bleibt unverändert. Fehlende Antwortzeilen und am Tokenlimit abgeschnittene Antworten machen die Übernahme sichtbar unvollständig. Die Antwortzeile eines Wegs bleibt optional, sonst verriete die Meldung eine versteckte Falle (`ui1_travel` E4). Keine zusätzliche Modellanfrage. | `extract.js`, `reply_hints.js` `incompleteWhy` | gewöhnliche Szene, neue Person, reiner Schalterschritt; fehlende Antwortzeile; Abbruch am Tokenlimit; abgebrochene Zeile; gescheiterte Notfallwiederholung |
| GPT-P34-07 Anwesenheit | Eine Dungeon-Kreatur kommt per ID nur innerhalb ihrer Ebene (Verfolgung) oder am Tor von Ebene 1 herein. `unlisted` versetzt keinen anderswo wartenden Begleiter. Bei einer Rolle mit einem anwesenden und einem weiteren Kandidaten fragt es nach (§13.6). | `world.js`, `unlisted.js` | Verfolgung auf Ebene 1; Kreatur auf Ebene 2 bleibt dort; gewöhnliche Rückkehr einer abwesend gemeldeten Person folgt weiter der Erzählung |

Angepasste Tests sind als ADAPTED kommentiert: `arch4_failsoft`, `arch4_unlisted`, `extractor261`, `history_storage`, `patch81`.

## 2. Tatsächlicher Rückbau

Gemessen mit `git diff --numstat`. Produkt sind `src/`, `content/`, `index.js`, `lorebook/`, `presets/`, `regex/` und das Manifest. Tests und Werkzeuge sind getrennt gezählt.

| Vergleich | Produkt +/− (netto) | `src/` Zeilen | Tests netto | Werkzeuge netto |
|---|---|---|---|---|
| A0 `851f6278` → `720e7466` | +5.536 / −5.763 (**−227**), 81 Dateien | 53.032 → 52.799 | +36.351 (536 Dateien) | +2.246 (58 Dateien) |
| Paket 2 `ca87eeba` → `720e7466` | +4.067 / −4.733 (**−666**), 46 Dateien | 53.476 → 52.799 | +15.836 | +1.017 |
| Pakete 3/4 `5ba2a922` → `720e7466` | +414 / −204 (+210), 19 Dateien | 52.585 → 52.799 | +12.174 | +828 |

Paket 5 selbst fügt netto Produktcode hinzu: die GPT-P34-Korrekturen und die Zeitkorrekturen aus dem Einzelabgleich. Eine Kürzung als Selbstzweck gab es nicht.

**Entfernt gegenüber A0:**
- das Modul `run9_evidence.js` und 65 Funktionen, gegenüber Paket 2 53. Die Liste je Funktion steht in `docs/ARCH5_ABNAHME.json` `rueckbau`. Beispiele:
  - die Münzumrechnung (`economy.js` `splitCoin`, `parseCoin`, `applyCoin`);
  - der alte Extractorumschlag (`extract.js` `readDeltaEnvelope`, `repairForm`, `softPlace` …);
  - die Ankunftsprüfung (`movement.js` `allowedArrival`, `stepsAllow`, `approachEnd` …);
  - `runtime.js` `unbookedArrival` und `commands.js` `coupledPeople`.
- Neu sind vier Module (`arrival.js`, `quarry.js`, `reply_hints.js`, `unlisted.js`) und 96 Funktionen.

**In Paket 5 entfernt:**
- `NOT_ARRIVED_RULES` und der Block „NOT ARRIVED“; `historyMark` ohne `notReached`; der Kontexthinweis „The last reply's X was not reached“; die Zeile „Nicht angekommen“ samt Zweig `arrive`/`arrival_evidence`; `unbookedArrival`; die Plannerzeile PREVIOUS ARRIVAL (`5f70921e`).
- Die implizite Gildenfiliale, also die Prosaprüfung über Titelwort, anwesende Schreiberrolle und Satzprüfung. Die Halle ist jetzt ein Ort mit der Funktion `guild_hall`. Die mechanischen Voraussetzungen der Auszahlung bleiben geschützt: Ein READY-Auftrag wird an der gemeldeten Halle genau einmal ausgezahlt (Test `patch_batch14_integrity119`).
- `content/rules.json` `movement` mit `movement.authority`, ein toter Schalter (`720e7466`).
- Veraltete Kommentare und Vertragsbeispiele: KNOWN AT → PEOPLE OF, `allowedArrival`, `rejectThrough`.

**Entfernte Modellfelder** (Pakete 1–5):
- Extractormeldungen `arrive`, `enter`, `person.new`/`named`, `creature.new`, `object.new`/`mark`/`move`, `place.reported`, `guild.branch`, `area` und der JSON-Umschlag (`deltas`, `scene`, `seq`). Sie sind durch JSON-Lines-Zeilentypen ersetzt.
- Ortsketten-Populationen, PLACE ANCESTRY und `population_at`.
- NOT ARRIVED, PREVIOUS ARRIVAL und „Nicht angekommen“.
- Kupfer und Silber in Guthaben und Preisfeldern.

**Bewusst verbleibend:**
- `narration_evidence.js` `narratedEvent` (Gruppenerholung, P-nah);
- die Prüfer- und Fold-Integrität (`action_persistence.js`, unverändert);
- historische Fallbacks für ältere Ereignisse ohne neue Felder (`domain.js` `soldUnder`), keine Save-Migration;
- der Kampfplanner-Systemtext (unverändert).

**Vokabelquelle:**
- `tools/gen_vocab.mjs` gibt es in keinem der 1.337 Commits (`git rev-list --all`, `ls-tree`). Die Angabe im Bericht der Pakete 3/4 bezog sich auf kein Repository-Werkzeug.
- `content/deltas.json` ist die einzige, von Hand gepflegte Vertragsquelle. `stronger` ist vorhanden (Regeltext, Feld der Kreaturenzeile, Zusammenfassung) und durch `tests/v4/fixes_4_1_5.test.js` gesichert.

**Goldwährung in den Modellkontexten:**
- In `content/`, `lorebook/`, `presets/` und den Zeichenkettenliteralen von `src/` kommen Silber und Kupfer nur in zwei Formen vor:
  - als Regel „Metall, nie Geld“ (`lore.json`, `rules_text.json`, `commands.json`, `deltas.json`, Lorebook-Währungseintrag);
  - als Erkennung anderer Münzwörter, die zur Klärung führt (`commands.js` CLARIFY „other coin“, `economy.js`, `finance_evidence.js`).
- Eine Preis-, Lohn- oder Zahlungsangabe in Silber oder Kupfer gibt es nicht.
- `rules.json` `registration_fee_src` ist ein Herkunftsvermerk.

**Alte Spielstände:**
- Im Produktcode gibt es keine Save-Migration (Nutzerentscheidung).
- Überführungen alter Antwortformate und Zustände liegen nur in Werkzeugen und Tests und sind gekennzeichnet:
  - `tools/extract_adapter.mjs`, in 205 Dateien genutzt;
  - `tests/helpers/area_model.js` `areaChat`, in 29 Dateien genutzt;
  - `replay.mjs` `goldEngine`.
- 229 Dateien tragen „ADAPTED MOCK“ bzw. „ADAPTED“. Die Originalarchive sind unverändert.

## 3. Ziel- und Schutzkorpus

### 3.1 Zielkorpus (Stufe 1)

`tests/corpus/target/assessment_arch5.json`, Stand `720e7466`; Erwartungen nach Plan in `cases.json`. Gespielt wird jeder Fall auf seinem aufgezeichneten Vorzustand mit den aufgezeichneten Modellantworten (ADAPTED MOCK). Die Antworten stammen von alten Verträgen.

| Kategorie | Anzahl | Fälle |
|---|---|---|
| Fälle / legitim / bewertbar legitim | 44 / 43 / 28 | |
| sofort erfolgreich | 21 | u. a. P1-gebuehr-empfaenger, P1-geld-als-objekt, P1-besitz-decke, W-rueckkehr-koehler, W-zeit-schlaf-zimmer, R-overreach-nordweg, R-dungeonrueckkehr, E-brueterin |
| korrekte Ablehnung | 2 | P1-preiswille, P1-kauf-erzaehlt |
| falsche Ablehnung | 3 | P1-bestellung-uebergabe, P1-unterkunft-zahlung, **P1-unterkunft-folge (engine-bedingt)** |
| P-Fehlbuchung | 4 | P1-verkauf-besitz, R-jagdsuche-wille, E-questobjekt (alle aus aufgezeichneten Plannerantworten), **W-rueckkehr-npc-identitaet (engine-bedingt, Zeit)** |
| nicht messbar | 14 | u. a. E-extractor-ausfall, E-extractor-ausfall-k3, W-kampf-stich, R-ankunft-gilde |
| Wiederherstellung | 6 von 9 messbaren Gelegenheiten | nicht wiederhergestellt: P1-verkauf-besitz, P1-bestellung-uebergabe, P1-unterkunft-zahlung |
| NPC-Rückkehr | 2 von 4 wiederverwendet | nicht: W-rueckkehr-npc-identitaet, W-identitaet-marda (aufgezeichneter Planner/Extractor) |
| Kette über zwei Züge | 1 | P1-bestellung-uebergabe (Ursache: aufgezeichnete Erzählung) |
| Gebietsüberführung ändert das Ergebnis | 9 | |

Die zwei engine-bedingten Befunde:
- **W-rueckkehr-npc-identitaet:**
  - Der aufgezeichnete Planner geht zu `{new: "the keeper's place"}` statt zum bekannten Drowned Eel. Der Weg gilt als nahe Suche, und das Warten bis Tagesanbruch wird sofort gebucht.
  - Die Ortszeile der Antwort legt den Hof danach außerhalb des Gebiets an. Seine Ankunft bucht nachträglich 60 Minuten Weg.
  - Nach §13.4.3 bucht ein gemeldeter Ort außerhalb von Siedlung oder Gebiet ohne eigenen Schritt keine Zeit. Das ist eine P-Fehlbuchung, mitverursacht durch die alte Plannerantwort.
- **P1-unterkunft-folge:**
  - Die Zahlung wird genau einmal gebucht, das Zimmer gewährt. Der Schlaf derselben Nachricht wird abgelehnt („room not booked“), weil der Preis erst aus der Antwort kommt.
  - Im Folgezug ist der Fall wiederhergestellt; es gibt keine Doppelzahlung.

### 3.2 Schutzkorpus (Stufe 2)

Die Schutzprüfungen sind die Tests der Klassen core, ui und replay in `test:release`: **4.250/4.250**, nichts übersprungen, kein `todo`.

Die Zuordnung zu den geschützten Bereichen ist eine Schlagwortzuordnung der 3.814 Testtitel, mit Mehrfachzuordnung. Sie ist keine handverlesene Liste.

| Bereich | Tests | davon Ablehnungsproben | Dateien |
|---|---|---|---|
| Spielerhoheit | 57 | 5 | 44 |
| Geld | 349 | 101 | 143 |
| Besitz | 334 | 81 | 211 |
| Kampf | 441 | 103 | 159 |
| XP | 64 | 12 | 39 |
| Questfortschritt | 349 | 84 | 145 |
| Questbelohnung | 108 | 26 | 72 |
| Dungeonzugang | 197 | 57 | 95 |
| Zeit | 184 | 44 | 100 |
| NPC/Party | 444 | 113 | 208 |

Geänderte Schutztests:
- Die Klassifikation steht je Prüfung in `tests/replay/reference/arch5/replay_class_reconciliation.json`, 164 Einträge, Kategorien mit Mehrfachnennung:
  - A 9: Engine-Regression behoben;
  - B 111: aufgegebene Beschränkung entfällt;
  - C 33: Erwartung nach Plan;
  - D 30: Mock oder Fixture, ADAPTED MOCK;
  - 16 unverändert bzw. neue Wächtertests.
- Geschützte P-Zusicherungen wurden nur über A oder C geändert.
- Ganz gelöscht sind nur Prüfungen ohne P-Zusicherung, die eine aufgegebene Beschränkung absicherten. Jede ist einzeln begründet:
  - 70 Einträge in der Liste `deleted`, davon 64 in `movement_chain.test.js` (Ankunftsbeleg, Ankerbindung, Standpunkt, Annäherungsgrenze, NOT ARRIVED/CORRECTIONS), 4 in `r286_open_authority` und Teile von `g23_270`;
  - dazu die in `5f70921e` genannten Proben: drei Prosaproben der Gildenfiliale, `pilot01` N1/N2 und die `met_evidence`-Szenarien der NPC-Smokes.

## 4. Zusammenhängende Gegenproben

`tests/v4/arch5_gegenproben.test.js`: Jede Gegenprobe ist eine Kette über mehrere Züge mit Speichern/Laden bzw. `regenerate`. Alle sechs sind grün.

| Gegenprobe | Inhalt | Ergebnis |
|---|---|---|
| A Jagdzyklus | Brett, Annahme, Gebiet, Kampf, gekoppelte Rückkehr mit Abgabe, `regenerate` | grün, keine Doppelbuchung |
| B Reise mit Unterbrechung | gekoppelt, mit PULSE; angehalten wartet die Abgabe, weiter: Ankunft und Abgabe einmal | grün |
| C Person und Unterkunft | Rückkehr zu Maren wiedererkannt, Bett gekauft und darin geschlafen | grün |
| D Handel und Leistungen | Angebot, stehender Preis, Kauf, Verkauf, Leistung erst mit der Übergabe | grün |
| E Fehlertoleranz | kaputte Zeile, leere Antwort mit Notfallabfrage, Abbruch am Tokenlimit | grün, P-Größen bleiben, das Spiel läuft weiter |
| F Dungeon und Questobjekt | Ebene 1 geräumt, Siegel gefunden und mitgenommen, beide Aufträge abgegeben | grün |

Weitere Gegenproben:
- GPT-P34 (Abschnitt 1).
- Gebietsgegenprobe je Replay-Fall mit historischer Jagd, im Beleg `reconciliation.json.gz`.
- Einzelfallprobe der erweiterten P-Prüfung (`tools/replay/arch5_probe.mjs`, `arch5/ext_probe.json`): Ortszeile des Adapters, Gebietsüberführung, Kette mit dem Vorzug der neuen Engine.
- Die Kontextzählung (`tests/replay/context_metrics.test.js`) ist mit der Zählung vor der Korrektur rot und danach grün.

## 5. Replay-Konsolidierung

Vorgehen und Herkunft: `tests/replay/reference/README.md`. Werkzeug: `tools/replay/arch5_reconcile.mjs`. Belege: `tests/replay/reference/arch5/`.

### 5.1 Batch gegen `.287` (`b4abc8ab`), vor dem Rebase

- **2.235 Fälle, 1.348 abweichend.** Alle sind mit exaktem Fingerabdruck angenommen (`accepted.json` am Commit `720e7466`), **0 ungeklärt**.
- Klassen:
  - 514 mechanisch, jeder am echten Vorzustand nach P/D/V/S klassifiziert;
  - 175 semantisch;
  - 653 Diagnose;
  - 6 Protokoll.
- Ursachen mit Mehrfachnennung, z. B.:
  - Zugprotokoll 689, Extractorzeilen 659, Erzählung 465;
  - Schrittzeilen 372, PULSE im Gebiet 350, Zeit der Tätigkeit 289;
  - flache Welt/Personen 201, Gebietsmodell 182, P-Besitz 170, gekoppelte Reise 114.
- **150 Fälle ändern ein P-Ergebnis gegen Paket 2** (`ca87eeba`). Jeder hat mindestens eine Einzelbegründung. Ein Eintrag gilt für einen Fall, der nach späteren Korrekturen kein P-Ergebnis mehr ändert.

  | Begründungsdatei | Einträge | davon unter den 150 |
  |---|---|---|
  | `arch5/notes_annexB.json` (Anhang B der Pakete 3/4) | 112 | 112 |
  | `arch5/notes_p34.json` (GPT-P34) | 19 | 14 |
  | `arch5/notes_p5.json` (Paket-5-Einzelprüfung) | 28 | 26 |

  Zwei Fälle sind doppelt begründet. Die Paket-5-Klassen sind:
  - T-W: kreative Kampfausrüstung zum erzählten Preis, 13 Fälle;
  - T-R: richtige Ablehnung, 3;
  - T-S und T-B: Leistungsangebot bzw. Gebot übernommen, 4;
  - O: nur der Ort des Angebots;
  - G: Erzählgegenstand übernommen;
  - Z: nur das Frischedatum;
  - Adapter: Halt-Form.
- Historische Jagden aus Aufzeichnungen vor dem Gebietsmodell zählen im Batch 0. Die Gebietsgegenprobe je Fall steht im Beleg: 150 Fälle, davon 38 mit P-Ergebnis gleich Paket 2.
- **Erweiterte P-Größen gegen Paket 2** (Zeitsumme, Würfe, Kampf, HP/Fertigkeiten, Dungeon, Vereinbarungen):
  - 255 Fälle weichen ab: Zeit 197, Kampf 38, Würfe 32.
  - 231 erklärt je eine am Fall geprüfte Regel: Gebietsgegenprobe 107, gekoppelte Reise 58, Schritt nach dem Weg 21, Wurf nach dem Weg 19, Pauschale bei Ankunft 15, Angriffsbeleg 7, Suchbereich 4.
  - 24 sind einzeln begründet (`arch5/notes_ext.json`), mit Probe je Fall (`arch5/ext_probe.json`). **0 ungeklärt.**
  - Daraus folgte die Zeitkorrektur in `720e7466`: Die Spanne einer beantworteten Tätigkeit wird nicht auf seinen Weg angerechnet.

### 5.2 Modern-Korpus

- 298 Fälle aus einer JSON-Lines-Engine. Die alten Extractorantworten laufen über `tools/extract_adapter.mjs` (ADAPTED MOCK, Originale unverändert).
- Die eine Notfallwiederholung antwortet anstelle einer aufgezeichneten Reparatur. 12 Fälle ändern dadurch nur den Pfad und waren einzeln angenommen.
- Volle P-Prüfung gegen A0 (mit A0s eigenen Werkzeugen) und Paket 2 (`arch5/modern_reconciliation.json`):
  - 29 Fälle mit anderem P-Ergebnis, 19 davon A0 → P2 und 10 P2 → Ende, alle begründet.
  - 4 davon ändern Buchungen: cypress-250#69, #70, hearth-243#57, moss-242#53.
  - Erweiterte P-Größen: 15 Fälle erklärt, ein offener Befund (ak-235#71).

### 5.3 Testklasse

- Die seit `5ba2a922` roten Replay-, Core- und UI-Prüfungen sind einzeln abgeglichen (Abschnitt 3.2). Das stand nicht im Bericht der Pakete 3/4.
- Aus Kategorie A folgten neun Enginekorrekturen in `720e7466`:
  - gekoppelter Weg bei Rast, Schlaf, Suche oder Warten am Ende eines offenen Wegs;
  - Suche nach einem Weg zu einem unbekannten Ort;
  - Schleichwurf gegen die tatsächlichen Beobachter;
  - Zeitregeln nach §13.4.4: Halt mit 0 Minuten, Halt im Ort als Anteil der Pauschale, keine zweite Ankunftszeit, erste anonyme Spanne gehört dem Weg, Reisezeit verdrängt keine beantwortete Tätigkeitszeit, Tätigkeitsspanne nicht auf dem Weg, allein gegangener Weg nimmt niemanden mit.
- Jede Korrektur hat einen Test, der ohne sie rot ist.

## 6. Neue Batch- und Modern-Referenzen

Rebase am Produktstand `720e7466` (`tests/replay/reference/README.md`):

| Referenz | Stand | Vorgänger | Annahmeliste |
|---|---|---|---|
| `batch.json.gz` | Gold, `720e7466`, 2.235 Fälle | `b4abc8ab` (1.348 abweichend, 1.348 angenommen) | `accepted.json` leer; Konsolidierungsliste am Commit `720e7466` |
| `modern.json` | erste Gold-Referenz, `720e7466`, 298 Fälle | `b4abc8ab` (nur über den Pfad verglichen) | `modern_accepted.json` leer |

- Nach dem Rebase: `test:release` mit Batch **0 abweichend** und Modern **0 offen**. Im Modern-Korpus verlangt die Engine in 9 Fällen eine Antwort, die nicht aufgezeichnet ist (darunter fünf sage-248-Züge, die das Tagesbrett abfragen); dort endet der Fall, und die Referenz hält diesen Pfad fest. Vorher waren es 11: aa-234#43 und quill-244#86 brauchen seit Paket 4 keine aufgezeichnete Reparatur mehr.
- `fold_integrity` A2 trennt die Buchführungsfelder des Replays (`adapted`, `unused_answers`) vom Produktdatensatz.
- Die Testklasse Replay war seit `5ba2a922` rot und ist jetzt grün. `classes` und `rules` sind unverändert und wurden mit dem Rebase grün.
- Für die reguläre `.287` bleibt `b4abc8ab` die Referenz.

## 7. Kontextmessung

Werkzeuge:
- `tools/replay/context_chain.mjs`: Batch-Korpus als eigene Kette jedes Stands, mit frisch erzeugten Weltzuständen.
- `tools/corpus/run.mjs --prompts`: die 44 festen Ausgangszustände des Zielkorpus.
- Gemeinsame Zählung: `tools/corpus/context_metrics.mjs`.

Stände: A0 `851f6278`, P1 `89a0e855`, P2 `ca87eeba` (als `git archive`-Export) und der Endstand `720e7466`.

**Messgrößen:**
- Zeichen sind gemessen.
- Tokens sind **geschätzt** (Zeichen/4, wie der Packer der Engine). Ein passender Tokenizer ist offline nicht verfügbar; eine Tokenmessung fand nicht statt.
- Die Narrator-Werte sind die Tokens des Engineblocks nach dem Packer.
- Ausgabe-Tokens sind nicht gemessen.

### 7.1 Feste Ausgangszustände (44 Fälle, Mittel je Aufruf)

| Größe | A0 | P1 | P2 | Endstand | Endstand mit Gebietsüberführung |
|---|---|---|---|---|---|
| Planner Zustand (Zeichen) | 6.989 | 7.000 | 7.000 | 6.889 | 7.319 |
| Planner Regeln (Zeichen) | 50.942 | 50.682 | 50.682 | 51.151 | 51.151 |
| Planner Geo-Anteil des Zustands | 28,1 % | 28,1 % | 28,1 % | 27,0 % | 26,1 % |
| Extractor Zustand (Zeichen) | 11.393 | 11.371 | 11.375 | 9.967 | 10.367 |
| Extractor Regeln (Zeichen) | 58.160 | 58.187 | 58.322 | **35.873** | 35.873 |
| davon geografische Regeln | 35.692 | 35.692 | 36.391 | 17.294 | 17.294 |
| Extractor Geo-Anteil des Zustands | 21,9 % | 21,9 % | 21,9 % | 15,1 % | 15,0 % |
| Narrator-Block (Tokens, geschätzt) | 2.640 | 2.673 | 2.668 | 2.572 | 2.673 |
| Narrator Geo-Anteil | 5,7 % | 5,6 % | 5,7 % | 3,3 % | 6,6 % |
| **Voller Aufruf je Zug** (Planner + Extractor + Narrator, Zeichen) | 138.044 | 137.932 | 138.051 | **114.168** | 115.402 |
| davon geografisch | 44,7 % | 44,8 % | 45,2 % | 37,2 % | 37,2 % |

**Personenkontext bei Rückkehr:** Drei feste Fälle tragen einen Personenblock (P1-persoenliche-zahlung, W-abwesenheit-positiv, R-leiche-tragen). Narrator: zusammen 1.647 Zeichen auf A0 und P1, 903 ab P2 (PEOPLE OF). Extractor: 762 → 903 Zeichen.

### 7.2 Frische Weltzustände (Kette, 10 Läufe, 1.203 Spielerzüge, Mittel je Anfrage)

| Größe | A0 | P1 | P2 | Endstand |
|---|---|---|---|---|
| Extractor Zeichen / System | 69.409 / 58.159 | 69.831 / 58.186 | 69.947 / 58.321 | **45.875 / 35.872** |
| Extractor Geo-Anteil des Zustands | 36,3 % | 34,0 % | 33,5 % | 26,1 % |
| Planner normal Zeichen / System | 58.259 / 50.941 | 58.416 / 50.681 | 58.435 / 50.681 | 58.176 / 51.150 |
| Planner normal Geo-Anteil | 43,8 % | 39,4 % | 39,0 % | 41,6 % |
| Kampfplanner Zeichen | 26.790 | 26.801 | 26.801 | 29.316 |
| Narrator-Block (Tokens) / Geo-Anteil | 2.370 / 6,9 % | 2.510 / 7,1 % | 2.519 / 7,2 % | 2.783 / 4,6 % |
| Personenblöcke Extractor (Anzahl / Zeichen) | 59 / 311 | 58 / 312 | 62 / 544 | 28 / 598 |
| Personenblöcke Narrator (Anzahl / Zeichen) | 43 / 831 | 43 / 841 | 47 / 557 | 17 / 625 |
| Anfragen Planner normal / Kampf | 1.084 / 19 | 1.084 / 19 | 1.084 / 19 | 406 / 277 |
| Endzustand Orte / Personen | 405 / 86 | 408 / 88 | 401 / 86 | 442 / 123 |

Die Kette ist je Anfrage vergleichbar, nicht in der Zahl der Anfragen:
- A0, P1 und P2 scheitern in ihrer Kette oft am Planner (536/525/525 Ausfälle), der Endstand seltener (180). Er spielt dadurch Kämpfe, die die anderen nicht erreichen; daher die anderen Narratormittel und die vielen Kampfplanneraufrufe.
- In vier Läufen endet die Endstand-Kette mit Alarics Tod (b17-rogue#185, b18-rogue#69, b18-warrior#125, b19-warrior#223). Danach fragt sie den Planner nicht mehr (441 Züge über die Todesroute).
- Alle vier Gegner stammen aus einem Brett-Populationsfenster [4,7]. In drei Fällen hatten sie auch im Original Stufe 5–7.
- Neu ist allein b18-rogue: Die Engine ordnet die gemeldete Art im Singular jetzt der Population im Plural zu (Paket 3). Sie gibt deshalb Stufe 5–7 statt 1. Siehe Restrisiken.

### 7.3 Einordnung

- Der Extractor-Systemtext sinkt um **38 %** (58.160 → 35.873 Zeichen), gemessen an festen und frischen Zuständen gleich. Das ist **keine Gesamtkostenersparnis von 38 %**:
  - Der volle Aufruf je Zug sinkt nach Schätzung um rund **17 %** (138.044 → 114.168 Zeichen).
  - Planner und Narrator ändern sich kaum.
  - Ausgabe-Tokens sind nicht gemessen.
  - Die Anfragezahl hängt vom Spielverlauf ab: Notfallwiederholungen, Kämpfe und weniger Plannerausfälle wirken in beide Richtungen.
- Der geografische Anteil sinkt deutlich beim Extractor und beim Narrator; beim Planner bleibt er etwa gleich.
- **Erwartung für Stufe 5:** Die Kosten je Zug werden um die Extractorersparnis geringer sein. Ob das insgesamt günstiger ist, hängt von der Zahl der Anfragen ab und ist erst in natürlichen Läufen messbar.

## 8. Technische Abnahmestufen

| Stufe | Prüfung | Ergebnis |
|---|---|---|
| 1 Zielkorpus | 44 Originalfälle und Gegenproben A–F | Abschnitte 3.1 und 4; zwei engine-bedingte Befunde offen |
| 2 Schutzkorpus | `npm run test:release` | **4.250/4.250** (431 Dateien, nichts übersprungen, kein `todo`, 334 s); Batch 2.235 Fälle 0 abweichend; Modern 298 Fälle 0 offen |
| 3 Fehlerinjektion | `arch4_failsoft`, `arch4_unlisted`, `arch4_lines`, `arch5_gpt_p34` (06), Gegenprobe E | alle Fälle grün (Tabelle unten) |
| 4 Isolierter Host | `npm run smoke:st:isolated`, `node tools/st_live/isolated.mjs --mode both` | Kampagne 72/72; Module Standard 398/400, Failsoft 403/406; `--mode trade_hud` 46/46; `--mode narrator_streaming` 59/59. Revisionsfälle alle grün; rot nur Altbefunde (unten) |
| Werkzeuge | `npm run test:tools` | **249/249** |

Fehlerinjektion im Einzelnen:

| Fall | Nachweis |
|---|---|
| Extractor leer | genau eine Notfallwiederholung (`arch4_failsoft`); Gegenprobe E |
| Extractor abgeschnitten | GPT-P34-06 (`finish_reason` length, Übernahme sichtbar unvollständig); Gegenprobe E |
| teilweise defekte Zeilen | `arch4_failsoft` (eine gute, eine kaputte Zeile); `arch4_lines` |
| fehlendes Plannerziel | `arch4_unlisted`: Person, Kreatur, Objekt, Dungeon |
| Transportfehler | eine Notfallwiederholung; eine abgelehnte Anfrage bekommt keine |
| Swipe / Edit während der Notfallwiederholung | `arch4_failsoft` Wächter Arch-P5 |
| späterer Zug während der Notfallwiederholung | `arch4_failsoft` Wächter Arch-P4 |
| manuelle Wiederaufnahme („Erneut übernehmen“) | `arch4_failsoft` (Totalausfall, Teilübernahme, Kauf); Host `reread_smoke.mjs` |
| fehlerhafter Fold | Integritätsfehler blockiert (`arch4_failsoft`, `fix144_host`, `r281_f0`, `fold_integrity`) |

Isolierter Host im Einzelnen (SillyTavern 1.19.1 `82b64a4`, eigene Sandbox, nur Mock-Anbieter, keine persönlichen Daten):

| Lauf | Prüfungen | rot | Seitenfehler |
|---|---|---|---|
| Kampagne (`npm run smoke:st:isolated`) | 72/72 | – | 0 |
| 23 Module, Standard | 398/400 | pilot01 R2 (2) | 0 |
| 23 Module und Failsoft | 403/406 | pilot01 R2 (2), `noPageErrors` | 1 |
| Handels-HUD | 46/46 | – | 0 |
| Narrator-Streaming | 59/59 | – | 0 |

- **Revisionsfälle**, alle grün:
  - „Erneut übernehmen“ nach unvollständiger Übernahme, mit Speichern/Laden: `reread` 8/8;
  - Speichern/Laden und injizierte Speicherfehler: `save` 4/4, `actionReview` 14/14, `nativeWorld` 5/5;
  - Kontinuität nach Neuladen: `continuity` 7/7;
  - Swipe verwendet den Plan wieder: `swipeReusesPlan`;
  - Notfallwiederholung, Fortsetzung und verschluckte Speicherung: die sechs `failsoft`-Prüfungen.
- **Host-Restarbeiten aus §7 des Auftrags**, alle grün: Handel 46/46, NPC-Smokes `npc169` 14/14 und `npc172` 16/16, Narrator-Streaming 59/59, „Erneut übernehmen“ 8/8.
- **Altbefund pilot01 R2:**
  - Seit .282 K2 trennen freie Behälterwörter kein zweites Stück ab. Die P-Größen stimmen.
  - Die zweite Prüfung wiederholt dieselbe Erwartung nach Speichern/Laden.
  - R2 war auf A0 rot (isolierter Modus `user07_world`) und blieb unverändert (`5f70921e`).
- **Seitenfehler „Stale origin or records before write“** (geklärt, wie in `5f70921e` angekündigt):
  - Er trat einmal auf, im Failsoft-Lauf im Zeitfenster der Module `reread`/`continuity`.
  - STs verzögerte Bearbeitungsspeicherung (`saveChatConditional`) schickt einen Schnappschuss, den die Engine inzwischen überholt hat. Die seit A0 unveränderte Schutzprüfung in `src/v4/action_persistence.js` weist ihn ab.
  - ST protokolliert den Fehler und zeigt seine allgemeine Meldung „Chat could not be saved“. Das nächste Speichern schreibt den aktuellen Stand; alle Lese- und Speicherprüfungen sind grün.
  - Bekannter Altbefund seit E0: Ideenregister TECH-17; Abnahmen .206, .211, .274.

Abnahme des Release-Profils:
- Das Profil lief einmal vollständig, nach allen Code-, Test- und Referenzänderungen von Commit 4; danach änderte sich nur die Dokumentation. Produktcode und Inhalte sind seit `720e7466` unverändert.
- `test:tools` lief vor der letzten Änderung an `tools/replay/context_chain.mjs`, einem Messwerkzeug ohne eigene Tests.

## 9. Zielwerte

| Zielwert (§13.10.2) | kostenlos belegt? | Stand |
|---|---|---|
| ≥ 95 % unmittelbar erfolgreich | nein | 21 von 28 bewertbaren legitimen Zielkorpusfällen (75 %) auf alten Antworten, 14 nicht messbar; engine-bedingt 1 falsche Ablehnung und 1 P-Fehlbuchung. Messbar erst in Stufe 5. |
| ≥ 99 % Wiederherstellung | nein | 6 von 9 messbaren Gelegenheiten im Zielkorpus. Die deterministischen Wiederaufnahmepfade sind in Stufe 3 vollständig grün; die Quote ist erst in Stufe 5 messbar. |
| 100 % korrekte Ablehnungen im Schutzkorpus | **ja** | Alle Schutzprüfungen grün (4.250/4.250); Zielkorpus 2/2 korrekt abgelehnt. Natürliche Ablehnungen gesondert in Stufe 5. |
| keine ungewählte oder falsche P-Buchung | **nein, verfehlt** | Zielkorpus: 4 P-Fehlbuchungen, davon 1 engine-bedingt (W-rueckkehr-npc-identitaet), 3 aus alten Plannerantworten. Schutzkorpus und Replay ohne ungeklärte P-Änderung. |
| kein produktbedingter Kampagnenabbruch | teilweise | Release, Ketten und Host ohne Abbruch. Die vier Tode der Endstand-Kette sind Kampfausgänge. |
| keine wiederkehrende Fehlerkette über zwei Züge | teilweise | eine Kette im Zielkorpus (aufgezeichnete Erzählung); eine Wiederkehr ist erst in Stufe 5 messbar |
| ≥ 90 % Wiederverwendung etablierter NPCs | nein | 2 von 4 Rückkehrfällen; die zwei anderen gehen auf alte Planner-/Extractorantworten zurück |
| 100 % Host-Revisionsfälle | **ja** | Alle Revisionsfälle grün (isolierte Sandbox, nur Mock-Anbieter); rot nur Altbefunde (pilot01 R2, Autosave-Seitenfehler TECH-17) |

Die Quoten des Zielkorpus beruhen auf 28 Fällen und alten Modellantworten unter alten Verträgen. Sie sind keine Erfolgsquoten des neuen Vertrags, und hier sind keine Quoten angenommen oder hochgerechnet.

**Korrekturrunden nach §13.10.4:**
- **Angewandt: 0 Runden.**
- Die Korrekturen in Paket 5 gehören zur Umsetzung der Pakete: GPT-P34-01 bis -07 aus dem Gegenreview, die Kategorie-A-Regressionen aus dem Einzelabgleich und die Zeitkorrektur der erweiterten P-Prüfung.
- Eine Korrekturrunde folgt einer Abnahme mit Zielverfehlung. Die Abnahme in Stufe 5 hat nicht stattgefunden.
- W-rueckkehr-npc-identitaet erfüllt das Kriterium „jede P-Fehlbuchung“. Der Befund ist nicht korrigiert, und das weicht von §9 des Auftrags ab („gezielte Korrektur“). Gründe:
  1. Der Fall entsteht nur zusammen mit einer alten Plannerantwort (Weg zu einem neuen Ort statt zur bekannten Person).
  2. Eine Korrektur ändert die Zeitbuchung der Ankunft (§13.4.3/§13.4.4). Dieser Bereich bekam in Paket 5 bereits sieben Zeitkorrekturen.
  3. Die Korrektur würde Batch- und Modern-Referenz, Kontextkette und Host-Abnahme erneut erfordern.
- Ob das Korrekturrunde 1 wird, entscheidet der Nutzer nach den Reviews.
- P1-unterkunft-folge ist ein Einzelfall und erfüllt das Kriterium nicht.

## 10. Restrisiken

1. **W-rueckkehr-npc-identitaet** (P, Zeit): Ein naher Weg zu einem neuen Ort mit späterer Ortszeile außerhalb des Gebiets bucht 60 Minuten statt keiner Zeit bzw. der Pauschale. Offen.
2. **P1-unterkunft-folge:** Der Schlaf derselben Nachricht wird abgelehnt, wenn der Zimmerpreis erst aus der Antwort kommt. Im Folgezug wiederhergestellt. Offen.
3. **Halt ohne Aufbruch:**
   - Ein Halt des Adapters ohne Minuten und ohne vorherigen Aufbruch bucht die halbe Pauschale und setzt ihn unterwegs (b16-rogue-sale#58, b17-rogue#228, b19-warrior#332).
   - Alle drei Fälle stammen aus Adapterübertragungen alter Antworten. Ob das eine Adapter- oder eine Enginefrage ist, ist offen.
4. **Modern ak-235#71:** erweiterte P-Größe, offener Befund.
5. **Brett-Populationsfenster:**
   - Kreaturen einer Brettpopulation bekommen jetzt auch bei Singular/Plural-Abweichung deren Stufenfenster (b18-rogue: Stufe 5–7 statt 1).
   - Die Fenster kommen vom Brettmodell. Ob ein Novice-Auftrag der Stufe 4 Gegner der Stufe 5–7 tragen soll, ist eine Balancefrage außerhalb dieses Auftrags. Die Kette zeigt dadurch vier Tode.
6. **Gelöschte Tests:**
   - Die 64 gelöschten `movement_chain`-Tests sicherten neben der aufgegebenen Ankunftsprüfung auch D/V-Einzelheiten der alten Ankunftskette.
   - Jeder ist dokumentiert; eine P-Zusicherung war nicht darunter.
7. **Testwerkzeuge:**
   - Alle Korpusprüfungen spielen alte Antworten über Adapter (`extract_adapter.mjs`, `areaChat`). Ein Fehler eines Adapters wäre ein Testartefakt, kein Produktfehler, und umgekehrt könnte er einen Produktfehler verdecken.
   - Alte Spielstände werden nicht migriert (Nutzerentscheidung).
8. **Gildenhalle:** Eine Niederlassung ohne Ortszeile mit Funktion `guild_hall` ist keine Halle mehr. Das Modell muss die Funktion melden; der Vertrag nennt sie (`content/deltas.json`, Zeile `place`). Die Inhaltssiedlungen haben ihre Halle von Beginn an.
9. **Stale origin** (Host): Die Meldung „Chat could not be saved“ kann bei STs verzögerter Bearbeitungsspeicherung zufällig erscheinen (in dieser Abnahme 1 von 5 Läufen), obwohl das nächste Speichern den aktuellen Stand schreibt. Das ist ein Altbefund (TECH-17), die Schutzprüfung ist seit A0 unverändert.

## 11. Kanonentwurf

[Kanonentwurf der neuen Architektur](AVERETH_ARCHITEKTUR_KANONENTWURF.md) (Entwurf, ersetzt nicht `02_DESIGN_KANON.md`).

- Er fasst zusammen, was der Experimentbranch umsetzt:
  - P/D/V/S-Zuständigkeiten, flaches Weltmodell, NPC-Heimat und Identität;
  - Reise und Jagd, Gold und Handel;
  - JSON-Lines-Übernahme und Fehlertoleranz;
  - Kriterien für künftige Fehlerkorrekturen und Welterweiterungen.
- Jede Regel ist §13, §14 bzw. ENT-409–417 zugeordnet.
- Wo die Umsetzung eine Regel auslegen musste, steht **[Auslegung]**. Alle Auslegungen sind dort in §9 zur Bestätigung gesammelt. Neue fachliche Entscheidungen enthält der Entwurf nicht.
- Die Kanonbereinigung folgt nach ENT-415 erst nach natürlicher Spielabnahme und ausdrücklicher Nutzerannahme. Das gilt auch für Core #22 und Lore #15 (Währung).

## 12. Exakte Commits

Experimentbranch `experiment/287-architecture-simplification`, Remote-HEAD geprüft: **e8b14676e4c410d58bb508ba8cf347db56df3691**.

| Commit | Inhalt |
|---|---|
| `dd8336f7cafebf63bec12a839ae20c7bf60395ee` | 1 · GPT-P34-01 bis -07 |
| `5f70921e276e14acd376148547ca744d0fbfcae1` | 2 · Rückbau, Werkzeuge, Host-Smokes (Korrekturen §13.4.3 Lager und `isLooseCoin`) |
| `427a0a266ed64b69fb12bf0ebdad1b5b5311e5fe` | 3 · Replay-Konsolidierung vor dem Rebase, Zielkorpus, Gegenproben |
| `720e746632398adb413a260d5e2518ccc2aea8c3` | 3b · Einzelabgleich der Testklasse, Zeit- und Ankunftskorrekturen, erweiterte P-Prüfung; **letzte Produktänderung** |
| `e8b14676e4c410d58bb508ba8cf347db56df3691` | 4 · neue Referenzen, Kontextmessung, Abnahme, `docs/ARCH5_ABNAHME.json` (nur Tests, Werkzeuge, Referenzen, Doku) |

Der Auftrag sah vier Commits vor. Der Einzelabgleich der seit `5ba2a922` roten Testklasse kam als eigener Commit 3b hinzu, weil er Enginekorrekturen enthält. Er gehört inhaltlich zu Commit 3.

**Verträge** (keine reguläre Versionsanhebung):

| Vertrag | Stand |
|---|---|
| Engine | `4.3.0-c.6.6.287` |
| Planner | `plan-c0.8-exp-arch4` |
| Extractor | `extract-6.0-exp-arch4` |
| Deltavokabular | `delta-2.0-exp-arch4` (`content/deltas.json`) |
| Befehle | `cmd-1.12-exp-arch1` |
| Narrator | `content/narrator.json` 3.3 |

**Referenzen:**

| Rolle | Commit |
|---|---|
| A0 | `851f6278268222d7be73aa454c069f900884486c` |
| reguläre `.287` (Replay-Vorgänger) | `b4abc8abb76923c8e0ed48a9bd0db388770a26eb` |
| Paket 1 / Restkorrekturen | `89a0e855` / `a8bd4cb7` |
| Paket 2 / GPT-P2 | `3afc89f8` / `ca87eeba` |
| Paket 3 / Paket 4 / Abschluss 3/4 | `ac79312e` / `8df0b65b` / `5ba2a922` |
| neue Replay-Referenz | `720e746632398adb413a260d5e2518ccc2aea8c3` |
| main vor diesem Bericht | `9028bc34` |

## 13. Prüfpunkte für GPT und Astra

**Belege:**
- `avereth-engine/docs/ARCH5_ABNAHME.json`: Referenzen, Kommandos, Ergebnisse, Gegenproben, Klassifikation der geänderten Schutztests, Herkunft der Mocks, Kontext, Rückbau, Zielwerte, Grenzen, Risiken.
- `avereth-engine/tests/replay/reference/arch5/`
- `avereth-engine/docs/TESTS.md` (Abschnitt Paket 5)

**GPT (fachlich):**
1. W-rueckkehr-npc-identitaet und P1-unterkunft-folge: Ist das erwartete Verhalten nach §13.4.3 bzw. §13.2 richtig beschrieben? Bilden sie Korrekturrunde 1?
2. GPT-P34-01 bis -07: Gegenfälle in `tests/v4/arch5_gpt_p34.test.js` gegen den Auftragstext, besonders die Grenze „benutzen“ und „nehmen“ (01) und die optionale Antwortzeile eines Wegs (06).
3. Die 28 Paket-5-Begründungen (`notes_p5.json`) und die 24 Einzelbegründungen der erweiterten P-Prüfung (`notes_ext.json`).
4. Die Liste `deleted` in `replay_class_reconciliation.json`: Sicherte eine gelöschte Prüfung doch eine P-Zusicherung?
5. Die [Auslegungen] im Kanonentwurf §9.
6. Brett-Populationsfenster (b18-rogue): Ist das ein Balancebefund für später oder ein Fehler der Zuordnung?
7. Halt ohne Aufbruch: Adapter oder Engine?

**Astra (technisch):**
1. `cd avereth-engine && npm run test:release`: erwartet sind 4.250/4.250, Batch 0 abweichend, Modern 0 offen.
2. `git diff 720e7466 e8b14676 -- avereth-engine/src avereth-engine/content` ist leer: Commit 4 ändert kein Produkt.
3. Die Konsolidierung gegen `b4abc8ab` nachspielen, in einem Worktree am Commit `720e7466`. Dort sind `batch.json.gz` noch die Referenz von `b4abc8ab` und `accepted.json` die volle Annahmeliste:
   `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json` liefert 2.235 Fälle, 1.348 abweichend, alle angenommen, 0 offen. Entsprechend `node tools/replay/modern.mjs` mit 12 angenommenen Pfaden. Das Vorgehen steht in `tests/replay/reference/README.md`.
4. Stichproben aus `arch5/reconciliation.json.gz` (`p_changed_vs_p2`) mit `tools/replay/arch5_probe.mjs <fall>`.
5. Prüfen, dass Adapter nur in `tools/` und `tests/` liegen: `grep -rn "ADAPTED" avereth-engine/src` ist leer, keine Save-Migration.
6. `action_persistence.js` ist seit A0 unverändert (Fold-Integrität).
7. Kontextkette für einen Stand: `git archive <sha> avereth-engine | tar -x -C <ordner>`, dann `node tools/replay/context_chain.mjs --engine <ordner>/avereth-engine --json <f>`.
8. Host: `npm run smoke:st:isolated` und `node tools/st_live/isolated.mjs --mode both`, nur Mock-Anbieter, eigene Sandbox. Erwartet sind die Ergebnisse aus Abschnitt 8; rot nur die beschriebenen Altbefunde.

## 14. Technisches Gesamturteil

**GO für die nächste Abnahmestufe, das GPT-Gegenreview und die Astra-Prüfung.** Begründung:
- Die Stufen 1–4 sind vollständig durchgeführt. Das Release-Profil ist grün, ohne Überspringen.
- Jede P-Abweichung in Batch und Modern ist einzeln begründet, 0 ungeklärt. Die Referenzen sind neu geschrieben.
- Der Rückbau ist nachgewiesen. Die Belege sind maschinenlesbar im Repository und mit den genannten Kommandos unabhängig prüfbar.

**Bedingtes GO für Stufe 5 (natürliche Läufe).** Bedingungen:
1. die Entscheidung über den offenen P-Befund W-rueckkehr-npc-identitaet, gegebenenfalls als Korrekturrunde 1 nach §13.10.4;
2. die Freigabe von Testmodell und Budget.

Die Zielwerte für Erfolg, Wiederherstellung und NPC-Wiederverwendung sind kostenlos nicht belegbar. Die Zielkorpuswerte auf alten Antworten liegen darunter (75 %, 6/9, 2/4).

**NO-GO für eine Produktübernahme.** Sie war nicht Gegenstand von Paket 5 und setzt Stufe 5, den persönlichen Test und die Nutzerannahme voraus (ENT-415).

Paket 5 endet hier.
