# Avereth – Claude-Auftrag: Mechaniken verbinden und Spielerfluss abrunden

## Auftrag und Abgrenzung

Unabhängige, breite und spielerorientierte Untersuchung des bestehenden F/E-Produkts. Avereth hat in kurzer Zeit viele neue Mechaniken und Oberflächen erhalten. Untersuche, ob diese zusammen eine vollständige, verständliche Spielschleife bilden: Welche Funktionen sind vorhanden, aber schlecht erreichbar, nicht miteinander verbunden, nur in einer Oberfläche nutzbar oder an Übergängen unvollständig? Welche kleinen, allgemeinen Änderungen könnten den größten spielerischen Mehrwert schaffen?

**Kein Produktcode, keine Implementierung, keine neue Architektur, keine Neuentwicklung ganzer Systeme.** Dies ist ein Analyse- und Empfehlungauftrag mit konkreten kleinen Lösungsvorschlägen; nicht der zweite U37-Bugfix-Auftrag. Codex prüft/patcht die konkreten U37-Punkte separat. Du darfst offline gezielte Diagnoseproben einsetzen, aber weder Codex' Implementierung übernehmen noch seine kommende Änderung voraussetzen. Ziel ist eine neue, eigenständige Sicht, nicht eine Wiederholung der Userreview.

## Basis / Arbeitsweise

- Repository: https://github.com/Mango1331/Claude-AI-RPG-Game
- Produktreferenz: A0, `experiment/211-openrouter-helper-single-runner`, .315/Fährte, f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1. Dokumentationsbasis: main fca69813eafa1d4b03d532b5aef24b64a2dea2fa.
- Remote-HEADs prüfen; auf festem Referenzcommit lesen/testen, auch wenn Codex zeitgleich A0 weiterentwickelt. Kein Remote-Experimentbranch; bei Bedarf lokaler Read-only-Checkout/Worktree. Kein Rebase/Merge des Produktbestands.
- Lies `01_ARBEITSWEISE_GPT_CODEX.md` (Kurzstart, aufgabenbezogene Regeln), `03_AKTUELLER_PROJEKTSTAND.md`, relevante Abschnitte des Kanons 02 und [U37-REVIEW.md](REVIEW.md) samt §8. Originalbelege im Runordner bei konkretem Erkenntnisbedarf, nicht sämtliche historischen Kampagnen.
- Verweise auf bereits bekannte U35/U36/U37-Befunde bei Bedarf, zähle keine Dopplungen als neue Entdeckungen. Nutze bestehende Architektur- und Testberichte gezielt.
- Nutzerpriorität: Gilde grundsätzlich fürs Erste abgeschlossen; bestehende Fehler beheben, Schwerpunkt danach auf freier Welt/Atlas, Erkundung, frei gewähltem Spielstil und später D/C/Schlachtfeldern. Keine neuen größeren Themen eröffnen.

## Untersuchung: breit, mit gezielter Vertiefung

Prüfe die tatsächlichen Spielerketten von einer Entscheidung über UI oder Freitext bis zum autoritativen Ergebnis, sichtbaren Feedback und einer sinnvollen nächsten Handlung. Betrachte auch alternative legitime Wege, nicht nur den Happy Path.

| Spielerfluss | Insbesondere Verknüpfungen prüfen |
|---|---|
| Welt / Atlas / Reise | Kartenebenen, Wissensstand, Auswahl von Gebieten/Orten, Route/Ankunft, PULSE, Unterbrechung und Weiterreise, Entdeckungen, Rückkehr; Welt ohne aktiven Gildenauftrag |
| Bevölkerung / spontane Erkundung / Jagd | feste Gefahren, bekannte Lebensräume, Spurensuche, freie Aktivitäten, Sichtbarkeit/Bedrohung/Stealth, Initiierung und Beendigung von Begegnungen; Alternativen zu Kämpfen |
| Kampf / Taktik | Vor-Initiative und aktiver Combat Composer, Zielwahl, Gruppen, Bewegung, Nichtbewegen, Reichweite, Waffe/Fähigkeiten/Nebenaktion, Reaktion, Ergebnisdarstellung, Ressourcen, Rückkehr zum Weltspiel; unterschiedliche Charakterbuilds |
| Dungeon / Stealth / Quests | Gate, bekannte/unbekannte Sektionen, Karte/Stufen/Weiter/Vorher, Schleichen/Alarm, Bounty vs. Clear, Boss/Guardian, Beute, Rückweg und Reset; legitime Zugänge sowie echte Hindernisse |
| Gilde / Aufträge / Progress | Board und Rangfilter, Annahme/Vertrag/Ortsziel, Zielhandlungen/Fortschritt/READY/Abgabe, Auszahlung/XP, Promotion/Powerstone, Wechsel zum nächsten Ziel ohne Questpflicht |
| Handel / Loot / Ausrüstung | Händler finden, Bestand/Preis/Verhandlung, Kaufen/Verkaufen/fehlende Mittel, Gegenstandsdaten/Vergleich, Ausrüsten/Skillkompatibilität, Effekte, Abrechnung und Rückkehr zur Szene |
| Charakter / Wachstum | Startentscheidungen, tatsächliche Attribut-/Waffen-/Skillnutzung, Insights, Passiv/Skill/Klassenentwicklung, Workshop und Hinweise, planbare aber flexible Builds, Erreichbarkeit ungewöhnlicher Pfade |
| Tageszeit / Rast / Weltzustand | vorhandene Zeitregeln, Ressourcen und Status, Rast/Erholung, Tageswechsel, ggf. Laden-/NPC-Zustand, Auswirkungen auf Reisen/Questfenster |
| UI / Engine / Narrator / Save | gemeinsamer Handlungsvertrag von HUD/Freitext, Sichtbarkeit/Feedback, mechanische Routine vs. Narration, Anschlussaktionen, Stale-State, Abbrechen/Retry/Save-Reload; Atlas/Bühne/Composer als zusammenhängende Bedienung |

Für jede dieser Ketten:
1. Erfasse bestehende Wege, UI-Einstiege und autoritative Handler kompakt; kennzeichne tatsächlich fehlende Funktion, fehlende UI-Anbindung, schwache Rückmeldung, absichtliche Regel, unvollständigen Übergang oder unbelegten Verdacht. Prüfe, ob dieselbe Funktion an anderer Stelle bereits existiert. Keine bloße Dateiliste oder theoretische Feature-Wunschsammlung.
2. Zeige konkrete Belege (Codepfad/Funktion, reproduzierbarer Weg, Originalfall oder gezielte Offline-Probe), Spielerwirkung und vorhandene positive Verbindungen. Keine behaupteten Browsertests ohne Browser.
3. Entwickle eine bevorzugte **kleinste kohärente Lösung**, die vorhandene Verträge/Handler wiederverwendet; alternative Lösung nur bei echter Designentscheidung. Prüfe auch Möglichkeiten, bestehende Funktionskombinationen besser auszunutzen, selbst wenn kein klassischer Bug vorliegt. Nicht neu erfinden, was schon existiert. Berücksichtige Nutzerwünsche und Architektur: Engine mechanisch autoritativ; Narrator freie gewöhnliche Szenen; keine zusätzlichen Bestätigungs-/Validierungsschleifen ohne belegten Bedarf.
4. Priorisiere nach Spielwirkung, Aufwand, Abhängigkeit und Regressionsrisiko. Ebene 'kleiner Anschluss/Komfort', 'kleine Regelentscheidung', 'größerer späterer Ausbau' trennen. Keine frei erfundenen Zeitaufwandsschätzungen in Stunden, relative Größe genügt. Keine kompletten System-Neuentwürfe, keinen Performance-/Code-Cleanup als Selbstzweck. 
5. Wo mehrere Probleme dieselbe Schnittstelle betreffen, bündle sie zu einem überschaubaren Folgepaket. Zeige klar, welche Erkenntnisse auch nach dem U37-Patch relevant bleiben und welche erst gegen dessen Ergebnis erneut abgeglichen werden müssen.

## Ergebnis / Abschlussgrenze

Erstelle auf `main` unter `recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/` einen kompakten, belastbaren Bericht `01_CLAUDE_AUDIT.md` mit:
- Stand, Umfang, tatsächlichen Prüfmethoden und Grenzen;
- Matrix der Spielerketten (vorhanden / gut verbunden / Lücke / nicht geprüft), funktionierenden Positivfällen, priorisierten **neuen** Befunden mit IDs MV-01 ff., Beleg, konkretem kleinem Vorschlag und passenden Akzeptanzfällen;
- Querverweisen auf U37-IDs statt Wiederholung der Review; gesondert markieren, welche bereits Codex zugeordnet sind und nicht noch einmal implementiert werden sollen;
- einer empfohlenen sinnvollen Reihenfolge kleiner Folgepakete, den wenigen wirklich nötigen Nutzerentscheidungen und explizit späteren Themen; schlankem Vorschlag für freie Welt/Atlas, keine neue Welt implementieren.

Zwischenstand nach erster Bestandsmatrix und nach wesentlichen Etappen auf main sichern, getrennte Dateien/Ordner von Codex; Remote-HEAD vor jedem Push prüfen, fremde Änderungen respektieren. Bei Abschluss Bericht vervollständigen und Commit/URL nennen. Keine Änderung an REVIEW.md durch Claude, keine Entscheidung/Registrierung von Ideen ohne Nutzerfreigabe. Kein Produktcommit, kein Patch, keine neue Release-Version, keine kostenpflichtigen Modellaufrufe, keine Massensimulation oder vollständige Release-Suite nur für Forschung. Nutze vorhandene Tests gezielt, wenn sie einen Befund wirklich klären. Beende, sobald die Spielerkette vollständig erfasst und die praktischen wichtigsten Lücken/Prioritäten belegt sind; keine endlose zweite Gutachterrunde.

**Modelleinstellung:** Claude Opus 5.5, Extra hoch (breiter Audit, gezielt tiefe Schlüsselbefunde), Ultracode aus, Schnellmodus aus; neuer Chat. Kein Produktimplementierungsauftrag.
