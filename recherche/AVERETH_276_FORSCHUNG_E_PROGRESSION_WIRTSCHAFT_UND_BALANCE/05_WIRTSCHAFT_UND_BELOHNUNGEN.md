# Beleg 05 · Wirtschaft, Kaufkraft und Belohnungsmodelle (inkl. Anforderungen aus Forschung D)

**Forschung E · 30.11.2026 · Claude.** Produktstand .276 (`d2a4ba58`). Alle Beträge in Kupfer (cp; 10 cp = 1 Silber). Richtwerte stammen aus den Produktfunktionen ([econ_table.json](daten/econ_table.json)), Szenarien aus [econ_model.py](sim/econ_model.py) ([Ergebnis](daten/econ_model.json)), natürliche Preise aus [Beleg 06](06_NATUERLICHE_BELEGE.md). **Keine Wertfestlegung** – alle Modelle sind Entscheidungsvorlagen. Geltende Handelsregeln (Kanon §2: Enginepreis für reguläres F-Gear, ausgehandelte Preise sonst, kein Pflicht-Engine-Shop, keine Preisdeckelung) bleiben unberührt.

## 1. Preise und Werte heute (IST)

**Ausrüstung** (`itemProfile` → `valueOf`/`gearRetailPrice`; Waffe = Schwert/Stab gleich):

| Rang · Qualität | Waffe ATK/MATK · Preis | Kettenhemd DEF/MDEF · Richtwert | Roben DEF/MDEF · Richtwert |
|---|---|---|---|
| F common | 10 · 80 | 6/2 · 64 | 3/3 · 48 |
| F fine | 14 · 140 | 7/2 · 72 | 3/4 · 56 |
| F superior | 18 · 260 | 8/3 · 88 | 4/5 · 72 |
| F exceptional | 22 · 480 | 9/4 · 104 | 5/6 · 88 |
| E common | 14 · 200 | 11/3 · 196 | 5/5 · 140 |
| E fine | 20 · 350 | 12/4 · 224 | 6/7 · 182 |
| E superior | 25 · 650 | 14/5 · 266 | 7/9 · 224 |
| E exceptional | 31 · 1.200 | 15/6 · 294 | 8/10 · 252 |

**Weitere Richtwerte:** Heiltrank F 30 HP / 24 cp, E 53 HP / 74 cp; Manatrank F 25 MP / 20 cp; Stärkungstrank F 30 STA / 15 cp. Gildenprimer 80 cp (`f_balance`), E-Manual 240 cp, E-Stein 800 cp (Fachentscheidungen .263). Registrierung 20 cp. Material je Tier (F, Mittel): Bär 24, Katze 18, Wolf/Eber 12, Schlange 10, Käfer 7, Schleim 4,5, Skelett 2,5; je Rang ×3 (`rank_value_factor`). Sonderbeute (MON-02): erwarteter Wert erster Bosssieg ≈ 367 cp, Wiederholung ≈ 129 cp (Richtwert; superior/exceptional Gegenstand, Trophäe 60, Return Stone 60). Unterkunft, Essen, Dienste: **kein Engine-Richtwert**, erzählt.

**Gildenlohn-Richtwerte:** Novice nach Level 1–3: 30–80 · 4–7: 90–180 · 8–11: 200–350 · 12–14: 350–600; Proven 15–17: 100–200 · 18–21: 200–350 · 22–25: 350–550 · 26–29: 550–800 (`rules.guild.outdoor_boards`).

## 2. Natürliche Wirtschaft der ersten Stunden (NAT, Beleg 06)

- Start 50 cp → 30 nach Registrierung; erstes nennenswertes Einkommen ist immer der erste Auftrag (50–180 cp) nach 1–3,5 aktiven Stunden.
- **Notwendige laufende Kosten ≈ 0:** Bett 3–10 cp, Mahlzeit 1–5 cp. Kein Lauf geriet in Geldnot; keiner kaufte Tränke.
- Größte Zuflüsse: Beuteverkäufe mit Streuung ×1,6 bis ×32 des Richtwerts.
- Einziger Ausrüstungskauf: User12 fine Rüstung 56 + superior Stab 260 cp nach dem zweiten Auftrag und Beuteverkauf.

## 3. Einkommen je Auftrag und Kaufkraft (RECH)

Einkommen je Person = Lohn (Bandmitte) + Material × 0,75 (Verkauf unter Richtwert angenommen), gleich geteilt:

| Tätigkeit | solo | zu zweit | zu viert |
|---|---:|---:|---:|
| F-Jagd L1–3 | 64 | 32 | 16 |
| F-Jagd L4–7 | 162 | 81 | 40 |
| F-Jagd L8–11 | 329 | 164 | 82 |
| F-Jagd L12–14 | 547 | 274 | 137 |
| **E-Jagd L15–17** | **204** | 102 | 51 |
| E-Jagd L18–21 | 383 | 192 | 96 |
| E-Jagd L22–25 | 612 | 306 | 153 |
| E-Jagd L26–29 | 837 | 418 | 209 |
| F1-Etage Glimmerdeep, erste Räumung (Lohn 120, Beute zum Richtwert) | 526 | 263 | 132 |
| dto. Wiederholung | 288 | 144 | 72 |

**Aufträge bis zum Kauf (je Person):**

| Ziel | solo, F L4–7 | solo, F L8–11 | solo, E L15–17 | solo, E L22–25 | Vierergruppe, E L22–25 |
|---|---:|---:|---:|---:|---:|
| F fine Waffe 140 | 0,9 | 0,4 | 0,7 | 0,2 | 0,9 |
| F superior Waffe 260 | 1,6 | 0,8 | 1,3 | 0,4 | 1,7 |
| E fine Waffe 350 | 2,2 | 1,1 | 1,7 | 0,6 | 2,3 |
| E superior Waffe 650 | 4,0 | 2,0 | 3,2 | 1,1 | 4,3 |
| E exceptional Waffe 1.200 | 7,4 | 3,7 | 5,9 | 2,0 | 7,8 |
| E Skill Stone 800 | 4,9 | 2,4 | 3,9 | 1,3 | 5,2 |

**Befunde:**

1. **Einkommensdelle an der Ranggrenze (IST, Content-Richtwerte):** Ein später F-Auftrag (L12–14: 350–600 cp) zahlt mehr als ein früher Proven-Auftrag (L15–17: 100–200 cp). Das E-Material (×3) mildert, gleicht aber nicht aus (547 → 204 cp solo). Das ist das Geld-Gegenstück zur bekannten XP-Rangdelle. Ob ein Proven-Mitglied weiter Novice-Aufträge annehmen kann und will, ist natürlich unbelegt. **Vorschlag zur Entscheidung:** Proven-Einstieg auf das F-Endniveau anheben (z. B. 15–17: 300–450 cp) oder die Delle bewusst als Anreiz für E-Beute/Gruppen belassen.
2. **Kaufkraft solo ist hoch, in Gruppen niedrig:** Solo kostet ein Ausrüstungsschritt 0,4–2 Aufträge, zu viert 1,7–8. Gruppen verdienen pro Person mehr nur, wenn sie deutlich höhere Aufträge annehmen (das tun sie sicher, Beleg 02).
3. **Ohne Pflichtausgaben sammelt sich Geld:** Der einzige echte Geldkreislauf sind Ausrüstung, Lernquellen und (selten) Dienste. Die F-Wirtschaft ist dadurch großzügig; das ist für F vertretbar, wird aber ab D zum Thema (Abschnitt 5).
4. **Größte Streuquelle ist nicht die Formel, sondern die Erzählung:** gleicher Auftrag 50–180 cp (Boardschreiber), Verkäufe ×1,6–×32.
5. **Tränke sind ökonomisch und spielerisch schwach:** 24 cp für 30 HP ist billig, heilt aber bei L10 nur noch ~15 % (HP ~200). Natürlich nie gekauft. Kein Handlungsbedarf, solange Rast billig bleibt; bei ressourcenorientierten Etagen (M1/M6) steigt ihr Nutzen.

## 4. Preisabweichungen: Fehler, Erzählung oder Balance? (Einordnung)

| Beobachtung | Klasse | Begründung | Umgang (HYP) |
|---|---|---|---|
| 352 cp für Material mit 11 cp Richtwert (User08) | **erzählerisch unplausibel / technisch begünstigt** | Paketpreis des Erzählers; `priceAudit` ist nur beratend | im Run-Review als P2 geführt; Richtwert im Angebotskontext sichtbarer machen (HANDEL-04), keine Sperre |
| E-Bärenfell 440 cp (Richtwert 45) | grenzwertig plausibel (Sammler) | E-Material ×3 bleibt niedrig gegenüber E-Löhnen | beobachten; Materialwert vor D neu bewerten |
| E-Stein 220 cp (Richtwert 800) | erzählerisch plausibel (Verkäufer kennt Wert nicht) | Steine sind selten; ein Glücksfund ist zulässig | belassen |
| Gleicher F1-Räumauftrag 50–180 cp, Quest-XP 150–900 | **Balance** | Boardschreiber wählt Questlevel 1–4 und Typ frei innerhalb der Richtwerte | Questlevel einer Etagenräumung aus der Etage ableiten (Boss-/Wächterlevel), Lohn weiter frei im Band (HYP, Entscheidung E-W3) |
| D-Waffenwerte unter E (latent) | **technisch** | nur E besitzt eine Sondertabelle | vor D Pflichtpunkt (Beleg 03 §2.5) |
| Proven-Einstieg zahlt weniger als Novice-Ende | **Balance** | Richtwerte nicht monoton | Entscheidung E-W2 |

## 5. Übertragbarkeit der Preisrichtung auf D–S (RECH)

| Rang | Lohn-Mitte bei ×2,5 | Material Wolf heute (×3) | Material bei ×2,5 | Fine-Waffe bei ×2,5 | Fine-Waffe nach heutiger Punktformel (quadratisch) | Wölfe je Fine-Waffe heute / bei ×2,5 | Aufträge je Fine-Waffe ×2,5 / quadratisch |
|---|---:|---:|---:|---:|---:|---|---|
| F | 105 | 12 | 12 | 140 | 140 | 11,7 / 11,7 | 1,3 / 1,3 |
| E | 350 | 36 | 30 | 350 | 429 | 9,7 / 11,7 | 1,0 / 1,2 |
| D | 875 | 108 | 75 | 875 | 875 | 8,1 / 11,7 | 1,0 / 1,0 |
| C | 2.188 | 324 | 188 | 2.188 | 1.479 | 6,8 / 11,7 | 1,0 / 0,7 |
| B | 5.469 | 972 | 469 | 5.469 | 2.240 | 5,6 / 11,7 | 1,0 / 0,4 |
| A | 13.672 | 2.916 | 1.172 | 13.672 | 3.159 | 4,7 / 11,7 | 1,0 / 0,2 |
| S | 34.180 | 8.748 | 2.930 | 34.180 | 4.235 | 3,9 / 11,7 | 1,0 / 0,1 |

**Befund:** Die Richtung ×2,5 trägt **nur, wenn Lohn, Material und Ausrüstungspreis denselben Faktor nutzen**. Heute wachsen Material ×3 und die Punktformel quadratisch; ohne Anpassung kostet eine Fine-Waffe auf A/S nur noch 0,1–0,2 Aufträge, und Geld verliert jede Steuerwirkung (bekannt seit .261, hier bestätigt).

## 6. Alternative Wirtschaftsmodelle für D+ (HYP)

| Modell | Kern | Vereinbar mit geltenden Entscheidungen? | Bewertung |
|---|---|---|---|
| **W1 Stabile Rangrichtwerte** | ein Faktor (z. B. ×2,5) für Lohn, Material, Ausrüstung je Rang; je Rang eigene Waffentabelle wie E | ja (Richtwerte, keine Deckelung) | **Grundgerüst, empfohlen** |
| **W2 Regionale Preisunterschiede** | Bezugsrang/Größe der Siedlung bestimmt Sortiment und Aufschlag (.262 §9.2: Dorf F, Stadt F/E selten, Hauptstadt F/E regulär, D selten) | ja (Anbieter/Ort als Weltobjekt) | **empfohlen als Sortimentsregel, nicht als Preisformel** |
| W3 Angebot/Nachfrage | Händler mit begrenzter Kasse, Preisabschlag bei Sättigung | nur als **örtliche, erzählte** Grenze; als Enginesystem nahe an „globale Marktverwaltung“ | nicht als System; Erzählhinweis „ein Dorfhändler kann ein B-Fell nicht bezahlen“ genügt |
| **W4 Seltene Spitzenstücke** | exceptional+ und benannte Gegenstände ab D nicht regulär käuflich, nur Fund, Auftrag, Belohnung, Anfertigung | ja (Seltenheit über Welt) | **empfohlen ab D**, für E beobachten |
| **W5 Sinnvolle Geldsenken** | Lehrer mit Rang und Lohn, Zugangsgebühren (Gate-Gebühr existiert), Anfertigung aus Material, Gildenbeiträge höherer Ränge, Dienste (Heilung, Information) | ja, solange freiwillig und erzählt | **empfohlen ab D**; keine Verschleiß-/Reparaturpflicht ohne Nutzerentscheidung |
| W6 Besondere Materialien mit späterer Verwendung | Trophäen, Kerne, Rangmaterial als Zutat einer Anfertigung (HANDEL-08, Forschung G) | ja, wenn Anfertigung ein normaler Handelsvorgang bleibt | **empfohlen als Richtung**, verbindet Beute mit Senke |
| Engine-Shop als Pflicht, globaler Markt, Preisdeckel | – | **nein** (ENT-36, Kanon §2, Auftrag) | ausgeschlossen |

## 7. Belohnungsmodelle für die neuen Abenteuerfamilien (Forschung D)

Rahmen (bestätigt): N3 optionale vordefinierte Teilstufe, N7 dieselbe Leistung höchstens einmal Abenteuer-XP/Tatenbuch, Kampf-XP getrennt, N11 weitere Belohnungsarten mit E, N14 Teilerfolg ohne Beförderungscredit. Questformel bleibt `questXp = Questlevel × 15 × Typ × 5` mit Typ minor 1,5 / standard 2 / dangerous 3 / major 5.

### 7.1 Modell R-A · Familienfaktor auf den bestehenden Lohnrichtwert (empfohlen als Ausgangspunkt)

Lohn = Jagd-Richtwert des Levelbands × Familienfaktor; Quest-XP über den bestehenden Typ, gewählt nach **tatsächlicher Gefahr**, nicht nach Familie.

| Familie (Baustein) | Faktor auf Jagdlohn | Typ (Quest-XP) | F L4–7: Lohn · Quest-XP | Anteil an XP einer gleichen Jagd* |
|---|---|---|---|---:|
| Erkundung (REACH) | 0,6–0,8 | minor | 54–144 · 562 | 34 % |
| Lieferung sicher (HANDOVER) | 0,5–0,7 | minor | 45–126 · 562 | 34 % |
| Suche (FIND) | 0,7–0,9 | standard | 63–162 · 750 | 45 % |
| Bergung (RECOVER) | 0,7–1,0 | standard | 63–180 · 750 | 45 % |
| Lieferung über gefährlichen Weg | 0,8–1,0 | standard | 72–180 · 750 | 45 % |
| Eskorte (BRING) | 0,9–1,2 | standard, bei belegter Bedrohung dangerous | 81–216 · 750 | 45 % |
| Ermittlung (LEARN, Phase 3) | 0,8–1,1 | standard | 72–198 · 750 | 45 % |
| Rettung (FIND + BRING) | 1,0–1,4 | dangerous | 90–252 · 1.125 | 68 % |
| Schutz (GUARD, Phase 3) | 1,0–1,3 | dangerous | 90–234 · 1.125 | 68 % |

\* Jagd = Standard-Quest-XP plus drei gleichstufige Kills (F L5: 750 + 900). Andere Bänder skalieren linear (Tabelle für alle F/E-Bänder: [Berechnung im Hauptbericht §9](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md#9-belohnungsvorschläge-für-forschung-d)).

**Wirkung:** Gewaltfreie Aufträge bringen **ähnliches Geld, aber nur 34–68 % der XP** einer Jagd (es fehlt Kampf-XP). Sie werden attraktive Alternativen für Einkommen, Kontakte und Erkundung, ohne Jagden und Dungeons zu entwerten. Kämpfe auf dem Weg geben ihre normale Kampf-XP zusätzlich (N7 trennt sie).

### 7.2 Modell R-B · Aufwand × Risiko × Seltenheit

Lohn = Grundsatz je Rang und erwarteter Spielzeit (Stunden in der Welt) × Risiko (1 / 1,5 / 2,5) × Seltenheit der benötigten Fähigkeit (1 / 1,25). Quest-XP wie R-A.

- **Vorteil:** belohnt lange, mühsame Aufträge sichtbar; extern gut belegt (Beleg 07 §4).
- **Nachteil für Avereth:** Zeit kostet in Avereth fast nichts (keine Unterhaltspflicht, Rast billig); Spielzeit ist Spielerzeit, nicht Weltzeit. Die erwartete Dauer müsste der Boardschreiber schätzen → neue Streuquelle. **Nicht empfohlen** als Formel; als Begründungstext im Board brauchbar.

### 7.3 Modell R-C · Zugang statt Geld

Geldlohn 0,5–0,7 × R-A, dafür **vertraglich zugesicherte nichtmonetäre Belohnung** (N11), die die Engine bucht: Lehrerzugang (eine Lernquelle des Auftraggebers ohne Gebühr), Ortskenntnis (bekannte Wege/Orte, ENT-69-konform), Gegenstand aus dem Bestand des Auftraggebers **im Vertragsrang, höchstens fine**, Kontakt (reale Person mit Erinnerung; Beziehungsfolge gehört zu C, keine Rufpunkte).

- **Vorteil:** macht Nichtkampfarbeit qualitativ wertvoll; Geldsenke ohne Inflation; passt zu „Erkundung, Party, Lernen und Beziehungen bleiben offen“.
- **Nachteil:** braucht je Belohnungsart eine Engine-Buchung; Gegenstände dürfen Bossloot nicht entwerten (deshalb Deckel fine).

### 7.4 Teilstufe (N3) – drei Varianten

| Variante | Geld | Quest-XP | Beförderung | Bewertung |
|---|---|---|---|---|
| **T1 Hälfte** | 50 % | 50 % | nein (N14) | einfach, gut verständlich – **empfohlen** |
| T2 Geld vor XP | 50 % | 33 % | nein | betont „Erfolg zählt“; komplexer |
| T3 im Vertrag frei | 25–75 % je Auftrag | gleich | nein | flexibel, aber neue Streuung durch den Boardschreiber |

### 7.5 Unterschiede nach Rang, Gefahr und Aufwand

- **Rang:** Levelband des Vertrags bestimmt den Richtwert (wie Jagden); die Familie ändert nur den Faktor. Keine starre Familien-Rang-Zuordnung (ENT-85).
- **Gefahr:** wählt den Quest-XP-Typ (minor/standard/dangerous); nur tatsächlich belegte Gefahr (Population, bekannte Bedrohung) rechtfertigt dangerous.
- **Aufwand:** Mehrere Ziele (1–3 Bausteine) erhöhen den Faktor um höchstens +0,2 je zusätzliches Ziel.

### 7.6 Auswirkung zusätzlicher Auftragsarten auf Einkommen und Kaufkraft (RECH)

Ersetzt ein Spieler zwei von fünf Jagden durch Lieferung/Erkundung (Faktor 0,6–0,7), sinkt sein Geld um ~14 % und seine XP um ~26 %; ersetzt er sie durch Eskorte/Rettung (1,0–1,2), ändert sich das Geld um 0 bis +8 % bei −13 bis −22 % XP. **Kaufkraft bleibt in der heutigen Größenordnung** (± 15 %); die Familien verschieben eher das Tempo als die Wirtschaft. Mit R-C sinkt das Geld zusätzlich um bis zu 20 % zugunsten von Zugang.

## 8. Grenzen

Verkaufserlöse ausgehandelt (hier 0,5–1,0 × Richtwert angesetzt); Lebenshaltung erzählt; kein natürlicher E-Wirtschaftsbeleg; D–S-Tabellen sind Fortschreibungen, keine Vorschläge für konkrete Werte.
