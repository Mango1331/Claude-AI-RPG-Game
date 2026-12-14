## 2. Neubewertung von Register und historischen Entscheidungen

Ich habe alle 205 Einträge des Ideenregisters neu bewertet, außerdem 110 historische Layout- und Bedienentscheidungen: 57 aus der Entscheidungsliste des Registers und 53 aus UI-Masterplan und Design-Kanon (Kürzel MP-, K9-, K10-). Die übrigen 405 Registerentscheidungen habe ich danach auf ihre Bedeutung für die Oberfläche gesichtet (2.8). Die Frage war jedes Mal dieselbe: Was wird aus diesem Eintrag, wenn Avereth eine umfassende Spieloberfläche bekommt?

**Das Register selbst ist unverändert.** Die vollständige Bewertung steht in [`REGISTER_NEUBEWERTUNG.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/REGISTER_NEUBEWERTUNG.md). Die Einzelbegründungen je Eintrag liegen in `register_details/`, eine maschinenlesbare Fassung in `daten/register_neubewertung.json`. Beide sind ausdrücklich als „nicht angewendet“ markiert. Ob und wie etwas davon ins Register kommt, ist Frage E14 in Kapitel 8.

### 2.1 Vorgehen

1. **Bewertung in sechs Gruppen.** Je ein Agent bewertete eine Gruppe: UI-A, UI-B, Kampf/Monster/Party, Handel/Quest/Entwicklung, Welt/NPC/Planung sowie Technik/Prozess zusammen mit den historischen Entscheidungen. Grundlage waren das Register, der Engine-Code .289, der Phase-1-Bericht, das GPT-Review, der UI-Masterplan und der Design-Kanon. Jeder Eintrag bekam eine Hauptkategorie, Nebenkategorien, den UI-Bezug, ein mögliches Bedienkonzept, eine Prototyp-Situation, die betroffene alte Einschränkung und Code- oder Dokumentbelege.
2. **Adversariale Prüfung.** Je Gruppe stellte ein zweiter Agent die Bewertungen gegen dieselben Quellen und suchte gezielt Fehler: falsche Codezeilen, falsche Registerstände, zu optimistische Kategorien, Verstöße gegen Spielerwissen oder Engine-Wahrheit.
3. **Nachprüfung.** Die erste Prüfstufe sah je Gruppe nur die ersten 60.000 Zeichen. Dadurch blieben 45 Einträge am Ende großer Gruppen zunächst ungeprüft. Eine zweite Prüfrunde in drei Stapeln hat sie vollständig gelesen.
4. **Einarbeitung.** Registerstatus und Titel stammen wörtlich aus `register.json`. Prüfkorrekturen sind eingearbeitet, wo sie sich eindeutig anwenden ließen. Die übrigen stehen als Prüfvermerk am Eintrag. ⚠ markiert Einträge, deren Text noch einen als *faktisch falsch* gemeldeten Punkt enthält. Dort gilt der Vermerk, nicht der Text.

### 2.2 Ergebnis in Zahlen

Deine fünf Kategorien habe ich um drei ergänzt, die beim Bewerten nötig wurden: „unverändert relevant“, „außerhalb der UI“ und „nicht UI-relevant“. Ohne sie hätte ich Mechanik- und Prozesseinträge in eine UI-Kategorie zwingen müssen.

| Kategorie | Einträge | Was das heißt |
|---|---:|---|
| **gewinnt an Bedeutung** | 41 | Eine große Oberfläche macht die Idee wichtiger oder überhaupt erst sichtbar: Atlas, Bücher, Personenbuch, Bestiarium, Party-Rahmen, Ortswissen, Gerüchte, Funde. |
| **wird einfacher** | 22 | Platz, feste Orte und Direktwahl lösen frühere Kompromisse: Zielknöpfe bei Mehrdeutigkeit, Kampflinie, Ausrüstungsvergleich, Händlerpositionen, Dungeonkarte. |
| **durch neues Konzept ersetzen** | 7 | Die Funktion bleibt, die heutige Form fällt weg: HUD in der Nachricht → Rahmen und Kampfbühne; Ereigniskarten im Chat → Hauptbuchzeile und Zeremonie; Aktionsbereich mit Reitern → Handlungszone. |
| **in heutiger Form nicht mehr nötig** | 1 | UI-22, der Sammeleintrag der Restpunkte aus .275/.276. Er wird zum Abnahmekatalog des neuen Rahmens statt zur Wartungsliste des alten HUD. |
| **automatisch erfüllt** | 0 | Die Bewertungsagenten hatten zwei Einträge so eingestuft (UI-28 und HANDEL-02), dazu NPC-08 als Nebenkategorie. Die Prüfung hat alle drei zurückgestuft: Jeder braucht eigene Arbeit. |
| unverändert relevant | 11 | Gilt in jeder Oberfläche gleich, etwa der Einladungsweg an der Person (PARTY-02) oder Engine-Texte im Kampf (KAMPF-23). |
| außerhalb der UI | 88 | Mechanik, Erzählung oder Weltlogik. Die UI zeigt höchstens an, was die Engine entschieden hat. |
| nicht UI-relevant | 35 | Prozess, Werkzeuge, interne Datenstrukturen. |

Dass „automatisch erfüllt“ am Ende leer ist, halte ich für ein ehrliches Ergebnis. Eine neue Oberfläche erfüllt nichts von selbst. Selbst der dunkle, leicht durchscheinende Erzählhintergrund (UI-28) braucht eine eigene Kontrastprüfung je Bildmotiv.

Zu den 110 historischen Entscheidungen:

| Bewertung | Anzahl |
|---|---:|
| bleibt verbindlich, unverändert | 61 |
| bleibt verbindlich, gilt sinngemäß im neuen Rahmen | 36 |
| Änderung später empfohlen – bis zu deiner Entscheidung verbindlich | 9 |
| würde mit neuer UI gegenstandslos – bis zu deiner Entscheidung verbindlich | 1 |
| außerhalb der UI | 3 |

### 2.3 Die wichtigsten Befunde

**Was ersetzt würde.** Die sieben Einträge der Kategorie „ersetzen“ sind genau die Formen, die aus der ST-Chatspalte stammen:
- UI-01: lesbares HUD und Statusleiste über der Eingabe → Rahmen mit Porträt und Balken.
- UI-03: Ereignis- und Systemkarten im Chat → Hauptbuchzeile unter der Erzählung und Zeremonie für die großen Momente.
- UI-07: Aktionsbereich mit Reitern, die sich beim Erzählen schließen (ENT-71) → feste Handlungszone mit Eingabe und Aktionsleiste.
- UI-09: Vorschlagskarte statt Reparaturrunden → einheitliche Klärungskarte, nur wenn die Engine tatsächlich nachfragt.
- UI-24: Kampf als Vorrang-Panel (F3 b) → Kampfbühne.
- UI-27: gröbere Orts- und Dungeonanzeige → semantischer Zoom im Atlas.
- UI-I6: konfigurierbare HUDs → drei Dichteprofile des Rahmens.

**Was an Bedeutung gewinnt.** Die meisten Gewinner liegen nicht in der UI-Domäne, sondern in Welt, NPC und Quest. Zehn WELT-Einträge zählen dazu, darunter Gerüchte (WELT-05), Ortskenntnis (WELT-23), Weltanker (WELT-24), Siedlungseigenart (WELT-25) und Regionsgerüst (WELT-28). Die Engine weiß darüber schon viel. Heute fehlt nur ein Ort, an dem der Spieler es sieht. Atlas, Chronik und Personenbuch wären diese Orte.

**Registerstände, die nicht mehr stimmen.** Die Prüfung hat mehrere Einträge gefunden, deren Status im Register hinter dem Code zurückliegt. Beispiele:
- UI-25: Zielknöpfe bei Mehrdeutigkeit. Der Planner liefert die Kandidaten schon strukturiert (`ambiguous_target`).
- UI-26: Die Daten für den Rest der Gefahrenzeile liegen vor.
- PARTY-02: Die Personenkarte hat seit E10 einen Knopf „Einladen“. User21 hat die Einladung über das Party-Pane benutzt.

Das sind Kandidaten für eine Registerpflege, unabhängig von jeder neuen Oberfläche.

**Was die Prüfung korrigiert hat.** Die Bewertungsagenten haben oft gute Ideen geliefert, aber auch Fakten verdreht. Einige Korrekturen sind für die Gestaltung wichtig:
- Der **Rangbuchstabe eines Gegners ist für den Spieler nicht sichtbar.** Das „F“ in „Wild Boar F“ ist der Szenenbuchstabe, kein Rang. Eine Gefahrenplakette mit Gegnerrang wäre ein Leck.
- **Es gibt nur Gold** als Währung (ENT-417). Einige Bewertungen rechneten mit Silber oder Kupfer; diese Beträge sind auf Gold vereinheitlicht.
- **Nur die Klassenwahl lässt sich verschieben** (PROG-04), nicht jedes Entwicklungsangebot.
- **Kreaturen greifen schon heute magisch auf Entfernung an** (Spirit, Goblin caster). Offen ist nur der Waffenfernkampf.
- **Gehörte Verabredungen** (NPC-16) dürfen nur aus der Fadenansicht kommen, die der Spieler schon in `#journal` sieht. Die Rohdaten der NPC-Pläne bleiben dem Erzähler vorbehalten.
- Viele Codebelege stammten aus veralteten Registerzeilen und zeigten in .289 auf andere Stellen. Sie sind korrigiert.

### 2.4 Ideen, die im Register fehlen

Die Bewertungsagenten haben 58 Ideen gemeldet, die im Register fehlen. Viele davon überschneiden sich. Zusammengefasst sind es diese Themen:

@@FEHLENDE_IDEEN@@

### 2.5 Alte Einschränkungen aus der HUD- und ST-Zeit

Gemeldet wurden 77 Einschränkungen, die aus der Chatspalte, dem HUD in der Nachricht oder aus SillyTavern stammen. Sie gehen auf wenige Wurzeln zurück:

@@EINSCHRAENKUNGEN@@

**Alle diese Einschränkungen gelten weiter, bis du anders entscheidest.** Die Tabelle in `REGISTER_NEUBEWERTUNG.md` Abschnitt 6 nennt zu jeder den Umstand, unter dem sie wegfallen würde.

### 2.6 Historische Entscheidungen: was sich ändern könnte

Neun Entscheidungen würde ich dir zur Neufassung vorlegen, **wenn** du dich für einen Spielrahmen entscheidest. Bis dahin bleiben alle verbindlich.

| Entscheidung | Heute | Möglicher Ersatz | Frage in Kapitel 8 |
|---|---|---|---|
| **MP-D1**, ENT-25 (Layout-B-Teil), K9-G | ausschließlich Layout A; Kanon §9 schreibt das fest | Spielrahmen mit Bühne und Büchern; A+ als Rückfall für schmale Fenster | E1 |
| **MP-F3**, **ENT-310** | Kampfbedienung nur in der letzten Kampfnachricht; Kampflinie passiv | Kampfbühne als einzige Kampfsteuerung, Kampfnachricht als Protokoll | E2 |
| **ENT-40** | Verteilfläche nach User21 entfernt; nur `#assign` | Attribut-Stepper als Systemaktion mit sichtbarem `#assign` | E6 |
| **MP-6.3-TASTEN** | keine globalen Kürzel | Spieltasten nur bei offenem Rahmen und ohne Textfokus | E7 |
| **MP-6.3-DECKUNG** | Flächen 94–96 % deckend | dunkles Glas mit geprüftem Kontrast je Bildmotiv | E8 |
| **MP-6.1** | MessageFormatter und Popup-API nicht genutzt | beide zulassen; Quick Replies, Function Calling, Tracker weiter nicht | E9 |

Eine Entscheidung würde mit einer neuen Oberfläche gegenstandslos: **MP-D7** (das erste Produktpaket). Sie ist mit E1 (.271) erledigt.

Zwei Entscheidungen hatte der Bewertungsagent ebenfalls als gegenstandslos eingestuft: **MP-F4** (Alt-HUDs) und **MP-6.3-RAUM**. Die Prüfung hat das zurückgenommen, weil der kompakte Rückfallmodus beide weiter braucht. Sie stehen jetzt unter „gilt sinngemäß im neuen Rahmen“.

Die 36 Entscheidungen der Gruppe „gilt sinngemäß“ zeigen, wie viel aus dem bisherigen Ausbau mitwandert: das Bronze-Designsystem (D2), die eine Zielquelle für `#go` (D4), die Zugkarte nur bei Änderungen (D5), die Wahrheitsregeln für Spielerwissen. **Ein neuer Rahmen wäre kein Neuanfang, sondern ein Umzug.**

### 2.7 Wie belastbar die Neubewertung ist

- **Prüfumfang:** 174 Korrekturen. 121 davon sind eingearbeitet, 53 stehen als Vermerk am Eintrag. Nach Schwere: 52 *faktisch falsch*, 73 *fragwürdig*, 49 *Ergänzung*.
- **Schwächste Gruppe ist Technik/Prozess.** Im ersten Nachprüfstapel (TECH-08…26, PROZ-01…04) kamen nur 2 von 23 Einträgen ohne Korrektur durch. 12 der 14 ⚠-Markierungen betreffen TECH- und PROZ-Einträge. Diese Gruppe ist für die Oberfläche am wenigsten wichtig. Für eine Registerpflege sollte sie trotzdem noch einmal von Hand gelesen werden.
- **MON-08** war in der Prüfeingabe mitten im Text abgeschnitten. Es ist bewertet, aber nicht nachgeprüft.
- **13 weitere Entscheidungen** hat der Prüfer als UI-relevant genannt, die hier nicht einzeln bewertet sind, darunter ENT-306, ENT-428, ENT-94 sowie MP-GPR1 und MP-GPR2. Sie sind in `REGISTER_NEUBEWERTUNG.md` Abschnitt 7 aufgelistet.
- **Abschlusskritik:** @@KRITIKER@@

- **Agenten sind keine Spieler.** Die Kategorien beruhen auf Code und Dokumenten, nicht auf gespielten Abenden. Ob eine Idee wirklich an Bedeutung gewinnt, zeigt erst das Spiel.

@@ENTSCHEIDUNGEN_REST@@
