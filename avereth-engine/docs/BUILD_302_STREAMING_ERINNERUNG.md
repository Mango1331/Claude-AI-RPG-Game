# Build .302 · Narrator-Streaming und Erinnerungsfilter

Engine `4.3.0-c.6.6.302` auf `experiment/211-openrouter-helper-single-runner`, aufbauend auf .301 (`c5ba68ec`).
Übernommen aus dem abgeschlossenen Forschungsauftrag „Kontext- und Modellarchitektur“
([Bericht 07](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md)).
Nur diese zwei Änderungen; alles andere ist .301.

## Inhalt

1. **Erinnerungsfilter (`src/context.js`, `wayCommandEpisode`).**
   - **Was gefiltert wird:** Beim Abruf der Langzeiterinnerung für den Erzähler (`RELEVANT`) fallen Episoden weg, deren Spielerworte nur ein Wegbefehl zu einem bekannten Ort sind, z. B. „I head for Mitre and Key.“ oder „I continue on my way.“.
   - **Warum:** Solche Zeilen belegten in den II-B-Aufzeichnungen oft einen der drei Episodenplätze, und frühere Spielerworte mit Inhalt fielen dafür heraus.
   - **Was bleibt:** Wegsätze mit Inhalt bleiben Episoden („I head for Mitre and Key to find Volker.“).
   - **Geltungsbereich:** Nur Runtime V4, nur beim Abruf. Gespeicherte Erinnerungen, Ereignisse und Weltzustand sind unverändert. Keine Schutzregel und kein Vertrag ist geändert.
   - **Messung:** an 91 Erzählerblöcken auf .300: 84 Wegbefehl-Zeilen weniger, 38 Episoden mit echten Spielerworten mehr; andere Abschnitte unverändert.
2. **Narrator-Streaming.** Die drei mitgelieferten Presets (`Avereth Narrator`, `Avereth Narrator V4`,
   `Avereth Narrator V4 - Card before Lore`) haben `stream_openai: true`.
   - Planner, Extractor, Brett, Schmiede und Gruppenentscheidung streamen nicht: Ihre Anfrage setzt `stream: false`, der Rückweg über `generateRaw` ist in SillyTavern eine nicht streamende „quiet“-Anfrage.
   - Die Engine-Seite des Streamings (`src/v4/narrator_stream.js`, Sendesperre bis zur Extraktion, Hinweis bei Abbruch) ist seit den .2xx-Ständen vorhanden.

**Nicht übernommen:** Rollenmodelle und ihre Experteneinstellungen, Änderungen an Modellverträgen oder an der
Reasoning-Konfiguration, weitere Kontextexperimente. GLM-5.3-Flash mit Reasoning `low` bleibt für alle Rollen Standard.
Erzählerkarte (Vertragsrevision .295), Lorebook, Planner und Extractor sind gegenüber .301 unverändert.

## Prüfung

Gezielt, ohne vollständige Testsuite und ohne Modellaufrufe:
- **Neue Tests:** `tests/v4/memory_way_commands.test.js` (Erkennung, Gegenbeispiele, Abruf an der aufgezeichneten V4-Kampagne `live_1018_weald` ohne Änderung des Gespeicherten) und `tests/v4/narrator_stream_presets.test.js` (alle Presets streamen, strukturierte Aufrufe nicht).
- **Betroffene Kontexttests:** `retrieval_p1`, `npc_e3_compact`, `runtime_v3` sowie die Tests mit Wegbefehlen als Eingabe (`stage_routes`, `user30_*`, `report`).
- **Streaming-Schutztests:** `narrator_stream`, `e11_atmosphere_purity`, `planner_c2`, `narrator_ab`, `b1_current_rules`.
- **Ergebnis:** alle grün bis auf zwei Fälle in `patch5.test.js` (Reisetag, Wegziehung). Sie schlagen auf dem reinen .301 identisch fehl und gehören zu dessen bekannten Reise-Replay-Fehlschlägen.

## SillyTavern-Einstellungen für den nächsten persönlichen Test

Einrichtung wie bei .301, mit diesen Punkten:

1. **Erweiterung:** den Ordner `avereth-engine/` vollständig ersetzen (`manifest.json` nennt
   `4.3.0-c.6.6.302`).
2. **Preset:** `presets/Avereth Narrator V4.json` neu importieren und aktivieren (die alte Fassung ersetzen). In den
   Antwort-Einstellungen (AI Response Configuration) muss **„Streaming“** angehakt sein; das neue Preset bringt es mit.
3. **Verbindung (API Connections):** Chat Completion, Quelle **Custom (OpenAI-compatible)**, Featherless-Endpunkt wie
   bisher, Modell `zai-org/GLM-5.3-Flash`, API-Schlüssel nur im SillyTavern-Feld.
4. **Include Body Parameters** der Verbindung: genau eine Zeile `reasoning_effort: low` – einfaches YAML, keine
   JSON-Klammern, kein Schlüssel doppelt (sonst verwirft SillyTavern still alle Angaben und GLM rechnet mit maximalem
   Reasoning). Nicht `high`, nicht `medium`, nicht leer.
5. **Karte und Lorebook:** unverändert (Description = `content/narrator/Avereth_Narrator_Contract_v4.txt`, Lorebook
   `Avereth_World_Lore_v0.15.json` als Character Lore).
6. **Avereth-Einstellungen:** unverändert lassen.

**Worauf achten (normales Spiel, keine Messreihen):**
- Der Erzähltext läuft sichtbar ein; das erste Wort kommt deutlich früher als bisher (Hochrechnung ≈ 4–6 s ohne
  Planner, ≈ 10–12 s mit Planner statt ≈ 26 s). Mit „Show thoughts“ ist zuerst der kurze Denkblock zu sehen.
- Buchungen und HUD erscheinen wie bisher erst nach der Extraktion; Senden ist bis dahin gesperrt.
- Einmal während des Streams „Stop“ drücken: erwartet wird der Hinweis „Erzählung unvollständig – per Swipe oder
  Regenerate neu erzählen“, kein halber Zug in der Welt; ein Swipe erzählt neu.
- Bei ungewöhnlich langen Wartezeiten mit sehr langem Denkblock zuerst Punkt 4 prüfen.
