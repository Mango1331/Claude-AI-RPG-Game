# Build .287 · User26: Gildenbrett, lokale Szenenkontinuität und Jagdsuche

Grundlage:
- Review `testrun_10b/user-20261207-020724-286/REVIEW.md`
- Claude-Gegenreview `CLAUDE_GEGENREVIEW.md`
- GPT-Gegenreview GPT-U26-01–07

Ausgangsstand ist `.286` plus Lorebook v0.15 = `d847e975`; die User26-Referenz ist `bcfd7a58`. Der Abnahmebericht mit allen Bewertungen liegt auf main: `recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md`.

Produktstand: **`0f3ef322`** (Engine `4.3.0-c.6.6.287`). Spätere Commits ändern nur Tests, Referenzen, Smoke-Skripte und Dokumentation.

| Commit | Inhalt |
|---|---|
| `6fe0d44a` | B: lokale Szenen- und Bewegungskontinuität (GPT-U26-05/07, V1) |
| `50f32731` | C: fortgesetzte Jagd trotz Suchsperre (GPT-U26-06), Panelrauschen (V4) |
| `4bd8a936` | A: Gildenbrett vor der Ankunft, ehrlicher Brettzustand, Wiederverwendung (QUEST-06, GPT-U26-01–04, V2, V3) |
| `0f3ef322` | D1: Version – **Produktstand** |
| `ceb8e3c3` | D2: Rebase der Replay-Referenzen auf `0f3ef322`, Listen leer |
| folgend | D3: ST-Smoke an die Brettankunft angepasst, Abschluss dieses Protokolls |

## A · Gildenbrett (QUEST-06, GPT-U26-01–04)

### A1 · Rechtzeitige Erzeugung

Gilt für jeden in diesem Zug gewährten Weg zu einer Gildenhalle, auf jedem Pfad: Freitext, HUD, `#go` oder Zielfortsetzung (`outcome.auth.gos`). Steht das Tagesbrett der Halle für seinen Rang noch nicht, erzeugt der Generator es nach den Befehlen und vor dem Erzähler (`runtime.js arrivalBoard`). Gebucht wird nur der Weltbestand (`guild.js postBoard`: Aushänge früherer Tage abhängen, `bookBoard`).

Was nicht geschieht:
- kein `board.shown`, kein Lesen, keine Annahme;
- die Jagdorte bleiben ihm unbekannt (ENT-351);
- kein zusätzlicher Aufruf bei einem stehenden Tagesbrett, in der schon erreichten Halle, für einen unaufgelösten Gildenkandidaten, für einen Rang ohne Brett, bei weiteren Gildenzügen;
- kein Aufruf, wenn das Zeitlimit des Zugs Mitternacht überschreiten kann (GPT-U26-04). Maßgeblich ist dann der Tag der Ankunft, und die Lesung an diesem Tag erzeugt das Brett einmal.

Ein gescheiterter Generator bucht `board.failed`. Swipe und Regenerate behalten den Zug, die Lesung fragt erneut. Alte Kampagnen ohne Planner-Autorität bleiben unverändert.

### Narrator-Kontext (GPT-U26-02)

`context.js boardState` nennt Zielgilde und tatsächlichen Brettzustand, auch vor der Ankunft:
- **Brett steht:** Zahl und allgemeine Arten der Aushänge (Jagd, Lieferung, Dungeonräumung, andere Arbeit) und wie viele davon ungelesen sind. Nie Titel, Auftraggeber, Ziel, Ort oder Belohnung.
- **Kein Brett oder gescheiterte Erzeugung:** „not confirmed by the engine“. Nie als leer, dünn, abgegrast oder geschlossen beschrieben, kein erfundener Aushang.
- **Weg über Mitternacht:** Der Ankunftstag ist unbestätigt; heutige Aushänge können bis dahin abgehängt sein.

Der Gildenzweig ist der der Zielhalle, nicht mehr der seines Standorts.

### READS (GPT-U26-03)

Bereits veröffentlichte Aushänge hängen schon. Lesen macht sie Alaric bekannt, es veröffentlicht sie nicht. Die Sätze „become canonical“ und „JUST become available“ entfallen.

### A2 · Habitatkopien

`normalizeListing` entfernt vor der Schemaprüfung:
- die Kopie des Jagdorts im Habitat (`place`, `where`);
- eine leere oder doppelte `species_id`.

Ein anderer Ort, eine andere Art oder ein anderes Feld wird weiter abgewiesen. U26 M11: Die erste Antwort ist gültig. User24 M11: Die eine Reparatur nennt jetzt die echten Fehler.

### A3 · Schlankere Anfrage (board-5.8)

Gezählte Jagden und Dungeonräumungen werden nicht mehr nach `task` und `desired_end_state` gefragt, die Engine schreibt beide aus den Zielen. Der variable Vertrag behält seine Felder.

| Messgröße | vorher | nachher |
|---|---|---|
| Anfrage U26 M11 (Zeichen) | 14.788 | 14.113 |
| Systemprompt variabel/gezählt (Zeichen) | 13.328/10.258 | 12.664/9.471 |
| Mehrbedarf variabler Slot (Tokens, T17 ≤ 800) | 768 | 798 |
| Antwort ohne die Felder | – | 23 % kürzer, dieselben Quests |

### A4 · Wiederverwendung (V2)

Der Brettdatensatz trägt Anfrage-Hash und Antworten. Nach einer Bearbeitung liest `generateBoard` sie erneut, wenn die Anfrage dieselbe ist. Eine geänderte Voraussetzung (Tag, Rang, Bestand) fragt den Generator. Swipe und Regenerate verwenden den gespeicherten Zug über den bestehenden Aufzeichnungspfad und fragen den Generator nicht. Es gibt keine neue Cachearchitektur.

## B · Lokale Szenenkontinuität (GPT-U26-05/07, V1)

- **B1:** `movement.js sceneRelation`. Der offene Ort um seinen Standort ist seine Szene, wenn keine Schwelle, kein Viertel, keine Siedlung und kein wahrer Dungeon dazwischen liegt. Das gilt nie nach einer unbestätigten Ankunft derselben Antwort.
- **B2:** Ein lokaler `reach` zu einem Zeichen seiner eigenen offenen Szene braucht kein `arrive` (`standsAtMark`).
- **B3 (extract-5.33):** „Search began at“ steht nur bei einer anderswo begonnenen Suche. „Arrive is still required.“ entfällt.

## C · Jagdsuche (GPT-U26-06, V4)

Die Suchsperre bleibt für statische Orte. Eine Suche nach lebenden Wesen geht am unveränderten Ort weiter, wenn seither Spielzeit vergangen ist (`pulse.js searchSought`, `searchGoesOn`); nie in einem echten Dungeon. Eine solche Wiederholung findet nur, was sie sucht. Das Panel zählt einen abgelehnten `changed`-Flag eines Zeichen-Threads nicht mehr; `#audit` behält ihn.

## Installation

- **Erweiterung:** normales Update (Engine `4.3.0-c.6.6.287`). Geändert sind nur Engine-Dateien unter `src/` sowie Version und Manifest.
- **Spielstände:** keine Migration. Alte Spielstände laden unverändert.
  - Ein vorhandener Brettdatensatz ohne Anfrage-Hash wird nach einer Bearbeitung einmal neu erzeugt, wie bisher.
  - Neue Brettdatensätze tragen ihre Antworten mit, etwa 5 KB je erzeugtem Brett.
- **Lorebook:** v0.15 unverändert. Medienpaket IMM unverändert.
- **ST-Profil:** keine Änderung.

## Abnahme

Einzelheiten, geänderte Testerwartungen und Zahlen stehen im Abnahmebericht auf main.

- **Rot/Grün:** A 11/12 rot an `50f32731`; B die fünf Zielfälle rot an `d847e975`; C 7/8 rot an `6fe0d44a`. Alle grün am Produktstand, Schutzfälle auf beiden Ständen grün. Neue Tests: `r287_board` (12), `r287_scene` (7), `r287_hunt` (8).
- **Replay gegen die Referenz `851cb84a`:**
  - Batch: 2.235 Fälle, 37 abweichend (25 exakter Fingerabdruck, nur READS-Text; 12 Regel `board.failed`, ohne Korpusantwort für den neuen Ankunftsaufruf), 0 offen.
  - Modern: 298 Fälle, 0 offen (126 Promptregel `extract`, 10 exakter Eintrag, 2 bekannte Fehlerfälle einzeln).
  - Danach Rebase beider Referenzen auf `0f3ef322` (`ceb8e3c3`).
- **`npm run test:release` an `ceb8e3c3`** (Produkt `0f3ef322`):
  - core, ui, replay, host **4211/4211** (410 Dateien);
  - `replay:check` 2.235 Fälle, 0 abweichend; `replay:modern` 298 Fälle, 0 offen; unvollständige physische Pfade unverändert die sechs der Referenz;
  - Exit 0.
- **ST isoliert** (`npm run smoke:st:isolated`, SillyTavern 1.19.1, Mockprovider, Sandbox):
  - Der erste Lauf scheiterte (0/0, „no reply“ beim Weg zu den Katakomben). Halbierung: `d847e975` und `50f32731` grün 70/70, Ursache Paket A.
  - Der Mock beantwortete den neuen Brettaufruf bei der HUD-Ankunft in der Halle mit seinem allgemeinen Brett, weil die skriptierte Brettantwort (Katakomben) erst bei der Lesung hinterlegt war. Die Lesung fragte nicht mehr, die Katakomben blieben unbekannt, der Weg dorthin war ungültig.
  - Korrektur nur im Skript `tools/st_live/campaign_base_smoke.mjs`: Die Brettantwort gehört zum Ankunftszug, wie in `tests/v4/campaign_current.test.js`. Zwei neue Prüfungen: genau ein Brettaufruf bei der Ankunft (`board, narrator, extract`), keiner bei der Lesung (`plan, narrator, extract`).
  - Danach **OK 72/72**, 0 Seitenfehler; darin Reload, Fortsetzung, Swipe, Regenerate, Edit und gespeicherte Revisionen.
- **Nicht ausgeführt:**
  - `test:tools`, `test:legacy`, Reise-Smoke `travel271`;
  - die gezielten historischen ST-Modi mit Brettlesung (`board159`, `qol160`, `campaign277/278`, `ops273`). Ihre Skripte hinterlegen die Brettantwort ebenfalls bei der Lesung und brauchen bei einem Lauf nach einem Weg zur Halle dieselbe Verschiebung;
  - natürliche Modellläufe.
