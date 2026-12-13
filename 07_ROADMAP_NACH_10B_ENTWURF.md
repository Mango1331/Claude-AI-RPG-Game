# Avereth – Roadmap nach 10B

**Strategischer Vorrat, keine Aufgabenliste oder Implementierungsfreigabe.** Den nächsten Schritt nennt [03](03_AKTUELLER_PROJEKTSTAND.md#nächste-schritte). Claim + State, Rangfundament, erste E-Implementierung, UI-Grundausbau und offene Reisearchitektur sind umgesetzt. Die bisher beauftragten Anteile von B/C/D/E/F/G/I und IMM sind bis .286 integriert; nicht alle Fachplanpakete sind umgesetzt. Maßgeblich für Einzelideen, Entscheidung und Besitzstand ist das [Register](ideenregister/REGISTER.md).

## Beschlossene Etappenfolge ab 13.12.2026

Nutzerentscheidung zur weiteren Planung nach dem großen User29-Patch (.288). Diese Reihenfolge konkretisiert die Roadmap; einzelne Produktaufträge, Fachentscheidungen, Kosten und Freigaben bleiben gesondert. Keine automatische Wiederaufnahme des gesamten Ideenregisters.

| Etappe | Inhalt und Abschlussgrenze |
|---|---|
| 1 – Restkorrekturen .288 | Nur GPT-U29-01–03 aus dem [Implementierungsreview §13](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md#13-unabhängiger-gpt-implementierungsreview--13122026), gezielte Regressionstests und kurze unabhängige Diffprüfung. |
| 2 – Architektur-Spielabnahme | Persönlicher Usertest auf dem korrigierten Experimentstand. Ziel: die neue Architektur und die bisherigen Mechanikverbesserungen als aktuelle Grundlage durch den Nutzer freigeben. Tatsächliche wesentliche Spielblockaden/Schutzfehler beurteilen; keine allgemeine neue Optimierungsschleife. Technischen Stand und Freigabe ausdrücklich dokumentieren, reguläre Übernahme gesondert absichern. |
| 2a – UI-Design parallel | Eigener Claude-Chat in der Rolle Game-UI-/UX-Designer, nicht Entwickler. Bestehende Spieloberfläche und Spielabläufe untersuchen, visuelle Konzepte für intuitivere, schönere, übersichtlichere Bedienung entwickeln, Nutzerwahl und Designplan vorbereiten. Keine Produktimplementierung. |
| 2b – Kampfdistanz-Fachplan parallel | Gesonderter Planungsbranch, auf festgehaltener aktueller Produktreferenz. P03/ENT-307/ENT-455 erneut gezielt als eigenständige Etappe planen: gemeinsames relatives Bandsystem für Solo-, Party- und Helferkämpfe; Distanzgeometrie von Gruppenregeln entkoppeln. P03 war nur aus dem User29-Patch wegen hohen Mehraufwands ausgeschlossen. Keine Produktimplementierung im Planungsauftrag. |
| 3 – Gemeinsamer Kampf-/UI-Umbau | Nach Architektur-Spielabnahme, abgestimmtem Design, geprüftem Kampfdistanz-Fachplan und ausdrücklicher Implementierungsfreigabe zusammenhängend umsetzen. Gemeinsame Schnittstelle für Entfernungen, Aktionen und Vorschau; UI darf keine zweite mechanische Wahrheit erzeugen. Design- und Planungsartefakte auf getrennten Arbeitsständen halten; Produktintegration erst danach. |
| 4 – Abschließender Grundsystem-Usertest | Technische Prüfung und unabhängiger Review des gemeinsamen Umbaus, danach persönlicher Usertest mit Ziel der Nutzerfreigabe von Architektur, einheitlicher Kampfgeometrie und neuer UI als konsolidierter Grundlage. Tatsächliche Freigabe nicht vorwegnehmen. |
| 5 – Größere Spiel- und Designetappen | Schwerpunktwechsel zu Wirtschaft, Questfamilien, Dungeons, F/E-Spielgefühl und E-Rang-Ausbau, anschließend D-Rang und weiteren Progressions-/Contentabschnitten. Konkrete Reihenfolge innerhalb dieses Vorrats und Fachumfang jeweils gesondert entscheiden; D+ bleibt bis zur eigenen Freigabe gesperrt. |

Die beiden Planungsstränge laufen organisatorisch parallel zum persönlichen Architekturtest, nicht als Hintergrundauftrag an GPT und nicht als konkurrierende Produktänderungen. Relevante neue Spielbefunde fließen vor der gemeinsamen Umsetzung ein. Die nachfolgenden historischen Vorräte bleiben erhalten; sie sind keine zusätzlichen Pflichtaufgaben vor Etappe 4. Alte offene Replay-Abweichungen bleiben dokumentiert und sind bei einer regulären Produktübernahme nach der geltenden Abnahmeregel zu behandeln; persönliche Spieltestfreigabe und formale Produktübernahme sind nicht dasselbe.

## Strategischer Restvorrat

| Richtung | Entscheidung erst nach / Restvorrat |
|---|---|
| **Aktueller Schwerpunkt: neue Architektur und Weltgedächtnis** | ENT-409–417; §13 und [Nutzerfreigabe §14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) beschlossen und experimentell umgesetzt. Dauerhafte Orte/NPCs, keine gewöhnliche Micro-Geografie, robuste Fortsetzung. Weiterentwicklung nur nach konkreter Beauftragung. |
| Größerer Weltbestand | Schlankes hybrides Gerüst im Experiment; großer Atlas, Namensindex und Welterweiterung nach Architekturabnahme. WELT-13/23/25/28, NPC-02. Kein Contentauftrag. |
| Vereinfachte Wirtschaft | Einheitswährung Gold und gemeinsame HUD-/Freitext-Angebote für Standardwaren, kreative Waren und Dienste beschlossen (§13.2.3, ENT-417); keine Neubalance, keine Lagerwirtschaft. Gegenangebotsschutz und institutionelle Gebühren bleiben. Im Experiment erprobt, weiterführende E1/E2/E4–E6 zurückgestellt (ENT-441). |
| Spielkontinuität | Persönlicher User28-Test siehe [03](03_AKTUELLER_PROJEKTSTAND.md). Szenenabgänge, dauerhafte Ortsidentität statt vergänglicher Spuren und Phantom-Entitäten als Beobachtungen, keine neuen Aufträge. E4b bleibt gesperrt. Frühere Reiseentscheidungen ENT-402–408 dokumentieren .287, technische Umsetzung für neue Richtung nicht bindend. |
| E-Spielgefühl und Wirtschaft | Natürliche Spieltests und E-Erfahrung; E2 obere F-Dungeons, E-Kalibrierung, Klassen/Ausrüstung/Wirtschaft. PROG-01/02, HANDEL-*. [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md). |
| D–S | E-Erfahrung, gesonderte Rangfreigabe, qualitative Rang- und Fähigkeitsentwicklung (Forschung J). D+ nicht freigegeben. |
| Abenteuerfamilien und Entdeckungen | Ankerkern/D1a Besitzstand; D1b–D3, Schutz/Rettung, Lieferung/Eskorte und weitere G-/I-Pakete nur gesondert. QUEST-*, WELT-*, PLAN-*. |
| Weltleben, NPC und Party | B1/B2 und C-0 bis beauftragte C-3-Anteile im Produkt; B Paket 3, C-3 Schritt 3.4/C-4 nach tatsächlichen Befunden. NPC-*, PARTY-*, WELT-*. |
| Performance/Langzeit | F5a/F5b und F12-1 umgesetzt; F12/F6, Provider-/Prompt-/Hostmessung und Extractor-Latenz nur bei belegtem Nutzen. TECH-*. |
| UI / audiovisuelle Atmosphäre | E0–E10 und IMM umgesetzt; manuelle Medienprüfung noch offen. Weitere UI-Ideen nur nach Nutzenentscheidung; Dungeon-Dichte, Skill-Stone-Angebote und NPC-Feinheiten getrennt bewerten. UI-*, UI-I1–I8. |

**Langfristiges Endgoal (unverbindlich):** [Eigenständiges animiertes 2D-RPG](08_ENDGOAL.md). Keine aktuelle Aufgabe oder Architekturvorgabe.

## Forschungsvorrat A–G (30.11.2026)

Historischer Anker, erweitert um H–J. Die früheren Forschungsstartpakete sind abgeschlossen bzw. historische Vorschläge, **keine aktuell laufenden Aufträge**. [Forschungs-/Fachplanquellen](recherche/README.md#fachquellen-für-spätere-aufträge) mit Status im Register.

| ID | Fachgebiet |
|---|---|
| A | UI und Bedienung – Grundprüfung abgeschlossen; konkrete Usertestbefunde statt Voll-Audit |
| B | Lebendige Welt und PULSE |
| C | NPC-Tiefe, Beziehungen und Begleiter |
| D | Abenteuerfamilien und Questarchitektur |
| E | Progression, Klassen, Wirtschaft und Balance |
| F | Performance, Kontext und Langzeitstabilität |
| G | Spielvielfalt und Weltanker |
| H | Ideen- und Entscheidungsinventur – abgeschlossen, [Register](ideenregister/README.md) |
| I | Weltgestaltung, Geografie und Content |
| J | Langzeitprogression und qualitative Rangentwicklung D–S |

### Startpakete für getrennte Forschungsaufträge

Die historischen Startpakete vom 30.11. bleiben in der [damaligen Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/07_ROADMAP_NACH_10B_ENTWURF.md#startpakete-für-getrennte-forschungsaufträge) erhalten. Nur neue, vom Nutzer beauftragte Untersuchungen; vor Beginn Remote-HEAD und tatsächlichen Besitzstand abgleichen. Bereits geprüfte Fragen nicht ohne neue Evidenz wiederholen. Arbeitsweise, Modelle und Abnahme nach [01](01_ARBEITSWEISE_GPT_CODEX.md). Kein eigener Budget- oder Produktauftrag.

## Historische Planung

<a name="2-npc-kontinuität--neue-fachliche-reihenfolge"></a>

[Vorige vollständige Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/07_ROADMAP_NACH_10B_ENTWURF.md) · [Roadmap vor Forschung H](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md) · [Fachplanarchiv](patch_plans_10b/README.md) · [Ideenübersicht](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md).
