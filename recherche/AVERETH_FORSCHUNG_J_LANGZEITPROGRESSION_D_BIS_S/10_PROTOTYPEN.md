# Forschung J · Beleg 10 – Offline-Prototypen J01–J06

**30.11.2026 · Claude.** Isolierte theoretische Modelle und Prüfwerkzeuge. Keine D–S-Kalibrierung, keine Produktregeln, keine Providerrequests. J01, J02 und J04 lesen Produktfunktionen und Content eines festen Checkouts von .277 (`cd5a9536`), ändern ihn nicht und schreiben nur in `ausgaben/`. J03, J05 und J06 sind reine Modelle ohne Produktimport. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md)

## Reproduktion

Voraussetzung: Node ≥ 20 (verwendet: v22.23.5), ein Checkout des Produkts `cd5a9536642524b8cb8e47140aae1e6258445928` (z. B. `git worktree add --detach <pfad> cd5a9536`). Aus dem Ordner `recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/`:

```bash
node prototypen/j01_weltproben.mjs <pfad>/avereth-engine ausgaben
```

```bash
node prototypen/j02_rangabstand_domain.mjs <pfad>/avereth-engine ausgaben
```

```bash
node prototypen/j03_katalog.mjs daten ausgaben .
```

```bash
node prototypen/j04_ankuendigung.mjs <pfad>/avereth-engine ausgaben
```

```bash
node prototypen/j05_domain_zustand.mjs ausgaben
```

```bash
node prototypen/j06_nichtkampf_matrix.mjs daten ausgaben
```

Alle Läufe sind deterministisch (keine Würfel), dieselbe Eingabe ergibt dieselbe Ausgabe.

**Gegenlauf .278:** J01, J02 und J04 wurden zusätzlich gegen das während der Arbeit abgenommene Produkt .278 (`208b9b1d`) ausgeführt. Markdown und JSON sind byteidentisch mit den Ausgaben auf `cd5a9536`; nur die Kopfzeile der Ausgaben nennt weiter .277, weil sie fest im Prototyp steht. Siehe [Beleg 01 §5](01_IST_ZUSTAND_UND_KANONMATRIX.md#nachtrag-278).

## Übersicht

| Prototyp | Frage | Methode | Ergebnis | Grenzen |
|---|---|---|---|---|
| **J01** Weltproben | Werden Proben und Heimlichkeit ab D trivial? | Produkt `checkChance`, feste Schwierigkeiten, Kreaturenwert 5, Werte nach Produkt-Builds (Fortschreibung > L29) | Feste „very hard“-Proben: F (L7) 55–62 %, D 84–88 %, S 93–95 %; Heimlichkeit gegen Kreaturen D 94 %, S 97,5 %; gegen gleichstufige Menschen stabil ≈ 65 %; gleiche Chance wie F (L7) verlangt die Schwierigkeit ×4,3–4,8 (D), ×7,7–8,5 (B), ×11–12,3 (S) | Builds gewichten den Hauptwert aller Klassen gleich; Modifikatoren, Werkzeuge, Passive nicht eingerechnet |
| **J02** Rangabstand und Unterdrückung | Wie relevant bleiben niedrigere Ränge? Was bewirkt core.19? | Warrior-Blätter der Rangmitte gegen Bär der Rangmitte, Produktformel `max(P − D, 0,1 P)` | Lineare Zahlen trennen Ränge deutlich (S gegen F 323 % je Treffer); E gegen B 9 % je Treffer, 4 E ≈ 1 B; core.19 senkt E-Beitrag gegen B von 28 % auf 11 % des gleichrangigen (10 statt 4 E), weil ×0,65 vor DEF um 39–83 % mindert; Inhaber trifft E-Warrior mit 110 % statt 75 % der LP | Fortschreibung heutiger Formeln, nur Warrior/Heavy Slash/W1; keine Gruppen- oder Positionseffekte |
| **J03** Katalogprüfung | Sind alle Vorschläge vollständig, und welche Bausteine schalten am meisten frei? | Schemaprüfung von 86 Modulen gegen Baustein-Liste; gierige Reihenfolge | 0 Fehler, 6 Hinweise; 74 Vorschläge (D 33, C 26, B 7, E 7, F 1); 9 nur mit bestehenden Bausteinen; Reihenfolge B-01 Verbündetenziel → B-09 Affordanzen → B-13 Hindernisrang → B-02 Zustände → B-19 Schwellen …; erzeugt Beleg 04 | strukturelle Reihenfolge, keine Nutzerpriorität und kein Aufwandsmaß |
| **J04** Ankündigung | Gibt eine angekündigte Signatur Defensivfähigkeiten einen Zweck ohne HP-Inflation? | Bär als Boss gegen Warrior-Blatt, Guard/Deflect aus Content, Faktoren ×1,5–3 | ENGAGED-only wird von einer freien Nebenaktion vollständig vermieden (dominant); Guard/Deflect sind im Nettowert schlechter als Ignorieren; Weitschlag heute nur durch Flucht vermeidbar; qualitative Parade oder Stoß machen Ankündigung zur Entscheidung | Zwei-Runden-Fenster, keine Varianz, Signatur ist Hypothese |
| **J05** Domainzustand | Lässt sich eine Domain deterministisch speichern und begrenzen? | reine Faltung von Ereignissen, Whitelist von Regelstellen, Prüfungen | 13/13 grün: Rangschwelle, Ankündigung, Whitelist/Sperrliste, eine je Inhaber, Handlungsfähigkeit, Unterhalt, Kollaps, Zusammenstoß, Replay, Swipe, keine Gratisreaktion | Architekturmodell, keine Kampfintegration |
| **J06** Nichtkampf-Matrix | Lassen sich kreative Anwendungen ohne zweites Skillsystem einordnen? | geschlossene Welteffektarten × Affordanzen × Größenstufen | 24 Absichten eindeutig klassifiziert (erzählt 2, Probe 8, erschwert 3, automatisch 4, unmöglich 1, höherer Rang 1, keine Grundlage 1, ausgeschlossen 4); heute nur aufbrechen/überwinden vollständig erreichbar | Größenstufen sind Beispiele [X]; Planner-Zuordnung angenommen |

## Ausgaben

| Datei | Inhalt |
|---|---|
| [`ausgaben/j01_weltproben.md`](ausgaben/j01_weltproben.md) · [`.json`](ausgaben/j01_weltproben.json) | Tabellen T1–T4 |
| [`ausgaben/j02_rangabstand_domain.md`](ausgaben/j02_rangabstand_domain.md) · [`.json`](ausgaben/j02_rangabstand_domain.json) | Tabellen T1–T4 |
| [`ausgaben/j03_katalogpruefung.md`](ausgaben/j03_katalogpruefung.md) · [`.json`](ausgaben/j03_katalogpruefung.json) | Prüfung, Häufigkeit, Reihenfolge |
| [`ausgaben/j04_ankuendigung.md`](ausgaben/j04_ankuendigung.md) · [`.json`](ausgaben/j04_ankuendigung.json) | Optionen je Level und Faktor |
| [`ausgaben/j05_domain_zustand.md`](ausgaben/j05_domain_zustand.md) · [`.json`](ausgaben/j05_domain_zustand.json) | Prüfungen, Regelstellen |
| [`ausgaben/j06_nichtkampf_matrix.md`](ausgaben/j06_nichtkampf_matrix.md) · [`.json`](ausgaben/j06_nichtkampf_matrix.json) | Klassifikation |

## Was die Prototypen nicht zeigen

- Keine natürliche Spielerfahrung (kein natürlicher E-Lauf existiert; Forschung E).
- Keine Balance von D–S und keine Werte für Signaturen, Domains, Schwellen oder Größenstufen.
- Keine Integration in `runCombat`, Planner oder Erzähler. Alle Produktwege bleiben unverändert.
- J02/J04 nutzen die Fortschreibungsmethode aus Forschung E; Waffe W1 ist eine Planungsrichtung, kein Produktwert.
