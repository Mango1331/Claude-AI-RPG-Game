# Avereth Engine – aktueller Projektstand

**01.12.2026 · Build 4.3.0-c.6.6.280 · konsolidierte technische Restkorrekturen nach GPT- und Fable-Review (R1–R4) im Produkt [`502b4c76`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40), technisch abgenommen ([Abnahme .280](recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md)).**
- .280: Fable F1–F11, F13–F19, V3/V5, R7, U1, §6.2 und die GPT-Gegenproben nach .279 behoben; F12 bleibt C1/C2, V6/W14 Fachplan F, FV3 später. Node-Suite 4008/4008, Replay 0 offen, Host `line279` 49/49. [Unabhängiger GPT-Diffreview .280](recherche/AVERETH_280_GPT_DIFFREVIEW.md) abgeschlossen: wesentliche Korrekturen nachvollziehbar, GPT-280-01–07 statische Restlücken/gezielte Gegenproben; kein uneingeschränktes GO für natürliche Abnahme oder User23.
- .279: Build 4.3.0-c.6.6.279 · Korrekturen aus User22 und dem GPT-Diffreview .278 umgesetzt und technisch abgenommen; abschließendes Korrekturpaket nach dem GPT-Diffreview .279 (GPT-279-01–06) im finalen Produkt [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076).
- GPT-Diffreview .279 abgearbeitet: alle sechs Befunde bestätigt (GPT-279-05 Fall 2 teilweise) und korrigiert ([§9](recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279)). Ein Diffreview des Korrekturpakets steht aus; die Reviews .277 und .278 ebenfalls.
- Unabhängiger [Fable-Code-Review .276–.279](recherche/AVERETH_279_FABLE_CODE_REVIEW.md) mit bestätigten Entscheidungen ENT-305–ENT-318; Restbefunde sind einem gemeinsamen Restauftrag zugeordnet.
- [Fable-Review Dungeon/Quest/Ereignisse](recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review): DQ1-B/DQ2-A und GPT-DQ-01–08 bestätigt (ENT-344–353), Fachpläne B/D/E/F/G/I ergänzt. .280 war R1–R4, nicht der neue Dungeonauftrag. Kurzfristige Grundlagen vor persönlichem Dungeontest, übrige Punkte gemäß Fachplan.
- [Fable-Review Wirtschaft/Gegenstände/Progression](recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression): WP1-B/WP2-A/WP3-B/WP4-A, GPT-WP-01–11 bestätigt (ENT-354–368), C/D/E/F/G/I und Forschung J ergänzt; kurzfristiger Handels-/Besitzrest und spätere Pakete wie dort zugeordnet. Keine Behebung aus .280-Push ableiten.
- .280 ist keine persönliche Spielfreigabe. GPT empfiehlt vor natürlicher OpenRouter-Abnahme die gezielte Nachprüfung der neuen Restlücken und Koordination des bestätigten Dungeon-/Wirtschaftsrestes. Budget und User23 ausdrücklich gesondert freigeben.
- User22 auf .277 bleibt unberührt; .276 bleibt der letzte freigegebene Teststand.
- Keine Beta, kein Produktmerge.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [502b4c76](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) (zugleich Produkt .280) |
| Technisch abgenommenes Produkt .280 | [502b4c76](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) (technische Restkorrekturen R1–R4 auf `eddeb001`) |
| Finales Produkt .279 | [eddeb001](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076) (Korrekturpaket GPT-279-01–06 auf `fd1772a7`) |
| Technisch abgenommenes, von GPT geprüftes Produkt .279 | [fd1772a7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd1772a7dabb2306cfef8a54289b01ce8c55943a) (Korrekturen aus User22 und GPT-278-01–04; Branch-Kopf damals `646f13ad`) |
| Technisch abgenommenes Produkt .278 | [208b9b1d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9) (B1 und C-0) |
| Technisch abgenommenes Produkt .277 | [cd5a9536](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd5a9536642524b8cb8e47140aae1e6258445928) (Stand von User22) |
| Letzter freigegebener Teststand .276 | [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (User21, M0–M78 archiviert) |
| Letzter persönlicher Test | User22 auf .277 · [GPT-Erstreview](testrun_10b/user-20261130-195255-277/REVIEW.md) · [Claude-Gegenreview](testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md); Korrekturen in .279 |
| Letzte frühere Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Unabhängiger GPT-Diffreview .280](recherche/AVERETH_280_GPT_DIFFREVIEW.md): Abgleich R1–R4, GPT-280-01–07, gezielte Schutzproben, Restzuordnung der beiden späteren Fable-Reviews; kein uneingeschränktes GO, keine eigene Laufzeitabnahme.

- [Abnahme und Installation .280](recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md): Abdeckungsmatrix Fable F1–F19 und GPT-Gegenproben; R1 Reise/PULSE/Mitreise (eine Etappe, Halt als Halt, Fortsetzung, `unseen` je Antwort, Ort eines Neuen aus der Meldung, Kopfnomen, folgende Begleiter), R2 Evidenz (eine Selbstvorstellung, Namensprädikate, Leser und Sprecher, Erinnerungsplatzhalter, Rollen), R3 Party (Anteile im Kontext, Ansprüche nach Austritt FV1, vereinbarte Führung FV2, Eröffnung FV4), R4 (Ortsmeldung, Linienposition, Altpanel); Rot/Grün, Node-Suite, Replay, Host, Installation.
- [Abnahme und Installation .279](recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md): K1 Namensquellen, K2 Partyverhandlung (60:40 bleibt Gespräch, fifty-fifty ist Einladung), K3 Zielwahl nach Reichweite mit Simulation und E-V2-Nachlauf, K4 Kampflinie im HUD und Taktik im Aktionsentwurf, K5 Kontinuität, K6 GPT-278-01–04 (bestätigt/widerlegt), K7 Wachprüfung unverändert; Rot/Grün, Node-Suite, Replay vollständig eingeordnet, Host-Modi, neue Mock-Kampagne `campaign279`, Kampflinie im Host, Prompt-/Kontextmessung, Installation für User23. §9: Korrekturpaket GPT-279-01–06 (Anteile unabhängig vom Untertyp, Dokument- und Sprecherevidenz, Aussage vor Abschied, Reisechronologie von Neuankömmlingen, passive Kampflinie), Node-Suite 3971/3971, `line279` 45/45.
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

1. **GPT-Diffreview .280 abgeschlossen:** [Bericht und gezielte Gegenproben](recherche/AVERETH_280_GPT_DIFFREVIEW.md). Empfohlener nächster Auftrag: GPT-280-01–07 am Produkt `502b4c76` prüfen, nur bestätigte Restfehler korrigieren; mit bestätigtem kurzfristigem Dungeon-/Wirtschaftsrest (ENT-344–368) koordinieren. Kein Auftrag/Freigabe allein durch diesen Dokumentationsstand. Nach technischer Abnahme und unabhängiger Prüfung natürliche OpenRouter-Abnahme mit gesondert ausdrücklich freigegebenem Budget.
   - **Vorbereitet, nicht beauftragt:** [konsolidierter Gesamtauftrag .281 für Opus 5.5](recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) in 15 Etappen (Stabilisierung, Kontextarchitektur F5, B Paket 2, C-1 bis C-3, Ankerkern mit D1a, kleine Inhalte) mit Schnittpunkten nach Etappe 7 und 9, begründeten Zurückstellungen und kopierbarem Auftragstext. Wirksam erst mit Übergabe durch den Nutzer; keine Produktimplementierung, keine Budget- oder Spielfreigabe.
2. **Nutzerentscheidungen:** Freigabe von User23; U2/U3 des User22-Gegenreviews (Antwort auf Kiting in der Gruppe: Sprint, Bindung, Abfangen).
3. **Danach, nach ausdrücklicher Freigabe:** User23 als neue Kampagne auf dem dann ausdrücklich freigegebenen Produkt (für .280 siehe [Installation §7](recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#7-installation-nur-nach-ausdrücklicher-freigabe)) mit den [Beobachtungspunkten §6](recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#6-beobachtungspunkte-natürliche-abnahme).
4. **Weitere Etappen** (B Paket 2/3, C-1 bis C-3, D, E, G) nur auf gesonderten Auftrag. Alle Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md) (Übersicht [04](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.

[Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschung](recherche/README.md) · [Testindex](testrun_10b/README.md) · [Vorheriger Projektstand (.278)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/40cab0a12aa0c0ffd2ef2ff2dc7c6ba136621cab/03_AKTUELLER_PROJEKTSTAND.md).
