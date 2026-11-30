# Forschung J · Beleg 06 – Domains und höhere qualitative Fähigkeiten (Architekturvarianten)

**30.11.2026 · Claude. Domains sind nicht implementiert und nicht freigegeben** (Kanon §8; ENT-102: keine Domänenregeln; `#class` ab L30: „not implemented“). Dieser Beleg untersucht ergebnisoffen langfristige Architekturen. Er führt nichts ein und legt keine Werte fest. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [J02](ausgaben/j02_rangabstand_domain.md) · [J05](ausgaben/j05_domain_zustand.md)

## 1. Ausgangspunkte

- **[Z]** B-Leitbild „Half-Divine, mögliche neue Fähigkeitsebene“; Domänen erst ab B als Untersuchungsrichtung; begrenzter Zahlensprung R3 ab B ergebnisoffen (ENT-102).
- **[K] Lore:** Rang = Evolutionsstufe, B Half-Divine, S Full-Divine.
- **[H] Historischer Regeltext core.19** (Core v1.21 #19, in `rules_text.json` ohne Engine-Geltung), Inhalt:
  - Aktivierung einmal zu Zugbeginn ohne Ressource.
  - Reichweite SHORT um den Inhaber.
  - eine Domain je Person; Kollaps bei Kampfunfähigkeit.
  - ein aus dem Klassenpassiv abgeleitetes Gesetz, das das Passiv ersetzt.
  - universelle Rangunterdrückung: unter B ×0,65 Kraft und −20 % Endschaden; Inhaber ×1,2 und +20 %.
  - kein Anfechten durch niedrigere Ränge.
  - Zusammenstoß zweier B ohne automatischen Sieger.

## 2. Warum eine Domain interessant wäre

1. **Qualitativer Rangsprung ohne Zahleninflation:** Die Figur ändert eine Regel an ihrem Ort, statt größere Zahlen zu bekommen.
2. **Raum wird Taktik:** Bänder, Bewegung und Positionen gewinnen Bedeutung (betreten, verlassen, umgehen).
3. **Identität:** Das Gesetz entsteht aus der eigenen Geschichte (Klassenrichtung, Taten, Lehrer) und unterscheidet B-Figuren sichtbar.
4. **Lesbarkeit:** Ein angekündigtes Feld ist für beide Seiten sichtbar und hat Gegenmittel.
5. **Welt:** Horte und heilige Orte mächtiger Wesen bekommen eine spielbare Form (Ortsgesetz an Weltankern).

## 3. Unterschied zu einer Passive

| Merkmal | Passive [K] | Domain [V] |
|---|---|---|
| Aktivierung | dauerhaft (always) oder kampfbedingt | bewusst, angekündigt, beendbar |
| Wirkungsbereich | nur die eigene Figur | Raum (Band) und alle Nicht-Verbündeten darin |
| Wirkungsart | Zahlen (Wert, Pool, Kosten, Resistenz) | Regelstelle (Bewegungskosten, Wahrnehmung, Zustand, Flucht, Technikmerkmal) |
| Kosten | keine | Ankündigungszug, Unterhalt je Runde |
| Gegenmittel | keine | Band verlassen, Unterhalt erschöpfen, Inhaber kampfunfähig machen, Gegenfeld |
| Sichtbarkeit | unsichtbar | für alle sichtbar; macht Heimlichkeit des Inhabers unmöglich |

## 4. Varianten

| Var. | Kern | Interessant | Gegenmöglichkeiten | Handlungsfähigkeit anderer | Gruppen | Speicherung | Umgehungsrisiko | Urteil |
|---|---|---|---|---|---|---|---|---|
| **D0 Historischer Entwurf (core.19)** | Feld SHORT, Gesetz, universelle Rangunterdrückung | mittel | für niedrigere Ränge keine | stark eingeschränkt | E/D-Verbündete wertlos gegen B-Gegner | einfach | **hoch** (Unterdrückung trifft jede Formel) | [X] als Ganzes; Einzelideen übernehmen |
| **D1 Persönlicher Wirkungsbereich (Aura)** | Feld um den Inhaber, wandert mit | hoch | Abstand halten, Band verlassen | voll | bewegliches Zentrum | einfach | mittel | [V] Basis |
| **D2 Veränderte Kampfbedingungen (Zone)** | gesetztes Feld an einem Band | hoch | anderes Band, Gegenfeld | voll | starke Raumtaktik | mittel | mittel | [V] als spätere Reife (A) |
| **D3 Qualitative Regeländerung (Gesetz)** | genau eine Regelstelle aus geschlossener Liste | hoch | Regel ist bekannt und planbar | voll, Kosten ändern sich | Gruppe muss sich anpassen | einfach | gering mit Whitelist | [V] Kern |
| **D4 Stärkung eigener Fähigkeiten (Resonanz)** | eigene Techniken des Domainaspekts erhalten ein Budgetmerkmal | mittel | Domain brechen | voll | – | einfach | mittel (Zahlen über Budget) | [V] als Gesetzesart, nur Budgetmerkmal |
| **D5 Situationsgebundene Weltwirkung (Ortsgesetz)** | Gesetz an einen Weltanker gebunden (Hort, Heiligtum) | sehr hoch | Ort meiden, Hort betreten vorbereitet | voll | Expeditionsvorbereitung | über Anker (G) | gering | [V] später (A, Monster) |
| **D6 Zusammenwirken höherer Fähigkeiten (Bühne)** | im Feld werden Teamkombinationen leichter | mittel | Feld brechen | voll | Gruppenrolle | einfach | mittel | [V] optional |
| D7 Numerische Rangunterdrückung | Faktor auf Kraft/Schaden niedrigerer Ränge | gering | keine | schlecht | schlecht | einfach | hoch | [X] (J02) |

## 5. Befund J02: Numerische Unterdrückung verstärkt sich an subtraktiver Verteidigung

- **Formeleffekt (T3):** Ein Faktor ×0,65 **vor** der Verteidigung mindert den Schaden je nach Verhältnis Kraft/Verteidigung um 39–83 %, mit zusätzlichen −20 % um 48–86 %. Am stärksten wirkt das, wenn Kraft und Verteidigung nahe beieinander liegen, also gerade bei schwächeren Angreifern.
- **Beitrag niedrigerer Ränge gegen ein B-Ziel (T2, Bär der Rangmitte, Warrior-Blätter):**

  | Angreifer | ohne Unterdrückung | nur −20 % | core.19 |
  |---|---:|---:|---:|
  | E (je Treffer, relativ zu gleichrangig) | 28 % · 4 ergeben einen B | 23 % · 5 | 11 % · 10 |
  | D | 50 % · 2 | 40 % · 3 | 22 % · 5 |
  | C | 74 % · 2 | 59 % · 2 | 34 % · 3 |

- **Gegenrichtung (T4):** Der Inhaber trifft einen E-Warrior ohne Verstärkung mit 75 % seiner LP, mit core.19-Verstärkung mit 110 %, also mit einem Schlag.
- **Folgerung:**
  - Die linearen Zahlen trennen die Ränge bereits deutlich (Beleg 02, Tabelle §1).
  - Eine universelle numerische Unterdrückung würde niedrigere Ränge praktisch aus jedem Kampf mit B-Wesen nehmen, auch eigene Begleiter.
  - Sie widerspricht dem Auftrag („Wie bleiben andere Figuren handlungsfähig?“) und den Leitplanken gegen Machtinflation.
  - **Empfehlung: Domains ohne numerische Rangunterdrückung.** Einen begrenzten Zahlensprung (R3) entscheidet der Nutzer gesondert (J-O7).

## 6. Empfohlene Architektur: Gesetzesfeld (D1 + D3, mit D4 als Gesetzesart, D5 später)

| Element | Regel [V] |
|---|---|
| Zugang | ab Machtrang B, über Belege und einen Lernmoment (Half-Divine-Evolution), nie automatisch |
| Ankündigung | im eigenen vorigen Zug sichtbar vorbereitet (B-10); errichtet im nächsten eigenen Zug |
| Bereich | Band des Inhabers, wandert mit ihm (D1); ab A optional ein gewähltes Band (D2) |
| Gesetz | genau eine Regelstelle aus geschlossener Liste, z. B. `band_step_cost`, `detection`, `element_state`, `aspect_feature` (Budgetmerkmal), `flee_cost` |
| Herkunft des Gesetzes | aus Klassenrichtung, Taten und Lehrer des Inhabers abgeleitet, Angebot und Wahl wie bei der Klasse (J-O8) |
| Wirkung | trifft alle Nicht-Verbündeten im Feld gleich, **unabhängig vom Rang**; Verbündete unberührt |
| Kosten | Unterhalt je Runde (B-16); fehlt er, kollabiert die Domain |
| Kollaps | Kampfunfähigkeit, Unterhalt, Entlassen, Kampfende |
| Zusammenstoß | überlappen zwei feindliche Felder im selben Band, gilt dort keines der Gesetze (kein Sieger-Wert) |
| Grenze | nie Zeit, Besitz, Zustimmung, Questzustand, XP, Beute, Tod, Spielerentscheidung, NPC-Haltung, Wissen, Aktionszahl, Pauschalimmunität, unbegrenzter Schadensfaktor |
| Sichtbarkeit | Engineblock und HUD nennen Feld, Gesetz und Unterhalt; Heimlichkeit des Inhabers im Feld unmöglich |
| Eins zur Zeit | eine persönliche Domain; Elementarleib (J-TRA-02) und Domain schließen einander aus |

**Optionale Parameter für eine spätere Kalibrierung [V]** (Vorbilder in Beleg 09):
- **Beide Seiten:** Ein besonders starkes Gesetz gilt für alle im Feld außer dem Inhaber, auch für seine Verbündeten. Das ist ein Preis für mehr Wirkung (GW1-Naturrituale, Chronosphere).
- **Sperre nach Kollaps:** Nach Kollaps oder Entlassen kann der Inhaber für einige Runden keine neue Domain errichten (Burnout-Prinzip aus Jujutsu Kaisen).
- **Abgrenzung:** Ein garantierter Treffer („Sure-Hit“) ist in Avereth wirkungslos, weil jeder legale Schlag trifft. Übertragbar ist nur die Regeländerung.

**Prototyp J05 (13/13 grün):**
- Rangschwelle, Ankündigung und geschlossene Liste mit verbotenen Regelstellen
- eine Domain je Inhaber
- Handlungsfähigkeit niedrigerer Ränge: Alle Aktionsarten bleiben, nur der Bandschritt wird teurer.
- Unterhalt und Kollaps, Zusammenstoß
- Replay/Reload JSON-identisch, Swipe ohne Rückstand
- Ablehnung einer Reaktion ohne eigene Aktion

## 7. Die Fragen des Auftrags

**Warum wäre eine Domain interessant?** Siehe §2: qualitativer B-Sprung, Raumtaktik, Identität, lesbare Gegenmittel, Weltorte.

**Wie unterscheidet sie sich von einer gewöhnlichen Passive?** Siehe §3: aktiv, räumlich, kostenpflichtig, angekündigt, wirkt auf andere, hat Gegenmittel.

**Welche Gegenmöglichkeiten existieren?**
1. Das Band verlassen. Das kostet unter `band_step_cost` die Hauptaktion, ist aber möglich.
2. Den Inhaber aus der Distanz angreifen. Fernkämpfer stehen nicht im Feld.
3. Den Unterhalt erschöpfen: Zeit gewinnen, Ressourcen ziehen.
4. Den Inhaber kampfunfähig machen.
5. Ein Gegenfeld oder Artefakt mit Ankerbindung (Zusammenstoß).
6. Die Ankündigung unterbrechen (Kontrolle, Stoß).
7. Vorbereitung: Gegneranalyse, Gerüchte, Legenden des Ortes.

**Wie bleiben andere Figuren handlungsfähig?** Das Gesetz verändert Kosten oder Bedingungen, nimmt aber keine Aktionsart weg. Es gibt keine Rangimmunität und keine Unterdrückung. Begleiter und niedrigere Ränge greifen, heilen und fliehen weiter.

**Welche Auswirkungen hat sie auf Gruppen?** Für die Gruppe des Inhabers: Verbündete sind unberührt, das Feld schafft eine Bühne (D6, optional erleichterte Kombination). Für die Gegnergruppe: Positionswahl wird zur Hauptentscheidung (wer betritt das Band, wer bleibt draußen); verteilte Gruppen über Bänder (R2-06) sind im Vorteil.

**Wie lässt sie sich speichern und auflösen?** Als Encounter-Ereignisse `domain.prepared`, `domain.raised`, `domain.upkept`, `domain.dropped` und `domain.contested`, gefaltet in den Kampfzustand, ohne zweite Zustandsbank. Aufgelöst wird über Regelhaken an genau den Stellen der Whitelist (`moveAction`, Heimlichkeitsprüfung, Zugbeginn, Technikbudget, Flucht). Eine Narratorzeile nennt das aktive Gesetz. Reload, Replay und Swipe lesen dieselben Ereignisse. Ortsgesetze (D5) liegen als Anker-Fakten im G-Ankerbestand und werden beim Betreten in den Kampf übernommen.

**Wie wird verhindert, dass sie alle gewöhnlichen Mechaniken umgeht?**
1. Geschlossene Regelstellenliste mit ausdrücklich gesperrten Zielen (J05).
2. Ein Gesetz je Domain.
3. Zahlenwirkungen nur als Budgetmerkmal im vorhandenen Technikbudget, nie als Multiplikator.
4. Engineautorität (Zeit, Besitz, Zustimmung, Wissen, Quest, XP, Tod) unantastbar.
5. Keine Zusatzaktion ohne eigene Nutzerentscheidung (KAMPF-15).
6. Gemeinsame Caps (Kanon §8) bleiben.

## 8. NPC-Domains und Orte

- **B-Wesen der Monsterreiche** tragen ihre Domain als Profilsignatur (B-17) mit festem Gesetz, abgestimmt auf Ökologie und Körperplan, etwa ein Frostwyrm mit `band_step_cost` im Hort.
- **Ortsgesetz (D5):** Der Hort eines B/A-Wesens ist ein Weltanker (G) mit Gesetz und deutlichen Zeichen vorab (Gerüchte, Spuren). Wer ihn betritt, kann sich vorbereiten. Kein Gesetz wirkt ungesehen.
- **S-Autorität:** Gesetze auf S-Stufe bleiben Weltereignisse um S-NPCs; keine Spielmechanik vor einer eigenen Entscheidung (J-O16).

## 9. Offene Punkte (Nutzerentscheidungen im Hauptbericht)

- **J-O7:** Grundarchitektur (Gesetzesfeld ohne Unterdrückung / core.19 / Gesetzesfeld mit begrenztem R3-Druck).
- **J-O8:** Gesetz und Klassenmerkmal: Das Gesetz koexistiert mit dem Klassenmerkmal oder ersetzt es wie in core.19.
- **J-O14:** Umgang mit dem historischen Text core.19 im Regelabruf.
- **J-O15:** Passive-Kapazität ab B.
