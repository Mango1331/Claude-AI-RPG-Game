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
