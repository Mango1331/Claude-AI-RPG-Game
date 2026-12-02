# Avereth .283 – Neuinstallation und Änderungen für User23

**02.12.2026 · Vorbereiteter persönlicher Teststand: `8e94fc3576ddb5663ca11d08c24c693ff00998d9` auf `experiment/211-openrouter-helper-single-runner`.** Engine `4.3.0-c.6.6.283`, Erzählervertrag `4.3.0-c.6.6.282`. Enthalten sind .278–.282, IMM einschließlich R1–R7 und das gesamte OR282-Korrekturpaket einschließlich C01-Unterkunft.

Der Nutzer hat Dokumentationspflege und die Installationsanleitung für den nächsten persönlichen Usertest beauftragt. Der Code hat technisches GPT-GO ([OR282 §17](AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01), [IMM §7](AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026)). Installation und Start wurden hier nicht ausgeführt oder beobachtet. **Letzter archivierter persönlicher Test bleibt User22 auf .277.** User23 bekommt nach dem ersten Upload einen eigenen Runordner.

## 1. Was du für diese Installation brauchst

| Bestandteil | Vorgehen |
|---|---|
| Engine | vollständigen Ordner `avereth-engine` aus dem unten gepinnten Download ersetzen |
| Avereth-Erzählerkarte | **Description/Beschreibung** durch die Vertragsdatei aus diesem Download ersetzen; ihre Revisionszeile lautet `.282` |
| World Info | Lorebook aus diesem Download erneut importieren und der Karte zuordnen |
| Preset | seit User22/.277 unverändert; vorhandenes korrektes Avereth-V4-Preset weiterverwenden |
| Provider, Modell, API-Zugang, persönliche Kontext-/Ausgabewerte | bisherige persönliche Konfiguration beibehalten; das Enginebudget unten ist eine andere Einstellung |
| Medien | vorhandenes lokales Paket mit dem mitgelieferten Installer installieren bzw. prüfen |
| Spielstand | **neue Kampagne/neuer Chat**; alte Kampagnen und Exporte erhalten |

Die Gesamtänderungen werden in §6 nach Spielwirkung aufgelistet. Es ist kein schrittweises Installieren der Zwischenbuilds nötig.

## 2. Engine und Karte installieren

1. SillyTavern beenden. Den bisherigen Extensionordner, die Kartenbeschreibung und den bisherigen Lorebook-Import sichern. Den alten Extensionordner **außerhalb** des Ordners `extensions` ablegen, damit keine zweite aktive Kopie geladen wird. Alte Chats behalten.
2. [Genau diesen Commit als ZIP herunterladen](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/8e94fc3576ddb5663ca11d08c24c693ff00998d9.zip) und entpacken. Aus dem entpackten Repository ausschließlich den Unterordner **`avereth-engine`** nach
   `SillyTavern\data\default-user\extensions\avereth-engine\`
   kopieren. Für einen anderen ST-Benutzer dessen Benutzerordner verwenden. Den alten Ordner vollständig ersetzen, nicht darüberkopieren. `manifest.json` muss unmittelbar in `extensions\avereth-engine\` liegen.
3. SillyTavern starten. In der Avereth-Karte das Feld **Description/Beschreibung** vollständig durch den Inhalt von
   `avereth-engine\content\narrator\Avereth_Narrator_Contract_v4.txt`
   ersetzen und speichern. Die zweite Zeile muss `Contract revision: 4.3.0-c.6.6.282` heißen. Engine .283 plus Vertragsrevision .282 ist hier korrekt.
4. Unter World Info die Datei
   `avereth-engine\lorebook\Avereth_World_Lore_v0.14.json`
   neu importieren. In den Kartenoptionen als Character Lore verknüpfen und speichern. Den alten Import gesichert aufbewahren und für diese Karte nur die aktuelle Fassung verwenden. Keine parallele Aktivierung beider Fassungen. Die Versionsbezeichnung `v0.14` im Dateinamen bleibt gleich; die Ortsinhalte sind gegenüber User22 geändert.
5. Das bisherige Avereth-Narrator-V4-Preset weiterverwenden. Bei einer vollständig neuen ST-Einrichtung liegt es unter `avereth-engine\presets\Avereth Narrator V4.json`. Ein Preset-Neuimport ist für das Update seit User22 nicht erforderlich; seine mitgelieferten Kontext-/Ausgabewerte sind keine neue Empfehlung für deinen Provider.
6. Seite vollständig neu laden (`Strg+F5`). Unter Manage extensions muss **`4.3.0-c.6.6.283`** stehen. Weil mehrere Korrekturstände dieselbe Versionsnummer tragen, den Downloadcommit `8e94fc35` zusätzlich im Testfeedback notieren.

**Optionale Dateikontrolle:** Wenn du sicherstellen möchtest, dass genau der letzte C01-Stand kopiert wurde:

```powershell
Get-FileHash "C:\SillyTavern\data\default-user\extensions\avereth-engine\src\v4\world.js" -Algorithm SHA256
```

Erwarteter SHA256 des unveränderten ZIP-Inhalts: `108935a20794f2bc77ffa702d26ca051739ffe0633bc58704cbcd6713d77ecae`. Den Beispielpfad an deine Installation anpassen. Eine Git-Konfiguration, die Zeilenenden verändert, kann eine andere Byteprüfsumme erzeugen; diese Kontrolle bezieht sich auf den direkt kopierten ZIP-Inhalt.

## 3. Avereth-Einstellungen vor dem neuen Chat

Unter Erweiterungen → Avereth Engine prüfen:

| Sichtbarer Name | Wert für diesen Test |
|---|---|
| Engine active | an |
| Runtime for new campaigns | V4 |
| Semantic planner (V4-C) for new campaigns | an |
| Context plan v2 | an |
| Flexible context budget, plan v2 (tokens) | **2400** |
| Rules allowance (tokens) | **800** |
| Directory caps (planner/extractor) | an |
| Hint slot (optional occasion lines) | an |
| Variable board slot (new Guild boards) | an |
| Automatische Hintergrundbilder | an, wenn du die lokalen Bilder nutzen möchtest |
| Atmosphäre → Musik und Umgebungsgeräusche / Audioleiste anzeigen | an für den IMM-Test |

Das alte Feld „Context budget, old packing“ wirkt bei ausgeschaltetem Context plan v2; es muss nicht auf 2400 gesetzt werden. Persönliches History window, Provider-Kontext, Ausgabelimit und Streaming nicht allein wegen dieser Installation ändern. Eine vorhandene bewusste Abweichung im Feedback notieren.

Danach mit der aktualisierten Avereth-Karte **einen neuen Chat als User23** anlegen. Laufende .277-Kampagnen müssen vom neuen Build nicht fortgesetzt werden können. Beim Zurückwechseln zum alten Build auch die gesicherte Kartenbeschreibung und Lorebook-Zuordnung verwenden.

## 4. Lokale Bilder, Musik und Umgebung installieren

Das Medienpaket liegt lokal bei dir und ist nicht im Repository enthalten. Als Quelle den **entpackten Paketordner** verwenden, der direkt `backgrounds` und `audio` enthält:

| Im entpackten Quellpaket | Ziel im ST-Benutzerordner |
|---|---|
| `backgrounds\` | `backgrounds\` |
| `audio\music\` | `assets\bgm\` |
| `audio\ambience\` | `assets\ambient\` |

Die Quellordner **nicht** in `bgm`/`ambient` umbenennen. Dateinamen müssen dem Manifest entsprechen. Der Installer verwendet das mitgelieferte `tools\media\avereth_media_manifest.json`; ein zusätzlicher Upload/Import der Planungsdatei `Avereth_Immersion_Assetkatalog.json` ist für die Laufzeit nicht nötig.

PowerShell öffnen und diese drei Beispielwerte anpassen:

```powershell
$STPfad = "C:\SillyTavern"
$MedienQuelle = "D:\Avereth_Assets"
$STBenutzer = "default-user"
Set-Location "$STPfad\data\$STBenutzer\extensions\avereth-engine\tools\media"
```

Zuerst die Vorschau:

```powershell
powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "$MedienQuelle" -SillyTavern "$STPfad" -Benutzer "$STBenutzer"
```

Bei vollständiger Quelle und ohne ungelöste Konflikte installieren:

```powershell
powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "$MedienQuelle" -SillyTavern "$STPfad" -Benutzer "$STBenutzer" -Ausfuehren
```

Danach das Ziel prüfen:

```powershell
powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -SillyTavern "$STPfad" -Benutzer "$STBenutzer" -NurPruefen
```

Erwartet sind **97 Bilder, 15 Musikdateien und 11 Umgebungsdateien**, zusammen 123 Manifestdateien. Bewusst nicht produzierte Planbilder sind nicht nachträglich als fehlende Pflichtdateien zu ergänzen. Fünf Hauptorte ohne eigenes Bild nutzen allgemeine Motive. Bereits korrekt kopierte Dateien werden übersprungen; abweichende Dateien bleiben als Konflikt erhalten. Vorhandene sonstige ST-Hintergründe und Audioassets können bleiben.

- Bericht: `<MedienQuelle>\Avereth_Media_Installbericht.txt` nach Vorschau/Installation.
- Nachweis: `SillyTavern\data\<Benutzer>\avereth_media_install.json`.
- Rückgabewert **0**: vollständig bzw. Vorschauplan vollständig; **1**: unvollständig/abweichend; **2**: Abbruch, z. B. Pfad oder Benutzer. Meldung bei 1/2 im Bericht nachlesen.
- OGG-Kopien sind optional. Für diesen ersten Test sind weder eine Konvertierung noch ein Ersetzen vorhandener Dateien nötig. Falls gewünscht, ist `-OggKopien` mit ffmpeg verfügbar.

Im Browser neu laden, dann Avereth Engine → Atmosphäre → **„Mediendateien prüfen“**. Erwartet: **Bilder 97/97, Musik 15/15, Umgebung 11/11**. Ohne Medien bleibt der RPG-Kern spielbar, Bild-/Tontests bleiben dann offen.

## 5. Kurze Startkontrolle und Bedienung

1. Im neuen Chat stimmen Engineversion, Vertragsrevision und angezeigter Startort. Kartenbeschreibung und Lorebook sind gespeichert und verknüpft.
2. Audio nach dem ersten Klick/Zug oder über **„▶ Atmosphäre starten“** freigeben. Die neue Leiste sitzt unter der Statusleiste. Startlautstärken sind Musik 45, Umgebung 35; nach persönlichem Geschmack regeln.
3. Falls **Dynamic Audio** von SillyTavern aktiv ist, pausiert Avereth absichtlich. Für die Avereth-Musik Dynamic Audio im ST-Menü abschalten. Ein von ST gesperrter Hintergrund und eigene Ortsbilder haben Vorrang vor den automatischen Bildern.
4. Normal spielen. Einmal speichern/Seite neu laden und später eine gewöhnliche Revision (Swipe, Regenerate oder Edit) beobachten. Ort, Münzen, Inventar, Party und Bild/Ton sollten zum tatsächlich übernommenen Stand passen.

**Audioleiste:** Titel anklicken → Titelliste; Auswahl sperrt den Kanal. Stumm, nächster Titel und Sperre gelten je Kanal. „Automatik“ löst die manuelle Wahl, „Atmosphäre aus“ beendet die Wiedergabe. Bei unveränderter Musikart startet der Titel nicht bei jedem Zug neu. Nach Kampf kehrt die vorherige Musik zurück.

Die offenen manuellen Medientests [A1–A12](AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) können während des Spielens mitbeobachtet werden. Sie erfordern keine zusätzliche vollständige Testkampagne vor dem freien Spiel. Windows/PowerShell, reale Codecs/Lautheit, Browser-Autoplay und das persönliche Bild-/Klangerlebnis wurden hier nicht praktisch abgenommen.

## 6. Was sich seit User22 auf .277 geändert hat

| Bereich | Relevante Änderung für dein Spiel | Quellen |
|---|---|---|
| Reise und Rast | Echte Wegsperren stoppen; kleinere Vorfälle laufen während derselben Weiterreise. Hin-/Rückwege und Begleiter werden konsistenter behandelt. Offene Stadtplätze sind keine sicheren Zimmer. Wache und realer Unterstand wirken über die vorhandenen Mechaniken. | [.278](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md), [.280](AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md), [.281](AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) |
| NPC-Namen und Kontinuität | Selbstvorstellung, Plakettenlesen und Sprecher sind enger an tatsächliche Belege gebunden. Gemeinsame Geschichte, persönliche Momente, Haltungsnotizen, Absichten und Einladungen werden gezielter mitgeführt. Pläne bringen niemanden ohne erzählte Ankunft in die Szene. | [.279](AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md), [.280](AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md), [.281](AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) |
| Party und Führung | Gleichteilung und Sondervergütung bleiben getrennt. 60:40/Prozentwünsche werden nicht in einen anderen gültigen Vertrag umgedeutet. Begleiter entscheiden autonom. Vereinbarte Führung und Abschied/HUD-Entfernen sind konsistenter. | .279/.280, [OR282](AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01) |
| Kampf und Kiting | Erreichbare Ziele werden sinnvoller gewählt. „Sprint heran/weg“ ist im Entwurf und als Freitext verfügbar. Gegner können Distanz schneller schließen; taktische Gegner verfolgen gefährliche Fernkämpfer. Schutzbefehle und erklärte Ziele bleiben berücksichtigt. | [.279](AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md), [.282](AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#10-installation-nur-nach-ausdrücklicher-freigabe) |
| Gildenbrett und Quests | Erstes Brett mit garantierter Einstiegsjagd; zusätzlich variabler Platz für Aufsuchen/Bergung. Brettwissen erst nach Lesen. Physische Ziele und Gegenstände behalten ihre Identität. Ausdrücklich gewählte Teilabrechnung ist möglich, wenn der veröffentlichte Vertrag sie vorsieht. | .281/.282 |
| Handel und Gegenstände | Positionen und Mengen werden einzeln abgerechnet, Restbestände bleiben erhalten, Zustimmung und Preislimit müssen passen. Derselbe Verkäufer erhöht einen stehenden Preis nicht während derselben Begegnung. Besitzwechsel, Ausrüstung und Lernquellen sind korrigiert. | .281/.282 |
| Registrierung, Unterkunft, Partylohn | Normale kanonische Gebührenzahlung funktioniert in den geprüften Originalfällen. Bestelltes Loft-plus-Essen-Paket wird einmal zum Gesamtpreis gekauft und als bezahlte Unterkunft gespeichert. Bereits ausgezahlte Partyanteile werden bei Reise+Abgabe ausdrücklich mitgeteilt; eine weitere Zahlung ist als zusätzliche Zahlung erkennbar. | [OR282 §13–§17](AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#13-neubewertung-nach-menschlicher-spielweise-hud-und-tatsächlicher-fehlerursache) |
| Ortsbewegung per Freitext | Planner und Erzähler erhalten dieselbe Grenze zwischen lokalem Standpunkt und Reise. Die technische Zusage ist korrigiert; bessere natürliche Interpretation muss sich jetzt im Spiel zeigen. | OR282 |
| Weltleben und Siedlungen | Reichhaltigere PULSE-Anlässe und Ortsmotive, höchstens ein optionaler gemeinsamer Hinweis je Zug. Städte bekommen eine erkennbare Eigenart. Daraus entstehen keine automatischen Spieleraufträge. | .281/.282 |
| Kontext und Performance | Neuer Kontextplan mit 2400 flexiblem Budget und geschützten Pflichtangaben; kompaktere gestufte Planner-/Extractorverzeichnisse und schnellere Personenprojektion. Keine garantierte Geschwindigkeit für jeden Provider oder Langlauf. | .281, [Konsolidierung](AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) |
| Bilder und Ton | Automatische Orts-/Tageszeitbilder, Motivwechsel bei Ankünften, zwei Audiokanäle mit Kampf-/Ortsauswahl, Überblendung, Titelwahl, Sperre und Stumm. Installer- und Audio-Lebenszykluskorrekturen einschließlich R6/R7 enthalten. Kosmetisch, ohne zusätzliche Modellanfragen. | [IMM-Abnahme](AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md), [GPT-Abschlussreview](AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026) |
| Diagnose/Bedienung | `#audit` für den aktuellen Enginezustand; Lernziel bei Bedarf über HUD oder `#abandon <id>` aufgeben. Freie Eingaben und HUD ergänzen sich weiterhin. | .281 |

Die Tabelle beschreibt den belegten Besitzstand; sie verspricht keine fehlerfreie Modellprosa. Objekte und laufende Verträge behalten die Regeln der Engine. Weitere Ränge, zusätzliche Abenteuerfamilien und noch offene B/C/D/E/F/G/I-Pakete sind damit nicht pauschal implementiert.

## 7. Ziel und Rückgabe des nächsten Usertests

Spiele natürlich mit Freitext und HUD nach Bedarf. Besonders hilfreich sind spontane Eindrücke zu Reise-/Spieltempo, NPCs/Begleitern, neuen Brettaufträgen, Handel/Unterkunft, Gegnerverhalten und Bild/Ton. Du musst dafür keine ungewöhnlichen Formulierungen provozieren oder alle alten Fehler nachstellen. Seltene fortsetzbare Prosaabweichungen zunächst notieren; Spielwirkung und gebuchter Zustand sind wichtiger als Wortlautvarianten.

Für die Auswertung sichern:

- Chat-JSONL und Engine-Eventexport desselben Chats/Zeitraums;
- zugehöriges ST-Log und dein unverändertes spontanes Feedback;
- bei Medienproblemen ggf. Screenshot, Fehlermeldung und Installbericht;
- tatsächlich installierten Commit `8e94fc35`, Engine-/Vertragsversion, abweichende Einstellungen sowie Änderungen während des Runs notieren. Persönliche Zugangsdaten nicht beifügen.

Weitere Zwischenstände desselben Runs werden kumulativ behandelt, nicht als neue zusätzliche Kampagnen gezählt. Der nächste Upload startet den [vereinbarten Archivierungs-/Reviewablauf](../01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf).

**Technischer Rest ohne Spielblockade:** Der nach OR282 vorgesehene Replay-Referenz-Rebase ist noch nicht veröffentlicht. Das betrifft die Entwickler-Referenz, nicht den gepinnten Spielstand dieser Anleitung. Natürliche Providerproben haben weiterhin keinen neuen Kostenauftrag. Eine Beta oder allgemeine Produktfreigabe folgt aus dieser Anleitung nicht.
