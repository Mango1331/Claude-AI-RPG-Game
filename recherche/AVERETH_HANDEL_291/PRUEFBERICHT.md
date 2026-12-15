# Handelsprobe 291 · Technik und Entscheidungen

[Zur Spielprobe](README.md) · [Vollständiger Diff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/52a197ec1e58612e0ff33ba2f5db356296ed1939...d1d0c64d00959caaa29db70269b5f5c691898fc0) · [Ergebnisse in SillyTavern](ST-Proben.json)

## Befund am Ausgangsstand

Der bestätigte Bühnenstand `52a197ec` enthält die IV-Plus-Oberfläche und die direkte Gildenroutine. Die Handelsansicht kann bereits bindende Angebote, Mengen, Gebote und Fragen an den Händler verarbeiten. `tradeDraft` hält die angezeigten Konditionen fest. `offer.accept`, `bookPurchase` und `bookSale` prüfen und buchen. Eine ausdrücklich gewählte HUD-Aktion spart bereits die Planung. Die Antwort ging bisher auch bei einem einfachen Einkauf in die Erzählung. Der neue Weg spart in den geprüften ruhigen Fällen zusätzlich Erzählung und Extraktion.

Die [Ausrüstungslogik](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/items.js) kennt datierte F-Sortimente und Verkaufspreise. Andere Profile liefern Wertangaben. Monsterbeute hat ihren Richtwert aus [loot.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/loot.js). Bei der Bestandsaufnahme fand sich kein allgemein verbindlicher Rückkaufkurs. Die folgenden Annahmen gelten ausschließlich für diese Versuchsreihe. Die Inhaltstabellen blieben unverändert.

## Was kostet die Ware?

| Fall | Regel der Probe | Grenze |
|---|---|---|
| Bestehendes Angebot oder Gebot | Der festgehaltene Betrag hat Vorrang. | Bedingungen, unteilbare Gesamtgebote, Sondergegenstände und Dienste bleiben auf dem bisherigen Weg. |
| Schmiede, Rüstung, Bogenbau, Stäbe | Vorhandene F-Profile und Tageskennungen. Beispielsweise 140 / 260 / 480 Gold für drei Stabqualitäten. | Einzeln ausgestellte Artikel bleiben getrennte Angebote. Die Stufen werden aus der Engine bezogen. |
| Alchemie | Je fünf Heiltränke, Manatränke und Ausdauertränke zu 24 / 20 / 15 Gold. | Die vorhandenen Richtwerte werden im Versuch zu Stückpreisen. Ein endliches Los je Ort und Händler. |
| Reisebedarf und arkaner Handel | Zwei Ausdauertränke bzw. zwei Manatränke, sofern kein vorrangiges Sortiment besteht. | Kleine Beispiele. Steine, Lehrgänge und Sonderwaren erhalten keine neuen Preise. |
| Aufkäufer | Nur gewöhnliche freie F-Monsterressourcen. Je Einheit die Hälfte des Richtwerts, abgerundet, mindestens ein Gold. | Beim Richtwert von einem Gold entfällt der Abstand. Die Testwerte der Wolfsteile im Prüfstand dienen der Mengenprobe. |
| Eigener Rückverkauf | Die Hälfte des verbuchten Stückpreises, ebenfalls abgerundet mit mindestens einem Gold. | Nur geeignete ungetragene Ware mit Herkunftsnachweis vom selben Anbieter am selben Ort. Der Kaufpreis wird bei der Erzeugung am Objekt belegt. |

**Entscheidung vor Produktübernahme.** Ankaufskurs, Mindestbetrag und Verfügbarkeit müssen zur tatsächlichen Goldversorgung der frühen Kampagne passen. Insbesondere wäre ein hoher Massenankauf ein möglicher Beschleuniger der Progression. Für zusätzliche Tranklose gibt es keine automatische Nachlieferung. Die bestehende Datumslogik der F-Spezialisten bleibt erhalten. Es gibt keine regionalen Multiplikatoren, simulierten Händlerbudgets oder Lieferketten. Ortsbezug, sichtbare Rolle und tatsächlich erzählte Angebote tragen die Unterschiede. Die Berufs- und Ortsbegriffe sind bewusst begrenzt. Ein erzählter Markt allein legt keinen Händlertyp fest.

## Ablauf und Schutz

1. [counter.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/counter.js) und [trade_input.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/trade_input.js) prüfen Anwesenheit, bekannte Tätigkeit, Ort, bestehende Angebote und übertragbare Stücke. Die Ansicht zeigt eine Projektion. Ein Ladenbesuch, die Suche oder die Anprobe erzeugt kein Ereignis.
2. [Die Bühne](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/ui/stage/counter.js) speichert im offenen Buch die Auswahl. Der Korb gilt je Gegenpartei, Richtung und Angebot. Bei abweichender Revision oder geänderten Konditionen verfällt die Auswahl. Das Regal betont einzelne Stücke und Qualitätsstufen, die Liste bietet kurze Wege für Stapel. Das Gespräch bereitet eine Frage vor. Der Spieler kann sie ändern oder verwerfen.
3. [Die Anprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/ui/stage/counter-fit.js) übernimmt das Prinzip aus dem [Heldenatelier](../AVERETH_WERKSTATT_CHARAKTER/SAGA.md). Sie vergleicht eine Kopie des getragenen Platzes über `wornPiece`, `deriveCharacter` und `rawPower`. Die Gelenkfigur behält das Kampagnenaussehen. Gezeigt werden Änderungen der Rohkraft tatsächlich erlernter Angriffe und Einschränkungen nach Waffenfamilie. Gegnerabwehr, Munition, Reichweite, kritische Treffer und die konkrete Kampfsituation werden hier nicht simuliert. Der Kauf rüstet das Stück nicht automatisch aus.
4. Nur die ausdrückliche Bestätigung ohne Textzusatz nutzt den direkten Weg. Vor der Buchung werden Gegenpartei, Ort, Menge, Preis, Besitz, Verfügbarkeit und Deckung erneut geprüft. Bei einem neuen Los stellt [der normale Handler](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/commands.js) auf einer Zustandskopie das Angebot aus und verarbeitet es über den bestehenden Annahmepfad. Nur bei erfolgreicher Transaktion gelangen die Ereignisse zusammen in den Zug. Die [Buchungsfunktionen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/trade.js) führen Geld, Übertragung, Aufteilung und Restbestand. Es gibt keine zweite Kasse.
5. [Die Runtime](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/src/v4/runtime.js) prüft das Ergebnis nach der Mechanik. Nur ein eindeutig gelöster Vorgang mit einem passenden Beleg und ruhigem PULSE schließt lokal ab. Der vorhandene Wiederholungsschutz bleibt gültig. Offene Ereignisse, Kampf, ausstehende Antworten und weitere Bedingungen verhindern die lokale Quittung. Ein ruhiger Abschluss öffnet den Tresen für den nächsten Kauf. Die Münzbewegung blockiert keine Eingabe.

## Geprüft

| Prüfung | Ergebnis |
|---|---|
| Core | 4.209 von 4.209, 430 Dateien. |
| UI | 457 von 457, 81 Dateien. Im ersten Lauf konnten 21 ältere Browserfälle den erwarteten Playwright-Browser nicht starten. Der vollständige Wiederholungslauf verwendete den installierten Chromium. |
| Gezielte Abnahme | 191 von 191, einschließlich zehn neuer [Engine-Proben](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/tests/v4/stage_trade_routine.test.js), Gildenroutine, Handelsregressionen und [Browserprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/tests/ui/stage_guild.test.js). Die Gruppen überschneiden sich mit Core und UI. |
| Browser | 1440 × 900, 980 × 640, 740 × 520 und 360 × 740. Zusätzlich Offline-Prüfstand bei 1366 × 812 und 390 × 844. Suche, Filter, Listenwechsel, Anprobe, Mengenlimit, Unterdeckung, Warenkorb, Entwurf, Doppelklick und veraltete Revision. |
| [ST 1.19.1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/tools/st_live/stage_counter.mjs) | Installierte Erweiterung, lokale Testantworten. 380 → 240 → 310 Gold bei Kauf und Rückverkauf, 380 → 655 beim Beuteverkauf, 380 → 296 beim Trankkorb. Null Modellanfragen für alle vier Buchungen. Nach dem Wiederladen blieb der Beleg erhalten. Der Gesprächsentwurf löste weder Zahlung noch Anfrage aus. |
| Revision und PULSE | Serialisierung und erneutes Falten, geschützter Edit, Swipe und Regenerate über die Runtime. Eine veraltete Eingabe bucht nicht erneut. Geänderte Preise und Gegenangebote verdrängen die alte Auswahl. Erzwungenes offenes Fenster mit lokaler Antwort und Extraktionsattrappe ergab genau einen Kauf. |

Der Core-Durchlauf begleitete die Entwicklung. Die abschließenden Änderungen an Mengenfeedback, Warenkorberhalt und Bedrohungsprüfung wurden über die gezielten Tests und die installierte ST-Probe nachgeprüft. Keine bezahlten Modelltests. Die Prüfszenen erweitern eine vorhandene Stadtsequenz um kontrollierte Händler-, Beute- und Geldereignisse. Im ST-Bild bleibt deshalb rechts der ursprüngliche Gildentext sichtbar. Die Geschäftsbezeichnungen und Kostüme sind Bühnenbeispiele.

### Wiederholen

Im Verzeichnis `avereth-engine` des Versuchsbranches mit dem Projekt-Node und eingerichtetem Playwright die folgenden Befehle verwenden. Der Standalone-Bau benötigt zusätzlich esbuild. Das Spiel benötigt diese Bauabhängigkeit nicht.

```sh
npm run test:core
npm run test:ui
node --test tests/ui/stage_guild.test.js tests/v4/*trade*.test.js tests/v4/stage_guild_routine.test.js
node tools/counter_lab.mjs Avereth-Handel.html
```

Für die veröffentlichte HTML-Datei wurden drei vom Bundler als mehrzeilige Zeichenketten geschriebene Trennzeichen gleichwertig mit `\n` maskiert. So bleiben die Leerzeichen in der Zeichenkette erhalten und die Git-Prüfung findet keine Leerzeichen am Zeilenende.

Der [isolierte ST-Prüflauf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d1d0c64d00959caaa29db70269b5f5c691898fc0/avereth-engine/tools/st_live/stage_counter.mjs) ist ein Callback für `runPlaytest` aus `tools/st_live/stage_smoke.mjs`. Er setzt die markierte ST-Testsandbox voraus. Der HTML-Prüfstand nutzt dieselbe lokale Runtime mit fest geschlossenem PULSE. Direkte Datei-URLs sind im verwalteten Prüf-Chromium gesperrt. Die bereitgestellte Datei funktionierte über einen lokalen HTTP-Server ohne externe Ressourcen. Der Film zeigt die Prüfstandsklicks mit nachträglich eingeblendeten Klickmarken, 426 Einzelbilder bei 20 Bildern pro Sekunde.

Das ST-Paket enthält 349 Dateien. ZIP-Integrität, interne Prüfsummen und die enthaltenen Engine-Dateien wurden mit dem Branch abgeglichen. SHA-256 des ZIP ist `d8275071e1b6498171b341afdb70650bf53fe1d9e5ff3f702128847bb3e5b502`.

## Dienste für eine spätere Entscheidung

| Bereich | Bereits vorhanden | Noch festzulegen |
|---|---|---|
| Übernachtung | Bezahlte Unterkunft und Rast sind getrennt erfasst. | Gültigkeit und Preis je Ort, Beginn der Rast und Unterbrechungen. |
| Essen und Trinken | Bezahlte Mahlzeit, tragbare Portionen und Verderb. | Sofortverzehr oder Mitnahme, Einheiten, Zeit und Preis. |
| Standardheilung | Behandlung, Patient, bezahlter Anspruch und Schutz vor mehrfacher Behandlung. | Verbindliche Gebühren und Zugang. Der Trankkauf löst keine Behandlung aus. |
| Munition | Verbrauch und Bestandsprüfung im Kampf. | Anerkannte Packungsgröße, Nachschub und sichere Zuordnung zum Munitionsbestand. |
| Skill-Stones und Unterricht | Quellenprofile, Gildenhandbücher, Trainingsansprüche und Lernvoraussetzungen. | Welche Quellen gewöhnlich sind, Lehrerzugang, Verfügbarkeit und Preis. Lernen bleibt ein eigener Vorgang. |

Für diese fünf Bereiche wurden keine neuen Mechaniken eingeführt. Als nächste Gegenprobe bietet sich ein bereits bezahlter Unterkunftsanspruch mit anschließender ausdrücklicher Rast an. Eine Freigabe dafür steht aus.
