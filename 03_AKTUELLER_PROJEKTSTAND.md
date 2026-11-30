# Avereth Engine – aktueller Projektstand

**30.11.2026 · UI-Masterplan E0–E10 umgesetzt: Endstand 4.3.0-c.6.6.275 vollständig technisch abgenommen (Node-Suite, beide Replays, alle 32 Host-Modi und Revisions-Smoke auf SillyTavern 1.19.1, adversarialer Review mit Korrekturen); .271–.274 sind gezielt abgenommene Rücksetzpunkte · persönliche Spielfreigabe steht aus, freigegebene Spielversion bleibt .270 · unabhängiger Gegenreview des Masterplan-Verfassers liegt vor: kein R1, acht R2-Befunde, NO-GO für den Spieltest mit .275 bis zu deren Behebung, danach GO mit Beobachtungsvorbehalten · der unabhängige GPT-Gesamtreview läuft getrennt davon · E11 nicht beauftragt.**

**Übergabestand:**
- Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` auf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4): Endstand .275 = Produktcommit [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a) (E10 in [7348dc67](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7348dc67db63aceb20c7c5b154bbe92b1c9544b9), danach die Korrekturen aus dem adversarialen Review).
- **[Gesamtabnahme und Installation](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md)** fasst zusammen:
  - Meilensteine, Abnahmeumfang je Stand, Prüfergebnisse und spielmechanisch geänderte Punkte (D9, F2);
  - den adversarialen Review mit allen Befunden, Korrekturen und Nachweisen;
  - Installation im eigenen Profil, Hintergrunddateien, Fortsetzung einer .270-Kampagne, Rückweg zu .270;
  - bekannte offene Punkte.
- **[Paket für den GPT-Gesamtreview](recherche/AVERETH_275_GPT_GESAMTREVIEW_PAKET.md):** Reihenfolge, Diffs je Meilenstein, Prüffragen und Belege.
- **[Unabhängiger Gegenreview des Masterplan-Verfassers](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md)** (30.11.2026; [Soll-Ist-Matrix](recherche/gegenreview_275/SOLL_IST_MATRIX.md), [Belege](recherche/gegenreview_275/README.md)):
  - Kern belastbar: alte Kampagnen falten identisch, Freitext-Prompts bis auf die beabsichtigten D9-Zeilen bytegleich, Projektion gleich dem vollen Fold, keine Geheimnislecks der neuen Flächen, Abnahmezahlen reproduziert.
  - Kein R1. Acht R2-Befunde B1–B8: D9-Buchung bei Ankünften abseits der Pfadknoten; „Aufheben“ neben anwesenden Personen; Zugkarte schweigt zu Ablehnungen und liegt nach dem Zug unter dem sichtbaren Bereich; Pfeiltasten der Tab-Zeile lösen SillyTaverns Swipe aus; Doppelklick bestätigt Rückfragen und trifft beim Tab-Öffnen das Panel; „Bis zum Abend“ bucht ab 18 Uhr bis zum nächsten Abend.
  - Empfehlung: NO-GO für den persönlichen Spieltest mit .275, bis ein kleiner Korrekturstand B1–B8 behebt; danach GO mit Beobachtungsvorbehalten. Dazu 14 R3- und 22 R4-Punkte.
- Meilensteinberichte mit Diffs und Screenshots:
  - [E0](recherche/abnahme_271/E0_ST_1191.md): SillyTavern 1.19.1 als Testbasis.
  - [M1 .271](recherche/abnahme_271/M1_ABNAHME_271.md): Wege & Ziele, R1, R3 mit D9.
  - [M2 .272](recherche/abnahme_272/M2_ABNAHME_272.md): Designsystem, Projektion, Aktionsbereich, Zugkarte, Hintergründe.
  - [M3 .273](recherche/abnahme_273/M3_ABNAHME_273.md): Aufträge, Brett, Rast, Inventar, Boden.
  - [M4 .274](recherche/abnahme_274/M4_ABNAHME_274.md): Entwicklung, Lernen, Zahlkarte, Dungeonkarte.
  - [M5 .275](recherche/abnahme_275/M5_ABNAHME_275.md): Personen und Party.
- Kanon:
  - [§7](02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur): D9 (Fallen auf dem Weg, GPR1/GPR2) ist ab .271 verbindlich.
  - [§9](02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien): F2 (Systemaktionen der reinen Verwaltung) ist ab .273 verbindlich, im Endstand .275 genauer gefasst (kein Sofort-Nehmen bei Händler oder Gegnern); die Bedienflächen sind als umgesetzt markiert.
- [User20](testrun_10b/user-20261129-173129-270/README.md) lief auf .270. Er kann nach Installation von .275 ohne Migration fortgesetzt werden; der kombinierte Rückweg steht unter „Wege & Ziele“.
- Offen:
  - die Narrationsprobe R3a mit echtem Modell (braucht eine gesonderte Freigabe);
  - die F1-Beobachtung im Spiel;
  - fünf veraltete npc169/npc172-Smokeprüfungen;
  - die Autosave-Seitenfehler von SillyTavern;
  - die Partyzahlbestätigung, die nur im Node-Klickpfad geprüft ist;
  - die offenen Punkte aus dem Review ([Gesamtabnahme §9](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#9-bekannt-und-offen)).

Vorstufe .270 (begrenzte Szenenautorität G2/G3, Abschluss der Architekturuntersuchung „Engine bucht zuerst“): Der Halt eines offenen Reise-PULSE-Fensters wird der Ort, den die Antwort nennt; eine vor der Ankunft gemeldete Person begegnet Alaric dort. [Abnahme .270](recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md) · [Diff .269→.270](recherche/abnahme_270/diff_269_270.diff)

Vorgeschichte: .269 (User19: PULSE-Balance, Abstecher, Weltkontinuität) · [Abnahme .269 mit Wiederherstellungsanleitung](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · .267/.268 (User18) · [Abnahme .267/.268](recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md).

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) (Produkt .275 = [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a)) |
| Freigegebene Spielversion | .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |
| SillyTavern-Testbasis | 1.19.1 (`82b64a4`), gleichwertig 1.19.0 (`7e8663c`) · [E0](recherche/abnahme_271/E0_ST_1191.md) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [UI-Masterplan](recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) · [Entscheidungen F1–F12](recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) · [Aktionskatalog](recherche/AVERETH_UI3_AKTIONSKATALOG.md)
- [Gesamtabnahme .271–.275](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. Unabhängiger GPT-Gesamtreview des Endstands .275 nach dem [Reviewpaket](recherche/AVERETH_275_GPT_GESAMTREVIEW_PAKET.md) (Forschungsvorrat A der [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md)). Befunde gehen gesammelt an den Nutzer. Der [Gegenreview des Masterplan-Verfassers](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) liegt bereits vor; sein Vorschlag für einen Korrekturstand .276 steht in dessen §8.1. Die gemeinsame Patchentscheidung trifft der Nutzer nach beiden Reviews.
2. Danach entscheidet der Nutzer über die Installation von .275 im eigenen Profil und den persönlichen Spieltest. Anleitung: [Gesamtabnahme §5–§8](recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#5-installation-vom-nutzer-im-eigenen-profil-auszuführen). Bis dahin bleibt .270 die Spielversion.
3. Im Spieltest beobachten:
   - F1 (kombinierter Rückweg ohne PULSE-Fenster);
   - die Bedienung der neuen Bereiche mit echtem Modell;
   - die Wirkung von D9.

   Offen aus .270 bleiben die Reisehalte bei offenem PULSE, Abstecher- und Korrekturzeilen und die PULSE-Rate.
4. Erst nach eigener Freigabe: die R3a-Narrationsprobe mit echtem Modell, E11 und G1 (Planner-Einordnung, zurückgestellt; [Phase 1](recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md)).
5. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md).
6. Der [Forschungsvorrat A–G](07_ROADMAP_NACH_10B_ENTWURF.md) bleibt Forschung für gesonderte Aufträge, keine Implementierungsfreigabe.
7. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

User19 (.268/.269) ist nicht fortgesetzt worden. Die [Anleitung zur Wiederherstellung](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#5-wiederherstellung-und-fortsetzung-von-user19) bleibt gültig.

Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/755f814b/03_AKTUELLER_PROJEKTSTAND.md)
