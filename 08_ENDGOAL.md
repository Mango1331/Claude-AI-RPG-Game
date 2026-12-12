# Avereth – Endgoal (langfristige Vision)

Stand: 12.12.2026 · Gemeinsame Überlegungen von Nutzer und GPT. Bewusst unverbindlich, jederzeit anpassbar; kein Fachplan, keine Kanonänderung und kein Implementierungsauftrag.

## Vorstellung

Avereth könnte langfristig ein eigenständiges, animiertes 2D-Fantasy-RPG werden. Die freie LLM-Narration, eigene Texteingaben, dynamische Quests, NPCs und Progression bleiben erhalten. Ein eigener Spielclient könnte SillyTavern ersetzen: Aktionen über klickbare Figuren, Fertigkeiten, Inventar, Händlerfenster und Karten statt ausschließlich Chat und HUD. Freitext bleibt möglich, auch wenn eine Handlung nicht grafisch darstellbar ist.

Die bestehende Engine bleibt für Regeln, Kampf, Ressourcen und dauerhaften Weltzustand maßgeblich; Planner, Narrator und Extractor behalten grundsätzlich ihre Aufgaben. Die grafische Ebene visualisiert die Ergebnisse, ohne eine zweite Spielmechanik zu schaffen.

## Grafik und Welt

- Einheitlicher 2D-Stil, beispielsweise Pixel-Art oder animierte handgezeichnete Sprites. Vorgefertigte oder erworbene Tilesets, Modelle als 2D-Sprites, Hintergründe, Animationen, Zaubereffekte und Audio.
- Klick auf eine Fertigkeit und einen Wolf: dieselbe strukturierte Aktion wie im bisherigen HUD, mechanische Auflösung durch Avereth, anschließend passende vorbereitete Feuerball-, Treffer- oder Ausweichanimation. Grafische Bewegung und Klicks dürfen keine ungebuchten mechanischen Folgen verursachen.
- Die heutige HUD-Karte könnte eine interaktive Welt-, Regions- und Stadtkarte mit Standort, Reisewegen, entdeckten Orten und Questmarkierungen werden.
- Königreiche, große Landschaften, Verkehrswege und insbesondere Städte könnten stärker vorgegeben und grafisch gestaltet werden. Kleinere Orte unterhalb der Stadtebene (z. B. Dörfer, Höfe, Lichtungen und Lager) können weiterhin dynamisch entstehen, ebenso Geschichten, Begegnungen und NPCs. Wie viel genau fest gestaltet wird, bleibt offen.
- Wiederbesuchbare dynamische Orte könnten über gespeicherte Layouts, Bausteine und Seeds visuell konsistent bleiben. Bei fehlender passender Grafik bleibt die Narration maßgeblich.

## Technische Leitidee

Grafik und Animationen werden nicht während des Spiels durch KI generiert. Lokale Assets werden über Orts-IDs, Kreaturenarchetypen, Fertigkeiten, Ereignisse und weitere strukturierte Merkmale möglichst deterministisch ausgelöst; generische Darstellungen dienen als Rückfall. Die Zuordnung muss zuverlässig sein und beim Laden oder Revidieren des Spielstands zum Zustand passen.

Mehr lokale Dateien und Speicherbedarf sind akzeptabel. Das Modell erhält nur die spielrelevanten Informationen, nicht die Grafikdateien oder vollständigen Tilemaps. Ziel sind keine zusätzlichen Modellaufrufe für die Darstellung und keine zusätzlichen Wartezeiten durch generative Grafik. Eine konkrete Clienttechnik und Assetstrategie sind noch nicht entschieden.

## Möglicher Weg dorthin

Zuerst die aktuelle Engine und das natürliche Spiel stabilisieren. Viel später könnten ein eigener Client, eine interaktive Karte, animierte Kämpfe, feste Stadtumgebungen und dynamische kleine Schauplätze schrittweise folgen. Reihenfolge, Umfang und Grafikstil sind offen. Keine vorsorglichen Architekturänderungen oder neuen Geografieregeln allein für diese Vision.
