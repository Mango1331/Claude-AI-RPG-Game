# Avereth Engine – aktueller Projektstand

**29.11.2026 · Build 4.3.0-c.6.6.270 · bereit für den unabhängigen GPT-Diffreview · danach nächster persönlicher Spieltest (Fortsetzung von User19 auf demselben Spielstand).**

.270 setzt die begrenzte Szenenautorität G2/G3 um und schließt die Architekturuntersuchung „Engine bucht zuerst“ ab:
- Der Halt eines offenen Reise-PULSE-Fensters wird der Ort, den die Antwort für ihn nennt. Das ist ein bekannter Ort am Weg oder ein neuer Ort im Reich; sonst bleibt es wie bisher die Straße des Reichs.
- Eine Person, die vor der Ankunft an ihrem Ort gemeldet wird, begegnet Alaric dort nach der Ankunft.
- Architektur A und der Design-Kanon bleiben. Es gibt keine Vorabbuchung von Reisen. G1 (Planner) ist zurückgestellt.

Umgesetzt hat Claude auf ausdrücklichen Nutzerauftrag. [Abnahme .270](recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md) · [Diff .269→.270](recherche/abnahme_270/diff_269_270.diff) · [Entscheidungsvorlage G2/G3](recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md) · [Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [Diskussion](recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md)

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

1. Unabhängiger GPT-Diffreview .269 → .270 ([Diff](recherche/abnahme_270/diff_269_270.diff), [Abnahme](recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md)), danach Nutzerfreigabe.
2. Nächster persönlicher Spieltest: Fortsetzung von User19 auf demselben Chat mit .270. Es gilt die Anleitung im [Abnahmebericht .269 §5](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#5-wiederherstellung-und-fortsetzung-von-user19), mit dem Extensionordner von .270. Kein Neustart der Kampagne.
3. Offen bleibt die Wirkung im echten Modell:
   - Extraktionsfelder, Abstecher- und Korrekturzeilen;
   - Reisehalte bei offenem PULSE;
   - PULSE-Rate im Spielgefühl.

   Echte Narrationsproben nur nach gesonderter Freigabe. Die [Beobachtungspunkte .268](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md) gelten weiter.
4. G1 (Planner-Einordnung von „visit / walk up to / walk back“, Halt vor dem Eintritt, Absichtserklärung) bleibt zurückgestellt; Messgrundlage: [Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md).
5. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md).
6. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

Ein .264-Wirtschaftspaket wurde erwogen, aber nicht beauftragt. Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a16d2723/03_AKTUELLER_PROJEKTSTAND.md)
