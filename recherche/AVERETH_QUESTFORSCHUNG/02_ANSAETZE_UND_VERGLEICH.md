# 02 · Fünf Ansätze im Vergleich

Fünf Entwürfe wurden unabhängig voneinander ausgearbeitet, jeder mit einer anderen Grundhaltung, zusammen rund 65.000 Wörter. Drei Richter mit getrennten Blickwinkeln haben sie bewertet: Spielspaß aus Spielersicht, technische Zuverlässigkeit und Passung zu Projekt und Kanon. Die vollständigen Entwürfe liegen unter [`entwuerfe/`](entwuerfe/), die Bewertungen unter [`entwuerfe/RICHTER.md`](entwuerfe/RICHTER.md). Zu beiden gibt es eine Liste bekannter Fehler.

**Stand.** Entwürfe und Bewertung entstanden in der ersten Forschungsrunde auf Build .292 (A0 `2d6d393d`), vor der Nutzerergänzung „Architekturvereinfachung“. Sie sind historisch. Die geltende Linie steht in [SYNTHESE](arbeitsnotizen/SYNTHESE.md) und [Kapitel 07](07_VEREINFACHUNG.md); Grundlage ist dort Produkt .295 (A0 `c7958ede`) und main `c4b91557`. Wo sich Zahlen geändert haben, steht es in diesem Kapitel dabei.

## 1 · Die fünf Ansätze

**D1 · Engine-Baukasten.** Die Engine stellt das Brett ohne Modellaufruf aus Saattafeln je Halle und Rang zusammen. Dazu kommen etwa 15 Abenteuerpläne, 40 Wendungskarten und acht Prüfsteine.
- Stärken: Paarverträge, etwa Rettung und Kopfgeld im selben Gebiet mit getrennten Leistungsschlüsseln. Fensterereignisse wie „wer den Ruf lernt, gewinnt eine Stunde“. Seltene Sonderaushänge. Ein Einstiegsangebot nach Werten **und** Gruppengröße.
- Schwäche: Nach 30–50 Stunden erkennt man die Pläne. Kampagnen ähneln sich.

**D2 · Freie Generierung.** Ein Modell schreibt Abenteuer nach einer Grammatik, eine Validierungsleiter prüft sie.
- Stärken: Der Questtyp wird aus der Struktur abgeleitet, ohne Kampf höchstens `minor`. Ein Motivdeck ohne Zurücklegen, ein Fingerabdruckfilter, Ortsrotation und wiederkehrende Auftraggeber.
- Schwäche: Die Erzeugung zur Laufzeit liegt wieder auf dem kritischen Pfad. Sie blockiert entweder 50–75 s oder braucht Hintergrundaufrufe ohne Freigabe (Kanon §2, ENT-406). Ort- und Zielwahl durch das Modell sind genau die bekannte Fehlerquelle C2–C4.

**D3 · Handgefertigt.** Ein Buch mit handgeschriebenen Modulen je Halle, Kampagnenchronik, Fassungen und Ketten.
- Stärken: die besten Einzelgeschichten. Dazu ein Modulprüfstand: Jedes Modul wird vor dem Einbau als Replay getestet. „Gildensache“ als einfache Bindungsregel.
- Schwächen: Der Wiederspielwert endet mit dem Buch, der Autorenaufwand ist ein Dauerposten. Ohne Einphasen-Regel bleibt ein Swipe-Loch. Eine Wahl an der Abgabe lässt sich per Edit als Orakel nutzen.

**D4 · Weltlagen.** Jede Region hat Lagen, die sich über Taten bewegen und das Brett prägen, zum Beispiel „Die Luchslinie“ oder „Akademie gegen Familie“. Eine Zeile „Ohne Eingreifen …“ steht im Brettkopf.
- Stärken: die höchste Glaubwürdigkeit. Fremdräumungen bewegen die Welt mit. Lagen entdecken neue Dungeons. Sich ausschließende Entscheidungspaare. SCHONEN als nicht tödlicher Erfolg.
- Schwächen: Mit Zeituhren entsteht FOMO, ohne sie sind Lagen zahnlos. Die Übernahme erzählter Doppelgänger (STELLEN) wiederholt den RECOVER-Fehler.

**D5 · Zuverlässigkeitskern.** Vier Prüffragen, Bühnengesetz, Erfüllbarkeitsnachweis, Lohn je Weg und Replay-Invarianten.
- Stärken: die höchste Zuverlässigkeit und Erweiterbarkeit. Die Aushangzeile „woran die Gilde misst“ statt „was du findest“. Vertragssiegel als Kartenkopf.
- Schwächen: Allein gespielt ist er ein Korsett. Überreden und Schleichen zahlen nur, wenn ein Autor sie vorgesehen hat. Die Vorrangfrist ist eine Reservierung gegen Kanon §7.

## 2 · Bewertung

Mittelwerte der drei Richter auf einer Skala bis 10. Höher ist überall besser. Bei Kosten und Wartezeit heißt 10 „keine Modellaufrufe, sofort da“, bei Integrationsaufwand heißt 10 „wenig Aufwand“.

| Kriterium | D1 Baukasten | D2 Frei | D3 Handgefertigt | D4 Weltlagen | D5 Kern |
|---|---:|---:|---:|---:|---:|
| Spielspaß und Abwechslung | 7,0 | 7,7 | **8,7** | 8,0 | 7,0 |
| Wiederspielwert | 6,0 | 8,3 | 5,0 | **8,7** | 6,0 |
| Spielerfreiheit | 6,3 | **7,0** | 5,0 | 6,7 | 6,0 |
| Glaubwürdigkeit in der Welt | 7,0 | 5,3 | 8,3 | **9,0** | 7,3 |
| Technische Zuverlässigkeit | 8,0 | 4,7 | 7,7 | 6,0 | **9,0** |
| Erweiterbarkeit | 7,7 | 6,3 | 5,0 | 7,0 | **9,0** |
| Modellkosten und Wartezeit | **10** | 3,0 | 9,3 | 9,0 | 9,7 |
| Integrationsaufwand | **5,3** | 2,7 | 3,7 | 3,3 | 4,7 |

**Wartezeit konkret:** Heute braucht ein Brett einen Modellaufruf mit einem Prompt von 13.403 Zeichen. Auf der Nutzerroute dauert es im Median 82 s, höchstens 190 s. Im Harness brauchten 46 % von 212 Brettanlässen einen zweiten Aufruf ([V1](arbeitsnotizen/V1_BRETTGENERATOR.md) §0, [V4](arbeitsnotizen/V4_BRETTLAEUFE.md) §0, §2.2) [M]. D1, D3, D4 und D5 planen deterministisch. D2 bleibt beim heutigen Aufruf oder braucht neue Hintergrundaufrufe.

- *Historisch:* Der Ausbau-Planer der ersten Runde brauchte im Mittel 0,09 ms je Brett (600 Bretter, 12 Hallen, Daten aus .292 und 3C).
- *Heute:* Der schlanke Planer auf .295-Daten braucht im Mittel 0,23–0,34 ms je Brett, je nach Maschine, p95 0,51 ms (Rang F, Tagesbrett; [E6](arbeitsnotizen/E6_ANGLEICH.md) §7) [M]. Damit entfällt der Brettaufruf. Der erzählte Lesezug bleibt; mit der Stimme der Aushänge wird seine Eingabe kürzer, wie lange er dann dauert, ist ungemessen ([07 §5](07_VEREINFACHUNG.md)).

**Kein Ansatz gewinnt allein.** Die Richter kamen unabhängig voneinander zum selben Schluss: D5 als Rückgrat, D1 als Planer, D3 und D4 als Inhalt, D2 als Ideengeber ohne Laufzeitmodell.

### Die empfohlene Linie (1a/1b) nach denselben Kriterien

Die Richter haben nur D1–D5 bewertet. Ihre Bewertung bleibt historisch. Die empfohlene Linie aus [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) hat keine Richterbewertung. Die folgende Tabelle ist deshalb eine eigene Einschätzung dieser Forschung [S], keine Punktzahl. „Gut“ heißt wie oben immer: besser für das Projekt, also auch wenig Aufwand und wenig Wartezeit. Spielwert ist offline nicht gemessen; das zeigt erst ein natürlicher Spieltest.

| Kriterium | 1a · Engine-Brett [S] | 1b · mit Abenteuerplatz [S] | Grundlage |
|---|---|---|---|
| Spielspaß und Abwechslung | **schwach:** 100 % Kampf, die alte Zusammensetzung (75 % der F-Bretter 1 Räumung + 4 Jagden) | **mittel:** in Rang F auf jedem Brett ein Abenteuer, 34 % mit Angebot ohne Kampf, diese nur mit RECOVER als BRINGEN-Sache (Nr. 14 B). Rahmen könnten sich wie das alte Aufsuchen anfühlen | [E6](arbeitsnotizen/E6_ANGLEICH.md) §7, [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §5.1, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4, 06 §5 [M] |
| Wiederspielwert | **schwach:** Beim Tagesbrett kehrt eine Art binnen 7 Tagen in 73–83 % der Fälle zurück | **mittel:** gleiches Abenteuer binnen 7 Tagen in F 23 %, in E bei Radius 4 40 %; in 1b sind 5 von 25 Modulen spielbar | E6 §7, E7 §5.1, E10 §3.1 [M] |
| Spielerfreiheit | **schwach bis mittel:** Jagd, Räumung, Stellung; gelöst wird im Kampf | **mittel:** Rahmen und Module haben mehrere Wege (zum Beispiel erlegt oder vertrieben); freie Lösungswege erst in Stufe 3 | 06 §2.4, §2.5 |
| Glaubwürdigkeit in der Welt | **gut:** Orte, Arten, Fenster und Etagen kommen aus .295; Räumung nur, wenn räumbar | **gut bis mittel:** alle 5 Module der Stufe 1b müssen auf .295 umgehängt werden; Rahmentitel sind ein roher Datenrückfall | [04](04_GILDENBRETT.md), [05 §3](05_ABENTEUER.md) |
| Technische Zuverlässigkeit | **gut:** kein Brettaufruf; Zählung wie das Produkt, 0 falsche und 0 nicht erkannte Erfüllungen in der Simulation | **gut bis mittel:** Bühnengesetz, STELLEN im Freien und BRINGEN-Sache sind im Produkt nicht geprobt | E6 §8 [M], 06 §2.4 |
| Erweiterbarkeit | **gut:** Die Stufen 1b bis 4 bauen auf denselben Bausteinen auf | **gut:** Der Fähigkeitsfilter lässt neue Module ohne neue Planerregel zu | 06 §2 |
| Modellkosten und Wartezeit | **gut:** kein Brettaufruf (heute Median 82 s je Brett); der Lesezug bleibt, seine Länge mit Stimme N ist ungemessen | **gut:** wie 1a; die Rahmen gestaltet der Erzähler im ohnehin laufenden Zug | [V4](arbeitsnotizen/V4_BRETTLAEUFE.md) §2.2, 07 §5 |
| Integrationsaufwand | **mittel:** Planer, drei Bausteine, Produktlücken L1–L4, Streichungen | **mittel:** zur Laufzeit etwa 200–250 Zeilen [S], dazu Bühnengesetz und Umhängung von 5 Modulen | 06 §2.3, §2.4 |

**Kurz:** 1a ist zuverlässig und schnell, aber nicht kreativ. 1b bringt die Abwechslung, die der Auftrag verlangt; ihr Anteil ohne Kampf hängt an Nr. 14. Beide sind am Spielwert ungemessen.

## 3 · Die Synthese

Die Tabelle zeigt die erste Synthese aus der Richterbewertung. Was davon nach der Nutzerergänzung bleibt, steht im Abschnitt danach.

| Schicht | Quelle | Was übernommen wird |
|---|---|---|
| **Mechanik** | D5 | vier Prüffragen (WORT als WAHL, nur für echte Entscheidungen) · Bühnengesetz mit Einphasen-Regel und festen Kennungen · Erfüllbarkeitsnachweis mit korrigiertem `raeumbar()` · Lohn je Weg · Teilstufe · Tabu |
| **Brett** | D1 + D2 | deterministischer Platzplaner (Start, Räumung, Kampf, frei, selten) ohne Modellaufruf · Saat aus `fmix32` · exakte Atlasnamen · Fingerabdruckfilter · rollierendes Brett mit Aushangdauer · Typ aus der Struktur · Start mit Gruppengrenze |
| **Alltag** | D1 | Rahmen für Jagd, Kopfgeld, Räumung, Einstieg, Geleit und Bergung aus Atlasgebieten, Leitfauna und Wegen |
| **Höhepunkte** | D3 | handgeschriebene Module mit Fassungen, je Halle zwei bis drei, mit Prüfstand (Pflichttests und Angriffstests) |
| **Weltgedächtnis** | D4 | leichte Lagen, die nur Taten bewegen · „Zeit schließt, Taten öffnen“ · die Lage zahlt nie · Zeile „Ohne Eingreifen …“ · Entscheidungspaare über Exklusivschlüssel · SCHONEN |

### Was die Nutzerergänzung an der Synthese vereinfacht hat

Die Ergänzung „Architekturvereinfachung“ verlangt, kein großes Regelwerk erst zu bauen und dann wieder zurückzuschneiden. Die Synthese bleibt in der Richtung gleich, wird aber deutlich kleiner ([07](07_VEREINFACHUNG.md), [SYNTHESE](arbeitsnotizen/SYNTHESE.md) §6):

| Schicht | erste Synthese | jetzt |
|---|---|---|
| Mechanik | D5-Kern mit 31 Regeln | 11 Kernsätze als Erweiterung der Produktbausteine; der Kern v2.2 bleibt Prüfstand und Ausbaukatalog |
| Brett | Platzplaner E/R/K/F/S mit Spreizung, Frische und Seltenheitsquote | vier Planerregeln ohne Quote je Questfamilie; das Modell spricht die Aushänge nur (Stimme N) |
| Alltag und Höhepunkte | Rahmen und Module | ein Abenteuerplatz ab Stufe 1b; ein Fähigkeitsfilter lässt nur zu, was die Engine schon kann |
| Weltgedächtnis | leichte Lagen | Stufe 4, nur mit auslösendem Modul |

Neue Regeln über Stufe 1b hinaus sollen nur noch mit Bedarfsnachweis kommen: Ein Rahmen oder Modul nutzt sie in einem Vollweg, und ein Spieltest kippt ohne sie. Stufe 1b selbst begründet der Auftrag (freiere Angebote, nicht nur Kampf). Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b ([06 §1](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)).

### Was verworfen wurde und warum

| Idee | Quelle | Grund |
|---|---|---|
| Modellgenerierung von Aufträgen zur Laufzeit | D2-R | kehrt Wartezeit und Bindungsfehler zurück, braucht Kanonänderung und Kostenfreigabe. Präzisiert in [06 §1](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md): Das Modell setzt kein Verwaltungsfeld, gibt aber den Aushängen die Stimme und gestaltet Szenen und Rahmen aus. Offline darf es beim Schreiben von Modulen helfen; jeder Entwurf läuft dann durch die Modultests |
| 24-h-Vorrangfrist für angenommene Räumungen | D5 | Reservierung gegen Kanon §7 und ENT-344. Stattdessen bleibt der angenommene Vertrag gültig und wartet auf die Erneuerung |
| Zeituhren und Tod durch Zeit | D4, Teile von D1 | ENT-65. Zeit darf Wege schließen, aber niemanden töten und nichts verschlimmern |
| Stundencountdowns im Aushang | D1 | Druck ohne Spielwert. Stattdessen Dringlichkeitswörter |
| Übernahme erzählter Doppelgänger (STELLEN) | D4 | wiederholt den RECOVER-Fehler |
| Glanzstufe (Bonus für die eleganteste Lösung) | D3 | braucht ein Urteil über Erzählqualität, das nur ein Modell fällen könnte |
| Rätselmenüs an der Theke | D3, D5 | Edit wird zum Orakel. Verdeckte Wahrheiten zeigen sich über Bühnenauftritte |
| Ankunft als bezahlter Vollweg | heutiges REACH | langweilig und, ohne Gefahrenspanne, XP-Inflation |

### Faktenkorrekturen an den Entwürfen

Die Richter haben die Entwürfe am Code und an den Notizen geprüft. Die wichtigsten Korrekturen sind im Prototyp berücksichtigt:

- **ENT-440** ist die Nutzerentscheidung E6 B: Kauf oder Rückkauf des echten Questgegenstands bindet. D1 und D2 haben es als „hinfällig“ missverstanden.
- **`raeumbar()`** ist erst unmöglich, wenn Fremde mehr als die Hälfte **und** den Kopf haben. D5 hatte „oder“.
- **`companyAt`** gibt es nur in der Antwortphase, und es erfasst nur Gruppenmitglieder. D1 hatte sich für Geleit darauf gestützt.
- **D3s Swipe-Sicherheit** gilt nur mit der Einphasen-Regel (Ankünfte in der Antwortphase, world.js:600–610 in .295; auf .292 :560–570).
- **Die Ratte** ist kein Startkandidat für „ein bis zwei Gegner“, weil `hunt_groups` sie in Gruppen von 1–4 bringt.
- **D4 zitiert ENT-84** statt ENT-83, gemeint sind mechanische Belohnungen.
- **Die F-Räumungsstufe L5** ist nicht gesichert. ENT-169 ist offen, R6 nennt L4 für Mossback F1 und Old Crown F1.

## 4 · Wie die Ansätze im Prototyp zusammenspielen

*Historisch:* Das Bild zeigt den Ausbau-Prototyp der ersten Runde. Den Ablauf der empfohlenen Linie (Planer, Abenteuerplatz ab 1b, 11 Kernsätze, Stimme N) zeigt [07 §3](07_VEREINFACHUNG.md).

```
Atlas (Gebiete, Fauna, Wege, Orte)      Module (handgeschrieben)        Kampagnensaat
            │                                     │                         │
            └──────────────┬──────────────────────┴─────────────────────────┘
                           ▼
              Brettplaner (deterministisch, 0 Modellaufrufe)
              Plätze E · R · K · F · S, Erfüllbarkeit, Fingerabdruck, Fassung
                           │  Aushang = Engine-Ereignis
                           ▼
              Erfüllungskern (vier Prüffragen, Bühne, ein Zahlweg)
                           │  Fakten für den Erzähler
                           ▼
              Erzähler (unverändert: P → Engine → N → X, 3 Aufrufe je Zug)
```

Der Erzähler bekommt pro Auftritt einen Satz und die sichtbaren Schritte. Er muss weder Ziele erfinden noch Mechanik erraten. Zusätzliche Modellrollen oder Aufrufe gibt es nicht.

**Heute empfohlen** (nach der Ergänzung, Grundlage .295):

```
Weltdaten .295 (Teilgebiete, Populationen, Etagen)   Bibliothek (Module)   Engine-Rahmen   Kampagnensaat
            │                                               │                    │               │
            └───────────────────────┬───────────────────────┴────────────────────┴───────────────┘
                                    ▼
              Planer (4 Regeln, 0 Modellaufrufe) · ab 1b: Abenteuerplatz mit Fähigkeitsfilter
                                    │  Aushang = Engine-Ereignis, `machbar` geprüft
                                    ▼
              Kern (11 Kernsätze: ERLEGEN, RÄUMEN, STELLEN; ab 1b Bühne, Ausgang e2, SACHE)
                                    │  Karte und Fakten für den Erzähler
                                    ▼
              Erzähler (P → Engine → N → X): Stimme der Aushänge im Lesezug, Szenen, Rahmen ausgestalten
```

Auch hier gibt es keine zusätzliche Modellrolle und keinen zusätzlichen Aufruf.
