# Avereth UI-Labor – erstes persönliches Nutzerfeedback

14.12.2026 · [Codex-Labor](README.md), Forschungsabschluss `7cc52f18`, [GPT-Review](GPT_REVIEW.md). Erster kurzer persönlicher Eindruck, keine vollständige Spielabnahme.

## Nutzerentscheidung zur Designrichtung

Bühne ist klar bevorzugt; die große Buchfläche des Foliant-Layouts gefällt dem Nutzer nicht. Bühne als Grundlage der weiteren UI-Planung. Einzelne Bücher bleiben davon unberührt. Keine pauschale Freigabe sämtlicher Details des Bühnenentwurfs, keine Festlegung des Figurenstils oder aller historischen UI-Entscheidungen.

## Nutzerfeedback

- Audio: Die aus ST bekannten Lautstärkeregler und zwei unterschiedlichen gleichzeitig spielenden Audiodateien fehlen im Labor; dort nur Ein/Aus. Bestehende Musik- und Ambient-Funktionalität erhalten, einschließlich separater Bedienung und Anzeige.
- Animationen gefallen, sind aber etwas zu schnell, um sie zu genießen; etwas langsamer gewünscht.
- Atlas gefällt. Orte und Ziele sinnvoller speichern: etwa „my room“ nicht als eigenständigen dauerhaften Ort anlegen, wenn es lediglich der Unterort eines Gasthauses ist.
- Linke Spalte mit Charakter- und Anwesenheitskarten droht bei größeren Szenen zu überlaufen. Unterscheiden, was dauerhaft wichtig ist und was über Untermenüs erreicht werden kann.
- Weitere Ideen werden beim Ausprobieren gesammelt. Dies ist ein erster schneller Blick, keine vertiefte Analyse. Für vertiefte Tests können später auch KI-Agenten eingebunden werden.

## GPT-Einordnung (Vorschläge, nicht zusätzliche Nutzerentscheidungen)

- Audio und Informationsdichte früh im UI-Fachplan berücksichtigen; Audio-Schnittstelle an vorhandener ST-Medienlogik ausrichten. Lautstärke für Musik/Ambient getrennt, Anzeigen/Bedienung kompakt.
- Animationen geringfügig verlängern oder Geschwindigkeit einstellbar machen, ohne die nächste Eingabe zu blockieren oder künstliche Wartezeiten zu erzeugen. Feintuning nach tatsächlicher Integration.
- Ortsfrage hat zwei Ebenen: Reise-/Atlasprojektion und tatsächliches persistentes Weltgedächtnis. Vergängliche lokale Unterorte nicht automatisch zu dauerhaft eigenen Reisezielen machen; relevante Identitäten, begehbare Dungeonräume, abgelegte Gegenstände und Rückkehr nicht verlieren. Nicht lediglich im Atlas ausblenden, falls das eigentliche Speichermodell unnötige Orte erzeugt. Fachliche Prüfung in späterer gezielter Orts-/Atlasplanung, keine neue allgemeine Architekturbaustelle.
- Denkbare linke Spalte: dauerhafter kompakter Charakterstatus (HP/MP/STA/XP, Stufe), relevante aktuelle Aktion/Quest, situationsabhängige Anwesende. Vollständige Werte, Personenhistorie, Inventar und weitere Aufträge in manuell geöffneten Menüs; bei vielen Personen gruppieren/einklappen statt sämtliche Karten dauerhaft anzeigen. Konkrete Aufteilung nach weiterer Nutzerwahl.
- Später KI-gestützte Bedienproben mit vielen Anwesenden, langen Erzählungen, zahlreichen Aufträgen/Gegenständen, Party- und Gruppenkämpfen, langen Ortslisten, schnellem Wechsel und Audiozuständen. Kleine gezielte Browser-/Mock-Tests statt weiterer allgemeiner Forschung. Persönlicher Geschmack und endgültige Designfreigabe bleiben beim Nutzer.

Keine Implementierungsfreigabe, keine Kanon-/Registeränderung, kein Eingriff in Produkt oder laufenden Mini-Patch.
