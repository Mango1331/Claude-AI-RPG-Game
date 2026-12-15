## Bestehende Installation von .294 oder älter

1. Chats, persönliche Charakterkarte, Preset, World Info und eigene Medien sichern. SillyTavern beenden. Den alten Erweiterungsordner vollständig aus dem Extensions-Verzeichnis nehmen. Sicherung außerhalb dieses Verzeichnisses aufbewahren.
2. Den neuen Ordner `avereth-engine` nach `SillyTavern/data/<Benutzer>/extensions/` kopieren. `manifest.json` und `index.js` müssen direkt unter `avereth-engine` liegen. Nur eigene Medien aus der Sicherung übernehmen. Keine alten JS-, Karten- oder Inhaltsdateien zurückkopieren.
3. ST starten und mit Strg+F5 neu laden. In der Erweiterungsverwaltung `4.3.0-c.6.6.295` prüfen. Engine V4 und Planner C verwenden.
4. Beim **bisherigen Charakter** die Description durch den vollständigen Text aus `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen und speichern. Die zweite Zeile enthält `Contract revision: 4.3.0-c.6.6.295`. Bestehende Chatzuordnung, Begrüßung und persönliche Daten behalten. Die komplette JSON-Karte aus `Import` ist für neue Charaktere gedacht.
5. Die überarbeitete `Import/Avereth World Lore v0.15.json` importieren. Der bekannte Name ist absichtlich gleich geblieben. Die gesicherte alte Fassung inaktiv lassen. In Character Lore genau die neue Datei zuordnen und eine zusätzliche globale Aktivierung derselben Lore ausschließen. Bei automatischer Namensnummerierung die Zuordnung von Hand prüfen.
6. Vor dem Import im Chat-Completion-Menü kurz ein anderes Preset auswählen, zum Beispiel `Default`. Keinen Spielzug senden. Dann `Import/Avereth Narrator V4.json` importieren und ausdrücklich die neue Fassung auswählen. Falls Avereth bereits angezeigt wird, nochmals weg- und zurückwechseln. ST kann beim Austausch einer gleichnamigen Datei die alte Einstellung aktiv lassen. Im Prompt Manager den aktiven **Main Prompt** öffnen und nach „Let a local detail carry the setting“ suchen. Fehlt der Satz, die Sicherung aufbewahren und die neue Datei unter eindeutigem Namen importieren und auswählen. Keine zweite V4-Vertragskopie im Systemprompt einfügen. Vor dem Weiterspielen die persönliche Verbindung und Modellauswahl prüfen.
7. Bestehenden Chat laden. Status, Standort und Questliste mit dem letzten Spielstand vergleichen. Eine unbekannte Gegend darf allein durch Kartenlesen keine Gefahrenanzeige erhalten. Der nächste neu geplante Spielzug verwendet den Atlasvertrag. Ein alter bereits gebuchter Spielerzug behält beim Neugenerieren seine frühere Ortsregel.

## Neue Installation

Schritte 1 bis 3 sinngemäß ausführen. In Schritt 4 `Import/Avereth V4.json` als Charakter importieren. Danach die beiden anderen Importe wie oben zuordnen, eine Kampagne eröffnen und die gespeicherte Begrüßung abwarten. Der geschlossene Test verwendet ST 1.19.1. Persönliches Modellverhalten und Kosten hängen von der eigenen Verbindung ab.

## Rückkehr zur Sicherung

Bei Problemen zuerst den neuen Stand exportieren. ST beenden und Erweiterung, Charakter, Lore, Preset und Chat aus derselben Sicherung zurückholen. Eine Rückwärtskompatibilität von bereits unter .295 fortgeschriebenen Chats zu .294 oder älter ist nicht zugesichert.
