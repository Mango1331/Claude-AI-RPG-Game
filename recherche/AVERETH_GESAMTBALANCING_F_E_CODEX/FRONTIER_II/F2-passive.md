# Erlernte Passive und die Wahl bei vier belegten Plätzen

Wer einen Elitekampf überlebt und das angebotene Passiv ablehnt, hat damit diese eine Chance verbraucht. Im nächsten Elitekampf kann die Figur beispielsweise eine selbst entwickelte Technik und einen Grundangriff geschickt kombinieren. Die frühere Ablehnung verhindert jetzt keine andere, im neuen Kampf tatsächlich erwiesene Entwicklung mehr.

## GPT-FE-04 – Korrektur der Priorität

In Frontier I lieferte das erste passende Motiv sofort das Ergebnis der Vergabeprüfung zurück. War etwa der Elitesieg schon vermerkt, war dieses Ergebnis leer. Die Engine erreichte die niedrigeren Prioritäten nicht mehr. Die [Gegenprüfung](../GPT_GEGENREVIEW.md) hatte das Problem mit einer isolierten Ausführung gezeigt.

In `src/v4/passive_insight.js` übergeht der neue Pfad mit `rules.fe.passives.priority = true` jedes bereits belegte Motiv. Das gilt für noch offene Nachweise (`pending`), offene Angebote (`offered`), Annahmen und Ablehnungen. Die Reihenfolge bleibt unverändert.

1. Überlegener Boss für die Legendary-Entwicklung.
2. Elite oder Boss.
3. Persönlich besiegte Gruppe.
4. Überlegener Gegner.
5. Paar aus Fähigkeiten mit E-Technik gegen mehrere Gegner.
6. In E gezeigte weiterentwickelte, neu entwickelte oder auf E erlernte Technik bzw. tatsächlich eingesetzte Kombination.
7. Erlernte Angriffsdisziplin.

**Pro Kampf ist höchstens ein neuer Nachweis zulässig, pro Schlüssel höchstens einer in der gesamten Laufbahn.** Ein weiteres identisches Ereignis frischt weder den alten Nachweis noch das frühere Angebot auf. Erfüllt ein neuer Kampf mehrere seltene Kriterien zugleich, kann nach einem schon verbrauchten Kriterium ein anderes, bisher ungenutztes zum Zuge kommen. Auch dieses ist danach verbraucht. Es gibt keinen zusätzlichen Wurf. Ein neues Motiv gibt zunächst nur einen Beleg. Die Engine prüft im sicheren Moment die verfügbaren Plätze und den tatsächlichen Zugewinn und wartet auf die ausdrückliche Entscheidung.

### Rot und Grün

Die beiden ersten Regressionstests scheiterten vor der Änderung. Beim alten Elitesieg mit Status `accepted` blieb das Ergebnis leer statt `insight:cadence`. In der Probe mit gleichzeitig erfüllten Motiven blieb es nach dem schon belegten Bossmotiv leer statt `insight:elite`. Nach der Korrektur bestanden beide Tests. Die unveränderte Frontier-Referenz ohne den neuen Schalter reproduziert den alten Abbruch weiterhin absichtlich.

Unter `avereth-engine` bestanden mit `node --test tools/sim/f2/passives.test.mjs tools/sim/fe/passive.test.mjs` acht neue und zehn frühere Prüfungen. Die neuen Tests unterscheiden vier Belegstatus, alle Prioritätswege einschließlich des vom Gegenreview genannten E-Angriffs auf Stufe 17 und die Sperre gegen doppelte Vergabe aus demselben Kampf. Die isolierten Belege testen die Reihenfolge gezielt und erlauben keine Aussage über natürliche Häufigkeiten.

Eine zusätzliche **echte Kampffolge** startet einen Mage auf Level 17 mit dem Einzelzielpaket, Proficiency 1 und Seed 4. In zwei aufeinanderfolgenden Kämpfen gegen je einen gleichstufigen Elitegoblin greift er zuerst mit dem Grundangriff und dann mit *Flame Lance* an. Er lehnt *Heart of the Hunt* nach dem ersten Sieg ausdrücklich ab. Nach dem zweiten Sieg entsteht das E-Angebot *Spellweave*. Eine JSON-Kopie der ausstehenden Entscheidung und das reguläre Buchen ergeben dieselben erlernten Passive. Ein Rücksprung vor den zweiten Kampf mit erneutem Sieg reproduziert dasselbe Angebot, der Elitesieg bleibt abgelehnt. Die Probe belegt Speicherzustand und Journal im Labor, unabhängig von der Hostabnahme.

## GPT-FE-05 – Was eine andere Entwicklung auslösen kann

Die [ursprünglichen Wege und Effektgrenzen](../FE-passive.md) bleiben Grundlage. Die neuen Parameter im Objekt `rules.fe.passives` ergänzen `mastery`, `cadence` und `overflow`. Ohne die neuen Parameter verhält sich die historische Frontier-Regel unverändert. Persönlicher Anteil von mindestens der Hälfte des tatsächlich angerichteten Schadens an einem besiegten Feind, ein qualifizierter eigener Angriff und die bisherigen Ausschlüsse bei Tod, eigener Flucht oder Verhandlung bleiben Voraussetzung. Ein aufgegebener Gegner zählt nicht als persönlicher Sieg.

| Parameter | Untersuchte Werte | Bedeutung |
|---|---|---|
| `priority` | aus, ein | Ursprünglicher Abbruch oder nächstes ungenutztes, erfülltes Motiv |
| `earlyPct` | 50, 100 | Vor dem Kampf bereits erreichte Prozent der nötigen Punkte für P2. Bei 50 kann eine saubere Anwendung schon vor P2 genügen. 100 entspricht regulär dem Warten auf P2 |
| `rareGap` | 6, 8 | Übermacht ab sechs bzw. acht Stufen. Bei Humanoiden oder Körpern mit mehr als 115 % des regulären Sieg-EP-Werts genügen vier bzw. sechs. In einer Gruppe aus wenigstens drei persönlich besiegten Gegnern auf eigener Stufe oder darüber muss einer wenigstens eine bzw. zwei Stufen überlegen sein |
| `cadenceLevel` | 15, 18 | Frühester Einsatz des zweiten Disziplinwegs bei eigenem Rang E. Die tatsächliche Technik oder Kombination und der Gegnernachweis bleiben erforderlich |
| `styles` | aus, 1, 2 | Bisherige Motive, zusätzliche Motive nach dem gezeigten Verhalten oder zusätzlich Reaktion auf getragene Ausrüstung |

Ein sauberer Sieg bedeutet einen Abfall des eigenen HP-Anteils vom ersten gegnerischen Treffer bis zum tiefsten erfassten Stand um höchstens 15 Prozentpunkte. Ohne Gegentreffer zählt der Sieg ebenfalls als sauber. Ab P2 entfällt diese Zusatzschwelle. Die beiden Disziplinwege verlangen mindestens einen persönlich besiegten Feind, der höchstens zwei Stufen unter der Figur liegt oder stärker ist. Das Ausrüstungsprofil alleine eröffnet keinen Weg.

### Verhalten und getragene Ausrüstung

Die folgenden Motive präzisieren die zwei bereits existierenden Ordinary-Wege. Sie verbrauchen dieselben beiden Schlüssel. Sie erzeugen weder weitere Plätze noch eine zweite Belohnung aus demselben Kampf. Maßgeblich sind die von der Engine registrierten Techniken, Angriffsmuster und eingehenden Schadensarten. Mehrere belegte Handlungen können zum selben Kampf gehören. Ein bestimmter Angriff muss dafür nicht der letzte Treffer gewesen sein. Der alternative Guard als Nebenaktion zählt nur dann als Verteidigungsbeleg, wenn die Deckung beim gegnerischen Angriff noch aktiv war. Die Registrierung in `src/skills.js` gehört zum Kampfteil.

| Gezeigte Situation, in Prüfungsreihenfolge | Frühe Disziplin | E-Disziplin |
|---|---|---|
| Verteidigung eingesetzt, magischer Schaden registriert | *Watch the Spark*, 5 % magische Resistenz | *Quiet Ward*, +2 MDEF |
| Verteidigung eingesetzt, physischer Schaden registriert | *Hold Fast*, 5 % physische Resistenz | *Turn the Blow*, +2 DEF |
| Beim Treffer von mindestens zwei Gegnern gebunden und mehr als 15 Prozentpunkte HP verloren | *Make Space*, bei Kontakt +2 DEF | *Break the Ring*, bei Kontakt 4 % Lebensraub |
| Nur bei Stufe 2 der Stilregel | Gegebenenfalls ein Ausrüstungsmotiv aus der folgenden Liste | Dieselben Möglichkeiten |
| Flächenangriff | Bisherige Prüfung | *Rising Tide*, bis zu zwei bezahlte Punkte zurück |
| Annäherung im Angriff | Weitere Prüfung | *Drive Home*, bei Kontakt +6 Prozentpunkte Kritchance |
| Gegner antwortete vor dem nächsten eigenen Zug, magischer Schaden registriert | Weitere Prüfung | *Spell Parry*, +2 MDEF |
| Sauberer Sieg mit Angriff auf voller mittlerer Reichweite, ohne Flächenangriff | *Clear Sight*, +6 Prozentpunkte Kritchance | Bisherige Prüfung |
| Physischer Angriff über ATK, Gegenangriff vor dem nächsten eigenen Zug, über 15 Prozentpunkte HP verloren, keine Fläche | *Blood Price*, 4 % Lebensraub | Bisherige Prüfung |

Die Ausrüstungsmotive prüfen ausschließlich Effekte ohne zusätzliche Bedingung auf einem wirklich getragenen Stück. Ein abgelegter Gegenstand zählt nicht. Die erste passende Kombination hat Vorrang.

- Ein Einzelangriff mit ausgerüsteter Kritstärke kann *Keen Balance* mit +6 Prozentpunkten Kritchance ergeben.
- Eine präzise Einzelattacke mit zusätzlicher Kritchance aus Ausrüstung kann *Flashing Steel* ergeben. Eine tödliche Aktion erstattet bis zu zwei der bezahlten MP oder STA.
- Wer Lebensraub trägt und vor dem nächsten eigenen Zug eine gegnerische Antwort erhält, kann mit *Keep Pace* dieselbe Rückerstattung erlangen.
- Ein Einzelangriff über MATK mit getragener Rückerstattung kann *Bright Point* mit +6 Prozentpunkten Kritchance ergeben.

Ist das Ausrüstungsmotiv bereits in einem früheren Beleg enthalten, greift das reguläre Motiv des erfüllten Weges. Das Ablegen nach dem Lernen nimmt der Figur keine erlernte Disziplin. Neue Namen können denselben mechanischen Nutzen ausdrücken. Für die Vielfalt zählen deshalb **Effekt, Bedingung, tatsächlich gezeigte Technik und spätere Auslösung** getrennt. Zwei Bezeichnungen für dieselbe Kritchance lassen allein noch nicht auf verschiedene Spielweisen schließen.

Wo kein neues Motiv passt, gelten die bisherigen Rezepte und die Ausweichprüfung für *Spellweave*. Im Screening ändern sich Stilregel und Seltenheit gemeinsam. Auch frühe und späte Lernanforderungen wechseln dabei zusammen. Es kann deren einzelne Ursache nicht trennen. Dafür braucht es gezielte Einzelvergleiche.

## Wie die simulierte Figur entscheidet

Die eigentliche Spielentscheidung und ihre geschützte Buchung bleiben in der Engine. `tools/sim/progression/develop.mjs` enthält ausschließlich das Verhalten des simulierten Spielers. Ohne Stilregel und ohne ausdrücklich gewähltes Entscheidungsprofil behält Frontier seinen bisherigen Tausch nur gegen eine höhere Qualität. Mit aktiver Stilregel folgt die Figur ihrer Ausrichtung. Über `build.passives` lassen sich auch ausdrücklich `mixed`, `offensive`, `defensive` oder die Ablehnung sämtlicher Angebote mit `decline` wählen.

1. Die Engine prüft, ob die neue Eigenschaft nach Abgabe des jeweiligen alten Passivs überhaupt noch einen Beitrag innerhalb der Grenzen leisten könnte. Wie bisher darf ein ablegbares Stück den dauerhaften Erwerb nicht verhindern.
2. Die simulierte Figur vergleicht zusätzlich die **derzeit getragene** Ausrüstung und das Klassenmerkmal mit und ohne das neue Passiv. Für bedingte Kampfeffekte betrachtet sie eine Situation mit Kontakt und 25 % eigenen HP. Das ist eine sichtbare Möglichkeit. Sie liest weder kommende Gegner noch Würfel. Eine bereits durch getragene Ausrüstung vollständig gedeckte Wirkung darf der simulierte Spieler ablehnen.
3. Mit höchstens zwei belegten Plätzen nimmt sie einen nutzbaren Bonus an. Den letzten freien Platz reserviert eine spezialisierte Figur für eine passende Wirkung oder Legendary. Offensive Figuren bevorzugen Angriff, offensive Grundwerte und Krit. Defensive Figuren bevorzugen Schutz, Widerstände, HP und Lebensraub. Gemischte Figuren werten jede vorhandene Wirkung als passend.
4. Bei vier belegten Plätzen braucht es ein neues Rare oder Legendary. Für jeden möglichen Abgang entscheidet der Reihe nach die Passung zur Ausrichtung, die Qualität, die Anzahl noch nutzbarer Effekte und schließlich die Unabhängigkeit von einer Bedingung. Bei Gleichstand bleibt die bisherige Eigenschaft erhalten. Ein höherwertiges altes Passiv wird nie abgegeben. Ein neues nutzbares Legendary darf eine niedrigere Qualität immer ersetzen. Unter mehreren zulässigen Abgängen wählt die Figur das nach denselben Kriterien am wenigsten nützliche bisherige Passiv, bei Gleichstand das älteste.

Die Prüfung nutzt dieselben Effektgrenzen und Kampfschnappschüsse wie das Spiel. Ein Profil kann eine mit aktueller Ausrüstung verdeckte Wirkung später vermissen. Es schätzt keine künftigen Käufe und keine Wahrscheinlichkeit, verwundet zu kämpfen. Die technische Probe zeigt bei genau denselben vier belegten Rare-Plätzen eine Ablehnung bei offensiver Ausrichtung und die ausdrückliche Abgabe eines ATK-Passivs für Lebensraub bei defensiver Ausrichtung. Sie prüft außerdem, dass der Spielbefehl ohne benannten Abgang nichts bucht. Der volle Ausgangszustand wird dafür kontrolliert aufgebaut. Natürliche Tauschhäufigkeit, Ursachen einzelner kritischer Treffer und die Verteilung der Motive müssen separat aus den Kampagnen hervorgehen.

## Übernahmegrenze

Für den Produktkandidaten gehört aus diesem Teil nur die Korrektur samt Motivlogik in `src/v4/passive_insight.js` mit der ausgewählten Regelkonfiguration in das bestehende Frontier-System. Der Code verwendet die bestehende Effektberechnung, die realen Kampfnachweise und dieselbe Entscheidung wie bisher. Die Auswahlpolitik und `tools/sim/f2/passives.test.mjs` bleiben im Labor. Für die technische Abnahme am aktivierten Kandidaten sind neben den isolierten Nachweisen die angebotene Entwicklung nach einem tatsächlichen Sieg, die sichtbare Bedingung, Annahme oder Ablehnung, ein benannter Tausch, Rücksprung und Neuladen entscheidend.
