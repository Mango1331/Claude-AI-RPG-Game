# Rettung am Tor von Glassmere

**Ein Auftrag mit eigenem Ziel lohnt die nächste Spielprobe.** Der Krieger kann die Straße freikämpfen oder nach dem Abgang der Botin selbst ausbrechen. Bei voller Stärke bringt das Räumen etwas häufiger beide rechtzeitig in Sicherheit (239 zu 232 von 320). Verwundet und mit knappen Reserven kehrt sich das Verhältnis deutlich um (110 zu 202). Eine zusätzliche Regel für Rückendeckung hilft der Botin gelegentlich, kostet aber unter Umständen den Spieler das Leben.

## Was tatsächlich passiert

[Ausgangsfrage KFL-03](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md) · [Kampf und Reise](crossing.mjs) · [Versuchsplan](run.mjs) · [Grenzfälle](crossing.test.mjs)

Ise hat freiwillig zugesagt, eine Runde mitzukämpfen. Dann versucht sie in ihrem eigenen Zug, eine Meldung durch das Tor zu bringen. Jeder misslungene Ausbruch kostet ihren Zug. Sie versucht es weiter. Der Spieler kann sie decken, zurückbleiben, angreifen oder selbst fliehen. Nim bleibt als unbeteiligte Person am Straßenrand.

- Der Aufbau setzt eine explizite Zusage über `helper.agreement` voraus. `joinableHelpers` prüft den Beitritt. Ise steht nur in `enc.helpers`. Weder sie noch Nim treten der Gruppe bei. Jeder Versuch nutzt normale Initiative, NPC-Zielwahl, Spielerstopps, Kampflinie, Treffer und Fluchtwürfe. Der Versuch setzt Ises eigene Fluchtabsicht deterministisch vor ihrem nächsten Zug.
- Die neue Laboraufgabe verlangt, dass Ise **bis einschließlich Runde 3** ausbricht oder bis dahin lebend den geräumten Weg vor sich hat. Anschließend gilt die lokale Strecke als ungestört. Nach Kampfende buchen wir die fünf Minuten vom Straßenrand zur Gildenhalle nach `travelPlan` und `travelTimeEvents`. Der überlebende Spieler reist mit `arrivalEvents` ohne Party. Die eigenständige Ankunft der Botin wird über Orts- und Szenenereignisse gebucht. Früher Ausbruch zählt auch dann als Zustellung, wenn der Spieler später fällt. Die Frist betrifft den Aufbruch, keine künstliche Umrechnung von Kampfrunden in Minuten.
- Gemeinsamer Erfolg erfordert die pünktliche Zustellung und die Anwesenheit beider in der Halle. Hat der Spieler den Kampf vor Ises Klärung verlassen oder ist er gefallen, bleibt eine noch kämpfende Ise mit ungewisser Zukunft zurück. Ein Ausbruch oder ein Sieg garantiert damit keinen Auftragserfolg.
- Der Versuchsabschluss schreibt Ressourcen, Gegnerwunden, Tod und `endEncounterEvents` einschließlich XP zurück und prüft jeden Endzustand. Die Tests bauen den Abschluss aus JSON-Ereignissen neu auf. Keine vollständige Host-Abwicklung, keine simulierte Bezahlung, kein eingebauter GD5-Vertrag, keine neue Klasse. Die vereinbarte Frist, freie Reise nach dem Kampf und der Auftrag selbst sind Laborannahmen.

## Zehn Begegnungen und zwei Ausgangslagen

Die [Vorprobe](pilot.csv) zählte 1.024 Verläufe. Bei Mage kam die Regel „in Kontakt decken, dann ausbrechen“ auf 33/64 gemeinsame Erfolge gegenüber 19/64 beim Räumen. Darin steckten unterschiedliche Anschlusszüge. Die [Hauptprobe](main.csv) trennt deshalb die Deckung mit einer standortgleichen Kontrolle ab und ergänzt zwei neue Begegnungen, `hunt` und `rear`. Insgesamt 13.440 Verläufe, je Strategie 640 Starts. Die beiden Ressourcenlagen nutzen dieselben Seeds. Volle Startwerte oder 65 % HP abgerundet, 21 STA und 20 MP. Es werden mehrere Vorräte gemeinsam verändert.

| Profil und Regel | Beide rechtzeitig voll / knapp¹ | Zustellung | Geräumt | Spieler geflohen | Spieler gefallen | Ø Kosten² | Ø Runden | Ø XP |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mage · räumen | 128 / 36 | 536 | 208 | 0 | 432 | 27,31 | 3,51 | 464 |
| Mage · folgen | 168 / 145 | 538 | 38 | 346 | 256 | 11,09 | 2,74 | 222 |
| Mage · ohne Schritt, folgen | 161 / 133 | 536 | 38 | 317 | 285 | 11,20 | 2,84 | 214 |
| Mage · decken, folgen | 152 / 120 | 544 | 0 | 333 | 307 | 10,16 | 2,94 | 156 |
| Warrior · räumen | 239 / 110 | 540 | 429 | 0 | 211 | 41,72 | 5,45 | 1.098 |
| Warrior · folgen | 232 / 202 | 540 | 22 | 490 | 128 | 7,17 | 3,74 | 250 |
| Warrior · ohne Schritt, folgen | 235 / 201 | 540 | 22 | 488 | 130 | 7,27 | 3,88 | 246 |
| Warrior · decken, folgen | 229 / 195 | 546 | 0 | 494 | 146 | 6,34 | 4,03 | 212 |

¹ Je 320. Alle weiteren Spalten beziehen sich auf alle 640 Starts einschließlich Niederlagen. ² Brutto MP bei Mage, STA bei Warrior, vor Reiseerholung.

**Deckung vorerst zurückstellen.** Ein einzelner Treffer in gemeinsamem Kontakt kann anstelle einer anderen Nebenaktion genau diesen Gegner aus Ises nächster Fluchtprobe nehmen. Die Bedrohung bleibt real, der Gegner darf regulär reagieren. Nur ein lebender, tatsächlich verwundeter Gegner zählt. Der Hook filtert die realen Kontaktgegner. Er erzeugt keine Angriffe und gilt weder für die eigene Flucht noch für eine weitere Hilfsperson.

Gegen die gleiche Entscheidung ohne Deckung schafft Mage 47 zusätzliche gemeinsame Erfolge und verliert 69 andere. Warrior gewinnt 19 und verliert 31. Trotz etwas mehr Zustellungen leidet das gemeinsame Ziel. Bei Mage in `hunt`, Seed 72100 mit voller Stärke, bleibt die Katze mit 54 HP stehen. Ohne Deckung scheitert Ises Ausbruch und der nächste Bolt besiegt die Katze. Mit Deckung entkommt Ise sofort. Wer ihr nun blind folgt, scheitert dreimal an 15 % Fluchtchance und fällt. Fällt ein Würfel weg, können spätere Treffer und Fluchtwürfe trotz gleichem Seed andere Zahlen erhalten. Ein einzelner Gegenfall beweist daher keinen systematischen Nachteil.

**Revision mit vorhandener Vorschau.** Die [3.200 weiteren Verläufe](revision.csv) geben dem Spieler bei bestehendem Feindkontakt eine letzte Angriffschance, wenn das reguläre Maximum der vorgesehenen Technik laut `damagePreview` für die sichtbaren Rest-HP reicht. Keine Kenntnis eines künftigen Würfels. Gegen sofortiges Folgen steigt die gemeinsame Zielerfüllung bei Mage von 133 auf 139/320 (18 hinzu, 12 verloren), bei Warrior von 205 auf 221/320 (20 hinzu, 4 verloren). Unter dieser Folgeregel gewinnt Deckung gegenüber der standortgleichen Kontrolle diesmal 144 zu 133 bzw. 223 zu 218. Eine brauchbare Anzeige für die verbleibende Bedrohung ist aussichtsreicher als eine automatische Flucht- oder Deckungsregel.

## Ise und die zwei Angreifer

Mage, `shadow`, volle Stärke, Seed 72100. Ise streckt die Ratte vor dem ersten Spielerzug nieder.

| Verlauf | Gebuchte Folge |
|---|---|
| Sofort fliehen | Der Spieler erreicht die Halle unverletzt, Ise bleibt im Konflikt. Die vorhandene XP-Verteilung vergibt 480 XP aus der Ratte. Im Laufbahneintrag stehen null persönliche Gegnererfolge. Das ist bei wiederholt verfügbarem Helferkampf ein Prüfpunkt. |
| Räumen | Ise entkommt mit 38 HP. Der Spieler fällt gegen den Oger. Nur die Meldung kommt an. |
| Ward und folgen | Der L8-Schleim verbraucht 18 Barrierepunkte, der L10-Oger 32. Ise entkommt mit 73 HP. Der erste eigene Ausbruch scheitert, der zweite gelingt. Beide treffen ein. 56 Spieler-HP, 10 MP bezahlt, 480 XP. |

Ward verschiebt den tatsächlich bezahlten Effekt einmalig auf die nahe, sichtbare Helferin. In diesem Aufbau kann es auf Ise nur diese eine Barriere geben. Jeder Treffer mit Absorption wird mit Akteur, Runde, eingesparten HP und Herausforderung einzeln geprüft. So bleibt der zweite ausreichend starke Treffer sichtbar. Von 698 Übertragungen unter `wardExit` liefern 376 **Kämpfe** mindestens eine wirksame Abwehr gegen L10 oder höher, davon 176 auch eine rechtzeitige Zustellung. Ein Nachweis pro Lauf, keine Buchung als Spieler-Kill, PP oder Klassenfortschritt. Bei mehreren Barrierequellen wäre die einzelne Zuordnung direkt in der Absorptionsschleife nötig.

Wiederholtes Ward und Folgen erreicht insgesamt nur **219/640** gemeinsame Erfolge gegenüber 313 beim Folgen mit Angriff. Bei `hunt`, Seed 72100, verbrauchen drei Treffer 112 Barrierepunkte, doch Ise entkommt erst in Runde vier. Beide überleben und die Katze fällt. Die Frist ist verpasst.

## Reproduktion

Im Ordner `avereth-engine/tools/kampflabor/II/rettung` mit Node 24.22.1, lokal ohne Provider.

```sh
node --test crossing.test.mjs
node run.mjs pilot | cmp - pilot.csv
node run.mjs | cmp - main.csv
node run.mjs revision | cmp - revision.csv
node run.mjs show mage shadow 72100 full
node run.mjs show mage hunt 72100 full
node run.mjs show-revision warrior stones 81200 low
```

[Quellcode](crossing.mjs) enthält alle Gegnerprofile und Positionen. L10 Warrior oder Mage, L4 Rogue als Helferin. Die Versuche prüfen bewusst harte Fälle. Jeweils zwei von 640 Starts pro Profil in der Hauptprobe verlieren Ise schon vor der ersten Wahl. Seeds 100–107 für die Vorprobe, 72100–72131 für die Hauptprobe und 81200–81215 für die Revision. Das ergibt **17.664** vollständige Verläufe. Ein Seed wird in mehreren Feldern wiederverwendet.

- `clear` kämpft bis zum Ende, mit Guard bei verfügbarer Nebenaktion. `leave` versucht sofort zu fliehen. `retreat` verbindet möglichst Angriff und Rückschritt und flieht nach Ises Abgang oder Tod bei freiem Weg. `follow` versucht ab dann auch in Kontakt zu fliehen.
- `stand` und `standExit` verzichten im gemeinsamen Kontakt auf den Schritt. `screen` und `coverExit` setzen dort die Deckung ein. Die Varianten mit `Exit` im Namen versuchen später auch in Kontakt die Flucht, die übrigen warten auf einen freien Weg. `read` wählt bei einem Gegner am ersten Stopp `coverExit`, sonst `clear`. `ward` und `wardExit` geben bei Gelegenheit Ward, `mix` priorisiert Ward nur, falls vor Ise ein Gegner dran ist, sonst Deckung.
- Die Revision ergänzt `finish` beim Folgen, `testExit` als standortgleiche Kontrolle und `pinExit` mit Deckung. Die CSVs summieren ab `cleared` je Zeile. `positive/negative` vergleichen gemeinsame Erfolge gegen Räumen. `gain/loss` vergleichen Deckung mit der jeweiligen Kontrolle, Ward mit Rückzug bzw. Folgen, `mix` mit `screen`, `finish` mit `follow` und `testExit` mit `finish`. Im Pilot fehlt `standExit`, daher dort `coverExit` gegen `follow`. Sonst gilt Räumen als Referenz.
