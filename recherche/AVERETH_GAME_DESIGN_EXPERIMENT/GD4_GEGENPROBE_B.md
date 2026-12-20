# GD4 · Die Fährte kann warten

**B anpassen.** „Ich jage hier noch einmal gewöhnliche Beute“ ließ die besondere Fährte in 38/38 Fällen offen. Diese Sicherheit sollte beim ersten Angebot erkennbar sein. Gerade bei späten E-Gegnern ist die nächste gewöhnliche Jagd nach einem knappen Elitesieg selbst eine riskante Entscheidung. Die Fährte sollte weder eine Jagdkette automatisch fortsetzen noch eine höhere XP-Ausbeute versprechen.

## Wer kommt überhaupt zur Wahl?

Das [Hauptlabor](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/hunt) wählt je Ort die ersten acht passenden Kampagnenseeds und verlangt einen Sieg über die erste Beute. Seine 159 Vergleichspaare sind bedingte Beobachtungen. In 124 gewinnen sowohl Normal- als auch Elitejäger. In 18 davon liefert die Elite weniger XP. In 32 Paaren gelingt allein die normale Jagd, in drei allein die Elitejagd.

Auch die gewöhnliche Suche nach *stärkerer* Beute ist kein Versprechen. Bei gleicher Gruppengröße ist die Summe der Stufen in 82/159 Paaren höher und in 37 niedriger. In Clovermeet, Seed 23, Schild, stehen L3 und 180 XP bei normaler Suche gegen L1 und 60 XP bei stärkerer. A0 zieht dafür zwei andere Werte und nimmt das Maximum (`src/v4/quarry.js`, `findIndividual`).

## Ich nehme beide, aber in welcher Reihenfolge?

Je Ort die **letzten zwei** passenden Seeds aus 1–1.024 mit allen vier Stilen. Zwei Dolchfiguren sterben bereits auf der ersten Jagd in Pale Wicks. Fünf weitere Schildkontrollen auf Seed 1024 gewinnen am jeweiligen Ort und bekommen erwartungsgemäß keine Fährte. Der Versuch übernimmt B-Hilfen, Einstiegsstufe, gesetzte Suchtreffer und Kampftaktik. Ab der ersten erkannten Spur einmal 600 Minuten rasten, neu laden und beide Reihenfolgen ohne weitere Rast versuchen. Alle Endstände erneut laden. Zusammen 45 erste und 145 Folgekämpfe.

| Ort | Angebote | Normal zuerst gewonnen | Elite zuerst gewonnen | Beide gewonnen, normal zuerst / Elite zuerst |
|---|---:|---:|---:|---:|
| F1 Clovermeet | 8 | 8 | 8 | 8 / 8 |
| F2 Pale Wicks | 6 | 6 | 6 | 6 / 6 |
| E1 Crownless Horns | 8 | 8 | 8 | 8 / 8 |
| E2 Bleak Halo | 8 | 8 | 6 | 2 / 2 |
| E2 The Outer Shell | 8 | 8 | 3 | 0 / 0 |

Exakt dieselben 24 Paare gelingen in beiden Reihenfolgen. Schild erreicht 6/10, Dolch 4/8, Bogen 8/10 und Stab 6/10. Nur die beiden Bogenschützen in Bleak Halo schaffen in E2 beide Kämpfe. Von neun E2-Elitesiegern sterben sieben bei der anschließenden Normaljagd. Beispielsweise bleiben dem Schild bei Seed 1023 nach dem weißen Bären 9,8 % HP. Der Spieler hat einen guten Grund, nach diesem Fang heimzukehren.

In 27 von 31 vergleichbaren Fällen ändert sich durch die Reihenfolge auch die gewöhnliche Gruppe nach Stufe, Typ oder Variante. Die 24 beidseitig abgeschlossenen Paare stimmen bei den Namen besonderer Elitebeute überein, einschließlich leerer Listen. Die Stichprobe prüft ganze Folgen und trägt keine isolierte Erklärung durch Rest-HP, keinen Klassensieger und keine Häufigkeit für freies Spiel.

## Wessen Entscheidung ist es?

In [523947cb](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/523947cb2b2b2e307f3ba9425a7bce6534b672c6) hatten beide Wege dieselbe Suchzeile. Ein direkter Test von `contact` mit der belegten Fuchsspur (Seed 2, Schild) lieferte sogar bei der Zeichenfolge `'false'` oder fremder Referenz das Elitetier. Nach [Korrektur](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0b46e7692b32d31e4a0471a9af5b671144223655) unterscheiden sich alle 38 Suchzeilen. Fünf ungültige Kombinationen von Typ, Ziel und Wahl erzeugen zusammen null Ereignisse. Nur die passend gebundene Folgeentscheidung erzeugt das Tier. Die erfolgreiche lokale Suche bleibt eine Voraussetzung des Aufrufers. Diese Gegenprobe prüft keine freie Sprache oder Oberfläche.

[Prüfskript und Einzelwerte](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/audit_b) unter Node 24.22.1 ab `avereth-engine/`. Die erste JSON-Zeile enthält Summen und Kontrollen. In den Folgezeilen bedeutet N gewöhnliche Jagd, E Elite.

```sh
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/audit_b/run.mjs | cmp - tools/gd/bench/audit_b/rows.jsonl
```
