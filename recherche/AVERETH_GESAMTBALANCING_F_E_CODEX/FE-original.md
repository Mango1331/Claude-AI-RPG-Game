# User36 – Was der Fang einbrachte und wann die Rare-Passive geholfen hätte

**525 Gold und 2.700 XP wurden genau einmal gebucht.** Der Fang ist im Vergleich zu ähnlichen Aufträgen hoch bezahlt. Zur Höhe der XP trägt außerdem ein Testfaktor von 1,5 bei. Dieselbe Ausschreibung hätte unter der normalen .311-Regel 525 Gold und **1.800 XP** gebracht.

## Originalnachweis

Geprüft wurden der kumulative Eventexport und der Chat aus [Fortsetzung 03 des Manifests](../../testrun_10b/user-20261218-083104-311/MANIFEST.md). Beide SHA-256 stimmen. Von 105 Blöcken mit 1.108 Events stimmen 104 mit den jeweiligen Nachrichten im Chat überein. Bei M138 fehlten im Chat noch `dungeon.booked` und `extract.applied`. Alle hier untersuchten Buchungen lagen davor. Eine Kampagne, Seed 3254297834, Build 4.3.0-c.6.6.311, Regeln 2, Content 4.2.0. Der lokale Installations-Commit ist unbekannt. Die Referenz `5beeb9e7` reproduziert alle fünf ersten Aushänge mit Stufe und Vergütung.

| Nachricht | Nachweis aus dem Spiel |
|---|---|
| M0, M5 | `campaign.started` enthält `xp_multiplier = 1.5`. Der Novice-Auftrag *A living specimen · Starshade* bindet bereits beim Aushang die volle Vergütung. Standard L12, ein lebender Bark Walker aus einer L12–14-Population, keine Frist, keine Teilzahlung. |
| M91–96 | Annahme solo auf F/L11 mit 211 Gold, 681 Rest-XP und 105/165 HP. Gewählte Rast 120 Minuten auf 138 HP. 175 Minuten Anreise. Unterwegs eine Spur ohne Halt, Tier am Ziel. |
| M97–100 | AGI 30 gegen 3, angezeigte 90,91 %, Wurf 26. Zehn Minuten Feldarbeit, Obhut beim Spieler. Nach 175 Minuten Rückweg übernimmt die Gilde das Tier und das Ziel ist erfüllt. 360 Spielminuten für Wege und Arbeit, 480 einschließlich Rast. Kein Kampf. |
| M101 | `proof.checked` mit `v2_full`. `coin.changed` bucht 211 + 525 = 736. `transaction.completed` quittiert denselben Betrag. `xp.changed` bucht 681 + 2.700 = 3.381. Nach 1.100 und 1.200 XP für die beiden Aufstiege verbleiben 1.081 auf F/L13. Kein Mitverdienst des Tiers. Eine zweite Abgabe im Replay scheitert ohne weitere Buchung. |

Bis zum Tod ergeben sich **50 Startgold − 20 Aufnahmegebühr + 700 Auftragsgold + 29 Beutegold = 759 Gold**. Allein der Fang lieferte 75 % des Auftragsgoldes und 2.700 von 10.051 verdienten XP. Diese einzelne Laufbahn enthält keine Ausrüstungskäufe. Sie belegt keine allgemeine Sparquote. Für den Vergleich mit einer normalen Kampagne lässt sich die einzelne Vergütung neu berechnen. Die gesamte Laufbahn würde sich wegen anderer Aufstiegszeitpunkte und Rundungen verändern.

## Der Preis folgt der Tierstufe, die Probe bleibt leicht

Die Fabrik für Feldaufträge übernimmt beim Fang die untere Populationsstufe. Aus dem Goldband 350–600 und Umfang 0,7 folgen 350 + 0,7 × 250 = 525 Gold. Für die XP ergeben sich 12 × 15 × 2 × 5 = 1.800, mit Testfaktor 2.700. Die Feldaktion verwendet pauschal AGI gegen `easy`. [Das frühe Feedback](../../testrun_10b/user-20261218-083104-311/feedback/01.txt) fragt nach dem Fangweg. .314 erklärt ihn inzwischen im Aushang, die beschriebene Berechnung blieb gleich.

- **Gleicher Weg.** M111 bietet für eine Rettung von Starshade zur gleichen Gilde 135 Gold und 900 Test-XP, L4 mit Zeitfenster. Der Fang zahlt 3,89-mal so viel Gold und dreimal so viele XP. Die Rettung blieb ein Angebot.
- **Gleiche Stufe.** Die Jagd auf zwei Ice Rams aus M111 bietet L12 mit 475 Gold und 2.700 Test-XP. Nach Annahme M113 kostet ein Banditenhalt 145 HP und bringt 23 Gold und 1.170 Kampf-XP. Nach Rast, Weiterreise und Suche trifft der Warrior mit 66/180 HP auf drei Tiere. In Runde zwei fällt er nach einem Abschuss, ohne Jagdvergütung oder Kampf-XP aus dieser Begegnung. Zwei verlangte Abschüsse begrenzen die Gruppengröße nicht.

**Kontrollprobe, kein Nutzerzug.** Nur den Zufallszähler im Zustand M96 von 38 auf 42 gesetzt. Wurf 92 misslingt, nach zehn Minuten steht derselbe Fang sofort wieder zur Wahl. Wurf 37 gelingt nach weiteren zehn Minuten. Beim ganzzahligen W100 gewinnen 90 Seiten gegen 90,91. Bei ungestörten, unabhängigen Wiederholungen würden selbst 50 % Erfolg durchschnittlich nur 20 Minuten Arbeit auf 350 Minuten Reise bedeuten. Als Designhypothese sollten Weg, Arbeit und verbindliches Risiko schon beim Aushang die Vergütung bestimmen. Ein schwererer Wurf allein ändert wenig. Veröffentlichte Verträge müssen ihre Beträge behalten.

## Gleicher Effekt, verschiedene Entscheidungen

In [User29, Originalevents 02](../../testrun_10b/user-20261212-092111-287/originals/events_02.json) folgte auf den Sieg gegen einen sechs Stufen stärkeren Eber *Boar-Won Grit* (M33, angenommen M41). Gegen den Chief erhöhte die Passive unter der HP-Schwelle DEF von 9 auf 13 und gab 10 % physische Resistenz. M129/131/133 zeigen 17/18/18 Schaden. Mit gleichen Rohwerten und Streuungen wären es ohne sie 23/24/25 gewesen. Der Warrior gewann mit 2 HP.

User36 bekam nach dem Sieg über die Glimmer Queen genau ein Angebot (M51, Gegner +3, 71 auf 11 % HP, 69 physischer Schaden, Wurf 4 bei 40 %). *Queen-Bearer's Last Stand* ist ebenfalls Rare mit derselben ID `dyn.passive_unbroken_stance` und demselben Schutz bei höchstens halben HP. M105 belegt die Ablehnung. Das Motiv bleibt offen.

| HP nach | Original | Annahme als Gegenprobe |
|---|---:|---:|
| Banditen, M125 | 30 | 42 |
| 120 Minuten Rast, M129 | 66 | 78 |
| Erste Runde gegen die Ice Rams, M135 | 15 | 43 |
| Zweite Runde, M137 | 0 | 21 |

Das Replay rechnet alle sieben Kampfrunden mit den ursprünglichen Bewegungen, Zielen und Skills sowie die Rast M129 neu. Die übrigen Welt- und Reiseereignisse bleiben konstant. Mit Ablehnung stimmen alle Aktions- und Trefferprotokolle, HP und Zufallszähler überein. Mit Annahme folgt in Runde zwei noch ein zusätzlicher gegnerischer Treffer. **Runde drei ist offen.** Die Fälle zeigen wirksamen Schutz und geringe Vielfalt hinter unterschiedlichen Namen. Sie liefern keine Häufigkeit für andere Klassen.

## Einordnung für das Labor

Die [Nutzerentscheidungen zu Gegnern und Inventar](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md#schnittstelle-zur-gegnerentwicklung) erhalten ressourcenfreie Standardangriffe gewöhnlicher Monster. Magische Wesen, Eliten und Bosse sollen zusätzliche Optionen haben. Temporäre NPC-Mittel richten sich nach Profil, Beruf, Rang und Wohlstand, bleiben über Reload erhalten und werden verbraucht. Reste kommen als Beute infrage. Bei überlebenden Feinden verfällt dieses Inventar nach dem Kampf. Erst eine neue Begegnung darf es neu ziehen. Dauerbesitz bleibt getrennt.

Die [Beschlüsse D1–D9](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/README.md#designentscheidungen-d1d9-für-den-folgeauftrag) lassen gefährliche Rudel und unterschiedliche Rückzugsprofile zu. Eine schnelle F-Phase darf gefährlich bleiben. Preise, wöchentliche Auktionen und konkrete Beschaffungsregeln bleiben Versuchsfragen. [Balancing II, BAL-II-01/06 samt Stellungnahme](../AVERETH_BALANCING_II/04_EMPFEHLUNGEN.md) zeigt den Grund für getrennte Auswertungen. In d6 kamen 412.785 von 1.159.215 Auftrags-XP und 82.215 von 267.550 Auftragsgold aus Laborersatz. Solche Mischwerte tragen keine allgemeine Preiskorrektur.

## Reproduktion

[Prüfskript](FE-u36.mjs) unter Node 24, offline. Der erste Aufruf läuft mit öffentlichem Spielcode allein. Der zweite braucht die beiden privaten Originale aus dem Manifest als absolute Pfade. Das Skript liest sie lokal, prüft ihre Hashes und schreibt keine Spielstände. Die Hauptquellen im Engine-Verzeichnis sind `src/v4/quests/families/field.js`, `src/v4/quests/core.js`, `src/progression.js`, `src/checks.js`, `src/v4/field_action.js`, `src/v4/guild.js` und `src/v4/passive_growth.js`.

```sh
# Im Stammverzeichnis des Repositorys, mit lokal vorhandenem Produkt-Commit
basis=$(mktemp -d)
git archive 5beeb9e77a235e91e4f35de2025a620cbb541d66 avereth-engine/src avereth-engine/content avereth-engine/package.json | tar -x -C "$basis"
probe=recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FE-u36.mjs
node "$probe" "$basis/avereth-engine"
node "$probe" "$basis/avereth-engine" "$EVENTS_JSON" "$CHAT_JSONL"
```
