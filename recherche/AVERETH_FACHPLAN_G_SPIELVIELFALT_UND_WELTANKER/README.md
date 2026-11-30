# Fachplan G – Belegordner

[Fachplan G](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) · [Forschungsindex](../README.md) · [Forschung G](../AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

**Status:** Planungsbelege auf fester Produktbasis .277 (`cd5a9536`). Keine Produktänderung, keine Register- oder Kanonänderung, keine Providerrequests.

| Datei | Inhalt |
|---|---|
| [01_CODEBELEGE_277.md](01_CODEBELEGE_277.md) | Verifizierte Codepfade am .277-Produkt (Orte, Funde, Ausrüstung/Effekte, Angebote, Lernen, Dungeons) |
| `skripte/fg01_ankervorrat.mjs` → [`ausgaben/fg01_ankervorrat.json`](ausgaben/fg01_ankervorrat.json) | Stabile Identität: Chance je Ort vs. Artschlüssel vs. Reichsvorrat bei vielen Boards/erfundenen Habitaten; Revisionsprobe |
| `skripte/fg02_haendlerroute.mjs` → [`ausgaben/fg02_haendlerroute.json`](ausgaben/fg02_haendlerroute.json) | Händlerfahrplan über feste Knoten; neue Siedlungen; Abweichung und Wiederaufnahme ohne Teleport; Begegnungsprüfung; Tod |
| `skripte/fg03_unikat_ausruestungspfad.mjs` → [`ausgaben/fg03_rot_produkt277.json`](ausgaben/fg03_rot_produkt277.json), [`ausgaben/fg03_gruen_probe.json`](ausgaben/fg03_gruen_probe.json) | Rot/Grün: Unikatmerkmal am echten Ausrüstungs- und Kampfpfad (Befehl, abgeleitete Werte, Kampfschnappschuss, Grenzen, Ablegen, Gepäck, Kampfbedingung) |
| [`ausgaben/fg03_probe.patch`](ausgaben/fg03_probe.patch) | der 7-Zeilen-Probepatch der isolierten Wegwerfkopie (nicht Produkt) |
| `skripte/fg_lib.mjs` | Hash der Engine in Modulo-Lesart |

## Reproduktion

```bash
git worktree add --detach /tmp/w277 cd5a9536642524b8cb8e47140aae1e6258445928
```

```bash
cd recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER && AVERETH_277=/tmp/w277 node skripte/fg01_ankervorrat.mjs > ausgaben/fg01_ankervorrat.json && AVERETH_277=/tmp/w277 node skripte/fg02_haendlerroute.mjs > ausgaben/fg02_haendlerroute.json
```

FG03 rot gegen das unveränderte Produkt, grün gegen eine zweite Wegwerfkopie mit angewendetem Probepatch:

```bash
git worktree add --detach /tmp/w277probe cd5a9536642524b8cb8e47140aae1e6258445928 && git -C /tmp/w277probe apply "$PWD/ausgaben/fg03_probe.patch"
```

```bash
node skripte/fg03_unikat_ausruestungspfad.mjs /tmp/w277 > ausgaben/fg03_rot_produkt277.json && node skripte/fg03_unikat_ausruestungspfad.mjs /tmp/w277probe > ausgaben/fg03_gruen_probe.json
```

Alle Prototypen sind deterministisch und wurden zweimal mit byteidentischer Ausgabe ausgeführt. Werte darin sind Planungsannahmen, keine Balance.
