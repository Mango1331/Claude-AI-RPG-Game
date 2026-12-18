# Bestätigung auf neuen Seeds

[Gesamturteil](README.md) · [Methodik](VERFAHREN.md) · [Laufbahnen](TABELLEN.md) · [Rohdaten und Abnahme](ABNAHME.md)

Nach dem Festlegen von Frontier wurden vier Serien mit Seedbasen 90411 bis 90414 gerechnet. Es gab danach keine Optimierung. Die Referenz `product` läuft mit ausgeschaltetem F/E-Paket. A entspricht der früheren Kombination aus Basisangriff, Nebenaktion für Trank und Guard, Banditenausbildung und regionalen Gegnern. A+K1 fügt den historischen Kritversuch hinzu. A+K1+M senkt außerdem Magierschaden um fünf Prozent und erhöht die MP-Kosten für Fläche um 30 Prozent. Die historischen Arme stammen unverändert aus `configs/balancing3/variants.json`. Sie dienen als Vergleich, einschließlich ihrer früheren Vereinfachungen.

## V_fight · 3.360 Kämpfe

Pro Zelle 224 Kämpfe. Die Zahlen trennen Sieg, Flucht und Tod. Alle Arme verwenden pro Situation dieselben ursprünglichen Fähigkeitensets und einen Heiltrank. Die drei zusätzlichen Starttechniken beeinflussen diese Probe nicht.

| Regelstand | Warrior S/F/T | Mage S/F/T | Rogue S/F/T | Verbrauchte Tränke W/M/R |
|---|---|---|---|---|
| .314 | 84/124/16 | 186/17/21 | 84/135/5 | 0/0/0 |
| A | 107/113/4 | 212/2/10 | 85/133/6 | 93/64/30 |
| A+K1 | 126/94/4 | 212/2/10 | 97/120/7 | 82/61/47 |
| A+K1+M | 126/94/4 | 212/2/10 | 97/120/7 | 82/63/47 |
| **Frontier** | **128/87/9** | **201/6/17** | **113/105/6** | **64/101/71** |

Die geänderten Regeln bringen gegenüber .314 in diesem Mix echte Siege. Nur in einem der beiden Arme gewannen beim Warrior 0-mal die Referenz und 44-mal Frontier, beim Mage 3- und 18-mal, beim Rogue 0- und 29-mal. Ein exakter zweiseitiger Test auf diesen ungleichen Paaren ergibt jeweils p unter 0,002. Die Werte beschreiben die ausgewählten Zellen, ohne Korrektur für Mehrfachvergleiche. Sie begründen weder eine Zielquote noch die Häufigkeit im freien Spiel. Die Trankzahl null der Referenz ist eine Entscheidung der Labortaktik bei Hauptaktionskosten. Ein Mensch kann selbstverständlich trinken.

| Situation, je 84 | .314 S/F/T | Frontier S/F/T |
|---|---|---|
| Zwei Banditen L4 gegen L5 | 18/38/28 | 38/25/21 |
| Geist und Goblin aus großer Distanz | 28/56/0 | 31/52/1 |
| Drei schwächere Greifvögel, eigene Eröffnung | 84/0/0 | 84/0/0 |
| Hinterhalt eines Elitebären | 0/70/14 | 18/59/7 |
| Rückkehr gegen Bandit und Wolf | 84/0/0 | 84/0/0 |
| Eigener Hinterhalt gegen gepanzerten Boss | 28/56/0 | 75/6/3 |
| Oger und Schamane | 28/56/0 | 28/56/0 |
| Zwei Greifvögel L29 gegen L28 | 84/0/0 | 84/0/0 |

**Die Verbesserung konzentriert sich stark auf den Boss.** Von 88 zusätzlichen Siegen entfallen 47 auf eine einzige Situation, in der ein veränderter Körperplan, der Hinterhalt und die Bossphase zusammenwirken. Die Spitzen der gesamten Aktion sinken dort sogar von 200 auf 185. Gegen Oger und Schamane steigt die höchste Aktion von 165 auf 241, ohne dass die Gruppe insgesamt mehr gewinnt. Keine dieser beiden Zahlen misst allein die Stärke einer Klasse.

Ein Warrior gewinnt gegenüber A+K1 nur zwei Kämpfe mehr und stirbt fünfmal häufiger. Der Mage bleibt offensiv stark, verbraucht aber erheblich mehr Heilung. Für denselben Mage-Wert von 212 Siegen in den historischen Armen gibt es hier keinen Grund für die zusätzliche pauschale Kürzung. Beim Rogue treten neben 29 zusätzlichen Siegen gegenüber .314 immer noch 105 Rückzüge auf. Die Ambush-, Reichweiten- und Mehrfachschlagregeln verdienen eine eigene Bewertung im Gegenreview.

## V_path · 120 vollständige Laufbahnen in Glassmere

24 gleiche Starts je Arm, davon acht pro Klasse. Reguläres Brett, kein Ersatz, Sofortkäufer mit normalem Markt, keine neue Starttechnik gewählt. Alle 120 erreichen die Zielschwelle mit Neuladen. Todesereignisse im zweiten Zahlenpaar sind die Summe aller Fehlversuche, nicht bloß die Zahl betroffener Figuren.

| Stand | Aktiv F / E in Tagen | Welt gesamt | Eingaben bis 15 / Ende | Läufe mit Tod / Tode | Endgold | Später wirksames Passiv | Elitebär zum Schluss S/F/T |
|---|---|---:|---|---|---:|---:|---|
| .314 | 3,95 / 14,03 | 27,0 | 139,5 / 307,5 | 4 / 7 | 5.565,5 | 2 | 14/9/1 |
| A | 3,83 / 14,19 | 26,2 | 139,5 / 315,5 | 6 / 10 | 5.802 | 1 | 20/3/1 |
| A+K1 | 3,73 / 14,00 | 26,0 | 137 / 315,5 | 5 / 7 | 5.812,5 | 1 | 21/2/1 |
| A+K1+M | 3,73 / 13,54 | 24,5 | 135 / 307 | 4 / 5 | 5.725 | 1 | 20/2/2 |
| **Frontier** | **4,21 / 8,67** | **25,1** | **156,5 / 297,5** | **5 / 9** | **3.396,5** | **24** | **20/4/0** |

F beansprucht im Kandidaten mehr Eingaben und 10 statt 8,5 Versuche bis Stufe 15. E bleibt aktiv gut doppelt so lang, verkürzt sich aber deutlich gegenüber .314. Die Wartezeit aufs Brett steigt im Median von 9,2 auf 11,0 Tage. Das scheinbar schnellere Gesamtspiel verdeckt dadurch die zähere erste Hälfte. Alle neun Tode von Frontier fallen in Stufe 2 bis 6. Vier davon betreffen Stufe 2. Zwei passieren auf dem Weg. Der späte Elitebär L28 ist ein separater Nachkampf. 11/24 Figuren überschreiten bei der letzten Buchung 29 und erreichen 30, im Produkt nur 1/24. Beschränkt man die Betrachtung nachträglich auf Stufe 29, bleiben 10/3/0 bei 13 Figuren versus 13/9/1 bei 23. Diese Teilmengen sind ungepaart.

**Passive und Welt.** Alle 24 Frontier-Figuren erhielten vor Stufe 15 ein Angebot. Im ganzen Lauf kamen 43 Ordinary und 21 Rare, 59 der 64 angenommenen Angebote waren später an mindestens einer Anwendung beteiligt. Die Referenz hatte sechs Rare und zwei spätere Anwendungen auf Ebene der Angebote. Kein Legendary. Die neuen Lebensräume brachten 28 bezahlte Bären- und 29 Greifenjagden. Bei 35 von 93 späten Kämpfen am Einsatzort erreichte der stärkste Gegner mindestens die eigene Stufe. Die Referenz hatte 0 von 87. Beide Gruppen gewannen jeden dieser Kämpfe. Auch die 313 behaltenen Straßenkämpfe der Kandidaten endeten alle mit Sieg. Daraus folgt keine Gefahrlosigkeit einer Reise, denn Neuladen entfernt tote Versuche aus dem fortgeschriebenen Zustand.

**Wirtschaft.** Der Kauf einer E-Waffe gelang allen 24 Figuren, in der Referenz keiner. Im späten E kamen dennoch im Mittel 2.242 G netto aus Verträgen und 201 G aus Verkäufen. Nur rund 90 G gingen noch in Ausrüstung. Die 41 gekauften Heiltränke über die ganze Karrieregruppe verteilen sich auf F. Ein dritter Preisaufschlag würde diesen späten Überschuss kaum treffen. Der Meistermarkt ist eine eigene Zugangsfrage.

| Frontier, 24 je Phase | Endgold¹ | Vertrag² | Verkauf / Kampfgold² | Ausrüstung / Verbrauch² | Vertrags- / Kampf-EP² |
|---|---:|---:|---|---|---|
| F1 | 207,5 | 305,8 | 38,1 / 0,7 | 76,8 / 46 | 1.296 / 1.929 |
| F2 | 657,5 | 1.261,5 | 189,1 / 0,4 | 965,2 / 36 | 4.611 / 3.325 |
| E1 | 1.063 | 1.531,7 | 492,4 / 1,3 | 1.586,5 / 0 | 7.222 / 5.962 |
| E2 | 3.396,5 | 2.241,9 | 200,6 / 0,2 | 89,7 / 0 | 10.868 / 7.932 |

¹ Median pro Lauf. ² Mittelwerte pro Lauf, gerundet. Gebühren und Übernachtungen im Kontostand enthalten. Arbeitszeit, Rückreise, Trankgebrauch und Verteilung sind mit der [Kontenauswertung](ABNAHME.md) je Zelle abrufbar.

## V_styles · 120 Laufbahnen mit anderen Prioritäten

Je Profil und Arm zwölf Läufe, vier pro Klasse. Die Profile teilen ihre zwölf Startseeds. Verschiedene Startstädte, Käufe und Spielweisen unterscheiden sich bewusst in mehreren Punkten. Der direkte Paarvergleich gilt jeweils innerhalb einer Zeile.

| Profil | .314 Ziel / Tode | Frontier Ziel / Tode | Frontier Eingaben / Gold¹ |
|---|---|---|---|
| Anfänger, keine Ausrüstungskäufe, endgültiger Tod | 7 / 5 | 5 / 7 | 184,5 / 2.506 |
| Vorsicht, defensiv, Asterhall, Neuladen | 12 / 12 | 12 / 12 | 325,5 / 3.024 |
| Ein Begleiter, Asterhall mit Meister, Neuladen | 12 / 2 | 12 / 2 | 428 / 1.832,5 |
| Offensiv, höhere Aufträge, endgültiger Tod | 11 / 1 | 11 / 1 | 261,5 / 1.822 |
| Zielsparer, lehnt Passive ab, Ersatz erlaubt | 12 / 0 | 12 / 2 | 246,5 / 3.624,5 |

¹ Median einschließlich vorzeitig beendeter Läufe. Der kürzere Weg eines verstorbenen Anfängers ist kein schnellerer Aufstieg.

- **Anfänger.** Vier Warrior, ein Mage und zwei Rogues starben. Drei Tode durch Gruppen, einer durch einen Geist und einer bei einem Straßenhalt liegen auf Stufe 2–8. Zwei Figuren auf 18 und 20 unterlagen Weißbären auf 23 und 25. Die neuen Aufträge können schwächere Figuren also tatsächlich gefährden. Überlegenheitshinweise und Annahmeentscheidungen sind gerade hier wichtig. Die Variation zwischen zwölf Starts reicht für eine Warnung, nicht für einen belastbaren allgemeinen Anstieg des Todesrisikos.
- **Gruppe.** Frontier zahlte für 327 Gildenabschlüsse in Summe 93.395 G brutto und buchte 61.987 G persönlich. Die Referenz erreichte 299 Abschlüsse mit 91.640 G brutto und 78.135 G persönlich. Die Zustände der Gruppe können sich unterwegs ändern. Wir haben die Belege gelesen und keinen festen Halbierungssatz unterstellt. Der langsamere Erwerb trotz hoher Kampfkraft ist ein Zielkonflikt. Im Duo stiegen die Eingaben von 361 auf 428.
- **Ersetztes Brett.** Im Kandidaten stehen 180 bezahlte Gildenaufträge mit 58.725 G und 264.343 EP separat neben 17 bezahlten Ersatzaufträgen mit 2.845 G und 14.475 EP. In der Referenz stehen 203 Gildenabschlüsse und 17 bezahlte Ersatzabschlüsse. Die 33 abgelehnten Passiven im Kandidaten ergaben null Anwendungen. Daraus folgt kein isolierter Nutzenwert für die Annahme. Der Arm verändert zugleich Kaufverhalten und Brett.
- **Vorsicht.** Die zwölf Todesfälle verteilen sich im Kandidaten auf fünf Figuren, unter .314 auf vier. Dass beide Arme das Ziel erreichen, sagt deshalb wenig über das Frustrationsrisiko aus.

## V_earned · 54 Starts mit erworbener Ausrüstung

18 gepaarte Starts in Asterhall je Set, sechs pro Klasse, Meistermarkt, reguläre Erwerbskosten. Alle erreichen die Schwelle mit Neuladen. Der feste Nachkampf gegen Panzerbestie L27 und Wolf L24 aus kurzer Distanz endete 54-mal mit Sieg. Selbst wenn alle 11 Überschreitungen auf 30 separat bleiben, liefert er keine Rangfolge. Die drei Pakete testen Spielstile, keine isolierten Preiseffekte.

| Weg | Endgold | Eingaben | Tode / betroffene Figuren | Erworbene Passive / mit Einsatz |
|---|---:|---:|---:|---:|
| Ursprüngliches Flächenset, spontaner Kauf | 1.680 | 298 | 3 / 2 | 48 / 46 |
| Neue Technik mit Fläche, Manuale | 1.366,5 | 277,5 | 5 / 3 | 50 / 48 |
| Spezialisierte Zweierkombination, Wunschwaffe | 1.488 | 303 | 4 / 3 | 44 / 41 |

**Techniken tatsächlich genutzt.** 36 gekaufte Manuale führten bis zum Ende zu 26 erlernten Techniken. Alle sechs Rogues nutzten mindestens einen Eisblitz, ein Mage ebenfalls, kein Warrior. Das unterscheidet den Warrior mit Storm Step vom alten Set der zweiten Runde. Beim Mage zählt der erste Eisblitz drei Einsätze gegenüber 180 von Thunderstone. Die automatisierte Wahl ist sehr selektiv. Eine persönliche Präferenz für Kontrolle, Element oder erzählerische Passung kann sie nicht abbilden.

**Alternative Entwicklungen.** Im Manualarm tauchen Guarded Thunderstone und seine weitere Entwicklung sowie Guarded Twin Fang auf. Im spezialisierten Warrior-Set standen 84 Einsätzen von Storm Step 82 Einsätze von Rushing Heavy Slash gegenüber. Die Rogues dieses Sets benutzten 160-mal Twin Fang und 179-mal den Basisangriff. 16 von 18 spezialisierten Figuren kauften gezielt ihre Meisterwaffe. Die Waffen sind damit als Kaufziel erreichbar. Einen nötigen oder den hohen Aufpreis rechtfertigenden Vorteil gegenüber dem spontan gewählten Gegenstand weist der Nachkampf nicht nach.

## Was sich übertragen hat

Die Häufigkeit beobachtbarer Passivwirkungen, ein erreichbarer E-Markt, echte Käufe fremder Techniken und das späte Jagdangebot blieben auch auf neuen Seeds sichtbar. Alle vier Bestätigungsserien zusammen haben 726 verschiedene Startseeds. Keiner kommt in den 954 verschiedenen Startseeds der Entwicklung vor. Die Fallauswahl blieb bewusst eng. Schon die Wahl der Stadt und des Marktes ändert die verfügbaren Kaufwege deutlich. Die Wirkung in einem langen, frei erzählten Dungeon oder einer anderen Region ist damit offen.
