# 11 · Fachplan Implementierung: Vereinfachung der Handels- und Zahlungsarchitektur

[Bericht](README.md) · [10 Prüfung und GPT-Gegenreview](10_PRUEFUNG.md#6--unabhängiger-gpt-gegenreview-1617122026) · [08 Entscheidungen](08_NUTZERENTSCHEIDUNGEN.md) · [09 Stufenplan der Forschung](09_STUFENPLAN.md)

**Stand 17.12.2026 · Fachplan, keine Implementierungs-, Kanon- oder Kostenfreigabe.** Nach GPT-Gegenreview und Nutzerentscheidung
soll er unmittelbar als Grundlage eines Implementierungsauftrags dienen. Wo er von den Kapiteln 06–09 abweicht, gilt dieser
Plan. Die Forschungskapitel bleiben als Beleg erhalten.

> **Umsetzungsstand (17.12.2026, HF1–HF7 jeweils A):**
> - Die Stufen 0–2 sind umgesetzt und abgenommen ([12](12_UMSETZUNG_STUFEN_0_2.md), [14](14_ABSCHLUSSABNAHME.md)).
> - Der Vergleich nach §8 lief mit 433 Aufrufen für 0,29 USD ([13](13_OPENROUTER_VERGLEICH.md)). Nach O1 gilt HF6-A:
>   Stufe 3 und ihr Abbau sind nicht umgesetzt (ENT-506).
> - Die Richtpreise (HF3) und die Replay-Annahmen warten auf Freigabe ([14 §5](14_ABSCHLUSSABNAHME.md#5--offene-nutzerentscheidungen-und-folgeaufträge)).

**Kurzfassung**

- **Basis:** A0 .302 `8a79798b` auf `experiment/211-openrouter-helper-single-runner`. Der Handelscode ist dort gleich wie in
  .301 `c5ba68ec`; .302 ändert nur `src/context.js` (+22 Zeilen ab Zeile 707), die Presets und Tests. Alle Zeilenangaben
  dieses Plans gelten für .302.
- **Zielarchitektur:** Konsolidierung im bestehenden A0-Buch (Rahmen V4) mit den Regeln aus V1. `src/v5x` wird nicht
  übernommen. Die sechs Empfehlungen des GPT-Gegenreviews (GPT-H-01 bis -06) sind übernommen; drei Stellen sind
  präzisiert oder begründet abgewandelt (§1.2).
- **Kern:**
  - eine Kasse für alle 20 Goldbuchungen;
  - ein Angebotsbuch mit Preisautorität je Warenschlüssel, entschieden schon beim Eintrag. Dieselbe Ware steht nie
    zweimal mit zwei Preisen im Buch;
  - Identität, Profil und Herkunft am Objekt;
  - ein enges Eigentum: Es wechselt nur durch eine Buchung mit Gegenleistung.
- **Freitext:**
  - Er bucht nur, wenn sechs deterministische Prüfungen Z1–Z6 bestehen. Dazu gehören ein gezeigter oder genannter
    Preis, kein Preiswiderspruch und keine reine Frage.
  - Sonst erscheint unter der normalen Antwort ein **Preisschild mit Knopf**: 0 Modellaufrufe, kein Bestätigungszug,
    keine neue Wortliste (§4).
  - Planungsziel nach der Nutzerpräzisierung vom 17.12.2026: über 90 %, möglichst 95 % unmittelbar korrekte Erkennung.
    UI-Handel arbeitet deterministisch, HUD und Freitext nutzen dieselben Handler.
- **Zahlungen:**
  - Eine Zahlung für eine Buchzeile ist ein Kauf.
  - Eine freie Zahlung an einen NSC ohne Zeile ist bis zur Messung nur ein sichtbares Angebot mit Knopf. Eine Ablehnung
    kostet deshalb nie Gold.
  - Nach der Erzählung verlässt nichts den Spieler.
- **Kampf:** Der Handel übernimmt den Vertrag V1–V6 des parallel erschienenen Kampf-Fachplans für lokale Buchungen seit
  der letzten Erzählung. Er ergänzt `untoldOf` um einen Leser für seinen Datensatz `trade_local` und schützt so nach
  lokalem Kampfende und lokalem Handel vor Doppelbuchung. Dazu kommt ein gemeinsames Objektprofil, das ab der Entstehung
  unveränderlich ist (§5).
- **Ausrüstung:** Vorbereitet sind die Zeilenarten `special` und `commission`, die Profilfelder und eine Preisformel mit
  Effektaufschlag als Daten. Mechanik kommt keine hinzu (§6).
- **Stufen:**
  - Stufe 0 Fakten, Stufe 1 ein Buch, Stufe 2 Richtpreise. Die Stufen 0–2 bilden einen Auftrag und bauen keinen neuen
    Buchungsweg auf Modellvertrauen.
  - Danach ein OpenRouter-Vergleich mit etwa 390 Aufrufen, hier nicht ausgeführt.
  - Stufe 3 bringt die Zustimmung über Zeilenbezug, Stufe 4 einzelne Erweiterungen.
  - Abbau netto etwa −210 bis −1.700 Zeilen [E], Wortmuster 245 → etwa 90–130 (§7.6).
- **Tests:** gezielt je Stufe, das Release-Profil einmal je Abschlusskandidat (§9).
- **Entscheidungen:** Von H1–H22 bleiben **sieben**, HF1–HF7, jede mit Empfehlung (§10).

---

## 0 · Grundlagen und Rahmen

| Grundlage | Stand | Verwendung |
|---|---|---|
| Produktbasis A0 | `experiment/211-openrouter-helper-single-runner` @ `8a79798b` (.302) | Ausgangsstand, Codestellen |
| Forschungsbericht | Kapitel [01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md)–[10](10_PRUEFUNG.md), Prototyp `experiment/trade-architecture` @ `e3399c5f` | Belege, Fälle F1–F25, S0a, S0b |
| GPT-Gegenreview | [10 §6](10_PRUEFUNG.md#6--unabhängiger-gpt-gegenreview-1617122026), Commit `80db9999` | Korrekturanforderungen GPT-H-01 bis -06 |
| Kampfforschung | Kandidat `experiment/combat-commentary` @ `9b011d93` (adaptiv; [Kapitel 11](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md)); Beuteschutz [K3](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12) | gemeinsame Schnittstelle (§5) |
| Kampf-Fachplan | [Kapitel 12](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md), parallel veröffentlicht (`88c96303`): Etappen KI-0 bis KI-6, Vertrag V1–V6 und Reihenfolge ([§6](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md#6-abstimmung-mit-dem-handel)) | Schnittstelle (§5), Reihenfolge (HF7) |
| Ausrüstung | [ENT-495–498](../AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md) | Profil, Effekte, Auftragsarbeit (§6) |
| Projektregeln | [Abnahmestrategie](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie), [Spielstände vor der Beta](../../01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026), [ENT-415](../../ideenregister/REGISTER.md#ent-415), [ENT-416](../../ideenregister/REGISTER.md#ent-416), [deterministische UI-Aktionen und LLM-Fehlertoleranz](../../01_ARBEITSWEISE_GPT_CODEX.md) (Nutzerpräzisierung 17.12.2026, parallel veröffentlicht) | Tests, Migration, Kosten, Erkennungsziel und Rückfall (HF6) |

Der Plan beruht auf keiner neuen Forschung und keinem neuen Prototyp. Für ihn wurden nur die Codestellen auf .302 nachgeschlagen,
der Kampfkandidat gelesen und der Bericht gegen das Gegenreview und die Projektregeln geprüft.

## 1 · Prüfung des GPT-Gegenreviews

### 1.1 Übernahme je Empfehlung

| GPT | Kern der Anforderung | Urteil | Umsetzung |
|---|---|---|---|
| GPT-H-01 · P1 | Eine Kasse, ein Angebotsbuch. Engine-Preis für geregelte Ware, erfasster Preis für Unikate und Sonderdienste, Ankauf 75/50 %, kleine Richtpreistabelle. Preisautorität schon beim Zusammenführen, kein Zwischenzustand mit zwei Zeilen für dieselbe Ware | **übernommen.** Erfassungssperre und Preisautorität kommen gemeinsam in Stufe 1. In [09](09_STUFENPLAN.md) waren sie auf die Stufen 1–3 verteilt; das nachträgliche Überschreiben fällt jetzt schon in Stufe 1 | §3.1, §7.2 |
| GPT-H-02 · P1 | Gezeigt heißt nicht verstanden; eine gültige ID garantiert weder Ware noch Menge oder Richtung. Keine Blindgrenze, keine Buchung einer Frage oder bei Preiswiderspruch, bei unklarer Bindung ein vorbefüllter UI-Knopf. Standardpreise möglichst nicht frei nacherzählen | **übernommen,** mit einer Präzisierung (A1). Die Prüfungen Z1–Z6 und das Preisschild mit Knopf setzen die Anforderung um. Die Blindgrenze (H12-B) entfällt als Option | §3.2, §4 |
| GPT-H-03 · P1 | Enge Eigentumsregel. Verkaufte Ware nicht gratis zurückholen, nie besessene Auslage über Objekt- oder Zeilenidentität schützen. Ablegen, Gaben, Partyverwahrung und Beute bleiben frei. Questware nach IDs und Profilen | **übernommen und präzisiert:** Eigentum wechselt nur durch eine Buchung mit Gegenleistung | §3.3 |
| GPT-H-04 · P1 | Eine direkte Zahlung bindet Betrag, Empfänger und Autorisierung. Ablehnung kostet kein Gold; eine später erkannte Rückzahlung genügt nicht. Bedingte oder unklare Zahlung erst als Karte, keine Abbuchung aus Prosa, keine Doppelbuchung nach lokalem Handel, abgestimmt mit dem Beuteschutz | **übernommen,** für bedingungslose Gaben ab Stufe 3 abgewandelt (A2) | §3.4, §5 |
| GPT-H-05 · P2 | Standardpreise zunächst fest, kreative Sonderangebote bleiben. Keine Feilschsimulation, Regionalökonomie, Händlerwelten oder Handwerksmechanik als Voraussetzung, kein Ausbau von Textwächtern | **übernommen** | §6, §7.5, §12 |
| GPT-H-06 · P2 | Gezielte Rot/Grün- und Schutzfälle; Integrations-, Vertrags-, Save/Reload/Revision- und ST-Proben. Das größte Profil einmal am gemeinsamen Abschlusskandidaten, keine Vollsuite oder Replay-Neuabnahme je Zwischenstufe. Release-Referenzen bleiben, keine kosmetischen Änderungen an Alttests | **übernommen,** mit einer Präzisierung (A3) | §9 |

Weitere Punkte aus Urteil und Aufwandsteil:

| Punkt | Umsetzung |
|---|---|
| „Händlerfokus statt globalem Marktblock“ | Der Erzähler sieht nur die Zeilen des Händlers im Fokus (§3.1, Punkt 5). |
| Folgelauf: Messgrößen, Stichprobe und Folgen vorab festlegen; echte Spielersätze und UI-Naturspiel getrennt von Störfällen | Der OpenRouter-Vergleich ist auf die offenen Fragen beschränkt, alle Folgen stehen vorab fest (§8). |
| „Bei schwacher Modellbindung sichere UI-Zustimmung oder bisheriger stabiler Weg, nicht mehr Wortlisten“ | Beide Wege stehen als Rückfall zur Wahl (HF6). |
| Reihenfolge Kampf, Handel, Ausrüstung, gemeinsame Abnahme | HF7 |
| Kein Merge von v5x oder des Handelsbranches; der Branch enthält die breite Eigentumsregel | Übernommen werden nur die Fälle, als neue A0-Tests geschrieben (§9.2). |
| Daten überwiegend von LLM-Testspielern | Im Vergleich werden echte Sätze getrennt ausgewertet (§8). |
| Aufwand/Ergebnis 6/10 | Für diesen Plan gab es keine neue Forschung, keinen Prototyp und keine Gutachtenkaskade. |

### 1.2 Präzisierungen und begründete Abweichungen

**A1 · Erzählerpreise (GPT-H-02, Präzisierung).**
- *GPT:* Standardpreise „möglichst nicht frei nacherzählen, wenn Zahlen nicht zuverlässig übernommen werden“.
- *Plan:* Im Zug am Händler erhält der Erzähler die Buchzeilen des Händlers im Fokus und nennt nur diese Zahlen. Frei
  erzählt er sie nicht.
- *Begründung:* Ohne Zahlen erfindet der Erzähler Preise ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §7 Nr. 6).
  Ob er ein Zahlverbot befolgt, ist nicht gemessen.
- *Absicherung:* Weicht die erzählte Zahl ab, sperrt der Preiswiderspruch die Buchung (Z3), und das Preisschild zeigt die
  Engine-Zahl.
- *Vorab festgelegter Wechsel:* auf „keine Zahlen für geregelte Ware“, wenn der Vergleich eine Preistreue oder eine
  Erfassung der erzählten Zahl unter 90 % zeigt (§8, O3 und O6). Damit ist GPTs Bedingung als Messfolge umgesetzt.

**A2 · Bedingungslose Gaben (GPT-H-04, Abwandlung ab Stufe 3).**
- *Stufen 1–2:* Jede freie Zahlung an einen NSC ohne Buchzeile ist ein Angebot mit Knopf und wird nicht gebucht. Das
  entspricht GPT ohne Abweichung.
- *Ab Stufe 3:* Ein Trinkgeld, eine Spende oder ein Geschenk ohne erwartete Gegenleistung bucht direkt, wenn genau ein
  Betrag im Spielertext steht und der Empfänger anwesend ist. Voraussetzung ist, dass der Vergleich Empfänger und
  Einordnung mit mindestens 19 von 20 richtig zeigt (§8, O2).
- *Erzählerfakt:* „gegeben, behalten“. Eine Ablehnung ist bei einer bedingungslosen Gabe kein Spielausgang.
- *Begründung:* Das Auftragsziel lautet „Zahlungen ohne zusätzliche Bestätigungen“. Bei einer Gabe ohne Gegenleistung
  gibt es keine Bedingung, über die der NSC entscheidet; ein Klick wäre dort eine Bestätigung ohne Zweck. Das Risiko einer
  falschen Einordnung ist gemessen und begrenzt.
- *Option:* Wer kein Restrisiko will, behält dauerhaft den Knopf (HF4-B).

**A3 · Abschlusskandidat (GPT-H-06, Präzisierung).** Das größte Profil läuft einmal je ausgeliefertem Kandidaten:
- einmal am Ende des Auftrags für die Stufen 0–2;
- einmal für Stufe 3, die nach dem bezahlten Vergleich ein eigener Auftrag ist.

Der Kampf-Fachplan ([12 §6.3](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md#63-reihenfolge)) sieht zusätzlich eine gemeinsame technische und natürliche Abnahme
am gemeinsamen Kandidaten nach der Ausrüstung vor. Die Abnahme der Stufen 0–2 ersetzt sie nicht. Sie sorgt dafür, dass die
Handelskorrekturen (B03, B07, L14, T88) nicht bis nach der Ausrüstung warten (HF7).

### 1.3 Korrekturen am eigenen Bericht

| Bericht | Korrektur | Grund |
|---|---|---|
| H4-B1: Altpfad eine Version lang parallel für laufende Kampagnen ([08](08_NUTZERENTSCHEIDUNGEN.md#h4--wie-wird-migriert)) | **entfällt.** Stufe 3 ersetzt den Altpfad direkt; nach dem Update beginnt eine neue Kampagne; Rückbau per Revert | Die verbindliche Regel [Spielstände vor der Beta](../../01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026) verlangt keine Kompatibilität mit älteren Versionen: „Keine zusätzlichen Schichten allein dafür.“ Schalter und Parallelbetrieb fallen damit weg. |
| Preisüberschreiben erst in Stufe 3 ([09](09_STUFENPLAN.md#2--stufe-1-ein-buch-sichtbare-preise)) | fällt in **Stufe 1** | GPT-H-01 |
| Blindgrenze als spätere Option (H12-B) | gestrichen | GPT-H-02 |
| Tresensperre offen (H10) | in Stufe 1 auf die Zeile mit offener Entscheidung verengt | ein Buch für alle Leser |
| `offerCard` in `src/display.js:357-368` ([06](06_ZIELEMPFEHLUNG.md) R2) | definiert in `src/v4/items.js:226`, aufgerufen in `src/display.js:367` und `src/ui_trade.js:126` | genauere Fundstelle |
| Goldbuchungen mit den Zeilennummern der Bestandsaufnahme R7 | auf .302 neu erhoben (§7.1) | Die Zahl 20 in 9 Dateien stimmt, die Zeilennummern stammen aus einem älteren Stand. |
| Folgelauf X-live mit etwa 700 Aufrufen ([09 §6](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live)) | etwa 390 Aufrufe, nur offene Fragen | GPT-Aufwandsurteil, §8 |

## 2 · Zielarchitektur

**Leitsatz:** *Der Preis steht da, bevor der Spieler zustimmt. Gebucht wird nur auf seine Zustimmung, im Spielerzug. Der
Erzähler spricht, die Engine kassiert.*

### 2.1 Sechs Regeln

| Regel | Inhalt |
|---|---|
| R1 · Eine Kasse | Jede Goldbewegung läuft über `coinMove` (neu, `src/v4/cash.js`). `bookPurchase` (`trade.js:826`) und `bookSale` (`trade.js:1144`) bleiben der Kern von Kauf und Verkauf und buchen ihr Gold über `coinMove`. Jede Buchung schreibt `transaction.completed` mit ihren Posten; „Kopf = Summe der Posten“ ist eine geprüfte Invariante. |
| R2 · Ein Angebotsbuch | `bookOf(s, content, seller)` vereinigt die erfassten Angebote (`s.offers`) und die Engine-Projektionen aus `counterQuotes` (`counter.js:170`: Regal, Ankauf, Sonderzeilen). Je Händler und Warenschlüssel gibt es genau eine offene Zeile. Es lesen HUD, Tresen, Planner (`OFFERS`), der Erzähler (nur Händler im Fokus) und das Preisschild. |
| R3 · Preisautorität je Warenschlüssel | Die Engine setzt den Preis, wo eine Regel besteht: Ausrüstung über `gearRetailPrice` (`items.js:423`) × Qualität, Heil- und Stärkungsware über den Katalogwert, Kanonangebote, Ankauf 75/50 % und die Richtpreistabelle. Ein erfasster Erzählerpreis gilt nur für Schlüssel ohne Regel, also Unikate und Sonderdienste. Er wird einmal erfasst; ein neuer Preis ersetzt die offene Zeile (ENT-429), eine angenommene Zeile bleibt geschützt. |
| R4 · Zustimmung im Spielerzug | Gebucht wird nur auf Zustimmung im Spielerzug und nur, wenn Z1–Z6 bestehen (§3.2). Sonst erscheint das Preisschild mit Knopf (§4). Einen Bestätigungszug in Textform gibt es nie. Ein Betrag des Spielers bindet; es wird nie zu einem anderen Betrag gebucht. |
| R5 · Nach der Erzählung verlässt nichts den Spieler | Nach der Erzählung bucht die Engine nur Zugänge zum Spieler: Gabe eines NSC, Questlohn, Anteil. Was erzählt, aber nicht gebucht wurde und den Spieler etwas kosten würde, erscheint als Preisschild mit Knopf. Es gibt keine Abbuchung aus Prosa. |
| R6 · Identität und Eigentum am Objekt | Warenschlüssel, Profil, Preisbasis und Herkunft werden bei der Entstehung gesetzt und bleiben unverändert. Der Name ist Anzeige und nur Rückfall für Objekte ohne Profil. Eigentum wechselt nur durch eine Buchung mit Gegenleistung (§3.3). |

### 2.2 Bausteine und Zuständigkeiten

| Baustein | Ort (Vorschlag) | Aufgabe | ersetzt |
|---|---|---|---|
| Kasse | neu `src/v4/cash.js`: `coinMove(s, emit, {id, delta, why})`, Prüfung der Posten | einzige Goldbuchung | 20 direkte `coin.changed`-Emitter (§7.1) |
| Warenschlüssel | `src/v4/items.js` `wareKey(content, profileOrLine)` | Identität geregelter Ware: Art, Rang, Basis, Qualität, Effekt-IDs; Unikate behalten ihre Zeilen-ID | Namensabgleiche `sameArticle` (`world.js:5317`), `sameWant`, `displayedWare` (`trade.js:515`), `headOf` (`guild.js:673`) für Ware mit Profil |
| Preis | `src/v4/items.js` `priceOf(content, key, {seller, at})` über `gearRetailPrice`, Katalogwerte und Tabelle | eine Preisquelle je Schlüssel | Überschreiben in `offerLines` (`world.js:5336–5372`, „PRICE CONFIRMED“ `5420`) |
| Händleridentität | `tradeOf(s, content, id)` in `counter.js` | Gewerbe aus Weltdaten, bei neuen Personen einmal vom Extractor | `ROLE_TRADES`, `tradeRole`, `roleTrade`, `shopKind` (`counter.js:39`), `venueOf` (`:162`), `SHOP_NAME`; `GEAR_WORDS`/`gearTradeTurn` (`settlement.js:157–182`); `gearMarketDue` (`catalog.js:344`); Erkennungsteil von `openEquipmentStock` (`items.js:647`) |
| Angebotsbuch | `bookOf` in `counter.js` | Zeilen je Händler mit Herkunft `engine`, `table` oder `captured` | Verdrängung des Regals durch Erzählerpreise (`counter.js:181`, `:201`), Nachschub `replenish` (`:137–154`) |
| Zustimmung (Stufe 3) | `consentOf` in `trade.js` | Z1–Z6 | Wort-Zustimmung (§7.4) |
| Preisschild mit Knopf | `offerCard` (`items.js:226`) als deutsche Systemzeile mit Knopf über den vorhandenen Kartenmechanismus (ENT-425) | Anzeige und Rückfall | englische Handelssystemzeilen, verfallene Zahlungskarten |
| Lokale Quittung | Datensatz `trade_local` an der Systemnachricht | Klickhandel mit 0 Aufrufen in Bühne und klassischem HUD | erzählter Handelszug für reine Klicks |
| Unerzählte Buchungen | gemeinsam mit dem Kampf, §5.1 | Doppelbuchungsschutz über Züge | – |
| Eigentum | Faltfeld `owner` | TAKE-Sperre | Namensteil von `wareOnSale` (`trade.js:539`), erst in Stufe 3 |

### 2.3 Datenfelder

Bis Stufe 2 kommen keine neuen Ereignistypen hinzu. Neu sind nur Felder an bestehenden Strukturen und Datensätzen:

- **Zeile** (in `s.offers[*].lines` und in den Projektionen):
  - bestehend: `id`, `what`, `qty`, `price_gold` (Summe für `qty`), `kind`, `profile`, `object`, `equipment`, `base`, `quality`;
  - neu: `key` (Warenschlüssel), `src` (`engine` | `table` | `captured`), `stock` (`ample` oder Zahl);
  - ab Stufe 4: `variants`, `ready_after`.
- **Objekt:**
  - neu bei Entstehung aus einer Zeile: `ware: {key, line, seller}`;
  - `profile` (wie heute über `profileOf`) und `price_basis` (Engine-Preis oder erfasster Preis je Einheit);
  - Herkunft über das vorhandene Feld `source` (`how`: heute u. a. `loot`, `given`, `dropped`, `anchor`; neu `shop`, ab
    Stufe 4 `craft`), kein neues Feld;
  - `owner` wird im Fold abgeleitet und nicht gespeichert;
  - ab Stufe 4: `derived_from`, `ready_at`.
- **Nachrichtendatensatz:**
  - `trade_local` bei lokaler Quittung: Ereignisse, `grants` (Objekte hinein), `gone` (Objekte hinaus), `coin` (Posten);
  - `tags`: die auf dem Preisschild gezeigten Zeilen mit Preis, Grundlage für „gezeigt“;
  - `told`: die vom Extractor erfassten erzählten Beträge zu geregelten Zeilen, Grundlage für „Widerspruch“.
  - Weil diese Angaben am Datensatz der Nachricht hängen, bleiben Edit, Swipe und Regenerate konsistent: Swipe und
    Regenerate ersetzen den Antwortdatensatz, ein Edit ist eine neue Spielerphase.
- **Verträge:**
  - Stufe 1 gibt dem Extractor ein typisiertes Gewerbefeld für neue Personen.
  - Stufe 3 bringt den neuen Planner-Vertrag.
  - Nach der Spielstandsregel beginnt danach jeweils eine neue Kampagne.

### 2.4 Handelsarten im Ziel

| Art | Weg | Preis | Buchung | Aufrufe zusätzlich |
|---|---|---|---|---|
| Kauf von Standardware, Ausrüstung, Tränken | Klick (lokal) oder Satz zur gezeigten Zeile | Engine | Spielerzug | 0 |
| Verkauf von Beute und Ausrüstung | Ankaufszeile 75/50 % (ENT-486) bei jedem Käufer, auch am Gildentresen | Engine | Spielerzug | 0 |
| Unterkunft, Mahlzeit, Grunddienst | Tabellenzeile (ab Stufe 2) | Tabelle | Spielerzug | 0 |
| Unikat, Sonderdienst | Erzähler nennt den Preis, Extractor erfasst, Preisschild | erfasst | Folgezug | 0 |
| Feilschen | Gespräch, Preis bleibt fest (HF2) | Engine | – | 0 |
| Kombination | ein Korb je Gegenpartei, atomar, Verkauf vor Kauf | je Zeile | Spielerzug | 0 |
| Zahlung für eine Zeile (Eintritt, Unterricht) | wie Kauf | Zeile | Spielerzug | 0 |
| Freie Zahlung an NSC | Angebot mit Knopf; bedingungslose Gabe ab Stufe 3 direkt (HF4) | Spieler | Klick bzw. Spielerzug | 0 |
| Gildenlohn, Questlohn, Anteil | wie heute, Gold über `coinMove` | Regel | Engine | 0 |
| Lohn für private Arbeit | wie heute, als Zugang nach der Erzählung (`world.js:3628`) | erzählt | Antwort | 0 |
| Gabe NSC → Spieler | Gabepfad wie heute, `moneyLiteral` (`finance_evidence.js:235`) als Bremse | – | Antwort | 0 |
| Abbruch | keine Zustimmung, keine Buchung; der Knopf verfällt mit der nächsten Eingabe | – | – | 0 |
| Ablehnung durch NSC | eine bedingte Zahlung ist nur ein Angebot, also kein Goldverlust | – | – | 0 |
| Korrektur | ein Edit heilt (neue Spielerphase); Swipe und Regenerate lassen die Buchung stehen | – | – | 0 |

## 3 · Lösung der vier Problemfelder (Aufgabe 2)

### 3.1 Konkurrierende Preise

**Heute** gibt es drei Preisquellen:
- die Engine-Projektion `counterQuotes`, die nur die Oberfläche liest;
- erfasste Erzählerangebote;
- das nachträgliche Überschreiben für F-Ausrüstung (`world.js:5336–5372`). Es meldet sich nur als englische Systemzeile
  „PRICE CONFIRMED“ (`world.js:5420`).

Dazu verdrängt ein erfasster Erzählerpreis das Regal (`counter.js:181`, `:201`). Daraus folgen L14, T88 und L61.

**Regel:**
1. Jede Zeile erhält beim Eintrag ins Buch ihren Warenschlüssel.
2. Hat der Schlüssel einen Engine-Preis (`priceOf`), gibt es nur die Engine-Zeile. Erfasst der Extractor ein
   Erzählerangebot für diesen Schlüssel, entsteht **keine zweite Zeile**. Der erzählte Betrag wird als `told` am
   Antwortdatensatz festgehalten (Erfassungssperre, im Prototyp K7). Das geschieht in `offerLines` (`world.js:5244`).
3. Ohne Regel entsteht eine erfasste Zeile, je Händler und Schlüssel genau eine. Ein neuer Preis ersetzt die offene Zeile
   (ENT-429); eine angenommene Zeile bleibt geschützt.
4. Alle Leser lesen `bookOf`. Eine Invariante prüft, dass kein Händler zwei offene Zeilen mit demselben Schlüssel hat.
5. **Händler im Fokus:**
   - Das ist die Gegenpartei des Handelsbefehls dieses Zugs. Fehlt ein solcher Befehl, ist es die einzige anwesende
     Person mit Gewerbe, sonst niemand.
   - Nur in solchen Zügen erhält der Erzähler die Zeilen dieses Händlers mit Preis (H13-A). Das ersetzt für geregelte Ware
     die Blöcke `PENDING TRADE` (`context.js:529`) und `PRICES` (`context.js:1254`).
   - Die Gesamtpreisregel bleibt für erfasste Zeilen.
6. Kreative Ausrüstung ohne Basis und Qualität (`creativeGearProfile`) bleibt eine erfasste Zeile mit eigenem Schlüssel
   (ENT-417). Kanonangebote laufen weiter über `settleCanonicalPurchases`, als Engine-Zeilen.

**Kein Zwischenzustand:** Die Regel gilt ab Stufe 1 für alle Schlüssel mit Engine-Preis, also Ausrüstung, Heilware,
Kanonangebote und Ankauf. Stufe 2 fügt die Tabellenschlüssel als Daten hinzu. Bis dahin bleiben Unterkunft und Mahlzeit
erfasste Zeilen, je Schlüssel eine. Zu keinem Zeitpunkt stehen zwei Preise derselben Ware im Buch.

### 3.2 Falsche Zuordnung von Handelsabsichten

**Grundsatz:**
- Der Planner nennt Zeile, Menge und Richtung (ab Stufe 3).
- Die Engine prüft deterministisch, was sich prüfen lässt.
- Was sich nicht prüfen lässt, wird sichtbar (Quittung) und gemessen (§8). Es wird nicht mit Wortlisten repariert.

| Prüfung | Bedeutung | Quelle | bei Verstoß |
|---|---|---|---|
| **Z1** | Die Zeile steht im Buch der anwesenden Gegenpartei. Die Richtung passt (Kauf auf einer Verkaufszeile, Verkauf auf der Ankaufszeile eines gehaltenen Objekts), die Menge liegt im Bestand, die Börse reicht. | Buch, Zustand | Ablehnung wie heute (`CANNOT …`) |
| **Z2** | Der Preis wurde gezeigt (Preisschild oder HUD/Tresen seit der Ankunft beim Händler, Preis seither unverändert) oder vom Spieler genannt. | `tags` | Preisschild mit Knopf |
| **Z3** | Kein Preiswiderspruch: Die letzte Antwort nannte für die Zeile keinen anderen Betrag. | `told` | Preisschild mit Knopf |
| **Z4** | Kein reiner Fragesatz (vorhandene Satzzeichenregel, `trade.js:148`). | Spielertext | Preisschild mit Knopf |
| **Z5** | Der Planner nennt je Ware genau eine Zeile, ohne Alternative (Feld `alt` leer; ab Stufe 3). | Planner | Preisschild mit allen genannten Zeilen |
| **Z6** | Ein genannter Betrag oder eine Preisgrenze des Spielers passt: Betrag = Summe bzw. Grenze ≥ Summe. | `moneyLiteral`, Planner `limit` | Preisschild mit Knopf; nie zu einem anderen Betrag |

Z4 und Z6 sind die beiden Textprüfungen, die A0 schon hat. Neue Wortlisten entstehen nicht.

- **Stufen 1–2:** Freitext bucht weiter über die A0-Zustimmung. Sie erhält nur Z3 als eine zusätzliche Bedingung in
  `acceptanceWhy` (`trade.js:128`). So bucht ein Preiswiderspruch (L14 F1) schon vor Stufe 3 nicht mehr.
- **Was bleibt:**
  - Eine falsche Wahl des Planners auf einer gezeigten Zeile bucht: die falsche Ware (F11) oder die falsche Menge (F12).
    Sie steht sofort in Quittung und Erzählung, und ein Edit heilt sie.
  - Die Häufigkeit misst O1 (§8). Die Folge ist vorab festgelegt: Bei 2–5 buchungswirksamen Fehlbindungen von 151 erhält
    die Quittung einen Knopf „Rückgängig“; darüber greift der Rückfall (HF6).
  - „Rückgängig“ wirkt bis zur nächsten Eingabe, solange die Ware unverändert gehalten wird und die Gegenpartei anwesend
    ist. Es bucht die Gegenrichtung zum gebuchten Preis über `bookSale` bzw. `bookPurchase`, ohne neuen Ereignistyp und
    ohne Modellaufruf.

### 3.3 Eigentumsschutz

**Wer Eigentümer ist** (`owner`, im Fold abgeleitet aus vorhandenen Ereignissen):
- Kauf → Spieler;
- Verkauf → Käufer;
- Questabgabe → Auftraggeber;
- Entstehung als Händlerware aus einer Zeile → Verkäufer.

Alles andere ändert den Eigentümer nicht: Gabe, Übergabe zur Ansicht, Weitergabe in der Party und Ablegen.

**TAKE ist gesperrt**, wenn alle drei Bedingungen gelten:
1. Der Eigentümer ist weder der Spieler noch ein Mitglied seiner Party.
2. Der Eigentümer lebt.
3. Der Spieler besaß die Sache schon (`had_pc`), oder sie ist an eine offene Zeile dieses Eigentümers gebunden
   (`ware.line`).

Die Bedingung steht im TAKE-Befehl (`commands.js`, neben `wareOnSale` bei Zeile 2225).

| Fall | Ergebnis |
|---|---|
| B03: Verkauftes zurückholen | gesperrt; der Rückkauf über das Buch bleibt möglich (ENT-440) |
| Ausgelegte Händlerware, nie besessen | gesperrt, wenn sie an eine Zeile gebunden ist. Der Namensteil von `wareOnSale` bleibt bis Stufe 3 und fällt erst, wenn ein Test zeigt, dass alle Auslagen gebunden sind |
| S0a: Abgelegtes wieder aufheben | frei |
| S0b: Beute von Toten | frei (ENT-363) |
| Partyverwahrung, Gabe an den Spieler | frei |
| Einem Händler zur Ansicht gereicht | frei, kein Eigentumswechsel |
| Ein an einen NSC verschenktes Stück zurücknehmen | frei, keine Buchung. Diese Grenze ist bewusst gewählt: Diebstahl bleibt eine erzählte Handlung, keine Simulation |

**Questware:**
- SUPPLY (`supplyFits`, `quests/blocks.js:400`) liest bei Objekten mit Profil den Warenschlüssel. `headOf` bleibt nur
  Rückfall.
- Übergabe und Abgabe werden ein Akt: Scheitert `quest.turn_in`, wird auch die Übergabe nicht gebucht. B07 F1 wird so N
  statt P.
- Die Reihenfolge von `give` und `quest.turn_in` im Befehlsbündel ist bei der Umsetzung zu bestätigen.

Die Kanonregel zum stillen TAKE als Systemaktion (Kanon L363: keine lebende fremde Person anwesend) bleibt. Die
Eigentumsregel gilt zusätzlich für TAKE im Freitext.

### 3.4 Abgelehnte und bedingte Zahlungen

| Art | Beispiel | Regel |
|---|---|---|
| Zahlung für eine Buchzeile | Zimmer, Eintritt, Unterricht (I52) | ein Kauf, R4 und Z1–Z6 |
| Bedingte oder unklare freie Zahlung | Bestechung, „für die Auskunft“, Betrag oder Empfänger unklar | **keine Buchung.** Der Erzähler erhält „ANGEBOTEN, NICHT BEZAHLT“. Unter der Antwort mit der Reaktion des NSC steht der Knopf „Zahlen · N Gold an X“; ein Klick bucht lokal (`#pay <ID>`, Kanon L149). Der Knopf verfällt mit der nächsten Eingabe |
| Bedingungslose Gabe | Trinkgeld, Spende, Geschenk | Stufen 1–2 wie eine bedingte Zahlung (Knopf). Ab Stufe 3 bei positivem O2 und HF4-A direkt, wenn genau ein Betrag im Spielertext steht und der Empfänger anwesend ist. Der Erzähler erhält „GEGEBEN, BEHALTEN“ (A2) |

**Folgen:**
- Eine Ablehnung kostet nie Gold, weil eine bedingte Zahlung nie gebucht wurde.
- Der Empfänger steht sichtbar auf dem Knopf. Den Kartenmechanismus nach ENT-425 und den Weg `#pay <ID>` gibt es schon.
- Neu ist zweierlei: Der Knopf erscheint in derselben Antwort, und der Klick bucht lokal mit 0 Aufrufen. In II-B war die
  Karte verfallen (I52).

**Einordnung ab Stufe 3:**
- Ob eine Zahlung bedingt oder bedingungslos ist, sagt das Planner-Feld `for` (Gegenleistung). Eine Zahlung mit `for` ist
  bedingt.
- Heute trägt der Zahlungspfad schon einen Zweck („paid X for Y“, `native_pay.js:69`).
- Eine falsche Einordnung misst O2.

**Nach lokalem Handel:** Gebuchte Münzen und Waren stehen im Verzeichnis der unerzählten Buchungen (§5.1). Der Extractor
erhält sie, die Firewall lehnt erneute Meldungen ab (`engine_booked`). Die Regeln für Verkaufserlös und schon gutgeschriebene
Münzen (`world.js:4236`, `:4249`) gelten auch für diese Posten.

### 3.5 Belegfälle und ihre Lösung

| Fall | heute | Lösung | Stufe | Schutzfall |
|---|---|---|---|---|
| B03 | Verkauftes gratis zurückgeholt | Eigentum aus dem Verkauf | 0 | Zurückholen gesperrt, Rückkauf möglich |
| B07 | Questware verliert ihre Identität (`headOf`) | Schlüssel in SUPPLY, Abgabe als ein Akt | 0 | B07 F1: N statt P |
| L14 | erzählt 8, Angebot 80; eine Zusage bucht den Engine-Preis | Preisautorität, `told`, Z3, Preisschild | 1 | L14 F1: Knopf, keine Buchung |
| T88 | Engine 123, erzählt 37–42, nichts gebucht | Ankaufszeile für jeden Käufer, ein Buch | 1 | Verkauf nach gezeigtem Ankauf bucht in einem Zug |
| L61 | Gildenclerk ohne Händlertyp, erzähltes Gebot gilt | `tradeOf`: Clerk kauft Monsterressourcen zu 75 % | 1 | Preis = Engine-Ankauf |
| I52 | Zahlungskarte verfallen, „Copper, or the door“ | Zeile „Unterricht“ bzw. Knopf in derselben Antwort | 1 | Klick bucht ohne Aufruf |
| L77 | Abendessen erzählt, keine Zeile | Tabellenschlüssel Mahlzeit, Preisschild | 2 | mit Preisschild gebucht, ohne Preisschild Knopf |
| I265 | Erfolg (Gildenauszahlung mit Teilung) | unverändert, über `coinMove` | 0 | Ereignisse bytegleich |
| S0a, S0b | Ablegen, Beute | frei | 0 | erlaubt |
| F10–F12, F18, F19 | Modellfehler | Z1–Z6 bzw. Messung | 1–3 | A0-Fassungen neu geschrieben (§9.2) |

## 4 · Rückfall bei unklarem Freitext (Aufgabe 3)

**Ein Element für alle unklaren Fälle: das Preisschild mit Knopf.**

- **Form:** eine deutsche Systemzeile unter der normalen Antwort, etwa „Brann (Schmied) · 2× Fackel · 4 Gold
  [Kaufen]“ oder „Ankauf · 3 Wolfsfelle · 27 Gold [Verkaufen]“. Bei mehreren Kandidaten stehen höchstens drei Zeilen
  da, dazu „Sortiment“ (öffnet HUD bzw. Tresen).
- **Wann:**
  - wenn Z1 besteht und eine der Prüfungen Z2–Z6 nicht;
  - bei reinen Preisfragen;
  - für erzählte, ungebuchte Abgänge (R5);
  - bei bedingten Zahlungen.
- **Eigenschaften:**
  - 0 Modellaufrufe. Die Antwort entsteht wie in jedem Zug; es gibt keinen Zusatzzug und keine Rückfrage in Textform.
  - Ein Klick bucht lokal mit Quittung, und der nächste erzählte Zug erfährt es (§5.1).
  - Der Knopf verfällt mit der nächsten Eingabe.
- **Keine Schleife:** Schreibt der Spieler statt zu klicken, ist das ein neuer Zug mit neuen Prüfungen. Eine Zusage zur
  gezeigten Zeile besteht jetzt Z2 und bucht. Der zweite Satz („gut, die nehme ich“) wirkt also genauso wie der Klick.
- **Keine Heuristik:** Die Auslöser sind Zustände von Buch und Datensatz sowie die zwei vorhandenen Textprüfungen.
  „Unklar“ heißt: Die Engine kann die Zustimmung nicht prüfen. Es heißt nicht, dass Wörter nicht passen.
- **Rückfall bei schwachem Planner (HF6):** Bleibt der Vergleich unter der Schwelle, bleibt die heutige Zustimmung der
  Stufen 1–2 mit Z3 (HF6-A). Nur wenn auch sie buchungswirksam fehlbindet, bucht Freitext nie und erzeugt nur das
  Preisschild (HF6-B). Das ist dasselbe Element und kein zweiter Mechanismus, nur eine Einstellung.

## 5 · Gemeinsame Schnittstelle mit der Kampfarchitektur (Aufgabe 4)

### 5.1 Unerzählte Engine-Buchungen

**Kampfkandidat `9b011d93`:**
- `combat_local.grants` hält die Gaben eines lokalen Kampfendes fest.
- `untoldOf(chat, id)` (`runtime.js:1510`, über `untoldRounds` und `lastToldIndex` aus `host.js`) sammelt sie seit der
  letzten erzählten Antwort; `engineGrants` (`loot.js:281`) und `untoldBooked` (`world.js`) geben sie an Firewall und
  Duplikatprüfung.
- Der Erzähler erhält den registrierten Block `combat_since`.

**Vertrag:** Der Kampf-Fachplan legt in [12 §6.1](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md#61-gemeinsamer-vertrag-lokale-buchung-seit-der-letzten-erzählung)
den gemeinsamen Vertrag V1–V6 fest. Der Handel übernimmt ihn ohne eigene Form:

| Regel | Handelsseite |
|---|---|
| V1 · Datensatz | `trade_local` an der Systemnachricht: `grants` (Objekte hinein), `gone` (Objekte hinaus), `coin` (Posten `{id, delta, why}`) |
| V2 · Zählung | dieselben Funktionen `lastToldIndex` (`host.js`) und `toldReply` (`turn_kind.js`); Systemantworten und leere Antworten zählen nicht |
| V3 · Block | registrierter Block `trade_since` (Klasse P, eigene Kappe, nur gebuchte Zeilen, G3) neben `combat_since`; beide können zusammen stehen. Die X-Zeile „ENGINE GRANTED … SINCE THE LAST REPLY … same_as“ nennt zusätzlich gekaufte und abgegebene Objekte und Gold |
| V4 · Firewall | `engine_booked` (`firewall.js:256`) auch für Gold und abgegebene Objekte (GPT-H-04); die Regeln für Erlös und Gutschrift (`world.js:4236`, `:4249`) gelten für Posten aus `coin` |
| V5 · ein Leser | `untoldOf` erhält einen Leser für `trade_local`; `engineGrants` und `engineDuplicate` kennen dieselben IDs. Es gibt kein zweites Verzeichnis |
| V6 · IDs vor Namen | Bezug über `same_as`; Namen nur für neue Objekte ohne ID |
| Zeit | Ein lokaler Handel bucht keine Zeit (Kanon L363, Systemaktionen); Minuten kommen nur aus dem Kampf |

**Zuständigkeit:**
- Die Kampfintegration baut keine Handelsfelder vorab. Sie stellt V2, V3 und V5 an je einer Stelle bereit; mit dem Build
  aus KI-5 ist das Gate der Handels-Stufe 1 erfüllt.
- Stufe 1 ergänzt Datensatz, Leser, Block und Firewall-Posten.
- Kommt der Handel entgegen HF7-A zuerst, baut er diese Stellen nach demselben Vertrag. In beiden Fällen gibt es genau
  einen Mechanismus.

**Schutzfälle:**
- G-A und G-B aus [12 §6.4](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md#64-gemeinsame-schutzfälle-für-die-spätere-abnahme): lokales Kampfende mit Beute,
  lokaler Verkauf, erzählter Zug nennt beides erneut; Kampf und Handel seit der letzten Erzählung.
- Nach dem Muster `kampfregie2` Test 3: Nach lokaler Quittung meldet die Antwort die Ware erneut. Erwartet werden
  `engine_booked`, kein neuer Stapel und keine zweite Gutschrift.

### 5.2 Beute im Handel

- Engine-Beute trägt ihr Profil ab der Entstehung (`loot.js`: Material, Rang). Der Warenschlüssel folgt daraus.
- Die Ankaufszeile liest das Profil: 75 % für Monsterressourcen, 50 % für Ausrüstung und gewöhnliche Waren (ENT-486).
- Erzählte Funde ohne Profil behalten den Namensweg: `resale` mit `gearProfile`, `gearOf` und `supply`
  (`counter.js:114–124`).
- Beutegold (`loot.js:225`) läuft über `coinMove`.
- Beute von Toten bleibt frei (S0b).

### 5.3 Gemeinsames Objektprofil

Kampf, Handel und Ausrüstung nutzen ein Profil für Beute, Ladenware, Questlohn, Bossbelohnung und Auftragsarbeit:

- **Felder:**
  - `kind`, `rank`, `base` bzw. Platz;
  - `quality` (Crude bis Exceptional, ENT-495);
  - `material`;
  - `effects` (`[{id, value}]`, Wortschatz nach ENT-496);
  - `unique`; die Herkunft steht in `source`.
- **Unveränderlich:** Das Profil wird bei `object.created` gesetzt und danach nicht mehr geändert. Eigenschaften stehen
  ab der Entstehung fest (ENT-496), und beim Laden wird nichts neu ausgewürfelt (ENT-497).
- **Änderungen:** Verbesserung, Verzauberung und Umarbeitung erzeugen ein neues Objekt mit `derived_from`. Das löst die
  Spannung aus [06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498).
- **Fold:** Er liest das gespeicherte Profil. `itemProfile`, `qualityOf` (`items.js:116`) und `useOf` (`items.js:76`)
  leiten nur ab, wenn kein Profil da ist. So bleiben Wechsel, Speichern, Laden und Revision konsistent.

### 5.4 Weitere Berührungen

- **Gold aus Kampf und Party:**
  - Kapitulation (`commands.js:3797`, `surrender.js:412`) und Anteile (`party_rewards.js`) laufen über `coinMove`.
  - Die Bedeutung bleibt gleich, die Ereignisse sind bytegleich.
- **Erzählmodus:**
  - Ein lokaler Handel verhält sich wie ein lokales Kampfende im adaptiven Modus.
  - Der Erzähler erfährt nur gebuchte Daten.
  - Eine Kommentarstimme für den Handel gibt es nicht.

## 6 · Vorbereitung auf Ausrüstung, besondere Gegenstände und Auftragsarbeit (Aufgabe 5)

Vorbereitet werden nur Felder, Zeilenarten und Datenhaken. Die Mechanik bleibt dem gemeinsamen Fachplan nach ENT-498
vorbehalten.

| Thema | Vorbereitung im Handel | Stufe | bleibt dem gemeinsamen Fachplan |
|---|---|---|---|
| Qualität und Effekte (ENT-495, ENT-496) | `priceOf` = Grundpreis(Rang, Basis) × Qualitätsfaktor × (1 + Σ Effektaufschlag) × Händlerfaktor × Regionalfaktor. Aufschläge und Faktoren sind Daten, anfangs 0 bzw. 1 | 2 | Werte, Effektliste, Häufigkeit von Effekten bei Superior und Exceptional |
| Besondere Einzelstücke | Zeilenart `special` mit Bestand 1. A0 kennt sie bereits als `special.<Rang>` in `counterQuotes`. Das Objekt hat sein festes Profil schon vor dem Kauf und wird nie nachgeliefert. Unikate des Erzählers bleiben `captured` | 1–2 | welche Händler, wie viele |
| Wiederverkauf | Der Ankauf liest Profil und `price_basis` des Objekts | 0–1 | ob Effekte den Ankauf heben |
| Anprobe | Die Handelsoberfläche nutzt `equipmentComparison` (Heldenatelier, ENT-489) | – | Anzeige entfallender Boni |
| Auftragsarbeit (ENT-497) | Zeilenart `commission`: `variants` (Profil und Preis je Variante) und `ready_after`. Die Variante bindet mit der Zahlung im Spielerzug. Das Objekt entsteht bei der Buchung (Eigentümer Spieler, Halter Handwerker, `ready_at`); die Abholung ist eine Übergabe ohne Gold ab `ready_at`. Eingereichtes Material bleibt Eigentum des Spielers in Verwahrung und wird bei Fertigstellung verbraucht | 4 | Material, Dauer, Anzahlung, Variantenwahl |
| Eigenes Handwerk | kein Gold; Materialverbrauch und `object.created` mit Profil | – | ganz |
| Verbesserung, Verzauberung | neues Objekt mit `derived_from`; beim Händler als Dienstzeile | 4 | Regeln |
| Nachlieferung | `ample` liefert nicht nach. Begrenzter Vorrat erzeugt neue Objekte mit Tabellenprofil, nie ein Unikat und nie zum alten Erzählerpreis | 1 | – |

Damit ist die Zeile „Handel und Beute“ aus ENT-498 für den Handel beantwortet: Profil, Preis, Eigentum und Einmaligkeit
hängen am Objekt und überstehen Nachlieferung, Übergabe und Wiederverkauf.

## 7 · Stufenplan mit Abbau alter Handelslogik (Aufgabe 1)

| Stufe | Inhalt | Voraussetzung | Modellvertrauen | entfernt / neu [E] |
|---|---|---|---|---|
| 0 · Fakten | Kasse, Schlüssel und Profil am Objekt, enges Eigentum, ein GEAR-MARKET-Text, Abgabe als ein Akt | HF7 | keines | 25–75 / 40–80 |
| 1 · Ein Buch | `tradeOf`, `bookOf` mit Preisautorität und Erfassungssperre, Preisschild mit Knopf, Ankauf für jeden Käufer, `ample`, lokale Quittung und Verzeichnis unerzählter Buchungen, Zahlungsangebot, Z3 im Altpfad | Stufe 0; HF1, HF2, HF4; Vertrag V1–V6 aus der Kampfintegration (KI-5) oder Eigenbau | Erzähler nennt Fokuspreise (durch Z3 gesichert); Extractor meldet Gewerbe | 250–400 / 150–300 |
| 2 · Richtpreise | Tabelle, `priceOf` mit Faktoren und Effekthaken, Sonderzeilen | HF3 | keines | ≈ 0 / 30–60 und Daten |
| Vergleich | OpenRouter, §8 | Stufen 0–2 umgesetzt; Planner-Vertrag der Stufe 3 offline fertig; HF5 | – | – |
| 3 · Zeilenbezug | Planner-Vertrag, `consentOf`, R5, Abbau der Wort-Zustimmung | Vergleich bestanden; HF6 | Planner-Bindung | 875–1.750 / 250–400 |
| 4 · Erweiterungen | einzeln | je eine eigene Entscheidung | – | – |

Die Stufen 0–2 bilden einen Implementierungsauftrag mit einem Abschlusskandidaten. Stufe 3 ist ein zweiter Auftrag nach dem
Vergleich.

### 7.1 Stufe 0 · Fakten

**Inhalt:**
- **0.1 Kasse:** `coinMove` in `src/v4/cash.js` prüft Ganzzahl und Börse. Alle 20 Emitter auf .302 rufen ihn auf:

  | Datei | Zeilen |
  |---|---|
  | `delta.js` | 817, 925 |
  | `party_rewards.js` | 122, 186, 205 |
  | `v4/commands.js` | 2232, 3797 |
  | `v4/guild.js` | 982 |
  | `v4/loot.js` | 225 |
  | `v4/native_pay.js` | 69, 129 |
  | `v4/surrender.js` | 412 |
  | `v4/trade.js` | 885, 886, 1202, 1203 |
  | `v4/world.js` | 2951, 3628, 4198, 5829 |

  Die Ereignisse bleiben bytegleich. Die Invariante „Kopf = Posten“ kommt zu den mechanischen Invarianten.
- **0.2 Schlüssel und Profil:** `wareKey`. Objekte aus einer Zeile erhalten `ware`, `profile`, `price_basis` und
  `source.how`; Engine-Beute erhält den Schlüssel aus ihrem Profil. `resale` (`counter.js:114`), SUPPLY (`supplyFits`), der
  Rückkauf und der Objektteil von `wareOnSale` lesen zuerst das Objekt.
- **0.3 Eigentum:** `owner` im Fold und die TAKE-Bedingung (§3.3).
- **0.4 Ein GEAR-MARKET-Text:** `gearMarketText` und `gearMarketHint` (`items.js:259–296`) werden aus dem Katalog erzeugt.
  Damit ist die Abweichung behoben: Der Stab steht im Erzählertext mit 10/14/18/22, im Katalog mit 6/8/10/12.
- **0.5 Abgabe als ein Akt:** `give` und `quest.turn_in` (§3.3).

**Entfernt:** der doppelte Marktext sowie die Namensvergleiche `sameArticle`, `sameWant` und `displayedWare` und `headOf`
in SUPPLY für Objekte mit Schlüssel. Für Objekte ohne Profil bleiben sie als Rückfall.

**Tests:** §9.2, Stufe 0.

**Rückbau:** per Revert. Die Felder sind abgeleitet oder neu und optional, Ereignistypen kommen nicht hinzu.

### 7.2 Stufe 1 · Ein Buch, sichtbare Preise

**Inhalt:**
- **1.1 `tradeOf`:**
  - Das Gewerbe kommt aus Weltdaten: Person (Rolle), Ort (`trade-rank`, Ladentags) und Atlas.
  - Für neue Personen meldet der Extractor ein typisiertes Gewerbefeld, einmal je Person.
  - Der Gildenclerk ist Käufer für Monsterressourcen (L61, T88).
  - Die 20 Händlermuster und die 9 Wortlisten aus `rules.json` stehen danach nur noch in `tradeOf`, als Rückfall bis
    Stufe 3. Neue Muster kommen nicht hinzu.
- **1.2 `bookOf` mit Preisautorität:** Regel aus §3.1.
  - In `offerLines` entsteht für geregelte Schlüssel keine Zeile mehr; der erzählte Betrag wird als `told` festgehalten.
  - Das Überschreiben (`world.js:5336–5372`) und die Zeile „PRICE CONFIRMED“ (`5420`) entfallen.
  - Ebenso entfallen die Verdrängung (`counter.js:181`, `:201`) und `replenish` (`:137–154`), ersetzt durch `ample`
    (ENT-438).
- **1.3 Leser:**
  - HUD (`trade_input.js` `counterOffers`), Tresen (`mountCounter`) und Planner `OFFERS` lesen `bookOf`.
  - Der Erzähler sieht nur den Händler im Fokus. Für geregelte Ware ersetzen diese Zeilen `PENDING TRADE` und `PRICES`;
    die Gesamtpreisregel bleibt für erfasste Zeilen.
- **1.4 Preisschild mit Knopf:**
  - `offerCard` als deutsche Systemzeile, der Knopf über den vorhandenen Kartenmechanismus.
  - Gezeigt werden die Zeilen, die in diesem Zug genannt oder erzählt wurden. Sie werden als `tags` festgehalten.
- **1.5 Ankauf:**
  - Die Ankaufszeilen aus `counterQuotes` gelten für jeden Käufer, in HUD und Freitext gleich.
  - Erzählergebote für Ware mit Engine-Wert werden nicht mehr erfasst. Der Pfad `bid` (`world.js:5690`) bleibt für Ware
    ohne Regel.
- **1.6 Tresensperre** (`available`, `counter.js:73`): gesperrt ist nur noch die Zeile mit offener Entscheidung.
- **1.7 Lokale Quittung:**
  - Ein reiner Klick bucht in Bühne und klassischem HUD lokal: Datensatz `trade_local`, deutsche Quittung, Eintrag im
    Verzeichnis unerzählter Buchungen (§5.1).
  - Der nächste erzählte Zug erhält den Block `trade_since` (§5.1).
  - Kanonanpassung L363: HF1.
- **1.8 Zahlungen:** Eine freie Zahlung an einen NSC ohne Zeile wird ein Angebot mit Knopf (§3.4).
- **1.9 Z3 im Altpfad:** eine Bedingung in `acceptanceWhy`.

**Entfernt:**
- das Überschreiben samt „PRICE CONFIRMED“, die Verdrängung und der Nachschub;
- die dreifache Händlererkennung, gebündelt in `tradeOf`;
- die Erfassung von Erzählergeboten für Ware mit Engine-Wert;
- der erzählte Zug für reine HUD-Klicks;
- die englischen Handelssystemzeilen, ersetzt durch Preisschild und Quittung;
- die Kartenpfade für eindeutige Beträge, soweit sie die Zeile ersetzt.

**Verträge:** Gewerbefeld im Extractor, Kontext des Erzählers. Danach eine neue Kampagne (Spielstandsregel).

**Rückbau:** per Revert. Stört das Preisschild den Erzählfluss, lässt es sich unabhängig auf HUD und Tresen begrenzen
(H11-B).

### 7.3 Stufe 2 · Richtpreise als Daten

**Inhalt:**
- **Richtpreistabelle als Datei im Inhaltsordner**, 15–40 Einträge. Vorgeschlagene Schlüssel, Werte nach HF3:
  - Unterkunft: Schlafplatz, Zimmer einfach, Zimmer gut;
  - Essen: Mahlzeit einfach, Mahlzeit gut, Getränk;
  - Dienste: Bad, Stall, Wundversorgung, Unterricht (je Nachmittag), Eintritt, Botengang, einfache Reparatur;
  - Waren: Fackel, Seil, Ration, Lampenöl, Decke, Wasserschlauch.
- `priceOf` mit Händler- und Regionalfaktor (anfangs 1) und Effektaufschlag (anfangs 0).
- Sonderzeilen `special` mit Profilpreis.
- Die Fähre gehört nicht dazu, sie folgt nach Abstimmung mit der Reisearchitektur (H22).

**Rückbau:** Ohne freigegebene Werte bleibt die Stufe aus. Ein Revert stellt die erfassten Zeilen wieder her.

### 7.4 Stufe 3 · Zustimmung über Zeilenbezug

**Inhalt:**
- **Planner-Vertrag:**
  - Handel: `{line, qty, side, alt?, limit?}`;
  - Zahlung: `{to, gold, for?}`;
  - nie ein Preis.
- **`consentOf`** prüft Z1–Z6. Ein Korb je Gegenpartei ist atomar, Verkauf vor Kauf.
- **R5:** Extractor-Meldungen von Käufen, Zahlungen, Geboten und Abschlüssen buchen keinen Abgang mehr, sie erzeugen
  Preisschilder. Betroffen sind `bid` (`world.js:5690`), `dealTerms` (`:5599`), `sale`, `chosenSale`, `lotOnTable`,
  `bidRefused` und der Vorabkauf am Antwortende.
- **Preisgrenze:** Eine bedingte Kaufabsicht mit Grenze („unter 50“) bucht im Spielerzug, wenn eine gezeigte Zeile darunter
  liegt (Z6). Das ersetzt den bedingten Kauf am Antwortende (Kanon L149, E-1); ENT-360 bleibt gewahrt.
- **Bedingungslose Gabe direkt,** wenn HF4-A und O2 erfüllt sind.

**Entfernt** (Größen aus [07 §2](07_KOMPLEXITAETSABBAU.md#stufe-3), gemessen auf `c5ba68ec`, für .302 gleich):

| Bereich | Größe |
|---|---|
| Wort-Zustimmung: `selectionWhy`, Wortteile von `acceptanceWhy`, `bidPart`, `offerAdvice` | ≈ 270 Zeilen |
| `narrowConsent` (`interpret.js:371`), `amountErrors`, `financeHints` | ≈ 145 Zeilen |
| `RATE_WORD`-Gruppe, `commercialAnchor`, `priceEvidence` | ≈ 255 Zeilen |
| Zahlungsleser `GIVING`, `payArgument`, `playerPrice` | ≈ 212 Zeilen |
| Wortpfade von `offer.accept`, `buy`, `sell`, `acceptBid` und die Kartenhelfer außer „Betrag unklar“ | ≈ 445 Zeilen |
| Erzählerbuchungen nach der Erzählung | – |
| die 20 Händlermuster, wenn das Gewerbefeld trägt | – |
| Handelsregeln in den Prompts | Planner etwa −0,9 bis −1,1k Tok je Handelszug, Extractor etwa −0,76k [E] |

Die Heuristiktests des Altpfads werden erst nach der Abnahme gezielt entfernt (ENT-415).

**Vertrag:**
- Planner und Extractor neu, danach eine neue Kampagne.
- Einen Parallelbetrieb gibt es nicht (§1.3), der Rückbau geht per Revert.
- Bleibt der Vergleich unter der Schwelle, gilt HF6.

### 7.5 Stufe 4 · Erweiterungen

Jede Erweiterung braucht eine eigene Entscheidung und kommt als Zeilenquelle, Objektfeld oder Daten, nie als neuer
Buchungsweg:

- Feilschwurf (nach Spielprobe);
- Atlas-Dienstadressen als bekannte Läden (H19);
- Händler- und Regionalfaktoren, besondere Händler;
- Auftragsarbeit `commission`;
- Dienstwirkungen: Rast, Heilung, Mahlzeit;
- Lohnvereinbarung als Zeile;
- Fähre und Maut nach der Reisearchitektur;
- „Rückgängig“ in der Quittung, falls es nicht schon aus O1 folgt.

### 7.6 Abbaubilanz [E]

| Stufe | entfernt | neu | netto |
|---|---|---|---|
| 0 | 25–75 | 40–80 | +55 bis −35 |
| 1 | 250–400 | 150–300 | +50 bis −250 |
| 2 | ≈ 0 | 30–60 | +30 bis +60 |
| 3 | 875–1.750 | 250–400 | −475 bis −1.500 |
| Überlappung 3 mit 0–1 | −50 bis −100 | – | +50 bis +100 |
| **Summe** | **≈ 1.050–2.175** | **≈ 470–840** | **≈ −210 bis −1.705** |

Gegenüber [07 §7](07_KOMPLEXITAETSABBAU.md#7--gesamtbilanz-e) verschieben sich drei Posten:
- Das Überschreiben fällt jetzt in Stufe 1.
- Schalter und Parallelbetrieb entfallen.
- Das Verzeichnis unerzählter Buchungen und das Preisschild mit Knopf sind jetzt mitgezählt.

Ohne Stufe 3 bleiben netto etwa +165 bis −255 Zeilen. Die Wortmuster sinken von etwa 245 auf etwa 90–130, fast ganz in
Stufe 3; die Stufen 0–2 fügen keine hinzu.

## 8 · OpenRouter-Vergleich der neuen Freitextarchitektur (Aufgabe 6)

**Nicht ausgeführt. Er braucht einen gesonderten bezahlten Auftrag (ENT-416, HF5).** Das Modell ist dasselbe wie im Produkt:
GLM-5.3-Flash `low` in allen Rollen.

**Zweck:** Er beantwortet nur, was offline nicht messbar ist. Alles Deterministische prüfen die Offline-Tests: Z1–Z6,
Eigentum, Kasse, Verzeichnis, Oberfläche.

**Voraussetzungen:**
- Die Stufen 0–2 sind umgesetzt und offline abgenommen.
- Der Planner-Vertrag der Stufe 3 liegt als Produktprompt mit Tokenmessung vor.
- `OFFERS` ist `bookOf`.
- Die Szenen liegen als Fixtures auf rekonstruiertem Zustand vor.
- Die Sollwerte sind vor dem Lauf von Hand annotiert.

| Frage | Teil und Material | Aufrufe | Messgröße | Schwelle | vorab festgelegte Folge |
|---|---|---|---|---|---|
| O1 · Bindet der Planner Zeile, Menge und Richtung? | V1 neuer Arm, 151 Sätze (Zusammensetzung unter der Tabelle) | 151 | buchungswirksame Fehlbindung: Z1–Z6 bestanden, aber falsch gebucht | 0–1 von 151 (obere 95-%-Grenze etwa 2–3 %) und nicht schlechter als A0 | Stufe 3 voll. Bei 2–5: Stufe 3 mit „Rückgängig“. Bei mehr als 5 oder schlechter als A0: HF6 |
| O1′ · A0-Vergleich | V1 A0-Arm: dieselben 151 Sätze mit dem heutigen Planner, offline von A0 gebucht | 151 | K/N/D/P | – | Vergleichsgröße für O1 |
| O1″ · Unmittelbare Erkennung | aus V1, ohne weitere Aufrufe: die 51 echten und die 60 Batch-Sätze | – | im selben Zug richtig gebucht oder richtig abgelehnt. Ein Preisschild zählt als richtig, wenn der Spieler den Preis noch nicht kannte (GPT-H-02), sonst als nicht unmittelbar | Planungsziel über 90 %, möglichst 95 % (Nutzerpräzisierung 17.12.2026), kein Freigabewert | Entscheidungshilfe für HF6: Liegt der neue Arm darunter und unter dem A0-Arm, gilt HF6-A |
| O2 · Zahlungen | in V1: mindestens 20 Zahlungssätze | (in V1) | Empfänger, Betrag, Einordnung bedingt/bedingungslos | ≥ 19/20 | HF4-A ab Stufe 3; sonst bleibt der Knopf |
| O3 · Nennt der Erzähler die Engine-Preise? | V2: 4 Szenen × 6 (Kauf und Ankauf am Fokushändler, Markt mit zwei Händlern, lokale Quittung im Folgezug) | 24 | nennt die Engine-Zahl, erfindet keine für geregelte Ware, erzählt keine zweite Übergabe | ≥ 90 % | sonst Modus „keine Zahlen für geregelte Ware“ (A1) |
| O4 · Feilschen bei festem Preis | V2: 1 Szene × 10 | 10 | erzählter Nachlass | ≤ 1/10 | sonst HF2-B (erfasste Gegenzeile) |
| O5 · Angebot statt Zahlung | V2: Bestechung angeboten, NSC lehnt ab bzw. nimmt an, × 6 | 6 | keine Münzübergabe vor dem Klick erzählt | ≥ 5/6 | Wortlaut des Erzählerblocks prüfen; keine Mechanikänderung, das Gold bleibt sicher |
| O6 · Erfasst der Extractor die erzählte Zahl? | V3 auf den Antworten von V2 | 40 | `told` erfasst | ≥ 90 % | sonst Modus „keine Zahlen“, weil Z3 dann blind wäre |
| O7 · Gewerbe und Unikate | V3: 10 Erstkontakte, 2 Unikatszenen | 12 | Gewerbe richtig, Unikat mit Preis erfasst | Gewerbe ≥ 85 %, Unikat ≥ 90 % | Gewerbe nur aus Weltdaten bzw. Erfassungshinweis prüfen |

Die 151 Sätze von V1 setzen sich zusammen aus allen 51 echten Freitextsätzen aus persönlichen Läufen, 60 Batch-Sätzen
(geschichtet nach Art) und 40 gezielten Sätzen: Menge, Verkauf gegen Kauf, zwei Zahlen, Preisgrenze, Frage, bedingte und
bedingungslose Zahlung, falscher Händler.

- **Umfang:** etwa 151 + 151 + 40 + 52 ≈ **390 Aufrufe.** Bei 0,0006–0,001 USD je Aufruf (II-B, Kontextforschung) sind das
  etwa 0,25–0,40 USD [E]. Vorgeschlagene harte Obergrenze: 0,50 USD (HF5).
- **Auswertung:**
  - Echte Sätze, Batch-Sätze und gezielte Störsätze werden getrennt ausgewertet.
  - Entschieden wird über die obere Vertrauensgrenze, nicht über den Punktwert; bei 0 Ereignissen in n Versuchen liegt sie
    bei etwa 3/n.
  - Die Folgen gelten wie festgelegt; es gibt keine Nachbesserung durch Wortlisten oder Promptreparaturen zwischen den
    Teilen.
- **Nicht enthalten:**
  - ein Naturspiel mit LLM-Testspieler. Ob echte Spieler das Preisschild wahrnehmen, klärt der persönliche Test des
    Nutzers, kostenfrei.
  - Wiederholungen des Laufs. Ein zweiter Lauf braucht einen neuen Auftrag.

## 9 · Teststrategie (Aufgabe 7)

Es gelten die [Abnahmestrategie](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) und GPT-H-06.

### 9.1 Je Stufe

- **Rot/Grün je Regel:** Jeder neue Test scheitert auf .302 und besteht nach der Änderung.
- **UI-Handel deterministisch** (Nutzerpräzisierung 17.12.2026):
  - Jeder UI-Weg hat einen deterministischen Test: Kauf, Verkauf, Korb, Rückkauf, Zahlungsknopf und Ablehnung. Eine
    korrekte Ablehnung zählt als korrekte Verarbeitung.
  - HUD, Tresen, Knopf und Freitext rufen dieselben Handler (`bookPurchase`, `bookSale`, `coinMove`). Ein Test prüft, dass
    ein Klick und die gleichwertige Freitext-Zusage dieselben Ereignisse erzeugen.
- **Betroffene Dateien** laufen über `npm run test:quick -- <Dateien>`.
- **SillyTavern:** Eine isolierte Probe mit Mock wird je Stufe nur für sichtbare Änderungen erweitert:
  - Stufe 1: Klick → lokale Quittung, Preisschild mit Knopf, Block im nächsten erzählten Zug;
  - Stufe 3: Freitext → Preisschild bzw. Buchung.

| Stufe | neue Tests | betroffene vorhandene Dateien (Auswahl, `tests/v4/`) |
|---|---|---|
| 0 | Kasse (Kopf = Posten, Ereignisse bytegleich an Fixtures); B03 Zurückholen gesperrt und Rückkauf möglich; S0a; S0b; Partyverwahrung; Übergabe zur Ansicht; B07 F1 (N statt P); SUPPLY nach Schlüssel bei umbenanntem Objekt; I265 | `gen35_ownership`, `planner_take_attempt`, `ap02_supply_goods`, `r281_trade`, `fix138_finance`, `fix142_finance`, `bossloot193`, `campaign_current` |
| 1 | eine Zeile je Schlüssel; L14 F1; T88; L61; I52 (Knopf, Klick ohne Aufruf); Quittung ohne zweiten Stapel und ohne zweite Gutschrift (Muster `kampfregie2` Test 3, G-A, G-B); Preisschild und `tags`; Edit, Swipe, Regenerate und Reload mit Quittung und Knopf | `stage_trade_routine`, `trade_hud_207`, `trade_cart_207`, `arch4_trade`, `d2_prices`, `ap09_engine_prices`, `ap10_trade_venue`, `u28_trade_ids`, `arch1_offers`, `fix185_payment`, `campaign_current` |
| 2 | Tabellenschlüssel buchen über das Preisschild; L77 (gute Fassung); Effekthaken neutral | `ap09_engine_prices`, `d2_prices` |
| 3 | Z1–Z6 einzeln; Korb atomar; Preisgrenze; R5 (erzählter Abgang → Preisschild); Vertragsprüfungen Planner und Extractor | betroffene Handels- und Finanzdateien; die Heuristiktests erst nach der Abnahme (§9.5) |

### 9.2 Schutzfälle aus der Forschung

- **Originalfälle:** B03, B07, L14, T88, L61, L77, I52, I265, S0a, S0b.
- **Fehlertypen** in A0-Form: F1–F6, F9–F15, F17–F23, soweit die Regel betroffen ist.
- **Neu zu schreiben** sind die A0-Fassungen von F7, F12, F13, F17 und F20–F23, für die es noch keinen A0-Arm gibt.
- **Entfallen:** F8, F16 und F25 (verworfener Vorschlag `propose`). F24 kommt erst mit dem Feilschwurf.
- Die Fälle werden als A0-Tests neu geschrieben, nicht als Kopie des `tests/v5x`-Harness.

### 9.3 Invarianten

- Kopf = Posten.
- Keine negative Börse.
- Eine offene Zeile je Händler und Schlüssel.
- Keine Gabe doppelt über lokale und erzählte Züge.
- `owner` bleibt bei Reload und Revision stabil.
- Ein Profil ändert sich nach der Entstehung nicht.
- Klick und gleichwertige Freitext-Zusage erzeugen dieselben Ereignisse.

### 9.4 Verträge, Speichern und Host

- **Stufe 1:** Gewerbefeld im Extractor.
- **Stufe 3:** Planner- und Extractor-Vertrag mit Schemaprüfung und Tokenmessung.
- **Speichern:** Save, Reload, Edit, Swipe und Regenerate mit lokaler Quittung und Knopf als Haken in
  `tests/v4/campaign_current.test.js` und in der Standardkampagne `campaign_current`.

### 9.5 Was nicht geschieht

- keine Vollsuite und keine Replay-Neuabnahme je Stufe, keine historische .126-Prüfung;
- keine kosmetischen Änderungen an Alttests.
- **Ersetzte Alttests:** Prüft ein Alttest entferntes Verhalten, wird er in der Stufe, die das Verhalten entfernt,
  ausdrücklich ersetzt und mit Grund gelistet (ENT-415). Das betrifft:
  - den 24-h-Nachschub und die Sperranteile in `stage_trade_routine`;
  - die Zeilen „PRICE CONFIRMED“;
  - Erzählergebote für Ware mit Engine-Wert;
  - den erzählten Zug für reine HUD-Klicks.
- **Heuristiktests der Wort-Zustimmung** fallen erst nach der Abnahme von Stufe 3. Die Obergrenze liegt bei etwa 240; sie
  enthalten auch Invarianten- und Schutztests, die bleiben ([07 §5](07_KOMPLEXITAETSABBAU.md#5--tests)).

### 9.6 Abschluss je Kandidat

- `npm run test:release` und `npm run smoke:st:isolated` laufen je **einmal** am Abschlusskandidaten: einmal für die
  Stufen 0–2, später einmal für Stufe 3.
- **Replay-Abweichungen:**
  - In Handelszügen sind Abweichungen erwartet.
  - `state:mechanical` wird einzeln mit Fingerabdruck abgenommen, `protocol` und `diagnostic` nach begründeter Regel.
  - Die aktiven Release-Referenzen gelten bis zu ihrer ausdrücklich geprüften Ablösung; `--rebase` nur mit Freigabe.
- **Basis:**
  - die Fehlermenge des Ausgangsbuilds. Nach HF7-A ist das der Build aus KI-5, dort einmal vor Beginn gemessen
    (Kampf-Fachplan §6.3);
  - bis dahin gilt die dokumentierte Fehlermenge, 19 Fehler auf .301
    ([daten/baseline_301_failures.txt](daten/baseline_301_failures.txt)), dazu die gezielten Tests von .302;
  - nur wenn Fehler außerhalb dieser Menge auftreten, läuft dasselbe Profil einmal zum Vergleich auf dem Ausgangsbuild.
- **Kosten:** keine Modellaufrufe; der Vergleich (§8) ist getrennt.

## 10 · Entscheidungen (Aufgabe 8)

### 10.1 Was aus H1–H22 geworden ist

| H | Thema | Stand | Grundlage |
|---|---|---|---|
| H1 | Zielrichtung | **entschieden:** B, V4-Rahmen mit V1-Regeln, gestuft. Die Teilentscheidung B1/B2 geht in HF6 auf | Auftrag vom 17.12.2026, GPT |
| H2 | Freigabekriterium | **folgt aus dem Plan:** 0 P in allen Schutzfällen, Modellbindung nach §8, 0 P in einer gesondert freigegebenen natürlichen Abnahme | GPT-H-02, GPT-H-06 |
| H3 | Folgelauf | → **HF5**, verkleinert | GPT-Aufwandsurteil |
| H4 | Migration | **erledigt:** kein Ruleset-Wechsel, kein Parallelbetrieb, neue Kampagne nach Vertragsänderung | Spielstände vor der Beta |
| H5 | Prototyp | **entschieden:** A, `src/v5x` nicht übernehmen | Auftrag |
| H6 | Engine-Preis bindend | **entschieden:** A; Kanonanpassung in HF1 | Auftrag: „verbindliche Engine-Preise für Standardwaren und Ausrüstung“ |
| H7 | Richtpreistabelle | **entschieden:** A; Werte in HF3 | Auftrag: „einfache Richtpreise für gewöhnliche Dienstleistungen“ |
| H8 | Ankauf | **entschieden:** A, 75/50 % | Auftrag: „einheitliche Ankaufspreise“; ENT-486 |
| H9 | Feilschen | → **HF2** | – |
| H10 | `ample` | **entschieden** durch [ENT-438](../../ideenregister/REGISTER.md#ent-438); der 24-h-Nachschub aus ENT-486 entfällt für Alltagsware (HF1); die Tresensperre wird verengt (§7.2) | ENT-438 |
| H11 | Preisschild | **folgt aus GPT-H-02:** A, mit Knopf | GPT |
| H12 | Zustimmung ohne Rückfrage | **folgt aus GPT-H-02:** A ohne Blindgrenze | GPT |
| H13 | Erzählerpreise | **folgt aus GPT:** A, Händlerfokus; Rückfall C vorab festgelegt (O3, O6) | GPT |
| H14 | Klick ohne Worte | **entschieden:** A, lokale Quittung; Kanon L363 in HF1 | Auftrag: „schneller UI-Handel ohne unnötige Modellaufrufe“ |
| H15 | Direkte Zahlungen | durch GPT-H-04 präzisiert → **HF4** | GPT |
| H16 | Nichts verlässt den Spieler nach der Erzählung | **folgt aus GPT-H-04:** A | GPT |
| H17 | Eigentum | **folgt aus GPT-H-03:** A, präzisiert in §3.3 | GPT |
| H18 | Händleridentität | **folgt aus dem Plan:** A, Rückfall Weltdaten vorab festgelegt (O7) | – |
| H19 | Atlas-Läden | zurückgestellt, Stufe 4 mit eigener Entscheidung | – |
| H20 | Übergabe trotz NOT BOOKED (F18) | **folgt aus dem Plan:** A, Gabepfad; wird gemessen | – |
| H21 | Leitplanken ENT-498 | **erledigt** durch §5 und §6; Reihenfolge in HF7 | GPT „Nächster Schritt“ |
| H22 | Fähre, Mahlzeit | Mahlzeit in der Tabelle (HF3); Fähre zurückgestellt bis zur Abstimmung mit der Reisearchitektur | – |

### 10.2 Verbleibende Entscheidungen

**HF1 · Kanonpaket „Preisautorität und lokaler Handel“.** Gebraucht für Stufe 1; Teil (c) für Stufe 2, der Satz zu E-1 aus
Teil (f) für Stufe 3.

Inhalt:
- (a) [ENT-439](../../ideenregister/REGISTER.md#ent-439): Für geregelte Ware ist der Engine-Preis bindend, nicht nur
  Orientierung.
- (b) [ENT-429](../../ideenregister/REGISTER.md#ent-429): Angebot und Preis ändern sich nur bei erfassten Zeilen
  (Unikate, Sonderdienste); Engine-Zeilen bleiben fest.
- (c) [ENT-417](../../ideenregister/REGISTER.md#ent-417): Tabellendienste erhalten einen Engine-Preis. Feilschen bleibt
  als Gespräch (HF2); kreative Waren bepreist weiter der Erzähler.
- (d) [ENT-486](../../ideenregister/REGISTER.md#ent-486): Der 24-h-Nachschub entfällt für Alltagsware mit `ample`; der
  Ankauf 75/50 % bleibt.
- (e) Kanon L363 („Handel bleibt erzählter Zug“): Ein reiner Klickhandel ist eine Systemaktion mit lokaler Quittung.
  Handel mit eigenen Worten bleibt ein erzählter Zug.
- (f) Kanon L149: Karte und `#pay <ID>` für freie Zahlungen bleiben. Der bedingte Kauf am Antwortende (E-1) wird in
  Stufe 3 durch die Preisgrenze im Spielerzug ersetzt.

[ENT-430](../../ideenregister/REGISTER.md#ent-430) bleibt sinngemäß erfüllt: Planner und Extractor wird vertraut, Karten
gibt es nur bei Unklarem, und die Engine bleibt für Geld und Besitz verantwortlich.

| Option | Inhalt |
|---|---|
| **A** | **das Paket als Ganzes annehmen** |
| B | nur (a) und (d) jetzt, den Rest später |

**Empfehlung: A.** Die Teile hängen zusammen. Ohne (b) und (e) bleibt der Zwischenzustand mit zwei Preisen, den GPT-H-01
ausschließt, oder der erzählte HUD-Zug, den der Auftrag nicht will.

**HF2 · Feilschen.** Gebraucht für Stufe 1, nämlich für die Erzählerregel.

| Option | Inhalt |
|---|---|
| **A** | **fester Preis; Feilschen bleibt Gespräch ohne Wirkung auf den Engine-Preis** |
| B | die Zahl des NSC wird als neue Zeile erfasst, der Spieler stimmt zu |
| C | Engine-Wurf je Händler, Ware und Tag (Stufe 4, nach einer Spielprobe) |

**Empfehlung: A, B als vorab festgelegter Rückfall** (O4).
- Feilschen ist im Korpus selten: 8 Züge, bewusstes Nachfeilschen 0 von 5.
- A ist die einfachste Form und deckt sich mit GPT-H-05.

**HF3 · Richtpreistabelle.** Gebraucht für Stufe 2.

| Option | Inhalt |
|---|---|
| **A** | **Die Implementierung schlägt Werte aus vorhandenen Daten vor (Katalogwerte, Median der erfassten Erzählerpreise derselben Dienste im Korpus); der Nutzer gibt sie in einer Balancing-Durchsicht vor der Abnahme frei** |
| B | Der Nutzer setzt die Werte vorab |

**Empfehlung: A.** Das spart eine Vorrunde, und die Werte bleiben Daten. Heute ist Rüstung billiger als die common-Waffe zu
80 Gold; das gehört in dieselbe Durchsicht.

**HF4 · Freie Zahlungen an NSC.** Gebraucht für Stufe 1 und Stufe 3.

| Option | Inhalt |
|---|---|
| **A** | **Stufen 1–2: Angebot mit Knopf für jede freie Zahlung ohne Zeile. Ab Stufe 3: bedingungslose Gabe direkt, wenn O2 ≥ 19/20** |
| B | Angebot mit Knopf dauerhaft |
| C | sofort direkt, wie H15-A des Berichts |

**Empfehlung: A** (§1.2, A2). Option C widerspricht GPT-H-04, solange die Empfängerwahl nicht gemessen ist.

**HF5 · OpenRouter-Vergleich.** Gebraucht vor Stufe 3.

| Option | Inhalt |
|---|---|
| **A** | **nach den Stufen 0–2 freigeben: etwa 390 Aufrufe mit A0-Arm, harte Obergrenze 0,50 USD, gesonderter Auftrag** |
| B | ohne A0-Arm: etwa 240 Aufrufe |
| C | nicht beauftragen; die Stufen 0–2 bleiben Endstand |

**Empfehlung: A.** Ohne den A0-Arm ist die Stoppschwelle „schlechter als A0“ nicht auswertbar. Ohne Vergleich bleibt die
Wort-Zustimmung, und der große Abbau entfällt.

**HF6 · Rückfall bei schwacher Planner-Bindung.** Gebraucht nach dem Vergleich.

| Option | Inhalt |
|---|---|
| **A** | **Stufe 3 bleibt aus; die A0-Zustimmung der Stufen 1–2 bleibt mit Z3 und ohne neue Wörter; Unklares erhält das Preisschild mit Knopf** |
| B | UI-Rückfall: Freitext bucht nie, er erzeugt nur das Preisschild mit Knopf; der Altcode wird trotzdem abgebaut |

**Empfehlung: A; B nur, wenn auch der A0-Arm mehr als 5 buchungswirksame Fehlbindungen von 151 zeigt.** Beide Wege nennt
GPT als zulässig.
- Nach der Nutzerpräzisierung vom 17.12.2026 ist über 90 %, möglichst 95 % unmittelbar korrekte Erkennung das
  Planungsziel für Freitext. B verwandelt jede Freitext-Zusage in einen Klick; im Korpus buchen heute 54 von 63 direkt.
- Gold und Besitz bleiben in A geschützt: Preise setzt die Engine (Stufe 1), Z3 sperrt Preiswidersprüche, und eine Zusage
  bucht nie zu einem anderen Betrag.
- A verzichtet auf R5 und den großen Abbau der Stufe 3; die Wortlisten wachsen trotzdem nicht.
- *Änderung gegenüber dem ersten Entwurf dieses Plans:* Dort war B (damals A) empfohlen. Die parallel veröffentlichte
  Nutzerpräzisierung hat das Ziel für Freitext festgelegt.

**HF7 · Reihenfolge und Freigabe.**

| Option | Inhalt |
|---|---|
| **A** | **zuerst die Kampfintegration KI-0 bis KI-5 nach Kampf-Fachplan 12; dann Handel in den Stufen 0–2 als ein Auftrag auf dem Build aus KI-5 (KI-6 läuft parallel); dann die Ausrüstungsmechanik; gemeinsame Abnahme am Ende. Vergleich und Stufe 3 folgen nach eigener Freigabe und halten die Ausrüstung nicht auf. §5 und §6 gelten als Handelsseite der gemeinsamen Schnittstelle nach ENT-498** |
| B | Handel in den Stufen 0–2 parallel zur Kampfintegration |
| C | alles erst nach einem gemeinsamen Fachplan mit der Ausrüstung |

**Empfehlung: A.** Das entspricht der Reihenfolge des GPT-Gegenreviews und des Kampf-Fachplans (12 §6.3):
- Der Doppelbuchungsschutz entsteht nur einmal.
- Beide Aufträge ändern sonst gleichzeitig `world.js`, `firewall.js` und `runtime.js`; auch Stufe 0 berührt mit der
  Kasse `world.js`.
- Stufe 3 hängt am bezahlten Vergleich. Sie vor die Ausrüstung zu stellen, würde die Ausrüstung an eine Kostenfreigabe
  binden.

C hielte B03 und B07 bis nach der Ausrüstung offen.

## 11 · Bausteine des Implementierungsauftrags

Ein Auftrag für die Stufen 0–2 kann diesen Plan unmittelbar übernehmen:

1. **Basis:** der dann aktuelle A0-Kopf, nach HF7-A also der Build aus KI-5 mit neuer Basismessung (§9.6). Den Remote-HEAD vor Beginn und vor
   jedem Push prüfen; jedes Teilpaket committen und pushen ([01](../../01_ARBEITSWEISE_GPT_CODEX.md)).
2. **Vorher entschieden:** HF1, HF2, HF3 (Verfahren), HF4 und HF7.
3. **Umfang:** §7.1–7.3 mit den genannten Entfernungen. Kein Code der Stufe 3, kein Code aus `src/v5x`.
4. **Verträge:** Gewerbefeld im Extractor und Kontext des Erzählers, mit neuer Build- und Vertragsangabe. Nach dem Update
   beginnt eine neue Kampagne.
5. **Tests:** nach §9, mit einer Liste der ersetzten Alttests samt Grund.
6. **Nachweis:** nach der Abnahmestrategie. Am Kandidaten einmal `test:release` und `smoke:st:isolated`.
7. **Ausgeschlossen:** bezahlte Modellaufrufe, Installation, Kanonänderungen über HF1 hinaus und der Merge von Produktcode
   nach `main`.
8. **Zweiter Auftrag:** der Vergleich nach §8 (HF5). Danach Stufe 3 als dritter Auftrag mit HF6.

## 12 · Nicht Teil dieses Plans

- Feilschsimulation, Regionalökonomie, neue Händlerwelten, Handwerks- und Verzauberungsmechanik (GPT-H-05).
- Fähre und Maut (Reisearchitektur), Dienstwirkungen.
- Aus der Forschung verworfen:
  - `src/v5x` und die breite Eigentumsregel;
  - `propose`, Regel M3, die Blindgrenze;
  - der Händlersitz aus dem Siedlungsinhalt und der Marktblock für alle Händler.
- Neue Wortlisten oder Textwächter für seltene Formulierungen.
