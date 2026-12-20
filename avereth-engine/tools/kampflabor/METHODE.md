# Prüfstand und Reproduktion

Die Vergleichsbasis ist der [GD5-Korrekturstand 418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine). Die Produktdatei [combat.js](../../src/combat.js) erhält auf dem Forschungsbranch zwei optionale Aufrufe. Im Spiel werden sie nicht gesetzt. Alle Versuchsregeln und Startzustände stehen hier im Labor. Kein externer Dienst, keine live generierten Antworten, keine Änderung an Content, Version oder Installationspaket. Verwendet wurde Node 24.22.1.

## Startlagen

[profiles.mjs](profiles.mjs) erzeugt 9 Profile × 4 Ausstattungen × 10 Begegnungen. F ist L10, E L18. Beide starten mit vollen Vorräten. Die Engine verteilt über [character](../sim/combat.mjs) XP und gewichtete Attributpunkte, prüft Stilpaare und erstellt bei E eine normale Klasse aus zwei synthetischen Belegen für die genannte Richtung. Die Lagen halten die Gegnerstufen fest. Sie erzeugen keine vom Helden abhängige Welt. Sie testen das Kampfende. Nur die [Hostläufe](verlauf/README.md) testen die Beschaffung und Fortsetzung im Alltag.

| Kürzel | Starter und Eigenschaftsgewichte | Stilauswahl | E-Pfad |
|---|---|---|---|
| shield | Warrior, STR/VIT/AGI 2/2/1 | Heavy Slash, Guard | Offense |
| wall | Warrior, STR/VIT/WIL 1/3/1 | Cleave, Guard | Defense |
| blade | Warrior, STR/AGI 4/1 | Quick Slash, Wake Cut | Offense |
| knife | Rogue, AGI/PER/VIT 2/1/2 | Long Lunge, Evasive Step | Mobility |
| fan | Rogue, AGI/PER/VIT 3/1/1 | Guarded Cut, Fan of Blades | Precision |
| bow | Rogue, PER/AGI/VIT 2/1/2 | Power Shot, Evasive Step | Precision |
| book | Mage, INT/WIL/VIT 2/1/2 | Flame Lance, Arcane Wave | Arcane |
| staff | Mage, INT/WIL/VIT 2/1/2 | Arcane Bolt, Arcane Ward | Arcane |
| glass | Mage, nur INT | Flame Lance, Arcane Wave | Arcane |

Ausstattung jeweils Starter oder Common, Fine, Exceptional aus der regulären Angebotserzeugung und Prägung. Waffe und Rüstung wechseln zusammen, die Nebenhand bleibt. Bei wall tritt schwere Rüstung an die Stelle des Starterpanzers. Der jeweilige Effektwurf bleibt pro Basis, Güte und Rang konstant. Änderungen zwischen Paketen enthalten deshalb mehr als den reinen Qualitätsfaktor. Die Klassen-Summen sind keine Schätzung einer optimalen Skillwahl. Der Bot nutzt keine aktiven Hauptzug-Barrieren in der Matrix. Dies untersucht der [Geleitversuch](geleit/README.md) eigens.

| Lage | Aufstellung |
|---|---|
| tusk | MEDIUM, Elitekeiler 11 ohne individuelle Rush-Taktik. Split Tusk separat im [Originalversuch](rush/README.md) |
| bear | Kontakt, Elitebär 10 |
| pack | SHORT, zwei Wölfe 9 und Elitewolf 10 |
| rear | Schamane 10 auf MEDIUM, Elitekeiler 10 auf SHORT |
| gate | SHORT, gepanzerter Boss 9 |
| hunt | LONG, Elitekatze 18 |
| lair | Kontakt, Schlange und Elitebär 17 |
| den | SHORT, Oger 18 und Elitewolf 17 |
| chief | MEDIUM, Bosskeiler 18 |
| horde | MEDIUM, fünf Wölfe 14 und Elitewolf 15 |

Alle 360 Startzustände werden nach dem Anlegen der Figuren validiert. Der ursprüngliche Simulatoraufbau enthielt Positionen ohne Anwesenheitseintrag. Beide ausgewerteten Matrixläufe wurden nach Ergänzung der Anwesenheit vollständig wiederholt. Beide Verzeichnisse einschließlich jeder Einzelzeile waren bytegleich. Die Gegner waren in beiden Fällen explizit am Kampf beteiligt.

## Was die Engine verändert

[signal.mjs](signal.mjs) gibt erst nach der Initiative an einem freien PC-Stopp im Kontakt eine sichtbare Ansage aus. Pro Szene ist eine führende Kreatur vorgesehen. Genau eine geeignete, sichtbare, nicht vernunftbegabte Nahkampfelite oder ein entsprechender Boss dient als Quelle. Split Tusk mit eigener Taktik ist ausgeschlossen. Die beiden Muster werden für jeden Start getrennt erzwungen. Das ist eine kontrollierte Häufigkeit von 50/50 und kein Vorschlag zur Zufallsverteilung. Ausgetragene Haltungen wirken frühestens beim nächsten regulären Angriff des Tiers auf den Spieler. Flucht, Kapitulation, Deckungsentscheidung und Ausfall gehen vor. Überlebt die Bindung den Gegnerzug nicht als Angriff, verfällt sie. Ein Boss erhält nach mindestens einem Zwischenzug höchstens einmal die Gegenhaltung.

| Regel | Kontakt | SHORT | Weiter |
|---|---|---|---|
| gd5 | Reguläre KI | Reguläre KI | Reguläre KI |
| tell · Ausholen | 140 % ATK | Fehlschlag | Fehlschlag |
| tell · Sprung | 100 % ATK | Ein Schritt und 140 % ATK | Fehlschlag |
| graze · Ausholen | 140 % ATK | Ein Schritt und 65 % ATK | Fehlschlag |

Bei `graze` bleibt der Sprung gleich. Bei `bind` gilt zunächst `tell`. Ein HP-wirksamer Grund- oder Waffenangriff gegen genau diese Quelle multipliziert den bevorstehenden Angriff einmal mit 0,55. Das ausgewertete Profil muss den Grundangriff angeben, ein Skillname genügt nicht. Die Laborfunktion rundet einmal auf ganzzahlige ATK vor Abwehr und stellt das gefrorene Profil nach dem Aufruf wieder her. Kein zusätzlicher Kritwurf, kein Sondertreffer oder extra Zug. Alle Faktoren sind Versuchswerte.

## Was die Strategien wissen

[fights.mjs](fights.mjs) lässt vor der Wahl die reale Initiative bis zum Stopp laufen. Es prüft Aktionen ohne Zugriff auf zukünftige Würfe. Alle Gegner des Aufbaus sind sichtbar. Das erste Ziel in der Gegnerliste mit legalem Angriff ist die Voreinstellung. Beurteilung anhand eigener Rohstärke × Trefferzahl × legal erreichbare Ziele, bei Gleichstand geringere Kosten. Weder Schadensoptimierung unter versteckter Abwehr noch freie Planung aller Aktionsfolgen. Ein nötiger Schritt hat Vorrang. Ist kein Angriff möglich, nähert sich die Figur. Eine fehlende oder unbezahlbare Option fällt auf die verfügbare Aktion zurück. Die Engine entscheidet über die tatsächliche Ausführung, etwa wenn der Endtreffer einen geplanten Schritt entfallen lässt.

| Plan | Auswahl |
|---|---|
| press / paid / basic | Offensive Rohwertwahl / bevorzugt Technik / bevorzugt Grund- oder Waffenangriff, soweit möglich |
| guard / kite | Offensiv plus legale defensive Nebenaktion, auch Evasive Step / offensiv plus Rückschritt |
| routine | Bekannte defensive Nebenaktion wie bei guard, bei Profilen ohne diese stattdessen kite |
| watch | Wie routine. Bei Ansage nach Hiebangriff ausweichen, beim Sprung im Kontakt bleiben und wenn möglich Guard einsetzen |
| stay / leave | Wie press, bei jeder Ansage stehen und gegebenenfalls Guard nutzen / zurücktreten |
| read / wrong | Wie press, bei Ansage passend / absichtlich umgekehrt zwischen stay und leave wählen |
| focus | Wie read mit Vorrang für die ansagende Kreatur |
| jab / answer | Bei Ansage Quelle mit Grundtreffer und ggf. Guard angreifen / nur beim Sprung so reagieren, sonst wie focus |
| fitted | Auf 7200–7203 je Lage die siegreichste feste Regel aus acht Kandidaten wählen, dann ungeändert einsetzen. Bei Gleichstand erst HP-Summe, dann Listenreihenfolge. Aus vorhandenen Ergebnissen berechnet |
| layer | Zusatzprobe für zwei Rogue-Profile. Bei Ausholen oder mehreren Gegnern Evasive Step bevorzugen, sonst wie watch |

`stay` bedeutet keinen zusätzlichen Rückschritt. Die vorherige Zielwahl kann bereits eine Annäherung an einen anderen Gegner erfordern, die gleichzeitig Distanz schafft. `watch` wechselt die vorherige Routine auch dann, wenn ein eigener Ausweichskill dem gewöhnlichen Schritt überlegen wäre. Dies ist ein bewusst angreifbarer Vergleich. Ohne Signal laufen die Paare watch/routine und read/wrong jeweils identisch an.

## Reproduktion

Ab `avereth-engine/tools/kampflabor`. Keine Paketinstallation nötig. Die Ausgabe beider großen Läufe benötigt zusammen etwa 120 MB. Vier parallele Worker sind optional. Die Reihenfolge in den Zellendateien bleibt gleich.

```sh
out=$(mktemp -d)
node run.mjs "$out/cal" 7200 4 4
node run.mjs "$out/confirm" 8100 32 4
node report.mjs "$out/cal" "$out/confirm" "$out/results"
diff -qr results "$out/results"
node evolution.mjs | cmp - evolution.csv
node graze.mjs | cmp - graze.csv
node layer.mjs | cmp - layer.csv
node defense.mjs | cmp - defense.json
node rush/run.mjs | cmp - rush/results.csv
node --test lab.test.mjs geleit/escort.test.mjs
node book.mjs
```

[Anleitung Geleit](geleit/README.md#nachvollziehen) und [Hostbögen](verlauf/README.md#wiederholung). Für den optionalen Abgleich mit dem Originalkern aus demselben Laborverzeichnis, bei vorhandener Git-Historie, in einer Shell mit `out` von oben

```sh
git -C ../../.. archive 418d98af avereth-engine/src avereth-engine/content avereth-engine/package.json | tar -x -C "$out"
GD5_ENGINE="$out/avereth-engine" node --test lab.test.mjs geleit/escort.test.mjs
```

Jeder Vergleich startet mit gleicher Initiative und gleichem Würfelcursor. Abweichende Aktionen können andere und unterschiedlich viele Folgewürfe benötigen. Gleiche Seeds garantieren keine identischen späteren Treffer. Die Fortsetzung bleibt einer festen Strategie überlassen, auch nach einem guten oder schlechten ersten Zug. Die 32 Seeds werden in allen Profilen wiederverwendet. Eine einzelne Beobachtung ist kein unabhängiger Mensch und die Gruppe von 23.040 Ergebnissen enthält pro Start zwei verschiedene Muster.

## Welche Datei beantwortet welche Frage?

- [Meta](results/meta.json) und [Prüfsummen](results/digests.csv) enthalten Node, Quellfingerabdruck für src und content, Pläne, Seeds und SHA-256 über die geordnete Liste der Einzelwerte jeder Zelle. Skriptstand über den Git-Commit sichern. Bei anderer Node-Version ändert sich mindestens das Metadatenfeld.
- [Zellen](results/cells.csv) und [Summen](results/totals.csv) enthalten **Summen**, keine Mittel. Je gewünschtem Ausschnitt durch n teilen. winHp, winSta und winMp betreffen nur Siege. round bezeichnet die letzte tatsächlich protokollierte Runde, turns die eigenen Entscheidungen. Kosten werden brutto aus gebuchten Records summiert, Pfeile nach möglicher Erhaltung. signalled zählt Kämpfe mit Gelegenheit, signals die Zahl dieser Gelegenheiten. proof bedeutet mindestens einen regulären Klassenbeleg. Ausschnitte überlappen.
- [Paare](results/pairs.csv) vergleicht Siege und gemeinsame Siege. Nicht präfixierte Pläne gehören zu tell. GD5 nutzt für beide Haltungen denselben Vergleichswert. costTrade zählt höhere HP bei zugleich mehr STA oder MP. Die Deltas betreffen nur gemeinsame Siege und rechnen A minus B. changedProofBoth prüft die Menge der tatsächlich belegten Klassenrichtungen.
- [Wechsel](results/switch.csv) vergleicht stay und leave ab gleicher Ausgangslage. different bedeutet verschiedene erste Aufträge am Signal. bothWays verlangt, dass ausschließlich leave beim Hieb und ausschließlich stay beim Sprung gewinnt. reverse ist das Gegenteil. immediateSwing, hpSwing und hpSwing10 vergleichen HP direkt danach bzw. am Ende beider gewonnenen Wege, jeweils für beide Haltungen. Bosse können eine zweite Antwort erfordern.
- [Wege](results/routes.csv) prüft explorativ sieben Regeln mit gemeinsamem Anlauf. Je Regel mindestens 32 Siege in 64 Starts, maximal 0, 3 oder 6 Siege Abstand zur besten dieser sieben und bei mindestens 32 Starts unterschiedliche erste Aufträge. Gleiche Endwerte oder gleich hohe Siegquoten allein ergeben keine unterschiedlichen Lösungen. Die Messung schließt etliche mögliche Taktiken aus.
- [Streiftreffer](graze.csv) und [Ausweichen](layer.csv) enthalten zusätzliche frische Stichproben mit Summen über Lage bzw. Profil. only-Spalten zählen einseitige Siege. Kein Rohdatenpaket mit tausenden kopierten Kampfprotokollen erforderlich.
