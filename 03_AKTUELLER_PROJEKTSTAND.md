# Avereth Engine – aktueller Projektstand

**29.11.2026 · Build 4.3.0-c.6.6.270 · persönlicher Spieltest User20 läuft (neue Kampagne, Zwischenstand T23/M52) · UI-Masterplan liegt vor, D1–D11 sind beschlossen · GPT-Gegenreview des Plans und Nutzerentscheidung F1–F12 stehen aus · keine Implementierung freigegeben.**

**Übergabestand:**
- Der Produktbranch steht unverändert auf .270 und bleibt während User20 so.
- **[UI-Masterplan](recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md)** (Claude, reine Planung): gemeinsame technische Grundlage, alle Pakete UI-0 bis UI-6 und UI-D/UI-H, zwölf Etappen E0–E11 mit Abnahme, fünf spielbare Meilensteine, Teststrategie.
  - Ergänzend: [Fachplan der Etappe 1](recherche/AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) (46-Fälle-Matrix), [Aktionskatalog UI-3](recherche/AVERETH_UI3_AKTIONSKATALOG.md), [Entscheidungsvorlage F1–F12](recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md).
  - **Beschlossen (D1–D11):** nur Layout A; ein Bronze-/Gold-Designsystem; Sofortaktion oder Entwurf nach Art der Handlung; `#go` für alle zulässigen bekannten Ziele; Zugkarte nur bei Änderungen; Hintergründe mit manuellem Vorrang; erstes Produktpaket UI-1 mit User20 R1 **und R3 in einem Build**; kombinierter Rückweg aus dem Dungeon schon mit UI-1; ein Stealth-Schalter („Leise gehen“ lokal, „Leise ankommen“ über Land).
  - **D9 ist eine beschlossene spätere Kanonänderung:** Nach erfolgreichem Ausweichen vor einer Falle geht die autorisierte Reise weiter. Im [Kanon §7](02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur) als [GEPLANT] vermerkt; bis zur Umsetzung gilt Patch 7.
  - Erste Etappe nach Freigabe: E0 (ST 1.19.1 vollständig abnehmen) und E1 (Wege & Ziele, „Kampf beginnen“, R3 mit D9).
  - Spielmechanisch zu beachten: Der kombinierte Rückweg ist nach bestehender Regel ohne PULSE-Fenster (Frage F1); Verwaltungsaktionen ohne Erzählung und typisiertes Aufnehmen brauchen eine Entscheidung (Frage F2).
- [User20](testrun_10b/user-20261129-173129-270/README.md):
  - Originale sind auf main archiviert, der [GPT-Zwischenreview](testrun_10b/user-20261129-173129-270/REVIEW_01_270.md) und der [Claude-Gegenreview](testrun_10b/user-20261129-173129-270/CODEX_GEGENREVIEW.md) liegen vor.
  - Hauptbefund R3 (Rückweg mit Fallenhalt: erzählte Ankunft und Auszahlung trotz Halt, 95 gebuchte Minuten, kopierte Falle) hat drei allgemeine Ursachen. Seine Behebung ist Teil der Etappe 1.
  - R1 (Angriff außerhalb des Kampfes unter „Weitere Aktionen/Ziele“) ist ebenfalls Teil der Etappe 1. R2 (Rast und PULSE) ist kein Defekt.
- Grundlagen der UI-Planung: [UI-1-Abnahmeplan](recherche/AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md), [ST-UI/HUD-Analyse](recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) mit GPT-Gegenreview §7. Der [UI-01-Bericht](recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md) mit Prototyp ist Gestaltungsvorlage und historischer Beleg; Layout B ist entfallen. ST 1.19.1 ist mit unverändertem .270 teilweise geprüft (Welt-Smoke 31/31, Revisions-Smoke 313/313).

.270 setzt die begrenzte Szenenautorität G2/G3 um und schließt die Architekturuntersuchung „Engine bucht zuerst“ ab:
- Der Halt eines offenen Reise-PULSE-Fensters wird der Ort, den die Antwort für ihn nennt. Das ist ein bekannter Ort am Weg oder ein neuer Ort im Reich; sonst bleibt es wie bisher die Straße des Reichs.
- Eine Person, die vor der Ankunft an ihrem Ort gemeldet wird, begegnet Alaric dort nach der Ankunft.
- Architektur A und der Design-Kanon bleiben. Es gibt keine Vorabbuchung von Reisen. G1 (Planner) ist zurückgestellt.

Umgesetzt hat Claude auf ausdrücklichen Nutzerauftrag. Grundlage des laufenden Spieltests User20. [Abnahme .270](recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md) · [Diff .269→.270](recherche/abnahme_270/diff_269_270.diff) · [Entscheidungsvorlage G2/G3](recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md) · [Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [Diskussion](recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md)

Vorstufe .269 (User19, T11/M22): additive PULSE-Chance mit getrennten Zählern, robuste Ortsreferenz und Standpunktübernahme, Abstecher, Korrektur abgelehnter Dungeonverbindungen, Gildenauftragsstatus nur aus der Engine, Besitz und Funktion vorgezeigter Gegenstände. [Abnahme .269 mit Wiederherstellungsanleitung](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [User19-Quellen und Reviews](testrun_10b/user-20261129-004725-268/README.md)

Vorgeschichte: User18 endete auf .266; .267/.268 konsolidierten Auszahlung, Anwesenheit, Ortsübernahme, Zeit, Wahrnehmung, Threads und HUD. [Abnahme .267/.268](recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md) · [A/B-Vergleich](recherche/AVERETH_268_NATUERLICHER_AB_VERGLEICH.md) · [GPT-Gegenreview .268](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md)

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) (.270; Vorstufe .269 [95787651](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6)) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Produktabnahme .263](recherche/AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md) · [unabhängiger GPT-/Claude-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. Unabhängiger GPT-Gegenreview des [UI-Masterplans](recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md). Danach entscheidet der Nutzer gesammelt über [F1–F12](recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md). Für die Etappe 1 ist keine weitere Entscheidung nötig; F1 empfiehlt den unveränderten Bestand.
2. User20 fortsetzen, ohne M50 zu editieren: von s2 über bekannte Abschnitte zum Eingang, dann zur Guild hall, dort den Auftrag abgeben.
3. Erst nach ausdrücklichem Implementierungsauftrag: E0 und E1 nach Masterplan §8 und Fachplan der Etappe 1. Kein Patch während des laufenden Tests ohne Freigabe.
   - Die Anweisungsfassungen beim Halt (R3a) lassen sich offline nur am Prompt prüfen; eine Narrationsprobe mit echtem Modell braucht eine gesonderte Freigabe.
   - Folgeetappen E2–E11 jeweils mit eigener Freigabe; persönliche Tests an den Meilensteinen M1–M5.
4. Offen bleibt die Wirkung von .270 im echten Modell:
   - Reisehalte bei offenem PULSE;
   - Abstecher- und Korrekturzeilen;
   - PULSE-Rate.

   User20 zeigt bisher keinen G2/G3-Zielfall. Die [Beobachtungspunkte .268](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md) gelten weiter.
5. G1 (Planner-Einordnung von „visit / walk up to / walk back“, Halt vor dem Eintritt, Absichtserklärung) bleibt zurückgestellt; Messgrundlage: [Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md).
6. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md).
7. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

User19 (.268/.269) ist nicht fortgesetzt worden. Die [Anleitung zur Wiederherstellung](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#5-wiederherstellung-und-fortsetzung-von-user19) bleibt gültig.

Ein .264-Wirtschaftspaket wurde erwogen, aber nicht beauftragt. Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a16d2723/03_AKTUELLER_PROJEKTSTAND.md)
