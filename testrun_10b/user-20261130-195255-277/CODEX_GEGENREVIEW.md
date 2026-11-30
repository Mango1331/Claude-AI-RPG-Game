# User22 .277 – Claude-Gegenreview

30.11.2026 · Gegenreview zum [GPT-Erstreview](REVIEW.md) · [Performance](PERFORMANCE.md) · [Manifest](manifest.json) · [Feedback](originals/feedback.txt) · [Skripte und Daten](gegenreview/README.md)

## Stände und Grenzen

- **Produkt der Kampagne:** .277 = `cd5a9536`. Gelesen wurde auf dem Werkzeugstand `27bd6846`, der dasselbe Produkt enthält.
- **.278 als getrennter, lokaler Lesestand:** `d3887115` (B1, C-0, Abnahmefixes, Build 4.3.0-c.6.6.278). Er wird nur verglichen. Während dieses Reviews wurde genau dieser Stand auf `main` als technisch abgenommen dokumentiert (`40cab0a1`, Produkt `208b9b1d`). Eine persönliche Spielfreigabe ist das nicht. Am .278-Auftrag wurde nichts geändert.
- **Was nicht gemacht wurde:** keine Produktänderung, keine Providerrequests, keine SillyTavern-Läufe.
- **Bezeichnungen:** M ist die nullbasierte Chatnachricht ohne Metadatenzeile, T der Engine-Zug.
- **Originale:** Alle vier sind archiviert und gegen das Manifest geprüft. Im ST-Log ist der Windows-Benutzerordner redigiert ([README](README.md)). Die frühere kurze Übergabe ist Teil dieses Runs und wird nicht doppelt gezählt.

**Vorgehen.**
1. Den Verlauf M0–M62 vollständig gelesen: Narration, Planner-/Extractor-Ein- und -Ausgaben, alle Events.
2. Die drei Kämpfe aus den Encounter-Snapshots rekonstruiert.
3. Eindeutige Ursachen mit kurzen Offline-Gegenproben auf .277 und .278 bestätigt:
   - auf den gefalteten Originalständen;
   - mit den echten Extractor-Antworten aus dem ST-Log.

   Das Replay aller 24 Extractor-Antworten stimmt in 22 Fällen exakt mit den Original-Ablehnungen überein. Die beiden Abweichungen (M8, M10) sind Schemaprüfungen der Laufzeit vor `applyWorld`. Auf .278 sind alle 24 Replays identisch mit .277.
4. Simulationen nur dort, wo die beste Lösung offen ist: Zielwahl, Bewegung, Aktionsökonomie.

## 0. Ergebnis

| Befund | GPT-Erstreview | Gegenreview |
|---|---|---|
| R1 Erstbegegnung Clerk | bestätigter Extraktionsfehler | **Bestätigt, ergänzt.** M8 hatte zwei voneinander unabhängige Fehler: unerlaubtes `who` (Schema) und falsches Subjekt. Ohne den Schemafehler wäre `learn` an `identity_subject` gescheitert. Derselbe Subjektfehler steht in M24. |
| R2 Namensquellen | Produktkonflikt world.js/knowledge.js | **Bestätigt, mit Proben, auch am Original.** Kein NPC lernt im ganzen Run Alarics Namen, obwohl es vier legitime Gelegenheiten gab. **Neu, kausal:** Doles Karte sagt „does NOT know his name“, seine Erinnerungen sagen „the stranger“. Deshalb inszeniert der Narrator in M50 eine Neuvorstellung. Das ist genau die Spielerbeschwerde „Partymitglieder vergessen die Namen“. GPT-277-01 (Leck) ist am Original M24 bestätigt. |
| R3 Partyverhandlung | bestätigter Ausfall | **Bestätigt, drei Ursachen.** Erstens: Der Planner liefert für Alarics Gegenvorschlag nichts („Counteroffer, not acceptance“). Zweitens: Die Sprecherzuordnung gilt nur absatzweise. Drittens: das zusammengezogene Zitat. **Neu und wichtig:** Ein korrekt zugeordnetes 60:40-Angebot würde heute gebucht und bei Annahme still als 50:50 ausgezahlt. In User22 hat das nur die zufällig gescheiterte Sprecherprüfung verhindert. |
| R4 Taktik vor Kampf | Bedienung prüfen | **Bestätigt, präzisiert.** „Taktik anfragen“ bot vor beiden Kämpfen und im Kampfzug „Person schützen · Alaric“ an, die Funktion ist schwer auffindbar. Außerdem fängt „schützen“ mechanisch nichts ab: „halt sie mir vom Leib“ hat kein Gegenstück. |
| R5 Zielwahl/Geometrie | lineTarget-Verdacht | **Bestätigt, Ursache präzisiert.** Entscheidend ist der *letzte Angreifer* zusammen mit der *Initiativreihenfolge*: Alaric schlägt jede Runde unmittelbar vor dem Zug des Chiefs zu. Die Distanzrechnung ist korrekt. |
| Mage-Kiting | – | **Neu belegt.** Allein bringt Angriff + Rückschritt nichts (Kiting = Stehen). Stark wird es nur, wenn ein Begleiter den ersten Anlauf des Gegners bindet *und* der Gegner danach dem Mage hinterherläuft. Das ist eine Frage der Zielwahl, nicht der Mage-Zahlen. |
| R6 Schutzfälle | positiv | Zustimmung. |
| R7 Kontinuität | B2/C | **Bestätigt.** M54: Die rohe Extractor-Antwort hat `leave` vor Doles Satz; in Prosa-Reihenfolge wird der Satz gebucht. Die „Trommel“ war ursprünglich das Speerklopfen des Chiefs (M42) und wurde in M48 zur Schamanentrommel umgedeutet. |
| R8 kleine Punkte | Beobachtung | Zustimmung, dazu fünf neue Punkte (§7). Darunter ein echter Engine-Fehlalarm: M36, die Erinnerung wird wegen „himself“ abgelehnt. |
| R9 PULSE | kein Häufigkeitsfehler | **Zustimmung, präzisiert.** Das Fenster ist selten (≈ 7 % je Kampagnenstart in der Halle). Aber 3 von 3 Begegnungen in der Halle bei Auftragsannahme wurden Partyangebote, über die Runs .215, .276 und .277. Das ist eine Frage der Spielart (Fachplan B 2B), keine der Wahrscheinlichkeit. |
| Performance | 58 Requests, 754 822 Tokens | **Zahlen bestätigt. Korrektur:** `created` ist der Startzeitpunkt einer Anfrage. Die Boarddauer steht nicht im Log. Den Narrator-Abbruch hat der Browser ausgelöst, ein Providerfehler ist nicht belegt. |

## 1. Natürlicher Durchlauf

| Abschnitt | M / T | Verlauf | Bewertung |
|---|---|---|---|
| Erschaffung, Gilde | M0–M12 / T1–T6 | Mage mit Flame Lance + Arcane Wave. HUD-Reise zur Halle, Registrierung für 2 Silber, Plakette, Maren nennt ihren Namen | Registrierung, Gebühr, Kanonschutz korrekt. Erstbegegnung und Namenswissen verloren (R1/R2) |
| Brett, Auftrag | M13–M16 / T7–T8 | Vier Aushänge. Abbruch und Neustart des Narrators (11 min). Annahme Mossback L1 per HUD. PULSE-Begegnung: Dole bietet 60:40 | Brett korrekt, nicht doppelt gebucht. Angebot abgelehnt (R3) |
| Verhandlung | M17–M20 / T9 | Alaric: „split fifty-fifty“. Dole nimmt an (Prosa). `#party invite` ist erfolgreich | Planner und Sprecherprüfung fallen aus (R3). Invite mit eigener NPC-Entscheidung korrekt |
| Anreise, Einlass | M21–M24 / T10–T11 | 180 min Reise, Hüterin liest die Plakette, Dole kommt mit hinein (K1.4 wirkt). Zwei Lookouts | Eintrittsgruppe korrekt. Name für Dole nicht gebucht (R2) |
| Kampf 1 | M25–M30 / T12–T14 | Normale Initiative. Lookout B verfolgt Alaric, A schlägt Dole | §4 |
| Weiter, Hinterhalt | M31–M36 / T15–T16 | #assign. Leise weiter: Probe 21 ≤ 50, echter Hinterhalt. Arcane Wave (Krit) + Dole, beide Speerträger tot | Korrekt (R6). M36-Erinnerung fälschlich abgelehnt (§7) |
| Rast, leerer Abschnitt | M37–M40 / T17–T18 | 60 min Rast im Dungeon, PULSE 15 % geschlossen. Teil 3 leer, automatisch unbemerkt | Korrekt |
| Kampf 3 | M41–M48 / T19–T22 | Probe 59 > 50 misslungen. Chief L7 elite. Alaric Lance + Rückschritt, der Chief läuft hinterher, Dole schlägt. Räumung | §4. Narrator teilt zwei Engine-Tränke „one each“ (§7) |
| Rückkehr, Abgabe | M49–M62 / T23–T27 | Trank an Dole, Neuvorstellung „Dole Merrow“. Rückweg 60 statt 185 min. Abgabe 160 cp, 80 an Dole. Dole geht, Disband, Maren und die „Trommel“ | Abgabe und Teilung korrekt. R2-Folge, R7, Kontinuitätsdrift (§7) |

**32 abgelehnte Deltas.** Etwa 20 davon sind richtige Schutzfälle:
- Gildenkanon (M8, M24, M62), Hoheitsdaten (M8);
- Positionen im aktiven Kampf (M26, M28);
- Zeithoheit (M36), Dungeonwege (M40), Inventarschutz (M50);
- Ankerregeln (M12, M62), Gruppenbeleg (M34);
- Schwellensichtung (M42, mit Folgen).

Echten Informationsverlust bringen M8 und M10 (Extractor-Schema), M12, M16, M18, M24, M36, M52 und M54. In der Engine liegen die Ursachen davon bei M36, M52, M54 und in der Sprecherzuordnung von M16/M18.

## 2. R1/R2 · Namenswissen (bestätigt)

**Vier legitime Gelegenheiten, keine gebucht.**

| M | Was erzählt wird | Warum nichts gebucht wurde |
|---|---|---|
| M8 | Alaric nennt Maren seinen vollen Namen | Das `person.new` des Clerks hat ein unerlaubtes `who`, deshalb gibt es kein Entity. Das abhängige `learn` hätte zudem s = Clerk statt Alaric gehabt |
| M10 | Maren liest den Namen vom Formular | `learn` ohne `p` (Schema) |
| M24 | Die Hüterin liest die Plakette laut („Alaric. Two of you.“), Dole steht dabei | `learn` mit s = Hüterin (`identity_subject`, ein richtiger Schutz). Für Dole hat der Extractor nichts gemeldet |
| M52 | Maren sieht die Plakette | `from` = Plakette wird von der world.js-Vorprüfung abgelehnt (der R2-Konflikt) |

**Folge.** In Doles Narrator-Karte steht vor M50 „has seen him, does NOT know his name“, seine Erinnerung lautet „went down to the stranger's bolt“. Der Narrator lässt ihn deshalb folgerichtig einen Namenstausch anbieten („Since we're splitting spoils and all. Dole Merrow.“). Die erneute Vorstellung ist also keine Identitätslöschung, sondern die direkte Wirkung des fehlenden Wissens.

**Gegenprobe am Original M24** ([`probe_r2_user22.mjs`](gegenreview/probe_r2_user22.mjs), identisch auf .277 und .278):

| Delta | Ergebnis |
|---|---|
| richtiges Subjekt, `from` = Plakette (so verlangt es extract-5.27) | **abgelehnt**, `knowledge_source` |
| richtiges Subjekt, ohne `from` | Hüterin lernt (Lesen, belegt durch „Guild plate“ in der Prosa) |
| zusätzlich Dole `from` = Hüterin, `told` | Dole lernt `told:npc.ledger_keeper` (der korrekte Pfad) |
| Dole ohne jede Quelle | **Dole lernt trotzdem** (`witnessed`), nur weil die Plakette erwähnt wird. Das ist GPT-277-01 |

Die synthetischen Fälle A–G ([`probe_r2_namensquellen.mjs`](gegenreview/probe_r2_namensquellen.mjs)) bestätigen beide Richtungen:
- falsch negativ beim dokumentierten Lesen;
- falsch positiv, wenn die Plakette nur erwähnt wird oder ein Kenner anwesend ist, aber schweigt.

**Ursache.** Drei Schichten sind nicht abgestimmt:
- die Extractor-Regel (Lesen: `from` = Ding);
- die world.js-Vorprüfung (jedes `from` muss eine anwesende Person mit `told` sein);
- `pcNameSource` mit Stellvertreterbelegen (Dokument in der Prosa, anwesender Kenner).

Hinzu kommt ein wiederkehrender Befolgungsfehler des Modells: s = der Lernende statt Alaric (M8, M24), obwohl Regel 11 `s: "Alaric"` verlangt.

**Empfehlung, gemeinsame Wurzelkorrektur statt Promptregel (Kategorie 2):** ein einziges Quellenmodell an einer Stelle.
- `from` ∈ {`pc`, anwesende Person, von Alaric gehaltenes Dokument};
- `how` ∈ {`told`, `read`, `witnessed`};
- jeweils mit Belegpflicht:
  - **Rede:** Der Name steht in der wörtlichen Rede des Sprechers.
  - **Lesen:** Ein Leseverb bezieht sich auf das Dokument.
- Die Stellvertreter „Dokument erwähnt“ und „Kenner anwesend“ entfallen.
- Dazu eine eng begrenzte Normalisierung: Bei `p = name`, `s` = der Lernende und `o` = Alarics Name oder ein Teil davon wird das Subjekt Alaric. Eine neue Quelle entsteht dadurch nicht.

**Schutzfälle:**
- Kenner anwesend, aber stumm: kein Wissen;
- Plakette nur sichtbar: kein Wissen;
- Selbstquelle (`from` = `who`): abgelehnt;
- abwesender Hörer: abgelehnt;
- Begleiter erhalten kein automatisches Spielerwissen;
- keine Rückdatierung (M12 bleibt korrekt abgelehnt).

**Aufwand:** mittel. Betroffen sind world.js `learn`, knowledge.js `pcNameSource`, deltas.json Regel 11, die Proben A–G und M24 als Tests sowie der Replaykorpus. world.js und knowledge.js berührt auch .278 (C-0), deshalb erst nach dessen Abnahme.

## 3. R3 · Partyverhandlung (bestätigt, eine latente stille Umrechnung)

**Belege.**
- **M16:** Dole sagt „Sixty-forty, my share's the sixty…“, aber nur mit „he“. Sein Name fällt erst im nächsten Absatz („Negotiate outside, Dole“, „The young man — Dole —“). `evidenceOf` findet im Redeabsatz nur „Maren“ und lehnt ab.
- **M17:** Der Planner gibt `{"commands":[]}` zurück, Begründung: „Counteroffer, not acceptance. No command.“
- **M18:** Das Zitat verbindet zwei getrennte Redestücke. Doles Name steht im Vorabsatz. Ein offenes Angebot gab es nicht.
- **M19:** `#party invite` mit eigener NPC-Entscheidung ist erfolgreich (Standardbedingungen, 80/80 bei der Abgabe).

**Gegenproben** ([`probe_r3_partyangebot.mjs`](gegenreview/probe_r3_partyangebot.mjs), Original bis M16/M18 gefaltet, .277 = .278):

| Fall | Ergebnis |
|---|---|
| 60:40 mit markiertem Sprecher im selben Absatz | **als offenes Agreement gebucht**, nur mit Text, ohne `half`/`cp` |
| dasselbe angenommen („Annehmen“ im Party-Tab) und echte Abgabe M53 | **Dole 80 / Alaric 80** statt 96/64. Die stille Umrechnung tritt ein |
| M17 als PC-Angebot `share: half` | gültig |
| danach M18 im Original | abgelehnt (Sprecher nur „He“, Name im Vorabsatz) |
| danach eindeutige Annahme mit Name im selben Absatz | gebucht |
| eindeutige Annahme, Sprecher nur per Pronomen | abgelehnt |

**Empfehlung.**
- **S1, Kategorie 1:** ein Wächter gegen Quoten und Prozente in `termsFrom`. Nennt der Text ein Verhältnis oder einen Prozentsatz, der nicht „halb“ ist (60:40, sixty-forty, 70 percent, two-thirds), wird nichts gebucht. Die Systemzeile sagt dazu: „PARTY DISCUSSION — percentage shares are not a supported term; nothing was booked.“ Das Gespräch bleibt offen. Aufwand: klein (party.js, .278 dort nur `reduceParty`).
- **S2, Kategorie 1:** eine Planner-Regel. Ein Gegenvorschlag ist Alarics eigener Vorschlag:
  - Gleiche Teilung mit einem Partner, „team up“ und Ähnliches ergibt `party invite` (gewöhnliche Bedingungen). Das löst die NPC-Entscheidung aus wie in M19, ohne Pflicht-Zusatzbefehl.
  - Nur eine Sonderbedingung ergibt `party offer`.

  Zu unterscheiden: 50:50 zu zweit ist der gewöhnliche Anteil. `half` ist eine Sondervergütung über die halbe Auszahlung, die sich ab drei Mitgliedern davon unterscheidet. Aufwand: klein (Plannerprompt, Validierungstest).
- **G3, Kategorie 2:** Der vorhandene Narratorhinweis „Put their name with their spoken decision in the same paragraph“ steht heute nur nach PC-Angeboten. Er gilt künftig auch für NPC-Angebote und -Antworten. Eine Pronomenauflösung über Absätze wird nicht empfohlen, das Risiko falscher Sprecher ist zu hoch.

**Schutzfälle:**
- fremde Stimme lehnt ab: abgelehnt;
- Frage oder Vorbehalt: nicht gebucht;
- `half` und Festbetrag funktionieren weiter;
- 60:40 wird nie still umgerechnet;
- ein Gegenangebot ist keine Annahme.

**Prozentmodell (Nutzerentscheidung U1):** Aufwand mittel, eine Etappe. Nötig wären:
- `share_pct` in Schema, Planner und Extractor;
- `termsFrom` und die Abrechnung in party_rewards mit Summen ≤ 100 %, Rundung und Reihenfolge mehrerer Sonderanteile;
- Anzeige im Party-Tab;
- Tests und Replay.

## 4. R5 · Zielwahl und Kampfgeometrie (Kernbereich)

### 4.1 Rekonstruktion ([`kaempfe.py`](gegenreview/kaempfe.py), [Daten](gegenreview/daten/kaempfe.txt))

**Kampf 1, T12–T14.**
- **Reihenfolge:** Lookout B (Init 9) › Dole (9) › Lookout A (8) › Alaric (7).
- **Start der Linie:** Alaric 0, Dole 1, A 1, B 1.

| Runde | Zug | Linie danach |
|---|---|---|
| R1 | B schlägt Dole (15). Dole schlägt B (18). A schlägt Dole (10). Alaric: Arcane Wave auf A + B (27/23), dann 0 → −1 | A 1, B 1, Dole 1, Alaric −1 |
| R2 | **B geht 1 → 0, nur Bewegung.** Sein letzter Angreifer ist Alaric (die Welle kam nach Doles Treffer). B verlässt Dole und steht danach SHORT zu Alaric. Dole schlägt A (21). **A schlägt Dole (12),** weil Dole A zuletzt getroffen hat | B 0, A 1, Dole 1, Alaric −1 |
| R3 | Alarics Basisangriff tötet A. B: 0 → −1 + Messer auf Alaric (12). **Dole geht 1 → 0, nur Bewegung** (B ist zwei Felder entfernt) | B −1, Dole 0, Alaric −1 |
| R4 | Flame Lance tötet B | – |

Die Spielerwahrnehmung „der Goblin rennt durch Dole hindurch und ist dann doch nicht in Reichweite“ ist genau R2. Die Linie kennt kein „dazwischen“, und gleiches x ist Nahkampf. Das Verlassen eines Nahkampfs kostet nichts.

**Kampf 2, T16.** Echter Hinterhalt. Die Eröffnungswelle (Krit ×1,5) tötet A und lässt B mit 8 LP zurück; Dole geht 1 → 2 und tötet B. Korrekt.

**Kampf 3, T20–T22.**
- **Reihenfolge:** Chief (12) › Dole (10) › Alaric (7).
- **Start der Linie:** Alaric 0, Dole 1, Chief 2.

| Runde | Zug | Linie danach |
|---|---|---|
| R1 | Chief 2 → 1 + Speer auf Dole (27). Dole 20. Alaric Lance 46, dann 0 → −1 | Chief 1, Dole 1, Alaric −1 |
| R2 | **Chief 1 → 0, nur Bewegung.** Er stand mit Dole auf x = 1 (ENGAGED) und verlässt ihn. Dole 1 → 0 + 20. Alaric Lance 50, dann −1 → −2 | Chief 0, Dole 0, Alaric −2 |
| R3 | **Chief 0 → −1, nur Bewegung.** Dole folgt + 18. Alarics Basisangriff tötet ihn | – |

Der Chief trifft im ganzen Kampf genau einmal. Alaric verliert 0 LP.

### 4.2 Mechanismus

`lineTarget` (party_line.js) wählt in dieser Reihenfolge:
1. Priorität;
2. Schutz;
3. den **letzten Angreifer** (`harm`, der letzte Logeintrag mit einem Treffer auf diesen Gegner);
4. erst danach das nächste Ziel.

Die Ausnahme „nächster Nahkampfgegner“ gilt nur für instinktive nicht-humanoide Nahkämpfer, und Goblins sind humanoid. Welcher Angreifer „der letzte“ ist, hängt deshalb allein von der Initiativreihenfolge ab. Bei Chief › Dole › Alaric trifft Alaric jede Runde unmittelbar vor dem Chief. Damit läuft der Chief jedes Mal Alaric nach, egal wer daneben steht.

`close_and_attack` erlaubt einen Schritt und dann einen Angriff. Alarics Phase „Angriff + Rückschritt“ ist dieselbe Ökonomie. Bleibt nach dem Schritt des Gegners noch ein Feld Abstand, fällt sein ganzer Zug als reine Bewegung aus.

Die Distanzrechnung ist korrekt: `lineBand` = |Δx| mit Obergrenze LONG.

### 4.3 Simulation ([Zusammenfassung](gegenreview/daten/sim_zusammenfassung.md))

Gerechnet über die echten Produktpfade (V2-Bibliothek der E-Kalibrierung), n = 60 je Zeile, Start SHORT. Die Varianten liegen nur in einer isolierten Kopie ([party_line](gegenreview/daten/variantenkopie_party_line.js), [combat-Diff](gegenreview/daten/variantenkopie_combat.diff)).

| Szenario | Zielwahl / Regel | PC-LP-Verlust | Gegnerangriffe auf PC / Begleiter | reine Bewegungszüge |
|---|---|---:|---:|---:|
| Mage L2 + Krieger L2 gegen Chief L7 elite, Kiting | Produkt | **0 %** | 0 / 60 | **120** |
| | reach (erreichbares Ziel vor unerreichbarem letzten Angreifer) | 0 % | 0 / **207** | **0** |
| | Produkt + Sprint (zwei Schritte statt Schritt + vergeblichem Angriff) | **53 %** | 110 / 60 | 230 |
| | reach + Sprint | 0 % | 0 / 207 | 0 |
| dasselbe, Stehen | Produkt | 57 % | 120 / 60 | 60 |
| Mage L2 allein gegen Goblin L3, Kiting | Produkt | 27 % | 120 / – | 0 |
| | Stehen | 27 % | 120 / – | 0 |
| Mage allein gegen zwei Goblins (L2, L3), Kiting = Stehen | Produkt | 62 % | 300 / – | 60 |
| Mage allein gegen Chief L7 elite | alle | 100 % Tod | – | – |
| Krieger oder Schurke L2 + Begleiter, Kiting | Produkt | wie Stehen (57 %, 77 %) | – | – |

`reach_threat` (unter den erreichbaren der gefährlichste) und `sapient_reach` (reach nur für humanoide Gegner) ergeben hier dasselbe wie `reach`.

**Lesart.**
1. **Allein ist Kiting wirkungslos.** Der schnellere Gegner schließt einen Schritt auf und schlägt jede Runde zu. Nur der Linienrand bei −3 begrenzt weitere Rückschritte.
2. **Der Vorteil entsteht nur in der Gruppe.** Der Begleiter bindet den ersten Anlauf, danach läuft der Gegner dem letzten Angreifer hinterher. Das ist eine Folge der Zielwahl.
3. **`reach` beseitigt die unplausiblen Bewegungszüge.** Der Chief schlägt jede Runde den angrenzenden Dole. Für den Mage ändert sich nichts (0 %); der Preis liegt beim Begleiter (207 statt 60 Treffer, kein Begleitertod in den Läufen). Das ist das natürliche Bild Nahkämpfer vorn, Zauberer hinten, ohne Aggrotabelle und ohne Tank-System.
4. **Sprint macht Verfolgung wirksam.** Der Gegner bricht ab und holt den Mage ein (53 %, fast so viel wie Stehen). Damit hätten Nahkämpfer gegen einen kitenden Mage „eine Chance“, wie es das Feedback wünscht. Sprint ist aber eine **neue Kampfregel** und braucht eine Nutzerentscheidung. Mit `reach` zusammen greift er nur, wenn kein Ziel erreichbar ist.

**Empfehlung.**
- **R5a, Kategorie 5 mit Empfehlung, Aufwand klein:** `reach` als Mindestkorrektur. Ein nicht erreichbarer letzter Angreifer weicht einem in diesem Zug erreichbaren Gegner (ein Schritt + Angriff); erst wenn keiner erreichbar ist, wird verfolgt. Betroffen sind `lineTarget`, ca. 15 Zeilen, dazu Kampftests und ein E-Simulationsnachlauf.
- **Zur Wahl (U2/U3):** ob intelligente Gegner den Zauberer gezielt verfolgen dürfen, dann mit Sprint, während instinktive beim erreichbaren Ziel bleiben.
- **Weitere Optionen:** Eine Bindung (wer im Nahkampf steht, löst sich nur mit eigenem Zug) wäre ohne Sprint wirkungslos, denn der Chief brauchte für das Lösen ohnehin seinen ganzen Zug. Ein Abfangen über „Person schützen“ wäre eine neue Regel mit größerem Aufwand.
- **Ausdrücklich nicht:** keine Aggrotabelle, kein Pflicht-Tank, keine Gelegenheitsangriffe, keine Mage-Nerfs.

**Schutzfälle:**
- Fernkämpfer behalten ihren Fernangreifer;
- eine Prioritätsanweisung (`target`) geht vor;
- ein Feigling flieht weiter;
- instinktive Tiere behalten ihre Ausnahme;
- neutrale und geschützte Paare bleiben ausgenommen.

## 5. R4 · Taktikabsprache

- **M25:** Phase Arcane Wave + Rückschritt, Text „Ich erledige sie von hinten wenn du sie von mir weghältst“. Modus `hud_roleplay`, das heißt laut Host-Vertrag „never a second action“.
- **M27:** Basisangriff auf Lookout A, Text „Focus Goblin B *i say to Doll*“.
- **M43:** Lance + Rückschritt, Text „keep your distance for now…“.

Die Texte wirkten korrekt nicht mechanisch. Der Narrator ließ Dole aber „one quick nod“ geben; das suggeriert Zustimmung ohne Wirkung.

**Probe** ([`probe_r4_taktik.mjs`](gegenreview/probe_r4_taktik.mjs)): Vor M25 und vor M43, also mit den Gegnern in Sicht, sowie in Alarics Kampfzug bot der Party-Tab „Taktik anfragen“ an:
- „Ziel bevorzugen · …“;
- „Person schützen · Alaric“;
- „Ohne Priorität“;
- vor dem Kampf zusätzlich „Vorne/Hinten“.

Die Fähigkeit existiert also, sie ist nur nicht dort, wo der Spieler handelt.

**Lücke in der Bedeutung.** „Person schützen“ heißt in `lineTarget` nur „greift an, wer Alaric getroffen hat“. „Halt sie mir vom Leib“ hat kein Gegenstück, das wäre Abfangen (§4).

**Empfehlung, Kategorie 2 (UI):**
- Im Aktionsentwurf des HUD erscheint neben einer gewählten Attacke ein Knopf „Taktik an Dole …“. Er öffnet denselben Dialog wie der Party-Tab: dieselbe Funktion, kein Freitext, keine Gratisaktion.
- Der Narratorvertrag ergänzt: Eine Reaktion auf Begleitrede zeigt keine Zustimmung zu einer nicht gebuchten Taktik.
- Pure Taktikrede ohne Attacke (Modus „Auch Handlungen im Text“) läuft schon heute über Planner und `party coordinate`. Die Muster in party.js sind nur englisch, deutscher Text wird abgelehnt (Beobachtungspunkt).

## 6. PULSE

User22: 11 Würfe, ein offenes Fenster bei T8 (Begegnung, p = 6, Wurf 5,32).

**Wahrscheinlichkeit.** In der Halle stieg p mit jedem Fehlwurf (4, 5, 6). Innen am Tag ist die Begegnung zu 45 % gewichtet. Daraus folgt für die Würfe T5–T8 eine Begegnungschance von ≈ 7 % je Kampagnenstart. Bei .276 war es dasselbe Muster (p = 5, Wurf 1,89).

**Frühere Runs** ([`pulse_runs.py`](gegenreview/pulse_runs.py)):
- **Vor .269:** Das erste Fenster lag meist auf dem ersten Reiseabschnitt mit p = 50,75 %, also nicht in der Halle.
- **Seit .269:** Es gab drei Hallenbegegnungen bei Auftragsannahme (.215 Ossen, .276 Doran, .277 Dole). **Alle drei wurden Partyangebote.**

Der Eindruck „jeder Run“ kommt also nicht aus der Wahrscheinlichkeit. Er kommt aus der fast festen erzählerischen Wahl innerhalb einer Begegnung am Gildentresen.

**Einordnung, Kategorie 3:**
- Fachplan B 2B (Spielarten je Art, Auswahl über den vorhandenen Wurfwert: Bitte, Warnung, Angebot, Irrtum, Durchreisende, Handwerk) ist der passende Hebel.
- 2C (Motivgedächtnis) wirkt nur innerhalb einer Kampagne.
- Keine Änderung an PULSE-Wahrscheinlichkeiten. Optional (U6): 2B vorziehen.

## 7. Kontinuität und kleinere Befunde

| Befund | Beleg | Ursache | Kategorie / Empfehlung |
|---|---|---|---|
| Doles Abschiedsangebot nicht gebucht (R7) | M54 | Der Extractor meldet `leave` (seq 2) vor dem Thread (seq 3), geprüft wird die Anwesenheit beim Buchen. In Prosa-Reihenfolge wird der Thread gebucht ([Probe](gegenreview/probe_kleinbefunde.mjs)) | 2: Ein Sprecher, der zu Beginn der Antwort anwesend war und in ihr geht, gilt als Quelle. Keine Annahme späterer Anwesenheit |
| „Schamanentrommel“ | M42 → M48 → M54/M60/M62 | Das Speerklopfen des Chiefs wird zur Trommel tief unten. Sie wandert in die `quest.ready`-Notiz, in einen Thread und in Marens Erinnerung. Maren „hörte sie heute Morgen“ in Ashbridge, einen halben Tag entfernt; der Chief starb um 14:45 | 3 (C-1/C-2 Informationsgrenzen, B 3A Wissensquellen). Behauptung eines NPC, keine Weltwahrheit |
| Doles Lebensumstände driften | M18/22 Mutter; M50/52 Frau Berta; M54/60 „Tannery“ statt Holzfäller | erzählerische Drift | 3 (C-0 0.7 Rollenschutz in .278, C-1 Anker). Beobachten |
| Gefährte geht während der Mitgliedschaft | M54 `leave` bei Modus `follow`, Disband erst in M55 | Ein erzähltes `leave` ändert die Mitgliedschaft nicht | 5 (U5); C §4.9: Austritt nur mit eigener Erklärung. C-0 zeigt abwesende Gefährten als NOT PRESENT |
| Erinnerung fälschlich abgelehnt | M36 | `combat_truth`: Mit „Alaric's“ im Satz wird „cut down the staggered survivor *himself*“ als Tod einer unbekannten Art gegen 0 gezählt, auch mit „goblin“ statt „survivor“ | 1 (S3): Reflexivpronomen aus der Nominalphrase entfernen. Klein, combat_truth.js ist von .278 nicht berührt. Schutz: falsche Todeszahlen bleiben abgelehnt |
| Bossbeute erzählt geteilt | M48 | Der Narrator hatte „SPECIAL REWARD … already in his pack“ und ließ Dole trotzdem einen Trank einstecken. Die Erinnerung bucht „a healing draught each“ | 4. Der Zustand blieb korrekt, M50 schützt doppelt. Die Erinnerung widerspricht dem Besitz |
| Waffenfakten der Lookouts vertauscht | M26 | Der Extractor ordnet „knife-goblin“ Lookout A zu, das Profil hat Speer | 4. Der Narrator sah die Profilwerte. Identität gleich beschriebener Gruppenmitglieder |
| Chief-Beschreibung verworfen | M42 | Das Extractor-Feld `across` führt in den Pfad der Schwellensichtung (nur Minion-Slots). Der Slot materialisiert korrekt, aber ohne Aussehen | 4, schützend |
| Rückweg 60 statt 185 Minuten | M22, M52 | Die Reisedauer folgt den erzählten Minuten (Untergrenze `go_min_elsewhere` = 60); eine Routendauer wird nicht gespeichert | 4. Optional: bekannte Dauer als weicher Narratorhinweis |

## 8. Kampflinien-UI (Prototypen)

[`kampflinie/prototypen.html`](gegenreview/kampflinie/prototypen.html) ist offline und zeigt die sieben echten Kampfstände. Alle Bänder berechnet `frames.mjs` mit der Produktfunktion `lineBand`; das HTML rechnet nichts.

- **A · Linie:** Felder −3…3, gleiche Felder gestapelt.
- **B · Linie mit Rundenbewegung:** gestrichelte Vorposition. Ein Gegnerzug nur aus Bewegung ist rot markiert, so wird die Chief-Verfolgung sofort sichtbar.
- **C · Ziel und Reichweite:** Ziel und Skillreichweite hervorgehoben.
- **D · Kompaktliste:** Band zu Alaric und zum Ziel.

Screenshots: [Chief M43](gegenreview/kampflinie/chief_M43_desktop.png), [Lookouts M25](gegenreview/kampflinie/lookouts_M25_desktop.png), [M45 schmal, dunkel](gegenreview/kampflinie/chief_M45_phone.png).

**Befund.** Unter etwa 600 px Breite werden die Namen in der Linie abgeschnitten. Dort ist D die lesbare Form.

**Empfehlung (U4):** B im Kampf-HUD auf breiten Ansichten, D auf schmalen, die Hervorhebung aus C bei der Zielwahl.

## 9. Performance

| Rolle | Requests | Antworten | Input | Output | Laufzeit |
|---|---:|---:|---:|---:|---|
| Planner | 7 | 7 | 94 093 | 193 | Median 5,2 s, max 20,7 s (M59) |
| Narrator | 25 | 24 | 273 462 | 10 304 | sichtbare Wartezeit je Zug Median 30,0 s |
| Extractor | 24 | 24 | 363 545 | 9 220 | Median 29,7 s, max 82,6 s (M22), im Hintergrund |
| Board | 1 | 1 | 2 568 | 1 162 | nicht messbar |
| Party-Entscheidung | 1 | 1 | 248 | 27 | – |

Die Messung ist reproduziert mit [`perf_stlog.py`](gegenreview/perf_stlog.py) und [`zeiten.py`](gegenreview/zeiten.py).

- Es gab keinen einzigen Cache-Treffer (`cached_tokens` = 0).
- Keine Eingabe musste auf die Hintergrund-Extraktion warten (0 von 24).
- Kosten sind nicht ausgewiesen, das Log enthält keine Preise.

**Questboard, Korrektur zu PERFORMANCE.md.**
- **`created` ist der Startzeitpunkt der Anfrage.** Der Planner von M13 hat `created` 19:09:20, eine Sekunde nach dem Senden, brauchte aber 3,33 s.
- **Die Boarddauer ist nicht messbar.** Belegt ist nur der Start um 19:09:23 und dass das Board vor der abgebrochenen Narrator-Anfrage endete. Bei 1 162 Ausgabetokens ist ein bis zwei Minuten plausibel. „Nicht die lange Phase“ ist wahrscheinlich, aber nicht gemessen.
- **Der Abbruch kam vom Client.** Der Stacktrace zeigt das Schließen der Browserverbindung (`chat-completions.js` Socket close): Stop, Neuladen oder Verbindungsverlust. Die Extension bricht Narrator-Generierungen nicht ab, ein Provider-Timeout ist nicht belegt.
- **Der Neustart war korrekt.** Er begann um 19:20:25 (`gen_started` M14) ohne neuen Planner- oder Board-Request; nichts wurde doppelt gebucht.

**Beobachtung.** Der Planner sendet 13–14 k Eingabetokens für 6–78 Ausgabetokens. Ein Cache würde dort am meisten bringen; das ist ein Forschungsthema, kein Befund.

## 10. Abgleich mit .278 (`d3887115`)

| Befund | Datei(en) | in .278 berührt? | Ergebnis der Probe |
|---|---|---|---|
| R2 Namen | world.js `learn`, knowledge.js `pcNameSource`, deltas.json Regel 11 | Dateien ja (C-0), Funktionen nein | identisch. Die Karte sagt weiter „does NOT know his name“, die Erinnerungen weiter „the stranger“ |
| R3 Partyverhandlung | party.js `termsFrom`/`evidenceOf`, Plannerprompt | party.js nur `reduceParty` (spans) | identisch |
| R5 Zielwahl | party_line.js, combat.js | nein | – |
| R7 M54, M36 | world.js Thread, combat_truth.js | world.js ja (an anderen Stellen) | identisch |
| alle 24 Extractor-Antworten | – | – | Replay identisch mit .277 |
| Abwesender Gefährte, Rollendrift | context.js, world.js `fact` | ja (C-0 Begleiterblock, `occupation`-Schutz) | teilweise vorbereitet, nicht natürlich geprüft |
| PULSE-Begegnung | pulse.js | ja (B1 Halt, kombinierte Dungeonreisen) | Spielarten (2B) nicht in .278 |

## 11. Befunde nach Kategorien

1. **Sofortkorrekturen.** Klein, ohne Fachentscheidung, Dateien von .278 nicht oder nur am Rand berührt.
   - **S1 · Quotenwächter in `termsFrom` gegen stille Umrechnung.** Beleg: Probe R3. Sicherheit: hoch. Fachplan: Party §3.
   - **S2 · Planner-Regel „Gegenvorschlag = eigener Vorschlag“.** Gewöhnliche gleiche Teilung ergibt `invite`, Sonderbedingung `offer`. Beleg: M17-Antwort im ST-Log.
   - **S3 · Reflexivpronomen in `combat_truth`.** Beleg: M36-Probe.
2. **Gemeinsam nach .278.** Gleiche Dateien oder C-0-Bausteine.
   - **G1 · Einheitliches Namensquellenmodell und Subjektnormalisierung (§2).** Größter spielerischer Effekt, beseitigt auch die Neuvorstellungen.
   - **G2 · Chronologische Quellenprüfung für Sprecher, die in derselben Antwort gehen (M54).**
   - **G3 · Sprecher im selben Absatz** auch für NPC-Angebote im Narratorvertrag.
   - **G4 · Taktikknopf im Aktionsentwurf (§5).**
3. **Durch Fachpläne abgedeckt.**
   - B 2B/2C: Begegnungsvielfalt in der Halle.
   - C-1/C-2 und B 3A: NPC-Behauptungen wie die Trommel, Informationsgrenzen.
   - C-0/C-1: Rollen- und Familiendrift, Begleiterblock, gemeinsame Geschichte.
   - E-V2 §15: Kiting-Balance, Startbänder (O-V2-3-C).
4. **Beobachtungspunkte.**
   - M48 Beuteerzählung und Erinnerung;
   - M26 vertauschte Waffenfakten;
   - M42 verworfene Beschreibung;
   - Reisedauer;
   - Doles Kopfnicken ohne Wirkung;
   - nur englische `coordinate`-Muster;
   - Planner-Eingabegröße und fehlender Cache;
   - Testmodus: Mit eingeschalteter Ownership-Assertion wirft ein `learn`, das eine `known_name`-Normalisierung auslöst. Im Produkt ist die Assertion aus, der Testpfad ist inkonsistent.
5. **Neue Nutzerentscheidungen.**
   - **U1 Prozentanteile:** (a) nicht buchbar, das Gespräch bleibt offen (= S1, empfohlen), oder (b) ein echtes Prozentmodell, mittlerer Aufwand.
   - **U2 Gegnerzielwahl:**
     - (a) Produkt;
     - (b) `reach` (empfohlen);
     - (c) unterschieden: intelligente Gegner verfolgen den Zauberer, instinktive bleiben beim erreichbaren Ziel.
   - **U3 Antwort auf Kiting in der Gruppe:**
     - (a) keine neue Regel; mit `reach` trägt der Begleiter die Last;
     - (b) Sprint für Gegner ohne erreichbares Ziel;
     - (c) Abfangen über „Person schützen“.
   - **U4 Kampflinien-UI:** B breit, D schmal, C beim Zielen (empfohlen).
   - **U5 Erzählter Abgang eines Gefährten:** nur mit eigener eindeutiger Erklärung als Austritt buchen, sonst Mitglied und NOT PRESENT (empfohlen, wie Fachplan C §4.9).
   - **U6:** Fachplan B 2B vorziehen?

## 12. Vorgeschlagenes Korrekturpaket (nicht umgesetzt)

**Paket U22-a, nach der .278-Abnahme, klein.** Eine Etappe mit gezielten Rot-/Grün-Tests aus den Proben dieses Reviews, dazu der Replaykorpus.
- S1, S2, S3, G2;
- `reach` (R5a), falls U2 = b;
- der Taktikknopf G4.

Für R5a gehört ein Nachlauf der E-Kalibrierung dazu. Betroffen sind die Zielwahl und damit die Begleiterlast, die Siegquoten nicht.

**Paket U22-b, mit den C-0-Folgearbeiten.**
- G1 (Namensquellen);
- G3.

Prüfstein sind die Fälle M8, M10, M24 und M52 der Originale sowie Schutzfälle C, D und G.

**Danach, auf Entscheidung:** U1(b), U3(b/c), die Kampflinien-UI und Fachplan B 2B.

## 13. Reproduktion

Alle Skripte und Ausgaben liegen unter [`gegenreview/`](gegenreview/README.md). Beispiele, jeweils aus diesem Runordner:

```bash
python3 -I gegenreview/zeitleiste.py originals > gegenreview/daten/zeitleiste.txt
```

```bash
node gegenreview/probe_r3_partyangebot.mjs <engine-root> originals/chat.jsonl
```

```bash
node gegenreview/replay_extractor.mjs <engine-root> originals/chat.jsonl gegenreview/daten/extractor_antworten.json
```

```bash
U22_TARGET=reach node gegenreview/sim_zielwahl_kiting.mjs <isolierte-kopie> 60 u22_chief_kite
```
