# Avereth – Game-Design-Experiment · Zwischenbericht (abgebrochen nach Phase GD1)

**Stand 20.12.2026** · Grundlage A0 .324 `c3c9b121` · Experimentbranch `experiment/avereth-game-design` · **nicht freigegeben, keine Produktintegration**

> **Abbruch auf Nutzeranweisung** wegen des nahenden Wochenlimits. Phase GD1 (Verstehen) ist abgeschlossen: 9 Linsen sind gelesen, 6 davon gegengeprüft. GD2 (Ideen bewerten), GD3 (Prototypen und Simulation) und GD4 (Prüfung und Empfehlung) sind geplant, aber nicht begonnen. Dieser Bericht hält jeden Befund, jede Idee, jede Probe und jeden offenen Schritt so fest, dass die Arbeit ohne den alten Sitzungskontext weitergehen kann. Die Fortsetzungsanleitung steht in [§11](#11-fortsetzungsanleitung).

**Dateien in diesem Ordner**

| Datei | Inhalt |
|---|---|
| `ZWISCHENBERICHT.md` | dieser Bericht: Synthese, Ideenpool, Verworfenes, Plan, Fortsetzung |
| [`02_BEFUNDE_UND_CHANCEN.md`](02_BEFUNDE_UND_CHANCEN.md) | alle 100 Schmerzpunkte und 95 Chancen der 9 Linsen mit Beleg, Regelaufwand, Spaßgewinn, Skalierung, Testvorschlag und Prüfurteil; dazu Kanongrenzen, Proben und Verifier-Ergänzungen. Aus den Rohdaten erzeugt |
| [`linsen/<linse>.md`](linsen/) | die 9 vollständigen Linsenberichte (Abschnitte 1–9, bei 6 Linsen mit Abschnitt „## Prüfung“) |
| [`linsen/gd1_results.json`](linsen/gd1_results.json) | strukturierte Reader- und Verifier-Ausgaben, aus beiden Workflow-Journalen gesichert |

Probe-Skripte und Messrohdaten liegen auf dem Experimentbranch unter `avereth-engine/tools/gd/probes/gd1/` ([§9](#9-gesicherte-unfertige-ansätze-auf-dem-experimentbranch)).

---

## 1 Auftrag und Rahmen

**Auftrag (Nutzer, sinngemäß):** Avereth aus Sicht eines kreativen Game Designers und erfahrenen RPG-Spielers weiterführen. Im Mittelpunkt stehen Spielspaß, spielerische Tiefe, Entscheidungsfreiheit, Progression und das Zusammenspiel der vorhandenen Mechaniken. Gesucht sind ungenutztes Potenzial, Lücken, langweilige Abläufe und fehlende Entscheidungen. Bestehende Designentscheidungen dürfen kritisch hinterfragt werden. Mechaniken dürfen verändert, vereinfacht, erweitert und verbunden werden, praktisch erprobt und als Spielabläufe simuliert. Bevorzugt sind Verbesserungen mit wenig zusätzlichen Regeln, viel Spielspaß und dynamischer Skalierung auf künftige Ränge. Separater Experimentbranch auf A0. Der eigenständige Client aus dem Architekturexperiment wird nicht automatisch übernommen. Keine Produktintegration.

**Weiter geltende Schranken**

- Der reguläre Produktbranch bleibt unverändert. Codex-Dateien zu Figur, Animation, Bühne, Rig, Cast, Kampfbewegung (`src/v4/combat_director.js`), Kontinuität, Actor-Layer, Präsentation, Atelier und Frames werden nicht verändert.
- Keine kostenpflichtigen Modellaufrufe ohne gesonderte Freigabe. In diesem Experiment gab es keine. Die 1-$-Freigabe galt nur dem vorigen Architekturexperiment.
- Keine umfangreichen Balance-Simulationen ohne konkreten Bedarf. Die persönliche SillyTavern-Installation bleibt unverändert.
- Relevante Prüfungen werden nicht gelockert, um grüne Tests zu erreichen.
- Bindend ist der Kanon `02_DESIGN_KANON.md`. Besonders wichtig sind hier: Die Engine besitzt alle Mechanik. Kein Trefferwurf. Kein PC-Level-Scaling der Gegner (ENT-05). Keine Moral- oder Temperamentzahl (ENT-22). Kein globaler Ruf (ENT-20). Keine Gelegenheitsangriffe und kein Abfangen (ENT-463/464, ENT-371). Keine Bürokratie- oder Punktesysteme. Keine nichtdeterministischen Zufallsschleifen.

## 2 Ausgangslage, Branch und Änderungen

| Punkt | Stand |
|---|---|
| Basis | A0 `experiment/211-openrouter-helper-single-runner` @ **.324 `c3c9b121`** (aktive Produktlinie laut 03/05). Release laut 03: 1251/1251, ST-Kampagne 81/81 |
| **Neuer A0-Stand seit Beginn** | A0 ist inzwischen bei **.325 `47d63d40`** (vertraute HUD-Wege lokal, Gildenrückkehr, E1–E6, Skill-Kompatibilität; [INTEGRATION_325](../AVERETH_OPEN_ARCHITECTURE/INTEGRATION_325.md)). Die GD1-Befunde beziehen sich auf .324. Vor GD2 abgleichen, vor allem ERL-05 (Routine-Erzählung als Wartezeit). Das gewöhnliche Reisen schließt mit .325 lokal ab |
| Experimentbranch | `experiment/avereth-game-design` @ `6e0a2309`, von `c3c9b121` abgezweigt |
| Änderungen auf dem Branch | **nur Werkzeug und Dokumentation** unter `avereth-engine/tools/gd/`: README, Probe-Skripte und kleine Rohdaten der Linsen (`probes/gd1/`), Workflow-Skript GD1 (`workflows/gd1-understand.js`). **Kein Produktcode geändert**, keine Inhaltsdaten, keine Tests |
| Änderungen auf main | dieser Ordner und eine Zeile im [Forschungsindex](../README.md) |
| Tests | Produkt-Testsuite in dieser Phase **nicht gelaufen**, weil kein Produktcode geändert wurde. Alle Proben waren lesende Node-Skripte gegen echte Engine-Module (Ergebnisse in §5 und im Anhang) |
| Kosten | 0 kostenpflichtige Modellaufrufe. Die Analyse lief über Sitzungsagenten |

## 3 Methode und Bearbeitungsstand

**Phasenplan**

| Phase | Ziel | Stand |
|---|---|---|
| **GD1 Verstehen** | 9 Designer-Linsen lesen Code, Inhalte, Kanon, Register, Forschung und Spieltests und führen lesende Proben aus. Danach prüft je Linse ein adversarialer Faktenprüfer die Schmerzpunkte gegen Code und Dokumente | **weitgehend fertig**: 9/9 gelesen, 6/9 geprüft |
| GD2 Ideen | Ideenpool aus sechs Inspirationswinkeln erweitern, durch eine Jury bewerten, Vollständigkeitskritik, Auswahl von 3–5 Prototypen | geplant ([§8](#8-plan-für-gd2gd4-unverändert-übernehmen-oder-anpassen)) |
| GD3 Prototypen | Spaß-Prüfstand bauen, Prototypen als Overlays auf der echten Engine, konkrete Spielabläufe simulieren, vorher/nachher je Rangband | geplant |
| GD4 Prüfung | Gegenprüfung, Abschlussbericht, Empfehlungen, Entscheidungsvorlage | geplant |

**GD1-Durchführung.** Workflow-Skript `gd1-understand` (Kopie auf dem Branch unter `avereth-engine/tools/gd/workflows/gd1-understand.js`). Je Linse läuft eine Pipeline „Reader → Verifier“. Der Reader schreibt einen deutschen Bericht mit den Abschnitten 1 Funktionsweise · 2 echte und Scheinentscheidungen · 3 Wechselwirkungen · 4 Skalierung über E · 5 Schwachstellen · 6 Kanon · 7 frühere Arbeiten · 8 Chancen · 9 Proben. Dazu liefert er eine strukturierte Ausgabe. Der Verifier versucht jeden Schmerzpunkt zu widerlegen (bestätigt / unsicher / widerlegt), ergänzt bis zu 8 übersehene Fakten und hängt „## Prüfung“ an den Bericht an.

- Lauf A (Linsen sozial, erlebnis, kanon, simulation): vollständig.
- Lauf B (Linsen kampf, progression, wirtschaft, gilde, welt): auf Nutzeranweisung gestoppt. Kampf und Progression waren geprüft. Die Verifier für Wirtschaft und Gilde liefen noch: Der Wirtschafts-Verifier hatte `verify_wirtschaft/v1_craft.mjs` begonnen, aber kein Urteil abgegeben. Der Welt-Verifier ist nie gestartet.
- Journale `wf_69e9ef1b-842` und `wf_6c6e51c1-45f` lagen im flüchtigen Sitzungsordner. Ihr Inhalt ist vollständig in `linsen/gd1_results.json` gesichert.

| Linse | Bericht | Schmerzpunkte | Chancen | Prüfung |
|---|---|---:|---:|---|
| Kampf | [kampf.md](linsen/kampf.md) | 10 | 10 | 7 bestätigt · 3 unsicher · 8 Ergänzungen |
| Progression | [progression.md](linsen/progression.md) | 12 | 8 | 6 bestätigt · 2 unsicher · **4 widerlegt** · 8 Ergänzungen |
| Wirtschaft | [wirtschaft.md](linsen/wirtschaft.md) | 12 | 10 | **ungeprüft** |
| Gilde | [gilde.md](linsen/gilde.md) | 12 | 13 | **ungeprüft** |
| Welt | [welt.md](linsen/welt.md) | 10 | 12 | **ungeprüft** |
| Sozial | [sozial.md](linsen/sozial.md) | 10 | 9 | 6 bestätigt · 3 unsicher · 1 widerlegt · 8 Ergänzungen |
| Erlebnis | [erlebnis.md](linsen/erlebnis.md) | 10 | 9 | 5 bestätigt · 3 unsicher · 2 widerlegt · 8 Ergänzungen |
| Kanon | [kanon.md](linsen/kanon.md) | 14 | 15 | 12 bestätigt · 1 unsicher · 1 widerlegt · 8 Ergänzungen |
| Simulation | [simulation.md](linsen/simulation.md) | 10 | 9 | 7 bestätigt · 3 unsicher · 8 Ergänzungen |

Hinweis: Die Linsenberichte nennen Probe-Pfade der Form `/tmp/claude-0/…/scratchpad/gd1/<linse>/…`. Diese entsprechen auf dem Branch `avereth-engine/tools/gd/probes/gd1/<linse>/…`.

## 4 Kernbefund: reiches Weltgerüst, wenige Entscheidungen mit Gewicht

Avereth hat ein großes, sauber verdrahtetes System: Atlas, PULSE II, Populationen, 148 Landmarken, Vertrag v2, Dungeons, Gruppe, Kapitulation, Meisterschaft, Evolution, Handel. Aus Spielersicht erzeugt es aber wenige Momente, in denen eine Wahl etwas Spürbares verändert. Die Linsen kommen unabhängig voneinander zu denselben Mustern:

**T1 · Der Kampf ist eine Rechnung, kein Spiel** (Kampf, bestätigt)
- In P1 (54 000 Kämpfe) haben 88 % der Zellen 0 % oder 100 % Siege. Die Rundenzahl schwankt innerhalb einer Zelle nur um etwa 0,2 (Median-SD 0,18).
- Varianz entsteht nur durch Schaden ±10 %, Krit 4–18 % plus PER (Deckel 35 %) und den Hinterhalt ×1,5. Einen Trefferwurf gibt es nicht.
- Gegner haben einen Angriff und kein Verhalten außer Heranrücken (17 von 19 Ankern ENGAGED/physisch). Elite und Boss sind nur Multiplikatoren.
- Es gibt eine gelöste Rotation: stärkster Angriff plus Guard oder Sidestep als Nebenaktion. Guard war in 2 070 gepaarten Kämpfen besser und nie schlechter, Sidestep in 408 und nie schlechter. Der Verifier schränkt ein: Guard gibt es nur im Stil Bell Ward, und verglichen wurde gegen „keine Nebenaktion“.
- Rund 12,3 legale Optionen je Zug, davon 3,8 gleichwertig beste.
- Ab E kommen keine neuen Verben hinzu.

**T2 · Kein Wendepunkt, Gnade wird bestraft** (Kampf und Sozial, bestätigt)
- Jeder kämpft bis zum Tod. Auf dem Planerpfad sind Temperamente abgeschaltet (`combat.js:1204`). Im Standardmodus `adaptive` ist ein Wendepunkt ohne Personen nur ein unverbindlicher Kommentar.
- Menschliche Gegner kapitulieren in 0 von 600 Kämpfen.
- Kapitulation gibt kein XP, keine Beute, keine Taten und keine Übungs- oder Passivbelege. Ein Kill nach der Kapitulation bucht dagegen das volle Kampf-XP.
- Gildenlohn und Quest-XP bleiben bei Gnade erhalten: TARGET-Aufträge zählen Kapitulation als erfüllt.

**T3 · Die echten Entscheidungen liegen vor dem Kampf, aber die Engine besitzt sie nicht** (Kampf, Welt, Erlebnis)
- Die stärksten Hebel sind kämpfen oder fliehen, Hinterhalt, Startabstand und Kit.
- Hinterhalt kippt Kämpfe auf MEDIUM/LONG von 0 auf 100 % und auf ENGAGED/SHORT von 0 auf 83 %.
- Der Startabstand halbiert den HP-Verlust (92 % gegen 46 %).
- Wer wen zuerst sieht, erzählt aber der Narrator. Der Hinterhalt hängt an der Awareness, die der Extraktor jederzeit auf „aware“ setzen darf. Der Wurf selbst gehört schon der Engine (`checks.js:59`).
- Die Kit-Spreizung bei L10 und MEDIUM-Start reicht von Schild 83 % bis Dolch 34 %. Der Startabstand ordnet das um (Dolch ENGAGED 64 %).

**T4 · Ressourcen binden selten, Rast ist fast frei** (Kampf, Erlebnis, Welt; teils relativiert)
- STA und MP binden im Einzelkampf kaum. Gegen Elite und Boss fällt die STA aber auf 0, und unter der klugen Politik enden 26 Siegzellen unter 30 % STA.
- HP regeneriert nur 10 % pro Stunde, und PULSE kann die Rast draußen und in Dungeons unterbrechen (draußen bis 40 %).
- Trotzdem ist die Rast im Dungeon heute risikolos: Rogue und Warrior L6 haben auf einer Mossback-ähnlichen Ebene 0 % Tod.
- Es gibt keinen Zeitdruck: Hunt, Head und Clear haben keine Frist, und das Brett erneuert sich täglich.

**T5 · Gold und Beute ohne Ziel ab etwa L6** (Wirtschaft ungeprüft, Erlebnis bestätigt)
- Aufträge bringen 92–98 % des Golds. Beute ist Verkaufsfutter mit 1–4 % eines Auftragswerts je Kampf.
- Es gibt keinen Kreislauf Jagd → Material → Ausrüstung. Erzählt gefertigte Ausrüstung ist schwächer als gleichnamige Marktware.
- Früh treibt Gold Entscheidungen: U38 gab 168 G für den Bogen aus, U37 930 G für den E-Dolch. Spät häuft es sich auf etwa 3 400 G.
- Ein Trank für 24 G hebt einen Kampf von 2 % auf 98 % Sieg und ist damit der beste Wert im Spiel.

**T6 · Das Gildenbrett ist keine Wahl** (Gilde ungeprüft, Kanon und Erlebnis teils)
- Alle 5 Aushänge lassen sich gleichzeitig annehmen und kostenlos abbrechen.
- Jede Familie hat genau einen Erfolgsweg. Die Teilerfolgsstufe ist tot: 0 von etwa 900 erzeugten Aushängen haben eine.
- Der Lohn ist vom Aufwand entkoppelt: Supply macht aus 12 G 380 G und 1 690 XP. Lebendfang ist ein wiederholbarer Wurf gegen DS 3.
- Quest-XP hat keinen Rangabstand, deshalb dominiert Farming: In einer Laufbahn wurde an 53 von 120 Tagen Old Crown L2 gespielt.
- Nicht widerlegt, aber zu präzisieren (Kanon S7): Gewaltfreie Familien sind nicht schlechter bezahlt. Rescue, Escort, Recovery und Procurement zahlen 100 %, abgezinst sind nur Lebendfang und Treiben.

**T7 · Die Progressionsachsen laufen aus dem Takt** (Progression, bestätigt)
- Level kommen schnell und gehäuft: U37 hatte 16 Level-ups aus 19 XP-Ereignissen.
- Die Meisterschaft friert ein, weil das PP-Gate am Level hängt. Nach L10 gab es keine Kampf-PP mehr, Endstand P3/P3, und zwischen L5 und L14 kam kein Angebot.
- Ergänzung des Verifiers: Übung außerhalb des Kampfs gibt 12 PP je Skill und Tag. Benannte Angebote gibt es seit .316.
- Ein Level bringt +5 Punkte ohne Schwellen. Die E-Klasse ist großteils eine Scheinentscheidung: Swift hat keine Wirkung, Iron und Keen sind beim Rogue identisch, und beim Iron-Mage liegt ein Zählfehler vor.
- Widerlegt: Der Ascendant-Rangschritt ist realistisch 1,3–2,7 Level-ups wert und nicht schwächer als eines.

**T8 · Jenseits von E ist nichts definiert** (alle Linsen)
- Keine Population ab L30, Dungeons nur auf F/E, Veteranenbretter leer.
- Der Lohn friert ab L29 ein. Flache Boni verlieren bis L104 80–90 % ihres Werts.
- D-Waffen sind schwächer als E-Waffen. Effekte enden bei E.
- Feste Gegenwerte für Wahrnehmung, Wache und Hindernisse werden ab D trivial (94–98 % Erfolg).
- Das ist kein Spaßmangel von heute, aber der Punkt, an dem jede neue Mechanik ihre Rangskalierung beweisen muss.

**T9 · Die Welt außerhalb der Gilde bringt wenig Ertrag** (Welt ungeprüft, Kanon relativiert)
- Die 148 Landmarken haben keinen Inhalt. Nacht ist strikt schlechter. Die Route wird angezeigt, ist aber nicht wählbar. Reiseausrüstung zeigt keine Wirkung.
- Relativierung: Es gibt freie Jagd mit „stärkere Beute suchen“ (seit .289), PER-Suche nach Verborgenem und Regionaldungeons (seit .294). Die Welt hat eine Levelleiter von L1 bis L25.

**T10 · Spaß wird nicht gemessen** (Simulation, bestätigt)
- Die Werkzeuge messen Überleben, Tage, Gold und Eingaben, aber nicht Entscheidungsgewicht, Spannung oder Risiko-Lohn. Vielfalt und Risikoreihen gab es teilweise schon in Frontier II.
- Der A0-Harness ist teilweise defekt:
  - SIM-01: Die Aktion wird vor dem Gegnerzug gewählt, dadurch scheitern 12,9 % der Baseline-Kämpfe. Alle 2 816 Fehler zählen als Unentschieden.
  - SIM-02: Die Voreinstellung testet den schwächsten Build („Favored-Falle“). Favored hat außer dem Start-+1 keine Codewirkung.
  - SIM-03: Taktik und Level sind in der Baseline vermischt.
- Das Adventure-Lab hängt an .314: Nach einem Hash-Abgleich läuft es auf .324, aber 14 von 69 Labortests scheitern.

**T11 · Die beste Idee ist oft schon beschlossen** (Kanon, bestätigt)
- Rückstand von 25 beschlossenen, aber ungebauten Spaßmechaniken, z. B. MON-07, PROG-16, QUEST-10/12, HANDEL-08, KAMPF-18/19/20. Dazu 34 teilweise gebaute.
- 9 der 25 sind auf D+ beschränkt. KAMPF-18 und KAMPF-20 als F/E-Bau brauchen eine neue Nutzerentscheidung.
- Der Verknüpfungsaudit .315 ist in .317 zu 32 von 33 umgesetzt.
- Es fehlen Konsequenzketten: Taten → Welt, Material → Handwerk, Aspekte → Kampf, Hinweis → Ertrag, Population → Ausnahmebestie, Hilfe → Verbündeter.

**Spielerlebnis-Spiegel** (Erlebnis, bestätigt)
- Der Besitzer spielt eine HUD-Auftragsschleife: U38 hatte 65 Eingaben und 0 getippte Prosa.
- Ein Auftrag dauert 4–15 Minuten. Pro Stunde fallen etwa 6–10 echte Entscheidungen.
- Fäden sind auf der Bühne unsichtbar und nicht anklickbar. Der Verifier ergänzt: Sie wirken als Anschlusshinweis in der Erzählung.
- Routine-Erzählung fühlt sich wie Warten an. Mit .325 teilweise adressiert.
- Stealth sättigt, weil die Kreaturenwahrnehmung konstant PER 5 ist.
- Arcane Ward wurde in 54 protokollierten Kämpfen 0-mal benutzt. Guard, Trank und Flucht nutzten die Spieler praktisch nie.

## 5 Experimente und Messergebnisse (GD1-Proben)

Alle Proben sind lesend und deterministisch, mit gepaarten Seeds auf der echten Engine .324. Die vollständige Liste je Linse steht im Anhang unter „Durchgeführte Proben“, die Skripte auf dem Branch.

| Probe | Frage | Ergebnis | Datei (Branch) |
|---|---|---|---|
| Kampf P1 | Entscheiden Würfel oder Werte? | 54 000 Kämpfe. 88 % der Zellen 0/100 %. Sieg: basic 42,7 · skill 56,5 · defensive 52,6 · resource 56,5 · smart 69,4 %. „resource = skill“ ist ein Artefakt der Politik | `kampf/p1*.mjs`, `p1.json` |
| Kampf P2 | Wie viele echte Optionen je Zug? | 12,3 Optionen, 3,8 gleichwertig beste. Die Heuristik ist in 37/54 Zügen optimal, in 17 teils deutlich nicht (Blind Angle gegen Bär-Elite +1,3) | `kampf/p2*`, `h.mjs` |
| Kampf P3 | Ändert die Streuung die Trefferzahl? | In 186/330 Paarungen ändert die Streuung die Trefferzahl nicht, in 144 schon (Verifier) | `kampf/p3*` |
| Kampf P4 | Kampfketten bis zur Rast | Schild L5: 4,1 Kämpfe (Tod bei 4 % STA), Dolch 1,35; mit 1 h Rast Schild 10,2 | `kampf/p4.mjs` |
| Kampf P5 | Hinterhalt und Startband | Hinterhalt 0 → 100 % (MEDIUM/LONG), 0 → 83 % (ENGAGED/SHORT). Das Band entscheidet gegen Gruppen | `kampf/p5.mjs` |
| **Kampf P6-A** | angekündigter Wuchtschlag (Overlay) | **ignorieren 0 %, antworten 100 %**: Die Lesbarkeit erzeugt die Entscheidung | `kampf/p6*.mjs`, `p6_a.txt` |
| **Kampf P6-B** | Bruchpunkte (Overlay auf `enc.intents`) | **Langschwert L5 gegen 4 Wölfe: 28 % → 78 % (Rudel bricht bei der Hälfte) → 100 % (Rudel bricht beim Leittier)** | `kampf/p6b.mjs` |
| Kampf P6-C | Gegnerverben-Overlay | Vorlage für den Baukasten K-O1, unvollständig | `kampf/p6c.mjs` |
| Kampf P7/P8 | Guard- und Sidestep-Steuer | Guard 2 070 besser / 0 schlechter / 810 gleich. Sidestep 408/0/132 | `kampf/p7*`, `p8*` |
| Verifier Kampf v1–v4 | Kit gegen Startband | L10 smart, 20 Seeds. Dolch ENGAGED/MEDIUM/LONG 64/35/57 %, Runenbuch 33/65/65 %, Schild konstant 83 % | `verify_kampf/v4.txt` |
| **Simulation P9** | Entscheidungsgewicht per Lookahead (K = 4 frische Würfel) | Bei Einzelgegnern haben 0–6 % der Züge Gewicht (Spreizung ≥ 20 HP-%), 80–100 % nur am Kipppunkt. Warrior/Rogue gegen Wolf oder Geist ×1 weichen in 42–90 % der Züge ohne Ergebnisunterschied ab (Scheinentscheidung). **Versteckte Tiefe:** Mage L5 gegen 2 Eber 15 % → 93 %, gegen 2 Geister 32 % → 100 % | `simulation/depth/depth.mjs`, `depth_k4_s60.json` |
| Simulation Sitzung | Sitzung Seed 11, Alderwatch, Mage | Die erste Jagd dauerte 1 Zug bei 0 HP-Verlust, danach 3 Tage ohne Jagdaushang | `simulation/session/session.mjs` |
| Simulation Kurve | Laufbahn und Risiko | Lebendfang ist der Tempohebel: Rang E in 10,0 statt 21,3 Tagen, Leerlauf 0,59 statt 0,81. Risiko lohnt kaum (etwa 0,2 Tage für 108 zusätzliche Tode auf .324; der Vergleich mit .314 ist ungepaart und daher nur ein Artefakt) | `simulation/curve/*`, `verify_simulation/out_views_mix` |
| Erlebnis 9.2 | Abnutzung je Kampf | Gleichstufig: 1–3 Kämpfe je Rast. Was der Spieler real trifft (2 Minions L4, 3 Wölfe L2), ist ab L8 billig (0–24 %). Der Verifier fand ein schmales Mittelband: Gegner 2–4 Level tiefer kosten bei 100 % Sieg 14–77 % HP | `erlebnis/sim/attrition.*`, `verify_erlebnis/mid.json` |
| **Erlebnis 9.3** | Dungeonebene mit Unruhe-Uhr | Rasten je Lauf sinken von bis zu 1,0 auf 0,26–0,31. Tod heute 0 % (Rogue/Warrior), mit Uhr 19–28 %, mit Uhr und Wahrnehmung 36–44 %: **zu hart, erst kalibrieren** (Schwelle 4). Die Mage-Werte sind ein Artefakt der Politik | `erlebnis/sim/dungeon_clock.json` |
| Sozial p7 | Preis der Gnade | Ein gleichstufiger Gegner ist auf jedem Rang 60 % eines Levels wert (L3 180 XP … L95 5 700 XP) | `sozial/p7_mercy_xp.mjs` |
| **Sozial p8** | Bruchpunkt bei Menschen | 0,47–0,91 Kapitulationen je Menschenkampf, Runden −0,5 bis −1, HP-Verlust gleich. Der XP-Pool fällt heute um 15–91 % und bleibt mit Bezwingen-XP gleich. Nebenbefund: 3 Banditen L3 töten einen Krieger L5 mit Starterausrüstung in 100 % der Seeds | `sozial/p8_breakpoint.mjs` |
| Progression p3/p5/s1/s3 | Punkteverteilung, E-Klasse, Level-up-Wert, Verfall flacher Boni | Spread ist eine Falle; Favored Mage/Rogue gewinnen ab L10 0–3 % gegen Rudel; Tank (VIT 3:1) 100 %; flache Boni −80–90 % bis L104 | `progression/probes/*` |
| Verifier Progression v1 | Level-up gegen Ascendant | Ascendant ist 1,3–2,7 realistische Level-ups wert (S-3 widerlegt) | `verify_progression/v1_*` |
| Wirtschaft p01–p08 | Preise, Skalierung, Ausrüstungswert, Tränke, saubere Erlegung, Gasthaus-Barriere | siehe Linse; ungeprüft | `wirtschaft/p0*.mjs` |
| Gilde p1–p9 | Bretter, Supply, Laufbahn, Folgeaufträge, Preise, Skalierung, alles annehmen, Paare | siehe Linse; ungeprüft | `gilde/p*.mjs`, `p1_boards.json` |
| Welt | Rast, Lager, Straße, Entdeckung, Landmarken | Startabstand halbiert den HP-Verlust (92 % gegen 46 %); Rast-, Lager- und Landmarkenauswertung siehe Linse; ungeprüft | `welt/probe_*.mjs`, `sim_road.json` |
| Kanon | Belohnungs- und XP-Proben | siehe Linse | `kanon/probe_*.mjs`, `sim_out*/summary.csv` |

## 6 Ideenpool und vorläufige Richtung

Aus den 95 Chancen ergeben sich wiederkehrende Bündel. Die Rangfolge ist **vorläufig**: Sie ist nicht durch GD2-Jury und GD3-Messung abgesichert und darf in GD2 umgestoßen werden. Die IDs verweisen auf den Anhang.

### 6.1 Leitidee für alle Ränge

**K-O10 · Rangleiter der Entscheidungsarten**: F lernt lesen, E kombiniert und zahlt Preise, D reagiert und nutzt Verbündete, C nutzt den Raum, B+ arbeitet mit Feldern. Jede neue Mechanik erhält genau eine Stufe dieser Leiter. So skaliert der Spaß über neue Entscheidungsarten statt über größere Zahlen.

Dazu kommt ein **gemeinsamer Rangfaktor** statt vieler Einzeltabellen:
- Budgets × (1 + 0,75 × Rangindex) (Progression C4)
- Hindernis-DS und Schaden × (1 + 0,75 × Gebietsrang) (Welt O7)
- Goldmaß G(R) = 285 × 2,5^R (Wirtschaft C3)

Damit wären die D–S-Brüche aus T8 mit wenigen Formeln geschlossen.

### 6.2 Kandidatenpakete (wenig Regeln, viel Spaß)

| # | Paket | Bausteine (IDs) | Regelaufwand | Beleg aus GD1 | Kanon / Entscheidung nötig | Skalierung |
|---|---|---|---|---|---|---|
| **1** | **Gegner mit Absicht**: Elite und Boss kündigen einen Wuchtschlag an. Antworten sind ausweichen, Guard oder ein vorbereiteter Treffer, der unterbricht und Panzer ignoriert | K-O2, K-O3, K-O1, Kanon C2, Erlebnis C5, KAMPF-04 | klein | P6-A: ignorieren 0 %, antworten 100 %. Haken vorhanden: Champion-Takt bei 50 % HP (`combat_director.js:55, 164–167`, ausdrücklich für Bossmechanik reserviert), vorbereiteter Angriff +10 pp Krit (`fe_combat.js:55`) | KAMPF-04 beschlossen; GPT-Einwand: zuerst nur ein Typ mit Gegenspiel. Codex-Datei `combat_director.js` nicht anfassen, Schnittstelle abstimmen | Baukasten aus 5 Verben (Wucht, Ansturm, Rudel, Abstand, Panzer); je Rang eine Stufe mehr |
| **2** | **Gnade mit Gewicht**: Bruchpunkte ohne Moralzahl (Rudel bricht beim Leittier oder bei der Hälfte; ein sapienter Gegner unter 35 % HP, der als letzter steht, bietet Kapitulation an). Bezwingen gibt XP wie Töten. HUD-Knopf „Ergeben fordern“. Wahl danach: laufen lassen, entwaffnen oder gegen Kopfgeld übergeben | K-O4, Sozial O1/O2/O3, Gilde G10 | klein | P6-B: 28 → 78–100 %. p8: 0,47–0,91 Kapitulationen je Menschenkampf, XP-Pool unverändert. Heute 0/600 | **Kanon §5 „Kapitulation gibt kein XP“ ändern** (Nutzerentscheidung). ENT-22: Bruchpunkt nur als Ja/Nein-Bedingung. Auch `feats.js:43–64`, `passive_insight.js:57`, `passive_growth.js:81` müssen Bezwungene zählen. Im Modus `adaptive` erzwingen getippte Worte eine erzählte Runde, deshalb HUD-Aktion plus Engine-Bedingung | E: Anführer sammelt einmal neu; C: disziplinierte Gruppen brechen erst beim Anführer |
| **3** | **Wer sieht wen zuerst**: An jedem Engine-Gefahrenhalt würfelt die beste Gruppen-PER gegen die Gruppenwahrnehmung. Das Ergebnis setzt Startband, Awareness und Optionen (ausweichen, Hinterhalt, offen). Erklärtes, gelungenes Schleichen gibt den Hinterhalt engine-eigen | Welt O5, K-O7, Erlebnis C4, Welt O7, Welt O2 | klein | P5: Hinterhalt 0 → 100 %. Startabstand halbiert den HP-Verlust. Stealth sättigt (Wahrnehmung konstant PER 5) | KAMPF-22 zurückgestellt, ENT-116 (nur echter Hinterhalt ×1,5). Der Wurf gehört schon der Engine (`checks.js:59`) | Wahrnehmung = skalierte Gruppeninitiative; Nacht zweischneidig (+20 % Stealth, −20 % erster Blick ohne Licht) |
| **4** | **Rast hat einen Preis**: Unruhe-Uhr je Dungeonebene (Rast und misslungenes Schleichen füllen sie, ab Schwelle kein Hinterhalt mehr, Verstärkung im Bossraum). Draußen Lagerwahl: Feuer (Erholung ×1,5), verstecktes kaltes Lager (Gefahr muss dich finden) oder Wache | Erlebnis C3, Welt O3, Welt O4, Wirtschaft C5 | klein | Dungeon-Uhr: Rasten 1,0 → 0,26–0,31, aber Tod 19–44 %: **Schwelle 4 kalibrieren**, mit klügerer Politik (Guard, Trank, Rückzug) neu messen | Das Brett erneuert sich täglich. Die Uhr muss Brett-Farming durch „Rast bis Morgen“ berücksichtigen | Schwellen und Verstärkung je Dungeonrang |
| **5** | **Beute mit Zweck**: 3 Einheiten einer Körperteilklasse wählen den Effekt eines Auftragsstücks (Fell → Second Wind/Ferryman, Zahn/Klaue → First Blood/Rampart …). Saubere Erlegung: Ein Flächenkill liefert grobes Material, ein Einzelzielkill feines | Wirtschaft C1/C2/C10, Kanon C9 | mittel | Wirtschaft ungeprüft. Probe `p05_clean_kill.mjs`. Haken: Monsterteile-Käufer existiert; Elite-Sonderbeute 25 % | Kanon: keine Bürokratie, Effektaufpreise (W11-Konflikt prüfen) | Materialrang = Kreaturenrang |
| **6** | **Ein Brett mit Wahl**: Auftragsslots nach Gildenrang (Novice 2, Proven 3 …), Abbruch nur am Schalter. Gegenaufträge als exklusives Paar (Jagd gegen Fang derselben Art). Prüfungsauftrag für die Beförderung. Ein Folgeauftrag je Brett. Fangschwierigkeit nach Kreatur-HP | Gilde G1–G5, G8, Kanon C8 | klein | Gilde ungeprüft. Proben `p8_takeall.mjs`, `p9_pairs.mjs`, `p2_supply.mjs` | Q07/Q08-Entscheidungen beachten | Slots und Prüfungen je Gildenrang |
| **7** | **Takt der Progression**: Übung zählt im eigenen Rang (PP-Gate = min(PC−4, Rangboden), F-Skills springen bei L15 auf PC−2). Alle 5 Level ein belegbasierter Meilenstein. E-Klasse als Spielweise mit Signaturtechnik. Ordinary darf Ordinary ersetzen | Progression C1/C2/C5/C7, C8 | klein bis mittel | PP-Stillstand ab L10, U37 16 Level-ups aus 19 Ereignissen. Übung 12 PP/Tag existiert (sichtbar machen ist billiger) | Kanon §5 (Evolution, F→E bei L15) | über den Rangfaktor (6.1) |
| **8** | **Ausnahmebestie**: ein territoriales Elite-Individuum je Population, mit Fährten, anklickbaren Fäden, Kopfgeld und Sonderbeute | MON-07, Kanon C1, Erlebnis C1/C2, Gilde G9, Welt O11 | mittel | Kanon: beschlossen, ungebaut. Elite-Sonderbeute-Haken vorhanden. Unikate wie Floodwatch und Night’s Due sind an Dungeonebenen gebunden | MON-07 beschlossen | je Rang eine Bestienstufe |

### 6.3 Kleine Hebel (sehr wenige Regeln)

- **Haltung statt Guard-Steuer** (K-O5): Guard bzw. Deckung als dauerhafte Haltung statt Pflichtklick in jedem Zug. Danach STA-Spannung neu messen.
- **Risiko lohnt** (Simulation): Der XP-Abstandsfaktor hängt am Rang, nicht am Level (`progression.js:23–27`). Ein Levelabstandsbonus innerhalb des Rangs, dazu Quest-XP × vorhandene rank_gap-Tabelle (G5).
- **Favored mit Wirkung oder ohne Versprechen**: `rules_text.json:437` verspricht eine Klassenmechanik, die es nicht gibt. Entweder Attributschwellen (Erlebnis C7, Progression C6) oder Text korrigieren.
- **Lauern** (K-O6), **Schwung** (K-O8), **Klingenöle** (W C7), **Feilschwurf** (W C6), **wählbare Route** (Welt O1), **Taten-Buch und Titel** (Kanon C6), **Kundschafter-Info gegen Gold** (W C4), **Eilbonus** (G7).

### 6.4 Nebenbefunde für die Produktlinie (keine Designfragen)

- **E-Klasse:** Swift ohne Wirkung, Zählfehler beim Iron-Mage (Progression S-4, bestätigt).
- **Kampf-Harness `tools/sim/combat.mjs`:** SIM-01 Wahl vor dem Gegnerzug (12,9 % Fehler, als Unentschieden gezählt), SIM-02 Favored-Voreinstellung als schwächster Build, SIM-03 Taktik mit Level vermischt.
- **Kanontext gegen Code:** „keine Preisaufschläge für Effekte“ widerspricht den Aufschlägen 40/75/140 G (×2 in E). W11, ungeprüft.
- **Klassenparität:** Mage main+VIT schlägt den Elite-Bären +2 zu 42–90 %, Warrior zu 0–3 %, Rogue zu 0 % (Progression, Verifier).
- **Rare-Klasse ist billig:** Eine giant-Tat reicht (`feats.js:144`).

## 7 Verworfene, zurückgestellte und widerlegte Ideen

**Durch Kanon oder frühere Entscheidungen ausgeschlossen (nicht naiv neu vorschlagen)**

| Idee | Grund | Ersatz im Pool |
|---|---|---|
| Moral- oder Temperamentzahl, Fluchtschleifen, Nemesis-System | ENT-22, Kanon §10 | Bruchpunkt als Ja/Nein-Bedingung ohne gespeicherten Wert (Paket 2) |
| Trefferwurf für mehr Varianz | Kanon (kein Trefferwurf), mehr Regeln, mehr Zufall statt Entscheidung | Lesbare Gegnerabsicht (Paket 1): Spannung durch Wahl statt durch Würfel |
| Gegner auf PC-Level skalieren | ENT-05 | Rangfaktor auf Gebiet und Populationen (6.1) |
| Globaler Ruf | ENT-20 | Zeugen und lokale Folgen (Sozial O9), Schuld-Fäden (O8) |
| Gelegenheitsangriffe, Abfangen | ENT-463/464, ENT-371 | Lauern als bereitgehaltener Angriff (K-O6) |
| First Strike | ENT-116 | engine-eigener Hinterhalt (Paket 3) |
| Eigenständiger Client aus dem Architekturexperiment | Nutzervorgabe: nicht automatisch übernehmen | Arbeit auf A0 in SillyTavern |

**Vorläufig zurückgestellt (geringer Spaß je Regel oder erst ab D sinnvoll)**

- Stiftungen und Weltinvestitionen (W C9, groß): erst ab D.
- Schlanke Wunde (K-O9, mittel/niedrig).
- Leichtes Wetter (Welt O10, niedrig).
- Teilerfolgsstufen wiederbeleben (G11, niedrig).
- Nachfrageaushang (W C8, niedrig).
- Rationen als Senke (Welt O4) nur zusammen mit dem Feuerlager.
- **Gruppenlizenz (Sozial O4) umdenken:** Die Dungeon-Torkapazität begrenzt die Gruppe schon und schrumpft mit dem Rang (F/E 8 … A/S 4). Eine Lizenz, die bis 5 wächst, läuft dagegen.
- Großangelegte Balance-Simulationen (Rahmenvorgabe): nur gezielte Zellen und Kalibrierläufe.

**Durch die Prüfung widerlegt oder relativiert (nicht weiterverfolgen)**

- Progression S-3: Ascendant schwächer als ein Level-up → **widerlegt**, 1,3–2,7 Level-ups wert.
- S-6: Ordinary-Passive als Slot-Falle → **widerlegt**: Rare und Legendary ersetzen jeden Passive. Echte Grenze: 4/4 Slots blockieren weitere Ordinary.
- S-10: Bogen erzeugt keine PP → **widerlegt**, in .321 behoben.
- S-11: Angebote unbemerkt → **widerlegt**, in .316 benannte Angebote; Wirkung im Spiel noch ungetestet.
- Erlebnis ERL-07: Kampffreie Familien dominieren → **widerlegt**.
- ERL-10: Sitzungen enden an Blockaden → **widerlegt**, technische Defekte in .324 behoben.
- Sozial S10: Rivalisierende Kompanien unsichtbar → **widerlegt**: Torkarte zeigt Belegung, HUD „inside x/capacity“, Narrator erhält „OTHER ADVENTURERS“.
- Kanon S7: Gewaltfreie Familien schlechter bezahlt → **widerlegt**, nur Lebendfang und Treiben sind abgezinst.
- Relativiert: K-P4 (tote Optionen teils Politikartefakt), K-P7 (Kit-Spreizung hängt am Startband), K-P10 (Ressourcen binden gegen Elite und Boss), ERL-02 (schmales Mittelband existiert), ERL-08 und ERL-09 (Gold treibt früh Entscheidungen), S6 (der Carry scheitert gegen Elite), S8 (die Engine bucht erzählte Folgen), SIM-05/06/08 (das Labor kann Fang spielen, misst Vielfalt teils, Nebenaktionen sind vorhanden).
- Kanon-Hinweis des Verifiers: Die Register-Belege stammen teils von .277 (G01/J01) und sind vor .289/.294/.309/.315 gemessen. Vor einer Entscheidung neu messen.

## 8 Plan für GD2–GD4 (unverändert übernehmen oder anpassen)

**Offener Vorlauf**
1. Auf A0 .325 aktualisieren und prüfen, welche Befunde .325 berührt (Reise lokal, E1–E6, Gildenrückkehr).
2. **Verifier für Wirtschaft, Gilde und Welt nachholen.** Nur die Prüfstufe laufen lassen, Schmerzpunkte aus `gd1_results.json` übergeben, „## Prüfung“ anhängen.

**GD2 · Ideen entwickeln, bewerten, auswählen** (Workflow, Jury-Muster)
- **Sechs Inspirationswinkel** erweitern den Pool je um 4–6 Vorschläge, ausdrücklich mit Bezug auf die Bündel aus §6:
  1. Taktik-RPG: Telegraphie, Positions- und Absichtslesen.
  2. Jäger und Handwerk: Teile, Kreaturzustand, Ausrüstungsbaum.
  3. OSR/TTRPG: Reaktions- und Moralprüfungen ohne Zahl, Dungeonzug, Begegnungsuhr, Fortschrittsuhren.
  4. Build und Progression: Meilensteine, Signaturtechniken, Übung.
  5. Systemische Welt: Populationen, Fährten, Folgen, Rivalen.
  6. Minimalismus: eine Regel mit vielen Folgen.
- **Jury** aus drei unabhängigen Bewertern je Kandidat. Kriterien: Spaß je Regelzeile, Skalierung bis S (Rangleiter K-O10), Kanontreue, Engine-Autorität, Testbarkeit im Prüfstand, Wechselwirkung mit vorhandenen Systemen, Belastung des HUD-Spielers (Besitzer spielt per HUD).
- Danach ein **Vollständigkeitskritiker** („welches System, welcher Rang, welche Spielerart fehlt?“).
- Ergebnis: 3–5 Prototypen. Vorschlag aus GD1: Pakete 1, 2, 3, 4, ergänzt um 6 oder 7.

**GD3 · Prototypen und Spielabläufe**
- **Spaß-Prüfstand** `avereth-engine/tools/gd/bench/` bauen (Simulation C1/C2):
  - Stufe A Kampfzelle (≤ 30 s): A0-Harness mit Korrekturen S1 (Neuwahl nach dem Gegnerzug bzw. bei `illegal`), S2 (Taktik als eigene Achse) und S3 (Build-Achse favored | balanced | focus), dazu Lookahead aus `depth.mjs` als fünfte Politik.
  - Stufe B Laufbahn: Adventure-Lab auf .325 portieren, Hash und 14 Tests.
  - Stufe C Sitzung: Ablauf Stadt → Gilde → Auftrag → Reise → Kampf → Beute → Verkauf → Level, Muster `tests/v4/chain_lib.js` und `simulation/session/session.mjs`.
- **Kennzahlen:**
  - Entscheidungsgewicht: Anteil der Züge mit einer Spreizung ≥ 20 HP-%.
  - Geschicklichkeitsspielraum: Lookahead minus beste feste Politik.
  - Umkämpftheit: Anteil der Zellen zwischen 0 und 100 %.
  - Knappheit: Rest-HP, -STA und -MP.
  - Ergebnisvielfalt.
  - Risiko-Wechselkurs: Tage gegen Tode.
  - Leerlauf- und Verwaltungsanteil.
  - Herkunft des Fortschritts.
- **Protokoll:**
  - Gleiche Seeds, gepaarte Differenzen, McNemar und Wilson-Bänder.
  - Ausgabe je Rangband F1 (1–7), F2 (8–14), E1 (15–22), E2 (23–29).
  - Eine Änderung gilt als spaßpositiv, wenn Entscheidungsgewicht oder Umkämpftheit steigen, die Eingaben bis E höchstens ±10 % wandern, der endgültige Tod in F nicht steigt und keine Kennzahl kollabiert.
- **Prototypen als Overlays**, nicht im Produktcode: Muster `kampf/p6b.mjs` (Bruchpunkte über `enc.intents`) und `p6c.mjs` (Gegnerverben). Die Unruhe-Uhr nach `erlebnis/sim/dungeon_clock` neu kalibrieren.
- **Konkrete Spielabläufe** simulieren und als lesbare Protokolle festhalten. Zum Beispiel: Wolfsrudel mit Leittier auf F; Banditenkopfgeld mit Gnade oder Trophäe; Dungeonebene mit Uhr; Elite mit Wuchtschlag; erster Blick auf der Nachtstraße.

**GD4 · Prüfung und Empfehlung**
- Adversariale Prüfung der Prototyp-Messungen: Artefakte der Politik, Seeds, Rangbänder.
- Abschlussbericht mit Empfehlung je Paket: übernehmen, anpassen oder verwerfen. Dazu Fachplanentwurf für Codex und Entscheidungsvorlage (§10).

## 9 Gesicherte unfertige Ansätze auf dem Experimentbranch

Branch `experiment/avereth-game-design`, Ordner `avereth-engine/tools/gd/`:

| Pfad | Inhalt | Stand |
|---|---|---|
| `probes/gd1/kampf/` | `h.mjs` (Harness mit Politiken basic/skill/defensive/resource/smart/smartNoMinor und `run()`), `p0`–`p8`, `p6b`/`p6c` (Overlays für Gegnerverben und Telegraphie), `a1`/`a1b`, `dbg*`, Rohdaten `p1.json`, `p2.json`, `*.txt` | **Overlays P6-B/C sind die Keimzellen der Prototypen 1 und 2** |
| `probes/gd1/simulation/` | `depth/depth.mjs` (Lookahead-Politik `look`, K frische Würfel, Kennzahlen meanOptions, meanSpread, bigDecisionPct, differsFromSkillPolicyPct), `curve/*.mjs`, `session/session.mjs`, `smoke/`, Auswertungen `out_*` | Grundlage des Spaß-Prüfstands |
| `probes/gd1/erlebnis/` | `sim/` (attrition, dungeon_clock, cfg), Entscheidungslisten aus U37/U38 | Unruhe-Uhr unkalibriert |
| `probes/gd1/sozial/` | p1–p9 (Gruppe, Banditenmoral, Carry, Kopfgeld, Gnaden-XP, Bruchpunkt), `p5lib.mjs` | |
| `probes/gd1/progression/probes/` | Statbuilds, E-Klasse, Level-up-Wert, Verfall flacher Boni, giant-Tat | |
| `probes/gd1/wirtschaft/`, `gilde/`, `welt/`, `kanon/` | Proben der ungeprüften bzw. Kanon-Linsen | |
| `probes/gd1/verify_*/` | Gegenproben der Verifier (`verify_kampf/v1–v4`, `verify_erlebnis/mid`, `verify_progression/v1`, `verify_sozial/v1_fates.py`, `verify_simulation/*`, angefangen `verify_wirtschaft/v1_craft.mjs`) | |
| `workflows/gd1-understand.js` | GD1-Workflow (Reader → Verifier je Linse) | Pfadkonstanten `SCR`, `ENG`, `DOCS` vor Wiederverwendung anpassen |

**Nicht gesichert und warum:**
- Kopien der Engine (`port324/`, `engine_copy/`) und des Adventure-Labs (`simulation/lab/`) sind aus Git reproduzierbar (`git archive origin/experiment/adventure-simulation-lab avereth-engine/tools/sim`).
- Große Rohdaten über 300 KB (z. B. `baseline100/results.jsonl` mit 28 MB, Lab-CSV) sind durch die Skripte reproduzierbar.
- Spieltest-Originale `erlebnis/u37/` liegen auf main unter `testrun_10b/`.
- Bilder wurden nicht übernommen.

Die Skripte verwenden absolute Pfade `/home/user/Claude-AI-RPG-Game/avereth-engine` und teils den alten Scratch-Pfad. Vor dem Lauf anpassen.

## 10 Offene Nutzerentscheidungen (für später vorbereiten, jetzt nicht entschieden)

1. **Kanon §5 „Kapitulation gibt kein XP“** für Bezwingen-XP aufheben? Voraussetzung für Paket 2.
2. **KAMPF-18 und KAMPF-20 als F/E-Bau** zulassen? Laut Register heute D+.
3. **Favored**: echte Wirkung (Attributschwellen) oder Versprechen im Text streichen?
4. **Gildenbrett**: Auftragsslots und Abbruch nur am Schalter. Ist ein solcher Eingriff in die freie Annahme erwünscht?
5. **Rast im Dungeon**: Darf sie Risiko kosten (Unruhe-Uhr)? Der Besitzer will laut Review `testrun_10b/user-20261130-143042-276/REVIEW.md` §4, dass ein starker F-Held einen Dungeon solo mit Rast und Verbrauchsgütern schafft. Die Uhr muss das erhalten.
6. **Schnittstelle zu Codex**: Der Champion-Takt in `combat_director.js` ist für Bossmechanik reserviert. Wer baut den Anschluss?

## 11 Fortsetzungsanleitung

**Einstieg (5 Minuten Lesen):** dieser Bericht §4 und §6, dann `02_BEFUNDE_UND_CHANCEN.md` für die gewählten Bündel, dann die betroffenen Linsenberichte §8 (Chancen) und §9 (Proben).

**Schritte**

1. Branch holen und auf den aktuellen A0-Stand bringen. Der Branch enthält nur `avereth-engine/tools/gd/`, der Rebase ist daher konfliktfrei:
   ```bash
   git fetch origin experiment/avereth-game-design experiment/211-openrouter-helper-single-runner
   ```
   ```bash
   git checkout experiment/avereth-game-design && git rebase origin/experiment/211-openrouter-helper-single-runner
   ```
2. Hauptdokumente lesend als eigenen Arbeitsbaum bereitstellen (nicht im Produktbaum arbeiten):
   ```bash
   git worktree add --detach <SCRATCH>/main-docs origin/main
   ```
3. Scratch-Struktur wiederherstellen: Linsenberichte nach `<SCRATCH>/gd1/` kopieren (aus `recherche/AVERETH_GAME_DESIGN_EXPERIMENT/linsen/`), Proben aus `avereth-engine/tools/gd/probes/gd1/` daneben. In den Skripten `ROOT`/`ENG` und Scratch-Pfade anpassen.
4. Rauchtest des Harness, wie in GD1:
   ```bash
   cd avereth-engine && env -u OPENROUTER_API_KEY -u AVERETH_LLM_KEY -u AVERETH_LIVE_API_KEY node tools/sim/combat.mjs
   ```
   Danach `probes/gd1/kampf/p6b.mjs` und `probes/gd1/simulation/depth/depth.mjs 4 60` auf .325 erneut laufen lassen. Weichen die Zahlen von §5 ab, ist .325 die Ursache.
5. Verifier nachholen (Wirtschaft, Gilde, Welt):
   - In `tools/gd/workflows/gd1-understand.js` `SCR`, `ENG` und `DOCS` setzen.
   - Die Reader-Stufe entfernen, sodass nur `agent(verify…)` bleibt.
   - Die Schmerzpunkte aus `linsen/gd1_results.json` (`readers.<linse>.pain_points`) über `args` übergeben.
   - Nicht das ganze Skript mit `args: ["wirtschaft","gilde","welt"]` starten: Die Reader würden neu laufen und die Berichte überschreiben.
6. GD2 nach §8 starten, dann GD3 (zuerst den Prüfstand), dann GD4.
7. Am Ende Bericht und Anhang in diesem Ordner fortschreiben. Keine Produktintegration ohne Nutzerentscheidung.

**Arbeitsregeln für die Fortsetzung**
- Tests immer ohne Schlüssel:
  ```bash
  env -u OPENROUTER_API_KEY -u AVERETH_LLM_KEY -u AVERETH_LIVE_API_KEY npm test
  ```
- Keine kostenpflichtigen Modellaufrufe ohne neue Freigabe.
- Codex-Dateien (Figur, Bühne, Kampfbewegung usw.) nicht anfassen.
- Regelmäßig auf dem Experimentbranch committen und pushen.
- Commit-Abschluss mit Co-Authored-By und Claude-Session gemäß `01_ARBEITSWEISE`.
