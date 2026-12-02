# Belege .283 – Fachplan IMM (audiovisuelle Atmosphäre)

[Abschlussbericht und Installation](../AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md) · Abschlusscommit [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8) auf `experiment/211-openrouter-helper-single-runner`

Originalausgaben der Abschlussprüfung vom 02.12.2026 in der Cloud-Entwicklungsumgebung (Node 22.23.5). Keine Medien, keine persönlichen Daten; der Smoke lief in der markierten isolierten Sandbox mit Mockprovider und künstlichen Kleinstdateien.

| Datei | Inhalt |
|---|---|
| `test_ui_summary.txt` | `npm run test:ui` am Abschlussstand: 35 Dateien, 262 Tests, 0 Fehler; T10-Messzeile |
| `t10_messung.json` | T10-Messwerte (5.041 Nachrichten, 2.480 Ankünfte) |
| `replay_check_summary.txt` | `npm run replay:check`: 2.235 Fälle gegen Referenz `920d1d7b`, 0 abweichend |
| `replay_modern.log` | `npm run replay:modern`: 298 Fälle, 0 offen |
| `smoke_atmosphere_report.md`, `smoke_atmosphere_report.json` | Bericht des isolierten Smokes `--mode atmosphere` (SillyTavern 1.19.1, Chromium 158): OK 50/50 |
| `smoke_atmosphere_checks.json` | Atmosphäre-Prüfungen (24), Zeiten (Dynamic Audio: Pause 311 ms, Wiederaufnahme 942 ms; Autoplay vor dem Klick: `playing`), angefragte Testdateien, fehlschlagende Anfragen (keine) |
| `smoke_atmosphere_result_checks.json` | alle 50 Prüfungen des Laufs, Seitenfehler (keine) |
| `atmosphere_bar_open_760.png` | Screenshot der ausgeklappten Leiste bei 760 px (künstliches 8×8-Hintergrundbild) |
| `r283_smoke_atmosphere_report.md`, `r283_smoke_atmosphere_report.json` | Restkorrektur (Bericht §12): isolierter Smoke `--mode atmosphere` am Produktstand `e2f1db16`: OK 50/50 |
| `r283_smoke_atmosphere_checks.json` | Atmosphäre-Prüfungen des Restkorrektur-Smokes (24), Zeiten (Dynamic Audio: Pause 318 ms, Wiederaufnahme 308 ms; Autoplay vor dem Klick: `playing`), angefragte Testdateien, fehlschlagende Anfragen (keine) |
| `r283_smoke_atmosphere_result_checks.json` | alle 50 Prüfungen des Restkorrektur-Smokes, Seitenfehler (keine), Zahl der Mockprovider-Aufrufe (18) |
| `r6r7_gpt_probes_9c25d4ea.json` | R6/R7 (Bericht §13): Ausgabe der GPT-Gegenproben `gpt_restpatch/probes.mjs` am korrigierten Produktstand `9c25d4ea`, beide `pass: true` (am geprüften Stand `30186455`: siehe `gpt_restpatch/probes_current.json`) |

**Restkorrektur:** Die Rot-/Grün-Proben und gezielten Testläufe der Restkorrektur (73/73, 13/13) sind im [Bericht §12](../AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#12-restkorrektur-nach-dem-unabhängigen-gpt-diffreview-gpt-283-r1r5-befund-81) und im Paketprotokoll beschrieben; als Originalausgabe liegt hier nur der Smoke (`r283_*`). Der Smoke-Bericht nennt den Checkout `e2f1db16` ohne lokale Änderungen; die Installationsreferenz `30186455` ändert gegenüber `e2f1db16` nur Dokumentation.

**Hinweis zum Smoke-Bericht:** Er nennt den Checkout `36d37ba4` „mit lokalen Änderungen“. Diese Änderungen waren genau die Werkzeugkorrektur des Smokes und Dokumentation, danach als `9fce9429` committet; das Produkt ist in beiden Ständen identisch (`git diff 36d37ba4 9fce9429` berührt nur `README.md`, `docs/` und `tools/st_live/atmosphere_smoke.mjs`).

## SHA256

```
73b5aaedf7e772159c7edac6d400716f187ce5069af3ef66f5ab0616c4bfb9f5  atmosphere_bar_open_760.png
6b57c70201791985abef6072aaf18c880bfa076badbc0750e94d8399258a2d00  r283_smoke_atmosphere_checks.json
211aa943c872bcf4a07621f99e4a4123762695bef145a2411f2e8e09d5319508  r283_smoke_atmosphere_report.json
059f18b8fabaff28a82ee4fee085b47b1f0ce91595c0ef0489c1037b3c785e53  r283_smoke_atmosphere_report.md
c823b836c0a675a0ef7ba5722e8331e1dda98d72f8320268b4bfb10fbab15dcf  r283_smoke_atmosphere_result_checks.json
cdc6d2035a27741d2651df9d15a373047b684b020f84e6852fde3fb7dbcaa4ec  r6r7_gpt_probes_9c25d4ea.json
2fe26c27d11963ffcd9c6d728f0429d0743c80dfdfec9513ce72ab9a1c967423  replay_check_summary.txt
fb6ceaca41721c009dc077d3536556c785869045886bda6ce9adda7c62dfb081  replay_modern.log
36f89843b13233b79543f8d32c840d849829b249a59768bf24024dc5d9c608be  smoke_atmosphere_checks.json
dd3dbef811188b2839ccadd6ffad26c052c05cfe651c9ac52992fc5acf27825f  smoke_atmosphere_report.json
7a1de0382cf5a5f6687d8395f7a80955b9790b73f4f1d35c57c7def8d4d9a67b  smoke_atmosphere_report.md
26ffbf4f505e081b563fdf7b9c780e8a1f72e5da825f0976eb1dc0fafa92f114  smoke_atmosphere_result_checks.json
3e91204aa7d0cc90b018bf5ba87fb1314c80a9304240b417b20a2b408a8dfba3  t10_messung.json
00794dbe0fa9bb6c281e18d41b1bf91d8b324cf801f5070c66c4478eb120c22b  test_ui_summary.txt
```

## Unabhängiger GPT-Abschlussreview R6/R7

Eigene Ausführung am unveränderten Produktcode der Installationsreferenz `6699fb75` (Produkt `9c25d4ea`). [Review §7](../AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026). Die ältere Datei `r6r7_gpt_probes_9c25d4ea.json` bleibt Claudes Nachweis.

| Eigener Beleg | Ergebnis |
|---|---|
| [r6r7_gpt_tests_6699fb75.txt](r6r7_gpt_tests_6699fb75.txt) | Gezielte Tests 37/37, 0 übersprungen |
| [r6r7_gpt_unabhaengig_6699fb75.json](r6r7_gpt_unabhaengig_6699fb75.json) | Unveränderte ursprüngliche Gegenproben R6/R7, beide `pass: true` |

SHA256 der ergänzten eigenen Belege

```
c06c527ad2a70edef2105dbfe269adfbd262dbd26ae38f51e75719187c88196e  r6r7_gpt_tests_6699fb75.txt
cdc6d2035a27741d2651df9d15a373047b684b020f84e6852fde3fb7dbcaa4ec  r6r7_gpt_unabhaengig_6699fb75.json
```
