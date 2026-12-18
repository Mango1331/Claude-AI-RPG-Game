# 01 · Etappe 0: Zusammenführung und Architektur

[← Übersicht](README.md) · Stand 18.12.2026 · Grundlage A0 .311 `5beeb9e7` · Fachpläne auf main `cef19bbd`

## 1. Grundlagen

| Forschung | Fachplan | Experimentierbranch | Übernahme |
|---|---|---|---|
| Kampf | [Tactical 05](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md), D1–D9, Profilnamen | `experiment/tactical-simulation-lab` `c1cfa4ab` | Ideen und Teile von `gateway.mjs` und `policies.mjs`, neu geschrieben mit Tests in `tools/sim/tactics/` (D2: „Prototypen werden mit Tests neu geschrieben“) |
| Wirtschaft | [Wirtschaft 05](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md), U1–U13, WIRT-GPT-01…08 | `experiment/economy-simulation-lab` `3bb2f4cf` | `sim/` und `data/` unverändert nach `tools/sim/econ/` (U13); nur der Engine-Pfad ist angepasst. Ohne `out/` und `extract/` (keine historische Neuauswertung). |
| Reise | [Reise 01](../AVERETH_REISESIMULATION/01_FACHPLAN.md), REISE-GPT-01…06 | `experiment/travel-simulation-lab` `6ebfb4ec` | `tools/sim/travel/` unverändert übernommen |
| Klassen und Fähigkeiten | [Klassen 08](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md), FAEH-GPT-01…06 | `experiment/class-skill-development` `33f9180a` | Kein Code übernommen: Die Proben dort sind synthetische Komponententests. Der Fachplan verlangt einen lesenden Adapter auf das Kampfgateway; der entsteht in `tools/sim/progression/`. |
| Simulator V2 (.277) | – | main, `recherche/AVERETH_277_…/sim` | Spielzug-Backend (`playerTurn`-Kampf, Gefährten, Gruppenaufbau über `applyWorld`) als Vorlage für `tactics/play.mjs` |

Keine Branch-Merges. Die vier Experimentierbranches bleiben unverändert erhalten.

## 2. Prüfung der Prototypen

| Prototyp | Befund | Folge |
|---|---|---|
| Tactical `gateway.mjs` | Kernpfad funktioniert; nur eine Gegnerart, keine Gefährten, keine XP- und Beutebuchung, Tränke im Labor gebucht | Kernpfad neu auf dem gemeinsamen Zustand; Gruppen, Gefährten und Buchung über den Spielzugpfad |
| Tactical `policies.mjs` | `kplus` brauchbar und schnell; Rollouts kopieren den ganzen Zustand (L2) | Policies je Profil, Vorausschau nur mit neuem Würfelstrom, Informationsstufe in jeder Ausgabe |
| V2 `simv2lib.mjs` | Spielzugpfad mit allen Engine-Buchungen; Aufbau über `applyWorld` wie der Extraktor | Grundlage des Spielzug-Backends |
| Reiselabor | Planwerte, PULSE-Spur, Halt und Umkehr; 9 Tests grün am neuen Ort | unverändert; neue Bindung `travel/journey.mjs` an den gemeinsamen Zustand |
| Wirtschaftslabor | Produktadapter, Markt, Strategien, Buchungsregeln WIRT-GPT-01…08 umgesetzt; Kampf über vorläufige Bänder und LE-Proxy | Gegenproben laufen am neuen Ort. Bleibt als gekennzeichneter **Schnellmodus**. Die volle Abenteuersimulation nutzt echte Kämpfe und bucht auf dem Engine-Zustand. |
| Engine-Gildentafel | `planBoard` liefert aus einem frischen Kampagnenzustand echte Angebote mit Familie, Stufe, Lohnart und Zielpopulation | Aufträge der Abenteuersimulation kommen aus der Engine, nicht aus der Familientabelle `work_board` (Wirtschaft §3.4: „Eine Questsimulation ersetzt die Tabelle über dieselben Felder“) |

## 3. Zielarchitektur

```
tools/sim/
  core/         Engine-Adapter + Content-Varianten · Meta · Seeds · Profile · Buchungsjournal · Runner · Statistik
  tactics/      Aufbau · Kernpfad · Spielzugpfad · Policies L0–L2 · Gegnerverhalten · fight(situation) · Kreuzprobe · Export
  travel/       Reiselabor (unverändert) + journey.mjs: Route auf dem gemeinsamen Zustand abgehen
  econ/         Wirtschaftslabor (Schnellmodus, unverändert) + Laden- und Buchungsadapter auf dem Engine-Zustand
  progression/  Level-up-Entscheidungen, Attributverteilung, Klassenevolution, Fähigkeiten, Build-Vergleiche
  adventure/    gemeinsamer Ablauf eines Abenteurers
  cli.mjs       ein Einstieg für alle Module
```

## 4. Leitentscheidungen

| Nr. | Entscheidung | Begründung |
|---|---|---|
| A1 | **Ein Abenteurer ist ein echter Engine-Zustand** (`fold(startCampaign)`, Regelsatz 2, Runtime v4, Planerpfad c). Module ändern ihn nur über Ereignisse aus Engine-Funktionen. | keine zweite Zustandslogik; Gold, XP, Zeit und Ressourcen folgen der Engine-Faltung |
| A2 | **Buchungsjournal** neben dem Zustand: jedes Ereignis mit Modul und Ursache. Invarianten: Gold ≥ 0 (Engine-`coinMove`), Uhr nur über `time.advanced`, keine Ereignis-ID doppelt. | Nachweis „keine doppelte Buchung“ und Auswertung nach Kategorien |
| A3 | **Kampf mit zwei Backends:** Spielzugpfad (`playerTurn`) bucht im Abenteuer alles wie das Produkt; Kernpfad (`runCombat`) für schnelle Matrizen und Vorausschau. Kreuzprobe je Kategorie. | Tactical §2.1 |
| A4 | **Content-Varianten im Speicher:** Werte aus `content/*.json` werden vor `loadContentPack` überschrieben. Die Engine rechnet dann selbst mit den Alternativen. | alternative Attribute, Preise, XP-Schwellen, Schaden, Kosten, Regeneration ohne Produktänderung |
| A5 | **Laborvarianten** für Mechaniken, die das Produkt nicht hat (zum Beispiel AGI-Reisetempo, Reittiere), heißen `lab.*` und tragen `product: false` im Meta-Block. | keine Verwechslung mit Produktmechanik |
| A6 | **Profile mit drei Achsen:** taktische Kompetenz (Informationsstufe, Fehlerrate), Risiko (Fluchtschwelle, Trank- und Rastgrenzen, Auftragswahl), Wirtschaft (Kaufstrategie). Die fünf Namen der gemeinsamen Liste setzen Standardwerte; jede Achse ist einzeln überschreibbar. | Nutzervorgabe; Tactical §2.2; Wirtschaft §3.1 |
| A7 | **Seeds aus dem Fallschlüssel ohne Variante:** gleiche Würfel für alle Varianten eines Vergleichspaars. | gepaarte Vergleiche (D9) |
| A8 | **Aufträge aus der Engine** (`planBoard`), Lohn und XP über `contractReward`, `questXp`, `splitPool`, `awardXp`, `coinMove`. Ausführung der Ziele im Labor (Gegner aufstellen und bekämpfen), als Laborabbildung gekennzeichnet. `completeContract` braucht erzählte Belege und wird nicht aufgerufen. | echte Angebote und Beträge ohne Narrator |
| A9 | **Reise über das Reiselabor:** Plan aus `routes.js`, Zeit und Reiseregeneration über `travelTimeEvents`, PULSE über `roadPulse` mit den Zählern des Zustands. Ein Gefahrenhalt erzeugt eine Begegnung mit einer Population der Region; die Wahl der Art ersetzt den Narrator und ist gekennzeichnet. | Reise §5; REISE-GPT-05 |
| A10 | **Wirtschaft zweistufig:** volle Simulation mit echten Kämpfen und Käufen auf dem Zustand; das bestehende Wirtschaftslabor bleibt als Schnellmodus mit vorläufigen Kampfbändern. | Auftrag: statistische Modelle nur als gekennzeichneter Schnellmodus |

## 5. Zuständigkeiten und Schnittstellen

| Modul | liefert | nutzt |
|---|---|---|
| `core` | Varianten, Meta, Seeds, Profile, Journal, Runner, Statistik | Engine |
| `tactics` | `fight(situation)`, Kampfbuchungen, Kreuzprobe, `avereth-econ-combat-v1` | core |
| `travel` | `journey(adventurer, ziel)`: Minuten, Regeneration, PULSE, Halt, Umkehr, Frist | core, tactics |
| `econ` | Laden (Tränke, Ausrüstung, Verkauf, Dienste) auf dem Zustand; Schnellmodus; `avereth-econ-loadout-v1` | core; Markt und Strategien des Wirtschaftslabors |
| `progression` | Level-up-Entscheidungen, Evolution, Fähigkeitswahl, Build-Vergleich | core, tactics |
| `adventure` | Abenteuerverlauf, Zeitleiste, Kennzahlen | alle |

Gemeinsame Schlüssel jeder Ausgabe: Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed, absolute Startminute; dazu Variante, Content-Hash, Vergleichspaar und Ergebnisstatus (Reise §5, Tactical §5, Wirtschaft §3.4).

## 6. Vermiedene Doppelungen

- **Ein Seed- und Statistikmodul** (`core`) statt je eines pro Labor. Das Wirtschaftslabor behält seine kleinen Module bis zur Umstellung in Etappe 4.
- **Ein Kampfaufbau:** Nur `tactics` stellt Kampfsituationen auf. Reise, Wirtschaft und Klassenforschung rufen `fight(situation)`.
- **Keine Spielformeln im Labor:** Schaden, XP, Lohn, Preise, Regeneration, Reisezeit kommen aus Engine-Funktionen.
- **Eine Gruppenteilung:** `splitPool` der Engine.
- **Keine zweite Questengine:** Angebote aus `planBoard`.

## 7. Produktmechanik und Laborannahmen

Jede Ausgabe trennt:
- **Produkt:** von einer Engine-Funktion berechnet oder gebucht;
- **Laborabbildung:** Entscheidungen, die im Spiel Spieler oder Narrator treffen (Auftragswahl, Art der Begegnung am Gefahrenhalt, Eröffnungsband);
- **Laborvariante `lab.*`:** nicht vorhandene Mechanik, `product: false`;
- **Schnellmodus:** statistische Näherung statt echter Kämpfe.
