# Avereth – Roadmap nach 10B

**Strategischer Vorrat, keine Aufgabenliste oder Implementierungsfreigabe.** Den nächsten Schritt nennt [03](03_AKTUELLER_PROJEKTSTAND.md#nächste-schritte). Claim + State, Rangfundament, erste E-Implementierung, UI-Grundausbau und offene Reisearchitektur sind umgesetzt. Die bisher beauftragten Anteile von B/C/D/E/F/G/I und IMM sind bis .286 integriert; nicht alle Fachplanpakete sind umgesetzt. Maßgeblich für Einzelideen, Entscheidung und Besitzstand ist das [Register](ideenregister/REGISTER.md).

## Beschlossene Etappenfolge, aktualisiert am 14.12.2026

Nutzerentscheidungen nach User31 und persönlicher UI-Prototypenprobe. Einzelne Implementierungen, Kosten und Übernahmen bleiben gesondert freizugeben. Keine automatische Wiederaufnahme des gesamten Ideenregisters.

| Etappe | Inhalt und Abschlussgrenze |
|---|---|
| 1 – Mechanikabschluss / Architektur-Spielabnahme | **Abgeschlossen:** User29/30-Korrekturen, [User31-Architekturfreigabe](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md#7-ausdrückliche-nutzerfreigabe--14122026), Mini-Patch inklusive REST-01 `d53ae656` [GPT-GO](testrun_10b/user-20261214-061727-289/GPT_MINIPATCH_REVIEW.md). Stealth und Klassenmechanik unverändert. |
| 2 – UI-Forschung / Designrichtung | **Abgeschlossen:** Claude Phase I/II, [Codex-Labor](recherche/AVERETH_UI_UX_LABOR_CODEX/README.md), [GPT-Review](recherche/AVERETH_UI_UX_LABOR_CODEX/GPT_REVIEW.md), [Nutzerwahl Bühne und sechs UI-Planungsvorgaben](recherche/AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md). Kein weiterer allgemeiner Forschungsauftrag; Detailgestaltung im Fachplan/bei Umsetzung. |
| 3 – P03-Fachplan | **Nächster Auftrag:** Codex auf fester Referenz `d53ae656`, ENT-307/455 gezielt wieder aufnehmen; gemeinsames relatives Distanzsystem, Entkopplung von Gruppenregeln, Kampfbühnen-Schnittstelle einschließlich beidseitiger Positionen. Nur Planung und isolierte Proben; keine Produktimplementierung. GPT-Gegenreview und Nutzerentscheidung folgen. |
| 4 – Technische Konsolidierung | Historische offene Replay-Abweichungen sachlich abnehmen, Abschlussstand vollständig technisch prüfen, Referenzrebase nach Abnahmeregel, reguläre Übernahme nur mit ausdrücklicher Freigabe. Kann unabhängig von Planungsarbeiten erfolgen; muss vor Produktintegration abgeschlossen sein. |
| 5 – UI-Fachplan | Nach P03-Planreview und Nutzerentscheidung: gewählte Bühne, Nutzerfeedback, gemeinsame Kampf-/UI-Schnittstelle und Bestandsschutz. Betroffene alte UI-Regeln mit Nutzerentscheidungen abgleichen, Register ordnungsgemäß pflegen. ST beibehalten, portable Komponenten. Keine Implementierungsfreigabe durch Fachplan. |
| 6 – Gemeinsamer Kampf-/UI-Umbau | Nach technischer Übernahme und ausdrücklicher Fachplan-/Implementierungsfreigabe in abgestimmten Etappen. Ein autoritativer Aktions- und Buchungspfad, keine zweite mechanische Wahrheit. Gezielte Bedienproben und persönlicher Grundsystem-Usertest. |
| 7 – Größere Spiel- und Designetappen | Schwerpunktwechsel zu Wirtschaft, Questfamilien, Dungeons, F/E-Spielgefühl und E-Rang-Ausbau; danach D-Rang und weitere Progressions-/Contentabschnitte. D+ bleibt bis zur eigenen Freigabe gesperrt. |

Keine neue allgemeine Architektur- oder UI-Forschungsserie. Planungsartefakte auf main und feste Produktreferenzen verwenden, nicht konkurrierend Produktcode ändern. Persönliche Spieltestfreigabe, Mini-Patch-GO und formale Produktübernahme bleiben getrennt. Die historische Etappenfolge vom 13.12. ist im [vorigen Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7c063670dd6a2a4e715c3cd5ea2d24108090db36/07_ROADMAP_NACH_10B_ENTWURF.md) erhalten.

## Strategischer Restvorrat

| Richtung | Entscheidung erst nach / Restvorrat |
|---|---|
| **Freigegebene Grundlage: neue Architektur und Weltgedächtnis** | ENT-409–417; §13 und [Nutzerfreigabe §14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) beschlossen und experimentell umgesetzt. Dauerhafte Orte/NPCs, keine gewöhnliche Micro-Geografie, robuste Fortsetzung. Weiterentwicklung nur nach konkreter Beauftragung. |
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
