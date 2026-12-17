# Handelsprobe 291 · Review, Preisgrundlagen und Gegenproben

[Spielprobe und Paket](README.md) · [Änderungen gegenüber d1d0c64d](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/d1d0c64d00959caaa29db70269b5f5c691898fc0...0c17b4f766ffc5d3c6088d71f807ee9d72190d1a) · [Testquellen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/tests/v4)

Der lokale und der veröffentlichte HEAD von `experiment/291-trade-stage` standen zu Beginn bei `d1d0c64d00959caaa29db70269b5f5c691898fc0`. Abschluss der Reviewrunde ist `0c17b4f766ffc5d3c6088d71f807ee9d72190d1a`. Produktänderungen bleiben auf dieser Experimentlinie. Der Bericht und die Proben liegen auf main. Der reguläre Produktzweig, das Heldenatelier, die Questentwicklung und die Weltkarten blieben von dieser Arbeit unberührt.

## Entscheidungen zum GPT-Review

| Vorschlag | Befund im Ausgangscode und Entscheidung |
|---|---|
| Handel für alle Ränge | **Übernommen.** Der Tresen prüfte auf F. Außerdem verwendeten Profilerzeugung und Einzelhandel die nur für F und E gepflegten Marktfaktoren als Zulassungsliste. Jetzt gilt die Rangfolge im Inhalt. Preislisten bleiben vorrangig, danach greifen gespeicherte Werte oder die Profilberechnung. |
| Herkunftsübergreifender Ankauf | **Übernommen.** Zuvor verlangte der automatische Rückkauf den ursprünglichen Verkäufer am selben Ort. Jetzt zählen Gewerbe, Eigentum, Bindungen und ein belastbarer Wert. Ein D-Fundstück und ein Goblindolch lassen sich gemeinsam an einen Waffenhändler verkaufen. |
| Einheitlicher halber Richtwert | **Abgewandelt.** Bei Ausrüstung und gewöhnlicher Handelsware bleibt die Hälfte. Für Monsterteile gilt der in der Wirtschaftsstudie verwendete Ansatz von drei Vierteln. Bezahlte Schnäppchen begrenzen den Ankauf. Die Archivprobe unten zeigt die Größenordnung. |
| Sortimente aus der Welt | **Übernommen mit enger Grenze.** Bestehende Angebote, Spezialistenbestand, Ortsmerkmale und die Größe der übergeordneten Siedlung geben den Ausschlag. Ein städtischer Meister kann ein feines Stück des zweiten Rangs führen. Automatischen Aufstieg mit dem Charakter und vollständige Kataloge für jeden Laden verworfen. |
| Nachschub | **Übernommen für ausverkaufte Standardlose.** Zuvor war das Trankregal dauerhaft verbraucht. Eine vollständig verkaufte Standardposition kann nach 1.440 Spielminuten wiederkommen. Ein bloßer Besuch, Teilkäufe und lange Wartezeiten erzeugen keine anwachsenden Vorräte. |
| Händlererkennung | **Abgewandelt.** Bekannte Rollen, vorhandene Gewerbeschlüssel, Ortsart, öffentliche Ortsmerkmale und eindeutige Wörter ergänzen sich. Eine feste zweite Ortsliste und die Verwendung verborgener Berufe wurden verworfen. Ein echtes verbindliches Angebot funktioniert auch ohne Treffer der Berufserkennung. |
| Gemeinsamer Warenkorb | **Übernommen.** Zuvor sperrte die Bühne nach der ersten Auswahl alle anderen Angebote. Mehrere Angebote derselben Person und Richtung teilen sich Bestätigung und Zug. Jeder ursprüngliche Vertrag behält seinen Beleg. Kauf und Verkauf bleiben getrennt, damit ein Verkauf keinen ungeprüften Kredit finanziert. |
| Bett, Mahlzeit, Getränke | **Teilweise übernommen.** Ein fest bepreistes Bett oder Essen lässt sich bezahlen. Unterkunft und bezahlte Mahlzeit verwenden die vorhandenen Leistungsereignisse. Nahrungsmittel und als solche erkannte Getränke können auch Waren sein. Rast, Verzehr, Bewirtung mit unklarem Umfang oder ein Trinkeffekt sind eigene Vorgänge. |
| Heilung | **Übernommen für eindeutige Sofortbehandlung.** Ein verletzter, anwesender Spieler erhält die bestehende Heilung mit HP-Obergrenze. Andere Patienten, volle HP und spätere Termine laufen über die bisherige Angebotsklärung. |
| Munition und Reisebedarf | **Übernommen bei nachgewiesenem Angebot.** Standardmunition, Rationen und einfache Reiseartikel können das vorhandene Los mit Preis und Stückzahl erneut bilden. Eine allgemeine Preisliste für bisher unbepreiste Pfeile und Reiseartikel wurde zurückgestellt. |
| Skill Stones und Lernen | **Getrennt umgesetzt.** Ein Stein mit definierter Technik ist ein Gegenstand. Unterricht braucht einen nach der vorhandenen Lehrerprüfung geeigneten Anbieter. Die Buchung erzeugt einen Anspruch. Weder der Kauf noch die Zahlung verleiht automatisch eine Fähigkeit. |
| Narrator und Zustand | **Beibehalten.** Einfache, bestätigte Aktionen können lokal enden. Beratung, Preisverhandlung, freie Texte, Sonderware, unklare Bedingungen und Ereignisse bleiben beim bisherigen Dialogweg. Keine eigene Kasse, keine zweite Inventarliste, kein Umgehen von PULSE. |

## Preisgrundlage und Verfügbarkeit

Die [Gegenstandslogik](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/src/v4/items.js) bildet Profile unabhängig von der Ladenfreigabe. `gearRetailPrice()` liest zuerst explizite Listenpreise. Für E-Waffen gilt weiterhin der vorhandene Faktor 2,5 auf der F-Basis, wenn kein eigener Listenpreis vorliegt. Sonst liefern `value_gold` und `valueOf()` den Wert aus Qualität, wirksamen Punkten und `rankFactor()`. Diese Regel garantiert keine streng steigende Kurve für jede Qualitätskombination. Die vorhandenen Statistiktabellen wurden unverändert gelassen.

| Feines Schwert | F | E | D | C | B | A | S |
|---|---:|---:|---:|---:|---:|---:|---:|
| Gold im Preisversuch | 140 | 350 | 420 | 702 | 1.056 | 1.482 | 1.980 |

Die Probe fügt außerdem nur im Test einen Rang SS und danach einen Listenpreis für ihn hinzu. Beide funktionieren ohne weitere Preisverzweigung. Neue freie Formulierungen müssen weiterhin eindeutig als Rang und Artikel lesbar sein. Ein berechenbarer Preis garantiert weder Verfügbarkeit noch Tragbarkeit. Die Anzeige prüft den Tragerang weiterhin über den bestehenden Vergleich.

Bei Fähigkeitenquellen gelten vorhandene Rangwerte, z. B. 400 und 800 Gold für F- und E-Steine. Fehlt der Rangwert, wird der Grundwert mit dem Quadrat des bestehenden Rangfaktors skaliert. Das ist eine Bewertungsannahme des Experiments. Ein bestätigter Angebotspreis bleibt maßgeblich. Jeder neue reguläre F-Erstpreis durchläuft die kanonische Preisprüfung. Ein belegtes Gegenangebot für das gleiche Stück am selben Ort kann ihn ablösen. Bei einem S-Schwert mit belegten 60 Gold bleibt es bei 60 Gold. Eine eigenmächtige Neuberechnung beim Kassenabschluss findet nicht statt.

Die [Regeln am Tresen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/src/v4/counter.js) verwenden die vorhandenen Siedlungsgewerbe. Ein Händler mit öffentlicher Tätigkeit als Aufkäufer von Monsterteilen ist auch an einer frei erzählten Börse erkennbar. Ein passender Ort kann vorhandene Tags wie `trade:smith` oder `trade:apothecary` und optional `trade-rank:D` tragen. Das sind mögliche Anschlüsse an die Ortsdaten. In dieser Runde wurde kein Kartenort geändert. Namen allein, versteckte Fakten oder ein beliebiger Passant im Laden reichen nicht.

## Einnahmen aus Monsterteilen

Die [Wirtschaftsstudie 276](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) nahm für die Progressionsrechnung 75 Prozent des Materialwerts an. Der alte Tresen halbierte jede Einheit und rundete ab. Bei einem Stückwert von drei Gold blieb dadurch nur ein Gold. Zum Vergleich wurden fünf archivierte Verläufe neu ausgewertet.

Pro Verzeichnis wurde die längste JSONL-Datei verwendet, um überlappende Snapshots nicht zu addieren. Gezählt sind einmal pro Objekt-ID die erzeugten Ressourcen mit `material`, `source.how = loot` und positivem `value_gold`, jeweils in erzeugter Menge. Der Vergleich unterstellt, dass sämtliche Stücke frei verkauft werden könnten. Er beschreibt ein Erlöspotenzial vor Verbrauch, Abgabe, Bindungen und Teilung. Die letzte Spalte summiert tatsächlich positive Gildengutschriften des Spielers. Für die damaligen Spielstände wurde nichts nachgebucht.

| Archiv | Stück | Richtwert | Bisher ½ | Probe ¾ | Gilde |
|---|---:|---:|---:|---:|---:|
| [12.12. · 025145](../../testrun_10b/user-20261212-025145-287/) | 19 | 72 | 33 | 57 | 240 |
| [12.12. · 092111](../../testrun_10b/user-20261212-092111-287/) | 2 | 11 | 5 | 8 | 315 |
| [13.12. · 083903](../../testrun_10b/user-20261213-083903-288/) | 29 | 107 | 53 | 83 | 555 |
| [14.12. · 180151](../../testrun_10b/user-20261214-180151-290/) | 14 | 26 | 17 | 24 | 205 |
| [15.12. · 024428](../../testrun_10b/user-20261215-024428-290/) | 4 | 14 | 7 | 12 | 120 |
| **Summe in Gold** | **68** | **230** | **115** | **184** | **1.435** |

Durch die Rundung ergeben sich effektiv 80 Prozent des Richtwerts. Der Mehrerlös von 69 Gold entspricht rund 4,8 Prozent der Gildenzahlungen. Er liegt über dem Preis zweier Heiltränke und knapp unter dem einer feinen F-Kettenrüstung. Der unmittelbare Gewinn wächst also spürbar. In dieser Stichprobe bleibt die Gilde der wesentlich größere Einkommensanteil. Die wenigen frühen Kampagnen sagen wenig über die späte Progression aus.

Reale Abschlüsse zeigen erhebliche Streuung. Am 14.12. in Nachricht 67 brachten ein Wolfsfell und zwei Zähne 18 Gold bei 12 Gold Richtwert. Die Probe ergäbe 10 Gold, vorher 6. Die Lose zu 36 Gold vom 12.12. und 49 Gold vom 15.12. enthielten zusätzlich besondere Trophäen. Die ältere Studie nennt sogar 352 Kupfer für Material im Wert von 11. Solche Paketpreise eignen sich kaum für einen allgemeinen Verkaufsfaktor. Als Gegenprobe brachten fünf einfache Gegnerwaffen am 15.12. zusammen nur 5 Gold bei 80 Gold Profilwert. Ein pauschaler Halbwert könnte den Erlös in diesem Extremfall auf 40 Gold heben. Diese Differenz sollte die nächste Spielprobe gezielt beobachten.

Der automatische Ankauf begrenzt die Basis auf den kleineren Wert aus Richtwert und nachgewiesenem eigenem Stückpreis. Monsterteile werden mit ¾ multipliziert und kaufmännisch gerundet, andere Waren mit ½ und abgerundet. Pro positiv bewerteter Einheit gilt mindestens ein Gold. Ein- und Zwei-Gold-Teile können damit bei Material zum Einstand zurückgehen. Eine Buchung unter einem Gold pro Einheit oder ohne belastbaren Wert erzeugt kein neues automatisches Gebot. Bei Käufen speichert der vorhandene Kauf- oder Übergabevorgang den abgerundeten Stückpreis auch für Teilstapel. Ein für sieben Gold ausgehandeltes S-Stück bringt beim nächsten passenden Händler höchstens drei Gold im Versuch. Diese Sicherung gilt für automatische Gebote. Eine erzählte Sondervereinbarung bleibt ein eigenständiges Angebot.

## Gegenprobe an echten Händlerbesuchen

Der erste Durchlauf auf `fc5c3e79` fand den Schmied, übersah aber vor der Preisnennung zwei frei erzählte Aufkäufer. Bei beiden war nur der Beruf `trader` bekannt. Im ersten Laden konkurrierte das Wort „general“ mit der ausdrücklich beschriebenen Spezialisierung auf Felle. Im zweiten konkurrierte ein Schmiedeschild mit den abgebildeten Hauern und Fellen. Der Abschlussstand erkennt bei einem bekannten Händler eine ausdrücklich benannte Handelstätigkeit mit Material oder mehrere konkrete Materialbezeichnungen. Die Prüfung verwendet die Gewerbewörter aus den Siedlungsregeln. Ein einzelnes mehrdeutiges Schild genügt bei konkurrierenden Treffern nicht.

Für jede Zeile wurden zwei unabhängige Kopien des ursprünglichen Chatverlaufs vor dem jeweiligen Nachrichteneintrag gefaltet. In jeder Kopie wurde einmal der komplette aktuell angebotene Bestand angenommen. Der erste Betrag erfasst alle geeigneten Stapel am Tresen, der zweite das später erzählte Los. Dadurch kann sich auch die Zusammensetzung unterscheiden.

| Archiv und Fall | Vor der Preisnennung | Nach dem Gebot | Ergebnis |
|---|---:|---:|---|
| 14.12. · Fellhändler | vor M65 · 24 Gold | vor M67 · 18 Gold | Das erzählte Gebot gilt für das kleinere Wolfslos. |
| 15.12. · Laden mit zwei Schildern | vor M73 · 12 Gold | vor M75 · 49 Gold | Das bestätigte Gesamtgebot umfasst zusätzlich eine Trophäe. |
| 15.12. · Schmied | vor M79 · 40 Gold | vor M81 · 5 Gold | Die fünf Waffen behalten das niedrigere erzählte Gesamtgebot. |

Bei allen sechs Abschlüssen entsprach die Goldänderung exakt dem angezeigten Betrag. Die Engine lieferte eine lokale Quittung, ohne Modellaufruf und ohne Fehler beim Falten der Ereignisse. PULSE war dafür kontrolliert geschlossen. Die Originalverläufe blieben unverändert.

## Buchungsweg und Grenzen

1. Die [Auswahl](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/src/trade_input.js) referenziert Anbieter, Ort, Angebots-ID, Zeilen-ID und Menge. Zwei Zeilen namens `l1` aus verschiedenen Angeboten bleiben unterscheidbar. Bestände und Geld kommen aus dem gefalteten Spielstand. Die Oberfläche speichert nur den unbestätigten Entwurf samt Revision.
2. Beim Senden werden Betrag, Text und Auswahl erneut rekonstruiert. Ein Korb mit Vertragswechsel, veralteter Revision, überlappenden Objekten, fehlendem Geld oder ungültiger Menge scheitert. Eine Anfrage, freie Ergänzung oder Verhandlung darf keine stille Bestätigung auslösen.
3. Der [Handler](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/src/v4/commands.js) spielt die regulären Annahmen zuerst auf einer privaten Kopie durch. Auch die temporären Buchungsmerker und projizierten Angebote bleiben dort, bis alle Belege stimmen. Erst dann gehen Ereignisse ins normale Log. Verfällt das zweite Gebot durch das erste, gehen beide zurück. Ein Spielerzug kann mehrere `transaction.completed` enthalten.
4. Eine lokale Quittung erfordert einen vollständig aufgelösten Zug, passende Einzelbelege, ruhigen PULSE und keine offenen Folgen. Andernfalls läuft die erzählte Fortsetzung mit dem bereits gebuchten Geschäft. Bei wiederholten Absichten gilt weiter der Wiederholungsschutz.
5. Der Nachschub liest den Zeitpunkt des letzten Verkaufs aus der Angebotsgeschichte. Nur ein ausverkauftes Standardlos am gleichen Ort und beim selben Verkäufer wird erneut angeboten. Preise und Stückzahl kommen aus dem jüngsten geeigneten Los. Bedingte, individuell vorgezeigte, abgelöste und nicht eindeutig teilbare Posten eignen sich dafür nicht. Ohne jemals belegtes Los entstehen keine erfundenen Pfeil- oder Reiseartikelpreise. Der Testknopf **+24 h** existiert ausschließlich im Prüfstand.
6. Getragene, im Questbezug stehende, markierte oder erlösgebundene Gegenstände, die Gildenplatte und fremdes Eigentum sind vom automatischen Ankauf ausgeschlossen. Ein altes Kaufobjekt ohne belegbaren Stückpreis bleibt beim Gespräch. Das gilt auch für unbekannte Sondergegenstände. Gemischte Sonderverträge und unteilbare Paketpreise bleiben auf dem Einzelweg. Ein aktuelles Gebot blockiert parallele automatische Gebote derselben Person. Ein verbindliches Gesamtgebot ohne Einzelpreise lässt sich in der Einzelansicht als Ganzes direkt annehmen. Es wird weder auf Stückpreise verteilt noch mit anderen Geboten verrechnet.

## Prüfprotokoll zum Abschlusscommit

Alle Abschlussläufe verwenden `0c17b4f766ffc5d3c6088d71f807ee9d72190d1a` aus dem Experimentbranch. Die beiden vollständigen Läufe begannen und endeten mit genau diesem HEAD. Gezählt sind die Tests der einzelnen Läufe. Der gezielte Lauf enthält Überschneidungen mit den vollständigen Profilen.

| Prüfung | Ergebnis |
|---|---|
| `npm run test:core` | 4.222 Tests in 430 Dateien, 0 Fehler, 0 übersprungen |
| `npm run test:ui` mit System-Chromium | 457 Tests in 81 Dateien, 0 Fehler, 0 übersprungen |
| Gezielt mit Node und Playwright | 288 Tests, 0 Fehler, 0 übersprungen |
| Archivkopien | 5 Verläufe für den Preisvergleich, 6 zusätzliche Buchungen bei kontrolliert geschlossenem PULSE |
| Offline-Prüfstand | 11 Szenarien, Wechsel zwischen Läden, Zeitsprung, Rücknahme, Neustart, mobile und breite Darstellung |
| Isoliertes SillyTavern 1.19.1 | 10 Prüfmerkmale erfüllt. 7 Geschäfte in 7 Zügen, 9 Vertragsbelege, 0 Modellanfragen in den gemessenen Geschäften. |

**Engine.** Ein Kauf aus sieben getrennten Angeboten F bis S buchte alle feinen Schwerter in einem Zug. Ein Mengentest setzte sieben Stapel zu je 900 Einheiten plus das bestehende Testinventar um. Zwei echte Gebote lassen sich zusammen annehmen. Wenn das erste Gebot die Grundlage des zweiten aufhebt, bleiben sogar die zuerst berechneten Geld- und Besitzbewegungen aus. Der Nachschubtest unterscheidet 1.439 und 1.440 Minuten, prüft den erneuten Kauf und vergleicht den Restbestand nach erneutem Laden. Weitere Gegenproben betreffen Mindestwerte, Preiswechsel, zu wenig Gold, Fremdbesitz, Doppelklick, manipulierte Auswahl, Anprobe, ruhigen und offenen PULSE, Freitext, Edit, Swipe, Regenerate und Wiederaufnahme.

**Browser.** Anprobe und Wirkungsvergleich blieben erhalten. Der Test legt zwei Rüstungsangebote ein, filtert eines aus der sichtbaren Liste und bestätigt trotzdem nur einmal den angezeigten Gesamtbetrag von 160 Gold. Hinzu kommen Stein und Unterricht für 890 Gold sowie ein vollständiges Paketgebot ohne Einzelpreise. Die Bühnenprüfung deckt 1.440 × 900, 980 × 640, 740 × 520 und 360 × 740 ab. Die eigenständige HTML-Datei lief zusätzlich über einen lokalen HTTP-Server mit 1.366 × 812 und 390 × 844. Die eingebettete Hintergrundgrafik schließt auch die Ansicht nach der letzten Behandlung ein.

**SillyTavern.** Der [Messdatensatz](ST-Proben.json) enthält für jede Buchung den tatsächlichen Restbeutel und die Zahl der Transaktionen. Der Lauf umfasst Stabanprobe und Kauf, Rückverkauf, 120 Zähne und fünf Felle, Doppelkauf in der Rüstkammer, Stein mit Unterricht, Sofortheilung von 25 auf 49 HP und einen gemischten Trankkauf. Die sechs Hauptfälle wurden nach dem Laden erneut verglichen. Im Heilungsfall war das einzige Angebot anschließend verbraucht. Freitext blieb ein Entwurf. Die Umgebung verwendete eine markierte lokale Testinstallation mit Mock-Diensten. Es gab keine kostenpflichtigen Modelltests.

**Korrekturen während der Prüfung.** Bei der ersten Probe wechselten echte Herbergs- und Rationsfälle zum Tresen. Die Browserprüfungen decken jetzt zusätzlich den weiterhin erreichbaren ursprünglichen Einzelweg ab. Eine Testfigur für Unterricht brauchte ein vollständiges Charakterblatt. Bei historischen Testzuständen ohne Uhr bleibt der Verkaufszeitpunkt leer. Eine bisherige Core-Erwartung verlangte ausdrücklich F/E im Extraktor. Die Gegenprobe verlangt jetzt F bis S und in einem separaten Testinhalt zusätzlich SS. Ein zwischenzeitlicher Speicherengpass in der lokalen Testumgebung wurde vor den Abschlussläufen behoben.

### Wiederholen

[Archivskript](pruefe-archiv.mjs) und [erfasste Werte](Archivproben.json) gehören zusammen. Das Skript liest die unveränderten Archive auf main und importiert den Engine-Code aus einem getrennten Checkout des oben genannten Commits. Node 24, Playwright und Chromium waren für die Prüfungen verfügbar. Die Pfade im Beispiel stehen für die beiden lokalen Arbeitsverzeichnisse.

```sh
cd "$MAIN"
node recherche/AVERETH_HANDEL_291/pruefe-archiv.mjs "$EXPERIMENT/avereth-engine"

cd "$EXPERIMENT/avereth-engine"
git rev-parse HEAD
npm run test:core
npm run test:ui
node --test tests/ui/stage_guild.test.js tests/v4/*trade*.test.js tests/v4/*gear*.test.js \
  tests/v4/arch1_offers.test.js tests/v4/patch72_items.test.js \
  tests/v4/user29_ap2_paid_treatment.test.js tests/v4/stage_guild_routine.test.js \
  tests/v4/rank_content262.test.js
node tools/counter_lab.mjs /tmp/Avereth-Handel.html
```

Die HTML-Erzeugung nutzt esbuild. Optional nimmt sie als zweites Argument den Pfad zum JS-Einstieg von esbuild an. Für die ST-Probe wird die Funktion aus [stage_counter.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a/avereth-engine/tools/st_live/stage_counter.mjs) an `runPlaytest` aus `tools/st_live/stage_smoke.mjs` übergeben. Die Probe benötigt eine isolierte Installation und freie lokale Ports.

| Datei | SHA-256 |
|---|---|
| [ST-Paket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_HANDEL_291/Avereth-Handel-291-ST.zip) | `2bf259fe9804ed95cc44ff25079f37b323fd6186c16062f13c0acf88967b9af2` |
| [Prüfstand](Avereth-Handel.html) | `8e30cdec749f2339afe80c19dd6372ad1afa0905e7a7866869b1a64a057836af` |
| [Film](Handelsprobe.mp4) | `9fc44c26371516219704704dfdbb2de6b13b6eafeba1939c2325428133ed4895` |

Die 349 ZIP-Einträge wurden auf Lesbarkeit, eindeutige Pfade und Prüfsummen kontrolliert. Alle enthaltenen Engine-Dateien stimmen mit dem Experimentstand überein. Sämtliche im Commit geführten Dateien unter `avereth-engine/src` sind enthalten. Die Erweiterung behält ihre bisherige Versionsanzeige.

## Nächste Entscheidungen

Für das erneute GPT-Review sind vor allem die Preise für einfache Gegnerwaffen, die Rundung bei sehr billigen Materialien und das Zusammenspiel aus Festpreis und späterem Gebot interessant. Die persönliche Spielprobe sollte auch die Häufigkeit von Nachlieferungen und das Angebot eines städtischen Meisters prüfen. Feste Grundpreise für zuvor nie angebotene Reiseartikel, zusätzliche regionale Handelsregeln, neue Wirkungen von Getränken und eine weitergehende Wirtschaftssimulation wurden nicht eingeführt. Für eine reguläre Übernahme ist eine eigene Entscheidung erforderlich.
