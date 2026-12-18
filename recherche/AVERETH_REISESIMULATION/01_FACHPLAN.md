# Fachplan für die spätere Produktintegration

[Bestandsaufnahme](README.md) · [Stellungnahme zu REISE-GPT-01 bis 06](02_STELLUNGNAHME.md) · [Nutzerziele](00_DISKUSSION_USER_GPT.md) · A0 .311. Der Plan beschreibt künftige Arbeiten. Es gibt keine Produktfreigabe oder endgültigen Balancewerte.

**Entwicklungsreihenfolge**

| Stufe | Umfang | Abschlusskriterium |
|---|---|---|
| I · Grundarchitektur (§§ 1–3) | Fuß, Pferd, Kutsche und geeignete Bodenreittiere. Ein Plan für Atlas, direkte Buchung, Ausführung und Halt. | Neutrale Fußreise bleibt erhalten. N3 ist abgesichert, auch solange es keine schiffbare Verbindung gibt. |
| II · Weitere Netze (§ 4) | Eine bestätigte Fähre, danach Schiff und perspektivisch fliegende oder magische Reittiere. | Dasselbe Verfahren trägt weitere Netze mit eigenen Zugängen und Ereigniskontexten. |
| III · Gemeinsame Simulation (§ 5) | Reise, Kampf, Wirtschaft, Ausrüstung, Progression und Fristen zusammen bewerten. | Zunächst F/E vergleichen, später D/C. Für B–S bleiben die Grenzprüfungen, bis tragfähige Inhalte vorliegen. |

## 1 · Profil und Route vor der Auswahl berechnen

In `src/v4/routes.js` die bestehende Suche erweitern. `routes_data.js`, Projektion, bekannte Orte und Dungeontopologie bleiben maßgeblich. Den auf den .311-Quelltext festgelegten Laboradapter nicht in die Engine übernehmen.

**Ein Modell für jeden Abschnitt** — Das Profil enthält ID, Version, Netz, Grundtempo, zulässige Wege, Antrieb, Kapazität und Zugang. Die individuelle Geschwindigkeit ergibt sich aus dem Grundtempo, einem begrenzten Wertfaktor und genau einem Wegfaktor. Als Versuch gilt weiterhin

```text
r = individueller Wert / fester positiver Referenzwert
Faktor = 1 + 0,4 × (r − 1) / (r + 1)
Tempo = Grundtempo × Faktor × Wegfaktor
```

- Zu Fuß zählt die effektive AGI aus `effectiveStats` relativ zur menschlichen Basis-AGI im Content. Für Reit- und Zugtiere zählt die etablierte Initiative relativ zum **festen Anker des Körperplans**. Das Labor verwendet `anchor.init`. Level kann den individuellen Wert über `scaleCreature` erhöhen. Derselbe Wert ergibt innerhalb eines Profils auf jeder Stufe dasselbe Tempo. Es gibt keinen zusätzlichen Rang-, Level- oder Reiterbonus.
- Der Versuchsbereich von 0,6 bis 1,4 begrenzt den Einfluss des Kampfwerts. Stärke und Obergrenze bleiben offen. Initiative allein belegt weder Reitbarkeit noch Ausdauer. Bei fehlendem geeigneten Wert neutral bleiben und die Eignung separat prüfen. Kampfboni für Eliten und Bosse nicht ungeprüft übernehmen. Ein neues Reiseattribut erfordert einen nachgewiesenen Bedarf.
- Für bestehende Landmodi den Wert aus `ways` durch den Handelsstraßenwert derselben Spalte teilen. Fehlender Wert sperrt die Kante. Geschätzte Umwege nicht erneut erschweren. Neue transportrelevante Typen, Ausnahmen und Zugänge explizit an den betroffenen Wegreferenzen hinterlegen. Bestehende `roadType`-Zuordnung für unveränderte Wege erhalten. Aus „Fährsteig“ folgt kein Fährbetrieb.
- Pro Abschnitt alle tatsächlich mitreisenden Personen einschließlich NPCs auf Fußwege, eigene Reittiere oder Plätze verteilen. Besitz, Verfügbarkeit, Eignung und Kapazität prüfen. Das langsamste selbst gehende oder reitende Mitglied beziehungsweise Gespann begrenzt die Gruppe. Für die Kutsche gilt ihr eigenes Wegprofil mit dem niedrigsten relativen Faktor der Zugtiere. Passagiere bremsen die Fahrt nicht durch ihre Fuß-AGI. Niemand bleibt stillschweigend zurück.

Den Zeitaufwand einschließlich bisheriger Mindestzeiten und Rundung vor Dijkstra je zulässiger Kante bestimmen. Stadtzugang und Abstieg als eigene Fußabschnitte zeigen. Reine Stadtwege, Dungeoninnenräume, fehlende Anker und geschätzte Übergänge dürfen keine Fahrzeugfreigabe vortäuschen. Bei Fahrzeugablehnung darf `arrivalFloor` weder auf `baseMinutes` noch auf Fuß zurückfallen. Der bestehende Fußpfad für organische Ortsziele bleibt erhalten.

**Prüffälle** — Neutrale Profile liefern die bisherigen Minuten und Straßenfolgen. Unbekannte Zwischenorte öffnen keine Abkürzungen. Die Kutsche scheitert am gesperrten Pass. Das Pferd erreicht Chalkhill über den längeren erlaubten Weg. Bei konstanter Initiative ändert ein Rangwechsel nichts.

## 2 · Atlas und direkte Buchung über die bestehende Kasse

1. **Vorschau.** `travel_options.js` und `src/ui/stage/world/itinerary.js` zeigen verfügbare Varianten mit Ziel, Modus, Tier oder konkretem Angebot, Gesamtpreis, Reisenden, Fußanteilen, Dauer und bekannten Sperren. Weggewichte für „schonender“ bleiben öffentlich, verborgene Gefahren und Würfe bleiben verborgen.
2. **Bestätigung.** HUD, Ortsbuch und Freitext führen zur gleichen Auswahl. Bezahlte Fahrten im Atlas bestätigen. `commands.js` prüft Revision, Ort, Wissen, Blockaden, Route, Gruppe, Plätze, Angebot und Deckung unmittelbar vor Beginn. Bei geänderter Auswahl, Dauer oder Preis erneut bestätigen lassen. Die Vorschau bewirkt keine Zahlung und keinen PULSE-Wurf.
3. **Abfahrt.** Der bestätigte GO-Auftrag übernimmt den geprüften Plan. `go.mode` behält seine heutige Bedeutung. Eine eigene Transportreferenz verbindet die Fahrt mit Angebotszeile und Buchung im bestehenden Eventverlauf. Am tatsächlichen Einstieg in den bezahlten Abschnitt verbucht die bestehende Kasse über `trade.js · bookPurchase` einmalig den bestätigten Preis und startet im selben gültigen Zustandsübergang die autorisierte Fahrt. Scheitert der Start, wird nichts abgezogen. Bei vorgeschaltetem Fußweg erst am Einstieg erneut prüfen. Ein Halt davor kostet noch keinen Fahrpreis.
4. **Nachweis.** Der aktive Plan hält Buchungsreferenz, bezahlten Abschnitt und Reisende fest. Ein Halt nach Abfahrt unterbricht dieselbe Fahrt. Nur die autorisierte Ankunft am vereinbarten Ausstieg belegt deren Abschluss. Text, `claimsGiven` und erledigte Nebenaufträge dürfen Transport weder verkaufen noch erfüllen. Dafür den Transportfall im Angebotsbuch und beim Kauf vom generischen `other`-Pfad trennen. Keine zweite Kasse und kein separater Fahrkartenbestand.

**N3 als Sperrfall bereits in Stufe I** — Ohne bestätigte Verbindung nach Sandlight darf Wilkins Angebot aus S108 keine zwei Gold kosten. Die Ladeanfrage begründet keine Überfahrt. Für den positiven Fall eine zulässige bezahlte Testfahrt verwenden. Fehlende Plätze, veraltetes Angebot oder abgelehnter GO ergeben keinen Abzug. Doppelklick, Halt, Reload und Fortsetzung ergeben insgesamt genau eine Zahlung und die gebuchte Transportzeit. Eine weitere volle Fußreise entfällt.

Vorverkauf, umfangreiche Fahrpläne und Rücktarife bleiben optional. Falls eine bereits belastete Fahrt durch Anbieterausfall nicht fortsetzbar ist, die ursprüngliche Buchung genau einmal über die vorhandene Kasse erstatten oder den nötigen Restanspruch dort erhalten. Für einen freiwilligen Abbruch nach Beginn die Bedingungen vor dem Verkauf klären.

## 3 · Ein autorisierter Plan für die gesamte Reise

Der Plan bindet Start, Ziel, Präferenz, Gruppe, Profilversion, Tier- und Angebotsreferenzen, Richtung, Wegabschnitte, Zeit je Vollkante und Teilstück sowie Entfernung, soweit bekannt. `voyage-plan.js`, `world/pocket.js`, Animation, `pulse.js`, `arrival.js` und `world.js` lesen diese Daten. Keine stillen Neuberechnungen mit Standardwerten. Gekoppelte und offene Reisen verwenden dieselben Regeln.

- **Zeit und PULSE.** `roadPulse` prüft den autorisierten Weg ab dem bisherigen Fortschritt. Seed, Region, Tagesphase, Wegbelege, Zähler und allgemeine Auslösewahrscheinlichkeit bleiben erhalten. Keine zusätzlichen Fahrzeugwürfe. `bookRoadWindows` verbraucht nur die tatsächlich zurückgelegte Zeit. Nur diese Minuten lösen die bestehende MP-/STA-Regeneration der jeweiligen Reisenden aus. Besuch, Questziel und Folgeaktionen setzen die gültige Ankunft voraus.
- **Halt und Revision.** `passageAt` und Fold sichern die Planreferenzen, Richtung, Bruchteile, Vollkantenminuten, bereits gebuchte Minuten und die davon getrennte Geldbuchung. Reload rekonstruiert den Rest. Swipe rekonstruiert ausschließlich die gewählte Ereignisgeschichte einschließlich Kasse und PULSE. Keine Kartenkopie im Save. Bisherige Fußpassagen innerhalb der unterstützten Version weiter lesen.
- **Fortsetzung und Umkehr.** Bei unveränderter Fahrt exakt den offenen Rest übernehmen. Für die Umkehr von der tatsächlichen Bogenposition aus nur zulässige Ausgänge bewerten. Auch nach der zweiten Wende die bereits gefahrenen Teilstücke berücksichtigen. Schätzwege behalten die Zeitbilanz ohne erfundene Koordinaten. Wechsel nur an geeignetem Halt nach Prüfung und Bestätigung. Nur der verbleibende Weg wird neu bewertet. Bei geänderten Berechtigungen oder Kartendaten anhalten und zulässige Optionen anbieten.

**Prüffälle** — Matwick bei Seed 667 und Startminute 540 ergibt 75 + 100 Reiseminuten. Die zwei späteren Kandidaten bleiben der Fortsetzung vorbehalten. Auf dem gewöhnlichen Pferd nach Chalkhill ergeben 42 + 118 Minuten die ganze Fahrt. Rückkehr nach 42 Minuten kostet insgesamt 84, eine zweite Wende nach fünf Minuten Rückritt lässt 123 Minuten. Zusätzlich Wechsel am Stadtzugang, Kantenende und Swipe auf doppelte Zeit, Zahlung, Erholung und Zähler prüfen.

## 4 · Weitere Netze mit derselben Reiseautorität

Zuerst eine fachlich bestätigte Fährverbindung zwischen bekannten Anlegern erproben. Sandlight ist der Negativbeleg für N3. Eine reale Verbindung dorthin ist nicht belegt. Danach Schiffe und perspektivisch fliegende oder magische Reittiere mit derselben Profil-, Plan- und Buchungsschnittstelle ergänzen.

Wasser und Luft erhalten ausdrücklich gerichtete Verbindungen mit Distanz, Zugang und zulässigen Haltepunkten. Gegenrichtung, Einstieg und Ausstieg beziehungsweise Start- und Landerechte einzeln prüfen. Eine Linie erlaubt keine beliebige Wende. Wartezeit getrennt von Fahrtzeit einmalig erfassen. Magie ist eine Profileigenschaft. Sie verleiht weder Reitbarkeit noch Flugrecht und hebt keine Geländesperre auf. Eine spätere Teleportation wäre eine eigene Ortswechselmechanik.

**Prüffälle** — Ohne freigegebene Richtung, Landestelle oder Kapazität keine Buchung. Vor Produktfreigabe passende PULSE-Kontexte, Unterbrechungsorte und sichere Fortsetzung je Netz definieren. Die Laborprojektion der Straßenfenster auf Wasser und Luft belegt lediglich einen Zeitvergleich.

## 5 · Vertrag für spätere Simulationen

Das [Reiselabor](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6ebfb4ec57726baa24eb5dbb75c67f5ad801ddf8/avereth-engine/tools/sim/travel) liefert über `simulate(fall)` und JSONL heute Planwerte. Der folgende gemeinsame Vertrag ergänzt diese später um gebuchte Folgen. Er orientiert sich an [Wirtschaft A2/A3 und § 3](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md) und [Kampf S4/S5 und D9](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md).

**Gemeinsame Schlüssel** — Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed und absolute Startminute. Der gemeinsame Runner ergänzt Variante, Content-Stand, Vergleichspaar, Auswertungsintervall und Ergebnisstatus. Näherungen als solche markieren. Route, Wissen und Gruppenzusammensetzung zur Reproduktion mitgeben. Die Klasse kommt aus dem Charaktermodell.

| Übergabe | Bereits im Reiselabor | Später aus der gebuchten Ereignisfolge |
|---|---|---|
| Wirtschaft | `reachable`, `trip.legs`, `economy.fareGold`, `goldDelta`, `savedMinutes`. `quotedOnly` markiert eine Preisannahme. Fehlende Preise bleiben `null` und zählen nicht als Gratisreise. | Nur tatsächliche Abzüge und Erstattungen je Buchungsreferenz zählen. |
| Fristen und Progression | `progression.plannedMinutes`, `arrivalMinute`, `slackMinutes`, `minutesToDecision` | Tatsächliche Minuten je Etappe, Halt, Abbruch, Umkehr, Ankunft, Questfrist, Rast und Ressourcenänderungen je Reisendem erfassen. |
| PULSE und Kampf | `trip.pulse` enthält Kandidaten und bei Landreisen die Prüfspur bis zum Halt. | Nur verbrauchte Prüfungen weitergeben. Erst ein realer Kampf startet die Kampfsimulation. Kampfzeit, Verbrauch, Beute, Rückzug und Gruppenanteile aus dem Kampfpfad übernehmen. |

**Zeitbilanz** — Ein Halt nach 75 von 175 Minuten und die restlichen 100 Minuten ergeben 175 Reiseminuten. Eine dazwischen gebuchte Rast oder ein Kampf erhöht die Weltzeit separat. Die geplanten 175 Minuten werden nicht erneut addiert. Ressourcen und Ereignisgeschichte durchgehend fortführen, ohne automatisches Auffüllen vor Kämpfen.

Zuerst Solospiel und ein bis zwei Gefährten betrachten, größere Gruppen offenhalten. Fußgruppen, mehrere Reittiere, Gespanne, Passagiere und begleitete NPCs abdecken. F/E gemeinsam gegen Fristen, Kaufkraft, Regeneration und Ausrüstung abwägen. Danach D/C untersuchen. Keine neuen Hunger-, Durst- oder Ermüdungsmechaniken.
