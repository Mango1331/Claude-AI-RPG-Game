# Wo sich Entscheidungen auszahlen und wo die Verbindung abreißt

Die Priorität folgt dem Risiko für eine Spielerentscheidung. Die M-Verweise beziehen sich auf die [Originale](kampagnen), S auf die jeweils genannte Aufnahme. [Vergleich](auswertung/vergleich.json) · [Kämpfe](auswertung/fights.tsv) · [Gegnerherkunft](auswertung/foes.tsv) · [Gegenstände](auswertung/inventory.tsv) · [Zustandsereignisse](auswertung/effects.tsv). Die persönlichen Berichte halten bewusst den Eindruck während des Spiels fest. Die folgenden Gegenprüfungen können diesen Eindruck bestätigen oder korrigieren.

## 1 · Wie viele aus der Gruppe sind wirklich entkommen?

**Hohe Priorität.** Flint und Osric betreten die Blackroot Press zusammen. Zwei Vipern fallen sofort. Zwei Ghulen schleichen die Magier zunächst aus dem Weg. Der Meister auf Stufe 9 hat 455 HP. Das ändert die Bedeutung von Position und Rückzug. Nach zwei Lanzen und Osrics Beitrag sind immer noch 360 HP übrig. Für den Spieler lohnt es sich, jetzt zusammen zu verschwinden. Gerade deshalb wiegt die folgende Abweichung schwer.

- M101–102. Die gebundene Auswahl „Retreat together“ mit „Osric, back to the ledge! I’m with you.“ wird wegen `difference together` übersprungen. Die widerspruchsfreie Absicht muss nochmals ohne Text abgesendet werden.
- M103. Die erneute Auswahl löst einen echten gemeinsamen Versuch aus. Der Spieler hat einen freien Weg. Osric möchte mit, würfelt aber 65 bei 50 % Chance und scheitert. `encounter.ended` enthält nur den PC unter `escaped`. `party.member` setzt Osric in Abschnitt 5 auf `wait` mit `lastContact.escaped=false` und dem Boss als Gefahr. Das ist der entscheidende Zeitpunkt.
- M104 und M106. „They gained the step“ und „Osric fell in behind him, matching him step for step“ lassen beide entkommen. Im Gruppenfenster steht hingegen WAITING. M108 ist der Gang auf Nachfrage leer. Das falsche Bild beeinflusst den Entschluss, den Raum zu verlassen.
- M109 und M111. In dem Versuch, zurückzugelangen, übergibt der Spieler beide Stücke Blackroot Amber an den Ghul mit dem Band. Dafür gibt es zwei echte Objektbewegungen. Derselbe Schatz aus M81 ist damit eine Möglichkeit für freies Spiel. Aus dem Eigentumswechsel folgt noch kein garantiertes Wegerecht.

[Zustand je Nachricht](diagnostik/osric.jsonl) · [Prüfskript](diagnostik/osric.mjs). M104 lässt Osric kurzfristig noch einmal in die Szene, obwohl seine Gruppenrolle bereits `wait` ist. Bei der tatsächlichen Rückkehr M118–121 stimmen Raum, Wartestelle und gespeicherter Figurenort überein. Osric lebt mit 58 HP, erscheint aber nicht in `scene.present`. Old Bristle ist mit 360 HP wieder da. `src/v4/arrival.js::arrivalEvents` überspringt wartende Mitglieder, wenn ein unter `lastContact.danger` vermerkter Gegner noch nicht abgelaufen ist. Das trifft hier zu. Das erklärt den Widerspruch zwischen Ortsmarkierung und Begegnung. Der Befund beweist keinen unwiderruflichen Verlust des Gefährten. Der Lauf endet mit offener Rettung.

**Empfehlung.** Nach einer Flucht sofort die Namen unter „Entkommen“ und „Zurückgeblieben“ mit letztem Abschnitt und Gefahr zeigen. Dieselben Daten an erster Stelle der nächsten Erzählung und in der Reisevorschau verwenden. Der Spieler soll aus dem Gruppenfenster den letzten Kontakt ansteuern können, mit den üblichen Sperren und Kosten. Abnahme an M101–108 mit einem erfolgreichen und einem fehlgeschlagenen Rückzug in derselben Runde. Getrennte Fluchtchancen beibehalten.

## 2 · Jagdertrag und Warenübergabe

**Hohe Priorität.** Fortschritt ohne Gilde gelingt. Wie schnell er gelingt, hängt teilweise davon ab, ob der Erzähler einem Käufer eine Berufsrolle und einen Preis gibt, die die Engine übernimmt.

- [Kite, Preisprüfung mit Gegenrechnung](diagnostik/kite-economy.md). Sechs Platten für 30 G, dann fünf für 100 G. M51 bucht den zweiten Erlös einmal, eine doppelte Gutschrift wird abgefangen. Ein gleichartiger Verkauf beider Stapel zum festen Trophäentarif ergäbe insgesamt 22 G. Mit 50 Startgold hätte der Spieler dann 72 statt 180 G. Der feine Dolch für 140 G wäre außer Reichweite geblieben. Das [Prüfskript](diagnostik/kite-economy.mjs) spielt M0–56 aus der Aufzeichnung nach. Das Gegenangebot von 14 G zählt nicht als Umsatz.
- Ember verkauft neun Gele für 18 G (M47–48). Das reicht nach der Maut für 66 G im Beutel. Erst Banditenkampf, eingetauschte Häute, Zähne, Hauer und nicht mehr benötigte Ausrüstung finanzieren das feine Schwert. Der Speer aus dem Lager war vorher bereits ein direkt nutzbares Upgrade. Das Geld für eine Gildenprämie bleibt draußen.
- Bei Reed gelangen die vier Schwänze per Geschenk wirklich zu Ewart. Die erzählten zwei Gold des Obstbauern finden sich dagegen im geprüften Gruppenfenster nicht. Gegenstände und Geld des Gefährten bleiben dort unverändert. Bei Kite kann der Spieler Ludgers 14-Gold-Angebot am Ziel nicht wie versprochen einlösen. Der Antworttext bringt ihn mit bis ans Tor, der Handel kennt ihn weiterhin am alten Ort.
- Beim Handel am Bach in Lore musste der Magier Enochs Preis erneut im Text bestätigen, damit er als Angebot zur Auswahl erschien. Es sind mehrere Stufen vom Satz über das verbindliche Angebot bis zur Buchung. Das ist bei Verhandlungen nützlich, bei einem bereits eindeutigen Abschluss verwirrend.

**Empfehlung.** Kaufmännische Identität auch bei der ersten Fernmeldung und beim späteren Eintritt erhalten. Für reguläre Beute den regelbasierten Wert und einen begründeten Spielraum bei Sonderbedarf als Entwurfsentscheidung prüfen. Eine seltene Nachfrage kann interessant sein. Ein zufällig zehnfaches Gebot ist keine gute Grundlage für den Preis der nächsten Waffe. Beim Zielwechsel zeigen, ob ein Käufer und sein bedingtes Angebot mitgekommen sind. Eigentum, Menge und Zahlungsrichtung nach Annahme auch für NPC-Transfers einzeln bestätigen. Zuerst diese Streuung begrenzen und dann die [Kosten einer Heimkehr](diagnostik/economy.md) erneut auswerten.

## 3 · Wer kämpft mit und wer verdient den Fortschritt?

**Wichtigster bereits eingearbeiteter Befund.** Kite M59–68. Eine Abenteurerin kämpft beim Eintreffen laut Szene schon gegen einen Scree Sentinel. Ihre Unkenntnis des schleichenden Spielers nimmt sie aus der Initiative. Das verwandelt einen Eingriff in einen Solokampf gegen Stufe 15. Die enge Änderung und ihre Grenzen stehen unter [W3](EXPERIMENTE.md). Die natürliche Kontrolle Ash M7–18 zeigt den gewünschten Ablauf einschließlich eines allein von Anstice erlegten Gegners. Bei einem regulären Partymitglied gelten anschließend andere Regeln für die XP-Teilung.

**Niedrigere Priorität für den Wortlaut.** Zwei Spieler wunderten sich unabhängig über „personally brought down three or more peers“. In beiden Fällen stimmt die mechanische Anrechnung. `src/v4/feats.js::personalDefeats` und `content/rules.json::class_growth.personal_share` verlangen bei besiegten Gegnern mindestens die Hälfte des Schadens. `src/v4/passive_insight.js` prüft zusätzlich Stufen und weitere Bedingungen.

| Fund | Gegner | Schaden durch den PC | Letzter Treffer |
|---|---|---:|---|
| Flint M59–61 | Shingle Crawler B | 32/43 | Osric |
| Flint M59–61 | C und D | 48/48 und 53/53 | PC |
| Kite M89–91 | Crystal Beetle A | 58/58 | PC |
| Kite M89–91 | B | 38/72 | Melusine |
| Kite M89–91 | C | 66/67 | Melusine |

**Empfehlung.** Im Detail des Freischaltgrunds den eigenen Anteil und die gegnerische Stufe nennen. Keine Änderung der Zählung allein wegen der Verwechslung mit dem letzten Treffer. Bei Ewart in Reeds erster Jagd endete ein Kampf bereits vor dem Zauber des Spielers. Ein solcher Gruppenabschluss kann XP teilen, ohne einen persönlichen Sieg zu erzeugen.

## Ein gelungener Wiederbesuch

**Kite M65–67 und M99–105.** Die Flucht schreibt für den Scree Sentinel `mon.foray.26` 189 HP sowie seinen letzten Ort. Der Spieler wirbt Melusine später an, jagt mit ihr Nattern und Käfer, schläft am Ufer und kommt am nächsten Morgen wieder. M100 holt dieselbe Identität zurück. Der erste Treffer M101 geht von 189 auf 156 HP. Der Gegenangriff kostet 54 von 140 HP. M103 bringt den Sentinel durch den Spieler auf 109 und durch Melusine auf 27 HP. M105 besiegt ihn der Spieler. Der Pool von 3.740 XP geht zu gleichen Teilen an beide. Zwei Rang-E-Platten und zwei Klauen werden erbeutet. Der Schurke steigt von Stufe 6 auf 9. Später gibt er der Gefährtin freiwillig 75 der 150 G aus dem Verkauf der gemeinsamen Beute einschließlich der Käferteile. Im Text spielt sie ihren eigenen Beitrag herunter. Den Ausschlag gaben hier ein bekannter gefährlicher Gegner, eine Begegnung, aus der eine Bindung wurde, und die Freiheit, besser vorbereitet zurückzukommen.

## 4 · Wie gut erinnert sich die Welt nach der Jagd?

**Mittlere Priorität, hoch bei falschen Folgeaktionen.** Kite M27 besiegt die letzte der drei Motten. Die fünf Chitinplatten werden verbucht. S75 bringt den Spieler zurück zum Wollspeicher. Die Erzählung ab S76/M32 lässt dieselben drei Motten in Ruhe weiterspinnen. Die drei IDs `mon.foray.11`, `mon.foray.11_2` und `mon.foray.11_3` bleiben tot. Die originale Narrator-Anfrage nennt die Todeszustände, den Kampf und die fünf Platten. Im Dialogverlauf steht die letzte ausgeschriebene Szene noch vor dem lokalen Kampf. Eine weitere Liste von Leichen im Kontext allein würde hier wenig erklären.

Bei Ember liegt nahe Ashbridge ein separat gemeldeter Ort „Eel Runs“ neben dem Reiseziel „The Eel Runs“. Bei Lore behält der Wegweiser-Ast einen eigenen Eintrag, während das besuchte Händlerlager gemeldet bleibt. Die Karte konserviert interessante Details, aber deren Zugänglichkeit bleibt teils uneindeutig.

**Empfehlung.** Bei der ersten Erzählung nach rein lokalen Runden einen kurzen Übergang unmittelbar zur alten Szene setzen. Er soll die tatsächlich veränderte Besetzung und relevante Beute nennen. Im Atlas ähnlich bezeichnete Fernziele mit Herkunft, Land und Status zeigen. Eine Identitätsprüfung darf eigenständige Entdeckungen in der Nähe nicht verschlucken. Zur [Liste sichtbarer Hinweise](auswertung/hud-hinweise.tsv) zählen nur tatsächlich im letzten Chattext der Bedienansicht erkannte Meldungen. Wiederholte Menüklicks desselben Abschnitts sind zusammengefasst. Eine solche Meldung allein beweist weder einen Fehler der gesamten Antwort noch einen Verlust.

## 5 · Schwierigkeit, Abwechslung und Aufenthaltsdauer

**Hohe Priorität für den Spielspaß nach der ersten Tour.** Das erste Rudel ändert die Spielweise. Bei gleicher Entfernung und immer gleicher Aufstellung wiederholt sich aber auch die Lösung. Drei Schleimpaare in Plover Reach kosteten Ember jeweils drei HP. Gegen die Wache und Pike dagegen fiel er von 105 auf 27 HP. Flints Vipern hatten 20 und 24 HP gegen 68 Schaden je Ziel, der Meister im selben Dungeon 455 HP. In The Waterglass kostete ein Treffer des Sentinels 48 HP. Die Zahl der Feinde sagt wenig über die Gefahr aus.

**Empfehlung.** Das Zeitangebot 45/90 Minuten und die Wahl, vorbeizugehen, behalten. Zuerst bei wenigen lokalen Arten Besetzung und Deckung aus dem Habitat variieren. Denkbar sind ein Tier abseits der Gruppe, ein Wächter auf anderer Distanz oder bei erneutem Besuch vorsichtige Überlebende. Im selben Gebiet die Kosten für eine weitere sichere Suche nach wiederholten Siegen beobachten. Keine pauschale Skalierung mit dem Spieler. Der geeignete nächste Vergleich misst dafür unterschiedliche sinnvolle Kampfentscheidungen, Rückzug, Verbrauch und Nettoertrag einer Heimkehr.

**Weitere Grenze.** Eine lange Rast ist vielerorts ohne fühlbaren Verzicht möglich. Ember M83 ruht direkt im eroberten Lager 1.233 Minuten und kommt von 27 auf 130 HP. Flint M45 gewinnt nach einer Nacht im Freien 50 HP zurück. Ein Proviantkauf beweist noch keine Versorgungsnot. Rastdauer, Schutz, mitreisende Verletzte und tatsächlich verfügbare Rationen sollten vor der Entscheidung gemeinsam sichtbar sein. Zuerst prüfen, wie oft eine echte Wahl zwischen Weiterziehen, Lager und Bett entsteht.

## 6 · Vom Erfolg im Text zum überprüfbaren Zustand in W3

**Briar M79–84.** Zwei Reisende nehmen im Text das Maultier an sich, Mael und Alaric gehen den Pfad entlang. M79 bindet den Weg als `within the place`. Die Suche verbraucht 15 Minuten, der Ort bleibt The Timber Levy. M80 verwirft mindestens eine nicht angeforderte Antwort auf Schritt 1. Diese einzelne Zurückweisung beweist keine fehlgeschlagene Übergabe. Das Maultier ist für den Spieler am neuen Beobachtungspunkt aber noch relevant. Die Erzählung hat die Gruppe weiter weg versetzt, als der Zustand nahelegt.

M82 meldet den Felsspalt als neuen Ort. M83–84 verbuchen 15 Minuten Reise und 10 Minuten Tätigkeit. Die [Figuren](auswertung/actors.tsv) enthalten acht Goblins bei ihrer Arbeit, einen älteren Goblin und den Gefangenen Remy. Der Ältere ist als normaler Gegner auf Stufe 2 erfasst. Sein Alter macht ihn weder zur Elite noch zum benannten Anführer einer vorbereiteten Besatzung. Die Bühnenwarnung zu einer unvollständigen Übernahme steht gleichzeitig mit einer gelungenen Schleichprobe. Ein abgeschnittenes Tätigkeitsfragment ersetzt in der Probe einen Figurennamen. Das ist bei neun schwer unterscheidbaren Gegnern ein Orientierungsproblem.

**Ash M57–58, M75–88.** Für Plane und Seil sind tatsächlich fünf Gold abgebucht. Der korrekte Rest ist 45 G. Nach dem Fischkauf bleiben 42 G. M79 verschiebt beide Essensobjekte zum Wirt. Der Text beschreibt das Abräumen. Das belegt keine getrennte Simulation von leerem Teller und gegessener Mahlzeit. Die Reise zu den Messkanälen, ein Reiher und später beide Biber sind gespeichert. M86 belegt die Erzählung vom Ansitz, keine dauerhafte bauliche Veränderung mit eigener Deckungsregel. Ein schöner Verlauf kann mehrere Stufen der Verbindlichkeit verbinden.

**Häufigkeit und Zeit.** Die [Ansichten](auswertung/hud-hinweise.tsv) zeigen mindestens 33 verschiedene Vorkommen von „WORLD TAKEOVER INCOMPLETE“, davon sechs in AshB und sieben bei Briar. Dazu kommen zwei „ACTION NOT POSSIBLE“ und drei „OVERREACH“. Unter den 617 [Aufrufen](auswertung/ledger.tsv) endeten 34 mit `length`, davon 27 beim Extractor, je drei bei Planner und Narrator und einer bei einer Gruppenentscheidung. Diese beiden Zählweisen sind nicht deckungsgleich. Zwei der drei abgebrochenen Narrationen betrafen denselben Einkauf in Reed.

| Fassung | Schritte mit Produktaufruf | Median mit Aufruf | Übrige Schritte | Median ohne Aufruf |
|---|---:|---:|---:|---:|
| W2 | 167 | 44,2 s | 796 | 3,2 s |
| W3 | 58 | 46,6 s | 285 | 3,0 s |

Die [Schrittzeiten](auswertung/actions.tsv) umfassen jeweils die gesamte Bedienung nach Abzug der protokollierten lokalen Entscheidungszeit, gegebenenfalls mehrere Modellrollen sowie Host und Save-Prüfung. Parallel laufende Tests beeinflussen die Zeiten. Das sind keine reinen Anbieterzeiten. Der unvollständige letzte Schritt in Reed fehlt in der Zeitstichprobe.

**Empfehlung.** Zuerst bei Bewegung, Personen und Handel das tatsächlich Übernommene knapp zusammenfassen. Beispiel für Briar wäre „Felsspalt betreten · 9 Goblins · Remy anwesend · Schleichprobe bestanden“. Daneben nur den betroffenen offenen Teil der Antwort und eine passende Wiederholungsoption zeigen. In der Probe eine sichtbare Bezeichnung wie „Goblin D“ verwenden. Für die Wartezeit die Modellrollen getrennt auswerten und prüfen, wann der lokale Teil einer Aktion gefahrlos früher angezeigt werden kann.
