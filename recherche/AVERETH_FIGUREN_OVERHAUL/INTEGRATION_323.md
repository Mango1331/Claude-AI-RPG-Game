# Figuren und Skillanimationen auf A0 · .323

**19.12.2026 · Produktversion `4.3.0-c.6.6.323`** · [Produktcommit cd2985d28](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd2985d28ce861d1434055a5d26a191f50212e6b) · [Gegenreview](GPT_GEGENREVIEW.md) · [Galerie herunterladen](https://github.com/Mango1331/Claude-AI-RPG-Game/raw/main/recherche/AVERETH_FIGUREN_OVERHAUL/Sichtung.html)

Der Nutzer hat Gestaltung, Figurenbaukasten sowie Elite- und Bossvarianten abgenommen und die Integration nach Korrektur der Reviewbefunde beauftragt. Die Übernahme umfasst die Figuren, die Kampf- und Skillanimationen und den lokalen Prüfstand. Spielmechanik, Balance, Modellverträge und Spielstandformat bleiben unverändert.

## Herkunft und Umfang

- A0 ist `experiment/211-openrouter-helper-single-runner`. Sein Remote-Stand [65b5d6212](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65b5d6212d204c3098549ac965643cc2df69a528) enthielt bereits die Änderungen für User38 und war direkter Vorfahr des Figurenbranches. Vor der Übernahme gab es keine weiteren A0-Änderungen.
- Auf `experiment/figure-overhaul` folgte auf den geprüften Stand `eae07486c` die [Korrektur c116987b8](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c116987b820c8a48d3b99bf9cda1f542ade9980b). A0 wurde per Fast-Forward aktualisiert. Der abschließende Buildcommit ändert nur Manifest, Paketversion und ENGINE_VERSION. Es wurden keine unabhängigen Claude-Branches übernommen.
- Die beiden kleinen Anschlussbefunde aus der [separaten .322-Gegenreview](../../testrun_10b/user-20261219-100943-320/GPT_CODEX_INTEGRATION_GEGENREVIEW_322.md) zu Razor Cut und Stone bleiben offen. Die visuelle Freigabe trifft keine Aussage über das Balancing.

## FO-GPT-01 · Entwicklung bleibt erkennbar

Das bisherige Rezept wählte die charakteristische Bewegung allein anhand der ID des ausgeführten Skills. Diese ID ändert sich bei der Entwicklung. Jetzt projiziert `motionOf` bei passender Wirkungsform zusätzlich einen begrenzten Rezeptschlüssel aus der öffentlichen Katalogwurzel `base_skill`. Den dynamischen Skill des Spielers löst die Bühne nur für seine eigene ausgeführte Aktion auf. Anzeigenamen, Beschreibung, Herkunftstext und private NPC-Daten liefern keine Rezeptschlüssel.

Die tatsächlich ausgeführte ID bleibt am Beleg. Das gemeinsame Rezept kombiniert Geste, Untervariante, Klang, Element und Effektteile mit der aktuellen Wirkungsform. Rang und Komplexität steigern die Effektgröße begrenzt und unabhängig voneinander. Bei freien Techniken ohne Katalogwurzel bestimmen freigegebene Aspekte und mechanische Merkmale die Darstellung. Eine neue individuelle Choreografie lässt sich im gemeinsamen Katalog hinterlegen. Ein unbekannter Name allein erzeugt keine neue Geste.

| Beispiel | Beobachtbares Ergebnis |
|---|---|
| Forked Ember, Flame Lance | Feuer, Klang und charakteristische Flugform bleiben erhalten. Nur ein zweiter belegter Kontakt löst den zweiten Flug der Glut aus. |
| Aimed Shot, Power Shot, Reedline Shot | Eigene Schusshaltung und Flugbahn bleiben unterscheidbar. Der Kampf verwendet die belegte Munition. |
| Quick Slash mit Fläche, anschließend E | Schnelle Hiebbewegung und Klang bleiben. Ein Flächenschwung bedient die tatsächlich getroffenen Ziele. Ein unbeteiligter Gegner erhält keinen Treffer. |
| Anlauf und zusätzlicher Schutz | Der Kampf übernimmt Wege aus dem Beleg. Die Schutzwirkung erscheint am bestätigten Kontakt oder nach dem letzten Schlag der Folge. |

Kampf und Heldenatelier verwenden `battleScore`, `recipeFor`, das Figurenmodell und denselben Effektzeichner. Im Atelier steht eine Übungsmarke für die nominelle Schlagfolge. Das Atelier bleibt stumm und bucht nichts. Der Kampf erhält die Tonhinweise aus dem Rezept und richtet Schlagzahl, Kosten, Anlauf und Treffer ausschließlich nach dem Ablauf der Engine. Daher darf Long Lunge mit Anlauf anders aussehen als im Stand.

## FO-GPT-02 · Galerie

Die Ensemblezeile hat eine feste verfügbare Fläche. Der Eigenplatzbedarf des SVG kann sie nicht mehr nach unten verschieben. Bei größeren Gruppen werden die Gegner kompakter dargestellt und die ausgewählte Art wird bei den Statisten ausgelassen. Die Änderungen an Größe und Beschriftung sind auf die Galerie begrenzt.

Im **Kampfprüfstand** unter **Entwicklung & Rang E** stehen zehn Rangnachfolger und vier funktionale Varianten. Für den Vergleich mit der Ausgangstechnik „Zwei Studien“ wählen. „.322 und Neufassung“ spielt denselben Beleg mit den beiden Produktständen. Der [Katalog](Katalog.json) enthält alle Fälle. Die [Aufnahmen und Messungen des Experiments](README.md) bleiben historische Belege.

## Abnahme

| Prüfung | Ergebnis |
|---|---|
| [Gezielte Regression](323/quick.log) | Nach der Filterprüfung zunächst 103/103, nach zusätzlicher Abdeckung der funktionalen Entwicklungen 104/104 aus 15 Dateien. Beide Läufe auf dem Figurenbranch vor der Versionsanhebung. |
| [Testarchitektur 2.0](323/release.json) | Einmal `npm run --silent test:release -- --json` am sauberen Produktcommit. 1.245/1.245 aus 179 Dateien in 194,440 s. Keine bekannten oder neuen Fehler, Auslassungen oder Abbrüche. |
| [Galerie](323/Browser.json) | Chromium 156.0.8078.79, 912 Rangansichten einschließlich Ersatzfigur, 16 Darsteller, 86 Abläufe, 73 Treffer, 86 Vergleiche, drei Doppelansichten und elf Figuren in der Mischprobe. Keine Seitenfehler. Beim [Runenbuch](Runenbuch.jpg) vier Zeitpunkte bei 1,0× und 390, 720 sowie 1.360 px Breite. In der [Gruppe](Gruppe.jpg) bei 1.360 px sieben Namensfelder ohne Überschneidung untereinander oder mit den Figuren. |
| [Atelier](323/Atelier.json) | [Chromium-Prüfung](323/Atelier.mjs) mit echten Vorschau- und Figurenmodulen, vereinfachter Übungsfläche und steuerbarer Uhr. Canvas-Effekte beider Forked-Ember-Flüge sowie von Folded Road, Aimed Shot und Bell Catch auf E sichtbar. Keine geplanten Bildaufrufe bei Pause oder nach Stopp. |
| [Isoliertes SillyTavern](323/ST.json) | Nach `smoke:st:check` einmal `npm run smoke:st:isolated` auf dem sauberen Produktcommit. ST 1.19.1, Node 24.22.1, `campaign_current` mit 81/81 Prüfungen in 220 s, null Seitenfehler, 63 lokale Mock-Anfragen. Kein natürlicher Modelltest. |

Die Fachtests verwenden 35 F→E-Entwicklungen und 60 funktionale Entwicklungen kalibrierter Techniken mit Buchung, Lernen und Kampf. Hinzu kommen selbst entwickelte Techniken, die Kette Fläche → E und Gegenproben mit ungeeigneten Rezeptschlüsseln. Die Galerie enthält eine Auswahl dieser Entwicklungen. Die Zahlen der sich überschneidenden Prüfungen sind nicht zu addieren.

Die Sichtprüfung erfasst konkrete Bildausschnitte. Sie ist keine lückenlose ästhetische oder akustische Abnahme aller Kombinationen. Keine neue Geschwindigkeitsmessung, Balance-Simulation oder kostenpflichtige Modellanfrage.

## Installation von .322 auf .323

Die persönliche Installation wurde weder gelesen noch geändert. Ihr tatsächlicher Versionsstand ist unbekannt. Die folgenden Schritte beziehen sich auf eine vollständige .322-Installation.

1. SillyTavern beenden und die bisherige Erweiterung separat sichern.
2. Den Ordner `avereth-engine/` aus `Avereth-Engine-323.zip` oder dem [Archiv des Produktcommits](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/cd2985d28ce861d1434055a5d26a191f50212e6b.zip) vollständig anstelle des alten Ordners unter `SillyTavern/data/<user>/extensions/avereth-engine/` einsetzen. Sieben alte Bilddateien entfallen. `manifest.json` muss direkt im Erweiterungsordner liegen.
3. SillyTavern starten, Browserseite vollständig neu laden und Version `4.3.0-c.6.6.323` prüfen. Erzählerkarte, Presets, Lorebook, Regex und Medienpaket benötigen gegenüber .322 keine Änderung.

Das separat bereitgestellte ZIP enthält 1.165 Dateien mit insgesamt 92.772.818 Byte Archivgröße. ZIP-Kommentar, Pfadliste und sämtliche Dateiinhalte wurden gegen den sauberen Produktstand geprüft. [SHA-256](323/Avereth-Engine-323.sha256). Das GitHub-Archiv hat eine andere Verpackung und damit eine andere Prüfsumme.

```sh
git archive --format=zip -o Avereth-Engine-323.zip cd2985d28ce861d1434055a5d26a191f50212e6b avereth-engine
sha256sum Avereth-Engine-323.zip
```
