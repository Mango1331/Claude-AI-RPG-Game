# 09 · Abschlussbericht zur GPT-Gegenreview

Stand 18.12.2026 · Werkzeug `3051499f` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim) · Grundlage A0 .311 `5beeb9e7`, Engine `4.3.0-c.6.6.311` · **Werkzeug, keine Produktfreigabe**

> **Nachtrag vom 18.12.2026** · [Unabhängige GPT-Gegenreview mit Korrekturplan](10_GPT_GEGENREVIEW.md). Die 174 Geistertode betreffen zwölf Laufbahnen, davon 164 Todesfälle in acht Läufen am Rücksprunglimit. Die Auswertung nach Ersttod und Levelabstand sowie die Grenzen der Varianten- und Gruppenvergleiche vor einer Balancingentscheidung berücksichtigen. Der ursprüngliche Bericht folgt unverändert.

## Ergebnis in Kürze

- **Eine gemeinsame Simulationsengine** unter `avereth-engine/tools/sim/` führt Kampf, Reise, Wirtschaft, Klassen und Progression auf einem echten Engine-Zustand zusammen. Jedes Modul läuft einzeln, alle zusammen laufen in einer Abenteuerschleife.
- **Rechnen tut die Engine:** Schaden, XP, Lohn, Preise, Handel, Erholung, Reisezeit, Entwicklung, Gildenbrett und Beförderung kommen aus Engine-Funktionen. Das Labor trifft nur die Entscheidungen, die im Spiel Spieler oder Erzählung treffen, und kennzeichnet sie.
- **Zustand geprüft:** Nach jedem Schritt der Schleife prüft das Labor den Zustand. In 960 Laufbahnen der Etappen 6 und 7 gab es keine Doppelbuchung, keine Börsenabweichung und keine Verletzung. Läufe sind bytegleich wiederholbar.
- **Kein Produktcode geändert,** kein LLM, keine kostenpflichtigen Aufrufe.
- **Wichtigster neuer Befund:** Geister greifen magisch aus Entfernung an und sind auf F und E die häufigste Todesursache von Krieger und Schurke ([08](08_REIHEN.md)).

## Funktionsumfang

| Modul | leistet | Produktweg | Laboranteil | einzeln als Aufgabe | Kapitel |
|---|---|---|---|---|---|
| `core` | Abenteurer als Engine-Zustand, Buchungsjournal mit Rücksprung und Doppelbuchungssperre, Content-Varianten im Speicher, Seeds und benannte Ströme, fünf Profile, Runner mit Workern, Statistik | `startCampaign`, `fold`, Content-Laden | Profilwerte (vorläufig) | `core.character`, `core.rest` | [02](02_FUNDAMENT.md) |
| `tactics` | `fight(situation)` auf Spielzug- und Kernpfad, Kreuzprobe, Ketten, Overlays | `playerTurn`, `runCombat`, `applyWorld` für Gegner | Aufstellung der Gegner, Taktik-Heuristik je Profil, Fluchtregel | `tactics.fight`, `tactics.chain`, `tactics.crosscheck` | [03](03_KAMPF.md) |
| `travel` | `journey()`: Zeit, Erholung, PULSE, Halt, Kampf, Rast, Umkehr, Frist | `routes.js`, `travelTimeEvents`, `roadPulse` | Gegner am Gefahrenhalt (Tabelle) | `travel.journey` | [04](04_REISE.md) |
| `econ` | `career()`, `town()`: Handel über den HUD-Weg, Herberge, Lohn und Teilung, Tod und Rücksprung, Kaufstrategien; Schnellmodus | `hudTrade`, `coinMove`, `contractReward`, `splitPool`, `awardXp` | Händlerbesetzung, Laborbrett (Familientabelle), Kaufentscheidung | `econ.career`, `econ.fast` | [05](05_WIRTSCHAFT.md) |
| `progression` | `develop()`: Punkte, Entwicklungskette, Klassenevolution; Build- und Ward-Vergleich bei gleichem Budget | `withGrowth`, `development.accept/decline`, `priceOf` | Punkteschlüssel der Builds, Richtungswahl | `progression.build`, `progression.ward` | [06](06_PROGRESSION.md) |
| `adventure` | `adventure()`: Auftrag → Einkauf → Reise → Kampf oder Rückzug → Erholung → Belohnung → Aufstieg; Zustandsprüfungen; Reihen mit Paarung | Gilde: `guild.register`, `boardFor`, `quest.accept`, `defeatTally`, `quest.turn_in`, `guild.promote` | Wahl unter den Aushängen, Jagdgruppen, Laborbrett als Rückfall | `adventure.run` | [07](07_ABENTEUER.md), [08](08_REIHEN.md) |

**Durchsatz** (Worker, dieser Container):
- 120 volle Laufbahnen von Level 1 bis 29 in 48 s.
- 336 Laufbahnen bis Rang E in 48 s.
- 864 Einzelkämpfe in 3 s.

## Bedienung

```bash
git fetch origin experiment/adventure-simulation-lab
git worktree add ../asl origin/experiment/adventure-simulation-lab
```

Im Verzeichnis `avereth-engine` der Arbeitskopie:

```bash
node tools/sim/cli.mjs tasks
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e6_adventure.json --workers auto
```

```bash
node tools/sim/cli.mjs test
```

- **Konfigurationen** liegen unter `tools/sim/configs/` (`e1_…` bis `e7_…`, je Etappe). Eine neue Frage ist eine neue JSON-Datei: Standardwerte, Raster, Einzelfälle, Varianten, Wiederholungen, gepaarte Schlüssel.
- **Ausgabe:** `results.jsonl`, `summary.json`, `meta.json` (Engine-Version, Commit, Hashes, Variante), `REPORT.md`.
- **Alternative Werte** setzt man als Content-Variante im Speicher; das Produkt bleibt unverändert.
- **Übersicht und Fallschlüssel:** `tools/sim/README.md`.

**Testumfang:**
- Gesamttest 44/44: Fundament 5, Kampf 6, Reise 5 + 9, Wirtschaft 6, Progression 7, Abenteuer 6.
- Kreuzprobe Spielzug- gegen Kernpfad: 25 von 25 Zellen.
- Kein `test:release`, keine HUD-Matrix, keine ST-Smokes, keine OpenRouter-Tests.

## Grenzen

- **Erzählte Anteile fehlen.**
  - Gespielt werden nur Weltjagden (30 % der Aushänge). Bringen, Bergen, Vertreiben, Dungeonebenen und Passive aus gewürfelten Proben brauchen die Erzählung.
  - Händler, Herbergsangebote und Gegner am Gefahrenhalt sind Laborbesetzung.
  - Wie viele Tiere eine Jagd zählt, entscheidet das Labor (1 bis 3).
- **Laborentscheidungen statt Spieler:**
  - Die Taktik-Heuristik und die Fluchtregel sind Annahmen. Die Fluchtregel wägt die Fluchtchance gegen mehrere Nahkämpfer nicht.
  - Die Profilwerte sind vorläufig.
- **Nicht abgebildet:**
  - Lernen mit Lehrer, Buch oder Stein; Handbücher.
  - Anwerben von Gefährten.
  - Fahrpreise, Wasser- und Luftreisen.
  - Auftragsanfertigung und Auktionen (nur im Schnellmodus).
- **Offen:**
  - Waffe gegen Rüstung bei gleichem Gold.
  - Warum der Schurke im Einzelkampf zwei Geistern standhält.
  - Woher die Martial-Option des Magiers („Iron Mage“) ihren Beleg nimmt.
- **Stichproben:** Sie sind klein und dienen dem Funktionsnachweis. Tode mit Rücksprung streuen stark.

## Empfehlungen für die erste Balancingrunde

Zu prüfen, nicht beschlossen. Geordnet nach Wirkung auf den Spielverlauf.

| Nr. | Befund | Beleg | Vorschlag zur Prüfung |
|---|---|---|---|
| B1 | **Geister töten Nahkämpfer.** Der magische Fernangriff (ATK 14, MEDIUM) geht gegen die MDEF. Krieger MDEF 3 bei DEF 9 bis 12. Zwei Geister gleichen Levels töten den Krieger auf L5 und L10, den Magier auf L10. In den Laufbahnen 174 von 237 Toden bis Rang E. | [08](08_REIHEN.md) | MDEF der Nahkampfklassen und der Rüstung; Werte des Geister-Ankers; Anteil der Geisterjagden auf Novizenbrettern; Gruppengröße bei Geistern |
| B2 | **F ist tödlich, auch für Vorsichtige.** Mit dauerhaftem Tod stirbt `vorsichtig` in 19 % der Laufbahnen vor Rang E, im Median auf Level 4. Krieger und Schurke sterben rund 2,4-mal so oft wie der Magier. Im Produkt gilt der Rücksprung (ENT-470); dort kostet jeder Tod Spielzeit. | [08](08_REIHEN.md), [05](05_WIRTSCHAFT.md) | Frühe Jagden (Kobolde, Goblins, Geister) gegen Level 1 bis 5; Trankvorrat und Rastregeln am Anfang |
| B3 | **Novizenbretter streuen weit.** Schon auf Level 2 hängen Jagden mit Fenster 12 bis 14. Später liegen viele Fenster weit unter dem eigenen Level. Das Brett folgt dem Gildenrang, nicht dem Machtrang. | [07](07_ABENTEUER.md) | Levelfenster der Aushänge gegen das Level des Lesers; Kennzeichnung gefährlicher Aushänge |
| B4 | **Personen schlagen härter als Monster.** Ein Bandit L5 trifft für etwa 40, ein Eber L5 für etwa 13. Zwei Banditen gleichen Levels töten auf F und E fast jede Startklasse. | [03](03_KAMPF.md) | NPC-Vorlagenfähigkeiten gegen Monsteranker |
| B5 | **Goldüberhang ab Rang E.** Der Tresen führt für jeden Rang nur F-Ware, zusammen höchstens 880 Gold. Allein endet eine Laufbahn mit 3900 bis 4500 Gold. E-Ware gibt es nur beim Meister. | [05](05_WIRTSCHAFT.md), [07](07_ABENTEUER.md) | Sortiment je Rang; Abflüsse für Gold ab E |
| B6 | **Keine leichte Rüstung am Tresen.** Magier und Schurke kaufen bis Rang E nur eine Waffe (126 von 128). | [05](05_WIRTSCHAFT.md), [08](08_REIHEN.md) | Leichte Rüstung ins F-Sortiment; zusammen mit B1 die MDEF |
| B7 | **Effekte kosten am Tresen nichts.** `priceOf` ergibt mit und ohne Effekt denselben Preis. Ferryman’s Due verbessert die HP in 252 von 288 Paaren. | [06](06_PROGRESSION.md) | Effektaufschlag in den Preisfaktoren |
| B8 | **E-Ware wird an F-Rang verkauft,** angelegt werden kann sie nicht. | [05](05_WIRTSCHAFT.md) | Hinweis im HUD oder Verkaufssperre |
| B9 | **Tempo.** Allein Rang E nach rund 6 Spieltagen und 8 Aufträgen, Level 29 nach 15 Tagen und 18 Aufträgen. Gut die Hälfte der XP kommt aus Aufträgen. | [07](07_ABENTEUER.md), [08](08_REIHEN.md) | Quest-XP-Kurve; Ziel-Spieldauer je Rang |
| B10 | **Gefährten kosten Fortschritt.** Ein Gefährte kostet bis Rang E 5 Tage, zwei kosten 10. Am Ende Level 21,5 und 16 statt 29, weil Lohn und Quest-XP geteilt werden. Dafür kaum Tode. | [08](08_REIHEN.md), [07](07_ABENTEUER.md) | Teilung der Quest-XP; Lohn für Gruppen |
| B11 | **Beförderung kommt mit dem Machtrang.** Proven verlangt Machtrang E. Die fünf Aufträge sind lange vorher erfüllt, befördert wird gleich nach Level 15. | [07](07_ABENTEUER.md) | Ob die Gildenränge einen eigenen Takt haben sollen |
| B12 | **Klassenoptionen.** Swift Rogue gleicht im Nahkampf Steadfast Rogue (48 Paare HP-gleich). Der Magier erhält in Laufbahnen eine Martial-Option (Iron Mage). VIT entscheidet gegen Gruppen. | [06](06_PROGRESSION.md) | Zweite Schurkenoption unterscheidbar machen; Beleg der Iron-Mage-Option klären |
| B13 | **Ward vor Kampfbeginn unsichtbar.** Er steht nicht im Aktionsmenü, als erste Erklärung führt die Engine ihn aus. | [06](06_PROGRESSION.md) | Sichtbarkeit im HUD |

**Für die Produktprüfung, kein Balancing:**
- Ein einzelner Neuankömmling mit `more: true` unter einer früher vergebenen Ref kann auf die Ref einer anwesenden Gruppe nummeriert und als diese gelesen werden, ohne Ablehnung ([08](08_REIHEN.md)).

## Fragen an die Gegenreview

1. Reicht der Schnitt „nur Weltjagden ohne Erzählung“ für die erste Balancingrunde? Oder soll das Labor weitere Auftragsarten mit vereinfachten Belegen abbilden (gekennzeichnet)?
2. Sind die fünf Profile und die Kaufstrategien als Spielerbild tragfähig? Vor allem die Flucht- und Trankschwellen von `vorsichtig` und `draufgänger`.
3. Welche der Hypothesen B1 bis B13 sollen zuerst als Content-Variante im Labor gerechnet werden, zum Beispiel MDEF der Rüstung, Werte der Geister oder Quest-XP?
4. Soll die Gruppengröße der Jagden aus einer Content-Regel kommen statt aus der Laborwahl 1 bis 3?

## Fortsetzen

- **Stand:** Der Werkzeugstand steht in [README](README.md) (Etappenstand) und in `tools/sim/README.md`. Jede Etappe hat ihr Kapitel mit Startbefehlen, Testumfang und Grenzen.
- **Nächster Arbeitsschritt nach der Gegenreview:** die gewählten Hypothesen als Content-Varianten mit gepaarten Seeds rechnen (A4, A7). Etwa:
  - B1 mit MDEF-Varianten der Rüstung gegen `e7_spirit` und `e7_rise`;
  - B5 und B6 mit einem erweiterten Sortiment gegen `e6_adventure`.
- Varianten bleiben Laborwerte; eine Produktänderung beschließt die Balancingrunde.
