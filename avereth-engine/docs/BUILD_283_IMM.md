# Build .283 – IMM: automatische Hintergründe, Musik und Umgebungsgeräusche

Paketprotokoll zum [Fachplan IMM](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (bestätigt: O1-B, O2-B, O3-A, O4-B, GPT-IMM-01–05 = ENT-385–393; Abnahmeumfang §11.0). Ausgangsstand `375a9c03` (Produkt .282 mit GPT-282-R1/R2 und Repository-Konsolidierung). IMM ist eine rein audiovisuelle, lesende Erweiterung: keine Spielmechanik, kein Event, kein Fold-/Save-Zustand, kein Modellvertrag, kein Prompt, kein Content-Pack, kein Modellaufruf.

Jede Etappe wird einzeln committet und gepusht. Dieses Protokoll wächst mit den Etappen.

## M0 – Abgleich des Fachplans mit dem Produktcode

**Stand:** `experiment/211-openrouter-helper-single-runner` = `375a9c03` (Remote-HEAD vor Beginn geprüft). Produktdateien (`src`, `content`, `index.js`, `style.css`, `manifest.json`) gleich `920d1d7b`.

### Gelesene Funktionen (Signatur, Semantik, Zeile am Ausgangsstand)

| Funktion | Fundstelle | Abgleich |
|---|---|---|
| `settlementSize(state, content, at)` | `src/v4/settlement.js:20` | wie im Plan; Lore → `city`, erzählt → `village` (`default_size`) |
| `dayPart(state)` | `settlement.js:28` | Tag 06–19, Abend 19–22, sonst Nacht; einzige Tageszeitquelle der Medien |
| `headNoun(name)` | `settlement.js:43` | Kopfnomen vor einer Präposition, unverändert |
| `townExposure(state, content, at)` | `settlement.js:60` | `street \| inside \| open \| null`; Unterkunft `services.lodging` ≤ 1440 min |
| `placeTrade(state, content, place)` | `settlement.js:124` | rein kosmetisch; Tätigkeit der Leute vor dem Namen |
| `insideDungeon(s, at)` | `src/v4/pulse.js:91` | exportiert; die Atmosphäre nutzt es für Rahmenzeile 2 direkt |
| `sceneFrame(s, content, at)` | `pulse.js:108` | liefert `dungeon` nur bei lebendem Dungeon (`livingOf`); Zeilen 1–2 des Atmosphärerahmens lesen deshalb `trueDungeonOf`/`insideDungeon` selbst, Zeilen 3–4 übernehmen `sceneFrame` (Plan §4.3 unverändert) |
| `placeMotif(s, content, d, exposure)` | `pulse.js:543` | braucht weiterhin ein PULSE-Entscheidungsobjekt; **kein statischer Motivleser exportiert** (K12b hat nur `motifOf` für Vorfälle geändert, `pulse.js:847`). Die Atmosphäre liest daher wie geplant `rules.pulse.place_motifs` mit `headNoun` über die Linie ohne Reich, mit derselben Vergleichsregel (`h === w` oder `h === w + 's'`) |
| `roofed(s, content, at)` | `pulse.js:173` | nicht exportiert. Rahmenzeile 5 nutzt dieselben Content-Listen (`rules.pulse.pause.roofed_words`, `roofed_suffixes`) mit derselben Singularregel; keine neue Liste |
| `lineage(state, id)` | `src/v4/domain.js:516` | nächster zuerst |
| `settlementOf(state, id)` | `domain.js:565` | erste Linienstelle mit `kind: 'settlement'` |
| `dungeonOf`, `trueDungeonOf` | `src/v4/dungeon.js:41`, `:47` | wie im Plan |
| `featuresAt(s, place, {hidden})` | `src/v4/features.js:35` | verborgene nur auf Anfrage (die Atmosphäre fragt nie); Status `active, passed, disabled, destroyed` |
| `truth(state, s, p)` | `src/knowledge.js:131` | nur lebende Fakten (`factLive`: kein `until`, Geltungsbereich) |
| `messageEvents(msg)` | `src/host.js:48` | aktive, gespielte Nachrichten mit passendem Text |
| `foldChat(chat, end, start)` | `host.js:174` | Fortsetzung ab `{state, index}` klont den Startzustand |
| `mixedIndex(key, n)` | `src/rng.js:34` | rein, deterministisch |

### Ereignisse und Auffrischpunkte

- `scheduleBackground` (`index.js:973`, Entprellung 150 ms) ist der einzige Aufrufer von `applySceneBackground`; Ereignisliste wie im Plan §2.2 (`index.js:1102–1109`).
- Nach der Buchung des Spielerzugs im Interceptor folgt weiterhin nur `renderDebug()` (`index.js:527`); `renderDebug` (`:796`) frischt den Composer auf. Der Plan sieht dort den zusätzlichen Auffrischpunkt für die Atmosphäre vor (M4).
- Einstellungen: `mountSettings` (`index.js:833`), Abschnitt „Automatische Hintergrundbilder“ mit „Bild für diesen Ort“ (`:873–875`).

### Szenen- und Reisebelege (§4.7)

- Jede Ankunft bucht `scene.moved` mit `at` und `reset_present: true` (`arrive`, `src/v4/world.js:3784–3841`) – **auch eine weitere Reiseetappe auf demselben Reichsknoten** (`id === from`). Der Halt einer Etappe (`bookLegPoint`, `world.js:1406`) ruft `arrive` und setzt danach `place = "On the way to …"`. Der Eintritt in einen Dungeon (`living.js:1192`) bucht ebenfalls `reset_present`.
- Damit ist eine **Auswahlgelegenheit** belegbar ohne neuen Zustand: eine aktive Nachricht, deren gebuchte Events ein `scene.moved` mit `reset_present` oder `at` enthalten; Identität = Nachrichtenindex und Eventposition; je Nachricht zählt der letzte Aufenthalt. Rast, Uhrzeit, Entwurf, abgelehnte Bewegung und eine nicht gespielte Eingabe buchen kein solches Event.

### Kampf (§4.6)

- Laufend: `s.encounter.combatants[id] = {side, fixed: {type}, current: {defeated, escaped, surrendered}}`; Gegner haben `side: 'hostile'` (`src/combat.js:86`). Bevorstehend: `s.pending_combat[] = {by, …}` (`state.js:509`).
- Ende: `encounter.ended` mit `{id, summary}` (`combat.js:1781`); die Teilnehmer stehen im letzten `encounter.started`/`encounter.updated` derselben Encounter-ID.

### HUD und Version

- `installHub` (`src/ui/view/hub.js:253`) stellt Statusleiste, Reiter, Begründungszeile und Panes voran; die Statusleiste wird bei jeder Auffrischung per `innerHTML` neu geschrieben. Einhängepunkt der Leiste: eigenes Geschwisterelement nach `#avereth-statusbar` (O3-A).
- `ENGINE_VERSION` (`src/util.js:6`) wird auf `4.3.0-c.6.6.283` angehoben (Manifest, Paket, README). **`NARRATOR_CONTRACT_REVISION` bleibt `…282`**, weil der Narrator-Vertrag unverändert bleibt: kein Kartenwechsel für Spieler, kein Promptunterschied. Replay vergleicht Versionsfelder nicht (`IGNORED`, `replay.mjs:44`); der Kampagnenstart wird übersprungen.

### Sandbox

- Isolierte ST-Sandbox 1.19.1 vorhanden und erreichbar (`smoke:st:check` grün). `sandbox.mjs` prüft beim Schreiben bisher `backgrounds`, nicht `assets`; der Medien-Smoke schreibt Kleinstdateien nach `data/default-user/assets/{bgm,ambient}` – die Symlinkprüfung wird um diese Pfade ergänzt (Werkzeug, kein Produkt).

### Entscheidungen der Umsetzung ohne Planänderung

1. **Installer:** Die Prüf-, Kopier-, Nachweis- und Entfernlogik liegt in `tools/media/install_media.mjs` (Node, ohne Abhängigkeiten). `Install-AverethMedia.ps1` ist der Windows-Einstieg mit den Parametern des Plans (§9.2) und ruft diesen Kern auf. Begründung: SillyTavern setzt Node ≥ 20 voraus, ist also auf jedem Zielrechner vorhanden; derselbe Code wird hier unter T11 tatsächlich ausgeführt. PowerShell selbst steht in der Entwicklungsumgebung nicht zur Verfügung; der PS1-Einstieg wird als **nicht ausgeführt** berichtet.
2. **Historische Rotation:** Der Pool einer früheren Gelegenheit wird aus dem Zustand am Ende ihrer Nachricht bestimmt (Ankunft), der Pool der laufenden Szene aus dem aktuellen Kopf. Eine während der Szene erstmals belegte Funktion darf so die Kategorie wechseln (§5.5), ohne frühere Szenen umzudeuten.
3. **GPT-IMM-02:** Bücherladen, Friedhof und Moor nur über den eigenen Ortsnamen (Kopfnomen bzw. „book shop/store“ als Kopf), nie über Elternorte oder Erzähltext. Ein Friedhof oder Moor in einer Siedlung gilt kosmetisch als Außenort (sonst wäre er als unmarkierte Stelle „innen“); die mechanische Einordnung (`townExposure`, PULSE) bleibt unberührt.

## M1 – Medienkatalog, Manifest und sicherer lokaler Installer

| Datei | Inhalt |
|---|---|
| `src/ui/model/media_catalog.js` | Laufzeitkatalog `avereth-media-1` (§7.2): 49 Familien (Stämme ohne Endung, Motivschlüssel), 23 Pools, 32 Aliase (30 bereinigte historische Namen und `avereth_wilderness`(`_night`) → `forest_01`), feste Städte und Dungeons, `stable_places` einschließlich der beiden Monsterreich-Sitze, Wortlisten (vorhandene Content-Listen plus GPT-IMM-02 und O4-B), 26 Titel, Musik- und Umgebungspools, Anzeigenamen. Tief eingefroren. Einmalig erzeugt aus Katalog v3, IST-Liste und Entwurf (Planungsbelege auf `main`) |
| `tools/media/avereth_media_manifest.json` | die 123 Dateien des Nutzer-IST mit Art und Bytezahl (Summe 825.607.056 Byte; SHA256 der IST-Liste `3caa9f44…`), Quell- und Zielordner, die sechs OGG-Kandidaten über 30 MiB |
| `tools/media/install_media.mjs` | Installer-Kern (Node, ohne Abhängigkeiten): Vorschau (Standard), `--execute`, `--ogg`, `--replace --backup`, `--check-only`, `--remove [--confirm]` |
| `tools/media/Install-AverethMedia.ps1` | Windows-Einstieg mit den Parametern des Plans (`-Quelle`, `-SillyTavern`, `-Benutzer`, `-Ausfuehren`, `-OggKopien`, `-NurPruefen`, `-Entfernen`, `-Ersetzen`, `-Sicherung`); UTF-8 mit BOM für Windows PowerShell 5.1; Entfernen nur nach Eingabe von `JA` |

**Installationsschutz (GPT-IMM-05):**

- Ziel nur in einer SillyTavern-Installation (`server.js`, `data\`) und einem vorhandenen Benutzerordner; Benutzername `[A-Za-z0-9._-]`; Manifestnamen flach `[a-z0-9_.]`; jeder Schritt zu `backgrounds`, `assets\bgm`, `assets\ambient` muss ein gewöhnlicher Ordner sein (keine Verknüpfung hinaus).
- Kopie mit `COPYFILE_EXCL`, danach Bytezahl und SHA256 geprüft. Eine vorhandene gleiche Datei wird übersprungen und **nicht** in den Nachweis aufgenommen; eine abweichende bleibt (Konflikt). Ersetzen nur mit `--replace` und einem Sicherungsordner außerhalb von SillyTavern und außerhalb der Medienordner der Quelle; die Sicherung wird vor dem Ersetzen per SHA256 bestätigt.
- Nachweis `data\<Benutzer>\avereth_media_install.json` (getrennt vom Engine-Ordner und den Medienordnern): je vom Installer geschriebener Datei Zielpfad, Aktion (`copied`, `replaced`, `ogg`), SHA256, Bytezahl, Zeit; bei `replaced` vorige Prüfsumme und Sicherungspfad. Geschrieben nur nach bestätigter Kopie (atomar über eine temporäre Datei).
- OGG-Kopien (`-OggKopien`, ffmpeg `libvorbis -q:a 6`) über eine temporäre Datei im Zielordner, nie über eine vorhandene OGG; im Nachweis mit dem tatsächlich geschriebenen SHA256.
- Entfernen: nur Nachweis-Einträge mit eindeutigem erwartetem Pfad, gewöhnlicher Datei und unverändertem SHA256; ohne Nachweis nichts. Eine ersetzte Datei wird entfernt, ihre Sicherung bleibt und wird nicht automatisch zurückgelegt (der Bericht nennt den Pfad).
- Bericht `Avereth_Media_Installbericht.txt` im Quellordner (nach Installation, Prüfung mit Quelle, Entfernen); die Vorschau schreibt nichts.

**Prüfungen:** `npm run test:quick -- e11_atmosphere` → T1 (4 Tests) und T11 (8 Tests) grün; Rot am Ausgangsstand trivial (Module fehlten). T11 läuft in eigenen Temp-Ordnern mit den 123 echten Manifestnamen und kleinen synthetischen Inhalten; die echte ffmpeg-Konvertierung (6 OGG) wurde hier ausgeführt. **Nicht ausgeführt:** `Install-AverethMedia.ps1` selbst (keine PowerShell in der Entwicklungsumgebung); geprüft sind seine Parameter statisch und der aufgerufene Kern vollständig. Medieninhalte und Medien-SHA256 sind weiterhin nicht geprüft (keine Medien im Repository).

## M2 – Automatische Hintergrundauswahl und Motivrotation

| Datei | Änderung |
|---|---|
| `src/ui/model/atmosphere.js` (neu) | `placeClass` (Rahmen §4.3, Funktion §4.4, Geländemotiv §4.5, Dungeon), `ownNameCategory` (GPT-IMM-02), `combatSituation`/`lastTurn` (§4.6), `campfireHere`/`rainHere` (O4-B), `atmosphereSituation` (§4.2), `createSceneHistory` (§4.7) |
| `src/ui/model/background.js` | Kette §5.1 mit Familien statt Stämmen: `backgroundSteps`, `pickBackground`, `poolAvailable`/`poolOrder`, `rotationCounts`, `chooseBackground`; `placeKey`, `manualFor`, `fixedPlace` unverändert |
| `src/ui/view/background_layer.js` | wählt über `chooseBackground` mit Szenenhistorie; Faltfehler und laufende Rekonstruktion lassen das Bild stehen; Diagnose nennt Familie, Pool, Variante, Szene |
| `src/ui/projection.js` | `stampOf`/`sameStamp` exportiert (unverändert in der Wirkung) |
| `index.js` | `runBackground` mit Szenenhistorie je Projektionskopf (Zeitscheiben à 40 ms bei langer Rekonstruktion), `sceneHistory.reset()` bei Chatwechsel |
| `src/util.js`, `manifest.json`, `package.json` | Build `4.3.0-c.6.6.283`; `NARRATOR_CONTRACT_REVISION` bleibt `…282` (Vertrag unverändert) |

**Auswahlgelegenheit und Rotation (O1-B, GPT-IMM-01).** Eine aktive Nachricht mit gebuchtem `scene.moved` (`reset_present` oder `at`) ist eine Ankunft; Schlüssel `Nachricht:Eventposition`, je Nachricht der letzte Aufenthalt. Der Ort einer Ankunft wird auf dem Zustand am Ende ihrer Nachricht eingeordnet; die laufende Szene auf dem aktuellen Kopf. Je generischem Pool zählt die Szene der *k*-ten Ankunft dieses Pools und zeigt die *k*-te Familie einer aus Kampagnen-Seed und Pool abgeleiteten Reihenfolge der verfügbaren Motive (je Motivschlüssel einmal, Aliase ohne Zusatzchance). Bei mindestens zwei Motiven folgt so nie dasselbe Motiv eines Pools auf sich selbst, auch nicht über Zwischenkategorien. Feste Städte, bekannte Hauptorte (`mixedIndex(Orts-ID)`), Dungeons (fest bzw. `mixedIndex(Seed|Wurzel)`) und eigene Bilder rotieren nie. Eine Uhrzeitänderung wählt nur die Variante.

**Revisionsstabilität.** Die Historie hängt am Projektionskopf: gleicher Kopf → zwischengespeichertes Ergebnis (keine Faltung bei HUD-Auffrischung); angehängte Nachrichten → nur die neuen gefaltet; Revision → ab der ersten geänderten Nachricht (Stempelvergleich wie die Projektion) über `projection.before`; anderer Chat → vollständig. Ein Faltfehler liefert keinen neuen Stand.

**Bewusste Änderungen gegenüber E5** (E5-Tests mit Begründung angepasst, nicht abgeschwächt): feste Stadtfamilie für Startplatz, Straßen und Tore der drei Städte; unmarkiertes Stadtgebäude → Innenraum statt Straße (§4.3 Zeile 4); Raum eines gewöhnlichen Gebäudes mit Raumstruktur → Innenraum statt Dungeon (Zeile 5); kein allgemeines Dungeon-Torbild (Bestand hat keins: Land draußen); keine Siedlungsgröße als Rückfall unter einem Innenraum.

**Prüfungen:** `npm run test:quick -- e11_atmosphere e5_background tests/ui/projection` → 43/43 grün (E5 9, T1 4, T2–T4 8, T8 4, T10 1, T11 8, Projektion/Lesegrenze 9).

**T10 (5.041 Nachrichten, 2.480 Ankünfte, gemessen in dieser Umgebung):** Auffrischung bei unverändertem Kopf Median 0,09 ms (mit dem gemeinsamen Projektionslesen 1,05 ms); neue Antwort angehängt 3,6 ms (plus 4,2 ms eigene Projektionsfaltung); Revision der letzten Antwort 4,1 ms; vollständige Rekonstruktion 2,0 s, im Host in 53 Zeitscheiben von höchstens 42 ms. Die Rekonstruktion wächst mit Ankünften × Zustandsgröße (eine Faltung mit Klon je Ankunft); reale Chats haben deutlich weniger Ankünfte je Nachricht (Archiv: 15 von 111).

**Befund außerhalb der IMM-Architektur (nicht geändert):** `placeTrade` (`settlement.js:124`, nur von E5/IMM gelesen) erkennt die Tätigkeit „innkeeper“ nicht als Gasthaus (Wortgrenze `\binn\b`); ein Gasthaus ohne Gasthauswort im Namen (z. B. „The Copper Kettle“ mit Wirtin) erhält deshalb Innenraumbild und Innenraumklang statt Taverne. `settlement.js` ist laut Fachplan nur gelesen; eine Anpassung der Wortliste wäre eine gesonderte Entscheidung.

## M3 – Situationsabhängige Musik- und Umgebungsauswahl

`src/ui/model/audio_select.js` (neu, rein): `musicCategory` (§6.2, Zeilen 2–13), `ambientCategory` (§6.5, Zeilen 2–12), `availableTracks` (nur von ST gelistete Dateien), `startTrack` (Kampf je Encounter-ID, Dungeonklang je Wurzel, sonst je Kampagne und Kategorie), `trackFile` (optionale OGG-Kopie vor dem Original, wenn abspielbar), `channelChoice`/`audioChoice` (Zeile 1: Sperre vor allem, auch vor Kampf; Handwahl bis zum Kategoriewechsel).

**Präzisierungen ohne Planänderung:** Ein überdachter Ort außerhalb von Siedlungen (Hütte, Kellerraum einer Mühle) hat in §6.2 keine eigene Zeile und erhält die Musik der umgebenden Wildnis (Zeile 13). Ein Gästezimmer gilt für Zeile 6 als Taverne, wenn ein Ort seiner Linie das Gewerbe `inn` trägt. Fluss oder Wasser (Zeile 9) wird je Ort fest gewählt (`mixedIndex`).

**O4-B umgesetzt:** Lagerfeuer nur als sichtbares Merkmal des Szenenorts mit Kopfnomen `campfire`/`fire`/`bonfire`, Status nicht `disabled`/`destroyed`/`gone`, ohne Wort für „aus“ (`cold`, `dead`, `extinguished` …), nur außerhalb von Siedlungen. Regen nur über einen lebenden Fakt `weather` des Szenenorts, höchstens 12 Spielstunden alt, mit eindeutigem Regenwort und ohne Verneinungs- oder Vergangenheitswort; nur draußen.

**Prüfungen:** `npm run test:quick -- e11_atmosphere_audio_select` → T5/T6 7/7 grün (alle Tabellenzeilen; laufender Kampf, bevorstehender Angriff, Kampf dieses Zugs, User21 Nachricht 37 Ein-Nachricht-Bosskampf → `boss` für Spieler- und Antwortnachricht, danach Rückkehr; besiegter Boss im laufenden Kampf → `combat`; Wächter `elite` → `combat`; Sperre schlägt Kampf; Kampf ändert die Umgebung nicht; Lagerfeuer/Regen nur mit aktuellem Beleg). T8 erfasst das neue Modul automatisch (Lesegrenze, Importgrenze, Anfragen).

## M4 – Audiowiedergabe, Überblendung, Konflikt- und Abbruchschutz

| Datei | Inhalt |
|---|---|
| `src/ui/view/audio_engine.js` (neu) | `createAtmosphere`/`installAtmosphere` (eine Instanz `globalThis.averethAtmosphere`), `assetFiles` (`POST /api/assets/get`), `loadPrefs`/`savePrefs` (`localStorage['avereth.atmosphere.v1']`) |
| `src/ui/model/media_check.js` (neu) | `mediaReport`/`mediaReportText` für „Mediendateien prüfen“ (rein) |
| `src/ui/model/media_catalog.js` | `pack_extra`: die zwei Kompatibilitätsnamen, die zum IST gehören (Zählung 97) |
| `index.js` | Atmosphären-Instanz, Asset-Liste bei Start, Chatwechsel und Prüfung; Dynamic-Audio-Erkennung über `extensionNames` (`/scripts/extensions.js`), `disabledExtensions` und `extension_settings.audio.enabled`; Situation und Audio im selben entprellten Lauf wie das Bild; zusätzlicher Auffrischpunkt nach der Buchung des Spielerzugs (§6.3); Einstellungsabschnitt „Atmosphäre (Musik und Umgebung)“ |

**Wiedergabe (§6.7):** je Kanal zwei `Audio`-Elemente (A/B) außerhalb des DOM; Pegel über Web Audio (Gain je Element und je Kanal, Kanal = (Wert/100)²), sobald die Seite eine Nutzeraktivierung hatte, sonst über `element.volume`; Überblendungen in 50-ms-Schritten (Musik 2,5 s, Umgebung 3 s, in den Kampf 2 s, Chatwechsel 1 s, Aus 0,5 s); eine neue Überblendung bricht die laufende ab und beginnt beim aktuellen Pegel. Titelende: Musik 2,5 s vor Schluss nächster Titel der Kategorie (ein Titel: derselbe neu), Umgebung 3 s vor Schluss dieselbe Datei auf dem anderen Element; unbekannte Länge und Umgebungsdateien kürzer als zwei Überblendungen schleifen selbst. Gleiche Kategorie → kein Neustart; Rückkehr nach dem Kampf zur gemerkten Stelle (nur im Speicher; verfällt bei Chatwechsel und Reload). Eine Kategorie, die schon lief, setzt mit ihrem nächsten Titel fort.

**GPT-IMM-03:** Jeder asynchrone Schritt (`play()`, Metadaten, Fehler, Ende, Überblendschritt, Titelende-Prüfung, Start nach Klick) trägt die Generation seines Kanals und das Element, für das er gemacht wurde (Besitzermarke). Chatwechsel, neue Auswahl, Sperre, Stumm, Dynamic Audio und Aus erhöhen die Generation; ein verspäteter Schritt tut dann nichts – er stoppt ein Element nur, wenn kein neuerer Schritt es übernommen hat. Beim Stoppen löst sich das auslaufende Element vom Kanal und endet mit seiner eigenen Ausblendung; der nächste Titel nimmt das freie Element. Aus: beide Kanäle 0,5 s ausblenden, danach alle Elemente geleert (`src` entfernt, `load()`), `AudioContext` geschlossen, keine Zeitgeber und Klickhörer mehr.

**GPT-IMM-04:** Dynamic Audio aktiv → beide eigenen Kanäle pausieren (Titel bleibt geladen) und ausstehende Starts entfallen; Prüfung beim Start, beim Chatwechsel, vor jedem eigenen Start und einmal je Sekunde, solange ein eigener Kanal spielt, lädt, auf Klick wartet oder wegen Dynamic Audio pausiert. Nach dem Abschalten von Dynamic Audio geht es mit der aktuellen Lage weiter (Sperre, Stumm, Autoplay beachtet). Avereth ändert weder dessen Einstellungen noch dessen Elemente. Eine absolute Nullüberlappung beim Umschalten ist damit nicht behauptet: die Übergangsgrenze ist bis zu einer Sekunde plus 0,5 s Ausblendung (im Host-Smoke gemessen, §11.2).

**Autoplay und Fehler:** `NotAllowedError` → Kanal „wartet“, einmaliger Hörer auf `pointerdown`/`keydown` (Capture) setzt `AudioContext` und Titel fort. Eine Datei, die nicht lädt oder spielt, wird für die Sitzung übersprungen: nächste Datei des Titels (OGG → Original), nächster Titel, sonst Stille mit Status „fehlt“. Angefordert werden nur von ST gelistete Dateien. Keine Ausnahme verlässt den Kern.

**Lage während des Lesens (§5.9, §6.8):** Solange die letzte Antwort erzählt oder ausgelesen wird (`extraction` `incomplete`/`pending`), bleiben Bild und Audio bei der bisherigen Lage; ein Chatwechsel oder Neuladen zeigt sofort den Stand.

**Prüfungen:** `npm run test:quick -- e11_atmosphere e5_background tests/ui/projection` → 62/62 grün; T7 (11 Tests) mit Attrappen für `Audio`, `AudioContext`, Zeitgeber, Dokument und Speicher, darunter schnelle Chat-/Auswahl-/Aus-/Stumm-/Sperrwechsel mit kontrolliert verzögerten `play()`-Ergebnissen. Gefunden und behoben während T7: die Ausblendung beim Stoppen prüfte die Kanalgeneration statt der Elementbesitzer, und ein Neustart nach dem Chatwechsel übernahm das auslaufende Element in eine 2,5-s-Überblendung statt der vorgesehenen 1 s.

## M5 – Audioleiste, Einstellungen und Bedienung

| Datei | Inhalt |
|---|---|
| `src/ui/view/atmosphere_bar.js` (neu) | `barModel`/`barHtml` (rein) und `mountAtmosphereBar` (ein delegierter Handler je Element, Fokus bleibt beim Neuzeichnen, kein Neuzeichnen unter einem gezogenen Regler) |
| `src/ui/view/hub.js` | eigenes Element `#avereth-atmosphere` direkt nach `#avereth-statusbar` (nicht darin: die Statusleiste wird bei jeder Auffrischung neu geschrieben); verschwindet mit der Box |
| `src/ui/view/audio_engine.js` | `autoChannel` (Automatik je Kanal, Kontextmenü der Sperre); Zustand nennt die verfügbaren Titel je Kanal |
| `style.css` | `.av-atmo*` mit den vorhandenen Tokens; Container-Abfragen der Box bei 620 px (eingeklappt: Symbol, gekürzter Titel, Stumm) und 460 px (nur ♫/≋ als Stummschalter und ▾; ausgeklappt ohne Untertitel) |
| `index.js` | Leiste eingebunden; Uhrzeitzeile aus `statusModel` wie die Statusleiste; Leiste nur bei aktiver V4-Kampagne und eingeschalteter Engine |

**Bedienung (§8.3):** Titel → Titelliste nach Kategorie, Auswahl spielt und sperrt; ⏭ → nächster Titel derselben Kategorie als Handwahl bis zum Kategoriewechsel (bei einem Titel oder Sperre deaktiviert, mit Grund); 🔒/🔓 → Sperre des laufenden Titels (Rechtsklick: Automatik dieses Kanals); 🔈/🔇 → Stumm (pausiert, setzt dort fort); Regler 0–100 % (Wert² als Pegel, lokal gespeichert); ↺ Automatik; ⏻ Atmosphäre aus (danach nur „♫ Atmosphäre aus – einschalten“); ▾/▴ ein-/ausklappen (lokal gespeichert). Zustandsanzeigen (§8.4): „▶ Atmosphäre starten“, „keine Datei gefunden – Einstellungen › Mediendateien prüfen“, „– Stille –“, „Dynamic Audio ist aktiv – Avereth-Atmosphäre pausiert“, Schloss bzw. Punkt hinter dem Titel.

**Abgrenzung §8.1:** Ist die Atmosphäre in den Einstellungen aus oder „Audioleiste anzeigen“ abgewählt, gibt es keine Leiste (HUD unverändert). Nur nach „⏻ Atmosphäre aus“ in der Leiste selbst bleibt bis zum nächsten Laden die Einschaltzeile stehen.

**Barrierefreiheit (§8.7):** `role="group"` je Kanal, Knöpfe mit `aria-label` und `aria-pressed`, Titelliste als `listbox`, Regler mit `aria-valuetext` („45 Prozent“), Fokusrahmen `--av-focus`, `aria-live="polite"` nur für Autoplay und fehlende Dateien.

**Prüfungen:** `npm run test:quick -- e3_hub r276_input r277_ui e11_atmosphere` → 67/67 grün; T9 6/6 (alle Zustände, `aria`, CSS 620/460 px, Einhängepunkt, Bedienung über eine Attrappen-DOM).

## M6 – Technische Abschlussprüfung und Dokumentation

**Werkzeug:** `tools/st_live/atmosphere_smoke.mjs` (Modus `atmosphere` in `isolated.mjs`, Haken in `run_c.mjs`); Symlinkschutz der Sandbox um `data/default-user/assets{,/bgm,/ambient}` erweitert. **Eigenreview-Korrektur:** der Installer entfernt eine selbst angelegte, aber nicht bestätigte Teilkopie sofort wieder (T11 ergänzt). **Doku:** [ATMOSPHAERE_MEDIEN.md](ATMOSPHAERE_MEDIEN.md), README, TESTS.md.

**Abschlussprüfung am Abschlussstand `9fce9429` (Fachplan §11.0):**

| Prüfung | Ergebnis |
|---|---|
| `npm run test:ui` (einmal) | 35 Dateien, 262 Tests, 0 Fehler |
| `node tools/st_live/isolated.mjs --mode atmosphere` | OK 50/50, 0 Seitenfehler, 0 fehlschlagende Medienanfragen (zwei vorherige Läufe brachen im Autoplay-Schritt an Werkzeugfehlern ab; Produktprüfungen dort grün; Produkt in allen Läufen identisch) |
| `npm run replay:check` (einmal) | Referenz `920d1d7b`: 2.235 Fälle, 0 abweichend |
| `npm run replay:modern` (einmal) | Referenz `920d1d7b`: 298 Fälle, 0 offen (Prompt-Fingerabdrücke aller Rollen unverändert) |
| T10 | Auffrischung Median 0,08 ms; Anhängen 4,3 ms; Revision 5,1 ms; Rekonstruktion 2,3 s in 60 Zeitscheiben ≤ 53 ms |

Nicht ausgeführt (§11.0): `npm test`, `test:replay`, `test:release`, historische Kampagnen, Modul-Smokes, Provider-Runs; `Install-AverethMedia.ps1` selbst (keine PowerShell). Offen: GPT-Diffreview, manuelle Prüfungen A1–A12. Abschlussbericht und Belege auf `main`: `recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md`, `recherche/abnahme_283/`.

## Restkorrektur nach dem unabhängigen GPT-Review (GPT-283-R1–R5, Befund §8.1)

Review: `recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md` auf `main` (`fae0d722`). Build bleibt `4.3.0-c.6.6.283`. Rot-/Grün-Proben: `tests/ui/e11_atmosphere_r283.test.js` (K1, K3) und `tests/ui/e11_atmosphere_install.test.js` (K2, Tests „R4 …“, „R5 …“); die Audio-Attrappe liegt in `tests/ui/atmosphere_rig.js` (auch für T7; neue Quelle setzt wie ein echtes Medienelement die Position auf 0).

**K1 – Audio-Lebenszyklus (`fd24d883`).** Gemeinsame Ursache von R1–R3: Medienereignisse hingen an der Steuerungsgeneration statt am geladenen Titel, Handwahl umging den gemeinsamen Auswahlweg, der Chatwechsel entwertete nur hörbare Kanäle.
- *R1:* `next()` setzt nur die Handwahl und geht über `sync`; `play()` prüft Stumm/Aus/Dynamic Audio **vor** jeder Medienanfrage (geschlossen: nichts lädt, die Auswahl wartet, der Zustand kommt aus `sync`/`stop`); ein Stopp verwirft einen laufenden Start und hält Titel/Datei des tatsächlich pausierten Elements. Nach dem Entstummen wird die gewählte Auswahl genau einmal gestartet.
- *R2:* Ende, Fehler und Metadaten werden einmal je Element gebunden und wirken über den Medienbeleg des Elements (`media`: Titel, Datei, Startstelle, erledigt), solange es das aktuelle oder startende Element des Kanals ist – auch nach Wiederaufnahme (Entstummen, Dynamic Audio aus). Ein entleertes Element hat keinen Beleg mehr; seine späten Ereignisse wirken nicht.
- *R3:* `forget()` beim Chat-/Kampagnenwechsel: hörbare Kanäle 1 s ausblenden und leeren, pausierte und ausstehende Elemente sofort leeren; Rückkehrmerker, Handwahl, Cursor und Kategorie verworfen; Lautstärke, Stumm, Aus und ausdrückliche Sperren bleiben.

**K2 – Installationsschutz (`510223bc`).**
- *R4:* Arbeitsdateien (OGG in Arbeit, Nachweis vor dem Ersetzen) mit eindeutigem Namen exklusiv angelegt (`wx`); nur eigene Arbeitsdateien und eine selbst gesetzte, nicht verbuchte OGG werden entfernt; die fertige OGG kommt per Hardlink (Fallback: exklusive Kopie) an ihren Platz und ersetzt nie eine inzwischen erschienene Datei; ffmpeg schreibt mit `-y` nur in die eigene Arbeitsdatei; Ersetzen prüft das Ziel unmittelbar vorher. Benutzer nur als echter Ordner direkt unter `data/`; `.` und `..` verweigert.
- *R5:* Rückgabewert 1 bei unvollständigen Pflichtdateien (Vorschau: Plan unvollständig; Installation und Prüfung: fehlend, abweichende Größe, keine gewöhnliche Datei, abweichend nicht ersetzt). Ein korrektes Ziel ohne Quelldatei ist vollständig; OGG-Kopien bleiben optional (im Bericht genannt, kein Fehlercode). Die Vorschau schreibt weiterhin nichts.

**K3 – kosmetische Gasthauserkennung (`e2f1db16`).** `innkeeperHere` im UI-Leser: eine lebende Person mit Tätigkeit `innkeeper`/`innkeep`/`tavernkeeper`/`tavernkeep` (ganzes Wort; lebender Fakt oder erster Deskriptor), die an genau diesem Ort ist (in der Szene dort oder dort geführt, solange sie nicht bei ihm ist), macht einen sonst unmarkierten Innenraum zur Taverne (Bild, Musik; ein Gästezimmer darin hört Tavernenmusik). Eine bestätigte andere Funktion (Gildenhalle, Gästezimmer, Bücherladen, Gewerbe, Tempel, Bibliothek, Hütte) geht vor. `placeTrade`, Händlersuche und Content-Wortlisten bleiben unverändert (Liste im Medienkatalog). Begründet angepasste Erwartungen: Copper Kettle in E5, T4 (Rotation jetzt im Pool `inn`) und T5.

**Prüfungen:** Rot am Ausgangsstand für R1, R2 (Stumm und Dynamic Audio), R3 (Stumm und Dynamic Audio), R4 (fremde Arbeitsdatei, Benutzer `.`), R5 und K3; Grün danach. `npm run test:quick -- e11_atmosphere e5_background` 73/73; `tests/ui/projection` und T8 13/13. Keine Node-Vollsuite, keine Replay-Vergleiche (keine Änderung außerhalb von `src/ui`, `tools/media` und Tests; mechanische Pfade seit `9fce9429` unverändert).

**Hostintegration:** isolierter Medien-Smoke `node tools/st_live/isolated.mjs --mode atmosphere` am Stand `e2f1db16`: OK 50/50, 0 Seitenfehler, 0 fehlschlagende Medienanfragen, kein Provideraufruf (Dynamic Audio: Pause nach 318 ms, Wiederaufnahme nach 308 ms; Autoplay vor dem Klick in Headless-Chromium `playing`). PowerShell-Einstieg und echte Medienwiedergabe weiterhin **nicht** ausgeführt (A1–A12 offen).

## R6/R7 nach dem GPT-Gegenreview der Restkorrektur

Review §6 in `recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md` auf `main` (`de889205`), geprüfter Stand `30186455`. Build bleibt `4.3.0-c.6.6.283`. Produktcommit `9c25d4ea`.

**R6 – gewählter Titel nach automatischem Wechsel.** *Ursache:* `syncChannel` setzte die gewählte Auswahl (`want`) bei jeder Auffrischung auf die Startauswahl der Kategorie, auch wenn der Kanal unverändert weiterlief. Nach einem Titelende, einer vorgezogenen Überblendung, einer Rückkehr nach dem Kampf oder einer Rotation beim Wiedereintritt nannten Leiste, Sperre und Weiterwahl danach einen anderen Titel als den gespielten. *Korrektur:* Die Auswahl ist der laufende bzw. pausierte Titel, solange der Kanal mit ihm weitergeht; sonst der Titel, den der nächste Start nimmt. Den berechnet `startOf` ohne Seiteneffekt: Kampfrückkehr, Rotation nach dem letzten Titel der Kategorie, Sperre, Handwahl. Diese Auswahl gilt auch bei Stumm und Dynamic Audio, wo sie wartet. Ablauf, Überblendung, Kampfrückkehr, Sperren und Generationsmarken sind unverändert; nur die Bestimmung von `want` ist neu. *Rot/Grün:* drei neue Fälle „R6 …“ in `tests/ui/e11_atmosphere_r283.test.js`, am Stand `30186455` alle rot (angezeigt Bard's Tale, gespielt Town Theme RPG), danach grün.

**R7 – veränderte eigene Pflichtdatei ohne Quelle.** *Ursache:* Ohne Quelldatei bewertete `checkTarget` eine Datei nur nach der Größe; nur `--check-only` verglich zusätzlich den SHA256 des Nachweises. *Korrektur:* `checkTarget` vergleicht eine eigene Pflichtdatei ohne Quelle mit dem SHA256 im Nachweis (Status `changed`). `requiredProblems` meldet sie als „vom Installer angelegt, seither verändert“, damit liefern Vorschau, Installation und Prüfung 1. Die Prüfung verwendet den dabei gelesenen Hash wieder. Nicht verbuchte Dateien und optionale OGG-Kopien behalten ihre bisherige Behandlung; die Datei bleibt unverändert, nichts wird ersetzt oder vereinnahmt. *Rot/Grün:* neuer Fall „R7 …“ in `tests/ui/e11_atmosphere_install.test.js`, am Stand `30186455` rot (Vorschau 0), danach grün.

**Prüfungen:**
- GPT-Gegenproben `recherche/abnahme_283/gpt_restpatch/probes.mjs`: am Stand `30186455` beide `pass: false` (reproduziert), am korrigierten Stand beide `pass: true`.
- `npm run test:quick -- e11_atmosphere_audio_engine e11_atmosphere_r283 e11_atmosphere_install`: 37/37 (T7 11, R283 12, Installer 14 einschließlich echter ffmpeg-Konvertierung).
- Keine weiteren Läufe: Zuständigkeit unverändert (`src/ui/view/audio_engine.js`, `tools/media/install_media.mjs`), keine Hostverdrahtung, keine Mechanik.
- Der Medien-Smoke 50/50 am Stand `e2f1db16` bleibt berichtete Evidenz.
- PowerShell und echte Medienwiedergabe sind nicht ausgeführt.
