# Testabdeckung Naturtest .305

**Quelle:** gebuchte Ereignisse der 19 ausgewerteten Aufnahmen (12 Phase A, 7 Phase B; `kampagnen/praefix` ist in ivo-d2 und bero-c2 enthalten). Eine Funktion gilt als **gedeckt**, wenn sie mindestens einmal durch eine natürliche Testereingabe tatsächlich gebucht oder abgelehnt wurde. Was nur erzählt wurde, zählt nicht. Die Zahlen zu Reisen, PULSE, Weltgedächtnis und Progression stammen aus 18 Aufnahmen ohne B6, weil B6 den Verlauf von B2 vollständig wiederholt (`auswertung/world.json`).

## Gedeckt

| Bereich | Mechanik | Häufigkeit / Fundstellen |
|---|---|---|
| Kampagnenstart | Klassenwahl (alle drei Klassen), Fähigkeiten, Start in Glassmere, Ashbridge und Alderwatch | 19 Starts; jede Klasse in allen drei Regionen (Krieger in Ashbridge nur in Phase B) |
| Gilde | Registrierung mit Gebühr per Karte, HUD und Freitext; Brett lesen; Ablehnung „not a Guild member“ | 16× Registrierung bezahlt (B2/B6 einmal); `B4-gefaehrten:44` |
| Aufträge | Annehmen; Abgeben inkl. Doppelabgabe-Sperre (`B2-quest:27`) | 30× angenommen, 15× abgeschlossen, 2× gescheitert (B2 einmal, über B6 mit Präfix gezählt) |
| Auftragsarten | Kill, kampffreie Beseitigung, Lebendfang, Begleit- und Bringauftrag, Vertreibung (gescheitert als `impossible`), Dungeon-Auftrag aktiv | – |
| Erzählte Nebenaufträge | als `thread request` angelegt und aufgelöst | `B2-quest:30` → `:61` |
| Handel: Kauf | HUD-Kauf (Zoll, Essen, Zimmer, Lampe zur Miete, Heiltrank) | 8× |
| Handel: Freitext-Kauf | Sammelkauf 4 Zeilen (`B1-handel:70`); Zahlung per Karte (`#pay`) | Karte 7× |
| Handel: Verkauf | Gebot der Engine (`B1-handel:64/66`) | 1× |
| Handel: Preise | Preisschild mit Engine-Preis gegen Erzählpreis | – |
| Gold | Kette in 19 von 19 Aufnahmen lückenlos | – |
| Gruppe | Einladung per Freitext, Vereinbarung, Gefolge, gemeinsamer Kampf, `quest.party_work`, Anteil 15/15 an die Begleiterin ausgezahlt | `B4-gefaehrten:56–70` |
| Kampf | Stimmen A (35 Runden), B (26), C (8); Hinterhalt; Bewegung als Nebenaktion; Flucht 3× (1 gelungen `tavi-a:98`, 2 gescheitert); Tod (`tavi-c:28`) | – |
| Kampf: Freitext | Rückfrage bei mehrdeutiger Fähigkeit (`B1-handel:40`); Widerspruch HUD/Text (`bero-a:37`); ungültiges Ziel (`bero-b:54`) | – |
| Reisen | Atlas-Reise per HUD (69×) und per Freitext (90×); neue Orte (414 `place.created`); Ortswechsel innerhalb einer Szene | – |
| PULSE | 264 Würfe, davon 25 offen: Begegnung 6, Spur 8, Leben 5, Gefahr 3, Hindernis, Ärger, Seltsames | – |
| Weltgedächtnis | 395 `memory.recorded`, 344 `fact.asserted`, 220 `knowledge.gained`, 180 `entity.created`, 140 `thread.set` | 263 Extraktionen übernommen, 24 Züge mit `extract.failed`, 208 Zeilen abgelehnt |
| Progression | 31 `level.up`; Stat-Punkte verteilt (8×); Rast (7×) | – |
| Spielstände | Abschluss-Reload mit Vergleich gegen den Disk-Chat in 7 regulär beendeten Läufen | – |
| Spielstände: Fortsetzen | nach Pause (B6: 67 Schritte im frischen Browser rekonstruiert, dann 12 neue Eingaben); Fortsetzen eines Präfixes ohne Kampf (ivo-d2, bero-c2) | – |
| Spielstände: Wiederaufnahme nach Kampf | scheitert (P5) | 3 Versuche |

## Nicht oder nur teilweise gedeckt

- **Dungeon:** Kein Dungeonlevel wurde abgeschlossen, und kein geordneter Rückzug aus einem Dungeon ist belegt. Belegt sind nur Betreten und Gespräche (Katakomben, Glimmerdeep-Grotte) sowie die Flucht aus dem Kampf. B5 brach technisch ab, B5b erreichte das Ziel nicht.
- **Schmieden/Handwerk:** Die Rolle `forge` wurde 0× aufgerufen.
- **Handel:** keine Reparatur, kein Händlerverkauf außerhalb der Gilde, kein Feilschen mit Preisänderung. „Verhandeln“ wurde 2× als Gespräch gebucht.
- **Swipe / „Erneut übernehmen“:** Wurde angeboten, aber kein Tester nutzte es.
- **Gefährten:** keine Entlassung, kein Gefährte im Dungeon, keine abweichende Beuteteilung.
- **Phase B:** nur je eine Situation pro Ziel. Der Verkauf beschränkte sich auf Beute an die Gilde.
- **Auswertung der Absichtserkennung:** Alle 209 Freitexte sind automatisch klassifiziert. Die Richtigkeit gebuchter Befehle ist nur stichprobenhaft geprüft (30 Fälle).
