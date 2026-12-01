# GPT-Gegenreview .281 – Etappe 12 (unabhängig)

Stand: 01.12.2026. Prüfstand nach Etappe 12 und vor Etappe 13/GR2: ff97b940383e9df301b52e294594928de3af55b2 (Merge einschließlich Dokumentation). Produktvergleich ab Etappe 11, 5cfdca91. GR2-Befunde und deren Korrekturdiff wurden bewusst nicht ausgewertet. Befunde beziehen sich auf diesen Prüfstand, nicht ungeprüft auf den späteren Abschlusscommit 8d49ec3a.

## 1. Soll und Prüfumfang

Maßgeblich: konsolidierter Implementierungsauftrag .281, Fachplan D (D1a, §§3, 5, 6, 8, 10, 15, 17 und Ergänzungen), Fachplan G (G-M0, §§2.5–2.6), dokumentierter Umfang und offene Punkte in BUILD_281_ETAPPEN.md. Die Fachplandokumente wurden am Stand 84748956 herangezogen.

Geprüft: gemeinsamer Ankerbestand, variable Brettposition und Ersatzjagd, Vertragsbedingungen, REACH/RECOVER, DEFEAT/CLEAR-Anbindung, Teilabrechnung T1, Besitz- und Fundpfade, bedingte Gildenabgabe, Partyarbeit, Berichtsempfänger, READY-Projektion, Statusreducer, Reset-Schutz und Tests. I-P0 wurde anhand des Etappenberichts, der geänderten Dateien und Testzuordnung eingeordnet; kein vollständiger eigenständiger Abgleich sämtlicher I-Beispiele und Beleg 02. G-K4 ist derzeit noch ohne produktiven Verbraucher.

Die isolierten Gegenproben verwenden originale Funktionen des festgeschriebenen Quellstands mit gezielt bereitgestellten Abhängigkeiten und synthetischen Zuständen. Sie sind keine vollständigen Spielzüge, keine neu ausgeführte Node-Gesamtsuite und keine ST-Smokes. Statische Befunde sind ausdrücklich als solche gekennzeichnet.

## 2. Positive Feststellungen

- Gemeinsamer Ankerkern statt paralleler Identitätsbestände; Vertragsbedingungen und Auszahlungen bei Veröffentlichung fixiert.
- REACH und RECOVER sind von Jagd und Räumung fachlich unterscheidbare Zielbausteine. Eine Besitzprüfung bei RECOVER erfolgt grundsätzlich dynamisch.
- Teilabrechnung ist kein automatischer Ersatz für einen Vollabschluss; 50 Prozent werden abgerundet. Teilabschluss ist nicht rangfördernd.
- Variable Brettposition und Ersatzjagd sind grundsätzlich aus derselben Generatorantwort vorgesehen. Der Schalter betrifft neue Bretter, nicht bereits angenommene Verträge.
- Dungeon-Reset und rechtmäßige Statusübergänge wurden gezielt abgesichert. R1/R2/R5 sowie stabile CLEAR-Schlüssel nicht ohne erneuten Nachweis erneut beauftragen.
- Keine Vorwegnahme von D1b oder späteren Questfamilien erforderlich.

## 3. Befunde

### E12-01 [P1] Ankerbindung umgeht konkrete Besitz- und Zugriffsermächtigung

**Quellen:** avereth-engine/src/v4/world.js:3889–3910, 3914–3976, 3983–4022; anchors.js:233–259; firewall.js:244–259.

Der object.new-Ankerpfad wird vor den regulären Identitäts-, Behälter- und Besitzprüfungen behandelt. bindReported akzeptiert eine beliebige vorhandene TAKE/GATHER-Ermächtigung für den PC, ohne sie dem konkreten Ankerobjekt zuzuordnen. Der gemeldete Name dient als Evidenztext, ohne die Identität des Fundes zu bestätigen. Fundort (aktueller Ort) und tatsächlicher Zielhalter können auseinanderfallen.

**Isolierte Gegenproben bestätigt:**
1. Aktiver Auftrag für ein Brass seal am Ort loc.hut. Autorisierte TAKE-Aktion betrifft ausschließlich eine Kupfermünze. Gemeldeter object.new-Ankerbezug auf das Siegel, Name Copper coin, Angabe locked chest, Zielhalter PC. Der Originalhandler bindReported mit bindAnchorEvents erteilt player.take und anchor.bind und erzeugt das Brass seal unmittelbar im Inventar des PC. Der Bindungsbeleg lautet Copper coin.
2. Am selben Fundort gemeldetes Brass seal mit Halter loc.other: Das Objekt wird am anderen Ort erzeugt, während die Bindung loc.hut als Fundort ausweist.

Das ist ein Fehlernachweis auf Funktionsgrenzen, kein vollständig reproduzierter Planner-/Extractor-Spielzug. Insbesondere die Kombination mit den übrigen Firewalls muss im Integrationstest nachgestellt werden.

**Korrektur:** Keine separate Besitzautorität für Ankerobjekte. Tatsächlicher Fund, Identität, räumlicher Zugriff, geschlossener Behälter, konkrete autorisierte TAKE/GIVE-Schritte, Mengen und vorhandener Bestand müssen dieselben Schutzgrenzen wie gewöhnliche Gegenstände erfüllen. Ankerbindung darf eine nicht autorisierte Aufnahme nicht in Besitz umwandeln. Kein zusätzlicher allgemeiner Freitext-Classifier nötig.

**Abnahme:** falscher TAKE-Gegenstand, fehlende Aktion, geschlossener Behälter, entfernter Halter, vorhandene Identität, legitimer Fund am Ort, legitime Aufnahme im selben oder späteren Zug, Swipe/Reload. Keine Doppelmaterialisierung.

### E12-02 [P2] Erneutes Angebot für bereits endgültig abgegebenes Ankerobjekt

**Quellen:** contract_terms.js:158–166, 237–242; guild.js:190–204; objectives.js:51–63; anchors.js:233–259.

Die Prüfung eines variablen Auftrags schließt einen konkurrierenden aktiven Vertrag aus, aber nicht einen dauerhaft erledigten oder verbrauchten Gegenstand. Gleicher Name und Ort führen zur Wiederverwendung des bestehenden Ankers. Ein Objekt mit consumed:'guild' zählt bei RECOVER weder als erfüllt noch als unmöglich; eine erneute Bindung ist wegen der bestehenden Bindung ausgeschlossen.

**Isolierte Gegenprobe bestätigt:** Nach abgeschlossenem RECOVER-Vertrag mit bei der Gilde verbrauchtem Siegel akzeptiert variableListingWhy einen erneut angebotenen Recovery-Vertrag gleichen Namens am gleichen Ort. bookTerms übernimmt dieselbe Anker-ID; der neue Vertrag ist weder ready noch impossible; bindAnchorEvents meldet bereits gebunden. Die Schemaabhängigkeit wurde in dieser Gegenprobe ersetzt, die Listing-Daten entsprechen der benötigten Form. Keine vollständige Brett-/Annahmesimulation.

**Korrektur:** Wiederverwendbarkeit der tatsächlichen Identität und der Zielerfüllbarkeit bei Brettvalidierung und bei Annahme prüfen. Ungeeignetes variables Listing soll auf die bereits vorhandene Ersatzjagd zurückfallen. Noch auffindbarer oder wiedererlangbarer Gegenstand bleibt verwendbar. Niemals einen endgültig abgegebenen oder zerstörten Gegenstand erneut erzeugen.

### E12-03 [P2] Namensgleichheit am selben Ort kann unterschiedliche Ankeridentitäten verschmelzen

**Quellen:** anchors.js:90–98, 200–215; contract_terms.js:237–242.

findAnchor verwendet Art, Ort und normalisierten Namen. establishAnchorEvents übernimmt einen so gefundenen Anker ohne Prüfung, ob eine abweichende Spezifikation, Eigentümerart oder explizit andere Identität gemeint ist.

**Isolierte Gegenprobe bestätigt:** Ein neuer Weltanker anchor.w.realm.seal mit abweichender Beschreibung und owner world, aber gleichem Namen und Ort wie ein vorhandener Questanker, wird auf den alten Questanker abgebildet. Es entsteht keine separate Identität und kein Konflikthinweis.

**Korrektur:** Explizit identischer vorhandener Weltgegenstand soll weiterhin wiederverwendbar sein. Namensgleichheit allein genügt jedoch nicht für Identitätsgleichheit. Widersprüchliche Spezifikationen bzw. Ankeridentitäten müssen deterministisch abgewiesen, eindeutig aufgelöst oder bei der Brettgenerierung ersetzt werden. Vorhandene Objektidentität nicht neu materialisieren. E12-02 und E12-03 gemeinsam am Auflösungs-/Publikationspfad korrigieren.

### E12-04 [P2] Partyarbeit kann anhand eines späteren Zustands statt am tatsächlichen Zielereignis zugeordnet werden

**Quellen:** objectives.js:117–135; world.js:486–497, 2716, 2748, 3813; party_rewards.js:28–38; guild.js:779–790.

**Statischer Befund:** REACH-Ziele werden anhand geordneter scene.moved-Ereignisse erkannt. Bei späterer Latch-Auswertung wird recordWork jedoch mit den dann folgenden Begleitern aufgerufen. Zwischen Zielankunft und Gildenankunft kann sich die Party ändern. Damit kann eine tatsächlich beteiligte Person fehlen bzw. eine erst später hinzugekommene Person berücksichtigt werden. Der vorhandene positive Test mit durchgehend anwesendem Begleiter deckt diesen Wechsel nicht ab.

**Korrektur:** Arbeitsbeleg und maßgebliche Begleit-/Vereinbarungszuordnung auf den tatsächlichen Erfüllungszeitpunkt beziehen. Keine rückwirkende Arbeit für später hinzugekommene Mitglieder; erworbene Ansprüche erhalten. REACH- und Abgabezeitpunkt trennen. Für reine RECOVER-Verträge gegebenenfalls separat prüfen, welche konkrete Arbeit tatsächlich belegt ist, ohne automatisch sämtlichen Begleitern einen neuen Anspruch zu erteilen.

**Abnahme:** Begleiter verlässt oder betritt die Gruppe zwischen Zielerfüllung und Gildenabgabe innerhalb desselben Records; volle und Teilabrechnung; getrennte Züge und Revision.

### E12-05 [P2] Gildenbericht überträgt Wissen auch an nicht beteiligte Anwesende

**Quellen:** guild.js:736–751, 116–125; knowledge.js:999–1001. Soll: Fachplan D §8.5.

**Statischer Befund:** reportEvents verteilt auftragsbezogenes PC-Wissen mit told:pc an sämtliche wahrnehmenden lebenden NPCs, statt auf die anwesenden, wahrnehmenden Thekenpersonen bzw. tatsächlichen Berichtsempfänger zu begrenzen. Der bereits vorhandene deskStaff-Pfad wird nicht genutzt. Die Auswahl der Fakten erweitert außerdem die Subjektbindung des Fachplans auf Ankerbezüge im Objekt eines Fakts.

**Korrektur:** Berichtsempfänger auf tatsächlich zuständige bzw. belegte Empfänger begrenzen. Andere NPCs dürfen bei einem nachgewiesenen Mithören über die normalen Wahrnehmungsregeln Wissen erhalten, nicht allein durch Anwesenheit. Ausschließlich sachlich auftragsbezogene, vom PC tatsächlich gewusste und nicht private/geheime Fakten übertragen. Bereits als offen dokumentierte Faktform für gebundene Anker nicht als neue zusätzliche Spielmechanik vorwegnehmen.

**Abnahme:** Gildenschreiber und unbeteiligter Abenteurer in derselben Halle; bekannter, unbekannter, privater und nur über Objektbezug verbundener Fakt; tatsächlicher Bericht ohne zusätzlichen Modellaufruf.

### E12-06 [P2] Bedingte Teilabgabe wird an der falschen Bereitschaftsprüfung zurückgestellt

**Quellen:** world.js:3813–3849, 2716–2729; guild.js:640–648, 591; commands.js:1978–1987.

**Statischer Befund:** Die bedingte Abgabe bei Hallenankunft prüft zunächst contractReady (Vollerfüllung). Eine zulässige ausdrücklich gewählte Teilabrechnung bzw. erlaubte Abgabe bei Unmöglichkeit kann daher bis zur späteren Restverarbeitung verschoben werden. Dort setzt der Pfad voraus, dass die endgültige Szene noch die Gildenhalle ist. Bei weiteren Schritten, Ortswechsel oder konkurrierender Aufgabe kann eine zuvor zulässige Abgabe ausfallen bzw. anders als chronologisch beabsichtigt ausgewertet werden. Das bestehende Prompt-/Regelmaterial nennt Teilabrechnung teils ausschließlich bei ausdrücklicher Wahl, obwohl der Unmöglichkeitsfall eine autorisierte gewöhnliche Abgabe zulässt.

**Korrektur:** Einheitliche Settlement-Prüfung bei tatsächlicher Abgabe, unter Beachtung der konkret autorisierten Aktion. Fehlende Voraussetzungen nur dann nachgelagert behandeln, wenn deren Eintritt vor der Abgabe tatsächlich belegt ist. Keine spätere Leistung zur rückwirkenden Legitimation einer früheren Abgabe; keine zusätzliche Freitext-Logik oder neuer Abgabepfad. Autorisierte Teilabgabe und Aufgabe in demselben Record gemäß bereits bestätigter Entscheidung prüfen. Prompt darf vor Ankunft weder unbedingte Zahlung noch endgültige Ablehnung behaupten, wenn die Voraussetzung noch eintreten kann.

### E12-07 [P2, bereits offen dokumentiert – bestätigt] Historisches READY-Siegel bleibt nach Besitzverlust bestehen

**Quellen:** guild.js:615–628; objectives.js:51–63.

**Isolierte Gegenprobe bestätigt:** Mit Ankerobjekt im PC-Inventar setzt slipMarks READY. Nach Verlust des Besitzes ergibt goalState ready=false. slipMarks entfernt bzw. relativiert die vorherige READY-Markierung nicht. Das Siegel bleibt bestehen. Ein falscher Auszahlungsvorgang ist damit nicht nachgewiesen; die mechanische Besitzprüfung verweigert die Vollabrechnung weiterhin korrekt.

**Korrektur:** Historische Ereignisse erhalten, gegenwärtige Bereitschaft aus dem aktuellen Zustand projizieren. Verlust, Verkauf, Wiedererlangung, Zerstörung, Teilziel und Abgabe müssen konsistent dargestellt werden. Kein neuer unabhängiger Fortschrittsbestand. Dieser Fall war im Etappenbericht bereits als nicht ausgeführte Prüfung offen; deshalb kein zusätzlicher unabhängiger Arbeitsauftrag neben der Bestätigung.

### E12-08 [P3, Grundlage für spätere G-Pakete] Lokalisierungsfund prüft Anlass und räumliche Zulässigkeit unzureichend

**Quelle:** anchors.js:270–278; Fachplan G §§2.5–2.6.

**Isolierte Gegenproben bestätigt:** foundEvents mit stage:'located', how:'search', einem Anker am Ort loc.hut und at:'loc.other' erzeugt ein anchor.found-Ereignis. Dasselbe gelingt mit beliebigem how:'anything'. Der Prüfpfad unterscheidet nicht zuverlässig tatsächliche Lokalisierung, Suchbeleg und bloße Meldung.

**Korrekturgrenze:** Vor dem produktiven Einsatz der späteren Entdeckungs-/Suchmechaniken konkrete zulässige Quellen und räumlichen Suchbereich an die bestätigte Aktion binden. Der zulässige Bereich muss bei einem Lokalisierungsziel nicht zwangsläufig der exakte Ankerraum sein. Bericht, Besuch, lokalisierter Fund und Inhaltsbindung getrennt halten. Keine vorgezogene D1b-/G-Implementierung. Kein eigenständiger aktueller Gameplay-Blocker nachgewiesen.

## 4. Bekannte Entscheidungen und Beobachtungen – nicht doppelt beauftragen

- GPT-D-04: XP-Zuordnung bei teilweise überlappenden Zielen bleibt offen. guild.js:776–778 nutzt derzeit eine Ganz-oder-gar-nicht-Entscheidung über fresh.length. Keine eigenmächtige neue XP-Regel; bekannte Fachplanentscheidung in die spätere Restzuordnung aufnehmen.
- S14: Geeignete Starterquest auf dem ersten Brett ist bestätigt; keine dauerhaft erzwungene L1-Jagd. Nicht erneut entscheiden.
- Dungeon-Etagenbindung späterer Anker, Eigentümerfeld für Questobjekte, gesonderter Wissensfakt zum Ankerstatus, optionaler Teilabrechnungs-UI-Knopf: bereits bekannte Grenzen/Entscheidungspunkte. Keine neuen Pflichten aus diesem Review ableiten.
- G-K4: gemischte Ziehungen ohne produktiven Verbraucher; technische Implementierung nicht mit natürlicher Bewährung gleichsetzen.
- T17: dokumentierter Brettsystemprompt 3.071 statt 2.357 Tokens (+714, innerhalb +800), Nutzerteil 346 statt 251. Kompakte/ausführliche Testantworten 606/1.458 Tokens. Keine tatsächliche Provider-Kosten- oder Qualitätsmessung.
- Die im Etappenbericht dokumentierten 21 neuen Tests (6 Ankerkern, 6 Vertrag, 7 Abrechnung, 1 Prompthygiene, 1 D1a-Abnahme) und gemeldeten 81/81 Etappentests werden nicht als eigene Testausführung ausgegeben.

## 5. Fazit und weiteres Verfahren

Die Architektur ist beizubehalten. Es bestehen sieben zusätzliche Befundgruppen (eine P1, fünf P2, eine P3) und eine bestätigte bereits offene P2-Prüfung. Besonders die Besitz-/Identitätsgrenze E12-01 muss gegen den tatsächlich finalen Produktstand geprüft werden. Keine Produktänderung und keine neue Designentscheidung in diesem Review.

Vor einem Korrekturauftrag zunächst alle unabhängigen Etappenreviews 10–13 abschließen, mit Claudes GR2-Befunden sowie dessen tatsächlich ausgeführten Korrekturen am finalen HEAD abgleichen und Ursachen konsolidieren. Erledigte Punkte nicht erneut beauftragen. Offene Punkte nach einer gemeinsamen Restzuordnung gezielt reproduzieren. Technische Abnahme und persönliche Spielfreigabe bleiben getrennt.
