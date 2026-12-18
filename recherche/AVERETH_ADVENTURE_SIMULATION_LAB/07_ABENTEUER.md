# 07 · Etappe 6: Die gemeinsame Abenteuerschleife

Stand 18.12.2026 · Commit `4b5db15e` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim/adventure) · **Werkzeug, keine Produktfreigabe**

## Funktionsumfang

`adventure(abenteurer, model, {strategy, home, build, deathPolicy, maxContracts, stopLevel, fallback})` ordnet die Module der Etappen 2 bis 5 zu einer Schleife auf einem Zustand:

**Auftrag → Einkauf → Reise → Kampf oder Rückzug → Ressourcen und Erholung → Belohnung → Aufstieg → von vorn.**

Nach jedem Schritt prüft das Labor den Zustand. Eine Verletzung wird mit dem Schritt gemeldet, nie repariert.

| Schritt | Engine-Funktion (Produktweg) | Laboranteil |
|---|---|---|
| Auftrag | Gilde des Produkts: Halle der Stadt aus dem Content, Registrierung über `guild.register` und die Zahlkarte (`nativePay`), Tagesbrett über `boardFor` → `engineBoard` → `postBoard`, Annahme `quest.accept` | Wahl unter den Aushängen: eine Weltjagd (DEFEAT mit Jagdgebiet), deren Levelfenster dem Arbeitswunsch der Strategie am nächsten liegt, dann der höhere Lohn. Weg zur Halle 10 Minuten (`hall-walk`). |
| Einkauf und Nacht | `town()` aus Etappe 4: Beuteverkauf, Tränke und Ausrüstung über den HUD-Weg, Herberge, Erholung | wie Etappe 4 |
| Reise | `journey()` mit PULSE, Halten und Straßenkämpfen | – |
| Kampf oder Rückzug | `fight()` auf dem Spielzugpfad; die Tötungen zählt die Engine (`defeatTally`) | Gruppen der Vertragsart (Art auf ihrem Körperbau, Level im Fenster, 1 bis 3 je Kampf; `hunt-groups`), bis die Engine genug Tötungen zählt; Rückzugsregeln des Profils |
| Ressourcen und Erholung | Tränke im Kampf, `recoveryEvents` bei Rast und Nacht | – |
| Belohnung | `quest.turn_in` (`completeContract`: Lohn, Quest-XP, Anteile der Gefährten, Anrechnung) | Nicht geschafft: ein zweiter Versuch, dann `quest.abandon`. |
| Aufstieg | `develop()` aus Etappe 5; `guild.promote`, sobald `promotion()` es erlaubt | – |
| Tod | – | `reload` setzt auf den Stand vor dem ganzen Zyklus zurück, `end` beendet den Lauf. |

**Spielbare Aufträge:** Das Brett der Engine hängt zehn Arten von Aufträgen aus. Ohne Erzählung spielbar sind die Weltjagden: Gegner einer Art in einem Jagdgebiet töten. Die übrigen Arten verlangen erzählte Handlungen, etwa ein Wesen lebend bringen, etwas bergen oder vertreiben. Sie bleiben hängen und werden gezählt. Findet er keine passende Jagd, wartet er einen Tag auf das nächste Brett. Danach gibt das Brett des Wirtschaftslabors die Arbeit (`fallback: 'lab'`, markiert).

**Zustandsprüfungen nach jedem Schritt:**
- Die Börse ist Startgold plus gebuchte Münzbewegungen und nie unter 0.
- Jeder Auftrag ist höchstens einmal abgeschlossen; je Referenz gibt es höchstens eine Gutschrift. Das Journal lehnt eine zweite Buchung unter derselben Referenz ab.
- HP, MP und STA liegen in ihren Grenzen, die XP im Band des Levels, die freien Punkte nicht unter 0.
- Zwischen den Schritten ist kein Kampf offen.
- Gegenstände haben ganze, nicht negative Mengen und einen bekannten Halter.
- Das Journal führt eine Zeile je Ereignis.

## Funktionsnachweis

**Reihe `e6_adventure`:** 5 Strategien × 3 Klassen × 8 Seeds, ab Level 1 in Glassmere, bis 20 Aufträge oder Level 29, Rücksprung. 120 Laufbahnen in 49 s, **keine Fehler, keine Zustandsverletzung**. Eine Wiederholung ist bytegleich.

| Strategie | Level (Median) | Gold am Ende | Spieltage | Eingaben | Tode | Gildenaufträge (abgegeben) | Laborbrett | Gildenanteil | Wartetage (Median) | befördert | erste Beförderung bei Level |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `sofortkaeufer` | 29 | 4472 | 15,0 | 240 | 39 | 341 (303) | 78 | 81 % | 7 | 22 von 24 | 15,5 |
| `vorsichtig` | 29 | 4390 | 15,4 | 254 | 2 | 319 (313) | 104 | 75 % | 7 | 24 von 24 | 16 |
| `draufgaenger` | 29 | 4446 | 14,4 | 252 | 53 | 339 (291) | 73 | 82 % | 5,5 | 22 von 24 | 16 |
| `gruppe1` | 21,5 | 2297 | 17,2 | 258 | 0 | 348 (347) | 132 | 72 % | 10 | 24 von 24 | 15 |
| `gruppe2` | 16 | 1112 | 17,1 | 246 | 0 | 348 (348) | 132 | 72 % | 11,5 | 19 von 24 | 15 |

„Gildenaufträge“ zählt die angetretenen, auch zurückgesetzte nach einem Tod; „abgegeben“ die bezahlten.

**Allein (120 Laufbahnen):**
- Im Median 18 Aufträge in 14,7 Spieltagen, davon 14 von der Gilde und 3 vom Laborbrett. Level 15 erreicht er nach knapp 6 Spieltagen.
- Gold: 90 % der Einnahmen stammen aus Auftragslöhnen (Gilde und Laborbrett), der Rest aus dem Beuteverkauf. XP: 54 % aus Aufträgen, 46 % aus Kämpfen.
- Gildenlohn je Auftrag im Median 175 Gold, höchstens 475.
- Tode: Krieger 51, Schurke 34, Magier 9.
- Gildenrang am Ende: 105 Proven, 9 Novice, 6 Veteran. Die erste Beförderung kommt mit Level 15 bis 16, wenn der Machtrang E erreicht ist.

**Das Brett der Engine:** 9030 Aushänge in allen Läufen.

| Art | Anteil |
|---|---|
| Weltjagd (DEFEAT) | 30 % |
| BRING (lebend hinbringen) | 21 % |
| CLEAR (Dungeonebene räumen) | 9 % |
| DRIVE (vertreiben) | 8 % |
| FREE+KEEP, SUPPLY, REACH+RECOVER, REACH+KEEP | je 6 bis 7 % |
| DISABLE, TARGET | 5 und 4 % |

Die Mitte des Levelfensters der gewählten Jagden lag im Median 2 Level unter seinem eigenen Level, bei 10 % der Jagden 11 Level darunter, bei 10 % 3 darüber.

**Gegen die Laufbahn aus Etappe 4** (gleiche Strategien, Laborbrett): Allein ähnlich in Level, Gold und Eingaben, die Gilde zahlt etwas mehr (Gold am Ende 4390 bis 4472 gegen 3923 bis 4072). Gruppen kommen auf dem Gildenweg langsamer voran: Level 21,5 und 16 gegen 28 und 20.

## Befunde für die Balancingrunde

1. **Nur 30 % des Bretts sind ohne Erzählung spielbar.**
   - Die übrigen Arten verlangen erzählte Handlungen. Im Spiel liefert sie die Erzählung, im Labor nicht.
   - Die Schleife wartet deshalb im Median 5,5 bis 11,5 Tage je Laufbahn auf passende Jagden und greift in 18 bis 28 % der Aufträge auf das Laborbrett zurück.
   - Für die Balancingrunde heißt das: Tempo und Gold des Labors gelten für ein Spiel, das fast nur jagt.
2. **Das Novizenbrett bietet weit gestreute Level.**
   - Schon auf Level 2 hängen Jagden mit Fenster 12 bis 14 aus.
   - Später sind viele Jagden weit unter seinem Level: Das Brett folgt dem Gildenrang, nicht dem Machtrang.
3. **Beförderung folgt dem Machtrang.** Proven verlangt fünf volle Novice-Aufträge und Machtrang E (`rank_power`). Die fünf Aufträge sind früh erfüllt; die erste Beförderung kommt im Median mit Level 15 bis 16, gleich nach dem Rangwechsel F → E. Veteran verlangt Machtrang D, also Level 30.
4. **Risiko wie in Etappe 4.** Ohne Vorsicht sterben Krieger und Schurke am häufigsten, Gruppen gar nicht (0 Tode in 48 Laufbahnen).
5. **Gruppen teilen den Gildenlohn.** Mit einem Gefährten endet die Laufbahn bei Level 21,5 und 2297 Gold, mit zweien bei Level 16 und 1112 Gold, nach gleich vielen Aufträgen.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e6_adventure.json --workers auto
```

```bash
node --test tools/sim/adventure/adventure.test.mjs
```

Fallschlüssel siehe `tools/sim/README.md`, Abschnitt „Abenteuer“.

**Werkzeugtest `adventure.test.mjs`: 5/5 grün.**
- Gildenweg: Registrierung und Gebühr einmal, Tagesbrett einmal am Tag, die Engine zählt die Jagd, ein Lohn, eine zweite Abgabe abgelehnt und ohne Buchung.
- Die Prüfungen finden eine Börse, die außerhalb des Journals geändert wurde; das Journal lehnt eine zweite Buchung unter derselben Referenz ab.
- Eine Schleife läuft ohne Zustandsverletzung; jeder Lohn einmal.
- Ein Tod setzt den ganzen Zyklus zurück: Auftrag, Einkäufe, Kämpfe und XP.
- Runner: bytegleiche Wiederholung.

**Gesamttest aller Laborwerkzeuge: 43/43. Kreuzprobe: 25 von 25 Zellen bestanden.**

## Grenzen

- **Auftragsarten:** Gespielt werden nur Weltjagden. Lebend bringen, Bergen, Vertreiben, Dungeonebenen und ihre Köpfe brauchen erzählte Handlungen oder einen lebenden Dungeon. Sie bleiben ausgehängt.
- **Jagdgruppen:** Wie viele Tiere einer Art zusammen auftreten, sagt im Produkt die Erzählung. Das Labor zieht 1 bis 3 im Levelfenster des Vertrags.
- **Laborbrett als Rückfall:** Ein Teil der Aufträge kommt weiter aus der Familientabelle des Wirtschaftslabors. Diese Aufträge sind markiert und werden wie in Etappe 4 abgerechnet.
- **Eine Heimatstadt:** Er arbeitet von Glassmere aus und wechselt die Halle nicht.

## Nächster Schritt

Etappe 7: kleine Reihen und der kompakte Abschlussbericht für die GPT-Gegenreview.
- F→E-Aufstieg;
- Klassen;
- allein gegen ein bis zwei Gefährten;
- vorsichtig gegen riskant;
- Kaufstrategien.
