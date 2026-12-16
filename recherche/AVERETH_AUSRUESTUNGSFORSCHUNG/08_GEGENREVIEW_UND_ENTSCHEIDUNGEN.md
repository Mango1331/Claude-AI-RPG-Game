# Ausrüstung · Gegenreview und Nutzerentscheidungen

**16.12.2026 · Fachlich abgeschlossen.** Der Nutzer hat die Designrichtung freigegeben. Die Produktimplementierung ist nicht beauftragt. Der Experimentierbranch bleibt getrennt.

## GPT-Gegenreview

Die im Abschlussauftrag übermittelte GPT-Empfehlung ist hier sinngemäß dokumentiert. Ein eigenständiger Reviewtext lag für diesen Nachtrag nicht vor.

GPT empfiehlt eine gemeinsame datenbasierte und erweiterbare Effektarchitektur. Die vorhandene Passiveffektmechanik soll möglichst wiederverwendet werden. Die Engine berechnet die Wirkungen deterministisch ohne zusätzliche Modellaufrufe und ohne parallele Bonusengine. Für F und E dienen zunächst etwa 10–16 verschiedene einfache Effektvarianten als Orientierung. Entscheidend ist, ob der Unterschied im Spiel tatsächlich ankommt.

Das [Kostenbeispiel der ursprünglichen Forschung](05_Machbarkeit.md) illustriert dieses Kriterium. Auf P1 bleibt Arcane Bolt bei einem Rabatt von 5 % durch Rundung bei 10 MP, während Flame Lance von 16 auf 15 MP fällt. Diese Beobachtung stammt aus der Forschung. Eine neue Produktprüfung fand im Rahmen dieses Nachtrags nicht statt.

## Verbindliche Nutzerentscheidungen

### ENT-495 · Qualität und Herkunft gemeinsam betrachten

Die [Konzepte I und II](03_Entscheidungen.md) werden kombiniert. Innerhalb eines Ausrüstungsranges gilt folgende Richtung.

| Qualität | Grundwerte | Besondere Eigenschaften |
|---|---|---|
| Crude | einfach | im Regelfall keine |
| Common | normal | im Regelfall keine |
| Fine | gut | besondere Einzelstücke als Ausnahme |
| Superior | hoch | ein passiver Effekt ist möglich |
| Exceptional | höchste der jeweiligen Reihe | regulär ein besonderer Effekt |

**Besondere Einzelstücke dürfen in jeder Qualität außergewöhnliche Eigenschaften besitzen**, auch in Crude und Common. Die Qualität ist keine automatische Zuweisung eines bestimmten Passivbudgets. Interessante Ausrüstung soll auch aus regulärer Dungeonbeute, Bossbelohnungen und geeigneten Händlerangeboten stammen. Handgeschriebene Fundgeschichten bleiben eine Möglichkeit.

Die hohe Quote hochwertiger erster Bossbelohnungen ist eine Balancebeobachtung. Die früher berechneten 94 % setzen voraus, dass beide oberen Stufen immer ein Merkmal erhalten. Superior ist jetzt optional. Damit ist die tatsächliche Effektquote offen. Aus dem Befund folgt weder ein Einwand gegen zusätzliche Effekte noch eine Änderung der Beutetabelle.

### ENT-496 · Spürbare mechanische Effekte

Der Nutzer übernimmt die oben beschriebene GPT-Empfehlung. Die Orientierung von 10–16 gilt für Effektvarianten im gemeinsamen F/E-Einstieg. Sie bestimmt weder die Zahl der Stücke noch eine verbindliche Liste. Die frühere Empfehlung, die Einführung auf drei besondere Einzelstücke zu begrenzen, entfällt.

Elementarschaden, kritische Treffer, Widerstände, Ressourcenboni und Spezialisierungen einzelner Fähigkeiten erhalten mehr Gewicht. Welche davon schon im ersten Schritt tragfähig sind, bleibt zu klären. Eigenschaften stehen ab Entstehung fest. Reine Erinnerungs-, Atlas- und Informationsfunktionen sollen grundsätzlich unabhängig von getragener Ausrüstung zugänglich sein. Entwürfe wie Lotsenband oder Nebelfibel im [Gegenstandsbuch](07_Gegenstaende.md) begründen daher keine Zugangsvoraussetzung.

### ENT-497 · Auftrag und eigenes Handwerk

Konzept III ist als spätere Richtung angenommen. In größeren Städten sollen geeignete Schmiede und andere Handwerker besondere Ausrüstung auf Bestellung anfertigen. Je nach Auftrag kann der Spieler vor der Herstellung zwischen Eigenschaften oder Ausführungen wählen. Langfristig sind erlernbares Schmieden und Verzaubern ausdrücklich erwünscht. Persönliche Herstellung, Verbesserung und Verzauberung sollen später möglich sein. Rezepte, Handwerksstufen und Formeln bleiben offen.

Konzept IV bleibt eine Option für Sets, aktive Ausrüstungsfähigkeiten und komplexe Wechselwirkungen. Es gibt dafür weder einen Einführungstermin noch eine Umsetzungsfreigabe.

## Was aus früheren Entscheidungen bleibt

- **PROG-15, ENT-148/152/179.** Die Beschränkung auf außergewöhnliche Herkunft als alleinigen Weg zu Ausrüstungseffekten ist überholt. Die bisherigen Regeln für weltgebundene Einzelstücke, deren erstes F/E-Budget, feste Profile und gemeinsame Grenzen bleiben in ihrem Geltungsbereich erhalten. Ein besonderer Effekt bedeutet nicht automatisch Rare. Der vorhandene Effektwortschatz ist Ausgangspunkt und darf gezielt erweitert werden.
- **MON-06 und ENT-158.** Bossbelohnungen sind ein vorgesehener Bezugsweg. Das gibt weder höherstufige Beute noch Passive Stones oder andere zurückgestellte Erweiterungen frei.
- **HANDEL-08, ENT-153/181/240.** Die freiwillige Anfertigung wird um Ausführungswahl und die langfristige Perspektive eigener Fertigkeiten ergänzt. Die bisherige Richtung einer Umarbeitung als neuer Entstehung bleibt Ausgangspunkt. Keine automatische Aufwertung und kein erneutes Auswürfeln beim Laden.
- **Ursprüngliche Sichtung.** Die [Fassung vor dem Abschluss](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c1078530b18188e9ffa1ae1757a1d59efaa0640a/recherche/AVERETH_AUSRUESTUNGSFORSCHUNG) bewahrt die damaligen Empfehlungen. Bei Abweichungen ist dieser Nachtrag maßgeblich.

## ENT-498 · Voraussetzungen und offene Fragen für den gemeinsamen Fachplan

Erst wenn Kampf- und Handelsforschung jeweils abgeschlossen, gegengeprüft und fachlich geklärt sind, sollen die drei Bereiche in einem gemeinsamen Fachplan zusammengeführt werden. Die vollständige mechanische Integration folgt erst nach gesondertem Auftrag. Kein vorgezogener Merge.

| Bereich | Was der gemeinsame Fachplan klären muss |
|---|---|
| Kampf | Welche Ereignisse belegen Krit, Treffer und Element? Wann gelten Widerstände, Kosten und Rundung? Wie zählen Mehrfachtreffer, und wie werden Reaktionsketten begrenzt? |
| Gemeinsame Effekte | Welche Varianten sind tatsächlich spürbar? Wie teilen sich Ausrüstung, persönliche Passive und Klassenmerkmale Grenzen? Wie zeigt die Anprobe entfallende oder wirkungslose Boni an? |
| Handel und Beute | Wie häufig trägt Superior einen Effekt? Welche Ausnahmen gelten für Exceptional? Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung, Übergabe und Wiederverkauf erhalten? |
| Herstellung | Wann wird die Variante verbindlich? Wie werden Material, Zahlung, Dauer und Übergabe gebucht? Wie bleiben bei Verbesserung und Verzauberung ursprüngliches Profil und Nachfolger nachvollziehbar? |
| Zustand | Wie bleiben Wechsel, NPC-Träger, Speichern, Laden und Revision konsistent? Wie verhindert man Gratisheilung durch erneutes Anlegen und doppelte Auslösung? |

[Zum Forschungseinstieg](README.md) · [Entscheidungsregister](../../ideenregister/REGISTER.md#ent-495)
