# Avereth – GPT-Gegenreview der gemeinsamen Umsetzung .317

**Stand:** 19.12.2026 · Dokumentationsbasis main `b803e9ee` · Produkt A0 `experiment/211-openrouter-helper-single-runner` @ `dbcd2d118dc6a5685e5517cb30d7932f2244c267` (4.3.0-c.6.6.317) · Vergleich .316 `2449bca04f95fa7edb65c8144cbcb2e3bf3017f8`.

## 1. Urteil

**Technisch deutlich verbessert; persönlich testbar, aber vor dem nächsten längeren natürlichen Run empfiehlt sich ein einziger kleiner Restpatch.** Kein Architektur-Neustart, keine neue große Balance-Simulation, keine C/D-Erweiterung. Die Integration der vorherigen U37-/Codex-Korrekturen ist in den gezielt geprüften Fällen intakt. Die hier gefundenen Restlücken rechtfertigen gezielte Regressionstests, nicht eine Wiederholung der vollständigen Forschungsphase. Keine Produktänderung durch diesen Review.

Grundlagen: [gemeinsamer Auftrag](04_CLAUDE_UMSETZUNGSAUFTRAG.md), [Claude-Abschluss](05_CLAUDE_UMSETZUNGSBERICHT.md), die drei Reviews sowie der U37-Codex-Patch und sein GPT-Gegenreview. Alle 55 geänderten Dateien des Produktvergleichs wurden auf den exakten Git-Blob-Hash abgeglichen. Der lokale Testbaum ist bewusst ein selektiver Checkout (kein vollständiger ST-Release-Checkout).

## 2. Unabhängige Prüfung und Ergebnis

| Prüfung | Ergebnis |
|---|---|
| Vier neue MV317-Suiten (Combat, Growth, Trade/Quests, World) | 32/32 |
| Bestehende AP08-, GPT300-, AP11- und Contract-Suiten | 32/32 |
| U37-Originalarchiv: Prefix-Fold mit .317 (1.924 Events) | 186/186 gültige Zustände |
| Sechs ursprüngliche Questabschlüsse, einzeln auf .317 rekonstruiert | 6/6; 1.170 Gold / 7.902 XP; jede Doppelabrechnung verweigert |
| U37 M208, Wolfskampf: Sprint | Alle fünf Wölfe reagieren; kein kostenloses Laufen am Gegner vorbei |
| U37 M268, Kampf mit drei Guards | Boss-Slot vorhanden |
| U37 M241, historischer Händler mit fehlendem typisierten Trade-Feld | Ladenzeit auch beim normalen alten Angebotsweg wirksam |
| Vier zusätzliche Gegenproben | Siehe CP317-01–04 |

Eigener Testbefehl (aus dem Engine-Verzeichnis):

```sh
node --test --test-reporter=spec tests/v4/mv317*.test.js tests/v4/{ap08_field_freetext,gpt300_review,ap11_narrator_context}.test.js tests/unit/contracts.test.js
```

Die 64 Node-Tests liefen nach Ergänzung der beiden unveränderten historischen Gzip-Fixtures grün. Die U37-Prüfung ist eine Rekonstruktion historischer Eventzustände plus ausgewählte erneute Engine-Operationen, keine neue interaktive Kampagne oder Neugenerierung des ganzen Runs.

Claude berichtet zusätzlich die vollständige Release-Suite 1.145/1.145 (168 Dateien, 93 s), ST-Isolated-Smoke 80/80 (0 Seitenfehler), unveränderte Modellverträge und ein Release-ZIP. Die Vollsuite, das vollständige UI-Verhalten im Browser, ZIP-Inhalt und ZIP-Prüfsumme wurden hier nicht eigenständig wiederholt. Kein kostenpflichtiger Modellaufruf. Claudes 33-Befunde-Erledigungsbilanz ist als Implementierungsstatus zu verstehen, nicht als Nachweis jedes Randfalls oder natürlichen Spielgefühls.

## 3. Neue Restbefunde (Korrekturvorschlag, noch nicht implementiert)

### CP317-01 – Weltereignis weiterhin durch beigefügte Lernabsicht unterdrückbar (P2)

`src/v4/pulse.js` / Turn-Pfad, GV-04. Die Trennung reiner Lernzüge von gemischten Weltzügen deckt Reise/Weiterreise und Pausen ab, aber nicht sämtliche tatsächlichen Szenenhandlungen.

Reproduktion: kontrollierte Variante eines U37-Zustands (M208, für diese Gegenprobe friedliche offene Szene im Duskreach-Gebiet, keine laufenden Gegner). Derselbe Seed/Spielzug: `activity search what landmarks` wird autorisiert, PULSE würfelt (7,2 bei 15 Prozent), ein friedliches Treffen öffnet sich. Hinzufügen von `study guard`, 30 Minuten, ohne gültige Lernquelle: Suche bleibt autorisiert, Lernen verweigert, PULSE würfelt überhaupt nicht (`reason: learning`). Reines ungültiges Lernen unterdrückt dagegen erwartungsgemäß.

**Korrektur:** tatsächliche Weltaktion und (nur) administrative/reine Lernhandlung sauber unterscheiden, ohne neue Extraktor-Komplexität. Auch ungültiger beigefügter Lernwunsch darf eine legitime Weltaktion nicht pauschal immunisieren. Alle bisherigen Ausschlüsse (Hard Stop, bestehende Exposition, gezielte Suche usw.) erhalten. Echter Turn-Regressionstest mit Suche, Suche+Lernen, reinem Lernen.

### CP317-02 – Kurze Materialnamen umgehen den Schutz vor falschem Sammeln (P2)

`src/v4/living.js::gatherEvents`, GV-05. Bedeutungswörter werden nur ab mehr als drei Zeichen berücksichtigt. Kontrollierte Gegenprobe mit sichtbarer Kristallader (3 Glimmer Crystal Shards):

- `pick up moss`: keine Ernte, korrekt.
- `collect gems`: keine Ernte (hier ausdrücklich nicht passender Begriff).
- `pick up ore` oder `collect sap`: Glimmer Crystal Shards werden fälschlich als gewählte Ressource gebucht; Ader wird verbraucht.
- `gather what I can here`: generisches Sammeln funktioniert.

**Korrektur:** kleine semantische Stopwort-/Materialprüfung statt bloßer Länge; kurze Materialbegriffe und passende Synonyme berücksichtigen. Expliziter Widerspruch darf keinen Bestand verändern, absichtlich generischer Sammelwunsch bei eindeutigem sichtbarem Angebot bleibt erlaubt. Gezielte Positiv-/Negativtests, kein neuer generischer NLP-Parser.

### CP317-03 – Seltene Alt-/Atlas-Händler umgehen buchbare Ladenzeiten (P2/P3)

`src/v4/settlement.js::shopClosed`, `src/v4/trade.js::offerLocationWhy` und Stage-Counter; CP316-02. Normaler U37-Schmied ohne explizites Trade-Feld korrekt repariert. Jedoch reichen zwei Aufrufer den Content-Katalog nicht an den Shop-Fallback weiter.

Kontrollierte U37-M189-Variante „The Dry Scale“ (Atlas-Rolle game bleibt, NPC-Trade/Tags/Sub entfernt, öffentlicher Occupation-Fakt auf „merchant buying hides and fangs“ geändert, 02:00 Uhr): `tradeOf(state,npc,content)` = loot, ohne content = null; `shopClosed(...,false,content)` = true, ohne content = false; normale nichtkanonische Angebotsvalidierung meldet keinen Schließgrund. Kein beobachteter tatsächlicher Nachtverkauf im Originalrun.

**Korrektur:** konsistente content-aware Händlererkennung über alle kommerziellen Angebots- und UI-Pfade; keine pauschale Ladenzeit für private Übergaben. Test für diesen seltenen Fallback und weiterhin normale U37-Händler.

### CP317-04 – Warnung vor Verlust der letzten Lernquelle fehlt im regulären Stage-Warenkorb (P2/P3, statischer Codebefund)

`src/ui/stage/counter.js`, insbesondere Z. 162–169, GV-07. `learningNeed` warnt nur innerhalb von `if(invalid.size)` für eine mengenmäßig ungültige Auswahl. Beim gültigen verkaufbaren Warenkorb wird normal `draft.reason` angezeigt; die Warnung wird nicht übernommen. Altes Handels-UI und Inventar haben Hinweise; das macht den bevorzugten Stage-Handel nicht vollständig abgesichert. Kein unabhängiger Browsernachweis für diesen Befund.

**Korrektur:** sichtbarer Hinweis/Bestätigung bei absichtlichem Verkauf bzw. Weggabe der letzten nutzbaren Lernquelle; ohne Sperre oder neue Lernrestriktion. Abgleich mit bereits vorhandener Abwurfbestätigung; auch gewöhnliche gültige Warenkörbe testen und Mehrfachquellen nicht fälschlich als letzte markieren.

## 4. Spielgefühl und verbleibende kleine Entscheidungen

- **Kampf:** Die neuen taktischen Verbindungen sind sinnvoll: Reaktion auf Sprint, Ausrüstung, Treffer und Effekte, kein kostenloses vollständiges Umgehen des Gegners. Kein Anhaltspunkt für neue große Balance-Runde aus diesen Tests. Die absichtlich beibehaltene E6-Beschränkung bei geteilten Kämpfen ist eine Regelentscheidung, kein verdeckter neuer Befund.
- **Klassen:** Die Nachentwicklung einer Klasse wird besser mit tatsächlich erlernten Richtungen/Tags/Attributen verbunden; die Mechanik bleibt offen und verspricht keine garantierte Klasse allein durch einen Namen. Agil/Duelist und Rogue/Warrior sollten im natürlichen Spiel darauf geprüft werden, ob die erwünschte Entwicklung für Spieler erkennbar und planbar ist. Keine willkürliche erneute Neuberechnung der Klassenschwellen.
- **Freie Welt:** Atlas/Erkundung und vorhandene Feldnotizen stärken das gewollte Spiel abseits der Gilde. Eine gezielte Suche nach einem starken Einzelgegner statt Rudel ist dadurch nicht als neuer deterministischer Selektor belegt. Natürlichen Jagdversuch abwarten statt noch ein neues großes Subsystem entwerfen.
- **Lernen:** GV-10 gibt Gründe für Quellen/Steine/Manuals. Die explizite Auswahl von Lehrerrang/Disziplin im gebundenen Trainingspfad bleibt offen (learn_rank/tags/aspects werden bei train weiter ignoriert). Kleine spätere UX-Verbesserung, keine Voraussetzung für diesen Spieltest.
- **MV-15/GV-11:** Die nicht eingebaute Aussage über Abwesenheit bzw. permanente Nichtexistenz ist transparent sinnvoll zurückgestellt; kein Zwang zur Offenlegung verborgener Weltinformationen.
- **MV-16 – Pfeile:** Es fehlt weiterhin der kanonische Pfeilpreis. Empfehlung zur Entscheidung: vorläufig 1 Gold pro Standard Arrow, also z. B. 10 Stück/10 Gold. Reine In-memory-Gegenprobe mit einem entsprechend ergänzten Warenpreis: Angebot 10/10; erfolgreicher Kauf, genau 10 Gold Abzug, Munitionsbestand +10, Rückverkaufswert insgesamt 10 Gold unter der bestehenden Rundung; kein Geldgewinn. Das ist kein bereits implementierter Preis und kein Balancebeweis. Diese kleine Entscheidung ermöglicht einen vernünftigen Arsenal-/Bogen-Test ohne neue Währung oder ganze Wirtschaftssimulation.

## 5. Empfohlener Umfang der nächsten Arbeit

Ein einziger Restpatch: CP317-01–04 nachprüfen und gezielt beheben, gegebenenfalls den vom Nutzer freigegebenen Pfeilpreis aufnehmen. Bestehende gezielte Tests plus je ein aussagekräftiger Regressionstest pro Restbefund; einmal vollständige technische Suite und fokussierter UI-Smoke auf dem Schlussstand. Keine Wiederholung großer Simulationsmatrizen und keine zusätzlichen kostenpflichtigen Naturtests. Claudes ausführliche Zwischen-Suites sind für fünf Teilpakete nachvollziehbar, aber für so einen begrenzten Nachpatch nicht notwendig. Keine Produktfreigabe aus Git-HEAD ableiten.

Danach nächster persönlicher E-Rank-Run mit freier Welt, optional Jagd, Klassenentwicklung und Waffenwechsel. Den Eindruck von Handel, Lernquellen, Rast/Bewegung und Kämpfen am realen Spielverhalten messen. .317 ist bereits auf dem regulären A0-Produktbranch vorhanden; Installation bzw. persönliche Testfreigabe bleiben getrennt.
