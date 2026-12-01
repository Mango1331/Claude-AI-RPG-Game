# Avereth .281 – unabhängiger GPT-Diffreview Etappe 10

**01.12.2026 · B Paket 2 (2A–2F), lebendigere Ereignisse und gemeinsamer Hinweisplatz.**

**Prüfstand:** [Etappe 10, 1f8f09d65542ffb37893896ee37ae769b8abd387](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1f8f09d65542ffb37893896ee37ae769b8abd387), auf GR1 `3fc13988`. Der beim Einstieg beobachtete Entwicklungs-HEAD war `eb7bf81ac45c2ece3670cd49a892ff23481d9ea1` (GR2-Korrekturcommit). Dessen Befunde und Produktdiff wurden nicht ausgewertet; die Commitüberschrift/Dateiliste war bei der HEAD-Feststellung sichtbar. Kein Abgleich mit GR2, keine Aussage, dass ein Befund auf dem heutigen HEAD noch besteht. Review unabhängig vor Zusammenführung Etappen 10–13. Keine Produktänderung, kein Register-/Kanonentscheid, keine Freigabe und keine bezahlten Modellaufrufe.

**Soll:** [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) §2.2, 2.4–2.6, 4.1–4.6, 10, 12; [Gesamtauftrag .281](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md), Etappe 10. Das Fachplan-Soll wurde aus main `84748956` gelesen; der Etappenbericht ohne GR2 aus `ff97b940`. Codequellen nachfolgend stets relativ zu `avereth-engine/`, auf dem festgeschriebenen Etappencommit.

## 1. Beibehalten / bestätigte Architektur

- Ein gemeinsamer, lesender Hinweisplatz, B vor C bei offenem Fenster, C-Schnittstelle vorbereitet; kein weiterer Ereignisspeicher. Sperre aus `outcome.recorded` ableitbar und revisionsabhängig. Keine zweite Zufallsziehung für neue Spielarten, Hinweise oder Motive. PULSE-Chance, Artenwahl und Dungeonformel nicht durch die neuen Auswahlfunktionen verändert.
- `pulseClaimPause` setzt bei tatsächlicher Unterbrechung `halt=true`, Reisehalt ebenfalls; `hintSlot` überspringt solche Fenster. Nicht als neue Lücke melden.
- Weltbeleg Dungeon über `wanderSlot` nur freier, ungetroffener Minion-Slot der tatsächlichen Ebene/Instanz, kein Guard/Boss; sichtbare Features über `featuresAt`, keine versteckten Fallen. Hinweis selbst erzeugt keine Anwesenheit, Gegenstände oder Buchung.
- Spielarten aus Rules, bestehender Wurf; danger/obstacle behalten ihre eigenen mechanischen Regeln. Gesprächsschutz ist ein Zeilenzusatz, keine Änderung der Chancen.
- PULSE-Tatsache im Pflichtblock `resolved` (P), zusätzliche Anlasszeilen in `occasions` (K), Kappe zwei/140 Token. Genau diese Trennung behalten. Keine neue Modellrunde, keine zweite Kontextarchitektur.
- Schalter `hintSlot` einschließlich nativer Rastpfade und Ausgabe vorhandener Records; produktive Tests belegen u.a. Swipe, Regenerate, Edit, Fold, echte PULSE-Zeile und Schaltervergleich im Testkorpus. Testbericht nennt 8+7 neue Tests und 427/427 betroffene Tests; hier nicht selbst als Gesamtsuite ausgeführt.

## 2. Befunde

### GPT-281-E10-01 [P2, bestätigt isoliert] Unveränderte Thread-Buchung erneuert die Anlassversion

**Soll:** §2.4/2F, GPT-B-04: nur neue relevante Entwicklung hebt die Sperre auf. **Ist:** `src/v4/hint_slot.js:174–193` nimmt `t.updated.turn` als Belegversion. `src/threads.js:215–224` setzt auch bei unverändertem offenen Thread stets `updated: at` und erzeugt `thread.set`. `src/delta.js:896–901` übernimmt die Events. `hintUsed` meldet bei beliebigem `thread.set` desselben IDs true (hint_slot.js:333), selbst bei Wiederholung ohne neue Sache.

**Gegenprobe:** Originalfunktionen aus dem gepinnten Quelltext isoliert ausgeführt, einfache Abhängigkeiten gestubbt: Thread „A lost cart“, offen, Schlüssel `thread:thread.t1.1@1` gesperrt. Exakt gleiche Meldung in Zug 12 liefert `thread.set` mit `updated.turn=12`. `hintSlot` bietet `thread:thread.t1.1@12` erneut an. Identischer Inhalt, neue technische Version.

**Korrekturgrenze:** Gemeinsame Belegversion an eine tatsächlich relevante Änderung binden (Inhalt, Status, Parteien, relevante Orts-/Terminänderung oder belegte neue Entwicklung); reine Wiederholung/Bestätigung darf die Anlasssperre nicht öffnen. Bestehende Thread-Chronologie und Fading nicht blind auf eine neue Semantik umstellen. Diagnostik zwischen Buchung und tatsächlicher neuer Entwicklung unterscheiden. Kein Textklassifikator/Modellaufruf. Gegenprobe: gleiche Meldung mehrfach, andere Hinweise und Zeitablauf; echte neue Entwicklung öffnet genau einmal. Mit C-Absprachen/Absichten in E11 gemeinsam abgleichen.

### GPT-281-E10-02 [P2, bestätigte Integrationslücke] Ausgewählt ≠ tatsächlich im Narratorblock angeboten

**Ist:** `hintFinish` (hint_slot.js:271–284) wählt, setzt auth.hint und occasions; `turn.js:116–129` bucht outcome.recorded. `state.js:457–465` sperrt sofort pro Identität. Erst später baut `context.js:1268–1271,1352–1364` die optionale Quelle und packt sie. `context_sources.js:189,304–395` darf K-Zeilen wegen Profil, Budget, Quellenkappe verwerfen. Ein verworfener Hinweis ist damit trotzdem als angeboten gesperrt. Auch eine vor dem Generieren ausgeschaltete Option kann eine gebuchte Zeile ausblenden.

**Gegenprobe:** Original `packPlan` isoliert: zulässiges Budget 400 (index.js:850), Szene-Kern `npc_compact` 300 + `roster` 150 Token, eine occasion: Kern bleibt, occasion wird mit `flexible_budget` verworfen; Combat-Profil verwirft sie sogar bei 2400 wegen `profile`. Dies ist ein konstruiertes Packing-Beispiel, keine gemessene Häufigkeit im Standardprofil. Die Sperrfolge ergibt sich aus der gezeigten Buchungsreihenfolge.

**Korrekturgrenze:** Auswahl, tatsächlich ausgelieferte Hinweiszeile und Nutzung sauber unterscheiden. Nur die nach festgelegter Angebotssemantik tatsächlich ausgelieferte Gelegenheit sperren, nicht einen Budgetausfall als verbrauchten Anlass behandeln. Revisionsstabile Buchung/Projektion an der bestehenden Requestgrenze; keine zweite Datenbank, kein Hochstufen der optionalen Zeile zu P, keine weitere Modellrunde. Prüfen: budgetbedingt nicht geliefert, später Platz, Swipe, Regenerate, Abbruch, Schalter aus/an, keine erneute Auswahl desselben bereits ausgelieferten Hinweises. Falls bewusst „ausgewählt“ statt „angeboten“ gewünscht ist, explizite Designentscheidung und Doku; bisheriger Auftrag spricht von angeboten.

### GPT-281-E10-03 [P2, Name bestätigt isoliert; Wissensgrenze zusätzlich statisch] Personenhinweis umgeht Namens-/Wissensprojektion

**Ist:** `knownAs` (hint_slot.js:195–202) respektiert zunächst `known_name === ''`, kann dann aber über occupation, template, role oder descriptors[0] ausgeben. `world.js:1746–1765` speichert bei person.named den vollen Namen in descriptors, selbst wenn `heardNamePart` nur einen Teil oder gar nichts ermittelt (`delta.js:192–198`). Die Roh-Deskriptoren sind damit nicht immer Alarics Namenswissen. Auch `whereabouts` (hint_slot.js:157–164) und knownAs lesen `truth(...,'residence'/'occupation')` ohne Sichtbarkeits-/Erwerbsfilter. `truth` ist Weltwahrheit (knowledge.js:92–105), nicht Spielerwissen. Der vorhandene Wissenspfad `witnessed` (knowledge.js:961–970) filtert zumindest secret.

**Gegenprobe:** Original hintSlot und knownAs, synthetischer gespeicherter NPC mit `name:'Nera Black', known_name:'', template:'commoner', descriptors:['nera black']`, abwesend, gemeinsamer bedeutender Moment, passendes Gebiet. Ausgabe: „the nera black (whose name he does not know)“. Damit ist die Namensgrenze im Auswahlpfad tatsächlich offen; Eintrittshäufigkeit des Zustands und secret-Fakt-Herkunft nicht im vollständigen Spiel getestet.

**Korrekturgrenze:** Dieselbe kanonische Spielerwissens-/Identitätsprojektion wie vorhandene Personenkarten nutzen; Rohname/-deskriptor darf nicht durch die Rollen-Fallbackkette wieder hereinkommen. residence/occupation nur aus erworbenem bzw. zulässigem Wissen; anderenfalls neutrale Bezeichnung oder kein Hinweis. Kein neuer paralleler Resolver. Prüfen: ganz unbekannter Name, nur Vor-/Nachname, versteckter voller Name als Descriptor, vertraulicher Wohnort/Arbeit, gleicher Ort aber neuester belegter anderer Aufenthalt; NOT YET SHOWN bleibt erhalten.

### GPT-281-E10-04 [P2, bestätigt isoliert] Ein früher harmloses Individuum macht die gesamte Population harmlos

**Ist:** `populationCandidates` (hint_slot.js:57–79) prüft sämtliche gespeicherten creature-Einträge mit population_at; `harmless=members.length>0 && members.every(e=>e.threat===false)`. Tote zählen mit. Bei meeting wird daraus „the harmless … (they do not attack)“; danger schließt dieselbe Population als Beleg aus. Der Fachplan spricht von harmlosen Lebewesen einer Population, nicht von einer unveränderlichen Harmlosigkeit aller zukünftigen Individuen.

**Gegenprobe:** Nur ein toter Eber mit threat=false und passender Population gespeichert. Original anchorFor liefert im meeting-Fenster „the harmless boar of Wood (they do not attack)“; im danger-Fenster kein Populationsbeleg. Das verändert nicht die Art oder die Kampfregeln, aber die angebotene Ereignisdeutung/Anlassauswahl.

**Korrekturgrenze:** Lokales, aktuelles und belegtes Harmlosigkeitswissen nicht aus historischen toten/entfernten Individuen auf sämtliche neuen Mitglieder verallgemeinern; ggf. neutrales Populationsmotiv oder Atmosphäre. Nicht neue Arten generieren oder PULSE-Verteilung ändern. Prüfen: totes Jungtier, friedliches Einzelwesen, gemischte Population, explizit belegte harmlose Population. Keine mechanische Aggressionsänderung.

### GPT-281-E10-05 [P2, bestätigt isoliert] Motivdiagnose erfasst nicht immer den tatsächlichen Vorfall

**Ist:** `world.js:2688–2718` sammelt Events der ganzen Antwort, und `motifOf` (pulse.js:847–863) nimmt bevorzugt den ersten thread.set, sonst place.created, feature.set oder entity.created. Weder Ereignisbezug zur PULSE-Etappe noch Wiederauftauchen einer bereits bekannten Figur über scene.entered wird berücksichtigt. Der bewusst heuristische Charakter des Logs ist richtig, aber 2C liest die Ausgabe als „Recent incidents“ und beeinflusst den folgenden Erzähler.

**Gegenproben:** Original motifOf: nur scene.entered eines bekannten NPC → null; place.created „Market Square“ + entity.created „travelling carter“ → Markt als Motiv, obwohl ein tatsächlich erzählter Fuhrmann das Ereignis gewesen sein kann. Die Quelle unterscheidet den PULSE-Vorfall nicht von normaler Ankunft/Abwicklung. Konstruiert, keine Behauptung über konkrete natürliche U23-Antwort.

**Korrekturgrenze:** Wo vorhandene Ereignis-/Etappenbelege einen tatsächlichen Vorfall unterscheiden, daran binden; echte bekannte Wiederbegegnung einbeziehen. Falls nicht abgrenzbar, Motiv unbekannt lassen statt geplante Zielankunft, bloße Bestätigung oder gewöhnliches Ortsgeschehen als Vorfall einzutragen. Kein zusätzlicher Extractor-/Narratoraufruf, keine Freitextanalyse. Diagnoseheuristik darf weiter unvollständig sein. Prüfen: geplantes Ziel plus passing event, Bekannter kommt wieder, unveränderter Thread neben tatsächlichem Vorfall, keine neue Buchung.

### GPT-281-E10-06 [P2, bestätigt isoliert] Verwandtschafts-Ausnahme 2C stützt sich auch auf nicht verwendeten Beleg

**Ist:** `anchorFor` wählt einen diagnostischen Weltbeleg; `hintSlot` konkurriert danach mit Thread-/Personenquellen. `motifLine` (hint_slot.js:294–303) unterdrückt die gesamte Erinnerungszeile auch dann, wenn window.anchor.population mit einem alten Motiv übereinstimmt, aber der wirklich ausgewählte Hinweis ein anderer Thread ist. Der Weltbeleg steht in dieser Implementierung nicht selbst im Pflicht-Arttext, sondern wird nur über den gewählten Anker-Hinweis sichtbar. Zusätzlich schreibt eventCue (pulse.js:596–599) pauschal „Avoid repeating a recent incident“; dies ist weich, sollte aber zusammenhängende Fortsetzung nicht entmutigen.

**Gegenprobe:** Original motifLine, letztes Motiv population:wood, offenes trace-Fenster mit gleichnamigem diagnostischem Anker, tatsächlich gewählter Hint type=thread/id=t → null. Der Bezug war im gelieferten Hinweis gerade nicht erkennbar.

**Korrekturgrenze:** Die Ausnahme auf tatsächlich verwendeten/gelieferten Zusammenhang oder klar gebuchten Pflichtbezug stützen; nicht auf einen anderen, nur diagnostisch erwogenen Kandidaten. EventCue gegenprüfen: organische Fortsetzung erlaubt; keine harte Sperre, kein zweiter Hinweis. Im selben Zug mit E10-02 und E10-05 lösen.

## 3. Beobachtungen und dokumentierte Grenzen (kein zusätzlicher Korrekturauftrag)

- E10-W1 Kosten/Abnahme: Etappenprotokoll nennt im 1070-Zug-Korpus nur einen veränderten Zug (+54), Mittel 2318 unverändert. Kein tragfähiger Nachweis für viele offene Fenster, 2D-Personenhints oder lange Kampagnen. Host/N offen; mit bestehenden Smokes und natürlichem Vergleich messen: Anteil offener Fenster, P/K-Auslieferung, tatsächlich nicht ausgelieferte Zeilen, Schlüsselwechsel/erneute Anlässe, Promptdelta je betroffener Zug, Verdrängung, Kosten und organische Ereignisse. Kein neues Budget ohne Freigabe.
- E10-W2 Gesprächsschutz: interlocutorScores verwendet Name in letzter Antwort (nicht notwendigerweise eine Sprechhandlung) und IDs im auth/Resolutions-Baum. Schwelle entspricht der vorgesehenen Näherung; keine neue Prosa-Wortliste einführen. Beobachten, ob zufällige Erwähnung oder ein zukünftiger C-Hint fälschlich als Gesprächsschutz genügt. Danger und echte Unterbrechung unverändert lassen.
- E10-W3 Seltene Spielart: statisch kein zusätzlicher Würfel; 1/20 ist ein Näherungsziel für geeignete offene Fenster. Natürliche Häufigkeit und Ortsmotiv-Plausibilität noch nicht abgenommen.
- Etappenbericht offen: reisende Rollen über stabile typisierte Daten statt occupation-Freitextliste; schwere Verletzung/Haft jenseits Gewahrsam; Motive aus den vier letzten offenen Fenstern; Personen nur sozial außerhalb Dungeon; Kanon und globale Testabnahme später. Keine eigenmächtige Erweiterung. Die tatsächliche neue Vertragsrevision folgt der Gesamtauftragsgrenze.

## 4. Prüfmethode und Abnahme

Gelesen: Fachplan-Soll, Gesamtauftrag, Etappenprotokoll, Commitdiff-Dateiübersicht, betroffene hint_slot/pulse/context/context_sources/state/domain/world/threads/knowledge/turn-Pfade und r281_b2/r281_hint_slot-Testfälle. Isolierte JS-Ausführung aus unveränderten Quelltextfunktionen (Importabhängigkeiten minimal gestubbt bzw. packPlan und motifOf ohne Imports); konkrete Gegenbeispiele oben. Die Prüfungen sind keine vollständige npm-/Host-Reproduktion: kein lokaler Repo-Checkout, kein SillyTavern-Host, keine bezahlten Calls. Keine Korrektur implementiert. Befunde vor Zusammenführung mit Claude GR2 am tatsächlichen finalen HEAD erneut prüfen, bereits korrigierte nicht doppelt beauftragen. Prioritäten P2 sind GPT-Arbeitsbewertung, keine bestätigte Release-Entscheidung.

**Fazit:** Architektur GO zur Beibehaltung; sechs zusammenhängende Randbefunde vor natürlicher Abnahme gegen GR2 abgleichen. E10-01/02 und E10-03 sind besonders relevant für das Langzeit-Ziel der Kontinuität. Keine pauschale Rücknahme der Etappe; keine Freigabe des Gesamtbuilds.
