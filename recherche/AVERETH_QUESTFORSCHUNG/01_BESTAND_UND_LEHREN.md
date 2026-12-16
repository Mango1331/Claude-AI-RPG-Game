# 01 · Bestand und Lehren

Dieses Kapitel beschreibt, wie Gildenbrett und Gildenauftrag im Produkt heute funktionieren. Danach folgen die Fehlerfälle, die frühere Läufe tatsächlich hatten, und die Frage, welche Einschränkungen davon noch nötig sind. Ausführliche Notizen mit Datei und Zeile liegen unter [`arbeitsnotizen/`](arbeitsnotizen/README.md).

**Grundlage** ist Produkt .295 (A0 `c7958ede`, Brett `board-5.9`, nur gelesen) und main `c4b91557`. Die erste Fassung entstand auf .292 (A0 `2d6d393d`). Für dieses Kapitel ändert das wenig:
- guild.js, contract_terms.js, objectives.js, domain.js, firewall.js, envelope.js, surrender.js und rules.json sind zwischen .292 und .295 byte-gleich (Dateivergleich; [V1](arbeitsnotizen/V1_BRETTGENERATOR.md), Einordnung). Ihre Zeilenangaben gelten weiter.
- runtime.js, living.js, world.js und host.js haben sich geändert. Ihre Zeilenangaben sind auf .295 geprüft und, wo nötig, nachgeführt.
- Die Messungen zum heutigen Brett stammen aus Läufen auf .276 bis .290 ([V4](arbeitsnotizen/V4_BRETTLAEUFE.md)). Prompt und Prüfungen sind in .295 unverändert. Einen Lauf auf .295 gibt es nicht.
- Die Fehlerklassen (§3) und Spielerstimmen (§4) sind Geschichte. Sie gelten unabhängig vom Build.

## Auf einen Blick

- **Die Buchhaltung ist solide, die Bindung ist es nicht.** Wer wann wie viel bekommt, läuft seit etwa .281 verlässlich. Fehlgeschlagen sind fast immer Bindungen: Die Geschichte enthält ein Ereignis, die Engine kennt es aber unter einer anderen Kennung, Familie oder an einem anderen Ort, oder gar nicht. Beleg 03 sagt dazu: „Fortschritt scheitert an Ort, Identität und Extraktion, nicht an Questlogik.“
- **Das Brett ist teuer und starr.** Der Brettprompt hat 13.403 Zeichen. Ein Brett dauert auf der Nutzerroute im Median 82 s, höchstens 190 s. Im Harness brauchten 46 % von 212 Brettanlässen einen zweiten Aufruf (V1 §0, V4 §0) [M]. Das Ergebnis sind trotzdem fast immer drei Jagden, eine Räumung und ein Aufsuchen.
- **Was am zuverlässigsten ist, macht am wenigsten Spaß.** Aufsuchen (REACH) ist die mechanisch stabilste Familie. Spieler nannten sie trotzdem „sehr ereignislos“. Bergen (RECOVER) wurde als abwechslungsreich gelobt, ist aber wegen Bindungsfehlern pausiert.
- **Mehrere Wünsche des Auftrags widersprechen dem heutigen Code oder alten Beschlüssen.** Betroffen sind Räumungen ohne Zyklusfilter (B6, ENT-344), der Start nur auf L1 und der Prompt-Hinweis gegen Wiederholung, der nachweislich nicht wirkt.

## 1 · Wie das Brett heute entsteht

| Punkt | Heute in A0 (.295) | Quelle |
|---|---|---|
| Erzeugung | ein Modellaufruf `ask(…,'board')`, Temperatur 0,6, max. 3000 Tokens, gleiches Modell wie der Erzähler | runtime.js:75–81, guild.js:1464–1568 |
| Prompt | 13.403 Zeichen (System 11.831, Nutzer 1.572) in 42 Regelblöcken, Rang Novice. Ohne Engine-Planer entfielen 68,1 %, 28,9 % würden einfacher | V1 §0, §1 [M] |
| Wartezeit | Nutzerroute ab .276: Median 82 s, Mittel 100 s, höchstens 190 s (U29). Ein Brettaufruf dauert im Median 71 s, eine Erzählung 24 s. Schnelle Route im Harness: Median 10,7 s je Brettanlass | V4 §2 [M] |
| Reparaturen | 46 % der 212 Brettanlässe brauchten einen zweiten Aufruf; 5,7 % endeten ohne Brett, alle beim Startbrett. Reparaturen kosten 22 % (Harness) bis 34 % (Nutzerroute) der Brettzeit | V4 §0 [M] |
| Zusammensetzung | `boardProfile`: 3 Jagden + 1 Räumung + 1 Aufsuchen, ohne passenden Dungeon 4 + 1 | guild.js:1353 |
| Variabler Platz | nur Aufsuchen; Bergen ist über `rules.json … recover.paused: true` abgeschaltet | guild.js:1431 (ENT-442, N9-04) |
| Startbrett | `introSubstitute`: genau L1, Menge 1, `minor`, 30 Gold. Ersetzt notfalls eine Generatorjagd und legt deren Population für immer auf Fenster 1-1 fest | guild.js:1907, :1953 (S14, ENT-377/384) |
| Räumung | jede passende Ebene in der Nähe, **ohne** Prüfung von Zyklus, Fremdräumung oder bereits angenommenem Auftrag. Bereits Geräumtes bekommt nur eine Textnotiz | guild.js:541–546 (.289 B6) |
| Räumungsstufe | jede F-Räumung ist L5 standard = 750 XP, auch auf Ebenen mit einer Wache als Kopf | living.js:1151–1157 (ENT-169 offen) |
| Erneuerung | neuer Tag → komplett neues Brett. Nicht angenommene Aushänge verfallen. Misslingt die Erzeugung, werden alte Aushänge nur ausgeblendet | runtime.js:848 |
| Wiederholung | Prompthinweis „RECENTLY COMPLETED HERE“ (P31). Hat das Muster nicht verhindert (U30-03, C30-19) | guild.js:1574–1595 |
| Prüfung | Schema, Rang- und Stufengrenzen, Lebensraum (Fenster sind für immer bindend), Doppelziele. Bei 4 Aushängen darf die Räumung fehlen. Neu in .295: Regionale Profile binden Art und Fenster, sobald ein Atlasgebiet gebucht ist; das erhöht die Ablehnungen | guild.js:1697, contract_terms.js:148; V1 §0 Nr. 6 |

Ungeprüft bleiben Jagdtyp `major` (eine L14-Jagd wäre 5.250 XP) und die Stufe beim Aufsuchen, deren Gefahrenspanne meist leer ist. Ein Spaziergang kann deshalb L14 standard = 2.100 XP wert sein.

Jede Kombination aus Zweig, Rang und Tag kostet einen eigenen Aufruf. Auch das Lesen eines höheren Rangbretts, das der Spieler gar nicht annehmen darf, kostet einen.

**Woran das Brett scheitert** (V1 §2, V4 §0, §4.2) [M]:
- Eine echte Antwort hat 109 Antwortfelder. Nur 15 davon sind kreativ, das sind 32,8 % der Zeichen. 51 könnte die Engine aus den Daten ableiten, 43 sind redundant.
- Die 98 Reparaturen hatten fast nur Verwaltungsgründe: 57 wegen erfundener Zusatzfelder wie `habitat.where` oder `objectives[].id`, 35 wegen des Inhalts. In diesen 35 standen 87 Ablehnungen, davon 47 wegen des Levelfensters und 28 wegen eines zu starken Einstiegsgegners.
- Titel, Auftraggeber und Anlass verursachten **keine** Reparatur.
- Startbretter brauchten zu 51 % eine Reparatur, Folgebretter zu 29 %.

Die Folgerung daraus zieht [Kapitel 07](07_VEREINFACHUNG.md) §1: Die Fehler liegen in den Feldern, die die Engine selbst setzen kann.

## 2 · Wie ein Auftrag heute erfüllt wird

Der Kern ist gut gebaut und sollte bleiben.

- **Ein Datensatz, eine Statusmaschine.** `QUEST_STEPS` (domain.js:89–99) erlaubt nur gültige Übergänge. Wiederholte Übergänge wirken nicht, ungültige landen im Audit.
- **Bereitschaft wird nie gespeichert, sondern berechnet.** Das übernehmen `contractReady` (guild.js:901), `goalState` (objectives.js:100) und `contractSettlement` (guild.js:974).
- **Ein einziger Zahlweg.** `completeContract` (guild.js:1017) wird nur über den Spielerbefehl `quest.turn_in` in einer Gildenhalle erreicht.
- **Alles wird neu gefaltet.** `foldChat` (host.js:179) baut den Zustand bei jedem Laden aus den Ereignissätzen der Nachrichten neu auf. Swipe und Regenerate verwenden den Plan wieder. Nach einem Edit werden spätere Nachrichten zum inaktiven Zweig. Extraktionen sind an `text_hash` gebunden.
- **Gegen Doppelzahlung** wirken mehrere Schichten: Statuswächter, `absoluteMismatch` (host.js:107) und die Replay-Invarianten. In allen Läufen U01–U32 wurde jede erzählte Doppelzahlung abgewiesen.
- **Gegen Erzählerbehauptungen** wirken drei Mittel: die Firewall (firewall.js:298–333), die Gildenabschluss, -scheitern und Lohnänderungen ablehnt; `finishReady` (world.js:3539), das erzählte Bereitschaft zurückweist; und der P/D/V/S-Schnitt aus ENT-411.

Heute prüft die Engine nur drei Bausteine:

1. **Zählen**: getötete Tiere derselben Familie im Zählgebiet der Jagd außerhalb von Dungeons, mit Lebensstufe, Mindeststufe, eigenem Engine-Kampfende und Reihenfolge nach der Annahme (huntWhyNot, guild.js:368-397). Jedes Ende zählt für höchstens einen Vertrag (huntAllocation, guild.js:428-460).
2. **Räumen**: Clear-Credit für die aktuelle Instanz. Er geht an den Spieler, wenn seine Seite mindestens die Hälfte der Felder oder den Kopf erledigt hat.
3. **Ankommen**: der REACH-Riegel. Er rastet beim ersten `scene.moved` ein, der nach der Annahme und vor einem Halt in den Ankerort führt.

Bergen (RECOVER) ist fertig gebaut und mit 83 Tests in 14 Dateien abgesichert (gezählt auf .292), aber pausiert. Die Teilstufe T1 (fester Satz von 50 %) gab es nur bei Bergeaufträgen, ist auf neuen Brettern also heute nicht erreichbar. Zwei volle Alternativen (`tiers.full`) werden geprüft und abgerechnet, aber `bookTerms` schreibt immer nur eine.

## 3 · Was in echten Läufen schiefging

Die Tabelle fasst die 13 Fehlerklassen der Bugarchäologie zusammen. Die vollständige Fassung mit Commits und ENT-Nummern steht in [`arbeitsnotizen/R4_bug_archaeology.md`](arbeitsnotizen/R4_bug_archaeology.md).

| Klasse | Typischer Vorfall | Ursache | Schutz heute | Rest |
|---|---|---|---|---|
| C1 falsch erfüllt | REACH-Ziel im Nachbargebiet mit ähnlichem Namen als „READY“ angezeigt (U23) | Bereitschaft kam vom Extraktor | seit 63c3aaf9 nur `goalState`; erzählte Erledigung wird mit Grund zurückgewiesen | Systemzeile bei reinen Räumungen hängt noch am Extraktor (TECH-22) |
| C2 Erfüllung nicht erkannt | „boar sounder“ als Familie `sounder` (U30), verstreute Rotte mit neuer ID (U31), abgewiesenes `creature.new` (U26) | Art, Ort oder Kennung passen nicht | viele Einzelkorrekturen (.219, .266, .289 A4/B1, fbe79bee) | **größte offene Quelle**. Jede neue Familie bringt neue Bindungspunkte |
| C3 unklare Bedingung | Empfänger als Freitext („Gretha“ gegen „Gretha Holt“), falsche Himmelsrichtung | Bedingung hängt an Text statt an Kennung | Lieferung seit .87 vom Brett | bei jeder textgebundenen Bedingung wieder möglich |
| C4 Questgegenstand | 15 Blockaden `reserved_quest_object` (K8–K15), Übergabe am Tresen als Geschenk gewertet, gekaufter Gegenstand bindet nicht | verborgene, reservierte Identität muss freie Erzählung überleben | RECOVER pausiert. ENT-436 (Tresenübergabe) und ENT-440 (Kauf bindet) beschlossen, nicht gebaut | Wiederaufnahme offen |
| C5 Doppelbuchung | Gruppenanteil 0 cp (U21), stille 80/80-Teilung (U22), doppelter Lohngegenstand (C29-10) | Teilung und Gegenstände, nicht Gildenlohn | korrigiert (.277), ENT-453 | Überschneidung zweier Jagden (QUEST-03) ungelöst, das Brett vermeidet sie nur |
| C6 Fremdräumung und Zyklus | geräumte Ebene erneut ausgeschrieben (U01, U04, C30-17), Pennants räumen vor dem Spieler (U24) | Brett kennt keinen Zyklus | nur Notiz (B6), Clear-Credit selbst korrekt (ENT-350) | widerspricht dem Nutzerwunsch |
| C7 Edit, Swipe, Reload | kein natürlicher Questfehler in U21–U33 | – | Tests (r281_d1a, Smoke 77/77, F4a 3.835 Sätze ohne Verstoß) | neue lokale Routinen sind in echtem Spiel ungetestet |
| C8 Startbrett | Zweitaufruf wegen Quote (62 + 56 s), Reparatur 115,8 s (U08), leeres Brett erzählt (U26); im Harness endeten alle 12 Fehlschläge beim Startbrett (V4) | Garantie per Prompt und Neuanfrage | ENT-406 (Brett bei Ankunft), Intro-Jagd lokal | Garantie enger als gewünscht (nur L1); 28 Ablehnungen wegen zu starker Einstiegsgegner (V4) |
| C9 Stufe und Rang | L1 bis L13 in 121 Zügen (C30-12) | großzügige Quest-XP, keine Typgrenze | ENT-05 (keine Spielerskalierung) | `major` bei Jagden ungeprüft |
| C10 Wiederholung | gleiche Räumung und gleiches Aufsuchen am Tag 2 (C29-09), „Goblins Mill Ford“ erneut (U30) | Prompthinweis statt Filter | P31-Promptblock | wirkt nicht zuverlässig |
| C11 erfundene Aufträge | Fremde „nehmen“ Aufträge weg, leeres Brett erzählt, NSC-Bitten ohne Vertrag | Erzähler füllt Lücken | Firewall, ehrlicher `boardState` | NSC-Bitte → Auftrag fehlt (ENT-82) |
| C12 alte Familien | Lieferung Run 11: 0 Quittungen, 13 Ablehnungen | Freitextempfänger und -ort | vom Brett genommen | Geleit nur in Tests |
| C13 Wartezeit | je Brett auf der Nutzerroute Median 82 s, höchstens 190 s (V4); „harter Ausreißer“ | ein großer Modellaufruf, oft mit Reparatur | – | bleibt, solange das Brett ein Modellaufruf ist |

**Die Lehre ist eindeutig.** Funktioniert haben alle Bausteine, die Fakten lesen, die der Engine schon gehören: Kampfende, Räumungsstand, Bewegung. Gescheitert sind Bausteine, bei denen die Erzählung erst etwas erzeugen musste, das die Engine danach wiedererkennen sollte, zum Beispiel einen Gegenstand am richtigen Ort, einen Empfänger mit dem richtigen Namen oder ein Tier mit der richtigen Art.

## 4 · Was die Spieler sagen

- Zu Aufsuchen: „war sehr ereignislos“ (U23).
- „Das Board ist der lästigste Questmoment“ (Beleg 03), weil man auf das Brett wartet, ohne dass es etwas zu entscheiden gibt.
- „Spiel geht faktisch von Quest zu Quest“: Die Aufträge tragen das Spiel, also müssen sie gut sein.
- Dungeons sind „etwas leer“ und zu leicht (U24, QUEST-04).
- Es gibt Déjà-vu, wiederkehrende Muster und den Wunsch nach freierer Schwierigkeit (U30).
- Als RECOVER kam, wurde die Abwechslung gelobt (U25).
- Gewünscht wurden Höhlen, Banditenverstecke und Wunder. Lieferung, Geleit, Ermittlung oder Rettung hat niemand ausdrücklich verlangt. Diese Familien müssen also über ihre Geschichte überzeugen, nicht über ihre Mechanik.

## 5 · Welche Einschränkungen bleiben, welche fallen

Der Auftrag verlangt, alte Einschränkungen nicht ungeprüft zu übernehmen. Die folgende Bewertung geht davon aus, dass die Stufen 1a und 1b aus [Kapitel 06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) gebaut werden, mit dem Kern aus [Kapitel 03](03_ERFUELLUNGSKERN.md). Die Bewertungen sind Vorschläge. Wo eine Entscheidung offen ist, steht ihre Nummer aus 06 dabei.

| Einschränkung | Herkunft | Bewertung | Begründung |
|---|---|---|---|
| Erzähler darf keinen Abschluss, kein Scheitern und keinen Lohn setzen | Firewall, ENT-411 | **bleibt** | Kern jeder Zuverlässigkeit, in allen Läufen bewährt |
| ein Zahlweg, Abgabe in einer Halle | ENT-76, `completeContract` | **bleibt** | einfach und robust. Die Tresenübergabe (ENT-436) passt hinein |
| keine Spielerstufenskalierung, kein Mitleid | ENT-05, ENT-161 | **bleibt** | entspricht dem Nutzerwunsch |
| Zeit allein beweist weder Verschlechterung noch Tod | ENT-65 | **bleibt** | das neue Zeitfenster schließt Wege, tötet aber niemanden |
| Belohnung nur Gold und XP, Gegenstände höchstens „fein“ | ENT-83, ENT-115 | **bleibt** | Abenteuer differenzieren sich über Wege und Lohnstufen |
| Personen nicht als Vertragsziel | Brettprompt „Work against people … is no hunt“ | **lockern wie ENT-212** | ENT-212 legt schon fest: Aufträge gegen konkrete Taten ohne Eid- oder Paktschutz (Gesetzlose, Eidbrecher), nie gegen Arten, nie in anerkannten Monsterreichen. Der Prompt verbietet trotzdem alle Personen. Vorschlag: benannte Gegner mit Kanoneintrag, die fallen, fliehen oder sich ergeben können, mit einem nicht tödlichen Weg (06 Nr. 17) |
| Population für immer auf dem Fenster der ersten Ausschreibung | `habitatWhy` | **bleibt, wird aber vorab gesetzt** | Fenster kommen aus den Landschaftsprofilen von .295 (habitats.js) statt aus der Modellantwort. Das Intro sperrt keine Population mehr |
| Räumung bleibt bis Tagesende ausgeschrieben | ENT-344 / DQ1-B | **ändern** | nicht angenommene Räumung wird nach Fremdräumung abgenommen. Angenommene Aufträge bleiben unberührt (neue Entscheidung nötig, 06 Nr. 12) |
| Start nur L1, Menge 1, `minor` | S14, ENT-377/384 | **ersetzen** | erstes Brett: ERLEGEN mit Fensterobergrenze ≤ 4, schwächster Körper zuerst ([04](04_GILDENBRETT.md) §2.2). Gegen Gruppen bleibt ein Risiko (06 Nr. 11) |
| feste Quote 3 + 1 + 1, Mindestanzahl 4 | `boardProfile` | **ersetzen** | vier Planerregeln ohne Quote je Questfamilie; die Brettgröße bleibt in Rang F 5 (`board.size`); ab Stufe 1b ein Abenteuerplatz, der in Rang F beim Tagesbrett immer belegt ist ([04](04_GILDENBRETT.md)) |
| RECOVER pausiert | ENT-442 | **wiederaufnehmen** (Vorschlag Nr. 14) | in Stufe 1b als SACHE: Zustand bei der Abgabe, ein Ding mit fester ID aus dem Bühnengesetz ([03](03_ERFUELLUNGSKERN.md) §8; 06 Nr. 14). Davon hängen alle Angebote ohne Kampf in 1b ab: Ohne Bergung sind es 0 % ([E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4.1) [M] |
| Lieferung und Geleit ruhen | .87, c.6.6.4 | **teilweise wiederaufnehmen** | Vorschlag: Geleit in Stufe 2, nach einem natürlichen Spieltest von 1a und 1b: Ankunft am Halt, die Person lebt und folgt, auf den Eskortenrouten des Atlas. Lieferung erst nach dem Vorbild der Bergung |
| Ankersuche mit mikrogeografischem Suchbereich | Fachplan D §6.3 | **fällt** | durch D4 (ENT-431) überholt. Zählen soll die Sache, nicht der Fundort |
| Prompthinweis gegen Wiederholung | P31 | **fällt** | fällt mit dem Brettprompt (Stufe 1a). Eine Frischeregel gibt es nicht; wie viel Wiederholung gewollt ist, entscheidet 06 Nr. 2 |
| `taken_by_others_pct_per_day: 0` | rules.json | **bleibt (0)** | Fremde handeln in Dungeons wirklich. Weggenommene Aushänge auf dem Brett bringen keinen Spielwert |
| private Aufträge aus, NSC-Bitten ohne Vertrag | ENT-06; ENT-82 erlaubt höchstens einen kausalen Folgeauftrag je Brett, nicht gebaut | **später umsetzen** | ein „Gesuch“, das eine Bühnenfigur aus einem abgeschlossenen Abenteuer füllt; frühestens nach Stufe 1b (06 Nr. 25) |

## 6 · Widersprüche zwischen Dokumenten und Code

Diese Punkte sind beim Lesen aufgefallen. Sie gehören in einen späteren Pflegeschritt und werden hier nicht korrigiert.

1. **Register veraltet** (main `c4b91557`): QUEST-15 und ENT-431 nennen weiter A0 `851f6278` als regulären Stand ohne diese Änderungen (REGISTER.md:1682, :6770). QUEST-05 führt P31/P32 als „Experiment .288, nicht übernommen“. A0 ist heute .295 (`c7958ede`). Es enthält die RECOVER-Pause (rules.json `recover.paused`) und P31 (guild.js:1574–1595).
2. **Kanon §6 veraltet** (main `c4b91557`): „Vertrag v2: Aufsuchen und Bergung“ ist dort verbindlich, die Pause fehlt. Der Kopf nennt den Stand bis .286, der Code von .295 hat board-5.9. Außerdem: „4 Jagden + 1 Räumung … höhere Zielspannen“, aber das offene Profil erzwingt keine Stufenstreuung (`legacy_required_levels` ist hier toter Code).
3. **`rules.json`:** Der Brettblock trägt noch `_status: "proposed"`. Der Tooltip der Einstellung nennt noch Bergen. `rules.guild.contract` sagt noch „the story credibly achieved the outcome“, was nur für Altverträge gilt.
4. **Fachplan D:** nennt `payout_cp`/`pay_cp`, der Code nutzt `payout_gold`/`pay_gold`. Der DEFEAT-Perf-Key `kill:<entity>` liefert im Code `null`. §8.5 (Hallendatensatz aus Bericht) ist nicht gebaut.
5. **Fachplan E:** rechnet noch in cp, seit ENT-417 gibt es nur noch Gold. `purse_cp_by_template` hält Goldwerte.
6. **Räumungsstufe:** Die dokumentierte Rückfallregel „Wächter-/Dienerspanne“ greift nie, weil `spansFor` immer eine Bossspanne liefert (living.js:91–101, :1151–1157 in .295). Dazu ist ENT-169 offen (06 Nr. 20).
7. **ENT-420:** Laut Beschluss behalten besondere Ziele ihre Bedingung. Der Code zählt aber jede Tötung der Familie in der Region (guild.js:577–591). Diese Forschung empfiehlt, so zu zählen wie der Code ([03](03_ERFUELLUNGSKERN.md) §1.1). Dann wäre der Beschluss anzupassen. Das ist Entscheidung Nr. 26 in [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md).
8. **Brettprompt gegen eigene Prüfung:** „named boss remain independent“, eine Menge-1-Bossjagd wird aber als Räumung abgewiesen. Das Strukturbeispiel „survey team … rescue survivors … recover an official seal“ (guild.js:1502) kann kein vorhandener Baustein abbilden. In der JSON-Vorlage steht ein verirrtes `'}` (guild.js:1537).
9. **Lore gegen Engine:** Das Lorebook verspricht Lösegeld, Handel und Waffenstillstand mit Goblins und Rätsel mit Ogern. In der Engine ist jede `creature` nicht vernunftbegabt (envelope.js:38), und nur NSC können sich ergeben (surrender.js:9–11). Koboldjagden sind trotz geplantem Schutz (ENT-293) erzeugbar.
10. **Namenskollision:** „Tamsin Reed“ steht im Anführernamenspool (rules.json:744) und ist zugleich als Überlebende im Beispiel „gefallene Kompanie“ vorgesehen.

## 7 · Nutzerwünsche gegen Bestand

Die rechte Spalte folgt der Empfehlung aus [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) (Stufen 1a und 1b). Zahlen stammen aus dem Prototyp [M].

| Wunsch | Heute | Lösung in diesem Bericht |
|---|---|---|
| Räumung nur, wenn im Zyklus räumbar | immer ausgeschrieben, nur Notiz | `machbar` bei Aushang, Anzeige und Annahme; Abnahme nach Fremdräumung; Siegel von Old Crown 2 ([04](04_GILDENBRETT.md) §4) |
| mindestens ein weiterer Kampf | faktisch drei Jagden | folgt aus dem Auffüllen; der Abenteuerplatz lässt immer einen weiteren Kampf stehen ([04](04_GILDENBRETT.md) §2) |
| übrige Angebote frei und kreativ | nur Aufsuchen | erst mit Stufe 1b: Abenteuerplatz aus Rahmen und Modulen mit Fähigkeitsfilter. Rang F: 100 % der Bretter mit Abenteuer, 34 % mit Angebot ohne Kampf ([05](05_ABENTEUER.md), E7). Die 34 % kommen ganz aus dem Rahmen Bergung und setzen RECOVER als BRINGEN-Sache voraus (06 Nr. 14); ohne Bergung 0 %, erst Stufe 2 bringt 35 % (E10 §4.1) |
| etwa fünf Angebote | fest 5, mindestens 4 | Auffüllen bis etwa fünf (rules.json:559). Keine Quote je Questfamilie; in Rang F bleiben es beim Tagesbrett aber immer 5 Aushänge wie im Produkt (`board.size`; rollierend ab 1b auf 16 von 3.600 Brettern 6), und ab 1b ist dort genau ein Platz ein Abenteuer (E10 §5). Ob die Größe schwanken soll, klärt der Spieltest (06 Nr. 2). Rang E braucht den Radius als Datenwert: mit Radius 4 im Mittel 4,78 Aushänge (3–5), bei Radius 2 nur 1,55 (06 Nr. 4, E10 §3.1) |
| größere Levelvarianz im Rang | offener Text „F 1–14“, Modell wählt | aus den Daten, ohne Regel: Spanne über 4 Stufen bei 68–95 % der F-Bretter |
| erstes Brett: Kampf L1–4 | L1 / 1 / `minor` | ERLEGEN mit Fensterobergrenze ≤ 4, schwächster Körper zuerst; Kampfprobe gegen Gruppen offen (06 Nr. 11) |
| keine Anpassung an Spielerstufe | ENT-05 erfüllt | bleibt. Der Planer bekommt die Spielerstufe gar nicht |
| Aufsuchen nicht als Grundmuster | einziger variabler Typ | ERREICHEN nur noch als Auslöser in Abenteuern (Stufe 1b) |
| Atlaswelt nutzen | Teilgebiete, Profile und regionale Dungeons sind in .295 Daten; eine Atlas-Ortszeile entsteht aber erst bei einer Kartenmeldung (world.js:237-260 und :312) | Planer liest Teilgebiete, Populationen, Etagen, Ringe und Wege aus .295 (`welt295.json`); Ortszeile beim Aushang (Lücke L1). Ringe und Radius dienen nur der Auswahl am Brett und sperren keine Reise |
| Questmarker und Geleitrouten | Linien brauchen „`A → B via <Weg>`“, das niemand erzeugt | Markierung über die Ortszeile (L1); Geleit in Stufe 2 auf den Straßen und Halten der Halle |
| zuverlässige Erfüllung aus Spielzustand | gut für drei Bausteine | Vorschlag: 11 Kernsätze; ERLEGEN zählt wie das Produkt (ENT-420 anpassen, 06 Nr. 26); Bühnengesetz ab 1b ([03](03_ERFUELLUNGSKERN.md)) |
