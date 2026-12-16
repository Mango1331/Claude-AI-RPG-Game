# 08 · Offene Nutzerentscheidungen mit Empfehlung

[Bericht](README.md) · [07 Komplexitätsabbau](07_KOMPLEXITAETSABBAU.md) · [09 Stufenplan](09_STUFENPLAN.md)

> **Stand 17.12.2026:** Nach dem GPT-Gegenreview fasst [11 Fachplan §10](11_FACHPLAN_IMPLEMENTIERUNG.md#10--entscheidungen-aufgabe-8)
> H1–H22 zusammen. Offen sind nur noch HF1–HF7; dieses Kapitel bleibt als Begründung.

**Kurzfassung**

- 22 Entscheidungen H1–H22 in fünf Gruppen. Jede hat Optionen, eine Empfehlung mit Begründung und die Stufe, für die sie
  gebraucht wird. Die Folgen der Optionen stehen in der Begründung.
- Für den Start der Stufen 0 und 1 genügen **H1, H5, H8, H10, H11, H13, H14, H15, H17, H18 und H21**. Stufe 2 braucht
  zusätzlich H6, H7 und H22. Für Stufe 3 kommen **H2, H3, H4, H12 und H16** hinzu, je nach Ergebnis H13, H18 und H20
  (Rückfälle) sowie die Rückfall-Teilentscheidung in H1; der bezahlte Folgelauf muss bestanden sein.
- Die Entscheidungen U1–U12 der Synthese vor dem Experiment sind hier aufgegangen; die Zuordnung steht am Ende.
- Alle Empfehlungen sind Vorschläge für GPT-Gegenreview und Nutzer. Nichts davon ist beauftragt oder umgesetzt.

## A · Grundsatz

### H1 · Welche Zielrichtung?

| Option | Inhalt |
|---|---|
| A | Neue Architektur nach der Synthese V1, gestuft unter Ruleset 3 |
| **B** | **Konsolidierung im A0-Buch mit den Regeln aus V1, Stufen 0–3 mit eigenem Gate je Stufe** |
| C | Nur die Stufen 0–2 (Fakten, ein Buch, sichtbare Preise, Tabellen), Zustimmung per Worterkennung bleibt |
| D | Status quo .301/.302 mit Einzelkorrekturen |

**Empfehlung: B, mit C als Rückfall**, falls der Folgelauf nicht beauftragt wird. Für einen Folgelauf, der nicht besteht,
gilt die Teilentscheidung unten.

Begründung:
- Die Experimentstopps hängen an Zusatzentscheidungen der Synthese (M3, Sitz, Vorschlag, Marktblock, breite
  Eigentumsregel), nicht am Kern ([06 §1](06_ZIELEMPFEHLUNG.md#1--was-die-experimente-für-die-empfehlung-bedeuten)).
- B vermeidet die Adapterkosten eines Parallelbuchs.
- B hält jede Stufe einzeln lauffähig und rückbaubar und folgt dem Muster der Kampf- und Reiseforschung.
- D lässt Divergenz (L14, T88, L61), Gratis-Rückholung (B03) und Namensidentität (B07) offen.
- ENT-430 („keine neue Handelsarchitektur“) wird erst in Stufe 3 berührt und dort ausdrücklich entschieden.

Zu B gehört eine Teilentscheidung für den Fall, dass der Folgelauf beauftragt wird, der Planner aber unter 90 % bleibt
([06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle)):

| Teiloption | Inhalt | Folge |
|---|---|---|
| B1 | wie C: Stufe 3 bleibt aus, die Wort-Zustimmung bleibt | Freitext-Zusagen, die heute buchen (54 von 63 im Korpus), bleiben erhalten; kaum Abbau, die Wortmuster bleiben |
| B2 | Stufe 3 im UI-Rückfall: Freitext bucht nie, er erzeugt nur Knopf oder Quote | Abbau des Altcodes wie in Stufe 3; jede Freitext-Zusage, die heute bucht, kostet einen Klick ([06 §5](06_ZIELEMPFEHLUNG.md#5--was-bewusst-nicht-empfohlen-wird): „nimmt natürliche Rollenspielmomente“) |

**Empfehlung: B2, außer der A0-Vergleichsarm von X-live-1 bindet deutlich besser als der neue Arm; dann B1**
(eigene Einschätzung). Die Schwelle „< 90 %“ ist absolut; ob A0 mit demselben Modell besser abschneidet, zeigt erst
der Vergleichsarm. Die Gutachten Einfachheit und Spielerlebnis (U22) setzen bei < 90 % den UI-Rückfall.

Gebraucht für alle Stufen.

### H2 · Welches Freigabekriterium gilt für Buchungszuverlässigkeit?

| Option | Inhalt |
|---|---|
| A | 0 P offline über jede geskriptete Fehlausgabe (Synthese §6.d) |
| **B** | **Gestuft: 0 stille D oder P mit mechanischer Folge; je gemeinsamem Fehlertyp P ≤ A0; jede Fehlbuchung sichtbar in Quittung und Erzählung; absolute 0 P in der natürlichen Abnahme ([§13.10.2 des Architekturfachplans](../AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13102--zielwerte))** |

**Empfehlung: B.** A ist für jedes Verfahren unerfüllbar, das Freitext ohne Bestätigung bucht. A0 ist bei F11, F18,
F19 mit Preis, F12 und F20 ebenfalls P (Gutachten Zuverlässigkeit, eigene A0-Proben). In den Matrizen
fehlt ein A0-Lauf für 12 der 25 Fehlertypen (F7, F8, F12, F13, F16, F17, F20–F25; `daten/fault_matrix.json`,
`daten/adversarial_matrix.json`); F12 und F20 hat erst das Gutachten für A0 nachgeprobt. Der Vergleich „P 9 gegen 3“ ist
deshalb asymmetrisch. Gebraucht für Stufe 3.

### H3 · Bezahlter Folgelauf X-live (ENT-416)?

| Option | Inhalt |
|---|---|
| **A** | **freigeben im Umfang von [09 §6](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live): etwa 400 Aufrufe mit dem Produktmodell, mit dem A0-Vergleichsarm für X-live-1 etwa 700; Kosten [E] etwa 0,25–0,7 USD; ohne das optionale X-live-4 (≈ 100 Aufrufe, eigene Freigabe)** |
| B | zurückstellen; nur Stufen 0–2 |

**Empfehlung: A, vor Stufe 3.** Planner-Treue, Erzähler-Preistreue und Gewerbeerkennung lassen sich offline nicht
messen ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §8). Ohne Folgelauf gilt H1-C; besteht er nicht, die
Teilentscheidung in H1. Der A0-Vergleichsarm ist nötig,
weil die Stoppschwelle „P im neuen Arm gegenüber A0 höher“ ([06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle))
sonst nicht auswertbar ist.

Die Kosten sind hochgerechnet [E], nicht gemessen: II-B kostete 0,158 USD für 255 Aufrufe
([02](02_BELEGE_SPIEL_UND_CODE.md) §1), die Kontextforschung 0,511 USD für 670 und 0,459 USD für 475 Aufrufe
([../AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md](../AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md) §8).
Das sind etwa 0,0006–0,001 USD je Aufruf. Die Obergrenze legt der Nutzer fest: ENT-416 nennt 1 USD als Empfehlung,
nicht freigegeben; das Gutachten Zuverlässigkeit setzt höchstens 3 USD an.

### H4 · Wie wird migriert?

| Option | Inhalt |
|---|---|
| A | Ruleset 3 für alles, Testharness auf Ruleset 2 pinnen |
| **B** | **Kein Ruleset-Wechsel. Stufen 0–2 ohne neue Ereignistypen. Stufe 3 mit Vertragsschnitt (`CONTRACT_SINCE`) und eine Version lang parallel hinter einem Schalter** |

**Empfehlung: B.** `campaignSupport` lässt heute nur Ruleset 2 zu (`src/v4/runtime.js:112-133`); 202 Testdateien
erben das Start-Ruleset. Der Vertragsschnitt hat Vorbild im selben Code. Historische Tests werden nicht großflächig
angepasst; die Heuristiktests des Altpfads fallen erst nach der Abnahme von Stufe 3 weg (ENT-415). Gebraucht für Stufe 3.

Zu B gehört eine Teilentscheidung für laufende Kampagnen. Der heutige Mechanismus weist eine Kampagne, die vor
`CONTRACT_SINCE` begonnen wurde, ganz ab („UNSUPPORTED CAMPAIGN … Start a new chat“, `src/v4/runtime.js:109-133`):

| Teiloption | laufende Kampagnen (Start vor dem Schnitt) | Folge |
|---|---|---|
| **B1** | **bleiben eine Version lang auf dem Altpfad; der Schalter richtet sich nach dem Startbuild der Kampagne** | Spieler können weiterspielen. Fällt der Altpfad nach der Abnahme (ENT-415), werden sie wie heute abgewiesen |
| B2 | werden sofort abgewiesen | kein Parallelbetrieb, aber laufende Kampagnen enden mit dem Schnitt |

**Empfehlung: B1.** Sie entspricht dem Parallelbetrieb „eine Version lang“. Das Gutachten Einfachheit nennt das Ende
der Altkampagnen nach dem Schnitt ausdrücklich als Risiko.

### H5 · Was geschieht mit dem Prototyp?

| Option | Inhalt |
|---|---|
| **A** | **Branch `experiment/trade-architecture` archivieren, `src/v5x` nicht mergen; Testfälle F1–F25, S0a, S0b und die Invariante „Kopf = Posten“ übernehmen** |
| B | `src/v5x` mergen und anpassen |

**Empfehlung: A.** Wertvoll sind die Fälle, nicht der Code: Zählt man alle Zweige in `src/v5x`, sind es grob 258 statt
der 103 in `consent.js` und `settle.js` gezählten (Gutachten Einfachheit). Ein Teil davon sind Adapter an A0.
Gebraucht für Stufe 0.

## B · Preise

### H6 · Ist der Engine-Preis bindend?

| Option | Inhalt |
|---|---|
| **A** | **bindend für Ware mit Profil: Ausrüstung, Tränke, Kanon, Ankauf, Tabelle; Erzähler bepreist Unikate und Sonderdienste, einmal erfasst** |
| B | Listenpreis nur Orientierung (heute ENT-439) |
| C | Engine bepreist alles (V5) |
| D | wie A, aber Engine-Profilpreis auch für Unikate mit Preisklasse; der Erzähler bepreist nur Ware ohne Klasse |

**Empfehlung: A, ENT-439 ausdrücklich anpassen.** A0 überschreibt den erzählten Preis bei F-Ausrüstung schon heute
nachträglich (`src/v4/world.js:5362`). Das meldet nur eine englische Systemzeile nach der Erzählung („PRICE CONFIRMED …
The engine price is binding“, `world.js:5415-5420`). Erzähler und Prosa erfahren nichts davon; die Prosa behält ihre
Zahl (L14: erzählt 8, Angebot 80). A legt den Preis vor der Erzählung fest und zeigt ihn. Nur 8,6 % der erzählten
Angebote liegen außerhalb jeder Warenklasse (8,2 % mit den Freitextwünschen; X8b, `daten/corpus_x8b.json`); C scheitert
an diesen. Die Basis stammt überwiegend aus automatischen Testläufen: im Batchkorpus 4,5 %, in persönlichen Läufen 7 von 27 (25,9 %, alle
sieben Skillsteine bzw. Magie aus einem Angebotszug, U287a#85). Das liegt knapp über der X8b-Schwelle von 25 % für
„Erfassungsweg Pflicht“; im echten Spiel ist der Weg über Erzählerpreise also kein Randfall.

D ist die Mittelstellung aus V1 ([03](03_VARIANTEN.md) §2.1: Unikate als Engine-Profile mit Preisformel). Dafür: Von
46 Unikaten in X8b haben 38 eine Preisklasse; der Erzähler bepreiste nur noch Ware ohne Klasse (≈ 8–9 %), es gäbe
weniger erfasste Erzählerpreise und weniger Divergenz. Dagegen: ENT-417 lässt kreative Ware ausdrücklich den Erzähler
bepreisen, und kreative Ausrüstung liegt im Median beim Doppelten des Profilpreises ([05](05_AUSWIRKUNGEN.md) §3.3);
ein Profilpreis nähme Unikaten ihren besonderen Wert. D bleibt eine Option nach dem Folgelauf, falls Erzähler-Preistreue
oder Unikat-Erfassung schwach ausfallen (eigene Einschätzung). Gebraucht für Stufe 2.

Kanon: A berührt neben ENT-439 auch ENT-429 (Händler dürfen Angebot und Preis ändern). ENT-429 ist anzupassen oder die
Bindung als Ausnahme für Ware mit Profil festzuhalten. ENT-417 sieht für Standardwaren schon Engine-Profile und
-Preise vor.

### H7 · Kommt eine kleine Richtpreistabelle?

| Option | Inhalt |
|---|---|
| **A** | **15–40 Einträge (Unterkunft, Mahlzeit, Bad, Seil, Fackel, Ration, Grunddienste), Werte vom Nutzer gesetzt** |
| B | keine; Dienste werden erzählt und erfasst |

**Empfehlung: A.** Unterkunft, Mahlzeit und Dienste sind rund 40 % der Handelsbuchungen ohne Quest und Gilde (32 von 81
verschiedenen Buchungen; die Artzählungen 17 + 7 + 11 = 35 enthalten drei Kombinationsbuchungen doppelt;
`daten/corpus_kinds.json`). Als direkter Kaufbefehl bucht „ein Zimmer bitte“ heute im
selben Zug 0 von 16 ([02 §3.6](02_BELEGE_SPIEL_UND_CODE.md)). Mit Tabelle und gezeigtem Preis bucht L77 am bekannten
Ort im Bestellzug. Ohne gezeigten Preis erzeugt die Bestellung unter H12-A einen Knopf; einen Zug ohne Knopf gab es im
Experiment nur unter der Blindgrenze (H12-B). Die Werte des Prototyps (`content/v5x_market.json`)
sind DEMO und nicht freigegeben. Gebraucht für Stufe 2.

Kanon: A berührt ENT-417 („kreative Waren und Dienstleistungen frei vom Narrator“) und ENT-429. Beide sind anzupassen
oder die Tabellendienste als Ausnahme festzuhalten; Sonderdienste ohne Tabellenzeile bleiben beim Erzähler.

### H8 · Wie wird Beute und Ausrüstung verkauft?

| Option | Inhalt |
|---|---|
| **A** | **über das Engine-Ankaufsfenster 75/50 % (ENT-486), in HUD und Freitext gleich; der Erzähler kommentiert** |
| B | Erzählergebote, erfasst wie heute |

**Empfehlung: A.** Verkauf ist die häufigste Handelsabsicht (34 % der versuchten Handelszüge) und heute die zäheste.
Eine deutliche Divergenz betrifft auch den Verkauf (T88: Engine-Gebot 123, erzählt 37–42, nichts gebucht). Ein
vorhersehbarer Beutewert ist klassisches RPG-Vergnügen. Gebraucht für Stufe 1.

### H9 · Wie läuft Feilschen?

| Option | Inhalt |
|---|---|
| A | Engine-Wurf je Händler, Ware und Tag; der Erzähler spricht das Ergebnis |
| B | Gespräch; der Extractor erfasst die Gegenzahl als neue Zeile, der Spieler stimmt zu |
| **C** | **Gespräch, Preis bleibt fest** |

**Empfehlung: C jetzt, A als spätere Option nach einer Spielprobe; B als sichere Alternative.** Feilschen ist im Korpus
selten (8 Züge, davon 6 aus Batch-Läufen; bewusstes Nachfeilschen 0/5, X8c). X8c urteilt selbst, der Korpus trage die
Option nicht (`daten/corpus_x8c.json`); im Schlüsselfall T88 feilschte der echte Spieler („better terms“). B ist die
Rückfallregel, die X9 verlangt: Jede NSC-Antwort wird eine Zeile, der der Spieler zustimmt. Das Gutachten Zuverlässigkeit empfiehlt B für seine Stufe 3, weil es weder P noch
D erzeugt. B kostet aber je Feilschrunde einen Klick oder Folgesatz und hängt an der Erfassungstreue des Extractors; eine
automatische Zuordnung von NSC-Antworten ist laut X9 unzuverlässig (streng 27,3 %). Bei so seltenem Feilschen lohnt der
Zusatz nach eigener Einschätzung nicht. A passt zum Kampfmuster („Engine löst auf, Erzähler spricht“), ist per Edit
aber bisektierbar (F24). Gebraucht für Stufe 4.

C setzt voraus, dass der Erzähler keinen Preis nachgibt. Das ist eine Prompt-Regel und ungeprüft. Gibt der NSC in der
Erzählung nach („fine, 25“, F10), bucht die Engine nicht zum erzählten Betrag ([06](06_ZIELEMPFEHLUNG.md) R4): Es
entsteht D oder N statt K wie in A0 (S5 F10, `daten/fault_matrix.json`), und das Preisschild zeigt weiter den
Engine-Preis. Messgröße in X-live-2: Anteil erzählter Preisnachlässe bei festem Preis; über 5 % spricht für B
([06 §7](06_ZIELEMPFEHLUNG.md#7--risiken-gates-und-rückfälle)).

Kanon: C und A berühren ENT-429 (Händler dürfen den Preis ändern) und ENT-417 („Feilschen bleibt“). Bei C bleibt das
Feilschen als Gespräch, ohne Wirkung auf den Engine-Preis. Das ist anzupassen oder als Ausnahme für Ware mit Profil
festzuhalten.

### H10 · Alltagsware mit `stock: ample` (ENT-438)?

| Option | Inhalt |
|---|---|
| **A** | **ja: Alltagsware mit `stock: ample`, Seltenheit über Sonderzeilen mit Bestand 1** |
| B | nein: der Bestand bleibt die erzählte Losgröße, mit Nachschub nach 24 Spielstunden (heute) |

**Empfehlung: A.** Heute ist der Bestand die erzählte Losgröße. Mit `ample` entfällt die Nachschublogik (`replenish`,
`src/v4/counter.js:137-154`), und eine falsche Menge ist kein Lagerfehler. Bei B bleiben Ausverkauf, Wartezeit und
Nachschub zum alten Erzählerpreis.

Die Tresensperre (`counter.js:73`) hängt nicht am Bestand. Sie sperrt den Tresen, solange eine Kauf- oder
Verkaufsentscheidung (WANTS) offen ist ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) S6). Sie wird gesondert verengt
(Gutachten Spielerlebnis und Einfachheit: Stufe 1) oder fällt mit WANTS in Stufe 3 (Gutachten Zuverlässigkeit); H10
entscheidet darüber nicht. Gebraucht für Stufe 1.

## C · Zustimmung und Sichtbarkeit

### H11 · Wie wird der Preis gezeigt?

| Option | Inhalt |
|---|---|
| **A** | **deutsches Preisschild der Engine als Systemzeile unter der Antwort am Händler, dazu HUD und Tresen** |
| B | nur HUD und Tresen auf Abruf |

**Empfehlung: A.** Erst die Anzeige der Engine macht „gesehen“ unabhängig vom Erzähler. A0 hat mit `offerCard`
(`src/display.js:357-368`) schon den Baustein. B lässt den Freitextkauf beim Zusatzzug. Gebraucht für Stufe 1.

### H12 · Wann bucht eine Zustimmung ohne Rückfrage?

| Option | Inhalt |
|---|---|
| **A** | **wenn der Preis von der Engine gezeigt oder vom Spieler genannt wurde; sonst vorbefüllter Knopf (0 Aufrufe); reiner Fragesatz bucht nie** |
| B | A plus Blindgrenze für Kleinstbeträge ohne gezeigten Preis (etwa 5 Gold oder 10 % der Börse) |
| C | Regel M3 des Prototyps |
| D | jede Zustimmung per Klick |

**Empfehlung: A; B erst prüfen, wenn der Folgelauf eine Planner-Treue ≥ 95 % zeigt.** C war Hauptursache des
X2-Stopps und der Mehraufrufe in X5 ([06 §1](06_ZIELEMPFEHLUNG.md#1--was-die-experimente-für-die-empfehlung-bedeuten));
X5 ist nicht erfüllt, aber kein Stopp. Unter der Blindgrenze buchten im Experiment falsche Planner-Wahlen ungeprüft
durch (F11, F12). Auch unter A buchen sie, sobald die Zeile gezeigt war, dann ohne Betragsgrenze
([06](06_ZIELEMPFEHLUNG.md) R4). Gebraucht für Stufe 3.

### H13 · Welche Preise sieht der Erzähler?

| Option | Inhalt |
|---|---|
| **A** | **die Zeilen des Händlers im Fokus, nur in Zügen am Händler** |
| B | alle Händler am Ort (Prototyp, X4 +452 Tok) |
| C | keine Zahlen; nur das Preisschild zeigt sie |

**Empfehlung: A, mit C als Rückfall** bei einer Erzähler-Preistreue unter 90 % im Folgelauf. B ist durch X4 gestoppt.
C nimmt dem Händlergespräch Würze, ist aber die sichere Lösung. Gebraucht für Stufe 1 (A) bzw. nach dem Folgelauf.

### H14 · Was geschieht bei einem reinen Klick ohne eigene Worte?

| Option | Inhalt |
|---|---|
| **A** | **lokale Quittung mit 0 Aufrufen in Bühne und klassischem HUD; der Erzähler erfährt das Geschäft im nächsten erzählten Zug als kurzer Block** |
| B | wie heute: Bühnen-Tresen still, klassisches HUD als erzählter Zug |
| C | jeder Klick wird erzählt |

**Empfehlung: A.** Der Bühnen-Tresen bucht schon heute still (Bestandsaufnahme R4). Nutzer lobten die lokale
Gildenroutine (User34). Heute kennt der Erzähler einen stillen Tresenkauf aus dem Verlauf nicht (Bestandsaufnahme R4
§1). Die Kampfforschung löst dieselbe Lücke mit einem kompakten Block.

A braucht denselben Doppelbuchungsschutz wie das lokale Kampfende der Kampfforschung
([Kampfforschung Kapitel 09, K3](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12)).
Der Bericht steht auf `main` (`e16b254a`); der Code (`untoldOf`, `combat_local.grants`) liegt nur auf
`experiment/hybrid-combat-architecture` (`c610c7bb`, „keine Produktintegration“) und ist nicht in .301 oder .302. Im Kampfpfad
werden die Gaben seit der letzten Erzählung dem Extractor gemeldet und von der Firewall abgelehnt (`engine_booked`). Ohne
diesen Schutz entstanden im Test vier Stapel, davon zwei Duplikate. Die lokale Quittung übernimmt diesen Mechanismus für
gekaufte und verkaufte Ware: mit der Kampfintegration oder als eigener Nachbau, der neuer Code ist
([09](09_STUFENPLAN.md) §2). In .301 gibt es nur den Schutz innerhalb eines Zuges (`engine_booked` in
`src/v4/firewall.js:256`, `src/v4/world.js:692`).

Die Option berührt die Kanonregel „Übergaben an Personen, Handel … bleiben erzählte Züge“ (Abschnitt „Systemaktionen der
reinen Verwaltung“, Nutzerentscheidung F2 vom 29.11.2026, [02_DESIGN_KANON.md](../../02_DESIGN_KANON.md)). Gebraucht für
Stufe 1.

### H15 · Wie laufen direkte Zahlungen?

| Option | Inhalt |
|---|---|
| **A** | **`pay` bucht sofort, wenn der Spielertext genau eine Goldzahl und einen Empfänger hat; sonst Karte „Betrag unklar“; `propose` entfällt** |
| B | Zahlungskarte bleibt Pflicht |
| C | `pay` und `propose` mit Buchung nach der NSC-Antwort (Synthese) |

**Empfehlung: A.** Der eigene Betrag ist Zustimmung. C scheitert an X9 und F25. ENT-425 („Karte nur bei echter
Unklarheit“) bleibt gewahrt. Freie Zahlungen sind selten (2,5 % der Handelsbuchungen), aber Kupfer und Karte waren
ein echter Reibungspunkt (I47, I52). Gebraucht für Stufe 1.

A braucht Modellvertrauen: Der Empfänger kommt aus dem Planner, und ein falscher Empfänger wäre eine Fehlbuchung gegen
den Spieler (vgl. F25, dort über den Vorschlag). Offline ist das nicht geprüft; erst X-live-1 misst es. Bis dahin bleibt
`pay` an NSC hinter einer Karte, oder ein Wächter prüft, dass der Spielertext den Empfänger nennt
([09 §2](09_STUFENPLAN.md#2--stufe-1-ein-buch-sichtbare-preise)). Der Wächter wäre ein neuer Namensabgleich auf dem
Spielertext, also Worterkennung, die der Auftrag ausschließt; allenfalls als Übergangslösung bis X-live-1, danach zu
entfernen. **Empfohlen ist bis dahin die Karte.**

Offen ist die Ablehnung durch den NSC: `pay` bucht vor der Erzählung. Verweigert der NSC das Geld (eine abgelehnte
Bestechung; in II-B nahm Volker die Goldmünze nicht, I52), fließt es nur zurück, wenn der Extractor die Rückgabe als Gabe
NSC→Spieler meldet (nach R5 zulässig). Sonst bleibt eine Divergenz zulasten des Spielers; die Gutachter nannten das für
V5 eine neue Divergenz ([J1](analyse/entwurf/BEWERTUNG_J1.md), [J2](analyse/entwurf/BEWERTUNG_J2.md)). Denkbar ist eine
offene Position „zurückgewiesen · zurücknehmen“. X-live-2 prüft den Fall in der Szene „abgelehntes Gebot bzw. abgelehnte
Zahlung“ ([09 §6](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live)).

### H16 · Gilt „nach der Erzählung verlässt nichts den Spieler“?

| Option | Inhalt |
|---|---|
| **A** | **ja: bedingte Käufe, Gebote und Abschlüsse werden Zeilen mit Zustimmung im Spielerzug; erzählte, ungebuchte Übergaben und Zahlungen erscheinen als offene Position mit Knopf** |
| B | nein: die A0-Pfade nach der Erzählung bleiben |

**Empfehlung: A, in Stufe 3.** Bedingter Kauf nach der Erzählung buchte 0/8 (Bestandsaufnahme R6 §5.3), die
Antwortzuordnung ist unzuverlässig (X9). Offene Positionen machen D sichtbar, ohne aus Prosa zu buchen. Gebraucht für
Stufe 3.

H16 betrifft nur Abgänge vom Spieler. Der Lohn für private Arbeit bleibt ein Zugang nach der Erzählung (heute als
Geldgabe über `giftFree`, ohne gespeicherte Höhe; [01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md) S10). Ein vereinbarter Lohn als
Zeile im Angebotsbuch (V2 `wage`, HANDEL-16) wird hier nicht entschieden, sondern ausdrücklich zurückgestellt
(Erweiterung der Stufe 4).

## D · Identität und Eigentum

### H17 · Wie wird Eigentum geschützt?

| Option | Inhalt |
|---|---|
| **A** | **eng: Nehmen ist gesperrt, wenn der Spieler die Sache schon besaß (`had_pc`) und der Eigentümer lebt** |
| B | breit wie Stufe 0 des Prototyps (Eigentum aus jeder Übergabe in eine Hand) |
| C | keine Sperre (heute) |

**Empfehlung: A.** Belegt ist A offline, im Produkt noch nicht gemessen:
- Eine Offline-Probe prüfte genau diese Regel (Gutachten Einfachheit, Kopie der Engine): B03 bleibt geschützt, S0a
  (Hinlegen) wird K, S0b (Beute eines Toten) bleibt K. Die volle Suite zeigt in Basis- und Probekopie dieselben 61 Fehler
  bei 5.070 Tests; mehr als die 19 der Basis, weil die Kopie umgebungsbedingt weitere Tests nicht besteht.
- Eine zweite Probe prüfte eine verwandte Regel (Eigentum durch Übergabe an eine Person, bei Entstehung nur für pc;
  Gutachten Zuverlässigkeit). Ihre volle Suite lief mit 5.030 Tests und 37 statt 19 Fehlern; die 18 zusätzlichen sind
  UI-, Browser- und Asset-Tests. Das Gutachten verlangt selbst, im Produkt neu zu messen.
- Die Messung im Produkt steht aus; sie ist Teil der Abnahme von Stufe 0 ([09 §1](09_STUFENPLAN.md#1--stufe-0-fakten-und-aufräumen)).

B verletzt ENT-440 und Kanon L197–199. Händlerware, die der Spieler nie besaß, schützt A0 nur über den Namensabgleich
`wareOnSale` (`src/v4/commands.js:2225`). Fällt dieser weg, muss die Zeilenbindung per Objekt den Schutz übernehmen;
sonst wird solche Ware nehmbar ([06 §7](06_ZIELEMPFEHLUNG.md)).
Gebraucht für Stufe 0.

### H18 · Woher kommt die Händleridentität?

| Option | Inhalt |
|---|---|
| **A** | **ein typisiertes Gewerbe-Feld: aus Weltdaten (Atlas, Kanon-NSC), bei neuen Personen einmal vom Extractor; eine Funktion statt drei Wortlisten** |
| B | Händlersitz aus dem Siedlungsinhalt (Synthese U6) |
| C | Wortlisten wie heute |

**Empfehlung: A, mit Rückfall „nur Weltdaten“** bei einer Extractor-Quote unter 85 %. B verletzt W9 und scheiterte
an F7 (4 N) und teilweise an F22 (1 N); F21 wurde erst nach der Korrekturrunde K (`daten/fault_matrix.json`,
`daten/adversarial_matrix.json`). Fehlt das Feld, entsteht N, nicht P. Gebraucht für Stufe 1 (eine Funktion) bzw.
Stufe 3 (Wortlisten fallen).

### H19 · Werden Atlas-Dienstadressen zu bekannten Läden?

| Option | Inhalt |
|---|---|
| A | kuratierte Zuordnung der Dienstadressen zu Gewerbe und Warenklassen, beim Stadtbesuch bekannt |
| **B** | **später als Inhaltsschritt entscheiden** |

**Empfehlung: B, mit Tendenz zu A.** Das Gutachten Spielerlebnis zählt 578 Dienstadressen, darunter 46 Händler mit
Warenprofil. Das löst den Erstkontakt in Städten und ist gutes RPG-Gefühl. Offen sind Kurationsaufwand (Fehltypen) und
die Spannung zu W9. Gebraucht für Stufe 4.

### H20 · Was gilt, wenn der Erzähler Händlerware ohne Buchung übergibt (F18)?

| Option | Inhalt |
|---|---|
| **A** | **Gabepfad wie heute, Häufigkeit im Folgelauf messen** |
| B | Händlerware mit Engine-Profil bleibt Eigentum des Händlers: „unbezahlt“ mit Bezahlen oder Zurückgeben |

**Empfehlung: A jetzt, B wenn F18 im Folgelauf über 5 % liegt.** F18 ist in beiden Armen P, fällt aber zugunsten des
Spielers aus. Gebraucht nach dem Folgelauf.

### H21 · Werden Leitplanken für ENT-498 jetzt festgehalten?

ENT-498 fragt für Handel und Beute, wie Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung, Übergabe und
Wiederverkauf erhalten bleiben. Die Integration folgt erst nach beiden Forschungen und mit gesondertem Auftrag; einen
vorgezogenen Merge sieht ENT-498 nicht vor. Die Stufen 0–2 berühren genau diese Fragen: Stufe 0 legt Eigentum und Profil
an das Objekt, Stufe 1 bringt das Ankaufsfenster, Stufe 2 den Preis aus Richtpreis × Qualität. Deshalb gehört zu H21
auch die Frage, ob diese Stufen vor dem Fachplan beginnen dürfen.

| Option | Inhalt | Folge |
|---|---|---|
| **A** | **Leitplanken jetzt als Vorschlag festhalten; Stufen 0–2 ausdrücklich als vorgezogen freigeben, ihre Felder im Fachplan bestätigen** | B03 und B07 werden früh behoben. Der Fachplan muss die Felder übernehmen, sonst entsteht Nacharbeit. Braucht eine ausdrückliche Ausnahme von ENT-498 |
| B | Leitplanken festhalten; Stufen 0–2 warten auf den gemeinsamen Fachplan | kein Doppelaufwand; Stufe 0 beginnt erst, wenn Kampf- und Handelsforschung abgeschlossen und gegengeprüft sind; B03 und B07 bleiben so lange offen |
| C | keine Leitplanken; alles dem Fachplan überlassen | wie B, ohne Vorgabe aus dieser Forschung |

**Empfehlung: A.** Die Stufen 0–2 bringen keine neuen Ereignistypen (H4), Stufe 0 nur abgeleitete Felder. Die Leitplanken
sind: Identität am Objekt, Name nur Anzeige, Eigentum durch Übergabe oder Buchung, Nachlieferung nie zum alten
Erzählerpreis, Auftragsarbeit als Zeile mit Variante, die mit der Zahlung bindet
([06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498)). Die Mechanik bleibt dem Fachplan vorbehalten
(ENT-498). Gebraucht für Stufe 0 (Vorziehen) und Stufe 4 (Auftragsarbeit).

## E · Inhalte

### H22 · Fähre und Mahlzeit

| Option | Inhalt |
|---|---|
| **A** | **Fährpreis auf der Reiseoption, mit `go` gebucht; Mahlzeit als Tabellenzeile, kleine Wirkung optional** |
| B | zurückstellen |

**Empfehlung: A als Inhaltsschritt in Stufe 2.** Heute ist die Fährzahlung nicht an die Reise gekoppelt, und eine
Mahlzeit hat keine Wirkung (Bestandsaufnahme R8). „Überfahrt · 2 Gold“ auf dem Reiseknopf ist die natürlichste Form und
spart das Fährbeispiel im Planner-Prompt. Die Kopplung an `go` ist weder gebaut noch getestet
([05](05_AUSWIRKUNGEN.md) §1.4) und berührt die Reise-Pipeline. Vor der Umsetzung festzulegen: das Verhalten bei zu wenig
Gold und bei einer bezahlten, aber nicht angetretenen Fahrt; dazu die Abstimmung mit der Reise- und Ortsarchitektur
([09](09_STUFENPLAN.md) §7).

## Bedarf je Stufe

| Stufe | nötige Entscheidungen |
|---|---|
| 0 Fakten und Aufräumen | H1, H5, H17, H21 (Vorziehen vor dem Fachplan) |
| 1 Ein Buch, sichtbare Preise | H8, H10, H11, H13-A, H14, H15, H18 (eine Funktion) |
| 2 Richtpreise als Daten | H6, H7, H22 |
| Folgelauf | H3 (mit A0-Vergleichsarm) |
| 3 Zustimmung über Zeilenbezug | H2, H4, H12, H16, Folgelauf bestanden; danach H13, H18, H20 je nach Ergebnis; bei Planner < 90 % die Teilentscheidung in H1 (B1/B2) |
| 4 Erweiterungen | H9, H19, H21 (Leitplanken) und der gemeinsame Fachplan |

## Zuordnung der Synthese-Entscheidungen U1–U12

| Synthese | Inhalt damals | jetzt |
|---|---|---|
| U1 | neue Architektur gestuft unter RS3 | H1 (geändert: Konsolidierung) |
| U2 | Engine-Preisbindung | H6 (beibehalten, enger) |
| U3 | Tabelle 25–40 Einträge (Grundwaren, Dienste, Rüstung) | H7 (geändert: ohne Rüstung, 15–40 Einträge; Rüstung über das Engine-Profil, H6) |
| U4 | Feilschen als Engine-Wurf | H9 (geändert: zunächst fester Preis) |
| U5 | Direktzahlung und Vorschlag statt Karte | H15 (geändert: ohne `propose`) |
| U6 | Händlersitz aus Siedlungsinhalt | H18 (gestrichen, ersetzt durch Gewerbe-Feld) |
| U7 | Zeilenbezug, Menge, Blindgrenze | H12 (geändert: gezeigt oder genannt) |
| U8 | volle Erzählung, Kurzmodus später | H14 (geändert); Kurzmodus verworfen (X8a) |
| U9 | `owner` sofort | H17 (geändert: eng) |
| U10 | Harness auf RS2 pinnen | H4 (geändert: kein Ruleset-Wechsel) |
| U11 | Fährticket an `go` | H22 |
| U12 | `stock: ample` | H10 |
