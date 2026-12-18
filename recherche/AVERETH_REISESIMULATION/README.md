# Reisemittel und Reisegeschwindigkeit · Forschungsbericht

18.12.2026 · [Auftrag und Diskussion](00_DISKUSSION_USER_GPT.md) · [Umsetzungsfachplan](01_FACHPLAN.md) · [Offline-Labor](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2f1fec63982f4047320772522a6c1be3c5838e57/avereth-engine/tools/sim/travel)

**Nach dem Gegenreview** · [Stellungnahme und korrigierte Laborwerte](02_STELLUNGNAHME.md) · [Fachplan](01_FACHPLAN.md) · [Labor `6ebfb4ec`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6ebfb4ec57726baa24eb5dbb75c67f5ad801ddf8/avereth-engine/tools/sim/travel). Der ursprüngliche Bericht und seine Prüfsumme beziehen sich auf `2f1fec63`. Für Tiere gilt im korrigierten Labor ein fester Referenzwert. Der Hirsch L8 benötigt damit 185 statt 195 Minuten. Für bezahlte Fahrten sieht der Fachplan die direkte Atlasbuchung vor.

**Empfehlung für A0 .311** — Den Atlas behalten. Das gewählte Verkehrsmittel muss schon vor der Wegsuche feststehen. Eine einzige verbindliche Route sollte danach Vorschau, Geld, Zeit, PULSE und Fortsetzung verbinden. Auf der Probe Alderwatch–Chalkhill ist der zulässige Reitweg 5,33 km länger als der schnellste Fußweg und spart trotzdem 95 Minuten. Wer nur die Fußzeit halbiert, reitet rechnerisch über einen gesperrten Pfad.

## Was bereits funktioniert

Geprüft an [A0 `5beeb9e7`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine) und den unten genannten Offline-Fällen. Pfade relativ zu `avereth-engine`.

| Bereich | Bestand | Lücke |
|---|---|---|
| [Atlas und Suche](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/routes.js) | Feste Anker, Länge entlang der gedruckten Linie, Dijkstra über bekannte Orte und interne Kreuzungen. Dungeontore sind keine Durchfahrt. Schnell oder nach Minuten × öffentlichem Weggewicht. | Pferd und Kutsche sind Planungsoptionen. AGI, tatsächlicher Besitz, Linien, Kapazität und Fahrpreise fehlen hier. Wegtyp teils aus Namen und Biomen abgeleitet. |
| Reisezeit | Je Abschnitt auf fünf Minuten gerundet. Mindestens 10 auf Straßen, 5 in der Stadt, 15 in der Wildnis. Unkartierte Wege sind Schätzungen ohne gezeichnete Linie. | Fehlende Straßen sperren regulär Pferd und Kutsche. Stadt, Dungeon und einige frühe Schätzpfade werden vor dieser Prüfung behandelt. Ein vorhandener Plan allein belegt keine Fahrzeugeignung. |
| Atlas IV und GO | `src/ui/stage/world/itinerary.js` vergleicht Fußvarianten. `travel_options.js` trennt Wissen und Angebot, `commands.js` autorisiert. | Kein durchgehender Fahrzeugauftrag. `voyage-plan.js`, `world/pocket.js`, `arrival.js`, `world.js` und `pulse.js` berechnen mit Standardoptionen neu. Auch die schonendere Variante ist nur Vergleich. |
| Halt und Ankunft | `passageAt` speichert abgerechnete Minuten, Wegreferenzen, Richtung und Teilstücke. `world.js` bucht den tatsächlich zurückgelegten Anteil. `arrival.js` berücksichtigt Reisende und bestehende MP-/STA-Regeneration. | Bei gespeicherter Passage lehnt A0 jeden Modus außer Fuß ab. Bei Umkehr kommen vorberechnete Fußminuten der Vollkante ins Spiel. Ein Modusfeld allein genügt nicht. |

Grundwerte in km/h aus `ways`, in der Reihenfolge Fuß / Pferd / Kutsche. Handelsstraße 5 / 10 / 8, Landstraße 5 / 8 / 6, Wald 4 / 6 / – und Pass 3 / 4 / –. Pfad 3,5, Wildnis und geschätzter Landweg 3, Stadt 4 gelten für Fußwege. Ein Strich sperrt die Kante.

## N3 im Original und in der Gegenprobe

In [A4-ersatz.gz](../../testrun_10b/openrouter-20261218-naturtest-307k/kampagnen/A4-ersatz.gz) des [Naturtests .307k](../../testrun_10b/openrouter-20261218-naturtest-307k/BEFUNDE.md) zeigt S108 an den Water-stairs in Glassmere für `offer.t54.5/l1` eine Transaktion, −2 Gold, `service.granted` als `other` und `service.fulfilled`. Weder Ortswechsel noch Reisezeit. Erst S112 bucht Sandlight und 270 Reiseminuten. Die frühere 275-Minuten-Vorschau und die erzählten 90 Minuten sind getrennte Angaben.

**Ursache reproduziert.** Der zugleich aufgelöste Ladeauftrag von Wilkin enthält nach Normalisierung „crate“ und „boat“. Das reicht in [`trade.js · claimsGiven`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/trade.js#L622) für „kept as promised“. Mit den Originaltexten allein reproduziert .311 die Zuordnung. Ersetzt man im Ladeauftrag „boat“ durch „vessel“, bleibt der Anspruch offen. Die Kasse hat den vereinbarten Betrag abgezogen. Es fehlen eine typisierte Transportleistung und ein mechanischer Einlösungsnachweis. Die folgenden Wasserproben verwenden andere Ziele und sind keine Rekonstruktion einer schiffbaren Strecke nach Sandlight.

## Gemeinsames Modell im Versuch

```text
r = positiver individueller Wert / positiver Bezugswert
M = 1 + 0,4 × (r − 1) / (r + 1)
v = Grundtempo des Profils × M × Wegfaktor
Wegfaktor = bestehender Tabellenwert / Handelsstraßenwert derselben Spalte
```

Der Faktor liegt zwischen 0,6 und 1,4. Die Stärke 0,4 ist ein Versuchsparameter. Am Bezugswert bleibt das ursprüngliche Tempo erhalten. Erst die Geschwindigkeit pro erlaubter Kante bestimmen, dann mit der Atlasrundung suchen. Die Wildnisschätzung enthält schon einen Umweg. Keinen weiteren Geländeabschlag ergänzen.

- **Fuß** nutzt effektive AGI gegen den menschlichen Basiswert 5 aus `content/rules.json`. Initiative enthält bei Menschen auch PER (`src/derived.js`). Rang und Level liefern Kontext und keinen weiteren Multiplikator. AGI 20 ergibt 1,24, AGI 300 rund 1,387. Der S-Fall prüft die Grenze, keine erspielte Karriere.
- **Tiere und Monster** nutzen vorläufig festes `init` gegen den normalen Wert desselben Körperplans auf demselben Level. `src/npcgen.js · scaleCreature` steigert Initiative um 5 % des Ankers je weiterem Level, rundet und berücksichtigt Varianten und Kampftyp. Ein normales Pferd hat auf L1 12 und auf L90 65 Initiative. Beide erhalten relativ zu ihrer Stufe Faktor 1. Damit dominiert die Kampfskalierung das Reisen nicht. Der Test prüft die sieben Ranguntergrenzen F–S.
- **Grenze des Ansatzes** — Normale Tiere gleichen Ankers und Levels sind ohne etablierte Variation gleich. `strong` liefert +2 Initiative, der relative Effekt schrumpft auf hohen Stufen. Ein direkter Wert wie 18 ist eine Eingabe des Labors. HP, Angriff und Abwehr messen andere Eigenschaften. Initiative ist ein begrenzter Näherungswert, kein Nachweis der Reitbarkeit. Keine neuen Monsterwerte oder automatischen Elite-, Boss- oder Magieboni.
- **Kutsche** verwendet die Kutschenspalte und den niedrigsten relativen Faktor der Zugpferde. Stadtzugang bleibt zu Fuß. **Wasser und Luft** benötigen eigene gerichtete Verbindungen. Tempo, Preis, Linienlänge und die Eignung zusätzlicher Kreaturen sind offene Versuchswerte.

## 22 gezielte Stichproben

Alle Siedlungen im Versuch als gemeldet, feste Atlas-IDs, Startminute 480, Seed 7, keine vorausgehenden Fehlwürfe, sofern unten nicht abweichend. Vergleich ist immer der schnelle Fußweg aus unveränderter A0. Zeitgewinn in Minuten, positiv ist schneller. „Fenster“ bezeichnet die erwartete Zahl zeitlicher Prüfzeitpunkte über die ganze geplante Strecke. Alle Preise sind hypothetische Gesamtpreise in Gold. „?“ bedeutet kein Preis angesetzt.

### Alderwatch → Chalkhill

A führt über Pippin und Birchplank einschließlich Moortritt (16,92 km). B führt über Crownheart und Maltrow auf Handels- und Landstraße (22,25 km). C ist ein erfundener Flugkorridor (17 km). Fuß, Pferd und Kutsche übernehmen die A0-Grundwerte. Weitere Bodenreittiere verwenden im Versuch die Pferdewege.

| Profil / Eingabe | Weg | Min. | Gewinn | Fenster | Gold |
|---|---|---:|---:|---:|---:|
| Fuß AGI 5 | A | 255 | 0 | 5,67 | 0 |
| Fuß AGI 20, L10 | A | 210 | 45 | 4,67 | 0 |
| Fuß AGI 300, L90 | A | 185 | 70 | 4,11 | 0 |
| Fuß AGI 5, `sheltered` | B | 265 | −10 | 5,89 | 0 |
| Pferd Init 12 | B | 160 | 95 | 3,56 | ? |
| Pferd Init 18 | B | 150 | 105 | 3,33 | ? |
| Kutsche Init 12 | B | 215 | 40 | 4,78 | 4 |
| Kutsche Init 18 und 9 | B | 225 | 30 | 5,00 | 4 |
| Hirsch, 8 km/h, L8 strong, 21/19 | B | 195 | 60 | 4,33 | ? |
| Panzertier, 7 km/h, 5/5 | B | 230 | 25 | 5,11 | ? |
| Magisches Reittier, spirit, 13 km/h, 14/10 | B | 110 | 145 | 2,44 | ? |
| Flugreittier, raptor, 22 km/h, 15/15 | C | 45 | 210 | 1,00* | ? |

Bei der Beispielfrist Minute 700 bleiben mit der gewöhnlichen Kutsche fünf Minuten Puffer. Das gemischte Gespann kommt fünf Minuten zu spät. Ein schnellerer Fußgänger schafft die Frist ebenfalls. Das ist eine Frage für die spätere Wirtschaftssimulation, keine Preisempfehlung.

### Gelände, alternative Netze und Halte

| Strecke | km im Versuch | Fuß → Versuch in min | Befund |
|---|---:|---|---|
| Cairnwall → Lodge End | 4,27 | 65 → 45 | Pferd auf Waldweg, 1,00 Fenster |
| Sandprism → Icecell | 6,11 | 120 → 90 | Pferd am Pass, 2,00 Fenster. Kutsche unerreichbar, kein Preisabzug |
| Nib End → Upper Ferry | 5,11 zu Fuß | 90 → gesperrt | Fährsteig ist ein Pfad. Pferd ausgeschlossen |
| Old Watch in Alderwatch → Crownheart | 5,67 | 70 → 50 | 10 Minuten Stadt zu Fuß + 40 Kutsche |
| Alderwatch → `vale-01b` | 30,99 geschätzt | 620 → 620 | Wildnis. Nach 17 Minuten bleiben 603, zurück 17 |
| Alderwatch → Matwick | 14,33 | 175 → 175 | Seed 667, Startminute 540. Begegnung bei +12, Gefahr mit Halt bei +75. Rest 100, Umkehr 75 |
| Glassmere → Asterhall | 5,81 Straße, 4,00 fiktive Linie | 70 → 40 / 20 | Fähre 6 km/h für 2 Gold, Schiff 12 km/h für 5 Gold. 0,89 / 0,44 Fenster*. Ohne Linie keine Fähre |

Auf dem Pferd nach Chalkhill bleiben nach 42 Minuten und JSON-Rundlauf 118 Minuten. Die Umkehr kostet 42 Minuten, zusammen 84. Nach fünf Minuten Rückritt und erneuter Wende bleiben 123 Minuten zum ursprünglichen Ziel. Bei der Fähre ergeben 11 + 29 Minuten die volle Dauer. Eine freie Umkehr auf dem Wasser wurde nicht angenommen.

### PULSE richtig lesen

[`road_exposure.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/road_exposure.js) legt pro 45-Minuten-Block einen deterministischen Kandidaten fest. Es zählen alle im Intervall (Start, Ende]. Daher im Mittel Minuten / 45. [`pulse.js · roadPulse`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/pulse.js#L823) prüft bis zum Halt, berücksichtigt Tagesphase, Weg, Region und Fehlserie. `domain.js · bookRoadWindows` verbraucht nur den gebuchten Anteil. Eine Öffnung kann im Vorbeigehen stattfinden. Bei Matwick liegen vier Kandidaten bei +12, +75, +125 und +140, nur zwei werden vor dem Halt geprüft.

Für feste Kandidatenzeiten schätzt das Labor zusätzlich mit den unveränderten Einzelchancen auf dem Pfad bisheriger Fehlschläge und unabhängigen Würfen `1 − Produkt(1 − pᵢ)`. Das ist keine Häufigkeitsmessung. Nach Chalkhill liegen bei AGI 5 und 20 jeweils fünf Kandidaten auf der Strecke. Durch die andere Position zum Prüfzeitpunkt steigt diese Schätzung trotz Zeitgewinn von 49,13 auf 50,87 %. Für beide bleibt die konkrete Spur mit Seed 7 ruhig. Das gewöhnliche Pferd hat drei Kandidaten und 27,14 %. *Bei Flug und Wasser ist nur die Dauer auf das Straßenraster projiziert. Es existiert keine entsprechende Ereignistabelle im Versuch.*

## Nachstellen

Auf `experiment/travel-simulation-lab`, Commit [`2f1fec63`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2f1fec63982f4047320772522a6c1be3c5838e57), im Ordner `avereth-engine` mit Node 24.22.1

```sh
node --test tools/sim/travel/lab.test.mjs
node tools/sim/travel/lab.mjs > travel.jsonl
node tools/sim/travel/lab.mjs mein-fall.json
```

[Anleitung, Eingaben und Ausgabe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2f1fec63982f4047320772522a6c1be3c5838e57/avereth-engine/tools/sim/travel/README.md) · [Szenarien](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2f1fec63982f4047320772522a6c1be3c5838e57/avereth-engine/tools/sim/travel/samples.json)

**8/8 gezielte Offline-Prüfungen bestanden**, darunter Parität neutraler Landprofile, Sperren, zweite Umkehr, PULSE und N3 als Fehlernachweis. Zwei Ausgaben bytegleich, SHA-256 `253faa48529baeb4244d4c930ceef2e4343fdaca6bc3af0a20b8a7deed4e0194`. Der Laboradapter prüft die Prüfsumme von `routes.js` und setzt die Profilwerte vor Aufbau des Graphen im Speicher ein. Die Wegsuche bleibt die der Engine. Die Tests simulieren Planung und Ausschnitte der Mechanik, keine vollständige Kampagne, Kaufabwicklung oder ST-Abnahme. Kein Modellaufruf, keine Produktänderung oder Kalibrierung.

---

## GPT-Gegenreview · 18.12.2026

**Referenzen:** Bericht `43caad25`, Experiment `2f1fec63`, A0 .311 `5beeb9e7`. Geprüft: Originalbericht, Fachplan, experimentelle Profile, Atlasadapter, Auswertung und Testfälle sowie produktive Routen-, PULSE-, Ankunfts- und Handelsfunktionen. N3 zusätzlich im Originalarchiv A4-ersatz bestätigt. Keine eigenen Simulationsläufe, keine technische Produktabnahme; 8/8 Offline-Prüfungen sind Codex-Berichtsevidenz.

### Gesamtbewertung

Forschung gelungen. Die bestehende Atlas-Suche statt einer zweiten Routenengine zu nutzen, das Profil vor der Wegsuche aufzulösen und Grundtempo, Attributfaktor und Wegfaktor zu trennen, erfüllt die Nutzerziele. Auf Alderwatch–Chalkhill ist der zulässige Pferdeweg rund 5,33 km länger als der Fußweg, spart aber 95 Minuten. Der Nachweis zeigt den Nutzen der tatsächlichen Netzberechnung statt pauschaler Halbierung der Fußzeit. 22 kleine Stichproben sind für diese Vorbereitung sinnvoll; die Werte sind keine endgültige Kalibrierung.

PULSE weiterhin zeit- und ortsabhängig auf der gebuchten Route ausführen. Weniger Reisezeit bedeutet im Mittel weniger Prüffenster, aber nicht zwingend weniger Gefahr auf jedem einzelnen Weg, bei jedem Seed oder jeder Region. Die Wasser-/Luft-Fenster sind lediglich Zeitproxies. Keine Änderung der allgemeinen Triggerwahrscheinlichkeit. Die spätere regionale PULSE-Erweiterung kann auf der einheitlichen Route aufbauen, ohne neue Fahrzeugwürfe einzuführen.

### Korrekturen und Designempfehlungen für den Folgeauftrag

| ID | Priorität | Befund und Empfehlung |
|---|---|---|
| REISE-GPT-01 | Hoch | Das Labor vergleicht Tierinitiative mit einem normalen Tier **derselben Stufe** (`profiles.mjs · animal`). Ein normales Pferd L1 (Init 12) und L90 (Init 65) sind deshalb gleich schnell. Nutzerziel ist eine begrenzte individuelle Geschwindigkeitsentwicklung auch bei Tieren und Kreaturen. Als vorzugswürdige Variante ein stabiles Basisprofil pro Art/Antriebstyp mit festem, geeigneten Referenzwert prüfen; Rang/Level sollen nicht zusätzlich multiplizieren. Höherstufige, tatsächlich schnellere Individuen dürfen von ihrem Wert profitieren. Initiative bleibt eine Näherung, nicht pauschal Reitbarkeit und Ausdauer; falls nötig alternative vorhandene Merkmale oder später ein ausdrücklich begründetes Reiseattribut. Die konkrete Stärke und Obergrenze bleiben Gegenstand des Balancings. |
| REISE-GPT-02 | Hoch | N3 belegt eine bezahlte Überfahrt ohne Transportwirkung: zwei Gold abgezogen, Anspruch über `claimsGiven` durch einen thematisch ähnlichen Ladeauftrag textbasiert erfüllt. Für gewöhnliche bezahlte Fahrten bevorzugt eine **direkte mechanische Atlasbuchung** (Ziel + Modus + konkretes Angebot/Preis + Dauer, bestätigen, über vorhandene Kasse buchen und autorisierte Reise beginnen), keine zweite Kasse und kein generisches Wortmatching als Erfüllungsnachweis. Einmalige Abbuchung, eindeutige Fahrtbindung, wirksame Reise und korrekte Weiterführung nach Reload/Halt sind zwingend. Dauerhafter Vorverkauf, umfangreiche Fahrpläne, Rücktarife und ein eigenes Ticket-Subsystem erst, wenn tatsächlich spielerischer Bedarf besteht. Für notwendige Ansprüche oder Erstattungen vorhandenes Angebots-/Kassenmodell minimal wiederverwenden. Fehlende Verbindung/Plätze vor Abbuchung ablehnen; die Erzählung darf kein nicht implementiertes Transportangebot als erfüllte Fahrt abrechnen. |
| REISE-GPT-03 | Hoch | Ein verbindlicher autorisierter Reiseplan für Atlasvorschau, Buchung, Animation, PULSE, Ankunft, Zeit, Regeneration, Halt, Reload, Swipe, Fortsetzung und Umkehr. Bestätigung bei geänderter Auswahl/Preis, keine stillen Neuberechnungen mit Fußwerten oder Fallback auf `baseMinutes` nach Fahrzeugablehnung. Bereits bezahlte Zeit/Fahrt nicht doppelt buchen; tatsächlich verstrichene Zeit und Gruppenmitglieder maßgeblich. Laboradapter ist eine auf den .311-Quelltext gepinnte Versuchshilfe, keine produktive Architektur. |
| REISE-GPT-04 | Mittel | Fahrzeugzulässigkeit über explizite Weg-/Netzdaten, nicht durch neue Namens-/Wortregeln. Bestehende `roadType`-Heuristik nutzt Wegnamen und Biome; für Transport relevante Typ- und Zugangsdaten gezielt explizit machen, bestehende Routen ohne Grund nicht ändern. Kein neues Atlas-Großprojekt. |
| REISE-GPT-05 | Mittel | Solospiel und 1–2 Gefährten als primäre Kalibrierung (größere Gruppen offen). Fußreise, mehrere Reittiere, Gespanne, verfügbare Plätze und mitreisende NPCs berücksichtigen. Gemeinsames Tempo plausibel am langsamsten tatsächlich mitreisenden Mitglied/Antrieb je Abschnitt begrenzen. Übergabe an Kampf- und Wirtschaftssimulation mit Zeit, Preis, tatsächlichem PULSE, Questfrist, Rast/Regeneration, Abbruch/Umkehr sowie Ankunft. Bei Unterbrechung geplante Dauer nicht doppelt zur gebuchten Zeit aggregieren. Keine neue Hunger-/Durst-/Müdigkeitsmechanik. |
| REISE-GPT-06 | Mittel | Wasser und Luft als eigene gerichtete Netztypen mit ausdrücklich definierten Verbindungen, Zugängen und später geeigneten PULSE-Kontexten. Labor-Fähren, magische Reittiere und Flugkorridore sind keine bereits freigegebenen Weltinhalte. Weg-, Start-/Landerechte, Reitbarkeit, Preis und Kapazität getrennt halten. Magie allein erlaubt keine Luftlinie und keine Geländesperren zu ignorieren. Teleportation, sofern später gewünscht, als gesonderte Mechanik, nicht km/h-Profil. |

### Empfohlene Reihenfolge

1. **Grundarchitektur:** ein durchgängiger Reiseplan, AGI-/Tierprofil, Fuß-/Pferd-/Kutsche-/weitere geeignete Bodenreittiere, Atlas-Auswahl, verbindliche Zeit und PULSE; praktikable mechanische Buchung. Vorhandene Fußreise erhalten. N3 als expliziter Schutzfall (keine Abbuchung ohne mögliche Fahrt).
2. **Weitere Netze:** Fähre, Schiff, perspektivisch fliegende/magische Reittiere. Gemeinsam dieselbe Profilschnittstelle und Kassen-/Reiseautorität nutzen, aber keine umfangreichen Fahrplan-, Ticket- oder Flugregeln zur Voraussetzung normaler Landreisen machen. Erste echte Wasserverbindung gezielt erproben, ohne falsche Sandlight-Verbindung zu erfinden.
3. **Gemeinsame Simulation und spätere Kalibrierung:** Kampf, Wirtschaft, Progression, Questfristen, Reise und Regeneration; F/E zuerst und D/C perspektivisch. Keine starren Balancezahlen oder neuen Systeme für B+ erzwingen. Gemeinsame Schnittstelle/Runner-Metadaten mit den parallel entwickelten Laboren abstimmen.

**Ergebnis:** Architektur 9/10, Simulationsvorbereitung 9/10, Vereinfachung/Erweiterbarkeit 8/10, Balance-Mehrwert 9/10 (qualitative GPT-Bewertung). Keine erneute allgemeine Forschung nötig. Kurze kritische Gegenprüfung dieser Empfehlungen, Fachplan und gegebenenfalls betroffene kleine Laborprobe gezielt korrigieren. Keine Produktänderung oder Integration aus dem Gegenreview.
