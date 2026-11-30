# Forschung J · Beleg 04 – Modularer Fähigkeits- und Effektkatalog

**Erzeugt aus [`daten/faehigkeiten_katalog.json`](daten/faehigkeiten_katalog.json) durch [`prototypen/j03_katalog.mjs`](prototypen/j03_katalog.mjs); nicht von Hand bearbeiten.** [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [Bausteine](daten/enginebausteine.json) · [Prüfung J03](ausgaben/j03_katalogpruefung.md)

**Lesart.** Stand: **K** vorhanden (Kanon/Produkt .277), **Z** bestätigte Richtung, **V** Forschungsvorschlag, **X** nicht empfehlenswert. *Rang* ist der früheste denkbare Rangzugang: Ein Modul wird nie durch Levelaufstieg allein erworben, sondern über Rangzugang, Belege aus tatsächlichem Spiel und einen Lernmoment (Fachplan E B2). Alle Module bleiben im geschlossenen Effektschema; Name und Beschreibung tragen keine Zusatzwirkung (Kanon §8). Keine Werte, keine Freigabe.

**Gemeinsame Regeln aller Module [V].**
1. Geschlossenes Schema und Budgetregel (ein Merkmal je Complexity).
2. Mindestens zwei Gegenmittel, davon eines mit Mitteln desselben Rangzugangs.
3. Kosten oder Opportunitätskosten; keine Zusatzaktion ohne eigene Nutzerentscheidung (KAMPF-15).
4. Höchstens eine vorbereitete Reaktion je Figur und Runde (FFT-Slotprinzip).
5. Eine Zone je Band, ein Feld je Anwender, ein Ruf je Rufer (Lehre aus „spirit spam“, GW1).
6. Zustände stapeln nicht, Dauer ab Quellenzug.
7. Kontrolle mit Wirkungsschwelle je Wirkung (B-19).
8. NPC-Parität.

## Übersicht

| Kategorie | Module | davon Vorschläge | frühester Rang |
|---|---:|---:|---|
| Bewegung | 7 | 5 | D |
| Schutz anderer | 5 | 5 | D |
| Abfangen | 3 | 3 | D |
| Kontrolle | 7 | 7 | D |
| Konter | 3 | 3 | D |
| Vorbereitung und Reaktion | 4 | 4 | E |
| Flächenangriffe | 4 | 3 | D |
| Mehrbandangriffe | 3 | 3 | D |
| Temporäre Barrieren | 4 | 3 | D |
| Beschwörungen | 4 | 3 | C |
| Begleiterwesen | 3 | 3 | E |
| Täuschung | 4 | 3 | D |
| Magische Wahrnehmung | 4 | 3 | D |
| Transformation | 3 | 3 | C |
| Illusionen | 3 | 3 | C |
| Unterstützung | 4 | 4 | E |
| Heilung | 5 | 3 | D |
| Teamkombinationen | 3 | 3 | D |
| Elementare Wechselwirkungen | 3 | 3 | E |
| Nichtkampf | 10 | 7 | F |

## Bewegung

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-BEW-01 | Zweibandschritt | V | D | Neben | mittel | – |
| J-BEW-02 | Positionstausch | V | D | Neben | niedrig | B-01 |
| J-BEW-03 | Befreiungsschritt | V | D | Neben | niedrig | B-02, B-19 |
| J-BEW-04 | Durchgang (Blink durch Hindernis) | V | C | Neben (Kampf) / Zug (außerhalb) | hoch | B-09, B-13 |
| J-BEW-05 | Kletter- und Sprungweg | K | F | Zug (außerhalb), Haupt (im Kampf) | niedrig | B-13 |
| J-BEW-06 | Eilmarsch | V | D | Reiseoption | mittel | – |
| J-BEW-X1 | Teleportreise | X | – | – | hoch | – |

### J-BEW-01 · Zweibandschritt [V]

- **Spielerischer Nutzen:** Einmal je Zug zwei Bänder statt eines; Abstand gewinnen oder einen Fernkämpfer erreichen, Weitschlägen ausweichen (J04).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Erweiterung von reposition (bands 2) als Nebenaktion; nur außerhalb von Bindung.
- **Gegenmöglichkeiten:** Binden (J-KTR-02); Linie halten (J-ABF-03); Gegner mit Annäherungsangriff (extra_band); Fernkämpfer treffen über jedes Band
- **Ressourcen:** STA/MP wie Mobilitätstechnik; teurer als Einbandschritt
- **Haupt-/Nebenaktion:** Neben
- **Risiko dominanter Strategien:** mittel – verstärkt Fernkampfdominanz (KAMPF-10) und Kiten; nur mit Gegnern, die aufschließen oder binden können
- **NPC-Nutzbarkeit:** flinke Kreaturen (Großkatze, Raptor) und Duellanten; macht Gegner beweglicher (KAMPF-10)
- **Bestehende Bausteine:** `reposition`, `party_line`
- **Wirklich neue Mechanik:** keine

### J-BEW-02 · Positionstausch [V]

- **Spielerischer Nutzen:** Mit einem Verbündeten im benachbarten Band den Platz tauschen: der Schwerverwundete kommt aus dem Nahkampf, der Schützer hinein.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Partylinie: zwei Positionen vertauschen; nur mit Zustimmung bzw. taktischer Absprache des Begleiters.
- **Gegenmöglichkeiten:** Binden des Verbündeten; Flächenangriffe auf das Zielband; Gegner mit Zielpriorität auf Schwache
- **Ressourcen:** STA gering
- **Haupt-/Nebenaktion:** Neben
- **Risiko dominanter Strategien:** niedrig – kein Schadensgewinn, nur Umverteilung; Missbrauch für endlose Ruhephasen durch Begleiterzustimmung und Kosten begrenzt
- **NPC-Nutzbarkeit:** Wachen um einen Schutzbefohlenen, Rudel (Leitwolf tauscht mit verletztem Wolf)
- **Bestehende Bausteine:** `party_line`, `party_priority`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-BEW-03 · Befreiungsschritt [V]

- **Spielerischer Nutzen:** Eine Bindung (gebunden, umklammert) lösen und zugleich ein Band gewinnen; Antwort auf Kontrolle.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Entfernt den Zustand gebunden (B-02) mit Probe Körper gegen Quelle oder automatisch bis zur eigenen Rangschwelle (B-19).
- **Gegenmöglichkeiten:** höherrangige Bindung; erneutes Binden; Bewegungskosten in Feldern
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Neben
- **Risiko dominanter Strategien:** niedrig – macht Kontrolle beantwortbar statt dominant
- **NPC-Nutzbarkeit:** Gefangene, Ringer, Schlangen
- **Bestehende Bausteine:** `reposition`
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-BEW-04 · Durchgang (Blink durch Hindernis) [V]

- **Spielerischer Nutzen:** Sicht vorausgesetzt, durch ein Gitter oder eine Lücke auf die andere Seite; im Kampf: aus einer Bindung heraus.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Blink (reposition) plus Merkmal-Affordanz passierbar für Durchgang; Ziel muss sichtbar und erreichbar sein; keine Reise.
- **Gegenmöglichkeiten:** Sperrfelder/Schutzzauber (Merkmal mit Gegenaffordanz); unbekanntes Ziel; Kosten; Wahrnehmung der Wachen auf der anderen Seite
- **Ressourcen:** MP hoch
- **Haupt-/Nebenaktion:** Neben (Kampf) / Zug (außerhalb)
- **Risiko dominanter Strategien:** hoch – umgeht verschlossene Türen und Dungeonwege; deshalb nur Sicht, nur Abschnitt, nie Dungeonabschnittsfolge oder Tor (Kanon §7)
- **NPC-Nutzbarkeit:** Geister, Magier höherer Ränge
- **Bestehende Bausteine:** `reposition`, `features`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände, B-13 Rang von Hindernissen und Proben
- **Nichtkampf:** Gitter, Spalt, Fluss bei Sicht; niemals Teleportreise

### J-BEW-05 · Kletter- und Sprungweg [K]

- **Spielerischer Nutzen:** Hindernisse wie Mauer, Spalt oder Sims mit einem Mobilitätsskill überwinden.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** heute: ability_world auf obstacle mit Hauptwert gegen Schwierigkeit; künftig Größenstufe nach Rang (J06).
- **Gegenmöglichkeiten:** Schwierigkeit des Merkmals; Gefahrenmerkmal; Wetter/Dunkelheit
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Zug (außerhalb), Haupt (im Kampf)
- **Risiko dominanter Strategien:** niedrig – feste Schwierigkeiten werden ab D leicht (J01) – Rang des Hindernisses nötig
- **NPC-Nutzbarkeit:** Diebe, Kletterer, Raptoren (Flug ist Zugang, keine Zusatzbewegung)
- **Bestehende Bausteine:** `ability_world`, `features`
- **Wirklich neue Mechanik:** B-13 Rang von Hindernissen und Proben

### J-BEW-06 · Eilmarsch [V]

- **Spielerischer Nutzen:** Eine gewählte Reise schneller zurücklegen, wenn Zeit wirklich zählt (Frist, Verfolgung).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Reisedauer der gebuchten Etappe gekürzt; STA erschöpft; PULSE-Fenster bleiben je Etappe unverändert (ENT-59, ENT-35).
- **Gegenmöglichkeiten:** Erschöpfung am Ziel; Begleiter müssen mithalten; Gelände/Wetter
- **Ressourcen:** STA, Erholung danach
- **Haupt-/Nebenaktion:** Reiseoption
- **Risiko dominanter Strategien:** mittel – Zeit ist in Avereth billig; Gewinn nur bei Fristen. Keine Änderung der Ereignischance, keine Reise ohne Etappe
- **NPC-Nutzbarkeit:** Boten, Kuriere
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** keine
- **Hinweis:** berührt Fachplan B (Reisechronologie); nur mit B zusammen planen

### J-BEW-X1 · Teleportreise [X]

- **Spielerischer Nutzen:** Beliebige Orte ohne Reise erreichen.
- **Möglicher Rangzugang:** –
- **Mechanische Grundlage:** –
- **Gegenmöglichkeiten:** –
- **Ressourcen:** –
- **Haupt-/Nebenaktion:** –
- **Risiko dominanter Strategien:** hoch – entwertet Reise, Ortskenntnis (ENT-69), PULSE und Weltkontinuität; Kanon §7 keine universellen Teleports
- **NPC-Nutzbarkeit:** –
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** keine
- **Hinweis:** nicht empfehlenswert; höchstens fest verankerte Weltorte (Anker) als Ereignis, nie Skill

## Schutz anderer

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-SCH-01 | Schutzhaltung für einen Verbündeten | V | D | Haupt | niedrig | B-01 |
| J-SCH-02 | Schutzwall über ein Band | V | C | Haupt | mittel | B-01, B-16 |
| J-SCH-03 | Herausforderung (Markieren) | V | D | Neben oder Haupt (Kalibrierfrage) | mittel | B-02 |
| J-SCH-04 | Rettungsgriff | V | C | Neben | niedrig | B-01, B-03 |
| J-SCH-05 | Schadensteilung (Lebensband) | V | B | Haupt | hoch | B-05, B-16 |

### J-SCH-01 · Schutzhaltung für einen Verbündeten [V]

- **Spielerischer Nutzen:** Guard/Ward wirkt auf einen Verbündeten im eigenen oder benachbarten Band statt auf sich selbst.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** temp_def/temp_mdef/barrier mit Verbündetenziel (B-01); gleiche Caps wie auf sich.
- **Gegenmöglichkeiten:** Barriere durchbrechende Angriffe; Flächenangriffe auf mehrere Schwache; Gegner wechselt das Ziel
- **Ressourcen:** wie Guard/Ward
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – heute wirken alle Defensivwirkungen nur auf den Handelnden (Fachplan E B3); erste qualitative Gruppenrolle (ENT-168)
- **NPC-Nutzbarkeit:** Begleiter mit Defense-Tag, Tempelwachen; macht Schutzleistung messbar (E-K3, ENT-106)
- **Bestehende Bausteine:** `temp_def`, `temp_mdef`, `barrier`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-SCH-02 · Schutzwall über ein Band [V]

- **Spielerischer Nutzen:** Alle Verbündeten eines Bands erhalten eine geteilte Barriere.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** barrier mit Ziel ally_band; Barriere-LP geteilt (ein Pool), nicht je Person.
- **Gegenmöglichkeiten:** Mehrfachtreffer leeren den Pool; Angriffe auf ein anderes Band; Gegner wartet die Dauer ab
- **Ressourcen:** MP hoch, ggf. Unterhalt (B-16)
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Pool je Person wäre Vervielfachung – nur geteilter Pool
- **NPC-Nutzbarkeit:** Schlachtmagier, Tempelwächter, Schamanen der Monsterreiche
- **Bestehende Bausteine:** `barrier`, `party_line`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel, B-16 Reservierung/Unterhalt

### J-SCH-03 · Herausforderung (Markieren) [V]

- **Spielerischer Nutzen:** Ein Nahkampfgegner, der mit dem Herausforderer ENGAGED ist, richtet gegen andere Ziele weniger Schaden an.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Zustand markiert (B-02) mit Quelle; Minderung nur solange Quelle ENGAGED und handlungsfähig; Konsument resolveStrike.
- **Gegenmöglichkeiten:** den Herausforderer angreifen; sich lösen (Bandschritt); Fernkampf/Fläche; Kontrolle auf den Herausforderer
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Neben oder Haupt (Kalibrierfrage)
- **Risiko dominanter Strategien:** mittel – darf Gegner nicht zwingen (Spielerhoheit gilt auch für NPC-Entscheidungen nur als Kosten, nie als Befehl)
- **NPC-Nutzbarkeit:** Leibwachen, Leitwolf, Boss mit Gefolge (umgekehrt)
- **Bestehende Bausteine:** `party_line`
- **Wirklich neue Mechanik:** B-02 Zustandsliste

### J-SCH-04 · Rettungsgriff [V]

- **Spielerischer Nutzen:** Einen Verbündeten ein Band aus der Gefahr ziehen (aus ENGAGED, aus einem angekündigten Schlag).
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** erzwungene Bewegung (B-03) auf Verbündeten mit dessen Zustimmung bzw. Taktik; nur benachbart.
- **Gegenmöglichkeiten:** Bindung des Verbündeten; Gegner folgt; Fernangriffe
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Neben
- **Risiko dominanter Strategien:** niedrig – kann Rettungstaten belegen (ENT-106) – nur mit gebuchter Gefahr
- **NPC-Nutzbarkeit:** Sanitäter, Eltern-Kreaturen
- **Bestehende Bausteine:** `party_line`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel, B-03 Erzwungene Bewegung

### J-SCH-05 · Schadensteilung (Lebensband) [V]

- **Spielerischer Nutzen:** Ein Teil des Schadens an einer geschützten Person geht auf den Beschützer über.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Umleitung eines Prozentanteils (B-05) für Dauer; Beschützer kann daran sterben.
- **Gegenmöglichkeiten:** Fläche trifft beide; Gegner zielt auf den Beschützer; Dauer/Unterhalt
- **Ressourcen:** MP/STA Unterhalt
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – Ketten mehrerer Beschützer würden Schaden verdünnen – höchstens ein Band je Person
- **NPC-Nutzbarkeit:** Half-Divine-Wächter, Ordenskrieger
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-05 Abfangen/Umleiten, B-16 Reservierung/Unterhalt

## Abfangen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-ABF-01 | Dazwischentreten | V | D | Haupt (Bereitschaft) | niedrig | B-04, B-05 |
| J-ABF-02 | Geschossabwehr mit Schild | V | C | Haupt (Bereitschaft) | niedrig | B-04, B-05 |
| J-ABF-03 | Linie halten | V | D | Haltung statt Bandschritt (Neben) | mittel | B-21 |

### J-ABF-01 · Dazwischentreten [V]

- **Spielerischer Nutzen:** Bis zum eigenen nächsten Zug wird der erste Nahkampfschlag gegen einen benachbarten Verbündeten auf den Abfangenden umgeleitet.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** vorbereitete Reaktion (B-04) mit Umleitung (B-05); einmal je Runde.
- **Gegenmöglichkeiten:** mehrere Angreifer (nur der erste); Fernkampf und Fläche; Gegner greift zuerst den Abfangenden an; Kontrolle bricht die Bereitschaft
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** niedrig – kostet den eigenen Angriff – echte Rollenentscheidung
- **NPC-Nutzbarkeit:** Leibwachen, Rudelmütter, Wächter des Bosses
- **Bestehende Bausteine:** `party_line`
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion, B-05 Abfangen/Umleiten

### J-ABF-02 · Geschossabwehr mit Schild [V]

- **Spielerischer Nutzen:** Den ersten Fernangriff gegen einen benachbarten Verbündeten mit dem Schild abfangen.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** wie J-ABF-01, Auslöser Fernangriff; verlangt getragenen Schild.
- **Gegenmöglichkeiten:** magische Geschosse (außer mit Merkmal); Fläche; zwei Schützen
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** niedrig – Gegenstück zur Fernkampfdominanz
- **NPC-Nutzbarkeit:** Schildträger, gepanzerte Wesen
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion, B-05 Abfangen/Umleiten

### J-ABF-03 · Linie halten [V]

- **Spielerischer Nutzen:** Gegner, die an dem Haltenden vorbei zu einem Verbündeten dahinter wollen, bleiben zuerst bei ihm (ENGAGED).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Zonenkontrolle auf der Partylinie (B-21); höchstens so viele Gegner wie Haltende; Körpergröße zählt.
- **Gegenmöglichkeiten:** Flug als Zugang (Raptor) nur mit ausdrücklicher Fähigkeit; Fernkampf; Überzahl; Stoß auf den Haltenden
- **Ressourcen:** keine (Haltung) oder STA je Runde
- **Haupt-/Nebenaktion:** Haltung statt Bandschritt (Neben)
- **Risiko dominanter Strategien:** mittel – ändert die NPC-Annäherung grundlegend; kalibrieren mit V2-Gruppenpfaden (ENT-194)
- **NPC-Nutzbarkeit:** Torwachen, Schildwall von Goblins, Bär vor seinem Bau
- **Bestehende Bausteine:** `party_line`
- **Wirklich neue Mechanik:** B-21 Linie halten

## Kontrolle

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-KTR-01 | Stoß | V | D | Haupt (oder Reiter mit Budgetmerkmal) | mittel | B-03, B-19 |
| J-KTR-02 | Binden | V | D | Haupt | mittel | B-02, B-19 |
| J-KTR-03 | Verzögern | V | C | Haupt | mittel | B-02, B-19 |
| J-KTR-04 | Schweigen | V | C | Haupt | mittel | B-02, B-19 |
| J-KTR-05 | Betäuben | V | B | Haupt | hoch | B-02, B-19 |
| J-KTR-06 | Entwaffnen | V | D | Haupt | mittel | B-02 |
| J-KTR-07 | Drohgebärde und Kapitulationsangebot | V | C | Haupt | niedrig | – |

### J-KTR-01 · Stoß [V]

- **Spielerischer Nutzen:** Ziel ein Band wegstoßen (oder heranziehen); unterbricht Ankündigungen am Band (J04).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Angriffsreiter oder eigene Aktion mit erzwungener Bewegung (B-03); Schwelle nach Körperplan/Rang (B-19).
- **Gegenmöglichkeiten:** schwere Körperpläne (Oger, gepanzerte Bestie) widerstehen; Ziel kehrt im eigenen Zug zurück; Linie halten
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt (oder Reiter mit Budgetmerkmal)
- **Risiko dominanter Strategien:** mittel – mit Kiten kombinierbar; Kosten und Körperplanschwelle nötig
- **NPC-Nutzbarkeit:** Oger, Bär, Windgeister – macht Gegner gefährlicher ohne HP
- **Bestehende Bausteine:** `skill_growth`
- **Wirklich neue Mechanik:** B-03 Erzwungene Bewegung, B-19 Wirkungsschwelle nach Rang

### J-KTR-02 · Binden [V]

- **Spielerischer Nutzen:** Ziel kann bis Ende seines nächsten Zugs kein Band wechseln.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Zustand gebunden (B-02) mit Schwelle (B-19).
- **Gegenmöglichkeiten:** Befreiungsschritt; Fernkämpfer handeln weiter; Verbündete befreien; körperlose Wesen
- **Ressourcen:** MP/STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – zusammen mit Fernkampf stark; nur ein gebundenes Ziel je Anwender
- **NPC-Nutzbarkeit:** Spinnen (Netz), Schlangen, Fallensteller
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-KTR-03 · Verzögern [V]

- **Spielerischer Nutzen:** Ziel handelt in der nächsten Runde nach allen anderen.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Zustand verlangsamt (B-02) wirkt auf initiativeOrder der nächsten Runde.
- **Gegenmöglichkeiten:** hohe Initiative als Schwelle; Dauer eine Runde; keine Stapelung
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – verändert Aktionsreihenfolge – nur eine Runde, nicht stapelbar
- **NPC-Nutzbarkeit:** Eisgeister, Frostwürmer
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-KTR-04 · Schweigen [V]

- **Spielerischer Nutzen:** Ziel kann bis Ende seines nächsten Zugs keine MP-Techniken nutzen.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Zustand schweigend (B-02) mit Schwelle (B-19).
- **Gegenmöglichkeiten:** körperliche Angriffe bleiben; kurze Dauer; höherrangige Ziele nur abgeschwächt
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – kann Magier-Gegner auslöschen – deshalb Rangschwelle
- **NPC-Nutzbarkeit:** Gegenmagier, Tempelinquisitoren, Schamanen
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-KTR-05 · Betäuben [V]

- **Spielerischer Nutzen:** Ziel verliert seine nächste Hauptaktion.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Zustand betäubt (B-02); gegen Ziele über der Schwelle nur taumelnd (keine Nebenaktion) (B-19).
- **Gegenmöglichkeiten:** Bosse und höhere Ränge nur abgeschwächt; einmal je Ziel und Kampf; hohe Kosten
- **Ressourcen:** MP/STA sehr hoch
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – Aktionsentzug ist die stärkste Kontrolle; vor B nicht empfehlen
- **NPC-Nutzbarkeit:** B-Wesen, Half-Divine
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-KTR-06 · Entwaffnen [V]

- **Spielerischer Nutzen:** Ein bewaffneter Humanoider verliert seinen Waffenangriff, bis er eine Nebenaktion zum Aufheben nutzt.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Zustand entwaffnet (B-02); Waffe bleibt am Profil (Monster A2: vor dem Tod kein Gegenstand).
- **Gegenmöglichkeiten:** natürliche Angriffe; Nebenaktion zum Aufheben; Körperplan ohne Waffe
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Kanonfrage: Monster A2 – die Waffe darf nicht zum Bodenobjekt werden; nur als Zustand
- **NPC-Nutzbarkeit:** Duellanten, Stadtwachen
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste
- **Hinweis:** braucht Nutzerentscheidung zur Vereinbarkeit mit Monster A2 (Kanon §4)

### J-KTR-07 · Drohgebärde und Kapitulationsangebot [V]

- **Spielerischer Nutzen:** Eine sichtbar überlegene Figur bietet glaubwürdig Kapitulation an; der Gegner entscheidet weiter selbst.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** bestehender Kapitulations-/Verhandlungspfad (surrender, KAMPF-07); Rangunterschied als belegter Kontext für die NPC-Entscheidung, keine Moralzahl (ENT-22).
- **Gegenmöglichkeiten:** Fanatiker, Tiere ohne Sapienz; Gruppenstolz; Gegner flieht statt zu kapitulieren
- **Ressourcen:** Haupt- oder Nebenaktion (Ansprache)
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – keine Zwangswirkung; Flucht und Kapitulation bleiben Erzählabsicht der Figur
- **NPC-Nutzbarkeit:** Banditenanführer gegenüber Schwächeren
- **Bestehende Bausteine:** `surrender`
- **Wirklich neue Mechanik:** keine

## Konter

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-KON-01 | Riposte (Lauern im Nahkampf) | V | D | Haupt (Bereitschaft) | niedrig | B-04 |
| J-KON-02 | Zauberbruch | V | C | Haupt (Bereitschaft) | mittel | B-04, B-19 |
| J-KON-03 | Parade gegen Ankündigung | V | D | Haupt (Bereitschaft) | niedrig | B-04, B-10 |

### J-KON-01 · Riposte (Lauern im Nahkampf) [V]

- **Spielerischer Nutzen:** Bis zum eigenen nächsten Zug trifft der erste Nahkampfangreifer auf einen Gegenschlag.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** vorbereitete Reaktion (B-04), Antwort Basic Attack/Waffenschlag mit geminderter Kraft; ersetzt den eigenen Angriff (KAMPF-12 Konter/Lauer).
- **Gegenmöglichkeiten:** Fernkampf/Fläche; Gegner greift anderen an; nur erster Angreifer
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** niedrig – kein Zusatzschaden ohne Verzicht auf eigenen Angriff
- **NPC-Nutzbarkeit:** Duellanten, Skorpione, Fechtmeister
- **Bestehende Bausteine:** `post_attack_temp_def`, `skill_growth`
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion

### J-KON-02 · Zauberbruch [V]

- **Spielerischer Nutzen:** Der erste magische Angriff gegen sich oder einen benachbarten Verbündeten bis zum eigenen Zug wird stark gemindert.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** vorbereitete Reaktion (B-04) mit Minderung oder Aufhebung bei Rangschwelle (B-19).
- **Gegenmöglichkeiten:** physische Angriffe; zwei Zauberer; Kosten auch ohne Auslösung
- **Ressourcen:** MP (bei Vorbereitung)
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** mittel – Aufhebung statt Minderung erst ab B
- **NPC-Nutzbarkeit:** Gegenmagier, Akademiemeister in Caelreth
- **Bestehende Bausteine:** `incoming_damage_reduction`
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion, B-19 Wirkungsschwelle nach Rang

### J-KON-03 · Parade gegen Ankündigung [V]

- **Spielerischer Nutzen:** Hebt genau einen angekündigten Nahkampfschlag auf (J04: einzige Defensive mit klarem Zweck gegen große Einzeltreffer).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** vorbereitete Reaktion (B-04) mit Auslöser Ankündigung (B-10); nur gegen angekündigte Schläge.
- **Gegenmöglichkeiten:** unangekündigte Schläge; Fläche; Fernkampf; Finte des Gegners (falsche Ankündigung, nur Signatur)
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** niedrig – nur so stark wie die Signaturen der Gegner; kein Dauereffekt
- **NPC-Nutzbarkeit:** Meisterfechter, Ritter
- **Bestehende Bausteine:** `temp_def`
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion, B-10 Ankündigung/Ladung

## Vorbereitung und Reaktion

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-REA-01 | Lauern (Fernkampf) | V | D | Haupt (Bereitschaft) | niedrig | B-04 |
| J-REA-02 | Fallen stellen | V | E | Zug (außerhalb des Kampfes) | mittel | B-09, B-13 |
| J-REA-03 | Kampfvorbereitung | V | D | Zug vor dem Kampf | mittel | B-16 |
| J-REA-04 | Aufgeladener Schlag | V | D | Haupt (Laden) + Haupt (Auslösen) | mittel | B-10 |

### J-REA-01 · Lauern (Fernkampf) [V]

- **Spielerischer Nutzen:** Einen Fernangriff vorbereiten, der den ersten Gegner trifft, der ein bestimmtes Band betritt.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** vorbereitete Reaktion (B-04), Auslöser Bandeintritt; verbraucht die Hauptaktion des Zugs.
- **Gegenmöglichkeiten:** Gegner bleibt stehen oder schießt selbst; Deckung; Köder (Begleiter, Gefolge)
- **Ressourcen:** Skillkosten bei Auslösung
- **Haupt-/Nebenaktion:** Haupt (Bereitschaft)
- **Risiko dominanter Strategien:** niedrig – Wartezug ohne Auslösung ist verloren – echte Wette
- **NPC-Nutzbarkeit:** Schützen auf Mauern, Goblinschamane in Deckung
- **Bestehende Bausteine:** `party_line`
- **Wirklich neue Mechanik:** B-04 Vorbereitete Reaktion

### J-REA-02 · Fallen stellen [V]

- **Spielerischer Nutzen:** Vor einem erwarteten Kampf an einem Ort eine Falle anlegen, die Gegner beim Betreten auslösen.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** engine-eigenes Gefahrenmerkmal (features: hazard, trigger enter) mit Rang und Schwierigkeit (B-09, B-13); Zeit und Material.
- **Gegenmöglichkeiten:** Wahrnehmung der Gegner; Gegner nehmen anderen Weg; Zeitbedarf; nur am eigenen Ort, keine Fernfalle
- **Ressourcen:** Zeit, Material, ggf. Gegenstand
- **Haupt-/Nebenaktion:** Zug (außerhalb des Kampfes)
- **Risiko dominanter Strategien:** mittel – Farmen durch Fallenkette verhindern: Gegner reagieren auf entdeckte Fallen, eine Falle je Abschnitt
- **NPC-Nutzbarkeit:** Goblins, Wilderer, Fallensteller-Banditen
- **Bestehende Bausteine:** `features`, `ambush`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände, B-13 Rang von Hindernissen und Proben
- **Nichtkampf:** Jagd, Verteidigung eines Lagers

### J-REA-03 · Kampfvorbereitung [V]

- **Spielerischer Nutzen:** Vor einem absehbaren Kampf eine Schutz- oder Stärkungswirkung aufbauen, die in die ersten Runden hineinreicht.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Wirkung mit Dauer in Runden ab Kampfbeginn und gebundener Ressource (B-16).
- **Gegenmöglichkeiten:** Hinterhalt verhindert die Vorbereitung; Dauer; reservierte MP fehlen im Kampf
- **Ressourcen:** MP reserviert
- **Haupt-/Nebenaktion:** Zug vor dem Kampf
- **Risiko dominanter Strategien:** mittel – darf nicht jeden Kampf entwerten – nur bei sichtbar bevorstehendem Kampf
- **NPC-Nutzbarkeit:** Wachen vor dem Tor, Boss in seiner Kammer
- **Bestehende Bausteine:** `barrier`, `temp_def`
- **Wirklich neue Mechanik:** B-16 Reservierung/Unterhalt

### J-REA-04 · Aufgeladener Schlag [V]

- **Spielerischer Nutzen:** Einen Zug laden, im nächsten mit großer Kraft auslösen – die Spieler-Seite der Gegnersignatur.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Ankündigung (B-10) für den PC; Abbruch durch Kontrolle oder Treffer über Schwelle.
- **Gegenmöglichkeiten:** Gegner weicht aus (Band); Kontrolle; Parade
- **Ressourcen:** STA/MP hoch
- **Haupt-/Nebenaktion:** Haupt (Laden) + Haupt (Auslösen)
- **Risiko dominanter Strategien:** mittel – subtraktive Verteidigung bevorzugt große Einzeltreffer (J04) – Faktor vorsichtig kalibrieren
- **NPC-Nutzbarkeit:** Oger, Bären, Belagerungsmagier
- **Bestehende Bausteine:** `next_attack_buff`
- **Wirklich neue Mechanik:** B-10 Ankündigung/Ladung

## Flächenangriffe

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-FLA-K | Bandfläche (Cleave, Arcane Wave, Fan of Blades) | K | F | Haupt | niedrig | – |
| J-FLA-01 | Kettenschlag | V | D | Haupt | niedrig | – |
| J-FLA-02 | Nachglühendes Feld | V | C | Haupt | mittel | B-06, B-18 |
| J-FLA-03 | Flächenstoß | V | B | Haupt | hoch | B-03, B-19 |

### J-FLA-K · Bandfläche (Cleave, Arcane Wave, Fan of Blades) [K]

- **Spielerischer Nutzen:** Alle Gegner im gewählten Band oder um sich treffen, Verbündete geschont.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** area caster_engaged/target_band (Kanon §5).
- **Gegenmöglichkeiten:** Gegner verteilen sich über Bänder (R2-06); Einzelziel mit hoher Verteidigung
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – vorhanden und kalibriert
- **NPC-Nutzbarkeit:** Begleiter mit Startertechniken
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** keine

### J-FLA-01 · Kettenschlag [V]

- **Spielerischer Nutzen:** Trifft ein Ziel und springt auf einen zweiten Gegner im benachbarten Band über (geminderter Anteil).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** neue Flächenform chain im geschlossenen area-Schema (Budgetmerkmal), Anteil wie area 0,75 oder darunter.
- **Gegenmöglichkeiten:** nur ein Gegner; Gegner weit verteilt; Barrieren
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – Budgetregel content.6 gilt weiter (ein Merkmal je Complexity)
- **NPC-Nutzbarkeit:** Blitzgeister, Kampfmagier
- **Bestehende Bausteine:** `area`, `skill_growth`
- **Wirklich neue Mechanik:** keine
- **Hinweis:** Erweiterung des Flächenschemas (KAMPF-06 Rest)

### J-FLA-02 · Nachglühendes Feld [V]

- **Spielerischer Nutzen:** Eine Bandfläche hinterlässt für eine Runde einen Elementzustand (brennend, unterkühlt).
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** area plus Zone (B-06) mit Elementzustand (B-18).
- **Gegenmöglichkeiten:** Band verlassen; Elementresistenz; Gegenelement (Wasser löscht)
- **Ressourcen:** MP hoch
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Zonen stapeln sich nicht; eine Zone je Band
- **NPC-Nutzbarkeit:** Feuersalamander, Drakoniden
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** B-06 Zone/Feld, B-18 Elementzustand und Wechselwirkung

### J-FLA-03 · Flächenstoß [V]

- **Spielerischer Nutzen:** Alle Gegner eines Bands ein Band wegstoßen.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** erzwungene Bewegung (B-03) über area, Schwelle je Körperplan.
- **Gegenmöglichkeiten:** schwere Körperpläne; Linie halten des Gegners; hohe Kosten
- **Ressourcen:** MP/STA sehr hoch
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – kann Nahkampfgruppen dauerhaft fernhalten – B-Rang, einmal je Kampf
- **NPC-Nutzbarkeit:** Sturmwesen, B-Magier
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** B-03 Erzwungene Bewegung, B-19 Wirkungsschwelle nach Rang

## Mehrbandangriffe

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-MBA-01 | Durchschlag | V | D | Haupt | niedrig | – |
| J-MBA-02 | Zweibandwelle | V | C | Haupt | mittel | – |
| J-MBA-03 | Weitschuss | V | C | Haupt | mittel | – |

### J-MBA-01 · Durchschlag [V]

- **Spielerischer Nutzen:** Trifft das Ziel und den nächsten Gegner dahinter im folgenden Band.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Flächenform line im area-Schema; Budgetmerkmal.
- **Gegenmöglichkeiten:** Gegner nicht hintereinander; Deckung; Abfangen
- **Ressourcen:** STA/MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – KAMPF-06 nennt einzelne Mehrband-Skills als Rest
- **NPC-Nutzbarkeit:** Lanzenreiter, Armbrustschützen
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** keine

### J-MBA-02 · Zweibandwelle [V]

- **Spielerischer Nutzen:** Eine Fläche über zwei benachbarte Bänder mit geringerem Anteil.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** area target_band über zwei Bänder, Anteil unter 0,75; zwei Budgetmerkmale.
- **Gegenmöglichkeiten:** Verteilung über drei Bänder; Barrieren; Kosten
- **Ressourcen:** MP hoch
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – gegen Mehrbandgruppen (R2-06) stark – Anteil begrenzen
- **NPC-Nutzbarkeit:** Drachen (Atem), Sturmrufer
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** keine

### J-MBA-03 · Weitschuss [V]

- **Spielerischer Nutzen:** Ein Ziel jenseits von LONG treffen, etwa einen Fliehenden oder einen Späher außerhalb des Kampfes.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Reichweitenmerkmal über LONG (neue Bandgrenze 'FAR' nur für diesen Angriff) – berührt Fluchtregeln.
- **Gegenmöglichkeiten:** Deckung; Sicht; Flucht bleibt möglich (nur ein Schuss)
- **Ressourcen:** STA, Munition
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Fluchtregeln (Kanon Party, KAMPF-13) nicht unterlaufen
- **NPC-Nutzbarkeit:** Elitejäger, Wachtürme
- **Bestehende Bausteine:** `skill_growth`
- **Wirklich neue Mechanik:** keine
- **Hinweis:** braucht Prüfung der Fluchtregel

## Temporäre Barrieren

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-BAR-K | Barriere auf sich (Arcane Ward) | K | F | Haupt | niedrig | – |
| J-BAR-01 | Sperrwand | V | C | Haupt | mittel | B-06 |
| J-BAR-02 | Erdwall-Deckung | V | D | Haupt | niedrig | B-09 |
| J-BAR-03 | Kuppel | V | B | Haupt | hoch | B-06, B-16 |

### J-BAR-K · Barriere auf sich (Arcane Ward) [K]

- **Spielerischer Nutzen:** Absorbiert Schaden bis zum eigenen nächsten Zug.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** barrier mit Cap je Complexity.
- **Gegenmöglichkeiten:** Mehrfachtreffer; Warten
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – vorhanden
- **NPC-Nutzbarkeit:** Begleiter-Mages
- **Bestehende Bausteine:** `barrier`
- **Wirklich neue Mechanik:** keine

### J-BAR-01 · Sperrwand [V]

- **Spielerischer Nutzen:** Eine Wand zwischen zwei Bändern: Gegner können sie eine Runde lang nicht durchschreiten.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Zone (B-06) als Bandgrenze mit Haltbarkeit; Durchbrechen ist ein Angriff auf die Wand.
- **Gegenmöglichkeiten:** Wand angreifen; Fernkampf über die Wand; Flug nur mit ausdrücklicher Fähigkeit; Dauer
- **Ressourcen:** MP hoch
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – zusammen mit Fernkampf stark; eine Wand je Anwender
- **NPC-Nutzbarkeit:** Erdgeister, Belagerungsmagier
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-06 Zone/Feld
- **Nichtkampf:** Gang absperren, Steinschlag abhalten – als befristetes Hindernismerkmal (B-09)

### J-BAR-02 · Erdwall-Deckung [V]

- **Spielerischer Nutzen:** Teildeckung für sich oder einen Verbündeten auf Distanz schaffen.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** bestehende Teildeckung (−25 % über Distanz) als befristetes Merkmal.
- **Gegenmöglichkeiten:** Piercing-Techniken (cover-Schritt); Nahkampf (Deckung wirkt nicht ENGAGED); Fläche
- **Ressourcen:** MP/STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – nutzt vorhandene Deckungsregel
- **NPC-Nutzbarkeit:** Goblins hinter Fässern, Erdmagier
- **Bestehende Bausteine:** `cover`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände

### J-BAR-03 · Kuppel [V]

- **Spielerischer Nutzen:** Ein Band ist eine Runde lang für Fernangriffe von außen nicht erreichbar.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Zone (B-06) mit voller Deckung gegen Angriffe von außerhalb; Nahkampf im Band bleibt.
- **Gegenmöglichkeiten:** Nahkampf hinein; Domain-Zusammenstoß; Dauer, Unterhalt
- **Ressourcen:** MP sehr hoch, Unterhalt
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – volle Deckung ist heute 'nicht angreifbar' – nur kurz und teuer
- **NPC-Nutzbarkeit:** Half-Divine-Wächter
- **Bestehende Bausteine:** `cover`
- **Wirklich neue Mechanik:** B-06 Zone/Feld, B-16 Reservierung/Unterhalt

## Beschwörungen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-BES-01 | Elementargeist | V | C | Haupt (Ruf), Neben (Befehl) | mittel | B-07 |
| J-BES-02 | Ruf an die Tiere des Ortes | V | C | Haupt | niedrig | B-07 |
| J-BES-03 | Spektralwaffe | V | C | Neben (Befehl) | mittel | B-07, B-16 |
| J-BES-X1 | Totenerweckung als Diener | X | – | – | hoch | – |

### J-BES-01 · Elementargeist [V]

- **Spielerischer Nutzen:** Ein Geist mit fester Vorlage kämpft für einige Runden mit.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** gerufene Kampfeinheit (B-07): handelt nur auf Befehl als Nebenaktion des Rufers (KAMPF-05-Leitplanke: ein Wesen, Befehl = Nebenaktion, keine Gratisaktionen).
- **Gegenmöglichkeiten:** Geist hat eigene LP; Kontrolle/Schweigen auf den Rufer; endet bei Kampfunfähigkeit des Rufers; keine XP, keine Beute
- **Ressourcen:** MP hoch, ggf. Unterhalt
- **Haupt-/Nebenaktion:** Haupt (Ruf), Neben (Befehl)
- **Risiko dominanter Strategien:** mittel – Aktionsökonomie: ohne Befehlskosten verdoppelt sich die Zugzahl
- **NPC-Nutzbarkeit:** Schamanen, Totenbeschwörer (Lorefrage), Geisterhüter
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-07 Gerufene Kampfeinheit

### J-BES-02 · Ruf an die Tiere des Ortes [V]

- **Spielerischer Nutzen:** Ein Tier einer tatsächlich vorhandenen Population eilt zu Hilfe.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** B-07 mit Vorlage aus der Population am Ort (Weltbestand); ohne passende Population nichts.
- **Gegenmöglichkeiten:** keine Population (Stadt, Dungeon); Tier flieht bei Verwundung; Ökologie: Raubtiere gehorchen nicht
- **Ressourcen:** MP/STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – Ökologie bleibt maßgeblich, keine Erfindung von Tieren
- **NPC-Nutzbarkeit:** Druiden des Verdant Fang Court, Waldgeister
- **Bestehende Bausteine:** `living`
- **Wirklich neue Mechanik:** B-07 Gerufene Kampfeinheit

### J-BES-03 · Spektralwaffe [V]

- **Spielerischer Nutzen:** Eine schwebende Waffe greift auf Befehl ein Ziel an.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** B-07 ohne LP (nicht angreifbar), Befehl kostet die Nebenaktion, Dauer begrenzt.
- **Gegenmöglichkeiten:** Dauer; Zauberbruch; Kampfunfähigkeit des Rufers
- **Ressourcen:** MP Unterhalt (B-16)
- **Haupt-/Nebenaktion:** Neben (Befehl)
- **Risiko dominanter Strategien:** mittel – unangreifbare Einheit = reiner Zusatzschaden: Nebenaktion bindet Bewegung
- **NPC-Nutzbarkeit:** Templer, Waffenmeister
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-07 Gerufene Kampfeinheit, B-16 Reservierung/Unterhalt

### J-BES-X1 · Totenerweckung als Diener [X]

- **Spielerischer Nutzen:** Gefallene als Kämpfer erheben.
- **Möglicher Rangzugang:** –
- **Mechanische Grundlage:** –
- **Gegenmöglichkeiten:** –
- **Ressourcen:** –
- **Haupt-/Nebenaktion:** –
- **Risiko dominanter Strategien:** hoch – Lore-, Ethik- und Beutefragen (Leichen, Personen mit Geschichte); berührt NPC-Identität
- **NPC-Nutzbarkeit:** –
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** keine
- **Hinweis:** nur als ausdrückliche Lore-Entscheidung des Nutzers; bis dahin nicht empfehlen

## Begleiterwesen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-BGL-01 | Tiergefährte | V | E | eigener Zug des Gefährten | mittel | B-20 |
| J-BGL-02 | Vertrauter | V | C | Zug (außerhalb), Neben (Kampf) | mittel | B-20, B-08, B-16 |
| J-BGL-03 | Reittier | V | D | Reise / Haupt (Ansturm) | mittel | B-20 |

### J-BGL-01 · Tiergefährte [V]

- **Spielerischer Nutzen:** Ein gezähmtes Tier reist und kämpft als Partymitglied.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** nicht sprechender Gefährte (B-20) im bestehenden Partysystem; eigene XP/PP-Anteile, Tod möglich; Zähmung als Vorgang über Zeit (kein Würfelfang).
- **Gegenmöglichkeiten:** Tier kann sterben oder fliehen; Wild-/Raubtiere nicht beliebig zähmbar; Begleiterhöchstzahl (PARTY-05)
- **Ressourcen:** Zeit, Futter erzählt (keine Unterhaltspflicht)
- **Haupt-/Nebenaktion:** eigener Zug des Gefährten
- **Risiko dominanter Strategien:** mittel – Aktionsökonomie wie ein Begleiter; keine zweite Gefährtenart neben Personen
- **NPC-Nutzbarkeit:** Jäger mit Hund, Falkner
- **Bestehende Bausteine:** `party_line`, `party_priority`
- **Wirklich neue Mechanik:** B-20 Nicht sprechender Gefährte

### J-BGL-02 · Vertrauter [V]

- **Spielerischer Nutzen:** Kleines magisches Wesen späht voraus und meldet, was es sieht.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** B-20 ohne Kampfrolle; Wahrnehmung am Ort des Vertrauten (B-08), nur Vorhandenes.
- **Gegenmöglichkeiten:** wird bemerkt und angegriffen; Reichweite; kann nichts tragen oder öffnen
- **Ressourcen:** MP Unterhalt (B-16)
- **Haupt-/Nebenaktion:** Zug (außerhalb), Neben (Kampf)
- **Risiko dominanter Strategien:** mittel – Erkundung darf nicht trivial werden – nur Sichtweite, nie verborgene Anker ohne Probe
- **NPC-Nutzbarkeit:** Hexen, Akademiemagier
- **Bestehende Bausteine:** `search`
- **Wirklich neue Mechanik:** B-20 Nicht sprechender Gefährte, B-08 Offenbaren, B-16 Reservierung/Unterhalt

### J-BGL-03 · Reittier [V]

- **Spielerischer Nutzen:** Schnellere Reise auf Straßen, Anstürmen im Kampf.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Gegenstand/Gefährte mit Reiseoption; Ansturm als extra_band-Reiter.
- **Gegenmöglichkeiten:** Gelände, Dungeons (kein Reittier); Tier verletzbar; Stall/Unterkunft
- **Ressourcen:** Kaufpreis, erzählte Pflege
- **Haupt-/Nebenaktion:** Reise / Haupt (Ansturm)
- **Risiko dominanter Strategien:** mittel – Reisezeit und PULSE bleiben je Etappe (Fachplan B)
- **NPC-Nutzbarkeit:** Ritter, Kuriere
- **Bestehende Bausteine:** `extra_band`
- **Wirklich neue Mechanik:** B-20 Nicht sprechender Gefährte
- **Hinweis:** mit Fachplan B (Reise) abstimmen

## Täuschung

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-TAE-K | Finte | K | F | Haupt | niedrig | – |
| J-TAE-01 | Ablenkung | V | D | Haupt | mittel | B-02 |
| J-TAE-02 | Schattenwechsel | V | C | Haupt | hoch | B-09 |
| J-TAE-03 | Verkleidung | V | C | Zug | hoch | B-15 |

### J-TAE-K · Finte [K]

- **Spielerischer Nutzen:** Nächster Angriff +Prozent.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** next_attack_buff.
- **Gegenmöglichkeiten:** Ziel wechseln; Kampfende
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – vorhanden
- **NPC-Nutzbarkeit:** Duellanten
- **Bestehende Bausteine:** `next_attack_buff`
- **Wirklich neue Mechanik:** keine

### J-TAE-01 · Ablenkung [V]

- **Spielerischer Nutzen:** Ein Gegner richtet seinen nächsten Angriff auf eine falsche Stelle oder Person.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Zustand getäuscht (B-02) nach Probe gegen PER des Ziels; Tiere und Sapiente unterschiedlich.
- **Gegenmöglichkeiten:** Wahrnehmungsstarke Gegner; magische Wahrnehmung; nur ein Angriff
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – nur einmal je Ziel und Kampf, sonst Endlosschleife
- **NPC-Nutzbarkeit:** Diebe, Fuchsartige
- **Bestehende Bausteine:** `stealth`
- **Wirklich neue Mechanik:** B-02 Zustandsliste

### J-TAE-02 · Schattenwechsel [V]

- **Spielerischer Nutzen:** Mitten im Kampf in Deckung/Dunkelheit verschwinden und neu ansetzen.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** bestehende Heimlichkeitsprobe gegen alle Beobachter, nur mit tatsächlicher Affordanz dunkel/Deckung; Erfolg gewährt keinen Hinterhaltkrit, sondern eine freie Positionswahl.
- **Gegenmöglichkeiten:** Licht (erhellen); Wahrnehmungssignaturen (J-GEG); Aufmerksamkeit nach Kampf (wary_min)
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – Hinterhalt-Krit je Runde wäre dominant (V2: Rogue-Heimlichkeit schon stark) – kein Krit
- **NPC-Nutzbarkeit:** Schattenwesen, Assassinen
- **Bestehende Bausteine:** `stealth`, `ambush`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände

### J-TAE-03 · Verkleidung [V]

- **Spielerischer Nutzen:** Als jemand anderes auftreten (Wache, Händler).
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Täuschung (B-15): Beobachter buchen eine Annahme mit Quelle getäuscht; Aufdeckung bei Nähe, Bekanntschaft oder Probe.
- **Gegenmöglichkeiten:** Bekannte der dargestellten Person; Namenswissen (R2-02); magische Wahrnehmung
- **Ressourcen:** Material, Zeit
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** hoch – Identität und Wissen der NPCs sind empfindliche Engineteile – erst nach Fachplan C
- **NPC-Nutzbarkeit:** Spione, Gestaltwandler
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-15 Täuschung

## Magische Wahrnehmung

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-WAH-01 | Magiespur lesen | V | D | Zug | mittel | B-08, B-13 |
| J-WAH-02 | Gefahrensinn | V | D | passiv | mittel | – |
| J-WAH-03 | Gegneranalyse | V | D | Neben (Kampf) / Zug | niedrig | B-08, B-17 |
| J-WAH-X1 | Fernsicht an beliebige Orte | X | – | – | hoch | – |

### J-WAH-01 · Magiespur lesen [V]

- **Spielerischer Nutzen:** Magische Merkmale, Objekte und verborgene Anker am Ort spüren.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Offenbaren (B-08) mit Probe gegen Merkmalsrang (B-13); nur Weltbestand (G).
- **Gegenmöglichkeiten:** Abschirmung (Merkmal); Entfernung; höherer Rang des Verborgenen
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** mittel – darf Entdeckungen nicht automatisieren (G: keine Pflichtsuche, aber echte Suche)
- **NPC-Nutzbarkeit:** Akademiemagier, Tempelpriester
- **Bestehende Bausteine:** `search`, `anchors`
- **Wirklich neue Mechanik:** B-08 Offenbaren, B-13 Rang von Hindernissen und Proben

### J-WAH-02 · Gefahrensinn [V]

- **Spielerischer Nutzen:** Hinterhalte und verborgene Fallen auf dem Weg früher erkennen.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Wache mit Wahrnehmungsprüfung (Fachplan B D2-A, seit .278 umgesetzt) und Fallenprüfung in Wegreihenfolge (D9) mit PER-Bonus. Die Wachprobe nimmt heute eine feste Schwierigkeit; ab D braucht sie eine Gegnerseite (B-13), sonst trägt der Bonus kaum noch (Beleg 01 §5).
- **Gegenmöglichkeiten:** höherrangige Heimlichkeit; erschöpfte Wache; keine Garantie
- **Ressourcen:** passiv (Passive) oder STA
- **Haupt-/Nebenaktion:** passiv
- **Risiko dominanter Strategien:** mittel – kein garantierter Abstand, kein First Strike (ENT-116, ENT-130)
- **NPC-Nutzbarkeit:** Späher, Raubtiere
- **Bestehende Bausteine:** `watch`, `features`
- **Wirklich neue Mechanik:** keine

### J-WAH-03 · Gegneranalyse [V]

- **Spielerischer Nutzen:** Signatur, Schwäche oder Rang eines Gegners erkennen.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Offenbaren (B-08) auf Gegnerprofil (B-17), gebucht als Spielerwissen (Bestiarium UI-I4).
- **Gegenmöglichkeiten:** unbekannte Art; Illusion/Täuschung; Probe gegen Rang
- **Ressourcen:** MP/STA
- **Haupt-/Nebenaktion:** Neben (Kampf) / Zug
- **Risiko dominanter Strategien:** niedrig – macht Signaturen lesbar statt Wikiwissen
- **NPC-Nutzbarkeit:** Jäger, Gildengelehrte
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-08 Offenbaren, B-17 Gegnersignatur

### J-WAH-X1 · Fernsicht an beliebige Orte [X]

- **Spielerischer Nutzen:** Orte und Personen aus der Ferne beobachten.
- **Möglicher Rangzugang:** –
- **Mechanische Grundlage:** –
- **Gegenmöglichkeiten:** –
- **Ressourcen:** –
- **Haupt-/Nebenaktion:** –
- **Risiko dominanter Strategien:** hoch – entwertet Erkundung, Ortskenntnis (ENT-69) und Wissensgrenzen; D&D-Erfahrung (High-Level-Scrying)
- **NPC-Nutzbarkeit:** –
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** keine
- **Hinweis:** höchstens an verankerten Artefakten mit Ort und Bedingung

## Transformation

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-TRA-01 | Kampfform | V | C | Haupt | mittel | B-12, B-16 |
| J-TRA-02 | Elementarleib | V | B | Haupt | hoch | B-12, B-18 |
| J-TRA-03 | Gestaltwandel zur Tarnung | V | B | Zug | hoch | B-12, B-15 |

### J-TRA-01 · Kampfform [V]

- **Spielerischer Nutzen:** Für einige Runden eine Form (Steinhaut, Bestienform) mit anderen Stärken und Grenzen.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Form (B-12): Werteverschiebung innerhalb gemeinsamer Caps, eigener Angriff, gesperrte Skills.
- **Gegenmöglichkeiten:** Dauer; verlorene Skills (kein Zauber); Zauberbruch; Unterhalt
- **Ressourcen:** MP/STA, Unterhalt
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Formen dürfen keine Caps umgehen (Kanon §8 gemeinsame Effektcaps)
- **NPC-Nutzbarkeit:** Gestaltwandler, Berserker
- **Bestehende Bausteine:** `passive`
- **Wirklich neue Mechanik:** B-12 Form, B-16 Reservierung/Unterhalt

### J-TRA-02 · Elementarleib [V]

- **Spielerischer Nutzen:** Half-Divine-Aspekt: der Körper nimmt das eigene Element an (Resistenz, Elementzustand bei Berührung).
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Form (B-12) mit Elementzustand (B-18); ersetzt sich nicht mit Domain (eine von beiden aktiv).
- **Gegenmöglichkeiten:** Gegenelement; Unterhalt; Domain-Zusammenstoß
- **Ressourcen:** Unterhalt
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** hoch – nur mit Lore Half-Divine, nicht vor B
- **NPC-Nutzbarkeit:** B-Wesen der Monsterreiche
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-12 Form, B-18 Elementzustand und Wechselwirkung

### J-TRA-03 · Gestaltwandel zur Tarnung [V]

- **Spielerischer Nutzen:** Als Tier oder andere Person reisen und kundschaften.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Form außerhalb des Kampfes plus Täuschung (B-15).
- **Gegenmöglichkeiten:** Wahrnehmung; Dauer; keine Gegenstände in Tiergestalt
- **Ressourcen:** Unterhalt
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** hoch – Identitäts- und Wissensfolgen wie Verkleidung – spät
- **NPC-Nutzbarkeit:** Verdant Fang Court
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-12 Form, B-15 Täuschung

## Illusionen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-ILL-01 | Trugbild | V | C | Haupt | mittel | B-02, B-15 |
| J-ILL-02 | Verhüllende Illusion | V | C | Haupt | niedrig | B-01 |
| J-ILL-03 | Szenenillusion | V | B | Zug | hoch | B-15, B-09 |

### J-ILL-01 · Trugbild [V]

- **Spielerischer Nutzen:** Ein Scheinziel zieht einen Angriff auf sich.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Täuschung im Kampf: Zustand getäuscht auf einen Gegner (B-02) oder Scheinziel ohne LP; Probe gegen PER.
- **Gegenmöglichkeiten:** Wahrnehmung, magische Sicht; Fläche zerstört; einmal je Gegner
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Scheinziele sind keine Kampfteilnehmer – keine XP, kein Beutebezug
- **NPC-Nutzbarkeit:** Feen, Illusionisten
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-15 Täuschung

### J-ILL-02 · Verhüllende Illusion [V]

- **Spielerischer Nutzen:** Verbündete eines Bands erscheinen versetzt (Teildeckung).
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** bestehende Teildeckung auf ein Verbündetenband (B-01).
- **Gegenmöglichkeiten:** Nahkampf; Piercing; magische Wahrnehmung
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – nutzt Deckungsregel
- **NPC-Nutzbarkeit:** Illusionisten
- **Bestehende Bausteine:** `cover`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-ILL-03 · Szenenillusion [V]

- **Spielerischer Nutzen:** Eine ganze Szene (Wand, Brücke, Menge) vortäuschen.
- **Möglicher Rangzugang:** B
- **Mechanische Grundlage:** Täuschung (B-15) mit befristetem Scheinmerkmal (B-09).
- **Gegenmöglichkeiten:** Berührung; Wahrnehmung; Dauer
- **Ressourcen:** MP sehr hoch
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** hoch – Weltkontinuität: Scheinmerkmale dürfen nie Weltbestand werden
- **NPC-Nutzbarkeit:** Half-Divine-Illusionisten
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-15 Täuschung, B-09 Affordanzen und Merkmalszustände

## Unterstützung

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-UNT-01 | Anfeuern | V | D | Neben oder Haupt | niedrig | B-01 |
| J-UNT-02 | Kraftübertragung | V | C | Haupt | mittel | B-01 |
| J-UNT-03 | Formationsbefehl | V | E | frei (Absprache) bzw. Neben | niedrig | – |
| J-UNT-04 | Lehren | V | C | Lernzeit (außerhalb) | niedrig | B-22 |

### J-UNT-01 · Anfeuern [V]

- **Spielerischer Nutzen:** Ein Verbündeter erhält für seinen nächsten Angriff den Finte-Bonus.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** next_attack_buff mit Verbündetenziel (B-01); keine Zusatzaktion.
- **Gegenmöglichkeiten:** Verbündeter muss angreifen können; Kampfende; Kontrolle auf den Verbündeten
- **Ressourcen:** STA
- **Haupt-/Nebenaktion:** Neben oder Haupt
- **Risiko dominanter Strategien:** niedrig – keine Gratisaktion, nur Verstärkung
- **NPC-Nutzbarkeit:** Hauptleute, Rudelführer
- **Bestehende Bausteine:** `next_attack_buff`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-UNT-02 · Kraftübertragung [V]

- **Spielerischer Nutzen:** MP oder STA an einen Verbündeten abgeben (mit Verlust).
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** restore mit Verbündetenziel (B-01); keine Ressource aus nichts (Kanon §8).
- **Gegenmöglichkeiten:** Verlust bei Übertragung; eigene Erschöpfung
- **Ressourcen:** eigene Ressource
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Ressourcenkreise ausschließen
- **NPC-Nutzbarkeit:** Priester, Schamanen
- **Bestehende Bausteine:** `restore`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-UNT-03 · Formationsbefehl [V]

- **Spielerischer Nutzen:** Begleiter erhalten eine taktische Absprache (Ziel, Schutz, Abstand) für den Kampf.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** bestehende Begleiterpriorität target/protect; Erweiterung um Abstand halten.
- **Gegenmöglichkeiten:** Begleiterautonomie (darf ablehnen); Lage ändert sich
- **Ressourcen:** keine
- **Haupt-/Nebenaktion:** frei (Absprache) bzw. Neben
- **Risiko dominanter Strategien:** niedrig – keine Steuerung der Begleiterzüge durch den Spieler
- **NPC-Nutzbarkeit:** Anführer von NPC-Gruppen
- **Bestehende Bausteine:** `party_priority`
- **Wirklich neue Mechanik:** keine

### J-UNT-04 · Lehren [V]

- **Spielerischer Nutzen:** Eine selbst gemeisterte Technik an Begleiter oder Schüler weitergeben.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** eigene Lehrquelle (B-22) im bestehenden Lernpfad (LP, Zeit, Affinität, Rang der Technik); C-Leitbild Lehrerrolle.
- **Gegenmöglichkeiten:** Schüler braucht Zeit und Rang; Zustimmung des Schülers; eigene Meisterschaft P5 nötig
- **Ressourcen:** Zeit
- **Haupt-/Nebenaktion:** Lernzeit (außerhalb)
- **Risiko dominanter Strategien:** niedrig – Begleiterentwicklung bleibt Entscheidung des NPC (ENT-108)
- **NPC-Nutzbarkeit:** Meister als Weltanker (PROG-16)
- **Bestehende Bausteine:** `teaching`
- **Wirklich neue Mechanik:** B-22 Eigene Lehrquelle

## Heilung

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-HEI-K | Heilung auf sich | K | F | Haupt | niedrig | – |
| J-HEI-01 | Heilung anderer | V | D | Haupt | mittel | B-01 |
| J-HEI-02 | Zustand heilen | V | D | Haupt | niedrig | B-02, B-19 |
| J-HEI-03 | Regeneration | V | C | Haupt | mittel | B-02 |
| J-HEI-X1 | Wiederbelebung | X | – | – | hoch | – |

### J-HEI-K · Heilung auf sich [K]

- **Spielerischer Nutzen:** Eigene LP wiederherstellen.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** heal (self), Cap je Complexity.
- **Gegenmöglichkeiten:** Kosten; Hauptaktion
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – vorhanden
- **NPC-Nutzbarkeit:** –
- **Bestehende Bausteine:** `heal`
- **Wirklich neue Mechanik:** keine

### J-HEI-01 · Heilung anderer [V]

- **Spielerischer Nutzen:** Einen Verbündeten oder eine verletzte Person heilen – im Kampf und auf dem Weg.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** heal mit Verbündetenziel (B-01); gebuchte LP der Person mit Werteblatt.
- **Gegenmöglichkeiten:** Hauptaktion; Kosten; Heiler wird Ziel; kein Tod rückgängig
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Gruppen sind schon stark (V2) – Heilwert an Cap gebunden, Rast bleibt Hauptressource
- **NPC-Nutzbarkeit:** Tempelheiler, Begleiter-Mages
- **Bestehende Bausteine:** `heal`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel
- **Nichtkampf:** verletzte Händlerin am Weg (J06)

### J-HEI-02 · Zustand heilen [V]

- **Spielerischer Nutzen:** Vergiftung, Bindung oder Brennen beenden.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** entfernt einen Zustand (B-02) bis zur Rangschwelle.
- **Gegenmöglichkeiten:** höherrangige Zustände; Hauptaktion
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – Gegenstück zu Zuständen
- **NPC-Nutzbarkeit:** Apotheker, Priester
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-02 Zustandsliste, B-19 Wirkungsschwelle nach Rang

### J-HEI-03 · Regeneration [V]

- **Spielerischer Nutzen:** Heilung über mehrere Runden.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Zustand regenerierend (B-02), Heilung je Zugbeginn; keine passive Regeneration im Kampf außer dieser Wirkung (rules.combat.no_in_combat_regeneration).
- **Gegenmöglichkeiten:** Dauer; Fokusfeuer; Zustand entfernen
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Ausnahme zur Regel ohne Kampfregeneration – nur als gebuchte Wirkung
- **NPC-Nutzbarkeit:** Trolle (Signatur), Heiler
- **Bestehende Bausteine:** `heal`
- **Wirklich neue Mechanik:** B-02 Zustandsliste

### J-HEI-X1 · Wiederbelebung [X]

- **Spielerischer Nutzen:** Tote zurückholen.
- **Möglicher Rangzugang:** –
- **Mechanische Grundlage:** –
- **Gegenmöglichkeiten:** –
- **Ressourcen:** –
- **Haupt-/Nebenaktion:** –
- **Risiko dominanter Strategien:** hoch – Tod bei 0 LP ist Kanon; entwertet Gefahr und Begleiterschicksal
- **NPC-Nutzbarkeit:** –
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** keine
- **Hinweis:** nur als ausdrückliche Lore-Entscheidung (S-Weltereignis), nie als Skill

## Teamkombinationen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-TEA-01 | Öffnung schaffen und nutzen | V | D | Haupt (beide) | mittel | B-11, B-02 |
| J-TEA-02 | Gemeinsame Technik | V | C | Haupt (beide) | mittel | B-11 |
| J-TEA-03 | Schildreihe | V | C | Haltung (Neben) | mittel | B-06 |

### J-TEA-01 · Öffnung schaffen und nutzen [V]

- **Spielerischer Nutzen:** A bringt ein Ziel aus dem Gleichgewicht, B nutzt die Öffnung für eine Zusatzwirkung.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Kombinationsmarke (B-11) auf dem Ziel; Verbrauch durch passende Technik eines anderen (Gloomhaven-Prinzip).
- **Gegenmöglichkeiten:** Marke verfällt am Rundenende; Ziel wechselt Band; einmal je Ziel und Runde
- **Ressourcen:** Skillkosten beider
- **Haupt-/Nebenaktion:** Haupt (beide)
- **Risiko dominanter Strategien:** mittel – Begleiter-KI muss Marken nutzen können, sonst nur PC-Gruppen
- **NPC-Nutzbarkeit:** Rudel, Goblinkrieger mit Schamane
- **Bestehende Bausteine:** `skill_growth`
- **Wirklich neue Mechanik:** B-11 Kombinationsmarke, B-02 Zustandsliste

### J-TEA-02 · Gemeinsame Technik [V]

- **Spielerischer Nutzen:** Zwei Gefährten lernen eine gemeinsame Technik, die nur zusammen wirkt.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Erweiterung des Kombinationsdurchbruchs (PROG-07) auf zwei Personen mit gemeinsamer Kampfgeschichte (Fachplan C).
- **Gegenmöglichkeiten:** beide müssen anwesend und handlungsfähig sein; beide geben ihre Hauptaktion
- **Ressourcen:** beider Kosten
- **Haupt-/Nebenaktion:** Haupt (beide)
- **Risiko dominanter Strategien:** mittel – Bindung an einen Begleiter darf keine Pflicht werden
- **NPC-Nutzbarkeit:** Zwillinge, Ordenspaare
- **Bestehende Bausteine:** `skill_growth`
- **Wirklich neue Mechanik:** B-11 Kombinationsmarke

### J-TEA-03 · Schildreihe [V]

- **Spielerischer Nutzen:** Mehrere Verteidiger im selben Band mindern gemeinsam Schaden.
- **Möglicher Rangzugang:** C
- **Mechanische Grundlage:** Zone (B-06) an die Anwesenheit von zwei Haltenden gebunden.
- **Gegenmöglichkeiten:** Fläche; Stoß trennt; Fernkämpfer auf andere Bänder
- **Ressourcen:** STA je Runde
- **Haupt-/Nebenaktion:** Haltung (Neben)
- **Risiko dominanter Strategien:** mittel – stapelt nicht mit Schutzwall
- **NPC-Nutzbarkeit:** Stadtwachen, Legionen
- **Bestehende Bausteine:** `incoming_damage_reduction`
- **Wirklich neue Mechanik:** B-06 Zone/Feld

## Elementare Wechselwirkungen

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-ELE-01 | Elementzustand | V | D | Reiter am Angriff | mittel | B-18, B-02 |
| J-ELE-02 | Elementarer Ort | V | E | Haupt | mittel | B-09, B-18 |
| J-ELE-03 | Elementare Aufhebung | V | D | Haupt | niedrig | B-18 |

### J-ELE-01 · Elementzustand [V]

- **Spielerischer Nutzen:** Techniken mit Aspekt hinterlassen einen Zustand (nass, brennend, unterkühlt, geerdet).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Skill-Aspekte (heute Metadaten, rules.skill_design.aspects) erhalten über eine geschlossene Matrix Enginewirkung (B-18).
- **Gegenmöglichkeiten:** Gegenelement hebt auf; Dauer; Resistenz des Körperplans
- **Ressourcen:** keine zusätzliche
- **Haupt-/Nebenaktion:** Reiter am Angriff
- **Risiko dominanter Strategien:** mittel – Aspekte zählen heute als Name; Wirkung nur aus Matrix, nie aus Beschreibung (Kanon §8)
- **NPC-Nutzbarkeit:** Elementargeister, Salamander
- **Bestehende Bausteine:** `area`
- **Wirklich neue Mechanik:** B-18 Elementzustand und Wechselwirkung, B-02 Zustandsliste

### J-ELE-02 · Elementarer Ort [V]

- **Spielerischer Nutzen:** Ölpfütze, Wasserfläche, trockenes Gras – Merkmale reagieren auf Elemente.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** Affordanzen an Merkmalen (B-09) plus Elementmatrix (B-18).
- **Gegenmöglichkeiten:** Merkmal muss etabliert sein; Wirkung trifft alle im Band (Umwelt, Kanon §5)
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** mittel – Umweltwirkungen treffen auch Verbündete – ehrlich anzeigen
- **NPC-Nutzbarkeit:** Goblins zünden Öl, Wasserwesen
- **Bestehende Bausteine:** `features`, `ability_world`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände, B-18 Elementzustand und Wechselwirkung

### J-ELE-03 · Elementare Aufhebung [V]

- **Spielerischer Nutzen:** Eis löscht eine Feuerzone, Erde erdet Blitz – Gegenmittel statt Resistenz.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Matrix B-18: Gegenelement beendet Zustand oder Zone.
- **Gegenmöglichkeiten:** Hauptaktion; passende Technik nötig
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Haupt
- **Risiko dominanter Strategien:** niedrig – schafft Gegenmöglichkeiten
- **NPC-Nutzbarkeit:** Wasserschamanen
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-18 Elementzustand und Wechselwirkung

## Nichtkampf

| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |
|---|---|---|---|---|---|---|
| J-NKA-01 | Entzünden | V | F | Zug | niedrig | B-09 |
| J-NKA-02 | Wasser gefrieren | V | E | Zug | mittel | B-09, B-13 |
| J-NKA-03 | Wind lenken | V | E | Zug | niedrig | B-09 |
| J-NKA-04 | Barriere errichten | V | D | Zug | mittel | B-09, B-13 |
| J-NKA-05 | Verletzte versorgen | V | D | Zug | niedrig | B-01 |
| J-NKA-06 | Erkunden mit Wahrnehmung | K | F | Zug | niedrig | B-13 |
| J-NKA-07 | Hindernisse überwinden | K | F | Zug | niedrig | B-13 |
| J-NKA-08 | Schatten und Täuschung im Alltag | K | F | Zug | mittel | – |
| J-NKA-09 | Bewegung in der Welt | V | E | Zug | mittel | B-09 |
| J-NKA-10 | Magische Untersuchung | V | D | Zug | niedrig | B-08 |

### J-NKA-01 · Entzünden [V]

- **Spielerischer Nutzen:** Signalfeuer, Netz, Zunder, Fackel – Feuer mit Folgen (J06).
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** Welteffekt entzünden auf Affordanz brennbar (B-09); triviales als Erzählung.
- **Gegenmöglichkeiten:** nasses Material; Wind; Folgen (Rauch, Aufmerksamkeit)
- **Ressourcen:** Skillkosten nur bei Einsatz
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – Feuer an Gebäuden ist Weltereignis mit Folgen, keine Gratiszerstörung
- **NPC-Nutzbarkeit:** Brandstifter, Signalwachen
- **Bestehende Bausteine:** `ability_world`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände

### J-NKA-02 · Wasser gefrieren [V]

- **Spielerischer Nutzen:** Bach oder Teich begehbar machen, Strömung stoppen.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** Welteffekt gefrieren auf Affordanz wasser, Größenstufe nach Rang (J06).
- **Gegenmöglichkeiten:** Größe/Rang; Dauer; Gewicht; Tauwetter
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** mittel – Wege abkürzen ja, Reise- und Dungeonregeln nein
- **NPC-Nutzbarkeit:** Eismagier, Frostwesen
- **Bestehende Bausteine:** `ability_world`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände, B-13 Rang von Hindernissen und Proben

### J-NKA-03 · Wind lenken [V]

- **Spielerischer Nutzen:** Rauch, Gas, Staub, Papiere bewegen; Giftdampf vertreiben.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** Welteffekt bewegen_leicht auf leicht/gas; Gefahrenmerkmal entschärfen (heute möglich).
- **Gegenmöglichkeiten:** schwere Dinge; geschlossene Räume; Gegenwind/Wetter
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – –
- **NPC-Nutzbarkeit:** Windgeister
- **Bestehende Bausteine:** `ability_world`, `features`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände

### J-NKA-04 · Barriere errichten [V]

- **Spielerischer Nutzen:** Durchgang sperren, Lager schützen, Steinschlag abhalten.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Welteffekt sperren: befristetes Hindernismerkmal mit Rang (B-09, B-13).
- **Gegenmöglichkeiten:** Durchbrechen (Probe); Dauer; anderer Weg
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** mittel – kein dauerhafter Ausschluss der Welt; Dungeonwege bleiben Enginefolge
- **NPC-Nutzbarkeit:** Wächter
- **Bestehende Bausteine:** `features`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände, B-13 Rang von Hindernissen und Proben

### J-NKA-05 · Verletzte versorgen [V]

- **Spielerischer Nutzen:** Eine verletzte Person (mit Werteblatt) heilen – Dank, Folgen und Beziehung entstehen frei (Fachplan C).
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** J-HEI-01 außerhalb des Kampfes.
- **Gegenmöglichkeiten:** kein Werteblatt: nur Erzählung; kein Tod rückgängig
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – Rettungstat nur mit gebuchter Gefahr (ENT-106)
- **NPC-Nutzbarkeit:** Heiler
- **Bestehende Bausteine:** `heal`
- **Wirklich neue Mechanik:** B-01 Verbündetenziel

### J-NKA-06 · Erkunden mit Wahrnehmung [K]

- **Spielerischer Nutzen:** Verborgenes finden – heute über PER-Suche, später magische Wahrnehmung.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** Suche mit PER (Kanon Szene/Wahrnehmung); später B-08.
- **Gegenmöglichkeiten:** Rang des Verborgenen; Wiederholbarkeit nach bestehender Regel
- **Ressourcen:** Zeit
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – –
- **NPC-Nutzbarkeit:** Späher
- **Bestehende Bausteine:** `search`
- **Wirklich neue Mechanik:** B-13 Rang von Hindernissen und Proben

### J-NKA-07 · Hindernisse überwinden [K]

- **Spielerischer Nutzen:** Tür aufbrechen, Gitter heben, Mauer erklimmen.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** ability_world auf obstacle (Kanon/IST).
- **Gegenmöglichkeiten:** Schwierigkeit; Lärm; Gefahren
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – ab D zu leicht ohne Hindernisrang (J01)
- **NPC-Nutzbarkeit:** Diebe
- **Bestehende Bausteine:** `ability_world`
- **Wirklich neue Mechanik:** B-13 Rang von Hindernissen und Proben

### J-NKA-08 · Schatten und Täuschung im Alltag [K]

- **Spielerischer Nutzen:** An Wachen vorbeischleichen, ablenken.
- **Möglicher Rangzugang:** F
- **Mechanische Grundlage:** Heimlichkeitsprobe (stealth) gegen Beobachter; Schatten-Aspekt als Erleichterung (V).
- **Gegenmöglichkeiten:** Wahrnehmung; Licht; Bekanntheit
- **Ressourcen:** –
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** mittel – Kreaturenwahrnehmung fest 5 – ab D fast immer Erfolg (J01)
- **NPC-Nutzbarkeit:** Diebe
- **Bestehende Bausteine:** `stealth`
- **Wirklich neue Mechanik:** keine

### J-NKA-09 · Bewegung in der Welt [V]

- **Spielerischer Nutzen:** Sims erreichen, über Spalt setzen, Abkürzung über Wasser.
- **Möglicher Rangzugang:** E
- **Mechanische Grundlage:** Welteffekt überwinden mit Größenstufen (J06).
- **Gegenmöglichkeiten:** Größe/Rang; Begleiter kommen nicht mit
- **Ressourcen:** Skillkosten
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** mittel – Gruppe trennt sich – Partyregeln (Folgemodus) beachten
- **NPC-Nutzbarkeit:** Kletterer
- **Bestehende Bausteine:** `ability_world`
- **Wirklich neue Mechanik:** B-09 Affordanzen und Merkmalszustände

### J-NKA-10 · Magische Untersuchung [V]

- **Spielerischer Nutzen:** Merkmal, Herkunft oder Inschrift eines Gegenstands erfahren.
- **Möglicher Rangzugang:** D
- **Mechanische Grundlage:** Offenbaren (B-08) liest gespeichertes Profil (trait, provenance; Fachplan G) – nie Erfindung.
- **Gegenmöglichkeiten:** gewöhnliche Gegenstände zeigen nichts; Abschirmung; Rang des Gegenstands
- **Ressourcen:** MP
- **Haupt-/Nebenaktion:** Zug
- **Risiko dominanter Strategien:** niedrig – Wahrheit nur aus dem Profil
- **NPC-Nutzbarkeit:** Gelehrte, Händler
- **Bestehende Bausteine:** –
- **Wirklich neue Mechanik:** B-08 Offenbaren

## Neue Enginebausteine

| ID | Name | Kern | Verbraucher |
|---|---|---|---|
| B-01 | Verbündetenziel | bestehende Wirkungen (temp_def, temp_mdef, barrier, heal, restore, next_attack_buff, incoming_damage_reduction) auf eine andere Person oder ein Band der eigenen Seite; Validierung im geschlossenen Skillschema (target ally/ally_band) | skills.js skillDefErrors, combat.js skillAction, engine.js (außerhalb des Kampfes) |
| B-02 | Zustandsliste | geschlossene Zustände mit Quelle, Stärke, Dauer ab Quellenzug, Entfernungsbedingung, Nichtstapelung (Leitlinie rules_text STATUS EFFECTS); keine Zustände aus Prosa | combat.js startTurn/endTurn (Ablauf vorhanden), resolveStrike, npcDecide |
| B-03 | Erzwungene Bewegung | Band eines Ziels auf der Partylinie verschieben (stoßen/ziehen) mit Körperplan-/Rangschwelle | party_line.js stepLine, combat.js moveAction |
| B-04 | Vorbereitete Reaktion | Auslöser aus geschlossener Liste (Band betreten, Verbündeten angreifen, mich im Nahkampf angreifen, Ankündigung beginnen); verbraucht eigene Haupt- oder Nebenaktion; bis zum eigenen nächsten Zug; höchstens einmal | combat.js runCombat/npcAct (Auslösepunkt), Wirkungsablauf wie Effekte |
| B-05 | Abfangen/Umleiten | Ziel eines Angriffs vor der Trefferauflösung auf den Abfangenden ändern; Bedingungen Band, Waffe/Schild, Angriffsart | combat.js resolveAttack vor resolveStrike |
| B-06 | Zone/Feld | band- oder personengebundener Zustand mit Dauer, Seitenfilter und Regelhaken (Bewegungskosten, Deckung, Zustand bei Eintritt/Zugbeginn) | combat.js startTurn, moveAction, resolveStrike |
| B-07 | Gerufene Kampfeinheit | temporärer Kampfteilnehmer aus fester Vorlage (Rang, Complexity), handelt auf Befehl (Nebenaktion) oder einfach; keine XP, keine Beute, kein Partymitglied; endet mit Dauer oder Kampfunfähigkeit des Rufers | combat.js addCombatant, initiativeOrder, endEncounterEvents |
| B-08 | Offenbaren | Buchung von Spielerwissen über vorhandenen Weltbestand (verborgene Merkmale, Anker, Signaturen/Schwächen, Objektmerkmal/Herkunft); nie Erfindung | features.js, anchors (G), knowledge/learn |
| B-09 | Affordanzen und Merkmalszustände | Affordanz-Tags an Merkmalen/Objekten, geschlossene Welteffektarten, befristete engine-eigene Merkmale mit Rang, Schwierigkeit, Dauer | features.js, engine.js worldUse |
| B-10 | Ankündigung/Ladung | sichtbare Vorbereitung über einen Zug (Gegner und PC), Auslösung im nächsten eigenen Zug auf festgelegtes Band/Ziel, Abbruch durch Kontrolle oder Kampfunfähigkeit | combat.js npcAct/skillAction, Engineblock für den Erzähler |
| B-11 | Kombinationsmarke | Zustand, den ein zweiter Handelnder mit passender Technik verbraucht (Zusatzwirkung), höchstens einmal je Ziel und Runde | B-02 plus resolveAttack |
| B-12 | Form | befristete Profilüberlagerung im Kampfschnappschuss (Werte, Angriff, erlaubte Skills) mit Kosten/Unterhalt | combat.js characterCombatant/refreshCombatGear |
| B-13 | Rang von Hindernissen und Proben | Merkmale und Proben tragen einen Rang; Schwierigkeit relativ zum Rang statt fester Zahl (J01) | checks.js, features.js, engine.js worldUse |
| B-14 | Domainzustand | Feld plus Gesetz aus geschlossener Regelstellenliste, Ankündigung, Unterhalt, Kollaps, Zusammenstoß (J05) | combat.js (Haken), Fold |
| B-15 | Täuschung | gebuchte Annahme eines Beobachters mit Quelle getäuscht und Aufdeckungsbedingung; Probe gegen alle Beobachter | knowledge, checks.js |
| B-16 | Reservierung/Unterhalt | Ressource gebunden (Höchstwert sinkt) oder je Runde verbraucht, solange eine Wirkung besteht | derived.js, combat.js startTurn |
| B-17 | Gegnersignatur | geschlossene Liste am festen Profil (KAMPF-04), Erkennbarkeit und Gegenmittel; Verbraucher npcAct/resolveStrike | npcgen.js Profil, combat.js npcAct |
| B-18 | Elementzustand und Wechselwirkung | Skill-Aspekte erhalten über eine geschlossene Matrix Enginewirkung (nass+Blitz, brennend+Eis …) | skills.js aspects (heute nur Metadaten), B-02 |
| B-19 | Wirkungsschwelle nach Rang | je Kontrollwirkung ein Höchstrang; darüber abgeschwächte Stufe; kein globales Resistenzsystem | B-02-Anwendung |
| B-20 | Nicht sprechender Gefährte | Tier oder Vertrauter als Partymitglied mit Kreaturenblatt im bestehenden Partysystem | party.js, party_line.js |
| B-21 | Linie halten | Gegner, die an einem Haltenden vorbei zu einem Verbündeten dahinter wollen, enden zuerst ENGAGED mit ihm (Partylinie) | party_line.js, combat.js npcAct close_and_attack |
| B-22 | Eigene Lehrquelle | eine Figur lehrt eine selbst gemeisterte Technik als Quelle im bestehenden Lernpfad (LP, Zeit, Affinität, Rang der Technik) | growth.js teachingCommitment/teacherTags |

## Bestehende Bausteine (Produkt .277)

| Kennung | Beleg |
|---|---|
| `temp_def` | src/skills.js EFFECTS: DEF-Bonus auf sich bis zum eigenen nächsten Zug |
| `temp_mdef` | src/skills.js EFFECTS: MDEF-Bonus auf sich |
| `barrier` | src/skills.js EFFECTS: Barriere-LP auf sich, Cap je Complexity |
| `incoming_damage_reduction` | src/skills.js EFFECTS: Prozentminderung eingehender Treffer bis zum eigenen nächsten Zug |
| `damage_reduction_next` | src/skills.js EFFECTS: Minderung des nächsten Treffers |
| `next_attack_buff` | src/skills.js EFFECTS: nächster Angriff +Prozent (Feint, Focus Aim) |
| `reposition` | src/skills.js EFFECTS: ein Band, Nebenaktion bei extra (combat.js combatSlot) |
| `post_attack_temp_def` | src/skills.js EFFECTS: DEF nach eigenem Angriff (Guarded) |
| `extra_band` | src/skills.js EFFECTS: Annäherung um ein Band mit Nahkampfschlag (Charge, Lunge) |
| `area` | src/skills.js EFFECTS: caster_engaged / target_band, Verbündete und Neutrale geschont (Kanon §5) |
| `heal` | src/skills.js EFFECTS: eigene LP |
| `restore` | src/skills.js EFFECTS: andere eigene Ressource, höchstens Kosten |
| `ability_world` | src/engine.js worldUse / combat.js worldAction: Skill auf Merkmal, Hauptwert gegen Schwierigkeit, Merkmal disabled |
| `features` | src/v4/features.js: obstacle/hazard, Status, Auslöser, Schwierigkeit, Schaden |
| `stealth` | src/checks.js stealthEvents: AGI gegen beste Wahrnehmung (PER bzw. Kreaturenwert 5) |
| `search` | Kanon Szene/Wahrnehmung: Suche mit PER bei unsicherer spielrelevanter Entdeckung |
| `cover` | rules.cover: Teildeckung −25 % über Distanz, volle Deckung nicht angreifbar |
| `sidestep` | combat.js sidestep: −25 % auf Distanz bis zum eigenen nächsten Zug (Nebenaktion) |
| `party_priority` | src/party_line.js lineTarget: Begleiterpriorität target/protect |
| `party_line` | src/party_line.js: individuelle Positionen, Bänder aus Abstand, Gruppen über mehrere Bänder (.277 R2-06) |
| `ambush` | Kanon §5: echter Hinterhalt mit Opening Action und Krit ×1,5 |
| `skill_growth` | src/v4/skill_growth.js + skill_composer.js STEPS: crowd, closing, cover, reach, riposte, layered, rank; Durchbruch, Kombination |
| `composer` | src/skill_composer.js: Funktionen strike, bolt, guard, ward, mend |
| `passive` | src/passives.js: core_stat_bonus, stat_bonus, max_bonus, cost_reduction, resist; Bedingungen hp_at_most_pct, foe_engaged |
| `class_trait` | src/v4/class_growth.js: Richtungen offense, defense, arcane, precision, mobility, control, hybrid, endurance; Budget normal/rare |
| `feats` | src/v4/feats.js: giant, odds, survival, development; classQuality |
| `deeds` | Fachplan D §12 / E4 / G §8.3: career.deeds (geplant, beschlossene Richtung) |
| `anchors` | Fachplan G §2: s.anchors, anchor.* (geplant, beschlossene Richtung) |
| `teaching` | src/v4/growth.js teachingCommitment, teacherTags, LP-Regeln |
| `restoratives` | Tränke und Heilmittel als Items (itemAction) |
| `living` | src/v4/living.js: Etagen, Slots, Wächter/Boss, Zyklus; Gefolge geplant (E2) |
| `surrender` | src/v4/surrender.js: Kapitulation, Verhandlung (KAMPF-07 teilweise) |
| `watch` | Fachplan B D2-A, seit .278 umgesetzt (technisch abgenommen, keine Spielfreigabe): Wache durch Begleitertaktik oder ausdrücklich durch Alaric; beste PER gegen die feste Schwierigkeit moderate (rules.pulse.pause.watch), Anschleichende gehen nicht ein (J01-Muster); wer wacht, erholt sich nicht |
