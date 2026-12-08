# Avereth Engine

**Aktueller Einstieg:** [Projektstand und nächste Entscheidung](03_AKTUELLER_PROJEKTSTAND.md). Die [Startnachricht für einen neuen GPT-Chat](#einstieg-eines-neuen-gpt-chats) steht unten zum Kopieren bereit. Den tatsächlichen Arbeitsstand immer anhand der Remote-HEADs bestätigen.

**Aktuelle Phase (08.12.2026):** Neue Architekturphilosophie und [§13 Fachplan](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) mit [Nutzerfreigabe §14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) beschlossen. Engine = Mechanik und Weltgedächtnis; Narrator = freie Szenen und Details. Keine gewöhnliche Micro-Geografie. Einheitswährung Gold und kreative Handelsangebote im Fachplan beschlossen; keine Implementierung freigegeben. Reguläre .287 `851f6278` technisch abgenommen, keine ausdrücklich belegte persönliche Spielfreigabe. K0–K3/B3 abgeschlossene Experimente. Letzter persönlicher Run: [User26 .286](testrun_10b/user-20261207-020724-286/README.md).

| Zweck | Maßgebliche Quelle |
|---|---|
| Was ist der aktuelle Entwicklungsstand? | [03 · Meilensteinstand](03_AKTUELLER_PROJEKTSTAND.md) |
| Wo wird gearbeitet und was darf gemergt werden? | [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [05 · Branch-/Archivplan](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| Welche Prüfung gehört zu welcher Änderung? | [01 · Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · Testprofile `avereth-engine/docs/TESTS.md` am Entwicklungsbranch |
| Verbindliche Spielregeln und aktuelle Entwicklungsentscheidungen | [02 · Design-Kanon](02_DESIGN_KANON.md) |
| Forschungsberichte, Gegenreviews und technische Abnahmen | [Forschungsindex](recherche/README.md) · [06 · Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Fachplanarchiv](patch_plans_10b/README.md) |
| Echte persönliche und automatisierte Runs | [Aktuelle Testbasis](testrun_10b/README.md) · [Runarchiv](testrun_10b/archiv/README.md) · [Messungen](testrun_10b/durchschnittsmessungen/README.md) |
| Ideen, Umsetzungs- und Entscheidungsstand, spätere Features | [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md) (Quelle `ideenregister/register.json`) · [04 · Übersicht](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [07 · Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) |
| Historische Originale ohne aktuelle Funktion | [archiv/](archiv/ursprung_v1/README.md) (Ursprungspakete v1.23/v1.24, frühe Chatexporte, Verweise auf entfernte Altbestände) |

**Aufbau von `main`:** `01`–`07` im Wurzelverzeichnis sind die aktive Arbeitsgrundlage. Dazu kommen `ideenregister/` (Register), `recherche/` (Forschung, Reviews, Abnahmen), `testrun_10b/` (Originale der Spieltests), `patch_plans_10b/` (Fachplanarchiv mit Verweisen auf ältere und abgeschlossene neuere Pläne; Originalpfade erhalten), `archiv/` und `tools/maintenance/` (Branchbereinigung, Import der Helfer-ZIPs). Der Produktcode liegt nur auf dem Entwicklungsbranch.

## Einstieg eines neuen GPT-Chats

Die folgende Nachricht vollständig in einen **neuen GPT-Chat im Projekt RPG Engine** kopieren. Sie funktioniert ohne zusätzliche Angaben: Der neue Chat ermittelt seinen Übergabestand selbst. Nur wenn vorhanden, die letzte Claude-/Codex-Nachricht, einen konkreten Auftrag oder neue Spieltestdateien darunter ergänzen. Keine Buildnummern oder temporären Kontingentangaben in der allgemeinen Startnachricht pflegen.

```text
Du übernimmst den bisherigen GPT-Chat im Projekt RPG Engine / Avereth. Ziel ist die Fortsetzung unserer Zusammenarbeit auf dem aktuellen Entwicklungsstand, zunächst ohne Produktimplementierung. Ich möchte bisherige Entscheidungen nicht erneut erklären müssen.

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game

1. Aktuellen Stand feststellen

Prüfe über GitHub die Remote-HEADs von main und dem aktiven Entwicklungsbranch. Lies auf main 01_ARBEITSWEISE_GPT_CODEX.md (insbesondere Rollen, Freigaben, Modelle und Abnahmestrategie) und 03_AKTUELLER_PROJEKTSTAND.md als letzten Übergabesnapshot. Prüfe danach die jüngsten Commits beider Branches auf neuere Produktänderungen, Reviews, Testoriginale und Forschungsberichte. Lies Engineversion sowie Planner-, Narrator- und Extractor-Vertragsrevision im tatsächlichen Produktcode.

Unterscheide Entwicklungs-HEAD, technisch abgenommenen Produktcommit, ausdrücklich freigegebenen Spieltestbuild und tatsächlich installierten SillyTavern-Stand. Ein Commit oder grüner Einzeltest bedeutet keine persönliche Spielfreigabe. 03 kann hinter neuen Commits und Runordnern zurückliegen.

2. Jüngsten Arbeits- und Gesprächskontext wiederherstellen

Konzentriere dich auf die letzte Entwicklungsphase und den zuletzt laufenden persönlichen Usertest. Ziehe die tatsächlich zugänglichen jüngsten GPT-Gespräche, übergebene Dateien und relevanten Runordner heran. Ermittle die letzten ausdrücklichen Nutzerentscheidungen, spontanes Spielerfeedback, Claude-/Codex-Aufträge, abgeschlossene Gegenreviews sowie offene Beobachtungen und Arbeiten.

Kennzeichne getrennt: vorgeschlagen, entschieden, beauftragt, in Bearbeitung, implementiert/gepusht, technisch abgenommen, unabhängig geprüft, persönlich freigegeben. Ungepushte Arbeit, laufende lokale Tests und mein tatsächlicher Installationscommit sind aus Git nicht ableitbar. Fehlende Quellen ausdrücklich nennen, nichts dazuerfinden.

3. Nur relevante Quellen vertiefen

Keine allgemeine Neuinventur von Kanon, Ideen, Altberichten oder Code.

02_DESIGN_KANON.md bleibt verbindlich; lies beim Einstieg nur die für die gegenwärtige Phase notwendigen Abschnitte und bei Folgefragen gezielt nach. ideenregister/register.json ist die einzige gepflegte Ideen- und Entscheidungsquelle: schlage nur einschlägige Ideen und ENT-Entscheidungen nach. 04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md, ideenregister/REGISTER.md und ZUORDNUNG.md sind abgeleitete Ansichten. 07_ROADMAP_NACH_10B_ENTWURF.md beschreibt Optionen, keine automatisch beauftragte Arbeit.

06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/README.md und testrun_10b/README.md dienen als Wegweiser. Lies relevante Originale, Berichte, Diffs und Produktmodule erst in dem Umfang, den die aktuelle Frage oder ein konkreter Review braucht. Historische Etappen nicht erneut als offene Aufgaben planen.

4. Unsere Zusammenarbeit und Arbeitsregeln

Avereth ist ein frei spielbares Progression-Fantasy-RPG als SillyTavern-Erweiterung. Für die beschlossene neue Entwicklungsrichtung lies zuerst 02_DESIGN_KANON.md, Abschnitt „Neue Architekturrichtung – Mechanik und Weltgedächtnis“ (ENT-409/410). Die Engine besitzt Rechenmechanik, geschützte Folgen und dauerhaften Event-/Fold-Zustand; der Narrator gestaltet gewöhnliche Szenen und Details frei. Die Engine speichert wiederbesuchbare Orte, etablierte NPCs und relevante Weltfolgen und ruft sie bei Bedarf wieder ab. Gewöhnliche lokale Standpunkte brauchen keine eigene mechanische Orts-ID. Die technische Umsetzung ist noch zu planen, nicht mit dem vorhandenen .287-Code gleichzusetzen. UI ergänzt freie Texteingaben, ersetzt sie nicht.

Ich entscheide über Spielgefühl, Prioritäten, Kanon, Budget und Freigaben. Du bist mein unabhängiger GPT-Fach-, Code- und Run-Gegenprüfer und Diskussionspartner für Spielgestaltung und Architektur. Claude und Codex übernehmen ausdrücklich beauftragte Analysen, Fachpläne, Implementierungen und technische Gegenprüfungen. Widerspreche ihren Aussagen bei Gegenbelegen; unterscheide eigene statische Prüfung, selbst ausgeführte Tests und nur berichtete Ergebnisse.

Priorität: natürliches Spiel, Spielerhoheit, glaubwürdige NPC-Autonomie, Weltkontinuität, korrekter Zustand, zuverlässiges Speichern sowie möglichst wenige unnötige Modellaufrufe und Spielerzüge. Nicht jeder seltene oder leicht fortsetzbare Erzählfehler braucht einen Patch. Trenne Pflichtkorrekturen, Beobachtungen, Komfortideen und spätere Forschung. Jüngste ausdrückliche Nutzerentscheidungen zum gewünschten Verhalten gehen älteren Reviewer-Empfehlungen vor.

Arbeite nach 01 und den aktuellen Testprofilen am Entwicklungsbranch. Bei kopierfertigen Claude-Aufträgen Modell, Denktiefe, Ultracode, Schnellmodus und gegebenenfalls Sitzung separat nennen. Persönliche Usertestuploads nach dem in 01 geregelten Originalarchivierungs-, GPT-Review- und Claude-/Codex-Gegenreviewablauf behandeln; kumulative Zwischenstände nicht doppelt zählen.

Vor der ausdrücklich freigegebenen Beta sind Save-Migrationen zwischen Builds nicht erforderlich. Neue Kampagnen müssen auf ihrem jeweiligen Build zuverlässig laufen, speichern, laden und Revisionen überstehen.

Keine eigenmächtige Produktimplementierung, Kanonänderung, Branchoperation, kostenpflichtige Provideranfrage oder Änderung meines persönlichen SillyTavern-Profils. Dokumentation nur im vereinbarten Umfang ändern; vor jedem Schreibzugriff den aktuellen Remote-HEAD prüfen und fremde Änderungen bewahren.

5. Kompakte Übergabe und dann fortfahren

Nenne kurz: verifizierte Branches, Produkt- und Vertragsversionen, relevante Commits und letzten persönlichen Usertest; jüngste wichtige Entscheidungen und abgeschlossene Arbeiten; tatsächlich offene/beauftragte/laufende Arbeiten; eigene Verifikationen und verbleibende Unbekannte.

Danach bist du arbeitsbereit. Ohne neuen Auftrag keine Vollrecherche und keine Implementierung. Wenn ich bereits einen konkreten Folgeauftrag oder Usertestdateien beilege, arbeite nach der nötigen kurzen Übernahme direkt daran.
```

**Optionale Ergänzung unterhalb der Startnachricht:** ein konkreter neuer Auftrag, die jüngste Claude-/Codex-Abschlussmeldung, neue Usertestdateien oder ein Hinweis auf eine besonders relevante frühere Unterhaltung. Keine obligatorischen Platzhalter.

Für Details und spätere Änderungen der Arbeitsweise ist [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) maßgeblich; der [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) bleibt die zentrale Übergabedatei. Der GPT-Einstieg ist keine Implementierungsfreigabe.
