# User23 – umgesetzte Korrekturen R1 und S14

02.12.2026 · Claude · Produkt [`63c3aaf9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/63c3aaf922f03638149156bcb95edd6a9f4bd0f6) auf `experiment/211-openrouter-helper-single-runner`, Basis `8e94fc35`. Auftrag nach [GPT-Runreview](REVIEW.md), [Claude-Gegenreview](CODEX_GEGENREVIEW.md) und GPT-Abgleich §7 ebenda. [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/63c3aaf922f03638149156bcb95edd6a9f4bd0f6/avereth-engine/docs/BUILD_283_USER23_KORREKTUREN.md). Originale und Reviews dieses Ordners sind unverändert. Keine Version, keine Providerrequests, keine Spielfreigabe.

## Umgesetzt

**R1 – READY eines Vertrags v2 aus dem formalen Zielstand.** Systemzeile, Erzählgedächtnis und Erzählerkorrektur lesen jetzt denselben Stand wie Siegel, Aufträge-Tab und Abgabe (`goalState`):
- **Abweisung mit Korrektur:** Eine Story-Fertigmeldung oder ein „…: done“ zu einem formal offenen Baustein wird nach den Ankünften der Antwort abgewiesen (`quest_goal`). Der Erzähler erhält „NOT READY for turn-in yet: <formaler Grund>“.
- **Meldung über das Siegel:** READY wird gemeldet, sobald das Siegel READY zeigt. Das gilt auch ohne Story-Meldung und erneut nach OPEN AGAIN.
- **Gedächtnis:** „Outcome achieved“ erscheint im Questgedächtnis nur, solange das Ziel erfüllt ist.
- **Unverändert:** übriger Fortschritt, Verträge v1 und ihre erlaubten Alternativen, Voll- und Teilstufen, Abgabe.
- **`journeyReady` geprüft:** Ein Vertrag v2 ist nie Begleit- oder Lieferarbeit, daher keine Änderung.

**S14 – Startbrett ohne vermeidbare Reparaturanfrage.** Scheitert die erste Antwort eines Startbretts allein an der Einstiegsanforderung und macht die vorhandene Einstiegsjagd der Engine das Brett unter allen Prüfungen gültig, wird sie sofort genommen. Jede andere Ablehnung behält Reparatur bzw. Fehlerpfad, spätere Bretter bleiben unverändert.

## Selbst ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `r283_user23` (6 Tests, Fixture aus den Originalen M11/M16/M22 und den zwei Brettantworten) | grün; auf `8e94fc35` 4/6 rot |
| M16 original | kein READY, keine `quest.ready`, Korrektur an den Erzähler, keine „Outcome achieved“-/„done“-Notiz; Ankunft bei den Parzellen bleibt |
| M22 original / ohne Story-`quest.ready` | je genau eine READY-Zeile (mit Story-Wortlaut / „its goal is met (the engine's check)“); auf `8e94fc35` ohne Story-Meldung keine |
| RECOVER: READY → offen → READY | READY je einmal; Story-READY im offenen Zustand abgewiesen; Gedächtnis folgt dem Ziel |
| Schutz Fortschritt | freier Fortschritt und `open` bleiben; `done` bei erfülltem Ziel nicht abgewiesen |
| Brett M11 erste Originalantwort | 1 Generatoraufruf, Einstiegsjagd der Engine; auf `8e94fc35` 2 Aufrufe |
| Brett-Schutz | zusätzliche andere Ablehnung bzw. mit Engine-Jagd weiterhin zu kurzes Brett: 2 Aufrufe (Reparatur) |
| `fix159_board` | an das beauftragte Startbrettverhalten angepasst; Slot-Reparatur auf späterem Brett und K3-Pfad nach dem letzten Versuch erhalten |
| `npm run test:core` | 355 Dateien, 3660/3660 |
| `npm run test:replay` | OK, keine neue Abweichung |

## Grenzen und offen

- Die Sammelansicht `#quests` zeigt weiterhin die letzte Questnotiz. Nach erneutem Offen kann dort eine frühere „Outcome achieved“-Notiz stehen (kein Erzähler- oder Systempfad).
- Gespeicherte Stände älterer Läufe werden nicht migriert.
- Die rund 54 s Ersparnis beim ersten Brett sind eine rechnerische Gegenannahme aus User23, keine neue Laufzeitmessung. Erzähler und Extraktion bleiben unverändert lang. Die Eingabe bleibt während des Weltabgleichs gesperrt, wie beauftragt.
- Nicht ausgeführt: ST- oder Browserlauf (kein Hostbezug), natürliche Spielabnahme.
- Nächste Schritte:
  - begrenzter unabhängiger GPT-Gegenreview dieses Diffs;
  - danach Replay-`--rebase` am Abschlussstand;
  - Installationsreferenz erst danach.
- Übrige Befunde bleiben Beobachtung oder getrennte Komfortwünsche (Reise-HUD-Kennzeichnung, Klang, Transparenz, QUEST-06).
