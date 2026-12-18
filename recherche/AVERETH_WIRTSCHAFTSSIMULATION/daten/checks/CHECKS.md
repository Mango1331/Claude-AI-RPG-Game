# Gegenproben nach dem GPT-Review (G1–G7)

Erzeugt mit `node sim/checks.mjs --seeds 20 --old <c796d6cf>` auf [`experiment/economy-simulation-lab` `3bb2f4cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3bb2f4cfd81ab83b86cffb25c201107f1930272c/economy-lab); Prüfdaten unter `economy-lab/data/checks/`. Einordnung in der [Stellungnahme](../../06_STELLUNGNAHME_GPT_REVIEW.md).

Seeds je Zelle: 20. Prüfdaten unter data/checks/ sind ausdrücklich keine Messungen.

## G1 Kampfschnittstelle je Begegnung (WIRT-GPT-01)

Prüfimport nur für normale Begegnungen (sicherer Sieg); Status des Imports: **example+provisional**. 4000 Aktivitäten je Zelle, PC L10, Arbeitsstufe 11.

| Aktivität | Fassung | Fehlschlagquote ohne Import | mit Teilimport | davon: Aktivitäten mit mind. einer Importzeile | Fehlschlagquote dort | Abdeckung (Anteil gemessener Begegnungen) | Begegnungen je Aktivität | unterschiedliche Kampfgruppen |
|---|---|---|---|---|---|---|---|---|
| Dungeon (Wächter, Boss) | korrigiert | 0.13 | 0.06 | 0.98 | 0.05 | 0.50 | 6.67 | 1.00 |
| Dungeon (Wächter, Boss) | alt c796d6cf | 0.12 | 0.05 | 0.61 | 0.00 | nicht ausgewiesen | – | nein (erste Gruppe für jeden Kampf) |
| Auftrag Familie clear | korrigiert | 0.12 | 0.05 | 0.98 | 0.04 | 0.60 | 4.03 | 0.99 |

Alte Fassung: Sobald eine Importzeile irgendeinen Kampf traf, entfiel das vorläufige Risiko für die ganze Aktivität, Wächter und Boss eingeschlossen (Fehlschlagquote dort 0). Korrigiert behalten nicht abgedeckte Begegnungen ihr vorläufiges Risiko, und die Abdeckung wird ausgewiesen.

Gebuchte Werte: 731 gewonnene normale Begegnungen mit Prüfzeile xp 123 ergeben 123 gebuchte XP je Begegnung (keine Neuberechnung).

## G2 Tod, Rücksprung und lebender Rückzug (WIRT-GPT-02)

Prüfimport: jede Begegnung 10 % Tod, 10 % Rückzug. Strategie beobachtet, V0, bis 300 Eingaben.

- Rücksprung (Standard, ENT-470): 135 Tode, davon **135** exakt auf den Stand vor der Aktivität zurückgesetzt (XP, Level, Gold, Material); in der tödlichen Aktivität gebuchte XP: **0**. Verlorene Eingaben je 100: 15.3. Eingaben bis L9: 95; Tode je 100 Eingaben 0.73.
- Endgültiger Tod (Politik end): 59 von 60 Läufen enden durch Tod, 30 davon vor L9; medianes Endlevel 10. Solche Läufe zählen nicht in Fortschrittsstatistiken.
- Alte Fassung mit gleichem Import: Eingaben bis L9 79 (korrigiert 95); Tod je 100 Eingaben 0.72. alte Fassung: halbe Gegnerzahl als XP und Beute auch bei Tod, Kampagne läuft mit Todeszähler weiter.

## G3 Buchungen und Auftragsanfertigung (WIRT-GPT-03)

Variante V4_auftrag, Strategie auftraggeber; Fall „knapp“: keine Rücklage, Horizont 400 Eingaben, Herberge jede Nacht.

| Fall | kleinstes Gold | Buchungsfehler | abgeholte Aufträge | davon nach Warten auf Restgold | unbezahlbare freiwillige Kosten | Anzahlung + Rest | Preise abgeholt + offene Anzahlungen |
|---|---|---|---|---|---|---|---|
| normal | 1 | 0 | 227 | 7 | {} | 117411 | 117411 |
| knapp | 0 | 0 | 217 | 11 | {"service:lodging":16,"service:meal":12,"service:healing":3} | 110516 | 110516 |

Alte Fassung, Fall knapp: kleinstes Gold an Kontrollpunkten -78, Läufe mit negativem Gold 3.

## G4 Auftragsbrett nach Familien und Gebietsgefahr (WIRT-GPT-04)

Strategie beobachtet, V0, bis 140 Eingaben. Beobachtet: Mensch (.283–.290, alte Questregeln) L5 25,5 · L9 52; .307k (G1) L5 35. Alter Prototyp: L5 41 · L9 77,5.

- Eingaben bis L5 44 (36–54), L9 80.5 (68–93), L11 93 (80.5–106), L15 125 (107–140).
- Quests je 100 Eingaben 4.99 (beobachtet 5,5–5,6); Anteil Quest-XP 0.46 (beobachtet 0,37–0,62).
- Abstand Auftragsstufe − PC-Level: Median 0 (-1 bis 1); die Stufe kommt aus der Gebietsgefahr, der PC wählt nur unter den Angeboten.
- Familienanteile: hunt 21 %, clear 12 %, drive 8 %, recover 7 %, head 6 %, escort 6 %, interrupt 6 %, composite 6 %, reclaim 6 %, guard 5 %, capture 5 %, open 5 %, rescue 5 %, supply 4 %.

## G5 Stabile Markt-Identität (WIRT-GPT-05)

Kampagne 7, Stadt city:3, Tag 5. Das Lager wird ohne Klasse und Rang des PC erzeugt; die Klasse wählt nur Nutzbares, das Rangschloss nur den Zugang.

| Variante | Lager | Teilmengen je PC im gemeinsamen Lager | gekauft bleibt gekauft | Nachschub nächste Periode | andere Kampagne anderes Lager |
|---|---|---|---|---|---|
| V1_stufen | 20 | warrior/F 6 ✓, mage/F 4 ✓, rogue/E 8 ✓, warrior/E 12 ✓ | true | true | true |
| V2_regional | 20 | warrior/F 6 ✓, mage/F 4 ✓, rogue/E 8 ✓, warrior/E 12 ✓ | true | true | true |
| V3_reisehaendler | 20 | warrior/F 6 ✓, mage/F 4 ✓, rogue/E 8 ✓, warrior/E 12 ✓ | true | true | true |
| V5_auktion | 20 | warrior/F 6 ✓, mage/F 4 ✓, rogue/E 8 ✓, warrior/E 12 ✓ | true | true | true |

Regionalbörsen als feste Orte je Reich (Kampagne 7): valedorn_crown:3, caelreth:3, duskreach:3, ashen_scale_dominion:3, verdant_fang_court:1.5.

Alte Fassung: gleiche F-Ware derselben Stadt für F- und E-PC: true; Regionalbörse Krieger ["martial_weapon","heavy_armor","shield"] gegenüber Magier ["arcane_focus"] (Klassenheimat); Reisehändler-Ränge F-PC ["F"], E-PC ["E","D"].

## G7 Gruppenanteile (WIRT-GPT-07)

Sofortkäufer V0 mit 0, 1, 2 Begleitern; Teilung wie splitPool (PC zuerst), Schutzperson nicht beteiligt; Kampfkraftzuschlag der Begleiter vorläufig 1,5 bzw. 2,5 LE.

| Begleiter | eigener Lohnanteil | eigener XP-Anteil | Eingaben bis E | Gold Ende F | Tod je 100 |
|---|---|---|---|---|---|
| 0 | 1.00 | 1.00 | 118 | 306 | 0.12 |
| 1 | 0.50 | 0.50 | 178 | 245 | 0.03 |
| 2 | 0.33 | 0.33 | 258 | 246 | 0.03 |

## Kleine Teilmenge: verschieben sich die Kernaussagen?

Medianwerte über 3 Klassen × Seeds; „alt“ = Prototyp c796d6cf (dort „gruppe“ mit 33 % Lohnabzug ohne XP-Teilung).

| Variante | Strategie | bis E (alt → neu) | Dauer E | Gold Ende F | Ausrüstung F | Käufe | Tod je 100 | verlorene Eingaben je 100 |
|---|---|---|---|---|---|---|---|---|
| V0_ist | beobachtet | 113 → 126 | 88 → 103 | 834 → 985 | 0 → 0 | 0 → 0 | 0.29 → 0.19 | 4.28 |
| V0_ist | sofortkaeufer | 107 → 118 | 84 → 93 | 339 → 306 | 364 → 400 | 3 → 3 | 0.16 → 0.12 | 2.86 |
| V0_ist | gruppe1 | 103 → 173 | 75 → 161 | 141 → 258 | 244 → 400 | 2 → 3 | 0.11 → 0.04 | 0.77 |
| V1_stufen | sofortkaeufer | 109 → 118 | 84 → 93 | 355 → 466 | 332 → 388 | 4 → 5 | 0.11 → 0.11 | 2.77 |
| V2_regional | zielsparer | 109 → 123 | 101 → 118 | 340 → 276 | 345 → 351 | 5 → 5 | 0.10 → 0.08 | 1.77 |
| V3_reisehaendler | sofortkaeufer | 109 → 118 | 84 → 93 | 357 → 458 | 332 → 412 | 5 → 5 | 0.11 → 0.11 | 2.77 |
| V4_auftrag | sofortkaeufer | 109 → 118 | 84 → 93 | 378 → 500 | 332 → 381 | 5 → 5 | 0.11 → 0.11 | 2.77 |
| V4_auftrag | auftraggeber | 103 → 122 | 87 → 98 | 284 → 302 | 288 → 501 | 5 → 5 | 0.08 → 0.13 | 2.93 |
| V4_auftrag | gruppe1 | 103 → 173 | 78 → 161 | 192 → 289 | 165 → 368 | 4 → 5 | 0.12 → 0.03 | 0.61 |
| V5_auktion | auktionsjaeger | 109 → 126 | 91 → 107 | 400 → 516 | 152 → 281 | 4 → 4 | 0.11 → 0.10 | 2.54 |

| Variante | Strategie | LE Ende F (alt → neu) | LE Ende E | Ausrüstungsanteil am E-Einkommen | erster Kauf bei Level | Auktions-Siegquote |
|---|---|---|---|---|---|---|
| V0_ist | beobachtet | 0.00 → 0.00 | 0.00 → 0.45 | 0.00 → 0.00 | – → – | – |
| V0_ist | sofortkaeufer | 1.01 → 1.42 | 1.83 → 2.61 | 0.31 → 0.29 | 9 → 8 | – |
| V0_ist | gruppe1 | 0.92 → 1.22 | 2.29 → 2.58 | 0.29 → 0.17 | 11 → 9 | – |
| V1_stufen | sofortkaeufer | 1.84 → 1.61 | 2.29 → 2.37 | 0.22 → 0.25 | 7 → 7 | – |
| V2_regional | zielsparer | 1.61 → 2.02 | 3.42 → 4.25 | 0.34 → 0.48 | 8 → 7 | – |
| V3_reisehaendler | sofortkaeufer | 1.49 → 1.72 | 3.16 → 2.87 | 0.45 → 0.30 | 7 → 7 | – |
| V4_auftrag | sofortkaeufer | 1.49 → 1.61 | 2.19 → 2.45 | 0.28 → 0.27 | 7 → 7 | – |
| V4_auftrag | auftraggeber | 1.94 → 2.19 | 4.25 → 4.15 | 0.71 → 0.73 | 7 → 7 | – |
| V4_auftrag | gruppe1 | 1.47 → 1.50 | 2.31 → 2.32 | 0.31 → 0.15 | 10 → 7 | – |
| V5_auktion | auktionsjaeger | 1.29 → 1.72 | 3.47 → 2.91 | 0.38 → 0.21 | 7 → 7 | 0.62 → 0.62 |
