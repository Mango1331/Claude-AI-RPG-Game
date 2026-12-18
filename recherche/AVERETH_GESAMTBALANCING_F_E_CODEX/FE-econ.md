# Gold, Lernzeit und der Weg zur Werkstatt

## Vom ersten Trank bis zum Rangwechsel

Wer mit 50 G in die Gilde eintritt, hat nach der Gebühr 30 G. Eine Heilung vom Regal kostet im Versuch 48 G, ein Ausdauertrank 30 G. Der Sofortkäufer hält 30 G zurück. Schon die erste Lücke zum gewünschten Vorrat ist bei dieser Strategie erwartbar. Erst wiederholte Lücken, verhinderte Aufbrüche oder dauerhaft ausbleibende Käufe würden einen Engpass belegen. Eine Pflicht, vor dem ersten Auftrag Vorräte zu kaufen, wäre unter diesen Bedingungen problematisch.

Die Anschaffungen verändern die nächsten Entscheidungen. Mit 400 G kann die Kriegerin einen schweren Hammer kaufen, mit dem bereits der Basisschlag kritisch treffen kann. Der Magier bekommt für dieselbe Summe einen Fokus, der beim Ausschalten eines Gegners einen Teil der eingesetzten Ressource zurückgibt. Beide könnten stattdessen einen magischen Fernangriff sofort lernen. Wer Zeit hat, kommt dafür mit 120 G und mehreren Leseterminen aus. Und wer nach E aufsteigt, kann die teurere Version suchen oder auf ein seltenes Stück aus einem anderen Reich sparen.

Grundlage sind [Wirtschaft und Handel, besonders U3 bis U12](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md), die [Verfügbarkeitskonzepte](../AVERETH_WIRTSCHAFTSSIMULATION/04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) und [Balancing III zu Tränken und Wirtschaft](../AVERETH_BALANCING_III/03_TRAENKE_UND_WIRTSCHAFT.md). Aus den früheren Modellrechnungen übernehmen wir die zu prüfenden Alternativen. Alle Zahlen im Folgenden stammen aus dem neuen Versuch, außer wo ausdrücklich anders angegeben.

## Versuchsregeln und Beweisgrenzen

In `rules.fe.economy` sind die folgenden Eingriffe einzeln wählbar. Fehlt der Schlüssel, bleiben die bisherigen Regeln maßgeblich.

- **reward** passt die veröffentlichten Vertragswerte bis L29 an. Ein reiner Lebendfang oder `DRIVE` erhält 55, 65 oder 75 Prozent des interpolierten Lohns für Ring 0, 1 oder 2 und 65 Prozent der Quest-XP. Ein einzelner `DEFEAT`-Baustein bringt ab dem zweiten Pflichtziel pro weiterem Ziel fünf Prozent mehr Gold, höchstens 15 Prozent. Bei `TARGET` oder `CLEAR` sind es zehn Prozent mehr. Auf fünf Gold runden wir erst am Ende. Die Festsetzung bleibt beim Aushang. Wer gefährlich spielt, eine Party mitbringt oder neu lädt, kann den veröffentlichten Preis dadurch nicht verändern. Bereits gebuchte Bedingungen bleiben gültig. Die einfache alte Laborabrechnung ohne echte Auftragsbausteine bleibt unverändert.
- **potion** multipliziert den F/E-Einkaufspreis von Wiederherstellungswaren. Bei Faktor 2 kosten HP, MP und STA im Testregal 48, 40 und 30 G. Die Referenz verlangt 24, 20 und 15 G. Heilwirkung und Rückkaufwert steigen dadurch nicht. Der Preis ist nur ein Versuchswert. Ein durch andere Kampfregeln nützlicherer Trank kann trotz des Aufschlags häufiger gekauft werden.
- **market** verbreitert reale Angebote bei bestehenden Fachhändlern. Bei Schutzstücken kosten fine, superior und exceptional das 1,3-, 1,8- und 2,4-Fache. Die Waffenpreisliste bleibt. Vor den Orts- und Gewerbefaktoren kommen je Effekt 40 G bei Bedingung, 75 G ohne Bedingung oder 140 G für ein festes Werkstattmuster hinzu, in E jeweils doppelt. Das ist eine erste Staffelung. Eine selten auslösende Bedingung kann im passenden Build mehr wert sein als der dauernde Bonus. Die Marge zwischen Ankauf und Verkauf schützt vor Arbitrage. Ein gekauftes Stück bleibt ein einzelner Gegenstand mit unverändertem Profil.
- **tuition** bietet beim arkanen Fachhandel ein Manual sowie in Städten einen Skill Stone an. Das Ziel ist in beiden Fällen dieselbe Technik, ein arkaner Eisangriff. So lässt sich der Preis für schnelleren Zugang getrennt vom Nutzen einer anderen Technik untersuchen.
- **maul** ersetzt im Versuch ab R2 beim Muster Quarry Bell die Schwertbasis durch einen schweren Hammer. Der Preis bleibt gleich. Die vier Werkstattmuster setzen zusätzlich `fe.combat` voraus. Sie werden bei der Erzeugung als feste Effekte geprüft und gelangen nicht in die allgemeinen Zufallspools oder die Liste der Unikate.

`src/v4/quests/core.js` setzt den Aushangpreis. `src/v4/fe_market.js` ergänzt die Tresenangebote, `src/v4/items.js` berechnet die Preise, `src/gear.js` prüft und prägt die Profile. Das Labor liefert Händler und Entscheidungen. Kauf, Verkauf, Anlegen, Verbrauch, Lernen und Zahlungen durchlaufen die vorhandenen Engine-Wege. `tools/sim/econ/career.mjs` ergänzt die freiwilligen Strategien `effect`, `study`, `manual` und `supply`. Die erste spart auf ein benanntes Muster und hält dessen Platz nach dem Kauf frei. Die beiden Lernwege geben dem rangpassenden Lehrmittel Vorrang. Die letzte strebt einen Heiltrank an, einen weiteren unter halber Gesundheit, einen weiteren in E und zusätzlich einen MP- oder STA-Trank. Die normale Einkaufsschätzung berücksichtigt Kampfeffekte nur unvollständig. Ein Kauf nach dieser Schätzung beweist keinen Effektgewinn.

## Was ein Auftrag wert ist

Bei L12 und Umfang 0,7 zahlt die bisherige Formel 525 G und 1.800 Standard-XP. Die 2.700 XP in User36 enthalten den persönlichen Testfaktor 1,5. Eine Kalibrierung auf 2.700 Standard-XP würde jeden normalen Auftrag in der Vergleichsrechnung verfälschen.

| Gleicher Umfang, L12 | Gold | XP ohne Testfaktor |
|---|---:|---:|
| Fang, Ring 0 / 1 / 2 | 290 / 340 / 395 | 1.170 |
| Treiben, Ring 1 | 340 | 1.170 |
| Jagd mit einem / vier Pflichtzielen | 525 / 605 | 1.800 |
| Zielgegner oder Räumung | 580 | 1.800 |

Diese Zeilen sind kontrollierte Angebote. Ein Wurf, eine Frist, ein Kampf auf dem Weg, Monsterbeute, Dungeonfunde und die individuelle Teilung können den Ertrag pro Reise stark verändern. Für den Fang ergeben sich bei Testfaktor 1,5 im Versuch 1.755 XP. Ein naher Fang kann weiterhin fast ein F-Muster finanzieren. Zu prüfen bleibt, ob sich `DRIVE` und Fang im Aufwand genug ähneln. Für eine Rettung mit Frist gilt der Fangabschlag nicht.

## Erreichbarkeit im Handel

Die Angebotsprobe nutzt Seed 387, jeweils neue unabhängige Figuren und gewöhnliche Händler des Labors. Ein Kauf wird zusätzlich mit einem offen gekennzeichneten Testzuschuss von 2.000 G geprüft. Das zeigt, was technisch erhältlich, bezahlbar und ausrüstbar ist. Für das tatsächliche Sparen zählen nur Laufbahnen mit regulären Einnahmen.

| Ort und Stufe | Ausrüstungsangebote insgesamt | Davon E | Lehrmittel |
|---|---:|---:|---:|
| Glassmere, Referenz L3 / L11 / L15 / L28 | 9 | 0 | 0 |
| Glassmere, Versuch L3 / L11 | 15 | 0 | 2 |
| Glassmere, Versuch L11 mit drei Meistern | 18 | 3 | 2 |
| Glassmere, Versuch L15 / L28 | 29 | 14 | 4 |
| Größenprobe Dorf, L15 | 9 | 0 | 0 |
| Größenprobe Kleinstadt, L15 | 11 | 0 | 1 |

Bei den Größenproben wurde nur die Siedlungsgröße in einer separaten Kopie verändert. Die sechs Laborhändler bleiben zur Vergleichbarkeit am Ort. Eine Häufigkeit für echte Dorfhändler lässt sich damit nicht bestimmen. Die Stadt liefert auch ohne Meister E-Ware, sobald die eigene Rangstufe erreicht ist. Das heutige Anlegelimit bleibt gemäß Auftrag bestehen. Der weitergehende Vorschlag U8 für freie Verwendung erbeuteter höherer Ränge und die komplette Grundartenabdeckung U6 sind eigene Produktentscheidungen.

| Muster | Preis F / E | Reale Wirkung und Grenze |
|---|---:|---|
| Split Second, Dolch | 280 / 930 | +6 Prozentpunkte Kritchance. Beim Basisschlag des Schurken ergaben sich insgesamt 12 % auf L4 und 15 % auf L17, jeweils ×1,5. |
| Quarry Bell, Hammer | 400 / 930 | +0,2 Kritmultiplikator. Am Basisschlag des Kriegers bei L4 und L17 in R2 4 % mit ×2,2. Der R1-Schwertversion fehlte dort eine eigene Kritquelle. |
| Second Voice, Zauberstab | 400 / 930 | Bei tödlicher Aktion bis zu zwei eingesetzte MP oder STA zurück. Ohne Kosten oder besiegtes Ziel kein Ertrag. |
| Thorn Thread, Robe | 270 / 683 | 4 % des tatsächlich abgezogenen gegnerischen Lebens als Heilung, abgerundet. Kein Ertrag aus Überschaden, höchstens 8 % des eigenen Maximums je Aktion. |

Die Einzelprobe kaufte die Muster in beiden Rängen, legte sie an und las die Kampfwerte über `characterCombatant` und `combatPassive`. Beim Krit wurde zusätzlich das Basisschlagprofil geprüft. Eine gemessene Kampfnutzung der Rückgabe oder Heilung benötigt tatsächliche Auslöser. Die gemeinsamen Obergrenzen gelten auch für Kombinationen mit Passiven.

Bei gemeldeten Zielen veranschlagt der normale Reiseplaner ab Glassmere 70 Minuten nach Asterhall (Spitzenstab 1.280 G), 575 Minuten nach Crownheart (Spitzenschwert 1.280 G) und 1.245 Minuten nach Blackgate (Spitzenrobe 755, Schild 685, Kettenrüstung 856 G). Das sind einfache Wege ohne Reiseereignisse. Wer die Robe sucht, zahlt für die Reise möglicherweise mehr Zeit als für ein weiteres Manual. Eine regionale Karte mit verlässlichem Angebot vor dem Aufbruch wäre wichtig. Ein automatischer Kauf in der Ferne oder ein Reiseerfolg ist daraus nicht abgeleitet.

## Unterricht oder Sofortlernen

Mit regulären Bedienwegen erlernten Warrior, Rogue und Mage in getrennten Proben auf L4 sowie L17 Frost Bolt und sahen die Technik in ihren Kampfaktionen. Die Ränge F/E liefern Grundschaden 10/15 bei 7/8 MP, jeweils mit INT-Skalierung und MATK. Der Stone kostete 400/800 G, wurde verbraucht und machte die Aktion sofort verfügbar. Der Kauf des Manuals zu 120/240 G allein gab keine Fertigkeit. Der Mage brauchte vier weitere Sitzungen zu je zwei Stunden, Warrior und Rogue je sieben. Die isolierte Probe setzt nach jedem Besuch einen freien Folgetag ohne zusätzlichen Verdienst an. Echte Reisen und Lerngelegenheiten im Abenteuer können diese Dauer verändern. Ob ein Kämpfer die magische Alternative tatsächlich wählt, zeigen erst die Aktionen in den Laufbahnen.

## Reguläre Laufbahnen in R1 und R2

Je Strategie oder Variante liefen 15 Karrieren ab L1, fünf pro Klasse. Sie nutzen dieselben Startseeds innerhalb der jeweiligen Vergleichsreihe, echte Gildenaufträge mit Jagd, Fang und Treiben sowie Rücksprünge nach Tod. Buchungen betreffen den behaltenen Verlauf. Für die Phasen zählt die Stufe beim Geldereignis, für die Einordnung eines Auftrags der Auftragsbeginn. Ein Levelaufstieg unterwegs kann eine Auszahlung in die nächste Phase verschieben. Endbestände sind Mediane, Einnahmen und Ausgaben sind Summen über alle 15. Die Pakete ändern mehrere Regeln gleichzeitig. Die beobachteten Unterschiede belegen allein keine Einzelursache.

**R1, L15 als Stopp.** In `R1_path` senkte Forge den Median beim Stopp von 973 auf 616 G. Der erste Ausrüstungskauf lag im Median auf L6 statt L7. Über 15 Figuren stiegen die Ausgaben für Ausrüstung von 12.340 auf 16.075 G. Sie kauften 28 statt 15 Heiltränke und zahlten dafür 1.344 statt 360 G. Zehn Figuren kauften ein Werkstattmuster, jedes Mal die Robe. Das motivierte eine gezielte Auswahl nach Effekten und die Korrektur des Hammers in R2.

**R2, L29 als Stopp.** Im normalen Kaufverhalten von `R2_path` erreichten in allen fünf Armen jeweils 15 von 15 das Ziel. Der Endmedian betrug 5.710 G in der Referenz, 5.651 in Combo A, 5.582 in A+K1, 3.175 in Forge und 3.217 in Craft. In beiden neuen Paketen kaufte jede Figur E-Ausrüstung, in allen drei Vergleichen keine. Der Markt trägt den Übergang von F zu E. Am Ende des zweiten Rangs gibt es wieder zu wenig zu kaufen.

| Abschnitt | Referenz, Bestand | Craft, Bestand | Craft, Zufluss | Craft, Abfluss | Ausrüstungskäufe Craft |
|---|---:|---:|---:|---:|---:|
| L1–7 | 157 | 118 | 4.858 | 3.044 | 15 |
| L8–14 | 959 | 542 | 22.121 | 16.546 | 55 |
| L15–21 | 3.101 | 1.042 | 29.963 | 21.743 | 48 |
| L22 bis Stopp | 5.710 | 3.217 | 35.687 | 2.220 | 3 |

Die 92.629 G Zufluss von Craft verteilten sich auf 78.355 G Gildenlohn, 14.221 G Verkaufserlös und 53 G direktes Kampfgold. Verkauf umfasst Material **und** ausgetauschte Ausrüstung. Diese Zahl wäre als reiner Beutewert irreführend. Auf der Ausgabenseite standen 41.007 G Ausrüstung, 1.430 G Unterkunft, 816 G Tränke und 300 G Anmeldung. Die 229 vergüteten Jagden brachten 61.280 G, die 40 Fänge 13.690 G und die zehn Treibaufträge 3.385 G. Die Referenz enthielt 174 Jagden, 74 Fänge und 38 Treibaufträge. Die Verteilung hat sich deutlich verschoben. Fang und Treiben müssen getrennt betrachtet werden, denn die zehn vergüteten Treibaufträge beanspruchten zusammen 26.512 Minuten, die viermal so vielen Fänge 40.806. Aus diesem kleinen, unterschiedlich zusammengesetzten Ausschnitt lässt sich keine exakte Bezahlregel pro Minute gewinnen.

**R2, Investitionen.** Bei `R2_invest` liefen alle Entscheidungen auf demselben Craft-Stand mit eigener Seedreihe. In allen fünf Armen erreichten 15 von 15 das Ziel. Vier Arme verzeichneten keinen Tod, beim Manual waren es zwei. Das reicht für keinen Sicherheitsvergleich.

| Freiwilliger Schwerpunkt | Bestand am Ende | Eingaben, Median | Ausgaben für Ausrüstung | Ausgaben für Unterricht | Ausgaben für Tränke |
|---|---:|---:|---:|---:|---:|
| Sofortkauf | 3.166 | 290 | 38.240 | 0 | 912 |
| Skill Stones | 2.290 | 327 | 34.377 | 18.000 | 1.104 |
| Manuale | 2.867 | 327 | 36.317 | 5.400 | 912 |
| Werkstattmuster | 3.104 | 287 | 37.740 | 0 | 1.008 |
| Situativer Vorrat | 3.134 | 290 | 37.971 | 0 | 1.460 |

- Alle 15 Leser und alle 15 Steinkäufer erwarben beide Rangstufen als Lehrmittel. Erfolgreich gelernt wurden 29 der 30 Manualtechniken und alle 30 Steintechniken. Beim Rogue mit Seed 1775411183 wurde die F-Technik erst auf L18 fertig. Das auf L19 erworbene E-Manual war bis zum Stopp noch nicht abgeschlossen.
- Alle fünf Krieger und alle fünf Schurken je Lernarm benutzten Frost Bolt. Die erhaltenen Verläufe zeigen beim Stein 173 und 208 Aktionen, beim Manual 101 und 140. Über beide Lernwege wurden beim Krieger 20 von 20 erlernten Rangversionen benutzt, beim Schurken 18 von 19. **Bei den Magiern blieben alle 20 erlernten Rangversionen ungenutzt.** Eine günstige Unterrichtsoption braucht eine tatsächlich fehlende Funktion. Ein weiterer magischer Standardangriff konkurriert mit dem vorhandenen Repertoire.
- Wer gezielt auf Effekte sparte, kaufte in beiden Rängen die gewünschte Waffe. Auf zehn Hämmer, zehn Dolche und zehn Zauberstäbe kamen zehn Roben. Die höheren Einzelpreise verdrängten andere Käufe. Der Endbestand blieb fast gleich. Ein teures Muster allein löst den Überschuss daher kaum.
- Die Versorgungspolitik kaufte 35 statt 19 Tränke aller Arten. Ihr Mehrverbrauch an Gold betrug nur 548 G über alle 15 Karrieren. Gerade mit Blick auf die Startkasse gibt es hier wenig Grund, den Preis aller Tränke nochmals anzuheben.

## Der späte Kauf in R3

Der Befund aus R2 war eng umrissen. In E2 gab es schon genug Geld, aber nur drei weitere Ausrüstungskäufe im ganzen Craft-Arm. Deshalb ergänzt `economy.masterpiece` bei aktivem Werkstattmarkt eine weitere Wahl. Erst eine echte, bekannte Meisterrolle eines Fachhändlers in einer großen Stadt und eigener Rang E eröffnen die passenden Muster in Qualität exceptional. Die Angebotsprobe in Glassmere ergibt je 1.480 G für die drei Waffen oder 885 G für die Robe. Das Stück verschwindet nach dem Kauf vom Tresen. Die persönliche Vorliebe entscheidet das Kaufverhalten und erzeugt keine Ware. Die Laboroption `market:'master'` stellt drei solche Händler für den Vergleich bereit. Ob ein Reisender tatsächlich alle drei an einem Ort trifft, ist damit offen.

In `R3_paths` hatten sämtliche Arme denselben Meistermarkt. Der erste verwendete das bisherige Startset. Die weiteren drei verwendeten die neuen Fähigkeiten. `patron` kauft normale Verbesserungen und priorisiert das persönliche Meisterstück, sobald es mit Reserve bezahlbar ist. `scholar` finanziert vorher die Skill Stones. Unter 15 Personen je Arm erreichten alle den vorgesehenen Stopp. Die Levelmediane beziehen sich nur auf Käufer.

| Wahl | Käufer eines Meisterstücks | Erster Kauf eines Meisterstücks | Gezielte Wunschwaffe | Endgold | Ausgaben in E2 |
|---|---:|---:|---:|---:|---:|
| Bisheriges Startset | 14 | L23 | – | 1.463 | 27.786 |
| Neues Set, Sofortkauf | 14 | L23 | – | 1.505 | 28.193 |
| Neues Set, persönliche Wahl | 14 | L23 | 14 auf L26 | 1.505 | 28.193 |
| Neues Set, Stein und persönliche Wahl | 13 | L27 | 4 auf L28 | 1.123 | 31.889 |

Der normale Käufer mit neuem Set setzte in E2 28.193 von 40.735 G Zufluss ein. Im Arm mit Steinen waren es 31.889 von 40.617 G. Die Meisterware wurde tatsächlich bezahlt und angelegt, ohne die Kasse leer zu erzwingen. Weil sich zwischen R2 und R3 auch Seeds, Ausrüstungsauswahl, Händler und weitere Regeln ändern, ist dies kein isolierter Effekt des Schalters.

Drei Beobachtungen sind für die Entscheidung wichtiger als der Endsaldo.

- Bei persönlicher Wahl wurden vier Hämmer anstelle von vier gleich teuren Dolchen gekauft. Die Summen für Ausrüstung, Unterkunft und Tränke blieben gegenüber dem Sofortkauf mit neuem Set identisch. Bei gleicher Qualität kann die Wahl zwischen häufigeren und stärkeren kritischen Treffern also einen eigenen Spielstil ausdrücken. Einen größeren Kampferfolg belegt die Reihe nicht. Alle 60 Figuren zogen sich aus der gewählten Anschlussprobe zurück.
- Unterricht konkurrierte wirklich mit Ausrüstung. Nur vier Figuren kauften nach dem Unterricht die gewünschte Meisterwaffe. Die meisten Meisterkäufe im kombinierten Arm betrafen die günstigere Robe. Von den zehn neuen Frost-Bolt-Techniken der Schurken wurden alle benutzt, zusammen 153 Mal. Bei Kriegern und Magiern blieben alle 20 ungenutzt. Der Unterschied zu den R2-Kriegern legt nahe, dass gerade das schon verfügbare Set den Wert des Unterrichts prägt. Für einen isolierten Nachweis müssten Set und Unterricht bei sonst gleichen Bedingungen gekreuzt werden.
- Ein L29-Stopp greift nach Auflösung des laufenden Auftrags. In R2 erreichten fünf von 75 Standardläufen sowie 13 von 75 Investitionsläufen mit der letzten Buchung L30, in R3 acht von 60. Der höchste Kauflevel dieser Reihen war L28. Hieraus folgt keine Aussage über das Spiel im D-Rang. Ebenso übersprangen in R1 16 von 60 Figuren die Schwelle L15 bis L16.

**Empfehlung für den Gegenreview.** Die bezahlbaren Basisstücke und die an Meister oder bestimmte Hauptstädte gebundenen Spitzenangebote sind die stärksten Kandidaten. Den Hammer mit eigener Kritchance beibehalten, die freie Wahl des Musters anzeigen und den Zeitpunkt des Kaufs dem Spieler überlassen. Die Lernwege liefern eine echte Alternative zwischen Geld und Zeit. Für ein allgemeines Kaufziel ist der einzelne Eisangriff zu einseitig. Keinen weiteren pauschalen Aufschlag für Tränke und keine Zwangskosten zur Beseitigung der Reserve. Vor einer Festlegung des Treiblohns die Reisezeiten und Zielauflagen getrennt vom Fang prüfen.
## Welche Anschaffungen danach interessant bleiben

Drei weitere Ideen folgen aus den tatsächlichen Kaufentscheidungen. Sie sind Vorschläge für ein späteres Experiment. Das Labor verbucht dafür weder Kosten noch Vorteile.

1. **Ein Fundstück anfertigen lassen.** Wer eine besondere Trophäe heimbringt, kann sie verkaufen oder einem spezialisierten Handwerker zur Verarbeitung geben. Der Spieler wählt Grundart und einen angebotenen Effekt. Vor der Zusage sieht er das feste Profil, die Anrechnung des Materials und einen Abholtermin. Eine nötige Anzahlung und die Restzahlung bei Abholung bleiben getrennte, geschützte Buchungen. Der Zeitkandidat aus der Handelsforschung sind ein halber bis zwei Tage. Aus dem Versuchspreis für ein Meisterstück ergibt sich ein erster Vergleichswert, kein pauschaler Mindestpreis. Eine solche Bestellung könnte eine Handelsreise ersetzen, sollte die Herkunft echter Unikate aber nie kopieren.
2. **Den passenden Lehrer suchen.** Die Magier bezahlten in R2 für eine Technik, die sie nie wählten. Ein Probeunterricht vor der Kaufentscheidung könnte den tatsächlichen Unterschied zu bekannten Fertigkeiten zeigen. Interessant wäre für einen Fernkämpfer etwa ein Verteidigungsmanöver gegen Nahkampfdruck. Dafür braucht es einen Lehrer, der die Technik nachweislich beherrscht, ein freies Zeitfenster und reguläre Lernpunkte. Eine einzelne Unterrichtsstunde würde sich mit der Ersparnis des Manuals und dem Zeitvorteil des Steins messen lassen.
3. **Einen Markttag mit der eigenen Route verbinden.** Ein vorab sichtbarer Katalog nennt Ort, Termin und Einzelstücke. Wer gezielt eine bestimmte Kombination sucht, kann einen Auftrag in diese Richtung wählen. Ein reisender Händler oder eine gelegentliche Auktion mit festen Gebotsgrenzen wären zwei getrennte Versuche. Beobachten sollte man Reisezeit, zusätzliche Kämpfe, Käufe und entgangene Aufträge. Der normale Einkauf bleibt jederzeit direkt möglich.

Die frühen Preise sollten Spielraum für einen Trank oder einen kleinen Kauf lassen. Der späte Überschuss ist auch eine Reserve für den nächsten Rang. Sobald D zugänglich wird, müssen Marktwert, Beute, Einkommen, Trainingskosten und effektiver Kampfgewinn neu gegeneinander geprüft werden. Keine der hier genannten Summen ist auf D oder C hochgerechnet.

## Abnahme und Nachvollziehbarkeit

- `node --test tools/sim/econ/fe.test.mjs` bestand in R1 mit vier, in R2 mit fünf und in R3 mit sechs Prüfungen. Die zusätzlichen Prüfungen decken den bezahlten Hammer und seine reale Waffenfamilie sowie die Rolle des Meisters, Rang, fehlende Kaufkraft, verbleibenden Einzelbestand, tatsächlich angelegte Ware und den kombinierten Lernkauf ab.
- Die Angebots- und Erwerbsprobe liegt im Experimentalbranch unter `avereth-engine/tools/sim/results/fe/Markt/`. Zur Reproduktion das dortige `FE-angebote.mjs` aus einem separaten, sauberen Stand von `avereth-engine` bei Quellcommit `129f97705` ausführen. Die Ausgabe nach stdout ergab zweimal SHA-256 `56351ee8a6bac184efc64eacdbc172352570c15954add22b6cbc279557cb130c`. Das Skript liegt im späteren Archivcommit `8f9ac386a`. Die Probe enthält noch keine R3-Meisterstücke.
- Die Reihe `R1_path` stammt von `e46dfe271`, `R2_path` und `R2_invest` von `129f97705`, `R3_paths` von `bdc65baa0`. Die Statistik liest jeweils `results.jsonl.gz`. Maßgeblich sind `gold_by`, `fe.phases`, `fe.purchases`, `fe.skills`, `fe.actions` und die behaltenen bezahlten Einträge in `contract_log`. Jede Reihe archiviert Plan, Metadaten und Prüfsummen separat.
- Die Laufbahnen belegen Kauf und Gebrauch unter den gewählten Strategien. Zufällige Verfügbarkeit in einer frei erzählten Welt, sämtliche Standard-Grundarten, die Preiswahrnehmung echter Spieler und der Wert eines bewussten Nichtkaufs bleiben offen. Bei einer späteren Übernahme sollte die Anzeige hoher Aufschläge erklären, warum Richtwert und Verkaufspreis abweichen. Die Plausibilitätsprüfung erfasster Erzählpreise verwendet weiterhin den alten Richtwert.
