# Werkzeuge der Gesamtarchitekturprüfung A0 .298

Zurück zum [Hauptbericht](../README.md) · [Messungen](../MESSUNGEN.md) · [Befunde](../BEFUNDE.md)

Diese Skripte haben die Messungen des Berichts erzeugt. Sie sind **Forschungswerkzeuge, kein Produkt- oder Testcode**. Sie laufen weder in `npm test` noch in einem Testprofil und rufen kein Modell auf.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `A-engine-models/` | Aufrufe je Zug, Promptgrößen, Reparaturursachen, Agency-Verwerfungen, Regex-Zählung, Altpfadumfang |
| `B-world-memory/` | Fold, Zustandsgröße und -wachstum, Mehrfachhaltung, Ortsauflöser, Personenduplikate, Katalogskalierung |
| `C1-quests-guild/` | Bretter aller Hallen, Familienmischung, Rang- und Lohnbänder |
| `C2-combat-progression/` | Kampfpfade, Effektarten, Progressionslogik |
| `C3-items-trade-party-travel/` | Handelseingänge, Rangwerte, Händlererkennung |
| `D-stage-freetext/` | Zustellarten, Wiederherstellung (Prototyp `restore_proto.mjs`) |
| `E-performance/` | Telemetrie, Latenzen, Regression, Speicherung, Fold- und CPU-Kurven, synthetische Kampagne |
| `F-legacy-tests/` | Erreichbarkeit, Testmetriken, Fixture-Versionen, `applyWorld`-Größe, Invarianten-Replay (Prototyp) |
| `G-prior-ledger/` | Ablehnungsklassifikation |
| `H-external-research/` | Runner-Aufrufe, Kosten, Reparaturen, Promptpräfixe |
| `verify/` | Skripte der sechs Prüfbatches und der Vollständigkeitsprüfung, z. B. `V1-modelle-latenz/slack.py` (Sendeabstand) und `VK-vollstaendigkeit/local_brief.mjs` (Atlas-Text) |
| `prototypen/` | Änderungen der Prototypen als Diff gegen A0 (siehe unten) |
| `gen_befunde.mjs`, `gen_messungen.mjs` | Erzeugen `BEFUNDE.md`, `befunde/*.md` und `MESSUNGEN.md` aus den strukturierten Ergebnissen |

## Voraussetzungen und Pfade

Die Skripte wurden in einem Cloud-Container geschrieben und tragen dessen absolute Pfade:

- **`/home/user/a0/avereth-engine`**: A0 als losgelöster Worktree, erzeugt mit `git worktree add --detach /home/user/a0 6a32b6ca`.
- **`/home/user/Claude-AI-RPG-Game`**: Checkout von main mit `testrun_10b/` (Spielaufnahmen, ST-Logs, Runner-Läufe).
- **Scratchpad-Pfade** (`/tmp/claude-0/…/scratchpad/`) entsprechen diesem Ordner `werkzeuge/`.

Zum Nachrechnen die Pfade anpassen oder die Verzeichnisse dort anlegen. Node v22 und Python 3 genügen; es gibt keine weiteren Abhängigkeiten. Python-Skripte mit `python3 -I` starten.

**Nicht mitveröffentlicht** sind abgeleitete Daten: Dumps von Prompts und Zuständen aus Spielerchats, CPU-Profile, synthetische Kampagnen und JSON-Zwischenstände. Sie lassen sich mit den Skripten neu erzeugen. Kopien des Produktcodes sind ebenfalls nicht enthalten; ihre Änderungen stehen als Diff in `prototypen/`.

## Prototypen

| Diff | Was er zeigt | Ergebnis |
|---|---|---|
| `prototypen/E-performance_proto_k2.diff` | Klartext-Signatur in `action_persistence.js`; nur der schnelle Pfad, der Rückfall ist nicht verdrahtet | Speicher-CPU −47 bis −60 % |
| `prototypen/E-performance_a0copy.diff` | Zähler für Folds, `historyKey` und Klone zur Instrumentierung | Folds und Prüf-Hashes je Zug |
| `prototypen/verify_V2-performance-speicher_a0x.diff` | Statusfakt einmal je Zustand in `guild.js` (Jagdzählung) | hashgleiche Katalogausgabe, ×10 348 → 97 ms |

Die Diffs sind Belege, keine Patches zur Übernahme. Eine Umsetzung braucht ein beauftragtes Produktpaket mit Tests.

## Wichtige Einzelskripte

| Skript | Misst |
|---|---|
| `E-performance/telemetry.mjs`, `E-performance/turn_latency.mjs` | Modellzeiten je Rolle und Zug aus den perf-Records der Nutzerläufe |
| `verify/V1-modelle-latenz/slack.py` | Abstand von Erzählungsende und Freigabe zur nächsten Sendung |
| `verify/V1-modelle-latenz/turn_sum.py` | Zeit vor dem sichtbaren Text |
| `E-performance/persist_bench.mjs` | Client-CPU der verifizierten Speicherung |
| `E-performance/diag_share.mjs` | Anteil von `narration.context` an der Chatdatei |
| `B-world-memory/scale.mjs` | Katalogzeit bei vervielfachtem Zustand |
| `F-legacy-tests/invariant_replay.mjs` | Invarianten-Replay über Batch und Modern, mit Mutationsprobe |
| `F-legacy-tests/fixture_versions.mjs` | Version, Pfad und Ruleset aller Aufnahmen |
| `G-prior-ledger/unclassified_reasons.py` | benutzte gegen klassifizierte Ablehnungsgründe |
| `verify/V4-kampf-handel/shop_case.mjs` | Thekenprüfung für den User30-Aufkäufer |
| `verify/V4-kampf-handel/user_trade_all.py` | Handel im natürlichen Spiel |
| `verify/V3-identitaet-quests/veteran.mjs` | Inhaltsdecke der Populationen und Ränge |
| `verify/VK-vollstaendigkeit/local_brief.mjs` | `LOCAL SETTING`-Zeile je Atlasort |
| `verify/VK-vollstaendigkeit/loot_coupling2.mjs` | Kopplung der Beuteziehungen |

## Gegenreview (Abschließende Problemliste)

Skripte des abschließenden Gegenreviews in `gegenreview/`, Grundlage von [ABSCHLIESSENDE_PROBLEMLISTE.md](../ABSCHLIESSENDE_PROBLEMLISTE.md) §2. Alle nur lesend, ohne Modellaufrufe; A0-Pfad über die Umgebungsvariable `A0` (Standard `/home/user/a0/avereth-engine`).

| Skript | Prüft |
|---|---|
| `gegenreview/u34_01_markt.mjs` | AP-01: Gang zu einem unbekannten Stadtteil, stille Verwerfung der Ortszeile (aus `avereth-engine/` aufrufen) |
| `gegenreview/alderwatch_atlas.mjs` | AP-01: Viertel und Dienste von Alderwatch im Atlas |
| `gegenreview/supply_headof.mjs` | AP-02: Namenskern typischer Warenbezeichnungen |
| `gegenreview/ii_b_belege.py` | AP-01/02/04/05/09/16: Belege aus den II-B-Originalaufnahmen (aus dem Repository-Wurzelordner mit `python3 -I` aufrufen) |
