# Avereth – GPT-Gegenreview des Codex-UI-Labors

14.12.2026 · Forschungsabschluss `7cc52f18`, feste Engine .289 `9bef629d`. [Labor](README.md) · [Prüfprotokoll](PRUEFUNG.md) · [94 Befunde](BEFUNDE.md).

**GO für persönliche Designwahl und anschließenden UI-/P03-Fachplan. Keine Produkt- oder Designfreigabe. Keine weitere allgemeine UI-Forschungsrunde erforderlich.**

## Auftragserfüllung

- 20 Spielzustände (17 User30-Schnitte + 3 Fixture-Schnitte), zwei integrierte Varianten Bühne/Foliant, 51 Bilder laut Bericht. Fünf ausgewählte Originalaufnahmen (Gilde und Goblinkampf in beiden Varianten, ST-Kampf) visuell geprüft.
- BEFUNDE enthält tatsächlich 94 eindeutige IDs: 31 Labor, 55 Geklärt, 4 Begrenzt, 4 Entscheidung. Das ist ein nachvollziehbarer Abschlussstatus, keine Behauptung, alle 94 seien Produktfixes.
- Beide archivierten Klickprotokolle 21/21, errs leer; echte Erwartungen und Exit-Code bei Fehlern in klickpruefung.cjs bestätigt. Einzeldatei unter lokalem HTTP mit blockierten Nebenanfragen und 30 Layoutproben laut Bericht; direkter file://-Start nicht unabhängig bestätigt.
- ST-Sandbox 1.19.1 / gepinnte .289, lokaler Mock: st/run.mjs nutzt Sandbox-Prüfung und Sperre, st/probe.mjs prüft Nativeingabe, einmalige Abbuchung 72→56 MP, Abgleichsperre, Swipe/Regenerate ohne neue Abbuchung, Stop, Edit→72 MP, Reload-Revisionsgleichheit, Rückkehr. Rohdaten st-rahmen.json entsprechen den Aussagen. 24/24 boolesche Medienprüfungen in st-medien.json. Keine reale Provideranfrage. Nur kleiner injizierter Rahmen, zwei Bücher und ein Skill-Zugang über native Auswahl, nicht die vollständige Bühne.
- Vorhandene persönliche Medien nicht verfügbar; Ersatzkulissen, eigene Pixelgrafik und synthetischer Ton sind ehrlich gekennzeichnet. Keine Sicht-/Hörabnahme der echten Medien. Gruppe ist historischer Rückblick, Helfer synthetische Anordnung; P03 bleibt getrennt.

## GPT-Punkte

UI2-01: wesentliche mechanische Replay-Mehrdeutigkeiten geschlossen (replay.js equal/matches, vollständige Struktur, Schrittfolge, Revision, Chatpräfix). **Restgrenze für spätere Integration:** strukturierter Pfad ignoriert begleitenden Roleplay-Text (kern.js book übergibt null, replay.js vergleicht nur Auswahl). Im heutigen Labor K.execute erzeugt nur den Handlungssatz, neue Freitextnarration ist ohnehin nicht unterstützt. Kein aktueller Blocker. Bei gemeinsamer HUD+Roleplay-Integration unterschiedliche Texte nicht als identischen Originalzug wiedergeben.

UI2-02: angenommen, gezielte harte Erwartungen und Fehlerstatus vorhanden. 42 Klickläufe sind keine vollständige Produktabnahme.

UI2-03: deutlicher Fortschritt; perspektivische Filter, sichtbarkeitsgeprüfte Treffer und Initiative, Gegenproben in grenzen.cjs. Keine allgemeine Garantie gegen jedes Wissensleck; unveränderte native ST-HUDs zeigen weiter die alten möglichen Lecks. Bei Produktplanung eine gemeinsame Spielersicht für alle Anzeigen/Entwürfe und tatsächliche Engine-Validierung am vollständigen Zustand; keine gefilterte Ersatzmechanik.

UI2-04: wesentlicher Host-Nachweis erbracht. Die Bridge rahmen.js ist ein Experiment mit DOM-Ereignissen und 80-ms-Abfrage, nicht fertige Produktanbindung. Vor Umsetzung klare Host-Schnittstelle, gemeinsame Sendesperre/Revision; Alt-HUD erst nach vollständiger Abdeckung und Nutzerfreigabe ablösen. Keine neue Sandbox-Forschungsrunde als Voraussetzung. Neuere mechanische Korrekturen (.289 nach fbe79bee) waren absichtlich außerhalb der festen Referenz.

## Gestaltungsurteil (unverbindlich)

Bühne: sehr überzeugende feste Lesespalte, warme Kulissen, gut erreichbare Figuren, Status und Aktionsleiste. Besonders im Kampf ist die Fläche sinnvoll genutzt. Foliant: deutlich mehr Raum für Prosa, schöne Buchästhetik, untere Status- und Aktionsflächen gedrängt; eher optionale Lesesicht/Chronik. Die groben Pixel-Figuren wirken vor gemalten Hintergründen stilistisch aufgesetzt (Platzhalter), gleiche Figuren brauchen klare individuelle Kennung; nicht als endgültigen Grafikstil festlegen. Aktionszugänge in Seitenliste/Hotbar/Bühne möglichst klar bündeln. In Bildern liegen alle vier Goblins im Nahkampf, die darunterliegende horizontale Bandleiste kann als räumliche Skala missverstanden werden: P03 echte Geometrie und visuelle Regie trennen. Keine weiteren Mockups nötig, bis der Nutzer selbst ausprobiert und Feedback gibt.

## Weiter

Nutzer testet Labor (index.html / gebündelte Avereth.html, sofern vorhanden), vergleicht Bühne/Foliant und Figurenstile, entscheidet über festen Spielrahmen und zentrale Kampfsteuerung. Revisionsoberfläche und Attributverteilung separat zur jeweiligen Umsetzung; kein Vorabentscheid aller 25 Fragen. ST vorerst behalten, portable UI/kleiner Host-Adapter. P03-Fachplan und UI-Fachplan nach Feedback, dann beauftragte Produktintegration. Bekannte Informationsrisiken und echte Medien als Abnahmepunkte übernehmen, nicht als zusätzliche allgemeine Forschung.

Prüfgrenze: Remote-Stand, Berichte, 94 IDs, archivierte Klick-/ST-/Medienwerte, ausgewählte UI-/Test-/Host-Codepfade und fünf Originalaufnahmen geprüft. Kein eigener Browserlauf, keine neue ST-Ausführung, nicht sämtliche 51 Bilder oder jedes Registerdetail geprüft. Keine Produktänderung, kein Merge, keine neuen Providerkosten.
