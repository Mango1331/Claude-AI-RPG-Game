# Forschung I · Beleg 05 – Monsterökologie, intelligente Monster und Begegnungsvielfalt

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Externe Ökologiequellen](09_EXTERNE_INSPIRATION_UND_QUELLEN.md)

**Status:** Forschung **[V]**; **keine Änderung bestehender Kampfwerte**, keine neue Balance, keine Ökosimulation (ENT-22), keine Moral- oder Temperamentzahl (ENT-22/28). Vertieft WELT-08, MON-07, KAMPF-04 und die Ideen G-02/G-03/G-14/G-41 aus Forschung G.

---

## 1. Ist-Zustand [P/K]

| Baustein | Befund an .277 | Quelle |
|---|---|---|
| Monsterbegriff | Alle nicht sapienten Tiere sind mechanisch Monster mit Level und Rang; „Monster“ heißt **nicht** feindlich; Populationen vermehren sich, wandern, bilden Reviere, werden gejagt oder domestiziert, können in Rängen evolvieren; Sapienz ist von der Monsterklasse getrennt **[K]** | `lore.monster_ecology`; Lorebook #32 |
| Körperpläne | **19 Anker**: rat, wolf, boar, deer, horse, bear, feline, serpent, raptor, arthropod, aquatic, goblin, ogre, armored_beast, spirit, skeleton, ghoul, slime, goblin_shaman; neue Arten nehmen den nächsten Anker („UNLISTED SPECIES“) | `monsters.json` `anchors`, `fauna_text` |
| Temperament | je Anker eine **Tendenz** (skittish, aggressive, cautious, defensive), „a strong tendency, not a law“; die Geschichte darf sie mit Ursache überstimmen | `monsters.json`; `src/v4/envelope.js` Z. 64–67 |
| Hintergrundtiere | große Gruppen scheuer Tiere (Herde, Schwarm) sind Hintergrund, keine Bedrohung | `src/v4/world.js` Z. 859–867 |
| Populationen | Ort mit `population {species, anchor, levels}`; Mitgliedschaft und Lebensstadium (`adult`/`young`) explizit; keine Population im Dungeon | `src/v4/population.js` |
| Außengebiete | Gefahrenfenster F: 1 · 1–3 · 4–7 · 8–11 · 12–14; E: 15 … 26–29; „ecology sets typical danger, never PC level“ | `monsters.json` `outdoor` |
| Elite/Boss | nur ausdrücklich festgelegt (Designation Lock), nie aus Größe, Narben, Alter oder Prosa | `monsters.json` `elite_boss_text` |
| **Sapienz in der Engine** | `sapient = e.kind !== 'creature'`: **jede Kreatur gilt mechanisch als nicht sapient, jede Person (npc) als sapient** | `src/v4/envelope.js` Z. 37 |
| Kapitulation/Verhandlung | nur für feindliche, sapiente **Personen** (`kind === 'npc'`) | `src/v4/surrender.js` Z. 7–9 |
| Erzeugungsgerüste | „Monster species body“ (Ökologie vor Kräften), „Sapient monster societies“ (keine Menschen mit Kostüm, nicht automatisch feindlich) | Lorebook #33, #34 |
| Register | WELT-08 teilweise (Populationen, Temperament, Kapitulation intelligenter NPC-Gegner; Rest: „Kreaturen im Kampf stets sapient:false“, Sapienz mit Beleg, sapiente Anführer, Artkarte); MON-07 beschlossen, nicht umgesetzt; KAMPF-04 vorgeschlagen; MON-05 zur Entscheidung | `ideenregister/register.json` |
| Natürliche Belege | außerhalb von Dungeons 40 normale Kreaturenprofile, **0 Elite, 0 Boss** in 17 Läufen | Forschung G, G01 |

**Kernbefund:** Avereths Lore ist ökologisch reifer als seine Mechanik. Die Lore unterscheidet Tier, Population, Sapienz und Feindschaft; die Engine koppelt Sapienz an die Entitätsart. Ein sprechender Goblinhäuptling ist entweder **Kreatur** (Goblin-Körperplan, aber nicht verhandlungsfähig) oder **Person** (verhandlungsfähig, aber mit menschlichem Werteblatt). Das ist die wichtigste technische Lücke für intelligente Monster (§9).

---

## 2. Abgrenzungsmodell: sieben getrennte Fragen [V]

| # | Ebene | Frage | Beispiel „Moss Shaman“ | Wer bestimmt heute | Vorschlag |
|---|---|---|---|---|---|
| 1 | **Körperplan** | Mit welchen Werten kämpft der Körper? | `goblin_shaman` (Hex bolt, MEDIUM) | Engine (Anker) | unverändert |
| 2 | **In-world-Spezies** | Was ist es in der Welt? Lebensraum, Nahrung, Fortpflanzung | Goblin der Mossback-Warrens | Erzählung, Population | **Artkarte** als Lore (§6, Beleg 08), keine Datenbank (ENT-22) |
| 3 | **Intelligenz/Sapienz** | Was kann es verstehen, planen, sagen? | sapient (S4), Hexenkunde | implizit über Entitätsart | **Sapienzstufe** der Art als Lore; mechanisch nur, wo nötig (§9) |
| 4 | **Persönlichkeit** | Wie ist *dieses* Individuum? | vorsichtig, stolz, rachsüchtig? | Narrator; bei Personen E3-Anker | für sapiente Kreaturen dieselbe organische Regel wie Personen (Fachplan C) – später |
| 5 | **Gesellschaft** | Allein, Rudel, Herde, Bande, Bau, Gemeinwesen? | Bau mit Häuptling und Schamane | Erzählung, Dungeon-Slots | Sozialform als Teil der Artkarte |
| 6 | **Tatsächliche Feindschaft** | Will es *jetzt* kämpfen? Warum? | verteidigt den Bau | Engine (Gewaltregeln, Temperament als Tendenz) + Erzählung | **Situationsmotiv** statt Dauerfeindschaft (§5) |
| 7 | **Mechanische Gefährlichkeit** | Wie gefährlich ist es messbar? | Boss der Ebene 2 (E) | Engine (Level, Rang, Elite/Boss) | unverändert; Gefahr lesbar machen (Zeichen) |

**Regel [V]:** Keine Ebene folgt automatisch aus einer anderen. Ein E-Rang-Hirsch kann harmlos sein, ein F-Rang-Goblin ein kluger Händler, ein sapienter Oger ein schlechter Kämpfer. „Feind“ ist eine Situation, keine Art.

---

## 3. Ökologische Leitbilder [V, E]

| # | Leitbild | Übertragung auf Avereth | Wirkung im Spiel |
|---|---|---|---|
| Ö1 | **Trophische Pyramide** – Beute ist häufig, Räuber selten, Spitzenräuber sehr selten | viele Hasen, Rehe, Wildschweine; wenige Wölfe; ein Bär je Tal; Elite-Individuen noch seltener (Reichsvorrat MON-07) | Seltenheit begründet sich ökologisch, nicht über Würfel |
| Ö2 | **Revier und Aktionsraum** – Räuber brauchen große Gebiete | ein Wolfsrudel beansprucht eine ganze Landschaft (Beleg 01), nicht einen Waldrand | Jagdgebiete sind Gegenden, nicht Punkte; ein „alter Keiler“ ist an seinem Revier erkennbar |
| Ö3 | **Nische und Habitat** – jede Art braucht ihre Bedingungen | Aale im Fluss, Schlangen im Moor, Kristallkäfer nur bei Manakristall | Populationen passen zur Landschaftsform (Beleg 01 §5) |
| Ö4 | **Sozialform** – Rudel, Herde, Einzelgänger, Kolonie | Wolfsrudel jagen gemeinsam, Wildschweinrotten verteidigen Frischlinge, Bären sind allein | Gruppengröße folgt Art, nicht Szene |
| Ö5 | **Lebenszyklus und Jahreszeit** – Brut, Wanderung, Winterruhe | Bären im Winter träge, Hirsche in der Brunft gefährlich, Jungtiere im Frühling | Erzählsaat; Kalender erst mit WELT-21 |
| Ö6 | **Mensch-Wildtier-Konflikt** – Weidevieh lockt Räuber, Jagd verdrängt Arten | Wölfe am Pferch, Wildschweine im Korn, Bären an Bienenstöcken | private Arbeit, Gildenjagd, Schutzmaßnahmen statt Ausrottung |
| Ö7 | **Mana als Umweltfaktor** – Manadichte verändert Lebewesen | Manaquellen, Dungeonnähe, Vulkanfelder erzeugen „manageprägte“ Varianten | erklärt höhere Ränge und seltsame Merkmale ohne neue Arten |
| Ö8 | **Aasfresser und Zersetzer** – Tod ernährt andere | Krähen über Schlachtfeldern, Aaskäfer, Ghule als Aasfresser der Toten | Spuren lesen; Untote dort, wo Tote unbestattet liegen |
| Ö9 | **Verdrängungskette** – ein starkes Tier verdrängt andere | ein Oger im Wald treibt Wölfe in die Felder | Problemursache liegt oft woanders (gute Ermittlungsabenteuer) |
| Ö10 | **Domestikation** – manche Arten lassen sich halten | Pferde, Rinder, Ziegen, Hunde (alle mechanisch Monster, F-Rang) **[K]**; im Dominion Lastdrakes, im Court keine Haltung, sondern Partnerschaft | Reittiere/Begleittiere bleiben PARTY-08 (zurückgestellt) |

**Größenordnungen aus der Ökologie** ([Beleg 09b §4](09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md)): Je Nahrungsstufe geht etwa ein Zehntel der Energie über; ein Kilogramm Fleischfresser braucht grob hundert Kilogramm Beute; große Räuber verlieren bei Beuterückgang überproportional an Dichte. Wolfsrudel beanspruchen typischerweise 100–600 km² (Extreme weit darüber), Braunbär- und Großkatzenmännchen ähnlich große Gebiete. Für Avereth heißt das: **ein hochrangiger Räuber ist ein Landschaftsthema**, und Seltenheit höherer Ränge folgt aus der Pyramide, nicht aus einem Würfel.

**Mensch-Wildtier-Konflikt als Abenteuerstoff:** In Deutschland betreffen rund 87 % der Wolfsschäden an Nutztieren Schafe, Übergriffe geschehen vor allem bei fehlendem oder ungenügendem Herdenschutz (Beleg 09b §4.11). Übertragung: Aufträge **„Schutz statt Ausrottung“** (Hirten bewachen, Pferch sichern, Hütehunde ausbilden) passen zur geplanten Zielart GUARD (Fachplan D, Etappe D3) und zu privater Arbeit in Dörfern.

**Was ausdrücklich nicht folgt:** keine Populationsrechnung, keine Nahrungsketten-Simulation, kein Wachstum über bloße Zeit (ENT-22, ENT-65). Auch eine **logistische Bestandserholung aus gebuchten Abschüssen** (Anregung aus Beleg 09b) wird nicht empfohlen: Sie wäre eine neue Bestandsmechanik und widerspricht der Linie von ENT-22/ENT-65. Die Leitbilder steuern **Inhalt und Erzählung**, nicht laufende Prozesse.

---

## 4. Sapienzstufen (Lore-Klassifikation, keine Zahl im Spielzustand) [V]

| Stufe | Bezeichnung | Merkmale | Beispiele | Was erzählerisch möglich ist | Was mechanisch heute geht |
|---|---|---|---|---|---|
| **S0** | Instinkt | Reiz-Reaktion, kein Lernen über Situationen | Schleime, Käfer, Skelette ohne Bindung | ausweichen, ködern, umgehen | Kampf, Flucht, Hintergrund |
| **S1** | Tierische Klugheit | lernt, meidet Fallen, erkennt Menschen wieder | Wölfe, Wildschweine, Bären, Ghule | einschüchtern, füttern, verscheuchen, beobachten | Temperament als Tendenz, Flucht |
| **S2** | Soziales Verständnis | liest Gesten, lässt sich führen, abrichten | Hunde, Pferde, Rudelführer, manche Linientiere | zähmen (langfristig), Vertrauen aufbauen | nur Erzählung |
| **S3** | Verständigung | versteht Drohung und Angebot, tauscht, warnt | junge Linientiere des Court, manche Geister, alte Oger | Handel per Geste, Waffenruhe, Warnung | nur Erzählung (kein Verhandlungspfad für Kreaturen) |
| **S4** | Sapientes Individuum | Sprache, Planung, Werkzeug, Lüge | Goblins, Kobolde, Oger, Waldgeister, denkende Untote | verhandeln, bestechen, Gefangene austauschen, Absprachen | **nur als Person** verhandlungsfähig (`surrender.js`) |
| **S5** | Gesellschaft/Gemeinwesen | Institutionen, Recht, Geschichte | Goblinhäuptlingstümer, Dominion-Linien, Court-Linien | Diplomatie, Eide, Handel, Verträge | als Lore; Personen-NPCs möglich |
| **S∞** | Uralte Geister | Erinnerung über Zeitalter | Älteste des Dominion, Hofälteste | Legenden, Wissen, Prüfungen | Erzählung; hochrangig, früh fern |

Die Stufe gehört zur **Art bzw. Linie** (Artkarte) und kann je Individuum abweichen (ein dummer Goblin, ein kluger Wolf). Sie ist **keine** Moral- oder Gefährlichkeitsangabe.

---

## 5. Haltung und Motiv statt Dauerfeindschaft [V]

### 5.1 Situationsmotive

| Motiv | Typisches Verhalten | Lesbares Zeichen | Gewaltfreier Ausgang |
|---|---|---|---|
| Hunger | jagt, folgt, lauert | ausgemergelt, nah an Siedlungen | Futter, Ablenkung, Rückzug |
| Brut/Jungtiere | verteidigt hart, greift Nähernde an | Jungtiere sichtbar, Nest, Bau | Abstand halten, Umweg |
| Revier | warnt erst (Brüllen, Kratzen, Markieren), dann Angriff | Duftmarken, Kratzbäume | Revier verlassen |
| Verletzung/Krankheit | unberechenbar, verzweifelt | Wunde, Hinken | Heilen, Erlösen, Fliehen |
| Neugier | nähert sich, beobachtet | stillstehen, Kopf schräg | Beobachten, nichts tun |
| Mana/Verwandlung | gereizt, ungewöhnlich | Leuchten, Funken, falsche Farbe | Ursache finden |
| Auftrag/Befehl (sapient) | bewacht, sammelt, kundschaftet | Abzeichen, Waffen, Ordnung | Verhandeln, Täuschen, Umgehen |
| Gelegenheit (sapient) | plündert, erpresst, stiehlt | beobachtende Späher | Abschreckung, Bezahlung, Bewachung |
| Bindung (untot/geistig) | hält an einem Ort, wiederholt eine Handlung | Grab, Schwur, Unrecht | Ursache auflösen (Bestattung, Wiedergutmachung) |

### 5.2 Begegnungsoptionen nach Art und Lage

| Option | Wann glaubwürdig | Engine heute | Hinweis |
|---|---|---|---|
| Kämpfen | immer möglich, Folgen nach Engine | **E0** | – |
| Fliehen | immer versuchbar | **E0** (Flucht belegt den Zug) | – |
| Ausweichen/Umgehen | vor Kampfbeginn, bei Abstand | **E0** (keine Bewegung erzwingt Kampf) | Stealth S1 |
| Beobachten | scheue oder neugierige Tiere, Herden | **E0** (Hintergrundtiere, kein Kampf ohne Angriff) | Bestiarium UI-I4 als spätere Projektion |
| Gegenseitige Duldung | satte Räuber, Herden, Geister ohne Motiv | **E0** (neutrale Wesen treten nicht automatisch bei, Kanon §5) | – |
| Einschüchtern/Vertreiben | S1-Tiere, Banden | **teilweise**: „drive off“-Aufträge zählen fliehende Gegner [P `guild.drive_off`] | – |
| Füttern/Ködern | Tiere | Erzählung + Gegenstandsverbrauch nach vorhandenen Regeln | – |
| Handel | S3–S5 | **nur Personen** (Handelspfad, Zustimmung) | Kreatur-Handel braucht EN (§9) |
| Verhandlung/Kapitulation | S4–S5 | **nur Personen** (`surrender.js`) | Kreatur-Verhandlung braucht EN (§9) |
| Schutz/Begleitung | sapiente Wesen in Not | Erzählung; Partyregeln nur für Personen | – |

---

## 6. Kreaturenkategorien (Katalog)

Jede Kategorie: Ökologie · Sozialform · Zeichen · Motivlage · gewaltfreie Optionen · Verhältnis zu Menschen · Rangtendenz · Körperpläne (nur vorhandene) · Beispielarten (Arbeitsnamen [V]) · Engine heute/künftig.

### 6.1 Gewöhnliche Tiere

- **Ökologie:** Feld, Wald, Fluss; Nahrungsnetz der Kulturlandschaft. **Sozialform:** Herden (Rehe), Rotten (Wildschweine), Schwärme (Krähen), Einzelgänger (Fuchs).
- **Zeichen:** Fährten, Verbiss, Losung, Federn. **Motiv:** Nahrung, Flucht, Brut.
- **Gewaltfrei:** beobachten, verscheuchen, umgehen, Zäune und Wachen (WELT-11/ENT-62).
- **Menschen:** Nutztiere, Jagdwild, Schädlinge. **Rang:** fast immer F, nahe Siedlungen L1 **[K]**.
- **Körperpläne:** rat, deer, boar, horse, raptor, wolf, feline, serpent, aquatic.
- **Beispiele [V]:** *field rats, roe deer, wild pigs, grey crows, river pike, grass adders*.
- **Engine:** vollständig **E0**.

### 6.2 Magisch veränderte (manageprägte) Tiere

- **Ökologie:** an Manaquellen, Kristalladern, Dungeonrändern, Vulkanfeldern; die Prägung ist **Ursache** für höheren Rang oder ein sichtbares Merkmal.
- **Zeichen:** Leuchten, ungewöhnliche Farbe, Funken, Kristallwuchs am Körper, Fährten in Mustern.
- **Motiv:** Reizbarkeit, Bindung an die Quelle, Hunger nach Mana.
- **Gewaltfrei:** Quelle meiden oder versiegeln (Weltlage), Tier von der Quelle weglocken.
- **Menschen:** Forschung (Caelreth), Gefahr für Dörfer, begehrte Materialien.
- **Rang:** F oben bis E; Rang folgt Gebiet (Gefahrenfenster), nie dem PC.
- **Körperpläne:** wie ihre Grundart (ein „Glutkeiler“ bleibt *boar*), Merkmal nur als Beschreibung, mechanische Signatur erst mit KAMPF-04.
- **Beispiele [V]:** *ember boar* (Glutmark), *mist stag* (Waldsaum, erscheint im Nebel), *glass-scale pike* (Glasseeland), *ironback tortoise* (Hügel).
- **Engine:** **E0** als gewöhnliche Population mit passendem Fenster; als außergewöhnliches Individuum **EP** (MON-07).

### 6.3 Monsterpopulationen

- **Ökologie:** Populationen sind **Gegenden mit Bestand** (Kanon: „natural populations, not temporary spawns“). Eine Population hat Art, Körperplan, Levelfenster, Lebensstadien [P].
- **Gestaltung [V]:** Jede Landschaft (Beleg 01) nennt 2–5 typische Populationen; Boardhabitate sollten sich daran halten (gleiche Art, gleiches Fenster), statt neue Arten zu erfinden.
- **Außergewöhnliche Individuen:** MON-07 (Reichsvorrat, Zeichen vorab, keine Prosa-Designation) **[Z]**.
- **Engine:** **E0**; Landschaftszuordnung **EN (klein)** (Beleg 01 §3.3).

### 6.4 Rudel und Herden

| | Rudel (Wölfe, Hunde, Aschehunde) | Herden (Hirsche, Ziegen, Wildrinder, Lastdrakes) |
|---|---|---|
| Struktur | Elternpaar + Junge, 3–10 Tiere; Revier | Leittier, Mütter mit Jungen, Bullen am Rand |
| Zeichen | Heulen, Risse, Fährtenbündel | Wechsel, Suhlen, Fraßspuren |
| Gefahr | gemeinsame Jagd, Einkreisen | Stampede, verteidigende Bullen |
| Gewaltfrei | Feuer, Lärm, Rückzug in Gruppe; Leittier vertreiben | Abstand, Herde vorbeiziehen lassen |
| Engine | Gruppe „gehört zusammen“ nur nach Beleg der Geschichte (Kanon §5) | große scheue Gruppen = Hintergrund [P] |

### 6.5 Einzelgänger

- **Bären, Großkatzen, alte Eber, Riesenhechte, Oger.** Große Reviere, seltene Begegnungen, oft Ursache lokaler Not (Ö9).
- **Zeichen:** Kratzspuren in Schulterhöhe, gerissenes Großwild, gemiedene Wege.
- **Gewaltfrei:** Revier respektieren, Köder umlegen, Ursache (Hunger, Verletzung) beheben.
- **Engine:** **E0**; als Wächter schwerer Körperpläne in neuen Dungeons (ENT-163).

### 6.6 Territoriale Tiere

- **Nistende Greifvögel, brütende Schlangen, Wildschwein-Bachen, Kristallkäferköniginnen.** Warnen erst, greifen dann an.
- **Spielwert:** Warnzeichen geben dem Spieler eine echte Entscheidung (Kanon: Gefahren müssen nachvollziehbar sein).
- **Engine:** Warnung ist Erzählung; Angriff nach vorhandenen Regeln (Temperament als Tendenz, Geschichte gibt Ursache).

### 6.7 Intelligente Monster (allgemein)

- **Grundsatz [K]:** keine Menschen im Kostüm; Sozialformen aus Bedürfnissen der Art (Lebensdauer, Fortpflanzung, Revier, Machtverteilung, Handel, Geschichte).
- **Gestaltung [V]:** Für jede sapiente Art die Artkarte (§8) mit Sozialform, Werten, Bedarf, typischem Kontakt mit Menschen und **mindestens einem Grund, nicht zu kämpfen**.
- **Engine-Lücke:** siehe §9.

### 6.8 Goblingesellschaften

**Kanon/Produkt:** Mossback Warrens (F–E): Späher, Wachposten, Krieger, Speerträger, Schläger, Palisadenhäuptling (Wächter), Moss Shaman (Boss); Palisade, Kriegstrommel, grünes Feuer **[P]**. Körperpläne *goblin* (cautious) und *goblin_shaman*. Natürlich: ein „Goblin-Außenposten“, von dem ein NPC (Dammar, User16) erzählte **[N]**.

| Erscheinungsform [V] | Sozialform | Bedarf/Motiv | Kontakt mit Menschen | Gewaltfreie Wege |
|---|---|---|---|---|
| **Bau (Warren)** | Häuptling, Schamane, Krieger, Junge; dutzende | Raum, Nahrung, Metall | Grenzkonflikt, Diebstahl | Tribut, Grenzabsprache, Gefangenenaustausch |
| **Außenposten** | 5–12 Späher/Krieger eines Baus | Kundschaft, Vorräte | Überfälle auf Wege | Umgehen, Täuschen, Warnung an den Bau |
| **Räuberbande** | entwurzelte Goblins ohne Bau | Überleben | Wegelagerei | Bestechung mit Essen, Ansiedlung anbieten |
| **Händlersippe** | Familienverbund | Salz, Metall, Stoff | Tauschmarkt am Waldrand | Handel (nur Erzählung heute) |
| **Söldnertrupp** | im Dienst eines Menschen oder Baus | Bezahlung | als Gegner oder Verbündete | Vertrag ablösen, Bezahlung überbieten |
| **Aasgänger** | kleine Gruppen an Schlachtfeldern | Ausrüstung der Toten | Grabräuberei | vertreiben, Totenruhe |
| **Kobold-Eidgruppe (Dominion)** | Eidgemeinschaft unter einer Linie | Pflicht, Handwerksstolz | Grenzmärkte, Träger | Eidzeugen, Handel (siehe Beleg 04 §5) |

**Ursachen für Konflikt (Ermittlungsstoff):** Verdrängung durch stärkere Monster (Ö9), menschliche Rodung, Hunger im Winter, ein neuer Häuptling, Metallmangel. **Zeichen:** Kerbzeichen, gestohlenes Werkzeug, Schlingen, Rauch aus Erdlöchern.

### 6.9 Oger (und Trolle als Alias)

**Produkt:** Körperplan *ogre-like* (HP 90, ATK 18, Init 3, aggressive Tendenz), Alias `troll` **[P]**. Keine freien Zusatzmerkmale (Regeneration usw. nur mit späterer Signatur, KAMPF-04).

| Aspekt | Vorschlag [V] |
|---|---|
| Ökologie | Einzelgänger oder Paare in Hügeln, Wäldern, unter Brücken und in Höhlen; großer Nahrungsbedarf → Druck auf Wild und Vieh |
| Sapienz | S3–S4, langsam im Denken, aber nicht dumm; Gedächtnis für Kränkungen und Gefallen |
| Motive | Nahrung, Ruhe, Besitz eines Platzes (Brücke, Höhle) |
| Kontakt | Wegzoll an einer Brücke, angeheuerte Kraft, Steinbrecher gegen Essen, Grenzwächter einer Linie im Dominion |
| Gewaltfrei | Essen als Zoll, Rätsel/Wettstreit (Erzählung), Umweg, Vermittlung |
| Gefahr | ein Schlag eines Ogers ist lebensgefährlich für F-Abenteurer; Zeichen vorher deutlich (Fußspuren, zerbrochene Bäume) |

### 6.10 Untote

**Produkt:** *skeleton* (Bony strike), *ghoul* (Rending claws), Old Crown Catacombs mit Gallery Warden (Wächter) und Ossuary Lord (*ghoul lord*, Boss) **[P]**. Kanon: Tod ist gesellschaftlich real, Wiederbelebung selten und teuer **[K]**.

| Grundsatz [V] | Folge |
|---|---|
| **Untote haben eine Ursache** (unbestattete Tote, entweihte Gräber, Fluch, Dungeon-Mana, seltene Totenmagie) | Untote erscheinen dort, wo die Ursache ist, nicht als Zufallsbegegnung auf jeder Straße |
| **Untote vermehren sich nicht** | ihre Zahl hängt an Toten und Ursache; Ursache lösen = Problem lösen |
| **Sapienz variiert** | gebundene Skelette S0 (wiederholen ihren Auftrag), Ghule S1 (Hunger), seltene denkende Untote S4 (Hochrangige, Dungeonbosse) |
| **Gewaltfreie Lösung** | Bestattung, Weihung durch Tempelwächter, Wiedergutmachung, Fluch brechen (als Abenteuer, nicht als Engine-Ritual) |
| **Kultur** | Totenwachen, Grabbeigaben, Bestattungsbräuche je Reich (Valedorn: Wächter der Toten; Duskreach: Gedenksteine; Caelreth: Ahnenarchive) |
| **Schema „Ursache – Bindung – Lösung“** | jeder Untotenort nennt seine Ursache (z. B. ungeweihte Seuchentote), seine Bindung (Ort, Eid, Gegenstand) und mindestens eine gewaltfreie Lösung; Untote nicht in beliebige Begegnungen (Folklorebefund: Wiedergänger folgen fast immer einer unerfüllten Ursache und sind oft ortsgebunden, Beleg 09b §5) |
| **Ghule in zwei Formen** | natürliche Läufe führen Ghule als F-Jagd in Gräberfeldern aller drei Städte (9 Läufe), der Kanon setzt Ghule tief in Old Crown: **Aasghule** an schlecht bestatteten Armen- und Schlachtfeldern (F) und **Gruftghule** in gebundenen Grüften (E) erklären beides |
| **Lorebook-Lücke** | Lorebook v0.14 hat **keinen Eintrag zu Untoten oder Geistern** (nur „undead catacombs“ als Dungeonthema); ein Lore-Eintrag mit diesen Grundsätzen wäre Paket I-P1 |

### 6.11 Geister

**Produkt:** *spirit* (Magical discharge, MEDIUM, aggressive Tendenz), Aliase *spirit, wisp, ghost* **[P]**. Court: Waldgeister als Teil des Gemeinwesens **[K]**.

| Art [V] | Bindung | Motiv | Kontakt |
|---|---|---|---|
| **Ortsgeist** (Quelle, Hain, Brücke) | an einen Ort | Schutz des Ortes | Gaben, Respekt, Verbote |
| **Totengeist** | an Unrecht oder Grab | Ruhe, Erinnerung, Rache | Ursache klären |
| **Irrlicht** | an Moor/Nebel | Neugier oder Täuschung | folgen ist gefährlich |
| **Waldgeist des Court** | an eine Linie oder ein Revier | Pflicht, Botendienst | Verhandlung (Gemeinwesen) |
| **Manageist** | an Manaquelle oder Dungeon | Ausgleich der Quelle | Forschung, Gefahr |

Ein Geist ist **nicht automatisch feindlich**; die aggressive Anker-Tendenz ist ein Kampfdefault, keine Weltaussage (Temperament „a tendency, not a law“ [P]).

### 6.12 Weitere häufige Kategorien

| Kategorie | Körperplan | Ökologie und Spielwert [V] |
|---|---|---|
| **Insektenstaaten/Schwärme** | arthropod | Nester mit Königin (Glimmer Queen [P] als Vorbild für Kristallkäfer); Schwärme als Plage im Ackerland; Ursache = Nest |
| **Schleime** | slime | Zersetzer in Höhlen und Dungeons; Mineralschleime an Kristalladern [P]; Moorschleime als Gefahr ohne Absicht |
| **Wasserräuber** | aquatic | Riesenhechte, Aale, Krokodilartige nur in warmen Sümpfen; Gefahr für Fähren und Furten |
| **Panzertiere** | armored_beast | Schildkröten, Gürteltierartige, Lastdrakes; langsam, defensiv; begehrte Platten |
| **Raubvögel** | raptor | Adler am Pass, Krähen als Aasanzeiger, Eulen im Wald; „Flug ist Zugang, keine Bandbewegung“ [P] |

---

## 7. Beispielökologien der Beispielregionen [V]

| Region | Pflanzenfresser | Räuber | Aasfresser/Zersetzer | Sapiente | Besonderheit (Kandidat MON-07) |
|---|---|---|---|---|---|
| R1 Aschbrückenmark | Rehe, Wildschweine, Ziegen der Hügel | Wölfe (Waldrand), Luchs (Thornfell), Bär (selten) | Krähen, Aaskäfer, Ghule an alten Schlachtfeldern | Goblins (Mossback, Außenposten) | alter Keiler der Brandgärten [B: Old Splittusk] |
| R2 Erlenwachtal | Rehe, Hasen, Wildgänse | Füchse, Wölfe in den Brüchen, Hechte | Krähen | Tempelwächter-Gebiet: Untote nur in Grüften | ein Riesenhecht an der Furt |
| R3 Glasseeland | Fische, Wasservögel | Hechte, Otter, Kristallkäfer (Grotten) | Mineralschleime | Studenten, Gesandte des Court | eine leuchtende Käferkönigin in einer gewöhnlichen Uferhöhle |
| R4 Glutmark | Lastdrakes, Bergziegen | Aschehunde, Glutechsen | Schwefelkäfer | Kobolde, Grenzwachen beider Seiten | ein entlaufener Linien-Aschehund (Rang-Irrläufer, später G-L6) |
| R5 Waldsaum | Hirsche, Eber | Linienwölfe, Luchse, Bären | Pilze, Käfer | Waldgeister, Linienjunge | ein Nebelhirsch, den Jäger nicht jagen dürfen |

---

## 8. Artkarte (Lore-Schema, keine Datenbank)

```json
{ "id": "species.goblin.moss", "name": "moss goblins", "anchor": "goblin", "caster_anchor": "goblin_shaman",
  "sapience": "S4", "society": "warren under a chief and a shaman",
  "habitat": ["hills", "forest edge"], "diet": "omnivore; raids stores in winter",
  "needs": ["space", "metal", "food"], "signs": ["tally marks", "stolen tools", "snares", "smoke from burrows"],
  "human_relation": ["raiders", "occasional traders"], "reasons_not_to_fight": ["ransom", "trade for salt", "a truce over a boundary"],
  "rank_tendency": "F, a few E in old warrens", "realms": ["realm.duskreach"] }
```

- **Lore, nicht Mechanik:** Die Artkarte informiert Narrator und Board, sie erzeugt keine Kreaturen und keine Werte (ENT-22: „Ankermodell genügt“).
- **Nur bei Bedarf:** Artkarten für Arten, die das Spiel wiederholt braucht; keine vollständige Bestiarium-Datenbank.
- **Bestiarium im UI** (UI-I4) bleibt eine Projektion aus Alarics Wissen.

---

## 9. Was für intelligente Monster technisch fehlt [V]

| Lücke | Heute | Option | Art | Bewertung |
|---|---|---|---|---|
| Sapienz einer Kreatur | `sapient = kind !== 'creature'` | **M-S1:** sapiente Art/Linie als Inhalt (`sapience` an Population oder Dungeon-Slot); Engine liest es für Gewaltregeln und Verhandlungsberechtigung | EN (klein–mittel) | Voraussetzung für alles Weitere; ohne Kampfwertänderung |
| Kapitulation/Verhandlung | nur `npc` | **M-S2:** `negotiators` auch für sapiente Kreaturen (S4+), gleiche Regeln wie Personen | EN (mittel) | erfüllt Auftrag „Verhandlung, Flucht, Handel“ für Goblins/Oger |
| Handel mit sapienten Monstern | Handelspfad an Personen gebunden | **M-S3:** sapiente Monster als **Personen mit Körperplan-Werteblatt** (Hybrid) | EN (groß) | erst nach Bedarf; Risiko für viele Pfade |
| Persönlichkeit sapienter Kreaturen | E3-Anker nur für Personen | M-S4: gleiche organische Anker (Fachplan C) | EN (klein) | später |
| Beobachtung als Wissen | Bestiarium nicht umgesetzt | UI-I4 aus gesehenen Arten | EP | vorhandene Planung |
| Signaturverhalten | keine | KAMPF-04 (ein konterbarer Signaturtyp) | EP | eigener Kampfplan |

**Herkunft der Idee:** M-S1 entspricht dem Vorschlag **C1** der Monsteranalyse vom 28.10.2026 („optionales `sapient` mit Beleg – Sprache, Werkzeug, Organisation –, Ankerwerte statt Menschenvorlage“), M-S4 deren **C4** (sapiente Anführer über NPC-Gedächtnis); die Situationsmotive in §5.1 entsprechen **C2** („Lageanlässe statt Moralzahl“, dort als reiner Narratorhinweis empfohlen). Registerbezug WELT-08 (Rest „Kreaturen im Kampf stets sapient:false“) und MON-05 (offene Entscheidungen MA-03, MA-04, MA-15). Forschung I bestätigt die Lücke am .277-Code und ordnet sie in die Weltgestaltung ein; neu ist nur die Kopplung an Artkarte und Sapienzstufe ([Beleg 11](11_HISTORISCHE_ENTWUERFE.md) §4).

**Empfehlung [V]:** Zuerst **Narratorführung und Artkarten** (Gespräch, Warnung, Rückzug sind schon heute erzählbar), dann **M-S1 + M-S2** als kleines Enginepaket, wenn natürliche Belege zeigen, dass Spieler mit Goblins oder Ogern verhandeln wollen. M-S3 nur bei klarem Bedarf. Nutzerentscheidung **I-M1**.

---

## 10. Monsterreiche und Formen der Sapienz [V]

| Reich | Herrschaftsform [K] | Sapienzformen | Gefahrenlage für frühe Kampagnen |
|---|---|---|---|
| Ashen Scale Dominion | Blutlinien, Revier, Eid, persönliche Autorität | drakonische Ahnen (S∞), Linienherren (S5), Kobolde (S4), Drakes/Hunde (S1) | Grenze ab mittlerem F; Kernland hochrangig (D+ nicht freigegeben) |
| Verdant Fang Court | Revier, Linie, Gefallen, Herausforderung, Pakte | Linienälteste (S∞), Linienvertreter (S5), Waldgeister (S3–S4), Waldtiere (S1) | Waldsaum ab mittlerem F; Kern hochrangig |

**Leitplanke [K]:** Ein mächtiger Herrscher greift nicht ein, nur weil ein unbedeutendes Mitglied seiner Art getötet wurde. Monsterreiche reagieren auf Grenzverletzungen, Eidbrüche und Bedrohung ihrer Interessen – nicht auf jede Jagd.
