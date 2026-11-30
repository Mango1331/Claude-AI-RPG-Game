# Forschung G · Beleg 02 – Natürliche Spielerbefunde User01–User21 und Fundzensus

[Hauptbericht](../AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Teil A ist eine delegierte lesende Auswertung (Claude-Unteragent, nur lesend) aller Feedback-Originale, Reviews und Spielereingaben in `testrun_10b/` mit `recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/C_SPIELERWUENSCHE_USER01_USER20.md` als Ausgangsliste. Ich habe die zentralen Wortlaute stichprobenhaft gegen die Originale geprüft (U01 Z18, U12 Z31, U21 Z21, U21 Fortsetzung 2 Z3 – alle wörtlich vorhanden). Teil B ist mein eigener reproduzierbarer Zensus ([`skripte/g01_fundzensus.py`](skripte/g01_fundzensus.py) → [`ausgaben/g01_fundzensus.json`](ausgaben/g01_fundzensus.json)).

**Kennzeichnung:** W = Spielerwortlaut, P = Paraphrase durch GPT/Claude, E = Spielereingabe im Chat, A = eigene Auswertung der Eventexporte. Z = Zeile, M = Chatnachricht (nullbasiert).

**Ordnerkürzel** (alle unter `testrun_10b/`): U01 `archiv/user-20261104-162404/`, U02 `archiv/user-20261105-050449/`, U04 `archiv/user-20261106-072640/`, U05 `archiv/user-20261118-011503/`, U07 `archiv/user-20261121-171341-204/`, U08 `user-20261122-161817-205/`, U09 `user-20261123-042623-207/`, U11 `…-208/`, U12 `user-20261125-005145-211/`, U13 `…-213/`, U14 `…-215/`, U15 `…-218/`, U16 `…-220/`, U18 `…-265/`, U19 `…-268/`, U21 `user-20261130-143042-276/`.

## A. Belegtabelle (Themen 1–9 des Auftrags)

Themen: 1 besondere Begegnungen/Monotonie · 2 verborgene Orte, Funde · 3 Dungeons, Bosse, besondere Gegner · 4 Händler, Lehrer, Stones · 5 Verwendung von Beute/Geld · 6 einzigartige Ausrüstung, Skills, Klassen · 7 Langzeitziele · 8 Region, Stadt, Feste · 9 organische Abenteuer.

| User/Build | Th. | Wortlaut / Paraphrase | Quelle | Einordnung |
|---|---|---|---|---|
| U01 .155 | 2 | W: „mehr natürlichen loot ausserhalb der Combat corpses. es ist ein dungeon und hat gar nix … Banditen hideouts. (vllt nen wurf wie viel loot aber man sollte schon was finden)“ | U01 `originals/Userfeedback Spielgefühl.txt` Z18 (auch Z6) | Beschwerde + Wunsch |
| U01 | 7 | W: „Beziehungen und Events … bei NPC … müssen ausgebaut werden“ | ebd. Z24 | Wunsch |
| U02 .157 | 2/3/6 | W: „Wieder loot oder versteckte sachen … lootboc drop von elites und mini bossen mit rank … minichance auf "höheres" seltenes bs zu skillstones“ | U02 `originals/user_feedback.txt` Z13 | Wunsch |
| U02 | 4/9 | W: „Tam sollte wissen was und … anbieten mich zum broker zu bringen“; „nach dem clarify erfüllt Tam tatsächlich das versprechen“ | ebd. Z32, Z34 | Beschwerde + positiver Moment |
| U04 .159 | 3/6 | W: „Welches Level hat der Boss? der sollte mindestens lvl 10 sein … lootbox Thema für bosse … Tatenbuch für bessere Klassen Entwicklungen“ | U04 `originals/user_feedback.txt` Z13 | Wunsch |
| U04 | 1/3 | W: „Die Quests sind im Moment viel besser … mit einzelnen high Level f Gegnern auch statt immer nur cull low Level dinger“ | ebd. Z15 | positiv |
| U04 | 1/2/8 | W: „wenig natürliche sachen. also enemies ausserhalb der quests. Encounter außerhalb der gesuchten in der Stadt. Loot und wunder und magie in der welt. hieouts Banditen … es ist zu einfach“ | ebd. Z21 (auch Z17) | Beschwerde |
| U04 | 3/5 | P (GPT): Warden-Autoloot war „ein F-Rang-Bone mit Wert 1 cp“; „Wunsch nach erinnerungswürdiger Bossbeute nachvollziehbar“ | U04 `REVIEW.md` Z182 | Beobachtung |
| U04 | 7 | E: „Do you know about a party that want to clear deeper levels of the dungeon …? i can even pay for them“ | U04 `originals/chat.jsonl.gz` M65 | eigenes Ziel |
| U07 .204 | 7 | P (GPT-Aufzeichnung): Spieler entscheidet selbst, ob er „außerhalb der Gilde jagt bzw. Erfahrungen sammelt“ | U07 `USER_FEEDBACK.md` Z25 | Wunsch |
| U07 | 2/5 | W: „normales looten von camps sollte was rausbringen und kein würfel wurf auslösen … ob du … 3 silber findest oder 6 silber und ein schwert“ | U07 `ORIGINAL_USER_FEEDBACK_PHASE2.txt` Z7 | Beschwerde |
| U07 | 9 | E: Alaric befreit den Fuhrmann, lehnt den Lohn ab und findet auf eigene Suche ein Lager; P (GPT): „Stimmige Weltreaktion“ | U07 `ORIGINAL_CHAT_PHASE2.jsonl` M19–33; `REVIEW_GPT_PHASE2_2026-11-21.md` Z11–12 | positiver Spielmoment |
| U08 .205 | 1 | W: „beide der letzten test runs haben auf dem weg zum dungeon einen break drinnen mit einem vorfall“ | U08 `originals/spielgefuehl.txt` Z1 | Beobachtung (Wiederholung) |
| U08 | 4/5/6 | E: „everything i looted besieds the Skill stone … where to sell skill stones best“; A: Sonderbelohnung des Wardens war ein F-Rank Skill Stone | U08 `originals/chat.jsonl` M59; `originals/events.json` | Stein als Ware, nicht gelernt |
| U08 | 4 | W: „in der Guild hall werden primer aufgelistet … das teraining aber hier im shop … wurde nichts aufgelistet“ | U08 spielgefuehl Z11 | Beobachtung |
| U09 .207 | 9 | P (GPT): Brücke misslungen mit Schaden, danach improvisierte Überquerung, „spielerisch erwünscht“ | U09 `REVIEW.md` Z24 | positiv, nur Paraphrase |
| U11 .208 | 9 | E: „lets go ill help you out for the part“ (Bren); P: die erzählte Hilfe wurde nicht gespeichert | U11 `originals/chat.jsonl` M17; `REVIEW.md` Z19 | organisch, mechanisch verloren |
| U12 .211 | 1/9 | W: „Banditen … cooler Encounter an sich … Random Encounter auch schwerer sein darf wo ich … wirklich überlegen muss ob ich nicht einfach das silber zahle“ | U12 `FEEDBACK_SPIELGEFUEHL.md` Z9 | positiv + Wunsch |
| U12 | 1 | W: „PULSE … abwechslungsreicher machen. gefühlt sind es oft spuren oder merkwürdige dinge denen ich folgen müsste“ | ebd. Z19 | Beschwerde |
| U12 | 4/5/6 | W: „Verkauf überraschend gut … 300 Copper“ (Z21); „bietet mir genau stäbe an die ich mir leisten kann“ (Z29); „skillstones … gehartcoded? oder … Trainer mäßig? … Raritäten“ (Z31) | ebd. | positiv / Frage |
| U12 | 5/7/8 | E: „does the guild have a map of the city? or atleast the market district“ (M87); „to a good business relationship“ (M111); „weapong upgrade … maybe even common skill stones“ (M133). Gekauft: Rüstung 56 cp, Superior Staff 260 cp | U12 `originals/User12_211_Quellenarchiv.zip` → `phase-b/chat.jsonl`; `CODEX_GEGENREVIEW.md` Z36 | Geld aktiv genutzt |
| U12 | 9 | E: gibt den Ghoulauftrag zurück, „with the flood there is no way …“ | ebd. M85 | organische Entscheidung |
| U13 .213 | 9 | W: „Hauptaktion Surrender … die müssen das ablehnen oder annehmen können“ (nach Banditen-Wegzoll) | U13 `originals/feedback.txt` Z1 | Wunsch aus einer Begegnung |
| U14 .215 | 7/9 | W: „Sollten wir Party System planen?“; „der Narrator hat Ossen nun missen lassen“ | U14 `originals/feedback.txt` Z5, Z7 | Wunsch / Beschwerde |
| U15 .218 | 9 | E: „ill let the guild know. maybe they will post a quest about it … the singular bigger wolf“ (M103); P: Thread nicht aufgelöst | U15 `originals/chat.jsonl`; `CODEX_GEGENREVIEW.md` Z76 | erwartet Folgeauftrag |
| U15 | 5/6 | E: fünfmal `#item superior F-Rank sceptre`, ohne Erfolg | U15 Chat M115–123; `REVIEW.md` Z15 | Interesse an Bossbeute, Werkzeug scheitert |
| U16 .220 | 9 | W: „Dammar wäre ich gespannt was gespeichert wird und die threads von seinen Informationen“; E: „find the goblin outpost Dammar told me about“ | U16 `originals/feedback.txt` Z3; Chat M27 | Neugier, positiv |
| U18 .265/.266 | 7/9 | W: „Dann und Sera sind nicht am abend in der gilden halle wie sie gesagt hatten … funktioniert … so halb“ | U18 `USER_FEEDBACK_05.txt` Z3 | gemischt |
| U19 .268 | 1/9 | W: „es kommt so vor als würde immer was passieren“; „PULSE Unterbrechung hat mich irgendwie zum dungeon gebracht? da verlier ich den überblick“ | U19 `PLAYER_FEEDBACK.txt` Z1, Z3 | Beschwerde |
| U21 .276 | 1/3 | W: „2 ghouls … auf 2 unterschiedlichen entfernungsbändern was cool zu sehen ist hatten wir davor noch nie in meinen Tests“ | U21 `fortsetzung_2/originals/feedback.txt` Z3 | positiv, Neuheit |
| U21 | 3 | W: „mehr Gegner in den dungeon aber halt auf räume verteilt … so das man Ressourcen schon gut planen muss alleine“ | U21 `originals/feedback.txt` Z21 | Wunsch (E-D1 beschlossen) |
| U21 | 7/9 | W: „wenn es um schüler oder gefährten geht“ (Z25); P (GPT): Party aus der Begegnung mit Doran „narrativ interessanter Einstieg“ | U21 feedback; `REVIEW.md` Z54 | Ausblick / positiv |
| U21 | 8 | W: „steht Glassmere als Siedlung drinnen. sollte das nicht eine Großstadt sein? oder hatten wir Hauptstadt?“ | U21 feedback Z1 | Weltgefühl |
| U21 | 5/6 | A: Bossloot „superior F-Rank orb · MATK 18 (+8)“ und „Glimmer Queen Trophy ~60 cp“; kein `item.equipped` des Spielers; P: „Keine Rast und kein Kauf“, Ende mit 203 cp | `originals/events.json`; `fortsetzung_2/REVIEW_2.md` Z9 | Beobachtung |
| U02/U04/U21 | 1 | W: „ich … immer "first strike"“; „cheat runde für jeden fight“; „vllt sollten wir first strike einfach wieder rausnehmen“ | U02 Z7; U04 Z3; U21 F2 Z1 | monotoner Kampfeinstieg (in .277 K4 entschieden) |

### Quantitative Übersicht

Basis: 18 Usertests mit originalem Feedbacktext (ohne User03, User09, User10). Klammerwerte: zusätzliche Belege aus Eingaben oder Reviews.

| Thema | Wortlaut im Feedback | zusätzlich |
|---|---|---|
| 1 Begegnungen, Monotonie | 6: U02, U04, U08, U12, U19, U21 | – |
| 2 Verborgene Orte, Loot | 5: U01, U02, U04, U07, U16 | (8 mit eigenen Loot-Suchen) |
| 3 Dungeon, Bosse, Gegner | 6: U02, U04, U05, U08, U18, U21 | – |
| 4 Händler, Training, Stones | 4: U02, U08, U12, U15 | Lehrer/Meister als eigener Wunsch: 0 |
| 5 Beute- und Geldnutzung | 4: U02, U07, U08, U12 | (Bossloot ungenutzt: U08, U15, U18, U21) |
| 6 Ausrüstung, Skills, Klassen | 5: U02, U04, U12, U15, U21 | – |
| 7 Langzeitziele | 3: U01, U14, U21 (+U07 nur GPT-Aufzeichnung) | (6 Eingaben: U04, 12, 15, 16, 18, 21) |
| 8 Region, Stadt | 2: U04, U21 | (U12) |
| 9 Organische Abenteuer | 7: U12, U13, U14, U16, U18, U19, U21 | (U07, U11, U15) |

### Kernbefunde (Teil A)

1. **Von „mehr Welt“ zu „vielfältigerer Welt“.** Vor PULSE fehlte Welt außerhalb der Questkette (U01, U02, U04, U07); seit PULSE wird Häufigkeit und Gleichförmigkeit kritisiert (U08, U12, U19). Spuren und Seltsames auf dem Weg zum Auftrag werden laut Eingaben oft ignoriert.
2. **Begegnungen mit Personen tragen die organischsten Abenteuer** (Fuhrmann U07, Bren U11, Ossen U14, Tomas/großer Wolf U15, Dammar U16, Doran U21) – sie scheitern aber oft an der Persistenz (Forschung C/B adressieren das).
3. **Positiv erinnert werden Gefahr, echte Entscheidung und Neuheit** (Banditen U12, Kapitulation U13, einzelne höherlevelige F-Gegner U04, Ghoule auf zwei Distanzbändern U21). Gegenpol: „zu einfach“ (U04) und der monotone Kampfeinstieg.
4. **Bossbeute ist umgesetzt, findet aber keinen Widerhall.** Früh gewünscht (U02, U04), seit Bossloot V1 vorhanden – kein Feedback erwähnt sie; Waffen wurden nicht angelegt (U15, U18, U21), der Skill Stone sollte verkauft werden (U08 M59), `#item` scheiterte (U15).
5. **Geld wirkt, wenn die Handelskette funktioniert** (U12 verkauft gebündelt, rüstet auf, pflegt eine Händlerbeziehung); anderswo sammelt sich Geld ohne Ausgabe (U21: 203 cp, kein Kauf).
6. **Besonderheit soll verdient und sichtbar sein** (Tatenbuch, seltene Drops, Stone-Raritäten, verständlicher PP-Fortschritt; Ressourcendruck im Dungeon U21).
7. **Selbstgesetzte Langzeitziele sind sozial** (Party, Gefährten, Wiedersehen, Schüler; U04 M65, U14, U16, U18, U21).

### Nicht belegt / Lücken

- **Kein natürlicher Beleg** für: Feste, Traditionen, regionale Bräuche, reisende Händler; Crafting oder „was mache ich mit Material X“; „nichts zu kaufen“; Lehrer/Meister als eigener Wunsch (nur die Frage „Trainer mäßig“, U12 Z31); Haus, Besitz, Ruf oder Rang als Ziel; „was soll ich als Nächstes tun“; Kisten/Truhen; Trophäen-Kommentare. „Langeweile“ kommt nur einmal vor und betrifft das CSS.
- **Fehlende Originale:** User03 und User10 ohne Feedback, User09 nur GPT-Paraphrase; User07 Phase 1 nur als GPT-Aufzeichnung; User12 als normalisierte Kopie (Original im ZIP); User06 ohne Chat-JSONL.
- **Belegart:** A-Befunde sind eigene Eventauswertung; die Wirkung auf die Motivation ist Schlussfolgerung, kein Beleg.

## B. Fundzensus der Eventexporte (G01, eigene Auswertung)

17 persönliche Läufe mit Eventexport (Builds .155–.276), je Lauf nach Nachrichtenindex entdoppelt: **733 Nachrichten, 6,85 Spieltage** (längster Lauf 1,23 Spieltage). Daraus folgt der Arbeitstakt dieses Berichts: **≈ 100 Nachrichten je Spieltag**.

| Größe | Befund |
|---|---|
| Gebuchte Gegenstände nach Herkunft | Beute 44 · Gildenobjekte 37 · Erzählung 32 · Startausrüstung 8 · Sonderbelohnung 5 · Kauf 1 · Aufheben 1 |
| Rang | ausschließlich F (kein E-Fund in einem persönlichen Lauf) |
| Ausrüstungsqualität | common 11 · superior 2 (beide Bossloot) · crude 1 |
| Sonderbelohnungen | 3 × Guardian-Erstsieg, 1 × Boss-Erstsieg (Skill Stone, superior Zepter/Orb, zwei Trophäen) |
| Etablierte Dungeons | nur die drei Inhalts-Dungeons (Mossback 7, Old Crown 5, Glimmerdeep 4 Läufe); **kein im Spiel entdeckter echter Dungeon** |
| Neue Orte | 84 site (großteils Habitate der Boardaufträge in M11), 50 interior, 10 wilderness, 2 district; 13 Ortsmeldungen „told“ |
| Ortsmerkmale | 10 hazard, 4 obstacle, 1 verborgene hazard (Steinkreis) |
| Threads | sign 39 · threat 22 · promise 15 · mystery 8 |
| Kreaturenprofile | Dungeon: 53 normal, 3 elite (alle Guardians), 4 boss; außerhalb: 40 normal, 2 mit Individualvariation, **0 elite, 0 boss** |
| Taten | 64 besiegte Gegner, 35 stärkere, 2 außergewöhnliche Siege; Feats „giant“ 1, „survival“ 1 |
| Wachstum | 55 skill.progress, 23 growth.noted, 1 growth.evidence, 1 skill.defined; kein gebuchter Lehrerunterricht, keine Evolution |

**Lesart:** Die heutige natürliche Welt ist gleichförmig F-rangig. Alles Besondere stammt aus den drei vorgegebenen Dungeons; außerhalb gibt es keine außergewöhnlichen Individuen, keine neu entdeckten Dungeons, kaum Funde außer Kampfbeute. Das deckt sich mit dem ältesten Spielerwunsch (U01, U02, U04: „Loot und wunder und magie in der welt“). Die Kürze der Läufe (≤ 1,2 Spieltage) ist zugleich eine Messgrenze: Seltenes kann in so kurzen Kampagnen kaum auftreten, und tages- oder saisonbasierte Inhalte würden heute fast nie gesehen.
