# GD3 · Von der Gildenhalle zur eigenen Jagd

Ein Spieler erledigt eine Lieferung in fünf Eingaben. Mit dem bisherigen Lohn kann er sich nach der Jagd ein Schwert anfertigen lassen. Mit unserem neuen Kleinauftrag muss er nach denselben fünf Eingaben und zwei erfolgreichen Jagden selbst dann passen, wenn er alles verkauft. Seine beste Chance ist ausgerechnet die „freiwillige“ Folgearbeit. Sie erscheint auf einem der beiden untersuchten Bretter gar nicht.

Das ist der wichtigste Befund aus dem Zusammenspiel der fünf [GD2-Entwürfe](GD2_AUSWAHL.md). Wer mehr Wege eröffnen will, muss die **Alternativen im selben Spielstand** noch bezahlen, überleben und erkennen können. In keiner der folgenden Proben wurde ein Produktstand umgebaut.

## Ein Durchlauf über die Systemgrenzen

[Programm und Einzelergebnisse](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/1fcd390760b9ae4c2fff63ad2c5335bab62356f8/avereth-engine/tools/gd/bench/hunt) in `session.mjs` und `session.json`. Zwei Stile, zwei Seeds und drei Einkommenswege. Zehn fortsetzbare Verläufe und zwei fehlende Folgeangebote. Jeder spielbare Verlauf verzweigt bei Pear Weight, sofern die Bestellung möglich ist. Keine Geldinjektion. Nur für diese Anschlussprobe gelten folgende Bedingungen.

1. **Alderwatch.** 50 G, Registrierung am besetzten Gildenschalter für 20 G, Brett lesen. Fest gesetzter Vergleichsstand Proven und L17 wie in E. Absichtlich kaum angespartes Gold. Eine organisch reich gewordene L17-Figur kann ganz anders handeln.
2. **Arbeit.** Die echte HUD-Auswahl führt über Annahme, Kauf von zwölf Rationen, Rückkehr und Abgabe. Zwei Varianten des Tarifs. In einem dritten Arm nach dem Kleinauftrag zusätzlich bis zu sieben Morgen nach der Feldfolge schauen und, falls angeboten, die blockierte Straße räumen. Letzteres ist eine eigene Entscheidung, kein Zwang. Die Kontrolle sucht nach einem realen Aushang. Ohne Angebot gibt es keinen künstlichen Lohn.
3. **Entwicklung.** Den gespeicherten Hostverlauf neu laden. Den vollständigen Ereignisstrom einschließlich der Buchungen in den Jagdversuch übernehmen. Die freien Punkte für Schild bzw. Bogen verteilen. Aus dem bereits offenen A0-Klassenangebot Offense bzw. Precision annehmen. [D](GD3_ENTWICKLUNG.md) verändert **dieses** bestehende Angebot nicht. Die [zweite Kette ab L13](GD3_JAGD.md#ein-jagdausflug-drei-abzweigungen) prüft gezielt die Entstehung der neuen Auswahl aus gespielten Zügen.
4. **Jagd.** Erholen und über den Atlas ins F-Revier Pale Wicks. Gewöhnliche Keiler und danach am selben Ort ohne zweite Rast der gezeichnete L11-Keiler mit A. Beide Seeds wurden wegen der vorhandenen Lieferung und der geeigneten Population gewählt. Am Schild bleibt der Hieb mit Guard meist im Kontakt. Der Bogen kann sich einen Schritt entfernen und mit Reedline Shot in die Ansage hinein kontern. Die Kämpfe bleiben auch für die höherstufigen Figuren echte Züge. Alle zehn schaffen beide Jagden. Kein einziger der beiden Kämpfe zahlt hier Technik-PP.
5. **Markt.** Heimreise, Pear Weight, vorhandenes Personal und Öffnungszeit. Entweder alles verkaufen oder mit einem Hauer Rampart als überlegenes F-Schwert bzw. F-Kurzbogen bestellen, einen Tag warten, abholen, anlegen und den Rest verkaufen. Schon der Preis für **F** genügt zum Gegenbeispiel. Aus einem F-Hauer wird keine E-Waffe.
6. **Prüfung im Feld.** Weiter nach Crownless Horns, nach gleicher Rast in die gezielte Jagd auf einen Frostwurm. Gesamtzustand mit Geldkette nach dem letzten Kampf erneut aus den Ereignissen aufbauen. 16 abschließende Kämpfe, 16 Siege. Alle zehn Verkaufswege führen auch mit der Startwaffe zum Sieg.

Je Tabellenzeile zwei tatsächlich gespielte Starts, Bell Ward und Reedline Shot mit Twin Shot. Gold vor Abreise und nach dem Handel. Der Stern weist auf einen Weg ohne verfügbares Folgeangebot hin.

| Seed und Arbeit | Gold nach Abgabe | Nach Verkauf | Nach Kauf und Restverkauf | Ausrüstung erreichbar |
|---|---:|---:|---:|---|
| 2 · bisher | 398 | 414 | 115 | beide |
| 2 · klein | 45 | 61 | – | keine |
| 2 · klein und Straße | 425 | 441 | 142 | beide |
| 14 · bisher | 398 | 434 | 135 | beide |
| 14 · klein | 45 | 81 | – | keine |
| 14 · klein und Straße* | – | – | – | kein Aushang in sieben Morgen |

**Seed 2, Bogen.** Auf der bisherigen Route kommt der erste Keiler noch auf L17, die Bestie bereits auf L18. Mit dem kleinen Auftrag bleibt der Held in beiden Kämpfen L17. Als er dem L15-Wurm gegenübersteht, ist das plötzlich ein Vorteil. Derselbe einzelne Schuss beendet beide Kämpfe. Bei L17 zählt er mit 18 PP, bei L18 ist das Ziel unter der wirksamen Schwelle und bringt null PP. Die längere Folge bringt den Helden schon vor der ersten Jagd auf L18. Die Arbeiten enden bei Minute 575 bzw. 3.050. 2.475 Minuten Mehrzeit bis zur Abgabe kaufen die zusätzliche Möglichkeit, wenn sie gelistet ist.

**Seed 14, Schild.** Auf dem bisherigen Weg endet der letzte Kampf nach drei Eingaben mit 92,7 % HP und 33 PP. Mit neuem Schwert nach zwei Eingaben mit 93,6 % HP und 18 PP. Ein Tag Wartezeit und 299 G weniger Restgeld sparen einen Zug und kosten in dieser Folge 15 PP. Die schnellere Waffe verringert die tatsächlichen Anwendungen. Die Beobachtung reicht nicht aus, um einem Effekt die gesamte Differenz zuzuschreiben.

**Konsequenz.** Die alternative Gildenarbeit hat eine Geschichte und einen Preis. Den extrem niedrigen Einheitstarif zurückstellen. Auch das Ausrüstungsangebot darf keinen exklusiven Zugang zu einem grundlegenden Kampfstil verleihen. Trennung von Erfahrung, Meisterschaft und Geld beibehalten, die Gründe für ausbleibende PP erklären. Die Spieler sollen die Spur vertagen und sich nach einer anderen Einnahmequelle umsehen können.

## Fünf Prüfungen im Überblick

Die Berichte erläutern Varianten, Rohformate, Spielzüge und Regelfälle. A0 bezeichnet [4.3.0-c.6.6.326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). Bei freien Kontakten ist ein erfolgreiches Auffinden vorgegeben. E nutzt die echte Brettveröffentlichung. Das sind unterschiedliche Nenner.

| Versuch | Kernvergleich | Befund und Grenze |
|---|---|---|
| [A · Bär und Keiler](GD3_KAMPF.md) | 48 Zellen mit je 16 Starts und zehn Fortsetzungen, 120 Kontrollpaare, 50 Spiegel über den Spielzug, 1.280 Fortsetzungen aus zehn festen Lagen | In 640 Lagen stehen zwei direkte Antworten bereit. Mit Zusatzregel wechseln 32 Sieger, ohne sie drei. Nur 5/640 Paare erreichen 20 HP-Prozentpunkte. |
| [B · Ausnahmebestie](GD3_JAGD.md) | 160 gespielte Zugänge in fünf Revieren. 159 weitere Jagden je Hauptarm, 63 Bären und Keiler auch mit A. Acht verwundete Rückkehrer je Beutevariante | 32 Siege nur gewöhnlich, drei nur beim Einzeltier. Die Rast kippt 27 Elitekämpfe zum Sieg. Kein Zwang zur sofortigen Jagd. |
| [C · Werkstatt](GD3_WERKSTATT.md) | 192 Jagden × sechs Handelswege × zwei Eröffnungen. 34 Negativfälle, 624 Prüfungen einer gemeinsamen Abholung und Ausrüstung | 316 Siege mit Starter, 363 Laden, 371 erste Zahnwahl je 384. Das Ersetzen der Starterausrüstung bringt den größten Sprung. |
| [D · Können und Entwicklung](GD3_ENTWICKLUNG.md) | 2.034 Kampfausführungen, davon 640 Folgetests, zehn Stile, 80 Wege mit 736 Übungseinheiten. Getrenntes U37-Replay | 64/80 Wege mit echter anderer Technik. Beim Elitebären ergeben sich 23 zusätzliche Siege bei bevorzugter Nutzung, 26 bei offensiver Politik. Magische Gegner begrenzen die Aussage. |
| [D · Laufbahn ohne Gilde](GD3_LAUFBAHN.md) | 21 gekoppelte Starts × drei Varianten, L1 bis E oder Tod. 1.723 Kämpfe | Jeweils 19 Ankünfte, zwei frühe Tode vor Eingriff, Median 92 Eingaben bei Erfolg. Die breite Grenze belohnt schwache Fische. |
| [E · Von den Rationen zur Straße](GD3_GILDE.md) | 600 Brettprüfungen, 174 Hostverläufe, zwei Serien von je fünf Lieferungen. F1/F2 und E1/E2, jeweils drei Klassen | 24/24 lokale Vollabschlüsse unter V2. In der unabhängigen Folgeprobe führt der Weg auf nur 10/130 ersten Brettern über Lieferung und Aushang zu zwei Lösungen. |

Die Tabellenzahlen dürfen nicht addiert werden. Wiederholungen, verschiedene Strategien für dieselben Figuren, ausgewählte Beispiele und unabhängige Kontrollläufe beantworten verschiedene Fragen.

## Wo eine Wahl tatsächlich Gewicht hat

[GD3_PAARE.tsv](GD3_PAARE.tsv) enthält **486 Auswertungszeilen** über die archivierten Einzelwerte. Die Datei enthält jeweils Gesamtwerte, Aufschlüsselung nach Band und nach Stil sowie deren Kreuzung. Abgrenzung nach PC-Einstieg F1 L1–7, F2 L8–14, E1 L15–22 und E2 L23–29. B trennt das zweite späte Revier als E2b. Daten und Formeln entstehen mit [compare.mjs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/1fcd390760b9ae4c2fff63ad2c5335bab62356f8/avereth-engine/tools/gd/bench/compare.mjs).

| Links → rechts | n | Nur links erfolgreich | Nur rechts erfolgreich | Beide | Keiner | ≥20 HP-Prozentpunkte Abstand |
|---|---:|---:|---:|---:|---:|---:|
| A0 regulär → doppelte Attacke V1 | 768 | 74 | 0 | 574 | 120 | 80 |
| A0 regulär → V2 regulär | 768 | 4 | 19 | 644 | 101 | 1 |
| A V2 sicher → Konter, beide verfügbar | 640 | 6 | 26 | 514 | 94 | 5 |
| B normal → einzeln nach Rast | 159 | 32 | 3 | 124 | 0 | 78 |
| C Laden → erstes Zahnmuster | 384 | 0 | 8 | 363 | 13 | 12 |
| D Rangschritt → Stiltechnik bevorzugt | 160 | 0 | 23 | 126 | 11 | 33 |
| E bisher → V2 lokale Vollabgabe | 24 | 0 | 0 | 24 | 0 | – |

Links und rechts sind die jeweils benannten Alternativen. Bei A sind es dieselben Entscheidungen oder ausdrücklich verschiedene Antworten am Signal. B verändert das Ziel, C die Ausrüstung, D die Technik und E den Vertrag. Das Erfolgskriterium bei E ist ein **voller** Abschluss. Eine legale Teilabgabe zählt darin als null, auch wenn sie Geld und XP gibt. Die Differenzen in der Datei sind Rechtswert minus Linkswert. HP in Prozent des Maximums, PP aus dem betrachteten Kampf, bei C Gold nach Handel, bei E Nettoertrag der Lieferung. NA bedeutet nicht erhoben oder nicht sinnvoll. Die Kürzel entsprechen den Rohdaten der Einzelberichte.

Die zweiseitige exakte McNemar-Rechnung benutzt nur die ungleichen Paare. Wilson-Spannen von 95 % beschreiben die beiden Randanteile getrennt. Bei B liegen sie im Normalarm bei 94,6–99,4 % und im Elitearm bei 73,0–85,4 %. Die Seeds wurden wiederverwendet, manche Lagen absichtlich eng gewählt und viele Kontraste betrachtet. Die nominalen Werte sind **beschreibende Größen für das Labor**. Sie sind weder eine Schätzung für die Häufigkeit im Spiel noch ein Test menschlicher Vorlieben. Ein Zweierpaar bei E beschreibt nur zwei selektierte Angebote.

### Prüfung der ursprünglichen Kriterien

- **Entscheidungsgewicht und umkämpfte Lagen.** V1 erzeugt viele große HP-Abstände durch vermeidbare Tode. Unter A0 regulär haben 9/48 Zellen sowohl Sieg als auch Niederlage. Unter V2 regulär und unter V2 Konter sind es je 7/48. Mehr taktische Gegensätze am Signal machen das ganze Spiel noch nicht ausgewogener.
- **Vorausschau.** A0 erzielt mit vier fremden Fortsetzungen pro Wahl 641 statt 648 Siege der stärksten festen Politik. V2 erzielt 660 statt 668. Das entspricht −0,91 bzw. −1,04 Prozentpunkten über 768 Starts. Der Spieler hat ein paar interessante Lagen, die kurze Entscheidungssuche liefert keinen allgemeinen Vorteil.
- **Verwaltung und Tempo.** Die freiwillige Praxis verschiebt die Eingaben bis E um 0 bis +2,06 % in vollständigen Paaren. Es gibt keinen zusätzlichen F-Tod im Laufbahnpilot. Bei C steigt der Eingabeaufwand gegenüber dem Laden im Mittel, die Kombination von Abholung und Anlegen senkt ihn wieder. Die lange Wartezeit bleibt. A hat drei neue F2-Niederlagen in der regulären Politik. Für A, B, C und E wurde keine komplette Laufbahn mit allen Kombinationen bis E gemessen.
- **Fortschritt und Leerlauf.** Die 55 Kämpfe ohne weitere PP der drei frühen Spezialisten fanden auf P5 statt. Freiwilliges Üben ist eine echte Hilfe für einen späten Wechsel. Zwei wiederholte lange Rasten sind kein Beleg für interessanteres Spielen. Die [Gegenprobe an U37](GD4_GEGENPROBE_AD.md#laufbahn-und-originalfall) trennt Übung und Zeitablauf.

**Messgrenze.** Die in GD1 skizzierte Portierung eines alten Adventure-Labs wurde durch einen neuen .326-Lauf mit echten Kampagnenereignissen ersetzt. Die alten Prüfungen bleiben archiviert. Reiseunterbrechung, gezielte Jagd, Vorrat und Geräteangebote sind je Versuch kontrolliert. Die Gilde nutzt lokale Antworten im Testhost, die anderen Versuche kombinieren echte Engine-Buchungen mit gesetzten Situationen. Kein persönliches ST, keine bezahlten Modellaufrufe und keine Bedienzeit am Client. Die Laufbahn prüft die F-Tode und das Eingabebudget nur für D. Die Schlussfolgerungen und vorgeschlagenen Abnahmen stehen in [GD4](GD4_ABSCHLUSS.md).
