# 08 · Offene Nutzerentscheidungen mit Empfehlung

[Bericht](README.md) · [07 Komplexitätsabbau](07_KOMPLEXITAETSABBAU.md) · [09 Stufenplan](09_STUFENPLAN.md)

**Kurzfassung**

- 22 Entscheidungen H1–H22 in fünf Gruppen. Jede hat Optionen, eine Empfehlung mit Begründung und die Stufe, für die sie
  gebraucht wird.
- Für den Start der Stufen 0 und 1 genügen **H1, H5, H8, H10, H11, H13, H14, H15, H17 und H18**. Stufe 2 braucht
  zusätzlich H6, H7 und H22. Für Stufe 3 kommen **H2, H3, H4, H12, H13 und H16** hinzu, und der bezahlte Folgelauf muss bestanden sein.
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

**Empfehlung: B, mit C als Rückfall**, falls der Folgelauf nicht beauftragt wird oder nicht besteht.

Begründung:
- Die Experimentstopps hängen an Zusatzentscheidungen der Synthese (M3, Sitz, Vorschlag, Marktblock, breite
  Eigentumsregel), nicht am Kern ([06 §1](06_ZIELEMPFEHLUNG.md#1--was-die-experimente-für-die-empfehlung-bedeuten)).
- B vermeidet die Adapterkosten eines Parallelbuchs.
- B hält jede Stufe einzeln lauffähig und rückbaubar und folgt dem Muster der Kampf- und Reiseforschung.
- D lässt Divergenz (L14, T88, L61), Gratis-Rückholung (B03) und Namensidentität (B07) offen.
- ENT-430 („keine neue Handelsarchitektur“) wird erst in Stufe 3 berührt und dort ausdrücklich entschieden.

Gebraucht für alle Stufen.

### H2 · Welches Freigabekriterium gilt für Buchungszuverlässigkeit?

| Option | Inhalt |
|---|---|
| A | 0 P offline über jede geskriptete Fehlausgabe (Synthese §6.d) |
| **B** | **Gestuft: 0 stille D oder P mit mechanischer Folge; je gemeinsamem Fehlertyp P ≤ A0; jede Fehlbuchung sichtbar in Quittung und Erzählung; absolute 0 P in der natürlichen Abnahme (§13.10)** |

**Empfehlung: B.** A ist für jedes Verfahren unerfüllbar, das Freitext ohne Bestätigung bucht. A0 ist bei F11, F18,
F19 mit Preis, F12 und F20 ebenfalls P (Gutachten Zuverlässigkeit, eigene A0-Proben). Die adversariale Matrix hat
A0 für viele Fehlertypen gar nicht gefahren; der Vergleich „P 9 gegen 3“ ist deshalb asymmetrisch. Gebraucht für Stufe 3.

### H3 · Bezahlter Folgelauf X-live (ENT-416)?

| Option | Inhalt |
|---|---|
| **A** | **freigeben im Umfang von [09 §6](09_STUFENPLAN.md#6--bezahlter-folgelauf-x-live), etwa 400 Aufrufe mit dem Produktmodell, Größenordnung wenige US-Dollar** |
| B | zurückstellen; nur Stufen 0–2 |

**Empfehlung: A, vor Stufe 3.** Planner-Treue, Erzähler-Preistreue und Gewerbeerkennung lassen sich offline nicht
messen ([prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md) §8). Ohne Folgelauf gilt H1-C.

### H4 · Wie wird migriert?

| Option | Inhalt |
|---|---|
| A | Ruleset 3 für alles, Testharness auf Ruleset 2 pinnen |
| **B** | **Kein Ruleset-Wechsel. Stufen 0–2 ohne neue Ereignistypen. Stufe 3 mit Vertragsschnitt (`CONTRACT_SINCE`) und eine Version lang parallel hinter einem Schalter** |

**Empfehlung: B.** `campaignSupport` lässt heute nur Ruleset 2 zu (`src/v4/runtime.js:112-133`); 202 Testdateien
erben das Start-Ruleset. Der Vertragsschnitt hat Vorbild im selben Code. Historische Tests werden nicht großflächig
angepasst; die Heuristiktests des Altpfads fallen erst nach der Abnahme von Stufe 3 weg (ENT-415). Gebraucht für Stufe 3.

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

**Empfehlung: A, ENT-439 ausdrücklich anpassen.** A0 übersteuert F-Ausrüstung schon heute still
(`src/v4/world.js:5362`). A macht das ehrlich und sichtbar. Nur 8,2 % der erzählten Angebote liegen außerhalb jeder
Warenklasse (X8b); C scheitert an diesen und an X8a. Gebraucht für Stufe 2.

### H7 · Kommt eine kleine Richtpreistabelle?

| Option | Inhalt |
|---|---|
| **A** | **15–40 Einträge (Unterkunft, Mahlzeit, Bad, Seil, Fackel, Ration, Grunddienste), Werte vom Nutzer gesetzt** |
| B | keine; Dienste werden erzählt und erfasst |

**Empfehlung: A.** Unterkunft, Mahlzeit und Dienste sind 44 % der Handelsbuchungen ohne Quest und Gilde
(`daten/corpus_kinds.json`). Ohne vorheriges Angebot bucht „ein Zimmer bitte“ heute 0/15. Nur mit Tabelle geht L77 an
einem bekannten Ort in einem Zug. Die Werte des Prototyps (`content/v5x_market.json`) sind DEMO und nicht freigegeben.
Gebraucht für Stufe 2.

### H8 · Wie wird Beute und Ausrüstung verkauft?

| Option | Inhalt |
|---|---|
| **A** | **über das Engine-Ankaufsfenster 75/50 % (ENT-486), in HUD und Freitext gleich; der Erzähler kommentiert** |
| B | Erzählergebote, erfasst wie heute |

**Empfehlung: A.** Verkauf ist die häufigste Handelsabsicht (34 % der versuchten Handelszüge) und heute die zäheste.
Die größte Divergenz im Korpus ist ein Verkauf (T88: Engine-Gebot 123, erzählt 37–42, nichts gebucht). Ein vorhersehbarer Beutewert ist
klassisches RPG-Vergnügen. Gebraucht für Stufe 1.

### H9 · Wie läuft Feilschen?

| Option | Inhalt |
|---|---|
| A | Engine-Wurf je Händler, Ware und Tag; der Erzähler spricht das Ergebnis |
| B | Gespräch; der Extractor erfasst die Gegenzahl als neue Zeile, der Spieler stimmt zu |
| **C** | **Gespräch, Preis bleibt fest** |

**Empfehlung: C jetzt, A als spätere Option nach einer Spielprobe; B nicht.** Feilschen ist selten (8 Züge im
Korpus, bewusstes Nachfeilschen 0/5, X8c). B hängt an der Zuordnung von NSC-Antworten, die X9 widerlegt hat. A passt zum
Kampfmuster („Engine löst auf, Erzähler spricht“), ist per Edit aber bisektierbar (F24) und berührt ENT-429. Gebraucht
für Stufe 4.

### H10 · Alltagsware mit `stock: ample` (ENT-438)?

**Empfehlung: ja.** Heute ist der Bestand die erzählte Losgröße. Mit `ample` entfallen Tresensperre und Nachschublogik,
und eine falsche Menge ist kein Lagerfehler. Seltenheit läuft über Sonderzeilen mit Bestand 1. Gebraucht für Stufe 1.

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

**Empfehlung: A; B erst prüfen, wenn der Folgelauf eine Planner-Treue ≥ 95 % zeigt.** C verursachte die Stopps in X2 und
X5. Unter der Blindgrenze buchten im Experiment falsche Planner-Wahlen ungeprüft durch (F11, F12). Gebraucht für
Stufe 3.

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

**Empfehlung: A.** Der Bühnen-Tresen bucht schon heute still (R4). Nutzer lobten die lokale Gildenroutine (User34).
Heute kennt der Erzähler einen stillen Tresenkauf aus dem Verlauf nicht (R4 §1). Die Kampfforschung löst dieselbe Lücke
mit einem kompakten Block. Die Option berührt Kanon L354 („Handel bleibt erzählter Zug“). Gebraucht für Stufe 1.

### H15 · Wie laufen direkte Zahlungen?

| Option | Inhalt |
|---|---|
| **A** | **`pay` bucht sofort, wenn der Spielertext genau eine Goldzahl und einen Empfänger hat; sonst Karte „Betrag unklar“; `propose` entfällt** |
| B | Zahlungskarte bleibt Pflicht |
| C | `pay` und `propose` mit Buchung nach der NSC-Antwort (Synthese) |

**Empfehlung: A.** Der eigene Betrag ist Zustimmung. C scheitert an X9 und F25. ENT-425 („Karte nur bei echter
Unklarheit“) bleibt gewahrt. Freie Zahlungen sind selten (2,5 % der Handelsbuchungen), aber Kupfer und Karte waren
ein echter Reibungspunkt (I47, I52). Gebraucht für Stufe 1.

### H16 · Gilt „nach der Erzählung verlässt nichts den Spieler“?

| Option | Inhalt |
|---|---|
| **A** | **ja: bedingte Käufe, Gebote und Abschlüsse werden Zeilen mit Zustimmung im Spielerzug; erzählte, ungebuchte Übergaben und Zahlungen erscheinen als offene Position mit Knopf** |
| B | nein: die A0-Pfade nach der Erzählung bleiben |

**Empfehlung: A, in Stufe 3.** Bedingter Kauf nach der Erzählung buchte 0/8 (R6 §5.3), die Antwortzuordnung ist
unzuverlässig (X9). Offene Positionen machen D sichtbar, ohne aus Prosa zu buchen. Gebraucht für Stufe 3.

## D · Identität und Eigentum

### H17 · Wie wird Eigentum geschützt?

| Option | Inhalt |
|---|---|
| **A** | **eng: Nehmen ist gesperrt, wenn der Spieler die Sache schon besaß (`had_pc`) und der Eigentümer lebt** |
| B | breit wie Stufe 0 des Prototyps (Eigentum aus jeder Übergabe in eine Hand) |
| C | keine Sperre (heute) |

**Empfehlung: A.** Zwei unabhängige Offline-Proben: B03 bleibt geschützt, S0a (Hinlegen) und S0b (Beute eines Toten)
werden K, die volle Testsuite in der Kopie zeigt keinen neuen Fehler (Gutachten Einfachheit und Zuverlässigkeit). B
verletzt ENT-440 und Kanon L197–199. Diebstahl von Händlerware, die der Spieler nie besaß, bleibt wie in A0 möglich.
Gebraucht für Stufe 0.

### H18 · Woher kommt die Händleridentität?

| Option | Inhalt |
|---|---|
| **A** | **ein typisiertes Gewerbe-Feld: aus Weltdaten (Atlas, Kanon-NSC), bei neuen Personen einmal vom Extractor; eine Funktion statt drei Wortlisten** |
| B | Händlersitz aus dem Siedlungsinhalt (Synthese U6) |
| C | Wortlisten wie heute |

**Empfehlung: A, mit Rückfall „nur Weltdaten“** bei einer Extractor-Quote unter 85 %. B verletzt W9 und scheiterte an
F7, F21 und F22. Fehlt das Feld, entsteht N, nicht P. Gebraucht für Stufe 1 (eine Funktion) bzw. Stufe 3 (Wortlisten
fallen).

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

**Empfehlung: ja, als Vorschlag für den gemeinsamen Fachplan.** Identität am Objekt, Name nur Anzeige, Eigentum durch
Übergabe oder Buchung, Nachlieferung nie zum alten Erzählerpreis, Auftragsarbeit als Zeile mit Variante, die mit der
Zahlung bindet ([06 §9](06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498)). Die Mechanik bleibt dem
Fachplan vorbehalten (ENT-498).

## E · Inhalte

### H22 · Fähre und Mahlzeit

| Option | Inhalt |
|---|---|
| **A** | **Fährpreis auf der Reiseoption, mit `go` gebucht; Mahlzeit als Tabellenzeile, kleine Wirkung optional** |
| B | zurückstellen |

**Empfehlung: A als Inhaltsschritt in Stufe 2.** Heute ist die Fährzahlung nicht an die Reise gekoppelt, und eine
Mahlzeit hat keine Wirkung (R8). „Überfahrt · 2 Gold“ auf dem Reiseknopf ist die natürlichste Form und spart das
Fährbeispiel im Planner-Prompt.

## Bedarf je Stufe

| Stufe | nötige Entscheidungen |
|---|---|
| 0 Fakten und Aufräumen | H1, H5, H17 |
| 1 Ein Buch, sichtbare Preise | H8, H10, H11, H13-A, H14, H15, H18 (eine Funktion) |
| 2 Richtpreise als Daten | H6, H7, H22 |
| Folgelauf | H3 |
| 3 Zustimmung über Zeilenbezug | H2, H4, H12, H16, Folgelauf bestanden; danach H13, H18, H20 je nach Ergebnis |
| 4 Erweiterungen | H9, H19, H21 und der gemeinsame Fachplan |

## Zuordnung der Synthese-Entscheidungen U1–U12

| Synthese | Inhalt damals | jetzt |
|---|---|---|
| U1 | neue Architektur gestuft unter RS3 | H1 (geändert: Konsolidierung) |
| U2 | Engine-Preisbindung | H6 (beibehalten, enger) |
| U3 | Tabelle 25–40 Einträge | H7 |
| U4 | Feilschen als Engine-Wurf | H9 (geändert: zunächst fester Preis) |
| U5 | Direktzahlung und Vorschlag statt Karte | H15 (geändert: ohne `propose`) |
| U6 | Händlersitz aus Siedlungsinhalt | H18 (gestrichen, ersetzt durch Gewerbe-Feld) |
| U7 | Zeilenbezug, Menge, Blindgrenze | H12 (geändert: gezeigt oder genannt) |
| U8 | volle Erzählung, Kurzmodus später | H14 (geändert); Kurzmodus verworfen (X8a) |
| U9 | `owner` sofort | H17 (geändert: eng) |
| U10 | Harness auf RS2 pinnen | H4 (geändert: kein Ruleset-Wechsel) |
| U11 | Fährticket an `go` | H22 |
| U12 | `stock: ample` | H10 |
