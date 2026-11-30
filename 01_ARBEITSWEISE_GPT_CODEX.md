# Avereth Engine – dauerhafte Arbeitsweise und Freigaben

[Kopierbare Startnachricht für neue GPT-Chats](README.md#einstieg-eines-neuen-gpt-chats) · [Meilensteinstand](03_AKTUELLER_PROJEKTSTAND.md) · [Verbindlicher Produktkanon](02_DESIGN_KANON.md) · [Branchstruktur](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)

## Verantwortung und Entscheidung

- **Spieler/Nutzer:** bestimmt Spielgefühl, Prioritäten, Kanon und endgültige Produktfreigaben. Persönliche ST-Tests und Feedback sind maßgeblich.
- **Codex:** zuständig für beauftragte technische und fachliche Analysen, Architekturuntersuchungen, Implementierungen, Tests und unabhängige Gegenreviews von GPT-Befunden; belegt Ergebnisse an Originaldaten. Bei umfangreicher Entwicklung kann Codex lokal oder in einer verfügbaren Cloud-Umgebung arbeiten.
- **ChatGPT/GPT:** unabhängige Fach-, Code- und Run-Gegenreviews; Ergebnisse als **selbst geprüft** oder **aus Implementiererbericht** unterscheiden.
- **Engine/LLM:** Planner interpretiert Spielerhandlungen, Engine bucht deterministische Fakten, Narrator erzählt, Extractor erfasst gültige Weltfolgen. Wichtig sind **Spielspaß, Spielerhoheit, korrekter Save, HUD und Revidierbarkeit** – nicht eine möglichst hohe Zahl abgewiesener Deltas.

**Aktive Werkzeuge:** GPT bleibt unabhängiger Gegenprüfer. Codex und Claude übernehmen ausdrücklich beauftragte Analysen, Fachpläne, Implementierungen und Gegenreviews; während der befristeten Claude-Nutzung ist Opus auch das Hauptarbeitsmodell für Produktaufträge (.269/.270, UI .271–.276). Keine eigenmächtige Produktimplementierung, kein Produktmerge, keine unbeschlossene Kanonänderung. Claude/Codex dürfen beauftragte Forschungsberichte und Dokumentationspflege auf `main` veröffentlichen. Historische Berichte sind Fachquellen, keine aktuellen Aufträge.

**Ein Dokumentationscommit, Modelltest oder positiver Review ist kein automatischer Produktmerge.** Nutzer entscheidet vor allgemeiner Übernahme. Keine unaufgeforderte Kampf-/Ökonomie-Neubalance und keine Sondervalidatoren ohne belegte allgemeine Ursache.

## Spielerhoheit im Review und bei der Implementierung

GPT und Codex beurteilen zuerst, welche Folgen eine Handlung tatsächlich bucht. Bei Geld, Besitz, Handel, Kampf, verbindlichen Abreden und dauerhaften Charakterentscheidungen prüfen sie die konkrete Autorisierung und den Zustand nach Speicherung. Für die gewöhnliche Durchführung einer bereits gewählten Reise bewerten sie den zusammenhängenden Spielverlauf: Hat Alaric den gemeinten Ort erreicht, hat die Erzählung seine ausdrücklich genannte Grenze respektiert, und stimmen Dungeonabschnitt und Begegnung?

Bei Reibung zuerst widersprüchliche Modellanweisungen, Ortsidentität und tatsächliche Zugangshindernisse prüfen. Eine gelegentliche erzählerische Überschreitung kann der Spieler per Swipe korrigieren. Sie rechtfertigt für sich keine neue Wortliste, keinen zusätzlichen Bewegungsvalidator und keine weitere Bestätigungs- oder Repairrunde. [Verbindliche Gewichtung im Design-Kanon](02_DESIGN_KANON.md#1-spielerfahrung-und-prioritätensystem)

## Branches – ab dieser Etappe verbindlich

1. **`main` nur für Dokumentation und Mess-/Testindizes.** Einträge bei Etappenabschluss bündeln; konkrete Runs dürfen ihren Originalordner bekommen, ohne dass `03`, `06` oder `recherche/README` jedes Mal geändert werden.
2. **`experiment/211-scene-continuity`: feste Referenz vor den beiden folgenden Änderungen.** Nicht für neue Implementierungen bewegen.
3. **`experiment/211-openrouter-helper-single-runner`: einziger fortlaufender Entwicklungs-/Testbranch.** Folgefixes, Runneränderungen und kleine Implementierungen **direkt hier committen und pushen**; nicht für jede Untersuchung einen neuen `experiment/*`-Branch anlegen. Vor jedem Versuch HEAD notieren, bei Bedarf einzelne Vergleichscommits/Tags markieren.
4. **Historischer `.200`-Branch:** bis zur Entscheidung über einen verifizierten dauerhaften Archiv-Tag beibehalten. [Bereinigungsplan](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md). Für drei **Gesamtbranches** muss .200 nach Sicherung als Tag entfallen; bis dahin sind es vier einschließlich `main`.

**Ausnahme:** Eine größere risikoreiche Alternative darf in einem separaten lokalen Worktree oder mit einem **temporären Commit-/Tag-Snapshot** geprüft werden. Einen zusätzlichen Remote-Branch nur mit ausdrücklichem Grund/Freigabe anlegen. Temporäre Versuche nicht als neue Produktversion ausgeben.

## Arbeitsstand sichern

Nach dem Cloud-Ausfall bei der ersten .212-Implementierung gilt: Jedes abgeschlossene Teilpaket auf dem vorhandenen Entwicklungsbranch committen, **sofort regulär pushen und den Remote-HEAD verifizieren**. Vor langen Browser-/Regressionstests den erreichten Stand sichern. Ein Zwischenpush ist keine Gesamtabnahme. Lokale Codex-Arbeit im Windows-Git-Checkout ist möglich; alternativ Cloud, sofern verfügbar. Ein neues Cloud-Environment erhält nicht automatisch ungepushte Dateien eines früheren Workspaces. Keine Force-Pushes und keine konkurrierenden Implementierungsaufträge auf demselben Branch. Vor Änderungen und vor dem Push den aktuellen Remote-HEAD prüfen; abweichende Änderungen nicht überschreiben. Keine echten Providerrequests, Installationen oder Produktmerges ohne passenden ausdrücklichen Auftrag.

## Persönliche Usertests – verbindlicher Ablauf

Ein Upload der Usertest-Dateien ist bereits der Auftrag zur Archivierung und unabhängigen Auswertung:

1. GPT sichert Chat-JSONL, Eventexport, ST-Log, ursprüngliches Spielerfeedback und ggf. weitere Quellen im eigenen Runordner unter `testrun_10b/` auf main. Originale/Prüfsummen, Build, tatsächlicher Commit und belegte Datenlücken dokumentieren; ggf. lokale Pfade und Zugangsdaten vor Git-Upload redigieren und die Änderung offenlegen. Wenn eine direkte Übertragung scheitert, verifizierte Teilarchive oder nachvollziehbares Importverfahren nutzen; fehlende Originale niemals als archiviert bezeichnen.
2. GPT erstellt `REVIEW.md`, Feedback und Quellenmanifest, bewertet tatsächliche Spielprobleme und trennt gewünschte Funktionen von bloßen Erweiterungsideen. Daten aus früheren oder gelöschten Varianten und kumulativen Logs nicht doppelt zählen. Kein Patch allein aufgrund des Uploads.
3. Codex erstellt unabhängig `CODEX_GEGENREVIEW.md` im selben Runordner, prüft tatsächlichen Code und Originaldaten, reproduziert wichtige Befunde soweit möglich und berichtet Unterschiede. Keine ungefragte Implementierung.
4. Nutzer und GPT entscheiden anhand beider Reviews über den nächsten zusammenhängenden Patch oder weitere natürliche Tests. Priorität für allgemeine Spielblockaden, Spielerhoheit und harte Zustandsintegrität; seltene fortsetzbare Sonderfälle zurückstellen.
5. Nur beauftragte Implementierung, passende Offline-Abnahme, unabhängiger Diffreview und ausdrückliche Test-/Produktfreigabe. Eine vollständige Suite nicht ohne sachlichen Grund nach einer rein dokumentarischen oder Versionsnummernänderung wiederholen.

## Modelle und Prüfaufwand (Arbeitsstandard nach .276)

- Normaler größerer Claude-Auftrag: **Opus 5.5, Extra hoch, Ultracode aus, Schnellmodus aus**; kleine Korrekturen ggf. Hoch. Maximum nur bei konkreter schwieriger Aufgabe; Ultracode nur für ausdrücklich gewünschte Agenten-Großuntersuchungen. Fable 5.2 künftig nur für gezielte Analysen/Gegenreviews, Hoch oder Extra hoch, Ultracode aus. Modelleinstellungen bei jedem kopierbaren Auftrag separat nennen.
- Abgeschlossene Teilpakete sichern; gezielte Rot-/Grün-Tests und betroffene Hostpfade. Vollständige reguläre Node-Suite am finalen Produktstand; kein erneuter Gesamtaudit pro Zwischencommit. Nach lokalem Hostfix sachlich betroffene Smokes erneut ausführen, zusätzliche umfassende Läufe nur mit Begründung. Bekannte Altfehler und Werkzeugabbrüche getrennt ausweisen.
- Keine automatische mehrstufige Agenten-/Skeptiker-Kaskade oder pauschale Vollprüfung sämtlicher historischer Kampagnen. Bei laufenden Tests Prozessstatus, Exitcode und Fortschritt prüfen; Überwachungs-Timeout nicht mit Produktfehler verwechseln. Keine wiederholten vollständigen Läufe ohne Erkenntnisgewinn.
- Forschung großzügig in Denktiefe, nicht in redundanten Langzeittests; getrennte Chats auf festem Checkout und ohne konkurrierende Produktwrites. Zwischenberichte rechtzeitig auf main sichern, vor Commit aktuellen HEAD einarbeiten. [Forschungsvorrat](07_ROADMAP_NACH_10B_ENTWURF.md).
- Abschluss ausdrücklich als vollständig umgesetzt/geprüft, teilweise geprüft, bewusst zurückgestellt oder offen kennzeichnen. Produktcode gepusht allein bedeutet nicht abgeschlossene Abnahme. Denktiefe-/Token-/Zeitvergleiche nur mit tatsächlichen Messdaten.

## Testfolge

1. Bei einem Fehler originalen Spielertext, tatsächlich gesendete P/N/X-Requests, Antworten, HUD, Events und gefalteten **Save nach Reload** trennen. Fehlerklasse und allgemeine Ursache prüfen, keine Namens-Sonderfälle.
2. Rot auf dem Ausgangscommit, Grün auf dem Kandidaten; wichtige Gegenbeispiele, reguläre Node-Abnahme, gezielte mechanische Replays bei Bedarf und bei Host-/Vertragsänderungen relevante isolierte ST-Smokes. Die Kompatibilitätsregel unten gilt; keine Pflicht zu allen historischen Replay-Korpora. Bestehende Fingerprints nur mit exakter sachlicher Begründung ändern.
3. **SillyTavern-Tests niemals auf persönliche Daten richten.** `tools/st_live/run_c.mjs` löscht Testchats im verbundenen Profil. Ausschließlich markierte Sandbox: `cd avereth-engine`, `npm run smoke:st:check`, `npm run smoke:st:isolated`. Fehlt ein benötigter Browser/Provider, als **nicht ausgeführt**, nicht als PASS berichten.
4. Natürliche Modellläufe sind andere Evidenz als Mock-/Replaytests. Echte Anfragen, Reasoning, Kosten, Revisionsfälle und Abbrüche getrennt dokumentieren. Laufende Tests auf **festem Checkout** beenden, nicht still im Prozess den Branch wechseln.
5. GPT-Gegenreview vor allgemeiner Übernahme. Nur neue belegte Ursachen weiterverfolgen – keine endlose Patch-/Review-Schleife.

## Spielstände vor der Beta – verbindlich seit 30.11.2026

Nutzerentscheidung, gültig bis zu einer gegenteiligen Entscheidung:

- **Neue Kampagnen** müssen auf dem jeweils aktuellen Build zuverlässig starten und sich spielen, speichern, laden und fortsetzen lassen. Eventlog, Zustandsintegrität, Speichern und Neuladen, Edit, Swipe und Regenerate müssen innerhalb desselben Builds funktionieren.
- **Ältere Spielstände:** Spielstände älterer Builds müssen von neueren Builds weder geladen noch fortgesetzt werden können; Spielstände neuerer Builds müssen auf älteren Builds nicht funktionieren. Keine Migrationspflicht.
- **Abnahmen:** Umfassende historische Kampagnenvergleiche sind kein Bestandteil regulärer Abnahmen; die neue Architektur wird nicht allein für historische Spielstände angepasst. Geprüft wird stattdessen eine auf dem Build neu begonnene Kampagne mit Speichern, Neuladen, Fortsetzung und einer Revision.
- **Erhalten bleiben** historische Originale, Testbelege und archivierte Produktstände. Einzelne historische Fälle dürfen weiter mechanische Probleme reproduzieren, ohne dass daraus eine Kompatibilitätspflicht entsteht.
- **Tests:** Bestehende sinnvolle Mechanik-Regressionstests bleiben erhalten. Die Regel ist keine Erlaubnis, tatsächliche Produktfehler durch abgeschwächte Tests zu verdecken.
- **Beta:** Eine spätere Beta-Veröffentlichung und deren Kompatibilitätsstrategie entscheidet der Nutzer gesondert.

[Kanon §0](02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung) · [Abnahme .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#1-neue-verbindliche-entscheidung-spielstände-vor-der-beta)

## Dokumentation nur beim Etappenabschluss

| Ort | Inhalt und Pflege |
|---|---|
| **`02_DESIGN_KANON.md`** | Verbindliche Produktregeln und ausdrücklich entschiedene spätere Änderungen; historische .200-Regeln nicht still als .211-Regeln ausgeben |
| **`03_AKTUELLER_PROJEKTSTAND.md`** | **Ein einziger kurzer Snapshot der letzten abgeschlossenen Etappe**: Baseline, aktueller Arbeitszweig, Entscheidung und nächste Etappe |
| **`04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md`** | **Erzeugte** kompakte Ideen- und Entscheidungsübersicht aus `ideenregister/register.json`; nicht von Hand bearbeiten |
| **`ideenregister/`** | **Einzige gepflegte Quelle** für Ideen, Umsetzungs- und Entscheidungsstand: `register.json`, Prüf- und Generatorwerkzeug `register.py`, erzeugte Detailansicht `REGISTER.md` und Kennungszuordnung `ZUORDNUNG.md` ([Abschnitt unten](#ideen-und-entscheidungsregister)) |
| **`07_ROADMAP_NACH_10B_ENTWURF.md`** | Strategische Auswahl künftiger Fachrichtungen und gesondert beauftragbarer Forschung mit Verweis auf Registerkennungen; keine zweite Ist-Stand-Datei und kein zweites Register |
| **`05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md`** | Dauerhafte Branch-/Tagentscheidung und Archivstrategie; kein tägliches HEAD-Protokoll |
| **`06_PATCH10B_MASTERPLAN_UND_REVIEWS.md`** | Etappenindex mit Verweisen; **keine** komplette Wiederholung von Fachberichten |
| **`recherche/`** | Ausführliche Untersuchungen, Reviews und begründete technische Entscheidungen. Im Forschungsindex pro **Etappe** eine Sammelzeile |
| **`testrun_10b/`** | Jeder Run erhält Originale, Manifest, nachvollziehbare Berichte; der Runindex gruppiert **Etappen**, nicht jede Testantwort |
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
