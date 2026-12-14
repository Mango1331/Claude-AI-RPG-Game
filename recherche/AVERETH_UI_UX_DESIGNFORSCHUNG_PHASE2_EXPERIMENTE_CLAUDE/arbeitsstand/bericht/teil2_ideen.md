Ein Prüfagent hat die 58 Meldungen mit Register und Phase-1-Ideen verglichen und zu **43 Themen** zusammengeführt:

| Einordnung | Themen |
|---|---:|
| wirklich neu | 11 |
| teilweise schon im Register | 28 |
| schon in Phase 1 | 3 |
| vollständig im Register | 1 |

Die vollständige Liste mit Belegen steht in `REGISTER_NEUBEWERTUNG.md` Abschnitt 5.

**Wirklich neu:**

| Idee | Kern | heute machbar? | Bemerkung |
|---|---|---|---|
| **Bühnenmodus-Automat** mit Vorrangtabelle und Enthüllungszeitpunkt | Die Bühne wechselt deterministisch aus dem gefalteten Zustand. Der Wechsel kommt erst, wenn die Erzählung den neuen Zustand enthüllt hat. | ja, mit Engine-Daten | Drei Gruppen haben das unabhängig vorgeschlagen. Es ist die „Bühnenregie“ der Synthese (4.4). Es kollidiert mit Masterplan §6.4 („nichts öffnet sich von selbst“) und ENT-71 und setzt deshalb E1 voraus. |
| **Choreografie gebuchter Ereignisse** | Gebuchte Treffer, Proben und Zustandswechsel laufen als kurze, überspringbare Bewegungsfolge ab. | ja | Ebenfalls dreifach vorgeschlagen. Die Kampfbühne des Prototyps macht genau das (Bilder 04, 05). |
| **Gesehen-Status** für Momente und Hinweise | Neue Einträge in Chronik und Personenbuch sind markiert, bis man sie angesehen hat. | ja, rein lokal | Kommt nie in den Prompt. |
| **Lokale Spielernotizen und Lesezeichen** | Eigene Notizen an Orten und Personen. | ja, rein lokal | Muss klar als Spielernotiz erkennbar sein, nicht als Spielwissen. Ein Lesezeichen an einer Person ist kein NPC-Pin im Sinne von ENT-93 und wirkt nicht auf die Engine. |
| **Ansprüche und Quittungen** | Bezahlte, noch offene Leistungen wie Zimmer oder Bad bleiben sichtbar. | ja | Heute verfallen die Zahlungskarten (`native_pay.js` 53–59). |
| **Kassenbuch** | Gebuchte Ein- und Ausgaben mit Bilanz. | ja | geringer Aufwand, mäßige Wirkung |
| **Regelbuch und Glossar** | lesbare Regeln aus `content/rules.json` und `rules_text.json` | ja | Nur mit Allowlist. Chancen, Schwellen und Prozente nicht zeigen (ENT-43, Kanon .279 K2). |
| **Stabile Atlas-Anordnung** | Bekannte Orte behalten ihre Lage, damit eine mentale Karte entsteht. | ja | Durch ENT-416 und ENT-424 derzeit zurückgestellt |
| **Kodex** aus gebuchtem Spielerwissen | Nachschlagewerk zu Orten, Völkern, Kreaturen | braucht eine Lesefunktion | Die World-Info-Lore ist Erzählerwissen und darf nicht ungefiltert erscheinen. |
| **Leistungsbudget je Bühnenmodus** | feste Grenzen für Renderzeit, Assetgröße, Animationsdauer | ja | Nötig, sobald Choreografie und Figurenkatalog wachsen |
| **Offene Bestellungen und Abholungen** | bestellte Waren mit Termin und Ort | nein, braucht Mechanik | zurückstellen, sonst behauptet die UI eine Mechanik |

**Im Register angelegt, jetzt aber konkret.** Diese Themen stehen schon im Register, die Meldungen machen sie erst baubar. Einen Teil davon zeigt der Prototyp schon: Figuren, Kampfbühne, Party-Rahmen, Hotspots, Gildenbrett und Bossauftritt.
- Asset- und Figurenkatalog mit Archetyp-Rückfall. Der Schlüssel darf nichts verraten, was die Erzählung noch nicht enthüllt hat.
- Geometrietreue Kampfbühnen-Varianten für Solo, Party-Linie und Zustand vor dem Kampf.
- Party-Rahmen und Partybuch, ohne Prozentregler.
- Interaktive Szene: bekannte Merkmale als Hotspots, ohne erfundene Koordinaten. Dreifach vorgeschlagen.
- Reisebühne mit Etappenband und Halt.
- Torbühne für Living Dungeons statt einmaliger Systemkarte.
- Gildenschalter. Die Abgabe braucht erst QUEST-16.
- Wissensstempel an Preisen und Brett, damit alte Preise nicht als aktuell erscheinen.
- Herkunftsnachweis für Entwicklungsangebote.
- Beutebilanz mit Herkunftsspur.
- Bossauftritt erst nach Sichtung.

**Ergänzungen des Kritikagenten.** Der Abschlusskritiker hat 13 weitere Ideen beigesteuert, die in keiner Gruppe standen. Sie leiten sich jeweils aus Registerentscheidungen ab:
- **Wartebühne mit ehrlicher Phasenanzeige.** Im Prototyp ist das die Phasenleiste.
- **Rastbühne aus Engine-Fakten.** Wache, genutzter Schutz und Erholung erscheinen nur, wenn sie gebucht sind (ENT-130, ENT-131). Feuer und Regen nur bei belegtem Merkmal (ENT-388).
- **Todesbühne mit Rücksprung.** Sie bietet „letzten Zug anders erzählen“ oder den Abschluss der Kampagne. Eine Rettung gibt es nicht (ENT-12).
- **Kampagnenauftakt** als Folge aus Titel, grafischer Erstellung und Titelkarte der Startstadt.
- **Gildenplakette** mit Kerben je Gildenrang als Emblem des Rahmens (ENT-278).
- **Tatenbuch ohne Sammelliste** (ENT-06, ENT-251).
- **Atlas-Zoom nach Ortsbaum** mit Wegen nach Wegstufe, ohne Maßstab (ENT-199, ENT-424).
- **Haltungsseite als datierte Zitatspur** statt Beziehungsbalken (NPC-15, ENT-09, ENT-145).
- **Bewegungs- und Barrierefreiheitsprofil.** Das ist Frage E18.
- **Telegraph und Verbündeter auf Zeit.** Eine Vorwarnung gibt es nur für gebuchte angekündigte Angriffe (KAMPF-04).
- **Wetter- und Tageszeitschicht** nur aus Fakten.
- **Trennungsvorschau beim Return Stone** (ENT-345).
- **Revisionsfeste Bühne.** Bei Swipe und Revision springen auch Animationen und Klänge auf den gültigen Stand zurück.

**Zurückstellen, weil sie Mechanik bräuchten:**
- **Gehörte Verabredungen von NPCs.** Sie brauchen eine typisierte Hörquelle, die es nicht gibt. NPC-Absichten dürfen nie als Auftrag oder Termin erscheinen (ENT-91, ENT-97).
- **Offene Bestellungen.**
- **Landschaftsabhängige Atmosphäre.** Die Engine bucht keinen Landschaftstyp je Ort.

**Wissensrisiken.** Bei vier Ideen muss die Gestaltung ausdrücklich auf das Spielerwissen achten:
- Figurenkatalog: Die Festlegung darf nicht vor der Enthüllung durchscheinen.
- PULSE-Reaktionsoptionen: Erscheinen sie nur nach PULSE-Zügen, verraten sie die Mechanik.
- Ankunftskarte: erst nach der Erzählung.
- Atlas-Diagnose: nur im Entwicklermodus.

**Ein Konflikt mit Festlegungen:** Ereignisklänge als dritter Audiokanal widersprechen UI-I7 und ENT-387 (zwei Kanäle). Ohne neue Entscheidung bleiben sie Klangtupfer im Musikkanal (E25).
