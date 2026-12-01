# Fachplan IMM – Belege, Planungspaket und Prüfwerkzeuge

[Fachplan IMM](../AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) · [Forschungsindex](../README.md) · [Register UI-19](../../ideenregister/REGISTER.md#ui-19) · [Register UI-I7](../../ideenregister/REGISTER.md#ui-i7)

**Stand 01.12.2026.** Es handelt sich um Planungsbelege, nicht um Produktcode. Die Mediendateien selbst liegen nur lokal beim Nutzer und gehören nicht ins Repository.

## Status des Bestands

| Liste | Status |
|---|---|
| `Avereth_Assetliste_Original.txt` | **ursprünglicher Bestand** (153 Dateien, 905.684.346 Byte), unverändert bewahrt |
| `Avereth_Assetliste_Bereinigt_SOLL.txt` | **bereinigter Soll-Bestand** (123 Dateien, 825.607.056 Byte); Ziel der Bereinigung, als Soll gekennzeichnet |
| `Avereth_Assetliste_IST.txt` | **vom Nutzer gelieferter lokaler IST-Bestand** nach der Bereinigung (01.12.2026); in Pfad und Bytezahl identisch mit dem Soll und für den Fachplan maßgeblich |

Die Bereinigung entfernte 30 Bildkopien (80.077.290 Byte). Weder SHA256-Werte noch das Skriptprotokoll noch Medien wurden übermittelt. Die Identität der entfernten Paare ist daher **nicht unabhängig geprüft**. Ebenso ungeprüft sind Bild- und Audioinhalte, Laufzeiten, Lautheit, Schleifen, Codecs, Lizenzen und die tatsächliche Wiedergabe in SillyTavern.

## Planungspaket (`planungspaket/`, unverändert vom Nutzer)

| Datei | SHA256 (dieser Ablage) |
|---|---|
| `README.txt` | `c63d81c1b2f84de98701be975986d9055e9669acc4cbdd0c98bcd54c2f0b1784` |
| `Avereth_Assetliste_Original.txt` | `891d673232231cbada078ad9a557e7f5d99bcc6eb3409a113f1da391ccb419d2` |
| `Avereth_Assetliste_Bereinigt_SOLL.txt` | `5caee4005bcfb588ebc91c5e6bd0fe5c1ba765be25c7a96f24aff25a2e5cf85a` |
| `Avereth_Assetliste_IST.txt` | `3caa9f442372e8d5e1fd33ecb5a4868f467032987b9f58d0fb51c0d18afc1b0f` |
| `Inventarabgleich.json` | `65a7adcf9df8e861039968bee40bfe03c851b8fad23dcc395b3182d66e64ff5d` |
| `Avereth_Immersion_Assetkatalog_v3.json` | `b2c7172d79f3d5618cc7707487d2b07ca790b157808a2c40c680750ddf15f1d7` |
| `Avereth_Dublettencheck.ps1` | `3139b190d012c05396170edcc9125722dda0ce734270bc9c96fbfedf21d7e40b` |
| `IMM10_Audioleiste_Referenz.png` | `fac449df3ddf7e98b88fe6b1372f7053f1e977f02dced19ab6b139fd3301a795` |

Der Katalog v3 ist der **Planungsbeleg** für den Laufzeitkatalog (Fachplan §7). `Avereth_Dublettencheck.ps1` ist das historische lokale Werkzeug der Bereinigung. Es ist nicht erneut erforderlich und verschiebt nur SHA256-gleiche Paare derselben Kategorie.

## Prüfungen (`pruefung/`)

Alle Werkzeuge sind rein lesend und schreiben nur auf die Standardausgabe. Aufruf jeweils in diesem Ordner:

| Werkzeug | Aufruf | Ausgabe | Inhalt |
|---|---|---|---|
| `katalog_pruefung.py` | `python3 -I pruefung/katalog_pruefung.py planungspaket` | [`katalog_pruefung_ausgabe.md`](pruefung/katalog_pruefung_ausgabe.md) | Listenabgleich Original/SOLL/IST, Katalog gegen IST, Aliase, gleich große Bilder über Kategoriegrenzen, Familien je Kategorie, Audioformate und -größen, statische Erreichbarkeit im heutigen E5 (36 von 97) |
| `e5_ist_probe.mjs` | `node pruefung/e5_ist_probe.mjs <avereth-engine eines losgelösten Worktrees> planungspaket/Avereth_Assetliste_IST.txt` | [`e5_ist_probe_ausgabe.json`](pruefung/e5_ist_probe_ausgabe.json) | heutiges E5 auf neun gefalteten Archivchats (`tests/ui/fixtures/scenarios.json.gz`, `tests/v4/fixtures/user20_270.json.gz`) mit den IST-Bildnamen: gewählte Bilder, Rahmen, Ortsarten, Ein-Nachricht-Kämpfe. Gelesen auf `addd9f5e`; alle verwendeten Dateien sind in `9d196a55` unverändert |
| `laufzeitkatalog_entwurf.py` | `python3 -I pruefung/laufzeitkatalog_entwurf.py planungspaket > entwurf/media_catalog.entwurf.json` | [`entwurf/media_catalog.entwurf.json`](entwurf/media_catalog.entwurf.json) | **Entwurf** des Laufzeitkatalogs: 49 Familien, 23 Pools, 26 Titel, Motivschlüssel, Zusätze dieses Plans [V]. Kein Produktcode; die Implementierung überträgt ihn in `src/ui/model/media_catalog.js` (Etappe M1) |

## Weitere Grundlagen

- **SillyTavern 1.19.1:** Tag `1.19.1` = `release` `82b64a45`. Gelesen wurden `src/constants.js`, `src/users.js`, `src/endpoints/assets.js`, `src/endpoints/backgrounds.js` und `public/scripts/backgrounds.js`.
- **Dynamic Audio:** `SillyTavern/Extension-Audio` `48fec793`.
- **Fundstellen und Nachweis:** Die Fundstellen stehen im Fachplan §2.9. Das Range-Verhalten wurde mit einem kleinen Testserver nach dem ST-Routenmuster nachgestellt; dieser Testserver ist nicht abgelegt.
