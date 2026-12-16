# Avereth – Roadmap nach 10B

**Strategischer Vorrat, keine Aufgabenliste oder Implementierungsfreigabe.** Den nächsten Schritt nennt [03](03_AKTUELLER_PROJEKTSTAND.md#nächste-schritte). Claim + State, Rangfundament, erste E-Implementierung, UI-Grundausbau und offene Reisearchitektur sind umgesetzt. Die bisher beauftragten Anteile von B/C/D/E/F/G/I und IMM sind bis .286 integriert; nicht alle Fachplanpakete sind umgesetzt. Maßgeblich für Einzelideen, Entscheidung und Besitzstand ist das [Register](ideenregister/REGISTER.md).

## Etappenfolge (historische Grundlagen und aktuelle Richtung)

Nutzerentscheidungen nach User31 und persönlicher UI-Prototypenprobe. Einzelne Implementierungen, Kosten und Übernahmen bleiben gesondert freizugeben. Keine automatische Wiederaufnahme des gesamten Ideenregisters.

| Etappe | Inhalt und Abschlussgrenze |
|---|---|
| 1 – Mechanikabschluss / Architektur-Spielabnahme | **Abgeschlossen:** User29/30-Korrekturen, [User31-Architekturfreigabe](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md#7-ausdrückliche-nutzerfreigabe--14122026), Mini-Patch inklusive REST-01 `d53ae656` [GPT-GO](testrun_10b/user-20261214-061727-289/GPT_MINIPATCH_REVIEW.md). Stealth und Klassenmechanik unverändert. |
| 2 – UI-Forschung / Designrichtung | **Abgeschlossen:** Claude Phase I/II, [Codex-Labor](recherche/AVERETH_UI_UX_LABOR_CODEX/README.md), [GPT-Review](recherche/AVERETH_UI_UX_LABOR_CODEX/GPT_REVIEW.md), [Nutzerwahl Bühne und sechs UI-Planungsvorgaben](recherche/AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md). Kein weiterer allgemeiner Forschungsauftrag; Detailgestaltung im Fachplan/bei Umsetzung. |
| 3 – P03-Fachplan | **Fachlich angenommen.** [Fachplan, GPT-Review §11 und Entscheidungen §12](recherche/AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md) mit gemeinsamer Positionslinie, relativer Rückzugsgrenze und drei GPT-Präzisierungen. |
| 4 – Reguläre .289-Basis | **Abgeschlossen.** Fast-Forward auf `d53ae656` am 14.12.2026 und [technische Konsolidierung in AP0](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md) auf `fdfc745a`. |
| 5 – P03-Implementierung | **Abgeschlossen (GPT-GO auf bc4de733).** [Kampfgeometrie, technische Abnahme, Restkorrekturen und Schnittstelle .290](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md). Die vollständige Bühne und die grafische Abnahme G20 gehören zu Etappe 6. |
| 6 – UI-Experiment | Erste große UI-Phase abgeschlossen zur persönlichen Spielprobe: [IV Plus](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md). Aktuelle Freigaben ausschließlich in [03](03_AKTUELLER_PROJEKTSTAND.md). Weitere UI-Arbeit als Pflege und gezielte Forschung. |
| 7 – Größere Spiel- und Designetappen | Schwerpunktwechsel zu Spielinhalten, zunächst Weltkarte und Quests; parallel Charakter-/Fähigkeiten-/Ausrüstungsforschung. Siehe [aktuelle Arbeiten in 03](03_AKTUELLER_PROJEKTSTAND.md) und [Diskussionsstand](recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md). Weitere Progressions-/Contentabschnitte bleiben Optionen; D+ gesondert freizugeben. |

**Nächste Fachplanfolge (17.12.2026, keine Implementierungsfreigabe):** getrennte Pläne Kampf und Handel, GPT-Gegenreviews, kompakte gemeinsame Schnittstellenklärung mit Ausrüstung (ENT-498). Empfohlene Umsetzungsreihenfolge: Kampf → Handel → mechanische Ausrüstung → gemeinsame technische und natürliche Abnahme. Danach gezielte technische Konsolidierung von Altcode, Doppellogik, unnötigem Formulierungshardcoding, Fallbacks, veralteten Tests und Prompt-/Kontextlast. Kein Rewrite funktionierender Systeme nur wegen Zeilenzahl. [Aktueller Beauftragungsstand in 03](03_AKTUELLER_PROJEKTSTAND.md) · [Rechercheindex](recherche/README.md).

Keine erneute allgemeine Architektur-/P03-Serie ohne belegten Bedarf. UI-Designexperimente sind Teil der tatsächlichen Produktentwicklung, keine vorgelagerte reine Forschungsphase. Reguläre Übernahme und formale technische Abnahme bleiben getrennt. Keine konkurrierenden Produktänderungen; P03 abgeschlossen, UI isoliert entwickeln. Historische Vorstufen bleiben als Quellen erhalten.

## Strategischer Restvorrat

| Richtung | Entscheidung erst nach / Restvorrat |
|---|---|
| **Freigegebene Grundlage: neue Architektur und Weltgedächtnis** | ENT-409–417; §13 und [Nutzerfreigabe §14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) beschlossen und experimentell umgesetzt. Dauerhafte Orte/NPCs, keine gewöhnliche Micro-Geografie, robuste Fortsetzung. Weiterentwicklung nur nach konkreter Beauftragung. |
| Größerer Weltbestand | Schlankes hybrides Gerüst übernommen. Atlas ENT-478/479: [Kontinententwurf](recherche/AVERETH_WELTERWEITERUNG_PHASE_1/README.md), weitere Arbeit gemäß 03. WELT-13/23/25/28/33, NPC-02. Forschung ist keine Produktfreigabe. |
| Vereinfachte Wirtschaft | Einheitswährung Gold und gemeinsame HUD-/Freitext-Angebote für Standardwaren, kreative Waren und Dienste beschlossen (§13.2.3, ENT-417); keine Neubalance, keine Lagerwirtschaft. Gegenangebotsschutz und institutionelle Gebühren bleiben. Im Experiment erprobt, weiterführende E1/E2/E4–E6 zurückgestellt (ENT-441). |
| Spielkontinuität | Aktueller persönlicher Test siehe [03](03_AKTUELLER_PROJEKTSTAND.md). Szenenabgänge, dauerhafte Ortsidentität statt vergänglicher Spuren und Phantom-Entitäten als Beobachtungen, keine neuen Aufträge. E4b bleibt gesperrt. Frühere Reiseentscheidungen ENT-402–408 dokumentieren .287, technische Umsetzung für neue Richtung nicht bindend. |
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
