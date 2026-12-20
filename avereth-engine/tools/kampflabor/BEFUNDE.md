# Kampfforschung vor dem Laborversuch

Die Archivangaben stammen vom [Dokustand fa05b509][stand]. Persönliche Rückmeldungen, Rekonstruktionen in den Reviews und ältere Simulationen sind verschiedene Belegarten. Fortsetzungen derselben Kampagne zählen einmal. Die historischen Zahlen beschreiben die jeweilige Version und gehen in keine neue Stichprobe ein. Am [Prüfstand 418d98af][gd5] wurden die unten genannten Codepfade nachgelesen und die effektiven Startkosten mit `loadProductContent()` aus `tests/helpers.js` geladen.

## Drei Spielerlebnisse als Prüfsteine

**Kann ich mir den starken Zug auch im nächsten Kampf leisten?** In [U36, Originalfeedback 03][u36o] fragte der Warrior, warum er bei damals je fünf STA überhaupt Basic Attack statt Quick Slash wählen sollte. Heute kostet der physische Grundangriff null, Quick Slash fünf, Guard als Nebenaktion acht STA vor Modifikatoren. Wer nur `classes.json` liest, übersieht das [aktive Regelprofil][rules] und dessen [Anwendung beim Laden][profile]. Ein Rabatt allein beantwortet die Frage nicht. Wird ein gesparter Punkt später noch gebraucht?

In [derselben Kampagne, M115–138][u36] blieben nach vier Banditen 30 HP, nach 120 Minuten Rast 66 von 180. Der Auftrag verlangte zwei Ice Rams, die Suche ergab drei. Nach Cleave kassierte der Spieler 51 Schaden. Quick Slash beseitigte einen Widder, der nächste traf für 17 bei 15 Rest-HP. Der interessante Zeitpunkt für einen Rückzug lag womöglich **vor** dem ersten Angriff. Schon die Frage nach der Zahl tatsächlich anwesender Gegner ist taktisch relevant. Das war ein Fall auf .311, keine gemessene Sterbequote.

**Muss ein Rogue jedes Rudel töten?** Das [Originalfeedback U37][u37o] beschreibt Schleichen als Antwort auf den Ressourcenverbrauch mehrerer Gruppen. Im [Review M208–213 und M251–268][u37] ließen fünf wache Wölfe zwei offene Schritte zu. Später fehlte nach erfolgreichem Schleichen das Kopfgeldziel. [.316][p37] verknüpfte offene Annäherung mit Initiative, ergänzte bewusstes Warten und korrigierte die Zielbegegnung. Im lokalen Nachspiel von M267 besiegte Alaric den Schamanen mit drei Rushing Razor Cuts und behielt 64 HP. Alle drei Wachen lebten. Das Kopfgeld war bereit zur Abgabe, der Dungeon blieb ungeräumt. Die Gegenprobe mit Sprint und Razor Cut endete tödlich. Beide Ausgänge stammen aus dem Nachspiel. Der XP-Faktor 1,5 und ausgiebige Rast begrenzen U37 als Balanceprobe.

**Woran merkt das Spiel, wie ich kämpfe?** In [U38, Originalfeedback][u38o] vermisste der Bogenschütze die Entwicklung des Dolchspiels. Das [Review U38-07][u38] verzeichnet elf Bow Shots, drei Fan of Blades und kein Entwicklungsangebot. Die Läufe unterschieden sich auch in Länge und Technikwahl. [Sechs Startstile][p38] und der [heutige Waffenpfad][growth] verändern den Befund. Ein Waffenangriff kann ein Muster zeigen. Er vergibt weiterhin keine eigenen Übungspunkte. Für neue Antworten getrennt erfassen, ob die Technik bekannt, legal, eingesetzt, wirksam und als Entwicklungsbeleg anerkannt war. Ein Treffer, ein Lernfortschritt und eine verdiente Klassenrichtung sind unterschiedliche Ergebnisse.

## Was die älteren Versuche für den Vergleich bedeuten

| Versuch | Beobachtung | Folgerung für eine faire Gegenprobe |
|---|---|---|
| [Klassenforschung .311][ward] | Mage L4 gegen drei Wölfe im Kontakt, Seeds 1–32. Ward vor Lance ließ in allen 32 Paaren am nächsten Zug mehr und am Ende weniger HP als sofortige Lance. Beide Wege überlebten. Ward absorbierte insgesamt 736 Schaden und kostete jeweils einen zusätzlichen Zug und zehn MP. | Schutz am nächsten Entscheidungspunkt **und** am Kampfende werten. Prüfen, ob ein Verbündeter, ein Auftrag oder ein Ausstieg den gewonnenen Zug nutzen kann. |
| [Taktiklabor .311][tsl] | In acht gewinnbaren Lagen je 181 Siege, aber 59 Tote mit der gierigen Taktik und vier mit Vorausberechnung. Letztere kannte verborgene Gegnerwerte. | Sieg, Tod und Flucht trennen. Wer interne Werte oder künftige Würfel kennt, demonstriert damit keine spielbare Taktik. |
| [Balancing III .314, x10][b3] | Über die dortigen Eröffnungen und Klassen hinweg ergaben sechs gleichstufige Wölfe 81,8 % Siege, Oger plus zwei Goblins 15,3 %. Für alle Mischungen zusammen sank der Todesanteil von 25,9 % solo auf 5,0 % mit einem Krieger. | Gegnerrolle, Startlage, Unterstützung und Anzahl variieren. Die alten Anteile schätzen keine heutige Reisegefahr. |
| [Fährte, V_roles][f2] | L9 gegen drei L8-Goblins. Beim Warrior 110 statt 65 Siege in je 128 Starts, 352 Einsätze von Guard, im Mittel 33,32 STA mehr Verbrauch pro Start gegenüber Frontier. L3 gegen zwei Banditen dagegen über alle Klassen 105 statt 86 Tote in je 384 Starts. | Ein Paket kann zugleich helfen und schaden. Guard war Teil eines Pakets. Seine Kausalwirkung braucht eine Einzelvariation bei gleichem Build. |
| [GD3 auf A0 .326][gd3] | Runenbuchmagier L10 gegen zwei L10-Eber aus SHORT, gleiche Taktik, Seeds 4000–4019. INT/WIL 1∶1 gewann einmal, INT/WIL/VIT 2∶1∶2 und reines INT je 20-mal. | Attribute und Schwellen untersuchen, bevor eine ganze Klasse verstärkt wird. Erst Initiative ablaufen lassen und am tatsächlichen Spielerzug wählen. |
| [GD3 und Gegenprüfung GD4][gd4] | Der frühere Bonuskonter änderte gegenüber der sicheren Antwort in 32 von 640 vergleichbaren Starts den Sieger. Die Wechsel lagen in neun von 48 Zellen. Nur in drei Zellen gewannen je nach Seed beide Antworten einmal exklusiv. | Nach Stil und Lage aufschlüsseln. Erst eine **vorher sichtbare** Eigenschaft, anhand derer Spieler die bessere Antwort auswählen können, macht einen nachträglichen Siegerwechsel taktisch nutzbar. |

## Anschluss an den Prüfstand

Der [GD5-Anlauf][rush] bindet einmal im Duell einen konkreten Weg an einen freien Antwortzug. Den alten GD3-Bonus gibt es dort nicht. Auf der [gemeinsamen Linie und in der adaptiven Regie][kanon] müssen Reichweite beim Einschlag und Abstand nach dem letzten Schritt unterscheidbar bleiben. Ein Beobachter wird durch seinen Ort allein kein Gegner. „Person schützen“ bezeichnet die Reaktion auf einen Angreifer. Ein echtes Abfangen würde die bestehende Regel ändern.

Für eine spätere [Feldschlacht][field] taugt bereits eine kleine Prüfaufgabe. Zwei Verbündete müssen eine gefährdete Passage erreichen. Vergleichen lassen sich der direkte Angriff, das Binden einer Bedrohung und die rechtzeitige Aufgabe der Passage. Wer ist durchgekommen, wer konnte tatsächlich handeln, was fehlt beim nächsten Kontakt? Die persönliche Ansicht und die Übersicht dürfen diese Folgen nur einmal buchen. Das ist eine offene Hypothese für D/C. Die diskutierten Figurenzahlen legen keine Umschaltschwelle fest.

[stand]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/03_AKTUELLER_PROJEKTSTAND.md
[gd5]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md
[u36o]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261218-083104-311/feedback/03.txt
[u36]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261218-083104-311/REVIEW.md
[u37o]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261218-221805-315/continuation-01/Userfeedback%20Spielgef%C3%BChl%2820261219-040201%29.txt
[u37]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261218-221805-315/REVIEW.md
[p37]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md
[u38o]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261219-100943-320/originale/Userfeedback%20Spielgef%C3%BChl%2820261219-101349%29.txt
[u38]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261219-100943-320/REVIEW.md
[p38]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/testrun_10b/user-20261219-100943-320/CODEX_INTEGRATION_322.md
[ward]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/02_SPIELPRAXIS.md#wie-lange-hilft-ein-schild
[tsl]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/README.md
[b3]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_BALANCING_III/05_GRUPPEN_DUNGEONS_LAUFBAHN.md
[f2]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/F2-Vkampf.md
[gd3]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD3_KAMPF.md
[gd4]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD4_GEGENPROBE_AD.md
[kanon]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/02_DESIGN_KANON.md#5-kampf-und-progression
[field]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md
[rules]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/content/rules.json#L848-L857
[profile]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/src/field_techniques.js#L39-L53
[growth]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/src/skills.js#L433-L442
[rush]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/src/combat.js#L1433-L1457
