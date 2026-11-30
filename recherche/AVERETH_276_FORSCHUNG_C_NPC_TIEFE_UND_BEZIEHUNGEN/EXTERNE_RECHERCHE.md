> **Belegordner Forschung C · Langfassung der externen Recherche.** Erstellt am 30.11.2026 von einem gesondert beauftragten Claude-Rechercheagenten derselben Sitzung (nur Webquellen, kein Repositoryzugriff); unverändert übernommen. Kurzfassung und Bewertung für Avereth: [Bericht §5](../AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#5-übertragbare-externe-konzepte). Stichprobe gegen Originale: Lost-in-the-Middle-Werte und Wildermyth-Schwellen wörtlich bestätigt; LoCoMo-Wert 2,1 wörtlich, RAG-Werte 41,4/38,8/32,5 nur über maschinelle Tabellenextraktion. „Eigene Ableitung“ in diesem Text sind Designvorschläge des Agenten, keine Empfehlung des Berichts, soweit §5 sie nicht übernimmt.

# Externe Recherche C: Glaubwürdige NPCs, Beziehungen und Begleiter

Recherchestand: 30.11.2026. Teil des Avereth-Forschungsberichts (externer Literatur- und Spielevergleich).

---

## 0. Lesehinweise

**Belegstärke.** Jede Angabe ist markiert:

- **[abgerufen]**: Ich habe die Quelle in dieser Sitzung selbst geöffnet (Webseite, PDF-Volltext, arXiv-Abstract oder arXiv-Volltext). Wo nur ein Abstract gelesen wurde, steht das dabei.
- **[Suche]**: Nur über Suchmaschinen-Zusammenfassungen oder Sekundärberichte bestätigt. Die Primärquelle war nicht erreichbar (402/403/Login/JS-Sperre) oder wurde nicht geöffnet.
- **[Gedächtnis, unverifiziert]**: Vorwissen, in dieser Sitzung nicht überprüft. Gilt nicht als Beleg.
- **Eigene Ableitung**: Mein Designschluss für Avereth. Das ist kein Beleg.

**Architekturbezug (Kurzfassung).** Eine deterministische Engine bucht Fakten als Events. Ein LLM-Narrator schreibt die Prosa. Ein LLM-Extractor macht aus den erzählten Folgen nach jedem Zug strukturierte Deltas. NPCs haben:

- wenige Persönlichkeitsanker (Stimme, Art, Interesse), die erst in einer *späteren* Begegnung und nur aus eigenen gezeigten Worten oder Taten gebucht werden;
- eine Haltung zum Spieler, die nur bei explizit erzählter Änderung gebucht wird;
- bezeugte Erinnerungen mit Salienz;
- Abmachungen und Schulden („Threads“);
- Re-Encounter-Karten, wenn der Spieler an einem Ort ankommt, an den ein NPC gebunden ist.

**Harte Constraints, an denen ich Übertragbarkeit messe:**

- keine sichtbare Beziehungspunkte-Skala und kein Loyalitätsbalken;
- kein Pflicht-Beziehungsminispiel;
- keine autonomen LLM-Agenten und keine Dauersimulation;
- Spielersouveränität über Worte, Gefühle und Entscheidungen des Spielercharakters (SC);
- NPCs mit eigenen Interessen, die ablehnen, täuschen und gehen dürfen;
- Token- und Call-Kosten pro Zug sind kritisch.

---

## 1. Wildermyth (Worldwalker Games, 2021)

### 1.1 Beziehungen zwischen Helden

**Quellen:**

- Wildermyth-Wiki, „Relationship“, https://wildermyth.com/wiki/Relationship [abgerufen]
- „Modding Relationship Points“, https://wildermyth.com/wiki/Modding_Relationship_Points [abgerufen]

Beides ist ein Community-Wiki. Laut der Modding-Seite stammt der Skalierungscode aus einem Entwicklerpost von Ende 2019 und kann veraltet sein.

**Belegte Mechanik:**

- **Beziehungsarten.** Es gibt drei Beziehungsarten zwischen Helden, jeweils mit fünf benannten Stufen. Familie läuft als separate Überlagerung.
  - Freundschaft: Crony → Confidant → Comrade → Companion → Bloodbond
  - Liebe: Crush → Flame → Sweetheart → Lover → Soulmate
  - Rivalität: Peer → Irritant → Frenemy → Antagonist → Rival
- **Stufenschwellen:** kumulativ 20/60/120/200/300 Punkte.
- **Punktequellen:** gemeinsame Kämpfe, gemeinsame Jobs, Events (Outcome `RelationshipPoints`).
- **Multiplikator.** Er setzt sich aus Charisma und „Fascination“ (Kompatibilität) zusammen und ist auf 0,33 bis 3 begrenzt.
  - Für die Kompatibilität werden alle Persönlichkeitswerte ≥ 50 beider Helden verglichen. Jeder Trait hat zwei „positive“ und zwei „negative“ Partner-Traits. Ein Treffer zählt +1 bzw. −1.
  - Ab +4 tendiert ein Paar zur Romanze, ab −2 zur Rivalität.
  - Entscheidend ist, dass der *Betrag* zählt: Der Faktor ist (|score| + 3) / 3. Stark inkompatible Paare vertiefen ihre Beziehung also genauso schnell wie stark kompatible.
- **Exklusivität:** höchstens eine Romanze und eine Rivalität gleichzeitig. Familienmitglieder können Freunde oder Rivalen werden, aber keine Liebenden. Romanzen und Rivalitäten entstehen auch zufällig, ohne Spielerinput (Romanze z. B. bei gegenseitiger Anziehung, Kompatibilität und ähnlichem Alter).
- **Kampfwirkung:**
  - Freunde: Blockbonus.
  - Liebende: Schadensbonus gegen Angreifer des Partners.
  - Rivalen: Stunt-Bonus, nachdem der Rivale gestuntet hat.

  **Rivalität ist damit mechanisch ein Vorteil, kein Strafzustand.**
- **Anzeige:** ein kleines Symbol am Porträt (Silhouette, Herz, Blitz). Die Seite nennt keine Zahlenanzeige und keinen Verfall.
- **Legacy:** Romanzen und Rivalitäten lassen sich „locken“ und kehren mit Legacy-Helden wieder.

### 1.2 Persönlichkeit

**Quelle:** https://wildermyth.com/wiki/Personality [abgerufen]

**Belegte Mechanik:**

- Es gibt 11 Persönlichkeitsstats: Bookish, Coward, Goofball, Greedy, Healer, Hothead, Leader, Loner, Poet, Romantic und Snark. Jeder hat eine „Hook“-Beschreibung und Epitheta.
- **Rollenaufruf:** Ein Stat wird in einem Event als Rolle aufgerufen, wenn der Held den höchsten Wert *in der anwesenden Party* hat. „Not Leader“ meint den niedrigsten Wert. So entscheidet das System, welcher Held die Hitzkopf- oder Feiglingszeile spricht.
- Hooks prägen, was Figuren sagen, ihre Sprache und ihre Beziehungen.
- Hook-Auflösungen erhöhen das Ruhestandsalter (+10/+7/+5).
- Laut TV Tropes hat Persönlichkeit keinen direkten Kampfeffekt. Dort wird auch ein „Ordering Quirk“ erwähnt: seltsame Momente, wenn ein Held gewählt wird, dessen Bookish-Wert nur an dritter oder vierter Stelle steht [Suche].

### 1.3 Altern, Ruhestand, Legacy, Transformationen

**Quellen:** Wiki-Seiten „Hero“ und „Legacy“ [Suche].

- Der Ruhestand beginnt bei Menschen mit einem Basisalter von 45. Herkunft, Klasse und Events verschieben ihn. Ein Held, der dieses Alter überschreitet, geht am Kapitelende in den Ruhestand.
- Legacy-Helden kehren als jüngere Version zurück. Sie behalten permanente Aspekte, Persönlichkeit und Transformationen; ein verlorenes Glied bleibt verloren.
- Dass zwischen Kapiteln Jahre vergehen und eine Kampagne Jahrzehnte umspannt, ist [Gedächtnis, unverifiziert].

### 1.4 Entwicklertalk

**Quelle:** Nate Austin, GDC 2022 (Independent Games Summit), „Getting Players Emotionally Invested in Procedural Characters in ‚Wildermyth‘“, https://gdcvault.com/play/1027614/ [abgerufen, nur Abstract].

Das Abstract nennt als ausdrücklich behandelte Fallstricke **„breaches of trust, characters acting out of character, and rage quits“**. Den Inhalt des Talks selbst konnte ich nicht prüfen (Login). Austin beschreibt das Spiel als „alternating layers of handcrafted and procedural content“ (Wikipedia-Zitat) [Suche].

### 1.5 Bewertung

**Grenzen und Kritik:**

- Beziehungen sind punktbasiert und entstehen teils zufällig.
- Persönlichkeit ist ein statischer Zahlenvektor.
- Die Entwickler selbst führen „out of character“-Momente als Risiko.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Persönlichkeit über die Sprecherwahl („Casting“).**
   - Die billigste Art, Persönlichkeit zu zeigen, ist die Frage, *wer* in einer Gruppenszene reagiert.
   - Die Engine kann bei mehreren anwesenden NPCs oder Begleitern deterministisch den mit dem passendsten Anker als Sprecher bestimmen und dem Narrator nur „Sprecher: X (Anker: spöttisch)“ mitgeben.
   - Kosten: 0 LLM-Calls, wenige Tokens.
2. **Rivalität ist ein vollwertiger, interessanter Zustand.**
   - Reibung beschleunigt Beziehungsdynamik genauso wie Harmonie.
   - Für Avereth heißt das: Konflikt zwischen Begleitern oder zwischen NPC und SC ist Inhalt, kein Fehlerzustand.
3. **Die Art der Beziehung zeigen, nicht ihre Intensität.**
   - Wildermyth zeigt ein Symbol, keine Zahl.
   - Eine *kategoriale* Notiz im Journal („schuldet dir einen Gefallen“, „misstraut dir seit dem Hafen“) ist keine Skala und deshalb mit Avereths Constraint vereinbar. Das ist eine Designentscheidung.
4. **Kapitel- oder Rastgrenzen für teure Verdichtung nutzen** (Alterung, Reifung, Legacy), nicht jeden Zug.

**Nicht übertragen, weil:**

- Punkteschwellen und Kampfboni pro Stufe erzeugen eine optimierbare Skala.
- Zufällig entstehende Romanzen ohne Erzählanlass verletzen beim SC die Spielersouveränität. Zwischen zwei Begleitern ginge das nur, wenn es erzählt und gebucht wird.

---

## 2. Storylets, qualitätsbasierte und salienzbasierte Narration

### 2.1 Failbetter / Fallen London: Quality-Based Narrative (QBN)

**Quelle:** Failbetter Games, „Echo Bazaar Narrative Structures, part two“, https://www.failbettergames.com/news/echo-bazaar-narrative-structures-part-two [abgerufen]. Der Text ist Failbetter zugeschrieben; „AK“-Einschübe deuten auf Alexis Kennedy. Dass er um 2010 erschien, ist [Gedächtnis, unverifiziert].

**Belegte Mechanik:**

- Storylets sind diskrete Erzählstücke, in beliebiger Reihenfolge und oft wiederholbar, freigeschaltet durch *Qualities*. Jedes Objekt ist zugleich eine Quality („Qualities tell storylets what to do“).
- „Questicles“ (im Spiel „Ventures“) sind Storylet-Ketten über eine Fortschritts-Quality.
- Einmaligkeit entsteht über eine Ausschluss-Quality (Beispiel „Mark of Cain“).
- **Selbstkritik:** Questicles seien „pretty limited“. Später gab es rund 60 Strukturtypen.

### 2.2 Emily Short: Storylets, salienzbasierte und Waypoint-Narration

**Quellen:**

- „Storylets: You Want Them“ (2019), https://emshort.blog/2019/11/29/storylets-you-want-them/ [abgerufen]
- „Beyond Branching: Quality-Based, Salience-Based, and Waypoint Narrative Structures“ (2016), https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/ [abgerufen]

**Belegte Konzepte:**

- Ein Storylet besteht aus Inhalt, Voraussetzungen und Effekten. Short nennt Storylets „simple, atomic, robust, and recombinable“.
- **Salienzbasiert:** Aus einem großen Pool wird das Stück gewählt, das am besten zur aktuellen Lage passt.
  - Man startet mit „sensible, broad defaults“ und ergänzt später spezifische Inhalte.
  - „You're never committed to having uniform coverage for every possible situation.“
  - Beispiele: Ruskins Left-4-Dead-System (später in *Firewatch* genutzt) und *The King of Chicago*.
- **Kritik:**
  - QBN skaliert schlecht an beiden Enden (zu wenig Inhalt wirkt dünn, zu viel überfordert) und verlangt viel Buchhaltung.
  - Salienzsysteme können Dramaturgie verfehlen (schlecht getimtes Ende), und die Gewichte sind Trial-and-Error.
  - „Time caves“ zerstören die Vorteile von Storylets.

### 2.3 Elan Ruskin (Valve): Regeldatenbank für kontextuellen Dialog

**Quelle:** Elan Ruskin, GDC 2012, „AI-driven Dynamic Dialog through Fuzzy Pattern Matching. Empower Your Writers!“, Folien mit Sprechernotizen: https://cdn.fastly.steamstatic.com/apps/valve/2012/GDC2012_Ruskin_Elan_DynamicDialog.pdf [abgerufen, PDF-Volltext per pdftotext]. In Blogs läuft das System auch unter „Rule Databases“.

**Belegte Mechanik:**

- **Query:** eine flache Menge von Key-Value-Fakten, mindestens Konzept („wurde getroffen“) und Sprecher. Dazu kommen Fakten über den Sprecher, sein Gedächtnis und die Welt.
- **Regel:** eine Liste von Kriterien, die *alle* wahr sein müssen.
- **Bewertung:** Die beste Bewertungsfunktion war „the simplest one imaginable – the number of criteria in a rule“. Die spezifischste passende Regel gewinnt, generische Regeln dienen als Fallback. Eine Regel kann mehrere Antworten haben, von denen eine zufällig gewählt wird.
- **Gedächtnis:**
  - Regeln schreiben Fakten in das Gedächtnis des Sprechers zurück, etwa „Zeile gespielt“ oder „Nick spricht die nächsten Sekunden“. Solche Fakten können automatisch ablaufen, damit zwei Teile eines Running Gags nicht zu dicht aufeinander folgen.
  - „Then“-Klauseln senden nach der Zeile ein Folgekonzept an eine andere Figur. So entstehen Wechselgespräche ganz ohne Programmiererarbeit.
- **Charakter durch Spezifität:** Coach hat für eine Situation spezifische Zeilen und gewinnt deshalb gegen die generischen Zeilen der anderen.
- **Umfang:** Left 4 Dead hatte über 10.000 Zeilen.
- **Leitmotiv:** „making writers' lives easy is the best way to get good dialog“. Das System sei „by accretion“ gewachsen.

**Zweitquelle:** Ein Blog (radiator.debacle.us, 2012) [abgerufen] nennt als Grenze, dass Fallback-Ereignisse statisch und langweilig wirken und Spieler sie überspringen.

### 2.4 Kreminski und Wardrip-Fruin: Design Space der Storylets

**Quelle:** M. Kreminski, N. Wardrip-Fruin, „Sketching a Map of the Storylets Design Space“, ICIDS 2018, LNCS 11318, S. 160–164, https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf [abgerufen, Volltext].

**Belegte Inhalte:**

- **Definition:** „discrete, self-contained, and reorderable modules of narrative content, gated by preconditions“. Viele Systeme binden Storylets an Orte; in StoryNexus sind fast alle ortsgebunden.
- **Vier Dimensionen:**
  - **Precondition-Typ:** Quality-Check, Ort oder dynamische Query. Bei Starfreighter bindet die Query Figuren oder Gegenstände an Parameter, und die Bindung bestimmt Text und Effekt.
  - **Wiederholbarkeit:** nie, meist, oder pro Storylet festgelegt.
  - **Interne Struktur:** statisch, Template, Ersetzungsgrammatik oder Verzweigung.
  - **Auswahlarchitektur:** Spielerwahl, Zufall, gewichteter Zufall (Reigns als „Deck“), Salienz (King of Chicago: Abgleich mit einem „idealen“ Zustand, spezifische Storylets selten aber besonders passend, generische als Fallback), Pfadsuche (StoryAssembler) oder Drama-Manager (Façade).

### 2.5 Bewertung

**Grenzen:**

- Der Autorenaufwand ist hoch.
- Fallbacks wirken fade.
- Viel Inhalt ist nötig, bevor das System trägt.
- Salienz allein liefert keinen Spannungsbogen.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Re-Encounter-Karten als salienzbasierte, parametrisierte Storylets.**
   - Bei der Ankunft an einem Ort wählt die Engine deterministisch die *spezifischste* passende Karte. Kriterien sind etwa NPC am Ort, offener Thread, letzte gebuchte Haltungsänderung und salienteste gemeinsame Erinnerung.
   - Generische Karten („NPC grüßt knapp“) sind der Fallback.
   - Kosten: 0 Calls, weniger Tokens, weil nur die gewählte Karte plus 1–3 Fakten in den Narrator-Prompt gehen statt der ganzen NPC-Akte.
2. **Ruskin-Writebacks mit Ablaufzeit als Wiederholungsschutz.** Die Engine bucht „NPC hat Schuld X angesprochen“ mit einer Ablaufzeit. Solange der Eintrag lebt, bekommt der Narrator den Hinweis „nicht erneut ansprechen“. Das kostet praktisch nichts und behebt einen der häufigsten Kritikpunkte an LLM-NPCs, die Wiederholung (vgl. Abschnitt 5.8).
3. **Parametrisierung statt Einzelkarten.** Eine Karte „Gläubiger trifft Schuldner“ bindet NPC, Thread und Ort. So bleibt der Autorenaufwand linear.
4. **Wiederholbarkeit pro Karte deklarieren** (einmalig, mit Abklingzeit, beliebig).
5. **„Then“-Ketten für Begleiter-Wechselreden.** Begleiter A bekommt eine Karte, deren Effekt bei Begleiter B ein Folgekonzept auslöst. Die Engine entscheidet das, der Narrator schreibt beide Zeilen im *selben* Call.

**Nicht übertragen, weil:**

- Fallen London zeigt Qualities als Zahlen, was dem Skala-Verbot widerspricht.
- Pfadsuche oder Drama-Manager-Planung kosten zu viel Aufwand und widersprechen der Philosophie „Engine bucht, LLM erzählt“.

---

## 3. Emergente Figuren und soziale Systeme

### 3.1 Dwarf Fortress (Bay 12 Games)

**Quellen:** Dwarf-Fortress-Wiki, aktuelle Versionsseiten (v53/v0.47): „Memory (thought)“, „Personality facet“, „Relationship“ (https://dwarffortresswiki.org/index.php/Memory_(thought) u. a.) [abgerufen per curl, weil WebFetch mit HTTP 429 scheiterte]. Es ist ein Community-Wiki, und vieles wurde von Spielern empirisch ermittelt.

**Belegte Mechanik:**

- **Facets.**
  - Werte von 0 bis 100. Nur Werte außerhalb von 40 bis 60 erzeugen eine Beschreibung; 78 % der Werte liegen neutral.
  - Facets mit „†“ wirken auf Beziehungen: Stark abweichende Werte (über 60 gegen unter 40) fördern Grudges.
  - Facets können mit Beliefs kollidieren; die Wirkung ist unbekannt.
- **Fünf Beziehungsvariablen:** Loyalty, Trust/Distrust, Fear, Love/Hate, Respect.
  - Im Festungsmodus ändern informelle Gespräche offenbar nur Love/Hate.
  - Trust wird beim ersten Kontakt aus dem Trust-Facet gesetzt (−50 bis +50) und ändert sich danach durch Gespräche nicht.
  - Ab Love 50 gilt jemand als Freund, ab 75 als Close Friend, bei 100 als Kindred Spirit; −50 heißt disliked, −75 hated.
  - **Grudges werden nie vergessen.** Flüchtige Bekannte ohne Kontakt im letzten Jahr werden gelöscht, sobald ein Zwerg mindestens 50 Nicht-Verwandten-Beziehungen hat.
- **Gedächtnis.**
  - Jeder Zwerg hat 8 Kurzzeit- und 8 Langzeitslots sowie ein unbegrenztes Kerngedächtnis.
  - Pro Erinnerungsgruppe bleibt nur die stärkste Emotion (Deduplikation). Ein neuer Gedanke verdrängt sonst den schwächsten Slot.
  - Nach einem Jahr wird ein Kurzzeiteintrag ins Langzeitgedächtnis befördert, wenn er stärker ist als die vorhandenen; sonst wird er vergessen.
  - Langzeiterinnerungen werden periodisch „wiedererlebt“. Beim Wiedererleben besteht eine Chance von 1:3, dass sie ins Kerngedächtnis wandern, und das ändert die Persönlichkeit **dauerhaft**. Das betrifft meist negative Ereignisse (Leiche gesehen, Tod eines geliebten Wesens), positiv auch Romanze, Heirat, Elternschaft und Geschwister.
  - Das UI zeigt die Änderung mit Ursache und Jahr, etwa „She can easily fall in love … after gaining a sibling in 351.“
- **Größenordnung:** Laut T. und T. Adams (Kapitel „Characterization and Emergent Narrative in Dwarf Fortress“) gibt es etwa 50 Facets und etwa 30 Values auf 100-Punkte-Skalen [Suche; PDF nicht mehr abrufbar, 404].

**Grenzen:**

- Laut Wiki sind viele Effekte „not entirely understood“, selbst für erfahrene Spieler. Die Tiefe ist also teils unsichtbar.
- Das Ganze ist eine Dauersimulation aller Figuren.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Begrenzte Erinnerungsslots pro NPC.** Neue Erinnerungen verdrängen nach Salienz, und es gibt eine Kategorie-Deduplikation („nur der stärkste Groll wegen Geld“). So bleibt der Token-Bedarf pro NPC konstant, egal wie lange gespielt wird.
2. **Persönlichkeitsänderung nur aus wenigen starken, datierten Erlebnissen, mit Ursache.** Das deckt sich mit Avereths Regel, Anker nur aus gezeigtem Verhalten zu buchen. Die Buchung sollte Ursache und Zeitpunkt referenzieren.
3. **Mehrdimensionale Beziehung.** Vertrauen ist getrennt von Zuneigung, Furcht und Respekt. Startwerte für Vertrauen lassen sich aus dem Anker ableiten („misstrauisch“ startet niedriger).
4. **Asymmetrisches Vergessen.** Alltag verblasst, schwere Kränkungen („Grudge“) bleiben (vgl. 6.6).

**Nicht übertragen, weil:**

- Jahreszyklen, Offscreen-Simulation und periodisches Wiedererleben verletzen das Verbot der Dauersimulation.
- 50 Facets sind zu viele für einen Prompt; Avereth setzt bewusst auf wenige Anker.

### 3.2 RimWorld (Ludeon Studios)

**Quellen:** RimWorld-Wiki „Opinion“, „Social“, „Thoughts/Memory Social“, https://rimworldwiki.com/wiki/Opinion u. a. [abgerufen].

**Belegte Mechanik:**

- **Meinung von Pawn A über B** liegt implizit zwischen −100 und +100. Sie setzt sich zusammen aus:
  - **dauerhaften Modifikatoren:** Schönheit ±20 pro Stufe, höchstens ±40; Traits wie „Annoying voice“ −25; Verwandtschaft +30/+20/+10; Ehepartner +30, Liebende +35, Ex −15;
  - **zeitlich begrenzten sozialen Erinnerungen:**
    - Deep talk +15, Kind words +15, Insult −15, Slight −5, Chitchat +0,66;
    - Prügelei mit gleicher Wahrscheinlichkeit kathartisch (+38) oder wütend (−22), je 20 Tage;
    - verletzt −15 für 10 Tage, gerettet +15 für 30 Tage.
- **Pro Erinnerung:** Ablaufdauer in Tagen, Stack-Limit und Stack-Multiplikator (z. B. ×0,9, also abnehmender Ertrag bei Wiederholung).
- **Schwellen:** Rivale unter −20, Freund ab +20.
- **Versteckte Kompatibilität** (Alter plus Pseudozufall) gewichtet die *Wahrscheinlichkeit* von Interaktionen. Der Beleidigungsfaktor liegt bei niedriger Kompatibilität bei etwa 4, bei hoher bei etwa 0,4; Deep Talk verhält sich umgekehrt.
- **Anzeige:** Der Social-Tab listet die Meinungen als Zahlen. Die Kompatibilität ist nur im Dev-Mode sichtbar.
- **Ausblendkurve:** Ob Meinungsoffsets über ihre Dauer linear ausblenden, belegen die Wikis nicht. Dass ein Feld `lerpOpinionToZeroAfterDurationPct` im ThoughtDef das steuert, ist [Gedächtnis, unverifiziert].

**Grenzen und Kritik:**

- Die Werte sind sichtbare Zahlen.
- Spieler verwalten Stimmung mechanisch. Eine Steam-Anekdote berichtet, dass ein abklingender Trauer-Gedanke durch einen „Snack“ sofort verschwand [Suche, anekdotisch].

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Haltung als abgeleitete Größe aus datierten Ereignissen.** Statt eines gespeicherten Werts ergibt sich die Haltung aus Ereignissen mit Dauer. Das liefert automatisch eine Antwort auf „Warum ist sie so?“ und natürliche Erholung.
   Für Avereth: Die gebuchte Haltungsänderung referenziert ihr auslösendes Ereignis, und die Re-Encounter-Karte zieht dieses Ereignis heran.
2. **Stack-Limits und abnehmender Ertrag gegen Grind.** Zehnmal „freundliche Worte“ ergeben keine Freundschaft. Avereth bucht ohnehin nur bei explizit erzählter Änderung; ein Wiederholungsdeckel im Extractor-Schema („gleiche Ursache, gleicher NPC, innerhalb von N Szenen: keine neue Buchung“) wäre die billige Absicherung.

**Nicht übertragen, weil:**

- Zahlenanzeige und Tab sind sichtbare Skalen.
- Die stochastische Chitchat-Simulation ist eine Dauersimulation.

### 3.3 Crusader Kings III (Paradox, 2020)

**Quellen:**

- Dev Diary #31 „A Stressful Situation“ (Paradox-Forum) [Suche; Forum und Wiki per JS-Sperre nicht abrufbar]: Stress entsteht primär, wenn Anforderungen den Charakter zu Handlungen *gegen seine Natur* (Persönlichkeitstraits) zwingen. Coping-Mechanismen sind als Traits umgesetzt. Dev Diary #58 bindet Stress noch enger an Traits [Suche].
- [Gedächtnis, unverifiziert]:
  - Meinungsmodifikatoren laufen ab oder verfallen über Zeit, und ein Tooltip schlüsselt die Meinung auf.
  - „Hooks“ (schwach oder stark) aus Geheimnissen und Gefallen sind einlösbare Druckmittel.
  - Gleiche bzw. gegensätzliche Persönlichkeitstraits beeinflussen die Meinung.
- [Suche]: Ein Entwickler-Post räumt ein, dass positive Meinungsmodifikatoren durch Erweiterungen „aufgebläht“ waren und rebalanciert wurden.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **„Handeln gegen die eigene Natur kostet.“**
   - Wenn ein Begleiter erzählerisch dazu gebracht wird, gegen seinen Anker zu handeln (der Vorsichtige stürmt mit), bucht der Extractor einen „Spannungs“-Eintrag mit Ursache.
   - Mehrere solche Einträge machen eine spätere Ablehnung oder einen Ausbruch plausibel.
   - Es gibt keinen sichtbaren Wert.
2. **Hooks entsprechen Avereths Threads.** Schulden und Gefallen als einlösbare, eindeutig gebuchte Druckmittel, für NPC wie Spieler, sind durch ein erfolgreiches Großspiel als tragfähige Mechanik bestätigt.

**Nicht übertragen, weil:** Die Meinungs-Aufschlüsselung als Zahl verletzt das Skala-Verbot, und die Inflation der Modifikatoren ist ein bekanntes Pflegeproblem.

### 3.4 The Sims (Maxis/EA)

**Quellen:**

- [Gedächtnis, unverifiziert]: Sims 4 zeigt eine Freundschafts- und eine Romantikleiste (etwa −100 bis +100), die ohne Interaktion verfallen.
- [Suche, EA-Forum]: Spieler berichten über zu schnellen Verfall, etwa Romantik in zwei Sim-Tagen von voll auf leer. Das sind Anekdoten oder Bugs.
- [Suche]: Mit dem Patch vom November 2020 kamen „Sentiments“. Das sind gerichtete Gefühle eines Sims gegenüber einem bestimmten anderen, kurz- oder langfristig, platonisch oder romantisch.
  - Sie entstehen aus bedeutsamen gemeinsamen Momenten: Eine Bergtour erzeugt eine kurzfristige Sentiment, Fremdgehen eine langfristige.
  - Laut *einer* Quelle gibt es höchstens 4 pro Paar, und die schwächste wird ersetzt.

**Interpretation (eigene Ableitung):**

- Selbst das Leistenspiel schlechthin ergänzt seine Balken um ereignisbasierte, begrenzte Erinnerungen, weil Leisten allein keine Geschichten tragen.
- Als **Negativbeispiel** taugen Leisten mit Verfall: Sie erzeugen ein Pflege-Minispiel (Beziehungen „warmhalten“), genau das, was Avereth ausschließt.

### 3.5 Shadow of Mordor: Nemesis-System (Monolith, 2014)

**Quellen:**

- GamesBeat-Bericht zu Michael de Platers DICE-2015-Talk, https://gamesbeat.com/shadow-of-mordors-nemesis-system-draws-from-burnout-football-and-an-architecture-book/ [abgerufen]
- Game Informer, 20.1.2015 [abgerufen]
- Kotaku, „Shadow of Mordor's Nemesis System Could've Been Way More…“ [abgerufen]
- Patent US 10,926,179 [Suche]

**Belegte Designaussagen:**

- Das System verfolgt die Beziehung zwischen Talion und den Uruk-Hauptleuten. Kampfnarben verweisen sichtbar auf frühere Begegnungen, und überlebende Gegner kehren als wiederkehrende Schurken zurück („bringing him back as a recurring villain“).
- **Peak Anchors:** Das Team listete Ereignisse, die Spieler erinnern würden, und fand im „vom Gegner getötet werden“ den offensichtlichsten Anker. Das System erzeugt Details an Schlüsselpunkten, die Spieler füllen die Lücken. Ein Abdecken aller Fälle wäre „too complex to build“ gewesen.
- **Vorbilder:** Sportspiel-Saisons (Madden-Kommentar), Pen-and-Paper und die Batman-Schurken.
- **Feature-Creep:** Eine frühere Version hatte mehrere Uruk-Fraktionen mit Moral- und Disziplinleisten; die Hierarchie-UI sah aus „like a Christmas tree“. Sie wurde verworfen, man kehrte zum Kern „persönliche Schurken“ zurück.
- **Patent:** Warner Bros. hält US 10,926,179, erteilt 2021, Laufzeit bis 2035. Es betrifft prozedural erzeugte NPCs in einer Hierarchie, die sich Spieleraktionen merken. Die Branche hat das Patent kritisiert [Suche].

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Wenige hochsaliente Anker statt vieler kleiner Werte.** Kandidaten sind Niederlage, Rettung, Verrat, gebrochenes Versprechen und Demütigung. Die Re-Encounter-Karte enthält genau einen solchen Anker, und der NPC spricht ihn an („Du hast mich am Fluss liegen lassen.“).
2. **Spuren sichtbar machen.** Narben, verändertes Auftreten oder eine neue Position lassen sich als Engine-Fakt buchen, den der Narrator beschreibt.
3. **Wiederkehr ist der Kern.** Wer überlebt, kommt wieder, und diese Begegnung nimmt Bezug auf die letzte.
4. **Komplexität zurückschneiden.** Fraktionsbalken waren der Irrweg; das Persönliche trug.

**Nicht übertragen, weil:**

- Die Hierarchie- und Promotion-Simulation verlangt eine Dauersimulation.
- Rechtlich empfiehlt es sich, keine enge Nachbildung einer patentierten Kombination (NPC-Hierarchie mit Beförderung nach Spielertod) anzustreben. Das ist keine Rechtsberatung, nur ein Hinweis.

### 3.6 Façade, Prom Week / Comme il Faut, Versu

#### Façade (Mateas und Stern, 2005)

**Quelle:** Nach Evans und Short 2014 (siehe Versu), die Mateas und Sterns eigene Bilanz zusammenfassen [abgerufen, Sekundärzitat].

- Nach über drei Jahren Entwicklung gab es nur **27 Beats**, und die globale Handlungsmacht blieb kleiner als erhofft.
- Der Zustand der drei sozialen „head games“ wurde bewusst nur über Gestik und Tonfall vermittelt, nicht über Zahlen. Gerade das machte es „very hard for the player to tell the state of the simulation“.
- Der Parser presste freie Eingaben in 30 Discourse Acts; Spieler fühlten sich „fighting the parser“.

#### Comme il Faut und Prom Week

**Quelle:** J. McCoy, M. Treanor, B. Samuel, A. Reed, M. Mateas, N. Wardrip-Fruin, „Social Story Worlds With Comme il Faut“, IEEE TCIAIG 2014, https://cs.uky.edu/~sgware/reading/papers/mccoy2014cif.pdf [abgerufen, Volltext].

**Belegte Mechanik:**

- **Soziales Modell:**
  - Traits sind permanent (in CiF ändern sie sich bewusst nicht, wegen des Kurzform-Fokus).
  - Statuses sind temporär und können gerichtet sein, etwa „angry at“ oder „infatuated with“.
  - Relationships sind binär und nicht exklusiv: Mitbewohner und zugleich Rivale.
  - Dazu kommen gerichtete, asymmetrische skalare Netzwerke, z. B. Respekt 30 in die eine, 85 in die andere Richtung. Prom Week hat drei Netzwerke: buddy, romance und cool.
- **Social Facts Database (SFDB):**
  - Sie zeichnet alle Aktionen mit Labels auf (z. B. „cruel“, „risque“).
  - Regeln fragen „true in history“ ab.
  - NLG-Templates referenzieren vergangene Ereignisse direkt. „%SFDB_(cruel, i, r, 7)%“ wird zum Beispiel zu „…after you made scandalous remarks about my mother?“, wobei 7 das Zeitfenster in Zügen ist.
- **Volition Formation:** gewichtete Einflussregeln, die nach jedem sozialen Austausch neu berechnet werden. Prom Week soll etwa 5.000 Regeln haben [Suche, UCSC-Pressemitteilung].
- **CiF modelliert keine versteckte Information:** Alle Ereignisse gelten sofort als allen bekannt.
- **Evaluation:** Unter den analysierten Spielverläufen war keiner identisch.

#### Versu

**Quelle:** R. Evans, E. Short, „Versu—A Simulationist Storytelling System“, IEEE TCIAIG 6(2), 2014, https://www.cs.uky.edu/~sgware/reading/papers/evans2014versu.pdf [abgerufen, Volltext].

**Belegte Mechanik:**

- **Strong autonomy:** Agenten wählen ihre Aktion per Nutzenabwägung. Social Practices sind reaktive Joint Plans, die nur *Angebote* machen, und sie sind rollenagnostisch geschrieben, was die Wiederspielbarkeit erhöht.
- **Beziehungen als mehrdimensionale Bewertungen,** z. B. `brown.relationship.lucy.evaluation.attractive!40` und `…humour!20`.
- **Feedback nach dem „Sim City effect“:**
  - Emotionen (nach Ekman) erscheinen als Porträts.
  - Ein Klick zeigt, *gegen wen* die Emotion gerichtet ist und *welches Ereignis* sie ausgelöst hat (z. B. „annoyed with Brown“ wegen „Brown's insult“).
  - Fußnote der Autoren: Wer Interna offenlegt, riskiert, dass es „less like a drama and more like a computer program“ wirkt.
- **Individualität über Text-Overrides pro Figur:** „Brown swaggers, Frank Quinn walks ponderously…“, also billige Adverbien statt neuer Animationen.

#### Bewertung des Abschnitts 3.6

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Begründete Gefühle.** Jede gebuchte Haltungsänderung trägt *Ziel* und *Ursache-Ereignis* (Versu). Das löst das Façade-Problem (Zustand unlesbar), ohne eine Skala einzuführen: Der Narrator kann „kühl, seit du ihren Bruder verraten hast“ erzählen, und ein Journal kann Ursachen statt Werte zeigen.
2. **Ereignis-Labels mit Zeitfenster (SFDB).** Gebuchte Events erhalten wenige Kategorien (grausam, großzügig, wortbrüchig). Re-Encounter-Karten fragen dann z. B. „wortbrüchig gegenüber diesem NPC in den letzten N Tagen“ ab, und der Narrator bekommt den konkreten Referenzsatz.
3. **Status gegenüber Anker.** Temporäre gerichtete Zustände („wütend auf SC“) laufen ab; Anker bleiben.
4. **Gerichtet und asymmetrisch.** Die Sicht des NPC auf den SC wird modelliert, die Sicht des SC auf den NPC bewusst *nicht*, aus Spielersouveränität.
5. **Individualität über billige Oberflächen-Overrides.** Eine Gangart oder Sprechweise als Anker-Adverb kostet nur wenige Tokens.

**Nicht übertragen, weil:**

- Strong autonomy mit Volitionsberechnung jedes NPC pro Zug ist eine autonome Dauersimulation.
- Eine CiF-Regelbasis mit Tausenden Regeln kostet zu viel Autorenzeit.
- Façade-artiges NLU ist ein anderes Interaktionsmodell.

---

## 4. Persistente Begleiter in klassischen und modernen RPGs

### 4.1 Baldur's Gate 1/2 (BioWare, 1998/2000)

**Quellen:**

- [Suche, Community-Foren Beamdog/GOG/Steam]:
  - Ein globaler Party-Ruf entscheidet über Austritte: Gute Begleiter gehen bei sehr niedrigem Ruf, böse bei sehr hohem. Die Schwellen sind in den Quellen umstritten (etwa 18–19 bei bösen).
  - Viconia senkt beim Rekrutieren den Ruf.
  - Einzelne Begleiter mögen einander nicht (Ajantis gegenüber Bösen).
  - In Throne of Bhaal soll es keine Ruf-Austritte mehr geben.
- [Gedächtnis, unverifiziert]: BG2 nutzt timerbasierte Banter-Dialoge zwischen Begleitern, Interjektionen in Quests und timergesteuerte Romanzen. In BG1 gibt es Paarkonflikte wie Xzar und Montaron.

**Prinzip (eigene Ableitung):** Begleiter reagieren auf den *Kurs der Gruppe*, also auf Werte, nicht auf Geschenke. Ein Austritt aus Wertekonflikt wirkt glaubwürdig.

### 4.2 Baldur's Gate 3 (Larian, 2023): Approval

**Quelle:** bg3.wiki „Approval“, https://bg3.wiki/wiki/Approval [abgerufen; Community-Wiki].

**Belegte Mechanik:**

- **Wertebereich:** −100 bis +100 pro Begleiter, typische Änderungen ±1, ±5 oder ±10.
- **Anzeige:**
  - Im Dialog erscheint eine Benachrichtigung.
  - Am PC zeigt der Charakterbogen einen Balken, die Detailansicht die exakte Zahl.
  - Auf Konsole und mit Controller sieht man nur Stufen.
- **Stufen:** von Very Low bis Exceptional.
- **Austritt:** Bei −50 oder weniger verlässt ein Begleiter die Gruppe dauerhaft und nimmt seine Ausrüstung mit. **Warnungen kommen bei −20 und −40.**
- **Nur Anwesende reagieren** („Distance matters“): Approval ändert sich nur, wenn der Begleiter nah genug am Geschehen ist.
- **Folgen:** Approval verändert den Dialog, den Überzeugungs-SG, Romanzen und Questausgänge.
- **Versteckte Schwellen:** Einige Events prüfen exakte Werte, die nicht mit den Anzeigestufen übereinstimmen.
- **Bekannter Fehler:** Manche erwarteten Änderungen werden nicht ausgelöst.

**Prinzipien (eigene Ableitung):**

1. **Zeugenschaft als Bedingung.** Nur wer anwesend ist, reagiert. Das deckt sich mit Avereths bezeugten Erinnerungen und ist in der Engine billig prüfbar.
2. **Eskalationsstufen vor dem Bruch.** Zwei Warnstufen vor dem Austritt. In Avereth wären das erzählte Warnzeichen (Ermahnung, Ultimatum), die als Thread-Zustand gebucht werden, statt Zahlenschwellen.
3. **Wer geht, nimmt seine Ausrüstung mit.** Das ist in Avereth bereits vorgesehen.

**Nicht übertragen, weil:** Popups wie „X approves“ und exakte Zahlen sind genau die sichtbare Skala, die Avereth ausschließt. Dass Spieler darauf optimieren, ist eine plausible Ableitung; eine Studie dazu habe ich nicht gefunden.

### 4.3 Dragon Age: Origins, Dragon Age II und die „Kindness Coins“-Kritik

**Dragon Age: Origins (2009)**

**Quelle:** Z. Truesdell, Game Narrative Review (GDC 2014, eingereicht 12/2013), https://media.gdcvault.com/GDC2014/GameNarrativeReview/Truesdell_Zachary_DragonAgeOrigins.pdf [abgerufen, Volltext]. Es ist eine studentische Analyse, keine Entwicklerquelle.

- Zustimmung folgt den Werten der Begleiter: Morrigan missbilligt Wohltätigkeit, Wynne billigt sie.
- Wer zu tief sinkt, verlässt die Gruppe für den Rest des Spiels. Das stärke die Immersion, aber **„the gift portion weakens this effect“**.
- Ikonische Geschenke wie Alistairs Amulett lösen ein eigenes Gespräch aus und stärken die Immersion. Generische Geschenke dagegen „only serve to raise approval without adding further narrative significance“.
- Begleiter lassen sich „verhärten“: Eine persönliche Questline ändert die Persönlichkeit (Leliana).

[Suche, Steam]: Ein Spieler berichtet, dass zwei billige Geschenke die Zustimmung fast maximierten. Eine Community-Formel beschreibt abnehmenden Ertrag pro weiterem Geschenk.

**Dragon Age II (2011)**

[Suche: Wikipedia, Destructoid, Interviews]

- Die Freundschafts-/Rivalitätsleiste belohnt *beide* Enden mit eigenen Boni, und eine Romanze ist auch auf dem Rivalitätspfad möglich.
- Mike Laidlaw: „torpedo the concept of ‚negative‘“.
- David Gaider: Die Leiste sei „expressive, not something that a player needs to fill up“. Rückblickend sei das System den Spielern schlecht kommuniziert worden.
- Destructoid kritisierte, die Mechanik nehme den Beziehungen Spannung.

**Kindness Coins**

**Quelle:** M. Clough, GDC 2022, berichtet von Game Developer (22.3.2022), https://www.gamedeveloper.com/marketing/old-school-romance-mechanics-sell-players-characters-and-game-developers-short [abgerufen].

Clough kritisiert das „Kindness Coins“-Modell (Gefallen, Komplimente, Geschenke gegen Zuneigung):

- Es ist transaktional und macht NPCs zu „vending machines“.
- Alle Figuren durchlaufen dieselbe emotionale Progression.
- Es verwechselt Respekt oder Dankbarkeit mit romantischem Interesse.

Ihre Alternative, „chemistry card tower/casino“: Anziehung entsteht dadurch, „being the right kind of person“ zu sein, dazu kommt Zufall, und eine Figur darf auch gar nicht reagieren. Sie räumt ein, dass das einfache Modell leicht zu bauen ist.

**Prinzipien (eigene Ableitung):**

1. **Keine Währung für Zuneigung.** Gaben wirken nur, wenn sie eine konkrete, persönliche Geschichte tragen (ein Thread des NPC), dann aber stark.
2. **Beide Pole gültig.** Ein Begleiter, der den SC respektiert, aber nicht mag, ist ein stabiler, interessanter Zustand.
3. **Respekt, Zuneigung und Romantik sind getrennte Dimensionen** (vgl. 6.4).
4. **Persönliche Questlines als Ort für Persönlichkeitswandel** (DA:O „hardening“), passend zu Avereths Ankerbuchung: Ein Anker kann sich nur über einen erzählten Wendepunkt verschieben.

**Nicht übertragen, weil:** Eine sichtbare Leiste mit Pol-Boni ist eine Skala. Gaiders eigene Einschätzung zeigt außerdem, dass selbst ein „expressiver“ Balken als Ziel zum Auffüllen gelesen wird.

### 4.4 Mass Effect 2 (BioWare, 2010): Loyalitätsmissionen

**Quellen:** [Suche: GameSpot-Interview mit Mac Walters, TheGamer, Wikipedia „Suicide Mission“]

- Das Spiel wurde laut Autor Brian Kindregan *um* die finale Suicide Mission herum gebaut. Der Loop lautet: Team rekrutieren, Loyalität gewinnen, finale Mission.
- Jede Figur hat eine Rekrutierungs- und eine Loyalitätsmission. Loyalität erhöht die Überlebenschance im Finale.
- ME3 ließ Loyalitätsmissionen weg, Andromeda brachte sie zurück.

**Prinzip (eigene Ableitung):** Bindung entsteht über ein **persönliches Anliegen**, das der Spieler aktiv mitlöst, und hat eine späte, spürbare Konsequenz, ganz ohne Punkte. Für Avereth heißt das: Jeder Begleiter hat einen eigenen Thread (Schuld, Suche, Feind). Dessen gebuchter Zustand begründet Bleiben, Einsatz oder Gehen.

### 4.5 Disco Elysium (ZA/UM, 2019): Kim Kitsuragi

**Quelle:** Wikipedia „Kim Kitsuragi“, https://en.wikipedia.org/wiki/Kim_Kitsuragi [abgerufen]. Das ist eine Sekundärquelle, die PC Gamer (Morton), Wired (Russell) und Fachliteratur zitiert.

**Belegte Aussagen:**

- **Kein Charakterbogen.** Kims Attribute und Überzeugungen wurden diskutiert, aber nie implementiert. Kurvitz nahm an, Kim hätte hohe Volition und weiche deshalb persönlichen Fragen aus.
- **Reaktionen statt Werte.**
  - Kim billigt kluge Theorien und reagiert deadpan auf Fehler.
  - Seine Eigenschaften zeigen sich nach und nach in optionalen Interaktionen; Persönliches teilt er nur in bestimmten Situationen.
  - Das Team vermied bewusst die Konvention, alle Dialogoptionen abgrasen zu können.
- **Design-Intention.**
  - Kurvitz wollte Kollegen, die „remember every embarrassing thing you said last night“.
  - Kim findet den SC amüsant und gibt ihm manchmal gegen besseres Wissen nach („warmth“).
  - Kurvitz nennt ihn eine „systemic metaphor“ für das Spiel.
- **Forschung.**
  - Klimczyk (Cyberpsychology, 2023, qualitativ): Viele Spieler wollten sich Kims Anerkennung verdienen und berichteten von persönlichem Wachstum und Melancholie nach dem Spiel.
  - Stone (DiGRA 2023): Kims Billigung wirkt als **moralischer Anker**.
  - Taylor-Giles (2022): Seine Reaktionen liefern zugleich Charakter und Spielfeedback.

**Prinzipien (eigene Ableitung):**

- Ein Begleiter **ohne sichtbare Werte** kann der wirksamste sein, wenn seine Reaktionen knapp, konsistent und als Feedback lesbar sind. Das bestätigt Avereths Ansatz direkt.
- Konkret:
  1. wenige, klar erkennbare Anker (Kim: sachlich, trocken, prinzipientreu);
  2. Reaktionen als kurze Einwürfe statt Monologe;
  3. Persönliches nur bei gebuchten Anlässen, also kein „Alles erfragen“;
  4. eine gelegentliche, gebuchte Ausnahme von seiner Regel („gibt nach, weil er dich mag“) als Wärmesignal.

**Grenze:** Kim ist vollständig handgeschrieben, mit enormem Textvolumen. Die Wirkung beruht auf Autorenqualität, nicht auf einem System.

### 4.6 Pillars of Eternity II: Deadfire (Obsidian, 2018)

**Quellen:**

- [Suche: Fan-Wiki-Snippets, PCGamesN, TechRaptor, Obsidian-Fig-Update via RPG Codex]
- RPGSite-Bericht [abgerufen]

**Belegte Aussagen:**

- Das Beziehungssystem war ein Crowdfunding-Stretch-Goal (3 Mio. USD).
- Begleiter haben Haltungen zum Watcher *und zueinander*. Laut einem Wiki-Snippet werden bei themenbezogenen Gesprächsereignissen alle aktiven Partymitglieder auf Reaktivität „gepollt“.
- Begleiter haben auch Haltungen zu Fraktionen, was zu Konfrontation oder Austritt führen kann.
- Beziehungen entwickeln sich laut Obsidian über „subtle actions“. Beispiel: Wer Tiere quält, verärgert einen tierlieben Begleiter (RPGSite).
- Die Entwickler betonten, dass Romanze nur ein Ausgang unter anderen ist (Kameradschaft, Rivalität, Hass).
- **Kritik:** TechRaptor schrieb, die Reaktivität gehe „hardly ever … beyond acknowledging your choices“. Steam-Threads äußern Unzufriedenheit.

**Prinzip und Warnung (eigene Ableitung):** Breite Reaktivität ohne Folgen wirkt wie bloße Kenntnisnahme. Besser sind weniger, aber folgenreiche Reaktionen, die einen Thread oder eine Haltung buchen.

### 4.7 Darkest Dungeon (Red Hook, 2016)

**Quelle:** C. Bourassa, T. Sigman, „Game Design Deep Dive: Darkest Dungeon's Affliction System“, Game Developer 2015, https://www.gamedeveloper.com/design/game-design-deep-dive-i-darkest-dungeon-s-i-affliction-system [abgerufen].

**Belegte Mechanik:**

- **Ziel:** „capture the human response to stress“. Der Spieler soll Truppführer sein, nicht totaler Kontrolleur.
- **Sichtbarer Stress:** Der Stress ist als Zahl sichtbar. Das war eine bewusste Umentscheidung: Ursprünglich war Opazität geplant, aber Zahlen gaben klares Feedback.
- **Bruchpunkt bei 100:** Dann folgt ein Check, und eine Affliction ist „common“. Afflictions bedeuten Eigenhandeln: Schatz nehmen, Heilung verweigern, nicht angreifen. Selten tritt stattdessen eine Virtue ein.
- **Barks** kündigen Verhalten an. Afflictions sind bewusst nicht vollständig dokumentiert, Spieler lernen sie durch Beobachtung.
- **Affliction History:** Helden verfallen tendenziell immer wieder denselben Afflictions, und daraus entstehen individuelle Geschichten.
- **Quirks:** dauerhafte Eigenheiten, teils im Sanatorium entfernbar.
- **Laut Talk-Bericht** hat sich das System im Early Access kaum verändert, und die Inspiration war „human experience“ (Band of Brothers) [Suche, PC Gamer].

**Prinzipien (eigene Ableitung):**

1. **Konsistenz im Bruch.** Jede Figur zerbricht auf *ihre* Weise. Gebuchte Brüche wiederholen ein Muster, das am Anker hängt.
2. **Eigenwille als Feature, mit Vorankündigung.** Ein Begleiter darf verweigern oder ausweichen, aber erzählerisch angekündigt. Den SC steuert er nie.
3. **Lernen durch Beobachtung statt Tabelle.**

**Nicht übertragen, weil:** Die sichtbare Stressleiste ist eine Skala. Den Spieler-Wunsch nach Feedback, der Red Hook zur Sichtbarkeit bewog, muss Avereth anders erfüllen: über erzählte Anzeichen und, falls nötig, ein kategoriales Journal.

### 4.8 XCOM 2: War of the Chosen (Firaxis, 2017): Soldier Bonds

**Quellen:** [Suche: Gamepressure-Guide, PCGamesN, Feral-Handbuch-Eintrag]

- Jedes Soldatenpaar erhält bei der Erzeugung eine Kompatibilität, die durch gemeinsame Missionen und Rettungen wächst.
- Bonds haben drei Stufen mit Kampfeffekten.
- Stirbt ein Partner, leidet der Überlebende unter Mali, kann später aber einen neuen Bond eingehen.
- Ein Blog nennt das System „promising but underdelivering“.

**Prinzip (eigene Ableitung):** Bindung zwischen Begleitern entsteht aus *gemeinsam Erlebtem*. In Avereth würde der Extractor gebuchte gemeinsame Gefahr oder Rettung als Begleiter-Begleiter-Erinnerung festhalten. Eine Kompatibilitätszahl braucht es dafür nicht.

### 4.9 Mount & Blade: Warband / Kenshi

**Quellen:** [Suche: Fan-Wiki-Diskussion, Steam-Foren; anekdotisch]

- Warband-Gefährten haben Persönlichkeiten, beschweren sich über Handlungen (etwa Dorfplünderung) und übereinander und gehen bei schlechter Moral.
- Spieler berichten, dass regelmäßig Wein (+30 Moral) oder Feste die Beschwerden stoppen.
- Es existieren mehrere Mods und Tweaks, nur um die Beschwerden abzuschalten.

**Kenshi:** Ich habe keine verlässliche Quelle zu Austritts- oder Persönlichkeitsmechaniken gefunden; nicht bewertet.

**Negativlehre (eigene Ableitung):**

- Wenn Beschwerden über eine Ressource „wegkaufbar“ sind, werden sie zur Nervensäge statt zur Figurenzeichnung, und Spieler modden sie weg.
- Beschwerden brauchen inhaltlichen Bezug, Abwechslung und Lösungswege, die eine Handlung oder Entscheidung verlangen statt einer Ressource.

### 4.10 Synthese Begleiter (eigene Ableitung)

Die erfolgreichsten Begleiterdesigns teilen drei Dinge:

1. **Eigene Werte**, an denen sie Spielerhandlungen messen (BG, DA:O, Pillars).
2. **Ein persönliches Anliegen**, über das Bindung entsteht (ME2, DA:O-Quests).
3. **Knappe, konsistente Reaktionen**, die als Feedback lesbar sind (Disco Elysium).

Problematisch sind:

- Währungen für Zuneigung (Geschenke, Kindness Coins);
- sichtbare Pflegebalken;
- Reaktivität ohne Folgen.

---

## 5. LLM-Gedächtnis, Retrieval, Persona-Konsistenz und LLM-NPCs in Spielen

### 5.1 Generative Agents (Park et al. 2023)

**Quelle:** J. S. Park, J. C. O'Brien, C. J. Cai, M. R. Morris, P. Liang, M. S. Bernstein, „Generative Agents: Interactive Simulacra of Human Behavior“, arXiv 2304.03442. Volltext über ar5iv [abgerufen]. Die Veröffentlichung auf der UIST 2023 ist [Gedächtnis, unverifiziert].

**Belegte Architektur:**

- **Memory Stream:** Alle Erfahrungen werden als natürlichsprachliche Einträge gespeichert.
- **Retrieval-Score.** Er ist die gewichtete Summe aus Recency, Importance und Relevance. Alle drei werden min-max-normalisiert, und alle Gewichte α sind 1.
  - **Recency:** exponentieller Verfall seit dem letzten *Abruf*, Faktor **0,995 pro Spielstunde**.
  - **Importance:** Das LLM bewertet jede Erinnerung beim Anlegen auf einer Skala von 1 bis 10 (Zimmer aufräumen = 2, den Schwarm um ein Date bitten = 8).
  - **Relevance:** Kosinus-Ähnlichkeit der Embeddings.
- **Reflexion.**
  - Sie wird ausgelöst, wenn die Summe der Importance neuer Ereignisse **150** übersteigt; in der Praxis passierte das 2–3-mal pro Spieltag.
  - Ablauf: Aus den 100 jüngsten Erinnerungen werden 3 Fragen erzeugt, dazu wird Retrieval gemacht, und es entstehen 5 Einsichten **mit Belegzeigern** („because of 1, 5, 3“).
  - Reflexionen können auf Reflexionen aufbauen (Bäume).
- **Planung:** Ein Tagesplan aus 5–8 Blöcken wird in Stunden und dann in 5–15-Minuten-Aktionen zerlegt. Bei relevanten Beobachtungen wird neu geplant.

**Belegte Ergebnisse:**

- **Interview-Evaluation** mit 100 Teilnehmenden, ausgewertet als TrueSkill:

  | Bedingung | TrueSkill μ |
  |---|---|
  | volle Architektur | 29,89 |
  | ohne Reflexion | 26,88 |
  | ohne Reflexion und Planung | 25,64 |
  | menschliche Crowdworker | 22,95 |
  | ohne Gedächtnis, Planung, Reflexion | 21,21 |

  Kruskal-Wallis H(4) = 150,29, p < 0,001; Cohen's d = 8,16 zwischen voller Architektur und Baseline.
- **Emergenz nach zwei Spieltagen:**
  - Die Party-Information verbreitete sich von 4 % auf 52 % der Agenten.
  - Die Netzwerkdichte stieg von 0,167 auf 0,74.
  - 1,3 % der Beziehungsantworten waren halluziniert (6 von 453).
  - 5 von 12 Eingeladenen kamen zur Party.

**Belegte Grenzen (aus dem Paper selbst):**

- **Retrieval-Fehler:** Agenten rufen unvollständige Fragmente ab. Tom erinnerte den Party-Plan, aber nicht, dass die Party stattfand.
- **Ausschmückung:** Isabella erfand, Sam werde „morgen eine Ankündigung machen“. Weltwissen floss ein („Wealth of Nations“).
- **Zu formell** („overly formal“) und **zu kooperativ**: Isabella lehnte Vorschläge selten ab, und ihre Interessen drifteten zu denen anderer. Die Autoren vermuten Instruction Tuning als Ursache.
- **Norm- und Ortsfehler:** Mittagessen in der Bar, Geschäfte nach Ladenschluss betreten.
- **Kosten:** Die Zwei-Tage-Simulation von 25 Agenten war „costing thousands of dollars in token credits and taking multiple days to complete“. Die Entwicklung der Architektur dauerte „roughly a year“.

**Kritische Einordnung (eigene Ableitung):** Die Evaluation misst Glaubwürdigkeit in Interviews, nicht Spielspaß oder Langzeitkohärenz in echtem Spiel.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Die Score-Formel ohne LLM-Kosten übernehmen.**
   - Importance = die vom Extractor ohnehin gebuchte Salienz.
   - Recency = Spielzeit bzw. Anzahl Begegnungen seit dem letzten Abruf. Dass der Verfall „seit letztem Abruf“ zählt, ist sinnvoll, weil Erwähntes frisch bleibt.
   - Relevance = deterministische Schlüssel (gleicher Ort, beteiligte Personen, offener Thread, Event-Label). Embeddings bleiben optional.
2. **Reflexion mit Belegzeigern** entspricht Avereths Ankerbuchung „aus gezeigtem Verhalten“. Jede Anker- oder Haltungsbuchung sollte die Event-IDs tragen, die sie begründen. Das hilft beim Debuggen und gegen Halluzinationen.
3. **Over-cooperation ist ein dokumentierter Basistrend.** NPC-Prompts brauchen explizite Gegeninteressen und Ablehnungsmöglichkeiten, und zwar als Engine-Entscheidung (vgl. 5.6).

**Nicht übertragen, weil:**

- Tagesplanung und Dauersimulation aller NPCs sind ausgeschlossen und kostentreibend.
- Reflexion pro NPC per Schwellwert verursacht zusätzliche Calls. Falls Reflexion überhaupt nötig ist, gehört sie gebündelt an Rast- oder Kapitelgrenzen (vgl. Wildermyth-Intervalle), nicht in den Zug.

### 5.2 MemGPT / Letta

**Quelle:** C. Packer et al., „MemGPT: Towards LLMs as Operating Systems“, arXiv 2310.08560, HTML-Volltext [abgerufen]. Dass Letta das Nachfolgeprojekt bzw. die Firma ist, ist [Gedächtnis, unverifiziert].

**Belegte Architektur:**

- **Hauptkontext:** System-Instruktionen (nur lesbar), Working Context (lesen und schreiben) und eine FIFO-Queue mit rekursiver Zusammenfassung der verdrängten Nachrichten.
- **Externe Speicher:** Recall Storage (komplette Historie) und Archival Storage (Vektor-DB).
- **Speicherdruck:** Bei etwa 70 % Kontextauslastung kommt eine Warnung, bei 100 % ein Flush.
- **Selbstverwaltung:** Das LLM verwaltet sein Gedächtnis selbst per Function Calls; `request_heartbeat` erlaubt Ketten mehrerer Calls.

**Belegte Ergebnisse:**

- Deep Memory Retrieval: GPT-4 steigt von 32,1 % auf 92,5 %, GPT-4 Turbo von 35,3 % auf 93,4 %, GPT-3.5 von 38,7 % auf 66,9 %.

**Belegte Grenzen:**

- Die Leistung hängt an der Function-Calling-Fähigkeit des Modells; GPT-3.5 schwächelte.
- MemGPT brach das Paging teils vorzeitig ab.
- Das Embedding-Retrieval ist unvollkommen.
- Kosten werden nicht als Limitation diskutiert. Meine Anmerkung: Jede Selbstedition ist ein zusätzlicher Modellschritt.

**Prinzip (eigene Ableitung):** Die Trennung zwischen „immer im Prompt“ (Kernblock: Anker, Haltung, offene Threads) und „nur bei Bedarf“ (Erinnerungsarchiv) ist richtig. Die *Verwaltung* sollte aber die Engine übernehmen, nicht das LLM.

**Nicht übertragen, weil:** Selbst-editierendes Gedächtnis über Function-Call-Ketten bedeutet zusätzliche Calls pro Zug und zusätzliche Fehlerquellen.

### 5.3 Reflexion (Shinn et al. 2023)

**Quelle:** N. Shinn et al., arXiv 2303.11366 [abgerufen, nur Abstract].

- Verbale Selbstreflexion nach Aufgaben-Feedback wird in einem episodischen Puffer gespeichert; es gibt kein Weight-Update.
- HumanEval pass@1: 91 % gegenüber 80 % (GPT-4).

**Übertragbarkeit:** gering. Der Ansatz ist für Agenten mit Erfolgssignal gedacht. Allenfalls denkbar ist ein Fehlerprotokoll für den Extractor, etwa „häufige Fehlbuchungen“, als statischer Prompt-Hinweis ohne zusätzliche Calls.

### 5.4 Langzeit-Dialoggedächtnis: MSC und LoCoMo

**MSC**

**Quelle:** J. Xu, A. Szlam, J. Weston, „Beyond Goldfish Memory: Long-Term Open-Domain Conversation“, arXiv 2107.07567 [abgerufen, nur Abstract]. Die Veröffentlichung auf der ACL 2022 ist [Gedächtnis, unverifiziert].

- Ein menschlicher Mehrsitzungs-Datensatz.
- Bestehende Modelle schneiden im Langzeitsetting schlecht ab.
- Retrieval-augmentierte und Zusammenfassen-und-Erinnern-Methoden übertreffen Standard-Encoder-Decoder-Modelle.

**LoCoMo**

**Quelle:** A. Maharana et al., „Evaluating Very Long-Term Conversational Memory of LLM Agents“, arXiv 2402.17753, HTML-Volltext [abgerufen]. Die Veröffentlichung auf der ACL 2024 ist [Gedächtnis, unverifiziert].

- **Datensatz:** etwa 300 Turns und etwa 9.000 Tokens über bis zu 35 Sitzungen.
- **QA-F1 gesamt:** Mensch 87,9; bestes Long-Context-Modell (GPT-3.5-turbo-16K) 37,8; bestes RAG 41,4 (Top-5-„Observations“).
- **Zeitliches Schließen:** Mensch 92,6, bestes Modell 26,2.
- **Adversariale Fragen:** GPT-3.5-turbo-16K fällt bei vollem 16K-Kontext auf **2,1 F1**. Die Autoren schreiben, LLMs „can be easily misled into generating hallucinations when they are subjected to long contexts“.
- **Retrieval-Einheit:**

  | Einheit | F1 |
  |---|---|
  | Observations (Aussagen über Sprecher), Top-5 | 41,4 |
  | Observations, Top-10 | 38,8 |
  | Rohdialog, Top-50 | 34,8 |
  | Session-Summaries, Top-5 | 32,5 |

  Summaries verlieren Information. Mehr Observations verschlechtern das Ergebnis (Signal-Rausch-Verhältnis).
- **Event-Zusammenfassung:** Long-Context-Modelle schnitten schlechter ab als die 4K-Basis. Typische Fehler:
  - fehlende kausale und zeitliche Verknüpfungen;
  - Halluzination;
  - missverstandener Sarkasmus;
  - **falsche Sprecherzuordnung**;
  - Triviales wird als bedeutsam eingestuft.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Erinnerungen als atomare Aussagen speichern.** Avereths Buchung von Erinnerungen als Assertions („Mara sah, wie SC den Wächter bestach“) ist durch LoCoMo gestützt. Die Einträge sollten nicht zu Zusammenfassungen verschmolzen werden.
2. **Wenig abrufen:** höchstens 5 Erinnerungen pro NPC und Szene.
3. **Datum, Reihenfolge und Sprecher explizit setzen.** Die Engine liefert diese Angaben als Felder, denn Modelle sind bei Zeit und Sprecherzuordnung schwach.
4. **Lange Kontexte erhöhen Halluzinationen.** Das spricht für kurze, kuratierte Narrator-Prompts.

**Einschränkung:** Die gemessenen Modelle stammen aus 2023/24. Heutige Modelle dürften absolut besser abschneiden. Ob die Richtung (Observations schlagen Summaries, wenig schlägt viel) noch gilt, habe ich nicht geprüft; ich halte sie für plausibel.

### 5.5 „Lost in the Middle“ (Liu et al.)

**Quelle:** N. F. Liu et al., „Lost in the Middle: How Language Models Use Long Contexts“, arXiv 2307.03172 [abgerufen: Abstract und ar5iv-Volltext]; laut arXiv in TACL angenommen.

- **U-förmige Leistungskurve:** Relevante Information am Anfang oder Ende wird am besten genutzt.
- **Zahlen für GPT-3.5-Turbo bei 20 Dokumenten:** 75,8 % bei Position 0, 53,8 % in der Mitte. Das liegt **unter dem Closed-Book-Wert von 56,1 %**: Mit den Dokumenten war das Modell also schlechter als ohne.
- **Modelle mit erweitertem Kontext** nutzen den Kontext nicht besser („not necessarily better at using input context“).

**Prinzip (eigene Ableitung):**

- Kritische, unveränderliche Fakten gehören an den Anfang (Systemteil) oder ans Ende (direkt vor der Generierungsanweisung) des Narrator-Prompts: Wer ist anwesend, was weiß der NPC (nicht), aktuelle Haltung, offener Thread, Anker.
- Lange Rohverläufe gehören nicht in die Mitte.

### 5.6 Persona-Konsistenz, Drift und Sykophanz

- **PersonaChat.** S. Zhang et al. 2018, arXiv 1801.07243 [abgerufen, Abstract]; ACL 2018 ist [Gedächtnis, unverifiziert].
  - Die Konditionierung auf wenige Profilsätze verbessert Dialoge (gemessen an Next-Utterance-Prediction).
  - Motivation war, dass Chit-Chat-Modelle keine konsistente Persönlichkeit haben.
- **Instruction/Persona Drift.** K. Li et al., „Measuring and Controlling Instruction (In)Stability in Language Model Dialogs“, COLM 2024, arXiv 2402.10962 [abgerufen, Abstract].
  - In Self-Chats mit LLaMA2-70B-chat und GPT-3.5 trat **signifikante Drift innerhalb von 8 Runden** auf.
  - Ursache ist der Attention-Verfall auf den Systemprompt.
  - Als Gegenmittel schlagen die Autoren split-softmax vor.
- **SimulateBench.** Y. Xiao et al. 2023, arXiv 2312.17115 [abgerufen, Abstract].
  - 65 Profile, 8.400 Fragen, 10 LLMs.
  - LLMs „struggle to align their behaviors with assigned characters“ und sind anfällig für Perturbationen.
- **PersonaGym.** V. Samuel et al. 2024, EMNLP Findings 2025, arXiv 2407.18416 [abgerufen, Abstract].
  - 200 Personas, 10.000 Fragen, 10 LLMs.
  - GPT-4.1 erreichte denselben PersonaScore wie LLaMA-3-8b: „increased model size and complexity do not necessarily enhance persona agent capabilities“.
- **Sykophanz.** M. Sharma et al., „Towards Understanding Sycophancy in Language Models“, arXiv 2310.13548 [abgerufen, Abstract]; ICLR 2024 ist [Gedächtnis, unverifiziert].
  - Fünf aktuelle Assistenten zeigten Sykophanz.
  - Präferenzdaten bevorzugen Antworten, die der Meinung des Nutzers entsprechen.
  - Die Optimierung gegen Präferenzmodelle opfert teils Wahrhaftigkeit.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Anker kurz halten und pro Zug nah an der Generierung wiederholen.** Wenige Anker in einer Zeile wirken besser gegen Drift als ein einmaliger, langer Systemprompt; PersonaChat zeigt, dass wenige Profilsätze schon tragen.
2. **Ablehnung, Täuschung und Gehen entscheidet die Engine** (bzw. eine Regel über gebuchte Interessen, Haltung und Threads). Der Narrator erhält die Anweisung „NPC lehnt ab, Grund: …“. Ohne das ist das Modell systematisch zum Spieler hin verzerrt (Sykophanz, Over-cooperation in Generative Agents, Agreeability in Vaudeville).
3. **Ein größeres Modell löst Persona-Treue nicht automatisch.** Struktur (Anker, Engine-Vorgaben) wirkt stärker als Modellwahl.

### 5.7 Kosten agentischer Simulation: Lyfe Agents

**Quelle:** Z. Kaiya et al., „Lyfe Agents: Generative agents for low-cost real-time social interactions“, arXiv 2310.02172 [abgerufen, nur Abstract].

- Die Techniken: Option-Action-Framework, asynchrones Self-Monitoring und ein Summarize-and-Forget-Gedächtnis.
- Die Autoren beanspruchen „a computational cost 10-100 times lower than existing alternatives“.

**Einordnung (eigene Ableitung):** Die Kosten sind das zentrale Problem agentischer NPC-Simulation, und ganze Forschungsarbeiten bekämpfen nur sie. Avereth umgeht das Problem durch sein Design (Engine plus zwei Calls pro Zug), statt es zu optimieren.

### 5.8 LLM-NPCs in Spielen: Erfahrungen, darunter negative

**(a) Vaudeville (Bumblebee, 2023)**

**Quelle:** S. R. Cox, W. T. Ooi, „Conversational Interactions with NPCs in LLM-Driven Gaming: Guidelines from a Content Analysis of Player Feedback“, CONVERSATIONS 2023 (Springer LNCS), Preprint https://www.samcox.eu/files/CONVERSATIONS'23%20Paper.pdf [abgerufen, Volltext]. Methode: thematische Analyse von 132 Steam-Reviews, 30 Antwortkommentaren und Discord-Verläufen (August bis September 2023).

- **Positiv:** offene, unbegrenzte Gespräche, Immersion, „Natürlichkeit“, eigene Persönlichkeiten, Wiederspielwert.
- **Negativ:**
  - **Halluzinationen:** inkonsistente Daten; erfundene Figuren und Orte, die nicht existieren, mit Verwirrung auf Discord; selbst Autoritätsfiguren widersprachen sich.
  - **Kein Gedächtnis zwischen Gesprächssitzungen:** „play detective and also play AI detective“.
  - **NPCs lügen trotz Beweisen weiter** oder widersprechen sich und „gaslighten“: „…they're like ‚No you are mistaken. It was always B.‘“
  - **Weitschweifig und „poetisch“.**
  - **Hohe Zustimmungsbereitschaft:** Spieler pflanzen Unwahrheiten ein, versehentlich oder absichtlich.
  - **Spieler setzen Gespräche zurück**, um Antworten zu verifizieren oder auszunutzen.
- **Leitlinien der Autoren:**
  - konsistente Informationen;
  - **unveränderliche Kerninformationen** (Namen, Zeit, Wetter, Plot-Fakten);
  - kontextgerechte, erwartbare „Halluzinationen“ statt Weltwissens-Ausbrüchen;
  - keine erfundenen spielrelevanten Entitäten;
  - **moderierte Zustimmungsbereitschaft**;
  - frühere Gespräche anerkennen, sowohl dass sie stattfanden als auch was gesagt wurde;
  - Zurücksetzen ermöglichen;
  - Länge moderieren.

[Suche]: Die Steam-Wertung war „Mixed“ (etwa 255–269 Reviews), Game8 vergab 40/100. Der Entwickler berichtet, die Kritik habe sich mit steigenden Erwartungen auf die Grenzen der KI verschoben.

**(b) Dejaboom! (Microsoft Research)**

**Quelle:** X. Peng et al., „Player-Driven Emergence in LLM-Driven Game Narrative“, arXiv 2404.17027 [abgerufen, HTML-Volltext].

- 28 Spieler, GPT-4-NPCs in einem TextWorld-Abenteuer.
- **40 %** waren von der Latenz frustriert (etwa 15 s), 10 % bemerkten Persona-Inkonsistenz, 10 % Wiederholungen.
- NPCs waren teils **zu freigiebig** (verrieten ungefragt zu viel), teils zu verschlossen. 14,28 % wünschten sich geheimnisvollere Figuren.
- Spieler erzeugten 53 emergente Handlungsknoten.

**(c) AI Dungeon (Latitude)**

**Quelle:** Help-Center „The Memory System“, https://help.aidungeon.com/faq/the-memory-system [abgerufen].

- Eine „Memory“ ist eine KI-Zusammenfassung von 6 Aktionen. Die Story Summary wird etwa alle 15 Aktionen aktualisiert und bei Bedarf rekomprimiert.
- Die Memory Bank arbeitet mit Embedding-Retrieval und Top-k. Die am wenigsten genutzten Einträge fallen heraus. Die Größe hängt vom Abo ab (25–400).
- Story Cards gelangen nur per Schlüsselwort-Trigger in den Kontext.
- **Eingeräumte Grenzen:**
  - Der Kontext sei „a real, unavoidable constraint“.
  - Bearbeitungen früherer Passagen aktualisieren die Summary nicht.
  - Eine Neuzusammenfassung ist durch Kosten begrenzt.
- [Suche, Reddit, anekdotisch]: Nutzer nennen das System „bad“.

**(d) Ubisoft NEO NPC (GDC 2024)**

**Quelle:** Game Developer, „How do Ubisoft's AI-driven NPCs handle dynamic player interactions?“ [abgerufen].

- Ein Prototyp mit Inworld und Nvidia.
- Die Narrative Director Virginie Mosser schreibt Hintergrund, Sprachmuster und emotionalen Fokus: „It takes a lot of content for them to be more coherent, to have a real personality and a real focus for emotion.“
- Es gibt mehrere Schichten von Guardrails: unsichere Eingaben, Themenfilter und „narrative controls“.
- Die dritte Demo-Szene nutzte einen klassischeren Dialogbaum.
- Es ist kein Ubisoft-Titel mit dieser Technik angekündigt.
- [Suche]: Ubisoft musste iterieren, damit Antworten nicht „robotic“ oder „boring“ wirken. The Verge nannte die Äußerungen (laut Futurism) „tinny and awkward“.

**(e) Where Winds Meet (2025)**

**Quelle:** PCGamesN, Stand 15.11.2025 [abgerufen]. Es ist ein Meinungsartikel.

- KI-Chatbot-NPCs, die Beziehungen beeinflussen.
- Kritik: ein „oddly specific yet hollow tone“ (Preview-Zitat), Bruch der historischen Immersion, „soulless husks“ (Autorenmeinung).
- Spieler nutzen die NPCs spielerisch-absurd (Rap-Battle, einen Koch zum Veganer bekehren).

**(f) Weitere Studien** [Suche]

- „Beyond Pre-Defined Scripts: Player Perceptions on Generative NPC Dialogues“ (ACM DL, Jahr unklar): quantitativ positiv, qualitativ „Repetitive or Identical Answers“.
- Eine VR-Sprachagenten-Studie (Taylor & Francis 2026, 48 Teilnehmende): Das häufigste Problem waren generische Nicht-Antworten („Sorry, I don't know about that!“).

**(g) 1001 Nights**

**Quelle:** Y. Sun et al., „Language as Reality“, AIIDE 2023, arXiv 2308.12915 [Suche]. Ein „AI-native“ Ko-Kreationsspiel mit LLM-König, also ein anderer Fokus (Spielmechanik aus Sprache, nicht NPC-Gedächtnis).

**Übertragbare Prinzipien (eigene Ableitung):**

- Die Leitlinien von Cox und Ooi passen fast eins zu eins auf Avereths Architektur:
  - Die Engine-Fakten *sind* die unveränderlichen Kerninformationen.
  - Bezeugte Erinnerungen *sind* das Sitzungsgedächtnis.
  - Re-Encounter-Karten setzen „frühere Begegnung anerkennen“ um.
- Ergänzen sollte Avereth:
  - Eine **Halluzinations-Sperrliste**: Der Narrator darf keine neuen benannten, spielrelevanten Entitäten einführen, die der Extractor dann als Fakt bucht. Neue Entitäten werden als „Erzähldetail, nicht interaktiv“ markiert oder von der Engine freigegeben.
  - **Täuschung als Engine-Fakt:** „NPC lügt über X, Wahrheit Y“. So bleibt die Lüge konsistent statt zu gaslighten.
  - **Längenbudget** für NPC-Repliken.
  - **Wiederholungsschutz** (Ruskin-Writebacks).
- Die Latenz (Dejaboom: 40 %) spricht gegen zusätzliche serielle Calls pro Zug.

---

## 6. Beziehungsmodellierung in der Forschung

### 6.1 Talk of the Town: beobachten, weitersagen, falsch erinnern, lügen

**Quelle:** J. Ryan, A. Summerville, M. Mateas, N. Wardrip-Fruin, „Toward Characters Who Observe, Tell, Misremember, and Lie“, AAAI/AIIDE Workshop Experimental AI in Games 2015, https://cdn.aaai.org/ojs/12825/12825-52-16341-1-2-20201228.pdf [abgerufen, Volltext].

**Belegte Mechanik:**

- **Wissen** ist eine Ontologie mentaler Modelle über Personen und Orte. Sie besteht aus „Belief Facets“ mit Wert, Vorgänger-Facet, Genauigkeit (wahr oder falsch gegenüber der Welt), einer Evidenzliste und einer Stärke (Summe der Evidenzstärken).
- **Neun Evidenztypen in vier Kategorien:**
  - *Entstehung:* Reflexion (über sich selbst), Beobachtung, Transferenz (Verwechslung ähnlicher Entitäten), Konfabulation, Lüge.
  - *Ausbreitung:* Aussage, Lauschen (mit fester Wahrscheinlichkeit).
  - *Verschlechterung:* Mutation. Sie hängt vom geerbten „Memory“-Attribut und vom Facettentyp ab (Aufenthaltsorte mutieren eher als Vornamen); die Mutationswahrscheinlichkeiten sind handgeschrieben, z. B. braun → schwarz eher als braun → weiß.
  - *Ende:* Vergessen.
- **Metadaten jeder Evidenz:** Quelle, Ort, Zeit und Stärke. Die Stärke hängt vom Typ ab (Mutation schwächer als Beobachtung) und **verfällt mit der Zeit**. Bei Aussagen hängt sie auch von der Affinität zur Quelle ab.
- **Salienz** bestimmt, was beobachtet, weitergegeben und vergessen wird. Gesprächsthemen sind die n salientesten Entitäten, wobei n von Beziehungsstärke und Extraversion abhängt.
- **Lügen** entstehen probabilistisch nach Affinität. Empfänger behandeln sie wie Aussagen; das System merkt sich die Wahrheit für die Nachbetrachtung.

**Übertragbare Prinzipien (eigene Ableitung):**

1. **Herkunft jeder Erinnerung buchen.** „Selbst gesehen“ gegenüber „gehört von X“, mit Ort und Zeit. Ein NPC darf falsch informiert sein, und ein Gerücht hat geringere Stärke als ein Augenzeugnis. Das ist eine Erweiterung von Avereths bezeugten Erinnerungen um den Typ „vom Hörensagen“, ohne Simulation: Es wird nur gebucht, wenn die Weitergabe erzählt wurde.
2. **Wahrheit getrennt von NPC-Glauben.** Die Engine kennt die Wahrheit, der NPC-Eintrag hält den Glauben. Täuschung und Irrtum werden so konsistent spielbar.
3. **Konfabulation oder Mutation nicht simulieren.** Bei LLMs entsteht sie ungewollt. Avereths Engine ist die Instanz, die das verhindert.

### 6.2 Bad News, Hennepin und die Kuratierung simulierter Welten

**Quellen:**

- B. Samuel, J. Ryan, A. Summerville, M. Mateas, N. Wardrip-Fruin, „Bad News: An Experiment in Computationally Assisted Performance“, ICIDS 2016, LNCS 10045, S. 108–120 [Suche]. Eine Live-Performance auf Basis einer Talk-of-the-Town-Simulation; IndieCade Audience Choice [Suche].
- J. Ryan, „Curating Simulated Storyworlds“, Dissertation, UC Santa Cruz 2018 [Suche]. Hennepin ist eine feinere Iteration von Talk of the Town mit 1–2 Tagen Laufzeit, die das Story Sifting automatisieren sollte; laut Dissertation war es damals in Arbeit.
- Emily Shorts Besprechung der Dissertation, https://emshort.blog/2019/05/21/curating-simulated-storyworlds-james-ryan/ [abgerufen]:
  - Simulationsoutput ist noch keine Geschichte („such material will almost always lack story structure“).
  - Ein Mensch oder ein zweites System muss Geschichten *kuratieren*.
  - Short ergänzt, dass gute Generatoren auch ineinandergreifende Systeme, Einsätze und Motive brauchen.

**Prinzip (eigene Ableitung):** Avereth ist bereits „kuratorisch“. Nur Erzähltes wird gebucht, und der Extractor ist der Sifter. Offscreen-Simulation erzeugt Masse ohne Struktur. Wichtiger ist, dass das Gebuchte Einsätze und Motive trägt: Threads und Interessen.

### 6.3 Gossamer: Klatsch-Simulation (Kreminski 2023)

**Quelle:** M. Kreminski, „Toward Better Gossip Simulation in Emergent Narrative Systems“, IEEE CoG 2023, https://mkremins.github.io/publications/Gossamer_CoG2023.pdf [abgerufen, Volltext].

**Belegte Inhalte:**

- **Vier Phasen:**
  - *Witness:* Wer sieht was, mit welcher Verzerrung und welcher Anfangsstärke?
  - *Reflection:* Erinnerungen werden zu „Mikrogeschichten“ verdichtet.
  - *Propagation:* Weitergabe mit Mutation.
  - *Decay:* Gewichte sinken, und unter einem Schwellwert werden Einträge **gelöscht**, damit Gedächtnisse nicht unbegrenzt wachsen.
- **Salienz als Vertrautheit:** die Zahl der Referenzen auf eine Entität im eigenen Gedächtnis, normiert.
- **Bewertung des LLM-Ansatzes von Park et al.:** Der Austausch zwischen Agenten übermittelt meist nur eine Aktion oder ein Urteil und hat keine narrative Form. Die Grenzen seien schwer zu beurteilen.
- **Vorschlag:** Mikrogeschichten mit Rollen-zu-Sympathie-Zuordnung.

**Übertragbare Prinzipien (eigene Ableitung):**

- **Salienz aus Referenzhäufigkeit** ist billig und deterministisch: Wie oft taucht die Entität in den Erinnerungen dieses NPC auf?
- **Decay mit Culling** begrenzt die Größe.
- **Weitergabe nur bei erzählter Begegnung**, gebucht als Mikrogeschichte mit Bewertung („hörte von Kael, dass du die Wache bestochen hast; findet das feige“). Das ist keine Simulation.

### 6.4 Mehrdimensionale Beziehungsmodelle: Synthese

**Belege:**

- **Dwarf Fortress** (3.1): Love/Hate, Trust, Fear, Respect und Loyalty sind getrennte Variablen; Trust startet aus der Persönlichkeit.
- **CiF/Prom Week** (3.6): gerichtete, asymmetrische Netzwerke (buddy, romance, cool), dazu Statuses und eine Ereignishistorie.
- **Versu** (3.6): Bewertungen nach Dimensionen (attractive, humour); Emotionen mit Ziel und Ursache.
- **Pillars II** (4.6) [Suche]: Haltungen zum Spieler *und* untereinander.
- **RimWorld** (3.2): eindimensional, aber aus nachvollziehbaren Komponenten zusammengesetzt.
- **Clough** (4.3): Respekt oder Dankbarkeit sind kein romantisches Interesse.

**Ableitung für Avereth (eigene Ableitung):**

- Die Haltung sollte nicht eine Achse sein. Wenige gerichtete Dimensionen genügen, etwa *Vertrauen* (verlässt sich auf den SC), *Zuneigung* (mag ihn), *Respekt oder Furcht* (nimmt ihn ernst) und optional *Verpflichtung* über Threads.
- Jede Dimension ist kategorial (z. B. „misstraut“, „neutral“, „vertraut“) und trägt einen Ursache-Verweis.
- Der Extractor bucht nur die Dimension, die die erzählte Szene explizit verändert hat. So entstehen Kombinationen wie „respektiert, mag aber nicht“ oder „mag, traut aber nicht“, die narrativ reich sind.

### 6.5 Ambivalenz

**Quelle:** B. N. Uchino, T. W. Smith, C. Berg, „Spousal relationship quality and cardiovascular risk: Dyadic perceptions of relationship ambivalence are associated with coronary calcification“, Psychological Science 25(4), 2014, 1037–1042, https://pmc.ncbi.nlm.nih.gov/articles/PMC3984367 [abgerufen].

- **„positivity and negativity are not opposites on the same scale“.** Eine Beziehung kann zugleich hilfreich und belastend sein; Uchino nennt das eine ambivalente Bindung.
- Ambivalente Bindungen seien „a common feature of most individuals' social networks“. In der Stichprobe wurden 70 % der Teilnehmenden von ihrem Ehepartner als ambivalent wahrgenommen.
- Das Modell geht auf Uchino et al. 2001 zurück [Suche]. Ambivalente Bindungen gelten als unvorhersehbar und deshalb stressreich [Suche].
- Die Studie ist querschnittlich; Kausalaussagen sind nicht möglich.

**Prinzip (eigene Ableitung):**

- Positive und negative Haltungsanteile getrennt buchen (oder über die Dimensionen in 6.4 abbilden), statt sie zu verrechnen. Ambivalenz ist bei langen Beziehungen der Normalfall, kein Inkonsistenzfehler.
- Der Narrator bekommt dann z. B. „Zuneigung: hoch (Rettung am Pass); Groll: offen (gebrochenes Versprechen, Thread #12)“ und kann beides gleichzeitig spielen.
- Ein Nebeneffekt: Ambivalente NPCs sind weniger sykophantisch.

### 6.6 Vergessen und Verfall

**Belege:**

- **Fading Affect Bias.** W. R. Walker, J. J. Skowronski, „The fading affect bias: But what the hell is it for?“, Applied Cognitive Psychology 23 (2009), 1122–1136 [Suche]. Der Affekt negativer autobiografischer Ereignisse verblasst schneller und stärker als der positiver.
- **Gegenbild aus Spielen und Forschung:**
  - DF-Grudges werden nie vergessen (3.1).
  - Das Nemesis-System lebt von langlebigem Groll (3.5).
  - „Bad is stronger than good“ (Baumeister et al. 2001) ist [Gedächtnis, unverifiziert].
- **Technische Verfallsmodelle:**
  - Generative Agents: 0,995 pro Spielstunde seit dem letzten Abruf (5.1).
  - RimWorld: feste Dauern und Stack-Multiplikatoren (3.2).
  - Talk of the Town: verfallende Evidenzstärke (6.1).
  - Gossamer: Gewichtsverfall mit Culling (6.3).
  - DF: Slot-Verdrängung und Jahrespromotion (3.1).
  - Sims 4: höchstens 4 Sentiments pro Paar [Suche] (3.4).
- Die Ebbinghaus-Vergessenskurve ist [Gedächtnis, unverifiziert].

**Ableitung (eigene Ableitung):**

- **Verfall des Affekts** von der **Persistenz des Faktums** trennen. Das gebuchte Ereignis bleibt, aber seine Salienz und Abrufwahrscheinlichkeit sinken mit Zeit und Nicht-Erwähnung. Recency zählt ab dem letzten Abruf, wie bei Generative Agents.
- **Alltagsärger verfällt, Kernverletzungen nicht.** Verrat, Tötung Nahestehender und Lebensrettung bekommen einen „Kern“-Status ohne Verfall (analog zum DF-Kerngedächtnis). Das verbindet den Fading Affect Bias (Alltag) mit dem Nemesis-Prinzip (Peak Anchors).
- **Verfall ist reine Engine-Arithmetik** und kostet 0 Calls.

---

## 7. Negative Befunde, konsolidiert

1. **Autonome generative Simulation ist teuer und macht Figuren fade.**
   - Generative Agents: zwei Spieltage mit 25 Agenten kosteten „thousands of dollars“ und mehrere Tage Rechenzeit. Die Agenten waren zu formell und zu kooperativ, hatten Retrieval-Lücken und schmückten aus (5.1).
   - Lyfe Agents existiert hauptsächlich, um diese Kosten um das 10- bis 100-Fache zu senken (5.7).
2. **Spielerkritik an LLM-NPCs ist konsistent.** Es geht um Halluzination, inkonsistente Fakten, fehlendes Gedächtnis zwischen Gesprächen, Gaslighting bei Konfrontation, Weitschweifigkeit, zu hohe Zustimmungsbereitschaft (Spieler injizieren Unwahrheiten), Reset-Exploits, Wiederholung, generische Nicht-Antworten, Latenz (40 % frustriert), zu freigiebige oder zu verschlossene NPCs und einen „hollow tone“.
   - Belege: Vaudeville bzw. Cox und Ooi 2023 (5.8a), Dejaboom 2024 (5.8b), NEO NPC (5.8d), Where Winds Meet (5.8e), ACM- und VR-Studien (5.8f).
3. **Lange Kontexte verschlechtern Nutzung und Wahrhaftigkeit.**
   - Lost in the Middle: Information in der Mitte ist schlechter als gar keine Dokumente (53,8 % gegenüber 56,1 % Closed-Book).
   - LoCoMo: adversariales F1 von 2,1 bei vollem 16K-Kontext; Zusammenfassungen verlieren Information (32,5 gegenüber 41,4 F1); mehr abgerufene Einträge verschlechtern das Ergebnis (5.4, 5.5).
4. **Persona-Treue ist fragil und tendiert zum Spieler.**
   - Instruction Drift innerhalb von 8 Runden (5.6).
   - SimulateBench und PersonaGym: Größe hilft nicht verlässlich.
   - Sykophanz ist ein generelles Merkmal RLHF-trainierter Modelle.
   - Bei Generative Agents nahm Isabella die Interessen anderer an.
5. **Transaktionale oder sichtbare Beziehungsmechaniken werden ausgenutzt oder banalisiert.**
   - DA:O: Geschenke „weaken“ das System, zwei billige Geschenke maxen fast die Zustimmung (4.3).
   - Kindness Coins machen NPCs zu Verkaufsautomaten (4.3).
   - Mount & Blade: Beschwerden werden mit Wein weggekauft oder weggemoddet (4.9).
   - The Sims: Leisten mit Verfall erzeugen Pflegeaufwand (3.4).
   - Gaider: Selbst ein „expressiver“ Balken wird als Ziel gelesen (4.3).
6. **Das Gegenextrem scheitert ebenfalls: vollständig verborgener Zustand.** Façade machte den Zustand bewusst nur über Gestik und Ton lesbar, und das Ergebnis war „very hard … to tell the state“ (3.6). Darkest Dungeon gab die geplante Opazität zugunsten sichtbarer Zahlen auf (4.7). Die Lehre: Unsichtbar ist nur dann gut, wenn Reaktionen klar, knapp und begründet sind (Kim, Versu).
7. **Feature-Creep in sozialen Systemen.**
   - Nemesis: Fraktions-, Moral- und Disziplinbalken wurden verworfen (3.5).
   - CK3: aufgeblähte Meinungsmodifikatoren (3.3).
   - Façade: 27 Beats in über drei Jahren (3.6).
   - Pillars II: Breite Reaktivität wirkte nur als „acknowledging“ (4.6).
8. **Out-of-character-Momente gelten selbst bei handgebauten prozeduralen Figuren als Hauptrisiko.** Das zeigen Wildermyths GDC-Abstract („breaches of trust, characters acting out of character, rage quits“, 1.4) und der Wildermyth-Ordering-Quirk.

---

## 8. Synthese: Prinzip → Beleg → Übertragbarkeit → Kostenwirkung

Kostenwirkung bezieht sich auf Avereth pro Zug.

- „0“ heißt: reine Engine-Logik, keine zusätzlichen LLM-Calls.
- „±Tokens“ heißt: Änderung der Prompt-Größe des bestehenden Narrator- oder Extractor-Calls.
- „+Call“ heißt: ein zusätzlicher Modellaufruf.

| # | Prinzip (eigene Ableitung) | Beleg | Übertragbarkeit | Kostenwirkung |
|---|---|---|---|---|
| 1 | Spezifischste passende Re-Encounter-Karte gewinnt (Salienz-Auswahl, Fallback-Kette, Parameterbindung) | Ruskin GDC 2012; Short 2016; Kreminski und Wardrip-Fruin 2018 | hoch | 0 Calls; senkt Tokens (nur Karte statt Akte) |
| 2 | Writebacks mit Ablaufzeit als Wiederholungsschutz („schon gesagt“) | Ruskin; Spielerkritik an Wiederholung (Dejaboom, ACM-Studie) | hoch | 0 Calls; wenige Tokens |
| 3 | Erinnerungen als atomare Aussagen mit Quelle, Ort, Zeit und Sprecher; höchstens 5 pro Szene abrufen | LoCoMo; Talk of the Town; Generative Agents | hoch | 0 Calls; senkt Tokens |
| 4 | Abruf-Score = Salienz + Recency (seit letztem Abruf) + deterministische Relevanz | Generative Agents (Formel, 0,995); Gossamer (Salienz als Vertrautheit) | hoch | 0 Calls (ohne Embeddings) |
| 5 | Begrenzte Slots pro NPC, Kategorie-Deduplikation, Kern-Erinnerungen ohne Verfall | Dwarf Fortress; Sims 4 Sentiments (max. 4); Gossamer-Culling | hoch | 0 Calls; deckelt Tokens dauerhaft |
| 6 | Haltung ist begründet: jede Buchung mit Ziel, Ursache-Event und Event-IDs | Versu (Emotion mit Ursache); RimWorld (Meinung aus datierten Erinnerungen); Generative Agents (Belegzeiger) | hoch | 0 Calls; wenige Tokens im Extractor-Schema |
| 7 | Mehrdimensionale, kategoriale Haltung (Vertrauen, Zuneigung, Respekt/Furcht) mit erlaubter Ambivalenz | DF (5 Variablen); CiF (gerichtete Netzwerke); Uchino 2014 | hoch | 0 Calls; wenige Tokens |
| 8 | Ablehnen, Täuschen und Gehen entscheidet die Engine (aus Interessen, Haltung, Threads); der Narrator führt aus | Sykophanz (Sharma 2023); Over-cooperation (Park 2023); Agreeability (Cox und Ooi) | hoch | 0 Calls; verhindert Fehlbuchungen |
| 9 | Unveränderliche Kernfakten; keine neuen spielrelevanten Entitäten ohne Engine-Freigabe; Lügen als Engine-Fakt (Wahrheit vs. Aussage) | Cox und Ooi (Leitlinien); Talk of the Town (Wahrheit getrennt vom Glauben) | hoch | 0 Calls; wenige Tokens |
| 10 | Kritische Fakten an Anfang oder Ende des Prompts; Anker kurz und pro Zug nah an der Generierung | Lost in the Middle; Instruction Drift (8 Runden); PersonaChat | hoch | ±0 (Umordnung) |
| 11 | Persönlichkeit über Sprecherwahl in Gruppenszenen | Wildermyth-Rollenaufruf; Ruskin (Coach gewinnt durch Spezifität) | hoch | 0 Calls |
| 12 | Wenige hochsaliente Peak Anchors (Niederlage, Rettung, Verrat) statt vieler kleiner Werte; sichtbare Spuren | Nemesis (De Plater, DICE 2015) | hoch | 0 Calls |
| 13 | Bindung über das persönliche Anliegen des Begleiters (Thread) statt über Geschenke oder Punkte | ME2-Loyalitätsmissionen; DA:O-Review (ikonische vs. generische Geschenke); Clough 2022 | hoch | 0 Calls (Thread-Logik) |
| 14 | Beide Pole gültig: Rivalität oder Respekt-ohne-Zuneigung als stabiler, interessanter Zustand | DA2 (Laidlaw, Gaider); Wildermyth-Rivalenbonus | hoch | 0 |
| 15 | Eskalationsstufen vor dem Bruch (Warnung, Ultimatum, Austritt mit Ausrüstung) als erzählte Thread-Zustände | BG3 (Warnungen bei −20/−40, Austritt bei −50); BG1/2 (Ruf) [Suche] | hoch (ohne Zahlen) | 0 Calls |
| 16 | Zeugenschaft als Bedingung für Reaktion und Erinnerung | BG3 „distance matters“; Talk of the Town (Beobachtung) | hoch | 0 |
| 17 | Handeln gegen die eigene Natur erzeugt gebuchte Spannung, die später ausbrechen kann; Muster im Bruch bleibt konsistent | CK3 Stress [Suche]; Darkest Dungeon (Affliction History) | mittel | 0 Calls; wenige Tokens |
| 18 | Kategoriale Journal-Einträge (Art und Ursache, keine Intensität) für Lesbarkeit | Wildermyth-Symbole; Versu-Feedback; Façade-Gegenbeispiel | mittel (Designentscheidung) | 0 Calls; UI-Aufwand |
| 19 | Begleiter-Begleiter-Bindung aus gebuchter gemeinsamer Gefahr oder Rettung | XCOM-2-Bonds [Suche]; Pillars II [Suche] | mittel | 0 Calls; wenige Tokens |
| 20 | Weitergabe von Erinnerungen (Gerüchte) nur bei erzählter Begegnung, als Mikrogeschichte mit Bewertung | Gossamer; Talk of the Town | mittel | 0 Calls (Extractor bucht ohnehin) |
| 21 | Ereignis-Labels mit Zeitfenster („grausam in den letzten N Tagen“) für Kartenauswahl und Referenzsätze | CiF-SFDB | mittel | 0 Calls; Extractor-Schema +1 Feld |
| 22 | Verdichtung oder Reflexion nur an Rast- oder Kapitelgrenzen, gebündelt | Wildermyth-Kapitel; DF-Jahrespromotion; Generative-Agents-Reflexion (Kostenargument) | mittel | +1 Call pro Rast (nicht pro Zug) |
| 23 | Verfall von Affekt getrennt von Fakt; Alltag verblasst, Kernverletzungen bleiben | Fading Affect Bias [Suche]; DF-Grudges; Nemesis | mittel | 0 |
| 24 | Beschwerden nur mit Inhalt und Handlungsausweg, nicht per Ressource „wegkaufbar“ | Mount & Blade [Suche]; DA:O-Geschenke | mittel | 0 |
| 25 | Selbst-editierendes LLM-Gedächtnis (Function-Call-Ketten) | MemGPT | gering | +n Calls pro Zug |
| 26 | Tagesplanung und Dauersimulation autonomer Agenten | Generative Agents; Versu strong autonomy | gering (Constraint) | sehr hoch |
| 27 | Sichtbare Zahlen- oder Balkenanzeige (Approval, Opinion, Stress) | BG3; RimWorld; Darkest Dungeon; Sims | gering (Constraint) | 0, aber Designverstoß |
| 28 | Verbale Selbstreflexion als Lernschleife | Reflexion (Shinn 2023) | gering | +1 Call |

---

## 9. Quellenverzeichnis nach Belegstatus

### 9.1 In dieser Sitzung abgerufen (Seite, PDF oder arXiv-Abstract/Volltext geöffnet)

**Wildermyth**

- https://wildermyth.com/wiki/Relationship
- https://wildermyth.com/wiki/Modding_Relationship_Points
- https://wildermyth.com/wiki/Personality
- https://gdcvault.com/play/1027614/Independent-Games-Summit-Session-Getting (nur Abstract)

**Storylets, QBN, Ruskin**

- https://emshort.blog/2019/11/29/storylets-you-want-them/
- https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/
- https://www.failbettergames.com/news/echo-bazaar-narrative-structures-part-two
- https://cdn.fastly.steamstatic.com/apps/valve/2012/GDC2012_Ruskin_Elan_DynamicDialog.pdf (Volltext per curl + pdftotext)
- https://www.blog.radiator.debacle.us/2012/07/rule-databases-for-contextual-narrative.html
- https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf

**Soziale Systeme**

- https://rimworldwiki.com/wiki/Opinion
- https://rimworldwiki.com/wiki/Social
- https://rimworldwiki.com/wiki/Thoughts/Memory_Social
- https://dwarffortresswiki.org/index.php/Memory_(thought) (per curl)
- https://dwarffortresswiki.org/index.php/Personality_facet (per curl)
- https://dwarffortresswiki.org/index.php/Relationship (per curl)
- https://dwarffortresswiki.org/index.php/DF2014:Personality_trait (kurze Übersichtsseite)
- https://gamesbeat.com/shadow-of-mordors-nemesis-system-draws-from-burnout-football-and-an-architecture-book/
- https://www.gameinformer.com/b/news/archive/2015/01/20/shadow-of-mordor-s-nemesis-system-was-once-a-bit-more-complicated.aspx
- https://kotaku.com/shadow-of-mordors-nemesis-system-couldve-been-way-more-1681120649
- https://cs.uky.edu/~sgware/reading/papers/mccoy2014cif.pdf (CiF, Volltext)
- https://www.cs.uky.edu/~sgware/reading/papers/evans2014versu.pdf (Versu, Volltext; enthält die Façade-Bilanz)

**Begleiter**

- https://bg3.wiki/wiki/Approval
- https://media.gdcvault.com/GDC2014/GameNarrativeReview/Truesdell_Zachary_DragonAgeOrigins.pdf
- https://www.gamedeveloper.com/marketing/old-school-romance-mechanics-sell-players-characters-and-game-developers-short
- https://en.wikipedia.org/wiki/Kim_Kitsuragi
- https://www.gamedeveloper.com/design/game-design-deep-dive-i-darkest-dungeon-s-i-affliction-system
- https://rpgsite.net/news/5303-obsidian-sheds-light-on-how-companion-relationships-will-work-in-pillars-of-eternity-ii-deadfire

**LLM-Forschung**

- https://arxiv.org/abs/2304.03442
- https://ar5iv.labs.arxiv.org/html/2304.03442 (Generative Agents, Volltext)
- https://arxiv.org/abs/2310.08560
- https://arxiv.org/html/2310.08560 (MemGPT, Volltext)
- https://arxiv.org/abs/2303.11366 (Reflexion, Abstract)
- https://arxiv.org/abs/2107.07567 (MSC, Abstract)
- https://arxiv.org/abs/2402.17753
- https://arxiv.org/html/2402.17753 (LoCoMo, Volltext)
- https://arxiv.org/abs/2307.03172
- https://ar5iv.labs.arxiv.org/html/2307.03172 (Lost in the Middle, Volltext)
- https://arxiv.org/abs/1801.07243 (PersonaChat, Abstract)
- https://arxiv.org/abs/2402.10962 (Instruction Drift, Abstract)
- https://arxiv.org/abs/2312.17115 (SimulateBench, Abstract)
- https://arxiv.org/abs/2407.18416 (PersonaGym, Abstract)
- https://arxiv.org/abs/2310.13548 (Sykophanz, Abstract)
- https://arxiv.org/abs/2310.02172 (Lyfe Agents, Abstract)

**LLM-NPCs in Spielen**

- https://www.samcox.eu/files/CONVERSATIONS'23%20Paper.pdf (Vaudeville-Studie, Volltext)
- https://arxiv.org/html/2404.17027v1 (Dejaboom, Volltext)
- https://help.aidungeon.com/faq/the-memory-system
- https://www.gamedeveloper.com/design/how-do-ubisoft-s-ai-driven-npcs-handle-dynamic-player-interactions-
- https://www.pcgamesn.com/where-winds-meet/reception-ai-chatbots

**Beziehungsforschung**

- https://cdn.aaai.org/ojs/12825/12825-52-16341-1-2-20201228.pdf (Talk of the Town, Volltext)
- https://mkremins.github.io/publications/Gossamer_CoG2023.pdf (Volltext)
- https://emshort.blog/2019/05/21/curating-simulated-storyworlds-james-ryan/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC3984367 (Uchino et al. 2014)

**Erfolglos abgerufen** (Fehler; Inhalte daher nur [Suche] oder [Gedächtnis]):

- dragonage.fandom.com (402)
- destructoid.com (403)
- ck3.paradoxwikis.com und forum.paradoxplaza.com (JS-Sperre)
- dl.acm.org (403)
- strategywiki.org (403)
- wildermyth.com/wiki/Age (404)
- pcgamer.com/why-kim-kitsuragi… (Inhalt abgeschnitten)
- users.soe.ucsc.edu (Ryan, „Open Design Challenges“: TLS-Fehler bzw. 503)
- wileywiggins.com (Adams-Kapitel zu Dwarf Fortress: 404)

### 9.2 Nur über Suchmaschinen oder Sekundärberichte (Primärquelle nicht geöffnet)

- **Wildermyth:** Hero- und Legacy-Wikiseiten (Ruhestand, Legacy, Transformationen); TV Tropes zu Persönlichkeit; Wikipedia-Zitat Nate Austin.
- **Crusader Kings III:** Dev Diary #31 und #58 (Paradox-Forum).
- **The Sims 4:** EA-Forenberichte zum Beziehungsverfall; Sentiments (simscommunity.info, snootysims.com, thegamer.com).
- **Nemesis:** Patent US 10,926,179 (patentarcade.com, gamespot.com, videogameschronicle.com).
- **Dragon Age II:** Friendship/Rivalry; Laidlaw- und Gaider-Zitate (Wikipedia, Destructoid, thegamer.com). DA:O-Geschenke: Steam-Diskussion, Community-Formel.
- **Mass Effect 2:** Loyalität (GameSpot/Walters, TheGamer, Wikipedia „Suicide Mission“).
- **Pillars of Eternity II:** Beziehungssystem (Fan-Wiki-Snippets, PCGamesN, TechRaptor, RPG Codex Fig-Update #13).
- **Darkest Dungeon:** GDC-Postmortem von Sigman (PC Gamer).
- **XCOM 2 WotC:** Bonds (gamepressure.com, pcgamesn.com, Blog vigaroeentertainment).
- **Mount & Blade: Warband:** Gefährten (mountandblade.fandom Talk-Seite, Steam-Foren).
- **Baldur's Gate 1/2:** Ruf-Schwellen und Austritte (Beamdog-, GOG- und Steam-Foren).
- **Vaudeville:** Steam-Wertung und Game8-Review; Bumblebee-Entwicklerzitat.
- **Ubisoft NEO NPC:** „robotic/boring“-Iteration; The-Verge-Zitat (über Futurism).
- **Weitere Studien:** „Beyond Pre-Defined Scripts“ (ACM DL); VR-Sprachagenten-Studie (tandfonline 2026); 1001 Nights (AIIDE 2023, arXiv 2308.12915).
- **Kuratierung:** Bad News (ICIDS 2016; dblp); Ryans Dissertation und Hennepin (escholarship, emshort-Tagseite).
- **Kognitionspsychologie:** Fading Affect Bias (Walker und Skowronski 2009; Wikipedia, PMC-Artikel); Uchino et al. 2001 (Ambivalenzmodell, über PMC-Sekundärartikel).
- **Dwarf Fortress:** Adams-Kapitel (etwa 50 Facets, etwa 30 Values).

### 9.3 Nur aus dem Gedächtnis (unverifiziert, vor Verwendung prüfen)

- **RimWorld:** ThoughtDef-Feld `lerpOpinionToZeroAfterDurationPct` und lineares Ausblenden sozialer Meinungsoffsets; Tooltip-Aufschlüsselung.
- **Crusader Kings III:** Opinion-Verfall, Hooks (weak/strong), Opinion-Effekte gleicher bzw. gegensätzlicher Traits.
- **The Sims 4:** Freundschafts- und Romantikleiste von −100 bis +100.
- **Baldur's Gate 2:** Banter- und Romanz-Timer, Interjektionen; BG1-Paarkonflikte (Xzar und Montaron).
- **Wildermyth:** Jahre bzw. Jahrzehnte zwischen Kapiteln.
- **Failbetter:** Erscheinungsjahr des Echo-Bazaar-Artikels (um 2010).
- **Konferenz-Zuordnungen:** Generative Agents (UIST 2023), MSC (ACL 2022), LoCoMo (ACL 2024), PersonaChat (ACL 2018), Sykophanz-Paper (ICLR 2024).
- **Letta** als Nachfolger von MemGPT.
- „Bad is stronger than good“ (Baumeister et al. 2001); Ebbinghaus-Vergessenskurve.
- **Kenshi:** keine Aussage gemacht, da weder verifiziert noch erinnert.

---

*Ende des Berichts.*
