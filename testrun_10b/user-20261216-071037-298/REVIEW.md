# User34 – unabhängiger GPT-Review der persönlichen Spielprobe .298

16.12.2026 · [Quellenmanifest](MANIFEST.md) · Originalfeedback im Nutzerupload; siehe Quellenmanifest. Auf main liegen nur Review und Manifest. Referenz A0 .298, Produkt 8ba56b4e. Keine Produktänderung, kein Provideraufruf, keine Freigabe und kein neues Testprofil. Codex/Claude-Gegenreview ausstehend. Die UI-Eindrücke stammen vom Spieler und die unten ausgewählten Codebefunde sind statisch, ohne Browsernachstellung.

## Teil I – Technische Review und Runbefunde

### 1. Mechanik und Questarchitektur

79 Nachrichten, 39 Eingaben, 640 Events. Alaric, Mage, Flame Lance + Arcane Wave, F/Novice, Ende L9, 255 Gold, 368/800 XP, INT36, AGI10, WIL11, übrige Startwerte, keine freien Punkte. Ende Tag 1 19:30 in der gebuchten Gildenhalle von Alderwatch. Sechs Siege, elf getötete Gegner (2 Slimes, 4 unterwegs, 3+1+1 im Dungeon), zwei volle Questabschlüsse, kein Tod. Nur ein gebuchter Gegentreffer (10 HP), auf dem Weg zum Dungeon. Keine Blockade des gesamten Runs, aber ein echter Ortskontinuitätsfehler am Ende.

- M5 fünf initiale Aushänge: vier Hunt (River Slime Bell Vale, Grain Imps Three Banners, Bough Spirit Wax Shade, Reed Slimes Raft Mirror), ein Clear Old Crown Catacombs L1. M7 lokale Registrierung -20 Gold, M9 lokale Annahme. M11/12 Atlas-/Questziel Raft Mirror erreicht in 60 Spielminuten; M13/14 und M19/20 natürliche Suche, M15/17 und M21 Siege. M27 lokale volle Abgabe +45 Gold, +225 XP, L3. M31 Annahme Clear.
- M33/34 einziges geöffnetes PULSE-Fenster (danger; p13, roll 5.14): vier Untote, Reisehalt im Umland, kein automatisch gestarteter Kampf. M35 Wave tötet drei Skeletons (30 HP); Flesh-Clad Undead trifft einmal 10 HP. M37 Lance tötet ihn. Zwei lokale Rasten. M45/46 Weiterreise, M47/48 Eintritt, drei Skeletons als gemeinsame Slotgruppe. M49/51 zwei Wellen, alle tot; L6. M55/56 leerer Teil, M57/58 Gravekeeper, M59 echtes Ambush-Basic (65 gegen 36 HP); M61/62 Warden, M63 Ambush-Lance (110 gegen 126 HP), M65 Basic (41 gegen Rest16); L8, Dungeon-clear PC 3/3 Slots. M69/70 L2 (zwei Ghouls), Schleichen fehlgeschlagen: einer aware, einer suspicious. M71/72 Ausreise direkt zur Gilde. M73 volle Abgabe +180 Gold/+1125 XP, L9. M75 Punkte. M77/78 Marktfehler s.u.
- Die fünf Aushänge nutzen nur alte Kategorien Hunt/Clear. Kein einziger der zehn zusätzlichen Familien wurde natürlich angeboten/gespielt; keine negative Aussage über deren Funktion, aber keine Spielabnahme von Q09. Initiales Angebotsgewicht und Mischung über Startstädte getrennt vom generellen Architekturreview prüfen; mindestens ein tatsächlich spielbares alternatives Angebot im F/E-Startbereich wäre wünschenswert, ohne die Starterjagd zu verdrängen (Vorschlag, kein Beschluss). ENT-494, QUEST-01.
- 27 abgewiesene Deltas (8 dungeon_way, 7 attack_commitment, 5 world_rule, 3 road, 2 knowledge_source, 1 guild_canon, 1 quest_goal). Schutzfolgen sind nicht 27 Spielfehler. M34 keine unautorisierte Kampfverpflichtung, M48 ebenfalls. Korrekturen und Erzählung separat. Gildeneinnahmen stimmig 50-20+45+180=255, keine doppelte Prämie.

### 2. Konkrete Korrekturen mit Priorität

#### U34-01 · Marktbesuch erzählt, nicht gebucht (P1)

M77 „yes its all done *i say and then leave looking for the market district*“. Planner interpretiert zwei Schritte: 1 quest.turn_in, already_completed (korrekt keine Doppelzahlung); 2 go zu neuem Ziel the market district, autorisierte natürliche Suche. M78 erzählt eindeutige Ankunft im Marktviertel, Läden und Gasthaus. Extraktion status applied, missing ['2'], expected {}, einzige Delta place.reported für neues district unter loc.alderwatch mit alaric_here true. Trotzdem nur memory.recorded, pulse.outcome, extract.applied; weder place.created/updated noch scene.moved. End.at loc.alderwatch.guild_hall, HUD dort bei Tag 1 19:30. Damit Text/Zustand auseinander; nicht nur optischer Atlasfehler. Keine Behauptung, dass Rückreise aktiv gebucht wurde – Zustand blieb in der Halle.

Statische Prüfung: extract.js Z579–587 gestattet unvollständiges go als optionale Answer-Zeile (neue Architektur); world.js Z1675–1724 berücksichtigt gemeldete Ankunft und Fallback bei neuen Zielnamen. Exakte Ursache des ausbleibenden Folds offen, insbesondere unbekannte Zielidentität + kombinierter abgelehnter desk-Schritt. Gezielt diesen Originalfall und normalen einteiligen Freitext-GO mit unbekanntem Viertel reproduzieren. Keine Planner-/Repair-Schleifen, kein blinder Teleport, keine neue Orts-ID bei bereits eindeutigem Atlasanker. WELT-09 / WELT-32.

#### U34-02 · Attributverteiler und Wartephase (P1 UI)

Originalfeedback: Plus zu oft leert gesamten Entwurf; Prüfen-Button trotz sichtbarer Vorschau überflüssig; Klick auf Bestätigen während Narration tut nichts, späterer Klick setzt verteilte Werte zurück. Auch Kampfaktion ist bereits bei Vorbereitung gesperrt. Kein entsprechender verlorener engine event beobachtbar: sechs tatsächliche #assign, 11 stat.assigned, korrekt insgesamt 40 Punkte. Fehler daher als reproduzierbarer UI-Bericht, nicht als nachgewiesener Verlust gebuchter Werte. frame.js Z82–91 blockiert Aktionen bei busy und prüft Chat/Revision; Z227 remount bei busy-Wechsel, plausible Stelle für Entwurfsverlust. Priorität Entwurf stabil, Plus bei 0 deaktivieren, Minus/Teilverteilung zulassen; direkte Bestätigung statt zweitem Dialog. Bei Weltabgleich freies Vorbereiten, nur Sendung blockieren. Für #assign gewünschte Einmal-Bestätigung kann als wartender lokaler Commit entworfen werden: autorisierte konkrete Verteilung, in gleichem Chat und kompatibler Revision nach Ende erneut prüfen, bei Edit/Swipe/Regenerate/Abbruch/Chatwechsel oder geänderten freien Punkten abbrechen bzw. neu bestätigen; nie blind auto-senden. Kein genereller Autoplay-Queue. ENT-467/473, UI-02/07/31.

#### U34-03 · Doppelte Inventaranzeige (P1 UI)

Klick auf aktiv getragene Waffe in Charakterkarte öffnet laut Nutzer altes Inventar über Heldenatelier. Ziel: ein gemeinsamer modaler Einstieg mit ausgewählter Ausrüstung und konsistentem Zurück/Schließen. Kein zweiter Sendepfad. UI-31/UI-I5. Browserreproduktion offen.

### 3. Atlas und Reise: gewünschte Designpräzisierung statt vermeintlicher Regression

#### U34-04 · Standardorte und Spielerwissen / Atlasnavigation

Aktuelle Absicht war anders: [Atlasübernahme .292](../../recherche/AVERETH_ATLAS/UEBERNAHME.md) hält einzelne vorbereitete Anlaufstellen bis zur tatsächlichen Kenntnis verborgen, grafischer Katalog allein ist kein Reisebestand. projection.js Z100–134 bindet belegte Orte und zeigt öffentliche Gelände/Quartiere, Adressen nur bei seen. WELT-23/33, UI-I1, ENT-478/485/488. Nutzer möchte jetzt beim **ersten Betreten der Stadt** Standardgeschäfte, Gilde, Tempel, Herberge etc. sofort als klickbare Reiseflächen mit korrektem Viertel; vorher weiter verborgen. Sinnvoll, da fest vorbereitete öffentliche Stadtstruktur sich wie normales RPG anfühlt. Klare neue Designpräzisierung: Bekanntmachen öffentlicher kanonischer Standardadressen im gemeinsamen Ortsindex (kein rein grafischer Pin), nicht „besucht“ setzen, keine Händlerperson/Bestände erzwingen, keine Geheimorte und organischen Anlaufstellen verraten; ggf. geschlossen anzeigen. Keine zusätzliche Modellanfrage pro Laden; tatsächliche Reise/Betreten bleibt Aktion. Auch M77-Fehler unter Freitext weiter beheben, nicht nur UI umgehen.

Weitere Wünsche: Startposition auf Ebene IV (derzeit laut Feedback nur III; projection.js Z105–110 bindet verge/umlandFor über Landschaftszuordnung, statische Detailprojektion gezielt prüfen; kein falscher exakter Pin). Ortsbuch & Reisen an vier Ebenen anpassen, möglichst gemeinsame Ortsidentitäten/Navigation, separater Einstieg optional (Ansichtswechsel keine Reise). Nachbargebiete auf III/IV sichtbar, Details nur im ausgewählten; Klick auf bekannten Nachbar kann Kartenwechsel, nicht sofort Reise auslösen. Minimap während Reise oder optional dauerhaft, gleiche Datenquelle, verdeckte Orte nicht leaken. Reisezeit aus Atlas/Wegnetz glaubwürdiger machen: ENT-424 beschloss bestehende flache 15/60 Minuten. Neuer Wunsch daher Fachplan/Experiment, keine stillschweigende Umkehr. Tatsächlich 11 Reisezeit-Events, 15/30/60, Dungeonabschnitte je 15; getrennte Rast-/Aktivitätszeiten. Wegabschnitt/unterbrochene Route/Rast/PULSE nicht doppelt zählen; Karte ist gestalterisch und Strecke noch keine geprüfte Dauer. Vorschlag nach aktuellem Review als getrennte Welt-/Atlasrunde.

### 4. Combat: Balance, optionale Narration, Präsentationsregie

#### U34-05 · Kämpfe als Mage leicht

Belegt für diesen Run. L3 vor PULSE, L4 beim Betreten des Dungeons. 3 Skeletons in zwei Wellen, Gravekeeper ein Basic, Warden in zwei Angriffen. Der einzige gebuchte Schaden 10 HP bei vier Untoten in der Wildnis, keiner im eigentlichen Dungeon. MP limitiert vorher (19, dann zwei 120-Minuten-Rasten auf 119), nicht HP. L4→8 durch Dungeonbegegnungen, L9 durch Abgabe. Zwei Ambushs mit ×1.5, INT-Fokus und MAG-Ranged/Initiative entscheidend; nicht nur Gegneranzahl. Dungeon L1 3 Slots (Gruppe 3, 1, Guardian 1), ein leerer Abschnitt. .295 erweiterte Population und zehn neue Dungeons, alte Starterdungeons bewusst unverändert (ENT-101/215/285). Keine globale Skalierung und noch kein Beleg für neue Dungeons; Vergleich aller Klassen und Startdungeons auf XP, Gruppenrollen, Reichweite/Tempo, Schaden/MP, auch Gefahr ohne Ambush. Keine pauschale XP-Kürzung oder Bossbuff allein aus dieser Probe; konkrete Überarbeitung nach laufenden Reviews. QUEST-04, PROG-01, MON-04, KAMPF-11.

#### U34-06 · Rückzug vor aktivem Kampf

M70: Stealth FAILURE, 1 aware/1 suspicious, keine Kampfverpflichtung. M71 autorisierter GO, the road informiert Narrator über beide Anwesenden. M72 Ankunft gebucht. Dies entspricht aktuell bewusst freier Handlungshoheit, kein mechanischer Fluchtfehler. Nutzer wünscht glaubwürdige Verfolgung: unterscheiden unbemerkt/suspicious/aware von tatsächlicher unmittelbarer Bedrohung/Verfolgung; kein Zwangskampf nur wegen Sichtkontakt, echte Verfolgung mit vorhandener Fluchtmechanik/Entfernung und Warnsignal ab begründeter Lage. KAMPF-02/22, ENT-409/410, ENT-43. Keine Änderung jetzt.

#### U34-07 · Mechanischer Kampfmodus (separate Architekturfrage)

Nutzer schlägt Solo-Jagd gegen sprachlose Kreaturen ohne Narrator vor; auch optionaler vollständig mechanischer Kampfmodus für Spiel/Test. Narrative Ausnahme bei Party, intelligenten Akteuren, Kapitulation, Flucht/Verfolgung, echten Interaktionen/Folgen. 10 Kampfeingaben haben 10 Narrator-/Extractor-Paare (298.228 s N +153.515 s X =451.743 s). Große Leistungschance, nicht automatisch komplette Einsparung: mechanische Fakten, Kampfintention/telegraphierte Züge, Wissen, Loot, XP, PULSE-Folgen, Memory, spätere Narration aus gebuchten Records erhalten; keine neue Modellfreigabe. Nur geschlossen mechanische HUD-Züge im Opt-in lokal, bei relevantem Weltgeschehen narrative Route möglich; Versuch gegen Testbias und Rückkehr zur Erzählung. Im Kampf bleibt PULSE derzeit pausiert; Verstärkungen bei langen Gefechten nur separate spätere Idee, begrenzte angekündigte auf konkreten Ort/Fraktion gestützte Verstärkung, kein zufälliger Eskalationsautomatismus. UI-24, TECH-09, WELT-01, KAMPF-17; neue Vorschläge, keine Umsetzungsentscheidung.

#### U34-08 · Animation und Platznutzung

Kurzduelle zu kurze Regie, Vier-/Fünf-Figuren-Kampf angenehm; während Schluss-Weltabgleich bereits nächste Aktion vorbereiten. Nicht Schlafzeit künstlich verlängern; Animation an nachgewiesene Ereignisse binden, danach neutrales Loop/Status, keine vorzeitige Weltbuchung. Bei Suche/Gespräch/sonstigen langen Modellzügen ebenfalls neutrale ortspassende Transition. Kampfbereich in Ruhepose volle Bühnenbreite, kompakte Charakterdaten unter Initiative; Buttons Fähigkeiten/Bewegung/Flucht gleiche Zeilenhöhe. Einheitliche NPC-Gelenkfiguren als sparsame Mann-/Frau-Basis mit Kleidung/Rolle/Equipment, Party- und Handelsszenen konsistent, ohne NPC-Identität mechanisch zu ändern. PULSE-Animation bei vier Untoten nicht beobachtet (Nutzer schrieb); kein Fehlerbeweis, Fenster M33/34 sicher belegt. UI-31/02/01, ENT-477. Browserprobe und Variantenvergleich später.

### 5. Gildeninteraktion und Performance

24 tatsächliche Narrator-/Extractor-Paare. N gesamt 739.295 s, Median 28.8015 s, max 60.655; X gesamt 437.506 s, Median 16.7655 s, max 40.001. Drei positive Plannerzeiten zusammen 25.512 s (6.906, 8.497, 10.109). Summe beobachteter Teilzeiten 1202.313 s (20:02), keine Netto-Wartezeitmessung. M0–78 rund 68:35 einschließlich Bedienung und Pause. Fünf lokale Gildenroutinen M7/9/27/31/73: kein Modellpaar; zwei lokale Rasten plus sechs lokale #assign. Neue Stilvorgabe im ST-Log 24-mal. Kein Boardmodellaufruf als eigene Phase belegt. Kein OpenRouter-Kostenbezug; persönlicher Run laut Nutzer Featherless.

Nutzer findet lokale Registrierung und Annahme klar besser; Abgabe als NPC-Interaktion wäre möglich/gewünscht, aber er kann weiterhin Freitext verwenden. M12 und M34 erfinden jeweils ungenutzte Clerk-Reaktionen („still holding ...“, „answer went unneeded“). Mechanik war korrekt und Clerk weiß den Namen. Vor allem bei Abgabe kurze deterministische Kontinuitätszeile aus gebuchtem Abschluss/Clerk, optionale bewusst gewählte erzählte Abgabe, keine Pflicht-Narration für alle Routinen. Nicht auf altes System zurückbauen. M77 bereits abgegeben sagt nein (korrekt, aber erneut als Handlung klassifiziert); Freitext-Fortgang muss trotzdem funktionieren. ENT-471, UI-24.

### 6. Empfehlung und Gegenreview

Jetzt keine parallele Produktänderung: laufenden II-B-Naturtest sowie unabhängige Architekturprüfung auf fixierter Basis abschließen. Danach zuerst U34-01 (echte Ortsintegrität), U34-02/03 (Bedienungsfehler), Questmix prüfen. Kleine gezielte Browser-/Offline-Reproduktionen, keine Reaktivierung obsoleter Testfälle. Danach zwei getrennte Fachpakete Welt/Atlas (Standardorte, Navigationsvereinheitlichung, Reisezeiten/Minimap) und Combat/Narration/Regie (mechanischer Modus experimentell, Balance anhand Klassen und neuer Dungeons, visuelle Bedienung). Kein Designbeschluss aus dieser Zuordnung. Gegenreview soll Ursachen, Spielbarkeit und Überschneidungen mit II-B und Claude-Bericht belegen, keine Implementierung. Registerzuordnung ist in den einzelnen Befunden genannt.

---

## Teil II – Spielgefühl und lebendige Spielbühne (zweites GPT-Feedback)

**Diskussion vom 16.12.2026 nach dem technischen Review.** Dieser Teil ergänzt Teil I um Nutzerwünsche, gestalterische Bewertungen und zusätzliche GPT-Ideen. Keine erneute technische Ursachenanalyse, keine zweite Zählung desselben Runs, kein neuer Kanonbeschluss und keine Umsetzungsfreigabe. Die Zuordnung zu U34-01 bis U34-08 ermöglicht eine spätere gemeinsame Priorisierung ohne doppelte Arbeitsaufträge.

### S1 · Animationen als natürlicher Teil der Spielszenen

Nutzerwunsch (U34-08): Auch Suche, Gespräche und andere längere Aktionen sollen während der Verarbeitung visuell lebendig sein. GPT unterstützt dies besonders: Avereth soll sich auch ohne fortlaufenden Erzähltext wie ein RPG anfühlen. Eine Animation soll möglichst unmittelbar beim bestätigten Spielerbefehl beginnen, nicht erst nach der Modellantwort. Bei noch offenem Ausgang nur eine neutrale Handlung oder Bereitschaft zeigen, danach die tatsächlich gebuchte Folge inszenieren. Keine künstliche Verlängerung der Wartezeit und kein erfundener Erfolg.

**Zusätzliche Gestaltungsvorschläge von GPT:**

| Situation | Mögliche Regie |
|---|---|
| Suche im Wald | Alaric läuft ein kurzes Stück, betrachtet die Umgebung |
| Monstersuche | Spuren untersuchen, aufmerksam umherblicken |
| NPC-Gespräch | Dezente Gesten, zugewandte Figuren, wechselnde Ruheposen |
| Handel | Waren ansehen und Gegenstände präsentieren |
| Gildenregistrierung | Dokument, Gildenplatte oder magischer Kristall |
| Questannahme | Auftragszettel übernehmen |
| Questabgabe | Gildenstempel, Goldübergabe und Belohnungsanzeige |
| Rast | Am Lagerfeuer oder im passenden Raum sitzen |
| Lernen | Buch lesen oder magische Übungen |
| Dungeon-Erkundung | Vorsichtiges Gehen durch einen Korridor |
| Stadtbesuch | Spaziergang mit dezenten Passanten im Hintergrund |
| Level-up | Kurzer magischer Erfolgseffekt |
| Ausrüstungswechsel | Sichtbare Veränderung der Spielfigur |

Die Auswahl ist eine Ideensammlung, keine Pflicht, alle dreizehn Varianten gleichzeitig zu produzieren. Wiederverwendbare Bewegungen und wenige passende Requisiten sind zunächst wertvoller als viele einmalige Sequenzen. Die aktuelle Szene möglichst fortführen statt einen gesonderten Ladebildschirm einzublenden. Besonders die langen, häufig wiederkehrenden Handlungen zuerst erproben. Bei Routinehandlungen kurze Bestätigung statt erzwungener Verzögerung.

### S2 · Kampfanimationen und Kampfbühne

U34-08: Die Dauer der Gruppeninszenierung mit vier bis fünf Beteiligten gefällt dem Nutzer. Kurze Einzelkämpfe hingegen wirken zu abrupt. GPT würde sie nicht einfach verlangsamen, sondern abwechslungsreicher und befriedigender inszenieren:

- Erkennbare Vorbereitung von Zaubern, unterschiedlichen Angriffsarten und Abwehrreaktionen.
- Trefferreaktionen, kritische Treffer und Abschlussanimationen mit mehr Eigenart je Kreaturentyp.
- Kurze Siegespose sowie lebendige, unaufdringliche Kampfbereitschaft zwischen den Aktionen.
- Feuerzauber, einfache magische Angriffe, Nahkampf und Fernkampf sollen unterscheidbare visuelle Wirkung besitzen.
- Kampfbühne während des gesamten Kampfes als Hauptfläche; kompakte Charakterdaten unter der Initiative, nicht nur mehr Platz während der laufenden Animation. Handlungen gut vergleichbar und direkt erreichbar.

Eine gute Regie ersetzt künstliche Verlängerung. Der Nutzer sollte die nächste Aktion vorbereiten können, sobald er die Lage sinnvoll beurteilen kann. Die technischen Bedien- und Eventanforderungen verbleiben in Teil I.

### S3 · Einheitliche modulare NPC-Gelenkfiguren

Nutzerwunsch (U34-08): möglichst einheitliche NPC-Figuren für Gespräch, Handel und spätere Party-/Kampfszenen. GPT hält zwei einfache männliche und weibliche Basisfiguren mit modularen Kleidungsstücken, Frisuren, Haarfarben, Rüstungen, Waffen und berufstypischen Gegenständen für einen besonders effizienten gestalterischen Ansatz. Die beiden Grundfiguren sind ein Startvorschlag, kein Zwang zur Beschränkung aller späteren Körperformen.

Eine in der Gilde kennengelernte Abenteurerin soll bei der gemeinsamen Reise und im Kampf als dieselbe Person erkennbar bleiben. Vorhandene und später bekannt gewordene Identitätsmerkmale konsistent nutzen; keine neue mechanische Ausrüstung aus grafischem Schmuck ableiten. Eine kleine gemeinsame Auswahl von Ruhe-, Geh-, Gesprächs-, Handels- und Kampfposen ermöglicht langfristig vielseitige Szenen ohne je NPC neu gezeichnete Animationen. Das passt zum bestehenden 2D-Videospielziel. Bildreferenzen aus der Chatdiskussion waren nur Veranschaulichungen des modularen Prinzips, keine übernommenen Assets oder Stilvorgaben.

### S4 · Atlas, Minimap und Gefühl für die Größe der Welt

Nutzerwünsche aus U34-04: öffentliche Standardorte beim ersten Betreten einer Stadt, benachbarte Gebiete im Atlas, Ortsbuch und vier Ebenen verbinden, Minimap während der Reise und gegebenenfalls dauerhaft. GPT unterstützt die Richtung: Der Atlas sollte zentrale Navigation sein, nicht nur eine zusätzliche Informationsansicht. Die bereits beschriebenen Wissens- und Ortsregeln in Teil I bleiben zu beachten.

Minimap zunächst als optionale Reiseansicht mit aktuellem Gebiet, bekannter Umgebung, eigener Position und Ziel; anschließend eine dezente dauerhaft einblendbare Variante ausprobieren. Die Skizze in der Chatdiskussion war nur ein Konzept, keine neue Karte oder verbindlicher Grafikentwurf. Sie soll die Spielbühne nicht überladen. Unterschiedliche glaubwürdige Reisezeiten können die Welt spürbar größer machen: Der Gang zum Händler muss sich anders anfühlen als eine Reise quer durch ein Königreich. Reale Kartengröße und Reisezeiten sind noch gesondert zu gestalten, keine bereits beschlossene neue Berechnung.

### S5 · Kampfmodus: Erzählung dort, wo sie einen Mehrwert bietet

Aufbauend auf U34-07 drei gestalterische Spielvarianten, noch nicht beschlossen:

| Variante | Spielgefühl |
|---|---|
| Narrativ | Text-RPG mit visueller Unterstützung |
| Hybrid | Routinemäßige mechanische Kämpfe animiert; besondere Situationen erzählerisch |
| Mechanisch | Schnelles, animationsbasiertes RPG-Kampfsystem, optional auch für Spieltests |

GPT würde einen Hybridmodus als möglichen späteren Standard bevorzugen, zunächst aber die Varianten erproben. Zehn gewöhnliche Slimes müssen nicht zehn ähnlich ausführliche Niederlagenbeschreibungen erhalten. Bei einem bekannten Rivalen, einem gemeinsam kämpfenden NPC, Kapitulation, Verhandlungen oder besonderen Ereignissen ist erzählerische Reaktion hingegen wertvoll. Verbesserte Animationen können gewöhnliche Kampferzählung weitgehend übernehmen, ohne die individuelle Geschichte des Charakters zu verlieren. Die technischen Bedingungen für ein getrenntes Experiment stehen in Teil I.

### S6 · Herausforderung und Progression-Fantasy

U34-05/06: Der früh starke Mage zeigt, dass Dungeon-Herausforderung stärker aus abwechslungsreichen Begegnungen entstehen sollte. Progression-Fantasy soll aber ausdrücklich erhalten bleiben: Ein vormals gefährlicher Gegner darf später mit einem einzigen Angriff besiegt werden. Kein pauschales Abschwächen des Spielers.

GPT-Ideen für spätere Erprobung: Gruppen mit unterschiedlichen Rollen, robuste Frontkämpfer und gefährliche Fernkämpfer, angekündigte besondere Fähigkeiten, unterschiedlich große Dungeon-Etagen sowie Situationen, in denen ein Rückzug sinnvoll sein kann. Gelegentliche, nachvollziehbare Verstärkungen oder Verfolgung als gesonderte spätere Designfrage (nicht automatisch bei Sichtkontakt). Stärke soll spürbar wachsen, aber ein Spieler soll weiterhin Gründe haben, neue Ausrüstung zu kaufen, Fähigkeiten zu erwerben oder Gruppenmitglieder anzuwerben. Alte Starterdungeons gezielt betrachten, ohne die neuen Dungeons aus einer einzelnen Spielprobe heraus abzuwerten.

### S7 · Gilde und NPC-Interaktionen als kleine Erfolgsmomente

Nutzer bewertet schnelle Registrierung und Annahme positiv (Teil I.5). GPT würde sie beibehalten. Die Questabgabe könnte durch Auftragszettel, Gildenstempel, Gold- und XP-Anzeige und gegebenenfalls einen Level-up-Effekt als kleiner Erfolgsmoment inszeniert werden. Persönliche Gespräche oder erzählte Abgaben bleiben möglich. Der Clerk soll sich wie ein Bewohner der Welt anfühlen, nicht wie ein bloßes Menü. Eine passende kurze Animation kann bei Routinehandlungen mehr Spielgefühl schaffen, ohne mehr Erzählung zu erzwingen.

### S8 · Empfohlene gestalterische Priorität

Die folgende Reihenfolge ist ausschließlich eine GPT-Empfehlung für die Zeit **nach** den laufenden Prüfungen. Die technischen Korrekturen und die Architekturprüfung aus Teil I werden nicht durch diese Liste ersetzt oder doppelt beauftragt.

| Reihenfolge | Erweiterung | Erwarteter Wert für das Spielgefühl |
|---:|---|---|
| 1 | Animationen außerhalb des Kampfes | Sehr hoch |
| 2 | Einheitliche NPC-Gelenkfiguren | Sehr hoch |
| 3 | Mechanischer/Hybrid-Kampfmodus | Sehr hoch |
| 4 | Verbesserte Kampfbühne und Regie | Hoch |
| 5 | Atlas als zentrale Navigation | Sehr hoch |
| 6 | Minimap | Hoch |
| 7 | Glaubwürdigere Reisezeiten | Hoch |
| 8 | Dungeon- und Kampfbalancing | Hoch |
| 9 | Verfolgung und Verstärkungen | Hoch |

**Gesamtempfehlung:** eine eigene kreative Entwicklungsrunde „Spielgefühl II – Lebendige Spielbühne“ als möglicher Folgeauftrag nach Sichtung und Entscheidung über die laufenden Reviews. Ziel ist eine visuell interessante, zusammenhängende Spielbühne, auf der notwendige Wartephasen als natürlicher Teil der Spielsituation wahrgenommen werden und Erzählung dort bleibt, wo sie echte Bedeutung besitzt. Welt/Atlas, Kampf-/Narratorarchitektur und UI-Regie können getrennte Arbeitspakete erhalten; gemeinsame technische Befunde nicht erneut beauftragen. Kein Implementierungsauftrag aus diesem Dokument.
