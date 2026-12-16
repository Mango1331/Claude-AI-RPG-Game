# Auftrag C – Gegenexperimente (synthese.md §6.e) und Abdeckungsmessungen am Korpus

Stand 2026-12-16. Es gab keine Modell- oder Netzaufrufe. Unter src/ und tests/ wurde nichts geändert, und es gab keinen Commit. Der Korpus wurde nur gelesen.

- Skripte: `experiment/trade-architecture:avereth-engine/tools/v5x/corpus/`
  - `load.mjs` lädt den Korpus.
  - `classify.mjs` ordnet die Zeilen in Klassen.
  - `x8a_shortmode.mjs`, `x8b_coverage.mjs`, `x8c_haggle.mjs`, `x9_answers.mjs`, `x_prices.mjs` und `x_kinds.mjs` sind die einzelnen Experimente.
- Ergebnisse: `experiment/trade-architecture:avereth-engine/out/v5x/corpus_{x8a,x8b,x8c,x9,prices,kinds}.json`
- Aufruf: `node tools/v5x/corpus/<skript>.mjs` im Arbeitsbaum.

## Korpus

| Teil | Züge | Quelle der Ereignisse | Quelle der Extraktor-Rohantwort |
|---|---|---|---|
| batch b16–b19 | 1204 | Referenz-Wiedergabe .301 (`tests/replay/reference/batch.json.gz`) | `answers` |
| II-B (ivo/linn/mara) | 146 | aufgezeichnete Ereignisse | Stage-Log |
| Nutzerläufe (23 Fassungen .205–.290) | 701 | aufgezeichnete Ereignisse | `extraction.raw` |

M-Nummern in den Berichten entsprechen den Chat-Indizes. Stichprobe geprüft: U30 M191, U32 M65, L59 = linn#29 und I52 = ivo#31.

## X8a Kurzmodus

**Methode.** Gemessen werden reine Handelszüge: nur Handelsbefehle oder eine HUD-Auswahl `trade.*`/Gildenanmeldung, wahlweise zusätzlich ein lokales `go`. Für jeden Zug zählen die vom Extraktor gelieferten Zeilen mit Nichthandelsfakten aus der N5-Menge:

- Q – Quest
- B – Beziehung bzw. Erinnerung mit regard
- O – Ort
- P – neue Person
- J – erzähltes Objekt

Primärmaß ist der Anteil der Züge mit einer **behaltenen** N5-Zeile, also nicht abgelehnt. Abgelehnt gilt eine Zeile nur bei gleichem seq **und** gleichem Typ.

**Zahlen.** 125 reine Handelszüge, davon 110 mit Extraktor.

| Maß | Ergebnis |
|---|---|
| Primärmaß (behaltene N5-Zeile) | 25/110 = 22,7 % |
| roh | 33 = 30 % |
| angewandte Ereignisse | 19 = 17,3 % |
| weit (mit Fakten/Fäden) | 49 = 44,5 % |

- Klassenverteilung: P 10, B 12, O 6, J 2, Q 1.
- Händisch annotiert (ANNOT im Skript): echt 12 = 10,9 %; echt + Grenzfall 19 = 17,3 %; echt **und** angewandt 7 = 6,4 %.
- Je Korpus: batch 25,4 %, II-B 0/4, Nutzer 17 %.

**Grenzen.**
- Viele Nutzer-Handelszüge sind Gildengebühren.
- Die II-B-Stichprobe ist sehr klein.
- Die Klassengrenzen für Erinnerungen und Fakten sind eine Ermessensfrage.

**Urteil: STOPP.** Erfolg (≤ 3 %) wird in keiner Lesart erreicht. Stopp (> 10 %) gilt im Primärmaß und in der händischen Lesart „echt“. Der Kurzmodus wird verworfen. Die V1-Vorgabe, dass der Extraktor immer läuft, bleibt.

## X8b Katalogabdeckung

**Methode.** Jede erzählte Verkaufszeile (offer.created, ohne Kanon, Lager und Gebot) und jede Freitextabsicht (buy/pay) wird gegen den DEMO-Katalog `content/v5x_market.json` geprüft. Es gibt drei Stufen:

- Z – eine Katalogzeile passt.
- K – keine Zeile, aber die Preisregel deckt die Klasse (Enginepreis oder Tabellenklasse).
- A – außerhalb.

Kategorien: Standardware, Dienst, Ausrüstung, Unikat. Die Wortlisten beziehen sich nur auf Warennamen.

**Zahlen.**

| Bereich | n | Z | K | A | außerhalb Zeile | außerhalb Klasse |
|---|---|---|---|---|---|---|
| Angebote | 151 | 62 | 76 | 13 | 58,9 % | 8,6 % |
| Freitext | 31 | 28 | 1 | 2 | 9,7 % | – |
| zusammen | 182 | – | – | – | **50,5 %** | **8,2 %** |

Bei den Freitextabsichten waren 5 ausgeschlossen: 2 Gildengebühren und 3 freie Zahlungen.

| Kategorie | n | Z | K | A |
|---|---|---|---|---|
| Dienst | 87 | 78 | 3 | 6 |
| Ausrüstung | 34 | 3 | 31 | 0 |
| Unikat | 46 | 1 | 38 | 7 (Skillsteine) |
| Standardware | 15 | 8 | 5 | 2 |

- Ankaufsgebote: Die Resale-Regel deckt 93/98 bekannte Objekte. Die 5 Lücken sind Altdaten aus der Kupferzeit.
- Rudd-Kalibrierung 3/8 reproduziert.

**Grenzen.**
- Die Synonymlisten sind händisch gesetzt.
- Die Nutzerläufe haben kaum erzählte Angebote.
- `x8b_coverage.mjs` liest `src/v5x/market.js`, das der Bau-Agent parallel ändert. Bei erneutem Lauf kann sich das Ankaufsergebnis verschieben.

**Urteil.**
- Gegen Katalogzeilen ist der Erfassungsweg **Pflicht** (50,5 % > 25 %).
- Gegen Klassen ist er ein **Randfall** (8,2 % < 10 %).
- Wer Unikate behalten will, braucht die Erfassung: A plus Unikat-K ergibt rund 29 %.

## X8c Feilschgefühl

**Methode.**
- Spielerseite: 8 Feilschzüge, händisch gelesen. Gezählt wird ein erneutes Gebot auf dieselbe Ware am selben Spieltag.
- Gegenseite: offer.created, gruppiert nach Lauf, Verkäufer, Richtung, vollem Warenschlüssel und Tag.

**Zahlen.**
- Wiederholungen: 3/8 = 37,5 %. Alle 3 folgen auf gescheiterte A0-Buchungen (b17-warrior#145 und #147, b18-rogue#195). Bewusstes Nachfeilschen kam in 0/5 Fällen vor.
- Gegenseite: 4 von 176 Gruppen wurden mehrfach bepreist (2,3 %), dabei bewegte sich der Preis nicht.
- Von Hand gefundene Aufwärtsbewegungen bei fast gleichen Losen: U30 37→39→42 und U287a 42→45 (nur in der Erzählung).

**Grenzen.** n = 8; die Klassierung ist vollständig händisch.

**Urteil.** Die Schwelle von 20 % ist formal überschritten, aber die Ursache ist eine andere. Der Korpus trägt die Option „zweiter Wurf mit Malus“ nicht. U4 bleibt offen und braucht eine Live-Probe.

## X9 V2-Kernpunkt

**Methode.** Händische Annotation von 11 NSC-Äußerungen gegen die offenen Vorschläge:

- T88 (U30 M192–M198)
- L59/L61 (linn)
- I52 (ivo)
- U32 M64–M68

Je Äußerung wird geprüft:

- Z – zuordenbar zu genau einem offenen Vorschlag
- W – einwertig

Alle Belege sind wörtlich im Skript UNITS erfasst. **Das ist vollständig händische Annotation.**

**Zahlen.**

| Lesart | Ergebnis |
|---|---|
| streng (Z ∧ W) | 3/11 = 27,3 % |
| nur Antworten auf einen offenen Spielerzug | 3/7 = 42,9 % |
| großzügig | 8/11 = 72,7 % |

Ursachen:
- Der NSC nennt Alternativen (M192, M196, U32 M64, M66).
- Bezüge auf bereits geschlossene Geschäfte (L68, L71, U32 M68).
- Die Abhängigkeit in M198.

**Urteil: STOPP** (< 90 %). Es gilt die strikte V2-Rückfallregel: Jede NSC-Antwort wird ein Vorschlag, und der Spieler muss zustimmen.

## Zusatz Preisstreuung

**Methode.** Gegenstand sind die erzählten Verkaufspreise. Der Preis je Zeile wird in dieser Reihenfolge bestimmt, wie in V3:

1. reported_gold
2. genau eine Goldangabe in `said`
3. price_gold, außer die Engine hat den Preis gesetzt

Referenzen:
- Ausrüstung: `gearRetailPrice(profile)`.
- Tränke und Skillsteine: `value_gold`.
- Unterkunft, Mahlzeit, Grundware, Dienst: Tabellenwerte, einmal aus dem DEMO-Katalog und einmal aus dem V3-Vorschlag. **Beide sind nicht freigegeben (U3 offen).**

Bänder ×0,5–×2 und ×0,6–×1,6, jeweils ohne und mit Schlupf ±1 Gold.

Ausgeschlossen:
- 6 Kupferzeitzeilen
- 1 Zeile ohne eindeutigen Preis
- 6 Zeilen ohne Referenz, z. B. Schärfen oder Handtuch

**Zahlen.**

V3-P7-Nachbau (batch und II-B, Referenz .301):

| Band | Nachbau | V3 P7 (Referenz .292) |
|---|---|---|
| [0,6;1,6] ±1 | 40/96 = 41,7 % | 38/92 |
| [0,5;2] ±1 | 54/96 = 56,3 % | 51/92 |

Die frühere Messung ist damit reproduziert.

Erweitert (138 Zeilen mit DEMO-Referenz):

| Band | Anteil |
|---|---|
| ×0,5–2 | 59,4 % |
| ×0,6–1,6 | 32,6 % |
| ×0,5–2 mit Schlupf | 61,6 % |
| ×0,6–1,6 mit Schlupf | 49,3 % |

Unter dem Band liegen 18 Zeilen, darüber 38. Der Median des Verhältnisses ist 1,5.

Je Kategorie (DEMO-Referenz):

| Kategorie | ×0,5–2 | ×0,6–1,6 |
|---|---|---|
| Ausrüstung | 33/70 = 47 % | 27 % |
| – davon Standard | 58 % | 42 % |
| – davon kreativ | 37 % | 14 % (Median ×2) |
| Skillsteine | 3/7 | 2/7 |
| Unterkunft | 14/23 = 61 % | 39 % (mit Schlupf 61 %) |
| Mahlzeit | 16/16 = 100 % | 38 % (mit Schlupf 100 %) |
| Grundware | 9/12 = 75 % | 50 % |
| Dienst | 7/10 = 70 % | 30 % (mit Schlupf 70 %) |

Mit der V3-Tabelle sind die Werte für die Tabellenwaren niedriger, z. B. Mahlzeit 56 % statt 100 %.

**Grenzen.**
- Bei Tabellenwaren hängt das Ergebnis an Tabellenwerten, die nicht freigegeben sind. Das ist teilweise zirkulär.
- Bei kleinen Summen (Referenz 1–2 Gold) lässt das Band ×0,5–2 bzw. ±1 fast jeden Preis durch.
- Standardausrüstung war in den Batch-Läufen als Marktliste im Prompt sichtbar und ist daher keine freie Erzählung.

**Urteil.** Die Annahme „das Band greift selten“ ist erneut widerlegt. Ausrüstung und Unikate liegen zu mehr als 50 % außerhalb von ×0,5–2, kreative Ausrüstung zu 86 % außerhalb von ×0,6–1,6. Ein festes Band bei Ausrüstung würde ständig greifen. Bei kleinen Diensten greift es kaum.

## Zusatz Handelsarten

**Methode.**
- Sicht A, gebucht: alle transaction.completed. Für batch werden die **aufgezeichneten** Ereignisse genutzt; die Wiedergabe .301 dient zum Vergleich.
- Sicht B, versucht: Spielerzüge mit Handelsabsicht.
- Einordnung: pay, give und Geld-other ohne Angebot wurden **händisch** eingeordnet (21 Züge, MANUAL im Skript). Alles andere ist mechanisch.

**Zahlen.**

Gebucht (n = 183):

| Art | Anzahl | Anteil |
|---|---|---|
| Questlohn | 62 | 33,9 % |
| Gildengebühr | 35 | 19,1 % |
| Verkauf | 27 | 14,8 % |
| Kauf | 20 | 10,9 % |
| Unterkunft | 17 | 9,3 % |
| Dienst | 11 | 6,0 % |
| Mahlzeit | 7 | 3,8 % |
| Questlohn-Teilung | 5 | – |
| freie Zahlung | 2 | – |
| Geschenk | 1 | – |

Das eine „Geschenk“ (U270#47) ist in der Sache ein Fund.

Ohne Questlohn und Gilde bleiben 81 Handelsbuchungen:

| Art | Anteil |
|---|---|
| Verkauf | 33 % |
| Kauf | 25 % |
| Unterkunft | 21 % |
| Dienst | 14 % |
| Mahlzeit | 9 % |
| freie Zahlung | 2,5 % |
| Geschenk | 1 % |

- Kombinationen in einer Buchung: 4 (4,9 %). Zusammen mit gebündelten Einzelzeilen wie „Bett mit Frühstück“ sind es 10/81 = 12,3 %.
- Züge mit Kauf und Verkauf zugleich: 3.

Versucht (225 Züge):

| Art | Anteil |
|---|---|
| Verkauf | 34,2 % |
| Gildengebühr | 28,4 % |
| Unterkunft | 16 % |
| Kauf | 10,2 % |
| Dienst | 9,3 % |
| Mahlzeit | 4,9 % |
| freie Zahlung | 1,8 % (4) |
| Geschenk | 1,3 % (3) |
| Kombination | 5,8 % |
| offer.decline | 8 Züge |

Nebenbefund: Die Wiedergabe .301 bucht in 3 Fällen dasselbe Angebot zweimal (offer.t68.4, t184.14, t162.13). Der historische Lauf tut das nicht. Außerdem zahlt die Wiedergabe in batch fast keinen Questlohn (1 statt 31).

**Grenzen.**
- Die Art wird aus Zeilenart und Wortlisten abgeleitet.
- 2 Buchungen ohne Angebotszeilen werden aus dem Buchungstext eingeordnet.
- Die Nutzerläufe enthalten viele Gildengebühren.

**Urteil.**
- Kauf, Verkauf und Unterkunft/Mahlzeit/Dienst tragen den Handel.
- Freie Zahlung und Geschenk sind selten (≤ 2,5 %), kommen aber vor, z. B. Entschädigung, Anteil, Erpressung.
- Kombinationen kommen bei rund 5–12 % der Buchungen vor. Ein Modell mit genau einer Zeile pro Buchung reicht deshalb nicht.
