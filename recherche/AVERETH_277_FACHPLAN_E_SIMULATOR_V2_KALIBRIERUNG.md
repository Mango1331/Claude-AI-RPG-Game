# Avereth – Produktnahe E-Kalibrierung auf .277: Simulator V2

**30.11.2026 · Claude · Forschungs-, Simulations- und Prüfwerkzeugauftrag. Keine Produktimplementierung, keine Änderung von Kampf-, XP-, PP-, PULSE- oder Wirtschaftswerten, keine D+-Freigabe, keine Providerrequests.** Kanon, Roadmap und Produktwerte bleiben unverändert. O-V2-1–4 und GPT-EV2-01–04 wurden am 30.11.2026 bestätigt und im Register dokumentiert (§16). Alle Zahlen sind Simulationsergebnisse oder Beispielwerte und keine Produktwerte.

**Feste Basis:** .277-Produkt `cd5a9536642524b8cb8e47140aae1e6258445928`, Prüfwerkzeug-HEAD `27bd6846c8f2d901b9a35c1a7540af19e992fba7` (Produkt identisch), isolierte Worktrees; für Gegenproben zusätzlich .276 `d2a4ba58`. Der parallele .278-Auftrag (B Paket 1, C-0) und User22 wurden nicht berührt.

[Fachplan E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) (V1-Simulator und -Rohdaten unverändert, [Belegordner](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/README.md)) · [Forschung E](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidungen E](AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Nutzerentscheidungen G](AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [.277-Abnahme](AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · **[Belegordner V2: Simulator, Rohdaten, Tabellen, Reproduktion](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md)** · [alle Tabellen](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/daten/TABELLEN_V2.md)

## Kennzeichnung

**[K]** Produkt/Kanon (in .277 belegt) · **[Z]** bestätigte Zielrichtung (ENT-Nummer) · **[X]** Simulationsergebnis oder Beispielwert, kein Produktwert · **[N]** nicht freigegebene Mechanik bzw. offene Entscheidung. Räumquoten als **W/M/R** (Warrior/Mage/Rogue als Solist bzw. Anführer), in Prozent.

<a name="kurzfassung"></a>

## 0. Kurzfassung

1. **V2 läuft durch die echten .277-Pfade (GPT-E-01) [K].** Jede Aktion Alarics geht über `playerTurn` mit der Absicht, die HUD oder Planner übergeben: erklärter Angriff, Legalitätsprobe, Initiative, Übernahme in den eigenen Zug, geordnete Haupt-/Nebenaktion, echter Hinterhalt nach der Produkt-Heimlichkeitsprobe, Gruppen über mehrere Bänder (`applyWorld`, R2-06), Beitritt alarmierter und zusätzlich angegriffener Gegner, von Kreaturen eröffnete Kämpfe. Die Gegenproben zeigen den Unterschied zu .276: First Strike 40/40 auf .276 gegen 0/40 auf .277; eine schnellere Großkatze handelt auf .277 in allen 40 Fällen zuerst; Mehrbandgruppen und K1.3-Heimlichkeit gibt es nur auf .277.
2. **Begleiter und Meisterschaft folgen den Produktbuchungen (GPT-E-02/03) [K].**
   - Jeder Begleiter ist eine eigene Person mit eigenem XP-Anteil nach tatsächlicher Teilnahme und Überleben, eigenen Aufstiegen mit eigener Punkteverteilung und eigenen PP. Wartende und Gefallene erhalten nichts; in 11 von 25 Todesfällen gab es weder XP-Anteil noch PP. Nach einer Flucht gibt es XP nur für vorher besiegte Gegner und keine PP; ein Begleiter flieht nicht mit, er bleibt wartend zurück.
   - PP kommen aus `ppAward/fightProgress/advancePp`: Affinität (z. B. Guard 15, Cleave 18 beim Warrior), offensive und defensive Qualifikation, Übertrag.
   - P5 hat insgesamt den Faktor ×1,2 gegenüber P1 (1 · 1 · 1,05 · 1,15 · 1,2).
3. **Zerlegung alt gegen neu [X]** (gleiche Etagen und Slotziehungen; mittlere Änderung der Räumquote):
   - (1) Produktpfade: −1,6 Punkte (zellweise −43 bis +20; Mages verlieren gegen Fernkampfgefolge).
   - (2) Begleiterwachstum: praktisch ±0 (kontrafaktisch 0,01 Level).
   - (3) tatsächliche PP: ±0 (F: 118 statt 127 PP je Etage, 0,83 statt 0,88 Beförderungen).
   - (4) Klassenstrategie: +9,2.
   - (5) neue Kandidatenetagen: +14,9.

   Im Mittel bestätigt V2 die V1-Kampfzahlen; groß sind die Effekte von Spielweise und Etagenaufbau.
4. **Mit Rast sind die bisherigen Kandidaten für starke Solisten kaum gefährlich [X].**
   - Mit der Klassenstrategie und auffüllender Rast vor Wächter und Boss räumen starke Solisten F_K und F_H (L11/13) sowie E_K und E_H (L26/28) zu 83–100 %.
   - Ohne Notfalltrank im Kampf (Profil KP) sind es 95–100 % ohne Tod.
   - Die Herausforderung entsteht nur durch Ressourcen- und Inhaltsdruck: ohne Rast 0–60 % in Feste und Gruft; „Kette“ (keine Rast vor Wächter und Boss) auf F_H 0–100 %; Fernkampfgefolge (Gruft-Warrior 13 %); Bär als Boss (0/48/48); schwerere Spannen F_HH (Boss 12–13: Profilband 25–100 %) und E_HH (Boss 27–28: 0–100 %).
5. **Gruppen aus 3–4 haben es leicht [X]:** auf allen Kandidaten (F_K, F_H, E_K, E_H) ohne Rast 93–100 %, kein Begleitertod. Erst F_HH/E_HH drückt eine Dreiergruppe mit schwachen Begleitern auf 63–73 %.
6. **Empfohlene erste obere F-Dungeons [X]:** die drei neuen Kandidaten (Wolfsklamm mit Bär als Wächter, Goblinfeste K2 mit Nahkampf-Leibwache, Gruft K2 mit Skelettgefolge) mit **F_H (8–10/10–11/11–12) als Standard für starke L11–13**, **F_K als Einstieg für angemessen entwickelte L9–11** (L9: 50–100 %) und **F_HH als tiefere Ebene**. O-V2-2-C bestätigt: Rastfreiheit zunächst nur als freiwillige besondere Leistung, keine erzwungene Kette in den ersten Inhalten (§16).
7. **E-Profile bleiben experimentell [X/N].** Ein L26-Solist beendet eine obere E-Etage regelmäßig **mit L30–32, also im nicht freigegebenen D-Rang**. Bei Start L26 hebt die Boss-XP über L30; bei Start L28 schon mitten in der Etage. Das Produkt deckelt `awardXp` nicht (L29 + XP → `level.up` 30, Rang D). O-V2-1-A+C bestätigt: vorhandene Progression ohne Cap erhalten, obere E-Inhalte bis zur vorbereiteten anschließenden Progressionsetappe und gesonderter Freigabe zurückstellen (§16).
8. **Meisterschaft stockt im E-Rang [K/X]:** Offensive Treffer qualifizieren im E-Rang nur gegen Gegner höchstens 2 Level unter Alaric (F-Skills im F-Rang: 4 Level). Starke E-Solisten auf Etagen 2–6 Level unter sich gewinnen deshalb **0 PP**. Ein F-Solist gewinnt ~95–130 PP und ~0,5–1 Beförderung je oberer F-Etage. Das ist Beobachtung im Sinne von E-K2, keine Änderung.
9. **Spielweise ist der größte Hebel [X]:**
   - Notfalltrank als Hauptaktion schadet (Ablation: ohne ihn in allen Zellen 100 % ohne Tod).
   - Auffüllende Rast vor Wächter und Boss nützt am meisten (ohne sie 60–90 %).
   - Zielwahl, Vorrücken auf Fernkämpfer, Kiten und Evasive Step verschieben wenig.
   - Das vorsichtige V1-Profil (V) liegt bis zu 70 Punkte unter K; das ist die Untergrenze des Vergleichsbands (O-A3-C).
10. **E1/E2 [N]:** W3-a und die E-NPC-Gewichte sind mit V2 direkt messbar. E2 braucht eine Slotbindung, die gemischte Begegnungen als eine Gruppe mit Level, Typ und Band je Mitglied bucht, unabhängig von der Artbezeichnung des Erzählers. V2 dient anschließend als Abnahmewerkzeug (§19).

<a name="auftrag"></a>

## 1. Auftrag, Basis und Abgrenzung

**Auftrag:** Simulator aus Fachplan E nach den bestätigten Entscheidungen O-A1-A … O-D2-A (ENT-162–173), GPT-E-01–07 und G1–G13 (ENT-148–160) verbessern und die geplanten oberen F-/E-Inhalte erneut kalibrieren. Forschung, Simulation und Prüfwerkzeug; keine Produktimplementierung, keine Änderung von Kampf-, XP-, PP-, PULSE- oder Wirtschaftswerten.

**Gelesen:** Arbeitsweise (01), Kanon (02; §5 Kampf und Progression einschließlich R2-05 „Kein First Strike“, R2-06, K1.3, Haupt-/Nebenaktion, Proficiency, Evolution), Forschung E und ihre Entscheidungen, Fachplan E mit den bestätigten Detailentscheidungen und GPT-E-01–07, Forschung G mit G1–G13 und GPT-G-01–07, die .277-Abnahme und die .277-Tests (`tests/v4/r277_first_strike.test.js`), dazu der vollständige V1-Simulator und seine Rohdaten.

**Feste Basis:** .277-Produkt `cd5a9536`, Prüfwerkzeuge `27bd6846` (Produkt identisch), isolierte Worktrees. Gegenproben zusätzlich auf .276 `d2a4ba58`. .278 (B Paket 1, C-0) ist nicht technisch abgenommen und keine Kalibrierbasis; V2 nimmt jeden Checkout als Argument und kann später dagegen laufen.

**Nicht berührt:** .278-Entwicklungsauftrag, User22, persönliches ST-Profil, Register, Kanon, Roadmap, Remote-Branches.

<a name="simulator"></a>

## 2. Simulator V2: was geändert wurde

V2 ist eine **neue, separate Fassung** ([simv2lib.mjs](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/simv2lib.mjs), [strategies.mjs](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/strategies.mjs)). Der V1-Simulator aus Fachplan E und alle alten Rohdaten bleiben unverändert; der Zerlegungslauf importiert V1 aus seinem Ordner.

| Bereich | V1 (Fachplan E) | V2 (dieser Bericht) | Quelle in V2 |
|---|---|---|---|
| Kampagne und Zustand | Harness-Charakter auf Runtime v3, Zustand direkt beschrieben | echte Kampagne Runtime **v4**, Ruleset 2, Planner-Pfad c; jeder Schritt als Produktereignis | `startCampaign`, `fold`, `applyEvent` |
| Kampfeinstieg | `initEncounter` mit neutralem `engage`, danach Simulator-Taktik | **erklärte Aktion** über `playerTurn`: Legalitätsprobe, `combatTurn`, `initEncounter` (R2-05: kein First Strike, echter Hinterhalt mit Opening Action), Übernahme der gewählten Aktion in den eigenen Zug; unmögliche Erklärung beginnt nichts (Core #24) | `engine.js playerTurn` |
| Haupt-/Nebenaktion | eine Aktion je Zug | **geordnete Phase** (Major + Minor in gewählter Reihenfolge, z. B. Schritt weg + Lanze, Angriff + Evasive Step) | `intent.phase` → `orderedPhase` |
| Gegner und Gruppen | Profile direkt gesetzt, Band je Gruppe direkt | **Extraktionsanwender** `applyWorld` mit `creature.new` (Anzahl, `bands` je Individuum: R2-06), Gruppenbindung, dann Slotbindung (Level, Typ, Slot) und `materialise` (Profil, Gegnerwaffen) | `v4/world.js`, `engine.js materialise` |
| Beitritt weiterer Gegner | alle Gegner von Beginn an im Kampf | `groupJoiners`: Gruppenmitglieder sofort, bei verborgenem Angreifer unaufmerksame Mitglieder erst nach der Eröffnung; zusätzlich angegriffene Ziele (frisch, Flächenangriff) | `group_combat.js`, `combatTurn` |
| Heimlichkeit | eigene Probe AGI/(AGI + 5) | **Produktprobe** `stealthEvents` über `playerTurn({kind:'stealth'})`, K1.3 (eigene Begleiter keine Beobachter) | `checks.js` |
| Von Kreaturen eröffneter Kampf | nicht modelliert | `combat.pending` → nächster `playerTurn` (der Kreaturangriff wartet auf seine Initiative) | `engine.js storyTurn` |
| Begleiter | Level an PC-Aufstiege gekoppelt, ohne eigene XP/PP | **eigene Person** (`person.new`), eigenes Level und Klasse, Bogen per `materialise`, Partymitglied (`party.member`); XP-Anteil nach tatsächlicher Teilnahme und Überleben, eigene Aufstiege mit eigener Punkteverteilung, eigene PP | `endEncounterEvents`, `awardXp`, `fightProgress` |
| Proficiency | pauschal 18 PP je benutztem Skill bei Gegner ≥ Level − 4 | **Produktbuchung** je Teilnehmer: Affinität (`ppAward`), offensiv nach tatsächlich getroffenen Zielen und Sieg, defensiv nach Bedrohung, Übertrag (`advancePp`) | `skills.js` |
| Levelaufstieg | Wachstum aus XP, **gedeckelt bei L29** | Produkt-`awardXp` **ohne Deckel**; Übertritte F→E und E→D werden gemessen und markiert; freie Punkte verteilt der Spieler (`assignStat`) | `progression.js` |
| Rast | eigene Rechnung | `recoveryEvents` für Alaric und jeden Begleiter | `v4/commands.js` |
| Tränke | `itemAction` im Kampf | im Kampf über `playerTurn({kind:'item'})` (verbraucht), außerhalb `restoreOf/restoreEffect` | `combat.js`, `v4/items.js` |
| Quest-XP | nicht modelliert | nach der Räumung getrennt: W3-a-Referenz (untere Bossgrenze, O-D1-A) → `questXp`, `splitPool`, `awardXp` | `progression.js` |
| Taten, Beute | nicht erfasst | `career.recorded`-Feats und Beuteobjekte aus dem Produkt gezählt (nur Messung) | `fightFeats`, `lootEvents` |

**Weiterhin Simulation (offen ausgewiesen):** der Etagenablauf der vorgeschlagenen E2-Struktur (feste Spannen, gemischte Gruppen, Gefolge, Startbänder; im Produkt noch nicht vorhanden), die Slotziehung (gleiches Hashschema wie `floorRun`), das PULSE-Fenster je Rast (Werte aus `rules.pulse`), die Zeit je Abschnitt (15 Minuten) und die Spielerentscheidungen. Charakteraufbau (Level, Proficiency, Ausrüstung) über das vorhandene Test-Harness (`tools/sim/combat.mjs`, `tools/sim/balance/engine.mjs`) wie in V1.

**Während der Entwicklung gefundene und behobene V2-Fehler** (Transparenz; keiner betrifft das Produkt):
1. `applyWorld` materialisiert Kreaturen außerhalb eines Dungeons sofort; die Slotbindung muss Level und Typ **vor** der Profilziehung setzen (wie `slotEntityEvents`). V2 setzt das Profil nach der Slotbindung neu.
2. Der Produktanwender bestimmt den Körperplan aus der **Artbezeichnung** (`speciesAnchor`): „goblin caster“ wurde zu `goblin`. V2 verwendet jetzt die Bezeichnung, die das Produkt auf den gewünschten Anker abbildet, und prüft den Anker nach der Erzeugung.
3. Freie Punkte nach Levelaufstiegen verteilt im Produkt der Spieler; V2 tut das jetzt nach jedem Kampf mit `assignStat` (V1 erzeugte den Charakter je Level neu).
4. Die erste Portierung der V1-Politik wich bei Flächenangriffen ab (V1 probiert sie auf jedes Ziel mit Annäherung). Jetzt wortgetreu portiert; die Zerlegung D0→D1 misst nur noch Produktpfade.
5. Gefolge derselben Art wird wie im Produkt als Neuankömmling derselben Gruppe gemeldet (`more: true`); eine zweite Ref lehnt der Anwender als unklar ab.

<a name="nachweis"></a>

## 3. Nachweis der tatsächlichen Produktpfade (Gegenproben GPT-E-01–05)

[run_checks.mjs](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/run_checks.mjs) · [checks_v2.json](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/daten/checks_v2.json). Dieselbe V2-Bibliothek gegen beide Produktstände. Wo .277 etwas geändert hat, muss das Ergebnis abweichen; sonst muss es gleich bleiben.

| Probe | .277 | .276 | Beleg für |
|---|---|---|---|
| offener erklärter Angriff, Warrior gegen Goblin (n = 40): First Strike / Alarics Angriff in Runde 0 | **0 / 0** | 40 / 40 | R2-05 |
| schnellere Großkatze, Mage erklärt Flame Lance (n = 40): erste Aktion durch den Gegner / Alaric in Runde 0 | **40 / 0** | 0 / 40 | Initiative, Übernahme in den eigenen Zug |
| Hinterhalt nach Heimlichkeitsprobe (n = 40, Chance 83,9 %): gelungen / Hinterhalt / Opening-Krit / Hinterhalt ohne gelungene Probe | 31 / 31 / 31 / 0 | 31 / 31 / 31 / 0 | echter Hinterhalt unverändert |
| geordneter Zug des Mage (Schritt weg, dann Lanze) | Minor `move`, dann Major `attack` | – | `orderedPhase` |
| eine Gruppe über zwei Bänder | SHORT + MEDIUM, eine Gruppe, beide im Kampf | Bänder nicht gesetzt, Angriff beginnt nicht | R2-06 |
| verborgener Angreifer gegen Dreiergruppe (27 gelungene Proben) | 27 Hinterhalte; in allen 27 treten die beiden anderen „alarmiert“ nach der Eröffnung bei | – | `groupJoiners` (später Beitritt) |
| Heimlichkeit nur mit eigenem Begleiter / mit Gegner | automatisch / Probe gegen den Gegner | Wurf gegen den Begleiter | K1.3 |
| zusätzlich angegriffenes Ziel einer anderen Gruppe | 1 → 3 Gegner („Wolf B joins the fight with its group“) | – | frisches Ziel + Gruppe |
| Kreatur eröffnet (Rast unterbrochen, n = 30): First Strike / Kreatur in Runde 0 | **0 / 0** | 30 / 30 | R2-05 für NPC-Angriffe |
| Begleiter: XP-Anteile | gleich verteilt (4 × 520); ein wartender Begleiter erhält nichts (3 × 693/694) | – | Teilnahme |
| Begleiter mit 3 LP vorn (n = 25) | 11 Tote, davon **0 mit XP-Anteil, 0 mit PP**; Partystatus „left“ | – | Tod schließt aus |
| Flucht Alarics (mit Begleiter) gegen drei stärkere Goblins (n = 20) | 20 entkommen; XP nur in dem einen Fall, in dem vorher ein Goblin fiel (Alaric und Begleiter je zur Hälfte); **0 PP** für beide; der Begleiter entkommt nicht mit, er bleibt im Modus „wait“ am Ort zurück | – | Flucht, fehlende Berechtigung |
| eigene Aufstiege über vier Kämpfe (Start: Alaric L11, Doran L6, Brenna L11) | Doran 6→8, Brenna 11→12, Alaric 11→12; 9 eigene Punktbuchungen der NPCs | – | individuelles Wachstum |
| PP je qualifizierter Nutzung (`ppAward`) | Warrior: Cleave 18, Guard 15, Flame Lance 9 · Mage: Lanze 18, Ward 18, Cleave 9 · Rogue: Thrust 18, Evasive 15 | – | Klassenaffinität |
| PP gegen L5-Gegner (Warrior L11) | keine | – | Qualifikation |
| Übertrag (70 + 18 PP) | Cleave P3→P4 mit 13 PP Rest; Heavy Slash P2→P3 mit 38 | – | `advancePp` |
| Guard unter Angriff | 15 PP („a defense under attack“) | – | defensive Qualifikation |
| Leistungsfaktor P1…P5 | 1 · 1 · 1,05 · 1,15 · 1,2 | – | P5 = ×1,2 gesamt |
| L29 + 2.910 XP | `level.up` 30, Rang D | – | **kein Produktcap** |

**Ergebnis:** Die geänderten .277-Pfade werden benutzt, nicht nur der Kampfkern. Die alte Vorprobe aus Fachplan E (138 identische Zeilen) bewies das nicht; V2 zeigt es durch gezielte rote Ergebnisse auf .276.

<a name="strategien"></a>

## 4. Spielerstrategien (GPT-E-04, O-A3-C)

Alle Strategien entscheiden **nur aus HUD-Informationen**: Kampfbrett (Bezeichnung, LP, Band), eigene Ressourcen und Tränke, Schadensbereich der nutzbaren Angriffe (`damagePreview`), ob eine Aktion angeboten wird (Legalitätsprobe auf einer privaten Kopie, kein Ergebnis wird gelesen) und die bisher gesehenen Treffer (wer ihn wie hart traf). Nie verdeckte Werte (ATK/DEF/Initiative der Gegner, Absichten, künftige Würfel).

| Profil | Regeln |
|---|---|
| **V** vorsichtig (V1) | Gegner nach aktuellen LP; unter 40 % LP Heiltrank, sonst Defensivskill (nicht zweimal hintereinander); Ressourcentrank unter 15 %; bei 2+ Gegnern jeder Flächenangriff auf jedes Ziel mit Annäherung; sonst bester Einzelangriff der Vorschau auf den Schwächsten; sonst ein Schritt heran |
| **A** entschlossen (V1) | wie V ohne Trank-/Defensivhauptaktion; **A0** ohne Rast |
| **AT** Tränke vor Rast (V1) | wie A; vor der Rastentscheidung Tränke außerhalb des Kampfes bis 70 % LP / 50 % Ressource |
| **AN** Notfalltrank (V1) | wie A; Heiltrank unter 25 % LP |
| **K Warrior** | tötet zuerst einen Gegner, den die Vorschau in diesem Zug sicher fällt (weniger gegnerische Aktionen), sonst den, der ihm am meisten Schaden zufügte; rückt mit Cleave auf einen Fernkämpfer vor, der ihn trifft, und trifft dabei die Gebundenen; Cleave gegen 2+ gebundene Gegner; Guard/Deflect nur in echter Gefahr (unter 45 % LP, von 2+ Gegnern in der letzten Runde getroffen, nichts tötbar); Notfalltrank, wenn der größte gesehene Treffer ihn töten könnte; Rückzug (Flucht), wenn aussichtslos (unter 15 %, kein Trank, Gegner-LP über drei seiner besten Treffer) |
| **K Mage** | Reichweite zuerst: wird er von einem gebundenen Gegner getroffen, Schritt weg (Minor) und Zauber (Major) in einem geordneten Zug; Arcane Wave gegen 2+ Gegner in einem Band; unter 30 % MP der billigste Schadenszauber, außer die Lanze tötet; Manatrank nur, wenn er nichts mehr wirken kann; Ward in echter Gefahr; gleiche Rückzugsregel |
| **K Rogue** | erklärte Heimlichkeit vor jeder Begegnung (solo; Produktprobe), Eröffnung auf den nächsten erreichbaren Gegner (echter Hinterhalt nur bei gelungener Probe); dann Tötbares bzw. Schwächstes; Angriff und danach Evasive Step (Minor, weg) in einem Zug, wenn 2+ Gegner ihn trafen oder unter 50 % LP; Fan of Blades gegen 3+ in einem Band; gleiche Rückzugsregel |
| **K Rast** | wie V1 (unter 70 % LP oder 50 % Ressource; ein Begleiter unter 70 % LP ebenso), zusätzlich vor Wächter und Boss auf 90 % auffüllen; **K0** ohne Rast |
| **KP** | K ohne Notfalltrank (der Trank kostet die Hauptaktion; Notfall = unter 30 % LP und der größte gesehene Treffer könnte töten). Oberkante des Vergleichsbands, nach der Ablation (§7.4) eingeführt |
| **KR** | KP mit Rückzug bereits unter 20 % LP, auch wenn noch Tränke da sind (nur Rückzugsprobe §7.5) |
| **Gruppen** | Alaric nach seiner K-Strategie (ohne Heimlichkeit), Begleiter nach der Produkt-KI (eigene Initiative, Ziele, Aktionen) |

**Annahme Startband (historisches Simulationsprofil, GPT-EV2-01):** Für Nahkämpfer stehen die Gegner bei Kampfbeginn auf SHORT, für den Mage auf MEDIUM (V1-Platzierung, „Startband v1“). Leises Heranschleichen außerhalb eines Kampfes läuft im Produkt über einen erzählergestützten GO-Pfad mit Detection nach bestätigter Ankunft und ist ohne Modell nicht deterministisch treibbar. V2 nimmt an, dass Alaric sich bis SHORT nähert, und wendet dort die Produktprobe an. Gegenprobe: alle Gegner auf MEDIUM. Für das Produkt gilt O-V2-3-C: tatsächliche Raumlage und Annäherung, keine automatische klassenabhängige Positionierung; typische Nah-/Fernkampfaufstellungen sind nur Orientierung.

<a name="methodik"></a>

## 5. Messung und Vergleichbarkeit

- **Gepaarte Slotziehungen:** Jede Zelle zieht ihre Etagen mit denselben Schlüsseln (`P|Etage|Spannen|c{k}` im Vergleich, `C|…` in der Kalibrierung) für alle Profile und Simulatorstufen. Die Würfel des Produkts laufen über den Kampagnenseed und sind zwischen V1 und V2 nicht identisch paarbar.
- **Stichproben:** Zerlegung F n = 60, E n = 40 (wie V1); Kalibrierung F n = 40, E n = 30; Ablation n = 30; Gegenproben 25–40 Fälle je Probe. Kein Vollraster: Varianten ändern genau eine Größe gegenüber dem Kandidaten.
- **Unsicherheit:** Räumquoten mit 95-%-Wilson-Intervall (bei n = 40 und 100 %: 91–100 %; bei n = 30: 89–100 %); Kennzahlen mit Mittel, Standardabweichung und 10/50/90-%-Quantilen in den Rohdaten.
- **Erfasste Größen je Expedition:** Ergebnis (geräumt, Tod, Rückzug, unvollständig), Kämpfe, Kampfrunden, Zeit, Rasten und Stunden, Unterbrechungen, Tränke im und außerhalb des Kampfes, verbleibende Tränke und Ressourcen, Kampf- und Quest-XP getrennt, Level und Rangübertritte (Kampf, Abschnitt), PP und Beförderungen (Produkt und V1-Regel kontrafaktisch), Begleiterverluste und -aufstiege (tatsächlich und kontrafaktisch gekoppelt), Schadensanteile und Kills (Alaric gegen Begleiter), Feats, Beuteobjekte.
- **Zerlegung der Abweichungen:** (1) Produktpfade, (2) individuelles NPC-Wachstum, (3) tatsächliche PP, (4) Strategien, (5) Etagenprofile (§6).

<a name="zerlegung"></a>

## 6. Alter gegen neuen Simulator: Zerlegung der Abweichungen

[run_compare.mjs](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/run_compare.mjs), V1-Etagen (Tierbau, Goblinfeste, Gruft) mit F_K und E_K, gleiche Slotziehungen, F n = 60, E n = 40.

| Fall (Etage, Gefolge) | D0 V1 | D1 Produktpfade | D2 + Produkt-PP | D3 + Klassenstrategie | D4 + neue Etagen |
|---|---|---|---|---|---|
| F L11 A, Tierbau ohne | 32/100/37 | 23/98/40 | 23/98/40 | 32/100/90 | 100/100/100 |
| F L11 A, Tierbau mit | 28/32/17 | 25/27/23 | 25/27/22 | 0/33/67 | 100/100/100 |
| F L11 A, Goblinfeste mit | 68/100/47 | 85/85/60 | 85/85/60 | 90/93/97 | 100/100/100 |
| F L11 A, Gruft mit | 75/97/60 | 73/98/62 | 73/98/62 | 60/100/100 | 100/100/100 |
| F L11 V, Goblinfeste mit | 22/98/3 | 28/55/12 | 28/55/12 | – | – |
| F L11 A + Heimlichkeit, Tierbau ohne | 78/93/83 | 62/97/63 | 62/97/63 | 72/100/90 | 100/100/100 |
| E L26 A, Goblinfeste mit | 30/100/38 | 40/70/53 | 40/70/53 | 48/100/100 | 100/100/100 |
| E L26 A, Gruft ohne | 55/98/50 | 50/73/50 | 50/73/50 | 50/73/100 | 100/100/100 |
| Gruppe 3 (L10, ohne Rast), Goblinfeste mit | 88/100/100 | 95/100/100 | 95/100/100 | 93/100/100 | 100/100/100 |

| Schritt | Ursache | Zellen | mittlere Änderung | Spannweite |
|---|---|---|---|---|
| D0→D1 | (1) Produktpfade, in Gruppenzellen zusammen mit (2) | 90 | −1,6 | −43 … +20 |
| D0→D1 nur Solo | (1) | 72 | −2,2 | −43 … +20 |
| D1→D2 | (3) tatsächliche PP statt pauschaler 18 PP | 90 | ±0,0 | −3 … 0 |
| D2→D3 | (4) Klassenstrategie statt V1-Politik | 72 | +9,2 | −38 … +70 |
| D3→D4 | (5) neue Kandidatenetagen (O-A2/A4/A7) | 72 | +14,9 | 0 … +100 |

- **(1) Produktpfade:** Im Mittel nahe null. Ein erklärter Angriff erfolgt nun im eigenen Initiativzug; eine unmögliche Erklärung eröffnet offen. Hinzu kommen Gruppenbindung, Gegnerbewaffnung (Monster A2) und die Produkt-Heimlichkeit. Einzelne Zellen verschieben sich deutlich: Der Mage verliert gegen Fernkampfgefolge (Goblinfeste mit Schamane, V: 98 → 55; E-Gruft: 98 → 73), Warrior und Rogue gewinnen in der Goblinfeste. Würfelströme sind zwischen V1 und V2 nicht paarbar; Unterschiede unter etwa 15 Punkten liegen bei n = 60 im Rauschen.
- **(2) Begleiterwachstum:** Gleich verteilte XP lassen Begleiter so schnell wachsen, wie die Kopplung es angenommen hatte (Abstand 0,01 Level je Expedition). Der Unterschied liegt in Teilnahme, Tod und Abwesenheit, nicht im Tempo.
- **(3) PP:** F-Solo 118 PP und 0,83 Beförderungen je Etage (V1-Regel 127/0,88). E-Solo L26 0 PP (V1-Regel 20): Im E-Rang qualifizieren offensive Treffer nur gegen Gegner höchstens 2 Level unter Alaric (`challenge.levels_below` 2), die Regel „−4“ gilt nur für F-Skills im F-Rang. Auf die Räumquote wirkt das nicht.
- **(4) Strategie:** der größte Einzelhebel neben den Etagen. Die großen Gewinne betreffen den Rogue (Heimlichkeit, Evasive Step; bis +70 im E-Tierbau mit Gefolge). Die Verluste (bis −38, Mage im E-Tierbau mit Gefolge; Warrior im F-Tierbau mit Gefolge 25 → 0) treten bei schweren Bossen auf. Wahrscheinlichster Grund ist der Notfalltrank der K-Fassung: Ohne ihn räumt K auf den neuen Etagen überall (§7.4). Auf den V1-Etagen wurde das nicht gesondert geprüft.
- **(5) Etagen:** Die neuen Kandidaten (Bär als Wächter, Nahkampfgefolge, 1–2 gleichzeitige Gegner) sind bei gleichen Spannen deutlich leichter als die V1-Etagen. Das ist von O-A2/A4/A7 so gewollt.

<a name="kalibrierung-f"></a>

## 7. Kalibrierung der oberen F-Etagen

[run_calib.mjs](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/run_calib.mjs), n = 40 je Zelle, Startband v1, drei neue Kandidaten aus [floors_v2.json](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/floors_v2.json). Starker Solist: L11 bzw. L13, F-superior-Waffe, F-fine-Rüstung, Startskills P3, zwei gelernte Techniken P2, je 3 Heil- und Ressourcentränke.

### 7.1 Vergleichsband der Spielweisen (O-A3-C)

| Etage | Spannen | Level | V | A | K | KP | K0 ohne Rast | Kette |
|---|---|---|---|---|---|---|---|---|
| Wolfsklamm | F_K | 11 | 100/100/43 | 100/100/100 | 100/100/100 | 100/100/100 | 88/100/68 | 88/100/68 (K) |
| Wolfsklamm | F_H | 11 | 33/100/38 | 98/100/100 | 100/100/100 | 100/100/100 | 0/65/60 | 5/80/63 (KP) |
| Wolfsklamm | F_HH | 11 | 28/100/3 | 63/100/73 | 63/100/100 | 100/100/100 | – | – |
| Goblinfeste K2 | F_K | 11 | 80/100/30 | 98/100/68 | 100/100/100 | 100/100/100 | 0/0/0 | 3/33/30 (K) |
| Goblinfeste K2 | F_H | 11 | 60/73/23 | 100/88/70 | 100/83/95 | 100/100/100 | 0/0/0 | 0/5/0 (KP) |
| Goblinfeste K2 | F_HH | 11 | 20/78/0 | 70/80/25 | 60/18/88 | 83/85/98 | – | – |
| Gruft K2 | F_K | 11 | 70/100/5 | 100/100/100 | 100/100/95 | 100/100/100 | 0/8/33 | 83/100/78 (K) |
| Gruft K2 | F_H | 11 | 38/93/3 | 98/100/73 | 83/100/80 | 95/100/98 | 0/0/10 | 80/100/65 (KP) |
| Gruft K2 | F_HH | 11 | 20/68/0 | 50/98/40 | 48/55/53 | 50/100/98 | – | – |

L13 ist in allen Spannen 1–2 Stufen leichter (F_HH mit KP 98–100); alle Zeilen in den [Tabellen](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/daten/TABELLEN_V2.md). Ausgangswerte: F_K Diener 7–9/Wächter 9–10/Boss 10–11, F_H 8–10/10–11/11–12, **F_HH 9–11/11–12/12–13** (neu geprüft).

**Lesart:**
- **Mit Rast und vernünftiger Spielweise (A, K, KP)** ist F_K für starke L11-Solisten aller Klassen sicher, F_H fast sicher (Ausnahmen: Gruft-Warrior 83 %, Feste-Mage 83 % mit K).
- **Die echte Herausforderung liegt bei F_HH:** Dort bilden die Spielweisen ein breites Band (V 0–100, A 25–100, KP 50–100).
- **Ressourcenmanagement entscheidet:** Ohne Rast scheitern Feste und Gruft fast immer; die Klamm verlangt wenig Rast. Rasten je Räumung: 1,2–3,4; Unterbrechungen höchstens 0,07 je Expedition (Dungeon-PULSE unverändert, ENT-59).
- **Zeit:** 3,6–14,2 Stunden je Räumung (überwiegend Rast). Restliche LP bei Abschluss 14–78 %, verbleibende Tränke 4,9–6 von 6.

### 7.2 Varianten (je genau eine Änderung, F_K, K)

| Variante | Wolfsklamm L11 | Goblinfeste L11 | Gruft L11 | Bewertung |
|---|---|---|---|---|
| Kandidat | 100/100/100 | 100/100/100 | 100/100/95 | – |
| ohne Gefolge | 100/100/100 | 100/100/100 | 100/100/100 | Nahkampfgefolge kostet kaum etwas |
| Fernkampfgefolge (Schamane, Geist auf LONG) | – | 75/95/95 | **13**/80/88 | trifft den Warrior hart (O-A7-A bestätigt) |
| 2–3 statt 1–2 Diener | 100/100/100 | 100/100/100 | 100/100/88 | mehr Rasten (1,9–3,8 statt 1,2–3,3), kaum mehr Risiko |
| 6 statt 5 Abschnitte | 100/100/100 | 100/100/100 | 100/100/100 | Länge allein erzeugt keinen Druck |
| 4 Abschnitte | 100/100/100 | 100/93/100 | 93/100/100 | – |
| Bär als Boss (V1-Tierbau-Prinzip) | **0/48/48** | – | – | O-A2-A bestätigt: Bär als Wächter, nicht als Boss |
| Kette (keine Rast vor Wächter und Boss) | 88/100/68 | **3/33/30** | 83/100/78 | stärkster Ressourcenhebel |

**Startband:** Stehen alle Gegner bei Kampfbeginn auf MEDIUM statt in Nahkampfnähe, sinkt nur die Gruft für den Warrior (L11: 100 → 83 %, E-Gruft: 47 %); sonst kaum Wirkung.

### 7.3 Angemessen entwickelte, nicht starke Solisten (F fine, Skills P2, F_K)

| Etage | L7 K | L7 A | L9 K | L9 A |
|---|---|---|---|---|
| Wolfsklamm | 58/65/65 | 38/70/35 | 100/100/100 | 68/100/80 |
| Goblinfeste K2 | 35/23/78 | 43/55/3 | 75/55/93 | 68/88/38 |
| Gruft K2 | 23/65/35 | 15/53/0 | 50/95/83 | 60/100/35 |

F_K ist für angemessen entwickelte L9-Charaktere eine echte, meist lösbare Aufgabe, für L7 meist zu schwer. Damit ist F_K der passende Einstieg in die obere F-Hälfte.

### 7.4 Welche Teile der Klassenstrategie wirken (Ablation, n = 30)

| Baustein entfernt | Wirkung (Räumquote; Tod) |
|---|---|
| Notfalltrank im Kampf | **überall besser**: alle geprüften Zellen 100 % ohne Tod (K vorher z. B. E-Gruft-Warrior 93, Feste-E_H-Mage 87) |
| auffüllende Rast vor Wächter und Boss | **schlechter**: 60–90 % (Mage E-Gruft 97 → 60) |
| Defensivskill in echter Gefahr | ohne Wirkung |
| Bedrohung statt Schwächstem als Ziel | ohne Wirkung |
| Vorrücken auf Fernkämpfer (Warrior) | ohne Wirkung in den geprüften Zellen |
| Kiten (Mage) | ohne Wirkung |
| Evasive Step als Nebenaktion (Rogue) | leicht schlechter ohne ihn (83–93 statt 90–100) |

Ein Heiltrank stellt bei L11 rund 13 % der LP her und kostet die ganze Hauptaktion. Als Notfallaktion schadet er auch dann, wenn er nur bei drohendem Tod getrunken wird. Das bestätigt Fachplan E §A7 mit Produktpfaden. Keine Änderung der Tränke (O-A5-A); Beobachtung in E0.

### 7.5 Rückzug

Die erste Rückzugsregel (unter 15 % LP und kein Trank mehr) löste nie aus, weil starke Solisten Tränke tragen. Mit Rückzug unter 20 % LP trotz Tränken (KR):

| Variante | Warrior KP → KR (Tod · Rückzug) | Mage | Rogue |
|---|---|---|---|
| Kette, Goblinfeste | 98 · 0 → 43 · **55** | 68 · 0 → 60 · 8 | 70 · 0 → 8 · **63** |
| Bär als Boss, Wolfsklamm | 65 · 0 → 58 · 8 | 0 · 0 → 0 · 0 | 10 · 0 → 10 · 0 |
| Fernkampfgefolge, Gruft | 83 · 0 → 80 · 3 | 13 · 0 → 13 · 0 | 13 · 0 → 5 · 8 |

Die Produktflucht gelingt, wenn sie rechtzeitig versucht wird. Gegen schwere Einzeltreffer (Bär) und Beschuss aus der Distanz kommt der Tod meist innerhalb einer Runde nach dem Unterschreiten der Schwelle.

<a name="kalibrierung-e"></a>

## 8. Kalibrierung der oberen E-Etagen (experimentell)

n = 30 je Zelle. Starker E-Solist: L26 bzw. L28, E-superior-Waffe, E-fine-Rüstung, Klassenrichtung, Startskills P4, Hauptskill rank-evolviert (P5), eine E-Technik (P3), E-Tränke.

| Etage | Spannen | Level | A | K | KP | K0 ohne Rast | Kette (KP) |
|---|---|---|---|---|---|---|---|
| Wolfsklamm | E_K | 26 | 100/100/100 | 100/100/100 | 100/100/100 | 27/87/100 | – |
| Wolfsklamm | E_H | 26 | 100/100/97 | 100/100/100 | 100/100/100 | 0/0/100 | 0/20/100 |
| Wolfsklamm | E_HH | 26 | 73/100/87 | 67/100/100 | 100/100/100 | – | – |
| Goblinfeste K2 | E_K | 26 | 100/100/83 | 100/100/100 | 100/100/100 | 0/0/0 | – |
| Goblinfeste K2 | E_H | 26 | 70/77/23 | 97/87/90 | 100/100/100 | 0/0/0 | 0/0/47 |
| Goblinfeste K2 | E_HH | 26 | 33/63/0 | 40/43/83 | 77/67/100 | – | – |
| Gruft K2 | E_K | 26 | 100/100/100 | 93/97/100 | 100/100/100 | 0/0/80 | – |
| Gruft K2 | E_H | 26 | 97/77/53 | 23/70/100 | 97/100/100 | 0/0/33 | 33/57/100 |
| Gruft K2 | E_HH | 26 | 70/73/27 | 0/3/97 | 67/97/100 | – | – |

Ausgangswerte E_K 20–22/22–23/23–24, E_H 22–24/24–25/25–26, **E_HH 24–26/26–27/27–28** (neu geprüft); L28 und weitere Zeilen in den Tabellen. Angemessen entwickelter E-Charakter (L25, E fine, P3) auf E_K mit K: 80–100 %. Ohne Gefolge, E_L und Startband MEDIUM in den Tabellen.

**Lesart:** E_K und E_H verhalten sich wie F_K und F_H. Mit Rast und vernünftiger Spielweise sind sie fast sicher; E_HH ist die echte Herausforderung (A und K je 0–100, KP 67–100). Ohne Rast scheitert in Feste und Gruft fast jeder; die Rogue-Strategie (Heimlichkeit, Evasive Step) trägt im E-Band am weitesten (K0 Klamm E_H 100 %). **Jede E-Zahl steht unter dem Vorbehalt der E→D-Grenze (§13).**

<a name="klassen"></a>

## 9. Bewertung der drei Klassen

| Klasse | Stärken | Schwächen | Empfehlung für Inhalte |
|---|---|---|---|
| **Warrior** | robust gegen Nahkampfgruppen, Cleave gegen gebundene Gegner, mit Rast auf F_K/F_H/E_K sicher | **schwere Einzelbosse** (Bär als Boss 0–35 %), **Fernkämpfer/Magie** (niedrige MDEF; Fernkampfgefolge Gruft 13–18 %), stärkste Abhängigkeit von Rast und Spielweise (V bis 20 %) | Bär nur als Wächter, Fernkampfgefolge erst in tieferen Ebenen (O-A2/A7 bestätigt) |
| **Mage** | Reichweite: bester Solist der Spielweisen V und A (V: 68–100 %), Bär-Boss 48–100 %, verlässlich ohne Hinterhalt | Ressource MP ohne Rast (K0 0–65 %); verliert im echten Pfad gegen Fernkampfgefolge (Zerlegung: V1-Goblinfeste mit Schamane, V 98 → 55; Variante Fernkampfgefolge Gruft 80 %) | keine Sonderregel; Fernkampfgefolge differenziert |
| **Rogue** | Produkt-Heimlichkeit (Chance rund 84 % je Begegnung gegen Wahrnehmung 5), danach echter Hinterhalt; Evasive Step als Nebenaktion; im E-Band ohne Rast am stärksten | ohne Spielweise mit Heimlichkeit und Fokus schwach (V meist 0–53 %), schwere Einzelbosse (Bär-Boss 48 % mit K) | Ankunft auf Nahkampfdistanz (Startband) und Heranschleichen natürlich prüfen |

Nicht jede Etage passt zu jeder Klasse (Auftrag): Die Wolfsklamm ist für alle drei geeignet, die Goblinfeste mit Fernkampfgefolge differenziert stärker, die Gruft verlangt vom Warrior mehr.

<a name="gruppen"></a>

## 10. Bewertung der Gruppen

n = 40 (F) bzw. 30 (E), **ohne Rast** (K0), Anführer F L10 fine/P2 bzw. E L25 E-fine/P3; Begleiter nach Zusammensetzung.

| Zusammensetzung (Anführer zuerst) | F_K | F_H | F_HH | E_K/E_H | E_HH | Alarics Schadensanteil | Begleiter-Aufstieg je Etage (Summe aller Begleiter) |
|---|---|---|---|---|---|---|---|
| Warrior + Mage + Rogue (L10 bzw. L25) | 100 | 100 | 88–100 | 100 | 100 | 0,34 | 3,9 Level |
| Mage + 2 Warrior | 100 | 100 | – | – | – | 0,31 | 3,9 |
| Rogue + Warrior + Mage | 100 | 100 | – | – | – | 0,50 | 3,9 |
| Vierergruppe | 100 | 100 | – | 100 | – | 0,25 | 3,1 |
| schwache Begleiter (L8 bzw. E L22, Vorlage) | 100 | 98–100 | **73–100** | 93–100 | **63–100** | 0,37 | 4,3 |
| starke Begleiter (L12 fine) | 100 | 100 | – | – | – | 0,28 | 2,6 |

- **Ziel erfüllt:** Gruppen aus 3–4 räumen alle Kandidaten ohne Rast, ohne Begleitertod. Erst F_HH/E_HH mit schwachen Begleitern in der Goblinfeste kostet Erfolg und Begleiter (0,10–0,23 Tote je Expedition).
- **Wachstum (GPT-EV2-02):** Die ausgewiesenen 2–6 Levelaufstiege und 110–250 PP je Etage sind aggregierte Begleitersummen, keine individuellen Mittelwerte. Schwächere Begleiter können aufgrund niedrigerer Schwellen schneller aufsteigen; individuelles Wachstum wird über Produktbuchungen abgebildet. Je Begleiter und als Gruppensumme getrennt ausweisen. Ein L10-Anführer erreicht im Mittel L12; als Solist wären es L15–16.

<a name="empfehlung-f"></a>

## 11. Empfohlene erste obere F-Dungeons [X]

Alle drei als **neue eigenständige Dungeons** (O-A1-A), je eine Kandidatenebene und eine tiefere Ebene (O-A6-C), mit überwiegend 1–2 gleichzeitigen Gegnern je Abschnitt (O-A4-A) und gelegentlichem Nahkampfgefolge (O-A7-A):

| Dungeon | Ebene 1 (Einstieg obere F-Hälfte) | Ebene 2 (Kern) | Ebene 3 (optional, tiefer) | Abschnitte | Boss und Gefolge | Begründung |
|---|---|---|---|---|---|---|
| **Wolfsklamm** | F_K | F_H | F_HH | Rudel 1–2 · Keiler · Großkatze · **Bär als Wächter** · Leitwolf | Leitwolf (Boss) + ein Wolf (SHORT) | für alle Klassen geeignet; Bär als Einzelgegner statt Boss (Bär-Boss: Warrior 0 %) |
| **Goblinfeste K2** | F_K | F_H | F_HH | Späher 1–2 · Goblin + Schamane (2 gleichzeitig, Schamane LONG) · Krieger 1–2 · Häuptling (Wächter) | Kriegsherr + Leibwache (Nahkampf, SHORT) | Ressourcenetage: ohne Rast 0 %, mit Rast 98–100 %; Fernkampf nur im Trupp |
| **Gruft K2** | F_K | F_H | F_HH | Gebeine 1–2 · Ghule 1–2 · Skelett + Totengeist (LONG) · Ghul | Gruftherr (Ghul) + ein Skelett (SHORT) | verlangt vom Warrior mehr; Geist als Fernkämpfer im Abschnitt, nicht beim Boss |

**Zuordnung zum Charakter (Orientierung, keine Sperre):** Ebene 1 für angemessen entwickelte L9–11, Ebene 2 für starke L11–13, Ebene 3 für starke L12–14 oder Gruppen. Die Quest-XP einer Räumung folgen W3-a: Ebene 1 Boss 10 → 1.500 XP, Ebene 2 Boss 11 → 1.650 XP, Ebene 3 Boss 12 → 1.800 XP (standard).

**Was den Solisten wirklich fordert:** nicht die Gegnerzahl, sondern Rastmöglichkeit, schwere Einzelgegner, Fernkämpfer und die Spannen ab F_HH. Eine rastlose Strecke war im Experiment der wirksamste Ressourcenhebel. O-V2-2-C bestätigt jedoch freiwillige Rastfreiheit als Tat statt erzwungener Abschnittskette; spätere bewusst gestaltete Ausnahmen nur nach natürlichen Belegen und gesonderter Entscheidung. Tatsächliche Gefahren und räumliche Umstände bleiben wirksam.

<a name="empfehlung-e"></a>

## 12. Experimentelle E-Dungeonprofile [X/N]

Dieselben drei Dungeonformen mit **E_K (20–22/22–23/23–24) als Einstieg, E_H als Kern und E_HH (24–26/26–27/27–28) als tiefere Ebene**. Quest-XP W3-a: Boss 23 → 3.450, 25 → 3.750, 27 → 4.050 XP (standard). Vor einer Freigabe:
1. **E→D-Grenze bestätigt (O-V2-1-A+C):** bestehende Progression ohne künstliches Cap bleibt. Obere E-Inhalte bis zur vorbereiteten anschließenden Progressionsetappe und gesonderter Freigabe zurückstellen. E2 beginnt mit oberen F-Inhalten; E-Profile bleiben experimentell.
2. **Meisterschaft:** Auf diesen Etagen gewinnen E-Solisten keine PP (Regel „höchstens 2 Level darunter“). Wenn E-Etagen Skillentwicklung tragen sollen, müssen sie näher am Spielerlevel liegen; dann steigen Risiko und XP (Beobachtung E-K2, keine Regeländerung).
3. **Natürlicher E-Beleg** fehlt weiterhin.

<a name="fortschritt"></a>

## 13. Fortschritt und Ranggrenzen (GPT-E-05)

| Fall (K mit Rast, Kandidat, nur geräumte Läufe) | Start | Kampf-XP | Quest-XP (W3-a) | Ende | Übertritt im Kampf Nr. | PP | Beförderungen | Zeit |
|---|---|---|---|---|---|---|---|---|
| F-Solo, Wolfsklamm F_K | 11 | 5.110 ± 156 | 1.500 | 15,8 | F→E bei 40–75 % (Kampf 5) | 95–113 | 0,8–1,0 | 6–8 h |
| F-Solo, Goblinfeste K2 F_K | 11 | 5.730–5.920 | 1.500 | 16,0 | F→E bei 100 % (Kampf 5) | 99–128 | 0,8–1,0 | 8–12 h |
| F-Solo, Gruft K2 F_K | 11 | 4.600–5.200 | 1.500 | 15,2–15,5 | F→E bei 18–52 % (Kampf 5) | 98–117 | 0,5–1,0 | 4–11 h |
| F-Solo L13 | 13 | | | 16,2–17,0 | F→E bei 100 % (Kampf 3–5) | | 0–0,7 | |
| E-Solo, alle drei E_K | 26 | 11.000–15.000 | 3.450 | **30,5–32** | **E→D** bei 53–100 % (Kampf 5) | **0** | **0** | 3–13 h |
| E-Solo L28 (E_K, E_H) | 28 | | | 31–33 | **E→D** bei 63–100 % (Kampf 2,5–4,4) | 0 | 0 | |
| F-Gruppe 3 (Anführer L10) | 10 | | | 12 | – | | | |

- **Machtrang und Gildenrang sind getrennt [K]:** Ein starker F-Solist überschreitet in einer einzigen oberen F-Etage oft die E-Grenze (Machtrang). Gildenrang und Beförderung bleiben an fünf vollständige Verträge plus Machtrang gebunden (N14). Die Simulation bucht keine Verträge; die Quest-XP (W3-a) kommt als getrennte, nachfolgende Vergütung hinzu und macht 20–30 % des Etagenfortschritts aus.
- **L29 ist kein Produktcap:** `awardXp` steigt weiter, `level.up` meldet Rang D. **Bei Start L26 hebt die Boss-XP über L30; die Etage wird vollständig im E-Rang gespielt. Bei Start L28 geschieht der Übertritt mitten in der Etage, die restlichen Kämpfe laufen dann im nicht freigegebenen D-Rang.** V2 rechnet ab L30 mit den linearen Produktformeln weiter, ohne D-Ausrüstung oder -Skills zu erfinden, und markiert diese Läufe (`dCross`). Optional beendet `stopAtD` die Expedition am Übertritt. Ergebnisse jenseits L30 sind kein Beleg für D-Balance. GPT-EV2-03: `dCross` erfasst im archivierten V2 nur Kampf-Level-ups; ein Übertritt erst bei der simulierten Quest-XP kann fehlen. Auch die Quest-XP-Teilnehmerliste ist vereinfacht; die Werte sind keine Abnahme des tatsächlichen Vertragsabschlusses. Bei E1/E2 gezielt korrigieren, getrennte Übergänge ausweisen.
- **Keine vorsorglichen Nerfs** (E-D1, GPT-E-05); die Daten begründen die bestätigte Richtung O-V2-1-A+C.
- **Meisterschaft:** F: rund eine Beförderung je oberer Etage; nach dem F→E-Übertritt gilt die strengere E-Qualifikation. E: keine Beförderung auf Inhalten 2–6 Level unter dem Spieler. Begleiter: 110–250 PP als Summe der Begleiter je Gruppenetage, auf mehrere Skills verteilt. Individuelle Werte nicht aus dieser Summe ableiten.

<a name="g-schnittstelle"></a>

## 14. Taten, Gruppenbeiträge und Schnittstelle zu G (GPT-E-06, GPT-E-07)

**Nur gemessen, keine Klassenwirkung (O-B1 offen).** V2 zählt die Feats, die das Produkt nach jedem Kampf bucht (`career.recorded`), und misst Beiträge aus den Kampfprotokollen: Schadensanteil Alarics gegenüber den Begleitern und Kills. Erlittene Treffer oder hypothetische Zielwahl werden nicht als Schutzleistung gewertet (GPT-E-06). Schutz anderer und Kontrolle existieren als Mechanik weiterhin nicht (alle Defensivwirkungen wirken auf den Handelnden).

**G (GPT-E-07):** Die Kandidatenetagen sind „neue eigenständige Dungeons“ (O-A1-A) und damit natürliche Träger eines Gründungsmerkmals (G4-B) oder einer Weltankerverknüpfung (G2-B); E liefert die Spannen-, Gefolge- und Bosskalibrierung, G das Besondere. Freiwillige Erschwernisse („allein“, „ohne Rast“) sind als Taten aus tatsächlicher Leistung messbar (G10-B): V2 kennt beide Zustände (Solo, K0). Seltene Individuen (G3-B) und Unikatmerkmale (G5-B) verändern einzelne Begegnungen und Gegenstände. Der parallel veröffentlichte [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) ordnet neue Dungeons mit Gründungsmerkmal (G-M6) und Bosssignaturen (G-L5) der E2-Kalibrierung zu und nennt seine Werte Ausgangswerte vor der E-Kalibrierung. V2 ist dafür das Werkzeug (ein Slot mit Variation bzw. ein Ausrüstungsprofil). Gerechnet wurde das hier nicht, weil die konkreten Merkmale erst mit G-M6 entstehen. Keine konkurrierenden Systeme.

<a name="balancefragen"></a>

## 15. Offene Balancefragen (Beobachtungen, keine Änderung)

| Nr. | Frage | Befund V2 | Nächster Schritt |
|---|---|---|---|
| B-1 | Wie viel Druck soll eine obere F-Etage auf einen starken Solisten ausüben, der rasten darf? | Mit Rast räumen K/KP die Kandidaten F_K und F_H zu 83–100 %; Druck entsteht nur aus Ressourcen (K0, Kette), schweren Einzelgegnern, Fernkampfgefolge und F_HH | Zielband mit natürlichen Läufen festlegen (§18); Hebel nach O-V2-2 und O-V2-4, nicht über Werte |
| B-2 | Ist die Warrior-Schwäche gegen Fernkämpfer und Magie Klassenprofil oder Ungleichgewicht? | Fernkampfgefolge Gruft: Warrior 13–18 %, Mage 80–88 %, Rogue 88 %; Startband MEDIUM: E-Gruft-Warrior 47 % | nur messen; Gestaltung über Gefolgezeitpunkt (O-V2-4) |
| B-3 | Warum hilft Kiten dem Mage kaum? | Ablation „noKite“ ohne Wirkung; Fernkämpfer treffen über jedes Band, Nahkämpfer schließen im eigenen Zug auf | Beobachtung; keine Positionsregel ableiten |
| B-4 | Tränke als Notfallhandlung | Heiltrank ≈ 13 % LP bei L11 für die ganze Hauptaktion; der Notfalltrank senkt die Räumquote in allen geprüften Zellen | O-A5-A: unverändert, in E0 beobachten, ob natürliche Spieler Tränke so nutzen |
| B-5 | Meisterschaft im E-Rang | 0 PP für E-Solisten auf Inhalten 2–6 Level darunter; F-Solisten ~1 Beförderung je Etage | E-K2: beobachten; bei E2-Spannen berücksichtigen (§12) |
| B-6 | Fortschrittstempo der oberen F-Hälfte | starker L11-Solist +4–5 Level je Etage (Quest-XP 20–30 % davon), F→E-Übertritt in einer Etage bei 18–100 % | keine vorsorglichen Nerfs (GPT-E-05); natürliche Belege abwarten |
| B-7 | Begleiter holen auf | Gruppensummen der Begleiter: L8-Gruppe +4–6, L12-Gruppe +2–4 Level je Etage; nicht je Person (GPT-EV2-02) | Produktverhalten; in natürlichen Gruppenläufen bestätigen |
| B-8 | Stärke der Rogue-Heimlichkeit im E-Band | Rogue räumt E-Klamm E_H ohne Rast zu 100 %, Warrior und Mage 0 % | Beobachtung; Heranschleichen ist angenommen (§4, §17) |

<a name="nutzerentscheidungen"></a>

## 16. Bestätigte Nutzerentscheidungen und GPT-Gegenreview

**Nutzerbestätigung 30.11.2026:** O-V2-1 A+C, O-V2-2 C, O-V2-3 C, O-V2-4 C sowie GPT-EV2-01–04. Die Buchstaben beziehen sich auf die Varianten des GPT-Gegenreviews. Keine zusätzliche Produktimplementierung. Bestehende E- und G-Entscheidungen gelten weiter.

### O-V2-1-A+C – Bestehende Machtrangprogression erhalten, obere E-Inhalte zurückstellen

Kein künstlicher Levelcap bei L29, keine XP-Kürzung oder aufgeschobene XP: vorhandene Level-/Machtrangprogression bleibt auch bei L30 erhalten. Keine Freigabe von D-Skills, D-Ausrüstung, D-Aufträgen, D-Dungeons oder weiteren D+-Mechaniken. E2 zunächst mit neuen oberen F-Dungeons; obere E-Dungeons bleiben experimentell und werden erst nach Vorbereitung der anschließenden Progressionsetappe und gesonderter Nutzerfreigabe regulär eingeführt. Untere/mittlere E-Inhalte können getrennt geprüft werden. Machtrang und Gildenrang getrennt. [ENT-187](../ideenregister/REGISTER.md#ent-187).

### O-V2-2-C – Rastfreiheit zunächst als freiwillige besondere Leistung

Keine erzwungene rastlose Abschnittskette als Designregel der ersten neuen Dungeons. Freiwillig ohne Rast erbrachte bedeutsame Leistung im gemeinsamen D/E/G-Tatenbuch erfassen, auch ohne vorherige Erklärung; maßgeblich gesamte Expedition, einschließlich vorübergehender Ausreise. Tatsächliche Gefahren oder glaubwürdige räumliche Umstände können Rast erschweren, nicht eine unsichtbare Sperre. Gezielte rastlose Strecken erst nach natürlichen Belegen und gesonderter Entscheidung; kein Bonus oder Klassenwirkung. [ENT-188](../ideenregister/REGISTER.md#ent-188).

### O-V2-3-C – Gegnerpositionen aus Szene und tatsächlicher Annäherung

Startbänder je Individuum/Teilgruppe aus Raum, Gegnern und tatsächlicher Annäherung; SHORT für Nahkämpfer und MEDIUM/LONG für Fernkämpfer nur typische Orientierung, keine universelle Regel. Keine automatische Positionierung anhand von PC-Klasse, Level oder Stärke. E2-Content mit festen plausiblen Aufstellungen und echter Ankunft/Annäherung prüfen; R2-06 gemeinsame Gruppe über mehrere Bänder bleibt. [ENT-189](../ideenregister/REGISTER.md#ent-189).

### O-V2-4-C – Fernkampfgefolge nach tatsächlicher Schwierigkeit und Ökologie

Erste Einführung weiterhin gelegentlich passendes Nahkampfgefolge (O-A7-A); Fernkampfgefolge später bei anspruchsvolleren Varianten abhängig von Dungeon, Bosskörperplan, Gesamtschwierigkeit, Zahl gleichzeitiger Gegner und natürlichen Belegen. Keine universelle Etagen- oder Ranggrenze; passende Goblin-/Schamanenkombination auch im F-Rang später möglich. Keine obligatorischen Gefolgsleute oder PC-Skalierung. [ENT-190](../ideenregister/REGISTER.md#ent-190).

## 16.1 Bestätigte GPT-Präzisierungen

### GPT-EV2-01 – Startbandannahmen der Simulation von Produktregeln trennen

V2 setzt in startBand v1 gewöhnliche Gegner für Warrior/Rogue auf SHORT und für Mage auf MEDIUM. Das ist eine experimentelle Annäherungsannahme, keine klassenabhängige Weltregel. Bei E2 tatsächliche szenenabhängige Startbänder/Annäherung verwenden; gezielte Vergleiche bei gleicher Ausgangslage zwischen Klassen. Kein erneutes großes Simulationsraster erforderlich. [ENT-191](../ideenregister/REGISTER.md#ent-191).

### GPT-EV2-02 – Individuelles Begleiterwachstum getrennt von Gruppensummen ausweisen

V2 companionLevelGain und ppByCompanion summieren die Aufstiege bzw. PP aller Begleiter. Gesamtwerte, individuelle Werte und Mittel je Begleiter getrennt ausweisen, Nenner/Teilnehmer und Umgang mit Gefallenen/Abwesenden transparent machen. Individuelle Produktbuchungen unverändert, keine aus Summen abgeleitete individuelle Wachstumsbehauptung. [ENT-192](../ideenregister/REGISTER.md#ent-192).

### GPT-EV2-03 – Rangübertritte aus Kampf- und Quest-XP getrennt vollständig erfassen

V2 dCross erfasst bislang Kampf-Level-ups, nicht alle Übertritte bei anschließender Quest-XP. Bei E1/E2-Abnahme Übergänge durch Kampf und tatsächliche Vertragsabrechnung getrennt erfassen (F→E und E→D), tatsächliche Questteilnahme, Berechtigung und Teilung über Produktpfad statt vereinfachter Liste handelnder Begleiter. Nach E→D keine Balanceaussage über nicht freigegebene D-Inhalte; kein XP-Eingriff. [ENT-193](../ideenregister/REGISTER.md#ent-193).

### GPT-EV2-04 – Gemischte Dungeonbegegnungen am echten Slotpfad abnehmen

V2 verbindet verschiedene Arten teilweise durch synthetisches entity.updated group; dies ist ein Strukturvorgriff und kein Beweis der E2-Produktintegration. Bei E2 echte Slot-, Gruppen- und Encounterpfade inklusive Level/Typ/Band je Mitglied, Ankerarten, Gefolge, Auflösung, Räumung und Wanderbindung prüfen; wichtigste V2-Kalibrierfälle auf technisch abgenommenem Zielstand wiederholen. Bestehende Einstiegsetagen unverändert; kein weiteres umfassendes Forschungsraster. [ENT-194](../ideenregister/REGISTER.md#ent-194).

**Abnahme bei E1/E2:** gezielte Wiederholung der relevanten Kalibrierungsfälle am echten Produktpfad. Keine erneute umfassende Simulatorforschung. Rohdaten, Skripte und experimentelle Quoten bleiben unverändert; die Prüfgrenzen sind ausdrücklich zu beachten. Die Beobachtungen zu Tränken, PP-Tempo und natürlicher E-Wirtschaft bleiben offen.

<a name="grenzen"></a>

## 17. Grenzen der Simulation

- **Strukturvorgriff:** Die E2-Etagenstruktur ist im Produkt nicht vorhanden. Gemischte Gruppen (Gefolge anderer Art) setzt V2 per `entity.updated {group}` zusammen; das Produkt kann eine gemischte Begegnung über den Extraktionsanwender heute nicht als eine Gruppe ausdrücken (wichtig für E2, §19).
- **Heranschleichen** außerhalb des Kampfes ist angenommen (Startband), nicht simuliert. Gruppen-Hinterhalte wurden nicht kalibriert (K1.3: kein Gruppenschleichen).
- **Spielerverhalten** ist regelbasiert; natürliche Spieler wählen anders (Forschung E: Tränke kaum genutzt, Rast genutzt).
- **Begleiter-KI** ist die des Produkts, ohne taktische Absprachen; gesprochene Taktiken nicht simuliert.
- **Zeit, Rückweg, Fallen, Gelände, Verhandlung, andere Gruppen** sind nicht oder nur grob (15 Minuten je Abschnitt) abgebildet; die Rast bleibt bis auf seltene PULSE-Unterbrechungen sicher.
- **Rückzug:** Die Flucht läuft über den Produktpfad (`flee`). Ob Alaric danach die Etage verlässt oder später zurückkehrt, ist nicht modelliert: Ein Rückzug zählt als nicht geräumt. Rückzug wurde nur solo kalibriert; in der Gruppe zeigt die Gegenprobe, dass Begleiter wartend zurückbleiben (§3). Das Wiedervereinen ist nicht simuliert.
- **Rang D:** Ab L30 rechnet das Produkt linear weiter, ohne D-Ausrüstung oder -Skills; V2 markiert diese Läufe, erfindet aber keine D-Werte. Ergebnisse nach dem Übertritt sind kein Beleg für D-Balance.
- **Keine natürliche Evidenz** zu oberen Etagen, Warrior/Rogue-Solo, E-Solisten oder Begleiterwachstum (§18).

<a name="natuerliche-belege"></a>

## 18. Benötigte natürliche Belege

| Beleg | Warum | Wo V2 ihn braucht |
|---|---|---|
| obere F-Etage (oder F_K-ähnliche Strecke) mit Warrior- und Rogue-Solisten | bisher nur Mage-nahe natürliche Daten (Forschung E) | Profilband (V/A/K) gegen echtes Verhalten eichen |
| Rast- und Tranknutzung natürlicher Spieler in längeren Dungeons | der größte Hebel der Simulation (§7.4) | Rastpolitik K, Notfalltrank (O-A5-A) |
| Heranschleichen und Ankunftsband über den GO-Pfad des Erzählers | V2 nimmt SHORT bzw. MEDIUM an (§4) | Startband, Rogue-Stärke (B-8) |
| Begleiter in natürlichen Gruppen (Teilnahme, Warten, Tod, Aufstiege, PP) | V2 nutzt die Produkt-KI ohne Absprachen | Gruppenzellen §10 |
| natürlicher E-Solist und ein E→D-Übertritt | kein E-Beleg vorhanden | §8, §13, O-V2-1 |
| Erzählerextraktion gemischter Begegnungen (Gefolge anderer Art) | Anker aus der Artbezeichnung (§2, §19) | Abnahme E2 |
| Rückzug aus aussichtslosen Kämpfen, auch in der Gruppe | Fluchtpfad nur regelbasiert geprüft (§7.5); bei Alarics Flucht bleibt ein Begleiter wartend zurück (§3) | Rückzugsregel K, Gruppenrückzug |

<a name="e1e2"></a>

## 19. Empfehlung zur technischen Umsetzung von E1 und E2

**E1 (klein, nach gesondertem Auftrag):**
- **W3-a (O-D1-A):** In `bookBoard` nach `quest.clear` die untere Grenze der Bossspanne aus `dungeon.established` als Punktspanne in Fachplan Ds Klemmregel geben; `qtype` aus dem Etagenprofil. Prüfung: gleiche Etage → gleiche Quest-XP; alte Verträge, Revision und Reload unverändert; kein Spoiler. V2 rechnet die Quest-XP bereits so (getrennt von Kampf-XP) und zeigt ihren Anteil am Fortschritt (§13).
- **E-NPC-Erstausrüstung (O-D2-A):** im Zweig `gear_from_starter_kit` von `rulesetTwoPerson` für aktiv kämpfende Abenteurer im E-Band die Gewichte 10/60/25/5/0 per `hash32(key|gear|slot)`; etablierte Ausrüstung hat Vorrang; keine Aufwertung bestehender Begleiter. V2 kann die Wirkung auf Gruppen messen, sobald die Regel existiert (Begleiter werden über `materialise` erzeugt).

**E2 (Content + kleine Engine, nach O-A-Entscheidungen bestätigt):**
1. **Datenstruktur** wie Fachplan E §A2 (`spans`, `with`, `retinue`, `band`, `reference`).
2. **Gemischte Gruppen:** Die Slotbindung muss **alle Mitglieder** einer Begegnung (Hauptgruppe, `with`, Gefolge) einer Gruppe zuordnen und Level, Typ und Band je Individuum setzen, unabhängig von der Wortwahl des Erzählers. V2 zeigt zwei Produktstellen, die das sonst verhindern: Der Anwender erkennt den Körperplan an der Artbezeichnung (`speciesAnchor`), und eine zweite Art unter fremder Ref wird eine eigene Gruppe.
3. **Startbänder** je Teilgruppe über `bands` (R2-06); szenenabhängige Aufstellung je Begegnung und tatsächliche Annäherung nach O-V2-3-C; keine Klassenautomatik (§7, GPT-EV2-01).
4. **Abnahme mit V2:** `spawn()` durch den echten Slotpfad (`aheadEvents`, `slotForNew`, `slotEntityEvents`) ersetzen und die Kalibrierzellen erneut laufen lassen; Ziel: dieselben Quoten wie mit dem Vorgriff, bestehende Etagen bit-identisch.
5. **Bestätigte Reihenfolge:** obere F-Inhalte zuerst; obere E-Inhalte zurückgestellt (O-V2-1-A+C). Bei E1/E2 die tatsächliche Vertragsvergütung sowie Kampf-/Quest-Rangübertritte getrennt prüfen; individuelle Begleiterdaten und Gruppensummen trennen. Keine weiteren D+-Mechaniken.

<a name="reproduktion"></a>

## Anhang: Reproduktion

Vollständige Anleitung im [Belegordner](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md#reproduktion). Kurz: isolierte Worktrees von .277 (`cd5a9536`) und .276 (`d2a4ba58`); `run_checks.mjs` (Gegenproben), `run_compare.mjs … v1` und `… v2` (Zerlegung), `run_calib.mjs` mit den Teilen `F_solo F_prof KP edge retreat F_var F_dev F_party E_solo E_var E_party`, `run_ablation.mjs`, danach `analyze_v2.py`. Alle Zufallsquellen sind Kampagnenseeds oder deterministische Hashes; gleiche Eingaben ergeben gleiche Rohdaten bis auf Laufzeitangaben. Gegen einen späteren Produktstand wird nur der Pfad des Checkouts getauscht; verbindlich ist nur ein technisch abgenommener Stand.

