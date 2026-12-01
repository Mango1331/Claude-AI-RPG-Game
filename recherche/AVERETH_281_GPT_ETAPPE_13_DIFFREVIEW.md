# Avereth .281 – unabhängiger GPT-Diffreview Etappe 13

**01.12.2026 · G-K2 / I-P3, Siedlungseigenart.**

Prüfstand: [Etappe 13, fdb3ae4c508817617adc0846ddce30b9638c2435](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fdb3ae4c508817617adc0846ddce30b9638c2435), vor GR2. Ausgang: Etappe 12 einschließlich Dokumentationsmerge ff97b940383e9df301b52e294594928de3af55b2. Den späteren GR2-Bericht und die Korrekturdiffs habe ich nicht ausgewertet. Befunde beziehen sich auf den Etappencommit; ihre Fortgeltung am Abschlussstand ist im gemeinsamen Abgleich zu prüfen.

## 1. Soll und Prüfgrundlage

- [Gesamtauftrag .281](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md), Etappe 13.
- [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) §7.1 und §14 TG25.
- [Fachplan I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) §5 und [Beleg 04](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/04_SIEDLUNGSKARTEN.md) §§2–4, 6, ergänzend Beleg 03 §2; Dokumentationsstand 84748956.
- Vollständiger Etappendiff und ursprünglicher Etappenbericht; lore.json, lore.schema.json, settlement.js, Context-Register/Packung, Bewegungs- und Besuchspfade, r281_settlement_identity und Anpassung r281_context_register.

Abweichungen des reduzierten Gesamtauftrags gegenüber dem größeren Fachplan sind kein Produktfehler: kein organischer Siedlungskatalog, keine neuen Spezialisten, kein Kalender, keine NPC-/Warenanlage, keine Lorebookänderung, kein UI-Ortseintrag im Paket.

## 2. Beibehalten und bestätigt

- Maschineller Vergleich der fünf tatsächlich übernommenen character-Objekte in lore.json mit den JSON-Blöcken des Belegs 04 §4: Ashbridge, Alderwatch, Glassmere, Asterhall und Blackgate jeweils vollständig gleich. Crownheart, Cinder Throne, Thornheart bleiben begründet ausgenommen; keine stillschweigende Lore-Korrektur.
- Ein Lesepunkt settlementCharacter; keine zweite Siedlungsdatenbank, kein neues Ereignis, keine automatische Preis- oder Bestandswirkung. Die Auswahl der Druck-Saat nutzt mixedIndex mit Seed und Orts-ID, ohne Dice-Zug.
- Voll-/Kurzform, getrennte Kontinuitätsquelle K, Ortsidentität nicht im Pflichtsockel. Keine Zeile bei gewöhnlichem innerörtlichem Zug, Kampf oder Systemabfrage. Keine Save-Migration.
- Auf dem bestehenden Ortsbaum werden reported/unknown bei bestätigter Ankunft über visitEvents zu visited. Startwissen ohne known gilt gemäß Gesamtauftrag als besucht. Auch der bewusst kompatible Umgang mit alten Kampagnen ist zu erhalten.
- Der Test r281_settlement_identity deckt u.a. direkte GO-Ankunft, Startstadt, spätere Rückkehr, Regenerate/Swipe/Reload, Stopp und Budget 0 ab. Die geskripteten Welt-Events bleiben bei Entfall der reinen Kontextzeile identisch. Das ist kein natürlicher Nachweis ihrer erzählerischen Wirkung.

## 3. Neue Befunde

### GPT-281-E13-01 [P2, isoliert bestätigt] Fortgesetzte Reise verliert die Siedlungsidentität

**Ist:** avereth-engine/src/v4/settlement.js:288–301 sucht ausschließlich resolutions mit type 'go'. Der reguläre Handler 'journey.continue' (commands.js:855–879) autorisiert jedoch eine bekannte Zielreise, schreibt einen entsprechenden Eintrag in auth.gos und setzt expectedKeys auf 'go'. Die Resolution behält den ursprünglichen Befehlstyp (commandSequence:2486; turn.js:32–42,128). Die Zielankunft ist damit grundsätzlich möglich, ohne eine 'go'-Resolution zu besitzen.

**Gegenprobe:** Original characterOccasion mit authentischer resolution-Form (type:'journey.continue', status:'authorized'), auth.gos=[{seq:1,to:'loc.blackgate',intent:'intent.t9.1'}], Alaric auf der Straße und Blackgate nur reported. Ergebnis null. Bei sonst gleichem Outcome und type:'go' Ergebnis {town:'loc.blackgate', first:true, why:'arrival'}. Kein vollständiger Host- oder Plannerlauf ausgeführt.

**Folge:** Nach einem PULSE-Halt kann eine vom Spieler ausdrücklich fortgesetzte Reise bei ihrer erstmaligen Ankunft ohne charakteristische Vollform auskommen. Sobald der Besuch gebucht ist, sind spätere Rückkehren nur noch Kurzform. Mechanischer Ortsfortschritt ist davon unberührt.

**Korrekturgrenze:** Auswertung der bestehenden autorisierten Reise-/Ankunftsschritte einheitlich machen, auch bei Fortsetzung zu einem bekannten Ziel; Halt, Verweigerung und tatsächliche Ortsidentität schützen. Kein zusätzlicher Reisehandler, kein erzwungener Continue-Zug. Gegenprobe: PULSE-Halt vor Blackgate, tatsächliche autorisierte Fortsetzung, bestätigte Erstankunft, erneuter Besuch, erneuter Halt. Mit E13-02 zusammen lösen; die analoge Ankunftskartenauswahl der sozialen Schicht beim späteren Querschnitt berücksichtigen, nicht blind global ersetzen.

### GPT-281-E13-02 [P2, isoliert bestätigt] Letzter GO statt erreichbarer Ankunftskette

**Ist:** settlement.js:288–301 verwendet die letzte GO-Resolution (auch wenn diese verweigert wurde), vergleicht allein deren Ziel mit dem ursprünglichen Szenenort und verwirft bei irgendeinem stop/halt im gesamten Outcome. Der Produktpfad unterstützt mehrere GO-Schritte einschließlich Rückkehr (commands.js:1039–1050), deren tatsächliche Ankünfte einzeln ausgewertet werden (world.js). Daher ist die letzte GO-Resolution keine vollständige Abbildung der potenziell erreichten Siedlungen.

**Gegenproben mit Originalfunktion:** Ashbridge als Ursprung, Blackgate reported.
- Autorisiertes GO nach Blackgate, nachfolgend verweigertes GO: null statt einer Zeile für den vorherigen erlaubten Weg.
- Autorisierte Folge Blackgate → Ashbridge: null, weil das letzte Ziel der Ausgangssiedlung entspricht.
- Autorisiertes GO nach Blackgate, weiterer GO mit stop: null, selbst wenn der Halt erst nach der ersten Ankunft liegt.
- Kontrollfall nur GO nach Blackgate: volle Zeile; gewöhnlicher Weg innerhalb Ashbridges: keine Zeile (korrekt).

Die Beispiele sind Projektionstests synthetischer Outcomes. Sie beweisen nicht, dass die erste Ankunft in jedem solchen Outcome auch tatsächlich gebucht wird; die Welt entscheidet dies anhand der Reise. Gerade diese Bedingung muss beim Erzählerhinweis erhalten bleiben.

**Korrekturgrenze:** Die geordnete, zulässige Ankunftskette lesen, nicht blind das letzte Ziel oder einen späteren Halt auf alle früheren Schritte übertragen. Weiterhin höchstens eine kompakte Anlasszeile nach einer ausdrücklich begründeten Auswahl bei mehreren Siedlungen; keine zusätzliche Promptflut. Kennzeichnen, dass die Eigenart des Zielortes nur bei tatsächlich erzählter Ankunft gilt (kein Ankunftsbeweis und keine Teleportation). Nicht die mechanischen Bewegungsregeln verändern.

**Abnahme:** A→B mit verweigertem lokalen Folgeschritt; A→B→A; Halt vor B versus nach B; unbekanntes Ziel und lokale Route; Startstadt, Swipe/Regenerate und genau eine Anlasszeile.

### GPT-281-E13-03 [P3, isoliert bestätigt] Die Quellenkappe begrenzt zukünftigen Content nicht zuverlässig

**Ist:** settlement_character ist eine atomare K-Quelle mit 160 Token Kappe (context_sources.js:159; context.js:1133). packPlan:359–389,415–418 erzwingt die Kappe nur bei Listeneinträgen, atomare Überschreitungen werden ausdrücklich diagnostiziert. Die neue Contentprüfung r281_settlement_identity kontrolliert Strings bis 140 Zeichen und 2–3 Druck-Saaten. lore.schema.json hat keine Obergrenze für Stringlänge oder Saatanzahl; validateSchema:555–596 unterstützt ohnehin nur minLength/minItems. Die einzelnen Grenzwerte sichern die aggregierte Promptlänge nicht.

**Gegenproben:**
- Alle fünf bestehenden Siedlungen über 60 Seeds, damit alle drei Druck-Saaten berücksichtigt werden: volle Zeilen 94–136 Tokens, Kurzformen 46–67. Keine aktuelle Überschreitung der 160er-Kappe.
- Zulässiger synthetischer character-Datensatz, purpose, specialty, landmark, custom und jede der drei pressures jeweils 140 Zeichen; übrige Felder unverändert. characterLine ergibt 205 Tokens. Die originale validateSchema-Prüfung akzeptiert ihn; packPlan liefert ihn bei 2.400 Flex-Tokens im Reiseprofil vollständig aus und diagnostiziert overCap:205/160.
- Der Schema-Validator akzeptiert auch einen character mit 141 Zeichen im purpose und vier Druck-Saaten. Der spezielle Contenttest würde diese zweite Abweichung ablehnen; kein Beleg für ungeschützten regulären CI-Content.

**Korrekturgrenze:** Keine globale Änderung der in F5 bewusst gewählten Behandlung atomarer Quellen. Für diese optionale Quelle die aggregierte Länge für sämtliche erlaubten Saaten automatisch prüfen und bei zu langem zukünftigen Content eine kompakte Feldwahl oder begründete Ablehnung im Contentworkflow vorsehen. Keine wortweise Zerstörung von Wahrzeichen oder Bräuchen. Die aktuelle Kappe ist ausreichend; dies ist eine Wachstumsschutzlücke und kein aktueller Balanceblocker.

## 4. Bekannte Entscheidungen und Beobachtungen (nicht als neue Fehler zählen)

**E13-W1 Startstädte und Lorebook (bereits dokumentiert):** Die Startstadt gilt als besucht und erhält daher im ersten Story-Zug nur landmark/custom. In einer organischen Kampagne erscheint diese Stadt niemals in der Vollform; insbesondere specialty, purpose, Druck-Saat und Haltung bleiben dem Erzähler über die neue Quelle vorenthalten. Das ist gerade bei den drei bevorzugten Startstädten spielerisch unglücklich. Empfehlung zur späteren Entscheidung: einmalige kompakte Startvorstellung mit den Kernmerkmalen zusätzlich zur Kurzform bei späteren Rückkehren; der Besuchsstatus bleibt wahrheitsgemäß und die Zeile muss nicht 'first visit' heißen. Kein neuer gespeicherter Besuchszähler. Fachplan I Beleg 04 §1 verlangt für eine feste Spezialität die Abstimmung mit Lorebook #47–49 ('intentionally open'); der reduzierte Gesamtauftrag hat Lorebookänderungen bewusst ausgeschlossen. Vor der empfohlenen Erweiterung diesen Konflikt ausdrücklich lösen. Lorebook selbst in diesem Review nicht erneut separat geöffnet. Keine eigenmächtige Content- oder Lorebookänderung.

**E13-W2 Budget und tatsächliche Wirkung:** Eine budgetbedingt verworfene Vollform wird durch den später gebuchten Besuch nicht erneut als Vollform ausgeliefert. Das folgt aus der vorgesehenen K-Priorität; kein Anlass, die Zeile zu P hochzustufen oder eine neue Angebotshistorie zu speichern. Zusammen mit E13-W1 prüfen, ob eine sehr knappe Spezialität in der Kurzform bzw. bei tatsächlich relevantem Ortsgespräch den Langzeitnutzen sichert. Der bestehende Schlusssatz schützt bereits Erzähltes. Die Zeile beschreibt typische Druck-Saaten, keine verbindliche aktuelle Weltlage.

**E13-W3 Messung:** Original estimateTokens an allen tatsächlichen Saatvarianten:

| Siedlung | Vollform, min–max | Kurzform |
|---|---:|---:|
| Alderwatch | 130–136 | 67 |
| Glassmere | 105–111 | 51 |
| Ashbridge | 114–120 | 50 |
| Asterhall | 96–98 | 49 |
| Blackgate | 94–96 | 46 |

Damit liegen alle vorhandenen Inhalte unter 160, aber deutlich über den ursprünglichen Planwerten von 30–45/12–18. Etappenbericht: 21 von 327 Korpuszügen mit Zeile, ausschließlich Kurzform, durchschnittlich +3,25 Tokens pro Zug. Keine gemessene natürliche Vollform in diesem Korpus. Beobachtung im späteren natürlichen .281-Vergleich: Wirkung der Startstadt, Wahrzeichenkonsistenz, verschiedene natürliche Ankünfte, Wiederkehr, nicht erzwungene Druckmotive, tatsächliche Prompt-/Tokenkosten einschließlich Lorebook. Keine neue Modellrunde oder Anpassung des Budgets für diese Zeile. Kein natürlicher Providerlauf in diesem Review.

**Bekannte Grenzen unverändert:** Crownheart/Cinder Throne/Thornheart, organischer Katalog, UI, institutions/site/trades als bislang ungenutzte Contentfelder, spätere Lorebook-/Kalender-/Sapienzpakete; keine erneute Fachentscheidung erforderlich.

## 5. Prüfmethode und Fazit

Vollständiger Etappendiff und Fachplan-/Belegabgleich, isolierte Ausführung der unveränderten Quellfunktionen (characterOccasion, characterLine, lineage, mixedIndex, estimateTokens, validateSchema, packPlan; Auflösung der benötigten Abhängigkeiten aus dem jeweiligen Quellmodul bzw. minimaler Platzname-Stellvertreter). Gegenproben wie oben. Keine vollständige lokale Node-Suite, kein eigener ST-Host-Smoke. Claudes 3/3 neue Etappentests und gemeldete 523/523 betroffene Tests sind nur dessen dokumentierte Abnahme, nicht unsere eigene Wiederholung.

**Ergebnis:** Architektur beibehalten, zwei P2-Befunde zur Ankunftserkennung (gemeinsame Korrekturursache) und ein P3-Wachstumsschutzbefund. Keine neue P1-Ursache, keine neue zwingende Designentscheidung, keine Produkt-/Register-/Kanonänderung. Die bekannten Startstadt- und Lorebookfragen nicht doppelt zählen.

Damit ist die unabhängige Serie der Etappen 10–13 abgeschlossen. Vor einem Restauftrag die vier Reviews mit GR2 und den tatsächlich ausgeführten Korrekturen am finalen Abschluss-HEAD abgleichen, übereinstimmende Befunde zusammenfassen und bereits behobene Ursachen aus dem Auftrag nehmen. Technische Abnahme und persönliche Spielfreigabe bleiben getrennt.
