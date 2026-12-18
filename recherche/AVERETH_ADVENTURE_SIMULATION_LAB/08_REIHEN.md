# 08 · Etappe 7: Kleine Reihen

Stand 18.12.2026 · Commits `7d8e92ce` und `3051499f` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim) · **Werkzeug, keine Produktfreigabe**

Drei kleine Reihen auf der gemeinsamen Schleife aus [07](07_ABENTEUER.md). Sie gehen den Aufstieg von Rang F nach E und eine Kampfprobe zur Todesursache durch. Die Stichproben sind klein. Sie zeigen Richtungen für die erste Balancingrunde, keine Sollwerte.

## Aufbau

| Reihe | Aufgabe | Umfang | Laufzeit |
|---|---|---|---|
| `e7_rise` | `adventure.run` von Level 1 bis 15 (Rang E), höchstens 40 Aufträge, Rücksprung | 7 Reihen × 3 Klassen × 16 Seeds = 336 Laufbahnen | 48 s |
| `e7_risk` | wie oben, mit Rücksprung und mit dauerhaftem Tod (`end`) | 4 Reihen × 3 Klassen × 2 Todesregeln × 16 Seeds = 384 Laufbahnen | 35 s |
| `e7_spirit` | `tactics.fight`: Geister gegen Eber und Goblins gleichen Levels | 3 Gegnerarten × 3 Klassen × L5/L10 × 1/2 Gegner × 24 = 864 Kämpfe | 3 s |

- **Gepaart:** In `e7_rise` und `e7_risk` laufen alle Reihen einer Klasse und Wiederholung auf demselben Seed. Jede Reihe wird mit einer Referenz verglichen: `sofortkaeufer` in `e7_rise`, `vorsichtig` in `e7_risk`. Ab dem ersten unterschiedlichen Schritt laufen die Würfel auseinander. Die Paarung gleicht also nur den Start an.
- **Ergebnis:** Alle drei Reihen ohne Fehler und ohne Zustandsverletzung, die Wiederholung bytegleich.
- **Zählweise:** „Tode“ mit Rücksprung zählt jeden Tod, auch wenn derselbe Auftrag danach erneut scheitert. Nach 20 Rücksprüngen endet eine Laufbahn (`reload-limit`). Den Anteil verlorener Laufbahnen zeigt die Todesregel `end`.

## F → E: Kaufstrategien, Risiko, Gruppen

`e7_rise`, Medianwerte über die drei Klassen; Tage, Eingaben und Aufträge der Laufbahnen, die Rang E erreichten.

| Reihe | Rang E erreicht | Tage | Eingaben | Aufträge | Tode | Gold bei Rang E | Ausrüstungswert | zu Proven befördert |
|---|---|---|---|---|---|---|---|---|
| `beobachtet` (kauft nichts) | 46 von 48 | 6,2 | 101 | 8 | 56 | 1530 | 0 | 50 % |
| `sofortkaeufer` | 48 von 48 | 6,2 | 108 | 8 | 14 | 892 | 480 | 48 % |
| `zielsparer` | 48 von 48 | 6,2 | 108 | 8 | 12 | 880 | 480 | 50 % |
| `vorsichtig` | 48 von 48 | 6,1 | 113 | 8 | 5 | 732 | 480 | 35 % |
| `draufgaenger` | 42 von 48 | 5,2 | 97 | 7 | 147 | 830 | 480 | 44 % |
| `gruppe1` | 48 von 48 | 11,2 | 168 | 13 | 3 | 709 | 480 | 73 % |
| `gruppe2` | 48 von 48 | 15,8 | 226 | 19 | 0 | 762 | 480 | 71 % |

Der Ausrüstungswert ist der Engine-Preis (`priceOf`) der getragenen Stücke. Die Startausrüstung zählt 0.

**Gepaart mit `sofortkaeufer`:**
- **Kaufstrategien:**
  - `zielsparer` ist auf F nicht vom Sofortkäufer zu unterscheiden. Bei gleichen Tagen und einer Eingabe weniger gibt es auf dem F-Tresen nichts, wofür sich Sparen lohnt.
  - `beobachtet` kauft weder Ausrüstung noch Tränke. Er erreicht Rang E am selben Tag und mit 7 Eingaben weniger, behält rund 640 Gold mehr, stirbt aber viermal so oft (56 gegen 14 Tode). Zwei Laufbahnen enden am Rücksprunglimit.
- **Risiko:**
  - `draufgaenger` ist in 62 % der Paare schneller, im Median einen Tag. Dafür stirbt er zehnmal so oft (147 gegen 14 Tode), und 6 Laufbahnen erreichen Rang E nicht (McNemar p = 0,03).
  - `vorsichtig` braucht im Median 0,3 Tage und 5 Eingaben mehr und stirbt 5-mal statt 14-mal.
- **Gruppen:** Ein Gefährte kostet bis Rang E 5 Tage und 59 Eingaben mehr, zwei kosten 10 Tage und 114 Eingaben. Gruppen sterben fast nie (3 und 0 Tode). Sie werden öfter befördert, weil sie mehr Aufträge abgeben, bis sie Level 15 erreichen.

**Was gekauft wird:** Der Krieger trägt bei Rang E fast immer Schwert und Kettenhemd (60 von 64). Magier und Schurke tragen nur eine F-Waffe (126 von 128), weil der Tresen keine leichte Rüstung führt.

## Klassen

`e7_rise`, Solo-Reihen zusammengefasst (je 80 Laufbahnen):

| Klasse | Rang E erreicht | Tage | Eingaben | Tode | Ausrüstungswert |
|---|---|---|---|---|---|
| Krieger | 76 von 80 | 6,2 | 116 | 108 | 584 |
| Magier | 80 von 80 | 5,8 | 96 | 11 | 480 |
| Schurke | 76 von 80 | 5,7 | 108 | 115 | 480 |

Der Magier steigt am schnellsten und mit den wenigsten Eingaben auf. Krieger und Schurke sterben zehnmal so oft.

## Vorsichtig gegen riskant

`e7_risk`. `riskant` ist `draufgaenger` mit Arbeitswunsch 6 bis 8 Level über dem eigenen und ohne Tränke. Das Brett bleibt das der Engine.

| Reihe | Rücksprung: Rang E erreicht | Rücksprung: Tode | dauerhafter Tod: vor Rang E gestorben | dauerhafter Tod: Rang E erreicht |
|---|---|---|---|---|
| `vorsichtig` | 48 von 48 | 13 | 9 von 48 (19 %) | 39 von 48 |
| `sofortkaeufer` | 45 von 48 | 75 | 10 von 48 (21 %) | 38 von 48 |
| `draufgaenger` | 40 von 48 | 223 | 23 von 48 (48 %) | 25 von 48 |
| `riskant` | 29 von 48 | 449 | 32 von 48 (67 %) | 16 von 48 |

- **Gepaart mit `vorsichtig`, dauerhafter Tod:**
  - `draufgaenger`: Nur `vorsichtig` erreicht Rang E in 15 Paaren, nur `draufgaenger` in einem (p = 0,001).
  - `riskant`: 25 gegen 2 Paare (p < 0,001).
  - `sofortkaeufer`: 4 gegen 3 Paare, nicht zu unterscheiden.
  - Wo beide Rang E erreichen, ist der riskantere Spieler im Median höchstens einen Tag schneller.
- **Dauerhafte Tode nach Klasse:** Krieger 30 von 64, Schurke 31 von 64, Magier 13 von 64.
  - Sie fallen früh, im Median auf Level 4 (1 bis 10).
  - Von den 74 dauerhaften Toden fallen 30 gegen Kobolde und Goblins (Anker `goblin`) und 19 gegen Geister. 7 fallen gegen Borkenläufer (`armored_beast`), 18 gegen andere Arten.
- **Auch Vorsicht schützt auf F nicht:** Mit dauerhaftem Tod stirbt selbst `vorsichtig` in jeder fünften Laufbahn vor Rang E.
- **Stichprobe:** `sofortkaeufer` stirbt mit Rücksprung hier 75-mal, in `e7_rise` 14-mal. Die Seeds unterscheiden sich, und wenige Laufbahnen, die am selben Auftrag immer wieder scheitern, treiben die Zahl. Für Vergleiche taugt deshalb der Anteil der verlorenen Laufbahnen mit `end`.

## Todesursache der Nahkämpfer: Geister

Die Ursache, die [05](05_WIRTSCHAFT.md) für diese Reihen offen ließ, ist gefunden.
- In `e7_rise` fallen 174 von 237 Toden gegen Geister, vor allem gegen „water shade“: Krieger in 84 von 145 Versuchen, Schurke in 86 von 172, Magier in 1 von 71.
- In den vollen Laufbahnen (`e6_adventure`, nachgerechnet) sterben die Krieger ausschließlich an Geistern (51 Tode, davon 35 gegen „gale spirit“). Die Schurken sterben dort vor allem an Borkenläufern (24 von 34).

Der Geist (`spirit`) greift magisch aus Entfernung MEDIUM an (ATK 14), hat 40 HP, DEF 0 und MDEF 5. Seine Treffer gehen gegen die MDEF. Der Krieger hat DEF 9 bis 12, aber nur MDEF 3, der Schurke MDEF 4, der Magier MDEF 5 bis 6.

`e7_spirit`, Startausrüstung, Profil `natürlich`, Gegner eröffnen. Angegeben sind Siege und Tode von 24 sowie die verbrauchten HP der Sieger (Median):

| Klasse | Level | 1 Geist | 1 Eber | 2 Geister | 2 Eber | 2 Goblins |
|---|---|---|---|---|---|---|
| Krieger | 5 | 24 / 0 · 90 HP | 24 / 0 · 35 HP | **0 / 21** | 24 / 0 · 73 HP | 24 / 0 · 73 HP |
| Krieger | 10 | 24 / 0 · 119 HP | 24 / 0 · 85 HP | **0 / 24** | 24 / 0 · 126 HP | 24 / 0 · 129 HP |
| Magier | 5 | 24 / 0 · 42 HP | 24 / 0 · 16 HP | 20 / 4 · 123 HP | 24 / 0 · 48 HP | 24 / 0 · 48 HP |
| Magier | 10 | 24 / 0 · 73 HP | 24 / 0 · 26 HP | **0 / 24** | 24 / 0 · 78 HP | 24 / 0 · 109 HP |
| Schurke | 5 | 24 / 0 · 66 HP | 24 / 0 · 48 HP | 24 / 0 · 87 HP | 24 / 0 · 64 HP | 24 / 0 · 64 HP |
| Schurke | 10 | 24 / 0 · 114 HP | 24 / 0 · 104 HP | 24 / 0 · 153 HP | 24 / 0 · 157 HP | 24 / 0 · 157 HP |

- Ein Geist kostet den Magier das 2,6- bis 2,8-Fache der HP eines Ebers gleichen Levels, den Krieger auf L5 das 2,6-Fache, auf L10 das 1,4-Fache.
- Zwei Geister töten den Krieger auf L5 und L10 und den Magier auf L10 fast immer.
- Zwei Eber oder Goblins gleichen Levels gewinnt jede Klasse.
- Der Schurke hält zwei Geister im Einzelkampf aus. In den Laufbahnen stirbt er trotzdem häufig an ihnen, dort mit bis zu drei Geistern im Levelfenster des Vertrags. Warum er im Einzelkampf besser abschneidet, ist nicht untersucht.
- Dass der Magier auf L10 gegen zwei Geister immer stirbt, auf L5 nur viermal, ist ebenfalls nicht untersucht. Die Laufbahnen zeigen das nicht: Dort stirbt der Magier mit gekaufter Waffe selten an Geistern.

## Korrektur am Labor und eine Beobachtung am Produkt

**Korrektur:**
- In der Abenteuerschleife zählten Aufträge vom Laborbrett ihre Situationskennzeichen nicht (`job0` für alle). Gegnerrefs wiederholten sich deshalb über Aufträge hinweg.
- Das führte zu 2 Fehlern in 336 Läufen der ersten Rechnung. Jetzt zählt jeder Laborauftrag sein eigenes Kennzeichen.
- `e6_adventure` ist auf `7d8e92ce` nachgerechnet: 0 Fehler, 0 Verletzungen. Gold, Tage, Eingaben und Tode weichen je Strategie um höchstens 2 % von [07](07_ABENTEUER.md) ab.

**Beobachtung am Produkt:**
- Auslöser war ein `creature.new` mit `more: true` und Anzahl 1 unter einer Ref, die vier frühere Gruppen am selben Ort schon trugen.
- Die Welt nummeriert die Ref des Neuankömmlings so lange weiter, bis sie kein abwesendes oder totes Wesen mehr nennt. Hier endete das auf der Ref der zwei anwesenden Wölfe.
- Der Neuankömmling wurde als diese gelesen: kein Ereignis, keine Ablehnung, keine Korrektur.
- Patch 7.2B schließt das für nummerierte Neuankömmlinge aus (`takenRef`), für einen einzelnen nicht (`absentRef`; `src/v4/world.js`, Abschnitt `creature.new`).
- Im Spiel ist das nur bei wiederverwendeten Refs zu erwarten. Es ist ein Randfall zur Prüfung, kein bestätigter Fehler.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e7_rise.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e7_risk.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e7_spirit.json --workers auto
```

Neu in `adventure.run`:
- **Reihen:**
  - Name je Reihe (`label`).
  - Zusammenfassung je Reihe und je Klasse.
  - Gepaarter Vergleich mit `reference: {label}`: Tage und Eingaben als Differenz, Anteil schneller, Tode, McNemar für „Rang E erreicht“.
  - Tode nach Klasse, Ort und Gegner.
- **Zeile:** Engine-Preis der getragenen Ausrüstung, Rang je Platz, restliche Tränke.

**Werkzeugtest `adventure.test.mjs`: 6/6 grün.** Neu ist Test 6: Reihen auf gleichem Seed, Zusammenfassung je Reihe und Klasse, Paarung, Preis der gekauften Ausrüstung.

**Gesamttest aller Laborwerkzeuge: 44/44. Kreuzprobe: 25 von 25 Zellen bestanden.**

## Grenzen

- Die Stichproben sind klein (16 Seeds je Zelle). Die Tode mit Rücksprung streuen stark.
- Wie viele Tiere eine Jagd hat und welches Level sie im Fenster tragen, wählt das Labor (1 bis 3). Mehr Tiere je Kampf heißt mehr Tote.
- Waffe gegen Rüstung bei gleichem Gold ist weiter nicht verglichen ([06](06_PROGRESSION.md)). Auf F kauft nur der Krieger Rüstung.
- Die Fluchtregel ist weiter eine Laborheuristik.
- Die Master-Variante des Marktes wirkt erst ab Rang E ([05](05_WIRTSCHAFT.md)) und ist in diesen Reihen nicht enthalten.

## Nächster Schritt

Der Abschlussbericht [09](09_ABSCHLUSSBERICHT.md) fasst Funktionsumfang, Grenzen, Bedienung und Empfehlungen für die erste Balancingrunde zur GPT-Gegenreview zusammen.
