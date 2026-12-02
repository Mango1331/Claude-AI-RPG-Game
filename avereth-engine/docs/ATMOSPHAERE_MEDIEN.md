# Atmosphäre: Hintergründe, Musik und Umgebungsgeräusche (ab Build .283)

Fachplan IMM, Entscheidungen O1-B, O2-B, O3-A, O4-B und GPT-IMM-01–05 (Register ENT-385–393). Paketprotokoll: [BUILD_283_IMM.md](BUILD_283_IMM.md).

Die Engine wählt **Hintergrundbild, Musik und Umgebungsgeräusch** automatisch nach Ort, Tageszeit und Kampf des bestätigten Spielstands. Das ist rein kosmetisch: kein Spielzug wartet darauf, nichts davon gelangt in Spielstand, Events oder Prompt, und es gibt keine zusätzlichen Modellanfragen. Die Bilder und Audiodateien liegen **nur lokal** bei dir; im Repository sind lediglich Katalog, Manifest und Installer.

## 1. Medienpaket installieren (Windows)

Voraussetzungen: SillyTavern 1.19.1 ist installiert und lief schon einmal (der Ordner `SillyTavern\data\default-user` existiert). Das Medienpaket ist entpackt, z. B. nach `D:\Avereth_Assets`, mit den Unterordnern `backgrounds\`, `audio\music\` und `audio\ambience\`.

1. **Engine-Ordner installieren** wie gewohnt (Abschnitt Installation im Abnahmebericht des Builds). Der Installer liegt danach in
   `SillyTavern\data\default-user\extensions\avereth-engine\tools\media\`.
2. **PowerShell öffnen** (Startmenü → „PowerShell“) und in diesen Ordner wechseln:
   ```powershell
   cd "C:\SillyTavern\data\default-user\extensions\avereth-engine\tools\media"
   ```
3. **Vorschau** (ändert nichts; prüft Paket und Ziel, nennt Fehlendes und Konflikte):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern"
   ```
4. **Installieren**, wenn die Vorschau passt:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern" -Ausfuehren
   ```
   Das Skript kopiert die 97 Bilder nach `data\default-user\backgrounds\`, die 15 Musikstücke nach `data\default-user\assets\bgm\` und die 11 Umgebungsgeräusche nach `data\default-user\assets\ambient\`. Eine schon vorhandene gleiche Datei wird übersprungen, eine abweichende **nicht** überschrieben (Konflikt im Bericht). Der Bericht `Avereth_Media_Installbericht.txt` liegt danach im Quellordner.
5. In SillyTavern den Chat neu öffnen oder die Seite neu laden. Im Erweiterungsmenü unter **Avereth Engine → Atmosphäre** auf **„Mediendateien prüfen“** klicken: erwartet wird „Bilder 97/97, Musik 15/15, Umgebung 11/11“.

Weitere Schalter des Skripts:

| Schalter | Wirkung |
|---|---|
| `-Benutzer <name>` | anderer SillyTavern-Benutzer als `default-user` (Mehrbenutzerbetrieb) |
| `-OggKopien` | zusätzlich OGG-Kopien der sechs Dateien über 30 MiB neben dem Original (braucht `ffmpeg` im Pfad; die Wiedergabe bevorzugt sie, z. B. für ältere Safari-Versionen oder langsame Verbindungen) |
| `-NurPruefen` | prüft nur das Ziel (z. B. nach einem SillyTavern-Update) und schreibt den Bericht; `-Quelle` ist dann optional |
| `-Ersetzen -Sicherung "<Ordner>"` | ersetzt abweichende vorhandene Dateien; vorher wird jede in den Sicherungsordner kopiert (außerhalb von SillyTavern) |
| `-Entfernen` | zeigt, welche Dateien nachweislich vom Installer stammen und unverändert sind, und entfernt sie erst nach Eingabe von `JA` |

**Ohne PowerShell:** derselbe Installer läuft mit Node (gehört zu SillyTavern): `node install_media.mjs --source "D:\Avereth_Assets" --sillytavern "C:\SillyTavern"` (Vorschau), danach mit `--execute`. **Ganz von Hand:** `backgrounds\*` nach `data\default-user\backgrounds\`, `audio\music\*` nach `data\default-user\assets\bgm\`, `audio\ambience\*` nach `data\default-user\assets\ambient\` kopieren.

**Rückgabewert:** 0 = alle Pflichtdateien vollständig (bzw. in der Vorschau: der Plan würde sie vervollständigen); 1 = mindestens eine Pflichtdatei fehlt, hat eine andere Größe, ist keine gewöhnliche Datei, weicht ab und wurde nicht ersetzt, oder wurde vom Installer angelegt und seither verändert (laut SHA256 im Installationsnachweis; der Bericht nennt sie); 2 = Abbruch (falscher Pfad, falscher Benutzer, ffmpeg fehlt für `-OggKopien`). OGG-Kopien sind optional: eine nicht erstellte Kopie steht im Bericht, ändert den Rückgabewert aber nicht. Eine vorhandene korrekte Zieldatei zählt auch ohne ihre Quelldatei als vollständig.

**Arbeitsdateien:** Während einer OGG-Konvertierung und beim Schreiben des Nachweises legt der Installer eigene Dateien mit eindeutigem Namen an (`…<Zufallskennung>.avereth-tmp`) und entfernt nur diese. Andere Dateien – auch solche mit ähnlichem Namen – rührt er nicht an. Benutzer ist nur ein echter Ordner direkt unter `data\` (nicht `.` oder `..`).

**Installationsnachweis:** `SillyTavern\data\<Benutzer>\avereth_media_install.json` listet jede vom Installer geschriebene Datei mit SHA256. Nur diese Dateien kann `-Entfernen` löschen, und nur unverändert; ohne Nachweis wird nichts gelöscht. Die Medien liegen außerhalb des Engine-Ordners und bleiben bei jedem Engine-Update erhalten.

## 2. Bedienung

- **Einstellungen** (Erweiterungsmenü → Avereth Engine → Atmosphäre): „Musik und Umgebungsgeräusche“ (an/aus), „Audioleiste anzeigen“, „Mediendateien prüfen“, „Sperren und Auswahl zurücksetzen“, Status von Dynamic Audio. Diese Einstellungen gelten pro Gerät (Browser), nicht pro Chat.
- **Audioleiste** unter der Statusleiste: je Kanal Titel und Art (Klick auf den Titel: Titelliste, Auswahl sperrt den Kanal), 🔈 stumm, ⏭ nächster Titel derselben Art, 🔓/🔒 Sperre (Rechtsklick: Automatik dieses Kanals); ▾ klappt auf (Lautstärkeregler, ↺ Automatik, ⏻ Atmosphäre aus).
- **Erster Start:** Browser lassen Ton erst nach einem Klick zu. Die Leiste zeigt dann „▶ Atmosphäre starten“; in der Regel genügt das Absenden des ersten Zugs.
- **Dynamic Audio** (SillyTavern-Erweiterung) und die Avereth-Atmosphäre spielen nicht gleichzeitig: Ist Dynamic Audio aktiv, pausiert Avereth (Hinweis in der Leiste). Abschalten im SillyTavern-Erweiterungsmenü.
- **Eigene Bilder je Ort** (Bild für diesen Ort) gehen weiterhin allem vor. Ein in SillyTavern für den Chat gesperrter Hintergrund blendet die Avereth-Ebene aus.

## 3. Was automatisch gewählt wird (kurz)

- **Bilder:** Ashbridge, Alderwatch und Glassmere zeigen ihr eigenes Tag-/Abend-/Nachtbild; Crownheart, Asterhall, Blackgate (Stadt), Thornheart (Wald) und Cinder Throne (Berg) haben kein eigenes Bild und erhalten je Ort fest ein allgemeines Motiv. Gebäude nach Funktion (Gildenhalle, Gasthaus, Zimmer, Schmiede, Markt, Tempel, Bibliothek, Bücherladen, Hütte, Laden), draußen nach Weg, Wald, Höhenzug, Friedhof oder Moor. Allgemeine Motive wechseln bei jeder bestätigten Ankunft, auch beim Wiederbesuch, ohne dasselbe Motiv direkt zu wiederholen; die Tageszeit wechselt nur die Variante. Dungeons: Mossback Warrens, Glimmerdeep Grotto und Old Crown Catacombs mit Tor- und Innenbild, andere Dungeons ein festes Innenmotiv.
- **Musik:** Kampf und Bosskampf (nur bei einem belegten Boss), Dungeon, Gilde, Taverne, Nacht, Markt, Dorf, Stadt, Reise (abends „Sunset Plains“), Wildnis. Gleiche Art → kein Neustart; nach einem Kampf geht die vorige Musik an ihrer Stelle weiter.
- **Umgebung:** Dungeon, Schmiede, Innenraum (still in Zimmer, Hütte, Tempel, Bibliothek), Regen (nur bei aktuellem Wetterfakt), Lagerfeuer (nur bei sichtbarem brennendem Feuer außerhalb von Siedlungen), Wasser/Fluss nach Ortsname, Grillen bei Nacht, Siedlung, sonst Naturkulisse. Ein Kampf ändert die Umgebung nicht.

## 4. Grenzen

- Medieninhalte (Bild-/Klanginhalt, Laufzeiten, Lautheit, Schleifenpunkte, Lizenzen) sind nicht geprüft; es gibt keine Lautheitsangleichung.
- Ein Gasthaus ohne Gasthauswort im Namen erhält die Tavernenatmosphäre, wenn dort ein Wirt („innkeeper“) belegt ist (rein kosmetische Erkennung seit der Restkorrektur K3; die Gewerbeerkennung der Engine bleibt unverändert). Ohne belegten Wirt bleibt es ein allgemeiner Innenraum.
- Mobilgeräte sind nicht optimiert; auf iOS lässt sich die Lautstärke per Skript nicht setzen.
