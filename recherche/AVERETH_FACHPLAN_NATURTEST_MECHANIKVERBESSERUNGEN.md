# Avereth · Fachplan Mechanikverbesserungen nach dem Architektur-Naturtest

**10. Dezember 2026 · Claude · Phasen B und C des Auftrags „Unabhängiger Naturtest-Gegenreview und konsolidierter Fachplan für Mechanikverbesserungen“.**

**Entscheidungsvorlage, kein Implementierungsauftrag.** Ich habe nichts am Produkt geändert, weder an `experiment/287-architecture-simplification` noch an der regulären Engine. Keine Versionsanhebung, keine Kanon- oder Registerentscheidung, keine bezahlten Modellaufrufe (Providerbudget 0 USD), keine Featherless-Automatisierung, keine persönlichen SillyTavern-Daten. Beide formalen Korrekturrunden nach §13.10.4 sind ausgeschöpft: A0 (.287, `851f6278`) bleibt regulär, K14 (`11d7ab1b`) bleibt Experiment. **Eine neue Produktrunde braucht eine neue ausdrückliche Freigabe des Nutzers.** Dieser Plan soll sie entscheidbar machen.

Grundlagen:
- [Unabhängiger Claude-Gegenreview (Phase A)](AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md), veröffentlicht vor Kenntnis des GPT-/Nutzerfeedbacks (`d55f24fb`); Befunde `CLAUDE-NAT-nn`.
- [GPT-Gegenreview und Nutzerfeedback](AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md); Befunde `GPT-NAT-nn`, `USER-NAT-nn`.
- [Abschlussbericht des Naturtests](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md), [Architekturfachplan §13/§14](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md), Register ENT-409–417.
- Kostenlose Gegenproben beider Phasen: [`auswertung/claude_gegenproben/`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/claude_gegenproben/README.md).

**Planungsstand nach Nutzerantwort vom 10.12.2026:** [§12 Vorläufige Nutzerentscheidungen und GPT-Präzisierungen](#12-vorläufige-nutzerentscheidungen-und-gpt-präzisierungen) enthält die ausgewählten Varianten und die für die weitere Planung maßgeblichen Einschränkungen. Die Optionen und ursprünglichen Claude-Empfehlungen in §§0–11 bleiben als historische Entscheidungsbegründung erhalten; §12 hat für die weitere Planung Vorrang. Keine Produkt- oder Budgetfreigabe.

> **Verbindlicher Abschluss · 10.12.2026 (Auftrag „Fachplanabschluss und Implementierung der Mechanikverbesserungen“).** Der Nutzer hat die Auswahl endgültig bestätigt: **N1 B, N2 A, N3 B, N4 B, N5 B, N6 A, N7 A** (ursprüngliche Claude-Variante, nicht GPT A\*), **N8 A, N9 B, N10 B**. **T10 entfällt:** Die Lebensphasenangabe des Extractors gilt, ohne Angabe adult; keine Namensprüfung. Der Nutzer hat eine gezielte Produktrunde auf K14 `11d7ab1b` freigegeben (keine Wiedereröffnung der Architekturtransformation, Providerbudget 0 USD). **Maßgeblich sind §12 mit dem bereinigten Umsetzungsrahmen [§12.6](#126-bereinigter-umsetzungsrahmen-verbindlich).** §§0–11 bleiben als Begründung stehen; wo sie anderes empfehlen (N8 B mit 15/60/240, T10, Entfernungsklassen in AP-4, „Entscheidungsvorlage“), gelten sie nicht mehr. Register: ENT-418–427.

> **Umsetzung und technische Abnahme abgeschlossen · 10.12.2026.** N1–N10 und T1–T9 sind auf `experiment/287-architecture-simplification` ab K14 umgesetzt (P0–P6, letzter Produktcommit `a989a370`). Die technische Abnahme ist grün: Release, Batch und Modern, Gebietsreplayprobe, Werkzeuge, HUD-Matrix im echten Browser, isolierter Host-Smoke, zwölf Originalketten. Das ist keine natürliche Spielabnahme. Empfehlung: GO für einen gesondert zu beauftragenden natürlichen OpenRouter-Test; der persönliche Featherless-Test bleibt NO-GO. Bericht: [Umsetzung der Mechanikverbesserungen](AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md).

---

## 0. Kurzfassung

1. **Beide Reviews stimmen in der Rangfolge überein:** Jagdzählung und Kampfeinstieg zuerst, Jagdgebiet und Besitz ebenfalls zentral, Reise gezielt. Abweichungen gibt es bei den Ursachen, und dort ist die eigene Nachstellung jetzt entscheidend.
2. **Kampfeinstieg:** Die „nachgelagerte Fehlerstelle“ ist gefunden. Freitext und HUD folgen derselben Ein-Band-Regel; abgelehnt wird aus MEDIUM, die Meldung nennt dabei den falschen Abstand. Der Mage des Nutzers greift mit seinen Startzaubern bis MEDIUM an und trifft die Lücke deshalb nicht; Warrior und Rogue treffen sie. Vor Kampfbeginn bietet der HUD keine Annäherung.
3. **Jagd:** Die vom Nutzer gewünschte Familienzählung existiert im Code bereits: A0 ordnete Tiere über Kopfnomen, Artwortgruppen (`kind_words`) und Körperbau ihrer Population zu, und `namesKind` tut dasselbe für DEFEAT-Ziele. §13.4.5 hat das durch wortgleiche Artnamen ersetzt. Die Rückkehr zur Familienzählung ist klein, braucht kein neues Modellfeld und keine Taxonomie.
4. **Zehn Entscheidungen** (N1–N10) und **zehn Korrekturen ohne Entscheidung** (T1–T10). Vier der empfohlenen Optionen ändern frühere Festlegungen ausdrücklich (N1 und N4: §13.4.5; N3: ENT-414 Stufenfenster; N8: §13.4.4 Reisezeit) und sind so markiert. *(Entschieden: N8 A, die Reisezeit bleibt; T10 entfällt; siehe §12.)*
5. **Test:** zuerst kostenlose Nachstellung aller Originalblockaden und echte HUD-Browserproben mit Skript-Provider; danach höchstens kurze, gezielte natürliche Läufe. Grobe Schätzung des späteren Providerbedarfs 0,6–0,9 USD; **nicht freigegeben**.
6. **Gegen Endloszyklen:** Eine Produktrunde umfasst nur die gewählten Pakete. Abgenommen wird je Blockade-Episode, nicht über eine Mischquote. Neue Ursachen aus dem Abschlusslauf werden eingeordnet, nicht im selben Zyklus nachkorrigiert.

---

## 1. Vergleich GPT-Review und Claude-Review

### 1.1 Unabhängig bestätigt

| Thema | GPT | Claude | Stand |
|---|---|---|---|
| Gesamturteil | NO-GO für Übernahme und persönlichen Test | NO-GO richtig, Mischquote aber schwach als Diagnose | übereinstimmend |
| Kampfeinstieg als Hauptblocker für Nahkampf | GPT-NAT-01 | CLAUDE-NAT-04/-05/-06 | übereinstimmend |
| Jagd scheitert an kreativen Artnamen | GPT-NAT-02 | CLAUDE-NAT-01 | übereinstimmend |
| Jagdgebiet/Ortsidentität | GPT-NAT-03 | CLAUDE-NAT-02 | übereinstimmend |
| Besitzfehlbuchungen aus Planer-Fehllesung, fünf Fälle | GPT-NAT-04 | CLAUDE-NAT-09 | übereinstimmend, dieselben Originale |
| Unbekannte Ziele hängen an der Weltübernahme | GPT-NAT-05 | CLAUDE-NAT-07 | übereinstimmend |
| Bewertung uneinheitlich beim Kampfeinstieg | GPT-NAT-06 | Abschnitt 3.4 des Reviews | übereinstimmend |
| K14-Quote nicht als KR2-14-Effekt deuten | GPT §2 | Review 3.3 | übereinstimmend |
| `sprint:false` als harmlose Reparaturursache | GPT §3 | CLAUDE-NAT-11 | übereinstimmend |
| Narrator erfindet Ablehnungsgründe | GPT §4 („keine erfundenen Gründe“) | CLAUDE-NAT-10 | übereinstimmend |

### 1.2 Abweichende Ursachenbewertung

| Punkt | GPT | Claude, mit Beleg |
|---|---|---|
| Wo scheitert der Kampfeinstieg? | Planner liefert korrekt `move closer` + Angriff; Meldung „no declared movement“; genaue Fehlerstelle offen; mögliche Bandabweichung | Die Bewegung kommt an und wird gestaffelt geprüft. Abgelehnt wird, weil das Ziel auf **MEDIUM** steht und eine Annäherung ein Band überbrückt. Die Meldung zeigt den Abstand **nach** der Annäherung. Nachgestellt an drei Originalzuständen (Review §10, G3–G5). Der Fehler steckt also in Regelumsetzung, Meldung und Positionsdrift, nicht im Übergang Planner → Kampfpfad. Planner-Verluste gibt es zusätzlich (K14-R #40/#48/#57, K13-W #76). |
| KR2-12 | „verletzte Run21 i62/i74, wurde zurückgenommen“ | Die verletzte Zusicherung ist eine in Arch-P3 angepasste Fassung. Das A0-Original verlangt für denselben aufgezeichneten „gray wolf“ die Zählung (`killed === 1`); K14 zählt 0. KR2-12 scheiterte an einer falsch eingeordneten Zusicherung, nicht an der Idee. |
| Familie ↔ Körperbau | „kein Gleichsetzen mit dem mechanischen Körperbau-`anchor`“ | Zustimmung, aber: Der Körperbau ist als **Zusatzprüfung** nützlich (A0 `populationAt`): Familie = Kopfnomen/Artwortgruppe **und** gleicher Anker. Wolf und Wildhund teilen den Anker `wolf`, unterscheiden sich aber im Kopfnomen; der Anker allein wäre also tatsächlich zu grob. |
| Jagdzahlen | 16 Verträge mit erzählten Tötungen der Zielart: 9 erfüllt, 1 verspätet, 6 unerfüllt | 11 abgeschlossene Jagdaufträge; 8 trotz Engine-Tötungen abgelehnt (5 Namens-, 3 Gebietsfälle), 7 nie abgeschlossen. Andere Grundgesamtheit (alle angenommenen Jagdaufträge laut Ereignisprotokoll), gleiche Aussage. |

### 1.3 Abweichende Lösungen

| Punkt | GPT | Claude | Konsolidiert |
|---|---|---|---|
| Kampf | Planner → bestehenden Kampfpfad reparieren; keine automatische Bewegung ohne Spielerwahl | Meldung korrigieren, erklärte Annäherung ausführen, Annäherung vor Kampfbeginn auch im HUD, Positionsdrift begrenzen | Beides vereinbar: Ausgeführt wird nur die vom Spieler **erklärte** Annäherung (N5). |
| Jagdfamilie | Variante B: explizite Questfamilie, getrennt von Name und Profil | Familienzuordnung beim Anlegen des Tiers mit vorhandenen Mitteln (A0 `populationAt`, `namesKind`, `kind_words`) | N1 B verbindet beides: Familie wird einmal beim Anlegen als Populationszugehörigkeit gespeichert, aus vorhandenen Daten. |
| Reise | Engine-Architektur besser, empirisch offen; kostenloser Vergleich unter gleichem Raster | Standardankunft der Engine auch für neue Ziele; KR2-10/14 dann entbehrlich | N7. |

### 1.4 Neue Erkenntnisse aus dem Abgleich

- **GPT-Verdacht `arrivalFloor` bestätigt** (statisch von GPT, kostenlos nachgestellt von mir): Außerhalb von Siedlungen bucht K14 zwischen **verschiedenen** Gebieten die lokale 15-Minuten-Pauschale, z. B. Alderwatch-Umland → Thornheart-Umland oder → Dungeon. Ursache `src/v4/arrival.js:44`: es reicht, dass beide Orte irgendein Gebiet haben. A0 hatte denselben Fehler in breiterer Form (`settlementOf` beider Orte `null` = gleich). → T4.
- **Natürliche Läufe haben den HUD nie benutzt.** Der Sandbox-Vorfall-Bericht hält fest: Der Testspieler tippt Text; kein Lauf enthält `hud_free`/`hud_roleplay`. Der Live-Treiber zeigt dem Testspieler den HUD-Text, kann aber nicht klicken.
- **Echte HUD-Browserproben ohne Modellkosten sind vorhanden**: `tools/st_live/action_hud_smoke.mjs` klickt Fähigkeit, Ziel, Modus und Senden im echten Composer mit Skript-Provider. Darauf lässt sich die Kampfmatrix aufbauen (Abschnitt 9.4).
- **Warum der Nutzer den Fehler nicht bemerkt hat:** Mage-Startangriffe (`mage.basic_attack`, `mage.arcane_bolt`) reichen bis MEDIUM, Flame Lance bis LONG. Warrior- und Rogue-Startangriffe reichen bis ENGAGED; nur Warrior Charge und Rogue Long Lunge haben ein Zusatzband. Im laufenden Kampf bietet der HUD nur gültige Kombinationen an. Das Erlebnis „stabil“ ist also für Mage-HUD-Kämpfe richtig, für Nahkampf-Einstieg nicht.
- **„young stag“ war als adult gemeldet** (`life_stage: adult`), obwohl der Artname „young“ trägt; `kind_words.young` enthält das Wort „young“ selbst nicht. Kleine Inhaltslücke (T10).

### 1.5 Widerlegt oder unzureichend belegt

- Hypothese des Abschlussberichts „Einzelprüfung des Angriffs ohne die erklärte Bewegung“: **widerlegt** (Nachstellung).
- Bewertungen „aus SHORT zulässig, trotzdem abgelehnt“ (W-57-T1 #69, W-49 #36): **widerlegt**, beide Ziele standen auf MEDIUM.
- „KR2-12 verletzt eine Schutzzusicherung“: **relativiert**, siehe 1.2.
- Eigene frühere Aussage in §13.4.5 „bestehendes `sameSpecies`“: **falsch**; in A0 diente `sameSpecies` nur der Brettprüfung.
- „KR2-14 positiv belegt“: ein einziger Auslösefall (K14-R #24); als Wirkungsnachweis **unzureichend**.

---

## 2. Einordnung des Nutzerfeedbacks

Persönliches Feedback zählt für Bedienbarkeit und Spielgefühl. Es ersetzt keine technische Gegenprobe; wo eine möglich war, habe ich sie gemacht.

| ID | Feedback | Einordnung | Folge |
|---|---|---|---|
| USER-NAT-01 | Kämpfe überwiegend über HUD, stabil, auch Bewegung; meist Mage; Nahkampfprobleme vielleicht übersehen; künftig echte HUD-Tests | **Bestätigt und erklärt.** Im Kampf prüft der HUD vor dem Senden mit derselben Engine-Funktion. Mage reicht bis MEDIUM. Die Lücke liegt beim Nahkampfeinstieg aus MEDIUM, und sie besteht auch im HUD. | N5, N10, T1; HUD-Matrix in 9.4 |
| USER-NAT-02 | Weniger strenge Jagdzählung: dieselbe Familie soll zählen; Large Adder und Adder dürfen verschiedene Werte haben; GPT-Variante B ausprobieren | **Präferenz, keine Regelfreigabe.** Technisch mit vorhandenen Mitteln möglich. Verschiedene Werte bleiben über die bestehenden Felder (`individual_rank`, `stronger`, Stufe) erhalten. | N1 (Empfehlung B), N3 |
| USER-NAT-03 | Besitz: keine eigene Lösung; Bitte um Überlegungen und Versuche | **Auftrag zur Variantenprüfung.** Ursache am Vertrag gefunden (`use` nur für Gehaltenes). | N6, Probe in 9.4 |
| USER-NAT-04 | Ist Reisen allgemein besser geworden als mit der Narrator-Version? | **Frage nach Vergleich.** Teilurteile in 3.5; ein Gesamturteil unter gleichem Raster ist mit den vorhandenen Daten nicht möglich. | N7, N8, T4–T6 |
| (allg.) | Echte HUDs in künftigen Tests | **Ausdrücklicher Wunsch.** | N10 |

---

## 3. Vertiefungen

### 3.1 Kampf und tatsächliche HUD-Nutzung

**Befund am Code und an den Originalen.**

| Lage | Freitext | HUD |
|---|---|---|
| Kampf läuft, Ziel auf SHORT, „näher + Nahangriff“ | zulässig, gebucht | Nebenaktion „Näher“ + Angriff zulässig |
| Kampf läuft, Ziel auf MEDIUM, „näher + Nahangriff“ | abgelehnt (Regel) | vor dem Senden abgelehnt, gleiche Meldung |
| Kampf läuft, Ziel auf MEDIUM, Sprint | ganzer Zug, zwei Bänder, kein Angriff | „Sprint heran“ angeboten |
| Vor Kampfbeginn, Ziel auf SHORT | Eröffnung mit Annäherung zulässig | „Kampf beginnen“ + „Näher“ zulässig |
| Vor Kampfbeginn, Ziel auf MEDIUM, Nahkampf | abgelehnt, Meldung nennt SHORT | abgelehnt; **keine** Annäherung allein möglich („Bewegung braucht einen Kampf“) |
| Vor Kampfbeginn, Ziel auf MEDIUM, Mage | Angriff zulässig | zulässig |
| Freitext-Annäherung ohne Angriff vor Kampfbeginn | Szenenbewegung ändert kein Band; nur der Extraktor kann es setzen | – |

**Wo liegt der Fehler?** Nicht nur im Freitext- oder Planerweg: Die Lücke vor Kampfbeginn betrifft beide Wege. Zusätzlich verliert der Planer manche Annäherung, liest „charge/lunge“ als Fähigkeitsnamen und blockiert Schleichannäherung + Angriff durch eine Rückfrage.

**Grenzen beibehalten:** Initiative, Ausdauer, Ein-Band-Bewegung, Reichweite, Sprint als ganzer Zug, Hinterhaltregeln. Kein kostenloser Angriff, keine automatische Bewegung, die der Spieler nicht erklärt hat, kein neues Kampfsystem. Die kleinste gemeinsame Korrektur ist: richtige Meldung (T1), erklärte Annäherung ausführen statt verwerfen (N5), Annäherung vor Kampfbeginn als Engine-Schritt im Freitext und im HUD (N5), Drift begrenzen (T2).

**Testmethodik** (Details 9.4): gleiche reproduzierbare Startzustände (aus Originalen gefaltet oder als Fixture), Klassen Warrior/Rogue/Mage, Abstände ENGAGED/SHORT/MEDIUM/LONG, Ziel aufmerksam/unaufmerksam, Kampf noch nicht/bereits begonnen; Wege Freitext, echter HUD-Klick, gemischt. Getrennte Züge (erst nähern, dann angreifen) sind ein anderes Ergebnis als eine Ein-Zug-Handlung und werden getrennt gezählt. Textliche Nachbildung nativer Befehle gilt nicht als HUD-Test.

### 3.2 Jagd: Kreaturenfamilien

**Was schon existiert** (kostenlose Probe `species_family.mjs`):

| Paar | gleiches Kopfnomen | `kind_words.same` | gleicher Körperbau | `namesKind` | gewünschte Familie |
|---|---|---|---|---|---|
| Wolf / Grey Wolf | ja | – | wolf | ja | ja |
| Grey Wolf / Grey She-Wolf | ja (wolf) | – | wolf | ja | ja |
| Wolf / Alpha Wolf | ja | – | wolf | ja | ja (Rang separat) |
| Wolf / Dire Wolf | ja | – | wolf | ja | **bewusst entscheiden** |
| Wolf / Wild Dog | nein (dog) | – | wolf | nein | nein |
| Wolf / Werewolf | nein | – | kein Anker | nein | nein |
| Adder / Large Adder / Scarred Adder | ja | snake=serpent=viper=adder | serpent | ja | ja |
| Serpent / Reed Serpent | ja | ja | serpent | ja | ja |
| Serpent / Water Snake | über `same` | ja | serpent | ja | vertretbar |
| Snake / Eel | nein | – | serpent / aquatic | nein | nein |
| Stag / Young Stag | ja | – | deer | ja | Familie ja; Lebensstufe → N2 |
| Stag / Red Deer | nein | – | deer | nein | nach Aushang |
| Feral Dog / Feral Hound | über `same` | dog=hound | wolf | ja | ja |

- **A0** ordnete ein Tier über `populationAt` seiner Population zu: Kopfnomen nach Entfernen von Individual- und Jungtierwörtern, über `kind_words.same` vereinheitlicht, **und** gleicher Körperbau, entlang der Ortskette. Gezählt wurde über diese Zugehörigkeit.
- **K14** zählt über `sameSpecies` (alle Wörter gleich). `populationFor` ordnet nur allgemeinere Namen zu.
- **Gleicher Körperbau allein** reicht nicht: Wolf, Wildhund und Feral Dog teilen den Anker `wolf`.

**Varianten** (aus GPT A–D und eigenen):
- **A · Kanonische Art + freie Beschreibung.** Der Extraktor soll bei einem Mitglied den Populationsnamen verwenden. Widerspricht dem Extraktorvertrag (kreative Namen) und macht die Zählung wieder modellabhängig.
- **B · Familie als gespeicherte Populationszugehörigkeit aus vorhandenen Mitteln.** Beim Anlegen oder Übernehmen eines Tiers (`takeOver`, `creatureEvents`) bestimmt die Engine einmal: Gibt es im Gebiet genau eine Population, deren Kopfnomen (über `kind_words.same`) und Körperbau zum Tier passen, wird es Mitglied. Der erzählte Name bleibt Anzeige; Stufe, Rang und Stärke bleiben individuell. `huntCredit` fragt die gespeicherte Zugehörigkeit statt des Namens. Neues Pflegeobjekt ist nur `kind_words` (Inhalt, keine Taxonomie).
- **C · Körperbau + Gebiet.** Am einfachsten, aber Wolf zählt dann für Wildhund-Aufträge. Nicht empfohlen.
- **D · Nur Suchwurf-Funde zählen.** Beschneidet erzählte Jagd. Nicht empfohlen.
- **E · Zählung über `namesKind` beim Kill ohne gespeicherte Zugehörigkeit.** Wie B, aber jedes Mal neu am Namen geraten. Schlechter nachvollziehbar und anfälliger für Namensänderungen im Verlauf; nur als Rückfall.

**Weitere Klärungen:**
- **Individuelle Identität:** Zugehörigkeit verschmilzt keine Entitäten und ändert keine Werte. Die vernarbte Natter bleibt `mon.x` mit eigener Stufe und eigenem Profil.
- **Ränge und Varianten:** Alpha, Large, Scarred dürfen über bestehende Felder stärker sein (`individual_rank`, `stronger`, Stufe). Ob ein stärkeres Mitglied außerhalb des Stufenfensters zählt, ist N3.
- **Lebensstufen:** Jungtierwörter im Namen (yearling, cub, young) setzen die Lebensstufe auf jung, wenn der Extraktor nichts anderes belegt (T10). Ob Jungtiere zählen, ist N2.
- **Beute und XP:** unverändert vom Kampf und vom Profil, nicht von der Familie.
- **Vertragsbedingungen und echte Tötung:** unverändert. Nur Engine-Kampfende nach Annahme mit eigener Beteiligung; je Entität einmal; Leichenfund, Fremdtötung, erzählter Tod und Duplikate zählen nicht.
- **Doppelte Gutschrift:** Ein Tier zählt je Vertrag höchstens einmal; mehrere gleichzeitige Verträge derselben Familie im selben Gebiet verhindert bereits die Annahmeprüfung (doppelte Jagden).
- **Gleicher Körperbau begründet keine Questfamilie** (Wolf/Wildhund, beide Anker `wolf`). Umgekehrt genügt ein gleiches Kopfnomen nur zusammen mit gleichem Körperbau. „Wolf spider“ ist ohnehin keine Wolfsfamilie (Kopfnomen spider, Anker arthropod).
- **KR2-12 neu bewertet:** Die Idee trägt, wenn Population (Vertrag), Art des Einzeltiers (Anzeige) und Kampfprofil (Werte) getrennt bleiben. KR2-12v1 überschrieb die Art des Tiers mit der Populationsart; Variante B speichert stattdessen die Zugehörigkeit und lässt die Art stehen.
- **Run21 i62/i74:** Die angepasste Zusicherung „of no population“ wird nicht gestrichen, sondern auf die gewählte Regel umgeschrieben (bei B: „gray wolf“ ist Mitglied der Population „wolf“ und zählt; ein Tier mit anderem Kopfnomen oder Anker nicht). Unverzichtbar bleiben die Zusicherungen zu Engine-Kampfende, Annahme und Einmaligkeit.
- **Videospielübliche Lösung:** Jagdaufträge in Rollenspielen zählen meist eine Gegnerfamilie in einem Gebiet; Eliten und Varianten zählen mit, besondere Ziele haben einen eigenen Marker. Variante B entspricht dem.

### 3.3 Jagdgebiete und weitere Vertragsbedingungen

**Ursachen der drei Gebietsfälle:**
- Das Brett legt für einen unbekannten Ortsnamen ohne Elternsiedlung eine eigene Landschaft unter dem **Reich** an (`huntGround`, `src/v4/guild.js:1017–1047`): „the reed banks of Reedlow Ford“ wurde `realm.duskreach.…`, obwohl die Furt laut Schreiber einen halben Tag von Ashbridge liegt.
- Der Planer plant den Weg dorthin als `go {new: "Reedlow Ford on the mill stream"}` (M-51-T1 #7). Von einer Siedlung aus wird das ein Fund „hier in Ashbridge“; die Tiere dort haben das Habitat `loc.ashbridge.umland`.
- K13-W: Die Luchspopulation hängt am Wegrand vor Alderwatch, der Luchs jagt auf Wilkins' Hof. Beide Orte liegen im Alderwatch-Umland.

**Varianten** (N4):
- **A · Exaktes Gebiet beibehalten, nur Identität und Anzeige reparieren.** Das Brett legt Jagdorte immer im Umland der Aushangsiedlung an (Elternort sonst die eigene Siedlung), der Jagdort ist im Planerkatalog ein bekanntes Ziel, das Questfenster zeigt ihn. Gezählt wird im Jagdgebiet einschließlich seiner Unterorte.
- **B · Zwei Vertragsarten.** *Säuberung* (allgemein): zählt die Familie im ganzen Umland der Aushangsiedlung bzw. im genannten Wildgebiet. *Besonderer Auftrag*: ein benanntes Einzeltier, ein Bau, ein Hof mit seiner Bedrohung, ein Dungeonabschnitt; zählt nur das bezeichnete Ziel bzw. der Ort. Das Brett kennzeichnet die Art sichtbar. Enthält A als Grundlage.
- **C · Nur Familie, kein Gebiet** für Säuberungen. Am lockersten; macht Aufträge austauschbar und erlaubt, eine Tötung irgendwo im Reich anzurechnen. Nicht empfohlen.

**Sichtbarkeit und Erklärung (alle Varianten, T7):** Im Vertragsfenster stehen Familie, Gebiet, Lebensstufe, Stufenfenster und je Tötung „gezählt“ oder „nicht gezählt: Grund“. Der Erzähler erhält denselben Satz als bindende Tatsache.

### 3.4 Besitz

**Ursache:** `use` gilt nur für Gehaltenes (`content/commands.json`), die Planerprüfung verwirft `use` eines nicht gehaltenen Dings (`src/v4/planner.js:926`). Für „an Ort und Stelle benutzen“ fehlt ein Weg; das Modell wählt `take` + `use`.

**Varianten** (N6):
- **A · Gebrauch an Ort und Stelle.** `use` darf ein anwesendes, nicht gehaltenes Ding nennen; die Engine bucht nur eine etwaige Wirkung, nie einen Besitzwechsel. Planerregel: „Was er nur anfasst, benutzt, kurz hält, schleift oder woraus er trinkt, ohne es mitzunehmen, ist `use` an Ort und Stelle oder kein Befehl.“ `take` bleibt für Mitnehmen.
- **B · Nur Planervertrag klarstellen**, Engine unverändert. Kleiner, aber die Prüfregel zwingt das Modell weiterhin zu `take`, sobald es `use` schreibt.
- **C · Nachprüfung jeder `take`-Buchung gegen Nehmeverben im Zitat.** Eine Verbliste; GPT und Auftrag raten ab.

**Gegenfälle, die unverändert bleiben müssen:** Kauf, Geschenk, Beute nehmen, Herstellung, Übergabe, reservierte Questobjekte, „ich nehme das Seil mit“. HUD und Freitext laufen über denselben `use`-Befehl; der HUD bietet heute nur gehaltene Dinge an, das bleibt so.

**Verbrauch** (K13-R #49 Scherbe): `use` eines Werkzeugs verbraucht nichts; verbraucht wird nur, was sein Profil als Verbrauchsgut ausweist. Das ist eine technische Klarstellung (T8).

### 3.5 Reise im Vergleich zur früheren Architektur

**Was sich vergleichen lässt.** Die früheren Studien nutzen andere Raster: ABC2 „konsistente Bewegungen“ (A2 streng 74 %, C-offen2 80 %, C-modified 79 %), der .287-A/B-Vergleich „volle Anschlüsse“ bei Bewegungseingaben (A0 76/136, B0 88/147). Der Naturtest bewertet Eingaben nach sofortigem Erfolg. Eine grobe eigene Auszählung der Phase-2-Familie (Bewegungseingaben mit `go`/`journey.continue` im Plan, ohne Reiseursache in der Bewertung): **bekannte Ziele 120/129 (93 %)**, **neue Ziele und Szenenwege 137/157 (87 %)**. Reisefehler ohne geplanten Weg (`travel_not_taken_over` mit leerem Plan) fehlen darin. **Kein gleiches Raster, kein Gesamturteil.**

**Teilurteile:**

| Bereich | Früher | Jetzt (K14-Familie) | Urteil |
|---|---|---|---|
| Bekannte Ziele | A2 streng mit Endprüfungen; .287 schon offener | Standardankunft, Routenzeit, PULSE | **besser oder gleich**; keine Sperrketten aus Endprüfungen mehr |
| Unbekannte Ziele / Suche | C-offen: Extraktor-Ankunft übernommen | weiterhin Extraktor-abhängig („where the story shows him get there“); bei fehlender Zeile Stillstand | **nicht besser**; dieselbe Abhängigkeit, jetzt mit Zeitablehnung (`time_authority`) |
| Lokale Bewegung | Mikrogeografie, Standpunkte | Szenenbewegung, keine Ortsanlage | **besser** (weniger Dubletten) |
| Gebietswechsel | – | `arrivalFloor` bucht 15 statt 60 Minuten zwischen Gebieten | **Fehler** (T4) |
| PULSE-Unterbrechung | regelgerecht | regelgerecht; Halt-Minuten teils 0 | **gleich**, kleiner Fehler (T5) |
| Gekoppelte Reise | – | Annahme → Weg korrekt gekoppelt | **besser** |
| Wiederbesuche | R2 griff nie | Ortsidentität meist stabil; Gefahr doppelter Anlage über `go {new}` | **gleich** |
| Anwesenheit nach Ankunft | Klasse 8 häufigste Fehlerklasse (70 in 959 Zügen) | KR2-04 wirkt; NPC-Wiederverwendung 91,5 % | **besser**, anderes Maß |
| Zeitbuchung | erzählte Zeit | flach 15/60 | **gemischt**: deterministisch, aber „halber Tag“ = 60 oder 15 Minuten |
| Folgeaktionen nach Ankunft | – | nach Stillstand oft falscher Ort für Lager, Suche, Handel | **Fehler** wie oben |

**Blockaden:** entfernt sind die Endprüfungs-Sperrketten; verschoben ist die Abhängigkeit vom Extraktor auf unbekannte Ziele; neu sind Zeitablehnung bei ungebuchten Wegen, Gebiets-Pauschale und der Siedlungsrahmen für Wege ins Umland (`go {new}` = Fund „hier in <Stadt>“).

**Antwort auf USER-NAT-04:** Für bekannte Ziele ja, spürbar. Für Suche und neue Ziele nein: Das ist dieselbe Schwäche wie in der offenen Narrator-Variante, nur an anderer Stelle sichtbar. Eine neue bezahlte Reisestudie ist dafür nicht nötig; die Korrektur (N7) lässt sich an den Originalen kostenlos prüfen.

### 3.6 Weitere Bereiche (nur belegte)

- **Restliche Wirtschaftsfehler:** K14-R #16/#17 (vom Erzähler vereinbarter Verkauf als `sale_evidence` verworfen, Münze ohne Betrag), #67/#68 (Preise aus der Erzählung nicht als Angebot erfasst, „no hand-over“ bei „I count out twelve gold and pay“), M-59 #71/#81 (Lohn nicht gebucht bzw. Richtung vertauscht). Alle im Finanzleser oder in der Angebotserfassung. → N9.
- **NPC-/Ortsduplikate:** Personen in mehreren Läufen, Kreaturen (K14-R Wölfin), Questorte (M-42 Torfhöhlen). Kreaturenduplikate sind wegen der Jagd spielrelevant → T9; Personen beobachten.
- **Fehlende Weltübernahmen:** Reise (N7), bezahlte Überfahrt (T6), vom Erzähler vereinbarter Verkauf (N9).
- **Unnötige Planer-Reparaturen:** `sprint:false` (T3); einmal endete eine Reparatur am Budgetwächter (K13-W #78).
- **Kontextwachstum:** laut Abschlussbericht und GPT Erzählerkontext 11,6k → 13,4k Tokens, Planner stabil bei ~14,8k (K14-R). Kein Handlungsbedarf außer Beobachtung.
- **Testbudget und Transport:** 214 abgewiesene Anfragen (429/503), drei Transportabbrüche, ein Laborneustart. Kein Produktfehler; Wächterregeln wie von GPT beschrieben beibehalten.
- **Schutz der Runner-Importquelle:** Der Sandbox-Vorfall zeigt, dass ein Host-Smoke die gemeinsame Importquelle während laufender Live-Läufe verändern konnte. → Testinfrastruktur (9.3, AP-6): Live-Läufe importieren aus einer eigenen, schreibgeschützten Kopie mit Prüfsumme; Smokes nutzen eine getrennte Sandbox.

---

## 4. Konsolidierte Befunde

| FP | Befund | Quellen | Kategorie |
|---|---|---|---|
| FP-01 | Jagdzählung über Namensgleichheit statt Zugehörigkeit | CLAUDE-NAT-01, GPT-NAT-02, USER-NAT-02 | 1 (Rückkehr zur Zugehörigkeit) + 2 (Familienumfang N1) |
| FP-02 | Jagdgebiet/Ortsidentität | CLAUDE-NAT-02, GPT-NAT-03 | 1 (Identität, Katalog) + 2 (Gebietsregel N4) |
| FP-03 | Lebensstufe/Stufenfenster unsichtbar und modellabhängig | CLAUDE-NAT-03, GPT-NAT-02 | 1 (Anzeige, Jungtierwörter) + 2 (N2, N3) |
| FP-04 | Kampfbeginn aus MEDIUM: Meldung, Alles-oder-nichts, keine Annäherung vor Kampfbeginn | CLAUDE-NAT-04, GPT-NAT-01, USER-NAT-01 | 1 (Meldung) + 2 (N5) |
| FP-05 | Positionsdrift durch Extraktor | CLAUDE-NAT-05, GPT-NAT-01 | 1 |
| FP-06 | Planer verliert Annäherungen, liest „charge/lunge“ als Fähigkeit, Rückfragen blockieren | CLAUDE-NAT-06 | 1 |
| FP-07 | Neue Ziele/Suche ohne Ankunft, Uhr steht | CLAUDE-NAT-07, GPT-NAT-05 | 2 (N7) |
| FP-08 | `arrivalFloor` zwischen Gebieten | GPT-NAT-05 (statisch), Claude (Probe) | 1 |
| FP-09 | Flache Reisezeit gegen erzählte Entfernung | CLAUDE-NAT-08 | 2 (N8) |
| FP-10 | Halt mit 0 Minuten, bezahlte Überfahrt ohne Weg | CLAUDE-NAT-08 | 1 |
| FP-11 | Besitz beim bloßen Umgang mit fremden Dingen | CLAUDE-NAT-09, GPT-NAT-04, USER-NAT-03 | 2 (N6) |
| FP-12 | Erfundene Ablehnungsgründe | CLAUDE-NAT-10 | 1 |
| FP-13 | Finanzleser wächst mit jeder Formulierung | Review §7.1, Abschnitt 3.6 | 2 (N9) |
| FP-14 | Messmethodik (Mischquote, Bewerterfehler, kein HUD, Freitext-Ursachen) | Review §3, GPT-NAT-06, USER-NAT-01 | 3 (N10) |
| FP-15 | Kleinere Fehler: `sprint:false`, Duplikate, Verbrauch beim Werkzeug | CLAUDE-NAT-11 | 1 bzw. 4 |
| FP-16 | PULSE-Gegnerstärke (Tod in einer Nachricht K14-M #30), Erzähler-Erfindungen, Personenduplikate, Dungeonrichtung, Weitergabe nach Aufnahme im selben Zug | Änderungsindex (zurückgestellt) | 4 |

Kategorien: **1** klarer technischer Fehler unter gültiger Regel · **2** Regel, deren Vereinfachung sinnvoll sein kann · **3** Testmethodik · **4** zurückstellen/beobachten.

---

## 5. Leitplanken der Zielarchitektur (§9.2 des Auftrags)

**Vereinbar mit P/D/V/S.** Die Empfehlungen ändern die Hoheitstrennung nicht. Sie schließen die Übergänge, an denen eine P-Prüfung bisher einen ungeprüften V-Wert las:

| Übergang | heute | Ziel |
|---|---|---|
| Jagd: Tier → Vertrag | P liest V-Namen | Engine normalisiert einmal beim Anlegen zur Zugehörigkeit (P), Name bleibt V |
| Kampf: Abstand → Reichweite | P liest V-Band | Annäherung ist ein Engine-Schritt; Bänder positionierter Gegner ändert V nur mit belegter Bewegung |
| Reise: neues Ziel → Ort und Zeit | P wartet auf V-Ortszeile | Engine bucht Standardankunft und Zeit; V meldet nur den Halt |
| Besitz: Gebrauch → Gewahrsam | `use` erzwingt `take` | `use` ändert nie Gewahrsam |
| Ablehnung → Spieler/Erzähler | nur Zählstand | Grundcode und Spielersatz als P-Tatsache |

**Ausdrückliche Änderungen früherer Festlegungen**, nur wenn so gewählt:

| Entscheidung | betrifft | Art der Änderung |
|---|---|---|
| N1 B oder C | §13.4.5 „Art: gleiche Art (`sameSpecies`)“; ENT-414 „Questart erhalten“ | **ändert §13.4.5**; ENT-414 bleibt im Wortlaut erhalten, wenn „Questart“ als Familie verstanden wird. Das ist eine Auslegung und soll ausdrücklich bestätigt werden. |
| N2 B | ENT-414 „Lebensphase erhalten“ | **ändert ENT-414** für Säuberungen |
| N3 B oder C | ENT-414 „Stufenfenster erhalten“ | **ändert ENT-414** teilweise |
| N4 B oder C | §13.4.5 „Gebiet: `habitat` = Jagdgebiet“ | **ändert §13.4.5** für Säuberungen |
| N7 A | ENT-412 „Standardankunft“ | **erweitert** ENT-412 auf neue Ziele, keine Änderung |
| N8 B oder C | §13.4.4 flache Reisezeit (ENT-411) | **ändert §13.4.4** |
| N5, N6, N9, N10 | keine Registerentscheidung | neue Regeln innerhalb von §13 |

Die vorläufige Auswahl und die Abweichungen gegenüber den ursprünglichen Empfehlungen sind in §12 dokumentiert. **Nach der endgültigen Bestätigung (10.12.2026) im Register:** N1 B/N2 A ändern §13.4.5 „gleiche Art“ (ENT-418), N3 B öffnet das Stufenfenster von ENT-414 nach oben (ENT-419), N4 B ändert §13.4.5 „Gebiet“ (ENT-420), N7 A erweitert ENT-412 (ENT-423), N8 A bestätigt §13.4.4 unverändert (ENT-424); N5, N6, N9, N10 als neue Regeln innerhalb §13 (ENT-421, 422, 425, 426); Freigabe der Runde ENT-427.

---

## 6. Kategorie 1: Korrekturen ohne Entscheidungsbedarf

Ursprüngliche Claude-Einordnung: Diese Fehler verletzen die geltenden Regeln oder deren erkennbare Absicht. GPT hat T2, T3, T5 und T10 sowie die Abhängigkeiten präzisiert (siehe §12). Auch die technischen Korrekturen dürfen erst nach Freigabe einer Produktrunde umgesetzt werden. *(Freigabe am 10.12.2026 erteilt; T1–T9 beauftragt, T10 entfällt, siehe §12.3.)*

| T | Korrektur | Ort | Beleg / Rot-Grün |
|---|---|---|---|
| T1 | Reichweitenmeldung: Abstand **vor** der Annäherung, erklärte Annäherung nennen, nächsten legalen Schritt nennen | `src/combat.js:540–565`, `orderedPhase` | G3–G6: Meldung „is at MEDIUM; your approach reaches SHORT …“ |
| T2 | Positionsdrift: Band eines bereits positionierten feindlichen Tiers übernimmt die Engine aus dem Extraktor nur mit belegter Bewegung (Zitat) | `src/state.js` `scene.position`, Extraktor-Übernahme | K14-R #28/#48 |
| T3 | Planer: erklärte Annäherung nie verlieren; „charge/rush/lunge/close in/burst“ ist Annäherung, außer eine bekannte Fähigkeit heißt so; `sprint:false` = `null`; Weg/Warten vor einem Angriff ausführen statt „one kind of action per message“ | `src/v4/planner.js:985–1027`, `:1104`, Schema | K14-R #32/#40/#48/#51/#57, K13-W #76/#78, W-49 #21/#34 |
| T4 | `arrivalFloor`: lokal nur bei **gleichem** Gebiet oder Dungeon | `src/v4/arrival.js:44` | `arrival_floor.mjs` |
| T5 | PULSE-Halt: Minuten aus dem Anteil der Route, nicht aus der Extraktorzeile; Halt im Gebiet, nicht am Reich | `src/v4/world.js` Halt-Übernahme | K14-M #29, R-53-T1 #79 |
| T6 | Bezahlte Überfahrt/Fahrt = `pay` + `go` mit `needs` | Planervertrag | M-51-T1 #19/#59 |
| T7 | Begründete Ablehnungen: Jagd-Abgabe nennt je Tötung den Grund; Erzähler erhält ihn als Tatsache; Vertragsfenster zeigt ihn; Tiere tragen im HUD „zählt für …“ | `src/v4/guild.js` `huntCredit`/`defeatTally`, `context.js`, HUD | W-57-T1 #31/#37, K14-R #63, M-51-T1 #45, X-D #21 |
| T8 | `use` eines Werkzeugs verbraucht nichts (Verbrauch nur nach Profil) | `use`-Handler | K13-R #49 |
| T9 | Kreaturenduplikat: Ein Tier, das die Szene im selben Gebiet verlassen hat, wird dem Extraktor weiter als bekannt angeboten | Extraktorkatalog | K14-R #47 |
| T10 | **Entfällt (Nutzerentscheidung 10.12.2026):** Die Lebensphasenangabe des Extractors gilt, ohne Angabe adult; keine Jungtiererkennung über Namen. *Ursprünglicher Vorschlag:* Jungtierwörter im Artnamen setzen die Lebensstufe, wenn der Extraktor nichts anderes belegt; „young“ in `kind_words.young` aufnehmen | `population.js` `takeOver`, `content/monsters.json` | R-46 („young stag“, `life_stage: adult`) |

Dazu gehört die **Rückkehr zur Zugehörigkeit statt Namensgleichheit** als Mechanismus (gespeicherte Populationszugehörigkeit beim Anlegen). Wie weit die Familie reicht, entscheidet N1; dass eine Zugehörigkeit gespeichert und gezählt wird, stellt nur den A0-Zustand wieder her. Ebenso gehört der **Jagdort als bekanntes Ziel im Planerkatalog** in jede Variante von N4.

---

## 7. Entscheidungen (Kategorie 2 und 3)

### N1 · Was zählt als „dieselbe Art“ in einem Jagdauftrag? — entschieden: B

- **Situation:** Der Aushang sucht „adder“, der Erzähler beschreibt „a large adder“. Heute zählt die Tötung nicht.
- **Spielbeispiel:** „Ich erschlage die große Natter am Wegrand.“ — „Gezählt: 1 von 1.“
- **Optionen:**
  - **A · Kanonischer Name:** Der Extraktor muss Mitglieder mit dem Populationsnamen melden; Beschreibungen bleiben frei.
  - **B · Familie über vorhandene Zuordnung:** gleiches Kopfnomen (inkl. `kind_words.same`: snake = serpent = viper = adder; dog = hound) **und** gleicher Körperbau, genau eine passende Population im Gebiet; einmal beim Anlegen gespeichert.
  - **C · Körperbau + Gebiet.**
- **Vor-/Nachteile:** A hält die Engine streng, verlagert die Last aber auf das Modell und widerspricht dem kreativen Extraktorvertrag. B ist deterministisch, nutzt A0-Logik und bestehende Inhalte; Grenzfälle wie „dire wolf“ entscheidet die Pflegeliste. C ist am einfachsten, verwechselt aber Wolf und Wildhund.
- **Spielerlebnis:** A: weiter unvorhersehbar. B: intuitiv („Natter ist Natter“). C: gelegentlich überraschend großzügig.
- **Technischer Aufwand:** A klein (Vertrag), B klein (`populationFor`/`takeOver`, `huntCredit`, Test Run21), C klein.
- **Modellzuverlässigkeit:** A abhängig; B und C unabhängig.
- **Risiken:** B: falsche Familie bei gleichem Kopfnomen und Anker (selten; Pflegeliste). C: falsche Gutschriften.
- **Umsetzung/Test:** B: Originale W-57-T1, X-D-31103, K14-R, K14-M, R-46 rot → grün; Gegenfälle Wolf/Wildhund, Wolf/Werwolf, Schlange/Aal, Leiche, Fremdtötung.
- **Empfehlung: B.** Sie setzt die Kanonformel „tatsächliche Populationszugehörigkeit“ wörtlich um, entspricht dem Nutzerwunsch und GPT-Variante B, und braucht nichts Neues. **Ändert §13.4.5.** „Dire Wolf“ zählt bei B als Wolf, solange die Pflegeliste nichts anderes sagt; wer das nicht will, ergänzt eine Ausnahme.

### N2 · Zählen Jungtiere in allgemeinen Säuberungsaufträgen? — entschieden: A

- **Situation:** Der Schilfrand ist voller Jährlinge; der Auftrag zählt nur adulte Tiere (ENT-414).
- **Spielbeispiel:** „Ich töte die junge Schlange.“ — heute: zählt nicht; der Erzähler schickt ihn trotzdem zu den Jährlingen.
- **Optionen:**
  - **A · Wie ENT-414:** nur die im Vertrag genannte Lebensstufe (Standard adult); Jungtiere sichtbar als „jung – zählt nicht“.
  - **B · Säuberungen zählen jede Lebensstufe**; nur besondere Aufträge verlangen eine Lebensstufe.
  - **C · Jungtiere zählen anteilig** (z. B. zwei für eins).
- **Vor-/Nachteile:** A bleibt bei der jüngsten Nutzerentscheidung und schützt die Auftragsökonomie; mit Anzeige und Erzählerhinweis ist sie verständlich. B ist großzügiger und einfacher, macht Aufträge aber billiger. C ist eine neue Rechenregel.
- **Spielerlebnis:** A klar, wenn sichtbar; B reibungslos; C erklärungsbedürftig.
- **Aufwand:** A: nur Anzeige (T7, T10). B: klein. C: mittel.
- **Risiken:** A: Frust ohne Anzeige; B: Farmen von Jungtieren.
- **Empfehlung: A** mit T7/T10. Der Hauptfehler war der Name, nicht die Lebensstufe. Wenn die Anzeige nach einem Testlauf nicht reicht, ist B ein kleiner späterer Schritt. **A ändert nichts.**

### N3 · Zählen Mitglieder außerhalb des Stufenfensters? — entschieden: B

- **Situation:** Der Auftrag verlangt Stufe 1; der Erzähler bringt eine Natter der Stufe 3 („vernarbt, größer“).
- **Spielbeispiel:** „Ich erlege sogar die große Natter.“ — heute: zählt nicht.
- **Optionen:**
  - **A · Fenster wie heute.** Bei N1 B erhalten erzählte Mitglieder ihre Stufe aus dem Populationsfenster; Abweichungen entstehen nur bei ausdrücklich stärkeren Tieren.
  - **B · Stärkere zählen, schwächere nicht.** Mitglieder über dem Fenster zählen; darunter nicht.
  - **C · Kein Fenster für Säuberungen.**
- **Vor-/Nachteile:** A bleibt bei ENT-414, kann aber genau den vom Nutzer genannten Fall (Large Adder mit anderen Werten) bestrafen. B ist intuitiv („schwerer ist erst recht erledigt“) und verhindert Missbrauch nach unten. C erlaubt, einen F-Auftrag mit beliebigen Tieren zu erledigen.
- **Spielerlebnis:** B am natürlichsten.
- **Aufwand:** klein (eine Bedingung in `huntCredit`).
- **Risiken:** B: ein höherrangiges Tier für einen niedrigen Auftrag; das ist eher Risiko für den Spieler als Gewinn.
- **Empfehlung: B.** **Ändert ENT-414 (Stufenfenster) teilweise.** Wird N1 nicht B oder C gewählt, ist N3 weitgehend gegenstandslos.

### N4 · Wo muss ein Jagdtier erlegt werden? — entschieden: B

- **Situation:** Der Aushang nennt „die Schilfbänke an der Reedlow-Furt“; die Furt liegt im Umland von Ashbridge, das Brett legte ein eigenes Gebiet unter dem Reich an.
- **Spielbeispiel:** „Ich töte die Schlange an der Furt.“ — heute: „nicht im Jagdgebiet“, ohne dass der Spieler den Unterschied sehen kann.
- **Optionen:**
  - **A · Exaktes Gebiet, aber reparierte Identität:** Jagdorte immer im Umland der Aushangsiedlung, Jagdort im Planerkatalog, Zählung im Gebiet samt Unterorten, Anzeige.
  - **B · Zwei Vertragsarten:** Säuberung zählt im ganzen Umland (bzw. Wildgebiet); besondere Aufträge (Einzeltier, Bau, Hof, Dungeonabschnitt) zählen nur das bezeichnete Ziel. Enthält A.
  - **C · Nur Familie, kein Gebiet** für Säuberungen.
- **Vor-/Nachteile:** A ist die kleinste Regeländerung und behebt zwei der drei Originale (M-51-T1, M-59); K13-W (Luchs auf dem Hof) bliebe abgelehnt. B behebt alle drei, ist verständlich und entspricht gängigen Spielen; braucht eine sichtbare Kennzeichnung am Brett. C macht Aufträge beliebig.
- **Spielerlebnis:** B am klarsten („Säuberung im Umland von Alderwatch“ vs. „der Luchs von Wilkins' Hof“).
- **Aufwand:** A klein bis mittel (Brett, Katalog). B mittel (zusätzlich Vertragsart am Brett und in `huntCredit`). C klein.
- **Risiken:** B: Fundwahrscheinlichkeit und Auszahlung bleiben unverändert, also kein Balancerisiko; Mehrfachanrechnung bleibt durch die Annahmeprüfung ausgeschlossen.
- **Empfehlung: B.** **Ändert §13.4.5 (Gebiet) für Säuberungen.** Hängt mit N1 zusammen, schließt sich mit keiner Option aus.

### N5 · Was passiert, wenn eine Annäherung zulässig ist, der Angriff aber noch nicht? — entschieden: B

- **Situation:** Die Wölfin steht auf MEDIUM; der Rogue erklärt „ich stürme heran und steche zu“.
- **Spielbeispiel:** heute: „Grey She-Wolf A is at SHORT; … no declared movement …“, nichts geschieht, vierzehn Versuche.
- **Optionen:**
  - **A · Nichts buchen wie heute**, aber richtige Meldung (T1) und eine Annäherung vor Kampfbeginn als eigene Engine-Aktion im Freitext und HUD.
  - **B · Annäherung ausführen, Angriff zurückweisen:** vor Kampfbeginn als Szenenbewegung um ein Band (kein Kampfstart, keine Gegnerreaktion außer Wahrnehmung), im Kampf als Bewegung des eigenen Zugs; Meldung: „Du bist jetzt auf SHORT; Piercing Thrust braucht ENGAGED.“ Annäherung vor Kampfbeginn auch im HUD.
  - **C · Annäherung als erster Kampfzug:** Der Kampf beginnt mit seiner Annäherung; die Gegner handeln.
- **Vor-/Nachteile:** A ist am vorsichtigsten, zwingt aber zu zwei Nachrichten und lässt die Freitext-Lücke offen, wenn der Spieler beides in einem Satz sagt. B setzt das KR2-03-Prinzip um (zulässige Teile ausführen), braucht keinen neuen Kampfregelteil und ist für Nahkämpfer intuitiv. C ist „realistischer“, gibt dem Gegner aber einen Zug, den der Spieler nicht gewählt hat (ungewählter Kampfbeginn).
- **Spielerlebnis:** B am flüssigsten. C bestraft. A umständlich.
- **Aufwand:** A klein bis mittel (HUD-Aktion, Engine-Schritt). B mittel (Teilausführung in `orderedPhase`/Planerpfad). C mittel.
- **Modellzuverlässigkeit:** B profitiert von T3 (Annäherung nicht verlieren).
- **Risiken:** B: Wahrnehmung beim Annähern (ein aufmerksames Tier wird nicht automatisch angreifen; ob es flieht oder angreift, entscheidet wie bisher sein eigener Zug, sobald ein Kampf beginnt).
- **Empfehlung: B.** Keine Registerentscheidung betroffen; Kanon #24 („unzulässiger Angriff kostet nichts“) bleibt.

### N6 · Wie wird der bloße Umgang mit fremden Dingen gebucht? — entschieden: A

- **Situation:** „Ich berühre den Messstein“, „ich trinke das heiße Wasser“, „ich ziehe die tote Schlange zur Kiesbank“.
- **Spielbeispiel:** heute: Messstein, Krug, Seil oder eine zweite „tote Schlange“ landen bis zum Laufende im Gepäck.
- **Optionen:**
  - **A · Gebrauch an Ort und Stelle:** `use` eines anwesenden Dings ohne Besitzwechsel; Planerregel und Prüfung angepasst.
  - **B · Nur Planervertrag klarstellen.**
  - **C · Nachprüfung von `take` gegen Nehmeverben.**
- **Vor-/Nachteile:** A behebt die Ursache, ohne neue Besitzsimulation; legitime Erwerbsformen bleiben unberührt. B ist kleiner, aber die Prüfregel bleibt ein Widerspruch. C ist eine Verbliste mit Nebenwirkungen auf legitime `take`.
- **Spielerlebnis:** A unsichtbar, also richtig.
- **Aufwand:** A klein (Vertrag, `planner.js:926`, `use`-Handler). B sehr klein. C mittel.
- **Risiken:** A: ein Modell schreibt `use` für etwas, das er tatsächlich einsteckt → Gegenfall „ich nehme das Seil mit und …“ im Test.
- **Empfehlung: A.** Keine Registerentscheidung betroffen.

### N7 · Wer bucht die Ankunft an einem noch unbekannten Ziel? — entschieden: A

- **Situation:** „Ich reite mit Selna nach Osten über die Wiesen.“ Heute bucht die Engine nichts und wartet auf eine Ortszeile des Extraktors; bleibt sie aus, steht er stundenlang im Amtszimmer.
- **Optionen:**
  - **A · Standardankunft der Engine:** Beim GO zu einem neuen Ziel legt die Engine den Ort an (im Gebiet des Startorts bzw. des genannten Elternorts; aus einer Siedlung heraus im Umland, nicht „hier in der Stadt“), bucht Ankunft und Zeit; meldet der Bericht einen Halt, endet der Weg dort. KR2-10/14 entfallen.
  - **B · Wie heute plus bessere Extraktorhinweise.**
  - **C · Rückfrage beim Spieler**, wenn keine Ortszeile kommt.
- **Vor-/Nachteile:** A überträgt die bewährte Regel bekannter Ziele (ENT-412) und beseitigt die häufigste Stillstandsquelle der langen Läufe. Risiko: Ortsdubletten, wenn der Spieler einen bekannten Ort neu benennt → der Abgleich mit bekannten Namen bleibt vor der Anlage. B behandelt das Symptom (KR2-14 einmal ausgelöst). C unterbricht den Spielfluss.
- **Spielerlebnis:** A klar besser.
- **Aufwand:** mittel (`commands.js` nearby-Zweig, `world.js` Übernahme, Wegfall der Hinweise).
- **Empfehlung: A.** **Erweitert ENT-412**, ändert es nicht.

### N8 · Wie lange dauert ein Weg? — entschieden: A

- **Situation:** Der Schreiber sagt „ein halber Tag“; gebucht werden 60 oder 15 Minuten.
- **Optionen:**
  - **A · Flach 15/60 behalten** (mit Korrektur T4).
  - **B · Drei Entfernungsklassen aus der Engine-Geografie:** innerhalb einer Siedlung 15, im selben Gebiet 60, in ein anderes Gebiet oder eine andere Siedlung 240 Minuten; bestehende Routenzeiten gehen vor.
  - **C · Wie B, aber eine vom NPC genannte Entfernung legt die Klasse einer neuen Route beim ersten Anlegen fest** (D-Wissen).
- **Vor-/Nachteile:** A ist einfach und betrifft nur 11 bewertete Fälle in 1154 Eingaben, bricht aber Tageszeit und Immersion bei langen Wegen. B ist deterministisch und ohne Modellabhängigkeit. C ist erzählfreundlicher, liest aber eine V-Angabe ein.
- **Spielerlebnis:** B oder C deutlich besser bei Überlandreisen.
- **Aufwand:** B klein (eine Funktion), C klein bis mittel.
- **Empfehlung: B.** **Ändert §13.4.4.** Niedrigere Priorität als N1–N7.

### N9 · Wie geht es mit dem Finanzleser weiter? — entschieden: B

- **Situation:** Sechs der vierzehn KR2-Korrekturen waren neue Sprachregeln für Geld; jeder lange Lauf bringt neue Formulierungen (K14-R #67/#68, M-59 #71).
- **Optionen:**
  - **A · Weiter je Fall korrigieren.**
  - **B · Einfrieren und strukturierte Bestätigung:** Kann der Leser eine Zahlung oder einen Verkauf nicht belegen, entsteht statt einer Ablehnung eine Bestätigungskarte mit Betrag und Gegenüber (wie die bestehende `#pay`-Karte); der Spieler bestätigt mit einem Klick oder „ja“.
  - **C · Beleg lockern:** Betrag und Gegenüber aus dem Planer genügen, wenn die Zahl im Spielertext steht.
- **Vor-/Nachteile:** A führt in Endloszyklen. B hält die Spielerhoheit (keine ungewählte Zahlung), beendet die Phrasenjagd und nutzt einen vorhandenen Mechanismus; kostet in Restfällen einen Klick. C vereinfacht, öffnet aber ungewählte Zahlungen bei Missverständnissen.
- **Empfehlung: B.** Keine Registerentscheidung betroffen; vereinbar mit ENT-413/ENT-417.

### N10 · Wie wird künftig getestet (Freitext und HUD)? — entschieden: B

- **Optionen:**
  - **A · Kostenlos zuerst:** Originalnachstellung aller Blockaden, echte HUD-Browserproben mit Skript-Provider (Matrix Klasse × Abstand × Wahrnehmung × Weg), Replay-Korpus; danach kurze gezielte natürliche Läufe nur mit Freitext.
  - **B · Wie A, zusätzlich natürliche Läufe mit HUD-fähigem Testspieler:** Der Runner zeigt dem Testspieler die verfügbaren HUD-Aktionen und klickt seine Wahl im echten Composer; gemischte Spielweise.
  - **C · Nur natürliche Läufe**, wie bisher.
- **Vor-/Nachteile:** A deckt die bekannten Blockaden vollständig und kostenlos ab; die natürliche Mischung fehlt. B bildet die tatsächliche Spielweise des Nutzers ab, braucht aber eine Runner-Erweiterung (Klickpfad existiert in `action_hud_smoke.mjs`) und Providerbudget. C ist teuer und zeigt immer wieder dieselben Blockaden.
- **Empfehlung: B in zwei Stufen** — A sofort, die HUD-Erweiterung des Runners vor dem nächsten natürlichen Lauf.

---

## 8. Kategorie 4: zurückgestellt oder beobachten

| Punkt | Grund | Beobachtung |
|---|---|---|
| PULSE-Gegnerstärke (Tod in einer Nachricht, K14-M #30; L13-Bogenschütze in Phase 1) | Balance, ausdrücklich ausgeschlossen | In den kurzen Läufen mitzählen |
| Erzähler erfindet Verträge (M-51-T1 #67) | Erzählqualität; Planer-Abbildung war technisch korrekt | beobachten |
| Personenduplikate | V-Pfad, keine kleine Korrektur | beobachten |
| Dungeonrichtung „hinaus“ als nächster Abschnitt | eigene kleine Planerregel, selten | bei Dungeonläufen mitprüfen |
| Weitergabe nach Aufnahme im selben Zug; Startwaffe verschenken | Mechanikerweiterung | zurückstellen |
| Kontextwachstum des Erzählers | kein Fehlerbild | beobachten |
| Personen-/Ortsidentität Brett ↔ Extraktor (M-42 Torfhöhlen) | teilweise durch N4/N7 berührt | nach N4/N7 neu bewerten |

---

## 9. Umsetzung

*Bereinigt durch [§12.6](#126-bereinigter-umsetzungsrahmen-verbindlich): AP-0 ohne T10, AP-4 ohne Entfernungsklassen (N8 A), Abhängigkeiten präzisiert. Die folgenden Tabellen sind die ursprüngliche Planfassung.*

### 9.1 Reihenfolge und Abhängigkeiten

```
AP-6 Testinfrastruktur (Nachstellung, HUD-Matrix)  ──►  alle Pakete
AP-0 Kategorie 1 (T1–T10)          unabhängig von N1–N10
AP-1 Jagd           ◄── N1, N2, N3, N4    (nutzt T7, T9, T10)
AP-2 Kampfeinstieg  ◄── N5               (nutzt T1, T2, T3)
AP-3 Besitz         ◄── N6               (nutzt T8)
AP-4 Reise          ◄── N7, N8           (nutzt T4, T5, T6)
AP-5 Finanz         ◄── N9
```

### 9.2 Arbeitspakete

| AP | Inhalt | Module | wiederverwendet | entfällt | Wirkung auf Verträge, HUD, Ereignisse | Schutztests |
|---|---|---|---|---|---|---|
| AP-6 | Nachstellungsharness aus dem Archiv (falten + Engine-Aufruf, Rot-Grün); HUD-Browsermatrix mit Skript-Provider; schreibgeschützte Importquelle für Live-Läufe | `tools/`, `tests/` | `foldChat`, `validateActionSelection`, `action_hud_smoke.mjs`, `stub_provider.mjs`, Skripte unter `claude_gegenproben/` | – | keine | – |
| AP-0 | T1–T10 | `combat.js`, `planner.js`, `arrival.js`, `world.js`, `guild.js`, `context.js`, `population.js`, `content/monsters.json`, Planerschema | bestehende Meldungs- und Halt-Pfade | – | Planer: Annäherungswörter, `sprint:null`, Überfahrt; Erzähler: Ablehnungsgrund; HUD: Zählmarke; Ereignis: Grundcode an der Ablehnung | illegaler Angriff kostet nichts; keine Bewegung ohne Erklärung; Halt bleibt Halt |
| AP-1 | Zugehörigkeit beim Anlegen (N1), Lebensstufe (N2), Fenster (N3), Vertragsart und Gebiet (N4), Jagdort im Katalog | `population.js` (`populationFor`/`takeOver`), `unlisted.js`, `guild.js` (`huntCredit`, `huntGround`, Brett), Questfenster | A0 `populationAt`, `namesKind`, `kind_words` | Namensvergleich `sameSpecies` in `huntCredit` (bleibt für das Brett) | Extraktor: kein neues Feld; Ereignis: `population` am Tier; Run21-Zusicherung umgeschrieben | nur Engine-Kampfende nach Annahme; einmal je Entität; Leiche/Fremdtötung/erzählter Tod zählen nie; Wolf≠Wildhund≠Werwolf, Schlange≠Aal |
| AP-2 | Teilausführung (N5), Annäherung vor Kampfbeginn in Engine und HUD | `combat.js`, `engine.js`, `action_input.js`, `action_composer.js`, `planner.js` | `orderedPhase`, `approachedBy`, Nebenaktion „Näher“ | – | HUD: „Näher gehen“ vor Kampfbeginn; Ereignis: `scene.position` aus Engine-Schritt | keine kostenlose Attacke; Initiative und Sprintregel unverändert |
| AP-3 | Gebrauch an Ort und Stelle (N6) | `content/commands.json`, `planner.js:926`, `use`-Handler | – | erzwungenes `take` vor `use` | Planervertrag `use` | Kauf, Geschenk, Beute, Herstellung, Übergabe, Questobjekt unverändert |
| AP-4 | Standardankunft neuer Ziele (N7), ~~Entfernungsklassen (N8)~~ entfällt (N8 A) | `commands.js` (nearby), `world.js`, `arrival.js` | Standardankunft bekannter Ziele, Halt | KR2-10/14-Hinweise | Extraktor: nur noch Halt-Meldung relevant | Halt, `no_go`, Zugang, Begleitung, Spielerhoheit unverändert |
| AP-5 | Finanzleser einfrieren, Bestätigungskarte (N9) | `finance_evidence.js`, `commands.js`, HUD | `#pay`-Karte | weitere Phrasenregeln | HUD-Karte | keine ungewählte Zahlung |

**Unabhängig von offenen Entscheidungen:** AP-6 und AP-0 vollständig; in AP-1 die gespeicherte Zugehörigkeit als Mechanismus, die Anzeige und der Jagdort im Katalog.

### 9.3 Testabhängige Rückbauten

- KR2-10/14 erst entfernen, wenn AP-4 an allen Reise-Originalen grün ist.
- Die Run21-Zusicherung erst umschreiben, wenn N1 gewählt ist; bis dahin bleibt sie rot markiert stehen statt gelöscht.
- Testanpassungen der Arch-Pakete künftig kennzeichnen: „gewählte Regel“ oder „nur Format“ (ENT-415).

### 9.4 Ökonomische Teststrategie

1. **Kostenlose Originalnachstellung (Pflicht, zuerst).** Für jede Blockade der Originalzustand gefaltet, Engine-Aufruf mit dem Original-Plan, Erwartung vor und nach der Korrektur:
   - Jagd: W-57-T1 #14/#26/#49/#50, X-D-31103 #9/#13/#20, K14-R #60, K14-M #19/#27, R-46 #53, M-51-T1 #14/#38/#42, M-59 #23/#25/#30, K13-W (Luchs).
   - Kampf: K14-R #29–#58, W-57-T1 #40/#42/#68/#69, W-49 #34/#36, R-46 #68/#69, K13-W #76/#77.
   - Reise: R-53-T1 #43–#68, W-41 #3, W-49 #43, W-57-T1 #9/#17, K14-R #18, K13-R #77, K13-W #13/#66/#69, M-51-T1 #7/#9/#19/#59/#74/#76, K14-M #29.
   - Besitz: W-57-T1 #6/#30, K13-R #28/#49, M-51-T1 #43 und Gegenfälle mit echtem Nehmen.
   - Diese Liste umfasst rund 80 Eingaben, kostenlos und deterministisch.
2. **Kleine Variantenvergleiche** (kostenlos): N1 A/B/C und N4 A/B an denselben Jagd-Originalen; N5 A/B/C an denselben Kampfzuständen.
3. **Echte HUD-Browserproben** (kostenlos, Skript-Provider): Warrior, Rogue, Mage × ENGAGED/SHORT/MEDIUM/LONG × aufmerksam/unaufmerksam × vor/im Kampf × Weg (Freitext, HUD-Klick, gemischt). Rund 50–60 deterministische Fälle. Erwartung je Fall aus der Regel, nicht aus dem Ist-Zustand.
4. **Replay-Korpus und Release-Suite** wie bisher.
5. **Kurze natürliche Läufe** (bezahlt, erst nach 1–4, **nicht freigegeben**): vier Startlagen, die die Korrekturen in wenigen Eingaben erreichen (Jagd mit Namensvarianten; Nahkampfbeginn aus Distanz; Suche und Ankunft im Umland; Alltagsumgang mit fremden Dingen und Handel), je zwei Klassen/Seeds, je etwa 25 Eingaben: rund 200 Eingaben. Bei der gemessenen Rate von etwa 0,00203 USD je Eingabe einschließlich Testspieler sind das **etwa 0,40 USD**; mit Reserve für Wiederholungen und Lastabweisungen **0,5–0,6 USD**.
6. **HUD-gemischte natürliche Läufe** (nach Runner-Erweiterung, N10 B): zwei Läufe à 40 Eingaben, **etwa 0,2 USD**.
7. **Lange Kampagnen** nur, wenn 5 und 6 bestehen und eine Frage offen bleibt, die kurze Läufe nicht beantworten.

**Gesamtschätzung 0,6–0,9 USD**, ausdrücklich nicht freigegeben. Keine automatische Ausweitung über tausend bezahlte Eingaben. Featherless bleibt ausgeschlossen.

**Messgrößen:** je Blockade-Episode „behoben / nicht behoben“; sofortiger Erfolg nur mechanischer Eingaben; Wiederherstellung getrennt nach harmlosen Lücken und strukturellen Blockaden; P-Fehlbuchungen; geschlossene Ursachenliste; Bewerterprüfung gegen den gefalteten Zustand bei Reichweite, Ort und Zählung.

### 9.5 Prioritäten und Endbedingung

**Vor jedem neuen natürlichen Abnahmelauf (blockierend):**
1. AP-6 (Nachstellung, HUD-Matrix) und AP-0 (T1–T10).
2. AP-1 Jagd und AP-2 Kampfeinstieg.
3. AP-4 N7 (neue Ziele) und AP-3 Besitz (Ziel „0 P-Fehlbuchungen“).

**Später:** ~~N8 Reisezeit~~ (entfällt, N8 A), AP-5 Finanzleser, Kategorie 4. *(Durch §12.6 ersetzt: AP-5 gehört zur freigegebenen Runde.)*

**Gegen Endloszyklen:**
- Eine Produktrunde umfasst genau die gewählten Pakete.
- Abnahme je Blockade-Episode an den Originalen (Stufe 1) und an den HUD-Fällen (Stufe 3). Erst danach ein kurzer natürlicher Lauf.
- Neue Ursachen aus diesem Lauf werden in die Kategorien eingeordnet und gesammelt vorgelegt, nicht im selben Zyklus korrigiert.
- Ein Paket, das an seinen Originalen nicht grün wird, wird zurückgestellt statt erweitert.

---

## 10 · Entscheidungsübersicht

| ID | Fragestellung | Option A | Option B | Option C | Empfehlung | **Entschieden** |
|---|---|---|---|---|---|---|
| N1 | Zählt „große Natter“ für einen Natter-Auftrag? | Nur, wenn der Erzähler sie „adder“ nennt | **Ja: gleiche Familie (Kopfwort, Artgruppe, Körperbau), Wolf ≠ Wildhund ≠ Werwolf** | Ja: jedes Tier mit gleichem Körperbau im Gebiet | **B** (ändert §13.4.5) | **B** |
| N2 | Zählt ein Jungtier bei einer Säuberung? | **Nein, wie ENT-414; im HUD sichtbar „jung – zählt nicht“** | Ja, jede Lebensstufe | Anteilig | **A** | **A** |
| N3 | Zählt eine stärkere Natter (Stufe 3 bei Auftrag Stufe 1)? | Nein, Fenster bleibt | **Ja, stärkere zählen, schwächere nicht** | Ja, kein Fenster | **B** (ändert ENT-414 teilweise; nur sinnvoll mit N1 B/C) | **B** |
| N4 | Muss die Schlange genau „an den Schilfbänken“ sterben? | Ja, aber Ort richtig angelegt und sichtbar | **Säuberung: ganzes Umland; besonderer Auftrag: genau das Ziel** | Nein, Gebiet egal | **B** (ändert §13.4.5; enthält A) | **B** |
| N5 | „Ich stürme heran und steche zu“, Ziel noch zu weit weg | Nichts passiert, aber richtige Meldung | **Er stürmt heran (ein Band), Stich erst im nächsten Zug** | Er stürmt heran, der Kampf beginnt, Gegner handeln | **B** | **B** |
| N6 | „Ich trinke aus dem Krug des Wirts“ | **Benutzen ohne Mitnehmen** | Nur Planeranweisung | Verbliste gegen „take“ | **A** | **A** |
| N7 | „Ich reite nach Osten zur Furt“ (Ort noch unbekannt) | **Engine bucht Ankunft und Zeit, Halt nur bei Störung** | Wie heute, auf Ortszeile warten | Spieler fragen | **A** (erweitert ENT-412) | **A** |
| N8 | „Ein halber Tag bis Millhollow“ | 60 Minuten wie heute | **Klassen: Stadt 15, Gebiet 60, anderes Gebiet 240** | Klassen, NPC-Angabe legt Klasse fest | **B** (ändert §13.4.4) | **A** |
| N9 | Geldsatz, den der Leser nicht versteht | Weiter Sprachregeln nachziehen | **Bestätigungskarte statt Ablehnung** | Planerbetrag genügt | **B** | **B** |
| N10 | Wie testen? | Kostenlos: Originale + HUD-Browserproben, dann kurze Freitextläufe | **Wie A, plus natürliche Läufe mit HUD-fähigem Testspieler** | Nur natürliche Läufe | **B** | **B** |

**Zusammenhänge:** N2 und N3 setzen eine Familienzählung (N1 B oder C) voraus, sonst sind sie kaum spielrelevant. N4 B enthält N4 A. N7 und N8 betreffen beide die Reise, sind aber unabhängig wählbar. N5 ist unabhängig. Gegenseitig ausschließend ist nur jeweils die Wahl innerhalb einer Zeile.

---

## 11. Prüfgrenzen

- Keine Implementierung, keine Versuchspatches: Wirkung der Varianten ist begründete Erwartung, an den Originalen noch nicht als Rot-Grün gemessen.
- HUD nur über die Engine-Prüffunktionen und den vorhandenen Browser-Smoke-Code geprüft, nicht im Browser ausgeführt.
- Reisevergleich nur als Teilurteile; die eigene Auszählung (93 % / 87 %) nutzt ein anderes Raster als ABC2 und der .287-Vergleich.
- Die Ursachengruppierung beruht auf Schlüsselwörtern in Freitextfeldern.
- Kosten- und Kontextzahlen stammen aus dem Abschlussbericht und dem GPT-Review, nicht aus eigener Messung.

---

<a id="12-vorläufige-nutzerentscheidungen-und-gpt-präzisierungen"></a>

## 12. Nutzerentscheidungen und GPT-Präzisierungen

> **Endgültig bestätigt am 10.12.2026.** Die Auswahl in 12.1 ist verbindlich, T10 ist entschieden (12.3), die Produktrunde ist freigegeben (12.5). Der bereinigte Umsetzungsrahmen steht in 12.6. Die folgenden Absätze 12.1–12.4 sind der Planungsstand vom selben Tag; wo sie „vorläufig“ oder „keine Produktimplementierung“ sagen, gilt 12.5. Register: ENT-418–427.

**10.12.2026 · Planungsstand nach GPT-Gegenprüfung des Claude-Reviews und Nutzerantwort. Keine Produktimplementierung.** Grundlage: die beiden Berichte am Dokumentationsstand `047c6035`, unabhängiger Review `d55f24fb`, [GPT-/Nutzerfeedback](AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md) und die anschließende GPT-Gegenprüfung im Projektchat. Der Nutzer bezeichnet seine Auswahl ausdrücklich als vorläufig. Dieser Abschnitt ist die aktuelle Planungsbasis; er überschreibt widersprechende Empfehlungen in §§0–11 **für die weitere Planung**, nicht den geltenden Produktkanon.

### 12.1 Auswahl des Nutzers (wörtlich hinsichtlich der Kennungen)

| ID | Wahl | Konkretisierung für die weitere Planung |
|---|---|---|
| N1 | B | Kreaturenfamilie aus vorhandener Erkennung; Familie, lokale Population, individuelle Entität und Kampfprofil getrennt halten |
| N2 | A | Lebensphase gemäß Vertrag; standardmäßig adult, Jungtiere zählen nur bei entsprechender Bedingung; verständliche Anzeige |
| N3 | B | Allgemeine Jagd: stärkere Tiere oberhalb des Fensters zählen, schwächere unterhalb nicht; besondere Zielbedingungen bleiben bestehen |
| N4 | B | Allgemeine Säuberung im passenden Umland bzw. Wildgebiet; besondere Jagd an bezeichnetem Ziel bzw. Ort |
| N5 | B | Ausdrücklich gewählte zulässige Annäherung ausführen, noch nicht erreichbaren Angriff zurückstellen; Nahkampfeinstieg auch im HUD |
| N6 | A | Benutzung vor Ort ohne Besitzwechsel; Verbrauch und Berechtigung separat schützen |
| N7 | A | **Ursprüngliche Claude-Variante A (§7 N7)**: Engine legt neue autorisierte GO-Ziele an und bucht Standardankunft und Zeit; Halt bei Unterbrechung |
| N8 | A | Bestehende flache 15/60-Minuten-Pauschalen und bestehende Routenzeiten erhalten; Fehler des Gebietsvergleichs beheben |
| N9 | B | Finanzleser nicht um weitere Phrasensammlungen erweitern; strukturierte Bestätigung nur für tatsächlich offene Zustimmung |
| N10 | B | Kostenlose echte Browser-HUD-Gegenproben und später natürliche Tests mit tatsächlicher HUD-Nutzung und Freitext |

Nutzerzusatz: „Die GPT-Präzisierungen berücksichtigen. Noch keine Produktimplementierung.“ Nutzerklarstellung vom 10.12.2026: N7 A meint ausdrücklich Claudes ursprüngliche Variante A, nicht die GPT-Modifikation A*. Vorrang hat ein funktionierendes Grundsystem; dass der Narrator gewöhnliche neue Orte einfach finden lässt, ist vorläufig akzeptiert. Die GPT-Unterscheidung zwischen bestimmtem Ziel und ergebnisoffener Ortssuche bleibt ein möglicher späterer Versuch, ist nicht Teil dieser Produktrunde. N8 A weicht ausdrücklich von Claudes Empfehlung B ab. Die Auswahl ist weder eine Freigabe der nächsten Produktrunde noch eine endgültige Kanon-/Registerentscheidung.

### 12.2 Präzisierungen für die ausgewählten Regeln

- **N1 – Familie ≠ Population.** Die Artgruppe bleibt auch bei mehreren passenden Populationen in einem Gebiet eindeutig, soweit die vorhandene Familienerkennung sie eindeutig bestimmt. Eine stabile Familienzuordnung soll nicht davon abhängen, ob gerade genau eine lokale Population vorhanden ist. Die konkrete Population bleibt eine separate Zuordnung für Habitat und mechanisches Profil. Bei uneindeutiger Populationswahl keine willkürliche Bindung, kein Zusammenlegen von Entitäten, keine Änderung bereits feststehender Werte. Vorhandene `kind_words`, `namesKind`, Kopfnomen und Körperbau als Zusatzprüfung bevorzugen; kein neues umfangreiches Taxonomiesystem. Fälle Wolf/Wildhund/Werwolf, Schlange/Aal, mehrere Wolfspopulationen, kreative Namen und Profile, Duplikate, Entstehung ohne Population sowie späterer Gebietswechsel gezielt prüfen. Sonderzuordnungen wie Dire Wolf transparent im bestehenden Inhaltsrahmen behandeln, nicht unbemerkt über bloßen Körperbau bestimmen. Run21-Familienregression beheben, aber neuere Schutzregeln (tatsächlicher Engine-Kampftod bzw. erlaubte Vertreibung, eigene Beteiligung, nach Vertragsannahme, je Entität einmal) erhalten.
- **N2/N3 – Lebensphase und Stufe.** N2 A erhält die bisherige Lebensphasenregel und N3 B lockert nur die obere Grenze bei allgemeinen Jagden. Kein nachträgliches Neuwürfeln von Profilen, kein automatisches Absenken schwacher Tiere oder Ändern der XP/Beute. Sichtbare Zählgründe müssen aus den tatsächlichen mechanischen Bedingungen folgen. Spezielle Aufträge dürfen weiterhin ausdrücklich verlangte Zielidentität, Lebensphase, Rang oder Stufe voraussetzen. T10-Widerspruch gesondert beachten (unten).
- **N4 – Gebiet und Vertragsart.** Explizit genannte Elternorte und andere Landschaften respektieren; nicht jedes Ziel in das Umland der Aushangsiedlung verschieben. Jagdort als bereits aufsuchbares Ziel in den Planerkatalog geben. Allgemeine Säuberung regional großzügig, besondere Jagd entsprechend ihrer konkreten Bedingung. Mehrfachanrechnung und überschneidende aktive Aufträge nach der breiteren Familien-/Gebietslogik tatsächlich prüfen; alte Annahmesperre ist kein Nachweis. Größere Fundfläche kann Erfüllungsdauer und Economy beeinflussen, daher Auswirkungen beobachten, keine pauschale Neubalance. Nicht automatisch neue Vertragstypen, IDs oder Gebietshierarchien anlegen, wenn bestehende Felder genügen.
- **N5 – Kampfeinstieg.** Teilausführung gezielt für den bestätigten Fall Bewegung + unerreichbarer Angriff; nicht pauschal die atomare Prüfung anderer Kampfphasen aufgeben. Ausschließlich erklärte Bewegung, bestehende Ein-Band-, Sprint-, Aktionsbudget-, Reichweiten-, Initiative-, Ausdauer-, Wahrnehmungs- und Hinterhaltregeln. Vor Kampf zulässige Annäherung als mechanischer Schritt, mit tatsächlicher Wahrnehmung/Reaktion; keine kostenlose beliebig wiederholte Annäherung an bereits aufmerksame aggressive Gegner durch Unterdrückung ihrer Reaktion. Im laufenden Kampf regulärer Zug und Gegnerablauf, keine kostenlose Wiederholung. Eine ausdrücklich gewählte Sprintaktion nicht als gewöhnliche Ein-Band-Bewegung behandeln. HUD und Freitext sollen dieselbe Regel nutzen. Ungültiger Angriff verursacht keine Angriffskosten; eine ausgeführte Bewegung darf nur ihre eigenen regulären Kosten und Folgen haben. T1 benennt Ausgangsband, Ergebnis der Annäherung und nächsten legalen Schritt. T3-Vertragskorrekturen nur zielgerichtet; Reise/Warten vor Angriff nicht ungeprüft als allgemeine Teilbuchung implementieren, Abhängigkeiten und Aktionsgrenzen erhalten.
- **N6 – Gebrauch ≠ Verbrauch ≠ Erwerb.** Berühren, kurzfristiges Halten, Trinken aus einem Gefäß, Seil benutzen oder Leiche verschieben erzeugen keinen Inventarbesitz. Eine mögliche Ortsveränderung des Gegenstands bleibt vom Erwerb getrennt. Fremde Verbrauchsgüter dürfen nicht allein wegen ihrer Anwesenheit frei verbraucht oder mechanisch wirksam genutzt werden; tatsächliche Berechtigung, Verfügbarkeit, Menge und Wirkung wie bisher prüfen. T8: Werkzeug nicht verbrauchen, Verbrauch ausschließlich aufgrund eines zulässigen Verbrauchspfads. Legitimer Erwerb, Geschenk, Kauf, Loot, Herstellung, Weitergabe und reservierte Questobjekte bleiben geschützt. Keine Verbliste als Hauptlösung.
- **N7 A – Standardankunft auch an neuen Zielen (ursprüngliche Claude-Variante).** Bei einem autorisierten GO zu einem neuen Ziel legt die Engine den gewöhnlichen Ort an (im Gebiet des Startorts bzw. des genannten Elternorts; aus einer Siedlung heraus im Umland, nicht „hier in der Stadt“), bucht Ankunft und Zeit; meldet der Bericht einen Halt, endet der Weg dort. Bekannte Orte nach bestehendem Namensabgleich wiederverwenden. Der Nutzer akzeptiert ausdrücklich, dass der Narrator gewöhnliche neue Orte einfach finden lässt; zunächst keine zusätzliche Unterscheidung zwischen bestimmtem Ziel und ergebnisoffener gewöhnlicher Ortssuche, keine neue Such- oder Ankunftsbarriere. Bereits geschützte P-Mechaniken (insbesondere Questobjekt-Fundbedingungen, Dungeonzugang, bedingte Reisen mit Nicht-Party-NPC, PULSE/Halt, gekoppelte Schritte und Grenzen der autorisierten Bewegung) bleiben erhalten. KR2-10/14 nach erfolgreicher Abdeckung der Originalfälle zurückbauen. **Zurückgestellt:** GPT-Variante A* (gesonderte Behandlung ergebnisoffener Ortssuche) kann später auf ausdrücklichen Auftrag erprobt werden; nicht jetzt einbauen oder als Abnahmebedingung verlangen.
- **N8 – Zeit beibehalten.** T4 korrigiert nur die Gleichheit von Siedlung/Gebiet bzw. Dungeon; verschiedene Gebiete sind nicht lokal, auch wenn beide ein Habitat besitzen. 15 Minuten lokal, 60 sonst als bestehende Pauschalen, vorhandene feste Routen vorrangig; keine neuen 15/60/240-Klassen, keine Atlasarbeit. Reisezeit und separat gebuchte Ereigniszeit nicht doppeln. T5 muss K1-04 erhalten: kein Aufbruch = null Zeit, kein Ortswechsel; tatsächlicher Halt unterwegs = anteilige autorisierte Wegzeit, nicht darüber; reguläre Ankunft = volle autorisierte Wegzeit. Mechanisch entschiedenen PULSE-Halt von erzähltem Halt vor Aufbruch unterscheiden.
- **N9 – Bestätigung statt Sprachregelkaskade.** Eindeutige autorisierte Zahlungen und Verkäufe direkt ausführen. Nur bei tatsächlich offener Zustimmung strukturierte Karte mit Betrag, Leistung/Angebot, Empfänger und Gültigkeit. Bestätigung an genau diese offene Transaktion binden; ein altes oder mehrdeutiges „ja“ genügt nicht. Bei Bestätigung Identität, Preis/Menge, Guthaben/Bestand, Anwesenheit und Gültigkeit erneut prüfen. Kein ungewählter Kauf, keine doppelte Buchung, keine Übernahme aus veralteter Karte. Bestehende Angebots-/Zahlpfade und Goldregel ENT-417 erhalten; keine neue Handelsarchitektur.
- **N10 – Testen wie im Spiel.** Browser-HUD mit tatsächlichen Klicks/Composer/Senden, nicht nur nativen Befehlen als Text oder Vorprüffunktionen. Feste Vergleichszustände, Warrior/Rogue/Mage, Abstand, Wahrnehmung, vor/im Kampf; Freitext, HUD, gemischt. Getrennte Züge nicht mit Ein-Zug-Ausführung gleichsetzen. Erst kostenloser Nachweis, dann nach gesonderter Budgetfreigabe kurze natürliche Läufe mit HUD-fähigem Testspieler. Featherless ausschließlich persönlich durch Nutzer.

### 12.3 Technische Korrekturen und offene Auslegungsfrage

T1–T10 bleiben als Vorschlagsumfang erhalten, nicht als Arbeitsfreigabe. T1, T4, T6, T7, T8, T9 wie im Fachplan, unter den obigen Schutzgrenzen; T6 nur nach tatsächlich gültiger Zahlung/Leistung und Spielerwillen, T7 wahrer knapper Ablehnungsgrund, T9 keine unbegrenzte Kreaturenliste. T2 schützt primär bereits mechanisch gebuchte Kampfpositionen und Annäherungen vor widersprüchlicher Übernahme. Außerhalb des Kampfes bleiben tatsächliches erzähltes Nähern, Rückweichen und Flucht möglich. Keine allgemeine Bewegungszitat- oder Anwesenheitsbeweisarchitektur. T3/T5 nach §12.2.

**T10 (entschieden 10.12.2026, ENT-418):** Die Lebensphasenangabe des Extractors gilt: `young` = jung, `adult` = ausgewachsen, keine Angabe = adult. Auch ein als „Young Stag“ benanntes, aber als `adult` gemeldetes Tier gilt als ausgewachsen; diese erzählerische Ungenauigkeit ist bewusst akzeptiert. Keine Namensprüfung, keine Jungtierwortliste für diesen Zweck, keine Reparaturrunde. Engine-erzeugte Jagdtiere behalten ihre mechanisch festgelegte Lebensphase. T10 entfällt damit als Produktkorrektur. *Vorheriger Planungsstand:* Jungtierwörter sollten eine fehlende Angabe ergänzen; der Widerspruch `adult` neben „young stag“ war offen.

Die Korrekturen, die N1/N4 bereits voraussetzen, nicht als unabhängig freigegebene Pflichtänderungen behandeln. AP-0 und AP-1/AP-2/AP-4 nach tatsächlichen Abhängigkeiten ordnen.

### 12.4 Abnahme und Berichtspräzisierungen

- Die sechs Phase-1-Abbrüche aufgrund fehlerhafter `integrity_failed`-Meldungen sind als produktverursachte Fehlalarmabbrüche separat auszuweisen (keine tatsächliche Save-Korruption behaupten). Phase 2 bleibt getrennt. Originalberichte nicht umschreiben; Korrektur in der nächsten Auswertung kenntlich machen.
- Kostenlose vergleichbare Auswertung repräsentativer alter und neuer Bewegungsoriginale unter einem gemeinsamen Raster nachholen. Keine bloße Gleichsetzung der 93/87-%-GO-gefilterten Werte mit vollständigen Reiseerfolgsquoten; Eingaben ohne GO, fehlerhafte Ankunft, Zeit, Folgehandlung und Blockadeketten berücksichtigen. Keine große neue Reisestudie.
- Die verbindlichen Zielwerte aus §13.10.2 und Endbedingungen §13.10.4 bleiben erhalten. Mechanische Erfolgsquote, Blockade-Episoden und ursachengetrennte Wiederherstellung ergänzen sie, ersetzen sie nicht. Unklare/nicht messbare Fälle konsistent ausweisen; ursprüngliche Zähler/Nenner und Neuauswertung nicht vermischen. Eine Ursache kann viele beeinträchtigte Spielerzüge erzeugen, beide Kennzahlen berichten.
- Bestehende Gegenproben belegen die Ursachen, nicht bereits die Wirksamkeit der vorgeschlagenen Lösungen. Kostenlose Kandidaten-/Originalvergleiche und echte HUD-Proben gehören in die spätere freizugebende Entwicklung/Abnahme. Kein neuer bezahlter Test ohne eigene Freigabe (Schätzung 0,6–0,9 USD bleibt unverbindlich).

### 12.5 Status und nächste Freigabe

**Stand nach Umsetzung (10.12.2026):** Alle Pakete 0–6 sind umgesetzt und technisch abgenommen; letzter Produktcommit `a989a370` auf dem Experimentbranch. Die gewählten Regeln sind unverändert; Auslegungen und Restbefunde stehen im [Umsetzungsbericht §2 und §15](AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md). Keine Versionsanhebung, keine Übernahme, geltender Kanon unverändert, Providerkosten 0 USD. Die Runde ist beendet. Ein natürlicher OpenRouter-Test braucht eine eigene Beauftragung und Budgetfreigabe (Empfehlung GO, Bericht §17).

**Stand nach endgültiger Bestätigung (10.12.2026):** Auswahl verbindlich, T10 entschieden, gezielte Mechanikrunde auf K14 `11d7ab1b` freigegeben (ENT-427), ausschließlich auf `experiment/287-architecture-simplification`. Keine Wiedereröffnung der Architekturtransformation, keine reguläre Versionsanhebung, keine Produktübernahme, keine Umstellung des geltenden Designkanons (nur Kanonentwurf), Providerbudget 0 USD, keine natürlichen oder persönlichen Tests in dieser Runde. Nach Umsetzung und technischer Abnahme stoppen; eine natürliche Abnahme wird gesondert beauftragt. Registereinträge: ENT-418–427; fortgeschrieben ENT-411, ENT-412, ENT-414, ENT-415.

*Planungsstand vor der Bestätigung:* Vorläufige Auswahl vollständig dokumentiert; kein Produktauftrag, keine neue formale Korrekturrunde begonnen, keine Providerkosten freigegeben. A0 `851f6278` regulär, K14 `11d7ab1b` Experiment, persönlicher Abnahmetest weiterhin NO-GO. Die alte Grenze von zwei Korrekturrunden ist ausgeschöpft. Nach endgültiger Bestätigung die geänderten Regeln (insbesondere N1/N3/N4, N7 A) eindeutig den bisherigen Registerentscheidungen/§13 zuordnen und als neue bzw. ersetzende Entscheidungen dokumentieren, ohne historische Quellen umzuschreiben. N8 A erhält die bisherige Zeitregel. Der geltende Designkanon und die kanonische Register-JSON bleiben wegen der ausdrücklich vorläufigen Auswahl bis zur endgültigen Freigabe unverändert. Keine Save-Migration vor Beta.

### 12.6 Bereinigter Umsetzungsrahmen (verbindlich)

Ersetzt §9.1/§9.2 und die Prioritäten in §9.5, soweit sie abweichen. Technische Umsetzungsskizzen in §§6–9 sind Vorschläge; eine einfachere Lösung derselben gewählten Regel ist zulässig. Die gewählten fachlichen Varianten sind es nicht zu ändern (insbesondere kein N7 A\*, keine 15/60/240-Klassen, keine sprachbasierte Jungtierprüfung).

**Tatsächliche Abhängigkeiten**

```
Paket 0  Originalnachstellung + HUD-Testgrundlage ─────────────► Rot/Grün aller Pakete
Paket 1  Jagd: Familienzugehörigkeit (N1) ──► Lebensphase (N2/ENT-418) ┐
                                         ──► Stufe nach oben offen (N3) ├─► Zählgründe T7 ─► Auszahlung einmalig
                                         ──► Umland/besonderes Ziel (N4)┘
         Jagdort als bekanntes Ziel (N4) ──► nutzt den Ortsweg aus Paket 4 (gemeinsame Ortsanlage)
         T9 (bekannte Kreaturen wieder anbieten) ──► stützt N1-Zählung, unabhängig wählbar
Paket 2  T3 Planner verliert keine Annäherung ──► N5 Teilausführung ──► HUD-Annäherung vor Kampfbeginn
         T1 Meldung (unabhängig)  ·  T2 Schutz gebuchter Positionen (nach N5, schützt dessen Ergebnis)
Paket 3  N6 Gebrauch ohne Besitzwechsel + T8 Werkzeug (unabhängig)
Paket 4  T4 arrivalFloor ──► N7 A Standardankunft neuer Ziele ──► Rückbau KR2-10/14
         T5 Halt-Minuten (unabhängig, K1-04 erhalten)  ·  T6 Überfahrt = Zahlung + Weg als Kette
Paket 5  N9 Bestätigungskarte (unabhängig; nutzt bestehende Angebots-/Zahlungskarten)
Paket 6  HUD-Matrix und HUD-fähiger Runner (N10) ──► Integration, Release, Replays, Host-Smoke
```

N2 A und N8 A ändern keine bestehende Regel; N8 A beschränkt Paket 4 auf T4/T5 und erhält 15/60 sowie feste Routenzeiten.

**Pakete und Inhalt**

| Paket | Inhalt | Schutzgrenzen (Auszug, vollständig in 12.2 und Auftrag) |
|---|---|---|
| 0 | Originalzustände aus dem Archiv gefaltet nachstellen (Jagd, Kampf, Reise, Besitz; Liste §9.4 Nr. 1); HUD-Testgrundlage auf Basis `action_hud_smoke.mjs` und Skript-Provider; kleine technische Grundlagen | keine Produktreferenz aus Probenzustand ableiten |
| 1 | N1 Familie (vorhandene `kindOf`/`namesKind`/`kind_words`, Körperbau nur Zusatzprüfung), N2 Lebensphase gemäß Extractor (ENT-418), N3 stärkere zählen, N4 Umland vs. besonderer Auftrag, Jagdort auffindbar und im Planerkatalog, Überschneidung aktiver Verträge, T7 Zählgründe, T9 | Engine-Kampftod bzw. erlaubte Vertreibung, eigene Beteiligung, nach Annahme, je Entität einmal, einmalige Auszahlung; Leiche, Fremdtötung, erzählter Tod nie; Wolf ≠ Wildhund ≠ Werwolf, Schlange ≠ Aal; keine Verschmelzung, kein Neuwürfeln |
| 2 | N5 Teilausführung nur für erklärte Annäherung + unerreichbaren Angriff, Annäherung vor Kampfbeginn in Engine und HUD, T1, T2, T3 | Initiative, Ausdauer, Aktionsbudget, Ein-Band-Regel, Sprint als Sprint, Reichweite, Hinterhalt, Wahrnehmung, Gegnerreaktion; keine kostenlose Attacke oder Wiederholung |
| 3 | N6 Gebrauch ohne Besitzwechsel über bestehenden `use`-Pfad, T8 | fremde Verbrauchsgüter nicht frei verbrauchen; Erwerb, Geschenk, Kauf, Beute, Herstellung, Übergabe, Questobjekte unverändert; keine Verbliste |
| 4 | N7 A (ursprüngliche Variante), T4, T5, T6, Rückbau KR2-10/14 nach grünem Originalnachweis | PULSE, Halt, gekoppelte und bedingte Reise, Dungeonzugang, Questobjekt-Fundbedingungen, Gebietsrahmen; keine Ankunftsnachweise |
| 5 | N9 strukturierte Bestätigung nur bei tatsächlich offener Zustimmung | erneute Prüfung bei Bestätigung, keine Abbuchung vorher, kein altes „ja“, keine Doppelbuchung, ENT-417 unverändert |
| 6 | N10 HUD-Matrix (~50–60 deterministische Fälle, echte Klicks), HUD-fähiger Runner mit Skript-Provider, gekoppelte Originalketten, Gesamtprüfung | isolierte Hostprofile, getrennte schreibgeschützte Importquelle, keine persönlichen ST-Daten, keine bezahlten Läufe |

Die Reihenfolge darf nach tatsächlichen Codeabhängigkeiten angepasst werden. Zurückgestellte Kategorie-4-Befunde bleiben zurückgestellt, außer bei zwingender Abhängigkeit.

**Testumfang**

- Während der Entwicklung: gezielte Rot/Grün-Gegenproben an den Originalen (§9.4 Nr. 1) und an legitimen Gegenfällen; keine vollständige Release-Suite je Zwischencommit.
- Zusammenhängende Ketten: Jagdvertrag → Kreaturenvariante → Kampf → Killcredit → Abgabe → Auszahlung; Nahkampf aus MEDIUM → Annäherung → Angriff → Gegnerreaktion; neuer Zielort → Ankunft → Folgehandlung; unterbrochene Reise → Fortsetzung → Zeit; Gegenstand benutzen → kein Besitzwechsel; unklare Zahlung → Bestätigung → einmalige Buchung; Save/Reload/Swipe/Edit nach diesen Handlungen.
- HUD: Warrior/Rogue/Mage × ENGAGED/SHORT/MEDIUM/LONG × aufmerksam/unaufmerksam × vor/im Kampf × Annäherung/Sprint/Angriff × Freitext/HUD/gemischt, repräsentativ statt vollständig kombinatorisch; getrennte Züge nicht mit Ein-Zug-Handlungen gleichsetzen; nur Auswahl über die tatsächliche Oberfläche zählt als HUD-Test.
- Kompakte kostenlose vergleichende Reiseauswertung alter und neuer Bewegungsoriginale unter gemeinsamem Raster (12.4).

**Abnahmebedingungen der technischen Abnahme**

1. Jede Originalblockade der Liste §9.4 Nr. 1 ist an K14 rot und am Kandidaten grün, oder ihr Ausbleiben ist begründet (nicht reproduzierbar, außerhalb der gewählten Regel).
2. Legitime Gegenfälle und weiterhin gültige Schutzassertionen bleiben grün; geänderte Tests sind als „gewählte Regel“ (z. B. Grey Wolf zählt für Wolf) gekennzeichnet, keine Abschwächung weiter gültiger Schutzfälle.
3. HUD-Matrix im echten Browser grün, HUD-fähiger Runner mit Skript-Provider nachgewiesen.
4. Release-Profil, vollständiges Batch- und Modern-Replay, Gebietsreplayprobe, Werkzeugtests, isolierter ST-Host-Smoke, Persistenz- und Revisionsgegenproben am Abschlussstand; neue mechanische Replay-Abweichungen einzeln begründet, Referenzen erst danach erneuert.
5. Abschlussbericht `recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md` mit GO/NO-GO für einen gesondert zu beauftragenden natürlichen OpenRouter-Test. Die technische Abnahme ist keine natürliche Spielabnahme; die Zielwerte §13.10.2 bleiben und werden künftig um mechanische Erfolgsquote, Erfolgsquote gewöhnlicher Handlungen, behobene Blockade-Episoden, wiederkehrende Ursachen und HUD-/Freitext-Unterschiede ergänzt.

