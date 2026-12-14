# Avereth UI-Labor – erstes persönliches Nutzerfeedback

14.12.2026 · [Codex-Labor](README.md), Forschungsabschluss `7cc52f18`, [GPT-Review](GPT_REVIEW.md). Erster kurzer persönlicher Eindruck, keine vollständige Spielabnahme.

## Nutzerentscheidung zur Designrichtung

Bühne ist klar bevorzugt; die große Buchfläche des Foliant-Layouts gefällt dem Nutzer nicht. Bühne als Grundlage der weiteren UI-Planung. Einzelne Bücher bleiben davon unberührt. Keine pauschale Freigabe sämtlicher Details des Bühnenentwurfs, keine Festlegung des Figurenstils oder aller historischen UI-Entscheidungen.

## Nutzerfeedback

- Audio: Die aus ST bekannten Lautstärkeregler und zwei unterschiedlichen gleichzeitig spielenden Audiodateien fehlen im Labor; dort nur Ein/Aus. Bestehende Musik- und Ambient-Funktionalität erhalten, einschließlich separater Bedienung und Anzeige.
- Animationen gefallen, sind aber etwas zu schnell, um sie zu genießen; etwas langsamer gewünscht.
- Atlas gefällt. **Präzisierung des Nutzers:** Unterorte dürfen gespeichert bleiben; im Atlas erst bei Auswahl des jeweiligen übergeordneten Orts anzeigen. Die Eltern-Kind-Zuordnung und tatsächliche Speicherung müssen stimmen. Keine vergänglichen Ereignisse oder relativen Beschreibungen als dauerhafte Ortsnamen (Beispiel: „Ort im Osten wo totes Schaf liegt“). Bei Gasthäusern und vergleichbaren benannten Orten unter dem Namen klein die Art/Funktion anzeigen, damit der Name auch nach längerer Zeit verständlich bleibt. „My room“ ist ein Unterort des Gasthauses, kein gleichrangiger Reiseeintrag.
- Linke Spalte mit Charakter- und Anwesenheitskarten droht bei größeren Szenen zu überlaufen. Unterscheiden, was dauerhaft wichtig ist und was über Untermenüs erreicht werden kann.
- **Hohe Priorität: Auftragskarten / Questübersicht.** Die Auftragskarten gehören nach persönlicher Testerfahrung zu den am häufigsten genutzten Klickzielen, insbesondere wegen Gold, XP und Fortschritt. Das aktuelle Spiel dreht sich weitgehend um die Gilde; mehr Vielfalt ist erst für spätere Entwicklungsetappen vorgesehen. Die bestehende gute Erreichbarkeit darf beim UI-Umbau und beim Reduzieren dauerhaft sichtbarer Informationen nicht verloren gehen.
- Weitere Ideen werden beim Ausprobieren gesammelt. Dies ist ein erster schneller Blick, keine vertiefte Analyse. Für vertiefte Tests können später auch KI-Agenten eingebunden werden.

## GPT-Einordnung (Vorschläge, nicht zusätzliche Nutzerentscheidungen)

- Audio und Informationsdichte früh im UI-Fachplan berücksichtigen; Audio-Schnittstelle an vorhandener ST-Medienlogik ausrichten. Lautstärke für Musik/Ambient getrennt, Anzeigen/Bedienung kompakt.
- Animationen geringfügig verlängern oder Geschwindigkeit einstellbar machen, ohne die nächste Eingabe zu blockieren oder künstliche Wartezeiten zu erzeugen. Feintuning nach tatsächlicher Integration.
- Ortsfrage hat zwei Ebenen: hierarchische Reise-/Atlasprojektion und tatsächliches persistentes Weltgedächtnis. Stabile Namen, passende Elternorte, verständliche Typ-/Funktionsbezeichnung und Trennung von Ort und Ereignis prüfen. Unterorte bleiben zulässig, werden kontextabhängig aufgeklappt; keine pauschale Löschung oder bloße Verdeckung schlechter Ortsdaten. Relevante Identitäten, begehbare Dungeonräume, abgelegte Gegenstände und Rückkehr erhalten. Beispielvorschläge: „Guest Room“ unter Mitre and Key (Gasthaus); „Östliche Weide“ mit Ereignis totes Schaf. Keine unbekannte Ortsfunktion erfinden. Fachliche Prüfung in gezielter Orts-/Atlasplanung, keine neue allgemeine Architekturbaustelle.
- Denkbare linke Spalte: dauerhafter kompakter Charakterstatus (HP/MP/STA/XP, Stufe), relevante aktuelle Aktion/Quest, situationsabhängige Anwesende. Vollständige Werte, Personenhistorie, Inventar und weitere Aufträge in manuell geöffneten Menüs; bei vielen Personen gruppieren/einklappen statt sämtliche Karten dauerhaft anzeigen. Konkrete Aufteilung nach weiterer Nutzerwahl.
- Questbedienung als zentralen häufigen Spielpfad behandeln: direkt erreichbare Auftragsübersicht (z. B. ein Klick oder Q), kompakter aktueller Auftrag mit Fortschritt, klarer Zugriff auf Belohnung und Abgabebereitschaft. XP nur soweit dem Spieler nach den geltenden Regeln bekannt, keine erfundenen Prognosen. Auftragsannahme, Zielwahl und Abgabe über dieselben Engine-Pfade wie bisher. Konkrete Platzierung bleibt Designfrage.
- Später KI-gestützte Bedienproben mit vielen Anwesenden, langen Erzählungen, zahlreichen Aufträgen/Gegenständen, Party- und Gruppenkämpfen, langen Ortslisten, schnellem Wechsel und Audiozuständen. Kleine gezielte Browser-/Mock-Tests statt weiterer allgemeiner Forschung. Persönlicher Geschmack und endgültige Designfreigabe bleiben beim Nutzer.

Keine Implementierungsfreigabe, keine Kanon-/Registeränderung, kein Eingriff in Produkt oder laufenden Mini-Patch.
