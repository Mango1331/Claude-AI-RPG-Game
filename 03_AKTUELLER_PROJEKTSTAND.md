# Avereth Engine – aktueller Projektstand

**30.11.2026 · Build 4.3.0-c.6.6.276 · UI-Ausbau E0–E10 abgeschlossen und konsolidiert · technischer Abnahmebericht und unabhängiger GPT-Diffreview: GO mit Beobachtungsvorbehalten · Nutzerentscheidung: nächste persönliche Testkampagne User21 auf .276 neu beginnen; parallel gesonderte Claude-Forschung A–H. Keine Beta, kein Produktmerge.**

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) |
| Abgenommener Produktstand .276 | [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (Branch-Kopf danach nur Party-Smoke) |
| Persönlicher Test | User21: .276, **neue Kampagne**; noch keine Originale/Messwerte eingegangen |
| Letzte frühere Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Abnahme und Installation .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md): B1–B8, C1/C4 korrigiert; berichtete Node-Suite 3829/3829, 13 gezielte Host-Modi (ST 1.19.1), neue Mock-Kampagne 36/36, Revision 313/313. Standard 393/398: fünf bekannte veraltete NPC-Prüfungen; Wiederholung bei ST-Speicherrennen/Timeout dokumentiert.
- [Unabhängiger GPT-Diffreview .276](recherche/AVERETH_276_GPT_DIFFREVIEW.md): GO, keine eigene erneute Laufzeitabnahme; zusätzliche GPT-Beobachtungspunkte.
- [UI-Gesamtabnahme .275](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) und [Fable-/Opus-Gegenreview .275](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md): abgeschlossene große Grundlagenprüfung, nicht erneut beauftragt. Historische Meilensteine, Fachpläne und Proben im [Archiv](recherche/archiv/README.md).
- [Design-Kanon](02_DESIGN_KANON.md): D9 und F2 einschließlich .276; [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md): keine versionsübergreifende Save-Pflicht vor ausdrücklicher Beta, neue Kampagne je Build und gültige Mechaniktests.
- [E-Rang-Entscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) und [Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md): Balance und natürliche Progression weiterhin beobachten.

## Nächste Schritte

1. **User21:** [Installation §7](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#7-installation-für-eine-neue-persönliche-kampagne-auf-276). Ordner `avereth-engine/` vollständig ersetzen, Description aus `content/narrator/Avereth_Narrator_Contract_v4.txt` übernehmen, ST 1.19.0/1.19.1; Preset, Lorebook, Regex und andere Kartenfelder unverändert. Sicherungen behalten, **neuen Chat** beginnen. Status `4.3.0-c.6.6.276`, Vertrag current prüfen.
2. Natürlich spielen: Bedienfluss, Zugkarte, Klickschutz, Inventar, NPC/Party, Reisen/D9/F1, Ränge, Lernen, Wirtschaft und Weltleben. [Beobachtungen .276 §6](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte) und [GPT-Review](recherche/AVERETH_276_GPT_DIFFREVIEW.md). Offene R3/R4 bleiben erhalten; kein automatischer Patch.
3. Gleichzeitig [Forschungsvorrat A–H](07_ROADMAP_NACH_10B_ENTWURF.md): einzelne unabhängige Analyseaufträge auf fixem .276-Checkout. **H ist abgeschlossen** (30.11.): Ergebnis ist das gemeinsame [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md), Pflege nach [01](01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister). B, F und D laufen bzw. folgen, C nach Kapazität. Keine Produktänderungen, keine zusätzlichen echten Providerrequests. Opus Extra hoch, Ultracode aus.
4. User21-Originale und Feedback nach [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; [Messungen](testrun_10b/durchschnittsmessungen/README.md) getrennt erfassen. GPT- und unabhängiger Gegenreview, danach gemeinsame nächste Patchentscheidung.
5. E11 (UI-18), G1 (PLAN-03) und die separate echte Narrationsprobe R3a (PROZ-03) bleiben unbeauftragt. Alle späteren Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md) (Übersicht [04](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.

[Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschung](recherche/README.md) · [Testindex](testrun_10b/README.md) · [Vorheriger ausführlicher Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/37c3cefbfe6528ecbd04af2c41e5068149e68556/03_AKTUELLER_PROJEKTSTAND.md).
