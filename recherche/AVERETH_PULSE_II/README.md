# Avereth · PULSE II

Experiment auf [experiment/pulse-ii](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/pulse-ii/avereth-engine). Keine Entscheidung über A0. Zur Übernahme gehören ein unabhängiger GPT-Gegenreview und die Nutzerentscheidung.

## 1 · Bestandsaufnahme

Remote zu Beginn am 18.12.2026 · main `20bad54f380f745ce7289c1b31f51005137894e5`, freigegebenes A0 .313 `6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9`, Adventure Simulation Lab `9edd867e21a6c80e6360173b8bf1dad5aaf1c707`. Der Experimentbranch wurde von diesem A0 abgezweigt. Der lokale Dokumentationsstand .295 war überholt.

- `src/v4/pulse.js` prüft Ausschlüsse und Chance. Auf kartierten Wegen liefert `road_exposure.js` je 45-Minuten-Intervall einen Kandidaten in (Start, Ende]. Nur tatsächlich erreichte Fenster zählen im Fold (`domain.js`). Ein Zug hat eine primäre Entscheidung. Bei Gefahr oder versperrendem Hindernis endet die Vorhersage. `routes.js` und `world.js` besitzen Passage und Zeit. Rast, Wache und Dungeon haben eigene Schutzregeln.
- Sieben grobe Arten steuern bisher Halt und Schutz. Die meist ortsunabhängigen Anregungen aus `rules.pulse.cues` enthalten unter anderem Handel, Spur und Streit. Bei Gefahr bleibt die Gruppe weitgehend dem Erzähler überlassen. Die erste lokale Art am Weg ist bisher ein möglicher Hinweis.
- `geography.js`, `habitats.js` und `population.js` verbinden 98 Landschaften, 392 Teilgebiete, Jagdprofile und gebuchte Vorkommen. Auf der Straße darf nur ein besuchtes Habitat eine benannte Population liefern. Eine Gebietsdurchfahrt erteilt kein Wissen. `hint_slot.js` führt bekannte Figuren mit versionsgebundenem Anlass wieder ein. Keine zweite Personendatei.
- Aus [Questfamilien](../AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) übernehmen wir die Kombination aus Voraussetzung und spielbarer Situation. [WELT-34](../../ideenregister/REGISTER.md#welt-34) bleibt Zukunftsmusik. Ein Gespräch stiftet keinen Krieg oder politischen Zustandswechsel.
- [journey](../AVERETH_ADVENTURE_SIMULATION_LAB/04_REISE.md) ruft bereits `roadPulse` auf, wählt Gegner danach noch per Labortabelle. Hier sollen aus derselben Produktentscheidung auslesbare Daten entstehen. Das Labor bleibt unberührt.

**Gesichert** · `5cfe65bf13ea60d261169fe046b2b3cc8fab59e6`. Referenz über 504 Reiseanfänge (7 echte Wege × 3 Uhrzeiten × 24 Seeds), inklusive ruhiger Reisen. Vergleich der Minuten, Fenster, Grobarten, primären Chance, Wurf, Tagesphase und Halte. `npm run test:quick -- pulse_ii stage_road_pulse` 11/11. Nächster Schritt ist der Familienentwurf, danach Einbindung, Regionen und gezielte Abnahme.

## 2 · Begegnungslabor

`1680167378ea3c964c099c216a648cf3a3161b90` · Die Daten in `src/v4/pulse_families.js` sind zunächst ohne Laufzeitanschluss gesichert. Syntax, eindeutige Schlüssel und Varianten für Valedorn Crown und Ashen Scale Dominion geprüft. Je 70 mögliche Texte vor den örtlichen Einschränkungen.

**Auswahlversuch.** Aus zwölf allgemeinen „meeting“-Familien passen im städtischen Innenraum ohne Tierbeleg sechs. Ein freier Textpool würde dort etwa Herden oder Spurensucher im Gelände zulassen. Ein Wald ohne belegte Population erlaubt sieben, darunter Feldkunde. Deshalb erst die Orts- und Verhaltensbedingungen anwenden, dann zulässige Familien gewichten, erst zuletzt Motive variieren. Mehr Textvarianten sollen einer Familie kein höheres Gewicht verschaffen.

**Sichtung.** Ein vorgeblicher Wegezoll ist als Gefahr mit Verhandlungsspielraum brauchbar, als automatische Abbuchung unzulässig. Der Fund einer einzelnen Kerbhälfte wirft eine Frage auf, ohne einen Gegenstand zu schenken. Zwei Haushalte im Dominion zanken sich darum, wer den Gast bewirten darf. Das trägt eine andere Szene als eine menschliche Wache im Schuppenkostüm. Für die seltene Sternenspalte bleibt nur ein Blick, kein Artefakt. Eine automatische Wiederkehr namentlicher Helfer würde mit dem bestehenden Hinweisplatz konkurrieren und entfällt.

Als Nächstes folgen die Auswahl innerhalb des geöffneten Fensters, die Übergabe an Erzähler und Fold sowie die Verbindung zum bestehenden Schutz vor neuen Angreifern.

## 3 · Gemeinsame Architektur

`fb0d55f23adebdb3406da1827ab4c47538f4d656` · Die bestehende Entscheidung über Chance, Grobart und Halt bleibt maßgeblich. Eine engere Familie muss zu dieser Entscheidung passen. Erst dann bestimmen regionale Gewichte, lokale Population und Gruppenrahmen die konkrete Szene. Die zusätzlichen Schlüssel family, population, size und variant stammen aus dem jeweiligen deterministischen Fenster. Kein Verbrauch des Kampfwürfelstroms.

Die Erinnerung benutzt denselben Vierer-Rückblick wie die Grobarten. Auf der Straße vermerkt die Prognose alle offenen Familien nach Minute. Erst die Buchung des zurückgelegten Teils schreibt sie in den Rückblick. Die wichtigste Begegnung ersetzt die bisherige generische Anregung im Erzählerkontext. Ältere Unterwegs-Ereignisse erhalten wenige Worte im bestehenden Straßenhinweis. Frühere Begegnungen, Wache, Wiederkehr und gesuchte Kontakte behalten ihre Wege.

**Prüfung** · Ein erster Lauf zeigte bei Seed 667 am besuchten Ufer eine Übergewichtung der Banditen durch das Handelsgewicht. Dessen Wirkung auf Räuber ist jetzt begrenzt, belegte Fauna bekommt innerhalb von Gefahr mehr Gewicht. Im Originalfall bleibt der Flussschleim erreichbar. In einem weiteren echten Seed-Fenster akzeptiert die Weltverarbeitung den vorgesehenen Wolf, weist Bär und überzähligen Angreifer ab. Ohne Antwort gibt es keinen automatischen Kampf. `npm run test:quick -- pulse_ii stage_road_pulse stage_routes b278_camp spielerhoheit` 98/98. Offen sind die übrigen Länder, regionale Gegenproben und der Sichtungskatalog.

## 4 · Regionen

`b7a5fe8ab320c5dbf43c00c57a0bb0c155c31a8e` · Die vier Grundprofile gewichten Menschenreiche eher nach Handel und öffentlichen Diensten, Monsterreiche nach Gemeinschaft, den Norden nach Ortskenntnis und Tierwelt, den Süden nach Handel und Gemeinschaft. Abweichungen folgen den Beschreibungen im Atlas.

| Land | Schwerpunkt der Situationen |
|---|---|
| Valedorn Crown | Holzmarken der Flößer, Wachs, Strömungen und Fässer |
| Caelreth | Gewichte, Linsen, Sternwarte und Fährpflicht für einen Mast |
| Duskreach | Weiderechte, Steinbrüche, gehärtete Häute und Signale der Forts |
| Ashen Scale Dominion | Gastmahl, Töpferton für Eide und warme Dampfadern |
| Verdant Fang Court | Gäste im Wechsel, geborgene Federn, Zeichensprache und Rindenfasern |
| Rimewall Wilds | Tauwerk, Treibholz, Pflegefamilien und Wärme unter dem Schnee |
| Saltgrass Downs | Schattenlose für die Herden, Lagerplatz, Wolle und Solefilter |

Stadt, Sitz der Macht, Dorf, Straße und Innenraum steuern den Rahmen. Die fünfzehn Biome liefern acht Gruppen von Geländespuren, z. B. umgedrehte Harzschalen im Wald, ein Streifen Getreide entlang der alten Feldgrenze oder ein verlegter Muschelpfad am Ufer. An der Grenze gilt die ausgeschilderte Straße. Ein abweichendes Nachbarpolygon liefert dort keine fremde Art. Ohne präzise Kartierung wird kein Zwischenort erfunden.

**Prüfung** · `npm run test:quick -- welt` 130/130 in 22 Dateien. Bedingte Stichproben aller 392 Teilgebiete und 107 Siedlungen über alle zulässigen Grobarten, acht Seeds je Kombination. Geprüft wurden Landesbezug, Siedlungsschutz, gültige Population, Stufenband, Einzelgänger und Gruppen. Bei jeweils 200 offenen Begegnungen am gleichen Habitat überwiegt auf dem Handelsweg Handel gegenüber dem Pfad, auf dem Pfad häufiger Fauna. Nacht, hohe Gebietsexposition und jüngste Wiederholung wirken in der erwarteten Richtung. Das sind Auswahlproben, keine Schätzung realer Kampagnenraten. Nächster Schritt ist der Vergleich generierter Reise- und Ortsbeispiele samt Schlussprüfung.
