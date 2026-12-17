# Begleitmaterial: Avereth UI-/UX-Designforschung II (Claude)

Hauptbericht: [`../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md`](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md)

> Forschungsmaterial, **nicht freigegeben**. Nichts hier ändert Produkt, Kanon, Register oder frühere Entscheidungen.
>
> **Zwischenstand:** Die letzte Prüfrunde ist erst zum Teil eingearbeitet. Offene Punkte und Fortsetzung: [`ARBEITSSTAND_FORTSETZUNG.md`](ARBEITSSTAND_FORTSETZUNG.md); Bausteine des Berichts und Rohbefunde in `arbeitsstand/`.

## Prototypen ausprobieren

**`prototypen/index.html` per Doppelklick öffnen.** Kein Server, keine Installation, kein Netz, kein Modellaufruf. Getestet mit Chromium.

- **Spielfläche:** Abenteurer-Rahmen mit lebendiger Bühne, 14 echte Spielstände. Enthalten sind Kampf, Handel, Atlas, Bücher, Rast und Aufstieg. Über ⚙ lassen sich die Varianten umschalten.
- **Charaktererstellung** über den echten Erstellungsablauf der Engine.
- Kennzeichen in der Oberfläche: **grün = Engine** (echt berechnet), **gestrichelt = Prototypzug** (nicht gebucht), **blau = Fixture** (Engine-Testdaten), **Demo** (Platzhalterbilder und Platzhalterlage).
- Auf der Startseite steht, wo die Prototypen bewusst von geltenden Entscheidungen abweichen (D1, F3/ENT-310, ENT-40, Tastenkürzel).

## Inhalt

| Pfad | Inhalt |
|---|---|
| `prototypen/` | bedienbare Prototypen; `engine/` enthält die unveränderte Engine .289 als Skript und die aufgezeichneten Spielverläufe |
| `werkzeuge/` | Spielersicht-Modelle (`views.mjs`), Bauskript (`build_prototyp.mjs`), Klickprüfung (`klickpruefung.cjs`) |
| `bilder/` | 29 Aufnahmen aus den Prototypen |
| `REGISTER_NEUBEWERTUNG.md` | Neubewertung aller 205 Registereinträge und 110 historischen Entscheidungen (**nicht angewendet**) |
| `register_details/` | ausführliche Bewertung je Eintrag, in sechs Gruppen |
| `daten/register_neubewertung.json` | dieselbe Neubewertung maschinenlesbar (**nicht angewendet**) |
| `daten/faktenpruefung_visionen.json` | 45 nachgeprüfte Zahlen- und Funktionsangaben der vier Visionsentwürfe |
| `PRUEFPROTOKOLL_GPT_PUNKTE.md` | Prüfprotokolle zu den technischen Punkten des GPT-Reviews |
| `QUELLEN.md` | alle Quellen der Recherche |

## Neu bauen und prüfen

Die Befehle laufen im Ordner `werkzeuge/`.

```bash
AVERETH_ENGINE=<engine-checkout>/avereth-engine ESBUILD=<pfad>/esbuild node build_prototyp.mjs
```

```bash
node klickpruefung.cjs
```

Die Klickprüfung braucht Playwright mit Chromium.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 79 Dateien (2.2 MiB; `*.json`, `*.md`, `*.py`, `*.cjs`, `*.mjs`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
