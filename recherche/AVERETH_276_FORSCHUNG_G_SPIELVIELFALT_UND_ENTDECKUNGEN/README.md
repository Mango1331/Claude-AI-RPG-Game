# Forschung G – Belegordner: Spielvielfalt, Entdeckungen und langfristige Motivation

[Hauptbericht](../AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschungsindex](../README.md) · [Register](../../ideenregister/REGISTER.md)

**Status:** Forschung auf fester Basis .276 (`d2a4ba58`), ergänzend .277 geprüft. Keine Produktänderung, keine Kanon- oder Registeränderung, keine Providerrequests. Registerzuordnungen nur als Vorschlag.

| Datei | Inhalt |
|---|---|
| [01_IST_ZUSTAND_CODEBELEGE.md](01_IST_ZUSTAND_CODEBELEGE.md) | Verifizierter Engine-Stand .276/.277 für Funde, Beute, Dungeons, Händler, Lehrer, Unikate, Populationen, Orte |
| [02_NATUERLICHE_BELEGE.md](02_NATUERLICHE_BELEGE.md) | Spielerwortlaute User01–User21 (Themen 1–9) und eigener Fundzensus G01 |
| [03_EXTERNE_RECHERCHE.md](03_EXTERNE_RECHERCHE.md) | Konzepte aus RPGs, Sandbox, Progression-Fantasy, LitRPG und Pen-&-Paper mit kritischer Einordnung |
| [04_BEISPIELE.md](04_BEISPIELE.md) | Konkrete Spielbeispiele der empfohlenen Richtungen |
| [05_REGISTERVORSCHLAG.md](05_REGISTERVORSCHLAG.md) | Vorschlag zur Zuordnung aller Ideen zum Register (nicht angewendet; in Wegwerfkopie mit `register.py` geprüft) |
| [`register_vorschlag.json`](register_vorschlag.json) · [`register_vorschlag_anwenden.py`](register_vorschlag_anwenden.py) | Vorschlagsdaten und Anwendungsskript (nur nach Nutzerentscheidung) |
| `skripte/` | Reproduzierbare Offline-Prototypen G01–G07 |
| `ausgaben/` | Ausgaben der Prototypen (JSON) |

## Reproduktion

Aus der Repository-Wurzel, mit einem festen .276-Checkout (z. B. `git worktree add --detach /tmp/w276 d2a4ba580d5c4f5113994746bf5f48b801e61443`):

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/skripte/g01_fundzensus.py > recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g01_fundzensus.json
```

```bash
cd recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN && for s in g02_seltenheitsmodelle g03_kalender_wanderhaendler g04_dungeon_zyklusmerkmale g05_materialfluss g06_unikat_caps g07_tokenkosten; do AVERETH_276=/tmp/w276 node skripte/$s.mjs > ausgaben/$s.json; done
```

Alle Prototypen sind deterministisch (Hashes der Engine, Modulo-Lesart wie PULSE) und wurden zweimal mit byteidentischer Ausgabe ausgeführt (Hauptbericht §9). Sie lesen Produktfunktionen und Inhalte (`establishEvents`, `effectErrors`, `passiveTotals`, `estimateTokens`, `content/*.json`) unverändert; alle neuen Regeln darin sind Prototypannahmen, keine Produktwerte.

| Prototyp | Frage | Produktcode genutzt |
|---|---|---|
| G01 Fundzensus | Was erlebten Spieler tatsächlich an Funden, Beute, Orten, Besonderem? | Eventexporte (Originale) |
| G02 Seltenheitsmodelle | Wie selten ist „selten“, wie farmbar sind Modelle? | `hash32` |
| G03 Kalender/Wanderhändler | Sichtbarkeit begrenzter Kalender, Händler ohne Simulation | `hash32`, `estimateTokens` |
| G04 Dungeon-Zyklusmerkmale | Abwechslung und Mehrwert seltener Zyklusmerkmale | `establishEvents`, Bossloot-Tabellen |
| G05 Materialfluss | Materialwert je Räumung/Jagd, Anfertigungsmodell | `establishEvents`, Beutetabellen |
| G06 Unikate unter Caps | Eigenart einzigartiger Stücke ohne parallele Bonusengine | `effectErrors`, `passiveTotals` |
| G07 Tokenkosten | Kosten möglicher neuer Kontextzeilen | `estimateTokens` |
