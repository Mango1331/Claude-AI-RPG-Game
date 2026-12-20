# Avereth · K1–K5 im gemeinsamen Spiel

**Testkandidat 4.3.0-c.6.6.327 · 20.12.2026 · F/E · zur unabhängigen Gegenprüfung und persönlichen Spielabnahme**

[Stand `792454652`][commit] auf `experiment/avereth-gd5-integration` · [vollständiger Vergleich zu GD5][diff] · [Erweiterung][engine] · [ZIP des gesamten Stands][zip] · [Fachplan-Gegenreview](GPT_FACHPLAN_GEGENREVIEW.md) · [Masterplan](README.md) · [Register](../../ideenregister/REGISTER.md#ent-530)

**Urteil.** Die gemeinsame Probe rechtfertigt den persönlichen Test. Der aussagekräftigste Fall ist der zweite Schuss am Wagen. Ein früher Sieg kann die Fracht retten. Mit wenig Ausdauer kann der Held den Wolf in Kontakt binden. Wer die Zeit für das Seil ausgibt, bekommt ein sicheres Fenster für die Flucht der Botin. Wer die letzte Dosis opfert, kann trotzdem einen anderen vereinbarten Auftrag erfüllen. Der Wert dieser Züge hängt auch davon ab, was nach dem Kampf noch gelingen soll.

Der Auftrag übernimmt die Empfehlungen A–L und FP-01–07 als Arbeitsrichtung. Grundlage ist der korrigierte GD5-Stand [`418d98af`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7). Die früheren Laborzahlen gehören zur [Prüfbasis](PRUEFBASIS.md). Der Kandidat enthält neue Produktpfade, keine Übernahme des Simulators. Die reguläre Linie A0 bleibt auf [`0f4fcb4c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). Kein Merge, keine Installation im persönlichen Profil und keine bezahlten Modellaufrufe.

## Selbst spielen

1. [ZIP][zip] entpacken. Den vollständigen Unterordner `avereth-engine` samt Medien als eigenen Erweiterungsordner unter `SillyTavern/data/<user>/extensions/avereth-engine/` in einer getrennten Testinstallation einsetzen. Bei manuellem Update den alten Ordner getrennt sichern. `manifest.json` muss direkt im Erweiterungsordner liegen. Die Repository-URL allein installiert diesen Unterordner nicht. [ST-Anleitung][install] und V4-Karte, Preset und Lorebook des Projekts verwenden. ST neu laden und `#audit` auf .327 prüfen. Für die Abnahme einen neuen Chat beginnen.
2. In Alderwatch einen normalen Auftrag spielen. Ab Stufe 5 auf einem erneuerten Novice-Brett nach **Medicine at Bell Vale** schauen. Jeweils ein Alternativauftrag kann erscheinen. Andere Aufträge dürfen den Ort belegen. Es gibt keine Garantie für das erste Brett. Wer ohne Auftrag spielt, kann denselben Ort über den Atlas aufsuchen.
3. In Bell Vale den zerrissenen Kräuterbeutel untersuchen und der Fährte folgen. Die Sichtung allein beginnt keinen Kampf. Für Hilfe vor dem ersten Angriff unter **Invites & help** den Vorschlag mit Fluchtziel auswählen. Während des Kampfes kostet die Anfrage den eigenen Zug. Kampfunterstützung allein vereinbart keine Reise.
4. Vor dem Schuss den Entwurf aufklappen. Ein Treffer über die Kante kann eine Dosis kosten. Am verwundeten Wolf die angekündigte Folge lesen. Beim Seil gilt die Sicherung für diesen Zugriff, spätere querende Treffer bleiben riskant. Restbestand nach Ende der Gefahr ausdrücklich aufnehmen und an der ausstellenden Gilde einer anwesenden zuständigen Person übergeben. Die Bezahlung erfolgt bei gesonderter Auftragsabgabe.
5. Als zweite Probe am selben Ort anders eröffnen, eine Bitte ablehnen, fliehen oder warten. In einer weiteren Jagd auf Stiche ober- und unterhalb halber Schwarm-HP achten. Für den Langzeittest mit geeigneten erlernten Einzeltechniken Waffe und Zauber abwechseln. `#skills link` zeigt die Verbindungen, `#skills link off` deaktiviert die Auswahl. Ein normales Spiel braucht keine Verbindung.

## Was aus den fünf Plänen wurde

| Paket und Wahl | Gebuchte Regel und Grenze | Wesentlicher Nachweis |
|---|---|---|
| [K1](K1_GRUNDLAGEN.md) · A1 | Gegner prüfen im Hinterhalt zuerst ihre aktuelle Reichweite. Ein in Reichweite stehender Schamane verschwendet keinen Schritt. Eine notwendige Annäherung bleibt möglich. Die bestehende KI behält ihre Prioritäten. | `k_opening`, `k1_projection` |
| B1v, C1+ | Tatsächliche Leistung je Person, Richtung und Gefahrenursprung. Aktiver Schutz und erhebliche direkte Rüstungsminderung können zählen. Dieselbe Gruppe bleibt dieselbe Gefahr, auch wenn sie in mehrere Kämpfe zerfällt. | `k1_direction` und Schattenvergleich |
| [K2](K2_GELAENDE.md) · D1 | Stein am Ortsprofil `vale-09b` und Wagen in Bell Vale als Lücke zwischen zwei Positionen. Beidseitige Teildeckung auf der vorhandenen Linie. Bewegung quert frei. Ein wirklicher abgefangener Treffer verbraucht eine Dosis, auch der eigene. | `k2_field` mit Schuss, Salve, Flächenwirkung, Umgehung, Rückkehr und letzter Einheit |
| E2 vor E1 | Weltobjekt mit stabiler Herkunft, Halter und Bestand. Eine versiegelte Sendung. Freie Übergabe ohne Honorar. Zwei Aushangvarianten bieten Lieferung oder Jagderfolg bzw. Lieferung oder rechtzeitige Rettung. Jede volle Alternative bezahlt gleich. Der zuerst belegte Weg steht in der einmaligen Quittung. | `k_field_jobs`, `k_last_dose`, `k4_rescue` |
| [K3](K3_GEGNER.md) · F1 | Inkfoot springt aus SHORT stärker nach, Pitchbacks schwerer Hieb geht ab SHORT ins Leere. Split Tusk behält seine Duellregel. Chime greift oberhalb halber HP mit zwei Stichen an, darunter und auf der Grenze mit einem. Sichtung und beobachtetes Verhalten sind im Bestiarium getrennt. | `k3_patterns`, `k_after_dose` |
| G1 | Thornjaw hat bei geeigneter Verwundung **einen** angekündigten Zugriff. In Kontakt beißt er, mit Abstand raubt er die noch erreichbare Ladung und heilt begrenzt. Das Seil ist eine gebundene Hauptaktion am Objekt. Kein allgemeiner Bossknopf. Wieder weggeheilte Schadenspunkte erhöhen die persönliche Schadensleistung nicht erneut. | `k3_raid`, `k_stage_browser` |
| [K4](K4_RETTUNG.md) · H1 | Guard und Arcane Ward wirken auf sich selbst oder sichtbare aktive Helfer und Partner in ENGAGED/SHORT ohne volle Deckung. Ausbruch in eigener Initiative, bei sicher beendetem Konflikt regulärer Aufbruch. Eigene Route und Ziel, eine gemeinsame Weltuhr. | `k4_protection`, `k4_rescue`, `k_last_dose` |
| I1 mit enger I3-Korrektur | Normale Gruppen-XP bleiben. Besiegt eine freiwillige Hilfskraft einen Gegner allein ohne tatsächliches Mitwirken des Helden oder der Gruppe an dieser Gefahr, entfällt dessen Kampf-XP-Anteil. Wirksamer Schutz zählt. Kein Mindestschaden, keine automatische Beute- oder Vertragsbeteiligung des Helfers. | Drei frische Ratten, dreimal dieselbe hochstufige Helferin. Vorher 3 × 60 XP ohne PC-Zug, danach 0. Wirksame Ward und andere Gegner als Kontrollen. |
| [K5](K5_ENTWICKLUNG.md) · J1 | Ein validiertes Angriffsbudget für reguläre und geschützte Entwicklung, höhere Kosten für Guarded. Prüfung mit echter Beherrschung und passiven Rabatten. Keine zweite Annahme aus derselben Wahl. | `k5_styles`, [Paarversuche][links] |
| K1 als freiwilliger Versuch | Drei passende Kämpfe mit unterschiedlichen Gefahren und Treffern zweier gelernter Techniken. Ein aktiv gewähltes Paar. Folge gegen dasselbe Ziel im nächsten eigenen Zug, regulärer Angriff, bezahlter Durchschlag oder bezahlte Barriere. Zusätze verbrauchen die Nebenaktion, kein Kettenfenster. | `k5_links`, `k1_projection` |
| L1 plus situative Belastung | Ausrüstung, Anprobe, Werkstatt und Heldenansicht zeigen Kosten. Sprint weiterhin 0/2/5 STA, schwer ab STR 15 noch 3. Ein zusätzlicher Einfluss auf das Schleichen ist räumlich und nach Beobachtern eingegrenzt. | `k5_armor`, [Kalibrierung][armor] |

Die Bezeichnungen K1 und K5 in der ersten Spalte stehen für Fachpläne. Der Versuch K1 in der Entscheidungsreihe A–L bezeichnet ausschließlich die Verknüpfungsvariante. Die Kürzel der Tests verweisen auf [V4-Tests][v4tests] und die [Browserprüfung][browser].

## Gegenreview und technische Entscheidungen

### FP-01 und FP-02 · Was eine Richtung tatsächlich belegt

Die beiden früheren Abkürzungen waren das Tragen schwerer Rüstung und die allgemeine Nutzung eines Defense-Skills in einem ausreichend schweren Kampf. Beide konnten einen leichten Treffer aufwerten, wenn irgendwo ein schwerer Gegner beteiligt war. Im Kandidaten liefert der reale Treffer die Quelle. Bei einer Abwehr zählt die Stufe des tatsächlichen Angreifers. Nur bei offensiven F-Fertigkeiten eines F-Helden gilt weiterhin der größere zulässige Stufenabstand. Der Klassennachweis wird getrennt von tatsächlichem Üben, Fertigkeits-PP und Kampferfahrung gebucht. Ein späterer Waffenwechsel schreibt die vorherige Leistung nicht um.

Die unveränderliche Herkunft einer Gruppe beginnt mit dem ersten erzeugten Mitglied. Ein einzelnes Wesen behält seine ID. Beim Dungeon gehören Ort, Ebene, Slot und Generation zusammen. Eine Maske je Geber und Ursprung hält die bereits belegten Richtungen über das Ende des Kampfprotokolls hinaus fest. Zwei eigenständig entstandene Gruppen können im selben Kampf je einen Beleg derselben Richtung liefern. Wiederbegegnung, Aufteilung und Gruppenwechsel starten keine neue Serie. Bei alter mehrdeutiger Gruppenzugehörigkeit gibt es keinen erfundenen neuen Herkunftsbeleg. Alte gebuchte Entscheidungen werden nicht rückwirkend ersetzt. Die Zahl gespeicherter Ursprungsschlüssel wächst mit der Zahl tatsächlich qualifizierter Gefahren. Für große Feldschlachten ist das Volumen nochmals zu messen.

**Schattenvergleich.** Je 48 Saatpaare in sechs Spielweisen und drei Rüstungskategorien, Stufe 14 gegen Keiler und Wolf der Stufen 12–14. Jeder der 1.728 Kämpfe läuft einmal. Vier unabhängige Auswertungen von jeweils 864 möglichen E-Wahlen. Für Vergleichbarkeit starten die Duelle mit vollem Vorrat, die Schwellen-XP sind kontrolliert, der gemischte Warrior verfügt über den Testzauber. Erfasst wurde das wirkliche, beschränkte Angebot.

| Wertung | E-Angebote mit Defense | Schluss |
|---|---:|---|
| GD5 | 316 | Beide alten Zugänge verzerren die Zuordnung. |
| B1, jede direkte Minderung | 660 | Verworfen. Selbst kleine Abzüge besetzen einen Platz und verdrängen in der Hybridprobe Offense. |
| B2, nur aktiver Schutz | 144 | Saubere Untergrenze. Bedeutende Ausrüstungseffekte gehen verloren. |
| **B1v, aktiv oder erheblich** | **149** | Alle 144 Fälle mit Guard und fünf weitere mit gewichtiger Rüstungsleistung. 123 Angebote enthalten im gemischten Profil Hybrid und Offense zusammen. |

B1v bewertet direkte Rüstungsminderung am Drohschaden bis zur gemeinsamen Grenze aus HP und Barrieren. Der Effekt muss mindestens die aktuelle Teildeckungsquote erreichen oder den tödlichen Treffer unter diese Grenze drücken. Geprüft sind auch Wunschrichtung, wirklicher Fremdschutz und ein schwacher Angreifer neben einem starken. Das ist eine Auswahlregel für den Pilot. Sie bestimmt keine universelle Zielquote. Siehe [Schattenprogramm][shadow] und [Herkunft][danger].

### FP-03 · Was Guard und Ward jeweils geleistet haben

Ein einziger Schadenswurf wird mit denselben Multiplikatoren, Durchdringung, Wunden, Verteidigungsuntergrenze und Schlussrundung ausgewertet. Für die Zurechnung werden Zwischenergebnisse geführt. `statSaved` ist die Minderung des Drucks auf HP **und** Barrieren. `absorbed` ist die tatsächlich verbrauchte Barriere. `hpSaved` ist der an der verbleibenden Lebensenergie begrenzte Beitrag dieser Absorption. Bei 5 HP, 8 Barriere und einem Treffer von 13, den Guard auf 8 drückt, sind das 5 Druckminderung, 8 Absorption und 5 bewahrte HP durch die Barriere. Daraus werden keine 10 geretteten HP.

Quelle, Empfänger, Wirkungsinstanz, Revision, Angriff und Stoßindex gehen mit. Ein tatsächlich lebend gesicherter Helfer oder sein belegter Ausbruch kann nach Kampfschluss Fremdschutz belegen. Eigene Niederlage, bloß gewirkte Ward, bloße Ankunft oder wiederholte Gutschrift genügen nicht. Gleiche Stärke und Laufzeit kosten keinen zweiten Einsatz. Längere Restdauer kann die bewusste Ersetzung auch bei geringerer Stärke rechtfertigen. Die neue Wirkung ersetzt das ganze Paket einschließlich Geber und Ablauf. Die Anschlussbarriere teilt die Ward-Familie. Ein Altwert kann nicht mit dem neuen Geber weiterlaufen. Siehe [Trefferrechnung][pressure].

### FP-04 · Erreichbarkeit, Sicht und Weltbesitz

Die Engine entscheidet, welche Angriffsantwort gilt. Sicht aus Spielersicht bestimmt die Veröffentlichung. Allein das Verschwinden aus dem HUD nimmt einem weiterhin handlungsfähigen Gegner seinen Zug nicht. Bei vernichtetem Ziel, gesperrtem Zugriff oder verlorener eigener Handlungsberechtigung erfolgt kein heimlicher Zielwechsel. Bei einem verdeckten Treffer bleibt der Schaden in der Rückmeldung sichtbar, die Identität bleibt verborgen.

Stein und Wagen greifen in die bestehende Reichweiten- und Schadensrechnung ein. Teildeckung wird nicht verdoppelt. Ohne beschlossene Wirkung gibt es keinen Verbrauch. Identität, Bestand und Übergabe bleiben in der Welt erhalten. Die lokale Fortsetzung der Positionen endet bei Ortswechsel, Rast oder längerer Unterbrechung, spätestens nach 30 Minuten. Fährte, Inventareintrag und Ortsprofil verweisen auf dasselbe Geschehen. Der Auftrag erschafft kein Ersatzexemplar. Die Annahme wird nach Beginn des Vorfalls abgelehnt. Verkauf, Werkstatt, Einsatz als Werkzeug, Aufteilung und zweckfremde Übergabe schützen den Gegenstand. Bei mehreren berechtigten Schalterkräften ist eine eindeutige Person zu wählen. Ein bloßer Name oder eine unsichtbare, abwesende Person reicht nicht.

**Gezielte Gegenprobe für G1.** 32 Saaten 64200–64231, Bogen-Rogue Stufe 7 nach Schuss und Zurückweichen. Alle Antworten gewinnen den Kampf. Für die Wahl entscheidend sind Fracht, Gefahr, Zeit und Ressourcen. [Versuchsaufbau][k3]

| Antwort | Fracht erhalten | Eigene Züge nach Eröffnung | STA gesamt |
|---|---:|---:|---:|
| Power Shot sofort | 31/32 | 33 | 384 |
| Seil, dann Power Shot | 32/32 | 65 | 384 |
| Kontakt und normaler Schuss | 32/32 | 64 | 0 |
| Seil, dann normaler Schuss | 32/32 | 96 | 0 |

Wer aus Abstand normal weiterschoss oder den Griff bewusst zuließ, verlor in beiden Reihen die gesamte Restfracht. Das Seil vor dem Kraftschuss verhinderte in 31 Fällen jeden Nahkampftreffer. Kontakt spart STA, kostet aber unter Druck Gesundheit. Kein Grund für eine Pflichtreaktion. Auch beim anderen Paar ist der Rückschritt nicht universell. Der Schritt lässt den schweren Bärenhieb ganz verfehlen und eröffnet dem Jäger aus SHORT den verstärkten Sprung. Der Schwarm nimmt seine Dichte beim Angriff, bewegt sich einmal und bricht bei tödlichem erstem Stich ab.

### FP-05 · Die Botin reist unabhängig auf der gemeinsamen Uhr

Die persönliche Zusage ist separat vom Helferstatus. Das ortsgebundene Angebot der verwundeten Botin hat ein festes Ziel. Bei anderen Personen kann die normale Entscheidung über Hilfe auch nur den Kampf betreffen. Unterstützer haben weiterhin eigene Initiative, Zustimmung und Rückzug. Die Engine verwendet eine belegte Route über bekannte Orte und erlaubte Abschnitte. Sie rechnet den Abgang ab dem tatsächlichen Ausbruch, auch wenn der Held weitere Runden kämpft. Die einzige Weltuhr wird beim Abrechnen vorgerückt. Fällige Wegpunkte laufen in Zeitfolge bis zur erreichten Minute. Gefahr oder ein geschlossener Zugang können die Reise am letzten sicheren Ort stoppen. Dazu gibt es keine zusätzlichen PULSE-Würfe.

Im Pilotvertrag zählt rechtzeitige **Ankunft an der Halle**, bei einer vereinbarten persönlichen Übergabe zusätzlich der belegte Empfänger. Eine im Kampf entkommene Person, ein PC-Besuch oder eine gegebene Zusage reichen jeweils allein nicht. Der Schalter rechnet separat ab. Geprüft sind Gleichheit mit der Frist, eine Minute davor und danach, Widerruf, Tod, Sperre, Wahl des Empfängers, unterbrochene Rast und Ankunft in der Abrechnungsminute eines weiteren Kampfes. Kein zweiter Reisekalender, keine simulierte Fernschlacht. Die Modellierung deckt bekannte, durch das bestehende Wegmodell bewertbare Verbindungen ab. Mehrstufiges Ferngeleit und Umplanung nach einem Abbruch bleiben offen. [Reise und Ereignisse][rescue]

### FP-06 · Eine erarbeitete Technik darf sich entwickeln

Ein Guarded-Nachfolger übernimmt genau den geprüften Rangangriff und ergänzt +2 DEF bis zum nächsten eigenen Zug. Der Preis wird im zulässigen Band mit dem tatsächlichen P5-Rabatt gesucht. Gibt es keine teurere gültige Alternative oder ist diese bereits belegt, bleibt die normale Entwicklung mit sichtbarer Begründung erhalten. Ein Anspruch kann nur einmal angenommen werden.

Ein kompatibles Paar braucht einschlägige, erlernte und bezahlte Einzeltechniken, passende Waffen, Reichweiten, Munition und Vorräte. Die Kombination ist eine Wahl auf der Handlungsebene. Die Klassenwahl bleibt eigenständig. Das Ziel muss beim Anschluss noch gültig sein. Paar, Ziel, eigenes Folgefenster und Revisionskette werden geprüft. Weder ein neuer Name noch eine kopierte Kennung genügen. Bei kompatibler angenommener Entwicklung kann der erworbene Nachweis über die Herkunft weitergelten. Eine aktive Auswahl wird überprüft und gegebenenfalls neu gewählt. Ein inkompatibler Wechsel gewährt keine freie neue Kombination. Der freiwillige Verzicht auf den Zusatz erhält die gewöhnliche Handlung mit ihrem Preis.

- F bzw. gemischter Rang kostet 2 Punkte aus der ersten Ressource für 15 % zusätzlichen Schaden bis 6 oder 6 Schutz. Zwei E-Techniken kosten 3 für höchstens 10. Der Folgeschlag bleibt selbst zu bezahlen. Ermäßigungen erhöhen die Stärke nicht. Abfolge und Verfügbarkeit fließen in Vorschau und tatsächliche Verbuchung ein.
- 256 J1-Kämpfe mit Stufe-18-Rogue. 7 gegen 9 STA erlauben bei 24 STA drei gegen zwei bezahlte Einsätze. Saat 9304 gewinnt nur die günstige Wahl, 9306 nur die geschützte. Gegen zwei Schamanen bei vollem Vorrat gewinnen beide 16/16 mit denselben Rest-HP, für 441 gegenüber 567 STA in Summe.
- 1.504 Vergleichsläufe für die Paarung. Iron gegen Skelett und Schamanen mit Waffe zuerst gewinnt mit Durchschlag 16/16, ohne Zusatz 14/16. Die bevorzugte Magielinie erreicht ebenfalls 16/16. Im verwundeten Fall 12509 siegt nur die Schutzantwort. Bei 24 MP kann ein gekaufter Schutz wiederum den zweiten 12-MP-Zauber verhindern. Für den Bogen kann ein Rückschritt mehr HP erhalten. Das sind gezielte Entscheidungsschwellen mit teilweise identischen Kontrollarmen. [Versuch und CSV][links]

### FP-07 · Der Preis schwerer Ausrüstung

Die höhere Sprintgebühr allein hätte in den untersuchten kurzen Jagden wenig geändert. Verglichen wurden dieselben Begegnungen mit unverändertem Schleichen, einem mäßigen Abzug und dem gewählten Abzug. Neun Situationen × drei Rüstungen × drei Regeln × 20 geschichtete Erstwürfe ergeben 1.620 kurze Proben. Gleiche Qualität, gemeinsames Budget je Vergleich. Nur beim erklärten Schleichen mit tatsächlich sichtbarer beobachtender Kreatur bis MEDIUM sinkt der **AGI-Beitrag** um 0/10/35 %, bei schwerer Rüstung ab STR 15 um 20 %. Keine zusätzliche Probe. Kein weiterer Reise-, Rast-, Initiative- oder Verteidigungsmalus.

Beim Boss erreicht die E-Rogue 90,57/89,63/86,19 % Schleichchance. Saat 9256 würfelt 88. Leicht und mittel gelingt der Hinterhalt, schwer scheitert er. Dieselbe Saat liefert bei den drei Wölfen einen Grund für schwere Rüstung. Dort überlebt der verwundete Vergleichscharakter in 17/17/20 von je 20 Fällen. Beim Schamanenboss sind es 19/19/18. Der Befund ist eine gezielte Kalibrierung ohne unabhängigen Bestätigungssatz. Der mittlere Stil bleibt besonders zu beobachten. [Messwerte und Grenzen][armor]

## Die letzte Dosis · der gemeinsame Hosttest

[Ausgangsfigur und Eingaben][start] · [Entscheidungen S1–S4][dose] · [eine Jagd später][chime] · [freier Weg ohne Mitgliedschaft][free]

Die vom Plan vorgesehene Entscheidung am Wagen funktioniert schon innerhalb derselben Begegnung. Die Botin ist deshalb am Ort des Raubs. Für den Schwarm folgt eine echte zweite Jagd nach der Rückkehr. So entscheidet der Spieler am Wagen gleichzeitig über den Preis des nächsten Angriffs und die Flucht. Die Botin wird weder zur zweiten Gefahr versetzt noch als Pflichtbegleiterin mitgenommen.

**Aufbau.** Die Probe verwendet den V4-Chat, `prepareGenerationAsync`, HUD-Validierung, protokollierte Freitextpläne und lokale Antworten. Ausgangspunkt ist je Klasse eine erzeugte Figur mit 2.100 XP und 30 regulär zugewiesenen Punkten auf Stufe 7. Diese Vorgeschichte ist eine Testvorgabe. Auf der Anfahrt und für festgelegte Verzweigungen bleiben zufällige PULSE-Störungen aus. Unterbrechungen haben eigene Gegenfälle. Nach Aufbruch werden keine Fähigkeiten, Gegenstände, Siege oder Wahlen eingesetzt. Die Zweige entstehen aus serialisierten Chats. Aktionen werden mit der Revision ihres jeweiligen Zweigs ausgewertet.

Der Gildenweg beginnt in Alderwatch mit 20 Gold Gebühr, Startjagd auf die Cider Vole und drei tatsächlichen Rasten zu je 1.440 Minuten. Am vierten Tag steht **Medicine at Bell Vale** am erneuerten Brett. So erhält der Ort seinen Auftrag aus der bestehenden Belegung. Das ist eine reproduzierbare Terminwahl im Test und keine empfohlene Wartezeit. Die Fährte wird am Ziel zweimal untersucht. Erst die zweite Suche enthüllt Thornjaw und die drei verbliebenen Dosen.

| Stand und Entscheidung | Tatsächlicher Verlauf und Gegenprobe |
|---|---|
| S1 · Rogue, Seed 21, vor der Eröffnung | Twin Shot kostet zwei Pfeile. Vom Ufer passieren beide Treffer den Wagen, der Bestand fällt von 3 auf 2 auf 1. Nach Annäherung treffen dieselben zwei Schüsse ohne Frachtverlust. Der Kampf beginnt erst mit der eigenen Handlung. |
| S2 · Ise Vale sagt persönlich zu | `#party help <Person> -> loc.alderwatch.guild_hall` bzw. die Hilfsanfrage über die Oberfläche. Kein Partybeitritt. Ohne Umweg erreicht Ise die Halle nach 35 Minuten Wegzeit bei Weltminute 5037 vor der Frist 5038. Zehn Minuten Warten, Regeneration, Swipe und Änderung zu zehn Minuten Rast belasten nur die verbleibende Zeitlinie. Die späte Ankunft reicht nicht. Die geborgene Sendung erfüllt noch den Lieferweg. |
| S3 · der angekündigte Griff | Weiter zurückweichen kostet die letzte Dosis und gibt Thornjaw 12 HP zurück. Beim Laden derselben Lage und Sichern des Seils bricht Ise in ihrer Initiative aus. Sie reist bereits, während der Held noch kämpft. Nach dem Sieg liegt eine Dosis zur bewussten Bergung bereit. |
| S3 · lieber selbst fliehen | Der erste Versuch misslingt, der zweite gelingt. Bei Zusage ist Ise bereits unterwegs. Keine Kampf-XP oder vorzeitige Richtungswertung. Nach 15 Minuten Spurensuche erscheint derselbe verletzte Wolf mit 52/89 HP, derselben Herkunft, verbrauchtem Griff und derselben letzten Dosis. Bewusstes Zurücklassen ist möglich. Ohne Zusage und ohne Fracht bleibt der Auftrag offen. |
| S4 · in der Halle vor dem zweiten Vollweg | Erst übergeben, dann abrechnen oder nach belegter Rettung erst abrechnen und dann übergeben. Im ersten Fall sind beide Wege auf der Quittung erkennbar, gewählt bleibt die frühere Rettung. Genau eine Übergabe und einmal 135 Gold sowie 1.050 Auftrags-XP. Wiederholung über HUD oder Freitext bringt keine zweite Auszahlung. |
| Andere Ausschreibung · Warrior, Seed 3 | Verabredeter Jagderfolg reicht ohne Bergung. Guard auf Ise kostet STA, sie entkommt aber vor dem Treffer. Dafür entsteht kein Abwehrbeleg. Guard auf sich selbst mindert tatsächlich Schaden und erzeugt einen Beleg. Die abweichende Wahl ändert das Ergebnis trotz identischen Sieges. |
| Mage ohne Annahme | Arcane Ward kostet MP und fängt nachweislich einen Treffer ab. Der freiwillige Transport löst weder Vertrag noch Vergütung aus. Ein weiterer Mage auf Stufe 9 mit Seed 7 reist ganz ohne Gildenmitgliedschaft über den Atlas an. Flame Lance besiegt Thornjaw mit einer verlorenen Dosis. Derselbe Gegenstand mit zwei Dosen gelangt in den Beutel und zur Gilde. Handel und Werkstatt bleiben ausgeschlossen. Die beiden Transfers sind in Freitext und Bedienpfad identisch. |

**Was aus der Bezahlung wird.** Der Warrior erhält bei Seed 21 alle drei Dosen und rechnet die Lieferung ab. Am echten Händler kostet das feine Schwert 140 der jetzt 195 Gold. Nach Atlasreise nach Ferryman’s Blue und 240 Minuten Rast steigen die HP von 140 auf 175. Zwei Spuren führen zu Chime. Vom selben Stand auf Stufe 9, mit demselben Schild, denselben Anfangswürfen und bereits gekauftem Schwert werden Ausrüstung und Annahme der bei Thornjaw verdienten Einsicht **Heart of the Hunt** getrennt variiert.

| Hand und Entscheidung | Heavy Slash | Gegenstiche pro Aktivierung | HP / STA danach |
|---|---:|---|---:|
| Startschwert, Wahl offen | 4 | 2, 2, 1, 1 | 57 / 72 |
| Startschwert, angenommen | 4 | 2, 2, 1, 1 | 63 / 75 |
| Feines Schwert, Wahl offen | 3 | 2, 2, 1 | 76 / 79 |
| Feines Schwert, angenommen | 3 | 2, 2, 1 | 82 / 82 |

Das Schwert spart hier einen Angriff und einen Gegenstich. Das Passiv bringt in beiden Verläufen 6 HP und 3 STA. Alle vier enden mit Stufe 10, 445 XP, 36 PP für Heavy Slash und 55 Gold. Das Bestiarium beschreibt den beobachteten Schwarm. Der Sieg wurde im selben Chat aus dem ersten Erlös und einer offenen Entscheidung vorbereitet. Ob 140 Gold dafür gut angelegt sind, hängt von den nächsten Vorhaben ab.

**Grenze des Szenarios.** Diese Reise erreicht weder die E-Wahl noch eine vollständige Hybridlaufbahn. Die echte Auswahl aus dem Klassensystem und die Verknüpfung einschließlich ihrer Fortsetzung im Host haben eigene Prüfungen mit passenden Ausgangslagen. Es gibt keinen behaupteten unberatenen menschlichen Erstlauf, keine gemessene Spaßwertung und keine Trefferquote natürlicher Modellantworten.

## Anschlussaudit nach der Zusammenführung

| Verbindung | Befund und Korrektur im Kandidaten |
|---|---|
| Initiative, Deckung, Abwehr | Die Stiche eines Schwarms konnten denselben Index erreichen. Jetzt bleibt jede Wirkung vom Angriff bis zur Abwehr und Ladung unterscheidbar. Fällt das Ziel früh, folgt kein zweiter Stich. |
| Sicht, Vorschau, Darstellung | Eine entfernte interne Angreiferreferenz ließ die öffentliche Heilungsprognose ungültig werden. Die Vorhersage nutzt den sichtbaren gebundenen Wert. Mit zwei Dosen stehen höchstens 24 HP an, mit einer 12, jeweils durch die fehlenden HP begrenzt. Nach Seilwahl verschwindet auch die falsche Bisswarnung. Der Entwurf bleibt ohne Kosten, neue IDs, Nachricht oder Zufallswurf. |
| Gezielte Abwehr und Lernen | Eine verknüpfte Barriere konnte neben einer Ward bestehen. Beide prüfen jetzt gemeinsam Erneuerung, Geber, Rest und Preis. Der technische Stapelfall war reproduzierbar, eine Ausnutzung in der normalen Oberfläche ist nicht belegt. Bei mehreren Gegnern überspringt der Paarbeleg bereits verdiente Ursprünge und prüft die nächste tatsächlich neue Gefahr. |
| Zeit, PULSE und Empfang | Ankünfte konnten zwischen Zielprüfung und Kampfzeitbuchung oder in einer abgeschnittenen Pause fehlen. Nun laufen sie bis zur jeweils bezahlten Minute, auch während eines weiteren Kampfes. Die reine Reiseabfrage wurde aus einem zyklischen Modulimport gelöst. |
| Wahl des Gegenübers | Die Gildenhalle kann zwei berechtigte Personen haben. Aufnehmen, Übergabe, Empfang und Vertrag prüfen denselben physischen Gegenstand, dieselbe Ortsdefinition und den bestätigten Empfänger. Weder ein abwesender Kontakt noch die erste beliebige Person kann die Übergabe auslösen. |
| HUD, Text und Erzählung | Das erreichbare Seil steht im geteilten Fenster vorn. Die Bühne zeigt Empfänger, drohenden Verlust und gebuchte Wirkung. Vier eindeutige deutsche oder englische Seilbefehle brauchen keinen Planner. Eine Kombination mit Bewegung verwendet einen einzigen regulären Plan. Zitat, Zweifel, Verneinung und Widerspruch dürfen auch bei einem falschen Plan keinen Teilzug kaufen. Verdeckter Schaden bleibt sichtbar, der Urheber anonym. |
| Fortschritt, Wiederkehr und Geld | Geheilte Wolf-HP, abgetrennte Gegner, zweiter Vertragsweg und erneute Abgabe erzeugen keine zweite Belohnung derselben Leistung. Die drei Alleinsiege der Hilfskraft begründen die enge I3-Ausnahme. Geeigneter Schutz bleibt eine echte Beteiligung. |
| Laufzeit und Speichern | Vorschaurechnung auf der gewählten Handlung und den betroffenen Zielen. Keine Auswertung eines ganzen Entscheidungsbaums. Verläufe prüfen gleiche Aktionsentwürfe nach Laden, Refold, Änderungen und die Trennung von Zweigen. Die früheren V4-Regeln zur Trennung von Kampagnen bleiben bestehen. Die Vollsuite ist kein Langzeitprofil für große Saves. |

**Verträge.** Der Planner `plan-c2.2-field` kann die aktuell erlaubte Sicherung und Helferziele benennen. Der verbindliche Befehl passiert die normale Legalitätsprüfung. Der Narrator erhält sichtbare gebuchte Ergebnisse. `extract-6.4-sections`, `delta-2.4-trade` und `board-engine-1` bleiben bestehen. Keine zusätzliche Modellrolle, keine Runde pro Gegner und keine vom Modell bestätigte mechanische Wirkung.


## Technische Abnahme und Nachvollziehbarkeit

**Unveränderter Abschlussstand.** `792454652e9c97cd9e17f12ed33c8e82f400db5d`, Arbeitsbaum sauber. 51 Commits seit `418d98af`. Entwicklungsprüfungen liefen je Änderung. Beispiele sind 26/26 an den ersten gemeinsamen Objekt- und Beleggrenzen sowie 76/76 nach Integration des Griffs. Ein früher Browserlauf scheiterte am Rand der geteilten Ansicht. Die falsche Warnung im gesicherten Entwurf und der Importzyklus traten erst bei gemeinsamen Proben auf. Solche Vorläufe gehen nicht in die Abschlusszahlen ein.

| Prüfung | Umfang und Ergebnis | Beleg |
|---|---|---|
| `npm run test:release`, einmal | 203 Dateien, 1.428/1.428 in 158,830 s. 0 Fehler, Abbrüche, Auslassungen, TODO oder tolerierte Altfehler. | [Ergebnis](nachweise/release.json) |
| Chromium, produktive Bühne mit Hostständen | Bei 1440 × 900 und 760 × 900 dieselbe Warnung, Entwurf ohne Versand, Seil erreichbar. Gebuchter Ablauf mit Anzeige und Überspringen in der geteilten Ansicht. Zwei Dosen bleiben. Keine veraltete Absicht. | [breit](nachweise/Entwurf-1440.png) · [geteilt](nachweise/Entwurf-760.png) · [laufende Wiedergabe](nachweise/Seil-760.png) · [Test][browser] |
| `npm run smoke:st:isolated`, einmal | Frische markierte Sandbox, ST 1.19.1 `82b64a45`, Node 24.22.1, Chromium 156.0.8078.79. `campaign_current` 82/82 in 190 s, 0 Seitenfehler, 63 lokale Anfragen. Einschließlich `k1PreviewAtHost`, Sprint ohne Planner, Regeneration und Swipe. | [ST-Bericht](nachweise/st-isoliert.json) · [Einzelchecks](nachweise/st-checks.json) |
| Aktueller Planner-Vertrag | Getrennte lokale Aufnahme `battle`, zehn Entscheidungen, neun davon über die Oberfläche. Mage, Flame Lance gegen Barkscorpion A, 16 MP. `verify`, erneute V4-Ausführung mit vier Eingaben und einer Antwort sowie `replay` in neuer Desktopinstanz stimmen überein. 13 lokal simulierte Anfragen inklusive Testspieler, 0 USD. | [Revision und Zustandsvergleich](nachweise/wiedergabe.json) · [Anleitung][campaign] |

Die Bühnenbilder zeigen einen isoliert geladenen echten Kampfstand mit Bedienung und Ereigniswiedergabe. Die ST-Prüfung bedient zusätzlich eine installierte Extension. Die vollständigen Verzweigungen des Wagens laufen im V4-Host. Die zusätzliche Zehn-Schritt-Probe prüft gezielt den aktuellen Planner-Vertrag. Die Pfade in den maschinellen Protokollen bezeichnen die temporäre Testumgebung.

### Reproduktion der Teilversuche

Im Verzeichnis `avereth-engine` des angegebenen Commits. Entwicklungsläufe sind Gegenproben zu eng begrenzten Fragen. Sie sind weder eine neue globale Balancekampagne noch eine kumulierte Zahl unabhängiger Kämpfe. Insbesondere die Züge in der G1-Tabelle zählen **ab** der Antwort auf die Warnung. Die K5-Vergleichsdatei aus der Einzelentwicklung wurde im gemeinsamen Zwischenstand `f5edecb45` unverändert reproduziert. Spätere Änderungen an Beleg, Barriere und Anzeige haben eigene Regressionen. Bei späterer Kalibrierung dieselben Saaten zum Vergleich und einen getrennten Bestätigungssatz verwenden.

```sh
node tools/sim/direction_shadow.mjs 48
node tools/sim/k3.mjs
node tools/sim/k5/trials.mjs 16 | diff -u tools/sim/k5/trials.csv -
node tools/sim/armor_choices.mjs | diff -u tools/sim/armor_choices.csv -
npm run test:quick -- --list k_last_dose k_after_dose k2_field k4_rescue k_stage_browser
npm run test:quick -- k_last_dose k_after_dose k2_field k4_rescue k_stage_browser
```

**Paket.** `Avereth-Engine-4.3.0-c.6.6.327-792454652.zip` enthält nur den vollständigen Git-Ordner `avereth-engine/`. 1.225 versionierte Dateien, 93.036.697 Bytes. Namen, CRC, Commit, Version und Einstiegspunkte geprüft. SHA-256 `d7c49a4ca10e1d571d9f067e46bc47a206189a590b95146ecd9caaabd6247ed0`. Das [GitHub-Archiv][zip] enthält zusätzlich den Repository-Rahmen und hat eine andere Prüfsumme. Gleichwertiger Weg zur Herstellung des reinen Erweiterungspakets aus einem Checkout mit diesem Commit im Git-Speicher, vom Repository-Stamm aus

```sh
git archive --format=zip -o Avereth-Engine-4.3.0-c.6.6.327-792454652.zip 792454652e9c97cd9e17f12ed33c8e82f400db5d avereth-engine
```

### Etappen für das Diffreview

| Querschnitt | Einstieg im Integrationsbranch |
|---|---|
| Reichweite, Entwurf, Herkunft und Zuschreibung | [Eröffnung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8c18814be02a7eb36911cbd45db32b44122144d3) · [Projektion](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b277ea37f222234f31923e6cadc4f86769395f91) · [Gruppen](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/801388fdb8d3abfa6a1ce5b3c2c46e55ff7168a4) · [Schatten](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/759e8d57f940200b17a63880fbaaf784d124dab3) · [B1v](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b0bf4e1ee86e71f0a383d7671d8013ee36f82a17) |
| Ortsobjekt und Gegner | [Stein](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/88e71595b6d759ff6ec69c0ae39dd0eff59de099) · [Haltungen](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4e62530e99eded609003fa22a2e9920d7e311bf4) · [Fracht](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0febb5fa99ca5f5f175dfef6d266b0552a4073e5) · [Vertrag](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e67b30959df5395a88c9f0444b27fd86a278fd72) · [Griff](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8f3ccac10b727ca9c2a2f125f4e5e54103fec81e) · [Übergabe][commit] |
| Schutz und Welt | [Messung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/148bfa2d2b2b647b1b4de93ecb1b03b104154453) · [Ziele](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3e080b282d0ce80d7d59916939d95467911eb99) · [Weg](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/74f60fdafabdfb27c785d6b18b1324015c958be1) · [Zeitgrenze](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4db98b78d24e29951599ea93392f518af70d8991) · [XP](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/844914db42623ffeb930261028df5ec04bdfeca7) |
| Wachstum und Belastung | [Wahl](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/58f1a16d5ce73d72edd53fdf2bab70eb27d4a31e) · [Verbindung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/10b73b4b57276e71c43cb379a92654e230616373) · [Rüstung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/97fc7c4028278019a35fcf8a652a80221fe966d9) · [Beleg](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/17ea824e6efc0a69f3321b669f623d24aa22c90b) · [Barrierengrenze](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a94a7506c65a55f49a97410392099a107a6ffc90) |
| Verbund | [Host](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bbacc7326360de7e3274eb671dec172a850515db) · [Bedienung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/370eb45e702fbc76391102557b326de6aed4d913) · [Folgejagd](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/aa63804a921802cd30231227fd115c7d45413a67) · [Sicht](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/df51aba0828f4c80ede83ef220385ad4a78a6c53) · [Heilungsprognose](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/72bf5eaaac6c8e4496e3bf00a3e2cd72f2f82ae7) |

## Was vor einer Übernahme zu entscheiden bleibt

1. **Erkennbarkeit vor Schwierigkeit.** Bei der ersten Reise ohne Anleitung vor dem Klick festhalten, wen der Wolf erreichen kann, was der Schuss kostet und was das Seil bewirkt. Bei einem Missverständnis zuerst Anzeige und Reihenfolge verbessern. Einfache Kämpfe ohne zusätzliche Bestätigung beibehalten.
2. **Häufigkeit und Zeitdruck.** Eine Minute Reserve und die verpasste Frist nach einer kurzen Rast zeigen, dass die Wegprüfung greift. Ob das Fenster für eine freiwillige Umkehr angenehm ist, lässt sich an einem geplanten Lauf nicht entscheiden. Erscheint der Ort zu selten, zunächst Aushang und Wegweiser prüfen. Erscheint ein Umweg trotz richtiger Entscheidung praktisch ausgeschlossen, Frist statt Kampfschaden variieren.
3. **Anerkennung und Aufwand.** B1v, die enge I3-Ausnahme und die Angabe der Herkunft beibehalten und mit mehreren persönlichen E-Angeboten abgleichen. Reine Begleitung, Aufklärung oder nicht messbare Hilfe können in Grenzfällen zu wenig Anerkennung finden. Keine pauschale Schadensquote. Bei langen Spielständen zuerst Umfang der Belege und Refold-Dauer messen.
4. **Technik und Bekleidung.** Die bezahlte Paarung im Pilot belassen. Bei Pflichtrotation eher ein kleineres Anschlussbudget erproben, bei geringer Nutzung zuerst die Auffindbarkeit prüfen. Leicht, mittel und schwer bei gleicher Geldlage über mehrere Jagden beobachten. Noch keine zusätzliche Grundstrafe und kein zweites aktives Paar.
5. **Weitere Welt.** Weitere Signaturen, Empfangsorte und alternative Ziele über die vorhandenen Profile, Quellen und Vertragswege ergänzen, sobald die ersten verständlich sind. D/C, Feldschlachten, eine umfassende Persönlichkeits-KI und Fernsimulation bleiben außerhalb dieses Kandidaten.

**Empfehlung zur Übergabe.** Zuerst unabhängiger Vergleich zum technisch geprüften GD5, dann persönlicher Erstlauf mit einer vertrauten Klasse und ein freiwilliger zweiter Weg. Besonders festhalten, wann die nächste Entscheidung aus eigenem Interesse anders ausfällt. Erst danach über Umfang, Kostenabstimmung und Aufnahme in A0 entscheiden.

[commit]: https://github.com/Mango1331/Claude-AI-RPG-Game/commit/792454652e9c97cd9e17f12ed33c8e82f400db5d
[diff]: https://github.com/Mango1331/Claude-AI-RPG-Game/compare/418d98af5fbfe6df99265c36a1729395a3241df7...792454652e9c97cd9e17f12ed33c8e82f400db5d
[engine]: https://github.com/Mango1331/Claude-AI-RPG-Game/tree/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine
[zip]: https://github.com/Mango1331/Claude-AI-RPG-Game/archive/792454652e9c97cd9e17f12ed33c8e82f400db5d.zip
[install]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/README.md#installation
[links]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tools/sim/k5/README.md
[armor]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tools/sim/armor_choices.md
[v4tests]: https://github.com/Mango1331/Claude-AI-RPG-Game/tree/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/v4
[browser]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/ui/k_stage_browser.test.js
[shadow]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tools/sim/direction_shadow.mjs
[danger]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/src/v4/danger.js
[pressure]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/src/v4/protection_impact.js
[k3]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tools/sim/k3.mjs
[rescue]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/src/v4/rescue.js
[start]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/v4/k_last_dose_lib.js
[dose]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/v4/k_last_dose.test.js
[chime]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/v4/k_after_dose.test.js
[free]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/tests/v4/k2_field.test.js
[campaign]: https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/docs/KAMPAGNEN.md
