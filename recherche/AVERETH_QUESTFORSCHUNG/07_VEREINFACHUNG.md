# 07 · Architekturvereinfachung: Die Engine verwaltet, das Modell erzählt

**Anlass** ist die Nutzerergänzung „Architekturvereinfachung“ vom 15.12.2026. Sie verlangt eine Questarchitektur, die von Anfang an einfach, kreativ und zuverlässig ist. Das Modell soll seine Kapazität für Abenteuer nutzen, nicht für Verwaltungsfelder. Sie stellt sechs Fragen zur kritischen Prüfung (§2).

**Grundlage** ist Produkt .295 (A0 `c7958ede`, nur gelesen) und main `c4b91557`. Es gab keine Modell- und keine Netzaufrufe. Alle Zahlen stammen aus Code, Daten, vorhandenen Logs oder dem Prototyp [`prototyp/schlank/`](prototyp/schlank/).

**Kennzeichen:** [M] gemessen, [S] Schätzung, [A] Annahme des Prototyps. Arbeitsnotizen stehen unter [`arbeitsnotizen/`](arbeitsnotizen/README.md). Produktstellen stehen als Text, zum Beispiel guild.js:368-397.

**Lesehilfe P, T, R:** Die Kürzel bezeichnen hier vier Dinge. P1 bis P4 in §3.4 sind die Planerregeln (P1 erstes Brett, P2 Räumung, P3 Auffüllen, P4 Angebotswechsel). T1, T2, T3 und T5 in §6.8 sind die neuen Mindesttexte für Erzähler und Lorebook; E4 §7 vergibt keine Nummer 4. R1 bis R31 in §7 sind Regeln des Kerns v2.2 ([03 §10](03_ERFUELLUNGSKERN.md)). R0 bis R4 sind Ringe, also der Abstand eines Orts zur Halle ([04 §6](04_GILDENBRETT.md)). Ringe und Radius dienen nur der Auswahl am Brett. Sie sperren nie eine Reise und sind keine neue Reisehierarchie. T1 in 01 und 03 ist dagegen die Teilstufe des Produkts (contract_terms.js:33). In den Arbeitsnotizen heißen P und T noch R ([Lesehilfe](arbeitsnotizen/README.md)).

Der Grundsatz der Empfehlung ([SYNTHESE](arbeitsnotizen/SYNTHESE.md) §1):

> **Die Engine wählt, bindet, prüft und zahlt. Das Modell erzählt.**

## Auf einen Blick

1. **Das Brett braucht keinen Modellaufruf.** Ein Planer aus .295-Daten legt es im Mittel in unter 1 ms an [M]. Damit entfällt der Brettaufruf: Heute dauert ein Brett auf der Nutzerroute im Median 82 s, und im Harness brauchten 46 % von 212 Brettanlässen einen zweiten Aufruf (§1). Der erzählte Lesezug bleibt; seine Eingabe wird kürzer, wie lange er dann dauert, ist ungemessen (§5).
2. **Das Modell setzt kein Verwaltungsfeld mehr.** Ein Auftrag ist `{Baustein, Ziel, Anzahl?}` plus drei Textfelder. Ein Abenteuerrahmen ist `{rahmen, ort, ziel}`. Alles Mechanische leitet die Engine aus den Daten ab. Vier dieser Ableitungen sind neue Formeln für Vertragsfelder. Dazu kommen die Ringe als neue abgeleitete Ebene für die Auswahl am Brett (§2, §4).
3. **Wenige Bausteine, vom Produkt aus.** Stufe 1a braucht ERLEGEN, RÄUMEN und STELLEN an einer Etage. Stufe 1b ergänzt ERREICHEN als Auslöser, BRINGEN einer Sache und STELLEN im Freien. Vier davon gibt es im Produkt schon: DEFEAT, CLEAR, REACH, RECOVER (§3).
4. **Kreativ wird es erst mit Stufe 1b.** Stufe 1a allein liefert die alte Zusammensetzung: 75 % der F-Bretter sind 1 Räumung + 4 Jagden, 100 % sind Kampf. Der Abenteuerplatz bringt in Rang F auf 100 % der Bretter ein Abenteuer und auf 34 % ein Angebot ohne Kampf (§3.4). Diese 34 % kommen ganz aus dem Rahmen Bergung. Sie setzen voraus, dass RECOVER als BRINGEN-Sache wieder angeschaltet wird (Vorschlag Nr. 14 B); ohne Bergung sind es 0 %. Es gibt keine Quote je Questfamilie, aber einen Abenteuerplatz, der in Rang F beim Tagesbrett immer belegt ist (rollierend 3.588 von 3.600).
5. **Streichen statt überlagern.** Vorschlag: Sofort entfallen je Aufruf 3.086 Zeichen im Extractor, 976 im Planner und 779 im Erzählervertrag (Stufe 0). Mit Stufe 1a entfallen der Brettprompt (13.403 Zeichen) und etwa 82.600 Zeichen Brett-Code. Neu sind nur drei kurze Texte mit 244, 175 und 220 Zeichen (§6); T5 hat in der Fassung zum Tagesbrett 237 Zeichen (ungeprüft, §6.8).
6. **Der Erfüllungskern soll von 31 Regeln auf 11 Kernsätze schrumpfen.** Die gestrichenen Geschichtsregeln (Wortbruch, Posten, Ordnung, Aufdeckung) erzeugten die meisten Befunde. ERLEGEN zählt jetzt wie das Produkt: 0 falsche und 0 nicht erkannte Erfüllungen bei 947 wahren, gegenüber 41 und 500 bei exakter Population (§7).
7. **Grenzen:** Alles lief offline. Ob die Stimme der Aushänge und die Abenteuerrahmen spielenswert sind, zeigt nur ein Spieltest mit Modellaufrufen. Die Produkttests von .295 liefen in dieser Forschung nicht (§8).

**Ausprobieren:** [`Schlankes-Brett.html`](Schlankes-Brett.html) im Browser öffnen (offline, ohne Server). Die Seite zeigt Stufe 1a und mit dem Schalter „Stufe 1b“ den Abenteuerplatz: was die Engine ableitet, die Stimmen N, K und O, was entfällt und eine Ereignisprobe gegen den Kern. Weitere Beispielbretter stehen in §3.4 und in [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §6.

![Schlankes Brett, Ashbridge Tag 1: fünf Aushänge ohne Modellaufruf, rechts die Ableitung jedes Felds aus .295](bilder/01_startbrett_f_engine_ableitung.jpg)

## 1 · Warum: was der Brettgenerator heute kostet

Heute schreibt das Modell je Aushang Ort, Art, Körper, Levelfenster, Anzahl, Etage, Stufe, Questtyp und Lohn ([V1](arbeitsnotizen/V1_BRETTGENERATOR.md) §0). Die Engine prüft diese Werte danach gegen ihre eigenen Daten oder überschreibt sie (guild.js:1325-1331, :2205-2209).

| Größe | Wert | Quelle |
|---|---|---|
| Brettprompt je Aufruf (Alderwatch, Rang Novice) | **13.403 Zeichen** (System 11.831 + Nutzer 1.572), 42 Regelblöcke | V1 §0, §1 [M] |
| davon entbehrlich, wenn die Engine plant | 68,1 % entfällt, 28,9 % wird einfacher, 2,8 % bleibt | V1 §1 [M] |
| echte Antwort (Brett Tag 1) | **109 Antwortfelder** (Blattfelder des JSON), 3.818 Zeichen | V1 §2 [M] |
| davon kreativ | **15 Felder** (32,8 % der Zeichen); 43 redundant, 51 aus Daten ableitbar | V1 §2 [M] |
| Prüf-, Reparatur- und Ersatzstellen im Code | 45 | V1 §0 [M] |
| Brettanlässe mit zweitem Aufruf (Harness, 212 Anlässe) | **46 %** (98) | [V4](arbeitsnotizen/V4_BRETTLAEUFE.md) §0 [M] |
| Brettanlässe ohne Brett | 5,7 % (12), alle beim Startbrett | V4 §0 [M] |
| gültige Bretter mit 4 statt 5 Aushängen | 33 von 200 | V4 §0 [M] |
| Dauer je Brett, Nutzerroute ab .276 (15 Anlässe) | **Median 82 s**, Mittel 100 s, höchstens 190 s | V4 §2.2 [M] |
| ein Brettaufruf gegen eine Erzählung (Median) | 71 s gegen 24 s, etwa das Dreifache | V4 §2.2 [M] |
| Anteil der Reparaturaufrufe an der Brettzeit | 22 % (Harness), 34 % (Nutzerroute) | V4 §0 [M] |

**Warum repariert wurde** (98 Reparaturtexte, V4 §4.2) [M]:

| Grund | Fälle | gehört künftig |
|---|---|---|
| Schema: erfundene Zusatzfelder (`habitat.where`, `place`, `site`, `parent`, `level` …, `objectives[].id`) | 57 Reparaturen | Engine (Ort, Population) |
| Schema: Pflichtfeld fehlt | 4 Reparaturen | Engine |
| Inhalt, 35 Reparaturen mit 87 Ablehnungen: Levelfenster | 47 Ablehnungen | Engine (Fenster aus Daten) |
| Inhalt: Einstiegsgegner zu stark | 28 Ablehnungen | Engine (Startregel) |
| Inhalt: Habitat am falschen Aushangtyp / Körper / Lebensalter / `partial` | 7 / 3 / 1 / 1 | Engine |
| JSON unlesbar / Brett zu groß | 1 / 1 | entfällt ohne Aufruf |
| **Titel, Auftraggeber, Anlass** | **0** | Modell (Stimme) |

**Folgerung:** Die Fehler liegen genau in den Feldern, die die Ergänzung der Engine zuweist. An den kreativen Feldern scheiterte kein Brett. Die Zuordnung der Fehler zu künftigen Engine-Feldern ist eine Annahme von V4 (§0 Nr. 10) [A].

**Grenze:** Gemessen wurde auf den Builds .276 bis .290. Prompt und Ablehnungsprüfungen sind in .295 unverändert (V1 Einordnung, V4 §1). Einen Lauf auf .295 gibt es nicht.

## 2 · Die sechs Fragen der Ergänzung

Belegstärke heißt hier: **hoch** = gemessen oder im Code nachgewiesen, **mittel** = gemessen mit wichtiger Annahme, **niedrig** = nur im Spieltest prüfbar.

### Frage 1 · Welche Informationen muss das Modell tatsächlich kreativ erzeugen?

- **Antwort:** Am Brett kein Pflichtfeld. Das Modell gibt den Aushängen eine Stimme, und zwar im ohnehin laufenden Zug, in dem der Erzähler das Lesen des Bretts erzählt (Stimme N, §5). Im Spiel gestaltet es Szenen, Figuren, Komplikationen und Lösungswege. Ab Stufe 1b gestaltet es außerdem die Engine-Rahmen aus (Bergung, Kopfgeld, Einstieg). Abenteuermodule schreibt ein Autor offline.
- **Was das Modell nicht mehr setzt:** Ort, Art, Fenster, Stufe, Lohn, Bedingung, Anzahl ([SYNTHESE](arbeitsnotizen/SYNTHESE.md) §1).
- **Ehrlich:** In Stufe 1a bekommt das Modell nur die Stimme. Abenteuerstoff, den es ausgestalten kann, entsteht erst mit dem Abenteuerplatz in Stufe 1b.
- **Zahlen:** 15 von 109 Antwortfeldern waren kreativ (V1 §2) [M]. Titel, Auftraggeber und Anlass verursachten 0 Reparaturen (V4 §0) [M]. In Rang F, Stufe 1b, kommen 93 % der Abenteuer aus Rahmen, die der Erzähler ausgestaltet (E7 §5.1) [M].
- **Belege:** [E1](arbeitsnotizen/E1_SCHLANK_BAU.md) §0, [E2](arbeitsnotizen/E2_SCHLANK_STIMME.md) §0, §6, [E4](arbeitsnotizen/E4_STREICHLISTE.md) §4 (QUEST FRICTION bleibt), [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md) §4.
- **Stärke:** **hoch**, dass die Verwaltungsfelder nicht vom Modell kommen müssen. **Niedrig**, ob Stimme und Rahmen die Aushänge spielenswert machen: Das prüft nur ein Spieltest (E2 §8).

### Frage 2 · Welche Informationen kann die Engine aus vorhandenen Daten selbst ableiten?

- **Antwort:** Ort, Ring und Weg, Art, Körper, Familie, Fenster, Gruppe, Spur, Gefahr, Anzahl, Questlevel, Questtyp, Lohn, XP, Dauer, Abschlussbedingung und Kartenmarkierung (Tabelle §4.2).
- **Vier neue Formeln für Vertragsfelder** (keine Produktdaten, als Entscheidung ausgewiesen): Questlevel = Fensteruntergrenze; Anzahl = gerundetes Mittel der Gruppengröße; Lohn linear im Lohnband; Questtyp einer Jagd = standard.
- **Eine neue abgeleitete Ebene**, keine Formel für ein Vertragsfeld: die Ringe R0–R4 aus den Straßen der Atlasplatten. Sie dienen nur der Auswahl am Brett und sperren keine Reise.
- **Produktlücken**, die eine Umsetzung schließen muss (E1 §8):
  - L1: Atlas-Ortszeile beim Aushang anlegen (heute nur bei einer Kartenmeldung, world.js:237-260 und :312).
  - L2: regionale Dungeons für die Gilde sichtbar machen (`guild: []`, regional_dungeons.js:68). Ohne L2 sind 10 von 13 Dungeonwurzeln nicht aushängbar.
  - L3: Ring und Weg als Produktfunktion oder Datenfeld.
  - L4: Lohnbänder als Zahlen (heute Prosa in rules.json:538, :545).
- **Zahlen:** `auftrag.test.mjs:72` leitet alle 784 möglichen Aufträge aller Hallen in F und E bis Ring 4 ab (736 ERLEGEN, 24 RÄUMEN, 24 STELLEN) [M]. Die Zählung nach Produktregel hat in der Robustheitssimulation 0 falsche und 0 nicht erkannte Erfüllungen (§7.4).
- **Belege:** E1 §2, [E6](arbeitsnotizen/E6_ANGLEICH.md) §2, §9, [V3](arbeitsnotizen/V3_WELTDATEN.md) §1.
- **Stärke:** **hoch** für die Daten. **Mittel** für die neuen Formeln: Sie sind plausibel, aber Nutzerentscheidungen (zum Beispiel zahlt E 15–17 weniger als F 12–14, [E5](arbeitsnotizen/E5_KRITIK.md) §5).

### Frage 3 · Welche JSON-Felder sind redundant oder technisch unnötig?

- **Antwort:** Mit Stimme N gibt es kein Brett-JSON mehr. Der schlanke Auftrag hat ein bis zwei Eingabefelder und drei Textfelder, der Rahmen drei Felder. Im Extractor sind die Typen `quest.ready` (samt `alternative`) und `quest.close` sowie die Regeln zu GATHER-Mengen, Beweis und ESCORT heute schon wirkungslos (S0). `quest.progress` und das Paket um `listing.gone` entfallen mit Stufe 1a (§6.4).
- **Zahlen:** Heute sind 51 von 109 Antwortfeldern aus Daten ableitbar und 43 redundant (V1 §2) [M]. Nach Zeichen sind 27 % der Antwort kreativer Text, 27 % ableitbare Werte, 18 % Kopien oder Konstanten und 28 % JSON-Syntax (V4 §0) [M]. 57 der 98 Reparaturen betrafen Felder, die das Modell erfunden hatte.
- **Rest im Prototyp:** Er speichert den ganzen abgeleiteten Vertrag, auch zur Anzeige. Dadurch stehen Doppelfelder darin (`anzahl` neben `bedingung.anzahl`, `ziel` neben `wahl`). Welche Felder das Produkt beim Aushang festschreibt, ist offen (E5 §3).
- **Belege:** V1 §2, V4 §6, E4 §1b, §3.
- **Stärke:** **mittel bis hoch.** Gemessen ist der Bestand. Eine Feldliste für den gespeicherten Produktvertrag fehlt.

### Frage 4 · Welche bisherigen Regeln und Einschränkungen werden überflüssig?

- **Antwort:** Der ganze Brettprompt, der Brett-Code mit Prüf- und Reparaturschleife, fünf von neun Planerregeln, 19 von 31 Kernregeln und alle Erfüllungsregeln, die nur Altverträge bedienen.
- **Zahlen** [M]:
  - Brettprompt 13.403 Zeichen je Aufruf → 0.
  - Brett-Code ≈ 82.619 Zeichen in 16 Abschnitten, darin die meisten der 45 Prüf- und Reparaturstellen und der Reparaturaufruf (E4 §1c).
  - Planerregeln 9 → 4. Es entfallen Spreizung, Seltenheitsquote 20 %, Frische 6 Tage, Schonung und Folge; Seltenheit und Folge kehren erst mit Modulen zurück, als Gewicht. „Zwei Kämpfe ohne Räumung“ wird zu „mindestens ein weiterer Kampf“ und folgt aus dem Auffüllen (E1 §7, E3 §5).
  - Erfüllungskern 31 Regeln → 11 Kernsätze. 19 Regeln werden in Stufe 1 ersetzt (7), gestrichen (6) oder in den Ausbau verschoben (6) (E3 §1.1, §4).
  - Sofort, ohne neue Architektur (S0), je Aufruf: Extractor −3.086, Planner −976, Erzähler −779 Zeichen (E4 §2–§4).
  - Lorebook-Eintrag #28: 1.077 → 220 Zeichen (E4 §5; rollierende Fassung, zum Tagesbrett 237, §6.8).
- **Belege:** [E3](arbeitsnotizen/E3_KERNAUDIT.md), E4, §6 und §7 dieses Kapitels.
- **Stärke:** **hoch.** Grenze: Die Streichungen S0 setzen voraus, dass CONTRACT_SINCE angehoben wird (runtime.js:109) und dass die Pre-Beta-Regel gilt ([Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), „Spielstände vor der Beta“). Produkttests liefen nicht.

### Frage 5 · Lassen sich die Questarten über wenige gemeinsame Grundbausteine abbilden?

- **Antwort:** Ja, in zwei Schritten.
  - **Brett (Stufe 1a):** Drei Bausteine reichen: ERLEGEN, RÄUMEN, STELLEN an einer Etage.
  - **Abenteuer (Stufe 1b):** Drei Bausteine reichen nicht. Kein Modul der Bibliothek ist damit spielbar. Mit ERREICHEN als Auslöser, BRINGEN einer Sache, STELLEN im Freien, dem Bühnengesetz und dem Ausgang e2 (§3.3) werden Module und alle drei 1b-Rahmen spielbar.
  - Vier der sechs Bausteine gibt es im Produkt schon (contract_terms.js:29). Neu ist nur STELLEN: an der Etage als Prädikat, im Freien mit dem Bühnengesetz.
- **Belege:** E3 §2, E7 §2, SYNTHESE §2.
- **Stärke:** **hoch** für die Zählung (Code-Analyse aller 25 Module, Abgleich mit dem Audit in E7 Test 2). Grenze: Sie misst den Modulkatalog, der für den Kern v2.2 geschrieben wurde, nicht den Bedarf der Spieler (E5 §5).

**Zahlen** (25 Module, Fähigkeitsfilter aus E7 §2.2) [M]. Ein **Vollweg** ist ein vollständiger Lösungsweg eines Moduls von der Annahme bis zur Abgabe. **Spielbar** heißt: Mindestens ein Vollweg nutzt nur Bausteine der Stufe.

| Stufe | spielbare Module (Vollwege), streng | mit Fassung als Planerwahl |
|---|---|---|
| 1a | 0 | 0 |
| 1b | 5 (7) | 6 (11) |
| 2 (Geleit) | 5 (10) | 9 (28) |
| 3 (Lösungswege) | 6 (11) | 12 (39) |
| 4 (alles) | 24 (73) | 24 (73) |

Die gröbere Zählweise des Audits (nur Kategorien, ohne Bühne, Fassung, Lage und Paar) ergibt 0 / 9 / 11 / 17 Module: mit drei Bausteinen / mit ERREICHEN als Auslöser / zusätzlich BRINGEN-Sache / zusätzlich BRINGEN-Person (E3 §2, E7 §2.3). BRINGEN-Sache bringt im vollen Filter zusätzliche Wege, aber kein zusätzliches Modul.

### Frage 6 · Können einfachere Verträge ungültige Generierungen und Reparaturaufrufe vermeiden?

- **Antwort:** Am Brett ja, vollständig.
  - Mit Stimme N gibt es keinen Aufruf, also kein ungültiges Brett und keine Reparatur.
  - Rahmenverträge baut die Engine aus Daten. Module werden offline geschrieben und geprüft (Lint).
  - Falls je ein Kreativaufruf (Stimme K) nötig wird: Sein Parser ist total, jede Antwort ergibt ein gültiges Brett. Fehlt etwas, gilt der Datentext. Einen Reparaturaufruf gibt es nicht.
- **Zahlen:** Heute 46 % zweite Aufrufe und 5,7 % ohne Brett (V4) [M]. Der K-Parser bestand 12.000 zufällige und feindliche Antworten; alle 32 Mutanten des Parsers fielen auf (E2 §4, §9) [M].
- **Was bleibt:** Die Fehlerklasse verschiebt sich. Die Prosa des Erzählers kann der Karte widersprechen oder einen Aushang erfinden. Das ist nicht gemessen. Deshalb bleiben die Extractor-Regel „Verträge nur vom Brett“ und der Wächter `guild_listing` (firewall.js:371-376; E4 W5, W10).
- **Belege:** E2 §4, §6, §9, V4 §4.
- **Stärke:** **hoch** für das Brett. **Niedrig** für die Restfehlerklasse Prosa gegen Karte.

### Zusammenfassung

| Frage | Kernantwort | Stärke |
|---|---|---|
| 1 kreativ | kein Pflichtfeld am Brett; Stimme N; Szenen, Komplikationen, Rahmen ausgestalten (ab 1b) | hoch / niedrig (Spielwert) |
| 2 ableitbar | alle mechanischen Felder; 4 neue Formeln für Vertragsfelder, dazu die Ringe als abgeleitete Ebene; Lücken L1–L4 | hoch / mittel (Formeln) |
| 3 redundant | Brett-JSON entfällt; 5 Extractor-Regeln und -Typen S0, 2 S1 | mittel bis hoch |
| 4 überflüssig | Brettprompt, Brett-Code, 5 Planerregeln, 19 Kernregeln, Altvertragsregeln | hoch |
| 5 Bausteine | 3 fürs Brett (1a), 6 für Abenteuer (1b), 4 davon im Produkt | hoch / Katalogbezug |
| 6 Reparaturen | am Brett 0 Aufrufe; Rest Prosa gegen Karte | hoch / niedrig (Rest) |

## 3 · Rollen und Bausteine

### 3.1 Rollen

| Rolle | tut | tut nicht |
|---|---|---|
| **Engine** | wählt Ort, Population, Etage und Anzahl; setzt Questlevel, Lohn, XP, Dauer, Bedingung und Markierung; prüft `machbar`; zählt nur Engine-Ereignisse; zahlt über einen Weg; plant das Brett | erzählen |
| **Modell** (Erzähler) | spricht die Aushänge im Lesezug (§5); gestaltet Szenen, Figuren, Komplikationen (QUEST FRICTION, Avereth_Narrator_Contract_v4.txt:206-214) und Lösungswege; gestaltet Engine-Rahmen aus (ab 1b) | kein Verwaltungsfeld; keine Erfüllung, keine Zahlung |
| **Spieler** | liest, nimmt an, handelt über Engine-Befehle, entscheidet in der Szene (töten, vertreiben, Kapitulation annehmen, bergen), gibt in der Halle ab | — |
| **Autor** (offline, kein Laufzeitaufruf) | schreibt Abenteuermodule nach Format mit Pflichttests und Lint; optional Hakenpakete für Stimme O | nichts zur Laufzeit |

`machbar` ist eine Engine-Prüfung: Ist der Aushang jetzt erfüllbar? Abgelehnt wird, was abgelaufen, gebunden, schon geräumt, für den Spieler nicht mehr gutschreibbar oder hinter einem Siegel ist. Sie gilt beim Aushang, bei der Anzeige und bei der Annahme ([E6](arbeitsnotizen/E6_ANGLEICH.md) §9).

### 3.2 Bausteine

Ein **Baustein** ist eine mechanische Abschlussbedingung, die die Engine prüft. Die Tabelle folgt [SYNTHESE](arbeitsnotizen/SYNTHESE.md) §2. Der Produktname steht in Klammern.

| Baustein | Produkt | Stufe | was zählt | Stand im Prototyp |
|---|---|---|---|---|
| **ERLEGEN** | DEFEAT mit count_rule | 1a | n Tiere der Familie (gleiches Kopfwort, gleicher Körper) in der Landschaft außerhalb von Dungeons, ab der Fensteruntergrenze; nur das eigene Engine-Kampfende nach der Annahme (huntWhyNot guild.js:368-397). Ein Ende zählt für höchstens einen Vertrag (huntAllocation guild.js:428-460). | gebaut; zählt seit E6 wie das Produkt |
| **RÄUMEN** | CLEAR / clearDone | 1a | Kopf oder mindestens die Hälfte der Plätze einer Instanz selbst gelöst; nur die erste Räumung je Instanz; nach einer Fremdräumung gilt die nächste Instanz (living.js:1072-1075, :1167-1178); Siegel (living.js:847-859) | gebaut |
| **STELLEN-Etage** | neu: Prädikat über `slot.role` und party_work | 1a | benannte Sonderrolle einer Etage gelöst: tot, geflohen oder ergeben (living.js:317) | gebaut; 0–3 % der F-Aushänge; die Demo nennt die Karte „Stellung“ |
| **ERREICHEN** | REACH | 1b | nur als Auslöser, nie als ganzer Auftrag („Aufsuchen“ allein ist langweilig) | im Kern v2.2 |
| **BRINGEN-Sache** | RECOVER | 1b | Zustand bei der Abgabe: ein Ding mit fester ID in Alarics Hand; nichts rastet vorher ein | im Kern v2.2. Im Produkt heute ein erzählter Fund und pausiert; zuverlässig erst mit Bühnengesetz. Einzige Quelle der Angebote ohne Kampf in 1b (Rahmen Bergung, Nr. 14) |
| **STELLEN-Freien** | neu, braucht Bühnengesetz | 1b | ein Bühnenwesen, Ausgang nach e2; Rahmen Kopfgeld und Einstieg (die Etagenkarte heißt „Stellung“) | im Kern v2.2 |
| **BRINGEN-Person** (Geleit) | journeyWork, Eskortenrouten des Atlas | 2 | Ankunft am Halt; die Person lebt und folgt | Rahmen „geleit“ (E7) |
| Tabu, WAHL ohne Preis, `nach` | – | 3 | Lösungswege | im Kern v2.2 |
| Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare/Lagen, Fassungen | – | 4 | je nur mit einem auslösenden Modul | im Kern v2.2 |

Alaric ist der Spielercharakter. Der Kern v2.2 ist der Ausbau-Prototyp aus [03](03_ERFUELLUNGSKERN.md). Er bleibt Prüfstand und Ausbaukatalog und wird nicht ins Produkt portiert (SYNTHESE §1).

### 3.3 Zwei Regeln für Stufe 1b

- **Bühnengesetz:** Ist der Auslöser eingerastet (zum Beispiel die Engine-Ankunft an einem Ort), setzt die Engine die Wesen und Dinge des Vertrags mit fester ID an den Engine-Ort. Sie merkt sich das je Eintrag, nichts entsteht doppelt. Es gibt kein `zeigt`, kein `wahl`, kein `ausser`. Die Reihenfolge eines Abenteuers entsteht daraus von selbst: Ein Ziel existiert erst nach seinem Auslöser.
- **Ausgang e2** (nur für Bühnenwesen): Tötet Alaric ein Wesen, zählt immer diese Tötung. Sonst zählt der erste Ausgang: tot, geflohen oder ergeben. Einen Begriff „Wortbruch“ gibt es nicht. Das passt zum Produkt, das einen Tod nach der Kapitulation als Tötung wertet (combat.js:511-512). Folge: Eine Hinrichtung nach der Kapitulation zahlt den Kampfweg (Entscheidung, [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Etagenköpfe in 1a nutzen den Zustand DONE des Produkts (living.js:317).

### 3.4 Das Brett: vier Planerregeln und ein Abenteuerplatz

Der Planer ([`prototyp/schlank/brett.mjs`](prototyp/schlank/brett.mjs), 63 Zeilen) hat vier Regeln. Jede geht auf einen Nutzerwunsch zurück. Die Spielerstufe ist kein Eingang.

| Regel | Inhalt |
|---|---|
| P1 erstes Brett | ERLEGEN mit Fensterobergrenze ≤ 4; zuerst der schwächste Körper (HP, dann ATK), dann der nächste Ring; Anzahl 1 |
| P2 Räumung | eine Räumung, wenn eine Etage räumbar, erreichbar (Siegel) und nicht gebunden ist (`machbar`) |
| P3 Auffüllen | mit ERLEGEN und STELLEN bis etwa 5 Aushänge (rules.json:559) |
| P4 Angebotswechsel | Schalter. Standard ist das Tagesbrett wie im Produkt (guild.js:2243, runtime.js:848); daneben „rollierend“ |

Ohne Regel bleiben Spreizung, Seltenheit, Frische und Quoten. Die Levelspanne entsteht aus den Daten: In Rang F liegt die Spanne des Questlevels bei 68–95 % der Bretter über 4 Stufen (Tagesbrett, `node schlank/statistik.mjs 20 F`) [M].

**Der Abenteuerplatz** ([`prototyp/schlank/brett1b.mjs`](prototyp/schlank/brett1b.mjs), E7):
- `brett1b.mjs` ruft `planeBrett` unverändert auf. Danach ersetzt es höchstens einen heute neu geplanten Jagdplatz.
- Der Ersatz kommt aus der Abenteuerbibliothek (handgeschriebene Module) oder aus einem Engine-Rahmen.
- Startauftrag, Räumung und Stellungen bleiben. Mindestens ein weiterer Kampf bleibt am Brett.
- Der **Fähigkeitsfilter** lässt nur Inhalte zu, deren Bausteine die Engine in der Stufe schon kann. Passt nichts, bleibt der Kampf. Es gibt keine Quote je Questfamilie.
- Seltene Module haben ein kleineres Gewicht (0,25 bzw. 0,1 statt 1) [A]. Das ist keine Regel.
- **Ehrlich zum festen Platz:** In Rang F ist der Abenteuerplatz beim Tagesbrett immer belegt: Jedes F-Brett hat in 1b genau ein Abenteuer (3.600 von 3.600), rollierend 3.588 von 3.600. Die Brettgröße bleibt in F 5 wie im Produkt (`board.size`, rules.json:559) [M, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §5]. Ob die Größe schwanken soll, ist eine Spieltestfrage (06 Nr. 2).

| Messung, 6 Hallen × 20 Saaten × 30 Tage, Tagesbrett [M] | Rang F, 1a | Rang F, 1b | Rang E, 1b, Radius 4 (Vorschlag Nr. 4) | Rang E, 1b, bei Radius 2 |
|---|---|---|---|---|
| Bretter mit Abenteuer | 0 % | **100 %** | 100 % | 42 % |
| Bretter mit Angebot ohne Kampf | 0 % | **34 %** | 33 % | 15 % |
| dasselbe ohne Bergung (Nr. 14 A) | 0 % | 0 % | 0 % | 0 % |
| Herkunft der Abenteuer | – | Rahmen 93 %, Modul 7 % | Rahmen 100 % | Rahmen 100 % |
| gleiches Abenteuer binnen 7 Tagen | – | 23 % | 40 % | 68 % |
| Aushänge je Brett, Mittel (Spanne) | 5,00 (5–5) | 5,00 (5–5) | 4,78 (3–5) | 1,55 (0–4) |
| Verstöße gegen die Prüfliste | 0 | 0 | 0 | 0 |

Quellen: E7 §5.1, [E6](arbeitsnotizen/E6_ANGLEICH.md) §7, E10 §3.1, §4.1, §5. Der Radius ist der größte Ring, aus dem ein Brett Aushänge zieht (06 Nr. 4).
- Die Angebote ohne Kampf kommen in 1b ganz aus dem Rahmen Bergung (F: 1.228 von 1.228 Brettern). Sie setzen voraus, dass RECOVER als BRINGEN-Sache wieder angeschaltet wird (Vorschlag Nr. 14 B). Kein 1b-Modul ohne BRINGEN-Sache füllt diesen Platz (E10 §4.2).
- Ab Stufe 2 (Geleit) steigt der Anteil ohne Kampf in F auf 51 %, ohne Bergung auf 35 %. In E bei Radius 4 steigt er auf 62 % (E10 §3.1, §4.1).
- In Rang E haben Alderwatch und Crownheart auch mit Radius 4 keine Bergungsstätte und in 1b kein Angebot ohne Kampf (E10 §3.2).
- Die Zusammensetzung in 1a ist 75 % 1 Räumung + 4 Jagden, 17 % 5 Jagden und 7 % 1 Räumung + 3 Jagden + 1 STELLEN (E6 §7) [M]. Einzelheiten zum Brett stehen in [04](04_GILDENBRETT.md), zu den Abenteuern in [05](05_ABENTEUER.md).

## 4 · Der schlanke Auftrag

### 4.1 Eingabe

Die Wahl ist alles, was Planer, Autor oder Modell festlegen. Alles andere leitet [`prototyp/schlank/auftrag.mjs`](prototyp/schlank/auftrag.mjs) (126 Zeilen) aus [`welt295.json`](prototyp/data/README.md) ab.

| Form | Eingabe | Beispiel |
|---|---|---|
| Auftrag ERLEGEN | `{ERLEGEN, population, anzahl?}` | `{ERLEGEN, population: 'dusk-02d#cleft wolf'}` |
| Auftrag RÄUMEN | `{RAEUMEN, etage}` | `{RAEUMEN, etage: 'dusk.howling-cleft#1'}` |
| Auftrag STELLEN | `{STELLEN, etage}` | dieselbe Etage, Ziel ist der Kopfplatz |
| Textfelder | `titel`, `auftraggeber`, `anlass` | keine Mechanik hängt daran |
| Rahmen (ab 1b) | `{rahmen, ort, ziel}` | `{rahmen: 'bergung', ort: 'dusk.marl-watch', ziel: 'dusk-04a#river boar'}` |

Die drei Textfelder füllt im Prototyp ein Datenrückfall: Titel aus Art und Ort, Auftraggeber aus einer Anlaufstelle der Halle, Anlass aus Spur und Landschaftstext (E2 §2). Die Stimme gibt ihnen der Erzähler (§5).

### 4.2 Was die Engine ableitet

Grundlage ist E1 §2, nachgeführt mit E6. **[neu]** markiert eine neue Entwurfsformel, keine Produktregel. Die vier neuen Formeln betreffen Questlevel, Anzahl, Lohn und Questtyp. Ring und Weg sind keine Formel für ein Vertragsfeld, sondern eine neue abgeleitete Ebene für die Auswahl am Brett.

| Feld | ERLEGEN | RÄUMEN | STELLEN-Etage |
|---|---|---|---|
| Ort, Markierung | Teilgebiet mit Atlas-ID (habitats.js:149-163); Ring und Weg aus den Straßen der Atlasplatten **[neu, offline; L3]** | Dungeonwurzel und Etage (regional_dungeons.js:25-69) | wie RÄUMEN |
| Wesen | Art, Körper, Familie, Fenster, Gruppe, Spur (habitats.js:149-163) | Besetzung je Platz, Rollenfenster, Tor | Sonderrolle mit Name, Rolle und Art; Begleiter |
| Anzahl | gewählt (1 bis eine volle Gruppe), sonst das gerundete Mittel von huntGroupSize (quarry.js:108-113) **[neu]** | Zahl der Plätze | 1 |
| Questlevel | Fensteruntergrenze **[neu]** (angelehnt an clearReference und huntWhyNot guild.js:386-388) | Referenzlevel (clearReference living.js:1151-1157) | Untergrenze des Rollenfensters **[neu]** (spansFor living.js:91-101) |
| Questtyp | standard **[neu]** | Typ der Referenz | standard **[neu]** |
| XP | questXp (progression.js:79-82) | dasselbe | dasselbe |
| Lohn | Lohnband des Questlevels, linear nach (Anzahl − 1)/(volle Gruppe − 1), auf 5 gerundet **[neu; L4]** | Bandende **[neu]** | Bandmitte **[neu]** |
| Bedingung | Familie und Körper in der Landschaft, außerhalb von Dungeons, ab Fensteruntergrenze, erwachsen, eigenes Engine-Kampfende, getötet, nach der Annahme (huntWhyNot guild.js:368-397); Zuteilung wie huntAllocation | Kopf oder Hälfte einer Instanz, erste Räumung, Fremdräumung → nächste Instanz; Siegel | Kopfplatz gelöst: tot, geflohen, ergeben (living.js:317); Prädikat **[neu]** |
| Dauer | Aushang bis zum Angebotswechsel; nach der Annahme ohne Frist (guild.js:2157) | bis zum Wechsel, höchstens bis zur Erneuerung der Instanz | wie RÄUMEN |
| Bindung (Anzeige) | `art:<Art>`: keine Art hängt zweimal **[Entscheidung]** | `etage:<key>` | `etage:<key>` |

Die Bindung je Art ist nur eine Anzeigeregel. Gezählt wird nach Familie wie im Produkt. Zwei Jagden derselben Familie können also gleichzeitig laufen. Dann teilt die Zuteilung jedes Ende genau einem Vertrag zu (E6 §3).

### 4.3 Beispiel: Wolf Steam

Eingabe: `{ERLEGEN, population: 'dusk-02d#cleft wolf'}` für die Halle Ashbridge. Ergebnis aus `auftrag.mjs` (Test `auftrag.test.mjs:11-28`) [M]:

| Feld | Wert |
|---|---|
| Ort | Wolf Steam in Thornfell, Ring 2, „Hirtensteig bis Howling Cleft, 1 Halt“ |
| Wesen | cleft wolf, Körper wolf, Familie wolf, Fenster 12–14, Gruppe 1–9, Spur „a lone caller draws prey across side tracks“ |
| Gefahr | severe (Atlas) |
| Anzahl | 4 (Mittel der Gruppe 1–9 ist 3,55) |
| Questlevel, Typ, Rang | 12, standard, F |
| XP | 1.800 (questXp) |
| Lohn | 445 Gold: Band 12–14 ist 350–600; 350 + 250 × 3/8 = 443,75, auf 5 gerundet |
| Bedingung (Kartentext) | „4 × cleft wolf ab Stufe 12, irgendwo in Thornfell außerhalb von Dungeons (gesichtet bei Wolf Steam). Es zählt jedes Tier, das er nach der Annahme im Kampf selbst tötet; Geflohene, fremde Beute und Funde zählen nicht, kein Tier zählt für zwei Verträge.“ |
| Markierung | Atlas `dusk-02d` (setzt L1 voraus) |
| Titel, Auftraggeber, Anlass | leer; Datenrückfall oder Stimme |

### 4.4 Beispiel: ein Rahmen

`{rahmen: 'bergung', ort: 'dusk.marl-watch', ziel: 'dusk-04a#river boar'}` wird zu „Bergung bei Marl Watch“, L4 (E7 §4.1) [M]:
- Schritt 1: ERREICHEN des Turms. Das löst die Bühne aus: Fundstück und ein river boar L4 als Wächter erscheinen dort.
- Schritt 2: BRINGEN des Fundstücks (feste ID) bis zur Abgabe.
- Lohn 125 Gold und 600 XP über dieselben Formeln wie oben.

Es gibt vier Rahmenarten: Kopfgeld, Bergung und Einstieg (Stufe 1b) sowie Geleit (Stufe 2). In Rang F gibt jede Halle Rahmen her. In Rang E haben Alderwatch und Crownheart bei Radius 2 keinen (E7 §4.2). Mit Radius 4 hat jede E-Halle 14–18 Kopfgelder; Bergung fehlt in Alderwatch und Crownheart weiter (E10 §3.2). Die Lohnanteile der Rahmen sind eine Annahme [A].

### 4.5 Die Anregung der Ergänzung gegen das Ergebnis

| Anregung des Nutzers | Ergebnis |
|---|---|
| Population | wählt die Engine (Planer); Eingabe `population` |
| gewünschte Anzahl | optional; sonst ein typischer Trupp aus den Daten |
| Auftraggeber | Kartenzeile aus einer Anlaufstelle der Halle; die Stimme gibt der Erzähler |
| kreativer Auftragsinhalt | am Brett die Stimme (N); Abenteuerinhalt aus Rahmen und Modulen ab 1b |
| Belohnung | **anders als angeregt:** setzt die Engine (Lohnband als Daten, neu) |
| Körperprofil, Levelspanne, geografische Zuordnung, Abschlussbedingung | aus der Welt und den Engine-Regeln, wie angeregt |

## 5 · Stimme der Aushänge: N, K oder O

Drei Varianten wurden gebaut und verglichen ([E2](arbeitsnotizen/E2_SCHLANK_STIMME.md)). In allen dreien bleibt das Kartenobjekt unverändert. Die Mechanik liest keine Variante (Test `stimme.test.mjs:159`).

- **N · im Erzählzug:** Der Erzähler spricht die Aushänge beim Lesen des Bretts, im ohnehin laufenden Zug. Die Karte trägt die Datentexte. Es gibt keinen eigenen Aufruf. Das entspricht der heutigen READS-Zeile ohne Brettaufruf (commands.js:2958-2963).
- **K · schlanker Kreativaufruf:** ein eigener Aufruf, der nur Titel, Auftraggeber und Anlass schreibt. Der Parser ist total.
- **O · Hakenpakete:** Ein Autor schreibt offline Texte je Landschaft oder Anlaufstelle. Zur Laufzeit gibt es keinen Aufruf.

| | N | K | O |
|---|---|---|---|
| eigener Aufruf | nein | ja: +40–52 s je Brett [S] | nein |
| ungültiges Brett möglich | nein | nein (Fuzz 12.000, 32/32 Mutanten) [M] | nein |
| Kreativität auf der Karte | Datenvorlagen; die Stimme lebt in der Prosa | am höchsten | kuratiert, aber je Landschaft allgemein |
| Restfehler | Prosa widerspricht der Karte (ungemessen) | Text widerspricht der Karte | Haken passt nicht zum Ort |
| Edit und Swipe | Karte gleich, Prosa neu | gleich nur mit Cache und Texten im Log | gleich |
| Aufwand [M, Prototypmaß] | N-Block ≈ 40 Zeilen (`stimme.mjs:94-133`, davon 35 nicht leer) + Gerüst | + Parser, Aufrufpfad, Cache, Textereignis | + Autorenarbeit für weitere Landschaften |

**Größen** [M]:

| Größe | E2 (rollierend, vor E6) | nachgemessen nach E6 (Tagesbrett) |
|---|---|---|
| N-Block je Brett, Mittel (Spanne) | 2.079 Z. (1.965–2.323) | 2.392 Z. (2.191–2.600) |
| Anteil am heutigen Brettprompt (13.403 Z.) | 15,5 % | 17,8 % |
| Anteil am heutigen Leseblock (≈ 4.242 Z.) | 49 % | 56 % |
| K-Eingabe, Mittel | 1.932 Z. | 2.012 Z. |
| O: Abdeckung der Aushänge mit 6 Paketen | 22–49 % | 24–59 % |
| O: gleicher Haken binnen 7 Tagen | 39–58 % | 78–92 % |

Quelle der rechten Spalte: `node tools/baue_schlank_html.mjs <ziel>` über 6 Hallen × 5 Saaten × 30 Tage, Rang F (Lauf vom 15.12.2026). Der N-Block wuchs, weil die Bedingungszeile jetzt Landschaft und Zählregel nennt. Die O-Wiederholung stieg, weil das Tagesbrett täglich neu zieht [S]. Der Leseblock von ≈ 4.242 Zeichen ist aus einer Probe mit 2 Aushängen hochgerechnet [M/S].

**Empfehlung: N** (SYNTHESE §3, Vorschlag Nr. 9).
- Der Nutzer will die Brettwartezeit loswerden. N hat keinen eigenen Aufruf und keine Reparatur.
- **Wartezeit ehrlich:** Der Brettaufruf entfällt, heute im Median 82 s je Brett. Der erzählte Lesezug bleibt; eine Erzählung dauert heute im Median 24 s (V4 §2.2). Der N-Block (≈ 2.400 Zeichen) ersetzt die heutigen ≈ 4.240 Zeichen beim Lesen; die Eingabe wird also kürzer. Ob die Ausgabe und damit der Zug länger wird, ist ungemessen.
- Die Karte ändert sich bei Edit und Swipe nicht. Ihr Auftraggeber ist eine echte Anlaufstelle der Halle.
- **O** nur, wenn ein Spieltest zeigt, dass Datentitel die Lust auf Aushänge dämpfen. Dann zuerst 8–15 Haken für die Heimlandschaft der Starthalle [S], mit Paketstand am Aushang.
- **K** bleibt Reserve. Wenn überhaupt: nur beim Aushängen, mit Cache über den Prompt-Hash, Texten im Log und Datentext statt Reparatur. Die Dauer von 40–52 s ist eine Schätzung aus einer Regression über lange Brettprompts (r = 0,44); für einen kurzen Aufruf gilt sie nicht sicher (E5 §5).

**Was ein Spieltest zeigen muss** (E2 §8): ob der Spieler wegen der Stimme annimmt; wie oft die Prosa Zahl, Ort, Stufe, Lohn oder Bedingung anders nennt als die Karte (Ziel 0); ob der Erzähler nur die betrachteten Aushänge spricht; wie lang der Lesezug wird; ob der Auftraggeber bis zur Abgabe derselbe bleibt; ob der Spieler Karte oder Prosa liest.

## 6 · Streichliste je Komponente

Grundlage ist [E4](arbeitsnotizen/E4_STREICHLISTE.md). Zeichen sind gemessen [M], ≈ markiert eine Schätzung.

**Kategorien:**
- **S0** entfällt sofort, unabhängig von der neuen Architektur. Es ist Kompatibilitäts- oder Totcode im unterstützten Pfad (V4, Pfad c, Ruleset 2, Start ab CONTRACT_SINCE, runtime.js:103-125). Neue Verträge entstehen dort nur noch als Zähljagd, Räumung oder REACH. Erfüllungsregeln, die nur Altverträge bedienen, wirken nicht mehr (contractReady guild.js:901-959).
- **S1** entfällt mit Stufe 1a (Engine-Planer, Stimme N).

### 6.1 Übersicht: Zeichen je Aufruf

| Komponente | wann im Kontext | S0 sofort | S1 mit Stufe 1a | neu |
|---|---|---|---|---|
| Brettgenerator | je Brettanlass | −437 (Lieferungstexte) | 13.403 → **0** | 0 (bei K: 429 + ≈ 500) |
| Planner (Modellrolle, plant die Befehle eines Zugs) | jeder Zug | **−976** | ≈ −300 | – |
| Extractor (Modellrolle, meldet Weltänderungen) | jeder Zug | **−3.086** | −677 | – |
| Erzählervertrag | jeder Zug | **−779** (+ ≈ −270 in FRICTION) | −610 (Saldo mit T1); −497, solange v2 aktiv; −217 bei N (Saldo mit T3) | T1 244, T3 175 |
| Lorebook | nur bei Schlüsselwort | ≈ −60 | −857 (#28 → T5; zum Tagesbrett −840), −168 (#22) | T5 220 (zum Tagesbrett 237, ungeprüft) |
| Inhaltsdateien | Quelle | ≈ −1.942 | −1.814 | Lohnbänder als Zahlen |

Sofort möglich, ohne Kategorie: Die Vertragsangabe `questInfo` wird zur Kurzzeile mit Zielort-ID. Das spart je laufender Jagd 1.025 Zeichen im Planner und 1.073 im Extractor (E4 W17).

Der **Planner** ist hier die Modellrolle im Produkt (planner.js). Der **Brettplaner** dieses Berichts ist Engine-Code.

### 6.2 Brettgenerator

- **S1, entfällt ganz:** Brettprompt (13.403 Zeichen), Antwortschema, Prüfer und Reparaturschleife. Das sind ≈ 82.619 Zeichen Code in 16 Abschnitten (E4 §1c): parseBoard, simpleListingWhy, boardRequest, habitatWhy, huntGround, Umdeutung von Kull zu Räumung, variabler Platz, introSubstitute, boardQuotaError, boardSlotRepair, Reparaturhinweise. Dazu kommen `board_availability`, `board.failed` und der manuelle Neuversuch (≥ 1.147 Zeichen): Ohne Modellaufruf kann das Brett nicht scheitern.
- **S0:** Lieferungstexte im Prompt (437 Zeichen, guild.js:1496 hängt nicht an `noDelivery`), das Legacy-boardNeed (989 Zeichen Code), das Novice-Testprofil.
- **Bleibt:** `activeHuntConflict` (guild.js:173-208) als Planerfilter; `bookBoard` (guild.js:2160-2195), weil es die Zielort-ID `hunt.at` liefert; `clearReference` (guild.js:2197-2210) für RÄUMEN. Nur bei K: die Wiederverwendung der Antwort bei gleichem Hash (runtime.js:871-877).
- **Neu (E4 §8):** der Planer; Regeln für Questlevel und Questtyp; Lohnbänder als Daten (L4); Atlas-Ortszeile beim Aushang (L1); regionale Dungeons für die Gilde (L2); `machbar` beim Aushang; das STELLEN-Prädikat; CONTRACT_SINCE anheben (eine Zeile, Voraussetzung aller S0-Streichungen).

### 6.3 Planner

- **S0, −976 Zeichen:** Übergabe einer Lieferung (530), Abschied vom Empfänger (128), „Zettel unterschreiben ist keine Abgabe“ (230) und das Beispiel dazu (88). Die letzten beiden nur zusammen mit der Korrektur des Gildenkanons (lore.json, Lorebook #26).
- **S1, ≈ −300:** der Teil `partial` des Befehls `turn_in` (nur bei v2).
- **Code S0:** private_jobs.js (3.970 Zeichen) und der Questzweig von journeyWork (4.168). Bei Stufe 2 (Geleit) wird journeyWork neu geprüft.
- **Bleibt:** Regeln für Verträge, Übergabe und Registrierung; das ORDER-Beispiel (Annahme und Aufbruch sind genau der Jagdablauf); die Befehle `accept`, `turn_in`, `abandon`, `register`, `promote`, `board.read`; JOURNEY READY (W1); der Satz zur Zettel-ID, bis eine deterministische Ersetzung ihn überflüssig macht (W2).

### 6.4 Extractor

- **S0, −3.086 Zeichen:** GATHER-Mengen (456), Beweis als Orientierung (241), `quest.ready` samt Pflichtsatz und Prüfblock (1.417), ESCORT (298), `quest.close` (674). Alle wirken nur bei Altverträgen.
- **S1, −677:** das Paket um `listing.gone` (435; Regel, Typ und Code world.js:2930-2966 fallen nur zusammen, W6) und `quest.progress` (242; die Karte zeigt die Engine-Zählung).
- **Code S0:** questClaim und finishReady (13.122 Zeichen); recovery.js (6.153). recovery.js wird in Stufe 1b neu bewertet, weil RECOVER heute ein erzählter Fund ist (E4 E16).
- **Bleibt:** Overreach mit der Art `guild_listing`; „Preise und Lohn gehören der Engine“; „Verträge nur vom Brett“ (W5: die Erzählung kann Aushänge erfinden); Plakette und Zettel nicht neu anlegen; das Echo der Engine-Begegnung (W9; wird für RÄUMEN und STELLEN gebraucht); die Wächter `object.mark`, `engine_owned_fact` und `guild_listing` (W10).

### 6.5 Erzählervertrag

Gemeint sind content/narrator/Avereth_Narrator_Contract_v4.txt und die Questblöcke, die context.js in den Erzählkontext setzt.

- **S0, −779 Zeichen:** „Mixed work…“ (182), der Kompatibilitätssatz bei FREE HELP (70), die Lieferklausel im Questkopf (361), der Satz „let the extractor store quest.ready“ (166). Dazu ≈ 270 Zeichen Geleit-, Liefer- und Beweisbeispiele in QUEST FRICTION.
- **S1, −610 im Saldo:** Teile von Avereth_Narrator_Contract_v4.txt:29 (466) und :30 (388) gehen in T1 (244) auf. CONTRACT_V2_RULES (−497) wird ohne aktiven v2-Vertrag nie eingefügt (W18). Bei N ersetzt T3 (175) den Kern von :333 (392).
- **Bleibt:** **QUEST FRICTION** als Leitgedanke für Komplikationen (:206-214). Damit ist der Erzähler mehr als bloße Stimme. Ebenso FREE HELP, Auswahllisten, die Zeilen zur Handlungsfreiheit und der feste Teil des Questkopfs.

### 6.6 Lorebook

Das Lorebook erreicht nur den Erzähler und nur bei Schlüsselwort.
- **#28 Brett und Questränge:** 1.077 → T5 mit 220 Zeichen (S1; zum Tagesbrett 237, §6.8). Die Fremdnahme steht als Regel in T1, im Lorebook nur als Kanon (W7).
- **#22 Questgenerierung:** −168 Zeichen (S1): die Sätze zu Brett, Beweis und „never state a level“. Der Rest zur Hilfe von NPCs bleibt (W8).
- **#24 Komplikationen:** ein Satzteil (≈ 60) ist S0, weil „partial success“ bei Engine-Zählung irreführt. Zweige und Folgen bleiben (W22).
- **#26 Gilde und Ränge:** umformuliert, ±0: „the desk reads the engine's count or clear“.
- **Bleibt:** #23 Motiv, Strategie, Schritte (1.798); #25, #27, #60.

### 6.7 Inhaltsdateien

- **S0, ≈ −1.942:** `guild.contract` in rules.json (725; im Code unbenutzt), `drive_off` samt drivesOff (567), `outdoor_boards.Novice.legacy` (350), die Beweissätze in lore.json (≈ 300).
- **S0, Fehler:** rules_text.json:253 nennt für Quest-XP „Double … once“. Das widerspricht dem Faktor 5 in rules.json:437-457.
- **S1, −1.814:** die Prosa der Lohnrichtwerte (1.177; wird zu Lohnbändern als Zahlen) und `board.variable` (637).
- **Bleibt als Daten:** Lohnrichtwert, Brettgröße, Fremdnahme 0.

### 6.8 Neue Mindesttexte (Wortlaut, E4 §7)

| Nr | für | Zeichen | Wortlaut |
|---|---|---|---|
| T1 | Erzähler, jede Variante | 244 | GUILD CONTRACTS: Only the engine's lines state a count, READY, completion, failure or pay; the slip and the engine count are the proof. Ask for no trophies, signatures or inspections, add no condition, and nobody takes a notice Alaric is shown. |
| T3 | Erzähler, nur Stimme N | 175 | When the engine shows the board card, voice its notices: who posted each and why now, from the card's facts. Add, drop or change no notice, number, level, reward or condition. |
| T5 | Lorebook #28, Kanon | 220 | A branch posts about five contracts per Guild Rank; an untaken notice comes down after a few days and new ones go up. Other adventurers never take a notice Alaric is shown. A listing shows its Quest Rank and quest level. |

- Es gilt **eine** Fassung: T1 + T3. Die Prototypregel REGEL_N (444 Zeichen, `stimme.mjs`) ist derselbe Inhalt und kommt nicht zusätzlich in den Kontext (SYNTHESE §3).
- T2 (429 Zeichen) wäre der Systemtext für Stimme K und entfällt bei N.
- **T5 passt zum rollierenden Brett.** Beim empfohlenen Tagesbrett muss der zweite Halbsatz zum heutigen Kanon zurück. Vorschlag mit 237 Zeichen [nicht geprüft]: „A branch posts about five contracts a day per Guild Rank; a board holds for the Guild day, and the notices nobody took have come down. Other adventurers never take a notice Alaric is shown. A listing shows its Quest Rank and quest level.“
- „A listing shows … quest level“ setzt voraus, dass die Karte das Questlevel auch bei Jagden zeigt (heute nur bei anderen Aufträgen, commands.js:1010). Das ist eine Entscheidung.

### 6.9 Was die Gegenprobe widerlegt hat (E4 §9, Auswahl)

| Nr | Bestandseinstufung | Ergebnis der Gegenprobe |
|---|---|---|
| W1 | JOURNEY READY entfällt | bleibt; gilt auch für eigene Ziele |
| W3 | neue Regel „never add a contract target“ | unnötig und schädlich: widerspricht PULSE und takeOver und würde ERLEGEN aushungern |
| W4 | `q.*`-IDs reservieren | unnötig in 1a; feste IDs erst mit dem Bühnengesetz |
| W5 | „Verträge nur vom Brett“ vereinfachen | bleibt; die Erzählung kann Aushänge erfinden |
| W6 | `listing.gone` entfällt | nur als Paket aus Regel, Typ und Code |
| W7 | Lorebook #28 vereinfachen | wird T5; Fremdnahme als Regel in T1 |
| W9 | Echo der Begegnung entfällt | bleibt für RÄUMEN und STELLEN |
| W10 | Wächter bleiben ganz | aufgeteilt: drei bleiben (`object.mark`, `engine_owned_fact`, `guild_listing`), zwei fallen mit ihren Typen, `quest.offer` ist S0, `board_availability` fällt mit Stufe 1a |
| W11 | neue Regel gegen doppelte Jagden | unnötig: huntAllocation und activeHuntConflict gibt es schon |
| W17 | `questInfo` streichen | als Kurzzeile behalten, mit Zielort-ID |

## 7 · Was am Erfüllungskern wegfällt

Der Erfüllungskern v2.2 aus [03](03_ERFUELLUNGSKERN.md) hat 31 Regeln (R1–R31). [E3](arbeitsnotizen/E3_KERNAUDIT.md) hat jede gegen die Ergänzung geprüft: Wer braucht sie, welche Befunde erzeugte sie, was hat das Produkt schon?

### 7.1 Von 31 Regeln zu 11 Kernsätzen

Entscheidung je Regel (E3 §1.1): 12 bleiben in Stufe 1, meist verkleinert; 7 werden durch Einfacheres ersetzt; 6 werden gestrichen; 6 kommen erst als Ausbau bei Bedarf.

| Stufe | Kernsatz (Nummer wie in [03 §2](03_ERFUELLUNGSKERN.md) und E3 §4) |
|---|---|
| 1a | 1. Nur Engine-Ereignisse der Befehlsphase zählen. Die Antwortphase ist Anzeige. |
| 1a | 6. Population und Zählung wie das Produkt (Familie, Landschaft, Fenster, eigenes Kampfende, Zuteilung). |
| 1a | 7. Räumung wie das Produkt (clearDone, Fremdräumung, Erneuerung, Siegel). |
| 1a | 8. `machbar` gilt bei Aushang, Anzeige und Annahme. |
| 1a | 9. Ein einziger Zahlweg: Abgabe in einer Gildenhalle; ein Ende oder eine Räumung zahlt nie doppelt. |
| 1a | 11. Determinismus: kein Neuaushang über einen laufenden oder erledigten Vertrag; Swipe, Edit und Reload falten gleich. |
| 1b | 2. Feste IDs für Bühneneinträge; erzählte Figuren tragen nie reservierte oder Atlas-IDs. |
| 1b | 3. Bühnengesetz (§3.3). |
| 1b | 4. Anwesenheit: Einen Ausgang an einem Bühnenwesen bewirkt Alaric nur vor Ort. |
| 1b | 5. Ausgang e2 (§3.3). |
| 1b | 10. SACHE ist der Zustand bei der Abgabe; die Abgabe verbraucht das Ding. |

Im Produkt ist das weniger neuer Code, als die Liste nahelegt. ERLEGEN, RÄUMEN, ERREICHEN und BRINGEN-Sache gibt es dort schon. Neu sind STELLEN mit dem Bühnengesetz und `machbar` am Aushang (E3 §4). Im Prototyp sinkt der Kern von 495 auf ≈ 300 Codezeilen [M/S, Prototypmaß]. Gespart wird vor allem an Regeln, weniger an Zeilen.

### 7.2 Woher die Befunde kamen

68 Kernbefunde aus den Prüfrunden (E3 §0, §4) [M]:

| Bereich | Befunde | Anteil | Codezeilen im Kern v2.2 |
|---|---|---|---|
| Grundmechanik und Gerüst (Falten, Swipe, Edit, Reload) | 11 | 16 % | 299 |
| BRINGEN (Sache und Person) | 16 | 24 % | 66 |
| übrige Ausbaumerkmale | 41 | 60 % | 130 |
| davon Wortbruch | 9 | | 5 |
| davon Einmalstätte und Feld | 9 | | 42 |
| davon Posten | 6 | | 24 |
| davon verdeckte Schritte | 5 | | 18 |
| davon `ausser` | 4 | | 3 |
| davon WAHL mit Ordnung | 3 | | 24 |
| davon Tabu, Paare/Lagen, Teilstufe, Exklusivschlüssel | 2 / 2 / 1 / 0 | | 5 / 0 / 4 / 5 |

Grundmechanik und Gerüst haben zusammen 299 Zeilen, die Grundmechanik allein 248 (E3 §4). Schon sie ist größer als alle Ausbaumerkmale zusammen (196 = 66 + 130). Die Befunde aber kamen zu 84 % aus BRINGEN und den Ausbaumerkmalen.

### 7.3 Vier Geschichtsregeln fallen, eine Zustandsregel bleibt

**Geschichtsregeln** urteilen über den Verlauf (wer tat was in welcher Reihenfolge). **Zustandsregeln** lesen nur, wie es jetzt ist. Das Produkt liest Zustand (living.js:317, objectives.js:8-11). Die Geschichtsregeln erzeugten die meisten Befunde. Jede Variante wurde gegen alle Kern- und Modultests geprobt (`varianten.mjs`, E3 §3).

| Regel heute | Befunde | einfacher Ersatz | Probe [M] | Stufe |
|---|---|---|---|---|
| **Wortbruch** (R6, R22): Tötet Alaric ein Wesen, das sich ihm ergeben hat oder vor ihm geflohen ist, gilt das als Wortbruch | 9 | Ausgang e2, eine Zeile | 26 Tests kippen, alle schreiben die Wortbrucherwartung fest; 5 offene Befunde werden grün; in der Szenenprobe 6 von 7 richtig, eine bleibt offen und heilbar | 1b |
| **Posten** (R5, R24): Bewachen aus Reisen und Zeitbuchungen rekonstruiert | 6 | Wachbefehl als Engine-Pause (PAUSE_KINDS commands.js:102, :3577) | heute 5 von 9 Probeszenen richtig, Wachbefehl 9 von 9 | 4 (nur 2 Module) |
| **Ordnung** (R3, R25): Schritte zählen erst in Reihenfolge | in WAHL gezählt (B6, V10, V12) | Reihenfolge aus dem Bühnengesetz; `nach` an einem Schritt nur auf Wunsch | ohne Ordnung kippen 13 Tests, davon 3 Modultests | 3 |
| **Aufdeckung** (R10, R26): verdeckte Schritte zählen erst nach Aufdeckung | 5 | verdeckt ist nur Anzeige | 31 Tests kippen, fast nur Reihenfolge-Angriffe (wer die Orts-ID kennt, überspringt die Spur). 81 verdeckte Schritte sind reine Anzeige, 38 wirken mechanisch (17 Module) | Anzeige ab 1b; mechanischer Schutz über `nach` (3) |
| SACHE als Strecke (R28) | in BRINGEN | Zustand bei der Abgabe (wie RECOVER) | 2 Tests kippen, beide schreiben R28 selbst fest | 1b |

Arbeitsregel für jeden Ausbau über Stufe 1b hinaus (SYNTHESE §1): Eine neue Regel der Stufen 2 bis 4 kommt nur mit Bedarfsnachweis. Ein Rahmen oder freigegebenes Modul nutzt sie in einem Vollweg, und ein Spieltest kippt ohne sie. Vorher läuft die einfachere Variante gegen die Tests. Stufe 1b begründet der Auftrag (freiere Angebote, nicht nur Kampf); vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. Mit diesem Maßstab wären Wortbruch-Flag, Feldkopplung und Posten nie entstanden (E3 §4).

### 7.4 ERLEGEN zählt wie das Produkt

Der erste schlanke Kern zählte nur die exakte Population aus Teilgebiet und Art. Das verschärfte die Produktregel still. Genau diese Fehlerklasse war ein Blocker im Naturtest: 8 Verträge wurden trotz Engine-Tötungen abgelehnt ([Naturtest-Gegenreview](../AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md), NAT-01 und NAT-02). E6 hat das korrigiert ([E6](arbeitsnotizen/E6_ANGLEICH.md) §2). Der Beschluss ENT-420 sagt noch, dass besondere Aufträge ihre konkrete Bedingung behalten. Vorschlag Nr. 26 passt ihn an die Zählung des Codes an.

**Robustheitssimulation** (E6 §8) [M]: 3 Hallenpaare × 20 Saaten × 30 Tage. Das Kill-Ereignis an den Kern war absichtlich gestört: `pop` fehlte (20 %) oder war falsch (20 %). Dazu kamen Nachbarteilgebiete, verspätete Erneuerungen, bis zu 3 aktive Verträge und zwei Hallen. Ein unabhängiges Orakel prüfte gegen die wahren Felder.

| Kern | wahre Erfüllungen | falsch bezahlt | nicht erkannt |
|---|---|---|---|
| neu (zählt wie das Produkt) | 947 | **0** | **0** |
| alt (exakte Population) | 947 | 41 | 500 (52,8 %) |

Weitere Ergebnisse:
- 66 Arten bilden 39 Familien. Zwei Jagden derselben Familie und Landschaft hängen in Rang F auf 0–6 % der Bretter. In Rang E bei Ring ≥ 3 sind es in Alderwatch und Crownheart 100 % (drei Greifenarten). Die Zuteilung bleibt deshalb nötig; die Bindung je Art ersetzt sie nicht (E6 §3).
- Das Siegel von Old Crown 2 steht auf der Karte. Der Aushang hängt nur, wenn die Etage erreichbar ist. Folge: Das E-Brett bei Ring ≤ 2 fällt in Alderwatch von 0,36 auf 0,01 und in Crownheart von 0,35 auf 0,00 Aushänge (E6 §9).

## 8 · Grenzen der Belege

| Aussage | Grenze | was sie klären würde |
|---|---|---|
| „0 Verstöße“ bei 3.600 Brettern je Lauf | Selbstkonsistenz der Simulation gegen ihr eigenes Orakel, kein Produktbeweis | natürlicher Spieltest auf einem Produktstand |
| 0 falsche und 0 nicht erkannte Erfüllungen | Das Orakel teilt die Zuteilungsreihenfolge mit dem Kern. „Zählgebiet = Landschaft“ ist eine Annahme [S]. Im Vorlauf gab es 2 Fehler, als Kill-Ereignisse ohne Level, Alter und Kampfende kamen. | Gegenprobe mit huntAllocation auf echtem Zustand; Kern lehnt unvollständige Ereignisse ab (E6 §12) |
| Startauftrag „bewältigbar“ | Kampfprobe mit Produktkampfcode, 3.000 Kämpfe je Zeile: gegen ein Tier gewinnt L1 immer; gegen eine Gruppe stirbt er beim river slime in 17–19 %, bei slate crow in 1–3,5 %, bei honey fox in 0–1,2 % [M]. Eigene Kopie des Begegnungsaufbaus; nach abgelehnten Aktionen wurde neu gewählt (1.120–1.500 von 3.000 Kämpfen). | Entscheidung: ersten Kampf auf 1 Tier begrenzen oder Startschlüssel erweitern (dann husk slime, 0,1–0,8 % Tod) |
| K kostet 40–52 s | Schätzung aus einer Regression (r = 0,44) über lange Brettprompts | Messung eines kurzen Aufrufs (kostet Geld, Freigabe nötig) |
| Wie lange der Lesezug mit N dauert (Eingabe kürzer, Ausgabe offen); ob die Prosa bei der Karte bleibt | nicht gemessen. Gemessen ist nur, dass der Brettaufruf entfällt. | Spieltest (§5) |
| Abenteuerplatz bringt Abwechslung | Die Erfüllung im Abenteuerbuch ist ein Platzhalter. Umhängungen der Module werden gezählt, nicht ausgeführt. Der simulierte Spieler ist einfach. Gewichte und Lohnanteile der Rahmen sind Annahmen. Angebote ohne Kampf gibt es in 1b nur mit Nr. 14 B. Rahmen könnten sich wie das alte Aufsuchen anfühlen (06 §5). | Spieltest mit Annahmequote und Urteil je Rahmenart; Umhängung im Autorenprozess |
| Module der Stufe 1b passen zu .295 | alle 5 brauchen eine Umhängung (ID, Region, Halle oder Stufe); bei strenger Verankerung bliebe 1b ohne Modul (E7 §3) | Autorenprozess mit Lint |
| Lohn und Questlevel „aus Daten“ | rules.json:538 und :545 sind Prosa. Lineare Interpolation, Bandende und Bandmitte sind neue Festlegungen. E 15–17 zahlt weniger als F 12–14. | Nutzerentscheidung Lohnbänder |
| Rang E und höher | E-Brett bei Ring ≤ 2 in Alderwatch 0,01 und Crownheart 0,00 Aushänge; bei Ring ≤ 4 in jeder Halle mindestens 4,36 [M]. Stufe 1b mit Radius 4: 100 % der E-Bretter mit Abenteuer, 33 % ohne Kampf (E10 §3.1). Ob das Produkt Aushänge aus Ring 3 und 4 so anbieten würde, ist nicht geprüft. Für D und höher gibt es keine Populationsdaten. | Radius je Rang als Datenwert; D-Daten |
| Messungen zum heutigen Brett | auf .276 bis .290, nicht auf .295 | – (Prüfstellen in .295 unverändert) |
| Zeilenzahlen | Prototypmaß, kein Produktmaß | Umsetzung |
| Produkt | Produkttests von .295 liefen hier nicht. main meldet `test:release` 5.141 von 5.141 auf `c7958ede` ([Umsetzung .295](../AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md)). | – |

## 9 · Entscheidungen, die dieses Kapitel berührt

Die Entscheidungen stehen mit Empfehlung in [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md). Die Liste zählt eigene Punkte; die Nummer in 06 steht jeweils in Klammern. Aus diesem Kapitel kommen:

1. Umfang des ersten Schritts (Nr. 1): Stufe 1a allein oder 1a mit 1b. Empfehlung: 1a zuerst, 1b direkt danach; 1a nicht als „kreativ“ darstellen. Vor Stufe 2 ein natürlicher Spieltest von 1a und 1b.
2. Angebotswechsel (Nr. 2): Tagesbrett wie im Produkt (Standard) oder rollierend. Das Tagesbrett bringt 5,00 neue Aushänge je Tag statt 1,81–1,87, aber 73–83 % statt 37–48 % Wiederholung einer Art binnen 7 Tagen (E6 §7) [M]. Ob die Brettgröße schwanken soll, klärt der Spieltest.
3. Bindung am Brett je Art (Anzeige) oder je Population (Nr. 3).
4. Startregel gegen Gruppen (Nr. 11; §8).
5. Radius je Rang als Datenwert (Nr. 4; Vorschlag E6: F 2, E 4, nachgemessen in E10).
6. Lohnbänder als Daten; ob E 15–17 weniger zahlen darf als F 12–14 (Nr. 6).
7. Stimme N, K oder O (Nr. 9; Empfehlung N); Wortlaut des Lorebook-Texts T5 beim Tagesbrett (Nr. 2, §6.8).
8. Ausgang e2 und seine Folge für Hinrichtungen nach Kapitulation (Nr. 10).
9. Abenteuerplatz: Fassung als Planerwahl schon ab 1b (Nr. 15); ob umgehängte Module aushängen dürfen (Nr. 16); in Rang E auffüllen statt ersetzen, nur wenn Nr. 4 = A (Nr. 18; E7 §8, E10 §3.3).
10. RECOVER als BRINGEN-Sache ab 1b (Nr. 14). Davon hängen alle Angebote ohne Kampf in 1b ab (§3.4).
11. ENT-420 an die Produktzählung anpassen: Besondere Ziele einer Jagd zählen nach Familie und Landschaft wie der Code (Nr. 26; §7.4).

Der grain-imp-Start in Blackgate ist mit der neuen Startregel entfallen. Er startet jetzt mit river slime (E6 §4).
