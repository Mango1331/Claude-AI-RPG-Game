# 03 · Der Erfüllungskern

Grundlage ist Produkt .295 (A0 `c7958ede`, nur gelesen) und main `c4b91557`. Frühere Angaben zu .292 (`2d6d393d`) und zu den 3C-Daten sind hier ersetzt. Wo ein alter Stand noch vorkommt, steht „historisch“ dabei.

Brief §6 fragt: Können verschiedene Questarten auf wenigen gemeinsamen, zuverlässigen Erfüllungsprinzipien stehen? Dieses Kapitel antwortet in zwei Teilen.

- **Teil A (§1–§9)** beschreibt den Kern für Stufe 1a und 1b. Er besteht aus elf Kernsätzen. Sie erweitern Bausteine, die das Produkt schon hat (`objectives.js`, `contract_terms.js:29`).
- **Teil B (§10–§12)** beschreibt den Kern v2.2 mit 31 Regeln. Er wird nicht ins Produkt portiert. Er bleibt Prüfstand und Ausbaukatalog.

Die verbindliche Linie steht in [`arbeitsnotizen/SYNTHESE.md`](arbeitsnotizen/SYNTHESE.md). Die Belege für dieses Kapitel stehen vor allem in [`arbeitsnotizen/E3_KERNAUDIT.md`](arbeitsnotizen/E3_KERNAUDIT.md), [`E6_ANGLEICH.md`](arbeitsnotizen/E6_ANGLEICH.md) und [`E7_ABENTEUERPLATZ.md`](arbeitsnotizen/E7_ABENTEUERPLATZ.md).

> **In einem Satz:** Die Engine wählt, bindet, prüft und zahlt. Dafür genügen elf Kernsätze. Für Stufe 1a beschreiben sie fast nur, was das Produkt heute schon tut. Neu sind dort `machbar` am Aushang und ein STELLEN-Prädikat, in Stufe 1b das Bühnengesetz.

**Begriffe**

| Begriff | Bedeutung |
|---|---|
| Befehlsphase | Die Engine führt die getippten Befehle des Spielers aus, bevor der Erzähler antwortet: Reise, Kampf, Annahme, Abgabe. |
| Antwortphase | Der Extraktor liest die Antwort des Erzählers. Was er dort findet, ist Anzeige, keine Mechanik (§5). |
| Faltung | Der Zustand wird bei jedem Lesen aus dem Ereignislog berechnet. Fortschritt wird nie gespeichert. Swipe, Edit und Reload falten einfach neu. |
| Aushang, Vertrag | Ein Aushang hängt am Brett. Nach der Annahme ist er ein aktiver Vertrag. |
| Instanz | Ein Zyklus einer Dungeon-Etage zwischen zwei Erneuerungen. |
| Kompanie | Fremde Abenteurergruppe der lebendigen Welt. Sie räumt Etagen auch ohne Alaric. |
| Vollweg, Teilstufe | Ein Weg zahlt den vollen Lohn eines Abenteuers. Die Teilstufe zahlt die feste Hälfte (Produkt: T1, `contract_terms.js:33`). |
| Bühneneintrag | Ein Wesen oder Ding, das die Engine für einen Vertrag mit fester ID setzt (§7). |
| [M] / [S] | gemessen (Test, Skript) / Schätzung oder Annahme |

---

# Teil A · Der Kern für Stufe 1a und 1b

## 1 · Bausteine und Stufen

Das Produkt hat vier gemeinsame Bausteine: REACH, RECOVER, DEFEAT und CLEAR (`contract_terms.js:29`). Der Bericht nennt sie deutsch, den Produktnamen in Klammern.

| Baustein | Produkt .295 | Stufe | was zählt |
|---|---|---|---|
| ERLEGEN | DEFEAT, `count_rule` (objectives.js:12) | 1a | wie das Produkt: Familie und Körper, Landschaft außerhalb von Dungeons, ab Fensteruntergrenze, eigenes Engine-Kampfende nach der Annahme (§1.1) |
| RÄUMEN | CLEAR, `clearDone` (objectives.js:13, living.js:1167) | 1a | Gutschrift über den Kopf oder mindestens die Hälfte der Plätze, erste Räumung je Instanz (§1.2) |
| STELLEN-Etage | neu: Prädikat über `slot.role` und `party_work` | 1a | Alaric löst den Kopfplatz einer Etage selbst. Nur ein neues Prädikat, keine neue Ereignisart |
| ERREICHEN | REACH (objectives.js:5-7) | 1b | nur als **Auslöser** des Bühnengesetzes, nie als ganzer Auftrag |
| BRINGEN-Sache | RECOVER (objectives.js:8-11), für neue Bretter pausiert (rules.json:559) | 1b | Zustand bei der Abgabe (§8) |
| STELLEN-Freien | fehlt: keine Kreatur- oder Personenanker (anchors.js:10) | 1b | Ausgang e2 an einem Bühnenwesen (§7) |
| BRINGEN-Person (Geleit) | Eskortenrouten des Atlas | 2 | Ankunft am Halt, Person lebt und folgt |
| Tabu, WAHL ohne Preis, `nach` | – | 3 | Lösungswege (Teil B) |
| Sonderformen | – | 4 | nur mit auslösendem Modul (Teil B) |

**Eine bloße Ankunft zahlt nie allein.** ERREICHEN löst Bühnenauftritte aus. Ein Auftrag aus reinem Hingehen hängt nicht aus. Damit entfällt der langweilige Aufsuch-Grundtyp. Das Produkt kennt heute noch eine Familie nur aus REACH (`contract_terms.js:31`). Nach dieser Linie hängt sie nicht mehr allein aus.

**Was 1a und 1b leisten.** Stufe 1a allein liefert die alte Zusammensetzung: 100 % Kampf; 75 % der F-Bretter haben eine Räumung und vier Jagden (E6 §7). Erst 1b bringt andere Angebote. In der Simulation hat dann jedes F-Brett ein Abenteuer, 34 % haben ein Nicht-Kampf-Angebot [M, E7 §0]. Diese 34 % kommen ganz aus dem Rahmen Bergung, also aus BRINGEN-Sache (1.228 von 1.228 Brettern). Sie setzen Entscheidung Nr. 14 B voraus: RECOVER kommt als Zustand bei der Abgabe zurück. Ohne Bergung hat F 1b 0 % Angebote ohne Kampf; erst Stufe 2 bringt dann 35 % (Geleit 33 %, Modul 2 %) [M, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4.1]. Das Brett beschreibt [Kapitel 04](04_GILDENBRETT.md).

**Stand im Prototyp [M]:**

- Stufe 1a ist als eigener schlanker Kern gebaut: [`prototyp/schlank/kern.mjs`](prototyp/schlank/kern.mjs), 167 Zeilen. Dazu kommen 84 Tests in `prototyp/schlank/*.test.mjs` (kern 23, auftrag 11, brett 12, stimme 9, abenteuerplatz 13, demo 9, statistik1b 7), alle grün. Die 7 Tests in `statistik1b.test.mjs` prüfen die Messschalter aus E10.
- Stufe 1b ist als Abenteuerplatz gebaut ([`prototyp/schlank/brett1b.mjs`](prototyp/schlank/brett1b.mjs), [`abenteuerplatz.mjs`](prototyp/schlank/abenteuerplatz.mjs)). Die Abenteuerverträge laufen im Prototyp aber über den Kern v2.2 ([`prototyp/kern/kern.mjs`](prototyp/kern/kern.mjs); Test `abenteuerplatz.test.mjs:210`). Einen eigenen schlanken 1b-Kern gibt es nicht. Einen Durchgang zweier Rahmen Zug für Zug zeigt [04 §10.6](04_GILDENBRETT.md).
- Ausgang e2 und SACHE als Zustand sind nur als Varianten des Kerns v2.2 geprobt (E3 §3). Der Kern v2.2 selbst kennt noch Wortbruch und Einrast-Strecken.

### 1.1 ERLEGEN zählt wie das Produkt

Ein **Ende** ist ein Tier, dessen Kampf endet. Es zählt für eine Jagd nur, wenn alle Bedingungen der Tabelle zutreffen. Der Prototyp prüft das rein und ohne Zustand in `zaehltNicht` (schlank/kern.mjs:100-112). Jede Bedingung entspricht einer Zeile von `huntWhyNot` (guild.js:368-397).

| Bedingung | Produkt .295 | Grund im Prototyp |
|---|---|---|
| gleiche Familie (Kopfwort der Art), bei bekanntem Körper auch gleicher Körper | guild.js:382, `sameFamily` domain.js:877-880 | `andere_familie` |
| kein echter Dungeon | `inRegion` guild.js:354, :383 | `im_dungeon` |
| Fundort im Zählgebiet der Jagd (Landschaft) | `huntRegion` guild.js:351-353, :383 | `nicht_in_landschaft` [S, §12] |
| Lebensstufe des Vertrags (meist erwachsen) | guild.js:384-385 | `alter` |
| Level ist ganze Zahl ≥ Fensteruntergrenze | guild.js:386-389 | `unter_fenster` |
| Engine-Kampfende, kein Fund | guild.js:374-378, :391 | `kein_kampfende` |
| Kampf der eigenen Partei | guild.js:379, :392 | `nicht_sein_kampf` |
| getötet (`count_rule: 'killed'`) | guild.js:2222, Zuteilung :445, :451 | `nicht_getoetet` |
| nach der Annahme | guild.js:370, :393 | nur aktive Verträge zählen |
| Engine-Ereignis, keine Erzählung | Bereitschaft nur aus Engine-Zählung (guild.js:901-904) | `erzaehlt`, vor allem anderen (schlank/kern.mjs:29) |

**Zuteilung.** Jedes Ende geht an höchstens einen Vertrag. Die Reihenfolge ist die von `huntAllocation` (guild.js:428-460):

1. Vertrag mit offener Anzahl,
2. eigenes Jagdgebiet,
3. gleiche Art,
4. früher angenommen,
5. ID.

Ein Ende, das nur noch volle Verträge trifft, zählt nirgends doppelt (schlank/kern.mjs:44-57).

**Warum nicht strenger.** Der erste schlanke Kern zählte nur die exakte Population aus Teilgebiet und Art. Das verschärft die Produktregel. Diese Regel ist nach den Naturtest-Blockern CLAUDE-NAT-01/02 entstanden: Acht Verträge blieben trotz Engine-Tötungen unerfüllt ([Gegenreview](../AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md), CLAUDE-NAT-01/02). Deshalb zählt der Kern jetzt wie das Produkt (E6 §2). Der Beschluss ENT-420 sagt dagegen noch, besondere Ziele behielten ihre genaue Bedingung ([01](01_BESTAND_UND_LEHREN.md) §6 Nr. 7). Ihn an die Produktzählung anzupassen, ist Entscheidung Nr. 26 ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Vorschlag: ja, mit dem Beleg aus der Robustheitsprobe unten.

**Robustheit [M, E6 §8].** Eine Simulation lief über 3 Hallenpaare × 20 Saaten × 30 Tage. Sie enthielt falsches oder fehlendes `pop` (Populationsfeld), Nachbarteilgebiete, verspätete Erneuerungen, bis zu 3 aktive Verträge und zwei Hallen. Ein unabhängiges Orakel wandte die Produktregel auf die wahren Felder an.

| Kern | wahr erfüllte Verträge | falsch erfüllt (gezahlt, Wahrheit nein) | nicht erkannt (Wahrheit ja, nicht gezahlt) |
|---|---|---|---|
| neu (wie Produkt) | 947 (ERLEGEN 808, RÄUMEN 129, STELLEN 10) | **0** | **0** |
| alt (exaktes `pop`) | 947 | 41 | 500 (52,8 %) |

Grenzen dieser Messung:

- Das Orakel teilt Code und Felder nicht mit dem Kern, wohl aber die Zuteilungsregel (beide aus guild.js:428-460).
- Im Vorlauf mit 4 Saaten hatte der neue Kern 2 falsche Erfüllungen. Ursache war eine verlustbehaftete Kurzform des Kill-Ereignisses ohne Level, Alter und Kampfende. Lehre: Ein Kill-Ereignis muss diese Felder tragen.

**Familien am Brett [M, E6 §3].** Am F-Brett haben 6–44 % der Bretter zwei Jagden derselben Familie, aber nur 0–6 % zwei Jagden derselben Familie *und* Landschaft. Nur diese können sich gegenseitig zählen. Bei Rang E mit Radius R≥3 sind es in Alderwatch und Crownheart 100 % (drei Greifenarten in einer Landschaft). Die Bindung je Art am Brett ist deshalb nur eine Anzeigeregel. Die Zuteilung bleibt nötig.

**Die Karte sagt, was zählt** (Standardbrett Ashbridge, Tag 1, Saat 7, E6 §2.3):

> 1 × river slime oder Artverwandte (husk slime) ab Stufe 1, irgendwo in Ashbridge March außerhalb von Dungeons (gesichtet bei Miller’s Run). Es zählt jedes Tier, das er nach der Annahme im Kampf selbst tötet; Geflohene, fremde Beute und Funde zählen nicht, kein Tier zählt für zwei Verträge.

### 1.2 RÄUMEN und STELLEN-Etage

- **Räumung** ist kein eigenes Ereignis. Sie folgt aus den gelösten Plätzen einer Etage (schlank/kern.mjs:59-77). Alaric bekommt die Gutschrift, wenn seine Seite den Kopf oder mindestens die Hälfte der Plätze gelöst hat. Das ist die Regel von living.js:1072-1075.
- Jeder Räumungsvertrag, der bei der Räumung aktiv ist, erhält die Gutschrift einmal (wie `creditContracts`, living.js:305-313). Plätze vor der Annahme zählen mit, wenn die räumende Tat danach kommt (`kern.test.mjs:148`).
- **STELLEN-Etage** ist erfüllt, wenn Alaric den Kopfplatz selbst löst (schlank/kern.mjs:68). Nimmt eine Kompanie den Kopf, gilt der Vertrag ab der Erneuerung (`kern.test.mjs:190`).
- Ein Ende ohne Population, etwa ein Etagenwesen, erfüllt weder STELLEN noch RÄUMEN. Dort zählen nur Plätze (`kern.test.mjs:105`; Befund K1 aus E5).
- Im Produkt erkennt die Gilde Bosse in Etagen heute nur über ihren Namen (`cullKind`, guild.js:1999-2000). Das neue Prädikat liest stattdessen die Rolle des Platzes (`role !== 'minion'`, wie living.js:1074). STELLEN-Etage betrifft nur 0–3 % der F-Aushänge (SYNTHESE §2). Ob Sonderrollennamen Gildenwissen sind, ist eine Entscheidung ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)).

## 2 · Die elf Kernsätze

E3 §4 verdichtet die 31 Regeln des Kerns v2.2 auf elf Kernsätze. Die Nummern folgen E3. Die Spalte „Stufe“ nennt die Stufe, die den Satz zuerst braucht. Die Spalte „ersetzt“ verweist auf die Regeln in Teil B.

| Nr | Kernsatz | Stufe | ersetzt | Produkt .295 |
|---|---|---|---|---|
| 1 | Nur Engine-Ereignisse der Befehlsphase zählen. Die Antwortphase ist Anzeige (§5). | **1a** | R1, R2, R18 | ja: REACH rastet nur bei `scene.moved` ein (objectives.js:15-19); Bereitschaft nie aus `quest.ready` (guild.js:901-904) |
| 2 | Feste IDs: Bühnenwesen und -dinge heißen `q.<vertrag>.*`. Erzählte Figuren tragen nie reservierte oder Atlas-IDs. | **1b** | R21, Befund V7 | teilweise: reservierte Ding-IDs `obj.q.<quest>.<key>` (anchors.js:13) |
| 3 | Bühnengesetz: Ist der Auslöser eingerastet, setzt die Engine die Einträge des Vertrags am Engine-Ort. Gemerkt wird je Eintrag, nichts entsteht doppelt (§7). | **1b** | R11 (Teil), R27 | nein (anchors.js:10) |
| 4 | Anwesenheit: Einen Ausgang an einem Bühnenwesen bewirkt Alaric nur vor Ort. Eine Ankunft am eigenen Standort gibt es nicht. | **1b** | R19 (Teil) | ja für Kampf (nur in der Szene) |
| 5 | Ausgang e2: Tötet Alaric ein Wesen, zählt immer diese Tötung, sonst der erste Ausgang. Tote melden `schon_tot` (§7). | **1b** | R6, R22 | passt zu combat.js:511-512 und living.js:317 |
| 6 | ERLEGEN zählt wie das Produkt. Jedes Ende zählt für höchstens einen Vertrag. Karte, Anzeige und Schalter zählen gleich (§1.1). | **1a** | R14 | ja: `huntWhyNot`, `huntAllocation`, `countShort` |
| 7 | Räumung wie im Produkt: Gutschrift, `raeumbar`, Fremdräumung, Erneuerung, Siegel (§1.2, §3). | **1a** | C6-Regeln | ja: living.js:305-313, :847-859, :1072-1075 |
| 8 | `machbar` gilt bei Aushang, Anzeige und Annahme. Abgenommen wird erst, wenn kein Weg mehr geht (§3). | **1a** | R13 | teilweise: Abnahme mit Grund erst nach dem Aushang (`listingsGone`, guild.js:2259) |
| 9 | Ein einziger Zahlweg: Abgabe in einer Gildenhalle, Lohn je Weg, ein Leistungsschlüssel verhindert doppelte XP (§4). | **1a** | R17, C5 | ja: `completeContract` (guild.js:1017), Leistungsschlüssel (:1040-1050) |
| 10 | SACHE ist der Zustand bei der Abgabe: ein Ding mit fester ID in Alarics Hand oder an der Gilde. Die Abgabe verbraucht es (§8). | **1b** | R8 ohne `unberuehrt`, R28; schließt V9 | ja: RECOVER (objectives.js:8-11), aber pausiert |
| 11 | Determinismus: Kein Neuaushang über einen laufenden oder erledigten Vertrag. Swipe, Edit und Reload falten gleich. | **1a** | R31 (Teil), C7 | ja: Faltung (`foldChat` host.js:179, revisions.js) |

- **Stufe 1a** braucht die Sätze 1, 6, 7, 8, 9 und 11.
- **Stufe 1b** fügt die Sätze 2, 3, 4, 5 und 10 hinzu.
- **Neu im Produkt** sind für 1a nur `machbar` am Aushang und das STELLEN-Prädikat. Für 1b kommen das Bühnengesetz mit festen IDs, STELLEN im Freien und die Wiederaufnahme von RECOVER dazu (§9).

**Was das spart (Prototypmaß, E3 §4).** Der Kern v2.2 hat 495 Codezeilen. Für Stufe 1 bleiben etwa 300 [S]. Die Zahl der Regeln sinkt von 31 auf 11. Die Befunde im verbleibenden Bereich sinken von 68 auf 11. Gespart wird also vor allem an Regeln, nur zu etwa 40 % an Zeilen. Der schlanke 1a-Kern hat 167 Zeilen [M].

## 3 · Erfüllbarkeit vor dem Aushang

`machbar(s, v)` liefert `null` oder einen Abnahmegrund (schlank/kern.mjs:132-140). Die Prüfung läuft an drei Stellen:

- beim Aushängen (Faltung des Aushangs, :35),
- bei der Anzeige des Bretts (`brett`, :143-151),
- bei der Annahme (:40).

Die Brettansicht wird abgeleitet und nie gespeichert. Ein Aushang verschwindet deshalb **im selben Datensatz** wie seine Ursache. Entfernt ein Swipe die Ursache, kommt der Aushang von selbst wieder.

Das Produkt nimmt Aushänge heute erst nachträglich ab, dann aber mit Grund (`listingsGone`, guild.js:2259). Neu ist nur die Prüfung vor dem Aushang.

**Abnahmegründe in Stufe 1a:**

| Grund | Bedeutung | Test |
|---|---|---|
| `abgelaufen` | Aushangdauer vorbei (Tagesbrett: ein Tag) | `kern.test.mjs:269` |
| `gebunden` | dieselbe Art oder Etage hängt schon oder läuft | `kern.test.mjs:199` |
| `versiegelt` | Etage hinter einem Siegel; die Ebene darüber ist in ihrer Instanz noch nicht geräumt | `kern.test.mjs:279` |
| `geraeumt_pc`, `geraeumt_kompanie` | in dieser Instanz schon geräumt | `kern.test.mjs:156`, `:269` |
| `kompanien_zu_weit` | Kompanien haben mehr als die Hälfte der Plätze **und** den Kopf | `kern.test.mjs:172` |
| `kopf_pc`, `kopf_kompanie` | STELLEN-Etage: der Kopfplatz ist in dieser Instanz schon gelöst | `kern.test.mjs:172` |

ERLEGEN wird nie abgenommen. Populationen sind Daten und nehmen nicht ab (schlank/kern.mjs:135).

**Ab Stufe 1b** haben Abenteuer mehrere Vollwege (Produkt: einen oder zwei, `contract_terms.js:334`). Abgenommen wird dann erst, wenn kein Vollweg mehr gehen kann. Ein Fenster, das nur den leisen Weg schließt, oder ein Ziel, das nur das Kopfgeld trägt, nimmt die Rettung nicht vom Brett. Das zeigten Red-Team-Angriffe auf „Sechs Flößer“ und „Der Rufer im Thornfell“ (Test `kern/kern.test.mjs:445`). Dazu kommt der Grund `ziel_schon_bezwungen` (v2.2 kern.mjs:505).

**Räumbarkeit** folgt genau der Gutschriftsregel des Produkts (living.js:1072-1075 in `clearEvents`, :1053). `raeumbar()` fragt, ob Alaric in dieser Instanz noch Gutschrift bekommen kann (schlank/kern.mjs:125-129). Unmöglich ist das erst, wenn Fremde mehr als die Hälfte der Plätze **und** den Kopf haben. Historisch: Der Entwurf D5 hatte hier eine zu strenge Bedingung; das Richtergremium hat sie korrigiert.

| Lage | Brett | angenommener Vertrag | Test |
|---|---|---|---|
| Etage steht | Räumung hängt aus | läuft | `brett.test.mjs:111` |
| Kompanien räumen, Vertrag nicht angenommen | sofort abgenommen (`geraeumt_kompanie`) | – | `kern.test.mjs:156` |
| Kompanien räumen, Vertrag angenommen | – | bleibt aktiv; Anzeige „von einer Kompanie genommen, gilt ab Instanz 2“ (ENT-344) | `kern.test.mjs:156` |
| Kompanien haben höchstens die Hälfte oder nicht den Kopf | hängt weiter aus | läuft | `kern.test.mjs:179` |
| Kompanien haben mehr als die Hälfte und den Kopf | abgenommen (`kompanien_zu_weit`) | bleibt aktiv; Anzeige „gilt ab Instanz 2“ schon vor der Räumung | `kern.test.mjs:172`, `:179` |
| Alaric hat geräumt | abgenommen bis zur Erneuerung | bereit | `kern.test.mjs:269` |
| Erneuerung | neu ausgeschrieben | eigene Räumung der neuen Instanz zählt | `brett.test.mjs:111`, `kern.test.mjs:156` |
| Erneuerung überfällig | die laufende, räumbare Instanz hängt weiter aus | – | `brett.test.mjs:120` |
| Ebene 2 hinter dem Siegel (Old Crown) | hängt nur, wenn Ebene 1 in derselben Instanz geräumt ist; Karte: „Erst Old Crown Catacombs, Ebene 1“ | nach Erneuerung von Ebene 1: Anzeige „versiegelt: erst …“ | `kern.test.mjs:279`, `brett.test.mjs:140`, `auftrag.test.mjs:85` |

Die Gutschrift ist an die Instanz gebunden und bleibt, sobald sie verdient ist (living.js:294-300). Das Siegel folgt `sealRefusal` (living.js:847-859); Kompanien gehen nur über ein gebrochenes Siegel nach unten (living.js:1028). Folge [M, E6 §9]: Das E-Brett in Alderwatch und Crownheart fällt bei R≤2 von 0,36 bzw. 0,35 auf 0,01 bzw. 0,00 Aushänge. Das ist im Produkt richtig. Die Abhilfe ist ein größerer Radius für Rang E (Entscheidung Nr. 4 in [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Mit Radius 4 hat jede Halle 4,36–5,00 Aushänge (E10 §3.2) [M].

## 4 · Ein Zahlweg

`abgabe` ist die einzige Stelle, die Gold und XP bucht (schlank/kern.mjs:83-87). Im Produkt entspricht ihr `completeContract` (guild.js:1017).

- Sie verlangt den Status „aktiv“ und eine Erfüllung. Sonst lehnt sie mit `nicht_aktiv` oder `nicht_erfuellt` ab (`kern.test.mjs:97`).
- **Ort.** Im Produkt verlangt `quest.turn_in` eine Gildenhalle, und zwar jede Halle des Netzes (commands.js:2818-2873: „contracts are turned in at a Guild hall“). Der schlanke Prototyp bildet den Ort nicht ab. Der Kern v2.2 prüft ihn (`kern/kern.test.mjs:225`, `:489`). Welche Halle zählt, ist Entscheidung Nr. 13, alt F19 ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Empfohlen ist das Hallennetz wie heute.
- **Lohn und XP** stehen bei Veröffentlichung fest und kommen aus Daten. Die XP folgen der Produktformel (`auftrag.test.mjs:63`). Eine Spielerstufe geht nicht ein (`auftrag.test.mjs:68`).
- **Überlappung.** Jedes Ende zählt für höchstens einen Vertrag (§1.1). Damit ist QUEST-03 (zwei Jagden auf dieselbe Familie) gelöst, ohne dass das Brett Überlappung verbieten muss (`kern.test.mjs:60`).
- **Doppelbuchung.** Ein doppelt gemeldetes Wesen ergibt `schon_beendet`, eine zweite Räumung derselben Instanz `schon_geraeumt`, eine doppelte Erneuerung `instanz_folge`, eine zweite Abgabe `nicht_aktiv` (`kern.test.mjs:209`). Das gilt auch nach Edit und Reload (`kern.test.mjs:246`).
- Ein neuer Vertrag auf dieselbe Population zählt frühere Tötungen nicht noch einmal (`kern.test.mjs:223`).
- **Leistungsschlüssel.** Im Produkt bringt dieselbe Leistung XP nur einmal, auch wenn zwei Auftraggeber zahlen (guild.js:1040-1050). Für Module mit Personen fehlt dem Schlüssel noch der Vertrag (Befund V8, Teil B).
- **Ab Stufe 1b** zahlt die Abgabe den ersten bereiten Vollweg. Ein Ding bei Alaric geht mit der Abgabe an die Gilde und ist verbraucht (Kernsatz 10).
- Es gibt keinen Abfluss. Den Preis einer Wahl streicht E3 (Teil B).

## 5 · Nur Engine-Ereignisse der Befehlsphase zählen

Dieser Abschnitt hieß früher „Die Einphasen-Regel“. Seit v2.2 heißt die Regel R18 und lautet anders.

Ein Ereignis kann auf zwei Wegen entstehen:

- **Befehlsphase:** Der Spieler befiehlt, die Engine führt aus und schreibt Ereignisse.
- **Antwortphase:** Der Erzähler beschreibt etwas, der Extraktor liest es.

**Die Regel:** Nur Engine-Ereignisse der Befehlsphase zählen. Was die Antwortphase liest, ist Anzeige. Das gilt für Reise und Ankunft, Zeit, Kampfausgang, Übergabe, Annahme und Abgabe.

**Wie es dazu kam (historisch):**

1. **v2.1, Einphasen-Regel:** „Eine erzählte Ankunft rastet ein. Der zugehörige Auftritt folgt am Anfang des nächsten Spielerzugs.“ So sollte kein Swipe einen anderen Auftritt erzeugen.
2. **Red Teams:** Eine einzige Erzählerantwort erledigte ein Geleit samt Rückweg („Das Jahr der zwei Fluten“). Ein Satz Prosa („er tritt kurz hinaus“) beendete eine Nachtwache („Singnacht der Ader“). „Drei Tage Regen“ schloss eine Frist. v2.1 begrenzte die erzählte Ankunft deshalb auf einfache Orte.
3. **v2.2, R18:** Eine erzählte Ankunft rastet gar nicht mehr ein und zieht nie einen Auftritt nach (`kern/kern.test.mjs:44`, `:503`). Die Sonderstellung „einfacher Ort“ entfällt. Die unabhängige Prüfung bestätigte R18 (Angriffe H1 und H15, §11).

**Im Produkt ist das schon so.** REACH rastet nur bei einer Engine-Ankunft (`scene.moved`) ein (objectives.js:15-19, `latchEvents` :139). Bereitschaft kommt nie aus `quest.ready`, einem Beweis oder einer Notiz (guild.js:901-904). Eine Jagd zählt nur Tiere, deren Ende ein Engine-Kampf gebucht hat (guild.js:374-378, :391). Kernsatz 1 ist Produktstand. Er wird für neue Bausteine nur fortgeschrieben.

**Im Prototyp** wird jedes Ereignis mit `quelle: 'erzaehlung'` vor allem anderen mit `erzaehlt` abgelehnt (schlank/kern.mjs:29). Im Kern v2.2 sind in der Antwortphase nur Reise, Nebenfigur und Behauptung erlaubt. Alles andere ergibt `nur_befehlsphase` (kern/kern.mjs:96, :125).

| Ereignis | Befehlsphase (Engine) | Antwortphase (Extraktor) |
|---|---|---|
| Reise, Ankunft | ja; bewegt Alaric, bucht Mitreisende und Getragenes | nur Anzeige: rastet nichts ein, löst keinen Auftritt aus, zählt nicht für Geleit, Frist, Posten oder Abgabeort |
| Zeit | ja (Warten, Rast, Reisedauer) | nein; eine erzählte Zeitangabe ist höchstens ein Vorschlag an die Engine |
| Wesen anlegen | ja (Bühneneintrag; Jagdtiere über `quarry.js`) | nur Nebenfiguren ohne reservierte ID; sie zählen nie |
| Kampfausgang, Tod, Kapitulation | ja | nein |
| Ding nehmen, geben, kaufen, verlieren | ja | nein |
| Annahme, Abgabe, Aufgabe | ja | nein |
| Behauptung („Auftrag erledigt“) | – | wird protokolliert, vergibt nichts |

Das entspricht dem P/D/V/S-Schnitt (ENT-411). Erzählt der Erzähler „Tamsin reicht dir das Abzeichen“, ändert das nichts. Der Spieler nimmt es mit einem Befehl, und die Engine bucht die Übergabe.

**Folge für Swipe.** Lesarten der Antwort zählen nie. Ein Swipe entfernt also nur Anzeige. Engine-Ereignisse, die zu der Antwort gehören, nimmt er mit (`kern.test.mjs:231`). Weil Auftritte nur aus Engine-Ankünften entstehen, erzeugt ein Swipe auch keinen neuen Auftritt.

## 6 · Fehlerklassen → Mechanismus → Test

Die Klassen C1–C11 stammen aus [Kapitel 01](01_BESTAND_UND_LEHREN.md) und decken die Liste aus Brief §6 ab. Tests der Stufe 1a liegen in `prototyp/schlank/` ([`kern.test.mjs`](prototyp/schlank/kern.test.mjs), [`auftrag.test.mjs`](prototyp/schlank/auftrag.test.mjs), [`brett.test.mjs`](prototyp/schlank/brett.test.mjs), [`stimme.test.mjs`](prototyp/schlank/stimme.test.mjs), [`abenteuerplatz.test.mjs`](prototyp/schlank/abenteuerplatz.test.mjs)). Tests für 1b und Ausbau liegen im Kern v2.2 ([`prototyp/kern/kern.test.mjs`](prototyp/kern/kern.test.mjs), hier „v2.2“). Alle Zeilen sind nachgesehen.

| Klasse (Brief §6) | Mechanismus | Test Stufe 1a (schlank) | Test 1b und Ausbau |
|---|---|---|---|
| C1 fälschlich erfüllt | Nur Engine-Ereignisse zählen (Satz 1). Zählschlüssel wie `huntWhyNot`. Räumungsgutschrift nur über Kopf oder Hälfte | `kern.test.mjs:28`, `:87`, `:97`, `:105`, `:116`; `stimme.test.mjs:159` | v2.2 `:15`, `:23`; `abenteuerplatz.test.mjs:201` |
| C2 Erfüllung nicht erkannt | ERLEGEN zählt wie das Produkt (Nachbarteilgebiet, Artverwandte); Zuteilung. Ab 1b: Bühnengesetz, das Ziel existiert mit fester ID, bevor es zählt | `kern.test.mjs:47`, `:60`, `:128`; Robustheit 0 von 947 nicht erkannt (§1.1) | v2.2 `:34`; `abenteuerplatz.test.mjs:210` |
| C3 unklare Bedingung | eine Bedingung je Vertrag, aus Daten; Spielertext ohne Codeverweise; Karte nennt Landschaft, Artverwandte und Siegel | `kern.test.mjs:199`; `auftrag.test.mjs:11`, `:72`, `:85` | v2.2 `:225` (Abgabe außerhalb einer Halle) |
| C4 Questgegenstand | ab 1b: SACHE als Zustand bei Abgabe; Ding entsteht mit fester ID beim Fund; Ersatz bindet nicht; Tresen zählt (ENT-436); Rückkauf bindet (ENT-440) | – (1a hat keine Gegenstände) | v2.2 `:200`, `:215`; `abenteuerplatz.test.mjs:210` (Bergung) |
| C5 Mehrfachbuchung | ein Zahlweg, Statuswächter, jedes Ende für höchstens einen Vertrag, erste Räumung je Instanz | `kern.test.mjs:60`, `:128`, `:209`, `:223` | v2.2 `:110`, `:154` |
| C6 Fremdräumung, Dungeonzyklus | `raeumbar`, `machbar`, Instanzgutschrift, Erneuerung, Siegel | `kern.test.mjs:139`, `:148`, `:156`, `:172`, `:179`, `:190`, `:279`; `brett.test.mjs:97`, `:111`, `:120`, `:140` | v2.2 `:119`, `:128`, `:137`, `:147` |
| C7 Edit, Swipe, Regenerate, Reload | Zustand ist Faltung; Lesarten der Antwort wirkungslos; Planer deterministisch | `kern.test.mjs:231`, `:246`, `:260`; `brett.test.mjs:56`; `stimme.test.mjs:183`; `abenteuerplatz.test.mjs:132`, `:140` | v2.2 `:60`, `:70` |
| C8 Startbrett | Startregel im Planer: Fenster ≤ 4, schwächster Körper, nächster Ring ([04](04_GILDENBRETT.md)) | `brett.test.mjs:30` | – |
| C10 Wiederholung | keine Art oder Etage zweimal am Brett oder aktiv; kein Doppelaushang von Abenteuern | `brett.test.mjs:127`; `kern.test.mjs:199`; `abenteuerplatz.test.mjs:151`, `:164` | – |
| C11 erfundene Aufträge | Aushänge nur aus dem Planer; Annahme ist ein Befehl; erzählte Annahme und Abgabe zählen nicht | `kern.test.mjs:87`; `brett.test.mjs:66`; `stimme.test.mjs:159` | `abenteuerplatz.test.mjs:201` |
| Zeit (ENT-65) | Zeit bucht nur die Engine; Aushangdauer; Zeit läuft nicht rückwärts | `kern.test.mjs:269` | v2.2 `:189`, `:308` |
| Entscheidungen | WAHL nur als Befehl, Tabu (Stufe 3) | – | v2.2 `:162`, `:174`, `:241` |

**Zusätzlich gemessen [M]:**

- Robustheitssimulation: 0 falsche und 0 nicht erkannte Erfüllungen bei 947 wahren (§1.1).
- Mutationsprobe (Stand E1 §6, älterer schlanker Kern): Jede von 23 Mutationen in Kern und Planer lässt mindestens einen Test scheitern.
- Volle Suite am 15.12.2026: 819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo. Davon `schlank/` 84 von 84 grün. Der Kern v2.2 hat 134 Tests: 114 grün, 20 todo (die 19 Prüfbefunde V1–V19 und S2-K5, §11). In der Kopie ohne Checkout von .295 laufen 783 Tests grün; 4 sind mit Grund übersprungen, weil sie den Atlas brauchen. Mit Checkout sind es wieder 787 (E10 §8).

Jedes Abenteuermodul hat zusätzlich mindestens vier eigene Fehlerfälle und je Stapel einen Angriffstest eines unabhängigen Red Teams ([Kapitel 05](05_ABENTEUER.md)).

## 7 · Ab Stufe 1b: Bühnengesetz und Ausgang e2

### Das Bühnengesetz in der einfachen Form

Die Fehlerarchäologie zeigt ein Muster: Fast alle Bindungsfehler (C2, C4) entstanden, weil die Erzählung etwas erzeugte, das die Engine danach wiedererkennen sollte. Das Bühnengesetz dreht diese Richtung um.

1. **Auslöser** ist ein eingerastetes ERREICHEN, also eine Engine-Ankunft der Befehlsphase am Ort des Vertrags.
2. Dann **setzt die Engine** die Wesen und Dinge des Vertrags mit fester ID `q.<vertrag>.<rolle>` am Engine-Ort. Die IDs stammen aus dem Vertrag, nicht aus dem Zug. Swipe, Edit und Reload erzeugen dieselben IDs (v2.2 `kern/kern.test.mjs:70`).
3. **Gemerkt wird je Eintrag.** Nichts entsteht doppelt.
4. **Reserviert** sind das Präfix `q.` und die Atlas-Präfixe (`dusk.`, `vale.`, `cael.`, `ash.`, `loc.`). Erzählte Figuren tragen sie nie (Kernsatz 2). Der Prototyp v2.2 reserviert die Atlas-Präfixe noch nicht (Befund V7, hoch).
5. **Namen binden nie.** Erzählt der Erzähler eine zweite „Tamsin“, ist sie eine Nebenfigur ohne Mechanik (v2.2 `:34`).
6. **Gesetzte Wesen gehören nie zu einer Jagdpopulation.** Der Rädelsführer zählt nicht als „ein Goblin“ für eine parallele Jagd (v2.2 `:267`).
7. Der Auftritt gibt dem Erzähler **einen Satz** (`fakt`), zum Beispiel: „In der Torfstecherhütte brennt kein Licht, aber die Tür steht offen.“

**Weggelassen gegenüber v2.2:** `zeigt` (Aufdeckung verdeckter Schritte), bedingte Auftritte (`wahl`, `ausser`) und das Umsetzen vorhandener Dinge. Verdeckte Schritte sind nur noch Anzeige.

**Die Reihenfolge entsteht von selbst.** Ein Ziel existiert erst nach seinem Auslöser. Beim Rahmen „Kopfgeld“ kann Alaric das Tier nicht vor der Spur töten, denn es gibt es noch nicht (`abenteuerplatz.test.mjs:210`). Eine Ordnungsregel (R3, R25) oder eine Aufdeckungsregel (R10, R26) braucht es dafür nicht. Alle drei Planer-Rahmen mit verdeckten Schritten nutzen sie nur zur Anzeige (E3 §3.3).

**Neu ist wenig.** `quarry.js` legt Jagdtiere schon heute an, bevor der Erzähler antwortet (`huntGroupSize` quarry.js:108). `anchors.js` reserviert Ding-IDs (`obj.q.<quest>.<key>`, anchors.js:13). Neu ist nur: Das gilt für **jede** zählende Rolle, und der Auslöser ist ein eingerasteter Schritt, nicht die Veröffentlichung.

**Wer es braucht.** Die Planer-Rahmen kopfgeld, einstieg, geleit und bergung. In der Bibliothek schaffen 25 von 25 Modulen Wesen und 20 von 25 Dinge (E3 §1.2). Das Bühnengesetz dient also auch Bergung und Einstieg, nicht nur STELLEN. Der Rahmenvertrag selbst hat nur die Felder `{rahmen, ort, ziel}`; Schritte, Bühne, Wege, Lohn und XP leitet die Engine ab (E7 §0, Test `abenteuerplatz.test.mjs:210`).

### Ausgang e2 statt Wortbruch

Im Produkt ist ein Wesen erledigt, wenn es tot, geflohen oder ergeben ist (`DONE`, living.js:317). Wer nach einer Kapitulation erschlagen wird, gibt einmal XP (combat.js:511-512).

**Vorschlag e2 (Nr. 10):** Tötet Alaric ein Wesen, zählt immer diese Tötung. Sonst zählt der erste Ausgang: tot durch andere, geflohen oder ergeben. Tote melden `schon_tot`. Wer vor anderen geflohen ist, ist fort (`schon_beendet`, wie v2.2 kern.mjs:158).

Das ist eine Zeile und braucht keinen Begriff „Wortbruch“. Im Kern v2.2 ersetzt sie `ausgangVon` (kern.mjs:308-309). Der Durchgang in [04 §10.6](04_GILDENBRETT.md) zeigt den Unterschied am Rahmen Kopfgeld: Flieht das Tier und tötet Alaric es später, ist der Vertrag im Kern v2.2 UNERFÜLLBAR, mit e2 zahlt er den Weg „Erlegt“ [M].

**Probe der Varianten [M, E3 §3.1].** Alle 690 Kern- und Modultests liefen gegen jede Variante (Basis: 658 grün, 32 todo).

| Variante | Definition | neu gescheitert | todo grün |
|---|---|---|---|
| a v2.2 | Wortbruch: Alaric tötet nach eigenem „ergeben“ oder „geflohen“ | – | – |
| b | Zustand bei Abgabe | 31 | 5 |
| c | erster Ausgang | 27 | 4 |
| d | c, dazu Tabus über jeden Tod durch Alaric | 25 | 5 |
| e | Alarics Tötung überschreibt, Nachtod immer erlaubt | 28 | 5 |
| **e2** | wie e, Nachtod eng wie in v2.2 | **26** | **5** |

Unter e2 scheitern nur Tests, die die Wortbruch-Erwartung festschreiben: 23 Modultests sowie R6, R22 und G6. Grün werden V3, V17 und drei Modul-todos „Wortbruch an Tieren“ (marl_watch, singnacht, start_glassmere).

**Szenenprobe** (Gold und Weg, `verein/audit/probe_ausgang.txt` im Arbeitsordner):

| Szene | a v2.2 | b Zustand | c erster | **e2** |
|---|---|---|---|---|
| S1 Kapitulation, Geleit, dann Hinrichtung | 0 | 150 beseitigt | 220 Gericht | 150 beseitigt |
| S2 Kapitulation, sofortige Hinrichtung | 0 | 150 | 100 Gnade (Lohn ohne Tat) | 150 |
| S3 Gefangener in der Halle von Fremden getötet | 220 | **0 (kippt)** | 220 | 220 |
| S4 Kreatur flieht, kehrt zurück, wird erlegt | 0 (V3) | 150 erlegt | 120 vertrieben | 150 erlegt |
| S6 Hahn flieht, Hof erreicht, Hahn fällt | 0 | OFFEN | 50 | OFFEN (heilbar) |
| S7 Bandit ergibt sich Fremden, Alaric richtet ihn (V17) | 90 (falsch) | 0 | 90 (falsch) | 0 |

**Folgen, die zu entscheiden sind** ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)):

- Eine Hinrichtung nach der Kapitulation zahlt unter e2 den Kampfweg (S1, S2).
- Ein OFFEN wie in S6 muss annehmbar sein. Es bleibt offen, bis Alaric den Hof erneut erreicht.

**Wer sich ergeben kann.** Im Produkt nur feindliche, vernunftbegabte NSC (surrender.js:9-11). Tiere fliehen oder sterben. In Stufe 1a nutzen Etagenköpfe den `DONE`-Zustand des Produkts. Die schlanke STELLEN-Etage zählt den Kopfplatz (schlank/kern.mjs:68).

**Offen:** Ob das Produkt bei `surrendered_to` und späterem Tod den Urheber des Todes speichert, ist nicht geprüft. e2 braucht ihn.

## 8 · RECOVER, neu gedacht: SACHE als Zustand bei Abgabe

**Warum RECOVER pausiert ist.** Bergen scheiterte, weil eine verborgene, bei Veröffentlichung reservierte Identität (`obj.q.<quest>.<key>`, anchors.js:13) freie Erzählung überleben musste. Der Erzähler legte den Gegenstand in den Nachbarort oder erfand eine Kopie. [Kapitel 01](01_BESTAND_UND_LEHREN.md) zählt 15 Blockaden `reserved_quest_object`. In .295 bietet ein neues Brett keinen RECOVER-Vertrag an (rules.json:559, N9-04 vom 11.12.2026: „until it is reworked“). Verträge, die schon hängen oder laufen, behalten ihre Regeln.

**Was das Produkt schon richtig macht.** RECOVER liest bei der Abgabe, ob das Ding in Alarics Hand ist oder er es trägt. Es rastet nichts ein (objectives.js:8-11). Verkauf oder Übergabe macht den Vertrag nicht unmöglich; Alaric kann das Ding zurückholen. Unmöglich ist er erst, wenn das Ding endgültig fort ist (`goneForGood`, anchors.js:59).

**Vorschlag für die Wiederaufnahme in Stufe 1b (Nr. 14 B):**

1. **Kein Gegenstand bei Veröffentlichung.** Das Ding entsteht durch das Bühnengesetz, wenn der Fundort eingerastet ist: in der Hütte, beim Rädelsführer oder bei einem Händler. Der Ort ist ein Atlasort oder ein organischer Ort mit ID, kein Mikrosuchbereich (D4, ENT-431; §13 aus ENT-409).
2. **Die ID bleibt das Ding.** Ablegen, Aufheben, Verkaufen und Zurückkaufen ändern nur den Halter. Daraus folgt ENT-440: Wer das echte Stück zurückkauft, hat es wieder.
3. **Ersatz bindet nicht.** Eine erzählte oder gekaufte zweite „Lohnkiste“ hat eine andere ID. Die Anzeige sagt dann: „Lohnkiste liegt bei Rotzahn.“
4. **Zustand bei der Abgabe.** Das Ding liegt in Alarics Hand oder an der Gilde. Der Tresen zählt (ENT-436); GIVE-DESK wird so vom Fehler zur Abgabeform. Die Abgabe verbraucht das Ding. Das schließt Befund V9: Ein Ding, das für einen erledigten Vertrag schon am Schalter liegt, zahlt nicht noch einmal.
5. **Verloren heißt verloren.** Ist das Ding endgültig fort, etwa in den Fluss geworfen, ist der Weg unerfüllbar. Ein danach erzählter Fund zählt nicht.

**Gegenüber v2.2 weggelassen (E3 §1, §3.4):**

- Die Einrast-Strecke R28 (ununterbrochene Halterkette ab dem vorigen Schritt). In der Probe `s_recover` scheitern ohne sie nur 2 Tests, und beide schreiben R28 selbst fest. B9 bleibt grün.
- `unberuehrt` (ein Siegel darf nie bewegt werden): gestrichen, nur 1 Modul nutzt es.
- Übergabe an einen bestimmten Empfänger (`an`): Stufe 2.
- Die Geberprüfung R20 (`geber_wehrt_sich`): Das regelt im Produkt das Inventar.

**Gedeckte Lücken (historisch, Nutzertest N1–N8 auf .292):** QUEST-18 (aufgehobenes Stück), GIVE-DESK, DROP und die Ortsablehnungen.

**Tests:** v2.2 `kern/kern.test.mjs:200` (Ersatzstück, Rückkauf) und `:215` (Tresen, verlorene Sache); `abenteuerplatz.test.mjs:210` (Rahmen „bergung“: ohne Fundstück keine Zahlung, erzählte Übergabe zählt nicht); Durchgang der Bergung bei Marl Watch in [04 §10.6](04_GILDENBRETT.md). **Grenze:** Diese Tests laufen im Kern v2.2 mit R28. Die reine Zustandsregel lief nur in der Probe `s_recover`.

**Nutzen.** BRINGEN steckt in 24 von 25 Modulen und im Rahmen „bergung“ (E3 §2). Mit BRINGEN-Sache ohne Person steigt die Zahl spielbarer Module in der Audit-Zählung von 9 auf 11. Mit dem vollen Fähigkeitsfilter bleiben es in Stufe 1b 5 bzw. 6 Module; BRINGEN-Sache bringt dort zusätzliche Wege, aber kein zusätzliches Modul (E7 §0 Nr. 3).

**BRINGEN-Sache trägt den Anteil ohne Kampf in 1b [M, E10 §4].** Die Bergung ist in Stufe 1b die einzige Quelle für Angebote ohne Kampf, in Rang F und in Rang E. Ohne sie sinkt der Anteil in F 1b von 34 % auf 0 %, in E 1b mit Radius 4 von 33 % auf 0 %. Kein 1b-Modul ohne BRINGEN-Sache füllt diesen Platz. Mit Fassung als Planerwahl kommt nur pegel_spill_house dazu (2 % der F-Bretter), und das selbst über BRINGEN-Sache. Wer 1b mit „nicht nur Kampf“ begründet, setzt also Nr. 14 B voraus. Erst ab Stufe 2 füllen Geleit und Übergabe den Platz (F 2 ohne Bergung: 35 %).

## 9 · Abbildung auf den Produktcode

**Grundsatz:** vom Produkt aus erweitern. Jeder Kernsatz entsteht als Erweiterung eines vorhandenen Bausteins in `objectives.js` (Liste `BLOCKS`, `contract_terms.js:29`). Der Prototyp ist kein Produktcode und wird nicht portiert.

| Teil | .295 heute | Erweiterung | Stufe |
|---|---|---|---|
| Faltung, Revisionen | `foldChat` (host.js:179), revisions.js | unverändert | – |
| Nur Befehlsphase zählt | `latchEvents` (objectives.js:139), `contractReady` (guild.js:901-904), Firewall | unverändert; für neue Bausteine fortschreiben | 1a |
| ERLEGEN | DEFEAT-Adapter (objectives.js:12), `huntWhyNot` (guild.js:368-397), `huntAllocation` (:428-460) | unverändert; Karte nennt die Landschaft (Anzeige) | 1a |
| RÄUMEN | CLEAR-Adapter (objectives.js:13), `clearEvents` (living.js:1053), `creditContracts` (:305-313), `clearDone` (:1167), `sealRefusal` (:847-859) | Gutschrift unverändert; das Brett prüft das Siegel (heute nicht, E6 §7) | 1a |
| STELLEN-Etage | Bosse nur über den Namen (`cullKind`, guild.js:1999-2000) | **neu:** Prädikat über `slot.role` und `party_work` | 1a |
| `machbar` | `listingsGone` (guild.js:2259), `postBoard` (:2243-2246) | **neu:** Prüfung vor dem Aushang, bei Anzeige und Annahme | 1a |
| Zahlweg | `completeContract` (guild.js:1017), Leistungsschlüssel (:1040-1050), `quest.turn_in` (commands.js:2818) | unverändert; Abgabeort nach Nr. 13 (alt F19) | 1a |
| Determinismus | `activeObjectiveConflict` (contract_terms.js:307), Exklusivschlüssel `object:<anker>` | Bindung je Art als Anzeigeregel; Schlüssel `ebene:` (eine Zeile) | 1a |
| ERREICHEN | REACH (objectives.js:5-7), Familie `reach` (contract_terms.js:31) | nur als Auslöser; kein Auftrag aus REACH allein | 1b |
| Bühnengesetz | `quarry.js`, reservierte Ding-IDs (anchors.js:13); keine Kreatur- oder Personenanker (anchors.js:10) | **neu:** Einträge mit fester ID am Engine-Ort nach Einrasten des Auslösers; Atlas-Präfixe reservieren | 1b |
| STELLEN-Freien | kein Einzelwesen im Freien | **neu:** Bühnenwesen mit Ausgang e2 | 1b |
| Ausgang e2 | `DONE` (living.js:317), `onDefeat` (combat.js:511-512), surrender.js:9-11 | Lesart: Tötung durch Alaric zählt immer; Urheber des Todes prüfen | 1b |
| BRINGEN-Sache | RECOVER (objectives.js:8-11), `heldEvents` (recovery.js:78), `goneForGood` (anchors.js:59); pausiert (rules.json:559) | Fund über das Bühnengesetz; ENT-436 und ENT-440 bauen; Pause aufheben | 1b |
| Wege, Teilstufe | `tiers.full` mit einem oder zwei Wegen (contract_terms.js:334), T1 mit 50 % (:33) | unverändert; mehr nur mit Modulbedarf | Ausbau |

**Neu im Produkt, zusammengefasst:**

1. STELLEN-Prädikat über die Rolle des Platzes (1a).
2. `machbar` vor dem Aushang (1a). Dazu kommen Datenlücken aus [Kapitel 04](04_GILDENBRETT.md): Atlas-Ortszeile beim Aushang, regionale Dungeons für die Gilde, Lohnbänder als Daten (SYNTHESE §4).
3. Bühnengesetz mit festen IDs und reservierten Atlas-Präfixen (1b).
4. STELLEN im Freien mit der Lesart e2 (1b).
5. RECOVER wieder aufnehmen: Fund über die Bühne, Tresen, Rückkauf (1b).

Nicht übernommen werden Wortbruch, Einrast-Strecken, Ordnung, Aufdeckung, Posten, Einmalstätten, Feldkopplung und der Preis einer Wahl. Sie stehen in Teil B.

---

# Teil B · Der Ausbaukatalog

## 10 · Der Kern v2.2 als Prüfstand und Ausbaukatalog

Der Kern v2.2 ([`prototyp/kern/kern.mjs`](prototyp/kern/kern.mjs)) hat 633 Zeilen, davon 495 Codezeilen. Er hat 31 Regeln: R1–R17 aus v2.1 und R18–R31 aus v2.2. Er wurde mit den 25 Abenteuermodulen aus [Kapitel 05](05_ABENTEUER.md) gebaut und angegriffen.

**Warum er nicht portiert wird (E3 §0):**

- Die Befunde kommen fast nur aus Ausbaumerkmalen (unten).
- Kein Modul kommt mit ERLEGEN, RÄUMEN und STELLEN allein aus (0 von 25).
- Viele Regeln sind Geschichtsregeln. Sie lesen nicht den Zustand, sondern die Reihenfolge von Ereignissen. Das Produkt liest Zustand.

**Wozu er bleibt:**

- **Prüfstand:** Vor jeder neuen Regel läuft die einfachere Variante gegen die vorhandenen Spieltests ([`prototyp/tools/varianten.mjs`](prototyp/tools/varianten.mjs), im Arbeitsordner `verein/audit/varianten.mjs`, 75–90 s Laufzeit). Erst wenn eine benannte Spielerwartung kippt, die man behalten will, kommt die Regel.
- **Katalog:** Jede Ausbaustufe holt ihre Merkmale von hier, aber nur mit einem Modul, das sie in einem Vollweg nutzt.

### Die vier Prüffragen

Der Kern v2.2 beschreibt jeden Schritt als eine von vier Prüffragen an den gefalteten Zustand. Sie entsprechen den Produktbausteinen.

| Prüffrage | v2.2 kann | Produktbaustein | Stufe nach E3 |
|---|---|---|---|
| **ORT** | Ankunft an einem Engine-Ort; mit Person (`mit`), mit Ding (`traegt`), vor einer Uhrzeit (`bis`), als Posten (`halten`) | REACH | Auslöser 1b; `mit` 2; `bis` 4; `traegt` gestrichen; Posten → Wachbefehl 4 |
| **AUSGANG** | Population; Ebene; einzelnes Ziel mit `wie` (getötet, geflohen, ergeben); Feld einer Einmalstätte | DEFEAT, CLEAR, STELLEN | Population und Ebene 1a; Ziel 1b (e2); Feld gestrichen bzw. 4 |
| **SACHE** | Halter eines Dings; an einen Empfänger (`an`); nie bewegt (`unberuehrt`) | RECOVER | Zustand 1b; `an` 2; `unberuehrt` gestrichen |
| **WAHL** | getippter Spielerbefehl; erst nach einem Schritt (`nach`); mit Preis | – | 3 ohne Preis; Preis gestrichen |

Dieselben Fragen dienen als **Tabu** eines Weges. „Kein Luchs getötet“ ist `AUSGANG {familie: feline, n: 1}`. Ist es erfüllt, ist der gewaltlose Weg verbaut; die Jagd bleibt offen. Tabu nutzen 15 Module mit 42 verschiedenen Tabus. Unter e2 werden davon nur 3 überflüssig (E3 §1.2). Tabu ist deshalb der erste Ausbau nach BRINGEN.

### Entscheidungen R1–R31 (E3 §1.1, gekürzt)

Legende: **S1** = Stufe 1 (1a oder 1b), meist verkleinert · **E** = durch Einfacheres ersetzen · **X** = streichen · **AB** = Ausbau bei konkretem Bedarf.

| Regel | Inhalt | Entsch. | Ersatz oder Grund |
|---|---|---|---|
| R1 | erzählte Reise bewegt nichts | S1 | in Kernsatz 1 (mit R2, R18) |
| R2 | Zeit nur durch die Engine | S1 | in Kernsatz 1, ohne eigenen Code |
| R3 | Reihenfolge; Ort rastet beim Wiederkommen ein | X | Reihenfolge aus dem Bühnengesetz; AB als `nach` |
| R4 | Geleit prüft das Leben bei der Ankunft | AB | Stufe 2 (BRINGEN-Person) |
| R5 | Posten mit Wachbeginn `halten.ab` | E | Wachbefehl, nur AB (2 Module) |
| R6 | Wortbruch | X | Ausgang e2 |
| R7 | Übergaberegeln (Tote nehmen nichts, Ablegen vor Ort, Gilde nur in der Halle) | E | Produktinventar, Abgabe in der Halle; `an` AB |
| R8 | SACHE als Zustand, `unberuehrt` | S1 | Zustand in Kernsatz 10; `unberuehrt` X |
| R9 | Preis einer Wahl | X | AB erst mit einem zweiten Nutzer (heute 1 Modul) |
| R10 | verdeckte Schritte zählen erst nach Aufdeckung | E | verdeckt ist nur Anzeige |
| R11 | bedingte Auftritte, nichts doppelt | S1 | „nichts doppelt“ in Kernsatz 3; `wahl`/`ausser` AB |
| R12 | NUR TEILSTUFE, Teilstufe mit Tabu | AB | Teilstufe AB; Teilstufe mit Tabu X (0 Nutzer) |
| R13 | Abnahme je Weg | S1 | Kernsatz 8 |
| R14 | Karte, Bühne und Schalter sehen dieselbe Population | S1 | Kernsatz 6 |
| R15 | Einmalstätte | AB | nur wenn eine Produktetage nicht genügt |
| R16 | Feld als Tabu | X | 2 Module |
| R17 | Abgabeort | S1 | Hallennetz in Kernsatz 9; Option „nur aushängende Halle“ X |
| R18 | nur Engine-Ankünfte zählen | S1 | Kernsatz 1 |
| R19 | Engine-Ort, `vorOrt`, `schon_dort` | S1 | Anwesenheit in Kernsatz 4; Gefolge AB |
| R20 | Geber geprüft (`geber_wehrt_sich`) | AB | im Produkt regelt das Inventar |
| R21 | reservierte IDs | S1 | Kernsatz 2, dazu Atlas-Präfixe (V7) |
| R22 | wirksamer Ausgang mit Wortbruch | E | Ausgang e2, eine Zeile |
| R23 | Kopplung Feld ↔ Wesen | X | mit R15 als AB |
| R24 | Posten ab dem vorigen Schritt | E | Wachbefehl |
| R25 | Ordnung für alle Prüffragen | X | `nach` nur auf ausdrücklichen Wunsch |
| R26 | Aufdeckung | X | folgt aus R10 |
| R27 | Bühne je Eintrag | S1 | einfache Form in Kernsatz 3; Ding umsetzen AB |
| R28 | SACHE als ununterbrochene Strecke | E | Zustand bei Abgabe (Kernsatz 10) |
| R29 | Ziel-Tabus sehen den Weltzustand | AB | mit Tabu; in Stufe 1 nur `ziel_schon_bezwungen` |
| R30 | Anzeige (Fenster vor Person, NUR TEILSTUFE, eigene Räumung) | AB | jeweils mit dem Merkmal |
| R31 | Robustheit (`schon_ausgehaengt`, `waehleSwipe`, `vertragFehler`) | S1 | `schon_ausgehaengt` in Kernsatz 11; baut die Engine den Vertrag aus Daten, bleibt von `vertragFehler` nur „Zahlen endlich“ (V6) |

Verteilung: **S1 12, E 7, X 6, AB 6.** Der Sonst-Auftritt S2-K5 bleibt gestrichen; es gibt keinen Bedarf.

### Merkmale, Module und Befunde

| Merkmal | Module mit dem Merkmal | Befunde | Entscheidung |
|---|---|---|---|
| Bühnengesetz | 25 schaffen Wesen, 20 Dinge | 7 | S1 in einfacher Form (§7) |
| verdeckte Schritte | 24 (mechanisch: 38 Schritte in 17 Modulen) | 5–6 | E: nur Anzeige |
| SACHE | 19 | 12 | S1 als Zustand (§8) |
| Geleit `mit`, `traegt` | 16, 6 | 5 | `mit` Stufe 2; `traegt` X |
| Teilstufe | 18 | 1 | AB |
| Tabu | 15 | 2 | AB, Stufe 3 |
| Fassungen | 10 | 0 | X für Stufe 1, AB mit der Bibliothek |
| WAHL, Preis | 6, 1 | 3–4 | WAHL Stufe 3; Preis X |
| Einmalstätte | 3 | 9 | AB |
| `ausser` | 3 | 4 | X; AB erst, wenn ein Modul ohne nicht spielbar ist |
| Wortbruch | Tabu 3, `wortbruch:true` 0 | 9 | X |
| Posten | 2 | 6–7 | E Wachbefehl, AB |
| Feldkopplung | 2 | 4 | X |
| Paare, Lagen | 1, 2 | 2 | AB |

Quelle: E3 §1.2 und §2. Die Befundzahlen je Merkmal überlappen, weil ein Befund mehrere Merkmale berührt.

**Module je Ausbaustufe.** Zwei Zählungen gibt es:

| Zählung | nur ERLEGEN/RÄUMEN/STELLEN | + ERREICHEN als Auslöser | + BRINGEN | + Tabu | alles |
|---|---|---|---|---|---|
| Audit, nur Bausteinkategorien, mindestens ein Vollweg (E3 §2) | 0 | 9 | 17 (Sache und Person) | 21 | 25 |

| Fähigkeitsfilter (E7 §2.2), Module (Vollwege) | 1a | 1b | 2 | 3 | 4 |
|---|---|---|---|---|---|
| streng nach SYNTHESE | 0 | 5 (7) | 5 (10) | 6 (11) | 24 (73) |
| mit Fassung als Planerwahl | 0 | 6 (11) | 9 (28) | 12 (39) | 24 (73) |

Der Filter ist strenger als das Audit. Er prüft auch Bühne, Fassung, Lage, Paar und Teilstufe. In Stufe 1b sind streng spielbar: kristallbrut, marl_watch, mud_king, start_alderwatch und start_glassmere. Alle fünf müssen auf passende Orte in .295 umgehängt werden (E7 §0 Nr. 4).

**Fassungen.** Verdeckte Wahrheiten, etwa wer der Täter ist, schreibt ein Modul als Fassungen. Der Planer zieht die Fassung bei Veröffentlichung deterministisch aus Kampagnensaat und Abenteuer-ID (`fmix32`, wie ENT-284/295 es verlangen). Swipe, Edit und Reload würfeln nie neu. So wird der Edit kein Orakel. Für Stufe 1 ist das gestrichen, weil die Vielfalt aus den Daten kommt. Als Planerwahl öffnet es in 1b ein sechstes Modul (pegel_spill_house).

**Einmalstätten.** Das sind kleine Orte, die ein Abenteuer besetzt: der leere Turm am Eisenweg, die White Kilns, die Bellwater Crypt. Sie entstehen mit ihrem Aushang, kehren nie wieder, und ein Feld kann an eine Anführerin gekoppelt sein. Nur 3 Module brauchen sie, aber sie erzeugten 9 Befunde. Im Produkt haben Dungeon-Wurzeln eine Erneuerung (`dungeon.reset`, living.js:274). Einmalstätten kommen nur, wenn eine Produktetage nicht genügt.

### Befundverteilung

Alle Kernbefunde aus Red Teams, Kernbau und Prüfung (B1–B20, V1–V19, Stapel wf2 und wf3), je nach Hauptursache einem Merkmal zugeordnet (`verein/audit/befunde_merkmal.txt` im Arbeitsordner):

| Bereich | Befunde | Anteil |
|---|---|---|
| Grundmechanik (10) und Gerüst (1) | 11 | 16 % |
| BRINGEN | 16 | 24 % |
| übrige Ausbaumerkmale: Wortbruch 9, Stätte/Feld 9, Posten 6, verdeckt 5, `ausser` 4, WAHL/Ordnung 3, Tabu 2, Paare/Lagen 2, Teilstufe 1 | 41 | 60 % |
| **Summe** (4 inhaltliche Dubletten, 64 verschieden) | **68** | 100 % |

Die Grundmechanik ist trotzdem der größte Codeblock: 248 Codezeilen, dazu 51 für das Gerüst. Alle Ausbaumerkmale zusammen haben 196 (`verein/audit/zeilen_stufen.txt`).

## 11 · Red-Team-Geschichte und Lehre

| Schritt | was geschah | Ergebnis |
|---|---|---|
| Vier Red Teams (Stapel S1–S4) | Nach jedem Stapel von Abenteuern griff ein unabhängiges Red Team an: Lohn ohne Tat, doppelter Lohn, Erzählung bewegt Mechanik, unfaire Sackgassen, Reihenfolge, Fremde, Revisionen. Inhaltsfehler behoben sie selbst. Kernfehler hielten sie als vorgemerkte Tests fest | 49 vorgemerkte Tests, rund 30 verschiedene Kernbefunde → **v2.1** mit R1–R17 |
| Kernbau v2.2 | Angriffe auf v2.1 (B1–B20) und weitere Stapelbefunde | R18–R31; 38 von 39 Befunden behoben; S2-K5 (Sonst-Auftritt) bewusst offen |
| Unabhängige Prüfung von v2.2 | Angriff auf den Kernumbau selbst (siehe unten) | 16 gehaltene Angriffe, 19 Befunde |
| Kernaudit E3 | alle 68 Befunde nach Merkmal geordnet, einfachere Varianten geprobt | 31 Regeln → 11 Kernsätze |

**Die Befundgruppen der Red Teams und was aus ihnen wurde:**

| Befundgruppe (Stapel) | Regel in v2.1/v2.2 | heute |
|---|---|---|
| erzählte Reise zählt wie eine Engine-Reise (S3, S4) | R1 → R18 | Kernsatz 1 |
| erzählte Zeit schließt Fristen (S4) | R2 | Kernsatz 1 |
| Tod nach der Ablieferung (S2–S4, acht Abenteuer) | R4 | Stufe 2 (Geleit) |
| Wortbruch nach der Kapitulation (S1–S4) | R6, R22 | gestrichen, Ausgang e2 |
| Ort zu früh besucht, stiller Softlock (S1–S3) | R3, R25 | gestrichen; Reihenfolge aus dem Bühnengesetz |
| verdeckte Orte vor ihrer Aufdeckung (S2) | R10, R26 | verdeckt ist nur Anzeige |
| Ablage aus der Ferne, Übergabe an Tote (S3, S4) | R7, R20 | Produktinventar, Abgabe in der Halle |
| Kosten ohne Buchung (S2, S3) | R9 | gestrichen |
| Abnahme wegen eines einzigen Weges (S2, S3) | R13 | Kernsatz 8 |
| Anzeige anders als Schalter (S2–S4) | R14 | Kernsatz 6 |
| Einmalstätten (S1, S3, S4) | R15, R16, R23 | Ausbau bzw. gestrichen |
| Posten ohne Wachbeginn (S2, S4) | R5, R24 | Wachbefehl, Stufe 4 |
| Abgabe in einer fremden Halle (S1–S4) | R17 | keine Regel: Entscheidung Nr. 13 (alt F19), Hallennetz wie im Produkt |

**Die Prüfung von v2.2.** Zum Schluss hat eine weitere unabhängige Prüfung den Kernumbau v2.2 selbst angegriffen ([`prototyp/kern/kern_v22.angriff.test.mjs`](prototyp/kern/kern_v22.angriff.test.mjs)). 16 Angriffe hielten (H1–H16). Zum Beispiel bewegt eine erzählte Heimreise weder Alaric noch sein Gefolge, auch nicht über Swipe und Reload (H1). Die Prüfung fand **19 Befunde (V1–V19): 4 hoch, 9 mittel, 6 gering.** 6 davon sind Regressionen gegenüber v2.1 (V1–V6). Alle 19 stehen als todo-Tests in der Datei. Keiner ist ein offener Fehler. Lauf am 15.12.2026 [M]: `kern/*.test.mjs` ergibt 134 Tests, 114 bestanden, 0 fehlgeschlagen, 20 todo (19 Befunde und S2-K5).

| Befund (hoch) | was passiert | Merkmal | unter der neuen Linie |
|---|---|---|---|
| V1 | Der Posten prüft Getragenes und Gefolge nicht mehr. „Singnacht der Ader“ zahlt 340 G und 3.750 XP, ohne dass Alaric das Prisma je nimmt | Posten | entfällt: Posten → Wachbefehl, Stufe 4 |
| V2 | Der Posten misst die Anwesenheit mit der Minute des vorigen Schritts. Stellt die Engine die Zeit auf 23 Uhr, ist „nacht“ unmöglich | Posten | entfällt; der Wachbefehl urteilt in 9 von 9 Probeszenen richtig (E3 §3.2) |
| V3 | Eine Tötung nach eigenem „geflohen“ gilt auch bei Tieren als Wortbruch | Wortbruch | entfällt mit e2; der todo-Test wird grün |
| V7 | Eine erzählte Figur mit Atlas-ID (`dusk.`, `vale.` …) hebelt die Geber- und Empfängerprüfung aus; die Zollkiste ist aus der Halle greifbar | BRINGEN, R21 | **bleibt relevant:** Kernsatz 2 reserviert die Atlas-Präfixe |

Verteilung der 19 Befunde: 4 in der Grundmechanik (V5, V6, V18, V19; V5 und V18 entfallen, wenn die Engine die Verträge aus Daten baut), 5 in BRINGEN (V7, V8, V9, V13, V16), 10 in übrigen Ausbaumerkmalen (Posten 2, Wortbruch 2, verdeckt 2, WAHL/Ordnung 2, `ausser` 1, Stätte 1). Drei der vier hohen Befunde liegen also in Merkmalen, die Stufe 1 streicht oder ersetzt.

### Die Lehre (E3 §4)

Jede Runde Red Team hat den Kern sicherer gemacht. Sie hat ihn aber auch größer gemacht, und die neuen Regeln erzeugten neue Befunde. Die Prüfung von v2.2 fand 6 Regressionen. E3 zieht daraus sieben Empfehlungen:

1. **Vom Produkt aus erweitern statt den Prototyp portieren.** Jede Regel entsteht als Erweiterung eines vorhandenen Bausteins in `objectives.js`. Für Stufe 1 braucht es genau einen neuen Baustein (STELLEN) und `machbar` am Aushang.
2. **Eine Regel nur mit Bedarfsnachweis.** Ein Rahmen oder freigegebenes Modul nutzt sie in einem Vollweg, und ein Spieltest kippt ohne sie. Mit diesem Maßstab wären `wortbruch:true` (0 Nutzer), `teil.tabu` (0), `unberuehrt` (1), `wahl.preis` (1), Feldkopplung (2) und Posten (2) nie entstanden. Allein Wortbruch, Kopplung und Posten tragen 9 + 4 + 6 Befunde. Der Bedarfsnachweis gilt für jede neue Regel über den Umfang von Stufe 1b hinaus, also für die Stufen 2–4. Stufe 1b selbst begründet der Auftrag: Die übrigen Angebote sollen freier werden, nicht jede Quest braucht einen Kampf (Auftrag §3, §4). Ihre Bausteine haben Vollwege in Rahmen und Modulen (§1, [05](05_ABENTEUER.md) §2). Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. Die Lohnanteile der Rahmen sind bis dahin eine Annahme [A].
3. **Erst Zustand, Geschichte nur bei Bedarf.** Ausgang e2, SACHE bei Abgabe und REACH ab der Annahme lesen den Zustand wie das Produkt. Wortbruch, Einrast-Strecke, Ordnung und Aufdeckung sind Geschichtsregeln. Gerade sie erzeugten die meisten Befunde.
4. **Die Reihenfolge entsteht aus dem Bühnengesetz, nicht aus einer Regel.** Ein Ziel, das erst nach dem Auslöser existiert, braucht weder R3/R25 noch R10/R26.
5. **Erst die Semantik proben, dann bauen.** Vor jeder Regel läuft eine einfachere Variante gegen die vorhandenen Spieltests (etwa eine Minute).
6. **Der Planer filtert nach Fähigkeiten.** Er hängt nur Rahmen und Module aus, deren Bausteine schon gebaut sind. Ein Modul erzwingt so nie eine Regel. Es wartet, bis sein Baustein Stufe ist.
7. **Ausbau in der Reihenfolge des gemessenen Nutzens:** BRINGEN-Person (Geleit), dann Tabu, dann WAHL ohne Preis und `nach`. Erst danach Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare/Lagen und Fassungen, jeweils nur mit dem auslösenden Modul.

## 12 · Grenzen und offene Punkte

| Punkt | Stand | nächster Schritt |
|---|---|---|
| Echte Läufe | Beide Kerne sind nur gegen modellierte Ereignisse getestet. Produkttests von .295 liefen in dieser Forschung nicht; main meldet `test:release` grün (5.141/5.141, SYNTHESE §7) | erster Prüfschritt einer Umsetzung: Kernsätze gegen echte Spielzüge |
| 1b im Prototyp | Abenteuer laufen über den Kern v2.2. e2 und SACHE als Zustand sind nur Varianten (E3 §3). Die Abgabe im schlanken Abenteuerbuch prüft keine Erfüllung, nur den erlaubten Weg (Platzhalter, [04 §10.6](04_GILDENBRETT.md)) | v2.2 per Variante auf e2 und `s_recover` umstellen oder 1b schlank bauen |
| Anteil ohne Kampf in 1b | kommt ganz aus der Bergung (BRINGEN-Sache); ohne sie 0 % (E10 §4) | Nr. 14 B zusammen mit Nr. 1 entscheiden |
| STELLEN im Freien | im Produkt nicht geprobt. Zwei Wege: Bühnen-Einzelwesen (neu) oder DEFEAT mit n = 1 und Sonderrolle (vorhanden, aber nur in Etagen) | Probe im Produktmodell |
| Urheber des Todes | ob das Produkt nach `surrendered_to` den Urheber eines Todes speichert, ist nicht geprüft | vor e2 klären |
| Zählgebiet = Landschaft | Annahme [S]. Im Produkt hängt `huntRegion` an `umland_of` nach der Materialisierung | gegen einen materialisierten Produktzustand prüfen (E6 §12 Nr. 2) |
| Vollständiges Kill-Ereignis | die Kurzform ergänzt Level, Alter und Kampfende optimistisch | im Kern verlangen, sonst `unvollständig` (E6 §12 Nr. 3) |
| Zuteilungsorakel | teilt die Zuteilungsregel mit dem Kern | Gegenprobe mit `huntAllocation` auf echtem Zustand |
| Gruppen | der Prototyp kennt nur `pc`, `andere`, `kompanie`; das Produkt zählt die Partei (`party_work`, guild.js:379, :392) | mit der Produktanbindung |
| Jagdtiere aus der Erzählung | zählen nie, wie im Produkt (guild.js:374-378, :391); die Anzeige nennt den Grund | keiner |
| Routen und Wegmarken | Reisen sind im Prototyp Punkt zu Punkt; das Produkt hat Eskortenrouten | mit Stufe 2 (Geleit) |
| Wiederkehrende Fenster, Dinge mit Zustand | nicht ausdrückbar; die Module umgehen beides | nur mit auslösendem Modul (Stufe 4) |
| Entscheidungen | Hinrichtung zahlt unter e2 den Kampfweg (Nr. 10); OFFEN wie in S6 annehmbar (Folge von e2, §7); Sonderrollennamen als Gildenwissen (Nr. 7); Abgabeort Nr. 13 (alt F19); RECOVER als Zustand bei der Abgabe (Nr. 14); ENT-420 an die Produktzählung anpassen (Nr. 26, §1.1) | [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) |
