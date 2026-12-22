# Avereth – Endgoal (langfristige Vision)

Stand: 12.12.2026 · Gemeinsame Überlegungen von Nutzer und GPT. Bewusst unverbindlich, jederzeit anpassbar; kein Fachplan, keine Kanonänderung und kein Implementierungsauftrag.

## Vorstellung

Avereth könnte langfristig ein eigenständiges, animiertes 2D-Fantasy-RPG werden. Die freie LLM-Narration, eigene Texteingaben, dynamische Quests, NPCs und Progression bleiben erhalten. Ein eigener Spielclient könnte SillyTavern ersetzen: Aktionen über klickbare Figuren, Fertigkeiten, Inventar, Händlerfenster und Karten statt ausschließlich Chat und HUD. Freitext bleibt möglich, auch wenn eine Handlung nicht grafisch darstellbar ist.

Die bestehende Engine bleibt für Regeln, Kampf, Ressourcen und dauerhaften Weltzustand maßgeblich; Planner, Narrator und Extractor behalten grundsätzlich ihre Aufgaben. Die grafische Ebene visualisiert die Ergebnisse, ohne eine zweite Spielmechanik zu schaffen.

## Grafik und Welt

- Einheitlicher 2D-Stil, beispielsweise Pixel-Art oder animierte handgezeichnete Sprites. Vorgefertigte oder erworbene Tilesets, Modelle als 2D-Sprites, Hintergründe, Animationen, Zaubereffekte und Audio.
- Klick auf eine Fertigkeit und einen Wolf: dieselbe strukturierte Aktion wie im bisherigen HUD, mechanische Auflösung durch Avereth, anschließend passende vorbereitete Feuerball-, Treffer- oder Ausweichanimation. Grafische Bewegung und Klicks dürfen keine ungebuchten mechanischen Folgen verursachen.
- Die heutige HUD-Karte könnte eine interaktive Welt-, Regions- und Stadtkarte mit Standort, Reisewegen, entdeckten Orten und Questmarkierungen werden.
- Königreiche, große Landschaften, Verkehrswege und insbesondere Städte könnten stärker vorgegeben und grafisch gestaltet werden. Kleinere Orte unterhalb der Stadtebene (z. B. Dörfer, Höfe, Lichtungen und Lager) können weiterhin dynamisch entstehen, ebenso Geschichten, Begegnungen und NPCs. Wie viel genau fest gestaltet wird, bleibt offen.
- Wiederbesuchbare dynamische Orte könnten über gespeicherte Layouts, Bausteine und Seeds visuell konsistent bleiben. Bei fehlender passender Grafik bleibt die Narration maßgeblich.

## Technische Leitidee

Grafik und Animationen werden nicht während des Spiels durch KI generiert. Lokale Assets werden über Orts-IDs, Kreaturenarchetypen, Fertigkeiten, Ereignisse und weitere strukturierte Merkmale möglichst deterministisch ausgelöst; generische Darstellungen dienen als Rückfall. Die Zuordnung muss zuverlässig sein und beim Laden oder Revidieren des Spielstands zum Zustand passen.

Mehr lokale Dateien und Speicherbedarf sind akzeptabel. Das Modell erhält nur die spielrelevanten Informationen, nicht die Grafikdateien oder vollständigen Tilemaps. Ziel sind keine zusätzlichen Modellaufrufe für die Darstellung und keine zusätzlichen Wartezeiten durch generative Grafik. Eine konkrete Clienttechnik und Assetstrategie sind noch nicht entschieden.

## Möglicher Weg dorthin

Zuerst die aktuelle Engine und das natürliche Spiel stabilisieren. Viel später könnten ein eigener Client, eine interaktive Karte, animierte Kämpfe, feste Stadtumgebungen und dynamische kleine Schauplätze schrittweise folgen. Reihenfolge, Umfang und Grafikstil sind offen. Keine vorsorglichen Architekturänderungen oder neuen Geografieregeln allein für diese Vision.

---

# Avereth Next – Standalone-Produktexperiment

**Diskussion vom 22.12.2026 · Nutzer und GPT · Ausarbeitung der Endgoal-Vision.** Dieser Abschnitt erweitert den bisherigen, bewusst konservativen Weg um eine erheblich ambitioniertere Alternative. Er ist die gemeinsame Ausgangsbasis für einen späteren Claude-Auftrag, nicht dieser Auftrag selbst. Keine Änderung des A0-Kanons, keine Freigabe zur Implementierung, Migration, Branch-Erstellung, kostenpflichtigen API-Nutzung oder Produktintegration. Auch die neuen GPT-Ideen sind Optionen, keine stillschweigenden Nutzerentscheidungen.

## 1. Warum jetzt über einen großen Sprung nachdenken?

Der Nutzer möchte die vorübergehend großzügigeren Modellkontingente nutzen, um Experimente zu ermöglichen, deren Aufwand und unsicherer Nutzen sie bisher unwirtschaftlich machten. Statt vieler weiterer kleiner ST-Optimierungen könnte ein zusammenhängendes Experiment erstmals nahezu das gesamte langfristige Zielbild als spielbares eigenständiges Produkt untersuchen: eigene Spielarchitektur, fest ausgearbeitete Welt, verlässliche mechanische Simulation, freie KI-Geschichten, eigene Oberfläche und erheblich bessere räumliche Kämpfe. Es darf scheitern, teilweise übernommen oder vollständig verworfen werden.

Bisher war der eigene Client ein späterer Hostwechsel bei weitgehend unveränderter Engine. **Die neue Alternative stellt ausdrücklich auch Engine, LM-Verträge, Planner/Extractor, Spiel- und UI-Architektur zur Disposition.** Bewährte Mechaniken, Forschungsbefunde, Weltwissen, Content und Assets sind wertvoll; deren bisherige Implementierung oder ST-bedingte Einschränkungen sind jedoch nicht heilig. Kein Rewrite nur des Rewrite wegen. Unnötige Kompatibilitäts- und Übergangsschichten nicht in ein neues Produkt tragen.

### Gemeinsame Richtung aus der Diskussion

- Avereth als eigenständiges, lokal spielbares PC-RPG statt als SillyTavern-Erweiterung. Narration und freie Texteingabe bleiben identitätsstiftend, aber ein Chat ist Teil des Spiels und nicht dessen technische Grundlage.
- Eine vollständige, feste geografische Grundstruktur mit gestalteten Orten, wichtigen NPCs und tatsächlichen Karten; darauf dynamische Entdeckungen, Begegnungen, Beziehungen und Geschichten.
- Fast alle zuverlässig regelbaren Vorgänge mechanisch, ausdrücklich auch Verhandeln, Handel, Reisen, Erkundung, Kampf, Ressourcen und Fortschritt. Der Narrator soll vor allem erzählen, auf Spielerentscheidungen reagieren, NPCs darstellen, Geschichten entwickeln und bei Bedarf neue NPCs oder Orte vorschlagen.
- Eine eigene visuelle Welt und eine wirkliche Kampfszene mit mehreren räumlichen Dimensionen. Das Kampfsystem darf dafür neu gedacht werden; nicht lediglich die momentane Bühne in einem anderen Fenster nachbauen.
- Claude (vorgesehen: leistungsfähigstes verfügbares Opus-Modell) soll bei einem späteren Auftrag auch die erste testbare Oberfläche und funktionale Animationen entwickeln, nicht bloß ein Backend oder einen Fachplan. Codex kann nach der Kontingenterneuerung insbesondere visuelle Qualität, Animationen, Content und kreative Spielgestaltung vertiefen. Die Modellrollen bleiben beweglich: tatsächliche Ergebnisse von Opus, Sonnet und Codex zählen mehr als Modellnamen oder Vermutungen über ihre Fähigkeiten. GPT kann die unabhängige Gegenprüfung und Koordination übernehmen.
- Ambitioniert und breit experimentieren, dennoch jederzeit auf einem gesicherten, spielbaren Zwischenstand aufbauen. Lieber ein überzeugender vertikaler Ausschnitt mit echten Anschlüssen als viele unabhängige Demos. Keine Behauptung, dass ein Kontingent oder ein einzelner großer Auftrag alle denkbaren Systeme sicher fertigstellt.

## 2. Zielarchitektur: Spiel statt Chat-Orchestrierung

**Designprinzip: eine Weltwahrheit, mehrere Darstellungen und Eingabewege.** Der Nutzer klickt, wählt eine Aktion, oder schreibt frei. Die Engine verarbeitet einen typisierten Spielbefehl (alternativ eine validierte freie Absicht), löst ihn mit Zustand, Regeln und gegebenenfalls RNG auf und publiziert Ergebnisereignisse. Client, Narrator, NPC-Reaktionen, Questfortschritt und Animationen beziehen sich auf dieselbe Ereigniskette. Eine grafische Animation, ein Sprachtext oder ein Modellvorschlag kann nicht eigenmächtig Gold, Schaden, Inventar oder Ortswechsel buchen.

| Schicht | Aufgaben und mögliche neue Ausrichtung |
|---|---|
| Welt- und Inhaltsdaten | Kanonische IDs, Karten, Orte, Geografie, Routen, Populationen, Akteure, Items, Fähigkeiten, Questfamilien, Regeln und Assets. Editorfreundliche Daten statt überall verstreuter Sonderfälle. |
| Spielkern | Autoritativer Zustand, Aktionen, Kampf, Zeit, RNG, Wirtschaft, Quests, Fortschritt, Weltfolgen und Validierung. Möglichst unabhängig von UI, Provider und Netzwerk; offline testbar. |
| Session/Persistenz | Eindeutige Zug-/Aktions-IDs, Speichern/Laden, Autosave, Save-Slots, Abbruch, Wiederholung, Commit-Grenzen, Revisionen, Branching/Swipe, reproduzierbare Replays. Echte atomare Schreibkonfliktbehandlung; keine Doppelbuchungen beim Retry. |
| LM-Gateway und Regie | Providerwechsel, Modell-/Kontextkonfiguration, Narrations- und Dialoganfragen, freie Absichten, validierte strukturierte Vorschläge; getrennte Sicht auf öffentliche, private und verborgene Weltinformationen. Streaming, Timeouts sowie Stop/Retry ohne verlorenen Spielstand. |
| Spielclient | Karten, Welt-, Orts-, Dialog- und Kampfszenen, Inventar, Bücher, Händler, Charakter, Quests, Einstellungen. Zeigt autoritative Ergebnisse an; keine zweite Regelengine. |
| Präsentations- und Asset-System | Lokale Grafiken, Animationen, Terrain, Audio, Effekte und Kamera. Eventbasierte Darstellung, notfalls klare statische Rückfallanzeige. Kein Modellaufruf für Animationen. |
| Autoren- und Testwerkzeuge | Content-Validierung, Karten-/Encounter-Editor, Debug-Inspektor, simulierte Zeit, reproduzierbare Szenarien und Vergleichsmessungen. Neue Inhalte sollen nicht wieder umfangreiche Engine-Sonderlogik erfordern. |

Die konkrete Technik ist offen (z. B. eigener Web-/Desktopclient mit Canvas/2D-Renderer, Game-Framework oder native Game-Engine; lokaler Server oder In-Process-Kern; eingebettete Datenbank oder geeignete versionierte Dateien). Entscheidung nach einem wirklich spielbaren Vergleich bzw. begrenzten Machbarkeitsproben: Bedienung, Performance, Animationen, Datenmodell, Testbarkeit, Windows-Installation, Wartbarkeit und Weiterentwicklung. Keine Framework-Religion und kein paralleler Bau mehrerer vollständiger Clients.

Die schon erforschte [Open Architecture](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW.md) ist eine wichtige Referenz, kein fertiges Ersatzprodukt: GameSession, Gateway, lokale Routineaktionen und Testlabor sind wiederverwendbare Ansätze; die Save-Race, fehlende UI-/Mechanik-Parität und unvollständige Provider-/Save-Sicherheit müssen im neuen Ansatz tatsächlich gelöst sein. Altprototyp nicht blind auf A0 mergen.

### Neue LM-Architektur – Freiheit ohne mechanische Abhängigkeit

- Normale sichtbare Aktionen unmittelbar aus dem Engine-Zustand anbieten. Lokale Routineaktionen benötigen keine Planung, Extraktion oder künstliche Narration. Viele Klicks dürfen sinnvoll zusammengefasst werden, ohne versteckte Spielaktionen auszulösen.
- Freitext bleibt ein gleichwertiger Weg, auch zu unerwarteten Handlungen. Freie Absicht bei Bedarf durch ein Modell verstehen lassen, unklare oder irreversible Aktionen gezielt klären. Keine erzwungenen PC-Entscheidungen; auch kein bloßes Auswahlmenü-RPG.
- Für Dialoge, freie Geschichten und neue Inhalte verschiedene LM-Verträge vergleichen: ein gemeinsamer strukturierter Story-/Intent-Aufruf, getrennte spezialisierte Rollen, Tool-Calls oder ein Hybrid mit lokalen Fast Paths. Planner und Extractor dürfen entfallen, verschmelzen oder anders zugeschnitten werden, wenn die Alternative nachweislich trägt.
- Narration auf bestätigten Fakten aufbauen. Aktionen, für die das Modell einen neuen Ort/NPC oder eine Weltänderung vorschlägt, müssen vor dauerhafter Buchung validiert werden. Bei ungültigen Vorschlägen sauber korrigieren, zurückfallen oder nachfragen, statt Fiktion und Spielwahrheit auseinanderlaufen zu lassen. Ein abgebrochener Stream darf weder eine Provider-Sperre noch unbenutzbare Auswahl-/Swipe-Zustände hinterlassen.
- Kontext aus relevanten Orten, Akteuren, Ereignissen, Storygedächtnis und aktueller Situation zusammensetzen. Kein vollständiger Weltatlas, keine gesamte Save-Historie und keine Bilddateien in jedem Prompt. Langzeitgedächtnis für charakterprägende Ereignisse, Verpflichtungen und Geheimnisse; gerenderte Rückblicke statt unkontrolliert wachsender Chats.
- Provider- und Modellwahl unabhängig von der Engine, einschließlich der heute genutzten Konfigurationen (Featherless, OpenRouter). Lokale Schlüsselhaltung, keine Veröffentlichung von Zugangsdaten, keine öffentlichen Server als Voraussetzung. Nutzungslimits, Fehlerpfade, Modellrouting und Kosten kontrollierbar; keine echten API-Aufrufe ohne ausdrückliches Budget. Die Claude-Abonnementnutzung ist kein Guthaben für externe API-Tests.
- Messen statt voraussetzen: LLM-Aufrufe pro Spielstunde und Aktionstyp, Tokens, Antwortzeit bis zur ersten sinnvollen Reaktion, Fehler und Wiederholungen, Kontinuität sowie natürliches Spielgefühl und kreative Qualität. Minimale Modellnutzung ist kein Selbstzweck für Szenen, in denen ein guter Narrator echten Mehrwert liefert.

## 3. Eine tatsächlich existierende Spielwelt

### Feste Welt und freie Entdeckung

Die Welt soll nicht erst notwendigerweise durch den nächsten Modelltext entstehen. Bestehenden Atlas und Lore als Ausgangspunkt verwenden und die neue Welt geografisch durchplanen. Dabei bedeutet „fest/hartgecodet“ **autoritativ vorgegebene Inhalte mit stabilen IDs**, idealerweise in editierbaren Contentdaten, nicht tausende Ortsnamen als if-Abfragen im Spielkern.

- Planungsbasis der vier Atlas-Ebenen: auf den beiden oberen Ebenen feste Weltgeografie; auf den tieferen Ebenen feste Hauptorte, Landschaften und Routen mit Raum für weitere kleinräumige Inhalte. Grenzen, Anschlusswege, Entfernungen, Lagebeziehungen, Gefahren, Biome und Reisen mechanisch konsistent. Die genaue Detailtiefe und Zahl der Orte in der neuen Welt erst im Experiment bestimmen.
- Städte mit eigenem Layout und wiederauffindbaren Gebäuden, Gilde, Herberge, Werkstatt, Markt, Toren und wichtigen Personen. Mehr als eine Stadt auf der Karte, reale Verbindungen, Gebiete der Wildnis, Landmarken, Lager, Dungeons und Ruinen. Vorhandene Bilder/Lore nutzen, wo sie zur Geografie passen; keine willkürliche Änderung des bestehenden Kanons durch dieses Dokument.
- Viele Dinge existieren bereits, sind dem Spieler aber noch nicht bekannt: Unterscheidung zwischen Weltwahrheit und Spielerwissen, Nebel unerkundeter Karten, Gerüchten, gesicherten Wegmarken, vermuteten Fundorten. Ein erkundeter Ort bleibt an derselben Stelle und besitzt dauerhafte Zustände. Reisen ohne Ziel und echte Entdeckung neuer Länder bleiben möglich; keine Gilde und keine Hauptquest als Voraussetzung für jedes Abenteuer.
- Feste wichtige NPCs mit ID, Beruf, Heimat, Beziehungen, plausiblen Zeitplänen und Zuständigkeiten; nicht bei jedem Besuch einen neuen Gildenmeister erzeugen. Dynamische NPCs und kleinere neue Orte entstehen über validierte Erzeugungsregeln mit räumlichen und sozialen Anschlüssen. Dieselben NPCs dürfen umziehen, reisen, sich entwickeln oder dauerhaft ausfallen; sichtbare Kontinuität statt starre Statuen.
- Hunt/Scout im Sinne der aktuellen Nutzerrichtung auf Populationen beschränken: gezielt nach einer Monstersorte suchen, ohne konkrete Gruppe, Anzahl oder Level vorab auszuwählen. Würfeln anhand von Gebiet, tatsächlichem Bestand, Gefährlichkeit und Umständen; andere Orte durch freie Erkundung, Wegspuren, Gerüchte, Hinweise oder Ereignisse finden. Nicht jede bekannte und unbekannte Ruine als direkt buchbare Menüoption anbieten.
- Erforschung von lokalem und regionalem Kartenlayout: handgebaute Großstruktur plus reproduzierbare Templates/Seeds für dynamische Schauplätze. Ein neu entdecktes Lager oder eine Höhle erhält ein dauerhaftes Layout; der Narrator beschreibt den Ort, die Engine kennt Zugänge, Gefahren und Standort.

### Lebendige Welt – weiterführende Optionen

Die folgenden Ideen knüpfen an zurückgestellte Welt-/NPC-/Party-Forschung an; ihre Detailmechaniken sind neue oder noch unentschiedene Vorschläge.

- **Zeitsimulation:** Tag/Nacht, Wetter, Jahreszeiten, Reisezeiten, Öffnungszeiten und NPC-Routinen. Weltzeit schreitet durch sinnvolle Spieleraktionen fort, nicht automatisch durch langes Lesen einer Modellantwort.
- **Regionale Ökologie:** Bestände, Wanderung, Jagddruck, Nachwuchs, Reviere und Spuren; überjagte Gebiete können sich erholen. Simulieren in groben Zeitintervallen und nur so fein, wie es dem Spiel nützt. Nicht jedes Monster in unerforschten Ländern pro Tick bewegen.
- **Wirtschaft und Fraktionen:** lokale Warenangebote, Nachfrage, Lieferketten, Reisehändler, Händlerbeziehungen, Gilden und rivalisierende Gruppen. Ereignisse wie gesperrte Wege, Versorgungsknappheit oder eine neue Siedlung aus echter Weltentwicklung ableiten. Gerüchte können unvollständig sein, ohne die Weltwahrheit umzuschreiben.
- **Andere Abenteurer:** mechanische Konkurrenz und Kooperation durch NPC-Abenteurergruppen, abgeschlossene Aufträge, rivalisierende Suchtrupps, Begegnungen auf Reisen oder Hilfeanfragen. Keine unsichtbare Totalveränderung alle paar Züge und kein Zwang, gegen einen unfairen Fortschritts-Timer anzuspielen.
- **Konsequenzen:** NPCs erinnern sich an Versprechen, Hilfe, Verrat und Ruf; lokale Politik, Zugänge oder Preise können sich verändern. Beziehungssystem und echte Verfügbarkeit erlauben Entscheidungen jenseits bloßer Dialogvarianten.
- **Weltregie und PULSE:** Die aktuelle Variante B ist die A0-Referenz, insbesondere für unterbrechbare Reise-/Rastabläufe. Im neuen Experiment PULSE nicht automatisch komplett verwerfen oder als unsichtbares allzweckmäßiges Zufallsereignis zurückholen. Normale Weltbegegnungen könnten durch konkrete Weltbedingungen, Spuren, NPC-Routinen und Narrator entstehen; Reisen/Rasten brauchen weiterhin eine verlässliche Chance für bedeutsame Unterbrechungen. Spätere überregionale Weltentwicklung (WELT-34) wäre eine andere Abstraktionsebene. Frequenz, Passung zum Gebiet, Ruhephasen, Wiederholung und Spielspaß vergleichen, statt Ereignisse rein nach einem Timer zu erzwingen.
- **Aktive versus passive Simulation:** Spielerumgebung detailliert, entfernte Regionen aggregiert auf wenigen mechanischen Zustandsgrößen. Ereignisse nachholbar, Seeds und Zeitstempel reproduzierbar. Keine LLM-Dauerschleife für NPCs außerhalb der Szene und kein unnötig komplexes „zweites Spiel“ hinter dem persönlichen RPG.

## 4. Mechaniken wie in einem wirklichen RPG

Die bisherige Engine hat zahlreiche wertvolle Grundlagen und Balancearbeit. Neue Regeln dürfen vereinfachen, erweitern oder ersetzen, aber nur mit klarem Vorteil für Spielgefühl, Zuverlässigkeit und Zusammenspiel. Eine ausführliche alte Regel nicht nur deshalb portieren, weil sie existiert. Grundsätzlich kein Verzicht auf Freitext, Spielerhoheit und erzählerische Konsequenzen.

| System | Zielbild / mögliche Experimente |
|---|---|
| Handel und Feilschen | Angebot, Warenbestand, Grundpreis, lokale Nachfrage, Händlerprofil, Charisma/Handelsfertigkeit, Ruf und begrenzte RNG bestimmen Gegenangebote. Spieler kann annehmen, ablehnen oder sinnvoll weiterverhandeln; Händler hat Grenzen und Erinnerung. Kein kostenloser Reroll durch Neuladen/Wiederöffnen, keine spontanen Narrator-Preise, kein erzwungener Kauf. Narrator gestaltet auf Wunsch Reaktion und Gespräch. |
| Charakter und Progression | Bestehende F/E-Basis als Vergleich; D/C bis langfristig S mit qualitativ neuen Möglichkeiten, Gegnern und Abenteuern statt nur größeren Zahlen. Aktive/passive Skills, Waffenbeherrschung, Builds, Rollen, Nebenaktionen und defensive/unterstützende Spielstile. Sinnvolle Werte ohne Hardlocks, verständliche UI, erkennbare Synergien. |
| Itemökonomie | Seltenheit, Qualität, Loot, Waffen-/Rüstungs-/Pfeilmechanik, Werkstatt, Reparatur falls nützlich, Aufwertung, Verzauberung, Crafting, Sammeln. Herkunft und Eigenschaften nachvollziehbar. Ausrüstung und Builds eröffnen Spielweisen, kein unendlicher Verwaltungsaufwand. |
| Quests | Erweiterbare datengetriebene Questfamilien mit typisierten Zielen und Ereignissen, Fortschritt und Abgabe, Alternativlösungen und einmaliger Belohnung. Aufträge aus Weltzustand, NPC-Bedürfnissen, Gilde und spontanen Geschichten; naturgetreue Entdeckung statt ausschließlich Questboard. Neue Familien möglichst als Daten-/Contentpaket ohne Spezialcode. Optionale mehrstufige Quests mit überprüfbaren Abhängigkeiten und Konsequenzen, ohne zwingenden Hauptpfad. |
| Reise und Erkundung | Wegwahl, freies Umherziehen, Rast, Gefahren, Wetter, Gelände, Spuren, Jagd, Vorräte und Begegnungen greifen ineinander. Optional Reittiere, Karawanen, Transportmittel oder eigene Reisen mit Begleitern; keine Pflicht zum dauernden Nahrungsklicken. Risiken vor größeren Entscheidungen verständlich anzeigen. |
| Dungeons | Mechanisch nachvollziehbarer Grundriss, Räume, Türen, Gefahren, Ressourcen, Wächtergruppen, Bossphasen, geheime Bereiche, Rückzug, dauerhafter Fortschritt. Rätsel und Umgebungsinteraktionen, Entdeckung auch ohne Quest, mehrere Wege und optionale Rückkehr. Boss nicht bloß ein großer HP-Pool; Lage, Verhalten und Umgebung können relevant sein. |
| NPCs und Party | Verbündete, Söldner, Begleiter und Rivalen mit Fähigkeiten, Beziehungen, Motivation, Loyalität und Autonomie. Wahl zwischen eigenständiger NPC-KI und einfachen Taktikanweisungen. Explizite Teilnahme an Reisen/Dungeons/Kämpfen; Ortspräsenz, Trennung, Wiedersehen und Abrechnung korrekt. |
| Nichtkämpferisches Abenteuer | Schleichen, Einbruch, Spurensuche, Diplomatie, Forschung, Sammeln, Handel, Rettung und Verträge als echte alternative Spielzüge statt verkleideter Kampfquests. Mechanisch prüfbare Folgen, vom Narrator kreativ gestaltet. |
| Langfristige Ziele (neu, optional) | Eigenes Lager, Haus oder Gildenraum, Trophäen, Karten-/Wissenssammlung, Werkstatt, Kontakte und Ruf als persönliche Errungenschaften. Später eventuell Siedlungsentwicklung oder Fraktionsverantwortung – ohne Avereth zum verpflichtenden Basisbau-Strategiespiel zu machen. |

## 5. Räumliches Kampfsystem und skalierbare Kampfbühne

Hier darf bewusst ein neues System entstehen. Die vorhandenen P03-, K1–K5- und weiteren Kampfforschungen liefern Regeln, Erfahrungen, Balance- und UI-Befunde, aber keine Verpflichtung, die aktuellen Einschränkungen zu behalten. Kernfrage: Was gewinnt das Gameplay, wenn Distanz und Position tatsächlich sichtbar und spielbar werden?

- Eigener Kampfraum mit X/Y-Koordinaten oder räumlichen Zonen; optional Höhe/Ebenen oder 2.5D. Grid, Hex, freie Koordinaten und Zonen anhand von spielbaren Proben vergleichen. Kein Zwang zu echter 3D-Engine und keine bloße dekorative Bewegung, die räumlich falsche Regeln versteckt.
- Gelände, Hindernisse, Sichtlinie, Höhenunterschiede, Deckung, Nahkampfkontakt, Flankierung, Anlauf, Reichweiten, Engstellen und Positionierung. Bewegungs- und Angriffsoptionen zeigen, bevor der Spieler selbst entscheidet. Spieler kann auch bewusst nichts tun, warten, sich bewegen oder einen taktischen Rückzug versuchen.
- Projektile, Zauber, AoE, Kegel, Linien, Gefahrenfelder und Mehrfachziele mit mechanisch klarer Zielauflösung. Flächeneffekte, Blocken, Ausweichen, Schildschutz, Konter, Kontrolle, Unterstützung und Ressourcenentscheidungen sinnvoll kombinieren. Reaktions-/Initiative-/Aktionsökonomie untersuchen; keine Reflexpflicht, weiterhin persönliches taktisches RPG.
- Gegner-KI mit verständlichen Motiven und Taktik, z. B. Distanz halten, Verbündete schützen, einkreisen, fliehen, aufgeben, einen gefährlichen Gegner vermeiden. Bosse mit erkennbaren Phasen, Angriffsmustern und taktischen Besonderheiten. Bedrohungen ankündigen, damit Gegenmaßnahmen möglich bleiben.
- Übergänge zwischen Reise, Begegnung, Kampf und Rückkehr aus tatsächlicher Weltposition ableiten. Neue Kampfszene aus Gelände-/Ortseigenschaften erstellen, Beute und Folgen genau einmal in die Welt zurückschreiben. Kein teleportierender Teilnehmer, keine doppelte Gruppe, keine verlorene Auswahl nach Bosswechsel.
- Darstellung und Regeln sauber trennen: Pfad, Aktion, Ziel, Wirkung, Schadens-/Statusresultat und Zeitablauf als strukturierte Events; Renderer spielt Animation, Bewegung, Projektil, Treffer, Ausweichen oder Effekt passend dazu ab. Überspringen, reduzierte Animation, Stop und Reload dürfen keine Aktion doppelt auslösen.

### Feldschlachten und höhere Ränge (früher weit zurückgestellt)

Die [Feldschlachten-Diskussion vom 17.12.](recherche/DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md) soll bei einer Neuarchitektur ausdrücklich mitgedacht werden. Die neue Kampfbasis könnte von Anfang an einen flexiblen Abstraktionsgrad erlauben, ohne vollständige Massenschlachten zur Voraussetzung des ersten Builds zu machen.

- Kleine persönliche Gefechte mit individuellen animierten Figuren, größere Gruppen mit taktischer Übersicht, später Formationen und Zonen auf einem lokalen Atlas.
- Hybrider Wechsel: Die größere Schlacht läuft auf einer taktischen Karte; wichtige persönliche Begegnungen wechseln in den detaillierten Kampfraum und zurück. Beide Ansichten lesen denselben autoritativen Zustand, auch beim Tod, Rückzug, Moralverlust und Verstärkung.
- D–S-Progression könnte von einzelnen Monstern über gefährliche Gruppen, Dungeons, große Expeditionen bis zu Schlachtfeldern, Belagerungen oder seltenen Weltbedrohungen reichen. Keine automatisch erzwungene Kommandantenrolle und keine Vollsimulation tausender einzelner Figuren oder Modellaufrufe je Einheit.
- Der Spieler kann eine Schlacht ignorieren, einzelne Ziele verfolgen, Versorgung schützen, jemanden retten oder sich den Kämpfen anschließen. Veränderungen der Welt (Wege, Kontrolle, Verletzte, Waren) wären erst mit tragfähiger Fraktionssimulation zu ergänzen.

## 6. Eigene Oberfläche, Inszenierung und Animationen

Ein neuer Client darf nicht wie ein weiterer Chat mit angehängten Werkzeugfenstern wirken. Weltkarte, Ortsansicht, Kampf, Dialog, Charakter und Inventar bilden eine einheitliche Spielerfahrung. Die visuelle Ausgestaltung soll gleichzeitig praktische Spielbarkeit und die besondere Atmosphäre Avereths unterstützen.

- Welt-/Region-/Ortskarte mit Zoom, Entdeckung, klickbaren Wegen und sinnvollen Kartenebenen; sichtbare Gefahren, Marker für sichere Hinweise, Wetter und bekannte Aufträge. Eine Ortsansicht kann Gebäude, Personen und Zugangspunkte interaktiv zeigen; kein überfülltes HUD. Immer verständlich, was möglich ist und warum eine Aktion nicht möglich ist.
- Relevante NPCs, Gespräche, Händler und Werkstatt unmittelbar anwählbar. Erzählertext und eigene Eingaben bleiben zentral, mit schnellem Wechsel zwischen freier Handlung und mechanischen Optionen. Tastatur-/Mausbedienung, lesbare Tooltips, Fokus, Dialoghistorie, Journal und Statusmeldungen.
- Echter Kampfbildschirm mit Gelände, Einheiten, Reichweiten, Vorausschau und Auswahl. Kamera, Zoom, Hervorhebungen, übersichtliche Runden-/Aktionsleiste und visuelle Rückmeldung. Für große Gefechte andere Darstellung statt winziger überlagerter Einzelfiguren.
- Stilfindung offen: handgemalter High-Fantasy-Hintergrund mit animierten 2D-Figuren, Parallaxen, Tageszeit/Beleuchtung, 2.5D-Diorama, Tilemaps oder andere passende Stile. Bestehende Avereth-Grafiken, Gelenkfiguren, Audio und VFX sind wertvolle erste Assets; keine generative Bilderzeugung als Spielvoraussetzung. Nur eigene oder nutzungsrechtlich zulässige Medien.
- Animation als eigener modularer Bereich: Idle, Laufen, Waffenwechsel, unterschiedliche Schlag-/Schuss-/Zaubersequenzen, Reaktionen, Tod, Heilung, Partikel, Licht, Kamerabewegung, Musik und Ambience. Ereignis-ID, Start/Ziel, Trefferzeitpunkt, Dauer, Layer und Fallback definieren; Animationen dürfen niemals die nächste Eingabe dauerhaft sperren. Schneller/überspringbarer Modus, reduzierte Bewegung und schwächere Hardware berücksichtigen.
- **Arbeitsteilung nicht vorweg festschreiben:** Claude erstellt eine spielbare Oberfläche samt erster brauchbarer Inszenierung und modularer Schnittstelle. Später Codex, Opus und ggf. Sonnet anhand derselben konkreten Effekte (z. B. Bogenflug, Nahkampfkombination, AoE-Zauber, Bosswechsel) vergleichen. Codex soll nicht Jahre alten Backendcode aufräumen müssen, bevor es kreativ arbeiten kann; zugleich kann ein gutes Claude-Ergebnis durchaus weiterverwendet werden. Content, Animationen und Assets nach Möglichkeit unabhängig vom Regelkern erweiterbar.

## 7. Zusätzliche GPT-Ideen für das sehr große Experiment

Diese Vorschläge sind **ergebnisoffene neue Ideen**. Sie sind weder Mindestumfang noch priorisierte Produktaufträge.

1. **World-/Campaign-Editor:** Ortschaften, Routen, NPCs, Monsterpopulationen, Ausrüstung, Encounter und Questfamilien per Datenpaket oder später grafischem Editor ergänzen. Schema, Validierung und Vorschau bedeuten mehr dauerhaft nutzbaren Output als ein einmalig großer Content-Dump. Eigene Kampagnen und alternative Weltpakete perspektivisch möglich, ohne Engine-Gabel.
2. **Mechanik-Sandbox integriert:** aus jedem reproduzierbaren Save eine Testkopie erstellen, Gegner/Ort/Build auf Wunsch setzen, Vergleiche mit gleichem Seed durchführen; echte Spielstände strikt trennen. Mechanik- und Contententwicklung wird schneller, insbesondere für Balance, neue Klassen, Bosse und Animationen.
3. **Kausales Abenteuerjournal:** mechanische Ereignisse (wer, wo, was, wann, Herkunft eines Gegenstands) plus erzählerische Zusammenfassung, bekannter Wissensstand und offene Verpflichtungen. Die Welt erinnert sich nachvollziehbar an den Spieler; Modellkontext kann bedarfsgerecht daraus bezogen werden. Keine allwissende Spielerliste von Geheimnissen.
4. **Encounter-Direktor statt reiner Ereignisdichte:** Kräfteverhältnisse, Gebiet, Population, vergangene Ruhe/Action, Ausrüstung und Spuren bestimmen plausible Möglichkeiten. Spieler kann riskantere Wege bewusst wählen, nicht jeder ruhige Weg wird zum Zwangskampf. Kein unsichtbares Hochskalieren jedes Gegners auf das Spielerlevel; echte gefährliche und sichere Gebiete.
5. **Expressive NPCs durch begrenzte mechanische Persönlichkeit:** langfristige Motivation, Beziehungen, Furcht, Interesse und Wissen als nachvollziehbare Fakten; Narrator interpretiert diese kreativ, ohne jede Emotion künstlich auf Punkte zu reduzieren. Charisma ist nicht Gedankenbeherrschung. NPCs können eigene Ziele haben und auch ehrlich oder falsch liegen.
6. **Emergente Abenteuerketten:** ein überfallener Händler kann mechanisch beschädigte Lieferung, Knappheit, Spuren, Rettungsmöglichkeit, Gerücht, spätere Belohnung oder Rivalen verursachen. Questarchitektur nutzt dieselben Ereignisse, statt nachträglich eine separate Parallelgeschichte zu erfinden. Anzahl solcher Ketten und Folgewirkungen kontrollieren.
7. **Flexible Spielintensität:** ruhiges Erkunden, Abenteuer/Freizeit, taktischer Fokus, optional anspruchsvollere Ressourcen- oder Konsequenzregeln. Falls sinnvoll konfigurierbare UI-Detailtiefe und Animationstempo; nicht viele inkompatible Regelvarianten als Baustellen aufmachen.
8. **Replays als Produktfunktion:** interessante Kämpfe wieder visuell abspielen, vergangene Entscheidungen im Journal betrachten, alternative Erzählpfade aus einer isolierten Save-Kopie erkunden. Replay darf keine erneuten Käufe, Loot- oder XP-Buchungen und keine Modellkosten verursachen.
9. **Autonome Offline-Simulation mit Invarianten:** Akteure, Reisen, Kämpfe, Käufe, Quests und Saves aus vielen definierten Seeds durchspielen. Prüft Grenzen, Ressourcen, Ereignisfolge, ID-Eindeutigkeit, Anschlussketten und Drift. Für echte Narrator-Kreativität und Usertest bleibt ein separates, begrenztes Modell-/Menschenspiel nötig.
10. **Modularer Content-Produktionspfad:** Codex/Claude erzeugen neue Regionen, Questfamilien, Items, Skills, Gegner, Händler oder Animationen als validierte Pakete; Paket erhält automatisch mechanische Prüfungen, Preview und geeignete Fallbacks. Ziel: Kreativität skalieren, ohne jede neue Idee erneut als Architekturprojekt zu behandeln.

## 8. Wie aus der Vision ein bewertbares Experiment werden könnte

Der spätere Auftrag soll nicht nur Forschung und Gegenreviews produzieren. Vorgeschlagene Struktur für eine tatsächlich nutzbare Entwicklungsstrecke; Umfang, Technologie und Freigabe werden erst dort entschieden.

| Abschnitt | Tatsächlich demonstrierbares Ergebnis |
|---|---|
| A – Bestandsaufnahme und Architekturproben | Aktuellen A0-Commit und bisherigen Standalone-Versuch prüfen, Mechanik-Besitzstand und Assets erfassen, bewusst Geerbtes vs. Neuentwurf festlegen. Technologieauswahl durch gezielte lauffähige Proben; klare Schnittstellen statt großer spekulativer Fachplansammlung. |
| B – Standalone-Kern | Lokale startbare GameSession samt minimalem Client, Eingaben, mechanischen Aktionen, speicherbarem Zustand, Provider-/Mock-Gateway und Eventprotokoll. Kein ST-Zwang. Stop, Reload, Retry, Revisionen und Save-Konflikt geprüft. |
| C – Welt und Spielschleife | Feste Kartenstruktur, mehrere unterschiedliche Orte, wichtige NPCs, Händler plus mechanisches Feilschen, freie Erkundung, Reise/Rast/Hunt/Scout, dynamische Fundorte, Quest und erste Fortschritts-/Inventarschleife. Bereits über echte Oberfläche spielen. |
| D – Neue Kampfszene | Räumlicher Kampf mit unterschiedlichen Gegnern, Gelände und Fähigkeiten, nachvollziehbarer KI, Zielauswahl, Bossübergang, echter Beute und Rückkehr in die Welt. Erste Animationen durch das implementierende Modell; neue Regeln an tatsächlichen Spielketten prüfen. |
| E – LM- und Weltintegration | Lokale Routinen und freie Modellinteraktion arbeiten zusammen, NPC-/Ortsentstehung und Erzählung mit dauerhaftem Weltzustand; Reisestörung, ruhige Welt und Entdeckungen geprüft. Story-/Prompt-/Provider-Varianten nach tatsächlichem Bedarf vergleichen. |
| F – Erweiterungen und Abrundung | Stabile Anschlüsse, Contentpipelines, ausgewählte Zukunftsmechaniken, vollständige relevante UI-Wege, Audio/Animation, zielgerichtete Fehlerkorrektur. Gute Kandidaten erweitern; schlechte Ansätze begründet verwerfen. Ein installierbarer, reproduzierbarer persönlicher Experimentbuild vor einem etwaigen Codex-Polish-Auftrag. |

**Ein sinnvoller vertikaler Test:** eigenen Charakter anlegen, Stadt auf Karte betreten, festen NPC wiederfinden, Handel samt Feilschen abschließen, optional Auftrag annehmen, ohne Gildenweg frei in ein Gebiet reisen, rastend ggf. unterbrochen werden, Population jagen oder Spuren entdecken, vorher unbekannten Ort finden, Dungeon allein oder mit bewusst mitgenommenem NPC betreten, räumlichen Kampf bis zum Boss absolvieren, Beute korrekt erhalten, Rückkehr/Verkauf/Fortschritt erleben. Dabei auch freien Text, dynamisch entstehenden NPC/Ort, Stop/Retry, Save/Load, Swipe bzw. äquivalente Revision und Fortsetzen nach Neustart an geeigneten Stellen ausprobieren. Der Test ist kein verpflichtender Spielpfad; möglichst mehrere Alternativen wie Nichtkämpferlösung und Reisen ohne Quest.

**Gezielte technische Abnahme statt endloser Testwiederholungen:**

- Pro Teilstand wenige aussagekräftige mechanische Tests, die die neuen Schnittstellen und tatsächlichen Fehlergrenzen abdecken. Gemeinsame finale Spielkette über die Oberfläche, nicht nur Unit-Tests mit künstlich gesetzten Zuständen. Offline-Tests ohne Modellkosten als Standard; lange Naturtests erst bei Bedarf oder separatem Auftrag.
- Besonders kritisch: Save-/Session-Konkurrenz, Provider-Sperre nach Stop/Fehler, Retry-Idempotenz, UI-Interaktion und Boss-/Zielauswahl, NPC-Präsenz/Party, räumliche und zeitliche Folgerichtigkeit, Questziel→Abgabe→Belohnung, Inventar/Geld/XP, Reise-/Rastunterbrechung, Auswahl- und Animationsende, Laden/Revision.
- A0 als Vergleichspartner nutzen: Latenz, Modellaufrufrate, Tokenverbrauch, Narrationsqualität, Fehler/Blockaden, Spielvielfalt, Bedienbarkeit, Lade-/Renderperformance, Wartungsaufwand und Content-Erweiterbarkeit. Bei geänderten Regeln nicht bitgenaue alte Ergebnisse verlangen; Invarianten und ausdrücklich beibehaltene Mechaniken dennoch absichern. Parität und bewusste Abweichungen dokumentieren.
- Ergebnisse ehrlich differenzieren: nachgewiesen, prototypisch, nicht getestet, noch offen. Kurze Etappendokumentation und verifizierte Pushes gemäß [01](01_ARBEITSWEISE_GPT_CODEX.md), damit bereits nutzbare Arbeit bei Kontext-/Kontingentende erhalten bleibt. Keine testgetriebene Selbstbeschäftigung, aber auch keine Freigabe anhand bloßer schöner Screenshots oder Mocks.

### Sicherheitsnetz und spätere Entscheidung

Zum Zeitpunkt der Diskussion ist A0 .338 (PULSE B) der unmittelbar für den persönlichen Usertest vorgesehene Vergleichsstand. Vor späterem Start den tatsächlich neuesten Remote-Stand und die Freigabe in [03](03_AKTUELLER_PROJEKTSTAND.md) verifizieren; A0 nicht überschreiben. Ein eigenständiges, ausdrücklich beauftragtes Experiment mit fester Ausgangsreferenz und separater Entwicklungslinie halten. Existierende persönliche Saves weder als Testmaterial gefährden noch eine vollständige Rückwärtskompatibilität ohne Nutzen voraussetzen; Import/Export und mögliche Migration getrennt bewerten. Alle wichtigen Teilstände sichern.

Am Ende gibt es mehrere zulässige Ergebnisse: ein überlegenes, persönlich testbares Standalone-Produkt; eine tragfähige neue Basis, die zunächst weiterentwickelt wird; gezielte Übernahme einzelner Architektur-/Mechanikideen in A0; oder Verwerfen des Versuchs. Keine automatische Ablösung des bisherigen Spiels. Der Nutzer entscheidet nach tatsächlichem Spieltest. Gute neue Ansätze brauchen nicht allein wegen früherer Entscheidungen verworfen zu werden, aber gutes Bestehendes darf auch nicht allein wegen des Experimentierwillens verloren gehen.

## 9. Quellen für Claude beim späteren Einstieg

- [Aktueller Projektstand](03_AKTUELLER_PROJEKTSTAND.md), [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md), [Designkanon](02_DESIGN_KANON.md); zum Start den tatsächlichen Code prüfen.
- [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md), [verbindliches Ideen- und Entscheidungsregister](ideenregister/REGISTER.md): zurückgestellte Themen und Besitzstand. Historische Vorhaben auf tatsächliche Relevanz prüfen; nicht blind erneut beauftragen.
- [Open Architecture – GPT-Gegenreview](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW.md), besonders Session, Saves, lokale Aktionen und Testlabor.
- [GD5](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_GD5_ENDABNAHME.md), [Kampflabor K1–K5](recherche/AVERETH_KAMPFLABOR/README.md), [Feldschlachten-Diskussion](recherche/DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md).
- [Adventure Simulation Lab](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/README.md), [Frontier II](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/README.md), [Codekonsolidierung Phase 2](recherche/AVERETH_CODEKONSOLIDIERUNG/02_BEFUNDE.md), [Forschungsübersicht](recherche/README.md).
- Dieses Endgoal ist ein **Visionstext, kein zweites Ideenregister**. Bei einem tatsächlich freigegebenen Experiment den gewählten Entwurf, neue Einzelentscheidungen und Mechanik-Besitzstand im vorgesehenen Register-/Etappenverfahren zuordnen. Kein Statuswechsel allein durch die Aufnahme einer Idee hier.

**Leitfrage:** Kann Avereth durch eine eigene Welt und Spielarchitektur statt ständiger Reparaturen an der ST-basierten Orchestrierung zu einem vollwertigen, lebendigen, taktischen RPG werden, in dem das Sprachmodell mehr kreative Freiheit bei Story und NPCs hat, weil es deutlich weniger mechanische Verantwortung tragen muss?
