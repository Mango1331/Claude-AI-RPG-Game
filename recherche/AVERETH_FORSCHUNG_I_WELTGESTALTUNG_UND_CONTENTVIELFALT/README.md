# Forschung I – Belegordner: Weltgestaltung, Geografie, Kulturen, Ökologie und Content-Vielfalt

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Forschungsindex](../README.md) · [Register](../../ideenregister/REGISTER.md)

**Status:** Forschung vom 30.11.2026. **Keine Produktimplementierung, keine Kanon- oder Registeränderung.** Alle neu entwickelten Inhalte (Namen, Regionen, Kulturen, Dungeons, Legenden, Schemata) sind Vorschläge **[V]** bis zur Nutzerbestätigung. Basis: `main` `ca01c709`, Produkt .277 `cd5a9536`. Vor der Veröffentlichung abgeglichen mit `main` `a5a03aff`: .278 ist technisch abgenommen und ändert keine Weltinhalte. Forschung F und J sind parallel erschienen (Hauptbericht §16), und der Registervorschlag ist gegen das Register dieses Stands geprüft.

## Inhalt

| Datei | Inhalt | Herkunft |
|---|---|---|
| [01_GEOGRAFIE_UND_REISE.md](01_GEOGRAFIE_UND_REISE.md) | Ortsbaum und Reise an .277, Varianten G1–G7, Regionsgerüst, Wegstufen W0–W5, Wegkanten, Landschaftsformen, Grenzen, Siedlungsverteilung, Ruinenlogik, Beispielregionen R1–R5 | Hauptautor |
| [02_KARTENENTWUERFE.md](02_KARTENENTWUERFE.md) | schematischer Lageplan und Wegnetze (SVG in [`karten/`](karten/), ASCII, Mermaid) | Hauptautor, Generator [`skripte/i01_karten_svg.py`](skripte/i01_karten_svg.py) |
| [03_SIEDLUNGSBAUKASTEN.md](03_SIEDLUNGSBAUKASTEN.md) | Siedlungskarte, zehn Siedlungsarten, zwölf Gesellschaftsformen, Reichsfarbe, Differenzhebel, Katalog O-G12-A, G-K2-Vorschläge, Beispielorte, Viertel | Hauptautor |
| [04_REICHE_UND_KULTUREN.md](04_REICHE_UND_KULTUREN.md) | Gestaltungsrichtungen je Reich, Teilkulturen, Gilde, Sichtbarkeit, Kulturkarte, Namenskonventionen | Hauptautor |
| [05_MONSTEROEKOLOGIE_UND_SAPIENZ.md](05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) | Abgrenzungsmodell, ökologische Leitbilder, Sapienzstufen, Situationsmotive, Kreaturenkatalog, Engine-Lücke M-S1–M-S4 | Hauptautor |
| [06_DUNGEONS_UND_BESONDERE_ORTE.md](06_DUNGEONS_UND_BESONDERE_ORTE.md) | Abgrenzung Dungeon/Fundstätte/Ort/Habitat, E-Rahmen, Identitätskarte, Schauplatzkatalog, Wiederkehrgründe | Hauptautor |
| [07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md](07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md) | Wahrheit/Überlieferung/Überrest, Kategorien, Beispiellegenden L0–L6, Kontinuität | Hauptautor |
| [08_CONTENTBAUKASTEN_UND_SCHEMATA.md](08_CONTENTBAUKASTEN_UND_SCHEMATA.md) | sechs Umsetzungsarten, Zuordnung aller Vorschläge, „Saatgut statt Drehbuch“, Schemata, Lorebook-Strategie, Ablauf für Coding-Agents | Hauptautor |
| [`schemata/`](schemata/) | acht Beispieldateien (gültiges JSON, Vorschlagsstatus) | Hauptautor, Prüfung [`skripte/i02_schemata_pruefen.py`](skripte/i02_schemata_pruefen.py) |
| [09_EXTERNE_INSPIRATION_UND_QUELLEN.md](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) | Synthese der externen Recherche: 14 Prinzipien, Abgleich von IX-01 bis IX-29 und der Ideen aus 09b mit dem Hauptbericht, übernommene Ergänzungen, Vermeiden-Liste, Quellenführer | Hauptautor |
| [09a_EXTERN_SPIELE_TABLETOP_FIKTION.md](09a_EXTERN_SPIELE_TABLETOP_FIKTION.md) | Teilbericht: RPGs, Open World, Tabletop, Progression Fantasy, Romane (73 Quellen, Vorschläge IX-01 bis IX-29) | delegiert, gekennzeichnet; Kopf mit Gegenprüfung und Korrekturen |
| [09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md](09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md) | Teilbericht: Worldbuilding-Methoden, prozedurale Welten, Geschichte, Ökologie, Untoten-Folklore (75 Quellen) | delegiert, gekennzeichnet; Kopf mit Gegenprüfung und Einordnung |
| [10_ZENSUS_NATUERLICHER_WELTINHALTE.md](10_ZENSUS_NATUERLICHER_WELTINHALTE.md) | was nur in natürlichen Kampagnen entstand (User01–User22) | delegiert; Skripte [`skripte/zensus/`](skripte/zensus/), Ergebnisse [`ausgaben/zensus/`](ausgaben/zensus/) |
| [11_HISTORISCHE_ENTWUERFE.md](11_HISTORISCHE_ENTWUERFE.md) | Altwelt, ersetzte Lore, Designaussagen, Monsteranalyse | delegiert, gekennzeichnet |
| [12_EXTRAKTION_FACHPLAENE_B_BIS_E.md](12_EXTRAKTION_FACHPLAENE_B_BIS_E.md) | weltrelevante Regeln und Beispiele der Fachpläne B–E und E-V2 | delegiert, gekennzeichnet |
| [register_vorschlag_forschung_i.json](register_vorschlag_forschung_i.json) | Registervorschlag (nicht angewendet) | Hauptautor, Prüfung [`skripte/i03_registervorschlag_pruefen.py`](skripte/i03_registervorschlag_pruefen.py) |

## Reproduktion

Alle Skripte aus dem Repository-Wurzelverzeichnis mit `python3 -I` aufrufen.

```bash
python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i01_karten_svg.py
```

```bash
python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i02_schemata_pruefen.py
```

```bash
python3 -I recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i03_registervorschlag_pruefen.py /tmp/forschung_i_registerkopie
```

Das dritte Skript legt eine **Hardlink-Wegwerfkopie** außerhalb des Repositorys an, löst dort die Links von `register.json` und den drei erzeugten Dateien, wendet den Vorschlag an und ruft `register.py --ohne-git --schreiben` nur in der Kopie auf. Das Zielverzeichnis darf nicht existieren und muss außerhalb des Repositorys liegen.

Die Zensus-Skripte erwarten Pfadargumente (Abschnitt 8 in Beleg 10); die normalisierten Laufkopien werden von `load_runs.py` neu erzeugt und sind nicht eingecheckt.

## Prüfergebnisse

| Prüfung | Ergebnis |
|---|---|
| Kartengenerator | vier SVG, deterministisch; Darstellung im Browser geprüft (Chromium) |
| Schemata | 8/8 gültig; Negativprobe (unbekannter Körperplan, Rang D, Qualität exceptional, berührter Einstiegsdungeon) mit sieben Fehlern abgelehnt |
| <a name="registervorschlag"></a>Registervorschlag | in der Wegwerfkopie: 168 Einträge, 194 Entscheidungen, `register.py` „OK“, Exitcode 0; echtes Register unverändert (164 Einträge, „OK“) |
| Stichproben delegierter Belege | Prompt-Echo am Code (`guild.js` Z. 808, 832–833; `planner.js` Z. 138), Altwelt-Ersetzung (`docs/LOREBOOK.md` v0.14), Sapienz/Kapitulation (`envelope.js` Z. 37, `surrender.js` Z. 7–9), Kalender 3C (Fachplan B Z. 460–462), V2-Dungeons (V2 Z. 316–328), ORBIS-Werte; extern im Wortlaut: Three Clue Rule und Bastionland-Omen (eine Fehlzuschreibung korrigiert); Lore-Bezüge der Teilberichte gegen .277 |

## Kennzeichnung

**[K]** Kanon · **[P]** Produkt .277 · **[N]** natürlich entstanden · **[H]** historisch · **[B]** Beispiel aus Forschung/Fachplan (kein Kanon) · **[Z]** bestätigte Nutzerentscheidung · **[V]** Vorschlag Forschung I · **[E]** extern · **[O]** offen. Umsetzungsarten **L** Lore · **N** Narratorführung · **C** Content · **E0** vorhandene Engine · **EP** bestätigte geplante Mechanik · **EN** neue Enginefunktion.
