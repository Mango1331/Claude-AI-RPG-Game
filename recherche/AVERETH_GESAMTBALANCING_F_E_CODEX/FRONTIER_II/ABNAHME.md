# Technisches Prüfprotokoll · Frontier II

## Trennlinie und Übernahme

**Kandidat Fährte** · Die [eingefrorene Experimentquelle](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/386d95cb0c2079be7e0b89f6032cd8efddfa7bde/avereth-engine/tools/sim/f2) legt vor dem ersten V-Start die unveränderten Parameter und Szenarien fest. Die bestehende Referenz .314 ist `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`. Der Entwicklungszweig enthält auch historische Kontrollen und Versuchsprogramme. Für den Test zählt ausschließlich das isolierte Produkt aus dem folgenden Verfahren.

1. `export.py` beginnt mit dem vollständigen Verzeichnis `avereth-engine` aus einem Git-Archiv der unveränderten .314. Es verwendet die gegenüber Lab `9762b0ab8` geänderten Engine- und Inhaltsdateien, einschließlich der Übergabe des Landes in `world.js`. Die Kontrollzweige für Claude, Kostenproben, prozentuale Laborheilung und synthetische NPC-Kurven werden entfernt. Eine Textprüfung bricht ab, falls die erkannten Laborverweise noch im Produkt liegen. Die eigenen Einsatzregeln stehen direkt unter `fe` in der ausgelieferten `content/rules.json`. Es ist kein Schalter im Profil des Spielers erforderlich.
2. Die Übertragungen unter `f2/product/` enthalten angepasste Erwartungen, die Beispielduelle und zusätzliche **aktive** Produkttests. Sie werden ausschließlich auf den isolierten Export angewandt. Die beiden Kontrollarme im Labor behalten ihre ursprüngliche Konfiguration. Der Testname in der Erweiterung lautet „Avereth Engine · Frontier II (F/E-Test)“. Die Paketversion .314 bleibt erhalten. Maßgeblich sind Quellenkennung und Prüfsumme.
3. `pack.py` erzeugt einen Git-Patch nur für diesen Teilbaum. Auf einem zweiten frischen A0-Archiv laufen `git apply --check --whitespace=error` und der eigentliche Auftrag. Dateiliste, Bytes und Ausführbarkeit werden gegen den erstgebauten Kandidaten verglichen. Auch der ZIP-Inhalt wird einzeln geprüft. Die 73 betroffenen Dateien einschließlich Tests und Beispielgalerie stehen mit SHA-256 in `CHANGES.txt`. Der Patch enthält weder das F/E-Labor noch seine Rohdaten. Der vollständige ZIP-Export behält die bereits in .314 enthaltenen Werkzeuge bei.

### Reproduktion im Experiment

Mit lokal vorhandenen Git-Objekten von A0, Lab `9762b0ab85832183b5e9858ae88ba5c685b2045e` und dem Experiment, Node 24.22.1, Python 3.12, Git und tar. Die Befehle arbeiten aus dem Repository-Stamm am Archivstand des Experiments in einem neuen temporären Ziel. Der Quellstand für das Produkt wird ausdrücklich übergeben. Die abschließende Prüfung vergleicht den entpackten Testbestand mit der auf GitHub gesicherten Liste. Die ZIP-Bytes können je nach Kompressionsbibliothek abweichen. Für die Python-Skripte ist keine Paketinstallation erforderlich.

```sh
set -eu
source_rev=386d95cb0c2079be7e0b89f6032cd8efddfa7bde
beleg=$(pwd)/avereth-engine/tools/sim/results/f2/release
(cd "$beleg" && sha256sum -c SHA256SUMS)
root=$(mktemp -d)
python3 -B avereth-engine/tools/sim/f2/pack.py "$root/test" "$source_rev"
(cd "$root/test" && sha256sum -c SHA256SUMS)
(cd "$root/test/active" && sha256sum -c "$beleg/CHANGES.txt")
```

Der direkte Patch lässt sich unabhängig davon auf ein neu entpacktes `git archive 10653b2d6259a4f5f8efd0e5dc161f60a11a3115 avereth-engine` anwenden. Das Ziel ist der Ordner **über** `avereth-engine`. Dort den entpackten Patch mit `git apply --check --whitespace=error /absoluter/Pfad/Frontier-II.patch` prüfen, anschließend ohne `--check` anwenden und die Dateisummen kontrollieren. Für die Übernahme nach ausdrücklicher Freigabe den Basisstand erneut prüfen. Bei inzwischen abweichendem A0 sind Konflikte und betroffene Verträge separat zu prüfen. Den Lab-Zweig als Ganzes zu übernehmen würde Versuchsdaten, Modellarme und Runner einbringen.

### Technische Fälle

| Vertrag | Gezielte Gegenprobe | Nachweis |
|---|---|---|
| Zwei Plätze und Anzeige | Drei echte Starts aus Klassentext, Freitext für beide Techniken, angezeigte Kosten und gebuchtes Set nach Fold | Produkt `tests/unit/frontier_ii.test.js`, Skillkarten, Galerie, Rig und Gesten |
| Kritische Treffer | Twin Fang pro tatsächlich ausgeführtem Schlag, Vorschau ohne Wurf, Quellen und Obergrenzen, Abbruch am besiegten Ziel, Edit, Revision und erneutes Falten | Produkt `frontier_ii`, Labor `f2/critical.test.mjs`, `fe` |
| Aktionsplatz und Heilung | Nebenaktion konkurriert mit Schritt und Guard, Einzelverbrauch und Aktionsfolge, knappe HP, Deckel und unveränderte Preisbasis | `e7_inventory`, `r281_use_ammo`, `p03_geometry`, `stage_guild`, [Dosisprüfung](OPTIMIERUNG.md) |
| Lehrware | Rogue mit unzureichendem Guthaben, dann Kauf von Earth Ward für 400 G, genau einmal Stein verbrauchen, laden, MP zahlen und Treffer abfangen | Produkt `frontier_ii` mit vorbereitetem Markt und Gegner |
| Vier Passivplätze | Expliziter Tausch, alter ATK-Bonus entfällt, Vorschau von Twin Fang im Kampf zeigt nach dem Laden die höhere Kritchance | Produkt `frontier_ii` mit vorbereiteten Belegen |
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

## Produktidentität

Der [isolierte Übernahmepatch mit Prüfdateien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/98fc6c4d77e7a012bd00583f285338a516adc4ca/avereth-engine/tools/sim/results/f2/release) enthält die Git-Differenz als `Frontier-II.patch.gz`. Der entpackte Patch hat SHA-256 `4a42cce4df0728a85fe0848a04adc3db6a2c3cfc17132eae551034ed335ca3de`, das lokal bereitgestellte Gesamtpaket `7ea8857937354813b8dae7c4f96c4e150114899a708e35961938415073122246`. Das über 100 MiB große ZIP ist aus den gespeicherten Quellen vollständig erzeugbar. Im Archiv steht auch die unabhängige Anwendungsprobe des komprimierten Patches. Der Vergleich nach dem Entpacken ergibt dieselben 73 Einzelprüfsummen und keine Abweichung im vollständigen Verzeichnis.

Ein unabhängiger zweiter Aufbau aus dem späteren Archivstand mit festem Quellcommit ergab hier auch bytegleiche ZIP- und Patchdateien. Alle vier Summen aus `UNPACKED.sha256` und die 73 Prüfsummen aus der archivierten `CHANGES.txt` stimmen überein.

Die mechanische Gleichheitsprobe kopiert ausschließlich für die Prüfung den unveränderten Simulator in ein frisches Verzeichnis mit Produktquellen. Die ökonomische Präferenz zur Einschätzung von Ausrüstung bleibt an das gemeinsame Modell gebunden. Preise, Buchung, Ausrüstung, Aktionen, Würfe und Fortschritt kommen aus der jeweils geprüften Engine. Für die erste Wiederholung aller 396 V-Fälle stimmen in der ersten Prüfung die vollständigen Ergebnisobjekte nach Angleichung der Armbezeichnung überein, einschließlich Inhaltskennung. Das ist eine vollständige Abdeckung der **Falltypen**, pro Fall ein Seed. Die Vergleichsgruppe mit mehreren Rängen einer Schutztechnik spielt bereits mit der korrigierten taktischen Entscheidung.

```sh
cd avereth-engine/tools/sim
node f2/equivalence.mjs "$root/test/active/avereth-engine" Faehrte V_roles V_open V_sets V_chain V_delve V_single V_deep V_regular V_cautious V_risk V_study V_party V_novice V_reserve V_choices
```

Der [technische Korrekturstand der Laborreise](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7941ae9bd534c6bcea08c41ab333c3fc94ac0459) wurde zusätzlich mit allen 54 betroffenen Falltypen auf Identität geprüft. Die 7 gezielten Dungeontests bestanden, darunter der vormals rote Seed 2700631806. Der erste Lauf ist mit 2.302 gültigen und zwei fehlerhaften Jobs in `results/f2/incomplete/V_delve` getrennt erhalten. Beide hatten denselben Spielstart. Die im letzten Turn erlaubte Bewegung zum Verliesausgang wurde im Labor an einem Halt auf der Straße erneut gelesen. Ein neuer Reisezug grenzt sie ab. Das bindet draußen die zwei realen Spinnen, schreibt 120 Kampf-XP und lässt den Gildenlohn nach der Flucht aus. Im vollständigen Neulauf bleiben alle 2.302 schon lesbaren Endstatus erhalten. Die 32 Abweichungen betreffen den Heimweg. Das erste Archiv zählt in keiner Quotenberechnung mit.

### Unterbrechung der Rückkehr vor dem Tor

Beim anderen Set in V_single fand eine Patrouille die Figur, bevor sie den Raum verlassen konnte. Die Laborantwort hatte das Tor bereits als erreicht gemeldet. Die technische Probe 4261262232 des Mage fiel rot aus. Die [korrigierte Zuordnung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/557f4999cae8a0144313922dc8ce64fb3e647b1b) verwendet das reguläre halt-Ereignis. Die zwei Schleime auf Level 5 und 4 treffen die Figur mit 27 HP und 18 MP im Raum. Der Ausgang ist nach zwei gescheiterten Fluchtversuchen ein Tod. Alle acht Dungeontests sind grün. Nach erneuter Durchführung bleiben die 767 vorher gültigen Zeilen exakt gleich. In V_delve gibt es keinen derartigen Halt bei Bewegung, sämtliche 48 Begegnungen mit Patrouillen liegen in den Rastzügen. Die [Gleichheitsprüfung aller 54 Dungeonfälle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/236c6635d07a6be0ee406c3ce6bec7ac0ddfce3f/avereth-engine/tools/sim/results/f2/release/EQUIVALENCE-patrol.txt) ist grün.

### V_cautious – fünf Raptoren nach dem Wachdienst

Im Stand `98fc6c4d77e7` brach der Produktarm für den Schurken mit Wiederholung 23 und Seed `2287422657` bei Versuch 20 ab. Auf dem Rückweg von Salt Fleece nach Ashbridge wählte PULSE am Halt `j40.h0` in Duskreach fünf Raptoren. Nach dem lokalen Befehl `#field stand ridge griffin` war `last.outcome` leer. Das Labor buchte die Reise direkt und meldete die Gruppe als Bedrohung. Ohne Planerkontext schrieb `applyWorld` gemäß der älteren Regel für mehr als vier scheue Tiere nur die Hintergrundbeobachtung `5 hawk`. Es gab weder angelegte noch zurückkehrende Gegner. Deshalb meldete der Simulator `spawn raptor: 0+0/5 []`.

Die Korrektur betrifft ausschließlich den Simulator in `tools/sim/tactics/situation.mjs`. Wenn eine ausdrücklich gemeldete Bedrohung bei fehlendem Zugergebnis als Hintergrundfauna verbucht würde, verwirft der Adapter diese noch ungebuchte Auswertung und übergibt dieselbe Meldung aus demselben Ausgangszustand mit dem aktuellen Planerkontext. Nur die resultierenden Ereignisse gehen ins Journal. Es gibt keinen zusätzlichen Zug, keine Ortsänderung und keine erneute Auswahl der Gegner.

* **Rot und Grün** – `node --test --test-name-pattern='five hostile' tools/sim/tactics/tactics.test.mjs` reproduzierte zunächst den Abbruch. Nach der Korrektur stimmen alle Ereignisse mit einer Kontrollprobe bei vorhandenem Planerkontext überein. Fünf verschiedene profilierte Gegner sind gleichzeitig anwesend, der Hintergrundfakt entfällt und das Zugergebnis bleibt unverändert.
* **Ursprünglicher Einzelfall** – Der identische Job aus `plans.V_cautious` läuft bis Stufe 29. Im betroffenen Kampf besiegte der Schurke auf Stufe 28 alle fünf Raptoren der Stufe 1. Alle elf Straßenkämpfe erfüllten die PULSE-Vorgaben. Der Lauf endete mit 20 abgegebenen Aufträgen, 304 Eingaben und ohne gemeldete Zustandsverletzung.
* **Reichweite** – Der betroffene Zweig führte vor der Änderung zwingend zum Abbruch. In 36 zum Prüfzeitpunkt vorliegenden F2-Archivzusammenfassungen mit 224.150 Jobs einschließlich unvollständiger Reihen trat dieser Fehler genau einmal auf. Die Abbrüche in V_delve und V_single betrafen die Dungeonbelegung. Der Einzelfall ersetzt keine erneute Auswertung der unvollständigen Reihe.

Der [Korrekturstand](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/477e69dae631923a5df51240664d118d8a8ad4b6) besteht 14 von 14 gezielten Taktik- und Schutztests. Die zusätzlichen drei unvollständigen Reihen einschließlich der beiden Dungeonbefunde sind in `results/f2/incomplete/` mit Originalplanung, Rohdaten und Prüfsummen gesichert. Sie werden bei Vergleichen und Gesamtumfang ausgeschlossen.

Die [Kontrolle aller drei wiederholten Archive](V-repairs.md) weist für vorsichtiges Spiel alle 287 bisherigen gültigen Zeilen als vollständig unverändert nach. Die eine korrigierte Zeile ist ein .314-Lauf. Nach der letzten Korrektur des Aufbaus wurden [alle 36 Karrierefälle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a1efbc600875e15e057aa1af0770e5e1a3d3e331/avereth-engine/tools/sim/results/f2/release/EQUIVALENCE-path.txt) wiederum auf dem aktiven Produkt und im Labor auf Ergebnisgleichheit bei je einem Seed geprüft. Alle stimmen überein.
