# Ansatz D2 – Freie dynamische Generierung mit Vertragsgrammatik (LLM-first)

Stand 15.12.2026 · Forschungsentwurf für den Vergleich der Questansätze · Grundlage: Produkt A0 `2d6d393d` (.292, board-5.9), Recherchen R1–R8, Nutzerauftrag 00 und DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215. Keine Produktänderung, keine Modellaufrufe. Codeangaben stammen aus den Recherchenotizen und wurden stichprobenartig am A0-Checkout bestätigt.

Kennzeichnung: **[heute]** = in A0 vorhanden · **[neu]** = von D2 vorgeschlagen · **[Entscheidung]** = braucht eine Nutzerentscheidung oder Kanonänderung.

---

## 1. Kernidee

Das Gildenbrett wird zur Redaktion einer lebenden Region. Jeden Spieltag plant die Engine die Aushangplätze: Art, Stufe, Ort, Auftraggebertyp und Motiv. Das Sprachmodell schreibt in diese Plätze kleine Abenteuer mit Auftraggebern, Ausgangslage, verdeckter Wendung, Etappen und mehreren Wegen. **Das Modell darf alles erfinden, was erzählt wird, aber nichts, was gebucht wird.** Mechanisch Relevantes muss in einer geschlossenen Vertragsgrammatik stehen: Etappen × engineprüfbare Bedingungen × alternative Ausgänge. Die Engine prüft das lokal, repariert es oder ersetzt es durch eine Vorlage. Stufe, Lohn, XP, Orte sowie die Identität von Personen, Wesen und Dingen legt die Engine fest. Stimme, Wendung, Figuren und Wahlmöglichkeiten kommen vom Modell. Damit die Freiheit nicht mit Wartezeit bezahlt wird, schreibt das Modell im Leerlauf auf Vorrat und reicht Aushänge im Laufe des Spieltags nach. Das Brett bei Ankunft entsteht ohne Wartezeit aus Engineplätzen und Vorrat.

### Warum ein Spieler das lieben würde
- **Jedes Brett liest sich wie die Lokalzeitung einer echten Gegend.** Ashbridge riecht nach Gerberei, Brückenzoll und Goblins am Steinbruchpfad. Alderwatch handelt von Tempelgütern, Most und Gerippen auf dem Vigil Field, Glassmere von Schürfrechten und verbotenen Grabungen. Die Orte sind echte Atlasnamen und erscheinen nach der Annahme als goldene Raute auf der Karte.
- **Aushänge haben ein Geheimnis.** „Es waren Goblins, sagt der Fuhrmann.“ Erst vor Ort enthüllt die Engine, was wirklich war. Die Wahrheit ist schon bei der Veröffentlichung gezogen; Swipen ändert sie nicht.
- **Es gibt echte Entscheidungen.** Zur Aufgabe bringen oder erschlagen, das Prisma dem Magister geben oder dem Siegelamt, den Leithirsch schonen oder den Auftrag verlieren. Alle vollen Wege zahlen gleich. Sie unterscheiden sich in der Welt, nicht in der Beute.
- **Kampagnen fühlen sich verschieden an.** Ein Motivstapel, Kampagnenspannungen und wiederkehrende Auftraggeber werden pro Kampagne anders gezogen. In der einen kommt die braune Flut früh, in der nächsten zieht die Akademie Schürftage ein.
- **Die Schwierigkeit ist ehrlich.** Stufe, Gruppengröße, Gefahr und XP stehen vor der Annahme auf der Karte, berechnet von der Engine, nicht behauptet vom Modell.
- **Niemand wartet am Schalter.** Das Brett steht bei Ankunft sofort. Was noch fehlt, heftet „der Schreiber“ im Laufe des Tages nach.

### 1.1 Die Vertragsgrammatik auf einen Blick
| Baustein | Inhalt | Wer bestimmt |
|---|---|---|
| **Rollen** (≤ 4 + Wahrheitsrollen) | ORT (Atlasname aus der Ortsliste), GRUPPE (Population eines Ankers), WESEN (Einzelwesen), PERSON / MENSCHEN (NPC-Vorlage), DING (geankertes Objekt) | Modell wählt und benennt, Engine vergibt IDs und legt Weltbestand an |
| **Etappen** (1–3) | Text, den der Spieler kennt, plus 1–3 Wege | Modell |
| **Wege** | Konjunktion von 1–2 **Atomen**, Folge: nächste Etappe, Enthüllung oder ENDE:voll / ENDE:teil | Modell, Engine prüft die Erreichbarkeit |
| **Atome** (geschlossen) | ANKUNFT, ERLEGEN, VERTREIBEN, BEZWINGEN, ERGEBEN, BEGLEITEN, BERGEN, ÜBERGEBEN, RÄUMEN, später AUSHARREN | Engine liest ausschließlich Enginefakten (§4.2) |
| **Modifikatoren** | TABU (Töten oder Verlieren eines Ankers macht Wege unerfüllbar), FRIST (Spieltag) | Modell schlägt vor, Engine setzt Fristen |
| **Wahrheiten** (2–3) | verdeckte Varianten der nächsten Etappe samt eigener Rollen | Modell schreibt sie, Engine zieht eine bei der Veröffentlichung |
| **Teilstufe** | 50 %-Ausgang nach einer bestimmten Etappe | Modell benennt sie, Engine rechnet |
| **Nicht verhandelbar** | Stufe, Questtyp, Gold, XP, Fenster, Gruppengröße, Ort-IDs, Fristlänge | allein die Engine |

---

## 2. Brettmodell

### 2.1 Grundsatz: Die Engine plant, das Modell füllt
Heute schreibt das Modell das ganze Brett in einem Aufruf (`boardRequest` guild.js:1464, `parseBoard` :1697). Die Engine prüft danach und repariert notfalls (R1). D2 kehrt die Verantwortung um. Ein deterministischer **Slotplan** der Engine, ohne Modell und mit fmix32-Würfen nach ENT-284/295 bzw. TECH-18, legt zuerst fest:

1. welche Plätze das Brett heute hat und welche Art sie haben,
2. die Stufe je Platz,
3. die zulässigen Orte (Atlas-Namensauszug der Landschaft des Hauses und ihrer Nachbarn),
4. die Motivkarte, die Auftraggeberkarte und die Regionalzeile je freiem Platz,
5. ob eine Räumung tatsächlich angeboten werden kann.

Erst dann füllt das Modell die freien Plätze. Jagd, Räumung und Einstieg sind mechanisch vollständig von der Engine bestimmt. Das Modell gibt ihnen höchstens einen Satz Lage und einen Auftraggeber. Gelingt das nicht, gilt der Vorlagentext.

### 2.2 Slotarten und Zusammensetzung
| Slot | Anzahl | Mechanik | Text | Wann |
|---|---|---|---|---|
| **R – Räumung** | 0–1 | RÄUMEN(Dungeon, Ebene); Stufe = Ebenenreferenz (`clearReference` living.js:1127) | Vorlage, optional ein Satz Lage vom Modell | nur bei `räumbarJetzt` (§2.5) |
| **K – Kampf/Jagd** | ≥ 1, ohne R-Slot 2 | ERLEGEN oder VERTREIBEN einer Population (heutiger Jagdvertrag) | Vorlage + Lage | immer |
| **E – Einstieg** | 1 auf dem ersten Brett | wie K, Stufe 1–4, Gruppengrenze (§2.4) | Vorlage + Lage | erstes Novizenbrett der Kampagne |
| **F – Frei** | 2–3 | volle Grammatik, 1–3 Etappen | Modell | immer |
| **S – Selten** | 0–1 (statt eines F) | volle Grammatik, Sonderwesen oder seltener Ort, Lohn ×1,25, Questtyp eine Stufe höher | Modell | wenn ein Seltenheitskeim fällig ist (§2.7) |

Richtgröße sind 5 Aushänge, erlaubt sind 4–6. Hauptstädte bekommen einen zusätzlichen F-Platz, weil dort heute nie ein Dungeon in der Nähe liegt (R6 §3.1). Weil K- und R-Plätze ohne Modell entstehen, ist die Wunschforderung „≥ 1 weiterer Kampfauftrag“ **modellunabhängig garantiert**. Heute kann ein gültiges Brett die Räumung verlieren und auf 2 Jagden fallen (R1 §3).

### 2.3 Levelvarianz ohne Skalierung
- **F-Plätze:** Stufe gleichverteilt aus 1–13 (`fmix32(Saat, Haus, Rang, Tag, Slot)`). Die Varianz deckt damit ausdrücklich „1 bis 12/13“ aus DISK §2.4 ab.
- **K-Plätze:** zuerst ein Populationsfenster aus {1-3, 4-7, 8-11, 12-14} mit Gewichten 3:3:2:1, dann die Stufe gleichverteilt im Fenster. Ist am gewählten Ort schon eine Population dieser Art gebunden (`habitatWhy`, guild.js:1291), gilt deren Fenster. Bindung schlägt Zufall.
- **R-Plätze:** die tatsächliche Ebenenreferenz, nie ein Würfel (DISK §2.4: „tatsächliche Etagengefahr“).
- **Streuprüfung statt Pflichtgruppen:** Liegen alle Nicht-R-Stufen innerhalb von 4 Stufen, wird der F-Platz, der dem Median am nächsten liegt, einmal deterministisch neu gewürfelt. Es gibt keine Gruppen 4–7/8–11/12–14 (`legacy_required_levels` entfällt).
- **Keine Spielerstufe in irgendeinem Wurf (ENT-05).** Die Karte zeigt rein zur Anzeige „Für dich: hart“.
- **Questtyp aus der Struktur, nicht vom Modell [neu]:**
  - *minor*: kein Kampfatom, oder ein E-Slot.
  - *standard*: mindestens ein Kampfatom (ERLEGEN, VERTREIBEN, BEZWINGEN, ERGEBEN, RÄUMEN).
  - *dangerous*: Sonderwesen, oder drei Etappen mit einer Kampfgruppe ab Fenster 8, oder S-Slot mit Kampf.
  - *major*: nie auf F-Brettern.

  Damit sind die heutigen Lücken „major-Jagd ungeprüft“ und „REACH L14 standard = 2.100 XP für einen Spaziergang“ (R1 Überraschungen 5/6) geschlossen.
- **Lohn [neu, Engine statt Prüfvermerk]:** Gold = linearer F-Richtwert der Stufe aus 30–80 / 90–180 / 200–350 / 350–600 (`rules.json` 534–550) × Etappenfaktor (1 → 1,0; 2 → 1,15; 3 → 1,3) × Wohlstand des Auftraggebers (knapp 0,85, üblich 1,0, großzügig 1,15) × 0,7 ohne Kampfatom × 1,25 bei Selten. Gerundet wird auf 5. Das Modell wählt nur das Wohlstandswort. XP = `questXp` (progression.js:79) aus Stufe und Questtyp, fixiert bei der Veröffentlichung wie `settle` heute (contract_terms.js:231). Die Teilstufe beträgt 50 %, abgerundet (`PARTIAL_SHARE`).

### 2.4 Startbrett-Garantie: ein bewältigbarer Kampf L1–4
Ersetzt S14/ENT-377/384 („genau L1, qty 1, minor“, `introSubstitute` guild.js:1907) **[Entscheidung]**.

- **Stufe:** L ∈ {1,2,3,4}, Gewichte 1:2:2:1.
- **Anker:** gewöhnlicher Bauplan, Nahkampf. Bei Stufe L muss gelten: skaliertes HP ≤ 45 und ATK ≤ 15.
  - Nach R8 §7 bestehen Wolf, Reh, Schlange, Greifvogel, Ratte und Gliederfüßer bis L4, die Katze bis L3, Skelett und Wassertier bis L3 bzw. L2, Schleim bis L2 und der Keiler nur auf L1.
  - Goblins werden ausgeschlossen (Sapienzwiderspruch, R5 C2).
- **Gruppengrenze:** höchstens 2, bei L4 genau 1. Dafür bekommt der Vertrag ein neues Feld `q.hunt.group_max`, das `quarry.js` beim Ziehen der Gruppe beachtet (`hunt_groups` würfelt heute 1–4 mit P(4) = 13 %). **[neu, S]**
- **Ort:** ein ruhiges Teilgebiet am Startort, als kleine Inhaltsliste „Einstiegsorte“ aus der Startgebietstabelle R6 §5.4:
  - Ashbridge: Plover Reach, Miller's Run
  - Alderwatch: Plank Meadows, Pippin Banks
  - Glassmere: Lantern Edge
  - Blackgate: The Long Musters
  - Asterhall: Readers' Bend, Silver Balance
  - Crownheart: Petitioner's Bank, Three Banners
- **Fenster:** 1-3, bei L4 4-7. Ein Fenster 1-1 wird nie mehr gesetzt. Damit entfällt die R1-Überraschung, dass der Einstieg eine Wolfspopulation „für immer 1-1“ festnagelt.
- **Vorrang:** Der E-Platz ist ein K-Platz. Fällt das Modell aus, gilt der Vorlagentext („Hechte in den Aalreusen“ → „Erlegt oder vertreibt zwei Hechte am Wicker Pool“). Die Garantie hängt an keinem Modellaufruf.
- **Optional [Entscheidung]:** Auf jedem Novizenbrett liegt mindestens ein Aushang ≤ L5, ohne Gruppengrenze. Das ist Zusammensetzung, kein Gnadenmechanismus (ENT-161). Ich empfehle es nicht zwingend.

### 2.5 Räumungsangebot: Zyklen, Fremdräumung, Annahme, Clear-Credit
`räumbarJetzt(d, n)` ist eine reine Leselogik der Engine **[neu, S]**. Sie gilt, wenn alles Folgende zutrifft:

1. Ebene n steht im Gildenbuch und passt zum Rang (`fittingLevels` guild.js:1616).
2. Die aktuelle Instanz `l<n>c<zyklus>` (living.js:154) hat kein `dungeon.cleared`, gleich von wem.
3. Der Spieler hat keinen aktiven Räumungsvertrag mit dem Schlüssel `clear:<d>:<n>` (`activeClearConflict` guild.js:166).
4. Ist der Dungeon noch nicht etabliert, gilt er als räumbar, denn vor dem Kontakt ist er statisch (R1 §8).

Ist die Ebene nicht räumbar, entfällt der R-Platz. Statt eines toten Angebots zeigt das Brett eine Infozeile, etwa „Mossback Warrens, Ebene 1: geräumt (Graue Wimpel). Die Gilde schreibt sie nach der Erneuerung in etwa 1 Tag 6 Std. wieder aus.“ (`renewText` living.js:1253, eingedeutscht).

| Ereignis | Heute (A0) | D2 |
|---|---|---|
| Gelistete Räumung, Ebene wird geräumt (eigene oder fremde) | bleibt bis Tagesende, mit Notiz (ENT-344 DQ1-B, guild.js:541–546) | **zurückgezogen**: `quest.status listed→withdrawn by:'board' reason:'cleared'` im nächsten Enginelauf, ohne Modellaufruf **[Entscheidung: DQ1-B ändern]** |
| Ebene erneuert sich (`dungeon.reset`) | nichts | beim nächsten Lesen oder bei Ankunft heftet die Engine wieder eine Räumung an (Vorlage, ggf. früherer Lagesatz), ohne Aufruf |
| Angenommener Vertrag, Fremdräumung | Vertrag bleibt aktiv, nur eigener Clear nach der Erneuerung zählt (ENT-344/350) | unverändert; die Karte sagt auf Deutsch, was gilt |
| Clear vor der Annahme | zählt nicht (`clearDone` living.js:1143) | unverändert |
| Eigener Clear nach Annahme | `creditContracts` living.js:296, erster Credit bleibt | unverändert |
| Fremde Gruppen auf einer vergebenen Ebene | räumen ungehindert (U24: 300 XP und Beute verloren) | **Gildenvorrang [Entscheidung]**: Solange der Spieler einen aktiven Räumungsvertrag für die Ebene hat, überspringen Fremdgruppen sie im laufenden Zyklus (`partyEvents` living.js:982) |

Nur drei Engine-Dungeons haben eine F-Ebene: Mossback F1, Glimmerdeep F1 und Old Crown F1 (R6 §3.1). In Hauptstädten gibt es deshalb keinen R-Platz. D2 erlaubt organische Dungeons (ENT-483) **nur** im S-Slot als Abschluss eines Abenteuers. Die Engine gründet sie mit `establishEvents` (living.js:187) und Standardspannen. Die 30 Atlas-Dungeonnamen ohne Enginedaten bleiben für Autorenarbeit reserviert (I-P7), damit kein Modell „Scarp Hold“ falsch vorwegnimmt.

### 2.6 Rollierendes Brett: Erneuerung, Ablauf, Nachschub [Entscheidung]
Heute entsteht an jedem neuen Spieltag ein ganz neues Brett, und Ungenommenes verfällt (`postBoard` guild.js:2243). D2 rolliert stattdessen:

| Art | Lebensdauer ungenommen | Ersatz |
|---|---|---|
| K | 2 Spieltage | Engine, ohne Aufruf |
| F | 3 Spieltage | Vorrat oder Nachschub |
| S | bis 5 Spieltage oder genommen | einmalig |
| E | bis genommen, längstens 3 Tage | entfällt danach |
| R | so lange die Instanz räumbar ist | Engine |

- **Pro Tag entstehen nur die fehlenden Plätze.** Im Mittel sind das 1–2 F-Plätze je Haus und Tag statt 5 neue. Das ist der wichtigste Kostenhebel des Ansatzes.
- **Nachschub:** Steht ein F-Platz bei Ankunft nicht bereit, zeigt das Brett „1 Aushang folgt – der Schreiber schreibt noch“. Der Erzähler kennt diesen Zustand (Erweiterung von `boardState`, context.js:1035). Sobald der Hintergrundaufruf fertig ist, bucht die Engine den Aushang an der nächsten Zuggrenze als `quest.created` mit Kennzeichen „frisch“, im Datensatz dieses Zuges.
- **Rückzug durch die Welt:** Stirbt die PERSON eines ungenommenen Aushangs anderswo, oder ist der Ort als falsch gemeldet (`known:false`), zieht die Engine den Aushang mit Grund zurück (`listingsGone`).
- **„Von anderen genommen“** bleibt bei 0 (`taken_by_others_pct_per_day`), um keinen Frust zu erzeugen.

### 2.7 Seltenheit
Seltenheit hängt am **Weltbestand, nicht am Brettwürfel**. Fensterseltenheit lässt sich um den Faktor 4,5–5,1 farmen, Weltanker nicht (R5 §8).

- Beim Kampagnenstart zieht die Engine je Reich 3 **Seltenheitskeime** aus einer kuratierten Liste mit je einem Fälligkeitstag. Beispiele:
  - „Zug der Kronenhirsche“ (Ashbridge March, Phase 3),
  - „Die Ritter unter dem Pflug“ (Valedorn-Expedition),
  - „Der Schlammkönig“ (Long Fen).
- Ein fälliger Keim belegt beim nächsten Brett des Reichs einen F-Platz als S-Slot. Er erscheint **einmal pro Kampagne** und zählt für die Beförderung wie ein gewöhnlicher Vertrag.
- Lohn ×1,25. Kein gebuchter Gegenstand: Gegenstandsbelohnungen sind nicht gebaut, und die Wertregel FP-G §2.4 bleibt. Die Karte trägt das Siegel „Selten“.
- **Sonderwesen** (WESEN mit Elite-Profil) stammen nur aus einem Engine-Vorrat je Reich (≤ 3, FP-G Designationssperre, ENT-174ff). Das Modell wählt und kleidet ein, es erschafft nie.

### 2.8 Regionale Färbung und Unterschiede zwischen Kampagnen
Der Slotplan gibt jedem F-Platz eine **Regionalkarte** mit:
- Reich und WAYS-Brauch,
- Landschaft mit politischem Raum und der Konfliktzeile der Atlasplatte (z. B. Ashbridge March, *Mark der Brücken*: „Brückenzoll, Gerber und Knochenleim ernähren die Stadt“),
- den `pressures` der Siedlung (lore.json),
- einer **Auftraggeberkarte** aus einer Reichsliste (R5 §7):
  - Duskreach: Ostwache, Vertragsgericht, Jagdhäuser, Flößer
  - Valedorn: Tempelwärter, Mostpressen, Fährleute, Pilger
  - Caelreth: Magister, Siegelamt, Linsenschleifer, Archiv
  - Dominion: Gesandte der Linien, Eidzeuginnen
  - Court: Gastlinien, Quellhüter

Dazu kommt der **Atlas-Namensauszug** der Landschaft: Teilgebiete, Fundstellen, Ruinen, Jagdgebiete und Wälder. Das ist eine kleine, read-only zur Bauzeit erzeugte Inhaltsdatei ohne Geometrie, getrennt von den Platten (WERKSTATT §5) **[neu, Entscheidung]**. Weil die Rollen-ORTE aus dieser Liste kommen, bindet die Atlasprojektion sie exakt (projection.js:113–116). Die Marker stehen dann an der richtigen Stelle statt „Lage nicht kartiert“ (R6 §6.4).

**Kampagnenunterschiede** entstehen aus drei engine-gezogenen Größen:
1. Je Reich zwei **Kampagnenspannungen**, z. B. „Die braune Flut kommt früh“, „Die Ostforts zahlen doppelt für gehärtete Häute“, „Die Akademie zieht Schürftage ein“. Sie stehen in jeder Slotkarte des Reichs.
2. Die Reihenfolge des **Motivstapels** (§2.9).
3. Drei **wiederkehrende Auftraggeber** je Haus, beim ersten Brett aus der Auftraggeberkarte zu Personenankern gemacht. Nach einem vollen Abschluss legen sie einen **Folgekeim** in den Vorrat.

Freie Story-Fäden (D-Gedächtnis) dürfen höchstens einmal pro Brett zum Keim eines F-Platzes werden (ENT-82/QUEST-10). So wird aus der Bitte des Fuhrmanns Tomas endlich ein buchbarer Vertrag, ohne dass der Erzähler Verträge vergibt.

### 2.9 Wiederholung: Die Engine verhindert sie, der Prompt bittet nur
Prompthinweise allein haben versagt („RECENTLY COMPLETED HERE“, P31; danach trotzdem wieder „Goblins Mill Ford“, R4 C10). D2 setzt drei Engine-Schranken:
1. **Motivstapel je Haus:** 36 Situationskarten, ohne Zurücklegen gezogen und bei Erschöpfung neu gemischt. Beispiele:
   - Jemand kam nicht zurück · Geraubt und noch in der Nähe · Ein Tier verhält sich falsch
   - Ein Schwur ist gebrochen · Ein Ort sendet Zeichen · Ursache statt Symptom
   - Sicheres Geleit · Ein Tier, das niemand töten darf · Ein Fund zu groß für den Finder
   - Eine Brut, die man schützen oder jagen kann · Eine falsche Spur · Eine Schuld an Hinterbliebene
   - Ein verbotener Grund · Nachlese nach einer Räumung · …

   Kein Motiv kehrt zurück, bevor der Stapel durch ist.
2. **Fingerabdruck:** (Motiv, Hauptort, Hauptanker oder Personenvorlage, Auftraggeberrolle) sowie die Titelähnlichkeit (Jaccard über normalisierte Wörter ≥ 0,5) werden gegen die Aushänge der letzten 10 Spieltage des Hauses geprüft. Bei einem Treffer wird der Entwurf verworfen und ein Vorratsentwurf oder die Motivvorlage genommen.
3. **Ortsrotation:** Ein Hauptort, der in den letzten 5 Spieltagen Hauptort war, wird aus der Ortsliste des Slots entfernt.

„RECENTLY COMPLETED“ bleibt als billiger Kontext im Prompt. Prosa-Wiederholung („seit dem letzten Mond …“) löst das nicht, siehe §7.

### 2.10 Modellaufrufe und Latenz
Messbasis (R1 §14): heute 1 Aufruf je Brett (höchstens 2), etwa 3,5–4,7k Eingabe- und 1,05k Ausgabetokens. Auf Featherless GLM-5.3-Flash dauert das rund 55–58 s pro Antwort (≈ 19 Tokens/s), im Extremfall 167–197 s; auf schneller Route etwa 6 s. Die Wartezeit ist ungefähr proportional zur Ausgabelänge.

**Prompt je F-Platz** (Schätzung):
- Eingabe ≈ 2,1–2,5k Tokens: Grammatiksystem ≈ 1,45k mit Atomtabelle, Regeln, Form und einem Beispiel; Slotkarte ≈ 0,25k; Ortsliste ≈ 0,15k; Regional- und Auftraggeberkarte ≈ 0,2k; Meidenliste ≈ 0,1k.
- Ausgabe ≈ 400–600 Tokens.
- Dauer ≈ 21–32 s auf heutiger Route, ≈ 3–4 s auf schneller Route.

| Variante | Aufrufe | Blockierende Wartezeit am Schalter | Freiheit | Bewertung |
|---|---|---|---|---|
| **D2-max**: ein freier Großaufruf für das ganze Brett mit voller Grammatik | 1–2 je Brett | 70–200 s (mehr Ausgabe als heute) | maximal | verworfen: schlimmer als heute |
| **D2-Slot**: Engineskelett + 1 Aufruf für 2–3 F-Plätze | 1 | 50–75 s | hoch | Notlösung, wenn kein Hintergrundaufruf erlaubt ist |
| **D2-Parallel**: 1 Aufruf je F-Platz, gleichzeitig | 2–3 | 20–32 s, nur wenn der Anbieter Parallelität erlaubt (unbekannt) | hoch | Zusatz |
| **D2-R (empfohlen)**: Engineskelett sofort, F-Plätze aus Vorrat, Fehlendes als Nachschub | ≈ 1–3 Hintergrundaufrufe je aktivem Spieltag | **0 s** | hoch | Kanonänderung nötig |
| **D2-Lean**: nur Aushänge (≈ 120 Tokens je Platz), die Etappen werden erst bei Annahme ausgearbeitet | 1 kleiner je Brett + 1 je Annahme | ≈ 15–20 s am Brett + ≈ 20 s bei Annahme | mittel | Rückfall, falls D2-R abgelehnt wird |

**So arbeitet D2-R:**
- **Vorrat:** je Haus × Rang bis zu 4 Entwürfe für bekannte künftige Slots. Die Slotkarten des nächsten Spieltags sind deterministisch und lassen sich heute schon berechnen.
- **Vorhersage:** Ist der Spieler mit einem gewährten GO zu einem anderen Haus unterwegs, entstehen die Entwürfe für dieses Haus während der Reisezüge.
- **Leerlauf:** Erzeugt wird nur, wenn Extraktor und Planer ruhen. Die Jobverwaltung existiert für den Extraktor (`world_jobs.js`).
- **Abbruch:** Sendet der Spieler, wird ein laufender Entwurf abgebrochen (AbortController), damit der Planer nie hinter einem Entwurf wartet.
- **Speicherung:** Entwürfe sind mechanisch bedeutungslos und werden als `board.draft`-Daten im Datensatz der Nachricht gespeichert. Erst die Veröffentlichung kopiert den ganzen Entwurf in `quest.created`. Ein verlorener Entwurf, etwa durch Swipe dieser Nachricht oder Reload während des Laufs, wird einfach neu geschrieben oder durch die Motivvorlage ersetzt.
- **Budget:** höchstens 1 Hintergrundaufruf je 2 Spielerzüge und höchstens 4 je Spieltag und Haus. Etwa 30 % der Entwürfe verfallen ungenutzt (Schätzung).
- **Reparaturrufe** gibt es nur im Hintergrund, nie auf dem kritischen Pfad (§4.5).

### 2.11 Beispielbretter
**Brett 1 – Ashbridge (Duskreach), Tag 1, Novize, Startbrett**

| Slot | Aushang | Ort (Atlas) | Stufe · Typ | Lohn |
|---|---|---|---|---|
| E | Hechte in den Aalreusen (→ A1) | Wicker Pool · Miller's Run | 2 · minor | 45 G · 225 XP |
| R | Räumt die Mossback Warrens, Ebene 1 | Mossback Rise | 5 · standard* | 120 G · 750 XP |
| K | Keilerrotte in den Burnt Orchards (3 Keiler, Fenster 4–7) | Burnt Orchards · Mossback Rise | 6 · standard | 150 G · 900 XP |
| F | Die Lohnkiste vom Steinbruchpfad (→ A2) | Quarrymen's Hut, Old Quarry | 5 · standard, 3 Etappen | 155 G · 750 XP |
| F | Licht im Marl Watch: Wer zündet nachts den leeren Turm am Eisenweg an? | Marl Watch · Miller's Run | 10 · standard, 2 Etappen | 345 G · 1.500 XP |

\* Referenz L5, weil `spansFor` immer eine Bossspanne liefert. Bei Wächterebenen wäre L4 richtig; die Entscheidung zu ENT-169 ist offen.

**Brett 2 – Alderwatch (Valedorn), Tag 7, Novize.** Old Crown F1 wurde von den Grauen Wimpeln geräumt, deshalb gibt es keinen R-Platz.

| Slot | Aushang | Ort | Stufe · Typ | Lohn |
|---|---|---|---|---|
| Info | „Old Crown Catacombs, Ebene 1: geräumt (Graue Wimpel), erneuert sich in 1 T 6 Std.“ | – | – | – |
| K | Laubwölfe am Wolf Pear (2–4 Tiere, Fenster 1–3) | Wolf Pear · Bell Vale | 3 · standard | 80 G · 450 XP |
| K | Der Keiler vom Boar Mantle (Fenster 8–11) | Boar Mantle | 9 · standard | 250 G · 1.350 XP |
| F | Die Glocke unter dem Vigil Field (→ A5) | Vigil Field, Grey Cross | 7 · standard | 205 G · 1.050 XP |
| F | Erlenpfähle der Stilt Mill: Etwas frisst die Mühlenpfähle | Stilt Mill · Pippin Banks | 4 · standard | 105 G · 600 XP |
| S | **Selten:** Die Ritter unter dem Pflug | Sleeping Lords · Barrow Downs | 13 · dangerous | 770 G · 2.925 XP |

**Brett 3 – Blackgate (Duskreach), Tag 15, Novize, Hauptstadt ohne Dungeon**

| Slot | Aushang | Ort | Stufe · Typ | Lohn |
|---|---|---|---|---|
| K | Häute für die Rüstkammern: Keiler in den East Watch Flats | East Watch Flats | 10 · standard | 300 G · 1.500 XP |
| K | Verwilderte Prüfhunde der Measure (Wolfsbauplan, 2) | Spearwater | 5 · standard | 120 G · 750 XP |
| F | Die Laterne der Fünf (→ A3) | East Watch Flats, Lost Company | 9 · dangerous | 375 G · 2.025 XP |
| F | Ein Bürge fehlt: Das Vertragsgericht wartet auf einen Bürgen aus Spearbeck | Spearbeck → Blackgate | 4 · minor | 70 G · 450 XP |
| F | Witwenanteil im Winterholz | Last Pitch · Widow Fir | 11 · standard | 400 G · 1.650 XP |

Für Bewährte (E, L15–29) gilt dasselbe Modell, etwa in Ashbridge mit R = Mossback Warrens Ebene 2 (L20). Der Sonderwesen-Vorrat und die Einstiegsregel gelten dort entsprechend, die Startbrettgarantie nicht.

---

## 3. Abenteuerkatalog

Alle Beispiele sind **typische Generatorausgaben** in den Slotkarten der Engine, keine handgeschriebenen Questverläufe. Gold und XP stammen aus der Engineformel in §2.3. Im Spiel ist der Aushang in der Kampagnensprache geschrieben.

### A1 – Hechte in den Aalreusen (Einstieg)
- **Ort:** Duskreach · Ashbridge March (*Mark der Brücken*, Leitfauna „Flusshechte und Keiler“) · Teilgebiet Miller's Run · Fundstelle **Wicker Pool** („Schilfbucht & Aalreusen“).
- **Aushang:** „Die Reusenleute am Wicker Pool suchen eine ruhige Hand mit Speer oder Klinge. Ein Hecht, so lang wie ein Kahn, zerreißt jede Nacht die Aalreusen – die Alten sagen, es seien zwei. Ob ihr sie tötet oder so gründlich verscheucht, dass sie nicht wiederkommen, ist der Reusenmeisterin gleich. — Wenna Rusk, Reusenmeisterin“
- **Ausgangslage:** Der Aalfang bricht ein, und Ashbridges Gerbergassen kaufen keinen Räucheraal mehr. Ein Einstiegsauftrag mit Lokalkolorit.
- **Ziel:** zwei Hechte erledigen.
- **Verlauf:** eine Etappe; die Reusenmeisterin zeigt die Stelle (erzählt).
- **Lösungswege:** (a) erlegen; (b) vertreiben: Fackeln und Lärm, der Kampf beginnt, der Fisch flieht. Beide zählen.
- **Belohnung:** 45 G, 225 XP (L2 minor, Wohlstand knapp).
- **Länge, Schwierigkeit:** kurz, 3–6 Züge. Wassertier L2: HP ≈ 43, ATK ≈ 13, höchstens 2 zugleich (`group_max 2`).
- **Mechanik:**
  - E-Slot der Engine. Population `population:<Miller's Run>|river pike`, Anker `aquatic`, Fenster 1-3.
  - Weg a und b werden zu **einem** Zähler `count_rule:'killed_or_fled'` mit qty 2 zusammengelegt (guild.js:314/445), denn (b) schließt (a) ein.
  - Gutschrift über `huntWhyNot`/`huntAllocation` (guild.js:368/428), mit Reihenfolgemarken nach Annahme (`sinceTaken` living.js:323).
  - Individuen erzeugt `quarry.js` vor der Antwort, mit Artnamen des Vertrags.
- **Fehlerfall:** Der Erzähler nennt das Tier „Reusenwolf“, der Extraktor bucht eine erfundene Art, und die Tötung zählt nicht (NT-A §5.1, R5 C9).
- **Gegenmaßnahme:**
  - Im Jagdgebiet eines aktiven Vertrags gilt der **Bauplan des Vertrags** statt des Artnamens („Art (a)“, **[Entscheidung]**).
  - Weil `quarry.js` die Individuen vorab mit Vertragsart erzeugt, trifft der Kampf ohnehin die gebuchten IDs.
  - Kampfnahe Abweichungen bleiben als Hinweis sichtbar („zählt nicht: außerhalb des Gebiets“, `huntMisses`).

### A2 – Die Lohnkiste vom Steinbruchpfad
- **Ort:** Duskreach · Ashbridge March · Mossback Rise · **Quarrymen's Hut** („Alte Hütte der Steinbrecher“), **Old Quarry** („Aufgegebener Kalkbruch“), am Alten Steinbruchpfad (Ashbridge › Mossback Warrens › Scarp Hold). Pressures: „goblin raids on the quarry track“, „hired blades between contracts“. Abgabe in Ashbridge bei der Atlasadresse **Flint & Bell** (Schmiede am Osttor).
- **Aushang:** „Überfall am Alten Steinbruchpfad. Die Lohnkiste der Kalkbrecher ist fort, der Fuhrmann liegt mit gebrochenem Arm in der White Ward und schwört, es seien Goblins gewesen – kleine Gestalten, Pfeile, Gekreische. Flint & Bell zahlt für die Kiste und dafür, dass der Pfad wieder sicher ist. Die Spuren führen zur alten Steinbrecherhütte. — Orrin Flint, Schmied“
- **Ausgangslage:** Ohne Kalk keine Gerbereien und ohne Lohn keine Steinbrecher. Die Stadt lebt vom Pfad.
- **Ziel:** den Pfad sichern und die Kiste zurückbringen.
- **Verlauf:**
  1. Die Hütte aufsuchen. Dort enthüllt die Engine die Wahrheit.
  2. Die Täter stellen. Die Kiste erscheint bei ihnen.
  3. Die Kiste übergeben.
- **Wahrheiten** (bei der Veröffentlichung gezogen, 60 : 40):
  - **W1** Goblinspäher aus den Mossback Warrens, Gruppe am Old Quarry, Fenster 4–7.
  - **W2** Söldner zwischen zwei Verträgen, als Goblins verkleidet: 3 NPC der Vorlage `bandit`, L4–6, in der Hütte.
- **Lösungswege:**
  - W1: erlegen (3) oder vertreiben (3).
  - W2: zur Aufgabe bringen (Kapitulation) oder mit Gewalt (3).
  - Etappe 3: Übergabe an Orrin Flint **oder** am Gildenschalter (ENT-436).
- **Belohnung:** 155 G, 750 XP (L5 standard, 3 Etappen). Teilstufe „Pfad gesichert, Kiste verloren“: 77 G, 375 XP.
- **Länge, Schwierigkeit:** mittel, etwa ein halber Spieltag. Gruppen bis 4 (Goblins) oder 3 Menschen.
- **Generatorausgabe (gekürzt):**
```json
{"titel":"Die Lohnkiste vom Steinbruchpfad","wohlstand":"üblich",
 "auftraggeber":{"name":"Orrin Flint","rolle":"Schmied, Flint & Bell","ort":"Ashbridge"},
 "rollen":[{"key":"o1","typ":"ORT","atlas":"Quarrymen's Hut"},{"key":"o2","typ":"ORT","atlas":"Old Quarry"},
   {"key":"k1","typ":"PERSON","name":"Orrin Flint","vorlage":"laborer","ort":"Ashbridge","adresse":"Flint & Bell"},
   {"key":"d1","typ":"DING","name":"Lohnkiste der Kalkbrecher","art":"versiegelte Kiste"}],
 "etappen":[
   {"id":"e1","text":"Die alte Steinbrecherhütte aufsuchen.","wege":[{"id":"a","alle":[{"ANKUNFT":["o1"]}],"dann":"WAHRHEIT"}]},
   {"id":"e3","text":"Die Lohnkiste zurückgeben.","wege":[
     {"id":"a","alle":[{"UEBERGEBEN":["d1","k1"]}],"dann":"ENDE:voll"},
     {"id":"b","alle":[{"UEBERGEBEN":["d1","SCHALTER"]}],"dann":"ENDE:voll"}]}],
 "wahrheiten":[
   {"id":"w1","gewicht":60,"text":"Goblinspäher aus den Mossback Warrens …",
    "rollen":[{"key":"g1","typ":"GRUPPE","art":"Goblinspäher","anker":"goblin","fenster":"4-7","ort":"o2"}],
    "etappe":{"id":"e2","text":"Die Späher am Old Quarry stellen.","wege":[
      {"id":"a","alle":[{"ERLEGEN":["g1",3]}],"dann":"e3","bringt":"d1"},
      {"id":"b","alle":[{"VERTREIBEN":["g1",3]}],"dann":"e3","bringt":"d1"}]}},
   {"id":"w2","gewicht":40,"text":"Söldner zwischen zwei Verträgen …",
    "rollen":[{"key":"s1","typ":"MENSCHEN","vorlage":"bandit","anzahl":3,"ort":"o1"}],
    "etappe":{"id":"e2","text":"Die Söldner stellen.","wege":[
      {"id":"a","alle":[{"ERGEBEN":["s1"]}],"dann":"e3","bringt":"d1"},
      {"id":"b","alle":[{"ERLEGEN":["s1",3]}],"dann":"e3","bringt":"d1"}]}}],
 "teilstufe":{"name":"Pfad gesichert, Kiste verloren","nach":"e2"},"tabu":[{"VERLIEREN":"d1","folge":"teil"}]}
```
- **Prüfbericht der Engine:**
  - Gesetzt: L5 standard, 155 G, 750 XP, Teilstufe 77 G / 375 XP.
  - Gezogen: W2 (fmix32 → 71 ≥ 60).
  - o1 und o2 werden neue Engineorte unter der Ashbridge-Umgebung mit genauem Atlasnamen, damit genaue Bindung.
  - k1 wird Personenanker in Ashbridge, Adresse an den Atlasdienst gebunden, damit der Abgabemarker exakt sitzt.
  - s1: drei Banditen werden als Weltbestand bei o1 angelegt (`known:'unknown'`).
  - d1 wird reserviert. Das Objekt entsteht erst, wenn ein Weg in e2 erfüllt ist.
  - Menschenziel erlaubt, weil ein ERGEBEN-Weg vorhanden ist.
- **Mechanik:**
  - e1: REACH-Latch bei `scene.moved` in die Linie von o1 (objectives.js:139, `activeAt` :125, `isHalt` :118). Daraus folgt `quest.stage e1→e2` mit Enthüllung.
  - e2/W2a: Kapitulationsfakten aller drei Anker-NPC (surrender.js). e2/W2b: Engine-Todesfakten der drei Anker-IDs.
  - Ist e2 erfüllt, folgt `anchor.present d1` (Objekt `obj.q.<id>.d1` am Ort der Gruppe). Ein TAKE des Planers bindet es über die ID (`anchor.bound`, anchors.js:271).
  - e3: Übergabequittung `quest.delivered` (delivery.js) mit Empfänger-ID k1, oder GIVE-DESK am Schalter, das als Abgabe gilt.
- **Fehlerfall 1:** Der Erzähler erfindet in e1 eine Kiste („in der Ecke steht eine Truhe“). Bisher hätte der Extraktor ein zweites Objekt angelegt, also genau die alte RECOVER-Kopie (R4 C4).
  - **Gegenmaßnahme:** Solange d1 reserviert und noch nicht präsent ist, wird ein `object` mit passendem Kopfnomen am Auftragsort nicht als Weltobjekt angelegt, sondern als „Sichtung“ vermerkt. Im nächsten Engineblock steht: „Die Lohnkiste ist hier nicht.“
  - Der Erzähler erhält die Präsenzzeile erst, wenn die Engine d1 präsentiert.
- **Fehlerfall 2:** Swipe der Antwort nach der Enthüllung. Die Wahrheit ist seit der Veröffentlichung fest, der neue Swipe erzählt dieselben Söldner. Man kann nicht „auf Goblins umswipen“.

### A3 – Die Laterne der Fünf
- **Ort:** Duskreach · Blackgate (Hauptstadt) · Atlasadresse **Lost Company** („Namen vermisster Trupps“) · Landschaft Gate Vale (*Ostforts*: „Vertragsgericht und Rüstkammern kaufen gehärtete Häute“) · Teilgebiet **East Watch Flats**. Dazu kommt eine neue organische Stelle „Das Laternenlager“, höchstens eine je Abenteuer.
- **Aushang:** „Am Brett der Verschollenen hängt seit sechs Tagen eine Laterne mit fünf Kerben. Die ‚Laterne der Fünf' ritt hinaus, um für die Rüstkammern gehärtete Häute zu holen, und kam nicht zurück. Ihre Bürgin, Hauptfrau Isk Varrow von der Ostwache, zahlt für jede Nachricht – und gut für eine Lebende. Zuletzt gesehen am Ostrand der East Watch Flats.“
- **Ausgangslage:** Duskreach-Grenze, Söldnerehre. Eine Bürgschaft ist ein gesprochenes Wort mit genannter Bürgin.
- **Ziel:** die Überlebende heimbringen, mindestens aber Gewissheit und die Laterne.
- **Wahrheiten:**
  - **W1** (55): Eine lebt, im Wagenrund eingeschlossen von einer Keilerrotte (Fenster 8–11).
  - **W2** (45): Alle tot bis auf eine, die zu einem Steinhügel gekrochen ist. Ein alter Bär frisst am Lager, als Einzelwesen aus dem Sonderwesen-Vorrat.
- **Verlauf:**
  1. Das Laternenlager aufsuchen; Enthüllung.
  2. Je nach Wahrheit:
     - W1: die Rotte erlegen (3) **oder** ohne Kampf durch das Wagenrund.
     - W2: den Bären bezwingen **oder** sich am Lager vorbei zum Steinhügel schleichen.
  3. Die Überlebende Hjalma Dunn nach Blackgate **begleiten**.
  - **Teilweg:** Stirbt sie (TABU), bleibt die Teilstufe: Laterne bergen und bei Lost Company bzw. am Schalter übergeben.
- **Lösungswege:** Kampf, Schleichen oder Umweg; Begleitung zurück. Der Teilweg ist ein würdiger Abschluss.
- **Belohnung:** 375 G, 2.025 XP (L9 dangerous, großzügig). Teilstufe 187 G / 1.012 XP.
- **Länge, Schwierigkeit:** lang, 1–2 Spieltage. Keiler L8–11 in Gruppen bis 4 oder ein Bär als Einzelgegner mit Eliteprofil.
- **Mechanik:**
  - Die Person wird **bei der Veröffentlichung** als Weltbestand angelegt (NPC-Vorlage `adventurer` L6, verwundet), mit Zuhause im Laternenlager.
  - e1: Latch wie A2. Bei der Ankunft folgt `anchor.present` der Person in die Szene, im Befehlsteil, also vor der Erzählung.
  - e2: Zähler über die Population bzw. Tod oder Flucht der Bären-ID (BEZWINGEN). Der Schleichweg ist ein zweiter ANKUNFT-Latch beim Steinhügel bzw. ein direkter Übergang, weil die Person bereits präsent ist.
  - e3: BEGLEITEN latcht beim ersten `scene.moved` in die Linie von Blackgate, wenn die Personen-ID zu diesem Zeitpunkt in `following(s)` steht. Die Grundlage ist `companyAt` (world.js:391–432), wie heute bei der Parteiarbeit am REACH-Latch. Sie schließt sich über die vorhandene Party- bzw. Journey-Abrede mit Quest-ID an (Delta `party`, catalog.js:462 `journeyReady`).
  - TABU: Ein Todesfakt der Personen-ID ergibt `quest.impossible` für die vollen Wege (`impossibleEvents` guild.js:1097, um die Ursache „Tod“ erweitert). Die Teilstufe bleibt erreichbar.
- **Fehlerfall:** Der Erzähler schreibt „Die Grauen Wimpel haben sie gestern schon nach Hause gebracht“ oder lässt sie vorauslaufen. Anwesenheit und Abwesenheit gehören heute zur V-Ebene; die letzte Erzählung gewinnt.
  - **Gegenmaßnahme:** Solange ein Vertrag aktiv ist, ist die **Anwesenheit einer Questperson geschützt (P)** (neue Regel in ownership.js/firewall.js). Eine erzählte Ortsänderung wird verworfen und als Notiz behalten.
  - Die Karte sagt: „Hjalma Dunn ist nicht bei dir – sie wartet im Laternenlager.“

### A4 – Die Schülerin vom Moult Shelf
- **Ort:** Caelreth · Spring Hills (*Akademiebesitz*: „Die Akademie vergibt Schürftage nach Quellhöhe“) · Singing Banks · Fundstelle **Moult Shelf** („Brut der Kristallkäfer“). Daneben liegt das akademieeigene Singing Seam, dessen Betreten illegal ist. Pressure in Glassmere: „students digging where they have no right“.
- **Aushang:** „Diskret zu behandeln. Eine Schülerin der Schleiferwerkstatt am Lantern Edge ist seit zwei Nächten nicht zurück. Sie hatte keine Schürftage. Der Auftraggeber zahlt dafür, dass sie heil zurückkommt – und dafür, dass das Siegelamt es nicht vor ihm erfährt. — Magister Corwen Halt“
- **Ausgangslage:** Ein Kodex aus Schürfrecht, Lizenzzeugen und Ehrgeiz, typisch für Caelreth.
- **Ziel:** Ilse Marr nach Glassmere bringen. Danach entscheiden, wem das gefundene **Quellprisma** gehört.
- **Verlauf:**
  1. Moult Shelf aufsuchen. Präsent sind die Schülerin mit dem Prisma und die Käferbrut (Anker `arthropod`, Fenster 4–7, Gruppen 1–3).
  2. Begleiten, mit oder ohne Kampf.
  3. Übergabe des Prismas, eine von zwei Seiten:
     - an Magister Halt (voll),
     - am Gildenschalter in Glassmere, der offizielle Weg zum Siegelamt (voll, Alternative).
- **Lösungswege:** Käfer erlegen (2) und dann begleiten, oder hinausschleichen. Die Entscheidung über das Prisma ändert nicht den Lohn, sondern die Welt: Ein D-Faden hält fest, dass der Magister in deiner Schuld steht oder dass die Schülerin der Akademie gemeldet ist.
- **Belohnung:** 225 G, 900 XP (L6 standard). Teilstufe „Schülerin zurück, Prisma nicht“: 112 G / 450 XP.
- **Länge, Schwierigkeit:** mittel. Käfer L4–7, ein Teil des Wegs kampffrei möglich.
- **Mechanik:**
  - ANKUNFT-Latch, dann Präsenz von Person und Ding (das Prisma `obj.q.<id>.d1` im Besitz der Person).
  - BEGLEITEN wie A3.
  - ÜBERGEBEN: Die Person gibt das Prisma dem Spieler (Delta `object_moved` mit Katalog-ID), danach GIVE des Spielers an den Personenanker des Magisters bzw. GIVE-DESK.
  - Gibt die Schülerin es direkt dem Magister, ist das NPC-an-NPC und wird nicht gezählt. Deshalb sieht die Grammatik nur Übergaben aus der Hand des Spielers vor.
- **Fehlerfall:** Der Spieler gibt das Prisma der Schülerin zurück oder verkauft es beim Händler.
  - **Gegenmaßnahme:** Zurückgeben ist kein Verlust; die Karte sagt „Das Prisma trägt Ilse Marr bei sich“.
  - Verkauf ist ein Verbrauch durch Handel (`goneForGood`). Die vollen Wege werden unerfüllbar, die Teilstufe bleibt abgabefähig. Die Karte warnt schon vor dem Verkauf: „Questgegenstand – Verkauf beendet die vollen Wege“.

### A5 – Die Glocke unter dem Vigil Field
- **Ort:** Valedorn · Alder Vale (*Tempelgüter*) · Bell Vale · **Vigil Field** („Knappenlager am Waldrand“), **Grey Cross** („Pilger geben die Last weiter“), nahe den Old Crown Catacombs (Kapellenritt) und der Bellwater Crypt (Glockenfurt). Grundlage ist Lore LB15 #63: Untote erheben sich nicht ohne Ursache.
- **Aushang:** „Seit Neumond stehen auf dem Vigil Field nachts Gerippe in Reih und Glied, als warteten sie auf einen Befehl. Die Tempelwärter suchen jemanden, der herausfindet, was sie ruft – und es beendet. Wer sie nur zerschlägt, wird bezahlt, aber nicht bedankt. — Schwester Aldis, Kapelle am Kapellenritt“
- **Wahrheiten:**
  - **W1** Ein Pilger hat die Knappenglocke aus dem Kapellenschutt mitgenommen. Er rastet am Grey Cross.
  - **W2** Ein Knappe liegt unbestattet. Sein Wappenring hält die anderen, er liegt im Feld unter der Gerippegruppe.
  - **W3** Ein Heckenmagier (NPC `hedge_mage` L5) ruft sie für eine Wette.
- **Verlauf:**
  1. Das Vigil Field aufsuchen. Präsent ist die Gerippegruppe (`skeleton`, Fenster 4–7); Enthüllung.
  2. Ursache beenden, je nach Wahrheit:
     - W1: die Glocke vom Pilger **bergen**, gekauft, erbeten oder abgenommen, und Schwester Aldis **übergeben**.
     - W2: die Gruppe erlegen oder vertreiben (3), dann den präsentierten Ring bergen und übergeben.
     - W3: den Magier zur Aufgabe bringen oder bezwingen.
  - **Immer offen:** Gerippe erlegen (4) ergibt die Teilstufe „Die Nacht ist ruhig, die Ursache nicht“.
- **Lösungswege:** Handel, Bitte, Gewalt, Untersuchung. Der gewaltlose Weg (W1 mit Kauf) ist voll bezahlt.
- **Belohnung:** 205 G, 1.050 XP (L7 standard, 2 Etappen). Teilstufe 102 G / 525 XP.
- **Mechanik:**
  - ANKUNFT-Latch.
  - Zähler über die Population, seit Annahme (Vorgriff erlaubt, §4.1).
  - BERGEN: Das Ding ist präsent im Besitz der Personen-ID. Der Erwerb läuft über Handel (`trade.js`), `object_moved` mit Katalog-ID oder TAKE nach einer Kapitulation.
  - ÜBERGEBEN an den Personenanker Aldis.
  - ERGEBEN bzw. BEZWINGEN über die Magier-ID.
- **Fehlerfall:** Swipe nach der Enthüllung bei einer *erzählten* Ankunft. Der Latch liegt hier im Antwortdatensatz (`latch()` world.js:560). Der neue Swipe lässt Alaric noch am Feldrand stehen: Die Enthüllung verschwindet aus dem Fold, die Karte zeigt wieder „② wird vor Ort enthüllt“.
  - **Gegenmaßnahme:** Das ist gewollt, weil die Fold-Wahrheit gilt. Weil die Wahrheit bei der Veröffentlichung gezogen wurde, enthüllt die nächste Ankunft dieselbe Ursache. Präsenz-IDs sind deterministisch (`<quest>.<rolle>`), so entsteht kein Duplikat über Swipes.
- **Zweiter Fehlerfall:** Der Spieler läutet die Glocke kaputt oder wirft sie in den Fluss. TABU VERLIEREN macht die vollen Wege unerfüllbar; der Teilweg über die Gerippe bleibt.

### A6 – Die Eidschale vom Oath Stair
- **Ort:** Valedorn · Crownheart (Great Guild Hall, „Schlichter und Gastmeister“) · **Eidmarktstraße** Crownheart › Rookfair › Oath Stair · am Ende der Grenzmarkt der Ashen Scale Dominion (Oath Steps, *Marktfrieden*: „Die letzten flachen Terrassen gehören den Gastmärkten“). Kultur: Quelleneid (Schwur über Wasser), Marktfrieden, Eidsteingerichte (LB15 #59, ENT-212).
- **Aushang:** „Ein Händler aus Rookfair hat am Oath Stair über Wasser geschworen und den Schwur gebrochen. Er nahm die Eidschale mit, in die er sprach. Die Gastmärkte bitten die Gilde als Gast, nicht als Richter: Bringt ihn vor die Eidzeugin – oder bringt wenigstens die Schale zurück. Blut auf dem Marktfrieden wird nicht bezahlt. — Sereth vom Haus der Schwefeleide, Gesandter“
- **Verlauf:**
  1. Rookfair aufsuchen. Präsent sind Dunmore Pell (NPC `guard`, L4) und zwei gedungene Begleiter (`bandit`, L3–4).
  2. Pell **zur Aufgabe bringen** oder die Eidschale **bergen**: kaufen, auslösen oder abnehmen.
  3. Pell zum Oath Stair **begleiten** (voll) **oder** die Schale dem Gesandten in Crownheart **übergeben** (voll, Alternative).
  - **TABU Töten (Pell):** Die vollen Wege sind unerfüllbar, es bleibt die Teilstufe „Schale zurück“.
- **Lösungswege:** vollständig gewaltlos (Auslösen der Schale), gewaltarm (Kapitulation), juristisch (vor die Zeugin). Gewalt bis zum Tod wird ausdrücklich nicht bezahlt.
- **Belohnung:** 225 G, 900 XP (L6 standard, großzügig). Teilstufe 112 G / 450 XP.
- **Mechanik:**
  - ANKUNFT Rookfair. Die Siedlung steht im Atlas; die Engine legt sie bei der Veröffentlichung als Ort mit genauem Atlasnamen an **[Entscheidung, ENT-478]**.
  - ERGEBEN über die Pell-ID (surrender.js:9–11, NPC-Vorlage ist verhandlungsfähig).
  - BERGEN: Ding-ID im Besitz Pells, Erwerb wie A5.
  - BEGLEITEN wie A3. Die Engine schreibt die Reiseroute als Vertragsdetail „Route: Rookfair → Oath Stair via Eidmarktstraße“. Die Atlasprojektion zieht die Linie, sobald alle Stopps bekannt sind (projection.js:38–58).
  - TABU: Todesfakt der Pell-ID ergibt `quest.impossible` (Ursache Tod).
- **Fehlerfall (Abgabe am falschen Ort):** Der Spieler will den Auftrag in Ashbridge abgeben, ohne Pell vor die Zeugin gebracht oder dem Gesandten die Schale übergeben zu haben.
  - **Gegenmaßnahme:** Die Abgabe ist weiterhin an jeder Gildenhalle möglich (`hallOf`, unverändert), aber erst, wenn ein ENDE-Weg erfüllt ist. Die Ablehnung nennt den fehlenden Schritt: „Die Eidschale muss Sereth in Crownheart übergeben werden – oder Pell vor die Eidzeugin am Oath Stair.“
  - Hat der Spieler die Schale bereits übergeben, kann er in Ashbridge abrechnen. Die Übergabe ist der Fakt, die Halle nur der Bericht (ENT-76).
- **Zweiter Fehlerfall:** Der Erzähler nennt den Zielort „Eidtreppe“. Eine *erzählte* Ankunft dort würde einen neuen Ort anlegen.
  - **Gegenmaßnahme:** Der Zielort existiert seit der Veröffentlichung mit ID und deutschen sowie englischen Aliasen. `resolvePlace` löst gegen die Aliasliste auf, und das GO des Planers bucht ohnehin auf die ID.

### A7 – Der Zug der Kronenhirsche (Selten)
- **Ort:** Duskreach · Ashbridge March · Scarp Steps · **Sheep Ford** („Furt im Crag Beck“), **Rookery** („Jagdhaus am Buchenrain“). Der Keim stammt aus Phase 3 (02_MARK, „Zug der Kronenhirsche“).
- **Aushang (Selten):** „Die Kronenhirsche ziehen dieses Jahr durch die Furt im Crag Beck. Ein Wanderer sitzt seit gestern auf dem Felsen mitten in der Furt fest, die Herde steht um ihn wie ein Wald. Das Jagdhaus Rookery zahlt für den Wanderer. Der Leithirsch ist unantastbar: Wer ihn tötet, hat mit dem Jagdhaus nichts mehr zu verhandeln.“
- **Verlauf:**
  1. Sheep Ford aufsuchen. Präsent sind der Wanderer, die Herde (`deer`, Fenster 4–7) und der Leithirsch als WESEN-ID ohne Eliteprofil, aber mit TABU.
  2. Ihn herausholen, je nach Weg.
  3. Ihn zum Rookery begleiten (voll).
  - **TABU Töten (Leithirsch):** Der Vertrag scheitert ganz, ohne Teilstufe. Das ist die Ansage des Aushangs.
- **Lösungswege:**
  - (a) Hirsche vertreiben (2): Lärm, Feuer, Kampf ohne Töten, der zählt.
  - (b) Ausharren bis zur Dämmerung, wenn die Herde weiterzieht (AUSHARREN 180 min; Ausbaustufe D2.5).
  - (c) Den Wanderer mitten durch die Herde holen. Ein Kampf kann entstehen, solange der Leithirsch lebt.
- **Belohnung:** 175 G, 1.125 XP (L5, standard + Selten = dangerous). Siegel „Selten“.
- **Mechanik:**
  - ANKUNFT, dann Präsenz.
  - VERTREIBEN als Zähler `killed_or_fled` über die Herde, wobei die Leithirsch-ID ausgeschlossen ist.
  - AUSHARREN liest Uhr und Ortsfolge.
  - BEGLEITEN wie A3.
  - TABU: Todesfakt der Leithirsch-ID ergibt Unerfüllbarkeit aller Wege, also `failed` (impossibleEvents).
- **Fehlerfall:** Der Erzähler bezeichnet in einem PULSE-Kampf einen *anderen* Hirsch als „den Leithirsch“, und der Spieler tötet ihn.
  - **Gegenmaßnahme:** Das TABU hängt an der ID. Die Karte zeigt live „Leithirsch: lebt“. Der Engineblock nennt dem Erzähler die Präsenz-ID als einzigen Leithirsch („QUEST PRESENT: der Leithirsch – nur dieser“).
  - Eine Verwechslung im Text kostet nichts, verwirrt aber. Das ist ein Restrisiko, siehe §7.

### A8 – Der Schlammkönig von den Raft Shallows (Sonderwesen)
- **Ort:** Duskreach · Long Fen (*Gastrecht der Moore*: „Schilfflößer meiden die hellen Inseln im Moor“) · Raft Shallows · **Mud King** („Spuren eines alten Männchens“) · Crossed Reeds mit **Half Oar** („Unterschlupf der Flößer“), **White Clutch** („Bewachte Schildkröteneier“), **Sunk Pens**. Dazu passen die Artkarte der Schnapper (LB15) und das Jagdgebiet Snappers Reach („Bisskerben an den Stämmen“).
- **Aushang:** „Ein Schnapper, so alt, dass die Flößer ihn den Schlammkönig nennen, versenkt seit dem letzten Mond jedes Floß in den Raft Shallows. Er war nie friedlich, aber nie so. Die Flößer wollen ihre Furt zurück. Wie, ist ihnen gleich – solange niemand an die hellen Inseln rührt. — Muna Reedgate, Älteste am Half Oar“
- **Wahrheiten:**
  - **W1** Eierdiebe (2 NPC `bandit` L5–6, bei Sunk Pens) haben sein Gelege am White Clutch geplündert.
  - **W2** Er ist alt und hungrig; es gibt keine Ursache.
- **Verlauf:**
  1. Raft Shallows aufsuchen. Präsent ist der Schlammkönig (Anker `armored_beast`, L12, Eliteprofil aus dem Sonderwesen-Vorrat Duskreach); Enthüllung.
  2. Je nach Weg:
     - (a) ihn **bezwingen** (voll),
     - (b) ihn **vertreiben**: Er flieht aus dem Kampf (voll, Alternative),
     - (c) nur bei W1: die Diebe zur Aufgabe bringen oder erlegen, dann den präsentierten Eierkorb Muna **übergeben** (voll, Alternative).
- **Lösungswege:** Kampf gegen einen sehr harten Einzelgegner (L12 Elite: HP grob 390, ATK ≈ 47), Vertreiben, oder die Ursache beheben.
- **Belohnung:** 400 G, 2.700 XP (L12 dangerous). Kein Sondergegenstand; die normale Elite-Sonderbeute des Vorrats bleibt (FP-G 25 %).
- **Mechanik:**
  - BEZWINGEN liest Tod **oder** Flucht genau dieser Entity-ID, getrennt als Weg a (`dead`) und b (`fled.encounter`).
  - Der Exklusivschlüssel `foe:<id>` verhindert, dass zwei Verträge dasselbe Sonderwesen ausschreiben (Erweiterung von `activeObjectiveConflict`, contract_terms.js:297).
  - Weg c: ERGEBEN bzw. ERLEGEN der Dieb-IDs, Präsenz des Korbs, ÜBERGEBEN an den Personenanker Muna.
- **Fehlerfall:** Der Erzähler nennt ihn „Riesenschildkröte“, der Extraktor meldet eine neue Kreatur.
  - **Gegenmaßnahme:** Das Ziel ist eine **Entity-ID**, kein Artname. Die neue Kreaturzeile wird über Präsenz und Ort auf die Anker-ID aufgelöst (reservierter Name plus Bauplan) oder bleibt folgenlos. Es gibt keinen Fehler „0/1 gezählt“ wie bei der Rotte in C30-03.
- **Zweiter Fehlerfall:** Er flieht nach Weg b und taucht in einem PULSE-Fenster wieder auf. Der Latch ist bereits gesetzt; ein späterer Kampf ändert nichts mehr.

### A9 – Hände frei in der Dämmerung (Geleit in den Court)
- **Ort:** Caelreth · Asterhall (Archiv, *Rat der Siegel*) · Spiegelweg Asterhall › Loomhaven › Mast End › Pine Saddle · Verdant Fang Court · Rindenstraße Pine Saddle › **Cordmarket**. Kultur des Court:
  - In der Dämmerung haben Gäste beide Hände frei, der Gastgeber hält den Becher.
  - Gesten binden, solange die Lichtlinie sie sieht.
  - Still Chase: „In der Dämmerung wird nur mit Händen gesprochen.“
  - Der Court zahlt in Gefälligkeiten statt Münzen.
- **Aushang:** „Begleitschutz bis Cordmarket. Archivarin Brisa Quell reist mit einer geliehenen Gebärdenrolle zum Hof der Fänge, um sie zurückzugeben, bevor die Leihe verjährt. Sie braucht jemanden, der den Weg kennt, kämpfen kann – und in der Dämmerung die Hände ruhig hält.“
- **Verlauf:** eine Etappe. Brisa (NPC `commoner`) mit der Gebärdenrolle nach Cordmarket begleiten.
  - FRIST: Tag + 6, von der Engine aus der Reisezeitschätzung ×2 gesetzt.
  - TABU: Verliert Brisa die Rolle oder stirbt sie, sind die vollen Wege unerfüllbar.
  - Teilstufe: die Rolle selbst nach Cordmarket bringen und an den Personenanker der Gastlinie übergeben.
- **Lösungswege:** Reiseroute und Umgang mit Begegnungen sind frei. PULSE liefert die Gefahr; der Vertrag bringt keine eigenen Monster.
- **Belohnung:** 155 G, 675 XP (L6 **minor**, weil es kein Kampfatom gibt; Fernreise ×1,5 auf Gold). Damit ist das „REACH-Problem“ der Gratis-XP (R1 §6) strukturell gelöst: ein Geleit ohne Pflichtkampf ist minor.
- **Mechanik:**
  - BEGLEITEN-Latch bei Ankunft in der Linie von Cordmarket, mit Brisa in `following(s)`.
  - Cordmarket (Atlasstadt, nicht in der Engine) wird bei der Veröffentlichung als Engineort angelegt **[Entscheidung, ENT-478]**.
  - FRIST: Ist die Uhr am Fristminute ohne Latch vorbei, folgt `quest.impossible` (Ursache Frist).
  - Die Kartenlinie gibt es nur innerhalb eines Landes (projection.js: eindeutige Straße *eines* Landes). Die Engine schreibt daher zwei Routen, „Asterhall → Pine Saddle via Spiegelweg“ und „Pine Saddle → Cordmarket via Rindenstraße“. Gezeichnet wird, was bekannt ist.
- **Fehlerfall:** Lange Reise über Reichsgrenzen; der Spieler verbringt Tage in Loomhaven, die Frist läuft ab.
  - **Gegenmaßnahme:** Die Frist steht groß auf der Karte („noch 3 Tage 4 Std.“), die Engine warnt bei unter 1 Tag Rest.
  - Die Teilstufe bleibt erreichbar. Fristen werden nur bei langen F-Plätzen vergeben, und nie kürzer als 2 Spieltage.

---

## 4. Mechanische Grundlage

### 4.1 Erfüllungsmodell: Etappenautomat über Enginefakten
Ein Abenteuer ist ein kleiner Graph aus Etappen. Jede Etappe hat Wege, jeder Weg ist eine Konjunktion von Atomen. Drei Leseregeln genügen:
1. **Latch-Atome** latchen einmal in Ereignisreihenfolge und bleiben gelatcht: ANKUNFT, BEGLEITEN, ÜBERGEBEN, ERGEBEN, BEZWINGEN, RÄUMEN-Credit. Wie REACH heute zählen sie nur, wenn der Vertrag an dieser Position aktiv ist, und nie nach einem Halt (`activeAt`, `isHalt`).
2. **Zähler** zählen ab der Annahme: ERLEGEN, VERTREIBEN. Das ist der **Vorgriff**: Wer die Goblins am Old Quarry vor der Enthüllung erschlagen hat, findet die Etappe bei der Enthüllung schon erfüllt. Die Etappenreihenfolge steuert nur Enthüllung, Anzeige und ENDE, nicht die Zählung. Das ist verzeihender und hält die Spielerfreiheit hoch.
3. **Abgabe-Lesung** gilt für BERGEN: Das Ding muss beim Abschluss in der Hand oder getragen sein (RECOVER-Leser, objectives.js:53–66).

Wahrheiten werden **bei der Veröffentlichung** gezogen. Gebucht wird nur der Graph der gezogenen Wahrheit, mit der Etappe als `hidden`. Die anderen Wahrheiten wandern ins Archiv. Die „Enthüllung“ ist also kein Wurf, sondern das Aufdecken einer gebuchten Etappe. ABGABEBEREIT heißt: Ein ENDE:voll-Weg ist erfüllt, oder (Teilstufe) ein ENDE:teil-Weg ist erfüllt und die vollen Wege sind unerfüllbar bzw. ausdrücklich gewählt. Wie heute ist das ein reiner Leser (`goalState` objectives.js:100, `contractSettlement` guild.js:974) und wird nie gespeichert.

### 4.2 Atome auf vorhandene Primitive abgebildet
| Atom | Prüft | Vorhanden (A0 .292) | Neu |
|---|---|---|---|
| ANKUNFT(ort) | erster autorisierter `scene.moved` in die Ortslinie | `latchEvents` objectives.js:139; `bookArrival` world.js:4447 | Latch je Etappe statt je Vertrag |
| ERLEGEN(gruppe, n) | Engine-Todesfakten (Kampf), Art/Bauplan, Gebiet, Stufe, nach Annahme | `huntWhyNot` guild.js:368, `huntAllocation` :428, `sinceTaken` living.js:323 | Gruppe = Population am Etappenort; für MENSCHEN die Anker-IDs |
| VERTREIBEN(gruppe, n) | wie oben inkl. Flucht (`fled.encounter`) | `count_rule:'killed_or_fled'` guild.js:314/445; rules.json `drive_off` | – (erstmals vom Brett vergeben) |
| BEZWINGEN(wesen) | Tod oder Flucht genau einer Entity-ID | Todes- und Fluchtfakten mit `source.kind==='engine'` | Kreaturanker (`ANCHOR_KINDS` anchors.js:27 kennt nur site/object) |
| ERGEBEN(person/menschen) | Kapitulation aller Anker-NPC | `negotiators` surrender.js:9–11 | Leser über das Kapitulationsereignis; Personenanker |
| BEGLEITEN(person, ort) | `scene.moved` in die Ortslinie mit Personen-ID in `following(s)` | `companyAt` world.js:391–432; Journey-Begleiter catalog.js:462; `entryGroup` living.js | Personenanker + Latch „mit“ |
| BERGEN(ding) | Ding-ID in Hand oder getragen bei Abgabe | RECOVER-Leser objectives.js:53–66; `bindAnchorEvents` anchors.js:271 | Präsenzbindung (§4.4) |
| ÜBERGEBEN(x, an) | Übergabe aus der Hand des Spielers an Personen-ID oder Schalter | Quittungen `quest.delivered` (delivery.js, Schlüssel `receipt.key`); Delta `object_moved` | Empfänger = Anker-ID statt Freitext; GIVE-DESK (ENT-436) |
| RÄUMEN(d, n) | eigener Clear der laufenden Instanz nach Annahme | `creditContracts` living.js:296; `clearDone` :1143 | – |
| AUSHARREN(ort, min) | ununterbrochene Anwesenheit über Spielzeit | Uhr (domain.js:905), `scene.moved` | neu (= D3 GUARD), Ausbaustufe D2.5 |
| TABU töten/verlieren | Tod oder Verbrauch einer Anker-ID | `impossibleEvents` guild.js:1097; `goneForGood` | Ursache „Tod“ |
| FRIST(tag) | Uhr hinter der Fristminute | Uhr; `schedule.deadline` existiert, ist aber immer null | klein |

Die Abbildung auf das Vertragsmodell bleibt nah am Bestand:
- `tiers.full` mit Alternativen, validiert sind heute 1–2 und erweitert werden soll auf 3.
- `tiers.partial`, `settle` fest bei der Veröffentlichung.
- Promotion `full_only` (N14).
- Abrechnung **ausschließlich** über `completeContract` (guild.js:1017).

### 4.3 Neue Primitive (Liste)
1. **Etappenereignis** `quest.stage {quest, stage, way, perf}`: nur von der Engine, Reducer analog `quest.objective` (domain.js:374), Owner `quest.status`. Es trägt die Enthüllung, indem es `hidden` für die Etappe aufhebt.
2. **Ankerarten** `creature` und `person`, plus das Ereignis **`anchor.present`** (oder `anchor.found` mit Stufe `present`; `anchor.found` hat heute keinen Erzeuger).
3. **Leser** für BEZWINGEN, ERGEBEN, BEGLEITEN, AUSHARREN und FRIST.
4. **Anwesenheitsschutz** für Questpersonen, solange ein Vertrag aktiv ist: Ortswechsel durch Erzählung werden verworfen (ownership.js / firewall.js).
5. **Reservierte Namen:** Kopfnomen reservierter Dinge und Namen reservierter Personen und Wesen werden am Auftragsort vor ihrer Präsenz nicht als neue Weltobjekte angelegt, sondern als Sichtung vermerkt.
6. **Slotplan, Motivstapel, Fingerabdruckfilter, Seltenheitskeime, Sonderwesen-Vorrat, Kampagnenspannungen** (Inhalt plus guild.js).
7. **Vorrat und Nachschub:** `board.draft` (Daten) und das Buchen an der Zuggrenze.
8. **`group_max`** für Einstiegsjagden (quarry.js).
9. **Rückzug geräumter Angebote** (`listingsGone` Grund `cleared`) und optional der **Gildenvorrang** (living.js `partyEvents`).

### 4.4 Präsenz statt Fund: die Bindungsdoktrin
Die historischen Fehler waren **Bindungsfehler** (R4): Die Geschichte erzeugte etwas, das die Engine nicht mit derselben Identität hielt. Fachplan D band „bei der Veröffentlichung“ und suchte mit Suchbereichen. Damit kam Mikrogeografie, und Kopien des Erzählers liefen ins Leere (15 Blockaden `reserved_quest_object`). D2 setzt drei Regeln:
1. **Identität vor der Szene.** Personen, Wesen, Menschengruppen und Orte sind bei der Veröffentlichung Weltbestand mit fester ID und Zuhause (`known:'unknown'`, wie Jagdgebiete heute). Dinge sind reserviert und bekommen eine deterministische ID.
2. **Auftritt durch die Engine.** Erreicht Alaric den Etappenort, setzt die Engine die Anker **im Befehlsteil vor der Erzählung** in die Szene. Das funktioniert wie `quarry.js` bei Jagden, nur für Personen und Dinge. Der Erzähler erhält eine Zeile „QUEST PRESENT: Hjalma Dunn (verwundete Söldnerin) · Laterne der Fünf – genau diese, nicht neu erfinden“ (≈ 30–50 Tokens). Planer und Katalog kennen die IDs; TAKE, GIVE, Begleiten und Angriffe laufen über IDs.
3. **Kein Fund außerhalb der Präsenz.** Erzählte Funde anderswo binden nicht, auch nicht nach D4 („Fund irgendwo zählt“) für präsentierte Dinge. Weil der Auftritt garantiert ist, wird kein Suchwurf und kein Suchbereich gebraucht.

Diese Doktrin widerspricht **GPT-Grenze 2** („Anker dürfen keine Begegnung vorwegnehmen“) und der Lesart von `CONTRACT_V2_RULES` („a contract brings no monsters of its own“) **[Entscheidung]**. Die Begründung: Schon heute legt jede Jagd bei der Veröffentlichung eine Population als Weltbestand an (`bookBoard` guild.js:2160–2198). Der Kanon erlaubt aktiv gesuchte Zielkontakte am erreichten Ort eines angenommenen Jagdauftrags (Kanon PULSE-Firewall). D2 dehnt das auf Abenteuerorte aus. Der Vertrag bringt keine Monster *durch die Erzählung*; die Welt hat sie seit dem Aushang.

### 4.5 Validierung und lokale Reparatur (keine Reparaturrufe auf dem kritischen Pfad)
Die Reparaturleiter je Platz:
1. **JSON-Extraktion** mit Toleranz (`extractJsonObject`).
2. **Normalisierung:** unbekannte Felder verwerfen, Atom-Aliasse abbilden (DE/EN).
3. **Grammatik:** Unbekanntes Atom verwirft den Weg; Grenzen werden gekürzt (Etappen ≤ 3, Wege ≤ 3, Atome je Weg ≤ 2, Rollen ≤ 4 + Wahrheitsrollen).
4. **Identität:**
   - Orte gegen die Ortsliste prüfen: exakt, normalisiert, Alias, sonst höchstens 1 neue Stelle unter einem gelisteten Teilgebiet.
   - Anker aus der geschlossenen Liste, Bauplan muss passen (heutiger `habitatWhy`).
   - Schutzvölker-Liste (`protected_peoples`, ENT-293/301): kein ERLEGEN von Kobolden.
   - Menschenziele nur mit einem ERGEBEN-Weg; fehlt er, ergänzt ihn die Engine.
   - Namenskollision mit Anführerpool oder bekannten NPC: Umbenennung über `new_names.js` (R5 C8 „Tamsin Reed“).
5. **Graph:** Mindestens ein ENDE:voll muss erreichbar sein; die Teilstufe ist eine echte Teilmenge; jede Rolle wird benutzt.
6. **Engine überschreibt** Stufe, Questtyp, Gold, XP, Fenster und Frist.
7. **Texthygiene:**
   - Wahrheitstext darf nicht im Aushang stehen (n-Gramm-Überlappung führt zum Streichen des Satzes).
   - Versprechen nicht gebauter Belohnungen („erhält ein Schwert“) werden gestrichen.
   - Längengrenzen.
8. **Urteil:** gültig → veröffentlichen; repariert → veröffentlichen mit Audit; unbrauchbar → **Motivvorlage** der Engine. Jede Motivkarte hat einen einstufigen Vorlagenweg, z. B. „Vermisst“ = ANKUNFT + BEGLEITEN.
   - Ein Reparaturaufruf an das Modell findet nur für Vorratsentwürfe im Hintergrund statt.
   - Ein ungültiger Platz kippt nie das ganze Brett. Heute kippt ein Schemafehler in einem Eintrag das Brett (parseBoard).

**Fehlerquote (ehrlich):** Es gibt keine belastbare Messung. Heute dokumentiert sind Reparaturrufe und Fehlschläge in U08, U23, U24, U26 und U29, und das bei einer viel einfacheren Form. Für eine Grammatik dieser Tiefe mit einem kleinen, schnellen Modell **schätze** ich: 20–40 % der Rohantworten brauchen mindestens eine lokale Reparatur, 5–15 % sind unbrauchbar und gehen in die Vorlage. Das muss vor einer Entscheidung gemessen werden: 200 Slotgenerationen mit dem Zielmodell, kostenpflichtig, braucht Freigabe.

### 4.6 Swipe, Edit, Regenerate, Reload
- **Veröffentlichung kopiert alles.** `quest.created` enthält den vollständigen Graph der gezogenen Wahrheit inklusive verdeckter Etappe. Es gibt keine Abhängigkeit von Entwurfsdaten oder einem zweiten Speicher.
- **Wahrheit bei der Veröffentlichung gezogen** (`fmix32(Kampagnensaat, quest.id)`): keine Wiederholungswürfe durch Swipe, Edit oder Reload.
- **Etappen, Präsenz, Latches und Quittungen sind Engineereignisse** in den Datensätzen der Nachricht (Fold aus `foldChat`, host.js:179).
  - Gewährte GO-Ankünfte buchen im Befehlsteil, also im Datensatz der Spielernachricht. Ein Erzähler-Swipe nutzt ihn wieder (runtime.js:1159–1163).
  - Erzählte Ankünfte buchen im Antwortdatensatz. Jeder Swipe hat seinen eigenen; gefoldet wird nur der aktive (Beispiel A5).
- **Deterministische Präsenz-IDs** (`<quest>.<rolle>`): Derselbe Auftritt in zwei Swipes ist dieselbe Entität, kein Duplikat.
- **Edit einer früheren Spielernachricht** deaktiviert spätere Datensätze (revisions.js). Etappen, Enthüllung und Bindungen fallen mit und entstehen beim Weiterspielen gleich wieder.
- **Nachschub-Aushänge** buchen im Datensatz der Zuggrenze, an der sie erscheinen. Ein Swipe dieses Zuges nutzt den gespeicherten Entwurf wieder; die Requesthash-Wiederverwendung (.287 A4) gilt sinngemäß.
- **Reload:** Laufende Hintergrundentwürfe gehen verloren. Sie sind mechanisch bedeutungslos und werden neu geschrieben oder durch die Vorlage ersetzt.
- **Lücke:** Wie heute ist die Swipe-Sicherheit für Quests durch Tests belegt, nicht durch natürliches Spiel (R4 C7). Für Präsenz und Etappen braucht es eigene Host-Smokes: Swipe nach Enthüllung, Edit vor Präsenz, Reload mit offenem Nachschub.

### 4.7 Schutz vor Doppelzahlung
- **Ein Zahlweg:** Nur `completeContract` zahlt. Alle ENDE-Wege sind Stufen desselben `settle`. Kein Weg hat eigenes Gold, Nachschub und Folgeaufträge sind eigene Verträge.
- **Unverändert:** Statusmaschine `QUEST_STEPS`, Absolutwertprüfung `absoluteMismatch` (host.js:107) und Replay-Prüfer (mechanical_invariants.mjs:46–58, :138).
- **Neue Perf-Schlüssel** für die XP-Deduplikation über Verträge: `slay:<entity>`, `yield:<entity>`, `escort:<entity>:<ort>`, `hand:<anker>`, `reach:<ort>:…` (bestehend). Dieselbe Rettung kann nicht zweimal XP bringen.
- **Exklusivschlüssel:** Personen- und Dinganker gehören genau einem Vertrag. Sonderwesen bekommen `foe:<id>`. Populationen werden wie heute über `huntAllocation` zugeteilt (ein Tod → ein Vertrag, ENT-420).
- **Der Replay-Prüfer wird erweitert:** `quest.stage` nur bei aktivem Vertrag, in Graphreihenfolge, einmal je Etappe; `anchor.present` einmal je Anker; Teilstufe nur bei definierter Teilstufe.

### 4.8 Haltung zu RECOVER
RECOVER bleibt in seiner alten Form beendet, nicht nur pausiert. Die Familie war „Fund an einem reservierten Ort“, und genau dieses Muster ist an Bindung gescheitert (R3, R4 C4). D2 ersetzt sie durch **BERGEN mit Präsenz**:
- Das Ding entsteht bei einer erfüllten Etappe vor der Erzählung, mit bekannter ID. Es liegt an einem Ort oder im Besitz einer Personen-ID.
- Die Bindung läuft über TAKE, Handel oder `object_moved` auf die ID. Es gibt keinen Suchbereich und keine Bindung über den Kopfnomen außerhalb der Präsenz.
- **ENT-436 (GIVE-DESK)** wird gebaut: Die Übergabe am Schalter ist die Abgabe.
- **ENT-440 (Questgegenstand kaufen)** entfällt als Sonderfall. Wer das Ding von einem NPC kaufen will, kauft genau die präsentierte ID (Weg „auslösen“ in A6).
- **QUEST-18 (Aufheben bindet nicht)** wird gegenstandslos.
- **N9-04 `paused`** bleibt für die alte Familie gesetzt. BERGEN ist ein Atom der Grammatik, keine eigene Familie.
- **Restrisiko:** Erzählte Ankünfte (Präsenz kommt einen Zug später) und erzählerische Doppelungen vor der Präsenz, abgefangen durch reservierte Namen und Sichtungen (§4.3/5).

### 4.9 Erzähler und Extraktor
Das bleibt bei der heutigen Pipeline P → Engine → N → X ohne neue Rolle.
- **Der Erzähler sieht:** den Aushang, *nur aufgedeckte* Etappen, gezogene Wahrheit erst nach der Enthüllung, Präsenzzeilen und eine Regel „Etappen schließt nur die Engine; QUEST PRESENT-Figuren nicht wegerzählen; keine Ersatzobjekte“.
- **Der Extraktor** darf `quest.ready` weiterhin melden. Für Graph-Verträge ist das nur ein Hinweis (heute schon so für v2, `finishReady` world.js:3498).
- **Gesperrt** (Firewall wie heute): `quest.close completed` und erzählte Etappenwechsel (neue Firewallregel für `quest.stage`).
- Der legacy-Pfad `story_outcome` (`contractReady`) muss für neue Kampagnen geschlossen werden, bevor Graph-Verträge `contractReady` mitbenutzen (R7 offene Frage).

---

## 5. Spielerlebnis und UI (nur Erweiterungen von Gildenbuch, Bühne und Atlas)

**Brett-Reiter im Gildenbuch.** Erweitert `notices()` und `choiceButtons` in src/ui/stage/guild.js um Signetglyphen je Art und um Zusammenfassungs- und Statuszeilen.
```
┌ Brett · Ashbridge · Rang F (Novize) · Tag 1 ──────────────────────────────────┐
│ 5 Aushänge · 1 Einstieg · 1 Räumung · 1 Jagd · 2 Abenteuer   ✦ 1 frisch        │
├───────────────────────────────────────────────────────────────────────────────┤
│ ⚔ EINSTIEG   Hechte in den Aalreusen        Stufe 2  ▮▯▯▯▯  45 G ·  225 XP     │
│ ⛓ RÄUMUNG    Mossback Warrens, Ebene 1      Stufe 5  ▮▮▮▯▯ 120 G ·  750 XP     │
│ ⚔ JAGD       Keilerrotte, Burnt Orchards    Stufe 6  ▮▮▮▯▯ 150 G ·  900 XP     │
│ ❖ ABENTEUER  Die Lohnkiste vom Steinbruchpfad  Stufe 5 · 3 Etappen 155 G · 750 │
│ ❖ ABENTEUER  Licht im Marl Watch  ✦ frisch  Stufe 10 · 2 Etappen  345 G · 1500 │
│ ✎ Der Schreiber heftet noch einen Aushang an.                                 │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Vertragsblatt (Aushang).** `contract()`/`termLines` wird um eine Etappenliste erweitert und nutzt dafür den vorhandenen v2-`goals[]`-Checkliste-Stil (Erfüllt/Offen/Unerfüllbar).
```
❖ Die Lohnkiste vom Steinbruchpfad              Aushang · F · Stufe 5 · Ashbridge
„Überfall am Alten Steinbruchpfad. Die Lohnkiste der Kalkbrecher ist fort …“
Gefahr  ▮▮▮▯▯  Gruppen bis 4 · Stufe 4–7 · Menschen möglich: Aufgabe zählt
Lohn    155 Gold · 750 XP          Teilstufe: Pfad gesichert, Kiste verloren · 77 G
Verlauf ① Die alte Steinbrecherhütte aufsuchen
        ② wird vor Ort enthüllt
        ③ Die Lohnkiste Orrin Flint oder dem Gildenschalter übergeben
Wege    ② mehrere – Kampf, Vertreiben oder Verhandeln
Auftraggeber  Orrin Flint · Flint & Bell (Osttor)
[ Annehmen ]                           Für dich (Stufe 3): hart
```

**Aktiver Vertrag nach der Enthüllung** (Quest-Pin und Vertragsblatt):
```
① ✓ Hütte aufgesucht · Tag 1, 14:20
   Enthüllt: Keine Goblins – Söldner zwischen zwei Verträgen, im Steinbrecherwams.
② Die Söldner stellen   ▸ ergeben sich 1/3   ODER   ▸ erlegt 0/3
③ Lohnkiste: noch nicht bei dir
Siegel: OFFEN        [ Zum Ziel ]  [ Im Atlas ◆ Quarrymen's Hut ]
```

**Schwierigkeit:** Eine Gefahrleiste ▮ (0–5) wird von der Engine aus Fenster, Gruppenspanne (`hunt_groups` oder Anzahl der Menschen), Ankerstärke und Sonderwesen berechnet. Daneben stehen Questtyp in Worten und XP schon auf dem Aushang (`questXp` ist deterministisch, R8 §6), dazu „Für dich: leicht/fordernd/hart/tödlich“ als reine Anzeige. Die englischen Gefahrtexte (`goalText`) bekommen einen deutschen Formatierer.

**Belohnung und Seltenheit:** Gold und XP stehen vorab. Die Teilstufe hat eine eigene Zeile wie heute. Das Siegel „Selten“ ist eine neue Glyphe in `guild-widgets.js`. Die Siegelmarken des Gildenscheins (READY / OFFEN WIEDER / UNERFÜLLBAR, `slipMarks`) werden endlich auf der Karte gezeigt.

**Fortschritt:** Etappen erscheinen als nummerierte Kette, Zähler als „1/3“, TABU als rote Statuszeile („Leithirsch: lebt“), FRIST als Countdown.

**Atlas:**
- Die goldene Raute „Auftragsziel“ steht am **Ort der aktuellen Etappe** und wandert nach der Enthüllung. „Abgabe“ steht beim Personenanker (Flint & Bell als Atlasadresse) oder bei der Halle.
- Weil Orte aus dem Atlas-Namensauszug kommen, sitzen Marker exakt statt am Blattrand.
- Begleitlinien entstehen aus den Routen, die die Engine schreibt (§A6/A9).
- Ungenommene Aushänge bekommen weiter keine Marker (ENT-485/488 bleiben).
- Es gibt keine neue Kartenmechanik, nur `questsModel.target` = Etappenort (panes.js:44–45).

---

## 6. Kosten, Latenz, Integrationsaufwand, Kanonänderungen

### 6.1 Modellkosten und Latenz
| Größe | Heute | D2-R (Schätzung) |
|---|---|---|
| Blockierende Wartezeit am Brett | 55–58 s typisch, bis 167–197 s | 0 s (Skelett und Vorrat); Fehlplätze kommen als Nachschub |
| Aufrufe je aktivem Spieltag und Haus | 1 (max. 2) je Brett und Rang | 1–3 kleine Hintergrundaufrufe (rollierend), Budget ≤ 4 |
| Tokens je Aufruf | 3,5–4,7k ein / 1,05k aus | 2,1–2,5k ein / 0,4–0,6k aus |
| Tokens je Spieltag (Brett) | ≈ 5–10k | ≈ 8–14k, inklusive ≈ 30 % verfallener Entwürfe |
| Rückfall ohne Hintergrundaufruf (D2-Slot) | – | 50–75 s, also kaum besser als heute |
| Schnelle Route | ≈ 6 s | ≈ 3–4 s je Platz |

### 6.2 Integrationsaufwand (S = einige Tage, M = 1–2 Wochen, L = mehrere Wochen)
| Modul | Änderung | Größe |
|---|---|---|
| guild.js | Slotplan statt `boardProfile`; Slotprompt statt `boardRequest`; `parseSlot`; Einstiegsspezifikation statt `introSubstitute`; `listingsGone` cleared; deutscher Gefahrformatierer | L |
| contract_terms.js | Grammatikschema, `adventureWhy` (Nachfolger von `variableListingWhy`), `bookAdventure`, Lohn- und Questtypformel | L |
| objectives.js | Etappenautomat, neue Leser, Latch-Erweiterung | M–L |
| anchors.js | Arten creature/person, `anchor.present`, reservierte Namen | M |
| world.js / ownership.js / firewall.js | BEGLEITEN-Latch über `companyAt`, Anwesenheitsschutz, Sichtungen, Firewall `quest.stage` | M |
| living.js | `räumbarJetzt`, Rückzug, optional Gildenvorrang | S–M |
| quarry.js / surrender.js / delivery.js | `group_max`, Sonderwesen-Präsenz; Kapitulationsleser; Quittungen mit Anker-Empfängern, GIVE-DESK | M |
| runtime.js / world_jobs.js | Hintergrundentwürfe, Abbruch, Nachschub an der Zuggrenze | M–L |
| context.js | Etappen- und Präsenzzeilen, `boardState` „folgt“ | S–M |
| content/ | Atlas-Namensauszug (Bauschritt), Motivstapel (36), Auftraggeber- und Regionalkarten, Einstiegsorte, Seltenheitskeime, Sonderwesen-Vorrat, Kampagnenspannungen | M |
| UI (stage/guild.js, guild-widgets.js, atlas) | Signets, Gefahrleiste, XP vorab, Etappenliste, Siegelmarken, Etappenmarker | S–M |
| tools/replay, Tests, Host-Smokes | neue Invarianten, Swipe-, Edit- und Reload-Fälle | L |

**Summe: XL**, ungefähr so viel wie D1a + D1b + D2a des alten Fachplans D zusammen. Vorschlag zur Staffelung:
- **D2.0, Engine pur, ohne Modelländerung:** Slotplan, `räumbarJetzt`, Rückzug geräumter Angebote, Einstieg L1–4 mit `group_max`, deutsche Gefahranzeige, XP vorab. Sofort nützlich, unabhängig vom Ansatz.
- **D2.1:** Grammatik mit vorhandenen Atomen (ANKUNFT, ERLEGEN, VERTREIBEN, RÄUMEN), Etappen und Enthüllung.
- **D2.2:** Personen, BEGLEITEN, ERGEBEN, Anwesenheitsschutz.
- **D2.3:** Dinge mit Präsenz, ÜBERGEBEN, GIVE-DESK (RECOVER-Nachfolge), Sonderwesen und BEZWINGEN.
- **D2.4:** Vorrat, Nachschub, rollierendes Brett.
- **D2.5:** AUSHARREN, FRIST.

### 6.3 Nötige Kanon- und Entscheidungsänderungen
- **Kanon §6 / ENT-73 / ENT-117:** Die Zusammensetzung 3+1+1 bzw. 4+1 und „ein variabler Platz“ werden durch den Slotplan ersetzt (R 0–1, K ≥ 1, F 2–3, S 0–1, Richtgröße 5).
- **ENT-377/384 (S14):** L1-Einstieg → Einstieg L1–4 mit Statregel und `group_max`. `legacy_required_levels` entfällt.
- **ENT-344 (DQ1-B):** Ein ungenommenes Räumungsangebot wird zurückgezogen, sobald die Instanz geräumt ist, und nach der Erneuerung wieder ausgeschrieben. Angenommene Verträge und Clear-Credit bleiben (ENT-350). Optional Gildenvorrang gegen Fremdgruppen.
- **ENT-406 / Kanon §2 Abgrenzung („keine zusätzlichen regelmäßigen Aufrufe“):** Hintergrundentwürfe und Nachschub mit festem Budget. **Das ist die Schlüsselentscheidung für D2.**
- **ENT-74 / Fachplan D N2 (Bindung bei Veröffentlichung) / GPT-Grenze 2 / Lesart `CONTRACT_V2_RULES`:** Weltbestand bei der Veröffentlichung, Präsenz bei Ankunft (§4.4). Das passt zu ENT-409 §13.
- **N9-04 / ENT-442 / ENT-431 (D4):** RECOVER bleibt beendet; BERGEN mit Präsenz; D4-„Fund überall“ gilt nicht für präsentierte Dinge. **ENT-436** wird umgesetzt, **ENT-440** und **QUEST-18** entfallen.
- **Brettregel „keine Menschen als Ziel“** (guild.js:1483/1521): erlaubt, aber nur mit ERGEBEN-Weg. **ENT-293/301** (Schutzvölker) wird umgesetzt.
- **ENT-85 / GPT-Grenze 1:** Untersuchung über eine engine-eigene, gezogene Wahrheit. REACH allein beweist weiterhin keine Einsicht.
- **FP-G Designationssperre / ENT-174ff:** Eliteprofile nur aus dem Sonderwesen-Vorrat.
- **ENT-478:** Atlas-Siedlungen und -Orte dürfen durch Vertragsanker als Engineorte entstehen (Namensauszug). Der Erzähler erfindet weiterhin keine Städte.
- **Rollierendes Brett:** neue Entscheidung zu den Lebensdauern statt „neuer Tag = neues Brett“.
- **ENT-82 / QUEST-10:** Story-Fäden werden höchstens einmal pro Brett zu Slotkeimen.
- **ENT-169:** Referenzstufe von Wächterebenen (L4 statt L5) klären.
- **Atlas-Namensauszug** im Modellkontext (Namen ja, Geometrie und Gefahrstufen nein; ENT-484 bleibt unberührt).
- **Unverändert:** ENT-05 (keine Spielerskalierung), ENT-161 (kein Gnadenmechanismus), ENT-06 (keine formalen Privataufträge), N14 (Beförderung nur über volle Abschlüsse), ENT-54.

---

## 7. Selbstkritik

1. **Latenz ist versteckt, nicht gelöst.**
   - D2 lohnt sich nur als D2-R. Ohne Hintergrundaufrufe fällt der Ansatz auf 50–75 s blockierend zurück und ist dann kaum besser als heute, bei mehr Komplexität.
   - Hintergrundaufrufe verstoßen gegen den heutigen Kanon, kosten Tokens für verfallene Entwürfe und hängen an unbekannter Anbieterparallelität. Ein Entwurf, der beim Senden abgebrochen wird, ist bezahlte Arbeit für nichts.
2. **Die Validierungsquote ist unbekannt und wahrscheinlich schlecht.**
   - Kleine schnelle Modelle schreiben zuverlässig gültiges JSON, aber oft dramaturgisch flache Graphen: „Weg A: kämpfen, Weg B: auch kämpfen“, Wahrheiten, die nicht zum Aushang passen, oder Aushänge, die die Wahrheit verraten.
   - Die lokale Reparatur fängt Struktur ab, nicht Qualität. Der Anteil, der in Motivvorlagen fällt, bestimmt, wie „frei“ das Brett wirklich ist. Ohne die Messung aus §4.5 ist jede Freiheitsbehauptung Spekulation.
3. **Bindung bleibt die Achillesferse.**
   - Präsenz vor der Erzählung entschärft das Muster, das RECOVER und Lieferungen getötet hat, beseitigt es aber nicht.
   - Restfälle: Erzählte Ankünfte führen zu Präsenz einen Zug später. Erzähler erfinden vorab Doppelgänger, die als Sichtungen abgefangen werden müssen. Personen werden umbenannt, und der Text verwechselt den Leithirsch (A7).
   - Der Anwesenheitsschutz knabbert an der V-Ebene, also an der Erzählerfreiheit.
   - Jedes neue Atom ist ein neuer Bindungspunkt (R4: „jede neue Questfamilie bringt ihren eigenen Bindungspunkt“). D2 bringt fünf neue Atome auf einmal.
4. **Erwartungslücke beim Spieler.**
   - Ein freies Modell schreibt verlockende Lösungen, die die Grammatik nicht bezahlen kann: den Schlammkönig besänftigen, den Goblins einen Salzhandel anbieten (Lore sagt sapient, die Engine nicht).
   - Die Texthygiene muss solche Versprechen streichen, das beschneidet die Kreativität. Spieler werden die erzählten Lösungen trotzdem versuchen und ohne Lohn bleiben („Ich habe es doch gelöst!“).
5. **„Frei“ braucht viel Autorenarbeit.**
   - Regionale Tiefe kommt aus kuratierten Karten: Motive, Auftraggeber, Regionalzeilen, Seltenheitskeime, Sonderwesen, Einstiegsorte.
   - Das Modell variiert, es erfindet keine Substanz. D2 braucht fast so viel Inhalt wie ein Baukastenansatz, plus die Generierungsinfrastruktur.
6. **Komplexität bedroht die solide Buchhaltung.**
   - Etappenautomat, Präsenz, Sichtungen, Vorrat, Nachschub und rollierendes Brett vervielfachen die Testmatrix.
   - Die Abrechnung bleibt in `completeContract`. Die Zahl der Wege dorthin und der Fold-Ereignisse wächst aber stark, und der Release-Prüfstand ist bei .292 schon rot (37 Replay-Abweichungen).
7. **Prompt und Kontext:** Etwa 2,3k Tokens je Platz, ein Grammatik-Systemprompt mit eigenen Widersprüchen (wie heute in guild.js:1485–1538) und Erzählerzeilen für Etappen und Präsenz belasten das ohnehin knappe Budget.
8. **Wiederholung auf Prosaebene bleibt.** Der Motivstapel verhindert gleiche Situationen, nicht gleiche Sätze, Namen und Stimmungen eines Modells.
9. **Weltwachstum:** Atlasorte und Atlasstädte als Engineorte zu instanziieren, Fernreisen in den Court und organische Dungeons im S-Slot erweitern die Engine-Welt schneller, als Reise- und Kartenmodell getestet sind. Die Randgebiete bleiben ausgeschlossen, weil sie keinen Engine-Realm haben.
10. **Balance:** Die Engine setzt Stufe und XP, aber eine einzige Stufe für ein mehrteiliges Abenteuer verdeckt Spitzen, etwa einen Elitebären in Etappe 2 von A3. Die Gefahrleiste muss den härtesten Pflichtweg zeigen, nicht den Durchschnitt.
11. **Urteil: Lohnt sich die Freiheit?**
    - **Ja** für Aushangtext, Figuren, Wendung und Wegbeschriftung, also das, was Spieler als „Abenteuer“ erleben.
    - **Nein** für Mechanik, Zahlen, Orte und Identitäten. Die gehören der Engine, und D2 gibt sie ihr konsequent.
    - Empfehlung: **D2.0 sofort**, ansatzunabhängig: Slotplan, echte Räumbarkeit, Einstieg L1–4, deutsche Gefahranzeige.
    - Den LLM-Grammatikteil nur als Experiment mit klaren Schwellen: gültig nach lokaler Reparatur ≥ 90 %, Vorlagenquote ≤ 10 %, Median ≤ 25 s je Platz, Spielertest „nicht langweilig“ deutlich besser als REACH.
    - Lehnt der Nutzer Hintergrundaufrufe ab, gewinnt vermutlich ein Baustein- oder Hybridansatz mit vorbereiteten Abenteuern und LLM-Würze. D2 wäre dann eine teure Variante desselben Ergebnisses.
