# Avereth Engine – aktueller Projektstand

**30.11.2026 · Build 4.3.0-c.6.6.277 · User21-Korrekturen K1–K4 umgesetzt und technisch abgenommen.**
- Unabhängiger GPT-Diffreview steht aus.
- Danach, nach ausdrücklicher Freigabe durch den Nutzer: User22 als neue Kampagne.
- .276 bleibt bis dahin der letzte freigegebene Teststand (User21).
- Keine Beta, kein Produktmerge.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [27bd6846](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/27bd6846c8f2d901b9a35c1a7540af19e992fba7) (gegenüber dem Produkt nur Prüfwerkzeuge) |
| Technisch abgenommenes Produkt .277 | [cd5a9536](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd5a9536642524b8cb8e47140aae1e6258445928) |
| Letzter freigegebener Teststand .276 | [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (User21, M0–M78 archiviert) |
| Nächster persönlicher Test | User22: .277, **neue Kampagne**, erst nach GPT-Diffreview und Freigabe |
| Letzte frühere Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Abnahme und Installation .277](recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md): K1–K4 mit Rot/Grün, Node-Suite 3871/3871, gezielte Host-Modi (ST 1.19.1) und neue Mock-Kampagne `campaign277` 50/50. Neue Spielregeln nur nach Nutzerentscheidung:
  - First Strike abgeschafft;
  - Gruppe über Bänder;
  - organisches Ortswissen;
  - Anteils- und Namensregeln.
- User21 auf .276: [Erstreview](testrun_10b/user-20261130-143042-276/REVIEW.md) · [Gegenreview R2-01–04](testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Patchentscheidung .277](testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md) · [Fortsetzung: GPT-Abschlussreview R2-05–08](testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Claude-Gegenreview R2-05–08](testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md)
- [Abnahme und Installation .276](recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md): B1–B8, C1/C4 korrigiert; berichtete Node-Suite 3829/3829, 13 gezielte Host-Modi (ST 1.19.1), neue Mock-Kampagne 36/36, Revision 313/313. Standard 393/398: fünf bekannte veraltete NPC-Prüfungen; Wiederholung bei ST-Speicherrennen/Timeout dokumentiert.
- [Unabhängiger GPT-Diffreview .276](recherche/AVERETH_276_GPT_DIFFREVIEW.md): GO, keine eigene erneute Laufzeitabnahme; zusätzliche GPT-Beobachtungspunkte.
- [UI-Gesamtabnahme .275](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) und [Fable-/Opus-Gegenreview .275](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md): abgeschlossene große Grundlagenprüfung, nicht erneut beauftragt. Historische Meilensteine, Fachpläne und Proben im [Archiv](recherche/archiv/README.md).
- [Design-Kanon](02_DESIGN_KANON.md): D9 und F2 einschließlich .276; [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md): keine versionsübergreifende Save-Pflicht vor ausdrücklicher Beta, neue Kampagne je Build und gültige Mechaniktests.
- [E-Rang-Entscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) und [Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md): Balance und natürliche Progression weiterhin beobachten.

## Nächste Schritte

1. **Unabhängiger GPT-Diffreview .277** auf Produkt `cd5a9536`. [Diffs](recherche/abnahme_277/README.md)
2. **Nach GO und ausdrücklicher Freigabe: User22** nach [Installation §7](recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#7-installation-für-eine-neue-persönliche-kampagne-auf-277).
   - Ordner `avereth-engine/` vollständig ersetzen.
   - Description aus `content/narrator/Avereth_Narrator_Contract_v4.txt` übernehmen.
   - Preset, Lorebook, Regex und andere Kartenfelder unverändert.
   - **Neuen Chat** beginnen.
   - Status `4.3.0-c.6.6.277` und „Vertrag current“ prüfen.
3. **Natürlich spielen und beobachten** ([Beobachtungen .277 §6](recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#6-beobachtungspunkte-für-user22-und-grenzen)):
   - Ortswissen;
   - Eröffnung ohne First Strike;
   - Namen;
   - Party-Anteile;
   - Gruppen über Bänder;
   - die neuen Extractor-Regeln.
4. **Forschungen** B, C, D, E und H sind abgeschlossen; ihre Entscheidungen stehen im [Register](ideenregister/REGISTER.md). Eine größere C-Architektur oder Balance (E) wird erst nach User22 geplant. Keine Ausweitung in den laufenden Patch.
5. **Bleiben unbeauftragt:** E11 (UI-18), G1 (PLAN-03) und die separate echte Narrationsprobe R3a (PROZ-03). Alle Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md) (Übersicht [04](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.

[Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschung](recherche/README.md) · [Testindex](testrun_10b/README.md) · [Vorheriger Projektstand (.276)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6823a292e04ff4374ceb0e9b656d0da062874198/03_AKTUELLER_PROJEKTSTAND.md).
