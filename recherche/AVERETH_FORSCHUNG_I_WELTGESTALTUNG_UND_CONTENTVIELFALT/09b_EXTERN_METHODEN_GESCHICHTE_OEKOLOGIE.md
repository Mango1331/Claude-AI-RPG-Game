# Forschung I · Beleg 09b – Externe Recherche: Worldbuilding-Methoden, prozedurale Welten, historische Siedlungs- und Handelsstrukturen, Ökologie, Untoten-Folklore

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Synthese Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Webrecherche eines Claude-Unteragenten (30.11.2026, Abruf aller Quellen an diesem Tag; Prüfgrade [P]/[C]/[S]/[A]/[U] im Text). Vom Hauptautor gegengeprüft: die ORBIS-Reisewerte (30 km/Tag zu Fuß, 56 km/Tag zu Pferd, 65 km/Tag stromab im zivilen Modus, 67 km/Tag Eilwagen, 250 km/Tag Pferdestafette) im heruntergeladenen ORBIS-Text (Scheidel u. a., Fassung 2012, Z. 690–695 und 869). Übrige Angaben sind übernommen und nicht einzeln erneut geprüft; [S]-Angaben sind unbestätigt.

**Wichtige Einordnung durch den Hauptautor.** Der Teilbericht verweist an einigen Stellen auf das **historische** Lorebook v0.12 auf `main` (sechs Menschenreiche, Solmere mit Südküste, Ilyrion). **Maßgeblich ist das Lorebook v0.14 des Produkts .277**: drei Menschenreiche (Valedorn Crown, Caelreth, Duskreach) und zwei Monsterreiche, Küsten nur am fernen Rand ([Beleg 11](11_HISTORISCHE_ENTWUERFE.md)). Beispiele mit Altwelt-Namen (Redmarch, Tidecross, Lumenford, Ironward, Goldharbor, Ilyrion) sind deshalb nur als historische Namensbeispiele zu lesen. Vorschläge mit Kilometerwerten sind für Forschung I **interner Plausibilitätsrahmen**; im Spiel empfiehlt der Hauptbericht Wegstufen statt Kilometer (§4.3). Der Vorschlag einer logistischen Bestandserholung aus gebuchten Abschüssen wird im Hauptbericht **nicht** empfohlen (§7.5; ENT-22, ENT-65).

**Keine Übernahme geschützter Inhalte.** Der Bericht analysiert Prinzipien und Zahlen; Zitate sind kurz und mit Quelle.

---

Beleg für „Avereth – Forschung I: Weltgestaltung, Geografie, Kulturen, Ökologie und Content-Vielfalt“ · Stand 30.11.2026 · Webrecherche eines Claude-Unteragenten. Das Repository wurde nur gelesen und nicht verändert.

**Prüfgrad.** **[P]** Seite oder PDF aufgerufen und gelesen · **[C]** Quellcode oder README direkt gelesen · **[S]** nur Auszug aus einem Suchergebnis, Seite nicht geöffnet → **unbestätigt** · **[A]** eigene Ableitung oder Rechnung aus belegten Zahlen · **[U]** unbestätigte Angabe ohne aufgerufene Quelle (nur als Hinweis; vor Verwendung prüfen). Kürzel wie Q12 und S3 verweisen auf die Quellenliste in §8. Alle Abrufe erfolgten am 30.11.2026.

**Urteil:** **Ü** übernehmen · **A** anpassen · **V** vermeiden. **Ebene:** **L** Lorebook- bzw. Narrator-Leitlinie · **E** statische Engine-Daten (Weltanker, Routen, Tabellen) · **F** reine Funktion aus Eventlog und Spielzeit (keine Hintergrundsimulation und kein zweiter Zustand).

**Abgleich mit dem Repository (nur gelesen).**
1. `avereth-engine/lorebook/Avereth_World_Lore_v0.12.json` enthält bereits Gerüste, die mehrere Befunde vorwegnehmen: die Geografie als Ursachenkette (Landform → Ressourcen → Bewegung → Siedlung → Politik), „Generate culture from lived conditions rather than decorative stereotypes“, „A realm is not a monoculture“, regionale Namenskonsistenz, Routenereignisse aus Gelände, Verkehr, Zöllen und Fähren sowie die historische Schichtung „PAST CAUSE -> MATERIAL OR INSTITUTIONAL REMNANT -> WHO CARES NOW“. Die Recherche liefert dazu vor allem **Zahlen, Prüfregeln und Grenzen**, kaum neue Grundprinzipien.
2. **Abweichung vom Rahmen:** Der Auftrag nennt drei menschliche Königreiche und Küsten nur am fernen Rand. Lorebook v0.12 führt dagegen sechs menschliche Reiche (Valedorn, Caelreth, Veyrhold, Solmere mit Südküste und Seehandel, Ilyrion, Duskreach), und `02_DESIGN_KANON.md` nennt drei „Großmächte“ (Valedorn, Caelreth, Duskreach). Das sollte vor einer Übernahme geklärt werden. Die Empfehlungen unten gelten für beide Fassungen.
3. Lorebook und `content/lore.json` enthalten derzeit **keinen Eintrag zu Untoten oder Geistern**. Die Suche nach „undead“, „ghost“ und „revenant“ ergab keine Treffer.
4. Die Ortsnamen im Repository (Alderwatch, Glassmere, Redmarch, Tidecross, Lumenford, Ashbridge, Crownheart, Asterhall, Ironward, Goldharbor, Blackgate, Thornheart, Cinder Throne) sind durchweg englische Komposita mit geografischem Grundwort. Siehe dazu §1.7.

---

## 0. Kernbefunde

1. **Reisezeit.** Ein über mehrere Tage durchhaltbares Mittel zu Fuß liegt bei **~30 km/Tag** (ORBIS); für das Mittelalter werden 30–40 km/Tag genannt, mit Spitzen bis ~48 km. Ein Reiter ist im Mehrtagesmittel nur ~1,5–1,9-mal so schnell. **Flussboote fahren stromab ~65 km/Tag, stromauf nur ~15 km/Tag**, und Flussfracht stromab kostet ~1/10 der Wagenfracht. Der Avereth-Kanon „Nachbarstädte 1 bis wenige Tage“ entspricht damit ≈ 30–100 km, „ein Königreich in Wochen“ ≈ 400–1.200 km. Beides ist stimmig (§3.1).
2. **Marktdichte.** Englische Märkte galten im 13. Jh. als „benachbart“ und damit schädlich, wenn sie näher als **6⅔ Meilen (≈ 10–11 km, ein Drittel einer 20-Meilen-Tagesreise)** an einem bestehenden Markt lagen. Vor 1516 gab es **2.393 Markt- oder Messeorte**. Avereths Städteabstand ist 3- bis 9-mal so groß. Zwischen den Städten braucht es daher Dörfer, Weiler und Wegstationen, sonst wirkt das Kernland leer (§3.2).
3. **Siedlungsleiter.** Im k=3-System Christallers wachsen die Abstände rechnerisch je Stufe um den Faktor √3: 10 → 17 → 30 → 52 → 90 → 156 → 270 km [A]. Das entspricht einem Drittel Tag, einem Tag, drei Tagen und neun Tagen Fußweg (§3.3).
4. **Siedlungskeime** sind Furt, Brückenpunkt, Zusammenfluss, Schiffbarkeitsgrenze, Portage, Pass, Bergwerk, Pilgerziel und Grenzfeste. Avereths Namen kodieren solche Keime bereits (Lumenford, Ashbridge, Tidecross, Redmarch). Vorschlag: ein „Namensversprechen“ – das Grundwort muss geografisch stimmen (§1.7, §3.5).
5. **Rangseltenheit hat eine ökologische Grundlage.** Von einer Trophiestufe zur nächsten gehen etwa 10 % der Energie über. 1 kg Fleischfresser braucht ~111 kg Beute. Die größten Räuber verlieren bei gleichem relativem Beuteverlust 5- bis 6-mal mehr Dichte. Reviere: Wolfsrudel 100–600 km² (Extreme 33–6.272), Braunbärmännchen 89–8.171 km², Tigermännchen bis 1.923 km². Ein hochrangiger Räuber ist damit ein **Regionsthema**, keine Begegnung am Wegrand (§4.1, §4.3).
6. **Bestand ohne Simulation.** Tragfähigkeit K und eine logistische Erholung lassen sich beim Lesen als **reine Funktion aus gebuchten Abschüssen und vergangener Spielzeit** berechnen. Dafür braucht es keinen Tick und keine zweite Zustandsbank (§4.2). Zur Entscheidung gegen die Linie „keine Ökosimulation“ aus Forschung G.
7. **Der Konflikt zwischen Mensch und Wildtier ist Spielinhalt, nicht nur Gefahr.** In Deutschland entfallen ~87 % der durch Wölfe geschädigten Nutztiere auf Schafe. Laut Bundesumweltministerium geschehen Übergriffe „vor allem dort …, wo kein oder ungenügender Herdenschutz installiert wurde“. Daraus folgt eine Vertragsfamilie „Schutz statt Ausrottung“ samt domestizierter Hütemonster (§4.11).
8. **Prozedurale Lehre: Menge ist billig, Bedeutung teuer** (Compton; Rabii und Cook). Spieler nehmen wahr, was eine Entscheidung ändert, was einen Namen trägt und wiederkehrt, materielle Träger von Kultur (Johnson) und plausible Geografie (Flüsse fließen bergab, Städte liegen am Fluss, Grenzen folgen Flüssen und Kämmen; O'Leary, Patel). Die simulierte Weltgeschichte von Dwarf Fortress ist im Spiel eine Ereignisliste, lesbar machen sie erst Drittwerkzeuge (§2.7).
9. **Kultur aus Bedingungen.** Azgaar koppelt den Kulturtyp an das Startbiom und gibt ihm feste Expansionswerte (Nomaden 1,5, Jäger 0,7). Johnson leitet Redewendungen und Namen aus der Umgebung der Hauptstadt ab. Daraus folgt ein „Referenzschatz je Reich“ für den Narrator (§1.6, §2.2).
10. **Untote folgen in der Folklore fast überall einer unerfüllten Ursache**: fehlende Riten, plötzlicher oder gewaltsamer Tod, böses Leben, Groll, vernachlässigte Ahnen. Oft sind sie **ortsgebunden** (haugbúi, jibakurei) und werden **durch Bestattungsbräuche abgewehrt**. In Drawsko fanden sich 6 abweichende Bestattungen unter ~285; alle beprobten Toten waren Einheimische, vermutet werden Seuchentote. Daraus folgen Untoten-Anker nach dem Schema „Ursache – Bindung – Lösung“ statt Untoter in den Zufallstabellen (§5).

---

## 1. Worldbuilding-Methoden

### 1.1 Top-down, Bottom-up, Hybrid
- **Prinzip.** Top-down beginnt mit Bewohnern, Technik, Geografie, Klima und Geschichte und ergänzt danach Details. Das Ergebnis ist „well-integrated“, braucht aber viel Vorarbeit. Bottom-up beginnt am Spielort und beschreibt die Umgebung allgemeiner. Das ist sofort nutzbar, „can yield a world plagued with inconsistencies“. Die Kombination vereint die Vorteile beider, kostet aber „twice as much work“. Terry Pratchett hielt Bottom-up für fruchtbarer (nach Lenz 2001). Daneben gibt es „inferred worldbuilding“, bei dem Leser selbst extrapolieren [Q1 P].
- **Zahlen:** keine, qualitativ.
- **Urteil A (Hybrid).** Top-down nur für das, was die Engine besitzt: Reiche, Hauptrouten, Flüsse, Distanzen, Rangbänder je Habitat. Bottom-up für alles, was der Narrator erzählt: Gassen, Bräuche, Nebenfiguren. Die Engine braucht konsistente Fakten zu Zeit und Ort, der Narrator braucht Freiheit. Erzähldetails top-down festzulegen würde die Zustandsbank aufblähen.
- **Avereth-Idee „Zwei-Schichten-Karte“.** Schicht 1 (E) ist ein kanonischer **Distanzgraph**. Knoten sind Städte, Furten, Fähren, Pässe, Wegstationen und Anker; Kanten sind Straße, Fluss oder Pfad mit km und Modus. Schicht 2 (L) sind Erzähldetails. Sie steigen erst dann in Schicht 1 auf, wenn sie als Weltanker entdeckt und gebucht werden.

### 1.2 Eisberg und Leerstellen
- **Prinzip.** Hemingway: „The dignity of movement of an ice-berg is due to only one-eighth of it being above water.“ Auslassen wirkt aber nur, wenn der Autor das Ausgelassene kennt: „A writer who omits things because he does not know them only makes hollow places in his writing.“ [Q7 P]. Tolkien (Brief 247, 1963): Der Reiz liege in Ausblicken auf eine große Geschichte im Hintergrund. Geht man hin, zerstört das den Zauber, wenn sich nicht neue, unerreichbare Ausblicke öffnen [S2 – Wortlaut unbestätigt]. Iser (1970): „Leerstellen“ aktivieren den Leser [S3].
- **Zahlen:** Beim Eisberg ist ein Achtel sichtbar (Metapher).
- **Urteil Ü mit Leitplanke.** Das Lorebook arbeitet bereits mit „OPEN CANON“. Hemingways Vorbehalt trifft LLM-Narratoren besonders: Ein Narrator, der Leerstellen ohne Wissen füllt, erzeugt „hollow places“, also Widersprüche zwischen Sitzungen.
- **Avereth-Idee „Fernblick-Regel“ (L).** Jeder ferne Ausblick, den der Narrator anbietet (Rauch über dem Pass, ein Turm am Horizont), zeigt **entweder auf einen vorhandenen Knoten oder Anker oder bleibt eine eigenschaftslose Fernmarke**. Erst die Entdeckung macht daraus einen Anker mit stabiler Identität (Kanonprinzip: entdeckt, nicht gewürfelt). Zusätzlich bleibt je Ort mindestens eine „unerreichbare Fernmarke“ unerklärt (Tolkien).

### 1.3 Konsequenzen einer Prämisse
- **Prinzip.** Sandersons dritte Regel: „Expand what you already have before you add something new.“ [Q2 P]. Wrede fragt systematisch nach Folgen: „In what areas might magic replace technology, and thus suppress its development“. Ein billiger Kühlzauber verhindert den Kühlschrank. Der Verderb von Nahrung beim Transport begrenzt die Stadtgröße: „This limits the size of cities.“ [Q9 P].
- **Zahlen (Avereth-eigene Prämissen aus dem Lorebook):** Lebensspannen F ~100–120, E 150–180, D 250–350, C 500–700, B 2.000–3.000, A 10.000–20.000, S 100.000+ Jahre. Keine Teleport-Infrastruktur. Magische Fernkommunikation ist möglich, aber „not universal on-demand infrastructure“.
- **Urteil Ü** als Prüfwerkzeug für jede neue Weltregel.
- **Avereth-Idee „Prämissen-Folgen-Tabelle“ (L, teils F):**
  - Ohne Teleport reisen Nachrichten höchstens mit Kurieren: ORBIS nennt 67 km/Tag für Eilwagen und 250 km/Tag für die Pferdestafette als absolute Obergrenze [Q23 P]. Eine Nachricht aus 600 km Entfernung ist damit 2,4 Tage (Stafette) bis 9 Tage (Eilwagen) alt [A]. Die Engine kann das **Alter einer Nachricht als reine Funktion der Distanz** berechnen (F). Gerüchte sind dadurch natürlich veraltet.
  - Langlebige Hochränge bedeuten **lebendes Gedächtnis**. Alte Eide und Fehden haben Zeugen, Erbfolgen sind selten, Geschichte ist persönlich statt abgeschlossen. Das passt zu „Some rulers think in centuries“ (Ashen Scale).
  - Heilung und Wiederbelebung (Ilyrion) machen den Tod für Reiche verhandelbar, für Arme nicht. Das ergibt soziale Spannung. Untote erscheinen als Folge fehlender oder misslungener Riten (§5).
  - Monster als natürliche Populationen liefern Fleisch, Leder und Zugtiere aus Monsterlinien. Sie verursachen Ernteschäden und Weidekonflikte (§4.11, §4.12).

### 1.4 Sandersons Gesetze und Begrenzungen
- **Prinzip.** (1) „An author's ability to solve conflict with magic is DIRECTLY PROPORTIONAL to how well the reader understands said magic.“ (2) „Limitations > Powers“. (3) Erst ausbauen, dann hinzufügen [Q2 P]. Sanderson unterscheidet **Begrenzungen** (was Magie nicht kann), **Schwächen** (die ein Gegner ausnutzen kann) und **Kosten** (was die Nutzung nimmt). Zu drastische Kosten führen dazu, dass Magie selten genutzt wird. Originalität liege eher in der Begrenzung als in der Kraft: „Superman is not his powers. Superman is his weaknesses.“ [Q3 P].
- **Urteil Ü.** Das erste Gesetz deckt sich mit der Engine-Hoheit in Avereth. Der Narrator darf keinen Konflikt mit unbelegter Magie lösen; nur gebuchte, bekannte Fähigkeiten zählen.
- **Avereth-Idee „Grenzen der Welt“ (L, Werte E).** Für jede große Weltgröße wird eine sichtbare Begrenzung festgehalten, die Inhalte erzeugt:
  - Kein Teleport → Wegstationen, Fähren, Geleit, Nachrichtenalter.
  - Rang ≠ Gehorsam (Lorebook) → Politik.
  - Mana kostet → Handel mit Manamaterial.
  - Lernen braucht Quelle und Zeit (Kanon) → Lehrer als Orte.

  Die Begrenzung gehört in den Lorebook-Text, die Zahlen bleiben in der Engine.

### 1.5 Das „Planet of Hats“-Problem
- **Prinzip.** Ein ganzes Volk oder ein ganzer Planet trägt ein einziges Merkmal. Das ist erzählerisch bequem, aber unrealistisch; der Name stammt aus Star Trek TOS [S1]. Writing Excuses 14.03 hält die Monokultur als Hintergrund für brauchbar: „actually useful if you pull it low enough that it becomes background noise“. Unrealistisch bleibt sie trotzdem: „it's not the way things work. There's always an outlier.“ Gefährlich wird sie, wenn „Hüte“ Bösewichte markieren: „it's not the trope, it's what you do with it.“ Gegenmittel sind Dissens, Figuren, die nicht passen, innere Vielfalt (andere Städte, Geschlechter, Religionen) und ein Klischee, das im Text selbst benannt wird. Bewusste Uniformität eignet sich als Horror (Borg) [Q4 P].
- **Urteil Ü.** Das Risiko besteht in Avereth vor allem bei den **Monsterreichen** (Ashen Scale: Feuer und Eid; Verdant Fang: Wald und Herausforderung) und bei Spezialisierungen (Caelreth: Magier; Veyrhold: Militär). Das Lorebook hat bereits Gegenregeln, etwa „Do not turn every citizen into a Mage“ und „not uniformly evil“.
- **Avereth-Idee „Drei-Achsen-Regel“ (L).** Je Reich werden mindestens drei innere Unterschiede festgelegt: Region, Stand oder Beruf, Dissens oder Minderheit. Dazu kommt **eine Gegenfigur als Anker**, etwa ein Händler der Ashen Scale, der Eide für altmodisch hält. Monster-Sapienz bleibt getrennt: In jedem Monsterreich leben auch nicht sapiente Populationen derselben Linie (Haustiere, Wildbestände). Das verhindert „alle Drachen sind Fürsten“.

### 1.6 Kultur aus materiellen Bedingungen
- **Prinzip.** Harris' Kulturmaterialismus unterscheidet Infrastruktur (Produktion, Reproduktion, Umweltbeziehung), Struktur (häusliche und politische Ökonomie) und Superstruktur (Rituale, Kunst, Wissen). Kern ist „the principle of probabilistic infrastructural determinism“ [Q8 P]. Praxisbeispiele:
  - Azgaar weist Kulturen ihren Typ nach dem **Startbiom** zu: „The type defines how the culture will grow and what territories it will get.“ [Q14 P].
  - Johnson leitet je Zivilisation „references“ aus Klima, Gelände, Pflanzen, Tieren und Geschichte der Hauptstadtumgebung ab. Sie fließen in Namen, Grüße und Flüche ein [Q13 P].
  - Wrede: Der Verderb von Nahrung begrenzt die Stadtgröße [Q9 P].
- **Zahlen (Azgaar [Q14 P]):**

| Kulturtyp | Startbedingung | Expansionswert | Entwicklungsbonus |
|---|---|---|---|
| Nomaden | Wüste/Grasland unter Höhe 70 | 1,5 | −3 |
| Hochland | über Höhe 50 | 1,2 | −2 |
| See | an Seen > 5 Zellen | 0,8 | +1 |
| Seefahrer | Küste mit Zufallsprüfung (10 % / 60 % / 40 %) | 1,5 | +3 |
| Fluss | Flussdurchfluss > 100 | 0,9 | +2 |
| Jäger | Savanne, Regenwald, Taiga, Tundra, Sumpf (abseits der Küste) | 0,7 | −4 |
| Generisch | wenn kein anderer Typ passt | 1,0 | 0 |

- **Urteil Ü.** Das Gerüst im Lorebook ist vorhanden. Der Determinismus ist **probabilistisch**; Ausnahmen und Dissens (§1.5) müssen bleiben.
- **Avereth-Idee „Referenzschatz je Reich“ (L).** Je Reich 12–20 Begriffe aus Landschaft, Nutz- und Wildmonstern, Wetter, Arbeit und Geschichte. Der Narrator bildet daraus Vergleiche, Flüche, Grüße und neue Ortsnamen. Eine Skizze (Vorschlag, kein Kanon): Ilyrion als Flussland mit Pilgern → Fähre, Furt, Hochwasser, Schilf, Totenkerze, Spital. Ashen Scale als vulkanisches Hochland → Glut, Basalt, Schwefel, Eidstein, Ascheernte. Die Vorteile: einheitliche Stimme je Reich, weniger „Hut“, kein Engine-Aufwand.

### 1.7 Namenskonsistenz
- **Prinzip (Rosenfelder, Language Construction Kit [Q5 P]):**
  - „Start with a distinctive syllable pattern.“ Phonotaktische Beschränkungen geben einer Sprache ihre Eigenart.
  - Die Schreibung bleibt einfach und konsequent. „Avoid using apostrophes just to make words look foreign or alien“, und „never use a diacritical mark without giving it a specific meaning“.
  - „A sense of variation among the nations of your world can be achieved by using different transliteration styles for each.“
  - Lange Wörter entstehen aus kurzen Wörtern oder Suffixen. Laute sind in natürlichen Sprachen nicht gleich häufig verteilt.
  - Eine Sprache, die Stück für Stück erfunden wird (Syldavisch), bleibt inkonsistent: „it's impossible to create a consistent phonology or morphology for it“. Die Reihenfolge der Arbeitsschritte zählt [Q10 P].
- **O'Leary (Quellcode [Q19 C], [Q20 C]).** Eine Namenssprache besteht aus Phoneminventar, Silbenstruktur (z. B. CVC), Schreibregeln und einem Exponenten, der die Lauthäufigkeit verzerrt (Standard 2). Hinzu kommen **Morpheme, die nach Bedeutung abgelegt und wiederverwendet werden** („city“, „region“, Genitivpartikel „of“, Artikel „the“). Ein Name hat ein oder zwei Wörter und einen Verbinder (Leerzeichen oder Bindestrich). Die Karte ruft `makeName(lang, 'city')` und `makeName(lang, 'region')` auf.
- **Johnson.** Namensarchetypen sind „consistent within a culture but … strongly divergent across cultures“ [Q13 P].
- **Befund Avereth.** Alle Ortsnamen sind englische Komposita mit geografischem Grundwort. Der Vorteil: Sie sind lesbar, stabil für das LLM und tragen Geografie wie Oxford, Frankfurt oder Utrecht („Uut Trecht“, ein flussabwärtiger Übergang) [Q34 P]. Der Nachteil: **Alle Reiche klingen gleich**; der ganze Kontinent trägt denselben Namens-„Hut“.
- **Urteil A.** Übersetzte Komposita bleiben (Lesbarkeit), werden aber je Reich unterschieden.
- **Avereth-Idee „Namensbaukasten + Namensversprechen“ (L; für Anker E als Prüfung).**
  1. Jedes Reich erhält **bevorzugte Grundwörter**. Vorschlag: Valedorn -watch/-hall/-ford; Ilyrion -vale/-ford/-ferry; Veyrhold und Duskreach -march/-gate/-ward; die Monsterreiche keine Komposita, sondern Titel-, Linien- oder Eidnamen. Dazu eine **eigene Phonologie für Personennamen** (Silbenmuster, zwei bis drei Lieblingslaute, ein Verbinder wie „von“). Nach Rosenfelder genügt schon ein anderer Umschriftstil je Reich.
  2. **Namensversprechen:** Ein Grundwort ist eine Tatsachenbehauptung. -ford hat eine Furt, -bridge eine Brücke, -march liegt an einer Grenze, -mere an einem See, -harbor an schiffbarem Wasser. Neue Anker werden gegen diese Regel geprüft; eine Offline-Prüfung des Contents ist möglich.

### 1.8 Karte zuerst oder Geschichte zuerst
- **Prinzip.** Tolkien schrieb am 25.04.1954 an Naomi Mitchison (Brief 144): „I wisely started with a map, and made the story fit (generally with meticulous care for distances).“ Der umgekehrte Weg führe zu „confusions and impossibilities“, und es sei „weary work to compose a map from a story“ [Q6 P]. Der Maßstab seiner Nordwestkarte war 2 cm = 100 Meilen [Q6 P]. Karten sind oft der erste Arbeitsschritt beim Worldbuilding [Q1 P].
- **Urteil Ü** für Engine-Fakten; Geschichte zuerst nur für Erzähldetails.
- **Avereth-Idee „Distanztreue“ (E).** Der Distanzgraph (§1.1) kommt vor dem Inhalt. Jede neue Route bekommt km und Modus. Die erzählte Reisedauer muss der Engine-Dauer entsprechen; Avereth bucht Reisezeit bereits, siehe `recherche/AVERETH_220_REISEZEIT_UND_MITREISENDE.md`. Neue Orte werden gegen die Tagesetappen aus §3.1 geprüft.

---

## 2. Prozedurale Weltsimulation – was übertragbar ist und was nicht

### 2.1 Dwarf Fortress (Weltgenerierung, Legenden)
- **Prinzip.** Die Welt entsteht aus Grundgrößen: Höhe, Niederschlag, Mineralverteilung, Drainage, Temperatur. Daraus folgen Biome, Flüsse und Namen in vier Spielsprachen. Danach läuft Geschichte über eine vom Spieler gewählte Zahl von Jahren: „Civilizations, races and religions spread and wars occur“ [Q11 P]. Der **Legenden-Modus** ist „a listing of the events of historical figures, sites such as towns or fortresses, regions and civilizations“. Ein XML-Export speist **Drittwerkzeuge**, die die Geschichte nutzerfreundlicher darstellen [Q11 P]. Tarn Adams (2008): „Create actors with motivations, and let them go.“ [Q12 P]. Nach Zach Adams beginnt das Spiel mit Jahrhunderten Geschichte und Tausenden interagierender NPCs [S4].
- **Zahlen:** Die Steam-Fassung hat sich bis April 2025 über eine Million Mal verkauft [Q11 P]. Die Kritik richtet sich vor allem gegen Lernhürde und Oberfläche [Q11 P].
- **Lehre [A, gestützt auf Q11].** Simulierte Geschichte erreicht Spieler nicht als Datenmenge. Sie wirkt über (a) Artefakte und Orte, an denen sie im Spiel hängt, (b) Geschichten, die Spieler nacherzählen, und (c) externe Aufbereitung. Die Rohliste ist für die meisten Spieler Rauschen.
- **Urteil V** für eine Simulation der Weltgeschichte: Sie widerspricht „keine Hintergrundsimulation“, kostet Engine-Zeit und belastet den Narrator-Kontext. **Ü** für das Muster „Geschichte hinterlässt Dinge an Orten“.
- **Avereth-Idee „Geschichtsspur statt Geschichtslauf“ (E/L).** Wenige handgeschriebene historische Ereignisse je Region, jedes mit einem materiellen Rest als Weltanker (Ruine, Grenzstein, Brückenzoll, Eidstele, Grabhügel). Das setzt das Lorebook-Gerüst „PAST CAUSE -> MATERIAL OR INSTITUTIONAL REMNANT -> WHO CARES NOW“ konkret um.

### 2.2 Ultima Ratio Regum
- **Prinzip.** Johnson nennt es „qualitative procedural generation“: das Erzeugen von Kulturen, Normen und Glaubensinhalten. Weil diese unkörperlich sind, erzeugt das Spiel „items of material culture through which these abstract concepts may be recognized by players“. Das biete „an easy and obvious foundation for players overwhelmed by the many cultures depicted in a generated world“ [Q13 P]. Je Zivilisation entsteht eine Referenzdatenbank aus der Umgebung. Namensarchetypen sind innerhalb einer Kultur konsistent und zwischen Kulturen deutlich verschieden. Der Ansatz „is not limited to worlds that are procedurally-generated: entirely static physical in-game worlds would also be substantially enhanced“ [Q13 P].
- **Zahlen:** „tens of thousands“ generierte Individuen; das Projekt war damals fünf Jahre in Entwicklung (DiGRA/FDG 2016) [Q13 P].
- **Urteil Ü (Prinzip), V (Generator).**
- **Avereth-Idee „Kulturmarker“ (L).** Jede Kultur erhält zwei bis drei wiedererkennbare materielle Marker: Bauform, Grabform, Münzbild, Gebetsgegenstand. Der Narrator setzt sie konsequent ein, sodass der Spieler die Herkunft eines Ortes oder Gegenstands ohne Erklärung erkennt. Das ist billiger und wirksamer als Erklärtext.

### 2.3 Azgaar's Fantasy Map Generator
- **Prinzip.** Die Ebenen entstehen nacheinander und lassen sich einzeln neu erzeugen: Kulturen, Staaten, Religionen, Bevölkerung, Provinzen, Routen. Die **Wachstumsrate** „defines how far states and cultures will expand into neutral lands on generation. The lower value you have, the more lands will stay politically neutral.“ Für Siedlungen gilt: „If there is not enough suitable space for the requested number, the Generator will place fewer.“ Empfohlen werden 10.000 Punkte [Q15 P]. Kulturtypen und Expansionswerte stehen in §1.6 [Q14 P].
- **Urteil A.** Wertvoll ist die Einsicht, dass **neutrales Land ein gewollter Zustand** ist: Wildnis zwischen Reichen. Das passt zu Avereths Wildnis und Monsterrevieren. Den Generator selbst: V.
- **Avereth-Idee „Neutralzonen-Kanon“ (L/E).** Zwischen den Reichsgrenzen bleiben bewusst ungeklärte Wildnis- oder Markenräume, in denen die Gilde statt der Krone Ordnung stiftet. Politisch neutral heißt nicht leer: Dort gibt es Monsterpopulationen, Einsiedler und Grenzfesten.

### 2.4 Red Blob Games (Polygonkarten, Flüsse, Biome)
- **Prinzip (Patel 2010).** Ziel waren „interesting game maps that weren't constrained to be realistic“. Die Höhe entspricht der Schwierigkeit und muss monoton steigen. **Höhe = Abstand zur Küste**; dadurch gibt es keine lokalen Minima, und Wasser fließt immer bergab. Flüsse laufen von den Bergen zum Meer, ihr Durchfluss addiert sich, die Breite folgt der Wurzel des Durchflusses. Die Feuchte nimmt mit dem Abstand zum Süßwasser ab. **Biome ergeben sich aus einer Whittaker-artigen Tabelle** aus Höhenzonen (1–4) und Feuchtezonen (1–6). „Noisy edges“ prägen das Bild stark. Leitsätze: „a graph structure to model the things directed by gameplay constraints“, „noise functions to model the variety not constrained by gameplay“ und „It's useful to have a key idea that drives everything else.“ [Q16 P]. mapgen2 „intentionally makes unrealistic terrain that was designed for the needs of our game“ [Q17 P]. mapgen4 simuliert Verdunstung, Wind und Niederschlag für Biome und Flüsse; die Höhe wird „to match the desired look“ gesetzt [Q18 P].
- **Zahlen:** Biomtabelle 4 × 6; Flussbreite ∝ √Durchfluss [Q16 P].
- **Urteil Ü** für den Leitsatz „Graph für Spielregeln, Rauschen für Vielfalt“.
- **Avereth-Idee.** Avereths Schlüsselidee „Stärke folgt Ort“ funktioniert wie Patels monotone Höhe. Die Gefahr ist eine Funktion aus Abstand zu Siedlung oder Straße, Habitat und Anker. Spielrelevante Struktur (Routen, Rangbänder, Anker) gehört in den Graphen, Variation (Wetter, Kleintiere, Kulisse) in den Narrator.

### 2.5 Martin O'Leary („Uncharted Atlas“)
- **Prinzip und Code [Q19 C].**
  - **Städte** werden gierig platziert. Der Score ist √(Wasserdurchfluss), also werden Flüsse bevorzugt. Hinzu kommen eine Abstoßung vom Kartenrand und ein Abzug von 0,02/Abstand je bereits vorhandener Stadt, damit sich Städte verteilen.
  - **Territorien** wachsen per Prioritätswarteschlange (Dijkstra-artig) von den ersten Städten aus. Steigung kostet (quadratisch), eine Flussquerung kostet 100·√Durchfluss, Wasser kostet 100, ein Wechsel zwischen Land und Wasser 1.000. Dadurch **folgen Grenzen Flüssen, Kämmen und Küsten**.
  - Flüsse entstehen oberhalb einer Durchflussschwelle.
  - Standardwerte: **16.384 Punkte, 15 Städte, 5 Territorien**.
  - Namen stammen aus einer zufälligen Namenssprache (§1.7) [Q20 C].
  - Die Originalnotizen (mewo2.com/notes/terrain/ und /naming-language/) sind nicht mehr online (Fehler 404 am 30.11.2026). Belegt ist alles über README und Quellcode. Das README verweist auf den Bot @unchartedatlas.
- **Urteil Ü** als Plausibilitätsregeln, **V** als Generator.
- **Avereth-Idee „Plausibilitätsprüfung neuer Orte“ (offline, E-Content).** Drei Fragen vor jeder Aufnahme: Hat die Stadt Wasser? Folgt die Grenze einem Strom oder Kamm, statt ihn ohne Grund zu queren? Liegen Hauptstädte nicht zu nahe beieinander? Das kostet zur Laufzeit nichts.

### 2.6 Caves of Qud (nur Verweis)
Siehe Forschung G, Beleg 03, K13 (Grinblat und Bucklew, FDG 2017): Ereignis zuerst, Ursache danach; benannte Dinge am historischen Ort. Die Empfehlung dort lautet: wenige feste Legenden als Weltbestand, kein Generator für Weltgeschichte. Dem schließt sich dieser Bericht an.

### 2.7 Was Spieler tatsächlich wahrnehmen und wo Simulation zu Rauschen wird
- **Belege.**
  - **Compton (GDC 2017):** „It's more important to have a smaller number of distinct items than a nonillion items that most players can't tell apart.“ Wahrnehmbare Unterschiede zählen mehr als mathematische Einzigartigkeit. Ein enger Gestaltungsraum ist eine Stärke („I can't make a novel generator, but I can make a trashy urban fantasy romance novel.“). Als Merkprobe dient die Frage, ob ein Spieler über ein Objekt eine Fanfiction schreiben würde [Q21 P].
  - **Rabii und Cook (FDG 2023):** Die Komplexität des komplexesten Outputs ist durch Codelänge plus log(Anzahl der Outputs) beschränkt. Skalierung durch Zufallskombination „without adding any new encoded knowledge“ erzeugt „a large quantity of noisy, perceptually similar, unremarkable content, otherwise known as oatmeal“ [Q22 P].
  - **Dwarf Fortress:** Die Rohgeschichte ist eine Liste; Lesbarkeit schaffen Drittwerkzeuge [Q11 P].
  - **Johnson:** Materielle Kultur trägt die Wiedererkennung [Q13 P].
  - **Patel:** Der Graph trägt die spielrelevante Struktur [Q16 P].
- **Synthese [A].** Spieler nehmen wahr:
  1. Unterschiede, die eine Entscheidung ändern (Route, Gefahr, Preis, Verbündeter).
  2. Benannte Dinge, die wiederkehren.
  3. Sichtbare Ursachen (Ruine → Geschichte; Fluss → Stadt).
  4. **Brüche der Plausibilität** (Stadt ohne Wasser, Reise zu kurz, Name ohne Furt). Fehler fallen oft stärker auf als Korrektheit.

  Rauschen entsteht, wenn (a) eine Variation keine Entscheidung berührt, (b) ein Detail nie an die Oberfläche kommt, (c) erzeugte Details einander widersprechen oder (d) die Menge wächst, ohne dass Wissen hinzukommt.
- **Urteil Ü.** Das bestätigt die Leitplanke „keine Hintergrundsimulation“.
- **Avereth-Idee „Unterscheidbarkeitstest“ (Prozess).** Jeder neue Anker, Monstertyp oder Ort muss in einem Satz sagen, **welche Spielerentscheidung er verändert** und **woran man ihn ohne HUD erkennt**. Wer beides nicht beantworten kann, gehört in die Narrator-Kulisse statt in die Engine-Daten.

---

## 3. Historische Handels- und Siedlungsstrukturen

### 3.1 Reisegeschwindigkeiten und Tagesetappen

| Modus | km/Tag (über mehrere Tage durchhaltbar) | Quelle |
|---|---|---|
| Ochsenkarren | 12 (ORBIS) · 15–16 (Mittelalter) | Q23 P · Q24 P |
| Träger, schwer beladenes Maultier | 20 | Q23 P |
| Fußreisende, Heer auf dem Marsch, mäßig beladene Packtiere, Maultierkarren, Kamelkarawane | **30** | Q23 P |
| Fußreisende im Mittelalter | 30–40 | Q24 P |
| Fußreisende, Frankreich 14. Jh. (Boyer) | ~30 Meilen ≈ 48 km (8–10 h Gehzeit) | Q25 P |
| Privatreise im Wagen mit Rast / beschleunigt | 36 / 50 | Q23 P |
| Reiter, Routine | 56 (ORBIS) · 30–40 Meilen ≈ 48–64 km (Boyer) | Q23 P · Q25 P |
| Reiter: höchstens ~7 h/Tag, „kaum schneller“ als zu Fuß | – | Q24 P |
| Boten in Einzelfällen | 52 und 56 Meilen ≈ 84–90 km; über 40 Meilen nur mit Pferdewechsel durchhaltbar | Q25 P |
| Eilwagen (Staatspost, Kuriere) | 67 | Q23 P |
| Pferdestafette (Obergrenze für Nachrichten) | 250 | Q23 P |
| Flussfracht stromab (zivil) | **65** (Spanne 45–75) | Q23 P |
| Flussfracht stromauf (Treideln) | **15** (Spanne 10–30) | Q23 P |
| Kanal, beide Richtungen (Treideln) | 15 | Q23 P |
| Militärisches Ruderschiff stromab / stromauf | 120 / 50 | Q23 P |
| Schwerer Gepäckkarren 1297, London–Ipswich | 85 Meilen in 18 Tagen ≈ 7,6 km/Tag, 5 Pferde | Q25 P, Umrechnung [A] |
| Spielvergleich D&D 5e langsam / normal / schnell | 18 / 24 / 30 Meilen ≈ 29 / 39 / 48 km bei 8 h | Q26 P |

- **Frachtkosten** (ORBIS nach dem Preisedikt von 301 n. Chr.), in Denaren je kg Weizen und km: Wagen 0,035; Esel oder Kamel 0,028; Fluss stromab 0,0034; Fluss stromauf 0,0068 [Q23 P]. Stromab kostet der Fluss damit **≈ 1/10**, stromauf **≈ 1/5** der Wagenfracht [A]. ORBIS warnt: Die Werte sollen Durchschnitte über Tage und Wochen abbilden; Steigungen und Winter sind schlecht erfasst; zur Geschwindigkeit von Flussbooten gibt es wenig Evidenz [Q23 P]. Planet Wissen: Es gab wenige Brücken, deshalb waren Furten entscheidend, und Herbergen boten die einzige Sicherheit [Q24 P].
- **Kalibrierung für Avereth [A].** „Nachbarstädte 1 bis wenige Tage zu Fuß“ entspricht bei 30–35 km/Tag **≈ 30–100 km**. „Ein Königreich in Wochen“ entspricht bei 2–4 Wochen mit je 6 Reisetagen à 30 km **≈ 360–720 km**; 6 Wochen ergeben ≈ 1.000 km. Ein Reittier bringt über mehrere Tage nur Faktor ~1,5–1,9, ein Wagen ist eher langsamer als ein Fußgänger.
- **Urteil Ü** als Kalibrierband: Es ist zu prüfen, ob die bestehenden Engine-Werte für Reisezeit in diesem Band liegen. Die Flussasymmetrie (A) lohnt sich nur, wenn Flussreise ein buchbarer Modus ist.
- **Avereth-Idee „Modustabelle mit Asymmetrie“ (E) und „Nachrichtenalter“ (F).** Stromab ist der Fluss etwa doppelt so schnell wie der Fußweg, stromauf etwa halb so schnell. Fracht auf dem Fluss ist billig, daher haben Flussstädte günstigere Massengüter; laut Lorebook sind Preise ohnehin kontextabhängig. Das Alter einer Nachricht ergibt sich aus Distanz geteilt durch Kuriergeschwindigkeit (Standard 67 km/Tag, Kronenstafette höchstens 250 km/Tag).

### 3.2 Abstand von Marktorten (englische Marktrechte, Bracton)
- **Prinzip.** Bei Bracton gilt ein neuer Markt als „neighbouring, and a wrongful nuisance“, wenn er „within six leagues and a half and the third part of a half“ liegt. Die Begründung: „every reasonable day's journey consists of twenty miles“. Der Tag teilt sich in drei Teile: morgens der Hinweg, dann Kaufen und Verkaufen, der Rest für die Heimkehr [Q27 P]. Laut Gazetteer galten Mitte des 13. Jh. „six and two-thirds miles“ als Faustregel (nach Britnell); einige Gründungen lagen näher [Q28 P]. Ob Bracton in leagues, Meilen oder Londoner Meilen zu 5.000 Fuß rechnete, ist in der Literatur offen [S13].
- **Zahlen.**
  - **2.393 Orte** in England und Wales hatten vor 1516 einen Markt oder eine Messe. 57 % der Märkte und 54 % der Messen entstanden im 13. Jh. Bis 1200 sind erst 15 % der Märkte belegt, bis 1300 71 %. Drei Viertel der Märkte gehen auf eine königliche Verleihung zurück [Q28 P].
  - **Überleben bis etwa 1600:** 72 % der Marktorte von 1200, aber **nur 39 %** der bis 1300 belegten Orte [Q28 P].
  - Märkte fanden meist wöchentlich statt; große Zentren im 13. Jh. an zwei bis drei Tagen pro Woche [Q28 P].
  - Domesday (1086) verzeichnet 50 Märkte; 1200–1349 kamen ~2.000 neue hinzu; bis 1516 gab es ≥ 2.400. Eine Tagesreise entspricht ≈ 20 Meilen (32 km). Das Marktrecht umfasst Gebühren und den Schutz vor Konkurrenz am selben Tag [Q29 P].
- **[A]** 6⅔ Meilen ≈ 10–11 km ≈ ein Drittel Tagesreise. Avereths Abstand zwischen Nachbarstädten ist damit **3- bis 9-mal** größer als die englische Marktdichte.
- **Urteil A.** Avereth darf dünner besiedelt sein (Wildnis, Monster), aber nicht leer. Das Kernland (Valedorn) ist dichter, die Marken sind dünner.
- **Avereth-Idee „Drittel-Tag-Kulisse + Markttag-Funktion“ (L/F).** Im Kernland liegt entlang einer Straße etwa alle drittel Tagesreise eine Siedlung (Dorf, Weiler, Hof) als Kulisse ohne Engine-Zustand. **Nur Marktflecken werden Anker**, und zwar mit festem Wochenmarkttag als reiner Kalenderfunktion: Bestimmte Angebote gibt es nur dort und nur an diesem Tag. In Marken und Wildnis liegen Lücken von ein bis zwei Tagen; dort helfen Lager und Wegstationen (§3.4). Gründungen scheitern historisch oft; ein verödeter Marktflecken ist plausible Kulisse und ein möglicher Anker.

### 3.3 Christallers Theorie der zentralen Orte
- **Prinzip.** Anzahl, Größe und Abstand von Siedlungen folgen aus der **Reichweite** (größter Weg, den Kunden in Kauf nehmen) und der **Schwelle** (kleinste tragfähige Nachfrage). Die Orte bilden ein hexagonales Gitter:
  - **k=3**, Versorgungsprinzip: 1 + 6·⅓.
  - **k=4**, Verkehrsprinzip: Zwischenorte liegen an den Straßen zwischen höheren Zentren.
  - **k=7**, Verwaltungsprinzip: Einzugsgebiete werden nicht geteilt [Q30 P; Q31 P].

  Kritik: Das Modell ist statisch und passt besser auf Agrarräume; Gelände und Geschichte verzerren es; Christallers Telefonmethode ist überholt. Christaller trat 1940 der NSDAP bei und arbeitete an der Siedlungsplanung in den besetzten polnischen Gebieten [Q31 P].
- **Zahlen.** Sieben Hauptstufen vom Marktort (M, ~1.000 Einwohner) bis zur Landeshauptstadt (L, > 500.000) [Q32 P]. Die deutsche Darstellung nennt zehn Stufen „von ‚hilfszentraler Ort‘ bis ‚Reichshauptort‘“ [Q31 P]. Im k=3-System verdreifacht sich die Fläche je Stufe, **der Abstand wächst also um √3 ≈ 1,73** [A]. Die oft zitierte Reihe 7/12/21/36/62/108/186 km folgt gerundet dieser Regel, ist aber durch keine aufgerufene Quelle bestätigt [U].
- **[A] Avereth-Leiter ab 10 km Marktabstand:** 10 km (ein Drittel Tag) → 17 → **30 (ein Tag)** → 52 → **90 (drei Tage)** → 156 → **270 km (neun Tage)**. Ein Reich mit 400–700 km Durchmesser ist bei ~180 km pro Woche in **2–4 Wochen** durchquert, passend zum Kanon. Die oberen Stufen der Leiter (156–270 km) entsprechen dann den Abständen der Regional- und Provinzzentren innerhalb eines Reiches.
- **Urteil A.** Als Prüfraster, nicht als Generator, denn Avereth ist kein homogener Raum.
- **Avereth-Idee „Gildenzweige nach Zentralität“ (L/E).** Die Gilde folgt der Leiter: kleine Zweige in Landstädten im Tagesabstand (F- und E-Aufträge), Regionalhäuser in Zentren im Abstand von drei Tagen, ein Hauptquartier je Hauptstadt. Höherrangige Arbeit läuft über das Netz statt über den lokalen Anschlag; das deckt sich mit dem Lorebook („Small branches need not support every Rank“). k=4 erklärt, warum Zwischenorte **an den Straßen zwischen Städten** liegen: Dort entstehen Wegstationen und Zollorte.

### 3.4 Karawansereien und ihre Abstände
- **Prinzip und Zahlen.** Der Abstand war „intended to be equivalent to a day's journey“: im Iran **30–40 km in offenem Land, ≤ 10 km im Gebirge**. Karawansereien boten Wasser für Mensch und Tier, Futter und Läden. Städtische Varianten dienten als Lager und Handelsplatz. Gestiftet wurden sie von Herrschern (Seldschuken im 12./13. Jh., Shah Abbas I. 1587–1629) oder als Waqf. Der Grundriss: ein breites Tor, ein offener Innenhof, bei ländlichen Bauten Ecktürme [Q33 P]. Laut einem UNESCO-Auszug sollten Händler nicht nachts ungeschützt unterwegs sein [S12].
- **Urteil Ü.**
- **Avereth-Idee „Wegstationen-Anker“ (E).** Auf Haupt- und Handelsstraßen steht **je Tagesetappe eine Station**, also alle ~30 km, im Gebirge dichter. Träger sind Krone, Tempel (Ilyrion) oder Gilde. Eine Station ist ein fester Ort mit Unterkunft, Wasser, Futter und gegebenenfalls Zoll oder Geleit. Wildnisrouten haben keine Stationen; dort wird unter freiem Himmel gerastet, der PULSE-Rahmen „Wildnis“ bleibt gültig. Stationen sind zugleich natürliche Orte für den Reisehalt aus Kanon .181.

### 3.5 Furten, Brücken und Zusammenflüsse als Siedlungskeime
- **Prinzip und Zahlen.** Viele Ortsnamen gehen auf „ford“ zurück. Furten lagen an Handelswegen, und neben ihnen wuchsen Städte: Oxford, Frankfurt („Furt der Franken“), Utrecht, slawische „Brod“-Orte. Furten waren militärische Schlüsselpunkte, wie Schlachten von 1066, 1690, 1781, 1879 und 2022 zeigen. Sie sind billiger als Brücken, bei Hochwasser aber unpassierbar. Das Vereinigte Königreich hat über 2.000 Furten [Q34 P]. Weitere Standorttypen: Brückenpunkt (London), Zusammenfluss (Pittsburgh, Chongqing), Portage (Chicago), Schiffbarkeitsgrenze (Montreal, Minneapolis) sowie verteidigbare Flussschleifen und Inseln (Paris) [Q35 P]. Wo Furten liegen, war Händlerwissen [Q24 P].
- **Urteil Ü.**
- **Avereth-Idee „Übergangs-Anker mit Kalenderzustand“ (E/F).** Furten, Fähren und Brücken werden Anker. Ob eine Furt passierbar ist, ist eine reine Funktion von Jahreszeit und gebuchtem Wetter; bei Hochwasser folgen Umweg oder Wartezeit. Eine Brücke kostet Maut, eine Fähre Fahrgeld und hat Fahrzeiten. An Übergängen entstehen Konflikte und Hinterhalte natürlicherweise (PULSE „obstacle“ und „trouble“). Die Namen folgen dem Namensversprechen (§1.7).

### 3.6 Grenzmarken und Grenzgesellschaften
- **Prinzip und Zahlen.** Eine Mark ist ein Grenzraum oder eine gemeinsam kontrollierte Pufferzone, „in which different laws might apply“. Der Markgraf „had wide military and administrative powers“. Typisch sind eine kleine erbliche Militärelite, Siedlerprivilegien (karolingische aprisio-Immunitäten) und ein eigenes Markenrecht wie in Irland [Q36 P]. Die **habsburgische Militärgrenze** bestand von **1553 bis 1881**. Siedler erhielten Land, Religionsfreiheit und günstige Steuern gegen Grenzdienst. **1767 war jeder 12. Einwohner Soldat, im übrigen Reich jeder 62.** Ende der 1560er Jahre gab es ~100–120 Festungen, in der zweiten Hälfte des 16. Jh. ~20.000 Mann in den Grenzfestungen. Die Bevölkerung betrug 1.226.408 (1846) und 1.062.072 (1857) [Q37 P].
- **Urteil Ü.** Duskreach („southeastern marches“) und Redmarch (Veyrhold) passen direkt.
- **Avereth-Idee „Markenrecht“ (L/E).** In Marken gelten erkennbar andere Regeln: Waffentragen ist normal, Siedler sind wehrpflichtig, die Gilde hat Sonderrechte (Kopfgelder, Geleit), Dienst befreit von Steuern. Die Monsterdichte ist dort höher, aber es gibt auch mehr Bewaffnete. Wachtürme in Sichtweite zueinander werden Anker. Die Mark ist **nicht pauschal gesetzlos**, wie das Lorebook schon warnt.

### 3.7 Bergbaustädte (Kutná Hora, Goslar)
- **Zahlen.**
  - **Kutná Hora:** Silberabbau ab 1260, erste Erwähnung 1289. 1300 erließ der König das Bergrecht „Ius regale montanorum“, kurz darauf entstand im Welschen Hof die Zentralmünze für den Prager Groschen. Die Stadt wurde die zweitwichtigste Böhmens. In den 1420er Jahren folgten die Hussitenkriege, 1469 die Wiederaufnahme des Abbaus. In den 1530er Jahren kamen Flutung und sinkende Erzgehalte; das Hauptrevier schloss 1543, die Groschenprägung endete 1547, der Abbau 1625, die Münze 1727. UNESCO-Welterbe seit 1995 [Q38 P].
  - **Rammelsberg/Goslar:** Bergbau seit dem späten 7. Jh., über 1.000 Jahre ohne Unterbrechung bis zum 30.06.1988. Gefördert wurden ~30 Mio. t Erz (im Mittel ~14 % Zink, 6 % Blei, 2 % Kupfer, 140 g/t Silber, 1 g/t Gold). Die Kaiserpfalz entstand 1005, der erste Reichstag fand 1009 statt. 1359 kaufte der Stadtrat das Bergregal; in den 1440er Jahren hatte Goslar Einfluss in der Hanse. UNESCO 1992, Erweiterung 2010 um das Oberharzer Wasserregal [Q39 P].
- **Prinzip [A].** Boom, Krise und Nachnutzung. Bergrecht als Privileg zieht Zuwanderer an, die Münze folgt dem Erz, die Politik greift nach dem Regal (zum Verlust von 1552 widerspricht sich die Quelle selbst [Q39 P]), und Wasserwirtschaft wird zur Infrastruktur.
- **Urteil Ü.**
- **Avereth-Idee „Erzrevier mit Lebensphase“ (E/L).** Je Reich eine Bergstadt als Anker mit **fester Phase** (Boom, Blüte oder Erschöpfung). Die Phase wird nicht simuliert, sondern als Kanonzustand gesetzt und nur durch gebuchte Ereignisse geändert. Bergrecht und Regal liefern politische Spannung zwischen Krone, Stadt und Gilde. Alte Stollen sind plausible Zugänge zu Dungeons.

### 3.8 Pilgerorte und -wege
- **Zahlen.** Der Codex Calixtinus entstand um 1140; sein Buch V gilt noch heute als Vorlage für Pilgerführer. Vier französische Wege treffen in Puente la Reina zusammen. Spitäler versorgten die Pilger, teils unter königlichem Schutz; manche Orte sind nach ihnen benannt (Hospital de Órbigo). Über den Órbigo führt eine römische Brücke mit 19 Bögen. Siedler, etwa Gascogner, ließen sich entlang der Route nieder. 2025 zählte das Pilgerbüro 530.772 Pilger. Die Compostela gibt es ab 100 km zu Fuß, meist in 5–7 Tagen; Roncesvalles–Santiago misst ≈ 800 km [Q40 P]. Heutige Pilger gehen damit 14–20 km/Tag [A].
- **Urteil Ü.** Ilyrion hat laut Lorebook „pilgrimage routes“, Tempel und Heiler.
- **Avereth-Idee „Pilgerweg als Infrastrukturkette“ (E/L).** Eine Pilgerroute ist eine Kette aus Spitälern und Herbergen im Tagesabstand, Brücken und Schreinen. Der Verkehr aus Pilgern, Bettlern, Händlern und Dieben bildet den Routenrahmen. Pilgerzeichen sind handelbare Gegenstände. Spitäler werden Heiler-Anker mit Kosten. Saisonale Spitzen ergeben sich aus dem Festkalender als reine Datumsfunktion.

### 3.9 Universitätsstädte (Bologna, Oxford)
- **Zahlen.** Bologna 1088: von Studenten organisiert, die Lehrer bezahlten, Schwerpunkt Recht. Paris: von Magistern geführt, Schwerpunkt Theologie, päpstliche Bulle „Parens scientiarum“ 1231. Oxford 1167, Cambridge 1209. Das Privileg „Authentica Habita“ stammt von 1158. Studenten hatten klerikalen Rechtsstatus und unterstanden nur dem Kirchengericht. Gestreikt wurde durch Auszug: Paris 1229–1231. Lehrer und Schüler zogen gemeinsam weiter (Abaelard) [Q41 P].
- **Urteil Ü** für Caelreth (Kollegien) und Valedorn (Akademien).
- **Avereth-Idee „Kollegstadt mit Sonderrecht“ (L).** Studenten und Magier haben eine eigene Gerichtsbarkeit; daraus entstehen Konflikte mit der Stadtwache („town and gown“). Der **Auszug einer Schule** in eine andere Stadt ist ein gebuchtes Weltereignis, nicht simuliert. Wissen ist Ware; das passt zu den Lehrer-Ankern aus Forschung G.

### 3.10 Hafen- und Hansestädte
- **Zahlen.** Die Hanse wird traditionell mit Lübecks Neugründung um 1159 verbunden. Der Hansetag entstand 1356/1358, den Höhepunkt markiert Stralsund 1370. Zur Blütezeit umfasste sie „nearly 200 settlements across eight modern-day countries“, das Netzwerk zählte ~70–170 Städte. Kontore lagen in Brügge, London (Stalhof, 1598 geschlossen), Bergen (bis 1754) und Nowgorod (1494 geschlossen). Werkzeuge waren Zollprivilegien, Embargos und Boykotte; die Boykotte gegen Norwegen 1284 und Flandern 1358 führten fast zu Hungersnöten. Die Hanse hatte weder ständiges Organ noch Kasse noch Heer. Sie verfiel durch Territorialstaaten, Atlantikhandel und Versandung; der letzte Hansetag war 1669 [Q42 P]. Auch Binnenstädte gehörten dazu, etwa Goslar in den 1440er Jahren [Q39 P].
- **Urteil A.** Im Rahmen liegen Küsten nur am Rand. Die Kernidee eines Städtebunds mit Kontoren und Boykott funktioniert aber **auch im Binnenland auf Flüssen**.
- **Avereth-Idee „Flussbund“ (L/E).** Ein Bund von Fluss- und Bergstädten über Reichsgrenzen hinweg. Kontore in fremden Hauptstädten werden Anker mit eigenem Recht. Ein Boykott ist ein Weltereignis mit Preiswirkung nur in den betroffenen Orten und wird gebucht. Bleibt Solmere im Kanon, ist dort das Gegenstück zur See.

### 3.11 Transhumanz
- **Zahlen.** Mesta (Kastilien): Charta von 1273, aufgelöst 1836. Im 16. Jh. wanderten jährlich **1,7–3,5 Mio. Schafe**, im Mittel ~2,5 Mio.; der Höhepunkt lag bei ~5 Mio. (1790–1795). Die Wege maßen **550–750 km** (León und Altkastilien) bzw. höchstens 250 km (Neukastilien, La Mancha). Die Wanderung nach Süden dauerte höchstens einen Monat, die Herden kamen im Oktober an. Es gab Konflikte mit Bauern, unbefugte Zölle und Umleitungen; die Triftwege standen dauerhaft unter Schutz [Q43 P]. Die cañadas sind standardmäßig **37,5–75 m breit**, königliche bis 800 m; italienische tratturi bis 100 m breit und über 100 km lang. Die Almsaison in den Pyrenäen läuft von Ende Mai oder Juni bis Anfang Oktober. Bei der Transhumanz wandern nur die Herde und wenige Hirten, die Gemeinschaft bleibt sesshaft; das unterscheidet sie vom Nomadismus [Q44 P].
- **Urteil Ü.**
- **Avereth-Idee „Triftkalender“ (F).** Domestizierte Monsterherden wechseln saisonal zwischen Sommer- und Winterweide. Begegnungen auf Triftwegen und Almen hängen **nur vom Kalenderdatum** ab; das ist eine reine Funktion wie der Fahrplan G03 aus Forschung G. Triftwege sind breite, geschützte Korridore und damit natürliche Konfliktzonen zwischen Hirten und Bauern. Ein passender Gildenauftrag: „Trift begleiten“.

### 3.12 Salzstraßen
- **Zahlen.** Die Alte Salzstraße führt von Lüneburg nach Lübeck, über die Elbe bei Artlenburg und weiter über Mölln. Sie war sandig und schlammig, Räuber lauerten. Der Stecknitzkanal wurde 1398 fertig. Im 16. Jh. gingen **~19.000 t Salz pro Jahr** nach Lübeck, jede Fahrt dauerte **~20 Tage**. Das Salz diente zur Konservierung von Hering auf dem Schonenmarkt. 956 gingen die Zolleinnahmen der Saline an ein Kloster. Die Blütezeit lag zwischen dem 12. und 16. Jh. [Q45 P].
- **Urteil Ü.**
- **Avereth-Idee „Lebensnotwendiges Konservierungsgut“ (L/E).** Ein unverzichtbares Gut (Salz oder ein Mana-Salz) mit wenigen Quellen erzeugt eine Fernroute mit Geleit, Zöllen, Räubern und reichen Quellstädten. Das ist ein klassischer Auftragsrahmen, der ohne Simulation auskommt: eine Route, Anker und feste Preise je Ort.

### 3.13 Zoll- und Mautorte
- **Zahlen.**
  - Rhein **1250: 12 Zollstellen zwischen Mainz und Köln**, Mindestabstand **~5 km**. Zwischen 800 und 1800 gab es 79 Zollorte an Rhein und Nebenflüssen. Zollrecht konnte nur der Kaiser verleihen, und jeder neue Kaiser musste es erneuern. Ökonomisch ist das ein Problem des „complementary monopoly“: Gestapelte Zölle treiben den Gesamtpreis [Q46 P].
  - Weitere Instrumente waren **Straßenzwang** und **Geleitrecht**. Zölle wurden an Brücken und Toren erhoben. Pfalzgrafenstein diente ausschließlich als Zollburg; ein Moselzoll ist 1130 in Cochem belegt, Kaiserswerth 1174; der Sundzoll finanzierte Kronborg [Q47 P].
  - **Stapelrecht:** Waren mussten ausgeladen und „often three days“ zum Verkauf angeboten werden [Q48 P].
- **Urteil Ü**, mit Zurückhaltung bei der Anzahl, denn zu viele Zölle frustrieren.
- **Avereth-Idee „Zoll als Anker mit fester Gebühr, Geleit als Auftrag“ (E).** Zollstellen stehen an Brücken, Furten, Pässen und Stadttoren. Die Gebühr wird von der Engine gebucht und hängt von Last und Ware ab, nie vom Spielerlevel. Wer sie umgehen will, nimmt einen anderen, längeren oder gefährlicheren Weg. **Geleit** wird zum Gildenauftrag. Das Stapelrecht kann eine einzelne Flussstadt auszeichnen und ihr einen großen Markt geben. Wenige, bedeutsame Zollstellen sind besser als viele.

---

## 4. Ökologische Modelle und ihre Übertragung auf Monsterpopulationen

### 4.1 Trophische Pyramide und Raubtierdichte
- **Prinzip und Zahlen.**
  - „Typically, about 10% of the energy is transferred from one trophic level to the next.“ Energiepyramiden stehen immer aufrecht; Pyramiden aus Biomasse oder Individuen können kippen [Q49 P].
  - Colinvaux, „Why Big Fierce Animals Are Rare“ (1978) [Q50 P]. Eine Rezension in der Rollenspielzeitschrift *Different Worlds* (Nr. 31, 1983) empfahl das Buch ausdrücklich Spieldesignern, die Welten bauen [Q50 P]. Das Kernargument ist energetisch: Große Räuber brauchen viel Nahrungsenergie [S6].
  - **Carbone und Gittleman (2002):** Ein Kilogramm Fleischfresser braucht **~111 kg Beute**. Untersucht wurden 25 Arten vom Mauswiesel (140 g) bis zum Eisbär (310 kg). Die Regel dient zur Abschätzung tragbarer Bestände, etwa der Tiger nach dem Wildschweinbestand [Q51 P]. Abstract: ~90 kg je 10.000 kg Beute; die Dichte je Einheit Beuteproduktivität skaliert mit M^−0,75 [S5].
  - **Carbone u. a. (2011):** 199 Bestandsschätzungen von 11 Arten. Bei gleichem relativem Beuteverlust sinkt die Dichte der größten Räuber **5- bis 6-mal stärker** als die der kleinsten [Q52 P].
- **Urteil Ü** als Begründung für Rangseltenheit; die Zahlen dienen als Faustregeln.
- **Avereth-Idee „Rangpyramide je Habitat“ (E, statisch) [A].** Je höherem Rang innerhalb eines Habitats sinkt die Dichte auf **~1/5 bis 1/10** der Stufe darunter. Die 10-%-Regel ist dabei eine energetische Plausibilität, kein Naturgesetz für Ränge. Dazu kommt Überlebensauslese: Höhere Ränge sind älter, und weniger Individuen werden alt. Ein Designband könnte für eine Region und dieselbe ökologische Rolle F : E : D ≈ 100 : 10–20 : 1–2 lauten (Designwert, keine Quelle). Wichtige Folge: **Bricht die Beute ein, verschwinden die Hochrangigen zuerst** (Carbone 2011). Das ist erzählbar, ohne simuliert zu werden (§4.2).

### 4.2 Tragfähigkeit
- **Prinzip und Zahlen.** Die Tragfähigkeit K ist die größte dauerhaft tragbare Population. In der logistischen Kurve wächst eine Population unterhalb von K, oberhalb schrumpft sie, und nahe K geht das Wachstum gegen null. K schwankt mit den Ressourcen [Q59 P]. **St.-Matthew-Insel:** 1944 wurden 29 Rentiere ausgesetzt. Im Sommer 1963 waren es ~6.000, nach dem extremen Winter 1963/64 nur noch 42. Die Flechten waren auf ~1 cm abgegrast, auf der Nachbarinsel maßen sie 8–12 cm. Heutige Schätzungen setzen K bei ~1.670 Tieren an; in den 1980ern war der Bestand erloschen [Q58 P].
- **Urteil Ü** als Funktion; die Engine-Umsetzung ist zur Entscheidung vorzulegen.
- **Avereth-Idee „Bestand als reine Funktion“ (F).** Für eine Population mit Anker (etwa „Wolfsrudel im Grauwald“) gilt: Bestand(t) wächst logistisch vom Wert nach der letzten Entnahme in Richtung K, mit Rate r. Die Entnahme ergibt sich aus **bereits gebuchten** Siegen und Fängen im Eventlog; der Jagdcredit nach Populationszugehörigkeit ist schon Kanon. **Nichts tickt.** Berechnet wird beim Lesen, also beim Aufbau des Auftragsbretts und bei der Auflösung des PULSE-Habitats. Überjagung macht Aufträge seltener, Erholung bringt sie zurück. Grenze: **keine Wechselwirkung zwischen Populationen**, denn das wäre Ökosimulation (Linie ENT-22 laut Forschung G). Zu prüfen ist, ob die bestehende Populationsbuchung schon Entnahme oder Erholung kennt; im gelesenen Quellstand wurde das nicht geprüft.

### 4.3 Reviere und Aktionsräume

| Art | Revier- bzw. Aktionsraumgröße | Dichte bzw. Bestand | Quelle |
|---|---|---|---|
| Wolf (Rudel), allgemein | 33 km² (kleinstes Revier, 6 Wölfe, Minnesota) bis 6.272 km² (10 Wölfe, Alaska); Kerngebiet ~35 km² mit etwa halber Aufenthaltszeit; ~9 % des Reviers und ~25 km pro Tag | – | Q54 P |
| Wolf, Yellowstone | 300–500 km², Ø 428; Nordteil 274, Inneres 620 | 83–123 Wölfe im Park seit 2009 | Q53 P |
| Wolf, Deutschland | 103–375 km² je Rudel (BfN-Pilotstudie) | 184 Rudel, 47 Paare, 22 Einzeltiere, 1.339 Wölfe (Wolfsjahr 2022/23) | Q66 P · Q67 P |
| Braunbär | Küste Alaskas (viel Nahrung): ♀ ≤ 24, ♂ ≤ 89 km² · Yellowstone: ♀ ≤ 281, ♂ ≤ 874 · Rumänien: ♂ bis 3.143 · Zentralarktis (wenig Nahrung): ♀ ≤ 2.434, ♂ ≤ 8.171 km² | – | Q55 P |
| Tiger | Sundarbans ♀ 10,6–14,1 km² · Panna ♀ 46–94, ♂ 81–147 · Sikhote-Alin ♀ 248–520, ♂ 847–1.923 km² | 12–17 je 100 km² (Corbett) bis 0,21–0,44 je 100 km² (Nordmyanmar) | Q56 P |

- **Prinzip.** Die Reviergröße folgt vor allem dem **Nahrungsangebot** und dem Geschlecht; Männchen streifen weiter [Q55 P; Q56 P]. Wölfe markieren etwa alle 240 m, ihr Heulen ist über bis zu 130 km² hörbar. 14–65 % der Wolfstode gehen auf andere Wölfe zurück [Q54 P].
- **[A] Übertragung.** Zwischen zwei Avereth-Städten im Tagesabstand (grob 30 × 30 = 900 km²) haben **2–8 Wolfsrudel** Platz, aber nur ein Bruchteil des Reviers eines großen Bären- oder Tigermännchens. Ein Raubtier im Rang D oder C mit über 1.000 km² Revier ist ein **Regionsthema**, dessen Gebiet mehrere Tagesreisen umfasst.
- **Urteil Ü** als Größenordnung.
- **Avereth-Idee „Revierherr-Anker“ (E).** Hochrangige Individuen werden **benannte Weltanker** mit festem, entdeckbarem Revier (eine Menge von Knoten im Distanzgraphen). Spuren wie Markierungen und Risse in den Randzonen dienen als Hinweise (Spur nach WELT-19 aus Forschung G). Eine Begegnung ist nur im Revier möglich, und es gibt keine Skalierung nach Spielerlevel.

### 4.4 Rudel und Herden
- **Zahlen.** Wolfsrudel zählen im Mittel ~8 Tiere in Nordamerika und 5,5 in Europa, höchstens 42. In Yellowstone liegt der Schnitt bei 11,8, das größte Rudel hatte 37 Tiere (Druid Peak, 2001). Unter den Todesursachen erwachsener Wölfe im Park machen Ursachen innerhalb der Art 42 % aus. Junge Wölfe wandern im Schnitt mit 2 Jahren und 1 Monat ab (Spanne 1–4 Jahre), dokumentiert sind Strecken bis 206, 390 und 670 km [Q53 P; Q54 P].
- **Prinzip.** Neue Reviere entstehen durch abwandernde Einzeltiere, nicht durch ganze Rudel.
- **Avereth-Idee „Wanderer“ (E-Tabelle/L).** Außerhalb bekannter Reviere ist die typische Begegnung ein **junges Einzeltier auf Reviersuche**. Das erklärt Einzelwölfe an ungewohnten Orten ohne jede Simulation und bleibt ökologisch glaubwürdig.

### 4.5 Wanderungen
- **Zahlen.** In der Serengeti wandern **1,7 Mio. Gnus, 260.000 Zebras und ~470.000 Gazellen**. Im Februar kommen binnen 2–3 Wochen ~500.000 Kälber zur Welt, pro Zug sterben ~250.000 Gnus, der Weg misst ~800 km. Im ganzen Ökosystem leben über 3.000 Löwen, ~1.000 Leoparden und 7.700–8.700 Tüpfelhyänen [Q57 P]. Das Verhältnis von Großräubern zu Pflanzenfressern liegt damit nach Individuen bei **~1:200** [A].
- **Avereth-Idee „Zugzeit“ (F).** Wanderpopulationen sind Kalenderfunktionen mit festen Korridoren und Querungsstellen. Die Zugzeit bietet Gelegenheit (Jagd, Fellhandel) und Gefahr, weil Räuber folgen und Kadaver Aasfresser anziehen (§4.9). Es gibt keine Simulation, nur eine Datumsfunktion.

### 4.6 Schlüsselarten
- **Zahlen.** Paine (1969) entfernte den Seestern Pisaster: Aus **15 Arten wurden in drei Jahren 8**, nach zehn Jahren dominierten Muscheln [Q60 P]. Seeotter sanken auf unter 1.000 Tiere, Seeigel vermehrten sich, der Kelp verschwand; ~400 in Südost-Alaska ausgesetzte Otter wuchsen auf ~25.000 an, und der Kelp erholte sich [Q60 P]. Biber gelten als Ökosystem-Ingenieure. Der Begriff ist überdehnt: Shukla fand 230 „keystone species“ in ~157 Studien [Q60 P]. Die **Yellowstone-Kaskade** (Wolf → Wapiti → Weide und Espe) ist **umstritten**. Der NPS schrieb 2019: „Surely, we've made progress, but we're not there yet.“ [Q61 P]. Eine Studie der Colorado State University von 2024 hält eine starke Kaskade für unbelegt [S10].
- **Urteil A.** Als Erzählmotiv brauchbar, nicht als Mechanik, denn Kaskaden wären Ökosimulation. Vorsicht vor dem verbreiteten Mythos „Wölfe verändern Flüsse“.
- **Avereth-Idee „Schlüsselart-Lore“ (L).** Je Region eine benannte Schlüsselart mit beschriebener Rolle (Dammbauer, Aasvertilger, Samenverbreiter). Ihr Verlust wäre ein **handgeschriebenes, gebuchtes Weltereignis** mit festgelegten Folgen, nicht emergent.

### 4.7 Randeffekte
- **Prinzip und Zahlen.** Randeffekte sind „changes in population or community structures that occur at the boundary of two or more habitats“. An Rändern herrschen andere Bedingungen (Wind, Licht, Temperatur), oft mit höherer Vielfalt, aber auch mit mehr Nestraub und Brutparasitismus. Im Amazonas reicht der Mikroklimaeffekt bis 100 m in den Wald. Hirsche und Wapiti profitieren von Rändern [Q62 P].
- **Urteil Ü.**
- **Avereth-Idee „Randzonen“ (E).** Das Habitat kennt eine Zone „Rand“ (Feldrand, Waldsaum, Ufer) mit der höchsten Dichte niedrigrangiger Fauna, also Wild und Weideschädlingen. Das „Innere“ (tiefer Wald, Gebirge) ist seltener besucht, aber höherrangig besetzt. Das deckt sich mit dem Kanon, dass die meisten Tiere nahe Siedlungen niedrigrangig sind.

### 4.8 Inselbiogeografie
- **Prinzip und Zahlen.** Die Artenzahl ergibt sich aus dem Gleichgewicht von Einwanderung und Aussterben. Größere Flächen senken das Zufallsaussterben, isolierte Inseln bekommen weniger Einwanderer; es gilt S = c·A^z. Schutzgebiete wirken wie Inseln; daraus entstand die SLOSS-Debatte. „Habitat diversity was as or more important than size“. Korridore verbinden Lebensräume, verbreiten aber auch Krankheiten [Q63 P]. Faustregel nach Darlington: zehnfache Fläche, doppelte Artenzahl (z ≈ 0,3). Empirische z-Werte liegen je Taxon bei ~0,17–0,27 [S7].
- **Urteil Ü.**
- **Avereth-Idee „Insel-Habitate“ (L/E).** Abgeschiedene Täler, Hochplateaus und Waldinseln in Agrarland haben **wenige Arten, aber Eigenformen**. Das entspricht der Populationsbesonderheit aus Forschung G (§6.4 dort) und schafft Entdeckungswert ohne neuen Content. Dungeons können als „Inseln“ mit eigener, abgeschlossener Fauna gelten.

### 4.9 Aasfresser und Zersetzer
- **Zahlen (Geierkrise in Indien).** Die Bestände brachen um über 99,5 % ein: Bengalgeier 1993–2002 um 99,7 %, Indien- und Dünnschnabelgeier um 97,4 %. Aus ~40 Mio. Tieren in den frühen 1980ern wurden 19.000 im Jahr 2017. Ursache war Diclofenac in Rinderkadavern. Modellrechnungen zeigen: Schon 1 % belasteter Kadaver hätte jährlich 60–90 % Rückgang bewirkt; gefunden wurden ~10 %. **Folgen:** +5 Mio. verwilderte Hunde, über 38 Mio. zusätzliche Bisse, über 47.000 zusätzliche Tollwuttote, 34 Mrd. US-$ Schaden; die menschliche Sterblichkeit lag 2000–2005 um über 4 % höher; die Himmelsbestattung der Parsen wurde beeinträchtigt [Q64 P].
- **Urteil Ü** für das Prinzip „Aasfresser sind Hygiene-Infrastruktur“.
- **Avereth-Idee (L/E).** Aasfressende Monster sind nützlich und oft geschützt; der Abschuss ist verboten oder sozial geächtet. Die Gilde nimmt Ausrottungsaufträge gegen sie nicht oder nur mit Warnung an. Kadaver nach einem Kampf ziehen Aasfresser an; erzählt wird das immer, als Begegnung erscheint es nur im offenen PULSE-Fenster.

### 4.10 Krankheit
- **Zahlen.** Die Rinderpest-Epizootie der 1890er Jahre tötete **80–90 % der Rinder in Ost- und Südafrika**. Bis zu einem Drittel der Bevölkerung Äthiopiens und etwa zwei Drittel der Massai in Tansania starben am Hunger. In die entvölkerten Gebiete drang Dornbusch vor und damit die Tsetsefliege. Die Krankheit gilt seit 2011 als ausgerottet [Q65 P]. 2005 tötete die Staupe **zwei Drittel der Wolfswelpen** in Yellowstone [Q53 P]. Tollwut: Bisse tollwütiger Wölfe sind 15-mal gefährlicher als die tollwütiger Hunde. Von 1952 bis 2002 gab es acht tödliche Angriffe tollwütiger Wölfe in Europa und Russland und über 200 in Südasien [Q54 P].
- **Prinzip.** Übertragung hängt von der Dichte ab; Krankheiten verbinden Wild, Vieh und Menschen.
- **Urteil A.** Als seltenes, gebuchtes Weltereignis, nicht als Simulation.
- **Avereth-Idee „Seuchenjahr“ (E/F).** Eine Seuche ist ein Ereignis mit Datum, Region und betroffenen Linien. Sie **senkt K** bestimmter Populationen (Funktion aus §4.2), verteuert Vieh und erzeugt Gerüchte über Wiedergänger (§5, Drawsko). All das lässt sich aus **einem** Logeintrag ableiten.

### 4.11 Konflikte zwischen Mensch und Wildtier, Herdenschutz
- **Zahlen und Prinzip.**
  - **Deutschland:** **4.366** durch Wölfe geschädigte Nutztiere in einem Statistikjahr (+22,7 %), davon **3.778 Schafe (~86,5 %)** und 260 Rinder (6 %). Das Wolfsjahr 2022/23 zählte 184 Rudel, 47 Paare, 22 Einzeltiere und 1.339 Wölfe [Q67 P]. Auf welches Jahr sich die Schadensstatistik bezieht, sagt der Artikel nicht eindeutig; vermutlich 2022.
  - **BMUKN:** „Die Übergriffe finden jedoch vor allem dort statt, wo kein oder ungenügender Herdenschutz installiert wurde.“ Die Schäden hängen von der Qualität des Schutzes ab, nicht von der Größe des Wolfsbestands. Empfohlen werden Elektrozäune über 120 cm mit über 4.000 V und fünf Litzen, die unterste bei 20 cm, sowie **mindestens zwei Herdenschutzhunde** je Herde. Ausgleich gibt es bis zu 100 %, **gekoppelt an Prävention** [Q66 P].
  - **Wikipedia (Wolf):** Wölfe greifen Vieh vor allem an, wenn Wildbeute knapp ist, und das meist im Sommer auf entlegenen, unbewachten Weiden. Bei Schafen und Rentieren kommt es zu Mehrfachtötungen („surplus killing“). Hirtenhunde waren in Eurasien historisch wirksam [Q54 P].
  - Studien zu Herdenschutzhunden berichten 11–100 % weniger Verluste, im Mittel ~70 %, teils auf Basis von Befragungen [S9].
- **Urteil Ü.**
- **Avereth-Idee „Schutz statt Jagd + Hütemonster“ (E/L).** Eine Vertragsfamilie der Gilde mit Aufgaben wie Weide bewachen (gekämpft wird nur bei einem echten Angriff), Zaun oder Schutzzauber errichten, **domestizierte Herdenschutz-Monster** vermitteln (eine F-Rang-Linie, §4.12) und Triften begleiten. Die Belohnung bemisst sich an verhinderten Verlusten. Ausrottungsaufträge gibt es nur mit belegter Ursache, etwa knapper Wildbeute oder einem verletzten Revierherrn. Die Krone zahlt Ausgleich nur, wenn geschützt wurde, und daraus entstehen ganz natürlich NPC-Konflikte.

### 4.12 Domestikation
- **Zahlen und Prinzip.**
  - **Diamond** nennt sechs Hürden: Nahrung (leicht zu füttern), Wachstumsrate, Zucht in Gefangenschaft, Gemüt, **Panikneigung** (Fluchttiere sind schlechte Kandidaten) und **Sozialstruktur** (eine Hierarchie, die einen Menschen als Führer akzeptiert) [Q68 P]. Von 148 großen wilden Pflanzenfressern wurden nur 14 domestiziert [S8].
  - **Silberfuchs (Beljajew/Trut):** Ausgewählt wurde **allein nach Zahmheit**. Die „Elite“-Klasse machte in der **20. Generation 35 %** aus, in der **30. Generation 70–80 %**. Schlappohren und Scheckung traten ab der 10. Generation auf (1969), die Paarungszeit verschob sich nach vorn [Q69 P].
- **Urteil Ü.**
- **Avereth-Idee „Domestikationsprüfung für Monsterarten“ (L/E).** Domestizierte Linien (Zug-, Reit-, Milch- und Wachmonster) haben nur Arten, die die sechs Hürden erfüllen. Bei Raubtieren ist das selten; Ausnahme sind hierarchische Rudelarten wie der Hund. **Ein Individuum zu zähmen ist nicht dasselbe wie eine Linie zu domestizieren**, denn dafür braucht es Generationen. Der Spieler kann zähmen (per Engine-Prüfung), aber keine Rasse in Wochen züchten. Zuchthöfe sind Anker mit Geschichte. Evolvierte Reittiere im Rang E sind selten und teuer (Rangpyramide).

### 4.13 Zusammenführung: Monsterpopulationen und Rangseltenheit ohne Ökosimulation [A]

| Baustein | Ebene | Grundlage | Leitplanken |
|---|---|---|---|
| Rangband und Dichteabfall je Rang (~1/5–1/10) je Habitat | E (statisch) | §4.1 | keine Skalierung nach Spielerlevel; Stärke folgt Ort |
| Randzone vs. Inneres | E | §4.7 | deckt „niedrigrangig nahe Siedlungen“ |
| Revierherr-Anker mit festem Revier | E | §4.3 | entdeckt, nicht gewürfelt; stabile Identität |
| Wanderer (junge Einzeltiere) | E-Tabelle | §4.4 | keine Bewegungssimulation |
| Trift- und Zugkalender | F (Datum) | §3.11, §4.5 | reine Funktion |
| Entnahme und logistische Erholung | F (Eventlog + Zeit) | §4.2 | keine Wechselwirkungen, kein Tick; zur Entscheidung (ENT-22) |
| Seuchenjahr senkt K | E-Ereignis → F | §4.10 | ein Logeintrag, Folgen abgeleitet |
| Domestizierte Linien | L/E | §4.12 | Zähmen ≠ Züchten |

---

## 5. Untote und Geister in der Folklore (knapp und allgemein)

- **5.1 Rückkehr als Folge einer unerfüllten Ursache.**
  - Mittelalterliche englische Wiedergänger: William of Newburgh (1136–1198) erzählte solche Geschichten als „warning to posterity“; dazu kommen Walter Map und Burton (um 1090). Ursachen sind ein **böses Leben** und ein **plötzlicher oder gewaltsamer Tod**. Gegenmittel waren Exhumierung, Enthauptung, Entfernen des Herzens, Verbrennen oder ein Absolutionsbrief auf der Brust [Q70 P].
  - Vampire waren der Volksmeinung nach böse Menschen, Selbstmörder oder Hexen. Gefährlich war auch, wenn **ein Tier über die Leiche sprang**; das kennt der slawische wie der chinesische Volksglaube [Q71 P].
  - Draugr wurden die Gemeinen, Gierigen und Bösen [Q72 P].
  - Yūrei entstehen nach plötzlichem oder gewaltsamem Tod (Mord, Suizid), **wenn Bestattungsriten fehlen** oder starke Gefühle bleiben (Rache, Liebe, Eifersucht, Trauer). Sie ruhen erst, wenn die Riten nachgeholt oder der Konflikt gelöst ist [Q73 P].
  - Hungrige Geister entstehen aus **vernachlässigten Ahnen** und Gier; im 7. Monat werden sie beim Geisterfest gespeist [Q74 P].
- **5.2 Ortsbindung.** Der haugbúi bleibt an seinem Grabhügel und greift nur Eindringlinge an; der draugr dagegen wandert [Q72 P]. Der jibakurei ist an einen Ort gebunden, etwa an Okikus Brunnen in Himeji [Q73 P].
- **5.3 Regionale Vielfalt.** Strigoi, upir/upiór, draugr, haugbúi, aptrgangr, yūrei, onryō, ubume, funayūrei, egui, soucouyant (Karibik), Corpo Seco (Brasilien) [Q70 P; Q71 P; Q73 P; Q74 P].
- **5.4 Bestattungsbräuche als Abwehr.**
  - Bestattung in Bauchlage oder kopfüber, Sicheln und Sensen am Grab, Mohn, Hirse oder Sand zum nächtlichen Zählen, durchtrennte Kniesehnen, Pfählen (mit Esche oder Weißdorn), Enthauptung [Q71 P].
  - Island: eine offene Schere auf der Brust, Halme in der Kleidung, zusammengebundene große Zehen, Nadeln in den Fußsohlen, den Sarg in drei Richtungen drehen, eine **Leichentür**, die danach zugemauert wird [Q72 P].
  - In Gräbern fanden sich Steine auf den Beinen und im Kiefer [Q70 P].
  - **Drawsko** (Polen, 17./18. Jh.): Von 2008 bis 2012 wurden ~285 Skelette geborgen, darunter **6 abweichende Bestattungen** (5 mit einer Sichel über Hals oder Bauch, 2 mit Steinen unter dem Kinn). **Alle beprobten Toten waren Einheimische.** Als mögliche Erklärung nennen die Autoren Cholera-Epidemien; die zuerst Verstorbenen galten eher als künftige Wiedergänger. Die Autoren formulieren das ausdrücklich vorsichtig [Q75 P].
- **5.5 Natürliche Erklärung.** Barber deutet den Vampirglauben als Versuch, den Verwesungsprozess zu erklären: Gase drücken Blut aus Mund und Nase, Haut und Zahnfleisch schrumpfen, die Leiche wirkt „gesund“ [Q71 P].
- **Urteil Ü** für die Prinzipien, **A** für die Mechanik.
- **Avereth-Übertragungsideen.**
  1. **Pflichtfelder „Ursache – Bindung – Lösung“ für jeden Untoten-Anker (E).** Die Ursache ist etwa ein fehlender Ritus, ein Mord, ein Eidbruch, Gier oder eine Seuche. Gebunden ist der Untote an einen Ort, einen Gegenstand, eine Person, oder er ist frei. Die Lösung ist ein Ritus, Gerechtigkeit, eine Rückgabe oder die Vernichtung. **Eine Lösung ohne Kampf ist möglich und wird von der Engine geprüft.**
  2. **Keine Untoten in gewöhnlichen Fauna- und Populationstabellen.** Ortsgebundene Untote gibt es nur an ihrem Anker; wandernde nur nach einer gebuchten Ursache wie Schlachtfeld, Seuchenjahr (§4.10) oder Massengrab. Damit gilt: entdeckt, nicht gewürfelt.
  3. **Bestattungsbräuche je Reich als Abwehrkultur (L).** In Ilyrion (Seelenriten, Heiler) sind Untote ein Zeichen von Versagen oder Skandal. In Veyrhold liegen Soldatengräber an den Grenzfesten. Die Bräuche der Monsterreiche bleiben vorerst offen. Das ergibt Kulturmarker im Sinne von §2.2.
  4. **Volksglaube ist nicht Wahrheit.** Nicht jede Angst vor Wiedergängern ist berechtigt (Barber, Drawsko). Ein Auftrag „Unruhe auf dem Friedhof“ kann eine natürliche Ursache haben: Grabräuber, Aasfresser, Seuche. **Ob ein Untoter existiert, entscheidet die Engine über den Anker**; der Narrator erzählt die Angst.
  5. **Grabschatz als Ursache.** Ein Grabbeigabendieb weckt den Toten; die Rückgabe ist die Lösung. Das ist eine moralische Wahl ohne Kampf und passt zum haugbúi.

---

## 6. Übertragungsideen nach Priorität

| Nr. | Idee | Ebene | Beleg | Aufwand | Leitplanken |
|---|---|---|---|---|---|
| 1 | Reisezeit gegen das Modusband prüfen (Fuß 30, Reiter 45–56, Wagen 12–30, Fluss 65 stromab / 15 stromauf km/Tag) | E | §3.1 | klein | nur Kalibrierung |
| 2 | Namensversprechen und Namensbaukasten je Reich | L (+ Content-Prüfung) | §1.7 | klein | keine Engine-Logik |
| 3 | Wegstationen, Furten, Fähren, Brücken, Zölle als Anker mit fester Gebühr; Geleit als Auftrag | E | §3.4, §3.5, §3.13 | mittel | entdeckt, stabil; keine Skalierung |
| 4 | Drittel-Tag-Kulisse; Markttag als Kalenderfunktion | L/F | §3.2 | klein | reine Funktion |
| 5 | Rangpyramide je Habitat, Randzone und Revierherr-Anker | E | §4.1, §4.3, §4.7 | mittel | „Stärke folgt Ort“ |
| 6 | Bestand als reine Funktion (Entnahme aus dem Eventlog, logistische Erholung) | F | §4.2 | mittel | Entscheidung gegen ENT-22 nötig |
| 7 | Trift- und Zugkalender | F | §3.11, §4.5 | klein–mittel | reine Datumsfunktion |
| 8 | Vertragsfamilie „Schutz statt Jagd“ und Hütemonster | E/L | §4.11, §4.12 | mittel | Engine bucht Ergebnis und Lohn |
| 9 | Untote nach Ursache – Bindung – Lösung; keine Untoten in Zufallstabellen | E/L | §5 | mittel | entdeckt, nicht gewürfelt |
| 10 | Referenzschatz, Drei-Achsen-Regel und Kulturmarker je Reich | L | §1.5, §1.6, §2.2 | klein | Narrator |
| 11 | Unterscheidbarkeitstest und Plausibilitätsprüfung für neuen Content | Prozess/Werkzeug | §2.5, §2.7 | klein | offline |
| 12 | Fernblick-Regel und Distanztreue | L/E | §1.2, §1.8 | klein | verhindert „hollow places“ |
| 13 | Nachrichtenalter aus der Distanz | F | §1.3, §3.1 | klein | reine Funktion |
| 14 | Siedlungsleiter nach √3 und Gildenzweige nach Zentralität | L | §3.3 | klein | Prüfraster |
| 15 | Geschichtsspur statt Geschichtslauf (historische Reste als Anker) | E/L | §2.1 | mittel | kein Generator |

**Bewusst vermeiden (V):** Simulation von Weltgeschichte oder Wanderbewegungen (Dwarf-Fortress-Stil), Ökokaskaden als Mechanik, eine laufende Räuber-Beute-Dynamik zwischen Arten, Untote als gewöhnliche Fauna, Generatoren zur Laufzeit für Kultur, Namen oder Karten. Die Prinzipien dieser Systeme lassen sich als statische Daten oder reine Funktionen nutzen.

---

## 7. Unbestätigt, offen, nicht erreichbar

- **Unbestätigt ([S] oder [U]):**
  - Die Christaller-Reihe 7/12/21/36/62/108/186 km [U].
  - Der Abstract-Wortlaut von Carbone und Gittleman (90 kg je 10.000 kg, M^−0,75) [S5]; das Verhältnis 1:111 ist über Q51 [P] belegt.
  - Der Wortlaut von Tolkiens Brief 247 [S2].
  - Darlingtons Regel und die z-Werte [S7].
  - Diamonds 148/14 [S8].
  - Die Wirksamkeit von Herdenschutzhunden (11–100 %, im Mittel 70 %) [S9].
  - Die CSU-Studie von 2024 [S10].
  - Reisegeschwindigkeiten mittelalterlicher Königshöfe von 20–35 km/Tag (Heidelberger Zeitschrift hinter Bot-Schutz, nicht geöffnet) [S11].
  - Die UNESCO-Aussage zu Karawansereien [S12].
  - Die Einheitenfrage bei Bracton [S13].
- **Offen:**
  - Das Bezugsjahr der deutschen Wolfsschadenszahl (vermutlich 2022).
  - Ob Bracton in leagues oder Meilen rechnete.
  - Christaller: sieben Hauptstufen [Q32] gegenüber zehn Stufen [Q31].
  - Rahmenfrage „drei menschliche Reiche“ gegenüber Lorebook v0.12 mit sechs Reichen und der Küstenmacht Solmere.
- **Nicht erreichbar, daher nicht als Quelle geführt:**
  - mewo2.com/notes/terrain/ und /naming-language/ (404; Inhalte über Quellcode belegt).
  - TV Tropes (403), UNESCO-Welterbeseiten (403), Tolkien Gateway (403), Ontario OMAFRA (403), Live Science (403).
  - Dwarf Fortress Wiki und deepwiki (429), NPR (503).
  - PubMed (Cookie-Sperre); web.archive.org (für die Werkzeuge gesperrt).
  - journals.ub.uni-heidelberg.de (Anubis-Bot-Schutz, bewusst nicht umgangen).
- **Arbeitskopien** (ORBIS-PDF und -Text, Johnson-PDF und -Text, O'Leary-Code) lagen nur lokal in der Arbeitsumgebung und sind nicht eingecheckt. Sie sind über die URLs in §8 frei abrufbar.

---

## 8. Quellen (alle abgerufen am 30.11.2026)

### 8.1 Aufgerufen und gelesen ([P]) oder Code gelesen ([C])

**Worldbuilding-Methoden**
- Q1 [P] Wikipedia: Worldbuilding – https://en.wikipedia.org/wiki/Worldbuilding
- Q2 [P] Brandon Sanderson FAQ: What Are Sanderson's Laws Of Magic? – https://faq.brandonsanderson.com/knowledge-base/what-are-sandersons-laws-of-magic/
- Q3 [P] Brandon Sanderson: Sanderson's Second Law – https://brandonsanderson.com/sandersons-second-law/
- Q4 [P] Writing Excuses 14.03: World of Hats – https://writingexcuses.com/14-03-world-of-hats/
- Q5 [P] Mark Rosenfelder: The Language Construction Kit (Langfassung) – https://zompist.com/kitlong.html
- Q6 [P] Wikipedia: Tolkien's maps (Brief 144, 1954) – https://en.wikipedia.org/wiki/Tolkien%27s_maps
- Q7 [P] Wikipedia: Iceberg theory (Hemingway, Death in the Afternoon, 1932) – https://en.wikipedia.org/wiki/Iceberg_theory
- Q8 [P] Wikipedia: Cultural materialism (anthropology) – https://en.wikipedia.org/wiki/Cultural_materialism_(anthropology)
- Q9 [P] Patricia C. Wrede: Fantasy Worldbuilding Questions – Commerce, Trade, and Public Life – https://pcwrede.com/pcw-wp/fantasy-worldbuilding-questions-commerce-trade-and-public-life/
- Q10 [P] zompist.com: The Language Construction Kit (Übersicht) – https://zompist.com/kit.html

**Prozedurale Weltsimulation**
- Q11 [P] Wikipedia: Dwarf Fortress – https://en.wikipedia.org/wiki/Dwarf_Fortress
- Q12 [P] Game Developer: Feature „The Making Of Dwarf Fortress“ (27.02.2008) – https://www.gamedeveloper.com/pc/feature-the-making-of-i-dwarf-fortress-i-
- Q13 [P] Mark R. Johnson (2016): Procedural Generation of Linguistics, Dialects, Naming Conventions and Spoken Sentences. DiGRA/FDG 2016 – https://pcgworkshop.com/archive/johnson2016procedural.pdf
- Q14 [P] Azgaar Fantasy Map Generator Wiki: Culture types – https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Culture-types
- Q15 [P] Azgaar Fantasy Map Generator Wiki: Quick Start Tutorial – https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Quick-Start-Tutorial
- Q16 [P] Amit Patel (2010): Polygonal Map Generation for Games – http://theory.stanford.edu/~amitp/game-programming/polygon-map-generation/
- Q17 [P] Red Blob Games: mapgen2 – https://www.redblobgames.com/maps/mapgen2/
- Q18 [P] Red Blob Games: mapgen4 – https://www.redblobgames.com/maps/mapgen4/
- Q19 [C] Martin O'Leary: terrain (README und terrain.js) – https://github.com/mewo2/terrain · https://raw.githubusercontent.com/mewo2/terrain/master/terrain.js
- Q20 [C] Martin O'Leary: naming-language (README und language.js) – https://github.com/mewo2/naming-language · https://raw.githubusercontent.com/mewo2/naming-language/master/language.js
- Q21 [P] Katherine Cross, Game Developer (27.02.2017): Bericht über Kate Comptons GDC-Vortrag „Practical Procedural Generation for Everyone“ – https://gamedeveloper.com/design/practical-procedural-generation-for-everyone-
- Q22 [P] Younès Rabii, Michael Cook (2023): Why Oatmeal is Cheap: Kolmogorov Complexity and Procedural Generation. FDG 2023 – https://ar5iv.labs.arxiv.org/html/2305.02131

**Historische Handels- und Siedlungsstrukturen**
- Q23 [P] Walter Scheidel, Elijah Meeks, Jonathan Weiland (2012): ORBIS – The Stanford Geospatial Network Model of the Roman World, Version 1.0 (Kopie von orbis.stanford.edu/ORBISversion1.pdf) – https://www.ancientportsantiques.com/wp-content/uploads/Documents/ETUDESarchivees/MedNavigationRoutes/ORBIS-Scheidel2012.pdf
- Q24 [P] Planet Wissen: Geschichte des Reisens – https://www.planet-wissen.de/gesellschaft/tourismus/geschichte_des_reisens/index.html
- Q25 [P] Cait Stevenson: The Struggles of Travel in the Middle Ages, Medievalists.net (16.01.2025; aufgerufen über die angegebene URL, die diesen Beitrag lieferte; enthält die Zahlen von M. N. Boyer) – https://www.medievalists.net/2019/08/travel-middle-ages-road/
- Q26 [P] 5th Edition SRD: Movement, Travel Pace – https://5thsrd.org/adventuring/movement/
- Q27 [P] Bracton, De Legibus (Thorne-Ausgabe), Bd. 3, S. 198, Harvard Law School Library / Ames Foundation – https://amesfoundation.law.harvard.edu/Bracton/Unframed/English/v3/198.htm
- Q28 [P] Gazetteer of Markets and Fairs in England and Wales to 1516: Introduction – https://archives.history.ac.uk/gazetteer/fullintro.html
- Q29 [P] Wikipedia: Market town – https://en.wikipedia.org/wiki/Market_town
- Q30 [P] Wikipedia: Central place theory – https://en.wikipedia.org/wiki/Central_place_theory
- Q31 [P] Wikipedia (de): Theorie der zentralen Orte – https://de.wikipedia.org/wiki/Theorie_der_zentralen_Orte
- Q32 [P] J.-P. Rodrigue, The Geography of Transport Systems: Central Places Theory and Urban System – https://transportgeography.org/contents/chapter2/transport-and-spatial-organization/central-places-theory-urban-system/
- Q33 [P] Wikipedia: Caravanserai – https://en.wikipedia.org/wiki/Caravanserai
- Q34 [P] Wikipedia: Ford (crossing) – https://en.wikipedia.org/wiki/Ford_(crossing)
- Q35 [P] The Geography of Transport Systems: Historical Urban Location Factors – https://transportgeography.org/?page_id=1054
- Q36 [P] Wikipedia: March (territory) – https://en.wikipedia.org/wiki/March_(territory)
- Q37 [P] Wikipedia: Military Frontier – https://en.wikipedia.org/wiki/Military_Frontier
- Q38 [P] Wikipedia: Kutná Hora – https://en.wikipedia.org/wiki/Kutn%C3%A1_Hora
- Q39 [P] Wikipedia: Rammelsberg – https://en.wikipedia.org/wiki/Rammelsberg
- Q40 [P] Wikipedia: Camino de Santiago – https://en.wikipedia.org/wiki/Camino_de_Santiago
- Q41 [P] Wikipedia: Medieval university – https://en.wikipedia.org/wiki/Medieval_university
- Q42 [P] Wikipedia: Hanseatic League – https://en.wikipedia.org/wiki/Hanseatic_League
- Q43 [P] Wikipedia: Mesta – https://en.wikipedia.org/wiki/Mesta
- Q44 [P] Wikipedia: Transhumance – https://en.wikipedia.org/wiki/Transhumance
- Q45 [P] Wikipedia: Old Salt Route – https://en.wikipedia.org/wiki/Old_Salt_Route
- Q46 [P] Roy Gardner, Noel Gaston, Robert T. Masson: Tolling the Rhine in 1254: Complementary Monopoly Revisited (Medievalists.net, 12/2012) – https://www.medievalists.net/2012/12/tolling-the-rhine-in-1254-complementary-monopoly-revisited/
- Q47 [P] Wikipedia: Road toll (historical) – https://en.wikipedia.org/wiki/Road_toll_(historical)
- Q48 [P] Wikipedia: Staple right – https://en.wikipedia.org/wiki/Staple_right

**Ökologie**
- Q49 [P] Wikipedia: Ecological pyramid – https://en.wikipedia.org/wiki/Ecological_pyramid
- Q50 [P] Wikipedia: Why Big Fierce Animals Are Rare – https://en.wikipedia.org/wiki/Why_Big_Fierce_Animals_Are_Rare
- Q51 [P] Innovations Report: „The rule of the game“ (25.03.2002), zu Carbone und Gittleman, Science 2002 – https://innovations-report.com/life-sciences/report-8728
- Q52 [P] Chris Carbone, Nathalie Pettorelli, Philip A. Stephens (2011): The bigger they come, the harder they fall: body size and prey abundance influence predator–prey ratios. Biology Letters – https://pmc.ncbi.nlm.nih.gov/articles/PMC3061189
- Q53 [P] National Park Service, Yellowstone: Wolf Ecology – https://www.nps.gov/yell/learn/nature/wolf.htm
- Q54 [P] Wikipedia: Wolf – https://en.wikipedia.org/wiki/Wolf
- Q55 [P] Wikipedia: Brown bear – https://en.wikipedia.org/wiki/Brown_bear
- Q56 [P] Wikipedia: Tiger – https://en.wikipedia.org/wiki/Tiger
- Q57 [P] Wikipedia: Serengeti – https://en.wikipedia.org/wiki/Serengeti
- Q58 [P] Wikipedia: St. Matthew Island – https://en.wikipedia.org/wiki/St._Matthew_Island
- Q59 [P] Wikipedia: Carrying capacity – https://en.wikipedia.org/wiki/Carrying_capacity
- Q60 [P] Wikipedia: Keystone species – https://en.wikipedia.org/wiki/Keystone_species
- Q61 [P] National Park Service: The Big Scientific Debate: Trophic Cascades (Smith, Peterson, MacNulty, Kohl; Stand 16.05.2019) – https://www.nps.gov/articles/the-big-scientific-debate-trophic-cascades.htm
- Q62 [P] Wikipedia: Edge effects – https://en.wikipedia.org/wiki/Edge_effects
- Q63 [P] Wikipedia: Insular biogeography – https://en.wikipedia.org/wiki/Insular_biogeography
- Q64 [P] Wikipedia: Indian vulture crisis – https://en.wikipedia.org/wiki/Indian_vulture_crisis
- Q65 [P] Wikipedia: Rinderpest – https://en.wikipedia.org/wiki/Rinderpest
- Q66 [P] Bundesumweltministerium (BMUKN): Der Wolf in Deutschland – https://www.bundesumweltministerium.de/themen/natur-biologische-vielfalt-arten/artenschutz/nationaler-artenschutz/der-wolf-in-deutschland/
- Q67 [P] top agrar: Faktencheck Wolf – 184 Rudel, über 4000 Nutztierschäden (7.12.2023) – https://www.topagrar.com/rind/news/faktencheck-wolf-184-rudel-uber-4000-nutztierschaden-21789.html
- Q68 [P] Wikipedia: Anna Karenina principle (Diamond, Domestikationskriterien) – https://en.wikipedia.org/wiki/Anna_Karenina_principle
- Q69 [P] Wikipedia: Domesticated silver fox – https://en.wikipedia.org/wiki/Domesticated_silver_fox

**Untote und Geister**
- Q70 [P] Wikipedia: Revenant – https://en.wikipedia.org/wiki/Revenant
- Q71 [P] Wikipedia: Vampire – https://en.wikipedia.org/wiki/Vampire
- Q72 [P] Wikipedia: Draugr – https://en.wikipedia.org/wiki/Draugr
- Q73 [P] Wikipedia: Yūrei – https://en.wikipedia.org/wiki/Y%C5%ABrei
- Q74 [P] Wikipedia: Hungry ghost – https://en.wikipedia.org/wiki/Hungry_ghost
- Q75 [P] Lesley A. Gregoricka u. a. (2014): Apotropaic Practices and the Undead: A Biogeochemical Assessment of Deviant Burials in Post-Medieval Poland. PLoS ONE 9(11): e113564 – https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0113564

### 8.2 Nur über Suchergebnis-Auszüge gesehen ([S], Seite nicht geöffnet oder gesperrt) – Angaben unbestätigt
- S1 TV Tropes: Planet of Hats (beim Öffnen 403) – https://tvtropes.org/pmwiki/pmwiki.php/Main/PlanetOfHats
- S2 Tolkien Gateway: Letter 247 (beim Öffnen 403) – https://tolkiengateway.net/wiki/Letter_247
- S3 Wolfgang Iser: Die Appellstruktur der Texte (1970), Bibliografieauszüge – https://kops.uni-konstanz.de/entities/publication/605d3215-6edc-4ed4-ab65-20971fb7f311/full · https://www.lib.uci.edu/sites/all/docs/wellek/iser/B13.html
- S4 Interviews mit Tarn und Zach Adams (Bay 12, GDC 2017), Suchauszüge – https://primagames.com/featured/dwarf-fortress-interview-with-tarn-toady-adams
- S5 Carbone und Gittleman (2002), Science 295:2273–2276, Abstract-Auszug (PubMed wegen Cookie-Sperre nicht lesbar) – https://pubmed.ncbi.nlm.nih.gov/11910114/
- S6 Rezensionen zu Colinvaux (Nature 1978; Oryx) – https://www.nature.com/articles/273787a0
- S7 Darlington-Regel und z-Werte – https://www.unbc.ca/sites/default/files/sections/che-elkin/biol410lecture19islandbiogeographypost.pdf · https://math.hws.edu/~mitchell/SpeciesArea/speciesAreaText.html
- S8 Diamond, 148 Kandidaten und 14 domestizierte Arten – https://www.pbs.org/gunsgermssteel/variables/cattle.html
- S9 Wirksamkeit von Herdenschutzhunden (OMAFRA beim Öffnen 403; DOAJ-Eintrag zur Mongolei-Studie 2021) – https://ontario.ca/document/livestock-guardian-dogs/purpose-benefits-and-considerations · https://doaj.org/article/e19003fdf31c4b6a9ad3ccb83d89a173
- S10 CSU-Studie zur Yellowstone-Kaskade (Spokesman-Review, 7.4.2024) – https://spokesman.com/stories/2024/apr/07/yellowstone-research-reignites-debate-over-wolf-ge
- S11 Heidelberger Aufsatz zu Reisegeschwindigkeiten (Bot-Schutz, nicht umgangen) – https://journals.ub.uni-heidelberg.de/index.php/fr/article/download/45078/38536/145160
- S12 UNESCO Silk Roads: Karawansereien „within a day's journey“ – https://fr.unesco.org/silkroad/node/11060
- S13 Legal Studies: Markets and the Common Law (Bracton-Einheiten) – https://core-cms.cambridgecore.org/core/journals/legal-studies/article/markets-and-the-common-law/35EF471AF8D76D15347ADD043243EEC6
