# Forschung H – Beleg 04: Vorschlag für die Pflege von 04

**Nur Vorschlag, nicht angewendet.** Die Datei `04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md` bleibt bis zur Nutzerentscheidung (Hauptbericht §9, V-H1 bis V-H4) unverändert. Umsetzung nach dem Plan in [§10 des Hauptberichts](../AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#10-implementierungs--und-abnahmeplan-für-die-dokumentationspflege).

## 1. Zielgliederung (Variante P1)

```text
# Avereth Engine – Ideen- und Entscheidungsregister
Kopfsatz: unpriorisiert, keine Implementierungsfreigabe; Arbeitsreihenfolge in 07, Regeln in 02, Stand in 03.

## Register offener und zurückgestellter Ideen
  Spalten: ID | Idee | Status | Bedingung / nächster Schritt | Alias (alte Kennungen) | Quelle
  Gruppen B, C, D, E, F, G; Inhalte = Hauptbericht H §4 (56 Zeilen)

## UI-Ideenvorrat nach .275
  UI-I1–I8 wortgleich; UI-I4 ergänzt um „Spieleransicht, keine Artendatenbank (M-A abgelehnt)“
  IK-A01–A05 als Ergänzung unter derselben Überschrift

## Entscheidungsgedächtnis: verworfen, ersetzt, umgekehrt
  Spalten: ID | Ansatz | Art | Quelle | heute gültige Linie
  Inhalte = Hauptbericht H §5.1 (EV-01–EV-36) und §5.2 (Umkehrungen)

## Historische Quellen
  Links wie heute; „141-Punkte-Sammlung“ → „verdichteter 141-Punkte-Index (Einzelpunkte nie im Repository)“
  Verweis auf den H-Bericht für bereits umgesetzte historische Ideen (keine Kopie)

## Pflege
  Ein Satz Archivierungsregel (siehe §3)
```

Umfang: ca. 56 Register- und 36 Entscheidungszeilen. Bisherige 04-Inhalte werden nicht gelöscht, sondern überführt (§2).

## 2. Überführung der heutigen 04-Zeilen

| Heutige Zeile in 04 | Ziel |
|---|---|
| Gildenboard (Board beim Eintreffen, Gerüchte als Inspiration) | IK-D05 |
| Erkundung und Beute | IK-G03 |
| Handel und kleine Zahlungen | IK-E11 (Regeln und Bedienung), IK-E10 (Engine-Shop/Standardsortiment) |
| Monster und lebendige Welt (Flucht, Sapienz, Kulturen, Bossphasen) | IK-G01, IK-G02; Flucht → IK-E08 |
| Zusatzwurf für situative Kapitulation | IK-E09 |
| Neue Abenteuerfamilien | IK-D01, IK-D02 |
| UI-I1–I8 | unverändert |
| Absatz „Inventarfilter bleibt als UI-I8 …“ | unverändert |
| Historische Ideen – Welt/NPC (Uhren, Gerüchte, Story Sifting, Tagesroutinen, NPC-Favoriten) | IK-B03, IK-B04, IK-B05, IK-B06, IK-C01 |
| Historische Ideen – Mechanik (Standard-Engine-Shops, Stealth S2, World-Skills, Summons, Bossphasen, Monsterkulturen, AoE-Geometrie) | IK-E10, IK-G04, IK-E07, IK-E05, IK-G02, IK-G01, IK-E06 |
| Historische Ideen – Abenteuer (überlappende Jagden, Explorationsfunde, Questvarianten) | IK-D03, IK-G03, IK-D02 |
| Historische Ideen – Technik (Gegner-Lebenszyklus, Kontextverdichtung, sichere Fastpaths) | IK-F01, IK-F04, IK-F05 |
| Quellenzeile und Verweis auf Kanon §10 | „Historische Quellen“ bzw. Entscheidungsgedächtnis |

Neu hinzu kommen die 11 bisher nicht auffindbaren Themen ([Beleg 03 §2](03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md#2-auffindbarkeit-offener-historischer-ideen)): IK-C03, IK-E08, IK-F03, IK-E02, IK-F02, IK-G05, IK-E11 (P1), IK-F07, IK-C05, IK-D05 und im Entscheidungsgedächtnis EV-21 (T5). EV-01 (#71) dokumentiert die Umkehr durch Patch 9 und korrigiert die alte Angabe „verworfen“.

## 3. Pflegeregel (Vorschlag für 01, ein Satz)

> Wer einen Fachplan archiviert oder eine Etappe abschließt, überträgt dessen offene Restpunkte als Zeile ins Register von 04, markiert umgesetzte Punkte mit Build und verschiebt verworfene mit Quelle ins Entscheidungsgedächtnis; eine Idee wird mit ihrer Registerkennung zitiert.

## 4. Redaktionelle Verweiskorrekturen (nur nach Freigabe)

| Datei | Heute | Vorschlag | Regeländerung? |
|---|---|---|---|
| 02 §8, PULSE Paket D | `[Roadmap W5/W6/W7](07_ROADMAP_NACH_10B_ENTWURF.md)` – 07 enthält W5–W7 nicht mehr | `[PULSE-Umsetzungsplan Paket D](patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md)` plus Registerverweis IK-B01 | nein |
| 02 §8, PULSE Paket A | Nur relative Serienformel von .162 | Absatz zu .269 ergänzen (Wortlaut im Hauptbericht §5.2) | **ja – Übernahme einer bereits getroffenen Nutzerentscheidung**, daher ausdrückliche Bestätigung nötig |
| 04 Quellenzeile | „ursprüngliche 141-Punkte-Sammlung“ | „verdichteter 141-Punkte-Index (Einzelpunkte nie im Repository)“ | nein |
