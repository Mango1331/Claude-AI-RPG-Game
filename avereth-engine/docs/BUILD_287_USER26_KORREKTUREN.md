# Build .287 · User26: Gildenbrett, lokale Szenenkontinuität und Jagdsuche

Grundlage:
- Review `testrun_10b/user-20261207-020724-286/REVIEW.md`
- Claude-Gegenreview `CLAUDE_GEGENREVIEW.md`
- GPT-Gegenreview GPT-U26-01–07
- GPT-Restreview GPT-287-01–04 (Abschnitt „GPT-287“)

Ausgangsstand ist `.286` plus Lorebook v0.15 = `d847e975`; die User26-Referenz ist `bcfd7a58`. Der Abnahmebericht mit allen Bewertungen liegt auf main: `recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md`.

Produktstand: **`b4abc8ab`** (Engine `4.3.0-c.6.6.287` mit den GPT-Restkorrekturen; erster Produktstand `0f3ef322`). Spätere Commits ändern nur Tests, Referenzen, Smoke-Skripte und Dokumentation.

| Commit | Inhalt |
|---|---|
| `6fe0d44a` | B: lokale Szenen- und Bewegungskontinuität (GPT-U26-05/07, V1) |
| `50f32731` | C: fortgesetzte Jagd trotz Suchsperre (GPT-U26-06), Panelrauschen (V4) |
| `4bd8a936` | A: Gildenbrett vor der Ankunft, ehrlicher Brettzustand, Wiederverwendung (QUEST-06, GPT-U26-01–04, V2, V3) |
| `0f3ef322` | D1: Version – **Produktstand** |
| `ceb8e3c3` | D2: Rebase der Replay-Referenzen auf `0f3ef322`, Listen leer |
| `fc7a5c4d` | D3: ST-Smoke an die Brettankunft angepasst, Abschluss dieses Protokolls |
| `b4abc8ab` | GPT-287-01–04: Brett bei jeder regulären Ankunft, Jagdsuche mit eigener Zeit und einheitlicher Semantik, User26-Kette – **Produktstand** |
| folgend | GPT-287 Abnahme: Rebase der Replay-Referenzen auf `b4abc8ab`, Listen leer; dieses Protokoll |

## A · Gildenbrett (QUEST-06, GPT-U26-01–04)

### A1 · Rechtzeitige Erzeugung

Gilt für jeden in diesem Zug gewährten Weg zu einer Gildenhalle, auf jedem Pfad: Freitext, HUD, `#go` oder Zielfortsetzung (`outcome.auth.gos`). Steht das Tagesbrett der Halle für seinen Rang noch nicht, erzeugt der Generator es nach den Befehlen und vor dem Erzähler (`runtime.js arrivalBoard`). Gebucht wird nur der Weltbestand (`guild.js postBoard`: Aushänge früherer Tage abhängen, `bookBoard`). Wo der Ankunftstag vor der Erzählung nicht feststeht, entsteht das Brett vor der nächsten Erzählung in der Halle (GPT-287-01, unten).

Was nicht geschieht:
- kein `board.shown`, kein Lesen, keine Annahme;
- die Jagdorte bleiben ihm unbekannt (ENT-351);
- kein zusätzlicher Aufruf bei einem stehenden Tagesbrett, für einen unaufgelösten Gildenkandidaten, für einen Rang ohne Brett, bei weiteren Gildenzügen desselben Tages;
- kein Aufruf auf dem Weg, wenn das Zeitlimit des Zugs Mitternacht überschreiten kann (GPT-U26-04). Maßgeblich ist dann der Tag der bestätigten Ankunft: Seit GPT-287-01 entsteht das Brett dieses Tages vor der nächsten Erzählung in der Halle, ohne Lesung (bis `fc7a5c4d`: erst mit der Lesung).

Ein gescheiterter Generator bucht `board.failed`. Swipe und Regenerate behalten den Zug, die Lesung fragt erneut. Der eigene Versuch der Engine geschieht höchstens einmal je Halle, Rang und Tag (GPT-287-01, `guild.tried`). Alte Kampagnen ohne Planner-Autorität bleiben unverändert.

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

## GPT-287 · Restkorrekturen (GPT-287-01–04)

Grundlage ist der GPT-Restreview zu `fc7a5c4d`. Bearbeitet wurden nur die vier Restpunkte, ohne neue Reise-, Hintergrund-, Quest-, Kampf- oder Wirtschaftsarchitektur.

### GPT-287-01 · Gildenbrett bei jeder regulären Ankunft

- **Ziel und Tag stehen fest** (Weg zur Halle, Zeitlimit des Zugs überschreitet Mitternacht nicht): unverändert vor der Ankunftserzählung (A1).
- **Sonst entscheidet die bestätigte Ankunft.** `arrivalBoard` gilt auch für die Halle, in der er bei diesem Zug steht, wenn der Zug ihn nicht hinausführt: Das Tagesbrett entsteht vor der Erzählung dieses Zugs (`standing` im Brettdatensatz). Das gilt nach einer Ankunft über Mitternacht, für eine Halle, die erst bei der Ankunft feststand, etwa die einer anderen Siedlung, und für einen Tag, der in der Halle wechselt. Lesen ist dafür nicht nötig, gezeigt wird nichts, und es entsteht kein Wissen und keine Annahme.
- **„Zur Gilde reisen und das Brett lesen“ über Mitternacht:** `boardFor` sagt das Zeitlimit des Wegs voraus (die Kappen seines GO-Handlers) und fragt bei möglichem Tageswechsel keinen Generator. `board.read` antwortet „NOT CONFIRMED“: keine Aushänge des Abreisetags, kein leeres Brett. Die Lesung in der Halle zeigt das Brett des Ankunftstags. Aushänge des Vortags werden abgehängt wie bisher.
- **Kein Wiederholungsaufruf:** Ein eigener Versuch der Engine, der scheitert, bucht `board.failed` mit `arrival` und `day`. Der Fold merkt ihn in `state.guild.tried` (Halle und Rang → Tag); bis zum nächsten Tag fragt die Engine nicht von sich aus erneut. Die Lesung fragt erneut, Swipe und Regenerate behalten den Zug.
- Kein Aufruf für eine Halle, die er in diesem Zug verlässt, für einen unaufgelösten Kandidaten, für einen Rang ohne Brett und bei stehendem Tagesbrett.

### GPT-287-02 · Jagdsuche mit eigener Zeit

Eine ausgeführte Jagdsuche (Erfolg oder Misserfolg; `features.js` Suchgedächtnis dieses Zugs, `pulse.js huntSearch`) kostet Spielzeit, auch wenn der Extraktor keine Minuten meldet. `world.js applyWorld` bucht dann das bestehende Mindestmaß nebensächlicher Handlungen (`engine_clock.go_min_same_settlement`, 15 Minuten), begrenzt durch das Zeitlimit des Zugs (`time.advanced`, `why: 'search'`).

- Nichts zusätzlich, wenn nach der Suche schon Zeit vergangen ist (etwa die eigenen Minuten der Antwort).
- Keine Zeit und kein Fund für eine nicht ausgeführte Suche: abgelehnt, „SEARCHED ALREADY“, für eine ausgebliebene Ankunft zurückgehalten.
- Dieselbe Suche zweimal in einer Nachricht ergibt einen Wurf. Die zweite ist „SEARCHED ALREADY“, also kein Freiwurf.
- Die Folgesuche geht danach regulär weiter (`searchGoesOn`), ohne Wartezug und ohne Umformulierung. PULSE, Zeitlimits, D2 und der Schutz statischer Orte bleiben unverändert.

### GPT-287-03 · Einheitliche Semantik der Jagdsuche

Eine Jagdsuche ist es ab dem ersten Versuch (`huntSearch`: eine Population oder ein Vertragsziel, das ihre Worte nennen, nie in einem echten Dungeon).

- Bei Erfolg findet sie die gesuchten Wesen, aber kein verborgenes Merkmal, keine Falle, keinen verborgenen Weg und kein Questobjekt, das sie nicht nennt.
- Eine kombinierte Suche („die Grabenschlangen und die alte Schlinge“) findet, was ihre übrigen Worte nennen (`pulse.js besidesSought`: die Fokuswörter ohne die gesuchte Art nach der bestehenden Artlesung der Engine; `features.js searchFinds` mit `only`).
- Statische Suchen, natürliche Wahrnehmung und Weltereignisse bleiben unverändert.
- Es gibt keine neue Wortliste und keinen zusätzlichen Modellaufruf.

### GPT-287-04 · Durchgehende User26-Kette

`tests/v4/r287_user26_chain.test.js` spielt User26 auf einem eigenen Zustand durch, ohne Rückgriff auf archivierte Zwischenzustände:

1. Start vor M17.
2. Erste Suche mit der originalen ersten Extraktorantwort: keine Reparatur, kein neuer Ort.
3. Erster Kampf mit den originalen HUD-Angriffen M19/M21.
4. Zweite Suche M23/M24 im Original.
5. Zweiter Kampf, skriptiert.
6. Dritte Suche, skriptiert: Sie bekommt ohne gemeldete Minuten das Mindestmaß und geht weiter.
7. Dritter Kampf.
8. Zählung 3/3, Speichern und Neuladen, Rückweg und Abgabe am Schalter: einmal bezahlt, kein Brettaufruf.

Die Kennzeichnung ORIGINAL, REUSED oder SCRIPTED steht je Schritt im Test.

## Installation

- **Erweiterung:** normales Update (Engine `4.3.0-c.6.6.287`). Geändert sind nur Engine-Dateien unter `src/` sowie Version und Manifest.
- **Spielstände:** keine Migration. Alte Spielstände laden unverändert.
  - Ein vorhandener Brettdatensatz ohne Anfrage-Hash wird nach einer Bearbeitung einmal neu erzeugt, wie bisher.
  - Neue Brettdatensätze tragen ihre Antworten mit, etwa 5 KB je erzeugtem Brett.
  - GPT-287: Das optionale Feld `guild.tried` entsteht erst mit einem gescheiterten eigenen Brettversuch der Engine. Ohne das Feld verhält sich ein Spielstand wie vorher.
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

### Abnahme GPT-287 (Produkt `b4abc8ab`)

- **Rot/Grün:** 10 Zieltests rot an `fc7a5c4d`, alle grün an `b4abc8ab`:
  - GPT-287-01: 5 in `r287_board`;
  - GPT-287-02: 2 in `r287_hunt` (Mindestzeit, Speichern und Revision);
  - GPT-287-03: 2 (`r287_hunt` Durchlass, `r281_contract_v2` Siegel);
  - GPT-287-04: die Kette.

  Die Schutzfälle sind auf beiden Ständen grün, darunter „keine Minuten für eine nicht ausgeführte Suche“, die statische Suchsperre und die Jagd, die nur findet, was sie sucht. Tests jetzt: `r287_board` 17, `r287_hunt` 10, `r287_user26_chain` 1, `r281_contract_v2` +1.
- **`npm test` (core, ui, replay; 410 Dateien, 4.212 Tests):** 4.206 grün und 6 rot. Alle 6 in `tests/replay/movement_chain.test.js`: Der User22-Präfix (vor .287) steht in der Ashbridge-Halle ohne Tagesbrett, und jetzt kommt der beabsichtigte eine Brettaufruf hinzu. Angepasst ist nur die erwartete Aufrufliste (`HALL_CALL`, bei Ruleset 1 unverändert). Danach `movement_chain` 126/126 und `replay.test.js` 10/10.
- **Replay gegen `0f3ef322`:**
  - Batch: 2.235 Fälle, 55 abweichend, alle mit exaktem Fingerabdruck und Begründung, 0 offen.
    - 54 Fälle tragen ein `board.failed` mehr (12 davon Ankunftszüge, deren `board.failed` nun `arrival`/`day` trägt). Es wird in `guild.tried` gefaltet, Ursache ist die fehlende Korpusantwort. Jeder Fall ist am Ereignisstrom geprüft: sonst gleich.
    - 1 Fall ist semantisch: `b18-rogue#243`, GPT-287-03.
  - Modern: 298 Fälle, 5 mit exaktem Eintrag (`sage-248#97–#109`, Hallenzüge an neuen Tagen), 0 offen.
  - Danach Rebase beider Referenzen auf `b4abc8ab`, Listen leer. Die Listen mit Begründungen liegen an `b4abc8ab`.
- **Nach dem Rebase:** `replay:check` 2.235 Fälle, 0 abweichend. `replay:modern` 298 Fälle, 0 offen.
- **ST isoliert** am Produktstand (`npm run smoke:st:isolated`, SillyTavern 1.19.1, Mockprovider, Sandbox): **OK 72/72**, 0 Seitenfehler.
  - Im ganzen Lauf gibt es genau einen Brettaufruf, bei der Ankunft. Die Hallenzüge danach und die Lesung fragen nicht erneut.
  - Darin enthalten sind Reload, Fortsetzung, Swipe, Regenerate, Edit und gespeicherte Revisionen.
  - Das Smoke-Skript ist unverändert.
- **Nicht ausgeführt:**
  - erneute Release-Vollprüfung (`test:release`), `test:tools`, `test:legacy`;
  - natürliche Modellläufe.
