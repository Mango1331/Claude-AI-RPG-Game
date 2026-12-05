# Build .286 · Konsolidierung der offenen Reisearchitektur

Grundlage: Bericht `recherche/AVERETH_OPT_REISEKONTINUITAET.md` (main `71fe8412`) und GPT-Gegenreview §15 (main `b9c61a0f`). Ausgangsstand `.285` = `fcb0343e`. Abnahmebericht mit allen Bewertungen auf main: `recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md`.

## K1 · Offene Bewegungsautorität als Produktregel (`f9dee252`)

Kontrolliert übernommen aus `experiment/abc2-reise`: `d846988f` (Harness-URL), `61de352f` (gemeinsamer Promptpatch A2), `caff68c4` (offene Autorität). Kein Gesamtmerge.

`content/rules.json movement.authority = "open"`; `world.js opensEnd` ist die eine Regel für alle Übersteuerungen. Ein berichtetes Ende seines eigenen Schritts steht, wo der Bericht ihn hinstellt; die Endprüfungen von .285 bleiben als Diagnose (`extract.applied c_open`). Bindend bleiben:

| Regel | Herkunft |
|---|---|
| Ortsidentität (`reportPlaces`, `resolvePlaceRef`) | C-offen2 |
| ein neuer Ort je Schritt (`passed`: unterwegs passierte neue Orte, R4/T13) | .286, keine Übersteuerung in 31 natürlichen Fällen |
| sein eigenes Limit: vom Planner gewähltes `approach` (`own`) | .286, 8 gewählte approach in ~1000 natürlichen Zügen, nie überschritten |
| bekannte dritte Siedlung (weder Ausgangs- noch Zielsiedlung) | .286, keine natürliche Übersteuerung dorthin |
| Hindernisse `blocked`, auch ohne eigene Klasse (über `endClass`) | C-offen2, Lücke geschlossen |
| jedes Ende in oder aus einem Dungeon | C-offen2 (nur Ziel), .286 auch aus dem Dungeon und für Rahmen |
| PULSE-Halt, Kampf, Bedingung (`after`/`guide`), `no_go` | C-offen2 |

Prompt: A2 hängt vier Sätze an (Relationsregel, zwei X-Regeln, OUTPUT-Zeile); Versionsnotizen ohne Versionswechsel (`plan-c0.6`, `extract-5.32`).

## K2 · Kontinuitätsregeln aus K2, ohne Schalter (`49f7fd14`)

A1 eng, A3 (über `admitPresence`, nur am tatsächlichen Ort), A4 (nur Partyentscheidungen, die die Regeln annehmen), G1 (`localKind` ohne Modulvariable), B2, B3 (nur innerhalb einer Ortsklasse), Q1 (nur Wege, nicht bei Bedingung/Abwägen), „let's“, JSON-Klammerausgleich, D1 (nur nach gewährten lokalen Wegen; Zimmerprüfung bleibt; nicht bei unerledigtem `needs`-Schritt), D2 (Konditional bis zur bestätigten Ankunft). Nicht übernommen: W1, B1.

## K3 · Inventartor und Ownership-Zuordnung (`49f7fd14`)

`objectMove` prüft den Inventarschutz am aufgelösten Objekt (C2-s285b T60/T85). `perceiveAll` und die Episodenerinnerung des Zugendes laufen als Engine-Schritt (C2-s286 T132).

## K4 · Version, unabhängige Codeprüfung

Engine `4.3.0-c.6.6.286` (`src/util.js`, `manifest.json`, `package.json`). Prüfbefunde und Korrekturen: siehe Abnahmebericht §6.

## K5 · Abnahme

Siehe Abnahmebericht §8–§10.
