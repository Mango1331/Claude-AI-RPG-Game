# 8 · Fachplan für eine modulare Umsetzung

[Übersicht](README.md) · [← Kapitel 7](07_BEWERTUNG.md)

**Status** · Entscheidungsvorlage zur fachlichen und technischen Gegenprüfung. Ausgangspunkt A0 .311 `5beeb9e7`. Dieser Plan enthält keine Freigabe zur Produktarbeit. Kein Produktmerge, kein neues Rangbudget und kein Pflichtrun mit einem Modell. Vor jedem Folgeauftrag den dann aktuellen Entwicklungsstand und die parallelen Schnittstellen abgleichen.

**Erstes empfohlenes Arbeitspaket** ist eine lesende Studie der Klassenangebote und der Schutzgelegenheiten auf dem gemeinsamen Simulationsfundament. Zwei Ergebnisse würden die Richtung ändern. Wenn ein heutiger Ward in der belegten Gefahr fast immer klar unterliegt, muss zuerst die Begegnung oder der Preis eines ganzen Zugs überprüft werden. Wenn er eine gute Wahl ist, die niemand erkennt, gehören Vorschau, Anlass und Lehre an die erste Stelle.

## Abhängigkeiten

```text
M0 Messvertrag ─── M1 heutige Gelegenheiten ─── M2 E-Angebote auf Probe
                          │                          │
                          ├── M3 Effektverlauf       └── M6 Lernwege und Signaturen
                          │         │                         │
                          │         ├── M4 Blutung und Hilfe ─┤
                          │         └── M5 Schutzübergabe ────┘
                          │                      │
                          └──────── M7 Gegner und Gegenmittel
                                        │
                       gemeinsame F/E-Auswertung mit Taktik, Reise, Wirtschaft
                                        │
                       M8 D-Operation ─── M9 C-Formation
                                        │
                               M10 B–S nur Ausblick
```

M2 kann ohne neue Zustände fertig werden. M6 kann zunächst mit bestehenden Formen arbeiten. Eine Glasbrief-Variante benötigt M5, eine Blutungsvariante M4. M7 kann zunächst vorhandene Angriffe und Statusabwehr im Modell abbilden. Eine produktive Gegner-KI bleibt ein eigener Auftrag. Die Module sind getrennt abnehmbar und keine automatische Kette von Freigaben.

## M0 · Begriffe und Messvertrag sichern

**Ort und Ergebnis.** Später im gemeinsamen `avereth-engine/tools/sim` einen lesenden Adapter für [S1/S4](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md) und die [Sätze aus Kapitel 7](07_BEWERTUNG.md) vereinbaren. Den bereits vorhandenen Runner übernehmen. Keine zweite Kampf-, Buchungs- oder Reiseroutine. Bestand, Quellenstand, Testmodus und künstliche Eingaben gemeinsam kennzeichnen.

**Aufgaben.** Skill-ID, Familien-ID, Form, Herkunft, Klasse vor/nach Wahl, vorhandene Ausrüstung, nutzbare Aktion, ausgelöster Effekt und tatsächlicher Verlust getrennt ausgeben. Für jeden Lauf kontrollieren, dass die Testfigur wirklich die vorgesehene Ausrüstung und das Klassenmerkmal trägt. Das Erreichen von Level 15 erzeugt kein angenommenes Merkmal. Wiederholte Aktion, neuer Versuch, Revision und Sichtwechsel brauchen verschiedene Kennungen oder nachvollziehbare Beziehung zum Original.

**Übergabe.** Die gemeinsamen Schlüssel mit [Wirtschaft §3](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab) an einem fiktiven Hin- und Rückweg prüfen. Ausrüstungsprofil einlesen, für eine gebuchte Aktion Bedingung und realen Zusatznutzen getrennt melden, Abschluss und Revision genau einmal verarbeiten. Bei unvereinbaren Profilen, unklarer Bedingung oder fehlender Version keine stille Zusammenführung. Für W8 auf das Taktik-Etappenziel E3 und die übrigen Voraussetzungen des Wirtschaftsfachplans warten. Die Einzelproben bleiben unabhängig möglich.

**Abnahme.** Die acht [Stabzellen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/contrast.mjs) und der Barrierentest ergeben die belegten Unterschiede auf .311. Gleiche Eingabe erzeugt dieselben Zeilen. Unvollständige Komponentendaten erreichen keinen Tagesabschluss. Ohne erhöhte Wissensstufe bleiben Handlungslisten bei vertauschten geheimen Werten gleich. Kein Schreiben an Produktzustand oder RNG im Messpfad.

## M1 · Heutige Gelegenheiten nachstellen

**Ort und Ergebnis.** Im Labor die verfügbaren Startpaare und eine kleine Auswahl bestätigter Starts aus [Spielpraxis](02_SPIELPRAXIS.md) als Szenarien dokumentieren. Jede Rekonstruktion führt ein Feld für unbekannte oder angenommene Ausgangsdaten. Die [frühere Simulator-V2-Arbeit](../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md) und den neuen Gateway nutzen.

**Versuche.** Mit der [Wolfsprobe](02_SPIELPRAXIS.md#wie-lange-hilft-ein-schild) als Kontrolle für die zwei Messzeitpunkte beginnen. Dann A3 vor M73 mit und ohne eigene Angriffsinitiative, B5b mit tatsächlicher Ausdauer, Ivo vor dem Barrierentreffer. Dazu ein kontrollierter Gegenfall mit demselben Gegner in sicherer Tötungsreichweite. Alternativen einzeln prüfen, dann freie Folgeentscheidungen zulassen. Einen Schritt plus Angriff in beiden Reihenfolgen mit einem normalen Schritt, Blink und Evasive Step vergleichen. Standalone- und `phase_slot`-Pfad protokollieren, bevor eine Paarregel geändert wird.

**Abnahme.** Zu jeder nicht verfügbaren Alternative gibt es einen tatsächlichen Grund oder eine Datenlücke. Kampfbeginn, vorgezogene Gegneraktion, Schutzverlauf und Ausstieg stimmen in der Kontrollstichprobe zwischen Kern und [Spielzug](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/engine.js#L717) überein oder die Zelle ist als unzulässig für die schnellere Messung gekennzeichnet. Kein Erfolg durch Weglassen des ersten Gegnerzugs. Keine erfundene Wiederholung eines alten Saves.

**Entscheidung danach.** Liegt die Schwierigkeit in der Liquidität, beim Quellenangebot oder beim fehlenden Zeitfenster, zuerst dort ansetzen. Liegt sie an der Konkurrenz von Angriff und Schutz, einen angekündigten Angriff und ein schutzwürdiges Ziel als nächste unabhängige Veränderung testen. Keine pauschale Kostenkorrektur.

## M2 · E-Klassenangebote zunächst ohne Buchung vergleichen

**Eingang.** [feats.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/feats.js), [class_growth.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/class_growth.js), [passives.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/passives.js) und [growthModel](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/ui/model/growth.js). Heutige Reihenfolge als Kontrolle. Im Labor wirkungsgestützte Kandidaten auf derselben Figur danebenstellen. Pro Option zwei verständliche Gründe, konkret passende bekannte Handlungen und eine Vorschau des effektiven Zuwachses einschließlich gemeinsamer Grenzen anzeigen.

**Regeln im Entwurf.** Einen generischen Offensivbeleg getrennt von tatsächlicher Disziplin lesen. Nur gesichert bekannte und nutzbare Komponenten als passende Vertiefung bezeichnen. Eine unter aktuellen Bedingungen vollständig leere Option verwerfen. Bei einer einzigen gestützten Richtung die funktionierende allgemeine Alternative prüfen oder die Wahl offen lassen. Ein späterer Wunsch nach einem Stilwechsel bleibt möglich, auch wenn der alte Stil häufiger benutzt wurde. Für seltene Qualität keine neue Tat einrechnen.

**Abnahme.** U31-artiges Profil, Schutzmage, reiner Krieger, Bogenschütze mit und ohne Munition, Schurke mit Minor, dokumentierter Hybrid und stark gedeckelte Figur. Ohne Martial-Beleg kein als magische Vertiefung ausgegebener physischer Rabatt. Kein unverdienter Hybrid aus zwei Tags derselben Aktion. Vorher und nachher dieselbe Qualität. Aufschub würfelt nichts neu. Vorschau verändert weder Besitz noch Annahme. Erst nach fachlicher Auswahl eine Änderung an der [tatsächlichen Angebotsbildung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/runtime.js#L575-L640) separat beauftragen.

## M3 · Befristete Effekte an dieselbe Auflösung anschließen

**Verantwortung.** Definition und Inhaltsprüfung in der Umgebung von [Content](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/content.js), [Skillvalidierung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/skills.js) und [Composer](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/skill_composer.js). Eine kleine deterministische Funktion neben [combat.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/combat.js) übersetzt einen geprüften Auslöser in Wirkaufträge. Die vorhandene Kampfroutine bleibt Eigentümerin von Zug, Ziel, Schaden und Terminalzustand. [persistCombat](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/engine.js#L1055-L1105) und [Encounter-Ersatz im Fold](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/state.js#L488) bleiben der eine dauerhafte Buchungsweg.

1. Zunächst heutige Ward, Next-Hit, Sidestep und Vorbereitung in einer Lesesicht erklären. Bestehende Dauer und bisherige Reihenfolge unverändert prüfen.
2. Gemeinsamen Abschluss für HP-Änderung, Absorption, Urheber, Niederlage und Beendigung isolieren. Ein verzögerter Impuls kann dort anschließen, ohne einen neuen Angriff vorzutäuschen.
3. Neue Definitionen geschlossen validieren. Ziel- und Quelluhr, Ablauf, Konfliktgruppe, Einsatzart, beitragende Person, Sichtwissen und Antwort sind Pflicht. Eigenständige Identität neben Anzeigename. Keine generische Ausführung von Modelltext.
4. Eine neue Wirkung zuerst nur als Testinhalt prüfen. Vorschau und verbindliche Auflösung benutzen denselben Übergang. Der Testadapter darf nicht selbst den Impuls buchen.

**Abnahme.** Vorhandene Referenzfälle mit identischen Aktionen und Würfen unverändert. Jeder bestehende Effekt verschwindet zum bisherigen Zeitpunkt. Gegner mit gleichem Anzeigenamen bleiben getrennt. Quelle verlässt den Kampf, Träger tritt spät bei, Reihenfolge ändert sich, Spielstand wird vor und nach Fälligkeit geladen. Keine Doppelwirkung beim Laden oder der späteren Narration. Ein unerlaubter Zieltyp, eine unbekannte Operation oder ein zyklisches Rezept scheitert vor dem Spiel.

## M4 · Eine Wunde und ihre Antworten

**Kleinster vertikaler Versuch.** Ein qualifizierender Schnitt, Blutung, stationäres Abbinden, tatsächlich besessener Verband, Immunität eines klar unverwundbaren Körpers. Zuerst ein PC und ein Gegner. Danach Hilfe durch einen freiwillig handelnden Gefährten. Eine echte Bewegung löst maximal eine vorgezogene Folge aus. Die [22 Symbolproben](05_ZUSTAENDE.md) sind Vorlagen, keine fertigen Produkttests.

**Abnahme.** Vollständig absorbierter Treffer ohne Blutung. Absichtlich riskierter Schritt, zweimaliger Sprint, abgebrochener Schritt, Schub, erfolgreicher und gescheiterter Fluchtversuch. Ein tödlicher Schritt stoppt den anschließenden Schlag. Ein ungültiger Verband verbraucht nichts. Kein Giftmittel gegen Blutung. Zwei Quellen, mehrere Treffer, dasselbe Ziel, genau ein fälliger Impuls. Aufgabenziel, Todesursache, Erfahrung und Beute korrekt bei Tod zwischen Zügen. Fällt der letzte Gegner, endet das Gefecht ohne zweite Endabrechnung.

**Stoppkriterium.** Wenn ein Ziel in seinen realistischen Startlagen vor der ersten sichtbaren Gegenmöglichkeit regelmäßig an der neuen Folge stirbt, zuerst den Eintrittszeitpunkt oder die Ankündigung ändern. Keine Pflichtversorgung beim Händler. Gift, Brand, Regeneration und Hemmung jeweils erst nach dem Lebenszyklusnachweis einzeln hinzufügen.

## M5 · Einen Empfänger schützen

**Kleinster Versuch.** Zuerst nur einen echten, in Reichweite anwesenden Verbündeten mit einem Ward schützen. Dann Leihlicht gegen Glasbrief auf identischen Starts. [Partylinie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/party_line.js), [Kampfansicht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/ui/model/combat_view.js), [Beteiligung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/party_rewards.js) und verfügbare Taktikabreden als Grenzen. Schutz der Person als bestehende Zielpriorität bleibt getrennt.

**Abnahme.** Gleiche Position, verschiedene Seiten, verdeckter Gegner, unbeteiligter NPC, neutraler Beobachter, getrennter Empfänger, eigener und fremder Rückzug. Transfer höchstens in Höhe des tatsächlich vorhandenen Restes. Verbrauch vor Folgeauslösung, keine Kette über zwei Partner. Geänderte Reichweite erklärt ausbleibende Übertragung. Keine doppelte Belohnung. Sichtbarer Abbruch, freiwillige Zustimmung bei persönlicher Handlung oder Positionsänderung. Erst danach physisches Abfangen und Unterbrechung einer Vorbereitung als gesonderte Varianten.

## M6 · Vorhaben und Signatur

**Verantwortung.** In [growth.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/growth.js), [skill_growth.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/skill_growth.js) und [passive_growth.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/src/v4/passive_growth.js) an bestehende Ziele, einmalige Nachweise, sichere Angebote und Erwerbswege anschließen. Ein kleiner Satz tatsächlich erfolgreicher Ereignisse mit Ursprungs-ID genügt. Keine vollständige Statistik aller Handlungen im Save. NPC-Beobachtung enthält nur Sichtbares. Die Forge darf den Namen gestalten.

**Erste Inhalte.** Ein belegter Schutz, eine Übung wahlweise beim Lehrmeister, per Manual oder mit geeignetem Material, eine bestehende Technik als Träger und zwei gegenseitig ausschließende Anwendungen. Dazu ein Gegenfall mit demselben Lehrer, aber fehlender Praxis. Einen gewöhnlichen, einen besonderen und einen unerreichbaren Zugang unterscheiden. Die Liste der [sechs Lernfälle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/33f9180a64c9aa5b789941c6f44f6d48ec72b3ea/avereth-engine/tools/skill_research/lessons.mjs) ist das spätere Vergleichsset.

**Abnahme.** Keine Fortschreibung aus gerüchteweiser Beobachtung, gleicher Ursache, abgelehnter Handlung, nicht gestelltem Primärziel, hypothetischem Treffer oder erneut gelesenem identischen Buch. Wechsel zu einer legitimen gleichwertigen Quelle, Lernabbruch, Freitext und HUD, drei belegte Plätze, sicherer Zeitpunkt, Zurückstellung und Ablehnung. Bei Annahme aus einem Zustand entweder vollständig austauschen oder vollständig unverändert lassen. Richtiger Nachfolger, betroffene Stücke vorab sichtbar, altes Angebot ungültig. Historische Belege erzeugen keinen zweiten kostenlosen Erwerb und verändern die Rare-Klasse nicht.

## M7 bis M10 · Ausbau nach Befund

| Modul | Ergebnis und Abhängigkeit | Woran die Abnahme scheitert |
|---|---|---|
| M7 · Gegenmittel und Gegner | Auf M3 aufbauend mit dem [Gegnerlabor](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/04_GEGNER_MECHANIK_UND_VERHALTEN.md) einen angekündigten Angriff, einen gestörten Anker, eine Abschwächung und ein Gegneritem erproben. Normales Monster, magisches Wesen, Personen-NPC, Elite und Boss als verschiedene Profile. | Verdecktes Wissen bestimmt die Spielerwahl. Gewöhnliche Tiere benötigen MP. Boss ist pauschal immun. Reload füllt Gegnerinventar auf. Verbrauchte Einheit fällt als Beute. |
| Gemeinsame F/E-Auswertung | Baseline zuerst, dann veränderte Profile getrennt. Erwerb, Effekte, Halt, Reisezeit, Rast, Beute, Ausrüstung, XP und Kaufkraft in derselben Expedition nachvollziehen. | Tagesmodell heilt automatisch, benutzt Vor-Barriere-Schaden oder Tötungsquote statt Buchungen, zählt einen Reiseabschnitt doppelt oder vergleicht verschiedene Inhaltsstände ungekennzeichnet. |
| M8 · D-Operation | Gesonderte Rangfreigabe. Ein Übergang, eine vorbereitete Reaktion, eine Hilfe, ein unterbrechbares Signal und ein eigener Rückweg. Der PC kann auch allein Teilaufgaben lösen. | Nur eine bestimmte Klasse kann gewinnen. Ein ausgefallener Begleiter blockiert alles. Der Auftrag zählt allein besiegte Gegner. |
| M9 · C-Formation | Erst nach M8 und gesondertem Auftrag für [KAMPF-26](../DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md). Eine Formation, ein persönlicher Ausschnitt, ein eindeutiges Rückspiel und ein Rettungs- oder Versorgungszustand. | Dieselbe Figur wird persönlich und im Verband getroffen, ein Signal breit multipliziert, die Übersicht erfindet ein zweites Ergebnis. |
| M10 · B–S | Zunächst nur die Frage prüfen, ob eine angekündigte örtliche Regel mit Unterhalt und Gegenwehr die bestehenden Signaturen interessanter macht. S als Welt-NPC. | Universelle Rangunterdrückung, immer mehr Slots als Ersatz für Entscheidungen oder vorzeitig festgeschriebene Klassenleiter. |

## Querschnitt und Abschluss jedes Produktauftrags

- **Gleiche Bedeutung auf allen Wegen.** Freitext, HUD, lokaler Kampf, normale Modellrunde und Wiederaufnahme führen zur gleichen mechanischen Entscheidung. Bewegung und Angriff können verschiedene Ziele haben. Keine stille Umdeutung, kein Zusatzaufruf pro Impuls, keine eigene Schadensrechnung in der UI.
- **Tests am jeweiligen Zielstand.** Neue mechanische Fälle im passenden Thema von [tests/suite.json](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/tests/suite.json) registrieren. Die .311-Auswahl sieht für betroffene Pfade etwa `npm run test:quick -- regeln kampf save` vor. Änderungen an Modellverträgen, Bühne oder Handel gezielt ergänzen. Abnahme nach [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md) und [Teststrategie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/docs/TESTS.md), ein vollständiger Release-Lauf und eine getrennte isolierte Hostprobe bei entsprechend großem Produktpaket. Keine schweren Simulationen in der Release-Suite.
- **Schutzprobe im selben Build.** Neuer Chat, Auftrag, Kampf, Effekt vor/nach Fälligkeit, Speichern, Neuladen, Fortsetzen, Revision, Rückkehr mit neuem Weltzustand. Insbesondere keine Doppelbuchung bei lokalen Kampfrunden. Frühere Archive dienen der Forschung. Keine buildübergreifende Migrationspflicht.
- **Rückfall.** Vor Übernahme bleiben Varianten außerhalb des Produkts. Bei offener Abweichung im Buchungsweg keine Freigabe des betroffenen Moduls. Getrennte Daten- und Mechanikpakete ermöglichen, einen problematischen Inhalt vor Auslieferung auszuklammern. Bereits begonnene Kampagnen desselben Builds müssen weiterhin deterministisch auflösbar bleiben.
- **Freigabe.** Nach der technischen Probe eine kurze Spielsitzung mit Möglichkeit zum Ablehnen und freiem Handeln. Zuerst ohne Erklärung fragen, welche Handlung jetzt noch möglich war, warum die Wirkung eingetreten ist und was man beim nächsten Mal anders machen würde. Dann eine andersartige Lage mit demselben Build zeigen. Technischer Test, unabhängiger Review und persönliche Freigabe bleiben getrennt.

**Nächster konkreter Auftrag nach Entscheidung.** M0 und M1 sowie der rein lesende Vergleich aus M2. Ergebnis wären ein geprüfter Messadapter, reproduzierbare Varianten der drei Archivfälle und eine Gegenüberstellung wirklicher E-Optionen einschließlich wirksamer Ausrüstungsanteile. Erst danach einen der beiden Versuche Blutung oder Schutzübergabe im Produktumfang auswählen.
