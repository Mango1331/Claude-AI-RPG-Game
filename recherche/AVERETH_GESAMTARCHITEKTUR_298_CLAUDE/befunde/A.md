# A · Engine und Modellarchitektur

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## A-01

**Einstellungs- und Planbelege werden per Wortlisten über die Erzählprosa geprüft und verwerfen fast alle NPC-Einstellungen**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie verantwortung · Konfidenz des Bereichs hoch

**Problem.** applyWorld prüft D/V-Zeilen des Extractors nicht nur strukturell. Betroffen sind memory.regard (wie ein NPC den SC sieht), thread plan, promise und standpoint.

Zusätzlich wertet die Engine die Erzählprosa mit Sprachheuristiken aus:
- shownBy entscheidet, ob die Person selbst spricht oder handelnd genannt wird.
- narratedEvent prüft Wortlisten für Verneinung, Irrealis, Erinnerung und Hörensagen.

Ergebnis:
- In echten Nutzerchats wurde keine einzige Einstellungsnotiz angenommen (0 von 15).
- Im Runner-Korpus wurden 36 von 258 angenommen (14 %).
- Hauptgrund ist jeweils regard_evidence.

Damit fällt ein zentraler Baustein für NPC-Autonomie und Kontinuität praktisch aus. Das widerspricht der festgelegten Richtung, sprachliche Belegprüfungen für D/V/S zu entfernen. Nach ENT-409/410 sind solche Gedächtnisdetails fehlertolerant.

Die strukturellen Prüfungen existieren bereits und würden allein schon die groben Fehler abfangen: Halter anwesend, Facette, Länge, keine Zahlen, nicht die Worte des Spielers, eine Notiz je Person.

**Belege.**

- `src/v4/world.js:983-984` – regard_evidence: const shown = shownBy(s, holder, prose, r.evidence); if (!shown.ok) → Verwerfung.
- `src/v4/world.js:975-982` – Die strukturellen Prüfungen gibt es schon: regard_value, regard_target, regard_holder, regard_mood, regard_player.
- `src/v4/world.js:2597, 2607` – plan_evidence: speaks() verlangt shownBy(...).ok für den Sprecher eines Plans.
- `src/knowledge.js:639, 683` – shownBy und stanceShown ordnen Sprecher und Handelnde heuristisch aus der Prosa zu.
- `src/v4/narration_evidence.js:42-45, 51` – NEGATED-, UNREAL-, RECALLED- und HEARSAY-Wortlisten. narratedEvent wird außerdem in knowledge.js:539/662, threads.js:180, party.js:215/320/324 und surrender.js:270 genutzt.
- `Nutzerchats .287 (Beispiele aus rejected[])` – "the woodcutter: the evidence does not show their own words or conduct (it does not name the woodcutter acting)". Daneben gibt es auch plausibel richtige Verwerfungen: "the buyer: … (Alaric says it, not they)".

**Messung.** reject_rules.py und regard_rate.py: 9 Nutzerchats .283–.290, 288 Antworten mit Extraktion. memory.regard: 0 angenommen, 13 regard_evidence, 2 regard_value. Zusätzlich plan_evidence 2 und standpoint_evidence 2.

regard_runner.py: Runner .287, 139 Chats, 3.729 Antworten. memory.regard: 36 angenommen, 198 regard_evidence, 18 regard_holder, 5 regard_value, 1 regard_mood. thread: plan_evidence 15, promise_evidence 8.

Nicht gemessen ist, welcher Anteil der Verwerfungen inhaltlich falsch ist. Die Stichprobe ist gemischt.

**Vorarbeiten.** AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME §13.7.3 (keine sprachlichen Belegprüfungen für D/V/S) und §13.8 (narration_evidence entfernen) sind auf A0 nicht umgesetzt. Die Messung stützt die damalige Richtung jetzt mit Daten. Kanon ENT-409/410: Szenen- und Gedächtnisdetails sollen fehlertolerant sein, Schutz gilt den Mechanikfolgen.

**Varianten.**

- **A** (optimieren): shownBy für D/V lockern (z. B. die Regel 'handelnd genannt' streichen) und die Heuristik behalten.
- **B** (vereinfachen): Für D/V nur noch prüfen, ob der Beleg normalisiert wörtlich in der Antwort steht, plus die vorhandenen Strukturprüfungen. shownBy und narratedEvent nur noch für P-Zeilen (Kampfhaltung, Kapitulation, Party) und geschützte Folgen verwenden.
- **C** (Alternative): Einstellungen aus Engine-Ereignissen ableiten oder einen strukturierten Anhang des Erzählers verwenden. Nicht empfohlen: Die Fusion von Erzähler und Extractor war in .203 messbar schlechter.
- **D** (unverändert): Unverändert lassen. Einstellungsnotizen bleiben dann praktisch wirkungslos.

**Empfehlung des Bereichs (Variante B).** Die Sprachheuristik für D/V-Zeilen durch eine wörtliche Belegprüfung plus die vorhandenen Strukturregeln ersetzen. regard_player bleibt, damit die Worte des Spielers keine NPC-Einstellung werden.

Anschließend im nächsten natürlichen Lauf messen: Annahmequote und Stichprobe falscher Einstellungen. plan_evidence und promise_evidence gleich behandeln. Geschützte P-Folgen bleiben unverändert.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | + | + | + | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: src/v4/world.js:974-986 (regardRefusal: Strukturregeln regard_value/target/holder/mood/player Z.975-982, shownBy mit Regel regard_evidence Z.983-984), world.js:2597/2607 (speaks() mit shownBy, plan_evidence). knowledge.js: shownBy seit .290 unverändert (einzige Änderung 900b79e8 betrifft currentGuildRank). regard_rate.py erneut ausgeführt: In 9 Nutzerchats wurden 0 Einstellungsnotizen angenommen. Verworfen wurden 13 wegen regard_evidence, 2 wegen regard_value, je 2 wegen plan_evidence und standpoint_evidence. Eigenes Skript verify/V1-modelle-latenz/regard_rej.py listet die Ablehnungsgründe.

*Korrekturen:* Der Befund überzeichnet: Ein 'zentraler Baustein' falle 'praktisch aus'. In 288 natürlichen Extraktionen gab es überhaupt nur 15 Einstellungsvorschläge (5 %). Von den 13 regard_evidence-Ablehnungen lauten 4 'its words are not in the reply'. Die empfohlene wörtliche Belegprüfung (Variante B) würde sie ebenfalls verwerfen. Eine weitere ('Alaric says it, not they') ist inhaltlich richtig. Unter B kämen höchstens etwa 8 Notizen in 9 Kampagnen hinzu. Die Ablehnungen entschieden die jeweiligen Builds .287–.290, nicht A0; shownBy ist aber gleich geblieben.

*Begründung der Prüfpriorität:* Die Richtung ist richtig und deckt sich mit §13.7.3 und ENT-409/410: Vereinfachung statt Sprachheuristik. Im natürlichen Spiel wirkt der Befund aber selten. Er passt in einen geplanten Rückbau, nicht als eigenständiges Paket.

*Prüfhinweis zur Empfehlung:* Variante B ist sinnvoll. Vorher offline nachspielen: Die gespeicherten X-Rohantworten der Nutzerläufe mit A0-applyWorld einmal mit und einmal ohne shownBy für D/V anwenden, ohne Modellaufrufe. So zeigt sich, welche Notizen dazukämen und ob falsche darunter sind.


## A-02

**Planner-Reparaturaufrufe, wo die Engine deterministisch entscheiden könnte: 44 % betreffen Geldbelege**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket H (Handel)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs mittel

**Problem.** planMessage startet einen zweiten Planner-Aufruf mit vollem Prompt (≈15k Tokens). Das passiert nicht nur bei unbrauchbaren Antworten, sondern auch bei gültigen Plänen mit Hinweis, z. B. einem Preis ohne Beleg in den Spielerworten oder einer wirkungslosen Bewegung.

Ursachen der Reparaturen:
- 95 von 217 (44 %): Geldbelegprüfung, davon 42 bei bereits gültigen Plänen
- 46 (21 %): Schemastrenge (Enum-Wert wie until "dusk", anyOf, unerwartete Eigenschaft)
- 36 (17 %): Zitatprüfungen ohne Geldbezug

Die Engine hat für unbelegte Preise schon einen sicheren Pfad: unproven_price (keine Zustimmung, nichts gebucht). Dazu kommt laut ENT-425 die strukturierte Bestätigungskarte. Beide werden heute erst nach dem Zusatzaufruf genutzt.

**Belege.**

- `src/v4/runtime.js:309-320` – Ein gültiger Plan mit p.hints (Preis- oder Bewegungshinweis) löst plan_repair aus.
- `src/v4/runtime.js:229, 276-280` – PRICE_WORDS_ERROR und der Pfad unprovenEvidence (unproven_price) greifen erst nach der Reparatur.
- `src/v4/runtime.js:302-303` – moveHints hängt Bewegungshinweise an, die dieselbe Reparatur auslösen.
- `src/v4/planner.js:819, 869` – Zitat- und Geldbelegprüfungen in parsePlan erzeugen die Fehler bzw. Hinweise.
- `Runner .287 calls.json` – 294 plan_repair bei 3.556 Planner-Aufrufen (8,3 %). Nutzerchats: 2 bei 92 Planner-Zügen.
- `repair_class3.mjs, Beispiel` – "fine, twelve it is … pay 12 gold" wurde repariert, weil das Zitat "twelve it is" keine Währung enthielt.

**Messung.** repair_class3.mjs parst die erste Planner-Antwort der 217 reparierten Runner-Pläne (.287) erneut mit A0s parsePlan auf A0s Faltung (0 Faltungsfehler). Ergebnis:
- Preis/Geld ungültig: 53
- gültig mit Preis-Hinweis: 42
- Zitat (ohne Geld): 36
- Schema: Enum 13, anyOf 13, sonstiges 17, unerwartete Eigenschaft 3
- Referenz: 13
- gültig mit wirkungsloser Bewegung: 11
- inzwischen gültig: 10
- Format: 6

Die Klassifikation ist näherungsweise, weil Antworten von .287 auf A0-Code geparst werden. Wie viele Reparaturen sich vermeiden lassen, ist theoretisch.

**Vorarbeiten.** ENT-425 (strukturierte Bestätigung statt weiterer Phrasenregeln) stützt die Empfehlung. Die Hinweis-Reparatur stammt aus Build .142 (§4.4) und .190 (4B), KR2-03 führte unproven_price ein. Diese früheren Entscheidungen setzen auf den Modellaufruf, obwohl inzwischen ein sicherer Engine-Pfad existiert.

**Varianten.**

- **A** (optimieren): (1) Gültiger Plan mit reinem Preis-Hinweis: kein Reparaturaufruf, sondern direkt unproven_price und die Bestätigungskarte. (2) Ungültig nur wegen Preisworten: sofort mit unprovenEvidence parsen, wie heute erst nach der Reparatur. (3) Enum- und anyOf-Abweichungen tolerant normalisieren, nach dem Vorbild von softLine im Extractor. Theoretisch vermeidbar: etwa 50–60 % der Reparaturen.
- **B** (vereinfachen): Die Geldbelegprüfung aus dem Planner-Pfad nehmen. Der Planner liefert nur Zahl und Zitat. Bei jeder nicht wörtlich belegten Zahl zeigt die Engine die Bestätigungskarte. Das berührt den eingefrorenen Finanzleser und braucht eine Nutzerentscheidung.
- **C** (Alternative): Strikte JSON-Schemata bzw. constrained decoding beim Provider. Das ist providerabhängig und löst die Geldbelege nicht.
- **D** (unverändert): Unverändert lassen. 8 % zusätzliche Planner-Aufrufe im Runner, ≈2 % im echten Spiel.

**Empfehlung des Bereichs (Variante A).** Teil (1) umsetzen. Er ist klein (S), deterministisch und lässt den Finanzleser unverändert; nur der Auslöser in planMessage ändert sich.

Danach Teil (3) für die häufigsten Schemaabweichungen.

Zu prüfen ist, ob dadurch mehr Bestätigungskarten erscheinen. Das ist ein Klick statt eines Modellaufrufs von 1–12 s und wäre mit dem Nutzer abzuwägen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | + | 0 | 0 | + | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: Codepfade geprüft in runtime.js: PRICE_WORDS_ERROR (Z.229), plan_repair bei ungültigem Plan (Z.262-283) mit unproven_price-Neuparse ohne weiteren Aufruf (Z.276-280), Hinweis-Reparatur gültiger Pläne nur bei !repaired (Z.307-321). Quelle der Zahlen: calls_json.py und repair_class3.mjs lesen die KI-Runner-Läufe openrouter-20261210-mechanik-naturtest und openrouter-20261211-nutzertest (OpenRouter/Wafer), keine Nutzerdaten. Eigenes verify/V1-modelle-latenz/user_repairs.py über alle persönlichen Läufe .205–.290 (dedupliziert): 247 Planner-Züge, davon 8 mit Zweitaufruf, alle plan_repair, 0 plan_recovery. 7 der 8 betreffen Zahlung oder Preis, z. B. 'i pay the 2 silver…', '42 sounds fair … accepting the deal', '37 gold … deal'.

*Korrekturen:* Mit 'Runner .287' sind die OpenRouter-Läufe vom 10./11.12. gemeint (Branch experiment/287). Die 8,3 % und die 44 % Geldanteil stammen nur aus diesen Läufen. Natürlich liegt die Quote bei etwa 3 % der Planner-Züge bzw. unter 1 % aller Züge; der Geldanteil ist dort ähnlich hoch (7/8). Der absolute Gewinn im echten Spiel beträgt etwa 8 Aufrufe à ~9 s über alle persönlichen Läufe. Teil (1) verändert außerdem die Bedienung: Aus '42 sounds fair … deal' würde eine Bestätigungskarte statt einer automatisch reparierten Annahme.

*Begründung der Prüfpriorität:* Die Vereinfachung ist richtig, die Wirkung im echten Spiel klein. Der Befund gehört in die ohnehin offene Entscheidung zu ENT-417/H-02 (Engine als Preisautorität) und sollte nicht als Einzelpatch laufen.

*Prüfhinweis zur Empfehlung:* Teil (1) nur zusammen mit der Handelsentscheidung (H-02/ENT-417) und mit Nutzerzustimmung zu häufigeren Karten. Teil (3) (Enum/anyOf tolerant normalisieren) ist unabhängig und risikoarm.


## A-03

**Neben dem Planner lesen mehrere deterministische Leser denselben Spielertext, teils ohne Wirkung**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie redundanz · Konfidenz des Bereichs hoch

**Problem.** Bei Freitext deutet der Planner die Absicht. Danach lesen weitere Regex- und Wortlistenleser denselben Text erneut:
- readTurn mit parseIntent und linkEntities (45 Regexe in intent.js). Bei Freitext dient das Ergebnis nur der Prüfung auf Steuereingaben und der Telemetrie; der gespeicherte ir-Record wird nirgends gelesen.
- localApproach: hat in 552 leeren Plänen nie gegriffen.
- crowdIntent mit personWords: klassifiziert das Ziel per Wortliste als Person, obwohl der Planner unlisted.kind liefert.
- implicitBoardRead: 10 Treffer in 3.655 Runner-Zügen, 0 bei Nutzern.
- APPROACH-Regex in mapPlan.
- Sprachregeln des Agency-Guards (22 Wort-Regexe): 0,5 % der Züge, teils Fehlverwerfungen.
- V3-Autorisierungsregex aus intent.js, der über die v3()-Brücke auf V4-Extractor-Zeilen wirkt.

Jeder Leser ist eine eigene Fehlerquelle und ein Ort für Sonderfallregeln. Insgesamt enthält src 564 Wort-Regexe.

**Belege.**

- `src/v4/runtime.js:956-958` – readTurn läuft für jede Nachricht. Gebraucht wird nur control = creation \| dead \| kind==='command'.
- `src/v4/runtime.js:392, 540` – In plannedTurn wird ir nur als Telemetrie verwendet (a0, irRec.links). grep: Kein Code in src/ oder index.js liest den gespeicherten Record 'ir'.
- `src/v4/runtime.js:383; src/v4/travel_continuation.js:19-36; src/v4/planner.js:71-75` – localApproach erzeugt per Regex ein GO aus der Spielernachricht. Der Planner-Kopfkommentar nennt es selbst ein Übergangs-Veto "kept until E4b".
- `src/v4/runtime.js:577-580, 759-766; src/v4/settlement.js:372-376` – crowdIntent (personWords-Wortliste mit ≈90 Personenwörtern) läuft vor unlistedIntent. unlistedIntent (unlisted.js:309-310) nutzt die Planner-Struktur unlisted.kind.
- `src/v4/runtime.js:777-783` – implicitBoardRead ergänzt board.read per Regex über das Zitat oder die Eingabe.
- `src/v4/planner.js:1043` – Der APPROACH-Regex liest in mapPlan das Planner-Zitat erneut.
- `src/v4/agency.js:385; src/v4/runtime.js:419, 433` – guardCommands hat schon einen Schalter { language, state }, aber alle Aufrufer lassen language=true.
- `src/delta.js:12, 300; src/v4/world.js:989` – authorization() aus intent.js wirkt in reportToEvents. V4 ruft reportToEvents über die Brücke v3() auf.

**Messung.** Treffer der einzelnen Leser:
- local_approach.py: localApproach machte in 552 leeren Plänen (Runner und Nutzer) 0-mal ein Kommando. implicitBoardRead griff in 10 von 3.655 Runner-Zügen und in 0 von 92 Nutzerzügen.
- guard_drops.py: Verwerfungen in 67 von 3.679 Runner-Zügen (1,8 %). Davon sind ≈20 (0,5 %) Sprachregeln, z. B. npc_actor auf die eigenen Worte des Spielers "small jar please". Der Rest sind Zustandsregeln (not_held, redundant). Nutzer: 0.
- regex_count.mjs (heuristischer Lexer): 1.479 Regex-Literale, 564 Wort-Regexe.

Nicht gemessen: ob crowdIntent und der Planner im Feld voneinander abweichen.

**Vorarbeiten.** Bestätigt F3 (Mehrfachrekonstruktion) aus AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME. localApproach ist im Code selbst als befristet markiert (bis E4b); E4b ist auf A0 erledigt.

**Varianten.**

- **A** (optimieren): Leser behalten, aber als Telemetrie bzw. Übergang markieren und die Treffer protokollieren.
- **B** (vereinfachen): Gezielt abbauen: (1) readTurn nur für Steuereingaben (#-Präfix, Erstellung, tot); Freitext geht direkt an den Planner. (2) localApproach entfernen. (3) In crowdIntent Person oder Kreatur aus unlisted.kind bzw. dem Katalog bestimmen statt aus personWords. (4) implicitBoardRead entfernen oder als Planner-Regel fassen. (5) Die Sprachregeln des Guards nach Durchsicht der ≈20 Fälle abschalten (language=false); die Zustandsregeln bleiben. (6) Den V3-Autorisierungsregex zusammen mit A-04/A-06 aus dem V4-Pfad lösen.
- **C** (Alternative): Spielertext vollständig ohne Regex lesen: alles über Planner und HUD, die Engine prüft nur Zustand.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante B).** Schritte (1)–(4) haben geringes Risiko: Sie haben keine oder kaum messbare Wirkung oder werden bereits strukturiert ersetzt. Sie verringern die Zahl der Deutungsorte spürbar.

Schritt (5) erst nach Durchsicht der vorhandenen Verwerfungen umsetzen. Schritt (6) gehört in die Arbeiten zu A-06.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | + | + | ++ | M | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: runtime.js:956-958 (readTurn, nur control aus creation/dead/command), :383 (localApproach), :491 und :777-783 (implicitBoardRead), :577 und :759-771 (crowdIntent mit personWords vor unlistedIntent); planner.js:68-75 (Übergangskommentar 'kept until E4b'). Status von E4b geprüft: 02_DESIGN_KANON.md:93 'E4b ist noch nicht freigegeben', recherche/archiv/README.md:191 'E4b bleibt gesperrt', AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md:196/334/350 gesperrt bis zur natürlichen Bewährung.

*Korrekturen:* Falsch ist die Aussage 'E4b ist auf A0 erledigt' (prior_research). E4b ist laut Kanon nicht freigegeben. localApproach zu entfernen heißt also, das E4b-Gate auszuführen, und braucht eine Nutzerentscheidung. Die 0 Treffer in 552 leeren Plänen sind gute Gate-Evidenz, aber noch keine Freigabe. Im natürlichen Spiel feuern localApproach, implicitBoardRead und die Sprachregeln des Guards nie (0 von 92 Nutzerzügen). Der Befund beschreibt also keinen spielbaren Fehler, sondern Wartungslast.

*Begründung der Prüfpriorität:* Reine Komplexitätsreduktion ohne gemessenen Schaden im echten Spiel. Schritt (2) hängt am gesperrten E4b-Gate.

*Prüfhinweis zur Empfehlung:* (1), (3) und (4) können in einem geplanten Aufräumpaket laufen. (2) nur als E4b-Entscheidung des Nutzers mit den gemessenen 0 Treffern als Beleg. (5) erst nach Durchsicht der ≈20 Runner-Fälle.


## A-04

**Pfad A, Ruleset 1, V3-Zweige und tote Wiederverwendungsparameter leben in Runtime, Planner und Tests weiter**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** campaignSupport lehnt im Produkt ab:
- V3-Kampagnen
- Pfad A
- Ruleset ≠ 2
- private Quests
- alte Startbuilds

Trotzdem bleiben die Zweige erhalten:
- der Interpreter-Zweig in prepareGenerationAsync
- die R1-Varianten des Planner-Prompts und -Kontexts (PLAN_C05)
- die Importe aus dem stillgelegten interpret.js
- die Parameter previous, reuse und priorBinding in plannedTurn und withGrowth; jeder Aufrufer übergibt previous: null

campaignSupport wird nur in index.js geprüft, nicht in prepareGenerationAsync. Deshalb laufen viele Tests über Pfade, die das Produkt nie ausführt: Der Test-Harness erzeugt standardmäßig eine Pfad-A-Kampagne, loadContent erzwingt Ruleset 1.

Vor der Beta gibt es keine Speicherstandskompatibilität. Diese Last ist deshalb nicht nötig.

**Belege.**

- `src/v4/runtime.js:112-124` – campaignSupport begründet die Ablehnung u. a. mit 'the retired path A (interpreter)', 'Ruleset 1' und 'formal private quests'.
- `index.js:75, 373, 758, 1223` – Das sind die einzigen Aufrufer von campaignSupport. prepareGenerationAsync prüft es nicht.
- `src/v4/runtime.js:1047-1080` – Der Interpreter-Zweig (interpretMessage, guardCommands, playerTurnV4) ist im Produkt nicht erreichbar.
- `src/v4/runtime.js:358, 369-370; 447, 1003, 1008, 1016, 1021` – priorBinding und reuse hängen an previous. Alle Aufrufer übergeben previous: null, der Code ist also tot.
- `src/v4/runtime.js:646-655` – Der Forge-Cache in withGrowth liest previous?.forge bzw. previous?.events und ist immer leer.
- `src/v4/planner.js:40, 335-342, 465-467, 483-495` – Importe aus interpret.js; PLAN_C05-Regeln und R1-Kontext (reach, atDungeonGate, habitat).
- `tests/v4/harness.js; tests/helpers.js` – Chat4 ohne Planner-Flag ergibt campaignPath 'a'. loadContent erzwingt ruleset 1.

**Messung.** Zählungen per grep auf A0:
- 108 Testdateien nutzen loadContent() (Ruleset 1)
- mindestens 30 Testdateien bauen Chat4 ohne Planner-Flag (Pfad A)
- 216 Ruleset-Vergleiche in 33 Dateien
- 35 Verweise auf privateQuests
- 42 Verweise auf plan-c0, legacyMap bzw. PLAN_C05

patha.mjs: Eine Standard-Chat4-Kampagne hat campaignPath 'a'. campaignSupport antwortet darauf mit 'it plays no pinned planner path'.

**Vorarbeiten.** Seit .130/.132 lehnt campaignSupport alte Kampagnen ab. Die Pre-Beta-Regel (keine Migrationen zwischen Versionen) macht das Entfernen ohne Kompatibilitätsarbeit möglich. Frühere Pakete haben die Altpfade bewusst für Testparität behalten; dieser Grund entfällt, sobald die Tests auf Produktinhalt laufen.

**Varianten.**

- **A** (optimieren): Altpfade als nicht unterstützt markieren und einfrieren, Tests unverändert lassen.
- **B** (vereinfachen): In einem eigenen Aufräumpaket Pfad A (Interpreter-Zweig, interpret.js bis auf die vom Planner benötigten Helfer), Ruleset-1-Zweige, private Quests und die toten previous-Parameter entfernen. Die Tests auf loadProductContent, Ruleset 2 und Pfad C migrieren. campaignSupport auch in prepareGenerationAsync prüfen.
- **C** (Alternative): Ein neues V4-C-Runtime-Modul aufbauen und den alten Stand in einem Archivzweig ablegen.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante B).** Als eigenes Paket vor weiteren Mechanikpaketen umsetzen.

Reihenfolge:
1. Test-Harness-Standard auf Pfad C und Produktinhalt umstellen; prüfen, welche Tests nur Altpfade abdecken.
2. Altzweige löschen.
3. Die Planner-Prompt-Varianten entfernen (Voraussetzung für A-05).

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: runtime.js:112-136 campaignSupport (Ablehnungstexte bestätigt). Host-Gate vollständig: index.js:433 (vor Generation), 652 (Antwort), 796 (Edit), 373 (worldJobs), 758 (resumeReport), 1223/1234. prepareGenerationAsync (909-1102) prüft campaignSupport tatsächlich nicht. Interpreterzweig liegt bei runtime.js:1038-1069 (1070-1080 ist der gemeinsame Wiederverwendungsblock). plannedTurn ist nicht exportiert, einziger Aufruf 1021 mit previous:null; executeMappedTurn erhält null (1003/1007/1016) oder reicht es durch (407/413/429/541) → priorBinding (369), reuse (370) und Forge-Cache in withGrowth (652-655) sind tot: bestätigt. planner.js:40 Importe, 335-342 PLAN_C05_RULES, 379/391 Promptweiche, 467 planC05Context nur bei Ruleset<2: bestätigt. tests/v4/harness.js:132 übergibt settings:{} → campaignPath ohne Pin = 'a'; genau 30 Testdateien bauen Chat4 ohne jede planner-Angabe; tests/helpers.js:28-37 loadContent = Ruleset 1.

*Korrekturen:* 1) interpret.js ist nicht 'stillgelegt': planner.js:5/40, catalog.js:23 und runtime.js:50 (narrowConsent) nutzen es produktiv. Nur parseInterpretation, interpreterRequest, repairMessage, interpreterUser (~40 Z.) und runtime interpretMessage (201-229) dienen allein Pfad A. 2) guardCommands (agency.js:385) und playerTurnV4 (turn.js:75) gehören nicht zum toten Zweig: guardCommands läuft in plannedTurn (runtime.js:419, 433), playerTurnV4 in native_actions.js:154. Genau das ist die Falle aus Kanon §0. 3) Die Kausalität stimmt nicht. Tests laufen über Altpfade wegen der Harness-Vorgaben (settings:{}, loadContent), nicht weil prepareGenerationAsync nicht prüft. 4) Eine zusätzliche Prüfung in prepareGenerationAsync (Variante B) wäre eine weitere Schutzschicht ohne Produktnutzen. 5) 'Vor der Beta nicht nötig' gilt für Spielstände. Die plan-c0-Zweige bedient aber auch das verbindliche Batch-Replay (alle 10 Läufe enthalten plan-c0.1-Records). 6) 'Eigenes Paket vor weiteren Mechanikpaketen' widerspricht ENT-353 (keine flächendeckende Legacy-Bereinigung, Nutzer 01.12.) sowie ENT-316/318. TECH-03 ist 'zurückgestellt, seit 30.11. neu abzuwägen', das erfordert eine Nutzerentscheidung.

*Begründung der Prüfpriorität:* Keine Spielerwirkung. Aber viele V4-Tests prüfen standardmäßig den stillgelegten Interpreterpfad statt des Produktpfads, und der Planner trägt zwei Promptvarianten. Das betrifft die Aussagekraft der Tests und die Weiterentwicklung. P2 nur als Teil des zusammengeführten TECH-03-Pakets. Die toten previous-Parameter allein wären P4 und können beim nächsten Runtime-Paket mitgehen.

*Prüfhinweis zur Empfehlung:* Erster Schritt 'Harness-Standard auf Pfad C und Produktinhalt' ist richtig und risikoarm, wenn Schutzfälle portiert werden (01_ARBEITSWEISE: keine Abschwächung von Assertions). Nicht übernehmen: Zusatzprüfung in prepareGenerationAsync und ein eigenständiges Paket vor allen Mechanikpaketen ohne Nutzerentscheidung. interpret.js nur um die vier Pfad-A-Funktionen kürzen.


## A-05

**Der Planner-Systemprompt ist der alte Interpreter-Prompt plus Zusatzblöcke: ≈12,1k statische Tokens, unabhängig vom Zustand**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket P (Prompts)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie tokens · Konfidenz des Bereichs mittel

**Problem.** plannerSystem setzt den Prompt in jedem Freitextzug gleich zusammen, egal ob gerade gehandelt, gelernt oder übergeben wird:
- Interpreter-Prompt aus Pfad A (≈4,7k Tokens)
- RELATION und UNLISTED
- CONTRACT, HANDOVER, ORDER, LEARNING
- MECH-Regeln und -Beispiele
- PLAIN_FORMAT

Rund 87 % jedes Planner-Requests sind statisch. 43 % der Regelzeilen betreffen Handel und Geld.

Auf der Runner-Route (OpenRouter) wird der statische Teil zu ≈87 % gecacht. Dort ist der Effekt auf Kosten und Latenz klein. In den echten Nutzerchats meldet die Route 0 gecachte Tokens, der Planner braucht im Median 6,7–12,5 s.

Der größte Nachteil ist strukturell: Der Prompt ist über Pakete gewachsen und nicht nach Zuständigkeit gegliedert.

**Belege.**

- `src/v4/planner.js:376-391` – plannerSystem verbindet interpreterSystem(...) mit RELATION_RULE, UNLISTED_RULE, CONTRACT_RULES, HANDOVER_RULES, ORDER_RULES, LEARNING_RULES, mech und PLAIN_FORMAT. Nur fight und ruleset verzweigen.
- `src/v4/planner.js:40` – import { interpreterSystem, vocabularyText, catalogText, interpreterSchema, PLAIN_FORMAT, … } from './interpret.js'
- `prompt_sizes.mjs` – Story-R2-Prompt 52.034 Zeichen (≈12.101 Tokens), Kampf-Prompt 21.018 Zeichen (≈4.888 Tokens). Davon interpreterSystem 20.144, MECH_RULES 11.073, HANDOVER 5.383, LEARNING 4.548 Zeichen.
- `real_prompts.mjs (Nutzerchat 290, 41 Planner-Requests)` – System im Median 12.217 Tokens, Nutzerteil 1.843 (max. 2.483). Statischer Anteil ≈87 %.
- `cached_user.py; calls_json.py` – Nutzerchats .288/.290: 116 Aufrufe, alle mit cached=0. Runner .287: Planner im Median 12.800 von 14.733 Prompt-Tokens gecacht, 1,2 s.

**Messung.** Gemessen sind Größen, Anteile, Cache-Werte und Latenzen; Tokenschätzung nach estimateTokens (Zeichen/4,3).
- Nutzerlatenz Planner: Median 6,7–12,5 s (Chats 288/290)
- Runner: Median 1,2 s, p90 3,2 s

Theoretisch ist, wie sich ein kleinerer Prompt auf Deutungsqualität und Latenz auswirkt. Das braucht einen bezahlten A/B-Vergleich.

**Vorarbeiten.** Forschung F (§3.1) maß 0 gecachte Tokens auf der Featherless-Route (.276/.277). Die Runner-Route .287 cacht inzwischen; die Nutzerchats .288/.290 melden weiterhin 0. Laut Forschung F (§4) hängt die Extractor-Dauer vor allem von der Ausgabelänge ab. Vom Kürzen des Extractor-Vertrags ist daher wenig Latenzgewinn zu erwarten; der Planner liefert dagegen kurze Ausgaben (Median 110 Tokens).

**Varianten.**

- **A** (optimieren): Einen stabilen Kern mit festem Präfix bauen. Situative Blöcke kommen danach und nur bei Bedarf: LEARNING bei offenen Lernzielen, HANDOVER bei Party oder Begleitergegenständen, Handelsblöcke bei Markt oder Angebot. PLAN_C05 entfällt mit A-04.
- **B** (vereinfachen): Den Planner-Vertrag ohne Interpreter-Erbe neu schreiben: kurz, mit wenigen Beispielen, per A/B validiert.
- **C** (Alternative): Zweistufig planen (Router plus Spezialprompt). Nicht empfohlen, weil das zusätzliche Aufrufe kostet.
- **D** (unverändert): Unverändert lassen. Auf gecachten Routen ist das vertretbar.

**Empfehlung des Bereichs (Variante A).** Erst nach A-04 und nach Klärung der Provider-Route umsetzen.

Auf einer Route ohne Cache bringt die Modularisierung Tokens und Latenz. Auf einer gecachten Route schwächt sie den Cache und bringt vor allem Übersicht.

In jedem Fall braucht es einen bezahlten A/B-Lauf des Leiters mit gleichen Zügen; die Planner-Ergebnisse (Kommandos, leere Pläne, Reparaturen) werden verglichen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | + | 0 | + | + | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: planner.js:375-391 (plannerSystem: Story-Prompt statisch, nur fight, privateQuests und ruleset verzweigen). prompt_sizes.mjs erneut ausgeführt: Story 52.034 Zeichen (≈12.101 Tokens), Kampf 21.018, interpreterSystem 20.144, MECH_RULES 11.073. Eigenes verify/V1-modelle-latenz/plan_lat.py auf 92 natürlichen Planner-Aufrufen: Median 5,8 s, 45 Completion-Tokens, r(Prompt, ms) = 0,07, Minimum 2,8 s, p10 3,5 s. Der Planner läuft in 92 von 367 Nutzerzügen (calls_per_turn.py).

*Korrekturen:* 'Median 6,7–12,5 s' sind die Mediane zweier einzelner Chats. Über alle 9 Nutzerchats liegt der Median bei 5,8 s (n = 92 bzw. 103). Der Latenzgewinn durch einen kleineren Prompt ist nicht belegt und nach oben begrenzt: Die Untergrenze von ≈3 s umfasst Prefill, Reasoning und Warteschlange. Der Planner betrifft nur etwa ein Viertel der Züge. Inhaltlich deckt sich der Befund mit H-01; E-05 rät aus Performancesicht ausdrücklich vom Kürzen ab.

*Begründung der Prüfpriorität:* Der Gewinn liegt vor allem in Übersicht und Wartbarkeit. Ein Latenz- oder Kostengewinn auf Featherless ist nicht belegt (Pauschaltarif, Latenz ausgabegetrieben).

*Prüfhinweis zur Empfehlung:* Mit H-01 zu einem Punkt zusammenlegen. Erst nach A-04 und nur mit gleichem A/B-Satz (Kommandos, leere Pläne, Reparaturen). Situative Blöcke immer hinter den festen Kern stellen.


## A-06

**Lange Übersetzungsketten von der Modellantwort zur Buchung, getragen von wenigen sehr langen Funktionen**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie komplexitaet · Konfidenz des Bereichs mittel

**Problem.** Planner-Seite: Eine Planner-Antwort durchläuft acht Stationen bis zur Buchung:
1. parsePlan
2. narrowConsent
3. localApproach
4. reconcileHudPlan bzw. plannedNegotiation
5. splitPartyDeparture
6. guardCommands
7. mapPlan
8. entweder V3-Intention mit engine.js playerTurn oder V4-Kommandos mit commandSequence

Extractor-Seite: Eine Extractor-Zeile durchläuft:
1. JSONL
2. softLine
3. internalLine: Umbenennung auf alte Handlernamen (gone→leave, creature→creature.new, place→place.reported)
4. Firewall und applyWorld
5. für viele Typen die Brücke v3() nach delta.js reportToEvents, einschließlich V3-Regeln

Die tragenden Funktionen sind sehr lang und stark mit Vorfallsnummern kommentiert. Das erschwert messbar jede Änderung: Neue Regeln entstehen als weitere Sonderfälle in diesen Funktionen statt als wiederverwendbare Mechanik.

**Belege.**

- `src/v4/runtime.js:358-549` – Die Kette in plannedTurn: parsePlan → narrowConsent → localApproach → reconcileHudPlan → splitPartyDeparture → guardCommands → partyControl → announcedAbandon → implicitBoardRead → mapPlan.
- `src/v4/planner.js:659, 1052` – parsePlan 283 Zeilen, mapPlan 341 Zeilen.
- `src/v4/extract.js:610` – internalLine bildet Vertragsnamen auf alte Handlernamen ab.
- `src/v4/world.js:989-995` – v3() ruft reportToEvents (delta.js) auf und übernimmt dessen Verwerfungen als world_rule.
- `fnlen.mjs` – applyWorld 5.436 Zeilen, buildContext 479, commandSequence 300, prepareGenerationAsync 194, plannedTurn 192, reconcileHudPlan 159, parseExtraction 148, guardCommands 127.
- `grep (Kommentarzeilen mit Vorfallskennungen)` – world.js 426, commands.js 241, planner.js 90, runtime.js 51. Zeilen über 200 Zeichen: commands 227, world 147, context 134, planner 133.

**Messung.** Gemessen sind Funktionslängen, Zeilenbreiten und Kommentarzählungen (fnlen.mjs, grep). Dass die Wartbarkeit leidet, folgt aus der Struktur. Den Aufwand pro Änderung habe ich nicht quantifiziert.

**Vorarbeiten.** Bestätigt F1–F3 (mehrfache Rekonstruktion, Schichtung) aus AVERETH_ARCHITEKTUR_VEREINFACHUNG. Die v3()-Brücke war als Übergang gedacht, ist auf A0 aber weiter tragend.

**Varianten.**

- **A** (optimieren): Die Kette dokumentieren und für jede Station kleine Vertragstests schreiben.
- **B** (vereinfachen): Schrittweise verkürzen: (1) Extractor-Zeilentypen gleich den Handlernamen machen; internalLine entfällt. (2) Die V4-Handler direkt implementieren statt über v3() und reportToEvents. (3) mapPlan nach Kommandofamilien zerlegen und die Regex-Nachdeutungen aus A-03 entfernen. (4) In applyWorld je Zeilentyp einen eigenen Handler mit einheitlicher Signatur verwenden.
- **C** (Alternative): Ein gemeinsames typisiertes Ereignisschema einführen, das Planner und Extractor direkt liefern und die Engine einheitlich bucht (größerer Umbau).
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante B).** Nach A-04 schrittweise vorgehen, jeweils mit Replay-Gleichheit auf vorhandenen Chats.

Zuerst die v3()-Brücke und internalLine abbauen; sie verbinden zwei Generationen von Handlern. Die Zerlegung von applyWorld liegt in Bereich B.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: Mit acorn gemessen: parsePlan planner.js:659-941 = 283 Z., mapPlan 1052-1392 = 341, plannedTurn runtime.js:358-549 = 192, prepareGenerationAsync 909-1102 = 194, applyWorld 5.436, alle bestätigt. Aufrufreihenfolge in plannedTurn: 380 planMessage, 383 localApproach, 398 reconcileHudPlan, 410 plannedNegotiation, 419/433 guardCommands, 432 splitPartyDeparture, 443-467 partyControl, 487 announcedAbandon, 491 implicitBoardRead, 493 mapPlan; bestätigt. narrowConsent wird nicht in plannedTurn selbst aufgerufen. extract.js:610ff internalLine. world.js:989-995 v3(): reportToEvents mit 13 Schlüsseln über 14 Aufrufstellen (1398-3645).

*Korrekturen:* internalLine benennt nicht nur um. Es löst Orte und Objekte auf (placeOf, objectOf, knownPlace), setzt Standardwerte (count, present) und baut Zeilen um. 'internalLine entfällt' (B1) ist deshalb falsch, die Logik müsste umziehen. B2 ('V4-Handler direkt statt v3()/reportToEvents') hieße, die 13 gemeinsam genutzten Schlüssel-Handler des Kerns neu zu bauen (Kanon §0, F-03). Das birgt hohes Replay-Risiko ohne belegten Spielnutzen. 'Erschwert messbar' ist nach eigener Angabe nicht gemessen. Vorfallskommentare dokumentieren und sind kein Defekt.

*Begründung der Prüfpriorität:* Die Beobachtung stimmt, aber der Befund hat keinen eigenständigen Handlungsanteil. mapPlan und Regex gehören zu A-03, applyWorld zu B-04/F-04, die v3()-Brücke ist gemeinsamer Kern. Als eigenes Umbauprogramm widerspricht er ENT-316 (keine flächendeckenden Refactorings ohne konkreten Nutzen).

*Prüfhinweis zur Empfehlung:* Variante B ist ein mehrstufiges Umbauprogramm ohne Defektbeleg. Höchstens einzelne Stationen beim inhaltlichen Anfassen vereinfachen. Die v3()-Brücke nicht als Altlast behandeln.


## A-07

**Die Aufrufzahl je Zug ist schlank; Zusammenlegungen oder heuristische Skips bringen wenig und kosten Sicherheit**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs hoch

**Problem.** Geprüft wurden die im Auftrag genannten Kandidaten:
- Planner überspringen bei eindeutiger Eingabe
- Extractor überspringen ohne Weltfolgen
- Extractor mit dem nächsten Planner zusammenlegen
- Erzähler mit strukturiertem Anhang

Keiner bringt messbar genug, um Sicherheit oder Einfachheit zu opfern:
- Klar mechanische Eingaben umgehen den Planner bereits. Leere Pläne (≈14 %) sind vorher nicht deterministisch erkennbar.
- Auch bei Kampf-HUD-Zügen liefert der Extractor in 70 % der Fälle Deltas.
- Die Extraktionslatenz ist heute vollständig verdeckt: 0 Barrierewartezeiten in 367 Nutzerzügen. Eine Fusion mit dem nächsten Planner würde sie in den kritischen Pfad holen. Außerdem hängen die HUD-Optionen von der Extraktion ab.
- Die Fusion von Erzähler und Extractor war in .203 messbar schlechter.

**Belege.**

- `calls_per_turn.py (9 Nutzerchats, 367 Züge)` – Aufrufe je Zug: 0 Aufrufe 76-mal, 1 Aufruf 2-mal, 2 Aufrufe 196-mal, 3 Aufrufe 91-mal, 4 Aufrufe 2-mal. Mittel 1,84. Zwecke: narrator 288, extract 288, plan 92, plan_repair 2, party_decision 2, forge 2, extract_repair 1.
- `calls_json.py (Runner .287, 3.653 Züge)` – 3 Aufrufe in 2.989 Zügen, 4 in 336, 5 in 68. Zwei Extraktionsaufrufe nur in 16 Zügen.
- `extract_yield.py` – hud:attack: 16 von 54 Extraktionen ohne Delta, 38 mit. Median 2 Deltas je Antwort.
- `plan_empty.py` – Leere Pläne: Runner 539 von 3.655 (14,7 %), Nutzer 13 von 92 (14,1 %).
- `src/v4/runtime.js:236-241, 295; src/v4/extract.js:44; src/v4/runtime.js:646` – Obergrenzen: Planner 3, Extractor 2, Erzähler 2 (narrator_recovery.js), Forge 4×2, party_decision n. Theoretisch maximal ≈15+n Aufrufe.

**Messung.** Gemessen sind die Verteilungen und die Wartezeiten. Der Worst Case ist aus den Code-Obergrenzen abgeleitet und in den Daten nie aufgetreten (Maximum 6 Aufrufe im Runner).

**Vorarbeiten.** .203 R1: Erzähler und Extractor in einem Aufruf ergaben 67,3 % statt 87,4 % semantischer Treffer. Forschung F §4.3: Ein Kampf-Extractor-lite müsste fast alle Typen behalten. Beides passt zu den A0-Daten.

**Varianten.**

- **A** (optimieren): Extractor heuristisch überspringen (z. B. reine Kampfrunden). Das ist nicht deterministisch, und 70 % liefern Deltas.
- **B** (vereinfachen): Extractor mit dem nächsten Planner zusammenlegen. Das holt die Latenz in den kritischen Pfad, verliert HUD-Aktualität und koppelt Revisionen.
- **C** (Alternative): Erzähler mit strukturiertem Anhang. In .203 messbar schlechter.
- **D** (unverändert): Aufrufstruktur beibehalten. Einsparungen nur über A-02 (Reparaturen) und A-05 (Promptgröße).

**Empfehlung des Bereichs (Variante D).** Die Rollenaufteilung Planner, Erzähler und Extractor nicht weiter umbauen. Aufrufe deterministisch nur dort sparen, wo die Engine es schon kann (A-02).

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: ZENTRALER WIDERSPRUCH geprüft. index.js:449-469: Die Barriere im Generate-Interceptor wartet nur, wenn beim Eintreffen einer neuen normalen Generierung noch ein worldJob läuft. Nur dann wird waited gesetzt und über runtime.js:894-901 (turnPerf) als perf.wait_ms gespeichert; sonst fehlt das Feld. Die UI-Sperre davor: action_status.js:7 (worldRunning → blocked:true) → index.js:136-141 (actionView), :173-178 (actionBlocked, auch vor der Slash-Prüfung) → action_composer.js:696-699 (refusal) und :709-739 (Capture-Listener auf #send_but-Klick und Enter mit preventDefault und stopImmediatePropagation, Meldung 'Weltabgleich läuft; Text bleibt als Entwurf erhalten'). Gilt für modernHost, v4 und Pfad c (alle Nutzerläufe). extract_yield.py: wait_ms n = 0 – das Feld fehlt in allen Nutzer-Records, es ist nicht 0. Eigenes verify/V1-modelle-latenz/slack.py (280 Übergänge, 9 Nutzerchats): Die nächste Sendung kam nie vor X-Ende (minimaler Abstand 0,2 s). Median 99,9 s nach Erzählungsende bei X im Median 16,5 s. Nur 17 von 280 (6 %) innerhalb von 10 s nach der Freigabe, 9 innerhalb von 5 s. Kandidatenzahlen erneut ausgeführt: 367 Züge, Mittel 1,84 Aufrufe; leere Pläne 13 von 92; hud:attack 38 von 54 mit Deltas.

*Korrekturen:* Der Schluss '0 Barrierewartezeiten → Extraktionslatenz vollständig verdeckt' ist falsch hergeleitet. Die UI verweigert das Senden während des Weltabgleichs; die Barriere wird deshalb im natürlichen Spiel nie erreicht, und wait_ms kann das Warten des Spielers nicht messen. Die Zeitstempel zeigen trotzdem: X überlappt meist mit Lese- und Entscheidungszeit. Die Schlussfolgerung (X nicht mit dem nächsten Planner fusionieren) hält also. 'Vollständig' stimmt aber nicht: In etwa 6 % der Züge sendet der Spieler binnen 10 s nach der Freigabe. Außerdem bleibt die Bühne (Szene, HUD-Ergebnis) bis zum Ende von X stehen; das nennt U33 als Leerlauf.

*Begründung der Prüfpriorität:* Keine Änderung der Aufrufstruktur. Das Ergebnis bleibt richtig, nur die Begründung ist auszutauschen.

*Prüfhinweis zur Empfehlung:* Variante D beibehalten. In der Begründung das wait_ms-Argument durch die Zeitstempelmessung ersetzen, also den Abstand von Erzählungsende zur nächsten Sendung.

