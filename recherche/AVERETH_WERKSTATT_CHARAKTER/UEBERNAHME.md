# Avereth · Heldenatelier auf der Spielbühne

**Build `4.3.0-c.6.6.293`** · [Vollständiges ST-Paket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_WERKSTATT_CHARAKTER/Avereth-293-ST.zip) · [Produktstand c6940e92](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine) · [Replay-Prüfung](REPLAY_293.md)

## Entscheidung vom 15.12.2026

Nach persönlicher Sichtung und positivem GPT-Review hat der Nutzer das [Heldenatelier mit gemeinsamer Anprobe](SAGA.md#anprobe) auf `4844bd4c` freigegeben. [ENT-489](../../ideenregister/REGISTER.md#ent-489) ergänzt ENT-487. Der Remote-Abgleich vor Arbeitsbeginn ergab `main` auf `63d75bc7` und die reguläre Entwicklungslinie `experiment/211-openrouter-helper-single-runner` auf `2d6d393d`. Die Übernahme baut auf diesem [Atlasstand .292](../AVERETH_ATLAS/UEBERNAHME.md) einschließlich [Handel .291](../AVERETH_HANDEL_291/UEBERNAHME.md) und Spielbühne IV Plus auf.

## Installation für die Spielprobe

1. SillyTavern schließen. Den bisherigen Ordner `avereth-engine` einschließlich eigener Medien außerhalb von `extensions` sichern.
2. [Avereth-293-ST.zip](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_WERKSTATT_CHARAKTER/Avereth-293-ST.zip) entpacken und den vollständigen Ordner `avereth-engine` in `SillyTavern/data/<Benutzer>/extensions/` einsetzen. Direkt im Erweiterungsordner müssen `manifest.json` und `index.js` liegen. Nur eigene Medien aus der Sicherung übernehmen.
3. ST neu starten und das Browserfenster mit **Strg+F5** aktualisieren. In der Erweiterungsverwaltung `4.3.0-c.6.6.293` prüfen. Ab .292 bleiben Charakterkarte, Vertrag, Lorebook und Preset gleich. Bestehende Kampagnen können weiterlaufen. Die Ersteinrichtung steht in `START-HIER.md` im Paket.

## Kurze Sichtung

- **Charakterkarte** und Werte öffnen den Charakter. Über Plus und Minus eine Verteilung prüfen. „Punkte verteilen“ bestätigt sie dauerhaft. „Entwicklung“ öffnet bestehende Angebote.
- **Inventar** zeigt denselben Bestand als Raster, Karten oder Liste. „Details & Aktionen“ enthält die vorhandenen Nutzungsmöglichkeiten. „Vor Ort“ zeigt Bodenfunde.
- **Ausrüstungsplatz** auf der Bühne oder an der Figur wählen. Zwei Stücke ändern und einen Platz zurücknehmen. Esc, Schließkreuz, Klick neben das Fenster oder „Verwerfen“ löschen die Vorschau. „Änderungen übernehmen“ bucht gemeinsam. Danach erneut öffnen und vergleichen.
- **Spellbook** enthält bekannte Künste und Passive, Übungsbilder, Vergleich und Sternbild. Die Schnellzugriffe der Bühne bleiben erhalten. Die Sternbilder zeigen belegte Abhängigkeiten und tatsächlich vollzogene Evolutionen. „Lernen & Üben“ führt zu den bisherigen Lernaktionen.
- **Werdegang** im Buch öffnet persönliche Chronik, Höhepunkte, Klassenweg und Schatzbuch. Die bisherige Chronik auf der Bühne bleibt der Zugang zu früheren Erzählungen. Es gibt keinen zusätzlichen Werdegangsknopf.

## Technische Grenzen

Der Entwurf ist flüchtig. Nur das Bestätigen schickt über den bestehenden Composer einen Systembefehl. Die Engine prüft Träger, ursprünglichen Bestand, Belegung, Rang und Gefahr. Sie löst jeden Schritt mit den bisherigen Ausrüstungshandlern auf derselben privaten Kopie auf. Nur ein vollständiger Erfolg liefert die Ereignisse für einen gemeinsamen Eintrag. Neue Spielmechaniken, Preisänderungen oder Modellverträge sind nicht enthalten.

Gildenrang im Atelier ist die aktuelle Mitgliedschaft. Nur bei fehlender Mitgliedschaft dient die ältere Faktenanzeige als Rückfall. Im Mastery-Archiv ergibt das nach der Beförderung „Proven“. Die Chronik liest ausschließlich aktive Ereignisse bis zur ersten fehlerhaften Nachricht. Kapitelüberschriften, Höhepunkte und Illustrationen sind Ansichten dieser Belege. Ein Stern speichert eine Kennung im Browser je Kampagne. Ein inaktiver Zweig blendet seine Sterne aus. Eine exakte Wiederherstellung kann sie erneut zeigen. Ein verkauftes Einzelstück behält seinen Erwerbsbeleg ohne Inventarzugriff. Gleichartige Vorlagen ohne eigene Objektkennung werden als Stapel geführt. Andere Browser übernehmen die Sterne nicht automatisch. Bei blockiertem Browserspeicher bleiben sie nur in der laufenden Sitzung.

## Abnahme

Die [Atelierprobe im echten ST](abnahme/zip.json) lief mit dem entpackten ZIP in einer gekennzeichneten Wegwerfinstallation von SillyTavern 1.19.1 und Chromium 156. Den Installationsschritt des Prüfwerkzeugs ersetzte dabei das direkte Entpacken. Keine geänderte Produktregel, keine erzwungene PULSE-Einstellung. Alle 589 installierten Dateien stimmten bytegenau mit ZIP und Produktcheckout überein. Das ZIP enthält zusätzlich drei Importdateien, Anleitung und Prüfsummenliste. Sämtliche 593 Prüfsummen und die ZIP-Integrität wurden geprüft.

- Archiv Mastery mit 89 Nachrichten. Charakterkarte, beide Hauptknöpfe, direkte Plätze für Waffe und Rüstung, Reiter, Vergleich, Lernzugang, Gegenstandsaktionen und belegte Evolution. Einzelrücknahme und Verwerfen ließen den Spielstand unberührt. Ein bestätigter Doppelwechsel lieferte genau zwei `item.equipped` in einer Eingabe. Einzelwechsel, Attributbuchung und Reload erfolgreich.
- [User33 im ZIP](abnahme/archive.jpg) mit dem unveränderten [Originalarchiv](../../testrun_10b/user-20261215-024428-290/REVIEW.md). Öffnen und Durchblättern ohne Änderung des Zustands. Zusätzlicher Lasttest aus einem getrennten erweiterten Prüfszenario mit 198 Inventarpositionen, 48 Künsten, Suchtreffern und 412 × 850 Pixeln. Sämtliche Atelieraktionen des Rundgangs zusammen verursachten 0 Modellaufrufe und 0 Seitenfehler.
- [Revisionsprobe](abnahme/zweige.mjs) mit echten Elternbezügen der Engine auf Kopien des Mastery-Chats. Edit, Swipe und Regenerate an M83 behalten die Markierung M46 und blenden M84 und M86 aus, auch nach JSON-Reload. Exakte Wiederherstellung reaktiviert die passenden Sterne. Ein zweites Kampagnenprofil bleibt leer. Ausführen mit `node abnahme/zweige.mjs /pfad/zum/avereth-engine`.
- [Technische Änderungen](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/2d6d393d...c6940e92) mit geprüften Replay-Belegen `920c5d148`, Fortschreibung `93aa9046b`, Integration `e15e09d84` und einer [Darstellungsanpassung für viele Künste](abnahme/many.jpg) in `c6940e92d`.

[Charakter](abnahme/character.jpg) · [Inventar](abnahme/inventory.jpg) · [Anprobe](abnahme/preview.jpg) · [Spellbook](abnahme/spellbook.jpg) · [Werdegang](abnahme/history.jpg) · [Schatzbuch](abnahme/stars.jpg) · [Schmales Fenster](abnahme/narrow.jpg) · [Schmale Anprobe](abnahme/narrow-fit.jpg)

Paketgröße 103.246.916 Byte. SHA-256 `e957a673ecd4ba20b6a57d9ef9da4bfc20cd7aee0fbbd9ae291447951ee04cc4`.

## Handel und Atlas

Die Atelierprobe öffnete auch den Gesamtatlas und den Handelstresen und kehrte ins Inventar zurück. Der [separate ZIP-Handelstest](abnahme/handel.json) bestand 10/10 Prüfungen mit 0 Modellaufrufen. Sechs Geschäfte umfassten Warenkauf, Verkauf, Mengen, Unterricht und Behandlung. Rückkauf und der Schutz eines freien Textentwurfs wurden ebenfalls geprüft. Bei den Handelsregeln gelten weiterhin 75 Prozent für Monsterressourcen und 50 Prozent für reguläre Handelsware und Ausrüstung, die dynamischen Rangpreise und die bisherige Wiederauffüllung ausverkaufter Standardlose. Die [fünf Beobachtungspunkte](../AVERETH_HANDEL_291/UEBERNAHME.md) bleiben für natürliche Spielproben bestehen.

## Testergebnisse

| Prüfung | Ergebnis |
|---|---|
| [`npm run test:release`](abnahme/release.txt) auf `c6940e92d` | 5.128/5.128 Tests, 0 übersprungen. 582 Dateien, davon 430 Core, 83 UI, 68 Replay und 1 Host. Beide Korpusvergleiche bestanden. Dauer 693,6 s. |
| Batch und Modern | Gegen `2d6d393d` stimmen 2.235/2.235 Batch- und 298/298 Modern-Fälle überein. Keine aktiven Ausnahmen. Die [historischen Einschränkungen](REPLAY_293.md) gelten weiter. |
| Gezielte Regression vor dem Gesamtlauf | 243/243 aus Bühnen-, Replay-, Preis- und Handelstests. Die fünf neuen Atelierprüfungen liefen zusätzlich separat und im Gesamtprofil. |
| [Isolierte Standardkampagne](abnahme/kampagne.json) | 78/78 bei separater Ausführung auf `c6940e92d`. ST 1.19.1, Chromium 156, Node 24.22.1, 0 Seitenfehler. |
| [Erster Kampagnenlauf](abnahme/parallel.json) | 77/78 unter paralleler Testlast. `noPageErrors` fehlgeschlagen. Der bestehende Speicherschutz wies beim nativen Edit einen Schreibversuch mit `Stale origin or records before write` ab. Die übrigen Prüfungen einschließlich Zustands- und Reload-Kontrollen bestanden. Ursache nicht abschließend eingegrenzt. Der Schutz und die Prüferwartung blieben unverändert. |
| [Paket im isolierten ST](abnahme/zip.json) | 7/7 einschließlich User33, kleiner Ansicht, umfangreichem Bestand und Wechsel zwischen Atlas, Handel und Heldenatelier. |
| [Handel mit dem Paket](abnahme/handel.json) | 10/10 einschließlich Rückkauf und Dienstleistungen. |

**Messungen im ZIP.** Unter paralleler Testlast vergingen vom Beginn des automatisierten Klicks bis zur sichtbaren Buchseite 963 ms für die Charakterübersicht im User33-Archiv, 624 ms für den Spellbook-Einstieg in Mastery und 699 ms beim Öffnen des Belastungsinventars. Das sind einzelne Werte einschließlich Browserautomation. Sie erlauben keine Aussage über die Bildrate oder die persönliche Installation.

**Reproduzieren.** Im Produktverzeichnis `npm run test:release` ausführen und die Standardkampagne separat mit `npm run smoke:st:isolated` in einer markierten Sandbox starten. `tools/st_live/stage_atelier.mjs` und `stage_counter.mjs` sind die Callbacks für `runPlaytest` in `stage_smoke.mjs`. Für die zusätzliche Archivprobe `USER33_CHAT` auf den Export in `testrun_10b/user-20261215-024428-290/` setzen. Er wird vorab per SHA-256 abgeglichen. Der Testbetrieb verwendet ausschließlich lokale Antwortvorgaben. Natürliches Modellverhalten und die persönliche Installation wurden nicht getestet.
