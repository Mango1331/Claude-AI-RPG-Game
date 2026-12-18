# 8 · Fachplan für Klassen, Fähigkeiten und Zustände

[Übersicht und Gegenreview](README.md) · [Messvertrag](07_BEWERTUNG.md) · [ursprünglicher Plan M0–M10](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ff5fd7c2382a9c6a0036cfa610f1e0c1807578c8/recherche/AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md)

**Planungsstand nach FAEH-GPT-01 bis 06.** Grundlage A0 .311 `5beeb9e7`. Vier Arbeitspakete bis zur gemeinsamen F/E-Runde. Umsetzung und Übernahme brauchen einen gesonderten Auftrag und Gegenreview. Keine Änderung von Kanon, Preisen, Schadenswerten, Schwellen oder Chancen durch diesen Plan.

## 1 · An den gemeinsamen Simulator anschließen

**Einstieg.** Zuerst [Taktik E1](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md#3-etappen) nutzbar machen. In `avereth-engine/tools/sim/tactics/` vorhandene Fälle, Gateway, Runner, Informationsstufen und Ausgabe verwenden. Nur die Auswertung um fehlende Bezüge zu Technik, Ausrüstung, Klasse und Effekt ergänzen. Das Kampflabor baut die Situation auf. Keine eigene Kampfberechnung oder neue Archivauswertung.

**Erstes Ergebnis.** Einen vorhandenen Ward gegen den legalen direkten Angriff vergleichen. Dieselbe Ausgangslage und denselben Startseed verwenden. Gegner vor der ersten Wahl mitführen. Sichtbarkeit, Bezahlbarkeit, Wahl, Ablehnung, Ersatz, Ausführung, Absorption und HP am nächsten eigenen Entscheidungspunkt sowie am Ende getrennt berichten. Die [Wolfsprobe](02_SPIELPRAXIS.md#wie-lange-hilft-ein-schild) ist eine Kontrolle für beide Zeitpunkte. Ein zweiter Fall erlaubt eine andere Folgeentscheidung, etwa Rückzug. Scheitert die Kreuzprobe Kern gegen Spielzug, den betroffenen Kernpfad bis zur Klärung ausschließen.

**Abhängigkeit.** [E2](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md#3-etappen) misst F/E unverändert mit produktiver KI. Nach E1 können die kleinen Proben aus 2 und 3 auf `experiment/class-skill-development` parallel zu E2 vorbereitet werden. Keine Expeditionsmatrix als Vorbedingung. Die Vergleichsbasis bleibt frei von Versuchsinhalt.

## 2 · Eine kleine Effektbasis für F und E

**Reihenfolge.** In `content.js`, `skills.js` und `skill_composer.js` nur erlaubte Definitionen, Ziele, Bedingungen, Zeitpunkte und Operationen zulassen. In `combat.js` die bestehenden Effekte um Zieluhr, Konfliktgruppe, Ursache, Verbrauch und Endgrund ergänzen. Schutzeffekte behalten ihre bisherige Quelluhr. `passives.js` verrechnet weiterhin Werte und Grenzen. Fähigkeiten, Gegner, Klassenmerkmale, Passive und Gegenstände nutzen dieselben [Bausteine](05_ZUSTAENDE.md#gemeinsame-bausteine-für-alle-quellen). Gemeinsamer Abschluss für HP, Niederlage und Urheber. `persistCombat` und Fold speichern einmal, `endEncounterEvents` und der Spielzug rechnen XP und Beute ab.

| Schritt | Enger erster Umfang | Kriterium für die spätere Abnahme |
|---|---|---|
| F · Schnitt | Blutiger Hieb, echte Wunde, Abbinden, eigener Verband | Vollabsorption oder ungeeigneter Körper verhindert die Blutung. Sonst ein Impuls am nächsten eigenen Zugende. Selbsthilfe kostet die Hauptaktion, Materialeinsatz im Versuch die Nebenaktion. |
| F · Übertragung auf zwei weitere Quellen | Giftklinge mit Dosis, Feuerball, gezielte Antworten, Nachglut als erste Passive | Gift setzt Stoffwechsel voraus. Brand braucht brennbare Oberfläche. Innere Folgen umgehen spätere Barrieren, Brand prüft sie. Nur aktive Löschung bei Nachglut erstattet begrenzt tatsächlich gezahlte MP. Kein Stapeln oder Auffrischen durch zweite Quelle. |
| E · Vertiefung | Zeitlich begrenzte Regeneration, Schwächung und einfache Hemmung. Frostprojektil, Donnerschrei und Schattenschritt als erste Klassenbeispiele | Schaden vor Heilung, Tod stoppt Folge. Schwächung einmal pro Aktion. Schritt bleibt legal. Aderknoten später als eigene Variante, Schritt und Zugende verbrauchen denselben Impuls. |

**Spielbarkeit.** Auf F Gefahren einzeln einführen. Kurzer englischer Hinweis, Fälligkeit, bekannte Gegenwehr und Einsatz im vorhandenen HUD. Kein Pflichtkauf. Normale Monster überwiegend mit Standardangriff ohne MP/STA. Eine passende Giftquelle genügt. Gegenproben mit Personen-NPC, Gefährten, magischem Wesen, Elite und Boss. Eignung und Widerstand je Wirkung. Gegneroptionen und temporäres NPC-Inventar mit [Taktik E4](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md#3-etappen) nach der Baseline vergleichen. Verhalten nach Wissen und Profil in der KI. Erzähler und Animation buchen nichts.

**Stoppfälle.** Verschobene Ward-Dauer, Tod vor möglicher Gegenwehr durch die neue Folge, doppelte Dosis, verbrauchtes Item als Beute, erneute Impulse nach Ende oder Wiederladen. Eintritt, Reinigung, Tod, Flucht und Kapitulation vor und nach Fälligkeit prüfen. Erfolgreicher Ausstieg beendet lokale Folgen, gescheiterte Flucht lässt den Zug regulär enden. Revision entfernt auch Folge, Beitrag und Belohnung. Keine Weltverletzung.

## 3 · E-Angebote korrigieren und individuelle Entwicklung ermöglichen

**Zuerst die bestehende Auswahl.** `feats.js` und `class_growth.js` trennen Disziplin und belegte Wirkung. Bei Angebot und Annahme die Eignung ohne ablegbare Ausrüstung prüfen, den Zusatznutzen im aktuellen Set separat zeigen. Mechanisch gleiche Ergebnisse zusammenführen, dann priorisieren und kürzen. Qualitative Merkmale brauchen eine validierte Änderung einer legalen Handlung. Im Entwicklungsfenster Anlass, betroffene Handlung, effektiven Vorteil und Verzicht nennen. Mindestens eine weitere sinnvolle Wahl anstreben. Bei fehlender Alternative Aufschub ermöglichen, keine Zwangsmischung. Erworbene Evolutionen und offene Entscheidungen erhalten.

**Dann ein qualitativer Versuch.** [Fernwirker und Brecher](03_ENTWICKLUNG.md#e--zwei-sinnvolle-angebote-aus-derselben-spielweise) am U31-artigen Profil vergleichen. Weitere Kontrollfälle sind Ward-Magierin, Krieger, beweglicher Schurke, leere Munition, echter Hybrid und ausgeschöpfte Boni. Keine Martial-Vergünstigung als magische Vertiefung. Eine nutzlose zweite Option zählt als Lücke. `ember_v1` mit und ohne Rare-Arcane sowie vor und nach ID-Wechsel prüfen. Exakte Bindung anzeigen, Familienbindung nur bei ausdrücklich erlaubten Nachfolgern. Keine Cap-Anhebung.

**Lernen.** In `growth.js`, `skill_growth.js` und `passive_growth.js` reguläre PP, LP und Steine erhalten. [Lehre, Buch, Beobachtung, Experiment, Leistung und Fund](03_ENTWICKLUNG.md) können denselben freigegebenen Weg eröffnen. Als erste freiwillige Signatur Brennschrift an einer bekannten Lance erproben. Spätere Umarbeitung löst die alte Variante ab. Kein weiterer Pflichtkampf und keine allgemeine Technikgrenze. Abnahme mit regulärem Erwerb ohne Signatur, Aufschub, Ablehnung, Quellenwechsel, Doppelbeleg und Rücknahme. Vier Passivplätze und bestehende Qualitätsprüfung erhalten. Rettung und Kontrolle zunächst nur messen, O-B1 getrennt entscheiden.

## 4 · Gemeinsam kalibrieren

Die [Übergabe](07_BEWERTUNG.md) nutzt Taktik E2, gezielte E3-Fragen und relevante E4-Vergleiche mit [Wirtschaft W8](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md), [Reise §5](../AVERETH_REISESIMULATION/01_FACHPLAN.md), Ausrüstung und Progression. Für jede freizugebende Änderung einen gepaarten Vergleich mit tatsächlichem Aufwand, Endergebnis, Wissensstand und Unsicherheit vorlegen.

- Solo und ein bis zwei Gefährten zuerst. Größere Gruppen stichprobenartig. Gleiches Punktebudget, besonders STR und PER. Folgebegegnung ohne Gratiserholung, echte Lernzeit, Gold, Vorräte und Empfänger.
- Bei fehlender Gelegenheit zunächst Quelle, Reichweite oder Sichtbarkeit prüfen. Bei schlechter Wirkung trotz guter Gelegenheit den verlorenen Zug und die Gegenwehr untersuchen. Zahlen erst nach dieser Trennung vorschlagen.
- Keine Freigabe bei unklarer Buchung, verdecktem Wissen oder ungekennzeichneter Ersatzschätzung. Gezielte Mechanik-, Save- und Revisionsfälle zum jeweiligen Produktauftrag gemäß [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md). Lange Simulationen bleiben außerhalb der Release-Suite.

**Danach gesondert.** D erweitert Gegneroptionen, angekündigte Unterbrechung, Gegenangriff, komplexe Kontrolle und Schutzübergabe mit Leihlicht oder Glasbrief. C erprobt [eine Operation an einem Übergang](06_FIGUREN_UND_FELDSCHLACHT.md) mit persönlichem Gefecht und Übersicht. Eine Wirkung wird genau einmal gebucht. B–S bleiben offen.
