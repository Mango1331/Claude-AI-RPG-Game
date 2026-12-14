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

## Weitere persönliche Bedienproben und angenommene Planungsvorgaben

Der Nutzer hat die Empfehlungen zu allen sechs GPT-Entscheidungsfragen ausdrücklich angenommen (14.12.2026). Die zuvor offene Wahl der Kampfsteuerung ist damit für den Fachplan geklärt.

| Nr. | Wahl | Planungsvorgabe |
|---|---|---|
| 1 | B | Direkte Kampfsteuerung auf der Bühne, Liste als alternativer Bedienzugang zum selben Aktionsentwurf und Sendepfad. Keine zwei unabhängigen Kampfsteuerungen. |
| 2 | B | Feste Lesespalte, bei Bedarf vergrößerbar und einklappbar. Verständlichkeit und Platzbedarf später mit echter Narration prüfen. |
| 3 | C | Grafische Attributverteilung mit Vorschau und Bestätigung zusätzlich zu `#assign`. |
| 4 | B | Kompakter dauerhafter Grundstatus; übrige Karten situationsabhängig. |
| 5 | A | Bereits gebuchte Ergebnisse sofort mit Animation darstellen, während die Narration entsteht; keine ungebuchten Ereignisse vorwegnehmen. |
| 6 | A | Bestehende ST-Funktionen für Revision, Edit, Swipe und Regenerate beibehalten und besser integrieren; kein zusätzliches Speicherpunkt-/Rücksprungsystem. |

Weitere Nutzerbefunde:

- Kampfsteuerung gefällt und ist verständlich.
- Handel: Mengen- und Warenwahl wirkt gegenüber dem bisherigen HUD teilweise wie ein Rückschritt. Bequeme Funktionen zum Hinzufügen aller Einheiten beziehungsweise direktem Hinzufügen bei genau einer verfügbaren Einheit sollen nicht verloren gehen. Mengenwahl mit gut sichtbarem Plus- und Minus-Button statt kleiner Pfeile im Zahlenfeld; keine zusätzliche Bestätigung für die reine Auswahl erfinden. Die abschließende verbindliche Handelsaktion bleibt getrennt.
- Charakterentwicklung gefällt; auch dort Plus/Minus statt Zahlenfeld-Pfeilen bevorzugt.
- Lesespalte derzeit in Ordnung; endgültige Beurteilung anhand echter Narration.
- Party: HP, MP und STA dauerhaft sichtbar; Balken dürfen kompakter als beim Spielercharakter sein, Zahlen müssen gut lesbar bleiben. Bei abwesenden Gefährten nur letzter bekannter Stand nach geltendem Kanon.
- Klassenentwicklung ist von der Darstellung her in Ordnung; keine Freigabe zur Änderung der zugrunde liegenden Klassenmechanik.
- **Offener Punkt: laufender Party-/Helferkampf.** Das Labor enthält nur einen Aufstellungsrückblick, keine bedienbare laufende Gruppenbegegnung. Nutzer weist ausdrücklich auf SHORT auf beiden Seiten der relativen Linie (−1 und +1) hin. Darstellung und Bedienung der tatsächlichen gemeinsamen Kampfgeometrie sind noch nicht persönlich erprobt. P03-Fachplan und UI-Fachplan müssen gemeinsam klären, wie Positionen, beide Richtungen, Bewegungsziele, Reichweiten und Flächenauswahl für Solo, Party und Helfer verständlich dargestellt werden. Keine Festlegung auf die alte Sieben-Punkt-Linie oder auf eine neue Geometrie allein aus diesem Feedback. Gezielter bedienbarer Gruppenfall zur Abnahme der gemeinsamen Umsetzung; keine erneute allgemeine UI-Forschung.

Die sechs angenommenen Vorgaben sind Nutzerentscheidungen für den neuen UI-Fachplan, keine Produktimplementierungsfreigabe. Der Fachplan muss betroffene Altentscheidungen ausdrücklich neu fassen (insbesondere MP-D1 / ENT-25 Layout, MP-F3 / ENT-310 Kampfbedienung und ENT-40 Attributverteilung), verbleibende Regeln erhalten und die Registerpflege über die kanonische JSON-Datei mit regenerierten Ansichten vorsehen. Keine stillschweigende pauschale Ablösung alter HUDs oder Übernahme aller Labor-Details.

## GPT-Einordnung (Vorschläge, nicht zusätzliche Nutzerentscheidungen)

- Audio und Informationsdichte früh im UI-Fachplan berücksichtigen; Audio-Schnittstelle an vorhandener ST-Medienlogik ausrichten. Lautstärke für Musik/Ambient getrennt, Anzeigen/Bedienung kompakt.
- Animationen geringfügig verlängern oder Geschwindigkeit einstellbar machen, ohne die nächste Eingabe zu blockieren oder künstliche Wartezeiten zu erzeugen. Feintuning nach tatsächlicher Integration.
- Ortsfrage hat zwei Ebenen: hierarchische Reise-/Atlasprojektion und tatsächliches persistentes Weltgedächtnis. Stabile Namen, passende Elternorte, verständliche Typ-/Funktionsbezeichnung und Trennung von Ort und Ereignis prüfen. Unterorte bleiben zulässig, werden kontextabhängig aufgeklappt; keine pauschale Löschung oder bloße Verdeckung schlechter Ortsdaten. Relevante Identitäten, begehbare Dungeonräume, abgelegte Gegenstände und Rückkehr erhalten. Beispielvorschläge: „Guest Room“ unter Mitre and Key (Gasthaus); „Östliche Weide“ mit Ereignis totes Schaf. Keine unbekannte Ortsfunktion erfinden. Fachliche Prüfung in gezielter Orts-/Atlasplanung, keine neue allgemeine Architekturbaustelle.
- Denkbare linke Spalte: dauerhafter kompakter Charakterstatus (HP/MP/STA/XP, Stufe), relevante aktuelle Aktion/Quest, situationsabhängige Anwesende. Vollständige Werte, Personenhistorie, Inventar und weitere Aufträge in manuell geöffneten Menüs; bei vielen Personen gruppieren/einklappen statt sämtliche Karten dauerhaft anzeigen. Konkrete Aufteilung nach weiterer Nutzerwahl.
- Questbedienung als zentralen häufigen Spielpfad behandeln: direkt erreichbare Auftragsübersicht (z. B. ein Klick oder Q), kompakter aktueller Auftrag mit Fortschritt, klarer Zugriff auf Belohnung und Abgabebereitschaft. XP nur soweit dem Spieler nach den geltenden Regeln bekannt, keine erfundenen Prognosen. Auftragsannahme, Zielwahl und Abgabe über dieselben Engine-Pfade wie bisher. Konkrete Platzierung bleibt Designfrage.
- Später KI-gestützte Bedienproben mit vielen Anwesenden, langen Erzählungen, zahlreichen Aufträgen/Gegenständen, Party- und Gruppenkämpfen, langen Ortslisten, schnellem Wechsel und Audiozuständen. Kleine gezielte Browser-/Mock-Tests statt weiterer allgemeiner Forschung. Persönlicher Geschmack und endgültige Designfreigabe bleiben beim Nutzer.

Keine Implementierungsfreigabe, keine Kanon-/Registeränderung, kein Eingriff in Produkt oder laufenden Mini-Patch.
