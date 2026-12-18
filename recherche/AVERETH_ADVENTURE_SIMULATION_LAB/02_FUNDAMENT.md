# 02 · Etappe 1: Gemeinsames Fundament

[← Übersicht](README.md) · Branch-Commit `2d9c06ba` · Ordner `avereth-engine/tools/sim/core/`

## Funktionsumfang

| Baustein | Umsetzung |
|---|---|
| Charakter-, Gruppen- und Weltzustand | Ein Abenteurer ist ein echter Engine-Zustand (`fold(startCampaign)`, Regelsatz 2, Runtime v4, Planerpfad c). Aufbau nur über Engine-Schritte: Klassenwahl, Skillwahl, XP, Punkteverteilung nach Gewichten, Klassenevolution, Ausrüstungsprofile des Contents, Tränke als Objekte. Gefährten wie im Simulator V2 über `applyWorld`, `materialise` und `party.member`. Ort, Uhr, Aufträge und Gruppe stehen im Engine-Zustand. |
| Konfigurationen, Szenarien, Parameterkombinationen | JSON-Konfiguration: `defaults` ⊕ Raster (`grid`) ⊕ Einzelfälle (`cases`), dazu Varianten und Wiederholungen. |
| Alternative Werte ohne Produktänderung | **Content-Varianten im Speicher:** Patches (`set`, `mul`, `add`) auf `content/*.json`, bevor `loadContentPack` sie indiziert. Die Engine rechnet dann selbst mit den Alternativen. Beispiel: `rules.json:derived.max_hp.per_vit ×1.5` erhöht die Max-HP eines Kriegers L10 von 220 auf 292. Ganze Zahlen bleiben ganz. **Laborparameter** `lab.*` für Mechaniken, die das Produkt nicht hat, immer mit `product: false`. |
| Reproduzierbare Seeds, gepaarte Vergleiche | Seed aus dem Fallschlüssel ohne Variante: alle Varianten eines Falls würfeln gleich. Benannte Ströme für Laborentscheidungen, damit sich Module nicht gegenseitig verschieben. |
| Spielzeit, Ressourcen, Buchungen | **Buchungsjournal:** wendet Engine-Ereignisse an oder übernimmt den Zustand eines Engine-Aufrufs (`playerTurn`) und prüft dabei: Geldkette je Beutel, Gold ≥ 0, Uhr nur über `time.advanced`, Referenzen nur einmal, Levelfolge. Rücksprung stellt einen Schnappschuss wieder her; spätere Einträge bleiben als „rückgängig“ zählbar (verlorene Zeit). |
| Profile und Entscheidungsverhalten | Die fünf gemeinsamen Namen mit drei Achsen (A6): Taktik (L0–L2, Verfahren, Fehlerrate), Risiko (Flucht-, Trank-, Rast-, Umkehrschwellen, bevorzugte Auftragsstufe), Wirtschaft (Kaufstrategie des Wirtschaftslabors). Jede Achse einzeln überschreibbar. L3 wird abgelehnt (keine Profilstufe). |
| Ergebnisexport, Statistik | `results.jsonl`, `summary.json`, `meta.json` (Engine-Version, Commit, Quell- und Content-Hash, Variante mit Patches, Laborparameter, Konfiguration), `perf.json`. Keine Zeitstempel: Läufe sind bytegleich. Wilson-Intervalle, McNemar (exakt), Quantilbänder. |
| Erweiterbarkeit | Aufgabenregister (`tasks.mjs`); neue Module liefern `run`, optional `summarize` und `report`. Worker-Threads mit identischen Ergebnissen. |

## Profile (vorläufige Werte, D3)

| Profil | Taktik | Risiko | Wirtschaft (Standard) |
|---|---|---|---|
| `anfänger` | L0, Anfängerverfahren mit 15 % Fehlgriffen | ausgewogen, keine bewusste Flucht, Trank unter 20 % HP | `beobachtet` |
| `natürlich` | L1, Heuristik ohne Vorausschau | ausgewogen | `beobachtet` |
| `vorsichtig` | L1, Heuristik | vorsichtig: Flucht unter 30 %, Trank unter 45 %, Rast unter 85 %, Aufträge eher unter dem eigenen Level | `vorsichtig` |
| `erfahren` | L2, Heuristik mit Engine-Gegenprobe | ausgewogen | `zielsparer` |
| `draufgänger` | L1, Heuristik | aggressiv: Flucht erst unter 5 %, Aufträge über dem eigenen Level | `draufgaenger` |

## Bedienung

```bash
cd avereth-engine
node tools/sim/cli.mjs tasks
node tools/sim/cli.mjs run tools/sim/configs/e1_character.json --out sim-out/e1
node tools/sim/cli.mjs test
```

Aufgaben dieser Etappe: `core.character` (Charakter und abgeleitete Werte je Variante) und `core.rest` (Rast über `recoveryEvents` und `time.advanced` im Journal).

## Werkzeugtest

`node --test tools/sim/core/core.test.mjs`: 5 von 5 grün.
1. Variante ändert die Ableitung der Engine, das Produkt bleibt unverändert; fehlerhafte Pfade und unbekannte Laborparameter werden abgewiesen.
2. Paarung über Varianten, andere Seeds je Wiederholung, bytegleiche Wiederholung, Worker liefern dieselben Zeilen; Regeneration folgt der Engine-Formel unter beiden Varianten.
3. Journal: doppelte Referenz, falsche Geldkette, Gold unter 0 und Nullzeit werden abgewiesen; Rücksprung behält verlorene Minuten.
4. Profile: fünf Namen, Achsen überschreibbar, L3 abgelehnt.
5. Statistik gegen bekannte Werte.

## Grenzen

- Ein Level über 1 beim Aufbau ist synthetisch (XP auf einmal) und wird in `setup` ausgewiesen.
- Daten, die die Engine als Code führt (Wegegeschwindigkeiten in `routes.js`, Geografie), sind keine Content-Varianten. Dafür gibt es Laborparameter (Etappe 3).
- Das Wirtschaftslabor nutzt bis Etappe 4 noch seine eigenen kleinen Seed- und Statistikmodule.
