# SYNTHESE · Verbindliche Linie für den Bericht (Stand nach E1–E11)

Dieses Blatt legt fest, was der Bericht empfiehlt. Alle Kapitel folgen ihm. Es entstand nach E1–E5. Zahlen aus E6–E10 sind nachgetragen, die Linie aus der Endprüfung (E10, E11) ist eingearbeitet. Belege stehen in `verein/E1`–`E11`, `verein/V1`–`V4`, `verein/entwurf_result.json`, `verein/bestand_result.json`. Grundlage ist ab jetzt Produkt **.295** (A0 `c7958ede`, Checkout `a295/avereth-engine`, nur gelesen) und main `c4b91557`. Alles zu .292 / `2d6d393d` / 3C-Daten ist veraltet und wird ersetzt oder ausdrücklich als historisch markiert.

## 1 · Grundsatz

**Die Engine wählt, bindet, prüft und zahlt. Das Modell erzählt.**
- Das Modell setzt kein Verwaltungsfeld mehr: kein Ort, keine Art, kein Fenster, keine Stufe, kein Lohn, keine Bedingung.
- Seine Kapazität geht in das Spiel: Szenen, Figuren, Komplikationen (QUEST FRICTION bleibt), Lösungswege, Stimme der Aushänge.
- Der Kern v2.2 (31 Regeln) wird **nicht** ins Produkt portiert. Er bleibt Prüfstand und Ausbaukatalog. Umgesetzt wird **vom Produkt aus**: vorhandene Bausteine erweitern (`src/v4/objectives.js`, `contract_terms.js:29`).
- Neue Regel über den Umfang von Stufe 1b hinaus (Stufen 2–4) nur mit Bedarfsnachweis: ein Rahmen oder freigegebenes Modul nutzt sie in einem Vollweg, und ein Spieltest kippt ohne sie. Vor jeder Regel läuft die einfachere Variante gegen die Tests (`verein/audit/varianten.mjs`).
- Stufe 1b selbst begründet der Auftrag (freiere Angebote, nicht nur Kampf). Ihre Bausteine haben Vollwege in Rahmen und Modulen (E7 §2, §4). Vor Stufe 2 steht ein natürlicher Spieltest von 1a und 1b. Die Lohnanteile der Rahmen (0,8 · 0,5 · 0,4 · 0,3) sind eine Annahme [A].
- Erst Zustand, Geschichte nur bei Bedarf (Ausgang, SACHE, REACH lesen Zustand; Wortbruch, Einrast-Strecken, Ordnung, Aufdeckung sind Geschichtsregeln und erzeugten die meisten Befunde).

## 2 · Bausteine

Das Produkt hat schon vier gemeinsame Bausteine (contract_terms.js:29). Der Bericht verwendet die deutschen Namen mit Produktname in Klammern:

| Baustein | Produkt | Stufe | Bemerkung |
|---|---|---|---|
| ERLEGEN | DEFEAT / count_rule | 1a | zählt **wie das Produkt** (huntWhyNot guild.js:368-397: Familie, Region, Fenster, Engine-Kampfende, nach Annahme). Nicht auf exakte Population verschärfen (CLAUDE-NAT-01/02). Karte nennt die Landschaft. huntAllocation bleibt. |
| RÄUMEN | CLEAR / clearDone | 1a | Gutschrift wie Produkt (Kopf oder ≥ Hälfte, erste Räumung je Instanz), Fremdräumung, Erneuerung |
| STELLEN-Etage | neu: Prädikat über `slot.role` + party_work | 1a | benannte Sonderrolle einer Etage; nur neues Prädikat, keine neue Ereignisart. Nur 0–3 % der Aushänge in F. Ob Sonderrollennamen Gildenwissen sind: Entscheidung. Die Demo nennt die Karte „Stellung“; „Kopfgeld“ heißt nur der 1b-Rahmen (STELLEN im Freien) |
| ERREICHEN | REACH | 1b | nur als **Auslöser**, nie als ganzer Auftrag („Aufsuchen“ allein ist langweilig) |
| BRINGEN-Sache | RECOVER | 1b | **Zustand bei Abgabe**, nichts rastet ein. Heute im Produkt ein erzählter Fund (Extractor) und pausiert → zuverlässig erst mit Bühnengesetz. Der Rahmen Bergung ist in 1b die einzige Quelle für Angebote ohne Kampf; ohne ihn 0 % (E10 §4) |
| STELLEN-Freien | neu, braucht Bühnengesetz | 1b | Rahmen Kopfgeld und Einstieg. Rettung kommt erst mit Stufe 2 (BRINGEN-Person) |
| BRINGEN-Person (Geleit) | journeyWork / Eskortenrouten des Atlas | 2 | Ankunft am Halt, Person lebt und folgt |
| Tabu, WAHL (ohne Preis), `nach` | – | 3 | Lösungswege |
| Wachbefehl, Frist, Einmalstätte, Teilstufe, `ausser`, Paare/Lagen, Fassungen | – | 4 | je nur mit auslösendem Modul |

**Folgemodul (ab 1b):** Ein Modul kann ein abgeschlossenes anderes voraussetzen. Das ist eine einfache Planerprüfung beim Aushang [A, wie E7]. Entscheidungspaare und leichte Lagen bleiben Stufe 4.

**Bühnengesetz (einfach, ab 1b):** Ist der Auslöser eingerastet, setzt die Engine die Wesen und Dinge des Vertrags mit fester ID am Engine-Ort. Gemerkt je Eintrag, nichts entsteht doppelt. Kein `zeigt`, kein `wahl`, kein `ausser`. Die Reihenfolge eines Abenteuers entsteht daraus von selbst (ein Ziel existiert erst nach dem Auslöser), ohne Ordnungs- oder Aufdeckungsregel.

**Ausgang (ab 1b, nur für Bühnenwesen):** Variante e2 — tötet Alaric ein Wesen, zählt immer diese Tötung, sonst der erste Ausgang (tot, geflohen, ergeben). Kein Begriff „Wortbruch“. Passt zu combat.js:511-512. Etagenköpfe in 1a nutzen DONE des Produkts (living.js:317).

**Kernsätze:** 1a braucht davon: nur Engine-Ereignisse der Befehlsphase zählen; Population/Zählung wie Produkt; Räumung wie Produkt; `machbar` bei Aushang, Anzeige, Annahme; ein Zahlweg; Determinismus (kein Neuaushang über laufende/erledigte Verträge, Swipe/Edit/Reload falten gleich). 1b fügt hinzu: feste IDs für Bühneneinträge (erzählte Figuren tragen nie reservierte oder Atlas-IDs), Bühnengesetz, Anwesenheit, Ausgang e2, SACHE als Zustand bei Abgabe. Zusammen 11 Kernsätze statt 31 Regeln (E3 §4).

## 3 · Brett

- **Kein Brettaufruf.** Der Planer läuft aus .295-Daten in Millisekunden (Ø 0,23–0,34 ms je nach Maschine, Rang F, Tagesbrett; nach E6 aktualisiert: E6 §7, E8 §2 Nr. 11). Heute: Median 82 s je Brett auf der Nutzerroute (15 Anlässe ab .276); im Harness brauchten 46 % von 212 Anlässen einen zweiten Aufruf, 5,7 % endeten ohne Brett; Reparaturen fast nur wegen erfundener Verwaltungsfelder und Levelfenster, nie wegen Titel/Auftraggeber/Anlass (V4).
- **Wartezeit ehrlich:** Der Brettaufruf entfällt. Der erzählte Lesezug bleibt (eine Erzählung heute im Median 24 s, V4 §2.2). Der N-Block (≈ 2.400 Z.) ersetzt die heutigen ≈ 4.240 Z. beim Lesen, die Eingabe wird also kürzer; ob die Ausgabe und damit der Zug länger wird, ist ungemessen. Messpunkte: „Brettaufruf: entfällt“ und „Länge des Lesezugs: im Spieltest messen“.
- **Vier Planerregeln P1–P4, jede auf einen Nutzerwunsch:** P1 erstes Brett: ERLEGEN mit Fenster ≤ 4, **schwächster Körper zuerst, dann nächster Ring**; P2 eine Räumung, wenn räumbar und nicht gebunden; P3 auffüllen bis etwa 5; P4 Angebotswechsel (siehe Entscheidung). Keine Spielerstufe als Eingang. Keine Quote je Questfamilie; die Brettgröße bleibt in F 5 (`board.size`, 3.600 von 3.600 Brettern), in E mit Radius 4 im Mittel 4,78 (3–5) (E10 §5). Ob die Größe schwanken soll, ist eine Spieltestfrage (Nr. 2). Ringe und Radius dienen nur der Auswahl am Brett; sie sperren nie eine Reise und sind keine neue Reisehierarchie. Keine Spreizungs-, Seltenheits-, Frische- oder Quotenregel: Die Levelspanne entsteht aus den Daten (Spanne > 4 bei 68–95 % der F-Bretter mit Tagesbrett, 63–90 % rollierend; gemessen in E8 §2 Nr. 6 und 12).
- **Abenteuerplatz (1b):** Einer der etwa fünf Plätze kommt aus der Abenteuerbibliothek (handgeschriebene Module, offline gelintet) oder aus einem Engine-Rahmen, den der Erzähler ausgestaltet. Der Planer nimmt nur Inhalte, deren Bausteine die Engine schon kann (**Fähigkeitsfilter**). Passt keiner, bleibt der Platz ein Kampf. Keine Quote je Questfamilie, aber der Platz ist in Rang F beim Tagesbrett immer belegt (jedes F-Brett in 1b genau ein Abenteuer; rollierend 3.588 von 3.600, E10 §5). Seltenheit ist ein Gewicht im Modul, keine Regel.
- **Angebote ohne Kampf hängen an RECOVER:** In 1b kommen sie ganz aus dem Rahmen Bergung (BRINGEN-Sache) und setzen Nr. 14 B voraus. F 1b: 34 % mit Bergung, 0 % ohne; erst Stufe 2 bringt 35 % (Geleit 33 %, Modul 2 %) (E10 §4).
- **Rang E mit Radius 4** (Empfehlung Nr. 4): 1b 100 % Bretter mit Abenteuer, 33 % ohne Kampf, Wiederholung 40 %, 4,78 Aushänge; bei Radius 2: 42 %, 15 %, 68 %, 1,55 (E10 §3.1). Alderwatch und Crownheart haben auch mit Radius 4 keine Bergungsstätte, also 0 % ohne Kampf in E 1b. Auffüllen (Nr. 18) nur, wenn Nr. 4 = A.
- **Ehrlich:** 1a allein liefert die alte Zusammensetzung (75 % 1 Räumung + 4 Jagden, 17 % 5 Jagden, 100 % Kampf; nach E6 aktualisiert, E6 §7). Erst 1b erfüllt „übrige Angebote freier und kreativer“ und Brief §4.
- **Stimme:** Variante **N** (der Erzähler spricht den Aushang im ohnehin laufenden Lesezug; Datenrückfall für Titel/Auftraggeber/Anlass). **O** (Hakenpakete aus dem Autorenprozess) nur, wenn ein Spieltest fade Datentitel zeigt. **K** (schlanker Kreativaufruf, totaler Parser, kein Reparaturaufruf) bleibt Reserve; nur mit Cache und Texten im Log.
- **Erzählertexte:** eine Fassung: T1 (244 Z., alle Varianten) + T3 (175 Z., nur N) aus E4 §7. T steht für die neuen Mindesttexte; E4 nennt sie noch R. REGEL_N aus E2 ist die Prototypfassung desselben Inhalts. Lorebook #28 → T5 (220 statt 1.077 Z. in der rollierenden Fassung; zum Tagesbrett 237 Z., ungeprüft, 07 §6.8).

## 4 · Stufen (ersetzt den alten Stufenplan 0–8)

| Stufe | Inhalt | wirkt auf |
|---|---|---|
| 0 | Streichungen ohne neue Architektur (S0): tote Erfüllungsregeln im unterstützten Pfad, CONTRACT_SINCE anheben. Extractor −3.086 Z./Aufruf, Planner −976, Erzähler −779. Pre-Beta-Regel erlaubt das. | Promptgröße, Altlasten |
| 1a | Engine-Brett: Planer aus .295-Daten, ERLEGEN/RÄUMEN/STELLEN-Etage, Stimme N, T1+T3, LB#28→T5. Produktlücken L1 Atlas-Ortszeile beim Aushang, L2 regionale Dungeons für die Gilde, L4 Lohnbänder als Daten, `machbar` am Aushang, STELLEN-Prädikat. Brettprompt 13.403 Z. und ≈82.600 Z. Brett-Code entfallen. | Wartezeit, Reparaturen, Zuverlässigkeit |
| 1b | Abenteuerplatz: REACH als Auslöser, RECOVER als Zustand, einfaches Bühnengesetz, STELLEN-Freien, Ausgang e2, Fähigkeitsfilter über Bibliothek und Rahmen, Folgemodul [A] | Kreativität, nicht nur Kampf (ohne Kampf nur mit Nr. 14 B) |
| – | natürlicher Spieltest von 1a und 1b | Freigabe für Stufe 2 |
| 2 | Geleit auf den Eskortenrouten des Atlas | Brief §4/§5 |
| 3 | Lösungswege: Tabu, WAHL ohne Preis, `nach` | Entscheidungen |
| 4 | Sonderformen nur mit auslösendem Modul | Rest |

## 5 · Entscheidungen für Nutzer/GPT (mit Empfehlung)

1. Umfang erster Schritt: 1a allein oder 1a+1b zusammen. Empfehlung: 1a zuerst (beseitigt den Brettaufruf sofort), 1b direkt danach; 1a nicht als „kreativ“ verkaufen. Die 1b-Angebote ohne Kampf setzen Nr. 14 B voraus.
2. Angebotswechsel: Nullvariante Tagesbrett des Produkts (guild.js:2243-2246) ohne neue Regel, oder rollierend (Aushang hängt bis Dungeon-Reset 3/4 Tage). Empfehlung: Nullvariante; rollierend erst nach Spieltest.
3. Bindung am Brett: je Art (keine Art doppelt, 0 % statt 22–36 % Dopplungen) oder je Population (Nullvariante). Empfehlung: je Art als Anzeigeregel, Zählung bleibt Produkt.
4. Rang E: Radius rangabhängig (Datenparameter) statt R ≤ 2, sonst hat E in 5 von 6 Hallen < 2,5 Aushänge. Empfehlung F = 2, E = 4 (E6 §6, nachgemessen in E10 §3).
5. D+: keine Populationsdaten. Brett leer, alter Generator nur für D+, oder D-Daten zuerst.
6. Lohnbänder als Daten; darf E 15–17 weniger zahlen als F 12–14?
7. Sonderrollennamen als Gildenwissen (STELLEN-Etage).
8. Völkerfilter ENT-293/301 (8 Populationen mit Anker goblin; grain imp oder hedge kobold hängen in jeder Halle; der frühere Blackgate-Start mit grain imp entfiel mit der Startregel aus E6).
9. Stimme N/O/K (Empfehlung N).
10. Ausgang e2 (ab 1b) inkl. Folge: Hinrichtung nach Kapitulation zahlt den Kampfweg.

Nr. 11–25 stehen in Bericht 06 §3, darunter Nr. 14 (RECOVER als BRINGEN-Sache ab 1b, Empfehlung B) und Nr. 18 (Auffüllen in E, nur bei Nr. 4 = A). Nr. 22–25 sind zurückgestellt. Neu nach der Endprüfung:

26. ENT-420 an die Produktzählung anpassen: besondere Ziele einer Jagd zählen nach Familie und Landschaft wie der Code (huntWhyNot), nicht nach genauer Population. Empfehlung ja. Beleg E6 §8: 947 wahre Erfüllungen, 0 falsche und 0 nicht erkannte gegen 41 und 500 bei genauer Population. Damit gibt es 26 Entscheidungen, 12 davon vor Stufe 1a.

## 6 · Was aus der früheren Forschung wird

- F2 C „Brett ohne Modell“: bestätigt, jetzt gemessen.
- D1-Planer mit Plätzen E/R/K/F/S und Rahmen: wird zu 4 Regeln + Abenteuerplatz; kampfSoll 2, Frische 6 Tage, Seltenheitsquote 20 %, Spreizung entfallen. „Old Crown versiegelt“ war falsch.
- D3-Module (25): Abenteuerbibliothek für den Abenteuerplatz, nach Fähigkeit gefiltert. 0 Module laufen nur mit ERLEGEN/RÄUMEN/STELLEN; mit ERREICHEN als Auslöser 9, mit BRINGEN (Sache und Person) 17, mit Tabu 21, alles 25 (verein/audit/stufen_module.txt).
- D4-Lagen: Stufe 4.
- D5-Kern / Kern v2.2: Prüfstand und Ausbaukatalog. 68 Kernbefunde: 16 % Grundmechanik+Gerüst, 24 % BRINGEN, 60 % übrige Ausbaumerkmale. Wortbruch gestrichen (e2), Posten → Wachbefehl (Stufe 4), verdeckte Schritte nur Anzeige, Ordnung nur auf Wunsch.
- „Einphasen-Regel“ heißt jetzt: Nur Engine-Ereignisse der Befehlsphase zählen; die Antwortphase ist Anzeige.
- Die vier Prüffragen ORT/AUSGANG/SACHE/WAHL entsprechen REACH / DEFEAT+STELLEN / RECOVER / WAHL (Stufe 3).

## 7 · Belegqualität (immer mitnennen)

- „0 Verstöße bei 3.600 Brettern“ ist Selbstkonsistenz der Simulation, kein Produktbeweis.
- K-Dauer 40–52 s ist eine Schätzung aus einer Regression mit langen Prompts.
- „Bewältigbarer Startauftrag“ gilt erst mit Kampfprobe (siehe Abschluss-Angleich).
- Wirkung von N auf Lesezug und Widerspruch Prosa/Karte: nur im Spieltest messbar (Modellaufrufe, Freigabe nötig).
- Ob Rahmen spielenswert sind oder wie das alte Aufsuchen wirken: nur im Spieltest (Annahmequote und Urteil je Rahmenart).
- Radius 4 nutzt die Ringe R3 und R4 aus `tools/welt295.mjs`. Ob das Produkt Aushänge aus R3 und R4 so anbieten würde, ist nicht geprüft (E10 §7).
- Produkttests von .295 liefen in dieser Forschung nicht; main meldet test:release grün (5.141/5.141).
