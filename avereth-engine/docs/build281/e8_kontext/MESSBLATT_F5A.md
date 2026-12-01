# Messblatt F5a – Kontextplan v2 (Build .281, Etappe 8 Teil C)

Prüfmaße nach Fachplan F §3.6 und §9.2, risikogerecht nach ENT-341: offline, CPU dieses Containers, kein Modell, kein Provider, kein Netz. Keine synthetischen Langläufe und keine neuen Messwerkzeuge (Nutzeranweisung 01.12.2026). Gemessen wurde mit dem Produktwerkzeug `tools/context_measure.mjs`. Es ist minimal ergänzt: Einstellungen je Seite und die Kennzahlen M-T, M-S, M-K, M-E, M-P je Seite in `summary.measures`; mit `--timing` M-L. Dazu kommen der Test `tests/v4/r281_context_semantic.test.js` (M-P, M-Sem) und `tools/lorebook_audit.mjs` (M-WI).

## Datenbasis

- **A/B:** dieselben 1.070 Züge wie die Vorher-Messung in Etappe 0 (`../e0_fm0_rohdaten/context_measure_279f_280_summary.json`). Das sind alle Spielerzüge ohne Befehl aus dem Replay-Korpus (zehn Läufe, 45–401 Nachrichten) und dem User21-Archiv (79 Nachrichten). Jeder Zug wird bis zu sich selbst gefaltet und wie im Host gebaut (`host.turnBlock`). Fehler: 0.
- **M-Sem/M-P:** 22 geskriptete Lagen aus vorhandenen Fixtures:
  - Replay-Korpus;
  - User21;
  - `batch20_finance138` (Handel und Lernen);
  - `continuity211_absent_birta_b17` (Erinnerung).
- **M-L:** Endzustände derselben Chats. Der längste vorhandene Chat hat 401 Nachrichten. Dazu die Skalenprobe im Speicher aus Teil B.
- **Nicht vorhanden und nicht nachgebaut:**
  - die Läufe mit 1.000, 2.500 und 5.000 Nachrichten (Kampagnenregie, in Etappe 0 abgebrochen);
  - User22 als A/B-Quelle (nicht im Korpus von `context_measure`; die 1.070er-Basis bleibt vergleichbar);
  - Host- und ST-Messung, natürlicher Spieltest.

## Aufrufe

```
# (1) vorher/nachher: Ausgangsstand 502b4c76, altes Packverfahren 1.400, gegen Arbeitsbaum Etappe 8, Kontextplan v2, 2.400; mit M-L
node tools/context_measure.mjs /home/user/base280/avereth-engine . --old-plan off --old-budget 1400 --new-plan v2 --new-budget 2400 --timing --json <scratch>/ab1.json > ab_280alt1400_v2_2400.json
# (2) nur der Schalter: derselbe Arbeitsbaum, Schalter aus 1.400, gegen v2 1.400
node tools/context_measure.mjs . . --old-plan off --old-budget 1400 --new-plan v2 --new-budget 1400 --json <scratch>/ab2.json > ab_aus1400_v2_1400.json
# (3) Kontrolle für den Budgetkandidaten: v2 2.400 gegen v2 3.200
node tools/context_measure.mjs . . --old-plan v2 --old-budget 2400 --new-plan v2 --new-budget 3200 --json <scratch>/ab3.json > kontrolle_v2_2400_v2_3200.json
# M-Sem, M-P (gibt die A/B-Zeilen als Testdiagnose aus)
node --test tests/v4/r281_context_semantic.test.js            # → m_sem_m_p.txt (dort auch der Lauf auf 502b4c76)
# M-WI
node tools/lorebook_audit.mjs                                  # an 502b4c76 und am Arbeitsbaum: identisch
```

Die Versionsangabe in den JSON-Dateien lautet auf beiden Seiten `4.3.0-c.6.6.280`, weil ENGINE_VERSION erst in Etappe 14 angehoben wird. „now“ ist der Arbeitsbaum von Etappe 8.

## Ergebnis: vorher/nachher (1.070 Züge)

| Kennzahl (Fachplan F §3.6) | Ziel | alt 1.400 (502b4c76) | v2 1.400 | **v2 2.400** | v2 3.200 (Kontrolle) |
|---|---|---|---|---|---|
| M-T Tokens Median / p95 / max | – | 1.524 / 2.034 / 3.043 | 1.972 / 2.620 / 3.408 | **2.260 / 3.054 / 4.278** | 2.477 / 3.322 / 4.605 |
| M-T Überlaufzüge (flexibles Budget) | nur mit Pflichtfeldwarnung | 237 (22 %), alle ohne Warnung | 0 | **0** | 0 |
| Pflichtrichtwert 900 überschritten (Diagnose, ENT-331) | Warnung, keine Kürzung | – | 352 | **352** | 352 |
| Regelkontingent überschritten (nur durch Pflichtregeln) | Diagnose | – | 7 | **7** | 7 |
| M-P Züge mit verdrängtem Pflichtabschnitt | 0 (hart) | 0 (nur Musskopf geprüft) | 0 | **0** | 0 |
| M-S Szenenkern (Karten der Angesprochenen und Handelnden, Ankunftskarten, Begleitermechanik) | 100 % | 378/378 | 378/378 | **378/378** | 378/378 |
| M-K KNOWN PEOPLE in Kandidatenzügen außerhalb von Kämpfen | ≥ 90 % (Startwert) | 100/183 = 54,6 % | 148/148 = 100 % | **148/148 = 100 %** | 148/148 |
| M-K Einträge außerhalb von Kämpfen | – | 114/356 | 293/293 | **293/293** | 293/293 |
| M-K mit Kampfzügen | – | 100/204 | 148/169 | 148/169 | 148/169 |
| M-E RELEVANT in Zügen mit Kandidat | ≥ 80 % | 216/1.046 = 20,7 % | 1.046/1.046 | **1.046/1.046** | 1.046/1.046 |
| LORE geliefert (Züge) | – | 242 | 949 | **969** | 969 |

**Lesehilfe:**
- **M-K:** Kanon C-F2-B sieht im Kampf keinen Sozialanteil vor. Darum fehlt KNOWN PEOPLE in 21 Kampfzügen planmäßig (Grund `profile`). Maßgeblich ist die Zeile außerhalb von Kämpfen.
- **Kandidaten in v2:** In v2 sind weniger Personen Kandidat, weil die gemeinsame Personenauswahl wirkt (Teil B): Wer schon eine NAMED-, AWAY- oder Ankunftskarte hat, ist kein KNOWN-PEOPLE-Kandidat mehr.
- **Pflichtrichtwert:** 352 von 1.070 Zügen (33 %) liegen über dem Richtwert 900. Das ist reine Diagnose. Kein Pflichtfeld wird gekürzt.
- **Sozialanteil (Kanon C-F2-B):** KNOWN PEOPLE belegt bei v2 2.400 in 148 Zügen im Median 176 Tokens, p95 und Maximum 341 (Registerkappe: 3 Einträge).
  - Über der Orientierung von 180 liegen 60 Züge, über 270 liegen 23 Züge.
  - Gebaut ist die Orientierung als Diagnose (`social.orientation`, `social.over`) und nicht als Kürzung.
  - Die harte Kanonregel bleibt erfüllt: Kontinuität verdrängt nie Pflichtangaben, eigene Erinnerung oder Szenenabschnitte.
  - Siehe Entscheidungsbedarf.

### Entfälle je Quelle (Züge; ganz/teilweise, mit Grund)

| Quelle | alt 1.400 | v2 1.400 | **v2 2.400** | v2 3.200 |
|---|---|---|---|---|
| relevant | 830 ganz | 106 teilweise (Kampf 92, flexibel 6, Quellkappe 8) | **104 teilweise (Kampf 101, Quellkappe 3)** | 101 teilweise (Kampf) |
| lore | 828 ganz | 121 (Kampf 101, flexibel 20) | **101 + 1 teilweise (Kampf 101, flexibel 1)** | 101 (Kampf) |
| settlement | 201 | 1 | **0** | 0 |
| present (ACTIVE SCENE) | 186 | 4 teilweise | **0** | 0 |
| dungeon / dungeons_near | 125 | 2 | **0** | 0 |
| goals | 111 | 12 | **11 (Kampf)** | 9 (Kampf) |
| named | 33 | 0 | **0** | 0 |
| party | 14 | 8 | **1 (Kampf)** | 2 (Kampf) |
| features | 11 | 0 | **0** | 0 |
| quests | 3 | 0 (P) | **0 (P)** | 0 |
| learning_sources | 2 | 2 (Regelkontingent) | **2 (Regelkontingent)** | 2 |
| npc_continuity (KNOWN PEOPLE) | – (eigener Sozialanteil) | 21 (Profil Kampf) | **21 (Profil Kampf)** | 21 |
| help / quest_rules / guild_rules (Regeltexte) | – | 107 / 51 / 33 (Regelkontingent) | **107 / 51 / 33** | 107 / 51 / 33 |

„Kampf“ bedeutet den Grund `continuity_cap`: Im Kampfprofil darf Kontinuität höchstens 15 % des flexiblen Budgets belegen (Fachplan F §3.3.3: K minimal). Diesen Grund hat die Messung als falsch benannt aufgedeckt: Bis zur Korrektur in Teil C stand dort `flexible_budget`. Die Regeltexte entfallen nach Situation im Regelkontingent von 800. 107 Züge betreffen den Ausrüstungsmarkt, siehe Entscheidungsbedarf in Teil A.

## Gewähltes Kandidatenbudget: 2.400 (Standard von „Kontextplan v2“)

1. **Pflichtteil und Regeln sind unabhängig vom Budget (F-P4 A+).** Bei 1.400, 2.400 und 3.200 gilt gleichermaßen:
   - kein Überlaufzug;
   - kein Pflichtabschnitt verdrängt;
   - M-S 100 %;
   - M-K 100 % außerhalb von Kämpfen;
   - M-E 100 %;
   - M-Sem 86/86 Fakten.

   Das Budget entscheidet also nur über Szene und Kontinuität jenseits der Mindestanteile.
2. **1.400 im neuen Pfad verdrängt noch Szenendaten.** Betroffen sind:
   - ACTIVE-SCENE-Karten (4 Züge);
   - Parteivereinbarungen (7);
   - Siedlung und nahe Dungeons (3);
   - Ziele (3);
   - relevante Erinnerungen (14) und Lore (20).

   Alle Zahlen gelten außerhalb von Kämpfen.

   Bei 2.400 wird keine S-Quelle verdrängt. Außerhalb von Kämpfen bleiben nur 3 RELEVANT-Kürzungen an der eigenen Quellkappe (25 % + 40) und 1 Lore-Kürzung. Nach ENT-343 wird im neuen Pfad nicht künstlich an 1.400 festgehalten.
3. **3.200 bringt keinen belegten Zusatzbedarf.** Gegenüber 2.400 werden nur diese 3 + 1 Kürzungen außerhalb von Kämpfen geliefert, bei im Mittel +206 Tokens (p90 +417). Die Kampfkürzungen bleiben, weil sie dem Profil folgen und nicht dem Budget. M-K, M-E, M-S und M-Sem sind schon bei 2.400 vollständig. Die Bedingung von F-P4 A+ für 3.200 („belegter zusätzlicher Relevanzbedarf“) ist damit nicht erfüllt.
4. **Gesamtgröße (Richtwert, nicht verifiziert):**
   - Der Engineblock wächst gegenüber dem alten Pfad um im Mittel +752 Tokens (Median +763, p90 +1.150, max +2.271).
   - Mit dem durchschnittlichen physischen Narrator-Input von User21/User22 (≈ 11.400 Tokens, Fachplan F §11a / Forschung F §3.1) ergibt das ≈ 12.200 Tokens im Mittel. Selbst mit dem größten gemessenen Block bleibt der Wert deutlich unter dem vorsichtigen Richtwert von ≈ 24.000 Eingabetokens (Annahme 32.768 Fenster und 4.096 Ausgabe, ENT-343).
   - Das tatsächliche Tarif- und Modelllimit sowie die Gesamtprompts je Rolle mit World Info, Historie und Reasoningreserve sind **nicht** gemessen. Es gab keine Anfrage an /v1/plan und keinen Modellaufruf; `PROVIDER.verified` ist `false`.

## M-P und M-Sem (geskriptete Lagen, ENT-332)

Datei `m_sem_m_p.txt`. 22 Lagen (Gespräch ×4, Erinnerung, Handel ×4, Lernen ×2, Besitz/Munition, Ankunft, Reise, Kampf ×2, Gilde ×2, Vertragsverfolgung, Rast, Dungeon, Szene) mit 86 benötigten Fakten. Die Fakten sind die Worte des Records (Name der angesprochenen Begleiterin, Ziel und Zählstand des verfolgten Vertrags, Rest und Preis im Handel, Preisgrenze, Gegner mit HP und Reihenfolge, Wege und Ebeneninstanz, Lernquelle, Pfeile …). Geprüft werden sie als Textvorkommen im gebauten Block.

| Stand | M-Sem Fakten | Lagen vollständig | M-P |
|---|---|---|---|
| 502b4c76 (altes Packverfahren 1.400) | 75/86 | 15/22 | rot (kein Pflichtfeldregister) |
| Etappe 8, Schalter aus (1.400) | 76/86 | 16/22 | – |
| Etappe 8, v2 1.400 | 86/86 | 22/22 | – |
| **Etappe 8, v2 2.400 (Standard)** | **86/86** | **22/22** | **298 Pflichtfelder mit Daten bei flexiblem Budget 0 und Regelkontingent 0 geprüft: keins verdrängt oder gekürzt** |

Die fehlenden Fakten am Ausgangsstand sind:
- Handelsposition mit Rest und Preis;
- Preisgrenze;
- Gebot als Paket;
- Preis des Gildenbestands;
- Lernquelle der Fibel;
- Pfeilstapel;
- Bedingungen der Partei.

Mit Schalter aus fehlen sie weiterhin, außer dem Pfeilstapel. Das ist planmäßig: TRADE HERE NOW gibt es nur in v2. Im Rückfall kommen nur die mechanisch notwendigen Angaben hinzu, nämlich Pfeile, ENCOUNTER STANDING HERE, der LEVEL-Zyklus und der Restbestand in RECORDED GOODS.

## M-L Personenkontinuität (Datei `m_l_personenkontinuitaet.txt`)

- **Vorhandene Chats (längster 401 Nachrichten, 20 Personen, 185 Erinnerungen):** `npcContinuity` 0,13–0,22 ms je Aufruf gegen 0,54–0,94 ms am Ausgangsstand; `selectPeople` ≤ 0,29 ms.
- **5.000er-Größe ohne 5.000er-Lauf:**
  - **Kosten am Ausgangsstand:** Dort bewertet `npcContinuity` jede benannte abwesende Person mit Geschichte, gemeinsamer Geschichte und Text. Jede dieser Personen liest dabei alle Erinnerungen. Die Kosten wachsen daher etwa mit Personen × Erinnerungen. Gemessen sind bei der .279-Basis 17–26 ms bei 1.000 Nachrichten, 99–246 ms bei 2.500 und 554–591 ms bei 5.000 (402 Personen, 4.016 Erinnerungen).
  - **Neues Verfahren:** Ein Durchlauf über Erinnerungen und Fäden für alle Personen (`personIndex`), dann billige Merkmale je Person. Text entsteht nur für die höchstens 3 Behaltenen. Die Kosten wachsen damit linear mit Erinnerungen + Fäden + Personen.
  - **Skalenprobe im Speicher in derselben Größe (417 Personen, 4.034 Erinnerungen):**
    - Ausgangsstand 442–460 ms;
    - Etappe 8: `npcContinuity` 6,2–8,1 ms, `selectPeople` 7,0–11,2 ms;
    - Ausgabe identisch mit dem .280-Algorithmus.

  **Ziel ≤ 50 ms bei 5.000 Nachrichten:** nach Skalenprobe und Komplexität erfüllt. Ein echter 5.000er-Lauf wurde nicht gemessen, eine Hostmessung ebenfalls nicht.
- **Kontextaufbau insgesamt („nicht langsamer als heute“):** nicht gesondert gemessen. Der teuerste Teil (Personenkontinuität, bisher zweimal je Zug) ist um mehr als eine Größenordnung schneller. Die Paketierung `packPlan` ist linear in Abschnitten × Einträgen.

## M-WI (World Info)

`tools/lorebook_audit.mjs` liefert an 502b4c76 und am Arbeitsbaum ein byte-gleiches Ergebnis (34 V3-Fixture-Generierungen). F5a ändert weder Lore-Bridge-Schlüssel noch World Info.

## Nicht gemessen (dokumentiert, kein Nachbau)

- M-W (Wachstum 5.000 gegen 1.000), M-R und M-N: Diese betreffen F5b (Etappe 9) beziehungsweise brauchen die abgebrochenen Langläufe.
- Hostzeit, erlebte Wartezeit, Gesamtprompt je Rolle im echten ST, Providergrenze.
- Natürlicher Spieltest (Abnahme F5a nach §10.3; außerhalb dieses Auftrags).
- Modellverhalten mit dem größeren Block.

## Entscheidungsbedarf aus der Messung (nicht entschieden, gebaut ist der Plan)

1. **Regelkontingent 800 gegen GEAR MARKET** (aus Teil A): GEAR MARKET hat ≈ 786 Tokens, überwiegend Katalog- und Preisdaten.
   - Im Handel ist er Pflichtregel. Dann entfallen nach Situation FREE HELP (107 Züge), Questregeln (51) und Gilderegeln (33).
   - Bei allen 193 Regelentfällen war GEAR MARKET im selben Zug geliefert (Kurzprobe auf denselben Zügen). Nach Profil: 139 Handel, 40 Reise, 7 Szene, 6 Gilde, 1 Gespräch.
   - In 7 Zügen liegt das Kontingent durch Pflichtregeln darüber (Diagnose).
   - Offen: so belassen, oder GEAR MARKET als Daten bzw. mit eigenem Kontingent führen.
2. **Sozialanteil des Kanons C-F2-B in v2:** Die Orientierung 180/270 wird in 60 von 148 Kandidatenzügen überschritten (bis 341 Tokens). Sie wirkt nur als Diagnose, entsprechend Fachplan F §3.8: Quoten statt Sozialanteil.
   - Offen: die Orientierung so belassen (Kanontext an F5a anpassen), oder als Kappe für KNOWN PEOPLE übernehmen.
