# Avereth .283 – Fachplan IMM: audiovisuelle Atmosphäre · Abschlussbericht und Installation

**Stand 02.12.2026 · Build `4.3.0-c.6.6.283` auf `experiment/211-openrouter-helper-single-runner` · Abschlusscommit [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8) · Ausgangsstand [`375a9c03`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/375a9c03530f62fe013950ba4bcfdc968c41169d) (Produkt .282 mit GPT-282-R1/R2 und Repository-Konsolidierung).**

**Technisch umgesetzt und nach Fachplan §11.0 geprüft. Keine persönliche Spielfreigabe, keine Beta, kein Produktmerge. Der unabhängige GPT-Diffreview steht aus; die manuellen Prüfungen A1–A12 mit echten Medien sind offen (§6).**

[Fachplan IMM](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (O1-B, O2-B, O3-A, O4-B, GPT-IMM-01–05 = [ENT-385–393](../ideenregister/REGISTER.md#ent-385)) · [Belege](abnahme_283/README.md) · [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/docs/BUILD_283_IMM.md) · [Installations- und Bedienanleitung im Engine-Ordner](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9fce942990b09747224dad56b35086e321700da8/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md) · [Register UI-19](../ideenregister/REGISTER.md#ui-19) · [Register UI-I7](../ideenregister/REGISTER.md#ui-i7)

## 1. Auftrag und Abgrenzung

Nutzerauftrag vom 02.12.2026: den bestätigten Fachplan IMM mit den Etappen M0–M6 als zusammenhängenden Produktauftrag für Build .283 umsetzen; Abnahme ausschließlich nach Fachplan §11.0 (gestraffte Strategie aus `680d7d45`). IMM ist eine rein audiovisuelle, lesende Erweiterung:

- keine Änderung an Spielmechanik, Event-/Fold-Zustand, Modellverträgen, Prompts oder Content-Pack; keine zusätzlichen Modellaufrufe;
- die vorhandene E5-Funktion einschließlich manueller Hintergrundzuordnungen bleibt erhalten;
- Bild- und Audiodateien liegen nur lokal beim Nutzer; im Repository liegen Katalog, Manifest, Installer und Dokumentation;
- die parallel laufenden natürlichen OpenRouter-Tests auf festem .282-Checkout wurden nicht berührt; keine Providerrequests, kein neuer Remote-Branch, kein Produktmerge, kein Zugriff auf persönliche SillyTavern-Profile.

## 2. Umsetzungsstand M0–M6

| Etappe | Inhalt | Commit | Stand |
|---|---|---|---|
| M0 | Abgleich mit dem Produktcode .282: Signaturen und Semantik der gelesenen Funktionen, Auffrischpunkte, Szenen- und Reisebelege (`scene.moved` mit `reset_present` auch bei Etappen auf demselben Reichsknoten), Kampfdaten, Hub-Einhängepunkt; kein statischer Motivleser exportiert (Plan §4.5 gilt), `roofed` nicht exportiert (gleiche Content-Listen) | [`bc917abc`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bc917abc14ad51be55562bc6863096adc714cd1c) | umgesetzt |
| M1 | Laufzeitkatalog `media_catalog.js` (49 Familien, 23 Pools, 32 Aliase, 26 Titel), Manifest der 123 IST-Dateien, Installer-Kern `install_media.mjs` mit Nachweis (GPT-IMM-05), Windows-Einstieg `Install-AverethMedia.ps1` | [`5e01e5a5`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5e01e5a5763614ebb28e7505d8e45be18e38cde6) | umgesetzt |
| M2 | Situationsmodell `atmosphere.js`, Hintergrundkette §5.1 mit Motivfamilien, poolbezogene Rotation je bestätigter Ankunft (O1-B, O2-B, GPT-IMM-01), Bücherladen/Friedhof/Moor (GPT-IMM-02), Szenenhistorie je Projektionskopf mit Zeitscheiben, Build `4.3.0-c.6.6.283` | [`1eca8dae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1eca8daeea65313ec542797a5bdfa647eb1c9a1e) | umgesetzt |
| M3 | Musik- und Umgebungsauswahl `audio_select.js` (§6.2/§6.5), Lagerfeuer und Regen nur mit Beleg (O4-B) | [`23c8fc7c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/23c8fc7c6136a746e5a2bfdf1b19c0ea74b89d0a) | umgesetzt |
| M4 | Audiokern `audio_engine.js` (A/B-Überblendung, Generations- und Besitzermarken GPT-IMM-03, Dynamic-Audio-Überwachung GPT-IMM-04, Autoplay, Fehlerfolge, Aus), Dateiprüfung `media_check.js`, Verdrahtung und Einstellungsabschnitt in `index.js` | [`41b73fb7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/41b73fb7c281bcdf35499825005ca2c4ae00ac5e) | umgesetzt |
| M5 | Audioleiste `atmosphere_bar.js` unter der Statusleiste (O3-A), Einhängepunkt in `hub.js`, `.av-atmo*`-CSS mit Container-Abfragen | [`aec05923`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/aec05923dbc601baf6ad12d177cfbec61aca125c) | umgesetzt |
| M6 | Medien-Smoke `--mode atmosphere`, Korrekturen aus dem Eigenreview, Anleitungen, Abschlussprüfung; Paketprotokoll | [`36d37ba4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/36d37ba42ddd9f693548422b0dec1f9fc762aabb), [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8), Doku [`b88e9476`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b88e947680436554502e0b95365354b4419ff2b2) | umgesetzt; GPT-Diffreview und A1–A12 offen |

Jede Etappe wurde einzeln committet, gepusht und der Remote-HEAD geprüft.

## 3. Abnahmematrix T1–T11

Alle Schutzfälle sind neue Prüfdateien unter `avereth-engine/tests/ui/` (Profil `ui`). „Rot“ am Ausgangsstand ist für neue Module trivial (Module fehlten); für die geänderte E5-Kette sind die bewussten Abweichungen in `e5_background.test.js` begründet.

| # | Prüfdatei | Tests | Inhalt (Fachplan §11.1) | Ergebnis |
|---|---|---|---|---|
| T1 | `e11_atmosphere_catalog.test.js` | 5 | Manifest 123 Dateien (97/15/11, 825.607.056 Byte, IST-SHA256), eindeutige flache Namen, sechs OGG-Kandidaten; jedes Bild Familie oder Alias genau einmal; Pools ohne Aliase; Motivschlüssel der sechs gleich großen Paare; feste/stabile Orte sind Lore-IDs; jeder Titel im Manifest; „Mediendateien prüfen“ 97/15/11 | grün |
| T2 | `e11_atmosphere_background.test.js`, `e5_background.test.js` | 3 + 9 | feste Stadtfamilien (Startplatz, Straße, Tor), Gildenhalle, Markt, „Room 3“, Tempel, Bibliothek, Hütte, Bücherladen, Friedhof, Moor, mehrdeutige Namen → Rückfall; „The Copper Kettle“ → `interior`; Crownheart stabil in zwei Kampagnen; Thornheart/Cinder Throne → `forest`/`mountain`; Reichshalt → `road`; Wald-/Hügelwort; Lore-Dungeon Tor/innen; erzählter Dungeon stabil je Wurzel; Raum eines Gebäudes mit Raumstruktur → Innenraum; eigene Zuordnung zuerst; fehlende Familie → nächste Familie, dann Stufe; keine Datei → keine Ebene | grün |
| T3 | `e11_atmosphere_background.test.js`, `e5_background.test.js` | 1 + 1 | Abend → Tagesbild (Pools) bzw. Abendbild (feste Städte), Nacht → Nachtbild, Uhrwechsel ändert nur die Variante, unter Tage keine Variante | grün |
| T4 | `e11_atmosphere_background.test.js` | 4 | gleicher Stand → gleiche Wahl; Reload; Swipe A→B→A; Regenerate derselben Ankunft; anderer Seed; drei Etappen mit gleicher Reichs-ID und Anzeige → drei Familien; A → andere Kategorie → A ohne Motivwiederholung; Wiederbesuch rotiert, feste Städte nicht; keine Änderung bei Rast, nicht gespielter Nachricht, veralteter Swipe-Kopie, abgelehnter Bewegung, HUD-Auffrischung | grün |
| T5 | `e11_atmosphere_audio_select.test.js` | 7 (zus. mit T6) | alle Zeilen §6.2 einschließlich Abend/Nacht; laufender Kampf, `pending_combat`, Boss nur Typ `boss`, Wächter `elite` → `combat`; User21 Nachricht 37 (Ein-Nachricht-Bosskampf) → `boss` für Spieler- und Antwortnachricht, danach Rückkehr; besiegter Boss im laufenden Kampf → `combat`; Sperre schlägt Kampf | grün |
| T6 | `e11_atmosphere_audio_select.test.js` | (s. T5) | alle Zeilen §6.5; Kampf ändert die Umgebung nicht; Wasser nur über den Ortsnamen; Lagerfeuer und Regen nur mit aktuellem Beleg (keine bloße Rast, kein verborgenes/erloschenes Feuer, kein verneintes/vergangenes/altes Wetter) | grün |
| T7 | `e11_atmosphere_audio_engine.test.js` | 11 | Attrappen für `Audio`/`AudioContext`/Zeitgeber/Dokument/Speicher: kein Neustart bei gleicher Kategorie; Überblendung 2,5/3/2 s; Titelende; ein Titel → Neustart; `NotAllowedError` → wartet, Start beim Klick; Ladefehler → nächste Datei, nächster Titel, Stille; nur gelistete Dateien; Stumm; Aus leert alles ohne Zeitgeber; Chatwechsel; Dynamic Audio während laufendem Titel an/aus; schnelle Wechsel mit verzögerten `play()`-Ergebnissen; Rückkehr nach Kampf an der Merkstelle; keine Ausnahme nach außen; Web-Audio-Gains und deren Schließen | grün |
| T8 | `e11_atmosphere_purity.test.js`, `projection.test.js` | 4 + Lesegrenze | Zustand und Chat unverändert; Engine-Block und gebuchter Record eines Archivzugs byte-gleich mit und ohne Atmosphäre (nur Zeitmessfelder ausgenommen); keine Imports aus Kontext/Planner/Extractor/Runtime, nur `index.js` und `src/ui` importieren die Atmosphäre; Anfragen nur `/api/backgrounds/all`, `/api/assets/get` und Mediendateien; Lesegrenze aller `src/ui`-Module | grün |
| T9 | `e11_atmosphere_bar.test.js` | 6 | `barHtml` eingeklappt, ausgeklappt, blockiert, fehlt, Stille, Dynamic Audio, gesperrt/Handwahl, aus; Titelliste; `aria`; CSS für 620 und 460 px; Einhängepunkt; Bedienung ruft nur die Spielerfunktionen | grün |
| T10 | `e11_atmosphere_perf.test.js` | 1 | Messung auf 5.041 Nachrichten mit 2.480 Ankünften (siehe unten); Ziel < 5 ms je Auffrischung | grün |
| T11 | `e11_atmosphere_install.test.js` | 9 | isolierte Testordner mit den 123 echten Manifestnamen: Vorschau ändert nichts; vorhandene gleiche Datei nicht vereinnahmt; abweichende bleibt; Ersetzen nur mit bestätigter Sicherung außerhalb von SillyTavern; OGG-Kopien (auch echte ffmpeg-Konvertierung) und Kopien mit SHA256 im Nachweis; unbestätigte eigene Teilkopie wird entfernt; Entfernen nur nachweislich eigene unveränderte Dateien, ohne Nachweis nichts; falscher Benutzer/Pfad, Verknüpfung hinaus, fremder Nachweis, unsichere Namen verweigert; Quellmedien unverändert; Bericht | grün (Node-Kern); **`Install-AverethMedia.ps1` selbst nicht ausgeführt** (keine PowerShell in der Umgebung) |

**T10, gemessen beim Abschlusslauf `npm run test:ui`** (gleichzeitig liefen andere Prozesse): Auffrischung bei unverändertem Projektionskopf Median **0,08 ms** (mit dem gemeinsamen Projektionslesen 1,03 ms); neue Antwort angehängt 4,3 ms (plus 4,4 ms eigene Projektionsfaltung); Revision der letzten Antwort 5,1 ms; vollständige Rekonstruktion nach Reload oder Chatwechsel 2,3 s, im Host in 60 Zeitscheiben von höchstens 53 ms (die Seite blockiert nicht, Bild und Ton bleiben bis zum Ende stehen). Die Rekonstruktion wächst mit Ankünften × Zustandsgröße; der Messchat hat eine Ankunft je zwei Nachrichten (Archiv: 15 auf 111).

## 4. Tatsächlich ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| gezielte IMM-Schutzfälle während der Entwicklung (`npm run test:quick -- <IMM-Dateien>`) | grün je Etappe; protokolliert im Paketprotokoll |
| Asset-, Manifest- und Installationsprüfung (T1, T11; Katalog gegen Manifest und Lore, Installer in Temp-Ordnern) | grün; Medieninhalte nicht prüfbar (keine Medien im Repository) |
| `npm run test:ui` einmal am Abschlussstand `9fce9429` | **35 Dateien, 262 Tests, 0 Fehler** (10,3 s) |
| isolierter Medien-Smoke `node tools/st_live/isolated.mjs --mode atmosphere` (SillyTavern 1.19.1, Chromium 158, Mockprovider) | **OK 50/50**, 0 Seitenfehler, 0 fehlschlagende Medienanfragen, 0 Provideraufrufe des Smokes ([Belege](abnahme_283/README.md)) |
| `npm run replay:check` einmal | **0 Abweichungen**: Referenz `920d1d7b` (.282), 2.235 Fälle verglichen, 0 abweichend, 0 per Regel oder Einzelabnahme; 0 Replay-, Fold- und Validierungsfehler (76 s) |
| `npm run replay:modern` einmal | **0 offen**: Referenz `920d1d7b` (.282), 298 Fälle (Ausgabe, Welt, Prompt-Fingerabdrücke aller Rollen), 0 per Promptregel oder Einzelabnahme, bekannte Fehlerfälle unverändert |
| gezielte Vorläufe wegen Werkzeugänderungen | `npm run test:quick -- st_sandbox` (Symlinkschutz der Sandbox um `assets` erweitert): 8/8; betroffene Hub-/UI-Dateien nach dem Einhängepunkt (`e3_hub`, `r276_input`, `r277_ui`): grün |

**Smoke-Läufe:** Der Smoke lief dreimal. Lauf 1 brach im Autoplay-Schritt an einem Werkzeugfehler ab (`page.context().newPage()` im Standardkontext nicht erlaubt), Lauf 2 im selben Schritt (Charakterliste der frischen Seite noch nicht geladen); in beiden Läufen waren alle bis dahin erreichten Produktprüfungen grün. Nach den zwei Werkzeugkorrekturen lief Lauf 3 vollständig (50/50). Das Produkt war in allen drei Läufen identisch.

**Bewusst nicht ausgeführt (§11.0):** keine vollständige `npm test`-, `test:replay`- oder `test:release`-Suite, keine historischen Vollkampagnen, keine 22 Modul-Smokes, keine natürlichen Provider-Runs.

## 5. Nachweis der mechanischen und promptseitigen Unverändertheit

- **Diff gegen den Ausgangsstand** `375a9c03..9fce9429` über `src`, `content`, `lorebook`, `schemas`, `presets`, `regex`: außerhalb von `src/ui` nur die Versionskonstante in `src/util.js`; `content`, `lorebook`, `schemas`, `presets`, `regex`: 0 Zeilen. `index.js` ändert nur Verdrahtung (Zeitgeber nach Ereignissen und nach der Zugbuchung, Einstellungsabschnitt), `style.css` nur `.av-atmo*`.
- **Version und Vertrag:** `ENGINE_VERSION` `4.3.0-c.6.6.283`; `NARRATOR_CONTRACT_REVISION` bleibt `4.3.0-c.6.6.282`, die Karte muss nicht ersetzt werden. Replay vergleicht Versionsfelder nicht.
- **T8:** Engine-Block und gebuchter Record eines archivierten Kampfzugs (User21 Nachricht 37) byte-gleich mit und ohne Atmosphäre; Importgrenze; nur erlaubte Anfragen.
- **Replay:** `replay:check` 2.235/2.235 Fälle gleich der aktiven Referenz .282; `replay:modern` 298/298 Fälle gleich, **einschließlich der Prompt-Fingerabdrücke von Planner, Narrator, Extractor und allen weiteren Rollen**. Es wurde keine Abnahmeregel und keine neue Abnahmeliste gebraucht; die Referenz bleibt `920d1d7b`.
- **Host:** Der Smoke bestätigt, dass die Atmosphäre keine Provideranfrage auslöst und im Archivchat kein Event bucht.

## 6. Offene manuelle Prüfungen A1–A12 (Nutzer, echte Medien, neue Kampagne)

Technisch vorgeprüft ist jeweils, was in Node oder im Smoke mit Kleinstdateien prüfbar war. Mit echten Medien, echten Laufzeiten und in einem Browser mit Autoplay-Sperre ist nichts davon geprüft.

| # | Ablauf (Fachplan §11.3) | Technisch vorgeprüft | Offen |
|---|---|---|---|
| A1 | Installation: Vorschau, `-Ausfuehren`, „Mediendateien prüfen“ | Node-Kern T11, Dateiprüfung T1, Smoke-Bericht „Bilder 8/97, Musik 8/15, Umgebung 6/11“ | PowerShell-Einstieg, echte 825 MB, Windows-Pfade |
| A2 | Ashbridge 09:00, Rast bis 20:00 und 23:00 | T2/T3/T5/T6 auf Archivzuständen | Bild-/Klangeindruck |
| A3 | Gasthaus, Schankraum, Zimmer, Schmiede, Gildenhalle | T2/T5/T6 (Gildenhalle im Smoke) | Gasthaus ohne Gasthauswort im Namen → Innenraum (§8 Befund 1) |
| A4 | Reise nach Mossback mit Etappen, Wiederbesuch | T4 (Etappen auf gleichem Reichsknoten, Wiederbesuch) | echter Reiseverlauf |
| A5 | Kampf, dann Moss Shaman | T5/T7; Smoke Kampf und Rückkehr | echter Bosskampf mit Medien |
| A6 | Swipe, Regenerate, Edit, Reload, Chatwechsel, zweite Kampagne | T4/T7; Smoke Chatwechsel | Eindruck beim Spielen |
| A7 | erster Start nach Reload ohne Klick | T7 (Attrappe); im Smoke blockierte Headless-Chromium Autoplay nicht („playing“ vor dem Klick) | echte Autoplay-Sperre und „▶ Atmosphäre starten“ |
| A8 | Regler, Stumm, ⏭, Titelliste mit Sperre, Automatik, Aus, Reload | T7/T9; Smoke Leiste, Aus/Ein, schnelle Wechsel | Bedienung von Hand |
| A9 | Dynamic Audio während laufender Musik an und aus | T7; Smoke mit Einstellungsobjekt: Pause nach 157–311 ms, Wiederaufnahme nach 775–942 ms | echtes Dynamic Audio; Übergang bis etwa 1 s + 0,5 s Ausblendung, keine Nullüberlappung behauptet |
| A10 | eine Musikdatei umbenennen | T7 (Ladefehler-Folge), Smoke „fehlende Datei = Stille ohne Fehlanfrage“ | echter Fall |
| A11 | Fenster ≤ 760 px | T9 (CSS 620/460 px), Smoke-Screenshot 760 px | Bedienbarkeit von Hand |
| A12 | Debug „letzter Engine-Block“ und Netzwerk, Atmosphäre an/aus | T8 (Engine-Block byte-gleich), Smoke ohne Provideraufruf | Sichtprüfung im Host |

## 7. Windows-Installation: Engine und lokales Medienpaket

Installation nur nach ausdrücklicher Freigabe. Das Medienpaket ist optional: Ohne Dateien bleibt der SillyTavern-Hintergrund und es erklingt nichts; die Leiste zeigt dann „keine Datei gefunden“ und lässt sich in den Einstellungen ausblenden.

**A. Engine (.283)**

1. SillyTavern beenden.
2. Den bisherigen Ordner `SillyTavern\data\default-user\extensions\avereth-engine\` vollständig löschen bzw. umbenennen (nicht darüberkopieren).
3. Den Ordner `avereth-engine\` vom Entwicklungsbranch am Commit `9fce9429` vollständig dorthin kopieren (GitHub: Branch `experiment/211-openrouter-helper-single-runner` → „Code“ → „Download ZIP“, daraus nur `avereth-engine`).
4. SillyTavern starten. Unter „Manage extensions“ steht `4.3.0-c.6.6.283`.
5. Erzählerkarte, Preset und Lorebook bleiben die von .282 (Vertragsrevision unverändert `4.3.0-c.6.6.282`).
6. Für Tests eine **neue Kampagne** beginnen.

**B. Medienpaket**

1. Das Paket entpacken, z. B. nach `D:\Avereth_Assets` (Unterordner `backgrounds\`, `audio\music\`, `audio\ambience\`).
2. PowerShell öffnen und in den Installer-Ordner wechseln:
   ```powershell
   cd "C:\SillyTavern\data\default-user\extensions\avereth-engine\tools\media"
   ```
3. Vorschau (ändert nichts):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern"
   ```
   Erwartet: Quelle vollständig 123/123, „kopieren: 123“ (oder weniger, wenn schon Dateien da sind), keine Konflikte.
4. Installieren:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern" -Ausfuehren
   ```
   Optional mit `-OggKopien` (benötigt `ffmpeg`). Bericht: `D:\Avereth_Assets\Avereth_Media_Installbericht.txt`; Nachweis: `C:\SillyTavern\data\default-user\avereth_media_install.json`.
5. In SillyTavern Seite neu laden, Erweiterungsmenü → Avereth Engine → Atmosphäre → „Mediendateien prüfen“: erwartet „Bilder 97/97, Musik 15/15, Umgebung 11/11“ und die fünf Hauptorte ohne eigenes Bild.
6. Erster Ton nach einem Klick oder dem ersten Zug („▶ Atmosphäre starten“). Ist Dynamic Audio aktiv, pausiert die Avereth-Atmosphäre.

**Ohne PowerShell** läuft derselbe Installer mit Node: `node install_media.mjs --source "D:\Avereth_Assets" --sillytavern "C:\SillyTavern"` (Vorschau), danach `--execute`. Entfernen: `-Entfernen` (Vorschau, dann Bestätigung mit `JA`); es entfernt nur nachweislich vom Installer angelegte, unveränderte Dateien. Ausführlich: [`docs/ATMOSPHAERE_MEDIEN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9fce942990b09747224dad56b35086e321700da8/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md).

## 8. Bekannte Grenzen und offene Befunde

1. **Gasthaus über den Wirt (Befund außerhalb der IMM-Architektur, nicht geändert):** `placeTrade` (`src/v4/settlement.js:124`, nur von E5/IMM gelesen) erkennt die Tätigkeit „innkeeper“ wegen der Wortgrenze `\binn\b` nicht als Gasthaus. Ein Gasthaus ohne Gasthauswort im Namen (z. B. „The Copper Kettle“ mit Wirtin) erhält Innenraumbild, Innenraumklang und Stadtmusik statt Taverne; mit „Inn“/„Tavern“ im Namen funktioniert es. `settlement.js` ist laut Fachplan nur gelesen; eine Anpassung wäre eine gesonderte Nutzerentscheidung (rein kosmetische Wirkung, da nur E5/IMM `placeTrade` lesen).
2. **PowerShell-Einstieg nicht ausgeführt:** geprüft sind der aufgerufene Node-Kern vollständig (T11) und die Parameter des Skripts statisch. Das Ausführen einer heruntergeladenen PowerShell in der Entwicklungsumgebung war nicht zugelassen.
3. **Autoplay im Host:** Headless-Chromium blockierte Autoplay nicht; der Wartezustand und der Start per Klick sind nur in T7 geprüft (A7 offen).
4. **Dynamic-Audio-Übergang:** Erkennung höchstens im Sekundentakt plus 0,5 s Ausblendung; eine absolute Nullüberlappung wird nicht behauptet (Fachplan §6.9).
5. **Medieninhalte nicht geprüft:** Bild-/Klanginhalte, Laufzeiten, Lautheit, Schleifenpunkte, Codecs im Detail, Lizenzen, SHA256 der Medien und die sechs gleich großen Bildpaare (Motivschlüssel sind eine kosmetische Entdoppelungsannahme).
6. **Rekonstruktion langer Chats:** 2,3 s Rechenzeit bei 2.480 Ankünften (in Zeitscheiben, ohne Blockade); währenddessen bleiben Bild und Ton beim bisherigen Stand.
7. **Rotation:** Die Reihenfolge gilt je Pool; zwischen verschiedenen Pools kann ein byte-gleiches Motiv direkt aufeinander folgen (z. B. Weg und Wildnis mit `road_01`/`forest_03`). Der Pool einer früheren Ankunft wird aus dem Stand am Ende ihrer Nachricht bestimmt; die laufende Szene nach dem aktuellen Stand.
8. **Mobilgeräte** sind nicht optimiert; auf iOS ist die Lautstärke per Skript nicht setzbar.

## 9. Eigenreview (gezielt)

| Schwerpunkt | Ergebnis |
|---|---|
| Revisionsstabilität | Historie je Projektionskopf mit demselben Nachrichtenstempel wie die Projektion; Reload, Swipe A→B→A, Regenerate, Löschen und Chatwechsel ergeben dieselbe bzw. die neue Wahl (T4). Während eine Antwort noch erzählt oder ausgelesen wird, bleiben Bild und Ton stehen; ein Faltfehler wählt nichts Neues. Keine Änderung nötig. |
| Asynchrone Wiedergabe | Zwei Fehler im Audiokern während T7 gefunden und behoben: das Ausblenden beim Stoppen prüfte die Kanalgeneration statt des Elementbesitzers (ein sofort folgender Neustart verhinderte das Entladen), und ein Neustart nach dem Chatwechsel übernahm das auslaufende Element in eine 2,5-s-Überblendung statt der 1 s. Seitdem T7 und Smoke ohne Befund. |
| Dynamic-Audio-Konflikte | Prüfung vor jedem Start, beim Chatwechsel und im Sekundentakt während eigener Wiedergabe; keine Änderung fremder Einstellungen; im Smoke Pause und Wiederaufnahme bestätigt. Keine Änderung nötig. |
| Installationsschutz | Ergänzt: eine selbst angelegte, aber nicht bestätigte Kopie (z. B. abgebrochenes Schreiben) wird sofort wieder entfernt statt als „Konflikt“ liegen zu bleiben (T11). Sonst keine Befunde. |
| Langzeitperformance | Ein Standardwert `manual = {}` erzeugte bei jedem Aufruf ein neues Objekt und entwertete den Zähl-Cache (3,5 ms je Auffrischung); behoben (0,08 ms). Lange Rekonstruktion in Zeitscheiben. |

## 10. Präzisierungen gegenüber dem Fachplan (ohne Planänderung)

- **Installer:** Logik im Node-Kern `install_media.mjs`; `Install-AverethMedia.ps1` ist der Windows-Einstieg mit den geplanten Parametern (`-Sicherung` ergänzt für `-Ersetzen`). SillyTavern setzt Node voraus; derselbe Code ist so hier ausführbar geprüft.
- **Auswahlgelegenheit:** Nachricht mit gebuchtem `scene.moved` (`reset_present` oder `at`); je Nachricht der letzte Aufenthalt; Schlüssel `Nachricht:Eventposition`.
- **Friedhof/Moor** gelten in einer Siedlung kosmetisch als Außenort; Bücherladen nur über den eigenen Namen, ein bestätigtes anderes Gewerbe geht vor.
- **Musik an überdachten Orten außerhalb von Siedlungen** (Hütte, Kellerraum einer Mühle): die der Wildnis; Gästezimmer gilt für die Tavernenmusik, wenn ein Ort seiner Linie das Gewerbe `inn` trägt.
- **Leiste:** Ist die Atmosphäre in den Einstellungen aus oder die Leiste abgewählt, gibt es keine Leiste; nur nach „⏻ Atmosphäre aus“ in der Leiste bleibt bis zum nächsten Laden die Einschaltzeile.
- **OGG:** optionale Kopien nur der sechs Dateien über 30 MiB (Katalog nennt nur diese als Alternative).
- **Version:** Build .283, Vertragsrevision .282 unverändert.

## 11. Nächste Schritte

1. Unabhängiger GPT-Diffreview `375a9c03..9fce9429` (Schwerpunkte §9).
2. Nutzer: Installation nach Freigabe und manuelle Prüfungen A1–A12 mit echten Medien.
3. Nutzerentscheidung zu Befund 1 (Gasthaus über den Wirt), falls gewünscht.
