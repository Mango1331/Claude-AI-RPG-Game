# Avereth – unabhängiger GPT-Gegenreview Figuren-Overhaul (19.12.2026)

## Urteil

**GO für die visuelle Nutzersichtung, noch kein GO zur unveränderten Produktübernahme.** Das Experiment erfüllt den grundlegenden Auftrag sehr gut: gemeinsamer artikulierter Baukasten, Monsterformen samt Elite/Boss, neue Bogen- und Spellchoreografien, tatsächlich interaktive Vergleichsgalerie. Eine für unser Wachstumssystem relevante Integrationslücke (FO-GPT-01) sollte vor Übernahme korrigiert werden. Kein Eingriff in Produktcode, Balance, laufende Claude-Experimente oder Freigabestand.

## Referenzen und Umfang

- main vor Dokumentation: `678fc3f29c2366ec1d4e8edcceb6973c9e7fec1d`.
- A0: `65b5d6212d204c3098549ac965643cc2df69a528`, Engine .322.
- Produkt: `45196ba6865d5080137e69155ee7241b42085534` auf `experiment/figure-overhaul`.
- Geprüfter Experiment-HEAD: `eae07486c83cbdcdc78b4c630d1b35ea83227795`. Git-Vergleich Produktcommit -> HEAD bestätigt ausschließlich fünf Dateien in tools/figures; kein späteres Produktdelta. A0 -> HEAD: 54 Dateien, Produktänderungen in UI/Bühne sowie Tests/Werkzeuge, keine mechanische Neubalancierung.
- Gelesen: vollständiger Codex-Bericht, Katalog, gespeicherte Release-, ST-, Browser- und Messbelege; gezielte Codeprüfung von Projektion, Rigs, Rangformen, Rezepten, Kampftimeline und Galerie. 46 Textdelta-Dateien aus Git gegen Blob-Hashes kontrolliert, Tests in selektivem lokalem Abbild ausgeführt; keine vollständige Neuinstallation. Fünf Original-Galerie-Screenshots visuell gesichtet. Kein eigener Browserlauf (Chromium-Binary fehlt lokal), keine eigene Film-/Tonbeurteilung, keine kostenpflichtigen Modellaufrufe.

## Eigenprüfung

| Probe | Ergebnis |
|---|---|
| 6 Testdateien: stage_portraits, stage_portraits_cast, stage_recipes, stage_resident, stage_rig, stage_rig_cast | 36/36 grün, 4,30 s; fehlende unveränderte Abhängigkeiten des lokalen selektiven Abbilds aus Git ergänzt, danach vollständig grün. |
| Alle 303 Katalogeinträge, unabhängiger Aufruf rig/rigType pro Rang | 909/909 gezeichnet, kein unbekannter Schlüssel gegenüber Katalog, keine NaN/undefined, je Eintrag drei unterschiedliche SVGs, 64 Modellschlüssel, 636 byteverschiedene SVGs insgesamt. Das ist keine Zahl eigener Anatomien. |
| 16 benannte Begegnungen | 16 verschiedene SVGs (guard als elite, boss als boss); jeweils identisches SVG bei vorliegender Art bzw. nur öffentlichem Namen und Rang. Der Einzeltest beweist die Namensauflösung, nicht eine komplette echte Dungeonreise. |
| E-Rang-Nachfolger von 10 Techniken | 10/10 mit realem developSkill('rank') und defineSkill erstellt und über skillOf und motionOf/recipeFor ausgewertet. 10/10 verlieren mindestens ein charakteristisches Rezeptmerkmal; bei zwei Magietechniken sogar Element/Fx-Verhalten. Details FO-GPT-01. |
| Codex-Release-Beleg | 1.241/1.241, 179 Dateien, 180,076 s, sauberer Produktcommit. |
| Codex-ST-Beleg | 81/81, 206 s, ST 1.19.1, 63 lokale Mock-Anfragen, 0 Seitenfehler. dirty:true; späterer Commitvergleich stützt die Werkzeug-only-Erklärung, beweist aber nicht den damaligen uncommitted Workspace. |
| Codex-Browserbeleg | 912 Rang-Auswahlen inkl. unbekannter Ersatzfigur, 16 Darsteller, 72 Abläufe mit 61 Treffern, 72 Alt-Neu-Vergleiche, gemischte Szene 11 Figuren, drei Breiten, 0 Seitenfehler. Kein natürliches Spielverhalten und keine ästhetische Vollprüfung. |

## FO-GPT-01 – Charakteristische Animationen bei dynamischer Skillentwicklung erhalten (P1, vor Integration)

**Reproduziert.** Die Renderprojektion `combat-timeline.js:combatResult` und Ateliermodell nutzen `motionOf(skill)`. Obwohl der validierte Runtime-Skill `base_skill` trägt, erhält das Bewegungsrezept ausschließlich die neue ID und generische mechanische Form. `combat-recipes.js:design/recipeFor` wählt feste Posen, Untervarianten und die zwei Feuervarianten nur anhand der konkreten ID. Rank-E-Evolution ersetzt diese ID durch die neue dynamische ID. Für die reinen Rangnachfolger bleiben Kernmechanik und Waffengebundenheit bestehen, die visuelle Identität jedoch nicht.

| Wurzel | F | E-Nachfolger |
|---|---|---|
| Bell Catch | guard/bell, rim | guard, Standard-Sound |
| Wake Cut | guarded/wake | guarded ohne Variante |
| Blind Angle | dodge/blind | generisches dodge |
| Folded Road | blink/fold | generisches blink |
| Forked Ember | bolt/dive, fire, firebird/weave, flame | bolt, arcane, bolt/arc, bolt-Sound |
| Reedline Shot | bow/reed | bow/draw |
| Aimed Shot | bow/aim | bow/highBow |
| Power Shot | bow/power | bow/highBow |
| Quick Slash | quick | strike |
| Flame Lance | flame/fire/lance | bolt/arcane/bolt |

Repro aus dem Engine-Verzeichnis: `c=await loadProductContent(); g=new Game(c); g.input('Mage');` Für jede ID `base=c.skills.get(id); r=developSkill(g.state,c,base,'rank',{origin:{kind:'evolution'}}); d=defineSkill(g.state,c,r.def); d.events.forEach(e=>applyEvent(g.state,e)); k=skillOf(c,r.def.id,g.state)`. Mit `recipeFor({kind:k.attack?'attack':'skill',skill:k.id,motion:motionOf(k),band:k.range?.band},{kind:'pc',weapon:'bow'},[])` gegen analoges F-Rezept vergleichen. Dies prüft die tatsächliche Runtime-Definition und Rendering-Entscheidung, nicht die Ausführbarkeit einer hypothetischen Waffenkombination; verwendete Werkzeugangabe beeinflusst die untersuchten spezialisierten Rezeptentscheidungen nicht.

**Korrektur:** Visual lineage aus dem validierten, öffentlichen/ausgeführten Runtime-Skill als eng erlaubten Rezeptschlüssel projizieren (keine private NPC-Definition, keine Freitext-Schlüssel). Bei reiner Rang-/Wertentwicklung charakteristische Choreografie, Farbe, Klang und Projektil beibehalten, mit Rang/Komplexität angemessen skalieren. Bei funktionalen Erweiterungen (Fläche, Bewegung, Zahl tatsächlich gebuchter Treffer, etc.) nur kompatible Komponenten erben; tatsächliche Mechanik/Belege haben Vorrang. Nicht blind die alte ID an die Stelle der neuen setzen. Einheitlich in Kampf und Atelier/Preview. Regressionstests für alle sechs neuen Stile, drei verschiedene Bogenvarianten sowie repräsentative alte/dynamische Skills; echte Kampfbelege und mindestens eine funktional veränderte Weiterentwicklung. Kein Balancepatch.

## FO-GPT-02 – Sichtungsqualität / Performance (P2, kein systemischer Blocker)

Die fünf Bilder zeigen eine kohärente, kantige, stärker stilisierte Figurenwelt. Greifvarianten sind tatsächlich über Umriss und Schmuck unterscheidbar; der alte Bär wirkt malerischer als die neue Figur. Das ist ein grundsätzlicher künstlerischer Trade-off, nicht automatisch ein Rückschritt: die neue Figur ist für aktive Bewegung sinnvoller. Bei gemischter Gruppe stehen Greifen sehr eng, Beschriftungen überlagern die Figuren teilweise. Im Runenbuch-Screenshot ist die Figur in der Ensembleansicht bei angezeigtem 1,0x am unteren Bildrand abgeschnitten; bitte Galerie-Skalierung und vollständige Figur bei Standardzoom im Browser nachsehen. Keine Behauptung, dass dies in der Produktbühne ebenfalls passiert. Animationsfluss, Timinggefühl und Sound muss Nutzer in der HTML-Datei bzw. einem Testlauf sichten.

Performance ist weitgehend stabil, nicht nachweislich schneller: Codex Messung Trio 56,8 -> 56,5 fps, Gruppe 56,5 -> 55,4, Menge 57,8 -> 56,8; bei sechs Figuren Layout+Style 185,92 -> 393,53 ms, einzelne Frame-Lücken bis 183 ms. Wiederholte Duelle in umgekehrter Reihenfolge ergeben Median ca. 57,1 -> 56,2 fps, variable Reiseergebnisse. 120 Wechsel: 7 Knoten, 0 Listener/Tracks am Ende, Heap 5,55 -> 5,83 MiB bzw. 6,03 -> 6,41. Keine Leak-Behauptung, aber größere SVGs sind nicht kostenlos. Entfernte sieben alte Atlanten laut Bericht 13,5 MiB. Aufgrund bereits beobachteter Ruckler im persönlichen Spieltest bei großen Gruppen bewusst auf schwächerem/echtem Nutzergerät beobachten. Keine spekulative Optimierungsrunde erzwingen.

## Empfehlung nächsten Schritts

1. Nutzer öffnet die [Sichtung.html](./Sichtung.html), vergleicht insbesondere Greif, Wolf, Skelett, Power/Twin Shot, Bell Catch, Folded Road, Forked Ember mit A0. Die Galerie ist auch für spätere Arbeiten ein sehr gutes Werkzeug. Keine 303 eigenständigen Monster versprechen: 64 Typen plus unbekannte Form, systematischer Baukasten.
2. FO-GPT-01 kleiner gezielter Patch auf dem Experimentbranch; FO-GPT-02 Galerie-Abschneiden gegebenenfalls parallel minimal korrigieren. Erneute betroffene Node-Tests plus fokussierter Browservergleich, danach Produktfreigabe klar versionieren und mit dem tatsächlichen aktuellen Produktbranch auf Konflikte prüfen. Keine Vermischung mit unabhängigem Claude-Experiment; Nutzer entscheidet danach.
3. Keine neue Modell-/Balance-Simulation für diese reine Darstellungsebene nötig. Vollständigen Release/Host-Test auf dem finalen integrierten Stand ausführen, nicht als Ersatz für die gezielte visuelle Sichtung.

**Fazit:** Codex hat mit dem modularen Figurenrepertoire eine erheblich bessere Grundlage für unsere künftigen Ränge und Erweiterungen geschaffen. Den Übergang F -> E unbedingt mitnehmen, damit die visuelle Identität der flexibel entwickelten Klasse nicht wieder auf Standardanimationen schrumpft.
