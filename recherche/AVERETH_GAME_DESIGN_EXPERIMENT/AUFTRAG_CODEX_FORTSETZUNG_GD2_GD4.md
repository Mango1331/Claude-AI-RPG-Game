# Avereth – Game-Design-Experiment fortsetzen (GD2–GD4)
**Auftrag für einen neuen Codex-Chat (Astra Ultra). Keine Produktintegration.**

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game

Übernimm Claudes unterbrochenes Game-Design-Experiment als Fortsetzungsauftrag. Ziel ist eine kreative Verbesserung von Spielspaß, Entscheidungsfreiheit, Progression und Zusammenspiel bestehender Mechaniken, nicht bloß eine weitere technische Architekturprüfung. Arbeite ergebnisoffen in vergleichbarer Tiefe und mit derselben evidenzbasierten, unabhängigen Gegenprüfung wie Claude. Eigene Arbeitsweise/Agenten-Workflows sind erlaubt; die Claude-spezifischen Skripte musst du nicht nachbauen.

## Einstieg (verbindlich)
Lies auf `main` vollständig:
- `01_ARBEITSWEISE_GPT_CODEX.md`, `02_DESIGN_KANON.md`, `03_AKTUELLER_PROJEKTSTAND.md`
- `recherche/AVERETH_GAME_DESIGN_EXPERIMENT/ZWISCHENBERICHT.md` (insb. §§4–11, Fortsetzung)
- `recherche/AVERETH_GAME_DESIGN_EXPERIMENT/02_BEFUNDE_UND_CHANCEN.md`
- `recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_ZWISCHENREVIEW_GD1.md`

Nutze außerdem die neun Linsenberichte und `linsen/gd1_results.json` sowie die vorhandenen Skripte, Protokolle und Rohdaten in `avereth-engine/tools/gd/`. Prüfe relevante frühere Fachpläne/Entscheidungen und Originalfälle, wenn sie einen Befund betreffen.

Verifiziere die Remote-Stände. Claude-Experiment: `experiment/avereth-game-design` bei `6e0a230938fd9d1bf48c1d73cb08e75806ac1021` (Basis .324). A0 aktuell .326 `0f4fcb4c42590e5da72e155bc881ac9ca50f0f91`, Branch `experiment/211-openrouter-helper-single-runner`. Nutze den zum Start neuesten technisch abgenommenen A0-Stand als Basis; originalen GD1-Checkpoint erhalten, auf eigenem Fortsetzungsbranch (z. B. `experiment/avereth-game-design-codex`) die vorhandenen GD1-Werkzeuge übertragen. Kein Überschreiben des Claude-Branches.

## 1. GD1 abschließen, nicht wiederholen
Nur die drei offenen Verifier Wirtschaft, Gilde und Welt nachholen. Gelesene und geprüfte Ergebnisse erhalten. Alte Befunde gegen aktuellen Produktstand abgleichen, widerlegte und inzwischen behobene Punkte markieren; die sieben Ergänzungen der GPT-Zwischenreview berücksichtigen.

## 2. GD2 – kreative Entwicklung und Auswahl
Den vorhandenen Ideenpool mit Claudes sechs Inspirationswinkeln vertiefen; vorhandene Mechaniken und Kanonentscheidungen verbinden statt viele neue isolierte Systeme zu erfinden. Bewerte unabhängig (Jury/Gegenkritik, ggf. parallele Agenten) nach Spielspaß, interessanten Entscheidungen, geringer Regel- und HUD-Last, sinnvoller Skalierung, Engine-Autorität, Integration und Testbarkeit.

Bevorzugte Themen sind Gegneridentität/Elite-/Boss-Verhalten, freie Welt und freie Jagd, besondere Beute und dynamische Ausrüstung, echte Build- und Skill-/Klassenentwicklung sowie flexible Questfamilien. Auch bisher übersehene Chancen suchen. Leichte Kämpfe als verdienter Power-Fantasy-Erfolg erhalten; kein PC-Level-Scaling, keine künstliche Verwaltung, keine pauschalen Klassen-/Waffenlocks oder Zwangsquestlimits. Diese Präferenzen sind keine Vorabfreigabe konkreter neuer Regeln.

Wähle begründet 3–5 aussichtsreiche Prototypen. Andere Ideen begründet ablegen oder späteren Rängen zuordnen. Offene Kanonentscheidungen als Varianten testen und dokumentieren, nicht eigenmächtig verbindlich entscheiden.

## 3. GD3 – praktische Prototypen und Simulation
Setze die gewählten Mechaniken tatsächlich experimentell um, nicht nur als Fachplan. Verwende die echte Engine und vorhandene dynamische Baukästen. Korrigiere die für diese Proben relevanten Harness-Fehler (insb. SIM-01–03 und GPT-GD1-Befunde); getrennte Builds/Taktiken, echte Entscheidungspunkte, valide Endzustände, gepaarte Seeds, F/E-Rangbänder und reproduzierbare Varianten. Vorher/nachher auch vollständige Spielabläufe von Atlas/Quest/Begegnung bis Kampf, Loot, Handel, XP/PP/Klassenentwicklung, Replay und Save/Reload prüfen, soweit die jeweilige Mechanik betroffen ist. Ergebnisse nach Klassen/Stilen, nicht nur aggregiert. Künftige C/D+-Skalierung anschlussfähig denken; keine vollständige S-Rank-Implementierung oder neue globale Balancekampagne. Teste nicht nur Siegquoten, sondern Handlungsalternativen, unterschiedliche Konsequenzen, Vorbereitung, Ressourcen, Erträge, Klickaufwand, Spielgefühl und unbeabsichtigte Fehlanreize. Variiere und verbessere Prototypen iterativ, verwerfe unbrauchbare Ansätze.

## 4. GD4 – unabhängige Prüfung und Abschluss
Eigene Gegenreview der Prototypen, Testmethoden und tatsächlichen Ergebnisse. Liefere auf `main` im bisherigen Forschungsordner:
- fortgeschriebene GD1-Prüfungen und GD2-Auswahl samt verworfenen Alternativen;
- GD3-Prototypenbericht, reproduzierbare Messergebnisse, lesbare Beispiel-Spielabläufe, Vorher/Nachher;
- GD4-Abschlussbericht: übernehmen/anpassen/verwerfen, konkrete Integrationspakete, Risiken, offene Nutzerentscheidungen, Links zu Commits/Skripten.

Regelmäßig Zwischenstände mit Anzahl und Art der Proben sowie Ergebnissen committen und pushen, damit ein Limitabbruch nichts verliert. Bestehende Berichte nicht überschreiben oder duplizieren; Ergänzungen sauber kennzeichnen. Produktbranch nicht verändern; Standalone-Client und Codex-Figuren/Animations-/Bühnen-Dateien gemäß Claudes Schranken nicht anfassen. Keine kostenpflichtigen Modellaufrufe und keine persönliche ST-Installation. Keine Produktintegration ohne ausdrückliche spätere Freigabe.

**Arbeite GD2–GD4 vollständig bis zum belastbaren Abschluss durch.** Nur bei echten Blockern oder unvermeidbarer Nutzerentscheidung nachfragen; bei offenen Designfragen reversible experimentelle Alternativen vergleichen. Nicht nach einer weiteren reinen Analyse aufhören.
