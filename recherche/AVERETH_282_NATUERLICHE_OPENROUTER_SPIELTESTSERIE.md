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
