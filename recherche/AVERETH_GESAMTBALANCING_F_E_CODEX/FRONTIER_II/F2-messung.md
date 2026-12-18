# Frontier II – Messung von Entwicklung und Wirkung

## Was eine Laufbahn zählt

Die Karriere bleibt ein Lauf von `adventure.run`. Wie bisher bestimmt die Engine die Spielergebnisse. Die Auswertung unter `fe` liest den fortgeschriebenen Verlauf. Sie trifft keine taktische Entscheidung, würfelt keine Treffer aus und verleiht keine Boni. Die Messung gilt gleichermaßen für .314, die historischen Kontrollvarianten, Frontier und die neuen Kandidaten. Frühere Archive bleiben unverändert.

### Aufstieg unterwegs

`fe.checkpoints` enthält für jedes gebuchte `level.up` der Spielfigur eine Zeile. Für die F-Dauer wird darin die Zeile mit `level == 15` ausgewählt. Wer das Ziel verfehlt, bleibt im Nenner der Zielquote. Die Dauer bis zum Aufstieg ist in diesem Fall unbekannt. Die alte Variable `at_e` hält weiterhin den ersten Stand am Ende eines Auftragszyklus mit erreichtem Rang fest. Dieser kann später liegen. Ein Auftrag kann Level 29 überschreiten. `level == 30` dokumentiert dann die tatsächliche Überschreitung. Daraus folgt keine Beurteilung von Rang D.

| Feld am Aufstieg | Bedeutung |
| --- | --- |
| `minute` | Seit Beginn verstrichene Weltminuten zum Zeitpunkt des gebuchten Aufstiegs |
| `idle_minutes` | Darin tatsächlich verbuchte Wartezeit auf das Brett |
| `active_minutes` | Weltzeit abzüglich Brettwartezeit, einschließlich Reise, regulärer Rast und Lernzeit |
| `inputs` | Modellierte Eingaben bis zu diesem Aufstieg, einschließlich zuvor verlorener Eingaben |
| `lost_inputs`, `lost_minutes` | Davon verlorene Eingaben und zusätzlich verworfene Weltzeit aus bereits erfolgten Rücksprüngen |
| `gold` | Persönlicher Kontostand im Ereignisverlauf am Aufstieg |

Das Wirtschaftsmodell bucht die Eingabenzahl für den Reiseweg und unterwegs ausgetragene Kämpfe erst bei Heimkehr oder Ankunft. Zwei Beobachtungspunkte zählen für die Zwischenstände bereits jeden Abschnitt und Halt sowie die tatsächliche Entscheidungszahl beim Ende eines Kampfs. Für einen Gildenabschluss zählt das abgeschlossene Kommando inklusive einer eventuell darin ausgelösten Stufe. Die regulären Modellzähler bleiben unverändert. Mehrfachaufstiege durch dieselbe Auszahlung haben dieselbe Eingabenzahl. Die Uhr folgt der Buchungsreihenfolge. Eine erst nach einem Aufstieg gebuchte Kampfminute gehört bereits zum Folgeabschnitt. Die Differenz für E wird je Lauf vor der Aggregation gebildet. Keine der Zeitgrößen misst menschliche Bildschirmzeit.

**Gegenprobe mit Seed 27.** Beim Start eines Mage auf Stufe 14 unter den Testregeln wird Stufe 15 nach 16 Eingaben und 511 Weltminuten bei 34 Gold erreicht. Das Ende des Auftrags liegt auf Stufe 16 nach 17 Eingaben und 552 Minuten bei 515 Gold. Der gezielte Grenzfall mit Start auf 29 passiert Stufe 30 ebenso vor der Auszahlung, die bis Stufe 31 führt. Diese künstlichen Startstände prüfen die Zeitmessung. Sie gehen nicht als erspielte F/E-Laufbahnen in die Kampagnenauswertung ein.

## Welche Wirkungen belegt sind

`fe.passives` führt Angebote mit ihrer Entscheidung, dem Erwerbslevel und einem gegebenenfalls späteren Austausch. Ausstehende Nachweise in `fe.pending` stellen noch kein Angebot dar. `fe.gear` führt pro angelegtem Stück und Zusatzeffekt eine Zeile, `fe.gear_base` pro Gegenstand mit numerischen Basiswerten. Ein Einkauf allein weist keine spätere Verwendung nach. Die folgenden Stufen sind für jede dieser Quellen getrennt abrufbar.

| Zähler | Bedeutung |
| --- | --- |
| `fights` | Kämpfe mit der Quelle im Ausrüstungs- oder Passivstand zu Kampfbeginn |
| `possible` | Geeignete eigene Aktionen, eingehende Einzelschläge oder relevante Blattwerte im Kampfschnappschuss. Eine Zusatzbedingung, Rundung oder ein gemeinsames Limit kann noch im Weg stehen. Bei Krits zählt nur ein tatsächlicher Wurf. |
| `uses` und `trigger` | Beobachtete Anwendung und deren Wirkungsarten. Ein aktiver Zusatz kann innerhalb des eigentlichen Schadensverlaufs noch an einer Untergrenze scheitern. |
| `causal` und `changed` | Lokal nachgewiesene Änderung eines konkreten Rechenergebnisses bei dieser Aktion oder diesem Schlag. Die Vergleichsrechnung entfernt genau eine Quelle. |
| `saved_mp`, `saved_sta`, `returned_hp`, `returned_mp`, `returned_sta` | Isolierte Kostenersparnis oder zusätzliche Rückgewinnung nach den Grenzen der Engine, soweit tatsächlich vorhanden |

Die Zeilen verwenden als Einheit eine Aktion der Figur, einen eingehenden Einzelschlag oder für dauerhafte Kernwert- und Poolboni einen Kampfschnappschuss. Zwei gleichzeitig angewandte Effekte derselben Quelle in einer Aktion zählen einmal in `uses`. Ihre Arten stehen separat in `trigger`. Es ist sinnvoll, den Anteil von Figuren mit mindestens einer Anwendung und den Anteil von Quellen mit Anwendung nach mindestens einer Gelegenheit auszuweisen. Das Bilden einer Rangliste durch Summieren verschiedener Wirkungseinheiten wäre irreführend.

### Vergleich am selben Zug

Das Labor hält den beobachteten Gegner, die Handlung, erfüllte Bedingungen und die anderen Quellen konstant. Für einen Effekt auf einem Gegenstand bleiben dessen Grundwerte und Waffenfamilie erhalten. Für die Prüfung des Grundwerts bleibt umgekehrt der Effekt erhalten. Gemeinsame Grenzen werden nach Wegnahme einer Quelle erneut angewandt.

- Bei ATK/MATK zählt ein Unterschied im Rohschaden der konkreten Technik über `rawPower`. Bei DEF/MDEF zählt die Änderung nach Anwendung der Verteidigungsuntergrenze. Das belegt einen Unterschied auf dieser Stufe der Rechnung. Spätere Rundung, Barrieren und verbleibende Gegner-HP können ihn aufheben.
- Bei Krits werden die Profile mit und ohne die Quelle über `feCrit` getrennt. Entscheidend ist, ob der bereits gezogene W100 ohne die Quelle misslungen wäre oder der Multiplikator niedriger läge. Eine höhere Chance allein kann wirkungslos bleiben.
- Bei Kostensenkungen zählt die gerundete Ersparnis. Bei Rückgewinnung verwendet das Labor `feRecover` mit dem tatsächlich zugefügten HP-Verlust und der tatsächlichen Zahlung. Die Grenze des Pools und die Angriffsgrenze gelten erneut.
- Widerstand, höhere maximale Ressourcen und Kernwerte werden als Aktivierung beobachtet. Ohne isolierten Nachweis werden sie nicht als zusätzlicher lokaler Erfolg in `causal` ausgewiesen. Insbesondere belegt ein höheres HP-Maximum keinen verhinderten Tod.

Kein Zähler beweist einen kausal gewonnenen Kampf. Wegfallende Fähigkeiten könnten bereits die Handlungswahl verändern. Bei gemeinsam ausgeschöpften Grenzen kann eine einzelne Quelle entbehrlich sein, obwohl beide zusammen wirksam sind. Die Beiträge mehrerer Quellen lassen sich deshalb nicht einfach addieren.

**Reproduzierter Zählfehler.** Der alte Zähler erfasste bei einem garantierten Hinterhalt eine Krit-Aktivierung, wenn ein optionaler Zusatzwurf stattfand und der garantierte Krit im Protokoll stand. Beim Rogue auf Stufe 7 mit Seed 28 scheitert der optionale Wurf tatsächlich. Die Gegenprobe erwartete null Aktivierungen und sah vor der Korrektur eine. Jetzt wird eine Gelegenheit, null Auslösung und null zusätzliche Wirkung registriert. Der Angriff der Engine bleibt unverändert. Der Fehler betrifft die betreffende Messsituation. Er liefert keine nachträgliche Korrekturquote für alte Archive.

### Techniken

`fe.skills` ordnet Erwerb oder Entwicklung dem tatsächlichen Level und der Quelle zu. `fights` zählt Folgekämpfe mit der Technik in den verfügbaren Kampffähigkeiten. Das ist keine Garantie für ein legales Ziel, genügende Ressourcen oder einen sinnvollen Einsatz. `uses` zählt die tatsächlichen Ausführungen ab Erwerb einschließlich protokollierter Schutztechniken. Reine Annäherung bei ausgebliebenem Angriff zählt separat unter `fe.actions.approach`. `fe.actions` enthält auch die schon zu Beginn vorhandenen Aktionen. `skills_end` liefert die verbleibenden Fertigkeiten und ihre Proficiency.

## Kontrollkämpfe mit dem tatsächlich erreichten Stand

Optional akzeptiert ein Lauf bis zu drei Fälle in `trials`. Hier ein Beispiel als Teil einer Konfiguration.

```json
{
  "trials": [{
    "id": "bear",
    "foes": [{"anchor": "bear", "level": 15, "type": "elite"}],
    "opening": "foe",
    "band": "MEDIUM",
    "preload": {"foes": [{"anchor": "wolf", "level": 7}]},
    "rest_hours": 8
  }]
}
```

Jeder Fall beginnt mit einer eigenen Kopie desselben erspielten Endstands. Das optionale Vorgefecht `preload` wird genau einmal auf dieser Kopie gespielt. Bei Tod, Flucht oder unentschiedenem Ausgang enthält der Fall `skipped` und gegebenenfalls das Vorgefecht. Diese Fälle sind als gescheiterte oder nicht erreichte Anschlussproben gesondert auszuweisen. Nach einem Sieg bleiben die gebuchten Kosten, Verbrauchsgüter, Beute und etwaige Aufstiege für beide Fortsetzungen erhalten. Ohne Vorgefecht starten beide direkt vom Endstand.

- `loaded` bestreitet die Kontrollbegegnung sofort.
- `rested` erhält die reguläre stündliche Erholung der Engine, bis HP, MP und STA der Spielfigur voll sind oder das Stundenlimit erreicht ist. Vorgabe sind höchstens acht Stunden. `rest_minutes` hält die tatsächliche Dauer fest. Es gibt keinen Einkauf und kein Auffüllen von Gegenständen.

Gegner und Stufen sind fest vorgegeben. `effects` enthält Beobachtungen zu Passiven, Zusatzeffekten und Grundwerten für diesen einzelnen Kampf. `before`, `after`, `potions_used`, `executed` und `strikes` ergänzen das Ergebnis. Bei null erlaubten Raststunden müssen beide Wege gleich enden. Eine Kontrollbegegnung ist eine Laborprobe auf real erworbenem Stand. Ein gebuchter Dungeonauftrag mit Zugang, Beuteverteilung und Heimweg muss separat bewertet werden. Gekoppelte Fortsetzungen zählen als Vergleich desselben Starts.

## Gezielte Abnahme

Ab `avereth-engine/tools/sim` bestanden **24 von 24 Prüfungen**.

```sh
node --test adventure/telemetry.test.mjs adventure/adventure.test.mjs f2/telemetry.test.mjs
```

Vier neue Gegenproben betreffen den gescheiterten Zusatzkrit im Hinterhalt, die unterwegs überschrittenen Levelgrenzen 15 und 30, die Trennung von Laufbahn und paarigen Kontrollkämpfen mit identischer Nullrast sowie die Unterscheidung zwischen Grundwert und bedingtem Gegenstandseffekt am gemeinsamen Limit einschließlich Rücksprung. Die Gegenstandsprobe verwendet einen kontrollierten Ausrüstungsstand. Sie belegt die Messung der Wirkung, keine Häufigkeit des Erwerbs.
