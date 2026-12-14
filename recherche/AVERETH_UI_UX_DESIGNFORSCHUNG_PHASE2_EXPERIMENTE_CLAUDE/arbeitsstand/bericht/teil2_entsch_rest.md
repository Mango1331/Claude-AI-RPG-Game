### 2.8 Die übrigen 405 Registerentscheidungen

Bis hierher waren 57 der 462 Registerentscheidungen bewertet. Die Abschlusskritik hat das als größte Lücke benannt. Deshalb haben sechs Sichtungsagenten die übrigen 405 in Stapeln von 67 bis 68 gelesen. Ihre Frage: Bindet diese Entscheidung eine künftige Oberfläche, und ändert eine neue Oberfläche etwas an ihr? Drei adversariale Prüfer haben je zwei Stapel gegen Register, Engine-Code, Prototyp und Bericht gehalten. Sie haben 42 Korrekturen geliefert und 11 weitere Konflikte gefunden. Alle Einzelurteile stehen in `REGISTER_NEUBEWERTUNG.md` Abschnitt 9 und in `daten/register_neubewertung.json`.

| Ergebnis | Anzahl |
|---|---:|
| gesichtet | 405 |
| für die Oberfläche wichtig | 35 ja, 194 teilweise |
| nicht UI-relevant (reine Mechanik, Technik, Prozess) | 176 |
| davon wichtig und **unverändert gültig** | 122 |
| wichtig, gilt **im neuen Rahmen** weiter (andere Form, gleiche Regel) | 21 |
| Regel liegt **außerhalb der Oberfläche** (Mechanik oder Erzählung), die Oberfläche darf sie nur nicht vortäuschen | 86 |
| durch eine neue Oberfläche gegenstandslos | 0 |
| zur Neufassung vorzulegen | 0 |

Nach Art sind es 363 festgelegte, 33 verworfene, 5 ausgeschlossene, 3 ersetzte und 1 archivierte Entscheidungen. Anders als bei den 110 Layoutentscheidungen in 2.6 würde ich hier **keine** zur Neufassung vorlegen. Diese Entscheidungen regeln Welt, Mechanik und Wissen. Eine größere Oberfläche macht sie nicht überflüssig, sie macht sie sichtbarer.

**Die wichtigste Wirkung kommt von den verworfenen Entscheidungen.** 31 verworfene oder ausgeschlossene Entscheidungen sind UI-relevant. Zusammen bilden sie einen Zaun gegen Scheinmechanik: Eine reiche Spieloberfläche lädt dazu ein, Werte zu zeigen, die es in Avereth absichtlich nicht gibt. Die Grenzen in Kurzform:

| Was eine neue Oberfläche nicht zeigen darf | Entscheidungen |
|---|---|
| Sieg- oder Trefferchancen in Prozent, AP-Pool, Geländefelder, Fluchtanzeige mit Erfolgsversprechen. Haupt- und Nebenaktion je Zug sind dagegen Kanon (§5). | ENT-43 |
| Absichtssymbole für jeden Gegner in jedem Zug. Nur starke Angriffe dürfen angekündigt werden, wenn die Engine sie bucht (KAMPF-04). | ENT-19 |
| Moral-, Temperament- oder Fluchtbalken bei Gegnern und Personen. | ENT-28 |
| Beziehungs-, Sympathie- oder Loyalitätswerte, Herzen, Rufpunkte, Gerüchtestufen. | ENT-09, ENT-20, ENT-32 |
| Einfärbung von Gegnern, Aufträgen oder Gebieten nach Alarics Stufe. | ENT-05, ENT-29 |
| Traglast, Gewicht, Haltbarkeit, Hunger, Durst. | ENT-01, ENT-29 |
| Händlerlager, Shopkatalog, Bank, Kredit, Börse. Preise, Stück- und Teilpreise nie aus der Prosa errechnet. | ENT-23, ENT-36, ENT-42 |
| „Alles bezahlen“ oder Automatik für kleine Beträge: Jede Zahlung einzeln. | ENT-41 |
| Eine Ankunft, Titelkarte oder einen Ortswechsel vor dem Weltabgleich. Kein Raumwechsel ohne eigenen Schritt. | ENT-24, ENT-404 |
| Heimlichkeitsleiste, Geräuschanzeige, Dauerschleichen. Der gebuchte Wahrnehmungszustand einer Person bleibt erlaubt. | ENT-39 |
| Countdowns, Echtzeitereignisse, Pity-Zähler, Neu-Würfeln. | ENT-161 |
| Hauptquest-Leiste, Kapitel- und Aktfolge, Trophäen, Logbuch für Privatquests. Angenommene Aufträge und Alarics eigene Ziele dürfen angeheftet werden. | ENT-02, ENT-06 |
| Skill- oder Klassenbäume mit gesperrten künftigen Knoten, feste Freischaltleitern je Rang. | ENT-03, ENT-255 |
| Wiederbelebung, Zustand „am Boden“, Ersatzheld. Nach dem Tod gibt es nur Systemkarte und Revision. | ENT-12 |
| Pflicht-Fortsetzungen, Handlungen, die die Oberfläche selbst für Alaric auslöst, unnötige Modellaufrufe, eine zweite Prosa für Kino- oder Untertitelmodus. | ENT-29, ENT-21, ENT-11 |
| Einen gespeicherten Bühnenmodus: Er wird bei jedem Zeichnen neu abgeleitet und nie an die Engine zurückgegeben. | ENT-10, ENT-08 |
| Seitenkammern, Schleifen oder Abzweige auf der Dungeonkarte. | ENT-30 |
| Tagespläne von Personen und Szenen, die die Uhr auslöst. Markttage, Feste und gehörte Verabredungen bleiben erlaubt. | ENT-56 |

**Konflikte mit Bericht und Prototyp.** Sichtung und Prüfer haben zusammen 23 Stellen gemeldet. Zwei davon haben die Prüfer widerlegt: K-B3-01 (Die Stelle schlägt keine festen Reisedauern vor); ENT-446 (Als Entscheidungskonflikt trägt der Befund nicht). Beide Stellen habe ich trotzdem geschärft. Die übrigen 21 sind behoben, im Bericht oder im Prototyp (ENT-19, ENT-24, ENT-29, ENT-39, ENT-51, ENT-143, ENT-144, ENT-238, ENT-278, ENT-412, ENT-424, ENT-455, K-B5-01, K-B5-02, K-B5-03, N-B56-01, N-B56-02, N-B56-03, N-B56-04, N-B56-05). Die meisten waren meine eigenen Fehler:

- **Im Bericht:** sichtbare Gegnerabsichten als „spätere Mechanik“ ohne Grenze (ENT-19, ENT-238); eine vorgeschlagene frühere Ankunftsbuchung in E20 (ENT-24, ENT-412); Entfernungsklassen und Reisedauern auf einer Karte ohne Verweis auf die verworfenen Entscheidungen (ENT-424); eine Rang-Insignie am Kostüm (ENT-278); Links aus der Prosa ohne gesicherte Identität (K-B5-03); eine Wartezeit, die am ersten Token gemessen war (ENT-51); eine Partylinie, die als gebaut gemeldet war, aber nicht gezeichnet ist (N-B56-04).
- **Im Prototyp:** ein Schleichhaken, der nach dem Aufbruch gesetzt blieb (ENT-39); eine Flucht, die still zum gemeinsamen Rückzug wurde (K-B5-01); Punkteverteilung mitten im Kampf (K-B5-02); Figuren, die über ihre Bandzelle hinausrückten (ENT-455); eine Siegkarte mit Pflichtklick (ENT-29); Gefährten, die die Zugleiste als Gegner markierte (ENT-143); Berufe nach der laxen Regel in Szene und Handel (ENT-144); eine Lilie statt des festgelegten Gildenzeichens (ENT-278); verborgene Personen, die Bühne und Personenspalte gezeigt hätten (N-B56-01); eine Fluchttaste, die im Partykampf den Rückzug wählte (N-B56-02); abgeschnittene Pflichthinweise der Engine, etwa „trägt nur Alaric“ beim Return Stone (N-B56-03, ENT-345).
- **Ein Fehler des Sichters selbst:** Er hatte ENT-43 so gelesen, als sei eine getrennte Haupt- und Nebenaktion verworfen. Der Prüfer hat das korrigiert (Kanon §5, Nebenaktionswahl im HUD). Dabei fiel auf, dass meine Kampfbühne die Nebenaktion gar nicht anbot. Das ist jetzt gebaut und geprüft (X5).

**Lücken, die keine Konflikte sind.** Der Prototyp baut einige beschlossene Dinge nicht nach. Das widerspricht keiner Entscheidung, ist aber für eine spätere Umsetzung wichtig: Befehle an Gefährten auf der Kampfbühne (ENT-306), das Aufgeben eines Lernziels (ENT-356), Aufgeben und Teilabrechnung von Aufträgen, Nebenaktions-Fähigkeiten und die freie Rastdauer.

**Hinweis zur Registerpflege.** Bei ENT-450 und ENT-451 steht im Register „nicht umgesetzt“. `rules.json` in .289 enthält aber schon die User29-Werte: Erholung der Ausdauer bei Rast 50 % je Stunde, auf Reisen 10 % je Stunde, Behandlung 30 %. Der Status ist vermutlich veraltet. Ich habe ihn nicht geändert; das Register bleibt unverändert.

