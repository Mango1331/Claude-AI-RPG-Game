# Avereth .307 · Spielbühne und Rendering

Auf A0 enthält `4.3.0-c.6.6.307` die weiterentwickelte Kampfbühne auf Basis von [Atlas IV](BUILD_306_ATLAS_IV.md). Die fünf freien Bildstudien und das Formationslabor bleiben in der [separaten Sichtung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/recherche/AVERETH_UI_RENDERING_ARCHITEKTUR).

## Was sich im Spiel ändert

- Figuren erhalten überarbeitete Proportionen, festeren Stand und nachschwingende Kleidung. Die Bühne verwendet Figuren wieder und beendet Animationen abgelöster Szenen.
- Auf Reisen bleibt die Reiseansicht während der Übergabe des Erzähltexts sichtbar. Die Kompassblende führt zum bestätigten Ergebnis, auch bei einem Zwischenhalt.
- Kampfkommentare erscheinen in der normalen Textfarbe. Das Siegfenster zeigt den bestätigten PP-Fortschritt der eingesetzten Fähigkeiten einschließlich Rangwechsel und Restpunkten.
- Der Chat zeigt die gebuchte Ausrüstungsänderung. Nach dem Tod führt die Chronik direkt ins Heldenatelier.

## Wechsel von .305 oder .306

Nach einer Sicherung bei geschlossenem SillyTavern den vollständigen Ordner `avereth-engine/` in `SillyTavern/data/<Benutzer>/extensions/` ersetzen. SillyTavern starten, mit Strg+F5 neu laden und in der Erweiterungsverwaltung die Version prüfen. Erzählerkarte, Preset und Lorebook bleiben unverändert. Die Protokollgrenze bleibt .305. Chats ab .305 können fortgesetzt werden, für ältere Chats gilt weiterhin der Neustart.
