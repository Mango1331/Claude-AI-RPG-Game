# Testabdeckung Naturtest .307 Korrekturkandidat

**Quelle:** gebuchte Ereignisse der vier abgeschlossenen Kampagnen. A1 = `A1-krieger` + `A1-krieger-r`; A3 = `A3-magier-r3` (enthält die Präfixe der drei Abbrüche). Eine Funktion gilt als gedeckt, wenn eine natürliche Eingabe sie gebucht oder abgelehnt hat. Was nur erzählt wurde, zählt nicht.

**Eingaben:** A1 58 · A2 38 · A3 50 · A4 40 = **186**. Davon 44 Freitext, 70 UI mit Erzählung und 68 lokal gebuchte UI-Aktionen; dazu 438 reine Bedienschritte, die nicht als Eingabe zählen.

## Gedeckt

| Bereich | Mechanik | Fundstellen |
|---|---|---|
| Start | Krieger (Bero/Glassmere), Schurke (Tavi/Ashbridge), Magier (Ivo/Alderwatch), Ersatz Linn/Glassmere | 4 Starts |
| Gilde | Registrierung, Brett lesen, Annahme über Questbuch/Karte, Abgabe | alle Kampagnen |
| **G1** Vergütung | 11 Brettaufträge in Glassmere, Ashbridge und Alderwatch, Stufe 1–8, 30–275 g | `BEFUNDE.md` |
| Auftragsarten | Jagd/Kill (Schleim, Krähen, Schlangen), Begleitung (Farrier), Rettung/Bringen (Sammler, N1), Fundsache (Horn), Versorgung (Rationen), Dungeon-Säuberung (aktiv), Kopfgeld-Boss (Gallery Warden +145), Feldarbeit | 8 Familien |
| Dungeons | Mossback Warrens (Tod A2), Glimmerdeep Grotto (4 Teile, Käfer und Schleime, A1), Old Crown Catacombs (Boss, A3) | 3 |
| **G2** Kampf | „Näher gehen + Angriff“ 3×; Bewegung als Nebenaktion; Sprint; Charge/Long Lunge mit Hinweis; Zauber (Flame Lance); Flucht 1× (gescheitert, Tod) | `A1-krieger:34/39`, `A2-schurke:78/101/110` |
| Kampf allgemein | lokale Runden über die Kampfoberfläche, Siege mit Belohnungs-Toast, Hinterhalt, Gruppenkampf mit Gefährte | alle |
| **G4** Fortsetzen | Präfix mit 5 lokalen Kampfrunden (Normalfall), 3 Wiederaufnahmen nach Absturz mit lokaler Runde | `A1-krieger-r`, `A3-magier-r*` |
| Handel: Kauf | Angebot → Warenkorb → Menge → Bestätigen: Tränke, Rationen/Lebensmittel, Fibel (Primer of Mend, danach studiert) | A3, A4 |
| Handel: Verkauf | Engine-Gebot angenommen (+18, +2), „Verhandeln“ | `A1-krieger:101–105`, `A3-magier-r3:50–52` |
| Handel: Dienstleistung | Unterkunft 7 G (4×), Zoll 1 G, Bootsüberfahrt 2 G (N3) | – |
| Reisen | Atlas mit Reisebuchung, mehrere Orte je Region, Reiseunterbrechung „on the way“, Rückreise | alle |
| Gruppe | „Mitnehmen“ (Farrier, voller Lohn), „Einladen“ mit Vereinbarung (N1), Entfernen → Bestätigen | `A1-krieger`, `A3-magier-r3:68` |
| Progression | Level-ups (A1 Stufe 8, A3 Stufe 7), Punkte über die UI verteilt, Rast im Gasthaus und unterwegs (kurz/lang) | – |
| Freitext | Gespräche, Erkundung, Nachfrage nach Waren/Überfahrt, Zahlung per Freitext (abgelehnt, E1), Handlung in dritter Person (G5) | 44 Eingaben |
| Tod | Spielertod im Dungeon mit Kampagnenende | `A2-schurke:110` |

## Nicht oder nur teilweise gedeckt

| Bereich | Grund |
|---|---|
| Proven-Brett, Ränge über F | Kein Rangaufstieg innerhalb von 50 Eingaben. |
| Fluchterfolg | 1 Versuch, gescheitert. |
| Kampfstimmen B/C im Vergleich | Nicht gezielt angesteuert; nur der natürliche Verlauf. |
| Abschluss-Reload gegen Disk-Chat | Nur in den regulär beendeten Läufen; die A3-Teilaufnahmen sind unvollständig. |
| Offline-Engine-Replay | Endet am ersten lokalen Kampfzug (R2). Als Beleg dienen die Live-Wiederaufnahmen. |
| G3 (Preisabgleich) | Von dir zurückgestellt; nur beobachtet (N4). |
