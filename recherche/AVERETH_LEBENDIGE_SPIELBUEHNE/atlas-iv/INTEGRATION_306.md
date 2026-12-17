# Atlas IV auf A0 · Build 4.3.0-c.6.6.306

Am 17.12.2026 hat der Nutzer nach dem [GPT-Gegenreview](GPT_GEGENREVIEW.md) und der [Korrektur AT4-GPT-01](KORREKTUR_AT4_GPT_01.md) die Übernahme in die reguläre Produktlinie A0 und die Dokumentation auf `main` freigegeben.

| Stand | Commit |
|---|---|
| A0 vor der Übernahme · .305 | [`004374b8c5ed41af05048f100067b34067d7086e`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/004374b8c5ed41af05048f100067b34067d7086e) |
| Freigegebener Stand · `experiment/atlas-iv` | [`31a5047aa7993d244888744c940aa8cb50596bc8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/31a5047aa7993d244888744c940aa8cb50596bc8) |
| A0 · `experiment/211-openrouter-helper-single-runner` · .306 | [`2a3df80ae9e1019c907a3dc617579408de0c63a6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2a3df80ae9e1019c907a3dc617579408de0c63a6) |

A0 war der direkte Vorfahr aller sieben Atlas-Commits. Die Übernahme erfolgte per Fast-Forward ohne Konflikte. Der [abschließende Build-Commit](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/31a5047aa7993d244888744c940aa8cb50596bc8...2a3df80ae9e1019c907a3dc617579408de0c63a6) passt die Versionsangaben in `manifest.json`, `package.json` und `src/util.js` sowie die Dokumentation an. Der Experimentierbranch bleibt erhalten.

## Im Spiel

- Der vierstufige Atlas vereint Karte, Ortsbaum, Suche, Reiseplanung, Auftragsziele und Dungeonpläne. Er ersetzt die separate Gemäldeansicht. Ein Fokuswechsel zeigt die räumlichen Nachbarn. Erst das Absenden einer Reiseaktion startet die Reise.
- Die 42 Städte verfügen über die fünf Standardgeschäfte, die 65 Dörfer über abgestufte Versorgung. Der bestätigte Stadtbesuch macht öffentliche Adressen bekannt. Geheime Orte bleiben verborgen.
- Fünf Herrschaftssitze und drei große Startstädte haben eigene Adelsviertel. In Cinder Throne und Thornheart sind sie auch ohne vorgegebene Anlaufstelle direkt erreichbar. [Kartenaufnahmen](KORREKTUR_AT4_GPT_01.md#aufnahmen-aus-dem-prüflauf)

## Nachweise und Installation

Die [Erstfassung](README.md) bestand [76 von 76 Prüfungen](pruefung.json), der [Korrekturstand](KORREKTUR_AT4_GPT_01.md) [42 von 42](pruefung-adelsviertel.json). Beide Auswahlen überschneiden sich. Auf Nutzerwunsch entfiel ein erneuter Testlauf bei der Übernahme. Geprüft wurden Git-Abstammung, Änderungen, Versionsreferenzen und Remote-HEADs. Es gab keine Modellaufrufe und keine persönliche Installation.

**Von .305 auf .306** den vollständigen [Erweiterungsordner](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2a3df80ae9e1019c907a3dc617579408de0c63a6/avereth-engine) ersetzen, damit die entfernten Dateien entfallen. Anschließend SillyTavern neu laden. Karte, Preset und Lorebook bleiben unverändert. Die Protokollgrenze bleibt .305. Begonnene .305-Kampagnen können fortgesetzt werden. Die öffentlichen Verzeichnisse werden bei der nächsten bestätigten Ankunft ergänzt. [Installationshinweise](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2a3df80ae9e1019c907a3dc617579408de0c63a6/avereth-engine/docs/BUILD_306_ATLAS_IV.md)
