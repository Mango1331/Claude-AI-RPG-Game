# Avereth – GPT-Gegenreview der ersten UI-/UX-Designforschung

Stand 14.12.2026 · **Forschungsreview, keine Design- oder Implementierungsfreigabe.**

**Grundlage:** [Claude-Forschungsbericht](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md), main 416b821e, Produktreferenz .289 / 9bef629d. Geprüft: Bericht einschließlich A–F, alle zehn HTML-Konzeptquellen, Register (UI- und UI-I-Einträge), UI-Masterplan (D1/D2/F3/F4/F11), Endgoal, Projektion und Reisezeitfunktion im Produktcode. Vision B auch als vom Nutzer gezeigter Screenshot beurteilt. Die übrigen Renderbilder und Sandbox-Aufnahmen wurden nicht unabhängig visuell nachgerendert; externe Recherchequellen und Sandbox-Tests nicht erneut ausgeführt bzw. vollständig verifiziert. Statische Design- und Plausibilitätsprüfung, keine technische Implementierungsabnahme.

## 1. Urteil und Ziel

**GO als Grundlage weiterer Forschung und isolierter Experimente.** Claude hat den kreativen Auftrag erfüllt: fünf unterscheidbare Gesamtvisionen, zehn statische Mockups, Ist-Aufnahmen, ein breiter Ideenvorrat, Verknüpfungen mit Spielerprofil und existierender Engine, bekannte Designkonflikte und konkrete Experimente. Besonders wertvoll ist der Übergang vom Chat-HUD zu einer zusammenhängenden RPG-Oberfläche. Die Mockups sind keine Funktionsnachweise, und die Aufwandspunkte sind Einschätzungen.

Neue, vom Nutzer ausdrücklich geklärte Zielsetzung: Avereth ist ein ausschließlich privates Hobbyprojekt für seinen eigenen Spielspaß. Veröffentlichung, Vermarktung, Weitergabe, Mehrbenutzerbetrieb und breite Gerätekompatibilität sind keine Ziele; selbst eine denkbare private Familienweitergabe darf keine Designentscheidung bestimmen. Das ist keine Aufforderung, bestehende Lizenzen zu missachten. Technische Wartbarkeit bleibt wichtig, aber keine produktstrategische Vorbereitung auf fremde Nutzer. Keine zusätzliche Smartphone- oder SaaS-Entwicklung.

Die Reaktion auf Vision B war sehr positiv: Der Nutzer sieht darin bereits die Nähe zu einem wirklichen Videospiel und langfristig die Brücke zu einem animierten 2D-RPG mit Karte. Das ist ein wichtiges Signal für die nächste Forschungsphase, **noch keine Wahl von B oder Freigabe zur Änderung D1/F3**.

## 2. Unabhängige Beurteilung der Visionen

| Vision | GPT-Einschätzung | Nächste Forschungsfrage |
|---|---|---|
| A Chronik | Sehr stark als Journal, Rückblick, besondere Erzählszenen. Als permanent erzwungene Buchmetapher weniger passend für häufige HUD-Handlungen. | Wie lassen sich Buchtypografie und Wissenslinks in B übernehmen, ohne den Aktionsfluss zu bremsen? |
| B Abenteurer-Rahmen | Stärkster Ausgangskandidat für den Alltag: feste Status-, Party- und Szenenflächen, freie Erzählung, Aktion unten; der Screenshot vermittelt bereits CRPG-Charakter. | Raumverteilung, einklappbare Seiten, gleichzeitig sichtbare Eingabe und Aktionen; keine bloße Dashboard-Optik. |
| C Bühne | Größter Spielgefühl-Hebel. Kampfszene, Zielwahl, Treffer, Initiative und Bewegung direkt begreifbar; später auch Szenen ohne Kampf. | In den Rahmen integrierte wechselnde Hauptfläche, keine parallele Kampfsteuerung; aktuelle Bänder vs. künftiges P03 als klar getrennte Studien. |
| D Kartentisch | Sehr wichtig als eigener Spielmodus/Atlas, nicht unbedingt als stets sichtbare Hauptansicht. Karte macht organisches Ortswissen verständlich. | Karte mit echten bekannten Ortsdaten, sichere Zielauswahl, Wegpunkt und Stadttor, aufklappbare Hierarchie; später alternative feste Regionalgeografie. |
| E Layout A+ | Solider Vergleichsmaßstab und Rückfalloption mit geringem Eingriff. | Gegen B auf demselben Ablauf testen; nicht automatisch als produktive Zwischenstufe bauen. |

**Bevorzugte Forschungshypothese:** B als durchgehender Spielrahmen, C als dynamische Bühne, D als großer Atlas, Bücher und Chronik aus A/E, mit situativer Aktionsleiste. Besser als fünf getrennte Oberflächen wäre ein kohärentes Spiel, dessen Hauptfläche nach Situation wechseln kann. Dies ist GPT-Empfehlung, nicht bindend. Auch eine bessere sechste Vision ist willkommen.

Claude empfiehlt in D.1 zunächst Layout A+ produktiv, dann ein Overlay. Das ist als risikoarmer Pfad nachvollziehbar, aber angesichts des ausdrücklich ambitionierten Forschungsauftrags nicht zwingend. Jetzt beide in isolierten Prototypen vergleichen. Wenn ein Vollbildrahmen wesentlich besser funktioniert, kein absichtlicher Doppelumbau A+ → B. Frühere D1/D2/F3/F4 bleiben bis Nutzerentscheidung in Kraft; Experimente dürfen sie sichtbar hinterfragen. Nicht mit gleichnamigen jüngeren Mechanikentscheidungen D1–D7 verwechseln.

## 3. Stärken der Einzelideen und Detailstudien

| Forschungsfeld | Empfehlung / zu untersuchende Ergänzung |
|---|---|
| UX-01/02/03/05/20/24 | Fester Rahmen, Tageszeit und situative Leiste mit klarer Priorität. Party, Questziel und freie Punkte nur so groß wie nötig. Keine Knopfwüste. |
| UX-10/11/13/16 | Handlungsmarke (Anzeige getrennt vom tatsächlichen Input), kompakte Ergebniszeile, dezente Wissenslinks und dunkler durchscheinender Chat. Mechanische Ergebnisse dürfen auch beim Scrollen verständlich bleiben. |
| UX-30/31/34/37, d5 | Kampf als Erlebnis, nicht Formular; Ziel/Skill-Vorschau, Ausführung, Treffer und Abschluss. Noch stärker in Richtung eines sichtbaren RPG-Kampfes experimentieren. |
| UX-40–47 | Karte nicht als bloße Liste mit hübschen Knoten. Zoomstufen, aktueller Ort, offene Reise, erkundete Teilorte, Suchfunktion und Karte als Navigation. |
| UX-50–53/64/121/122, d3 | Weltgedächtnis wird erstmals als Spielinhalt erlebt. Chronik, Journal, Personen und Bestiarium getrennte Aufgaben; kein mehrfaches Blättern für dieselben Fakten. |
| UX-60–66, d1/d2 | Klassenentwicklung, Rang E, neue Skills und Ausrüstung als echte RPG-Momente. Keine zusätzliche Pflichtnarration oder erzwungene Unterbrechung; Angebot bleibt bei Später. Charaktererstellung als fehlenden Anfang derselben Laufbahn hinzufügen. |
| UX-70–74, d4 | Handelsfenster, Beute, Vergleich und Gildenbrett besonders für tatsächlichen HUD-Spielstil relevant. Erschöpfungsfreie Mehrfachauswahl, Anzeige-Gruppierung statt Zusammenlegung interner Identitäten; bindende Angebote von Entwürfen trennen. |
| UX-90–93, d5 | Wartezeit sinnvoll nutzbar machen, echte Phasen anzeigen, keine erfundenen Prozentwerte. Ergebnisfrühe Anzeige freiwillig; jederzeit sicher lesen und vorbereiten, ohne einen zweiten Zug zu senden. |
| UX-100/101/110/113/114 | Ein paar konsistente Dichtevarianten und große Bücher; keine Pflicht zu vielen Themes. ST-Abhängigkeiten bei neuem UI-Code möglichst lokal halten, aber kein vorsorglicher Hostumbau. |

## 4. Präzisierungen vor interaktiven Prototypen

**FP-01 – Projektion ist nicht gleich Spielerwissen.** In src/ui/projection.js ist createProjection eine Faltungs- und Cache-Schicht für den Weltzustand, keine automatisch spoilerfreie öffentliche Datenbank. Atlas, NPC-Buch, Bestiarium, Fristen, Herkunft, Wirkungen und Kampfbühne benötigen die vorhandenen bzw. geeignete spielerbezogene Ansichtsmodelle. Insbesondere keine geheimen NPC-Pläne, unbekannten Absichten, versteckten Orte oder Gegnerwerte. Historische Chronik und Links dürfen später erworbenes Wissen nicht unbemerkt in frühere Züge zurückschreiben. Exporte für Prototypen explizit filtern, keine Rohzustandsdaten als sichtbare Quelle.

**FP-02 – Reisezeit und Karte.** Der Bericht A.3/UX-41 und v4 behaupten Reisedauer aus Engine-Regel statt Schätzung. arrival.js arrivalFloor liefert eine Mindest-/Basiszeit (15/60 min, bei Annäherung 0), keine sichere ETA für jedes Reiseziel. PULSE, Halt, offene Reise und erzählte Zeit können diese verändern. Zeige Basiszeit oder bedingte Schätzung, nicht garantierte Ankunft. Ortsbaum/Elternbeziehung ist keine Straßenkante. Keine erfundenen Verbindungen, Richtungen oder Fluchtwege als mechanische Tatsache. Aufbrechen ist explizite Handlung; Doppelklick-Autoreise als optionale Variante kritisch prüfen, insbesondere Zielwechsel/Entwurf.

**FP-03 – Engine-Zug ist nicht vollständig vor Narration entschieden.** Mechanik-Puls für bereits gebuchte, wahrnehmbare Ereignisse ist sehr gut. Planner und Extraktor bleiben aber relevant: Angebote, manche Ankünfte, Weltfakten und Personen können erst nach der Narration gebucht werden. Die Aussage „Ergebnis steht fest“ nur für den entsprechenden Abschnitt verwenden. Phasen: Eingabe/Planung, mechanisch gebuchte Änderungen, Narration, Weltabgleich, persistierter/handlungsbereiter Stand. Fehler, Abbruch, Swipe, Edit, Regenerate, fehlgeschlagene Extraktion, ausstehende Aktionen unterscheiden. Kein vorzeitiges Freigeben oder Doppelbuchen durch schnellere Animation; keine Animation oder UI-Aktion verändert die Faltung.

**FP-04 – P03 ist kein 2D-Physiksystem.** Relative Bänder können paarbezogene Positionen liefern; daraus folgt weder exakte XY-Koordinate noch echte Flanke/Deckung/Fluchtweg. Für heutige und künftige Bühne ehrliche grafische Anordnung, Abstände und konkrete Ziele statt frei erfundener taktischer Geometrie. UX-125 (flächiger Kampf) bleibt langfristige zusätzliche Mechanikidee, nicht stillschweigend Teil von P03. Unverbindlicher P03-Forschungsplan und UI-Prototypen dürfen sich gegenseitig inspirieren, ohne die Mechanik vorwegzunehmen.

**FP-05 – Mockdaten sind nicht der Nachweis.** User30 endete auf L13/F; kein tatsächlicher E-Aufstieg oder Partytest. E.1/E.4 darf nicht „Markt bis Rang E aus User30“ als eine aufgezeichnete Sequenz bezeichnen. Nutze echte User30-Züge (Handel/Reise/Kampf), separate klar markierte Party-/E-/Klassen-Fixtures, optional User31 nach dessen Abschluss und Nutzerfreigabe. Die zehn Mockups sind statisch. Beispiele: B bezeichnet die Handlung als Bärenfelle, das bindende Angebot als Klauen; d4 nennt für denselben Dungeonauftrag andere Auszahlung (130 Gold vs. 60 in B/d3). Das sind korrigierbare Illustrationsinkonsistenzen, keine Produktfehler. Für Vergleichstests alle Varianten aus denselben Daten speisen; keine handgeschriebenen Zahlen und Pseudofakten als Abnahme.

**FP-06 – Handel und Auswahl.** UX-70 ist ein Anzeige-Stack: gleiche Anzeigenamen können verschiedene Objekte, Qualitäten, Herkunft und Questbindung haben. Anzeige gruppieren, darunter exakte IDs/Mengen erhalten; keine Änderung von Eigentum, Loot, bestehender ID oder Preis. d4: ein genannter Stückpreis darf nicht ohne belegtes bindendes Angebot als sofort kaufbar erscheinen. Jede aktive Annahme revalidiert Preis, Menge, Gegenüber, Ort und Revision auf dem bestehenden Aktionspfad. Konkrete Warenauswahl des Nutzers bleibt maßgeblich; kein neues Sprachregelprojekt. Für mehrere Angebote klare Auswahl und Summe ohne automatische Verpflichtung.

**FP-07 – Große Momente ohne Pflichtwartezeit.** Zeremonien und Effekte aus gebuchten Ereignissen; Vorschau aus tatsächlichen Angeboten/Formeln. Kein zusätzlicher Narratoraufruf oder erzwungener Klick zum Weiterspielen. Während laufender Generierung Entwurf/Lesen zulassen, soweit sichere bestehende Hostregeln es erlauben. Die in d5 pauschal gesperrte Eingabe darf UI-02 (Vortippen) nicht unnötig zurücknehmen. Kein künstlich verlangsamter Text oder nicht überspringbare Animation.

**FP-08 – Ist-Smokes.** Bericht §1.3: people275 47/48 (attackMarkFollowsDraft), line279 47/49 (reachLive, lineRendered). Das ist offen, weder belegte Produktregression noch als veraltet abgenommen. Vor Verwendung als Vergleichsreferenz gezielt prüfen und zwischen erwarteter Alterung und echtem Fehler trennen. Keine generelle Reparaturrunde während der UI-Forschung oder des persönlichen Tests. Neue Prototypen dürfen nur auf funktionierenden dokumentierten Aktionspfaden aufsetzen.

## 5. Vollständigkeit des historischen Ideenvorrats

Claude hat alle acht UI-I1–I8 sinnvoll aufgegriffen. Der F.1-Abgleich ist aber nicht vollständig: UI-18 (grafische Charaktererstellung, F10), UI-23 (Aktionsverzeichnis und Turn-Inspector), UI-27 (gröbere Orts-/Dungeonanzeige), UI-30 (zurückgestellte kombinierte HUD-/Freitext-Aktionen) fehlen als eigene Zuordnung. UI-02/04/06 sind teilweise implizit behandelt; UI-21 ist mehr als ein Abbruchknopf, nämlich sichtbare Revision/Rücksprung/alternative Erzählung. Bei UI-26 sind Gefahrenzeile und Begleiterrang ebenfalls gezielt prüfen. UI-22 nicht allein auf Schriftgröße reduzieren; alte Restpunkte gezielt auf heutigen Stand abgleichen. UI-25 ist echte mehrdeutige Zielauswahl, nicht lediglich Autocomplete. Kein Bedarf, damit abgelehnte oder zurückgestellte Mechaniken umzusetzen.

Für die nächste Forschung: kurzer vollständiger Abgleich **aller tatsächlich noch vorhandenen UI- und UI-I-Einträge** mit Status „bereits enthalten / neue Studie / bewusst nicht verfolgen / außerhalb UI“. Zusätzlich Querverweise in Kampf, Party, Welt, Progression, Handel und Atmosphäre beachten. Keine künstliche Wiederbelebung erledigter oder abgelehnter Ideen. Das Register bleibt unverändert, bis der Nutzer Entscheidungen trifft.

## 6. Neue GPT-Inspirationen für die zweite Forschungsrunde (frei wählbar)

- **Spielmodus statt Panel:** Vollbildrahmen bleibt stehen; zwischen Markt, Reise, Dungeon, Rast und Kampf ändern sich Bühne und Aktionsangebote. Bücher öffnen als ruhige große Ansichten, Eingabe bleibt schnell erreichbar.
- **2D-„Vertical Slice“ als Designstudie:** lokale vorbereitete Silhouetten/Sprites eines Magiers, Wolfs, Goblins, Begleiters; Auswahl → mechanisches Event → Zauberflug/Treffer/Heilung/Abwehr → Ergebnis. Kein KI-Rendering während des Spiels, keine Kollision oder zweite Kampfsimulation. CSS/SVG/Canvas als gleichwertig zu prüfende Visualisierung. Varianten auch für unbekannte Kreaturen mit generischen Archetypen. Noch keine Assetproduktion in Masse.
- **Aktions- und Reaktionschoreografie:** kleiner sichtbarer Ereignisstreifen, markierter Verursacher/Ziel, kurze Bewegungen, Schadenszahlen, Gegenwirkung, Lootfenster; mehrere gebuchte Effekte hintereinander oder beschleunigt abspielen; mechanisch gleiche Sofort-/Animationsvariante und Wiederholen ohne erneute Buchung.
- **Interaktive Szenenillustration:** Ortshintergrund, anklickbare bekannte Personen und Gegenstände, kontextuelle Hotspots ohne erfundene räumliche Wahrheit, bei unbekannten Assets neutrale Rückfälle. Freitext für alles nicht dargestellte.
- **Lebendige Karte mit zwei Horizonten:** jetzt Spielerwissensatlas/topologische Ortsbeziehungen; langfristig gemäß Endgoal optional feste Regional-/Stadtgeografie und dynamische kleine Orte. Die spätere Karte ist nicht grundsätzlich ausgeschlossen, sondern benötigt eigene Weltmodellentscheidung. Schon heute eine schöne kartografische Illustration als klar nicht maßstabsgetreue Darstellung untersuchen.
- **RPG-Laufbahn von Anfang an:** grafische Charaktererstellung, gewählte Klasse, Ausrüstungspapierpuppe, tatsächliche Skill-/Class-Evolution-Angebote, Historie bis E und darüber hinaus. Keine erfundenen garantierten Entwicklungspfade.
- **Schneller Alltag:** gruppierte Beute mit aufklappbaren Stapeln, Shift-Auswahl, Ausrüstungs-/Verkaufsfilter, kombinierte Entwürfe, Quest-Abgabe und Wiederantritt, zielbezogene Kontextaktion. Keine automatische Annahme.
- **Sitzungsrückkehr und Revision als Spielkomfort:** „Wo war ich, was ist offen?“, jüngste besuchte Orte, letzter gebuchter Zug, sichtbare alternative Narration vs. mechanischer Rücksprung. Ohne zusätzlichen Modellaufruf, ohne neue Fakten, vorhandene Revision respektieren.
- **Atmosphärische Varianten:** vorbereitete Ortsbilder, Tageslicht, Wetter, Ambient-Mix, Kampf- und Ruhewechsel, kurze UI-Klänge; Lesbarkeit über Spektakel. Keine dynamisch generierten Bilder zur Laufzeit. Auch visuell kräftigere, weniger braun/goldlastige Varianten als nicht bindende D2-Studie möglich.
- **Privater eigener Client als Fernziel:** neue Ansichtsbausteine möglichst wiederverwendbar gestalten, ST-Anbindung lokal kapseln, nicht jetzt umziehen. Reine CSS-/HTML-Übernahme ersetzt nicht Hostintegration, Persistenz, Revision und Generierung; erst später gezielt prüfen, welche ST-Funktionen benötigt werden.

Diese Ideen erweitern Claude, ersetzen ihn nicht. Aufwand darf kein pauschaler Ausschlussgrund sein; die spätere Auswahl ist persönlich, nicht marktbezogen.

## 7. Empfohlener nächster Schritt – Forschung und klickbare Experimente

X1–X6 sind eine gute Basis, aber keine vorgeschriebene Reihenfolge oder geschlossene Liste. Weiter kreativ recherchieren, dann in **isolierten, tatsächlich bedienbaren** Prototypen ausprobieren. Keine Änderungen am laufenden .289-Branch oder persönlichen ST-Profil. Kein verpflichtender Zwischenumbau; auch neue Gesamtvisionen und kombinierte Varianten zulassen. Je nach Nutzerauftrag separates Forschungsartefakt bzw. isolierter Experimentbranch, keine Produktübernahme.

| Experiment | Erkenntnisziel |
|---|---|
| P1 Rahmen/Bühne/Bücher-Hybrid vs. A+ und weitere überzeugende Variante | Gleiches Szenario, reale Klickwege; Erzählung und Freitext bleiben nutzbar, rasch zwischen Tätigkeiten wechseln. |
| P2 Kampf und Progression | Aktuelle Bänder, Solo und separate Party-Fixture, Treffer/Animationen, Ziele, Meilensteinwahl, optional P03-Zukunftsskizze. |
| P3 Atlas/Erkundung | Echter gefilterter Ortsbaum, gehörte/besuchte Orte, Wege, offene Reise und Dungeon; keine erfundene ETA. |
| P4 Handels-/Gilden-/Inventar-Alltag | Mehrere Angebote, ähnliche Gegenstände, Teilmengen, questgebundene Beute, READY, Abgabe, Vergleich, F/E-Filter. |
| P5 Journal/Charakter/Personen | Großes Nachschlagen und Rückkehr nach langer Sitzung; Charaktererstellung und Entwicklung. |
| P6 Zugrhythmus, Atmosphäre und Revision | Stopp, Wartephase, Edit/Swipe/Reload, Anzeigeprofile, optionale Animationen ohne künstliche Verzögerung. |

Nicht alles sofort implementieren. Einige überzeugende integrierte Prototypen sind wertvoller als dutzende isolierte Knöpfe. Erst Mockdaten/recorded states, dann bei Bedarf sichere Verbindung mit bestehender Projektion und Aktionsschnittstelle in isolierter ST-Sandbox. Für den Vergleich dieselben Daten und Aufgaben; auf dem Nutzerbildschirm beurteilen, 760 px als bestehende Zielgröße mit Rückfall prüfen, keine Smartphone-Pflicht.

Bewertung qualitativ und praktisch: Spaß, Immersion, Übersicht, sichtbare Handlungsmöglichkeit, Klickaufwand, Komfort bei wiederholten Zügen, tatsächliche Zeit bis nächste Aktion, korrekte Auswahl und Revision, Verhalten bei fehlenden Assets. Keine große statistische Testserie nötig. Messwerte und subjektives Nutzerurteil auseinanderhalten. Keine bezahlten Modellaufrufe ohne gesonderte Freigabe.

## 8. Entscheidung und Grenzen

Erst nach erlebbaren Varianten OE-1–12 und gegebenenfalls weitere Fragen in kompakter Entscheidungsvorlage behandeln. Nicht jetzt alle 126 Nummern zur Einzelabstimmung stellen (Kennungen sind lückenhaft). Eine oder mehrere zusammenhängende Designrichtungen auswählen, dann Fachplan mit Schutz der bestehenden Mechanik und erst nach Nutzerfreigabe Produktimplementierung. P03 und Architekturfreigabe bleiben getrennt.

**Fazit:** Die Forschung soll mutiger werden, nicht technischer oder kleinteiliger. Vision B ist eine überzeugende Ausgangsrichtung, aber nicht das Enddesign. Die vorhandene Engine ermöglicht bereits sehr viel. Die nächste Runde soll zeigen, ob aus Rahmen, dynamischer Bühne, Karte, Büchern und vorbereiteten Effekten ein tatsächlich spielbares RPG-Gefühl entsteht. Keine vorzeitige technische oder gestalterische Festlegung.
