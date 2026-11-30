# Forschung J · Beleg 05 – Kreative Skillnutzung außerhalb des Kampfes (PROG-05)

**30.11.2026 · Claude.** Vertieft PROG-05 (teilweise; vorgeschlagen; Leitplanke „kein freier Modellcode“) und G-09 (Kuriositäten als Merkmale mit Engineprüfung). Kein zweites Skillsystem. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [Prototyp J06](ausgaben/j06_nichtkampf_matrix.md) · [Daten](daten/nichtkampf_affordanzen.json)

## 1. Heute [K]

- **`ability_world`:** Der Planner erkennt „ein bekannter Skill auf ein Ding“ (`{skill, target, target_words, goal}`). Die Engine bucht die Kosten. Auf ein **vorhandenes** Hindernis- oder Gefahrenmerkmal prüft sie den stärksten Skalierungswert gegen dessen Schwierigkeit und setzt es bei Erfolg auf `disabled`; PP einmal je Skill und Merkmal. Ohne Merkmal wird nur ein Prüfwürfel für das Urteil des Erzählers gezogen (Core #7 „nur bei Unsicherheit und Folge“). Im Kampf entsteht nie eine Wirkung auf Kampfteilnehmer.
- **Merkmale:** `obstacle`/`hazard` mit Status, Auslöser, Wert, Schwierigkeit und Schaden; Ziele `examine`, `pass`, `disable`.
- **Aspekte** sind Metadaten ohne Wirkung. Die Heilwirkung `heal` gilt nur für den Handelnden selbst.
- **Folge:** Feuer, Eis und Wind wirken heute nur, wenn die Geschichte zufällig ein passendes Gefahrenmerkmal etabliert hat. Sonst bleibt es Erzählung mit Prüfwürfel, ohne gebuchte Weltfolge.

## 2. Architekturvarianten

| Variante | Kern | Spielerfreiheit | Tatsächliche Voraussetzungen | Weltkontinuität | Mechanische Autorität | Aufwand | Urteil |
|---|---|---|---|---|---|---|---|
| **N-A Reine Erzählung** | Narrator beschreibt jede kreative Nutzung frei, ohne Buchung | hoch | nicht geprüft | Risiko: erzählte Eisbrücke existiert beim nächsten Zug nicht | keine | null | [V] **nur für Triviales** (kein Einsatz, keine Unsicherheit) |
| **N-B ability_world (Ist)** | Skill auf vorhandenes Merkmal, Probe, Status | mittel | Merkmal muss existieren | gut für vorhandene Merkmale | ja | vorhanden | [K] bleibt Grundlage |
| **N-C Typisierte Welteffekte** | geschlossene Liste Welteffektarten (entzünden, gefrieren …) mit Buchung | hoch | Quelle geprüft, Ziel nicht | mittel: Wirkung ohne Zielbedingung | ja | mittel | [V] nur zusammen mit N-D |
| **N-D Check- und Hindernisbausteine (Affordanzen)** | Merkmale/Objekte tragen Affordanzen (brennbar, Wasser, leicht …); Welteffekte wirken nur auf passende | hoch | Quelle **und** Ziel geprüft | gut: befristete Merkmale werden gebucht und verfallen | ja | mittel | [V] **Kern** |
| **N-E Begrenzte Skill-Tags mit Enginewirkung** | Aspekte/Funktionen eines Skills bestimmen, welche Welteffektarten er tragen darf | hoch | Quelle geprüft | gut | ja | klein | [V] **Kern** (macht Aspekte wirksam, B-18) |
| N-F Freier Effektcode durch das Modell | Modell formuliert Wirkung | maximal | keine | schlecht | keine | – | [X] (Kanon §8, PROG-05-Leitplanke) |
| N-G Zweites Nichtkampf-Skillsystem | eigene Talente für Handwerk, Kletter, Feuer … | – | – | – | – | groß | [X] (Auftrag, ENT-03-Geist) |

**Empfehlung: Affordanzmatrix = N-B + N-D + N-E, mit N-A für Triviales.** Ein bekannter Skill darf eine **Welteffektart** tragen, wenn seine Aspekte, Tags oder seine Composer-Funktion sie stützen (N-E). Die Wirkung tritt nur auf ein Ziel mit passender **Affordanz** ein (N-D). Größe und Schwierigkeit richten sich nach dem **Rang** des Handelnden und des Ziels (B-13). Gebucht wird über den vorhandenen Pfad `ability_world` (N-B).

## 3. Elemente der Matrix [V, Werte X]

**Welteffektarten (geschlossen):** entzünden, löschen, gefrieren, bewegen (leicht/Gas), erhellen, verhüllen, offenbaren, formen, sperren, aufbrechen, überwinden, heilen, reinigen, untersuchen.

**Affordanzen:** brennbar, brennend, Wasser, leicht, Gas, dunkel, verborgen, verschlossen, schwer, Kluft, Höhe, Erde/Stein, verletzt (Person mit Werteblatt), vergiftet, magisch, beschriftet.

**Größenstufen (Beispiel):** klein F · personengroß E · Gruppe/Raum D · Gebäude/Flussarm C · Landschaftsteil B · Region/Wetter nur als S-Weltereignis. Eine Stufe über dem eigenen Rang: erschwerte Probe mit Teilwirkung. Zwei Stufen darüber: nicht möglich, nichts wird verbraucht.

**Entscheidungsregel (J06):**
1. Ausgeschlossen? Teleportreise, Wiederbelebung, Gedankenlesen, Regionswetter, beliebige Fernsicht → ehrliche Grenze, nichts gebucht.
2. Kein Einsatz, keine Unsicherheit → **Erzählung**; keine Kosten, keine PP.
3. Quelle passt nicht zur Welteffektart → **keine Grundlage**. Heute zieht die Engine einen Prüfwürfel; Vorschlag: ehrliche Ablehnung, nichts verbraucht.
4. Ziel ohne passende Affordanz → **unmöglich**, nichts verbraucht.
5. Größe über dem Rang → erschwert (eine Stufe) oder nicht möglich (zwei Stufen).
6. Sonst **Probe**, wenn das Ergebnis unsicher und folgenreich ist, andernfalls **automatisch**. Gebucht werden Merkmalszustand oder befristetes Merkmal, Kosten und PP einmal je Skill und Ding (vorhandene Regel).

**Grenzen jeder Weltwirkung [V].** Nach dem Vorbild exakt begrenzter Alltagszauber (5e-Cantrips, Beleg 09) gelten drei Regeln:
- **Kein Schaden an Kampfteilnehmern:** Welteffekte zielen auf Dinge und Orte. Schaden an Personen entsteht nur im Kampf oder über vorhandene Gefahrenmerkmale.
- **Feste Dauer:** in Spielzeit.
- **Gleichzeitigkeitsgrenze:** Eine Person unterhält höchstens wenige selbst erzeugte befristete Merkmale (Beispielwert zwei [X]). Ein weiteres verdrängt das älteste.

**Ergebnis J06 (24 Absichten aus dem Auftrag und Gegenfällen):** erzählt 2, Probe 8, erschwerte Probe 3, automatisch 4, unmöglich 1, höherer Rang nötig 1, keine Grundlage 1, ausgeschlossen 4. Jede Absicht erhält genau eine Klasse, und gleiche Eingaben liefern gleiche Ergebnisse. Heute erreichbar sind nur `aufbrechen` und `überwinden` vollständig sowie `bewegen`/`löschen`/`offenbaren` teilweise.

## 4. Die Beispiele des Auftrags

| Beispiel | Einordnung | Buchung | Neuer Baustein |
|---|---|---|---|
| Feuer entzündet geeignete Gegenstände | entzünden auf brennbar; Lagerfeuer erzählt, Signalfeuer automatisch, Netz im Weg Probe | Zustand brennend am Merkmal/Objekt; Folgen (Rauch, Licht, Aufmerksamkeit) als Weltereignis | B-09 |
| Eis beeinflusst Wasser | gefrieren auf Wasser mit Größenstufe; Bach für zwei als E erschwert, als D normal; Fluss für Wagen ab C | befristetes Eismerkmal, begehbar bis zur Stufe | B-09, B-13 |
| Wind bewegt leichte Dinge | bewegen auf leicht/Gas; Papiere erzählt, Giftdampf Probe (heute schon über Gefahrenmerkmal) | Gefahrenmerkmal entschärft | (B-09) |
| Magische Barrieren | sperren: befristetes Hindernismerkmal mit Rang; Durchbrechen ist Engineprobe | Merkmal mit Dauer | B-09, B-13 |
| Heilung tatsächlich verletzter Personen | heilen auf verletzt (Werteblatt); Person ohne Blatt nur Erzählung | gebuchte LP | B-01 |
| Wahrnehmung bei Erkundung | offenbaren: nur vorhandene verborgene Merkmale/Anker; sonst ehrliches Nichts | Spielerwissen | B-08, B-13 |
| Physische Skills an Hindernissen | aufbrechen/überwinden – heute schon `ability_world` | Status | B-13 (Rang) |
| Schatten und Täuschung | Heimlichkeitsprobe bleibt; Shadow-Aspekt erleichtert, nie automatisch | Konzealment | Modifikator |
| Bewegung in der Welt | überwinden mit Größenstufe; Gruppe trennt sich nach Partyregeln | Ankunft nur über GO/Teilbewegung | B-09 |
| Magische Untersuchung von Gegenständen | untersuchen: gespeichertes Merkmal/Herkunft/Inschrift (G) | Spielerwissen | B-08 |

## 5. Schutz von Spielerfreiheit, Voraussetzungen, Weltkontinuität und Autorität

- **Freiheit:** Der Spieler darf jede kreative Absicht äußern. Die Matrix sagt nur, was gebucht wird. Erzählerische Ausgestaltung bleibt frei, ohne erfundene Zusatzwirkung.
- **Voraussetzungen:** Quelle (Skill) **und** Ziel (Affordanz) werden geprüft. Kein Feuer ohne Fire-Aspekt, kein Eis ohne Wasser.
- **Kontinuität:** Erzeugte Merkmale sind Engine-Merkmale mit Ort, Dauer und Status. Nach Ablauf sind sie fort. Eine erzählte, ungebuchte Eisbrücke trägt niemanden.
- **Autorität:** Reise, Ankunft, Dungeonfolge, Besitz, Zustimmung und Wissen anderer bleiben bei ihren Regeln. Eine Barriere verlegt keinen Dungeonabschnitt, und Untersuchung erfindet keine Herkunft.
- **Kosten und Einsatz:** Triviales ist kostenlos und bringt keine PP. Folgenreiches kostet und kann PP bringen (vorhandene Regel einmal je Skill und Ding).
- **Modellaufrufe:** keine zusätzlichen. Der Planner ergänzt `ability_world` höchstens um eine Welteffektart aus der geschlossenen Liste (`effect`), die Engine prüft.

## 6. Schutzfälle

1. Ein Skill ohne passende Quelle erzeugt keine Wirkung, auch wenn die Erzählung sie nahelegt.
2. Ein Welteffekt auf ein nicht etabliertes Ding erzeugt nicht automatisch ein Merkmal; nur Engine-Welteffekte erzeugen befristete Merkmale.
3. Heilung wirkt nur auf Personen mit Werteblatt und nie über das Maximum. Tote bleiben tot.
4. Offenbaren erfindet keine Anker, Fallen oder Herkunft.
5. Gefrieren trägt nur bis zur Größenstufe. Eine Eisbrücke zum Dungeon ersetzt keinen bekannten Weg und kein Tor.
6. Feuer an Gebäuden ist ein Weltereignis mit Folgen für Besitz und Personen. Es gelten die bestehenden Gewalt- und Besitzregeln.
7. Sperren schließt keine Weltorte dauerhaft. Die Sperre verfällt, und Gegner dürfen sie durchbrechen.
8. Täuschung und Verhüllen ändern Proben, nicht das Wissen anderer ohne Beobachtungsbeleg.
9. Triviale Nutzung bringt keine PP und keine Tat.
10. Revision oder Swipe entfernen gebuchte Merkmalszustände mit dem Zug.

## 7. Abhängigkeiten

- **B:** Weltbelege und PULSE-Hindernisse als Ziele; Wetter (ENT-131) wirkt auf Feuer und Eis.
- **C:** Reaktionen von NPCs auf sichtbare Magie und Hilfe (Haltungsnotizen).
- **D:** Bausteine RECOVER, FIND, REACH und GUARD nutzen kreative Lösungen ohne Sonderregeln.
- **E:** Hindernisrang und Probenschwierigkeit (B-13) sowie Größenstufen sind Kalibrierfragen.
- **G:** Kuriositäten (G-09), Fundstätten und Unikate liefern Affordanzen und Wahrheiten.
