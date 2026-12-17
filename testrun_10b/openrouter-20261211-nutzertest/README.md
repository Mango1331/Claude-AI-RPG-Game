# Nutzertest 11.12.2026 – Designvereinfachungen D1–D7 und nutzerorientierter OpenRouter-Naturtest (Archiv)

Gesamtarchiv des Nutzertests mit allen Läufen, auch den abgebrochenen. Es ersetzt die beiden Zwischenstände (`ce29244a` nach
Phase 1, `f4351077` nach Phase 2 Welle A). Bericht und Urteil stehen im
[Abschlussbericht](../../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md).

Begleitdokumente:
- [Nutzerentscheidungen D1–D7](../../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md)
- [Testspielerprofil](../../recherche/AVERETH_NUTZERTEST_SPIELERPROFIL.md)
- [Änderungsindex](../../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md)
- Experimentregister: [`auswertung/EXPERIMENTE.md`](auswertung/EXPERIMENTE.md)

## Rahmen

- Produkt: Branch `experiment/287-architecture-simplification`, ab K18 `be606453` (Produktstand K17 `3eb7dc23`).
  - N1 `a4f346c6`: D1–D6 umgesetzt, Stand der Phase 1.
  - Phase 2: N2 `65d26460`, N2H `c8b496b4` (nur Runner), `cf466265` (Profil `user_v3`), N3 `a8fe547c`,
    N3R `a96fc6b6` (nur Runner), N4 `2dc1cfc3`, N5 `4f58f7d3`, N6 `adb2d3ca`.
  - Phase 3: N7 `d676a605` (drei Teilläufe, ersetzt wegen SURR-01), **N8 `b7dc9559`** eingefroren seit 06:39 UTC.
  - Empfohlener Endstand des Experiments: N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7`.
  - A0 `851f6278` bleibt der reguläre Stand. Keine Produktübernahme, keine Versionsanhebung, keine automatische Freigabe.
- Modell: `z-ai/glm-5.3-flash` mit Reasoning low für Spiel und Testspieler, Route `wafer/us`, kein Fallback, kein
  Modellwechsel. Höchstens drei parallele Anbieteranfragen über einen globalen Budgetwächter.
- Alle Browserläufe liefen in isolierten SillyTavern-Testinstanzen aus der Sandbox `/tmp/avereth-st-sandbox`.
  Featherless und persönliche SillyTavern-Daten wurden nicht genutzt.
- Zugangsdaten setzte nur der Proxy bzw. Budgetwächter ein; sie sind nirgends gespeichert. `werkzeuge/archive_nu.py`
  verweigert Dateien mit schlüsselartigen Werten oder E-Mail-Adressen.
- Die Testleitung und die Bewerter kannten alle Originaldaten. Der Spielerprompt enthielt dieses Wissen nicht
  (Leitfäden in `werkzeuge/guides/`, Profil in `profil/`).

## Umfang

- 43 Läufe mit Spielstand und 4 Gegenproben. 37 Läufe bewertet mit 1378 Eingaben.
- Profile: `user_v1` (Phase 1, 151 Eingaben), alter Testspieler (28), `user_v2` (277), `user_v3` (438 in Phase 2, 484 in
  Phase 3).
- Phase 3 auf N8: neun Läufe, davon drei Langkampagnen (Warrior `P3-W-43001-N8` 80 Eingaben, Rogue `P3-R-43002-N8-T3`
  75, Mage `P3-M-43003-N8-T1` 64). Die übrigen sechs N8-Läufe endeten durch Tod, Anbieterfehler oder Blickgrenze des
  Runners und liegen mit Grund in `kampagnen/abgebrochen/`.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `kampagnen/phase1_nutzerprofil/` | Gezielte Stichproben mit `user_v1` auf N1: Gilde G, Handel T, Bergung B, Jagd/HUD H. |
| `kampagnen/phase1_vergleichsspieler/` | Dieselben Lagen mit dem alten Stress- und Vergleichsspieler (GX, TX). |
| `kampagnen/phase2/` | Freie Langkampagnen der Wellen A–D auf N2 bis N6 (Präfix = Kandidat): Warrior W, Rogue R, Mage M, mit `user_v2` (Welle A) und `user_v3`. |
| `kampagnen/phase3/` | Abschlusskandidat N8: die drei Langkampagnen und der Rogue-Lauf `P3-R-43002-N8-T1` (66 Eingaben, Ende durch Anbieter-429). |
| `kampagnen/abgebrochen/` | Alle abgebrochenen, durch Tod beendeten und Teilläufe, jeweils mit `ABBRUCH.md` (Grund und Klasse). Dazu die drei N7-Läufe der Phase 3. Wiederholungen tragen `-T1` bis `-T3`. |
| `auswertung/` | Bewertungen je Lauf (`*.eval.json`), Rubrik (`RUBRIC.md`) und Bewerterauftrag (`N_EVAL_BRIEF.md`), Beobachtungsliste (`WATCH.md`), Laborregister aller Runden (`REGISTER_N2.md`), Experimentregister (`EXPERIMENTE.md`), Kennzahlen aller Gruppen (`KENNZAHLEN_NUTZERTEST.md`), Profiltreue (`fidelity_N1.json` bis `fidelity_N4.json`, `FIDELITY_P3_*.json`), Notizen zu D1/D3, D4 und D6, Prüfung der Wächter-Sperre (`HALT_REVIEW.md`), Revisionsprobe N8 (`REVISIONSPROBE_N8.*`), ST-Smoke und Release-Protokoll N8 (`st_smoke_N8/`), Vorschlag COND-01 mit Rot/Grün (`proposals/COND-01/`, nicht übernommen). |
| `experimente/probes/` | Gegenproben mit aufgezeichneten Anfragen und Ergebnissen: `elsewhere` (N2-09), `regcard` (REG-01), `gate` (DUN-01), `back` (BACK-01, zurückgelassene Tiere). |
| `messung/` | Ledger, Budget, Halte und Transport des Wächters (`meter/`); Anfrage- und Antwortkörper abgeschlossener Läufe und Proben; Protokolle der Warteschlangen und Digests (`protokolle/`). |
| `profil/` | Profilanalyse der persönlichen Usertests (`testrun_10b/user-*`): Bericht, Kennzahlen, Few-Shot-Kandidaten, Skripte, Annotationen. |
| `werkzeuge/` | Labor-Werkzeuge (Runner-Steuerung, Wächter, Aggregation, Revisionsprobe, Archiv), Leitfäden (`guides/`) und Laufpläne (`plans/`). |

Jeder Lauf enthält Chat, Completion-Log (Anfragen und Antworten), Spielerentscheidungen, Zustände (`run.json`,
`evaluation.json`), HUD-Wege, Bildschirme, Digest und Runner-Protokoll (`runner/`). Textdateien sind mit xz komprimiert,
Markdown und Bilder nicht.

## Kosten (Ledger, endgültig)

| Gruppe | Obergrenze | USD | Inhalt |
|---|---|---|---|
| tech | 0,02 | 0 | kein Providerlauf nötig |
| p1 | 0,40 | 0,3005 | Phase 1, Kurzläufe `user_v1` |
| x | 0,15 | 0,1363 | alter Spieler (0,0595) und vier Gegenproben (0,0768) |
| p2 | 1,50 | 1,4229 | 16 Läufe der Wellen A–D |
| p3 | 1,08 | 0,9120 | N7-Teilläufe 0,1565, N8-Läufe 0,7555 |
| **Summe** | operativ 2,95 (Auftrag 3,00) | **2,7717** | |

Unterbrechungen (alle Klasse 6) und Datenlücken: Abschlussbericht, Abschnitt 10.

Prüfsummen aller Dateien stehen in `MANIFEST.sha256`.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 422 Dateien (43.9 MiB; `*.jsonl.xz`, `*.log.xz`, `*.png`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../../recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
