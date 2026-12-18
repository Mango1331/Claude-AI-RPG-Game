# Ausrüstung I + II · Fachplan für F und E

**18.12.2026 · Vorlage zur GPT-Gegenreview · keine Implementierungsfreigabe**

Ein Schild aus der Beute soll in der Fundanzeige, beim Händler, im Atelier und im Kampf dieselbe Zusage machen. Steht dort „+2 DEF bei Feindkontakt“, muss die Anprobe auch den Fall erklären, in dem nur noch ein Punkt unter der gemeinsamen Grenze frei ist. Wird der Schild verkauft, geht genau dieses Stück mit seiner Herkunft an den Käufer. Das ist der durchgehende Abnahmefall für diesen Plan.

**Verbindlich** sind die [Nutzerentscheidungen ENT-495–498](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/1b1cfaa48c0853b2a03526b609dfeb2f2c98e7e0/recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md). Die folgenden Schnittstellennamen, Zahlen für Verteilungen, konkreten Inhalte und Etappen sind Umsetzungsvorschläge. Keine Änderung der Designentscheidungen erforderlich. [Prüfauftrag für GPT](10_GPT_GEGENREVIEW_AUFTRAG.md).

## 1. Bezugsstand und relevante Änderungen

Gelesene Remote-Spitzen zum Planungsstichtag. Die technische Referenz stammt aus [A0 .308](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0d9f8acf704e925ebb512d81a40371b5e28e6461/avereth-engine). Pfade unten sind relativ zu `avereth-engine/`. Die [Berichte 01–07 mit dem ursprünglichen Katalog und Nachtrag 08](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/1b1cfaa48c0853b2a03526b609dfeb2f2c98e7e0/recherche/AVERETH_AUSRUESTUNGSFORSCHUNG) bleiben unverändert.

| Branch | Gelesener Commit | Bedeutung |
|---|---|---|
| `main` | `1b1cfaa48` | Projektstand, Entscheidungen und Fachberichte vor dieser Ergänzung |
| `experiment/gear-research` | `0d3af7fba` | Labor auf .302 (`8a79798bb`), hier nur um Plan und Prüfauftrag fortgeführt |
| `experiment/211-openrouter-helper-single-runner` | `0d9f8acf7` | A0 mit integrierter Nachtfalter-Fassung, alleinige Produktreferenz für den Abgleich |
| `claude/a0-307-korrektur-g1-g2-g4` | `ac125e47a` | separater Vergleich für Auftragsstufe und Annäherung, kein Bestandteil dieses A0 |

| Entwicklung seit .302 | Auswirkung auf die alte Empfehlung |
|---|---|
| .303 hybride Kampfregie (`91cd56d1`) | Ein mechanisches Ergebnis für `adaptive`, `mechanical` und `narrated`. Ausrüstung muss auch bei lokal abgewickelten Runden vollständig wirken. Die Erzählung darf kein Merkmal auslösen. |
| .304 Handel (`e9929a83`, Nacharbeit `a4b83ba0`) | Bestand, Angebot, Zustimmung und Zahlung hängen zusammen. Die Variante steht schon beim Anlegen der Zeile fest. Die pauschale Nachlieferungsannahme aus dem Labor entfällt. |
| Konsolidierung, Testarchitektur 2.0 (`15c56899`) und .305 | Auf der aktuellen V4-Linie mit Ruleset 2 ansetzen. Gemeinsame Profil-, Zustands- und Testpfade erweitern. Keine neue Unterstützung historischer Privatquests oder alter Regelsätze. |
| Auftragsvergütung, einschließlich separatem G1-Vergleich | Rang, Arbeitsaufwand und Gefahrenstufe sind unterschiedliche Größen. Weder Effektstärke noch Warenwert aus der Vergütung ableiten. Auch ein wertvolles Stück darf bei einer Abgabe für einfache Waren nicht still verschwinden. |
| Heldenatelier, Marktanprobe und Belohnungsanzeige | Vorhandene Ansichten rechnen in unterschiedlichen Kontexten. Die lokale ATK/DEF-Probe aus dem Labor reicht für Kosten, Maxima und ein komplettes Outfit nicht aus. |
| .306 Atlas IV, .307 Rendering (`ddcf289b9`), .308 Nachtfalter (`31e05815` integriert) | Lesemodelle und gebuchte Rückmeldungen wiederverwenden. Der optionale Objektbetrachter aus dem Kreativexperiment gehört weiterhin zur Vormerkung ENT-512. |

**Vor Baubeginn** den dann freigegebenen A0 exakt festhalten. Nur Änderungen an den hier genannten Verträgen seit .308 nachziehen, insbesondere den Ausgang der laufenden Korrekturen und der Handelsnachprüfung HU-07/08. Die Handelsnacharbeit ist kein Beleg für eine unabhängige Nachprüfung. ENT-498 bleibt maßgeblich. Dieser Entwurf nimmt weder ein Reviewurteil noch die Freigabe zur Integration vorweg. Keine Übernahme des alten Laborzweigs in A0.

## 2. Was ein Gegenstand sein kann

| Qualität | Grundwerte innerhalb derselben Reihe | Reguläre neue Ware oder Beute F/E |
|---|---|---|
| Crude | einfach | ohne Merkmal |
| Common | normal | ohne Merkmal |
| Fine | gut | ohne Merkmal |
| Superior | hoch | ein Merkmal mit vorgeschlagenen 25 % |
| Exceptional | höchste | ein Merkmal als Regel |

**Herkunft ist eine unabhängige Achse.** Ein verankertes Einzelstück darf auch bei Crude, Common oder Fine ein außergewöhnliches Merkmal haben. Sein festes Profil hat Vorrang vor der Tabelle, es erhält keinen zweiten Wurf. Eine ausdrücklich schlichte Exceptional-Ausnahme braucht im Katalog einen Grund. Zu Beginn keine solche Ausnahme einplanen. Vorhandene Stücke aller Qualitäten behalten ihren Zustand. Ein Altstück ohne Effekt bleibt schlicht.

- ENT-148/152/179 in der Präzisierung durch ENT-495/496 gelten weiter. Ein F/E-Stück trägt zunächst höchstens einen kleinen Baustein im Budget `ordinary`. Kein automatisches `rare` durch Qualität oder Eigennamen. Keine Höchstzahl von drei Einzelstücken. Die 14 Varianten in Abschnitt 4 sind für beide Ränge zusammen gedacht.
- Grundwerte weiter über die vorhandenen Tabellen und `gearOfferProfile` beziehen. `rankRefusal` prüft den Power Rank des Trägers. F umfasst Stufe 1–14, E 15–29. Die Gildenzugehörigkeit ersetzt diese Prüfung nicht. Kein zusätzlicher Rang durch einen Effekt.
- `weapon`, `offhand`, `armor` und `clothing` behalten ihre Belegung und Konfliktregeln. Den regulären Pool zunächst auf physische Waffen, arkane Foki, schwere und leichte Rüstung sowie Schilde beschränken. Kleidung kann mit ihrem vorhandenen Profil angezeigt und gewechselt werden. Kein neuer Schmuckplatz, kein Effekt auf Munition, Behältern oder Verbrauchsgütern.
- ENT-497 bleibt Zukunft. Ein Auftrag in einer größeren Stadt kann später eine gewählte Ausführung an die gleiche Erzeugung übergeben. Persönliches Schmieden, Verzaubern und Umarbeiten können einen Nachfolger mit Verweis auf das Vorgängerstück buchen. Keine Rezepte, Stufen, Materialpreise oder Zeitformeln. Sets, aktive Gegenstandsfähigkeiten und Effektauslöser mit Folgereaktionen bleiben außerhalb des ersten Umfangs.

## 3. Daten, Identität und Erzeugung

### 3.1 Ein Katalog für Autoren

`content/gear.json` und `schemas/gear.schema.json` um versionierte Effektdefinitionen, zulässige Pools je Rang, Familie und Quelle sowie benannte Einzelstücke erweitern. Über `src/content.js` mit dem übrigen Content laden und prüfen. Basiseinträge behalten die Auflösung in `src/v4/items.js`. Für neue Kombinationen aus bekannten Bedingungen und Wirkungen reicht ein Datensatz. Nur eine fachlich neue Bedingung oder Wirkung erfordert einen neuen geprüften Auswerter im gemeinsamen Passivmodul.

Beispiel für einen **Katalogeintrag** und die referenzierte Definition. Die Verankerung ist ein Vorschlag für die Redaktion. Der sichtbare Text wird aus den Werten lokalisiert.

```json
{
  "unique": {
    "id": "flutwacht", "name": "Flutwacht", "base_id": "shield",
    "rank": "F", "quality": "fine", "effect_id": "bridge_v1",
    "origin_label": "Am verborgenen Fährstein geborgen"
  },
  "definition": {
    "id": "bridge_v1", "name": "Brückenwacht", "quality": "ordinary",
    "scope": "combat", "condition": {"kind": "foe_engaged"},
    "effects": [{"kind": "stat_bonus", "stat": "DEF", "value": 2}]
  }
}
```

Das Beispiel zeigt die fachlichen Felder. Ein ausgelieferter Eintrag braucht zusätzlich den geprüften Fundanker aus Abschnitt 5. Der Validator nutzt `effectErrors` und `qualityBudget` aus `src/passives.js` für den Effektteil und prüft separat die erlaubten Felder der Quelle. Persönliche Erwerbsdaten sind für Gegenstände unnötig. IDs müssen nach Normalisierung für `wareKey` eindeutig sein. Unbekannte Basis, unpassende Familie, mehrfach belegter Anker, ungültige Fähigkeit, leerer Pflichtpool, fehlendes Herkunftsziel, widersprüchliche Bedingung oder Budgetüberschreitung stoppen den Content-Bau. Keine Reparatur durch zufällige Ersatzwerte im laufenden Spiel.

### 3.2 Was der Spielstand behalten muss

| Information | Lebensdauer und Zweck |
|---|---|
| `profile.kind = gear`, bisherige Basis, Familie, Slot, Rang, Qualität und Zahlen | Grundprofil unverändert weiterverwenden. `base_id` bezeichnet zusätzlich den konkreten Katalogeintrag. `profile.base` kann eine breitere Warengruppe sein. |
| `profile.effects` | Leeres Array oder eine vollständige eingefrorene Definition wie oben. Die innere Liste `effects` enthält die atomare Wirkung. `profile.effect` bleibt dem bisherigen Einzelwert anderer Gegenstandsarten vorbehalten. |
| `profile.gear_version`, `piece_id` | Version des Formats und dauerhafte Stückkennung aus Kampagne und eindeutiger Erzeugungsposition. Eine neue Objekt-ID nach Ablegen oder Beuteübertragung ändert die Stückkennung nicht. |
| `origin` mit Quellart, stabilem Quellschlüssel, öffentlicher Kurzherkunft und optionaler `unique_id` | Unveränderliche Herkunft am Profil. Aktueller Halter, Preisbeleg `source.paid_each` und letzter Transfer bleiben getrennte Bewegungsdaten. |
| `wareKey`, Angebotsreferenz und Objekt-ID | Warenklasse für Preis und Suche, konkrete Zeile für Zustimmung, konkretes Objekt für Besitz. Keine dieser drei Angaben allein ersetzt die anderen. |

`wareKey` liest bereits die IDs aus `profile.effects`. Deshalb eine geänderte Wirkungsdefinition unter neuer ID veröffentlichen. Frühere Definitionen und die Lesbarkeit ihrer Formatversion erhalten. Stückkennung und Erzähltext gehören nicht in die Preistabelle. Besondere Ware einzeln mit `qty = 1` und ohne Stapel führen. Gleichartige Exemplare dürfen den gleichen Preis haben. Zwei physische Exemplare mit derselben Effekt-ID wirken je einmal, sofern beide legal getragen werden.

### 3.3 Genau einmal festlegen

1. Nur ein vertrauenswürdiger Erzeuger übergibt das fertig bestimmte Grundprofil und einen typisierten Kontext an eine gemeinsame reine Funktion, etwa `finalizeGear(content, baseProfile, creation)`. `itemProfile`, `gearOfferProfile`, Preisauskunft, Erzählertext und Anprobe bleiben ohne Ziehung. Freitext darf weder Effekte noch Einzelstücke erzeugen.
2. `creation` enthält Kampagnensamen, Quellart, stabile Position inklusive Exemplarindex und Regelversion. Erst den zulässigen festen Anker prüfen, sonst nach Qualität entscheiden. Getrennte deterministische Schlüssel für Auftreten und Auswahl verwenden, etwa `hash32` über ein eindeutig serialisiertes Tupel mit `gear.presence.v1` oder `gear.pick.v1`. Den Hexwert als vorzeichenlose Zahl durch 2³² teilen, für Superior kleiner 0,25. Aus den sortierten zulässigen IDs gleichverteilt wählen. Keine Verschiebung bestehender Beuteziehungen. Kein Wurf nach Träger, Anprobe, aktuellem Level oder Anzahl der Dialoge.
3. Das Ergebnis samt Ursprung **vor** Bildung des Warenschlüssels, Preis, erster Anzeige und Buchung einfrieren. Für Wiederholung einer bereits gebuchten Position das vorhandene Profil lesen. Eine echte Nachlieferung erhält erst bei neuem Bestandsereignis einen neuen Schlüssel.
4. Bei einer einmaligen Quelle die Bindung `unique_id → piece_id` kampagnenweit im selben Ereignissatz wie Angebot oder Objekt sichern. Bei mehreren Vergaben in einer Transaktion auch vorgemerkte IDs prüfen. Beim Scheitern alles verwerfen. Verkauf, Verlust und Zerstörung geben den Anker nie wieder frei. Revision auf einen Stand vor der Entstehung setzt auch die Bindung zurück. Beim Laden und Replay aus den Ereignissen rekonstruieren, keine globale Liste außerhalb der Kampagne.
5. `gearProfile`, `wornPiece`, `pieceReturn`, `pieceObject` und `item.equipped` müssen das vollständige Profil erhalten. Alle Übergänge in `src/v4/commands.js`, `src/state.js`, Party, Aufgabe, Gilde und Loot darauf führen. Genau ein aktiver Besitzer je Stück, ein getragenes Objekt wirkt ausschließlich über seinen Slot. Alte Profile ohne Erweiterung lesen sich als effektlos. Beschädigte neue Profile mit unbekannter Version oder fehlender Wirkung melden und die betroffene Transaktion ablehnen. Keine nachträgliche Aufwertung oder Migration historischer Kampagnen.

## 4. F/E-Katalog und gemeinsame Rechnung

### 4.1 Vorgeschlagene Startauswahl

Die Kürzel A beziehen sich auf das ursprüngliche Effektbuch. S1 und S2 sind neue, eng begrenzte Spezialisierungen. Die Spalte „Pool“ ist eine Positivliste für reguläre Verteilung. W = physische Waffe, Fk = Fokus, R = beide Rüstungsarten, S = Schild. Über die Grundkategorie auflösen, da z. B. ein Schild keine eigene `family` haben muss. Benannte Stücke können eine passende feste Auswahl erhalten. Die Angaben sind additive Punkte, bei Widerständen und Kosten Prozentpunkte im jeweiligen gemeinsamen Topf.

| ID | Wirkung | Pool | Nachweis des Nutzens oder Grenze |
|---|---|---|---|
| A01 Brückenwacht | +2 DEF bei Feindkontakt | R, S | Flutwacht verliert den Vorteil beim Lösen |
| A02 Letztes Licht | +2 MATK bei höchstens 40 % HP im Kampf | Fk, R | Nachtzins wirkt bei 40/100, bei 41/100 erlischt der Bonus |
| A03 Ruhepol | +4 % magischer Widerstand | R, S | Glutfuge reduziert 50 magischen Schaden vor Endrundung auf 48 |
| A04 Knotenatem | +8 maximale STA | W, R | mehr Ausdauer nach regulärer Erholung |
| A05 Tiefglas | +10 maximale MP | Fk, R | Platz für einen weiteren Arcane Bolt auf P1 |
| A06 Gelehrtennaht | −5 % MP-Kosten für Arcane | Fk | Tauglas spart auf P1 bei Flame Lance 1 MP, bei Arcane Bolt 0 |
| A08 Wehrgang | +2 ATK bei Feindkontakt | W | Nachtfähre schließt im Nahkampf einen Abstand von zwei Punkten |
| A09 Dammbruch | +5 % physischer Widerstand bei höchstens 35 % HP im Kampf | R, S | erst der nächste Schlag nach Unterschreiten der Schwelle profitiert |
| A10 Stillwasser | +2 MDEF | R, S | ständiger Schutz gegen Angriffe mit MDEF-Abzug |
| A11 Gegengewicht | +2 MATK | W | unterstützt wechselnde Techniken, verleiht keine Fähigkeit |
| A13 Fährlohn | +10 maximale HP | R, S | ein größeres Polster nach Heilung |
| A15 Gegenlicht | +5 % magischer Widerstand bei Feindkontakt | R, S | Kontakt zu einem Gegner genügt auch gegen einen anderen Zauberer |
| S1 Feuerlanze | +2 MATK für den Feuerangriff Flame Lance | Fk | bei `mage.flame_lance` mit MATK-Anteil 1 genau +2 Rohkraft vor weiteren Faktoren |
| S2 Hinterhalt | +2 ATK für ATK-basierte Angriffe der kritischen Hinterhaltseröffnung | W | bei vollem ATK-Anteil und ohne weitere Abzüge werden aus +2 vor Krit bei Varianz 1 genau +3 |

**Auswahlkorrektur gegenüber dem Labor.** A07/A12 warten auf einen belegbaren Kostenunterschied bei typischen bezahlten Aktionen. A14 PER würde alle Ableitungen und die Abkürzung in `effectiveStats` für Figuren ohne eigene Passive berühren. A16 bleibt Reserve. B/C-Ketten brauchen eigene Zustände. Lotsenband und Nebelfibel dürfen Geschichte tragen, der Zugang zu Atlas, Erinnerungen und Informationen bleibt unabhängig vom Outfit. Für den Verkauf und Fund unpassender Spezialisierungen die Bedingung auch dann erklären, wenn der aktuelle Träger die Fähigkeit nicht kennt. Keine Anpassung an die Figur nach dem Fund.

**Element und Krit.** Auf .308 ist `Fire` bei Flame Lance Teil von `type_text`, das Disziplin-Tag heißt `Arcane` und der Schaden bleibt `magical`. S1 über eine versionierte, redaktionell geprüfte Liste von Skill-IDs auflösen, anfangs genau diese ID. Kein Parsen von Texten, keine Gleichsetzung aller Arcane-Angriffe mit Feuer. S2 nutzt die tatsächliche `opening`-Entscheidung des Kampfs. Krit-Chance, Multiplikator und Zahl der Schläge bleiben unverändert. Damit sind eine elementbezogene Spezialisierung und ein Bonus auf vorhandene kritische Angriffe möglich. Eigenständige Elementresistenzen, zusätzliche Schadenspakete oder freie Krit-Wahrscheinlichkeit wären separate Änderungen der Kampfregeln. Für I/II werden sie nicht benötigt.

### 4.2 Eine Quelle je getragenem Stück

- In `src/passives.js` `effectSources(sheet)` um die tatsächlich belegten `sheet.equipment[slot].profile.effects` ergänzen. Die Reihenfolge für Erläuterungen ist persönliche Passive, aktives Klassenmerkmal, dann feste Slotreihenfolge. `passivesOf`, `passive.gained`, Lernhistorie und die vier persönlichen Plätze bleiben unverändert. Bei `passiveGain` die dauerhafte Erwerbsentscheidung ohne ablegbare Quellen rechnen, die aktuelle Wirkung getrennt zeigen.
- `passiveTotals` verarbeitet `always`. `deriveCharacter` in `src/derived.js` addiert die normalen Ausrüstungswerte weiterhin einmal. Einfache Zuschläge niemals zusätzlich in die flachen Werte von `wornPiece` schreiben. `characterCombatant` übernimmt diese Ableitungen und `passiveSnapshot` auch für Gefährten und ausgerüstete NPCs. Natürliche Monsterangriffe ohne Charakterbogen bleiben auf ihrem eigenen Profilweg.
- `combatPassive` erhält optional den geprüften Aktionskontext. Die zwei neuen Bedingungen im gemeinsamen Validator und Auswerter nur für passende offensive Kampfeffekte zulassen. `skill_in` prüft eine feste ID-Liste, `ambush_opening` die bestätigte Eröffnung mit passender Skalierung. Ohne Kontext beide inaktiv. Die Freigabe über Gegenstandsdaten erweitert keine dynamisch generierten Passivdefinitionen. Für Prüfung, Kurztext und Berechnung dieselben Bedingungen registrieren.
- Grenzen aus `rules.passive_design` übernehmen. Pro `ordinary`-Wirkung höchstens 2 Stat-Punkte, 10 Maximum, 5 % Kosten oder 5 % Widerstand. Gemeinsam je Zielwert 10 Stat-Punkte, 80 Maximum je Ressource, 30 % je Schadenstyp und 30 % für die jeweils passende Kostenreduktion. Kernwerte bleiben bei ihrer Grenze 6. Die bestehende höhere offensive Klassengrenze für einen starken dauerhaften Trait bleibt erhalten und öffnet keinen weiteren Kampfbonus.
- `combatPassive.stat` liefert den verbliebenen Zuschlag nach dauerhaften Werten. `combatPassive.resist` enthält bereits den gesamten wirksamen Widerstand. Beim Rechnen und Anzeigen diese beiden Rückgaben unterscheiden. Beispiel mit 9 dauerhaften DEF-Bonuspunkten und A01 im Kontakt ergibt 10, beim Lösen wieder 9. Bei 10 bleibt der Nettozuwachs 0. Für die Anprobe immer die beiden vollständigen Ergebnisse subtrahieren, damit auch ein verdrängter Bonus sichtbar wird.

## 5. Herkunft, Verteilung und Ökonomie

### 5.1 Fundwege und benannte Gegenstände

| Erzeuger | Bindung und Häufigkeit | Unveränderliche Regeln |
|---|---|---|
| `src/v4/special_rewards.js` | Erst nach der heutigen Wahl von Typ, Basis, Rang und Qualität ein ermitteltes Ausrüstungsprofil finalisieren. Bestehende Identität aus Dungeon, Zyklus, Ebene, Slot und Gegner bzw. Begegnung plus Ausgabeposition verwenden. | `firstReward`, Sperre bereits vergebener Slots, Elite-, Wächter- und Bosstabelle, Steine, Trophäen, Träger und Verteilung unangetastet lassen. Keine zusätzliche Bossziehung. |
| `src/v4/loot.js`, regulärer Dungeonfund | Vorschlag für eine kleine zusätzliche Fundchance abseits von Bossen siehe unten. Normale Waffenbergung und NPC-Besitz werden getrennt abgewickelt. | Nur im gültigen Beutepfad von `lootEvents` mit dessen Berechtigung und tatsächlichem Träger. Kein Fund aus einem Gespräch, bloßer Annäherung, Kapitulation oder Flucht ohne Beuteanspruch. |
| Fachhandel | Vor Speicherung je neuer realer Bestandsposition entscheiden. Händler, Angebotsgeneration, Zeile und Index bilden den Erzeugungsschlüssel. | Nur bestehende zulässige Sortimente, keine automatische Freigabe von höherem Rang, benannte Weltstücke nur durch echte Übergabe. |
| Fester Fund | Katalog-ID plus geprüfter einmaliger Weltanker. Eigener Name und kurzer Herkunftssatz, vollständige Werte und Effekt fest vorgegeben. | Keine zufällige Doppelvergabe. Weiterverkauf oder Überlassung ändern die Geschichte des Stücks nicht. |

**Reguläre Beute als begrenzter Einstieg.** Auf .308 gibt es keinen universellen Truhenwurf, den man voraussetzen könnte. Vorschlag je Kampagne, Dungeon und F/E-Ebene genau beim ersten beuteberechtigten Sieg über einen regulären `minion`-Slot eine Chance von 10 % auf ein verlorenes Superior-Stück derselben Stufe des Dungeons. Nur reine reguläre Gruppen anhand des ursprünglichen Ebenenslots zulassen, keine als Minion markierten Begleiter eines Wächters oder Bosses. Rang des ersten berechtigten Gegners nach stabiler ID verwenden, zulässige Basis aus dem vorhandenen thematischen Pool, sonst aus der geprüften Rangliste. Die Wirkung folgt der gewöhnlichen Superior-Regel. Bei mehreren Gegnern nach stabiler Slot-ID entscheiden. Den verbrauchten Versuch auch bei Fehlschlag buchen, ohne Zyklus im Sperrschlüssel. So bleiben Wiederholungen und Neuladen ertragsneutral. Bereits erschlossene Ebenen bei Einführung über die vorhandene Historie sperren, bei unklarer Historie nur neu erschlossene Ebenen zulassen. Keine neue ausgerüstete Waffe des Gegners vortäuschen.

**Konkrete redaktionelle Zuordnung für die erste Umsetzung.** Im zweistufigen `loc.mossback_warrens` bei Ashbridge den eben beschriebenen ersten regulären Fundplatz auf Ebene 1 durch Flutwacht (F Fine, Schild, A01) und auf Ebene 2 durch Nachtzins (E Fine, leichte Rüstung, A02) ersetzen. Jeweils ein garantierter verlorener Gegenstand anstelle des Versuchs. Die Fundzeile kann die Herkunft vom Fährstein bzw. den Eid am Mühlteich erzählen, ohne neue Weltorte oder Quests zu behaupten. Diese Zuweisung ist ein prüfbarer Vorschlag, kein neuer Kanon. Vor Freigabe für beide Ebenen die Erreichbarkeit des Slots im Zielstand nachweisen. An weiteren passenden Ankern sind z. B. Nachtfähre (F Superior, Langschwert, A08), Tauglas (F Fine, Stab, A06) und Glutfuge (F Fine, Brigantine, A03) reine Datensätze. Keinen unfertigen Anker ausliefern.

Beim Plündern einer bereits getragenen Waffe zählt ihr bestehendes Profil auch dann, wenn der Gegner einen anderen Rang hat. Den aktuellen NPC-Pfad für Waffe und Rüstung um tatsächlich getragene, freigegebene weitere Slots mit derselben Eigentumsprüfung ergänzen. Hinterlegtes Objekt übertragen oder aus dem gespeicherten Stück rekonstruieren, nie beides. Bestehende Entscheidungen über Bergbarkeit, Bruch und Parteibesitz beibehalten.

### 5.2 Balance und spätere Ränge

Für den ersten Boss-Hauptfund ergibt die .308-Tabelle bei 6 % Stein und anschließend 90 % Superior / 10 % Exceptional rechnerisch `0,94 × (0,90 × 0,25 + 0,10) = 30,55 %` mit Effekt. Die oft zitierten 94 % wären das Ergebnis bei stets ausgezeichnetem Superior. Die Wahrscheinlichkeit für hohe Grundqualität bleibt gleich. Beim regulären Vorschlag entstehen je unbelegter Ebene `0,10 × 0,25 = 2,5 %` Effektfunde. Beides sind bedingte Planrechnungen, keine gemessenen Spielquoten. Garantierte Anker getrennt ausweisen. Als wirtschaftliche Obergrenze für den Zusatzfund je freier Ebene 0,10 mal den höchsten zulässigen Superior-Verkaufswert ansetzen, an festen Ankern den konkreten Einzelwert. Vor Auslieferung den tatsächlichen Gegenwert neben die Gebietsvergütung legen. Bei übermäßigem Erlös zuerst die neue Quelle justieren.

Grundwerte der Waffenreihe in der Qualitätsreihenfolge aus Abschnitt 2 bleiben F 6/10/14/18/22 und E 8/14/20/25/31. F Superior mit +2 ATK im Kontakt kann E Fine erreichen, F Exceptional bleibt situativ interessant. E Superior übertrifft selbst F Exceptional mit +2 bei gleichem Maßstab. Das sind Ausrüstungsbeiträge, keine garantierten Schadenswerte. Ein stärkeres Einzelstück soll die Wahl der Technik beeinflussen können. Die +2 auch auf E zunächst halten und über sinnvolle Bedingungen differenzieren.

D bis S über explizite Rangtabellen für Basiswerte, erlaubte Bedingungen, Budgets, Quellen und Preise freischalten. Die heutige Fortschreibung kann z. B. D Fine bei 29 unter E Exceptional mit 31 legen. Vor dem Öffnen jeder Stufe den Vergleich oberes Vorgängerstück gegen Fine und Superior sowie eine real nutzbare Aktion prüfen. Grenzen nicht automatisch mit dem Rang multiplizieren. Fehlende Freigabe lässt den bisherigen Basisweg unverändert.

### 5.3 Angebot, Zustimmung und Zahlung

1. **Bestand bilden.** `openEquipmentStock` führt pro F-Fachhändler, Ort, Tag und Qualität eine feste Zeile. Bestehende offene Positionen vor einer Neuanlage abgleichen. Auch bei verändertem Effekt darf der Tageswechsel keine zweite automatisch erzeugte Zeile derselben noch offenen Grundposition schaffen. Die begrenzten höherstufigen Fachangebote aus `counterQuotes` behalten ihre Voraussetzungen, Menge und heute vorgesehene Qualität Fine. Ein verbrauchtes Stück bleibt verbraucht. `ample` für Alltagswaren ist keine Nachlieferungsregel für Ausrüstung.
2. **Angebotsbuch lesen.** `src/trade_input.js` mit `bookOf` bleibt die gemeinsame Sicht auf gespeicherte und projizierte Positionen. Die öffentliche Referenz mit Ort, Verkäufer, Seite, Angebots- und Zeilen-ID auflösen. Das vollständige Profil an der Quellzeile halten. Für eine Projektion dieselben Eingaben wie bei ihrer Materialisierung verwenden. Beim Übergang von Prognose zu gespeicherter Zeile die Identität einschließlich Profilversion prüfen. Projizierte Ansichten buchen keinen Fund und keinen Verkauf.
3. **Verwechslungen verhindern.** In `src/v4/trade.js` reichen die bisherigen Vergleiche von `sameGear` über Basis, Qualität und Slot für Varianten nicht aus. `displayedWare` und die frühere Zuordnung in `src/v4/world.js` vor dem Rückfall auf Name, Preis und Menge absichern. Erst explizite Referenz, sonst genau ein kompatibler Kandidat mit identischem Profil bzw. eindeutigem Angebot. Bei zwei gleich lautenden Schwertern beide mitsamt Merkmal zeigen und die Wahl offen lassen. Bei ungültiger Referenz abbrechen. Keine dritte Ware aus dem Satz des Spielers erzeugen.
4. **Preis binden.** Zu Beginn Aufschlag für alle 14 IDs null. `priceOf` unterstützt schon `factors.effects`. Standardpreis, Richtwert und ausgehandelte Bedingungen weiter auf ihren vorgesehenen Pfaden führen. F-Enginepreis und zulässige erzählte höhere Angebote mit `dealTerms` sowie verbindliche Thekenpreise unterscheiden. Vorhandene Angebote nicht neu bepreisen. Beim Ankauf in `src/v4/counter.js` die bestehende Halbierung mit Begrenzung auf den niedrigeren Wert aus Richtwert und belegtem Kaufpreis, Abrundung und Mindestbetrag 1 beibehalten. Bei fehlendem Kaufpreis gilt die bestehende Richtwertregel. Keine fiktiven Kaufbelege für Funde.
5. **Buchen.** Bei Bestätigung über Theke und Text denselben aktuellen Bestand, Profilvergleich, Restmenge, Preis, Bedingungen, Eigentum und Zahlungsfähigkeit prüfen. Bei Änderung neu vorlegen. Bestandsabgang, `coinMove` in `src/v4/cash.js`, Objekttransfer und Beleg sind gemeinsam erfolgreich oder wirkungslos. Doppelklick und Wiederholung dürfen weder Geld noch Stück duplizieren. `trade_local` zeigt nur die gebuchte Bewegung. Keine zusätzliche Modellrunde und keine neue vom Modell ausfüllbare Mechanik.

### 5.4 Verträge und Abgabe

`src/v4/quests/core.js` fixiert mit `contractReward` bei Veröffentlichung das Gold aus dem Stufenband, dem auf 0 bis 1 begrenzten Umfang und Rundung auf fünf sowie XP über `questXp`. `settleFor` berechnet nur bei vereinbarter Teilerfüllung den abgerundeten Anteil (derzeit Hälfte), Beförderung nur bei voller Erfüllung. Keine zweite Auszahlung aus Beutewert, keine automatische Ausrüstungsprämie und keine Rangsteigerung durch den Vertrag. ENT-115 für eine später ausdrücklich vereinbarte konkrete Sachleistung aus tatsächlichem Besitz mit gleichem Rang und höchstens Fine bleibt separat.

Der getrennte Stand G1 begrenzt bei passenden Nichtkampfaufgaben den Arbeitslevel nach örtlicher Gefahr und Entfernung, statt harmlose Arbeit automatisch auf die Ranguntergrenze anzuheben. Bei Übernahme gelten ausschließlich die Stufe und Konditionen der Questlogik. Ein späterer Wechsel des Outfits verändert weder Veröffentlichung noch Abrechnung. Die G2-Annäherung ohne Angriff darf keinen Trefferbonus erhalten.

**Schutz vor unbeabsichtigter Abgabe.** In `src/v4/quests/blocks.js` kann `namedFits` über `wareBase` auch anderswertige Varianten treffen. Vor der Auswahl in `supply` gebundene `for_quests` und fremde Ansprüche prüfen. Für allgemeine Bedarfe zuerst freie, schlichte passende Objekte reservieren. Effektstücke und Einzelstücke nur nach konkreter Auswahl per Objekt-ID und sichtbarer Bestätigung oder bei genau diesem vertraglich gebundenen Objekt verwenden. Fehlt der Auswahlweg, bleiben sie für generische Abgabe gesperrt. Vorschau, Verfügbarkeit, Voll- und Teilabgabe müssen dieselben reservierten Einheiten zählen. Bei unzureichender Menge keine stillschweigende Entnahme.

## 6. Von der Anprobe bis zum Treffer

### 6.1 Gemeinsames Vergleichsergebnis

Ein reines, DOM-freies Modul nahe `src/derived.js` liefert `compareOutfit(state, content, actorId, changes, context)`. Eingabe sind konkrete Objekt- bzw. Angebotsreferenzen, Slotänderungen und optional ein expliziter Beispielzustand. Die Ausgabe enthält Zulässigkeit und Grund, ersetzte Stücke, Werte vorher/nachher, aktuellen und maximalen Ressourcenstand, konkrete Skillkosten, Bedingungen und tatsächlich nutzbaren Anteil pro geänderter Wirkung. Herkunft und Effekttext stammen aus dem Profil. Nur öffentliche Informationen weitergeben.

- `src/v4/native_actions.js::previewOutfit` prüft Besitz, Phase, Rang und Slotbelegung für echte Änderungen auf einer Kopie. Bestehende Beschränkung auf den zulässigen Zustand außerhalb anstehender Kämpfe beibehalten. Virtuelle Anproben ersetzen nur im Vergleich das betreffende Stück. Kein temporärer Kauf, Besitz oder Lernvorgang. Bei Rangblockade Grundwerte und Grund anzeigen, keinen anlegbaren Gewinn vortäuschen.
- `src/ui/stage/atelier/model.js::project` vergleicht den gesamten geplanten Satz. `counter-fit.js::fitting` und `rewards-model.js` verwenden im jeweiligen Kontext dieselbe Rechnung für ein Stück. `rewardDescription`, Inventar, Anlegen und Verkauf verwenden denselben Kurztext. Die Oberfläche kennt keine Effektformeln.
- Ansicht in drei Zeilen, etwa **Flutwacht · F Fine · Schild · Einzelstück**, **vom Fährstein · Brückenwacht · +2 DEF bei Feindkontakt**, **jetzt +0 · bei Kontakt +1, Grenze 10/10**. Den Unterschied der Grundwerte zum ersetzten Schild daneben separat ausweisen. Im Produkt die bestehende Sprache der Oberfläche verwenden. Unbekannte Technik, Rundung auf null, ausgeschöpfte Grenze und unerfüllte Bedingung unterscheiden. Ein frei gewähltes Beispiel ausdrücklich als Vorschau kennzeichnen.
- Vor `#outfit` die bestehende Signatur auch an Profilidentitäten, relevante Ressourcen, Klassenmerkmal, Passive und Berechnungsversion binden. Beim Bestätigen gegen den aktuellen Stand neu prüfen. Eine veraltete Vorschau liefert einen Hinweis und keinerlei Teilbuchung. Der Vergleich einer Handelszeile berechtigt nie unmittelbar zu `#outfit`.

### 6.2 Ressourcen ohne Gratisheilung

Zunächst alle Slotänderungen validieren. Für den endgültigen Satz einmal je Ressource `neu = min(bisher, neues Maximum)` anwenden. Keine Zwischenkappung beim Tauschen zweier Quellen. Ein echter Anstieg des Maximums füllt nichts auf. Beispiel HP 35/40 → anlegen 35/50 → echte Erholung 50/50 → ablegen 40/40 → anlegen 40/50. Analog für MP und STA. Ein gleichwertiger Tausch bei 50/50 bleibt bei 50/50.

Die Differenz als Teil desselben Ereignissatzes dauerhaft buchen. Vor Nutzung von `resource.changed` dessen Nebeneffekte auf Verwundung prüfen und eine reine Begrenzung explizit von Heilung unterscheiden. Auch Mana- oder Reisegutschriften und `fullMana` dürfen keinen Wechsel als Regeneration werten. `src/engine.js::refreshCombatGear` muss bei erlaubten erzwungenen Änderungen etwa durch Aufgabe den Kampfschnappschuss samt Passivquellen sowie **alle drei** begrenzten Istwerte mit dem Bogen synchronisieren. Das derzeitige HP-Verhalten allein genügt nicht. Initiative, Zug, laufende Effekte, Verletzung, Niederlage und bereits bezahlte Aktionen erhalten. Dieselbe Begrenzung bei Transfer, Entwaffnung, Gilde und Partywechsel verwenden, sofern sich dabei ein Slot ändert.

### 6.3 Kampf und Vorschau

1. `src/combat.js::attackAction` prüft normale Legalität, Reichweite, Bewegung, Munition und Kosten. `skillCostAmount(content, skill, prof, mods, true)` einschließlich Meisterschaftsregel auch in Vorschau und Verfügbarkeitsprüfung verwenden. Passende Prozente zuerst gemeinsam begrenzen, dann mit dem Proficiency-Faktor verrechnen und wie bisher runden. Auf P1 werden aus 10 MP bei 5 % weiterhin 10, aus 16 werden 15. Bei 165 MP sind damit elf statt zehn Flame Lances möglich. Eine verbotene Aktion bucht nichts. Reine Annäherung behält ausschließlich ihre regulären Bewegungskosten.
2. Den Angriffskontext am tatsächlichen Angriffspunkt nach vorausgehender Bewegung bilden. `passiveNow` prüft einen lebenden, noch kämpfenden Feind in `ENGAGED`. Rückzug nach dem Angriff ändert die Wirkung erst danach. HP-Schwellen beziehen sich auf das aktuelle Maximum. Offensivwerte einmal je Aktion vor `rawPower` anwenden. Kein zweiter Bonus durch Waffentext, Erzählung, Zielanzahl oder Wiederholung der Darstellung.
3. `resolveStrike` wertet für jeden betroffenen Kämpfer und jeden Schlag die Verteidigung neu aus. Reihenfolge der Engine beibehalten. Rohkraft → Beherrschung → vorbereitete Verstärkung → DEF/MDEF und Mindestanteil → Varianz → echter Eröffnungs-Krit ×1,5 je Schlag → Deckung, Abwehr, Endure und Widerstand → Endrundung und Mindestschaden → Barriere → tatsächlicher HP-Verlust. Ein Schlag kann A09 für den folgenden Schlag einschalten. Eine vollständig absorbierte Wirkung zählt nicht als HP-Verlust. Keine Reaktion auf einen durch Ausrüstung erzeugten Folgeeffekt, da I/II keine sekundären Treffer erzeugen.
4. Die heutige teilweise doppelte Rechnung in `damagePreview` und `resolveStrike` in einen gemeinsamen reinen Rechenschritt mit expliziter Varianz, Position und Eröffnungsflag ziehen. Buchung liefert den tatsächlichen Zufallswert, Vorschau die zulässigen Grenzwerte ohne Verbrauch des Zufallsstroms. Unbekannte Eröffnung nie als garantierten Krit zeigen. Bei nicht unterstützter Flächen- oder Mehrfachprognose nur gesicherte Einzelwerte und Kosten zeigen. Keine erfundene Gesamtsumme. Beim reinen Näherkommen keine Schadenszahl.
5. Den Beitrag einer Wirkung bei Bedarf in der vorhandenen Aktionsaufzeichnung am betroffenen Schlag bzw. der Kostenposition erklären. Lokale Ansicht `combat_local` liest die gebuchten Runden. `combat_since` behält sein knappes Budget von 420 Tokens. Keine Vollprofile, zusätzlichen Modellaufrufe oder aus Erzähltext abgeleiteten Treffer. Alle drei Kampfmodi müssen bei gleicher Eingabe denselben mechanischen Stand liefern.

### 6.4 Nachtfalter und Inspektion

**Jetzt sinnvoll** ist ein optionaler aufklappbarer Detailbereich im bestehenden Atelier mit vergrößertem vorhandenem Symbol, Herkunft, Bedingung, Grenzen und einem konkreten Vergleich. Dieselbe Detailansicht kann die Theke schreibgeschützt öffnen. Bei fehlendem Bild genügt Text. Keine Ansicht darf verborgene Fundorte verraten. Öffnen und Schließen verändern weder Zug noch Besitz. Bei kleinem geteiltem Fenster muss die Bestätigung erreichbar bleiben.

**Später nach ENT-512** folgen echte Drehung und Explosionsansicht. Die Brosche im Kreativexperiment demonstriert die Bedienidee. Für das Sortiment fehlen verlässliche Geometrie, Materialien, Bauteilgruppen und Explosionsachsen. Die .308-Integration liefert diese Daten nicht für jedes Stück. Erst mit gepflegter Zuordnung `base_id → asset` und optionalen Teilen die bestehende Renderingarchitektur für eine sichtbare Instanz nutzen. Bei Schließen oder Szenenwechsel Ressourcen freigeben, reduzierte Bewegung respektieren und ohne Asset auf die Textansicht zurückfallen. Kein eigener Renderer im Ausrüstungspaket.

Der vorhandene Nachtfalter-Nachleuchteffekt für Magieraktionen und Bestätigungen bleibt an gebuchte Aktionen gebunden. Ein ausgewähltes Feuermerkmal startet keine zusätzliche Animation. Ein vollständig von der Barriere aufgefangener Treffer zeigt keinen HP-Schaden. Der Plan benötigt keine Änderung an der laufenden Renderingarbeit.

## 7. Baufolge und schlanke Abnahme nach Testarchitektur 2.0

Erst nach GPT-Gegenreview, Klärung relevanter Befunde und gesondertem Produktauftrag auf dem dann freigegebenen A0 beginnen. Die folgenden Schritte bauen aufeinander auf. Erst im letzten Schritt die Fundwege für Spieler öffnen. Keine Zwischenveröffentlichung mit käuflichen, aber wirkungslosen Profilen.

| Schritt | Fertig, wenn … | Kleinster gezielter Nachweis während der Entwicklung |
|---|---|---|
| 1 · Profil und Lebenszyklus | Katalog validiert, unveränderliche Versionen und Ursprünge bleiben bei Objekt → Slot → Objekt, Weitergabe und Replay erhalten. | `tests/unit/content.test.js` um ungültige Kombinationen ergänzen. Ein gemeinsamer Verlauf für Eindeutigkeit, Neuladen und Revision in `tests/v4/r281_integrity.test.js`. |
| 2 · Wirkungen und Wechsel | Ein Held ohne persönliche Passive erhält die Wirkung. Begleiter und NPC verwenden dieselbe Rechnung. Grenzwerte, Ressourcen und Kosten stimmen. | `tests/unit/rules.test.js` mit wenigen Grenzwerten, `tests/v4/r280_party.test.js` gezielt für gleichwertigen Tausch und erzwungenes Ablegen. |
| 3 · Kampf | Eine Vorschau umschließt den tatsächlich gebuchten Schaden bei gleichen Voraussetzungen. Keine Kosten oder Treffer durch reine Vorschau. | `tests/v4/kampfregie4.test.js` mit einem identischen kurzen Ablauf in den drei Modi. Ein separater Rechenfall für Schwelle zwischen zwei Schlägen, Eröffnung und Barriere. |
| 4 · Besitzwege | Einmaliger Fund, neuer Tagesbestand, zwei gleichnamige Stücke, abgebrochener Kauf, Weiterverkauf und geschützte Abgabe sind eindeutig. | Je einen Fall dort ergänzen, wo er fachlich gehört. `tests/v4/r281_dungeon_lifecycle.test.js` für den Anker, `tests/v4/handel_stufe3.test.js` für Zeile und Zahlung, `tests/v4/quest_field.test.js` für Abgabe bei identischer Vergütung. |
| 5 · Anzeige und Aktivierung | Atelier, Belohnung, Angebot und reales Anlegen liefern dasselbe Nettoergebnis. Veraltete Bestätigung bucht nichts. Erst jetzt geprüfte Pools freischalten. | `tests/ui/stage_atelier.test.js` mit der Flutwacht-Probe und einer Tauglas-Kostenzeile. Ein kurzer lokaler Sichtweg im normalen und geteilten Desktopfenster. |

**Durchgehender Fall.** Flutwacht einmal bergen, bei 9/10 DEF-Bonus mit Kontakt ansehen, nach Bestätigung tatsächlich +1 erhalten, Kontakt lösen, speichern und laden, an einen Gefährten geben und zurücknehmen, verkaufen. Nach Revision des Verkaufs steht genau ein Schild beim vorherigen Besitzer und das alte Guthaben stimmt. Erneuter Besuch erzeugt kein zweites Exemplar. Die Einzelprüfungen dürfen denselben kleinen Ausgangszustand verwenden. Keine Kreuzprodukte aus Qualitäten, Gegnern, Rängen und Ansichten.

**Ausführung erst im Produktauftrag.** Aus `avereth-engine/` nach [docs/TESTS.md](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0d9f8acf704e925ebb512d81a40371b5e28e6461/avereth-engine/docs/TESTS.md) vorgehen. Beispiel für den betroffenen Ausschnitt während der Arbeit am Handel und an der Darstellung.

```sh
npm run test:quick -- --list tests/v4/handel_stufe3.test.js tests/ui/stage_atelier.test.js
npm run test:quick -- tests/v4/handel_stufe3.test.js tests/ui/stage_atelier.test.js
```

Nur den jeweils veränderten Ausschnitt ausführen. Neue Testdateien bei Bedarf genau einem Thema in `tests/suite.json` zuordnen. Kein pauschales Wachstum des Quick-Satzes. Zum endgültigen Gesamtstand einmal `npm run --silent test:release -- --json` ohne Vorlauf derselben Auswahl. Für diesen bereichsübergreifenden Produktpatch einmal `npm run smoke:st:check` und `npm run smoke:st:isolated` mit `campaign_current` im markierten isolierten Testbestand mit Mockprovider. Keine historischen Batchläufe, Live-Runner oder fremden Testchats. Keine kostenpflichtigen Modellaufrufe.

Im Abnahmebericht Commit, Version, geänderte Dateien, Auswahl, Ergebnis und Abweichungen aufführen. Nur exakt registrierte bekannte Fehler nach dem dann aktuellen Prüfvertrag einordnen. Neue Fehler, ausgelassene Pflichtfälle oder veraltete Zuordnungen klären. Der historische .308-Bericht ist kein Testnachweis für Ausrüstung. Diese Vorlage selbst ist reine Dokumentation.

## 8. Entscheidungsstand

**Keine neue Grundsatzentscheidung des Nutzers erforderlich.** Die ursprünglichen Entscheidungen bleiben gültig. Für die GPT-Gegenreview besonders wichtig sind der vorgeschlagene Superior-Anteil von 25 %, die zusätzlichen Fundwerte inklusive der zwei garantierten Anker, der neutrale Preisansatz und die Beschränkung der Element- und Krit-Spezialisierungen auf nachgewiesene Kampfaktionen. Alle vier sind abstimmbare Vorschläge. Der zusätzliche Dungeonfund verändert als einziger davon unmittelbar die Anzahl der Beutestücke. Falls sein Gegenwert zu hoch ist, auf den ersten geeigneten vorhandenen regulären Ausrüstungsfund je Ebene ausweichen und die Erreichbarkeit erneut belegen.

Offen für den Abgleich am Zielstand bleiben die dann maßgeblichen Angebots- und Zustimmungsregeln, der Stand von G1/G2, die konkreten erreichbaren Fundanker und die Ereignisform für Ressourcenbegrenzung ohne Heilung. Für jeden Punkt stehen oben ein Verantwortungsbereich und ein Abnahmekriterium. Eine positive Gegenreview allein erteilt keinen Produktauftrag.
