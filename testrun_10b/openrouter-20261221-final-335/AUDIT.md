# Was .335 weiter braucht

Ausgangspunkt ist [D2 und H](../openrouter-20261221-d2-extractor/GPT_GEGENREVIEW.md) auf `1e330921`. Für die Gewichtung wurden auch [Explorer](../openrouter-20261220-world-explorer-334/GPT_GEGENREVIEW.md), [W3](../openrouter-20261221-open-world-gameplay/GPT_GEGENREVIEW.md) und [Narrator](../openrouter-20261221-narrator-lore/GPT_GEGENREVIEW.md) herangezogen. Die folgenden Entscheidungen gelten für das Experiment. Die Belege unterscheiden Originalantworten, Nachspiele und gezielt veränderte Kontrollen.

## Wer entscheidet über einen Angriff?

Die alte Freigabe verlangte einen bereits gewürfelten, geschlossenen PULSE im lokalen Szenenfenster. Sie scheiterte bei der Ankunft und ließ nur ein einzelnes Tier zu. Die erste örtliche Art konnte alle weiteren verdrängen, selbst wenn erst die zweite zur Stufe passte. Die Lagerregie überließ außerdem Alaric die Eröffnung. Ein höherer Zufallswert hätte keine dieser Ursachen beseitigt.

* **PULSE** behält Zeitfenster, Reisen, Rastunterbrechung, Entwicklungen und das Personal eines geöffneten Ereignisses. Die gefrorene Wegprobe in `pulse_ii.test.js` prüft Öffnung, Zeitpunkt und Halt auf sieben Routen. Auf einem ruhigen Reiseabschnitt gibt es weiterhin keinen Überfall.
* **Lokale Lage** wird nach Auflösung des Schritts einmal ermittelt. `commands.js` und `turn.js` bewahren sie für Erzähler und Weltübernahme im vorhandenen Zug auf. Es gibt keinen zweiten Begegnungswurf. Bei bekannter Ankunft zählen die tatsächlich angetroffenen Überlebenden. In freier Wildnis ab Risiko 3 zählen passende regionale Populationen mit ihrem gesamten Stufenfenster, Rang und ihrer Gruppengrenze. Eine offene andere Szene, Pause, ungeklärte Annäherung, Tarnung und eine gezielte Begegnung haben Vorrang. Angriffsgelegenheit, Besetzung und Initiative sind getrennte Dinge.
* **Envelope** begrenzt Gewalt und Zugriff auf Besitz. Bereits anwesende, handlungsfähige Gegner dürfen reagieren. Ein lokaler Bewegungsschritt unter Bedrohung darf ihre Reaktion nicht durch ein rein lokales Panel verschlucken. `world.js` prüft am Ende der Meldungen Ort, Präsenz, Lebenszustand, Deckung, Aufmerksamkeit und Richtung des Angriffs. Die Engine setzt HP, Reihenfolge, Verbündete und Beute fest. Ein Drittkampf zieht keinen unbeteiligten Beobachter hinein.
* **Grenze der Vereinfachung**. PULSE kennt weiterhin den Typ der laufenden Situation. Die örtliche Auswertung braucht diesen Ausschluss und einen gültigen V4-Schritt. Sie braucht weder einen offenen PULSE noch einen eigenen Zufallszustand. Ein bloßer Eintrag `hostile` darf die Erzählung nicht gegen den Spieler auslegen. Bei unklarer Zuordnung bleibt er handlungsfähig. Die Bühne zeigt das nun ausdrücklich an.

[Dieselbe Atlasprobe](abnahme/coverage.jsonl) über 392 Regionen variiert ausschließlich die Stufe. Die Tabelle zählt mögliche örtliche Eröffnungen unter 225 gefährlichen Regionen. Sie misst keine Angriffshäufigkeit.

| Stufe | D2 | .335 | Davon Gruppengröße über 1 möglich |
|---:|---:|---:|---:|
| 1 | 28 | 31 | 31 |
| 5 | 67 | 90 | 90 |
| 15 | 204 | 209 | 169 |
| 20 | 219 | 219 | 178 |
| 30 | 220 | 220 | 179 |

In allen fünf Durchgängen blieben die übrigen 167 Regionen und sämtliche Kontrollen mit verborgenem Spieler ohne diese Eröffnung. Der Leaf Wolf in `vale-09a` wird auf Stufe 5 neben dem stärkeren Bark Walker berücksichtigt. Die Gefahr eines bereits ausgewählten Lagers bleibt real. Das Spiel skaliert dessen Besatzung für den Besucher nicht herunter.

## Aktive Spielsysteme

| Frage | Entscheidung und Anschluss |
|---|---|
| Braucht eine eindeutige Bühnenwahl den Planner? | Die Auswahl wird weiterhin gegen den aktuellen Zustand aufgelöst. Die schon vorhandene lokale Route bleibt erhalten. Doppelte Aufbereitung und Ausführung entfallen. Freitext, Ziele und Bedingungen behalten die Interpretation. [58 HUD-Fälle und 19 Planungen](beleg-plan/PLANER.md). |
| Wie schützt man eine ausgesparte Figur oder eine Bewegungsgrenze? | Bei mehreren konkurrierenden Einzelzielen Rückfrage. Nicht zuordenbare Sichtungen bleiben im vorhandenen Konfliktpfad. `features.js` trennt Annäherung von Querung mit eigenem Beleg. Linn M129 bleibt vor der Gefahr bei 100 HP, wirkliche Querung endet bei 92 HP. Der Beleg kann selbst falsch interpretiert werden. |
| Wie viele Figuren muss die Welt behalten? | Selektive Persistenz für Kulisse bleibt sinnvoll. Kämpfer, Helfer, Geschäftspartner und tatsächlich getroffene Personen benötigen echte Identitäten. Bei gemeldetem Treffen gehört der Eintritt zum eigenen Schritt. Norris M236 erscheint einmal, in der Kontrollprobe kein Eintritt. [128 einzelne Neuauswertungen](beleg-party/BERICHT.md). |
| Wer weiß was? | Namen einmal pro Antwort unter der richtigen Zuständigkeit aktualisieren. Tatsachen, Gerüchte, Wissen und geteilte Erinnerung haben verschiedene Zeugen und Folgen. Die unveränderte Bestandsführung schlägt einen erzählten Verkauf. Falsche Übergaben und gemeinsame Fluchten dürfen sich nicht über Erinnerungen, Fakten oder Zeugen wieder einschleichen. |
| Wie weit reicht ein bekannter Name? | Der Atlas nutzt gemeinsame Straßenknoten für eine erste Grenzreise. Die Karte öffnet sich erst nach Ankunft. [Mara M269 und Ivo M286](beleg-sight/REISE.md) trennen belegte Route, Unterbrechung und unlokalisierte Quellen. Ein Fahrpreis allein bleibt ohne Fahrplanbeleg keine Ankunft. |
| Wie lässt sich eine Jagd wiederholen? | Die bestehende Figur bleibt bei Rückkehr erhalten. Die Spur eines fremden Kampfes gehört dem Habitat, ein Unterort erzeugt keinen zweiten Helfer. Passende Populationen werden anhand des vorhandenen Seeds ausgewählt. Kampfausgänge und XP für reine Helfersiege bleiben in `wild_encounters.test.js` getrennt. W3-Rudel nach konkreten Stufen und Gruppenspannen bleiben erhalten. |
| Was macht ein Fund zum Dungeon? | Fundort, Zugang und lebende Belegung behalten je einen eigenen Lebenszyklus. `wild_dungeons`, `living`, `r281_dungeon_lifecycle` sichern Entdeckung, feste Räume und Rückkehr. Eine Ruine muss nicht automatisch ein Dungeon sein. Kein zusätzlicher Generator, kein pauschales Respawn-Verbot. |
| Muss die Gilde Inhalt liefern? | Lokales Brett, Auftragsfamilien und Vertragsabschluss bleiben getrennt von frei gewählten Jagden und Reisen. Das Brett garantiert erfüllbare Aufträge und zahlt erst bei Abgabe. `quest_families`, `quest_field` und `local_travel` schützen die Rückkehr über bekannte Orte und den tatsächlichen Abschluss. |
| Wie verbinden sich Kampf, Jagd und Versorgung? | Der Körperplan steuert Beute und Figur. Gewöhnliches Geflügel hat jetzt ein passendes Profil. Vorhandenes Wild wird in derselben Einheit zubereitet, Haltbarkeit und Stückzahl bleiben bis zum Verbrauch gleich. [Linn M24–69](beleg-goods/linn.md). Keine zweite Kochwirtschaft. |
| Welcher Verkauf gilt? | Tarif, bedingte Bewertung, feste Zusage und Buchung bleiben getrennt. Regie und Bühne lesen dieselben Angebote und Quittungen. Bei Iris wurde die genannte Summe von 13 Gold nicht gutgeschrieben. Ein neuer fester Abschluss über 10 Gold ist eine Kontrolle. [Iris, Wren und Kite](beleg-goods/README.md). |
| Warum behalten wir Level, Skills und Ausrüstung? | XP, Passives, Kombinationen, Klassen und Waffen haben Folgen für Kosten, Reichweite und tatsächliche Auswahl. Die bestehende Entwicklung und die getrennte Benennung durch die Forge bleiben. `mv317_growth`, `u38_bow_growth`, `k5_links`, `k5_armor` bleiben die Prüfanker. Keine XP-Anhebung oder neue Balanceannahme. |
| Was geschieht vor und nach dem Kampf? | [Schleichen](beleg-sight/README.md) nutzt bei bekannten Beobachtern eine Vorschau desselben Würfels, bei unbekannten bleibt das Ergebnis offen. [Die Vorschau](beleg-art/README.md) zeigt eine drohende zweite Aktion an. Der Ausgang einer Flucht bleibt individuell. [Flint](beleg-party/BERICHT.md) belegt die Trennung. Erst die gekennzeichnete 1-HP-Kontrolle belegt eine Rettung. |
| Wie endet ein Angebot? | [Iris M44](beleg-deal/README.md) verwendet einen nachprüfbaren Sprecherbeleg. Erneut lesen, neu erzählen und Abbruch bleiben getrennt. Besitz wird an der Verhandlung gebucht. Ein Abbruch setzt den Kampf fort. |
| Müssen Rast und Weltzeit umgebaut werden? | Zeitkosten, Versorgung, Wache und Unterbrechungen bleiben bei den vorhandenen Buchungen. Die Tests `b278_camp`, `gd5_pulse` und `party_return` decken die Übergänge ab. Keine parallele Uhr oder nachträgliche Simulation aller Regionen. |

## Technische Bilanz

| Befund | Maßnahme und Nachweis |
|---|---|
| Derselbe Planungsauftrag beschrieb auch für Kämpfe viele sachfremde Wege. | Getrennte kurze Aufträge für Kampf und Erzählung, ein Ausführungsweg für gebundene Befehle. Mit der neuen Querungsregel sinkt der Median der 19 ersten Anfragen von 55.527 auf 28.683 UTF-16-Codeeinheiten. Bei 17 von 18 abgeschlossenen Freitextzügen gleiche Ergebnisse mit bisherigen Antworten. Iris M39 benötigt einen neuen Beleg, in der Kontrolle mechanisch gleich. Pike M27 bleibt nach zwei Längenabbrüchen ohne Buchung. Das ist keine Latenz- oder Qualitätsmessung. |
| Der Notlauf versprach sechs Zeilentypen und akzeptierte mehr. | Kurzer eigener Auftrag ohne Faden- und Gildenpflicht. Derselbe reduzierte Wortschatz begrenzt den Reader. Gültige Antworten bleiben erhalten. Nach leerem oder unlesbarem Ergebnis höchstens ein automatischer Ersatzversuch. Verhandlungen behalten ihren eng begrenzten Vertrag. |
| Mehrfaches Durchsuchen der Welt. | Ein Namensdurchgang pro Antwort, ein Personenindex je Ortskatalog, einmaliges Lesen der Jagdüberlebenden für die Auswahl, statische Tierprofile vorbereitet. Bei 24 Figuren und 240 Erinnerungen sinkt die Zahl gelesener Erinnerungseinträge von 25.440 auf 240 bei gleicher Ausgabe. |
| Die Kampfvorschau kopierte die Welt unnötig. | In den vier benannten Fällen 26 auf 7 vollständige Weltkopien, gleiche HP und Reihenfolge. Der Aufruf bleibt eine Vorschau. Öffentliche Merkmale steuern Figuren und Waffen. Keine verdeckten Werte im UI. |
| Parallelzustände und alte Schalter. | V4 und die feste Steuerroute für Erstellung und Befehle bleiben. Die interne Bezeichnung `v3` ist kein zweiter Kampagnenmodus. Anzeigeoptionen und lokale Reisen bleiben wegen unterschiedlicher Bedienkosten sinnvoll. Der Eventverlauf bleibt die Quelle für Revision und Reload. Keine zusätzliche Speicherung von UI-Prognosen. |
| Große Module und Abhängigkeiten. | `world.js` und `commands.js` bleiben groß. Ortsgefahr und Tarnvorschau wurden als getrennte Berechnungen herausgezogen. Eine Globalzerlegung der Schreibreihenfolge wäre ohne neue Nutzerwirkung riskant. Keine neue Laufzeitabhängigkeit. |

Weitere Grenzen bleiben die Darstellung einzelner unbekannter Figuren, mehrdeutige Pronomen, mehrere gleichartige Handelswaren, ungenaue Fernquellen und die Wiederholbarkeit längerer Jagden. Ein aggressives Zusammenführen ähnlicher NPCs, dauerhafte Erschöpfung ganzer Reviere, eine neue Fährsimulation und die Balance oberhalb der erprobten Bereiche sind zurückgestellt. Es gab keine Migration bestehender Buchungen.
