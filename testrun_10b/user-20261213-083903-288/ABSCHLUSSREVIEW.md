# User30 .288 – Abschlussreview (14.12.2026)

## Auftrag und Status
Persönlicher Architekturspieltest auf ausdrücklichen Nutzerwunsch beendet. Keine Produkt-/Standardfreigabe. Drei weitere kumulative Uploadphasen (1), (2), (3) nach dem ersten Export; letzter Abschnitt (3) ist technisch der vierte Snapshot. Dieser Abschlussreview ergänzt die vorhandenen Reviews [01](REVIEW.md), [02](snapshot_02/REVIEW.md) und [03](snapshot_03/REVIEW.md). Auf Nutzerwunsch keine neuen Chat-, Event- oder ST-Exportdateien auf main; Originalexport (3) wird Claude direkt beigefügt. Vorhandene Archive bleiben erhalten. Historische Manifest-/README-Pointer werden in diesem reinen Review-Commit nicht umgeschrieben; dieser Bericht dokumentiert den beendeten Status. Keine Produktimplementierung, keine neuen Modellaufrufe, kein eigener Fold/Live-Test. Referenz a4274641cf237beeb6bddd2138c766fb69489767 (.288), tatsächliche installierte SHA unbekannt, ST 1.19.1, GLM-5.3-Flash low, Seed 2666876678, Mage.

## Originaldaten und Gesamtergebnis
| Stand | Nachrichten | Eingaben | Turns | Records | Events | Requests |
|---|---|---:|---:|---:|---:|---:|
| Erstexport | M0–134 | 67 | 60 | 124 | 1191 | 130 |
| Upload (1) | M0–144 | 72 | 65 | 134 | 1259 | 145 |
| Upload (2) | M0–198 | 99 | 91 | 185 | 1742 | 208 |
| Upload (3), Ende | M0–264 | 132 | 121 | 248 | 2413 | 283 |
| Neu seit Upload (2) | M199–264 | 33 | 30 | 63 | 671 | 75 |

Lokale Originalauswertung: alle 248 Exportrecords stimmen mit den eingebetteten Chat-Events überein. Alte 134/185 Eventrecords und 145/199 Nachrichtentexte der Uploads (1)/(2) identisch im letzten Export. Die drei Logs enthalten 145/208/283 Requests und gleich viele Responses, alle finish_reason stop; kein Nachweis semantischen Erfolgs. Frühere erste 124 Records aus Review 01 als historische Angabe, nicht erneut separat aus Erstupload geladen. Keine Doppelzählung kumulativer Exporte oder Alternativswipes. Letztes Log normalisiert (UTF16→UTF8/LF, lokaler Username anonymisiert) SHA256 2f4b7da6f9dfe9c8fd1f3f82da744d90b70acaa9194dcde18af60211f97d5648, 108662 splitlines. Nicht auf Git hochgeladen.

Endstand Level 13, F / Novice, 815 Rest-XP nach letztem Banditenkampf, 742 Gold, 17 gewonnene Kämpfe, 32 besiegte Gegner, sieben abgeschlossene Quests (M27/53/101/131/161/185/239), ein weiterer Boar-Auftrag 4/2 READY ohne Abgabe. Day3 20:30, Engine weiterhin Hollowbrook/On the way to Guild. Gold seit M198: 558+52+60+20+45+7=742. F→E/Evolution auf L15, Proven-Aufstieg und E-Spiel nicht erreicht. Kein Nachweis aus diesem Run für Party/Helper, bezahlte Behandlung, verdeckten P04-Sprint oder vollständige P17-Namensvetterprobe. Stabile Kernmechanik bei vielen erfolgreichen Aktionen; keine pauschale Architekturabnahme.

## Nutzerfeedback letzter Abschnitt – Originalwortlaut und GPT-Kommentar
Quelle: Userfeedback Spielgefühl(20261214-001050).txt. Originaltext einschließlich Schreibfehlern, Absatzgrenzen erhalten; technische Bewertungen getrennt.

### 1. Nutzerfeedback

> Verkauf hat nun geklappt wurde abr fälschlicher weise als ich war bei ihm 2 mal in 2 tagen angenommen. weiß nicht iwe das beim NPC gespeichert wird. 

**GPT-Kommentar:** U30-11 Fortschreibung / U30-16: M199–202: erneute Preisabfrage beim selben Händler, offer.t200.11 firm über 52 Gold, 11 Stapel vollständig übertragen, PC 558→610 Gold, erneute erzählte Zahlung durch coin_already_received korrekt abgewehrt. M202 sagt die Händlerin fälschlich 'You've been here twice in two days with clean goods'; tatsächliche Verkaufsszene ist ein zusammenhängender Besuch an Tag 3. Keine neue Händler-ID. Ob die falsche Zeit-/Besuchserinnerung als persistentes NPC-Wissen gebucht wurde, ist gesondert an Memory/Facts und Folgeprompts zu prüfen; Prosa allein beweist das nicht. Positiv: Handel prinzipiell funktionsfähig, frühere Fehlpfade U30-11 bleiben trotzdem relevant.

### 2. Nutzerfeedback

> Die Sperre der goblins wurden anscheinend unter unterschiedlicher ID gespeichert deswegen sind die beim handeln alle einzeln zur Auswahl statt gestackt.

**GPT-Kommentar:** U30-17: M207/M208 fünf einzelne gleichnamige F-Rank Crude Goblins Spear mit unterschiedlichen objektbezogenen Loot-IDs, zusätzlich ein Knife und der bessere Boss-Speer. Separate IDs sind bei individueller Ausrüstung nicht automatisch falsch. Gleichnamigkeit beweist keine vollständige Profilgleichheit. UI darf mechanisch gleichartige Artikel zusammenfassen, intern konkrete IDs/Qualität/Stats/Verfügbarkeit erhalten. QoL, keine automatische Umstellung auf echte Inventarstapel.

### 3. Nutzerfeedback

> Beim Spear verkauf hat es alles erkannt aber ich hätte bide einzeln verkaufen müssen. ich habe mir beide als Freitext vorbereiten lassen und dann in einer message verkauft. also einmal alle crude teile und einmal den fine Spear. So hat es geklappt ist also okay nur eine kleine QoL sache das asl einen verkauf für 80 zu gestalten. 

**GPT-Kommentar:** U30-17 Fortsetzung: M208 zwei unabhängige firm-Angebote, offer.t208.12 20 Gold für fünf grobe Speere und ein Messer, offer.t208.13 60 Gold für den Boss-Speer; M209 zwei offer.accept im selben Freitext, korrekt +60 und +20, beide Angebote abgeschlossen, 610→690 Gold. Kein mechanischer Blocker dieses Verkaufs. Möglichkeit gemeinsamer Auswahl mehrerer gültiger Angebote und Gesamtsumme 80 als Bedienungsverbesserung, keine Pflicht, alle Händlerpreise zu einem neuen Angebot umzubuchen.

### 4. Nutzerfeedback

> auch Überlegung für die Ziele ob wir die Regionen als feste dinge machen und dann halt nur fest unterorte mit aufnehmen wie hütten farmen dörfer usw damit nicht jede spur bei einer Jagd immer als bekanntes ziel gezeigt wird sondern stattdessen halt die ober Region wie "Farmland westlich von der Stadt" oder so. weiß nicht wie genau das umsetzbar ist abetr so als Idee. 

**GPT-Kommentar:** U30-18: M220 up along the leat (Questanker), M228 open upland beyond the alders, M230 grey tor with wolf den above the mill ford, M234 wolf den als eigene interior-ID mit demselben Ford als Parent. Unterscheiden: tatsächlich wichtige Reiseziele/Questanker/benannte Höhlen vs. kurzfristige Jagdspur/Mikroszene. Die Nutzeridee fester größerer Regionen mit ausgewählten dauerhaften Unterorten ist eine Designrichtung, noch keine beschlossene Speicherarchitektur. Verbindung zu U30-02/04/13/14; späterer Orts-/HUD-Fachplan. Keine pauschale Löschung von Dungeonräumen, Questankern oder wirklich wichtigen Orten.

### 5. Nutzerfeedback

> ich treffe auch nur schwache Gegner. ich weiß nicht in wie weit wir das schon übernommen haben das auch random stärkere sachen kommen können. ich habe sogar versucht mit "stronger" auf die suche zu gehen. das macht leveln ausserhalb des Dungeons ein wenig schwieriger da man zu wenig dinge findet random. die jadg hat gerade 5 Messages gedauert um einen schwachen wolf zu finden.

**GPT-Kommentar:** U30-19: M221 ausdrückliche Suche nach etwas Stärkerem, Erfolg ohne Würfel; M222 Spuren eines schweren Ebers und sichtbare Hirschkuh, M223 besiegt Hirschkuh für 60 XP. M227/229/231 weitere Suche/Spuren, M233 betritt Höhle, M235 besiegt alten Wolf für 75 XP. Mehrere erfolgreiche Suchschritte liefern Hinweise statt unmittelbaren Kampfkontakts; die erzählte große Gefahr spiegelt sich nicht zwingend im mechanischen Profil. Das ist kein Beweis, dass stärkere freie Gegner grundsätzlich unmöglich sind. Gegenbeleg M248–251: vier höherstufige Boars, 1520 Kampf-XP. Prüfen: Welt-/Populationsbindung, generische SEARCH vs. HUNT, tatsächliche Level-/Gefahrenauswahl, Wiederholung von Spuren; etablierte Populationen nicht einfach an PC-Level hochskalieren. Nutzerwunsch mehr natürliche Auswahl und kürzere Routinejagd, nicht garantierter starker Gegner bei jedem Suchwort.

### 6. Nutzerfeedback

> Der dungeon cycle sollte beim auftrag dabei stehen wenn der jeden tag dort steht als dauer auftrag damit man es weiß als user

**GPT-Kommentar:** U30-20: M241/M242 Nutzer fragt nach Dungeonzyklus beim Boardlesen. Dauerangebot und tatsächlich verfügbarer Reset/Zyklus sind zu unterscheiden. Anzeige des verbindlichen Zyklus bzw. nächsten möglichen Runs aus Enginezustand erwünscht, nicht aus täglichem Boardrefresh einen täglichen Reset erfinden. UI/Quest-Information, zunächst Code/Canon der vorhandenen Dungeonzyklen prüfen.

### 7. Nutzerfeedback

> für die Erweiterung in der Zukunft dann die Bandbreiten Positionen der Gegner anhand der tatsächlichen Narration wenn es unterschiedliche sidn wie hie rbei den boars anstatt alle auf medium als standart. aber im Moment ausreichend bis zur freigabe

**GPT-Kommentar:** U30-21: M248 legt vier Boars an, Positionsereignisse zunächst SHORT, anschließend alle MEDIUM; HUD tatsächlich alle MEDIUM, obwohl die Prosa unterschiedliche Positionen schildert. M249–251 legaler Kampf, alle vier getötet. Positionen im aktiven Kampf geschützt (vier world_rule-Rejects M250). Nutzer akzeptiert vorerst Default; spätere differenzierte relative Geometrie im P03/Kampf-/HUD-Fachplan, keine Lockerung von Engine-Positionen.

### 8. Nutzerfeedback

> PULSE Unterbrechung der Banditen hat nur einen Banditen erzeugt und die toten boars sind immer noch als anwesend drinnen.

**GPT-Kommentar:** U30-22/23: M255 Reise zur Gilde, PULSE-Halt M256: sechs bewaffnete Zöllner werden erzählt, aber nur npc.refbridge_bandit_leader wird materialisiert. collective_person und group_unclear bei Gruppenref; M258 fünf einzelne person.new mit threat:true als ambient abgewiesen, obwohl tatsächlich bedrohliche Szene. M259 Kampf gegen nur den Anführer, 180 XP, 7 Gold, M260 weitere Personen weiterhin ambient-Rejects. Eigenständiger Personengruppen-/Relevanzpfad, nicht als identischer U30-05-Kreaturengruppenbug ausgeben. Vier tote Boars bleiben während der Reiseunterbrechung in present (M257), da M256 nur scene.moved.place ohne reset_present/at emittiert. Das ist direkt belegte Diskrepanz; Leichen am tatsächlichen Kampfplatz sind zulässig, nicht automatisch mitreisend.

### 9. Nutzerfeedback

> Also PULSE eindeutig macht was mit Anwesenheit da die boars und nun der tote Bandit immer noch beim gate der Stadt sind. Und dann war ich nicht mal am Stadttor sondern immer noch wo anders. über die ganze PULSE Interaktionen mit den anderen mechaniken müssen wir nochmal drüber schauen. normakl scheint das meiste zu funktionieren

**GPT-Kommentar:** U30-23 Fortsetzung: M261 autorisierte Reise (GO), PULSE geschlossen/kein Halt; M262 erzählt freie Überquerung, Weiterreise bis Stadtgate und Warden. Keine Ankunft scene.moved mit Ziel-ID, Zeit wird dennoch weitergebucht; npc.west_gate_warden tritt an der alten Szene ein. M263/T121 present_at_start: PC, vier tote Boars, toter Anführer, Gatewarden; scene_at weiterhin Hollowbrook Orchard; letzter HUD zeigt On the way und diese Entitäten. M264 Prosa springt ausdrücklich zurück ins Orchard und bestreitet Gate/Ankunft. Zielintent weiterhin Gilde, Boarquest 4/2 READY, nicht abgegeben. Priorität hoch: PULSE/Travel/Presence/Expected-Arrival zusammen prüfen, geschlossene Fenster als Gegenprobe; relevante menschliche Gegner materialisieren, normale Crowd-Guard bewahren. Keine Behauptung, alle PULSE-Wege seien defekt oder jede Tote müsse gelöscht werden. world.js am Referenzcommit: um 1397 place-only scene.moved für Reiseunterbrechung, 1816 collective_person, 1824 ambient, 2990 met_without_arrival. Warum M262 kein Zielort gebucht wird, muss anhand Roh-Extractor/GO-Coupling separat geklärt werden; kein Reproduktionstest durchgeführt.

## Gesamtgegenprüfung der bisherigen Befunde und Prioritäten
Die drei vorherigen Reviews wurden erneut gelesen und mit den nun verfügbaren kumulativen Daten und neuen Gegenbelegen abgeglichen. Nicht jeder einzelne frühere Rohmodellaufruf erneut vollständig auf Codeebene nachverfolgt; Claude soll die unabhängige Vollprüfung übernehmen. Keine automatische neue Produktbeauftragung.

| Befund | Abschließende Einordnung / Empfehlung |
|---|---|
| U30-01 Population/Alter | Neue vier Boars M248–251 zählen 4/2 und bringen 1520 XP; Gruppenerzeugung hier erfolgreich, aber narrativ zwei junge Tiere und mechanisch vier erwachsene anrechenbar. Alter/Anker/Population-Übernahme gezielt prüfen; frühere Nichtzählung 0/2 kein Anlass, Questguard abzuschaffen. |
| U30-02 deutsche HUD-Weglabels | Sprach-/IR-Darstellung, spätere HUD-Arbeit; kein nachgewiesener Reiseblock dadurch. |
| U30-03/15 Questwiederholung | Unterschiedliche Vertrags-IDs, tatsächliche Abgaben korrekt. Inhaltliche Monotonie und Schwierigkeitsverteilung spätere Welterweiterung, kein doppelter Payout. |
| U30-04 Reisezeiten | Bestehende Inkonsistenz Label/Prosa vs Zeit; vom neuen PULSE-Ankunftsfehler getrennt prüfen. |
| U30-05 Goblingruppe | M143–158: vorgebuchte Einzel-ID und count:4 kollidieren, nachträglich drei nicht präsente Überlebende, weitere Jagd erzeugt andere IDs; vier Kills und Auszahlung trotzdem korrekt. M180 Wölfe sowie M248 Boars belegen funktionierende andere Gruppenpfade. Nicht pauschal count aus beliebiger Einzel-ID multiplizieren. U30-22 menschliche Gegner separat. |
| U30-06 Anwesenheit | Müller bleibt bei lokalem Szenenwechsel, neue Reiseunterbrechung verschärft Problem; P19 mit PULSE-Lebenszyklus abgleichen, nicht jede Nichterwähnung als gone interpretieren. |
| U30-07/08/12 Garrick | Proven ist Mindestvoraussetzung E, keine bestätigte mechanische E-Zuweisung. Gleiche ID und vorhandene Erinnerung sprechen gegen Identitätsverlust. Namenslernen source/beleg sowie Regard-Ablehnung getrennt. Kein erzwungener Aufenthalt. |
| U30-09 Singular | Individuelle Pluralnamen auch zuletzt sichtbar; kleine Korrektur von Präsentation und ggf. Beutenamen, Population/Questidentität bewahren. |
| U30-10 Gegnerbuchstaben | Begegnungslokale Labels bei A neu beginnen als UX-Idee, langfristige Verdichtung TECH-02 weiterhin zurückgestellt. Keine Löschung historischer IDs/Events. |
| U30-11 Handel | 37 firm vom Modell, Engine unverified wegen if; alternative 39/42 verdrängen sich; Planner-/Prosaabweichung. Positiver Gegenbeleg 52 sowie 60+20 nach neuer Preisabfrage. Freier, robuster Handel bleibt vor Standardfreigabe wichtig, Schutz vor falschem Preis/Bestand/Doppelbuchung erhalten. |
| U30-13/14 my room / Reisebutton | QoL/Ortsidentität und Anzeige, Freitextreise funktioniert. Mit U30-18 abgleichen. |
| U30-16/17 Erinnerung, Warenanzeige | Falsche Besuchsprosa und getrennte IDs sind keine nachgewiesene allgemeine NPC-/Inventararchitektur-Störung. |
| U30-18/19/20/21 | Ortsgranularität, freie Jagd, Dungeonzyklus, relative Geometrie differenzieren: nur bestätigte konkrete Regelbrüche kurzfristig; größere Designänderungen später. |
| U30-22/23 PULSE-Banditen/Travel | Wichtigster neuer Block: nur ein statt sechs relevanter Gegner; alte tote Gegner mitgeschleppt, Ziel nicht erreicht, Warden am falschen Ort, danach Narration zurück. Getrennte Ursachen systematisch prüfen, keine komplette PULSE-Neuentwicklung voraussetzen. |

## Übergabe an unabhängige Claude-Runprüfung
Vor jeder Empfehlung tatsächlichen Produktcode am Referenzcommit, Raw-Planner/Narrator/Extractor, aktive Chat-Events und ST-Log zusammen prüfen. Besonders: PULSE-Halt→Kampf→Fortsetzung→Ankunft, relevante Personengruppe vs Ambient, einzelne Jagd-ID vs Gruppe, gemischtes Alter/Population, Handelsangebote/Gegengebote/Alternativen und korrekte Buchung, Quest-/XP-/Loot-Schutz. Positive Vergleichsfälle mit aufnehmen. Relevante frühere Regressionstests und Architekturentscheidungen berücksichtigen, Ursachen von Vermutungen und UI-Wünschen trennen. Alle drei Uploadphasen kumulativ, Originale (3) werden durch Nutzer bereitgestellt. Kein kostenpflichtiger Modellaufruf, keine Produktimplementierung. Claude soll selbstständig weitere Fehler finden und GPT-Befunde bestätigen, korrigieren oder verwerfen; abschließend kleine priorisierte Korrekturpakete, spätere Designpakete, offene Entscheidungen und Level15/E-Abnahmelücke vorschlagen. Nutzer entscheidet Umsetzung und Freigabe. 
