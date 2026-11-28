# Avereth .268 – unabhängiger GPT-Gegenreview und User19-Beobachtung

**28.11.2026 · Produkt `67d39aadee9c118df2aa317dff0f5414913a50f0` · GPT-Empfehlung: GO für User19 ohne weiteren Pflichtpatch.** Dieses Dokument bündelt die abschließende unabhängige Bewertung und die zurückgestellten Befunde. Es ist keine neue Implementierungsfreigabe und kein zusätzlicher Design-Kanon.

## Evidenz und Freigabeempfehlung

- GPT prüfte die Remote-HEADs, die Produktdiffs .266 → .267 und .267 → .268, wesentliche geänderte Funktionen und Gegenprobenskripte, die Abnahmeberichte und den Vergleich der Narrator-Descriptions. .268 enthält gegenüber .211 nur eine andere Revisionskennung im Narrator Contract. Der Entwicklungsbranch steht unverändert auf `67d39aadee9c118df2aa317dff0f5414913a50f0`.
- Codex reproduzierte R1 (falsche Ortsübernahme bei bloßer Sichtung), R2 (falscher negativer Nettovergütungstext, nicht fehlerhafte Münzstückelung) und R3 (Dungeon-Schwellensichtung ohne Torwort, doppelte Gegner-IDs). Die Korrekturen bestehen laut Abnahme auf .268. Node 3.674/3.674, historisches Replay 2.235 ohne offene Abweichung, modern 298 ohne Änderung gegenüber .267, 58 User18-Schritte mit unveränderter Replay-Auswertung. Keine erneute ST-Browserabnahme für den kleinen .268-Nachtrag; kein eigener erneuter GPT-Runtimetest.
- Der natürliche Vergleich wurde anschließend mit unveränderten Builds durchgeführt. GPT prüfte den vollständigen Fachbericht, alle 21 Einzelmessungen, Ablehnungsdiagnosen, Kosten-/Token-/Aufrufsummen, beide Descriptions und die Archivmetadaten. Die komprimierten AStory/BStory-Originalarchive sind vorhanden, konnten über den GitHub-Zugriff jedoch nicht binär ausgelesen werden. Vollständige Originalprosa, Providerantworten und gefaltete Zustände wurden deshalb nicht unabhängig nachgeprüft. Aussagen zu diesen Spielinhalten beruhen auf dem Codex-Fachbericht, abgeglichen mit zugänglichen Mess- und Diagnosedaten.

[Technische Abnahme und Abschlussgegenproben](AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md#abschlussgegenproben-und-kandidat-268) · [A/B-Fachbericht](AVERETH_268_NATUERLICHER_AB_VERGLEICH.md) · [Archive und Einzelmessungen](../testrun_10b/openrouter-20261128-user18-ab-268/README.md) · [Messindex](../testrun_10b/durchschnittsmessungen/README.md)

## Einordnung des natürlichen Vergleichs

Laut Fachbericht verlief B (.268) vom ausdrücklich gewählten Zauber über autonomen Partykampf und Jagderfolg bis zur korrekten Questabrechnung. Die Straßenerpressung ließ eine dritte Lösung neben Zahlen und Kämpfen zu (belebte Hauptstraße); sie verlangte allerdings mehrere Eingaben. Der spätere Dialog mit derselben Clerk zeigte einen positiven Fall individueller Wissensgrenzen. Die Schafgeschichte blieb mit Seras Bericht als Quelle erhalten, entwickelte sich aber nur wenig weiter.

Beide Planner verstanden die erste Hinterhaltansage als Absprache. A ging vor dem eigentlichen Angriff zur Gilde; B wählte ausdrücklich einen Zauber. Der unterschiedliche Jagderfolg ist kein isolierter Buildeffekt. Auch der elfte Zug in B, die zusätzlichen Begegnungen und Repairs begrenzen die Vergleichbarkeit. Die Einzelmessungen weisen alle 21 Züge als angewendet und gespeichert aus (A 6, B 15 abgelehnte Deltas; keine vollständige Spielblockade). B benötigt im Median 9,470 s bis zur sicheren Eingabe gegenüber 8,194 s in A. Die Gesamtkosten von 0,042727972 USD blieben innerhalb des einmaligen Limits von 0,10 USD. Kein Nachweis einer kausalen Verlangsamung oder allgemeinen Qualitätssteigerung. Keine automatische Übertragung des Restbudgets.

## Zurückgestellte Patchkandidaten (erst nach weiterer Evidenz und Auftrag)

| ID | Befund / bisherige Evidenz | Möglicher späterer Ansatz |
|---|---|---|
| U19-P1 | **NPC-Ressourcen im Dialog:** Sera verbraucht in B zwei Pfeile (20 → 18), behauptet anschließend neun und einen zerbrochenen Pfeil. Auch A erfindet eine Stückzahl. | Bei wiederholtem Auftreten tatsächliche Übermittlung gebuchter NPC-Ressourcen bei direkten Fragen prüfen; gezielter kompakter Kontext statt aller NPC-Inventare in jedem Prompt. Keine neue Munitionsmechanik oder pauschaler Narratorvalidator. |
| U19-P2 | **NPC-Identitätskontinuität:** bekannte weibliche Clerk wird bei B8 männlich beschrieben, in B9/B11 wieder weiblich; laut Bericht dieselbe NPC-ID beim Wiedersehen. | Bei weiteren Beispielen tatsächliche Identitäts-/Beschreibungsanker und übermittelte NPC-Karten prüfen. Darstellung von mechanischer Identität trennen; keine vorsorgliche neue Memoryarchitektur. |
| U19-P3 | **Awareness bei eindeutigem Gespräch:** Clerk nach Rückkehr in B11 trotz Antwort unknown; zwei `learn`-Meldungen mit identischem Sprecher und Empfänger abgewiesen. | Bei wiederholter relevanter Abweichung die tatsächlich gelieferten X-Meldungen, Sprecherzuordnung und bestehende Wahrnehmungsbuchungen untersuchen. Keine automatische Awareness aus bloßer Anwesenheit; Stealth/Ambush und unbekannte Wahrnehmung erhalten. |

Diese drei Punkte sind keine Pflichtpatches vor User19. Insbesondere U19-P1 ist bei wiederholter falscher Darstellung entscheidungsrelevanter NPC-Ressourcen ein sinnvoller nächster gezielter Untersuchungsgegenstand. Die Vorschläge sind keine bereits bestätigten Ursachen.

## Beobachten, nicht vorsorglich patchen

| ID | Thema | Beobachtungskriterium |
|---|---|---|
| U19-O1 | Reise und Freiheit | Wiederholte Bewegungsabsichten/Verhandlungen bei Hindernissen (Osttor), natürliche Ausweichmöglichkeiten, tatsächlich gebuchte Ortswechsel ohne unnötige Bestätigungsschleifen. |
| U19-O2 | Wissen und Wiederbegegnung | Überraschend genauer Jagdlohn beim Erpresser; NPC-Berichte, Gerüchte und Weltwahrheit trennen; individuelle Wiedererkennung und Wissensgrenzen über längere Zeit. |
| U19-O3 | Threadentwicklung | Schafgeschichte korrekt mit Seras Bericht, aber wenig inhaltliche Entwicklung. Abwarten, ob alte Aufhänger bei späteren Begegnungen glaubwürdig fortschreiten, ohne Wiederbegegnungen zu erzwingen. |
| U19-O4 | Zeit und lokale Ankunft | Im natürlichen B-Verlauf verstrich plausible Zeit; ursprüngliche M92-Extraktion bleibt ohne Ankunft. Tatsächliche Ortswechsel, Gespräche und Zeit im längeren Spiel prüfen; keine starre Mindestdauer oder neue Sprachlisten. |
| U19-O5 | NPC-Kampf | Zielwahl, Ressourcen, Munitionsverbrauch, Nahkampf mit Bogen und ggf. fehlende Munition im tatsächlichen Spiel. Unbestimmte Hinterhaltabsprache ist kein eindeutiger Fehler. |
| U19-O6 | Kontext und Modellmeldungen | HERE NOW ist ungekürzt (Priority 0); nur bei tatsächlich problematischer Kontextgröße weitere Komprimierung erwägen. Einzelne unvollständige X-Berichte/Repairs und Performance getrennt vom Spielspaß bewerten. |
| U19-O7 | F→E und längerfristiges Spiel | Handel, Ausrüstung, Lernquellen, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution, gemischte F/E-Welt und dauerhafte Party. [Bestehender E-Gegenreview](AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md). |

## Weiteres Vorgehen

Keine weitere Claude-Runde, keine technische Optimierung und kein zusätzlicher bezahlter Modelltest vor User19 vorgesehen. Der Nutzer spielt frei in einer neuen Kampagne, ohne die Beobachtungstabelle als verpflichtenden Testpfad abzuarbeiten. Einzelne fortsetzbare Narrationsfehler dokumentieren; allgemeine Spielblockaden, Spielerhoheit und harte Zustandsintegrität priorisieren. Neue Befunde und spontane Designideen getrennt archivieren; danach unabhängiger GPT- und Codex-Gegenreview und gemeinsame Entscheidung über das nächste Patchpaket.

Installation: vollständiger Engineordner aus .268, Description aus `content/narrator/Avereth_Narrator_Contract_v4.txt`, bestehendes Preset/Lorebook/Regex und übrige Kartenfelder behalten. Engine und Kartenrevision nach ST-Neuladen auf 4.3.0-c.6.6.268 kontrollieren. Keine automatische Produktfreigabe oder Produktmerge.
