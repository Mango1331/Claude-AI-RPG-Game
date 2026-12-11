# Avereth – Kanonentwurf der neuen Architektur

**ENTWURF · 10.12.2026 · Architekturtransformation Paket 5, ergänzt nach Korrekturrunde 1 · ersetzt nicht den gültigen [Design-Kanon](../02_DESIGN_KANON.md).**

- **Geltung:** Der Entwurf fasst zusammen, was der Experimentbranch `experiment/287-architecture-simplification` nach den Paketen 1–5 und der Korrekturrunde 1 umsetzt. Er ordnet es den beschlossenen Regeln zu. Was die Korrekturrunde 1 geändert hat, ist mit **(K1-xx)** markiert.
- **Grundlage:** Allein maßgeblich bleiben [§13 Abschlussfassung](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans), die [Nutzerentscheidungen §14](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) und ENT-409–417.
- **Kanonbereinigung:** Sie folgt nach ENT-415 erst nach erfolgreicher Gesamtumsetzung, natürlicher Spielabnahme und ausdrücklicher Nutzerannahme. Bis dahin gilt `02_DESIGN_KANON.md` unverändert. Das gilt auch für Core #22 und Lore #15 (Währung).
- **Mechanikrunde nach dem Naturtest (10.12.2026):** Der Nutzer hat N1–N10 des [Fachplans Mechanikverbesserungen](AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) entschieden (ENT-418–427). Die geänderten Zielregeln stehen in §10; wo §4 davon abweicht, ist das dort markiert.
- **Mechanik-Naturtest (10.12.2026):** Ein gesondert beauftragter natürlicher OpenRouter-Test hat die Regeln aus §10 auf dem Experimentbranch weiter korrigiert (Kandidaten K1–K18, empfohlener Produktstand K17 `3eb7dc23`). Die Auslegungen, die sich dadurch ändern, stehen in §10.1. Die natürliche Abnahme nach §13.10.2 ist nicht bestanden; die Kanonbereinigung nach ENT-415 bleibt ausgesetzt ([Abschlussbericht](AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)).
- **Keine neuen fachlichen Entscheidungen:** Wo die Umsetzung eine Regel auslegen musste, ist das als **[Auslegung]** gekennzeichnet. Die Auslegungen stehen gesammelt in §9 zur Bestätigung durch Nutzer und GPT.

Belege zur Umsetzung: [Bericht Korrekturrunde 1](AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md) · [Bericht Paket 5](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md) · [Pakete 3/4](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md) · [Paket 2](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md) · [Paket 1](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_1.md). Codeverweise beziehen sich auf `avereth-engine/` des Experimentbranches.

## 1. Zuständigkeiten P/D/V/S

Alle Klassen liegen im selben Eventlog und Fold, ohne parallele Datenbank. Die Klasse folgt aus dem Ereignis- oder Zeilentyp, nicht aus einer Textanalyse (§13.1).

| Klasse | Inhalt | Wer schreibt | Regel |
|---|---|---|---|
| **P · geschützte Mechanik** | Zeit, Würfe, Kampf mit Kampfausgangslage, HP/XP/Beute, Skills, Gold, Besitz, Handel, Zustimmung, verbindliche Abreden, Questannahme, -zählung und -abgabe, Mitgliedschaft, Dungeonstruktur und -zugang | Engine, nach Spieleraktion oder Engineentscheidung | streng; der Narrator erzählt Details, schreibt nichts um |
| **D · Weltgedächtnis** | Identität von Personen, dauerhaften Orten und Questobjekten; Heimat; Wissen; Erinnerungen; offene Abreden (`thread`) | Engine aus Extractorzeilen | anlegen und ergänzen, nie ersetzen |
| **V · veränderlicher Zustand** | Haltung, Tätigkeit, Zustand, aktuelle Anwesenheit, gemeldete Abwesenheit, Kampf-Momentaufnahme | Engine aus Extractorzeilen | jüngste Erzählung gilt |
| **S · Szene** | Möbel, Unterräume, Felsen, Bäche, Tierbauten, Wegbiegungen, Standpunkte | nur Narration | nicht gebucht |

**Grenzregeln (§13.2.1):**

1. Gelegenheit ja, Buchung nein. D und V schaffen Möglichkeiten; jede P-Buchung braucht eine eigene Spieleraktion oder Engineentscheidung.
2. Werte nur aus der Engine (Gebiet, Monsterkatalog, Engineprofile).
3. Questwert nur über Engine-Identität: Ähnlichkeit, Typ oder Name erfüllen nichts.
4. P-Referenzen werden nie geraten oder eingerastet. Bei unklarer Identität bleibt die Buchung offen; unabhängige Weltfolgen desselben Zuges gelten trotzdem.

**Reparaturen engen ein, nie erweitern (§13.2.2 a).** Preiswille (`max_gold`, `any_price`) und Empfängerbedingungen des ersten gültigen Plans bzw. des Spielerzitats sind Obergrenzen.

**Umsetzung:** Ablehnungsgründe sind nach P und D/V/S klassifiziert (`envelope.js`; Test `arch4_failsoft` „D/V/S refusal reasons equal the classification of Paket 1“). Nur P-Korrekturen gelangen in den Korrekturblock des nächsten Erzählers.

## 2. Flaches Weltmodell

| Ebene | Arten | Elternteil |
|---|---|---|
| Gerüst | Reich · Gebiet (Umland einer Siedlung, benannte Landschaft) · Siedlung | Reich bzw. keiner |
| Dauerhafter Ort | Lokal, Landmarke, Questort, Dungeon | genau eine Siedlung oder genau ein Gebiet |
| Dungeonabschnitt | Etage, Raum | Dungeon |

- **Dauerhafter Ort:** Ein Ort entsteht nach Wiederkehr- oder Mechaniknutzen, nicht nach seinem Namen. Das ist der Fall, wenn Alaric ihn als Lokal betritt, dort eine Person mit Heimat lebt, er Ziel eines Vertrags oder einer Suche ist, er ein Dungeon ist oder Alaric ihn als erreichbares Ziel erfährt (§13.3.2). Die Engine klassifiziert nicht.
- **Mechanische Identität unterhalb eines Ortes** gibt es nur in den Ausnahmen nach §13.3.3:
  - Dungeonetagen und -räume;
  - echte Hindernisse mit Probe oder Schaden;
  - Verwahrung eines Questobjekts mit Fundbedingung;
  - Unterkunft als Status `lodging {at, until}` am Lokal, nicht als Raumort.
- **Gebiete:** Jede Siedlung hat ein Umland (Gebiet) mit Gefahrenfenster und Populationen, abgeleitet aus vorhandenen Regeln und dem Brett. Atlas, Namensindex und großer redaktioneller Bestand sind eigene spätere Aufträge (ENT-416).
- **Mikroorte entfallen:** Standpunkte, Unterräume und Tierbauten werden nicht mehr gebucht. Ältere Spielstände behalten ihre Teile als Legacy, ohne Migration.

## 3. NPC-Heimat und Identität

- **Heimat (`home`):** Sie wird beim Anlegen einer Person mit ortsgebundener Rolle gesetzt. Sie ändert sich nur durch eine ausdrückliche Zeile (Umzug, Stellenwechsel), wenn die alte Heimat leer ist, oder durch Tod.
  - Sie dient der Identitätsauflösung und der Kontextauswahl, **nie der Anwesenheit**.
- **Anwesenheit:** Sie folgt der Erzählung (`person … here`, `gone`).
  - **Gewöhnliche Rückkehr:** Eine gemeldete Abwesenheit (`away {where?, since}`) bleibt, bis die Erzählung die Person wieder zeigt. Dann ist sie ohne weiteren Nachweis wieder anwesend; der Eintritt beendet `away`. Es gibt keine Ankunfts- oder Anwesenheitsbeweisführung.
  - **Mechanisch gebundene Abwesenheit:** Ein Partymitglied, das an einem anderen Ort wartet, ein Toter und eine anderswo im Kampf gebundene Person werden durch eine Erzählzeile nicht versetzt. Die Zeile rastet ein (Hinweis `presence`), der Rest des Zuges gilt.
  - Ein wartendes Partymitglied kommt nur durch einen eigenen Schritt zurück: Alaric geht zu ihm, oder es folgt ihm über die Partymechanik. Geht Alaric allein weiter (`alone`, auch beim Fortsetzen einer unterbrochenen Reise), bleibt die wartende Begleitung, wo sie ist (K1-08).
- **Wiederaufruf „PEOPLE OF <Ort>“** (`catalog.js` `peopleOf`):
  - bis zu 4 gewöhnliche Kurzzeilen (`PEOPLE_OF_CAP`) mit dem Hinweis „may or may not be here now“;
  - ungedeckelt sind geschützte Einträge: genannt, Plan für diesen Ort, offene Abrede, Questgeber, wartender Begleiter.
  - Narrator und Extractor erhalten dieselben Zeilen mit Kennungen.
- **Identitätsschutz:** Eine neue Person ohne eigenen Namen, mit derselben Rolle am selben Ort wie genau eine lebende Etablierte, wird an diese gebunden. Mit anderem Namen entsteht eine zweite Person. Ersetzen ist strukturell unmöglich.
- **Wiederherstellung fehlender Handlungsmöglichkeiten (`unlisted`, §13.6):** Sie läuft im ohnehin laufenden Planneraufruf, ohne zusätzlichen Modellaufruf. Die Engine prüft nur Zustand und Identität:
  - ein Toter bleibt tot;
  - eine Person anderswo (gemeldet abwesend, eigene Reise, wartendes Partymitglied) wird nie versetzt;
  - bei mehreren Kandidaten folgt eine Rückfrage;
  - angelegt wird nur, was die letzte Antwort zeigt.
  - Questobjekte entstehen nie über `unlisted`. Am Fundort eines noch nicht gefundenen Questobjekts wird auch kein gewöhnliches Ersatzstück aus den Worten der Antwort angelegt (K1-06).
  - Nennt sein TAKE das Questobjekt nicht, entsteht kein Ersatzstück in seiner Hand. Der TAKE bleibt offen, bis die Antwort das Objekt mit seiner reservierten Kennung bindet (K1-06).

## 4. Reise, lokale Bewegung, Zeit und Jagd

- **Offene Reise (§13.4.1):** Das Standardergebnis ist die Ankunft. Eine erzählte Unterbrechung meldet der Extractor als `halt`, dann gilt die anteilige Zeit. Es gibt keine Ankunftsnachweise und keine Endpunktprüfung.
  - **Halt ohne Aufbruch (K1-04):** `halt` mit `minutes: 0` heißt „nie aufgebrochen“. Der Ausgangsort bleibt; es gibt keine Reisezeit, keinen Straßenzustand und kein Ziel dieses Weges. Der Extractorvertrag nennt das ausdrücklich („0 when he never set out“).
  - **Maximale Haltzeit (K1-04):** Die bis zum Halt gebuchte Zeit ist höchstens die autorisierte Dauer des Weges: bei einem bekannten Ziel dessen Pauschale, bei einem noch unbekannten Ziel die Obergrenze einer Etappe (`travel_cap_min`). Was die Erzählung darüber hinaus nennt, ist Erzählzeit.
  - Ein Halt ohne Minutenangabe bucht die halbe Pauschale und lässt ihn unterwegs.
- **Gekoppelte Reise (§13.4.2):**
  - Abhängige P-Schritte nach dem Weg (Kauf, Abgabe, Dungeonzutritt, Aufnahme am Ziel) führt die Engine in ihrer Reihenfolge vor der Erzählung aus.
  - Die Ankunft ist dann mechanische Tatsache. Ein erzählter Widerspruch erscheint als Hinweis mit Swipe.
- **Bedingte Reise (§13.4.2, letzter Punkt; K1-01):**
  - Ein Weg ist offen, wenn er an Führung, Zustimmung oder Begleitung eines Nicht-Party-NPC (`guide`) oder an einer ausdrücklichen Vorbedingung (`after`) hängt.
  - Alle davon abhängigen P-Schritte am Ziel macht die Engine dann nicht vorab. Das gilt für Kauf, persönliche Zahlung, Questannahme und -abgabe, Dungeonzutritt, Aufnahme und einen weiteren Weg. Sie bleiben NOT DONE („way conditional“) und sind eine eigene Spielerentscheidung im nächsten Zug.
  - Das gilt auch, wenn die Antwort den Begleiter mit ankommen lässt: Eine erzählte Ankunft ist keine Buchung.
  - Schlaf und Rast, die auf einem offenen oder bedingten Kauf oder auf der Ankunft an einem noch nicht bekannten Ort aufbauen, warten ebenso (K1-02). Ein bezahltes Zimmer und Schlaf am Feuer bleiben möglich.
- **Lokale Bewegung (§13.4.3):**
  - Ein bekannter Ort derselben Siedlung bzw. desselben Gebiets wird mit Standardankunft und Pauschalzeit erreicht.
  - Ein neuer Ort wird über die Ortszeile `alaric_here` gefunden, wenn der Zug eine Bewegung oder Suche dort war.
  - Innerhalb eines Ortes wird nichts gebucht.
  - Ein Wechsel in eine andere Siedlung ohne eigenen Schritt wird nie gebucht.
  - **Geschützte Grenze der nahen Suche (K1-03):** Eine Suche bleibt in der Siedlung bzw. dem Gebiet, in dem er steht, oder ausdrücklich in deren Umland.
    - Meldet die Antwort den Fund außerhalb, rastet die Ortszeile in den erlaubten Bereich ein, ohne ungewählte Bewegung und ohne Reisezeit.
    - Ein bekannter Ort anderswo wird so nie erreicht; dorthin führt nur ein eigener Weg. Die Gildenhalle einer anderen Siedlung ist ein Weg, keine nahe Suche.
    - **Rahmen eines Weges (K1-10, Nachkorrektur zu K1-03):** Nennt der Plan für einen noch unbekannten Ort ausdrücklich ein bekanntes Gebiet oder eine Siedlung anderswo (`within`), ist das kein Suchbereich in der Nähe, sondern das Ziel seines gewählten Weges. Der Fund liegt in diesem Rahmen, mit der Wegzeit dorthin, und rastet nicht in die Siedlung ein, von der er aufbricht (`go.frame`; Kette b19-warrior #93).
- **Zeit (§13.4.4):** Die Engine bucht Reisezeit je Kante, mit Pauschale 15 Minuten in derselben Siedlung bzw. demselben Gebiet und 60 sonst (`rules.json` `engine_clock`), und Handlungszeit je Typ. Reise- und erzählte Zeit werden nie doppelt gebucht:
  - Eine erzählte Spanne wird zuerst auf die im Zug gebuchte Reise- und Handlungszeit angerechnet.
  - Ein ausdrücklich gesondertes Ereignis unterwegs (`during: event`) zählt eigens.
  - Beim Halt gilt nur die anteilige Zeit bis zum Haltpunkt, höchstens die autorisierte Wegdauer (K1-04).
- **[Auslegung, Paket 5] Zuordnung erzählter Spannen:**
  - Die erste anonyme Spanne eines Reisezuges gilt als Wegzeit; jede weitere braucht eine eigene Tätigkeit oder ein Ereignis.
  - Die beantworteten Minuten einer Tätigkeit stehen neben der Reisezeit.
  - Eine Spanne, die die Extractorantwort einer Tätigkeit zuordnet, wird nicht auf die Wegzeit angerechnet.
  - Ein Halt mit `minutes: 0` bucht nichts („nie aufgebrochen“); ein Halt ohne Minuten bucht die halbe Pauschale.
- **Jagd (§13.4.5; Art, Lebensphase, Stufenfenster und Gebiet allgemeiner Säuberungen geändert durch ENT-418–420, siehe §10):** Populationen hängen am Gebiet, Kreaturen erhalten `habitat` = Gebiet. Ein Kampftod zählt nur bei gleicher Art, Lebensphase (Standard adult, ENT-414), Stufenfenster, Gebiet und Zeitpunkt nach Annahme mit anrechenbarer Kampfleistung, je Entität einmal. Leichenfund, Fremdtötung und erzählter Tod zählen nie. Das Brett löst Jagdorte auf ein Gebiet auf; ein genannter Elternort hat Vorrang.
- **Kampfausgangslage (§13.4.6):**
  - `position` (nur `band`/`cover`) und `aware` gelten nur für Anwesende am aktuellen Ort.
  - Wahrnehmung ändert nie einen Aufenthaltsort. Die Momentaufnahme verfällt beim Ortswechsel.
  - Kein Hinterhalt ohne gebuchte Unaufmerksamkeit.

## 5. Gold und Handel

- **Eine Währung (ENT-417, §13.2.3):** Gold, mit abstraktem, nicht negativem, ganzzahligem Guthaben. Es gibt keine Stückelung, kein Wechselgeld und keine Umrechnung. Alte Werte sind wertgleich übertragen (1 bisheriges cp = 1 Gold), ohne Neubalance.
  - Andere Münzwörter werden nie still umgerechnet; unklare Geldfolgen bleiben offen.
- **Angebote:**
  - Standardwaren behalten Engineprofil und Enginepreis.
  - Kreative Waren und Dienste erfasst der Extractor einmal als konkretes Angebot mit stabiler Positionsidentität.
  - Ihre mechanischen Werte kommen aus den bestehenden Profilen, nie aus dem Preis.
- **Ein gemeinsamer Kaufpfad:** HUD-Auswahl und Freitext sind gleichwertig. Die Engine bucht Geld und Besitz atomar bei eindeutigem Kaufwillen, ausreichendem Guthaben und verfügbarer Ware. Es gibt keine stillen Teilkäufe und keine doppelte Zahlung.
  - Ein nicht darstellbares Gebot führt zu einem Gegenangebot, nie zu Rundung oder Buchung.
  - Eine Zustimmung zum billigeren Preis ist keine Zustimmung zum teureren.
- **Dienstleistungen:**
  - Gespeichert werden Identität, Preis, Zustimmung und Zahlung; die Erbringung ist eine gesonderte Weltfolge.
  - Bezahlte Führung ist keine Ankunft, Unterricht kein automatischer Skillgewinn.
  - Ein bestehender bezahlter Anspruch schützt gegen erneute Abbuchung.
  - Eine Lieferung erfüllt nur einen eindeutig zugeordneten Anspruch (K1-05). Passt sie gleich gut zu verschiedenen Ansprüchen desselben Anbieters, bleibt die Erfüllung offen; die Reihenfolge der Bestellungen entscheidet nicht. Gleiche Ansprüche (gleicher Anbieter, gleiche Leistung) sind eine Wahl, der älteste zuerst.
- **Gebühren und Zahlungen (§13.2.2 b):**
  - Institutionelle Gebühren verlangen nur gewählte Leistung, bekannten Preis und anwesendes Personal. Ein ausdrücklich genannter Empfänger bleibt bindend (ENT-413).
  - Zahlungen an eine Person brauchen eine eindeutige Bezeichnung im Spielerzitat.
- **Fremdes Eigentum:** Es geht nur durch eigene Handlung oder Zustimmung über, nie durch Erzählung allein. Siehe GPT-P34-01 im [Bericht Paket 5](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md).

## 6. JSON-Lines-Übernahme

- **Format (§13.7.1):** ein Objekt je Zeile, jede Zeile einzeln geparst und angewandt. Was mechanisch zusammengehört, steht in einer Zeile: Angebot mit Positionen, Questangebot mit Bedingungen, Geldübergabe mit Goldbetrag und Referenz.
- **Zeilentypen (§13.7.2):**

  | Bereich | Zeilen |
  |---|---|
  | Personen | `person`, `gone` |
  | Kreaturen | `creature`, `dead` |
  | Gegenstände | `object`, `object_moved` |
  | Orte | `place`, `dungeon` |
  | Reise | `halt` |
  | Kampfausgangslage | `position`, `aware`, `hostile`, `intent` |
  | Gedächtnis | `fact`, `learn`, `attitude`, `memory`, `thread` |
  | Sonstiges | `time`, `recover`, `party`, `overreach`, `feature` |
  | P-Eingänge | `offer`, `bid`, `coin.gift`, `coerce`, `quest.*`, `listing.gone` |

  Entfallen sind `arrive`, `enter`, `passage` außerhalb von Dungeons, `area`, `guild.branch` sowie Populations- und Bandfelder.
- **Übernahme (§13.7.3):**
  - P-Zeilen laufen durch die bestehenden P-Pfade; eine unauflösbare P-Referenz lässt die Buchung offen.
  - D-, V- und S-nahe Zeilen werden angenommen, wenn sie strukturell gültig sind. Bei Konflikt mit P-Struktur wird eingerastet: Dungeoninneres ohne Zugang zum Tor, Ort jenseits eines Halts zum Haltpunkt, fremde Ortsangabe zum aktuellen Ort.
  - Es gibt keine abhängigen Ablehnungen und keine sprachlichen Belegprüfungen für D, V und S.

## 7. Fehlertoleranz

- **Vollständiger Ausfall (§13.7.4):** Liefert die Extraktion keine einzige verwertbare Zeile, folgt **eine** Notfallwiederholung mit verkürztem Vertrag (`person`, `creature`, `object`, `place`, `halt`, `dead`; `extract.js` `EMERGENCY_TYPES`), bevor der nächste Zug geplant wird.
  - Angewandt wird nur bei derselben aktiven Nachricht, unverändertem `text_hash`, Status `pending`/`failed`, ohne späteren Zug und ohne blockierten Fold.
  - Nach Swipe, Edit oder Folgezug wird verworfen (Tests `arch4_failsoft`, Paket-5-Wächter für Swipe/Edit während der Notfallwiederholung).
- **Scheitert auch die Notfallwiederholung,** bleiben die Standardergebnisse und der Zug ist fortsetzbar. „Erneut übernehmen“ ist eine Nutzeraktion über denselben geschützten Pfad. Sie bucht einmal und würfelt nie.
- **Teilweise defekte Antworten:** Gute Zeilen gelten, defekte entfallen, die Übernahme ist als unvollständig markiert.
- **Integritätsfehler** von Eventlog oder Fold bleiben getrennt und stoppen autoritative Züge.
- **Hinweise (§13.7.5):** Ein Hinweis mit Swipe erscheint bei
  - Überreach;
  - Widerspruch zu einer gekoppelten Reise;
  - unvollständiger Übernahme;
  - offen gebliebener P-Buchung.

  Der Korrekturblock des nächsten Erzählers enthält nur P.

## 8. Kriterien für künftige Fehlerkorrekturen und Welterweiterungen

Die Kriterien sind aus §13.0, §13.2, §13.10, ENT-415/416 und der Abnahmepraxis der Pakete 1–5 abgeleitet; sie sind keine neue Entscheidung.

1. **Erst klassifizieren:**
   - Betrifft ein Fehler P, wird er streng korrigiert. Er bekommt einen Zieltest, der ohne die Korrektur rot und mit ihr grün ist, und eine Gegenprobe gegen Überkorrektur.
   - Betrifft er nur D, V oder S, gibt es keinen neuen Validator. Vorrang haben ein Satz im Extractorvertrag, Einrasten, ein Hinweis oder die Wiederherstellung im nächsten Zug.
2. **Keine Mikrogeografie:** Neue mechanische Ortsidentität gibt es nur in den Ausnahmen von §13.3.3. Gewöhnliche Szenendetails bleiben Narration.
3. **Keine zusätzlichen regelmäßigen Modellaufrufe.** Fehlertoleranz entsteht durch Übernahme und Wiederherstellung, nicht durch weitere Runden.
4. **Tests:**
   - Fachliche Schutztests bleiben.
   - Tests aufgegebener technischer Restriktionen werden nur einzeln begründet entfernt oder ersetzt.
   - Angepasste Mocks sind als ADAPTED MOCK gekennzeichnet; Originale bleiben unverändert.
5. **Replay:**
   - P-Abweichungen werden einzeln begründet.
   - D/V/S-Abweichungen werden kategorienweise begründet.
   - Historische Artefakte (aufgezeichneter Vorzustand, Aufzeichnung vor dem Gebietsmodell) werden mit Gegenprobe belegt, nicht als Produktverhalten angenommen.
6. **Welterweiterung:**
   - Atlas, Namensindex und größerer Inhaltsbestand kommen erst nach Architekturabnahme und gesonderter Entscheidung (ENT-416).
   - Vorher wird der Kontext gemessen (§13.3.4, Skalierung): geschützte Einträge wachsen mit dem Spiel, Katalog und Fold sind linear.
7. **Korrekturrunden:** höchstens zwei nach §13.10.4. Danach wird über Annahme oder Rücknahme entschieden, keine dritte stille Runde.

## 9. Auslegungen der Umsetzung zur Bestätigung

Die folgenden Punkte hat die Umsetzung innerhalb von §13 ausgelegt. Sie sind keine Nutzerentscheidungen und vor einer Kanonübernahme zu bestätigen oder zu ändern:

| Punkt | Umsetzung | Quelle |
|---|---|---|
| Pauschalzeiten | 15 Minuten in Siedlung/Gebiet, 60 anderswo, je Ankunft | §13.4.4 „Reisezeit je Kante“; Werte aus `engine_clock`; **vom Nutzer bestätigt (N8 A, ENT-424)** |
| Halt ohne Minutenangabe | halbe Pauschale des Weges; `minutes: 0` bucht nichts; erzählte Haltzeit höchstens die autorisierte Wegdauer, bei unbekanntem Ziel die Etappenobergrenze `travel_cap_min` (K1-04) | §13.4.4 „anteilige Reisezeit“ |
| Halt ohne Aufbruch, Position | `minutes: 0`: Er bleibt am Ausgangsort (K1-04, Satz im Extractorvertrag). Ein Halt ohne Minuten lässt ihn unterwegs. Historische Antworten kennen keine Minuten: Der Testadapter überträgt `arrived:false` als Halt ohne Minuten und erfindet keine (`tools/extract_adapter.mjs`) | §13.4.1, §13.4.4 |
| Erzählte Spannen eines Reisezuges | erste anonyme Spanne = Wegzeit; weitere brauchen eine eigene Tätigkeit; Tätigkeitsspannen stehen neben dem Weg | §13.4.4 |
| Umfang abhängiger Schritte einer bedingten Reise | alle P-Schritte am Ziel einschließlich persönlicher Zahlung und weiterem Weg; Schlaf und Rast warten auf offenen Kauf oder unbekannte Ankunft (K1-01, K1-02) | §13.4.2 letzter Punkt, §14 Nr. 2 |
| Grenze der nahen Suche | die Siedlung bzw. das Gebiet, in dem er steht, oder ausdrücklich deren Umland; Fund außerhalb rastet ein (K1-03). Ein ausdrücklich genanntes bekanntes Gebiet anderswo ist der Rahmen seines Weges, kein naher Suchbereich (K1-10) | §13.4.3 |
| Rückkehr einer Person | gemeldete Abwesenheit endet mit der erzählten Anwesenheit; wartende Partymitglieder, Tote und anderswo Kampfgebundene nur durch eigenen Schritt | §13.5, GPT-P2-06 |
| PEOPLE OF | 4 gewöhnliche Zeilen, geschützte ungedeckelt | §13.5 |
| `recentText` des Planners | 1.000 Zeichen | §13.6 (Vorschlag) |
| Alte Spielstände | laden ohne Migration; Legacy-Teile bleiben lesbar | §13.8, keine Save-Migration vor Beta |

## 10. Zielregeln der Mechanikrunde nach dem Naturtest (ENT-418–427)

Vom Nutzer am 10.12.2026 entschieden; Umsetzung auf dem Experimentbranch ab K14 `11d7ab1b`. Umgesetzt und technisch abgenommen bis `a989a370`; Belege und Restbefunde im [Umsetzungsbericht](AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md). Im Mechanik-Naturtest weiter korrigiert bis K17 `3eb7dc23` (§10.1); die natürliche Abnahme ist nicht bestanden. Diese Regeln ersetzen die markierten Teile von §4 für den Experimentstand; `02_DESIGN_KANON.md` bleibt unverändert.

- **Jagd – Familie (ENT-418, N1 B):** Ein allgemeiner Jagdauftrag zählt die Kreaturenfamilie aus den vorhandenen Mechanismen (Kopfnomen, `kind_words`, `namesKind`/`kindOf`; Körperbau nur als Zusatzhilfe). Familie, lokale Population, Einzeltier, Kampfprofil und Name bleiben getrennt. Wolf ≠ Wildhund ≠ Werwolf, Schlange ≠ Aal.
- **Jagd – Lebensphase (ENT-418, N2 A, T10 entfällt):** Es zählen ausgewachsene Tiere. Maßgeblich ist die Extractorangabe (`young`/`adult`, ohne Angabe adult); keine Prüfung über Namen.
- **Jagd – Stufe (ENT-419, N3 B):** Bei allgemeinen Aufträgen zählen auch stärkere Tiere oberhalb des Fensters, schwächere nicht. Besondere Aufträge behalten konkrete Bedingungen.
- **Jagd – Gebiet (ENT-420, N4 B):** Allgemeine Säuberung im ganzen vorgesehenen Umland bzw. Wildgebiet; besondere Aufträge am bezeichneten Ziel. Jagdziele sind auffindbar und im Planerkatalog; genannte andere Landschaften und Elternorte bleiben.
- **Jagd – unverändert geschützt:** Engine-Kampftod bzw. erlaubte Vertreibung, eigene Beteiligung, nach Annahme, je Entität einmal, einmalige Auszahlung; Leiche, Fremdtötung, erzählter Tod zählen nie. Zählgründe sind für Spieler und Erzähler sichtbar (T7).
- **Kampfeinstieg (ENT-421, N5 B):** Eine ausdrücklich gewählte zulässige Annäherung wird ausgeführt, ein danach unerreichbarer Angriff nicht gebucht und mit tatsächlichem Abstand gemeldet. Annäherung vor Kampfbeginn auch im HUD. Ein-Band-Regel, Sprint, Aktionsbudget, Initiative, Wahrnehmung und Gegnerreaktion bleiben.
- **Gebrauch (ENT-422, N6 A):** Benutzen ohne Besitzwechsel; fremde Verbrauchsgüter nicht ohne Berechtigung verbrauchen; Werkzeuge werden nicht verbraucht (T8).
- **Reise (ENT-423, N7 A):** Beim autorisierten GO zu einem neuen Ziel legt die Engine den gewöhnlichen Ort an und bucht Standardankunft und Zeit; ein gemeldeter Halt unterbricht. Das ersetzt für Wege die Abhängigkeit von der Ortszeile in §4 „Lokale Bewegung“. Geschützte Zugänge und Questobjekte entstehen dadurch nie.
- **Reisezeit (ENT-424, N8 A):** 15/60 und feste Routenzeiten bleiben; verschiedene Gebiete sind nie lokal (T4); Halt-Zeiten nach K1-04 (T5).
- **Geld (ENT-425, N9 B):** Strukturierte Bestätigung nur bei tatsächlich offener Zustimmung, mit erneuter Prüfung bei Bestätigung und ohne Doppelbuchung; ENT-417 unverändert.
- **Test (ENT-426, N10 B):** HUD-Proben über die tatsächliche Oberfläche; künftige Testspieler können HUD und Freitext wählen.
- **Auslegungen der Umsetzung** (zur Bestätigung, Bericht §2):
  - **[Auslegung] N5 B nach Wahrnehmung:**
    - an ein unaufmerksames Ziel die verdeckte Annäherung als Hinterhalt;
    - an ein aufmerksames, bedrohliches Tier der Kampfbeginn mit dem Schritt als Zug;
    - sonst außer Reichweite ein Szenenschritt.
  - **[Auslegung] N5 B im Kampf:** Der Schritt ist sein Zug.
  - **[Auslegung] N5 B, Reichweite:** Die Regel deckt die Reichweite eines Einzelziels. Ein Flächenangriff ohne Ziel ENGAGED nach dem Schritt bleibt abgelehnt.
  - **[Auslegung] T3:** Seine eigenen Annäherungsworte bei einem Einzelangriff außer Reichweite sind der Schritt. Nicht bei einer bekannten Fähigkeit dieses Namens, nicht bei Worten der Kreatur.
  - **[Auslegung] N7 A:** Der neue Ort liegt im Gebiet des Startorts, aus einer Siedlung über die Zugkappung hinaus im Umland. Ein Innenraum des Standorts bleibt der Standort.
  - **[Auslegung] N9 B:** drei Kartenwege, Kauf, Verkauf und Übergabe (nur bei fehlendem Betrag); bestätigt nur durch `#pay <id>`.

### 10.1 Ergänzungen aus dem Mechanik-Naturtest (10.12.2026)

Umgesetzt auf dem Experimentbranch bis K17 `3eb7dc23` ([Abschlussbericht](AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md), [Änderungsindex](AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md)). Keine neue fachliche Entscheidung; was eine Auslegung aus §10 ändert, ist markiert.

- **[Auslegung] N5 B, Flächenangriff (MECH-02, X-01):** Die Annäherung nach N5 B gilt auch für Flächenangriffe (Cleave, Arcane Burst). Ein erklärter Schritt wird ausgeführt; ein danach unerreichbarer Flächenangriff wird nicht gebucht und mit dem Abstand gemeldet. Ersetzt „Ein Flächenangriff ohne Ziel ENGAGED nach dem Schritt bleibt abgelehnt“.
- **[Auslegung] T3, Technikwort (MECH-03, X-08):** Ein Wort, das genau die Fertigkeit des Angriffs nennt (etwa „charge“), ist diese Fertigkeit und ihre Annäherung zugleich; ihre Reichweite zählt ihr Extra-Band. Ersetzt die Ausnahme „nicht bei einer bekannten Fähigkeit dieses Namens“. Die Wortliste bleibt unverändert.
- **[Auslegung] N7 A, Weg aus der Siedlung (MECH-04, X-04):** Ein neuer Ort auf einem Weg aus der Siedlung hinaus liegt auch ohne `go.frame` im Umland.
- **[Auslegung] Jagd, Zählregel (MECH-01, X-03):** Eine Weltjagd nennt ihre unterstützte Zählregel (Art, Gebiet) als Bedingung in Brett, Annahme und HUD. Ein Aushang, dessen Typ die Engine nicht durchsetzt, ist nur eine Fundmeldung. Besondere Aufträge mit Einzeltier oder Ort als Bedingung (ENT-419/420) setzt die Engine nicht durch; die Bretttexte versprechen sie deshalb nicht mehr.
- **Geld ohne erzählten Betrag (MECH-05, X-02):** Gutgeschriebene Münzen sind keine zweite Übergabe und keine Karte; Geld ohne Betrag bleibt ungebucht.
- **Weitere Korrekturen** an Weltübernahme, Handel, Preisen, Orten, Party und HUD-Bindung ändern keine Regel aus §10. Der eingefrorene Finanzleser (N9 B) ist unverändert.
- **Zur Nutzerentscheidung:** Zusage zur Gildengebühr (HANDEL-10, eine Gebührenkarte wäre eine strukturierte Bestätigung nach N9 B), eine Regel „dieselbe Ware“ für den Preiswächter (HANDEL-11), Suchgebiet der Bergungsverträge (QUEST-15), verständliche Meldung bei Bindungsfehlern (UI-29).

## 11. Nutzerentscheidungen D1–D7 (Nutzertest, 11.12.2026)

**Entwurf für den Experimentstand, keine Kanonänderung.** Der Nutzer hat D1–D7 im Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“ entschieden (ENT-428–434). Umgesetzt auf dem Experimentbranch ab K18 `be606453` (Produktstand K17 `3eb7dc23`); empfohlener Endstand des Experiments ist N8 `b7dc9559` ([Nutzerentscheidungen D1–D7](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md), [Abschlussbericht](AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md), [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md)). Die Regeln ersetzen die genannten Teile von §1–§10.1 nur für den Experimentstand. `02_DESIGN_KANON.md` bleibt unverändert, A0 `851f6278` bleibt der reguläre Stand, es gibt keine Produktübernahme. Die Kanonbereinigung nach ENT-415 bleibt ausgesetzt.

- **Gildenregistrierung (ENT-428, D1 C):** Eine eindeutige Zustimmung zur kanonischen Gildengebühr meldet direkt an, sobald die Gebühr im Spiel genannt wurde; sie wird dem Spieler nie als Wissen unterstellt. Bei unklarer Zustimmung (Frage, Zweifel, Bedingung, Aufschub, Anmeldung ohne Zahlung) öffnet sich die Registrierungskarte; eine abweichende Gebühr in der Erzählung ergibt das Kanonangebot zum Kanonpreis. Mitgliedschaft, einmalige Gebühr, Guthaben und Plakette bleiben geschützt.
  - *Ändert:* in §10 die [Auslegung] N9 B „drei Kartenwege … bestätigt nur durch `#pay <id>`“. Die Registrierungskarte ist ein weiterer Kartenweg; bei offener Registrierungskarte bestätigen auch seine eigenen Zahlworte (REG-01). Erledigt HANDEL-10 aus §10.1.
- **Händlerpreise (ENT-429, D2 B):** Händler dürfen Angebot und Preis ändern; ein neues Angebot ersetzt das alte. Geschützt ist nur der Preis einer konkreten, schon angenommenen Kaufentscheidung: keine ungefragte höhere Abbuchung, ein abweichendes Angebot ist eine neue Entscheidung des Spielers.
  - *Ersetzt:* keinen Wortlaut dieses Entwurfs, aber für den Experimentstand S13-B „Angebot je Begegnung verbindlich“ (ENT-376, „PRICE STANDS“), den S13-Teil von ENT-383 und die Wortähnlichkeitsreparaturen PRICE-01/02. HANDEL-11 aus §10.1 ist gegenstandslos. In §5 bleiben „Eine Zustimmung zum billigeren Preis ist keine Zustimmung zum teureren“ und „Standardwaren behalten Engineprofil und Enginepreis“ (Listenpreis, zur Nutzerentscheidung HANDEL-14).
- **Allgemeiner Handel (ENT-430, D3 B):** Bei natürlichen Handelsgesprächen vertraut die Engine Planer und Extraktor stärker: Eindeutige Geschäfte werden direkt gebucht, mehrdeutige über die vorhandenen Karten. Geldbewegung, Mengen, Besitz, Guthaben, verfügbare Ware, autorisierte Zustimmung und Doppelbuchungsschutz bleiben bei der Engine; es gibt keine neue Handelsarchitektur.
  - *Ändert:* §10 (ENT-425) und §10.1 „Der eingefrorene Finanzleser (N9 B) ist unverändert“. Der Leser wurde für D1/D3 einmal geöffnet und ist seitdem auf neuem Stand wieder eingefroren: Ein gemeldeter Preis bindet, wenn seine eigenen Worte ihn nennen (`reportedPrice`); eine klare Zahlung mit eigenem Zahlwort ist Zustimmung (`plainPay`); dazu `feeConsent` (D1). Ergänzt §5 „Ein gemeinsamer Kaufpfad“: Eine klare Zahlung genau in Höhe offener Zeilen kauft diese Zeilen, mehrere Verkäufe an denselben Käufer sind eine Partie, das Nehmen angebotener Ware ergibt die Kaufkarte. Nicht in D3: Anzahlungen (HANDEL-15); bedingte Formulierungen bleiben offen (HANDEL-12).
- **Bergungsaufträge (ENT-431, D4 C mit Nutzerpräzisierung):** Bei gewöhnlichen Bergungsaufträgen zählt der Gegenstand, nicht der Ort: Ein genannter Fund- oder Suchort ist ein erzählerischer Hinweis, und ein glaubwürdiger, vom Extraktor gemeldeter Fund anderswo erfüllt den Auftrag. Eine bloße Erwähnung ist kein Fund; der Gegenstand bleibt eindeutig, ohne Kopie, ohne doppelte Abgabe oder Auszahlung. Echte Hindernisse (geschlossene Behälter, Zugänge, verlangte Suchproben) und die Voraussetzungen anderer Questtypen bleiben; es gibt keine Mikrogeografie und kein Nähesystem.
  - *Ersetzt:* für gewöhnliche Bergung die Suchgebietsprüfung der Story-Funde und das Pflicht-REACH des vermuteten Fundorts. ENT-119 (erweiterbares Suchgebiet) gilt dort nicht mehr und bleibt Zielrichtung für Aufträge mit echter Ortspflicht. Die eigene Engine-Suche bleibt an das Gebiet gebunden. Erledigt QUEST-15 aus §10.1.
  - **[Auslegung] Bindeweg `held`:** Ein Story-Gegenstand mit dem Namen des Auftragsgegenstands, der in seine Hände kommt, bindet an den Auftrag (nie gekauft, nie Schein, nie doppelt). Das weicht für gewöhnliche Bergungsaufträge von §1 Grenzregel 3 („Ähnlichkeit, Typ oder Name erfüllen nichts“) ab.
  - **[Auslegung] Fund im eigenen Zugriff (N2-06):** Sein eigener TAKE eines Dings, in dem die Antwort den Gegenstand zeigt (etwa eines Bündels), zählt als Zugriff. Ergänzt §3 (K1-06).
- **Weltidentitäten (ENT-432, D5 B):** Etablierte Personen, Orte und Gegenstände werden bei tatsächlichem Bedarf über vorhandene IDs, Namen und Kontext wiederverwendet; gelegentliche harmlose Dubletten und erzählerische Ungenauigkeiten sind hinnehmbar. Es gibt keine neue Identitätsarchitektur und keine vorsorglichen Ablehnungsregeln; geändert wird nur, was Spielprobleme, falsche mechanische Folgen oder wiederkehrende Blockaden erzeugt.
  - *Ersetzt:* keine Regel aus §3; bestätigt §8 Nr. 1. Entfallen ist die vorsorgliche Ablehnung bei der Rückkehr zu zurückgelassenen Tieren (Patch 5).
  - **[Auslegung] Rückkehr zu zurückgelassenen Tieren (BACK-01):** Zeigt die Erzählung weniger Tiere, als dort zurückblieben, sind es welche von ihnen (so verletzt wie sie waren, zuerst eine ganze Gruppe dieser Größe). Das legt §1 Grenzregel 4 für diesen Fall durch eine feste Regel statt einer Rückfrage aus.
- **HUD und Freitext (ENT-433, D6 C):** Bei einem tatsächlichen Widerspruch zwischen HUD-Auswahl und getipptem Text entscheidet die Engine nicht selbst. Die Rückmeldung nennt die Auswahl, den Widerspruch und einen einfachen Korrekturweg; interne Meldungen allein reichen nicht. Rollenspieltext neben HUD-Aktionen bleibt erlaubt, und Planerrauschen (leere Zusatzfelder, offener Kapitulationsadressat, leerer Plan mit vollständiger Bindung) blockiert nicht.
  - *Ersetzt:* die strenge HUD-Bindung, nach der jedes Zusatzfeld, ein abweichender Kapitulationsadressat oder ein leerer Plan mit Bindung zur Ablehnung mit internem Text führte (§10.1, „Weitere Korrekturen … HUD-Bindung“). Erledigt UI-29 aus §10.1.
- **Abnahmestufen (ENT-434, D7 B):** Die Eignung für einen persönlichen Entwicklungsspieltest wird getrennt von der abschließenden Produkt- bzw. späteren Beta-Abnahme bewertet. Für den Entwicklungsspieltest gelten vorläufig acht Kriterien, darunter ≥ 85 % unmittelbar erfolgreiche legitime Handlungen, eine gemessene Wiederherstellungsquote ohne starre Grenze, je Klasse eine freie Langkampagne auf demselben Stand, keine produktbedingten Abbrüche, keine relevanten geschützten Fehlbuchungen und bestandene Speicher- und Revisionsprüfungen; die 85 % allein genügen nicht. Die Zielwerte nach §13.10.2 bleiben langfristige Qualitätsziele.
  - *Ändert:* §13.10.2 ist nicht mehr Voraussetzung jeder Spieltestfreigabe (Kopf dieses Entwurfs, „natürliche Abnahme nach §13.10.2“). Die Kanonbereinigung nach ENT-415 bleibt ausgesetzt. Ergebnis auf N8 laut Abschlussbericht: für einen persönlichen Entwicklungsspieltest geeignet, mit bekannten Fehlern; §13.10.2 nicht erreicht. Das ist eine Einschätzung, keine Freigabe.
- **Unverändert:** ENT-360, ENT-417, ENT-418–424 (darunter N7, ENT-423, und die Reisezeiten 15/60), ENT-426, T10, Fold- und Speicherregeln, Kampf- und Reiseregeln und die mechanische Spielerhoheit.
- **Zur Nutzerentscheidung:** bedingte Formulierungen im Handel und damit eine Änderung des eingefrorenen Finanzlesers (HANDEL-12), Übergabe am Schalter mit den Varianten A/B/C (QUEST-16), gekaufte Bergungsgegenstände (QUEST-17), Kampfbalance auf niedrigen Stufen (KAMPF-21), Schleichen und Überfall (KAMPF-22), Stückwaren (HANDEL-13), Listenpreis gewöhnlicher F-Ausrüstung (HANDEL-14), Anzahlungen (HANDEL-15), HUD-Grundregeln (UI-30).
- **Bekannte Produktfehler auf N8** ändern keine Regel dieses Abschnitts: RETURN-01 (WELT-31), Bindung eines aufgehobenen Auftragsgegenstands (QUEST-18), WAGE-01 und OFFER-PAID (HANDEL-16), Kartenverfall (HANDEL-17), Kampfbeginn und Kampfmeldungen (KAMPF-23), Ortsdrift (WELT-32), Erzählerausgabe an der Längengrenze (TECH-26).

