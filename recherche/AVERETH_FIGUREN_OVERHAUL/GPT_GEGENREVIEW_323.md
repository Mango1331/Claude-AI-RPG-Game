# Avereth .323 – GPT-Gegenreview der Figurenkorrektur und Integration

**19.12.2026 · Urteil: GO für persönliche Installation und Spieltest; der abgenommene Figuren-Overhaul ist technisch abgeschlossen. Keine neue Blockade gefunden.** Keine pauschale Balance-/Beta-Freigabe.

## Referenzen

- Dokumentationsstand vor diesem Review: main `e3a5af038c29e8a930775ff8bc472f4e4284e60e`.
- A0 `experiment/211-openrouter-helper-single-runner`: `cd2985d28ce861d1434055a5d26a191f50212e6b`, Remote-Vergleich mit diesem SHA identisch (0 ahead/0 behind), Manifest, package.json und ENGINE_VERSION .323.
- Ausgangsprodukt .322 `65b5d6212d204c3098549ac965643cc2df69a528`; .323 sechs Commits ahead, null behind, 57 geänderte Dateien (UI/Bühne, Tests, Werkzeuge, Version; keine Spielmechanik/Content-/Balanceänderung). Gegenüber dem gesichteten Experiment `eae07486c` zwei Commits und 13 Dateien. Figurenbranch `c116987b820c8a48d3b99bf9cda1f542ade9980b` plus reiner Versionscommit (drei Dateien). Andere Claude-Experimente nicht übernommen (Vergleich mit `experiment/avereth-open-architecture` zum damaligen SHA `598e0c2c`: gemeinsamer .322-Vorfahr, drei dortige Commits nicht enthalten). 
- Gelesen: [Codex-Integration](INTEGRATION_323.md), [ursprünglicher Gegenreview](GPT_GEGENREVIEW.md), Release/ST/Browser/Atelier-Belege. Alle 13 Dateien des Korrekturdeltas aus exaktem .323-Commit lokal bezogen und Blob-Hashes erfolgreich abgeglichen; selektives Arbeitsabbild aus vorheriger Gegenprüfung. Zwei aktualisierte JPGs ebenfalls gegen Git-Blob geprüft.

## FO-GPT-01 – geschlossen

Der alte Fehler (neue Skill-ID verdrängt individuelle Choreografie) ist behoben. `motionOf` projiziert eine kompatible, allowlist-geprüfte Katalogwurzel. `recipeFor` behält tatsächliche Skill-ID am Beleg und nutzt den Rezeptschlüssel für Geste, Untervariante, Klang, Element und Effektteile. Rang und Komplexität steigern die Intensität separat. Die aktuelle mechanische Form bleibt ausschlaggebend; Flächeneffekt und Charaktergeste sind getrennt. Schutz-/Schichtanteile werden ergänzt, Mehrfachschläge richten sich nach tatsächlich gebuchten Treffern. Das Atelier nutzt jetzt `battleScore` sowie denselben Rezept-/Effektbaukasten; seine Übungsmarke ist nominell, nicht Spielbuchung.

**Eigene Wiederholungsprobe mit realen developSkill/defineSkill, skillOf, motionOf und recipeFor:** 10/10 zuvor fehlerhafte F→E-Identitäten erhalten (Bell Catch, Wake Cut, Blind Angle, Folded Road, Forked Ember, Reedline Shot, Aimed Shot, Power Shot, Quick Slash, Flame Lance). Insbesondere Forked Ember weiterhin firebird/weave/fire/flame und Flame Lance weiterhin flame/lance/straight/fire. 

Ergänzende Produkttests umfassen mindestens 35 Rangnachfolger und 60 funktional veränderte Katalogtechniken, echte Lern-/Kampfbelege und gemeinsame Atelier-Projektion, zusätzlich freie generierte Techniken, Fläche→E, Munition, Schutz und ungeeignete Wurzeln. Nicht jede denkbare künftige freie Kombination besitzt eine individuell gezeichnete Spezialpose: sie nutzt die mechanisch passende generische Familie, sofern kein neues individuelles Rezept angelegt ist. Das ist zum vorgesehenen Baukasten passend.

## FO-GPT-02 – geschlossen für die Galerie

Neue Originalbilder `Runenbuch.jpg` und `Gruppe.jpg` gesichtet: Waybinder bei angezeigtem 1× vollständig im Bild, Gruppenfiguren kompakter und die sieben Namensfelder im gezeigten Beispiel getrennt. Gegenüber den alten Belegen klare Verbesserung. Codex-Browserbeleg erfasst zusätzlich Breiten 390/720/1360, mehrere Zeitpunkte bei 1× und elf Figuren in der Mischprobe. Kein eigenes Live-Browser-/Audio-Replay; keine erneute Geschwindigkeitsmessung vorliegend. Die frühere Performance-Beobachtung bei größeren Gruppen bleibt im persönlichen Spieltest sinnvoll.

## Testabgleich

| Prüfung | Ergebnis |
|---|---|
| Eigener lokaler Lauf: sieben stage-Testdateien (portraits, portraits_cast, recipes, resident, rig, rig_cast, combat_motion) sowie u38_chains, u38_bow_growth, n10_per | **86/86**, 5,78 s; unveränderte lokal fehlende scene-model.js vom exakten Remote ergänzt und Hash verifiziert. |
| Eigene gezielte F→E-Rezeptprobe (separat, keine zusätzlichen Release-Tests) | 10/10 |
| Eigene wiederholte Katalogprobe | 909/909 gezeichnet (303 Einträge × 3 Ränge); 64 Modellschlüssel, 16 verschiedene benannte Varianten, weiterhin 636 unterschiedliche SVG-Strings. |
| Codex gezielte Regression | 104/104, 15 Dateien, lokaler Entwicklungsstand vor Release, nicht mit Gesamtsuite addieren. |
| Codex Release | **1.245/1.245**, 179 Dateien, 194,440 s, .323 exakt `cd2985d28`, dirty:false, keine Auslassungen. |
| Codex ST 1.19.1 | **81/81**, 220 s, .323 exakt `cd2985d28`, diesmal dirty:false, 0 Seitenfehler, 63 lokale Mock-Anfragen. |
| Codex Galerie / Atelier | 912 Rangansichten, 86 Abläufe, 73 Treffer, 86 Vergleiche, 0 Seitenfehler; vier Atelier-Studien einschließlich beide Forked-Ember-Kontakte visuell belegt. |

Der vollständige Release-/ST-/Chromium-Lauf wurde nicht selbst wiederholt; Originalbelege und Commitbindung geprüft. Keine kostenpflichtigen Modellaufrufe und kein Eingriff in Produktcode. ZIP-Prüfsumme ist dokumentiert; ZIP-Inhalt und persönliche Installation nicht selbst geprüft.

## Empfehlung

.323 ist auf A0 integriert und für den nächsten persönlichen Spieltest geeignet. Die Figurenkorrektur ist keine offene Aufgabe mehr. Die beiden älteren, ausdrücklich separaten .322-Restbefunde (Razor Cut mit mechanisch ungeeignetem Runenbuch und widersprüchliches Skill-Stone-Aktivierungsfeedback) sind weiterhin offen; sie blockieren den normalen F/E-Test nicht und können zum nächsten Mechanik-Kleinstpatch. Keine neue Balance-Simulation dafür erforderlich. Die Galerie bietet nun zusätzlich 14 Beispiele unter Entwicklung & Rang E. Vollständigen Engine-Ordner .323 installieren (sieben alte Atlanten entfallen), lokale Version im ST prüfen. Keine automatische Aussage über den tatsächlich installierten privaten Stand.
