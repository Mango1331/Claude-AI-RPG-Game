# F – Technische Altlasten und Testarchitektur

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## F-01

**Die exakte Goldreferenz über historische Korpora ist Release-Pflicht und auf A0 rot, obwohl alle Invarianten halten**

- Priorität: Bereich P1 → Prüfung P2 → **Ende P2** · Paket T (Tests/Release)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie test · Konfidenz des Bereichs hoch

**Problem.** Batch (2.235 Fälle aus Läufen von .120–.125) und Modern (298 Fälle) werden byte-genau mit einer rollierenden Referenz verglichen; ignoriert werden nur ms und version. Jede gewollte Mechanikänderung macht deshalb Fälle rot. Sie müssen dann per --rebase oder Fingerabdruckliste abgenommen werden. Folgen:
- Ein Sechstel aller Commits seit dem 02.12. ist Referenzpflege.
- Es entstehen Abnahmelisten mit bis zu 1.348 Fällen.
- Die Abnahme wird abgekürzt (Notiz in accepted.json: Korpus seit N10 nicht angenommen, 83 Fälle offen, 164 Fälle nur Buchstaben).
- Altformate werden im Produkt gehalten (siehe F-02).
Gemessen auf A0: Die strengen Vergleiche sind rot. In drei Läufen weichen 29 von 440 Fällen von der Referenz .292 ab. 18 davon beginnen mit board.failed, das jetzt zu place.created oder quest.status wird. Das ist die gewollte Folge des Quest-Umbaus .296 (Brettgenerator entfernt). Derselbe Korpus besteht alle Integritäts- und Invariantenprüfungen. Der Goldvergleich meldet hier also vor allem gewollte Änderungen, keine Fehler.

**Belege.**

- `tools/replay/replay.mjs:46` – IGNORED nimmt nur ms und version aus; alles andere wird verglichen.
- `tools/replay/replay.mjs:247-259, 315-337` – firstDifference und compareToBaseline vergleichen jedes Ereignis und die Felder action, corrections, system, rejected und continuation als JSON-Strings.
- `tools/replay/replay.mjs:295-313` – acceptedDiffs nimmt Abweichungen nur per sha256-Fingerabdruck des ganzen Falls ab. Jede weitere Änderung desselben Falls öffnet ihn erneut.
- `tests/replay/reference/README.md` – Rebase-Verlauf: .282 mit 1.482 Fällen, Paket 5 mit 1.348, .289 mit 704, .290 mit 162, .292 mit 38 Batch- und 144 Modern-Fällen.
- `git log tests/replay/reference` – batch.json.gz 9 Commits, accepted.json 44, modern_accepted.json 47. 61 von 348 Commits seit dem 02.12. berühren die Referenz. Commit 720e7466 nimmt 1.348 Fälle mit 902.425 Zeichen Begründung ab, 2e38a8bd 704 Fälle mit 161.297 Zeichen.
- `tests/replay/reference/accepted.json` – Zurzeit 0 Fälle. Die Notiz belegt: Der vollständige Korpus wurde seit N10 nicht angenommen, 83 Fälle bleiben offen, 164 Fälle betreffen nur Buchstaben.
- `tests/replay/replay.test.js (gemessen)` – 10/11 bestanden, Median 11,54 s. Rot ist „four quick runs“, zum Beispiel b16-rogue-sale#5 (place.created, board.failed).
- `../werkzeuge/F-legacy-tests/coarse_profile.mjs (gemessen)` – Referenz .292 gegen .298 in den Läufen b16-rogue-sale, b17-mage und b19-mage: 29 von 440 Fällen weichen ab. Häufigste Erstabweichungen: board.failed→place.created (11) und board.failed→quest.status (7). Das Ereignishistogramm von b19-mage verschiebt sich um 22 %.
- `../werkzeuge/F-legacy-tests/invariant_replay.mjs (gemessen)` – Alle 10 Batch-Läufe auf .298: 2.235 von 2.235 Fällen ohne Replay-Fehler, 0 Invariantenverletzungen (checkEvents), 0 Fold-Fehler, 0 Validierungsprobleme. 109 s Wanduhrzeit, Einzellauf.
- `tools/replay/mechanical_invariants.mjs:200-253` – checkRecord, checkEvents und checkChat sind vorhanden und werden bereits von replay und modern genutzt.
- `/home/user/Claude-AI-RPG-Game/01_ARBEITSWEISE_GPT_CODEX.md (Abnahmestrategie)` – Batch und Modern bleiben in Release verpflichtend, bis eine ausdrücklich geprüfte Ersatzgrundlage vorliegt.

**Messung.** Node v22.23.5, 4 Kerne, Last 0,03–0,2.
- Invarianten-Replay des ganzen Batch-Korpus: 2.235 von 2.235 Fällen grün, 109 s (ein Lauf).
- Mutationsprobe auf 425 Fällen aus drei Läufen (invariant_mutation.mjs). Erkannt wurden:
  - doppelte coin.changed-Buchung 19 von 19
  - falscher Geldbetrag 19 von 19
  - Transaktion ohne Buchung 16 von 16
  - entferntes quest.status 19 von 19
- Nicht oder nur teilweise erkannt:
  - komplett geleerte Records 0 von 425
  - entferntes time.advanced 0 von 148
  - entfernte Orts- oder Szenenereignisse 54 von 174
- Kontrolle mit unveränderten Records: 0 von 425 Fehlalarmen.
- Goldvergleich: 29 von 440 Fällen weichen ab, überwiegend als gewollte Folge von .296.

**Vorarbeiten.** 12_GEGENREVIEW_INTEGRATION hat auf .296 Folgendes gemessen:
- Batch: 110 von 2.235 Fällen offen (95 mechanisch, 41 der ersten 50 Abweichungen in guild.boards), 1.304,6 s.
- Modern: 219 von 298 offen, davon 212 nur wegen Prompt-Prüfsummen.
- Gesamtdauer 1.889,5 s; A2: intakter und wiederhergestellter Ablauf sind gleich.
Meine Messung bestätigt das und ergänzt den Gegenbeweis: Dieselben Fälle sind invariantengrün.
Der Kanon-Satz „Historische Replays schützen weiterhin gültige Mechaniken“ stimmt für die Invarianten. Für den exakten Vergleich stimmt er nicht: Dieser schützt vor allem den Bytestand einer Referenz. Die Kanonregel aus 01_ARBEITSWEISE verlangt eine ausdrücklich geprüfte Ersatzgrundlage. Diese Messung liefert ihren Kern; die Entscheidung liegt beim Nutzer.

**Varianten.**

- **A** (optimieren): Status quo und Abnahme automatisieren: Abweichungen diagnostisch oder mechanisch klassifizieren, Regeln statt Einzelfingerabdrücke verwenden. Das senkt die Handarbeit, aber jede Mechanikänderung erzwingt weiter einen Rebase, und die Altkorpora müssen weiter gepflegt werden.
- **B** (vereinfachen): Invarianten-Replay wird Release-Gate: replayRun, foldCheck und checkEvents über Batch und Modern. Dazu kommen drei Lebendigkeitsinvarianten für die gemessenen Lücken: (1) Ein Record ist nicht leer, wenn das Original Ereignisse hatte. (2) Die Zeit schreitet fort, wenn das Original Zeit verbrauchte. (3) Ein Ortswechsel im Original führt auch im Replay zu einem Szenen- oder Ortsereignis. Der exakte Diff zur letzten Referenz bleibt als nicht blockierender, klassifizierter Bericht bestehen. Prompt-Prüfsummen von Modern fallen aus dem Gate. Ein Rebase ist nur noch freiwillig.
- **C** (Alternative): B und zusätzlich ein kleiner neuer exakter Korpus aus aktuellen V4-C/Ruleset-2-Aufnahmen ab .294 (Bühnenspieler), nur für Kernabläufe. Die Altkorpora laufen dann nur noch als Invarianten.
- **D** (unverändert): Die Korpora ganz streichen und nur Einheits- und Domänentests behalten. Damit ginge der einzige realistische Mehrzug-Durchlauf verloren.

**Empfehlung des Bereichs (Variante B).** Variante B als ausdrücklich geprüfte Ersatzgrundlage im Sinn der Kanonregel umsetzen. Schritte:
1. Den Prototyp (invariant_replay.mjs) nach tools/replay übernehmen.
2. Die drei Lebendigkeitsinvarianten ergänzen und mit der Mutationsprobe nachweisen, dass sie die gemessenen Lücken schließen.
3. Den exakten Diff als Bericht mit Klassifikation behalten, nicht als Gate.
Danach entfallen Rebase-Pflicht, Abnahmelisten und Prompt-Fingerabdrücke als Release-Hürde. Variante C ist später sinnvoll, sobald aktuelle Aufnahmen vorliegen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | 0 | + | ++ | ++ | M | mittel |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: replay.mjs:44-46 (IGNORED nur ms/version) bestätigt. git log im Worktree: 61 von 344 Commits seit 02.12. berühren tests/replay/reference (batch.json.gz 9, accepted.json 44, modern_accepted.json 47). accepted.json gelesen: cases 0, rules 0, reference_sha 2d6d393d. reference/README.md: Rebases .289 (704), .290 (162), .292 (38/144) jeweils mit 0 offenen Fällen. invariant_replay.mjs selbst für b16-rogue-sale und b18-mage erneut ausgeführt: 115/115 Fälle, 0 Verletzungen (reproduziert). mut_out.json und coarse_out.json eingesehen. Dokumente: 01_ARBEITSWEISE:88, 03_REPLAYS.md (Vier-Ebenen-Modell), README.md Schritt 6, 06_GPT_FEEDBACK G5, 09_PHASE_I_B, 10_PHASE_II_A, 11, 12_PILOTPLAN_II_B, 03_AKTUELLER_PROJEKTSTAND.

*Korrekturen:* (1) Release-Pflicht: stimmt, aber nur „bei großen Produktänderungen“ (01_ARBEITSWEISE:88). Seit II-A (10_PHASE_II_A „Was bedeutet grün?“) sind die drei strengen Sollvergleiche aus current und quick herausgenommen und laufen nur noch in history/replay/release/deep. Die tägliche Last, auf die sich das „Sechstel der Commits“ bezieht, ist damit schon weitgehend entfernt; die 61 Commits liegen überwiegend vor II-A und enthalten oft auch Produktänderungen. (2) „Auf A0 rot“ ist der dokumentierte Sollzustand: A0 ist kein Release, II-A hält fest, dass die drei offenen Vergleiche die Release-Abnahme sperren. (3) Die „abgekürzte Abnahme“ ist eine veraltete Notiz in accepted.json aus der Zeit .287–.289. Die folgenden Rebases .289/.290/.292 waren vollständig mit 0 offenen Fällen. (4) Der Vorschlag ist nicht neu: 03_REPLAYS sieht vier Ebenen vor (Vollvergleich Batch/Modern als Ebene 3 nur noch Deep), README Schritt 6 und GPT-G5 verschieben die Release/Deep-Entscheidung bis zu einer geprüften Ersatzgrundlage. Als Kriterium gilt dort „Gezielt injizierte Fehler werden mindestens gleich gut erkannt“. Als Ersatz sind neue Referenzkampagnen (Ebene 1) und eine Pflichtliste kritischer Regressionen (Ebene 2) geplant, nicht Invarianten über die Altkorpora. (5) Die eigene Mutationsprobe zeigt, dass Variante B dieses beschlossene Kriterium heute verfehlt: geleerte Records 0/425, entferntes time.advanced 0/148, Orts-/Szenenereignisse 54/174. Der exakte Vergleich erkennt alle davon. Die drei Lebendigkeitsinvarianten sind unbewiesen. In b17-mage verschieben sich quest.created 14→50 und quest.status 11→36, ohne dass die Invarianten das beurteilen können. Dass die Abweichungen „vor allem gewollt“ sind, ist nur für 18 von 29 Erstabweichungen belegt.

*Begründung der Prüfpriorität:* Reine Entwicklungs- und Release-Kosten ohne Wirkung auf das Spiel. Die Tagesbelastung ist durch II-A schon reduziert, und der Entscheidungsweg (Schritt 6, Ebenenmodell) ist bereits angelegt.

*Prüfhinweis zur Empfehlung:* Das Invarianten-Replay ist ein nützlicher schneller Zusatzcheck (109 s, 0 Fehlalarme) und eine gute Eingabe für die bereits geplante Entscheidung nach README Schritt 6. Als alleiniges Release-Gate taugt es erst, wenn die gemessenen Erkennungslücken nachweislich geschlossen sind. Bis dahin der beschlossenen Linie folgen: Ebene 1+2 aufbauen, Vollvergleich dann nach Deep, exakter Diff als Bericht. Die Entscheidung liegt beim Nutzer.


## F-02

**Das Kompatibilitätsfenster ab .132 und die Ruleset-1-Korpora erzeugen bei jeder Vertragsänderung neuen Altcode im Produkt**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie altlast · Konfidenz des Bereichs mittel

**Problem.** Das Produkt setzt Kampagnen ab .132 fort, über 166 Builds hinweg, und das in einer Pre-Beta, deren Kanon buildübergreifende Spielstände ausdrücklich nicht verspricht. Jede Vertragsänderung bekommt deshalb einen Altzweig. Beispiel .294: Mit plan-c1.0 kamen im selben Commit legacyMap und oldQuest für plan-c0-Records sowie ein Altzweig in resolvePlace dazu.
Ruleset 1 lehnt das Gate im Produkt ab. Trotzdem enthält src 215 Ruleset-Vergleiche und 235 rulesetOf-Aufrufe. rulesetOf fällt standardmäßig auf Ruleset 1 zurück. Die Ruleset-1-Zweige werden daher nur über Tests und Replays erreicht:
- Der Batch-Korpus läuft auf Ruleset 1 und ist älter als .130.
- Der Game-Harness erzwingt Ruleset 1.
- 74 Testdateien nutzen nur Legacy-Content.
50 von 162 Fixture-Aufnahmen würden im Produkt abgelehnt.

**Belege.**

- `src/v4/runtime.js:103, 109` – FLAGLESS_SINCE '4.3.0-c.6.6.130' und CONTRACT_SINCE '4.3.0-c.6.6.132' sind zwei getrennte Fenstergrenzen.
- `src/v4/runtime.js:118-125` – campaignSupport lehnt runtime ≠ v4, path ≠ c, ruleset ≠ 2 (:120), private_quests sowie Builds vor .130 bzw. .132 ab.
- `src/v4/planner.js:93` – PLANNER_VERSION = 'plan-c1.0-atlas', eingeführt mit Commit 5ccc0436 (.294, 15.12.).
- `src/v4/runtime.js:1437-1442` – legacyMap und oldQuest erkennen plan-c0-Records. Jede Kampagne von .132 bis .293 hat solche Records.
- `src/v4/world.js:227-276` – resolvePlace verzweigt über legacyMap und Ruleset 1. Eingefügt mit 5ccc0436 („Rücksicht auf historische Zugplanung“).
- `src/content.js:105-107` – LEGACY_RULESET = 1; rulesetOf fällt ohne meta.ruleset auf 1 zurück.
- `grep src (gemessen)` – 215 Ruleset-Vergleiche (commands.js 63, world.js 55) und 235 rulesetOf-Aufrufe.
- `tests/helpers.js:28-37` – loadContent erzwingt Ruleset 1 und legacy_world.json für historische Läufe.
- `../werkzeuge/F-legacy-tests/fixture_versions.mjs (gemessen)` – 162 Aufnahmen: 135 v4/c/r2, 6 v3/r1, 10 v4/-/r1, 11 v4/c/r1. 39 davon wurden vor .132 gestartet. 50 Aufnahmen (12,8 MB) würden von campaignSupport abgelehnt.
- `../werkzeuge/F-legacy-tests/corpus_meta.mjs (gemessen)` – Der Batch-Korpus wurde auf .120–.125 mit Ruleset 1 gestartet. Modern stammt aus .232–.251.

**Messung.** Zählungen per grep und Fixture-Analyse über campaign.started. Ob die Ruleset-1-Zweige ausschließlich über Tests erreicht werden, ist aus dem Gate abgeleitet, nicht zur Laufzeit gemessen.

**Vorarbeiten.** Der Pre-Beta-Kanon (keine buildübergreifenden Saves) stützt eine Verengung. Kanon §0 („gemeinsam genutzte Funktionen nicht als vermeintlichen Legacy-Code entfernen“) betrifft gemeinsame Funktionen, nicht alternative Zweige für abgelehnte Konfigurationen. Diese Grenze muss beim Rückbau beachtet werden.

**Varianten.**

- **A** (optimieren): Fenster beibehalten und Altzweige nur mit Ablaufbuild markieren. Das bleibt Dauerarbeit.
- **B** (vereinfachen): Eine einzige Protokoll-Epoche (PROTOCOL_EPOCH) ersetzt FLAGLESS_SINCE und CONTRACT_SINCE. Bei einem Vertragswechsel wird die Epoche angehoben, statt einen Altzweig zu schreiben (jetzt zum Beispiel auf .294). Danach werden die Zweige für Ruleset 1, plan-c0 und Pfad A schrittweise entfernt. Die Altkorpora laufen über Adapter in tools/ als Invarianten-Replay (F-01) oder werden durch aktuelle Aufnahmen ersetzt.
- **C** (Alternative): Nur Ruleset 1 aus dem Produkt entfernen und das Fenster lassen.
- **D** (unverändert): Nichts ändern.

**Empfehlung des Bereichs (Variante B).** Zuerst die Epochenkonstante einführen und auf den aktuellen Vertragsstand setzen. Das ist klein und sofort wirksam, denn künftige Vertragsänderungen brauchen dann keinen Altzweig mehr. Danach die Ruleset-1- und plan-c0-Zweige je Datei entfernen. Den Anfang machen world.js und commands.js mit zusammen 118 Vergleichen. Voraussetzung ist die Nutzerentscheidung zu F-01 und zu den Altkorpora.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | + | + | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: runtime.js:103/109/112-125; planner.js:93 PLANNER_VERSION 'plan-c1.0-atlas'. git show 5ccc0436 (.294) fügt legacyMap in runtime.js und resolvePlace/applyWorld ein, bestätigt. content.js:105-107. fixture_versions.mjs erneut ausgeführt, identisch: 162 Aufnahmen; 135 v4/c/r2, 6 v3/r1, 10 v4/-/r1, 11 v4/c/r1; 39 vor .132; 50 würden abgelehnt (12,8 MB). Eigene Prüfung der 10 Batch-Läufe (tests/replay/corpus): campaign.started runtime v4, path c, ruleset 2, Builds .120-.125 mit f_progression/f_balance/starter_aoe, alle mit plan-c0.1-Records. replay.mjs:101 lädt den Produktinhalt.

*Korrekturen:* 1) 'Der Batch-Korpus läuft auf Ruleset 1' ist falsch. Er ist V4-C/Ruleset 2 (vor .130, mit F-Flags). Ruleset-1-Zweige erreichen nur Tests (88 Dateien nur loadContent) und die 27 R1-Fixture-Aufnahmen, nicht die Gold-Referenzen. Das senkt das Risiko eines R1-Rückbaus. 2) Die plan-c0-Zweige (legacyMap runtime.js:1437) sind dagegen im verbindlichen Batch-Replay aktiv, weil Antwortfälle auf dem gespeicherten plan-c0.1-Spielerrecord laufen (replay.mjs:1-5). 'Die Epochenkonstante ist sofort wirksam, künftige Vertragsänderungen brauchen keinen Altzweig mehr' ist deshalb überzogen. Solange alte Korpora ausgabegleich bleiben müssen, erzwingt das Replay weiter Altzweige oder abgenommene Abweichungen. Die Wirkung entsteht erst zusammen mit der Korpusentscheidung, die F-02 immerhin als Voraussetzung nennt. 3) Die Zählungen schwanken je Regex (215 gegenüber eigenen ca. 202 Vergleichen).

*Begründung der Prüfpriorität:* Bester Leitbefund des TECH-03-Pakets. Der Mechanismus ist belegt: .294 hat zum Vertragswechsel sofort neuen Kompatibilitätscode erzeugt. Seit .287 kamen netto 39 rulesetOf-Zeilen hinzu (+68/−29), meist neue '>= 2'-Wächter. Die Pre-Beta-Regel in 01 sagt ausdrücklich 'keine zusätzlichen Schichten allein dafür'. Nutzen nur für die Entwicklung. Forschung F maß keinen Laufzeitnutzen.

*Prüfhinweis zur Empfehlung:* Epoche nur bei echter Inkompatibilität anheben. Jedes Anheben lehnt laufende Kampagnen ab, was einen Naturtest unterbrechen kann, wenn mitten im Lauf ein Hotfix installiert wird. Die Epoche erst zusammen mit der Entscheidung zu Batch- und Modern-Korpus einführen. Nutzerentscheidung vorab, da sie TECH-03 und ENT-353 berührt.


## F-03

**V3 und Pfad A sind im Produkt abgeschaltet, aber Einstellungen, README, rund 700 Zeilen Code und 432 Tests halten sie scheinbar am Leben**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** Neue Kampagnen sind immer V4-C, und alte V3- oder A-Kampagnen lehnt das Gate ab. Trotzdem gibt es weiterhin:
- eine UI-Auswahl „V3 (fact report in the reply)“ und einen Planner-Schalter mit der Beschreibung „Off: the historical V4-A path“; beide wirken nicht
- die Einstellungen boardVariable (wird nirgends gelesen) und wordSwaps (nur V3)
- einen README-Satz „Runtime V3 bleibt wählbar“
- Standardwerte 'v3' in ensureCampaign und startCampaign
- 24 Deklarationen nur für V3 oder Pfad A (406 Zeilen), dazu etwa 226 Zeilen V3-Schlüssel in reportToEvents und etwa 32 Zeilen Interpreterzweig
- 37 Testdateien mit 432 Tests auf dem V3-Harness Game sowie das Profil legacy
Der gemeinsame Kern ist dagegen echt und muss bleiben: engine.js playerTurn, delta.js reportToEvents und die interpret.js-Hilfsfunktionen des Planners.

**Belege.**

- `index.js:260-268` – newRuntime() gibt immer 'v4' zurück, newPlanner() immer true.
- `index.js:883-887, 948-949` – Die UI bietet eine V3-Option und einen Planner-Schalter für V4-A an und bindet beide an Einstellungen, die keine Wirkung mehr haben.
- `index.js:953, 964, 682` – boardVariable wird gebunden, aber in src nirgends gelesen. wordSwaps wird nur im V3-Pfad genutzt (parseSwaps).
- `README.md:25` – „Runtime V3 bleibt wählbar; ihre historischen Testrun-Fixtures laufen im Profil test:legacy.“
- `src/v4/runtime.js:914, 1172-1173` – Ohne V4 delegieren beide an host.js prepareGeneration bzw. processReply.
- `src/v4/runtime.js:1038-1068` – Interpreterzweig für Pfad A; in Produktion nicht erreichbar.
- `src/host.js:280, src/engine.js:60` – ensureCampaign und startCampaign haben den Standardwert runtime 'v3'.
- `../werkzeuge/F-legacy-tests/reach.mjs (gemessen)` – Nach Kappen der V3- und A-Kanten sind 24 Deklarationen mit 406 Zeilen nur für V3 oder A erreichbar: host.js 192; in engine.js narratorReply, trackerDrift, combatSpeech und foldChat 77; interpret.js 40; runtime interpretMessage 25; display.turnPanel 40; index requestReport 26; util.swapWords 10.
- `src/v4/runtime.js:1035; src/v4/world.js:988-994; src/engine.js:106` – Gemeinsamer Kern: Die IR-Route 'v3' ruft playerTurn auf, und applyWorld gibt 14 Delta-Arten an reportToEvents weiter.
- `tests/helpers.js:57-60` – Game startet Kampagnen ohne runtime, also V3, und nutzt narratorReply. Betroffen sind 37 Dateien mit 432 test()-Aufrufen und 8.676 Zeilen.

**Messung.** Erreichbarkeit auf Funktionsebene mit acorn (reach.mjs), Wurzeln aus der Modulinitialisierung und den dynamisch geladenen Bühnenmodulen. Profil legacy: 12 Dateien mit 1.815 Zeilen; testrun_v2 9/9 und v9 4/4 bestehen.

**Vorarbeiten.** Kanon §0 warnt davor, gemeinsame Funktionen als Legacy zu entfernen. Die Messung grenzt den gemeinsamen Kern ab: engine.js ist zu 94 % in Produktion erreichbar, delta.js zu 100 %, interpret.js zu 87 %.

**Varianten.**

- **A** (optimieren): Nur UI und README bereinigen: V3-Option und Planner-Schalter entfernen, boardVariable und wordSwaps streichen, Standardwerte auf 'v4' setzen.
- **B** (vereinfachen): A und zusätzlich die Host-Funktionen für V3 und Pfad A entfernen (host.js prepareGeneration und processReply im V3-Teil, requestReport, narratorReply, Interpreterzweig, V3-Schlüssel in reportToEvents). Den Game-Harness auf V4-C/Ruleset 2 umstellen oder seine Aussagen in Domänentests portieren und das Profil legacy zurückziehen. engine.js playerTurn, delta.js und die interpret-Hilfsfunktionen bleiben.
- **C** (Alternative): Zusätzlich engine.js und delta.js in V4 einschmelzen. Das wäre ein großer Umbau mit hohem Risiko.
- **D** (unverändert): Nichts ändern.

**Empfehlung des Bereichs (Variante B).** A sofort umsetzen, denn das ist eine reine Ehrlichkeitskorrektur der Oberfläche. B danach in einem Paket zusammen mit F-02 erledigen. Die 432 V3-Tests nicht blind löschen: Jede Datei auf ihre noch gültige Aussage prüfen und diese in eine Domänensuite übernehmen (F-05).

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | + | 0 | + | + | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: index.js:258-268 (newRuntime 'v4', newPlanner true; Kommentar Z. 259 'their UI goes with package E'); 883-886 V3-Option; 887 Planner-Schalter; 948-964 Bindungen. boardVariable nur in DEFAULTS (49) und bind (953), kein Leser in src. wordSwaps: parseSwaps index.js:682, genutzt nur in host.js:561/567; V4 bewusst nicht (runtime.js:1201). README.md:25 'Runtime V3 bleibt wählbar' ist falsch. runtime.js:1038-1069 Interpreterzweig. host.js:280 und engine.js:60 mit Standard 'v3'. Gemeinsamer Kern: playerTurn bei runtime.js:587 (c:true) und 1036 (Steuerzüge); reportToEvents bei world.js:991 mit 13 Schlüsseln. Die V3-only-Schlüssel in reportToEvents (time 312-321, location/place 323-370, concealed 558ff, believe 683ff, items 754ff, quests 785/849/857ff, coin 796ff, check 1010ff) sind nur über engine.js:1269 (narratorReply) erreichbar. Rund 226 Zeilen sind plausibel. v3only.json (24 Deklarationen, 406 Z.) durchgesehen.

*Korrekturen:* Kleinigkeiten: 39 statt 37 Dateien mit new Game(. interpret.js wird zusätzlich von catalog.js:23 und runtime.js:50 (narrowConsent) genutzt, das stützt die Kernabgrenzung. Variante A ist keine neue Idee, sondern im Code bereits als offenes 'package E' angekündigt (index.js:259). TESTKONSOLIDIERUNG/02 nennt den gezielten Abbau von legacyPlanner/unpinned (settings.js:13, campaignPath).

*Begründung der Prüfpriorität:* Liefert die genaue Grenze zwischen gemeinsamem Kern und echtem Altzweig: playerTurn, reportToEvents und die interpret-Helfer bleiben. Die V3-Schlüssel liegen innerhalb von reportToEvents, das sieht eine Erreichbarkeitsanalyse auf Funktionsebene nicht. Variante A ist winzig und beseitigt Einstellungen, die der Nutzer sieht, die aber nichts bewirken.

*Prüfhinweis zur Empfehlung:* A (UI und README) jederzeit mit dem nächsten Hostpaket. B nur mit F-02 und nach Nutzerentscheidung. Die V3-Schlüssel in reportToEvents gezielt herausschneiden, nicht die Funktion.


## F-04

**applyWorld ist ein Monolith mit 5.436 Zeilen und 63 gemeinsam genutzten Sammlungen und wächst trotz Arbeitsregel weiter**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: ja · Kategorie komplexitaet · Konfidenz des Bereichs hoch

**Problem.** applyWorld macht 92 % von world.js aus. Die Funktion enthält 167 verschachtelte Funktionen, die über 29 let-Variablen und 63 gemeinsam genutzte Sammlungen miteinander gekoppelt sind. Seit .179 ist sie um 76 % gewachsen, allein zwischen .281 und .290 um 1.079 Zeilen. Die Arbeitsregel V9 aus dem Audit hat das Wachstum nicht begrenzt; das Audit zählte damals 16 veränderliche Variablen und 36 Sammlungen. Jede Erweiterung der Weltanwendung erfordert, den ganzen Zustandsraum zu verstehen. Für Agenten bedeutet das große Kontextausschnitte.

**Belege.**

- `src/v4/world.js:394-5829` – applyWorld mit 5.436 Zeilen, 167 inneren Funktionen, 29 let, 63 gemeinsamen Sammlungen, 42 case-Labels und 1.670 Zeilen direkter Anweisungen.
- `../werkzeuge/F-legacy-tests/aw_size.cjs (gemessen, git show)` – applyWorld wuchs von 3.091 Zeilen (.179) über 3.346 (.200), 3.700 (.230), 3.813 (.270), 4.340 (.281) und 5.419 (.290) auf 5.436 (.298). Die Datei wuchs von 267 KB auf 493 KB.
- `/home/user/Claude-AI-RPG-Game/recherche/ARCHITEKTUR_AUDIT_10B_FABLE.md:450` – Die Arbeitsregel V9 sollte das Wachstum begrenzen; sie ist ohne Prüfung wirkungslos geblieben.
- `../werkzeuge/F-legacy-tests/file_metrics.json` – world.js hat 147 Zeilen über 200 Zeichen und 32 % Kommentaranteil, davon die Hälfte historiengeführt. Zum Vergleich commands.js: HANDLERS 1.783 Zeilen, längste Zeile 1.551 Zeichen (:2870).
- `../werkzeuge/F-legacy-tests/fn_meta.json` – Deklarationen über 150 Zeilen umfassen 19.110 von 61.872 Zeilen (31 %); der Median aller Deklarationen liegt bei 5 Zeilen.

**Messung.** Funktionsgrenzen mit dem acorn-AST bestimmt, historische Stände per git show.

**Vorarbeiten.** Das Audit von .179 hat dasselbe Problem kleiner beschrieben. Die damals vereinbarte Regel ohne mechanische Prüfung hat nicht gewirkt. Das spricht für einen Ratchet-Test statt einer weiteren Regel.

**Varianten.**

- **A** (optimieren): Ein Ratchet-Test, der Zeilen, let-Variablen und gemeinsame Sammlungen von applyWorld nicht mehr wachsen lässt. Dazu eine schrittweise Auslagerung je Domäne (Handel und Angebote, Quests, Orte) in eigene Module mit explizitem Kontextobjekt. Beginnen mit dem größten in sich geschlossenen Block.
- **B** (vereinfachen): Großumbau zu einer Pipeline aus registrierten Delta-Handlern in einem Zug.
- **C** (Alternative): Nur den Ratchet-Test einführen, ohne Auslagerung.
- **D** (unverändert): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Den Ratchet-Test sofort einführen (klein). Danach jede inhaltliche Änderung an world.js mit dem Auslagern des berührten Blocks verbinden. Die Reihenfolge der Blöcke legt der Bereich Welt/Extraktion fest.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | + | 0 | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: Mit acorn exakt reproduziert: world.js:394-5829 = 5.436 Z., 167 Helfer auf oberster Ebene, 29 let, 62 Sammlungen (Befund: 63), 1.670 Zeilen direkter Anweisungen, ein Switch mit 40 case-Gruppen (Befund: 42 Labels). aw_size.cjs mit git show an .179/.230/.281/.290 erneut ausgeführt: 3.091 / 3.700 / 4.340 / 5.419 Z., Datei 267 KB auf 488 KB (.290), heute 505 KB. 148 Zeilen über 200 Zeichen. ARCHITEKTUR_AUDIT_10B_FABLE.md:448-452 (V9).

*Korrekturen:* V9 war keine reine Wachstumsgrenze. Sie verlangte, den Handelsblock 'beim nächsten größeren Handelsauftrag' auszulagern, und das ist mit Handel .291 unterblieben. V9 war eine Audit-Empfehlung, im Register steht sie unter TECH-03 als 'zurückgestellt'. Kommentaranteil nach Zeilen rund 22 % (1.282 Zeilen); 32 % gilt vermutlich nach Zeichen. Dublette von B-04.

*Begründung der Prüfpriorität:* Ein Wartbarkeitsproblem ohne direkte Spielerwirkung. Das Wachstum ist hauptsächlich neuer Inhalt (Atlas, Reise, Handel), nicht Struktur. Der wirksame Hebel ist der Rückbau von Validatoren (ENT-410), nicht das Verschieben.

*Prüfhinweis zur Empfehlung:* Verhältnismäßig: Ratchet-Test (klein, optional) plus Auslagern des berührten Blocks bei inhaltlicher Arbeit, wie ENT-318 verlangt. Der Ratchet darf Löschungen nicht behindern und sollte nur Wachstum begrenzen.


## F-05

**Der Testbestand ist nach Build-Historie organisiert und spricht drei abgelöste Modellverträge; Produktumbauten ziehen Dutzende Testdateien mit**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket T (Tests/Release)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie test · Konfidenz des Bereichs hoch

**Problem.** 77 % der aktuellen Testdateien sind nach Builds, Patches oder Nutzertests benannt, nicht nach Domänen. Die Szenariotests schreiben gescriptete Modellantworten in alten Vertragsformen. Chat4 übersetzt diese Antworten bei jedem Aufruf über einen Adapterstapel von etwa 1.220 Zeilen in die aktuellen Verträge. 68 % der Dateien hängen an solchen Gerüsten. Folgen:
- Ein Produktumbau verursacht große Testarbeit. Der Quest-Umbau .296 änderte src um +1.813/−1.807 Zeilen, Tests und Werkzeuge aber um +1.717/−4.083 Zeilen in 98 Dateien.
- Für einen neuen Test muss man drei historische Vertragsformen kennen.
- Wo eine Regel geprüft wird, ist schwer zu finden.
Gegenbeispiel: quest_families prüft registrierbare Bausteine direkt und braucht dafür 0,8 s.

**Belege.**

- `tests/ (gemessen, Klassifikation per Dateiname)` – 446 von 580 current-Dateien sind nach Build, Patch oder Nutzertest benannt. current umfasst 105.748 Zeilen, Median 144 Zeilen pro Datei.
- `tests/v4/harness.js:8-12, 34, 57, 67, 78, 84, 145` – Chat4 übersetzt jede gescriptete Antwort über financePlan, contractValue, financeAnswer und toJsonLines/linesModel und lädt quest_fixture für den entfernten Brettgenerator.
- `tools/gold/convert.mjs, tools/gold/legacy_economy.mjs, tools/replay/contract_f.mjs, tools/extract_adapter.mjs, tools/replay/contract_c.mjs, tools/replay/contract_board_slot.mjs` – Adapterstapel mit zusammen 1.220 Zeilen (430, 349, 202, 174, 55, 10); dazu tests/v4/adapted mit 131 Zeilen.
- `../werkzeuge/F-legacy-tests (grep über Importe)` – 395 von 580 Dateien (68 %) nutzen Adapter, Chat4 oder dessen Bibliotheken, Legacy-Content oder Game. patch8_lib allein wird von 198 Dateien genutzt.
- `git diff --stat 674e53d4~1..a77d744c` – Quest-Umbau .296: in src 32 Dateien; in tests und tools 98 Dateien, davon 85 Testdateien geändert, 3 hinzugefügt und 7 gelöscht.
- `tests/v4/quest_families.test.js:129-184` – Ein Registrierungstest mit etwa 55 Zeilen ohne Harness; 20/20 Tests in 0,82 s.
- `Vergleich 375a9c03 (02.12) mit HEAD` – Tests wuchsen von 438 auf 640 Dateien und von 81.291 auf 113.104 Zeilen; src im selben Zeitraum von 50.100 auf 74.968 Zeilen.

**Messung.** Datei- und Importklassifikation per Skript, git-Diffstat. Doppelte Testtitel: nur 3 von 4.846, die Duplikation ist also gering.

**Vorarbeiten.** Keine frühere Messung zur Gerüstabhängigkeit gefunden.

**Varianten.**

- **A** (optimieren): Domänensuiten nach dem Vorbild quest_families mit Buildern für die aktuellen Vertragsformen (Plan, Extraktion, Finanzen). Regel „port-on-touch“: Wer eine Historientestdatei ändert, überführt ihre gültige Aussage in die Domänensuite und löscht die alte Datei. Neue Tests entstehen nur noch in der aktuellen Vertragssprache. Den Chat4-Adapterstapel beim nächsten Vertragswechsel ersetzen statt erweitern.
- **B** (vereinfachen): Großmigration aller 580 Dateien in einem Zug.
- **C** (Alternative): Nur umbenennen und umordnen, ohne die Vertragssprache zu ändern.
- **D** (unverändert): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Variante A umsetzen. Zuerst je einen Builder für den aktuellen Plan- und den Extraktionsvertrag schreiben, damit neue Tests ohne Adapter auskommen. Dann bei jeder Berührung portieren. Das Profil quick nach und nach aus Domänensuiten zusammensetzen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | + | + | ++ | + | M | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Adaptergrößen selbst gezählt: 430+349+202+174+55+10 = 1.220 Zeilen. harness.js:1-12 importiert contract_c, contract_f, extract_adapter, adapted/runtime und quest_fixture. 640 *.test.js-Dateien, eigene grobe Namensklassifikation ≈69 % mit Build-/Patch-/Nutzertestmarke (bestätigt die Größenordnung). git diff 674e53d4~1..a77d744c: src 32 Dateien +1.813/−1.807, tests+tools 98 Dateien +1.717/−4.083. Aufgeteilt: ohne Phase I-B 94 Dateien +1.528/−3.667, I-B allein (a77d744c) 45 Dateien +221/−448. Commit f413061b: „restliche historische Tests klassifiziert; Schutzprüfungen portiert, obsolete entfernt“.

*Korrekturen:* Der große Testdiff beim Quest-Umbau ist überwiegend gewolltes Löschen von Tests eines entfernten Features (Brettgenerator) plus die bewusste Bereinigung Phase I-B (−448). Er belegt also nicht in erster Linie Mehrarbeit durch die Build-Benennung. Die empfohlene Regel „port-on-touch mit Löschen der alten Datei“ und das schrittweise Zusammensetzen von quick aus Domänensuiten sind eine schleichende Migration alter Tests. Die verbietet der Auftrag; II-A/I-B halten ausdrücklich fest, dass alte Eingabeformate nicht umgeschrieben werden.

*Begründung der Prüfpriorität:* Betrifft nur die Entwicklungsökonomie. Der zukunftsgerichtete Teil (Builder für aktuelle Verträge, neue Tests in aktueller Vertragssprache und mit Domänennamen) ist billig und sinnvoll, der Rest fällt unter das Migrationsverbot.

*Prüfhinweis zur Empfehlung:* Nur die vorwärtsgerichtete Regel übernehmen: neue Tests ohne Chat4-Adapter über Builder für Plan-, Extraktions- und Finanzvertrag, benannt nach Domäne. Keine Portierung oder Löschung bestehender Historientests und kein Umbau des quick-Profils ohne gesonderten Auftrag.


## F-06

**Die Hälfte des Kommentartexts ist Build- und Review-Historie statt Regelbegründung**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: ja · Kategorie tokens · Konfidenz des Bereichs hoch

**Problem.** Kommentare machen 24 % der src-Bytes aus. 50 % der Kommentarzeichen stehen in Blöcken, die mit einer Build-, Patch- oder Review-Markierung beginnen, zum Beispiel „.281 (Fable review .279 V1): plan-c0.3 …“. Viele dieser Blöcke enthalten trotzdem echte Regelbegründungen, aber vermischt mit Herkunftsangaben. Das kostet Agenten Kontext (grob 167.000 Token nur für historiengeführte Kommentare) und erschwert das Lesen. Mit Spieler-Token hat das nichts zu tun.

**Belege.**

- `../werkzeuge/F-legacy-tests/comments_per_file.json (gemessen)` – 1,33 MB Kommentar (24,2 % der src-Bytes). 2.400 von 5.998 Blöcken mit 668 KB (50,1 % der Kommentarzeichen) beginnen mit einer Markierung; 61 % enthalten irgendwo eine.
- `src/v4/planner.js:50-63` – Kommentarblöcke der Form „.281 (Fable review .279 V1): plan-c0.3 – rule 8b …“ und „.282 K9 (S2, GPT-282-01, ENT-381): plan-c0.4 …“.
- `src/v4/world.js` – 32 % Kommentaranteil, davon die Hälfte historiengeführt.

**Messung.** comments.mjs klassifiziert Kommentarblöcke nach führender Markierung. Token grob als Bytes/4 geschätzt.

**Varianten.**

- **A** (optimieren): Kommentarregel: Ein Kommentar erklärt Regel und Grund; die Herkunft gehört in git und in die Doku. Bereinigung bei Berührung, optional ein mechanischer Durchgang durch die fünf größten Dateien, der Markierungen kürzt und Begründungen behält.
- **B** (vereinfachen): Sofortige Großbereinigung aller Dateien.
- **C** (Alternative): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Die Regel in 01_ARBEITSWEISE aufnehmen und bei Berührung anwenden. Keine Begründungen löschen, nur die Herkunftsmarkierungen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | + | 0 | + | + | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Eigenes Skript (verify/V6-buehne-tests-prozess/comments.py): Kommentaranteil 24,2 % der src-JS-Bytes (1,31 MB) exakt bestätigt. Historiengeführter Anteil je nach Markerdefinition 31 % (meine engere Regex) bis 50 % (Regex des Prüfers inkl. Fix/P\d/E\d usw.). planner.js:50-64 gelesen: lange Herkunftsketten („.281 Etappe 12 Teil D … Note extended in .281 Gegenreview 2 Nr. 19 …“).

*Korrekturen:* Die 50 % hängen an einer breiten Markerdefinition; mit engerer Definition sind es rund ein Drittel, die Aussage bleibt in der Größenordnung richtig. Ergänzend: Solche Kommentare enthalten teils veraltete Fakten, die Agenten irreführen können, z. B. planner.js:61-62 („1 left, 3 cp for them“, abgeschaffte Kupferwährung; „smoked eel“). Das wiegt schwerer als der reine Tokenanteil.

*Begründung der Prüfpriorität:* Kein Spielereffekt, aber reale Kontextkosten und Irreführungsrisiko für die KI-gestützte Weiterentwicklung. Die Regel kostet bei Berührung nahezu nichts.

*Prüfhinweis zur Empfehlung:* Variante A als Arbeitsregel ist angemessen. ENT-Kennungen als Verweis auf Kanonentscheidungen dürfen bleiben, Build- und Review-Erzählungen und veraltete Beispielwerte gehören in git und Doku. Keine Großbereinigung.


## F-07

**Ein paarlauf-freier Toter-Code-Rest ist klein, aber billig zu entfernen**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: ja · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** 84 Deklarationen mit 395 Zeilen sind im Produkt nicht erreichbar; 79 davon (365 Zeilen) sind auch ungetestet. 35 Exporte werden nirgends verwendet, 5 Skripte in tools/st_live haben keinen Verweis. Das ist ausdrücklich kein großes Problem, nur Rauschen.

**Belege.**

- `src/movement.js:194, 297, 318, 321` – openWay, namesPlace, realizedBy und boundMark werden nirgends verwendet.
- `src/domain.js:545, 589; src/living.js:58; src/action_input.js:63` – isV4, awayElsewhere, livingAt und sameActionInput werden nirgends verwendet.
- `src/v4/commands.js:3681; src/scene_handles.js:111; src/settlement.js:225; src/engine.js:1471` – boardOf, sceneHandles, businessOf und foldChat(eventLists) sind tot.
- `../werkzeuge/F-legacy-tests/deadfns.json (gemessen)` – 84 Deklarationen mit 395 Zeilen sind unerreichbar, davon 79 mit 365 Zeilen ungetestet (zum Beispiel CATALOG_HEADS 47 Zeilen, cullPopulation 18, strictProblems 16).
- `tools/st_live` – 5 von 71 Skripten ohne Verweis: stage_atelier, stage_atlas, stage_counter, stage_film, stage_presence.

**Messung.** graph.mjs und reach.mjs; einzelne Funde per grep gegengeprüft. Der Zähler für Testbezüge über Namensraum-Importe ist nur eine Näherung.

**Varianten.**

- **A** (optimieren): Einmal entfernen und reach.mjs als optionales Prüfwerkzeug in tools/ ablegen.
- **B** (vereinfachen): Zusätzlich eine CI-Prüfung auf tote Exporte einführen.
- **C** (Alternative): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Im Rahmen von F-03 in einem Durchgang entfernen. Keine eigene CI-Prüfung, weil der Nutzen zu klein ist.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | + | S | niedrig |

**Prüfung (V5-altlasten).** Geprüft: Je genau ein Treffer in src (nur die Deklaration), keiner in tests oder tools: openWay, namesPlace, realizedBy, boundMark (src/v4/movement.js), isV4, awayElsewhere (src/v4/domain.js), livingAt (src/v4/living.js), sameActionInput (src/action_input.js), boardOf (src/v4/commands.js), sceneHandles (src/v4/scene_handles.js), businessOf (src/v4/settlement.js), foldChat (src/engine.js:1471).

*Korrekturen:* Pfadangaben falsch: src/movement.js, domain.js, living.js, scene_handles.js und settlement.js liegen unter src/v4/. Die fünf tools/st_live/stage_*.mjs sind CLI-Einstiegsskripte für manuelle Browserprüfungen. TESTKONSOLIDIERUNG/02 zitiert tools/st_live/stage_atelier.mjs:97 als genutztes Werkzeug. 'Ohne Verweis' heißt hier nicht tot.

*Begründung der Prüfpriorität:* Rauschen ohne Wirkung, wie der Befund selbst sagt.

*Prüfhinweis zur Empfehlung:* Tote Funktionen beim nächsten passenden Paket mitnehmen (ENT-353). Die st_live-Skripte nicht ohne Rückfrage löschen. Kein CI-Check.


## F-08

**Ablehnungslogik ist über freie Strings in vielen Schichten verteilt; HUD-Sonderfälle und die V4-zu-V3-Delegation prüfen doppelt**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie verantwortung · Konfidenz des Bereichs mittel

**Problem.** Ablehnungen entstehen an Hunderten Stellen mit freien Strings: 186-mal status:'refused', 252 reject()-Aufrufe, 190 Zeilen „NOT X —“ und 70 Grundschlüssel. Die Sichtbarkeit regelt eine separate Tabelle mit 40 Einträgen. Zwei Beispiele für Stapelung:
- runtime.js weist HUD-Auswahlen (trade.accept, guild.register, Modus) schon vor dem eigentlichen Befehl mit eigenen Sonderregeln ab.
- world.js gibt Deltas an reportToEvents weiter, das erneut prüft. Dessen Ablehnungen werden pauschal als 'world_rule' neu verpackt, wodurch der eigentliche Grund verloren geht.

**Belege.**

- `grep src (gemessen)` – status:'refused' 186-mal (commands.js 145, growth.js 19); reject() 252-mal (world.js 163, delta.js 84); 190 Zeilen „NOT X —“ (commands.js 123); 22 actionRefused, 39 CLARIFY.
- `src/rejection_visibility.js` – 75 Zeilen, 40 Einträge für 70 verschiedene Grundschlüssel.
- `src/v4/runtime.js:966-986` – Sonderablehnungen für HUD-Auswahlen vor der Befehlsausführung.
- `src/v4/world.js:988-994` – v3() ruft reportToEvents auf und verpackt dessen Ablehnungen als reject(d, 'world_rule', x.reason).
- `src/agency.js, src/firewall.js, src/validate.js, src/finance_evidence.js` – Schutzmodule mit 511, 448, 613 und 753 Zeilen.

**Messung.** Nur Zählungen. Ob einzelne Prüfungen wirklich redundant sind, habe ich nicht vollständig geprüft; das gehört zu den Fachbereichen.

**Varianten.**

- **A** (optimieren): Ein einheitlicher Ablehnungstyp {code, data} und eine Tabelle für Text und Sichtbarkeit statt freier Strings. HUD-Sonderfälle an einer Stelle in der Befehlsvalidierung bündeln. Bei der Delegation an reportToEvents den Grundcode durchreichen statt 'world_rule'.
- **B** (vereinfachen): Die Schutzmodule zu einem Regelwerk zusammenlegen (großer Umbau).
- **C** (Alternative): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Variante A schrittweise umsetzen, beginnend mit commands.js als größter Quelle. Die Detailbewertung, welche Prüfungen entfallen können, gehört in die Bereiche Handel/HUD und Welt/Extraktion.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | + | + | M | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: grep: reject( 252 (world.js 163, delta.js 84) bestätigt. status:'refused' 172 statt 186 (commands.js 145, growth.js 19). world.js:988-994: v3() verpackt reportToEvents-Ablehnungen als reject(d,'world_rule',x.reason). Dateipfade geprüft: rejection_visibility.js, firewall.js, agency.js und finance_evidence.js liegen unter src/v4/, nicht unter src/.

*Korrekturen:* Zahl status:'refused' 172 statt 186; Pfade sind src/v4/…. Bei der V3-Delegation geht der Grund nicht verloren: x.reason wird als Begründungstext mitgegeben, nur der Code fällt auf 'world_rule' zusammen. Der Befund ist nach eigener Angabe eine reine Zählung ohne nachgewiesene redundante Prüfung oder Fehlwirkung. Die einzige belegte Lücke (unklassifizierte Gründe fallen auf P) behandelt G-02 gezielter.

*Begründung der Prüfpriorität:* Querschnittsrefactoring ohne belegten Defekt oder Spielernutzen; die eigentliche Lücke deckt G-02 Teil 1 ab.

*Prüfhinweis zur Empfehlung:* Ein einheitlicher Ablehnungstyp über 400+ Stellen ist ein großer Umbau. Stattdessen G-02 Teil 1 umsetzen; eine Vereinheitlichung höchstens dort mitnehmen, wo Code ohnehin entfernt wird.


## F-09

**Kein Paketschritt: Die Installation kopiert einen Ordner mit 160 MB samt Tests, Werkzeugen und Ausgaben**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket T (Tests/Release)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie sonstiges · Konfidenz des Bereichs hoch

**Problem.** Die README empfiehlt, den ganzen Ordner avereth-engine zu kopieren. Zur Laufzeit werden aber nur manifest.json, index.js, style.css, src/ und content/ gebraucht. Mitkopiert werden tests (50 MB), tools (3,0 MB), p0_out (1,3 MB, von 11 Dateien als Testdatenquelle gelesen) und docs. Ob src nicht doch aus tests oder tools importiert, prüft nichts.

**Belege.**

- `README.md:17` – Installation durch Kopieren des ganzen Ordners avereth-engine.
- `manifest.json; index.js:225-227` – Laufzeit braucht nur index.js (dazu style.css und src/); content/ wird per fetch geladen.
- `du (gemessen)` – Ordner 160 MB: tests 50 MB (tests/v4 29 MB, davon 17 MB Fixtures), tools 3,0 MB, p0_out 1,3 MB, docs 640 KB, src 105 MB (davon 98 MB Assets, JS 5,2 MB).

**Messung.** du und grep.

**Varianten.**

- **A** (optimieren): Ein Pack-Skript (tools/pack.mjs), das nur die Laufzeitdateien kopiert, plus ein Test, der sicherstellt, dass src und index.js nichts aus tests/, tools/ oder p0_out importieren.
- **B** (vereinfachen): Tests und Werkzeuge in ein eigenes Repo auslagern.
- **C** (Alternative): Nichts ändern.

**Empfehlung des Bereichs (Variante A).** Variante A umsetzen und die README entsprechend anpassen. Die 98 MB Assets sind ein Thema für den UI-Bereich.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: README.md:17 (ganzen Ordner kopieren) bestätigt. du: tests 50M, tools 3,0M, p0_out 1,3M, docs 640K, src 105M. grep: src und index.js importieren nichts aus tests/, tools/ oder p0_out. recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip (vom Projektstand als Installationspaket verlinkt) geprüft: 602 Dateien, src 547, content 15, schemas 11, tools 7, docs 6, kein tests/, kein p0_out. INSTALLATION.md:4 lässt den Ordner aus diesem Paket kopieren.

*Korrekturen:* Für den Spieler gibt es bereits ein kuratiertes Paket ohne Tests (ST-Zip mit 602 Dateien, rund 110 MB, fast nur Assets in src). Die Aussage „Die Installation kopiert 160 MB samt Tests“ gilt nur für die Entwickler-README, nicht für den dokumentierten Installationsweg. Ein Importverstoß aus tests/tools existiert nicht.

*Begründung der Prüfpriorität:* Kein Nutzerproblem; ein Pack-Skript würde nur die vorhandene manuelle Paketierung reproduzierbar machen.

*Prüfhinweis zur Empfehlung:* Höchstens die README-Zeile auf das ST-Paket verweisen lassen. Ein zusätzlicher Importwächter-Test ist ohne beobachteten Verstoß eine weitere Schutzschicht ohne Nutzen.

