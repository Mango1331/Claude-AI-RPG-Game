# Avereth – GPT-Gegenreview der UI-/UX-Designforschung II (Zwischenstand)

14.12.2026 · **Forschungsreview, keine technische Produktabnahme oder Designfreigabe.**

Referenz: main und Claude-Branch 2bc93b88; Produkt .289 / 9bef629d. Bericht [Phase 2](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md), [Fortsetzungsstand](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md). Remote-Vergleich 51130015..2bc93b88: 142 geänderte Dateien, ausschließlich Phase-2-Forschungsmaterial und Forschungsindex. Entwicklungsbranch unverändert.

Prüfumfang: Hauptbericht (Schwerpunkte Kap. 0–2, 4–9), Fortsetzungsstand mit Befundliste, README, statische Stichproben an Prototypcode, Bauskript, Klickprüfung und produktiver Aktionsvalidierung. Keine eigene Browserausführung, keine erneute Faltung aller Originale, keine Sichtabnahme aller 29 Bilder, keine unabhängige Vollprüfung aller Registerbewertungen und externen Quellen. Die 19 Klickläufe, Zeiten, Zahlen und Agentenbewertungen sind Claudes Berichte, soweit nicht ausdrücklich am Code gegengeprüft.

## 1. Urteil

**GO für Fortsetzung der Forschung und persönlichen Vergleich der isolierten Prototypen. Kein GO für Produktintegration.** Der gesicherte Zwischenstand ist substanziell und erfüllt den wesentlichen kreativen Folgeauftrag. Die 94 Schlussprüfungsbefunde sind überwiegend Text-, Konsistenz- und Kennzeichnungsfragen, nicht 94 Produktfehler. Claude hat den Abbruch korrekt dokumentiert und den offenen Stand erhalten. Keine Verpflichtung, sämtliche Befunde vor dem nächsten Designexperiment zu beseitigen; wichtige Tatsachen, Wissensgrenzen und echte Aktionsunterschiede müssen allerdings stimmen.

Besonders bedeutsam: X1 und X4, echte .289-Engine im Browser ohne ST, mit aufgezeichneten Zügen und eigenständiger Buchung ausgewählter Aktionen über prepareGenerationAsync (Quellpfad in werkzeuge/views.mjs). Das ist eine tragfähige Forschungsbasis für ein späteres privates eigenständiges Spiel, aber kein vollständiger Client: freie neue Texte, neue Erzählung/Weltabgleich, persistente Spielstände, Edit/Swipe/Revision, Hostintegration fehlen. Ein eigener Client ist weiter Fernziel; keine jetzige Ablösung von ST. Kein Aufwand für Veröffentlichung oder hypothetische fremde Nutzer.

## 2. Designbewertung

Die Synthese „Avereth-Proszenium“ ist der überzeugendste bisherige Forschungsansatz: feste Orientierung, wechselnde Spielbühne, eigene ruhige Lesefläche, situative Bedienung und Bücher. Ich stimme der Rücknahme der produktiven A+-Zwischenstufe zu. A+ als Vergleich oder Rückfall bleibt sinnvoll, ist aber keine vorgeschriebene Produktstufe.

- **Kampf:** klickbare Gegner, Skillwahl, Reichweiten-/Kostenanzeige und gebuchte Effekte sind starke Spielgefühl-Hebel. Claude hat recht: mehrere Bedienzugänge (Figur, Liste, Tastatur) sind nicht mehrere Spielmechaniken, sofern sie denselben Entwurf und dieselbe Sendestrecke verwenden. Ein-Zug-Kampf als kurze Vignette, längerer Kampf mit eigener Bühne, ist eine besonders gute Idee. Partylinie nicht gezeichnet; P03 bleibt getrennt. Keine Ableitung exakter 2D-Geometrie aus Bändern.
- **Narration:** feste Lesespalte und optionaler Kino-Modus statt erzwungenem Absatzblättern. „Überflieger“ attraktiv, aber Suche/Jagd/Fährten und Weltabgleich können wichtige Informationen nur im Text enthalten. Erster Absatz allein ist kein garantierter Informationsersatz; leichtes vollständiges Lesen/Expandieren ohne extra Sendeschritt. Keine neuen Modellaufrufe für Zusammenfassung.
- **Alltag:** Handel, Gildenbrett, Charakterentwicklung, grafische Erstellung, Bücher und Phasenleiste sind wichtige Fortschritte. Keine Notwendigkeit alle Menüs gleich groß zu machen. Jeweils die häufigen Aktionen testen, nicht die Vollständigkeit einer Knopfsammlung.
- **Karte:** sinnvoll als Spielerwissensatlas; radiale Form und alle Wege zugleich weniger überzeugend. Das ist ein Befund über derzeitige Daten und diese Prototypen, kein Verbot einer späteren schönen grafischen Karte. Nutzerziel 2D-Karte bleibt offen.
- **Atmosphäre:** lokale Medien einbindbar, aber kein echter Stiltest vor den vorhandenen Bildern (X21/6.6). Die Bilder waren ursprünglich Füllung neben Text. Bühne mit existierenden Ortsbildern, ohne Bilder und mit gezielter Kulisse vergleichen. Figurenstil, Hintergrund, Größenverhältnis, Kontrast, Zuschnitt, Musikwechsel und kurze Effekte an derselben Szene ausprobieren. Silhouetten sind Platzhalter; keine Massenproduktion von Assets vor Stilwahl. Musik/Ambience erhalten, vorhandene Zwei-Kanal-Regel respektieren oder ausdrücklich neu entscheiden. Tatsächliche Anzahl unterschiedlicher Bildmotive nicht per gleicher Bytezahl behaupten.

Die Jury besteht aus Agenten, nicht aus echten Spielern; ihre Präferenzen sind Ideen, keine Nutzerfreigabe. Der Nutzer sollte die vorhandenen Prototypen selbst ausprobieren, bevor E1–E25 als feste Fragen beantwortet werden.

## 3. Registerneubewertung

Großer Fortschritt gegenüber Phase 1: laut Bericht 205 Einträge, 110 gesondert bewertete historische Entscheidungen und weitere 405 gesichtete Registerentscheidungen. Die acht Kategorien summieren sich auf 205 (41 wichtiger, 22 einfacher, 7 Ersatz, 1 in heutiger Form entbehrlich, 0 automatisch erfüllt, 11 unverändert, 88 außerhalb UI, 35 nicht UI-relevant). Das sind Bewertungskategorien, nicht Arbeitsaufträge. Die Neubewertung enthält laut §2.7 noch 53 Prüfvermerke, MON-08 nicht nachgeprüft, offene Detailbelege. Nicht pauschal in das kanonische Register übernehmen.

Wichtig für den Nutzer: „automatisch erfüllt = 0“ ist keine Widerlegung der Idee einer umfassenden UI. Sieben Altformen sollen ersetzt werden, zahlreiche alte Einzelprobleme können beim selben Umbau gelöst werden. Unterscheide bei der späteren Auswahl: gleiche Funktion in besserer Oberfläche (kein separater Patch), wirklich entfallener Bedarf, verbleibende Funktion, unabhängige Mechanik. UI-22 als alter Restpunktekatalog nicht blind komplett reimplementieren; nur noch relevante Anforderungen in den späteren Fachplan. Keine neue TECH/PROZ-Vollrevision als Vorbedingung der UI. Statuskorrekturen unabhängig vom Design behandeln, Experimentstand nicht als regulär übernommen ausgeben.

## 4. Prioritäre Gegenbefunde (zusätzlich zu Claudes dokumentierter Schlussprüfung)

### GPT-UI2-01 – Falsche Gleichheit bei aufgezeichneten Aktionen (konkret im Prototyp)

prototypen/js/kern.js sameAsRecorded (um Z. 97–107): Vergleich verwendet eine flache Liste kind, skill, target, offer, quest, to, move, dir, rank, band, rows, stealth. Es fehlen insbesondere steps (phase), approach/move_target, object, surrender/accept/together etc. kampf.js (Z. 94–102) erzeugt für Haupt- plus Nebenaktion {kind:'phase', steps:[...]}; Produkt action_input.js validatePhase (Z.124 ff.) prüft gerade die geordnete Liste der zwei Schritte. Damit können zwei unterschiedliche phase-Auswahlen als gleiche aufgezeichnete Aktion gelten, wenn die sonstigen flachen Felder fehlen. AV.act (Z.120 ff.) übernimmt dann die alte Originalantwort samt Ereignissen statt die neue Wahl zu buchen. Entsprechend bei gleichem Angriff mit anderer Annäherung. Das untergräbt X4 und den Vergleich von Bedienvarianten; kein Produktfehler.

**Empfehlung:** Für die nächste Prototyprunde vollständige semantische, kanonische Auswahl vergleichen (nur technisch erzeugte IDs/Revisionen ausnehmen, nicht Spielparameter). Im Zweifel nie auf Original folgen, sondern neue Wahl über Engine, Narration/Weltabgleich offen lassen. Gegenprobe: gleiche Hauptaktion, andere Nebenaktion/Reihenfolge; Angriff mit und ohne Annäherung; anderer Gegenstand gleicher Art. Keine komplizierte eigene Interpretation von Freitext, kein Produktpatch.

### GPT-UI2-02 – Klickprüfung misst noch keine vollständige Funktionstreue

Kap. 9.5 ist korrekter als die Kurzfassung: nur drei harte Prüfungen, übrige Abläufe protokolliert. Im Skript werkzeuge/klickpruefung.cjs (Ende) werden Exceptions je Fall gefangen, als ✗ ausgegeben, danach browser.close; kein gesammelter Fehlerstatus/exitCode. Auch Konsolenfehler werden ausgegeben, ohne den Lauf insgesamt fehlschlagen zu lassen. Das ist ein brauchbarer Smoke für Forschungszwecke, keine 19/19 fachliche Abnahme. Für entscheidungsrelevante Hauptpfade wenige gezielte Erwartungen ergänzen (richtige Wahl, Buchung, Betrag, Ziel, offene vs. aufgezeichnete Antwort), Fehlerausgang eindeutig. Keine vollständige Produkt-Testmatrix nötig.

### GPT-UI2-03 – Ehrliche Spielersicht weiterhin nicht abgeschlossen

views.mjs combatView filtert Figuren und Initiative nach scene.concealed; outcomeOf entfernt die Rechenweg-steps, gibt aber started, next, board und sämtliche records weitgehend ungefiltert weiter. kampf.js K.strip/K.play verwendet started.order sichtbar (Z.197/304). Daher ist ein gefiltertes Figurenmodell noch kein Nachweis einer gefilterten Ereignis-/Animationsanzeige. Zusätzlich gibt checkSelection preview komplett aus. Prüfen, ob bekannte, rechtmäßig enthüllte Akteure in Ereignissen verbleiben, wirklich verborgene nicht über Log, Reihenfolge, Phasen oder Vorschau verraten werden. Keine pauschale Entfernung von Ereignissen, durch die ein Gegner tatsächlich enthüllt wird. Nicht behaupten, dass das beobachtet wurde; statischer Prüfbedarf, kein neuer bestätigter Produktbug. Claudes T0/7.4 (Rollen-/Namensdarstellung im Handel) und P0/P1 sind für die spätere Produktintegration relevant, nicht Grund für sofortige weitere Korrekturen am laufenden .289-Test.

### GPT-UI2-04 – Modell-/Persistenzgrenzen und echte Medien

Die echten Buchungspfade sind belegt, der vollständig funktionierende ST-Rahmen ist bislang nur eine Quelltext-Hypothese. Browser-Prototyp verwendet einen ablehnenden Modellstub und lokale UI-Einstellungen; „0 ausgeführt“ ist nicht „keine angefordert“. AV.send erlaubt nur identischen aufgezeichneten Freitext. Bei neuer Wahl fehlen Erzählung und Weltabgleich; dies im persönlichen Prototypvergleich erwarten, nicht als UI-Fehler behandeln. Feste Lesespalte, alternative Darstellungen, Übergänge und Swipe/Stop/Edit/Regenerate erst in isolierter Hostprobe verifizieren. Die 29 Bilder sind teilweise alt; nur aktuelle lauffähige Varianten entscheiden lassen.

## 5. Umgang mit Claudes 94 Befunden

Die dokumentierte Schlussprüfung nicht verwerfen, aber priorisieren:
- **Vor dem nächsten aussagekräftigen Designvergleich:** tatsächliche Auswahl und Replay (UI2-01), sichtbare Wissensgrenzen, eindeutig echte vs. Demo-Anzeigen, funktionale Smoke-Erwartungen für Hauptpfade, ehrliche Angaben zu nicht gebauten Funktionen.
- **Mit der nächsten Experimentphase:** echte Medien/Stiltest, echte Zugzeiten und Lese-/Wartefluss, zweite Kampfsituation/Party erst wenn sinnvoll, Host-Experiment für echte ST-Anbindung, UI-21 Revision und sichere Entwürfe. Große Momente ohne Pflichtwartezeit.
- **Bei der Berichtskonsolidierung:** veraltete Screenshots ersetzen, Begriffe/Zählungen/Quellen berichtigen, offene UI-Entscheidungen vollständig und eindeutig ausweisen. Keine weiteren Prüferketten allein um kleinere Textfehler abzuarbeiten.
- **Später, nach Auswahl:** Registerpflege, Produkt-Wissenslecks und historische Smokes getrennt bewerten; keine Änderungen an .289 im laufenden User31, keine Produktmechanik und keine bezahlten Aufrufe.

## 6. Empfehlung für die nächste Phase

1. Nutzer probiert den gespeicherten Stand über prototypen/index.html aus (kompletten Ordner lokal, nicht einzelne HTML-Datei; Chromium getestet). Feedback besonders zu Kampf, Vollbildrahmen, Narrationsplatz, Handel/Beute, Karte und Erstellung; eigene Medien testweise laden.
2. Claude konsolidiert den wichtigen Rest, ohne den Forschungsbericht zur Endlosschleife zu machen. Zwei oder drei überzeugende erlebbare Varianten mit gleichem Szenario statt immer neue textliche Visionen. Weiter kreative Freiheiten, keine endgültige Auswahl.
3. Isolierter Stil-/Ablauftest mit echten Hintergründen und vorbereiteten Effekten; Spielgefühl und Klickaufwand vor Statistik. Danach isoliertes ST-Rahmenexperiment mit echter Chat-/Composer-Verbindung. Nicht vorab A+ produktiv implementieren.
4. Erst dann kompakte Nutzerentscheidungen zu Rahmen, Kampfbühne, Narration, Medien/Stil, den wichtigsten Komfortfunktionen und Revision. 25 Fragen nicht alle jetzt einzeln abstimmen. Technische Architekturannahmen nur dort verbindlich machen, wo sie zur gewählten Form nötig sind. P03 und Produktfreigabe gesondert.

**Fazit:** Die Forschung ist weit genug, um die Oberflächen wirklich zu erleben. Der größte nächste Erkenntnisgewinn liegt nicht in einer weiteren Vollerhebung des Ideenregisters, sondern in persönlichem Spielen mit den Prototypen, visueller Verfeinerung und einem begrenzten realen ST-Integrationsexperiment. Der Zwischenstand ist wertvoll und sicher gespeichert; kein Bedarf an weiterer Produktkorrektur allein aufgrund dieses Reviews.
