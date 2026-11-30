# Avereth – Forschung I: Weltgestaltung, Geografie, Kulturen, Ökologie und nachhaltige Content-Vielfalt

**30.11.2026 · Forschungsbericht; Nutzerentscheidungen nach GPT-Gegenreview bestätigt und im Register übernommen. Keine Produktimplementierung, keine Änderung des Design-Kanons oder der Produkt-Lore, keine Providerrequests, keine neuen Remote-Branches. Nicht bestätigte konkrete Beispiele bleiben Vorschläge.**

**Verifizierte Basis:** `main` `ca01c709` (Arbeitsbeginn) · technisch abgenommenes Produkt **.277** `cd5a9536` (Content, Lorebook v0.14, Engine-Code nur lesend in einem lokalen Checkout) · **.278** (Fachplan B Paket 1 und C-0, Produkt `208b9b1d`) wurde während der Arbeit technisch abgenommen (`main` `a5a03aff`) und vor der Veröffentlichung abgeglichen. Es ändert keine Weltinhalte außer neuen Wortlisten für offene Stadtorte, Schutz und Wache (`rules.json`). Zur selben Zeit erschienen Forschung F und J; die Bezüge stehen in §16.

[Belegordner](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/README.md) · [Kanon](../02_DESIGN_KANON.md) · [Register](../ideenregister/REGISTER.md) · [Forschung G](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md)

| Beleg | Inhalt |
|---|---|
| [01 Geografie und Reise](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/01_GEOGRAFIE_UND_REISE.md) | Ist-Zustand Ortsbaum und Reise, Varianten G1–G7, Regionsgerüst, Wegstufen, Grenzen, Beispielregionen R1–R5 |
| [02 Kartenentwürfe](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md) | schematischer Lageplan, Wegnetze R1–R5 (SVG, ASCII, Mermaid) |
| [03 Siedlungsbaukasten](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/03_SIEDLUNGSBAUKASTEN.md) | zehn Siedlungsarten, zwölf Gesellschaftsformen, Differenzhebel, Katalog O-G12-A, G-K2-Vorschläge, Beispielorte |
| [04 Reiche und Kulturen](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/04_REICHE_UND_KULTUREN.md) | Gestaltungsrichtungen je Reich, Teilkulturen, Gilde, Sichtbarkeit, Kulturkarte, Namen |
| [05 Monsterökologie und Sapienz](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) | Abgrenzungsmodell, ökologische Leitbilder, Sapienzstufen, Kreaturenkatalog, Engine-Lücke |
| [06 Dungeons und besondere Orte](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/06_DUNGEONS_UND_BESONDERE_ORTE.md) | Abgrenzung, E-Rahmen, Identitätskarte, Schauplatzkatalog |
| [07 Legenden](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md) | Wahrheit/Überlieferung/Überrest, Kategorien, Beispiellegenden L0–L6 |
| [08 Contentbaukasten und Schemata](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/08_CONTENTBAUKASTEN_UND_SCHEMATA.md) | sechs Umsetzungsarten, Zuordnung, Schemata, Lorebook-Strategie, [Beispieldateien](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/schemata/) |
| [09 Externe Inspiration und Quellen](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09_EXTERNE_INSPIRATION_UND_QUELLEN.md) | Synthese: 14 Prinzipien, Abgleich aller externen Vorschläge, Quellenführer. Teilberichte [09a Spiele, Tabletop, Fiktion](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09a_EXTERN_SPIELE_TABLETOP_FIKTION.md) und [09b Methoden, Geschichte, Ökologie](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md) |
| [10 Zensus natürlicher Weltinhalte](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/10_ZENSUS_NATUERLICHER_WELTINHALTE.md) | was nur in natürlichen Kampagnen entstand |
| [11 Historische Entwürfe](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/11_HISTORISCHE_ENTWUERFE.md) | Altwelt, ersetzte Lore, Designaussagen, Monsteranalyse |
| [12 Extraktion Fachpläne B–E](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/12_EXTRAKTION_FACHPLAENE_B_BIS_E.md) | weltrelevante Regeln und Beispiele der Fachpläne |

**Kennzeichnung:** **[K]** verbindlicher Kanon · **[P]** Produktinhalt/Code .277 · **[N]** nur natürlich entstanden · **[H]** historischer Entwurf · **[B]** Beispiel aus Forschungen/Fachplänen B–G (kein Kanon) · **[Z]** bestätigte Nutzerentscheidung (Register-ENT) · **[V]** Vorschlag dieser Forschung · **[E]** externe Quelle · **[O]** offen. Umsetzungsarten: **L** Lore · **N** Narratorführung · **C** Content in vorhandenen Feldern · **E0** vorhandene Enginefunktion · **EP** bestätigte geplante Mechanik · **EN** neue Enginefunktion.

---

## 0. Kurzfassung

1. **Der etablierte Kanon ist klein, klar und bewusst offen.** Fünf Großmächte mit festen Himmelsrichtungen, eine transnationale Gilde, acht benannte Orte (drei Startstädte, drei Hauptstädte, zwei Monstersitze), drei Einstiegsdungeons mit relativen Lageangaben, 19 Körperpläne, eine gemischte F/E-Rangwelt und organische Ortskenntnis. Das Lorebook v0.14 erklärt „Blank space is intentional“ und liefert Erzeugungsgerüste statt Inhalt. Die frühere „Altwelt“ mit acht Großmächten, Seehandel und sechs Startstädten ist mit Lorebook v0.14 **ausdrücklich ersetzt** und kein Kanon (§2).
2. **Die Welt hat eine Hierarchie ohne Mittelebene und Lage ohne Maß.** Siedlungen und Dungeons hängen direkt am Reich, die vorgesehene Ortsart `region` ist ungenutzt, Reisezeiten werden nur erzählt (Untergrenze 15/60 Minuten). Für die kurzen bisherigen Läufe (≤ 1,2 Spieltage) genügt das; für lange Kampagnen, Händlerfahrpläne, Weltanker mit `near` und Rückreisen nicht. **Empfehlung:** Hybrid „Gerüst + Wachstum“ – wenige kanonische Landschaften und Hauptwege mit **Wegstufen W0–W5 statt Kilometern**, alles Lokale wächst organisch und hängt sich ein; Hin- und Rückweg gleich (§4).
3. **Siedlungen bekommen Identität aus Zweck, Druck und Eigenart.** Der bestätigte G-K2-Ansatz wird zu einem kombinierbaren Baukasten ausgebaut: zehn Siedlungsarten mit allen geforderten Feldern, zwölf Gesellschaftsformen, zwölf Differenzhebel ohne neue Mechanik, ein 16×16×16-Katalog für organische Siedlungen (O-G12-A) und konkrete Vorschläge für alle acht Inhaltssiedlungen (§5).
4. **Jedes Reich erhält drei Gestaltungsrichtungen** mit Teilkulturen, Spannungsachsen und dem ausdrücklich zu vermeidenden Klischee; empfohlen wird je eine Grundordnung plus regionale Varianten. Kultur wird über Begrüßung, Anrede, Dienstleistung, Garantie und Beleidigung sichtbar – als Lore und Narratorführung, ohne Ruf- oder Haltungszahl (§6).
5. **Monsterökologie: „Feind“ ist eine Situation, keine Art.** Ein Sieben-Ebenen-Modell trennt Körperplan, Spezies, Sapienz, Persönlichkeit, Gesellschaft, tatsächliche Feindschaft und Gefährlichkeit. Ökologische Leitbilder (Pyramide, Revier, Nische, Verdrängungskette, Mana als Umweltfaktor) begründen Seltenheit ohne Würfel. **Wichtigste Engine-Lücke:** Kreaturen sind mechanisch nie sapient (`sapient = kind !== 'creature'`), Kapitulation und Verhandlung gibt es nur für Personen – intelligente Monster können heute nicht verhandeln. Kleinste Abhilfe M-S1/M-S2 (entspricht C1/C4 der Monsteranalyse), erst nach natürlichem Bedarf (§7).
6. **Dungeons und besondere Orte** werden sauber getrennt: echter Living Dungeon, Weltanker-Fundstätte, gewöhnlicher Ort, Habitat. Ein Katalog von über zwanzig Schauplatztypen und eine Identitätskarte (Herkunft, Ökologie, Gründungsmerkmal, Wiederkehr) tragen neue Inhalte. Ausgearbeitete Vorschläge für neue obere F-Dungeons folgen der bestätigten E-Kalibrierung (1–2 Gegner je Abschnitt, Bär als Wächter, Nahkampfgefolge zuerst); **Einstiegsdungeons bleiben unverändert** (§8).
7. **Legenden** trennen Weltwahrheit, Überlieferungen mit Trägern und Überreste als Weltanker; Unauflösbares ist erlaubt. Sieben zusammenhängende Beispiellegenden tragen freiwillige Entdeckungen über viele Stunden, ohne Hauptquest (§9).
8. **Die meisten Vorschläge brauchen keine neue Engine.** Von über dreißig Vorschlägen sind die meisten Lore, Narratorführung, Content in vorhandenen Feldern oder bereits bestätigte Mechanik (G-K2, G-M1, G-M6, E2, B 3A, D3). Wirklich neu wären nur: Landschaftszuordnung organischer Orte (klein), Wegkanten mit Wegstufen (mittel) und Verhandlungsfähigkeit sapienter Kreaturen (klein–mittel) (§10, §14).
9. **Ein modularer Contentbaukasten** mit sechs Umsetzungsarten, Schemata (Landschaft, Wegkante, Siedlungseigenart, Kultur, Art, Dungeon, Legende, Paketmanifest), Regeln „Saatgut statt Drehbuch“ und einem Prüfskript steht für spätere Coding-Agents bereit (§10, Beleg 08).
10. **Natürliche Kampagnen** liefern vor allem gewöhnliches Lokales (Gasthäuser, Wirtsleute, Habitate, Wege) und einzelne wiederkehrende Motive; Details und Widersprüche in §2.4 und Beleg 10.
11. **Elf Contentpakete I-P0–I-P10** und **24 bestätigte Nutzerentscheidungen** und neun GPT-Präzisierungen (§13, §15); vier neue Einträge und zehn Belegergänzungen im Register übernommen (§16).

---

## 1. Auftrag, Vorgehen und Grenzen

**Auftrag:** umfassende inhaltliche und konzeptionelle Grundlagenforschung zur langfristigen Gestaltung Avereths als glaubwürdige, organisch entdeckbare Fantasywelt – ohne Produktimplementierung und ohne eigenmächtige Festlegung neuen Kanons.

**Vorgehen:**
1. **Selbst gelesen:** Design-Kanon (vollständig), Arbeitsweise, Projektstand, Roadmap; .277-Content `lore.json`, `monsters.json`, `npc_templates.json`, `rules.json` (Siedlungen, Living Dungeons, Gilde, Zeit), `campaign_start.json`; Lorebook v0.14 (alle 50 Einträge, Klassenkörper überflogen); Narratorvertrag v4 (Abschnitte Living World, Canon & Invention, Settlements); Engine-Code zu Ortsbaum, Startbaum, Habitaten, Populationen, Siedlungen, Reisezeit, Sapienz und Kapitulation; Fachplan G (vollständig), Forschung G (vollständig) mit Nutzerentscheidungen G1–G13 und externem Beleg; Registereinträge WELT-*, MON-*, KAMPF-04/09, QUEST-01–04/10–12, PROG-05/08/09/11/15/16, HANDEL-08/09, UI-I1/I2/I4 und alle 194 Entscheidungen (Titel), die weltrelevanten im Wortlaut.
2. **Delegiert und stichprobenhaft gegengeprüft** (Claude-Unteragenten, nur lesend): Fachpläne B, C, D, E und E-Kalibrierung V2 (Beleg 12); historische Entwürfe, Chatexporte, Monsteranalyse (Beleg 11); Zensus natürlicher Kampagnen (Beleg 10); zwei externe Recherchen (Belege 09a und 09b, Synthese in Beleg 09; ORBIS, Three Clue Rule und Bastionland-Omen im Wortlaut gegengeprüft).
3. **Eigene Artefakte:** Kataloge (Belege 01–08), SVG-Kartenentwürfe mit Generator, Beispielschemata mit Prüfskript (Rot/Grün-Probe), Registervorschlag mit Prüfung in einer Wegwerfkopie.

**Grenzen:** keine natürliche Narrationsprobe, keine Providerrequests, keine Tokenmessung am Host (Kontextangaben sind Richtwerte); Vorschläge sind Gestaltungsangebote, keine Balance. Delegierte Auswertungen sind gekennzeichnet; einzelne Zitate wurden nicht erneut abgerufen.

---

## 2. Bestandsaufnahme der etablierten Welt (Kanonbestand)

### 2.1 Fünf Bestandsklassen

| Klasse | Definition | Verbindlich? | Beispiel |
|---|---|---|---|
| **1 Verbindlicher Kanon** | Design-Kanon und als `[CANON]` gekennzeichnete Lore-/Lorebook-Aussagen | ja | fünf Großmächte, Gilde nicht Staat, Monster ≠ feindlich |
| **2 Produktinhalt** | Content und Engine-Regeln von .277, auch wenn nicht als Kanon formuliert | als Produktverhalten | 19 Körperpläne, neun Gewerbe, Gesellschaftsnamen in Living Dungeons |
| **3 Nur natürlich entstanden** | in einer konkreten Kampagne erzählt und gebucht | nur in dieser Kampagne | Gasthäuser, Wirtsleute, Jagdgebiete |
| **4 Historischer Entwurf** | frühere Fassungen, ersetzt oder entfernt | nein | Veyrhold, Solmere, Ilyrion; Seehandel |
| **5 Offene Gestaltungsmöglichkeit** | bewusst leer gelassen | – | Nordrand, Flüsse, Pantheon, Geschichte |

Zusätzlich gibt es eine **sechste, leicht verwechselbare Klasse:** **Beispiele aus Forschungen und Fachplänen** (Thornfell Woods, Cairn Hollow, Schwester Ilse …). Sie sind **kein Kanon** und werden in §2.6 gesondert geführt, damit spätere Agents sie nicht als gegeben übernehmen.

### 2.2 Verbindlicher Kanon (Auszug mit Quelle)

| Bereich | Kanonische Aussage | Quelle |
|---|---|---|
| Welt | Kontinent Avereth, besiedeltes Kernland aus Straßen, Flüssen, Wäldern, Hügeln, Wildnis; Küsten nur an fernen Rändern; Spiel über Land; tiefe Geschichte, wenige uralte Wesen erinnern Zeitalter | Lorebook #0 [CANON]; `lore.world_foundations` |
| Ton | Hohe Fantasy mit Kontrast: sichere Städte, Handel, Familien, Feste neben gefährlicher Wildnis, Dungeons, politischer Gewalt und alten Mächten; nicht durchgehend düster | ebd. |
| Mächte | Menschenreiche Valedorn Crown (zentral, Crownheart, 3 S), Caelreth (Westen, Asterhall, 2 S), Duskreach (Südostmarken, Blackgate, 0 S); Monsterreiche Ashen Scale Dominion (vulkanisches Osthochland, Cinder Throne, 3 S), Verdant Fang Court (alte Westwälder, Thornheart, 2 S); keine Artenblöcke | Kanon §8; Lorebook #0, #42–#46 |
| Kleinere Mächte | kleinere Herrschaften, freie Städte, unabhängige Hochrangige existieren zwischen den Mächten, undefiniert | Lorebook #0 |
| Menschen | normale menschliche Zivilisation, **keine automatische Einführung klassischer Fantasyvölker** | Kanon §8 |
| Monster | alle nicht sapienten Tiere sind mechanisch Monster; Monster ≠ feindlich; natürliche Populationen; Sapienz getrennt | Kanon §8; Lorebook #32, #34 |
| Gilde | neutral, transnational, kein Staat; Registrierung 2 Silber; Gildenränge Novice–Legend; Halle in jeder menschlichen Stadt und Hauptstadt; begrenzter Kontakt zu Monsterreichen | Lorebook #26–#28; `lore.adventurers_guild` |
| Rang und Lebensspanne | F–S als Entwicklungsstufen; Lebensspannen F ~100–120 … S 100 000+; soziale Bedeutung je Rang | Lorebook #11–#12 |
| Lernen | Lehrer, Skill Stones, Schulen; keine Sekten; Häuser, Tempel, Militärlinien, Magierfamilien hüten Wissen | Lorebook #20 |
| Material und Reise | vorindustriell mit Mana; Briefe, Boten; Reisen zu Fuß, Reittier, Wagen, Flussboot; Teleport nie öffentlich | Lorebook #8; ENT-16 |
| Entfernung | Nachbarstädte ein bis wenige Tage zu Fuß, ein Königreich zu durchqueren dauert Wochen | Lorebook #2 |
| Tod | sozial real; Seelenrückführung selten, extrem teuer, vor allem in Valedorns großen Tempeln | Lorebook #10 |
| Dungeons | physische, persistente Orte aus Mana, Natur, alten Zivilisationen; eigener Rang je Ebene; Thema und Ökologie; Besitzer und Lizenzen; Tormanifestation; gewöhnliche Höhlen bleiben Höhlen | Lorebook #35; `lore.dungeons`; Kanon §7 |
| Ortskenntnis | Alaric kommt von der Erde; kennt Standort, Startstadt mit Gildenhalle und Reich; alles andere existiert, ist aber unbekannt bis Bericht, Board oder Ankunft | Kanon §„Organische Ortskenntnis“ (.277, ENT-69) |
| Erfindung | „Blank space is intentional“; neues Material wird erst durch Etablierung im Spiel dauerhaft | Lorebook #1; Narratorvertrag „CANON & INVENTION“ |

### 2.3 Produktinhalt .277 (über den Kanontext hinaus)

| Inhalt | Umfang | Quelle |
|---|---|---|
| Orte | Alderwatch, Glassmere, Ashbridge (je „walled city“, Startpunkt am Straßenrand); Crownheart, Asterhall, Blackgate (Hauptstädte); Cinder Throne, Thornheart (Sitze); Ortsseeds mit Erzeugungsrichtung | `lore.json locations`; Lorebook #47–#49 |
| Einstiegsdungeons | **Mossback Warrens** (F–E, Goblins; halber Tagesmarsch östlich von Ashbridge an der alten Steinbruchstraße; Gilde führt das Buch unter Kronencharta; Kapazität 8, Reset 3 Tage) · **Glimmerdeep Grotto** (F, Kristallkäfer/Mineralschleime, Königin; Morgenmarsch nördlich Glassmere; Akademie hält den Spalt, Gebühr 10 cp; Ressource Glimmer-Kristall) · **Old Crown Catacombs** (F–E, Skelette/Ghule, Gallery Warden, Ossuary Lord; eine Reitstunde westlich Alderwatch unter einer Kapellenruine; Tempelwächter) | `lore.json dungeons` |
| Körperpläne | 19 Anker mit Werten, Aliassen, Temperament als Tendenz | `monsters.json` |
| Außengebiete | Gefahrenfenster F/E nach Ökologie, nie nach PC | `monsters.json outdoor` |
| Siedlungsleben | Größen village/town/city, Belebung nach Tageszeit, neun Gewerbe mit Mindestgröße; Stadttext „now and then folk of other peoples“ (siehe §2.8) | `rules.json settlements` |
| Living Dungeons | Rollenspannen, Kapazität und Reset je Rang, fremde Gesellschaften (*the Grey Pennants, Kettle's Company, the Lantern Five, the Low Road Brothers, the Three Oaks Company, the Ashen Hands, the Millward Blades, the Wren Company*), Anführernamen, Return Stone | `rules.json living` |
| NPC-Vorlagen | Commoner, Laborer, Hunter, Guard, Bandit, Hedge mage, Adventurer (+ erfahrene) | `npc_templates.json` |
| Gilde | Boards (4 Jagden + 1 Räumung bzw. 5 Jagden), Rangstufen je Halle, Lohnrichtwerte | `rules.json guild` |

### 2.4 Nur in natürlichen Kampagnen entstandene Weltinhalte

Ausführlich: [Beleg 10](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/10_ZENSUS_NATUERLICHER_WELTINHALTE.md) (delegierter Zensus, Prompt-Echo-Befunde selbst am Code geprüft).

| Befund | Wert |
|---|---|
| Basis | 21 persönliche Läufe (User01–User22 ohne User03), entdoppelt **1 235 Nachrichten, 9 719 Events**; Startstädte Ashbridge 10, Alderwatch 7, Glassmere 4 |
| Reichweite | **Kein Lauf verließ das Umland seiner Startstadt**; keine Hauptstadt, kein Monsterreich betreten; Asterhall und Blackgate je einmal erwähnt |
| Natürlich gebuchte Orte | **164**: 80 Board-Jagdgebiete, 36 erzählte Wildnis-/Wegorte, 22 Unterorte in Städten, 25 erzählte Dungeonräume (vor .190), **1 Siedlung** (Marrow's Ford) |
| Personen, Aufträge, Threads | 84 NPC-Entitäten (71 kuratiert benannt), 131 Gildenaufträge, 84 Threads |
| Formelhafte Habitate | Mühlteich (13 Läufe), Quarry Track/Steinbruch (11), Gräberfeld (10, davon 9 mit Ghulen), Obst-/Weingärten (10), Aalreusen im Schilf (9) |
| **Prompt-Echo** | „bog strider colony at the eel-weirs of the Reed Flats“ ist der Beispielsatz des Boardgenerators (`guild.js` Z. 808) und erscheint als „Weltinhalt“ in Caelreth **und** Duskreach; „Fenwick“, „Quarry Gate Toll Station“, „Gretha at Thornhollow“ (Lieferbeispiele, Z. 832–833) und „Sister Maren“ (Planner, `planner.js` Z. 138) ebenso |
| Namensmonotonie | Brenna (4 Läufe), Tam (4), Harl (3 Läufe, 4 Personen, dazu Engine *Old Harl*), Marda (3 Rollen in einem Lauf), Doran, Sera, Hessa, Maren, Odrik, Tomas, Aldous |
| Stimmig, wo der Kanon Halt gibt | Tempelwächter von Old Crown (alle 7 Alderwatch-Läufe, „temple grey“ in 3), „Academy blue“ und Kluftregeln an Glimmerdeep, Kronen- und Zollämter, Mühlen-, Aalfischer- und Fuhrleute-Genossenschaften |
| Dünn | **kein einziges Fest**, keine Adels- oder Handelshäuser, kein Monsterreich; Duskreachs Grenzhärte (Garnisonen, Söldner, Dominion) fehlt fast ganz |
| Reisezeit-Widersprüche | Ashbridge → Mossback gebucht 150–345 Min. hin, 60–330 zurück (User22: 185 hin, 60 zurück, erzählt „Half an hour“); Old Crown („an hour's ride“) zu Fuß in 60–120 Min.; User05 verlegt Glimmerdeep „a half-day west“ |
| Kanonbrüche | Gezeitenküste bei Alderwatch („Saltmere Tidal Flats“), erzählte Glimmerdeep-Ebene 2, Bruchteil-Kupfer, irdische Wochentage, „Herr Brandt“, „NO BLASTING“; neun verschiedene Gildenwappen, vier Plaketten |
| Widersprüche zwischen Läufen | Ashbridge mit einer bzw. drei Brücken, Mauer bzw. Palisade; Drowned Lantern einmal am Fluss, einmal am Hügel; Gräberfelder in wechselnden Himmelsrichtungen; „Saltmere“ und „Hollowmere“ in zwei Reichen |
| Natürliche Fauna | Reedflat-Wolf mit Narbenalpha, Gnasher-Echse, Riesen-Wandwespe, Würgkraut, Marschtitan L12, Dornrücken-Eber; außerhalb von Dungeons nur Normaltypen |
| Natürliche Herkunft von G-Beispielen | *Thornfell Woods* (User01) und *Millbrook* (User11) entstanden natürlich, bevor Forschung G sie als Beispiele nutzte |

**Kanonkandidaten (nur Vorschlag, Beleg 10 §5):** Ashbridge als Flussstadt mit Gerbereien flussabwärts und Aalfischerei; der aufgegebene Steinbruch am Quarry Track als Vorgeschichte von Mossback („the year the stone ran out, the summer the goblins came down“); Tempelwächter-Grau und die Ortslegende „whatever crown it had been named for was long gone“; Akademie-Blau und Kluftregeln; Gasthäuser *Drowned Lantern*, *Copper Kettle*, *Wethered Bridge*, *Drowned Oar*; Kronstraßenamt und Kronobstgärten (Valedorn-Verwaltung ohne Hofpolitik).

**Folgerung:** Die natürlichen Läufe bestätigen die Hauptbefunde dieses Berichts: Lage ohne Maß erzeugt widersprüchliche Reisezeiten (§4), Siedlungen ohne feste Eigenart werden jedes Mal anders erzählt (§5), Kultur bleibt ohne Lore-Anker dünn und generisch (§6), und Beispielsätze in Prompts werden zu Weltinhalt (§10.4). Die Konsistenz ist dort hoch, wo Content eine Rolle fest vorgibt (Tempelwächter, Akademie).

### 2.5 Historische Entwürfe (Kurzfassung von Beleg 11)

| Historisch | Ersetzt durch | Status |
|---|---|---|
| Ein „immenser“ Kontinent, **umgeben von Ozean**, Schiffe, Häfen, „Beyond the known continent“ | Küsten nur am fernen Rand, Spiel über Land | **ersetzt** (Lorebook v0.14, Build c.6.6.8) |
| **Acht Großmächte**: zusätzlich Veyrhold (Ironward, Militärmacht im Osten), Solmere (Goldharbor, Seehandel an der Südküste), Ilyrion (Sanctum Vale, Tempel und Seelenriten im Süden) | fünf Großmächte; Aufgaben auf Valedorn (Handel, Tempel, Heiler) und Duskreach (Garnisonen, Söldner) verteilt | **entfernt** |
| **Sechs Startstädte** (zusätzlich Redmarch, Tidecross, Lumenford) | drei Startstädte | **ersetzt** |
| Öffentliche S-Ränge: Menschen 9, Monster 5 | heute 5 zu 5 (Parität) | Befund |
| Splitter „Moonfen Compact“, „ancient S-rank faiths“, „Tier-2 kingdom“, „Full-Divine Guardian“ | vor Lore v0.7 bereinigt | **entfernt** |
| Dungeons nur als „supernatural ecosystems/resource zones“; Raumgraph aus der Erzählung (Patch 7) | Rang je Ebene, Tor, lineare Abschnittsfolge (.190) | **ersetzt** (ENT-30) |
| 9 bzw. 15 Körperpläne, Meterbewegung, Monster-Trefferwert | 19 Anker, Bänder, Treffer ohne Wurf | **ersetzt** |
| fünf Basisklassen | Ruleset 2: Warrior, Mage, Rogue | **ersetzt** (ENT-04; Ruleset 1 für Altkampagnen) |
| **Nie vorhanden:** klassische Fantasyvölker, konkrete Geschichte, Pantheon, Entfernungen als Daten | – | Befund |

Reste der Altwelt stehen nur noch in `tests/legacy_world.json` und Codekommentaren (keine Laufzeitwirkung). Ein 28.10. generierter Skillname „Ironward Riposte“ deckt sich zufällig oder aus Altkontext mit einer entfernten Hauptstadt.

### 2.6 Beispiele aus Forschungen und Fachplänen – ausdrücklich kein Kanon [B]

| Quelle | Beispielnamen | Hinweis |
|---|---|---|
| Forschung G / Fachplan G | *Thornfell Woods*, *Cairn Hollow* (Steinkreise), *Hollow King* (Legende), *Marla* (Wirtin in Ashbridge), *Old Splittusk / the old tusker*, *Ashen Orchards*, *Sister Ilse* (Alderwatch-Tempel), *Harl* (Schmied in Glassmere), *Amberline*-Karawane, *Ferrywick*, *Millbrook* | *Harl* kollidiert mit dem Engine-Anführernamen *Old Harl* (Living Dungeons) |
| Fachplan D | *Glassmere Survey Office*, *Ilsa Fenn* (Vermesserin), *Hauptfrau Rell* (Furtwache), *Schwester Maren*, *Greymane* (Leitwolf), „Der Grenzstein am Hohlweg“, „Die Hütte des Köhlers“ | Planbeispiele |
| Fachplan B | *Charcoal track*, Wirt der *Copper Kettle* | *Copper Kettle* stammt aus Testläufen |
| Fachplan E / V2 | *Tierbau*, *Wolfsklamm*, *Goblinfeste (K2)*, *Gruft (K2)* | Simulations-Prüfetagen, keine Produktinhalte |
| Forschung I (dieser Bericht) | alle mit **[V]** markierten Namen | Arbeitsnamen bis zur Nutzerentscheidung |

### 2.7 Offene Gestaltungsräume [O]

- **Geografie:** Nord- und Südrand, Lage der Hauptstädte innerhalb der Reiche, Flussläufe und -namen, Gebirge, Grenzen zwischen den Menschenreichen, Abstände Startstadt ↔ Hauptstadt.
- **Politik:** kleinere Herrschaften, freie Städte, Adelshäuser, Herrscherpersonen, Hofstrukturen.
- **Religion:** Glaubensformen, Orden, Heilige; nur „Tempel, Heiler, Seelenriten, Pilger, alte Glauben“ und Valedorns große Tempel sind gesetzt.
- **Geschichte:** keine einzige konkrete Epoche, kein Krieg, keine Dynastie.
- **Kulturen:** alles jenseits der Reichs-Erzählfarbe.
- **Monsterreiche intern:** Untertanenarten, Linien, Orte.
- **Sapiente Arten** außer Goblins (Körperplan mit Alias *kobold*) und Ogern (Alias *troll*): nur als „intelligent woodland species“ bzw. „fire- and mountain-adapted species“ angedeutet.
- **Wetter, Jahreszeiten, Kalender:** Kalender beschlossen, Parameter offen (§2.8).

### 2.8 Unschärfen und Widersprüche im Bestand

Kennung **UN** (Unschärfe), damit sie sich von den Nutzerentscheidungen U1-B bis U12-B aus Forschung B und den Nutzerläufen U04 bis U22 in Beleg 10 unterscheidet.

| # | Befund | Folge | Vorschlag |
|---|---|---|---|
| UN1 | Stadtmenge: „now and then folk of other peoples“ (`rules.json`) – neben dem Kanon „keine klassischen Fantasyvölker“ mehrdeutig | Narrator könnte Fantasyvölker einführen | präzisieren: Menschen aus anderen Reichen und ggf. sapiente Monster an Grenzmärkten (I-K4) |
| UN2 | Beispielname *Harl* (G) vs. Engine-Anführer *Old Harl* | Verwechslung in Inhaltspaketen | Beispielnamen bei Übernahme gegen `living.leader_names` prüfen |
| UN3 | Fachplan D verortet die Glimmerdeep-Ressource auf Ebene 2, der Content auf Ebene 1 | Fehler im Planbeispiel | bei D-Umsetzung Content maßgeblich |
| UN4 | Kalender: Fachplan B 3C (Stadt täglich Markt, Fest ~30 Tage, Händlerzug 12–20 Tage) vs. Forschung G (Markt wöchentlich, Großstadt zweimal; 1–2 Feste je 60 Tage) | zwei Parametersätze | bei WELT-21 einmal entscheiden (B übernimmt laut eigener Aussage G03) |
| UN5 | „Kleinstadt“ (Fachplan B) vs. `town` (Content/E) nicht ausdrücklich gleichgesetzt | Sortiment/Kalender | als gleich behandeln |
| UN6 | User21: „Glassmere … sollte das nicht eine Großstadt sein?“ – im Content bereits `city` (höchste Stufe) | Wahrnehmungs-, kein Datenproblem | Eigenart (G-K2) macht die Großstadt erkennbar (§5) |
| UN7 | MON-05 führt acht Entscheidungen und zehn Fragen als offen; sieben davon sind durch A1/A2 de facto beantwortet | Registerpflege | Ergänzung im Registervorschlag (§16) |
| UN8 | `elite_boss_text` beschreibt Elite-/Bossmerkmale ohne Engine-Wirkung | Content-Ehrlichkeit (MON-05 A4) | bei KAMPF-04 klären |
| UN9 | Historischer Narratorfehler „Ashbridge Ford“ als Nachbar von Lumenford (Altwelt) | Erinnerung, dass Lage ohne Daten driftet | Wegkanten (§4) |

---

## 3. Leitbilder für Avereth [V]

### 3.1 Gestalterische Leitbilder

| # | Leitbild | Bedeutung | Gestützt auf |
|---|---|---|---|
| W1 | **Ursache vor Inhalt** | Jeder Ort, jede Kreatur, jeder Brauch hat einen Grund, der aus Gelände, Wirtschaft, Gefahr oder Geschichte folgt | Lorebook #2–#4, #29, #33 |
| W2 | **Gerüst + Wachstum** | Kanonisch ist das Grobe (Reiche, Landschaften, Hauptwege), das Lokale wächst im Spiel und bleibt dann | Lorebook #1; K3 |
| W3 | **Einmaliges verankern, Alltägliches frei** | Wert hängt an Weltankern; Dörfer, Wirtsleute, Probleme erfindet der Narrator | G1-B, GPT-FG-03 |
| W4 | **Wissen ist Lohn und hat Herkunft** | Orte, Wahrheiten, Wege werden durch belegte Quellen bekannt | P5 (Forschung G), ENT-69, Lorebook #38 |
| W5 | **Saatgut statt Drehbuch** | Content beschreibt Bedingungen, nicht Ereignisse | ENT-02, Kanon §10 |
| W6 | **Am Takt messen** | Was nur in Monaten Spielzeit wirkt, ist langfristig; zuerst, was beim ersten Besuch wirkt | Forschung G P7 (≈ 100 Nachrichten je Spieltag) |
| W7 | **Keine Bürokratie** | keine Kilometer, keine Pflichtfelder, keine Verwaltungsschichten | Kanon §1/§10 |
| W8 | **Spielerhoheit** | keine automatische Reise, keine Lenkung, keine Pflichtfolge | Kanon §1/§3 |

### 3.2 Kulturelle Leitbilder

| # | Leitbild | Gegenstück, das vermieden wird |
|---|---|---|
| K1 | **Kultur aus Lebensbedingungen** (Arbeit, Klima, Gefahr, Glaube) | dekorative Klischees |
| K2 | **Kein Reich ist eine Monokultur**: Hauptstadt, Provinz, Grenze, Berufsgruppen unterscheiden sich | „Planet der Hüte“ |
| K3 | **Jede Kultur hat einen inneren Streit** | Einheitsmeinungen |
| K4 | **Rang wird verschieden bewertet** (Schutz, Zugang, Nebensache, Herrschaft, Verhandlungsmasse) | universelle Rangverehrung |
| K5 | **Monsterreiche sind Gemeinwesen**, keine Feindstaaten | „böses Drachenimperium“, „edler Wilder“ |
| K6 | **Kultur zeigt sich im Umgang**, nicht in Exposition | Lore-Vorträge |
| K7 | **Namen tragen Herkunft** und bleiben regional konsistent | beliebige Fantasynamen |

### 3.3 Ökologische Leitbilder

| # | Leitbild | Wirkung |
|---|---|---|
| Ö1 | Beute häufig, Räuber selten, Spitzenräuber sehr selten | Seltenheit ökologisch begründet |
| Ö2 | Räuber brauchen Reviere von Landschaftsgröße | Jagdgebiete sind Gegenden |
| Ö3 | Jede Art hat ihre Nische | Populationen passen zur Landschaft |
| Ö4 | Sozialform folgt der Art | Gruppengröße ist kein Szenenwunsch |
| Ö5 | Ein starkes Tier verdrängt andere | Ursachen liegen oft woanders |
| Ö6 | Mana ist ein Umweltfaktor | höhere Ränge und Merkmale ohne neue Arten |
| Ö7 | Untote haben Ursachen und vermehren sich nicht | gewaltfreie Lösungen über Ursachen |
| Ö8 | „Feind“ ist eine Situation | Begegnungen mit Optionen |

---

## 4. Geografie und organisch wachsende Welt

Ausführlich: [Beleg 01](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/01_GEOGRAFIE_UND_REISE.md) · Karten: [Beleg 02](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md)

### 4.1 Ist-Zustand [P]

- **Ortsarten** `realm, region, wilderness, settlement, district, site, interior`; **`region` wird nirgends genutzt** (`src/v4/domain.js` Z. 25–35).
- **Startbaum:** Reiche → acht Inhaltssiedlungen direkt darunter; drei Dungeons als Stätten direkt unter dem Reich mit `near` und Lagetext; seit .277 alles außer Standort, Startstadt, Halle, Reich `unknown` (`seedPlaces`).
- **Board-Habitate** entstehen als Stätten direkt unter dem Reich, benannt nach dem Ortstext der Ausschreibung (`guild.js bookBoard`).
- **Reisezeit** kommt aus der Erzählung; Untergrenze 15 Min. innerhalb, 60 Min. außerhalb einer Siedlung; höchstens 7 Tage je Antwort. Kein Plan B–E legt Entfernungen fest (Beleg 12 §a11).
- **Bekannte Wege** gibt es nur lokal (dieselbe Siedlung bzw. derselbe Dungeon).

### 4.2 Varianten G1–G7 und Empfehlung

| Variante | Urteil [V] |
|---|---|
| G1 vollständig handgeschriebene Welt | verwerfen als Ziel (Aufwand, widerspricht „blank space“, viel ungenutzter Inhalt) |
| G2 grobe kanonische Geografie + organische lokale Orte | **Grundlage** |
| G3 hierarchische Regionen mit festen Beziehungen | **übernehmen** (nutzt vorhandene Ortsart `region`) |
| G4 prozedurale Ergänzungen | nur als **Autorenwerkzeug**, nie zur Laufzeit für Wertvolles (G1-B) |
| G5 schematische Weltkarte | **als Autorenartefakt**; im Spiel nur Projektion aus Spielerwissen (UI-I1) |
| G6 organisch wachsender Ortsgraph | **übernehmen** als Wachstumsmechanik |
| G7 Entfernungs-/Reisezeitmodell | **Wegstufen W0–W5** statt Kilometern |

**Empfehlung:** Hybrid „Gerüst + Wachstum“ (G2 + G3 + G6 + G7b). Nutzerentscheidung **I-G1**.

### 4.3 Wegstufen statt Kilometerbürokratie

| Stufe | Bezeichnung | Zu Fuß | Kanonischer Anker |
|---|---|---|---|
| W0 | nebenan | 5–20 Min. | Engine-Untergrenze 15 Min. |
| W1 | Umland | 1–2½ Std. | Old Crown: eine Reitstunde |
| W2 | Halbtag | 3–5 Std. | Mossback: halber Tagesmarsch; Glimmerdeep: Morgenmarsch |
| W3 | Tagesreise | ein Marschtag | Nachbarstädte |
| W4 | mehrtägig | 2–4 Tage | „wenige Tage“ |
| W5 | Fernreise | 1–3 Wochen | „Wochen“ durch ein Königreich |

Modifikatoren (Reittier, Wagen, Flussboot, Gelände) bleiben **Richtwerte für Autoren und Narrator**, keine Formel. Eine einmal festgelegte Stufe gilt für **Hin- und Rückweg**; Abweichungen nur mit gebuchter Ursache (Hochwasser, Umweg, Verfolgung). Nutzerentscheidung **I-G5**.

### 4.4 Regionen, Wege, Grenzen, Siedlungsverteilung

- **Landschaft** (Ortsart `region`) als kleinste wahrgenommene Gegend: Form, Leitmerkmale, Gefahrenfenster, typische Populationen, Wege, Grenzen, Kulturfarbe.
- **Wegkante** mit Stufe, Wegart, 0–3 Wegmarken, Übergang (Furt/Fähre/Brücke/Pass); kanonische Kanten nur für Hauptwege, organische entstehen bei der ersten Reise.
- **Wegarten:** Königsstraße, Handelsweg, Fahrspur, Saumpfad, Treidelpfad/Fluss, Grenz-/Schmugglerweg, Pilgerweg – jeweils mit Reisebedingungen und Erzählsaat.
- **Übergänge** (Furt, Fähre, Brücke, Pass, Grenzstein) als Stätten mit Funktion und ideale Durchgangsorte (Fachplan B 1A).
- **Grenzen:** zwischen Menschenreichen (Zoll, Rechtsbräuche), zu Monsterreichen (**Grenzwesen statt Front**: Eidsteine, Passierrechte, Zwischenfälle unterhalb eines Krieges), innere Grenzen (Lehen, Tempelland, Akademieland), Naturgrenzen.
- **Siedlungsverteilung** nach Zentrale-Orte-Logik: Weiler W1, Dörfer W1–W2, Marktflecken W2–W3, Städte W3–W4, Hauptstadt W4–W5; **abgelegene Dörfer** ohne Gilde sind der wichtigste organische Inhalt (private Arbeit, Gerüchte aus erster Hand).
- **Ruinen** entstehen aus Ursachen (Krieg, Seuche, verlagerter Handel, Manawandel, Herrscherwechsel, Monsterdruck); die meisten sind gewöhnliche Orte, wenige Weltanker oder Dungeons.
- **Konsistente Wegbeschreibung** (Narratorleitlinie): Richtung + Wegmarke + Alltagsdauer; einmal Gesagtes bleibt; keine Kilometer; Ortskundige können sich irren (Hörensagen).

### 4.5 Beispielregionen [V]

| Region | Reich | Kanonischer Kern | Vorschlag (Arbeitsnamen) |
|---|---|---|---|
| **R1 Aschbrückenmark** | Duskreach | Ashbridge; Mossback halber Tag östlich | Steinbrücke über einen Fluss, Steinbruchhügel, Mischwald [B Thornfell], Heide mit Steinkreisen [B Cairn Hollow], Brandgärten [B Ashen Orchards], Königsstraße nach Blackgate (W4) |
| **R2 Erlenwachtal** | Valedorn | Alderwatch; Old Crown eine Reitstunde westlich | Flusstal mit Erlenbruch, Mühlendörfer, verlassene „Old Crown Road“, Furt mit Fährhaus, Königsstraße nach Crownheart (W4) |
| **R3 Glasseeland** | Caelreth | Glassmere; Glimmerdeep Morgenmarsch nördlich | Seestadt mit Kristallschliff, Quellhügel mit Kristalladern, Fischer- und Sandweiler, Rodungsweg zum Waldsaum (W4) |
| **R4 Glutmark** | Duskreach ↔ Dominion | Ostmarken gegenüber dem Dominion | Garnisonsdörfer → Eidsteine → Grenzmarkt → Schwefel-/Obsidianlager; Gefahr steigt ostwärts |
| **R5 Waldsaum** | Caelreth ↔ Court | Westgrenze zum Court | Rodungsdörfer → Grenzhaine mit Sammelrechten → Gelehrtenposten → alter Wald nur mit Geleit |

### 4.6 Ausdrücklich nicht vorgeschlagen

Keine automatische Reise, keine Schnellreise, keine Spielerlenkung; keine Kilometerkarte, kein Pathfinding; keine laufzeitprozeduralen Ruinen mit Raumnavigation außerhalb echter Dungeons; keine Spoiler unbekannter Orte; keine Änderung an Einstiegsdungeons, PULSE-Chancen oder Kampfwerten.

---

## 5. Siedlungen mit eigener Identität

Ausführlich: [Beleg 03](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/03_SIEDLUNGSBAUKASTEN.md)

### 5.1 Vom G-K2-Ansatz zum Baukasten

Bestätigt ist (ENT-155, ENT-185): feste Eigenart je Siedlung (`specialty`, `custom`, `landmark`, `trades`, `specialists`), Inhaltssiedlungen handgeschrieben, organische aus kleinem Katalog per Seed, Zeile in `SETTLEMENT LIFE` beim ersten Besuch, keine gebuchten NPCs/Waren/Preise. Forschung I ergänzt:

| Baustein | Inhalt | Art |
|---|---|---|
| **Siedlungskarte** | Zweck, Lage, Größe, Herrschaft, Wirtschaft, Spezialität, Brauch, Wahrzeichen, Druck, Textur, Haltung zu Abenteurern, Verbindungen, Lehrperson, Gerüchtekeime, Fest, Konflikt, Abenteuerkeime | L/C/EP |
| **Mindestumfang** | Zweck + Spezialität + Wahrzeichen oder Brauch + ein Druck (≈ G-K2-Zeile) | EP |
| **Zehn Siedlungsarten** | Dorf, Kleinstadt, Handelsstadt, Grenzstadt, Bergbausiedlung, Hafenstadt (Fluss/See; Meer nur am fernen Rand), Akademiestadt, religiöses Zentrum, landwirtschaftliche Region, Siedlungen der Monsterreiche – jeweils mit Gewerben, Problemen, NPCs, Architektur, Bräuchen, Handel, Gerüchten, Festen, Konflikten, Abenteuern, Lehrpersonen | L |
| **Zwölf Gesellschaftsformen** | Grundherrschaft, freie Stadt, Krondomäne, Tempelland, Akademieland, Garnisonsort, Kompanieort, Freibauern, Sippen, Grenzmarkt unter Vertrag, Linienhalt des Dominion, Hof-Hain des Court – mit Spielwirkung für Alaric | L/N |
| **Reichsfarbe** | dieselbe Art in Valedorn, Caelreth, Duskreach (Baustoff, Klang, Autorität, Rang, Gilde, Begrüßung, Speise, Furcht) | L |
| **Zwölf Differenzhebel** | Klang, Geruch, Licht, Begrüßung, Preisgespräch, Waffen, Rang/Gilde, Ortswort, Kleidung, Zeitrhythmus, Tabu, Stolz – höchstens zwei je Szene | N |
| **Katalog O-G12-A** | je 16 Spezialitäten, Bräuche, Wahrzeichen als englische Narratorzeilen, gewichtet nach Reich/Landschaft; stabil, ergänzbar, Etabliertes geht vor | EP |
| **Viertel** (WELT-13) | Rahmen nach Größe ohne feste Viertelzahl; „Hafen“ nur am Fluss/See | E0/N |

### 5.2 Wie Siedlungen sich ohne neue Mechanik unterscheiden

Die Engine unterscheidet heute nur Größe und Gewerbe. Der stärkste Hebel ohne Code ist **Konsistenz**: dieselben zwei, drei Merkmale bei jedem Besuch, aus der Eigenart abgeleitet, plus eine **Haltung** gegenüber Abenteurern und Gilde, die sich in Dialogen zeigt. Mechanische Unterschiede (Sortiment, Spezialisten, Kalender) kommen über bereits bestätigte Wege (E C2, G-M3/G-M5, WELT-21) – nicht über neue Systeme.

### 5.3 Vorschläge für die acht Inhaltssiedlungen [V]

| Ort | Spezialität | Brauch | Wahrzeichen |
|---|---|---|---|
| Alderwatch | Erlenholz für Mühlräder und Flusspfähle, dunkel gefärbtes Tuch | Tempelwächter läuten abends das Westtor zu | alter Westturm, älter als die Mauern |
| Glassmere | Kristall- und Linsenschliff für die Akademien | Laternen auf dem See nach Vollmond | Observatoriumskuppel über dem See |
| Ashbridge | Monsterhäute, Knochenleim für Waffenschmiede | Jäger berühren den verkohlten Balken der Brücke | Steinbrücke mit verkohltem Balken |
| Crownheart | Münze der Krone, Hospize der Heilerorden | Bittschriften an jedem siebten Tag öffentlich verlesen | Glockentürme über dem Flusshafen |
| Asterhall | Archive, Skill-Stone-Börse | Erstlingsschrift einen Monat zur Disputation an der Hallentür | sternengedeckte Kollegienhalle |
| Blackgate | Waffenkammern, Gericht für Söldnerverträge | das schwarze Tor schließt nur, wenn die Ostfeuer brennen | schwarzes Eisentor |
| Cinder Throne | Obsidian-, Schwefel- und Schuppenhandel unter Eid | Gasteid auf einem warmen Stein | Thronhalle in einer ruhenden Caldera |
| Thornheart | Hainrat der Linien | Gäste tragen einen Dorn als Friedenszeichen | lebende Halle aus Dorn und Urbäumen |

Nutzerentscheidung **I-S1** (übernehmen, überarbeiten, verwerfen).

---

## 6. Reiche, Kulturen und Gesellschaften

Ausführlich: [Beleg 04](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/04_REICHE_UND_KULTUREN.md)

### 6.1 Gestaltungsrichtungen je Reich

| Reich | Zu vermeidendes Klischee | Richtungen | Empfehlung [V] |
|---|---|---|---|
| **Valedorn Crown** | strahlendes bzw. dekadentes Zentralreich | V-A Reich der verbrieften Rechte · V-B Reich der Häuser · V-C Reich von Straße und Strom | V-A als Grundton; V-B Hauptstadt/Adel; V-C Flussstädte |
| **Caelreth** | Zaubererreich, Elfenbeinturm | C-A Gelehrtenstände unter der Krone · C-B Häuser des Wissens · C-C Grenzgelehrte | C-A + C-B als Spannung in den Städten; C-C im Westen; Land bäuerlich-skeptisch |
| **Duskreach** | Grimdark-Hölle | D-A Mark der Verträge · D-B Garnisonsreich · D-C Gemeine Mark | D-A als Ordnung; D-B Blackgate/Ostforts; D-C Moor und Hügel |
| **Ashen Scale Dominion** | böses Drachenimperium | A-A Eidgeflecht · A-B Hortwirtschaft · A-C Gedächtnisherrschaft | A-A als Ordnung; A-C als Konfliktquelle; A-B gedämpft |
| **Verdant Fang Court** | edler Wilder, kopierter Feenhof | F-A Revierordnung · F-B Herausforderungshof · F-C Pflichten des Waldes | F-A Grundordnung; F-C für Menschen; F-B selten und später |

Nutzerentscheidung **I-K1**.

### 6.2 Aspekte je Reich

Für jedes Reich beschreibt Beleg 04 politische Organisation, Adel und lokale Autorität, Religion und Magie, Handel und Handwerk, Verhältnis zur Gilde, Stellung von Abenteurern, Auffassung von Macht und Rang, Traditionen und Ausbildung, Umgang mit Monstern und Teilkulturen. Kurzvergleich:

| Aspekt | Valedorn | Caelreth | Duskreach | Dominion | Court |
|---|---|---|---|---|---|
| Rang bedeutet | Zugang zu Patronage | wenig ohne Wissen | Schutz | Herrschaftsgrund | Verhandlungsmasse |
| Gilde ist | geordnete Partnerin | Rivalin bei Rechten | Lebensader | Gast an Grenzmärkten | fern |
| Abenteurer sind | ehrbar, wenn registriert | nützliche Sammler | umworben und verantwortlich | Söldner der Linien (möglich) | Gäste mit Pflichten |
| Monster sind | verwaltetes Wild | Studienobjekte | tägliches Management | Untertanen, Herden, Herren | Mitbewohner, Linien |
| Garantie | Siegel | Zeugnis | Wort und Bürge | Eid | Pakt |

### 6.3 Sichtbarkeit in Begegnungen, Dialogen, Diensten, Abenteuern

Erste Begegnung (Herkunft – Bildung – Nutzen – Rang/Eid – Absicht/Pflicht), Anrede, Dienstleistung (Aushang – Gutachten – Feilschen – Eidzeugen – Gefallen), Garantie, Beleidigung und typische Bitten an Abenteurer unterscheiden die Kulturen spürbar. Alles ist **Erzählung**; Folgen laufen über vorhandene Wege (Haltungsnotizen C, Gerüchte B 3A, gebuchte Absprachen). Keine Ruf- oder Haltungszahl (ENT-09, ENT-20).

### 6.4 Die Gilde als transnationale Kultur

Gleiche Ränge und Theke überall, regionale Prägung (Verwaltung – Probenhandel – Front), vorgeschlagenes Brauchtum (Totenbuch, Plakettenbrauch, Novizenpreis in der Hallenschenke) ohne Mechanik; Gildenrecht kollidiert mit örtlichem Recht (Lizenzen, Jagdrecht) als Quelle gewaltfreier Konflikte.

### 6.5 Keine politische Hintergrundsimulation

Reiche sind Weltlage mit Spannungen. Änderungen nur durch Nutzerentscheidung (Kanon) oder tatsächlich gebuchte Vorgänge im Spiel (ENT-08, ENT-66). Kleinere Herrschaften werden nicht vorab gefüllt (I-K3).

---

## 7. Monsterökologie und intelligente Monster

Ausführlich: [Beleg 05](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · Ökologische Zahlen: [Beleg 09b](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md) §4

### 7.1 Ist-Zustand [P]

Die Lore ist ökologisch reif (Monster = natürliche Populationen, nicht feindlich, Sapienz getrennt), die Mechanik koppelt Sapienz an die Entitätsart: **`sapient = e.kind !== 'creature'`** (`src/v4/envelope.js` Z. 37), Kapitulation und Verhandlung nur für Personen (`src/v4/surrender.js` Z. 7–9). Temperament je Körperplan ist eine Tendenz, die die Geschichte mit Ursache überstimmen darf; große Herden scheuer Tiere sind Hintergrund. Außerhalb von Dungeons gab es in allen natürlichen Läufen nur Normaltypen. Im Lorebook gibt es **keinen Eintrag zu Untoten oder Geistern** (nur „undead catacombs“ als Dungeonthema).

### 7.2 Sieben getrennte Ebenen

| Ebene | Frage | Heute bestimmt durch |
|---|---|---|
| Körperplan | Mit welchen Werten kämpft der Körper? | Engine (19 Anker) |
| In-world-Spezies | Was ist es, wo lebt es, wovon? | Erzählung, Population |
| Intelligenz/Sapienz | Was versteht, plant, sagt es? | implizit über Entitätsart |
| Persönlichkeit | Wie ist dieses Individuum? | Narrator (Personen: E3-Anker) |
| Gesellschaft | allein, Rudel, Bau, Gemeinwesen? | Erzählung, Dungeon-Slots |
| Tatsächliche Feindschaft | Will es jetzt kämpfen – warum? | Gewaltregeln + Erzählung |
| Mechanische Gefährlichkeit | Wie gefährlich ist es messbar? | Engine (Level, Rang, Elite/Boss) |

**Regel [V]:** Keine Ebene folgt aus einer anderen. „Feind“ ist eine Situation, keine Art.

### 7.3 Ökologie, Sapienz und Begegnungsoptionen

- **Ökologische Leitbilder** (§3.3) mit belastbaren Größenordnungen: rund 10 % Energieübertrag je Nahrungsstufe, ein Kilogramm Fleischfresser braucht grob hundert Kilogramm Beute; Wolfsrudel beanspruchen typischerweise hunderte Quadratkilometer, Braunbären und Großkatzen ähnlich große Gebiete (Beleg 09). Folge: **Ein hochrangiger Räuber ist ein Landschaftsthema, keine Wegrandbegegnung**; Seltenheit braucht keinen Würfel.
- **Sapienzstufen** S0 Instinkt · S1 tierische Klugheit · S2 soziales Verständnis · S3 Verständigung · S4 sapientes Individuum · S5 Gemeinwesen · S∞ uralte Geister – als Lore der Art, keine Zahl im Spielzustand.
- **Situationsmotive** (Hunger, Brut, Revier, Verletzung, Neugier, Mana, Auftrag, Gelegenheit, Bindung) mit lesbaren Zeichen und gewaltfreien Ausgängen.
- **Optionen:** Kämpfen, Fliehen, Ausweichen, Beobachten, gegenseitige Duldung, Einschüchtern/Vertreiben, Füttern/Ködern sind **heute** möglich; Handel und Verhandlung mit sapienten Monstern **nicht** (nur Personen).

### 7.4 Kategorien (Katalog in Beleg 05 §6)

Gewöhnliche Tiere · manageprägte Tiere (Grundart + Merkmal als Beschreibung, Rang aus dem Gebiet) · Populationen (Gegenden mit Bestand) · Rudel und Herden · Einzelgänger · territoriale Tiere (warnen vor dem Angriff) · intelligente Monster allgemein · **Goblingesellschaften** (Bau, Außenposten, Räuberbande, Händlersippe, Söldnertrupp, Aasgänger, Kobold-Eidgruppe) · **Oger** (Einzelgänger, Zoll, Kraft gegen Essen) · **Untote** (haben Ursachen, vermehren sich nicht, gewaltfreie Lösung über die Ursache) · **Geister** (Orts-, Toten-, Irrlicht-, Wald-, Manageister; nicht automatisch feindlich) · Insektenstaaten, Schleime, Wasserräuber, Panzertiere, Raubvögel · **Monsterreiche** mit eigenen Sapienzformen (Dominion: Ahnen, Linienherren, Kobolde, Drakes; Court: Linienälteste, Vertreter, Waldgeister, Waldtiere).

Natürliche Läufe führen Ghule als F-Jagd in Gräberfeldern aller drei Städte (9 Läufe), der Kanon setzt Ghule tief in Old Crown. Die Ursachenregel für Untote erklärt beides: **Aasghule an schlecht bestatteten Armen- und Schlachtfeldern (F), alte Gruftghule in gebundenen Grüften (E)**.

### 7.5 Die einzige technische Lücke für intelligente Monster

| Option | Inhalt | Art | Empfehlung [V] |
|---|---|---|---|
| Narratorführung + Artkarten | Gespräch, Warnung, Rückzug erzählbar; Artkarte nennt Gründe gegen Kampf | N + L | **sofort** |
| **M-S1** | `sapience` an Population oder Dungeon-Slot; Engine liest es für Gewaltregeln und Verhandlungsberechtigung (= Monsteranalyse **C1**) | EN klein–mittel | bei natürlichem Bedarf |
| **M-S2** | `negotiators` auch für sapiente Kreaturen (S4+), gleiche Regeln wie Personen | EN mittel | mit M-S1 |
| M-S3 | sapiente Monster als Personen mit Körperplan-Werteblatt | EN groß | nur bei klarem Bedarf |
| M-S4 | organische Persönlichkeitsanker für sapiente Kreaturen (= **C4**) | EN klein | später |

**Keine Änderung bestehender Kampfwerte**, keine Moral- oder Temperamentzahl (ENT-22/28), kein Nemesis, keine Ökosimulation. Eine **logistische Bestandserholung aus gebuchten Abschüssen** (externe Anregung, Beleg 09b §4.2) wird **nicht empfohlen**: Sie wäre eine neue Bestandsmechanik gegen die Linie von ENT-22 und ENT-65. Nutzerentscheidung **I-M1**.

---

## 8. Dungeonidentität und besondere Orte

Ausführlich: [Beleg 06](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/06_DUNGEONS_UND_BESONDERE_ORTE.md) · Planungsgrundlage E: [Beleg 12 §(f)](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/12_EXTRAKTION_FACHPLAENE_B_BIS_E.md)

### 8.1 Abgrenzung

| | Echter Living Dungeon | Weltanker-Fundstätte | Gewöhnlicher Ort | Habitat |
|---|---|---|---|---|
| Tor, Kapazität, Gesellschaften, Ebenen, Reset | ja | nein | nein | nein |
| Begegnungen | feste Slots je Ebene und Zyklus | optional ein Wächter | was die Erzählung zeigt | Population |
| Wiederkehr | Reset, Ressourcen, Räumung | **einmalig** | Anlass | Jagd |
| Beute | normale + Sonderbelohnung | fester Inhalt ≤ superior | erzählte Funde | Körperbeute |

**Faustregel:** Ein Ort wird nur dann ein echter Dungeon, wenn eine **dauernde Ursache** Wesen und Ressourcen immer wieder hervorbringt und wiederholte Besuche spielerisch tragen. Einmaliges ist eine Fundstätte, Alltägliches bleibt ein gewöhnlicher Ort.

### 8.2 Bindender Rahmen

Neue anspruchsvollere Etagen zuerst in **neuen eigenständigen Dungeons** (ENT-162); schwere Körperpläne als **Wächter** (ENT-163); **überwiegend 1–2 gleichzeitige Gegner** je Abschnitt (ENT-165); **gelegentlich Nahkampfgefolge**, Fernkampf später nach Ökologie (ENT-167, ENT-190); Spannen F_K/F_H/F_HH nur als **experimentelle Ausgangswerte** (ENT-166); obere E-Dungeons zurückgestellt, keine D+-Inhalte (ENT-187); keine erzwungenen rastlosen Ketten (ENT-188); keine Seitenkammern (ENT-30); Gründungsmerkmale und `public: false` nur in neuen Dungeons (ENT-151); **Einstiegsdungeons unverändert** (ENT-101, GPT-G-03). Technische Voraussetzung für gemischte Begegnungen: Slotbindung aller Mitglieder (GPT-EV2-04), heute wird der Körperplan aus der Artbezeichnung gelesen.

### 8.3 Identitätskarte und Schauplatzkatalog

Die Identitätskarte ergänzt den vorhandenen `lore.json`-Dungeoneintrag um **Herkunft, Ökologie, Gründungsmerkmal, Begegnungsgestaltung, Umweltgefahren, Entdeckung, besondere Gegenstände, Lehrquellen, freiwillige Abenteuer und Wiederkehrgründe**. Der Katalog (Beleg 06 §4) beschreibt vergessene Festungen, magische Bergwerke, überflutete Tempel, alte Akademien, Monsterkolonien, organische Höhlensysteme (bewusst nicht „Living Dungeon“ genannt), Grabstätten, verlassene Städte, Naturheiligtümer, Ruinen früherer Kulturen sowie im Kurzkatalog Spinnennest, Raubtierschlucht, Goblinfestung, Banditenversteck (Personen, keine Slots), Wachturmruine, Moorabtei, Salzhöhle, Schleusenwerk, Schlachtfeld, Unterstadt, Glutspalten (E später), Wurzelkathedrale (E später), Konstruktgewölbe (**neuer Körperplan nötig**) und Drachenheiligtum (D+, fern).

### 8.4 Ausgearbeitete Dungeonvorschläge

Alle **[V]**, Arbeitsnamen, neue eigenständige Inhalte, nur vorhandene Körperpläne. Spannen sind die **V2-Ausgangswerte, kein Beschluss**; ihre Übernahme verlangt die Kalibrierung und Abnahme nach Fachplan E.

| | **D1 Howling Cleft** | **D2 Scarp Hold** | **D3 Bellwater Crypt** | **D4 Singing Seam** |
|---|---|---|---|---|
| Muster | V2 „Wolfsklamm“ | V2 „Goblinfeste K2“ | V2 „Gruft K2“ | magisches Bergwerk (eigener Vorschlag) |
| Region | R1, jenseits des Nordostwalds (W3 von Ashbridge) | R1/R4, verlassene Grenzfestung über den Steinbruchhügeln | R2, versunkener Flusstempel unterhalb der Furt | R3, stillgelegte Kristallader in den Quellhügeln |
| Herkunft | warme Manaquelle zieht Wild an | Grenzfort eines alten Krieges; Goblins zogen ein, „the summer the goblins came down“ (natürlicher Kandidat, Beleg 10) | Tempel versank, als der Fluss seinen Lauf änderte; gestörte Totenriten (Legende L5) | Akademie schloss die Ader nach einem Einsturz |
| Ökologie | Quelle → Beute → Räuber; nach Zerschlagung zieht ein neues Rudel nach | Kriegsbande eines Baus mit Schamanen-Trupp; Junge im Hinterhof (natürliches Detail, Beleg 10) | ertrunkene, ungeweihte Tote; Ghule als Aasfresser; Geist der Glöcknerin | Kristallkäfer weiden, Mineralschleime räumen, Panzerschildkröte im Hauptstollen |
| Ebene 1 (F_K, exp.) | Rudel (wolf 1–2) · Keiler (boar 1) · Luchs (feline 1) · **Wächter Bärin** (bear) · **Boss Leitwolf** + 1 Wolf (SHORT) | Späher (goblin 1–2) · Trupp (goblin 1 + goblin_shaman LONG) · Krieger (goblin 1–2) · **Wächter Häuptling** · **Boss Kriegsherr** + Leibwache (goblin, SHORT) | Gebeine (skeleton 1–2) · Ghule (ghoul 1–2) · Skelett + Totengeist (spirit LONG) · Ghul (1) · **Boss Gruftherr** (ghoul) + 1 Skelett (SHORT) | Käfer (arthropod 1–2) · Schleime (slime 1–2) · **Wächter Panzerschildkröte** (armored_beast) · **Boss Aderkönigin** (arthropod) |
| Ebene 2 (F_H, exp.) | wie E1, Luchse 1–2, Boss ohne Gefolge | wie E1, Krieger 1–2 + Schamane nur im Trupp | wie E1, Geist nur im Abschnitt, nie beim Boss | optional, nach Bewährung |
| Gründungsmerkmal | `signature_reward`: Leathers (superior) aus dem Pelz des Leitwolfs | `lore`: Wachbuch der alten Besatzung · `signature_reward`: Speer des Kriegsherrn (superior) | `lore`: Brief der Heilerin (Legendenspur L5) | `resource`: Aderkern (seltenes Material) |
| Entdeckung | `public: false`; Hirtengeschichten von verlorenem Vieh, Heulen als Spur, Umlandsuche | Gildenwissen nach Goblinüberfällen; Ruine von der Straße sichtbar | Fischer hören Glocken; Archiv der Wächter | Akademieakten (Gebühr), Studentengerüchte |
| Gegenstände/Lehre | Pelze, Fänge | Waffen der alten Besatzung (gewöhnlich) | Grabbeigaben (Eigentum der Toten, Weltfolge) | Kristallsplitter |
| Freiwillige Abenteuer | Hirten schützen statt Rudel ausrotten | Gefangene befreien; Verhandlung mit dem Bau (erst mit M-S2 mechanisch) | Totenruhe wiederherstellen (Bestattung) | Verschüttete Notizen bergen |
| Wiederkehr | Quelle zieht immer neu Tiere an (Reset) | Bau schickt neue Krieger (Reset) | Bindung bleibt bis zur Weihe (Reset; Ende nur nach I-D2) | Kristall wächst nach (Ressource) |
| Besondere Prüfpunkte | Bär nie als Boss (V2: Warrior 0 %) | Fernkampf nur im Trupp; Ressourcenetage | Warrior gefordert; Geist nur im Abschnitt | schwerer Wächter, leichter Boss (ENT-163) |

Weitere Kandidaten für später: **Cinder Watch** (R4, eidgebundene Skelettbesatzung, E – zurückgestellt nach ENT-187) und eine **Moorabtei** (Duskreach, Irrlichter und Skelette). Nutzerentscheidung **I-D1** (welche zuerst), **I-D2** (darf ein Dungeon durch eine gewaltfreie Lösung enden), **I-D3** (Lore-Vertiefung der Einstiegsdungeons ohne Mechanik).

---

## 9. Legenden und historische Kontinuität

Ausführlich: [Beleg 07](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md)

### 9.1 Modell

**Weltwahrheit** (geheimer Fakt; darf fehlen = unauflösbar) · **Überlieferungen** mit Trägern (Personen, Rollen, Dokumente, Kulturen) und Wahrheitsgrad wahr/teilweise/falsch/unbekannt, gebucht als Claim `suspects` · **Überreste** als gewöhnliche Weltanker · **Spuren** als Einladungen · **Erkenntnis** über LEARN (D3) mit Tat. Die Engine verfälscht nie (ENT-20); Widersprüche entstehen aus Trägern. Keine Pflichtkette (ENT-159), keine Hauptquest (ENT-02).

### 9.2 Kategorien

Historische Abenteurer · vergessene Meister · gefallene Helden · legendäre Monster · frühere Kriege · verschwundene Kulturen (regional, keine universelle Vorläuferzivilisation) · alte Techniken · verlorene Gegenstände · unvollständige Überlieferungen · widersprüchliche Legenden – je mit Gestaltungsmuster, Überresten und Spielertrag (Beleg 07 §3).

### 9.3 Beispiellegenden

| # | Legende | Reich(e) | Kern | Wahrheit | Ertrag |
|---|---|---|---|---|---|
| L0 | **Der Hohle König** (Ausbau des G-Beispiels) | Duskreach | verraten vom eigenen Bannerträger, dessen Familie heute angesehen ist | auflösbar | Wissen, Erbstück, moralische Wahl |
| L1 | **Die Asche der Brücke** | Duskreach ↔ Dominion | Verteidiger brannten die Brücke gegen Flüchtlinge unter Dominion-Schutz; Herkunft des Namens unauflösbar | teilweise | Wissen, Grenzkultur |
| L2 | **Die Kompanie vom Grauen Furt** | Valedorn/Duskreach | Gildenkompanie vor 60 Jahren vermisst; Anführerin gebunden; ein Überlebender (E-Rang, ~90 Jahre) lebt als Einsiedler | auflösbar | Meister mit persönlicher Bedingung, Bestattung |
| L3 | **Die Schule ohne Dach** | Caelreth | Hügelmeister lehrten mit einem Quellgeist; ein Magierhaus stahl die Technik | auflösbar | legitime Lernquelle, Wahl wem man es sagt |
| L4 | **Die Glutmutter** | Duskreach ↔ Dominion | Drachin zog unter Eid fort, wurde nicht erschlagen | auflösbar | Wissen, seltenes Material |
| L5 | **Die stillen Glocken** | Valedorn | Heilerin starb an einer Seelenrückführung; Glocke im versunkenen Tempel | auflösbar | Wissen, Rückgabe an einen Orden |
| L6 | **Die Dornenbotin** | Caelreth ↔ Court | zwei Paktfassungen, ein Wort Unterschied | **unauflösbar** | Wissen über den Widerspruch |

Legenden zuerst als **Überlieferungs-Lore ohne Wahrheit** (L + N), die Wahrheit erst mit G-L2/D3 im Weltbestand. Nutzerentscheidung **I-L1**, Auswahl **I-L2**.

---

## 10. Inhaltliche Vielfalt ohne unnötige Engineänderungen

Ausführlich: [Beleg 08](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/08_CONTENTBAUKASTEN_UND_SCHEMATA.md)

### 10.1 Sechs Umsetzungsarten

| Art | Was | Beispiel aus dieser Forschung |
|---|---|---|
| **L** reine Lore | Lorebook-Text, schlüsselwortgetriggert | Kulturkarten, Artkarten, Legenden-Überlieferungen, Namenskonventionen |
| **N** Narratorführung | Vertragsregel oder Anlasszeile | Wegbeschreibung, Kulturhebel, „Feind ist Situation“, Fernblick-Regel |
| **C** Content in vorhandenen Feldern | `content/*.json`, das die Engine heute liest | neue Dungeons im vorhandenen `living`-Format, Habitate nach Landschaft |
| **E0** vorhandene Engine | ohne Codeänderung nutzbar | Populationen, Gefahrenfenster, Features, Suche, Wissen mit Quelle, Temperament als Tendenz |
| **EP** bestätigte geplante Mechanik | Fachpläne B–G, Nutzer bestätigt | G-K2, O-G12-A, G-M1/M3/M5/M6, G-L2, E2, B 3A, D3 LEARN, WELT-21 |
| **EN** wirklich neu | kein Fachplan deckt es ab | Landschaftszuordnung, Wegkanten mit Stufe, M-S1/M-S2 |

### 10.2 Zuordnung (Kurzform)

Von den rund dreißig Vorschlägen dieser Forschung sind etwa **die Hälfte L/N/C**, rund ein Drittel **EP** (bereits bestätigt) und nur **drei EN-Bausteine**: Landschaftszuordnung organischer Orte (klein), Wegkanten mit Wegstufe (mittel) und M-S1/M-S2 (klein bis mittel). Ein vierter, ein Dungeon-Endstatus (I-D2), wird nicht empfohlen. Die Prompt-Hygiene (§10.4) ist eine kleine Textänderung im Produktcode, keine neue Mechanik. Die vollständige Tabelle mit Datenort, Abhängigkeit und Kontextkosten steht in Beleg 08 §2.

### 10.3 Saatgut statt Drehbuch

1. Bedingungen statt Begegnungslisten. 2. Höchstens drei Saaten je Ort. 3. Jede Saat hat eine Ursache. 4. Keine Pflichtverknüpfung. 5. Content darf leer sein. 6. Narratorfreiheit bleibt Standard. 7. Etabliertes geht vor Katalog. 8. Besonderer Wert nur über Weltanker. Damit wird die Welt vielfältig, ohne eine Liste vorgegebener Begegnungen, die die Erzählfreiheit einschränkt.

### 10.4 Prompt-Hygiene: Beispielsätze werden Weltinhalt

Der Zensus zeigt, dass konkrete Beispielsätze in Engine-Prompts als Weltinhalt wiederkehren (Reed Flats, bog strider, Sister Maren, Fenwick, Gretha at Thornhollow) – in Reichen, in die sie nicht gehören. **Vorschlag [V]:** Beispiele in Generator- und Planner-Prompts durch neutrale Platzhalter ersetzen oder deterministisch aus reichspassenden Namensvorräten wählen. Das ist eine kleine Prompttext-Änderung im Produktcode (keine neue Mechanik), aber ein eigener Auftrag. Paket **I-P0**.

### 10.5 Namensvorrat und Namensversprechen

Gegen Namensmonotonie (Brenna, Tam, Harl …) helfen **Namenskonventionen je Reich als Lore** (Beleg 04 §11) und ein **Namensversprechen** für Orte: Ein Grundwort muss geografisch stimmen (ein *-ford* braucht eine Furt, ein *-mere* einen See). Eine Narratorregel „keinen Vornamen einer bekannten Person für eine neue Person derselben Kampagne“ ist N; eine Engine-Prüfung wäre EN (klein) und erst bei Bedarf sinnvoll.

### 10.6 Schemata und Prüfung

Schemata für Landschaft, Wegkante, Siedlungseigenart, Kulturkarte, Artkarte, Dungeon-Identitätskarte, Legende und Inhaltspaket liegen als gültige Beispieldateien vor ([`schemata/`](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/schemata/)). Das Prüfskript `skripte/i02_schemata_pruefen.py` lehnt unbekannte Körperpläne, Ränge über E, Qualität über superior, berührte Bestandsorte und Einstiegsdungeons ab (Rot/Grün-Probe ausgeführt: 8/8 grün, Negativbeispiel mit 7 Fehlern rot).

---

## 11. Externe Inspirationsforschung

Ausführlich: [Beleg 09](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09_EXTERNE_INSPIRATION_UND_QUELLEN.md) mit Synthese, Abgleich und Quellenführer. Dazu kommen zwei Teilberichte:
- [09a](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09a_EXTERN_SPIELE_TABLETOP_FIKTION.md): Spiele, Tabletop, Progression Fantasy und Romane; 73 Quellen.
- [09b](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md): Weltbau-Methoden, prozedurale Welten, historische Siedlungs- und Handelsstrukturen, Ökologie und Untotenfolklore; 75 Quellen.

Ausgewertet wurden Gestaltungsprinzipien, keine geschützten Welten, Figuren oder Loretexte. Konzepte, die Forschung G und B schon behandeln, sind nur referenziert, etwa Caves of Qud, die Feldbosse in Elden Ring, Gerüchtetabellen, Hexcrawl und Storylets.

**Befund:** Die externen Quellen bestätigen die Leitbilder aus §3 und liefern Zahlen, Prüfregeln und Grenzen dazu. Was den Leitplanken widerspricht, ist ausdrücklich als „vermeiden“ markiert, etwa Bestandsfunktionen, Zeitdruck, Fraktionszüge und Generatoren zur Laufzeit.

| Prinzip (Beleg 09 §2) | Stärkste Vorbilder | Folge für Avereth [V] |
|---|---|---|
| Wenige lesbare Merkmale statt Vollmodell (X1) | SWN-Tags, McDowall, Compton | Siedlungskarte mit Mindestumfang; zwei Leitmerkmale je Reich |
| Jeder Ort hat einen Grund (X2) | Kingdom Come: Deliverance, Siedlungskeime, Christaller | Modul „Zweck“, neu „Ortsrecht“; Namensversprechen |
| Kultur als Haltung zum gemeinsamen System; keine Monokultur (X3, X4) | Earthsea, Hobb, Dune, Brennan, Elliott | Kulturkarte mit `on_death` und `on_learning`; Regel zur Gegenfigur |
| Plausible Distanz und Dichte; Reise als Inhalt (X5, X6) | ORBIS, mittelalterliches Marktrecht, Pointcrawl, Dragon's Dogma 2 | Wegstufen, Drittel-Tag-Kulisse, Übergänge als Orte |
| Seltenheit hat ökologische Gründe, Feindschaft hängt von der Lage ab, Untote haben eine Ursache (X7–X9) | ökologische Pyramide, Reviere, Monsterkontext im OSR, Folklore | Ö1–Ö8, Artkarte, „Ursache – Bindung – Lösung“ |
| Wissen über mehrere Wege, Nähe statt Zeit, Überlieferung mit Perspektive (X10, X11) | Three Clue Rule, Bastionland-Omen, ESO-Lore, Tolkien | Drei-Zugänge-Prüfung, Zeichenleiter (Option), Fassungen mit gleichem hartem Kern |
| Dungeongattung als Versprechen; der Dungeon folgt eigenen Gesetzen (X12) | Elden Ring, Skyrim-Bausätze, Philotomy | Zeichen am Tor; „Bauform wiederkehrend, Einzelheit nie doppelt“ |
| Rang als soziale Tatsache (X13) | The Wandering Inn, Solo Leveling | Narratorführung aus `lore.lifespan_power` |
| Kuratieren statt simulieren (X14) | Dwarf Fortress, Compton, Morrowind | Unterscheidbarkeitstest; keine Generatoren zur Laufzeit |

**Neu übernommen** (klein, in die Fachbelege eingetragen; Beleg 09 §4):
- Beleg 03: das Modul „Ortsrecht“;
- Beleg 04: die Haltungsfelder `on_death` und `on_learning` sowie die Regel zur Gegenfigur;
- Beleg 06: Zeichen am Tor, die Bauformregel und eine Lorezeile zum Eigengesetz;
- Beleg 07: die Drei-Zugänge-Prüfung, die Herkunftszeile und die Zeichenleiter als Option;
- Beleg 08: der Unterscheidbarkeitstest.

Außerdem folgt aus der Recherche eine neue Nutzerentscheidung: **I-M4** (§15).

**Bewusst vermieden** (Beleg 09 §5):
- Zeitlimits und Dungeons mit Countdown;
- der Dungeon als planender Akteur;
- Strafen für den Rückweg;
- Markt- und Bestandssimulation, auch die logistische Erholung aus 09b;
- Fraktionszüge und Tugendzahlen;
- Generatoren und Orakel zur Laufzeit;
- Evolution über bloße Zeit.

**Prüfung:**
- **Im Wortlaut gegengeprüft** hat der Hauptautor ORBIS, die Three Clue Rule und die Bastionland-Omen. Dabei wurde eine Fehlzuschreibung korrigiert.
- **Historischer Lorestand:** Beide Teilberichte haben teils den historischen Lorestand auf `main` gelesen. Ihre Köpfe ordnen das ein; die Synthese stützt sich nur auf den Stand .277.

---

## 12. Übersicht der Beispiele

| Art | Beispiele | Beleg |
|---|---|---|
| **Beispielregionen** | R1 Aschbrückenmark · R2 Erlenwachtal · R3 Glasseeland · R4 Glutmark · R5 Waldsaum | 01 §10, 02 |
| **Beispielorte (Inhaltssiedlungen)** | G-K2-Vorschläge für Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate, Cinder Throne, Thornheart | 03 §9 |
| **Beispielorte (organisch denkbar)** | Hollin's Quarry, Emberleigh, Saltmoor, Alder Mill, Wade's Ferry, Reedholm, Thornward Clearing, Beaconmoot | 03 §10 |
| **Beispielkulturen** | Kulturkarte Duskreach-Grenzgemeinden; Teilkulturen je Reich; Sichtbarkeitstabelle | 04, `schemata/kultur.beispiel.json` |
| **Monsterökologien** | Nahrungsnetze R1–R5; Artkarten Moosgoblins, Hügeloger | 05 §7–§8, `schemata/art.beispiel.json` |
| **Dungeonidentitäten** | D1 Howling Cleft · D2 Scarp Hold · D3 Bellwater Crypt · D4 Singing Seam; Schauplatzkatalog | §8.4, 06, `schemata/dungeon.beispiel.json` |
| **Legenden** | L0–L6 | 07, `schemata/legende.beispiel.json` |

---

## 13. Mögliche spätere Contentpakete

| Paket | Inhalt | Art | Voraussetzung | Größe [V] |
|---|---|---|---|---|
| **I-P0 Prompt-Hygiene** | Beispielsätze in Generator-/Planner-Prompts neutralisieren oder reichspassend rotieren | N (Prompttext) | eigener kleiner Auftrag | klein |
| **I-P1 Weltlore-Grundpaket** | Reichsrichtungen, Teilkulturen, Namenskonventionen, Artkarten (Goblins, Oger, Untote, Geister), Lorebook-Lücke Untote/Geister schließen, Legenden als Überlieferungen | L | I-K1, I-K2, I-L1, I-M3; Tokenmessung | Inhalt |
| **I-P2 Narratorleitlinien Welt** | Wegbeschreibung, Fernblick-Regel, Kulturhebel, „Feind ist Situation“, Namensregel | N | Vertragsrevision, mit B Paket 2 bündeln | klein |
| **I-P3 Siedlungseigenart** | G-K2 für acht Inhaltssiedlungen, Katalog O-G12-A | EP | .278 abgenommen (erfüllt seit `a5a03aff`), I-S1/I-S2 | klein + Inhalt |
| **I-P4 Regionsgerüst Startreiche** | 2–3 Landschaften je Startreich, Landschaftszuordnung erzählter und Board-Orte, `near` an Habitaten | C + EN klein | G-M0/D1a, I-G1/I-G2 | klein–mittel |
| **I-P5 Wegnetz und Wegstufen** | kanonische Hauptwege, organische Kanten aus erster Reise, Zeile „KNOWN WAY“ | EN mittel | I-P4, I-G5 | mittel |
| **I-P6 Fundstätten und Legendenüberreste** | 2–4 Fundstätten je Startreich aus Beleg 06, Überreste L0–L3 | EP (G-M1) | G-M0/G-M1 | Inhalt |
| **I-P7 Neue obere F-Dungeons** | D1–D4 nach Auswahl | EP (E2, G-M6) | Slotbindung gemischter Begegnungen, E-Kalibrierung, I-D1 | Inhalt + Abnahme |
| **I-P8 Sapiente Monster** | M-S1/M-S2 | EN | natürlicher Bedarf, I-M1 | klein–mittel |
| **I-P9 Grenzlande** | R4/R5: Eidsteine, Grenzmärkte, Kobold-Händler, Gelehrtenposten | L + EP | I-P1, I-K1, I-M4 | Inhalt |
| **I-P10 Legendenanker** | Wahrheit als geheimer Fakt, LEARN | EP (G-L2 + D3) | Fachplan D Etappe D3 | mittel |

**Empfohlene Reihenfolge [V]:** I-P0 und I-P2 (billig, sofort wirksam) → I-P1 → I-P3 → I-P4 → I-P6 → I-P7 → I-P5 → I-P9 → I-P8/I-P10 nach Bedarf und Etappen.

---

## 14. Bewertung der Implementierungsanforderungen

Skala ++ sehr gut · + gut · ○ neutral · − Risiko. „Spielwert“ stützt sich auf natürliche Befunde (Beleg 10) und Spielerwünsche (Forschung G), nicht auf Messung.

| Vorschlag | Spielwert | Spielerhoheit | Konsistenz | Aufwand | Engine | Tokens | Risiko |
|---|---|---|---|---|---|---|---|
| I-P0 Prompt-Hygiene | + | ++ | ++ | ++ | Prompttext | ++ | gering |
| I-P1 Weltlore | + | ++ | + | + (Inhalt) | keine | + (Treffer) | Narrator nimmt Lore als Wahrheit → nur Überlieferungen |
| I-P2 Narratorleitlinien | + | ++ | + | ++ | keine | ○ (Vertrag) | probabilistisch |
| I-P3 Siedlungseigenart | ++ (User21) | ++ | ++ | + | EP klein | + (25–35) | gering |
| I-P4 Regionsgerüst | + | ++ | ++ | ○ | EN klein | ++ | Spoiler, wenn Landschaftsnamen zu früh bekannt |
| I-P5 Wegstufen | + | ++ | ++ (Reisezeiten) | ○ | EN mittel | + (20–25) | Korrekturzeile darf keine Bestätigungsrunde werden |
| I-P6 Fundstätten/Überreste | ++ (User01/02/04/07) | ++ | ++ | ○ | EP | + (45–55) | abhängig von G-M0 |
| I-P7 Neue Dungeons | ++ (User04/21) | ++ | + | − (Kalibrierung) | EP | ○ | Slotbindung, Balance |
| I-P8 Sapiente Monster | + | ++ | + | ○ | EN | + | Verhandlungslogik für Kreaturen |
| I-P9 Grenzlande | + | ++ | + | + | L/EP | + | Hochrangiges zu früh |
| I-P10 Legendenanker | + (lang) | ++ | ++ | ○ | EP | + | Narratorspoiler |

**Was ausdrücklich nicht gebraucht wird:** keine Hintergrundsimulation, keine zweite Zustandsbank, keine Ruf- oder Haltungszahl, keine Kilometerverwaltung, keine prozeduralen Ruinen zur Laufzeit, keine Änderung an Einstiegsdungeons, PULSE-Chancen oder Kampfwerten.

---

## 15. Offene Weltgestaltungsfragen und Nutzerentscheidungen

Historische Auswahlvarianten der ursprünglichen Forschung; die bestätigte Planungsrichtung folgt im Entscheidungsabschnitt. Die Optionen selbst bleiben als Beleg erhalten.

| # | Frage | Optionen |
|---|---|---|
| **I-G1** | Geografiemodell | **A Hybrid „Gerüst + Wachstum“ (Landschaften, Hauptwege, organisches Einhängen)** · B nur Narratorführung · C vollständig handgeschriebene Karte |
| **I-G2** | Startlandschaft bei Kampagnenbeginn | **a unbekannt, beim ersten natürlichen Anlass gemeldet (K3 wörtlich)** · b mit der Startstadt bekannt |
| **I-G3** | Nord- und Südrand | **offen lassen** · kleinere Herrschaften skizzieren · Wildnisrand festlegen |
| **I-G4** | Flüsse | **lokale Flüsse festlegen (Ashbridge, Alderwatch, Glassmere-See), kontinentales System offen** · ein Hauptstrom Ost→West · zwei Systeme |
| **I-G5** | Entfernungsangaben | **Wegstufen W0–W5, keine Kilometer im Spiel** · Kilometer · nur Erzählung |
| **I-S1** | G-K2-Vorschläge der acht Inhaltssiedlungen | **übernehmen und im Detail überarbeiten** · nur Startstädte · verwerfen |
| **I-S2** | Katalog für organische Siedlungen | **Beleg 03 §8 als Startkatalog** · eigener Katalog · später |
| **I-S3** | Natürliche Kanonkandidaten (Ashbridge Gerbereien und Aalfischerei, Steinbruch-Vorgeschichte von Mossback, Tempelwächter-Grau, Akademie-Blau, Gasthäuser) | **einzeln bestätigen** · alle · keine |
| **I-K1** | Reichsrichtungen | **Empfehlungen aus §6.1** · andere Kombination · offen lassen |
| **I-K2** | Kulturkarten als Lorebook-Einträge | **ja, nach Tokenmessung** · nein · später |
| **I-K3** | Kleinere Herrschaften vorab füllen | **nein** · einzelne Kandidaten |
| **I-K4** | Stadttext „folk of other peoples“ präzisieren | **Menschen anderer Reiche und an Grenzmärkten sapiente Monster** · nur Menschen · unverändert |
| **I-K5** | Einheitliches Gildenwappen und Plakette (neun Varianten in natürlichen Läufen) | **ein Wappen und eine Plakette festlegen** · bewusst regional verschieden · offen |
| **I-K6** | Kalendernamen (irdische Wochentage in natürlichen Läufen) | **eigene Wochentagsnamen mit WELT-21** · irdische Namen zulassen · offen |
| **I-M1** | Intelligente Monster mechanisch | **Narrator + Artkarten jetzt, M-S1/M-S2 bei Bedarf** · sofort M-S1/M-S2 · Hybrid-NPC |
| **I-M2** | Sapienzformen der Monsterreiche (Linienjunge des Court sprechen, Dominion-Untertanen) | **wie Beleg 04 §5–§6** · enger · offen |
| **I-M3** | Kobolde (vorhandener Alias) als Volk des Dominion | **ja, als eigenes Volk mit Eidtreue** · nein · offen |
| **I-M4** | Gildenaufträge gegen Angehörige anerkannter Monsterreiche (betrifft I-M3 und I-P9; Aufträge gegen unabhängige Goblinpopulationen bleiben unberührt) | **Aufträge richten sich gegen Taten, nicht gegen Arten: nur bei einer Tat auf menschlichem Gebiet und ohne Eid- oder Paktschutz (Gesetzlose, Eidbrecher); keine Gildenaufträge innerhalb der Monsterreiche** · regional verschieden · ganz ausgeschlossen |
| **I-D1** | Erste neue Dungeons | **D1 und D2 zuerst (Kalibrierkandidaten nahe), D3/D4 danach** · andere Auswahl |
| **I-D2** | Darf ein Dungeon durch gewaltfreie Lösung dauerhaft enden? | **nicht für erste neue Dungeons** · ja mit Status · nie |
| **I-D3** | Lore-Vertiefung der Einstiegsdungeons ohne Mechanik | **nein (unverändert lassen)** · nur Lore |
| **I-L1** | Legenden zuerst als Überlieferungs-Lore | **ja, ohne Wahrheit im Lorebook** · erst mit G-L2 |
| **I-L2** | Welche Beispiellegenden weiterverfolgen | **L0, L1, L2, L3 zuerst** · andere · keine |
| **I-R1** | Registerübernahme | **Vorschlag §16 übernehmen** · nur Beobachtungen · nicht |

**Weitere offene Weltgestaltungsfragen ohne Entscheidungsbedarf jetzt:** Kalenderparameter B vs. G (bei WELT-21), Glimmerdeep-Akademiename („Glassmere Academy of Magic“ vs. „Academy of the Glassmere Cleft“), Pantheon/Orden im Einzelnen, Herrscherpersonen, Lage der Hauptstädte, Seefahrt am fernen Rand.

---

<a name="bestaetigte-nutzerentscheidungen-forschung-i"></a>

### Bestätigte Nutzerentscheidungen Forschung I (30.11.2026)

Alle 24 Entscheidungen mit Variante A bestätigt, I-S3 gemäß GPT-Einzelempfehlungen und I-M4 mit GPT-Präzisierung. GPT-I-01 bis GPT-I-09 ausdrücklich übernommen. Planungsrichtungen, keine Produktimplementierungsfreigabe; nicht bestätigte konkrete Beispiele bleiben Entwürfe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| I-G1 | A – Wenige feste Landschaften, Hauptwege und Beziehungen; lokale Orte wachsen organisch hinein. Keine vollständig handgeschriebene Weltkarte. | [ENT-195](../ideenregister/REGISTER.md#ent-195) |
| I-G2 | A – Startlandschaft zunächst unbekannt; beim ersten natürlichen Anlass bekannt. Startwissen gemäß ENT-69; kein Pflichtzug. | [ENT-196](../ideenregister/REGISTER.md#ent-196) |
| I-G3 | A – Nord- und Südrand bewusst offen lassen. | [ENT-197](../ideenregister/REGISTER.md#ent-197) |
| I-G4 | A – Lokale Flüsse bei Ashbridge und Alderwatch sowie Glassmere-See festlegen; kontinentales Flusssystem offen. | [ENT-198](../ideenregister/REGISTER.md#ent-198) |
| I-G5 | A – Wegstufen statt Kilometer; konsistente Hin- und Rückwege mit flexibler tatsächlicher Reisedauer bei belegter Ursache. W0 keine zusätzliche Zeit für gewöhnliche Szenenbewegung; W5 mit Reisegrenzen und PULSE abstimmen. | [ENT-199](../ideenregister/REGISTER.md#ent-199) |
| I-S1 | A – Vorschläge für Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate, Cinder Throne und Thornheart übernehmen und im Detail ausarbeiten; praktische Einführung zuerst in den Startstädten. | [ENT-200](../ideenregister/REGISTER.md#ent-200) |
| I-S2 | A – Beleg 03 §8 als Startkatalog gemeinsam mit G-K2/O-G12-A nutzen. | [ENT-201](../ideenregister/REGISTER.md#ent-201) |
| I-S3 | A – Ashbridge als Flussstadt mit Gerbereien; Aalfischerei ohne dominierendes Motiv; alter Steinbruch als Vorgeschichte von Mossback ohne Dungeonmechanikänderung; graue Tempelwächterkleidung; blaue Akademiekleidung; wiederkehrende Gasthausnamen als Namensvorrat, nicht automatisch feste Orte; Kronstraßenamt und Kronobstgärten als regionale Eigenart. Andere zufällig entstandene Details bleiben kampagnengebunden. | [ENT-202](../ideenregister/REGISTER.md#ent-202) |
| I-K1 | A – Valedorn V-A Grundton, V-B Hauptstadt/Adel, V-C Flussstädte; Caelreth C-A+C-B, C-C im Westen, ländlich bäuerlich-skeptisch; Duskreach D-A, D-B Blackgate/Ostforts, D-C Moor und Hügel; Dominion A-A, A-C Konfliktquelle, A-B gedämpft; Court F-A, F-C für Menschen, F-B selten/später. Teilkulturen statt Monokulturen. | [ENT-203](../ideenregister/REGISTER.md#ent-203) |
| I-K2 | A – Schlüsselwortgetriggerte Kulturkarten nach Tokenmessung, keine Ruf- oder Haltungszahl. | [ENT-204](../ideenregister/REGISTER.md#ent-204) |
| I-K3 | A – Kleinere Herrschaften nicht vorab füllen. | [ENT-205](../ideenregister/REGISTER.md#ent-205) |
| I-K4 | A – Menschen anderer Reiche und passende sapiente Monster an Grenzmärkten; keine automatische Einführung klassischer Fantasyvölker. | [ENT-206](../ideenregister/REGISTER.md#ent-206) |
| I-K5 | A – Einheitliches Gildenwappen und einheitliche Plakette festlegen; konkreter Entwurf noch offen. | [ENT-207](../ideenregister/REGISTER.md#ent-207) |
| I-K6 | A – Eigene Wochentagsnamen mit Kalenderpaket WELT-21; konkrete Namen und Kalenderparameter noch offen. | [ENT-208](../ideenregister/REGISTER.md#ent-208) |
| I-M1 | A – Narratorführung und Artkarten zuerst; mechanische Sapienz und Verhandlung M-S1/M-S2 bei natürlichem Bedarf. Keine sofortige Hybrid-NPC-Architektur oder Kampfwertänderung. | [ENT-209](../ideenregister/REGISTER.md#ent-209) |
| I-M2 | A – Gemäß Beleg 04 §5–6, mit individuellen Abweichungen; keine automatische Eigenschaft aus Reichszugehörigkeit. | [ENT-210](../ideenregister/REGISTER.md#ent-210) |
| I-M3 | A – Eigenes Volk des Ashen Scale Dominion mit Eidtradition; Art und Körperplan getrennt, kein Automatismus für individuelle Loyalität oder Feindschaft. | [ENT-211](../ideenregister/REGISTER.md#ent-211) |
| I-M4 | A – Aufträge gegen konkrete Taten auf menschlichem Gebiet, nicht gegen Arten: nur ohne wirksamen Eid-/Paktschutz (z. B. Gesetzlose/Eidbrecher); keine Gildenaufträge innerhalb anerkannter Monsterreiche. Zugehörigkeit allein bewirkt weder Immunität noch Feindschaft; konkrete Tat, Zuständigkeit und Schutzabrede prüfen. Unabhängige Goblinpopulationen bleiben unberührt. | [ENT-212](../ideenregister/REGISTER.md#ent-212) |
| I-D1 | A – D1 Howling Cleft und D2 Scarp Hold zuerst, D3 Bellwater Crypt/D4 Singing Seam danach. Profile und gemischte Slots nach aktueller Kampfkorrektur gezielt kalibrieren; experimentelle Werte nicht als Produktregel übernehmen. | [ENT-213](../ideenregister/REGISTER.md#ent-213) |
| I-D2 | A – Für erste neue Dungeons kein dauerhafter gewaltfreier Endstatus; später gesondert entscheiden, gewaltfreie Begegnungen bleiben zulässig. | [ENT-214](../ideenregister/REGISTER.md#ent-214) |
| I-D3 | A – Bestehende Einstiegsdungeons vorerst auch in ihrer Lore nicht umbauen; spätere Lore-Vertiefung gesondert entscheiden. | [ENT-215](../ideenregister/REGISTER.md#ent-215) |
| I-L1 | A – Überlieferungs-Lore ohne offenbartes Weltwissen; tatsächliche Weltwahrheit und einmalige Funde später über G-L2/D3. | [ENT-216](../ideenregister/REGISTER.md#ent-216) |
| I-L2 | A – Der Hohle König, Die Asche der Brücke, Die Kompanie vom Grauen Furt und Die Schule ohne Dach zuerst; L4–L6 bleiben Vorrat. | [ENT-217](../ideenregister/REGISTER.md#ent-217) |
| I-R1 | A – Vier neue Ideen, zehn Belegergänzungen, Entscheidungen und GPT-I-01–09 übernehmen. MON-08 für separaten J-Vorschlag freihalten; keine Produktimplementierung. | [ENT-218](../ideenregister/REGISTER.md#ent-218) |
| GPT-I-01 | Weltgerüst, Spielerwissen, Narratorwissen und Erreichbarkeit getrennt. Geografische Daten dürfen keine unbekannten Ziele offenbaren. | [ENT-219](../ideenregister/REGISTER.md#ent-219) |
| GPT-I-02 | Wegstufen als konsistente Reisegrößen, keine universellen Reisezeiten. Keine neuen Pflichtzüge, zusätzliche PULSE-Lotterie oder künstliche Verlängerung gewöhnlicher Szenenbewegung. | [ENT-220](../ideenregister/REGISTER.md#ent-220) |
| GPT-I-03 | Siedlungseigenart ausschließlich über G-K2; keine zweite Siedlungsdatenbank, automatische NPC-Erzeugung oder simulierten Warenbestände. | [ENT-221](../ideenregister/REGISTER.md#ent-221) |
| GPT-I-04 | Sapienz, Spezies, Körperplan, Rang, Zugehörigkeit und tatsächliche Feindschaft getrennt; Artkarte allein erzeugt keine mechanische Verhandlungsberechtigung. | [ENT-222](../ideenregister/REGISTER.md#ent-222) |
| GPT-I-05 | Drei-Zugänge-Regel nur als Gestaltungs-/Prüfheuristik für bedeutsame verborgene Inhalte, nicht Pflicht für jeden Weltanker. Keine drei verpflichtenden Hinweise oder Suchhandlungen. | [ENT-223](../ideenregister/REGISTER.md#ent-223) |
| GPT-I-06 | Falsche, widersprüchliche und unvollständige Überlieferungen erlaubt; einzigartige tatsächliche Belohnungen und Weltwahrheiten benötigen D/G-Ankergrundlage. | [ENT-224](../ideenregister/REGISTER.md#ent-224) |
| GPT-I-07 | Neue Dungeons über bestehende E-Kalibrierung und tatsächliche Slotarchitektur. Keine parallele Balanceentwicklung oder Änderung der Einstiegsdungeons. | [ENT-225](../ideenregister/REGISTER.md#ent-225) |
| GPT-I-08 | Zusätzliche Lore und Kontextzeilen gegen Forschung F prüfen. Keine Verdrängung relevanter Begleiter-, Quest-, Szenen- oder Autoritätsinformationen. | [ENT-226](../ideenregister/REGISTER.md#ent-226) |
| GPT-I-09 | Promptbeispiele neutralisieren, ohne Planner-/Extractor-Verträge oder ihre Schutzfälle abzuschwächen. Keine pauschale Entfernung nützlicher Beispiele; I-P0 eigener Produktauftrag. | [ENT-227](../ideenregister/REGISTER.md#ent-227) |

---

## 16. Registerbezug (übernommen)

Vier neue Ideen WELT-28, WELT-29, WELT-30, MON-09 sowie zehn Belegergänzungen übernommen. ENT-195–ENT-227 dokumentieren 24 Nutzerentscheidungen und neun bestätigte GPT-Präzisierungen. MON-08 bleibt für den separaten J-Vorschlag frei. Die ursprüngliche Vorschlagsdatei und ihr Wegwerfkopien-Prüfskript bleiben unveränderte historische Belege. Weitere Statusänderungen erst bei tatsächlicher Umsetzung.

### Ursprünglicher Registervorschlag (historischer Beleg)

Datei: [`register_vorschlag_forschung_i.json`](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/register_vorschlag_forschung_i.json); Prüfskript [`skripte/i03_registervorschlag_pruefen.py`](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/i03_registervorschlag_pruefen.py) wendet den Vorschlag in einer **Wegwerfkopie** an und lässt `register.py --ohne-git --schreiben` dort laufen.

- **Neuer Forschungsbereich:** I „Weltgestaltung und Contentvielfalt“.
- **Neue Einträge (Vorschlag, Stand „vorgeschlagen“, Reviewer Claude):** **WELT-28** Regionsgerüst und Wegnetz mit Wegstufen · **WELT-29** Reichsrichtungen, Teilkulturen und Kulturkarten als Lore · **WELT-30** Legendeninhalte als Überlieferungen vor dem Legendenanker · **MON-09** Artkarten als Lore mit Sapienzstufe, getrennt vom Körperplan. MON-08 ist durch den Registervorschlag von Forschung J belegt (rangbezogene Kreaturenwahrnehmung); beide Vorschläge sind nicht angewendet.
- **Ergänzungen bestehender Einträge (Beobachtung + Beleg):** WELT-08, WELT-13, WELT-17, WELT-24, WELT-25, MON-05 (sieben der acht offenen Entscheidungen sind durch A1/A2 de facto beantwortet), MON-07, PROG-11, PROG-09, UI-I1.
- **Historischer Vorschlagsstand:** Vor der Nutzerbestätigung enthielt der Vorschlag noch keine ENT-Entscheidungen; aktueller Stand siehe oben.
- **Prüfergebnis:** siehe [README des Belegordners](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/README.md#registervorschlag).

**Parallel veröffentlichte Forschungen (Abgleich anhand der Kurzfassungen):**
- **[Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md), Langzeitstabilität:**
  - **Befund:** Der budgetierte Erzählerblock (1.400 Tokens) verdrängt ab etwa 1.000 Nachrichten in 60–80 % der Züge den Begleiterblock und die Personenkontinuität. Ursache sind mitwachsende Abschnitte: Questanweisungen, Populationen und Figurenkarten. Die Kataloge von Planner und Extractor wachsen mit den bekannten Orten.
  - **Folge für Forschung I:** Alle hier vorgeschlagenen Kontextzeilen hängen an einem Anlass: Erstbesuch, bekannte Wegkante oder Ort eines Ankers. Sie wachsen nicht mit der Kampagne. Vor einer Umsetzung sind sie mit dem Messwerkzeug der .278-Abnahme gegen das Budget zu prüfen.
  - Landschaften (I-P4) und Wegkanten (I-P5) vergrößern den Ortskatalog nur um wenige Einträge je Reich.
- **[Forschung J](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md), Langzeitprogression D–S:**
  - **Vorschläge von J:** Rang für Hindernisse, Fundstätten und Kreaturenwahrnehmung (PROG-17 und MON-08 im Registervorschlag von J) sowie Domains ab B als angekündigte Gesetzesfelder (PROG-18).
  - **Berührungspunkte:** „Stärke folgt Ort“, Fundstätten (Beleg 06), Reviere hochrangiger Monster (Ö2) und die Monsterreiche (Beleg 05 §10).
  - **Ergebnis:** In den Kurzfassungen ist kein Widerspruch erkennbar. Forschung I schlägt keine Werte für D+ vor.

---

## 17. Grenzen dieser Untersuchung

- Keine natürliche Erprobung, keine Narrationsprobe und keine Tokenmessung am Host. Kontextangaben sind Richtwerte nach Fachplan G und eigenen Schätzungen. Messen lassen sie sich mit dem Werkzeug der .278-Abnahme; die Budgetbefunde von Forschung F stehen in §16.
- Delegierte Auswertungen (Belege 09–12) sind gekennzeichnet und stichprobenhaft geprüft; der Zensus erschließt Erzähltexte über Events, Eigennamen und Stichworte, nicht durch Volllektüre.
- Die Beispielregionen, Kulturen, Dungeons und Legenden sind Gestaltungsangebote; ihre Spielwirkung ist nicht gemessen.
- Dungeonspannen sind V2-Ausgangswerte; diese Forschung kalibriert nichts.
- Keine Aussage zu D+-Inhalten über die beschlossene E-Richtung hinaus.
- **Neuere Stände:** .278 wurde während dieser Arbeit technisch abgenommen (`main` `a5a03aff`, Produkt `208b9b1d`).
  - Verbindlich neu sind Reisehalt nur bei Gefahr oder Hindernis, offene Stadtorte, Wache, geschütztes Lager und gemeinsame Geschichte (C-0).
  - Weltinhalte (`lore.json`, `monsters.json`, Lorebook) und die zitierten Promptstellen (`guild.js`, `planner.js`) bleiben unverändert.
  - Die Zeilenangaben dieses Berichts beziehen sich auf .277. In `world.js`, `domain.js` und `rules.json` verschiebt .278 einzelne Zeilen, ohne die zitierte Logik zu ändern.
