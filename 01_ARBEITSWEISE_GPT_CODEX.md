# Avereth Engine – dauerhafte Arbeitsweise und Freigaben

[Kopierbare Startnachricht für neue GPT-Chats](README.md#einstieg-eines-neuen-gpt-chats) · [Meilensteinstand](03_AKTUELLER_PROJEKTSTAND.md) · [Verbindlicher Produktkanon](02_DESIGN_KANON.md) · [Branchstruktur](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) · [Abnahmestrategie](#abnahmestrategie)

## GPT-Kurzeinstieg – Pflichtlektüre bei Chatwechsel

**Ziel:** Arbeitsfähigkeit mit wenig Kontext, nicht erneute Projektanalyse. Beim normalen Einstieg nur diesen Abschnitt (bis zur nächsten Überschrift) und [03](03_AKTUELLER_PROJEKTSTAND.md) lesen. Rest von 01 erst aufgabenbezogen. Alle Regeln unten gelten weiterhin; die Kurzfassung hebt nichts auf.

- Avereth ist ein frei spielbares Progression-Fantasy-RPG als SillyTavern-Erweiterung. Nutzer entscheidet Spielgefühl, Kanon, Prioritäten, Budget und Freigaben. GPT prüft unabhängig; Claude/Codex bearbeiten ausdrücklich erteilte Aufträge.
- Engine verantwortet Mechanik, Schutzfolgen, dauerhaften Event-/Fold-Zustand und Weltgedächtnis. Narrator gestaltet gewöhnliche Szenen frei; wiederbesuchbare Orte, NPCs und relevante Folgen bleiben erhalten, keine mechanische Micro-Geografie. UI ergänzt Freitext. [Kanon ENT-409/410](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis).
- GitHub live: HEAD von main und den in 03 genannten aktiven Arbeitsbranches prüfen; jüngste Änderungen seit Snapshot anhand Commitüberschriften/Dateipfaden einordnen, nur relevante neue Berichte öffnen. Versions- und Vertragsdateien bei Produktänderung/Review gezielt prüfen. Statische Prüfung, fremde Testberichte, eigene Tests sowie technische Abnahme, GPT-GO, persönliche Freigabe und lokale Installation getrennt halten.
- Jüngste ausdrückliche Nutzerentscheidungen gehen älteren Vorschlägen vor. Nur tatsächlich zugängliche relevante jüngste Gespräche/Uploads heranziehen; keine globale Chat- oder Run-Inventur. Unbekannte lokale Stände, ungepushte Arbeit und laufende Prozesse nicht erraten.
- Natürliches Spiel, Spielerhoheit, NPC-Autonomie, Kontinuität, korrekter Save/Revision und wenige unnötige Aufrufe/Züge haben Vorrang. Kein Patch für jeden seltenen fortsetzbaren Erzählfehler. Vor Beta keine buildübergreifende Save-Migration.
- Keine eigenmächtige Produktimplementierung, Kanonänderung, Branchoperation, Providerkosten oder persönliche ST-Änderung. Vor jedem Schreibzugriff HEAD prüfen und fremde Änderungen bewahren. Keine konkurrierenden Produktwrites.
- **[Pre-Beta](#spielstände-vor-der-beta--verbindlich-seit-30112026)** bis zur ausdrücklichen Beta-Entscheidung. Desktop, keine Mobil- oder Altstandspflicht. Laufende Kampagnen innerhalb der Version schützen. [Testauswahl](#abnahmestrategie) ohne doppelte Läufe beachten.
- **Bei konkretem Auftrag** die einschlägigen Abschnitte nachlesen: [Usertests](#persönliche-usertests--verbindlicher-ablauf), [Modelle](#modelle-und-prüfaufwand-arbeitsstandard-nach-276), [Abnahme](#abnahmestrategie), [Anschlusscheck](#anschlusscheck) bei Mechanikänderungen, [Register](#ideen-und-entscheidungsregister). Bei Claude-Aufträgen Modell, Denktiefe, Ultracode, Schnellmodus und ggf. Sitzung separat nennen. Originalarchive/Reviews nicht doppelt zählen.
- Kanon 02, Registerquelle `ideenregister/register.json`, Etappenindex 06, Forschungs-/Runindex und Roadmap 07 sind **Nachschlagewerke**, keine Pflichtlektüre beim Einstieg. Nur betroffene Abschnitte/Einträge öffnen; bei großen Dateien gezielt Zeilenbereiche/Suche statt Vollabruf. Erzeugte Registeransichten nicht zusätzlich vollständig lesen. Historische Etappen nicht erneut planen.
- Übergabe standardmäßig in wenigen Absätzen oder maximal etwa 10 Stichpunkten: aktuelle Basis und aktive Arbeit, jüngste Entscheidungen, offene Freigaben und Unbekannte. Keine Wiederholung von 01/03, kein allgemeines Audit. Bei bereits beigefügtem Folgeauftrag nach nötiger Kurzübernahme direkt daran arbeiten.

## Verantwortung und Entscheidung

- **Spieler/Nutzer:** bestimmt Spielgefühl, Prioritäten, Kanon und endgültige Produktfreigaben. Persönliche ST-Tests und Feedback sind maßgeblich.
- **Codex:** zuständig für beauftragte technische und fachliche Analysen, Architekturuntersuchungen, Implementierungen, Tests und unabhängige Gegenreviews von GPT-Befunden; belegt Ergebnisse an Originaldaten. Bei umfangreicher Entwicklung kann Codex lokal oder in einer verfügbaren Cloud-Umgebung arbeiten.
- **ChatGPT/GPT:** unabhängige Fach-, Code- und Run-Gegenreviews; Ergebnisse als **selbst geprüft** oder **aus Implementiererbericht** unterscheiden.
- **Engine/LLM:** Die seit 08.12.2026 beschlossene Entwicklungsrichtung trennt mechanische Autorität (Engine, Narrator schildert Details) von gewöhnlichen Szenen (Narrator, Engine als dauerhaftes Weltgedächtnis und Wiederaufruf). Die auf .289 erprobte Planner-/Extractor-Architektur ist seit der [Nutzerfreigabe vom 14.12.2026](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md#7-ausdrückliche-nutzerfreigabe--14122026) neuer Entwicklungsstandard; die reguläre Linie wurde am 14.12.2026 auf ausdrückliche Nutzerentscheidung per Fast-Forward auf den freigegebenen .289-Abschlusskandidaten `d53ae656` gebracht. Die technische Replay-Konsolidierung bleibt eine eigene Abnahme. Wichtig sind **Spielspaß, Spielerhoheit, korrekter Save, HUD, Revidierbarkeit und schnelle Wiederherstellung der Spielbarkeit** – nicht die Zahl abgewiesener Deltas. [Architekturentscheidung](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) · ENT-409/410.

**Aktive Werkzeuge:** GPT bleibt unabhängiger Gegenprüfer. Codex und Claude übernehmen ausdrücklich beauftragte Analysen, Fachpläne, Implementierungen und Gegenreviews; während der befristeten Claude-Nutzung ist Opus auch das Hauptarbeitsmodell für Produktaufträge (.269/.270, UI .271–.276). Keine eigenmächtige Produktimplementierung, kein Produktmerge, keine unbeschlossene Kanonänderung. Claude/Codex dürfen beauftragte Forschungsberichte und Dokumentationspflege auf `main` veröffentlichen. Historische Berichte sind Fachquellen, keine aktuellen Aufträge.

**Ein Dokumentationscommit, Modelltest oder positiver Review ist kein automatischer Produktmerge.** Nutzer entscheidet vor allgemeiner Übernahme. Keine unaufgeforderte Kampf-/Ökonomie-Neubalance und keine Sondervalidatoren ohne belegte allgemeine Ursache.

## Spielerhoheit im Review und bei der Implementierung

GPT und Codex beurteilen zuerst, welche Folgen eine Handlung tatsächlich bucht. Bei Geld, Besitz, Handel, Kampf, verbindlichen Abreden und dauerhaften Charakterentscheidungen prüfen sie die konkrete Autorisierung und den Zustand nach Speicherung. Für die gewöhnliche Durchführung einer bereits gewählten Reise bewerten sie den zusammenhängenden Spielverlauf: Hat Alaric den gemeinten Ort erreicht, hat die Erzählung seine ausdrücklich genannte Grenze respektiert, und stimmen Dungeonabschnitt und Begegnung?

Bei Reibung zuerst widersprüchliche Modellanweisungen, Ortsidentität und tatsächliche Zugangshindernisse prüfen. Eine gelegentliche erzählerische Überschreitung kann der Spieler per Swipe korrigieren. Sie rechtfertigt für sich keine neue Wortliste, keinen zusätzlichen Bewegungsvalidator und keine weitere Bestätigungs- oder Repairrunde. [Verbindliche Gewichtung im Design-Kanon](02_DESIGN_KANON.md#1-spielerfahrung-und-prioritätensystem)

**Neuausrichtung ab 08.12.2026:** Keine weiteren allgemeinen Reisearchitektur-A/B-Langläufe oder automatischen Review-/Korrekturkaskaden. Für die Planung gilt die neue Kanonentscheidung ENT-409/410: gewöhnliche Szenendetails und Micro-Orte brauchen keine mechanische Belegkette; tatsächliche Schutzfolgen bleiben streng. Bei der späteren Abnahme zuerst spielbare Folgehandlung und Wiederherstellung nach Modellfehler (Reswipe/zusätzlicher Zug), Rückkehr zu etablierten Orten und NPCs sowie Save/Revision prüfen. Fachlich aufgehobene technische Restriktionen dürfen nach ausdrücklicher Entscheidung aus Tests entfernt/ersetzt werden, nicht die fachlichen Schutzfälle. Konkrete Abnahmeschwellen und Begrenzung der Korrekturrunden werden im neuen Fachplan vor Umsetzung festgelegt. Keine Freigabe neuer Providerkosten oder Produktarbeit durch diese Dokumentation.

**Deterministische UI-Aktionen und LLM-Fehlertoleranz (Nutzerpräzisierung 17.12.2026):** UI-Reisen, UI-Handel, UI-Kampf, Ausrüstung und Questaktionen werden durch die Engine korrekt und deterministisch verarbeitet; korrekte Ablehnung unzulässiger Aktionen zählt als korrekte Verarbeitung. 100 % ist die technische Anforderung, keine Behauptung fehlerfreier Software. LLM-Fehlertoleranz gilt für Sprachinterpretation, Erzählung und gewöhnliche Weltinformationen, nicht für mechanische Autorität, Besitz, Gold oder Save-Integrität. HUD und Freitext sollen dieselben mechanischen Handler nutzen; nachgelagerte Narration darf gebuchte Ergebnisse nicht verfälschen. Bei natürlichem Freitext ist über 90 %, möglichst 95 % unmittelbare korrekte Erkennung ein Ziel für die Fachplanung, kein pauschal gemessener Freigabewert. Bei Unklarheit sichtbare sichere Rückfalllösung statt zusätzlicher Wortlisten.

## Branches – ab dieser Etappe verbindlich

1. **`main` nur für Dokumentation und Mess-/Testindizes.** Einträge bei Etappenabschluss bündeln; konkrete Runs dürfen ihren Originalordner bekommen, ohne dass `03`, `06` oder `recherche/README` jedes Mal geändert werden.
2. **`experiment/211-scene-continuity`: feste Referenz vor den beiden folgenden Änderungen.** Nicht für neue Implementierungen bewegen.
3. **`experiment/211-openrouter-helper-single-runner`: reguläre fortlaufende Entwicklungslinie (A0).** Seit dem Fast-Forward am 14.12.2026 ist dies wieder die reguläre Produktbasis. Auf [Lebendige Welt .295](recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md) folgte am 16.12. die [Questarchitektur .296](recherche/AVERETH_QUESTFORSCHUNG/12_GEGENREVIEW_INTEGRATION.md) und darauf [Questfamilien .297](recherche/AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) mit [Testmodernisierung II-A](recherche/AVERETH_TESTKONSOLIDIERUNG/10_PHASE_II_A.md). `experiment/287-architecture-simplification` bleibt als abgeschlossene Referenz erhalten. Folgefixes direkt auf dem jeweils beauftragten Branch committen und pushen; keine neuen Branches für Einzeluntersuchungen. Vor jedem Versuch HEAD notieren, bei Bedarf einzelne Vergleichscommits/Tags markieren.
4. **Historische Branches:** Archivierung als Tag und Löschung von `.200` und sechs weiteren Branches sind seit 02.12.2026 abgeschlossen. Damals blieben die drei dauerhaften Branches; alle zehn Archiv- und Sicherungstags wurden remote geprüft. Die abgeschlossenen Reise- und A/B-Experimente bleiben historische Vergleichsstände; der abgeschlossene Architekturbranch bleibt als Referenz erhalten. [Aktuelle Branchrollen und Ausnahmen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md). Keine weitere Branchbereinigung beauftragt. Künftige Löschungen nur nach ausdrücklichem Auftrag, mit verifiziertem Archiv-Tag und SHA-gebundener Löschung. [Branchstrategie](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)

**Ausnahme:** Eine größere risikoreiche Alternative darf in einem separaten lokalen Worktree oder mit einem **temporären Commit-/Tag-Snapshot** geprüft werden. Einen zusätzlichen Remote-Branch nur mit ausdrücklichem Grund/Freigabe anlegen. Temporäre Versuche nicht als regulär freigegebene Produktversion ausgeben. **Genehmigte Ausnahme 14.12.2026:** `experiment/290-ui-stage` ab `bc4de7331ba1bf06d8bac366860411d689489c7f` für den [UI-Masterauftrag](recherche/AVERETH_UI_EXPERIMENT_MASTER_AUFTRAG.md); Codex verantwortet Produktänderungen und Agentenkoordination, GPT/Claude prüfen feste Zwischenstände. Die reguläre Linie blieb bis zur Nutzerfreigabe unverändert. Am 15.12.2026 wurde der freigegebene Stand von `experiment/291-trade-stage` einschließlich IV Plus auf A0 übernommen.

## Arbeitsstand sichern

Nach dem Cloud-Ausfall bei der ersten .212-Implementierung gilt: Jedes abgeschlossene Teilpaket auf dem vorhandenen Entwicklungsbranch committen, **sofort regulär pushen und den Remote-HEAD verifizieren**. Vor langen Browser-/Regressionstests den erreichten Stand sichern. Ein Zwischenpush ist keine Gesamtabnahme. Lokale Codex-Arbeit im Windows-Git-Checkout ist möglich; alternativ Cloud, sofern verfügbar. Ein neues Cloud-Environment erhält nicht automatisch ungepushte Dateien eines früheren Workspaces. Keine Force-Pushes und keine konkurrierenden Implementierungsaufträge auf demselben Branch. Vor Änderungen und vor dem Push den aktuellen Remote-HEAD prüfen; abweichende Änderungen nicht überschreiben. Keine echten Providerrequests, Installationen oder Produktmerges ohne passenden ausdrücklichen Auftrag.

## Persönliche Usertests – verbindlicher Ablauf

Ein Upload der Usertest-Dateien ist bereits der Auftrag zur Archivierung und unabhängigen Auswertung:

1. GPT sichert Chat-JSONL, Eventexport, ST-Log, ursprüngliches Spielerfeedback und ggf. weitere Quellen im eigenen Runordner unter `testrun_10b/` auf main. Originale/Prüfsummen, Build, tatsächlicher Commit und belegte Datenlücken dokumentieren; ggf. lokale Pfade und Zugangsdaten vor Git-Upload redigieren und die Änderung offenlegen. Wenn eine direkte Übertragung scheitert, verifizierte Teilarchive oder nachvollziehbares Importverfahren nutzen; fehlende Originale niemals als archiviert bezeichnen.
2. GPT erstellt `REVIEW.md`, Feedback und Quellenmanifest, bewertet tatsächliche Spielprobleme und trennt gewünschte Funktionen von bloßen Erweiterungsideen. Daten aus früheren oder gelöschten Varianten und kumulativen Logs nicht doppelt zählen. Kein Patch allein aufgrund des Uploads.
3. Codex oder Claude prüft unabhängig tatsächlichen Code und Originaldaten, reproduziert wichtige Befunde soweit möglich und berichtet Unterschiede im selben Runordner (separater Gegenreview oder ausdrücklich beauftragter Ergänzungsabschnitt im GPT-Review). Keine ungefragte Implementierung.
4. Nutzer und GPT entscheiden anhand beider Reviews über den nächsten zusammenhängenden Patch oder weitere natürliche Tests. Priorität für allgemeine Spielblockaden, Spielerhoheit und harte Zustandsintegrität; seltene fortsetzbare Sonderfälle zurückstellen.
5. Nur beauftragte Implementierung, passende Offline-Abnahme, unabhängiger Diffreview und ausdrückliche Test-/Produktfreigabe. Eine vollständige Suite nicht ohne sachlichen Grund nach einer rein dokumentarischen oder Versionsnummernänderung wiederholen.

## Modelle und Prüfaufwand (Arbeitsstandard nach .276)

- Normaler größerer Claude-Auftrag: **Opus 5.5, Extra hoch, Ultracode aus, Schnellmodus aus**; kleine Korrekturen ggf. Hoch. Maximum nur bei konkreter schwieriger Aufgabe; Ultracode nur ausdrücklich beauftragt und mit begründetem Erkenntnisziel; kein Automatismus für Forschung, Fachpläne oder Implementierung. Fable 5.2 künftig nur für gezielte Analysen/Gegenreviews, Hoch oder Extra hoch, Ultracode aus. Modelleinstellungen bei jedem kopierbaren Auftrag separat nennen.
- Abgeschlossene Teilpakete sichern. Prüfumfang nach der [Abnahmestrategie](#abnahmestrategie); kein Gesamtaudit pro Zwischencommit. Bekannte Altfehler und Werkzeugabbrüche getrennt ausweisen.
- Keine automatische mehrstufige Agenten-/Skeptiker-Kaskade oder pauschale Vollprüfung sämtlicher historischer Kampagnen. Bei laufenden Tests Prozessstatus, Exitcode und Fortschritt prüfen; Überwachungs-Timeout nicht mit Produktfehler verwechseln. Keine wiederholten vollständigen Läufe ohne Erkenntnisgewinn.
- Forschung großzügig in Denktiefe, nicht in redundanten Langzeittests; getrennte Chats auf festem Checkout und ohne konkurrierende Produktwrites. Zwischenberichte rechtzeitig auf main sichern, vor Commit aktuellen HEAD einarbeiten. [Forschungsvorrat](07_ROADMAP_NACH_10B_ENTWURF.md).
- Abschluss ausdrücklich als vollständig umgesetzt/geprüft, teilweise geprüft, bewusst zurückgestellt oder offen kennzeichnen. Produktcode gepusht allein bedeutet nicht abgeschlossene Abnahme. Denktiefe-/Token-/Zeitvergleiche nur mit tatsächlichen Messdaten.

### Forschungsaufträge: Breite und Tiefe getrennt steuern (17.12.2026)

- Jeder größere Forschungsauftrag nennt **Breite** (erlaubte Themen), **Tiefe** (Analysegrad), bekannte Arbeitshypothese, offene Erkenntnisfragen und Abschlusskriterium. Nicht bereits beschlossene Richtungen ohne sachlichen Anlass erneut als große Variantenstudie aufrollen.
- Allgemeine Architekturprüfung: breit über Systeme, Zuständigkeiten, Doppelungen, Altpfade und Hardcoding; zunächst mittlere Tiefe, nach Relevanz priorisieren. Nur wichtige oder tatsächlich unklare Probleme gezielt vertiefen.
- Schwierige Fachforschung: eng begrenzt, bei Bedarf sehr tief am Code und an aussagekräftigen Gegenproben. Ultracode kann hier sinnvoll sein; **mehr Tiefe bedeutet nicht mehr Themen, Varianten, Gutachten oder Prüfschleifen**.
- Kreative Designforschung: bei Bedarf breit und experimentell, üblicherweise ohne Ultracode. Fachplan, Implementierung und Korrekturen: standardmäßig ohne Ultracode, mit gezielten Prüfungen und konkreter Abschlussgrenze. Abweichungen ausdrücklich begründen.
- Beenden, sobald die offenen Kernfragen anhand von Belegen beantwortet sind und eine belastbare Entscheidung bzw. ein Fachplan möglich ist. Keine automatischen weiteren Gutachter-/Korrekturkaskaden. Lieber ein fokussierter Erstauftrag und ein bis zwei gezielte Korrekturrunden, sofern neue Befunde es erfordern.
- Erfahrungsbeispiel: Kampfforschung brachte einen neuartigen adaptiven Kandidaten; Handelsforschung bestätigte nach sehr umfangreicher Varianten- und Prüfkette vor allem die angenommene Konsolidierung. Nutzer berichtete rund acht Stunden Handelslaufzeit; kein gemessener Vergleich mit einem kürzeren Auftrag. [Handels-Gegenreview](recherche/AVERETH_HANDELSARCHITEKTUR/10_PRUEFUNG.md) · [Kampfabschluss](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md).

## Testfolge

1. Bei einem Fehler originalen Spielertext, tatsächlich gesendete P/N/X-Requests, Antworten, HUD, Events und gefalteten **Save nach Reload** trennen. Fehlerklasse und allgemeine Ursache prüfen, keine Namens-Sonderfälle.
2. Rot auf dem Ausgangscommit, Grün auf dem Kandidaten; wichtige Gegenbeispiele; weiterer Umfang nach der [Abnahmestrategie](#abnahmestrategie).
3. **SillyTavern-Tests niemals auf persönliche Daten richten.** `tools/st_live/run_c.mjs` löscht Testchats im verbundenen Profil. Ausschließlich markierte Sandbox: `cd avereth-engine`, `npm run smoke:st:check`, `npm run smoke:st:isolated` (Standardkampagne `campaign_current`) oder gezielt `node tools/st_live/isolated.mjs --mode <Modus>`. Fehlt ein benötigter Browser/Provider, als **nicht ausgeführt**, nicht als PASS berichten.
4. Natürliche Modellläufe sind andere Evidenz als Mock-/Replaytests. Echte Anfragen, Reasoning, Kosten, Revisionsfälle und Abbrüche getrennt dokumentieren. Laufende Tests auf **festem Checkout** beenden, nicht still im Prozess den Branch wechseln.
5. GPT-Gegenreview vor allgemeiner Übernahme. Nur neue belegte Ursachen weiterverfolgen – keine endlose Patch-/Review-Schleife.

<a name="anschlusscheck"></a>

## Mechanik-Anschlusscheck – verbindlich seit 19.12.2026 (U38)

Gilt für GPT-Aufträge, Claude und Codex bei jeder neuen oder geänderten Mechanik, auch bei künftigen Erweiterungen. Er ist kein Voll-Audit je Miniänderung.

1. **Vorab benennen:** Welche bestehenden Gegenstellen berührt die Mechanik tatsächlich?
   - Start, Erlernen und Growth
   - Aktionen und Kampf
   - Inventar, Ausrüstung, Handel und Loot
   - UI, HUD und Feedback
   - Save und Replay
   - gegebenenfalls Zeit und PULSE

   Nur fachlich betroffene Systeme prüfen; nicht betroffene in einem Satz ausschließen.
2. **Gemeinsamer Handler statt Doppelpfad:** Jeder echte Anschluss nutzt den vorhandenen gemeinsamen Handler oder die gemeinsame Regel. Beispiele:
   - Slotliste `OUTFIT_SLOTS`
   - Freigaberegel `tacticalHere` für Engine und HUD
   - Waffenbedingung `weaponNeed`
   - `pulseClaimPause` für Rast und Selbstpraxis

   Eine notwendige kleine Kopplung wird begründet. Eine zweite Parallelregel für UI und Engine ist ein Befund.
3. **Mindestens eine Gegenprobe über Systemgrenzen** als echter Ablauf mit Fold/Reload am Ende, nicht als Summe von Einzeltests. Beispiel: Kauf → Ausrüsten → Kampf → Loot/Einsammeln → Wachstum. Referenz: `avereth-engine/tests/v4/u38_chains.test.js` mit zwei Ketten.
   - **Kette 1:** Bogenstart → Stadtlos beim Pfeilmacher → besserer Köcher über den Outfitplan → Füllen → Kampf mit geweckter zweiter Bestie → Einsammeln → PP und Stil.
   - **Kette 2:** Dolchstart → Bogen aufnehmen → Waffenbindung → Selbstpraxis mit PULSE → zurück zum Dolch → Refold.
4. **Offene Anschlussentscheidungen** vor Abschluss im Bericht transparent nennen, statt sie still zu überspielen. Beispiel: Offhand-/Schildkontext bei Waffenbedingungen.
5. Keine zusätzliche große Testsuite je Mini-Patch; der Testumfang folgt der [Abnahmestrategie](#abnahmestrategie).

<a name="abnahmestrategie"></a>

## Abnahmestrategie – verbindlich seit 02.12.2026, Testarchitektur 2.0 seit 17.12.2026

Gilt für alle GPT-, Claude- und Codex-Aufträge, sofern ein Auftrag nichts anderes festlegt. Befehle im Ordner `avereth-engine`; Profile, Themen und Archiv in `docs/TESTS.md` am Zielbranch. Frühere Grundlagen: [Konsolidierungsbericht](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Testprofile II-A](recherche/AVERETH_TESTKONSOLIDIERUNG/10_PHASE_II_A.md).

**Testarchitektur 2.0** ([Bericht](recherche/AVERETH_TESTARCHITEKTUR_2/README.md)): seit 17.12.2026 auf A0 (`15c56899`).
- Zwei Profile: `npm run test:quick` (Kurzsatz aus 22 Dateien, 5 s, oder `-- <Thema|Datei>`) und `npm run test:release` (= `npm test`, alle 155 aktiven Dateien, 65 s).
- Jede Testdatei steht in `tests/suite.json` unter genau einem Thema: `regeln`, `spielerhoheit`, `handel`, `quests`, `kampf`, `welt`, `save`, `vertraege`, `buehne`, `host`, `werkzeuge`.
- Batch- und Modern-Korpus, Goldreferenz und historische Sollvergleiche sind archiviert (Archivstand `a4b83ba0`) und keine Abnahmepflicht mehr.
- Die früheren Profile (`test:core`, `test:replay`, `test:history`, `test:deep` u. a.) gibt es nicht mehr. Ältere Berichte, die sie nennen, beziehen sich auf den Archivstand.

**GPT-Auftragsverfassung (17.12.2026):** GPT legt bei Implementierungsaufträgen den Testumfang vorab fest: je Teilschritt, Etappe, Integrationsmeilenstein und Abschlussabnahme.
- Dazu die aktuelle `docs/TESTS.md` am Zielbranch und diese Abnahmestrategie prüfen.
- Im Auftrag die tatsächlich verfügbaren Befehle und geeignete Themen- oder Dateifilter nennen, zum Beispiel `test:quick -- handel <neue Prüfdatei>`, gezielte Hostprüfung oder `test:release` am Abschluss gemäß Änderungsrisiko.
- Die Auswahl nicht allein an Claude/Codex delegieren.
- Keine Release-Läufe nach einzelnen Teilschritten oder Zwischencommits, sofern nicht als Meilenstein vorgesehen oder durch konkreten Regressionsverdacht begründet. Zusätzliche Läufe und ihren Anlass knapp dokumentieren.
- Bereits belegte Teilmengen anrechnen.

Ziel ist weniger Wiederholung, nicht geringere Prüftiefe.

**Gezielte Auswahl ist verbindlich.**
- Während der Entwicklung nach betroffenen Themen und Dateien auswählen; vorab `--list` verwenden. Jeder Filter muss treffen.
- Am selben unveränderten Stand `test:release` einmal ausführen; Teilmengen nicht zusätzlich.
- Host, Browser, Medien und Langzeitstabilität bei Bedarf separat belegen.
- Quick ersetzt keine Schlussabnahme.
- `npm run campaign` ist für Naturtests und ihre Offline-Prüfung verfügbar. Seit .298 vor einem Pilot die [Offline-Vorprüfung](recherche/AVERETH_TESTKONSOLIDIERUNG/11_VORBEREITUNG_II_B.md) mit `npm run campaign -- preflight docs/phase-ii-b.pilot.json` verwenden; die Vorlage ist gesperrt. Bezahlläufe brauchen einen ausdrücklichen Auftrag.

**Nachweis.**
- Stand, Umfang, Status, Dauer, Fehlerstelle, Abweichungen und Auslassungen knapp festhalten, z. B. mit `npm run --silent test:release -- --json`. Vollständige Erfolgsprotokolle lokal belassen.
- Abbruch, fehlender Status, unvollständige Dateimeldung, Skip und TODO zählen nie als bestanden.
- Bekannte Fehler (`tests/suite.json` → `bekannte_fehler`, nur mit exakter Fehlersignatur aus dem echten Fehlschlag) und neue Fehler getrennt nennen. Ein Eintrag, der nicht wie dokumentiert auftritt (`stale`), wird geprüft und gegebenenfalls entfernt.
- Die isolierte ST-Standardkampagne separat belegen.

| Änderung | Übliche Prüfung | Befehle |
|---|---|---|
| Dokumentation | Register, Links, Diff | `python3 -I ideenregister/register.py`; kein Node-/ST-Lauf |
| Kleine kosmetische Änderung | gezielte UI-Tests | `npm run test:quick -- <Datei>` oder `-- buehne` |
| Einzelner mechanischer Fehler | Rot/Grün und unmittelbar betroffene Schutzfälle | `npm run test:quick -- <neue Prüfdatei> <betroffene Dateien>` |
| Größere mechanische Änderung | betroffene Themen und erforderliche Integrationsprüfung | `npm run test:quick -- <Themen>`; bei Hostbezug gezielt `smoke:st:isolated` oder `--mode <Modus>` |
| Modellvertragsänderung | Verträge, betroffene Themen, Offline-Prüfung einer aktuellen Aufnahme | `npm run test:quick -- vertraege <Themen>`; `npm run campaign -- engine <Aufnahme>` |
| Fold-/Save-/Hostarchitektur | Save, betroffene Themen und gezielte Hostprüfung | `npm run test:quick -- save <Themen>`, `npm run smoke:st:isolated` |
| Großer zusammenhängender Produktpatch | **eine** Release-Abnahme am Abschlussstand | `npm run test:release` und `npm run smoke:st:isolated` |
| Beta-Meilenstein | Release-Abnahme und gesondert freigegebene natürliche Spielabnahme | wie oben; natürliche Abnahme nur nach ausdrücklicher Freigabe |

- **Keine Mehrfachläufe:**
  - keine vollständige Node-Suite nach jeder einzelnen Korrektur oder jedem Zwischencommit;
  - keine zusätzlichen Vollkampagnen, Replays oder Simulationen allein wegen eines neuen Builds;
  - keine umfangreichen Tests allein wegen einer Versionsnummern- oder Dokumentationsänderung;
  - keine erneute Gesamtabnahme, wenn nur ein Testwerkzeugfehler korrigiert wurde und ein gezielter Nachlauf genügt;
  - gemeinsame Tests innerhalb eines Auftrags nicht mehrfach ausführen.
- **Spielprüfung und Replay:**
  - Naturtests über `npm run campaign`; eine Aufnahme offline mit `verify`, `engine` und `replay` prüfen.
  - Es gibt keine Korpusreferenz mehr.
  - Ein historischer Korpusvergleich nur bei konkretem Bedarf, wiederhergestellt aus dem Archivstand (`git restore --source=a4b83ba0 -- <Pfad>`).
- **Neue Tests:**
  - in `tests/suite.json` genau einem Thema zuordnen;
  - als Fachprüfung des Themas statt als Regressionsdatei je Build oder Usertest;
  - keine Wortlautprüfungen, außer der Wortlaut ist der Vertrag.
- **Hostintegration:** eine fortlaufend gepflegte Standardkampagne `campaign_current`. Neue Hostfunktionen bekommen einen kurzen Haken darin oder einen gezielten Modus, keine weitere Vollkampagne. Die historischen Modul-Smokes (`--mode both`) nur bei breiten Hoständerungen ausdrücklich.
- **Testzahl ist kein Ziel:**
  - keine Abschwächung von Assertions, kein pauschales Skippen, kein blindes Aktualisieren erwarteter Ergebnisse;
  - Produktfehler als bekannte Fehler mit Befund dokumentieren;
  - eine archivierte Prüfung lieber einzeln wiederherstellen und anpassen als einen Bereich ungeschützt lassen.
- **Reviews:** unabhängige Reviews bleiben, risikoorientiert und ohne automatische mehrstufige Kaskade.
- Keine GitHub Actions für Routineprüfungen.

## Spielstände vor der Beta – verbindlich seit 30.11.2026

**Verbindlich bis zur ausdrücklichen Beta-Entscheidung des Nutzers.** Erst dann werden diese Anforderungen neu bewertet.

- Desktop-Browser sind maßgeblich, auch bei geteiltem Fenster. Keine verpflichtende Optimierung oder Prüfung für Smartphone, Tablet, kleine Mobilformate oder Touch. Funktionierende responsive Eigenschaften dürfen bleiben.
- Nach größeren Updates beginnt der Nutzer neue Kampagnen. Keine Pflicht zur Kompatibilität mit Spielständen anderer Versionen, alten Modellverträgen oder zur Migration früherer Formate. Keine zusätzlichen Schichten allein dafür.
- Innerhalb derselben Version sind zuverlässiger Start, Save, Reload, Fortsetzung, Ereignisprotokoll und Zustandsrekonstruktion (Fold), Edit, Swipe, Regenerate, Kampagnentrennung und Langzeitstabilität zwingend. Für den Host `campaign_current` und als Node-Gegenstück `tests/v4/campaign_current.test.js` nutzen.
- Historische Originale, archivierte Produktstände und Schutzfälle erhalten. Replay-Prüfungen heutiger Mechaniken bleiben gemäß Abnahmestrategie verbindlich. Sie begründen keine Ladepflicht für alte Saves. Keine Abschwächung von Assertions, die Produktfehler erkennen.

[Kanon §0](02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung) · [Abnahme .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#1-neue-verbindliche-entscheidung-spielstände-vor-der-beta)

## Dokumentation nur beim Etappenabschluss

| Ort | Inhalt und Pflege |
|---|---|
| **`02_DESIGN_KANON.md`** | Verbindliche Produktregeln und ausdrücklich entschiedene spätere Änderungen; historische .200-Regeln nicht still als .211-Regeln ausgeben |
| **`03_AKTUELLER_PROJEKTSTAND.md`** | **Ein einziger kurzer Übergabesnapshot** (Richtwert 70 Zeilen/6.000 Zeichen): Baseline, aktive Arbeitsstränge, jüngste Entscheidung, Freigaben, nächste Etappe; keine doppelte Historie. Ausführliche vorherige Snapshots per festem Commit verlinken |
| **`04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md`** | **Erzeugte** kompakte Ideen- und Entscheidungsübersicht aus `ideenregister/register.json`; nicht von Hand bearbeiten |
| **`ideenregister/`** | **Einzige gepflegte Quelle** für Ideen, Umsetzungs- und Entscheidungsstand: `register.json`, Prüf- und Generatorwerkzeug `register.py`, erzeugte Detailansicht `REGISTER.md` und Kennungszuordnung `ZUORDNUNG.md` ([Abschnitt unten](#ideen-und-entscheidungsregister)) |
| **`07_ROADMAP_NACH_10B_ENTWURF.md`** | Strategische Auswahl künftiger Fachrichtungen und gesondert beauftragbarer Forschung mit Verweis auf Registerkennungen; keine zweite Ist-Stand-Datei und kein zweites Register |
| **`05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md`** | Dauerhafte Branch-/Tagentscheidung und Archivstrategie; kein tägliches HEAD-Protokoll |
| **`06_PATCH10B_MASTERPLAN_UND_REVIEWS.md`** | Etappenindex mit Verweisen; **keine** komplette Wiederholung von Fachberichten |
| **`recherche/`** | Ausführliche Untersuchungen, Reviews und begründete technische Entscheidungen. Im Forschungsindex pro **Etappe** eine Sammelzeile |
| **`testrun_10b/`** | Jeder Run erhält Originale, Manifest, nachvollziehbare Berichte; der Runindex gruppiert **Etappen**, nicht jede Testantwort |
| **`archiv/`** | Historische Originale ohne aktuelle Funktion (Ursprungspakete v1.23/v1.24, frühe Chatexporte) mit Prüfsummen; Verweise auf entfernte Weiterleitungsdateien und die alte V3-Engine-Kopie |
| **`testrun_10b/durchschnittsmessungen/`** | Vergleichbare Mittel-/Medianmessungen; ältere Architektur getrennt im Archiv |

**Änderungstakt:** Kleine Commits, gezielte Regressionsläufe, neue Einzelruns oder Tokenmessungen erfordern **keine** routinemäßige Änderung an `03`, `06`, `05` oder dem Forschungsindex. Runordner und Reviews werden trotzdem unmittelbar archiviert; bei ausdrücklicher Übergabe oder gebündelter Pflege darf der aktuelle Snapshot den offenen Reviewstatus nennen. Ein einziger gebündelter Dokumentationscommit nach der Etappe genügt. Alte Inhalte **nicht duplizieren**, sondern auf unveränderliche Originalberichte oder historische Git-Commits verlinken. Historische Fachpläne und ältere Runs in Archivregistern führen. Physische Originalpfade nur ändern, wenn Links, Elternpräfixe, Replays, Prüfsummen und Reproduktion erhalten bleiben. Testquellen mit festen Verbraucherpfaden in-place archivieren. Dokumentationspflege erfordert keinen fingierten Node-/ST-Test; Links, Diff und HEAD genügen. Vor Kürzungen und Archivierungen gilt der Registerabgleich (unten); unbekannten Status nicht erraten.

<a name="ideen-und-entscheidungsregister"></a>

## Ideen- und Entscheidungsregister

**Verbindlich seit 30.11.2026 (Abschluss Forschung H).** Einzige gepflegte Quelle für Ideen, Umsetzungsstand und historische Designentscheidungen ist [`ideenregister/register.json`](ideenregister/register.json). [`04`](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md), [`ideenregister/REGISTER.md`](ideenregister/REGISTER.md) und [`ideenregister/ZUORDNUNG.md`](ideenregister/ZUORDNUNG.md) werden daraus erzeugt. [Kurzanleitung](ideenregister/README.md)

- **Zuordnen:** Neue Ideen, Spielerwünsche und Nutzerentscheidungen werden bei relevanten Reviews, Usertest-Auswertungen und Etappenabschlüssen einem bestehenden Eintrag zugeordnet oder als neuer Eintrag mit Quelle aufgenommen. Umsetzungen erhalten Build und Beleg; Umsetzungs- und Entscheidungsstand werden getrennt geführt.
- **Nichts still verlieren:** Vor jeder Kürzung oder Archivierung (02–08, Fachpläne, Forschungsberichte) wird geprüft, dass jede darin enthaltene Idee, Entscheidung und wichtige Belegquelle im Register steht. `python3 -I ideenregister/register.py` muss danach fehlerfrei laufen.
- **Kennungen:** Kanonisch sind `DOMÄNE-NN` (WELT, NPC, PARTY, KAMPF, MON, PROG, QUEST, HANDEL, PLAN, UI, TECH, PROZ), `UI-I1`–`UI-I8` und `ENT-NN` für Entscheidungen (mindestens zwei Ziffern, ab 100 fortlaufend `ENT-100`, `ENT-101` usw.). Sie hängen nicht vom Forschungsbereich A–H oder vom Status ab und werden nie wiederverwendet. Historische Kennungen (W8, K01, D9, E4 …) werden außerhalb ihres Ursprungsdokuments nur qualifiziert zitiert (Quelle plus Kennung oder Registerkennung); historische Dokumente werden nicht umnummeriert.
- **Änderungsweg:** Änderungen an Ideen, Status und Entscheidungen erfolgen nur in `register.json`, danach `python3 -I ideenregister/register.py --schreiben`. Erzeugte Dateien nicht von Hand bearbeiten.
- **Wer entscheidet:** Verbindlich sind Nutzer und Kanon. Empfehlungen oder Ablehnungen von GPT, Claude, Codex, Sol, Fable, Fachplänen und Katalogen werden als solche gekennzeichnet und nicht automatisch zu Nutzerentscheidungen. Ein verworfener Ansatz lebt nur durch ausdrückliche Nutzerentscheidung wieder auf.
- **Kanonabgleich:** Ändert ein Build auf Nutzerbeschluss eine im Kanon genannte Regel oder Zahl, wird der Kanon beim Etappenabschluss nachgezogen und die Entscheidung im Register vermerkt.
- **Keine Freigabe:** Ein Registereintrag ist keine Implementierungsfreigabe. `07` wählt Richtungen aus und verweist auf Registerkennungen.

[Frühere ausführliche Arbeitsanweisung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/510846a3d3185cd85e510e4f3d0c4f024c6f360e/01_ARBEITSWEISE_CHATGPT_CLAUDE.md) · [Fachquellen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Runindex](testrun_10b/README.md).
