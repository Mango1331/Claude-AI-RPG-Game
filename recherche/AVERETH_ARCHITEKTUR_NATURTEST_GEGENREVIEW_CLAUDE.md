# Avereth · Unabhängiger Gegenreview des Architektur-Naturtests (Claude)

**10. Dezember 2026 · Phase A des Auftrags „Unabhängiger Naturtest-Gegenreview und konsolidierter Fachplan für Mechanikverbesserungen“.**

Dieser Bericht ist eigenständig entstanden. Das Dokument `recherche/AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md` habe ich vor der Veröffentlichung dieses Berichts **nicht gelesen**. Der Vergleich mit dem GPT-Review und dem persönlichen Nutzerfeedback folgt erst im Fachplan (Phase B/C) als eigener Abschnitt. Dieser Bericht wird danach nicht an GPT-Befunde angepasst. Ergänzungen stehen nur im Fachplan.

Grenzen: keine Produktänderung, kein Eingriff in `experiment/287-architecture-simplification` oder die reguläre Engine, keine Versionsanhebung, keine Kanon- oder Registerentscheidung, keine bezahlten Modellaufrufe (Providerbudget 0 USD), keine Featherless-Automatisierung, keine persönlichen SillyTavern-Daten. Alle Gegenproben liefen lokal und kostenlos auf getrennten Arbeitsbäumen bestehender Commits; die Skripte liegen als Belege unter [`testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/claude_gegenproben/`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/claude_gegenproben/README.md).

Bezugsstände: A0 = reguläres .287 `851f6278`, Phase-2-Vergleichsstand `d75211ce` (Produkt `7682d321`), K13 `2d7332ea`, K14 `11d7ab1b`, Naturtest-Abschlussdokumente `6318f677`, `main` mit GPT-/Nutzerfeedback `24b58891`.

Befundkennungen: `CLAUDE-NAT-nn`.

---

## Kurzfassung

1. **Technisch ist der Stand belastbarer als spielerisch.** In 1154 bewerteten Eingaben gab es keinen Produktabbruch. Kämpfe, die einmal laufen, werden exakt gebucht. Gold, Gebühren, Registrierung, Käufe, bekannte Reisen mit PULSE-Halten und Lieferaufträge funktionieren überwiegend. Aus Spielersicht scheitern aber gerade die Kernschleifen eines Gilden-Abenteurers in Serie: **Jagdaufträge**, **Kampfbeginn aus mittlerer Distanz**, **Suche nach noch unbekannten Orten** und **beiläufiger Umgang mit fremden Gegenständen**.
2. **Drei strukturelle Ursachen statt vieler kleiner Fehler.**
   - **P-Prüfungen hängen an V-Daten ohne Engine-Hoheit.** Jagdzählung vergleicht den frei erfundenen Artnamen des Extraktors wortgleich; die Reichweitenprüfung nutzt Abstandsbänder, die der Extraktor ohne Bewegung verschiebt; Ankunft an neuen Orten hängt allein an einer Ortszeile des Extraktors.
   - **Alles-oder-nichts-Ablehnungen.** Ist ein Teil einer Nachricht unzulässig (der Angriff), fallen auch die zulässigen Teile (die Annäherung, der Weg) weg. Der Spieler kommt nicht voran und wiederholt dieselbe Eingabe.
   - **Unsichtbare Gründe.** Die Engine lehnt zu Recht oder zu Unrecht ab, nennt dem Spieler aber nicht den tatsächlichen Grund. Der Erzähler erfindet dann Begründungen („sie starb an den Beeten, war aber nicht von den Beeten“).
3. **Die Jagdblockade ist eine Regression gegenüber A0, keine bewusste Regel.** A0 zählte eine erlegte Kreatur über ihre Populationszugehörigkeit; der Name des Einzeltiers entschied ausdrücklich nichts. §13.4.5 ersetzte das durch wortgleiche Artnamen (`sameSpecies`) und bezeichnete das als „bestehend“. Das war ein Fehler meines eigenen früheren Plans. Die Run21-Zusicherung, mit der KR2-12 verworfen wurde, ist eine **in Arch-P3 angepasste** Fassung, die genau diese Regression festschreibt; die A0-Originalfassung verlangt das Gegenteil (Gegenprobe: K14 zählt 0, A0 zählt 1).
4. **Die Kampfeinstiegs-Hypothese des Abschlussberichts trifft nicht zu.** Die Engine prüft den Angriff nicht „ohne die erklärte Bewegung“. An drei Originalzuständen ist die erklärte Annäherung korrekt angekommen; abgelehnt wird, weil das Ziel zwei Bänder entfernt steht (MEDIUM) und eine Annäherung nur ein Band überbrückt. Die Fehlermeldung nennt dabei den Abstand **nach** der Annäherung („is at SHORT“) und behauptet „no declared movement“. Das hat Spieler und Bewerter in die Irre geführt. Der native HUD-Weg folgt derselben Regel, prüft vor dem Senden und bietet vor Kampfbeginn **keine** Möglichkeit, sich allein zu nähern.
5. **Die Abnahmekennzahlen sind als Gesamturteil richtig (NO-GO), als Diagnose aber schwach.** Die Wiederherstellungsquote mischt harmlose Extraktorlücken (in Phase 2 zu 82 % von selbst behoben) mit strukturellen Blockaden (Jagd 0 von 34 Gelegenheiten über alle Gruppen, Reise 9 von 33 in den langen Läufen). Eine einzige Blockade zählt bis zu vierzehnmal. K13 und K14 sind je zwei andersartige Kampagnen; Unterschiede zu Phase 2 sind nicht kausal deutbar.
6. **Empfehlung:** keine weiteren Einzelkorrekturen an Sprachlesern. Stattdessen wenige kleine, allgemeine Korrekturen an den drei Ursachen: Populationszugehörigkeit statt Namensgleichheit; Ausführung der zulässigen Teile einer Nachricht mit klarer Meldung; Engine-gebuchte Standardankunft auch für neue Ziele; Gebrauch fremder Dinge ohne Besitzwechsel; begründete Ablehnungen in Systemzeile, HUD und Erzählerkontext.

---

## 1. Prüfstände und tatsächlicher Prüfumfang

### 1.1 Gelesen

- Abschlussbericht, Phase-1-Bericht und Änderungsindex des Naturtests; Architekturplan §12.7, §13 (insbesondere §13.4, §13.10) und §14; Register ENT-409–417; Designkanon §5 (Kampf) und §6 (Aufträge); `01_ARBEITSWEISE_GPT_CODEX.md`, `03_AKTUELLER_PROJEKTSTAND.md`.
- Archiv `testrun_10b/openrouter-20261210-architektur-naturtest/`: README, `RUBRIC.md`, `WATCH.md`, `P2_EVAL_BRIEF.md`, alle 40 `*.eval.json`, `experiments.json` (KR2-01–14, Zurückgestelltes, Laborereignisse), der verworfene Diff `discarded/KR2-12v1_population_specific_name.diff`.
- Originalchats mit Engine-Ereignissen vollständig ausgewertet für **P2-K14-R-24067** (Kampfeinstieg, Wolfsjagd), **P2-W-24057-T1** (Schlangenjagd, Besitz, Kampfeinstieg) und **P2-W-24049** (Kampfeinstieg). Für alle übrigen Läufe habe ich die Bewertungszeilen und die Ereignisprotokolle (Questzustände, Annahmen, Abgaben) maschinell ausgewertet, aber nicht jede Eingabe selbst gelesen.
- Code am K14-Stand und, wo es um Regressionen ging, am A0-Stand: `src/v4/guild.js`, `domain.js`, `population.js`, `planner.js`, `commands.js`, `world.js`, `src/combat.js`, `src/engine.js`, `src/action_input.js`, `src/action_composer.js`, `content/commands.json`, `content/deltas.json`, `content/rules.json`, Testdatei `tests/v4/patch_run21_habitat_catalog.test.js` (A0 und K14).

### 1.2 Ausgeführt

- Neuauszählung aller 1154 Bewertungszeilen nach Produktstand, Ursache, Ablehnungsart und Wiederherstellung (Abschnitt 3).
- Ereignisauswertung aller Läufe: angenommene und abgeschlossene Jagdaufträge, abgelehnte Abgaben.
- Freie Nachstellung des Kampfeinstiegs an drei Originalzuständen mit der K14-Engine: Freitextweg (`playerTurn` mit dem Original-Plan) und HUD-Weg (`validateActionSelection`), jeweils wie gefaltet, mit erzwungenem SHORT und mit erzwungenem MEDIUM.
- Run21-Test an A0 und K14 (beide grün, 8/8) und eine Gegenprobe „wie aufgezeichnet“ an K14.

### 1.3 Nicht geprüft

- **Kein echter HUD-Klick im Browser.** Den HUD-Weg habe ich über dieselben Prüffunktionen nachgestellt, die der HUD vor dem Senden aufruft. Eine echte Oberflächenprobe steht aus (Abschnitt 8.7).
- Keine Release-Testsuite, kein SillyTavern-Smoke, keine neuen Modellaufrufe.
- Erzählqualität habe ich nur dort bewertet, wo sie Buchungen widerspricht.
- Die Reiseerkenntnisse beruhen auf den Bewertungszeilen und dem Code, nicht auf einem Vergleich mit den früheren Reisestudien (der folgt im Fachplan).

### 1.4 Produktstände der Stichproben

| Gruppe | Stand | Läufe | bewertete Eingaben |
|---|---|---|---|
| Phase 1 | Runner `875d765e`/`90c59755` auf Referenz `0b51b0e1` | 17 | 263 |
| X (Gegenproben KR2-01–10) | `0158f8ef` | 7 | 115 |
| Phase 2 | `d75211ce` (Produkt `7682d321`, KR2-01–11) | 8 | 524 |
| K13 | `2d7332ea` (+ KR2-13) | 2 | 156 |
| K14 | `11d7ab1b` (+ KR2-14) | 2 | 96 |

Jede Gruppe ist ein anderer Produktstand mit anderen Startlagen, Klassen und Seeds. Zahlen zwischen Gruppen sind **nicht** kausal vergleichbar.

---

## 2. Eigenständige Bewertung der kurzen und langen Läufe

### 2.1 Aus Sicht eines normalen Rollenspielers

| Frage | Antwort |
|---|---|
| Lassen sich Handlungen ausführen? | Einzelne, klar formulierte Handlungen fast immer. Zusammengesetzte Handlungen („näher und zustechen“, „Fährgeld zahlen und übersetzen“, „hinüberreiten und suchen“) scheitern oft ganz, auch wenn ein Teil zulässig wäre. |
| Entstehen zusammenhängende Abenteuer? | In den kurzen Läufen ja: Registrierung, Kauf, erster Auftrag, Weg. In den langen Läufen reißt der Faden typischerweise am ersten Jagdauftrag oder an einer Suche nach einem noch unbekannten Ort ab. Danach spielt der Testspieler gegen die Engine statt mit der Geschichte. |
| Reise zuverlässig? | Bekannte Ziele ja, einschließlich PULSE-Halten. Neue Ziele, Suchen und Wege im Umland nicht: Ort und Uhr bleiben oft stehen, während die Erzählung weiterläuft (Abschnitt 5, CLAUDE-NAT-07). |
| Kampf zuverlässig? | Ein laufender Kampf ja. Der **Beginn** eines Nahkampfs aus mittlerer Distanz nein. Ein Rogue in K14-R brauchte für einen einzigen Angriff auf eine Wölfin vierzehn Eingaben. |
| Jagd zuverlässig? | Nur, wenn der Erzähler das Tier zufällig genau so benennt wie den Aushang. „Reed serpent“ für „serpent“, „large adder“ für „adder“, „grey she-wolf“ für „grey wolf“, „young stag“ für „stag“ zählen nicht. |
| Handel zuverlässig? | Weitgehend, nach vielen KR2-Korrekturen. Restfehler sind Lesefälle bestimmter Formulierungen (Abschnitt 7). |
| Aufträge? | Liefer-, Such- und Fundaufträge werden zuverlässig angenommen und abgegeben. Jagdaufträge sind das Problem. |
| Improvisation? | Freie Aktionen außerhalb der Engine-Vokabeln (zuschauen, reden, untersuchen) erzählt der Erzähler gut. Problematisch wird Improvisation erst, wenn sie Besitz berührt (anfassen, daraus trinken, am Seil ziehen): dann landet ein fremder Gegenstand im Gepäck. |
| Regeln verständlich? | Nein, wo sie ablehnen. Die Meldungen nennen den falschen Abstand, verschweigen den Zählgrund eines Jagdauftrags oder sprechen von einer „Prototypgrenze“. |
| Schlimmste Blocker | 1. Jagdzählung, 2. Kampfbeginn aus MEDIUM, 3. Suche/Ankunft an neuen Orten mit stehender Uhr, 4. Besitzfehlbuchungen (bleiben bis Laufende im Gepäck). |
| Was funktioniert und soll bleiben? | Siehe Abschnitt 4: exakte Kampfbuchung, Geldhoheit, Gildenkern, bekannte Reise, PULSE, NPC-Gedächtnis, kostenfreie Ablehnung ohne versteckten Verlust, HUD-Vorprüfung. |

### 2.2 Technische Integrität getrennt von Spielqualität

- **Technische Integrität (P-Schutz):** gut. 27 P-Fehlbuchungen in 1154 Eingaben, davon 12 in den langen Läufen; null Produktabbrüche; die Ablehnungen kosten nichts. Fast alle Fehlbuchungen sind Besitz aus Planer-Fehllesung oder Zeit (flache Reisezeit, Halt mit 0 Minuten).
- **Spielqualität:** unzureichend, und zwar überwiegend **durch falsche Ablehnungen**, nicht durch falsche Buchungen. Die Engine schützt die Welt zuverlässig, verhindert aber legitimes Spiel. Diese Unterscheidung ist wichtig: Weitere Schutzregeln würden die Integrität kaum verbessern und die Spielqualität weiter senken.

### 2.3 Kurze gegenüber langen Läufen

Die kurzen Läufe (Phase 1, X) scheitern vor allem an Geld- und Preislesefällen (Phase 1: 29 von 94 Wiederherstellungsgelegenheiten betreffen Handel und Geld). Diese Klasse ist durch KR2-01–09 und KR2-13 weitgehend behoben. Die langen Läufe scheitern an anderen, strukturellen Stellen: Jagd, Kampfeinstieg, Suche/Ankunft. Diese Stellen erreichen kurze Läufe kaum. **Kurze Läufe sind deshalb kein Ersatz für lange; aber lange Läufe sind teuer, um immer dieselben drei Blockaden erneut zu sehen.** Die sinnvolle Folge ist eine kostenlose Nachstellung der Blockaden an Originalzuständen (Abschnitt 8.7).

---

## 3. Überprüfung der Abnahmekennzahlen

### 3.1 Nachzählung

Die Zahlen des Abschlussberichts lassen sich aus den Bewertungsdateien nachvollziehen (sofortiger Erfolg = `immediate:true` unter `legit:true`; Phase 2 393/492 gegenüber 393/489 im Bericht, Rest sind `unclear`-Zeilen). Unter den legitimen Eingaben sind viele reine Gespräche. Beschränkt auf **mechanische** legitime Eingaben ergibt sich ein anderes Bild:

| Gruppe | sofort, alle legitimen | sofort, nur mechanische | falsche Ablehnungen | korrekte Ablehnungen | P-Fehlbuchungen |
|---|---|---|---|---|---|
| Phase 1 | 176/234 = 75,2 % | 119/175 = 68,0 % | 43 | 27 | 9 |
| X | 82/109 = 75,2 % | 67/94 = 71,3 % | 15 | 4 | 6 |
| Phase 2 | 393/492 = 79,9 % | 299/398 = 75,1 % | 39 | 30 | 9 |
| K13 | 124/150 = 82,7 % | 91/117 = 77,8 % | 8 | 7 | 2 |
| K14 | 64/90 = 71,1 % | 47/73 = 64,4 % | 19 | 6 | 1 |

Gespräche heben die Quote um 4–7 Prozentpunkte. Für die Frage „funktionieren die Mechaniken?“ ist die mechanische Quote die aussagekräftigere.

### 3.2 Wiederherstellung nach Ursache (CLAUDE-NAT-12)

Die Ursachen habe ich aus dem Freitextfeld `cause` per Schlüsselwort gruppiert. Die Zuordnung ist grob, die Größenordnung aber eindeutig:

| Ursache | Phase 1 | X | Phase 2 | K13 | K14 |
|---|---|---|---|---|---|
| Extraktorlücke (Schema, verworfen) | 9/13 | 6/9 | **27/33** | **11/11** | 1/1 |
| Jagd (Zählung, Ort, Art) | – | 0/6 | **0/24** | – | **0/4** |
| Reise (Ankunft, Rahmen, Zeit) | 3/15 | 0/4 | 8/25 | 0/6 | 1/2 |
| Handel, Geld | 8/29 | 6/15 | 5/18 | 4/5 | 1/6 |
| Planer (verfehlt, Rückfrage) | 2/11 | 1/4 | 8/25 | 3/9 | 2/6 |
| Übrige (u. a. Kampfeinstieg) | 7/26 | 2/4 | 4/12 | 2/6 | 1/9 |

Folgerungen:

- Extraktorlücken sind fast immer **harmlos**: Die nächste Antwort holt sie nach. Sie gehören nicht in denselben Nenner wie strukturelle Blockaden.
- Jagd und Reise sind **strukturell**: Der Spieler kann sie durch Wiederholen nicht beheben. Eine Gesamtquote von 38 % (Phase 2) sagt deshalb weder „fast gut“ noch „katastrophal“, sondern mischt zwei verschiedene Dinge.
- Ob eine Eingabe als „wiederhergestellt“ gilt, hängt zudem vom Testspieler ab: Wiederholt er dieselbe Handlung, entstehen Folgezeilen; wechselt er das Ziel, entsteht keine.

### 3.3 Blockaden statt Eingaben zählen

K14-R ist das deutlichste Beispiel. Eine einzige Ursache (Kampfbeginn aus MEDIUM, ausgelöst durch eine Positionsdrift) erzeugt die Bewertungszeilen 29, 30, 32, 40, 43, 48, 49, 50, 51, 52, 53, 54, 57 und 58. Gezählt als Eingaben sind das 14 Fehlschläge; gezählt als **Blockade-Episode** ist es eine. Die niedrigere K14-Quote stammt überwiegend daraus und aus der Arthropodenjagd in K14-M, nicht aus KR2-14.

### 3.4 Uneinheitliche Bewertung

- Dasselbe Muster (Ziel auf MEDIUM, Annäherung + Nahangriff) ist in P2-R-24046 #17 als **korrekte** Ablehnung bewertet („one move reaches SHORT“), in P2-W-24057-T1 #69 und P2-W-24049 #36 als **falsche** Ablehnung („from short a declared one-band move reaches engaged“). Die Nachstellung zeigt: In beiden letzteren Fällen stand das Ziel auf MEDIUM. Die Bewerter wurden von der Systemmeldung „is at SHORT“ getäuscht (CLAUDE-NAT-04).
- Ursachenkennzeichen sind Freitext. Dieselbe Jagdursache heißt `hunt_kill_not_counted`, `hunt_species_mismatch`, `quest_count`, `quest_target_mismatch` oder `quest_place`.

### 3.5 Urteil

- Das NO-GO des Abschlussberichts halte ich für **richtig**: Die Schwellen sind nicht erreicht, und die Hauptblocker treffen Kernschleifen.
- Eine gemeinsame Erfolgsquote als K14-Ergebnis halte ich für **nicht aussagekräftig**. Zwei Läufe mit Rogue und Mage, andere Seeds, andere Aufträge.
- Für künftige Abnahmen empfehle ich die Trennung nach Abschnitt 8.7: Blockade-Episoden, strukturelle und harmlose Wiederherstellung getrennt, geschlossene Ursachenliste, Bewerterprüfung gegen den gefalteten Zustand.

---

## 4. Positive Erkenntnisse

Diese Eigenschaften sind belegt und sollen bei jeder Korrektur erhalten bleiben:

1. **Stabilität.** Null Produktabbrüche in 1154 Eingaben. Die vier Abbrüche (drei Transport, ein Laborneustart) liegen außerhalb des Produkts.
2. **Exakte Kampfbuchung.** Laufende Kämpfe werden in Reihenfolge, Schaden, Ressourcen, Erfahrung und Beute regelmäßig als „booked exactly“ bewertet; auch Hinterhalt-Kritische (K14-R #60) und Gruppenkämpfe (W-24049).
3. **Geld und Gildenkern.** Registrierung, Gebühren, Käufe, Zimmer, Lohn (mit Restfällen) und Abgaben werden aus Engine-Daten gebucht. Nach KR2-01–09 und KR2-13 ist die häufigste Fehlerklasse der kurzen Läufe weitgehend weg.
4. **Nicht-Jagd-Aufträge.** Fund-, Liefer- und Erkundungsaufträge (Großmutters Messer, Wardens Ledger, Messingkompass, Köhlerhütte, Meilenstein) werden zuverlässig angenommen, ausgeführt und abgegeben.
5. **Jagd funktioniert, wenn die Namen passen.** Elf Jagdaufträge wurden abgeschlossen (u. a. „Adder by the Verge“, „Banded Adder“, „Feral Dog“, „Cull 4 Feral Dogs“, „Millhollow Wolf Pack“, „Gorse Pack Wolves“). Die Mechanik aus Annahme, Kampftod, Zählung und Abgabe trägt; scheitern tut sie an der Zugehörigkeit (Abschnitt 5).
6. **Bekannte Reise und PULSE.** Reisen zu bekannten Orten mit Routenzeit und PULSE-Halten (Banditen, Furt) laufen wie vorgesehen; die Halte sind regelgerecht.
7. **NPC-Wiederverwendung** 91,5 % in Phase 2. Personen kehren mit Gedächtnis zurück. KR2-04 (Anwesenheit nach Ankunft) wirkt.
8. **Ablehnungen kosten nichts.** Eine unzulässige Handlung verbraucht weder Ausdauer noch Gegenstände (Kanon #24). Das ist fair und soll bleiben.
9. **HUD-Vorprüfung.** Der HUD prüft eine Auswahl mit derselben Engine-Funktion vor dem Senden. Eine unzulässige HUD-Auswahl kostet keinen Zug.
10. **Extraktorlücken heilen sich meist selbst** (Abschnitt 3.2). Das JSON-Lines-Format ist robust genug.

---

## 5. Bestätigte relevante Fehler

Ursachenklassen nach Auftrag: Planer-Fehllesung, Erzählerwiderspruch, Extraktor fehlend/falsch, Engine-Fehlbuchung, falsche Engine-Ablehnung, unzureichender Modellvertrag, zu strenge Spielregel, HUD-Anzeige, Provider/Transport, Testspieler/Labor.

### CLAUDE-NAT-01 · Jagdzählung über Namensgleichheit statt Populationszugehörigkeit

- **Schwere:** Blocker der Kernschleife.
- **Belege:** 5 Jagdverträge mit Engine-gebuchten Kampftoden im Jagdgebiet blieben wegen des Artnamens unerfüllt (K14-M zusätzlich wegen der Stufe). Zusammen mit den 3 Gebietsfällen aus CLAUDE-NAT-02 wurden 8 Verträge trotz Engine-Tötungen abgelehnt, 7 davon nie abgeschlossen. Jagd insgesamt: 0 von 34 Wiederherstellungsgelegenheiten.
  - P2-W-24057-T1: Population „serpent“, erlegt „reed serpent“ A, C, M, N (Stufe 1, adult, Habitat = Jagdgebiet). Drei Abgaben abgelehnt.
  - X-D-31103: Aushang „one large adder“, Population „adder“, erlegt „large adder“ ×3. Drei Abgaben abgelehnt.
  - P2-K14-R-24067: Wolfsvertrag 2 von 3; die dritte Wölfin wurde als neues Wesen „grey she-wolf“ angelegt (Duplikat der „grey wolf“ von #44, die dem Extraktor nicht mehr angeboten wurde) und zählte nicht.
  - P2-R-24046: Population „stag“, erlegt „young stag“ (das eigene Tier des Vertrags am Vertragsort).
  - P2-K14-M-24069: Population „arthropod“, erlegt „grey-green shell dam arthropod“ zweimal, dazu Stufe 3 außerhalb des Fensters 1–1.
- **Ursache:** unzureichender Modellvertrag und Engine-Regel im Widerspruch. Der Extraktorvertrag (`content/deltas.json` Zeile 23) verlangt ausdrücklich kreative Artnamen („Do not force the creative species name to equal an anchor“). `huntCredit` (`src/v4/guild.js:348`) verlangt `sameSpecies` = gleiche Wortmenge (`src/v4/domain.js:689`). `populationFor` (`src/v4/population.js:57`) ordnet nur **allgemeinere** Namen einer Population zu („wolf“ im Land der „grey wolves“), nicht speziellere („reed serpent“ im Land der „serpents“).
- **Regression gegenüber A0:** In A0 meldete der Extraktor die Population ausdrücklich (`population_at`, mit Ankerprüfung), und die Zählung lautete `e.population_at === q.hunt.at`; der Kommentar dort: der Name des Einzeltiers entscheidet nichts. `sameSpecies` diente in A0 nur der Brettprüfung. §13.4.5 hat die Populationsmeldung gestrichen (richtig, um den Extraktor zu entlasten) und die Zugehörigkeit durch Namensgleichheit ersetzt, unter der Überschrift „Questmechanik (unverändert)“ und mit dem Hinweis „bestehendes `sameSpecies`“. **Das war in meinem eigenen Abschlussplan falsch beschrieben:** Die Regel war nicht bestehend, sondern eine stille Verschärfung.
- **Gegenprobe:** Run21 i62/i74 wie aufgezeichnet („gray wolf“ neben der Population „wolf“, Habitat = Jagdgebiet, Vertrag adult, Stufen 4–7): K14 zählt **0**. Der A0-Originaltest verlangt für denselben Fall **1** und ist auf A0 grün.

### CLAUDE-NAT-02 · Jagdgebiet und Ortsidentität laufen auseinander

- **Schwere:** Blocker der Kernschleife.
- **Belege:**
  - P2-M-24051-T1: Jagdgebiet `realm.duskreach.the_reed_banks_of_reedlow_ford_on_the_mill_stream` (vom Brett unter dem Reich angelegt), die Furt dagegen als Stelle „hier in Ashbridge“ (`loc.ashbridge.reedlow_ford_on_the_mill_stream`), die Schlangen mit Habitat `loc.ashbridge.umland`. Drei Tötungen, drei abgelehnte Abgaben; abgeschlossen erst viel später.
  - P2-M-24059: „Boars in the Barley“; der Planer plante `go {new: "Marla Tetch's barley fields"}` statt des bekannten Jagdgebiets, die Engine las einen neuen Ort „hier in Alderwatch“. Drei Keiler, keiner zählte.
  - P2-K13-W-24063: Luchse auf Wilkins' Hof getötet, gezählt wird die Population am Wegrand vor Alderwatch.
- **Ursache:** drei getrennte Quellen erzeugen Orte für dieselbe Stelle: Brett (Jagdgebiet aus dem Aushangtext), Planer (`go {new}` als lokale Suche) und Extraktor (Ortszeile). Die Zählung verlangt `habitat === Jagdgebiet` exakt. Der Spieler sieht nicht, welcher Ort zählt. Die Ursache ist teils Planer-Fehllesung (bekanntes Ziel als neu geplant), teils Engine-Regel (Brett legt ein Gebiet außerhalb des Umlands der genannten Siedlung an).

### CLAUDE-NAT-03 · Lebensstufe und Stufenfenster sind für den Spieler unsichtbar

- **Belege:** P2-R-24046 („young stag“ statt „stag“), P2-W-24057-T1 (Erzähler schickt den Spieler ausdrücklich zu den Jährlingen, der Vertrag zählt nur adulte Tiere), P2-K14-M-24069 (erzähltes Tier Stufe 3 bei Fenster 1–1, mehr HP als der Spielercharakter).
- **Ursache:** zu strenge oder nicht sichtbare Spielregel plus Erzähler, der Tiere frei erzeugt. Der Spieler kann vor dem Kampf nicht erkennen, ob ein Tier zählt.

### CLAUDE-NAT-04 · Kampfbeginn aus mittlerer Distanz: Alles-oder-nichts-Ablehnung mit irreführender Meldung

- **Schwere:** Blocker im Nahkampf (Warrior, Rogue); Mage mit Fernzaubern kaum betroffen.
- **Belege:** rund 25 bewertete Eingaben in vier Läufen (K14-R 14, W-57-T1 5, W-49 3, R-46 3).
- **Nachstellung** an drei Originalzuständen (Abschnitt 10): Der Original-Plan kommt als `phase` mit `move closer` → `attack` an der Engine an; die erklärte Bewegung **wird** berücksichtigt. Das Ziel steht gefaltet auf **MEDIUM**. Eine Annäherung überbrückt ein Band, der Nahangriff braucht ENGAGED: abgelehnt. Mit erzwungenem SHORT beginnt der Kampf regulär.
- **Ursachen:**
  1. **Meldung falsch** (Engine-Text, `src/combat.js:562`): Bei der gestaffelten Prüfung (`orderedPhase`, `src/combat.js:1581`) ist `bandBefore` der Abstand **nach** der Annäherung; die Meldung sagt „is at SHORT … no declared movement brings it into range“, obwohl eine Bewegung erklärt war und das Ziel auf MEDIUM stand.
  2. **Alles-oder-nichts:** Die zulässige Annäherung wird mit dem unzulässigen Angriff verworfen. Der Spieler kommt nicht näher; jede Wiederholung scheitert gleich.
  3. **Kein Engine-Weg für die Annäherung vor Kampfbeginn.** Vor einem Kampf ändert nur der Extraktor die Abstände (`scene.position`). Eine reine Szenenbewegung „zum Hirsch“ ändert kein Band (R-46 #69). Der HUD bietet vor Kampfbeginn keine Bewegung an: „Bewegung braucht einen Kampf und eine gültige Richtung“ (`src/action_input.js:371`), Sprint „benötigt einen Kampf“; der Composer zeigt außerhalb eines Kampfes nur Angriffe (`src/action_composer.js:351`).
- **Native HUD-Prüfung:** dieselbe Regel, dieselbe irreführende Meldung, aber vor dem Senden. Der HUD-Spieler verliert keinen Zug, findet aber aus MEDIUM keinen HUD-Weg in den Nahkampf. Der Fehler ist also **nicht** nur ein Freitext- oder Planerfehler.
- **Unwiderlegt bleibt die Regel selbst:** eine Bewegung je Zug um höchstens ein Band (Kanon §5). Die Regel ist verständlich; ihre Umsetzung ist es nicht.

### CLAUDE-NAT-05 · Positionsdrift durch den Extraktor

- **Belege:** K14-R #28 und #48: Der Extraktor setzt die Wölfin von SHORT auf MEDIUM, obwohl niemand sich bewegt (Prosa: weiterhin „zwölf Schritte“). R-46 #38: Der Extraktor setzt die Wache aus der Prosa über Wolf C auf ENGAGED und aufmerksam.
- **Ursache:** V-Daten (erzählte Schritte, Fuß, Längen) werden ohne Engine-Hoheit in abstrakte Bänder übersetzt, und eine P-Prüfung (Reichweite) verlässt sich darauf.

### CLAUDE-NAT-06 · Planer verliert Annäherungen oder blockiert sie durch Rückfragen

- **Belege:** K14-R #40, #48, #57 (erklärte Annäherung fehlt im Plan, aus SHORT wäre Bewegung + Angriff zulässig gewesen); K14-R #32, #51 („lunge“, „charge“ als Fähigkeitsname gelesen, Rückfrage nach der Fähigkeit); W-57-T1 #40, #42, K14-R #30, #58 (Rückfrage „mehr als eine Hauptaktion“ bei Schleichannäherung + Angriff); W-49 #21 (Plan leer mit der Begründung „attacks … are handled elsewhere“); W-49 #34 „not taken (the prototype resolves one kind of action per message)“ (`src/v4/planner.js:1104`).
- **Ursache:** Planer-Fehllesung und Vertragslücken. Die Rückfrage blockiert jeweils auch den zulässigen Teil.

### CLAUDE-NAT-07 · Suche nach und Ankunft an neuen Orten bleibt ungebucht; Uhr bleibt stehen

- **Schwere:** hoch in langen Läufen (Phase 2: 8 von 25 Reisegelegenheiten wiederhergestellt).
- **Belege:** R-53-T1 #43, #44, #48, #56, #57, #58, #65, #67 (acht Wege „to find …, here in Warden's office / Gill's Point“, keiner gebucht; Lager, Nacht und Suche bleiben im Amtszimmer); W-41 #3, W-49 #43, W-57-T1 #9, #17, K14-R #18, K13-R #77, K13-W #13, #66, #69; M-51-T1 #74, #76.
- **Ursache:** Für ein unbekanntes Ziel bucht die Engine nur „where the story shows him get there, he is there; nothing else is booked for the way“ (`src/v4/commands.js:1402`). Ob er ankommt, entscheidet allein eine Ortszeile des Extraktors. Fehlt sie oder wird sie verworfen (`place:schema`, `halt:schema`, `met_without_arrival` in `src/v4/world.js:2843`), bleibt der Ort stehen. Die erzählte Wegzeit wird als nicht gedeckt verworfen (`time_authority`, `src/v4/world.js:1668`). KR2-10/14 versuchen das mit Extraktorhinweisen zu heilen, ohne die Lücke zu schließen.

### CLAUDE-NAT-08 · Flache Reisezeit, Halt mit 0 Minuten, Fährdienst ohne Weg

- **Belege:** M-42 #11 (gesagt „halber Tag“, gebucht 60 Minuten), M-51-T1 #7 (halber Tag, gebucht 15 Minuten, weil die Furt als Stelle in Ashbridge angelegt war), R-53-T1 #68 (15 Minuten zwischen zwei Orten, die je 60 Minuten von Alderwatch entfernt sind), K14-M #29 (PULSE-Halt mit 0 Minuten trotz halben Weges), M-51-T1 #19, #59 (Fährgeld gebucht, Überfahrt nicht).
- **Ursache:** Engine-Regel `engine_clock` (`content/rules.json:564`: 15 Minuten in derselben Siedlung, 60 anderswo) ohne Entfernungsklasse; Halt-Minuten aus der Extraktorzeile ungeprüft übernommen; Planervertrag kennt „Fahrt bezahlen und übersetzen“ nicht als Bezahlung + Weg.

### CLAUDE-NAT-09 · Besitzfehlbuchungen beim bloßen Umgang mit fremden Dingen

- **Belege:** W-57-T1 #6 („touch the measuring stone“ → Messstein der Gilde im Gepäck), #30 (Seil und Flaschenzug der Kahnleute), K13-R #28 („drink the hot water“ → Krug des Wirts im Gepäck), K13-R #49 (Kristallsplitter „verbraucht“, obwohl die Prosa ihn behält), M-51-T1 #43 („drag the dead serpent“ → neues Objekt „the dead serpent“ im Gepäck, neben der echten Leiche).
- **Ursache:** unzureichender Planervertrag plus Prüfregel. `use` ist definiert als „Alaric uses something he holds“ (`content/commands.json`), mit dem Zusatz „A thing he takes in this message: {"new": …} after its take“. Die Planerprüfung verwirft `use` eines nicht gehaltenen Dings (`src/v4/planner.js:926`). Für „etwas an Ort und Stelle benutzen, ohne es mitzunehmen“ gibt es **keinen** Weg; das Modell wählt folgerichtig `take` + `use`. Dazu: `use` unterscheidet nicht zwischen Werkzeug (bleibt) und Verbrauch.

### CLAUDE-NAT-10 · Erzähler rationalisiert Engine-Ablehnungen

- **Belege:** W-57-T1 #31, #37 („what's on record is the great beast out at the far slough“, „she died at the beds, but she wasn't of the beds“), K14-R #63 („on the books as gone unwounded — released alive“), M-51-T1 #45 („the kills were at the mill race, not the reed banks“), X-D-31103 #21 (die „READY“-Plakette wird wegerklärt), R-46 #56.
- **Ursache:** Die Systemzeile sagt nur „the engine counts 0 of 1 serpent“. Den tatsächlichen Grund (Art, Gebiet, Lebensstufe, Stufe) kennt die Engine, gibt ihn aber weder Spieler noch Erzähler. Der Erzähler füllt die Lücke. Das ist kein Modellversagen, sondern eine fehlende Engine-Ausgabe.

### CLAUDE-NAT-11 · Kleinere bestätigte Fehler

- `sprint: false` im Planer-`move` wird vom Schema verworfen und kostet eine Reparaturrunde (7 Fälle in 5 Läufen, einmal ohne Erfolg). Trivial behebbar.
- Duplikate: Personen (mehrere Läufe), Gegenstände (Plakette, Umhang, Pellet), Kreaturen (K14-R Wölfin). Die Kreaturenduplikate sind wegen CLAUDE-NAT-01 spielrelevant.
- Münzzahlung als Gegenstand (R-46 #63; durch KR2-13 adressiert).
- Lohn nicht gebucht (`wages_not_booked`, M-59 #71: Extraktor setzt Zitat aus zwei Prosastücken zusammen).
- Erzähler übernimmt einen selbst erfundenen Vertrag, der Planer setzt ihn auf einen echten (M-51-T1 #67).

---

## 6. Ursachenanalyse am tatsächlichen Code

### 6.1 Ein gemeinsames Muster

Die Hauptblocker haben dieselbe Form: **Eine P-Prüfung liest einen Wert, den nur V liefert, und lehnt ab, wenn der Wert nicht exakt passt.**

| Prüfung (P) | gelesener Wert (V) | Wer setzt ihn | Folge |
|---|---|---|---|
| Jagdzählung `huntCredit` | `species` des Einzeltiers | Extraktor, ausdrücklich kreativ | Ablehnung bei jeder Namensvariante |
| Jagdzählung `habitat === area` | Ort, an dem das Tier erscheint | Planer (`go {new}`), Extraktor, Brett | Ablehnung bei doppelter Ortsanlage |
| Reichweite beim Kampfbeginn | `scene.positions[id].band` | Extraktor | Ablehnung nach Drift |
| Ankunft an neuem Ort | Ortszeile `alaric_here` | Extraktor | Ort und Uhr bleiben stehen |

Das widerspricht nicht P/D/V/S. Es zeigt aber eine Lücke in §13: Wo eine P-Regel einen V-Wert braucht, fehlt eine **Engine-seitige Normalisierung** (Zugehörigkeit statt Name, Engine-Band statt Erzählband, Standardankunft statt Pflichtzeile). §13 hat die Hoheiten getrennt, aber die Übergänge nicht abgesichert.

### 6.2 Jagd

- `src/v4/guild.js:337–355` `huntCredit`: `e.kind === 'creature'`, `e.habitat === h.area`, `sameSpecies(e.species, h.species)`, Lebensstufe (`lifeStageOf`), Stufenfenster, Engine-Kampfende, Partei, nach Annahme.
- `src/v4/domain.js:689` `sameSpecies`: gleiche Menge von Wortstämmen. „reed serpent“ ≠ „serpent“, „grey she-wolf“ ≠ „grey wolf“.
- `src/v4/population.js:57` `populationFor`: gleiche Art, sonst die eine Population, deren Art der Bericht **allgemeiner** nennt. Nicht: spezieller.
- `content/deltas.json:23`: Der Extraktor soll Artnamen kreativ wählen.
- A0 `src/v4/guild.js:295–320`: Zählung über `population_at`, gesetzt aus der Extraktormeldung mit Ankerprüfung (`creatureContract`).
- Der verworfene KR2-12v1 ergänzte `populationFor` um genau den fehlenden Zweig (spezieller Name, gleiches Kopfnomen, genau eine Population mit diesem Kopfnomen im Gebiet) und übernahm in `unlisted.js` die Populationsart. Er hätte „large adder“, „reed serpent“ und „grey wolf“ abgedeckt, nicht „grey she-wolf“ (anderes Kopfnomen, je nach Wortzerlegung) und nicht „young stag“ (Lebensstufenwort im Artnamen).

### 6.3 Kampfeinstieg

- `src/v4/planner.js:1010–1022`: Zwei Aktionen mit gleichem Slot → Rückfrage. Gegen ein `unaware` Ziel wird die Annäherung als Eröffnung mit `move:'closer'` zusammengefasst; sonst geht die Kombination als `phase` an die Engine.
- `src/combat.js:540–565`: erlaubte Bänder = 1 bei erklärter Annäherung, +1 bei `extra_band` (Charge). Aus MEDIUM reicht das für einen Nahangriff nur mit Charge.
- `src/combat.js:1581` `orderedPhase`: führt Bewegung und Angriff nacheinander auf einer Vorschau aus; die Fehlermeldung entsteht im zweiten Schritt mit dem Band nach dem ersten.
- `src/action_input.js:106`, `:371`: HUD-Kombination nur in einem Kampf oder als offener Erstschlag; HUD-Bewegung nur im Kampf.
- `src/v4/planner.js:1104`: außerhalb eines Kampfes werden neben einem Angriff alle Erzählbefehle (Weg, Warten, Suchen) „not taken“.

### 6.4 Besitz

- `content/commands.json` `use`: nur Gehaltenes; `take`: „picks something up or takes it along“.
- `src/v4/planner.js:926`: „use X names no thing he holds“ als Prüffehler.
- Es fehlt eine dritte, harmlose Form: **Gebrauch an Ort und Stelle ohne Besitzwechsel.**

### 6.5 Reise

- `src/v4/commands.js:1402`: neues Ziel → nur Erzählzeile, keine Buchung.
- `src/v4/world.js:1641–1668`: erzählte Zeit ohne gebuchten Weg → `time_authority`.
- `src/v4/world.js:2843`: GO ohne Ankunft in dieser Antwort → `met_without_arrival`.
- `content/rules.json:564`: flache 15/60 Minuten.

---

## 7. Bewertung der bisherigen Experimente (KR2-01–14)

| ID | Inhalt | belegter Nutzen | Regression / Risiko | Gegenprobe | Urteil |
|---|---|---|---|---|---|
| KR2-01 | eine Lesart der Portionsregel | ja (Fehlalarm weg) | keine erkennbar | Gegenfälle vorhanden | gut, echte Vereinfachung |
| KR2-02 | „X gold — done“ als Zahlungszustimmung zur Gebühr | ja (Registrierung) | neue Sprachregel im Finanzleser | eng | vertretbar, aber Teil einer wachsenden Phrasensammlung |
| KR2-03 | unbelegter Preis → offene Kaufbitte statt Planverlust | ja | keine | gut | **gut, und das Prinzip verdient Verallgemeinerung** (zulässige Teile ausführen, CLAUDE-NAT-04/06/07) |
| KR2-04 | Anwesenheit der mitgekommenen Personen nach Ankunft | ja (Kettenursache) | Fassung e7563511 zu Recht verworfen | Korpus | gut, allgemein |
| KR2-05 | Preiszitat als Handelsstelle | ja | Sprachregel | eng | vertretbar |
| KR2-06 | Münze mit Ding im selben Akt | ja (2 Fälle) | Sprachregel | eng | vertretbar |
| KR2-07 | verlustfreie Normalisierung von Ort/Faden | ja | keine | – | gut |
| KR2-08 | Gebeverb vor der Münze | ja (1 Fall) | Sprachregel | eng | vertretbar, Grenznutzen sinkt |
| KR2-09 | „innkeep“ = „innkeeper“ | ja | Sprachregel | eng | vertretbar |
| KR2-10 | Extraktorhinweis für ungebuchte GO mit unbekanntem Ziel | teilweise | Symptombehandlung; Engine bucht weiterhin nichts | bezahlt, wenige Fälle | **zweifelhaft**: Die Lücke liegt in der Engine (CLAUDE-NAT-07) |
| KR2-11 | Waffe einstecken ist kein Ablegen | ja | keine | eng | gut, setzt bestehende Definition um |
| KR2-12 | speziellerer Artname gehört zur Population | – (vor Commit verworfen) | – | – | **zu Unrecht verworfen** (siehe unten) |
| KR2-13 | gemeinsame Zahlwörter für lose Münze | ja | keine | eigene Gruppe | gut, beseitigt eine Doppelliste |
| KR2-14 | KR2-10 für Suchen im offenen Land | kaum belegt (ein Auslösefall, K14-R #24) | wie KR2-10 | zwei Läufe | **nicht belegt**; Wirkung offen |

### 7.1 Gemeinsame Beobachtungen

- **Sechs der vierzehn Korrekturen sind Sprachregeln im Finanzleser** (KR2-02, 05, 06, 08, 09, 13). Jede ist eng und für sich vertretbar. Zusammen zeigen sie ein Muster: Jeder neue natürliche Lauf bringt neue Formulierungen, und jede wird einzeln nachgezogen. Das ist der Weg in endlose Korrekturzyklen. Der Fachplan sollte entscheiden, ob der Finanzleser eingefroren und für Restfälle eine strukturierte Bestätigung (HUD-Preiskarte, `#pay`, Rückfrage mit Betrag) genutzt wird.
- **KR2-03 ist das wertvollste Prinzip der Runde**: Was unbelegt ist, wird nicht gebucht, aber der Rest der Nachricht läuft. Genau dieses Prinzip fehlt bei Kampfeinstieg, Suche und Fährdienst.
- **KR2-10/14 behandeln ein Engine-Problem im Extraktor.** Der Hinweis erhöht die Chance auf eine Ortszeile, schließt aber die Lücke nicht. Eine Engine-gebuchte Standardankunft (wie bei bekannten Zielen nach §13.4) würde beide Hinweise überflüssig machen.

### 7.2 KR2-12 und die Run21-Zusicherung

- **Was die Zusicherung ist:** In der K14-Fassung von `tests/v4/patch_run21_habitat_catalog.test.js` steht (Zeilen 55–59) mit dem Vermerk „ADAPTED (Arch-P3, area model)“: wie aufgezeichnet („gray wolf“ neben „wolf“) sind die Tiere im Gebiet, „of no population“. Der Zähltest darunter mockt die Art auf „wolf“ (`asPopulation`), damit die Tötung zählt.
- **Was das Original verlangt:** Die A0-Fassung verlangt für denselben aufgezeichneten Fall `population_at === site` und `killed === 1` (A0-Zeilen 36, 43, 49).
- **Einordnung:** Die angepasste Zeile ist **keine Schutzzusicherung gegen ungewählte Buchungen**, sondern die Festschreibung der Regelverschärfung aus §13.4.5 (CLAUDE-NAT-01). Sie kodiert eine Spielregel, die nie bewusst gewählt wurde, und eine Regression gegenüber A0. Unverzichtbar an diesem Test bleiben die Zeilen 71–78: Nur ein Engine-Kampfende nach Annahme zählt, einmal je Entität.
- **Folge:** KR2-12 scheiterte nicht an der Idee, sondern an einer falsch eingeordneten Zusicherung. Die Idee hat eine echte Grenze (siehe 6.2: „she-wolf“, „young stag“), und sie braucht eine saubere Trennung von Population, Art des Einzeltiers und Kampfprofil (Abschnitt 8.1). Die Zusicherung sollte weder einfach entfernt noch als unveränderlich behandelt werden: Sie gehört auf die gewählte Regel umgeschrieben, sobald der Nutzer sie entschieden hat.

### 7.3 Gegenprobenqualität

- Die Korrekturen wurden mit Replay-Korpus, Rot-Grün-Tests und kleinen bezahlten Gegenproben geprüft. Das ist ordentlich.
- Schwach ist die **Zuordnung natürlicher Läufe zu Korrekturen**: K13 und K14 sind je zwei neue Kampagnen. Ob KR2-13 oder KR2-14 wirken, zeigen sie nicht; dafür hätten die Originalzustände der auslösenden Fälle kostenlos nachgestellt werden können.
- Bei den Arch-P3/P4-Testanpassungen („ADAPTED MOCK“) fehlt eine Kennzeichnung, welche Anpassung eine **gewählte Regel** abbildet und welche nur das neue Format. Run21 zeigt, dass beides vermischt wurde.

---

## 8. Eigene technische und fachliche Lösungsvorschläge

Die folgenden Vorschläge sind Empfehlungen. Wo sie eine Regel ändern, ist das gekennzeichnet; entschieden wird im Fachplan.

### 8.1 Jagd: Zugehörigkeit statt Namensgleichheit (zu CLAUDE-NAT-01, -03)

**Grundsatz:** Der Name des Einzeltiers bleibt frei und erzählerisch. Ob es für einen Vertrag zählt, entscheidet eine Engine-seitige **Populationszugehörigkeit**, die beim Anlegen des Tiers einmal festgelegt und sichtbar gemacht wird.

Varianten:

- **A · Kopfnomen-Zuordnung in der Engine (erweitertes KR2-12).** Beim Anlegen oder Übernehmen eines Tiers in einem Gebiet: Gibt es genau eine Population mit demselben Kopfnomen und demselben Körperbau (`anchor`), wird das Tier ihr Mitglied; der erzählte Name bleibt als Beschreibung. Lebensstufenwörter (young, yearling, cub, calf, hatchling) werden vorher abgetrennt und als Lebensstufe gelesen (`namesYoung` existiert bereits). Geschlechtswörter (she-, bull, cow, dam) ebenso. Wolf ≠ Werwolf ≠ Wildhund (anderes Kopfnomen bzw. anderer Körperbau); Schlange ≠ Aal; Natter = große Natter = vernarbte Natter.
- **B · Populationsreferenz durch den Extraktor wie in A0.** Der Extraktor bekommt die Populationen des Gebiets als Liste und nennt bei einem neuen Tier optional eine; die Engine prüft den Körperbau. Robust bei Fantasienamen, aber ein zusätzliches Vertragsfeld.
- **C · Zählung nach Körperbau und Gebiet.** Jeder Kampftod eines Tiers mit dem Körperbau der Population im Jagdgebiet zählt. Am einfachsten, aber „wolf“ und „wild dog“ teilen vielleicht einen Körperbau; das wäre eine Regeländerung gegenüber Kanon §5/§6 („Ähnliche Namen genügen nicht“).

**Meine Empfehlung:** A als Grundlage, weil sie keinen neuen Modellvertrag braucht und die Kanonformel „tatsächliche Populationszugehörigkeit“ wörtlich umsetzt; B nur, falls A in Nachstellungen zu viele Fantasienamen verfehlt. Zusätzlich:

- Kreaturenduplikate (K14-R Wölfin) vermeiden, indem ein Tier, das die Szene verlassen hat, dem Extraktor im selben Gebiet weiter als bekannt angeboten wird.
- **Sichtbarkeit:** Im HUD trägt ein Tier, das für einen aktiven Vertrag zählt, eine Marke („zählt für: Wolfsjagd 2/3“). Ein Tier, das nicht zählt, zeigt den Grund („jung“, „außerhalb des Jagdgebiets“).

**Offene Regelfragen** (Abschnitt 9): Zählen Jungtiere in allgemeinen Säuberungsaufträgen? Braucht ein allgemeiner Auftrag überhaupt ein Stufenfenster?

### 8.2 Jagdgebiet: ein Ort, eine Identität (zu CLAUDE-NAT-02)

- Das Brett legt ein Jagdgebiet **immer** als bestehendes Gebiet an: das Umland der genannten Siedlung oder ein bereits bekanntes Wildgebiet, nie als neuen Ort unter dem Reich. Ein genannter Unterort (Furt, Gerstenfeld, Hof) wird als Ort **in** diesem Gebiet angelegt und als Ziel des Vertrags gespeichert.
- Der Vertragsort steht dem Planer als bekanntes Ziel zur Verfügung (wie MARKS). „Zu Marlas Gerstenfeldern“ wird dann `go` zu dieser ID, nicht `go {new}`.
- Die Zählung prüft „Tier im Jagdgebiet oder in einem Ort innerhalb dieses Gebiets“ statt exakter Gleichheit.
- Der Spieler sieht im Vertrag das Gebiet und den Weg dorthin.

### 8.3 Kampfeinstieg: Regel behalten, Umsetzung reparieren (zu CLAUDE-NAT-04, -05, -06)

Die Ein-Band-Regel ist verständlich und soll bleiben. Drei kleine Korrekturen:

1. **Meldung richtig stellen** (rein technisch): „Die Wölfin ist auf MEDIUM. Deine Annäherung bringt dich auf SHORT; Piercing Thrust braucht ENGAGED. Nähere dich in diesem Zug oder nutze einen Fernangriff.“
2. **Zulässigen Teil ausführen** (Regelentscheidung): Ist die Annäherung zulässig und nur der Angriff außer Reichweite, wird die Annäherung gebucht und der Angriff als „nicht erreichbar“ zurückgegeben. Varianten: (a) vor Kampfbeginn als Szenenbewegung, ohne den Kampf zu starten; (b) als erster Kampfzug, der den Kampf startet und dem Gegner seinen Zug gibt; (c) wie heute nichts buchen, aber mit richtiger Meldung. Ich empfehle (a), weil sie den Spieler nicht bestraft und keine neue Kampfregel braucht.
3. **Annäherung vor Kampfbeginn als Engine-Aktion**, im Freitext und im HUD („Näher gehen“ vor Kampfbeginn): ein Band, Engine-gebucht. Damit ist das Band dort, wo es zählt, ein P-Wert.

Dazu:

- Positionsdrift begrenzen: Für bereits positionierte feindliche Tiere übernimmt die Engine Bandänderungen aus dem Extraktor nur, wenn die Antwort eine Bewegung belegt; sonst bleibt das Engine-Band.
- Planervertrag: „charge“, „rush“, „lunge“, „close in“ sind eine Annäherung, kein Fähigkeitsname (außer der Spieler kennt eine Fähigkeit dieses Namens, z. B. Warrior Charge).
- Rückfrage „mehr als eine Hauptaktion“ nicht für die zulässige Kombination Schleichannäherung + Angriff gegen ein unaufmerksames Ziel; sonst nur den Angriff zurückstellen.
- `planner.js:1104` („one kind of action per message“): Weg und Warten vor einem Angriff ausführen, statt sie fallen zu lassen.

### 8.4 Besitz: Gebrauch an Ort und Stelle (zu CLAUDE-NAT-09)

- **Vertragsänderung:** `use` darf ein anwesendes, nicht gehaltenes Ding nennen. Die Engine bucht dann nur eine etwaige Wirkung (Heiltrank, Zunder), nie einen Besitzwechsel. „Anfassen, daraus trinken, am Seil ziehen, die Leiche zur Kiesbank schleifen“ ist entweder `use` an Ort und Stelle oder gar kein Befehl.
- **Prüfänderung:** `planner.js:926` lehnt `use` nur noch ab, wenn das Ding weder gehalten noch anwesend ist.
- `take` bleibt für „mitnehmen, einstecken, aufheben“. Kauf, Geschenk, Beute, Herstellung und Übergabe bleiben unverändert.
- Keine Verbliste als Hauptlösung: Der Unterschied liegt im Ergebnis (wird es mitgenommen?), nicht im Verb.
- Verbrauch: `use` eines Werkzeugs verbraucht nichts; verbraucht wird nur, was das Profil als Verbrauchsgut ausweist (Nahrung, Trank, Öl).

### 8.5 Reise: Standardankunft auch für neue Ziele (zu CLAUDE-NAT-07, -08)

- **Grundsatz aus §13.4 konsequent anwenden:** Ein Weg kommt standardmäßig an, außer die Antwort meldet einen Halt. Für ein neues Ziel legt die Engine den Ort beim GO an (im Gebiet des Startorts oder des genannten Elternorts), bucht die Ankunft und die Zeit. Meldet der Extraktor einen Halt, endet der Weg dort. KR2-10/14 entfallen dann.
- **Suche** („ich suche die Spur am Ufer“) bleibt eine Aktivität ohne Ortswechsel, solange kein Ziel genannt ist.
- **Reisezeit:** statt flach 15/60 einfache Entfernungsklassen (in der Siedlung, Umland, Nachbarsiedlung, weit), einmal pro Route festgelegt und als D-Wissen behalten. Eine vom NPC genannte Entfernung („ein halber Tag“) darf die Klasse beim ersten Anlegen bestimmen. Das ist eine Regeländerung gegenüber dem flachen Modell und eine Nutzerentscheidung.
- **Halt:** Minuten eines PULSE-Halts aus dem Anteil der Route (z. B. Hälfte), nicht aus der Extraktorzeile.
- **Bezahlte Überfahrt:** Planervertrag „Fährgeld zahlen und übersetzen“ = `pay` + `go` mit `needs`.

### 8.6 Begründete Ablehnungen (zu CLAUDE-NAT-10)

- Jede Engine-Ablehnung trägt einen Grundcode und einen Spielersatz. Für Jagd: „gezählt 0 von 1; nicht gezählt: Reed Serpent A (andere Population), Yearling B (jung)“.
- Der Erzähler erhält diesen Satz als bindende Tatsache: Er darf ihn in Figurensprache fassen, aber keinen anderen Grund erfinden.
- Das Vertragsfenster im HUD zeigt dieselbe Zeile.

### 8.7 Testmethodik

1. **Kostenlose Originalnachstellung zuerst.** Jede Blockade wird an ihrem Originalzustand gefaltet und mit Engine-Funktionen nachgestellt (wie in Abschnitt 10), bevor ein bezahlter Lauf startet. Dasselbe Skript dient nach einer Korrektur als Rot-Grün-Beleg.
2. **Blockade-Episoden zählen**, nicht nur Eingaben.
3. **Wiederherstellung getrennt** nach harmlosen V-Lücken und strukturellen Blockaden.
4. **Geschlossene Ursachenliste** in der Rubrik statt Freitext.
5. **Bewerterprüfung gegen den gefalteten Zustand** bei allen Reichweiten-, Orts- und Zählablehnungen.
6. **Echter HUD-Test:** ein Runner, der reale HUD-Auswahlen über die Oberfläche setzt (oder mindestens `validateActionSelection` + `lowerActionSelection` mit denselben Zuständen), getrennt nach Freitext, HUD und Mischung; Warrior, Rogue, Mage; feste Startzustände (Ziel auf ENGAGED, SHORT, MEDIUM; aufmerksam/unaufmerksam).
7. **Natürliche Gegenproben** nur mit kurzen, gezielten Startlagen, die die korrigierte Stelle in wenigen Eingaben erreichen (Jagdvertrag mit Namensvarianten, Nahkampfbeginn aus MEDIUM, Suche eines neuen Orts im Umland, fremde Dinge benutzen).

---

## 9. Offene Nutzerentscheidungen

Diese Punkte kann ich nicht allein entscheiden; sie gehören in den Fachplan:

1. **Jagdzugehörigkeit:** Engine-Zuordnung über Kopfnomen und Körperbau (A), Populationsreferenz des Extraktors (B) oder Körperbau + Gebiet (C)?
2. **Lebensstufe:** Zählen Jungtiere in allgemeinen Aufträgen, oder nur, wenn der Vertrag sie ausdrücklich nennt?
3. **Stufenfenster:** Gilt es für allgemeine Säuberungsaufträge, oder nur für besondere Gegner?
4. **Allgemeine gegenüber besonderen Aufträgen:** Soll es zwei Vertragsarten geben (Säuberung einer Art in einem Gebiet; ein bestimmtes Tier)?
5. **Kampfeinstieg:** Annäherung ausführen und Angriff zurückweisen (a/b) oder wie heute nichts buchen (c)?
6. **Annäherung vor Kampfbeginn im HUD:** ja oder nein?
7. **Gebrauch an Ort und Stelle:** `use` ohne Besitzwechsel zulassen?
8. **Reisezeit:** flach behalten oder Entfernungsklassen? Darf eine erzählte Entfernung die Klasse beim ersten Anlegen bestimmen?
9. **Neue Ziele:** Engine-Standardankunft (mit Halt als Ausnahme) statt Pflichtzeile des Extraktors?
10. **Finanzleser:** weitere Sprachregeln oder Einfrieren mit strukturierter Bestätigung?

---

## 10. Ausgeführte Gegenproben und Prüfgrenzen

Alle Proben laufen kostenlos auf getrennten Arbeitsbäumen der genannten Commits. Skripte und Aufrufe: [`auswertung/claude_gegenproben/README.md`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/claude_gegenproben/README.md). **Temporäre Gegenproben, kein Produktcode;** nichts davon ist in einen Produktbranch übernommen.

| Nr. | Probe | Stand | Ergebnis |
|---|---|---|---|
| G1 | Run21-Testdatei | A0 `851f6278`, K14 `11d7ab1b` | beide grün (8/8); die K14-Fassung ist an den Stellen „ADAPTED (Arch-P3)“ inhaltlich anders |
| G2 | Run21 wie aufgezeichnet („gray wolf“, Population „wolf“, Jagdgebiet, adult, Stufen 4–7) | K14 | `KILLED COUNTED = 0`; A0-Original verlangt und erhält 1 |
| G3 | Kampfeinstieg K14-R Eingabe 49 (Chatzeile 98), Rogue, Piercing Thrust, Grey She-Wolf A | K14 | gefaltet MEDIUM: wörtlich die Originalablehnung „… is at SHORT …“; SHORT: Kampf beginnt; MEDIUM: Ablehnung |
| G4 | Kampfeinstieg W-57-T1 Eingabe 69 (Zeile 138), Warrior, Yearling A | K14 | gefaltet MEDIUM (Bewertung sagte SHORT): Originalablehnung; SHORT: Kampf beginnt |
| G5 | Kampfeinstieg W-49 Eingabe 36 (Zeile 72), Warrior, Feral Dogs E | K14 | gefaltet MEDIUM: Originalablehnung; SHORT: Kampf beginnt |
| G6 | HUD-Prüfung derselben drei Zustände: Einzelangriff, Angriff mit Annäherung, Nebenaktion „Näher“ + Angriff | K14 | dieselbe Regel und Meldung vor dem Senden; aus SHORT gültig |
| G7 | HUD: Annäherung allein vor Kampfbeginn (Näher gehen, Sprint heran) | K14 | beide abgelehnt („Bewegung braucht einen Kampf …“, „Diese Aktion benötigt einen Kampf“) |
| G8 | Original-Planausgaben K14-R Zeilen 52–115 | Archiv | Plan enthält die Annäherung als `phase`; `sprint:true` des Planers geht vor Kampfbeginn verloren; mehrere Eingaben ohne Annäherung im Plan |
| G9 | Ereignisauswertung aller Läufe: Jagdaufträge angenommen/abgeschlossen, abgelehnte Abgaben | Archiv | 11 Jagdaufträge abgeschlossen; 8 trotz Engine-Tötungen abgelehnt (5 Namens-, 3 Gebietsfälle) |
| G10 | Neuauszählung der 1154 Bewertungszeilen | Archiv | Abschnitt 3 |

**Prüfgrenzen:**

- Kein Browser-HUD (G6/G7 prüfen die Engine-Funktionen hinter dem HUD).
- Die Ursachengruppierung in 3.2 beruht auf Schlüsselwörtern im Freitextfeld und ist grob.
- Die Positionsdrift (CLAUDE-NAT-05) habe ich an den Bewertungen und Prosa-Stellen nachvollzogen, nicht an einem eigenen Extraktorlauf.
- Die Vorschläge in Abschnitt 8 sind nicht implementiert und nicht als Versuchspatch geprüft; ihre Wirkung ist eine begründete Erwartung, keine Messung.
- Für Reise habe ich den Vergleich mit den früheren Reisestudien nicht gemacht; er folgt im Fachplan.
