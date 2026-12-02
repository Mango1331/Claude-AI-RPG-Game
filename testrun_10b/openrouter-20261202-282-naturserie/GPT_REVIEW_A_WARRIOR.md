# Unabhängiger GPT-Runreview A – Warrior (.282)

Status: unabhängige Einzelprüfung, keine Implementierungsfreigabe. Produktbasis `920d1d7b8e4e5bcf0927bbdf91431c52473b4310`; Originalveröffentlichung `99d9e8933f1640b0cc4dc8fb1542186a201bc010`. A1–A3 sind drei Fortsetzungen derselben Kampagne, nicht drei unabhängige Runs.

## 1. Prüfgrundlage und Methode

Alle drei binären Vollarchive aus GitHub abgerufen und XZ/TAR dekodiert. Originalchat, separate Eventexports, Manifeste, kumulative Auswertung und ausgewählte konkrete Prosa-/Planer-/Extraktionsbelege abgeglichen. Die Nachrichtenpräfixe (mes, is_user, Eventarrays) der Fortsetzungen sind unverändert; die separaten Eventexports stimmen mit den Chatrecords überein. Das physische Requestjournal wurde unabhängig aggregiert. Produktcode zu Registrierung, Party, PULSE, Jagdzuordnung und Runnerauswertung statisch am gepinnten Stand geprüft. Keine neue Modellanfrage, kein vollständiger Engine-Fold oder Regressionstest, keine vollständige kryptografische Archivprüfung; die archivierte Evaluation meldet keine Foldfehler. Nicht sämtliche Providerantworten einzeln semantisch geprüft. Kostenabgleich mit OpenRouter-Konto ist im Journal dokumentiert, nicht selbst am Konto ausgeführt.

| Abschnitt | Eingaben | Nachrichten kumulativ | Eventrecords kumulativ | Physische Requests | USD |
|---|---:|---:|---:|---:|---:|
| A1 | 34 | 69 | 65 | 141 | 0.071625146 |
| A2 | 70 | 209 | 182 | 277 | 0.146482930 |
| A3 | 70 | 349 | 320 | 298 | 0.168604184 |
| Gesamt | 174 | 349 | 320 | 716 | 0.386712260 |

158 turn.begun, 2209 Events, 163 abgelehnte Deltas (22/55/86), 156 extract.applied; 7 abgeschlossene Kämpfe, 4 Levelaufstiege, Endlevel 5, 159 cp. Abgelehnte Deltas sind keine Fehlerzahl. A1-Transportabbruch beim simulierten Spielerrequest; kein blindes Retry, Kosten nachgetragen. Fortsetzungen desselben Builds nachgewiesen; keine Aussage über buildübergreifende Saves.

## 2. Positive natürliche Beobachtungen

Warrior mit Heavy/Quick Slash; reguläre Startwerte. Gildenregistrierung genau einmal bezahlt, zwei Jagden korrekt ausgezahlt, Hinterhalt, Reichweite, Fertigkeitsfortschritt, vier Ridge Wolves, Wynn nimmt freiwillig Partyangebot an, Owain macht eigenständiges Gegenangebot. Gemeinsame Kampf-XP 30/30 und 38/37. Wiederbegegnung mit Denner, Saeth und Herren, charakteristisch unterschiedliche Rollen und Vorschläge. Der letzte Abschnitt zeigt soziale Kontinuität, tatsächliche Zeitbuchung, Rast, Untersuchungen und Erinnerungen; kein eingefrorener Fold. Kein Dungeon, E-Rang, Ausrüstungskauf oder Training getestet; keine allgemeine Abnahme dieser Bereiche oder von Gruppenquestauszahlungen.

## 3. Befunde

### GPT-OR282-A01 — Registrierung mit bereits erklärter Zahlung (Korrekturkandidat)

M7: Spieler erklärt Unterschrift und Zahlung von zwei Silber, Plan enthält guild.register und pay mit Betrag 20. Beide Schritte bleiben pending. M8 erzählt vollständige Zahlung/Registrierung, zwei overreach.noted. M13: genau eine tatsächliche Abbuchung von 20, Registrierung. commands.js L2018–2025 öffnet Registrierung bis zur Gebühr; L2514–2518 berücksichtigt ausdrücklich die Zahlung durch späteren Schritt derselben Nachricht, wenn ctx.booked.registration. Originalplan adressiert neuen Clerk als Empfänger. Pfad der kanonischen Gebührenzuordnung gezielt nachstellen; genaue Ursache der ausbleibenden Zahlung noch nicht ausgeführt. Die Zustimmung zu der bekannten konkreten Gebühr sollte im selben Zug genügen, keine zusätzliche Pflichtbestätigung, kein Doppelkauf und keine Lockerung der übrigen Zahlungsautorität.

### GPT-OR282-A02 — Unbenannte Gildenmitarbeiter (Kontinuitätskandidat)

npc.glassmere_clerk M6, npc.glassmereclerk M8, npc.clerk M108. Erste zwei in unmittelbar aufeinanderfolgenden Gildenszenen ohne belegten Wechsel verdächtig. Drei erzeugte Identitäten sind belegt, drei IDs sind allein kein Beweis, dass alle dieselbe Person sind. Abgleich der Wiedererkennung am selben Ort/in derselben Rolle anhand belegter Merkmale; unterschiedliche Mitarbeiter müssen möglich bleiben. Keine globale Zusammenführung nach Beruf.

### GPT-OR282-A03 — Owains Gegenangebot und Reise (Korrekturkandidat)

M173: Wynn Standardangebot akzeptiert, Owain offenes Gegenangebot 40 cp. M175: Spieler bietet 20 je Begleiter, Planner meldet Angebot an Owain und anschließendes GO. M176: Owain akzeptiert erzählerisch, Extraktor-Akzeptanz abgelehnt: "The named living partner must be present." Reisehalt ist vorher gebucht; Akzeptanzdelta scene:null. world.js L1468 kann vor lokalem Delta den Halt buchen, party.js L400 verlangt tatsächliche Präsenz. Später Owain körperlich anwesend, aber nur Wynn mechanisch Mitglied/XP-Empfänger. Keine abschließende Auszahlung des dritten Vertrags; kein Nachweis bereits verlorener Sondervergütung. Chronologische Autorisierung vor der Abreise und tatsächliche Angebotsidentität prüfen; keine erzwungene Mitgliedschaft, kein Umgehen der Präsenzprüfung, keine stillen Sonderansprüche. B/C vergleichen.

### GPT-OR282-A04 — Reise/Ankunft nach PULSE-Halt (Beobachtung)

Reise zum zweiten Vipernauftrag: PULSE-Hindernis stoppt korrekt vor Ziel; Erzählung beschädigter Durchlass, alternative Route. Mehrere Ortsmeldungen ohne passende Autorisierung abgelehnt, Reise dennoch fortgesetzt. Kein dauerhafter Block. Nicht jede abgelehnte Ankunft ist ein Fehler. Nur bei wiederkehrender echter Spielwirkung weiter untersuchen.

### GPT-OR282-A05 — Bedrohung bleibt ohne Auflösung (wesentlicher Spielgefühlbefund)

A3 beginnt mit Sieg gegen erste große Schlange (M209, Eingabe 105). Danach 69 Eingaben ohne weiteren Kampf, Level, Auszahlung oder gebuchten Ortswechsel. A3 insgesamt 3010 gebuchte Spielminuten, 65 thread.set, 75 memory.recorded, vier feature.set, drei Checks; echte Rast und soziale Entwicklungen. 40,2 % der Eingaben und 43,6 % der Run-Kosten liegen in A3. Kein eingefrorener Zustand.

M216: zweite große Schlange mon.mongreat_reed_serpent_b anwesend, adult, SHORT, F1 defensiv. M218 hold, später LONG/full cover bzw. MEDIUM/LONG. Keine scene.left für dieses Individuum im restlichen Run. 61 PULSE-Autorisierungen reason:held. pulse.js L96–100/L700–701 unterdrückt neue Begegnungen bei bereits anwesender Bedrohung; STILL HERE im Prompt (L640). Diese Regel ist beabsichtigter Schutz, nicht fehlerhafte Zufallschance.

Präzisierung gegenüber Claudes Bericht: Der Spieler greift nicht ausschließlich passiv abwartend zu. M244 endet mit "It lunged.", der Extraktor meldet hostile, attack_commitment lehnt ab. M245 (Eingabe 123) expliziter Schnitt bei der Attacke, gemappter Basic Attack auf genau dieses Ziel; keine Events im Spielerrecord. M246 erzählt, dass das Tier abdreht und die 30 Yards nie überquert; kein erreichbarer Angriff. Nur eine attack_commitment-Ablehnung in A3 (drei im Gesamtchat), zwei creature_continuity-Ablehnungen in A3. Die Schutzprüfung ist nicht pauschal falsch. M348 endet weiter mit unaufgelöster Bedrohung. Spieler, Narrator und gehaltene Präsenz verstärken einander.

Empfehlung: B/C auf vergleichbare Schleifen untersuchen. Gezielt prüfen, ob belegter Abzug/Sichtverlust korrekt in die Präsenz übernommen wird, und ob längeres ausdrücklich gewähltes Warten zur nächsten bedeutsamen Situation führen kann. Keine automatische Entfernung bei bloßer Unsichtbarkeit, kein erzwungener Kampf, keine automatischen Treffer, kein willkürliches Zuglimit, keine PULSE-Erhöhung, keine Zusatzmodellpflicht. Konkrete Produktänderung noch nicht entschieden.

### GPT-OR282-A06 — Große Schlangen, Gefahrenbild und Jagdcredit (Beobachtung, gezielte Klärung)

Dritter Vertrag: zwei adulte Reed Vipers, 40 cp. M188: erster Vipernkill, 30/30 XP, quest.party_work. M202: erste Great Reed Serpent, separate Art, ohne population_at-Event; F1 strong HP24/ATK10, defensiv. M209 Sieg, 75 XP geteilt, kein quest.party_work/READY. M216 zweite Great Reed Serpent, population_at auf Zielpopulation gesetzt, adult, F1 HP20/ATK8, defensiv. Beschrieben größer als erste, mechanisch schwächer. Jagdzuordnung nach guild.js defeatTally L298–316 (Population, Alter, Level). Die unterschiedliche Populationszuordnung bei gleicher Art ist prüfenswert, nicht automatisch ein Creditfehler; unterschiedliche Herkunft kann legitim sein. Keine Gutschrift durch bloßen Namen. Keine automatische Skalierung an Spielerlevel oder Prosa. Kein drittes Great-Reed-Serpent-Individuum gebucht. Vertrag bleibt aktiv.

### GPT-OR282-A07 — Private Absprachen und automatischer Fehlalarm (gemischt)

M38: Denner-Arbeitszusage (thread.t19.1, pc + Denner am reed_cutters_camp) wird vor der Reisezeit und scene.moved zur Gilde gebucht. npc_pulse.mjs L187–193 prüft after.scene.present und meldet agreement_pc_without_presence. Fehlalarm des Werkzeugs: bei Abschluss der Absprache war Denner anwesend. Kein Enginefehler, keine Lockerung der Präsenzregeln.

M312/M314: neues Gegenangebot nach Schlangenarbeit, doppelte Vergütung nach erfolgreicher Arbeit und zwei klaren Tagen; weitere erzählte Zusagen zu Nahrung/Rechten. Extraktion versucht thread.t140.1 auf resolved zu setzen ohne erforderliches text (Schemaablehnung); ein altes thread.t19.1 wird mit unverändertem Arbeitstext aktualisiert, zusätzliche Nahrungszusage. Neue Bedingungen nicht zuverlässig gespeichert. Noch keine erfüllte Auszahlungsvoraussetzung; kein Nachweis einer fälligen unterschlagenen Zahlung. Mit B/C abgleichen, generelle Thread-/Schemaursache statt neuem Privatquestsystem.

### GPT-OR282-A08 — Runnerberichte bei Fortsetzungen (Werkzeugfehler)

report.mjs L126–128 benutzt ev.turns[t.turn-1], obwohl t.turn abschnittslokal und ev.turns kumulativ ist. Ort/HP/MP in fortgesetzten Einzelberichten können dadurch alte A1/A2-Werte anzeigen. A3 tatsächliches Ende in kumulativer Evaluation: reed-cutters' camp, HP135, MP84, Level5. Vorhandene Originale nicht umschreiben. Berichtindex und zeitpunktgerechte NPC-Präsenzprüfung aus A07 später zusammen korrigieren, getrennt vom Produkt.

## 4. Wirtschaft, Performance und Kosten

Tatsächliche PC-Geldbuchungen: 50 -20 +35 -2 -2 +70 -1 +80 -50 -1 =159 cp. 35/80 Guildpayout; Verkauf M117 als drei F-Rank Ridge Wolf Pelts 70 cp, kein separat gebuchter Zahnverkauf. Denner-Arbeitszusage ist keine nachgewiesene Lohnzahlung. 4 overreach.noted, darunter Marla-Zahlung. Kein positiver Nachweis für Doppelzahlung.

716 physische Requests: 210 Spieler (inkl. Transportabbruch), 164 Planner, 156 Narrator, 156 Extractor, 16 Planner-Reparaturen, 6 Extractor-Reparaturen, 2 Board, 1 Board-Reparatur, 2 sonstige, 3 Probes. 23 Repair-Requests. Kosten nach Rolle: Extractor .122884632, Narrator .103826922, Planner .102070644, Spieler .041812548, Rest .016117514 USD. Durchschnitt .00222248 USD/Eingabe inkl. Testspieler; ohne Spielerrequests .00198218, keine Prognose anderer Provider. Bekannte Usage 8.293.311 Input (5.995.776 Cache), 240.170 Output (inkl. 88.405 Reasoning). Unbekannte Usage des abgebrochenen Requests bleibt unbekannt.

| Abschnitt | Median Zugzeit | p90 (nearest rank) | Maximum |
|---|---:|---:|---:|
| A1 | 11.645 s | 22.717 s | 32.436 s |
| A2 | 12.281 s | 17.708 s | 24.575 s |
| A3 | 15.502 s | 19.978 s | 41.656 s |

Median der physischen Rollenaufrufe: Planner 1.012 s, Narrator 3.676 s, Extractor 3.118 s, Spieler 1.063 s. Median/max Prompt Planner ca. 14.620/15.318, Narrator 14.152/15.424, Extractor 16.441/17.379. Keine daraus belegte unkontrollierte Promptgrößenexplosion. 35 ungültige erste Spieler-JSON laut Abschnittsberichten sind Runner-/Spielermodellbeobachtung, keine Enginefehler. Keine endgültigen Extractor-Ausfälle gemeldet. Kein Anlass, F6, Modellwechsel oder zusätzliche Providerläufe allein daraus zu beauftragen.

## 5. Fazit / weiteres Vorgehen

Positiver natürlicher Nachweis für grundlegende Mechanik, NPC-Autonomie und Fortsetzung im selben Build. A01/A03 konkrete Korrekturkandidaten; A02 Kontinuitätskandidat; A05 wichtigste Spielgefühlfrage, noch keine beschlossene Lösung; A04/A06 beobachten/gezielt prüfen; A07 tatsächlicher Persistenzbefund und Werkzeugfehlalarm; A08 Werkzeugkorrektur. Erst B (Mage) und C (Rogue) unabhängig prüfen, dann mit Claude zusammenführen, gemeinsame Ursachen und Nutzerentscheidungen im Register dokumentieren, gezielten Restauftrag bilden. Keine Produktänderung, kein neuer Providerrequest, keine persönliche Spielfreigabe. IMM separat.
