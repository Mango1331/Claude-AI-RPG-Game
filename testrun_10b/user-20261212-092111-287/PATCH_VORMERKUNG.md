# Vormerkung nächster Patch – User29

## U28-02-R1 – HUD-Hinweis zu festem Flächenband präzisieren

**Status:** vom Nutzer am 12.12.2026 für den nächsten Patch ausgewählt; noch nicht umgesetzt, kein separater sofortiger Implementierungsauftrag. Kleine Text-/HUD-Korrektur, kein Spieltestblocker.

**Quelle:** GPT-Gegenreview der [User28-Korrekturen](../user-20261212-025145-287/UMSETZUNG_KORREKTUREN.md), Produktstand `e8f4cf8c319db1d9e04684b99497808b8bd0f57b`. Code: [action_composer.js (aimHint)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e8f4cf8c319db1d9e04684b99497808b8bd0f57b/avereth-engine/src/action_composer.js#L333), [combat.js (singlePcAction)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e8f4cf8c319db1d9e04684b99497808b8bd0f57b/avereth-engine/src/combat.js#L1572).

**Befund:** Der neue Hinweis zur festen Bandauswahl vermittelt, dass ein Flächenangriff das gewählte Band trifft, solange dort noch ein Gegner steht. Tatsächlich verwendet die vorhandene Mechanik einen repräsentativen Zielgegner und prüft dessen Band beim eigenen Zug. Verlässt dieser Referenzgegner das gewählte Band oder ist er kein gültiges Ziel mehr, kann der Angriff ausfallen, obwohl andere Gegner im Band verblieben sind.

**Korrektur:** Hinweis für festes Band knapp und zutreffend formulieren. Bei Bewegung des Referenzgegners kann der Angriff entfallen; die Alternative „Gegner als Anker“ erklären, ohne Treffer oder Reichweite zu versprechen. Auch den allgemeinen Hinweis ohne Initiativewarnung prüfen. Bestehende Zielwahl, Initiative, Reichweiten-, Ressourcen- und Kampfmechanik unverändert lassen. Keine zusätzliche Modellanfrage. Gezielter HUD-Texttest genügt, soweit keine weitere Funktion geändert wird.

Keine neue Kampfmechanik aus diesem Restpunkt ableiten. Sollte User29 einen tatsächlichen Mechanikfehler zeigen, getrennt bewerten.
