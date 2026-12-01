# Fachplan I · Beleg 03 – Kulturkarten, Lorebook-Entwürfe, Gilde, Kalender, Namen, Untote und Geister

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Forschung I Beleg 04](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/04_REICHE_UND_KULTUREN.md)

**Status:** **[E] unverbindlicher Contententwurf** auf Grundlage bestätigter Richtungen (ENT-203–ENT-208, ENT-210, ENT-211, ENT-216). Kein Kanon, keine Produktänderung. Erzähltexte sind Englisch, weil Avereth englisch erzählt. Alle Namen in diesem Beleg sind Arbeitsnamen, sofern nicht als **[K]** gekennzeichnet.

Kennzeichnung wie im Hauptbericht: **[K]** bestehender Kanon · **[Z]** bestätigte Nutzerentscheidung · **[P]** Produktbestand .278 · **[T]** neuer technischer Vorschlag · **[E]** unverbindlicher Contententwurf · **[O]** offene Entscheidung.

---

## 1. Wissensklassen in Lore-Texten

Jeder Lore-Text dieses Belegs gehört genau einer Klasse an. Die Klasse steht im Kopf des Eintrags und entscheidet, wo er liegen darf.

| Klasse | Inhalt | Ort | Darf der Narrator es als Tatsache erzählen? | Beispiel |
|---|---|---|---|---|
| **Ö – öffentliche Überlieferung und Brauch** | was Menschen einer Kultur sagen, tun und glauben; was jeder Ortsansässige zeigen kann | Lorebook (schlüsselwortgetriggert) | ja, als Brauch oder Rede von Figuren; Glaubensinhalte bleiben Behauptung | „Hunters touch the scorched beam for luck“ |
| **W – objektive Weltwahrheit** | was wirklich geschah oder gilt, wenn es verborgen ist | nur `s.anchors` als geheimer Fakt (G-L2/D3), nie Lorebook | nein; nur bei LEARN-Szene als HIDDEN-Zeile | „Die Verteidiger brannten die Brücke selbst nieder“ |
| **K – kampagnenbezogen entstanden** | was in dieser Kampagne erzählt und gebucht wurde | Eventlog, Fold, Claims | ja, im Rahmen der gebuchten Fakten | „Wirtin Marla erzählte von den Steinkreisen“ |
| **R – Regel für den Narrator** | wie erzählt wird (Namen, Wegbeschreibung, Kulturhebel) | Narratorvertrag (statisch) oder Lorebook-Gerüst | – | „höchstens zwei Kulturhebel je Szene“ |

**Regel [T]:** Ein Lorebook-Eintrag enthält nur Klasse Ö und R. Ein Prüfschritt im Contentworkflow (Beleg 09 §4, Prüfung P7) lehnt Einträge ab, deren Text Wahrheitsmarker der Klasse W trägt (`[TRUTH]`, `truth:`, „in truth“, „actually“ in Bezug auf eine Legende).

---

## 2. Technische Lage des Lorebooks (Kurzfassung, Details in Beleg 01)

- Das Lorebook ist SillyTavern-World-Info (v0.14, 50 Einträge, ≈ 47 000 Zeichen, davon zwei konstant: #0 Weltidentität, #1 Kanon und Leerraum, zusammen ≈ 390 Tokens) **[P]**.
- Es ist als Character Lore an die Narratorkarte gebunden. Alle Einträge stehen auf Position 0 („World Info before“). Suchtiefe 2 Nachrichten, Budget 1 800 Tokens, keine Rekursion (alle Einträge `preventRecursion`), ganze Wörter, ohne Groß-/Kleinschreibung (global in ST, dokumentiert in `docs/LOREBOOK.md`) **[P]**.
- **Lore Bridge [P]:** Die Engine meldet bei jeder Narrator-Generierung den Reichsnamen, den Stadtnamen und den aktuellen Ortsnamen als nur durchsuchten, nie eingefügten Text an die World Info (`index.js:220–224`, `context.js:1176–1186`). Deshalb feuert der Reichseintrag (#42–#46, geschlüsselt auf den Reichsnamen) **in jeder Szene innerhalb seines Reichs**, die Stadtsaaten #47–#49 in jeder Szene in ihrer Stadt, der Gildeneintrag #26 (≈ 544 Tokens) in jeder Szene in einer Gildenhalle und – Nebenbefund – der Rechtseintrag #6 über den Schlüssel `court` in jeder Szene im Verdant Fang Court.
- Der Engineblock und die Narratorkarte werden nicht durchsucht. Planner, Extractor und Boardgenerator bekommen **keine** Lorebook-Inhalte; sie sehen nur Ortsnamen und Dungeontexte aus den Katalogen **[P]**.
- Gemessene World-Info-Last je Generierung: 363–1 712 Tokens, im Mittel 839 (`docs/LOREBOOK.md`).
- Natürliche Trefferquote **aus dem Chattext allein** (Probe P3, 13 Läufe, 220 Erzählerzüge, ohne Lore Bridge): Duskreach-Eintrag 17 % (Suchtiefe 2), Valedorn 10 %, Caelreth 2 %, Gilde 15 %, Goblins 19 %, Untote 15 %. Legendennamen und Kalenderwörter fielen in keinem Lauf.

**Folge für die Gestaltung [T]:**
1. **Ein Zusatz im Reichseintrag ist innerhalb dieses Reichs faktisch konstant.** Über die Lore Bridge feuert er in jeder Szene im Reich. Das ist für die örtliche Kultur erwünscht (Konsistenz), kostet aber jeden Zug. Deshalb bleibt der Reichszusatz kurz (Zielgröße ≤ 450 Zeichen ≈ 110 Tokens); alles Weitere geht in Teilkultur-Einträge mit engen Schlüsseln (Berufsgruppe, Institution, Grenzbegriff).
2. **Legendeneinträge sind billig, solange ihr Name nicht fällt.** Sie feuern erst, wenn Spieler oder Erzählung den Namen nennen, und dann nur für den nächsten Zug. Genau das ist gewollt (Beleg 06 §3). Sie dürfen deshalb **nie** auf Orts-, Stadt- oder Reichsnamen geschlüsselt werden, weil die Lore Bridge sie sonst in jeder Szene am Ort auslöst.
3. **Kalender braucht einen Engine-Anker, keinen Lorebook-Treffer.** Irdische Wochentage entstehen, weil nichts den Narrator an Avereths Wochentag erinnert. Ein Eintrag, der nur bei „Marketday“ feuert, hilft dagegen nicht (§5).
4. **Platzierung gegen Cache-Präfixe (Forschung F, ENT-272):** Im Standardpreset liegt World Info **vor** dem Narratorvertrag (Reihenfolge: Stil → World Info → Vertrag → … → Chat → Engineblock → Output-Vertrag). Jeder wechselnde Eintrag verschiebt damit den Beginn des veränderlichen Prompt-Teils vor den ≈ 38 000 Zeichen langen Vertrag. Die vorhandene Variante „Card before Lore“ tauscht Vertrag und World Info und ist dafür gebaut (`prompt_prefix_smoke.mjs`). Neue Einträge vergrößern den Unterschied zwischen beiden Varianten; sie ändern nichts an der Empfehlung, die Cachefrage nach ENT-257 gemessen zu entscheiden (Hauptbericht §6.4).

---

## 3. Kulturkarten der fünf Mächte

### 3.1 Aufbau

Eine Kulturkarte ist **kein Datensatz mit Pflichtfeldern**, sondern ein Lorebook-Text mit fester Gliederung. Gegenüber dem Schema aus Forschung I Beleg 04 §10 werden die Felder auf das reduziert, was im Spiel sichtbar wird (Begründung Beleg 09 §2):

| Abschnitt im Text | Herkunft im Forschungsschema | Warum er bleibt |
|---|---|---|
| ORDINARY LIFE | `build`, `food`, `values` | Architektur, Landschaft, Handwerk – erster Eindruck |
| AUTHORITY AND GUARANTEE | `service`, `address`, Gesellschaftsform | wer entscheidet, was ein Versprechen sichert |
| RANK, GUILD, ADVENTURERS | `on_rank`, `on_guild` | Kernhaltung zu Alaric |
| MONSTERS | `on_monsters` | Haltung, die Begegnungen färbt |
| LEARNING AND DEATH | `on_learning`, `on_death` | Lehrtraditionen, Religion und Tod |
| VOICES | `greeting`, `taboo`, `naming` | Begrüßung, Beleidigung, Namen |
| TENSIONS | `tensions`, `subgroups` | Teilkulturen und innerer Streit |
| COUNTER-RULE | Gegenfigur-Regel (Forschung I Beleg 09 IX-11) | verhindert Monokultur und Verhaltenszwang |

Jede Karte endet mit derselben Gegenregel: *„These are tendencies of a people, not rules for every person. Individuals differ by trade, region, history and temperament; at least one person in a scene may contradict the custom.“*

### 3.2 Valedorn Crown – „Breite statt Spitze“ (ENT-203: V-A Grundton, V-B Hauptstadt/Adel, V-C Flussstädte)

**Eintrag „CULTURE — Valedorn Crown“ [E]** – Vorschlag: als zweiter Absatz in den vorhandenen Reichseintrag #42 integrieren (≈ +620 Zeichen), damit kein zweiter Treffer entsteht.

```text
VALEDORN — HOW PEOPLE LIVE [PUBLIC CUSTOM]
Ordinary life: limestone, timber framing and tiled roofs; house arms over gates; temple bells keep the hours; bread, ale and river fish. Most power rests on written rights: town charters, temple land, hunting and ferry rights, dungeon licences. Disputes go to courts and patrons before blades.
Authority and guarantee: a seal or a patron's name makes a promise good; strangers are asked whose people they are. Crown officers are a daily sight on roads and in orchards (Crown road office, Crown orchards).
Rank and Guild: patronage and birth weigh more at court than Rank; a registered adventurer is respectable, an armed stranger without papers is suspect.
Monsters: managed land — foresters, game rights, wardens; dangerous Monsters near the heartland are rare and low.
Learning and death: temple schools, house tutors, guild apprenticeships. The dead are kept by temple wardens in grey; soul-return exists in the great temples and is argued over — who deserves it, and who pays.
Tensions: Crown and great houses; temple and court; capital manners and provincial speech; river towns that think in tolls and cargo.
```

**Teilkulturen [E] (eigene schmale Einträge, nur bei engem Treffer):**

| Eintrag | Schlüssel | Inhalt (Kurzfassung, Englisch im Eintrag) | Länge |
|---|---|---|---|
| Temple wardens | `temple warden`, `temple wardens`, `wardens of the dead`, `warden's lodge` | grey-clad order that keeps graves and crypts; rings gates at dusk; asks names, not ranks; regards the restless dead as a duty, not an enemy; does not sell access, grants it | ≈ 420 Z. |
| River towns | `river toll`, `toll bridge`, `bargemen`, `ferry right` | tolls, barges, ferry rights; merchants form a second nobility; prices are posted, not haggled | ≈ 380 Z. |
| Court of Crownheart (später, V-B) | `Crownheart court`, `great house`, `royal court` | houses compete for favour; a patron opens teachers and healers; fern bei frühen Kampagnen | ≈ 400 Z. |

**Natürliche Kanonkandidaten [Z, ENT-202]:** graue Tempelwächterkleidung, Kronstraßenamt, Kronobstgärten – im Eintrag als öffentliche Eigenart, nicht als Ort.

### 3.3 Caelreth – „Wissen hat Eigentümer“ (ENT-203: C-A+C-B in Städten, C-C im Westen, Land bäuerlich-skeptisch)

```text
CAELRETH — HOW PEOPLE LIVE [PUBLIC CUSTOM]
Ordinary life: slate roofs, glass and towers in the towns; seals on doors; college chimes and public disputations; fine college kitchens beside farm bread and herb wine. Outside the towns live farmers who distrust mages and their fees.
Authority and guarantee: a college's testimonial or a house's seal makes a promise good; strangers are asked which house or college they come from. Colleges hold chartered rights (courts of their own, dungeon access); old mage houses hold knowledge as family property and teach as a favour.
Rank and Guild: Rank without learning counts little in a salon; the Guild is a partner for samples and escorts and a rival over dungeon rights.
Monsters: subjects of study, licensed captures, specimen trade; in the west, agreed hunting limits with the Verdant Fang Court.
Learning and death: examinations, disputations, scholarships, copying as a rite; ancestors live on in archives and copied names. Academy blue marks college people.
Tensions: open colleges against closed houses; fees against gifted commoners; academy demand against village land; scholars who go too far into Court forests.
```

| Teilkultur | Schlüssel | Inhalt | Länge |
|---|---|---|---|
| Colleges and houses | `college`, `collegium`, `magister`, `academy blue`, `mage house` | Kollegien gegen Häuser; Gebühr und Gutachten; Wissen ist Eigentum; Ablehnung ist normal | ≈ 450 Z. |
| Border scholars (C-C, Westen) | `border grove`, `scholar's post`, `Court envoy`, `grove right` | Forschung nur mit Erlaubnis des Hofes; Rituale beim Betreten; Gelehrte als Diplomaten | ≈ 420 Z. |
| Farmland | `hedge-wise`, `field shrine`, `spring blessing` | Quellsegen, Feldschreine, Misstrauen gegen Magier; Tausch statt Gutachten | ≈ 350 Z. |

**Natürlicher Kanonkandidat [Z]:** blaue Akademiekleidung.

### 3.4 Duskreach – „Eine Mark, die verhandeln muss“ (ENT-203: D-A Ordnung, D-B Blackgate/Ostforts, D-C Moor und Hügel)

```text
DUSKREACH — HOW PEOPLE LIVE [PUBLIC CUSTOM]
Ordinary life: fieldstone from the quarries, patched walls, palisades and watchtowers; horns and smith hammers; smoked meat, stew and game. Monster hides, bone glue, armour plates, horses and stone feed the towns; where security holds, markets are busy and people prosper.
Authority and guarantee: almost everything is contracted — protection, service, border rights, mercenary terms; a man's word and a named surety make a promise good, and the contract court of Blackgate settles what words cannot. Strangers are asked what they can do.
Rank and Guild: Rank is protection; B- and A-rank commanders are popular heroes, and the realm feels the lack of an S-rank. The Guild is a lifeline and its hall a second garrison; adventurers are wanted, courted and blamed.
Monsters: daily management — palisades, snares, culls, a trade in parts; some villages spare a beast that keeps worse ones away.
Learning and death: drill and practice from those who survived; hunters' lodges, company apprenticeships, wall duty for all. The dead get a stone and a name; soul-return is a rumour from the capitals.
Tensions: pride against dependence on Valedorn; mercenary power against the Crown; border trade with the Dominion against border fear.
```

| Teilkultur | Schlüssel | Inhalt | Länge |
|---|---|---|---|
| Garrison and east forts (D-B) | `garrison`, `east fort`, `beacon`, `marcher` | Verdienstadel, Befehle in Not, Signalfeuer; Söldner als Nachbarn | ≈ 380 Z. |
| Moor and hill folk (D-C) | `moor village`, `peat`, `hill clan`, `bog-iron` | Versammlungen, gewählte Hauptleute, Tausch statt Münze, Gastrecht bindet beide Seiten | ≈ 400 Z. |
| Border market (Grenze zum Dominion) | `oath-stone`, `border market`, `guest-oath`, `oath-witness` | Marktfriede unter Eid, Dolmetscher, Koboldhändler, Waffenruhe; die Gilde ist dort Gast | ≈ 420 Z. |

### 3.5 Ashen Scale Dominion – „Eide, die älter sind als Städte“ (ENT-203: A-A Ordnung, A-C Konfliktquelle, A-B gedämpft)

```text
ASHEN SCALE DOMINION — HOW ITS PEOPLES LIVE [PUBLIC CUSTOM]
Order is a web of personal oaths: who swears owes service, who accepts owes protection, and oaths are public and remembered — often longer than humans remember them. Lineage, territory and personal authority count for more than offices.
Peoples: draconic and scaled lineages rule; kobolds — a small scaled people of their own — mine, carry, interpret and trade; drakes and ash-hounds are herd and hunting beasts, not people.
Rank and outsiders: Rank is a reason to rule and is tested; humans are received formally at border markets and oath-stones. Lineages sometimes hire human adventurers against poachers or oath-breakers on their land.
Learning and memory: the eldest remember treaties that humans have forgotten; quarrels with Duskreach are often quarrels about what an old oath said.
Tensions: long-lived rulers and short-lived subjects; young lines and old; trade with humans against pride.
Never a monolith: a kobold merchant may think oaths old-fashioned; a lineage lord may be generous.
```

**Kobolde [Z, ENT-211]:** eigenes Volk mit Eidtradition, eigene Artkarte (Beleg 08 §3.2). Körperplan bleibt `goblin` (vorhandener Alias), Art und Körperplan getrennt.

### 3.6 Verdant Fang Court – „Status wird verhandelt“ (ENT-203: F-A Grundordnung, F-C für Menschen, F-B selten/später)

```text
VERDANT FANG COURT — HOW ITS PEOPLES LIVE [PUBLIC CUSTOM]
Every lineage holds a territory marked by scent, notches and stones; crossing it asks leave. Status is bargained through territory, lineage, favours, challenges and old pacts — "Court" names that bargaining, not a palace.
Peoples: great beast lineages, transformed predators, forest spirits and other woodland species; many forest animals are not people at all.
Outsiders: humans meet the Court through duties and favours, not coin — planting, keeping silence, guarding a spring. A favour owed binds both sides. Border groves allow agreed gathering; scholars stay at posts the Court permits.
Rank and challenge: ritual challenges exist but are rare and serious; a champion may stand for a lineage.
Tensions: territory against clearing; lineage against lineage; spirits and beasts want different things; Caelreth's research against the dignity of the forest.
Never a monolith: some lineage heirs seek humans out; some spirits ignore pacts.
```

### 3.7 Kosten der Kulturkarten [T]

Die Entwürfe in §3.2–§3.6 sind der **Inhaltsvorrat** (≈ 600–680 Zeichen je Reich). Für das Produkt wird jeder Reichszusatz auf den Kern gekürzt (Zielgröße ≤ 450 Zeichen); der Rest wandert in Teilkultur-Einträge.

| Baustein | Zeichen (Produkt) | Tokens (≈ Z./4) | Wann feuert er | mittlere Mehrkosten je Erzählerzug |
|---|---:|---:|---|---:|
| Reichszusatz Valedorn/Caelreth/Duskreach | ≤ 450 | ≤ 110 | in jeder Szene innerhalb dieses Reichs (Lore Bridge), außerhalb bei Nennung (P3: 2–17 % aus Chattext) | in Startkampagnen praktisch jeder Zug: ≈ 90–110 |
| Reichszusatz Dominion/Court | ≤ 450 | ≤ 110 | nur bei Nennung oder Aufenthalt im Monsterreich | in Startkampagnen ≈ 0 |
| Teilkultur (je) | 350–450 | 90–115 | nur bei engem Schlüssel (Tempelwächter ≈ 8 % aus Chattext, übrige geschätzt unter 5 %) | unter 10 je Eintrag |

**Bewertung:**
- Die Reichszusätze verschieben die mittlere World-Info-Last von 839 auf etwa 930–950 Tokens. Das liegt im Budget von 1 800 Tokens und wächst nicht mit der Kampagne.
- Sie konkurrieren nicht mit dem budgetierten Engineblock (1 400 Tokens), weil World Info getrennt davon eingefügt wird. Sie konkurrieren aber mit anderen Lorebook-Treffern im World-Info-Budget; bei 1 800 Tokens schneidet ST nach `order`. Die Reichseinträge haben `order` 300 (hoch) und bleiben damit erhalten.
- Die Abnahme misst die tatsächliche World-Info-Last mit dem vorhandenen `tools/lorebook_audit.mjs` (Suchtiefe 2, Budget 1 800) über die Mock-Kampagnen und mit dem Host-Log (ENT-204: „nach Tokenmessung“). Nebenbefund für Fachplan F: Der Gildeneintrag #26 (≈ 544 Tokens) feuert über die Lore Bridge in jeder Hallenszene; er ist heute der größte faktisch konstante Lorebook-Posten am häufigsten Ort.

---

## 4. Gildenwappen und Plakette (ENT-207)

**Befund [N, Forschung I Beleg 10 §4.3]:** In 21 Läufen erschienen neun Wappen (am häufigsten Schwert und Stab: acht Läufe; gekreuzte Schwerter: vier; Schild mit Schwert: drei) und vier Plaketten (graues Metall mit Nummer, Zinn, Stahlscheibe, silbergrau mit Schild).

| Variante | Wappen | Plakette | Vorteil | Nachteil |
|---|---|---|---|---|
| **A [E, empfohlen]** | **Schwert und Stab gekreuzt hinter einem schlichten runden Schild**, Bronze auf dunklem Grün | handtellergroße Plakette aus dunklem Stahl, Wappen geprägt; Rückseite: Name, Registrierungshalle, Registernummer; **je Gildenrang über Novice eine Kerbe im Rand** | knüpft an die häufigsten natürlichen Motive an; neutral (kein Grau der Tempelwächter, kein Blau der Akademie, keine Kronenfarbe); Kerben sind wortarm erzählbar und mit sieben Gildenrängen verträglich | Kerbenzahl bei Legend (6) wird selten erzählt |
| B | offene Hand unter einem Stern | Metall je Rang (Zinn, Kupfer, Bronze, Silber …) | auffällig | Metallfolge suggeriert Wert und Machtrang; Verwechslung mit F–S |
| C | regionale Wappen, gemeinsame Plakette | wie A | regionale Farbe | widerspricht ENT-207 („einheitlich“) |

**Kanontreue:** Die Plakette zeigt nur **Gildenrang** (Novice–Legend), nie den **Machtrang** F–S (Lorebook #26: zwei getrennte Systeme). Das Messgerät der Registrierung bleibt offen (die Läufe zeigen sieben Varianten); Vorschlag: nicht festlegen, weil die Registrierung im Spiel einmal vorkommt.

**Lorebook-Eintrag „GUILD — Emblem and badge“ [E]** (≈ 430 Zeichen, Schlüssel `guild badge`, `guild emblem`, `guild crest`, `guild plaque`, `Guild badge`; P3: 4–7 % Treffer mit den allgemeinen Wörtern `badge`/`emblem`, deshalb nur die zusammengesetzten Schlüssel):

```text
GUILD — EMBLEM AND BADGE [CANON PROPOSAL]
Every branch of the Adventurers' Guild uses the same emblem: a sword and a staff crossed behind a plain round shield, bronze on dark green. A member carries a palm-sized plaque of dark steel stamped with it; the back bears the holder's name, the hall of registration and a registry number. The rim gains one notch for each Guild Rank above Novice. The badge shows Guild Rank only, never Power Rank. Halls differ in building and manners, never in emblem.
```

Zusätzlich [T]: Die Zeile kann einmalig bei der Registrierung in den Engineblock (`registration`-Ergebnis) statt ins Lorebook. Empfehlung: Lorebook, weil die Registrierung nur einmal vorkommt und spätere Erwähnungen dieselbe Beschreibung brauchen.

---

## 5. Wochentagsnamen (ENT-208, mit WELT-21)

**Befund [N]:** irdische Wochentage in drei Läufen („Tuesday“, „Friday“, „Sunday“). Ursache: Weder Engineblock noch Lorebook nennen einen Avereth-Wochentag.

| Variante | Namen | Bewertung |
|---|---|---|
| **A [E, empfohlen]** | **Hearthday · Ploughday · Millday · Forgeday · Marketday · Lampday · Restday** (Siebentagewoche) | Alltagsbedeutung statt Göttern (Lorebook #5: kein Pflichtpantheon); „Marketday“ verbindet die Woche mit dem wöchentlichen Markt aus Forschung G und löst UN4 (Stadt: täglich Stände, großer Markt am Marketday; Dorf: nur am Marketday); „every seventh day“ (Crownheart-Bittschriften) wird „every Restday“ |
| B | „first day … seventh day“ | robust, aber farblos |
| C | eigene Namen je Reich | mehr Farbe, aber dreifache Lernlast für Modell und Spieler; Grenzorte bräuchten Übersetzungen |

**Monsterreiche [E]:** Dominion und Court zählen nicht in Wochen („the Dominion counts by oaths kept and broken, the Court by seasons“); an Grenzmärkten gilt die Woche der Menschen. Monate und Jahreszeitennamen bleiben offen (nicht Teil von ENT-208).

**Technischer Anker [T, Teil von WELT-21 bzw. eigenständig klein]:**
- Wochentag = reine Funktion `weekdayOf(day) = WEEKDAYS[(day − 1) mod 7]` aus dem vorhandenen Spieltag der Engine-Uhr; kein Event, kein Zustand, kein Seed.
- Die vorhandene Zeitangabe im Engineblock erhält den Namen („Day 3 · Millday · evening“, ≈ +3 Tokens je Zug). Erst damit verschwinden irdische Wochentage verlässlich, weil der Narrator den Tag sieht.
- Lorebook „CALENDAR — the common week“ (≈ 300 Zeichen) mit Schlüsseln aus **irdischen und Avereth-Namen** (`Monday` … `Sunday`, `Hearthday` … `Restday`, `market day`). Er feuert genau dann, wenn ein irdischer Name gefallen ist, und korrigiert für die Folgezüge.
- Der Kalender von WELT-21 (Markttage, Feste, Händlerzüge) baut später auf derselben Funktion auf. Die Woche allein ist kein Kalenderpaket: keine Feste, keine Preise, keine Ereignisse.

---

## 6. Regionale Namenskonventionen und Namensvorrat

**Befund [N]:** Brenna (4 Läufe), Tam (4), Harl (3 Läufe, 4 Personen, dazu Engine „Old Harl“), Marda (3 Rollen in einem Lauf), Doran, Sera, Hessa, Maren, Odrik, Tomas, Aldous. Ein Teil stammt aus Promptbeispielen (Beleg 02), der größere Teil aus Modellvorlieben.

**Grundsatz [T]:** Namenslisten im Lorebook erzeugen neue Monotonie – das Modell greift dann eben diese Namen. Die Konventionen beschreiben deshalb **Lautmuster und Bildungsweisen** und nennen höchstens drei Beispiele je Reich, ausdrücklich als Muster. Ein Laufzeit-Namensgenerator ist nicht vorgesehen (Auftrag §4).

| Reich | Ortsnamen | Personennamen | Beispielmuster [E] |
|---|---|---|---|
| Valedorn | Landschaft + Funktion (-watch, -ford, -mill, -heart, -wick); „Crown …“ für Ämter | Vorname + Herkunft („of Alder Mill“) oder Zunftname; Adel mit Hausnamen („House Varrow“) | *Edric of Fenholt*, *Mistress Alys Cooper*, *House Ambry* |
| Caelreth | Licht, Glas, Stern, Wasser (-mere, -hall, -light, -glass) | mehrsilbige Vornamen, akademische Beinamen („the Elder“, „Magister …“); Häuser mit alten Namen | *Magister Ilvane Corse*, *Tessaly of the Third College*, *House Orrimar* |
| Duskreach | Material + Bauwerk (-gate, -bridge, -wall, -moor, -stead) | kurze harte Vornamen, Beinamen aus Taten oder Handwerk („Rook“, „Tallow“) | *Bran Coldhand*, *Edda Lusk* [P Engine], *Wenna Spearwife* |
| Dominion | Feuer- und Gesteinswörter, Eidsteine | Liniennamen; Kobolde: kurze Rufnamen + Eidgruppe („Tikk of the Third Oath“) | *Line of Cinderfall*, *Skarri of the Ember Oath* |
| Court | Reviernamen statt Personennamen | Titel aus Rolle („Keeper of the Ridge“, „She Who Walks the Fen“) | *the Grey Matriarch of Thornward* |

**Narratorregel [E, R, für den Vertrag]:** *„Do not give a new person the first name of someone already known in this campaign, and avoid stock names (Brenna, Tam, Harl, Marda, Maren). Use the realm's naming pattern.“* Eine Engine-Prüfung auf doppelte Vornamen wäre neue Mechanik (EN klein) und erst bei fortbestehendem Befund sinnvoll (Hauptbericht §5.6).

**Gasthausnamen als Namensvorrat [Z, ENT-202]:** Die vier natürlichen Namen werden ihrem Herkunftsreich zugeordnet und um Muster ergänzt; sie sind **keine festen Orte** und erscheinen nicht im Startbaum.

| Reich | Vorrat [E] | Herkunft |
|---|---|---|
| Valedorn | *the Drowned Oar*, *the Mitre and Key*, *the Ferryman's Rest* | Drowned Oar natürlich (U04 Alderwatch) |
| Caelreth | *the Drowned Lantern*, *the Lens and Ladle*, *the Third Bell* | Drowned Lantern natürlich (U01/U02 Glassmere) |
| Duskreach | *the Wethered Bridge*, *the Copper Kettle*, *the Broken Spear* | Wethered Bridge (U12), Copper Kettle (Fachplan B aus Testläufen) |

Lorebook-Ort: als ein Satz je Reich im Abschnitt VOICES der Kulturkarte („inn names here name a thing and its fate: the Drowned Oar …“). Die Narratorregel „ein etablierter Name bleibt“ gilt unverändert.

---

## 7. Präzisierung der Stadtbeschreibung zu anderen Völkern (ENT-206)

**Produktbestand [P]:** `content/rules.json` Z. 472, Größe `city`, Tageszeit `day`: „crowded: residents and stallholders, …, craftsmen at open fronts, **now and then folk of other peoples**“. Diese Zeile gilt für jede Stadt jedes Reichs und erreicht den Narrator über den Abschnitt SETTLEMENT LIFE.

**Problem:** „other peoples“ kann als Einladung zu Elfen, Zwergen oder Tiervolk gelesen werden (Kanon §8: keine automatische Einführung klassischer Fantasyvölker).

| Variante | Text | Bewertung |
|---|---|---|
| **A [E, empfohlen]** | „…, now and then travellers from other realms in their own dress“ | Kanontreu, wirkt in jeder Stadt; sapiente Monster nur dort, wo die Siedlungseigenart einen Grenzmarkt nennt (§3.4, Beleg 04) |
| B | „…, now and then travellers from other realms, and at border markets an oath-bound kobold trader“ | zeigt ENT-206 vollständig in einer Zeile, bringt Kobolde aber auch nach Glassmere und Alderwatch |
| C | unverändert | Mehrdeutigkeit bleibt |

**Umsetzung [T]:** Textänderung in `rules.json` (dynamischer Abschnitt, kein Cache-Präfix betroffen), dazu ein Satz in den Siedlungskarten echter Grenzmärkte (Beleg 04 §4). Paket I-P0 (Textpflege) oder I-P3 (Siedlungseigenart).

---

## 8. Untote und Geister

**Befund [P]:** Lorebook v0.14 hat keinen Eintrag zu Untoten oder Geistern; Körperpläne `skeleton`, `ghoul`, `spirit` existieren; natürliche Boards führen Ghule als F-Jagd in Gräberfeldern aller drei Startstädte (9 Läufe), der Inhalt setzt Ghule tief in Old Crown.

**Entwurf „WORLD — The restless dead“ [E]** (≈ 760 Zeichen; Schlüssel `undead`, `restless dead`, `ghoul`, `ghouls`, `skeleton`, `skeletons`, `barrow`, `crypt`, `haunt`, `haunted`; P3: 15–22 % Treffer mit einem ähnlichen Schlüsselsatz):

```text
WORLD — THE RESTLESS DEAD [PUBLIC KNOWLEDGE + GENERATION SCAFFOLD]
The dead do not rise without a cause: an unburied or dishonoured death, a broken grave, a binding oath or curse, dungeon mana, or rare death-magic. Undead stay where their cause is and do not breed; their number follows the dead and the cause, not time.
Kinds: bound skeletons repeat their last duty; carrion ghouls gather where the poor or the fallen were buried badly, and older crypt-ghouls lie deeper in bound tombs; a rare thinking undead is old, strong and has reasons.
People answer with burial, consecration, restitution or breaking a bond — temple wardens in Valedorn, memorial stones in Duskreach, ancestral archives in Caelreth. Fighting the dead is possible; ending the cause ends the problem.
Not every grave is haunted, and not every old place holds the dead.
```

**Entwurf „WORLD — Spirits“ [E]** (≈ 560 Zeichen; Schlüssel `ghost`, `ghosts`, `spirit`, `spirits`, `wisp`, `wisps`, `will-o'-the-wisp`; P3: 2–3 %):

```text
WORLD — SPIRITS [PUBLIC KNOWLEDGE + GENERATION SCAFFOLD]
A spirit is bound to something: a place (spring, grove, bridge), a death or wrong, a mana source, or a lineage of the Verdant Fang Court. What binds it shapes what it wants — protection, rest, remembrance, balance, a message carried. Wisps of moor and fog may be curious or misleading; following one is a risk, not a curse.
A spirit is not hostile by nature; it reacts to what is done to the thing it is bound to. Gifts, respect, keeping a prohibition or righting a wrong can settle one; some may be fought, few can be bargained with.
```

**Grenzen [T]:**
- Kein Eintrag nennt Old Crown oder dessen Bewohner; die Einstiegsdungeons bleiben auch in der Lore unverändert (ENT-215). Der allgemeine Satz zu „older crypt-ghouls“ erklärt Old Crown, ohne es zu benennen.
- „Fighting the dead is possible“ hält die Gewaltfreiheit offen, ohne einen gewaltfreien Dungeon-Endstatus zu versprechen (ENT-214).
- Die aggressive Tendenz des Körperplans `spirit` bleibt Kampfdefault (`monsters.json`), keine Weltaussage. Die Artkarten (Beleg 08) nennen Gründe gegen Kampf.

---

## 9. Übersicht der Lorebook-Entwürfe

| # | Eintrag | Art | Schlüssel (Kurzform) | Größe | Paket |
|---|---|---|---|---:|---|
| 1 | Valedorn-Kultur (Zusatz in #42) | Ö | wie #42 | ≈ 620 Z. | I-P1 |
| 2 | Caelreth-Kultur (Zusatz in #43) | Ö | wie #43 | ≈ 640 Z. | I-P1 |
| 3 | Duskreach-Kultur (Zusatz in #44) | Ö | wie #44 | ≈ 680 Z. | I-P1 |
| 4 | Dominion-Kultur (Zusatz in #45) | Ö | wie #45 | ≈ 640 Z. | I-P1 |
| 5 | Court-Kultur (Zusatz in #46) | Ö | wie #46 | ≈ 600 Z. | I-P1 |
| 6–13 | Teilkulturen (Tempelwächter, Flussstädte, Kollegien, Grenzgelehrte, Ackerland, Garnisonen, Moor/Hügel, Grenzmarkt) | Ö | enge Begriffe | je 350–450 Z. | I-P1 (Tempelwächter, Kollegien, Grenzmarkt zuerst) |
| 14 | Gildenwappen und Plakette | Ö | `guild badge` … | ≈ 430 Z. | I-P1 |
| 15 | Gemeinsame Woche | Ö + R | irdische + Avereth-Tage | ≈ 300 Z. | I-P1 + Engine-Zeile |
| 16 | The restless dead | Ö + R | `undead`, `ghoul` … | ≈ 760 Z. | I-P1 |
| 17 | Spirits | Ö + R | `ghost`, `spirit` … | ≈ 560 Z. | I-P1 |
| 18–21 | Artkarten Goblins, Kobolde, Oger, Waldgeister | Ö | Artnamen | je 400–550 Z. | I-P1 (Beleg 08) |
| 22–25 | Legenden L0–L3 (nur Überlieferungen) | Ö | Legendennamen | je 500–700 Z. | I-P1 (Legenden-S1) (Beleg 06) |
| – | Anpassung #47–#49 (Stadtsaat „bewusst offen“) | R | wie heute | ±0 | **mit I-P3**, sonst Widerspruch zur Eigenart (Beleg 04 §2) |
