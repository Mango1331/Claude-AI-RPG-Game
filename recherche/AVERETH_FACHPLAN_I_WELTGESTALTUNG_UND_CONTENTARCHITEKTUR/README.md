# Fachplan I – Belegordner

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Forschung I](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Forschungsindex](../README.md)

**Stand 30.11.2026.** Technischer Fach- und Implementierungsplan, keine Produktimplementierung, keine Kanon- oder Registeränderung. Produktbasis .278 `208b9b1d` (Entwicklungsbranch bei Arbeitsbeginn `8ccd337b`, .279 in Arbeit); Dokumentationsbasis `main` `3b1d7f12`.

| Datei | Inhalt |
|---|---|
| [01_CODEBELEGE_278.md](01_CODEBELEGE_278.md) | Codebelege mit Herkunft (selbst geprüft / delegiert) |
| [02_PROMPTHYGIENE_I-P0.md](02_PROMPTHYGIENE_I-P0.md) | Promptstellen, Funktionsklassen, Wiederkehr, Paket I-P0 |
| [03_KULTUR_UND_LOREBOOK.md](03_KULTUR_UND_LOREBOOK.md) | Wissensklassen, Lorebook-Mechanik, Kulturkarten, Gilde, Woche, Namen, Stadttext, Untote und Geister |
| [04_SIEDLUNGSKARTEN.md](04_SIEDLUNGSKARTEN.md) | Datenstruktur `character`, acht Inhaltssiedlungen, Katalog O-G12-A, Integration G-K2 |
| [05_REGIONEN_UND_WEGNETZ.md](05_REGIONEN_UND_WEGNETZ.md) | Regionen im Ortsbaum, Wegkanten, Wegstufen in der Reisebuchung, Startgerüste, Kartenvorbereitung |
| [06_FUNDSTAETTEN_UND_LEGENDEN.md](06_FUNDSTAETTEN_UND_LEGENDEN.md) | drei Legendenstufen, L0–L3, Fundstättenkatalog, erste Fundstätten |
| [07_DUNGEONS_I-P7.md](07_DUNGEONS_I-P7.md) | Howling Cleft, Scarp Hold, Bellwater Crypt, Singing Seam; Slot- und Zufallsbefunde |
| [08_ARTKARTEN_UND_SAPIENZ.md](08_ARTKARTEN_UND_SAPIENZ.md) | sieben Ebenen, Produktpfade, Artkarten, M-S1/M-S2, I-M4 |
| [09_CONTENTWORKFLOW_UND_SCHEMATA.md](09_CONTENTWORKFLOW_UND_SCHEMATA.md) | Dateien, Schemakritik, IDs, Validierung, Paketschnitt, Abläufe |
| [10_PROBEN.md](10_PROBEN.md) | Proben P1, P1b, P2, P3 mit Ergebnissen und Grenzen |
| [proben/](proben/) | Skripte und Ausgaben |

## Proben reproduzieren

Alle Proben lesen nur. Der Produktcheckout wird als Argument übergeben (zum Beispiel ein Arbeitsbaum auf `208b9b1d`).

```bash
node proben/i_p1_siedlungskatalog.mjs <checkout>/avereth-engine
```

```bash
node proben/i_p1b_zyklusparitaet.mjs <checkout>/avereth-engine
```

```bash
python3 -I proben/i_p2_wegstufen.py ../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/ausgaben/zensus/bewegungen_reisezeiten.txt
```

```bash
python3 -I proben/i_p3_lorebook_trigger.py 2 ../../testrun_10b/user-*/originals/chat.jsonl
```

## Kennzeichnung

**[K]** bestehender Kanon · **[Z]** bestätigte Nutzerentscheidung · **[P]** Produktbestand .278 · **[T]** neuer technischer Vorschlag · **[E]** unverbindlicher Contententwurf · **[O]** offene Entscheidung · **[X]** Planungs- oder Ausgangswert.

Herkunft der Codebelege: **S** selbst geprüft, **D** aus nur lesendem Unteragenten-Audit, stichprobenhaft gegengeprüft.
