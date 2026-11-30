# Avereth Engine – aktueller Projektstand

**30.11.2026 · Build 4.3.0-c.6.6.278 · Fachplan B Paket 1 (B1) und Fachplan C Stufe C-0 umgesetzt und technisch abgenommen.**
- Unabhängiger GPT-Diffreview .278 steht aus.
- User22 läuft unabhängig auf .277 weiter; .278 ist keine persönliche Spielfreigabe.
- Der GPT-Diffreview .277 steht ebenfalls aus; .276 bleibt der letzte freigegebene Teststand.
- Keine Beta, kein Produktmerge.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [d3887115](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d388711556aa7ce94132b63447076d71ec839c53) (gegenüber dem Produkt nur Tests und Prüfwerkzeuge) |
| Technisch abgenommenes Produkt .278 | [208b9b1d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9) (B1 und C-0) |
| Technisch abgenommenes Produkt .277 | [cd5a9536](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd5a9536642524b8cb8e47140aae1e6258445928) (Stand von User22) |
| Letzter freigegebener Teststand .276 | [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (User21, M0–M78 archiviert) |
| Laufender persönlicher Test | User22 auf .277, lokal; unabhängig von .278 · [Zwischenstand und GPT-Erstreview](testrun_10b/user-20261130-195255-277/REVIEW.md) |
| Letzte frühere Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Abnahme und Installation .278](recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md): B1 (Halt oder Unterwegs-Ereignis, kombinierte Dungeonreisen, offene Stadtorte, Wache und geschütztes Lager, Diagnose) und C-0 (gemeinsame Geschichte aus einer Sicht, Kompaktkarte, Begleiterblock, Salienz, Rollen- und Treffpunktschutz, `#npc`/Personenkarte, Sozialanteil) mit Rot/Grün, Node-Suite, vollständig eingeordnetem Replay, gezielten Host-Modi, neuer Mock-Kampagne `campaign278` und Prompt-/Kontextmessung über 1070 Züge. Zwei Entscheidungspunkte: Wachprüfung vor der Geschichte, Delta-Merkmal `unseen`.
- [Fachplan B](recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) Paket 2/3 und [Fachplan C](recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) C-1 bis C-3 bleiben unbeauftragt.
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

1. **User22 auf .277** läuft weiter; Befunde und Originale wie üblich archivieren. .278 berührt diese Kampagne nicht.
2. **Unabhängige GPT-Diffreviews** .277 (Produkt `cd5a9536`, [Diffs](recherche/abnahme_277/README.md)) und .278 (Produkt `208b9b1d`, [Diffs](recherche/abnahme_278/README.md)).
3. **Nutzerentscheidungen zu .278** ([§2.4](recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md#24-abweichungen-und-entscheidungspunkte)): Zeitpunkt und Gegenwert der Wachprüfung; das Delta-Merkmal `unseen`.
4. **Danach, nach ausdrücklicher Freigabe:** eine neue Kampagne auf .278 nach [Installation §7](recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md#7-installation-für-eine-spätere-neue-kampagne-auf-278) mit den [Beobachtungspunkten §6](recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md#6-beobachtungspunkte-und-grenzen).
5. **Weitere Etappen** (B Paket 2/3, C-1 bis C-3, D, E, G) nur auf gesonderten Auftrag. Alle Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md) (Übersicht [04](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.

[Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschung](recherche/README.md) · [Testindex](testrun_10b/README.md) · [Vorheriger Projektstand (.277)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c560f49dabf63e3000ab30d2e13cc7c1626c7e56/03_AKTUELLER_PROJEKTSTAND.md).
