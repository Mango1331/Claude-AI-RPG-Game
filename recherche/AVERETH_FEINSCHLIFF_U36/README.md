# Avereth · Feinschliff nach User36

[Review und Originalfeedback](../../testrun_10b/user-20261218-083104-311/REVIEW.md) · [Quellenmanifest](../../testrun_10b/user-20261218-083104-311/MANIFEST.md)

## 1 · Bestandsaufnahme und Abnahmeplan

Die Remote-Stände am 18.12.2026 vor Beginn waren main `945febc9`, A0 `experiment/211-openrouter-helper-single-runner` [5beeb9e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66), .311. Endstand **[.312 auf A0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c8a04e5536e4bbc08d26bde295ded6490f4ef2ce)**, Release 1.075/1.075 und ST-Mock 80/80. Drei Uploadstände einer Kampagne bis M138. Befunde aus dem Review, keine erneute Naturmessung. Maßgeblich sind die jüngste Banditenpräferenz und das Ruckeln bei **jedem** Wechsel. Keine externen Modellaufrufe.

| U36 | Priorität und Zuständigkeit | Fall und Entscheidung |
|---|---|---|
| 10, 11, 09, 21 | hoch · 2 | M15/25/39/41 reine Annäherung lokal, Opening-Reichweite und Ambush erst beim Angriff prüfen. M77 nur gesicherte Gruppen zusammen bewegen. Zweite Schleichenprobe verändert Risiko und bleibt Designoption. |
| 14, 22, 15 | hoch · 2 | M47 Queen, M79–83 und M117–125 Banditen. Regie nach tatsächlicher Bedeutung, M49 keine Wartezeit für Zusatzprosa. Gespräch, Aufgabe, Tod und wichtige Folgen schützen. |
| 20, 23 | hoch · 2 | M68 Rollenwechsel vor Ausgabe und Folgekontext kappen. M64/76/96 bereits abgewickelte Handlungen nicht neu anfordern. M100 lebende Fracht beachten. |
| 04, 05, 06, 24 | hoch · 3 | Gildenaufträge mit Anlass, Ziel und Bedingung. Slate Crow, Krankentransport, Bark Walker samt bestätigtem Fangweg M97. |
| 25, 07 | hoch · 3/4 | Englische Oberflächen und generierte Aktionen, positive mechanische Bestätigungen erhalten. |
| 26 | hoch · 4 | Vier Banditen und zwei Pferde, Duell mit Publikum, Eingriff und Ziele. Nur Darstellung filtern. |
| 01, 08, 18 | hoch · 4 | Reise und Suche bis zum Weltabgleich, PULSE-Halt und schnelle Antwort respektieren. |
| 02, 03, 16, 19 | mittel · 4 | Zivilfigur, Hände, mehrstellige Level, Krähenbild prüfen. Große Artenbibliothek separat. |
| 12 | separat | Szenenwechselprofiling durch Performanceforschung. Lokale Renderänderungen hier festhalten. |
| 13, 17, 27, 28 | separat · Simulation | Basic/Quick Slash je 5 STA, L1→10 im ersten Dungeon, tödliche Dreiergruppe Ice Rams. Fang 525 Gold/2700 XP bei 90,91 % und 10 min plus 350 min Weg gegenüber Queen 145/1688 und Crow 30/173. Reisesatz pro Stunde HP 0 %, MP 5 %, STA 10 % auf gebuchte Teilstrecken. Keine Werte ändern. |

Prüfplan nach Testarchitektur 2.0: Filter vorab mit `npm run test:quick -- --list …`. Etappe 2 Regie, Bewegung, Stream und Spielerhoheit. Etappe 3 Quests und betroffene Textverträge. Etappe 4 Bühne, konkrete Chromium-Abläufe und Bilder. Etappe 5 einmal `npm run test:release` und `npm run smoke:st:isolated` mit lokalem Mock, Register und Remote-Abgleich. Ergebnisse in Abschnitt 5.

## 2 · Befunde und Umsetzung

Die fünf Feedbackdateien, das Review und das Manifest liegen im verlinkten Ordner. Dort sind keine eigenen Bilddateien, Chat-JSONL oder Providerlogs eingecheckt. Die Messwerte aus U36 sind Angaben des Reviews. Die folgenden Screenshots und Tests stammen aus lokalen Nachstellungen. Es gab keinen OpenRouter-Aufruf, keine Änderung der persönlichen Installation und keine Übernahme aus Forschungsbranches.

### Kampf, Position und Erzählung

- **10, 11, 09 und 21** · Beim generierten Schritt M15 stimmte die neue Entfernung bereits. Die Ausgabe ging mangels begonnener Kampfrunde trotzdem in den Erzählpfad. Ein einzeln aufgelöster HUD-Schritt mit gebuchter Position darf in `adaptive` und `mechanical` lokal enden. Eigene Worte, offener PULSE, soziale Entdeckung und besondere Folgewirkungen bleiben geschützt. Erst bei erreichbarem Angriff kann Schritt plus Angriff das Opening bilden. Die Eröffnung beim ersten Schritt war nicht belegt. Keine zweite Probe ohne Entscheidung über Anlass und Risiko. Ein Ziel zieht nur eine explizit gemeinsam positionierte Gruppe desselben Bands mit. SHORT allein belegt für M77 keine solche Gruppe. Die mechanische Position des Tollmanns bleibt in diesem Fall separat.
- **14 und 22** · Die soziale Hochstufung hatte bereits auf die Art des Gegners reagiert. In `adaptive` reichen anonyme Banditen, gewöhnliche Eröffnung, HP-Verlust und normaler Sieg allein jetzt für eine lokale Quittung. Besondere Wendungen können einen kurzen Kommentar auslösen, etwa die halbe HP-Schwelle der sprachlosen Queen. Relevante bekannte Personen, Elite- und Bossmomente, Eingriffe, Verhandlung, eigene Worte und wesentliche Folgen behalten die volle Narration. Ein ausdrücklich erzählter Modus bleibt verfügbar. Die im Review addierten 92,749 s für M79–83 und 95,953 s für M117–125 sind keine gemessene Zeitersparnis des Patches.
- **15** · Der optionale Kommentar stand vor der Freigabe. Jetzt werden Bühne und Systembeleg zuerst veröffentlicht und gespeichert. Ein Kommentar gehört zum unveränderten Ereignissatz, Eingabe- und Panelobjekt am aktuellen Chatende. Wechsel, Folgezug, Edit, abgelaufene Anfrage oder bereits dekorierte Quittung verhindern die verspätete Anzeige. Keine Extraktion aus dem Kommentar. Der Provider bleibt seriell, ein nächster Modellzug kann auf eine belegte Verbindung warten.
- **20** · M68 enthielt einen wörtlichen Rollenwechsel. Im SSE-Strom werden auch aufgeteilte Marker abgefangen. Vor der Übernahme bleibt nur die Prosa vor der Grenze. Die getrennte Empfangsprüfung läuft bis zum Ende. Gewöhnlicher Dialog bleibt erhalten. Das verhindert keine beliebige Grenzüberschreitung ohne Rollenmarker.
- **23 und 07** · Bereits abgerechnete Schritte sind ausdrücklich vergangen. Keine zweite Durchführung von Auszahlung, Rast, Annahme oder Reise anfordern. Die Erzählung erhält den Lebendfang und die mitgeführte Kreatur. Gebuchte Zeit, Gold und Reisen bleiben unter Engine-Kontrolle. Automatische englische Aktionssätze bleiben erhalten. Keine allgemeine Dialogautomatik.

### Aufträge und Sprache

- **04** · Die Gilde blendete bei unbekannter Region mit dem Kartenwissen auch das veröffentlichte Jagdziel aus. Der Aushang darf Art und Zahl aus DEFEAT nennen, ohne einen geheimen Ort preiszugeben. Bei aktiven Aufträgen steht die Stückzahl ebenfalls im Ziel.
- **05, 06 und 24** · Kurze Titel und Auftragsgründe aus den vorhandenen Familien für Jagd, Räumung, Einzelziel, Erkundung, Bergung, kombinierte Aufträge und Feldarbeit. Der erkrankte Sammler braucht Begleitung. Die Feldforscherin nennt beim Fang die Aktion „Capture alive“, die Agility-Probe und den lebenden Rücktransport. M97 belegt den vorhandenen Fangweg. Keine Kapitulation, kein Schwächen, kein neuer Wurf und keine generative Textabhängigkeit. Neue Titel gelten für neue Angebote. Bindungen und Auszahlungen alter Verträge bleiben unverändert.
- **25** · Englische Bedienung in Bühne und klassischer Ansicht einschließlich Aktionsentwürfen, HUD, Büchern, Handel, Reisen, Fortschritt, Kampf, Hinweisen und Fehlern. Die Kartenansicht übersetzt gedruckte Angaben aus den Atlasdaten. Interne Streckennamen und Schlüssel für Dienste bleiben erhalten. Historische Chattexte, gespeicherte Auftragsformulierungen, freie Eingaben und externe ST-Bedienelemente können weiterhin anderssprachig sein. Sichtproben und Texttests sind keine Prüfung jeder möglichen dynamischen Zeichenfolge.

### Bühne und Übergänge

- **26** · Die Anzeige übernahm die gemeinsame Menge aus Kämpfern, Zielmenü, Positionslinie und Anwesenden. Die taktische Ansicht trennt jetzt die gezeichnete Besetzung von der vollständigen Liste. Teilnehmer, Begleiter, explizite Gefahren, ausgewählte Ziele und die Flächenvorschau bleiben sichtbar. Die Liste enthält auch Zuschauer. Der Wechsel ins Gefecht folgt dem tatsächlichen Eintritt. Es gibt keinen Pferdefilter. Getestet mit vier Gegnern und zwei Pferden, Duell und zehn Zuschauern, Zielauswahl, Wirkung und Eintritt. Unveränderte Zielvalidierung und Schadensberechnung.
- **01 und 08** · Ein fehlendes Busy-Signal vor der Antwortübernahme konnte den Film abbrechen. Die bestehende Darstellung überbrückt diese Lücke bis zu 1,5 s und bindet sich anschließend an die konkrete Antwort. Stopp, Fehler, Wechsel und ungültige Revision lösen sie. Die Karte verwendet einen gleitenden Zeitwert aus dieser Sitzung, anfangs 25 s. Sie zeigt die Annäherung etwa vier Sekunden vor der geschätzten Antwort und läuft höchstens bis 94 %. Tatsächliche Ankunft und PULSE-Halt folgen dem Ergebnis. Keine erzwungene Wartezeit und keine Zusage eines exakten Vorlaufs.
- **18 und 19** · Zielgerichtetes Suchen und gebuchte Jagdsuche nutzen die Spurengesten mit kürzeren Pausen und einer erkennbaren Suchphase. Eine Begegnung wird nicht vorweggenommen. In .311 war ein statisches Krähenmotiv bereits nachweisbar. Der bewegliche Figurenpfad hat nun eine eigene Silhouette mit Flügel und Kopf. Weitere Körperfamilien und eine Weltinventur bleiben offen.
- **02, 03 und 16** · Generische Schulterstücke, Armschienen und die gespreizte Hand stammten aus der gemeinsamen Figurenzeichnung. Zivilisten tragen weiche Ärmel und Kragen, rollenabhängige Kleidung und entspannte Hände. Die bestehende Ausrüstung des Spielers bleibt maßgeblich. Das Levelsiegel reserviert eine ungeteilte Zahl. Die Fortschrittsanzeige bricht zwischen Einträgen um.

### Bewusst getrennte Arbeiten

**12** geht an [Rendering II](../AVERETH_UI_RENDERING_ARCHITEKTUR_II/README.md). Für **13, 17, 27, 28** gelten die Vergleichswerte in Abschnitt 1. Für die spätere Simulation zusätzlich 4.928 XP im ersten Dungeon, Bossende mit 13 HP und PULSE-Halt nach 167 von 460 Minuten berücksichtigen. Keine Änderungen an Kosten, Wachstum, Regeneration, Gegnerzahlen, Fangchance oder Vergütung. Keine neue Simulation, PULSE-Ausbaustufe oder Reisemechanik.

## 3 · Browservergleich

Chromium mit 1366 × 840 Pixeln, gleicher Ausschnitt der Spielbühne. Lokal aus dem Archiv von .311 und dem .312-Arbeitsstand. Der Laborrahmen liefert englische Beispielsätze. Kampagne und Orte dienen als Testkulisse. Die Vergleiche sind keine Originalbilder des Spielers.

| Fall | .311 | .312 |
|---|---|---|
| Gildenschreiberin, Hände und HUD | ![Gilde vorher](bilder/old-guild.png) | ![Gilde nachher](bilder/final-guild.png) |
| Siegfenster, Stufen 8 bis 10, synthetische Belohnung | ![Zahl umgebrochen](bilder/old-guildlevel.png) | ![Zahl einzeilig](bilder/final-guildlevel.png) |
| Bekannter Aushang bei unbekannter Region, M5 nachgestellt | ![Fehlendes Ziel](bilder/then-guildquests.png) | ![Stückzahl und Tierart](bilder/now-guildquests.png) |
| Duell mit zwei neutralen Pferden als Testdaten | ![Pferde auf der Bühne](bilder/then-company.png) | ![Gefilterte Bühne](bilder/now-company.png) |
| Krähen in derselben Straßenkulisse | ![Statisches Motiv](bilder/then-road.png) | ![Bewegliche Krähen](bilder/now-road.png) |
| Atlas am Gildenviertel | ![Atlas vorher](bilder/old-guildatlas.png) | ![Atlas nachher](bilder/final-guildatlas.png) |
| Reise mit Begleitung | ![Reise vorher](bilder/old-gateplay.png) | ![Reise nachher](bilder/final-gateplay.png) |
| Handel | ![Handel vorher](bilder/old-tradetrade.png) | ![Handel nachher](bilder/final-tradetrade.png) |

[Direkte Auswahl einschließlich Pferden](bilder/now-companylist.png) · [Frisch generierter Gildenauftrag](bilder/final-guildquests.png) · [Suche ohne vorweggenommenes Ergebnis](bilder/final-roadplay.png). Der alte Crow-Text wurde für den Zielvergleich absichtlich beibehalten. Im Levelsiegel sank die gemessene Höhe der „10“ von 72 auf 36 px bei 35,84 px Zeilenhöhe.

## 4 · Hinweise für die Rendering-Integration

Die parallelen Änderungen auf main wurden berücksichtigt. Der Produktcode enthält keine Übernahme aus Rendering II. Die wichtigste Abgrenzung für den späteren Vergleich ist die folgende.

| Dateien unter `avereth-engine/src/ui/` | Änderung und erneute Prüfung |
|---|---|
| `model/combat_view.js`, `stage/combat.js` | Vor dem Aufbau der Bahnen filtern. Das vollständige Zielmodell bleibt verfügbar. Beim Wechsel Liste, Fläche, Einstieg und Auswahl erneut prüfen. |
| `stage/frame.js`, `stage/presentation.js`, `stage/interlude.js`, `stage/living.js` | Lebensdauer der laufenden Darstellung und Suchgesten. Verwaisten Timer bei Abbruch entfernen. Übergang vor und nach Empfang, Swipe und Stopp testen. |
| `stage/world/navigator.js`, `stage/world/pocket.js` | Zeitkonstante der Kamerafahrt, bestehender Takt und PULSE-Position. Keine Änderung der Routenbuchung. |
| `stage/rig*.js` | SVG-Pfade, Rollenärmel und Krähenpose im bestehenden Gelenkmodell. Bei Wiederverwendung von Knoten auf korrekte Kleidung und Art achten. |
| `stage/rewards.css`, `stage/rewards.js` | Siegel und Levelzeile. Sichtbarkeit bei schmalen Breiten prüfen. |
| Übrige Bühnenmodule, Atlas und Bücher | Überwiegend Text, Zuordnung und Beschriftung. Abweichende Textlängen können die Geometrie beeinflussen. Siehe Einzeldateien im Diff. |

Keine neue Animationsbibliothek oder globale Render-Schleife. Die Messwerte aus Rendering II beschreiben dessen eigenen Stand. Sie sind keine Abnahme der Framezeiten von .312.

## 5 · Abnahme und Übergabe

| Etappe | Veröffentlichter Stand |
|---|---|
| Bestandsaufnahme auf main | [8424198f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8424198f) |
| Korrekturen und Kampfregie | [3c9d1c8f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3c9d1c8f) |
| Gilde und Englisch | [db41deee](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/db41deee) |
| Bühne und Übergänge | [b6370d88](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b6370d88) |
| **A0 .312** | [c8a04e55](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c8a04e5536e4bbc08d26bde295ded6490f4ef2ce) |

[Releaseausgabe, ST-Ergebnis und 80 Einzelprüfungen](abnahme.json) · Die 63 im ST-Bericht gezählten Anfragen gingen an den lokalen Mock. Die Testauswahl wurde mit `npm run test:quick -- --list` geprüft. Die Zahlen unten beziehen sich jeweils auf die ausgewählten Läufe und sind wegen Überschneidungen nicht zu addieren.

- Regie, G2, Stream und Spielerhoheit 127/127. Der M15-Fall lieferte vorab trotz SHORT und fehlendem Encounter noch Kontext für freie Erzählung.
- Quests und Textverträge 534/539, nach Anpassung alter Ausgabetexte in drei Dateien 44/44. Bühne 74/77, nach Korrektur der Testbesetzung und der erwarteten Ortsnamen im Nachlauf 64/64.
- Erster Release 1.071/1.075. Drei Erwartungen an „Provisions for the road“ und eine an den alten Kontextkopf korrigiert. Gezielte Nachläufe mit Kampfvorbereitung 16/16 und Gildenbrowser samt M5 und Familien 28/28.
- **`npm run test:release`** auf .312 bestand **1.075/1.075** in 161 Dateien, 105,6 s. Keine abgebrochenen, übersprungenen oder als TODO markierten Tests.
- **`npm run smoke:st:isolated`** mit lokalem Mock auf SillyTavern 1.19.1, Commit `82b64a4`, Node 24.22.1, Chromium 156.0.8078.79. Der erste Aufbau brauchte einen beschreibbaren npm-Cache. Der erste Kampagnenlauf ergab 76/80. Die tatsächlich angezeigten englischen Texte für Vertragsstatus, Gruppenteilung, Taktik und abgelegte Waffe wurden gegen die Erwartungen geprüft. Nach Anpassung dieser vier Textprüfungen bestand `campaign_current` **80/80** in 186 s mit null Seitenfehlern.
- Beide abschließenden Läufe prüften den Arbeitsstand von .312 auf b6370d88 vor dem Integrationscommit. Danach wurde auf A0 nur das Abnahmeprotokoll in `docs/U36.md` ergänzt. Keine historischen Archive reaktiviert. Natürliches Modellverhalten und reale Latenz bleiben Gegenstand des persönlichen Tests.

### Dateien und lokales Update

[Gesamtdiff .311 → .312](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/5beeb9e77a235e91e4f35de2025a620cbb541d66...c8a04e5536e4bbc08d26bde295ded6490f4ef2ce) · [Liste aller 189 geänderten Produkt-, Test- und Begleitdateien](DATEIEN.md) · [Entscheidung ENT-517](../../ideenregister/REGISTER.md#ent-517)

1. Die lokale Erweiterung aus [avereth-engine auf c8a04e55](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c8a04e5536e4bbc08d26bde295ded6490f4ef2ce/avereth-engine) vollständig ersetzen. Eigene Ergänzungen vorher sichern. Eine zweite aktive Kopie vermeiden.
2. SillyTavern neu laden und die Versionsanzeige `4.3.0-c.6.6.312` prüfen. Karte, Preset und Lorebook bleiben bestehen. .311-Spielstände sind fortsetzbar. Für neue Auftragsformulierungen ein frisch erzeugtes Brett verwenden.
3. Im nächsten persönlichen Durchlauf mit `adaptive` Annäherung, normale Banditen, Verhandlung, Jagd, PULSE-Halt und einen Folgezug während eines Kommentars beobachten. Für die unabhängige Gegenreview sind insbesondere die zeitlichen Übergänge und die Grenzen der Rollenfilterung relevant.

Produktivbranch und main wurden getrennt veröffentlicht. Die persönliche Installation wurde nicht geöffnet. Kein weiterer Entwicklungsauftrag folgt aus dieser Abnahme.
