# Avereth .282 · natürliche OpenRouter-Spieltestserie

**Stand 02.12.2026.** Drei reguläre Level-1-Kampagnen (Warrior, Mage, Rogue) mit echten GLM-5.3-Flash-Antworten über OpenRouter/Wafer. Jede Kampagne lief in drei zusammenhängenden Abschnitten. Insgesamt **594 reguläre Spielereingaben**, **2.453 physische Modellaufrufe** und **1,361789736 USD** von 2,00 USD. Keine Produktänderung und keine Freigabe. Die unabhängige GPT-Auswertung folgt separat.

Produktstand: `920d1d7b8e4e5bcf0927bbdf91431c52473b4310` (Build `4.3.0-c.6.6.282` inklusive GPT-282-R1/R2), während der ganzen Serie unverändert als detached Worktree. Dokumentationsreferenz: `d5707a88ac8ef0fe29cbc9b34376a0b475171f1c`. Rohdaten, Einzelberichte und Prüfsummen liegen unter [`testrun_10b/openrouter-20261202-282-naturserie/`](../testrun_10b/openrouter-20261202-282-naturserie/README.md).

**Kurzfazit.** Alle drei Klassen sind über 174 bis 210 Eingaben gut spielbar, ohne Tod, ohne leere Erzählung und ohne endgültig gescheiterte Extraktion. Funktioniert haben:
- Startstadt, Startbrett mit Einstiegsjagd, Gildenablauf mit acht ausgezahlten Aufträgen
- freiwillige NPC-Partys mit eigenständiger Zusage oder Gegenforderung
- geteilte Erfahrung und Belohnung
- Wiederbegegnungen, Unterkunft, Heiler und Beuteverkauf
- Sprint nur bei erklärter Absicht

Die Engine hielt ihre Autorität gegen erzählte Vorgriffe durchgehend.

Die wesentlichen Reibungen liegen an drei Stellen:
- Der Narrator erzählt Ergebnisse, die nicht gebucht sind.
- Handel und Zahlung von Waren außerhalb des Ausrüstungskatalogs.
- Die Personenidentität, wenn derselbe Name in mehreren Rollen auftaucht.

Ausrüstungskäufe und Lernen aus Quellen kamen im natürlichen Spiel nicht vor. Die Serie liefert dafür also keine Aussage.

## 1. Aufbau und Durchführung

| | |
|---|---|
| Host | isoliertes SillyTavern 1.19.0 (`7e8663cd`) mit eigener Datenwurzel ohne persönliche Daten, Persona „Alaric“, Browserbedienung per Playwright (headless) |
| Karte, Lorebook, Preset | Runner-Karte mit dem Narratorvertrag v4 dieses Builds (Revision `4.3.0-c.6.6.282`), Lorebook v0.14 und Preset „Avereth Narrator V4“ aus dem Build. Begrüßung: Runner-Fallback, weil keine persönliche Karte verwendet wurde |
| Engine-Einstellungen | Standard des Builds: Kontextplan an, flexibles Kontextbudget 2.400, Regelkontingent 800, die vier Schalter `contextPlan`, `catalogCaps`, `hintSlot`, `boardVariable` an |
| Startwerte | regulär (Basisattribute 5, Klassenvorzug +1). Der Überlebensbonus des Einzelrunners `natural_helper_progression` war **nicht** aktiv (`startStatsBonus: false`) |
| Spieler | vorhandener LLM-Spieler des Live-Runners mit Leitfaden `npc_pulse_test` und dessen drei bestehenden Profilen. A: `npc-sociable` (Warrior, Seed 7). B: `npc-inquisitive` (Mage, Seed 9). C: `npc-wary` (Rogue, Seed 8). Die Klasse war vorgegeben. Starter-Skills, Aufträge, Wege, Gespräche und Taktik blieben frei. Lesepause 5 s. Der Spieler sieht nur Chat, HUD und Systemmeldungen |
| Modell und Routing | `z-ai/glm-5.3-flash`, Provider `wafer/us` (`order` und `only`, `allow_fallbacks: false`), `reasoning: {effort: low}`, `max_price` 0,042/0,184 USD je Mio. Token. Temperatur 0,9 für das Spiel und 0,8 für den Spieler, Narrator höchstens 4.096 Token. Alle 2.452 beantworteten Requests meldeten Provider „Wafer“ |
| Preisprüfung | öffentlicher Endpunkt-GET am 02.12.2026 vor dem ersten bezahlten Request. Wafer/US: Status 0, Uptime 100 %. Je Mio. Token: Input 0,042 USD, Output 0,184 USD, Cache-Read 0,041 USD. Kontext 1.048.576, `reasoning`/`reasoning_effort` unterstützt ([Endpunktdaten](../testrun_10b/openrouter-20261202-282-naturserie/endpoints_20261202.json)) |

**Budgetsperre.** Lokale Anpassung des erprobten `gate.py` aus der Serie .222–.235 als Loopback-Gateway:
- ein persistentes Journal aller physischen Requests aller Rollen und Abschnitte, streng seriell;
- Reservierung vor jedem Versand: voller Kontext von 1.048.576 Token (kalter Cache) plus volles `max_tokens` einschließlich Reasoning, zu 0,045/0,19 USD je Mio.;
- operative Grenze 1,95 USD einschließlich dieser Reservierung;
- ein unbekannter Abschluss sperrt die ganze Serie bis zum Abgleich;
- automatischer Retry nur bei expliziter Vorab-Ablehnung (429/503 ohne Generation-ID). Das kam nicht vor.

Der API-Schlüssel lag nie im Prozess. Der Egress-Proxy der Sitzung injizierte ihn nur an openrouter.ai. Kein Schlüssel und kein Header ist in Ausgaben oder Archiven enthalten (Scan sauber).

**Runner-Anpassungen.** Beide sind lokal und nicht committet; die Diffs stehen im Serienarchiv.
1. `openrouter.mjs`: Basis-URL aus `AVERETH_OPENROUTER_GATEWAY_URL`, also über das Gateway statt direkt.
2. `run_live.mjs` und `driver.mjs`, rund 30 Zeilen: Option `--resume-chat`. Sie legt einen exportierten Original-Chat unverändert in eine frische isolierte Instanz und öffnet ihn, statt einen neuen Chat anzulegen. Im Fortsetzungsmodus beendet erst `--max-turns` den Abschnitt.

Engine, Inhalte, Spielerprompt und Auswertung blieben unverändert. Beim Fortsetzen verliert der LLM-Spieler nur seine Kurznotizen der letzten sechs Züge, nicht den sichtbaren Chat.

**Ablauf.** A1 → B1 → C1 waren neue Kampagnen. Danach folgten A2 → B2 → C2 und A3 → B3 → C3 als Fortsetzungen derselben Spielstände, streng nacheinander. Vor jeder Fortsetzung wurde der vorige Abschnitt archiviert; beim Laden wurde der SHA256 des Chats protokolliert. Es gab kein Swipe, kein Regenerate, keine ausgetauschte Antwort und keine eingefügte Spielereingabe.

## 2. Tatsächlich gespielte Kampagnen

| Kampagne | Abschnitte (Eingaben, Ende) | Eingaben | Spielzeit in der Welt | Echtzeit | Requests | USD |
|---|---|---:|---:|---:|---:|---:|
| **A · Warrior, gesellig** | A1 34 (technischer Abbruch, s. u.) · A2 70 (Limit) · A3 70 (Limit) | 174 | ≈ 5 Tage | 65 min | 716 | 0,386712 |
| **B · Mage, neugierig** | B1 70 (Leitfaden erfüllt) · B2 70 (Limit) · B3 70 (Limit) | 210 | ≈ 2,8 Tage | 92 min | 881 | 0,501937 |
| **C · Rogue, vorsichtig** | C1 70 (Leitfaden erfüllt) · C2 70 (Limit) · C3 70 (Limit) | 210 | ≈ 5,7 Tage | 85 min | 855 | 0,473140 |
| Verbindungsprobe vor A1 | – | – | – | – | 1 | 0,000001 |
| **Serie** | | **594** | | **≈ 4 h** | **2.453** | **1,361790** |

**Unklarer Request in A1.** Beim 142. physischen Request, einer Spielerentscheidung, brach die Verbindung nach 4,5 s ab (`ReadError`, keine Generation-ID). Der Runner stoppte ohne Wiederholung, das Gateway sperrte. Der Abgleich lief über den OpenRouter-Kontostand:
- Tageswert nach vier Minuten Stabilität: 0,071626496 USD;
- bestätigte Ledger-Summe: 0,071428802 USD;
- die Differenz von 0,000197694 USD wurde als ausdrücklich abgeglichener Betrag dieses Requests verbucht (`settle`).

Erst danach liefen weitere bezahlte Aufrufe. A2 setzte genau diesen Spielstand fort, den Warrior mitten im Wolfskampf. Der Fehler lag in der Transportstrecke, nicht im Produkt.

## 3. Spielverlauf und Spielerlebnis je Klasse

### A · Warrior, gesellig (174 Eingaben)

Registrierung in Glassmere, dann die Einstiegsjagd auf dem Startbrett: eine Schilfviper an der Swanway-Furt. Alaric lauert am halb versunkenen Kahn, greift aus dem Hinterhalt an, nähert sich auf ENGAGED und siegt.

Auf dem Rückweg bewirten ihn die Schilfschneider Mother Saeth, Herren und Denner. Denner bietet einen bezahlten Schnitttag an, Alaric sagt zu. Auszahlung 35 cp, Level 2, Statpunkte mit `#assign`.

Danach das Wolfsrudel am Fellridge:
- Unterkunft und Abendessen bei Marla im Saddle Rest;
- Spurensuche, vier Wölfe einzeln gestellt; einer flieht über den Kamm und fällt erst später;
- drei Pelze und die Zähne beim Broker verkauft (70 cp), Auszahlung 80 cp;
- Mana-Salbe bei der Heilerin Therane (50 cp);
- Level 5.

Für den zweiten Vipernauftrag verhandelt Alaric an der Gildentafel mit Wynn und Owain. Owain kontert eigenständig mit 40 cp, Wynn nimmt an. Mit beiden kehrt er zu Saeth und Denner zurück und greift dort frühere Absprachen ausdrücklich auf. Die erste große Schlange fällt im gemeinsamen Kampf; die Erfahrung wird 38/37 geteilt.

A3 besteht fast nur aus Nachtwache, Spurenlesen und Planung gegen eine zweite, größere Schlange, die nie angreift. Das war atmosphärisch dicht und voller eigenständiger Figuren. Als Spiel gab es aber über rund 60 Eingaben keinen mechanischen Fortschritt (siehe 5.5).

### B · Mage, neugierig (210 Eingaben)

Schon vor der Stadt untersucht der Mage eine zerschlagene Frachtkiste und spricht mit dem Wegarbeiter Bren. Dann Torzoll, Registrierung bei Clerk Maren und der Auftrag „streunender Hund“, gemeinsam mit Nachtwächter Osric am Hochwasser. Den Hund besiegt er mit Arcane Bolt. Der Spieler schrieb „Frost Bolt“; der Planner buchte korrekt den eigenen Skill (60 XP, 18 PP). Es folgen die Wehrprüfung an der Fenmill und ein Abendessen beim Müller.

Danach bildet er freiwillig eine Party mit Dervin („ninety split even, crystal half each“). Dervin entscheidet eigenständig mit `accept`. Gemeinsame Expedition in die Glimmerdeep Grotto, Ebene 1:
- zwei Kristallkäfer und ein Quarzschleim fallen;
- die Beute wird zwei zu zwei geteilt;
- vor der „Queen“, einem Boss mit 145 HP, ziehen sich beide bewusst zurück und melden sie dem Warden.

B2 und B3 werden zu einer Ermittlung: Spuren, leuchtende Aale, Gespräche mit Magistraten, ein unterirdischer „Trinker“ und die Verständigung mit der Queen und einem Wesen („Tailring“) per Klopfzeichen. Der Mage kämpft insgesamt nur viermal.

Die Figuren sind sehr eigenständig und glaubwürdig, und der Spieler kehrt mehrfach zu früheren Kontakten zurück. Mechanisch bleibt B bei Level 4. Außer der Registrierung gibt er kein Geld aus, und 5 Statpunkte bleiben unverteilt.

### C · Rogue, vorsichtig (210 Eingaben)

Registrierung bei Sela und die Einstiegsjagd „Cull one wolf at the mill race“. Das S14-Startbrett war also sichtbar und spielbar. Hinterhalt gegen den fressenden Wolf, Auszahlung 30 cp. Danach der Riesenaal im Sluice Pond: Biss durch die Lederrüstung, Heilerin mit Salbe, Zahn verkauft (3 cp), Lampenöl gekauft. Die Ausrüstungsvorbereitung beim Krämer Dorn wird zur Reibung (5.2).

Über die Gildentafel tun sich Corren und Rook mit ihm zusammen, beide mit `accept`. Mit Corren folgt eine lange Wolfsjagd in den North Downs:
- Rückzug bergauf vor dem Rudel, Warnung an den Schäfer Whitlow;
- Kampf zu dritt gegen ein sechsköpfiges Rudel, von dem zwei Wölfe fallen; Corren wird verletzt und vom Heiler versorgt;
- Übernachtung im Heuboden, Morgenjagd am Ginsterhang;
- die Belohnung wird gleich geteilt (je 35 cp, gebucht als `Shared quest reward`).

In C3 verteidigt er nachts mit Whitlow den Pferch und tötet zwei Wölfe (240 XP). Danach nimmt er die Durchbruchstechnik **„Rushing Keen Strike“** an, ausgelöst nach drei harten Kämpfen mit Annäherungsangriffen. Am Morgen jagt er allein aus dem Hinterhalt weiter. Auszahlung 140 cp, Level 6. Ein neuer Auftrag am Dewpond-Schafpfad endet mit einer Zeugenaussage über Klopfzeichen aus dem Westen.

## 4. Funktionierende Mechaniken

**Klassen und Start**
- Erstellung in allen drei Klassen über das normale Menü, mit frei gewählten Starter-Skills: Heavy Slash + Quick Slash, Arcane Bolt + Flame Lance, Razor Cut + Piercing Thrust.
- Die SETTLEMENT-Vorstellung der Startstadt stand genau einmal je Kampagne im ersten Story-Aufruf (Requests 7, 148, 435).

**Gilde**
- Registrierung zu 20 cp, je Kampagne genau einmal gebucht.
- Jedes erste Brett hatte eine Einstiegsjagd Stufe 1.
- Ablauf Annahme → gezählte Kills → READY → Auszahlung mit acht abgeschlossenen Aufträgen (A 2, B 2, C 4).
- Spätere Bretter erneuern das Angebot und lassen abgelaufene Aufträge verfallen.
- Brettgenerator: 7 Aufrufe, 3 Repairs, kein Ausfall.

**Kampf und Gegner**
- 18 gewonnene Begegnungen, kein Tod, keine Flucht des Spielers.
- Die Entfernungsbänder werden spürbar ausgespielt: „Basic Attack cannot reach MEDIUM“ führt zu Annäherung oder Sprint.
- Der Planner setzte `sprint: true` neunmal, ausschließlich bei erklärter Absicht („charge“, „run flat-out“, „rush“).
- Gegner fliehen und kommen zurück (A2 Long-Strider), meiden Wasser und steilen Hang (C2) oder lauern (A3).
- Der Mage zog sich freiwillig vor dem überlegenen Boss zurück.

**Eigenständige NPCs und Partys**
- Fünf eigenständige Party-Entscheidungen der NPCs: Dervin, Corren, Rook und Wynn mit `accept`, Owain mit `counter` und 40 cp.
- Begleiter reisen mit, kämpfen in der Initiative, werden verletzt und behandelt und tragen eigene Ausrüstung.
- Geteilte Kampferfahrung (A3: 38/37) und gebuchte gleiche Teilung der Auftragsbelohnung (C2: je 35 cp).

**Erinnerung und Wiederbegegnung**
- Wiederbegegnungen nach der NPC/PULSE-Auswertung: A 7, B 15, C 17.
- Spieler und Figuren greifen frühere Absprachen von selbst auf: Denners Schnitttag, Osrics Abendessen, Marla, Sela und Merra am Schalter.
- Persönliche Absprachen: A 6, B 6, C 4. Davon später aufgegriffen: A 1, B 3, C 2. Erfüllt: B 2, C 1.

**Handel und Versorgung**
- Unterkunft, Mahlzeiten, Heiler, Salben und Lampenöl wurden gekauft.
- Broker-Verkauf von drei Wolfspelzen für 70 cp.
- Zahlungskarten `#pay` funktionieren. Ein zweites `#pay` auf dieselbe Karte wird korrekt mit „NOT PAID — no open payment card“ abgewiesen, es gibt keine Doppelbuchung.

**Engine-Autorität**
- Erzählte Zahlungen, Registrierungen und Käufe ohne gebuchte Tat erscheinen als `overreach.noted` (A 4, B 4, C 6) und werden nicht gebucht.
- Erzähltes „Zuschnappen“ ohne Angriff wird als `attack_commitment` abgewiesen.
- Neu erzählte Bedrohungen ohne Grundlage werden abgewiesen (`pulse_threat_refused`: A 5, B 6, C 18).

**Welt und PULSE**
- PULSE zieht auf Reisen, in Szenen, in Pausen und im Dungeon (B: 36 Dungeon-Ziehungen).
- Ruhe und Schlaf bewegen die Uhr über mehrere Tage.

**Lernen**
- C3 erhielt durch den Durchbruchsmechanismus eine neue Technik (ein Forge-Aufruf, angenommen).
- Fertigkeitspunkte steigen durch Kampfgebrauch.

**Technik**
- 0 leere Narratorantworten, 0 endgültig gescheiterte Extraktionen, 0 Faltfehler der Endstände.
- Jeder Zug wurde auf dem Datenträger bestätigt.

## 5. Wesentliche tatsächlich beobachtete Fehler

### 5.1 Narrator greift der gebuchten Mechanik vor

Die Engine bucht korrekt, die Erzählung behauptet trotzdem mehr. Das verwirrt den Spieler und kostet Folgeeingaben.

- **A1 Z4:** Die Engine hält die Registrierung korrekt als offene Gebührenentscheidung (`REGISTERS — pending`). Der Narrator erzählt Unterschrift und Zahlung; zwei `overreach.noted`. In Z6 sagt die Clerk, es gebe keinen Eintrag. In Z7 „findet“ sie ihn erzählerisch und bucht erst dann die 20 cp.
- **B1 Z49:** Der Spieler schwingt den Stab. Die Erzählung macht daraus einen Zauber und vertauscht, welcher Käfer von wem fällt.
- **C2 Z111:** Ein Armbrustschuss wird erzählt, obwohl kein Befehl gebucht ist (siehe 5.4).

### 5.2 Handel mit Bündeln und Waren außerhalb des Ausrüstungskatalogs

C1 Z17–26, Krämer Dorn, Seil und Enterhaken:
- Das Angebot des Hakens wurde als reguläre Ausrüstung abgewiesen („regular equipment requires a supported base and quality“). Der Bündelpreis existierte nur in der Erzählung.
- Es folgten zwei `CLARIFY`-Schleifen, ein `planner_failed` („the price words "110" carry no single amount“) und ein erzählter Abschluss mit `overreach.noted`.
- Erst ein Einzelpreis brachte eine echte Buchung. Tatsächlich gebucht wurde der Haken für 40 cp. Der Spieler hielt den Kauf für gescheitert („the bundle won't book on my end“), und das Seil blieb liegen.
- Insgesamt neun Eingaben.

Weitere Zahlungsreibungen:
- C2 Z116–122: fünf Eingaben bis zur bezahlten Übernachtung bei Whitlow, über `pending/no_price` → `conditional` → `payment_unconfirmed` → `#pay`.
- B1 Z13: `planner_failed` bei „two silver“ (`money_not_found`).

Gebucht wurde jeweils korrekt und genau einmal. Der Weg dorthin war für einen normalen Nutzer aber unklar.

### 5.3 Personenidentität

B, Osric:
- Z25 Nachtwächter am Osttor (`npc.watchman_verge`).
- Z36 vom Narrator zum „Ehemann der Müllerin“ an der Fenmill gemacht. Die Engine verschob dieselbe Entität dorthin.
- In B2/B3 erscheint er als „Warden Osric“ im Stadthaus der Wardens.

Parallel entstanden drei getrennte Warden-Entitäten (`grotto_warden`, `warden`, `academy_warden`) und drei Müller-Entitäten, teils offenbar dieselbe Person. Die automatische Auswertung von B3 meldet zwei Persönlichkeitsanker, die mit Osrics Worten als Beleg bei einer anderen Person gespeichert wurden (`anchor_without_earlier_encounter`).

Die .282-Regel zu Namensvettern betrifft den umgekehrten Fall, zwei Personen mit demselben Namen. Hier tritt eine Person mit einem Namen in mehreren Rollen auf.

### 5.4 Erfundene Ausrüstung

Der Rogue besitzt nur einen Dolch. In C2 Z109–112 „schießt“ er trotzdem mit einer Armbrust, in C3 mit Bogen und Schleuder.
- Die Engine lehnte die ersten Angriffe ab. Der Grund war das Ziel: Der erzählte Wolf war nicht im aktiven Szenenbestand. Die fehlende Waffe war nicht der Ablehnungsgrund.
- In Z111 nahm der Narrator die Armbrust in die Erzählung auf, ohne dass ein Befehl gebucht wurde.

Ursache ist der LLM-Spieler. Die fehlende Rückmeldung „du hast keine Armbrust“ fällt aber auch einem menschlichen Nutzer nicht auf.

### 5.5 Bedrohung ohne Tat

A3, rund 60 Eingaben: Die zweite Schlange existiert mechanisch (`mon…serpent_b`). Jedes erzählte „Zuschnappen“ wird korrekt als nicht vollzogener Angriff abgewiesen (`attack_commitment`), weitere erzählte Schlangen als `creature.new`. Der vorsichtige Spieler greift nie selbst an. Das Ergebnis ist ein Patt ohne Kampf, ohne Fortschritt und ohne Auflösung. Regeltreu, aber spielerisch zäh.

### 5.6 Deutsche Engine-Texte in der englischen Partie

- C3 Z49: Die Systemantwort lautet „Ein echter Hinterhalt eröffnet mit einem einzelnen Angriff.“
- A2 Z52: Der Spieler übernimmt „Annehmen“ aus der Oberfläche in seine Eingabe.

### 5.7 Zahl der Statpunkte und Planner-Ausfälle

- B ließ 5 Statpunkte dauerhaft unverteilt.
- Vier Eingaben endeten nach einem Repair mit `planner_failed` („NOT EXECUTED … No action, time or combat round was booked“), jeweils B 2 und C 2. Der Host setzte sicher fort, und der Spieler formulierte neu.

### 5.8 Nicht beobachtet

In 594 Eingaben wurde **keine** Waffe und **keine** Rüstung gekauft. Endstände: A 159 cp, B 115 cp, C 210 cp; alle trugen weiter Starterausrüstung r2. Es gab kein Lernen aus einem Handbuch oder bei einem Lehrer und keine E-Ausrüstung. Zur Ausrüstungs- und Quellenbindung von .282 sagt die Serie deshalb nichts aus.

## 6. Allgemeine Ursachen und mögliche Beobachtungspunkte

1. **Erzählung und Buchung.** Die Schutzregeln der Engine greifen zuverlässig (`overreach`, `attack_commitment`, `pulse_threat_refused`, abgewiesene Ankünfte). Der Narrator erzählt aber weiterhin abgewiesene Taten als geschehen. Beobachtungspunkt: Wie sichtbar ist für den Nutzer im nächsten Zug, was tatsächlich gebucht wurde? Das betrifft Registrierung, Kauf, Schuss und Kill-Zuordnung.
2. **Waren ohne Katalogbasis.** Seil, Haken, Bündelpreise und Zahlwörter ohne Währung („110“) führen in Klärungsschleifen. Beobachtungspunkt: Bündel und Einzelwaren beim Krämer sowie Preisangaben ohne Münzwort.
3. **Rollenwechsel einer benannten Person.** Der Narrator vergibt einen bekannten Namen an eine neue Rolle, und der Extractor bindet ihn an die bestehende Entität. Gleichzeitig entstehen für dieselbe Rolle neue unbenannte Entitäten. Beobachtungspunkt: Wardens, Müller und Wachen über mehrere Besuche.
4. **Spielerprofil und Abdeckung.** Die NPC-orientierten Profile sprechen viel, kaufen kaum und kämpfen vorsichtig. Das erklärt teilweise die fehlenden Ausrüstungskäufe und das Patt in A3. Der LLM-Spieler erfindet gelegentlich Ausrüstung, und 118 von 594 Erstantworten (19,9 %) waren kein gültiges JSON. Diese Spielerreibungen sind vom Produkt zu trennen.
5. **Lokalisierung.** Einzelne deutsche Systemtexte stehen in englischen Kampagnen (5.6).
6. **Abdeckungslücken der .282-Beobachtungspunkte.**
   - Goblin Chief/Kiting gegen Fernkämpfer: nicht begegnet.
   - `distinct_from` als Liste: 0×; einmal als String.
   - „PRICE STANDS“: 0×.
   - Gildenbearbeiter E2-A: 0/0.
   - PULSE-Unterbrechung einer Rast und Dungeon-Wanderer: 0.

## 7. Level, Aufgaben, Kämpfe, Ausrüstung und Lernen

| | A · Warrior | B · Mage | C · Rogue |
|---|---|---|---|
| Endlevel (XP) | 5 (153) | 4 (108), 5 Statpunkte frei | 6 (468) |
| Attribute | STR 10, VIT 17, WIL 9, INT 6 | INT 11, WIL 11 | VIT 14, WIL 14, AGI 8, PER 8, INT 8 |
| Aufträge abgeschlossen | Schilfviper, Fellridge-Rudel; aktiv: Schilfvipern (2) | Streunender Hund, Wehrprüfung Fenmill; aktiv: Glimmerdeep L1 | Mühlbach-Wolf, Riesenaal, Thin the Downs Wolves, Cull the Downs Wolf Pack; aktiv: Dewpond-Schafpfad |
| Gildenauszahlungen | 115 cp | 85 cp | 310 cp (davon 35 an Corren) |
| Kämpfe (gewonnen) | 7 | 4 (davon 2 im Dungeon) | 7 |
| Verkäufe | 3 Wolfspelze + Zähne, 70 cp | – | Aalzahn, 3 cp |
| Käufe | Unterkunft, Essen, Mana-Salbe 50 cp | – | Enterhaken 40 cp, Heiler, Salbe, Lampenöl, Unterkunft |
| Ausrüstung | Starter-Langschwert r2, Starter-Schwerrüstung | Starter-Arkanstab r2, Starter-Roben | Starter-Dolch r2, Starter-Lederrüstung |
| Fertigkeiten (PP) | Heavy Slash 36, Quick Slash 36, Basic 22 | Arcane Bolt 18, Flame Lance 18, Basic 18 | Piercing Thrust 40, Basic 40, Razor Cut 18, **neu: Rushing Keen Strike** (Durchbruch) |
| Party am Ende | Wynn | Dervin | Corren, Rook |
| Endmünzen | 159 cp | 115 cp | 210 cp |

## 8. Modellaufrufe, Tokens, Reasoning und Kosten je Rolle

Alle Werte stammen aus den Usage-Angaben der Providerantworten im Journal. Reasoning ist in den Output-Tokens enthalten; die Cache-Spalte zeigt gelesene Cache-Token. „Party“ bezeichnet die eigenständige Beitrittsentscheidung eines NPCs, „Forge“ die Benennung einer neuen Technik, „Probe“ die Verbindungsprobe des Runners vor jedem Abschnitt. Planner und Interpreter sind zusammengefasst, Repairs getrennt ausgewiesen.

| Rolle | Aufrufe | Input-Tokens | davon Cache | Output-Tokens | davon Reasoning | max. Prompt | Median-Latenz | p90 | Kosten USD |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Extractor | 537 | 8.832.925 | 7.078.656 | 410.249 | 216.138 | 18.539 | 3,7 s | 8,0 s | 0,439390 |
| Narrator | 536 | 7.426.683 | 3.324.672 | 305.144 | 68.321 | 16.201 | 3,8 s | 6,2 s | 0,364743 |
| Planner | 566 | 8.227.917 | 7.087.872 | 96.646 | 63.259 | 16.554 | 1,1 s | 2,6 s | 0,356268 |
| Spieler | 716 | 3.149.960 | 1.553.152 | 84.729 | 17.654 | 5.699 | 1,1 s | 2,1 s | 0,146533 |
| Planner-Repair | 50 | 740.474 | 723.712 | 7.439 | 3.067 | 15.654 | 0,9 s | 1,7 s | 0,031745 |
| Extractor-Repair | 22 | 376.157 | 360.704 | 13.686 | 4.230 | 18.459 | 2,5 s | 4,3 s | 0,017956 |
| Board | 7 | 25.304 | 0 | 13.094 | 2.511 | 3.807 | 6,3 s | 11,8 s | 0,003472 |
| Board-Repair | 3 | 15.720 | 10.240 | 4.769 | 117 | 5.502 | 6,8 s | 6,8 s | 0,001527 |
| Party (NPC-Entscheidung) | 5 | 1.493 | 0 | 265 | 103 | 321 | 0,4 s | 0,5 s | 0,000111 |
| Forge | 1 | 390 | 0 | 63 | 0 | 390 | 0,7 s | 0,7 s | 0,000028 |
| Probe | 10 | 190 | 0 | 47 | 17 | 19 | 0,6 s | 0,8 s | 0,000017 |
| **Summe** | **2.453** | **28.797.213** | **20.139.008** | **936.131** | **375.417** | | | | **1,361790** |

**Kontextgröße.** Median der tatsächlichen Prompt-Tokens je Aufruf:

| Rolle | Median | Maximum |
|---|---:|---:|
| Narrator | 14.029 | 16.201 |
| Planner | 14.770 | 16.554 |
| Extractor | 16.550 | 18.539 |
| Spieler | 4.469 | 5.699 |

Die Größen bleiben über 210 Eingaben stabil und wachsen nicht mit der Kampagnenlänge. Das flexible Budget von 2.400 und die History-Begrenzung halten. Reasoning macht 40 % der Output-Tokens aus, beim Extractor 53 %. Kein Aufruf hat Reasoning bis zur Grenze erschöpft. Ein Extractor-Aufruf in B2 endete mit `finish_reason: length` ohne Inhalt und wurde repariert.

Kosten je Kampagne und Rolle stehen im [Serienarchiv](../testrun_10b/openrouter-20261202-282-naturserie/README.md). Im Mittel kostete eine Spielereingabe 0,00229 USD einschließlich Spieleraufruf.

## 9. Wartezeiten und Reparaturen

Gemessen wurde die Spielzeit je Zug: vom Senden bis zur gebuchten HUD-Anzeige nach der Extraktion, ohne Spielerentscheidung und Lesepause.

| Abschnitt | Median | p90 | Max | Repairs (Planner/Extractor/Board) | planner_failed | ungültiges Spieler-JSON |
|---|---:|---:|---:|---|---:|---:|
| A1 | 11,6 s | 22,7 s | 32,4 s | 3 / 2 / 1 | 0 | 8/35 |
| A2 | 12,3 s | 18,0 s | 24,6 s | 12 / 4 / 0 | 0 | 9/70 |
| A3 | 15,5 s | 20,2 s | 41,7 s | 1 / 0 / 0 | 0 | 18/70 |
| B1 | 13,6 s | 22,1 s | 33,5 s | 4 / 3 / 1 | 1 | 20/70 |
| B2 | 16,6 s | 28,6 s | 38,3 s | 3 / 2 / 0 | 0 | 10/70 |
| B3 | 18,1 s | 26,0 s | 63,0 s | 3 / 2 / 0 | 1 | 17/70 |
| C1 | 11,4 s | 17,9 s | 28,5 s | 12 / 4 / 0 | 1 | 13/70 |
| C2 | 16,2 s | 24,8 s | 45,3 s | 9 / 2 / 0 | 0 | 9/70 |
| C3 | 17,4 s | 27,7 s | 65,7 s | 7 / 0 / 0 | 1 | 14/70 |

- **Repairs:** 75 Repair-Aufrufe (50 Planner, 22 Extractor, 3 Board) bei 1.646 Engine-Hauptaufrufen, also 4,6 %. Vier Planner-Fälle blieben nach dem Repair unausführbar; der Host setzte sicher fort.
- **Ausfälle:** keine leere Narratorantwort, keine endgültig gescheiterte Extraktion.
- **Spielerentscheidung:** Median 1,2–1,7 s, plus 5 s Lesepause.
- **Wartezeit im Verlauf:** Die Spielzeit je Zug steigt in den Fortsetzungsabschnitten um 3–6 s im Median. Ursache sind mehr gleichzeitig anwesende Personen und längere Extractor-Ausgaben, nicht größere Prompts.

## 10. Gesamtverbrauch gegenüber 2,00 USD

| | USD |
|---|---:|
| Hartes Limit | 2,000000 |
| Operative Grenze (einschließlich Reservierung) | 1,950000 |
| **Tatsächlich, Journal** | **1,361789736** |
| Gegenprobe OpenRouter-Konto, Tageswert nach Serienende | 1,361789736 |
| Abweichung | 0 |
| Nicht genutzt | 0,638210 |

- Alle 2.453 physischen Requests sind abgerechnet: 2.452 mit Kosten aus der Providerantwort, einer über den Kontoabgleich (Abschnitt 2).
- Höchste Einzelreservierung: 0,048 USD.
- Kein Request wurde durch das Budget abgewiesen. Gestoppt wurde nach dem geplanten dritten Abschnitt jeder Kampagne, nicht durch das Budget.

## 11. Aussagekraft und Grenzen

**Aussagekraft.**
- Echte Modellantworten in allen Rollen, im echten SillyTavern-Host mit dem unveränderten Build und den Standardeinstellungen.
- Drei Klassen über 174–210 Eingaben mit freier Wahl von Aufträgen, Wegen und Partys.
- Lückenlose Kosten- und Rohdatenspur.

Die positiven Befunde sind tatsächliche Spielabläufe und keine Offline-Proben: Gildenablauf, NPC-Partys mit geteilter Erfahrung und Belohnung, Wiederbegegnungen, Engine-Autorität und Sprint.

**Grenzen.**
1. Je Klasse gab es nur eine Kampagne mit einem Seed und einem Spielerprofil. Unterschiede zwischen den Klassen sind nicht von Profil und Zufall zu trennen.
2. Der Spieler ist ein LLM (GLM-5.3-Flash) mit eigenen Fehlern: erfundene Ausrüstung, ungültiges JSON, Passivität in Wachschleifen. Er ist kein menschlicher Nutzer.
3. Die NPC/PULSE-Profile kaufen kaum ein. Ausrüstungswerte, Händlerpreise für Waffen und Rüstung, E-Ausrüstung und Lernen aus Quellen sind daher **nicht** abgedeckt, Kiting gegen Fernkämpfer und taktische Goblins ebenfalls nicht.
4. Die Fortsetzungen nutzen eine lokale Runner-Anpassung (`--resume-chat`). Der Spielstand selbst ist unverändert, der LLM-Spieler beginnt aber ohne seine Kurznotizen.
5. Begrüßung und Karte stammen vom Runner, nicht von der persönlichen ST-Karte. Persönliche ST-Einstellungen wurden weder gelesen noch geändert.
6. Headless-Browser ohne Streaming: Gemessen wurden Spielzeit je Zug und Requestdauer, nicht die Zeit bis zur ersten sichtbaren Prosa.
7. Die Bewertung von Erzählqualität und Plausibilität ist meine Lesart der Archive. Die unabhängige GPT-Auswertung steht aus.

**Keine Freigabe.** Diese Serie ist eine Beobachtung, keine Abnahme. Über weitere Schritte entscheiden die unabhängige GPT-Auswertung und der Nutzer.

## 12. Gemeinsamer Abgleich mit den unabhängigen GPT-Reviews A–C

**02.12.2026 · GPT · Dokumentationsbasis `76cdca7414381e02d52d98c11b2417d4bb71db19`, Produktbasis `920d1d7b8e4e5bcf0927bbdf91431c52473b4310`.** Dieser Ergänzungsteil vergleicht den oben unverändert erhaltenen Claude-Bericht mit allen 24 Befundgruppen der drei GPT-Einzelreviews. Die Bewertungen und Prioritäten unten sind Reviewerempfehlungen. Der Nutzer hat den Abgleich beauftragt. Über Verhalten, Patchumfang und Spielfreigabe entscheidet er anschließend.

Quellen sind [Warrior A](../testrun_10b/openrouter-20261202-282-naturserie/GPT_REVIEW_A_WARRIOR.md), [Mage B](../testrun_10b/openrouter-20261202-282-naturserie/GPT_REVIEW_B_MAGE.md), [Rogue C](../testrun_10b/openrouter-20261202-282-naturserie/GPT_REVIEW_C_ROGUE.md) und die [Originalarchive](../testrun_10b/openrouter-20261202-282-naturserie/README.md). M bezeichnet den nullbasierten Nachrichtenindex ohne JSONL-Metadaten. Claudes Z bezeichnet den Spielerzug innerhalb der Kampagne. Bei Fortsetzungen zählen manche Runneranzeigen abschnittslokal.

### 12.1 Gesamteinschätzung und eigene Prüfungen

Zustimmung zu den belegten positiven Abläufen in §4 und zu den Abdeckungsgrenzen in §11. Drei Kampagnen zeigen funktionierende Gildenabrechnung, Kämpfe, Fortschritt, autonome Begleiter und Fortsetzung im selben Build. Aufsuchen ist in B einschließlich Abgabe und in C bis READY nachgewiesen. C zeigt einen angenommenen Skilldurchbruch. Ausrüstungskäufe, Quellenlernen, Bergung, Teilstufen, obere F-Dungeons und die weiteren benannten Lücken bleiben offen.

Die Gesamturteile „gut spielbar“ und „Engine hielt ihre Autorität durchgehend“ sind enger zu lesen. Die gezeigten Grenzen und Sperren schützen viele mechanische Folgen. Gleichzeitig erzeugt das Zusammenspiel aus falscher Prosa, verlorener Zweckzuordnung und erneut bestätigter Zahlung einen realen wirtschaftlichen Nachteil in C. B und C zeigen wiederkehrende Orts-/Aktionskonflikte. A3 verliert über einen langen Zeitraum Kampf- und Questfortschritt. Das begründet gezielte weitere Arbeit an diesen Pfaden.

**Eigene Evidenz aus der Übernahme und diesem Abgleich**

- Alle neun Vollarchive und sämtliche darin gelisteten Dateien per SHA-256 geprüft. Alle inneren Prüfsummen stimmen. Die Nachrichten-/Eventpräfixe der Fortsetzungen und separaten Eventexports stimmen überein. 34 + 70 + 70, 70 + 70 + 70 und 70 + 70 + 70 neue Spielereingaben ergeben 594.
- Alle drei Endchats mit `foldChat` aus dem gepinnten Produkt .282 selbst ausgeführt. Ergebnis jeweils 0 Foldfehler und 0 Foldabbrüche. A endet Turn 158 am Schilfschneiderlager mit 159 cp, B Turn 200 am Tailrace mit 115 cp, C Turn 184 in der Glassmere-Gildenhalle mit 210 cp. Das belegt den vorhandenen Eventzustand. Die Prüfung umfasst keine erneute Modellinterpretation der Prosa.
- Physisches Journal selbst aggregiert, einschließlich `settle` für den abgebrochenen Request. 2.453 Requests und 1,361789736 USD stimmen. Kontostandabgleich bei OpenRouter ist Claudes dokumentierter Nachweis. Eigener Kontozugriff erfolgte nicht.
- Für diesen Abgleich nochmals die Originalstellen C M231–246 und M269–273 sowie A M244–246 gelesen. Kauf-/Zahlungszuordnung und Anspruchsabrechnung am .282-Code nachgelesen. Die ursprünglichen Einzelreviews enthalten darüber hinaus eigene statische Codeprüfungen und gezielte Originalbelege.
- Keine neue Node-Gesamtsuite oder ST-/Browserabnahme ausgeführt. Das Verhalten bei neuen Modellantworten und die endgültige technische Ursache jedes Prüfkandidaten sind damit noch offen.

**Dokumentationsbefund** Die äußere Prüfsumme der Serien-README gehört noch zur Erstfassung `99d9e893`, vor den Review-Links. Alle anderen darin erfassten Dateien stimmen. Die beim Verlinken dieses Abgleichs erneuerte README-Prüfsumme ändert keine Runoriginale oder inneren Manifeste.

### 12.2 Vollständiger Abgleich aller 24 GPT-Befundgruppen

Die Kurzkennungen A01 bis C08 stehen hier ausschließlich für `GPT-OR282-` im jeweiligen Einzelreview.

| GPT | Bezug im Claude-Bericht | Gemeinsame Bewertung und Ergänzung |
|---|---|---|
| A01 | §5.1 Registrierung | Zustimmung zur Vorgriffsnarration. Zusätzlich die bereits erklärte Zahlung im kanonischen Gebührenpfad prüfen. Registrierung und 20 cp wurden am Ende genau einmal gebucht. B01 bestätigt die Reibung, C M9 ist der positive Vergleich. |
| A02 | §5.3 Personenidentität | Ergänzung aus A mit drei Clerk-IDs. Erste zwei unmittelbar aufeinanderfolgende Gildenszenen sind verdächtig. Unterschiedliche Mitarbeiter bleiben möglich. |
| A03 | §3 A und §4 Party | Owains Gegenangebot belegt Autonomie. Seine spätere erzählte Annahme wird nach Reisehalt wegen Präsenz verworfen. Nur Wynn ist gebuchtes Mitglied. Annahmezeitpunkt, Angebot und Reisechronologie gezielt prüfen. |
| A04 | §4 Welt/PULSE | Zustimmung zum echten Reisehalt. Abgelehnte Ankünfte und schließlich fortgesetzte Reise allein begründen keinen weiteren Pflichtfix. |
| A05 | §3 A und §5.5 | Wesentliche Präzisierung. Nach dem ersten großen Schlangensieg folgen 69 Eingaben ohne Kampf, Aufstieg, Auszahlung oder Ortsbuchung. Der Spieler versucht M245 einen bedingten Gegenangriff. 61 gehaltene PULSE-Fenster und persistente Bedrohung tragen den Stillstand. |
| A06 | §3 A und §7 | Zusätzliche Beobachtung zur Populationszuordnung zweier großer Schlangen und zur Differenz zwischen Beschreibung und Profil. Aktiver Jagdvertrag bleibt offen. Gleichartige Namen begründen keinen Killcredit. |
| A07 | §4 Erinnerung | Erinnerungen funktionieren in Teilen. Neue Vertragsbedingungen gehen in späteren Threadmeldungen teils verloren. Die automatische Warnung zur Denner-Absprache M38 prüft die Anwesenheit nach der Reise und ist ein Fehlalarm. |
| A08 | §1 Fortsetzungen und §9 Messung | Ergänzung zum Testwerkzeug. Abschnittslokaler Index greift auf kumulative Evaluation zu. Einige Orts-/Ressourcenanzeigen fortgesetzter Berichte sind dadurch falsch zugeordnet. |
| B01 | §5.1 und §5.2 | Zustimmung und gemeinsame Untersuchung mit A01. `money_not_found`, danach pending trotz erklärter Registrierung und Zahlung. Genau eine spätere Gebührenbuchung. |
| B02 | §5.1 Kampf | Zustimmung zur Abweichung der Prosa. Dervin tötet mit seiner Dolchsignatur, die Antwort beschreibt eine Armbrust. Seine hohe E-Stärke ist in der Rangwelt zulässig. Keine daraus folgende Balanceentscheidung. |
| B03 | §3 B und §6.1 | Wesentliche Ergänzung. Wiederholte konkrete Aufbrüche/Annäherungen führen zu NOTHING TO BOOK bzw. widersprüchlichem Szenenrahmen. 14 Eingaben M385–412 bleiben am gleichen mechanischen Ort. Lokaler Standpunkt und wirklicher Ortswechsel müssen anhand der Originale unterschieden werden. |
| B04 | §5.3 | Zustimmung zur Identitätsfrage, eingeschränkte Sicherheit der Dublettenbehauptung. Automatische Ankerwarnungen müssen gegen die in .282 erlaubte bedeutsame gemeinsame Erfahrung im selben Aufenthalt geprüft werden. |
| B05 | §4 Gilde und §7 | Zustimmung. Fenmill-Aufsuchauftrag vollständig abgerechnet. Grotto-Vertrag bleibt offen. Ein behauptetes READY oder friedliches Gespräch belegt keine Räumung. |
| B06 | §3 B und §5.7 | Zusätzlicher konkreter Klassifikationsfall. Zustimmung zu Dervins gewöhnlichem Reisevorschlag wird als ungültiges `offer.accept` ausgegeben. Neu formulierte Reise gelingt. Ursache von A03 getrennt nachstellen. |
| B07 | §3 B und §6.4 | Zustimmung zum erheblichen Ermittlungs-/Gesprächsanteil. Zahlreiche tatsächliche Ortswechsel unterscheiden den Verlauf von A05. Erhaltene Weltfolgen und Bedrohungsrahmen beobachten. |
| B08 | §1 und §9 | Bestätigung des Werkzeugfehlers A08. Der tatsächliche B-Endort ist der Tailrace, unabhängig von fehlerhaften Abschnittszeilen. |
| C01 | §5.2 Übernachtung und §4 Versorgung | Materielle Ergänzung. M239 freie Zahlung 4 cp ohne `service.granted`, M245 weitere 2 cp für Unterkunft. Das Paket sollte laut Prosa insgesamt 4 cp kosten. Leistungszuordnung ging verloren. |
| C02 | §5.2 Dorn | Zustimmung zur Preis-/Auswahlreibung. Entscheidende Einschränkung ist die Börse von 60 cp. Die diskutierten 80/110/120 cp waren unbezahlbar. Zusätzlich klären, ob der gewünschte gemeinsame Kauf ungewollt in unabhängige Befehle zerfällt. |
| C03 | §3 C und §4 Party/Handel | Im Claude-Bericht fehlt der wirtschaftliche Nachteil. M270 zahlt den regulären 35-cp-Anspruch korrekt aus. M273 zieht eine neue freie Zahlung für denselben Zweck weitere 35 cp vom PC ab. |
| C04 | §5.4 | Zustimmung zur erfundenen Waffe. Ergänzung zur fehlenden Besitz-/Aktionsbindung und falschen Rückmeldung. In M331 wird Schleuderschuss auf Basic Attack abgebildet, M343 bleibt rein erzählt. Mechanische Fernkampfwaffe und Phantomtreffer sind nicht belegt. |
| C05 | §6.1 und §3 C | Zusätzlicher wiederkehrender Szenenkonflikt, passend zu B03. Erzählte Weide/Wölfe bei mechanischem Gildenrahmen und leere Annäherungsaktion M387. Andere Ablehnungen schützen korrekt Reichweite und Aktionsgrenzen. |
| C06 | §4 Erinnerung und §5.3 | Teilweise Zustimmung, konkrete Identität und Threadquelle je Zeitpunkt prüfen. Fehlende `thread.text`-Felder und Sprecherzuordnung sind untersuchbar. Ablehnungszahlen allein begründen keine Fehlerzahl. |
| C07 | §3 C und §7 | Präzisierung des offenen Runendes. Aufsuchanker M410 erreicht und READY. Letzte Rückkehr enthält GO, eine formale Abgabe ist nicht eindeutig belegt. Acht abgeschlossene Aufträge insgesamt bleiben richtig. |
| C08 | §5.6, §6.4, §9 | Zustimmung zur Lokalisierungsreibung und zu Modellspielergrenzen. Werkzeugbeobachtung aus A08/B08 gilt als bekannter Pfad. C-Einzelreview hatte ihn nicht selbst erneut am Quelltext reproduziert. |

### 12.3 Materielle Abweichungen und Korrekturen der Lesart

**Erfüllter Partyanspruch, C03**

Claudes Bericht belegt korrekt je 35 cp aus dem Wolfsvertrag. Der weitere Verlauf verändert die wirtschaftliche Bewertung. Die Antwort M270 fordert die Teilung erzählerisch noch ein, während die Events bereits `party.claim amount=35, paid=35` und die NPC-Gutschrift enthalten. M271 erklärt der Spieler ausdrücklich denselben gleichen Vertragsanteil. M273 bestätigt er eine neue freie Zahlung. PC-Börse 109 → 74 cp, zusätzliche Transaktion 35 cp an Corren. Es gibt keinen zweiten Anspruch und keine zweite NPC-Börsengutschrift. Belegt ist der zusätzliche PC-Abfluss für denselben bereits erfüllten Zweck. Die Bestätigung der Karte ist vorhanden. Eine automatische doppelte Gildenabrechnung liegt deshalb als Ursache fern. Die Empfehlung ist, zuerst die Rückmeldung der nachträglichen Abrechnung beim kombinierten GO/Turn-in und die folgende Zweckzuordnung zu prüfen. Zusätzliche ausdrücklich freiwillige Geschenke müssen möglich bleiben.

**Unterkunftspaket, C01**

Die Aussage in §5.2, es sei jeweils korrekt und genau einmal gebucht worden, reicht für diesen Ablauf nicht. M232 erzeugt das 2-cp-Unterkunftsangebot. Whitlow nennt bereits dort und erneut M234/M236 den Gesamtpreis 4 cp für Loft und Essen für beide. Der explizite Paketkauf M235 wird nicht abgewickelt. M237 verliert die Zweckbindung, M239 bucht 4 cp als freie Zahlung, M245 kauft der Planner das alte 2-cp-Unterkunftsangebot. Es fließen 6 cp. Der Schutz gegen ein zweites Bezahlen derselben Karte in M241 funktioniert. Das erforderliche Korrekturziel betrifft den autorisierten Kauf und seine Leistung. Die allgemeine freie Zahlung soll ihren eigenen Weg behalten.

Bei dieser Nachprüfung werden auch die Indizes im C-Einzelreview präzisiert. M231 und M233 sind Spielereingaben. Das mechanische Unterkunftsangebot steht in M232, die wiederholte Gesamtpreisrede in M234. Der Zahlungsbefund bleibt durch M239/M245 belegt.

**Dorn und Kaufkraft, C02**

Der konkrete Paketkauf war bei 60 cp in der Börse zu keinem der genannten Preise finanzierbar. Der Ablehnungsgrund „nicht genug Geld“ ist korrekt. Die Hypothese „Waren außerhalb des Katalogs“ erklärt damit nicht allein den fehlenden Gesamtkauf. Weiter zu prüfen sind die tatsächlich zurückgewiesene Preisoption, das Mengen-/Positionsmodell und die Autorisierung des gebuchten Haken-Teilkaufs. Das Original weist getrennte Preise/Befehle aus. Ein atomar gespeichertes Paket ist für M49 bisher nicht belegt. Eine neue allgemeine Handelsarchitektur lässt sich daraus nicht ableiten.

**Schlangenstillstand, A05**

§5.5 beschreibt wiederholtes abgelehntes Zuschnappen und einen Spieler, der nie angreift. Tatsächlich gibt es in A3 eine `attack_commitment`-Ablehnung. M245 enthält eine vom Planner erkannte bedingte Gegenattacke, die bei der tatsächlichen Entfernung nicht gebucht wird. M246 nimmt die vorausgegangene Lunge erzählerisch zurück. Die Schlange bleibt als Bedrohung erhalten. Lange Wach-/Wartefolgen, widersprüchliche Prosa und unterdrückte PULSE-Gelegenheiten verstärken sich. Die Ursachenprüfung soll die Übernahme eines tatsächlich belegten Abzugs und den Fortschritt ausdrücklich gewählter Wartezeit betrachten. Der konkrete Lösungsweg ist eine offene Fachentscheidung.

Auch die Formulierung im A-Einzelreview, der Spielerrecord M245 habe „keine Events“, ist zu eng. Er enthält unter anderem `turn.begun` und `outcome.recorded`. Gemeint und hier bestätigt ist das Fehlen einer gebuchten Attacke.

**Identität und automatische Warnungen, A02/A07/B04/C06**

Die wiederholte Erzeugung ähnlicher Clerk-/Warden-/Miller-IDs und Osrics verschiedene Rollen sind reale Prüfanlässe. Eine Dublette verlangt zusätzlich Merkmale, Ort, Zeit und die tatsächliche Referenz in der Prosa. Ein Warnname wie `anchor_without_earlier_encounter` berücksichtigt möglicherweise die neuere S10-Regel nicht. Die Denner-Warnung M38 ist als nachträgliche Präsenzprüfung widerlegt. Eine bestimmte Person kann mehrere Tätigkeiten haben, mehrere Mitarbeiter können denselben Beruf ausüben. Erst konkret nachgewiesene Persistenz-, Sprecher- oder Zuordnungsverluste gehören in einen Produktpatch.

### 12.4 Gemeinsame Ursachen und empfohlene Bearbeitungsfolge

| Reihenfolge | Umfang und Ausgangsfälle | Noch zu klärende Ursache und Ergebnis | Registerbezug |
|---|---|---|---|
| 1 | C03 Anspruch, C01 Unterkunft, A01/B01 Registrierung | Hohe Priorität wegen tatsächlichem Münzabfluss bzw. wiederkehrender Kernaktion. Zusammen den Übergang von Spielerabsicht über konkrete Entscheidung zu Buchung und Rückmeldung prüfen. Anspruch, Dienstleistung und kanonische Gebühr haben eigene Handler. Jede Ursache braucht ihren gezielten Originalfall. | PARTY-01, HANDEL-07, PLAN-01, ENT-305/315/365 |
| 2 | B03/C05 Orts- und Aktionsautorität | Hohe Priorität wegen wiederholter verworfener Weltfolgen und zusätzlicher Spielerzüge. Spielertext → Planner → IR → Bewegungsautorität → erzählter Ort → Extrakt gemeinsam nachstellen. Lokale Standpunkte sollen frei bleiben, echte Reisen ihre Identität und Hindernisse behalten. | WELT-09, PLAN-01, PLAN-03, PLAN-06 |
| 3 | A05 fortdauernde Bedrohung | Hohe Priorität für Spielgefühl. Zuerst klären, welche Abzugs-/Anwesenheitsmeldungen tatsächlich vorliegen. Danach die Fachfrage zum langen Warten und zur natürlichen Auflösung vorlegen. B07 enthält viele Ortswechsel und gehört nicht automatisch zu derselben Ursache. | WELT-12, WELT-15, KAMPF-12 |
| 4 | A03/B06 soziale Zustimmung mit Reise | Mittlere Priorität. Annahme vor einer Reise kann an Zeitfolge/Präsenz scheitern, gewöhnliche Zustimmung an falscher Plannerklasse. Mit Originalen getrennt reproduzieren und vorhandene Partyentscheidung erhalten. | PARTY-01, PLAN-01 |
| 5 | B02/C04 falsche Waffen-/Kampfprosa, C02 Handelsauswahl | Mittlere Priorität. Tatsächlicher Kampfbeleg und deklarierte Waffe müssen in der Rückmeldung erhalten bleiben. Beim Handel Paketwunsch, Preisbeleg und Zahlungsfähigkeit gemeinsam prüfen. | PLAN-05, HANDEL-04, HANDEL-05, HANDEL-07, ENT-354/360/361 |
| 6 | A02/A07/B04/C06 Kontinuität | Mittlere Priorität für belegte Verluste. Zunächst einzelne Identitäten, Sprecher und neue Vertragsbedingungen gegen Original und Schema klären. Umfang erst danach festlegen. | NPC-02, NPC-03, NPC-11, NPC-16 |
| separat | A08/B08/C08 und A07 Fehlalarm | Werkzeugkorrektur für absolute Zuordnung bei Fortsetzungen sowie Präsenz zur Ereigniszeit. Archivierte Berichte erhalten, spätere korrigierte Auswertungen als neue Ableitung kennzeichnen. README-Prüfsumme wird beim vorliegenden Dokumentationsabgleich aktualisiert. | PROZ-01, PROZ-02 |

Die Zuordnung nennt bestehende Registereinträge als Fachbezug. Sie ändert weder deren Entscheidungsstand noch den Umsetzungsstand. Die einzelnen OR282-Kennungen bleiben als Quellen erhalten. Neue Lösungsvarianten und die anschließenden Nutzerentscheidungen sind beim folgenden Fach-/Patchbeschluss nach 01 im Register fortzuschreiben.

A04, A06, B04/B05/B07 und C06/C07 bleiben entsprechend ihrer Einzelbewertung Beobachtung bzw. gezielte Klärung. Lokalisierung aus C08 ist Komfortarbeit. Unverteilt gebliebene Statpunkte sind eine Spielerentscheidung. Unterschiedliche Klassen-/Profilverläufe und Dervins E-Stärke begründen keine allgemeine Balanceänderung.

### 12.5 Kosten, Messungen und Aussagegrenzen nach dem Abgleich

| Kampagne | Neue Eingaben | Physische Requests | USD | Endmünzen |
|---|---:|---:|---:|---:|
| A | 174 | 716 | 0,386712260 | 159 |
| B | 210 | 881 | 0,501936546 | 115 |
| C | 210 | 855 | 0,473139580 | 210 |
| Verbindungsprobe vor A1 | 0 | 1 | 0,000001350 | – |
| Gesamt | 594 | 2.453 | 1,361789736 | – |

Die 716 Spielerrequests sind Teil der 2.453 physischen Requests. Die 594 sind tatsächlich gesendete Spielereingaben. Fortsetzungsexporte enthalten die vorherigen Abschnitte erneut. Ihre Inhalte dürfen nicht additiv als neue Kampagnen zählen. Ablehnungen und technische Reparaturen sind jeweils nach Wirkung zu bewerten.

Zustimmung zur begrenzten Promptgröße und zu den dokumentierten Zugzeitmedianen. Die Einzelreviews und der Claude-Bericht nennen geringfügig unterschiedliche p90-Werte. A weist ausdrücklich die Nearest-Rank-Methode aus. Vor einem Zahlenvergleich ist eine gemeinsame Quantilkonvention zu verwenden. Eine Produktregression ist daraus nicht belegt. Die längeren Fortsetzungszüge sind gemessen. Mehr anwesende Personen und längere Extraktorausgaben sind eine plausible Erklärung, eine isolierte kausale Hostmessung liegt nicht vor. Die Serie liefert keine Messung der Zeit bis zum ersten sichtbaren Streamingtext und keine belastbare Aussage für andere Provider, menschliche Spielweisen oder sehr lange Kampagnen.

**Empfohlener Folgeschritt** Ein gezielter Ursachen-/Restabgleich anhand der genannten Originalfälle sollte den konkreten Korrekturumfang und die offenen Fachentscheidungen vorlegen. Bereits belegte Probleme bei Geld, Ortsautorität und Spieltempo haben Vorrang. Der Auftrag für eine Produktimplementierung und die endgültige Spielfreigabe folgen aus einer anschließenden Nutzerentscheidung. IMM .283 hat weiterhin seinen eigenen offenen Restpatch-Gegenreview und die manuellen Medientests.

## 13. Neubewertung nach menschlicher Spielweise, HUD und tatsächlicher Fehlerursache

**02.12.2026 · GPT · Produkt .282 `920d1d7b8e4e5bcf0927bbdf91431c52473b4310`, Dokumentationsbasis main `de8892052aff78ff01818df935948845407cd993`.** Nutzerauftrag nach dem gemeinsamen Abgleich. KI-Runner-Effekte, natürliche menschliche Formulierungen, stärkere HUD-Nutzung, tatsächliche Codefehler und Wortlautempfindlichkeit sind ausdrücklich zu berücksichtigen. Diese Bewertung ersetzt die Bearbeitungsreihenfolge aus §12.4. Die Originalberichte bleiben erhalten. Die Empfehlungen sind kein Produktauftrag und keine neue Kanonentscheidung.

### 13.1 Ergebnis und eigene Prüfgrenze

Ich empfehle **vier Pflichtpunkte in zwei fachlichen Teilen**. Wirtschaft umfasst geänderten Leistungsumfang beim Unterkunftspaket, Rückmeldung bereits ausgezahlter Partyanteile und kanonische Registrierungszahlung. Bewegung umfasst die Grenze zwischen lokalem Standpunkt und tatsächlichem Aufbruch. Der Schlangenstillstand wird gegenüber §12.4 zur Beobachtung zurückgestuft. Identitäts-, Thread-, einzelne Modell- und Wortlautfehler begründen derzeit keine zusätzlichen Produktpakete.

Alle 24 Befundgruppen und Claudes Serienbericht erneut abgeglichen. Originaltexte, Planner/IR, Extraktorrohdaten, Outcomes, Systemrückmeldungen und Events an den wirtschaftlichen Kernstellen, A M173–176, M244–246 und M312/314, B M385–390 sowie C M203–224 und M281–290 nachgeprüft. Betroffene Zustandspräfixe mit dem ursprünglichen .282-Fold neu aufgebaut. Zugehörigen Code zu Geldbelegen, Gebühren, Angebotsidentität/Preisschutz, bedingter Abgabe, Reiseübernahme, Handels- und Reise-HUD gelesen.

[Eigenes Offline-Prüfwerkzeug](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/probes.mjs) · [Ergebnisse](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/results.json). Es verwendet den vollständigen Engineordner von `920d1d7b` und die letzten Originalchats A3/B3/C3, als `a.jsonl`, `b.jsonl`, `c.jsonl` in einem gemeinsamen lokalen Ordner. Aufruf mit `node probes.mjs /pfad/zum/avereth-engine /pfad/zu/diesen/chats`. Assertions prüfen die beschriebenen Unterschiede. Exitcode 0 belegt deren Reproduktion, keine Produktabnahme.

Kontrollfälle laufen über vorhandene Handler und teilweise die echten HUD-Auswahlfunktionen. Der Vergleich einer direkten Abgabe versetzt die Figur ausdrücklich auf einer Kopie des Originalzustands an die Theke. Die Registrierungskontrolle akzeptiert das inzwischen geöffnete kanonische Angebot über einen vorgegebenen Befehl. Die Reise-HUD-Probe wählt das bekannte Jagdgebiet. Sie beweist weder einen HUD-Knopf für den unbekannten Gorse-Unterort noch die spätere Ankunft. Diese Proben zeigen Zuständigkeit und Buchungsverhalten. Neue natürliche Modellantworten, reale Browserklicks und eine Häufigkeit für menschliche Spieler wurden nicht gemessen.

### 13.2 Empfohlene Pflichtkorrekturen

#### C01 – geänderter Leistungsumfang wird als bloße Preiserhöhung verworfen

**Einordnung** Konkreter Codefehler in der Angebotsidentität, verstärkt durch späteren Zweckverlust bei der Planner-Zahlung. Hohe menschliche Relevanz, weil Zimmer plus Essen zum Gesamtpreis eine gewöhnliche Bestellung ist.

Die erneute Originalprüfung präzisiert die bisherige Ursachenannahme. M232 erzeugt das Loftangebot für zwei Personen für insgesamt 2 cp. M235 bestellt Alaric ausdrücklich Loft, Eintopf und Brot für zwei für insgesamt 4 cp. M236 nennt der Verkäufer den Gesamtpreis und der Extractor meldet das erweiterte Dienstleistungsangebot mit 4 cp. Trotzdem erzeugt der Code `PRICE STANDS` mit dem alten 2-cp-Preis und anschließend `NOT BOUGHT`. Das neue Angebot wird verworfen, ohne dass ein `delta.rejected` entsteht. Deshalb wurde dieser Zusammenhang in der Ablehnungszählung nicht sichtbar.

`offerLines` in `src/v4/world.js` verwendet bei nicht als Gear profilierten Positionen `sameWant` in beiden Richtungen als `sameArticle`. Der gemeinsame Loftanteil genügt, damit das um Essen erweiterte Los unter den Preisschutz derselben Position fällt. S13 soll den Preis desselben Angebots erhalten. Hier wird jedoch ein anderer Leistungsumfang wie die alte Leistung behandelt. Die unveränderten Originaldaten reproduzieren das `PRICE STANDS` und das Ausbleiben von `service.granted`. M237 verliert der Planner anschließend den Zahlungszweck. Die frei bestätigten 4 cp in M239 kaufen kein Bett. M245 werden weitere 2 cp für die alte Unterkunft gebucht.

**HUD-Vergleich** Die Loftposition trägt `qty=2`. `selectableLine` im Handels-HUD erlaubt `lodging`/`meal` nur mit Menge 1. `tradeDraft` verweigert dieses konkrete Angebot mit „Dienste und Gebühren werden im Gespräch vereinbart“. Ein direkter vorgegebener `offer.accept`-Befehl kauft die Loftposition über denselben Handler für 2 cp. Stärkere HUD-Nutzung wäre hier kein vollständiger Ausweg. Zusätzliche HUD-Unterstützung für solche Dienste ist eine Komfortentscheidung. Der Pflichtpunkt ist die sachgerechte Identität und Abwicklung des gewählten Leistungsumfangs.

**Korrekturziel** Unveränderte Position, geänderte Menge und tatsächlich erweitertes Paket anhand vorhandener Angebots-/Leistungsdaten unterscheiden. Der Preis des alten Lofts bleibt geschützt. Das eigenständig vereinbarte Loft-plus-Essen-Paket kann zu seinem bestätigten Gesamtpreis gebucht werden. Die Zahlung muss die gekaufte Leistung erzeugen. Eine allgemeine Betragsduplikatsperre oder neue Synonymkette folgt daraus nicht. Registerbezug HANDEL-04/05/07, ENT-354/360/361/376.

#### C03 – kombinierte Reise und Abgabe liefern unvollständige Abrechnungsinformation

**Einordnung** Belegter wirtschaftlicher Nachteil, mit deterministischem Unterschied zwischen den Abgabepfaden. Hohe menschliche Relevanz, weil auch ein Mensch einer Aufforderung zum Teilen folgen kann.

M270 zahlt die Engine Corren bereits aus, Claim 35/35 und NPC-Börsengutschrift sind korrekt. Die Erzählung präsentiert die sieben Silber noch als zu teilenden Stapel. M271 erklärt der Spieler denselben Anteil, M273 bestätigt er eine neue freie Zahlung. Weitere 35 cp fließen vom PC ab. Die Spielerbestätigung und der Schutz gegen nochmaliges Bezahlen derselben Karte funktionieren. Der Fehler ist die fachlich irreführende Fortsetzung eines bereits erledigten Zahlungsvorgangs.

**Eigener Pfadvergleich** `quest.turn_in` bei unmittelbarer Anwesenheit an der Theke nennt „Paid now: Corren 35“, Alarics behaltene 35 cp, seine Börse und offene Ansprüche. Beim an GO gebundenen Turn-in nennt derselbe Handler vor der Antwort lediglich die Bruttobelohnung 70 cp. `world.js` führt die Verteilung erst nach der erzählten Ankunft aus. Für diese nachgelagerte Abrechnung ist die endgültige Zahlung vor der Erzählung noch unbestätigt. Der Erzähler muss aber die bestehende automatische Verteilung kennen, statt eine manuelle zweite Teilung vorzubereiten. Die nächste Interpretation muss außerdem den tatsächlich erledigten Anspruch verwenden können. Die Katalogzeile zu Partyzahlungen nennt derzeit nur offene Ansprüche. Eine jüngste Abrechnung ist im Narratorkontext bereits grundsätzlich vorgesehen (`RECENT GUILD SETTLEMENT`). Deshalb zuerst die vorhandene Rückmeldung über Rollen und Phasen vollständig weitergeben.

**HUD-Vergleich** Eine reine Abgabe nach bestätigter Ankunft verwendet den detaillierten direkten Handler. Der ursprüngliche Ablauf kombiniert Rückreise und Abgabe. Beide sind beabsichtigte normale Bedienwege. Auch eine Reise-HUD-Nutzung beseitigt die Pflicht zur korrekten späteren Abrechnungsinformation nicht.

**Korrekturziel** Brutto, tatsächlich gezahlte Anteile, PC-Netto und noch offene Ansprüche aus derselben bestehenden Abrechnung ableiten und zum richtigen Zeitpunkt sichtbar bzw. für die nächste Interpretation verfügbar machen. Eine ausdrücklich zusätzliche freiwillige Gabe muss weiterhin möglich bleiben. Die genaue Behandlung eines erneut behaupteten bereits erfüllten Zahlungszwecks braucht eine klare Zuordnung zum Anspruch. Ein pauschaler Vergleich gleicher Beträge oder eine Wortliste über „share“ wäre dafür ungeeignet. Registerbezug PARTY-01, HANDEL-07, ENT-305/315/365.

#### A01/B01 – gültiger Betrag und Handlungsbeleg werden widersprüchlich eingeordnet

**Einordnung** Reproduzierte deterministische Wortlaut-/Quellenempfindlichkeit. Einfache menschliche Eingaben sind betroffen. In das wirtschaftliche Korrekturpaket aufnehmen, mit begrenztem Umfang.

A M7 lautet „I sign the ledger and pay the two silver registration fee.“ Der Originalplan enthält Registrierung und Zahlung. Die Geldprüfung findet den Betrag richtig als 20 cp, stuft die Handlung jedoch als `unclear` ein. Die Engine fordert erneut Zustimmung. B M27 nennt die zwei Silber Registrierungsgebühr und übergibt den unterschriebenen Antrag. Der Originalplan findet 20 cp, die Geldprüfung stuft ihn als `other` ein. Hier trägt der Zahlungsbefehl als Quote nur die direkte Rede und als Empfängerquote „the clerk“. Die Bindung von Satzteil, Geldbeleg und Empfänger ist damit Teil der Ursache.

Die Originalbefehle erneut über `playerTurnV4` ausgeführt, jeweils 0 cp gebucht. Die Kontrolle über `offer.accept` des danach geöffneten kanonischen Angebots bucht korrekt einmal 20 cp. Gebührenhöhe und Grundhandler funktionieren. C M9 zeigt zusätzlich einen tatsächlich erfolgreichen natürlichen Registrierungsweg.

**Korrekturziel** Den bereits strukturiert erkannten kanonischen Zweck, den Geldbeleg und die aktuelle Spielerautorisierung konsistent prüfen. Zuerst bestimmen, welcher vorhandene Beleg zu welchem Handlungsteil gehört. Neue Verbvarianten oder eine Abnahme aller denkbaren Registrierungsformulierungen würden die eigentliche Grenze verdecken. Eine Frage nach der Registrierung, ein fremdes Zitat und eine abweichende Zahlung bleiben andere Fälle. Registerbezug HANDEL-07, PLAN-01/05, PROZ-04.

#### B03/C05 – lokaler Fokus und echter Aufbruch benötigen einen konsistenten Rollenvertrag

**Einordnung** Wiederholter Produktkonflikt zwischen Plannerklassifikation, Bewegungsautorität, Erzählanweisung und Extractor. Ein reiner Fehler der geometrischen GO-Ausführung ist bisher nicht belegt. Hohe menschliche Relevanz bei freiem Spiel.

C M207 fragt zunächst nach dem Weg. Dass diese Frage nicht schon die Reise bucht, ist plausibel. Der Narrator verlässt trotzdem die Stadt. Danach folgt M209 mit „Walk on … climb the shepherd's track with Corren toward the gorse bank“, M211 wiederholt den eigenen Aufbruch ausdrücklich. Beide Pläne liefern `go.to.scene`, die Engine autorisiert LOCAL APPROACH und fordert dabei die tatsächliche Ankunft am gegebenenfalls erreichten lokalen Ort. M210 meldet der Extractor einen neuen Außenort im bekannten Jagdgebiet. Die Übernahme verweigert `no_go`. C M224 steht die Engine weiterhin in der Gildenhalle, während die Prosa Wölfe auf der Weide zeigt. M285/286 wiederholt sich die Grenze mit dem Funnel. Diese Folgen sind mehr als ein einzelner ungewöhnlicher Satz.

Der Code besitzt einen begrenzten Übernahmepfad `reportedContinuation`. Er verlangt unter anderem eng passende Ziel-/Ankunftsbelege und lässt einen lokalen Ansatz nicht allgemein zur beliebigen Reise werden. Die Originalfälle zeigen jedoch, dass die von Planner/Engine zugesagte Ausführung und die später zulässige Ortsübernahme auseinanderfallen. B M385 und C M387 sind davon getrennte Fälle eines leeren Modellplans. Sie belegen für sich keinen fehlerhaften Enginehandler. B M389 liefert dagegen einen lokalen Ansatz, dessen Weltfolgen erneut verworfen werden.

**HUD-Vergleich** In C ist das bekannte Jagdgebiet „North Downs sheep pastures“ im echten Reiseauswahlmodell verfügbar. Die erzeugten `travelCommands` autorisieren über denselben Handler eine wirkliche Reise und nehmen Corren mit. Diese Kontrolle betrifft das Gebiet, nicht exakt den unbekannten Gorse-Unterort. Ein menschlicher HUD-Nutzer dürfte die Drift daher häufiger vermeiden oder am Ortslabel erkennen. Für eine unbekannte Stelle bzw. den Schachtkopf in B ist eine gleichwertige HUD-Auswahl nicht nachgewiesen. Freitext bleibt ein vorgesehener Haupteingang.

**Korrekturziel** Lokalen Standpunkt, bekanntes Reiseziel und neues Ziel im bekannten Raum schon in der Rollen-/Referenzzuordnung konsistent unterscheiden. Die Engineausgabe darf nur die Bewegungsfolgen zusagen, die der nachfolgende Übernahmepfad aufnehmen kann. Die Originalfälle prüfen diese gemeinsame Grenze. Ein Regex pro „climb“, „shaft“ oder „gorse“, ein genereller GO-Zwang und eine Lockerung von Gebühren-/Dungeon-/Hindernisprüfungen folgen daraus nicht. Vor Implementierung muss der konkrete Eingriff anhand dieser Fälle feststehen. Registerbezug WELT-09, PLAN-01/03/06/07.

### 13.3 Beobachten und getrennte Werkzeugkorrekturen

| Befundgruppen | Neue Gewichtung | Begründung und Bedingung für erneutes Aufgreifen |
|---|---|---|
| A05 Bedrohungsstillstand | Beobachten, vorerst kein eigener Produktpatch | KI-Wachschleife verstärkt den Effekt erheblich. Die 69 Eingaben sind keine gemessene menschliche Problemhäufigkeit. Ein menschlicher Spieler kann angreifen, bewusst gehen oder anders weiterhandeln. Das bedingte Gegenangreifen in M245 bleibt belegt. Ein konkret verlorener eindeutiger Abzug oder vergleichbarer menschlicher Spielblocker wäre Anlass zum nächsten Eingriff. |
| A03 Owain | Gezielte Beobachtung | Spieler bietet 20 cp statt der offenen 40 cp. Schon der Player-Outcome meldet „An offer is already pending“. Die nachfolgende Prosa akzeptiert dennoch 20 cp. Zusätzlich wird die Annahme erst nach Reisehalt als Präsenzproblem abgelehnt. Die ältere Bewertung hatte diese frühe Angebotsgrenze zu wenig gewichtet. Eine korrigierte Zeitfolge allein darf keine unbestätigte Änderung von 40 auf 20 cp buchen. |
| B06 gewöhnliche Reisezustimmung | Modell-/Plannerbeobachtung | Ein ungültiges `offer.accept` nach Repair, danach erfolgreiche umformulierte Reise. Für sich kein allgemeiner Codefix. Im Bewegungsauftrag nur als Gegenbeleg prüfen, falls derselbe Rollenvertrag betroffen ist. |
| A02/B04/C06 Identitäten | Beobachten und konkrete Verluste belegen | Mehrere Rollen und IDs sind noch keine vollständig nachgewiesenen Dubletten. Menschliche Namenswahl kann klarer sein, ein systematischer Identitätsverlust wäre trotzdem relevant. Kein neuer globaler Identitätsumbau aufgrund dieser Serie. |
| A07/C06 Threads und Schema | Beobachten | Neue Bedingungen teilweise nicht übernommen, wiederholt fehlendes `thread.text`. Reale Modell-/Extraktionsverluste, aber kein belegter fälliger Lohnausfall. Bei menschlich spürbarer Wiederholung die allgemeine Schnittstelle untersuchen. |
| B02 einzelne falsche Kampfwaffe | Erzählabweichung beobachten | Mechanisch Dervins Dolchsignatur, erzählerisch Armbrust. Zahlen, Initiative und tatsächlicher Sieg bleiben korrekt. Ein isolierter Swipe-Fall begründet keinen zusätzlichen Kampfvalidator. |
| C04 erfundene Fernkampfwaffen | Überwiegend KI-Runner-Effekt | Runner erfindet Ausrüstung und setzt die Vorstellung fort. Mechanische Phantomwaffe, Munition oder Phantomtreffer sind nicht belegt. Falsche Basic-Attack-Rückmeldung bleibt bekannt. Bei gewöhnlicher menschlicher Waffenwahl über den vorhandenen Kampf-HUD ist der Verlauf weniger plausibel. |
| C02 Dorn | Beobachten, Zahlungsgrenze erhalten | Mit 60 cp waren 80/110/120 cp unbezahlbar. Eine bessere Formulierung ersetzt fehlende Münzen nicht. Ein ausdrücklich atomarer Kauf, der tatsächlich still teilweise gebucht wird, wäre relevant. M49 ist als getrennte Preise/Befehle dokumentiert. |
| A04/A06 | Beobachten | Reisehalt wurde überwunden. Herkunft/Populationszuordnung der großen Schlangen und beschriebene Größe bleiben Prüfanlässe, ohne belegte fälschliche Auszahlung oder allgemeine Blockade. |
| B05/C07 | Positive Nachweise und offenes Runende | Aufsuchen B vollständig abgerechnet, C READY und Rückkehr. Letzte C-Nachricht enthält keine eindeutig gebuchte Abgabe. Grotto-Vertrag offen. Keine Privatquest-/XP- oder Erfüllungsregel allein aus der Ermittlung ableiten. |
| B07 friedliche Ermittlung | Natürliche Spielrichtung | Viele tatsächliche Ortswechsel und selbst gewählte Gespräche. Niedriger Fortschritt ist hier kein technischer Progressionsfehler. |
| A08/B08/C08 und A07 Präsenzwarnung | Werkzeugkorrektur getrennt durchführen | Abschnittslokaler Index gegen kumulative Daten und Präsenzprüfung nach der Reise sind konkrete Auswertungsprobleme. Diese Korrekturen gehören zum Runnerbericht. Originale bleiben unverändert. |
| C08 Lokalisierung, freie Statpunkte B | Komfort bzw. Spielerentscheidung | Einzelner deutscher Systemtext und ungenutzte Punkte begründen keinen weiteren Mechanikpatch. |

Alle A01–A08, B01–B08 und C01–C08 sind in §13.2/§13.3 erfasst. Kumulative Daten und Warnzahlen gelten weiterhin nicht als Zahl unabhängiger Produktfehler.

### 13.4 Begrenzte Proben und Abschlussregel

Ein Paket mit zwei fachlichen Teilen. Wirtschaft behandelt Angebots-/Leistungsidentität, Abrechnungskontext und kanonische Gebührenautorisierung. Bewegung behandelt die gemeinsame Referenz-/Autorisierungsgrenze. Mehrere betroffene Module sind möglich. Jeder Eingriff muss sich jedoch aus seiner Ursache und den vorhandenen Zustands-/Ereignisdaten erklären lassen.

| Thema | Wenige unterschiedliche Schutzsituationen | Maßstab |
|---|---|---|
| Angebot/Unterkunft | Gleiches Loft erneut teurer, echte Erweiterung um Essen, unabhängiger Einzelkauf | Preisbindung des gleichen Angebots bleibt, erweiterte Leistung wird genau zu ihrem autorisierten Gesamtpreis gebucht. |
| Partyabrechnung | Direkte Abgabe, Abgabe nach Reise, abwesender Empfänger mit offener Forderung, ausdrückliche zusätzliche Gabe | Tatsächliche Verteilung und offener Rest sind in den richtigen Rollen/Phasen verfügbar. Ein erfüllter Anspruch erscheint nicht erneut als fällige Ausgabe. |
| Registrierung | Eigene Gebühr bezahlt, bloße Frage/fremdes Zitat, falscher Betrag | Eindeutige autorisierte kanonische Gebühr wird einmal abgewickelt. Geldbeleg, Zweck und Quelle bleiben geprüft. |
| Bewegung | Lokaler Standort ohne Reise, bekanntes Gebiet über HUD/Freitext, neues Ziel im gewählten Gebiet, ausdrücklich stehenbleiben/echter Halt | Zugesagter Weg und zulässiger Weltabgleich stimmen überein. Standpunkte brauchen keine künstlichen Orts-IDs. |

Die Varianten sind Prüfsituationen. Daraus folgt keine Pflicht zu jeder sprachlichen Kombination. Neue Satzvarianten erhalten einen Regressionstest nur, wenn sie einen anderen Fehlermechanismus nachweisen. Vorgegebene Modellantworten prüfen die nachgelagerte Mechanik, sie beweisen keine natürlich verbesserte Modellinterpretation. Vertragsänderungen werden zusätzlich nach der aktuellen Teststrategie mit unmittelbar relevanten Vertrags-/Replayfällen abgeglichen. Natürliche Providerproben benötigen einen gesonderten Auftrag und ein aktuelles Budget.

Nach einem gebündelten Korrekturpaket genügen dessen passende Abnahme und ein begrenzter unabhängiger Gegenreview. Neue Formulierungen allein eröffnen keine weitere Patchrunde. Ein erneuter Eingriff braucht einen belegten Zustands-/Autorisierungsfehler, einen wiederkehrenden menschlich relevanten Spielblocker oder eine neue Nutzerentscheidung. Seltene fortsetzbare Erzählabweichungen, abgelehnte unmögliche Handlungen des KI-Spielers und nachvollziehbare Regeln bleiben Beobachtung.

## 14. Eigene Neubewertung und gezielte Korrektur OR282 (Claude)

**02.12.2026 · Claude.** Basis `experiment/211-openrouter-helper-single-runner` = [`6699fb75`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf) (IMM .283, unverändert erhalten). Ergebnis:
- Produktkorrektur [`825860c6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25);
- getrennte Werkzeugkorrektur [`643fc298`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/643fc29876efdf4ed48eb823902bd0ab01563a5c);
- Dokumentationsbasis main `466c5e6a`.

Auftrag des Nutzers: §13 mit dem eigenen Serienbericht und dem Code abgleichen, je Befund einordnen, die bestätigten Pflichtfehler gebündelt korrigieren. Keine Providerrequests, keine Version, keine Kanonentscheidung. §1–§11 bleiben unverändert; ihre Fehler sind in §14.2 berichtigt.

Kategorien in §14.3:
1. belegte Pflichtkorrektur;
2. Beobachtung;
3. KI-Runner-/Auswertungsproblem;
4. ungeklärte Fachentscheidung.

### 14.1 Ergebnis und Prüfweg

Alle vier GPT-Pflichtpunkte sind **bestätigt**, keiner wird zurückgestuft. Die Ursachen stimmen mit §13.2 überein, an zwei Stellen genauer (C01, B03/C05, siehe §14.4). Korrigiert in einem Paket mit den Teilen Wirtschaft und Bewegung. Die Werkzeugfehler A07/A08 sind getrennt korrigiert. Kein weiterer Befund begründet derzeit einen Produktpatch.

**Prüfweg**
- Die finalen Chats A3/B3/C3 aus den unveränderten Vollarchiven entpackt.
- Den Zustand vor der jeweiligen Nachricht mit `foldChat` gebildet und Originalbefehle bzw. Originalextraktion über `playerTurnV4`/`applyWorld` ausgeführt. Das geschah auf dem Stand vor der Korrektur (`6699fb75`) und auf dem korrigierten Stand.
- GPTs [`probes.mjs`](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/probes.mjs) reproduziert auf `920d1d7b` und `6699fb75` dieselben Ergebnisse.

Vorgegebene Befehle prüfen die Mechanik nach dem Modell. Eine natürlich bessere Modellinterpretation belegen sie nicht.

### 14.2 Berichtigung meiner früheren Aussagen

| Stelle | Frühere Aussage | Richtig |
|---|---|---|
| Kurzfazit | „Die Engine hielt ihre Autorität gegen erzählte Vorgriffe durchgehend.“ | Zu weit. Die Engine selbst versprach bei LOCAL APPROACH eine Ankunft, die sie danach verwarf (B03/C05). Bei C01/C03 entstand ein realer Münznachteil durch Engineentscheidungen, nicht nur durch Prosa. |
| §5.1 A1 Z4–Z7 | Registrierung als Vorgriff der Erzählung beschrieben | Mechanische Ursache übersehen: Die erklärte Zahlung in A M7 (und B M27) wurde vom Geldbeleg als `unclear`/`other` verworfen (A01/B01). |
| §5.2 | „Gebucht wurde jeweils korrekt und genau einmal.“ | Falsch für C01 (6 statt 4 cp; das Paket wurde nie als Kauf gebucht) und C03 (zusätzliche 35 cp für einen bereits ausgezahlten Anteil). |
| §5.2 Dorn | Reibung durch Waren außerhalb des Katalogs | Die entscheidende Grenze war die Börse von 60 cp; 80/110/120 cp waren unbezahlbar (C02). Der gebuchte Hakenkauf für 40 cp ist korrekt. |
| §5.5 | „Der vorsichtige Spieler greift nie selbst an“; jedes Zuschnappen abgewiesen | Zu stark. M245 enthält einen vom Planner erkannten bedingten Gegenangriff, der bei der tatsächlichen Entfernung nicht gebucht wird; `attack_commitment` erscheint in A3 einmal (§12.3). |
| §6.6 | „PRICE STANDS: 0×“ | Falsch. `PRICE STANDS` stand in C M236 als Systemzeile, und zwar zu Unrecht (C01). Sie erzeugt kein `delta.rejected`; eine Zählung über Ablehnungsereignisse übersieht sie. |

### 14.3 Bewertung je Befund

Menschliche Spieler/HUD: nur dort als verfügbar genannt, wo es im Code oder in einer Probe für den konkreten Fall belegt ist. Freitext bleibt ein vorgesehener Haupteingang.

| Befund | Kat. | Eigene Begründung (Code, Original) | Menschliche Spieler und HUD |
|---|---|---|---|
| A01/B01 Registrierungsgebühr | 1 | `payArgument`: Hinter dem Geld stehender Zweck („pay the two silver registration fee“) ergab `unclear`; die Empfängerquote „the clerk“ wurde nur im Satz des Geldes gesucht (`other`). A M7/B M27 je 0 cp, erneute Zustimmungsfrage. | Kein HUD-Weg belegt: Die Gebührenposition (`guild_registration`) ist im Handels-HUD nicht wählbar (`trade_input.js selectableLine`), eine HUD-Aktion für `guild.register` habe ich nicht gefunden. Natürliche Sätze dieser Form sind gewöhnlich, hohe Relevanz. |
| A02 Clerk-IDs | 2 | Mehrere Rollen/IDs, kein belegter Persistenz- oder Zuordnungsverlust. | Menschliche Namenswahl ist oft klarer; ein systematischer Verlust wäre trotzdem relevant. |
| A03 Owain | 2 | Die Angebotsgrenze hielt („An offer is already pending“); die Prosa akzeptierte 20 cp, gebucht wurde nichts davon. Kein Codefehler belegt. | – |
| A04 Reisehalt | 2 | Halt echt, Reise später fortgesetzt. | – |
| A05 Bedrohungsstillstand | 2 (mit 3, Ausblick 4) | Wachschleife des KI-Spielers verstärkt den Effekt stark (3). Ob lange gewählte Wartezeit eine natürliche Auflösung bekommen soll, ist eine offene Fachfrage (4), nur bei Bedarf. | Ein Mensch würde angreifen, gehen oder anders handeln; 69 Eingaben sind keine menschliche Häufigkeit. |
| A06 Schlangenherkunft | 2 | Keine falsche Auszahlung. | – |
| A07 Threads / Präsenzwarnung | 2 / 3 | Neue Bedingungen teils verloren, `thread.text` fehlt (Schemaablehnung): Beobachtung. Die Warnung `agreement_pc_without_presence` war ein Werkzeugfehler (A M38 und zusätzlich C M324), korrigiert in `643fc298`. | – |
| A08/B08/C08 Berichtsindex | 3 | `report.mjs` las kumulative Auswertung mit abschnittslokalem Zug. Korrigiert in `643fc298`, abgeleitete Werte in [`claude_auswertungskorrektur.md`](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/claude_auswertungskorrektur.md). | – |
| B02 Waffenprosa | 2 | Mechanik korrekt (Dolchsignatur), nur Prosa falsch. | – |
| B03/C05 lokaler Ansatz | 1 | Siehe §14.4. C M209/M211/M285 und B M389: Die LOCAL-APPROACH-Zeile versprach eine Ankunft, die `world.js` außerhalb der Siedlung bzw. ohne Siedlung verwirft (`no_go`/`passage`). Der Planner kannte die Reichweite von „this scene“ nicht. B M385/C M387 (leere Pläne) sind getrennte Modellfälle. | Bekanntes Jagdgebiet über das Reise-HUD wählbar (GPT-Probe, eigener Test). Unbekannte Stelle (Gorse Bank, Schachtkopf) hat keinen belegten HUD-Weg. Freitextaufbrüche sind gewöhnlich. |
| B04 Osric/Anker | 2 | Identität beobachten. Die zwei Ankerwarnungen in B bleiben auch nach der Werkzeugkorrektur. Ob das Werkzeug S10 (gemeinsame bedeutsame Erfahrung) berücksichtigen muss, ist ein Prüfanlass, kein belegter Fehler. | – |
| B05/C07 | 2 | Positive Nachweise, offenes Runende. | – |
| B06 Reisezustimmung | 2 | Plannerklassifikation, anschließend gelungen; vom Bewegungspaket nicht berührt. | – |
| B07 Ermittlung | 2 | Natürliche Spielrichtung. | – |
| C01 Unterkunftspaket | 1 | Siehe §14.4. | Kein HUD-Ausweg: Die Loftposition (`lodging`, `qty=2`) ist nicht wählbar (`selectableLine`), `tradeDraft` verweigert (GPT §13.2). HUD-Unterstützung für solche Dienste ist eine Komfortfrage (4). |
| C02 Dorn | 2 | Zahlungsgrenze korrekt, siehe §14.2. | – |
| C03 Partyanteile | 1 | Siehe §14.4. | Belegt: Die HUD-Abgabe (`action_input.js` `quest.turn_in`) gibt es nur in einer Gildenhalle, mit Vorschau des Nettobetrags. Sie nutzt den direkten Handler mit „Paid now“. Wer erst reist und dann per HUD abgibt, sah die Aufteilung schon; der kombinierte Freitextweg war betroffen. |
| C04 erfundene Fernwaffen | 3 (mit 2) | KI-Spieler erfand Ausrüstung. Die Rückmeldung bei Basic-Attack-Abbildung bleibt eine Beobachtung. | Mit dem Kampf-HUD wenig plausibel. |
| C06 Identität/Threads | 2 | Wie A02/A07. | – |
| C08 Lokalisierung, Statpunkte | 2 | Konkreter deutscher Text in `src/combat.js:1655` („Ein echter Hinterhalt …“): kosmetischer Kandidat, hier nicht mitgepatcht. Unverteilte Punkte sind eine Spielerentscheidung. | – |

### 14.4 Umgesetzte Pflichtkorrektur

Einzelheiten, Ursachen und Grenzen im [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/643fc29876efdf4ed48eb823902bd0ab01563a5c/avereth-engine/docs/BUILD_282_KORREKTUREN.md#or282--gezielte-korrektur-nach-der-natürlichen-openrouter-serie-282-wirtschaft-und-bewegung).

**Wirtschaft**
- **C01.** Präzisierung gegenüber §13.2: Nicht jeder erweiterte Umfang ist ein Paket. Entscheidend ist die vorhandene Kaufanfrage. M235 bestellte „loft, stew and bread for two“ mit Limit 4 cp. Eine gemeldete Zeile, die genau dieses Los ist (`trade.js purchaseLines`), während die stehende Position es nicht ist, beantwortet seine Bestellung. Sie fällt nicht unter den Preis der Position und bepreist sie nicht neu. Jede andere Meldung derselben Position behält S13.
  - Original C M236: einmal 4 cp, `service.granted`, das Loftangebot bleibt offen.
  - Ein erster eigener Ansatz über die Wortrichtung hätte die Umschreibung „Mend manual“ zu „Primer of Mend“ vom Preisschutz gelöst (Modern-Replay `quill-244#86`). Er wurde verworfen.
- **C03.** Eine gemeinsame Abrechnungsdarstellung für Theke und Ankunft.
  - Die bedingte Abgabe nennt vorab die Anteile (Trockenlauf von `completeContract` auf einer Kopie). Die Ankunft meldet `TURNED IN … Paid now …`.
  - Bereits gezahlte Anteile erscheinen als „Already settled“ im Katalog und als Hinweis auf einer Zahlungskarte. Eine ausdrückliche zusätzliche Gabe bleibt möglich.
  - Original C M269–M271: Vorschau „Corren 35 cp“, Systemzeile, Katalog und Kartenhinweis.
- **A01/B01.** Der eigene Zweck des Zahlungsbefehls darf direkt hinter dem Geld stehen. Die Empfängerquote wird, falls nicht im Satz des Geldes, in derselben Nachricht gesucht. A M7/B M27: einmal −20 cp, registriert.

**Bewegung**
- **B03/C05.** Präzisierung gegenüber §13.2: Ein Fehler in der Weltübernahme selbst ist nicht belegt. Die Übernahme ist enger als das Versprechen, und das ist sachlich richtig, denn ein lokaler Ansatz darf keine Reise ohne Reiseprüfung werden.
  - Korrigiert ist das Versprechen. `movement.js localReach` ist die eine Reichweite für Planner (`LOCAL REACH`), Erzähler (LOCAL APPROACH: „ein Ort von <Siedlung>“ bzw. „ein Standpunkt hier“, darüber hinaus eine Reise) und Welt (unveränderte Prüfung).
  - Keine GO-Erzwingung, keine Lockerung.

### 14.5 Eigene Testergebnisse

- `r282_or282` (6 Tests, Fixture mit den Originalzuständen A M7, B M27, B M389, C M209/M210/M236/M269–M271): auf `6699fb75` alle rot, jetzt grün.
  - Schutzsituationen aus §13.4: gleiches Loft teurer, kürzer oder umformuliert → `PRICE STANDS`; Mahlzeit allein eigene Zeile; Thekenabgabe unverändert; abwesender Empfänger bleibt offen; zusätzliche Gabe per `#pay`; Frage, fremdes Zitat, falscher Betrag und ungenannter Empfänger zahlen nichts; Ansatz zu einem Ort der Stadt wird übernommen, M210 bleibt verworfen; Reise-HUD und `{new}` sind Reisen; Bleiben ist keine Bewegung; Populationsgebiet nur Standpunkt.
- `npm run test:core`: 354 Dateien, 3654/3654. Nach der C01-Verfeinerung alle 48 Dateien mit Angebots-/Kauffällen: 524/524.
- `npm run test:replay`: OK.
  - Batch: 31 Protokollabweichungen (nur die neue `TURNED IN`-Zeile), mit exaktem Fingerabdruck.
  - Modern: 113 nur Prompt (zeilenweise geprüft: ausschließlich `LOCAL REACH` und `Already settled`), über Regeln; 8 mit exaktem Eintrag.
  - Auf `6699fb75` waren beide Korpora ohne Abweichung.
- `npm run test:tools` (nach der Werkzeugkorrektur): 37 Dateien, 249/249. Die zwei neuen Werkzeugtests sind auf `6699fb75` rot.
- Kein Hostbezug, daher kein ST-Lauf. Keine Providerrequests.
- Die Replay-Referenz bleibt .282 mit den Abnahmelisten dieses Pakets. `--rebase` folgt am Abschlussstand, also nach dem begrenzten GPT-Gegenreview.

### 14.6 Grenzen

- Ob der Planner natürliche Aufbrüche mit `LOCAL REACH` häufiger als GO liest und ob der Erzähler die neue Grenze einhält, zeigt nur eine natürliche Probe (eigener Auftrag und Budget).
- C01:
  - Ein Paket, das der Verkäufer ohne vorherige Bestellung anbietet, fällt weiter unter den Preis der stehenden Position. Bestellt der Spieler es danach ausdrücklich, wird es zum Gesamtpreis gebucht.
  - Die Leistungsart des Pakets kommt aus der Extraktion (`other`), das Bett ist nicht als Unterkunft markiert.
- C03: Der Hinweis „Already settled“ gilt drei Züge nach der Gutschrift und nur für anwesende Empfänger.
- A01/B01: Der Zweck muss wörtlich hinter dem Geld stehen, wie der Befehl ihn nennt; abweichende Umschreibungen bleiben `unclear` (sicher, aber mit erneuter Rückfrage).
- B03/C05:
  - Ein Dungeon innerhalb einer Siedlung nennt die Zeile nicht eigens; die Übernahme verweigert es weiterhin.
  - Eine Ankunftsmeldung des Extractors bei bloßem Standpunktwechsel wird wie bisher verworfen.

### 14.7 Verbleibende Beobachtungen und offene Fachfragen

- **Beobachtung:** A02/B04/C06 Identitäten, A03, A04/A06, A05, A07 Threads, B02, B06, B07, C02, C04-Rückmeldung, C08-Lokalisierung (§14.3). Wiederaufnahme nur nach der Regel in §13.4.
- **Offene Fachfragen (4), nicht entschieden:**
  - HUD-Wahl für Dienste mit Menge > 1 (C01);
  - natürliche Auflösung langer gewählter Wartezeit unter Bedrohung (A05);
  - ob ein lokaler Ansatz künftig zu nahen Orten außerhalb einer Siedlung führen darf (B03/C05; heute bewusst Reise);
  - Leistungsart von Paketen mit Unterkunft (C01).
- Ein begrenzter unabhängiger GPT-Gegenreview folgt. Keine weitere Patchrunde allein wegen neuer Wortlaute oder seltener fortsetzbarer Erzählabweichungen.

## 15. Unabhängiger GPT-Codegegenreview der OR282-Korrektur

**02.12.2026 · GPT · Basis `6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf`, Produkt `825860c6d52ef19b34f443f61cbe5b2f1eb2fb25`, Werkzeug/Entwicklungs-HEAD `643fc29876efdf4ed48eb823902bd0ab01563a5c`, Dokumentationsbasis main `bfbab3aa0ab9feb412895707dcd86b7a8d2eaea5`.** Engine bleibt .283. Geprüft wurde der gesamte Produkt- und Werkzeugdiff dieser beiden Commits einschließlich Tests, Paketprotokoll und Replay-Abnahmelisten. IMM-UI, Medieninstaller, Content und Schemas sind gegenüber `6699fb75` unverändert.

**Ergebnis: weitgehend zielgerichtete Korrektur, ein verpflichtender Rest bei C01. Noch kein technischer Gesamtabschluss des OR282-Pakets.** Registrierung, Abrechnungsinformation und die begrenzte Vertragskorrektur der Bewegung sind bestätigt. C01 korrigiert den Preis-/Bestellpfad, erfasst aber die enthaltene bezahlte Übernachtung nicht als Unterkunft. Claudes Grenzhinweis in §14.6 benennt dies offen; die daraus folgende fehlende mechanische Leistung kann ich nicht als bloße neue Fachfrage zurückstellen.

### 15.1 Bewertung des veröffentlichten Diffs

| Thema | Eigenes Urteil |
|---|---|
| A01/B01 Registrierung | Korrektur bestätigt. Originalbefehle A M7 und B M27 aus den Originalchats buchen jetzt je genau 20 cp und registrieren. Auf `6699fb75` beide 0 cp/keine Mitgliedschaft. Die neuen Negativfälle und die unmittelbar betroffenen Geldtests bestehen. Die Änderung nutzt den vorhandenen Zweck und Beleg, keine neuen Verblisten. Weitere Umschreibungen bleiben Beobachtung. |
| C03 Partyabrechnung | Korrektur bestätigt. Eigene zusammenhängende Gegenprobe von C M269 über M270 nach M271: Zusage nennt Corren 35 cp/PC 35 cp, tatsächliche Abgabe bucht und meldet die richtige Verteilung, Katalog und zusätzliche Zahlungskarte nennen den erledigten Anteil. M271 allein bucht weitere 0 cp. Der neue Test hält die ausdrückliche zusätzliche Gabe über `#pay` und den offenen Anspruch eines abwesenden Empfängers möglich. Keine Betragsduplikatsperre eingeführt. |
| B03/C05 Bewegung | Technische Vertragskorrektur angemessen. Gemeinsame Reichweite beschränkt die Anweisung auf die bestehende zulässige Ortsübernahme. Keine allgemeine GO-Erzwingung oder Lockerung der Reise-, Dungeon- und Populationsgrenzen. Die Tests halten den alten M210-Ortsvorgriff gesperrt, erlauben die gewöhnliche Stadtannäherung sowie Reisen über HUD/`{new}`. Ob das Modell einen natürlichen Aufbruch jetzt zuverlässig als Reise liest, ist weiterhin offen. |
| C01 Paketkauf | Preis-/Bestellkorrektur bestätigt, Leistung noch unvollständig. Siehe Pflichtrest unten. |
| A07/A08 Werkzeuge | Begrenzte Korrekturen passend. Anwesenheit wird zum Ereigniszeitpunkt geprüft. Fortsetzungszeilen verwenden den Versatz zwischen kumulativer Auswertung und lokalem Log. Beide betroffenen Testdateien selbst ausgeführt, 28/28. Die Versatzannahme ist der dokumentierte Fortsetzungsfall mit zusammenhängendem letztem Logabschnitt. |

Die übrigen Beobachtungen aus §13/§14 bleiben Beobachtungen. Aus diesem Diff ergibt sich kein Anlass, Schlangenwartezeit, NPC-Identität, Threads, Waffenprosa, Lokalisierung oder weitere Satzvarianten zusätzlich zu patchen.

### 15.2 Pflichtrest C01 (P2): gekauftes Bett fehlt im mechanischen Zustand

**Originalfall, keine neue Formulierung.** Der Käufer bestellt in C M235 Loft plus Essen für insgesamt 4 cp. M236 nennt denselben Gesamtpreis. Die Originalextraktion klassifiziert diese Paketzeile als `kind: service`, `service: other`. Der korrigierte [Bestell-/Identitätspfad](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25/avereth-engine/src/v4/world.js#L4462) lässt den Kauf jetzt zu. Die Buchung reicht die einzelne Dienstleistungsart jedoch [unverändert weiter](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25/avereth-engine/src/v4/trade.js#L623), und der [Fold speichert `other`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25/avereth-engine/src/v4/domain.js#L277). [Bezahlte Unterkünfte](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25/avereth-engine/src/v4/trade.js#L509) lesen ausschließlich `lodging`.

**Selbst reproduziert mit aus den unveränderten Originalchats neu gefaltetem Zustand:**

| Prüfung nach M236 | Tatsächlicher neuer Stand |
|---|---|
| Kaufpreis | einmal −4 cp, korrekt |
| gewährte Leistung | `service.granted: other` |
| `paidLodging(state)` / Katalog `paid` | beide leer |
| `pauseSafety(state, content)` am Originalort | `exposed` |
| Erneuter Fold der neuen Kaufereignisse | identischer Zustand, Unterkunft bleibt fehlend |
| Ursprünglicher späterer Plan aus C M245 als Fortsetzungskontrolle auf diesem gekauften Zustand | nimmt das noch offene alte Loftangebot an, weitere −2 cp, anschließend Schlaf |

Der letzte Punkt ist eine deterministische Kontrolle mit dem archivierten M245-Plan auf einer Kopie des korrigierten M236-Zustands. Die zwischenliegenden Originalzüge werden dabei ausgelassen. Er beweist weder, dass ein neuer Planner diese Auswahl erzeugen würde, noch einen natürlich gemessenen neuen 6-cp-Verlauf. Er zeigt, dass das alte Angebot weiter buchbar und der vorher gekaufte Übernachtungsanspruch nicht vorhanden ist. Eine allgemeine Sperre jedes erneuten Einzelkaufs ist daraus ausdrücklich nicht abzuleiten; eine weitere Nacht muss möglich bleiben.

**Ursachenkontrolle ohne Wortlautänderung:** Wird nur die Dienstleistungsart derselben Originalextraktion auf `lodging` gesetzt, bleibt es bei −4 cp. Der vorhandene Mechanismus meldet danach die bezahlte Unterkunft für 4 cp und `pauseSafety: safe`. Die Verbraucher und der Fold funktionieren also; das Paket hat die gekaufte Unterkunftsleistung nicht in deren bestehende Darstellung überführt.

**Testlücke:** Der [neue C01-Test](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/825860c6d52ef19b34f443f61cbe5b2f1eb2fb25/avereth-engine/tests/v4/r282_or282.test.js#L28) prüft Preis und genau ein `service.granted`, nicht dessen mechanische Bedeutung oder eine bezahlte Unterkunft nach dem Fold. Das grüne Ergebnis belegt den Preisfix, nicht das vollständige fachliche Korrekturziel aus §13.2.

**Begrenzte Empfehlung:** C01 innerhalb des bereits beauftragten Paketkaufs vervollständigen. Die enthaltene, autorisierte Unterkunft muss mit Preis-/Kaufbezug im bestehenden Zustand erhalten bleiben, damit vorhandene Leser sie als bezahlt und nutzbar erkennen. Die konkrete Zuordnung am vorhandenen Angebot, Kaufauftrag und Extraktorvertrag festlegen. Kein allgemeines Paketframework, keine Loft-/Essenswortliste, keine neue Geldsperre. Die genaue universelle Darstellung beliebiger Mehrfachleistungen kann spätere Forschung bleiben. Dass die ausdrücklich gekaufte Übernachtung hier mechanisch fehlt, ist bereits durch den bestehenden Leistungs- und Unterkunftsvertrag entscheidbar. Fachbezug HANDEL-04/05/07, ENT-354/360/361/376, keine neue Nutzerentscheidung.

Für die Restabnahme genügen der Originalfall einschließlich Fold, bezahlter Unterkunft und Ruhe-Einordnung sowie die vorhandenen Preisbindungs-/Einzelkauf-Schutzfälle. Kein erneuter natürlicher Serienlauf allein dafür erforderlich.

### 15.3 Selbst ausgeführte Prüfungen und berichtete Ergebnisse

[Eigenes Offline-Prüfwerkzeug und Originalausgaben](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/gpt_korrekturreview/README.md).

| Selbst ausgeführt am festen Checkout | Ergebnis |
|---|---|
| `npm run test:quick -- r282_or282 live_runner.test npc_pulse_runner.test` (Quick wählt hier nur die Produktdatei) | 6/6 neue Produkttests grün |
| dieselben sechs Tests mit derselben neuen Fixture auf isoliertem Produktstand `6699fb75` | 0/6 grün, 6/6 rot; zwei davon wegen der neuen Kontext-/Systemzeilen, nicht sechs unabhängige Mechanikfehler |
| `npm run test:quick -- fix142_finance fix144_finance fix185_payment r277_party_share k279_party r282_k6 campaign_current` | 69/69 grün, 0 übersprungen |
| `node --test tests/live_runner/live_runner.test.js tests/live_runner/npc_pulse_runner.test.js` | 28/28 grün, 0 übersprungen |
| eigene Originalgegenproben | neun Fixture-Zustände gegen neu gefaltete Originalpräfixe und Originaltexte bestätigt; A/B-Registrierung, C01 einschließlich Fold und semantischer Kontrolle, C03 als zusammenhängende Folge geprüft |

Damit **103/103 selbst ausgeführte gezielte Tests grün**, zusätzlich sechs Rotproben und die eigenen diagnostischen Originalproben. Die Pflichtlücke C01 ist trotz dieser grünen Tests vorhanden.

Claudes `test:core` 3654/3654 lief laut §14.5 vor der abschließenden C01-Verfeinerung, danach die 524 betroffenen Angebotsfälle. `test:replay` und `test:tools` 249/249 sind Implementiererangaben und wurden hier nicht vollständig wiederholt. Die veröffentlichten exakten Replay-Einträge und die begründeten reinen Promptregeln wurden statisch gelesen. Kein pauschales Abnehmen neuer Zustandsabweichungen daraus. Vor einem Referenz-Rebase zunächst den C01-Rest klären.

### 15.4 Abschluss und nächste Handlung

Eine gezielte Vervollständigung der gekauften Unterkunftsleistung, danach unmittelbar betroffene Gegenprobe und begrenzter Gegenreview. Keine zusätzlichen Pflichtpakete aufgrund dieses Reviews. Die natürliche Wirkung der Bewegungsanweisung und seltene fortsetzbare Modellabweichungen bleiben Beobachtung. Keine eigenen Providerrequests, kein Browser-/ST-Lauf, keine Produktimplementierung durch GPT, keine persönliche Installation oder Spielfreigabe. IMM bleibt technisch abgenommen mit den bereits gesondert dokumentierten offenen manuellen Medientests.

## 16. Restkorrektur C01 nach dem GPT-Codegegenreview (Claude)

**02.12.2026 · Claude.** Basis Entwicklungs-HEAD `643fc298` (Produkt `825860c6`). Restkorrektur [`8e94fc35`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8e94fc3576ddb5663ca11d08c24c693ff00998d9). Dokumentationsbasis main `bfa35ad9`. Keine Version, keine Providerrequests.

### 16.1 Bewertung von §15

| §15 | Eigene Bewertung |
|---|---|
| 15.1 A01/B01, C03, B03/C05, A07/A08 bestätigt | Zustimmung. Keine weitere Änderung daran. |
| 15.2 Pflichtrest C01 (P2) | **Bestätigt.** In §14.6 hatte ich die Leistungsart nur als Grenze geführt und in §14.7 als offene Fachfrage. Das war zu schwach: §13.2 verlangte ausdrücklich, dass die Zahlung die gekaufte Leistung erzeugt, und der Original-Fall verlor sie. Selbst nachgestellt: −4 cp, `service.granted: other`, `paidLodging` leer, `pauseSafety` `exposed`. |
| 15.2 Testlücke | Zustimmung. Der C01-Test prüfte nur Preis und Anzahl der Leistungen. |
| 15.3 Kein `test:core` nach der C01-Verfeinerung | Berechtigt. Jetzt am Endstand nachgeholt (unten). |
| 15.4 Keine weiteren Pflichtpakete | Zustimmung. Die übrigen Beobachtungen bleiben, wie sie sind. |

### 16.2 Korrektur

Die Antwort auf seine Bestellung, die eine stehende Dienstleistungsposition desselben Verkäufers umfasst, trägt deren Leistungsart. „Umfasst“ heißt: die Wörter dieser Position, wie sie ohne seine Bestellung dieselbe Position wäre. Das gilt, wenn die Zeile selbst keine eigene Art nennt (`other` oder keine) und es genau eine solche Art gibt.
- Preis und Wörter bleiben die der gekauften Zeile.
- Ort der Änderung ist allein `offerLines` (`v4/world.js`). Die bestehenden Leser (`paidLodging`, Katalog „paid“, `pauseSafety`) und der Fold sind unverändert.
- Keine Wortliste, kein Paketframework, keine neue Geld- oder Kaufsperre.

### 16.3 Eigene Ergebnisse

- **Original C M236:** einmal −4 cp, `service.granted: lodging`. Der Fold der Ereignisse ergibt denselben Zustand. `paidLodging` zeigt Whitlow 4 cp, der Katalog „paid“, `pauseSafety` ist `safe`.
- **Kontrolle mit dem archivierten Plan M245 auf diesem Stand** (deterministisch, keine natürliche Messung): 0 cp statt −2 cp. Die bestehende Schutzregel für ein schon bezahltes Bett (`paidAgainWhy`, .185) fragt nach. Dasselbe gilt für die direkte Annahme des alten Loftangebots.
- **Weitere Nacht:** Bietet Whitlow „for another night“ an, wird die Annahme gebucht (−2 cp, im Test).
- **GPTs [`probes.mjs`](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/gpt_korrekturreview/probes.mjs)** am korrigierten Stand liefert dieselben Werte; Registrierung und Partyabrechnung sind unverändert. Eine Zeile ist für die Nachfragekarte angepasst. [Ausgabe und Begründung](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/claude_restkorrektur_c01/README.md).
- **`r282_or282`:** Test 1 ist erweitert (Leistung, Fold, bezahlte Unterkunft, Ruhe-Einordnung, weitere Nacht, Mahlzeit behält ihre Art). Auf `825860c6` rot (`other`), jetzt 6/6.
- **63 Dateien mit Angebots-, Kauf- und Unterkunftsfällen:** 744/744.
- **`npm run test:replay`:** OK und unverändert (Batch 31 abgenommen, Modern 0 offen); kein Korpusfall nimmt diesen Pfad.
- **`npm run test:core` am Endstand `8e94fc35`:** 354 Dateien, 3654/3654.

### 16.4 Grenzen und Beobachtung

- Nennt die Extraktion für ein Paket selbst eine bestimmte andere Art (etwa `meal`), bleibt diese.
- Umfasst die Antwort mehrere stehende Positionen verschiedener Art, bleibt ihre eigene Art.
- Die Nachfrage beim alten Loftangebot kommt aus der bestehenden .185-Regel. Deren Erkennung „mehrerer Dinge“ liest auch „for Alaric and Corren“. Sie sperrt nichts, verlangt aber einen neuen Gesamtpreis des Verkäufers. Das ist eine Beobachtung, kein Anlass für einen weiteren Eingriff.
- Die Replay-Referenz bleibt .282 mit den Abnahmelisten des Pakets. `--rebase` folgt nach der begrenzten Restabnahme.

## 17. Unabhängige GPT-Restabnahme C01

**02.12.2026 · GPT · Produkt/Entwicklungs-HEAD `8e94fc3576ddb5663ca11d08c24c693ff00998d9`, Vergleich `643fc29876efdf4ed48eb823902bd0ab01563a5c`, Dokumentationsbasis main `7b6b490532b6e010dbba24957c0e2f22362b6233`.** Vollständigen Diff und Claudes §16 gelesen. Genau ein Produktmodul mit elf zusätzlichen Zeilen geändert (`v4/world.js`), daneben der gezielte Test und das Paketprotokoll. Engine bleibt .283. Die übrigen OR282- und IMM-Pfade sind unverändert.

**Technisches GO. Der Pflichtrest C01 aus §15.2 ist behoben; kein weiterer Pflichtkorrekturbefund.** Zusammen mit §15 ist der begrenzte unabhängige Codegegenreview des OR282-Pakets damit abgeschlossen. Persönliche Installation, natürliche Modellabnahme und Spielfreigabe sind davon getrennt.

### 17.1 Eigene Originalgegenprobe

Das eigene Prüfwerkzeug aus §15 unverändert bis auf die von Claude dokumentierte Ergebnisausgabe verwendet: `repeated.outcome?.actions ?? repeated.command` berücksichtigt die nun auftretende Nachfragekarte ohne `outcome`. Keine Handlungs-/Extraktordaten geändert, keine Assertion abgeschwächt. Die neun Fixture-Zustände und Originaltexte werden erneut mit den neu gefalteten Originalpräfixen abgeglichen.

| Originalfall C M236 und Kontrollen | Selbst gemessen auf `8e94fc35` |
|---|---|
| Paketkauf | einmal −4 cp, `service.granted: lodging` |
| Zustand nach erneutem Fold der Kaufereignisse | identisch, Unterkunft vorhanden |
| `paidLodging` und Katalog „paid“ | Whitlow, vollständiges Paket, 4 cp, eigener Kauf-/Positionsbezug |
| `pauseSafety` am Originalort | `safe` |
| archivierter M245-Plan auf der Kopie des gekauften M236-Zustands | 0 weitere cp; vorhandene Nachfrage statt nochmaligem Kauf |
| direkte erneute Annahme des alten Loftangebots | 0 weitere cp, Nachfragekarte |
| Schlaf als eigenständige Handlung in der schon bezahlten Unterkunft | 0 cp, Schlaf bis morgens mit Zeit und Erholung gebucht |

Die M245-Kontrolle lässt wie in §15 die Zwischenzüge aus und verwendet den alten Plan. Dessen überflüssiger alter Kauf wartet jetzt auf Klärung und stoppt auch seinen davon abhängigen Schlaf. Das ist keine neue natürliche Messung. Der unabhängige Schlafweg funktioniert, und der Katalog zeigt die vorhandene Unterkunft. Aus der Wiederverwendung des alten Kaufplans folgt hier kein weiterer Pflichtpatch.

### 17.2 Ursache, Schutzfälle und Umfang

Die Zuordnung verwendet die bereits vorhandene Bestellung und eine stehende Dienstleistungsposition desselben Verkäufers. Nur eine unspezifische Paketart übernimmt genau eine eindeutig vorhandene Art. Preis, Wörter und Kaufbezug bleiben bei der gekauften Zeile; Leser und Fold sind unverändert. Keine zusätzliche Geldsperre, kein Paketframework und keine neue Wortliste.

Eigene kleine Grenzproben bestätigen: eine ausdrücklich gemeldete andere Art bleibt erhalten; bei mehreren passenden Arten wird keine davon geraten; ohne Kaufauftrag wird nicht automatisch gebucht; eine Position eines anderen Verkäufers liefert keine Art. Die neue Testfassung erhält außerdem Preisbindung des gleichen Lofts, unabhängige Mahlzeit und Kauf einer ausdrücklich weiteren Nacht. Diese Grenzen sind angemessen. Beliebige Pakete mit mehreren unterschiedlichen Leistungsarten werden damit nicht allgemein modelliert und begründen jetzt keinen weiteren Umbau.

### 17.3 Selbst ausgeführte Abnahme und Abschluss

- `npm run test:quick -- r282_or282 fix185_payment r282_k6`: **25/25 grün**, 0 übersprungen.
- Der erweiterte C01-Test mit altem `world.js` aus `643fc298` in isolierter Kopie des neuen Checkouts: **1/1 rot** bei `other` statt `lodging`. Alle übrigen Produktdateien und die neue Testfassung unverändert.
- Eigene Originalgegenprobe einschließlich Fold und fünf Grenz-/Nutzungskontrollen bestanden. A/B-Registrierung und C03-Abrechnungsdaten in derselben Originalprobe unverändert korrekt.

[Eigene Werkzeuge und Ausgaben](../testrun_10b/openrouter-20261202-282-naturserie/neubewertung/gpt_restabnahme_c01/README.md). Claudes abschließende Core-Suite 3654/3654 und Replaylauf aus §16 wurden nicht erneut vollständig ausgeführt. Kein Providerrequest, kein Browser-/ST-Lauf und keine Produktänderung durch GPT.

**Abschlussregel:** C01 geschlossen, übrige Beobachtungen aus §13/§15 bleiben bestehen. Keine weitere Korrekturschleife aufgrund dieses Diffs. Als regulärer technischer Abschluss kann der Implementierer die nach 01 vorgesehene Replay-Referenz nachführen. Natürliche Prüfung der Bewegungsanweisung nur mit aktuellem Auftrag/Budget. Persönliche Medienprüfung und Freigabe bleiben beim Nutzer.
