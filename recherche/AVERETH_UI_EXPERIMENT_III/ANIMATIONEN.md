# Avereth III · Kampfregie, Gesten und Zeit

## Aktiver Katalog

`content/campaign_start.json` wählt Ruleset 2. `startClasses` liest die drei Klassen aus `classes.json`. Für die Auswahl überschreibt `starterPool` den historischen Pool mit `starter_aoe_pools`. So kommen Cleave, Arcane Wave und Fan of Blades in die aktuelle Auswahl. Die 18 Wahlfähigkeiten und drei Basisangriffe werden im Test einzeln mit einer frisch erstellten Figur der passenden Klasse ausgeführt. Mit Startausrüstung haben alle 21 unterschiedliche Bewegungs- und Effektkennungen und Zeitverläufe.

`weaponAttackOf` liefert bei einem Bogen Bow Shot, bei einer inkompatiblen Familie aus melee, heavy_melee, precision oder focus den Weapon Strike. Alle drei aktuellen Klassen unterstützen unarmed schon in ihrem eigenen Basisangriff. Der katalogisierte Unarmed Blow bleibt für tatsächlich gebuchte Fälle darstellbar. Bei einem normalen physischen Basisangriff oder Weapon Strike bestimmt das sichtbare Requisit den Ausdruck. Axt und Keule erhalten die schwere Geste, Speer den Stich, Dolch den kurzen Schnitt und Schwert den diagonalen Hieb. Der Stab bei Weapon Strike bleibt ein körperlicher Schlag. Die Galerie zeigt Bow Shot mit tatsächlich verbrauchtem Pfeil und die beiden Varianten Axt und Speer. Für diese beiden Beispiele erhält ein Mage im Test eine passende Fremdwaffe.

## Rezepttabelle

Alle Zeiten sind Millisekunden ab Aktionsbeginn bei 1×. Die Tabelle gilt ohne vorgeschaltete Bewegung, ohne Zusatzflugzeit und ohne besiegtes Ziel. Bei Defensivaktionen steht Kontakt für den vorgesehenen Wendepunkt der Geste. In der Tonfolge steht der optionale `cast` am Anfang, danach folgt die Freisetzung und nur bei vorhandenen Treffern ein Einschlag.

| Klasse | Kennung | Pose und Effekt | Freisetzung | Kontakt | Gesamt | Tonfolge | Gestaltung |
|---|---|---|---:|---:|---:|---|---|
| Warrior | `warrior.basic_attack` | `slash` | 680 | 1060 | 2590 | slash → hit | diagonaler Schwerthieb |
| Warrior | `warrior.heavy_slash` | `heavy` | 1390 | 1810 | 3830 | heavy → impact | weit ausholen, schwerer Abwärtshieb |
| Warrior | `warrior.guard` | `guard` | 610 | 1020 | 2600 | guard | Waffe hoch, Stand festigen |
| Warrior | `warrior.cleave` | `cleave` | 1080 | 1610 | 3590 | cleave → impact | breiter Schwung über getroffene Ziele |
| Warrior | `warrior.quick_slash` | `quick` | 440 | 730 | 2120 | quick → hit | kurzer, früh einsetzender Hieb |
| Warrior | `warrior.charge` | `charge` | 660 | 1060 | 2770 | heavy → impact | vorwärts geneigter Angriff nach gebuchtem Schritt |
| Warrior | `warrior.deflect` | `deflect` | 540 | 820 | 2240 | deflect | seitliche Abwehrbewegung |
| Mage | `mage.basic_attack` | `spark` | 790 | 1410 | 2910 | bolt → hit | kurzer Impuls aus der Zauberhand |
| Mage | `mage.arcane_bolt` | `bolt` | 1110 | 1840 | 3560 | cast → bolt → hit | Energie bündeln, kompaktes Geschoss |
| Mage | `mage.arcane_ward` | `ward` | 570 | 1480 | 3090 | ward | Barriere vor der Figur aufziehen |
| Mage | `mage.flame_lance` | `flame` | 1580 | 2460 | 4590 | cast → flame → burn | Energie verdichten, Feuerlanze, Glut beim Einschlag |
| Mage | `mage.arcane_wave` | `wave` | 1530 | 2630 | 4860 | cast → wave → hit | eine durchgehende Front für das getroffene Band |
| Mage | `mage.blink` | `blink` | 620 | 1300 | 2360 | blink | magischer Wechsel zwischen gebuchten Positionen |
| Mage | `mage.focused_ward` | `focus` | 960 | 1950 | 3910 | cast → focus | längere Konzentration, stärkere Barriere |
| Rogue | `rogue.basic_attack` | `cut` | 560 | 890 | 2290 | slash → hit | rascher Dolchschnitt |
| Rogue | `rogue.razor_cut` | `razor` | 610 | 945 | 2495 | quick → hit | tiefer Ansatz, aufwärts gezogener Schnitt |
| Rogue | `rogue.piercing_thrust` | `thrust` | 800 | 1140 | 2720 | thrust → hit | gerader, präziser Stich |
| Rogue | `rogue.long_lunge` | `lunge` | 790 | 1300 | 2970 | thrust → hit | weiter Ausfallschritt nach gebuchter Annäherung |
| Rogue | `rogue.evasive_step` | `dodge` | 320 | 850 | 1980 | dodge | bewegliche Ausweichgeste auf dem gebuchten Weg |
| Rogue | `rogue.fan_of_blades` | `fan` | 930 | 1700 | 3460 | fan → hit | gemeinsamer Klingenfächer über echte Ziele |
| Rogue | `rogue.guarded_cut` | `guarded` | 720 | 1130 | 3060 | slash → hit | Schnitt mit Rückkehr in Deckung |
| Waffe | `weapon.bow_shot` | `bow` | 1040 | 1770 | 3290 | bow → hit | spannen, lösen, Flug |
| Waffe | `weapon.strike` | `strike` | 670 | 1030 | 2540 | strike → hit | neutraler Nahkampfschlag |
| Waffe | `weapon.unarmed_blow` | `fist` | 510 | 840 | 2190 | strike → hit | kurzer unbewaffneter Stoß |

## Zusammengesetzte Testfähigkeiten

Die vier synthetischen Definitionen durchlaufen die produktiven Funktionen `defineSkill`, `learnSkill` und `orderedPhase`. Die Zeit ist die reale Szenendauer dieses Testfalls in Millisekunden.

| Test | Form und Element | Reale Treffer | Kosten einmalig | Dauer |
|---|---|---|---|---:|
| Ember Seed | bolt / fire | mon.a 28→4 | 8 MP | 3770 |
| Frost Arc | wave / ice | mon.a 54→28, mon.b 54→30 | 14 MP | 5070 |
| Twin Needles | thrust / wind | mon.a 54→43, mon.a 43→31 | 7 STA | 4280 |
| Storm Shell | ward / lightning | keine | 9 MP | 3090 |

## Vergleich anhand der Originalzüge

Gemessen wird die Summe der Szenenzeiten in Millisekunden im Regieplan, ohne Erwerbsmeldungen oder Antwortzeit des Modells. Die alte Referenz stammt aus der Projektion vor dem Umbau. Die Probe auf User32 umfasst M19, M33, M35, M37, M55, M57 aus Snapshot 02. Für User33 wurden zusätzlich die Quittungen aus der separaten Ereignisdatei auf Gleichheit geprüft. M28 und M56 liefern keine Kampfszene und gehen daher mit keiner Laufzeit ein.

| Lauf | Zug | bisher 1× | neu 1× | neu 2× |
|---|---|---:|---:|---:|
| User32 | M19 | 6820 | 11670 | 5835 |
| User32 | M33 | 10915 | 18250 | 9125 |
| User32 | M35 | 4675 | 8150 | 4075 |
| User32 | M37 | 4300 | 7640 | 3820 |
| User32 | M55 | 7325 | 12880 | 6440 |
| User32 | M57 | 4300 | 7640 | 3820 |
| User33 | M15 | 5370 | 9520 | 4760 |
| User33 | M29 | 9980 | 16520 | 8260 |
| User33 | M31 | 6320 | 10620 | 5310 |
| User33 | M33 | 4380 | 7910 | 3955 |
| User33 | M43 | 11125 | 18810 | 9405 |
| User33 | M45 | 4675 | 8330 | 4165 |
| User33 | M47 | 4300 | 6270 | 3135 |
| User33 | M57 | 6385 | 12450 | 6225 |
| User33 | M59 | 4300 | 7640 | 3820 |
| Gesamt | 15 Szenen | 95170 | 164300 | 82150 |

Im Gesamtvergleich läuft das neue Standardtempo 73 % länger. Mit 2× sind dieselben Szenen rund 14 % kürzer als bisher bei 1×. Die Zahl einzelner Schritte und der längere Nachhall bei besiegten Zielen ändern das Verhältnis pro Zug.

## Wie die Regie entscheidet

1. `src/ui/model/combat_view.js` filtert die sichtbaren Beteiligten und legt die datierte Ergebnisfolge vor. Ein Weg kennzeichnet seine unmittelbar zugehörige Aktion. Nur ein gebuchtes `crit.ambush` erlaubt den Hinweis auf einen kritischen Treffer. Ein bloßer Kampfbeginn genügt nicht.
2. `combatResult` in `src/ui/stage/combat-timeline.js` nimmt für ausgeführte Techniken den öffentlichen Katalog und bei Alaric zusätzlich seine eigenen Kampagnendefinitionen aus dem Eingangsstand. Inventar und unbekannte Gegnerfähigkeiten werden für diese Wahl nicht herangezogen.
3. `motionOf` in `combat-recipes.js` liefert nur Form, Element, Fläche und Größenfaktor. Die Auswahl folgt Schadensart, Effektarten, Reichweitenmerkmalen, Präzisions- und Arkantags, Munition, erstem bekannten Aspekt und Komplexität. Keine Formel, Beschreibung, Herkunft, ungebuchte Trefferzahl oder internen Zielwerte fließen in diese Darstellung.
4. `recipeFor` wählt zuerst die individuell gestalteten Katalogrezepte. Bei den zwei magischen Naturangriffen ohne Skill-ID gelten nur die exakten sichtbaren Aktionsnamen Hex bolt und Magical discharge einer Kreatur ohne Gegenstand. Andere Ereignisse mit brauchbarer Struktur kombinieren Bewegung und Effekt aus vorhandenen Bausteinen. Unbekannte Eigenschaften führen bei einem Angriff zur Geste der sichtbaren Waffe oder zum neutralen Schlag, bei einer sonstigen unklaren Aktion zur Ruhepose. Es gibt keine Textinterpretation durch einen Modellaufruf.
5. `battleScore` koppelt die Kosten genau einmal an die ausgeführte Aktion. Blink und Evasive Step laufen auf ihrem tatsächlich gebuchten Weg. Charge und Long Lunge führen einen extra ausgewiesenen Weg vor dem Angriff vor. Ohne Weg bleibt die Figur auf ihrer Position. Nachsetzen und Rückzug bleiben eigene Wege. Mehrere verschiedene getroffene Ziele erhalten dieselbe Freisetzung. Wiederholte Treffer auf ein Ziel lösen einzelne Gesten mit den tatsächlich gebuchten HP-Stufen aus.
6. `stageSlots` ordnet die Plätze pro Aufenthalt. Die Reihenfolge bei gemeinsamem x bleibt am Anfang und Ende stabil, auch wenn die Reise in anderer Reihenfolge stattfindet. In User33 M29 und M43 stehen A, B und C zu Beginn und am Ende in dieser Reihenfolge, die Wege erfolgen C, A, B. Zwischenpositionen können bei zeitversetztem Durchgang denselben Platz verwenden.

## Zeit, Ton und Grenzen

- Flugzeit für die gezeichneten Geschosse und Wellen wächst bei SHORT, MEDIUM und LONG um 90, 210 und 360 ms. Bei Projektilen erreicht die Geste ihren Höhepunkt beim Lösen, bei Nahkontakt am Einschlag. `phaseAt` gibt Vorbereitung, Bewegung, Kontakt und nach 430 ms die Ausklangphase zurück. Nur besiegte Ziele erhalten darin eine Fallbewegung.
- Beim Folgetreffer auf dasselbe Ziel verkürzt sich die Vorbereitung auf 55 %. Der vorherige Treffer hat dafür 780 ms Nachlauf. Besiegte Ziele bekommen mindestens 2560 ms Nachlauf, bei langsameren Rezepten die reguläre Zeit plus 750 ms. Der Übergang wartet auf keine weiteren Engineereignisse.
- Ein ausdrücklich abgefangener Treffer hat beim Einschlag akustisch Vorrang vor einem kritischen Treffer. Danach folgen Feuer, schwerer und gewöhnlicher Einschlag. Ein Feuereffekt fügt keine Zustandswirkung hinzu. Die Barriere leuchtet bei der Aktion und bei tatsächlicher Absorption auf. Die Abrechnung enthält nicht an jeder Stelle einen sicher erkennbaren Verfallszeitpunkt, daher gibt es keine angenommene durchgängige Restbarriere. Eine gewöhnliche Schadensminderung wird nie als vollständiger Block behauptet.
- Das unbekannte Verhalten künftiger Skills ist bewusst auf vorhandene Formen begrenzt. Ein Flächeneffekt folgt den sichtbaren getroffenen Zielen. Die nominale Zielauswahl löst keinen zusätzlichen Treffer aus. Der Regieplan ist eine reine Darstellung ohne Buchung, Persistenz oder Zufallsauswahl.

| Allgemeine Aktion | Pose | Freisetzung | Kontakt | Gesamt | Ton |
|---|---|---:|---:|---:|---|
| Schritt | walk | 190 | 840 | 1630 | step |
| Sprint | run | 180 | 1110 | 2360 | sprint |
| Ausweichen ohne Ortswechsel | sidestep | 270 | 670 | 1530 | dodge |
| Eintritt | enter | 160 | 750 | 1670 | encounter |
| Warten, neutraler Abschluss | idle | 320 | 670 | 1350 | – |
| Sieg | victory | 640 | 1110 | 2300 | – |

## Gezielte Abnahme

- `tools/stage_gallery/duels.mjs` liefert 32 aus den produktiven Kampffunktionen abgeleitete Testprojektionen. Jede enthält ausschließlich Gruppe, Anzeigename, Hintergrund und das öffentliche Ergebnis. Die synthetische Begegnung und die beiden freien Ausrüstungsbeispiele sind Testvoraussetzungen. Die Galerie erzeugt keine neue produktive Fähigkeit. Die vier Testdefinitionen stehen in `tests/ui/stage_recipes_fixtures.js`.
- Die Testserie `node --test tests/ui/stage_combat*.js tests/ui/stage_recipes.test.js tests/ui/stage_rig*.js tests/ui/stage_fx.test.js tests/ui/stage_sfx.test.js` bestand mit 37 von 37 Tests. Abgedeckt sind unter anderem die 21 individuellen Szenen, vier zulässige neue Techniken, alle Waffenfamilien, eine vollständige Absorption mit 8 abgefangenen Punkten und unveränderten 80 HP, Trefferfolgen, Bewegungszusammenführung, sichtbare Naturangriffe, Ausblendung verborgener Figuren, zeitliche Synchronisierung, vereinzelte und gemeinsame Treffer sowie Abbruch.
- Die separate Probe an 17 Originalausschnitten verglich Fehlerfreiheit der Faltung, die sichtbaren Treffer einschließlich Ziel und HP-Stufen, die Anzahl der Kostenereignisse und jeden dargestellten Weg. Die beiden Sortierregressionen wurden zusätzlich direkt in den Originalausschnitten geprüft. Das ist eine Daten- und Zeitprüfung. Sichtprüfung und Aufnahmen der vollständigen Übergänge erfolgen in der separaten Galerie- und Bühnenabnahme.
