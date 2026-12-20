# Linse "welt": Welt, Reise, Erkundung, Zeit, PULSE, Rast/Lager, Annäherung/Stealth, Feldarbeit

Stand: A0 .324 (`c3c9b1217`), Engine `avereth-engine/` (nur gelesen). Dokumente aus `main-docs/` (Kopie des Doku-Stands, nur gelesen).
Alle Proben liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/welt/` und importieren nur Engine-Module; nichts wurde verändert oder committet.
Trennung: **[Code]** = belegt durch Quelltext/Regeldaten, **[Doku]** = belegt durch Kanon/Forschung/Reviews, **[Probe]** = eigene Messung.

---

## 1 Wie es wirklich funktioniert

### 1.1 Reise
- **[Code]** Wege sind ein Atlas-Graph (174 Straßen, 7 Reiche, 98 Szenen, 392 Wildgebiete). `src/v4/routes.js:22-32` (`ways`) legt pro Wegtyp Geschwindigkeit (Fuß/Pferd/Kutsche) und **Exposition** fest: Fernstraße 5 km/h, Exposition 0,7; Landweg 5/1,0; Wald 4/1,3; Pfad 3,5/1,45; Pass 3/1,6; Wildnis 3/1,5. Pferd und Kutsche sind definiert, im Produkt aber nicht wählbar.
- **[Code]** `routes.js:88-89`: Der Planer kennt `prefer:'sheltered'` (Minuten × Exposition als Kosten). Diese Route wird nur in `src/ui/stage/world/itinerary.js:4,24-30` als **"Read-only comparison. Never imply that an alternative ... was selected"** angezeigt. Gereist wird immer die schnellste Route.
- **[Code]** `src/v4/travel_options.js`: Reiseoptionen sind Ziel + Art (normal, "Arrive quietly"/"Sneak"). Leises Reisen ist nur ein Ankunftsmodus: `commands.js:1019-1024` ("Detection is PENDING: the engine checks against actual occupants after confirmed arrival"). Unterwegs gibt es kein Verbergen.
- **[Code]** Regeneration unterwegs `src/v4/arrival.js` + `rules.json:582-588`: MP 5 %/h, STA 10 %/h, HP 0.

### 1.2 PULSE auf der Straße
- **[Code]** `src/v4/road_exposure.js:12,18`: ein Kandidatenfenster je 45 Minuten Reise. `pulse.js:836 roadPulse` geht die Kandidaten durch, bis einer hält. Halten dürfen nur `danger` und ein **blockierendes** `obstacle` (Cues crossing/disruption; footing läuft durch), alles andere ist "passing": `pulse.js:896` **"In passing only. No turn aside, action or trade."** (Nutzerentscheidung U1-B).
- **[Code]** Chance je Fenster additiv (`pulse.js:613 pulseWindow`): 3 + Umgebung (innen 0 / Straße 2 / Reise 7 / Wildnis 12) + Tageszeit (Abend 2 / Nacht 5, nur Reise/Wildnis) + min(10, Zähler), Deckel 40 %. Routenmodifikator `round(3·(Exposition−1) + 1,5·(Risiko−2))` Prozentpunkte. Gefahrgewicht `road_exposure.js:110`: `exposure·(0,55+0,25·risk)·(heimisch 1 / 1,25 / 0,75)`; Gefahr halbiert ohne belegte Population (`pulse.js:552 kindOf`).
- **[Code]** Gegnerwahl `pulse_encounter.js`: Familien nach Kultur/Zone/Tags, `superior`-Markierung bei Gruppenrang > Heldenrang. 51 Familien in `pulse_families.js` (Forschung PULSE II).
- **[Probe 2]** Ca. 3-h-Reisen (200 Seeds × Tag/Abend/Nacht): 54-63 % ruhig, 15-27 % nur Vorbeiziehendes, 10-30 % Halt. Nacht verdoppelt die Gefahrhalte etwa (Alderwatch→Matwick 175 min: Tag 5,5 % Gefahr, Nacht 13,5 %; Mast-End→Asterhall Nacht 24 %). Gegnergruppen meist 1-2 Wesen.

### 1.3 Rast, Schlaf, Warten
- **[Code]** `pulse.js:237 pulseClaimPause`: **ein** Fenster je Zug, gleich ob 1 h oder 8 h. Sicherheit safe/street/sheltered/exposed/dungeon; in Siedlungsgebäuden sind Gefahren gesperrt (`pulse.js:58 PAUSE_BARRED`). Unterbrechen dürfen draußen danger/obstacle/strange; der Schnitt fällt zwischen Minute 15 und Dauer−15.
- **[Code]** Schutz (`pulse.js:149 shelterOf`: Objekt-Schutz oder Zelt/Plane) hält nur den Obstacle-Cue "weather" fern.
- **[Code]** Wache (`pulse.js:172 watchersOf`, Regel `rules.json:707`): bester Wächter PER gegen fix "moderate" 6; gesehen = kein Hinterhalt dieser Gruppe. Wörtlich: **"The watch sets no distance, gives no opening action and never changes the chance"**. Wächter regenerieren nicht.
- **[Code]** Erholung `rules.json:582-584`: je Stunde HP 10 %, MP 15 %, **STA 50 %**. Der Kanontext (`02_DESIGN_KANON.md`, Reise & Skillfortschritt, .219) nennt STA 25 % (Abweichung Code/Doku).
- **[Probe 3]** 8 h Schlaf 22:00 im Freien (400 Seeds): Fenster offen 21,75 %, Schnitt 13,5 %, Gefahr 4,75 %, mittlerer Schnitt nach 215 min (≈ 44 % der möglichen HP-Erholung verloren). Mit Unterstand: Schnitt 12 % (nur 1,5 Pp. weniger). 1 h Rast 19:30: offen 18,25 %, Schnitt 8,75 %. **Das Risiko je Zug ist für 1 h und 8 h fast gleich.** Wache: 13 von 19 Gefahren gesehen, 6 verpasst; Häufigkeit unverändert.

### 1.4 Erkundung, Suche, Fundorte
- **[Code]** `src/action_input.js:299-309`: "Gebiet erkunden" = Aktivität `search` nach "local landmarks"/"wildlife tracks".
- **[Code]** `commands.js:2048`: **"hidden caches and treasure, traps and secret ways are the engine's alone: never invent one"**. Die Engine besitzt aber außer Features (Hindernisse/Gefahrenstellen, `src/v4/features.js`) und gefundenen Lagern (`src/v4/camp.js`, das ist Inspektion eines Goblinlagers o. Ä., **kein** Raststättensystem) keine Fundtabelle für Landschaften.
- **[Code]** `features.js:234 searchedBefore`: dieselbe Suche am unveränderten Ort würfelt nicht neu und findet nichts Neues (gut gegen Farmen, aber es gibt auch nichts Erstes zu finden).
- **[Probe 1/6]** 148 benannte Fundorte (26 Ruinen R, 39 Haine F, 30 Höhen H, 53 benannte Stätten). Städte haben im Mittel 3,9 Fundorte in 3 h Reichweite, 14,8 in 8 h; nächster im Mittel 92 min (Alderwatch 7 in 3 h, High Perch 0, nächster 210 min).

### 1.5 Zeit
- **[Code]** Uhr in 15/60-Minuten-Schritten (`rules.json` time.engine_clock). Tagesteile Tag 6-19, Abend 19-22, Nacht 22-6.
- **[Code]** Verträge haben keine Fristen: `quests/core.js:648 schedule: { starts_at: null, deadline: null }`. Proviant (`counter.js:25`, Preise in `prices.json`: Rationen 1, Bettrolle 3, Wasserschlauch 2, Lampenöl 2) wird von keiner Mechanik verbraucht; nur Werkzeuge erleichtern Features um eine Stufe (`rules.json` exploration.tool_eases 1), Zelt/Plane zählen als Schutz.
- Folge: Zeit kostet nichts außer PULSE-Exposition, und Nacht ist bei gleicher Reise strikt schlechter.

### 1.6 Annäherung, Stealth, Erstkontakt
- **[Code]** Probe `checks.js:9`: Chance = A/(A+O)·100. Schwierigkeiten fix: leicht 3, mittel 6, schwer 10, sehr schwer 15. Kreaturen-Wahrnehmung fix 5 (`rules.json:543-546`, Status "proposed"; `monsters.json` hat keine Werte).
- **[Code]** Echter Hinterhalt gibt eine Eröffnungsaktion mit sicherem Krit ×1,5 (`combat.js:227-240`).
- **[Code]** Bei einem Gefahrhalt auf der Straße bestimmt **der Erzähler**, wer wen zuerst sieht und in welchem Abstand es beginnt. Die Engine liefert keine Erstsicht.
- **[Doku]** Nutzertest U37-25: fünf aggressive Wölfe, auf LONG bewusst, reagieren nicht, bis der Spieler angreift (`testrun_10b/user-20261218-221805-315/REVIEW.md`).

### 1.7 Feldarbeit
- **[Code]** `src/v4/field.js:92 fieldOptions`, `field_action.js`: Einfangen (AGI leicht), Treiben (WIL leicht), Führen, Räumen, Wache halten, **nur aus aktiven Verträgen**. Jagd (`quarry.js`) braucht einen Welt-Jagdauftrag.
- **[Doku]** U37-28: "das Erreichen des gefährlichen Gebiets sollte die Herausforderung sein"; U36: 525 Gold Fangauftrag für 350 Reiseminuten + leichte Probe (Belohnung zu hoch für zu wenig Spiel).

---

## 2 Entscheidungen des Spielers

| Entscheidung | Echt? | Begründung |
|---|---|---|
| Ziel wählen | echt | Ziel bestimmt Gefahrenraum, Population, Vertrag. |
| Tageszeit der Abreise | halb | Einzige spürbare Reisestellschraube, aber **dominiert**: Nacht ≈ doppelte Gefahrhalte [Probe 2], kein Vorteil. Rationale Spieler reisen immer tags; das ist keine Entscheidung, das ist eine Regel. |
| Route | Schein | Berechnet, aber nicht wählbar (`itinerary.js:4`). Dabei unterscheidet sich die geschützte Route in 23 % aller Stadtpaare ≤ 600 min [Probe 4]. |
| Reiseart (Fuß/Pferd/Kutsche) | fehlt | In `ways` definiert, im Produkt nicht wählbar. |
| Leise reisen | halb | Wirkt nur bei Ankunft (`commands.js:1024`), nicht gegen Straßengefahren. |
| Gefährten auf Reisen | Schein | Kein Effekt auf Fenster, Erstsicht oder Ausgang vor dem Kampf. |
| Vorbeiziehendes (meeting/trace/strange) | Schein | "No turn aside" (`pulse.js:896`); keine Folge, kein Faden. |
| Rasten: wo | halb | Siedlung = sicher; draußen Unterstand nur −1,5 Pp. Schnitt [Probe 3]; Gasthaus bringt in der Stadt keinen Vorteil gegenüber jedem anderen Gebäude. |
| Rasten: wie lange | Schein | Risiko je Zug, nicht je Stunde: 8 h ist strikt besser als 8 × 1 h [Probe 3]. |
| Wache | halb | Wirkt nur in ≈ 4,75 % der Nächte (Gefahr), kostet dafür sicher die Erholung des Wächters. Setzt keinen Abstand. |
| Erkunden/Suchen | Schein | Ohne Engine-Fund ist Suche Erzählung; Wiederholung blockiert. Kein XP, kein Gegenstand, kein Hinweis. |
| Proviant kaufen | Schein | Wird nie verbraucht. |
| Feldarbeit | echt, aber eng | Nur im Vertrag. |

**Kernbefund:** Zwischen "Ziel wählen" und "Kampf beginnt" hat der Spieler fast keine mechanisch wirksame Entscheidung. Die Welt ist groß und gut verdrahtet (PULSE II, Populationen, 148 Fundorte), aber sie ist **etwas, das einem passiert, nicht etwas, mit dem man spielt.**

---

## 3 Wechselwirkungen mit anderen Systemen

- **Kampf:** Der Ausgang hängt stark vom Startabstand ab. **[Probe 5]** (`tools/sim/combat.mjs`, 200 Läufe, Seed 100): Magier L10 (PER 5) gegen 3 Wölfe L8: Start ENGAGED gewinnt 100 %, verliert aber im Mittel 92 % HP; Start LONG nur 46 % HP. Gegen 2 Wölfe ENGAGED 46 %. Krieger L10 gegen 3 Keiler L8 56 % → 2 Keiler 37 %. Schurke L14 gegen 3 Wölfe L16: Sieg 1 %, gegen 2: 36 %. **"Wer sieht wen zuerst" ist mechanisch eine der schwersten Variablen im Spiel, wird aber heute erzählt, nicht gewürfelt.**
- **Stealth/Hinterhalt:** Vollständig vorhanden (`checks.js` stealthEvents, `combat.js:227-240`), aber praktisch nur in Dungeons und bei Ankunft nutzbar. PER und AGI haben auf der Straße keinen Wert.
- **Progression/XP:** Rangabstand −2 gibt ×0,25 XP (`rules.json` xp.rank_gap). Gefahrhalte skalieren mit Population, nicht mit Heldenstufe (Kanon .263). Erkundung gibt kein XP.
- **Wirtschaft:** Proviant, Bettrolle, Wasserschlauch, Lampenöl verkauft, aber wirkungslos. Gasthaus (7 Gold) wirkungslos gegenüber jedem Siedlungsgebäude. Tränke weitgehend ungenutzt, weil Rast billig ist (Fachplan E, "Rast ist billig ... bleibt so").
- **Verträge:** Belohnungen enthalten Reiseringe nach Entfernung (`quests/core.js:57-93`); Reise ist also "bezahlte Zeit", aber die Zeit selbst ist kaum spannend.
- **Lebendige Dungeons:** Zyklen und Rivalen (`living.js`), aber nur 10 regionale Entwürfe, alle F/E (`regional_dungeons.js`).

---

## 4 Skalierung auf höhere Ränge (was ist jenseits von E definiert?)

| Baustein | F/E | D bis S |
|---|---|---|
| Rangtabelle (`rules.json` ranks) | definiert | definiert (D 30-44 ... S 90-104) |
| Populations-Stufenfenster (`habitats.js:149`) | bis [26,29] als Span vorhanden | **kein Profil ≥ 30**. [Probe 1]: Profile je Fenster 1-3:123, 4-7:219, 8-11:201, 12-14:153, 15-17:118, 18-21:45, 22-25:12, ≥26: 0 |
| Regionale Dungeons | 10 Entwürfe F/E | keine |
| Living-Dungeon-Regeln | `reset_days_by_rank`, `capacity_by_rank` F..S | nur Regeln, kein Inhalt |
| PULSE-Häufigkeit | rangunabhängig | rangunabhängig (gewollt, .263) |
| Kreaturen-Wahrnehmung | fix 5 | fix 5 |
| Wache gegen | fix 6 | fix 6 |
| Feature-Schwierigkeit | 3/6/10/15 | unverändert |
| Feature-Schaden | 4/8/14/20 | unverändert |
| Erholung | % vom Maximum | skaliert automatisch (gut) |

**[Probe 7]** Stat-Modell: 5 freie Punkte/Stufe; "fokussiert" = halbe Punkte, "etwas" = 1/6, "keine" = 5 fest.
- Stealth gegen fixe Wahrnehmung 5: fokussiert 82 % (L8), 94 % (L30), 98 % (L90). Wache gegen fix 6: fokussiert 93 % schon auf D. Schwere Gefahrenstelle (10): fokussiert 89 % (L30), 96 % (L90).
- Stealth gegen stufenskalierte Initiative als Wahrnehmung (Wolf-Init L1 12, L8 16, L14 20, L22 25, L30 29, L45 38, L60 47, L90 65): fokussiert stabil 59-78 %, teilweise 41-55 %, ohne Investition 24 % → 7 %.
- Feature-DS × (1 + 0,75 · Rangindex): fokussiert stabil 76-81 %.
- Feature-Schaden 20 bei HP L1 80 → L30 ≈ 225-345 → L90 ≈ 525-900 (`rules.json:22-25`, `derived.js:180`): 25 % → 6-9 % → 2-4 %.

**Befund:** Jenseits von E ist die Welt **leer und zahnlos**. Kanon und Forschung sagen das selbst: Forschung J01 "Welt ohne Rang": "Hindernisse, Proben und Kreaturenwahrnehmung brauchen einen eigenen Rang" (`recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md`).

---

## 5 Schwachstellen mit Belegen

**P1 (hoch) Reise hat nur eine wirksame Stellschraube, und die ist dominiert.** Nacht ≈ doppelte Gefahrhalte ohne Gegenwert [Probe 2]. Route nur Anzeige (`itinerary.js:4`), Pferd/Kutsche ungenutzt (`routes.js:22-32`), leises Reisen erst bei Ankunft (`commands.js:1024`), Gefährten ohne Wirkung.

**P2 (hoch) Erstkontakt ist erzählt statt gewürfelt.** Wache "sets no distance" (`rules.json:707`); Startabstand eines Gefahrhalts entscheidet der Erzähler. Probe 5 zeigt, dass genau dieser Abstand den HP-Verlust halbiert. U37-25 (Wölfe ohne Reaktion) ist ein Symptom.

**P3 (hoch) Erkundung belohnt nicht.** 148 Fundorte ohne Inhalt; "never invent one" (`commands.js:2048`) verbietet zu Recht Erfindungen, aber die Engine liefert nichts nach; `searchedBefore` sperrt Wiederholung; kein Entdeckungs-XP. Nutzerwunsch U37-22 (freie Erkundung nach abgeschlossener Gildenentwicklung) läuft damit ins Leere.

**P4 (mittel) Rast ist eine fast kostenlose Vollheilung mit Scheinentscheidungen.** Risiko je Zug statt je Zeit [Probe 3]; Unterstand −1,5 Pp.; Wache wirkt in ≈ 5 % der Nächte und kostet sicher; Gasthaus ohne Vorteil; Schlaf bis Morgen HP 13 → 150 (U36-28). STA 50 %/h im Code vs. 25 % im Kanontext.

**P5 (mittel) Vorbeiziehendes hat keinen Einsatz.** "No turn aside, action or trade" (`pulse.js:896`). 15-27 % der Reisen enthalten nur so etwas [Probe 2]; es erzeugt Atmosphäre, aber keine Entscheidung und keinen Faden.

**P6 (mittel) Zeit ist bedeutungslos.** Keine Fristen (`quests/core.js:648`), kein Verbrauch, Tageszeit nur Nachteil.

**P7 (hoch für D+) Feste Gegenwerte werden trivial.** Kreaturen-Wahrnehmung 5, Wache 6, Feature-DS 3-15, Schaden 4-20 [Probe 7].

**P8 (hoch für D+) Nichts ist jenseits von E definiert.** Keine Population ≥ 30, keine Dungeons D+; XP ×0,25 bei Rangabstand −2 lässt einen D-Helden in einer leeren Welt stehen.

**P9 (niedrig) Gekaufte Reiseausrüstung wirkungslos.** Rationen, Bettrolle, Wasserschlauch, Lampenöl (`prices.json`, `counter.js:25`).

**P10 (mittel) Feldarbeit nur im Vertrag.** `field.js:92`, `quarry.js`; U37-21 wünscht freie Jagd unabhängig von der Gilde.

---

## 6 Kanon-Schranken und frühere Entscheidungen

- **Ein PULSE-Fenster je Zug, kein zweiter Wurf, keine Senkung der Chance, keine pauschale Sicherheit vor Monstern, kein Dauerstealth, kein komplexes Lagersystem** (WELT-11 Leitplanke, `ideenregister/REGISTER.md`).
- **U1-B:** Auf der Straße halten nur Gefahr und blockierendes Hindernis; alles andere zieht vorbei (`recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`).
- **U6-B:** Wache und geschütztes Lager beeinflussen **Gefahrenfolgen, nicht Häufigkeit** (ebd.; `rules.json:707`).
- **E2-A:** Lebensraum ändert Zusammensetzung, nicht Häufigkeit; **E1-B** bekannte Gefahrenlage im Atlas aus Belegen (`recherche/AVERETH_LEBENDIGE_WELT/README.md`).
- **Gemischte Rangwelt (.263):** Gefahr folgt Lebensraum/Population, nie PC-Stufe (`02_DESIGN_KANON.md`).
- **ENT-148:** PULSE ist nie wertvoll (kein Beute-Automat).
- **ENT-16:** Teleport/universelle Schnellreise verworfen. **WELT-28:** Weggrade W0-W5 als Richtung beschlossen (keine km, kein Pathfinding, keine Schnellreise).
- **ENT-08 / WELT-21/22/34:** keine Agenten, keine zweite Zustandsbank, keine Hintergrundsimulation, keine Weltpolitik-Simulation.
- **§4/§10 Kanon:** keine Pflicht-Continues, keine Traglast-/Packverwaltung, keine autonomen PC-Handlungen, kein starres Dungeon-Drehbuch, keine unnötigen LLM-Aufrufe.
- **E-W1-A:** freiwillige Senken, keine Unterhaltspflicht, kein Verschleiß ohne Entscheidung (`recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md`). **ENT-48:** keine Farm-Nerfs ohne Beschluss.
- **WELT-24:** Weltanker: kein Fund ohne Weltereignis, keine PC-Skalierung, kein zweiter PULSE-Wurf.
- **`commands.js:2048`:** Verstecke, Schätze, Fallen, Geheimwege gehören allein der Engine.
- **Kanon §1:** Spielerhoheit, keine Pflichtbestätigungen.

---

## 7 Frühere Arbeiten (Forschung/Experimente) und ihre Ergebnisse

- **PULSE II** (`recherche/AVERETH_PULSE_II/README.md`): 51 Familien, 504 Reisestarts, gleiche 103 Halte wie vorher, integriert in .314. Ergebnis: mehr Vielfalt bei gleicher Häufigkeit; Entscheidungstiefe blieb unberührt.
- **Forschung B / Nutzerentscheidungen U1-U12** (.276): Halteregel, Overland-PULSE zu Dungeons, Wache/Lager nur Folgen.
- **Lebendige Welt** (E1-B, E2-A, E3-B): Atlasgefahr aus Belegen, Gruppengrößen nach Art/Lebensraum.
- **Reisesimulation** (`recherche/AVERETH_REISESIMULATION/README.md`): Reittiere, Kutsche, Fähre als Labor, nicht integriert; AGI-Geschwindigkeitsfaktor; GPT-Review REISE-GPT-01/02 (direkte Atlasbuchung bezahlter Reise). Erkenntnis dort: weniger Reiseminuten → weniger Fenster wurde akzeptiert.
- **Fachplan E:** "Rast ist billig ... bleibt so" (1-10 % Unterbrechung), Ressourcendruck über Begegnungsdichte; Tränke ungenutzt.
- **Forschung J (D bis S):** J01 "Welt ohne Rang", Story-Brecher Teleport/Fernsicht ausgeschlossen.
- **Ideenregister:** WELT-07 Erkundungsfunde teilweise; WELT-10 fail-forward nicht umgesetzt; WELT-16 Rivalengruppen teilweise; WELT-17 Routenbewertung offen ("braucht kanonische Geografie", die es inzwischen gibt); WELT-18 Wetter/Ressourcen als PULSE-Modifikator zurückgestellt; WELT-19/20 umgesetzt (.281/.314); WELT-24 Weltanker teilweise (G-M1 offen).
- **Nutzertests:** U36-28 (Reise-Regeneration, Schlaf heilt 13 → 150, Fangauftrag 525 Gold zu üppig), U37-21/22 (Atlas-Gefahreninfo, freie Jagd, freie Erkundung; umgesetzt .316/.317 laut `CODEX_GEGENREVIEW_UND_PATCH.md` C1), U37-25 (Wölfe ohne Reaktion), U37-28 (Weg zum Feldort soll die Herausforderung sein), U37-29 (Öffnungszeiten, Rastkonzept als spätere Erweiterung); Testlauf 298: nur ein Gefahrfenster im ganzen Lauf, Wunsch nach glaubhaften Reisezeiten.

---

## 8 Chancen

Reihenfolge = Empfehlung. Jede Chance respektiert die Schranken aus Abschnitt 6, falls nicht anders vermerkt.

### O5 Erstsicht (Kernempfehlung)
- **Problem:** P2, P1 (Gefährten/PER/AGI wirkungslos), U37-25.
- **Mechanik:** Bei jedem Engine-Gefahrhalt (Straße und Lagerschnitt) **ein** Wurf aus den Würfeln des Zuges: beste Gruppen-PER (Späher/Wächter) gegen Gruppenwahrnehmung (siehe O7). Ergebnis setzt Startband und Bewusstsein:
  - Held zuerst: Abstand LONG, Gruppe unbewusst. Angebot: ausweichen (Stealth AGI gegen Gruppenwahrnehmung; Erfolg = zieht vorbei, kein Kampf, kein XP), Hinterhalt (vorhandene Eröffnungsaktion `combat.js:227-240`), anrufen/verhandeln (Personen).
  - Gleichzeitig: MEDIUM, beide bewusst.
  - Gruppe zuerst: SHORT, Held überrascht (im ungewachten Lager: unbemerktes Herankommen wie heute).
- **Regelaufwand:** klein. Eine Probe mit vorhandener `checkChance`, ein Fakt an den Erzähler, Nutzung vorhandener Bänder/Awareness/Ambush. Häufigkeit unverändert (U6-B, WELT-11).
- **Spaßgewinn:** hoch. PER, AGI, Späher-Gefährten und Nacht bekommen Gewicht; jeder Gefahrhalt wird eine Entscheidung (kämpfen, umgehen, überfallen). [Probe 5] Startabstand halbiert den HP-Verlust.
- **Skalierung:** beide Seiten skalieren (PER des Helden gegen stufenskalierte Wahrnehmung), [Probe 7] fokussiert 59-78 % über alle Ränge.
- **Inspiration:** Pathfinder 2e (Initiative über Wahrnehmung/Heimlichkeit), D&D 5e Überraschung, Fallout 1/2 (Begegnungsabstand nach PER), Mount & Blade (Kartenbegegnung: stellen oder ausweichen), Darkest Dungeon (Späher).
- **Test:** [Probe 8] Prototyp auf 778 echten Engine-Gefahrhalten: Magier PER 5 sieht zuerst 46 % (fix) / 29 % (stufenskaliert); Krieger + Späher-Gefährte PER 16: 73 % / 55 %; Schurke L8 PER 23: 79 % / 63 %; Schurke L14 PER 38: 86 % / 73 %. Nächster Schritt: Kampfsimulator um Startbänder aus Erstsicht erweitern und HP-Verlust/XP pro Reise vergleichen.

### O7 Welt mit Rang
- **Problem:** P7, J01.
- **Mechanik:** Kreaturen-Wahrnehmung = skalierte Initiative der Gruppe (Daten liegen vor: `npcgen.js:11 scaleCreature`) statt fix 5; Wache gegen echte Gruppenwahrnehmung statt "moderate" 6; Feature-Schwierigkeit und -Schaden × (1 + 0,75 · Rangindex des Gebiets). Skaliert mit **Gebietsrang/Population**, nie mit PC-Stufe (.263 bleibt gewahrt).
- **Regelaufwand:** klein (Datenwerte + eine Funktion).
- **Spaßgewinn:** mittel (unsichtbar, aber Voraussetzung, dass Stealth/PER auf D+ überhaupt Entscheidungen bleiben).
- **Skalierung:** genau ihr Zweck; [Probe 7] 76-81 % für Spezialisten stabil statt 94-98 %.
- **Inspiration:** Pathfinder 2e Stufen-DCs, Elder Scrolls Schlossstufen nach Gebiet.
- **Test:** Probe 7 erweitern auf alle Familien in `monsters.json`; Zielband 65-80 % fokussiert, 35-55 % teilweise.

### O1 Wegwahl: schnell oder geschützt
- **Problem:** P1 (Route nur Anzeige).
- **Mechanik:** Wenn die geschützte Route sich unterscheidet, bietet die Reiseoption zwei Varianten an ("Hauptstraße, 7 h 30" / "Geschützter Weg, 8 h 35"). Der Befehl trägt `prefer`; die Exposition wirkt bereits auf Fenster und Gefahrgewicht.
- **Regelaufwand:** winzig (Planer existiert, `routes.js:88-89`; nur Auswahl statt Anzeige; der Kommentar in `itinerary.js:4` müsste fallen).
- **Spaßgewinn:** mittel. Echte Abwägung Zeit gegen Risiko auf 23 % der Paare.
- **Skalierung:** rangneutral; gewinnt an Gewicht, sobald D+-Populationen (O8) gefährlichere Pässe/Wälder füllen.
- **Inspiration:** The One Ring (Reiseplanung), Banner Saga, Kingdom Come (Straße vs. Wald), Oregon Trail.
- **Test:** [Probe 4] 2570 Paare: geschützt unterscheidet sich in 590 (23 %), Mehrzeit Median 25 min (max 305); Gefahrhalt Tag 33,0 % → 30,8 %, Nacht 49 % → 44,6 % im Mittel; starke Fälle: Cairnwall→Rookfair 570 vs. 615 min, 45 % → 26 %; Charpine→Matwick 405/435, 34 % → 19 %; Greenchime→Rookfair 315/340, 29 % → 14 %. Weiter: WELT-28-Weggrade als Etiketten.

### O3 Lagerwahl (Feuer / verdeckt / Wache) + O2 Nacht als zweischneidiges Schwert
- **Problem:** P4, P1 (Nacht dominiert), P9.
- **Mechanik:** Draußen beim Rasten/Schlafen eine Wahl ohne neues Lagersystem:
  - **Feuer:** Erholung ×1,5; Wetter schneidet nicht; aber eine Gefahrgruppe sieht das Lager immer (kein Verbergen; Erstsicht der Gruppe begünstigt).
  - **Verdeckt (kalt):** normale Erholung; eine Gefahr muss das Lager erst finden (Stealth der Gruppe gegen Gruppenwahrnehmung, nachts +20 %); misslingt das, zieht die Gefahr vorbei (Folge, nicht Häufigkeit, U6-B).
  - **Wache:** wie heute, aber über O5 mit Startband statt nur gesehen/ungesehen.
  - **Nacht:** +20 % auf Heimlichkeit (Ausweichen, Hinterhalt, verdecktes Lager), −20 % Erstsicht ohne Licht. Nacht wird so zur Wahl des Schleichers statt zum reinen Nachteil.
- **Regelaufwand:** klein (drei Modi auf vorhandener Pause-Logik, Fenster unverändert).
- **Spaßgewinn:** mittel bis hoch (jede Rast draußen ist eine kleine Lageentscheidung; Ausrüstung bekommt Sinn).
- **Skalierung:** Erholung in %, Stealth gegen skalierte Wahrnehmung (O7).
- **Inspiration:** The Forest/Valheim (Feuer), Darkest Dungeon (Lagerfeuer-Fähigkeiten), Dragon Age Origins (Lager), Kenshi/Mount & Blade (Nachtbewegung).
- **Test:** [Probe 10] 5 Gebiete × 300 Seeds, Fensterhäufigkeit unverändert: 8 h Schlaf 22:00: Kampf heute 4,3 %, HP-Erholung 74 % des Maximums; Feuer: Kampf 4,3 %, HP 112 % (gedeckelt auf voll); verdeckt: Magier AGI 5 Kampf 2,7 %, Schurke AGI 23 1,3 %, HP 75 %. 2 h Rast 14:00: Kampf 2 %, HP 19 %; Feuer 2 %/29 %; verdeckt 1,4 %/0,7 %. Weiter: mit O5 kombinieren und Kampfsimulator mit Startbändern füttern.

### O6 Fundorte und Kunde (WELT-24 light)
- **Problem:** P3, U37-22.
- **Mechanik:** Jeder der 148 Fundorte trägt **einen** aus Seed und Ort bestimmten Fund aus einer geschlossenen Liste, Rang = Gebietsrisiko/-population: **Vorrat** (einmaliges Versteck), **Rastplatz** (verborgener Lagerplatz: geschützt + verdeckt, wiederverwendbar, verbindet O3), **Prüfung** (bewachtes Versteck hinter einem Feature oder Bau der lokalen Population). Zusätzlich gibt **jeder** Fundort eine **Spur** zum nächsten unbekannten Fundort des Reichs (Atlas-Notiz). Suche würfelt PER gegen Gebietsschwierigkeit (O7). Einmal pro Kampagne; kleines Entdeckungs-XP nach Gebietsrang.
- **Regelaufwand:** mittel (Fundtabelle, Zustand "geplündert" je Ort, Atlas-Notiz). Kanon-konform: Fund ist Weltzustand der Engine (`commands.js:2048`, WELT-24), kein zweiter PULSE-Wurf, keine PC-Skalierung.
- **Spaßgewinn:** hoch (Erkundung bekommt Ziel, Kette und Belohnung; PER wird Erkundungswert).
- **Skalierung:** Fundwert und Schwierigkeit folgen Gebietsrang; mit O8 entstehen D+-Fundorte automatisch.
- **Inspiration:** Breath of the Wild/Elden Ring (Sichtlinie zum nächsten Ort), Skyrim (Orte markieren Folgeorte), Sunless Sea (Gerüchte/Kartenfragmente), Ultima-Hinweisketten.
- **Test:** [Probe 9b] 5 Startstädte × 20 Seeds × PER 5/16/30, 3 Spieltage à 8 h. **Variante A** (Spur nur in 40 % der Funde): Kette stirbt nach 2,3-2,7 Orten, Gold 10-29. **Variante B** (jeder Ort gibt eine Spur): 11,2 Orte in 3 Tagen (≈ 980 Reiseminuten), PER entscheidet die Ausbeute: Gold 54/91/112, Vorräte 1,3/2,3/2,7, erfolglose Suchen 6,7/3,7/2,2. **Lehre: die Kette darf nie reißen; PER bestimmt Ertrag, nicht Fortschritt.**

### O11 Vorbeiziehendes als Faden
- **Problem:** P5.
- **Mechanik:** Ein vorbeiziehendes `trace` (Wildnis/Wald ×2 gewichtet) schreibt eine Atlas-Notiz "Spur zu X" (nächster Fundort aus O6 oder Bau einer belegten Population). Kein Abbiegen jetzt (U1-B bleibt), aber eine spätere Wahl.
- **Regelaufwand:** klein (auf O6 aufgesetzt). Nie wertvoll an sich (ENT-148): die Spur ist nur ein Hinweis.
- **Spaßgewinn:** mittel.
- **Skalierung:** über O6/O8.
- **Inspiration:** Witcher 3 (Hexersinne-Spuren), Red Dead Redemption 2 (Fremde/Spuren als spätere Missionen).
- **Test:** mit Probe 2 zählen, wie viele Reisen ein `trace` enthalten, und Anteil Spuren, die zu einem nicht besuchten Fundort führen.

### O8 D+ Lebensräume und Dungeons
- **Problem:** P8.
- **Mechanik:** Stufenfenster in `habitats.js:149` um D-Bänder erweitern ([30,33], [34,37], [38,44] ...) und Hochrisiko-Gebieten (Risiko 4, 67 Gebiete) zuweisen; regionale Dungeons D+.
- **Regelaufwand:** winzig an Regeln, groß an Inhalten.
- **Spaßgewinn:** hoch für Langzeit (sonst gibt es ab D nichts zu tun).
- **Skalierung:** ist die Skalierung.
- **Inspiration:** Gothic/Elex (gefährliche Zonen als Fortschrittsmesser), Morrowind.
- **Test:** Probe 1 erneut: Profile je Fenster; Reiseprobe auf Risiko-4-Routen mit D-Helden.

### O9 Mobilität als Fortschritt (Reittier, Kutsche, Fähre)
- **Problem:** P1, Geldsenke ab E.
- **Mechanik:** Labor aus der Reisesimulation übernehmen: Pferd 2× Fernstraße, Kutsche bezahlt; weniger Minuten = weniger Fenster. Reittier als freiwillige Senke (E-W1-A).
- **Regelaufwand:** mittel. **Spaßgewinn:** mittel. **Skalierung:** Pässe/Wildnis bleiben langsam (Pferd 4 auf Pass), damit D+-Gebiete nicht umgangen werden.
- **Inspiration:** Witcher 3 (Plötze), Mount & Blade, Kingdom Come.
- **Test:** Probe 2 mit Pferd-Geschwindigkeiten; Fenster/Trip ≈ Minuten/45.

### O10 Leichtes Wetter je Reich und Tag
- **Problem:** P6 (Tage gleichen sich).
- **Mechanik:** deterministischer Seed (Reich, Tag): klar/Regen/Nebel/Sturm verschiebt Cue-Gewichte ("weather"-Hindernis), Feuerwert (O3), Erstsicht (Nebel −), Heimlichkeit (Regen +). Keine Häufigkeitsänderung.
- **Regelaufwand:** klein. **Spaßgewinn:** niedrig bis mittel. **Skalierung:** rangneutral.
- **Inspiration:** Zelda BotW, The Long Dark (light).
- **Test:** WELT-18 war "jetzt nicht begründet"; erst nach O3/O5 prüfen, ob Wetter Entscheidungen ändert.

### O4 Proviant als freiwillige Senke
- **Problem:** P9.
- **Mechanik:** Eine Ration macht das Feuerlager zur "warmen Mahlzeit" (Erholungsbonus nur mit Ration) oder erlaubt einen Gewaltmarsch (eine Nacht ohne Erholungsverlust weiterreisen). Nie Pflicht.
- **Regelaufwand:** klein. **Spaßgewinn:** niedrig bis mittel. **Skalierung:** Preis rangneutral; Wert über % der Erholung.
- **Inspiration:** Darkest Dungeon (Proviant fürs Lager), Wildermyth.
- **Test:** Kaufquote und Erholungsgewinn je Gold in Kampagnensimulation.

### O12 Freie Feldarbeit (Sammeln, Schlingen, Kundschaften)
- **Problem:** P10, U37-21.
- **Mechanik:** Feldaktionen aus `field_action.js` ohne Vertrag in Wildgebieten: Ertrag = lokale Population/Lebensraum, verkaufbar zu Kontorpreisen; Kundschaften = Atlas-Gefahreninfo (E1-B) gegen Zeit.
- **Regelaufwand:** mittel (Missbrauchsschutz über einmal je Gebiet und Tag; kein Farm-Nerf ohne Beschluss, ENT-48 beachten).
- **Spaßgewinn:** mittel. **Skalierung:** über Population.
- **Inspiration:** Red Dead Redemption 2, Kingdom Come, Valheim.
- **Test:** Ertrag/Stunde gegen Vertragsbelohnung je Rang vergleichen.

### Verworfene oder geschwächte Ideen
- **V1 Reisetempo zügig/vorsichtig als eigener Hebel: verworfen in dieser Form.** [Probe 9a] Engine-roadPulse mit skalierten Minuten, PER 16, 5 Routen × Tag/Nacht × 240 Seeds: zügig ×0,8 → 131 min, Halt 16 %, Gefahr 12,4 %, ungesehene Gefahr/Reise 6,5 %; normal 164 min, 19,9 %, 15 %, 6,9 %; vorsichtig ×1,25 mit +20 % Erstsicht → 205 min, 27 %, 19,2 %, 7,8 %. Weil Fenster an Minuten hängen, **dominiert "zügig"**. Selbst mit +60 % Erstsicht nur 5,9 %. Tempo gehört in Reittiere (O9), nicht als Regler.
- **V2 Rastrisiko je Stunde statt je Zug:** widerspricht WELT-11 (kein zweiter Wurf) und U6-B; erzeugt mehr Unterbrechungen (Pflicht-Continues).
- **V3 Pflicht-Hunger/Erschöpfung:** Kanon §4/§10 (keine Traglast/Packverwaltung), E-W1-A.
- **V4 Zufallsschätze in der Suche:** `commands.js:2048`, WELT-24 (kein Fund ohne Weltereignis). O6 ist die zulässige Form.
- **V5 Abwählbare Reiseereignisse / Sicherheitsmodus:** WELT-11.
- **V6 Schnellreise/Teleport:** ENT-16.
- **V7 Fraktions- und Weltpolitiksimulation:** ENT-08, WELT-34.
- **V8 Mehr PULSE für mehr Spannung:** 10-30 % Halte je 3 h reichen; das Problem ist Entscheidungsarmut, nicht Ereignisarmut.
- **V9 Fristen für alle Verträge:** würde Zeit bedeutsam machen, erzeugt aber Druck gegen Spielerhoheit (§1); höchstens als optionaler Bonus ("vor Neumond") später prüfen.

### Empfehlung als Paket
1. **"Erstkontakt"-Paket (O5 + O7):** kleinste Regelmenge, größter Hebel, löst U37-25, macht PER/AGI/Gefährten/Nacht zu Werten und hält D+ spielbar.
2. **"Weg und Lager" (O1 + O3/O2):** zwei echte Reiseentscheidungen auf vorhandener Logik, Häufigkeit unverändert.
3. **"Fundorte" (O6 + O11):** füllt 148 leere Orte, macht freie Erkundung (U37-22) zum Spiel.
4. Danach Inhalte D+ (O8), Mobilität (O9), Wetter (O10), Proviant (O4), freie Feldarbeit (O12).
5. Nebenbefund zur Klärung: STA-Erholung 50 %/h (Code) vs. 25 % (Kanontext).

---

## 9 Proben (was ausgeführt wurde und was herauskam)

| # | Datei | Was | Ergebnis |
|---|---|---|---|
| 1 | `atlas_stats.mjs`, `atlas_types.mjs` | Atlas zählen, Populationsfenster | 7 Reiche, 98 Szenen, 392 Wildgebiete (Risiko 1:38, 2:129, 3:158, 4:67), 148 Fundorte, 42 Städte, 65 Dörfer, 174 Straßen; kein Populationsprofil ≥ 30 |
| 2 | `probe_travel.mjs` | 200 Seeds × 3 Tageszeiten, L1-Magier | 3-h-Reisen: 54-63 % ruhig, 15-27 % Vorbeiziehendes, 10-30 % Halt; Nacht ≈ 2× Gefahr; Fenster/Reise ≈ Minuten/45 |
| 3 | `probe_rest.mjs` | 400 Seeds, Lichtung offen vs. Überhang | 8 h: Schnitt 13,5 %/12 %, Gefahr 4,75 %, Schnitt nach 215 min; 1 h: Schnitt 8,75 %; Wache sieht 13/19 |
| 4 | `probe_routes.mjs` | 2570 Stadtpaare schnell vs. geschützt | 23 % unterschiedlich, Mehrzeit Median 25 min, Gefahrhalt Tag 33 → 30,8 %, Nacht 49 → 44,6 %; Einzelfälle −15 bis −19 Pp. |
| 5 | `tools/sim/combat.mjs` → `sim_out/` | 200 Läufe je Aufstellung | Startabstand LONG halbiert HP-Verlust (92 % → 46 %); eine Kreatur weniger ebenso |
| 6 | `probe_landmarks.mjs` | Fundorte je Stadt in Reichweite | 3,9 in 3 h, 14,8 in 8 h, nächster 92 min |
| 7 | `probe_scaling.mjs` | Stat-Modell gegen fixe/skalierte Gegenwerte | fix: 94-98 % ab D; skaliert: 59-81 % stabil |
| 8 | `probe_firstsight.mjs` | Erstsicht auf 778 Engine-Gefahrhalten | 29-86 % je nach PER und Gegenwertmodell; Gruppengrößen 1:490, 2:170, 3:87, 4:19, 5:11, 6:1 |
| 9a | `probe_pace.mjs`, `probe_pace2.mjs` | Tempo-Varianten | zügig dominiert; Hebel verworfen |
| 10 | `probe_camp.mjs` | Feuer/verdeckt bei gleicher Fensterhäufigkeit | Feuer HP 74 → 112 % (8 h); verdeckt Kampf 4,3 → 2,7/1,3 % |
| 9b | `probe_discovery.mjs`, `probe_discovery2.mjs` | Fundortkette, 3 Tage, PER 5/16/30 | Spur 40 %: Kette reißt nach 2,3-2,7 Orten; Spur immer: 11,2 Orte, Gold 54/91/112 (Zufall per `Math.random`, Prototyp) |

Grenzen der Proben: Prototypen nutzen Engine-Funktionen (roadPulse, pulseWindow, travelPlan, checkChance), aber eigene Modelle für Erstsicht, Lager und Fundorte. Der Kampfsimulator kennt keinen Hinterhalt; der Vorteil von O5 ist daher eher unterschätzt.
