# Avereth .318 – unabhängiger GPT-Gegenreview: Munition und Köcher

**Datum:** 19.12.2026 · **Produkt A0:** `experiment/211-openrouter-helper-single-runner` @ `01a877507fe7906882a56f63a0aae2167e623f68` (4.3.0-c.6.6.318) · **Dokumentationsbasis:** main `42b1ca44edbf71b3fee2fdb23a3c55815f4389b0` · **Vergleich:** .317 `dbcd2d118dc6a5685e5517cb30d7932f2244c267`.

## 1. Urteil

**Gute Grundlage und die gewünschte videospielartige Vereinfachung ist weitgehend erreicht. Vor einem längeren Bogen-/Rogue-Spieltest einen gezielten Korrekturpatch empfehlen.** Die Rundentaktik, der alternative erzählte Handelsweg und zwei Effekte sind noch nicht vollständig verbunden. Keine neue Gesamtbalance, kein neues Inventarmodell und keine Massensimulation erforderlich.

Grundlage: [Umsetzungsbericht](01_UMSETZUNGSBERICHT.md), Nutzeraufträge zu dynamischer Munition, Köchern, Recovery und Despawn, [vorherige .317-Gegenreview](../AVERETH_MECHANIK_VERKNUEPFUNG_315/06_GPT_UMSETZUNG_GEGENREVIEW.md). Der Vergleich enthält sechs Commits einschließlich der Korrekturen der .317. Alle 50 geänderten Dateien wurden aus dem Schluss-SHA bezogen und gegen die Git-Blob-Hashes geprüft. Die lokale Prüfung verwendet einen selektiven Checkout, keinen vollständigen Release-Checkout.

## 2. Unabhängige Prüfung

- 121/121 Engine-/Regressionstests grün, darunter 15/15 ammo318, die vier MV317-Suiten, r281_use_ammo (5/5, einschließlich des historischen Originalfalls B6), Handels-, Vertrags-, Kontext-/Feldtests.
- 4/4 neue nichtbrowserbasierte UI-Tests zu Pfeilleiste, Schussanzeige, Inventar/Atelier und Belohnungstafel bestanden. Der neue Composer-Browsertest und die realen Stage-Guild-/Counter-Browsertests konnten hier nicht ausgeführt werden: Chromium-Launcher vorhanden, Browser-Binary fehlt. Der unabhängige Guild-XP-Modelltest war grün. Unveränderte fehlende Module und Gzip-Fixtures für die o.g. Tests wurden aus dem Schluss-SHA ergänzt und verifiziert.
- U37: alle 186 Prefix-Zustände des Original-Eventarchivs (1.924 Events) gültig; sechs Originalabrechnungen erneut geprüft (1.170 Gold/7.902 XP; jede Doppelabrechnung verweigert). Kein erneuter natürlicher Run.
- Claude meldet 1.168/1.168 Release-Tests (170 Dateien), 80/80 isolierte ST-Kampagne und ein Release-ZIP. Vollsuite, Chromium-Smoke und ZIP-Prüfsumme nicht eigenständig wiederholt. Keine Modellaufrufe und keine Produktänderungen in diesem Review.

Reproduzierbarer gezielter Testlauf aus dem Produktverzeichnis:

```sh
node --test --test-reporter=spec tests/v4/{ammo318,mv317_combat,mv317_trade_quests,mv317_growth,mv317_world,r281_use_ammo,stage_trade_routine,handel_stufe2_richtpreise,coverage,ap08_field_freetext,gpt300_review,ap11_narrator_context}.test.js tests/unit/contracts.test.js
```

Die vier Restbefunde CP317-01–04 wurden im vorgelagerten Korrekturpaket adressiert. Die PULSE-/Sammel-/Händler-Regressionen sind grün. Für CP317-04 ist der gültige Stage-Warenkorb jetzt mit sichtbarer Warnung/Bestätigung verbunden (Codeprüfung; zugehöriger Browsertest hier nicht lauffähig). Keine vollständige unabhängige Prüfung der gesamten alten UI.

## 3. Was gut gelungen ist

- Gemeinsame Rang-/Qualitäts- und Marktregeln; eigene notwendige Verbrauchsfaktoren. Common F bleibt 1 G/+0; F fine 3 G/+1, E fine 8 G/+3. Die Formel unterstützt höhere Ränge, ohne deren Balance vorweg als getestet auszugeben.
- Köcher sind echte Ausrüstung, keine zweite Inventarkopie: Grundlage ist die getragene Gesamtmenge; Load/Reserve teilen diese auf. F common 20 Plätze, ohne Köcher 5. Verschiedene Sorten bewusst laden; Spezialpfeile werden nicht ungefragt erstmals ausgewählt.
- Reguläre Schüsse und explizite einzelne Eröffnungsschüsse, Twin Shot, Preis/Stack im mechanischen Händlertresen, Kapazität und isolierte Nachfüllaktion sind positiv geprüft.
- Recovery einmal bei Kampfende, eine Aktion zum Einsammeln, kein individuelles Bodenobjekt; mit `scene.moved` verfallen die alten Pfeile. Kein Einsammeln während des Kampfes und keine Rückkehr zum alten Kampfplatz. Das entspricht genau der Nutzerentscheidung.
- Magische Köcher: Kapazität, Schonung, Munitionsbonus, Everfull ab C in der Generierung. Zeit-/Eventprinzip ist sinnvoll. Der explizite erzeugte-Munition-Verkaufsschutz ist aber nur im mechanischen Ankauf umgesetzt (CP318-03).
- Keine neue DoT-Primitive für Gift erzwungen. Gute Scope-Disziplin. NPCs/Begleiter schießen weiterhin aus dem Bestand, nur der PC hat die Köcherbeschränkung; dies ist eine dokumentierte Vereinfachung, keine abgesicherte symmetrische Balance.

## 4. Fünf neue Befunde (reproduzierte Gegenproben)

Die folgenden Gegenproben verwenden synthetische, kontrollierte Ranger-/Shopzustände aus den produktseitigen Test-Fixtures; keine angeblich im Userrun beobachteten Fehler.

### CP318-01 – Nachfüllen ist nur allein möglich, nicht als echte Nebenaktion (P1)

**Dateien:** `src/combat.js::orderedPhase` (ca. Z. 1868–1871), `src/action_input.js::validatePhase`, Action Composer.

Ranger mit 25 Standardpfeilen, Starterköcher (20), ein erster gebuchter Schuss gegen einen Boar Level 6 auf LONG. 19 griffbereit, 5 in Reserve. Einzeln `validateActionSelection({id:'r',kind:'refill'})` akzeptiert „Refill 1 Standard Arrow“. Beide Kombinationen `refill → ranger.aimed_shot` und `ranger.aimed_shot → refill` liefern dagegen `Invalid combat sequence`.

Ursache: UI/Action Input und `combatSlot` kennen refill als Nebenaktion, der tatsächliche Whitelist-Pfad `orderedPhase` nicht. Zusätzlich die geordnete Vorschau prüfen: Der erste Schuss muss seine Munition im Projektionszustand abziehen, damit ein ursprünglich voller Köcher nach dem Schuss nachfüllbar ist. Umgekehrt darf vor dem Nachfüllen leere Munition nicht pauschal blockieren, falls das Nachfüllen zuerst erfolgt. Die HUD-Option ist bisher nur für aktive bzw. Standardmunition ausgelegt; andere Reserve-Sorten bei freiem Platz erreichbar machen. Keine weitere Aktion pro Turn schaffen.

**Abnahme:** beide Reihenfolgen mit voller/leerer Ausgangslage, ausgewählter Spezialreserve, Mengen/STA/Initiative, Abbruch ohne Buchung und tatsächlicher kombinierter PC-Turn.

### CP318-02 – Anschleichen + Hinterhalt verliert gewählte Munition (P1/P2)

**Datei:** `src/action_input.js::validatePhase` (Sonderpfad für move closer + attack auf unaware, ca. Z. 183–195).

Ranger: zehn Standardpfeile, fünf Fine F Arrow geladen, ein unwissender Boar auf MEDIUM. HUD-Auswahl `move closer → Aimed Shot` mit `ammo: ammo:arrow:f:fine`. Validierung ist erfolgreich, aber das in eine Einzelaktion überführte Intent enthält kein ammo-Feld. Der reale eröffnende Angriff im Produktcode verbucht anschließend einen Standardpfeil statt des ausgewählten Fine-Pfeils. Der bereits nachgebesserte gewöhnliche Eröffnungsschuss ist korrekt; dieser historische Sonderpfad wurde davon nicht erfasst.

**Korrektur:** gewählte Sortenbindung in alle bestehenden Lowering-/Ambush-/Approach-Pfade durchreichen; keine unerwartete Ersatzmunition. Auch beim Schuss auf ein Weltobjekt die Wahl konsistent lesen: `engine.js::worldUse` übergibt den Snapshot mit `active`, während `pickSort` `ammo_active` erwartet (statischer Zusatzbefund). Projektion und Commitment sollen dasselbe Munitionsprofil und dieselbe Verfügbarkeit lesen.

### CP318-03 – Beschworene Pfeile sind über erzählten Handel verkäuflich (P1, zukünftige C-Rank-Wirtschaft)

**Dateien:** `src/v4/counter.js::ankaufGold`, `src/v4/world.js::bid`, `src/v4/trade.js::bookSale`.

Reproduktion: Fletchershop aus counter_fixture, drei Fine C-Rank Arrow (conjured) als getragenes Profil. Mechanischer Ankauf liefert wie gewünscht keinen Preis. Dann ein gültig belegtes erzähltes Gebot „30 gold for your three fine C-Rank Arrow (conjured)“ (firm, pricing.basis=total, passender quote). `applyWorld` erzeugt ein bindendes Kaufgebot. Die tatsächlich erzeugte Offerte über `tradeDraft` und `validateActionSelection` akzeptiert und den resultierenden Command in `playerTurnV4` gebucht: **+30 Gold; alle drei erzeugten Pfeile gehen an den Händler.** Auch BookSale direkt hat keinen entsprechenden Schutz.

Grund: Der mechanische Nichtankauf wird als „kein Engine-Preis“ interpretiert; daraus kann der generische erzählte Weg ein erlaubtes Gebot machen.

**Korrektur:** im autoritativen Verkaufs-/Settlementpfad beschworene Munition für Verkauf sperren, auch bei älteren oder erzählten Geboten, gemischten Lots, Teilmengen. Schon die Angebotserfassung soll den entsprechenden Grund nennen. Keine pauschale Sperre für gewöhnliche Munition. Keine neue Geldsimulation.

### CP318-04 – Neue Profile nur auf Spezialregal-/Lootpfad, nicht bei dynamischer erzählter Ware (P1/P2)

**Dateien:** `src/v4/items.js::itemProfile`, `src/v4/world.js::offer`, `src/v4/ammo.js::objectSort`.

`itemProfile` liefert für „Fine E-Rank Arrow“, „exceptional F-Rank Frost Arrow“ und „Fine F-Rank Quiver“ jeweils null. (Standard Arrow hat bewusst die bestehende Vorlage.) Die Ammo-/Quiver-Profile werden im neuen Counter-/Lootpfad explizit erzeugt, aber nicht aus dem normalen Waren-/Objektprofilpfad erkannt. Kontrollierte erzählte Angebote mit klar belegtem Preis („one Fine E-Rank Arrow for 1 gold“ bzw. „one Fine F-Rank Quiver for 1 gold“, quote+basis=total) werden von `applyWorld` als bindende Ware zum genannten 1-G-Preis ohne mechanisches Profil gespeichert. Erwartet wären je nach bestehendem kanonischem/Verhandlungsweg die Engine-Profile mit Richtwerten 8 bzw. 40 G. Ein nicht profiliertes benanntes Fine Arrow wird über `objectSort` nicht als Standard-Ammo-Template erkannt. Ein nur benannter Fine-Köcher ist kein unterstütztes Gear.

**Korrektur:** Munition und Köcher in den gemeinsamen Profil-/Warenkatalog für erzählte Angebote, neue Gegenstände, Geschenke, Craft/Find und Transfers einbinden, analog zum restlichen Gear. Keine Effekte aus bloßer beliebiger Erzählerbeschreibung akzeptieren; Engine bestimmt Profil und Wert, respektiert gültige Verhandlung und gespeicherte Angebote. Keine Erweiterung des Modellvertrags ohne nachgewiesenen Bedarf. Bestehende Plain-Arrow-Vorlage und ältere bereits gespeicherte Profile erhalten.

### CP318-05 – Frost und Barbed wirken für einen Solospieler nicht auf seinen nächsten eigenen Treffer (P2, Spielgefühl)

**Datei:** `src/combat.js::attackAction`, `startTurn`; beide Effekte werden erst nach sämtlichen Treffern angebracht und sind an `start_of_source_next_turn` gebunden.

Zwei vollständige produktive Kampfzüge mit Ranger gegen einen Boar Level 8, einmal Exceptional Frost, einmal Barbed. Der eigene Treffer meldet „DEF −2“ bzw. „takes +10% damage“. Beide Male steht der PC nach der Gegnerphase erneut am Zug, aber das Ziel besitzt keinerlei Pfeileffekt mehr. Bei einem normalen Einzelspielerzug ohne einen weiteren eigenen Angriff zwischen diesen beiden Zeitpunkten bleibt nur der Qualitätsbonus; die extra bezahlte Wirkung kann im Soloangriff nicht genutzt werden. Twin Shot profitiert auch nicht vom ersten Effekt, weil er erst nach allen Strikes angebracht wird. Mit Mitstreitern kann die Wirkung dazwischen nützlich sein.

**Empfehlung:** eine einfache, solotaugliche Dauer (z. B. Ende des nächsten Schützenzugs) oder ein bewusst sofort wirkender Effekt. Bestehende Primitive, keine neue Schadens-über-Zeit-Architektur. Kein unendliches Stapeln oder kostenloses Auffrischen. Test: tatsächlicher zweiter eigener Angriff profitiert, danach erwartungsgemäß Verfall; Mehrfachschuss sowie Begleiterschäden prüfen. Frost ist derzeit eine DEF-Schwächung und keine Bewegungseinschränkung; Barbed ist ein Vulnerability-Effekt, keine echte Blutung. UI-/Mechanikbezeichnung entsprechend ehrlich halten.

## 5. Weitere Designhinweise, nicht als zusätzliche Pflichtpakete

- Die vorgeschlagene Preiseinstufung (insb. E exceptional 30 G ohne Effekt, mit Effekt 45 G) ist eher Luxusmunition, keine reguläre Dauermunition. Für F/E zunächst so testen: günstige Plain-Pfeile plus Recovery sichern eine niedrige Grundlast; Premium lohnt sich nur, wenn der Bonusschaden/Effekt die teuren Schüsse wirklich trägt. Keine neue breite Simulation vor dem Naturtest.
- Köcher-/Pfeilränge oberhalb E sind technisch vorbereitet und nicht im Spiel abgenommen. Aktuell prüft die Pfeilauswahl selbst keine Nutzerranggrenze wie das Anlegen von Gear; nicht automatisch als Fehler einordnen, denn der Auftrag legt keine solche Einschränkung fest. Bei C/D bewusst über Nutzbarkeit von höherer Munition entscheiden.
- Recovery behält in der aktuellen Version die Sortenmerkmale. Technische Zukunftsvorsicht: `recoverable` rekonstruiert das Profil via `sortProfile` aus dem Schlüssel und der aktuellen Tabelle, statt den vollständigen gespeicherten Wert-Snapshot zu übernehmen. Bei einer späteren Balanceänderung während eines aktiven Kampfes sollte dieselbe gebuchte Munition unverändert bleiben (außer bewusst verbrauchtem Einmaleffekt).
- Höhere Standard-/Crude-Rangvarianten sind in Formeln vorhanden, aber das reguläre Fletchersortiment generiert nur fine/superior/exceptional plus Standard F. Bei tatsächlicher Händleranfrage sollte die gemeinsame Warenmodell-Anbindung aus CP318-04 dies sauber abdecken.
- Keine neue komplexe Pfeilwelt, kein Realismus-Sammelsystem, kein Gift-DoT und keine neue C/D-Inhaltsphase in den Restpatch ziehen.

## 6. Nächster Schritt

Ein kompakter .319-Integrationspatch CP318-01–05. Gezielt mit den fünf tatsächlichen Pfaden testen, dabei vorherige 121 Regressionen und die vorhandenen UI-Tests erhalten, einmal volle Produktabnahme auf dem resultierenden SHA. Kein flächiger Balance- oder Architekturauftrag. Danach persönlicher E-Rank-Run (Bogen/Rogue, später Wechsel zur Nahkampfwaffe, Köcherfüllung, Jagd, Händlerverhandlung und Loot). Standardpreis 1 G nicht erneut ändern.

Der .318-Stand ist bereits auf A0; Produktinstallation und persönliche Abnahme bleiben ausdrücklich getrennt.
