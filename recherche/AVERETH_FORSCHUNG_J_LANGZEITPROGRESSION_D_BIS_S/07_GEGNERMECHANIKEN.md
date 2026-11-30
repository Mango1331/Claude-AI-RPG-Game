# Forschung J · Beleg 07 – Qualitative Gegnerentwicklung

**30.11.2026 · Claude.** Vertieft KAMPF-04 (Signaturbaukasten, vorgeschlagen, „zuerst ein konterbarer Signaturtyp“, „nur mit Enginewirkung“), MON-04/MON-07, KAMPF-10, ENT-99/150/163/167/189/190. Keine Pflichtphasen, kein universelles Resistenzsystem, keine HP-Inflation, keine PC-Skalierung. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [J04](ausgaben/j04_ankuendigung.md) · [J01](ausgaben/j01_weltproben.md)

## 1. Ausgangslage [K]

- 19 Körperpläne mit je einem Angriff. Elite und Boss sind Multiplikatoren auf HP/ATK/DEF/MDEF/Initiative, Werte wachsen linear mit dem Level.
- Gegnerverhalten auf dem Plannerpfad: angreifen oder aufschließen, Deckung bei Beschuss; Flucht und Kapitulation aus erzählter Absicht.
- Unterschiede zwischen Gegnern entstehen heute aus Körperplan (Reichweite, Schadensart, DEF/MDEF), Gruppengröße, Startband und Gefolge (E2 geplant).
- Kreaturen ohne PER nehmen mit dem festen Vorschlagswert 5 wahr (`checks.js:28`).

## 2. Zwei Befunde der Prototypen

### 2.1 J04 – Ankündigungen brauchen Gegenmittel mit Preis

Ein Bär als Boss holt in Zug t aus und schlägt in Zug t+1 mit ×m zu, gemessen gegen ein Warrior-Blatt gleichen Levels:

- **Schlag nur auf ENGAGED:** Ein Bandschritt (Nebenaktion) vermeidet ihn vollständig. Weil Haupt- und Nebenaktion frei kombinierbar sind (erst angreifen, dann zurücktreten), kostet das auch den Nahkämpfer nichts. Die Signatur ist wertlos (Nettowert wie ohne Signatur).
- **Weitschlag auf ENGAGED und SHORT:** Heute lässt er sich nur durch Flucht (ganzer Zug) vermeiden. Bei m = 2 trifft er 44–46 % der LP (Referenz zwei normale Züge 38–40 %). Ohne Gegenmittel ist das reine Strafe.
- **Heutige Defensive ist zu schwach für große Einzeltreffer:** Guard (flach 3 + VIT/2) und Deflect (−25 %) sind im Nettowert **schlechter als Ignorieren**, weil sie den eigenen Angriff kosten.
- **Subtraktive Verteidigung bevorzugt große Einzeltreffer:** Ein Schlag ×2 trifft mehr als zwei normale Schläge. Gepanzerte Figuren leiden daher besonders, was als „Panzerbrecher“ thematisch stimmig ist.
- **Folgerung:** Ankündigungen erst zusammen mit qualitativen Antworten (Parade, Zweibandschritt, Stoß, Dazwischentreten; Beleg 04, Rang D) oder mit Gegenmitteln, die es heute schon gibt.

### 2.2 J01 – Wahrnehmung ohne Rang

Heimlichkeit gegen den festen Kreaturenwert 5 gelingt ab D zu 94 %, bei S zu 97,5 %, auch gegen einen B-Wyrm. Gegen gleichstufige Menschen bleibt sie stabil (≈ 65 %). **Höhere Gegner brauchen eine Wahrnehmung mit Rang**, als Profilwert je Körperplan und Rang oder als Wahrnehmungssignatur (Witterung, Erschütterungssinn) mit eigenen Gegenmitteln (J-O4).

## 3. Katalog qualitativer Gegnermechaniken [V]

Jede Mechanik gehört zum **festen Profil** einer Art, Population, Populationsbesonderheit oder eines Bosses (B-17). Sie entsteht nie aus PC-Level, Prosa oder Boardlesen.

| ID | Mechanik | Beispiel (Ökologie) | frühester Rang | Gegenmittel | Baustein | Risiko |
|---|---|---|---|---|---|---|
| GM-01 | Angekündigter Schwerangriff / Weitschlag | Bär, Oger, Stampfer | D (mit D-Antworten) | Parade, Zweibandschritt, Stoß, Dazwischentreten, hinnehmen | B-10, B-17 | ohne Antwort Strafe, nur ENGAGED wertlos (J04) |
| GM-02 | Ansturm (aus mind. zwei Bändern Anlauf, einmal je Kampf) | Keiler, Bär, Reiter | **F/E** | nahe bleiben, Linie halten, Deckungswahl; bestraft Kiten (KAMPF-10) | B-17 | gering |
| GM-03 | Rudeltaktik (Bonus, wenn zwei Rudeltiere am selben Ziel ENGAGED) | Wölfe, Goblins | **F/E** | Position, Flächenangriff, Tötungsreihenfolge, Schutz | B-17 | gering |
| GM-04 | Gefolgsruf (einmal, an LP-Schwelle, ein freier Diener aus Slot/Population) | Goblin-Kriegsherr, Ghulherr | E | schnell besiegen, Ankündigung stören, Fläche | B-17, `living` | Pflichtphase vermeiden: nicht jeder Boss |
| GM-05 | Gift/Blutung (Zustand über Zeit) | Schlange, Skorpion | D | Zustand heilen, Gegengift (Item), schnell beenden | B-02 | Zustände nicht stapeln |
| GM-06 | Netz/Binden | Spinne, Fallensteller | D | Befreiungsschritt, Feuer (Affordanz brennbar), Verbündete | B-02, B-09 | Dauer kurz |
| GM-07 | Panzerung (DEF hoch, MDEF niedrig) | gepanzerte Bestie | **heute** | Magie, Durchschlag | Körperplan | – |
| GM-08 | Situative Verteidigung (Panzer schließen als Zug: DEF hoch, kein Angriff) | Schildkrötenartige, Igel | E | Magie, abwarten, Fläche auf andere | B-17 | Zeitspiel begrenzen |
| GM-09 | Elementatem (Bandfläche mit Ankündigung) | Drakoniden des Dominion | D | Band verlassen, Barriere, Resistenz, Gegenelement | B-10, B-18 | Ankündigung Pflicht |
| GM-10 | Magische Unterstützung der Gruppe (Ward, Heilung) | Goblinschamane, Kultpriester | D | Fokus, Schweigen (C), Stoß | B-01 (NPC) | Heilschleifen ausschließen |
| GM-11 | Intelligente Formation (Linie halten vor dem Schamanen) | Goblinfeste, Banditen | D | Fernkampf über die Linie, Fläche, Stoß | B-21 | kalibrieren mit V2-Pfaden |
| GM-12 | Wechselnde taktische Ziele (warnen, Junge schützen, Beute greifen und fliehen) | Späher, Elterntiere, Diebe | **heute** (Erzählabsicht) | Verfolgen, Verhandeln, Lassen | – (Weltfolgen B/D) | keine Fluchtschleifen (Kanon §10) |
| GM-13 | Flucht und Verhandlung | sapiente Gegner | **heute** | Kapitulationsangebot, Verfolgung | `surrender` | Kapitulation gibt kein Kill-XP (Kanon) |
| GM-14 | Regionale Besonderheit (Feueranpassung, Waldgeister) | Reichsvorrat (G) | E | Wissen (Gerüchte, Analyse), Elemente | B-18, G | keine universelle Resistenz, nur Profilmerkmal |
| GM-15 | Wahrnehmungssignatur (Witterung, Erschütterungssinn, Magiesinn) | Wolf, Wurm, Geist | D | Wasser gegen Witterung, Stillstand gegen Erschütterung | B-17 | schließt die J01-Lücke |
| GM-16 | Situative Verwundbarkeit (nass + Blitz, Licht gegen Schattenwesen) | Wasserwesen, Schatten | D | Wissen, passende Technik | B-18 | entdeckbar, nie Pflicht |
| GM-17 | Ortsgesetz im Hort | B/A-Wesen | B | Vorbereitung, Gegenfeld, anderer Ort | B-14, Anker | Zeichen vorab |
| GM-18 | Optionaler Zustandswechsel (an LP-Schwelle einmal: wütend → Ziel Nächststehender, DEF sinkt) | Elitetiere | D | ausnutzen, Abstand | B-17 | ohne Zusatzaktion |
| GM-19 | Bewegliche, verwundbare Gegner (Zweibandschritt, wenig LP) | Kampfmagier, Großkatze | D | Binden, Lauern, Linie halten | `reposition` (NPC) | KAMPF-10 (Nutzerwunsch) |

## 4. Gestaltungsregeln [V]

1. **Ein Gegner, höchstens eine bis zwei Signaturen.** Besonderheit entsteht aus Seltenheit (Tanya Short 80/20, Forschung G).
2. **Jede Signatur nennt mindestens zwei Gegenmittel**, davon mindestens eines, das die betroffenen Klassen heute oder mit dem gleichen Rangzugang haben.
3. **Ankündigung vor großer Wirkung** (ENT-19: nur starke Angriffe ankündigen, kein Intent je Zug).
4. **Keine Zusatzaktionen** ohne eigene Nutzerentscheidung (KAMPF-15; GPT-Gegenreview 28.10.); Zustandswechsel ändern nur Verhalten oder Werte.
5. **Keine Pflichtphasen:** Zustandswechsel und Gefolgsruf sind optionale Profilmerkmale, nicht jedes Bosses.
6. **Keine universelle Resistenz:** Resistenzen und Verwundbarkeiten sind Profilmerkmale der Ökologie, entdeckbar über Wissen.
7. **Beute und Kampf aus derselben Evidenz** (Monster A1, Paket B2 der Monsteranalyse): Giftbiss nur mit Giftbeutel-Beleg und umgekehrt.
8. **Lesbarkeit für den Erzähler:** Die Engine nennt Ankündigung, Signatur und Zustände im Block; der Erzähler beschreibt sie und erfindet keine weiteren.
9. **NPC-Parität:** Dieselben Bausteine nutzen Begleiter und Gegner (Kanon Parität PC/NPC).

## 5. Erste Signatur (falls KAMPF-04 vor D freigegeben wird)

| Option | Gegenmittel heute | Bewertung |
|---|---|---|
| **GM-02 Ansturm** | Position wählen (nah bleiben oder Abstand halten), Begleiter als Linie | **empfohlen**: echte Entscheidung mit vorhandenen Mitteln, wirkt gegen Fernkampfdominanz (KAMPF-10) |
| **GM-03 Rudeltaktik** | Position, Fläche, Tötungsreihenfolge | **empfohlen**: klein, ökologisch, für Wölfe und Goblins |
| GM-04 Gefolgsruf | schnelles Besiegen | möglich zusammen mit E2-Gefolge (ENT-167) |
| GM-01 Ankündigung | heute nur ENGAGED (wertlos) oder Weitschlag (Strafe) | **erst mit D-Antworten** (J04) |

## 6. Wie gewöhnliche Gegner stark und die Ökologie bedeutsam bleiben

- **Zahlen und Überzahl:** Gleichstufige Gruppen sind der eigentliche Prüfstein (Forschung E Beleg 03 §4). Die Verteidigungsuntergrenze von 10 % hält Horden niedriger Ränge gefährlich.
- **Ökologie bestimmt Signaturen:** Rudel sind Rudel, Bären stürmen an, Spinnen haben Netze. Seltene Individuen tragen ein Merkmal (MON-07). Reichsbesonderheiten kommen aus dem Vorrat (G).
- **Begegnungen bleiben verteilt** (M1, ENT-99), die Gegnerzahl je Abschnitt bleibt überwiegend bei 1–2 (ENT-165). Signaturen ersetzen HP-Aufblähung, nicht Begegnungen.
- **Gefahr bleibt lesbar:** Zeichen vorab (G3), Gegneranalyse (J-WAH-03), Gerüchte (B 3A), Bestiarium aus Spielerwissen (UI-I4).
