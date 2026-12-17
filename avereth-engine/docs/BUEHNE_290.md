# Avereth · Spielbühne IV Plus mit Heldenatelier, Handel und lebendiger Welt .295 für SillyTavern 1.19.1

> Diese Anleitung beschreibt den Stand .295. Ab .306 sind Karte und Ortsbuch im [Atlas IV](BUILD_306_ATLAS_IV.md) vereint. Dort stehen auch die aktuellen Hinweise zum Umstieg von .305.

Engine `4.3.0-c.6.6.295` auf der regulären Entwicklungslinie `experiment/211-openrouter-helper-single-runner`. Enthält das Heldenatelier .293 und die Verträge der lebendigen Welt.

## Ordner austauschen

ST schließen. Bisherige Erweiterung, Chats, Charakterkarte und persönliche Medien sichern. Die bisherige Erweiterung außerhalb der Extensions ablegen. Den vollständigen Ordner `avereth-engine` aus dem Paket einsetzen. Nur die eigenen Medien zurückkopieren. ST starten und mit Strg+F5 neu laden. Die Verwaltung muss `4.3.0-c.6.6.295` zeigen.

Für bestehende Chats in der **vorhandenen** Charakterkarte die Description vollständig durch `content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Begrüßung und Chatzuordnung beibehalten. Das aktualisierte World Info aus dem Importordner einmal als Character Lore zuordnen und das aktualisierte V4-Preset importieren und aktivieren. Vorversionen deaktivieren. Kein Neustart der Kampagne erforderlich. Für neue Installationen enthält der Importordner auch die komplette Karte.

## Neu in .295

Der Planer verwendet die festen Atlasadressen. Die Gefahrenangabe einer Wildnis erscheint nach einem Besuch oder einem belastbaren Bericht. Jagdgruppen und zehn weitere F/E-Dungeons nutzen örtliche Arten.

## Neu in .294

- Die Klassenwahl zeigt sieben Frisuren als Miniaturen. Alle bisherigen Kennungen und Farben bleiben gültig. Cleave zeichnet einen breiteren fallenden Bogen. Dezente Lichtpartikel erscheinen nur mit voller Bewegung in sechs passenden Avereth-Kulissen.
- Ein Stern am Ortsnamen merkt ein bekanntes Ziel. Im Ortsbaum und auf der Weltkarte unter „Orte“ öffnet ein Favorit den aktuellen Ortsbucheintrag. Favoriten und Kartenansicht bleiben lokal in diesem Browser je Kampagne. Ein aktiv besuchter Dungeon zeigt selbst zurückgelassene Stücke in bekannten Räumen und wie viele der bekannten Räume einer Ebene du besucht hast.
- Im Gepäck unter „Details & Aktionen“ und „Vor Ort“ bestimmst du die Menge beim Fallenlassen und Aufheben. Die Anprobe bleibt bis zur gemeinsamen Bestätigung unverbindlich.
- Am Tresen öffnet „Warenkorb ansehen“ alle gewählten Positionen mit Stückpreisen und Zwischensummen. „Zurück zum Angebot“ stellt die Suche wieder her. Ein Wechsel zwischen Kauf und Verkauf beginnt einen neuen Korb.
- Nach dem Tod führen Chronik und „Zum ST-Chat“ zum Verlauf. Ein Spielstand wird dabei weder geändert noch zurückgesetzt.

## Neu einrichten

1. Verwende für die Probe eine getrennte ST-Installation und eine **neue Kampagne**. Beende ST vor dem Kopieren. Bewahre einen bisherigen Erweiterungsordner separat außerhalb des Extensions-Verzeichnisses auf.
2. Kopiere den vollständigen Ordner `avereth-engine` nach `SillyTavern/data/<Benutzer>/extensions/avereth-engine/`. Direkt darin müssen `manifest.json` und `index.js` liegen. Entferne keine persönlichen Daten. Mische keine Dateien zweier Builds.
3. Starte ST neu. Importiere `lorebook/Avereth_World_Lore_v0.15.json` und wähle es als Character Lore der Avereth-Karte. Verwende als Description den unveränderten Inhalt von `content/narrator/Avereth_Narrator_Contract_v4.txt` (Vertragsrevision .295) und als Chat-Completion-Preset `presets/Avereth Narrator V4.json`. Das Installationspaket enthält zusätzlich eine vorbereitete ST-Karte im Format Character Card V2. Prüfe nach dem Import die Lore-Zuordnung.
4. Verwende eine Einzelkampagne mit aktivierter Avereth-Erweiterung, V4 und Planer C. Sobald die Begrüßung gespeichert ist, erscheint **✦ Bühne** über dem echten Eingabefeld. Bei „Speichern offen“ den Chat prüfen und bei zutreffendem Stand die vorhandene Schaltfläche „Abschluss prüfen / fortsetzen“ verwenden. Es gibt keinen automatischen zweiten Versuch.
5. Die Oberfläche braucht keine zusätzlichen Webdienste. Für erzählte Spielzüge gilt die bisherige ST-Modellkonfiguration einschließlich möglicher Kosten. Die Entwicklertests verwenden ausschließlich lokale Testantworten. Eine funktionierende Erzählverbindung wird vom Paket weder eingerichtet noch mitgeliefert.

## Erste Spielrunde

- Wähle eine Klasse und sende die Auswahl. Wähle anschließend die geforderte Anzahl Fähigkeiten. Die Alternativen und Beschreibungen bleiben auch im Chat.
- **Atlas** öffnet zunächst den Kontinent. Beim erneuten Öffnen am selben Ort kehrt der Atlas zum zuletzt betrachteten Blatt und Ausschnitt zurück. Mit den Pfeiltasten lässt sich eine vergrößerte Karte bei Kartenfokus verschieben. Wähle eine Fläche oder einen Eintrag im Seitenbuch. Erstbesuche öffnen Landesblätter. Der Kartenpfad führt zurück. Geografisch und Politisch wechseln die Ansicht. Ziehen verschiebt die Karte, das Mausrad zoomt, 0 passt das Blatt ein. „Mein Standort“ zeigt den tiefsten bekannten Ausschnitt. Türkis markiert Alaric, Gold bekannte Auftragsziele. Orte ohne genaue Lage stehen am Blattrand. Im Reiter „Aufträge“ lassen sich einzelne Ziele hervorheben.
- **Ortsbuch & Reisen** öffnet die bekannte Ortsansicht mit Suche, Wegen, Gilde, Kunststilen und Dungeonplänen. Über „Weltatlas“ geht es zurück. Erst das Absenden einer Reiseaktion beginnt eine Reise. Kartenblätter und Maßstäbe ändern die Bewegung nicht.
- **Figuren** öffnen die verfügbaren Handlungen. „Mehr …“ führt zum Personenbuch. Ein Klick daneben schließt die Auswahl. „Ansprechen“ bereitet eine Eingabe vor. „Einladen“ schickt eine Einladung ab. Angebote führen zum Handel. Warenwahl, Menge und „Alle“ sind unverbindlich. Prüfe vor dem Abschluss Preis und Begleittextmodus.
- **Handel** öffnet bei passenden Geschäften den animierten Tresen. Eine Anprobe verändert die Ausrüstung nicht. Wähle Waren derselben Person und Handelsrichtung, prüfe Preis und Restbeutel und bestätige den Korb einmal. Verbindliche Paketgebote bleiben in der Einzelansicht unteilbar. **Gespräch** bereitet Freitext vor. Bei ruhigem PULSE schließt die Engine eindeutige Routinegeschäfte lokal ab. Unterricht, Unterkunft oder Verpflegung zu bezahlen löst weder Lernen noch Rast oder Verzehr aus. Eine eindeutige Sofortbehandlung kann direkt heilen.
- **Gildenhalle**. Bei einem zuständigen Clerk gibt „Registrieren – 20 Gold“ deinen Rufnamen weiter und bezahlt die Gebühr. Kennt dieser Clerk schon den vollen Namen, wird er im Register verwendet. Ein Klick kann sofort buchen. Das Brett ist nach bestätigter Ankunft in der Bühne im Auftragsbuch einsehbar, bei älteren Aufenthalten ggf. über „Brett lesen“. Die Erstellung neuer Aushänge kann wie bisher einen Modellaufruf benötigen.
- **Aufträge** und die Karte rechts führen zu laufenden Verträgen, Ziel, Rückweg und Abgabe. Eine eindeutige Bühnenwahl ohne eigenen Zusatztext kann bei Registrierung, Brett, Annahme oder Abgabe direkt eine Systemantwort erhalten. Bei einer Unterbrechung kann der normale erzählte Zug folgen. Für ein individuelles Gespräch nutze Freitext.
- **Heldenatelier** öffnet sich über die Charakterkarte, die Werte, Inventar oder Spellbook. Die Reiter verbinden Profil, Gepäck, Künste und Werdegang. Punkte mit Plus und Minus einstellen, Entwurf prüfen und ausdrücklich bestätigen. `#assign` bleibt verfügbar.
- **Ausrüstung** über einen Platz der Figur, direkt aus der kleinen Ausrüstungsleiste oder über „Anprobieren“ öffnen. Erst „Änderungen übernehmen“ bucht den ganzen Plan. Esc oder „Verwerfen“ löscht die Vorschau. „Details & Aktionen“ zeigt Nutzung, Übergabe oder Fallenlassen. „Vor Ort“ zeigt Bodenfunde.
- **Spellbook** zeigt Übungsbilder ohne Einsatz. Das Sternbild verknüpft erlernte Künste mit belegten Attributen und Evolutionen. „Lernen & Üben“ und „Entwicklung“ führen zu den bekannten Aktionen.
- **Werdegang** enthält die persönliche Chronik und das Schatzbuch. Sterne bleiben im Browser je Kampagne. Ein inaktiver Verlauf blendet seine Sterne aus. Über **Personen**, **Gruppe** und **Chronik** findest du Kontakte, Begleiter und frühere Erzählungen.
- **Kampf** dient auch zum Vorbereiten außerhalb einer laufenden Begegnung. Figur oder Liste und Fähigkeit wählen. Auf der fokussierten Bühne wählen die angezeigten Ziffern eine Fähigkeit. Sie schreiben im Textfeld normale Ziffern. Bei mehreren Gegnern Band, Anker, Bewegungsziel und Reihenfolge unterscheiden. Prüfe Vorschau, Kosten und Entwurf. Benutze „Entfernen“, um zum reinen Freitext zurückzukehren. Bei Kombination mit Text zwischen „nur Rollenspiel“ und zusätzlichen Handlungen unterscheiden.
- Die **Zugbilanz** folgt dem gebuchten Ergebnis. Wähle unter ⚙ die Kampfregie „Figuren“, „Spektakel“ oder „Klar“. Auch das Tempo und die Bewegung bis hin zur unbewegten Darstellung sind einstellbar. Überspringen beendet nur die Darstellung. Der Ausrüstungseffekt steht links. Bei einem Stufenaufstieg führt die Einblendung zur Verteilung.
- **Bücher** lassen sich während Erzählung und Weltabgleich durchblättern. Plane die Attributpunkte bereits jetzt. Erst wenn die Eingabe freigegeben ist, den aktuellen Stand prüfen und bestätigen. Es gibt keine automatische Warteschlange. Bei einem Chatwechsel, Edit oder Swipe können Entwürfe verworfen werden.
- **Lesen** verändert die Breite der Lesespalte und klappt sie ein. **HUD** zeigt die ausgeblendeten historischen Doppelanzeigen. Nachrichten bleiben erhalten. Die Darstellungswahlen und der Zoom im Ortsbuch gelten in diesem Browser auch für andere Kampagnen, sofern der Browser lokale Speicherung zulässt.
- **Werkzeuge** bietet weiterhin „Wege & Ziele“. „Rasten“ ist direkt auf der Bühne verfügbar. ♫ öffnet die Atmosphärenleiste. Ausklappen zeigt je einen Regler für Musik und Umgebung. Für das optionale persönliche Paket gilt [die Medienanleitung](ATMOSPHAERE_MEDIEN.md). Ohne Tondateien bleiben die Kanäle stumm.
- Esc schließt ein Buch bzw. die interne Rückfrage. Bearbeiten, Swipe, erneute Generierung, Stopp und Laden folgen ST. **ST** rechts oben beendet die Bühne. Zum Zurückwechseln der Version ST beenden, den Experimentordner beiseitelegen und die zuvor gesicherte Version wiederherstellen. Experimentchats getrennt lassen.

## Gestaltung und Grenzen

Die 221 Hintergründe des Gesamtatlas liegen in `src/ui/stage/world/plates/`. Die Quelldaten stammen aus `recherche/AVERETH_ATLAS/` auf main (`f3719fc5`). [Kartenbau und Tests](../tools/atlas/README.md) im Entwicklungscheckout.

Die acht Kulissen auf `kulissen.png` und `lands.png`, die 40 Miniaturen auf `cast.png`, `guests.png`, `travellers.png`, `beasts.png` und `townsfolk.png`, die acht Inventarsymbole auf `rewards.png` sowie die sechs Atlasdateien `atlas-*.webp` sind eigens erzeugte Illustrationen (OpenAI ImageGen, Dezember 2026, erste Kulissen aus dem Avereth-Labor). Die beweglichen Figuren mit Gelenken, Effekte, Ortsstiche, Kompasszeichen, Symbole und Ornamente sind eigene SVG-Zeichnungen. Lokale Schriftdateien für Alegreya, Cinzel und Inter stammen aus dem Labor, mit SIL Open Font License und Urheberangaben unter `src/ui/stage/fonts/`. Alle Assets werden lokal geladen. Eigene zugeordnete Schauplätze haben Vorrang.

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


## Originalzüge für den Vergleich

Für diese Entwicklungstests zusätzlich eine unabhängige Kopie des zweiten User32-Exports als JSONL-Datei bereitstellen. Die Treiber prüfen den Dateihash und laufen ausschließlich im markierten Testprofil. Die Spielprobe selbst braucht diesen Export und die Entwicklungstools nicht.

```sh
export AVERETH_ST_DIR="$AVERETH_ST_SANDBOX/SillyTavern"
node tools/st_live/stage_visits.mjs "$USER32_JSONL"
node tools/st_live/stage_guild.mjs "$USER32_JSONL"
# Für die Filmaufnahmen zusätzlich ffmpeg mit libx264
node tools/st_live/stage_replay.mjs "$USER32_JSONL" 19,33 flash,clear,actor
```
