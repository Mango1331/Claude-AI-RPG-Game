# 03 · Etappe 2: Kampfsimulation

Stand 18.12.2026 · Commit `d28ee9b0` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim/tactics) · Grundlage: [Tactical-Fachplan](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md) (E1) · **Werkzeug, keine Produktfreigabe**

## Funktionsumfang

`fight(abenteurer, situation, {path, policy, behaviour})` trägt eine Kampfsituation auf dem echten Engine-Zustand des Abenteurers aus. Der Abenteurer kommt aus Etappe 1 (Klasse, Level, Attribute, Ausrüstung, Fähigkeiten, Tränke, Gefährten).

**Eingaben:**
- Gegner: Monster, Elite und Boss über die Anker des Contents, Personen über NPC-Vorlagen, gemischte Gruppen.
- Abstand zu Beginn und wer eröffnet.
- Gegnerverhalten.

**Ergebnis:**
- Ausgang: Sieg, Tod oder Flucht.
- Runden und Spielminuten.
- HP, MP und STA danach, verbrauchte Tränke und Pfeile.
- XP und Gruppenanteile, wie `endEncounterEvents` sie bucht (mit Levelaufstieg und PP).
- Beute, wie `lootEvents` sie bucht.

Nichts wird aufgefüllt.

| Baustein | Umsetzung |
|---|---|
| Spielzugpfad | Jede Aktion läuft über `playerTurn` mit dem HUD-Intent. Die Engine erledigt Eröffnung, Initiative, Gefährten, Gruppenbeitritte, alle Gegner- und Gefährtenzüge, Buchung, XP und Beute. Die Kampfdauer bucht das Labor wie die Runtime (`combatClock`). |
| Kernpfad | `initEncounter` → `runCombat` auf einer Kopie, etwa 2,5-mal so schnell. Die Eröffnungen folgen denselben Regeln wie im Spielzugpfad. `fork()` liefert Vorausschau-Kopien mit neuen Würfeln. Der Kernpfad ändert den Abenteurer nicht. |
| Entscheidungen | `anfänger`: L0 mit Fehlgriffen. Übrige Profile: heuristisch auf L1, `erfahren` auf L2 mit Prüfung über Kopien. Die Risikowerte kommen aus dem Profil (Trank, Flucht). Abgelehnte Aktionen werden bis zu dreimal neu gewählt, dann greift ein HUD-konformer Ersatz. Die Spur trennt Entscheidung, gebuchte Aktion und Ersatz. |
| Gegnerverhalten | Produkt: Gegner kämpfen die Lage, wie sie ist. Flucht oder Aufgabe kommen nur aus der Erzählung. **Laborvarianten** `morale` und `surrender` buchen dafür `combat.intent`, also den Kanal der Erzählung. Jedes Ergebnis nennt sein Overlay und ist ohne `product` als `lab` markiert. |
| Begegnungsketten | Mehrere Kämpfe auf einem Abenteurer. Ressourcen und Gegenstände laufen weiter. Eine Rast erfolgt nur nach Profil (`restBelow`) und wird als Zeit plus `recoveryEvents` der Engine gebucht. |
| Kreuzprobe | Kern- gegen Spielzugpfad auf gleichem Zustand und gleichen Würfeln, je Kategorie. Benannte Abweichung: Beute bucht nur der Spielzugpfad. |
| Runner-Aufgaben | `tactics.fight`, `tactics.chain`, `tactics.crosscheck`. Gepaarte Varianten mit McNemar. |
| Export | `econ_combat.json` im Schema `avereth-econ-combat-v1`, nur Produktzellen des Spielzugpfads. Varianten, Overlays und Kernpfad landen getrennt in `econ_combat_lab.json`. Das Wirtschaftslabor liest die Datei (geprüft: „Kampfdaten: measured+provisional“). |

## Kreuzprobe

Umfang: 5 Kategorien × 5 Profile × 12 Seeds (300 Läufe zu je 2–3 Fällen auf beiden Pfaden), 3,7 s. Ergebnis: **alle Kategorien bestehen**. Kernpfad-Ergebnisse sind damit für Eröffnung, Gruppen (Mischgruppen, Gefährten, Personen), Gegenstände (Tränke, Bogen), Ressourcen (MP, STA, Schutz) und XP (Elite, Levelabstand) verwendbar.

Auf dem Weg dahin zeigten sich sechs Abweichungen. Alle gingen auf Produktregeln zurück, die das Labor zunächst nicht nachbildete. Keine war ein Engine-Fehler.

| Abweichung | Produktregel | Umsetzung im Labor |
|---|---|---|
| Ein Bandit, auf den ein Flächenangriff zielt, bleibt Unbeteiligter. | Eine Person ist nur mit Szenenmarke `threat` Teil des feindlichen Feldes (`sideOf`, `tacticalHere`). | Feindliche Personen werden mit `scene.tactical` als Bedrohung markiert, wie Straße und Erzählung es tun. |
| Vor dem Kampf öffnet „näher gehen“ den Kernkampf. | Vor einem Kampf öffnet nur ein Angriff oder `engage`. Schritt, Halten, Schutz und Trank sind Erzählbefehle. | Der Kernpfad lehnt sie ebenso ab. |
| Würfelversatz nach abgelehnten Eingaben. | `playerTurn` zieht auch bei abgelehnter Erklärung einen Würfel. | Abgelehnte Züge werden nicht übernommen (das HUD lehnt vor dem Senden ab). Beide Pfade buchen dabei nichts. |
| Angriff außer Reichweite mit Schritt. | `approachBeforeFight`: Der Schritt eröffnet den Kampf, der Angriff entfällt. | Im Kernpfad nachgebildet. |
| Andere Initiative. | Die Engine würfelt in Teilnehmerreihenfolge, das Ziel zuerst. | Der Kernpfad übernimmt diese Reihenfolge. |
| Gegner eröffnet: andere Lage bei der ersten Wahl. | Der Kampf beginnt mit der ersten Erklärung des Spielers, auch wenn sie abgelehnt wird. | Der Kernpfad hält die Eröffnung bis dahin offen. |

**Nachtrag Etappe 5 (Commit `8efc87aa`): Fehler im Spielzugpfad des Labors bei Gegnereröffnung.**
- Im Produkt verpflichtet sich jeder Angreifer einzeln (`delta.js`: ein `combat.pending` je Individuum, das die Erzählung im Kampf nennt).
- Der Spielzugpfad des Labors buchte nur den ersten Gegner. Bei einer Gruppe griff deshalb nur ein Gegner an, bis der Spieler selbst eröffnete.
- Die Kreuzprobe fand das nicht, weil ihre Eröffnungsfälle nur einen Gegner hatten. Neuer Fall `group-opens`: Magier L3 gegen drei Wölfe L4, die Gegner eröffnen. Mit dem alten Pfad stimmen nur 12 von 16 Läufen je Profil überein, die Kategorie fällt durch. Korrigiert stimmen alle 16 überein.
- Betroffen waren Reisehalte (Etappe 3) und Auftragskämpfe (Etappe 4); beide Reihen sind nachgerechnet ([04](04_REISE.md), [05](05_WIRTSCHAFT.md)). Die F/E-Baseline unten eröffnet der Spieler und ist nicht betroffen.

**Rückkehrende Gegner.** Hat er eine lebende Gruppe an einem Ort zurückgelassen und zeigt die Erzählung dort wieder diese Art, bringt das Produkt dieselben Tiere verletzt zurück (`world.js`, Patch 5). Neu sind nur die übrigen. Der Spawn zählt solche Rückkehrer jetzt mit, setzt sie nicht neu auf und vermerkt sie (`returned`, `spawn_notes`). Vorher brach ein solcher Fall mit `spawn goblin: 2/3` ab (1 von 168 Laufbahnen).

## Funktionsnachweis: kleine F/E-Baseline

Lauf: 3 Klassen × Level 5 und 15 × 2 Gegner aus drei Arten × Abstand ±0 und +2. Profil `natürlich`, Spielzugpfad, Produkt-Content, 10 Seeds je Zelle. 360 Kämpfe in 1,7 s (4 Worker).

Je Zelle: Sieg / Tod / Flucht in %. Bei n = 10 reicht das 95-%-Intervall bis etwa ±30 Prozentpunkte. Die Tabelle ist ein Funktionsnachweis, keine Balancingaussage.

| Klasse · Level | Wolf ±0 | Wolf +2 | Eber ±0 | Eber +2 | Bandit ±0 | Bandit +2 |
|---|---|---|---|---|---|---|
| Krieger L5 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 40 / 20 / 40 | 0 / 90 / 10 | 0 / 100 / 0 |
| Krieger L15 | 100 / 0 / 0 | 100 / 0 / 0 | 40 / 20 / 40 | 0 / 10 / 90 | 0 / 90 / 10 | 0 / 90 / 10 |
| Magier L5 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 0 / 90 / 10 | 0 / 100 / 0 |
| Magier L15 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 40 / 60 / 0 | 10 / 90 / 0 |
| Schurke L5 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 0 / 40 / 60 | 0 / 100 / 0 | 0 / 100 / 0 |
| Schurke L15 | 100 / 0 / 0 | 100 / 0 / 0 | 100 / 0 / 0 | 0 / 40 / 60 | 0 / 100 / 0 | 0 / 100 / 0 |

Stand nach der Fluchtregel aus Etappe 3 (Commit `5ef916bd`, siehe [04](04_REISE.md)): Verlorene Rennen enden öfter in Flucht statt Tod.

### Varianten

Lauf: Krieger L6 gegen 2 Eber +2, 16 Seeds je Zelle, gepaart. Spielzug- und Kernpfad liefern auf gleichen Seeds identische Ergebnisse.

| Variante | Siege (Produkt → Variante) | McNemar p | Ausgang |
|---|---|---|---|
| HP je VIT × 1,5 (Spielerseite) | 4/16 → 16/16 | < 0,001 | Variante wirkt wie erwartet. |
| Monster-HP × 1,25 (Gegnerseite) | 4/16 → 0/16 | 0,13 | Tod 75 % → 38 %, Flucht 0 % → 63 %. Das Profil flieht, statt zu sterben. |
| Overlay `morale` | 25 % → 31 % Siege | ungepaart | Der Overlay wirkt sichtbar: Gegner fliehen bzw. ergeben sich, beide Pfade gleich. |

### Ketten

Lauf: Schurke L5, vier Kämpfe gegen 2 Wölfe, 8 Seeds.

| Profil | Rast | Spielzeit der Kette |
|---|---|---|
| `natürlich` | nach dem dritten Kampf 5 h | 304 min |
| `vorsichtig` | 5 h | 304 min |
| `draufgänger` | keine | 4 min |

Ohne Rast läuft die Kette mit den HP weiter, die der letzte Kampf übrig ließ. Das Journal weist die Zeit getrennt nach Kampf und Rast aus. Levelaufstiege aus Kampf-XP finden innerhalb der Kette statt.

## Beobachtungen für die erste Balancingrunde

Diese Punkte sind keine Balancingentscheidungen. Sie sind zu prüfen.

1. **Personen gegen Monster gleichen Levels.** Ein Bandit L5 trifft mit seiner Vorlagenfähigkeit (`guarded cut`) für etwa 40 Schaden, ein Eber L5 für etwa 13. Zwei Banditen auf gleichem Level töten auf F und E fast jede Startklasse. Zu prüfen ist die Stärke der NPC-Vorlagen gegenüber den Monsterankern.
2. **Steile Kanten.** Zwei Eber bei +2 trennen scharf: Der Magier gewinnt immer, der Schurke nie (60 % Flucht). Wölfe trennen in keiner Zelle.
3. **Overlay und Zielwahl.** Mit `morale` verfolgt die Heuristik fliehende Gegner mit wenig HP. Das ist eine Grenze der Laborpolicy, keine Produktaussage.
4. **Würfel bei abgelehnten Erklärungen.** `playerTurn` verbraucht auch dann einen Würfel. Das ist harmlos, aber eine abgelehnte Eingabe verschiebt alle folgenden Würfe.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e2_crosscheck.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e2_fight_baseline.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e2_variants.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e2_chain.json
```

```bash
node tools/sim/cli.mjs test
```

Die Fallschlüssel und Dateien beschreibt `tools/sim/README.md` (Abschnitt „Kampf“).

**Werkzeugtest `tactics.test.mjs`: 6/6 grün in 1,2 s.**
- Kreuzprobe für zwei Profile.
- Fork ohne Seed reproduziert; Fork mit Seed lässt die echten Würfel unberührt.
- Zwei Kämpfe sind bytegleich, Journal-Summen stimmen.
- Ketten ohne Auffüllen; Rast als gebuchte Zeit.
- Overlays markiert.
- Runner mit gepaarten Pfaden; Export vom Wirtschaftslabor gelesen.

**Gesamttest aller Laborwerkzeuge: 20/20.** Laufzeit: Spielzugpfad etwa 15 ms je Kampf, Kernpfad etwa 6 ms.

## Grenzen

- Das Einlesen von Ausrüstungsständen aus dem Wirtschaftslabor (`avereth-econ-loadout-v1`) folgt mit Etappe 4 (Einkauf auf dem Zustand). Bis dahin beschreibt die Fallangabe die Ausrüstung.
- Ketten laufen nur auf dem Spielzugpfad, denn nur er bucht.
- Gegnerverhalten: Nur der Erzählkanal (`combat.intent`) wird belegt. Keine neuen Gegnerfähigkeiten.
- Gelände und Deckung kommen nur über Abstandsband und Engine-Regeln hinein, kein eigenes Geländemodell.
- Gefährten treten nur über die Abenteurerangabe hinzu, Anwerben ist nicht abgebildet.
- Die Stichproben dieser Etappe sind klein und dienen dem Funktionsnachweis.

## Nächster Schritt

Etappe 3 (Reise): Atlasrouten auf dem gemeinsamen Zustand mit Zeit, Gefahren, Regeneration, Rast, Fristen, Umkehr und Abbruch. Ein PULSE-Halt ruft `fight()` auf.
