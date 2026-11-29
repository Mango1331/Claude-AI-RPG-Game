# UI-01 – Material zum Designsystem und Bedienkonzept

Gehört zu [AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md](../AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md). Dieser Ordner ist kein Produktstand, und die Produktbasis .270 (`5ae062b9`) bleibt unverändert.

**Historischer Prototyp.** Er ist Gestaltungsvorlage und Beleg, nicht die Umsetzungsvorgabe. Maßgeblich ist der [UI-Masterplan](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md). Layout B (`screens/protoB/`) ist nach D1 aus der aktiven Planung entfallen und bleibt nur als Archiv. Der Prototyp-Code enthält die bestätigten Befunde UI-R1 bis UI-R6 noch; er wird nicht unverändert übernommen.

| Pfad | Inhalt |
|---|---|
| `prototype_ui01_gegen_5ae062b9.diff` | lokaler Prototyp gegen .270: Designsystem, Tab-Hub (Layout A/B), Wege & Ziele mit typisiertem GO, Zugkarte, Hintergrund je Ort, Party-„null“-Fix, Tests |
| `screens/base270/` | Screenshots des unveränderten .270 im echten SillyTavern 1.19.0 (isoliert, Mock-Provider) |
| `screens/protoA/` | dieselben Spielstände mit Prototyp, Layout A (kompakt integriert) |
| `screens/protoB/` | dieselben Spielstände mit Prototyp, Layout B (Seitenpanel ab 1240 px) |
| `screens/*/run.json` | Aufnahmeliste, Provider-Aufrufe (0), Laufzeit der Zugkarte je Szene |
| `tools/prep_scenarios.mjs` | schneidet Spielstände aus archivierten Modellserien-Chats (`testrun_10b`) |
| `tools/ui01_screens.mjs` | Screenshot-Treiber im isolierten ST (`--engine --scenarios --out --layout a\|b --bg`) |
| `tools/make_bg.py` | erzeugt prozedurale Testhintergründe (keine privaten Bilder) |
| `tools/probe_travel.mjs` | gibt die Zielmenge von Wege & Ziele je Zustand aus |
| `tools/probe_ui1_binding.mjs` | UI-R1: Planner-Bindung einer typisierten GO in `hud_free` (Prototyp-Engine) |
| `tools/probe_ui1_inside.mjs` | UI-R3: Reiseziele tief im Dungeon (User20 M48), archiviert und mit synthetischem Reiseziel |
| `tools/make_test_fixture.py` | packt die Spielstände zur Testfixture `tests/ui01/scenarios.json.gz` |

Die Szenen s01 bis s15:

| Nr. | Szene |
|---|---|
| s01 | Stadt |
| s02 | Gildenbrett |
| s03 | Reisepanel |
| s04 | Ziel gewählt |
| s05, s05b | PULSE-Halt |
| s06, s06b | Dungeon |
| s07 | Kampf |
| s08 | Handel |
| s09 | Party |
| s10 | Charakter |
| s11 | Inventar |
| s12 | Aufträge |
| s13 | Anwesende |
| s14 | schmale Breite (820 px) |
| s15 | helle Kontrastprobe |

Die Anleitung zur Wiederholung steht in §15 des Berichts.
