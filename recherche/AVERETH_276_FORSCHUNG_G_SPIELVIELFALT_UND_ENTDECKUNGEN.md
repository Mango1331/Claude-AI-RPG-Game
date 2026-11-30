# Avereth .276 · Forschung G · Spielvielfalt, Entdeckungen und langfristige Motivation

**30.11.2026 · Forschungsbericht, keine Produktimplementierung, keine Kanon- oder Registerentscheidung.** Feste Basis: Produkt .276 `d2a4ba58` (Test-HEAD `572fc297`). Ergänzend geprüft: .277 (Produkt `cd5a9536`, Branchkopf `27bd6846`, technisch abgenommen, GPT-Diffreview ausstehend). Remote-HEADs bei Beginn: `main` `e777f81e`, Entwicklungsbranch `27bd6846`; während der Arbeit kamen auf `main` die .277-Abnahme (`aeac6076`), der [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) (`9301d9ff`) mit den bestätigten Detailentscheidungen O1–O12 (ENT-117–ENT-128, `263f7b95`), der [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) (`53710546`, verweist für den Siedlungskalender 3C bereits auf den G-Prototyp G03) und der [Fachplan C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) (`3c53950f`) hinzu; alle eingearbeitet. Zwischenstand gesichert in `bb2c85da`.

[Belegordner](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/README.md) · [Ist-Zustand mit Codebelegen](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/01_IST_ZUSTAND_CODEBELEGE.md) · [Natürliche Belege und Fundzensus](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/02_NATUERLICHE_BELEGE.md) · [Externe Konzepte](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/03_EXTERNE_RECHERCHE.md) · [Spielbeispiele](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/04_BEISPIELE.md) · [Registervorschlag](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/05_REGISTERVORSCHLAG.md) · [Kanon](../02_DESIGN_KANON.md) · [Register](../ideenregister/REGISTER.md)

**Nachweisgrade:** **[C]** Code an `d2a4ba58` gelesen · **[Z]** eigene Auswertung archivierter Originale · **[W]** Spielerwortlaut · **[S]** isolierter Offline-Prototyp/Simulation (Produktfunktionen unverändert aufgerufen, neue Regeln sind Annahmen) · **[E]** externe Quelle · **[R]** Bewertung/Empfehlung von Claude (keine Nutzerentscheidung).

---

## 0. Kurzfassung

1. **Die Welt hat heute drei Inseln des Besonderen – und sonst wenig.** Alles Außergewöhnliche im natürlichen Spiel stammt aus den drei Inhalts-Dungeons. In 17 persönlichen Läufen (733 Nachrichten) gab es außerhalb von Dungeons **0 Elite- und 0 Bossgegner**, **keinen** im Spiel entdeckten echten Dungeon, **ausschließlich F-Rang-Funde** und kaum Funde außer Kampfbeute [Z, G01]. Das deckt sich mit dem ältesten Spielerwunsch: „Loot und wunder und magie in der welt … hideouts Banditen“ (User04) [W].
2. **Das Spieltempo bestimmt, was Seltenheit überhaupt bedeuten kann.** Alle persönlichen Läufe zusammen umfassen nur **6,85 Spieltage**, also rund **100 Nachrichten je Spieltag**; kein Spieler erlebte je einen zweiten Dungeonzyklus [Z]. Tages-, Wochen- oder Saisoninhalte (Feste, Zyklusvarianten) würden heute fast nie gesehen: ein Fest in einer Tagessitzung zu 2–7 %, derselbe reisende Händler erst nach 10–30 Spieltagen wieder [S, G03].
3. **Mechanisch wertvolles Seltenes gehört in den Weltbestand, nicht in einen Wurf.** Im Vergleich von vier Modellen ist Seltenheit als Spielart eines offenen PULSE-Fensters 4,5–5-mal farmbar (Warten/Rasten erzeugt Besonderes), ein Dürreschutz (Pity) sogar am stärksten; **weltverankerte Besonderheiten** (fest je Seed+Region, einmal auffindbar) haben einen Farmhebel von 0,13–0,17 und belohnen Erkundung statt Warten [S, G02]. Empfehlung: Wert und Wirkung nur aus Weltankern, Erzählvielfalt aus Fenstern.
4. **Avereth hat die Bausteine schon** – .277 macht Orte organisch unbekannt (K3), Fachplan D trennt Weltbestand, Spielerwissen und Begegnung mit Ankern, `features`/Suche finden Verborgenes, Bossloot bucht deterministisch, Passive und Klassenmerkmal teilen ein geschlossenes Effektvokabular mit Gesamtgrenzen [C]. Neue Vielfalt ist vor allem **Inhalt plus kleine Verknüpfung**, kein neues System.
5. **Einzigartige Ausrüstung ist ohne parallele Bonusengine möglich.** Ein Unikat kann genau ein kleines Merkmal aus dem vorhandenen Vokabular tragen; `effectErrors` lehnt zu starke, mehrfache oder erfundene Merkmale bereits ab, und unter `passiveTotals` bleibt jede Gesamtgrenze gewahrt [S, G06]. Heute unterscheiden sich „runed“, „ancient“ und „legendary“ nur durch den Faktor 1,85.
6. **Materialien sind als Ware bedeutungslos und brauchen Verwendung.** Eine Räumung bringt 8–55 cp Material, Mossback praktisch nur Münzen; eine feine Waffe kostet 140 cp [S, G05]. Bedeutung entsteht erst durch freiwillige Anfertigung (E-W1/W6 beschlossen) und durch Trophäen-Unikate, deren Zahl der Weltinhalt begrenzt (heute höchstens fünf).
7. **Bossbeute ist umgesetzt, findet aber keinen Widerhall.** Seit Bossloot V1 wurde keine Sonderwaffe angelegt, der Skill Stone sollte verkauft werden, kein Feedback erwähnt die Funde [Z/W]. Ursache unklar – Beobachtungspunkt für User22, kein Patchbefund.
8. **Persönliche Langzeitziele der Spieler sind sozial** (Party, Gefährten, Schüler, Wiedersehen) [W]. Die Antwort liegt in Forschung C (Anliegen, gemeinsame Geschichte) und QUEST-12 (selbst gesetzte Vorhaben); G ergänzt Sichtbarkeit (Taten, Journal, Bestiarium) und Gründe zum Aufbrechen (Weltanker, Legenden, Meister).
9. **Empfohlene Reihenfolge [R]:** kurzfristig Narratorführung und Beobachtung in User22 plus **Weltanker v1** (verborgene Fundstätten und außergewöhnliche Populationsindividuen) auf der Ankerarchitektur von Fachplan D; mittelfristig **Gründungsmerkmal je Dungeon**, **Unikatmerkmal unter Caps** mit **Anfertigung**, **Meister als Weltanker**, **Siedlungseigenart** und **reisende Händler als Fahrplanfunktion**; langfristig Legendenanker mit Vorgeschichte, Dungeon-Zyklusmerkmale, begrenzter Kalender, Regionaleffekte und D+-Inhalte. Dreizehn offene Nutzerentscheidungen (§13).

---

## 1. Auftrag, Vorgehen und Grenzen

**Auftrag:** ergebnisoffen untersuchen, wie Avereth langfristig abwechslungsreicher, überraschender und motivierender werden kann – kreativ und technisch, ohne Produktimplementierung. Bereiche: seltene Begegnungen; verborgene Orte und Schätze; Dungeonvarianten; seltene Monster und Bosse; Händler, Lehrer, Meister; Materialien, Trophäen, Gegenstände; Unikate, Skillquellen, organische Entwicklung; persönliche Langzeitziele; Regionales und Feste; organische Abenteuer; Weiteres.

**Vorgehen:**
1. Grundlagen: 01, Kanon 02, 03, 07, Register (155 Einträge, ENT-01–ENT-128, Stand nach .277-Abnahme und Fachplan-D-Entscheidungen), Forschungen B, C, D, E einschließlich der bestätigten Nutzerentscheidungen U1–U12, C1–C12, N1–N14, E-D1–E-B3, .277-Abnahme, Fachplan D.
2. Code .276 (Beute, Bossloot, Living Dungeons, Merkmale, Lager, Händler, Lernen, Passive, Taten, Populationen, PULSE) und .277-Diff [Beleg 01].
3. Natürliche Belege: Feedback, Reviews und Spielereingaben User01–User21 (delegierte Auswertung, stichprobenhaft gegen Originale geprüft) und eigener Fundzensus über alle persönlichen Eventexporte [Beleg 02, G01].
4. Externe Recherche: 54 Konzepte aus RPGs, Sandbox, Progression-Fantasy, LitRPG und Pen-&-Paper; gegen Kanon und Register geprüft [Beleg 03].
5. Sieben reproduzierbare Offline-Prototypen G01–G07, zweimal byteidentisch ausgeführt [S].

**Grenzen:** keine natürliche Narrationsprobe, keine Providerrequests, keine Messung echter Erzählqualität. Simulationswerte sind Modellannahmen (Wahrscheinlichkeiten, Besuchsprofile, Rezepte), keine Balance. Die persönlichen Läufe sind kurz; Aussagen über Langzeitmotivation stützen sich deshalb auf Spielerwünsche, Struktur und externe Erfahrung, nicht auf lange natürliche Kampagnen.

---

## 2. Verifizierter Ist-Zustand (Kurzform; Details und Zeilen in Beleg 01)

| Bereich | Heute vorhanden | Heute nicht vorhanden |
|---|---|---|
| Weltinhalt | 8 Siedlungen, 3 Inhalts-Dungeons, 19 Körperpläne; der Rest entsteht im Spiel [C] | feste Fundstätten, Ruinen, Legenden, regionale Eigenarten |
| Orte | .277: Weltbestand `unknown` → `reported` → `visited` (K3) [C] | verborgene Orte mit festem Inhalt |
| Dungeons | Abschnittsfolge, Guardian/Boss, Reset, zwei fremde Gesellschaften, eine Ressource (Glimmerdeep) [C] | Varianten, Gründungsmerkmale, natürlich entdeckte neue Dungeons [Z] |
| Besondere Gegner | Elite/Boss als Modifikator nur bei ausdrücklicher Festlegung; Individualvariation `stronger` [C] | außergewöhnliche Individuen in Populationen [Z: 0] |
| Beute | Autoloot nach Anatomie; Bossloot V1 mit Erstsieg-Garantie, Trophäe, seltenem Skill Stone [C] | Funde außerhalb von Kämpfen als Weltbestand; Verwendung von Material |
| Ausrüstung | 5 Qualitätsstufen, rein numerisch [C] | Eigenarten einzelner Stücke |
| Händler | 9 Gewerbe nach Siedlungsgröße, E-Ware bei Spezialisten [C] | benannte Spezialisten im Inhalt, reisende Händler, Kalender |
| Lehrer | jede Person mit belegter Disziplin und Zusage; E-Technik nur mit E-Lehrer [C] | Meister, besondere Lehrquellen, Lehrbedingungen jenseits Geld/Zusage |
| Taten | 4 Feat-Arten; Fachplan D plant `career.deeds` getrennt [C] | Taten aus Entdeckung, freiwilliger Erschwernis |

---

## 3. Natürliche Belege (Kurzform; Tabelle in Beleg 02)

**Takt [Z]:** 17 Läufe, 733 Nachrichten, 6,85 Spieltage; längster Lauf 1,23 Spieltage. ≈ 0,19 PULSE-Würfe je Nachricht (deckt sich mit Forschung B), ≈ 2,4–4,1 offene Fenster je Spieltag.

**Was Spieler sich wünschten bzw. vermissten [W]:**
- „mehr natürlichen loot ausserhalb der Combat corpses … Banditen hideouts“ (User01 Z18); „Loot und wunder und magie in der welt“ (User04 Z21); „normales looten von camps sollte was rausbringen“ (User07).
- „lootboc drop von elites und mini bossen … minichance auf … skillstones“ (User02 Z13); „Tatenbuch für bessere Klassen Entwicklungen“ (User04 Z13).
- „gefühlt sind es oft spuren oder merkwürdige dinge denen ich folgen müsste“ (User12 Z19); „als würde immer was passieren“ (User19).
- „mehr Gegner in den dungeon aber halt auf räume verteilt“ (User21 Z21; als E-D1 beschlossen).

**Was positiv erinnert wird [W]:** echte Entscheidungen unter Gefahr (Banditen „cooler Encounter“, User12), Neuheit („2 ghouls … auf 2 unterschiedlichen entfernungsbändern … hatten wir davor noch nie“, User21), einzelne höherlevelige F-Gegner (User04), Händlerbeziehung und gezieltes Aufrüsten (User12), Begegnungen mit Personen als Keim organischer Abenteuer (User07, 11, 14, 15, 16, 21).

**Nicht belegt:** Wunsch nach Festen, Traditionen, reisenden Händlern, Crafting, Meistern, Haus/Besitz/Ruf; Klage „nichts zu kaufen“. Diese Ideen sind deshalb Angebotsforschung, kein Spielerauftrag – die Empfehlungen gewichten sie entsprechend niedriger.

**Beobachtung [Z]:** Bossbeute wird nicht genutzt (keine angelegte Sonderwaffe in User15, 18, 21; Skill Stone als Ware in User08; `#item` scheiterte in User15). Das relativiert jede Idee, deren Wert allein in „besserer Beute“ liegt.

---

## 4. Leitprinzipien für Vielfalt in Avereth [R]

Abgeleitet aus Kanon, Entscheidungen B–E, natürlichen Belegen, externen Lehren und Prototypen. Sie dienen als Prüfraster für alle Vorschläge (§7).

| # | Prinzip | Begründung |
|---|---|---|
| P1 | **Verankern statt würfeln.** Was mechanischen Wert hat (Gegenstand, Lehrzugang, Material, Gegnerprofil), liegt als fester Weltbestand vor (Seed + Ort/Population/Dungeon) und wird gefunden, nicht ausgewürfelt. | G02: Farmhebel 0,13–0,17 statt 4,5–5,1; Kanon „Gefahr folgt Lebensraum, Population, Individuum“; ENT-05 |
| P2 | **Einmal finden, nicht farmen.** Erstfund, Erstsieg, Zyklus – nie „je Versuch“. Kein Dürreschutz, kein Neu-Würfeln. | G02 (Pity am stärksten farmbar), K19/K52, Swipe/Reload-Determinismus |
| P3 | **Bedeutung vor Menge; das Besondere braucht Normalität.** Seltenes zeigt auf Bestehendes (B: Vorschattung), knüpft an Personen (C) und bleibt selten. | U12-B, ENT-68, K53, User12/User19 |
| P4 | **Wert braucht Verwendung.** Material, Trophäe und Geld bekommen Bedeutung durch freiwillige Verwendung (Anfertigung, Lernen, Zugang), nicht durch höhere Verkaufspreise. | G05, E-W1 (W5/W6), K34 |
| P5 | **Wissen ist Lohn.** Ein gemeldeter Ort, ein gelüftetes Geheimnis, eine erkannte Spur sind Belohnungen; .277 macht Ortswissen zum Zustand. | K9, K13, K15, ENT-69 |
| P6 | **Engine entscheidet Wert, Narrator gestaltet.** Geschlossenes Vokabular (Qualität, Effektarten, Körperpläne); keine frei erfundenen Wirkungen. | Kanon §2/§8, G06 |
| P7 | **Am Takt messen.** Planung je Nachricht/Besuch/Erstbegegnung, nicht je Kalenderwoche. Was nur in Langzeitkampagnen wirkt, ist langfristig. | G01, G03, G04 |
| P8 | **Keine Bürokratie.** Keine Pflichtschritte, Sammellisten, Timer, Echtzeit, Verwaltungsschichten; alles bleibt optional und erzählbar. | Kanon §1/§10, ENT-01/07, K45, K49 |

---

## 5. Externe Konzepte (Kurzform; 54 Konzepte mit Quellen in Beleg 03)

| Konzept | Kern | Urteil für Avereth |
|---|---|---|
| Caves of Qud, mythische Biografien (FDG 2017) [E, P] | Ereignis zuerst, Ursache danach; benannte Dinge an historischen Orten; Wissen über Gerüchte/Schreine | **anpassen:** wenige feste Legendenanker mit Vorgeschichte (§6.10) – stärkster Fund |
| Elden Ring, Feldbosse und Entdeckung (Miyazaki) [E, P] | Boss gehört zum Gebiet, Entdeckung ohne Marker | **übernehmen:** Populationsbesonderheit, Weltanker (§6.1, §6.4) |
| Gerüchtetabellen, Schatzkarten (Alexander, OSR) [E] | Gerüchte und Karten lenken Erkundung; nicht ständig ins Leere | **übernehmen** mit U9 und `place.reported how: written` |
| Outer Wilds, Tunic [E, P] | Wissen als einzige Progression; vorenthaltene Information | **anpassen:** Wissen als Lohn (P5) |
| DCSS-Vaults, Slay-the-Spire-Ereignisse [E, P] | handgebaute Mikroorte, Gefahr vorher sichtbar, Einmal-Flags | **übernehmen** als Inhaltsmuster für Weltanker |
| Gothic/Kingdom Come/Oblivion-Meister [E] | Lernen bei Lehrern; Meister verlangen Beweis | **übernehmen** als Meister-Weltanker mit belegter Bedingung (§6.5) |
| Monster Hunter, Valheim [E] | Teile werden Ausrüstung; Bossbeute öffnet Material | **anpassen:** Anfertigung freiwillig, kein Pflichtpfad (§6.6) |
| Diablo-IV-Codex, Elden-Ring-Remembrance [E] | fester Lohn je Dungeon; Wahl beim Bossloot | **anpassen:** Gründungsmerkmal je Dungeon; Wahl bei Trophäen-Anfertigung |
| Hades-Pakt [E] | freiwillige Erschwernis | **anpassen:** nur als Tat, ohne Lootmultiplikator |
| Wanderhändler, Festkalender (Terraria, Stardew, AC) [E] | Vorfreude, aber FOMO | **anpassen:** Spielzeit, wiederkehrend, nichts Machtrelevantes verpassbar |
| Jaquaying [E, P] | Schleifen, Mehrfacheingänge | **nicht ohne Kanonänderung** (ENT-30) |
| Pity-Timer, Glücksspiel, Nightmare-Sigille, DCC-Boxen [E] | variable Belohnung, Neu-Würfeln | **vermeiden** (ENT-22, Determinismus, G02) |
| Hopson/Hecker, SDT/PENS, Quantic Foundry [E] | variable Quoten wirken, Verdrängung intrinsischer Motivation; Autonomie/Kompetenz/Verbundenheit | **Prüfraster** (§7) |

Die Forschung-B-Quellen (Hazard System, Hexcrawl, AI Director, Storylets, Story Sifting, Talk of the Town, Clocks/Fronts, Ironsworn, Wildermyth, Radiant AI, Generative Agents) gelten weiter; G wiederholt sie nicht.

---

## 6. Forschungsbereiche: Ideen, Alternativen, Bewertung

Jede Idee trägt eine Kennung **G-xx** (nur in diesem Bericht; Registerzuordnung in §15). „Art“: **N** = allein durch Narrator-/Kontextführung möglich, **N+K** = Narrator plus Inhaltsdaten (Content), **E** = neue mechanische Enginefunktion.

### 6.1 Seltene, überraschende und besondere Begegnungen

**Befund:** PULSE liefert sieben grobe Arten mit festen Arttexten; Forschung B hat Motivvielfalt (WELT-20), Vorschattung (WELT-19), Wiederbegegnung (WELT-12) und Story Sifting (WELT-06) beschlossen. Was fehlt, ist das *Außergewöhnliche*: alle 40 Kreaturen außerhalb von Dungeons waren gewöhnliche F-Tiere [Z].

| Idee | Beschreibung | Art |
|---|---|---|
| **G-01 Seltene Spielarten im Fenster** | Unter den Motiven je Art (WELT-20) wenige seltene, rein erzählerische Spielarten: Sternschnuppenregen, verirrtes Fabeltier, Prozession einer fremden Kultur, Spiegelung einer Burg im Nebel. Kein Wert, keine Buchung; Auswahl aus dem Schlüssel des schon geöffneten Fensters. | N (+ Arttexte) |
| **G-02 Populationsbesonderheit** | Eine etablierte Population trägt mit kleiner, fester Chance ein außergewöhnliches Individuum (Elite-Profil, ein sichtbares Merkmal: „uralter Keiler mit gespaltenem Hauer“). Zeichen vorher sichtbar (Spuren, Schäden), Begegnung nur nach normalen Regeln. Später Ziel eines DEFEAT_ONE-Vertrags (Fachplan D). | E (klein) |
| **G-03 Rang-Irrläufer** | Ein E-Individuum in F-Gebiet als seltene, angekündigte Gefahr (Kanon: F und E koexistieren). Nur über Weltanker/Population, nie als Reaktion auf den PC. | E (klein, mit G-02) |
| **G-04 Begegnung mit Gesellschaften** | Die bereits etablierten Dungeon-Gesellschaften (Name, Anführer) können als bekannte Gruppe auf Straßen/in Schenken auftauchen (WELT-16, U4). | N+K |
| **G-05 Flüchtige Gelegenheit** | Dieb mit Beute, entlaufenes Packtier, Händler in Not: Entscheidungsfenster 1–2 Züge in einem offenen meeting/trouble-Fenster; keine Garantie. | N |

**Alternativen:** (a) alles über seltene Fensterspielarten – billig, aber nach G02 farmbar, wenn Wert daran hängt; (b) Weltverankerung (G-02/G-03) – nicht farmbar, braucht kleine Engineerweiterung; (c) Dürreschutz – verworfen (P2).
**Empfehlung [R]:** G-01 als Erzählvielfalt sofort, G-02 als erste kleine Engineerweiterung, G-03 mit G-02, G-04/G-05 als Narratorführung.

### 6.2 Verborgene Orte, Ruinen, Geheimnisse, Schätze

**Befund:** Seit .277 gibt es echten Weltbestand, den Alaric nicht kennt; Fachplan D führt Ankerorte, HIDDEN-Zeilen und Objektanker per Suchwurf ein. Fundstätten außerhalb von Aufträgen gibt es nicht; Lager zeigen nur Erzähltes [C].

| Idee | Beschreibung | Art |
|---|---|---|
| **G-06 Weltanker: verborgene Fundstätte** | Je Region (Habitat, Wegstück, Wildnisort des Weltbestands) mit fester Chance genau eine Besonderheit: Hügelgrab, Versteck, Ruinenkeller, Banditenlager mit Vorrat, Höhlenschrein. Inhalt fest bei Entstehung: ein Fund aus geschlossenem Katalog (Ausrüstung ≤ superior im Gebietsrang, Material, Trank, Karte/Wissen, selten Lehrquelle), ggf. Hindernis/Gefahr als `feature`. Gefunden durch Anwesenheit mit Erkundung/Suche; einmalig. | E (mittel; nutzt Fachplan-D-Anker, `features`, `searchFinds`, K3) |
| **G-07 Wege zum Anker** | Gerücht (U9), Karte als Fund (`place.reported how: written`), Spur eines offenen Fensters (WELT-19), Erzählung einer Person (C). Keine Pflichtfolge. | N+K (auf G-06) |
| **G-08 Geheimnis mit Antwort** | Ein `mystery`-Thread erhält eine feste, geheime Antwort im Weltbestand (Fachplan D: geheime Fakten); Lösung ist Wissen (P5), ggf. Tat. | E (klein; später LEARN) |
| **G-09 Kuriosität** | Interagierbares Objekt (Altar, Mechanismus, singender Kristall) als `feature` mit Prüfung über `ability_world`/Probe; Ausgang fest (PROG-05). | E (klein) |

**Alternativen:** (a) Fundstätten frei vom Narrator erfinden lassen und nur extrahieren (heutiger Weg) – liefert laut Zensus kaum Funde und keine Wertkontrolle; (b) Weltanker im Weltbestand (empfohlen); (c) prozedurale Ruinengenerierung mit Räumen – widerspricht Kanon §7 außerhalb echter Dungeons (keine automatische Raumnavigation).
**Spielbeispiel:** Beleg 04 B1 (Hügelgrab bei Thornfell).

### 6.3 Dungeonvarianten und besondere Herausforderungen

**Befund:** drei Inhalts-Dungeons; Abschnitte, Zyklen und Gesellschaften sind solide. Kein Spieler erlebte je einen Reset [Z]; Vielfalt muss also zuerst beim *ersten* Besuch und bei *neuen* Dungeons wirken. E-D1/E-D2 haben verteilte Begegnungen und neue anspruchsvollere Etagen beschlossen.

| Idee | Beschreibung | Art |
|---|---|---|
| **G-10 Gründungsmerkmal je Dungeon** | Eine feste Eigenart je Dungeon, über Gilde/Gerücht bekannt: Glimmerdeeps singende Kristallwand (Ader mit seltenem Kern), Mossbacks Kriegstrommel (Häuptling ruft Verstärkung nur wenn Trommel steht), Old Crowns Inschrift des Ossuarkönigs (Geheimnis). Dazu optional eine feste „Signaturbelohnung“ beim ersten Vollräumen (Diablo-IV-Codex-Muster). | N+K, teils E |
| **G-11 Zyklusmerkmal** | Höchstens ein seltenes Merkmal je Zyklus (seltener Bewohner, reiche Ader, gefallene Gesellschaft, Hort) – fest je Seed+Dungeon+Zyklus, im `dungeon.reset`-Event gespeichert, innerhalb vorhandener Abschnitte. | E (mittel) |
| **G-12 Neue Dungeons aus Weltankern** | Ein Teil der G-06-Anker sind echte kleine Dungeons (eine Ebene), über `establishEvents` aus dem Thema etabliert; obere F-/E-Bandhälfte nach E-D2. | N+K + E (gering, Pfad existiert) |
| **G-13 Freiwillige Erschwernis** | Spieler erklärt vor dem Eintritt eine Erschwernis („ohne Rast“, „allein“); Erfüllung wird als Tat aufgezeichnet (PROG-08), ohne Lootbonus. | E (klein, mit Tatenbuch) |

**G04-Befund [S]:** Mit 30 % Merkmalschance je Zyklus sieht ein Stammgast in drei Zyklen zu 61 % mindestens ein Merkmal; der Mehrwert liegt bei ≈ 22 cp je Zyklus, also 4–14 % eines gewöhnlichen Auftrags; mehrfaches Betreten desselben Zyklus bringt nichts zusätzlich. Bei heutigem Tempo (kein natürlicher Reset) wirken Zyklusmerkmale aber erst in langen Kampagnen.
**Alternativen:** (a) Seitenkammern/Schleifen (Jaquaying) – ausgeschlossen (ENT-30); (b) Spielerregler für Schwierigkeit (PoE/Hades) – Bürokratie und Farmhebel; (c) Gründungsmerkmal + neue Dungeons zuerst, Zyklusmerkmale später (empfohlen).

### 6.4 Seltene Monster, außergewöhnliche Individuen, besondere Bosse

| Idee | Beschreibung | Art |
|---|---|---|
| **G-02/G-03** | siehe §6.1 | E |
| **G-14 Benannte Individuen mit Vorgeschichte** | Ein überlebender Alpha, eine verschonte Bande (Fachplan D Folgeaufträge) oder eine Populationsbesonderheit erhält einen Namen, den die *Welt* gibt (Gerücht, Gilde) – nie ein Nemesis, der auf den PC reagiert. | N+K |
| **G-15 Bosssignatur** | Ein konterbarer Signaturtyp je Boss (KAMPF-04: angekündigter Schwerangriff, Rufen von Gefolge nach E-D1), damit Bosse sich unterscheiden. | E (mittel; KAMPF-04) |
| **G-16 Trophäe mit Geschichte** | Erstsieg-Trophäe trägt Herkunft (Wer, Wo, Wann) und ist Rohstoff für ein Unikat (§6.6/§6.7). | E (klein) |

**Verworfen:** Nemesis-System, Wachstum von Nestern/Bossen über bloße Zeit (ENT-22, ENT-65), PC-skalierte Bosse (ENT-05).

### 6.5 Besondere Händler, reisende Händler, Lehrer und Meister

**Befund:** Händler sind Gewerbefunktionen; Lehrer sind Personen mit Disziplin und Zusage; es gibt weder benannte Spezialisten noch Meister [C]. Spieler haben Händlerbeziehung positiv erlebt (User12), aber nie Meister gewünscht [W].

| Idee | Beschreibung | Art |
|---|---|---|
| **G-17 Spezialist als Weltanker** | Wenige feste Spezialisten je Großstadt (Glassmeres Kristallschleiferin, Ashbridges Monsterteilehändler mit E-Ware) als Inhalt; E-W2 (Sortiment nach Ort). | N+K |
| **G-18 Reisender Händler als Fahrplanfunktion** | Händler/Karawane mit fester Route über Siedlungen des Weltbestands; Ort am Tag d ist reine Funktion von Seed, Händler und Tag (G03: deterministisch, nie zwei Orte, keine Zustandsbank). Sortiment wird erst bei Begegnung Angebot; Spezialität z. B. Karten (`place.reported`), fremde Kuriositäten, E-Ware. | E (klein) |
| **G-19 Meister als Weltanker** | Seltene Lehrperson mit besonderer Technik (E-Rang oder seltene Disziplin), fester Ort, eigene, im Spiel ausgesprochene Bedingung; die Engine prüft nur Belegbares (Tat, P-Stufe, bezeugte Handlung, Lehrzusage). NPC darf ablehnen. | E (klein; `growth.js` + Fakt `teaches` + Tatenschlüssel) |
| **G-20 Lehrstätte** | Ort (Akademie, Tempel, Kaserne) mit mehreren Lehrern und Bibliothek (Manuale) als Grund zu reisen; Zugang über Gebühr, Aufnahme, Empfehlung. | N+K |

**G03-Befund [S]:** Ein Händler, der jede Siedlung seines Reichs regelmäßig besucht, ist in einer Siedlung an 10–23 % der Tage; ein Spieler sieht in einem Spieltag zu 15–19 % einen, in drei Tagen zu 33–43 %; denselben Händler sieht er erst nach 10–30 Spieltagen wieder. Für heutige Sitzungen zählt also die *erste* Begegnung; eine wiederkehrende Händlerbeziehung ist langfristig.

### 6.6 Seltene Materialien, Trophäen und Gegenstände

**G05-Befund [S]:** Materialwert je Räumung: Glimmerdeep ≈ 55 cp, Old Crown Ebene 1 ≈ 12 cp, Mossback ≈ 12 cp (nur Münzen), F-Jagd 12–36 cp. Eine feine F-Waffe kostet 140 cp, ein Auftrag 162–547 cp. Als Verkaufsware ist Material damit nahezu bedeutungslos.

| Idee | Beschreibung | Art |
|---|---|---|
| **G-21 Anfertigung beim Handwerker** | Freiwillig: Material einer Art + Lohn + Zeit → Stück in Gebietsrang, Qualität höchstens eine Stufe über dem Kaufbaren am Ort; Material entgeht dem Verkauf (Opportunitätskosten), der Lohn ist Senke (W5/W6). Prototyprezepte zeigen: 8 Chitin ≈ eine Räumung – zu leicht; sinnvoll wären 2–3 Räumungen je Stück. | E (mittel; HANDEL-08) |
| **G-22 Trophäen-Unikat** | Erstsieg-Trophäe + Lohn → ein Stück mit genau einem Unikatmerkmal (G-23); Wahl zwischen zwei Formen (Elden-Ring-Muster). Anzahl durch Weltinhalt begrenzt (heute ≤ 5), nicht farmbar. | E (mittel) |
| **G-24 Sammler und Gelehrte** | Personen, die bestimmte Kuriositäten/Materialien suchen (Ankauf über Wert, Lehrzugang oder Wissen als Gegenleistung, R-C). | N+K |
| **G-25 Seltene Materialklassen** | wenige seltene Materialien je Rang (Kristallkern, Grabeslicht) aus Weltankern/Gründungsmerkmalen, nicht aus Farmbeute. | N+K |

**Verworfen:** Rezeptbuch-Crafting mit Haltbarkeit/Reparatur (ENT-01), Glücksspiel/Boxen (ENT-22), endliche Händlerlager/Marktsimulation (ENT-23).

### 6.7 Einzigartige Ausrüstung, Skillquellen, organische Entwicklung

| Idee | Beschreibung | Art |
|---|---|---|
| **G-23 Unikatmerkmal unter gemeinsamen Caps** | Ein Stück trägt höchstens ein Merkmal aus dem vorhandenen Effektvokabular (G06: `resist`, `cost_reduction`, `max_bonus`, `stat_bonus` mit Budget „ordinary“; „rare“ nur für außergewöhnliche Herkunft); Quelle in `effectSources` neben Passiven/Klassenmerkmal; Gesamtgrenzen gelten. Getragen = wirksam. | E (mittel) |
| **G-26 Lehrquelle als Fund** | Skill Stone/Manual als fester Inhalt eines Weltankers (Ruinenbibliothek), Lehrinhalt aus `teaches` bei Entstehung. | E (klein, mit G-06) |
| **G-27 Entwicklungsanlass aus Entdeckung** | Taten aus Erstlokalisierung gefährlicher Orte, freiwilliger Erschwernis, Meisterprüfung (Fachplan D §12.3 erweitert) – zunächst ohne Klassenwirkung (E-K1). | E (klein, Tatenbuch) |

**G06-Befund [S]:** Vier sinnvolle Unikatmerkmale validieren, vier absichtlich falsche (ATK +8, zwei Merkmale, „Extraaktion“, Kernwert nur im Kampf) lehnt die vorhandene Prüfung ab; ein Unikat mit MATK +2 bei bereits ausgereizter MATK-Grenze bleibt bei 10 – ein Unikat ist dann eine *Wahl*, keine Stapelung.

### 6.8 Persönliche Langzeitziele außerhalb gewöhnlicher Gildenaufträge

**Befund [W]:** Spielerziele sind sozial (Party, Gefährten, Schüler, Wiedersehen). QUEST-12 (selbst gesetzte Vorhaben, N5) und PARTY-06/NPC-16 (C) sind beschlossen; Ränge D–S sind qualitativ angelegt (E-R1).

| Idee | Beschreibung | Art |
|---|---|---|
| **G-28 Vorhaben auf Weltankern** | QUEST-12 nutzt G-06/G-14/G-19 als Ziele („das Grab unter den Steinkreisen finden“, „bei Schwester Ilse lernen“). | E (mit QUEST-12) |
| **G-29 Sichtbare Lebensbilanz** | Journal (UI-I2) zeigt Taten, gefundene Anker, Lehrer, Unikate; Bestiarium (UI-I4) zeigt erworbenes Artenwissen inkl. Besonderheiten – ohne Prozentzähler oder Sammellisten. | E (UI) |
| **G-30 Schüler und Gefährten** | Langzeitziel „jemanden ausbilden“: über C11 (Anliegen) und PROG-10/E-N2 (Begleiterentwicklung) – G schlägt keine eigene Mechanik vor. | (C/E) |
| **G-31 Angebotene Startvorhaben** | 2–3 Vorschläge beim Start, die der Spieler setzen kann (Bannerlord-Rampe). Nur mit Nutzerentscheidung; N5 verbietet automatische Anlage. | E (UI), zur Entscheidung |

**Nicht empfohlen:** Haus/Besitz/Ruf-Systeme ohne Spielerbeleg; Ambitionen mit Belohnung (CK2) – widerspricht N5.

### 6.9 Regionale Besonderheiten, lokale Traditionen, Feste, außergewöhnliche Orte

**Befund:** U8-B beschließt einen begrenzten Kalender „später mit Forschung G“. G03 zeigt: Bei heutigem Tempo sieht ein Spieler ein Fest in einer Tagessitzung zu 2–7 %, in drei Tagen zu 8–16 %; Markttage dagegen häufig (24–31 % am ersten Tag).

| Idee | Beschreibung | Art |
|---|---|---|
| **G-32 Siedlungseigenart** | Jede Siedlung erhält bei Entstehung eine feste Eigenart (Spezialgewerbe, Brauch, örtliche Besonderheit, ein Wahrzeichen) – beim ersten Besuch sichtbar, also taktgerecht. Inhaltssiedlungen handgeschrieben, generierte aus kleinem Katalog. | N+K (+E klein) |
| **G-33 Begrenzter Kalender** | Markttage wöchentlich, 1–2 Feste je 60 Tage, als reine Funktion; nur Weltlage, keine Preis- oder Warenmechanik (U8). | E (klein) |
| **G-34 Außergewöhnliche Orte** | Wenige feste Wunder je Reich (Kristallwald, Ruinenstadt, Drachenknochen-Pass) als Weltanker mit Ortswissen über Gerüchte. | N+K |
| **G-35 Reichskultur** | Kurze Kulturzeilen je Reich (Valedorn, Caelreth, Duskreach, Monsterreiche) im Lore, vom Narrator genutzt. | N+K |

**Empfehlung [R]:** Siedlungseigenart (G-32) vor Kalender (G-33), weil sie bei jedem ersten Besuch wirkt; Kalender erst mit längeren Kampagnen.

**Parameter für Fachplan B 3C [S/R]:** Fachplan B übernimmt laut §5.3 die Funktion und Parameter von G03, statt eine zweite Kalenderlogik zu bauen. Aus dem Prototyp empfohlen, jeweils als Startwert ohne Balanceanspruch:
- **Markttage:** Dorf und Stadt einer je Woche, Großstadt zwei; Wochentage aus `Seed|Siedlung|market|i` per Modulo-Lesart; zwei Markttage einer Großstadt dürfen nicht auf denselben Wochentag fallen (im Prototyp kam das in Asterhall vor – bei Umsetzung ausschließen).
- **Feste:** Dorf und Stadt eines, Großstadt zwei je 60 Spieltage, Dauer 1–2 Tage; Art aus kleinem Katalog oder der Siedlungseigenart (G-32).
- **Reisende Händler:** zwei je Reich, Route über alle Siedlungen des Weltbestands dieses Reichs (nicht über Spielerwissen), Aufenthalt 1–2, Etappe 1–3 Tage; Ort am Tag d als reine Funktion; Sortiment erst bei Begegnung als Angebot.
- **Zeile:** nur am Ort und Tag (G07: 36–39 Token); keine Preis-, Waren- oder NPC-Buchung (U8).
- **Gegenprobe:** dieselbe Ausgabe bei Swipe, Reload, Revision und beliebiger Berechnungsreihenfolge (in G03 geprüft); nie zwei Orte zugleich; kein Ortswechsel ohne Reisetag.

### 6.10 Überraschende organische Abenteuer und längerfristige Geschichten

| Idee | Beschreibung | Art |
|---|---|---|
| **G-36 Legendenanker** | Wenige feste Legenden je Reich mit kurzer Ereignisliste (Qud-Muster): ein gefallener Held, eine verschollene Gesellschaft, ein alter Krieg; Überreste liegen als Weltanker an historischen Orten; Gerüchte und Funde verweisen aufeinander. Kein Generator, kein Drehbuch, kein Pflichtpfad. | N+K + E (klein) |
| **G-37 Spurenketten** | Ein Anker verweist auf einen weiteren (Karte im Hort, Inschrift, Brief) – die Kette entsteht aus festen Verweisen, nicht aus Plot. | N+K |
| **G-38 Gefallene Gesellschaft** | Zyklusmerkmal (G-11) oder Weltanker: Überreste einer bekannten Gesellschaft + Thread „wer waren sie?“; Überlebende können später als Person auftauchen (C, U4). | E (mit G-11) |
| **G-39 Story Sifting für Taten** | Das Tatenbuch erkennt seltene Muster (zweimal denselben Gegner verschont, erste Rettung) und bietet höchstens einen Erzählhinweis (WELT-06), keine Buchung. | E (klein) |

### 6.11 Weitere Möglichkeiten

| Idee | Beschreibung | Urteil [R] |
|---|---|---|
| **G-40 Zähmbare Tiere/Reittiere** | Lore erlaubt domestizierte Monster; ein Reittier oder Begleittier wäre langfristig motivierend | langfristig, eigener Fachplan (Partyregeln) |
| **G-41 Sapiente Monstergesellschaften** | Begegnung mit Ashen-Scale-Händlern oder Fang-Court-Gesandten (WELT-08) | mittelfristig als Narratorführung, Mechanik mit MON-05 |
| **G-42 Freiwillige Zwischenzeit** | Zeitsprung auf Spielerwunsch (Pendragon-Winterphase) mit Lernen/Erholung | langfristig, nur Spielerwahl |
| **G-43 Regionaleffekt eines Bosses** | Erzählzeile „seit der Ossuarkönig fiel, schweigen die Glocken“; mechanisch erst mit Daten | langfristig |
| **G-44 Hash-Lesart absichern** | Regressionstest: neue seltene Ziehungen per Modulo bzw. festem Suffix (Beleg 01 §5) | klein, bei Umsetzung |

---

## 7. Bewertungsmatrix

Skala: **++** sehr gut · **+** gut · **○** neutral · **−** Risiko · **−−** hohes Risiko. Spalten: **Spaß** (tatsächlicher Spielspaß/Langzeitnutzen, Belegstärke) · **Freiheit** (Spielerhoheit und NPC-Autonomie) · **Wiederh.** (Wiederholbarkeit/Abwechslung) · **Integr.** (Engine/Event/PULSE/Quest/NPC) · **Det.** (Determinismus, Revision) · **Kosten** (Tokens, Modellaufrufe, Aufwand) · **Wirtsch.** (Progression/Wirtschaft) · **Bürokr.** (Gefahr starrer Abläufe; + = geringe Gefahr) · **Art**.

| Idee | Spaß | Freiheit | Wiederh. | Integr. | Det. | Kosten | Wirtsch. | Bürokr. | Art |
|---|---|---|---|---|---|---|---|---|---|
| G-01 seltene Fensterspielarten | + | ++ | + | ++ | ++ | ++ (0 Aufrufe, Text) | ++ (kein Wert) | ++ | N |
| G-02 Populationsbesonderheit | ++ (User04) | ++ | + | + (Population, Profil) | ++ | + (≈ 47 Token bei Anlass) | + (Elite-Bossloot 25 %) | ++ | E |
| G-03 Rang-Irrläufer | + | ++ | + | + | ++ | + | ○ (E-Beute in F-Gebiet) | ++ | E |
| G-04 Gesellschaften unterwegs | + | ++ | + | ++ | + | ++ | ++ | ++ | N+K |
| G-05 flüchtige Gelegenheit | + | + | + | ++ | + | ++ | ○ | + | N |
| G-06 Weltanker Fundstätte | ++ (User01/02/04/07) | ++ | ++ | + (Fachplan-D-Anker, K3) | ++ | + (≈ 40–54 Token bei Anlass; mittlerer Aufwand) | ○ (Katalog begrenzt) | + | E |
| G-07 Wege zum Anker | + | ++ | + | ++ | ++ | ++ | ++ | ++ | N+K |
| G-08 Geheimnis mit Antwort | + | ++ | ○ | + (geheime Fakten D) | ++ | ○ (Narratorrisiko) | ++ | + | E |
| G-09 Kuriosität | + | ++ | + | + (`features`) | ++ | + | ○ | + | E |
| G-10 Gründungsmerkmal | + | ++ | ○ (einmalig) | ++ | ++ | ++ | ○ | ++ | N+K/E |
| G-11 Zyklusmerkmal | + (lang) | ++ | ++ | + (`dungeon.reset`) | ++ | + | + (≈ 22 cp/Zyklus) | ++ | E |
| G-12 neue Dungeons aus Ankern | ++ | ++ | ++ | ++ (Pfad existiert) | ++ | ○ (Inhalt) | ○ (E-D2) | ++ | N+K/E |
| G-13 freiwillige Erschwernis | + | ++ | + | + (Tatenbuch) | ++ | + | ++ (kein Bonus) | + | E |
| G-14 benannte Individuen | + | ++ | + | ++ | ++ | ++ | ++ | ++ | N+K |
| G-15 Bosssignatur | ++ (User04/21) | ++ | + | ○ (Kampf) | ++ | ○ | ○ | + | E |
| G-16/22 Trophäen-Unikat | + | ++ | ○ (begrenzt) | + | ++ | + | + (begrenzt) | + | E |
| G-17 Spezialist | + (User12) | ++ | ○ | ++ | ++ | ++ | + (W2) | ++ | N+K |
| G-18 reisender Händler | + | ++ | + | + (Funktion) | ++ | + (≈ 39 Token) | + | ++ | E |
| G-19 Meister-Weltanker | + | ++ (NPC darf ablehnen) | ○ | + (`growth.js`) | ++ | + (≈ 48 Token) | + (Senke) | − (Bedingungen dürfen nicht zur Quest werden) | E |
| G-20 Lehrstätte | + | ++ | ○ | ++ | ++ | ++ | + | + | N+K |
| G-21 Anfertigung | + | ++ | + | ○ (neuer Handel-Pfad) | ++ | ○ | ○ (Kalibrierung nötig) | − (Rezeptgefahr) | E |
| G-23 Unikatmerkmal unter Caps | ++ | ++ | + | + (`effectSources`) | ++ | + (≈ 36 Token Karte) | + (Caps) | ++ | E |
| G-24 Sammler/Gelehrte | + | ++ | + | ++ | ++ | ++ | + | ++ | N+K |
| G-26 Lehrquelle als Fund | + | ++ | ○ | + | ++ | + | ○ (Stone 400/800 cp) | ++ | E |
| G-27/39 Taten aus Entdeckung | + (User04) | ++ | + | + (Fachplan D §12) | ++ | + | ++ (neutral) | ++ | E |
| G-28 Vorhaben auf Ankern | + | ++ | + | + | ++ | + | ++ | + | E |
| G-29 Lebensbilanz (Journal/Bestiarium) | + | ++ | + | + (UI) | ++ | ++ (modellfrei) | ++ | + (keine Zähler) | E |
| G-32 Siedlungseigenart | + (User21 Z1) | ++ | ○ | ++ | ++ | ++ | ○ | ++ | N+K |
| G-33 Kalender | ○ (selten gesehen) | ++ | + (lang) | + | ++ | + (≈ 36 Token) | ++ (keine Preise) | + | E |
| G-34/35 Wunder/Reichskultur | + | ++ | ○ | ++ | ++ | ++ | ++ | ++ | N+K |
| G-36 Legendenanker | ++ (lang) | ++ | + | + | ++ | ○ (Inhalt) | ○ | ++ | N+K/E |
| G-38 gefallene Gesellschaft | + | ++ | + | + | ++ | + | + | ++ | E |

**Lesart [R]:** Am günstigsten sind Ideen, die vorhandene Strukturen mit Inhalt füllen (G-04, G-07, G-14, G-17, G-32, G-35) und die kleine Engineerweiterung „Weltanker“ (G-02/G-06), weil sie den ältesten Spielerwunsch direkt beantwortet, nicht farmbar ist und die Architektur von .277/Fachplan D wiederverwendet. Die meisten Risiken liegen bei Anfertigung (Rezeptbürokratie) und Meisterbedingungen (Quest durch die Hintertür).

---

## 8. Narrator-/Kontextführung oder neue Enginefunktion?

| Allein durch Narrator-/Kontextführung (N) | Narrator plus Inhaltsdaten (N+K) | Neue mechanische Enginefunktion (E) |
|---|---|---|
| Seltene erzählerische Spielarten (G-01); flüchtige Gelegenheiten (G-05); Neugier einladen, nicht jede Neugier belohnen (K17); Gesellschaften als bekannte Gruppen (G-04, Daten existieren); Funde mit Herkunft erzählen; Spurenhinweise auf *bestehenden* Weltbestand (WELT-19, beschlossen) | Gründungsmerkmal je Inhaltsdungeon (G-10); Spezialisten und Lehrstätten (G-17, G-20); Siedlungseigenart der 8 Inhaltssiedlungen (G-32); Reichskultur und Wunder (G-34/35); Legenden als Lore (G-36 ohne Anker); Sammler (G-24) | Weltanker: Fundstätte, Populationsbesonderheit, Rang-Irrläufer, Lehrquelle als Fund (G-02, G-03, G-06, G-26); Geheimnis mit Antwort (G-08); Kuriosität (G-09); Zyklusmerkmal (G-11); freiwillige Erschwernis und Taten (G-13, G-27, G-39); Bosssignatur (G-15); Trophäen-Unikat und Unikatmerkmal (G-16, G-22, G-23); Anfertigung (G-21); reisender Händler und Kalender (G-18, G-33); Meister mit belegter Bedingung (G-19); Vorhaben/Journal/Bestiarium (G-28, G-29) |

**Wichtige Grenze [R]:** Alles, was Besitz, Wert, Lehrzugang oder Gegnerprofil verändert, braucht Engineautorität (Kanon §2). Narratorführung allein kann Abwechslung und Stimmung liefern, aber **keinen verlässlichen Fund** – das zeigt der Zensus: Die Erzählung etablierte in 17 Läufen 32 Objekte, fast nur Alltagsdinge, und keine einzige Fundstätte mit Wert [Z]. Umgekehrt braucht eine Enginefunktion ohne Narratorführung trotzdem die richtige Kontextzeile (G07: 27–54 Token, nur bei Anlass).

---

## 9. Prototypen und Simulationen

Alle Skripte im [Belegordner](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/README.md), zweimal mit byteidentischer Ausgabe ausgeführt.

| Prototyp | Frage | Ergebnis | Grenzen |
|---|---|---|---|
| **G01 Fundzensus** [Z] | Was erlebten Spieler tatsächlich? | 733 Nachrichten/6,85 Spieltage; Funde: Beute 44, Gildenobjekte 37, Erzählung 32, Sonderbelohnung 5, Kauf 1; nur F; 0 Elite/Boss außerhalb; nur Inhalts-Dungeons; 0 Resets | kurze Läufe, verschiedene Builds |
| **G02 Seltenheitsmodelle** [S] | Wie selten ist „selten“, wie farmbar? | je 100 Nachrichten: Fensterspielart 5 %/10 % → 0,11/0,21 Besonderheiten (Gilde), Farmhebel 4,5/4,6; Dürreschutz 5,05; Weltanker 0,24 (Gilde), 0,44 (Erkunder), Farmhebel 0,13 (mit Vorschattung 0,17); Dungeongänger profitieren kaum von Regionalankern (0,10) | Profile/Raten angenommen; nur Häufigkeit, nicht Erlebnisqualität |
| **G03 Kalender/Händler** [S] | Sichtbarkeit, Simulationsfreiheit | Händlerfahrplan als reine Funktion: deterministisch, nie zwei Orte, keine Zustandsbank; Fest in 1 Tag 2–7 %, 3 Tagen 8–16 %, 30 Tagen 56–84 %; Händler in 1 Tag 15–19 %; Wiedersehen ab 10–30 Tagen | 7-Tage-Woche und Routen angenommen (kein Kanon) |
| **G04 Dungeon-Zyklusmerkmale** [S] | Abwechslung und Mehrwert | Produkt-`establishEvents` liefert die echten Ebenen; 30 % Merkmal je Zyklus → ≈ 22 cp Mehrwert/Zyklus; Stammgast in 3 Zyklen 61 % ≥ 1 Merkmal; kein Farmhebel durch Mehrfachbetreten | Werte grob, Kampf-/XP-Effekt seltener Bewohner nicht simuliert |
| **G05 Materialfluss** [S] | Wert und Verwendung | Material je Räumung 8–55 cp, Mossback nur Münzen; Anfertigung: Prototyprezept zu leicht (1 Räumung), Richtwert 2–3 Räumungen; Unikat-Trophäen heute ≤ 5 | Erwartungswerte, keine Verkaufsbereitschaft modelliert |
| **G06 Unikate unter Caps** [S] | Eigenart ohne parallele Bonusengine | Produkt-`effectErrors` validiert 4/4 sinnvolle, lehnt 4/4 falsche Merkmale ab; `passiveTotals` hält MATK 10 bei zusätzlichem Unikat | Unikat als Pseudo-Passiv nachgebildet; echte Umsetzung bräuchte eigene Quelle in `effectSources` |
| **G07 Tokenkosten** [S] | Kontextkosten | neue Zeilen 27–54 Token, nur bei Anlass; kein zusätzlicher Modellaufruf | Schätzer der Engine (4,3 Zeichen/Token) |

**Methodischer Nebenbefund [S]:** Aus `hash32` (FNV-1a) gelesene hohe Bits korrelieren stark, wenn sich Schlüssel nur am Ende unterscheiden (mittlerer Nachbarabstand 0,04 statt 0,33). Die Produktpfade PULSE (Modulo) und Bossloot (festes Suffix) sind nicht betroffen; neue seltene Ziehungen sollten dieselbe Lesart nutzen (G-44).

---

## 10. Konkrete Spielbeispiele (Auswahl; vollständig in Beleg 04)

- **B1 Hügelgrab bei Thornfell (G-06/G-07):** Ein Viehtreiber erwähnt in Ashbridge Steinkreise „off the north track of Thornfell Woods“ – der Ort wird *gemeldet*. Alaric geht hin, schaut sich um, eine PER-Suche findet den verborgenen Zugang (`feature`, hidden). Drinnen: Grabstaub, ein *fine* F-Dolch mit eingeritztem Wappen und eine Inschrift – Wissen, das die Gilde für Old-Crown-Geschichte interessiert. Kein Auftrag, keine Pflicht; Swipe ändert nichts am Inhalt.
- **B2 Der alte Keiler (G-02/G-14):** Im Habitat einer Wildschweinjagd zeigen Spuren und gespaltene Stämme etwas Größeres. Wer nachgeht, trifft „Old Splittusk“ (Elite-Profil, L9). Er kämpft nach normalen Regeln; die Elite-Sonderbelohnung gilt. Erlegt oder gemieden – beides ist Spiel. Später darf die Gilde einen DEFEAT_ONE-Vertrag ausschreiben (Fachplan D).
- **B3 Die Lantern Five (G-38/G-28):** Im zweiten Gang von Old Crown liegen die Überreste einer der beiden etablierten Gesellschaften: ein feiner Schild, 18 cp, ein Abzeichen. Alaric setzt sich das Vorhaben „herausfinden, was aus den Lantern Five wurde“. Wochen später erzählt eine Überlebende in einer Schenke ihre Seite (C).
- **B4 Schild der Glimmer-Königin (G-22/G-23):** Die Erstsieg-Trophäe bringt Alaric zu Harl dem Schmied. Zwei Formen: Buckler (DEF/MDEF superior, Merkmal *resist magical 5 %*) oder Stabfassung (*cost_reduction MP 5 %*). 120 cp, zwei Tage. Das Stück steht in der Inventarkarte mit Herkunft.
- **B5 Schwester Ilse (G-19):** Im Alderwatch-Tempel lehrt eine Priesterin eine Abwehrtechnik des E-Rangs. Sie lehrt „nur wer einen Schwächeren mit seinem Leib geschützt hat“. Die Engine prüft eine belegte Schutztat (Tatenschlüssel); die Entscheidung, ob sie lehrt, bleibt ihre.
- **B6 Die Amberline-Karawane (G-18):** In Ferrywick steht für zwei Tage eine Karawane mit fremden Karten. Eine Karte meldet eine Ruine in Caelreth; die Karawane zieht weiter und ist in 20 Tagen in Crownheart.

---

## 11. Empfehlungen nach Zeithorizont [R]

### 11.1 Kurzfristig attraktive Erweiterungen

1. **Beobachtung in User22 (ohne Code):** Bossbeute (angelegt? verkauft? verstanden?), Funde außerhalb von Kämpfen, Geldausgaben, Händlerbesuche, Spurfolgen; Messpunkte im bestehenden Usertest-Ablauf, keine Pflichtroute.
2. **Narratorführung (Vertragstext, nach Auftrag):** Neugier einladen, nicht jede Neugier belohnen; seltene erzählerische Spielarten nur als Atmosphäre (G-01); bekannte Gesellschaften als Gruppen (G-04); Funde mit Herkunft. Abstimmung mit B Paket 2 (Motivvielfalt) – gleicher Patch, kein zweiter.
3. **Inhalt für Bestehendes (N+K):** Gründungsmerkmal der drei Inhalts-Dungeons (G-10), Siedlungseigenart der acht Inhaltssiedlungen (G-32), Reichskultur (G-35), wenige Spezialisten in den Startstädten (G-17).
4. **Weltanker v1 (E, nach Fachplan D D1a):** verborgene Fundstätte (G-06) und Populationsbesonderheit (G-02) mit geschlossenem Fundkatalog im Gebietsrang, Vorschattung über WELT-19 und Gerüchte über U9; einmalig, revisionssicher; Erstlokalisierung als Tat (G-27).

### 11.2 Mittelfristige Entwicklungsrichtungen

5. **Unikatmerkmal unter gemeinsamen Caps (G-23)** und **Trophäen-Unikat (G-22)**; danach **Anfertigung (G-21)** mit kalibrierten Materialmengen (2–3 Räumungen je Stück) – gemeinsam mit E-W1/W6 und HANDEL-09.
6. **Meister als Weltanker (G-19)**, Lehrquelle als Fund (G-26), Lehrstätte (G-20).
7. **Reisender Händler als Fahrplanfunktion (G-18)**; Sortiment mit Karten als Brücke zu Weltankern.
8. **Neue Dungeons aus Weltankern (G-12)** zusammen mit E-D2 (obere F-/E-Bandhälfte); **Bosssignatur (G-15)** mit KAMPF-04.
9. **Persönliche Vorhaben auf Weltankern (G-28)** in D Phase 3; Journal/Bestiarium als Lebensbilanz (G-29).

### 11.3 Langfristige Möglichkeiten

10. **Legendenanker mit Vorgeschichte (G-36)** und Spurenketten (G-37).
11. **Dungeon-Zyklusmerkmale (G-11)** und gefallene Gesellschaften (G-38), sobald Kampagnen lang genug sind.
12. **Begrenzter Kalender (G-33)**, Regionaleffekte (G-43), freiwillige Zwischenzeit (G-42), Reit-/Begleittiere (G-40), sapiente Monstergesellschaften (G-41) – jeweils mit eigener Nutzerentscheidung.
13. **D+-Welt:** seltene Materialklassen (G-25), Rang-Irrläufer höherer Ränge, Spitzenware (E-W1/W4) – erst nach E-Erfahrung und D-Freigabe.

### 11.4 Abhängigkeiten

| Voraussetzung | Für |
|---|---|
| .277 K3 organisches Ortswissen (umgesetzt, Diffreview ausstehend) | G-06, G-07, G-12, G-18, G-34 |
| Fachplan D Anker (Weltbestand/Spielerwissen/Begegnung), `searchFinds`-Erweiterung, Tatenbuch `career.deeds`; bestätigt u. a. ENT-118 (Questanker als reservierte Identität), ENT-119 (organisch erweiterbares Suchgebiet), ENT-126 (Ermittlungen zuerst verankert) | G-06, G-08, G-13, G-27, G-28 |
| Fachplan B 3C (Siedlungskalender) übernimmt G03 | G-18, G-33 |
| Fachplan C (Absichten, Anliegen, gemeinsame Geschichte) | G-14, G-19, G-30, G-38 |
| B Paket 2 (WELT-19/20, U12), U9 Gerüchte | G-01, G-07, G-36 |
| E (W1/W2/W5/W6, E-D2, KAMPF-04) | G-12, G-15, G-17, G-21–G-23 |
| F (Tokenmessung) | Kontextzeilen G07 bei Umsetzung messen |

---

## 12. Verworfene Ansätze und Abgleich mit früheren Entscheidungen

**Nicht wiederaufgenommen (bestehende Entscheidungen gelten):**

| Ansatz | Register | Folge in G |
|---|---|---|
| Lootboxen, Glücksspiel, Nemesis, großes Bestiarium als Datenbank, Moral-/Temperamentzahl | ENT-22 | Unikate und Seltenheit nur weltverankert; Bestiarium nur als Spielerwissen (UI-I4) |
| Seitenkammern und Schleifen in Dungeons (Jaquaying) | ENT-30 | Vielfalt innerhalb der linearen Abschnittsfolge |
| Traglast, Haltbarkeit, Hunger | ENT-01 | Anfertigung ohne Reparatur-/Verschleißschleife |
| Formale Privatquests, Trophäen als Nachweis | ENT-06 | Vorhaben ohne Lohn (N5); Trophäe nur als Rohstoff |
| PC-Level-Skalierung | ENT-05 | Besonderheiten folgen Ort/Population |
| NPC-Vollsimulation, laufende Agenten, zweite Zustandsbank | ENT-08 | Händlerfahrplan und Kalender als reine Funktionen |
| Gerüchte-Verfälschung, globaler Ruf | ENT-20 | Gerüchte nur aus belegtem Weltbestand |
| Endliche Händlerlager, Marktsimulation | ENT-23 | Sortiment als Angebotsrahmen, keine Lagerverwaltung |
| PULSE-Frequenzhebel ohne Beleg; zweiter Wurf | ENT-14/35/44 | Spielarten im vorhandenen Fenster; Weltanker ohne Wurf |
| Uhr als Drehbuch, Tagespläne als Zustand | ENT-56/66 | keine Fraktionsuhren, kein Wachstum über Zeit |
| Alter allein als Verschlimmerung | ENT-65 | kein „Nest wächst mit der Zeit“ |
| Kalender mit automatisch erzeugten Waren/Preisen | ENT-64 | Feste ohne Preismechanik |

**In G neu verworfen bzw. nicht empfohlen [R] (Vorschlag ENT-129, §15):** Seltenheit mit Dürreschutz/Pity-Timer (G02: höchster Farmhebel), Neu-Würfeln von Dungeon-/Beuteeigenschaften (Diablo-IV-Sigille), Echtzeit-Events und Countdowns, Belohnungsmultiplikatoren für selbstgewählte Erschwernis, Opt-in-„Absurditätsmodus“ als Charakterwahl, prozedurale Ruinen mit Raumnavigation außerhalb echter Dungeons, Rezeptbuch-Crafting.

**Keine Wiederaufnahme eines verworfenen Ansatzes.** HANDEL-08 (Crafting) war *zurückgestellt*, nicht verworfen, und wurde durch E-W1 (W6 Materialverwendung „mit G“) bereits als Richtung bestätigt; G konkretisiert nur.

---

## 13. Offene Nutzerentscheidungen

Empfehlung jeweils zuerst [R]; keine dieser Entscheidungen ist getroffen.

| # | Frage | Optionen |
|---|---|---|
| **G1** | Grundmodell für mechanisch wertvolles Seltenes | **B – Weltverankert (fest je Seed+Ort/Population/Dungeon, einmal auffindbar); Fenster nur für erzählerische Spielarten** · A – Spielart im Fenster mit Wert · C – Dürreschutz/Pity |
| **G2** | Erste Engineerweiterung für Vielfalt | **B – Weltanker v1: Fundstätte + Populationsbesonderheit auf Fachplan-D-Ankern** · A – nur Narratorführung und Inhalt · C – Zyklusmerkmale zuerst |
| **G3** | Außergewöhnliche Individuen außerhalb von Dungeons | **B – seltene Populationsbesonderheit mit sichtbaren Zeichen** · A – nur in Dungeons (heute) · C – zusätzlich höherrangige Irrläufer von Anfang an |
| **G4** | Dungeonvielfalt nach E-D1/E-D2 | **B – Gründungsmerkmal je Dungeon + neue Dungeons aus Ankern; Zyklusmerkmale später** · A – nur neue Etagen/Dungeons · C – Zyklusmerkmale sofort |
| **G5** | Einzigartige Ausrüstung | **B – ein Unikatmerkmal aus dem vorhandenen Effektvokabular, unter den gemeinsamen Gesamtgrenzen** · A – rein numerisch wie heute · C – freie Effekte (nicht empfohlen) |
| **G6** | Verwendung von Material und Trophäen | **B – freiwillige Anfertigung bei Handwerkern, Trophäen-Unikate begrenzt durch Weltinhalt** · A – nur Verkauf · C – Rezeptbuch-Crafting |
| **G7** | Lehrer und Meister | **B – Meister als Weltanker mit erzählter Bedingung, Engine prüft nur Belegbares** · A – wie heute · C – Lehrerruf/Punkte (nicht empfohlen) |
| **G8** | Reisende Händler und Kalender | **B – zuerst Siedlungseigenart, Händler als Fahrplanfunktion; Kalender später (U8)** · A – Kalender und Händler gemeinsam später · C – dichter Kalender jetzt |
| **G9** | Persönliche Langzeitziele | **B – QUEST-12 auf Weltankern + sichtbare Lebensbilanz (Journal/Bestiarium/Taten)** · A – nur QUEST-12 später · C – zusätzlich 2–3 angebotene Startvorhaben, die der Spieler setzt |
| **G10** | Freiwillige Erschwernis | **B – nur als Tat, ohne Belohnungsbonus** · A – nicht verfolgen · C – mit Beutebonus |
| **G11** | Ungenutzte Bossbeute | **A – in User22 beobachten, keine Änderung** · B – Hinweis/Anlegen-Aktion an der Sonderbelohnung |
| **G12** | Legenden und Vorgeschichte | **B – wenige feste Legendenanker je Reich als Inhalt (langfristig)** · A – keine · C – generierte Weltgeschichte |
| **G13** | Registerpflege | **A – Ideen und Vorschläge dieser Forschung mit Quellen ins Register übernehmen (wie U11-A)** · B – nur Beobachtungen ergänzen |

---

## 14. Gestaffelter Plan und Abnahmematrix (für spätere Fachplanung)

| Stufe | Inhalt | Voraussetzung | Kernabnahme |
|---|---|---|---|
| **G0** (ohne Code) | User22-Beobachtung; Vertrags-/Inhaltsentwürfe G-01, G-04, G-10, G-17, G-32, G-35 | Nutzerentscheidungen G1–G13 | natürliche Belege; keine Mehrkosten |
| **G1** | Weltanker v1 (G-06, G-02, G-07, G-27) | Fachplan D D1a, .277 abgenommen | Determinismus (Swipe/Reload/Revision), Einmaligkeit, kein Fund ohne Anwesenheit/Suche, keine Spoiler im Spielerwissen, Fundkatalog im Gebietsrang, kein PULSE-Zusatzwurf, Tokenmessung |
| **G2** | Unikatmerkmal + Trophäen-Unikat; Meister; reisender Händler; Gründungsmerkmal als Mechanik; Taten | G1, E-W1-Fachplan | Caps-Regression, Ablehnung erfundener Merkmale, Fahrplan ohne Zustand, Lehrbedingung nur aus Belegen, NPC-Ablehnung möglich |
| **G3** | Anfertigung; neue Dungeons aus Ankern; Bosssignatur; Vorhaben/Journal/Bestiarium | G2, E-D2, KAMPF-04, D Phase 3 | Materialkalibrierung (2–3 Räumungen), keine Doppelbuchung, Partyansprüche, neue Kampagne + Revision |
| **G4** | Legendenanker, Zyklusmerkmale, Kalender, Regionaleffekte, D+-Inhalte | lange natürliche Kampagnen, D-Freigabe | Langzeitlauf, Farmhebel, Wirtschaftswirkung |

**Gemeinsame Gegenproben aller Stufen:** neue Kampagne desselben Builds mit Speichern, Neuladen, Fortsetzen und Revision; ein verworfener Zug entfernt Fund, Bindung, Wissen und Tat; derselbe Anker kann nicht zweimal gefunden werden; Spieler-UI zeigt nur Spielerwissen; Narrator erhält nur bei Anlass eine Zeile; Hash-Lesart nach G-44; keine Änderung an PULSE-Chance, XP oder bestehenden Preisen.

---

## 15. Registerabgleich (Vorschlag, nicht angewendet)

Vollständige Zuordnung in [Beleg 05](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/05_REGISTERVORSCHLAG.md). Zusammenfassung:

- **Bestehenden Einträgen zugeordnet (Beobachtung/Rest ergänzen, Status unverändert):** WELT-07 (G-06/G-07), WELT-08 (G-41), WELT-13 (G-32), WELT-16 (G-04/G-38), WELT-19/20 (G-01, Anker als Vorschattungsziel), WELT-21 (G-18/G-33 mit G03-Befund), KAMPF-04 (G-15), MON-05 (Bestiarium), MON-06 (G-11 Hort, G-22), PROG-05 (G-09), PROG-08 (G-13/G-27/G-39), QUEST-04 (G-10/G-11/G-12), QUEST-12 (G-28/G-31), HANDEL-08 (G-21 mit G05), HANDEL-09 (G-17/G-25), UI-I2/UI-I4 (G-29), UI-I5 (Beobachtung Bossbeute).
- **Neue Einträge (Vorschlag):** **WELT-24** Weltanker: verborgene Fundstätten, Besonderheiten und Legenden als Weltbestand · **WELT-25** Siedlungseigenart · **MON-07** Außergewöhnliche Individuen in Populationen (inkl. Rang-Irrläufer) · **PROG-15** Unikatmerkmal im gemeinsamen Effektvokabular · **PROG-16** Meister und besondere Lehrquellen als Weltanker · **TECH-18** Hash-Lesart seltener Ziehungen absichern.
- **Neue Entscheidung (Vorschlag, Reviewerempfehlung):** **ENT-129** Seltenheit per Dürreschutz/Pity, Neu-Würfeln, Echtzeit-Events, Belohnungsmultiplikator für Erschwernis – verworfen (Reviewer Claude, Forschung G). Keine Nutzerentscheidung.
- Alle Einträge `forschung: "G"` bzw. ergänzt; der Vorschlag wurde in einer Wegwerfkopie angewendet und mit `register.py` fehlerfrei geprüft (Beleg 05).

---

## 16. Grenzen dieser Untersuchung

- Keine natürliche Erprobung: Ob Weltanker, Unikate oder Meister tatsächlich motivieren, zeigt erst ein längerer persönlicher Lauf. Die Belege für Langzeitmotivation sind Spielerwünsche, keine Langzeitmessung.
- Simulationen bilden Häufigkeiten und Wert ab, nicht Erzählqualität oder Spielgefühl; alle Wahrscheinlichkeiten, Profile und Rezepte sind Annahmen.
- Die Usertest-Auswertung ist delegiert und stichprobenhaft gegengeprüft; die externe Recherche ist delegiert, ihre Urteile wurden gegen Kanon/Register korrigiert, einzelne Zitate nicht erneut abgerufen.
- .277 ist technisch abgenommen, aber noch nicht unabhängig reviewt; G nimmt seine Abnahme nicht vorweg und baut nur auf K3 als Richtung.
- Keine Aussage zu D–S-Inhalten über die beschlossene E-Richtung hinaus.
