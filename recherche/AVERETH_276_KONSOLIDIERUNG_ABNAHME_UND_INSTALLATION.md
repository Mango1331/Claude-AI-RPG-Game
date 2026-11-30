# Avereth .276 – Konsolidierung des UI-Gesamtumbaus: Abnahme und Installation

**Stand:** 30.11.2026 · **Build:** `4.3.0-c.6.6.276` · **Auftrag:** die acht R2-Befunde B1–B8 und die R3-Befunde C1 und C4 des [unabhängigen Gegenreviews von .275](AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) beheben, ohne neues Redesign: ein stabiler, angenehm spielbarer Stand für den nächsten persönlichen Test.

| Referenz | Commit |
|---|---|
| Ausgangsstand (Branch-Kopf, Produkt .275 = `d853050e`) | [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) |
| Paket A: Tastatur und Doppelklick (B5, B6, B7) | [71b2844c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/71b2844c) |
| Paket B: Zugkarte (B3, C1, B4) | [2eb3e5e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2eb3e5e7) |
| Paket C: Engine-Randregeln (B1, B2, C4, B8) | [67d1df02](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/67d1df02) |
| Hostprüfungen `fix276` und `campaign276` | [7aec70ef](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7aec70ef) |
| Build .276 (Version, Vertragsrevision) | [9ae9f423](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9ae9f4237f261d83475d904c28d0c20bd660cdf3) |
| **Nachtrag zu Paket A aus der Hostabnahme – abgenommener Produktstand .276** | **[d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443)** |
| Branch-Kopf: Hostprüfung `party217` folgt der beauftragten Rückfrage beim Auflösen (nur Werkzeug, Produkt = d2a4ba58) | [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) |

Umfang gegenüber 588de253: Produkt 17 Dateien, Tests 4 Dateien, Werkzeuge 5 Dateien ([Diff](abnahme_276/diff_275_276.diff)). Der Nachtrag d2a4ba58 entstand in der Hostabnahme von 9ae9f423 (§4.2): Der Klickschutz hatte im Smoke `party217` einen bewussten Klick auf eine aufklappende Zeile verworfen; er ist danach enger gefasst.

## 0. Ergebnis in Kürze

- Die acht R2-Befunde B1–B8 und die R3-Befunde C1 und C4 des Gegenreviews sind behoben, jeder mit einer Prüfung, die auf .275 rot und auf .276 grün ist (§2, §3).
- Node-Suite 3829/3829 auf dem Produktstand d2a4ba58 (3806 bisherige und 23 neue Tests).
- Gezielte Hostabnahme auf SillyTavern 1.19.1: alle 13 gewählten Modi und der Revisions-Smoke bestanden. Ausnahmen: die fünf seit .267 veralteten npc169/npc172-Prüfungen in `standard`; je ein Abbruch des Prüfwerkzeugs in `standard` und im Revisions-Smoke, beide in der Wiederholung bestanden; `party217`, dessen Smoke noch das sofortige Auflösen der Party erwartete – an die beauftragte Rückfrage angepasst, danach 67/67 (§4.2).
- Eine auf .276 neu begonnene Mock-Kampagne startet, speichert, lädt nach dem Neuladen der Seite, läuft weiter und übersteht Swipe und Rückswipe (§4.4).
- Neue verbindliche Entscheidung des Nutzers: Spielstände vor der Beta (§1).

**Empfehlung: GO für den nächsten persönlichen Spieltest mit .276 in einer neuen Kampagne**, mit den Beobachtungspunkten aus §6. Begründung in §8.

## 1. Neue verbindliche Entscheidung: Spielstände vor der Beta

Seit 30.11.2026 gilt bis zu einer gegenteiligen Entscheidung des Nutzers:

- Neue Kampagnen müssen auf dem jeweils aktuellen Build zuverlässig starten und sich spielen, speichern, laden und fortsetzen lassen. Eventlog, Zustandsintegrität, Speichern und Neuladen, Edit, Swipe und Regenerate müssen innerhalb desselben Builds funktionieren.
- Spielstände älterer Builds müssen von neueren Builds weder geladen noch fortgesetzt werden können. Spielstände neuerer Builds müssen auf älteren Builds nicht funktionieren. Eine Migrationspflicht besteht nicht.
- Umfassende historische Kampagnenvergleiche sind kein Bestandteil regulärer Abnahmen. Die neue Architektur wird nicht allein für historische Spielstände angepasst.
- Historische Originale, Testbelege und archivierte Produktstände bleiben erhalten. Einzelne historische Fälle dürfen weiter mechanische Probleme reproduzieren, ohne dass daraus eine Kompatibilitätspflicht entsteht.
- Bestehende sinnvolle Mechanik-Regressionstests bleiben erhalten. Die Regel erlaubt nicht, tatsächliche Produktfehler durch abgeschwächte Tests zu verdecken.
- Eine spätere Beta-Veröffentlichung und deren Kompatibilitätsstrategie entscheidet der Nutzer gesondert.

Verankert in [01 Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026), [Kanon §0](../02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung) und im [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md). Für diese Abnahme heißt das: Geprüft ist eine auf .276 neu begonnene Mock-Kampagne mit Speichern, Neuladen, Fortsetzung und Revision (§4.4). Die 157 historischen Kampagnenvergleiche, die 430 Planpunkte der Soll-Ist-Matrix und die großen Replay-Korpora wurden wie beauftragt nicht wiederholt.

## 2. Korrekturen je Befund

Rot/Grün heißt: Die neue Prüfung schlägt auf dem Ausgangsstand .275 an ihrer Verhaltenszusicherung fehl und besteht auf .276. Node-Proben laufen im Produkt von 588de253 bzw. d2a4ba58; Hostproben in isolierten SillyTavern-1.19.1-Sandboxen mit Mockprovider, für .275 mit denselben Prüfwerkzeugen auf dem unveränderten Produkt.

### Paket A – unbeabsichtigte Bedienaktionen

**B5 – Tastatur.** Ein gemeinsamer Schutz für den ganzen Aktionsbereich (`src/ui/view/guard.js`): Pfeiltasten, Pos1/Ende, Bild auf/ab, Enter und Leertaste, die auf einem Bedienelement des Aktionsbereichs gedrückt werden (Tab-Zeile, Auswahllisten, Knöpfe, Panels, die Kampfsteuerung in der Kampfnachricht), gehen nicht weiter an SillyTavern. Damit lösen sie kein Swipe (Pfeile), kein Regenerate (Strg+Enter) und kein Continue (Alt+Enter) mehr aus. Escape bleibt beim Aktionsbereich (schließt ein offenes Panel, sonst stoppt SillyTavern eine laufende Erzählung wie bisher). Außerhalb des Aktionsbereichs bleibt die Tastatur von SillyTavern unverändert.
- Hostcheck korrigiert: `hub272_openReadCloseNoCall` beobachtet nach der Pfeiltaste drei Sekunden lang, ob eine Erzählung startet, und zählt erst dann. Auf .275 ist er jetzt rot (vorher meldete er trotz des eigenen Swipes „kein Aufruf“).
- Nachweis `fix276`: Pfeiltasten auf der Tab-Zeile (auch nach einem Mausklick auf einen Tab), in einer Auswahlliste und auf einem Panelknopf sowie Strg+Enter und Alt+Enter auf einem Tab: drei Sekunden lang kein Generierungsstart, kein Modellaufruf, Swipe-Zähler und letzte Antwort unverändert, kein Dialog von SillyTavern. Auf .275 rot: alle sechs Tastenfälle starteten eine Generierung bzw. (Strg+Enter) SillyTaverns Rückfrage zum Neugenerieren; der Pfeil auf einem Tab erreichte SillyTavern.

**B6 – Doppelklick auf eine Rückfrage.** Derselbe Schutz: Der zweite Klick eines Doppelklicks und ein schneller zweiter Klick an fast derselben Stelle (innerhalb von 600 ms und 12 px, auch wenn das System keinen Doppelklick meldet) wirken nur auf das Element, das der erste Klick getroffen hat. Was in der Zwischenzeit unter dem Zeiger erschienen ist – die Bestätigungszeile „Ja, aufgeben“, „Ja, fallen lassen“, „Ja, später“, „Ja, zahlen“, „Ja, entlassen“ –, nimmt diesen Klick nicht an; die Statuszeile sagt „Doppelklick: Der zweite Klick wurde nicht ausgeführt.“ Eine bewusste Bestätigung (ein weiterer Klick, oder Tastatur) wirkt wie bisher. Wiederholte Klicks auf dasselbe Element zählen weiter (z. B. „+“ bei Attributpunkten). Ein Aufklapper oder ein Tab, der unter den zweiten Klick gerückt ist, öffnet sich (das zeigt nur etwas an und bucht nichts; Nachtrag d2a4ba58). Gewöhnliche Aktionen bekommen keine neuen Dialoge.
- Nachweis `fix276`: Doppelklick auf „Aufgeben…“, auf „Fallen lassen“ eines Auftragsstücks und auf „Später“ der Klassenwahl öffnet nur die Rückfrage; kein Senden, kein Entwurf. Ein bewusster langsamer Klick auf „Ja, aufgeben“ gibt den Auftrag auf (erzählter Zug). Ein Doppelklick auf „+“ zählt zwei Punkte. Auf .275 rot: Der Doppelklick auf „Aufgeben…“ gab den Auftrag auf (erzählter Zug), der auf „Fallen lassen“ legte das Auftragsstück ab. „Später“ war bei 1180 px auch auf .275 nicht reproduzierbar (wie im Gegenreview).

**B7 – Doppelklick auf einen Tab; Entlassen und Auflösen.** Derselbe Schutz deckt die Panel-Navigation: Öffnet der erste Klick ein Panel und verschiebt dadurch die Tab-Zeile, löst der zweite Klick keine Aktion im Panel aus (kein Senden, kein Entwurf, keine Bestätigung; ein Aufklapper darf sich öffnen). Ein Doppelklick auf einen Tab öffnet ihn einmal. Gestaltung und Layout bleiben unverändert. „Entfernen · …“ (einen Begleiter entlassen) und „Party auflösen“ fragen jetzt in derselben Zeile nach („… wirklich aus der Party entlassen? Ob sie wieder mitkommt, entscheidet sie selbst.“), wie schon das Bezahlen einer Forderung.
- Nachweis `fix276`: Doppelklick auf jeden sichtbaren Tab in vier Ständen (Party mit Begleitern, Handel, Stadt, Kampf): jeweils genau dieses Panel offen, kein Entwurf, kein Senden. Entfernen und Auflösen fragen nach; ein Doppelklick auf „Entfernen“ öffnet nur die Frage; die bewusste Bestätigung entlässt den Begleiter (Systemaktion ohne Modellaufruf). Auf .275 rot: Der Doppelklick auf „Wege & Ziele“ hinterließ einen Reiseentwurf, der danach in jedem Panel stand; Entfernen und Auflösen hatten keine Rückfrage. Im Kampfstand ist „Wege & Ziele“ gesperrt; dort blieb der Doppelklick auch auf .275 ohne Folge.

### Paket B – Zugkarte „Was hat sich geändert?“

**B3 – Ablehnungen.** Ein Schritt des geplanten Zugs, der abgelehnt, unklar oder offen blieb, steht auf der Karte in verständlichem Deutsch, z. B. „Auftrag nicht abgegeben: „…“ – nicht in einer Gildenhalle“, „Kauf nicht erfolgt: „…“ – Preis noch nicht vereinbart“, „Weg nicht genommen“, „Zahlung nicht erfolgt“. Die Gründe kommen aus einer festen deutschen Tabelle; was nicht darin steht, bleibt ungenannt (die Worte des Handlers können technisch sein oder Verborgenes nennen). Eine abgelehnte erzählte Ankunft wird gemeldet, auch ohne eigene Reise („Nicht angekommen: bleibt in …“). Eine solche Ablehnung erzeugt auch dann eine Karte, wenn sich sonst nichts geändert hat. Die tote Zeile „Zahlung nicht gebucht“ (fragte Meldungstypen ab, die V4 nicht kennt) ist entfernt.
- Nachweis Node (`tests/ui/r276_turncard.test.js`): User20 51→52 (Abgabe außerhalb der Halle, kein Brett: vorher keine Karte), `s08_handel` 47→48 (bereits abgeschlossen), `s01_stadt` 73→74 (erzählte Ankunft im Zimmer abgelehnt), `s07_kampf` 61→62 (Weg hinab versiegelt); über alle archivierten Zugpaare der Fixtures bleibt kein abgelehnter Schritt und keine abgelehnte Ankunft ohne Hinweis, und kein roher Ablehnungsgrund erscheint. Alle rot auf .275.

**C1 – keine voreiligen oder falschen Zeilen.**
- (a) Solange die Antwort strömt oder ihr Weltabgleich läuft oder fehlschlug, schließt die Karte nichts aus einer noch fehlenden Buchung: kein „Reise unterbrochen“ während des Abgleichs. Nachweis Node (Stände „ohne Record“, „Platzhalter“, „Abgleich läuft“, „angewandt“) und Host (`fix276`: Karte während des Abgleichs „Weltabgleich läuft“, danach „Ort: …“). Auf .275 rot: Während des Abgleichs stand „Reise unterbrochen: Adventurers' Guild hall, Ashbridge nicht erreicht“.
- (b) Ein Schritt, der auf die Ankunft warten musste, heißt „erst nach der Ankunft möglich“, nach bestätigter Ankunft mit „; jetzt erneut senden“ (statt „die Ankunft steht noch aus“ neben dem erreichten Ort).
- (c) Eine Ankunft innerhalb des Ziels (die Halle der Stadt, ein Teil des Dungeons) gilt als erreicht.
- (d) Nach Edit und neuer Antwort zählt eine Spielernachricht des alten Zweigs nicht mehr als Zug dazwischen: Die neue Antwort bekommt ihre Karte.
- (b)–(d) Nachweis Node, rot auf .275. Die Geheimhaltung der Fallen (GPR1) bleibt: Ein späterer Weg derselben Nachricht wird gleich erzählt, ob er abgelehnt, unklar, durch einen unbestätigten Halt zurückgehalten oder nicht erreicht wurde; die bestehenden Gleichheitstests (gescheitert = gelungen = keine Falle) sind grün.

**B4 – Sichtbarkeit.** Stand der Chat am Ende, bleibt er nach dem Einfügen oder Ändern der neuesten Karte am Ende (erzählter Zug, Systemaktion, später abgeschlossener Weltabgleich). Wer hochgescrollt hat, behält seine Leseposition; das gilt auch, wenn er im selben Augenblick scrollt, in dem die Karte neu gezeichnet wird.
- Nachweis Host `fix276`: neueste Karte nach einer erzählten Reise und nach einer Rast vollständig sichtbar; beim Hochscrollen während des Weltabgleichs bleibt dieselbe Nachricht an ihrer Stelle. Auf .275 rot: von der neuesten Karte waren nach der Reise und nach der Rast 0 px sichtbar.

### Paket C – Engine und Spielmechanik

**B1 – ausgewichene Falle.** Eine Falle, der Alaric auf dem Weg ausgewichen ist, wird genau einmal gebucht, sobald der bekannte Weg vom Aufbruchsort zur bestätigten Ankunft ihren Raum hinter dem Start enthält – unabhängig davon, welcher Knoten einer Etappe die Ankunft ist (die Stadt statt der Halle, ein Ort der Stadt, die Straße, eine Ankunft für mehrere Etappen, ein Ort innerhalb des Ziels). Die bisherige Regel über den autorisierten Pfad bleibt zusätzlich bestehen. Wächter unverändert: keine Buchung ohne bestätigten Durchgang, keine auf einem nicht genommenen Weg, kein zweiter Wurf und keine zweite Buchung, nichts hinter einem mechanischen Halt, keine Fortsetzung über einen verbindlichen Halt, keine Abgabe oder Zahlung ohne erfüllte Bedingung. Kein Umbau der Reise- oder Extraktorarchitektur (`src/v4/world.js`, neun Zeilen).
- Nachweis Node (`tests/ui/r276_engine.test.js`, die Proben des Gegenreviews als feste Tests): Halle, Stadt, nur Stadt, Tor, Teil 1, ein Ort der Stadt, die Straße, „zum Tor + zur Halle + Abgabe“ mit einer Ankunft: je genau eine Probe im Record, Falle entdeckt, Abgabe wie bisher. Rot auf .275 (Stadt und Zwei-Etappen-Plan buchen dort nicht). Wächtertest (Ende vor dem Fallenraum, keine Ankunft, ein Wurf): grün auf beiden Ständen.

**B2 – Aufheben neben Personen.** Die gemeinsame Zugriffsprüfung (`takeBlocked`, für Anzeige und Ausführung) hält jetzt auch zurück, was Alaric nicht selbst abgelegt hat, sobald eine lebende Person hier ist, die nicht zu seiner Party gehört: kein „Aufheben“, Grund „Jemand ist hier: im eigenen Text nehmen oder erfragen“, `#take` abgelehnt ohne Bewegung. Sofort aufhebbar bleiben freie Dinge an leeren Orten oder neben eigenen Begleitern und eigene zuvor abgelegte Dinge (ohne Gegner in der Nähe). Keine neue Besitzdatenbank, keine Diebstahlmechanik.
- Nachweis Node: die Aalreuse neben dem Reusenarbeiter (`s01_stadt` 98) rot auf .275; Schwert im leeren Katakombenraum, Kladde neben dem Begleiter Ossen und ein selbst abgelegtes Messer neben einer Person: weiterhin sofort (grün auf beiden). Host `fix276`: kein Knopf, Grund sichtbar. Auf .275 rot: „Aufheben“ wurde angeboten.

**C4 – Verwaltung neben Gegnern.** Dieselbe Gegnerprüfung (`adminBlocked`) gilt für alle F2-Verwaltungsaktionen: Mit einer unmittelbaren Bedrohung in der Szene (feindliche Kreatur, Bedrohung, bevorstehender Angriff) laufen Ausrüsten, Ablegen, Aufheben, Fallenlassen, Heilen und Essen nicht als stille Systembuchung. Der Befehl wird abgelehnt („Not with foes at hand …“), das Inventar zeigt den Grund und keine Sofortknöpfe, Heilmittel und Nahrung gehen als Spielzug („Benutzen…“); Kampfsteuerung und Freitext bleiben. Ohne Gegner bleibt die Verwaltung eine schnelle Systemaktion ohne Modellaufruf. Rast behält ihre Zeit- und PULSE-Regeln.
- Nachweis Node: `#drop`, `#equip`, `#unequip` mit einem Gegner in der Nähe (`s01_stadt` 35): nichts bewegt, nichts umgerüstet (rot auf .275); ohne Gegner Sofortaktionen angeboten, `#rest` unberührt (grün auf beiden). Host `fix276`: Hinweis im Inventar, keine Sofortknöpfe. Auf .275 rot: Sofortknöpfe angeboten, kein Hinweis.

**B8 – „Bis zum Abend“.** Die Lerndauer „Bis zum Abend“ steht nur noch zur Wahl, solange 18:00 des laufenden Tages bevorsteht, und nennt Ziel und Dauer („Bis zum Abend – 18:00, 4 h 55 min“). Ab 18:00 bleiben 1, 2 und 4 Stunden. Beim Senden prüft die Engine erneut: Eine getippte Endzeit, die heute schon vorbei ist, wird abgelehnt („Bis zum Abend geht nur vor 18:00 Uhr; eine Dauer wählen.“). Lernfortschritt, Tageskappen und PULSE sind unverändert.
- Nachweis Node: Angebot um 13:05, 05:00, 18:00, 18:15, 19:15, 21:30, 23:59; die Sendeprüfung um 18:00, 18:45 und 21:30 (rot auf .275, wo sie bis zum nächsten Abend buchte). Host `fix276`: Auswahl um 21:30 ohne, um 13:05 mit Ziel und Dauer. Auf .275 rot: „Bis zum Abend“ ohne Ende und Dauer, auch um 21:30.

## 3. Zusammenfassung je Befund

| Befund | Ergebnis | Rot auf .275 / Grün auf .276 |
|---|---|---|
| B1 ausgewichene Falle | vollständig behoben | Node: 8 Ankunftsvarianten und Zwei-Etappen-Plan rot/grün; Wächter grün auf beiden; Host `travel271` grün |
| B2 Aufheben neben Personen | vollständig behoben | Node und Host rot/grün; freie Dinge, Begleiter und eigene Dinge weiterhin sofort |
| B3 Ablehnungen auf der Karte | behoben; im Host nur über dieselbe Kartenanzeige geprüft | Node rot/grün über alle archivierten Zugpaare der Fixtures; kein roher Grund |
| B4 Karte sichtbar | behoben | Host rot/grün (0 px → volle Höhe); Leseposition beim Hochscrollen bleibt |
| B5 Tastatur | behoben | Host rot/grün (sechs Tastenfälle, drei Sekunden beobachtet); `hub272` korrigiert, auf .275 jetzt 47/48 statt grün |
| B6 Doppelklick auf Rückfragen | behoben; „Später“ auf .275 bei 1180 px nicht reproduzierbar | Host rot/grün (Aufgeben, Fallen lassen); bewusste Bestätigung wirkt; Node-Regeln |
| B7 Doppelklick auf Tabs; Entlassen, Auflösen | behoben | Host rot/grün (jeder Tab in vier Ständen; Rückfragen); Node-Regeln |
| B8 „Bis zum Abend“ | behoben | Node rot/grün (Sendeprüfung); Host rot/grün (Auswahl abends, Beschriftung mittags) |
| C1 Zugkarte (a) Zwischenstand, (b) „steht noch aus“, (c) Ankunft im Ziel, (d) Edit/Regenerate | behoben; (b)–(d) nur in Node geprüft | Node rot/grün (a–d); Host rot/grün (a) |
| C4 Verwaltung neben Gegnern | behoben | Node und Host rot/grün; ohne Gegner unverändert schnell; Rast unberührt |

## 4. Durchgeführte Prüfungen

### 4.1 Node

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (`npm test`) auf d2a4ba58 | 3829/3829 (3806 bisherige und 23 neue Tests), ebenso auf 9ae9f423 vor dem Nachtrag |
| UI-Tests (`tests/ui`, 16 Dateien) | 127/127 |
| Neue Tests | `r276_input` 7, `r276_turncard` 7, `r276_engine` 9 |

Die großen Replay-Korpora (historisch 2235 Fälle, modern 298 Fälle) liefen nach der Entscheidung aus §1 nicht als Abnahme; die Node-Suite enthält wie bisher ihre festen Replay- und Mechanik-Regressionstests.

### 4.2 Host (SillyTavern 1.19.1, isolierte Sandboxen, Mockprovider)

Gezielt geprüft auf dem festen Checkout d2a4ba58: die neuen Prüfungen `fix276` und `campaign276`, die Etappen-Smokes der berührten Bereiche und `standard` mit den älteren Modulen, weil der Klick- und Tastaturschutz jeden Klick des Aktionsbereichs und der Kampfsteuerung berührt; dazu der Revisions-Smoke. Keine Wiederholung aller 32 Modi: Die übrigen Modi berühren keinen geänderten Pfad.

| Modus | Ergebnis | Bemerkung |
|---|---|---|
| campaign276 | 36/36 |  |
| hub272 | 48/48 |  |
| party217 | 65/66 → 67/67 | rot: `nativeDisband` erwartete das sofortige Auflösen; Smoke an die Rückfrage angepasst, Nachlauf auf 572fc297 (Produkt gleich) |
| travel271 | 53/53 |  |
| fix276 | 68/68 |  |
| growth274 | 51/51 |  |
| ops273 | 75/75 |  |
| people275 | 48/48 |  |
| trade_hud | 42/42 |  |
| host_contract | 46/46 |  |
| bg272 | 50/50 |  |
| action_hud | 68/68 |  |
| standard | 0/0 → 393/398 | voller Lauf: Abbruch (R); Nachlauf: die fünf veralteten Prüfungen (A) |
| Revisions-Smoke (eigene Instanz) | 313/313 | erster Versuch Zeitüberschreitung (T); Wiederholung und ein weiterer Lauf bestanden |

**Erste Hostabnahme auf 9ae9f423 und Nachtrag.** Auf 9ae9f423 liefen `fix276` 68/68, `campaign276` 36/36, `hub272` 48/48, `travel271` 53/53, `ops273` 75/75, `growth274` 51/51, `people275` 48/48 und `trade_hud` 42/42. `party217` brach zweimal gleich ab: Der Smoke klappt die Zeile eines Begleiters auf und klickt sofort auf „Taktik anfragen“. Weil das Party-Panel beim Aufklappen nach oben wächst, lag „Taktik anfragen“ genau unter der vorigen Klickstelle, und der Klickschutz verwarf den Klick als zweiten Klick eines Doppelklicks. Das ist für Aktionen gewollt, für einen Aufklapper aber unnötig: Er zeigt nur etwas an. Der Nachtrag d2a4ba58 lässt deshalb Aufklapper und Tabs unter einem schnellen zweiten Klick öffnen; Aktionen bleiben geschützt. Danach lief die ganze Auswahl auf d2a4ba58 erneut (Tabelle oben). Für diesen Klick blieb der Smoke unverändert.

**`party217` und die Rückfrage beim Auflösen.** Auf d2a4ba58 meldete `party217` 65/66: Sein Schritt `nativeDisband` klickte „Party auflösen“ und erwartete die sofortige Auflösung, die nach B7 jetzt nachfragt. Der Smoke folgt seit 572fc297 dem beauftragten Ablauf (Rückfrage prüfen, dann bewusst bestätigen; Produkt unverändert). Nachlauf auf 572fc297: 67/67. Derselbe Smoke auf .275: 66/67 (rot: party_nativeDisbandAsks).

(A) Die fünf veralteten Prüfungen aus npc169/npc172 (Fassung der Ankunftskarten vor .267) scheitern in `standard` auf jedem Build gleich, auch auf .270 ([E0](abnahme_271/E0_ST_1191.md)).

(C) Zufällige Seitenfehler des SillyTavern-Autosaves („Stale origin or records before write“): Der Speicherschutz weist einen veralteten Schreibvorgang ab; Daten gehen nicht verloren. Bekannt seit E0.

(R) `standard`: Der erste gezählte Versuch brach im Board-Smoke ab („Another writer advanced this chat“): Der Smoke ersetzte den Chat mit einem eigenen Speichern, während ein Speichern der Engine aus dem vorigen Schritt noch lief; der Speicherschutz sperrte, der nächste Zug blieb aus. Derselbe Ablauf des Prüfwerkzeugs wie in der Endabnahme .275; im Spiel gibt es diesen zweiten Schreiber nicht. Der Nachlauf lief vollständig durch. Davor stoppte ein Versuch schon im Preflight, weil der Port des Mockproviders noch vom abgebrochenen `standard`-Lauf auf 9ae9f423 belegt war; dabei lief kein Produkt.

(T) Revisions-Smoke: Der erste Versuch auf d2a4ba58 endete nach 187 bestandenen Prüfungen mit einer Zeitüberschreitung beim Abwarten eines gezielt angehaltenen Speichervorgangs; die Wiederholung bestand vollständig (Tabelle). Zur Einordnung je ein weiterer Lauf: .276 (Produkt d2a4ba58) bestanden (313 Prüfungen), .275 bestanden (313 Prüfungen).

### 4.3 Rot auf .275

Dieselben Prüfwerkzeuge auf dem unveränderten Produkt .275 (Branch-Kopf 588de253 mit den neuen Smokes):

| Modus | .275 | .276 |
|---|---|---|
| `fix276` | 42/68: rot genau in den 26 neuen Prüfungen der Befunde | grün |
| `hub272` (korrigierter „kein Aufruf“) | 47/48: rot in `openReadCloseNoCall` | grün |
| `party217` (mit der Rückfrage beim Auflösen) | 66/67: rot in `nativeDisbandAsks` | 67/67 |

Node: Die neuen Testdateien laufen auf .275 rot an ihren Verhaltenszusicherungen (`r276_turncard` 7 von 7; `r276_engine` B1 Stadt/Zwei-Etappen, B2, C4, B8-Sendeprüfung); die Wächtertests (B1 vor dem Fallenraum, B2 freie und eigene Dinge, C4 ohne Gegner) sind auf beiden Ständen grün. `r276_input` und der Angebotstest von B8 prüfen neue Funktionen und laufen nur auf .276.

### 4.4 Neu begonnene Mock-Kampagne auf .276 (`campaign276`)

Eine auf d2a4ba58 neu begonnene Kampagne (Begrüßung, Klasse Mage, Fähigkeiten) mit Mockprovider, 36/36 Prüfungen:

1. Start: Zug 2 am Wegrand vor Alderwatch, keine Faltfehler.
2. Ein erzählter Zug, eine Rast von 30 Minuten aus dem Rasten-Panel und eine Reise aus „Wege & Ziele“ zur Gildenhalle von Alderwatch: danach Zug 5, 30 Ereignisse, Projektion gleich dem vollen Fold, Zugkarten vorhanden.
3. Gespeichert, die Seite neu geladen und den Chat wieder geöffnet: Fold, Statusleiste, Projektion und Karten gleich.
4. Ein weiterer Zug nach dem Neuladen: 37 Ereignisse, keine Faltfehler.
5. Revision: die letzte Antwort geswipt (neue Fassung mit Modellaufruf, Swipe 2 von 2) und zurück: Zustand gleich dem vor dem Swipe.
6. Erneut gespeichert und neu geladen: gleich, Swipe 1 von 2 aktiv.

Dazu der Revisions-Smoke (Edit, Swipe, Regenerate auf eigener Instanz) in §4.2.

### 4.5 Bilder aus dem Abnahmelauf

[Doppelklick auf „Aufgeben…“](abnahme_276/shots/fix276_dbl_abandon_1180.jpg) · [„Party auflösen“ fragt nach](abnahme_276/shots/fix276_party_disband_asks_1180.jpg) · [Karte während des Weltabgleichs](abnahme_276/shots/fix276_card_while_reading_1180.jpg) · [Karte nach der Reise](abnahme_276/shots/fix276_card_after_journey_1180.jpg) · [Karte nach der Rast](abnahme_276/shots/fix276_card_after_rest_1180.jpg) · [kein „Aufheben“ neben einer Person](abnahme_276/shots/fix276_take_beside_person_1180.jpg) · [Inventar mit Gegnern in der Nähe](abnahme_276/shots/fix276_inventory_foes_1180.jpg)

## 5. Geänderte und neue Tests

- **Neu:** `tests/ui/r276_input.test.js` (7), `r276_turncard.test.js` (7), `r276_engine.test.js` (9); Hostprüfungen `fix276` und `campaign276` (`tools/st_live/fix276_smoke.mjs`).
- **`tests/ui/e4_turncard.test.js`:** Das Beispiel der Regel „keine Karte, wenn sich nichts geändert hat“ war User20 51→52. Dieser Zug lehnt eine Abgabe ab und erzeugt nach B3 eine Karte (das prüft der neue Test). Das Beispiel ist jetzt 33→34, ein Zug ohne Änderung und ohne Ablehnung. Die Regel und ihre zweite Zusicherung (nie „Keine mechanische Änderung“) sind unverändert.
- **`tools/st_live/hub272_smoke.mjs`:** „kein Aufruf“ wartet drei Sekunden und zählt einen verspätet gestarteten Aufruf (B5); auf .275 dadurch jetzt rot.
- **`tools/st_live/party217_smoke.mjs`:** Der Smoke klickte „Party auflösen“ und erwartete die sofortige Auflösung. Nach B7 fragt das Auflösen jetzt nach; der Smoke prüft deshalb zuerst, dass die Rückfrage erscheint (`nativeDisbandAsks`, neu), und bestätigt sie dann bewusst. `nativeDisband` prüft unverändert, dass alle gegangen sind und kein weiterer Modellaufruf kam.
- Kein bestehender Test wurde gelöscht oder abgeschwächt.

## 6. Verbleibende Beobachtungs- und Komfortpunkte

**Bewusst nicht in diesem Stand (wie beauftragt nach dem persönlichen Spieltest):** die übrigen R3-Punkte des Gegenreviews – C2 (Kampfdistanz auf Personenkarten), C3 (Aktionen ohne Wirkung auf Personenkarten, Einladen Feindseliger), C5 (Systemaktionen zählen als Zug), C6 (D9-Randfälle bei abweichender Erzählung), C7 (Merkmalentwürfe in einer wartenden Auswahl), C8 (Systemaktion nach abgelehnter Ankunft), C9 (Abgeben zeigt den Bruttobetrag), C10 (Hintergründe `.jpeg`/`.gif`/`.avif`), C11 (Platz und zwei Tab-Zeilen bei 1180 px), C12 (Lesbarkeit, Rohbefehle im Chat), C13 (Dungeonkarte am Desktop), C14 (Sperre nach Slash-Befehlen) – und die R4-Punkte N1–N22.

**Im Spieltest beobachten (neu mit .276):**
- Der Klickschutz nimmt einen schnellen zweiten Klick an derselben Stelle (innerhalb von 0,6 s) auf eine dort neu erschienene Aktion nicht an; Aufklapper und Tabs öffnen sich. Wer eine Rückfrage sehr schnell bestätigt, klickt einmal mehr (die Statuszeile sagt es). Fühlt sich das träge an?
- Pfeiltasten und Enter auf dem Aktionsbereich wirken nur dort. Zum Swipen per Tastatur den Fokus aus dem Aktionsbereich nehmen.
- Die Zugkarte führt den Chat ans Ende, wenn er dort stand. Stört das in einem Moment (etwa beim Tippen während des Weltabgleichs)?
- Die Karte nennt Gründe nur aus einer festen Tabelle. Fehlt ein Grund, steht der Schritt ohne Grund da; die englische Systemzeile über der Antwort bleibt.
- Aufheben ist strenger: Alles neben einer Person außerhalb der Party geht über den eigenen Text, auch in einer Schenke oder Küche.
- Mit Gegnern in der Nähe sind Heilen und Essen ein erzählter Zug („Benutzen…“). Wie wirkt das im Dungeon?
- Ein späterer Weg derselben Nachricht zu einem noch unbenannten Ort steht allgemein als „Weiterreise nicht ausgeführt“ da (wegen der Geheimhaltung der Fallen, GPR1).
- Touch, Bildschirmleser und Zoom sind nicht geprüft (Chromium mit Maus und Tastatur).

**Weiter bekannt:** die fünf veralteten npc169/npc172-Smokeprüfungen; Autosave-Seitenfehler von SillyTavern; die Narrationsprobe R3a mit echtem Modell (gesonderte Freigabe); F1 (kombinierter Rückweg ohne PULSE-Fenster) aus dem Spiel.

## 7. Installation für eine neue persönliche Kampagne auf .276

1. **Sicherung.** Den vorhandenen Extensionordner `avereth-engine` kopieren, die bisherigen Kampagnenchats in SillyTavern exportieren und die **Description** der Avereth-Charakterkarte sichern. Die bisherigen Chats bleiben als Originale erhalten; ihr Fortsetzen auf .276 ist nach §1 nicht vorgesehen und nicht geprüft.
2. **SillyTavern.** Getestet ist 1.19.1; 1.19.0 ist gleichwertig ([E0](abnahme_271/E0_ST_1191.md)).
3. **Extensionordner.** Den Ordner `avereth-engine` vollständig durch `avereth-engine/` aus dem Branch `experiment/211-openrouter-helper-single-runner` ersetzen: Stand [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639), Produkt identisch mit dem abgenommenen d2a4ba58 (nicht darüberkopieren, damit keine alten Dateien bleiben).
4. **Charakterkarte.** Die **Description** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen (Revisionszeile `Contract revision: 4.3.0-c.6.6.276`; sonst unverändert gegenüber .270–.275).
5. **Unverändert:** Preset, Lorebook (World Info „Avereth World Lore v0.14“), Regex und alle übrigen Kartenfelder.
6. **SillyTavern neu laden.** Die Statuszeile der Erweiterung zeigt `Avereth Engine 4.3.0-c.6.6.276 … narrator contract: current`.
7. **Neue Kampagne:** Die Avereth-Karte öffnen und über das Chatmenü einen **neuen Chat** beginnen. Die Begrüßung startet die Kampagne; Klasse und Fähigkeiten wie gewohnt wählen. Die Einstellungen „Zugkarte ‚Was hat sich geändert?‘“ und „Automatische Hintergrundbilder“ sind wie in .275 standardmäßig an; Hintergrunddateien wie in [§6 der Abnahme .275](AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#6-optionale-hintergrunddateien).
8. **Was sich gegenüber .275 im Spiel bemerkbar macht:**
   - Pfeiltasten und Enter auf dem Aktionsbereich wirken nur dort; zum Swipen den Fokus aus dem Aktionsbereich nehmen (z. B. in den Chat klicken) oder die Swipe-Pfeile anklicken.
   - Ein Doppelklick wirkt wie ein einfacher Klick; eine Rückfrage braucht einen eigenen, bewussten Klick.
   - „Entfernen“ und „Party auflösen“ fragen nach.
   - Die Zugkarte nennt nicht ausgeführte Schritte und bleibt nach dem Zug sichtbar.
   - Neben einer Person außerhalb der Party geht Aufheben über den eigenen Text. Mit Gegnern in der Nähe gehen Ausrüsten, Ablegen, Fallenlassen und Aufheben über den eigenen Text, Heilen und Essen als Spielzug („Benutzen…“).
   - „Bis zum Abend“ gibt es nur vor 18 Uhr, mit Ende und Dauer.

**Zurück:** den gesicherten Extensionordner und die gesicherte Description zurücksetzen, SillyTavern neu laden. Eine auf .276 begonnene Kampagne muss auf älteren Builds nicht funktionieren (§1); sie bleibt für .276 und spätere Entscheidungen erhalten.

## 8. Empfehlung

**GO für den persönlichen Spieltest mit .276 in einer neuen Kampagne, mit den Beobachtungspunkten aus §6.**

- Alle acht R2-Befunde und C1, C4 sind behoben. Jede neue Prüfung schlägt auf .275 an ihrer Verhaltenszusicherung fehl und besteht auf .276 (§4.3).
- Die Korrekturen sind klein und lokal: ein gemeinsamer Klick- und Tastaturschutz, die Zugkarte, neun Zeilen der Fallenbuchung, eine gemeinsame Zugriffs- und Gegnerprüfung, die Lerndauer. Kein Umbau, keine neue Funktion; neue Spielregeln sind nur die engere Aufheben-Regel (B2) und die Gegnerprüfung der Verwaltung (C4), beide beauftragt.
- Kern unverändert belastbar: die Node-Suite mit allen bestehenden Mechanik-Regressionstests ist grün; die Etappen-Smokes und `standard` laufen auf dem neuen Klick- und Tastaturpfad, nur `party217` musste der beauftragten Rückfrage beim Auflösen folgen.
- Eine auf .276 neu begonnene Kampagne startet, speichert, lädt, läuft weiter und übersteht eine Revision (§4.4). Das ist nach §1 der maßgebliche Kompatibilitätsnachweis.
- Kein neuer R1- oder R2-Befund ist bei den Läufen aufgefallen. Zwei Befunde der eigenen Hostprüfung sind behoben: ein Rennen beim Hochscrollen im selben Augenblick wie das Neuzeichnen der Karte (vor dem Commit, §2 B4) und ein für Aufklapper zu strenger Klickschutz (Nachtrag d2a4ba58, §4.2).

Vorbehalte: Die Wirkung mit echtem Modell, auf Touchgeräten und bei sehr langen eigenen Chats ist nicht geprüft; die R3/R4-Punkte aus §6 bleiben bewusst offen.

Der unabhängige GPT-Diffreview folgt; die endgültige Spielfreigabe erteilt der Nutzer.
