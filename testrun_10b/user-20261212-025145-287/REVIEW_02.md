# User28 – Zwischenreview 02 (12.12.2026)

**Laufender Run, Zwischenstopp wegen Handel; keine Produktänderung.** Selber Build/Seed wie Zwischenstand 01, Produktreferenz N10.1 d257bf64. Neu M97–M156, 30 Spielereingaben (26 turn.begun T44–69, 2 Statzuweisungen, 1 Journal, 1 CLARIFY ohne turn.begun). Kumulativ 157 Chatnachrichten M0–156, 78 Eingaben, 69 turn.begun, 142 Exportdatensätze, 1144 Events, alle 142 stimmen exakt mit Chat-Events überein. Alte 88 Datensätze byteinhaltlich unverändert, alter Chattext unverändert; Metadaten/extra teils aktualisiert. ST-Log kumulativ 163 Requests/Responses, alle stop (+68). Keine Doppelzählung. Level 10, 178 Gold; 3 neue gewonnene Kämpfe (2 Reedcats, 2 junge Wölfe), insgesamt 7 Kämpfe, 9 Gegner, 3 Questabschlüsse. Einzige neue coin.changed +150 G (28→178); beide gescheiterten Verkäufe ohne Buchung. Originalfeedback 02 separat byteidentisch archiviert.

## Wichtigster Befund U28-15: Verkauf blockiert durch alte Objekt-IDs
- M19/T10 ursprüngliche Wolfsbeute obj.loot.wolf.pelt.f und obj.loot.wolf.fang.f; M79/T35 an npc.exchange_buyer übertragen. M137/T62 neue Beute korrekt als obj.loot.wolf.pelt.f.enc_t61 (2) und obj.loot.wolf.fang.f.enc_t61 (3), holder pc.
- M151/T68 HUD-Bidanfrage 2 Reedcat Pelts, 5 Claws, 1 Fang, 2 Wolf Pelts, 3 Wolf Fangs. Planner/HUD seq 1–5 korrekte IDs, 5 sale decisions, pending no_price. M152 Harsk nennt bindend 42 G für alles. Extractor bid lines verwenden bei Wolfsbeute die alten IDs ohne .enc_t61. delta.rejected rule offer: a bid is for things Alaric holds ("obj.loot.wolf.pelt.f" is not his). Alle 5 Decisions expired, kein Angebot/HUD-Annehmen.
- M153 „42 sounds fair *i say and nod accepting the deal*“ → M154 SYSTEM CLARIFY, keine Buchung, kein turn.begun. M155/T69 erneute HUD-Anfrage mit 2 Reedcat Fangs, M156 45 G, identische falsche IDs und Reject; alle 5 Decisions expired. Nicht ein Preis-/Zustimmungsproblem, kein Defekt des Annahmebuttons selbst, sondern fehlendes gültiges Bid. Kein Besitz- oder Goldverlust.
- Letzter Extractor-Request enthält sowohl neue PC-Stacks als auch alte bei Harsk im OBJECTS-Kontext. Beide korrekt als unterschiedliche Besitzer ausgewiesen; Modell wählt trotzdem alte. src/v4/trade.js carriedTradeObjects (um L950) filtert PC-Besitz für Verkaufsobjekte; Schutz ist sachlich korrekt. Exakte World-Bid-Validierung und Object-Resolver noch durch Claude prüfen. Kein Abschalten des Eigentumsschutzes.
- Vorschlag: Bei HUD-Anfrage verbindliche Käufer-/Objekt-/Mengenwahl aus den tatsächlich offenen Sale-Decisions übernehmen; Extractor liefert verbindlichen Preis/Angebot. Bei klar eindeutiger Zuordnung alte falsche Referenz gegen tatsächlich ausgewählte PC-ID ersetzen, nur bei übereinstimmender Ware/Menge/Käufer und wirklichem Angebot. Bei echten Unklarheiten Nachfrage, kein automatisches Umverteilen fremder Gegenstände. Gleiche Logik für normale Freitextanfragen prüfen, keine Namens-Sonderfälle. Akzeptanz und Geldbuchung weiterhin getrennt. Dies ist ein konkreter Kandidat für nächsten gezielten Korrekturpatch; keine Beauftragung oder Umsetzung durch GPT.
- Fortsetzung ohne Patch möglich: nur Reedcat-Waren anbieten (kein Wolf im Lot); getrennt verkaufen ist ein möglicher Workaround, nicht getestet, keine Garantie. Originalbefund bleibt erhalten.

## Weitere Befunde (Fortsetzung der stabilen IDs)
| ID | Originalbefund | Bewertung |
|---|---|---|
| U28-16 | T46/M101–102 Tageswechsel neue Boardgenerierung; sichtbarer Abstand User send_date 04:32:07.256Z bis Antwort fertig 04:34:38.553Z ≈151s. Zwei Boardrequests im neuen Logabschnitt. | Performanceausreißer bestätigt als Gesamtlatenz (nicht nur Boardzeit). Nutzer toleriert aktuell. |
| U28-17 | T50 M109/110 GO scene, Reedbeds mehrere Minuten vom Ford entfernt; ferrywoman nicht mitgegangen, keine scene.left. T51/M111 present_at_start pc + ferrywoman; T53/M117 auch toter erster Reedcat. Beide Reedcats engine scene.entered MEDIUM, trotzdem laut Nutzer nicht im Active Scene HUD, Angriff möglich. | Zwei Aspekte: Szene-Presence/fehlende Abgänge und Active-Scene-Darstellung, verwandt U28-03 (hier Band vorhanden, daher nicht dieselbe Ursache nachgewiesen). NPC-Anwesenheit darf nicht allein von jeder Nichterwähnung abhängen; Narrator-Information über tatsächliches Verlassen/Weggehen nutzen. Browser nicht geprüft. |
| U28-18 | T49 M108 scene.moved at reed marshes unter loc.glassmere.umland, location realm.caelreth; später South Woods ebenfalls realm.caelreth. | Caelreth ist Königreich, kein Ort als Stadt. Umland wird unter Realm geführt, HUD zeigt nächsthöhere Einheit. Nutzerverwirrung berechtigt. Anzeige „Caelreth · Glassmere countryside · Reed Marshes“ sinnvoll, ohne neue Koordinaten-Engine. |
| U28-19 | T55 M123 „i remember the rumors and start traveling towardsthe sough of Glassmere to the forest there“ Planner GO loc.glassmere, nicht Wald, M124 tatsächlich Stadt; T56 M125 explizit South Gate/South Woods, M126 neue Wilderness. | Planner-Fehlauflösung, nicht primär Narrator. Tippfehler können beitragen, nicht nachgewiesen; keine exakte Richtungsroute erforderlich. Map als Zukunftsidee: bekannte Orte/Unterorte hierarchisch (nicht exakte geografische Positionen erfinden). |
| U28-20 | M122 Journal enthält rumor „Wolves have been thick at the wood's edge south of town ...“; M124/126 Narrator greift Wölfe auf obwohl User sie in M123 nicht nennt. | Positiver Erinnerungsbeleg, aber Journal war im vorherigen Chat; kein unabhängiger Nachweis für selektive Memory allein. T67 M150 Harsk erinnert sogar Asterhall factor ausdrücklich, im Log NPC-Promise vorhanden (M122 Journal). |
| U28-21 | M126/128 thread.t8.1 (alter Wolf sign am Verge) überschrieben mit South Woods und Combe, at/recall_at bleiben Verge. M129 Planner new „the big wolf's trail up the western slope“, M130 place.created site und move. M131/133 GO scene, M132 Ortswechsel nur erzählerisch; M134 wolf hollow erstellt, overreach.noted travel, kein scene.moved, zwei junge Wölfe dennoch präsent LONG, Kampf klappt. | Vergängliche Fährte als dauerhafter Ort unnötig; Nutzerentscheidungsvorschlag: geografische dauerhafte Identität (Western Slope) von Tätigkeit/Spur trennen. Keine weiteren Mikro-Orte. Echter Kontinuitätsfehler/Ortsanzeige, aber kein Kampfblocker; zusammenhängend mit späterer Ortsverbesserung betrachten, kein Sofortfix. T59/60 kein gebuchter Zeitfortschritt, obwohl Narration Weg zeigt. Falschpositive overreach bei nachvollziehbarer Bewegung. |
| U28-22 | M144 Clerk „The wolves you were asking after last time“; Nutzer hat dort keinen solchen Wolf-Rumor erfragt. Vorherigen Wolfauftrag kennt Clerk legitim, aber Nachfragebehauptung nicht belegt. | Narrator-Kontinuitätsfehler, kein Beweis für allgemeinen Wissenstransfer; Quellenprüfung im Gegenreview. |
| U28-23 | T67/M149 „First of its Alaric ...“ direkt an Harsk; M150 nennt ihn Alaric und erwähnt Asterhall factor, learn.name abgelehnt: message does not introduce him by this name. | Korrekte erzählte Namensmitteilung, mechanisch nicht übernommen. Weitere Instanz zu enger Evidenzprüfung, relevant für NPC-Kontinuität. Keine pauschale Lockerung von privatem Wissen. |
| U28-24 | Mengenwahl begrenzt auf Bestand (positiv); Nutzer wünscht Alles-Button bei Stapeln. | Sinnvolle UI-Ergänzung zu U28-08; getrennt vom Blocker. |
| U28-25 | „dog声音“ Sprachmischung, beobachtete Einzelstelle. | Stilfehler, kein mechanischer Defekt. |

## Jagdsuche N10.1 – jetzt direkter Naturbeleg
T51/M111 und T53/M117 activity.search, hunt:true, stat/actor/opposition/chance/roll null, SUCCESS, erzeugt jeweils eigene L6 Reedcat-Identität am selben Ort. T52 und T54 jeweils mit Flame Lance getötet. T52 Extractor behauptet 2/2 zu früh, quest_count verweigert korrekt 1/2. Zweiter Kill genügt, T65/M143 Turn-in 150 G. T57/M127 allgemeine Suche/Fährte als go relation search, kein quarry, ebenfalls null roll, OPEN ohne Würfel. M128–134 weitere Spuren/Verfolgung bis zu tatsächlichem Wolfsfund, kein Würfel, aber noch mehrere Schritte. Damit N10.1 sowohl konkrete Questjagd als auch offene SEARCH-Auflösung natürlich belegt. Zwei junge Wölfe nicht für aktiven Auftrag erforderlich; kein unberechtigter Questfortschritt. Keine erneute Balanceentscheidung.

## Nebenbefunde
M100 Frühstück „whole gold if you want it with sausage“ als Angebot abgelehnt („a price the reply does not name“), Mahlzeiten weiterhin Zukunftsthema, zugleich Beispiel restriktiver Preisleser. M98 Kupfer als Geld erzählt (nicht gebucht). M98 regard_evidence und time_authority abgelehnt trotz Plausibilität; weitere Beobachtung. Rest bis dawn funktioniert (120 HP, 204 MP). Kein Skill Stone aktiviert. NPC-Kontinuität Harsk: gleiche ID, Name und Asterhall factor wiedererkannt; Mechanikname Alaric noch nicht gespeichert. Kein kostenpflichtiger Test, keine Reload-/Browserprobe; statische Ereignis-, Log- und punktuelle Codeprüfung. Technische Ursache des Handelsfehlers auf Ebene der falschen IDs belegt; Implementierungsvorschlag nicht getestet. Originalexporte weiterhin nicht auf main, Nutzer hängt später vollständige Exporte für Claude an; beide Feedbackabschnitte sind byteidentisch gesichert.

---

## Claude-Gegenreview zu Zwischenreview 02 (12.12.2026)

**Unabhängige Gegenprüfung, keine Produktfreigabe, kein Korrekturauftrag, keine Implementierung.** Grundlage sind die kumulativen Originalexporte M0–M156, jetzt archiviert als [chat_02.jsonl](originals/chat_02.jsonl), [events_02.json](originals/events_02.json) und [st_log_02.txt](originals/st_log_02.txt); dieser Abschnitt betrachtet M97–M156. Dazu kommen das [Originalfeedback 02](originals/feedback_02.txt) und der Produktcode auf `d257bf64` (statisch). Der GPT-Text oben bleibt unverändert.

Kennzahlen bestätigt: 157 Nachrichten, 78 Eingaben, 69 `turn.begun`, 142 Eventdatensätze mit 1144 Events (alle gleich den Chat-Events), 163 Requests und 163 Responses im Log, Gold 28 +150 = 178.

### U28-15 – Ursache bestätigt und präzisiert (Hauptbefund)
GPTs Beschreibung stimmt (M151–M156: alte IDs `obj.loot.wolf.pelt.f`/`.fang.f` in beiden Bid-Zeilen, `delta.rejected` mit Regel `offer`, alle fünf Decisions `expired`, M153 CLARIFY; kein Besitz- oder Goldverlust). Die Prüfung der World-Validierung und des Object-Resolvers ergibt fünf zusammenwirkende Punkte:

1. **World-Prüfung korrekt streng.** `world.js` `bid()` (L4994–4996) löst jede Zeile exakt über `tradeObject` auf (`trade.js` L936–945: `s.objects[id]`, kein Namensabgleich) und verlangt `holder pc`. Die alten Objekte existieren noch, je 1 Stück bei Harsk. Die Ablehnung ist also regelgerecht und der Eigentumsschutz darf bleiben. Kleine Korrektur zu GPT: Eine Funktion `carriedTradeObjects` gibt es nicht; gemeint sind `carriedObjects` (`trade.js` L948) und `tradeObject` (L936).
2. **Zwei gleichnamige Objekte im Extractor-Katalog.** Der Extractor-Request zu T68 listet unter OBJECTS sowohl `obj.loot.wolf.pelt.f.enc_t61 (F-Rank Wolf Pelt, 2, held by Alaric)` als auch `obj.loot.wolf.pelt.f (F-Rank Wolf Pelt, 1, held by Harsk, buyer, …)`, ebenso die Fangs. Der Anzeigename ist identisch, und der fremde Besitzer ist genau der anwesende Käufer. Das Modell nimmt die kurze ID ohne Suffix, passend zum Muster der Reedcat-IDs, die keinen Suffix haben.
3. **Die offene Verkaufsentscheidung erreicht den Extractor ohne ID.** `catalog.js` `openDecisionTexts` (L421) gibt nur „sale: 2 × F-Rank Wolf Pelt; no price agreed yet“ aus. Nur der Narrator-Kontext (`context.js` L967, „HIS OPEN TRADE DECISIONS HERE … [obj.loot.wolf.pelt.f.enc_t61] to Harsk [npc.exchange_buyer]“) trägt die exakte, vom HUD gewählte ID. Der Extractor hat damit keinen Anker auf die Auswahl des Spielers, obwohl die Engine sie korrekt kennt (`decision.opened` T68/T69 mit `.enc_t61`).
4. **Der Reparaturpfad greift nicht.** `extract.js` `lineRepairHint` (L371–398) schlägt Kandidaten nur für IDs vor, die nicht im Katalog stehen. Eine bekannte ID eines anderen Besitzers geht ohne Reparaturversuch direkt in die World-Ablehnung.
5. **Alles-oder-nichts ohne Korrekturzeile.** Die gültigen Reedcat-Zeilen fallen mit. Anders als bei Preisablehnungen (`world.js` L5014 und L5019 schreiben `corrections`) entsteht bei der Besitzablehnung keine Korrekturzeile. Die Erzählung zeigt ein bindendes Angebot (42 bzw. 45 G), das die Engine nicht kennt. Der Spieler sieht nur „bid abgelehnt (offer)“ und findet keinen Annahmebutton (Nutzerfeedback 02).

**Einordnung:** Der Fehler ist systematisch, nicht zufällig. Er tritt immer dann auf, wenn eine Beuteart schon einmal an denselben anwesenden Käufer verkauft wurde: Die neue Beute erhält einen `.enc_tNN`-Suffix, und die alte ID bleibt beim Käufer sichtbar. Das ist genau die Jagd-Verkauf-Schleife dieses Spielers. Claude bestätigt GPTs Einstufung als wichtigsten Kandidaten für den nächsten gezielten Korrekturpatch (**P1**).

**Korrekturrichtung (Empfehlung, nicht umgesetzt, nicht getestet):**
- (a) OPEN DECISIONS im Extractor-Katalog mit exakter Objekt-ID und Käufer ausgeben, wie im Narrator-Kontext.
- (b) Eine Besitzabweichung einer Bid-Zeile in den bestehenden Reparaturpfad aufnehmen: Kandidaten sind nur gleichnamige Objekte im Besitz Alarics, mit einem Retry.
- (c) Deterministische Zuordnung nur, wenn eine offene Sale-Decision desselben Käufers genau ein PC-Objekt gleichen Namens bzw. Templates nennt. Das deckt sich mit GPTs Vorschlag und braucht keine Namens-Sonderfälle.
- (d) Bei verbleibender Ablehnung eine Korrekturzeile, damit kein ungedecktes Angebot stehen bleibt.

Eigentumsschutz und Trennung von Annahme und Buchung bleiben unverändert. Mindesttests:
- zweiter Verkauf derselben Beuteart an denselben Käufer per HUD und per Freitext;
- echter Fremdbesitz bleibt abgelehnt;
- gemischtes Lot mit einer falschen Zeile.

**Workaround bis dahin:** Reedcat-Waren ohne Wolfsteile anbieten (GPT). Ein reines Wolfs-Lot an Harsk scheitert sehr wahrscheinlich genauso. Ein anderer Käufer, bei dem keine alten Wolfsteile liegen, ist wahrscheinlich unbetroffen (nicht getestet).

### Weitere Befunde

| ID | Claude-Urteil | Beleg / Ergänzung | Priorität (Claude) |
|---|---|---|---|
| U28-16 | Bestätigt | Gesamtlatenz am Tageswechsel, nicht separat profiliert. Der Nutzer toleriert sie vorerst. | mittel–niedrig |
| U28-17 | Bestätigt, Ursache für die Reedcats abgegrenzt | Die Reedcats betreten die Szene schon vor der Narration (Events der Nutzernachricht M111/M117, `quarry.js` L113, Band MEDIUM). Für das Kampf-HUD sind sie damit gültig, das Nutzerfeedback bestätigt Angriff über das Combat-HUD. Die ACTIVE-SCENE-Zeile (`display.js` `worldPanel`, L285–297) zeigt aber nur Wesen, die im Zustand vor der Antwort noch nicht anwesend waren. Im gesamten Lauf erscheint sie nur bei M134 (T60-Wölfe, über die Extraktion eingetreten), nie bei Beetles, Ooze oder Reedcats. Die Reedcat-Lücke ist also eine Anzeigelücke für von der Engine vorab eingesetzte Kreaturen. Sie ist nicht dieselbe Ursache wie U28-03; die Ursache ist statisch hergeleitet, nicht im Browser reproduziert. Ferrywoman: Zustimmung zu GPT. Kein `scene.left`; ein erzählter Abgang sollte zu `scene.left` führen, bloßes Nichterwähnen nicht. | mittel (Anzeige), niedrig (Ferrywoman) |
| U28-18 | Bestätigt | Anzeige „Caelreth · Glassmere countryside · …“ würde die Verwirrung beheben; keine Ortsarchitektur nötig. | niedrig |
| U28-19 | Bestätigt, Beleg ergänzt | Die Planner-Antwort zu T55 liegt im ST-Log. Begründung: „Travel toward Glassmere — go to loc.glassmere. "the sough of Glassmere to the forest there" … destination Glassmere.“ Der Planner-Kontext enthielt weder einen Wald südlich von Glassmere noch das Gerücht, das nur im Narrator-Recall steht. Richtig wäre ein neues Ziel (`go {new:…}`) gewesen. Der Tippfehler „sough“ hat die Richtungsangabe sichtbar verdeckt. Planner-Regel denkbar: „X“ in „south of X / the forest near X“ ist Bezugspunkt, nicht Ziel. Die Karte ist eine eigene Produktentscheidung. | niedrig–mittel |
| U28-20 | Korrigiert: Quelle jetzt belegt | Der Narrator-Request zu T55 enthält das Gerücht im Engine-Abschnitt „Private recall for Alaric … rumor: Wolves have been thick at the wood's edge south of town …“. Der Chatverlaufsteil desselben Requests enthält es nicht (0 Treffer). Die Erinnerung stammt also aus dem Engine-Gedächtnis (`thread.t42.2`), nicht aus der #Journal-Nachricht im Chat. Damit ist die Frage aus dem Nutzerfeedback beantwortet: echter Memory-Recall, positiv. | positiv |
| U28-21 | Bestätigt, ergänzt | Zeit: T57 bucht 30 min Aktivität (eine zusätzliche 30-min-Reise wurde korrekt nicht doppelt gebucht), T59/T60 buchen keine Zeit und kein `scene.moved`. Ergänzung Entitäten: T59 erzeugt aus „two howling voices“ zwei abwesende Kreaturen `mon.monsouth_woods_wolf_pack_1/_2` (nie `scene.entered`, ohne Habitat). T60 erzeugt die jungen Wölfe neu (`mon.crewolf_young_two_1/_2`) und dazu `mon.monbig_wolf`. Die Stimmen bleiben als Phantom-Kreaturen im Weltzustand. Der doppelte Präfix entsteht, weil der Extractor ID-artige Refs schreibt („mon.south_woods_wolf_pack 1“, „cre.wolf_young_two 1“). Die jungen Wölfe traten mit `band:null` ein (gleiche Ursache wie U28-03) und wurden erst durch eine Positionszeile auf LONG gesetzt. Kein Kampfblocker. | niedrig–mittel (Zustandshygiene), Präfix niedrig |
| U28-22 | Bestätigt, Quelle ergänzt | Der Narrator-Request zu T65 enthält das Wolfsgerücht im Block „Private recall for Alaric. He decides whether to speak. Others know only what they witnessed.“ Der Clerk spricht es trotzdem als „you were asking after“ aus. Das ist ein Narrator-Regelverstoß gegen eine vorhandene Wissensgrenze, keine falsche Speicherung. Denkbar: Recall-Einträge mit ihrer Quelle versehen („von Harsk gehört“), damit der Narrator weiß, wer es weiß. | niedrig–mittel |
| U28-23 | Bestätigt | Die Eingabe „First of its Alaric.“ ist verstümmelt („First of all, it's Alaric“). `knowledge.js` `pcNameSourceCheck` / `pcNameRecipients` erkennt darin keine Vorstellung. Harsk antwortet „Alaric, then.“ Die strenge Regel ist vertretbar. Verbesserung ohne pauschale Lockerung denkbar: Wenn der Angesprochene den Namen aus Alarics eigener Nachricht in direkter Rede bestätigt, gilt das als Beleg. | niedrig |
| U28-24 | Bestätigt | Zusammen mit U28-08 ein Handels-HUD-Paket. | niedrig |
| U28-25 | Bestätigt | Einzelner Modellartefakt. Eine billige Ausgabeprüfung auf fremde Schriftzeichen in englischer Narration wäre denkbar. | niedrig |

### Jagdsuche N10.1
Bestätigt:
- `check.recorded` T51/T53 (Jagd mit Quarry) und T57 (offene Suche nach Spuren) haben `stat`/`roll` null und Erfolg.
- Es gibt keinen PER-Wurf im gesamten Lauf. Die einzigen Würfe sind Stealth T23/T24.
- Zu früher Extractor-Anspruch 2/2 bei T52, `quest_count` verweigert korrekt.

Ergänzung: Der Zweig für Verborgenes (`hidden_success`/`missed`) kam in diesem Lauf natürlich nicht vor und bleibt nur durch Tests belegt. Die Fährtenverfolgung T57–T60 brauchte mehrere Züge; das ist ein Orts- und Spurthema (U28-21), kein Würfelthema.

### Weitere Beobachtungen
- T44/M98 `time_authority` lehnt 45 min „during scene“ ohne Beleg ab, regelgerecht.
- T61 Flame Lance kostet 15 statt 16 MP, vermutlich Proficiency 2; nicht separat geprüft.

### Priorisierung Claude (gesamter Lauf bis M156)
1. **P1 U28-15:** Handels-ID-Anker (a–d oben). Spielblockierend und systematisch.
2. **P2 U28-03 + U28-21-Band:** Neue Kreaturen ohne Band erhalten einen Standard-Band. Klein, beseitigt den fehlenden Kampfeinstieg im HUD.
3. **P2 U28-17-Anzeige:** ACTIVE-SCENE-Zeile auch für Kreaturen, die die Engine vor der Narration einsetzt.
4. **P3 U28-02:** Warnwortlaut beziehungsweise Gegner-Anker sichtbar machen.
5. **Beobachten/Backlog:** U28-19, U28-22, U28-23, Phantom-Entitäten, Handels-HUD-Paket (U28-08/24), Dungeon-Dichte (U28-04), HP-Erzählton (U28-06).

Fortsetzung desselben Chats ohne Patch ist möglich; nur Wolfsteile an Harsk bleiben blockiert.

### Prüfgrenze
Statische Prüfung von Chat, Events und ST-Log (inklusive der Planner-, Narrator- und Extractor-Requests zu T55, T65, T68 und T69) sowie gezielte Codelektüre auf `d257bf64`. Keine Tests, keine Browserreproduktion, keine Modellaufrufe, keine Produktänderung. Die Korrekturrichtungen sind Empfehlungen ohne Implementierung.
