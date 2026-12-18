# Avereth · PULSE II

<a id="integration"></a>

## Integration auf A0 .314

**[Produktcommit `10653b2d6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/10653b2d6259a4f5f8efd0e5dc161f60a11a3115)** · 18.12.2026 · [ENT-519](../../ideenregister/REGISTER.md#ent-519) · [Prüfergebnisse](abnahme-314.json)

Auf ausdrücklichen Nutzerauftrag wurde der [Korrekturstand `75747b714`](#abschlusskorrektur) auf A0 .313 `6a0d35d2b` übernommen. Der Merge enthält die 51 Begegnungsfamilien, die Weltprüfung, die Tests und das Offline-Katalogwerkzeug unverändert. Gegenüber dem Experiment unterscheiden sich nur Versionsangaben und README. Abschnitt 6 dokumentiert den unabhängigen GPT-Gegenreview zum ersten Kandidaten. Ein gesondertes GPT-GO für den Korrekturstand ist hier nicht dokumentiert.

| Abnahme auf dem sauberen Produktcommit | Ergebnis |
|---|---|
| `npm run --silent test:release -- --json` | 1.088/1.088 in 162 Dateien, 93,2 s. Keine Ausnahmen, Abbrüche, übersprungenen Tests oder TODOs. |
| `npm run --silent smoke:st:isolated` | `campaign_current` mit SillyTavern 1.19.1 und lokalem Testanbieter, 80/80 in 177 s, null Seitenfehler. |

Die technische Abnahme umfasst keine natürliche Modellprobe. Die Integration betrifft ausschließlich A0. Die persönliche Installation blieb unberührt. Für ein lokales Update von .313 den Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Die [Anbindung an das Adventure Simulation Lab](SCHNITTSTELLE.md) und die Feinabstimmung folgen separat.

## Forschungsstand vor der Integration

**Abschluss der fünf Etappen** · [Experimentcommit `911d3f874401d8bda50152b0e04a2fee25e195a9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/911d3f874401d8bda50152b0e04a2fee25e195a9) · [Gesamtdiff zu A0](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9...911d3f874401d8bda50152b0e04a2fee25e195a9). Version und Modellverträge von .313 bleiben bestehen.

**Direkt zur Sichtung** · [Sieben Reisen durch Avereth](KATALOG.md) · [Originalhinweise und Messwerte](STICHPROBE.md) · [Adventure Simulation Lab](SCHNITTSTELLE.md)

44 Familien erschienen in 478 offenen Hauptfenstern. Auf 504 Reiseanfängen gab es in beiden Versionen dieselben 103 Halte. Der Unterschied liegt im Geschehen. Ein Frostwurm kann an seiner Reviergrenze umkehren oder aus dem Schnee vorschnellen. Zwei Gastgeber in Cinder Throne streiten darüber, wer für die nächste Mahlzeit zuständig ist. Auf dem Weg nach Matwick können ausgerechnet die letzten drei Minuten durch Schilfschleime versperrt sein.

## 1 · Bestandsaufnahme

Remote zu Beginn am 18.12.2026 · main `20bad54f380f745ce7289c1b31f51005137894e5`, freigegebenes A0 .313 `6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9`, Adventure Simulation Lab `9edd867e21a6c80e6360173b8bf1dad5aaf1c707`. Der Experimentbranch wurde von diesem A0 abgezweigt. Der lokale Dokumentationsstand .295 war überholt.

- `src/v4/pulse.js` prüft Ausschlüsse und Chance. Auf kartierten Wegen liefert `road_exposure.js` je 45-Minuten-Intervall einen Kandidaten nach dem Start und bis einschließlich zum Ende der Reise. Nur tatsächlich erreichte Fenster zählen im Fold (`domain.js`). Ein Zug hat eine primäre Entscheidung. Bei Gefahr oder versperrendem Hindernis endet die Vorhersage. `routes.js` und `world.js` besitzen Passage und Zeit. Rast, Wache und Dungeon haben eigene Schutzregeln.
- Sieben grobe Arten steuern bisher Halt und Schutz. Die meist ortsunabhängigen Anregungen aus `rules.pulse.cues` enthalten unter anderem Handel, Spur und Streit. Bei Gefahr bleibt die Gruppe weitgehend dem Erzähler überlassen. Die erste lokale Art am Weg ist bisher ein möglicher Hinweis.
- `geography.js`, `habitats.js` und `population.js` verbinden 98 Landschaften, 392 Teilgebiete, Jagdprofile und gebuchte Vorkommen. Auf der Straße darf nur ein besuchtes Habitat eine benannte Population liefern. Eine Gebietsdurchfahrt erteilt kein Wissen. `hint_slot.js` führt bekannte Figuren mit versionsgebundenem Anlass wieder ein. Keine zweite Personendatei.
- Aus [Questfamilien](../AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) übernehmen wir die Kombination aus Voraussetzung und spielbarer Situation. [WELT-34](../../ideenregister/REGISTER.md#welt-34) bleibt Zukunftsmusik. Ein Gespräch stiftet keinen Krieg oder politischen Zustandswechsel.
- [journey](../AVERETH_ADVENTURE_SIMULATION_LAB/04_REISE.md) ruft bereits `roadPulse` auf, wählt Gegner danach noch per Labortabelle. Hier sollen aus derselben Produktentscheidung auslesbare Daten entstehen. Das Labor bleibt unberührt.

**Gesichert** · `5cfe65bf13ea60d261169fe046b2b3cc8fab59e6`. Referenz über 504 Reiseanfänge (7 echte Wege × 3 Uhrzeiten × 24 Seeds), inklusive ruhiger Reisen. Vergleich der Minuten, Fenster, Grobarten, primären Chance, Wurf, Tagesphase und Halte. `npm run test:quick -- pulse_ii stage_road_pulse` 11/11.

## 2 · Begegnungslabor

`1680167378ea3c964c099c216a648cf3a3161b90` · Die Daten in `src/v4/pulse_families.js` wurden zunächst ohne Laufzeitanschluss gesichert. Syntax, eindeutige Schlüssel und Varianten für Valedorn Crown und Ashen Scale Dominion geprüft. Je 70 mögliche Texte vor den örtlichen Einschränkungen.

**Auswahlversuch.** Aus zwölf allgemeinen „meeting“-Familien passen im städtischen Innenraum ohne Tierbeleg sechs. Ein freier Textpool würde dort etwa Herden oder Spurensucher im Gelände zulassen. Ein Wald ohne belegte Population erlaubt sieben, darunter Feldkunde. Deshalb erst die Orts- und Verhaltensbedingungen anwenden, dann zulässige Familien gewichten, erst zuletzt Motive variieren. Mehr Textvarianten sollen einer Familie kein höheres Gewicht verschaffen.

**Sichtung.** Ein vorgeblicher Wegezoll ist als Gefahr mit Verhandlungsspielraum brauchbar, als automatische Abbuchung unzulässig. Der Fund einer einzelnen Kerbhälfte wirft eine Frage auf, ohne einen Gegenstand zu schenken. Zwei Haushalte im Dominion zanken sich darum, wer den Gast bewirten darf. Das trägt eine andere Szene als eine menschliche Wache im Schuppenkostüm. Für die seltene Sternenspalte bleibt nur ein Blick, kein Artefakt. Eine automatische Wiederkehr namentlicher Helfer würde mit dem bestehenden Hinweisplatz konkurrieren und entfällt.

## 3 · Gemeinsame Architektur

`fb0d55f23adebdb3406da1827ab4c47538f4d656` · Die bestehende Entscheidung über Chance, Grobart und Halt bleibt maßgeblich. Eine engere Familie muss zu dieser Entscheidung passen. Erst dann bestimmen regionale Gewichte, lokale Population und Gruppenrahmen die konkrete Szene. Die zusätzlichen Schlüssel family, population, size und variant stammen aus dem jeweiligen deterministischen Fenster. Kein Verbrauch des Kampfwürfelstroms.

Die Erinnerung benutzt denselben Vierer-Rückblick wie die Grobarten. Auf der Straße vermerkt die Prognose alle offenen Familien nach Minute. Erst die Buchung des zurückgelegten Teils schreibt sie in den Rückblick. Die wichtigste Begegnung ersetzt die bisherige generische Anregung im Erzählerkontext. Ältere Unterwegs-Ereignisse erhalten wenige Worte im bestehenden Straßenhinweis. Frühere Begegnungen, Wache, Wiederkehr und gesuchte Kontakte behalten ihre Wege.

**Prüfung** · Ein erster Lauf zeigte bei Seed 667 am besuchten Ufer eine Übergewichtung der Banditen durch das Handelsgewicht. Dessen Wirkung auf Räuber ist jetzt begrenzt, belegte Fauna bekommt innerhalb von Gefahr mehr Gewicht. Im Originalfall bleibt der Flussschleim erreichbar. In einem weiteren echten Seed-Fenster akzeptiert die Weltverarbeitung den vorgesehenen Wolf, weist Bär und überzähligen Angreifer ab. Ohne Antwort gibt es keinen automatischen Kampf. `npm run test:quick -- pulse_ii stage_road_pulse stage_routes b278_camp spielerhoheit` 98/98.

## 4 · Regionen

`b7a5fe8ab320c5dbf43c00c57a0bb0c155c31a8e` · Die vier Grundprofile gewichten Menschenreiche eher nach Handel und öffentlichen Diensten, Monsterreiche nach Gemeinschaft, den Norden nach Ortskenntnis und Tierwelt, den Süden nach Handel und Gemeinschaft. Abweichungen folgen den Beschreibungen im Atlas.

| Land | Schwerpunkt der Situationen |
|---|---|
| Valedorn Crown | Holzmarken der Flößer, Wachs, Strömungen und Fässer |
| Caelreth | Gewichte, Linsen, Sternwarte und Fährpflicht für einen Mast |
| Duskreach | Weiderechte, Steinbrüche, gehärtete Häute und Signale der Forts |
| Ashen Scale Dominion | Gastmahl, Töpferton für Eide und aufsteigender Dampf aus Felsspalten |
| Verdant Fang Court | Gäste im Wechsel, geborgene Federn, Zeichensprache und Rindenfasern |
| Rimewall Wilds | Tauwerk, Treibholz, Pflegefamilien und Wärme unter dem Schnee |
| Saltgrass Downs | Auslosung von Schattenplätzen für die Herden, Lagerplatz, Wolle und Solefilter |

Stadt, Sitz der Macht, Dorf, Straße und Innenraum steuern den Rahmen. Die fünfzehn Biome liefern acht Gruppen von Geländespuren, z. B. umgedrehte Harzschalen im Wald, ein Streifen Getreide entlang der alten Feldgrenze oder ein verlegter Muschelpfad am Ufer. An der Grenze gilt die ausgeschilderte Straße. Ein abweichendes Nachbarpolygon liefert dort keine fremde Art. Ohne präzise Kartierung wird kein Zwischenort erfunden.

**Prüfung** · `npm run test:quick -- welt` 130/130 in 22 Dateien. Bedingte Stichproben aller 392 Teilgebiete und 107 Siedlungen über alle zulässigen Grobarten, acht Seeds je Kombination. Geprüft wurden Landesbezug, Siedlungsschutz, gültige Population, Stufenband, Einzelgänger und Gruppen. Bei jeweils 200 offenen Begegnungen am gleichen Habitat kommt auf dem Handelsweg häufiger Handel vor, auf dem Pfad häufiger Fauna. Nacht, hohe Gebietsexposition und jüngste Wiederholung wirken in der erwarteten Richtung. Das sind Auswahlproben, keine Schätzung realer Kampagnenraten.

## 5 · Gezielte Abnahme

### Welche Entscheidungen entstehen?

| Grobart | Familien im Experiment | Spielraum |
|---|---|---|
| meeting | relay, salvage, survey, watch, guest, exchange, neighbours, fieldcraft | Einer Übergabe beiwohnen, ein Angebot prüfen, Hinweise oder Gastrecht erfragen, freiwillig helfen |
| meeting mit Population | crossing, migration, standoff, parley, mimic | Rückzug beobachten, einer Herde Raum lassen, Grenzsignale beantworten oder ein Ritual erkennen |
| life | apprentice, hearth, public, custom | Ein Handwerk beurteilen, beim Tischgespräch zuhören, einem Brauch beiwohnen |
| trouble | turns, switch, surety, claim | Zeuge sein, sich heraushalten oder vermitteln. Niemand greift zuerst an oder zieht Geld ein. |
| trace | landmark, remnant, signal, mislaid, cold_camp, sign | Geländeveränderung, örtlicher Überrest, Wegzeichen, verlorene Kerbhälfte, Lager oder Tierzeichen. Der Fund bucht keinen Besitz. |
| strange | echo, afterimage, memory, marvel | Akustische, optische und lokale Phänomene sowie ein seltener Blick auf ein Wunder |
| obstacle | washout, closure, rough | Die ersten beiden versperren den Weg, die dritte Variante bleibt passierbar. Der bestehende Hinderniswurf bestimmt dies. |
| danger | brigands, decoy, hunt, defend, encroach, undertow, spring, feint, vigil, raid | Verhandeln, umgehen, fliehen oder kämpfen, soweit die Lage es zulässt. Ein Angriff erfordert weiterhin die bestehenden Voraussetzungen. |

**Auswahl.** Das Experiment unterteilt die vorhandenen Grobarten. Die Platzierung hinter der Haltentscheidung erhält auch deren bisherige Häufigkeit. Eine Herde setzt mehrere mögliche Tiere eines passenden Körperbaus voraus. Ein Wesen ohne benannte Population kann auf einem verborgenen Straßenabschnitt als anonyme lokale Gruppe auftreten. Besiedlung, Handelsweg, Pfad, Wildnis, Gelände, örtliche Vielfalt, Gebietsexposition und Tagesphase verändern die Zusammensetzung. Typische Höchstgrößen folgen dem Vorkommen oder den Jagdgruppen des Contents. Kleine Gruppen sind durch die quadratische Verteilung häufiger. Für die neu bestimmten Banditen gelten vorläufig ein bis drei Personen. Stufe und Kampfwerte folgen den bestehenden Regeln.

**Wiederholung.** A0 sperrt bereits die letzte Grobart, wenn eine Alternative möglich ist. Deshalb genügt ein Faktor von 0,18 auf die Familie innerhalb der letzten vier Öffnungen. Eine harte zweite Sperre würde bei engen Lebensräumen passende Arten verdrängen. Keine Warteschlange neben dem bestehenden Gedächtnis. Die Variantenwahl erfolgt nach der Familienwahl. Ein längeres Variantenverzeichnis erhöht die Häufigkeit nicht.

**Kreative Korrekturen.** In einer Zwischenprobe hätten Geister Futterplätze verteidigt. Nun wiederholen sie harmlose Zeremonien oder bewachen verschwundene Schwellen. In der anschließenden Probe waren 62 von 111 feindlichen Hauptfenstern allgemeine Revierverteidigung. Nach Trennung von Anschleichen, Wasserangriff, Vorschnellen und Scheinangriff blieben 13 davon in defend. Die 111 Gefahren blieben bestehen. Auf trockenem Gelände dient ein rein regionales Wassertier aus der größeren Landschaft nicht als Ersatzpopulation.

**Schutz der Figuren.** Die Familie setzt weder Namen noch Anwesenheit fest. Eine bekannte Händlerin kann über die normale Identitätsauflösung wieder eintreten. Im Versuch blieb es bei einer Mera, ohne Zahlung, Bewegung oder Kampf. Die Welt prüft die spontane Angreifergruppe auf Rolle bzw. Population und Anzahl. Ein Gegenbeispiel zeigte, dass ein abgewiesener Träger mit dem Banditen durch die spätere NPC-Gruppenbildung doch in den Kampf gelangte. Die Gruppe berücksichtigt jetzt die zulässige Besetzung auch dort. In der Gegenprobe trat allein der Bandit ein. Auch drei gemeldete Banditen wurden bei nur einem zugelassenen Angreifer nicht zu drei Kämpfern. Die Autonomie bereits anwesender Personen, die Regeln für gezielt gesuchte Kontakte und Dungeonplätze bleiben bestehen.

### Direkter Vergleich mit .313

Dasselbe Werkzeug lief gegen einen separaten Export von `6a0d35d2` und auf dem Experiment. Für den Export wurde nur das Messskript übernommen. Von `avereth-engine` aus liefert `node tools/pulse_catalog.mjs` die [Stichprobe](STICHPROBE.md), mit `--json` die einzelnen Messungen. Für jedes Paar wurden Start, Ziel, Uhrzeit, Seed, Öffnung, Grobart, Halt, Zeitprüfungen, primäre Minute, Planminuten, Chance, Wurf und Tagesphase verglichen. **Keine Abweichung in 2.520 Paaren.**

| Kennzahl | A0 .313 | PULSE II |
|---|---:|---:|
| Reiseanfänge über sieben Strecken | 504 | 504 |
| Erreichte Fenster in diesen Prognosen | 1.794 | 1.794 |
| Davon offen, einschließlich früherer Eindrücke | 213 | 213 |
| Ohne Ereignis / nur im Vorbeigehen | 327 / 74 | 327 / 74 |
| Halt durch Gefahr / Hindernis | 83 / 20 | 83 / 20 |
| Ortsproben / offene Ortsfenster | 2.016 / 301 | 2.016 / 301 |
| Verschiedene Regiezeilen auf Reisen | 31 | 110 |
| Verschiedene Regiezeilen an Orten | 33 | 121 |
| Verschiedene Regiezeilen insgesamt | 63 | 226 |
| Mittlere Länge einer Regiezeile in Zeichen | 245,9 | 137,6 |

Die Zählung verwendet den exakten Rückgabewert von `eventCue` pro offenem Hauptfenster, einschließlich abweichender Tiere, Gruppengrößen und Formulierungen. Gemeinsame Zeilen zählen insgesamt nur einmal. Die Zeichenzahl erfasst weder den Gesamtprompt noch Modellverbrauch. Die 478 offenen Hauptfenster im Experiment teilen sich in 144 friedliche, 223 neutrale und 111 feindliche. Bei 71 von 83 Straßengefahren war die vorgesehene Gruppe einer benannten Population zugeordnet, zwölfmal waren es Banditen. Die Stichprobe setzt besuchte Teilgebiete voraus. Unbekannte Landschaften wurden separat auf Wissensschutz geprüft.

Die Zeitreihen sind gepaarte unabhängige Startzustände, keine fortlaufenden Spieltage. Die sieben Strecken starten je um 09:00, 19:40 und 23:00 Uhr mit Seeds 1 bis 24. Die 21 Orte erhalten je 96 Seeds mit rotierenden Startzeiten. Derselbe Seed kann an mehreren Orten dieselbe Öffnung erzeugen. So kamen alle 14 seltenen Wunder der Stichprobe mit demselben Seed 51 vor. Daraus lässt sich keine belastbare Seltenheitsquote ableiten. Die 103 Halte sind Entscheidungen bis zum ersten Stopp, keine 103 durchgespielten Kämpfe.

### Tests am Abschlussstand

| Prüfung | Eigener Befund |
|---|---|
| `npm run test:quick -- pulse_ii stage_road_pulse` vor dem Abschlusscommit | 18/18. Darunter echter Reisestopp, Fortsetzung nach Neuladen, gekoppelte Schritte, Abbruch vor dem prognostizierten Halt, keine doppelte Buchung, verborgene Geografie, NPC-Wiederkehr und Kampfbesetzung. |
| `npm run --silent test:release -- --json` auf sauberem `911d3f874` | 1.084/1.084 in 162 Dateien, 85,46 s. Kein Fehler, Abbruch, Skip, TODO oder Ausnahmefall. |
| Vergleich der 2.520 Paare und Katalog | Alle 44 Familien in dieser Stichprobe erreicht, 41 verschiedene benannte Arten in Gefahrenfenstern. Alle 20 Lesebeispiele auf Startminute, Seed und Familienkennung geprüft. |
| `npm run --silent smoke:st:isolated` auf `911d3f874` | `campaign_current` mit SillyTavern 1.19.1 und lokalem Testanbieter, 80/80, null Seitenfehler, 162 s. Beim ersten Anlauf war der npm-Cache während der Einrichtung nicht beschreibbar. Der vollständige Lauf nutzte einen separaten Cache. |

### Grenzen und Empfehlung

- **Gegenreview empfohlen.** Die Experimente und Schutzproben rechtfertigen den nächsten Prüfschritt. Keine Freigabe zur Übernahme. Auf dem Produktbranch wurden weder Code noch Versionen verändert.
- Die Stichprobe kennt alle Straßenorte und behandelt die angelegten Teilgebiete als besucht. In einer jungen Kampagne gibt es weniger benannte Tierkontakte. Fehlen Gebiet und Populationsbeleg ganz, bleiben bei Gefahr die ungebundenen Banditenfamilien. Als Näherung für hohe Dichte dienen mindestens drei lokale Profile oder ein Atlasrisiko ab vier. Individuen werden dafür nicht gezählt.
- Die Welt prüft die spontane Eröffnung und beschränkt die neue Angreifergruppe. Ein Erzähler kann weiterhin weniger Beteiligte, bloße Drohungen oder unpassende Umstehende schildern. Eine Ablehnung entfernt keinen schon beschriebenen Umstehenden aus der Welt. Die Zahl der festgelegten Gegner ist eine Obergrenze für den spontanen Angriff. Die Versuche ersetzen keine natürliche Prosa- oder Langzeitabnahme.
- Keine automatische NPC-Reise, Pflichtquest, neue politische Wahrheit, kostenlose Beute, zusätzliche Modellrunde oder neue Kampfregel. Bei einer vorbeiziehenden Gelegenheit entscheidet der Spieler erst später über eine Rückkehr. Die Engine reserviert keinen Händler für später.
- Dungeonfenster und die eigenen Ursachen einer Rastunterbrechung bleiben erhalten. Die Testvorgabe `rules.pulse.force` für Gefahr überlässt die Besetzung der geskripteten Szene. Die neuen Gefahrenproben verwenden reguläre Seeds. Keine archivierten Replayserien, keine kostenpflichtigen Modellanfragen und kein F/E-Finalbalancing.

### Prüf- und Integrationsplan

1. GPT prüft den vollständigen Diff auf dem festen Commit. Besonders wichtig sind das Abschneiden einer Mehrfachreise, anonyme Gegner, der Übergang vom Hinweis zur konkreten Figur und überzählige Mitglieder einer feindlichen Gruppe.
2. Nutzer sichtet den [Katalog](KATALOG.md) und entscheidet über Motive, Verbindlichkeit und Übernahme. Für das spätere Balancing getrennt die Begegnungsdichte und die Folgen einer Gefahr prüfen.
3. Erst bei Zustimmung den dann aktuellen A0-Stand abgleichen, die Änderungen zusammen mit den Tests übernehmen und eine eigene Produktversion vergeben. Bei verschobener Basis die Reise-, Welt-, Spielerhoheits- und Speicherfälle sowie die aktuelle isolierte Kampagne auf dem Integrationsstand prüfen.
4. Im Adventure Simulation Lab später die von PULSE bestimmte Gegnergruppe anstelle der bisherigen Laborannahme auswerten. Dann gezielt über Kosten, Ressourcen, Reisezeit, Solo- und Gruppenrisiko entscheiden.


## 6 · Unabhängiger GPT-Gegenreview (18.12.2026)

**Urteil: Architektur und Begegnungsfamilien grundsätzlich zur Übernahme empfohlen; gezielte Korrekturrunde vor der Integration.** Keine neue Grundlagenforschung, kein gegenwärtiges GPT-GO für einen Produktmerge und keine persönliche Spielfreigabe.

Geprüfter Produktkandidat: [`911d3f874401d8bda50152b0e04a2fee25e195a9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/911d3f874401d8bda50152b0e04a2fee25e195a9) auf `experiment/pulse-ii`, gegen A0 .313 `6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9`. Beim Review lag main auf `fc3b3e17`. Das Adventure Simulation Lab war separat auf `82e40f87`; seine Übernahme der neuen PULSE-Auswahl steht noch aus.

### 6.1 · Bewertung und eigene Belege

- Die bestehende Entscheidung über Chance, Grobart, Zeitpunkt und Halt bleibt erhalten. Die Familienauswahl ist sinnvoll nach Voraussetzung, Gewicht und Variante strukturiert. 44 Familien in 478 offenen Hauptfenstern sind ein guter erweiterbarer Anfang; die 226 verschiedenen Regiezeilen sind keine 226 separaten Familien. Keine zusätzliche Modellrunde.
- Der eigene Lauf des Katalogwerkzeugs reproduzierte 2.520 Stichprobenzeilen, 504 Reiseanfänge, 478 offene Hauptfenster und 103 Halte (83 Gefahr, 20 Hindernis). Die eigenen Tests `node --test tests/v4/pulse_ii.test.js` (8/8) und `node --test tests/ui/stage_road_pulse.test.js` (10/10) bestanden. Der Vergleich der Öffnung und Zeitpunkte mit der eingefrorenen Referenz wird durch den neuen Test gestützt.
- Laut Implementiererbericht steigen unterschiedliche exakte Regiezeilen von 63 auf 226 und sinkt ihre mittlere Länge von 245,9 auf 137,6 Zeichen. Das ist eine erfreuliche Kontextverbesserung, aber kein gemessener Gesamtprompt-, Kosten- oder Latenzeffekt. Release 1.084/1.084 und isolierter ST-Smoke 80/80 sind Implementiererbelege, keine vom GPT erneut ausgeführten Volltests.
- Eigene gezielte Gegenproben auf unbekannten Strecken und bei unkartierten Wildniswegen zeigen, dass die Engine-Prognose und die zulässige reale Besetzung bzw. die geographische Auswahl noch nicht durchgehend zusammenpassen. Kein natürlicher LLM-Lauf.

### 6.2 · Korrekturen

| ID | Priorität | Beobachtung | Empfehlung |
|---|---|---|---|
| GPT-P2-01 | Hoch | Anonyme mechanische Besetzung kann beim konkreten Welt-/Kampfstart in einen anderen Körperbau übergehen. | Private mechanische Auswahl verbindlich halten oder nachweislich exakt dieselbe zulässige Auswahl im Labor verwenden; verborgenes Weltwissen bleibt verborgen. |
| GPT-P2-02 | Hoch | Unkartierte Wildnisetappen fallen trotz verfügbarer bekannter regionaler Fauna auf Banditen zurück. | Belastbare Gebiets-/Habitatbelege auch auf nicht als Straße kartierten Etappen nutzen, ohne Zwischenorte zu erfinden. |
| GPT-P2-03 | Mittel | Kenntniszustand verändert durch Gewichte die Gefahrzusammensetzung auf identischen Straßen. | Wissen und reale Gefahr stärker trennen; reale abweichende Populationen dürfen weiter Einfluss haben. |
| GPT-P2-04 | Mittel | Der alte Warnhinweis auf eine erkennbare gegnerische Überlegenheit fehlt in der neuen Gefahrenregie. | Gefahr über die wahrnehmbaren Umstände erkennbar machen, ohne versteckte exakte Werte zu verraten oder Gegner dem Spielerrang anzupassen. |

**GPT-P2-01 – Übereinstimmung von Engine und Labor.** In [`pulse_encounter.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/911d3f874401d8bda50152b0e04a2fee25e195a9/avereth-engine/src/v4/pulse_encounter.js#L129-L174) entfernt `visibleEncounter` bei anonymen Gegnern den ausgewählten Körperbau aus der autorisierten Sicht. `fitsDanger` akzeptiert danach lediglich die passende Verhaltensklasse und die Gruppenobergrenze. Mehrere mechanisch unterschiedliche Anker teilen dieselbe Klasse. Eigene End-to-End-Gegenprobe: Reise Alderwatch → Matwick, Seed 23, Matwick und town.raft-end bekannt, vale-10a unbekannt; Gefahrenfenster bei Minute 140, Familie `encroach`, Auswahl zwei anonyme Schleime (`anchor: slime`). Geskriptete Erzähler-/Extractor-Antwort mit zwei feindlichen giant beetles (`anchor: arthropod`, kurze Entfernung) führte tatsächlich zur Buchung zweier Käfer als Gegner. Das ist weder ein Fehler der privaten Geografie noch eine zusätzliche Zwangskampfforderung; die Laborbeschreibung erwartet jedoch die ausgewählte mechanische Gruppe. Die bevorzugte kleine Korrektur erhält den mechanischen Anker intern für die Weltprüfung, ohne die verborgene Population, präzise Ortsdaten oder Werte in den Erzählerprompt zu geben. Falls die freie anonyme Verhaltensklasse bewusst erhalten bleiben soll, muss das Labor dieselbe mechanische Verteilung abbilden und die Abweichung ausdrücklich dokumentieren. Eine Gefahrenöffnung bleibt eine Gelegenheit, die gewählte Besetzung eine Obergrenze; keine automatische Kampfbuchung. Gezielte Gegenprobe für bekannte und unbekannte Gegner einschließlich zulässiger Bewegungs-/Kampfaufnahme und Abweichung.

**GPT-P2-02 – Wildnis statt Banditen als pauschaler Ersatz.** [`roadSection`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/911d3f874401d8bda50152b0e04a2fee25e195a9/avereth-engine/src/v4/road_exposure.js#L23-L34) liefert für eine Nicht-Straßen-Etappe nur den Typ. Damit fehlen bei `roadEvidence` selbst bei bekanntem Zielhabitat die konkreten Gebietsbelege. Eigene Offline-Stichprobe: Alderwatch als Start, vier tatsächlich von `travelPlan` als `wild` gelieferte Einzelstrecken, Seeds 1–200 je Ziel (800 unabhängige Prognosen, keine durchgespielten Reisen). Alle folgenden Gefahrenöffnungen planten Banditen:

| Ziel | Planminuten | Gefahrfenster (primär) | Lokale bekannte Arten u. a. |
|---|---:|---:|---|
| Petitioner’s Bank (vale-10a) | 170 | 25 | river slime, splitwater pike |
| Bell Vale (vale-09c) | 30 | 6 | river slime, leaf wolf |
| Tithe End (vale-15a) | 385 | 65 | grain imp, ford otter |
| Icefeather (vale-03b) | 715 | 100 | ice griffin, crown griffin |

Die Stichprobe setzt besuchte Zielhabitate voraus; sie ist keine weltweite Häufigkeitsschätzung. Gerade bei F/E-Aufträgen in der Wildnis ist ein plausibler regionaler Faunapfad wichtig. Bekannte verlässliche Gebiete nutzen, bei langen/grenzüberschreitenden Schätzstrecken keine künstlich genaue Zwischenposition oder Teleportation des Zielbioms annehmen. Ohne genaue Geografie darf eine regional plausible anonyme Auswahl eingesetzt werden, wenn belastbare Hinweise existieren. Nicht die eigentliche Roll-/Zeitarchitektur ändern.

**GPT-P2-03 – Wissen ≠ Gefahrenzusammensetzung.** Beim eigenen Vergleich des unveränderten Katalograsters mit ausschließlich geänderten Besuchsflags blieben 83 primäre Straßengefahren erhalten. Bei besuchten Gebieten 71 Fauna/12 Banditen, bei unbesuchten 59 anonyme Fauna/24 Banditen. Einer der Gründe ist der zusätzliche Faktor 3 für Familien mit `needs` nur bei `!hidden` in `regionalEncounter`. Keine allgemeine Aussage über die langfristigen Raten. Bei ansonsten identischer geografischer Evidenz sollte fehlendes Spielerwissen nicht allein den Banditenanteil erhöhen. Wissen darf beeinflussen, was benannt/gezeigt wird; echte Unterschiede in gebuchten Vorkommen oder geografischer Evidenz sind legitim. Kleiner Gegenvergleich mit identischem Seed und unterschiedlichem Kenntnisstand, ohne starre Sollquote oder neues Balancing.

**GPT-P2-04 – Sichtbare Gefahr.** Der alte Hinweis, erkennbare Überlegenheit wahrnehmbar zu machen, fehlt in der neuen Anweisung „Show numbers and intent, never stats“. Für eine spielbare Entscheidung ist es wichtig, dass überlegene Gegner (auch höhere Ränge auf der Reise eines F-Abenteurers) als bedrohlich erkennbar sind. Mit vorhandener Information ggf. ein grobes Gefahrensignal und in erster Linie beobachtbare Merkmale verwenden; keine exakten geheimen Werte, keine künstliche Anpassung an die Spielerlevel. F soll nicht aus Sicherheitsgründen leichter werden. Der Spieler entscheidet weiterhin selbst über Kampf, Ausweichen, Rückzug oder Verhandlung, soweit sinnvoll.

### 6.3 · Spielgefühl, kreative Ergänzung

Positiv sind territoriales Verhalten, unterschiedliche friedliche/neutrale/feindliche Motive, regionale Kulturen, Hinterhalte/Scheinangriffe und gedämpfte Wiederholung. Die Voraussetzungen sind eine gute Basis für weitere Begegnungen nach demselben Muster wie bei Questfamilien. Viele sehr kleinteilige, rätselhafte Handwerks-, Siegel- oder Ritualmotive tragen Atmosphäre, aber nicht unbedingt eine unmittelbar interessante Handlung. Ergänzend etwa fünf bis acht praktisch spielbare Begegnungsfamilien oder Ersatz redundanter Motive empfehlen:

- verletzte oder heimkehrende Abenteurergruppen (mit glaubwürdigen Spuren ihres Abenteuers), rivalisierende Gruppen auf dem Weg zu einem Dungeon;
- Karawane mit beschädigtem Wagen, reisender Händler, Jäger beim Abtransport ihrer Beute;
- Wachen/Patrouillen bei gewöhnlicher Arbeit, Flüchtende mit glaubwürdiger Gefahrwarnung;
- beobachtbare Auseinandersetzungen zwischen unabhängigen Gruppen bzw. Monsterverhalten, das eine sichtbare Entscheidung ermöglicht.

Die Beispiele sind Gestaltungsanregungen, keine Pflichtliste neuer Engine-Systeme. Regional, kulturell und nach Ort/Gefahrenlage variieren; modernes natürliches Englisch in Spieltexten. Keine automatische Questerzeugung, Handlung, Zahlung, Belohnung, Kampf- oder Zustandsbuchung. Interaktionen bleiben Spielerentscheidung; gewöhnliche Narration und NPC-Kontinuität nutzen die vorhandene Architektur. Rivalen sind Begegnungen, nicht automatisch Quests. Bestehende politische, militärische und höherstufige Systeme nicht vorwegnehmen.

### 6.4 · Empfehlung zum Abschluss und zur Simulation

Eine kurze Korrekturrunde auf `experiment/pulse-ii`, ohne neue Großforschung, neue Provideranfragen oder F/E-Balancing. Die vier Befunde am Code gegenprüfen; bei Zustimmung gezielt korrigieren, bei einer besseren gleichwertigen Lösung diese begründen. Familie/Gruppe und ihre reale mechanische Folge müssen für das Adventure Simulation Lab eindeutig auswertbar bleiben. Die Laboranbindung ist ein nachgelagerter Schritt auf dem gemeinsamen Simulationsbranch: bestehende Labor-Ersatzgegner (road-foes) durch Produktentscheidungen ersetzen bzw. transparent begründete Annahmen markieren; Öffnung, tatsächlichen Halt, Kampf, Gruppenbesetzung, bezahlte Zeit und Ressourcenverbrauch getrennt zählen.

Prüfempfehlung für die Korrekturrunde gemäß Testarchitektur 2.0: Filter vorab mit `npm run test:quick -- --list pulse_ii stage_road_pulse stage_routes b278_camp spielerhoheit` verifizieren; die betroffenen Schutztests einmal am Korrekturkandidaten mit `npm run test:quick -- pulse_ii stage_road_pulse stage_routes b278_camp spielerhoheit` ausführen. In dieselbe PULSE-Testdatei wenige mechanische Rot/Grün-Fälle aufnehmen. Das Katalogwerkzeug `node tools/pulse_catalog.mjs` einmal am Abschlussstand, ergänzt um die gezielten Wildnis-/Kenntnisgegenproben. Kein erneuter Release-/ST-Volltest in dieser reinen Korrekturrunde ohne konkreten Regressionsgrund; die bereits erfolgte Vollabnahme wird berücksichtigt. Schlussabnahme der später beauftragten Integration am tatsächlichen Integrationsstand nach Änderungsumfang (einmal, keine doppelten Teilmengen auf gleichem Stand).

Am Ende des Korrekturauftrags Commit und Push auf vorhandenem Experimentbranch, Rückmeldung und knapper Nachtrag hier im Originalbericht. Danach GPT-Gegenreview und gesonderte Integrationsentscheidung. Keine Änderung an A0, keine Änderung am Simulationsbranch in dieser Runde, keine neue Produktversion und keine persönliche Installation. GPT hat für diesen Review ausschließlich die Dokumentation ergänzt, keine Produktimplementierung vorgenommen.

<a name="abschlusskorrektur"></a>

## 7 · Stellungnahme zur Abschlusskorrektur

Alle vier Befunde bestätigt. [Korrekturcommit `75747b714`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/75747b71492bfbd195a2fca62bbd13ec470df666) · [Änderungen seit dem Gegenreview](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/911d3f874401d8bda50152b0e04a2fee25e195a9...75747b71492bfbd195a2fca62bbd13ec470df666). Die Abschnitte 1 bis 6 und die ursprüngliche Stichprobe beziehen sich weiter auf `911d3f874`.

| Befund | Korrektur und Gegenprobe |
|---|---|
| GPT-P2-01 | Bei neuen Angreifern bindet die Weltprüfung den Körperbau auch nach dem Neuladen. Bei Seed 23 konnten zuvor zwei Käfer die beiden Schleime ersetzen. Mit den korrigierten Gewichten sind bei Minute 140 zwei Schlangen vorgesehen. Der Kampf ließ sich mit diesen eröffnen, mit Käfern nicht. Seed 667 prüft zusätzlich Schleim gegen Käfer mit gleicher Verhaltensklasse, bekannt und anonym. Die Anzahl bleibt eine Obergrenze. |
| GPT-P2-02 | Auf Schätzwegen liefert der nähere Endpunkt bis zu 45 Reiseminuten Entfernung die Fauna. Dazwischen kommen im selben Land nur Körperformen infrage, die in mehreren Landschaften belegt und nicht ans Wasser gebunden sind. Im unklaren Grenzabschnitt entfällt diese Annahme. Die vier Wege aus dem Review ergaben unter anderem Schleim, Wolf, Goblin und Greif, jeweils ohne Zwischenort oder Besuch. Für Tithe End und Icefeather wurden gezielt Fortsetzungen nahe dem Ziel geprüft. |
| GPT-P2-03 | Gelände und Vorkommen gewichten die Gefahr unabhängig vom Besuchsflag. Bei fünf gepaarten Seeds auf Alderwatch → Matwick blieben Zeitfenster, Familie, Körperbau bzw. Banditentyp und Anzahl gleich. Bei Seed 667 war zuvor nur im besuchten Gebiet ein Schleim vorgesehen. |
| GPT-P2-04 | Die Regie fordert frühe sichtbare Warnzeichen. Liegt der Mindestrang der gebundenen Population über dem des Helden, fordert die Regie ausdrücklich, die Überlegenheit zu zeigen. Beim Eisgreif blieb die Gruppe für Stufe 1 und 40 gleich. Nur die Warnung änderte sich. Bei ungewisser Stärke bleibt der Hinweis auf wahrnehmbare Vorteile. |

**Gezielte Abnahme** · Nach Filterprüfung bestanden 107/107 Tests in acht Dateien mit `npm run test:quick -- pulse_ii stage_road_pulse stage_routes b278_camp spielerhoheit`. Ein Durchlauf von `node tools/pulse_catalog.mjs` zeigte alle [sieben neuen Familien](KATALOG.md#handlung), 45 von insgesamt 51 Familien und 214 verschiedene Regiezeilen in 478 offenen Hauptfenstern (zuvor 44 Familien und 226 Zeilen). Wieder 103 Halte in 504 Reisestarts, davon 83 wegen Gefahr und 20 wegen Hindernissen. Keine neue Vollabnahme oder Modellprobe.

**Stand** · Die [Laborschnittstelle](SCHNITTSTELLE.md) ist beschrieben. A0 und Simulationsbranch blieben unberührt. Abschließender Gegenreview und Nutzerentscheidung stehen aus.
