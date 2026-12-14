# Avereth – UI-Experiment: vom Spiellabor zum spielbaren Fantasy-RPG

**Auftrag vom 14.12.2026 · Nutzerentscheidung: ein großes zusammenhängendes UI-Experiment mit hoher kreativer Freiheit, tatsächlicher Implementierung und Agententests.** Keine weitere isolierte Forschungsphase oder allgemeine Fachplanfreigabeschleife. Ziel ist ein installierbarer, überzeugender Experimentkandidat, noch keine reguläre Übernahme.

## 1. Ausgangsstand und Zuständigkeit

- Repository: https://github.com/Mango1331/Claude-AI-RPG-Game
- Reguläre Produktbasis: `experiment/211-openrouter-helper-single-runner`, `bc4de7331ba1bf06d8bac366860411d689489c7f`, Engine 4.3.0-c.6.6.290, Planner plan-c0.9-p03.
- [P03-Abschlussbericht mit abschließendem GPT-GO](AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md#gpt-abschlussreview-der-restkorrekturen--14122026) (Abschnitt GPT-Abschlussreview der Restkorrekturen). Die mechanische Grundlage ist angenommen; persönliche Spielabnahme .290 steht aus. Keine erneute P03-/Architekturserie. Aktive Replay-Referenz 70ccd880, einzelner Protokollbeleg b18-warrior#293.
- Ein ausdrücklich genehmigter temporärer Produktbranch: `experiment/290-ui-stage`, von genau diesem Ausgangscommit anlegen und dort entwickeln. Vor Anlage Remote-HEADs prüfen; existiert der Branch bereits, Herkunft und Fortschritt prüfen und nicht überschreiben. Reguläre Linie und historischer Architekturbranch bleiben unberührt. Kein automatischer Merge.
- Codex führt die Implementierung und koordiniert seine tatsächlich verfügbaren Agenten. Claude und GPT können gepinnte Zwischenstände unabhängig prüfen; keine konkurrierenden Produktänderungen. GPT/Claude-Feedback auf main oder getrennten Reviewartefakten lesen und nach Nutzen bewerten. Nicht auf externe Reviews warten.
- Derselbe Codex-Chat wie beim Abschluss des Claude-UI-Labors kann weiterverwendet werden. Frühere Labor-Checkouts und Daten nicht mit der aktuellen Produktbasis verwechseln.

## 2. Quellen und Rangfolge

Zuerst [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md), [Kanon](../02_DESIGN_KANON.md), [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md), [Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md), kanonisches Register `ideenregister/register.json` und Produktcode am festen Ausgangsstand.

Für die Gestaltung:
- [Nutzerfeedback und sechs angenommene Planungsvorgaben](AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md) sind die maßgebliche jüngste Designentscheidung.
- [Codex-Labor](AVERETH_UI_UX_LABOR_CODEX/README.md), [94 Befunde](AVERETH_UI_UX_LABOR_CODEX/BEFUNDE.md), [Prüfung](AVERETH_UI_UX_LABOR_CODEX/PRUEFUNG.md), [GPT-Gegenreview](AVERETH_UI_UX_LABOR_CODEX/GPT_REVIEW.md), Prototypen und Galerie tatsächlich wiederverwenden, wo sie helfen.
- [Claude Phase I](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md), [Phase II](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md), Registerneubewertung der Phase II, beide GPT-Gegenreviews, [GPT-Inspirationen](AVERETH_HUD_UI_DESIGN_INSPIRATION.md) und zugehörige Artefakte. Keine erneute Vollerhebung der schon bewerteten 205 Ideen/405 Entscheidungen.
- [Alter UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) als Besitzstands- und Schutzquelle. [Endgoal](../08_ENDGOAL.md) als unverbindliche Inspiration, kein Auftrag für einen eigenen Client.
- [P03-Fachplan](AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md) §§7–9 und tatsächlicher Vertrag `src/ui/model/combat_view.js`: combatView, preview, resultView, G20.

Priorität: gültiger Spielkanon/Schutzregeln und neueste Nutzerentscheidungen > bisherige UI-Funktionsabdeckung > Forschungsempfehlungen, Prototypdetail und frühere ästhetische Präferenzen. Ästhetische Alternativen frei ausprobieren und Entscheidungen begründen. Widersprechende alte Vorgaben zu Layout A, passiver Kampfübersicht und fehlender grafischer Attributverteilung durch die neuen ausdrücklichen Entscheidungen sauber nachführen; übrige geltende Schutzregeln nicht still aufheben. Keine pauschale Übernahme aller Laborvorschläge.

## 3. Ziel und Freiraum

Avereth soll sich möglichst wie ein eigenständiges, hochwertiges Fantasy-RPG anfühlen, während SillyTavern die technische Hostumgebung bleibt. Ein integriertes Spielprodukt statt Mockup, UI-Sammlung oder bloßer CSS-Übermalung. Bühne, Karte, Bücher, freier Text und sämtliche bestehenden Spielhandlungen sollen zusammenhängend funktionieren.

Kreativ ausdrücklich erwünscht: eigene bessere Layoutdetails, grafische Varianten, stimmige Bild-/Figuren-/Icon-/Typografiestile, umfangreiche Atlasideen, Animationen, Mikrointeraktionen, Informationshierarchien, verbesserte Bedienung, visuelle Neuerungen; zusätzliche geeignete Bibliotheken oder Technologien bei nachgewiesenem Nutzen und überschaubarem Wartungsaufwand. Designalternativen implementieren, ausprobieren, vergleichen, bei besserem Ergebnis frühere UI-Entwürfe überarbeiten. Kein Mindest-Mockup als Abschluss. Nicht auf einen festen Katalog ästhetischer Muss-Punkte reduzieren. Keine weitere allgemeine Forschung als separaten Vorläufer: Recherche/Designexperimente sind Teil der Entwicklung und fließen in ein funktionsfähiges Produkt ein.

Nur bei echten fachlichen Konflikten (Spielregel, Kostenfreigabe, Datenrisiko, wesentlicher Nutzerentscheidung) eskalieren. Kleine ästhetische Entscheidungen eigenständig treffen; subjektive Alternativen als Wahlmöglichkeit oder kurze Abschlussfrage dokumentieren. Unbegrenzt viele ähnliche Varianten oder Korrekturrunden sind nicht das Ziel. Der Lead beendet eine Etappe, sobald ein überzeugender praktischer Qualitätsstand und ihre Schutzkriterien erreicht sind.

## 4. Feste Nutzerentscheidungen

1. Bühne als Hauptoberfläche, kein Foliant als zweites vollständiges Hauptlayout. Manuell geöffnete Bücher und alternative Leseansicht bleiben möglich.
2. Direkte Kampfsteuerung über Figuren und Bühne, Liste/Tastatur als alternativer Zugang zum **selben** Entwurf, Vorschau, Prüfung und Sendepfad.
3. Feste Lesespalte, bei Bedarf vergrößerbar und einklappbar; echte Narrationslängen prüfen, Freitext immer erreichbar.
4. Grafische Attributverteilung mit Vorschau/Bestätigung zusätzlich zu #assign. Plus-/Minus-Tasten statt kleinen Spinnerpfeilen. Keine Änderung der Progressions- oder Klassenmechanik.
5. Kompakter dauerhafter Grundstatus; übrige Informationen nach Situation, kein überlaufender permanenter Personenbereich. Party-HP/MP/STA dauerhaft lesbar, Zahlen wichtig, bei Abwesenheit nur letzter bekannter Stand.
6. Animation gebuchter Ergebnisse sofort auch während der Narration, etwas ruhiger als Labor, überspringbar und reduzierbar; nie Buchung oder nächste Eingabe durch Animation verzögern. Kein Vorwegnehmen ungebookter Ereignisse.
7. Bestehende ST-Funktionen Edit, Swipe, Regenerate, Stop, Reload und Revision beibehalten und gut integrieren. Kein neues Speicherpunkt-/Wiederbelebungssystem.
8. Questkarten zentral und sehr leicht erreichbar, Fortschritt, Gold/XP soweit bekannt und Abgabe; nicht aus Komfortabbau verstecken.
9. Handel: Plus/Minus, alle Einheiten, direkte Auswahl bei nur einer; keine zusätzliche Bestätigung für die unverbindliche Auswahl. Verbindliche Aktion auf bestehendem Sendepfad.
10. Zwei gleichzeitig nutzbare Musik-/Ambient-Kanäle einschließlich unabhängiger Lautstärke, vorhandene Medienzuordnung und manuelle Kontrolle.
11. Atlas: Unterorte unter ihrem übergeordneten Ort, erst dort aufklappen. Stabile Namen; Art/Funktion unter dem Namen, wenn belegt. Ereignisse und vergängliche Beschreibungen nicht als dauerhafte Ortsnamen. Keine bloße Verschleierung schlechter Ortsdaten und kein neuer Weltumbau; wirkliche fachliche Identitätsfehler getrennt belegen.

## 5. Nicht verhandelbare Schutzgrenzen

- Die Engine bleibt die einzige mechanische Wahrheit. UI ist lesende Projektion und Bedienung der bestehenden Handler. Keine neue Kosten-/Würfel-/XP-/Loot-/Party-/Quest-/Handelsregel, neue Skills, neue Balance oder neue D-Rang-Inhalte. Nur konkrete, notwendige UI-/Host-/Projektions- und Datenvertragskorrekturen in kleinem Umfang auf dem Experimentbranch, mit Beleg und Tests; keine neue allgemeine Enginearchitektur.
- Sichtbarkeit und Wissensstand zentral absichern: keine unbekannten Personen, Ziele, Gegenstände, verborgenen Gegner oder Quest-/Karteninformationen in DOM, Tooltips, Listen, Vorschau, zugänglicher Ausgabe, Animation oder automatisch berechneten Kartengrenzen. Vollständigen Zustand nur für autoritative Engine-Prüfung verwenden, keine gefilterte Ersatzmechanik.
- Ein Entwurf, eine Revision, eine Buchung. Freitext/HUD+Rollenspieltext unverfälscht; Doppelklick, Enter, Stopp und ausstehender Abgleich sicher. Keine parallele Save- oder Eventstruktur, keine automatische Folgebuchung.
- ST 1.19.1 zunächst beibehalten. Kleine Hostanbindung und portable Komponenten; vorhandene ST-Speicher-, Modell-, Medien- und Revisionspfade nicht neu erfinden. Neue UI reversibel deaktivierbar, Rückkehr zur bestehenden Oberfläche. Alte Nachrichten-HUDs erst nach nachgewiesener Funktionsabdeckung im Experiment ausblenden, nicht gespeicherte Inhalte löschen; endgültige Ablösung nach Nutzerfreigabe (MP-F4/ENT-72). Keine Änderung am persönlichen ST-Profil. Nur markierte Sandbox.
- Grafiken vorbereiten oder aus zulässigen Assets beziehen, kein runtime-LLM/Bildgenerator für UI. Bei externen Assets Lizenz/Herkunft dokumentieren, keine fremden Spielgrafiken als eigene kopieren, keine geheimen/privaten Dateien exportieren. Keine unnötigen Online-Abhängigkeiten; bestehende persönliche Medien anschließbar. Fehlende Originalmedien transparent als Ersatz/Fallback kennzeichnen.
- Modellkontingent für Codex und seine verfügbaren Agenten bewusst großzügig nutzen. Keine kostenpflichtigen externen Provideraufrufe, keine OpenRouter-Naturserie oder sonstigen Ausgaben ohne eigene Freigabe. Lokale Mocks, historische Antworten und reale ST-Integration sind Teststandard; keine vorgespielte echte Narration als Live-Nachweis.

## 6. Etappen des zusammenhängenden Auftrags

Die Etappen sind Arbeitsstruktur, keine Freigabeschranken. Nach Teilprüfung und gesichertem Zwischencommit eigenständig weiterarbeiten; Erkenntnisse dürfen frühere UI-Teile verbessern. Internen Plan und Zuständigkeiten kurz festhalten.

| Etappe | Ziel / Abnahme |
|---|---|
| UI-0 · Vorbereitung | UI-Experimentbranch, isolierter Checkout/ST, bestehende Funktionen und Quellen auf heutigen Stand abgleichen. Eine Spielersicht, ein Host-/Sendepfad, modulare Komponenten; Abdeckungsmatrix vorhandener Aktionen, Bücher, Einstellungen und 94 Befunde. Ästhetische Ziele und Testzustände festlegen, Agenten beauftragen. Kein zweiter langer Vorab-Fachplan. |
| UI-1 · Spielrahmen | Installierbare tatsächliche ST-Integration, Bühne als Hauptlayout, stabile Lesespalte, kompakter Status, Freitext/Entwurf, native Generierung/Stop/Revision, Rückfall auf ST. Stabile Layouts bei vielen Figuren und langen Texten. Bestehende Bedienung abdecken. |
| UI-2 · Kampf | P03-Sichten verwenden, räumlich nachvollziehbare Figuren links/rechts/gestapelt, Bewegung/Angriff/Band/Anker/Initiative/Deckung/Wirkung, solo/Party/Helfer, lesbare Pools. Animationsregie aus gebuchten Records, kontrollierte Effekte, kein eigenes Kampfsystem. Vollständige G20-Integration einschließlich direktem Eintritt eines neu angegriffenen Außenstehenden und neuem Partyteilnehmer; fehlende autoritative Eintrittsbelege gezielt ergänzen. |
| UI-3 · Atlas & Welt | **Besonderer kreativer Schwerpunkt**. Welt-/Regions-/Ortskarte, Reisewege, Zoom und Übergänge, bekannte Orte/Unterorte, Questbezug, Ortschronik, Dungeonübersicht, Suche und schnelle Navigation. Grafisch ambitioniert: mehrere visuelle Ansätze praktisch vergleichen; Karte darf wie ein echter Fantasy-Atlas wirken. Nur belegte räumliche Beziehungen und vorhandene Kartenanker als Fakten; schematische/illustrative Anordnung kenntlich, deterministisch und ohne Buchung. Keine erfundenen Koordinaten, Straßen, Orte, Entfernungen oder Zugangsrechte als Spielwahrheit. Unbekannte Räume nicht aufdecken. |
| UI-4 · Charakter & Personen | Ausrüstung, Inventar, Gegenstände, Charakterwerte, grafische Verteilung, Skills, Passive, Klassenentwicklung und Entscheidungen, Party, Helfer, Personen, Chronik und Wissen; vorhandene Interaktionsmöglichkeiten erhalten. Zustände, Voraussetzungen und Fortschritt gut erkennbar. Keine neue Skilltree-Mechanik. |
| UI-5 · Gilde, Handel, Aufträge | Besonders häufige Spielerpfade optimieren: Rang, Brett, Annahme, laufende Aufträge, Fortschritt und Abgabe, Preise, Angebote, Gegenangebote, Mengenwahl, Bestätigung und Ressourcen. Bekannte XP-/Goldwerte, keine Prognose erfinden. Schnelle wiederholte Bedienung, klare Verweigerungen. |
| UI-6 · Kreative Verfeinerung | Stil, visuelle Assets, Übergänge, Audio, Animationen, alternative Atlas- und Kartenregie, Informationsdichte und Komfort. Konkrete Vergleichsproben und Screenshots. UI-Bibliotheken/Technik nur bei tatsächlichem Nutzen, keine großflächige unnötige Umstellung. Neue rein visuelle Ideen sind willkommen. |
| UI-7 · Agenten-Spieltests | Unabhängige Agenten bedienen die echte Oberfläche in der isolierten ST-Umgebung; freie und gezielte Pfade, unterschiedliche Nutzerprofile. Nicht nur Testcode bewerten. Echte Klick-/Tastaturfolgen, Screenshots, Erwartung, beobachtete Wirkung und Buchungsnachweis. |
| UI-8 · Verbesserungen | Konkrete Agentenbefunde einarbeiten, konkurrierende Ideen vergleichen, unnötige Komplexität entfernen. Erneute gezielte Bedienproben der geänderten Bereiche; nicht jeder Vorschlag muss umgesetzt werden. |
| UI-9 · Abschluss | Eine angemessene Gesamtprüfung auf festem Kandidaten, Replays gegen aktive Referenz, isolierte ST-Abnahme, Revisions-/Wissens-/Medien-/Performanceproben, Installation und Rückfall dokumentieren. Bericht, Galerie, bekannte Grenzen und Fragen für persönlichen Test. Kein Merge. |

## 7. Agentenarbeit und Qualität

Nutze verfügbare Agenten großzügig sowohl bei Entwicklung als auch bei Tests. Mögliche Aufteilung: Lead Designer/Integrator; Atlas-/Karten-Spezialist; Combat-/Motion-Designer; UI-/UX-Spezialist; Host-/Save-/Sicherheitsprüfer; RPG-Spieler (Taktiker, Gildenabenteurer, Entdecker); unabhängiger kritischer Designer. Agenten dürfen bessere Lösungen vorschlagen und in getrennten Worktrees oder klar abgegrenzten Modulen entwickeln; Lead integriert. Keine parallelen Änderungen derselben Dateien. Verfügbare Agentenfunktionen tatsächlich nutzen und belegen; falls Umgebung keine Subagenten unterstützt, offen ausweisen und unabhängige Prüfdurchläufe als Ersatz kennzeichnen. Keine erfundenen Agentenrollen/-ergebnisse.

Testpfade als echte kleine Spielsitzungen, z. B. Charaktererstellung → Gilde → Auftrag → Reise → Begegnung → Kampffortschritt → Rückkehr/Abgabe → Handel/Attributverteilung; Gruppe mit Hild/Dole, Gegner auf beiden Seiten, Flucht/Tod, Lager/Inventar, Dungeon, lange Ortsliste, mehrere Quests, viele NPCs, sehr lange Narration. Tests mit verschiedenen Eingabeweisen, nicht nur den idealen Klickpfad. Vorherige Originale und eigene echte lokale Mechanikzüge unterscheiden; Mocks als Mocks beschriften. Zusätzlich gezielte Sichtbarkeits-Gegenproben mit identischer Spielersicht und anderem verborgenem Zustand. Screenshots/Galerie nicht als Ersatz für tatsächlich nutzbare Oberfläche. Agenten bewerten auch Freude, Orientierung, Lesbarkeit, Klickaufwand, Atmosphäre und störende Wiederholungen, nicht nur Pass/Fail.

Desktop und schmale Fenster ab 760 px priorisieren; kleinere sinnvoll nutzbar, Zoom und Tastatur/Screenreader berücksichtigen, keine eigene Smartphone-Neuentwicklung erzwingen. Lange Sitzungen, DOM-/Speicherwachstum, Bild-/Audio-Fallback und UI-Latenz bei verzögerter Narration/Extractor prüfen. Keine künstliche Renderblockade durch Effekte.

## 8. Test- und Sicherungsstrategie

Je Modul/Etappe relevante Rot/Grün-/Browserproben. Vor umfangreichen Läufen Zwischenstand committen, regulär pushen und HEAD verifizieren. Keine Vollsuite nach jeder optischen Änderung; keine erneute Architektur-/P03-Naturserie. Im Abschluss Release-/Batch-/Modern-/isolierte ST-Prüfung entsprechend 01 und docs/TESTS.md; bestehende P03-Protokollannahme berücksichtigen, neue tatsächliche Zustandsunterschiede einzeln erklären und nicht still akzeptieren. Keine ungeprüfte Referenzfortschreibung. Revisions- und Doppelsendeschutz mit realem ST und lokalem Mock. Fehlende Browser/Assets/Hostfunktionen ausdrücklich benennen; keine echte Modellantwort behaupten. Keine private Installation.

## 9. Dokumentation und Fortsetzung

- In `recherche/AVERETH_UI_EXPERIMENT/` auf main kompakte Fortschrittsdatei (START/Etappe, getesteter SHA, Abdeckung, offene Aufgaben, nächste konkrete Schritte, Agentenberichte) und ausgewählte Screenshots/Belege pflegen. Nicht täglich gesamte Projektdokumentation umschreiben. Bei Kontingent-/Kontextgrenze nutzbaren Zwischenstand sichern und klaren Fortsetzungsvermerk hinterlassen.
- Abschluss auf main: `recherche/AVERETH_UI_EXPERIMENT_ABSCHLUSS.md` mit Produktcommit, tatsächlicher Installation in Sandbox, Bedienung/Shortcuts, visueller Galerie, getesteten Pfaden, Agentenbefunden und Entscheidungen über verworfene/übernommene Ideen, technischem Diff, Risiken, offenen Nutzerentscheidungen und Testnachweisen. Gepinnte Links auf Produktstand.
- Registerpflege: die sechs bereits beschlossenen UI-Vorgaben und dadurch teilweise abgelösten alten Beschlüsse korrekt als Nutzerentscheidungen nachführen, keine Laborvorschläge zu Nutzerentscheidungen erklären. Quelle `ideenregister/register.json`, Ansichten mit `python3 -I ideenregister/register.py --schreiben` regenerieren und prüfen. Implementierung nur als Experimentstatus, keine generelle Freigabe; ästhetische neue Ideen und tatsächliche Auswahl als Vorschläge/Experimentergebnisse kennzeichnen. Kanonstatus bei Etappenabschluss mit dokumentierter Nutzerentscheidung abgleichen. Keine historischen Quellen löschen.
- Am Ende unabhängiger GPT-/Claude-Gegenreview und persönlicher Usertest. Reguläre Übernahme oder endgültige Alt-HUD-Ablösung nur nach ausdrücklicher Nutzerentscheidung.

**Leitgedanke:** Das funktionierende .290-Grundsystem nicht erneut grundsätzlich hinterfragen. Jetzt großzügig in eine zusammenhängende, attraktive, tatsächlich bedienbare Fantasy-Spieloberfläche investieren, insbesondere in den Atlas. Die beste Lösung kann anders aussehen als das Labor – die Spiellogik und Spielerhoheit bleiben.
