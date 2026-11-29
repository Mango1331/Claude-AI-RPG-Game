# Avereth Engine – aktueller Projektstand

**29.11.2026 · Build 4.3.0-c.6.6.270 · persönlicher Spieltest User20 läuft (neue Kampagne, Zwischenstand T23/M52) · UI-1 entschieden und abnahmeplanreif, Implementierung nicht freigegeben.**

**Übergabestand für einen neuen GPT-Chat** (der vorherige Chat ist an der Maximallänge):
- Der Produktbranch steht unverändert auf .270 und bleibt während User20 so.
- [User20](testrun_10b/user-20261129-173129-270/README.md):
  - Originale sind auf main archiviert, der [GPT-Zwischenreview](testrun_10b/user-20261129-173129-270/REVIEW_01_270.md) liegt vor.
  - Der Hauptbefund ist R3: Auf dem Rückweg aus dem Dungeon gibt es einen autorisierten Fallenhalt in l1_s2. Die Erzählung meldet trotzdem Gildenankunft und Auszahlung. Gebucht wurden 95 Minuten, darin auch die erzählte Überlandreise, und die Falle wurde doppelt angelegt (feat.2). Der Auftrag bleibt READY und unbezahlt.
  - Der [Claude-Gegenreview](testrun_10b/user-20261129-173129-270/CODEX_GEGENREVIEW.md) bestätigt R3 mit drei allgemeinen Ursachen: widersprüchliche Narrator-Anweisungen beim Halt, Reisezeit über den Halt hinaus gebucht, eine per ID benannte Falle eines anderen Orts kopiert. Eine lokale Probekorrektur für die letzten beiden lässt die Testsuite vollständig bestehen.
  - Offene Designfrage: Soll der Weg auch bei einer vermiedenen Falle anhalten?
  - R1 (Angriff außerhalb des Kampfes unter „Weitere Aktionen/Ziele“) gehört in UI-01. R2 (Rast und PULSE) ist kein Defekt.
- **UI-1 entschieden** ([Entscheidung und Abnahmeplan](recherche/AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md)):
  - nur Layout A; erstes Produktpaket UI-1 (Wege & Ziele) plus User20 R1;
  - `#go` auf alle zulässigen IDs;
  - Zugkarte nur bei Änderungen;
  - Hintergründe mit manuellem Vorrang.
  - Die sechs GPT-Diffbefunde UI-R1 bis UI-R6 sind von Claude bestätigt. UI-R3 ist bestätigt, aber ohne Teleport: die GO von innen läuft über die bekannten Räume. Für jeden Befund gibt es eine Lösung im bestehenden Pfad.
  - Die Implementierung braucht eine gesonderte Freigabe.
- [UI-01-Bericht](recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md) (Claude):
  - Inhalt: Designsystem, Layout A/B, typisierte Reiseauswahl „Wege & Ziele“, Zugkarte, Hintergrund je Ort.
  - Beleg: Screenshots aus isoliertem ST, Prototyp-Diff gegen .270.
  - ST 1.19.1 ist mit unverändertem .270 geprüft (UI-0).
  - Empfehlung: Layout A als Standard, zuerst UI-1 (Wege & Ziele).
  - Die Designentscheidungen sind getroffen (§14), der GPT-Gegenreview ist abgeschlossen.
- Grundlage ist die [ST-UI/HUD-Analyse](recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) mit GPT-Gegenreview §7 und Paketplan §8.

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

1. Über das R3-Paket entscheiden, auf Grundlage von GPT-Review und [Claude-Gegenreview](testrun_10b/user-20261129-173129-270/CODEX_GEGENREVIEW.md):
   - Minuten über den Halt hinaus nicht buchen;
   - bekannte Fallen nicht kopieren;
   - Anweisungen beim Halt widerspruchsfrei machen (braucht eine Narrationsprobe);
   - Designfrage: Halt nur bei misslungener Falle?

   Kein Patch während des laufenden Tests ohne Freigabe.
2. User20 fortsetzen, ohne M50 zu editieren: von s2 über bekannte Abschnitte zum Eingang, dann zur Guild hall, dort den Auftrag abgeben.
3. UI-1 nach dem [Abnahmeplan](recherche/AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md) umsetzen, sobald freigegeben.
   - Vorher offen: kombinierter Rückweg aus dem Dungeon vor oder nach dem R3-Paket, Beschriftung von Stealth.
   - Folgepakete: UI-D, UI-H, UI-2, UI-4 (jeweils eigene Freigabe).
   - User20 R1 und R3 gehören in die Reisefallmatrix.
   - Vor einer Umsetzung fehlen noch Gegenproben: hud_free, Torgebühr, Party warten/folgen, Stealth, Rückweg und ein Revisions-Smoke mit Prototyp.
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
