# Avereth .281 – unabhängiger GPT-Diffreview Etappe 4 (Evidenz, Party und Kampfauswahl)

**01.12.2026 · Ausgang `cab883da74008ddeb503528320aca549ef9fe36e` · Etappe 4 `a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8` · punktueller Quellabgleich am ursprünglichen Etappe-9-Commit `091d9cf94bb053e8b0a508eb63deaf8589338933`.**

[Etappendiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/cab883da74008ddeb503528320aca549ef9fe36e...a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8) · [Etappenprotokoll am ursprünglichen Etappe-4-Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a98e8fcc7d5725eb922f9c7bae3b1532be7e44e8/avereth-engine/docs/BUILD_281_ETAPPEN.md) · [Gesamtauftrag](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) · [GPT-Diffreview .280](AVERETH_280_GPT_DIFFREVIEW.md) · [GPT Etappe 1](AVERETH_281_GPT_ETAPPE_01_DIFFREVIEW.md) · [GPT Etappe 2](AVERETH_281_GPT_ETAPPE_02_DIFFREVIEW.md) · [GPT Etappe 3](AVERETH_281_GPT_ETAPPE_03_DIFFREVIEW.md).

## 0. Unabhängigkeit und Ergebnis

Claudes interner Gegenreview 1–9 und dessen Korrekturdiff wurden nicht gelesen. Reviewbasis: ursprünglicher Etappendiff (23 Dateien, ein Commit), Etappenprotokoll, zentrale Produktpfade, tatsächliche neue Regressionstests und Nutzerentscheidungen ENT-130/131, 305–309, 312, 314/315. Zusätzlich isolierte JavaScript-Funktionsproben am exakten Quelltext von Etappe 4: für shareOf/invitationShare direkt extrahierter Funktionsblock; für pcNameRecipients/spokeBeforeLeaving die originalen Moduldefinitionen aus knowledge.js, util.js, narration_evidence.js und SPEECH_TAG aus finance_evidence.js in isoliertem JS, Importbindungen explizit übergeben, unbenutzte sceneHandle/findQuote als bei Aufruf werfende Stubs, minimale synthetische Szene mit Alaric, Maren und Doran (facts leer, keine Party, alle anwesend und aware). Kein eigener kompletter Checkout (Git-Netzzugriff des lokalen Containers fehlgeschlagen), keine vollständige Node-Suite, keine echte ST-/Browserprobe, keine Provideranfragen. Isolierte Funktionen sind nicht gleich einer vollständigen Runtime-/Fold-Reproduktion. Kein Produktwrite, keine Registeränderung, kein neuer Beschluss, kein neuer Auftrag und keine Freigabe.

**Ergebnis:** Architektur beibehalten. Gemeinsame Namensempfängerlogik, explizite Ziel-/Bandbindung, Führung je Begleiter, beleggebundene Entwurfsrevision, gemeinsame Anteilseinordnung und typisierte Wache/Unterstand sind richtige Richtungen. Vier autoritätsrelevante Restbefunde (E4-01–04), auf Funktionsebene reproduziert, ein zusätzlicher statischer Schutz-/Spielflussfall E4-05 und ein kleiner Beobachtungspunkt E4-W1. Noch keine endgültige Aussage zum späteren korrigierten .281-Endprodukt. Erst nach unabhängigen Etappen 1–9 mit internem Review abgleichen.

Zum Übernahmestand: main vor diesem Bericht `d859885fa9bc569425233dded2810416d69fa672`, aktiver Entwicklungsbranch experiment/211-openrouter-helper-single-runner bei `1f8f09d65542ffb37893896ee37ae769b8abd387` (Etappe 10). Tatsächliche ENGINE_VERSION und Revision in content/narrator/Avereth_Narrator_Contract_v4.txt jeweils 4.3.0-c.6.6.280 (Versionsanhebung geplant Etappe 14). Technisch abgenommen laut Dokumentation .280 `502b4c76`, letzter persönlicher Test User22 .277 `cd5a9536`, letzter ausdrücklich freigegebener Teststand .276 `d2a4ba58`; tatsächliche lokale Installation unbekannt. 01/03 und Roadmap gelesen, für diese Etappe einschlägige Kanon-/Registerstellen sowie Indizes geprüft; Gesamtregister (181 Ideen/368 Entscheidungen) und historische Dokumente nicht in vollständiger semantischer Tiefe neu auditiert. Der ursprüngliche .281-Auftrag ist durch die Übergabe beauftragt, nicht mehr nur vorbereitet.

## 1. Besitzstand und Abnahmegrenze

| Thema | Ergebnis am ursprünglichen Etappe-4-Stand |
|---|---|
| GPT-280-03 | pcNameRecipients gemeinsam; direkte leise Anrede und verborgenes PC-Feld, legitimes offenes Mithören und konkrete ältere Dokumente bleiben geschützt; E4-01/02 |
| GPT-280-04 | Vollständiges oder verkürztes Zitat einer negativen Aussage legitimiert nicht mehr die gegenteilige positive Aussage; E4-03 |
| GPT-280-05 | expected_band über validateActionSelection, geplanten Runtime-Pfad, pcActionOf/trigger und singlePcAction bis zum Trockenlauf vor Buchung; areaAim verhindert den Rückfall von explizitem Ziel auf altes Band; E4-05 gezielt prüfen |
| GPT-280-06 | Je Option taktische Führung statt every; leadBooked fordert exakte Request-ID, Ausgangspräfix, letzte Nutzernachricht, Ereignis mit source.decision lead und übereinstimmenden Fold; tatsächlicher Composer-DOM-/Hostfall noch offen |
| GPT-280-07/W3 | shareOf zentral für invite/offer/accept/terms; mehrere Treffer statt erster Treffer und lokale Odds-Ausnahme statt ganzer Klausel; 50:50 nach abgelehntem 60:40 korrekt; E4-04/W1 |
| Fable V1 | activity.watch/shelter typisiert; Planner cmd-1.10/plan-c0.3, PULSE prüft tatsächlich gehaltenes Schutzgear der anwesenden Gruppe, Wache nur beim wait und mit watch:true; keine neue Wach-/Rastregel |
| Fable W1 | zweite party.js evidenceOf bewusst nicht pauschal zusammengeführt, liegt nicht auf 03/04-Pfad |

Berichtet von Opus (nicht von GPT erneut ausgeführt): r281_evidence (3), r281_combat_choice (5), r281_share_watch (5) rot auf 502b4c76/grün auf Kandidat, Schutzlauf 35 Dateien 441/441. Tests im Diff tatsächlich gelesen: u.a. direkte/verborgene Vorstellung, Leser/Negation, positive Paraphrase, Band-/Zielwahl mit früher handelndem Gegner einschließlich laufendem Kampf und Phase, zwei Begleiter mit unterschiedlicher Führungsabrede, Request-/Präfix-/Fold-Prüfung, Mischquote, typisierte Wache/Schutz und Handlerpfad. Die Quellproben des Composers sind keine DOM-Abnahme. Kein Bedarf, die ganze Suite jetzt pro Etappe erneut auszuführen.

## 2. Unabhängige Restbefunde

### GPT-281-E4-01 – Flüstern mit nicht aufgelöstem Empfänger wird öffentlich [hoch, Funktionsprobe]

knowledge.js:217–269 (pcSaysName), 282–305 (pcNameRecipients), 529–541 (pcNameSourceCheck). speechTo kehrt bei einem Pronomen (him/her/them/you) vor Setzen von quiet zurück. Bei fehlender eindeutiger Zuordnung steht dadurch spoken:true, quiet:false und hearers:alle legitimen Anwesenden. Isoliert mit zwei NPCs:

| Spielertext | recipients | hearers |
|---|---|---|
| I whisper to Maren that my name is Alaric. | Maren | Maren |
| I whisper to her that my name is Alaric. | [] | Maren, Doran |
| I whisper to Maren that my name is Alaric, Doran. | Maren, Doran | Maren, Doran |

Der dritte Satz illustriert zusätzliche Vereinigung benannter Empfänger und Vokative auch bei gerichteter leiser Anrede, nicht zwingend dieselbe natürliche Interpretation. Hauptbefund ist die zweite Zeile: Der Extractor darf die falsche Person als Empfänger melden und pcNameSourceCheck akzeptiert deren Quelle, wenn noch kein Wissen besteht. Kein End-to-End-Leak im persönlichen Spieltest nachgewiesen. Hörbarkeit unabhängig von aufgelöster Identität behandeln: keine öffentliche Freigabe aus nicht aufgelöster leiser Anrede; adressiertes legitimes leises und normales öffentliches Sprechen, verborgener PC, legitime neu hinzutretende Personen schützen. Keine neue Sprachwortliste. ENT-314, NPC-/PLAN-Wissensquellen.

### GPT-281-E4-02 – Neu geschriebenes Dokument ist nicht an die Lesehandlung gebunden [hoch, Funktionsprobe]

knowledge.js:282–305, 329–332, 440–477. pcNameRecipients ruft readsDocument mit doc=null auf; dann sind label=null und where ist das erste READING-Verb. READING enthält auch looks, takes, turns usw. Ohne Schriftstückbezug genügt daher eine beliebige Lese-/Blick-/Greifhandlung eines legitim anwesenden NPC. Isoliert, Spielerinput "*I write Alaric on a scrap of paper.*":

| Prosa | hearers tatsächlich |
|---|---|
| Maren reads the scrap and nods. | Maren (legitim) |
| Maren looks at Doran. | Maren (falsch) |
| Doran reads the menu. | Doran (falsch) |
| Doran takes his sword. | Doran (falsch) |
| Maren pockets the scrap without reading it. | [] (legitim) |

Zusätzlich nur Maren anwesend, "*I write Alaric in my private notebook.*", Prosa "Maren does not read it.": recipients und hearers jeweils Maren. Dies ist die bereits im Etappenprotokoll erwähnte Ein-Person-Vereinfachung, nicht neu entdeckt; der explizite Gegenbeleg macht die Auswirkung sichtbar. Eine neue Schriftquelle muss kein persistenter Inventargegenstand werden, aber Empfänger und tatsächlich passende Schrift/Weitergabe müssen verbunden sein. Gewöhnliches Ausfüllen eines vorgelegten Formulars, dokumentierte Registrierung, direktes Zeigen, verneinte Übergabe/Lesen und fremde Schrift schützen. ENT-314; keine neue generelle Dokumentenarchitektur oder mehr Modellaufrufe.

### GPT-281-E4-03 – Zitat und gleiche Polarität erlauben sachfremden Thread [hoch, Funktionsprobe]

knowledge.js:490–521, world.js bestehender spokeBeforeLeaving-Aufruf im Thread-Autoritätskonflikt. Bei vorhandenem verbatim gilt holds && samePolarity; die inhaltliche Überlappungsprüfung bleibt nur im Pfad ohne said. Isoliert mit Doran als Sprecher, in derselben Antwort nach der Aussage gegangen:

| Zitat | gemeldete Aussage | spokeBeforeLeaving |
|---|---|---|
| I will not join tomorrow | Doran will join Alaric tomorrow (said verkürzt: join tomorrow) | false, ursprüngliche Gegenprobe behoben |
| The weather is fine | Doran will guide Alaric through level two | true, falsch |
| I will guide you through level one | Doran will guide Alaric through level two | true, falsch |
| Count me in tomorrow | Doran agrees to come along | true, legitime Paraphrase |

Nur die isolierte Autoritätsfunktion selbst ausgeführt, nicht die vollständige thread.set-/Fold-Buchung. Sprecher und Chronologie allein ersetzen den Bezug zum Inhalt und zu konkreter Ebene/Ziel. Schutz ausschließlich am privilegierten Konfliktpfad; nicht sämtliche freien Threads semantisch validieren, keine Wortlisten-/Repair-/Providerkaskade. Gute paraphrasierende Aussagen nicht grundlos abweisen. ENT-309/314.

### GPT-281-E4-04 – Kurzquote kann ausdrücklich genannte Vergütungsbedingung abschneiden [hoch, Funktionsprobe]

party.js:119–135 (invitationShare/ordinaryEqualSplit), v4/runtime.js ursprüngliche Party-Rekrutierung und Sequenz (462–466, 591–593), v4/party_actions.js:183–189. Ein beauftragter Planner kann die korrekte Teilquote nennen und trotzdem das gesamte Angebot falsch abgrenzen. shareOf() erkennt beide Quoten im Volltext, invitationShare() priorisiert nur die Quote. Isolierte Gegenproben mit exakt extrahierten Originalfunktionen:

- quote: "Fifty-fifty and we team up"; message: "Fifty-fifty and we team up, but I want 60% of the loot." → shareOf(message) = {odd:"60%",equal:true,half:true}, invitationShare = {equal:true}.
- quote: "50:50 and we team up"; message: "60:40? No. 50:50 and we team up" → {equal:true}, legitim.
- quote/message "Fifty-fifty and we team up" → {equal:true}, legitim.

ordinaryEqualSplit prüft bei entsprechendem Zitat die Ausschlusswörter (loot etc.) ebenfalls nur in own, dem kurzen Zitat; bei gewöhnlicher Einladung eines ersten Begleiters kann der Runtime-Pfad daher proposal=null und partyControl kein odd erhalten. Keine bereits nachgewiesene falsche Auszahlung behaupten; nächster gezielter Handler-/Fold-Test mit unverändertem Volltext, verkürzter Quote, ausdrücklicher noch geltender Bedingung; gleicher und anderer Anteil zugleich = Gespräch, nicht Gleichteilung. Revidierter explizit abgelehnter Vorschlag und neuer Gegenvorschlag weiter zulässig. Keine globale Ablehnung bei jeder früher erwähnten Prozentzahl, keine Prozentvergütungsarchitektur. ENT-305/315, Party-Regel Kanon.

### GPT-281-E4-05 – Gewähltes Band bleibt von einem zufälligen Ankerziel abhängig [mittel, statische Schutzprobe]

combat.js attackAction:461ff., resolveAttack:515, 571–576, singlePcAction:1445–1454, orderedPhase:1492–1508; ui/model/area_aim.js. Die neue Bindung verhindert das falsche Trefferband, aber das nominelle targetId bleibt Voraussetzung. Wenn der bei Bandwahl nur als Routinganker verwendete Gegner vor Alarics Zug stirbt, flieht oder das Band wechselt, kann ein Angriff abgelehnt werden, obwohl ein anderer legaler Gegner im ausdrücklich gewählten Band verbleibt. Das ist zunächst konservative Refusal, keine nachgewiesene falsche Buchung. Test mit zwei Gegnern im gleichen Band, einer verlässt es vor PC, der zweite bleibt erreichbar, plus entsprechender Fall explizites Gegnerziel. Prüfen, ob bestehende Bandsemantik ohne neue Geometrie, ohne Zielersatz einer ausdrücklichen Gegnerwahl und ohne Kosten-/Initiativeänderung umgesetzt werden kann; wenn das eine zusätzliche Designentscheidung verlangt, beim Nutzer belassen. Kein Blocker allein aufgrund dieses möglichen Falles. ENT-308, ENT-307 weiterhin später.

## 3. Beobachtung / noch nicht ausgeführte Abnahme

**E4-W1:** shareOf("A quarter of an hour and we split the pay") ergibt isoliert odd:"A quarter of" statt null (Zeitspanne und Anteil im selben Satz). Störung einer legitimen Einladung möglich, keine falsche mechanische Auszahlung. Auch 60.5% wird als 5% erkannt, bleibt aber unbuchbar. Nur mit E4-04 bei tatsächlich allgemeiner Ursache berücksichtigen, nicht separate Mini-Fix-Runde oder neue Parserliste. Die protokollierte likely-Variante bleibt bekannt.

- Zwei gemischte Begleiter: tatsächlichen Composer im ST-Host mit Entwurf, kostenloser Anweisung, danach regulärem Send und Änderung/Swipe/Regenerate im selben Build prüfen. leadBooked-Funktionsproben im Commit sind sinnvoll; kein neuer Defekt aus nicht ausgeführtem Hosttest ableiten.
- V1: falsche Typwerte, fehlendes Feld, falsche/abwesende Halter, sleep/rest mit watch:true (wird bewusst ignoriert), Natur-/Quartierschutz und echte Wache im neuen Build prüfen. Typisierte Felder verbessern die Architektur, garantieren keine perfekte natürliche Interpretation. Kommandofeld nicht durch zweite Wortliste absichern; keine Migrationspflicht. Keine neue PULSE-/Wach-/Balanceentscheidung.
- Punktueller Vergleich mit dem ursprünglichen Etappe-9-Stand vor internem Review: die Funktionsblöcke pcSaysName/pcNameRecipients, readsDocument/spokeBeforeLeaving und shareOf/invitationShare sind bytegleich; tactic_ask.js und pulse.js ebenfalls unverändert. Spätere Änderungen außerhalb dieser Blöcke nicht als vollständig geprüft ausgeben. Keine Aussagen zu den internen Korrekturen.

## 4. Restzuordnung und Freigabegrenze

E4-01/02/03 hängen an einem gemeinsamen Quellen-/Autoritätsmodell (ENT-309/314) und sollen später mit C-1/C-2, Kontext und Ankern kohärent sein; kein Vorgriff auf deren Implementierung. E4-04 gemeinsamer Parteianteilspfad, mit Etappe 5 bzw. 3 nur dort koordinieren, wo echte Vertrags-/Besitzautorität berührt ist. E4-05/W1 nicht als neue Balance- oder Geometrieentscheidung behandeln. Keine Wiederöffnung alter Fable-Komfortfragen, keine zusätzliche Produktimplementierung aus diesem Review. Nach unabhängiger Etappe 9 Abgleich mit internem Review, tatsächlichem korrigierten Endcode und den jeweiligen Gegenproben; nur verbleibende bestätigte Ursachen in einen gemeinsamen Restauftrag übernehmen. Kein uneingeschränktes GO für .281, natürliche Providerabnahme oder User23.

