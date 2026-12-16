# 09 · Gestufter Umsetzungsvorschlag

[Bericht](README.md) · [08 Nutzerentscheidungen](08_NUTZERENTSCHEIDUNGEN.md) · [10 Prüfung](10_PRUEFUNG.md)

> **Stand 17.12.2026:** Für die Umsetzung gilt der Stufenplan in [11 Fachplan §7](11_FACHPLAN_IMPLEMENTIERUNG.md#7--stufenplan-mit-abbau-alter-handelslogik-aufgabe-1).
> Er weicht hier ab: kein Parallelbetrieb (Spielstandsregel), Überschreiben schon in Stufe 1, Folgelauf verkleinert auf
> etwa 390 Aufrufe ([11 §1.3](11_FACHPLAN_IMPLEMENTIERUNG.md#13-korrekturen-am-eigenen-bericht)).

**Kurzfassung**

- Fünf Stufen plus ein bezahlter Folgelauf. Jede Stufe ist einzeln lauffähig, hat eigene Abnahme- und Abbruchkriterien
  und ist per Revert rückbaubar. Keine Stufe braucht einen Ruleset-Wechsel. Stufe 3 braucht einen Vertragsschnitt.
- **Stufen 0–2 brauchen keinen Folgelauf und keine neue Planner-Buchung von Ware.** Sie beheben B03, B07, die dreifache
  Händlererkennung, die zwei GEAR-MARKET-Texte und die Preisdivergenz beim Beuteverkauf.
- Stufe 0 braucht kein Modellvertrauen. Die Stufen 1 und 2 brauchen es an drei Stellen:
  - `pay` direkt (Stufe 1): Der Empfänger kommt aus dem Planner. Bis zum Folgelauf bleibt `pay` an NSC deshalb
    gesichert (§2).
  - die Preistreue des Erzählers zu Engine- und Tabellenpreisen: Eine abweichende Zahl wird durch das Preisschild
    sichtbar.
  - die Gewerbeerkennung neuer Personen (Stufe 1): Fehlt das Feld, entsteht N, nicht P (H18).
- Stufen 0–2 berühren Eigentum, Warenklasse und Ankaufspreis und damit ENT-498. Sie werden mit dem gemeinsamen Fachplan
  abgestimmt oder ausdrücklich als vorgezogen freigegeben ([08](08_NUTZERENTSCHEIDUNGEN.md) H21).
- **Stufe 3** stellt die Zustimmung von Worterkennung auf Zeilenbezug um und baut den größten Teil des Altcodes ab. Sie
  hängt am Folgelauf; für einen schwachen Planner ist der Rückfall vorab festgelegt.
- Dies ist ein Vorschlag. Die Umsetzung braucht einen eigenen Auftrag nach GPT-Gegenreview und Nutzerentscheidung.
  Zeilen- und Tokenzahlen sind Schätzungen [E] ([07](07_KOMPLEXITAETSABBAU.md)).

## Übersicht

| Stufe | Inhalt | Gate (vorher) | Abnahme | Abbau [E] | Risiko |
|---|---|---|---|---|---|
| 0 · Fakten und Aufräumen | enges Eigentum, Warenklasse am Objekt, ein GEAR-MARKET-Text, ein Goldhelfer mit Invariante, Schutzfälle | H1, H5, H17, H21; Basis auf dem Ausgangsbuild neu gemessen | Fehlermenge = Basis; Schutzfälle grün; Replay gleich bis auf Ausrüstungsmarkt | ≈ 25–75 Zeilen | gering |
| 1 · Ein Buch, sichtbare Preise | eine Händleridentität, ein Angebotsbuch für alle, Preisschild, Ankaufsfenster, `stock: ample`, lokale Quittung, `pay` direkt | H8, H10, H11, H13, H14, H15, H18; Doppelbuchungsschutz und Zwischenzustand geklärt (§2) | Fehlermenge = Basis; Schutzfälle grün; Originalfälle ohne Abweichung; Replay der Handelszüge neu abgenommen | ≈ 200–320 Zeilen; 20 Händlermuster an einer Stelle gebündelt | mittel |
| 2 · Richtpreise als Daten | Tabelle, Preisbindung für Ware mit Profil, Faktoren, Fähre | H6, H7, H22 | Fehlermenge = Basis; Schutzfälle grün; Werte freigegeben; Replay der Tabellenzüge neu abgenommen | kaum Code; Erzählerpreise für Standardware entfallen | gering |
| Folgelauf X-live | Planner-, Erzähler- und Extractor-Treue messen; Planner mit A0-Vergleichsarm | H3 (bezahlt, gesonderter Auftrag); Planner-Anweisung der Stufe 3 offline fertig | Schwellen aus [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle) | – | – |
| 3 · Zustimmung über Zeilenbezug | Planner liefert Zeile, Menge, Richtung; keine Abbuchung nach der Erzählung; offene Positionen; das nachträgliche Preisüberschreiben fällt | H2, H4, H12, H16; Folgelauf bestanden | natürliche Abnahme mit 0 P und ≥ 95 % unmittelbar erfolgreich; Fehlermenge = Basis; Schutzfälle grün | ≈ 900–1.800 Zeilen; Wortmuster −115 bis −150; bis ≈ 240 Heuristiktests nach Abnahme (Obergrenze) | hoch (Modelltreue) |
| 4 · Erweiterungen | Feilschwurf, Atlas-Läden, Regionen, besondere Händler, Auftragsarbeit, Wirkungen | H9, H19, H21, ENT-498-Fachplan | je Erweiterung: Fehlermenge = Basis, Schutzfälle grün; Feilschwurf nach Spielprobe | – (nur Inhalt) | gering bis mittel |

Die Abbauzahlen stammen aus [07](07_KOMPLEXITAETSABBAU.md) §2 und §7. Die 20 Händlermuster (18 Literale, 2 `RegExp()`)
stehen nach Stufe 1 nur noch in `tradeOf` und fallen in Stufe 3. Die 9 Wortlisten aus `rules.json` liest die
Händlererkennung dann nur noch dort; Gewerbesuche und Szenenbild lesen sie weiter ([07](07_KOMPLEXITAETSABBAU.md) §4).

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
- **Schutzfälle** aus `tests/v5x` als neue Tests gegen A0. Übernommen werden:
  - die Originalfälle B03, B07, I52, I265, L14, L61, L77 und T88;
  - S0a und S0b;
  - die Fehlfassungen F1–F25, soweit sie in der empfohlenen Linie vorkommen. F8, F16 und F25 betreffen den verworfenen
    Vorschlag, F24 den Feilschwurf.

  Einen A0-Arm gibt es bisher nur für F1–F6, F9–F11, F14, F15, F18, F19, S0a und S0b (`daten/fault_matrix.json`,
  `daten/adversarial_matrix.json`). Für die übrigen Fehlertypen sind die A0-Fassungen neu zu schreiben. Historische
  Tests werden nicht angepasst.

**Gate (vorher)**
- H1, H5, H17 und H21 (Vorziehen vor dem gemeinsamen Fachplan).
- Neue Basis: Die 19 Bestandsfehler sind auf .301 gemessen (`daten/baseline_301_failures.txt`). Der Ausgangsbuild
  (heute .302) ändert `src/context.js` (Erinnerungsfilter für Wegbefehle) und wurde nur mit gezielten Tests geprüft.
  Vor Stufe 0 läuft deshalb die volle Suite (Profil `current`) auf dem Ausgangsbuild; ihre Fehlermenge wird als Basis
  festgeschrieben.

**Abnahme**
- Die volle Suite zeigt dieselbe Fehlermenge wie die Basis. Damit ist die enge Eigentumsregel erstmals im Produkt
  gemessen; die beiden Offline-Proben liefen nur in Kopien ([08](08_NUTZERENTSCHEIDUNGEN.md) H17).
- Schutzfälle grün: B03 geschützt, S0a und S0b frei, B07 ohne Namensidentität.
- Replay gleich, bis auf Züge mit Ausrüstungsmarkt (neuer Text); diese neu abnehmen.

**Abbruch und Rückbau:** Ein neuer Fehler in der Suite, ein roter Schutzfall oder eine Replay-Abweichung außerhalb der
Ausrüstungszüge stoppt die Übernahme. Rückbau per Revert; die Felder sind abgeleitet, gespeicherte Kampagnen brauchen
keine Migration.

**Risiko:** gering. Abgeleitete Felder, keine neuen Ereignistypen.

## 2 · Stufe 1: Ein Buch, sichtbare Preise

**Inhalt**
- **Eine Händleridentität** (`tradeOf`): eine Funktion liest ein typisiertes Gewerbe-Feld von Person, Ort oder Atlas.
  Sie ersetzt die drei getrennten Erkennungen in `counter.js`, `settlement.js` und `items.js`. Für die
  Händlererkennung stehen die 20 Muster und die Wortlisten anfangs nur noch an dieser einen Stelle; sie fallen in
  Stufe 3, wenn das Feld trägt (H18). Gewerbesuche und Szenenbild lesen die Wortlisten weiter.
- **Ein Angebotsbuch** (R2): `s.offers` plus `counterQuotes`, gelesen von HUD, Tresen, Planner (`OFFERS`) und dem
  Erzähler (nur der Händler im Fokus, H13).
- **Preisschild** (H11): deutsche Systemzeile der Engine unter der Antwort am Händler, auf Basis von `offerCard`.
- **Ankaufsfenster** für Beute und Ausrüstung (H8) in HUD und Freitext gleich. Erzählergebote für Beute entfallen.
- **`stock: ample`** (H10): Der Nachschub zum alten Erzählerpreis (`counter.js:137-154`) entfällt. Das Verdrängen des
  Regals durch einen Erzählerpreis (`counter.js:181`, `201`) entfällt mit dem einen Angebotsbuch.
- **Zwischenzustand bis Stufe 2 bzw. 3:** Ohne Verdrängung können für dieselbe Ware zwei Zeilen mit zwei Preisen im
  Buch stehen, eine erfasste Erzählerzeile und eine Engine-Zeile; Planner (`OFFERS`) und Preisschild sehen beide. Die
  Preisbindung (H6) kommt erst in Stufe 2, und der Extractor erfasst Erzählerangebote für Engine-Ware bis Stufe 3 weiter;
  das Überschreiben greift nur bei F-Ausrüstung, nicht etwa bei Tränken. Welche Zeile die A0-Wort-Zustimmung dann
  bindet, ist offen. Zwei Auswege: Die Verdrängung bleibt bis zur Preisbindung in Stufe 2, oder die Erfassungssperre für
  Ware mit Engine-Zeile (im Prototyp K7) kommt schon in Stufe 1. Das ist vor Stufe 1 festzulegen.
- **Tresensperre** (`counter.js:73`): Sie hängt nicht am Bestand, sondern an offenen Kauf- und Verkaufsentscheidungen
  (WANTS). Sie wird in dieser Stufe gesondert verengt oder fällt mit WANTS in Stufe 3; die Gutachten sind darin uneins
  ([08](08_NUTZERENTSCHEIDUNGEN.md) H10).
- **Lokale Quittung** bei reinem Klick in beiden Oberflächen; der nächste erzählte Zug bekommt die Geschäfte seither als
  kurzen Block (H14). Dazu gehört der Doppelbuchungsschutz aus der Kampfforschung (§7).
- **`pay` direkt** bei genau einer Goldzahl und einem Empfänger (H15); die Karte bleibt nur für „Betrag unklar“. Den
  Betrag sichert der Spielertext, den Empfänger wählt der Planner. Bis X-live-1 den Empfänger misst, bleibt `pay` an NSC
  hinter einer Karte, oder ein Wächter prüft, dass der Spielertext den Empfänger nennt. Der Wächter wäre ein neuer
  Namensabgleich (Worterkennung) und nur eine Übergangslösung; empfohlen ist die Karte (H15).

**Bleibt:** Das nachträgliche Überschreiben des erzählten Preises (`world.js:5336-5372`) bleibt in den Stufen 1 und 2.
Es meldet sich nur als englische Systemzeile nach der Erzählung („PRICE CONFIRMED“, `world.js:5415-5420`); Erzähler und
Prosa erfahren nichts davon. Es fällt in Stufe 3, wenn der Folgelauf die Preistreue des Erzählers zeigt, und ist dort
gezählt ([07](07_KOMPLEXITAETSABBAU.md#stufe-2)).

**Gate (vorher)**
- Die Entscheidungen der Stufe ([08](08_NUTZERENTSCHEIDUNGEN.md#bedarf-je-stufe)).
- Stufe 0 abgenommen.
- Doppelbuchungsschutz für die lokale Quittung geklärt: Der Beuteschutz der Kampfforschung ist nicht im Produkt (§7).
  Er kommt mit der Kampfintegration, die ENT-498 dem gemeinsamen Fachplan vorbehält, oder als eigener Nachbau; ein
  Nachbau ist neuer Code ([07](07_KOMPLEXITAETSABBAU.md#stufe-1)).
- Zwischenzustand zweier Zeilen für dieselbe Ware entschieden (oben).

**Abnahme**
- Fehlermenge = Basis; Schutzfälle grün.
- Offline: L14, T88, L61 und S1 ohne Abweichung zwischen Preisschild und Buchung bei einem treuen Erzähler. Ein Verkauf
  nach gezeigtem Ankaufspreis bucht in einem Zug.
- Eine lokale Quittung erzeugt im nächsten erzählten Zug keinen zweiten Stapel, auch wenn die Antwort die Ware erneut
  meldet (Gegenprobe nach dem Muster von Kampf 09 K3).
- Replay der Handelszüge neu abnehmen.

**Abbruch und Rückbau:** Replay-Abweichungen außerhalb von Handelszügen, ein neuer Fehler oder ein roter Schutzfall
stoppen die Übernahme. Rückbau per Revert. Da keine neuen Ereignistypen entstehen (H4), sollten gespeicherte Kampagnen
lesbar bleiben [vermutet, nicht geprüft]. Stört das Preisschild den Erzählfluss, lässt es sich auf HUD und Tresen
zurücknehmen (H11-B), ohne den Rest der Stufe.

**Risiko:** mittel. Replay-Abweichungen in Handelszügen. Das Preisschild kann den Erzählfluss stören. Ein Erzähler mit
abweichender Zahl wird sichtbar: ehrlicher als heute, aber ein Immersionsbruch.

## 3 · Stufe 2: Richtpreise als Daten

**Inhalt**
- Richtpreistabelle (H7) mit 15–40 freigegebenen Einträgen.
- `priceOf(profil, händler, ort)` = Richtpreis × Qualität × Händlerfaktor × Regionalfaktor. Faktoren sind Daten und
  stehen anfangs auf 1.
- Preisbindung für Ware mit Profil wird sichtbar (H6, ENT-439 angepasst).
- Sonderzeilen (`special`, Bestand 1) für seltene Ware.
- Fährpreis auf der Reiseoption, mit `go` gebucht; Mahlzeit als Tabellenzeile (H22). Die Kopplung an `go` ist nicht
  gebaut und nicht getestet. Vorher festzulegen: Verhalten bei zu wenig Gold und bei bezahlter, aber nicht angetretener
  Fahrt (§7, Reise- und Ortsarchitektur).

**Gate (vorher):** H6, H7, H22; Stufe 1 abgenommen. ENT-439, ENT-429 und ENT-417 sind angepasst oder die Ausnahme für
Ware mit Profil ist festgehalten ([08](08_NUTZERENTSCHEIDUNGEN.md) H6, H7).

**Abnahme**
- Fehlermenge = Basis; Schutzfälle grün.
- Der Nutzer gibt Tabelle und Faktoren nach einer Balancing-Durchsicht frei. Rüstung ist heute billiger als die
  common-Waffe zu 80 (Gutachten Einfachheit).
- Replay der Züge mit Tabellenware, Fähre und Mahlzeit neu abnehmen.

**Abbruch und Rückbau:** Tabelle und Faktoren sind Daten. Ohne freigegebene Werte bleibt die Stufe aus. Rückbau per
Revert; dann gelten wieder die erfassten Erzählerpreise.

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
- Das nachträgliche Überschreiben des erzählten Preises (`world.js:5336-5372`, `5405-5420`) fällt, sofern der Folgelauf
  eine Preistreue des Erzählers von mindestens 90 % zeigt. Der Erzähler bekommt den Engine-Preis dann vor der Erzählung.
- Vertragsschnitt (`CONTRACT_SINCE`) für neue Kampagnen. Der heutige Mechanismus weist ältere Kampagnen ganz ab
  („UNSUPPORTED CAMPAIGN … Start a new chat“, `src/v4/runtime.js:109-133`). Empfohlen ist deshalb: Laufende Kampagnen
  bleiben eine Version lang auf dem Altpfad, der Schalter richtet sich nach ihrem Startbuild (H4-B1). Fällt danach der
  Altpfad, werden sie wie heute abgewiesen. Die Alternative ist, sie sofort abzuweisen (H4-B2).

**Gate (vorher)**
- H2, H4, H12, H16.
- **Folgelauf bestanden** mit den Schwellen aus [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle). Die
  Schwelle „P im neuen Arm gegenüber A0“ wird am A0-Vergleichsarm von X-live-1 ausgewertet (§6).

**Abnahme**
- Natürliche Abnahme mit 0 ungewählten oder falschen P-Buchungen
  ([§13.10.2 des Architekturfachplans](../AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13102--zielwerte)).
- Komfort: Aus demselben §13.10.2 gilt „unmittelbar erfolgreich ≥ 95 %“ der legitimen Handelszüge; ergänzend die Schwelle
  des Gutachtens Spielerlebnis (Knopf-Rückfälle ≤ 1 je 10 Geschäfte, ≥ 90 % der Geschäfte an angezeigten Zeilen in einem
  Zug). Ohne diese Größe bliebe ungeprüft, woran das Experiment stoppte (X2, Bestätigungszüge). H12-A leitet jeden Kauf
  ohne vorher gezeigten Preis in einen Knopf: Im Korpus sind 58 von 121 Freitext-Handelsbefehlen ohne Gilde direkte Kauf-
  oder Verkaufsbefehle (buy 22, sell 36, dazu 63 Zusagen; `daten/korpus_freitext_zusage.json`), die in Stufe 3 zu Knöpfen werden, soweit
  vorher kein Preisschild erschien [E].
- Spannung zwischen Freigabe und Abnahme: Stufe 3 wird ab 95 % Planner-Treue freigegeben, abgenommen wird mit 0 P.
  Bucht jede Fehlbindung, liegt bei 5 % Fehlbindung und 20–30 natürlichen Handelszügen die Wahrscheinlichkeit für 0 P
  nur bei etwa 36–21 % (0,95^20 bzw. 0,95^30) [E]. Korrekturrunden nach §13.10.4 sind dann wahrscheinlich.
- Fehlermenge = Basis; Schutzfälle grün; Replay von Kampagnen auf dem Altpfad unverändert.
- Die Heuristiktests des Altpfads werden erst nach der Abnahme gezielt entfernt (ENT-415), nicht angepasst.

**Rückfall:** Liegt die Planner-Treue unter 90 %, wird Stufe 3 so geschaltet, dass Freitext nur Knöpfe und Quoten
erzeugt. Die Architektur bleibt; es ändert sich nur der Schalter. Die Alternative, Stufe 3 auszulassen und die
Wort-Zustimmung zu behalten (H1-C), ist eine Teilentscheidung in [08](08_NUTZERENTSCHEIDUNGEN.md#h1--welche-zielrichtung)
H1 (R1 oder R2); der UI-Rückfall kostet die Freitext-Zusagen, die heute buchen.

**Abbruch und Rückbau:** Besteht der Folgelauf nicht, bleibt Stufe 3 aus oder läuft nur im Rückfall. Zeigt die
natürliche Abnahme ein P, wird korrigiert; nach dem Muster von §13.10.4 des Architekturfachplans höchstens zweimal,
danach bleibt der Altpfad. Während der Parallelversion schaltet der Schalter auf den Altpfad zurück; nach dem Löschen
des Altpfads geht das nur noch per Revert.

**Risiko:** hoch, weil Modelltreue. Rest-P aus der Wahl des Planners bleibt möglich, ist aber sofort sichtbar und per
Edit heilbar (ein Edit ist eine neue Spielerphase; Swipe und Regenerate wiederholen nur die Antwortphase und lassen die
Buchung stehen).

## 5 · Stufe 4: Erweiterungen

Alles Neue wird eine Zeilenquelle oder ein Objektfeld, nie ein neuer Buchungsweg.

- Feilschwurf (H9-A) nach einer Spielprobe.
- Atlas-Dienstadressen als bekannte Läden (H19).
- Händler- und Regionalfaktoren, besondere Händler mit Sortiment und Ankaufsquote als Daten.
- Auftragsarbeit als Zeilenart `commission` (ENT-497) nach dem gemeinsamen Fachplan (ENT-498, H21).
- Dienstwirkungen (U11): Wirkung von Mahlzeiten; bezahlte Unterkunft koppelt an die Rast oder bleibt bewusst Status;
  Heilung und Unterricht als Zeilen mit typisierter Wirkung oder bewusst erzählt (Spaß vor Realismus).
- Lohnvereinbarung für private Arbeit als Zeile (V2 `wage`, HANDEL-16; zurückgestellt, [08](08_NUTZERENTSCHEIDUNGEN.md) H16).
- Eigenes Handwerk über Materialverbrauch und `object.created` mit Profil ([06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498)).
- Rückgabe zum Kaufpreis als mögliche Ergänzung.

**Gate (vorher):** H9, H19, H21 und der gemeinsame Fachplan (ENT-498); je Erweiterung eine eigene Nutzerentscheidung.

**Abnahme:** je Erweiterung Fehlermenge = Basis und Schutzfälle grün. Der Feilschwurf zusätzlich nach einer Spielprobe
(Spielgefühl, Edit-Bisektion wie F24).

**Abbruch und Rückbau:** Jede Erweiterung ist eine Zeilenquelle, ein Objektfeld oder Daten. Sie lässt sich einzeln
entfernen, ohne den Buchungsweg zu ändern.

## 6 · Bezahlter Folgelauf X-live

Nur ein Vorschlag, nicht ausgeführt. Er braucht einen gesonderten Auftrag (ENT-416). Modell wie im Produkt
(GLM-5.3-Flash `low` in allen Rollen). Die drei Gutachten schlugen Läufe zwischen etwa 300 und 600 Aufrufen vor
([analyse/neubewertung/](analyse/neubewertung/)).

**Voraussetzungen**
- Die Planner-Anweisung der Stufe 3 (Zeilenbezug, Menge, Richtung, `pay`) liegt offline fertig vor: als Produktprompt,
  mit Tokenmessung und grünen Schutzfällen. Der Prototyp hat nur den Ersatztext `PROTO_PLANNER` (392 Tok), den kein
  Modell gesehen hat ([prototyp/MESSUNG.md](prototyp/MESSUNG.md)).
- Der `OFFERS`-Block entspricht dem Angebotsbuch der Stufe 1.
- Budget nach ENT-416 freigegeben ([08](08_NUTZERENTSCHEIDUNGEN.md) H3).

Zusammengeführt:

| Teil | Inhalt | Umfang | Messgrößen |
|---|---|---|---|
| X-live-1 Planner | die 225 Spielerzüge mit Handelsabsicht aus dem Korpus und etwa 60 gezielte Sätze (Preisfragen, Mengen, Verkauf gegen Kauf, zwei Zahlen, „deal“ ohne Betrag); je Satz ein Planner-Aufruf mit dem neuen `OFFERS`-Block auf rekonstruiertem Zustand; Soll vorher von Hand annotiert | ≈ 285 Aufrufe | Treue bei Zeile, Menge, Richtung; Frage als Kauf; `pay`-Betrag und -Empfänger |
| X-live-1 A0-Vergleich | dieselben Sätze mit dem heutigen Planner-Prompt auf demselben Zustand; gebucht wird offline durch A0 | ≈ 285 Aufrufe | K/N/D/P je Fehlertyp gegenüber dem neuen Arm |
| X-live-2 Erzähler | 8 Szenen: Preis nennen, BOOKED, NOT BOOKED, Quote, abgelehntes Gebot bzw. abgelehnte Zahlung, Unikat, unbezahlte Übergabe, Markt mit Fokus-Händler | ≈ 40–60 Aufrufe | Engine-Preis genannt; Übergabe trotz NOT BOOKED; erfundene Preise für Engine-Ware; erzählter Preisnachlass bei festem Preis (H9); Rückgabe einer abgelehnten Zahlung (H15) |
| X-live-3 Extractor | auf den Antworten von X-live-2 | ≈ 40–60 Aufrufe | Gewerbe beim Erstkontakt; Erfassung von Unikaten; Meldung offener Positionen |
| X-live-4 (optional, nach Stufe 1) | eine kurze natürliche Sitzung mit etwa 30 Handelszügen | ≈ 100 Aufrufe | Zusatzzüge je Handel ≤ A0; 0 stille D; wird das Preisschild wahrgenommen? Zusagen ohne Betrag nach abweichender Erzählzahl (L14 F1) |

Ohne A0-Vergleich sind es etwa 400 Aufrufe, mit ihm etwa 700, jeweils ohne das optionale X-live-4 (≈ 100 Aufrufe, eigene
Freigabe). Die Kosten sind hochgerechnet [E]: etwa 0,25–0,4 USD
bzw. 0,4–0,7 USD, bei 0,0006–0,001 USD je Aufruf aus II-B und der Kontextforschung (Herleitung in
[08](08_NUTZERENTSCHEIDUNGEN.md) H3).

Die Schwellen und ihre Folgen stehen in [06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle). Die Schwelle
„P im neuen Arm gegenüber A0 höher → Stopp“ wird am A0-Vergleich von X-live-1 ausgewertet; für Erzähler und Extractor
gelten die absoluten Schwellen.

**Material und Stichprobengröße.** Von den 225 Korpuszügen stammen 144 aus automatischen Batch-Läufen mit einem LLM-Testspieler,
72 aus persönlichen Läufen (davon 21 HUD-Züge) und 9 aus II-B (davon 8 HUD-Züge; `daten/corpus_kinds.json`).
Freitextsätze echter Spieler (persönliche Läufe ohne HUD-Züge) sind damit nur 51; auch II-B spielte ein
LLM-Testspieler über OpenRouter. Die Planner-Treue wird deshalb getrennt für Batch- und echte Sätze
ausgewertet. Mehrere Schwellen löst der geplante Umfang nicht auf: Bei 0 Ereignissen in n Versuchen liegt die obere
95-%-Grenze bei etwa 3/n (Dreierregel). „Übergabe trotz NOT BOOKED ≤ 5 %“ ist erst ab etwa 60 Versuchen belegbar;
X-live-2 hat 5–8 je Szene, dort hebt schon ein Ereignis den Wert über 5 %. „Frage als Kauf ≤ 1 %“ bräuchte etwa 300
Fragesätze; unter den etwa 60 gezielten Sätzen ist nur ein Teil Fragen. Diese Schwellen sind mit dem geplanten
Umfang nur grob prüfbar. Vorschlag: je Schwelle vorab das erwartete n festlegen und über die obere Vertrauensgrenze
entscheiden, nicht über den Punktwert.

Zum Vergleich der Größenordnung: Die Kontextforschung bewertete 390 Extractor-Läufe über
den Produktpfad ([../AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md](../AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md)).

## 7 · Abstimmung mit anderen Vorhaben

- **Gemeinsamer Fachplan Kampf, Handel, Ausrüstung (ENT-498):** Stufen 0–2 berühren Eigentum, Profil, Warenklasse und
  Ankaufspreis. Damit berühren sie die Frage, die ENT-498 dem Fachplan vorbehält: wie Profil, Preis, Eigentum und
  einmalige Funde bei Nachlieferung, Übergabe und Wiederverkauf erhalten bleiben. Sie werden mit dem gemeinsamen Fachplan
  abgestimmt oder ausdrücklich als vorgezogen freigegeben ([08](08_NUTZERENTSCHEIDUNGEN.md) H21). Auftragsarbeit,
  Effektpreise und Wiederverkauf von Unikaten gehören in den Fachplan; die Leitplanken stehen in
  [06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498).
- **Kampfforschung:**
  - Beute aus Engine-Kämpfen geht ohne Erfassung ins Ankaufsfenster.
  - Der kompakte Block für den Erzähler (H14) folgt demselben Muster wie `combat_since`.
  - Die lokale Quittung übernimmt den Doppelbuchungsschutz aus der Kampfforschung
    ([Kapitel 09, K3](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12),
    Bericht auf `main` seit `e16b254a`). Dort werden die Gaben seit der letzten Erzählung
    dem Extractor gemeldet und von der Firewall abgelehnt (`engine_booked`). Ohne diesen Schutz entstanden im Test vier
    Stapel, davon zwei Duplikate.
  - Der Code dazu (`untoldOf`, `combat_local.grants`) liegt nur auf `experiment/hybrid-combat-architecture` (`c610c7bb`,
    „keine Produktintegration“) und fehlt in .301 und .302. Diese Builds kennen nur den Schutz innerhalb eines Zuges
    (`engine_booked` in `src/v4/firewall.js:256` und `src/v4/world.js:692`). Die lokale Quittung hängt damit an der
    Kampfintegration, die ENT-498 dem gemeinsamen Fachplan vorbehält, oder an einem eigenen Nachbau (Gate der Stufe 1,
    §2).
- **Reise- und Ortsarchitektur** ([Fachplan Reise, Ort, Szene](../AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md)):
  Der Fährpreis an `go` (Stufe 2, H22) koppelt den Handel an die Reise-Pipeline. Abzustimmen ist, woher die
  Reiseoptionen kommen, wer den Fährpreis setzt und was bei zu wenig Gold, bei bezahlter, aber nicht angetretener
  Fahrt, bei Rückfahrt und Maut gilt. Abnahme auch gegen die Reise-Bestandsfehler: 11 der 19 Bestandsfehler prüfen
  Reise- und Wegzeiten ([04](04_EXPERIMENTE.md) §10).
- **Kontextforschung:** Die Wartezeit hängt vor allem an der Ausgabelänge, nicht an der Eingabe. Für das Tempo zählen
  daher vermiedene Bestätigungszüge mehr als eingesparte Prompt-Tokens.
- **Bestandsfehler:** Die 19 Fehlschläge in Reise, Ort, PULSE und Kontext sind auf .301 gemessen und unabhängig vom
  Handel ([daten/baseline_301_failures.txt](daten/baseline_301_failures.txt)). Vor Stufe 0 wird die Basis auf dem
  Ausgangsbuild neu gemessen (§1). Jede Stufe misst gegen diese Basis, bis die Fehler behoben sind.
