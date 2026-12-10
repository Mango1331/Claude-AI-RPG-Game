# Avereth · Mechanik-Naturtest über OpenRouter (10.12.2026)

Natürliche Fortsetzung der OpenRouter-Tests auf `experiment/287-architecture-simplification` mit eigenständiger, experimenteller Produktverbesserung. Ausgangscommit `a989a370` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`. Ablauf:
- Phase 1: kurze Vergleichsläufe.
- Phase 2: Ursachen und Experimente, darunter GPT-MECH-01–05.
- Phase 3: sechs freie Langkampagnen.
- Phase 4: Gegenproben und Endabnahme.

Die Berichte stehen auf `main`:

- [Phase 1 (Zwischenbericht)](../../recherche/AVERETH_MECHANIK_NATURTEST_PHASE_1.md)

Hier liegen die Originale und die Belege. Modell `z-ai/glm-5.3-flash`, Reasoning low, Route `wafer/us`, kein Fallback, kein Modellwechsel. Featherless wurde nicht verwendet, das persönliche SillyTavern-Profil nicht berührt (nur die markierte Sandbox `/tmp/avereth-st-sandbox`, je Lauf eine isolierte Instanz).

**Zwischenstand:** Dieses Archiv wurde während Phase 3 erzeugt. Noch laufende Läufe fehlen. Der Ledger unter `messung/meter/` ist eine Momentaufnahme. Mit dem Abschlussbericht wird der Ordner vollständig neu erzeugt (`werkzeuge/archive_mech.py`).

| Stand | Commit | Rolle |
|---|---|---|
| M0 | `a989a370865fee6b9f0805834ef97769efd47ac9` | Phase 1 |
| K1 | `b2336ed7779e3748a7c61a5aaf693911ecaf6ce1` | X-01 bis X-09; Phase 3: M3-W-32041 |
| K2 | `5bbdab5e1cc4eac6b5a5aad3d9b06f0c3901c700` | + B-01, GELD-01, HUD-04 (Runner); Phase 3: M3-R-32043, M3-M-32045 |
| K3 | `46966799b8ba9da9c526762c438668c2e7d74ed0` | + B-02; Phase 3: M3-W-32047, M3-R-32049 (beide durch den Containerneustart 17:26 UTC abgebrochen) |
| K4 | `407ccc8cd3b3ace09b3321acf2c49ca65fedfb6b` | + EXT-01, HAN-04, HUD-05, BAND-01, GELD-01-Gegenfall, EXT-02; Phase 3: M3-M-32051, M3-W-32041-T1, M3-R-32049-T1, M3-W-32047-T1; Phase 4: M4-* |

## Verzeichnisse

| Verzeichnis | Inhalt |
|---|---|
| `kampagnen/phase1` | gewertete Phase-1-Läufe (`M1-*`), auch Teilläufe mit gewerteten Eingaben |
| `kampagnen/phase2` | gezielte natürliche Prüfungen von Phase-2-Korrekturen (`M2-*`); bisher keine: die natürliche Gegenprüfung jeder Korrektur liegt in den Langkampagnen des jeweiligen Kandidaten (`phase3`) und in den Gegenproben, die bezahlten technischen Vorläufe unter `technische_vorlaeufe/tv` |
| `kampagnen/phase3` | freie Langkampagnen (`M3-*`) |
| `kampagnen/gegenproben` | Gegenproben der Phase 4 (`M4-*`) |
| `kampagnen/abgebrochen` | technische Abbrüche, jeder mit technischer Wiederholung unter eigener ID. Ohne gewertete Eingabe: die `M1-*`. Mit gewerteten Eingaben: M3-W-32047 und M3-R-32049 (Containerneustart 17:25:54 UTC bei Zug 35 bzw. 34; kein `run.json`, gesicherter Chat, Runnerprotokoll, Digest und abgeleitetes `via.json` unter `<stempel>/partial/`) |
| `technische_vorlaeufe/` | Stub-Läufe und Fehlerinjektion ohne Providerkosten; `tv/` bezahlte kleine technische Vorläufe einzelner Kandidaten (eigene Lauf-IDs `TV-*`) |
| `messung/meter/` | Ledger des Budgetwächters, Budget und Anteile, Anfrage-Bodies je Lauf, Abrechnungsstart |
| `messung/protokolle/` | Wächter, Warteschlangen, Verfügbarkeitstor, `runs.txt` (Zeitleiste aller Starts, Enden und Eingriffe) |
| `auswertung/` | Raster (`RUBRIC.md`, `WATCH.md`, `P2_EVAL_BRIEF.md`); Bewertung je Lauf (`*.eval.json`); Phase-1-Aggregat (`P1_AGGREGAT.txt`); Experimentregister `EXPERIMENTE.md` (X-01 bis X-19, Beobachtungen B-01 bis B-04) |
| `werkzeuge/` | Laborwerkzeuge außerhalb des Repositorys: Budgetwächter, Transportwarteschlange, Start- und Planskripte, Digest, Aggregat, Archivskript |

Die Rot/Grün-Tests und Reproduktionsfixtures der Korrekturen liegen im Repository auf dem Experimentbranch: `avereth-engine/tests/replay/mechnt_*.test.js` und `avereth-engine/tests/replay/fixtures/mechnt/`.

## Format und Prüfung

- **Format:** Textdateien sind mit xz komprimiert (`*.xz`, verlustfrei). Markdown und Bilder liegen unverändert. Lesen mit `xz -dc <datei>.xz`.
- **Prüfung:** `MANIFEST.sha256` enthält die SHA-256 aller Dateien außer sich selbst. Prüfen im Archivordner mit `sha256sum -c MANIFEST.sha256`.
- **Keine Zugangsdaten:** Der OpenRouter-Schlüssel wurde nur vom Netzwerkproxy eingesetzt und stand in keiner Laufdatei. Das Archivskript bricht ab, wenn eine Datei einen Schlüsselwert enthält.
- **Unveränderte Originale:** Originale wurden nach dem Lauf nicht verändert.
