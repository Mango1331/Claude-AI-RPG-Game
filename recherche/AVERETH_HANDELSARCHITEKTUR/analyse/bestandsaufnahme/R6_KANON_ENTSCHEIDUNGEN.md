# r6 · Kanon, verbindliche Entscheidungen, frühere Handelspläne und Methodik der Reise-/Ortsforschung

Stand 16.12.2026. Gelesen und nichts geändert: Produkt `.300 (8a840f39)` (A0, `8a840f39`, `ENGINE_VERSION = '4.3.0-c.6.6.300'`, `src/util.js:6`) und Doku `main` (`main`, `c998ad7a`). Codepfade sind relativ zu `avereth-engine/`. Es gab keine Modell- oder Netzaufrufe.

**Kennzeichnung**
- **[C]**: selbst im A0-Code geprüft (Pfad:Zeile).
- **[D]**: Wortlaut selbst im Originaldokument gelesen (Kanon, Register, Bericht). Belegt, dass die Regel so beschlossen bzw. dokumentiert ist.
- **[B]**: aus Bericht übernommen. Messzahlen, Testergebnisse und Laufbefunde habe ich nicht selbst nachgemessen.

Hilfsdateien:
- `tools/r6_register_query.js`: Registerabfrage.
- `tools/r6_ent_a.txt` und `tools/r6_ent_b.txt`: Auszüge der Entscheidungen.
- `tools/r6_arch_wozniak.md`: Kopie des Architekturplans vom Branch `claude/nice-wozniak-rkr18m`. Sie ist identisch mit main.

---

## 0. Kurzfazit

1. **Der Rahmen ist eng und klar.**
   - Die Engine bucht Geld und Besitz, der Narrator erzählt.
   - Es gibt ein Event-Log mit Fold und keine zweite Zustandsbank.
   - Neue reguläre Modellaufrufe sind nicht vorgesehen. Preise werden nicht aus Prosa berechnet.
   - Vor Beta gibt es keine Migrationen. Save, Reload, Edit, Swipe und Regenerate sind aber innerhalb eines Builds Pflicht.
2. **Für Handel geltende Richtung (ENT-481/486, .291)**
   - Routinehandel läuft direkt über die Engine-Bühne, nach dem Vorbild der Gildenroutine ENT-471.
   - Feilschen, Sonderabreden und besondere Händler bleiben narrativ.
   - Ankauf: 75 % für Monsterressourcen (gerundet), 50 % für Ausrüstung und gewöhnliche Ware (abgerundet), mindestens 1 Gold.
   - Ausverkaufte Standardlose kommen nach 24 Spielstunden nach. Preise sind dynamisch über die Ränge.
   - Im Code geprüft: `src/v4/counter.js:132` und `:135–147`.
3. **Kanon und Code stimmen nicht überein.**
   - Kanon L22 nennt Gold noch als [GEPLANT]. A0 rechnet aber bereits nur in Gold (`src/economy.js:1–3`).
   - Kanon L153 (PRICE STANDS, ENT-376) ist in A0 entfernt, ersetzt durch ENT-429 (`src/v4/world.js:5462–5469`).
   - Die Registertexte zu ENT-428/429/430 sagen „keine Produktübernahme“. Die Helfer `plainPay` und `feeConsent` stehen aber im A0-Code (siehe §2.3).
4. **Wichtigste methodische Lehre aus Reise/Ort**
   - Autorität wurde aus der Befehlsform abgeleitet, und die Fehler kaskadierten.
   - Nicht mehr Validatoren haben geholfen, sondern Rückbau, Vorab-Entscheidung durch die Engine bei feststehenden Fakten und typisierte Felder.
   - Bewertet wird nach spielbaren bzw. fälschlich erzeugten Anschlussaktionen, nicht nach der Zahl der Ablehnungen.
   - P-Fehler lassen sich nicht mit eingesparten Aufrufen verrechnen.

---

## 1. Verbindliche Vorgaben für jede neue Handelsarchitektur

### 1.1 Rollen, Architektur, Kosten

| # | Vorgabe | Quelle/ID | Status | Folge für Handel |
|---|---|---|---|---|
| V1 | Die Engine besitzt Zeit, Würfel, Kampf, Ressourcen, **Geld, Besitz**, XP und Queststatus. Der Narrator besitzt die Szene. | ENT-409/410, Kanon L9–20 | [D] | Jeder Geld- oder Besitzwechsel ist ein Engine-Event. Der Narrator bucht nie. |
| V2 | Fehlertoleranz: hohe praktische Erfolgsquote mit **günstigen Featherless-/OpenRouter-Modellen**. Ein gelegentlicher Reswipe ist akzeptabel, Blockadeketten sind es nicht. | Kanon L17, ENT-409 | [D] | Die Architektur darf keine Spitzenmodelle voraussetzen (Lehre F7 aus §0–2 des Architekturplans). |
| V3 | P/D/V/S-Klassen. Handel, Geld, Besitz und Zustimmung sind **P (geschützt)**. P-Referenzen werden nie geraten oder automatisch eingerastet. | Architekturplan §13.1, ENT-411 | [D] | Unklares in P wird geklärt (Karte oder Rückfrage), nie geraten. |
| V4 | **Keine zweite Zustandsbank**, keine unnötigen LLM-Aufrufe, kein Architektur- oder Balanceumbau als Nebenfolge kleiner Bugs, keine autonomen freiwilligen PC-Handlungen, keine umfassende NPC-Simulation. | Kanon §10 L366 | [D] | Kein Shop-Lager neben dem Fold. Kein zusätzlicher „Handelsmodell“-Aufruf. |
| V5 | Pflichtkontext des Erzählers: Die **Handelsposition mit Rest, Preisgrenze und Gegenpartei** wird nie verdrängt. Keine zusätzlichen Modellaufrufe. | Kanon §2 L105 | [D] | Eine neue Architektur muss diese Felder weiter projizieren oder sie gezielt ersetzen. |
| V6 | Integrität: keine Doppelbuchung, ein atomarer Geld- und Besitzwechsel, eine Buchungsgrenze. | Kanon L104, ENT-417, ENT-425 | [D]; Code [C]: `bookPurchase` `src/v4/trade.js:826`, `bookSale` `src/v4/trade.js:1144` | Alle Wege (HUD, Freitext, `#pay`, Bühne) laufen durch diese beiden Funktionen. Aufrufer [C]: `src/v4/commands.js:2710` (Kauf), `:838` (Verkauf), `src/v4/native_pay.js:92/110`. |
| V7 | **Pre-Beta**: keine Pflicht zu alten Spielständen oder Formatmigrationen, nach Updates neue Kampagne. Innerhalb eines Builds sind Save, Reload, Edit, Swipe und Regenerate verbindlich. | Kanon §0 L81 | [D] | Ein neues Event-Schema ist erlaubt, muss aber revisionsfest sein (ENT-470: Revisionen). |
| V8 | Neue Entscheidungen werden nur ausdrücklich übernommen. Historische Fachpläne sind Belege, keine Aufträge. | Kanon §11 L370, Kanon L3 | [D] | Varianten müssen als Nutzerentscheidung vorgelegt werden. |
| V9 | Gezielter Test-Rückbau und Kanonbereinigung erst nach erfolgreicher Umsetzung. Testmodell und Budget werden später festgelegt. | ENT-415, ENT-416 | [D] | Test-Rückbau gehört nicht zum ersten Schritt. |

### 1.2 Spielerautorität und Zustimmung

| # | Vorgabe | Quelle/ID | Status |
|---|---|---|---|
| A1 | **Ab .265**: Zahlungen, Eigentumsübergänge, Käufe und Verkäufe brauchen eine mechanische Autorisierung. Die Strenge richtet sich nach den tatsächlichen Folgen. | Kanon L87 | [D] |
| A2 | Ein gelegentlicher Swipe ist besser als wiederkehrende Bestätigungen, Ablehnungen oder Reparaturanfragen. Spielfluss geht vor Simulationsbürokratie. Keine zusätzlichen Pflichtbestätigungen. | Kanon L85–91 (L91) | [D] |
| A3 | „Angebot ist keine Zustimmung.“ Eine Zusage gilt nur für den konkreten Vorgang (Ware, Menge, Verkäufer, Ort, Preisbedingung). Reguläres F-Gear hat einen Engine-Preis. Eine ausdrückliche Preisgrenze (`max_gold`, früher `max_cp`) bindet. Keine stillen Teilkäufe. | Kanon L147 | [D]; `max_gold` und `any_price` im Entscheidungsrecord [C] `src/v4/domain.js:20` |
| A4 | Freie ausgehende Zahlungen laufen nur über eine sichtbare Karte und `#pay <ID>`. **Neue variable Angebote brauchen eine verbindliche Endsumme für das ganze Los.** Erzählte Stückpreise werden nicht zusammengerechnet. Ein Engine-Shop ist ein „separat zu entscheidender Alternativentwurf“. | Kanon L149, ENT-41/42 | [D] |
| A5 | Positionen werden einzeln abgerechnet. Ein Teilkauf lässt den Rest bestehen. Zustimmung ohne Auswahl wird geklärt, nie als „alles“ gebucht. Beträge sind ganze Münzen, heute Gold. Zahlung und Geschenk brauchen eine typisierte Meldung. Begleiterhandel nur aus persönlichem Besitz, beide Börsen werden gebucht. | Kanon L151, ENT-354/355/359/360/361/365 | [D] |
| A6 | **ENT-361**: Ausdrückliche Preisgrenzen dürfen nie still verloren gehen. **ENT-360**: Auswahl, Paket, Menge und Bestand haben eine gemeinsame Handelsgrenze. | Register | [D] |
| A7 | **ENT-429 (D2 B)**: Händler dürfen Angebot und Preis ändern. Geschützt ist nur der angenommene Kauf. Keine ungefragte höhere Abbuchung. Ein neues Angebot ersetzt das alte (`repriced`). | Register; Code [C] `src/v4/world.js:5462–5469` (PRICE STANDS entfernt) | [D]/[C] |
| A8 | **ENT-430 (D3 B)**: Planner und Extractor bei natürlichem Handel mehr vertrauen. Eindeutiges wird direkt gebucht, Mehrdeutiges über Karten. Die Engine bleibt verantwortlich für Geld, Menge, Besitz, Guthaben, Ware, Zustimmung und Doppelbuchungsschutz. **„Keine neue Handelsarchitektur.“** | Register; Code [C] `plainPay` `src/v4/commands.js:2364`, `reportedPrice` `src/v4/finance_evidence.js` (Import `src/v4/world.js:58`) | [D]/[C] |
| A9 | **ENT-425 (N9 B)**: Eine strukturierte Bestätigung gibt es nur bei tatsächlich offener Zustimmung. Vor der Bestätigung wird nichts abgebucht. Bei Bestätigung wird alles erneut geprüft. Ein altes oder mehrdeutiges „ja“ löst keine andere Zahlung aus. Verworfen wurden A (Sprachregeln nachziehen) und C (Planner-Betrag genügt). | Register | [D] |
| A10 | **ENT-413**: Bei einem nicht darstellbaren Gebot kommt ein Gegenangebot, keine Rundung und keine Buchung. Die Planner-Reparatur **erweitert nie den Preiswillen**. Institutionelle Gebühren gelten als Leistungen der Einrichtung. | Register; Architekturplan §13.2.2 | [D] |
| A11 | **ENT-456**: Konzessive Wörter sind keine Bedingung. Gebote derselben Antwort sind Alternativen. „The whole lot“ meint die vorliegende Ware. Zustimmung ohne Liste wird nach Gegenüber und Gesamtpreis zugeordnet, bei mehreren passenden kommt eine Rückfrage. **Ein Preis allein ist nie Zustimmung.** | Register | [D] |
| A12 | **ENT-309**: typisierte Bedeutung und belegte Autorität statt wachsender Wortlisten. | Register | [D] |
| A13 | **ENT-400**: Eine offene Händlersuche erlaubt einen passenden erzählten Ladeneintritt, aber keine Kauf- oder Verkaufsautorität. | Kanon L93 | [D] |
| A14 | Leistungserbringung ist nicht gleich Zahlung. Bezahlen von Lehre, Bett oder Essen löst die Folgehandlung nicht aus. Führer ≠ Ankunft, Lehre ≠ Fertigkeit. | ENT-417; Architekturplan §13.2.3; Handel 291 README | [D] |
| A15 | Ein Geschenk im selben Zug ist eine eigene Übergabe. Keine künstlichen Signaturen. Bei echter Lieferung bleibt die Übergabe bestehen. | Kanon L197–199 | [D] |
| A16 | Nur Gildenquests sind formal. Hilfe, Geschenke und Arbeit sind freie Weltvorgänge, eine vereinbarte Bezahlung ist möglich. | Kanon §6 L241 | [D] |
| A17 | Systemaktionen der reinen Verwaltung (F2, .273). **Handel bleibt ein erzählter Zug**, Freitext ist immer möglich. | Kanon L354 | [D] |
| A18 | **ENT-471**: Eine ausdrücklich gewählte Gildenroutine wird direkt auf der Bühne gebucht. Vorbild für ENT-481. | Kanon L340, Register | [D] |
| A19 | Leitlinien aus ENT-481 (Diskussion §6): Buchungsgrenze und Event-Log der Engine bleiben. Kein alternatives Geld oder Inventar in der UI. ENT-354/360/361 gelten. Bloßes Ansehen bucht nichts. PULSE und Freitext werden nicht umgangen. ENT-470-Revisionen. Keine bezahlten Modellläufe. | `recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md` §6 | [D] |

### 1.3 Wirtschaft und Währung

| # | Vorgabe | Quelle/ID | Status |
|---|---|---|---|
| W1 | **ENT-417**: eine erzählte Münzsorte Gold, ganzzahliges abstraktes Guthaben, keine Stückelung, kein Wechselgeld, keine Neubalance. Standardwaren nutzen Engine-Profile und -Preise. Kreative Waren und Dienste liefert der Narrator frei; der Extractor erfasst sie **einmal** als Angebot, die Engine speichert Identität, Preis und Menge und bucht bei eindeutiger Zustimmung. Ein gemeinsames Handels-HUD und Freitext. **Beim Kauf keine erneute Preisinterpretation.** Feilschen bleibt. **Keine separate Shop- oder Lagerwirtschaft**; HANDEL-01/06 bleiben zurückgestellt. | Register; Architekturplan §13.2.3 (L1015–1030) | [D]; Gold im Code [C] `src/economy.js:1–3`, `formatGold` `:6`, `applyGold` `:9–14`; `content/lore.json:232`; `content/deltas.json:8`; Registrierungsgebühr 20 Gold `content/rules.json:537` |
| W2 | GPT-W-03: andere Münzwörter (Silber, Kupfer) werden nie umgerechnet. GPT-W-01: Gegenstandswert ≠ Preis. GPT-W-02: ein Engine-Preis braucht gedeckte Zustimmung. | Architekturplan §13.2.3 | [D]; W-03 [C] im Kommentar `src/v4/finance_evidence.js:8` |
| W3 | Es kommen ausdrücklich **nicht**: globales Angebot und Nachfrage, Pflicht-Engine-Shops, Preisdeckel, erzwungene Senken, Unterhalt, Skalierung nach PC-Level oder Vermögen, rückwirkende Preisänderungen. | Fachplan E C6 | [D] |
| W4 | **ENT-23**: Verworfen sind endliche Händlerlager, Bank, Kredit, Tausch, NPC-Börsen und Marktsimulation als Reparatur. | Register | [D] |
| W5 | Kein Ökonomiesimulator, kein regionaler Markt, keine Lieferketten. „Enger als HANDEL-01.“ Keine erfundenen Preislisten. „Ein sofort ausführbarer lokaler Standardpreis ist nicht automatisch ein verbindlicher Einheitspreis für jedes narrative Geschäft.“ | Diskussion 15.12. §4 | [D] |
| W6 | Wirtschaftsrahmen ENT-109 (W1/W2/W4/W5/W6). Rangfaktor etwa ×2,5 als Orientierung (ENT-112). Das Sortiment ist nur eine Plausibilitätsgrenze (Fachplan E C2). Siedlungseigenart kommt vor Händlerfahrplänen (ENT-155). | Register; Fachplan E | [D] |
| W7 | **ENT-438 (E4 B)**: gewöhnliche Stückwaren gelten ohne ausdrückliche Grenze als ausreichend verfügbar; Einzelstücke bleiben begrenzt. **ENT-439 (E5 B)**: der Listenpreis ist Orientierung und ersetzt einen glaubwürdigen Händlerpreis nicht. **ENT-440 (E6 B)**: der echte Questgegenstand ist kaufbar. **ENT-436**: Übergabe an den Schreiber ist eine Abgabe. | Register | [D]. Laut Register „beschlossen, nicht implementiert, zurückgestellt (ENT-441)“. In A0 **nicht geprüft**. |
| W8 | **ENT-450**: bezahlte Heilung stellt einmalig 30 % MaxHP wieder her. **ENT-428**: Eine klare Zustimmung zur bekannten Gildengebühr meldet an, sonst kommt eine Registrierungskarte. | Register; `feeConsent` [C] in `src/v4/commands.js` (5 Treffer) | [D]/[C] |
| W9 | Der Atlas eröffnet kein Geschäft. Nur die Kampagne belegt Anwesenheit und Geschäft. Der Siedlungscharakter erzeugt keine NPCs, Waren oder Preise. | Kanon L134, L138, L309 | [D] |
| W10 | Beschaffung überträgt den geschuldeten Betrag einmal. Die Belohnung wird beim Aushang gebunden. T1 = 50 %. | Kanon L250–257 | [D] |

---

## 2. Bereits getroffene Handelsentscheidungen

### 2.1 Chronologie (Kurzform)

| Datum/Stand | Entscheidung | Kern |
|---|---|---|
| bis .144/.183 | ENT-41/42; natives `#pay <ID>`; Payment-Tiefenanalyse .183 E-1…E-5 | Karte statt Wortbestätigung. Endsumme pro Los. E-1: bedingter Kauf nennt nur die Gesamtsumme, die Übergabe folgt nach der Buchung. E-3: Bett 24 h. Siehe Kanon L149. [D] |
| .281 (01.12.) | ENT-354/355/359–361/365/366/368 | Positionen, Preisgrenzen, typisierter Zahlungsbeleg. [D] |
| .282 | ENT-376/383, PRICE STANDS | **Durch ENT-429 abgelöst.** In A0 entfernt [C] `src/v4/world.js:5462–5469`. |
| 08.12. | ENT-409–417 | Architektur und Gold. [D] |
| 10.12. | ENT-425/428/429/430 | Karten nur bei Unklarem, Gildengebühr, Preisänderung erlaubt, Planner und Extractor vertrauen. [D]; Teile in A0 [C] |
| 11.12. | ENT-435/436/438/439/440 (E1–E6) | Finanzleser darf vereinfacht werden. Stückwaren, Listenpreis, Questgegenstand. Laut Register zurückgestellt. [D] |
| 12.12. | ENT-447/450 | Mengenwahl im Handel, Heilung 30 %. [D] |
| 14.12. | ENT-456/471 | Handel A3 vereinfacht, Gildenroutine auf der Bühne. [D] |
| 15.12. | **ENT-481** | Designrichtung: Routinehandel über die bestehende Engine, besondere Gespräche narrativ. Keine automatische Produktänderung. [D] |
| 15.12. | **ENT-486** | Übernahme des Handels 291 einschließlich Bühne auf A0 (`0c17b4f7` → A0 `.291` `c1ab5d84`). [D] |

### 2.2 Inhalt von ENT-481 / HANDEL-19

Quelle: `recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md`, Register. [D]

- Nutzerwunsch wörtlich: „Routinehandel wie direkte Gildenroutine vereinfachen, narrative Besonderheiten bewahren.“
- Kein zusätzliches Modell wählt den Antwortpfad. Freitext bleibt vollwertig. Kreative Begegnungen werden nicht auf ein Menü reduziert (Diskussion L31).
- ENT-417/429/430/439 gelten weiter. Keine erfundenen Preislisten, keine Ökonomiesimulation.
- Spätere Kandidaten (§5): Unterkunft, Mahlzeiten, Standardheilung, Munition, Fertigkeitssteine, Lernen. Nicht mit besonderen Heiler- oder Lehrerbegegnungen vermischen.

### 2.3 Handel 291 (ENT-486), im Original und im Code

Quellen: `recherche/AVERETH_HANDEL_291/README.md`, `UEBERNAHME.md`, `PRUEFBERICHT.md`, Kanon L145. [D] Code [C] wie angegeben.

| Regel | Beleg |
|---|---|
| Ankauf: Monsterressourcen 75 % gerundet, Ausrüstung und gewöhnliche Ware 50 % abgerundet, mindestens 1 Gold | [C] `src/v4/counter.js:132` `Math.max(1, material ? Math.round(basis * 0.75) : Math.floor(basis / 2))` |
| Ein belegter niedrigerer Einkaufspreis deckelt die Basis | [C] `src/v4/counter.js:128–131` (`basis = Math.min(guide, paid ?? guide)`) |
| Rangfolge des Preisleitwerts: gespeicherter `value_gold` → bei Gear `gearRetailPrice` → Profil `value_gold`/`valueOf` → bezahlter Preis | [C] `src/v4/counter.js:128–129`. Der Bericht nennt die Reihenfolge „Listenpreis > Marktfaktoren > value_gold/Profil“ [B]; im Code ist hier nur die Ankaufsbasis geprüft. |
| Kein Ankauf von Kreativem, Verdorbenem oder Unsauberem | [C] `src/v4/counter.js:114` (`resale`: `obj.creative`, `spoiled`) |
| Restock nur für **vollständig** ausverkaufte, feste, angenommene Standardlose nach 1.440 Spielminuten. Eine neuere Zeile (auch Rückzug oder Sonderpreis) ersetzt ältere. Kein Restock für `canon`, Bedingung, Gate oder Objektlose | [C] `src/v4/counter.js:135–152` (Bedingung `:147`) |
| Angebote am Tresen sind Projektionen des gefoldeten Angebotsbuchs, **kein gespeichertes Ladeninventar** | [C] `src/v4/counter.js:1` (Kommentar). Damit bleibt man formal innerhalb von ENT-417 „keine Shop-/Lagerwirtschaft“. |
| Routineangebot: offen, fest, ohne Gate, Kanon oder Bedingung. Unteilbares benanntes Gebot nur als Ganzes, keine erfundenen Stückpreise | [C] `src/v4/counter.js:93–111` (`ordinaryOffer`, Kommentar `:96–97`) |
| Händlererkennung über Rolle, `trade:`-Tag, Ortsart, Atlasdienst (Schmiede, Markt) und Ladennamen als Fallback. Rolle ohne „former/apprentice/guard“ | [C] `src/v4/counter.js:15–28`, `:154–167` (`venueOf`, `SHOP_NAME`) |
| Bühnenpanel `localTradePanel` | [C] `src/v4/counter.js:225`, Aufruf `src/v4/runtime.js:630` |
| Unterkunft gilt 24 h | [C] `src/v4/domain.js:591` `LODGING_MINUTES = 1440`; `src/v4/trade.js:579` |
| Preisbarkeit ≠ Bestand. Restock nach 1.440 Minuten nur für vollständig Verkauftes; Teilverkauf hält den Rest | [D] README; Code siehe oben |
| Bezahlen von Lehre, Bett oder Essen löst die Folgehandlung nicht aus; Sofortbehandlung heilt direkt | [D] README |
| Handel für alle Ränge. Ankauf auch fremder Herkunft. Schmale Sortimente aus der Welt, kein automatischer Rangaufstieg, kein Vollkatalog pro Laden | [D] PRÜFBERICHT |
| Keine feste zweite Ortsliste, keine versteckten Berufe | [D] PRÜFBERICHT |
| Gemeinsamer Warenkorb je Person und Richtung, Kauf und Verkauf getrennt. „Kein ungeprüfter Kredit“ | [D] PRÜFBERICHT |
| Munition nur mit belegtem Los, keine allgemeine Preisliste für unbepreiste Pfeile. Steine getrennt von Lehre (Anspruch, kein automatischer Skill). Bett und Essen teilweise übernommen | [D] PRÜFBERICHT |
| Buchungspfad Schritte 1–6: Auswahl referenziert Anbieter, Ort, Angebot, Zeile, Menge. Beim Senden erneut prüfen. Handler auf privater Kopie. Lokale Quittung braucht ruhigen PULSE. Ausschlüsse: getragen, questgebunden, markiert, erlösgebunden, Gildenplakette, fremdes Eigentum | [D] PRÜFBERICHT |
| Nicht eingeführt: Festpreise für nie angebotene Reiseware, regionale Handelsregeln, Trinkwirkungen, Wirtschaftssimulation | [D] README |

Zahlen aus dem Bericht [B]:
- Preistabelle feines Schwert: F 140 / E 350 / D 420 / C 702 / B 1.056 / A 1.482 / S 1.980.
- Archivvergleich Monsterteile: 68 Stück, Referenz 230, bei ½ 115, bei ¾ 184, gegenüber Gildenerlös 1.435. Mehrerlös +69 ≈ 4,8 %.
- Fünf Gegnerwaffen: 5 Gold gezahlt gegenüber 80 Profilwert.
- Tests: Core 4.222/4.222, UI 457/457, gezielt 288, ST 10/10 mit 7 Aktionen, 9 Buchungen und **0 Modellaufrufen**.

Zusätzlich im A0-Code gefunden [C]:
- `tradeDraft` `src/trade_input.js:125` (reiner Entwurf für Vorschau, Senden und Neuprüfung, Muster M2 aus dem Fable-Review).
- `#pay` → `bookPurchase` `src/v4/native_pay.js:92/110`.
- Finanzleser `src/v4/finance_evidence.js:1–12`: die einzige reine Prüfung von Geldangaben gegen ihren Text; `verified`/`missing`/`incomplete`/`contradicted`; „Only verified can move money“.
- ENT-417-Bezüge außerdem: `src/v4/planner.js:88`, `src/context.js:512`, `src/trade_input.js:40`, `src/v4/trade.js:612`, `src/v4/world.js:5400`, `src/v4/commands.js:2501`.

### 2.4 Die fünf Beobachtungspunkte (HANDEL-19, ENT-486: späteren Usertests vorbehalten) [D]

1. Gold aus Gegnerwaffen: Ist es zu viel oder zu wenig? Laut Bericht 5 Gold gegenüber 80 Profilwert [B].
2. Preise und Kaufkraft auf höheren Rängen.
3. Reichen die Reste von Teillosen?
4. Erkennt die Bühne Händler auch bei frei erzählten Besuchen?
5. Passen direkte Buchungen zu späteren narrativen Ereignissen (Kontinuität)?

---

## 3. Weiche Präferenzen des Nutzers (gewünscht, aber nicht als harte Regel)

| Präferenz | Quelle | Status |
|---|---|---|
| Routinehandel so direkt wie die Gildenroutine; narrative Besonderheiten bewahren | HANDEL-19, ENT-481 | [D] |
| Kleine Zahlungen ohne zweite Bestätigung. Grenzen offen | HANDEL-03 (User08/12) | [D] |
| Erstes Angebot verbindlich und Preise transparent (Preisspreizung ×1,6–×32 als Problem) | HANDEL-04 (User12); Forschung E §8 [B] | [D]; durch ENT-429 eingeschränkt: Preisänderung erlaubt, nur der angenommene Kauf ist geschützt |
| Wenige Aufrufe, günstige Modelle, Spieltempo vor Bürokratie | Kanon L17, L85–91, L366 | [D] |
| Feilschen und Sonderabreden bleiben Gespräch | ENT-417, ENT-486, Kanon L145 | [D] |
| Regional unterschiedliches Sortiment (W2), seltene Waren (W4), Unikate mit Herkunft (C3, ENT-180), freiwillige Anfertigung durch Handwerker (ENT-153/181, HANDEL-08 G6-B, keine Mechanik freigegeben) | ENT-109, Fachplan E, Forschung G | [D] |
| Stabile Händlerfahrpläne mit tatsächlich gebuchten Abweichungen (ENT-183), aber erst nach der Siedlungseigenart (ENT-155) | Register | [D] |
| Notwendige Ausgaben sind praktisch 0 (Bett 4 cp gegenüber Jobs 50–180 cp). Geld zählt nur über Ausrüstung und Lernen | Forschung E §8 | [B] |
| Einkommensdelle F→E erst nach natürlichem E-Spiel entscheiden | ENT-110 | [D] |
| Board-Dopplung durch den Narrator tolerieren, solange keine Zeit verloren geht (übertragbar auf doppelte Angebotsbeschreibung) | ENT-50 | [D] |
| Langfristig evtl. eigener Client mit Händlerfenstern. Freitext bleibt, die Engine bleibt maßgeblich, keine zusätzlichen Modellaufrufe für die Anzeige | `08_ENDGOAL.md` | [D] |
| Entwürfe aus der Forschung E: E-W1 A, E-W2 C, E-W4 A | `AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | [D], Details dort |

---

## 4. Früher erwogene und verworfene Optionen, offene Fragen

### 4.1 Verworfen bzw. nicht empfohlen

| Option | Verworfen durch | Grund |
|---|---|---|
| Endliche Lager, Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation als Reparatur | ENT-23 [D] | Nichtziel des Handelsdesigns |
| Engine-Shop als Notfall-Fallback; Shopangebote über `canon:true`; Pflicht-Verhandlungsphase | ENT-36 [D] | Keine Fallback-Buchung ungültiger Belege |
| Bagatellschwelle, „alles bestätigen“, Bestätigung per Worten oder zweitem pay, Geschenkdeckel, Sperre für doppelte Beträge, weitere Verbmuster | ENT-41 [D] | Ersetzt durch natives `#pay <ID>` (.144) |
| Preise aus Prosa berechnen (Bündel, Stück, Teilpreise); Ankauf über `value_cp` | ENT-42 [D] | Endsumme für das Los. **Spannung:** ENT-486 führt einen automatischen Ankauf aus dem Wert ein (50/75 %), siehe §6 |
| Preiswächter (HANDEL-11) | ENT-429 [D] | Gegenstandslos; Preisänderung erlaubt |
| PRICE STANDS, PRICE-01 `listsMore`, PRICE-02 `closest`, HAN-05 | ENT-429 [D], Code entfernt [C] | Wortähnlichkeitsheuristiken nicht fortführen |
| Sprachregeln nachziehen (A); Planner-Betrag genügt (C) | ENT-425 [D] | Strukturierte Karte nur bei echter Unklarheit |
| Engine-Shops, „zwei Preisquellen“ | HANDEL-01 zurückgestellt [D] | Keine zweite Preisquelle |
| Engine-Ankauf von Standardbeute | HANDEL-06 zurückgestellt [D] | **Mit ENT-486 faktisch teilweise umgesetzt** (Tresen-Ankauf) |
| Paket B: `shop.read` und strukturierter Handelsgenerator als einzige Quelle, Prosa-`offerLines`/`bid` bucht nicht mehr | `patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md` [D] | Zurückgestellt, nicht freigegeben. „Keine dritte obligatorische Verhandlungsphase“ |
| Standard-Shop von GPT für .207 | `FACHPLAN_207_HANDELS_HUD.md` [D] | Unnötig für die Bedienung bestehender Angebote; nur Mengenwähler |
| Buchung aus Prosa; wortbestätigte Karten; Lockerung der Münzwortregel; mehr Verbmuster; Shop-System als Nebenfolge | Payment-Tiefenanalyse .183 „nicht empfohlen“ [D] | Fehlerquelle liegt im Lesen und Auswählen |
| Planner-Reparatur, die den Preiswillen erweitert; K1 `personWords` | §13.2.2, ENT-413 [D] | Repair darf nur einengen |
| Feste Basispreise für nie angebotene Reiseware, regionale Handelsregeln, Wirtschaftssimulation | Handel 291 README „nicht eingeführt“ [D] | Bewusst ausgelassen |
| Feste zweite Ortsliste für Händler, versteckte Berufe; Vollkatalog pro Laden; automatischer Rangaufstieg des Sortiments | Handel 291 PRÜFBERICHT [D] | Sortiment aus der Welt |
| Allgemeine Preisliste für unbepreiste Munition | Handel 291 PRÜFBERICHT [D] | Nur mit belegtem Los |
| Ein zusätzliches Modell wählt den Antwortpfad; Menü statt Freitext | Diskussion 15.12. L31 [D] | Freitext bleibt vollwertig |

### 4.2 Offene oder zurückgestellte Fragen (Nutzerentscheid nötig)

- **HANDEL-13 / ENT-438**: Stückwaren ohne Bestandsgrenze. Beschlossen, laut Register nicht gebaut. Abgleich mit dem .291-Restock (nur vollständig ausverkaufte Lose) ist offen.
- **HANDEL-14 / ENT-439**: F-Listenpreis als Orientierung. Beschlossen, laut Register nicht gebaut.
- **HANDEL-15**: Anzahlungen, zurückgestellt.
- **HANDEL-16**: WAGE-01 / OFFER-PAID (bezahlte Arbeit), zurückgestellt.
- **HANDEL-17**: Karte verfällt bei Wortbestätigung. Zurückgestellt. Laut Register eine von zwei wiederkehrenden Fehlerfamilien auf N8 [D/B].
- **ENT-435**: Finanzleser gezielt vereinfachen. Freigegeben, aber zurückgestellt (ENT-441).
- **ENT-440 / ENT-436**: Kauf des Questgegenstands, Übergabe als Abgabe. Zurückgestellt.
- **Engine-Shop als eigener Alternativentwurf** (Kanon L149): bräuchte eine ausdrückliche Entscheidung.
- **Payment .183 E-2** (GPT: „nur bedingt“), **E-4**, **E-5**: Unterkunft und Mahlzeiten waren die häufigsten gescheiterten Käufe (5 von 8 bedingten) [B]. Durch .291 teilweise adressiert (Bett und Essen teilweise).
- **ENT-416**: Testmodell und Budget später.
- **ENT-110**: Einkommensdelle F→E.
- **Fünf Beobachtungspunkte** aus §2.4.
- **Aus der Codex-Reisevertiefung, für Handel relevant** [D]: „Welche Interaktion über eine ausdrücklich bestehende Schwelle soll mechanisch möglich sein, etwa **Sprechen und Bezahlen am offenen Schalter**?“ Der Fall C2-286 T109–111 (Schankfenster) [B]: Die Köchin fehlte als Gegenpartei, und die Zahlung von 3 Kupfer scheiterte an fehlender Anwesenheit. Die Frage ist offen und ein Nutzerentscheid.

---

## 5. Methodik und Lehren aus der Reise-/Ortsforschung

Quellen:
- `recherche/AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md` (926 Z.)
- `recherche/AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md` (220 Z.)
- `recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md`
- `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §0–§11, §13.8–§14

Alles [D]; die Zahlen darin [B].

### 5.1 Bewährte Gliederung (übertragbar)

1. **Urteil und Entscheidung zuerst** (Codex §1). Dazu die Auswertungsgrundlage: woher die Belege stammen, P/N/X-Notation, was ausdrücklich **nicht** gemessen wurde.
2. **„Wer entscheidet was im tatsächlichen Spielzug?“** Eine Übergabetabelle Spieler → Planner → Mechanik → Narrator → Extractor → World → Fold → HUD → Folgezug/Revision, je mit Codeanker (Codex §2). Für Handel analog: Eingabe (HUD oder Freitext) → Angebot → Auswahl → Zustimmung → Buchung → Quittung → Folgekontext.
3. **Begriffe zerlegen**, analog zu „vier Bedeutungen von *hier*“: geografische Identität, Aufenthaltsort, Szenenfokus, Reichweite einer Handlung. Für Handel z. B. Angebot ≠ Preisnennung ≠ Zustimmung ≠ Buchung ≠ Lieferung bzw. Leistung.
4. **Bisherige Versuche tabellarisch**: Stand, Entscheidung und Ertrag, Art und Grenze des Belegs (Codex §3).
5. **Verlust- und Kaskadenanalyse an Originalfällen** mit Reproduktionsfilter (Codex §4: 19 Verluste in 13 Zügen).
6. **Varianten A–E** mit identischem Raster, danach ein **Vergleich unter den Produktprioritäten** (Codex §6).
7. **Empfehlung** in den Kategorien beibehalten / vereinfachen / grundlegend ändern / offen halten, mit **entscheidenden Fallpaaren** und positiver und negativer Bedingung (Codex §7).
8. **Echte Nutzerentscheidungen** getrennt von Fehlern, die keine Wertentscheidung brauchen.
9. **Reproduktion**: Skripte, Pins, versionierte Ergebnisse.

Claude-Reisebericht, zusätzliche Bausteine:
- Evidenzmarken **[O]** Original, **[S]** Stichprobe/Statistik, **[P]** Probe, **[F]** Folgerung.
- Bewertungsstufen *nachgewiesen / wahrscheinlich / offen*.
- Statistik nach Eingabeform (HUD 34/34, Text mit bekannter ID 75/79, `go.to{scene}` 0/9) [B].
- Ursache gefunden: „Autorität aus der Befehlsform abgeleitet“. Abhängige Ablehnungen: 3,5 pro Klassenablehnung [B].
- Rückbautabelle; Migration M0–M5 mit Korpus zuerst und Baseline-Messung.
- Erfolgskriterien: Formunabhängigkeit, keine Regression auf 175 Fällen, abhängige Ablehnungen ≤ 1 [B].

### 5.2 Bewertungskriterien (bewährt)

- **Claude-Reise**: freie Erzählung; Spielerautorität; Einheit von HUD und Text; Dungeon; Präsenz; Fold und Save; Komplexität; Erhalt vorhandener Funktionen; Kanonbedarf; Wirkung auf die belegten Klassenfälle; neue Risiken.
- **Architekturplan §4**: Kern; natürlicher Beleg; günstige Modelle; Aufwand; „Endet die Entwicklung?“ (Endbedingung §9).
- **Codex-Vergleich**: natürlicher Anschluss, Spielerhoheit und NPC-Autonomie │ Zusatzzüge, Aufrufe, Prompt, Latenz │ Fold, Revision und Aufwand │ Befund.
- **Entscheidungsregel (Codex §7)**:
  - Spielbare bzw. unberechtigt erzeugte **Anschlussaktionen** gehen vor der Zahl der Ablehnungen.
  - Pro Folge zählen erreichte, fälschlich fehlende und fälschlich verfügbare Handlungen, Autoritätsverletzungen, Reparatur- und Wiederholungszüge sowie die Dauer bis zur stimmigen Szene.
  - Eine Primärkette wird einmal gezählt, die Folgelänge separat.
  - Jeweils eigener Nenner.
  - **Ein schwerer Fehler bei Besitz, Kampf, Dungeon oder Zustimmung lässt sich nicht mit billigeren Aufrufen verrechnen.**
  - Bei gleichwertig sicheren Varianten zählen erst unnötige Spielerzüge, dann Aufrufe und Tokens, dann Wartbarkeit.
- **Architekturplan §8/§13.10**:
  - Metriken (Blockade, Kettenlänge, Kampagnenabbruch, P-Verletzung) und Entscheidungsregel **vor** der Implementierung festlegen.
  - Höchstens zwei Korrekturrunden.
  - Testpolitik P gegenüber N.
  - Abnahme: sofort erfolgreich ≥ 95 %, wiederhergestellt ≥ 99 %, korrekte Ablehnung 100 %, **0 P-Fehlbuchungen**.

### 5.3 Welche Vereinfachungen funktionierten und welche nicht

**Funktioniert** (Belege [B] aus den genannten Berichten):
- **Offene Autorität statt enger Endprüfung** (.286 C-offen2). Zusatzzüge streng/offen/geprüft 56/25/44, Folgefehler 34/11/19. Im Blindurteil der strittigen Fälle richtig/vertretbar/falsch: streng 3/13/13, offen 23/4/2. Preis dafür: Bei falscher Erzählung wird mehr Falsches übernommen (Lampenmarkt-Beispiel).
- **Die Engine entscheidet vor der Erzählung, wo Fakten feststehen.** Payment .183: `offer.accept` 18/24 gebucht, bedingter Kauf 0/8, `pay` 0/12, `#pay` 0-mal genutzt. Zitat: „Zuverlässig ist genau der Weg, auf dem die Engine vor der Erzählung entscheidet.“ Präzedenz: Gildenbrett vor N (.287) sowie Bühnenroutine ENT-471/486 mit 0 Modellaufrufen im ST-Smoke.
- **Rückbau von Heuristiken statt neuer Validatoren.** ENT-429 entfernte PRICE STANDS und PRICE-01/02; natürlich wurden neue Preise zum neuen Preis gekauft, ohne höhere Abbuchung [B]. Im Architekturplan F5: 30 Einzelkorrekturen bewegten eine Quote von 60–76 % nicht.
- **Typisierte Felder statt Wortlisten** (ENT-309; Fable S1–S10: drei Münzleser zusammenführen) [D].
- **Lösung aus der Gruppe der Buchungsgrenzen**: Laut Fable-Review sind die Buchungsgrenzen (`bookPurchase`/`bookSale`, `tradeDraft`, Karten-Snapshot) solide; die Fehler liegen im Lesen und Auswählen. Eine strukturelle Schwäche ist „Angebot = Preisliste + Paket“ [B].

**Funktioniert nicht oder nur begrenzt:**
- **Strengere Identitäts-Validatoren.** C-modified v1 verwarf drei richtige Bindungen, live griff keine Prüfung ein [B]. „Ein präziserer Validator kann fehlende Information nicht liefern“ (Codex §2).
- **Selektive Offline-Einzelzugtests** messen keine Langzeitwirkung. 23 Richtungsverbesserungen bei rund 620 Zügen zeigen nicht, dass der Schutz vollständig erhalten blieb (OPT) [B].
- **Engpass verlagern.** „Der Engpass darf nicht bloß vom Extractor zum Planner wandern“ (Diskussion 29.11.).
- **Fusion von N und X oder ein allgemeines Vorabbuchen**: hoher Umbau, Alles-oder-nichts-Gefahr; ein historischer GM-Versuch ergab nach 3 Requests und 34.815 Tokens keine Geschichte [B].

### 5.4 Arbeitsregeln (übertragbar)

- **Keine Einmalanalysen mehr.** Kurze, günstige Proben mit Abbruchkriterium. Nach einem Patch und 2–3 Proben Modellgrenzen akzeptieren (Diskussion 29.11.).
- **Erst offline messen**, z. B. Planner 92,9 % [B], mit gleichem Präfix, gleichen Würfen, identischer Originalausgabe und gezieltem Weglassen oder Verschieben **eines** Belegs.
- Neue Felder **einmal mit korrekter, von Hand gesetzter Zuordnung und einmal fehlend oder falsch** prüfen. Das testet die Architektur gegen Fehler ihres eigenen Vertrags (Codex §7).
- **Fold nach Spielerrecord, nach Antwort und nach Save/Reload vergleichen.** Den erlaubten Anschluss über HUD bzw. Freitext ausführen, die unerlaubte Alternative auf einer Kopie. Edit, Swipe und Regenerate müssen verworfene Folgen entfernen.
- **Trennen**: nachgewiesener Fehler, vorgeschlagene Produktregel, ungetestete Modellleistung. Nur natürliche neue Antworten belegen, dass ein neuer N/X-Vertrag befolgt wird.
- **Effekte getrennt messen**: Architekturplan §13.9 Paket 1 sah vor, A0 zuerst im alten Münzsystem zu messen und die Währung getrennt. Betroffen waren 17 Quelldateien, rund 70 Münzwörter, 228 von 474 Testdateien [B]. Die Währung ist in A0 inzwischen umgesetzt [C]. Ein Vorher-Nachher-Vergleich des Handels muss deshalb .291-Effekte von Währungseffekten trennen.
- **Varianten ohne eigenen Lauf bekommen keine Erfolgsquote** (Codex §1).
- **Diagnose F1–F8 (Architekturplan §0–2)** als Prüfliste:
  - F1: umgekehrte Beweislast.
  - F2: Chatverlauf als zweite Zustandsbank.
  - F3: Information wird viermal rekonstruiert.
  - F4: alles oder nichts.
  - F5: Korrektur je Beobachtung.
  - F6: übermodellierte Geografie.
  - F7: Modellvertrag braucht Spitzenmodelle.
  - F8: keine Endbedingung.

---

## 6. Widersprüche und Spannungen (für den Bericht wichtig)

| # | Spannung | Belege | Bewertung |
|---|---|---|---|
| S1 | Kanon L22 führt Gold als [GEPLANT] („das bestehende Münzsystem gilt im regulären A0“). In A0 gilt aber bereits nur Gold. | Kanon L22 [D] gegenüber `src/economy.js:1–3`, `content/lore.json:232`, `content/deltas.json:8` [C] | Kanontext veraltet. Kanon L145 (.291) spricht ebenfalls von Gold. |
| S2 | Kanon L153 „PRICE STANDS“ (ENT-376) steht als VERBINDLICH, ist aber in A0 entfernt. | Kanon L153 [D] gegenüber `src/v4/world.js:5462–5469` [C], ENT-429 [D] | Kanon veraltet. ENT-429 gilt. |
| S3 | Registertexte ENT-428/429/430 sagen „im Experiment umgesetzt, keine Produktübernahme“. In A0 stehen `plainPay`, `feeConsent` und die Entfernung von PRICE STANDS im Code. | Register [D] gegenüber `src/v4/commands.js:2364` u. a. [C] | Status-Text im Register veraltet. Übernahme über spätere Etappen; den genauen Übernahme-Commit habe ich nicht geprüft. |
| S4 | ENT-42 verwirft „Ankauf über `value_cp`“. ENT-486 führt einen automatischen Ankauf aus Wert bzw. Profil ein (50/75 %). | Register [D]; `src/v4/counter.js:128–132` [C] | ENT-486 ist später und ausdrücklich vom Nutzer übernommen, hat also Vorrang. ENT-42 bezog sich wohl auf das Ableiten aus Prosa bzw. auf die damalige Fallback-Buchung (Deutung, nicht belegt). |
| S5 | ENT-417 und §13.2.3: „keine Shop-/Lagerwirtschaft, keine Nachlieferung“. ENT-486: Restock nach 24 h. | Register, Plan [D]; `src/v4/counter.js:135–152` [C] | ENT-486 ist später und hat Vorrang. Der Code hält es als Projektion des Angebotsbuchs, ohne gespeichertes Inventar (`counter.js:1`). |
| S6 | ENT-429 (Preise änderbar) gegenüber dem Nutzerwunsch HANDEL-04 (erstes Angebot verbindlich). | Register [D] | ENT-429 ist die spätere Nutzerentscheidung. HANDEL-04 bleibt als Wunsch, eingeschränkt auf „angenommener Kauf geschützt“. |
| S7 | ENT-430: „keine neue Handelsarchitektur“ gegenüber dem Auftrag einer neuen Handelsarchitektur. | Register [D] | Jede neue Architektur braucht eine ausdrückliche Nutzerentscheidung (Kanon §11). Bis dahin gilt ENT-430 als Leitplanke. |

---

## 7. Gelesene Quellen

Doku `main`:
- `02_DESIGN_KANON.md` (vollständig, 370 Z.)
- `ideenregister/register.json` (HANDEL-01…19; ENT-23/36/41/42/50/109/110/112/153/155/173/180/181/183/309/325/354/355/359/360/361/365/366/368/376/383/399/400/409–417/425/428/429/430/435/436/438/439/440/441/447/450/456/471/481/486)
- `recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md`
- `recherche/AVERETH_HANDEL_291/{README,UEBERNAHME,PRUEFBERICHT}.md`
- `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` (§0–§11, §13.0–13.2.3, §13.8–§14)
- `AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md` (Teile)
- `AVERETH_276_FORSCHUNG_E_*` (§8, Nutzerentscheidungen)
- `PAYMENT_TIEFENANALYSE_183` und das GPT-Gegenreview dazu
- `AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md` (§0–§2, §3.4–§4)
- `patch_plans_10b/FACHPLAN_207_HANDELS_HUD.md`
- `patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md`
- `07_ROADMAP_NACH_10B_ENTWURF.md`
- `08_ENDGOAL.md`
- `recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md`
- `recherche/AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md` (Zusammenfassung, §6, §7.3–§8.4)
- `recherche/AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md` (vollständig)

Code `.300 (8a840f39):avereth-engine`:
- `src/economy.js`, `src/util.js`
- `src/v4/counter.js`, `src/v4/trade.js` (Funktionsköpfe), `src/v4/native_pay.js`, `src/v4/finance_evidence.js` (Kopf), `src/v4/commands.js` (Treffer), `src/v4/world.js` (Treffer), `src/v4/domain.js` (Treffer), `src/v4/runtime.js:630`
- `src/trade_input.js:125`
- `content/lore.json`, `content/deltas.json`, `content/rules.json` (Treffer)
