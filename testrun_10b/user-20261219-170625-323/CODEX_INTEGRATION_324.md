# Glassmere und Waybinder · Korrekturpatch .324

19.12.2026 · A0 `experiment/211-openrouter-helper-single-runner` · [Produktcommit c3c9b1217](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c3c9b12176365211140e4be44145059c14c23066) · Basis [cd2985d28](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd2985d28ce861d1434055a5d26a191f50212e6b) · Engine `4.3.0-c.6.6.324`

## Gildenbesuch und bestehender Spielstand

**Für den betroffenen Spielstand** nach dem Update in der Gilde einmal frei mit dem Schalterpersonal sprechen, etwa „I introduce myself at the counter.“ Nach der regulären Antwort die Figur auswählen und bei Bedarf **Register – 20 Gold** drücken. Auch eine erneute Ankunft funktioniert. Laden allein spielt weiter den vorhandenen Verlauf ab. Die Korrektur schreibt keine alten Nachrichten um und meldet Alaric nicht automatisch an.

**U39-01.** Der [Erstbefund](GPT_USERFEEDBACK_ERSTBEFUND.md) beschreibt eine Lücke zwischen Erzählung und Erfassung. In Ashbridge (.320) kam ein Personendatensatz an. In Glassmere beschrieb die Erzählung die Clerk, aber die erfolgreiche Extraktion lieferte nur `place.reported` und `guild.branch` für die Halle, beide mit Sequenz 2. Die Ankunft setzte die anwesenden Personen zurück. Das Brett erhielt seine fünf Aushänge. Ohne Personenereignis blieb Alaric allein. Für das Porträt und die Registrierung fehlte dasselbe Gegenüber. Die Änderungen von .322 auf .323 betrafen diesen Erfassungspfad nicht. Warum das Modell die Person in genau dieser Antwort ausließ, lässt sich aus dem Ergebnis nicht feststellen.

Der Offline-Nachbau verwendet den dokumentierten Waybinder, die zitierte Äußerung und dieselbe Deltastruktur. Die privaten Originale lagen hier nicht vor. Der Testchat in `tests/ui/fixtures/glassmere-323.json.gz` entstand auf .323 mit diesen Testdaten. Beim erneuten Einlesen steht nur `pc` in der Szene. Auf .324 prüfen wir die Heilung dieses alten Zustands und eine frische Ankunft getrennt.

- Nach der bestätigten Ankunft und Auswertung der Personendaten prüft die Engine den öffentlichen Schalter in der tatsächlichen Gildenhalle. Für eine bereits besuchte Halle ist die Prüfung auch beim nächsten regulären Austausch möglich. Vorschau, Durchreise, Kampf und bestehende Mitgliedschaft lösen keine neue Besetzung aus.
- Vorhandenes Personal hat Vorrang. Nur bei fehlendem Personal entsteht ein namenloser NPC mit ortsfester Kennung und öffentlicher Tätigkeit. Bekannte Abwesenheit, Tod, Verdeckung oder Mehrdeutigkeit rechtfertigen keinen Ersatz. Bei erneuter Ankunft kann eine eindeutig zugeordnete, verfügbare Person vor Ort wieder auftreten.
- „Registrar“, „clerk“ und eine spätere Namensnennung können dieselbe eindeutige Schalterperson beschreiben. Explizit mehrere Personen bleiben unterscheidbar. Bühne und Registeraktion verwenden dieselbe Identität und die bisherigen Sichtbarkeitsregeln.
- Im Test bleiben 50 Gold bis zur ausdrücklichen Wahl erhalten. Danach sind es 30 Gold, eine Registrierung und eine Platte. Eine erneute Wahl wird abgewiesen.

## Runenbuch

**U39-02.** In .323 zeichnete die Ruheansicht den verstauten Fokus am Rücken und zusätzlich das Buch in der Hand. Jetzt gibt es je Pose genau eine Requisite. Im Alltag hängt das geschlossene Buch am Gürtel. Auf Reisen hält es der vordere Arm am Körper, das Band schwingt mit leichter Verzögerung. Im Kampf und im Heldenatelier ruht der aufgeschlagene Band auf der Hand. Beim Wirken hebt sich das Buch und die freie Hand zeichnet die Rune nach. Das offene Buch hat genau einen Effektanker. Beim Waffenwechsel enden die Buchposen.

![Clerk, Alltag, Reise, Kampfbereitschaft, Flame Lance und Heldenatelier](324/Waybinder.png)

Die Montage zeigt sechs Momentaufnahmen der Produktanimationen in Chromium. Die Beschriftung übernimmt das Angebot der Gildenaktion. Die [Browserprobe](324/Waybinder.mjs) prüft Bewegungen an sieben Zeitpunkten je Figur und klickt das echte Porträtmenü mit gezähltem Rückruf. Die Buchung selbst prüft der Fachtest. [Messwerte und Browserfassung](324/Browser.json). Für eine Wiederholung im Ordner `avereth-engine` bei verfügbarem Testbrowser und esbuild im PATH den heruntergeladenen Prüfcode mit `OUT=/tmp node --input-type=module < /pfad/Waybinder.mjs` ausführen.

## Zwei Befunde der [Gegenreview .322](../user-20261219-100943-320/GPT_CODEX_INTEGRATION_GEGENREVIEW_322.md)

**GPT-322-01.** Razor Cut sowie neun verwandte Schnitt- und Stichtechniken nutzen die vorhandenen Waffenfamilien. Das Handbuch bleibt kaufbar. Lehre, Praxis, HUD und Kampf setzen eine passende Waffe voraus, auch für einen Mage. Bereits entwickelte Varianten ohne eigene Bindung beziehen die Vorgabe aus der Grundtechnik, ohne gespeicherte Definitionen umzuschreiben. Dolch und Schwert sind zulässig. Heavy Slash und Cleave behalten zusätzlich die schwere Familie für Äxte. Diese Familie enthält auch Streitkolben. Die vorhandene Familieneinteilung bleibt erhalten. Grundangriffe, freie Unterstützung und geeignete Schläge mit Stäben bleiben möglich.

**GPT-322-02.** Inventar, Befehl und Lernabschluss prüfen die benötigte Ausrüstung. Beim Skill Stone of Shot mit Dolch gibt es keinen Aktivierungsauftrag, Zeitfortschritt oder Verbrauch. Ein vorheriger Wechsel zum Bogen im selben Zug erlaubt genau einen Lernvorgang und einen Verbrauch. Bei einem Wechsel zurück vor dem Abschluss greift weiterhin die Schlussprüfung.

## Technische Abnahme

Testarchitektur 2.0 mit vorab geprüften Dateifiltern, alle Befehle in `avereth-engine`. Die Quick-Läufe gehören zur Entwicklung auf .323 mit lokalen Änderungen. Überschneidungen sind nicht addiert.

| Bereich | Ergebnis |
| --- | --- |
| [Gilde und Handel](324/guild.txt) | 35/35 |
| [Gildenroutine nach Ergänzung der Rollenbezeichnung „registrar“](324/alias.txt) | 7/7 |
| [Bühne und Runenbuch](324/book.txt) | 46/46 |
| [Waffen, Lehre und Skill Stones](324/skills-final.txt) | 62/62 |
| [npm run test:release](324/release.json) | 1251/1251 in 179 Dateien, 227,2 s |
| [npm run smoke:st:isolated](324/ST.json) | 81/81 in 222 s, SillyTavern 1.19.1, 0 Seitenfehler |

Beide Prüfungen liefen mit sauberem Arbeitsbaum auf demselben Commit. Kein Fehler, Abbruch, Skip, TODO oder veralteter Fehlerregistereintrag im Release. Die isolierte Standardkampagne `campaign_current` nutzte den lokalen Skriptanbieter (63 Aufrufe). Das Verhalten eines echten Modells bleibt ungeprüft.

Beim ersten Waffenlauf erwartete MV-09 noch den früheren allgemeinen Wortlaut für Heavy Slash. Beide Erwartungen prüfen jetzt die konkrete Liste der Waffen. Die Gegenproben mit Bogen und Dolch bleiben bestehen. Keine Balanceänderung oder neue Simulation, keine kostenpflichtigen Modellaufrufe und kein persönlicher Spieltest.

## Installation ab .323

1. SillyTavern beenden und den bisherigen Erweiterungsordner separat sichern.
2. Aus `Avereth-Engine-324.zip` oder dem [Archiv des Produktcommits](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/c3c9b12176365211140e4be44145059c14c23066.zip) den vollständigen Ordner `avereth-engine` unter `SillyTavern/data/<user>/extensions/` einsetzen. `manifest.json` liegt direkt in `avereth-engine`. Auch `content/classes.json` ist Teil des Updates.
3. SillyTavern starten, Browserseite vollständig neu laden und `4.3.0-c.6.6.324` prüfen. Erzählerkarte, Presets, Lorebook, Regex und Medienpaket bleiben unverändert. Die persönliche Installation wurde nicht angefasst.

Das separat bereitgestellte ZIP ([SHA-256](324/Avereth-Engine-324.sha256)) enthält 1.166 Dateien bei 92.788.611 Byte Archivgröße. Commit im ZIP-Kommentar, Pfadliste und alle Dateiinhalte wurden geprüft. Das GitHub-Archiv ist anders verpackt.

```sh
git archive --format=zip -o Avereth-Engine-324.zip c3c9b12176365211140e4be44145059c14c23066 avereth-engine
sha256sum Avereth-Engine-324.zip
```
