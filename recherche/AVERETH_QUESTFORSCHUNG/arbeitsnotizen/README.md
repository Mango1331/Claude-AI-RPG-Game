# Arbeitsnotizen

Dieser Ordner enthält die Arbeitsstände hinter dem Bericht. Sie sind nicht redigiert. Jede Aussage trägt einen Beleg als Datei:Zeile oder einen Messbefehl. Pfade zum Arbeitsordner der Forschung sind durch `<Arbeitsordner>` ersetzt, Pfade zum Produkt durch `<A0-Checkout .295>` oder `<A0-Checkout>`. Die Messskripte unter `verein/` im Arbeitsordner sind nicht mitkopiert. Ausnahmen sind der Prüfstand „Variante vor jeder Regel“ (`varianten.mjs`) und das Audit-Skript `module_merkmale.mjs`; beide liegen unter [`../prototyp/tools/`](../prototyp/tools/).

Es gibt drei Runden:

| Runde | Notizen | Produktstand | Sprache | Status |
|---|---|---|---|---|
| Architekturvereinfachung | 00_ARBEITSHYPOTHESE, V1–V4, E1–E11, SYNTHESE | **.295** (A0 `c7958ede`), main `c4b91557` | deutsch | **aktuell**; SYNTHESE ist die verbindliche Linie |
| Umsetzung Questarchitektur | Q1 | **.295** → `experiment/quest-architecture` | deutsch | **aktuell**; Bericht in [10](../10_UMSETZUNG_QUESTARCHITEKTUR.md) |
| erste Forschungsrunde | R1–R8 | .292 (A0 `2d6d393d`) | englisch (R4 deutsch) | **historisch**; Belege gegen .292, für .295 nicht neu geprüft |

## Architekturvereinfachung (Grundlage .295)

Die Notizen folgen der Nutzerergänzung „so einfach wie möglich“. V steht für Bestandsaufnahme, E für Entwurf und Prüfung. Sie sind die Faktenbasis für [Kapitel 07](../07_VEREINFACHUNG.md) und die Neufassung der Kapitel 01 bis 06.

**Lesehilfe Kürzel.** In den Notizen E1–E8 heißen die Planerregeln noch R1–R4 und die neuen Mindesttexte noch R1–R5. Der Bericht und die SYNTHESE nennen sie P1–P4 und T1–T5. Die alten Kürzel stehen vor allem in E1 §3, E4, E5, E6 §4, E7 und E8. In E4, E5 und E8 stehen beide Bedeutungen nebeneinander, dort entscheidet der Zusammenhang. In V1–V4 kommen beide nicht vor.
- **P1–P4, Planerregeln:** P1 Startauftrag (erstes Brett), P2 eine Räumung, P3 auffüllen bis etwa fünf, P4 Angebotswechsel. In E1, E4 und E5 heißt R4 noch „rollierend“. Seit E6 ist es der Schalter zwischen Tagesbrett (Standard) und rollierendem Brett. Ausnahme: E4 §1a nennt das Auffüllen auf etwa fünf einmal „Planerregel R4“ (Tabellenzeile V1#9, B7); gemeint ist P3.
- **T1–T5, Mindesttexte:** T1 Erzähler, alle Stimmen (244 Zeichen); T2 Kreativaufruf, nur Stimme K (429); T3 Erzähler, nur Stimme N (175); T5 Lorebook #28 (220). E4 §7 vergibt keine Nummer 4.
- **Unverändert R:** die Regeln des Kerns v2.2 (R1–R31, E3), die Ringe um eine Halle (R0–R4, E6 §6; R ≤ 2 heißt höchstens Ring 2) und die Notizen der ersten Runde (R1–R8). In V3 sind die Ringe noch anders geschnitten (R3 = übriges Reich); es gilt E6 §6.
- **Achtung, gleiche Kürzel:** In V2 und E4 §2 sind P1–P19 die Abschnitte des Planner-Prompts (Planner = Modellrolle, die die Befehle eines Zugs plant), nicht die Planerregeln. T1 heißt im Produkt auch die Teilstufe (contract_terms.js:33).

| Notiz | Thema in einer Zeile |
|---|---|
| [00_ARBEITSHYPOTHESE](00_ARBEITSHYPOTHESE.md) | Ausgangshypothese der schlanken Architektur (Rollen, Bausteine, Stimme) zur kritischen Prüfung, nicht beschlossen |
| [V1](V1_BRETTGENERATOR.md) | Bestand des Brettgenerators auf .295: Prompt mit 13.403 Zeichen, 109 Antwortfelder, Einstufung jedes Felds |
| [V2](V2_VERTRAEGE_LOREBOOK.md) | Inventur der Quest-, Brett- und Vertragsregeln in Code, Erzählervertrag und Lorebook auf .295, eingestuft als modell_kreativ, engine_ableitbar, redundant, entfaellt, vereinfachen oder bleibt |
| [V3](V3_WELTDATEN.md) | Was die Engine aus den Weltdaten von .295 selbst ableiten kann: Ableitungstabelle je Auftragsfeld, Probe je Halle, Lücken je Auftragsart |
| [V4](V4_BRETTLAEUFE.md) | Kosten und Fehler echter Brettläufe (Harness .285/.287, Nutzerroute bis .290): 46 % der Anlässe brauchten einen zweiten Aufruf, Median 82 s je Brett, Reparaturgründe |
| [E1](E1_SCHLANK_BAU.md) | Bau des schlanken Prototyps: Weltauszug `welt295.json`, drei Bausteine ERLEGEN, RÄUMEN, STELLEN, Planer und Kern |
| [E2](E2_SCHLANK_STIMME.md) | Stimme der Aushänge im Vergleich: N (Erzählerblock im Lesezug), K (eigener Kreativaufruf), O (Hakenpakete) |
| [E3](E3_KERNAUDIT.md) | Audit des Erfüllungskerns v2.2 und des Planers: aus 31 Regeln werden für Stufe 1 zehn bis elf Kernsätze, einfachere Semantiken geprobt, Regeln je Stufe |
| [E4](E4_STREICHLISTE.md) | Streichliste mit Zeichenzahlen: was sofort entfällt (S0), was mit Stufe 1a entfällt (S1), Gegenproben der Einstufungen aus V1 und V2 |
| [E5](E5_KRITIK.md) | Adversariale Kritik an E1 bis E4: Reparaturen im Prototyp, schwächer belegte Aussagen, versteckte Sonderregeln, Widersprüche |
| [E6](E6_ANGLEICH.md) | Angleich an das Produkt: Zählung wie im Produkt, Robustheit (bei 947 wahren Erfüllungen 0 falsche und 0 nicht erkannte, vorher 41 und 500), Startregel, Kampfprobe, Ringe, Tagesbrett, Siegel |
| [E7](E7_ABENTEUERPLATZ.md) | Abenteuerplatz Stufe 1b: ein Brettplatz aus Bibliothek oder Engine-Rahmen, Fähigkeitsfilter, Verankerung in .295, Simulation, Beispielbretter |
| [E8](E8_BERICHTSKRITIK.md) | Gesamtkritik des Berichts vor der Abgabe: Widersprüche zwischen Kapiteln, Zahlenstichproben mit Skriptläufen, veraltete Fakten, Links, Abdeckung von Auftrag und Ergänzung |
| [E9](E9_DEMO.md) | Demo der empfohlenen Linie: Schalter Stufe 1a / 1b, Ereignisprobe gegen den Kern, Produktverweise im Prototyp gegen .295 geprüft, Kopie ohne Checkout lauffähig, Bilderstrecke; mit Gegenprüfung (§11). Erledigt die offenen Punkte aus E8 §8 zu Bildern, Kopie und Benennung |
| [E10](E10_NACHMESSUNG.md) | Nachmessung nach der Endprüfung: Rang E mit Radius 4, Stufe 1b ohne Bergung (Abhängigkeit von RECOVER), Brettgröße und Abenteuer je Brett; neue Schalter in `statistik1b.mjs` mit 7 Tests |
| [E11](E11_PAKET.md) | Paket: Demo-Beschriftung „Stellung“ statt „Kopfgeld“ für die STELLEN-Etage, Neubau von `Gildenbrett.html`, Bilder neu erzeugt, `varianten.mjs` im Paket, Escaping spitzer Klammern für GitHub |
| [SYNTHESE](SYNTHESE.md) | **verbindliche Linie** für den Bericht: Grundsatz, Bausteine, Brett, Stufen, Entscheidungen des Nutzers, Umgang mit der früheren Forschung, Belegqualität |

## Umsetzung Questarchitektur

| Notiz | Thema |
|---|---|
| [Q1](Q1_TESTKLASSIFIKATION.tsv) | Einordnung der historischen Tests beim Umbau (241 Zeilen: Datei, Test, Klasse, Maßnahme, Begründung); Zusammenfassung in [10 §6](../10_UMSETZUNG_QUESTARCHITEKTUR.md#6--prüfungen) |

## Erste Forschungsrunde (historisch, Grundlage .292)

Englische Forschungsnotizen mit Datei- und Zeilenbelegen gegen A0 `2d6d393d` (.292). Sie waren die Faktenbasis der ersten Fassung von Kapitel 01 und 03. Jede Aussage ist als umgesetzt, nur geplant oder beschlossen und pausiert markiert. Widersprüche sind benannt. Für .295 gelten die Zeilenangaben nicht ohne neue Prüfung. Laut V1 sind guild.js, contract_terms.js, objectives.js, dungeon.js, rules.json und monsters.json zwischen .292 und .295 byte-gleich; die übrigen Dateien nicht.

| Notiz | Thema |
|---|---|
| [R1](R1_board_generation.md) | Wie das Gildenbrett heute erzeugt, geprüft und erneuert wird |
| [R2](R2_contract_lifecycle.md) | Lebenszyklus eines Gildenvertrags, Erfüllung, Abgabe, Idempotenz, Revisionen |
| [R3](R3_plan_D_history.md) | Forschung und Fachplan D, Umsetzung, RECOVER-Pause Schritt für Schritt |
| [R4](R4_bug_archaeology.md) | Fehlerarchäologie: 13 Fehlerklassen aus echten Läufen (deutsch) |
| [R5](R5_plans_G_I_world.md) | Fachpläne G und I: Weltanker, Inhalte, Lore gegen Engine |
| [R6](R6_atlas_world_inventory.md) | Atlas- und Weltinventar, Marker, Geleitlinien |
| [R7](R7_architecture.md) | Engine- und Narrationsarchitektur, Revisionen, Kosten |
| [R8](R8_content_rewards_ui.md) | Monster, Stufen, XP und Gold, bestehende Gildenoberfläche |
