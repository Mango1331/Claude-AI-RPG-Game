# 09 · Gestufter Umsetzungsvorschlag

[Bericht](README.md) · [08 Nutzerentscheidungen](08_NUTZERENTSCHEIDUNGEN.md) · [10 Prüfung](10_PRUEFUNG.md)

**Kurzfassung**

- Fünf Stufen plus ein bezahlter Folgelauf. Jede Stufe ist einzeln lauffähig, einzeln abnehmbar und per Revert
  rückbaubar. Keine Stufe braucht einen Ruleset-Wechsel. Stufe 3 braucht einen Vertragsschnitt.
- **Stufen 0–2 brauchen kein Modellvertrauen.** Sie beheben B03, B07, die doppelte Händlererkennung, die zwei
  GEAR-MARKET-Texte, die Tresensperre und die Preisdivergenz beim Beuteverkauf.
- **Stufe 3** stellt die Zustimmung von Worterkennung auf Zeilenbezug um und baut den größten Teil des Altcodes ab. Sie
  hängt am Folgelauf; für einen schwachen Planner ist der Rückfall vorab festgelegt.
- Dies ist ein Vorschlag. Die Umsetzung braucht einen eigenen Auftrag nach GPT-Gegenreview und Nutzerentscheidung.
  Zeilen- und Tokenzahlen sind Schätzungen [E] ([07](07_KOMPLEXITAETSABBAU.md)).

## Übersicht

| Stufe | Inhalt | Gate | Abbau [E] | Risiko |
|---|---|---|---|---|
| 0 · Fakten und Aufräumen | enges Eigentum, Warenklasse am Objekt, ein GEAR-MARKET-Text, ein Goldhelfer mit Invariante, Schutzfälle | H1, H5, H17; Fehlermenge = Basis | ≈ 80–150 Zeilen | gering |
| 1 · Ein Buch, sichtbare Preise | eine Händleridentität, ein Angebotsbuch für alle, Preisschild, Ankaufsfenster, `stock: ample`, lokale Quittung, `pay` direkt | H8, H10, H11, H13, H14, H15, H18 | ≈ 200–450 Zeilen, 17 Regex, 9 Wortlisten | mittel |
| 2 · Richtpreise als Daten | Tabelle, Preisbindung für Ware mit Profil, Faktoren, Fähre | H6, H7, H22 | wenig Code; Erzählerpreise für Standardware entfallen | gering |
| Folgelauf X-live | Planner-, Erzähler- und Extractor-Treue messen | H3 (bezahlt, gesonderter Auftrag) | – | – |
| 3 · Zustimmung über Zeilenbezug | Planner liefert Zeile, Menge, Richtung; keine Abbuchung nach der Erzählung; offene Positionen | H2, H4, H12, H16; Folgelauf bestanden | ≈ 900–1.800 Zeilen, ≈ 240 Heuristiktests nach Abnahme | hoch (Modelltreue) |
| 4 · Erweiterungen | Feilschwurf, Atlas-Läden, Regionen, besondere Händler, Auftragsarbeit, Wirkungen | H9, H19, H21, ENT-498-Fachplan | – (nur Inhalt) | gering bis mittel |

## 1 · Stufe 0: Fakten und Aufräumen

**Inhalt**
- **Enges Eigentum** (H17): `owner` als Faltfeld; das Nehmen einer Sache ist gesperrt, wenn der Spieler sie schon
  besaß (`had_pc`) und der Eigentümer lebt (`src/v4/commands.js` TAKE, eine Bedingung).
- **Warenklasse und Profil am Objekt**, aus der Angebotszeile übernommen. Ankauf, SUPPLY und Rückkauf lesen das Objekt.
  Die Namensabgleiche (`wareOnSale`, `displayedWare`, `sameWant`, `sameArticle`) werden dadurch teilweise entbehrlich.
- **Ein GEAR-MARKET-Text** statt zwei (`src/v4/items.js:259-296`). Heute weichen die Werte ab: Der Stab hat im Text für
  den Erzähler 10/14/18/22, im Katalog 6/8/10/12 (Gutachten Einfachheit).
- **Ein Goldhelfer** für Lohn, Gebühr und Direktzahlung. Die Ereignisse bleiben byte-gleich. Dazu wird „Kopf = Posten“
  als Prüfung in den mechanischen Invarianten ergänzt.
- **Schutzfälle** aus `tests/v5x` übernehmen (B03, B07, S0a, S0b, F11–F25 im A0-Arm), als neue Tests. Historische Tests
  werden nicht angepasst.

**Gate**
- H1, H5, H17.
- `npm test` (`current`) zeigt dieselbe Fehlermenge wie die Basis.
- Offline grün: B03 geschützt, S0a und S0b frei, B07 ohne Namensidentität.
- Replay gleich, bis auf Züge mit Ausrüstungsmarkt (neuer Text); diese neu abnehmen.

**Risiko:** gering. Abgeleitete Felder, keine neuen Ereignistypen.

## 2 · Stufe 1: Ein Buch, sichtbare Preise

**Inhalt**
- **Eine Händleridentität** (`tradeOf`): eine Funktion liest ein typisiertes Gewerbe-Feld von Person, Ort oder Atlas.
  Sie ersetzt die drei getrennten Erkennungen in `counter.js`, `settlement.js` und `items.js`. Die Wortlisten stehen
  anfangs nur noch an dieser einen Stelle; sie fallen in Stufe 3, wenn das Feld trägt (H18).
- **Ein Angebotsbuch** (R2): `s.offers` plus `counterQuotes`, gelesen von HUD, Tresen, Planner (`OFFERS`) und dem
  Erzähler (nur der Händler im Fokus, H13).
- **Preisschild** (H11): deutsche Systemzeile der Engine unter der Antwort am Händler, auf Basis von `offerCard`.
- **Ankaufsfenster** für Beute und Ausrüstung (H8) in HUD und Freitext gleich. Erzählergebote für Beute entfallen.
- **`stock: ample`** (H10): Tresensperre (`counter.js:69-74`), Nachschub zum alten Erzählerpreis und das Verdrängen des
  Regals durch einen Erzählerpreis (`counter.js:137-154`, `181`, `201`) entfallen.
- **Lokale Quittung** bei reinem Klick in beiden Oberflächen; der nächste erzählte Zug bekommt die Geschäfte seither als
  kurzen Block (H14).
- **`pay` direkt** bei genau einer Goldzahl und einem Empfänger (H15); die Karte bleibt nur für „Betrag unklar“.

**Gate**
- Die Entscheidungen der Stufe ([08](08_NUTZERENTSCHEIDUNGEN.md#bedarf-je-stufe)).
- Fehlermenge = Basis.
- Offline: L14, T88, L61 und S1 ohne Abweichung zwischen Preisschild und Buchung bei einem treuen Erzähler. Ein Verkauf
  nach gezeigtem Ankaufspreis bucht in einem Zug.
- Replay der Handelszüge neu abnehmen.
- Das stille Überschreiben in `world.js:5336-5372` bleibt in dieser Stufe; es fällt erst, wenn der Folgelauf die
  Preistreue des Erzählers zeigt.

**Risiko:** mittel. Replay-Abweichungen in Handelszügen. Das Preisschild kann den Erzählfluss stören. Ein Erzähler mit
abweichender Zahl wird sichtbar: ehrlicher als heute, aber ein Immersionsbruch.

## 3 · Stufe 2: Richtpreise als Daten

**Inhalt**
- Richtpreistabelle (H7) mit 15–40 freigegebenen Einträgen.
- `priceOf(profil, händler, ort)` = Richtpreis × Qualität × Händlerfaktor × Regionalfaktor. Faktoren sind Daten und
  stehen anfangs auf 1.
- Preisbindung für Ware mit Profil wird sichtbar (H6, ENT-439 angepasst).
- Sonderzeilen (`special`, Bestand 1) für seltene Ware.
- Fährpreis auf der Reiseoption, mit `go` gebucht; Mahlzeit als Tabellenzeile (H22).

**Gate:** H6, H7, H22. Balancing-Durchsicht: Rüstung ist heute billiger als die common-Waffe zu 80
(Gutachten Einfachheit).

**Risiko:** gering, vor allem Balancing und Inhaltspflege.

## 4 · Stufe 3: Zustimmung über Zeilenbezug

**Inhalt**
- Der Planner liefert für Handel nur Zeilenbezug, Menge und Richtung, für Zahlungen `pay` mit Betrag. Er nennt nie einen
  Preis.
- Gebucht wird im Spielerzug, wenn der Preis gezeigt oder genannt wurde; sonst ein vorbefüllter Knopf (H12). Ein reiner
  Fragesatz bucht nicht.
- **Nach der Erzählung verlässt nichts den Spieler** (H16). Bedingte Käufe, Gebote und Abschlüsse werden Zeilen.
  Erzählte, ungebuchte Übergaben werden offene Positionen mit Knopf.
- Ein Korb je Gegenpartei, atomar, Verkauf vor Kauf.
- Wort-Zustimmung, Kartenpfade außer „Betrag unklar“ und die Buchungen nach der Erzählung entfallen
  ([07](07_KOMPLEXITAETSABBAU.md#stufe-3)).
- Vertragsschnitt (`CONTRACT_SINCE`) für neue Kampagnen; eine Version lang läuft der Altpfad hinter einem Schalter
  (H4).

**Gate**
- H2, H4, H12, H16.
- **Folgelauf bestanden** mit den Schwellen aus [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle).
- Natürliche Abnahme nach §13.10 mit 0 P.
- Die Heuristiktests des Altpfads werden erst nach der Abnahme gelöscht (ENT-415), nicht angepasst.

**Rückfall:** Liegt die Planner-Treue unter 90 %, wird Stufe 3 so geschaltet, dass Freitext nur Knöpfe und Quoten
erzeugt. Die Architektur bleibt; es ändert sich nur der Schalter.

**Risiko:** hoch, weil Modelltreue. Rest-P aus der Wahl des Planners bleibt möglich, ist aber sofort sichtbar und per
Edit oder Swipe heilbar.

## 5 · Stufe 4: Erweiterungen

Alles Neue wird eine Zeilenquelle oder ein Objektfeld, nie ein neuer Buchungsweg.

- Feilschwurf (H9-A) nach einer Spielprobe.
- Atlas-Dienstadressen als bekannte Läden (H19).
- Händler- und Regionalfaktoren, besondere Händler mit Sortiment und Ankaufsquote als Daten.
- Auftragsarbeit als Zeilenart `commission` (ENT-497) nach dem gemeinsamen Fachplan (ENT-498, H21).
- Wirkung von Mahlzeiten, Rückgabe zum Kaufpreis als mögliche Ergänzungen.

## 6 · Bezahlter Folgelauf X-live

Nur ein Vorschlag, nicht ausgeführt. Er braucht einen gesonderten Auftrag (ENT-416). Modell wie im Produkt
(GLM-5.3-Flash `low` in allen Rollen). Die drei Gutachten schlugen Läufe zwischen etwa 300 und 600 Aufrufen vor
([analyse/neubewertung/](analyse/neubewertung/)). Zusammengeführt:

| Teil | Inhalt | Umfang | Messgrößen |
|---|---|---|---|
| X-live-1 Planner | die 225 Spielerzüge mit Handelsabsicht aus dem Korpus und etwa 60 gezielte Sätze (Preisfragen, Mengen, Verkauf gegen Kauf, zwei Zahlen, „deal“ ohne Betrag); je Satz ein Planner-Aufruf mit dem neuen `OFFERS`-Block auf rekonstruiertem Zustand; Soll vorher von Hand annotiert | ≈ 285 Aufrufe | Treue bei Zeile, Menge, Richtung; Frage als Kauf; `pay`-Betrag |
| X-live-2 Erzähler | 8 Szenen: Preis nennen, BOOKED, NOT BOOKED, Quote, abgelehntes Gebot, Unikat, unbezahlte Übergabe, Markt mit Fokus-Händler | ≈ 40–60 Aufrufe | Engine-Preis genannt; Übergabe trotz NOT BOOKED; erfundene Preise für Engine-Ware |
| X-live-3 Extractor | auf den Antworten von X-live-2 | ≈ 40–60 Aufrufe | Gewerbe beim Erstkontakt; Erfassung von Unikaten; Meldung offener Positionen |
| X-live-4 (optional, nach Stufe 1) | eine kurze natürliche Sitzung mit etwa 30 Handelszügen | ≈ 100 Aufrufe | Zusatzzüge je Handel ≤ A0; 0 stille D; wird das Preisschild wahrgenommen? |

Die Schwellen und ihre Folgen stehen in [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle). Zum Vergleich der
Größenordnung: Die Kontextforschung bewertete 390 Extractor-Läufe über den Produktpfad
([../AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md](../AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md)).

## 7 · Abstimmung mit anderen Vorhaben

- **Gemeinsamer Fachplan Kampf, Handel, Ausrüstung (ENT-498):** Stufen 0–2 berühren ihn nicht. Auftragsarbeit,
  Effektpreise und Wiederverkauf von Unikaten gehören in den Fachplan; die Leitplanken stehen in [06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498).
- **Kampfforschung:** Beute aus Engine-Kämpfen geht ohne Erfassung ins Ankaufsfenster. Der kompakte Block für den
  Erzähler (H14) folgt demselben Muster wie `combat_since`.
- **Kontextforschung:** Die Wartezeit hängt vor allem an der Ausgabelänge, nicht an der Eingabe. Für das Tempo zählen
  daher vermiedene Bestätigungszüge mehr als eingesparte Prompt-Tokens.
- **Bestandsfehler .301:** Die 19 Fehlschläge in Reise, Ort, PULSE und Kontext sind unabhängig vom Handel. Jede Stufe
  misst gegen diese Basis, bis sie behoben sind.
