# Avereth · Allgemeine Codebereinigung und Architekturprüfung

**17.12.2026 · Claude (Opus 5.5, Denktiefe hoch, Workflow mit zehn Prüfagenten) · reine Analyse, keine Produktänderung, keine Testausführung**

[Anhang A · alle 176 Befunde mit Belegen](02_BEFUNDE.md) · [Anhang B · Modulübersicht aller Produktdateien](03_MODULUEBERSICHT.md) · [Rohdaten `befunde.json`](befunde.json) · [GPT-Gegenreview](04_GPT_GEGENREVIEW.md) · **[Umsetzung Phase 1 (.305)](05_UMSETZUNG_PHASE_1.md)** · [GPT-Gegenreview Phase 1](06_GPT_GEGENREVIEW_PHASE_1.md) · [Nachtrag GK305-01](07_NACHTRAG_GK305.md)

## 1 · Grundlage und Vorgehen

| | |
|---|---|
| Geprüfter Stand | A0 `experiment/211-openrouter-helper-single-runner` · HEAD [`a4b83ba0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a4b83ba0eaf23cd9620a912ba5486e47212df671) · Engine `4.3.0-c.6.6.304` |
| Umfang | `index.js` und alle 277 JS-Dateien unter `src/` (≈ 78.000 Zeilen), `style.css`, Stage-CSS, Medien unter `src/ui` stichprobenartig. `tests/` und `tools/` (Testarchitektur 2.0) waren **nicht** Prüfgegenstand. |
| Maßstab | Kanon ENT-409/410, Verträge laut [03](../../03_AKTUELLER_PROJEKTSTAND.md), Build-Dokumente .302–.304 (Streaming/Erinnerung, Kampfregie, Handel Stufen 0–3), Atlas II/III .301, Questfamilien .296–.300 |
| Methode | (1) Statische Importanalyse über das ganze Repository: Erreichbarkeit ab `index.js` und Exporte ohne Produktaufrufer. (2) Neun parallele Bereichsprüfer auf Modul- und Funktionsebene, jeder mit grep-Belegen. (3) Ein Querschnittsagent für modulübergreifende Dopplungen und die adversariale Gegenprüfung aller gesicherten Befunde hoher Priorität. (4) Eigene Stichproben. |
| Ergebnis der Gegenprüfung | 40 Befunde gegengeprüft: 34 bestätigt, 6 abgeschwächt, keiner widerlegt. Die Abschwächungen sind in Anhang A bei den Befunden vermerkt und unten berücksichtigt. |

**Sicherheit:** *gesichert* heißt, dass Unbenutztheit oder Dopplung per grep im Produktcode belegt ist. *möglich* heißt, dass der Befund plausibel ist, aber eine Detailfrage für den GPT-Gegenreview offen bleibt. Zeilenzahlen sind Schätzungen der Prüfer.

## 2 · Gesamtbild

**Alle 277 JS-Dateien werden geladen; es gibt keine toten Module.** Der Ballast steckt vor allem in **Zweigfamilien innerhalb aktiver Module**. Ein Prüfpunkt am Eingang entscheidet über fast alles: `campaignSupport()` in `src/v4/runtime.js` lehnt vor jedem Host-Einstieg (`index.js` `unsupported()`) alle Kampagnen ab, die nicht Runtime v4, Pfad C und Ruleset 2 haben oder formale private Quests führen. Trotzdem tragen die Module diese Varianten noch vollständig mit:

| Altlast | Umfang (Größenordnung) | Sicherheit |
|---|---|---|
| **V3-Pipeline** (Faktenbericht im Antworttext, Report-Nachfrage, `onEdited`, V3-Kontextkarten, V3-Einstellungen) | ≈ 900 Zeilen in host, engine, delta, context, display, index.js | gesichert |
| **Pfad A / Interpreter** (`interpretMessage`, `interpret.js`, Record-Feld `interp`) | ≈ 350 Zeilen | gesichert |
| **Ruleset 1 und c-Flag** | ≈ 190–210 Abfragen `rulesetOf(...)`, ≈ 130 `c`/`cPath` in commands, world, combat, skills, growth, planner, Orts-/Reisemodulen | gesichert |
| **Formale private Quests und Jobs** (`private_jobs.js`, `privateMode`, `quest.offer`) | ≈ 400 Zeilen | gesichert |
| **Alt-Save-Zweige** ab Startbuild .132 (Verträge ohne `terms_v 2`, DELIVER/GIVE, plan-c0-Orte, Räume vor .190, HUD vor .285, PULSE v1) | ≈ 1.000 Zeilen | **erst nach Anhebung von `CONTRACT_SINCE`** gesichert |
| **Wortlisten auf der Antwortseite und in Zustimmungen** (Party, Kapitulation, Preisbelege, Zimmer-/Schalterlogik, Gewerberegex) | ≈ 2.000 Zeilen Regex-Heuristik | möglich, braucht Fachentscheidung |

Hinzu kommen **übergroße Module**: `v4/world.js` 5.848 Zeilen (davon `applyWorld` als *eine* Funktion mit ≈ 5.350 Zeilen), `v4/commands.js` 3.403, `combat.js` 2.015, `context.js` 1.924, `v4/runtime.js` 1.826, `v4/planner.js` 1.447, `v4/living.js` 1.435, `knowledge.js` 1.384. Außerdem gibt es **verstreute Grundhelfer** (Regex-Escape 20-mal inline, über 40 lokale Wortzerleger mit 9 Stoppwortlisten, Tagesrechnung mit `1440` an über zehn Stellen, sechs Kernwerte fünfmal hartcodiert) und rund **20 MB vermeidbare Mediengröße**.

**Was gut dasteht:** Die Handelsbuchung nach .304 hat eine Kasse (`cash.js coinMove`), ein gemeinsames Buch und Kartenbuchung. Die Questfamilien unter `src/v4/quests/` sind schlank. Das Reisemodell .301 (Atlas II/III, `routes.js`, `road_exposure.js`) ist aktuell und nicht überholt. `src/combat.js` ist kein V3-Rest, sondern die aktive Kampfmechanik; `combat_director` entscheidet nur die Erzählstimme. Die gemeinsamen UI-Modelle (`ui/model/*`) werden von klassischer Ansicht und Bühne geteilt. Die Kampfeffektdateien sind sinnvoll aufgeteilt. Die kleinen Infrastrukturmodule (Stream, Recovery, Revisionen, Persistenz, consent) sind schlank.

**Zahlen:** 176 Befunde (165 Bereichsbefunde, 11 modulübergreifend). Priorität: 39 hoch, 76 mittel, 61 niedrig. Sicherheit: 101 gesichert, 75 möglich. Empfehlung: 37 Entfernen, 75 Vereinfachen, 35 Zusammenführen, 22 Aufteilen, 7 Beibehalten. Gesichert entfernbar sind schon ohne Produktentscheidung schätzungsweise **2.500–3.000 Zeilen**. Mit der Anhebung der Kampagnenuntergrenze und dem Abbau der Antwortseiten-Wortregeln kommen nochmals etwa ebenso viele hinzu.

## 3 · Wichtigste Befunde

Die Auswahl umfasst die Befunde mit dem größten Hebel; alle übrigen stehen mit Belegen in [Anhang A](02_BEFUNDE.md).

| ID | Fundstelle | Problem | Empfehlung | Mehrwert | Risiko | Priorität |
|---|---|---|---|---|---|---|
| K-01, C-03, L-02 | `src/host.js` `processReply` (außer Start auf der Begrüßung), `prepareGeneration`, `reportRequest`/`applyReportAnswer`, `onEdited`; `index.js` `requestReport`/`pendingReport`; `runtime.js` V3-Weichen | Vollständige V3-Pipeline mit Faktenbericht und Report-Nachfrage. `campaignSupport` lässt keine V3-Kampagne mehr durch; `ensureCampaign` legt nur v4 an. | **Entfernen.** Kampagnenstart auf der Begrüßung als eigene kleine Funktion erhalten (L-02 abgeschwächt: die Weiche in `processReplyAny` trägt den Start). | Codeumfang, Wartbarkeit | Gering für das Produkt; viele Alt-Tests rufen die Exporte direkt auf. `stripTrackers` und `recoverReports` wirken in v4 weiter (K-07 abgeschwächt). | hoch · gesichert |
| K-04 | `src/engine.js` `narratorReply`, `trackerDrift`, `combatSpeech`, `foldChat`; `state.js fold`; Reducer `report.missing/requested` | Nur von V3-Funktionen aufgerufen; `engine.foldChat` hat gar keinen Aufrufer. | **Entfernen** zusammen mit K-01. | Codeumfang | Replay-Fixtures aus V3-Zeit; `ownership.js` führt die Typen in seiner Tabelle. | hoch · gesichert |
| K-02 | `src/delta.js reportToEvents` über den Adapter `v3()` in `v4/world.js` | V4-Deltas werden in das alte Berichtsformat zurückübersetzt und ein zweites Mal geprüft. Die Zweige für Zeit, Ort, Gegenstände, Münzen, Quests und Proben bedient nur noch V3. | **Vereinfachen:** V3-only-Zweige löschen; später die verbleibenden Handler direkt nach v4 holen. | Wartbarkeit, Performance | Schritt 2 replay-relevant (Reihenfolge, Seiteneffekte von `reportToEvents`). | hoch · gesichert |
| L-01 | `v4/runtime.js interpretMessage`, Interpreter-Zweig; `v4/interpret.js` Request/Parse/Repair | Pfad A ist unerreichbar. | **Entfernen;** vom Planner genutzte Prompt-Teile nach `command_prompt.js` verschieben. | Codeumfang, Wartbarkeit | Importe in planner/catalog anpassen; Tests nutzen `parseInterpretation`. | hoch · gesichert |
| K-03 | `src/intent.js parseIntent`, `src/ir.js readTurn` | Bei jedem Zug läuft die ganze Regex-Maschinerie (Angriff, Ziel, Namensmaskierung). Im Pfad C entscheidet sie nur Befehl, Erstellung oder Tod; der Rest ist Telemetrie `a0`. | **Vereinfachen** auf einen Kontroll-Klassifikator. | Codeumfang (Performance kaum, Gegenprüfung) | Telemetrie `a0` und Alt-Tests. | mittel (abgeschwächt von hoch) · gesichert |
| Z-01, W-01, L-04, H-16, K-05 | `v4/commands.js`, `combat.js`, `skills.js`, `passives.js`, `v4/growth*.js`, `v4/planner.js` (u. a. `PLAN_C05_*`) | ≈ 200 Ruleset-1- und ≈ 130 c-Flag-Zweige; der Planner hält sogar den kompletten Prompt plan-c0.5 vor. | **Entfernen**, je Modul in eigenem Commit. | Codeumfang, Wartbarkeit | `rulesetOf()` fällt ohne `meta.ruleset` auf `LEGACY_RULESET = 1` zurück: Test-Fixtures ohne Metadaten laufen heute durch Ruleset 1. Erst Default auf 2 setzen. | hoch · gesichert |
| Z-02, H-03, L-05, M-07 | `v4/world.js privateMode`, `quest.offer`, `finishPayment`; `v4/private_jobs.js`; Privatquest-Vokabular in `content/*.json` | Privatquests werden abgewiesen, ihr Vokabular wird aber bei jedem Aufruf zur Laufzeit herausgefiltert. | **Entfernen;** Content-Dateien einmal auf den heutigen Stand bringen. | Codeumfang, Prompt-Klarheit | Neue Vertragsversion Extractor/Planner, falls die Bytes sich ändern. | hoch · gesichert |
| L-03, Z-05, H-01, H-02 | `runtime.js CONTRACT_SINCE = .132`, `FLAGLESS_SINCE`; `guild.js` Vor-v2-Vertragsapparat; `delivery.js`; `resolvePlace legacyMap/oldQuest` | Rund 1.000 Zeilen für Saves älterer Startbuilds, obwohl vor der Beta keine Save-Migration nötig ist. `oldQuest` scannt bei jeder Antwort den Chat. | **Vereinfachen/Entfernen** nach Anhebung der Untergrenze. | Codeumfang, Performance | **Produktentscheidung:** laufende Kampagnen älterer Startbuilds würden abgewiesen. H-01 erst danach gesichert (Gegenprüfung). | hoch · möglich |
| C-01 | `src/context.js buildContext` Altpackung .280, rund 15 `plan2`-Doppelzweige, Schalter `contextPlan` | Zwei vollständige Packverfahren parallel; die alte Packung ist nur noch über einen Einstellungsschalter erreichbar. | **Entfernen.** | Codeumfang, Wartbarkeit | Tests vergleichen beide Packungen; Diagnoseformat v:1 entfällt. | hoch · möglich |
| C-04 | `index.js DEFAULTS`/Einstellungs-UI: `boardVariable`, `runtime`, `planner`, `wordSwaps`, `budget`; `settings.js legacyPlanner` | Wirkungslose Schalter; die Checkbox „Ask for a missing fact report“ steuert in Wahrheit die v4-Narrator-Recovery. | **Entfernen** bzw. `recoverReports` umbenennen. | Wartbarkeit, Bedienklarheit | Gespeicherte ST-Einstellungen behalten tote Schlüssel (harmlos). | hoch · gesichert |
| Z-03 | `v4/world.js applyWorld` (Z. 439–5795) | Eine Funktion mit ≈ 5.350 Zeilen und ≈ 200 Closures auf gemeinsamem veränderlichem Zustand. | **Aufteilen:** zuerst ein explizites Kontextobjekt, dann `world/places`, `people`, `objects`, `trade`, `quests`, `time`, `turn_end`. | Wartbarkeit, Erweiterbarkeit | Hoch, weil Replay byte-gleich bleiben muss; nur in kleinen mechanischen Schritten. | hoch · gesichert |
| Z-04 | `v4/commands.js HANDLERS` | 3.403 Zeilen, alle Kommandoarten in einem Objekt. | **Aufteilen** nach Reise, Aktivität, Gegenstände, Handel, Gilde, Reihenfolge; vergleichsweise risikoarm. | Wartbarkeit | Gemeinsame Registry für gegenseitige Aufrufe; Testimporte. | hoch · gesichert |
| L-06, C-05 | `v4/runtime.js` (6 Aufgaben), `context.js` (500-Zeilen-Funktion, 30 Importmodule) | Größte Wartungsengpässe nach world/commands. | **Aufteilen** nach V3-Abbau. | Wartbarkeit | Re-Export-Fassade für den Übergang. | hoch · gesichert |
| X-01, M-01, W-03, Z-10, H-07 | `party.js partyDecision`, `surrender.js`, `world.js offer/bid/dealTerms`, `finance_evidence.js` | Zustimmung und Entscheidung in fünf Modellen. Das .304-Prinzip „Zustimmung ohne Wortlisten, keine Buchung aus der Antwort“ gilt bisher nur im Handel. Party und Kapitulation lesen Ja/Nein noch per Regex aus der Erzählprosa. | **Zusammenführen** in einen Zustimmungskern (Spielerseite: Planner-Feld plus consent.js; NSC-Seite: strukturierte LLM-Entscheidung). | Wartbarkeit, Erweiterbarkeit | Hoch: Party, Kapitulation und Handel gleichzeitig; Kapitulation ist spielentscheidend. Fachentscheidung nötig. | hoch · möglich |
| H-06 | `finance_evidence.payArgument` | ≈ 100 Zeilen Regex für Betrag, Empfänger und Akt; das Produkt nutzt nur `act === 'claim'`. | **Vereinfachen** auf eine schmale Prüfung „fordert er eigenes Geld?“. | Codeumfang | Naturtest-Tests prüfen Detailausgaben. | hoch · gesichert |
| H-04 | `counter.js shopKind`/`ROLE_TRADES`/`roleTrade`; `items.js openEquipmentStock` | Gewerbeerkennung dreifach als Wortlisten, laut eigenem Kommentar nur „Rückfall bis Stufe 3“; seit .304 liefert der Extractor `e.trade`. | **Vereinfachen:** nur noch typisiert lesen. | Wartbarkeit | NSC ohne `trade`-Feld verlieren ihren Tresen. | hoch · möglich |
| R-01, Z-11, X-05 | `place_book`, `place_refs`, `known`, `known_routes`, `geography`, `dungeon`, `movement`, `travel_continuation`, `features`, `world.resolvePlace` | Mindestens neun Orts- und Namensauflöser mit eigener Normalisierung; drei gleichnamige `inScope` mit verschiedener Bedeutung. | **Zusammenführen:** gemeinsames Textmodul und dokumentierte Auflösungsreihenfolge. | Wartbarkeit, Erweiterbarkeit | Hoch, weil Ortsidentität replay-relevant ist. | hoch · möglich |
| R-02 | `v4/movement.js openWay`, `boundMark`, `realizedBy`, `namesPlace`, `relatesTo`, `norm`, `storedAuth` | Ohne Aufrufer, auch ohne Tests. | **Entfernen.** | Codeumfang | Gering. | hoch · gesichert |
| R-03 | `travel_continuation.js`, Kette planner → runtime → turn → world → context | Adapter `travel_frame` „bis E4b“ über fünf Module; der Planner-Vertrag fragt ihn nicht mehr ab. | **Vereinfachen:** E4b abschließen. | Codeumfang | Wiederverwendete Pläne mit `travel_frame`. | hoch · möglich |
| W-02 | `passive.accept/decline` in commands.json, Planner-Prompt, agency | Altnamen von `development.*`; Handler leiten sich gegenseitig weiter. | **Zusammenführen.** | Prompt-Tokens, Wartbarkeit | Planner-/Kommandovertrag anheben. | hoch · gesichert |
| U-01 | `src/ui/stage/*.png` (8 Sprite-Blätter, 21 MB), `sfx.wav` (2,5 MB) | Unkomprimiert neben gleichartigen WebP-Blättern. | **Vereinfachen:** nach WebP bzw. Ogg/Opus, ≈ 18–20 MB weniger. | Performance (Installation, Bühnenstart) | Gering; Kachelgeometrie muss pixelgleich bleiben. | hoch · gesichert |
| U-02 | `ui/stage/atlas.js` (Atlas I) mit vier Kartenstilen und eigenen Bildtafeln | Seit Atlas III dient Atlas I nur noch als Ortsbuch, Wege-Tab und Gewölbekarte. | **Vereinfachen** auf diese Rolle. | Codeumfang (≈ 900 Z.), Mediengröße | Wege-Tab und Gewölbeansicht hängen an `mountAtlas`. | hoch · möglich |
| U-03 | `ui/view/hub.js`, `turncard.js`, `atmosphere_bar.js` | Die klassische ST-Ansicht wird parallel zur Bühne voll gepflegt. | **Beibehalten** bis zur Produktentscheidung. | ggf. ≈ 1.200 Zeilen | Hoch bei Entfernung (Reisen und Handel in klassischer Ansicht). | hoch · möglich |
| X-02 | host, combat_director, context, guild-UI, unlisted, commands, system_actions, turn_changes | Die Engine liefert Ergebnisse als englische Textzeilen, die an mindestens sieben Stellen per Präfix-Regex zurückgelesen und über Freitextschlüssel ins Deutsche übersetzt werden. | **Vereinfachen:** Ergebniszeilen als `{code, params, text}` mit zentralem Regelkatalog. | Wartbarkeit, Erweiterbarkeit | Viele wortgleiche Paneltests; nur für neue Kampagnen. | mittel · gesichert |
| K-13, U-12, R-10 | `host.foldChat` (immer ab Index 0), `atmosphere.createSceneHistory`, `travel_options.travelOptions` | Der Chat wird pro Zug mehrfach von vorn gefaltet; Reiseoptionen werden pro Render vielfach neu berechnet. | **Vereinfachen:** Fold-Snapshots bzw. Memoisierung. | Performance (wächst linear mit der Chatlänge) | Gering bis mittel; Fold ist die Wahrheitsquelle. | mittel · möglich |

## 4 · Mögliche Fehler als Nebenbefunde

Diese Punkte sind keine Bereinigung, sondern mögliche Fehlfunktionen. Sie sollten vorgezogen und getrennt geprüft werden.

1. **`sameGoods` mit Strings (Z-07, eigene Stichprobe bestätigt).** `v4/trade.js sameGoods(a, b)` vergleicht Objekte feldweise über `Object.keys`. `recovery.js:48` (`namesThing`) und `unlisted.js:200/208` importieren *diese* Fassung, rufen sie aber mit Namensstrings auf. Bei Strings werden die Zeichenindizes verglichen, also gilt nur exakt gleicher Text als gleich. Gemeint war vermutlich der Schlüsselwortvergleich, den `world.js` unter demselben Namen exportiert (`export const sameGoods = sameWords`). Dazu kommt ein Zirkelimport zwischen `commands.js` und `world.js`.
2. **Situation `trade` fehlt in Story-Zügen (X-08).** `engine.playerTurn` setzt `situation 'trade'` per `TRADE_RE`, läuft im Pfad C aber nur für mechanisch geführte Züge. Story-Züge schreiben `situations: []` (`turn.js:165`). `context.js` gleicht das über eigene Prädikate aus. Fachlich klären, ob irgendein Leser sich noch auf die Situation verlässt.
3. **Telemetrie `interp-4.6` ohne Interpreter (L-14).** Native Aktionen protokollieren eine Interpreter-Version, obwohl kein Interpreter lief. Das ist kosmetisch, verfälscht aber Auswertungen.
4. **HTML-Escape ohne Anführungszeichen (X-04).** Teilweise entkräftet: `hud.js` hat für Attribute eine eigene `attr()`-Funktion. Bei `host.js:671 displayEsc` ist noch zu prüfen, ob Ausgaben in Attributkontexten landen.

## 5 · Umsetzungspakete

Die Reihenfolge folgt Abhängigkeiten und Risiko. Jedes Paket ist für sich abnehmbar. Für die Tests der Testarchitektur 2.0 ist je Paket ein eigener Anpassungsauftrag nötig, weil viele Alt-Tests Altverhalten direkt festschreiben.

| Paket | Inhalt (Befund-IDs) | Voraussetzung | Gewinn | Risiko |
|---|---|---|---|---|
| **P0 · Entscheidung Kampagnenuntergrenze** | `CONTRACT_SINCE`/`FLAGLESS_SINCE` auf einen aktuellen Schnitt anheben, mindestens .296, besser .304 oder Beta-Start (L-03, W-13). Vorher Replay- und Testfixtures mit älteren Startbuilds sichten. | Nutzerentscheidung | Schaltet P4 frei | Laufende ältere Testkampagnen werden abgewiesen |
| **P1 · V3-Pipeline entfernen** | K-01, K-04, K-02 (Schritt 1), C-02, C-03, C-04, C-10, C-12, K-07, K-15, L-02; Reducer `report.*`, `swapWords` | keine; Begrüßungsstart erhalten, `stripTrackers` behalten, `recoverReports` nur umbenennen | ≈ 900–1.100 Zeilen | Gering im Produkt, viele Alt-Tests |
| **P2 · Pfad A und Interpreter entfernen** | L-01, K-03, K-10, L-14, L-17, `LLM.interpret`; Prompt-Reste von `interpret.js` in ein Planner-Prompt-Modul | parallel zu P1 möglich | ≈ 500 Zeilen, ein Regexdurchlauf pro Zug weniger | Gering |
| **P3 · Ruleset 1, c-Flag und private Quests** | K-05, K-06, M-02, M-07, M-08, L-04, L-05, L-10, Z-01, Z-02, Z-08, H-03, H-16, W-01, R-08; zuerst `LEGACY_RULESET`-Default auf 2 | nach P1/P2 am einfachsten | ≈ 1.200–1.500 Zeilen, deutlich lesbarere Kernmodule | Mittel für Tests (Fixtures ohne Metadaten) |
| **P4 · Alt-Save-Zweige** | Z-05, H-01, H-02, H-13, H-15, M-12, M-19, R-07, U-11, W-13, `legacyMap`/`oldQuest`, `buy`/`sell` vor .304 | **P0** | ≈ 1.000 Zeilen, weniger Chat-Scans | Replay-Korpora älterer Builds |
| **P5 · Totcode und Exporte** | R-02, R-09, R-15, Z-06, H-11, L-16, L-19, M-15, M-16, C-14, W-15, U-16, K-17 | jederzeit | ≈ 400 Zeilen, klarere Schnittstellen | Gering; Testanpassung je Fall ausweisen |
| **P6 · Grundhelfer und Konstanten** | X-04 (Escape, `flatWords`, `clamp`), X-09 (Zeitmodul), X-06 (Versionskonstanten), X-03 (ein Accessor für den Gildenrang), M-13, M-14, W-08, W-14, Z-15, Z-16, L-08, H-12, H-19, U-14, U-15 | jederzeit; guter Einstieg | Wartbarkeit, weniger Abweichungen | Gering; englische Prompttexte unverändert lassen |
| **P7 · Kontextpackung** | C-01, C-07, dann C-06 (Handelskontext aus `bookOf`) und X-08 (ein Prädikat `tradeContext`) | P1 | ≈ 200 Zeilen, ein Handelsmodell für alle Leser | Kontextsnapshots |
| **P8 · Handel: Antwortseite** (offener .304-Punkt) | Z-10, H-06, H-07, H-09, H-04, H-05, Z-12, M-04 (Buch als eigenes Modul, Zirkelimport lösen), H-08 (Zitat-/Sprecherhelfer aus `finance_evidence` lösen), M-06 nur gemeinsam mit `consent.js`, M-17 (HUD erzeugt noch `offer.accept`) | Fachentscheidung und GPT-Review | ≈ 800–1.000 Zeilen Regex | Mittel; Individualangebote ohne Richtpreis |
| **P9 · Zustimmungskern** | X-01, M-01, M-09, M-11, W-03, W-10, W-11, C-13 | nach P8 | Ein Modell für Handel, Party und Kapitulation | Hoch; eigener Gegenreview je Umstellung |
| **P10 · Strukturierte Ergebnisse und Regelkatalog** | X-02, L-13, U-07, C-13, W-06, W-07, Z-16 | nach P1 | Robuste Übersetzung, weniger Präfix-Regex | Mittel; nur für neue Kampagnen |
| **P11 · Orts- und Namensauflösung** | R-01, Z-11, Z-07 (Fehler vorziehen), X-05, R-16 | P3 hilfreich | Einheitliche Ortsidentität | Hoch; replay-relevant |
| **P12 · Modulzuschnitt** | Z-03 (`applyWorld`), Z-04 (`commands`), L-06 (`runtime`), C-05 (`context`), L-11 (`planner`), K-08/K-09 (`host`/`engine`), M-03 (`knowledge`), M-10 (`combat`), R-05/R-06 (`pulse`/`living`), H-10/H-14 (`trade`/`catalog`), Z-14 (`domain`), W-16, C-15/C-16 (`action_composer`/`index.js`); **zuletzt** X-11 (Verzeichnisschnitt `src/` gegen `src/v4/`) | nach P1–P4, weil tote Zweige die Module stark verkleinern | Wartbarkeit, Erweiterbarkeit | Reine Verschiebung, aber hohe Testdichte; der Verzeichnisschnitt bricht alle Testimporte |
| **P13 · Performance** | U-01 (Medien, sofort), K-13 und U-12 (Fold-Snapshots), R-10 (`travelOptions` memoisieren), U-13, W-09 (gebündelter Forge-Aufruf), K-14 (`validateState` nur bei sichtbarem Debug) | unabhängig | ≈ 20 MB, kürzere Zugzeit bei langen Chats, ggf. weniger LLM-Aufrufe | Gering bis mittel |
| **P14 · UI-Produktentscheidungen** | U-03 (klassische Ansicht), U-02 (Atlas I), C-11 (Alt-HUD), M-05 (zwei Handels-UIs), U-04/U-06/U-10 (Lore-IDs und Bildmotive zentral) | Nutzerentscheidung | bis ≈ 2.000 Zeilen | Mittel |

**Empfohlener Einstieg:** P1 und P2 sind gesichert, haben im Produkt kaum Risiko und den größten Effekt auf die Lesbarkeit. P5, P6 und U-01 aus P13 sind kleine, unabhängige Pakete. P0 sollte früh entschieden werden, weil es P4 freischaltet und P3 vereinfacht.

## 6 · Offene Fragen für den GPT-Gegenreview

1. **Kampagnenuntergrenze (P0):** Auf welchen Startbuild soll `CONTRACT_SINCE` angehoben werden? Laufen aktuell persönliche Kampagnen mit Startbuild vor .296?
2. **Kontrollzüge ohne c (M-02, W-01):** `runtime.js:1061` ruft `playerTurn` für Erstellung, Tod und `#`-Befehle ohne `c:true` auf. Kann ein solcher Zug einen Kampf öffnen und damit heute noch den Nicht-C-Kampfpfad erreichen?
3. **`reportToEvents` (K-02, Schritt 2):** Lässt sich die Rückübersetzung `v3()` byte-gleich durch direkte v4-Handler ersetzen, oder hängen Extractor-Vertrag und Replay an der Reihenfolge ihrer Seiteneffekte?
4. **Antwortseite Handel (P8):** Wie sollen erzählte Angebote ohne Richtpreis (Handwerk, Dienste) künftig erfasst werden: als unverbindliche Information mit Bestätigung per Karte?
5. **Zustimmungskern (P9):** Soll die NSC-Seite von Party und Kapitulation einen strukturierten Entscheidungsaufruf bekommen (Kosten und Latenz je Entscheidung), oder bleibt die Prosalesung für NSC-Antworten bewusst bestehen?
6. **Klassische Ansicht (U-03) und Alt-HUD (C-11):** Bleiben sie vollwertige Modi oder werden sie auf Eingabe und Entwurf reduziert?
7. **`sameGoods` (Z-07):** Ist der strikte Stringvergleich in `recovery.namesThing` und `unlisted.thingDecision` beabsichtigt, oder ein Importfehler?
8. **Kontextschnittstelle (C-06):** Soll „TRADE HERE NOW“ für den Erzähler aus `bookOf` gerendert werden? Ändern dabei abweichende Filter (bezahlte, noch geschuldete Leistungen) den Kontext spürbar?
9. **SC-Name (X-10):** Ist ein konfigurierbarer SC vorgesehen? Sonst bleiben die rund 15 Regexe mit „Alaric“ bewusst bestehen.

Weitere Einzelfragen stehen in Anhang A in der Risikospalte („GPT-Frage“).

## 7 · Grenzen dieser Analyse

- Statisch und breit: keine Tests, kein Replay, kein Laufzeitprofil. Performanceangaben sind aus dem Code abgeleitet, nicht gemessen.
- Die Importanalyse erkennt dynamische Zugriffe nicht vollständig (Objektmaps, String-Schlüssel, dynamische Lader in `ui/stage/frame.js`). Die Prüfer haben das per grep gegengeprüft; bei den UI-Exporten gab es dadurch einige Fehlalarme, die nicht übernommen wurden.
- Content-Dateien (`content/*.json`), Presets, Lorebook und Schemas wurden nur dort betrachtet, wo Code sie zur Laufzeit umschreibt.
- Zeilenschätzungen überschneiden sich zwischen Paketen (z. B. P1 und P3 in `context.js`) und sind nicht addierbar.
- Keine Bewertung der Spielmechanik oder Balance; Fachentscheidungen (P0, P8, P9, P14) bleiben beim Nutzer.
