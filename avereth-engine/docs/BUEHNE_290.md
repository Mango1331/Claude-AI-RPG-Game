# Avereth · Bühne für SillyTavern 1.19.1

Experiment auf Engine 4.3.0-c.6.6.290, Planer plan-c0.9-p03. Die Enginekennung bleibt erhalten. Der Branch `experiment/290-ui-stage` dient der getrennten Erprobung. Die reguläre Übernahme und Ablösung alter Nachrichtenkarten sind offen.

## Einrichten

1. Verwende für die Probe eine getrennte ST-Installation und eine **neue Kampagne**. Beende ST vor dem Kopieren. Bewahre einen bisherigen Erweiterungsordner separat außerhalb des Extensions-Verzeichnisses auf.
2. Kopiere den vollständigen Ordner `avereth-engine` nach `SillyTavern/data/<Benutzer>/extensions/avereth-engine/`. Direkt darin müssen `manifest.json` und `index.js` liegen. Entferne keine persönlichen Daten. Mische keine Dateien zweier Builds.
3. Starte ST neu. Importiere `lorebook/Avereth_World_Lore_v0.15.json` und wähle es als Character Lore der Avereth-Karte. Verwende als Description den unveränderten Inhalt von `content/narrator/Avereth_Narrator_Contract_v4.txt` (Vertragsrevision .288) und als Chat-Completion-Preset `presets/Avereth Narrator V4.json`. Das Installationspaket enthält zusätzlich eine vorbereitete ST-Karte im Format Character Card V2. Prüfe nach dem Import die Lore-Zuordnung.
4. Verwende eine Einzelkampagne mit aktivierter Avereth-Erweiterung, V4 und Planer C. Sobald die Begrüßung gespeichert ist, erscheint **✦ Bühne** über dem echten Eingabefeld. Bei „Speichern offen“ den Chat prüfen und bei zutreffendem Stand die vorhandene Schaltfläche „Abschluss prüfen / fortsetzen“ verwenden. Es gibt keinen automatischen zweiten Versuch.
5. Die Oberfläche braucht keine zusätzlichen Webdienste. Für erzählte Spielzüge gilt die bisherige ST-Modellkonfiguration einschließlich möglicher Kosten. Die Entwicklertests verwenden ausschließlich lokale Testantworten. Eine funktionierende Erzählverbindung wird vom Paket weder eingerichtet noch mitgeliefert.

## Erste Spielrunde

- Wähle eine Klasse und sende die Auswahl. Wähle anschließend die geforderte Anzahl Fähigkeiten. Die Alternativen und Beschreibungen bleiben auch im Chat.
- **Atlas** öffnet die aktuelle Umgebung. Wähle einen Ort für Details, öffne seine Unterorte oder wechsle eine Ebene nach oben. „Mein Ort“ bringt dich zurück. Probier Zoom, Suche, Sternenkarte, Verlauf, Ziele und im Dungeon den Raumplan. Wege sind Angebote der Engine. Sie erzeugen einen Entwurf. Erst Senden beginnt die Reise.
- **Aufträge** und die Karte rechts auf der Bühne führen zu Brett, laufenden Verträgen und Abgabe. Direkt bestätigte Aktionen können sofort senden. Im Handel sind Warenwahl, Menge und „Alle“ zunächst unverbindlich. Lies vor dem Abschluss den ausgewiesenen Preis und den Begleittextmodus.
- **Charakter** und der Werteblock führen zu Profil, Attributen, Fähigkeiten und Entscheidungen. Punkte mit Plus und Minus einstellen, Vorschau prüfen und ausdrücklich bestätigen. `#assign` bleibt verfügbar. **Inventar** öffnet Ausrüstung, Gegenstände und Bodenfunde. Über **Personen**, **Gruppe** und **Chronik** findest du Kontakte, Begleiter und frühere Erzählungen.
- **Kampf** dient auch zum Vorbereiten außerhalb einer laufenden Begegnung. Figur oder Liste und Fähigkeit wählen. Auf der fokussierten Bühne wählen die angezeigten Ziffern eine Fähigkeit. Sie schreiben im Textfeld normale Ziffern. Bei mehreren Gegnern Band, Anker, Bewegungsziel und Reihenfolge unterscheiden. Prüfe Vorschau, Kosten und Entwurf. Benutze „Entfernen“, um zum reinen Freitext zurückzukehren. Bei Kombination mit Text zwischen „nur Rollenspiel“ und zusätzlichen Handlungen unterscheiden.
- Die **Zugbilanz** kommt aus dem gebuchten Ergebnis. Überspringen beendet nur die Darstellung. Unter ⚙ lassen sich Bewegung und Figurenstil umschalten. **Lesen** wechselt zwischen normaler, vergrößerter und geschlossener Lesespalte. **HUD** schaltet die Kampfdetails im Verlauf um. Die gespeicherten Nachrichten bleiben erhalten.
- **Werkzeuge** zeigt die bisherigen Reiter, etwa Rast, die klassische Zielwahl und die bekannten Wege. ♫ öffnet die Atmosphärenleiste. Ausklappen zeigt je einen Regler für Musik und Umgebung. Für das optionale persönliche Paket gilt [die Medienanleitung](ATMOSPHAERE_MEDIEN.md). Ohne Tondateien bleiben die Kanäle stumm.
- Esc schließt ein Buch bzw. die interne Rückfrage. Bearbeiten, Swipe, erneute Generierung, Stopp und Laden folgen ST. **ST** rechts oben beendet die Bühne. Zum Zurückwechseln der Version ST beenden, den Experimentordner beiseitelegen und die zuvor gesicherte Version wiederherstellen. Experimentchats getrennt lassen.

## Gestaltung und Grenzen

Die acht Kulissen auf `kulissen.png` und `lands.png` und sechzehn Miniaturen auf `cast.png` und `guests.png` sind eigens erzeugte Illustrationen (OpenAI ImageGen, Dezember 2026, erste Kulissen aus dem Avereth-Labor). Die Ortsstiche, Kompasszeichen, Symbole und Ornamente sind eigene SVG-Zeichnungen. Lokale Schriftdateien für Alegreya, Cinzel und Inter stammen aus dem Labor, mit SIL Open Font License und Urheberangaben unter `src/ui/stage/fonts/`. Alle Assets werden lokal geladen. Eigene zugeordnete Schauplätze haben Vorrang.

Die Miniaturen sind austauschbare Rollenbilder. Aussehen, Identität, Beruf und Ausstattung sind allein durch das Spiel belegt. Bei wiederholten Motiven und Widersprüchen zur Erzählung helfen Namen und Schattenrisse. Die Atlaslage ist schematisch. Ein historisch falsch zugeordnetes Zimmer bleibt bei seinem gespeicherten Elternort. Reisekosten, neue Entfernungen und Zugänge werden aus der Zeichnung nie abgeleitet. Desktop und Fenster ab 760 Pixeln haben Vorrang. Kleine Figurenstapel und lange Buchseiten können innen scrollen.

## Nachprüfen in der Entwicklungskopie

Die Tests liegen auf dem Produktbranch. Benötigt werden Node, Chromium und Playwright nach [TESTS.md](TESTS.md). Ausschließlich dafür angelegte, markierte Sandboxes einsetzen. Hostläufe ersetzen Testchats in dieser Sandbox.

```sh
npm run test:release
npm run smoke:st:check
npm run smoke:st:isolated
node tools/st_live/isolated.mjs --mode stage
# Erst nach Vorbereitung durch den isolierten Runner
AVERETH_ST_DIR="$AVERETH_ST_SANDBOX/SillyTavern" node tools/st_live/stage_combat.mjs
AVERETH_ST_DIR="$AVERETH_ST_SANDBOX/SillyTavern" node tools/st_live/stage_media.mjs
```

Die beiden Zusatzproben verwenden denselben Sandboxschutz, Installation, Mockserver und Buchungsweg. Die Medienprobe legt nur neue, künstliche Testdateien an und entfernt ausschließlich diese wieder. Sie simuliert auch einen Metadatenwechsel während der ersten Speicherprüfung. Die G20-Probe ergänzt einen historischen Teststand um Gruppenmitglieder und einen Außenstehenden. Für Leistungsproben Hostläufe nacheinander starten.
