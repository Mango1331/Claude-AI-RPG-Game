# Avereth – unabhängiger technischer Review der Wirtschafts-, Gegenstands- und Progressionsmechanik (Fable)

**01.12.2026 · Prüfgegenstand: Produkt [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076) (Build 4.3.0-c.6.6.279 final), Kopf von `experiment/211-openrouter-helper-single-runner` · Dokumentationsbasis: `main` [`bad116f4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bad116f423d045af3a2ea7f5cf0eabae4761e5fd).**

Auftrag: technischer Code-Review der bereits implementierten Mechaniken für Geld, Handel, Gegenstände, Beute, XP, Proficiency, Lernen und Klassenentwicklung. Schwerpunkt sind bestätigte Produktfehler, einheitliche Zuständigkeiten und Vereinfachung. Keine Produkt-, Register- oder Kanonänderung, keine Balancekalibrierung, keine neuen Gameplaykonzepte. Die Partyvergütung (F18/F19 des [Fable-Reviews .279](AVERETH_279_FABLE_CODE_REVIEW.md), ENT-305/315) und das GPT-Korrekturpaket wurden nicht erneut untersucht. [Proben und Reproduktion](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/README.md).

Kennungen gelten in diesem Bericht: **M** Muster, **B** bestätigter Fehler, **U** zu strenge Schutzregel, **I** uneinheitlicher Pfad, **S** Vereinfachung, **T** technisches Risiko. Der parallel veröffentlichte [Review Dungeons, Quests und Ereignisarchitektur](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md) zählt ebenfalls B1–B6; außerhalb dieses Berichts deshalb mit dem Berichtsnamen zitieren. Einordnung: **[kurzfristig]** vor oder mit dem nächsten Build, **[später]**, **[Fachplan]** bereits abgedeckt.

---

## 0. Ergebnis in Kürze

1. **Die Buchungsgrenzen sind solide.** Kauf, Verkauf, Zahlungskarte, Levelaufstieg, Lernabschluss und Abgabe prüfen erst alles und buchen dann zusammen. Keine Doppelbuchung, kein Überziehen, kein halb gebuchter Zustand und keine nicht ganzzahligen XP ließen sich erzeugen (§2, Gegenproben in §3.6).
2. **Die Fehler liegen davor: beim Lesen und Auswählen.** Sechzehn Fehler sind am festen Commit reproduziert. Acht davon ändern Geld oder Besitz gegen den Willen des Spielers oder machen einen Gegenstand unbrauchbar (B1–B8):
   - Ein Trank, den Alaric in derselben Nachricht nimmt und trinkt, wird verbraucht und heilt nicht.
   - „half a silver“ wird als ganzer Silberling gebucht; der richtige Betrag des Extractors wird überschrieben.
   - „I pay the smith.“ kauft alle fünf Zeilen seiner Preisliste.
   - „I sell two of them“ verkauft alle vierzehn.
   - Gekaufte Pfeile sind keine Munition.
   - Erbeutete Ausrüstung bekommt den Rang ihres Trägers.
3. **Sieben Schutzregeln verhindern gültige Handlungen** (U1–U7), meist durch Wortmuster, die einen Text ein zweites Mal lesen, obwohl der Extractor dieselbe Frage schon in einem typisierten Feld beantwortet hat.
4. **Der wichtigste Strukturbefund:** Ein Angebot mit mehreren Zeilen ist zugleich Preisliste und Paket. Daraus entstehen B3, B5, B16 und U6. Der zweite ist das doppelte Gegenstandsmodell (Vorlagen im Blatt, Objekte in der Welt): B6 und B8 entstehen dort, wo ein Pfad nur eine Seite liest.
5. **Für E, G und J gilt:** Der Profil-Schnappschuss am Objekt, die eine Buchungsgrenze und die reinen Progressionsfunktionen tragen. Vor Fachplan G §5 (Unikatmerkmale) sollte die Ausrüstung an einer Stelle aus dem Profil gebaut werden; heute geschieht das an sechs Stellen (S3).

---

## 1. Prüfumfang und Methode

| | |
|---|---|
| Fester Commit | `eddeb001`. Remote-HEADs bei Beginn und vor der Veröffentlichung geprüft: Entwicklungsbranch beide Male `eddeb001`. `main` ist während der Arbeit von `3724ab2c` auf `bad116f4` vorgerückt (Fachplan F, Review Dungeons und Quests, Registerpflege); dieser Bericht setzt darauf auf und ändert davon nichts. |
| Gelesen | Arbeitsweise, Projektstand, Kanon §2/§5/§8, Fable-Review .279, Fachplan E (Kurzfassung, A7, B2–B4, C1–C5), Fachplan G §5–§6, Register PROG-03/10, HANDEL-03–07, Forschung F §4.2. |
| Code | Drei parallele Teilprüfungen (Geld und Handel; Gegenstände und Besitz; Progression) mit vollständiger Lektüre der Fachmodule und der betroffenen Funktionen in `world.js`, `commands.js`, `engine.js`, `combat.js`, `guild.js`. Jeden dort gemeldeten Fehler habe ich am festen Commit erneut ausgeführt und im Code nachgelesen. Eigene Lektüre: `economy.js`, `progression.js`, `state.js`, `items.js` (Profil, Rang, Wert), `loot.js`, `surrender.js`, `completeContract`, Ausrüsten von Spieler und Begleiter. |
| Ausgeführt | 46 kleine Offline-Proben über die Produktpfade (Host-Pfad mit geskriptetem Planner und Extractor, `applyWorld`, `resolveCommands`, `nativePay`, `lootEvents`). Ausgangszustände stammen aus Fixtures des Produkts (natürliche Läufe Batch 20 und 26, User21, User22). Dazu 248 vorhandene Einzeltests aus 22 Dateien der betroffenen Module (Finanzen, Handels-HUD, Ausrüstung, Beute, Objekte, Wachstum), 248/248. |
| Natürliche Belege | Archivierte Läufe in `testrun_10b` ab .222: 323 verschiedene erzählte Antworten mit Extraktion ([`natur/ablehnungen.py`](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/natur/ablehnungen.py)). |
| Abgrenzung | Der parallele Review Dungeons und Quests nennt die Abgabe (dort G3) und die einmalige Beute (dort G9) ebenfalls als Besitzstand; sein Risiko R4 (keine Beute nach verhandeltem Kampfende) wurde hier nicht erneut geprüft. Fachplan F wurde nur für die Einordnung von T5, T6 und T8 gelesen. |
| Nicht ausgeführt | Vollständige Node-Suite, Replay-Korpus, SillyTavern-Smokes, Kampagnen, Simulationsserien, Providerrequests. |
| Grenzen | Die Proben verwenden gebaute Planner- und Extractor-Antworten. Wie oft ein echtes Modell die jeweilige Form liefert, zeigen sie nicht; wo natürliche Belege vorliegen, sind sie genannt. Handeingriffe in Zustände nennt das README des Belegordners. Geprüft wurde nur der unterstützte Pfad (Runtime V4, Planner, Ruleset 2); Altpfade sind in S9 gesammelt. |

**Hinweis zu den Zahlen aus Forschung F §4.2:** Die dortige Zählung entdoppelt je Lauf. Die OpenRouter-Serien teilen aber gemeinsame Anfänge. Über alle Läufe nach Antworttext entdoppelt sind es 20 statt 55 `offer`, 7 statt 22 `bid` und 7 statt 17 `coin.gift`. Die Anteile bleiben ähnlich, die absoluten Zahlen sind kleiner.

---

## 2. Besonders gut gelöste Produktpfade

| | Was | Warum es als Muster für E, G und J taugt |
|---|---|---|
| M1 | **Eine Buchungsgrenze für Kauf und Verkauf** (`v4/trade.js:442` `bookPurchase`, `:570` `bookSale`). | Jeder Aufrufer (Text, HUD, Vorabzustimmung) endet hier. Die Funktion liest das Angebot neu, rechnet den Preis neu, prüft Bindung, Münzen und Bestand und bucht erst dann alles zusammen. Das gezeigte Objekt wird bewegt, nicht neu erzeugt. Keine Probe hat einen halb gebuchten Zustand erzeugt. |
| M2 | **Ein Entwurf für Vorschau, Senden und Nachprüfung** (`trade_input.js:51` `tradeDraft`). | Rein, ohne Zustand; das HUD kann nichts versprechen, was die Ausführung ablehnt. |
| M3 | **Zahlungskarte mit Schnappschuss** (`v4/native_pay.js:28–50`, `v4/domain.js:322–333`). | Kein Modellaufruf, zahlt genau einmal, und der Fold hält an, wenn die Geschichte davor verändert wurde. |
| M4 | **Vier ausdrückliche Belegzustände** (`v4/finance_evidence.js` `moneyLiteral`, `priceEvidence`). | Nur „verified“ bewegt Geld. Die Schwäche liegt im Zahlenleser darunter (B2), nicht in der Struktur. |
| M5 | **Abgeleiteter Inventarspiegel mit Invariante** (`v4/domain.js:95` `mirror`, `validate.js:154–159`). | Eine Wahrheit (das Objekt), eine Projektion (das Blatt), eine Prüfung. Die Invariante hat B13 gefunden. |
| M6 | **Profil-Schnappschuss am Objekt** (`v4/items.js` `itemTraits`, `profileOf`). | Werte, Rang und Richtwert stehen bei der Entstehung fest und wandern durch Teilen, Kauf und Übergabe mit. Das ist die Form, die Fachplan E C3 und G §5.1 voraussetzen. |
| M7 | **Ausrüsten als Schnappschuss mit Rückverweis** (`v4/commands.js:1835–1904`). | Das getragene Stück zeigt auf sein Objekt, von einem Stapel wird genau eine Einheit abgeteilt. Alle Zyklen aus Anlegen, Ablegen, Tauschen und Fallenlassen blieben verlustfrei. |
| M8 | **Kapitulation benutzt die gewöhnlichen Handler auf einer Kopie** (`v4/commands.js:2298` `surrenderTransfers`). | Alles oder nichts, ohne eigenen Besitzwechselcode. |
| M9 | **Beute und Sonderbelohnung mit festen Schlüsseln** (`v4/loot.js`, `v4/special_rewards.js`). | Ziehungen hängen an Kampf und Gegner, `looted` und die Objektkennung verhindern die zweite Buchung. Swipe und Neufalten sind ohne Zusatzarbeit korrekt. |
| M10 | **Eine XP-Funktion für Spieler und NPCs** (`progression.js:36` `awardXp`, `:75` `splitPool`, `npcgen.js:64` `distributeFreePoints`). | Rein, nur Ereignisse, Übertrag in der Schleife. Ein gewachsener und ein frisch erzeugter NPC desselben Levels haben dieselben Werte. Keine XP entsteht durch Rundung. |
| M11 | **Ein Kampfende** (`combat.js:1622` `endEncounterEvents`) und **Proficiency mit Schlüssel** (`skill.progress` trägt `from`, `to` und `key`). | Eine Stelle für alle Belohnungen eines Kampfes; je Kämpfer, Skill und Kampf höchstens einmal. |
| M12 | **Lernabschluss auf einer privaten Kopie** (`v4/growth.js:526` `grant`, `:551` `finalizeGrowth`; `skills.js:239` `learnSkill` als einziger Schreiber von `skill.learned`). | Der Skill Stone wird im selben Stapel verbraucht, in dem der Skill entsteht. Ein bekannter Skill und ein zu hoher Rang werden abgelehnt. |
| M13 | **Die Abgabe in einer Funktion** (`v4/guild.js:558` `completeContract`). | Bereitschaft, Verbrauch, Auszahlung, XP-Teilung und Abrechnung stehen in fester Reihenfolge an einer Stelle. |
| M14 | **Jedes Ereignis wirkt sofort** (`emit` in `world.js:357`, `commands.js`, `engine.js`). | Der nächste Schritt liest den neuen Stand. Der Verdacht veralteter Absolutwerte in `coin.changed` und `xp.changed` hat sich in keinem Pfad bestätigt. |
| M15 | **Reducer, die Unmögliches ablehnen** (`state.js`: `skill.evolved`, `class.evolved`, `passive.gained`) und **geprüfte Schreibrechte je Delta** (`v4/ownership.js`). | Ein Fehler in einem neuen Pfad wird laut, nicht still. |

---

## 3. Tatsächlich bestätigte Fehler

Alle Fehler sind am festen Commit mit einer Probe reproduziert. Der Pfad jeder Probe steht relativ zum [Belegordner](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/README.md).

### 3.1 Geld oder Besitz gegen die Absicht des Spielers

**B1 – Nehmen und Benutzen in einer Nachricht verbraucht das Ding ohne Wirkung. [kurzfristig]**

- **Stelle:** `src/v4/world.js:2462–2475` (bedingtes `use` nach der Antwort) gegen den direkten Pfad `src/v4/commands.js:1300–1370`.
- **Ursache:** Der bedingte Pfad kennt nur „verbrauchen“. Heilwirkung, Skill Stone und Return Stone bucht allein der direkte Handler.
- **Wirkung:** „I take the healing potion from the shelf and drink it“: Der Trank wird verbraucht, HP bleiben 20. Im Folgezug getrunken heilt derselbe Trank 30 HP. Ein Skill Stone wird als erledigt gemeldet (`cmd.completed ok`), gelernt wird nichts; als `resource` gemeldet, wird er dabei verbraucht.
- **Empfehlung:** Den bedingten Pfad denselben Benutzen-Handler aufrufen lassen (S2).
- **Beleg:** `p_nehmen_und_trinken.mjs` (HP 20 → 20 gegen 20 → 50), `progression/p05_stone_take_use.mjs`.

**B2 – Bruchteile und Tausender werden falsch gelesen, und der richtige Betrag des Extractors wird überschrieben. [kurzfristig]**

- **Stelle:** `src/economy.js:162` sperrt „half“ nur für `.cp`; `moneyLiteral` und `priceEvidence` (`v4/finance_evidence.js:183–218`) lesen `.sums` ohne diese Sperre. `numberOf` (`economy.js:54`) addiert durch Komma getrennte Zifferngruppen.
- **Wirkung:** „half a silver“ ergibt 10 statt 5 cp, „Half a gold“ 100 statt 50, „1,200 copper“ 201, „2.5 silver“ 50. Als Angebot, Gebot und Geschenk wird der falsche Wert mit `amount.corrected` gebucht, obwohl der Extractor den richtigen meldet. Ein Verkauf an ein Gebot „Half a gold for all fourteen“ bringt 100 statt 50 cp.
- **Gegenprobe:** „I pay Tam half a silver“ mit Planner-Betrag 5 wird abgelehnt, mit Betrag 10 entsteht eine Karte über 10 cp. Der Spieler kann so nie 5 cp zahlen.
- **Empfehlung:** Die Sperre für Bruchwörter und nicht lesbare Zahlen in den einen Leser legen, den alle Pfade benutzen; ein solcher Betrag ist „incomplete“, kein korrigierter Wert.
- **Beleg:** `geld/p01_half_silver.mjs`.

**B3 – Eine Zahlung oder Zusage ohne genannte Ware kauft jede Zeile der Preisliste. [kurzfristig; Regel braucht eine kurze Entscheidung]**

- **Stelle:** `src/v4/commands.js:1452–1455` (Zahlen an jemanden mit offenem Angebot ist Annehmen, `lines: null`), `src/v4/trade.js:196–199` (`pickLines`: ohne Zeilen alle Zeilen), `trade.js:91` (`selectionWhy` schweigt, wenn keine Ware genannt ist).
- **Wirkung:** Am natürlichen Zustand aus Batch 20 (Schmied mit fünf Zeilen: drei Langschwerter verschiedener Qualität, Brustplatte, Kettenhemd) buchen „I pay the smith.“, „Good. I pay him.“ und „Deal, I'll take it.“ alle fünf Stücke für 616 cp. Ein Trinkgeld von 5 cp braucht dagegen eine Karte und `#pay`.
- **Gegenprobe:** „I pay the smith for the common longsword.“ bucht nur diese Zeile, 80 cp.
- **Empfehlung:** Bei mehr als einer Zeile ohne genannte Ware nachfragen. Zu entscheiden ist nur, ob es echte Pakete gibt, die ohne Nennung als Ganzes gelten sollen.
- **Beleg:** `geld/p09_pay_whole_offer.mjs`.

**B4 – Ein Fürwort überstimmt die ausdrückliche Verkaufsmenge. [kurzfristig]**

- **Stelle:** `src/v4/commands.js:1501` und wortgleich `:2117`: `whole` gilt, sobald „all“, „every“, „the lot“, „the whole“ oder „them“ im Zitat steht.
- **Wirkung:** „I sell two of them to the smith and keep the rest.“ (Befehl `qty: 2`) verkauft alle 14 Platten für 56 cp. „I sell him two plates. I need them gone.“ ebenso.
- **Gegenprobe:** „I sell the smith two plates.“ bucht nichts und fragt nach dem Preis.
- **Empfehlung:** Eine genannte Menge geht vor; das Wortmuster nur ohne `qty` werten.
- **Beleg:** `geld/p04_sell_qty.mjs`.

**B5 – Ein Angebot schließt als Ganzes, auch wenn nur eine Zeile gekauft oder neu bepreist wird. [kurzfristig]**

- **Stelle:** `src/v4/trade.js:508` (`offer.closed accepted` nach jedem Kauf), `src/v4/world.js:4051–4053` (ein neuer Preis für einen Artikel schließt das ganze alte Angebot).
- **Wirkung:**
  - Zwei Kaufbefehle auf ein Angebot mit Brot und Käse: Das Brot wird gekauft, der Käse endet mit „there is no such open offer“.
  - Ein Kauf einer von drei Positionen im Handels-HUD leert die Händlerliste.
  - „One copper for the loaf of bread“ nach einer Liste mit drei Waren entfernt Käse und Honig; „I buy the wedge of cheese.“ kennt danach keinen Preis.
  - Zwei Vorabzustimmungen mit Preisgrenze: Meldet der Extractor beide Preise in einem `offer`, wird nur eine Ware gekauft und die andere mit „the seller named no binding total“ abgelehnt, obwohl die Antwort ihn nennt. Meldet er zwei `offer`, werden beide gekauft.
- **Empfehlung:** Den Status an der Zeile führen (S4). Das Ergebnis darf nicht davon abhängen, wie der Extractor Zeilen gruppiert.
- **Beleg:** `geld/p02_partial_offer.mjs`, `p03_advance_two.mjs`, `p12_reprice_drops_lines.mjs`, `p13_hud_partial.mjs`. Registerbezug: HANDEL-05 („Rest eines Angebots“).

**B6 – Gekaufte, geschenkte oder aufgehobene Pfeile sind keine Munition. [kurzfristig]**

- **Stelle:** `src/combat.js:55–59` (`ammoOf`) und `src/engine.js:298–302` zählen nur die Vorlage `standard_arrow` im Blatt. Kauf und Fund erzeugen Weltobjekte (`trade.js:496`, `world.js:3716`).
- **Wirkung:** Alaric kauft beim Bogner einen Bogen (das Sortiment kommt von der Engine, `items.js:417`) und hält 20 Pfeile: „Alaric has 0 arrow(s); Bow Shot needs 1“.
- **Empfehlung:** Munition über dieselbe Abfrage zählen und verbrauchen, die Handel und Lieferung benutzen (`heldUnits`).
- **Beleg:** `gegenstaende/p16_arrows.mjs`.

**B7 – Erbeutete Ausrüstung einer Person bekommt den Rang ihres Trägers. [kurzfristig mit E1; sonst später]**

- **Stelle:** `src/v4/loot.js:125–129` (`rank = generated.rank || rankOf(level)`), `:222–225` (`gearTraits` setzt Qualität `common`), Wert über `items.js:300–301`.
- **Wirkung:** Ein Abenteurer auf Level 16 trägt heute das F-Starterkit (ATK 6). Seine Beute heißt „E-Rank Starter Longsword“, hat ATK 6 und einen Richtwert von 200 cp statt 48 cp; die Rüstung 112 statt 64 cp. Ein F-Alaric darf das Schwert nicht führen. Das widerspricht dem Kanon („Ein Gegenstand besitzt seinen eigenen Rang“).
- **Gegenrichtung:** `generated.rank` wird nur bei der Erzeugung geschrieben. Ein von Level 4 auf 15 gewachsener Begleiter behält `F` (`progression/p06_npc_growth.mjs`).
- **Empfehlung:** Rang, Qualität und Herkunft am getragenen Stück führen und bei der Beute übernehmen (S3). Fachplan E (E1, N1) gibt E-Personen künftig E-Ausrüstung; arme und ehemalige Kämpfer behalten dort F-Stücke und wären weiter falsch eingestuft.
- **Beleg:** `p_loot_rang.mjs`, unabhängig bestätigt durch `gegenstaende/p09_loot_rank.mjs`.

**B8 – Was ein getöteter NPC als Objekt hält, ist für den Spieler nicht nehmbar. [kurzfristig]**

- **Stelle:** `src/v4/loot.js:123–135` nimmt nur Blattwerte (Ausrüstung, Vorlagen, Börse). `src/v4/commands.js:1212` lehnt TAKE ab, weil ein Halter eingetragen ist; `present()` (`:171`) kennt Tote nicht, deshalb greift auch die Übergabebitte nicht.
- **Wirkung:** Nach dem Kampf hält der tote Bandit weiter das gestohlene Kontobuch: „CANNOT TAKE — the bandit holds stolen ledger; the bandit would have to give it.“ Das gilt für jeden Schlüssel, Brief oder Gegenstand, den die Geschichte einer Person gegeben hat.
- **Gegenprobe:** Ein `object.move` des Extractors von derselben Leiche zu Alaric wird gebucht. Derselbe Vorgang hängt also vom Pfad ab.
- **Empfehlung:** Ein toter Halter ist kein Halter: TAKE wie von einem Ort behandeln.
- **Beleg:** `gegenstaende/p03_dead_holder.mjs`.

### 3.2 Progression und Lernen

**B9 – Training zählt nie für die Spielweise. [später; vor E4/E6]**

- **Stelle:** `src/v4/feats.js:74–81`. Der Filter liest `e.d.minutes` und `e.d.day`; `growth.session` trägt aber `parts: [{day, minutes}]` (`growth.js:350, 417, 462`).
- **Wirkung:** Der Zweig läuft nie. `career.style` und damit die Richtungen der Klassenentwicklung (`class_growth.js:39–63`) entstehen nur aus Kämpfen. Kein Test deckt den Zweig ab.
- **Beleg:** `progression/p03_learning.mjs` (`developmentFeats(...) -> []`, `career.style: null` nach drei Trainingszügen).

**B10 – Ein Lernziel aus einem Handbuch kann unabschließbar werden, und kein Ziel lässt sich aufgeben. [später]**

- **Stelle:** `src/v4/growth.js:297–300` (`sourceMissing`), `:380–381`, `:405–408` (an die Objektkennung gebunden), `:410`/`:455` (höchstens drei Ziele). `growth.closed` entsteht nur beim Abschluss.
- **Wirkung:** Verlässt das gebundene Handbuch seine Hände, wird ein zweites gleiches Exemplar abgelehnt. Ein Lehrer füllt den Fortschritt auf 100/100, der Abschluss wird aber in jedem Zug verweigert, und das Ziel belegt dauerhaft einen der drei Plätze.
- **Einordnung:** Die Regel „Handbuch in der Hand“ ist beabsichtigt (9C-2b). Der Fehler ist die Sackgasse.
- **Empfehlung:** Ein gleiches Exemplar oder ein zugesagter Lehrer derselben Technik genügt für den Abschluss; ein Ziel kann aufgegeben werden.
- **Beleg:** `progression/p08_stuck_goal.mjs`.

**B11 – „Ich trainiere weiter“ lässt Zeit vergehen, ohne zu lernen. [später, klein]**

- **Stelle:** Die Weiche `src/v4/commands.js:1049` verlangt `c.learn`, `c.teacher` oder `c.material`. Der Rückfall auf das eine offene Ziel und die Rückfrage (`growth.js:334–339`) sind dahinter unerreichbar.
- **Wirkung:** Zwei Stunden vergehen, der Fortschritt bleibt 20/100, keine Frage. Mit `learn: 'learn.1'` ergibt derselbe Zug 40/100.
- **Beleg:** `progression/p03_learning.mjs`.

**B12 – `#assign` im Kampf wird gebucht, wirkt in diesem Kampf nicht und sagt das nicht. [später, klein]**

- **Stelle:** `src/commands.js:478–500` ohne Kampfprüfung; der Kampf rechnet mit dem Schnappschuss aus `src/combat.js:31–52`.
- **Wirkung:** Das Blatt zeigt VIT 9 und 105 HP, der Kampf rechnet weiter mit 90 HP und STR 6. Es geht kein Punkt verloren.
- **Empfehlung:** Den Schnappschuss wie beim Ausrüsten auffrischen (`refreshCombatGear`) oder die Meldung ergänzen.
- **Beleg:** `progression/p02_assign_midfight.mjs`.

### 3.3 Stapel, Mengen und Identität

**B13 – Ein Objekt mit Menge 0 wird gebucht. [kurzfristig, klein]**

- **Stelle:** Schema `object.new.qty` erlaubt 0; `src/v4/world.js:3716` übernimmt `d.qty ?? 1`.
- **Wirkung:** Alaric hält ein Objekt, das im Inventar fehlt, im Katalog ohne Menge steht und sich „verbrauchen“ lässt. Die Invariante des Produkts schlägt an.
- **Beleg:** `gegenstaende/p05_take_paths.mjs` (c), `p05b_validate.mjs`.

**B14 – Beutestapel zerfallen, sobald der erste Stapel seinen Besitzer wechselt. [später]**

- **Stelle:** `src/v4/loot.js:158–166`. Gestapelt wird auf eine feste Grundkennung. Ist dieses Objekt nicht mehr seins, entsteht nach jedem Kampf ein eigenes Objekt. Geteilte und zurückerhaltene Mengen werden nirgends zusammengeführt (`v4/domain.js:161–186`).
- **Wirkung:** Mengen bleiben erhalten, aber Verkauf und Gebot brauchen eine Zeile je Bruchstück.
- **Natürlicher Beleg:** Im aufgezeichneten Lauf Batch 26 liegt „F-Rank Feral Marsh Cat Claw“ in drei Objekten (×1, ×3, ×2).
- **Beleg:** `gegenstaende/p02_loot_stacks.mjs`, `p13_split_no_merge.mjs`.

**B15 – Der Rückfall für TAKE übernimmt den Freitext des Planners und ignoriert die Menge. [später, klein]**

- **Stelle:** `src/v4/world.js:2364–2370`.
- **Wirkung:** TAKE `{new: "three horseshoe nails"}, qty 3` mit bloßer Bestätigung des Extractors bucht ein Objekt „three horseshoe nails“ ×1.
- **Beleg:** `gegenstaende/p05_take_paths.mjs` (b).

**B16 – Der Textpfad vervielfacht ein Einzellos ohne Grenze. [später]**

- **Stelle:** `src/v4/trade.js:182–188` (`linePrice`) gegen `:336–344` (`purchaseQuantityLimit`, nur vom HUD benutzt).
- **Wirkung:** „My last flask of lamp oil. Three copper.“: Das HUD begrenzt auf 1, der Textbefehl `qty: 10` kauft zehn Flaschen für 30 cp.
- **Beleg:** `geld/p05_lot_multiple.mjs`.

### 3.4 Zu strenge Schutzregeln

Jede dieser Regeln lehnt eine Handlung ab, die die Antwort eindeutig zeigt.

| | Regel | Stelle | Abgelehnt | Gegenprobe |
|---|---|---|---|---|
| U1 | Lohn gilt als Verkaufserlös, wenn sein Grund ein Wort eines getragenen Gegenstands enthält. **[kurzfristig]** | `world.js:3053–3056` (`unsold`) | „payment for clearing the crystal beetle nest“, solange er Chitinplatten des Käfers trägt; „payment for holding the hooded lantern steady“ | „reward for clearing …“ und „payment for clearing the nest“ zahlen. `geld/p15_wage_vs_loot.mjs` |
| U2 | Zeitwörter irgendwo im Satz machen eine Übergabe zum Versprechen. **[kurzfristig]** | `world.js:3018` (gleiches Muster `:2189`) | „‚This will pay for your trouble,‘ Tam says, and presses five copper into his hand.“; „Tam, who already gave him directions …, presses five copper …“ | Ohne diese Wörter +5. `geld/p07_overprotect_gift.mjs` |
| U3 | Anrede und „for less“ in der Zustimmung. **[später]** | `trade.js:101–108`, `:123` | „Yes, Sir. I'll take the flask.“ („counterparty Sir is not Tam“), „Thanks, Master Tam. I buy the flask.“, „I won't find it for less anywhere, so yes, I buy the flask.“ | „Deal. I'll take it.“ kauft. `geld/p06_overprotect_accept.mjs` |
| U4 | Die eigene Preisgrenze fällt weg, wenn ihre Worte zweimal in der Nachricht stehen. **[später]** | `finance_evidence.js:419`, `:38` | „Five copper? Fine. I buy a flask of lamp oil for at most five copper.“ ergibt keine Grenze. | Einmal genannt: Grenze 5. `geld/p07_overprotect_gift.mjs`, `geld/p16_unproven_limit.mjs` |
| U5 | Ein zweites Ding mit einem Namen, den er schon trägt, kann er nicht aufheben. **[später]** | `world.js:3678–3691`, `:4346` (`namedLocalObjects` zählt sein eigenes Gepäck mit) | Zweiter „room key“ am Boden | Mit Behälterangabe `in` wird gebucht. `gegenstaende/p05_take_paths.mjs` (a) |
| U6 | Ein Händler kann nichts verschenken, das wie eine Ware eines offenen Angebots heißt; Angebote laufen nie ab. **[später]** | `world.js:3786`, `trade.js:376–392`; kein Ablauf in `trade.js:282–298` | Geschenkter „belt“ bei einem rund 150 Nachrichten alten Angebot; ein 30 Spieltage altes Gebot wird noch angenommen | „whetstone“ wird übergeben. `gegenstaende/p12_gift_of_ware.mjs`, `geld/p08_offer_expiry.mjs` |
| U7 | Der Knopf „Aufheben“ lehnt ab, sobald eine Person ohne Partybezug anwesend ist; der Textpfad bucht denselben Gegenstand sofort. **[später]** | `native_actions.js:44–51, 91` gegen `commands.js:1213–1233` | „A trader is here … Nothing was taken.“ | `gegenstaende/p14_take_hud_vs_planner.mjs` |

Zwei Regeln sind beabsichtigt, aber ihre Meldung führt in die Irre:

- **Getragene Ausrüstung:** DROP legt sie zuerst ab; GIVE und SELL melden „he does not hold …“ (`commands.js:1261`, `:1493`). Die Ablehnung selbst hält ein Test fest. `gegenstaende/p15_worn_give_vs_drop.mjs`.
- **`pc_inventory`:** Ein Gegenstand kommt nur über einen TAKE des Planners in sein Gepäck. Natürlich: „I take the key and go up to the end room, then sleep until morning.“ wurde als `go` und `activity` geplant, das `object.new` des Schlüssels abgelehnt (Batch 26 Nr. 174). Die Regel schützt die Spielerhoheit; der Verlust entsteht beim Planner.

### 3.5 Gleiche Vorgänge, verschieden behandelt

| | Unterschied | Stelle | Beleg |
|---|---|---|---|
| I1 | **F-Waffenwerte hängen vom Aufrufer ab.** `itemProfile` rechnet mit dem Schalter `balance` die Tabelle 6/10/14/18/22, ohne ihn die alte Kurve. Markt, Fund und Belohnung setzen ihn; die Waffe eines NPC (`engine.js:606`) und Objekte ohne Schnappschuss (`commands.js:1856`) nicht. „fine sword“: ATK 14, Wert 140 cp gegen ATK 8, Wert 64 cp. Ob NPC-Waffen bewusst schwächer sind, ist eine Balancefrage; technisch steht derselbe Artikelname für zwei Wertetabellen. | `items.js:241, 286–291` | `p_profil_pfade.mjs` |
| I2 | **Die Börse eines Begleiters gilt beim Geschenk, nicht im Handel.** Ein Geschenk aus seiner Börse wird abgelehnt (`party_custody`). Verkauft Alaric ihm etwas, bekommt Alaric 20 cp, der Begleiter behält 85; kauft Alaric bei ihm, verschwinden die 5 cp. | `world.js:2177` gegen `bid`/`offerLines`, `trade.js` | `geld/p11_member_trade.mjs` |
| I3 | **Alltagsdinge bekommen Kampfwerte aus einem Wort ihres Namens.** „walking staff“, „fishing rod“, „curtain rod“: Waffe, MATK 10, 80 cp. „paring knife“, „smith's hammer“: ATK 10. Nur `equipment: false` vom Extractor verhindert das. Ein Hasenfell gilt als „food“. | `items.js:91–96, 277–292`, `:48–59` | `gegenstaende/p10_name_rules.mjs` |
| I4 | **Ein gewachsener Begleiter hat keine Signaturtechnik,** ein frisch erzeugter desselben Levels hat eine; sie entsteht nur bei der Erzeugung des Blatts. | `engine.js:462–475`, `progression.js:51–57` | `progression/p06_npc_growth.mjs` |
| I5 | **Zwei Vorlagen mit demselben Anzeigenamen** (`starter_longsword` ATK 6, `starter_longsword_r2` ATK 10; ebenso Stab und Dolch). Die Suche nach Namen liefert die alte. | `content/gear.json`, `items.js:31–35` | `gegenstaende/p10_name_rules.mjs` |
| I6 | **Der Party-Reiter zeigt die Rohkennung einer Signaturtechnik** („dyn.corin_s_guarded_heavy_slash P1“). | `party.js:531` | `progression/p10_small.mjs` |

### 3.6 Widerlegte Verdachtsfälle

| Verdacht | Ergebnis |
|---|---|
| Annehmen und Zahlen in einer Nachricht bucht doppelt | Nein, in allen drei Reihenfolgen 200 → 197. `geld/p14_accept_plus_pay.mjs` |
| Ein Angebot lässt sich zweimal annehmen; Börse überziehbar | Nein. `geld/p02_partial_offer.mjs`, `geld/p08_offer_expiry.mjs` |
| Veraltete Absolutwerte in `coin.changed` oder `xp.changed` innerhalb eines Zugs | Nein, jedes `emit` wirkt sofort (M14). |
| Nicht ganzzahlige XP; Verlust beim Teilen; falscher Übertrag | Nein: 0 von 16.060 Kombinationen, 2.400 Teilungen, Übertrag und Neufalten gleich. `progression/p07_refute.mjs` |
| Proficiency doppelt je Kampf; Schwellen um eins daneben | Nein. `progression/p01_fixture_xp.mjs`, `progression/p07_refute.mjs` |
| NPC-Statpunkte laufen auf oder werden negativ | Nein, `free_points` bleibt 0. `progression/p06_npc_growth.mjs` |
| Verlust oder Verdopplung beim Anlegen, Ablegen, Teilen | Nein, Invarianten nach jedem Schritt leer. `gegenstaende/p08_equip_cycle.mjs`, `p17_stack_profile.mjs` |
| Getragene Ausrüstung verkaufbar; Beute doppelt bei Swipe | Nein (vorhandene Tests `fix153`, `bossloot193`, `c664`). |
| Klassenentwicklung vor Level 15 oder zweimal | Nein. `progression/p09_class.mjs` |
| Skill Stone im direkten Pfad lernt nicht oder verbraucht nicht | Nein, genau einmal. `progression/p05_stone_take_use.mjs` |

Nur gelesen, nicht geprüft: `world.js:4257` (ein NPC mit offenem Angebot kann keine Strafe verhängen; mit U6 dauerhaft), `world.js:3069` (selbst genommene Münzen an einem Ort mit Enginezahlung desselben Tages), `guild.js:574–578` (sind alle eingetragenen Arbeiter tot, erhält niemand Quest-XP).

---

## 4. Konkrete Vereinfachungen und Wiederverwendungsmöglichkeiten

| | Heute | Stellen | Vorschlag | Behebt |
|---|---|---|---|---|
| S1 | **Toter Zweig und abweichender Altpfad in `coin.gift`.** Nach der frühen Rückkehr für `free` sind sechs Bedingungen tot. Der verbleibende Altpfad schreibt kein `transaction.completed` und bucht dieselbe Übergabe zweimal (+5, +5). | `world.js:2179–2215`; ebenso `const terms = true` (`:3969`) mit drei toten Zweigen | Den Altzweig entfernen; `giftFree` ist der eine Pfad. | `geld/p10_gift_legacy.mjs` |
| S2 | **„Eine Einheit benutzen“ steht sechsmal,** jede Fassung mit anderem Wirkungsumfang. | `commands.js:1354, 1368`; `engine.js:823`; `features.js:116`; `living.js:890`; `party.js:396`; `world.js:2472` | Eine Funktion `useItem(s, wer, objekt)` mit Wirkung und Verbrauch; alle Pfade rufen sie. | B1 |
| S3 | **Das Ausrüstungsstück wird an sechs Stellen aus Einzelfeldern gebaut,** jeweils mit anderer Feldauswahl. Rang, Qualität, Herkunft und künftige Merkmale gehen je nach Pfad verloren. Fachplan G §5.2 nennt dieselben Pfade als Voraussetzung für Unikate. | `commands.js:1857`; `party.js:273, 381, 407`; `loot.js:222`; `surrender.js:383`; `items.js:344` | Eine Funktion „Profil → getragenes Stück“ und zurück. | B7, I1; Vorarbeit für G §5 |
| S4 | **Ein Angebot ist die schließbare Einheit.** Preisliste und Paket sind nicht unterscheidbar. Die Zuordnung Kauf → Angebot und Verkauf → Gebot steht je zweimal, das Muster für „alles“ zweimal. | `trade.js:196–199, 508`; `commands.js:1464–1470` und `2105–2108`; `1497–1503` und `2110–2118` | Status je Zeile (offen, gekauft, ersetzt); eine Zuordnungsfunktion für beide Aufrufer. | B3, B5, B16, U6 |
| S5 | **Drei Münzleser und vier Zahlenleser** mit verschiedenem Wortschatz. `NUMBER_WORD` kennt „thirteen“, „fourteen“ und „sixty“ nicht, die `SMALL` kennt. | `economy.js:22` (`parseCoin`), `:102` (`coinEvidence`), `delta.js` (`postedCoin`); `numbersIn`, `numberRuns`, `trailingNumber`; `finance_evidence.js:143` | Ein Tokenizer mit einem Wortschatz; die anderen sind Sichten darauf. | B2 |
| S6 | **Typisierte Felder werden durch Wortmuster nachgeprüft.** `giftFree` verlangt bereits `phase: transferred` und `relation: independent` vom Extractor. Das Zeitwörter-Muster und der Wortvergleich `unsold` lesen dieselbe Frage ein zweites Mal aus dem Text. | `world.js:3010–3018`, `:3053` | Die Felder entscheiden; die Wortmuster entfallen. Das entspricht ENT-309. | U1, U2 |
| S7 | **`freeObjectId` existiert, wird aber fünfmal von Hand nachgebaut** und zweimal gar nicht geprüft (nur Altpfad betroffen). | `items.js:38`; `trade.js:482, 494`; `commands.js:178, 1869`; `delivery.js:261`; ungeprüft `commands.js:1249, 1276` | Überall `freeObjectId`. | Verlust einer Einheit bei zwei Teilabgaben in einer Nachricht, nur im Altpfad (`gegenstaende/p07_legacy_split.mjs`) |
| S8 | **Progressionshelfer mehrfach:** `after(state, events)` viermal, die Prüfung „sicherer Moment“ fünfmal, die Liste der Defensivwirkungen fünfmal, `rankOfLevel` neben `rankOf`, `rankBar` neben `rankRefusal`, `ROMAN`/`freeName` zweimal. | `growth.js:213`, `skill_growth.js:41, 47`, `passive_growth.js:29`, `runtime.js:610`, `class_growth.js:13`; `skills.js:69, 79, 334`; `skill_composer.js:11, 156`; `feats.js:46`; `engine.js:238` | Je ein Export. Vor E4/E6 und J, weil dort neue Wirkungsarten dazukommen. | – |
| S9 | **Altpfade nach der Entscheidung vom 30.11.** (keine Save-Pflicht vor der Beta): `rulesetOf(` an 181 Stellen in 27 Dateien, `cPath` an 95, der Schalter `balance`, Quest-XP in `delta.js:864–871`, `humanSheet` für Ruleset 1. Tote Inhaltswerte: `rules.proficiency.promotion_progress`, `rules.growth.lp_day_cap`, `rules.growth.guild_manual_cp` (gelesen wird nur `f_balance.*`). Gebotspreise je Zeile sind für neue Stände tot (beide Schreiber setzen `null`). | u. a. `trade.js:648–661`, `ui_trade.js:82, 91`, `skills.js:6–7` | Kein eigenes Paket. Beim Anfassen eines Moduls den Altzweig entfernen, soweit kein gültiger Mechaniktest ihn braucht. | Lesbarkeit, Testlast |
| S10 | Kleine Doppelungen: `cpText` und `present` in `commands.js:171–172` und `native_pay.js:15–16`; zwei verschiedene Funktionen `objectRef` (`world.js:3638`, `trade.js:514`); Rangfolge von Hand in `loot.js:19`; Vergleichstext „vs equipped“ zweimal. | | Bei Gelegenheit. | – |

---

## 5. Übergreifende technische Risiken

| | Risiko | Woran man es erkennt |
|---|---|---|
| T1 | **Wortmuster über Text setzen sich im Geldpfad fort** (V1 des Reviews .279). Neu belegt: `whole` (B4), Anrede und Rabatt (U3), Zeitwörter (U2), `unsold` (U1), `isLooseCoin` („silver“, „gold“, „a piece“ gelten als Münzen), Kampfwerte aus Namenswörtern (I3). Jedes Muster hatte einen Anlass; die Tests prüfen die Sätze, an denen es gebaut wurde. | Ablehnungen `coin_evidence`, `engine_booked`, „NOT AGREED“ in natürlichen Läufen. |
| T2 | **Zwei Gegenstandsmodelle und drei Münzdarstellungen.** Vorlagen im Blatt und Objekte in der Welt; Münzen als Zahl, als „Loose coin“-Objekt (Kapitulation) und ohne Empfänger (Kauf bei einem NPC). Jeder Leser muss beide Seiten kennen: Munition (B6) und Beute (B8) tun es nicht. Die Vereinheitlichung über `tradeObject` und `heldUnits` ist vorhanden, aber nicht überall benutzt. | Neue Mechaniken (Anfertigung, Material, Unikate) lesen nur eine Seite. |
| T3 | **Der Rang eines Gegenstands hat vier Quellen:** das Profil, der Name („E-Rank“ über `rankInName`), der gespeicherte Rang des Trägers (B7) und die Regel über das Level. `generated.rank` wird beim Aufstieg nicht nachgeführt. | Gleiche Stücke mit verschiedenem Rang im Gepäck. |
| T4 | **Die Gruppierung des Extractors entscheidet über das Ergebnis** (B5): ein `offer` mit zwei Zeilen oder zwei `offer` mit je einer. | „NOT BOUGHT … named no binding total“ nach einer Antwort, die den Preis nennt. |
| T5 | **Angebote und Gebote wachsen unbegrenzt** (U6), ebenso `pp_keys` (15 Schlüssel nach drei Gruppenkämpfen; nach `encounter.ended` nie mehr gebraucht) und `career.seen`. Das gehört zum Wachstumsschutz aus Fachplan F §3.7. **[Fachplan]** | Größe von `s.offers` in langen Kampagnen. |
| T6 | **Absolutwerte ohne Gegenprobe.** `coin.changed` trägt `value` und `delta`; gefaltet wird nur `value`. Wird eine frühere Nachricht gelöscht, bemerkt der Fold nichts: Nach dem Löschen der Registrierung bleibt die Börse bei 116 cp, die Mitgliedschaft ist weg (`geld/p17_absolute_value_fold.mjs`). Nur Zahlungskarten sind geschützt (M3). Innerhalb von Edit, Swipe und Regenerate tritt das nicht auf. | Abweichung zwischen der Summe der `delta` und dem Stand. |
| T7 | **Handel im natürlichen Spiel ist dünn belegt.** In 323 verschiedenen Antworten: 20 `offer` (9 abgelehnt: 4 Preis ohne Münzwort oder 0 cp, 5 Szenenbezug), 7 `bid` (3 abgelehnt), 7 `coin.gift` (keines gebucht: 3 Gildenzahlung, die die Engine selbst bucht, je 1 Wiederholung, Handelserlös, Szene, Schema), 4 `object.move` (2 korrekt geschützt). Im Schemafall schrieb der Extractor `phase: "recount"`; das ist ein Wert des Nachbarfelds `relation`. Kein natürlicher E-Lauf, Skill Stone und Sonderwaffen ungenutzt (ENT G11-A). | User23 und folgende. |
| T8 | **Die Handelslogik liegt im Funktionsrumpf von `applyWorld`** (`objectNew`, `objectMove`, `offer`, `bid`, `coinRefusal`, `giftFree` als Closures über rund 28 Variablen). Sie ist nur über den ganzen Weltschritt testbar. Das Teilen von `world.js` ist in Forschung F §7.3 eingeordnet. **[Fachplan]** | – |

---

## 6. Bereits durch Fachpläne abgedeckte Punkte

| Befund | Abdeckung | Was offen bleibt |
|---|---|---|
| B7, I1 (Rang und Werte erbeuteter und getragener NPC-Ausrüstung) | Fachplan E B4, Modul E1 (N1, O-D2-A), PARTY-07: E-Personen erhalten bei der Erzeugung E-Ausrüstung; Invariante „keine Beute- oder Wertvermehrung“. | Der Plan nennt die Rangvergabe in `loot.js` nicht. Ohne S3 bleiben arme oder ehemalige E-Personen mit F-Stücken falsch eingestuft. |
| Werte für D fallen auf oder unter E (allgemeine Formel: D fine ATK 21 gegen E 20, D superior 25 wie E, D exceptional 29 unter E 31; Richtwert D superior 500 cp unter E 650 cp; `p_profil_pfade.mjs`) | Fachplan E C1, PROG-13: explizite Tabelle je Rang, sonst verweigert die Profilauflösung. | Nichts; kein Handlungsbedarf vor einer D-Freigabe. |
| S3 (ein Ort für das getragene Stück) | Fachplan G §5.2 listet dieselben Pfade („verliert `trait`“, Probe FG03 rot). | G setzt die Vereinheitlichung voraus, plant sie aber je Pfad. Einmal vorab ist kleiner. |
| B9 (Training als Entwicklungsbeleg) | Fachplan E B2: Richtungen aus Skillnutzung, Taten und gebuchten Quellen; Forschung J nennt `career.style` als Ist. | Beide gehen davon aus, dass Lernquellen heute zählen. Sie zählen nicht. |
| I2 (Börse eines Begleiters im Handel), I4 (Signaturtechnik beim Wachsen) | Fachplan E E7 (Kauf aus eigenen Mitteln, Evolution nach denselben Regeln), PROG-10. | Zurückgestellt bis zu natürlicher C- und E-Erfahrung. I2 erzeugt bis dahin Münzen aus dem Nichts, wenn ein Begleiter kauft. |
| B5, B16 (Rest eines Angebots, Teilmengen) | HANDEL-05, teilweise umgesetzt, als Bedienwunsch geführt. | Dass ein Teilkauf den Rest löscht, ist dort nicht als Fehler vermerkt. |
| U3 (Rabattsperre, Zahlen ohne Verbliste) | HANDEL-07, zurückgestellt „nur bei Handelsreibung“. | Die Anrede-Ablehnung („Yes, Sir“) ist neu. |
| B3 (Kleinzahlung braucht Karte, Kauf nicht) | HANDEL-03 (Kleinzahlungen ohne zweite Bestätigung), gewünscht. | B3 ist die Gegenrichtung: zu viel ohne Bestätigung. |
| B10 (Lernziele), Lehrer | Fachplan G §6: „Lernen selbst: vorhandene Regeln“. | Das Aufgeben eines Ziels und das gleiche Exemplar sind nirgends geplant. |
| T1, S6 (typisierte Felder statt Wortmuster) | ENT-309 (FV5), bestätigt. | Der Geldpfad ist im Restauftrag bisher nicht genannt. |
| T5, T6, T8 (Speicherwachstum, Invarianten, `world.js`) | Fachplan F §3.7 (Wachstumsschutz) und §7 (Invarianten), Forschung F §7.3. | Ob die Invarianten aus F4 die Summe der `delta` gegen den Stand prüfen sollen, ist dort nicht festgelegt und wurde hier nicht geprüft. |

---

## 7. Empfehlung zur Behandlung

**Paket 1 – vor User23, klein und abgegrenzt (je Rot/Grün an den Proben):**

1. B1 über S2 (ein Benutzen-Handler).
2. B2 (Bruchteile und Tausender als unvollständig lesen).
3. B4 (genannte Menge geht vor).
4. B3 und B5 zusammen über den Zeilenstatus (S4). Dafür ist eine kurze Entscheidung nötig: Gilt ein mehrzeiliges Angebot ohne genannte Ware je als Paket?
5. B6 (Munition über `heldUnits`), B8 (toter Halter), B13 (Menge mindestens 1).
6. U1 und U2 über S6, zusammen mit S1.

Diese Punkte berühren weder Balance noch Vokabular des Planners oder Extractors.

**Paket 2 – mit dem Auftrag E1:** B7 und S3. Die Funktion „Profil → getragenes Stück“ einmal bauen; E1 (E-Erstausrüstung) und später G §5 (Unikatmerkmal) setzen darauf auf. I1 dabei nur sichtbar machen; ob NPC-Waffen die Markttabelle bekommen, ist eine Balanceentscheidung und nicht Teil dieses Pakets.

**Paket 3 – Lernen, vor E4/E6:** B9, B10, B11, dazu S8.

**Dort, wo ohnehin gearbeitet wird:** B12, B14–B16, U3–U7, I3–I6, S5, S7, S9, S10.

**Beobachten statt ändern:** T6 und T7. Für T7 genügt in User23 der Blick auf abgelehnte `offer`, `bid` und `coin.gift` und auf die Meldungen „NOT AGREED“ und „NOT BOUGHT“.

**Nicht empfohlen:** weitere Wortlisten für einzelne Sätze aus §3.4; ein Engine-Shop oder Preisdeckel als Antwort auf B3/B5; eine Neuordnung der beiden Gegenstandsmodelle vor der Beta. Die vorhandenen Vereinheitlicher reichen, wenn alle Leser sie benutzen.

**Nutzerentscheidungen mit unmittelbarem technischem Anlass:**

| | Frage | Anlass |
|---|---|---|
| 1 | Gilt ein mehrzeiliges Angebot ohne genannte Ware als Rückfrage oder als Paket? | B3 |
| 2 | Bucht der Handel mit einem Begleiter dessen Börse, oder bleibt der Handel mit Begleitern bis E7 gesperrt? | I2 |
| 3 | Darf ein Lernziel aufgegeben werden, und genügt ein gleiches Exemplar des Handbuchs? | B10 |

---

## Anhang: Belege und Reproduktion

[`AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/`](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/README.md) enthält die Proben. Jede läuft ohne Netz gegen einen Checkout des Produkts und ändert dort nichts:

```bash
cd geld && AVERETH_ENGINE=/pfad/zum/checkout/avereth-engine node p01_half_silver.mjs
```

---

<a name="bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression"></a>

## 8. GPT-Gegenreview und bestätigte Nutzerentscheidungen (01.12.2026)

Nutzer hat **WP1-B, WP2-A, WP3-B, WP4-A und GPT-WP-01–11 vollständig bestätigt**. Register [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Der ursprüngliche Fable-Bericht mit Proben und Bewertungen bleibt erhalten; bei abweichenden Vorschlägen gelten die folgenden bestätigten Präzisierungen. GPT hat den vollständigen Bericht, die Reproduktionsübersicht, ausgewählte Originalproben, relevante Register-/Kanonentscheidungen und Produktpfade (u. a. `world.js`, `commands.js`, `trade.js`, `economy.js`, `finance_evidence.js`, `items.js`, `loot.js`, `combat.js`, `engine.js`, `growth.js`, `feats.js`, `state.js`, `host.js`, `index.js`, `native_actions.js`, `domain.js`) auf `eddeb001` statisch geprüft. Fables 46 Proben und 248/248 Bestandstests sind berichtete, nicht von GPT erneut ausgeführte Ergebnisse. Kein eigener Node-/SillyTavern-Test, keine neue natürliche E-Stichprobe. B1–B13/B15/B16 im relevanten Codepfad nachvollziehbar; B14 Komfort-/Skalierungsproblem, kein belegter Mengenverlust. Die Buchungsgrenzen und reine Progressionsfunktionen bleiben Besitzstand. Bei B1 zusätzlich: `k.take` ist vorhanden, die spätere Auswahl sucht aber in allen erworbenen Objekten dieses Zuges per Namensähnlichkeit. Bei B6 `heldUnits` allein genügt nicht (heute PC und konkrete Referenz); Abfrage und Verbrauch pro wirklichem Besitzer über beide Darstellungen. B8: tatsächliche lokale Zugänglichkeit statt pauschal toten Halter ignorieren. I2 und B16 höher priorisiert; U4 als Autoritätsgrenze behandeln. U7 ist bewusst beschlossener Systemaktionsschutz, kein Bugfixauftrag. S6: typisierte Felder allein sind nicht hinreichender Zahlungsbeleg; ENT-309/314 erhalten. T6: aktuelle Host-Reproduktion erforderlich, nicht als bereits vollständig bestätigten aktuellen Revisionsfehler ausgeben. I1 bleibt Balancefrage; O-B1 und O-W1 unverändert offen/beobachten.

| Entscheidung | Bestätigter Inhalt | Register |
|---|---|---|
| WP1-B | Einzelangebote bzw. Alternativen einzeln auswählen und buchen; nur ein tatsächlich als Einheit vereinbartes Paket mit eindeutiger Gesamtpreisbindung darf durch eindeutige Paketannahme gemeinsam gekauft/verkauft werden. Unbestimmte Zustimmung zu einer Preisliste ohne eindeutige Auswahl klären, niemals als Kauf aller Positionen. Teilkauf und Neubepreisung lassen nicht betroffene Positionen und tatsächlich verbleibenden Bestand bestehen. Ein ausdrücklich gewähltes vollständiges Paket bleibt atomar; keine stillen Teilkäufe. Kein Engine-Shop. | [ENT-354](../ideenregister/REGISTER.md#ent-354) |
| WP2-A | Freiwillig vereinbarter Handel mit Begleitern muss aus deren tatsächlicher persönlicher Börse und konkretem Besitz genauso wie aus Alarics gebuchten Mitteln erfolgen. Beide Seiten, Bestand, Preis, Einwilligung und Ortsanwesenheit vor Buchung prüfen; kein Münzerzeugen, keine verschwundenen Zahlungen oder erfundene Ware, kein Überziehen. Dies korrigiert I2 kurzfristig; autonomes Einkaufen, NPC-Wachstum und Ausrüstungsausbau E7 bleiben gesondert. Bereits erworbene Partyansprüche und NPC-Autonomie unverändert. | [ENT-355](../ideenregister/REGISTER.md#ent-355) |
| WP3-B | Der Spieler kann ein aktives oder bereites Lernziel ausdrücklich aufgeben, den Platz freigeben und die historische Lernarbeit behalten, ohne automatischen Skillgewinn oder doppelte Wiederverwertung angesammelter Lernpunkte. Eine legitime tatsächlich gleichwertige Lernquelle kann die Bindung ersetzen: konkretes gehaltenes Handbuch mit gleicher Technik, Rang und erforderlichen Eigenschaften oder qualifizierter zustimmender Lehrer mit tatsächlicher Ausbildung. Namensgleichheit/Anwesenheit allein genügt nicht. Erneute Bindung und Abschluss in Events, normale Lernzeit, Voraussetzungen, Rang, LP-Grenzen, maximal drei aktive Ziele und Revisionsschutz erhalten. | [ENT-356](../ideenregister/REGISTER.md#ent-356) |
| WP4-A | Keine Attributverteilung im laufenden Kampf. #assign und gleichwertige UI-/Freitextwege lassen Punkte und aktuelle Werte bei Ablehnung unverändert und erklären, dass die Verteilung danach möglich ist. Außerhalb des Kampfes bestehende freie fünf Punkte pro Level, normale Verteilung und kein Ressourcenrefill; keine Änderung von Initiative, Kampfgeometrie oder Attributwerten. Pending-combat/Übergang gezielt prüfen, kein neues Pflichtturn-System. | [ENT-357](../ideenregister/REGISTER.md#ent-357) |
| GPT-WP-01 | B1/B15: konkreten vorausgehenden autorisierten TAKE-Schritt, bestätigte Gegenstands-ID und zulässige Menge statt Namensähnlichkeit binden. Wirkung und Verbrauch gemeinsam über vorhandene Fachhandler absichern; gewöhnliche Verbrauchsmittel, volle Ressourcen, Werkzeug, Skill Stone und Return Stone mit jeweiliger Autorität, Finalisierung und Reihenfolge. Keine Verwendung nach gescheitertem TAKE, hinter Halt oder als freie Kampfaktion. Keine automatische neue Modellabfrage. | [ENT-358](../ideenregister/REGISTER.md#ent-358) |
| GPT-WP-02 | B2/S5: gemeinsamer Zahlen-/Münzleser für Angebot, Gebot, Geschenk und Spielerzahlung. Eindeutige exakt ganzzahlige Umrechnung (half a silver = 5 cp, half a gold = 50 cp, 1,200 copper = 1200 cp, 2.5 silver = 25 cp) unterstützen; unklare, unvollständige oder nicht exakt darstellbare Beträge nicht buchen. Keine Rundung, neue Währungsuntereinheit oder ungeprüfte Übernahme einer Modellzahl. Bestehende Gesamtpreis- und Quellenprüfung erhalten. | [ENT-359](../ideenregister/REGISTER.md#ent-359) |
| GPT-WP-03 | B3–B5/B16: tatsächliche Auswahl, ausdrückliche Mengen, unabhängige Positionen vs. Gesamtpaket, gültige Gegenpartei, Ort, konkrete Ware, gebundener Preis, Bestand und Einwilligung für Text/HUD/Vorabzustimmung an einer abschließenden Buchungsgrenze prüfen. Pronomen darf ausdrückliche Teilmenge nicht überschreiben; echtes Gesamtgebot ohne Einzelpreise nicht willkürlich teilen. Einzelpositionen/Restbestände und gezielte Neubepreisung konsistent; Extraction-Gruppierung darf Ergebnis nicht ändern. Kein Erwerb über bestätigten Vorrat, kein stiller Teilkauf bei unteilbarem Paket. | [ENT-360](../ideenregister/REGISTER.md#ent-360) |
| GPT-WP-04 | U4: belegte Preisgrenzen auch bei wiederholtem Betrag im Satzkontext eindeutig binden. Ungeklärte oder widersprüchliche Evidenz zu ausdrücklich gesetzter Preisgrenze bedeutet keine unbeschränkte Zustimmung; wenn nicht bestimmbar, gezielt klären oder nicht buchen. Explizites max_cp/min_cp bleibt auch neben any_price bindend. Kein ungefragter Preiswechsel, keine automatische Wiederholung. | [ENT-361](../ideenregister/REGISTER.md#ent-361) |
| GPT-WP-05 | B6: Vorlagenmunition und tatsächliche Weltobjektstapel gemeinsam korrekt abfragen, nicht doppelt zählen; tatsächlichen Besitzer (PC/NPC/Begleiter), Profil und verfügbare Menge prüfen. Kampf, Welt-Skillnutzung, HUD und Trockenlauf der Angriffslegalität müssen dieselbe Quelle lesen. Nur gültige Attacke verbraucht richtige Munition genau einmal; kein Verbrauch bei Ablehnung, kein doppelter Abzug aus Inventarspiegel und Objekt. | [ENT-362](../ideenregister/REGISTER.md#ent-362) |
| GPT-WP-06 | B8: bestehende konkrete Gegenstände auf einer tatsächlich zugänglichen Leiche im belegten Ort über regulären TAKE zugänglich machen. Entfernung, Hindernis/Behälter, Questbindung, bereits erfolgte Plünderung und Besitz-/Objektidentität schützen; Tod allein macht fernes Objekt nicht frei erreichbar. Kein automatischer Zusatzloot, keine Neugenerierung oder zweite Gutschrift, keine Freigabe fremder lebender Besitzer. | [ENT-363](../ideenregister/REGISTER.md#ent-363) |
| GPT-WP-07 | B7/I1/I3/I5/S3: gemeinsames Profil für konkretes getragenes Stück und Rücküberführung; Rang, Qualität, Werte, Identität, Herkunft und besondere Eigenschaften bei Materialisierung, An-/Ablegen, Tausch, Übergabe, Loot und Reload/Revision erhalten. Rang des Trägers nie als Ersatz für Gegenstandsrang; kein automatisches Aufwerten beim Aufstieg, keine Neuvergabe bei Wiederkehr. Mit E1/ENT-107/170 und vor G §5, I1-Tabellenwahl als gesonderte Balancefrage, keine pauschale NPC-Waffenanhebung; D+ bleibt unfreigegeben. | [ENT-364](../ideenregister/REGISTER.md#ent-364) |
| GPT-WP-08 | U1/U2/T1/S6: konkrete zeitliche Übergabeevidenz und typisierte Meldung für Zahlung, Lohn, Geschenk und Handel gemeinsam prüfen. Satzwörter zu früheren Versprechen oder Gegenstandsnamen allein bestimmen keine Ablehnung; ebenso beweist ein Feld allein keine legitime Buchung. Echte Zahlung von Versprechen, Erinnerung, Verkaufserlös, bereits gebuchtem Gildenlohn und fremder Börse unterscheiden. Kein doppelter oder erfundener Zahlungseingang, keine zusätzlichen regulären Modellaufrufe und keine neuen pauschalen Wortlisten. ENT-309/314 erhalten. | [ENT-365](../ideenregister/REGISTER.md#ent-365) |
| GPT-WP-09 | B14: zuerst gleichwertige Stapel in Inventar/Handelsentwurf übersichtlich darstellen, einzelne IDs und tatsächliche Mengen auswählbar halten. Physisches Zusammenführen nur bei nachweislich übereinstimmenden mechanisch relevanten Eigenschaften einschließlich Rang, Profil, Herkunft soweit relevant, Questbindung, Erlösanspruch und Besitzer; keine Wert-/Mengenvermehrung, keine verlorene Herkunft oder Referenz. Komfort später, nicht als Voraussetzung für dringende Handelskorrektur. | [ENT-366](../ideenregister/REGISTER.md#ent-366) |
| GPT-WP-10 | T6: gezielte aktuelle Build-Gegenprobe über reale Host-/ST-Revisionswege mit Entfernen/Ändern früherer mechanischer Buchung und späteren abhängigen Buchungen; F0/F4a. Vor autoritativem Weiterbuchen inkonsistenten Verlauf zuverlässig erkennen. Keine blinde Umstellung absoluter Werte auf Deltas, keine stille Neubuchung oder Reinterpretation späterer abhängiger Handlungen. Bei bestätigtem Fehler eng begrenzten Integritätsschutz mit Revision/Reload und legitimen Folgeaktionen prüfen; F12/F6 nicht als Umgehung. Historische .277-Fixtureprobe ist Hinweis, kein vollständiger aktueller Hostnachweis. | [ENT-367](../ideenregister/REGISTER.md#ent-367) |
| GPT-WP-11 | U7: bewusst strengere System-TAKE-Grenzen .276 bleiben; Freitext kann Weltreaktion ermöglichen, keine Lockerung von Eigentum, Bedrohung oder Anwesenheit; ggf. klare Bedienhinweise. Reste nur paketbezogen vereinfachen, gemeinsame Mechanismen und sinnvolle Regressionen schützen, ENT-80/128 und Beta-Save-Regel erhalten. T5/T8 mit F nach gemessenem Bedarf und Erhalt mechanischer Historie; S1/S2/S3/S4/S5/S6/S7/S8/S9/S10 nicht als Großumbau. Keine unfreigegebene Balance, Engine-Shop, zweite Inventar-/Wirtschafts-Wahrheit, Kosten oder persönliche Freigabe. | [ENT-368](../ideenregister/REGISTER.md#ent-368) |

### Paketzuordnung und Übergabe an die bereits laufende .280-Arbeit

**Aktualisierter Remote-Stand bei Vorbereitung dieser Veröffentlichung:** .280 ist inzwischen als Produktcommit [`502b4c76`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) auf dem Entwicklungsbranch gepusht. Laut Commitbeschreibung R1–R4: Reise/PULSE/Begleiter, Namens-/Sprecherevidenz, Partyvergütung/Taktik/Zielwahl und kleinere UI-/Kontinuitätskorrekturen. Nutzer meldet, dass Claude gerade den .280-Abnahmebericht schreibt. Die .280-Änderungen in gemeinsam genutzten Produktmodulen (commands/world/engine/combat/party/knowledge) und ihren Regressionen sind beim Folgeauftrag zu berücksichtigen; aus dem Push allein folgt weder Abnahme noch Behebung eines konkreten Wirtschafts-/Dungeonbefunds. Keine unabhängige .280-Diffabnahme in dieser Dokumentationspflege. Der alte Fable-Bericht bleibt auf seiner gepinnten .279-Basis. Keine zusätzliche Produktimplementierung durch GPT, kein konkurrierender Auftrag. Zuerst tatsächlichen .280-Diff, Abnahmebericht und Fable-Restbefunde (einschließlich ENT-305–318 und ENT-344–353) abgleichen. Nur verbleibende Punkte beauftragen; kein ungeprüftes Erweitern des laufenden Abnahme-/Freeze-Schritts. Zusammenhängendes Stabilisierungspaket nach der .280-Abnahme, vor dem nächsten persönlichen Test, wenn die Befunde dort relevant sind. Die Paketzuordnung legt die fachliche Priorität fest, keine Buildnummer, Budget- oder Spielfreigabe. Gemeinsame Übergabedateien 03 und Forschungsindex bleiben bei dieser Veröffentlichung absichtlich unverändert, damit Claudes .280-Dokumentation nicht konkurrierend bearbeitet wird.

| Befund | Zielpaket / Behandlung |
|---|---|
| B1/B15/S2, B13 | Kurzfristig: bestätigter TAKE/ID/Menge, bedingter USE mit regulärer Wirkung/Verbrauch und echter Abhängigkeit; Nullmenge ablehnen, Mengen-/Identitätspfad und Chronologie schützen. Return Stone ENT-345/349; Skill Stone legitime Aktivierung/Finalisierung, volle Ressourcen und Werkzeug erhalten. D-/E-/F-Schnittstelle. |
| B2/S5, B3/B4/B5/B16/S4, U4, WP1-B | Kurzfristig zusammenhängendes Handelspaket: eindeutige Währung, Preisgrenze, Auswahl/Einzelposition/Paket/Restbestand und Vorrat, explizite Menge vor Pronomen. Gemeinsame Buchungsgrenze und Extraktionsgruppierung unabhängig. U3/U6 mitbehandeln, soweit direkt derselbe Pfad betroffen; kein beliebiger Zeitablauf oder neue Rabattsperre. |
| B6, B8 | Kurzfristig: Besitzer-Munition (Abfrage und Verbrauch im Kampf/Welt/HUD), konkret zugängliche Leichenobjekte; kein Scheingegenstand oder Zusatzloot. |
| U1/U2/S6/S1, I2/WP2-A | Kurzfristig: wirkliche unabhängige Zahlung, Quell- und Transaktionsevidenz; freiwilliger Begleiterhandel aus tatsächlichem Besitz und beiden Börsen. S1 nur sicher entbehrliche Altzweige, keine Wiederbelebung privater Quests oder Abschaffung noch benötigter Mechanik. |
| B7/I1/I3/I5/S3 | E1 und vor G §5/E5: vollständiges konkretes Ausrüstungsprofil über alle Besitzpfade. I1-Werttabellen nicht ungefragt angleichen; D-Tabelle bereits PROG-13. |
| B9–B12/WP3-B/WP4-A/S8 | Eigenes Lernpaket vor E4/E6 und J; tatsächliche Trainingsabschnitte, Fortsetzung, legitime alternative Quelle/Aufgabe, #assign außerhalb Kampf. B12 als kleiner eng integrierbarer Schutzfall auch früher möglich; kein neues Kampfsystem. |
| B14, U5, U7, I6 | B14 zunächst Gruppenanzeige, mechanische Gleichwertigkeit und Referenzschutz vor Zusammenführung. U5 legitime zweite gleichnamige Identität im F5-/Objektpfad. U7 bewusst bestehende Systemaktionsgrenze, nur klare Hinweise. I6 Skillname statt Roh-ID als UI-Komfort. |
| I4 | Mit E7 und tatsächlicher NPC-Entwicklung; keine automatische Signaturgewährung bei Aufstieg. |
| T6, T5, T8, S7–S10 | F0/F4a aktuelle Revisionsgegenprobe, bei bestätigtem aktuellen Integritätsfehler gezielte Schutzkorrektur vor betroffener Freigabe. F5 und F12/F6 Wachstum/Historie nach tatsächlichem Bedarf. Keine vollständige Neuarchitektur, keine ungeprüfte Legacy-/Beleglöschung. ENT-128 und ENT-353 bleiben. |
| T7 und Balancebeobachtungen | Natürliche Handels-/E-Erfahrung und tatsächliche Ablehnungen beobachten. Kein globaler Preisdeckel, keine neue Währungsuntereinheit, keine D+-Freigabe. |

**Fachplanverweise:** [C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Begleiterautorität/E7 · [D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Questgegenstände und tatsächliche Übergaben · [E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Bestandsstabilisierung, E1, Lernpaket, E7 · [F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) F0/F4a/F5/F12/F6 · [G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Unikate, Anfertigung, Lehrquellen, Händler · [I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Content-Schnittstelle · [J](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#wirtschaft-gegenstaende-progression-gegenreview-schnittstelle) Langzeitprogression (Forschung; kein eigenständiger neuer Fachplan). Diese Ergänzungen gelten zusammen mit den Dungeon-/Quest-Präzisierungen ENT-344–353.

**Abnahme und Nichtziele:** gezielte Rot/Grün-Proben auf tatsächlichem Kandidaten, Text/HUD/Vorabzustimmung und kombinierte Züge, tatsächlicher Kauf/Vorrat/Teilmenge/Paket/Neubepreisung, Preisgrenze trotz wiederholter Zahl, Schutz vor falscher Gegenpartei, echte Münzevidenz und doppelte/versprochene Zahlung, beide Begleiterbörsen/Bestand, TAKE/USE (gleiche Namen, gescheiterte Übernahme, volle Ressourcen, gewöhnlicher Trank, Werkzeug, Stones), Munition pro Besitzer und erreichbare vs. ferne Leiche, positive Objektmengen. E1/G: Profil- und Herkunftserhalt bei Besitzwechsel, keine automatische Aufwertung; Lernpaket: gleichwertige vs. ungeeignete Quellen, Aufgabe, legitime Fortsetzung, echte Trainingsbelege, #assign in/außer Kampf. F: aktuelle Host-Revision/Reload und abhängige Buchungen, kein stilles Deltarechnen. Einmalige normale Gesamtprüfung nach Paket, gezielte Hostfälle bei betroffener Schnittstelle; keine erneuten Vollserien oder Provideranfragen ohne gesonderte Freigabe. Weder frühere Dungeon-Präzisierungen noch bisherige F-P1/F-P4-, E-, G-, J- und Beta-Entscheidungen werden aufgehoben. Keine Produktänderung oder persönliche Testfreigabe durch diesen Commit.
