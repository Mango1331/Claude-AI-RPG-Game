# U38 – persönlicher Rogue-/Bogen-Usertest .320

**19.12.2026 · unabhängiger GPT-Review nach hochgeladenem Spielerfeedback.** Kein Produktpatch und keine neuen kostenpflichtigen Modellaufrufe.

- Build `4.3.0-c.6.6.320`, Produktreferenz [b2b42a16](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b2b42a164781b8c5340970d1a177d211721b8572), A0. Alle 90 Eventexport-Zeilen tragen .320; Seed `2255708221`.
- [Originalarchive](originale/README.md) und [Manifest](originale/MANIFEST.json); Archivcommit [21111208](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2111120842af3c31b5a97538c221c98eac00d5f0). Chat/Eventexport und Nutzerfeedback byte-identisch nach Entpacken, ST-Log nur ein lokaler Windows-Benutzername anonymisiert. Alle 11 Archivblobs verifiziert.
- 131 Chatnachrichten nach der JSONL-Metadatenzeile, 65 Spielereingaben, 90 exportierte Eventzeilen. **90/90 Ereignislisten** im Chat stimmen mit dem Eventexport überein. Eingabe i69 (stumm abgelehnter #quiver recover) nur im Chat, kein gebuchtes Ereignis. Referenzen unten sind nullbasierte Chatindices ohne Metadaten.
- Zustand aus Originalevents mit `foldChat` auf .320 rekonstruiert. Gezielte Gegenproben an den tatsächlichen Zuständen, kein neuer vollständiger Release-/ST-/Browserlauf.

## 1. Verlauf und positives Spielerfeedback

Frischer Rogue mit Evasive Step und Fan of Blades. Endstand Level 9, Power Rank F, 238 Gold, 29 HP, kein verbrauchbarer Pfeil mehr im Besitz, gekaufter Köcher weiterhin im Beutel. **Noch kein E-Rank-Test**: daher keine Aussage über E-Rang-Gear, höhere Pfeilqualitäten oder magische Köcher im natürlichen Spiel.

Fünf angenommene und fünf vollständig abgegebene Quests: falsches Signal (Feldarbeit), Caravan-Supply (Beschaffung), lebend gefangener River Slime, Mill Rats (Jagd) und Mossback Warrens L1 (Clear). Alle fünf Proof-Checks erfolgreich, alle Auszahlungen korrekt. User nennt positiv die Rundung des Systems – Jagd, Checks, Feldarbeit, Handel und Abgabe über Buttons statt nur Freitext. In diesem Run fünf gewonnene Encounters mit neun besiegten Gegnern; der Boss war ein echter Kampf (4 Pfeile, 28 Schaden am Spieler im letzten gegnerischen Angriff). Nachfüllen als Nebenaktion mit anschließendem Bow Shot in i91 tatsächlich ausgeführt, ohne Zusatzangriff oder doppelte Munition.

25 Antwort-Narrationen mit gemessener Dauer (Median rund 17,7 s). Das Systemtraining i81 bucht zwar mechanisch, hatte aber noch eine 20,44 s dauernde Narration. Das verdeutlicht den Nutzen rein mechanischer Standardaktionen.

## 2. U38-Befunde mit Nutzerwunsch

### U38-01 – Charakterstart: Ausrichtung über Ausrüstung und Startskills (Design, sinnvoll)

Nutzer: Rogue Dolch/Bogen, Mage Runebook/Staff, Warrior Schwert+Schild/Schwert; je Ausrichtung unterschiedliche Startskill-Auswahl mit neutralen Überschneidungen.

**Belegt:** `content/gear.json` ruleset 2 besitzt jeweils genau ein Kit (Rogue Dagger + leichte Rüstung). `content/campaign_start.json` legt sechs Skills je Klasse fest. Der Run musste erst drei Quests abschließen, um in i55 Bow 140 + 8 Pfeile 8 + Köcher 20 = 168 Gold aufzubringen; danach 0 Gold. Ein Bogenspieler wird also zu Beginn in eine Dolchrichtung gedrängt.

**Vorschlag:** nach Klassenwahl ein Startkit wählen, danach zwei Skills aus dessen Pool (neutrale Überlappungen). Rogue-Bogenkit mit Anfangsmunition und ausgerüstetem Köcher, passende offensive und taktische Bogentechnik(en); vorhandene Ranger-Techniken und Waffenbasen prüfen, statt neue parallele Klasse zu erfinden. Warrior zwei gewünschte Kits; Mage Runebook gesondert klären (echtes Ausrüstungsteil mit bestehender Mechanik, kein rein umbenannter oder bereits lernbarer Skill-Quellgegenstand). Keine spätere Klassen-/Waffensperre. Nur einmaliges Starterkit; kein Gold-/Gear-Doppelerhalt; kurze F-Startbalance-Gegenproben, keine Gesamtsimulation.

### U38-02 – Köcher im Atelier nicht ausrüstbar; UI-Buttons zu klein (bestätigt, hohe Priorität)

i55 Kauf des common F-Rank Quiver, i57 nur Bow als Outfit. `quiverOf` meldet 5 loose at hand, 3 reserve, kein getragener Köcher. Nutzer berichtet unleserliche Buttons und keine Equip-Option.

**Originalzustand i57:** `inventoryModel` führt den Köcher als `equippable:true`; `atelierModel` liefert für dasselbe Objekt `on:null`. `src/ui/stage/atelier/model.js` erlaubt nur weapon/armor/offhand/clothing; `src/v4/native_actions.js::previewOutfit` erlaubt genau diese vier Slots und maximal vier Änderungen. Daher fehlt der Köcher im gemeinsamen Outfitweg; separater direkter Befehl `#equip obj.t55.common_f_rank_quiver` funktioniert in der Gegenprobe und gibt einen getragenen 20er-Köcher. Ob die normale Inventar-Schaltfläche im echten Browser sichtbar oder erreichbar war, bleibt nicht unabhängig geprüft. Kein Autoequip.

**UI-Ursache:** `quiverBox` verwendet Textbuttons mit Klasse `mini`, in `atelier.css` auf 29 × 29 px festgelegt (für kurze Icons, nicht z. B. „Fill quiver“).

**Auftrag für UI:** echten Quiver-Slot im Atelier, Outfit-Validator/Preview, Bestätigung und Abnehmen ergänzen; Inventar/Inspektion: Kapazität, getragen vs im Beutel, Reserve. Textbuttons mit normaler Größe, Wrap und klarer Gruppierung; browserseitig mit voll/leer/mehreren Sorten testen. Ring-/Kettenslots als künftige Erweiterung notieren, noch keine neuen Effekte oder Slots außer Quiver implementieren.

### U38-03 – Kampfende und Reaktion weiterer Gegner (bestätigt, hohe Priorität)

i62: vier sichtbare Ratten. B/C/D teilen `group:cr.millrats`, A (`mon.crmillrat_bulky`, MEDIUM, partial cover) hat keine Gruppe. i63–67: nur die drei Gruppenmitglieder werden in denselben Kampf aufgenommen; A bleibt unaware. i67: Sieges-/Level-up-/Pfeilbelohnung (zwei Pfeile). i69: #quiver recover abgelehnt: foes at hand. i71: A erneut per Ambush getötet; i73: drei Pfeile aus beiden Kämpfen erfolgreich eingesammelt. Kein Munitionsverlust durch Ablehnung.

**Ursache:** `group_combat.js::groupJoiners` zieht nur gleiche group-ID in den Kampf. `adminBlocked` dagegen prüft alle taktischen Gegner vor Ort. Damit passen Sieg-/Lootanzeige, Awareness und Aktionsfreigabe nicht zusammen.

**Design:** Der erste bemerkbare Angriff alarmiert alle tatsächlich wahrnehmungsfähigen feindlichen Anwesenden im selben lokalen Kampfbereich, auch ohne gemeinsame group-ID. Einen echten Hinterhalt als einmalige Eröffnung beibehalten; unabhängige entfernte, verdeckte oder nicht feindliche NPCs/Neutraltiere nicht automatisch verfeinden. Wenn ein weiterer Gegner vor Ort den Spieler aktiv bedroht, Folgebegegnung/aktive Gegnerschaft transparent machen statt verfrüht „sicherer Sieg + Gather“. Gemeinsame Recovery-Eligibility für HUD und Handler. Tests: dreier Gruppe + separate Ratte, echte isolierte Gegner, neutraler Zuschauer. Kein Loss oder doppelter Loot/XP durch Erweiterung.

### U38-04 – Praxis mechanisch wie Rast, PULSE kann unterbrechen (Designverbesserung)

i81 `Learn Evasive Step (1 hour)`: `time.advanced` 60 min, `growth.session`, +15 PP korrekt gebucht. i82 trotzdem Narration 20,44 s. `pulseBegin` schließt eine reine Learning-Aktivität bewusst aus (GV-04); keine PULSE-Unterbrechung für die Praxis. Nutzer möchte lokale mechanische Abwicklung wie Rast, draußen gelegentlich unterbrechbar, innen niedriges Risiko.

**Vorschlag:** nur bekannte Skill-Selbstpraxis auf lokale Zeit-/Pause-Primitive umstellen; gleiche PP-/Tagesregeln, nur tatsächlich absolvierten Zeitraum bei PULSE-Unterbrechung buchen. Keine verpflichtende Narration bei störungsfreier Praxis. Bei Lehrer/Skillquelle/echtem Lernen bleibt die erzählerische Interaktion möglich. Bestehende Indoor-/Straßen-/Wildnis-Frames nutzen, keine zweite Begegnungsarithmetik und keine willkürliche Unterbrechung jeder Stunde. Getrennt von der GV-04-Regel für gemeinsame Reise + Lernen prüfen.

### U38-05 – Stadt-Händler: größere Mengen Alltagswaren (Tuning, kein Bestandsfehler)

`counter.js::SUPPLIES` bietet 3 Travel Rations, 10 Standard Arrow je Los; `stock:'ample'` kann neue Lose ausgeben, aber die unmittelbare Warenkorbauswahl bleibt klein. i35 Kauf von drei Rationen für 3 Gold; i55 acht Pfeile für 8 Gold (Rest des Budgets). Nicht das ganze Pfeillimit ausgeschöpft – Nutzerwunsch bezieht sich auf Komfort, nicht einen nachgewiesenen Kaufabbruch.

**Vorschlag:** größere oder frei wählbare Mengen bei preiswerten Grundwaren in großen Städten, z. B. 50–100 Standardpfeile und großzügiger Proviant; alternativ „ample“ als wirklicher Mengenmodus ohne künstliche Wiederholung von Ladenöffnen/Kauf. Dörfer und Spezialmunition weiterhin begrenzt; 1 Gold pro Standardpfeil/Travel Ration unverändert, Einmalbuchung, Ganzzahligkeit, kein Gratisbestand. Noch keine endgültige Mengen-/Regionalbalance festlegen.

### U38-06 – „Was passiert mit den Pfeilen?“ (Mechanik korrekt; Feedback fehlt)

Nachrechnung der im Snapshot gespeicherten Schüsse mit `recoverable`/Terrain/Hash auf .320:
- i67 (Ratten B/C/D): 3 verbraucht, 2 wiedergewinnbar.
- i71 (Ratte A): 1 verbraucht, 1 wiedergewinnbar. i73 insgesamt 3 eingesammelt (beide Kämpfe zusammen).
- i95 (Goblin Lookouts): 3 verbraucht, 0 wiedergewinnbar; deterministische Rolls 0,63983/0,85312/0,67446, Chance pro Treffer 0,5. Kein Bug; 12,5 % Wahrscheinlichkeit bei unabhängigen 50-%-Zügen.
- i105 (Goblin Spearmen): Fan of Blades, keine Pfeile.
- i119 (Chief): 4 verbraucht, 3 wiedergewinnbar. Nicht eingesammelt; beim tatsächlichen Verlassen des Ortes bis i129 verfallen.

Summe 11 Schüsse, 6 potenziell zurückgewinnbar, 3 tatsächlich eingesammelt, 3 zurückgelassen, 5 nicht zurückgewinnbar. Besitz: 8 gekauft + 3 eingesammelt − 11 verbraucht = 0. Die .318–.320-Munitionsbuchung ist hier korrekt. Kein Anlass, die 50 % sofort hochzusetzen.

**UI-Wunsch:** Auch 0 von N wiedergewinnbar sichtbar machen; bei noch ausstehenden Gegnern Gather mit Grund deaktivieren, verfügbare Anzahl beim Verlassen anzeigen (kurzer Hinweis, kein erzwungener Dialog). Nach Kampf weiterhin einmaliges Sammeln, Vergessen/Verlassen führt weiterhin zum Verlust.

### U38-07 – Bogenspiel entwickelt keine eigenen Skills/Passives (bestätigte Anschlusslücke, hohe Priorität)

11 Bow Shot, 3 Fan of Blades. `weapon.bow_shot` wird als Waffenangriff über `weaponAttackOf` erzeugt und ist kein Skill in sheet.skills. `skills.js::noteActorUse` filtert weapon_attack/weapon bewusst vor PP und Growth-Mustern aus. Fan of Blades erhielt zweimal 18 PP (P1 36/75); Evasive Step einmal 15 PP Praxis. Keine Growth-Angebote.

**Vergleich U37-Dolch:** bis zum Level-9-Bereich 15 skill.progress-Ereignisse (18 PP je geeignetem Gebrauch), zwei Growth-Angebote bereits auf Lv3 (Praxis-Passive) und Lv4 (Skill-Kombination). U37 hatte mehr Kämpfe und unterschiedliche tatsächlich erlernte Angriffe (Razor Cut, Long Lunge, klasseneigener Basic Attack) – daher kein sauberer Waffenbalance-A/B-Test. Der strukturelle Unterschied jedoch eindeutig: Bogen-Waffenangriffe können die PP-/Skillentwicklungs-Schwelle gar nicht auslösen, während die dortigen erlernten Dolchtechniken es konnten. Die Bogen-Karrierestilevidenz `weapon.bow` wird im Run erfasst; sie ersetzt aber keine Progressionsspur der Technik.

**Vorschlag zuerst:** den Bogen vom Charakterstart an als echte Spielrichtung mit passenden erlernbaren Bogen-Skills zugänglich machen (U38-01), auch nach einem Waffenwechsel gezielte Lernangebote für benutzte Waffenfamilie; vorhandene Growth/Praxis-/Passiven-Kriterien weiterverwenden statt „jeder Schuss gratis PP“. Prüfen, ob ein normaler Waffenangriff zusätzlich begrenzte Waffenroutine/Style-Evidenz zur Freischaltung passender Lernwege geben soll. Einmal pro geeignetem/gewonnenem Kampf, keine Farm- oder Wiederholungsumgehung. Ziel vergleichbarer **Zugang** zu Entwicklung, keine garantierte gleiche Belohnungszahl je Level.

## 3. Sonstige Beobachtungen aus den Originalen (nicht als neue Großaufträge)

- **U38-08, Waffenbindung:** Fan of Blades mit ausgerüstetem Bogen dreimal ausgeführt, ohne Munitionsverbrauch, aber mit Bogen-ATK und Precision-Schaden. `weaponNeed` schließt nur ATK-Skills mit type_text „Melee“ aus; Fan of Blades hat „Physical / Area“, ammo:null, SHORT. Keine Entscheidung, ob die Technik bewusst unabhängig vom Bogen sein soll; im Startkit/Growth-Paket fachlich klären und über explizite Waffenfamilie/Mechanik statt Textheuristik konsistent machen. Keine allgemeine Klassensperre.
- **Supply-Klarheit:** i25–39 Caravan-Beschaffung korrekt: Spieler kauft Käse (4 Gold) und 3 Rationen (3 Gold), Abgabe verbraucht Käse + 2 Rationen und zahlt 45. Ein Proviant bleibt erhalten. Der Spieler musste im Chat fragen, ob Kauf oder Lieferung gemeint ist. Questkarte: kurze klare Kennzeichnung „Procure with your own supplies or buy them; deliver to the Guild“, Questpreis ist Bruttovergütung. Nicht mit Courier/Lieferauftrag verwechseln.
- **Erzählter Handel:** i30 „Six gold the wrapped dozen“ für 12 Hardtack als Preisbeleg abgelehnt („a price the reply does not name“), anderer Käsekauf erfolgreich. Optional gezielte Gegenprobe total/Bundle-Sprachpreise; keine allgemeine Aufweichung der Buchungsautorität.
- **Boss-Narration:** i120 erzählt Plattenrüstung/zusätzliche fliehende Goblins, obwohl Engine leathers und eine bestehende Chief-Beute gebucht hat. Extraktor lehnt drei inkonsistente Deltas ab; kein extra Loot und keine Phantomfeinde gespeichert. Sichtbare Inkonsistenz, keine neue Mechanik. Bei Gelegenheit Narrator-Bindung an die bereits gebuchte Sieg-/Beutemeldung prüfen.

## 4. Arbeitsweise: vorgeschlagener kompakter Anschlusscheck (aus Nutzerfeedback)

Nutzer beobachtet wiederholt, dass Erweiterungen zwar lokal funktionieren, aber nicht mit anderen vorhandenen Mechaniken verbunden werden (hier: Köcher ohne Outfit-Slot; Waffenwechsel zum Bogen ohne gleichwertigen Lern-/Growth-Zugang).

**Vorschlag zur Ergänzung von 01_ARBEITSWEISE_GPT_CODEX.md (noch nicht als verbindliche Regel geändert):** Vor jeder Mechanikerweiterung kurz die betroffenen bestehenden Anschlussstellen benennen: Start/Erlernen/Growth, Aktionen/Combat, Inventar/Ausrüstung/Handel/Loot, UI/HUD/Feedback, Persistenz/Replays und – falls relevant – Zeit/PULSE. Nur fachlich betroffene Systeme prüfen. Für jeden tatsächlichen Anschluss einen bestehenden gemeinsamen Handler verwenden oder die notwendige kleine Kopplung begründen; mindestens eine End-to-End-Gegenprobe über Systemgrenzen (z. B. Kauf → Ausrüsten → Kampf → Loot → Wachstum). Nicht jedes System neu auditieren, keine zusätzliche große Testsuite je Mini-Patch. Offene Anschlussentscheidung vor Abschluss transparent dokumentieren.

## 5. Empfohlene nächste Schritte

1. **Kleiner Codex-UI-/Mechanik-Korrekturauftrag**: U38-02 und 03/06 (Quiver-Slot, lesbare Buttons, Kampfende/Awareness/Gather; normaler und leerer Recovery-Fall). Die Economy-Mengen und klare Supply-Beschriftung als kleine QoL-Ergänzungen, wenn gut eingrenzbar.
2. **Kompakter Claude-Fach-/Umsetzungsauftrag**: U38-01/07/08 – Startvarianten, vorhandene Bogen-Skills und Growth-Anschluss, explizite Waffenkompatibilität. Selbstpraxis U38-04 kann als getrenntes kleines Paket folgen. Keine neue Gesamtbalance, kein ungeprüftes Buffen der Pfeile. Neue Starterkit-Varianten brauchen gezielte F-Gegenproben.
3. Persönlicher Bogenlauf vom Start, danach weiter in E. F/E-Patch .320 nicht wegen neuer Spielideen wieder einer vollständigen Simulation unterziehen. Das eigentliche E-Rank-Spielgefühl ist in U38 noch nicht getestet.

**Fazit:** starke Verbesserung im Quest-/HUD-Fluss; belegte Quiver-UI- und Gegner-Verknüpfungslücke sowie fehlende Bogen-Progression. Keine neue Beta-/Produktfreigabe, keine Implementierung infolge des Uploads.
