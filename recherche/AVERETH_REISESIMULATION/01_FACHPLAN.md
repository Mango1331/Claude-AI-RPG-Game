# Fachplan für die spätere Produktintegration

[Bestandsaufnahme, Modell und Messwerte](README.md) · [Nutzerziele](00_DISKUSSION_USER_GPT.md) · Basis A0 .311. Entscheidungsvorlage ohne Produktfreigabe. Die Reihenfolge schützt zunächst die bestehende Fußreise und die bezahlte Leistung. Alle folgenden Feldnamen sind Vorschläge.

## 1 · Route und Geschwindigkeit gemeinsam bestimmen

**Verantwortung** — In `src/v4/routes.js` die bestehende Suche um ein aufgelöstes Profil pro Reisegruppe erweitern. `routes_data.js`, Atlasprojektion, bekannte Orte und Dungeontopologie bleiben maßgeblich. Den Quelltextadapter aus dem Labor nicht übernehmen.

| Daten | Herkunft und Regel |
|---|---|
| Profil | Stabile ID und Version, Netz, Grundtempo, erlaubte Wege, relative Wegfaktoren, Antriebsquelle, Kapazität und benötigter Zugang. Magie ist eine Eigenschaft des Profils. Sie gewährt weder Flug noch beliebige Wegerechte. |
| Individuum | Fuß über `effectiveStats(sheet, content).AGI`. Zug- und Reittier über feste Identität, Anker, Level und etablierte Initiative. Modifikator und Bezugswert wie im Bericht. Ohne belastbare Variation neutral bleiben. Eliten- und Bossaufschläge getrennt prüfen. |
| Reisegruppe | Besitz, Verfügbarkeit, Reitbarkeit und Sitzplätze aus dem Zustand prüfen. Vorschlag für eine gemeinsam reisende Gruppe ist das langsamste tatsächlich mitreisende Mitglied je Abschnitt. Fehlende Plätze vor der Zahlung zeigen. Niemanden stillschweigend zurücklassen. |
| Weg | Für vorhandene Landmodi die Spalte aus `ways` einmal normalisieren. Fehlende Geschwindigkeit sperrt. Bei neuen Ausnahmen die Wegfreigabe als Daten pflegen. Wegnamen wie „Fährsteig“ begründen keinen Fährbetrieb. |

Ein gemeinsamer Aufruf liefert entweder eine begründete Ablehnung oder einen Plan mit Start, Ziel, Präferenz, Reisenden, Profilversion, Wegreferenzen, Richtung, Minuten und Entfernung je Abschnitt, Ankunft und gegebenenfalls Angebotsreferenz. Bei unbekannter Länge bleibt die Entfernung offen. Profil und Berechtigung vor Dijkstra auflösen. Die Kantendauer einschließlich Mindestzeit und Rundung muss in Suche, Vorschau, Wiederaufbau und Umkehr identisch sein. Keine nachträgliche Teilung der Fußzeit. Keine planübergreifende Zwischenspeicherung.

Fuß bleibt die Voreinstellung. Stadtzugang und Abstieg als eigene Fußabschnitte zeigen. Reine Stadtwege, Dungeoninnenräume, fehlende Anker und geschätzte Übergänge dürfen eine Fahrzeugauswahl nicht als erfolgreich erscheinen lassen. `arrivalFloor` darf bei explizit abgelehntem Fahrzeug nicht über `baseMinutes` doch noch eine Reise ermöglichen.

**Prüfkriterium** — Bei neutralem Profil bleiben die bisherigen Minuten und Straßenfolgen erhalten. Ein unbekannter Zwischenort schaltet keine Abkürzung frei. Kutsche am Pass und Pferd auf dem Fährsteig bleiben gesperrt. Gezielte Gegenprobe mit einem zulässigen Umweg.

## 2 · Atlas, GO und Zeitbuchung auf denselben Plan beziehen

1. `travel_options.js` und `src/ui/stage/world/itinerary.js` liefern je bekanntem Ziel die verfügbaren Varianten. In der vorhandenen Reiseansicht Modus, Tier oder Dienst, Fußanteile, Dauer, ungefähre Entfernung, Kosten und bekannte Sperrgründe anzeigen. „Schonender“ beschreibt öffentliche Weggewichte und garantiert keine Sicherheit. Keine verdeckten Gefahren, Kandidatenzeiten oder Würfe anzeigen.
2. HUD, Ortsbuch, Freitext und Fortsetzung über denselben GO-Pfad führen. `go.mode` unterscheidet bereits Reisearten wie lokal und Dungeon. Ein separates Transportfeld referenziert die konkrete Auswahl. Bei unklarer bezahlter Option im Atlas bestätigen lassen. Die Erzählung darf eine Fahrt vorschlagen.
3. `commands.js` prüft bei Ausführung Revision, Wissen, Ort, Blockaden, Gruppe, Tier und Angebot erneut. Geänderte Kosten oder Leistungen erneut zur Wahl stellen. Die autorisierte Etappe enthält die geprüften Referenzen und Zeiten. `voyage-plan.js`, `world/pocket.js`, `pulse.js`, `arrival.js` und `world.js` verwenden dieselbe Etappe. Gekoppelte und offene Reisen getrennt prüfen.
4. Über bestehende Events nur tatsächlich verstrichene Minuten, Reisegruppe, MP-/STA-Erholung und gültige Ankunft buchen. Besuch, Questziel, Begleiter und nachgelagerte Aktionen erst am richtigen Ort auslösen. Keine neuen Bedürfnisse.

**Prüfkriterium** — Gleiche Auswahl ergibt auf beiden Eingabewegen dieselbe Route, Uhrzeit und Wirkung. Veraltete Auswahl, fehlendes Tier oder geänderte Gruppe führen vor Geld- und Zeitbuchung zu einer verständlichen Ablehnung.

## 3 · PULSE, Halt, Fortsetzung und Umkehr

- `roadPulse` erhält den autorisierten Plan samt bezahltem Anteil. Region, Phase, Straßenbelege, Seed, Zähler und allgemeine Wahrscheinlichkeiten bleiben erhalten. Nur die zurückgelegte Zeit verbraucht Fenster über `bookRoadWindows`. Keine zusätzliche Fahrzeugprobe. Ortswissen bleibt auf bekannte und tatsächlich besuchte Orte begrenzt.
- `passageAt` und der Fold speichern zusätzlich Profilversion, Antrieb beziehungsweise Tier-ID, gebundene Reisende, Abschnittstyp, Linien- oder Ticketreferenz sowie die bei Abfahrt berechneten Vollkantenminuten. Für Teilstücke bleiben Richtung, Bruchteile und bezahlte Minuten maßgeblich. Keine Kartenkopie im Save. Ältere Fußpassagen innerhalb der unterstützten Version weiter lesen.
- Beim Fortsetzen Restzeit aus derselben Etappe übernehmen. Bei einer Umkehr die beiden erreichbaren Ausgänge aus der tatsächlichen Bogenposition berechnen. Bei einer zweiten Wende auch den früheren Rest berücksichtigen. Schätzwege behalten die Zeitbilanz ohne erfundene Koordinaten. Bei veränderter Karte oder fehlender Berechtigung keine Gratisankunft.
- Moduswechsel nur an geeigneten Halten nach erneuter Prüfung. Bereits gebuchte Zeit bleibt bestehen. Nur den verbleibenden Weg neu bewerten, etwa nach Abstieg. Auf einer Linie zunächst nur vorgesehene Ausstiege anbieten. Eine Rückfahrt braucht eine zulässige Gegenrichtung und gegebenenfalls ein neues Angebot.

**Prüfkriterium** — Matwick mit Seed 667 ergibt 75 + 100 Minuten. Die zwei späteren Kandidaten werden erst auf der Fortsetzung berücksichtigt. Pferd nach Chalkhill ergibt 42 + 118, Rückkehr insgesamt 84, zweite Wende nach fünf Minuten lässt 123 Minuten. Zusätzlich Halt am Kantenende, Wechsel am Zugang, Laden und Swipe auf doppelte Zeit, Regeneration und Zähler prüfen.

## 4 · N3 schließen, dann Linien anbieten

**Verkaufsgrenze** — Nur eine durch die Engine auflösbare Verbindung darf als Transport verkauft werden. Bis dahin bleibt eine erzählte Überfahrt unverbindlich. Eine Fahrt darf nicht über `other` abgerechnet werden. Allein eine Wortliste würde das Problem bei neuen Formulierungen wiederholen.

1. Im Angebotsbuch `transport` getrennt erfassen. Verkäufer, Linie und Richtung, Einstieg, Ausstieg, Platzanzahl, Gültigkeit, Tarif und gebundene Reisegruppe festlegen. Vor Annahme mit dem gemeinsamen Planer verifizieren. Fehlt die Verbindung, gibt es weder Kauf noch Abbuchung.
2. Über `trade.js · bookPurchase` in der bestehenden Kasse atomar Geld und dauerhaften Anspruch buchen. Eindeutige Referenz aus Transaktion, Angebotszeile und Einheit. `service.granted` belegt den Anspruch. `claimsGiven` muss Transport von sämtlichen textbasierten Erfüllungswegen ausschließen. Keine zweite Kasse.
3. Beim bestätigten Einstieg den offenen Anspruch an genau diese Etappe binden. Bei Halt bleibt die Fahrt aktiv. Fortsetzung prüft die Bindung und zieht kein weiteres Gold ab. Erst die autorisierte Ankunft am vereinbarten Ausstieg schließt denselben Anspruch einmalig mit `service.fulfilled`. Doppelklick, Wiederholung und Reload dürfen keine zweite Fahrt erzeugen.
4. Bei Ausfall vor Abfahrt Anspruch erhalten oder über dieselbe Kasse einmalig erstatten. Freiwilligen Abbruch nach Beginn und Rücktarif vor Verkauf festlegen. Offene Ansprüche dürfen nie still verschwinden. Eventtypen, Ownership, Fold, Validierung, Angebotsansicht und gegebenenfalls Modellverträge zusammen prüfen.

**Abnahmefall N3** — Wilkins Ladeauftrag in S108 darf keine Fahrkarte einlösen. Ohne Linie bleibt der Kontostand unverändert. Mit freigegebener Testlinie sind nach dem Kauf genau ein Abzug und ein offener Anspruch sichtbar. Ein fremdes Ziel verbraucht ihn nicht. Einstieg, Halt, Reload und Ankunft am gebuchten Ziel ergeben exakt die Linienzeit, einmalige Erfüllung und keinen zusätzlichen Fußweg über dieselbe Strecke. Die Zeit für Stadtzugänge bleibt separat sichtbar. Eine erzählte Dauer setzt keinen Tarif und keine Reisezeit.

**Netzausbau** — Zuerst eine bestätigte Fährverbindung zwischen bekannten Anlegern mit gerichteter Distanz, Kapazität und gegebenenfalls Abfahrtszeit erproben. Danach Schiffe mit Zwischenhalten und höherstufige Reittiere. Flug braucht geeignete Start- und Landepunkte, erlaubte Korridore sowie eigene Abschnittsbelege. Keine Luftlinie als automatisch erlaubten Weg zeichnen. Wartezeit von Bewegung trennen und nur einmal abrechnen. Vor Freigabe Wasser- und Luftkontext für Ereignisse, Halteorte und Rückkehr fachlich klären. Die Laborprojektion der Fenster ist dafür kein Ersatz.

## 5 · Vertrag für spätere Simulationen

`simulate(fall)` und JSONL aus dem [Labor](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2f1fec63982f4047320772522a6c1be3c5838e57/avereth-engine/tools/sim/travel) sind lesende Schnittstellen. Gemeinsame Schlüssel sind Fall-ID, Engineversion, Profil, Level, Rang, Seed und absolute Startminute. Wissen, Route und Eingaben zusammen archivieren.

| Empfänger | Übergabe und Grenze |
|---|---|
| [Wirtschaft](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md) | `reachable`, `economy.fareGold`, `goldDelta`, `savedMinutes` und Etappen. `quotedOnly` markiert den hypothetischen Aufwand. Unbekannte Preise nicht als null Gold auswerten. Im späteren Tagesmodell nur echte Kauf- und Erstattungsereignisse verbuchen. |
| Progression und Fristen | `profile.pc`, `progression.plannedMinutes`, `arrivalMinute`, `slackMinutes` und `minutesToDecision`. Bei Halt den Tagesablauf am Entscheidungspunkt fortsetzen. Geplante Gesamtzeit nicht zusätzlich zum Teilstück addieren. Reisezeit gegen Auftragsfrist, Kaufkraft, Training und vorhandene Regeneration abwägen. |
| PULSE und [Kampflabor S4/S5](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md) | `trip.pulse` liefert Kandidaten, Prüfspur und Halt. Nur eine tatsächlich entstandene Kampfsituation an das Kampflabor geben. Gefechtsdauer, Verbrauch, Beute und Rückzug separat zurückspielen. Uhr und Ereignisgeschichte beim Fortsetzen weiterführen. |

**Vor einer Kalibrierung entscheiden** — Wie stark soll sich hohe AGI gegenüber einem gewöhnlichen Pferd lohnen? Genügt die geringe individuelle Streuung der Kreaturen? Welche Tiere, Gruppenplätze, Anleger, Fahrpläne und Erstattungen gibt es tatsächlich? Danach F/E gemeinsam mit Wirtschaft, Kampf und Ausrüstung betrachten. D–S zunächst als Grenzfälle führen. Erst bei belegtem Bedarf ein zusätzliches Reisemerkmal erwägen.
