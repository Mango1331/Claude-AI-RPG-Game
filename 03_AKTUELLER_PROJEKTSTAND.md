# Avereth Engine – aktueller Projektstand

**30.11.2026 · Konsolidierungsstand 4.3.0-c.6.6.276 technisch abgenommen: die R2-Befunde B1–B8 und die R3-Befunde C1 und C4 des unabhängigen Gegenreviews von .275 sind behoben (Node-Suite 3829/3829, gezielte Hostprüfungen auf SillyTavern 1.19.1, frisch begonnene Mock-Kampagne mit Speichern, Neuladen, Fortsetzung und Revision) · neue verbindliche Entscheidung „Spielstände vor der Beta“ · Empfehlung: GO für den persönlichen Spieltest mit .276 in einer neuen Kampagne · der unabhängige GPT-Diffreview folgt, die Spielfreigabe erteilt der Nutzer; bis dahin bleibt .270 die freigegebene Spielversion · E11 nicht beauftragt.**

**Übergabestand:**
- Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` auf [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639): Build .276, Produkt = abgenommener Stand [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443); der Kopf passt nur den Smoke `party217` an die beauftragte Rückfrage beim Auflösen an. Darin, ausgehend vom Stand .275 ([588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4), Produkt [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a)):
  - Paket A [71b2844c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/71b2844c): Tastatur und Doppelklick im Aktionsbereich, Rückfrage vor dem Entlassen und Auflösen (B5–B7);
  - Paket B [2eb3e5e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2eb3e5e7): Zugkarte – Ablehnungen, keine voreiligen Schlüsse, Sichtbarkeit (B3, C1, B4);
  - Paket C [67d1df02](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/67d1df02): Fallenbuchung, Aufheben neben Personen, Gegnerprüfung der Verwaltung, „Bis zum Abend“ (B1, B2, C4, B8);
  - Hostprüfungen [7aec70ef](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7aec70ef), Version [9ae9f423](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9ae9f4237f261d83475d904c28d0c20bd660cdf3) und der Nachtrag aus der Hostabnahme [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (der Klickschutz lässt Aufklapper und Tabs unter einem schnellen zweiten Klick öffnen).
- **[Abnahme und Installation .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md):** Korrektur je Befund mit Rot/Grün-Nachweis, durchgeführte Prüfungen, geänderte Tests, verbleibende Beobachtungspunkte, Installation für eine neue persönliche Kampagne, Empfehlung. [Belege, Diff, Bilder](recherche/abnahme_276/README.md).
- **Verbindlich seit 30.11.2026 – Spielstände vor der Beta** ([Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026), [Kanon §0](02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung)): Neue Kampagnen müssen auf dem jeweiligen Build zuverlässig laufen, speichern, laden und fortsetzen, mit Eventlog, Zustandsintegrität, Edit, Swipe und Regenerate innerhalb desselben Builds. Ältere Spielstände müssen auf neueren Builds nicht laden, neuere nicht auf älteren; keine Migrationspflicht, keine umfassenden historischen Kampagnenvergleiche in regulären Abnahmen. Originale und Belege bleiben; bestehende sinnvolle Mechanik-Regressionstests bleiben und werden nicht abgeschwächt. Beta und deren Kompatibilitätsstrategie entscheidet der Nutzer gesondert.
- Kanon [§9](02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien): F2 in der Fassung von .276 (kein Sofort-Nehmen neben Personen außerhalb der Party; mit Gegnern in der Nähe keine stille Verwaltung).
- Vorstufe .275 (UI-Masterplan E0–E10): [Gesamtabnahme und Installation .275](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) · [Meilensteine M1–M5](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [unabhängiger Gegenreview](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) (kein R1, acht R2-Befunde; NO-GO für .275 bis zum Korrekturstand, danach GO mit Beobachtungsvorbehalten).
- Offen (Details in [§6 der Abnahme .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte)):
  - die übrigen R3- und R4-Punkte des Gegenreviews (C2, C3, C5–C14, N1–N22), wie beauftragt nach dem persönlichen Spieltest;
  - die Narrationsprobe R3a mit echtem Modell (braucht eine gesonderte Freigabe);
  - die F1-Beobachtung im Spiel;
  - fünf veraltete npc169/npc172-Smokeprüfungen und die Autosave-Seitenfehler von SillyTavern.

Vorstufe .270 (begrenzte Szenenautorität G2/G3): [Abnahme .270](recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md) · Vorgeschichte .269/.267/.268: [Abnahme .269](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [Abnahme .267/.268](recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md).

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) (Build .276; Produkt = [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443)) |
| Vorheriger Endstand .275 | Produkt [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a) · Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) |
| Freigegebene Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |
| SillyTavern-Testbasis | 1.19.1 (`82b64a4`), gleichwertig 1.19.0 (`7e8663c`) · [E0](recherche/abnahme_271/E0_ST_1191.md) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [UI-Masterplan](recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) · [Entscheidungen F1–F12](recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) · [Aktionskatalog](recherche/AVERETH_UI3_AKTIONSKATALOG.md)
- [Abnahme .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Gesamtabnahme .271–.275](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) · [Gegenreview .275](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. Unabhängiger GPT-Diffreview von .276 (Diff gegenüber 588de253 in [abnahme_276](recherche/abnahme_276/README.md)). Befunde gehen gesammelt an den Nutzer.
2. Danach entscheidet der Nutzer über die Spielfreigabe und den persönlichen Spieltest mit .276 in einer **neuen Kampagne** ([Installation](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#7-installation-für-eine-neue-persönliche-kampagne-auf-276)). Bis dahin bleibt .270 die Spielversion.
3. Im Spieltest beobachten: die Punkte aus [§6 der Abnahme .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte) und aus [§8.2 des Gegenreviews](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md#82-im-persönlichen-spieltest-beobachten-nach-der-korrektur) (F1, Narrator am Fallenhalt, Platz und Lesbarkeit, Sofortaktionen, Verwaltung im Dungeon, Systemaktionen nach dem Kampf, Merkmalentwürfe, Siegel-Hinweis, englische Engine-Zeilen).
4. Nach dem Spieltest: Entscheidung über die übrigen R3/R4-Punkte des Gegenreviews; erst nach eigener Freigabe die R3a-Narrationsprobe mit echtem Modell, E11 und G1 ([Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md)).
5. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md).
6. Der [Forschungsvorrat A–G](07_ROADMAP_NACH_10B_ENTWURF.md) und die [UI-Ideen nach .275](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) bleiben Vorrat für gesonderte Aufträge, keine Implementierungsfreigabe.
7. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/48efe505/03_AKTUELLER_PROJEKTSTAND.md)
