# Avereth .283 – Fachplan IMM: audiovisuelle Atmosphäre · Abschlussbericht und Installation

> **Aktuelle gemeinsame Neuinstallation nach OR282:** [User23-Anleitung für .283 auf `8e94fc35`](AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md). Dieser Bericht bewahrt die historischen IMM-Commits; sein reiner IMM-Installationsstand `6699fb75` ist im neueren Gesamtstand enthalten. GPT-Abschluss IMM §7 und OR282 §17 sind erfolgt. Echte Medienprüfungen bleiben offen.

**Stand 02.12.2026 · Build `4.3.0-c.6.6.283` auf `experiment/211-openrouter-helper-single-runner` · Abschlusscommit [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8) · Ausgangsstand [`375a9c03`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/375a9c03530f62fe013950ba4bcfdc968c41169d) (Produkt .282 mit GPT-282-R1/R2 und Repository-Konsolidierung). Restkorrektur nach dem GPT-Diffreview (§12): Produkt [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26), Installationsreferenz bis R6/R7 `30186455`. Korrektur R6/R7 nach dem GPT-Restpatchreview (§13): Produkt [`9c25d4ea`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9c25d4ea267d18c3cf9b6cb9af86f95bc3bda514), **Installationsreferenz [`6699fb75`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf)** (Produkt gleich `9c25d4ea`, plus Paketprotokoll und Medienanleitung).**

**Technisch umgesetzt und nach Fachplan §11.0 geprüft. [GPT-Diffreview](AVERETH_283_IMM_GPT_DIFFREVIEW.md) abgeschlossen (Architektur-GO); dessen Befunde GPT-283-R1–R5 und der Gasthausbefund §8.1 sind in der Restkorrektur §12 behoben. Der [GPT-Restpatchreview](AVERETH_283_IMM_GPT_DIFFREVIEW.md#6-unabhängiger-gegenreview-der-restkorrektur-am-02122026) bestätigt R1–R5 und K3; seine Befunde R6 und R7 sind in §13 behoben. Ein begrenzter Gegenreview dieses Diffs steht aus. Keine persönliche Spielfreigabe, keine Beta, kein Produktmerge. Die manuellen Prüfungen A1–A12 mit echten Medien sind offen (§6).**

[Fachplan IMM](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (O1-B, O2-B, O3-A, O4-B, GPT-IMM-01–05 = [ENT-385–393](../ideenregister/REGISTER.md#ent-385); Gasthaus über den Wirt [ENT-399](../ideenregister/REGISTER.md#ent-399)) · [Belege](abnahme_283/README.md) · [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf/avereth-engine/docs/BUILD_283_IMM.md) · [Installations- und Bedienanleitung im Engine-Ordner](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md) · [Register UI-19](../ideenregister/REGISTER.md#ui-19) · [Register UI-I7](../ideenregister/REGISTER.md#ui-i7)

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
| M6 | Medien-Smoke `--mode atmosphere`, Korrekturen aus dem Eigenreview, Anleitungen, Abschlussprüfung; Paketprotokoll | [`36d37ba4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/36d37ba42ddd9f693548422b0dec1f9fc762aabb), [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8), Doku [`b88e9476`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b88e947680436554502e0b95365354b4419ff2b2) | umgesetzt |
| Rest | Korrektur nach dem GPT-Diffreview: K1 Audio-Lebenszyklus (GPT-283-R1–R3), K2 Installationsschutz (R4/R5), K3 Gasthaus über den Wirt (§8.1) – §12 | [`fd24d883`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd24d883a2bf961916318be24c07b6e624eb029a), [`510223bc`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/510223bc8348cc5a55fafadb8a9902d403a12aed), [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26), Doku [`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda) | umgesetzt; GPT-Restpatchreview abgeschlossen (R6/R7 → §13) |
| R6/R7 | Korrektur nach dem GPT-Restpatchreview: gewählter Titel nach automatischem Wechsel (R6), veränderte eigene Pflichtdatei ohne Quelle (R7) – §13 | [`9c25d4ea`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9c25d4ea267d18c3cf9b6cb9af86f95bc3bda514), Doku [`6699fb75`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf) | umgesetzt; begrenzter Gegenreview und A1–A12 offen |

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
| A3 | Gasthaus, Schankraum, Zimmer, Schmiede, Gildenhalle | T2/T5/T6 (Gildenhalle im Smoke); Gasthaus ohne Gasthauswort im Namen mit belegtem Wirt → Taverne (§12, K3) | Eindruck im Spiel; benanntes Gasthaus ohne belegten Wirt bleibt Innenraum |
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
3. Den Ordner `avereth-engine\` vom Entwicklungsbranch am Commit `6699fb75` (Restkorrektur §12 und R6/R7 §13; Produkt gleich `9c25d4ea`) vollständig dorthin kopieren (GitHub: Branch `experiment/211-openrouter-helper-single-runner` → „Code“ → „Download ZIP“, daraus nur `avereth-engine`; vorher prüfen, dass der Branch-HEAD `6699fb75` ist, sonst den [Commit direkt](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf) herunterladen).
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
   Optional mit `-OggKopien` (benötigt `ffmpeg`). Bericht: `D:\Avereth_Assets\Avereth_Media_Installbericht.txt`; Nachweis: `C:\SillyTavern\data\default-user\avereth_media_install.json`. Rückgabewert (seit §12, ergänzt in §13): 0 = alle Pflichtdateien vollständig, 1 = unvollständig, auch eine vom Installer angelegte und seither veränderte Pflichtdatei (der Bericht enthält dann die Zeile „UNVOLLSTÄNDIG: …“ mit den Dateien), 2 = Abbruch (Pfad, Benutzer, ffmpeg). Eine nicht erstellte OGG-Kopie ist optional und ändert den Rückgabewert nicht.
5. In SillyTavern Seite neu laden, Erweiterungsmenü → Avereth Engine → Atmosphäre → „Mediendateien prüfen“: erwartet „Bilder 97/97, Musik 15/15, Umgebung 11/11“ und die fünf Hauptorte ohne eigenes Bild.
6. Erster Ton nach einem Klick oder dem ersten Zug („▶ Atmosphäre starten“). Ist Dynamic Audio aktiv, pausiert die Avereth-Atmosphäre.

**Ohne PowerShell** läuft derselbe Installer mit Node: `node install_media.mjs --source "D:\Avereth_Assets" --sillytavern "C:\SillyTavern"` (Vorschau), danach `--execute`. Entfernen: `-Entfernen` (Vorschau, dann Bestätigung mit `JA`); es entfernt nur nachweislich vom Installer angelegte, unveränderte Dateien. Ausführlich: [`docs/ATMOSPHAERE_MEDIEN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md).

## 8. Bekannte Grenzen und offene Befunde

1. **Gasthaus über den Wirt – behoben in der Restkorrektur §12 (K3), ohne Änderung an `placeTrade`.** Ursprünglicher Befund: `placeTrade` (`src/v4/settlement.js:124`, nur von E5/IMM gelesen) erkennt die Tätigkeit „innkeeper“ wegen der Wortgrenze `\binn\b` nicht als Gasthaus. Ein Gasthaus ohne Gasthauswort im Namen (z. B. „The Copper Kettle“ mit Wirtin) erhält Innenraumbild, Innenraumklang und Stadtmusik statt Taverne; mit „Inn“/„Tavern“ im Namen funktioniert es. `settlement.js` ist laut Fachplan nur gelesen; eine Anpassung wäre eine gesonderte Nutzerentscheidung (rein kosmetische Wirkung, da nur E5/IMM `placeTrade` lesen). Der Nutzer hat sie mit dem Restkorrekturauftrag getroffen ([ENT-399](../ideenregister/REGISTER.md#ent-399)): Erkennung im UI-Leser, `placeTrade` und Content-Wortlisten unverändert.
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

1. ~~Unabhängiger GPT-Diffreview `375a9c03..9fce9429`~~ – abgeschlossen ([Review](AVERETH_283_IMM_GPT_DIFFREVIEW.md): Architektur-GO, Befunde GPT-283-R1–R5), Restkorrektur umgesetzt (§12).
2. ~~Gezielter GPT-Gegenreview des Restpatches `b88e9476..30186455`~~ – abgeschlossen ([Review §6](AVERETH_283_IMM_GPT_DIFFREVIEW.md#6-unabhängiger-gegenreview-der-restkorrektur-am-02122026): R1–R5 und K3 bestätigt, R6/R7), R6/R7 umgesetzt (§13).
3. **Begrenzter Gegenreview des R6/R7-Diffs** `30186455..6699fb75` (Schwerpunkte §13.5).
4. Danach, nur nach ausdrücklicher Nutzerfreigabe: Installation mit Referenz `6699fb75` (§7) und manuelle Prüfungen A1–A12 mit echten Medien in neuer Kampagne; der E5-Vorbestand aus GPT-Review §4 (Handwahl während laufender Bildladeanfrage) bleibt Beobachtung für A6.
5. ~~Nutzerentscheidung zu Befund 1 (Gasthaus über den Wirt)~~ – getroffen und umgesetzt (ENT-399, §12.4).

## 12. Restkorrektur nach dem unabhängigen GPT-Diffreview (GPT-283-R1–R5, Befund §8.1)

Auftrag vom 02.12.2026 nach dem [GPT-Diffreview](AVERETH_283_IMM_GPT_DIFFREVIEW.md) (main `fae0d722`, geprüfter Entwicklungsstand `b88e9476`). Build bleibt `4.3.0-c.6.6.283`; keine neue Planung, keine neue Funktion, keine Mechanik-, Vertrags- oder Promptänderung, keine allgemeine E5-Überarbeitung, kein Performancefeinschliff. Die .282-OpenRouter-Läufe und ihre Reviews waren nicht Gegenstand.

### 12.1 Commits und geänderte Produktdateien

| Korrektur | Befunde | Commit | Produktdateien |
|---|---|---|---|
| K1 Audio-Lebenszyklus | GPT-283-R1, R2, R3 | [`fd24d883`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd24d883a2bf961916318be24c07b6e624eb029a) | `src/ui/view/audio_engine.js` |
| K2 Installationsschutz | GPT-283-R4, R5 | [`510223bc`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/510223bc8348cc5a55fafadb8a9902d403a12aed) | `tools/media/install_media.mjs` |
| K3 Gasthaus über den Wirt | §8.1, GPT-Review §4 | [`e2f1db16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e2f1db166b09afbd68944e19928af80bb6b90e26) | `src/ui/model/atmosphere.js`, `src/ui/model/media_catalog.js` |
| Dokumentation | – | [`30186455`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/301864557f340e6f9664e99751de261c7650ebda) | `docs/BUILD_283_IMM.md`, `docs/ATMOSPHAERE_MEDIEN.md` |

Rot-/Grün-Proben: `tests/ui/e11_atmosphere_r283.test.js` (K1, K3) und vier neue Fälle „R4 …“/„R5 …“ in `tests/ui/e11_atmosphere_install.test.js` (K2). Die Audio-Attrappe aus T7 liegt jetzt gemeinsam in `tests/ui/atmosphere_rig.js`; eine neue Quelle setzt dort wie bei einem echten Medienelement die Position auf 0 (vorher behielt die Attrappe die alte Position, wodurch R3 in der Attrappe nicht sichtbar wurde). Jeder Commit wurde gepusht und der Remote-HEAD geprüft.

### 12.2 K1 – Audio-Lebenszyklus (R1–R3, eine gemeinsame Ursache)

**Gemeinsame Ursache:** Die Medienereignisse eines geladenen Titels hingen an der Steuerungsgeneration des Kanals statt am Titel selbst; die Handwahl umging den gemeinsamen Auswahlweg; der Chatwechsel entwertete nur hörbare Kanäle. Korrigiert wurde dieser Lebenszyklus, nicht jeder Befund einzeln mit Sonderwachen.

| | R1 – Stumm + nächster Titel | R2 – Ereignisse nach Wiederaufnahme | R3 – Chatwechsel bei pausiertem Kanal |
|---|---|---|---|
| **Ursache** | `next()` rief `play()` direkt auf; Stumm/Aus/Dynamic Audio wurde erst nach dem Start geprüft, `syncChannel` hielt den verworfenen Start derselben Kategorie für gültig → zusätzliche Medienanfrage, dauerhaft „loading“, nach dem Entstummen keine Wiedergabe | `onended`/`onerror`/`onloadedmetadata` waren an die Generation des Starts gebunden; `stop(keep)` und `resume()` erhöhten sie ohne Neubindung → nach Entstummen oder Dynamic Audio aus wirkten Titelende und Ladefehler nicht | `update()` leerte beim Chatwechsel nur spielende, ladende und wartende Kanäle; ein stummer oder durch Dynamic Audio pausierter Kanal behielt Element, Titel und Position |
| **Korrektur** | `next()` setzt nur die Handwahl und geht über `sync`; `play()` prüft Stumm/Aus/Dynamic Audio **vor** jeder Medienanfrage – geschlossen lädt nichts, die Auswahl (`want`) wartet; ein Stopp verwirft einen laufenden Start und hält Titel und Datei des tatsächlich pausierten Elements; nach dem Entstummen startet die gewählte Auswahl genau einmal; Leiste und Sperre zeigen die gewählte Auswahl | Lebensdauer des geladenen Titels von der Steuerungsgeneration getrennt: Ereignisse werden einmal je Element gebunden und wirken über dessen Medienbeleg (Titel, Datei, Startstelle, erledigt), solange es das aktive oder startende Element des Kanals ist – auch nach Wiederaufnahme; ein entleertes Element verliert den Beleg, späte Ereignisse wirken nicht. Die Marken gegen verspätete `play()`-Ergebnisse (GPT-IMM-03) bleiben | `forget()` je Kanal beim Chat- oder Kampagnenwechsel: hörbare Kanäle 1 s ausblenden und leeren, pausierte und ausstehende Elemente sofort leeren; Kategorie, Rückkehrmerker, Handwahl und Titelcursor verworfen; Lautstärke, Stumm, Aus und ausdrückliche Sperren bleiben |
| **Rot am Ausgangsstand** | „R1 muted → next title → unmute“: Anfrage im stummen Zustand, danach „loading“ ohne Wiedergabe | „R2 after unmuting“ (kurzer Titel endet ohne Folgetitel; Ladefehler ohne Folgedatei) und „R2 after Dynamic Audio was on and off“ | „R3 a chat change while muted“ (alter Titel ab 42 s statt neuem Start) und „R3 a chat change while Dynamic Audio pauses“ (mit verspätetem `play()` des alten Chats) |
| **Grün danach** | ja | ja | ja |
| **Schutzfälle** | „R1 a start still loading when the channel is muted“ (schon am Ausgangsstand grün, als Schutz behalten) | neu: „K1 late events of an emptied element“ (Ende, Fehler, Metadaten nach Chatwechsel oder ersetztem Start wirken nicht); T7 (11 Tests) unverändert grün | T7 Chatwechsel und schnelle Wechsel; Smoke „chatChangeSeen“, „backToChat“ |
| **Grenzen** | Bedienung von Hand (A8) offen | echte Titelenden und Ladefehler im Browser (A10) offen | – |

Ergebnis der Rotproben am Ausgangsstand `b88e9476`: 5 von 6 R-Fällen rot, der sechste ist der genannte Schutzfall.

### 12.3 K2 – Installationsschutz (R4, R5)

**R4 – fremde Arbeitsdatei, Nachweisdatei, Benutzerpfad.**

- *Ursache:* Die OGG-Arbeitsdatei hatte den festen Namen `<ziel>.ogg.avereth-part`. Bei einer schon vorhandenen Datei entstand richtig ein Konflikt, der Aufräumzweig löschte aber genau diese fremde Datei. Der Nachweis wurde über den festen Namen `avereth_media_install.json.tmp` ohne Exklusivität geschrieben. `USER_RE` ließ `.` zu, womit `data/` selbst als Benutzerordner galt.
- *Korrektur:*
  - Arbeitsdateien heißen `…<Zufallskennung>.avereth-tmp` und werden exklusiv (`wx`) angelegt.
  - Entfernt werden nur die eigene Arbeitsdatei und eine selbst gesetzte, noch nicht verbuchte OGG.
  - Die fertige OGG kommt per Hardlink an ihren Platz (Fallback: exklusive Kopie) und ersetzt nie eine inzwischen erschienene Datei; der Bericht nennt sie dann „inzwischen vorhanden“.
  - ffmpeg schreibt mit `-y` nur in die eigene Arbeitsdatei.
  - Der Nachweis wird über eine exklusive Arbeitsdatei geschrieben und umbenannt; ein Nachweis, der keine gewöhnliche Datei ist oder eine Verknüpfung ist, wird verweigert.
  - Beim Ersetzen wird das Ziel unmittelbar vorher erneut geprüft (gewöhnliche Datei, gleicher Hash).
  - Als Benutzer gilt nur ein echter Ordner direkt unter `data/` (realer Pfad, gleicher Name); `.`, `..` und verknüpfte Benutzerordner werden verweigert.
- *Rot am Ausgangsstand:*
  - „R4 a file that only looks like the installer's temporary file“: fremde `.avereth-part` gelöscht.
  - „R4 user names "." and ".."“: `.` angenommen.
  - „R4 a conversion that fails, or whose target appears meanwhile“ war ebenfalls rot, dort aber teils wegen des alten festen Arbeitsdateinamens, den der Test nicht mehr erwartet. Er zählt deshalb vor allem als Schutzfall für eine fehlgeschlagene und eine überholte Konvertierung: nur die eigene Arbeitsdatei geht, fremde und Quelldateien bleiben.
- *Grün danach:* ja.
- *Schutzfälle:* T11 (9 Tests, einschließlich echter ffmpeg-Konvertierung, unbestätigter eigener Teilkopie, Entfernen nur mit Nachweis) unverändert grün; Quellmedien unverändert.
- *Grenzen:*
  - Nicht unter Windows ausgeführt. NTFS kennt Hardlinks; auf FAT/exFAT greift die exklusive Kopie.
  - Bricht der Prozess zwischen Setzen und Verbuchen einer OGG ab (Absturz, Stromausfall), bleibt sie unverbucht liegen. Spätere Läufe rühren sie nicht an, `-Entfernen` löscht sie nicht.
  - Eine bei einem solchen Abbruch zurückgebliebene eigene `.avereth-tmp`-Datei bleibt liegen, weil spätere Läufe nur ihre eigenen Arbeitsdateien entfernen.

**R5 – Rückgabewert.**

- *Ursache:* Der Rückgabewert hing nur an Abbruchfehlern; fehlende Pflichtdateien nach `--execute` und `size_differs` bei `--check-only` ergaben 0.
- *Korrektur:*
  - `requiredProblems` bewertet die Pflichtdateien (ohne OGG): fehlend ohne geplante Kopie, abweichende Größe, keine gewöhnliche Datei, abweichend und nicht ersetzt → **1**.
  - `--check-only` meldet zusätzlich eine veränderte eigene Pflichtdatei.
  - **2** bleibt Abbruch (Pfad, Benutzer, ffmpeg).
  - Ein korrektes Ziel ohne Quelldatei zählt als vollständig.
  - Die Vorschau bewertet ihren Plan und schreibt weiterhin nichts.
  - Eine nicht erstellte OGG-Kopie steht im Bericht („OGG (optional) nicht erstellt“), ändert den Rückgabewert aber nicht.
  - Bei 1 enthält der Bericht die Zeile „UNVOLLSTÄNDIG: …“ mit den betroffenen Dateien.
- *Rot am Ausgangsstand:* „R5 exit codes“: Vorschau und Installation lieferten 0 bei fehlender Pflichtdatei (den Fall `--check-only` mit falscher Größe hatte der GPT-Review belegt; der Test prüft ihn mit).
- *Grün danach:* ja.
- *Grenzen:* `Install-AverethMedia.ps1` gibt den Rückgabewert von Node laut Code mit `exit $LASTEXITCODE` weiter. Das ist nur statisch geprüft, nicht ausgeführt.

### 12.4 K3 – Gasthaus über den Wirt (Befund §8.1, Nutzerentscheidung ENT-399)

- *Ursache:* §8.1. `placeTrade` erkennt die Tätigkeit „innkeeper“ wegen der Wortgrenze `\binn\b` nicht als Gasthaus.
- *Vorgabe des Auftrags:* rein kosmetisch. Mechanische Gewerbeerkennung, Händlersuche und gemeinsame Content-Wortlisten bleiben unverändert.
- *Korrektur:* `innkeeperHere(s, at)` im UI-Leser `src/ui/model/atmosphere.js`. Eine lebende Person mit der Tätigkeit `innkeeper`, `innkeep`, `tavernkeeper` oder `tavernkeep` (ganzes Wort, aktueller Tätigkeitsfakt oder erster Deskriptor) muss an genau diesem Ort sein, also in der Szene dort anwesend oder dort geführt. Dann wird ein sonst unmarkierter Innenraum zur Taverne:
  - Bildpool `inn`;
  - Tavernenmusik;
  - Innenraumklang;
  - ein Gästezimmer darin hört Tavernenmusik.

  Eine bestätigte andere Funktion geht vor: Gildenhalle, Gästezimmer, Bücherladen, anderes Gewerbe, Tempel, Bibliothek, Hütte. Die Wortliste steht im Medienkatalog (`innkeeper_words`), nicht im Content.
- *Rot am Ausgangsstand:* Positivfall „K3 an individually named inn with a confirmed innkeeper“ (User21: „The Copper Kettle“ bei Nachricht 73 und bei Nachricht 111 einen Tag später, „Room 3“ mit Tavernenmusik).
- *Grün danach:* ja. Derselbe Test bestätigt, dass `placeTrade` unverändert kein Gewerbe liefert.
- *Schutzfälle* („K3 no inn without a confirmed innkeeper at that very place“), vorher und nachher grün:
  - Wirt an einem anderen Ort;
  - toter Wirt;
  - ähnliche Wörter;
  - Schmiede, Tempel- und Hüttenname;
  - Straße.
- *Begründet angepasste Erwartungen:* „The Copper Kettle“ in `e5_background.test.js` (`inn, interior, avereth_default`, zusätzlich Meg's Supply als Innenraum-Schutzfall), T4 (Rotation jetzt im Pool `inn`) und T5 (`inn`/`interior`). Das waren die bisher dokumentierten Folgen des Befunds.
- *Grenzen:*
  - Ein Gasthaus ohne Gasthauswort im Namen und ohne belegten Wirt bleibt Innenraum.
  - „barkeep“, „host“ und Ähnliches zählen nicht.
  - Begleitet eine Wirtin die Gruppe und ist sie in der Szene an einem anderen, sonst unmarkierten Innenraum anwesend, wird auch dieser kosmetisch zur Taverne. Das ist selten und ohne Spielwirkung.

### 12.5 Ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Rotproben am Ausgangsstand (alte Module `b88e9476` mit den neuen Tests) | rot: R1, R2 (2), R3 (2), R4 (fremde Arbeitsdatei, Benutzer `.`; Konvertierungsfall s. o.), R5, K3-Positivfall; grün als Schutz: R1 laufender Start, K3-Negativfälle |
| `npm run test:quick -- e11_atmosphere e5_background` (Audio-Kern T7, Auswahl, Hintergrund, Leiste, Katalog, Installer T11 + R4/R5, Performance, Reinheit, R283-Fälle, E5) | **73/73** |
| `tests/ui/projection` und T8 `e11_atmosphere_purity` (Lesegrenze) | **13/13** |
| isolierter Medien-Smoke `node tools/st_live/isolated.mjs --mode atmosphere` am Produktstand `e2f1db16` (SillyTavern 1.19.1, Chromium 158, Mockprovider) | **OK 50/50**, 0 Seitenfehler, 0 fehlschlagende Medienanfragen, kein Provideraufruf; Dynamic Audio: Pause nach 318 ms, Wiederaufnahme nach 308 ms; Autoplay vor dem Klick in Headless-Chromium `playing` ([Belege `r283_*`](abnahme_283/README.md)) |

**Nicht ausgeführt:**
- `npm test`, `test:ui` als Ganzes, `replay:check`, `replay:modern`, `test:release`;
- natürliche Provider-Runs;
- der PowerShell-Einstieg;
- echte Medienwiedergabe mit dem Medienpaket;
- Windows.

**Unverändertheit:** `git diff 9fce9429 e2f1db16` berührt im Produkt nur `src/ui/view/audio_engine.js`, `src/ui/model/atmosphere.js`, `src/ui/model/media_catalog.js` und `tools/media/install_media.mjs`. In `src` außerhalb von `src/ui`, `content`, `lorebook`, `schemas`, `presets`, `regex`, `index.js`, `style.css` und `manifest.json` sind es 0 Zeilen. Die Mechanik- und Hostgrenze ist damit unverändert, ein Replay-Lauf war nach 01 und GPT-Review §5 nicht nötig. Vertragsrevision weiter `4.3.0-c.6.6.282`.

### 12.6 Eigenreview des Restpatches (gezielt)

- **Gemeinsame Ursache statt Einzelwachen:** ein Medienbeleg je Element, ein Auswahlweg für Automatik, Handwahl und Wiederaufnahme, ein Chatwechselpfad für alle Kanalzustände. Es gibt keine Sonderbedingung je Befund. Die Generationsmarken gegen verspätete `play()`-Ergebnisse bleiben unverändert wirksam (T7, R3-Dynamic-Audio-Fall).
- **Nebenwirkungen:** T7 (11 Fälle) und der Host-Smoke mit Kampf und Rückkehr, Dynamic Audio, schnellen Wechseln, Aus/Ein, Chatwechsel und fehlender Datei blieben grün. Die Leiste zeigt bei Stumm die gewählte Auswahl statt des pausierten Titels; so ist es gewollt (§8.3 des Fachplans: Auswahl darf sich ändern).
- **Installer:** nur eigene Arbeitsdateien, exklusives Anlegen, kein Ersetzen inzwischen erschienener Ziele, Vorschau schreibt nichts, Rückgabewerte nach Pflichtdateien.
- **K3-Grenze:** nur `src/ui` liest. `placeTrade`, Händlersuche und Content bleiben unverändert; Projektion und T8 sind grün.
- **Gefunden und behoben:** Die Testattrappe behielt bei neuer Quelle die alte Position. Sie wurde realistisch gemacht (§12.1); dadurch wurde R3 erst in der Attrappe sichtbar. Sonst ergab das Eigenreview keine weiteren Befunde.

### 12.7 Schwerpunkte für den GPT-Gegenreview und verbleibende Grenzen

- **Schwerpunkte:**
  - `audio_engine.js`: Medienbeleg je Element, `play`/`stop`/`resume`/`forget`/`failMedia`;
  - `install_media.mjs`: `createWork`, `placeNew`, `writeRecord`, `requiredProblems`, `targetOf`;
  - `atmosphere.js`: `innkeeperHere`, Vorrang in `placeClass`.
- **Verbleibend offen:**
  - A1–A12 mit echten Medien und echter Autoplay-Sperre;
  - PowerShell-Einstieg und Windows;
  - Medieninhalte;
  - die Grenzen in §8 (2–8) und oben je Befund.
- **Keine persönliche Spielfreigabe.**

## 13. Korrektur R6/R7 nach dem GPT-Gegenreview der Restkorrektur

Auftrag vom 02.12.2026 nach dem [GPT-Restpatchreview §6](AVERETH_283_IMM_GPT_DIFFREVIEW.md#6-unabhängiger-gegenreview-der-restkorrektur-am-02122026) (main `de889205`, geprüfter Stand `30186455`). Gegenstand sind nur R6 und R7. Build bleibt `4.3.0-c.6.6.283`; keine neue Funktion, keine Mechanik-, Vertrags-, Prompt- oder Hostverdrahtungsänderung.

### 13.1 Commits

| Inhalt | Commit | Dateien |
|---|---|---|
| Produkt R6 und R7 mit Rot-/Grün-Fällen | [`9c25d4ea`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9c25d4ea267d18c3cf9b6cb9af86f95bc3bda514) | `src/ui/view/audio_engine.js`, `tools/media/install_media.mjs`; Tests `tests/ui/e11_atmosphere_r283.test.js`, `tests/ui/e11_atmosphere_install.test.js` |
| Paketprotokoll, Medienanleitung (Rückgabewert) – **Installationsreferenz** | [`6699fb75`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf) | `docs/BUILD_283_IMM.md`, `docs/ATMOSPHAERE_MEDIEN.md` |

Beide Commits wurden auf `experiment/211-openrouter-helper-single-runner` gepusht und der Remote-HEAD geprüft. `git diff 30186455 9c25d4ea` berührt im Produkt nur die beiden genannten Module.

### 13.2 R6 – gewählter Titel nach automatischem Wechsel (P2)

- *Ursache:* `syncChannel` setzte die gewählte Auswahl `want` bei jeder Auffrischung auf die Startauswahl der Kategorie (`choice.track`), auch wenn der Kanal danach unverändert weiterlief. Die Anzeige der Leiste, die Sperre und die Weiterwahl lesen `want`.
  - Betroffen war jeder Fall, in dem der gespielte Titel nicht die Startauswahl ist: Titelende, vorgezogene Überblendung, Rückkehr nach einem Kampf an die Merkstelle, Rotation beim Wiedereintritt in eine Kategorie.
  - Nach der nächsten gewöhnlichen Auffrischung nannten Leiste, Sperre und Weiterwahl dann den Starttitel. Die Sperre wechselte zu ihm, die Weiterwahl konnte auf dem schon spielenden Titel landen.
  - Eingeführt mit dem R1-Auswahlspeicher in der Restkorrektur (§12.2).
- *Korrektur (gemeinsame Ursache, im vorhandenen Audiokern):* Die Auswahl eines Kanals ist sein laufender bzw. pausierter Titel, solange der Kanal mit ihm weitergeht: gleiche Kategorie und kein anderer gehaltener Titel. Sonst ist es der Titel, den der nächste Start nimmt.
  - Diesen berechnet die neue Funktion `startOf` ohne Seiteneffekt: gehaltener Titel (Sperre, Handwahl), Kampfrückkehr, Rotation nach dem letzten Titel der Kategorie, sonst die Startauswahl.
  - Dieselbe Funktion bestimmt den tatsächlichen Start. Merkstelle und Rotationszeiger werden wie bisher erst beim Start gesetzt.
  - Bei Stumm und Dynamic Audio wird dieselbe Auswahl bestimmt. Eine dabei getroffene neue Wahl wird wartend angezeigt und nach der Freigabe genau einmal gespielt (R1 bleibt).
  - Die Abläufe sind unverändert: Weiterlaufen, Wiederaufnahme, Start, Überblendung, Kampfrückkehr, Sperren sowie Generations- und Besitzermarken gegen verspätete Medienvorgänge.
- *Rot/Grün:* drei neue Fälle in `tests/ui/e11_atmosphere_r283.test.js`, am Stand `30186455` alle rot (angezeigt Bard's Tale, gespielt Town Theme RPG), am Stand `9c25d4ea` grün:
  1. „R6 the automatic end of a title, then an unchanged refresh …“: Titelende, Auffrischung, Anzeige gleich Datei und klingendem Element, kein Neustart; Sperre des laufenden Titels ohne Neuladen; entsperrt, dann Weiterwahl genau einmal zum nächsten Titel nach dem laufenden.
  2. „R6 the early cross-fade into the next title and the return after a fight …“: vorgezogene Überblendung und Auffrischung; Kampf und Rückkehr zum zuvor gespielten Titel, erneute Auffrischung, Sperre ohne Neuladen.
  3. „R6 muted or paused for Dynamic Audio …“: Bei Stumm zeigt die Leiste den pausierten Titel. Eine Weiterwahl bei Stumm wird gehalten angezeigt, lädt nichts und spielt nach dem Entstummen genau einmal. Dynamic Audio: Der pausierte Titel wird angezeigt und unverändert ohne neue Anfrage fortgesetzt; eine dabei getroffene Weiterwahl wird angezeigt und danach genau einmal gespielt.
- *Schutzfälle:* T7 (11 Fälle: kein Neustart gleicher Kategorie, Überblendzeiten, Titelende, Kampfrückkehr, Autoplay, Fehlerfolge, Dynamic Audio, schnelle Wechsel mit verspäteten `play()`-Ergebnissen) und die R1–R3- sowie K1-Fälle der Restkorrektur unverändert grün.
- *Grenzen:* nur mit Attrappen geprüft; die Bedienung von Hand mit echten Medien (A8) ist offen.

### 13.3 R7 – veränderte eigene Pflichtdatei ohne Quelle (P3)

- *Ursache:* Ohne Quelldatei bewertete `checkTarget` eine vorhandene Pflichtdatei nur nach der Größe als vorhanden. Nur `--check-only` verglich zusätzlich den SHA256 des Installationsnachweises. Eine vom Installer angelegte, später gleich groß veränderte Datei galt so in Vorschau und Installation als vollständig (Rückgabewert 0).
- *Korrektur:*
  - `checkTarget` vergleicht eine eigene Pflichtdatei ohne Quelle mit dem SHA256 im Nachweis (neuer Status `changed`). `requiredProblems` meldet sie als „vom Installer angelegt, seither verändert“. So liefern Vorschau, Installation und Prüfung aus derselben Nachweisprüfung den Rückgabewert 1.
  - Die Prüfung verwendet den dabei gelesenen Hash für ihre Liste geänderter eigener Dateien wieder.
  - Unverändert bleibt:
    - Ein unverändertes eigenes Ziel ohne Quelle ist vollständig.
    - Eine nicht verbuchte Datei richtiger Größe ohne Quelle ist nicht prüfbar und gilt wie bisher als vorhanden, ohne vereinnahmt zu werden.
    - Optionale OGG-Kopien werden wie bisher behandelt: Die Prüfung nennt eine geänderte, der Rückgabewert bleibt davon unberührt.
    - Mit wieder vorhandener Quelle gelten die bestehenden Konfliktregeln; ersetzt wird nur auf ausdrücklichen Wunsch mit Sicherung.
    - Die veränderte Datei und ihr Nachweis bleiben unangetastet.
- *Rot/Grün:* neuer Fall „R7 an own required file changed …“ in `tests/ui/e11_atmosphere_install.test.js`, am Stand `30186455` rot (Vorschau 0), am Stand `9c25d4ea` grün. Der Fall prüft:
  - unverändert ohne Quelle: Vorschau, Installation und Prüfung jeweils 0;
  - gleich groß verändert: jeweils 1, mit genau dieser Datei und derselben Begründung; die Vorschau schreibt nichts;
  - Datei und Nachweis unverändert; mit Quelle ein Konflikt ohne Ersetzen;
  - nicht verbuchte Datei: 0, nicht vereinnahmt;
  - veränderte eigene OGG: 0, in der Prüfung genannt.
- *Grenzen:* Nach einer Installation wird jede eigene Pflichtdatei ohne Quelle einmal mehr gelesen (ein zusätzlicher SHA256-Durchlauf); beim vollständigen Paket von 825 MB sind das einige Sekunden. Nicht unter Windows und nicht über den PowerShell-Einstieg ausgeführt.

### 13.4 Ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| GPT-Gegenproben [`gpt_restpatch/probes.mjs`](abnahme_283/gpt_restpatch/probes.mjs) am geprüften Stand `30186455` (exportiert) | reproduziert: `titleAfterAutomaticEnd` und `modifiedOwnedFileWithoutSource` jeweils `pass: false` (wie [`probes_current.json`](abnahme_283/gpt_restpatch/probes_current.json)) |
| dieselben Gegenproben am korrigierten Stand `9c25d4ea` | beide `pass: true`: Anzeige und Sperre Town Theme RPG gleich der gespielten Datei; Vorschau 1, Installation 1, Prüfung 1, Datei erhalten ([Beleg](abnahme_283/r6r7_gpt_probes_9c25d4ea.json)) |
| neue Rot-/Grün-Fälle am Stand `30186455` | R6 3/3 rot, R7 rot |
| zusätzliche Kurzprobe Rotation beim Wiedereintritt (Stadt → Gasthaus → Stadt, dann unveränderte Auffrischung; Attrappe aus `tests/ui/atmosphere_rig.js`, kein Testfall) | `30186455`: gespielt Town Theme RPG, angezeigt Bard's Tale; `9c25d4ea`: angezeigt Town Theme RPG |
| `npm run test:quick -- e11_atmosphere_audio_engine e11_atmosphere_r283 e11_atmosphere_install` am Stand `9c25d4ea`, einmal | **37/37** (T7 11, R283 12, Installer 14 einschließlich echter ffmpeg-Konvertierung) |

**Nicht ausgeführt, mit Begründung:**
- weitere Node-Profile, Replays, Release-Lauf und ein neuer Medien-Smoke: Die Zuständigkeit ist unverändert (zwei Module, keine Hostverdrahtung, keine Mechanik), und es gab keinen neuen konkreten Befund. Der Smoke 50/50 am Stand `e2f1db16` (§12.5) bleibt berichtete Evidenz.
- PowerShell, Windows, echte Medienwiedergabe;
- Providerrequests.

### 13.5 Gezieltes Eigenreview, weitere Funde und Schwerpunkte für den Gegenreview

- **R6:** Der Kontrollfluss von `syncChannel` ist gleichwertig geblieben. Weiterlaufen, Wiederaufnahme und Start werden unter denselben Bedingungen gewählt wie zuvor; Merkstelle und Rotationszeiger ändern sich weiterhin nur beim Start. Neu ist allein die Bestimmung von `want`.
- **R7:** Schreibende Pfade und Schutzregeln sind unverändert; nur Status, Problemliste und Rückgabewert lesen den Nachweis.
- **Weitere Funde:** keine. Geprüft und verworfen: die Anzeige bei fehlender Datei. Die Leiste zeigt dort den Statustext „keine Datei gefunden“, nicht den Titel.
- **Schwerpunkte für den begrenzten Gegenreview:**
  - `startOf` und `syncChannel` in `audio_engine.js`;
  - `checkTarget`, `requiredProblems` und `check` in `install_media.mjs`.
- **Danach offen:** manuelle Medienprüfung A1–A12 mit echten Dateien (Installation nur nach ausdrücklicher Freigabe, Referenz `6699fb75`), PowerShell-Einstieg und Windows, Medieninhalte.
- **Keine persönliche Spielfreigabe.**
