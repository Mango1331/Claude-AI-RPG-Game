# Technisches Prüfprotokoll · Frontier II

## Trennlinie und Übernahme

**Kandidat Fährte** · Die [eingefrorene Experimentquelle](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/386d95cb0c2079be7e0b89f6032cd8efddfa7bde/avereth-engine/tools/sim/f2) legt vor dem ersten V-Start die unveränderten Parameter und Szenarien fest. Die bestehende Referenz .314 ist `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`. Der Entwicklungszweig enthält auch historische Kontrollen und Versuchsprogramme. Für den Test zählt ausschließlich das isolierte Produkt aus dem folgenden Verfahren.

1. `export.py` beginnt mit dem vollständigen Verzeichnis `avereth-engine` aus einem Git-Archiv der unveränderten .314. Es verwendet die gegenüber Lab `9762b0ab8` geänderten Engine- und Inhaltsdateien, einschließlich der Übergabe des Landes in `world.js`. Die Kontrollzweige für Claude, Kostenproben, prozentuale Laborheilung und synthetische NPC-Kurven werden entfernt. Eine Textprüfung bricht ab, falls die erkannten Laborverweise noch im Produkt liegen. Die eigenen Einsatzregeln stehen direkt unter `fe` in der ausgelieferten `content/rules.json`. Es ist kein Schalter im Profil des Spielers erforderlich.
2. Die Übertragungen unter `f2/product/` enthalten angepasste Erwartungen, die Beispielduelle und zusätzliche **aktive** Produkttests. Sie werden ausschließlich auf den isolierten Export angewandt. Die beiden Kontrollarme im Labor behalten ihre ursprüngliche Konfiguration. Der Testname in der Erweiterung lautet „Avereth Engine · Frontier II (F/E-Test)“. Die Paketversion .314 bleibt erhalten. Maßgeblich sind Quellenkennung und Prüfsumme.
3. `pack.py` erzeugt einen Git-Patch nur für diesen Teilbaum. Auf einem zweiten frischen A0-Archiv laufen `git apply --check --whitespace=error` und der eigentliche Auftrag. Dateiliste, Bytes und Ausführbarkeit werden gegen den erstgebauten Kandidaten verglichen. Auch der ZIP-Inhalt wird einzeln geprüft. Die 73 betroffenen Dateien einschließlich Tests und Beispielgalerie stehen mit SHA-256 in `CHANGES.txt`. Weder Simulator noch Rohdaten gehören zum Transfer.

### Reproduktion im Experiment

Mit lokal vorhandenen Git-Objekten von A0 und dem Experiment, Node 24.22.1, Python 3.12, Git und tar. Die Befehle arbeiten aus dem Repository-Stamm am angegebenen Quellstand in einem neuen temporären Ziel. Für die Python-Skripte ist keine Paketinstallation erforderlich.

```sh
set -eu
source_rev=386d95cb0c2079be7e0b89f6032cd8efddfa7bde
root=$(mktemp -d)
python3 -B avereth-engine/tools/sim/f2/pack.py "$root/test" "$source_rev"
(cd "$root/test" && sha256sum -c SHA256SUMS)
(cd "$root/test/active" && sha256sum -c CHANGES.txt)
```

Der direkte Patch lässt sich unabhängig davon auf ein neu entpacktes `git archive 10653b2d6259a4f5f8efd0e5dc161f60a11a3115 avereth-engine` anwenden. Das Ziel ist der Ordner **über** `avereth-engine`. Dort den entpackten Patch mit `git apply --check --whitespace=error /absoluter/Pfad/Frontier-II.patch` prüfen, anschließend ohne `--check` anwenden und die Dateisummen kontrollieren. Für die Übernahme nach ausdrücklicher Freigabe den Basisstand erneut prüfen. Bei inzwischen abweichendem A0 sind Konflikte und betroffene Verträge separat zu prüfen. Den Lab-Zweig als Ganzes zu übernehmen würde Versuchsdaten, Modellarme und Runner einbringen.

### Technische Fälle

| Vertrag | Gezielte Gegenprobe | Nachweis |
|---|---|---|
| Zwei Plätze und Anzeige | Drei echte Starts aus Klassentext, Freitext für beide Techniken, angezeigte Kosten und gebuchtes Set nach Fold | Produkt `tests/unit/frontier_ii.test.js`, Skillkarten, Galerie, Rig und Gesten |
| Kritische Treffer | Twin Fang pro tatsächlich ausgeführtem Schlag, Vorschau ohne Wurf, Quellen und Obergrenzen, Abbruch am besiegten Ziel, Edit, Revision und erneutes Falten | Produkt `frontier_ii`, Labor `f2/critical.test.mjs`, `fe` |
| Aktionsplatz und Heilung | Nebenaktion konkurriert mit Schritt und Guard, Einzelverbrauch und Aktionsfolge, knappe HP, Deckel und unveränderte Preisbasis | `e7_inventory`, `r281_use_ammo`, `p03_geometry`, `stage_guild`, [Dosisprüfung](OPTIMIERUNG.md) |
| Lehrware | Rogue mit unzureichendem Guthaben, dann Kauf von Earth Ward für 400 G, genau einmal Stein verbrauchen, laden, MP zahlen und Treffer abfangen | Produkt `frontier_ii` mit vorbereitetem Markt und Gegner |
| Vier Passivplätze | Expliziter Tausch, alter ATK-Bonus entfällt, Kritbonus am echten Angriff wächst nach Laden | Produkt `frontier_ii` mit vorbereiteten Belegen |
| Priorität | Pending, offen, abgelehnt, angenommen, mehrfach geeigneter Sieg, anderer Schlüssel und Wiederholung ohne neuen Erwerb | [GPT-FE-04 mit Rot/Grün](F2-passive.md), Labor `f2/passives.test.mjs` |
| Kampfregie | Lokale Runde, erzählpflichtige Entwicklung, Angebot genau einmal, explizite spätere Annahme | Produkt `kampfregie` und [aktive Schwellenprobe](OPTIMIERUNG.md) |
| Rang und Geld | Einzelware nach Kauf und nach Rangaufstieg, Ausrüstbarkeit, echte Zahlungen, unzureichende Mittel, Wiederverkauf und Vorschau | [Handel](F2-econ.md), `stage_trade_routine`, `handel_stufe2_richtpreise`, Labor `f2/economy.test.mjs` |
| Brett und Weg | Feste Ortsstufen vor und nach Charakterfortschritt, Pflichtmenge und mögliche Gruppe, Hinweg, einmalige Auszahlung, Straßenstopp und verborgenes Gelände | Labor `f2/board.test.mjs`, Produkt `pulse_ii`, `stage_road_pulse` |
| Mehrere Räume | Anreise, Zugang, Aufgabe, Gegner und Objekte aus dem gebuchten Lauf, Rückkehr, Leistungsnachweis und geteilte Auszahlung | Labor `f2/delve.test.mjs`, V_delve, V_single, V_deep |

Die [Fehler und ersten Probeexporte](HAUPTREIHE.md) sowie [gezielten Rot/Grün-Fälle](OPTIMIERUNG.md) gehören zur Entwicklung. Eine direkte Probe mit künstlich hergestellter Situation belegt die Mechanik. Die Häufigkeiten von Kauf, Lernen und Auslösen stammen aus echten Karriereverläufen. Der Entwicklungsmeilenstein `node tools/sim/cli.mjs test` im Experimentalcheckout bestand 166/166 Tests in 20,6 Sekunden Testdauer. Die gezielten 45/45 aus `node --test f2/*.test.mjs` sind darin enthalten.

## Release mit tatsächlich aktivem Kandidaten

Im Ziel `active/avereth-engine` des zweiten, per Patch erzeugten Exports lief einmal `npm run test:release`. Ergebnis **1.097/1.097 bestanden** aus 163 Dateien, 117,398 s. Null Fehler, Abbrüche, übersprungene oder zurückgestellte Fälle. Darunter sind die vier aktiven Produkttests für Start, Krit und Revision, bezahlten Earth Ward und den expliziten Passivtausch sowie das zusätzliche positive Gegenstück der Kampfregie. Das Archiv der Experimentquelle selbst wäre für diese Abnahme ungeeignet, da es die historischen Arme auswählbar hält.

### Simulationskorrektur nach dem Einfrieren

Die [128 Nachprüfungen](F2-invest.md) verwenden den [korrigierten Runner](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/64db91b8c5cf20bf9e8bbea22a0eb77eab86c23e). Die Minimalprobe wechselt vor der Korrektur viermal die Schutztechnik. Danach unterbricht ein Angriff den Wechsel. Drei wiederholte Angriffe mit Schutz auf dem Nebenplatz bleiben möglich. Der gezielte Satz `node --test f2/ward.test.mjs tactics/tactics.test.mjs` im Simulationsordner ist mit 13/13 grün. Es wurden weder Produktdateien noch schon ausgewertete Kampfzellen verändert. Die nachfolgenden Schlusslaufbahnen aller Arme verwenden die gleiche korrigierte Wahl.

## Hostintegration

`npm run smoke:st:isolated` im aktiven Paket lief im reservierten Testhost mit lokalem Mock. SillyTavern 1.19.1 bei `82b64a4`, Node 24.22.1, Chromium 156.0.8078.79. **campaign_current 80/80** in 211 Sekunden ohne Seitenfehler. Der Hostlauf deckt Start, Gilde, Party, Reise, Kampf, Speichern und Laden, Fortsetzung, Swipe, Regenerate und Edit ab. Das Testziel wurde aus einem Git-Archiv erzeugt, daher ist die Checkout-Angabe im Hostprotokoll leer. Die Zuordnung läuft über den geprüften Paketinhalt und die dokumentierte Quellkennung.

Kein OpenRouter, keine bezahlten Aufrufe, keine Prüfung natürlicher Modellantworten und keine Prüfung in persönlichen Profilen oder weiteren Hostversionen. Eine Spielkampagne mit echten Menschen steht aus. Die technische Prüfung bewirkt keine Freigabe.
