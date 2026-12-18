# Frontier II · Handel, Lehrmittel und Trankwahl

## Was sich am Tresen ändert

Der Ausgangspunkt ist [GPT-FE-06](../GPT_GEGENREVIEW.md) mit den [vorigen Kaufproben](../FE-econ.md). Im ursprünglichen Frontier verschwanden neu berechnete E-Zusatzangebote genau beim Aufstieg auf D. Rollen, Standorte und Warenschlüssel hatten sich dabei gar nicht verändert. Zugleich kauften Magier in R2 20 Rangversionen des Eiszaubers und benutzten keine davon.

**Ranggrenze.** Mit `rules.fe.economy.keepE` bleibt ein einmal erreichter E-Zugang zum Stadtsortiment auch auf D und darüber erhalten. F sieht die normalen F-Angebote, vorhandene Ausnahmen einzelner Meister bleiben bestehen. Die Projektion setzt weiterhin eine passende Siedlung und das richtige Gewerbe voraus. Eine Waffe wird mit dem vorhandenen Handel gekauft. Das Recht, sie anzulegen, prüft separat die bisherige Rangregel. Ein Aufstieg erzeugt keine neue Ware anstelle eines verkauften Stücks. Die Probe behandelt nur die Zugangsschwelle. D-Preise und D-Balance bleiben offen.

**Lernen.** Mit `tuition` und `lessons` hat der arkane Fachhandel vier Lehrgänge. In der Kleinstadt gibt es F-Manuale. Die Stadt ergänzt Skill Stones und ab Rang E die zweite Stufe beider Lehrmittel. Die folgenden Werte stammen von bezahlten Einzelproben auf L4 und L17. Die Namen am Tresen und der vom bestehenden System erzeugte Skillname unterscheiden sich.

| Angebot → erlernte Technik | Spielentscheidung | Kosten je Einsatz F / E |
|---|---|---:|
| Ice Bolt → Frost Bolt | Ein magischer Distanzangriff mit INT und MATK bleibt für Nahkämpfer interessant. | 7 / 8 MP |
| Earth Ward → Stone Ward | Der Mage kann INT in eine Barriere investieren. Sie hält bis zur Zerstörung oder bis zum nächsten eigenen Zug. | 6 / 8 MP |
| Light Mend → Dawn Mend | Selbstheilung nach WIL. Bei vollem Leben verweigert die Engine den Einsatz ohne Ressourcenverlust. | 7 / 8 MP |
| Wind Strike → Gale Strike | Ein physischer Nahkampfangriff skaliert mit AGI, PER und ATK. | 6 / 6 STA |

Die Wahl zwischen 120/240 G für ein F/E-Manual und 400/800 G für einen Skill Stone bleibt bestehen. Wer das Manual kauft, kennt die Technik erst nach hinreichend vielen Lernpunkten. Die Laborstrategie nutzt bis zu 120 Minuten je anschließendem Besuch. Ein Skill Stone wird bei erfolgreichem Erlernen verbraucht. Die drei neuen Lehrgänge verwenden die vorhandenen validierten Funktionen für Barriere, Heilung und Nahkampf. Das System für die Zusammenstellung von Fähigkeiten bietet derzeit keine eigenständige Bewegungs- oder Kontrollfunktion. Ein Wind-Aspekt allein verschiebt niemanden. Die bestehenden Meisterstücke bleiben echte Einzelangebote. Für eine individuelle Anfertigung fehlen weiterhin belegte Auftrags-, Abhol- und Restzahlungswege. Die Kasse setzt dafür keine hypothetischen Kosten an.

## Preis und Kaufverhalten getrennt variieren

- Der bisherige Schalter `potion` skaliert den F/E-Einkaufspreis. Bei 1, 1,5 und 2 kostet ein Heiltrank 24, 36 beziehungsweise 48 G. Nach der Registrierung verbleiben 30 G aus 50 G Startkapital. Ein frei verfügbarer Nachkauf wäre dann nur in der niedrigsten Stufe möglich. Eine persönliche Mindestreserve kann auch das verhindern. Bei Mana sind es 20, 30 und 40 G, bei Ausdauer 15, 23 und 30 G.
- Der optionale Schalter `healPct` berechnet die HP-Wirkung aus dem maximalen Leben, dem angegebenen Anteil und der individuellen Trankstärke relativ zum F-Standard von 30 HP. Mit 0,2 heilt ein Standardtrank bei 300 maximalen HP bis zu 60 HP. Vorher waren es 30. Bei 100 maximalen HP sinkt die Wirkung auf 20. Das kann das frühe Risiko und den Wert späterer Vorräte gegensätzlich verändern. Die gemeinsame Funktion `restoreEffect` begrenzt die Heilung auf den Fehlbetrag. MP und STA folgen weiterhin ihrer eigenen Menge. Der Aktionsplatz im Kampf ist ein eigener Schalter.
- Die optionalen Faktoren in `gearPrices` wirken bei aktiviertem `market`. Erst die bestehende Grundpreiskurve, dann Rang und Qualität als Faktoren auf den Grundpreis. Den bisherigen Effektaufschlag steuert separat `effect`. Gewerbe und Region folgen danach. Beispiel für eine Sensitivitätsprobe sind `F=0.9`, `E=1.15`, `exceptional=1.1`, `effect=0.75`. Der Hammer kostet dann F superior 339, E superior 958 und E exceptional 1.728 G. Frontier verlangt 400, 930 und 1.480 G. Der Effektpreis beeinflusst weder die Höhe des Bonus noch die Ankaufsgrenze.
- Im Labor wählen `investment:'study'`, `'manual'` und `'scholar'` mit `lesson` gezielt `ward`, `mend`, `strike` oder `bolt`. Die Vorgabe `adaptive` wählt für Mage die Barriere, für Warrior Heilung und für Rogue den Eisangriff. Diese Zuordnung ist eine Kaufpräferenz. Alle Klassen können jedes Angebot erwerben. Ohne Angabe bleibt der bisherige Eisangriff das Ziel. `scholar` kombiniert den Stein mit der späteren persönlichen Wahl eines Meisterstücks.
- `investment:'supply'` ändert die Vorratspolitik. Ziel ist ein Heiltrank, ein weiterer unter halber Gesundheit und ein weiterer in E. Danach folgt abhängig von der Klasse ein Mana- oder Ausdauertrank, falls keiner vorhanden ist. Die gewöhnlichen Strategien Sofortkäufer und Draufgänger streben zwei beziehungsweise drei Heiltränke an. Die Vorratsstrategie ändert weder Preise noch Kampfregeln. Eine zusätzliche MP- oder STA-Flasche ist als Kauf belegt. Ihren Nutzen belegt erst ihr Einsatz.

## Gezielte Abnahme

`node --test tools/sim/f2/economy.test.mjs tools/sim/econ/fe.test.mjs` bestand mit zehn von zehn Prüfungen. Die vier neuen Prüfungen waren vor dem Eingriff rot. Vor der Korrektur ergab die D-Projektion eine leere E-Auswahl, der gewünschte Schutzstein und das Manual führten zum Eisangriff, die Preiskurve blieb unverändert. Die erste Testfassung versuchte, direkt eine D-Figur anzulegen. Das Labor erlaubt nur L1 bis L29. Der eigentliche Grenztest führt deshalb die L29-Figur mit der regulären letzten XP-Buchung zu L30.

1. Ohne neue Parameter ist das alte Frontier-Verhalten bei L14, L15 und L30 erhalten. Mit `keepE` stimmen E-Zusatzangebote und E-Lehrmittel bei L15 und L30 überein. Nach einem Kauf auf L29 bleiben die übrigen Angebote beim tatsächlichen Rangwechsel erhalten. Der Versuch einer zweiten Belastung für das bereits verkaufte Stück scheitert.
2. Alle vier Lehrgänge wurden jeweils auf F und E gekauft, erlernt und unter den Kampfaktionen gefunden. Die beiden Selbstanwendungen wurden außerdem mit dem regulären Kampfhandler ausgeführt. Die Barriere entstand, Heilung kostete Ressourcen und stellte fehlendes Leben wieder her. Ein weiterer Besuch buchte keinen zweiten Kauf derselben Technik.
3. Der Magier lernte die E-Barriere aus einem bezahlten Manual an mehreren getrennten Übungstagen. Die Folgezeiten in dieser Probe sind künstlich vorgerückt. Karrierezeiten stammen aus den jeweiligen echten Verläufen.
4. Preisprobe mit allen drei Hammerstufen, tatsächlichem Heiltrankkauf und Überheilungsgrenze. Bei der Zwischenprüfung unterschritt eine Gleitkommaberechnung die mathematische Hälfte von 957,5 um einen Rundungsrest. Die Faktorvariante normalisiert deshalb vor der abschließenden Goldrundung auf sechs Nachkommastellen.

Die Einzelproben verwenden ein Testbudget von 2.000 G. Das belegt Zugang und Funktion. Aussagen zur realen Finanzierbarkeit und taktischen Nutzung erfordern die regulären Karrieren. Das Produkt benötigt nur die aktivierten Regeln, `src/v4/fe_market.js` und `src/v4/items.js` auf dem vorhandenen Frontier-Stand. `tools/sim/econ/career.mjs` modelliert die Entscheidungen im Labor. Die historische Laborregel für prozentuale Heilung bleibt als bisherige Kontrolle separat erhalten.

## Der erste Rangwechsel im Screening

`S_path` umfasst 30 Startfälle je Arm, zehn pro Klasse. Alle 480 Verläufe erreichten den vorgesehenen Stopp ab L15 und kauften Ausrüstung. Die Tabelle zeigt die beiden Ausgangsstände und die drei neuen Kombinationen, bei denen in diesem Screening keine Figur starb. Die Auswahl ist explorativ. Das obere Ende des 95-%-Wilson-Intervalls bei null von 30 liegt bei 11,4 %. Aus mehreren Armen mit denselben Starts entstehen keine zusätzlichen unabhängigen Fälle.

| Arm | Betroffene Figuren | Heiltränke gekauft / verbraucht | Erster Ausrüstungskauf, Level / Eingabe | Gold am Ende, Median [Q1–Q3] | Bezahlbare Heiltränke nach Rücklage |
|---|---:|---:|---:|---:|---:|
| .314 | 5 | 31 / 1 | 7 / 44,5 | 1.037,5 [817,5–1.157,75] | 41,5 |
| Frontier | 4 | 46 / 17 | 6 / 41,5 | 651 [572–856,5] | 12,5 |
| P01 | 0 | 36 / 6 | 4 / 29 | 746 [599,5–805,25] | 14,5 |
| P06 | 0 | 37 / 7 | 4 / 28 | 747 [586,25–800] | 19,5 |
| P11 | 0 | 30 / 0 | 4 / 28 | 743,5 [619,5–803,25] | 29 |

Die letzte Spalte misst die Kaufkraft. Von jeder Endkasse werden 30 G zurückgelegt, dann wird die Zahl der zu diesem Preis bezahlbaren ganzen Heiltränke ermittelt. Erst danach wird der Median gebildet. Die Zahl veranschaulicht den Unterschied zwischen nahezu gleich großen Kassen. Für P01, P06 und P11 galt dieselbe Frontier-Ausrüstungspreiskurve. Die Heiltrankpreise betrugen dagegen 48, 36 und 24 G. Nur P11 verwendete in dieser Dreiergruppe die prozentuale Heilung und den Hauptaktionsplatz. Auch andere Regeln variieren. Die frühere Ausrüstung lässt sich daher weder einem Preis noch einer isolierten Kampfänderung zuschreiben.

Von .314 zu Frontier erlebten drei Starts in beiden Armen einen Tod, zwei nur in .314 und einer nur in Frontier. In den drei ausgewählten Paketen starb jeweils keine der fünf betroffenen .314-Figuren erneut. Die Medianänderung der Endkasse je gepaartem Start gegenüber .314 betrug −307 G in Frontier, −326,5 G in P01, −289 G in P06 und −237,5 G in P11. Diese Größe ist vom Unterschied der beiden Gruppenmediane zu trennen.

## Nachbefund zur aktiven Ausrüstungsanzeige

Beim Anlegen eines E-Dolchs zeigte die Vorschau `Effective +NaN · combined bonus NaN → NaN`. Die Berechnung der Ausrüstungseffekte im Kampf war korrekt. Der Vergleich für Ausrüstung fragte aber bei Kritchance, kritischer Wucht, Lebensraub und Rückerstattung einen Attributnamen ab, den diese vier Effekte gar nicht besitzen. Außerdem lag ihre Grenze außerhalb des alten Tabellenfelds für Attributboni.

Die korrigierte Vorschau liest dieselben berechneten Werte und Obergrenzen wie die aktiven Passiven. Für den Dolch lautet das Ergebnis ohne weitere Effekte `Effective +6 pp · combined bonus 0 → 6 pp`. Sind bereits 15 Prozentpunkte vorhanden, bleiben fünf von sechs Punkten wirksam. Die gemeinsame Grenze liegt bei 20 Punkten. Beim Hammer bedeuten 20 interne Einheiten eine Erhöhung des Multiplikators um 0,20, höchstens 0,50 aus dieser Effektgruppe. Für die Robe sind es vier Prozent bis zur gemeinsamen Grenze von zehn Prozent, für den Zauberstab zwei MP oder STA bis zu sechs. Die Vorschau zeigt die Summe der Bonusquellen. Ein Treffer, eine Heilung oder der tatsächlich zurückerstattete Betrag hängen zusätzlich von der konkreten Aktion ab.

In der isolierten Kopie schlugen zunächst alle vier Prüfungen in `tools/sim/f2/gear-view.test.mjs` fehl. Nach der Korrektur von `src/gear_view.js` und dem gemeinsamen Export der Grenzen aus `src/passives.js` bestanden vier von vier. Die 24 Kombinationen decken je Muster beide Ränge und drei Zustände ab, mit freier, teilweise belegter und vollständig belegter Grenze. Kaufvergleich, Ausrüstungsvorschau und die Rückmeldung des tatsächlichen Ausrüstungsbefehls auf einer Zustandskopie wurden jeweils mit der Kampfberechnung verglichen. Der Ausgangszustand blieb dabei gleich.

## Der Preisversuch bis L10

`S_price` trennt drei Preislagen, zwei Aktionsplätze, zwei Einkaufsstile und zwei Vorratsentscheidungen. Die 24 Gruppen verwenden dieselben 30 Starts, je zehn pro Klasse. Alle 720 Karrieren erreichten den vorgesehenen Stopp. Pro Tabellenfeld steht **normal / Versorgung** innerhalb derselben Spielweise. Die Todesfälle zählen Figuren mit mindestens einem Tod einschließlich späterer Rücksprünge. Gekaufte und verbrauchte Tränke, Ausgaben sowie Käufe stammen aus dem behaltenen Verlauf.

| Einkauf | Platz | Preis HP | Betroffene von 30 | HP gekauft | HP verbraucht | Alle Tränke in G | Erste Ausrüstung, Eingabe im Median |
|---|---|---:|---:|---:|---:|---:|---:|
| Sofort | Neben | 24 | 4 / 4 | 43 / 25 | 18 / 16 | 1.032 / 1.100 | 42 / 43,5 |
| Sofort | Neben | 36 | 4 / 4 | 40 / 24 | 16 / 14 | 1.440 / 1.624 | 48 / 48 |
| Sofort | Neben | 48 | 4 / 4 | 41 / 21 | 15 / 13 | 1.968 / 2.008 | 51 / 50 |
| Sofort | Haupt | 24 | 5 / 5 | 32 / 18 | 2 / 1 | 768 / 952 | 43 / 43,5 |
| Sofort | Haupt | 36 | 5 / 5 | 31 / 16 | 1 / 1 | 1.116 / 1.366 | 48 / 48 |
| Sofort | Haupt | 48 | 5 / 5 | 31 / 16 | 1 / 1 | 1.488 / 1.768 | 51 / 50 |
| Draufgänger | Neben | 24 | 8 / 8 | 70 / 29 | 12 / 11 | 1.680 / 1.216 | 45 / 39 |
| Draufgänger | Neben | 36 | 9 / 8 | 67 / 28 | 9 / 10 | 2.412 / 1.798 | 51 / 48 |
| Draufgänger | Neben | 48 | 10 / 8 | 69 / 26 | 9 / 10 | 3.312 / 2.248 | 58 / 49 |
| Draufgänger | Haupt | 24 | 11 / 11 | 61 / 24 | 1 / 1 | 1.464 / 1.096 | 46 / 39 |
| Draufgänger | Haupt | 36 | 10 / 11 | 61 / 23 | 1 / 1 | 2.196 / 1.618 | 55 / 49 |
| Draufgänger | Haupt | 48 | 10 / 11 | 61 / 23 | 1 / 1 | 2.928 / 2.104 | 63,5 / 49,5 |

**Die Nebenaktion ändert die Verwendung stärker als der Preis.** Bei 36 G und gewöhnlichem Sofortkauf wurden in den behaltenen Verläufen mit Nebenaktion 16 Heiltränke verbraucht, mit Hauptaktion nur einer. Von 30 Starts mit Hauptaktion starben fünf Figuren mindestens einmal, mit Nebenaktion vier. Genau ein Start wechselte zum Überleben, keiner in Gegenrichtung. Die Wilson-Intervalle von 7,3–33,6 % bzw. 5,3–29,7 % sind breit. Bei Draufgängern mit normalem Vorrat standen zwei vermiedenen Todesverläufen ein neuer gegenüber. Ein Sicherheitsgewinn ist damit unsicher.

**Die Versorgung ist ein echter Zielkonflikt.** In allen 360 gepaarten Vergleichen änderte sich der Warenkorb, in 277 auch die gekaufte HP-Menge. Beim Sofortkauf verteuerte die zusätzliche Ressource trotz geringerem Heilvorrat die Einkäufe in jeder Preisstufe. Bei Draufgängern mit bisher drei Flaschen Zielvorrat war das Gegenteil der Fall. Bei 48 G und Nebenaktion wurden im Median neun Eingaben früher Ausrüstung gekauft. Zwei zuvor betroffene Figuren erlebten keinen Tod mehr, keine kam neu hinzu. Die Reserve nach dem Kauf ist separat zu bewerten. Bei 36 G und Nebenaktion hätten Sofortkäufer nach 30 G Rücklage am Ende im Median noch 9 / 10,5 Heiltränke finanzieren können. Draufgänger kamen auf 12,5 / 13.

Der unmittelbare Nutzen von Mana- und Ausdauertränken war klein. Die Auswertung zählt 126 MP- und 240 STA-Käufe in den zwölf Versorgungsgruppen. Aus den Itemaktionen im Kampf abzüglich des HP-Verbrauchs ergeben sich sechs zusätzliche Einsätze. Alle sechs entfallen auf Varianten desselben Magierstarts mit Seed 2583352504 und zweimaligem MP-Kauf. Die Taktik greift erst zur Ressource, wenn selbst der günstigste bekannte, kostenpflichtige Spezialangriff dieser Art nicht mehr bezahlbar ist. Für eine sparsame Spielweise ist ein einzelner bedarfsabhängiger Heilvorrat interessant. Eine pauschale Empfehlung für die zusätzliche Ressourcenflasche folgt aus dieser Probe nicht.

Der Mittelpreis von 36 G mit Nebenaktion ist eine plausible Variante für den weiteren Vergleich. Der Vorrat wird tatsächlich genutzt. Bei 48 G verzögert sich die erste Ausrüstung gegenüber 24 G gerade bei offensiven Käufern. Die simulierten Eingaben sind Handlungen im Labor. Die Mediane zur ersten Ausrüstung umfassen nur Käufer. Bei Sofortkauf mit 48 G als Nebenaktion kauften 29 von 30 normalen Käufern Ausrüstung, bei Draufgängern mit Nebenaktion und 36 oder 48 G jeweils 29 von 30 in beiden Vorratsarmen. Alle übrigen Gruppen lagen bei 30 von 30.

**Reproduktion.** Die Quelldaten sind die beiden Archive `S_path` und `S_price` unter `avereth-engine/tools/sim/results/f2/` mit Quellcommit `278e75cef`. Der Aufruf `node tools/sim/f2/kassen.mjs S_path S_price` aus `avereth-engine` liest die komprimierten Rohzeilen, prüft die Prüfsumme, gleicht jede Endkasse sowie die Trankbuchungen ab und kontrolliert vollständige Paarungen über Klasse, Fallgruppe, Wiederholung und Seed. Für die HP-Menge gilt Anfangsvorrat plus bezahlte Käufe abzüglich Endbestand. Die Daten enthalten bei diesen Vergleichen keinen zusätzlichen Heiltrankverbrauch zwischen den Kämpfen. Die Paarungen sind Vergleiche gleicher Startbedingungen. Nach abweichenden Entscheidungen können sich Verläufe und Würfelfolgen trennen.
### Abverkauf über die Ranggrenze und veränderte Preise

Der erste aktive Probeexport Spur deckte sieben überholte Erwartungen in vier Testdateien auf. Die Suite prüfte beispielsweise noch 14 statt 18 Ausrüstungseffekte, drei Rüstungspreise ohne die neuen Qualitätsaufschläge und eine zu kleine Testkasse für den Warenkorb. Das Paar aus Kettenrüstungen zu 72 und 88 G kostet im aktiven Spur-Profil 94 und 158 G. Der Warenkorb zeigt deshalb 252 G. Beim Wiederverkauf des ersten Stücks erhält die Figur weiterhin 36 G. Der geschützte Ankauf verwendet die Hälfte des kleineren Betrags aus Richtwert und Kaufpreis.

Bei der Prüfung fiel zusätzlich ein echter Bestandsfehler auf. Der Stadtmeister konnte ein einzelnes E-Schwert für 350 G verkaufen und es anschließend unter der Kennung des regulären Stadtsortiments erneut anbieten. Eine erfolgreiche Buchung schloss nur die erste Angebotskennung. Die Probe buchte einen Kauf über den bestehenden Warenkorb und reproduzierte danach dieselbe Ware unter einer zweiten Kennung. Mit der Korrektur berücksichtigt der F/E-Tresen für diesen Warenschlüssel auch bereits angenommene E-Ausrüstungsangebote desselben Händlers am selben Ort. Der Verbrauch eines Einzelstücks bleibt bei Rangwechsel und beim Wechsel der Meisterrolle bestehen. Die reichlich vorhandenen Tränke verwenden weiterhin ihre gewöhnlichen Nachfüllregeln.

Die gezielte Prüfung der isolierten Exportkopie umfasste 41 Ausrüstungs- und Handelsfälle sowie den Chromium-Warenkorb bei 1.440 × 900, 980 × 640 und 740 × 520 Pixeln. Sowohl die aktiven Spur-Preise als auch eine Gegenprobe mit Trankfaktor 1,5 und den geänderten Ausrüstungsfaktoren bestanden. Die 41 nichtgrafischen Prüfungen bestanden außerdem in einer separaten Kopie ohne F/E-Schalter. Die erwarteten Preise sind eigenständige feste Testwerte. Der Betrag nach der Transaktion, genau eine Buchung je Position, Wiederherstellung, ungültige Auswahl und Ablehnung bei fehlendem Gold bleiben überprüft.
