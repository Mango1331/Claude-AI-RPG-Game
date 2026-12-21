# Offline-Prüfung der Begegnungen

Diese technischen Kontrollfälle kosten 0 USD und laufen ohne Modell, Browser und Tavern. Sie prüfen das Zusammenspiel von Engine, Extraktorantwort und Kampf. Für Aussagen über das Spielgefühl, die Häufigkeit in echten Geschichten oder die Reisedauer sind die separaten Spielberichte maßgeblich.

## Ablauf

`contacts.mjs` setzt für jeden Fall denselben Startzustand des jeweiligen Startlands mit Seed 31 auf. Die Anreise in das Prüfgebiet wird durch Atlas- und Ankunftsereignisse hergestellt. 227 Gebiete der drei Startländer ließen sich so erreichen. Das Skript wählt jeweils eine angebotene Suche über den Aktionsprüfer, verarbeitet die Aktion samt Antwort und führt bei entdeckten Lagern einen separaten GO-Schritt aus. Es prüft, ob ein Angriff auf das letzte Ziel mit Flame Lance die zugehörigen Gegner und gegebenenfalls den fremden Abenteurer einbindet. Bei friedlichem Wild wird nur das angegriffene Tier als Gegner erwartet. Die Prüfung endet nach Eröffnung des Kampfes. Sie misst weder Siegchancen noch Beute.

| Modus | Fälle | Mehrere Gegner im Kampf erwartet | Elitegegner | Gültige Kampfbeginn-Zustände |
| --- | ---: | ---: | ---: | ---: |
| Jagd | 417 | 140 | 20 | 417 |
| Fremder Abenteurer | 71 | 25 | 5 | 71 |
| Lager | 18 | 18 | 12 | 18 |

Bei vier Kämpfen besiegte der Helfer allein einen Gegner, während der Kampf weiterlief. Seit `2c762db8` erkennt der Zustandsprüfer die fehlende Spieler-XP in solchen Fällen als korrekt an. Der Regressionstest nutzt White Toll.

## Doppelte Besetzung

Pro Begegnung verarbeitet eine unabhängige Kopie eine synthetische Extraktorantwort mit derselben Besetzung. Für jedes Lager folgen zusätzlich zwei Varianten der ersten Sichtung aus der Ferne. Die erste meldet die Besetzung am Lager. Die zweite interpretiert die Sichtung fälschlich als unmittelbare Anwesenheit beim Spieler.

| Antwort | Fälle | Zusätzliche Figuren vorher | Zusätzliche Figuren nachher |
| --- | ---: | ---: | ---: |
| Begegnung vor Ort | 506 | 0 | 0 |
| Fernsichtung am Lager | 18 | 42 | 0 |
| Fernsichtung als anwesend | 18 | 42 | 0 |

Vor der Korrektur zeigten alle 18 Lager in beiden Fernsichtvarianten Duplikate. Bei vermeintlicher Anwesenheit rückten insgesamt 48 Figuren sofort in Reichweite, darunter sechs bereits vorhandene Anführer. `echoInvalid` zählt auch die zusätzliche Kontrolle auf unveränderte Besetzung. Deren zwölf Meldungen vor der Korrektur betrafen die sechs Banditenlager in beiden Varianten.

Der Abgleich erfolgt beim Auskundschaften eines tatsächlich entdeckten Lagers vor der Identitätsauflösung. Ein separates Testpaar für Queensbank und Quiet Chase sichert ab, dass eine fremde Wolfsbegegnung in derselben Antwort weiterhin entstehen kann. Die 542 Antworten prüfen gezielt identische Angaben. Sie decken freie Umschreibungen oder neue Figuren in späteren Zügen nur begrenzt ab.

## Erweiterung um die gezielte Rudelsuche

`contacts-pack.jsonl` und `contacts-pack-summary.json` enthalten die Wiederholung der bisherigen 506 Fälle mit 344 zusätzlichen Suchen. Alle 344 Gruppenoptionen führten zu mindestens zwei Tieren. In 305 Fällen erwartete das Skript mehrere Gegner im Kampf und fand alle. In 39 Fällen galt die friedliche Wildregel. Insgesamt erschienen bei der gezielten Rudelsuche 867 Tiere, davon 16 Elitegegner. Alle 850 Kampferöffnungen und 886 Gegenproben auf Duplikate bestanden. Dieses Ergebnis bezieht sich auf den untersuchten Seed und die zugänglichen Menüs der drei Startländer.

## Reproduktion

Aus `avereth-engine` auf dem Experimentzweig mit Node v24.22.1 ausführen. `PRUEFUNG` steht für den Ordner dieser Datei. Der Stand `2c762db8` zeigt den Fehler vor der Korrektur. Das Skript endet bei zusätzlichen Figuren oder einer verletzten Kontrolle mit Fehlerstatus. `failures` zählt die abgebrochenen Hauptfälle separat von den Gegenproben.

```bash
node "$PRUEFUNG/contacts.mjs" > contacts.jsonl 2>contacts-summary.json
node --test --test-concurrency=3 tests/v4/{arch4_*,wild_*,*world,*hunt*,*pulse*,local_travel,b278_camp,ranges,k3_raid,k4_rescue,p03_geometry}.test.js tests/ui/{stage_combat,stage_atelier,wild_stage}.test.js
```

Die Dateien mit `-before` enthalten die vorherigen Ergebnisse. `contacts-tests.log` dokumentiert die 242 bestandenen Tests der damaligen Arbeitskopie.
