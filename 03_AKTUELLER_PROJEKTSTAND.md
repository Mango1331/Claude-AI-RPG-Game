# Avereth Engine – aktueller Projektstand

**28.11.2026 · Build 4.3.0-c.6.6.268 · technische Gegenreviews und natürlicher A/B-Vergleich abgeschlossen · GPT-Empfehlung: GO für User19 als neue Kampagne.**

User18 endete auf .266 nach T36/M92 wegen kumulierter Immersionsfehler, nicht wegen eines vollständigen mechanischen Abbruchs. .267/.268 konsolidieren Auszahlungskontext, tatsächliche Anwesenheit, lokale Ortsübernahme, Zeit, Wahrnehmung, Threadkontinuität, NPC-Waffenkompatibilität und HUD. Die drei abschließenden Gegenproben zu Ankunft, Sondervergütung und Dungeon-Schwellensichtung sind auf .268 bestanden (Codex-Abnahme). Die zugrunde liegenden Share-, XP- und Progressionsregeln bleiben unverändert.

Der natürliche Vergleich .266/.268 umfasst 10/11 Züge mit GLM-5.3-Flash (Wafer/US). .268 ist spielbar; ein kausaler allgemeiner Narrationsqualitäts- oder Performancegewinn ist wegen unterschiedlicher Spielhandlungen nicht belegt. Die unabhängige GPT-Empfehlung lautet, keine weitere Pflichtpatchrunde vor User19 einzuschieben. Die endgültige persönliche Freigabe bleibt beim Nutzer.

[Technische Abnahme .267/.268](recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md) · [Natürlicher A/B-Fachbericht](recherche/AVERETH_268_NATUERLICHER_AB_VERGLEICH.md) · **[GPT-Gegenreview und offene Beobachtungs-/Patchkandidaten](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md)** · [User18-Quellen und Reviews](testrun_10b/user-20261128-163231-265/README.md)

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [67d39aad](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/67d39aadee9c118df2aa317dff0f5414913a50f0) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Produktabnahme .263](recherche/AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md) · [unabhängiger GPT-/Claude-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. User19 nach Nutzerfreigabe auf unverändertem .268 als vollständig neue Kampagne beginnen. Vollständigen Extensionordner ersetzen und Description aus `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` übernehmen (nur Revisionszeile gegenüber .211 geändert); Preset, Lorebook, Regex und übrige Kartenfelder bleiben. Kein .269 vor dem persönlichen Test vorgesehen.
2. Die [offenen Befunde und Beobachtungskriterien](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md) im freien Spiel berücksichtigen, ohne einen festen Testpfad zu erzwingen. Noch keine Implementierungsfreigabe für spätere Patchkandidaten.
3. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md). Die erste spielbare E-Erweiterung seit .263 ist keine vollständige D–S-Implementierung.
4. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

Ein .264-Wirtschaftspaket wurde erwogen, aber nicht beauftragt. Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e63dffa373a353073cbe5fe364a28c3279855371/03_AKTUELLER_PROJEKTSTAND.md)
