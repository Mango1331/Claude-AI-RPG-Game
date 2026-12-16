# Avereth · Spielgefühl II

**Atlas III** · [Wegenetz, geografisches PULSE und Reise-Navi](atlas-iii/README.md)

**Atlas II** · [Atlas II, UI-Korrekturen und Fahrt mit Unterbrechung](atlas-ii/README.md)

**Sichtungsstand vom 16. Dezember 2026** · [Experiment 299](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/14a7c81dd2a6465e38875e9297a7c4c253ac9f86/avereth-engine) · Basis [A0 .298](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a32b6ca84411155c0ee287c559ead4650489c2f)

**Meine Empfehlung** ist, zuerst die wiedererkennbaren Bewohner, die Gesten auf der bestehenden Bühne, die Reisekarte und das breitere Kampffeld gemeinsam zu sichten. Die Vormerkung im Weltabgleich verdient eine eigene Probe in einer realen SillyTavern-Sitzung. Es gibt keine Übernahmeentscheidung und keine Änderung des Produktstands oder des Kanons.

[Sechs Filme und zwanzig Bilder als Galerie](Sichtung.html) · [Prüfung und Dateiumfang](ABNAHME.md) · [Lokale Probe](#lokale-probe)

![Reise nach Crownheart mit Dann, Sera und Alaric](bilder/gate.jpg)

### In drei Minuten durch die Probe

1. **[Gildenhalle](bilder/guild.jpg) → [Reisefilm](filme/gate.mp4)**. Sera steht in der Halle ganz rechts. Auf der Straße läuft sie mit demselben Haarknoten und Mantel hinter Dann. Während die Gruppe läuft, zoomt die Karte auf die Kronstraße. Der blaue Pfeil zieht eine Spur hinter sich her.
2. **[Gespräch an der Kapelle](filme/watch.mp4) → [Spurensuche](filme/road.mp4) → [Lesen im Standbild](bilder/lane.jpg)**. Auf Hände, Blick und Pausen achten. Die rechte Spalte bleibt lesbar. Keine dieser Bewegungen bestätigt einen Fund oder erteilt eine Zusage.
3. **[Feuerlanze](filme/duel.mp4) → [Nahkampf](filme/steel.mp4)**. Die Vorbereitung führt bis zum Kontakt. Anschließend [Vormerkung](bilder/plan.jpg), [Freigabe](bilder/check.jpg) und [normalen Entwurf](bilder/draft.jpg) vergleichen.
4. **[Eine Ration am Stand](filme/trade.mp4)**. Ware und Betrag stammen aus einem lokalen Beleg. Für [Gildenbeitritt](bilder/seal.jpg) und [Auftragsannahme](bilder/contract.jpg) genügt eine kurze Bewegung des Siegels.

Die Lesegeste ist hier als Standbild und im lokalen Prüfstand als Bewegung verfügbar. Das separat bereitgestellte ZIP enthält zusätzlich den Film dazu.

Die Filme sind stumme Bildschirmaufnahmen der vollständigen Avereth-Oberfläche mit lokal nachgebildetem Host. Die schmale obere Leiste steuert die Probe. Die kurzen Lesetexte rechts wurden für den Vergleich geschrieben. Bei GitHub die Filme bei Bedarf über „Download raw file“ öffnen. Für die Offline-Galerie den Ordner einschließlich beider Medienordner entpacken und `Sichtung.html` öffnen. Eine Vorschau des HTML-Quelltexts auf GitHub führt die Galerie nicht aus.

## 1 · Während des Wartens

Der [User34-Bericht, Teil II](../../testrun_10b/user-20261216-071037-298/REVIEW.md) beschreibt den Unterschied zwischen einer ansprechenden Bühne und einer Bühne, auf der während der Erzählung etwas geschieht. Der Entwurf knüpft an die [bisherige Figurenregie](../AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md), ihre [Abnahme](../AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md) und den [Feinschliff](../AVERETH_FEINSCHLIFF_I/README.md) an.

| Gleicher Ausschnitt | Eindruck im direkten Vergleich |
|---|---|
| [Ruhepose](bilder/compare-quiet.jpg) | Die Grundatmung und die vorhandene Phasenanzeige genügen bei einer sehr kurzen Antwort. Nach längerer Wartezeit fehlt die Verbindung zur Handlung. |
| [Nur Gesten](bilder/compare-gesture.jpg) | Hand und Kopf führen das Auge zum Gegenüber. Mein Favorit bei viel Text und auf kleineren Geräten. |
| [Gesten und Licht](bilder/compare-scene.jpg) | Ein langsamer Lichtwechsel und Bodenschatten verbinden die Figuren mit dem Schauplatz. Mein Vorschlag für die erste Sichtung am Desktop und Voreinstellung im Experiment. |

Die Präsentation beginnt beim vorhandenen Signal `stage.start` für eine tatsächliche Spielereingabe. Ein typisierter Auftrag oder ein klarer deutscher bzw. englischer Satzanfang wählt eine Bewegung. Uneindeutige Texte bleiben ruhig. Die Zuordnung ist eine kleine lokale Heuristik und kann Satzbau, Ironie, komplexe Verneinungen und die Adressaten in einer Gruppe verfehlen. Freie Suche zeigt höchstens einen Blick, ein Absenken des Schwerpunkts und eine Hand am Boden. Vor einer bestätigten Reise wird kein Ziel eingeblendet. Das aufgeschlagene Buch ist eine illustrative Requisite ohne Inventareintrag.

Eine Gesprächsgeste wechselt mit Zuhören und Pausen. Nur bei einem einzelnen sichtbaren Bewohner kommt eine Gegenbewegung hinzu. Mehrere Umstehende werden keinem Satz zugerechnet. Das Licht hat einen eigenen, langsamen Rhythmus. Der Takt der Bewegungen ist unabhängig vom Modell. Bereits gebuchte Reisen und Handelsbelege haben Vorrang. Beim Abbruch, einem ersetzten Zug oder Chatwechsel räumt die Bühne die Darstellung ab. Die bisherige kurze Ausblendung nach einem Ergebnis sperrt keine Eingabe. Bei reduzierter oder deaktivierter Bewegung entfallen die neuen Handlungsfolgen.

**Verworfen** wurden eine Endlosschleife mit gleich langen Gesten, zusätzliche Wartezeit bis zur letzten Pose und eine Fortschrittsanzeige nach vergangenen Sekunden. Weder der Zeitpunkt einer Antwort noch ihr Inhalt ist aus dieser Zeit ableitbar.

## 2 · Menschen, die wiederkehren

![Die drei Bewohner am Gildentresen, große Stadtkarte unter den Werten](bilder/guild.jpg)

Ein stabiler Schlüssel je Figur kombiniert vorbereitete Haarschnitte, Haar- und Stoffpaletten, Hauttöne, Bart oder Brille, Körperbreite, Mantel, Schärpe und berufliche Details. Ein sichtbarer Schreiber kann eine Feder tragen, der Handel eine Schürze, eine Heilerin ein Fläschchen. Die Zeichnung folgt den Gelenken der bisherigen Figuren. Es wird keine neue Grafik pro Person erzeugt oder gespeichert. Ein Beruf bewirkt keine unterstellte Waffe, Rüstung oder Fertigkeit.

Die Projektion prüft Sichtbarkeit und verwendet belegte Beschreibungen der ersten Begegnung. Sie dient auch Personenansicht, Tresen, Kampf und Reise. Die Reise zeigt höchstens zwei beim Aufbruch sichtbare, lebende NPCs im Folgemodus. Die Begrenzung hält den Spieler im Vordergrund. Weitere Mitreisende bleiben im Gruppenbuch, die Zusammensetzung ändert sich dadurch nicht. Der Vergleich nutzt zwei archivierte Stände mit Sera. Ihre Zeichnung am Tor stimmt im Test auch mit der vom Kampfzeichner ausgegebenen Figur überein. Das ist kein durchgespielter neuer Kampf mit Sera.

**Grenze** · Die Identität hängt an der vorhandenen NPC-ID. Doppelte Entitäten werden nicht vereinigt. Neu bekannt gewordene Rollen können die Accessoires verfeinern. Für unveränderliche Porträts trotz Identitätswechsel und belegte NPC-Ausrüstung wären verlässliche öffentliche Angaben der Engine erforderlich.

## 3 · Die Kampfbühne

![Weltabgleich mit unverbindlicher Auswahl der Feuerlanze und Ziel](bilder/plan.jpg)

Die Auswahl nutzt die gesamte Breite des Spielfelds. Unterhalb der Initiative stehen Name, Stufe, HP, MP, Ausdauer und XP mit direktem Zugang zu Charakter und Entwicklung. Die Gruppe bleibt erreichbar. Zwischen Zügen verlagern Zweibeiner ihr Gewicht mit beiden Füßen am Boden.

Im Zweikampf der Variante **Figuren** bewegt sich die Animation unmittelbar am Kontakt kurz langsamer. Ein schnellerer Anlauf und die Rückbewegung gleichen das innerhalb desselben Zeitfensters aus. Zauberfreigabe, Treffer und Ende bleiben auf derselben gemeinsamen Uhr für Gelenke, Ton und Effekte. Bei mehr als zwei Beteiligten bleibt die bisherige Zeitkurve bestehen. Eine pauschal längere Pause hätte auch die bereits angenehm empfundenen Gruppenfolgen gestreckt.

Glut und gebogene Lichtspuren sammeln sich an der Zauberhand. Vollständige Absorption, normale Treffer und belegte kritische Treffer haben unterschiedlich starken Rückstoß. Bei einem bestätigten Fall reagieren Staub, Knochensplitter oder Tropfen auf die Art der Kreatur. Die vorhandenen Abwehr-, Ausweich- und Siegerposen bleiben erhalten. Es gibt keine zusätzliche Siegesszene nach bloßem Treffer. „Überspringen“ und Tempo bleiben schon beim Einblenden an fester Stelle.

**Vormerken** · Während eines laufenden Weltabgleichs lassen sich eine verfügbare Fähigkeit und gegebenenfalls ein direktes Ziel markieren. Die Anzeige besitzt keinen sendbaren Befehl. „Verwerfen“ löscht die Notiz. Wenn der Abgleich endet, werden sichtbare Figur, Deckung und verfügbare Auswahl erneut geprüft. Erst „Als Entwurf prüfen“ übergibt die Auswahl an den vorhandenen Composer mit dessen aktueller Revisionsprüfung. Der Spieler entscheidet anschließend über den regulären Versand. Ein Abbruch oder Wechsel der Begegnung entfernt die Notiz. Die Probe plant keine Bewegungskette, keine Gegenstände und keine automatische Folgeaktion. Das vollständige Kampfergebnis lässt sich vorher ansehen oder überspringen.

## 4 · Orientierung

| Variante | Wozu sie sich eignet | Einschränkung |
|---|---|---|
| [Links während der Reise](bilder/gate.jpg) | Nahzoom und mitwandernde Kamera begleiten die Reise. **Empfohlener Standard.** | Die Karte erscheint erst bei einem zugeordneten Reiseplan. |
| [Rechts, klein](bilder/cave.jpg) | Schnell zu überblicken. Der goldene Diamant kennzeichnet ein bekanntes Auftragsziel oder die Abgabe. | Lange Namen werden gekürzt. Im [kleineren Fenster](bilder/compact.jpg) erhält die Karte Platz neben der Ausrüstung. |
| [Unter den Werten, groß](bilder/guild.jpg) | Gut lesbarer Stadtplan, keine Abdeckung der Figuren. Bei der Reise wechselt sie nach links. | Bei hoher Seitenspalte muss gegebenenfalls gescrollt werden. |

Die Karte öffnet den Atlas. **×** blendet sie bis zur erneuten Auswahl unter ⚙ aus. Sie weicht während des Kampfes, der Erstellung und der Tresenansicht. Die schwebende Karte entfällt bei höchstens 570 Pixeln Feldbreite. Einstellungen liegen lokal im Browser.

### Reisekarte wie im Navi

[Neue Fahrt auf der Kronstraße](filme/gate.mp4) · [Frühere statische Variante zum Vergleich](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ba6bf1dfd6104f73e97522365a8ee995c66505e7/recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/filme/gate.mp4)

Der Nutzer wünscht eine **simulierte Reise während der Erzählung**. Die Ansicht zeigt zuerst die Strecke, zoomt auf etwa das Fünffache und folgt dem blauen Richtungspfeil. Die blaue Linie dahinter wächst mit. Ein langer Erzählzug lässt den Pfeil allmählich langsamer werden. Die Szene kann jederzeit übersprungen oder abgebrochen werden. Ein Ergebnis hat sofort Vorrang. Die Animation bestimmt weder Reisedauer noch Aufenthaltsort oder Ankunft.

Wenn ein direktes öffentlich sichtbares Straßenstück zwischen bekannten Orten eindeutig passt, verwendet die Karte dessen Verlauf und die vorhandenen Atlasbilder. Im Film sind das die beiden Stadtanker von Alderwatch und Crownheart auf der Kronstraße. Die Bewegung dazwischen ist illustrativ. Der Zusatz „simuliert“ macht das kenntlich. Für fehlende oder mehrdeutige Verbindungen erscheint eine eigene Wegskizze ohne geografische Verortung. Sie fügt dem Atlas weder eine Straße noch einen Ort hinzu.

Bei reduzierter Bewegung bleibt die Übersicht statisch. Außerhalb der Reise bleiben die gewöhnlichen Markierungen bestehen. Türkis bezeichnet einen Ort oder das bekannte Gebiet, Orange das Ziel und Gold bekannte Aufträge. Die genaue Position des Osttors in Alderwatch ist unbekannt. Die Stadt selbst ist als Gebiet bekannt.

[Atlas III · Alder Vale](bilder/atlas-iii.jpg) und [Atlas IV · Bell Vale](bilder/atlas-iv.jpg) zeigen auf Wunsch angrenzende Gebiete im Buchrand. Die Auswahl wechselt das Blatt. Sie löst keine Reise aus. Berücksichtigt werden sichtbare Geschwisterflächen mit einem identischen Grenzsegment. Sich berührende Ecken reichen nicht aus. Unterschiedlich unterteilte Kanten und Übergänge über den Rand eines Elternblatts können fehlen. Die konservative Auslassung ist einer nur geschätzten Verbindung vorzuziehen.

**Später prüfen** · Eine Markierung letzter bestätigter Etappen wäre interessant, sobald der Atlas belastbare Zwischenpunkte liefert. Eine dauerhafte Karte im Kampf, zusätzliche Standardorte und aus Text erratene Wege sind zurückgestellt. Der parallele [Gesamtgegenreview](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/GPT_GESAMTGEGENREVIEW.md) und die dort diskutierten Architektur- und Ortsfragen bleiben getrennt.

## Lokale Probe

Ein separater Klon hält die laufende Installation und die eigenen Spielstände unberührt. Für die lokale Sichtung genügen ein aktuelles Node.js und ein Browser. Geprüft wurde mit Node 24.22.1.

```sh
git clone --single-branch --branch experiment/299-living-stage https://github.com/Mango1331/Claude-AI-RPG-Game.git Avereth-Buehne-299
cd Avereth-Buehne-299/avereth-engine
git rev-parse HEAD
node tools/living_stage/lab.mjs
```

[Lokale Bühne öffnen](http://127.0.0.1:39299/). Im Kopf eine Szene wählen, „Abspielen“ drücken und bei Bedarf „Beenden“. Die beiden Duelle beruhen auf synthetischen Testbegegnungen, die anderen Beispiele auf archivierten Testdaten. ⚙ schaltet Alltag, Minimap, Kampfstil und Bewegung um. Nach dem Wechsel einer Bewegungsvariante erneut abspielen. Die Schaltfläche „Offline“ ist absichtlich deaktiviert. Ein Neuladen verwirft die Testeingaben. Mit Strg+C den Server beenden.

**Navi ausprobieren** · „Stadttor · Reise“ wählen, unter ⚙ die Minimap „Auf Reisen · links“ und Bewegung „Animiert“ einstellen und „Abspielen“ drücken. Für den Vergleich mit der statischen Karte auf „Reduziert“ wechseln und erneut abspielen.

**Empfohlener Bedienversuch** · „Gruppe · Weltabgleich“ öffnen, abspielen, Fähigkeit 2 und den Ossuary Lord wählen. „Abgleich abschließen“ drücken. Die Vormerkung prüfen, dann „Als Entwurf prüfen“. Im zweiten Durchgang stattdessen „Beenden“ wählen. Für die Atlasprobe „Katakomben“ und die kleine Karte wählen, auf die Karte klicken, „Mein Standort“ und „Angrenzende Gebiete“ öffnen. Eine Ebene zurück führt auf das Landschaftsblatt.

Um auf den dokumentierten Stand zurückzugehen, im separaten Klon den Commit `14a7c81dd2a6465e38875e9297a7c4c253ac9f86` auswählen. Für diese Probe ist keine Aktualisierung von SillyTavern erforderlich.
