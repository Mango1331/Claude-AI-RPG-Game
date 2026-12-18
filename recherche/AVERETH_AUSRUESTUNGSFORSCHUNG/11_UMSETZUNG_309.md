# Ausrüstung I + II · Umsetzung und Abnahme .309

**18.12.2026 · [Produktstand 5aa71dff9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5aa71dff9e4195503dcd6957732559197592dde0) · [Änderungen gegenüber .308](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0d9f8acf704e925ebb512d81a40371b5e28e6461...5aa71dff9e4195503dcd6957732559197592dde0)**

## Entscheidung und Umfang

Der Nutzer hat nach GPT-Gegenreview den [Fachplan I + II](09_FACHPLAN.md) zur Umsetzung und bei erfolgreicher Abnahme zur Integration freigegeben. Die Freigabe wurde im Auftrag mitgeteilt. Sie betrifft F/E und hebt die frühere Sperre für diesen Umfang auf. ENT-516 präzisiert [ENT-495–498](08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md). Die Planung bleibt als historische Vorlage lesbar. Ihre 10 % wurden ausdrücklich auf **20 %** erhöht. Ein eigenständiges Urteil zum implementierten Code steht aus.

Produktbasis war die freigegebene .308 einschließlich Nachtfalter. Der Implementierungsbranch `implementation/gear-fe` entstand direkt auf `0d9f8acf7`. Der ältere Versuchsstand `experiment/gear-research` und die getrennten Claude-Korrekturen G1/G2/G4 (`ac125e47a`) wurden nicht übernommen. Keine Veränderung an Claudes festgeschriebenem OpenRouter-Naturtest.

## Tatsächliche Verteilungen

| Quelle | Regel in .309 |
|---|---|
| Reguläre neue F/E-Ausrüstung | Crude, Common und Fine bleiben gewöhnlich schlicht. Superior hat 25 % Wahrscheinlichkeit für eine passive Wirkung. Exceptional hat regulär genau eine Wirkung. |
| Verankerte Einzelstücke | Eine feste Wirkung überschreibt die reguläre Ziehung unabhängig von der Qualität. Beide ersten Stücke sind Fine. |
| Mossback Warrens, Ebene 1 | Beim ersten berechtigten regulären Fund **Floodwatch**, F-Schild mit Bridge Guard. +2 DEF bei Feindkontakt, begrenzt durch die gemeinsame Obergrenze. Reguläre Gruppen sind `scouts` und `warband`. |
| Mossback Warrens, Ebene 2 | Beim ersten berechtigten regulären Fund **Night’s Due**, leichte E-Rüstung mit Last Light. +2 MATK bei höchstens 40 % HP im Kampf. Reguläre Gruppe ist `guards`. |
| Andere berechtigte F/E-Ebenen | Einmalig 20 % auf ein zusätzliches Superior-Stück. Daraus folgen rechnerisch 5 % mit Effekt, 15 % ohne Effekt und 80 % ohne zusätzlichen Gegenstand. |
| Erster Boss-Hauptfund | Bestehende Verteilung mit 6 % Stein und ansonsten 90 % Superior / 10 % Exceptional. Das ergibt 30,55 % Hauptfunde mit Effekt. Trophäen, Wiederholungs- und Wächtertabellen bleiben erhalten. |
| Handel | Neue Varianten erhalten keinen eigenen Preisaufschlag. Der geltende Preisweg für das Grundprofil sowie die Ankaufregeln gelten weiter. |

Die Angaben sind Regeln und daraus berechnete Wahrscheinlichkeiten. Eine empirische Häufigkeitsmessung oder ein Naturtest war nicht Teil der Abnahme. Die garantierten Anker ersetzen den normalen Versuch. Die Gruppenzuordnung verhindert, dass ein Begleiter eines Bosses einen regulären Fund auslöst. `dungeon.gear_checked` speichert auch einen Fehlschlag außerhalb des Zyklus. Revision vor der Buchung stellt den früheren Anspruch her, der Schlüssel für den Wurf bleibt gleich.

## Umsetzung für die Gegenreview

- **Katalog und Besitz.** `content/gear.json`, `schemas/gear.schema.json`, `src/gear.js` und `src/content.js` halten Definitionen, erlaubte Basen, feste Quellen und deren Prüfung zusammen. Das Profil enthält Herkunft, Stückkennung und eine Kopie der Wirkungsdefinition. Objekt-ID, Warenschlüssel und Angebotszeile erfüllen getrennte Aufgaben. Die Engine verwendet eigene deterministische Ziehungen ohne zusätzliche Modellaufrufe.
- **14 Varianten.** Bridge Guard, Last Light, Still Point, Second Wind, Deepglass, Scholar’s Stitch, Rampart, Breakwater, Stillwater, Counterweight, Ferryman’s Due, Backlight, Ember Lance und First Blood. Ihre Werte entsprechen der Startauswahl in §4 des Plans. Ember Lance wirkt nur auf `mage.flame_lance`. First Blood setzt eine ATK-skalierende Hinterhaltseröffnung voraus. Keine neue Krit-Chance oder eigene Elementarphysik.
- **Mechanik.** `src/passives.js` summiert getragene Quellen, persönliche Passive und das Klassenmerkmal. `src/combat.js` nutzt die gemeinsame Schlagrechnung auch für die Grenzwerte der Vorschau. Die Maxima werden beim Wechsel über die gebuchten Ausrüstungsereignisse begrenzt. Ein kompletter Satz erhält seine Grenze nach dem letzten Tausch. Ein höheres Maximum löst keine Regeneration aus.
- **Waren und Aufträge.** `src/v4/items.js`, `world.js`, `counter.js`, `trade.js` und `src/trade_input.js` verbinden Grundprofil, Bestand und Zustimmung. Die generische SUPPLY-Abgabe überspringt Effektware und Unikate. Vertragslohn und XP bleiben unverändert.
- **Anzeige.** `src/gear_view.js` stellt Vergleichsangaben für Atelier, Inventar, Markt und Belohnung bereit. `Inspect` zeigt ein größeres Symbol und die Werte des Stücks. Die Ansicht trennt Bedingungen, Begrenzungen und gerundete Kosten. Beispiel auf P1 mit Scholar’s Stitch bei Arcane Bolt 10 → 10 MP, bei Flame Lance 16 → 15 MP. Die Spieltexte der neuen Gegenstände und Effekte sind Englisch. Die vorhandene deutsche Bedienoberfläche bleibt erhalten.

## Abnahme auf dem Produktstand

| Prüfung | Beobachtung |
|---|---|
| Gezielte Entwicklungstests | Content und Regelsystem, Party, Aufträge, Handel, Lebenszyklus, Kampfregie und UI jeweils über ausgewählte Dateien. Die neun neuen [Ausrüstungsfälle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5aa71dff9e4195503dcd6957732559197592dde0/avereth-engine/tests/v4/gear.test.js) sind im Thema `regeln` registriert. |
| Fundanker | Mit den realen Ebenendefinitionen und `slotEntityEvents` wurden berechtigte Gegner in einem Testzustand erzeugt und als besiegt verbucht. `lootEvents` erzeugte auf beiden Ebenen das vorgesehene Stück. Nach einem Zykluswechsel gab es keinen zweiten Versuch. Ein weiterer Test deckt Erfolg und Fehlschlag auf einer regulären Ebene ab. Das ist ein mechanischer Nachweis ohne ausgespielte Anreise. |
| Lebenszyklus | Veränderte Angebotsvariante abgewiesen, gewählte Variante gekauft, Doppelbuchung verhindert, für gewöhnliche Lieferung gesperrt, angelegt, mit ihr angegriffen, abgelegt, zwischen Personen bewegt, verkauft und durch Ereignisrevision zurückgeholt. Vergleich mit dem geladenen Profil und dem vorherigen Geldstand. |
| Wirkung | Bei bereits 9 DEF-Punkten aus persönlichen und Klassenquellen bleibt für Bridge Guard +1. Bei 10 bleibt +0. Tests für die HP-Grenzen, ein gleichwertiger Tausch ohne zwischenzeitlichen Verlust und die Begrenzung aller drei Ressourcen. Reale Angriffe prüfen den Rohkraftunterschied von Ember Lance und First Blood. Der [Kampfregiefall](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5aa71dff9e4195503dcd6957732559197592dde0/avereth-engine/tests/v4/kampfregie4.test.js) vergleicht dieselben Buchungen mit einer getragenen Arcane-Reduktion in drei Modi. |
| Browser | Chromium mit dem realen Atelier und zwei eingesetzten Prüfstücken in der lokalen Charakterfixture. Auf 1360 und 790 Pixel Breite Inspektion geöffnet, Anprobe gestartet und geschlossen sowie Kostendarstellung geprüft. Bei Arcane Wave sichtbar 13 → 12 MP. Der gespeicherte Zustand blieb gleich. Nach der ersten Probe wurden doppelte Angaben entfernt und die Detailhöhe begrenzt. [Geteiltes Fenster](bilder/inspektion_309.png). |
| Release | Ein Lauf `npm run --silent test:release -- --json` auf dem sauberen Commit. **Bestanden** laut Testarchitektur 2.0 mit 157 Dateien und 1.051 von 1.053 Tests grün. Keine übersprungenen, abgebrochenen oder offenen Tests. Laufzeit 158,012 s. [Originalbericht](abnahme_309/release.json). |
| Host | Ein Start von `campaign_current` im markierten SillyTavern 1.19.1 (`82b64a4`) mit Node 24.22.1, Chromium 156 und lokalem Mockprovider. **78/79, formal fehlgeschlagen** in 183 s. Alle 78 übrigen Prüfungen bestanden. 63 lokale Mockanfragen, kein kostenpflichtiger Lauf. [Laufbericht](abnahme_309/host.json) · [Prüfpunkte und Fehler](abnahme_309/host_checks.txt). |

**Ausdrückliche Ausnahme des Nutzers für diese Integration.** Nach Vorlage des Ergebnisses akzeptierte der Nutzer den belegten externen Hostfehler und gab die Integration genau des geprüften Commits frei. A0 wurde nach erneutem Remote-Abgleich per Fast-Forward von `0d9f8acf7` auf `5aa71dff9` gesetzt und der Remote-Stand verifiziert. Kein weiterer Hostlauf und keine Änderung am Test oder an den Prüfkriterien.

Der einzige fehlgeschlagene Prüfpunkt war `noPageErrors`. Im [Browserauszug](abnahme_309/host_browser.txt) steht unmittelbar nach `HTTP 500 POST /api/horde/text-models` der JSON-Lesefehler, gefolgt von `HTTP 500 POST /api/horde/status`. Das frische ST-Profil startet mit `koboldhorde`. Der Test wechselt nach dem Laden auf den lokalen Mock. [ST-Endpunkt](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/src/endpoints/horde.js#L96-L126) und [ST-Client](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/horde.js#L55-L63) erklären den Ablauf. Bei einem Fehler liefert der Host Text statt der erwarteten JSON-Liste. Welche Ursache die externe Abfrage scheitern ließ, bleibt offen. Der vorherige Einrichtungsstopp wegen des nicht beschreibbaren npm-Caches lag vor dem Kampagnenstart und wurde durch einen temporären Cache behoben. Die Ausnahme gilt ausschließlich für diesen Lauf.

**Zwei bekannte Abweichungen im Node-Release.** Scarp Hold in `living_world.test.js:178` ergab 0 statt 3 Gegner. Der Gildenweg in `quest_families.test.js:513` ergab 5 statt 15 Minuten. Beide Signaturen stimmen mit den schon auf .308 registrierten Fällen überein. Kein Test oder Schwellenwert wurde zu ihrer Umgehung geändert. Gerade wegen des ersten Befunds sollte die tatsächliche Erreichbarkeit weiterer Ebenen im Spiel beobachtet werden.

## Installation und nächste Prüfung

[Installationshinweise für .309](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5aa71dff9e4195503dcd6957732559197592dde0/avereth-engine/docs/BUILD_309_AUSRUESTUNG.md). Den vollständigen Erweiterungsordner ersetzen, SillyTavern neu laden und die Buildnummer prüfen. Erzählerkarte, Preset und Lorebook bleiben unverändert. Die Vertragsgrenze bleibt .305. Bereits erzeugte Stücke erhalten keine Merkmale nachträglich. Für alle Fundchancen empfiehlt sich eine neue Kampagne. Die persönliche Installation wurde nicht angefasst.

**GPT-Gegenreview zum Produktcommit** bitte gegen .308 durchführen. Vorrang haben die Identität bei gleichnamigen Angeboten und Übergaben, der Schutz vor doppelten Funden nach Revision und beim Ebenenwechsel, die Begrenzung der Ressourcen bei erzwungenem Wechsel und die Übereinstimmung von Anzeige und Wirkung. Eigenständig am Code geprüfte Befunde von übernommenen Testergebnissen trennen.

Für die nächste Balancerunde bleiben der wirtschaftliche Mehrwert der zwei garantierten Fine-Stücke, die tatsächliche Häufigkeit von Superior-Effekten, die Stärke beim Übergang F → E sowie Rundungsverluste und selten nutzbare Spezialisierungen zu beobachten. Keine Freischaltung von D–S, Handwerk, Verzauberung, Sets oder aktiven Gegenstandsfähigkeiten. Drehbare Gegenstände und Explosionsansichten bleiben unter ENT-512 vorgemerkt.
