# Build .282 – konsolidierter Korrekturpatch nach .281 (Paketprotokoll)

**Grundlage:** [Patchplan .282](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9f26d71ceaa4e6f40bdfc32c65aa183c67248609/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md) einschließlich §9 (E1-B, E2-A, E3-C, GPT-282-01–04; ENT-369–384). Ausgangsprodukt .281 `8d49ec3a`, Entwicklungsbranch vor Beginn `6fcf20f6`. „Rot“ heißt: der neue Test schlägt auf einer Kopie von `8d49ec3a` fehl; „Grün“: er läuft auf dem Paketcommit durch.

**Basismessung vor Beginn:** Node-Suite auf `6fcf20f6` 4214/4215; der eine Fehler ist eine Zeitmessung (`cmd.interpreted.ms` 1 statt 0) in `r281_hint_slot.test.js` „2F switch“ – ein Testwerkzeugfehler, kein Produktfehler (wird mit K12 im Test normalisiert).

---

## K1 – Event-/Fold-Integrität und Revisionssicherheit

**Ausgangsursache.** Der Fold prüfte einige Vorzustände (Münze, XP, laufender Kampf bei `encounter.updated`, freie Punkte), aber nicht alle Voraussetzungen einer Buchung. `quest.created` ersetzte einen bestehenden Vertrag vollständig (nur mit Auditzeile); `dungeon.cleared` schrieb Gutschriften auch für nicht stehende Instanzen und Wiederholungen; `sinceTaken` ordnete nur nach Turn/Minute.

**Änderungen.**
- `v4/domain.js quest.created`: Eine Wiederholung ersetzt den bestehenden Vertrag nicht mehr (Bedingungen, Fortschritt, Anker, `clear_credit` bleiben); Auditzeile „kept“. Kein Fold-Stopp (ENT-340), Prüfer lehnt weiter ab, freie ID-Vergabe unverändert.
- `v4/living.js dungeon.cleared`: Nur die erste gültige Räumung der stehenden Instanz setzt `cleared` und schreibt Gutschriften; erworbene Gutschriften bleiben.
- `host.js absoluteMismatch` (nur Lesevergleich am Vorzustand): `encounter.ended` mit laufender Kampf-ID; `quest.status.from` (gleicher Status bleibt harmlos); `guild.promoted` mit Mitgliedschaft, Ausgangsrang und – neu aufgezeichnet – `need` (Zahl der vollen Verträge des Rangs); `level.up` mit neu aufgezeichneter Schwelle `need` (Level-Folge und XP); `growth.bound` und `skill.learned` (neu mit `goal`) nur mit der gebundenen Handbuch-/Steinquelle in seiner Hand; `stat.assigned` des Spielers nie in laufendem oder beginnendem Kampf. Ältere Formen ohne die neuen Felder werden wie bisher gelesen.
- `state.js`/`v4/domain.js`: Fold-Index `marks` (kein eigenes Event): Aktivierung eines Vertrags (`history[].mark`) und Ende eines Individuums im Kampf (Tod, Flucht, Kapitulation: `end_marks`). `living.js sinceTaken` ordnet danach; ein Ende ohne Marke zählt nicht; Verträge ohne Marke wie bisher.
- E1-02: Hostprobe – das Editieren einer alten Spielernachricht über den Edit-Handler (`onEditedV4`) nimmt ihren Record aus dem Fold. Auf den Produktpfaden nicht als Fehler erreichbar; keine zusätzliche Erkennung (Beobachtungspunkt: Bearbeitung außerhalb der Erweiterung).

**Befunde erledigt:** GPT-281-E1-01, E1-03, E3-01, E3-05 (C.1), E7-04/05, Etappe-1 T6-Grenze `guild.promoted`; E1-02 als nicht erreichbar dokumentiert (BP).

**Rot/Grün.** `tests/v4/r282_k1.test.js` (6 Tests): auf `8d49ec3a` 5 rot (1–5), Probe 6 grün; auf dem Paketstand 6/6 grün.

**Angepasste Tests (begründet).** `r281_f0` (Wiederholung ersetzt nicht mehr); `fix157_ui_qol`, `patch_batch3_guild_purchase` (eine neue Räumung ist die der erneuerten Ebene, nicht ein `cycle+1`-Event auf der alten geräumten Instanz); `patch81` (Vorbedingung „Vertrag unter 8.1 gebucht“ ergänzt die eigene Buchung statt ein zweites `quest.created`); `patch8_lib.hero` (Stärkung mitten im Kampf setzt den Bogen direkt statt `stat.assigned` im Kampf).

**Schutzfälle.** Betroffene Dateien (102 Testdateien mit Gilde, Räumung, Partyarbeit, Lernen, Level, Prüfer) grün bis auf die Replay-Fingerabdrücke (neue Felder `need`/`goal`; Einordnung in der Abschlussabnahme).

**Grenzen.** Historische Records ohne `need`/`goal` werden wie bisher gelesen. Kein Vollscan je Zug, kein F12-Vorgriff.

---

## K2 – Besitzautorität und Gegenstandsidentität (E2-A)

**Ausgangsursache.** Ein autorisierter TAKE wurde an drei Stellen verschieden gelesen: bedingtes USE (Fallback-Objekt ohne Halter-/Mengenprüfung, bei einem einzigen genommenen Ding ohne Namensbezug), `objectNew` (GR1-Lockerung `handedOn`: fehlender `object.move` genügte als Beleg eines zweiten Stücks; freie Behälterworte trennten Stücke; Meldungen derselben Antwort zählten nie als bekanntes Stück) und `bindReported` (irgendein TAKE der Antwort setzte die Ankersache in seine Hand, auch aus einer verschlossenen Truhe und unter fremdem Namen).

**Änderungen (`v4/world.js`).**
- Ein Leser `takeStepsFor(...namen)`: die TAKE-Schritte dieser Antwort, deren eigene Worte das Ding meinen. Kein neues Event, kein zweiter Resolver.
- Bedingtes USE: Auswahl nach den Worten des eigenen TAKE-Schritts auch bei nur einem genommenen Ding; vor dem Verbrauch Halter `pc` und ausreichende Menge, sonst „NOT USED … no longer his“.
- `objectNew` (E2-A): weiteres gleichnamiges Stück bei derselben Person bzw. am selben Fleck nur mit eigener Evidenz – anderer Halter, echtes Merkmal des Ortes (`featureKey`: Behälter/Weg als Feature) oder ein Auftrag, an den das bekannte nicht gebunden ist. Fehlender Move, andere Behälterworte oder eine höhere gemeldete Menge allein belegen kein neues Stück; eine zweite Meldung in derselben Antwort ist dasselbe Stück. TAKE-Pfad: gegen ein Stück in fremder Hand genügt eine genannte Ortsquelle, gegen ein Stück des Ortes nur ein anderes Feature.
- `bindReported` (P1 C.4): nur der TAKE-Schritt, der die Ankersache meint, nimmt sie; ohne ihn gefunden, nicht genommen. Eine geschlossene Truhe verweigert Fund und Bindung (und den Fallback dieses TAKE). Eine Meldung eines anders benannten Dings unter dem Anker bindet nicht.
- Geschenke: eine NPC-Übergabe (`object.new` beim Geber + `object.move`) bleibt neben einem unabhängigen TAKE möglich und gilt nie als dessen Erwerb oder USE-Ermächtigung.

**Befunde erledigt:** GPT-281-E5-01/02, E9-03 (C.2), E12-01 (TAKE-Teil, P1), §9 Nr. 26/27 (E2-A); Claude-GR1 OBJEKT_ZWEITES_STUECK-Belegform (Rest). S5 erhalten (Leichen-TAKE unverändert).

**Rot/Grün.** `tests/v4/r282_k2.test.js` (3 Tests): auf `8d49ec3a` 3/3 rot, jetzt grün (enthält Regenerate-Probe ohne Respawn).

**Angepasste Tests (E2-A, begründet).** `r281_resolution` OBJEKTIDENTITAET_STAPEL (6): „shelf“/„saddlebag“ als freie Worte begründen kein zweites Stück mehr, ein Feature schon; `r281_gr1_context` OBJEKT_ZWEITES_STUECK (1): Hobs zweites gleichnamiges Messer ohne eigene Evidenz wird wieder abgelehnt (anders benanntes Stück bleibt möglich); `continuity210_objects` (Hämmer: Truhe als Feature); `patch_run14_world` (zweimal derselbe Name beim Geber = ein Stück, dessen Übergabe gebucht wird).

**Grenzen.** Ein beschreibend gemeldetes zweites gleichnamiges Stück ohne eigene Quelle bleibt konservativ abgelehnt (Korrekturzeile nennt den Weg); E2-B (typisiertes Herkunftsfeld) ist nicht beauftragt. Der in C.2 genannte Fall „entfernter bekannter Gegenstand neu erzeugt“ ist nicht reproduziert (BP).

---

## K3 – Questanker, Zielerfüllung, Partyarbeit, Abrechnung und Startbrett

**Ausgangsursache.** Verfügbarkeit, Identität und Zeitpunkt wurden jeweils an einem anderen Ort als der Buchung geprüft.

**Änderungen.**
- `contract_terms.js recoverableWhy` (ein Leser für Aushang und Annahme); `guild.js acceptContract`: Ist die Sache eines gelisteten Vertrags v2 inzwischen bei der Gilde oder endgültig fort, keine Annahme; der Aushang wird über `listingsGone` (withdrawn) zurückgezogen. Verkaufte/liegende Sache bleibt annehmbar.
- `anchors.js sameAnchorThing/anchorAt`: explizite Identität vor Name+Art+Ort – Weltanker und Vertragsanker sowie abweichende Beschreibungen verschmelzen nicht (Fehler bzw. Brettablehnung → Ersatzjagd).
- `world.js`: Partyarbeit eines REACH gehört den Mitgliedern, die bei der Zielbewegung mit ihm kamen (Schnappschuss je `scene.moved` bis zur nächsten Bewegung oder Partyänderung), nicht der Gruppe bei späterer Auswertung.
- `world.js` Hallenankunft: Vertrag v2 nach `contractSettlement` (gewählte oder einzig verbliebene Teilstufe) am autorisierten Ankunftszeitpunkt; danach in der Halle Gezeigte hören den Bericht noch (`reportEvents`, ohne Dopplung).
- `guild.js slipMarks`: Siegel eines aktiven Vertrags v2 folgt dem aktuellen Zustand (READY → nach Verkauf die noch erreichte Teilstufe bzw. „OPEN AGAIN“); frühere Marken bleiben Historie.
- S14/GPT-282-04 (`guild.js startBoard/introSubstitute`, `runtime.js generateBoard`): Erstes Brett einer neuen Kampagne trägt eine Einstiegsjagd. Prompt des Startbretts nennt sie in einer Zeile (`board-5.7`). Fehlt sie in einer gültigen Antwort, setzt die Engine eine aus derselben Antwort (Jagdort + schwacher Level-1-Bauplan, Auszahlung am unteren Leitwert) über alle Brettprüfungen ein: in freien Platz, sonst anstelle einer Jagd (bevorzugt gleiche Art am gleichen Ort). Ungültige Antworten behalten zuerst die bestehende Reparatur; danach Einsatz ohne weiteren Aufruf. Spätere Bretter unverändert; im offenen Profil keine Brettablehnung wegen fehlender Einstiegsjagd (kein Zusatzaufruf).

**Befunde erledigt:** GPT-281-E12-01 (Ankerteil), E12-02, E12-03, E12-04, E12-06 (C.5), E12-07; S14 mit GPT-282-04.

**Rot/Grün.** `tests/v4/r282_k3.test.js` (6 Tests): auf `8d49ec3a` 6/6 rot, jetzt grün.

**Angepasste Tests (S14, begründet).** `fix159_board` (Doppelfehler: jetzt Brett mit Engine-Einstiegsjagd statt keinem Brett), `user08_entry_board` (Wolfsrudel am Fährweg → einzelner Wolf; Problemfälle 4/5 Aushänge), `user09_10_daily` (5 statt 4 Aushänge), Versionsprüfungen `board-5.7` (`r281_contract_v2`, `r281_campaign`, `patch841`); `r281_hint_slot` „2F switch“: gemessene Interpreterzeit wie im Replay ignoriert (Flake).

**Grenzen.** Findet sich in der Antwort kein Jagdort, an dem ein schwaches Level-1-Individuum alle Prüfungen besteht (etwa nur fest besiedelte Orte anderer Art), bleibt das Brett ohne Einstiegsjagd; das wird als Notiz (`notes`, „S14 limit“) ausgewiesen, nicht als Erfüllung ausgegeben. Bericht bei Abrechnung erreicht Personen, die bis zum Ende der Antwort in der Halle gezeigt werden; nach Verlassen der Halle nicht mehr.

---

## K4 – Soziale und mechanische Autorität (S9, S10, S11, GPT-282-03)

**Ausgangsursache.** Typisierte soziale Meldungen wurden auf „Textstelle stammt von der Person“ geprüft, nicht darauf, ob der Inhalt das gemeldete `kind` belegt (Haltung, Meinungswechsel, Pläne, Zitate, Geldübergabe).

**Änderungen.**
- `knowledge.js stanceShown` (P1, S11): `hostile` verlangt eine eigene Tat der Person als Handelnde (kein Passiv „was struck by“), gerichtet gegen Alaric oder seine Seite (Name oder him/his), nicht verneint; `ally` eine nicht verneinte Zusage/Tat; `stand_down` darf das Ende verneinend sagen. Über vorhandene Akteurs-, Namens- und Polaritätsleser; unklar bleibt sozial (`attitude_social`). `world.js stanceRefusal` nutzt sie; `attackCommitted`, Drohungsregel (ENT-143) und Parteiregel (§9 Nr. 32) unverändert.
- `knowledge.js overcomes` (S9, C.3): Gegenfacette überwindet nur im selben Sachbezug (geteiltes Sachwort der Notizen; eine allgemeine neuere Notiz überwindet jede ältere Gegenfacette); `regardOf` und `regardTurn` (Einladungsschlüssel) lesen dieselbe Regel.
- Pläne (`threads.js`, `world.js`): Aktualisierung/Abschluss unter einer Plan-ID nur durch dieselben Personen oder ihren Übermittler; ein abgeschlossener Plan wird nicht unter seiner ID wiedereröffnet; Hörensagen und „concrete“ ohne gültiges Fenster werden als Möglichkeit gebucht; Wechsel zu `habit` erbt kein Datum; Hörprüfung liest Abgänge/Ankünfte der ganzen Antwort (unabhängig von der Delta-Reihenfolge).
- S10/GPT-282-03 (`knowledge.js sharedDevelopment`, `world.js anchorRefusal`): Ein bis zum Ende gemeinsam gefochtener Kampf oder eine abgerechnete Vertragsarbeit der Person in der laufenden sozialen Spanne (nach früher Geteiltem) eröffnet einen späteren Anlass für einen Persönlichkeitsanker – nur mit gezeigter Gewohnheit (always/usually …); Augenblicksverhalten nach einem Routinekampf oder Zeit allein genügen nicht. Die soziale Spanne (und damit eine Händlerbegegnung) bleibt unverändert.
- Zitate und Übergaben: `invitationShare` – ein Anteil nach seiner Quote bedingt sie weiter (beides → Gespräch); vorher genannt und verworfen bleibt dahinter (.280). `spokeBeforeLeaving` – Zahlen der Aussage (Level 2) müssen im Zitat stehen. `giftFree` – verneinte Übergabe oder ein mit Doppelpunkt eingeleitetes Versprechen zahlt nicht.

**Befunde erledigt:** GPT-281-E11-01 (C.2, P1), E11-02, E11-03, E11-07 (C.3), E4-04, E5-06, GR2-offen „Plan-Hörtest Delta-Reihenfolge“; S9, S10, S11 umgesetzt; E4-03 teilweise (Zahlen).

**Rot/Grün.** `tests/v4/r282_k4.test.js` (5 Tests): auf `8d49ec3a` 5/5 rot, jetzt grün.

**Angepasste Tests (S9, begründet).** `r281_c1` Projektion und `r281_c3` Wiederholungssperre: die Dankesnotiz trägt jetzt denselben Sachbezug wie der Groll (geteiltes Sachwort); zusätzlich Gegenprobe „Kräuterwissen vs. Zahlungsehrlichkeit“ (stehen nebeneinander).

**Grenzen.** E4-03 „The weather is fine“ als wörtliche Kopie für ein Führungsangebot ist ohne Klassifikator nicht von einer Paraphrase zu trennen (GPT-280-04 schützt Paraphrasen); umgesetzt ist nur die Zahlenbindung (Beobachtungspunkt). Ein gleichsinniger Meinungswechsel ohne geteiltes Sachwort bleibt konservativ nebeneinander stehen (Einladung bleibt gesperrt, bis eine andere relevante Änderung eintritt). Der PULSE-Halt als dritter S10-Kandidat ist nicht eigens erfasst (Kampf und Vertrag decken die häufigen Fälle).

---

## K6 – Handel: Positionen, Zahlen, Verbindlichkeit und eine Projektion (S13, GPT-282-03)

**Ausgangsursache.** Buchungsgrenze und Projektion lasen Handelspositionen verschieden; die Auswahl wertete spätere oder fremde Verkäufe mit; eine Neubepreisung kannte weder Positionsidentität noch Begegnung.

**Änderungen.**
- `commands.js tradeTarget`: Eine Gebotsdeckung zählen nur seine Verkaufsschritte an diesen Käufer im selben Abschnitt (bis zum nächsten GO/Reiseschritt).
- `trade.js wordsChoose` + Handler `offer.accept`: Mehrere separat bepreiste Positionen, die der Planner wählte, gelten nur, wenn seine Worte sie wählen (Name, gemeinsamer Name „both rooms“, „both/all/everything/the lot“ für alles Offene) oder als Paket mit Gesamtpreis; sonst Rückfrage. HUD-Kauf unverändert.
- `trade.js bookPurchase`: Begleiterbestand wird über alle Positionen derselben Ware aggregiert.
- `economy.js coinEvidence`: Tausender-/Millionenwort, Vorzeichen („minus“, „-5“) und Zahlen jenseits sicherer Ganzzahlen sind unklar, nie eine Teilzahl.
- `world.js` Angebote: Unverändert erneut gemeldete Position (gleicher Name, Preis, Menge, Bedingung) bleibt dieselbe (ID, `sold`); nur Neues wird angeboten. S13/GPT-282-03: Eine Preiserhöhung offener Positionen durch denselben Verkäufer in derselben Begegnung (soziale Spanne, `socialSince`; Zustände ohne diesen Index: derselbe Besuch) wird nicht gebucht („PRICE STANDS“); Senkung möglich; spätere Begegnung darf neu bepreisen. Gemeinsame Tat/Persönlichkeitsentwicklung ändert die Begegnung nicht.
- Projektion (`context.js tradeHere`, `catalog.js`): `max_cp` vor `any_price`; Bedingung einer nicht bindenden Position sichtbar; Gebot für nicht mehr Gehaltenes entfällt bzw. ist `gone` markiert; Paket nur ohne Einzelpreise; anderweitig verschwundenes Los mit Rest statt vollem Los.

**Befunde erledigt:** GPT-281-E5-03/08, E5-04, E5-05, E5-07, E8-02 (Rest), E9-06 (Rest), GR2 Nr. 19 (anderweitig verschwundenes Los); S13 mit GPT-282-03 (Handelsseite).

**Rot/Grün.** `tests/v4/r282_k6.test.js` (6 Tests): auf `8d49ec3a` 6/6 rot, jetzt grün.

**Angepasste Tests (begründet).** `patch_run20_technical` Neubepreisung: in derselben Begegnung jetzt Senkung 10 → 8 (Erhöhung wird nicht gebucht, eigens geprüft).

**Grenzen.** „Deal.“ ohne Positionsnamen bei mehreren Einzelpositionen ist jetzt eine Rückfrage, auch wenn der Planner die richtigen Positionen gewählt hätte (bewusst konservativ nach E5-08). Eine Senkung gilt ohne Prüfung, wer sie anstieß.

---

## K7 – Ausrüstungsprofile und konkrete Stücke (S6, S7, S8-Rest)

**Änderungen.**
- `engine.js heldWeapon` (S6, E6-01): gezeigte Waffe als vollständiges Stück (`wornPiece` mit Profil: Rang, Qualität, Wert) aus derselben Tabelle wie Markt/Fund (`balance`); „fine E-Rank long sword“ bleibt E/fine/ATK 20/350.
- S7: Bei Erstausstattung eines Abenteurers über F wird eine nur nach Art benannte Waffe („a sword“) zum rangpassenden Stück dieser Art (`starterPiece`); ausdrücklich bestimmte Stücke (Qualität, Rang, Material, Besitzangabe) bleiben, kein Aufwerten.
- S8-Rest: Ein beim ersten Bogen tatsächlich gehaltenes Waffen-/Rüstungsobjekt ist die etablierte Ausrüstung (Objekt steht hinter dem Stück).
- `commands.js equip` (E6-02/05): Konkretes Objekt aus einer Vorlage wird als es selbst getragen (ID, Quelle, Lieferherkunft bleiben; Rückgabe über denselben Pfad); als Werkzeug typisierte Dinge sind nicht über einen Vorlagennamen tragbar.
- `trade.js bookPurchase` (E6-03): Ein vom Verkäufer getragenes Stück wechselt den Besitzer erst nach dem Ablegen (keine ungefragte Entwaffnung).
- `loot.js`/`domain.js` (E6-04): Bewegte Beute unter Erlösabsprache trägt `source.proceeds`.
- `world.js` (I3-Rest): Ohne typisierte Antwort (`equipment: null`) macht ein Waffen-/Rüstungswort nur als Kopfnomen Ausrüstung („sword belt“ keine).

**Befunde erledigt:** GPT-281-E6-01, E6-02/05, E6-03, E6-04, E6-W2 (Schutzfall über konkrete Identität), §9 Nr. 12; S6, S7, S8-Rest.

**Rot/Grün.** `tests/v4/r282_k7.test.js` (6 Tests): auf `8d49ec3a` 6/6 rot, jetzt grün. Balancegegenprobe: F-Gegner mit „fine sword“ hat ATK 14 wie Marktware statt 8 (Test 1).

**Angepasste Tests (S6/S7/E6-02, begründet).** `patch9a` (Bandit „short sword“ und Bauer „rusty knife“ nach der gemeinsamen Tabelle), `r281_e1` (gezeigte „fine longsword“ jetzt mit Profil F/fine; zusätzlich „a sword“ → E), `patch3` (aufgenommener Stab wird als Objekt getragen).

**Grenzen.** Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen ist Beobachtungspunkt der natürlichen Abnahme (keine weitere Balanceänderung).

---

## K8 – Reisechronologie, Dungeon-Roster und Ankunftskette

**Änderungen (`v4/world.js`, `v4/living.js`, `v4/settlement.js`, `context.js`).**
- Haltgrenze: Eine Ankunft am Ziel eines früheren Schritts gilt nur vor dem gebuchten Halt (Rückkehr nach dem Halt ist ein Schritt darüber hinaus; E2-01). Eine erzwungene Verlagerung umgeht den Straßenhalt nur mit ihrem Beleg (`forcedRelocation`), nicht mit bloßem `forced_by`-Text (E2-02).
- Etappenstart: Haltegruppe und Unterwegspunkt nur, wenn der Start der Etappe (Ziel des vorigen Schritts) in dieser Antwort als erreicht gilt (E2-03, Teil K8.2).
- Mitreise: Eine Ankunft nimmt nur die Begleitung des Schritts mit, den sie beendet (bzw. der Etappe unterwegs), nie die aller Schritte der Nachricht (E2-04).
- Reservierte Begegnung: Auch in einer vor der Erneuerung besuchten Sektion steht die für die stehende Instanz platzierte Begegnung da, wenn die Erzählung sie nicht bringt (E3-04).
- ENCOUNTER STANDING HERE nennt nur die dort stehenden Individuen (`openEncountersAt`-IDs), nicht Tote oder anderswo Stehende (E8-04).
- `settlement.js arrivalChain`: Siedlungszeile und Ankunftskarte lesen die geordnete Kette erreichbarer Schritte (GO und `journey.continue`); Verweigerung oder Halt beenden die Kette an ihrer Stelle; höchstens eine Zeile (E13-01/02).

**Befunde erledigt:** GPT-281-E2-01/02, E2-03 (Rest), E2-04, E3-04, E8-04, E13-01/02. Teilweise: E2-05 (Zeit wird weiterhin nur an tatsächlich gebuchten Ankünften gebucht; ein eigener Rotfall wurde nicht gefunden).

**Rot/Grün.** `tests/v4/r282_k8.test.js` (2 Tests): auf `8d49ec3a` 2/2 rot, jetzt grün; `k279_gpt278` um den unbelegten `forced_by`-Fall ergänzt (rot auf `8d49ec3a`). Schritt-/Mitreise-/Startkorrekturen ohne eigene Rotprobe, abgesichert durch 2.720 Reise-, Dungeon- und Siedlungstests (grün).

**Angepasste Tests.** `k279_gpt278` „a forced move stands“: der erzwungene Weg trägt jetzt seinen Beleg aus der Antwort („march him … into“); ein bloß behaupteter bleibt am Halt.

**Grenzen / zurückgestellt.** E3-03 (Dungeon-GO mit Begegnung am Endpunkt als Halt, `viaStop` nach erreichtem Halt) nicht klein reproduziert – als Beobachtungspunkt geführt, kein Umbau. Erzwungene Verlagerungen mit Verben außerhalb des bestehenden Belegleser-Vokabulars werden am Halt abgelehnt (Korrekturzeile; Beobachtungspunkt).

---

## K5 – Personenidentität und Wissensprojektion (E1-B)

**Ursache.** Identitätsbindung und Wissensprojektion liefen über mehrere Lesarten: `makeResolver` (vor `resolvePersonRef` aufgerufen) wählte bei gleichrangigen Namensvettern den ersten Treffer, die V3-Brücke band einen Neuling über `ref` = Name zurück an den ausgeschlossenen Namensvetter, `adopt` legte bei offener Mehrdeutigkeit eine dritte Person an; `distinct_from` konnte nur eine ID tragen. Projektionen lasen Weltwahrheit statt Spielerperspektive (Ersatzhandle aus Namensdeskriptor, aktueller Weltort, privates Weltwissen ohne Kennzeichnung, wahrer Name in harten Fakten).

**Änderungen.**
- `v4/identity.js resolvePersonRef` (E1-B, ENT-378): `distinctFrom` ist eine Menge. Neuanlage nur, wenn jeder Namensträger ausgeschlossen ist; sonst Mehrdeutigkeit mit allen Kandidaten (`remaining`: noch nicht ausgeschlossene). Einzel-ID bei eindeutigen Fällen unverändert.
- `v4/world.js person.new`: `distinct_from` als String oder Liste; Korrekturzeile nennt alle Kandidaten und die noch nicht ausgeschlossenen; Namenserweiterung (`extensions`) gilt als abgegrenzt, wenn jede erweiterte Person ausgeschlossen ist.
- `delta.js makeResolver` (E9-01/02): zwei gleichrangige Personen desselben ganzen Namens (beide hier, beide fort) ergeben keine Bindung; eine anwesende Person bleibt die gemeinte. Kreaturen sind ausgenommen (sie teilen den Artnamen planmäßig und werden über Labels geführt; Schutz testrun_v8 „rat1 bit his calf“).
- `delta.js` Brücke (E9-02): Ein Neuling wird über einen `ref`, der eine Person gleichen (oder von ihm erweiterten) Namens findet, nicht an diese gebunden. `adopt`: ein Name mehrerer bekannter Träger erzeugt keine dritte Person; `enter` lehnt mit allen Kandidaten ab.
- `content/deltas.json` **delta-1.21**: `person.new.distinct_from` ist `string|string[]` (Schemafeld `many`, `v4/extract.js`); Summary und PERSON-CONTINUITY-Regel nennen die Liste. Keine andere Feldänderung.
- `v4/hint_slot.js knownAs` (E10-03 Rest, GPT-GR2 C.1): Spielerprojektion (`knownLabel`, `lookOf`); kein Deskriptor, der nur den unbekannten Namen buchstabiert; Beruf nur öffentlich oder gewusst.
- `context.js whereLines` (E8-05): NOT HERE nennt den Ort nur, wenn Alaric ihn kennt (`known` ≠ `unknown`); der letzte bezeugte Ort steht weiter auf der Karte (`witnessed`).
- `knowledge.js witnessed` (E8-05): ein nicht öffentlicher Fakt ohne PC-Wissen ist als „(world, not known to Alaric)“ markiert. Öffentliche (erzählte) Fakten bleiben unmarkiert: die PC-Wissensdatei führt Erzählfakten nicht (User21 M78: 0 von 22), eine Markierung dort wäre falsch.
- `knowledge.js perspectiveLabel` (E8-05): ESTABLISHED FACTS und „established ties“ nennen Personen mit nicht (vollständig) gesagtem Namen über `playerLabel`.
- `knowledge.js pcNameRecipients` (E4-01/02): Flüstern „to her/him“ behält die `quiet`-Grenze; geschriebener Name: Nennt die Nachricht die Schreibfläche („on a slip of paper“, „sign the ledger“), zählt nur ein Lesen genau dieser; ohne Flächenwort bleibt das bisherige Lesen (Schutz testrun_v8 M9/M10).
- `v4/guild.js reportEvents` (E12-05): Bericht nur an `deskStaff`.
- `v4/world.js person.named` (GR1-Rest): auch per ID nur `heardNamePart` (Quellenmodell).

**Befunde erledigt:** GPT-281-E9-01/02, §9 Nr. 25/28/49 (E1-B), E10-03 Rest/C.1, E8-05, E4-01/02, E12-05, GR1 `person.named` per ID.

**Rot/Grün.** `tests/v4/r282_k5.test.js` (9 Tests): auf `8d49ec3a` 9/9 rot (Test 8 zusätzlich, weil `reportEvents` dort nicht exportiert war; die Verteilung an alle Wahrnehmenden ist dieselbe Ursache), jetzt grün.

**Angepasste Tests.** `r281_gr1_context` (ID-Pfad von `person.named`: bisher ausdrücklich „wie bisher“ geschützt, jetzt Quellenmodell; neuer Positivfall „said in full“); Versionslisten in `fix144_finance`, `fix183_e3_v1`, `r281_use_ammo` um delta-1.21.

**Gesamtlauf nach K5.** 4.258 Tests, 4.251 grün; offen nur die Replay-Abweichungen (A1/C, C-Review: Klassifikation in der Gesamtabnahme), der behobene Rattenfall, die drei Versionslisten (angepasst) und eine Laufzeitgrenze unter Parallellast (`r281_invariants`, einzeln grün).

**Grenzen.** Flüstern per Pronomen bei mehreren Zuhörern erreicht niemanden (kein Pronomenauflöser; konservativ, Beobachtungspunkt). Sprecher ≤ 3 Buchstaben (Etappe 11, Tam-Fall E8-06) wird mit K11 behandelt. Replay `b18-rogue#366` wird in der Gesamtabnahme klassifiziert.

---

## K9 – Kampf: Zielwahl und Sprint (S1, S2, GPT-282-01/02; S3/S4 als Schutz)

**Ursache.** Ein Kiting-Gegenmittel fehlte: Ein Nahkämpfer außer Reichweite kam pro Zug nur einen Bandschritt näher, ein zurückweichender Fernkämpfer hielt den Abstand dauerhaft. Die .279-Ausweichregel (unerreichbarer letzter Angreifer → erreichbares Ziel) galt für alle Akteure gleich; `fixed.sapient` erfasst keine Kreatur.

**Änderungen.**
- `combat.js sprintAction` (S2, GPT-282-01, ENT-381): zwei Bandschritte als ganzer Zug (`combatSlot` „whole“ wie die Flucht) in **beiden** vorhandenen Geometrien, ohne neue Geometrie. Partylinie: zweimal `projectedStep`, beide vor dem Commit geprüft; Kante → Ablehnung. Relativer Solokampf: Alaric verschiebt die Bänder der Gegner (oder des Fokus) zweimal, jeder Schritt muss mindestens einen Gegner bewegen; ein anderer Akteur nie über LONG hinaus (das wäre Flucht). Ein Schritt ohne Bewegung (der erste reicht schon) ist kein Sprint. Ablehnung bucht nichts (keine Teilbuchung), kein Angriff, keine weitere Aktion, keine Flucht, keine Reaktion (S3), kein Fluchtmalus (S4).
- Spieler: `singlePcAction`/`orderedPhase` (Sprint nur allein), `engine.js pcActionOf` (nur im Kampf), HUD `action_input.js` (Aktionen „Sprint heran/weg (ganzer Zug, zwei Bänder)“, Prüfung auf dem stehenden Kampf, `hudCommands` → `move` mit `sprint: true`, HUD-Bindung), `action_composer.js` (im Kampfpanel), Planner **plan-c0.4** (`move.sprint` optional true|null; eine Zeile der Befehlsliste, eine Kampfregel, Bindungszeile für die HUD-Auswahl; mit einer weiteren Aktion bleibt es der gewöhnliche Schritt).
- Gegner und Begleiter (`npcAct` → `closeIn`): Wo der Angriff nach einem Schritt nicht reicht, sprintet der Akteur, wenn beide Schritte legal sind; sonst wie bisher ein Schritt. Begleiter („Taktik“) über denselben Pfad.
- `combat.js pursuesRanged` + `party_line.js lineTarget({pursue})` (S1, GPT-282-02, ENT-382): Taktisch denkend ist, wer laut vorhandenem Profil nicht instinktiv ist und einen Charakterbogen, einen humanoiden Körperbau (`monsters.json loot.anchors.*.humanoid`: Goblins, Oger – der Goblin Chief) oder `sapient` hat. Er darf einen gefährlichen Fernangreifer behalten, obwohl ein anderer erreichbar ist: dessen letzter Treffer kam aus Reichweite (Angriff reicht über ENGAGED hinaus), er hat ihm mindestens so viel Schaden zugefügt wie jeder erreichbare Gegner, und Annäherung ist möglich. Keine Pflicht: Wer in Reichweite mehr Schaden machte, bleibt Ziel. Instinktive Tiere behalten die Erreichbarkeitsregel; erklärte Ziele und Schutzziele haben Vorrang. Kein Aggrowert, keine Sapienz-/Loreänderung.
- Anzeige: `display.js` („sprints closer (whole turn: MEDIUM → SHORT → ENGAGED)“), Erzählerkontext `context.js`, Planner-Fakten, `ui/model/combat_line.js` (Sprint ist Bewegung), Außenstehende rücken bei Alarics Sprint zweimal (`engine.js approachedBy`).

**Befunde erledigt:** S1, S2 (User22 U2/U3, KAMPF-09/10), GPT-282-01, GPT-282-02. Schutz: S3, S4, First Strike bleibt abgeschafft, Legalität/Deckung, GPT-280-05/06.

**Rot/Grün.** `tests/v4/r282_k9.test.js` (8 Tests): auf `8d49ec3a` 7/7 rot (vor dem Planner-Integrationsfall), jetzt alle grün. Abgedeckt: Sprint Partylinie (zwei Schritte, Ganzzug, Kante ohne Teilbuchung), HUD/Planner, Solo (zwei Bänder, LONG-Kante, Gegner nie hinaus), Kiting-Probe über drei Runden (Ghul erreicht den Magier; bisher nie), Goblin Chief (verfolgt den Magier nach 46 vs. 20 Schaden, Dole sprintet nach), keine Pflicht (Dole mit mehr Schaden bleibt Ziel; Nahkampfschlag kein Fernangriff), Wolf (instinktiv: der Erreichbare).

**Gesamtlauf nach K9.** 4.265 Tests, 4.261 grün; offen die Replay-Abweichungen (Klassifikation in der Gesamtabnahme), die Laufzeitgrenze `r281_invariants` unter Parallellast (einzeln grün) und `scenarios/host` (Eber sprintet; angepasst).

**Angepasste Tests (beabsichtigte Verhaltensänderung, begründet).** `scenarios/host` (Eber ENGAGED statt SHORT), `k279_reach` (Chief und Goblin B verfolgen den Magier mit Sprint statt Dole zu schlagen; ohne Endlosgehen; Dole sprintet), `unit/display` (Wolf sprintet MEDIUM → ENGAGED), `planner_c` (Skorpione sprinten vor seinem Schritt; Planner-Version), `r277_first_strike` (Ghul A sprintet und schlägt in Runde 2 zu), `r281_combat_choice` (Ghul steht ENGAGED statt SHORT), `r281_share_watch` (Planner-Version).

**Grenzen / Beobachtung.** Gegner erreichen zurückweichende Fernkämpfer jetzt deutlich früher (beabsichtigtes Kiting-Gegenmittel). Fern-NPC-Charaktere (Bogenschützen) nutzen Sprint nur, wenn ihr Angriff nach einem Schritt nicht reicht. Bewertung der Kampfdauer/Schwierigkeit ist Beobachtungspunkt der natürlichen Abnahme. Banditenführer-Fall läuft über `model === 'character'` (taktisch) ohne eigenen Fixturelauf.

---

## K10 – Lernen und Quellenbindung (E7-01/03, E7-02 Rest, E7-06, Gegenprobe b16-rogue-sale#71)

**Ursache.** `techniqueSignature` sortiert die Disziplinen; die Gleichwertigkeit einer Quelle (Handbuch, Ziel) übersah, dass der Composer nach der führenden Disziplin skaliert. `teachingCommitment` nahm jede ungenutzte Lektion desselben Lehrers, auch eine einer anderen Technik. Eine ausdrücklich gewählte andere Quelle bei gehaltenem Original wurde stillschweigend ignoriert. Der HUD-Abandon zeigte zwei verschiedene Ward-Ziele gleich. Kauf und Lesen im selben Zug scheiterten, weil der Planner das noch nicht vorhandene Handbuch nur als `{new}` nennen konnte.

**Änderungen.**
- `skill_composer.js sameTechnique` (E7-01): Signatur **und** führende Disziplin; eigene Vergleichsfunktion, die Dedup-Signatur (`knownTechnique`, `growthDrafts`) bleibt unverändert. Genutzt für gleichwertige Handbücher (`equalManual`), Zielzuordnung, Handbuchprüfung und die E-Lehrerqualifikation.
- `v4/growth.js teachingCommitment(state, id, target, content)` (E7-03): Für ein Ziel zählt keine Lektion, deren Angebotsworte eine andere Technik nennen (Funktionswort des Composers oder Name eines Inhalts-Skills anderer Technik); Lektionen ohne benannte Technik bleiben freie Ausbildung. Damit entsteht auch kein Lehrerersatz (`grantSource`) aus fremder Lektion.
- `learningActivity` (E7-02 Rest): Ein ausdrücklich gewähltes anderes, nicht gleichwertiges Handbuch bei gehaltenem Original → Klärung ohne Lernzeit; gleichwertige Kopie und eigenes Handbuch wie bisher.
- `ui/model/growth.js goalLabel` (E7-06): „Ward (Arcane, Control) · Rang F · Primer … · 15/100 LP“ in Liste und Abandon-Bestätigung.
- `materialFor` (Gegenprobe b16-rogue-sale#71, bestätigter Fehler): `{new: "<Name>"}` bindet genau das eine gehaltene Handbuch dieses Namens (im selben Zug gekauft); mehrere oder keines → wie bisher abgelehnt.

**Befunde erledigt:** GPT-281-E7-01, E7-02 (Rest), E7-03, E7-06; §9 Nr. 17 (Lernteil); Gegenprobe b16-rogue-sale#71 (bestätigt und behoben: jetzt offene Dauerfrage statt falschem NOT LEARNING). Schutz S12/S15 (keine Pflichtdauer, keine erfundene Lernzeit).

**Rot/Grün.** `tests/v4/r282_k10.test.js` (5 Tests): auf `8d49ec3a` 4/4 rot (mit Shims für die neuen Exporte; der Replayfall ist dort der dokumentierte NOT-LEARNING-Befund), jetzt grün.

**Angepasste Tests (beabsichtigt).** `patch9c1` (die Bolt-Lektion finanziert das Bolt-Ziel; bisher die zuletzt gekaufte Ward-Lektion – genau E7-03), `patch9c2a` (andere führende Disziplin = eigenes Ziel; umgestellte Aspekte weiter dasselbe Ziel), `r281_learning` (Abandon-Beschriftung).

**Grenzen.** Ein bereits gelerntes Arcane/Control-Ziel lässt ein Control/Arcane-Ziel derselben Signatur beim Gewähren weiterhin als Duplikat schließen (Dedup-Signatur bewusst unverändert).

---

## K11 – Kontextschutz und Kataloge (E8-01/03/06/07, E9-04, E9-05 Rest, GPT-GR1 C.3, GR1 „the Pewter“, Tam)

**Ursache.** `packPlan` schützt gebaute P-Abschnitte, aber Inhalte, die schon vor dem Packen entfallen (Korrekturblock auf 4 Zeilen/400 Zeichen, harte Fakten auf 6, Besitzzeile nur bei Handelswörtern), und Karten, die das Packen nach der Personenauswahl verwirft, blieben unerkannt. Verzeichnisschutz verlangte vier Buchstaben (Tam), kannte weder die Quelle eines offenen Lernziels noch aktive Lieferziele, ließ widerlegte Orte als Kandidaten zu, und das Ortsbuch machte aus `{new: "the Pewter"}` trotz Pewter Yard einen zweiten Ort.

**Änderungen.**
- `context.js` Korrekturblock (E8-01): alle aktuellen Korrekturen (Grenze 8 Zeilen à 600 Zeichen; was darüber liegt, wird im Block genannt und in `diagnostics.lost` geführt).
- `context.js namesHeld` (E8-01): Die Besitzzeile („Carried“) erscheint auch, wenn seine Nachricht ein mitgeführtes Ding beim ganzen Namen oder seinem Kopfnomen nennt („I study the Primer of Ward“, „Do I still have …“, „my trinkets“) – aus seinen eigenen Dingen gelesen, keine Wortliste.
- `context.js` harte Fakten: Kappe 6 bleibt, die entfallenen werden in `diagnostics.lost` mit IDs genannt (E8-03).
- `context.js packV2` (E8-06/E9-04): Eine NAMED-Karte, die Kappe oder Budget nicht liefern, hinterlässt eine kurze Ersatzstufe außerhalb des flexiblen Budgets („Doran [npc.doran] — NOT PRESENT (elsewhere; their card did not fit): Rolle; teaches him; holds <Ding eines aktiven Auftrags>“), diagnostiziert als `standIn`. Besitz nur, wenn er sein Auftragsgegenstand ist (keine verdeckte Inventarwahrheit).
- `diagnostics.caps` (E8-07): jede gekappte Quelle als `limit` (Registerkappe) bzw. `guide` (soziale Orientierung).
- `knowledge.js selectPeople` und `catalog.js named` (E8-06/E9-04): ein ganzer bekannter Name ab drei Buchstaben (Tam) schützt NOT HERE und Verzeichniseintrag.
- `catalog.js` (E8-06, E9-05): das Handbuch eines offenen Lernziels bleibt voller OBJECTS-Eintrag; das Zielort eines aktiven Auftrags (`objective.where`) ist PLACES-Kandidat und behält in PLACE ANCESTRY seine Kette mit Population/Ebenen vor der gekappten Historie.
- `catalog.js placeCandidates` (GPT-GR1 C.3): widerlegte Orte (`known:false`) sind keine Kandidaten. `place_book.js resolvePlaceRef`: genau benannt, wird ein widerlegter Ort mit Grund abgelehnt (G4-Schutz aus .190: „CANNOT GO — … proved false“, kein zweiter Ort dieses Namens).
- `place_book.js resolvePlaceRef` (GR1 „the Pewter“): ein einzelnes Wort ab vier Buchstaben, mit dem genau ein bekannter Ort im Bereich beginnt und das kein anderer trägt, ist dieser Ort.

**Befunde erledigt:** GPT-281-E8-01/03/06/07, E9-04, E9-05 (Rest), GPT-GR1 C.3, GR1 „the Pewter“, Tam (≤ 3 Buchstaben, mit K5).

**Rot/Grün.** `tests/v4/r282_k11.test.js` (4 Tests): auf `8d49ec3a` 4/4 rot, jetzt grün. Abgedeckt: Handbuch des Lernziels voll trotz Kappe 16, Old Ferry als Lieferziel mit Kette, widerlegter Ort kein Kandidat, Pewter/Ember → bestehender Ort, „Yard“/„Tannery“ bleiben neu, 6 Korrekturen → 6, Besitzzeile bei Primer/„still have“/Plural, entfallene harte Fakten mit IDs, Tam als NOT HERE, Ersatzstufe für Doran bei Kleinstbudget, keine bei 2.400.

**Offline-Messung.** `tools/context_measure.mjs` .281 gegen Arbeitsstand, beide Kontextplan v2 mit 2.400, 1.070 Züge: Überlaufzüge 0/0, neu entfallene Abschnitte 0, Mittel +2,9 Token (Median 0, Max +124).

**Angepasste Tests.** `r281_context_people` (NOT HERE — Doran, Tam), `review190_negative` (G4: Ablehnung über den Namen statt über eine Katalog-ID; kein zweiter Ort).

**Erhalten.** Budget 2.400, Regelkontingent 800, Kappen PLACES 24 / ANCESTRY 24 / OBJECTS 16 / QUESTS 6 / PRESENT 12, Schalter aus (r281_directories), V3-Budget, keine parallelen Kanäle, kein Aliasregister.

**Grenzen.** „S-roster 405 bei flex 400“ wird über die vorhandene Paketdiagnose (`dropped` mit Grund, jetzt `caps`) sichtbar, ohne eigene Rotprobe. Aktive Questdaten im NPC-Kampf bleiben im bestehenden Kampfprofil (keine neue Pflichtquelle).

---

## K12 – Hinweisplatz, PULSE-Motive, Startstadt (A-klein E10-04 und E3-C verpflichtend; übrige Teile B)

**Änderungen.**
- 12b `v4/hint_slot.js populationCandidates` (E10-04, **A-klein**): „harmless … (they do not attack)“ nur aus lebenden, als harmlos belegten Individuen; eine nur aus toten/historischen Einzelwesen bekannte Population gibt ein neutrales Motiv („the wild boar known around …“), keine Aussage über neue Individuen. Kampfmechanik, Art, PULSE-Verteilung unverändert.
- 12b `v4/pulse.js motifOf` (E10-05): Nur was die Antwort geschehen lässt, zählt: ein neuer Thread oder neue Worte eines bekannten (eine unveränderte Neubuchung nicht, Vorzustand aus `applyWorld`); Ort und Leute einer gewöhnlichen Ankunft sind die Ankunft selbst, kein Vorfall; bleibt nichts, ist das Motiv unbekannt (`null`). Ein Tier, das unterwegs auftaucht, bleibt Vorfall.
- 12b `motifLine` (E10-06): tritt nur für den tatsächlich gewählten Hinweis zurück (ein diagnostischer Populationsanker neben einem anderen Hinweis ist es nicht); organische Fortsetzung bleibt.
- 12a Versionen (E10-01, E11-04 Rest): Thread-, Plan-, Dank- und Anliegen-Schlüssel tragen eine Inhaltsversion (Hash aus Art/Status/Text bzw. Notiz/Fenster) statt des Buchungszugs: unverändertes Update und identische Notiz bleiben gesperrt, neue Worte sind eine neue Version. Absprachen behalten ihren Statusschlüssel (Nr. 8).
- 12a `personHints` (E11-05): Die Planpräferenz wählt nur unter freien Kandidaten (gesperrte Maren → Dole angeboten).
- 12c `v4/settlement.js` (E3-C, ENT-380): Im ersten Story-Zug in der Startstadt eine einmalige kompakte Startvorstellung „SETTLEMENT — <Stadt>, where his story begins: known for <specialty>. Landmark … Custom …“ – ohne „first visit“, ohne Zweck/Druck/Haltung, ohne neuen Besuchszähler (nichts gebucht); spätere Ankünfte Kurzform, Erstbesuche anderswo unverändert.
- Lorebook `Avereth_World_Lore_v0.14.json` #47–49 nur an den direkten Widersprüchen angeglichen („economy/industries/local details open“ → Spezialität, Wahrzeichen, Brauch sind die SETTLEMENT-Zeile der Engine; Rest bleibt offen; #49 „further industries“).

**Befunde erledigt:** GPT-281-E10-04 (A-klein), E10-05, E10-06, E10-01 (Versionsteil), E11-04 Rest, E11-05; E3-C.

**Zurückgestellt (B, dokumentiert).** E10-02 „Sperre nur bei tatsächlich ausgelieferter Gelegenheit“: verlangt die Kopplung der Kontextpackung an den im `outcome.recorded` gefalteten Hinweis an der Requestgrenze – ein Architektureingriff über mehrere Module, keine kleine Korrektur; im Standardprofil 2.400 kein natürlicher Entfall gemessen (Offline-Messung K11: keine Überläufe). E11-06 „I nod“ mit zwei Personen (gemeinsame Gesprächspartnererkennung `interlocutorScores` statt `talkingWith`): nicht umgebaut; Hinweis bleibt im unklaren Fall zurückhaltend (C-Quellen nur der Gesprächspartner).

**Rot/Grün.** `tests/v4/r282_k12.test.js` (6 Tests): auf `8d49ec3a` 6/6 rot, jetzt grün.

**Angepasste Tests.** `r281_b2` (Schlüsselversion als Inhalt, `@v`), `r281_c2` (Intent-Schlüssel), `r281_settlement_identity` (TG25: Startvorstellung statt Kurzform im ersten Story-Zug), `r281_context_register` (Legacy-Digest b16-rogue-sale#5 bei 1.400/600: einzige Abweichung ist die Startvorstellung; Diff geprüft).

**Gesamtlauf nach K12/K13.** 4.283 Tests, 4.280 grün; offen nur die Replay-Abweichungen (Klassifikation in der Gesamtabnahme) und der Legacy-Digest (angepasst).

---

## K13 – Kleine Restpunkte und Dokumentation

**Änderungen.**
- Importzyklus `anchors.js → domain.js → … → contract_terms.js → anchors.js`: `contract_terms.js` liest `SITE` nicht mehr bei der Modulauswertung (vorher TDZ beim Erstimport von `anchors.js`); alle Module laden einzeln.
- `FITS.danger` entfernt (unerreichbar: Gefahrenfenster dominieren und tragen keinen Hinweis).
- Prüfer `tools/replay/mechanical_invariants.mjs`: eine unter dem alten Array-Schlüssel gebuchte Ablehnung wird über `party.js sameInvitationSituation` gelesen (`engineAt` lädt `party.js` mit).
- `deltas.json` (innerhalb delta-1.21): Notiz delta-1.20 nennt den Beleg der Auflösung; `quest.close` schließt keinen Vertrag v2 als gescheitert.
- `engine.js` Kommentar zu `heldWeapon` (S6/S7/S8 nach K7).
- UI `ui/model/panes.js`: „Zum Ziel“ eines Vertrags v2 führt zum Ort seines Ortsankers (ST281-B1).
- `agenda` doppelt bei `contextPlan` aus: in einer kleinen Probe nicht reproduziert (je 1 Vorkommen) – keine Änderung auf Verdacht.

**Rot/Grün.** `tests/v4/r282_k13.test.js` (3 Tests): auf `8d49ec3a` 3/3 rot, jetzt grün.

---

## Interner Gegenreview (ein gebündelter Durchgang, vier Schwerpunkte)

**Verfahren.** Genau ein gebündelter Gegenreview auf dem Stand nach K12/K13 (`f73e834d`) gegen `8d49ec3a`, in vier voneinander unabhängigen Prüfungen: (1) Besitz, Anker, Abrechnung, Zustandsintegrität; (2) soziale Autorität, Identität, Wissen; (3) Reise, Dungeon, Kampf, Spielerhoheit; (4) Schnittstellen zwischen den Paketen, besonders GPT-282-01–04. Jeder Befund ist mit einer eigenen Probe gegen beide Stände belegt (die Prüfer änderten keine Repository-Datei). Danach wurden alle bestätigten Befunde im .282-Rahmen korrigiert, je Befund mit einer Rotprobe in `tests/v4/r282_review.test.js`. Eine Ausnahme ist eine dokumentierte Grenze (1-1).

**Befunde und Behandlung** (Doppelbefunde zusammengeführt; Schwere nach Einschätzung der Prüfer):

| Nr. | Bereich | Befund | Schwere | Herkunft | Behandlung |
|---|---|---|---|---|---|
| 1-1 | 1 | Die Fold-Prüfung „stat.assigned im Kampf“ blockiert Kampagnen aus Builds vor .281 Etappe 7, in denen `#assign` im Kampf noch gebucht wurde. | hoch (nur Altstände) | .281/.282 K1 | **Grenze, nicht geändert.** Versionsübergreifende Spielstandskompatibilität ist ausdrücklich nicht verlangt. Neue .282-Kampagnen sind nicht betroffen. Der Fold liest den Buildstempel eines Records bewusst nicht (eine Prüfung gilt für jede ganze Geschichte). |
| 1-2 | 1 | Startbrett: Die Einführungsjagd konnte am Ort der Fallback-Jagd im variablen Platz landen („Cull one wolf at Farm 9“ neben „Thin the wolves at Farm 9“). Beide Verträge lagen dann auf einer Population, und die Stufe-3-Jagd lief gegen Stufe-1-Wölfe. | mittel | K3 | `guild.js introSubstitute`: Hat die Fallback-Jagd den Platz genommen, ist ihr Ort kein freier Ort, und die Einführungsjagd wird auch gegen sie geprüft (`beside`). Ohne freien Ort ersetzt sie eine Jagd des Bretts. |
| 1-3 | 1 | TAKE eines Stücks in fremder Hand wurde mit beliebigen `in`-Worten („at his belt“, „Odo's belt“) zu einem neuen Stück für ihn. | mittel | schon .281 (E2-A-Lücke) | `world.js`: Gegen ein Stück in fremder Hand zählt nur eine echte Quelle des Ortes (`featureKey`), nie freie Worte. Ein TAKE von einer Person braucht deren Übergabe. |
| 1-4 | 1 | Bindung eines gemeldeten Dings an einen Recover-Anker über ein beliebiges gemeinsames Wort („brass buckle“ für „brass survey seal“) oder über ein Beschreibungswort („family ring“). | mittel/niedrig | K2/C.4 | `world.js bindReported`: Bindung nur über das Kopfwort des Ankernamens („seal“) oder über dieselbe Ware (`sameGoods`). |
| 2-1 = 4-2 | 2/4 | Die Listenform von `distinct_from` (delta-1.21) wurde im Umbenennungspfad (`ownNamed`) und im Pfad „Dienstperson des Ortes“ (`keptHere`) ignoriert. Der Neuling wurde dann in die ausgeschlossene Person gemischt. | hoch | K5 | `world.js excludedBy(d)`: ein Id oder eine Liste, als Id oder Referenz, auf jedem Pfad. |
| 2-2 | 2 | Das Ziel einer Haltung („gegen Alaric oder seine Seite“) akzeptierte das eigene „his“ des Handelnden („Brann folded his arms“ → feindlich). | mittel-hoch | S11-Fix unvollständig | `knowledge.js`: „him“ oder Präposition + „his“ im Beleg oder im Satz der Tat einschließlich der beiden Nachbarsätze; Alaric oder seine Seite beim Namen wie bisher. |
| 2-3 | 2 | Ein Verneinungswort irgendwo im Beleg verweigerte die Haltung („with no warning“, „Nobody touches him“, „I won't let them take you“, „refuses to let the bandits pass“). | mittel | Regression K4 | `knowledge.js stanceDenied`: Nur eine verneinte Tat verweigert. „no“, „nobody“ und „nothing“ sowie die Zusage, etwas zu verhindern („not/never/refuse(s) to let/allow/permit“), verweigern nicht. Ein verneintes Versprechen („I will not fight for you“) bleibt verweigert. |
| 2-4 | 2 | Rufnamen-Brücke: Neuling „Tam“ (ref „Tam“, `distinct_from` Tam Weldon) wurde über den Teilnamen an den ausgeschlossenen Tam Weldon gebunden. | mittel | schon .281 (E9-02 für Rufnamen) | `delta.js`: Die Namensvetter-Sperre greift auch, wenn der Name des Neulings ein Teil des Namens des Trägers ist. |
| 2-5 | 2 | Ein echtes Geschenk wurde verweigert, wenn im Übergabesatz nach dem Betrag eine Verneinung folgte („… and would not take them back“). | mittel-niedrig | Regression K4 | `world.js`: Geprüft wird die Verneinung der Übergabe selbst (die Worte bis zum Betrag). „did not give him five copper“ zahlt weiter nicht. |
| 2-6 | 2 | `writtenOn` nahm nur die erste in/on-Phrase mit drei Wörtern („in big bold letters on the form“ → big, bold, letters). | niedrig-mittel | Regression K5 | `knowledge.js writtenOn`: jede on/in/onto/into/across/upon-Phrase des Satzes plus das Schild-Objekt, höchstens 6 Flächen. „piece“ und „scrap“ bleiben Flächen. |
| 2-7 | 2 | Hörensagen mit dem Modus „habit“ wurde als Gewohnheit gebucht. | niedrig | K4 | `world.js`: Hörensagen ist in jedem Modus höchstens eine Möglichkeit. |
| 2-8 | 2 | `overcomes` (S9): Eine gegenteilige Notiz derselben Sache in anderen Worten gilt nicht als Sinneswandel. | niedrig | S9 | **Bekannte Grenze, unverändert** (bewusste S9-Entscheidung, keine wachsende Wortliste). |
| 3-1 = 4-6 | 3/4 | Ein Sprint auf einen fliehenden Gegner übersprang den Verfolgungs-/Fluchtwurf (S4 nicht gehalten). | mittel | K9 | `combat.js singlePcAction`: Ein Sprint auf einen Fliehenden ist die Verfolgung (`chase`) mit ihrem Wurf, auf derselben Grundlage wie der Schritt. |
| 3-2 | 3 | Ein Gefährte mit Schutzbefehl lief einem Fernkämpfer nach und verließ seinen Schützling (Spielerhoheit). | mittel | K9 (GPT-282-02) | `combat.js`: Nachsetzen gegen Fernkämpfer nur für Feinde (`side hostile`), nie unter einer Schutzpriorität. |
| 3-3 | 3 | „Wir gehen zur Gildenhalle und brechen mit Mira auf“: Die Eskortierte blieb zurück, weil die Ankunft nur die Begleitung des beendeten GO-Schritts mitnahm. | mittel-niedrig | Regression K8 (E2-04) | `world.js`: Ein späterer Schritt mit `along` (Aufbruch mit dem Schützling) nimmt ihn ab der ersten Ankunft mit. Eine Strecke ohne ihn nimmt weiter niemanden mit. |
| 3-4 = 4-4 | 3/4 | Auf der Gruppenlinie bekam ein Zuschauer außerhalb des Kampfes nur ein Band von Alarics Sprint (die Linie zeigte ENGAGED, `scene.positions` SHORT). | niedrig | K9 | `engine.js`: eine Projektion, dann ihr zweites Band in derselben Richtung. Ein Ereignis je Person. |
| 4-1 | 4 | plan-c0.4 schreibt `sprint: null`. Der HUD-Konfliktpfad („nach dem Zauber springe ich zurück“, User10 #27) kannte das Feld nicht und brach ab („HUD und Freitext sind noch nicht eindeutig verbunden“). | mittel-hoch | K9 | `action_input.js reconcileHudPlan`: Der Konfliktpfad erlaubt `sprint` null wie der Bindungspfad. |
| 4-3 | 4 | GPT-282-03: Ein erhöhter Preis wurde nach einer Rast in derselben Anwesenheit gebucht, weil die Rast die soziale Spanne erneuert (keine Trennung). | mittel-niedrig | K6 | `world.js`: Ein Angebot bindet auch innerhalb der laufenden Anwesenheit des Verkäufers (`scene.since`). Kein Preisreset durch bloßen Zeitablauf, ein neues Treffen nach echter Trennung darf neu bepreisen. |
| 4-5 | 4 | `sharedDevelopment` zählte einen Verbündeten, der aus dem Kampf geflohen war, als „gemeinsam durchgestanden“. | niedrig | K4 | `knowledge.js`: Ausgang `fled`/`surrendered` zählt nicht. |

**Als korrekt geprüft (Auswahl).**

*Sprint und Kampf*
- Sprint ist in allen drei Pfaden (Linie PC/NPC, solo PC, solo NPC) ganz oder gar nicht. Beide Schritte werden vor jeder Wirkung geprüft, und die Linienposition wird nach dem Probeschritt zurückgesetzt.
- Ein Sprint ist keine Flucht: Linienrand bzw. LONG+1 werden verweigert.
- Sprint ist ein ganzer Zug (`combatSlot` 'whole'), auch in `orderedPhase` und im HUD.
- Keine Gelegenheitsangriffe (S3), Tiere ohne taktisches Nachsetzen.
- HUD- und Planerpfad sind vollständig, und alte Planerantworten ohne `sprint` parsen weiter.

*Kampagnenzustand und Fold*
- `dungeon.cleared` wird nur beim ersten Räumen gutgeschrieben.
- Ordnungsmarken bei Annahme, Tod, Flucht und Ergebung sind korrekt.
- Ein wiederholtes `quest.created` stoppt den Fold nicht.
- Das `need` von `level.up` und `guild.promoted` entspricht den Erzeugern.
- `growth.bound` und `skill.learned` sind konsistent mit `holds`.

*Abrechnung und Startbrett*
- Abrechnung bei Ankunft: einmal, und nur an das Personal des Schalters.
- `anchorAt`/`bookTerms` passen zueinander.
- Das Startbrett gilt nur, solange nie ein Brett abgelegt wurde, und kommt ohne Zusatzaufruf aus.

*Identität, Hinweise, Lernen*
- delta-1.21 ist eine Obermenge der alten Feldform.
- Die Mengenlogik von `resolvePersonRef` ist korrekt.
- Hinweisschlüssel sind deterministisch, und Motive lesen den Vorzustand (Swipe/Regenerate gleich).
- `materialFor {new}` bindet nur das eine gleichnamige Handbuch.

*Altbestand*
- Alle 21 aufgezeichneten Chats aus `testrun_10b` und die zehn Replay-Läufe falten ohne Fehler, außer einer Teilfortsetzung ohne Anfang.

**Rot/Grün.** `tests/v4/r282_review.test.js` (12 Tests, je Befund die Probe des Prüfers mit Erwartung und Schutzfall): auf `f73e834d` 12/12 rot, jetzt grün.

**Angepasster Test.** `r281_c1` (C-1-Invariante): Die Feindseligkeit war nur mit dem eigenen „his knife“ belegt. Die Prosa nennt jetzt das Ziel der Tat („…, glaring at Alaric“), wie es 2-2 verlangt.

**Replay nach den Korrekturen.** Klassifikation der zehn Läufe unverändert. Die Ablationen wurden auf dem korrigierten Stand wiederholt: Ohne Gegnersprint kehren 17/17 Records, ohne Einführungsjagd 6/6 Records exakt zum .281-Record zurück. Die Abnahmeliste `tests/replay/accepted_r282.json` (erbt `accepted_r281.json`) enthält 115 Records:
- **protocol 88:** `level.up` need 77, Inhaltsversion des Hinweisschlüssels 7, `person.named` in einem Ereignis 4.
- **mechanical 26:** Gegnersprint 17, Einführungsjagd des Startbretts 6, einzeln geprüft b16-rogue-sale#71 (K10), b17-rogue#247 (K6 Positionswahl), b17-warrior#82 (K6 Angebotszwilling).
- **semantic 1:** b18-rogue#366 (K5 Korrekturtext mit allen Kandidaten).

Keine Integritätsfehler, 0 veraltete Einträge. `replay.test.js` prüft Klassen, Zählungen und Fingerabdrücke.

**Volllauf nach dem Gegenreview.** 4.296 Tests, alle grün.

---

## Gesamtabnahme und Version

**Node-Hostkampagne** `tests/v4/r282_campaign.test.js` (1/1, Commit `b3c7b7aa`). Eine neue .282-Kampagne läuft im Node-Hostpfad: `prepareGenerationAsync`, `processReplyAny`, `runExtraction`, `onEditedV4` und `onSwipedV4` wie in `index.js`, mit geskriptetem Planner, Extractor und Brettgenerator, Seed 7. Geprüfte Schritte:
1. Startstadt einmal im ersten Story-Zug (E3-C).
2. Startbrett: Die Antwort enthält keine Einstiegsjagd; das Brett trägt trotzdem genau eine Engine-Einstiegsjagd (Stufe 1, Population [1,1]) anstelle eines Wildschweinaushangs, aus einem einzigen Brettaufruf (S14).
3. Solokampf gegen zwei Wölfe: „Sprint weg“ ENGAGED → MEDIUM als ganzer Zug; der Wolf sprintet MEDIUM → SHORT → ENGAGED ohne Biss (S2, GPT-282-01).
4. REACH am Vertragsort. Das Siegel, gefunden bei einem TAKE einer Münze, bleibt am Ort (Ankerbesitz).
5. Theke: Jagd voll abgerechnet, Vertrag v2 auf ausdrückliche Wahl der Teilstufe (Betrag wie veröffentlicht, Siegel nicht eingezogen). Regenerate und Swipe buchen nicht doppelt.
6. Händler: „PRICE STANDS“ (S13); Teilkauf zum stehenden Preis; Edit der Kaufnachricht.
7. JSON-Speichern/Laden, Logschlüssel, `validateState`, linearer Prüfer, Fold.

Je Schritt fallen nur die erwarteten Modellaufrufe an. Gruppenlinie und Goblin Chief laufen im Hostpfad über `r282_k9` (aufgezeichnete User22-Kampagne).

**Isolierter SillyTavern-Lauf** `campaign282` (SillyTavern 1.19.1, Sandbox, Mockprovider, kein Providerrequest, persönliches Profil unberührt; `tools/st_live/campaign282_smoke.mjs`):

| Lauf | Stand | Ergebnis | Befund |
|---|---|---|---|
| 1 | Brett ohne Einstiegsjagd, zufälliger Seed | 61/65 | Brett, Startstadt und Vertrag v2 grün. Die Kampfprüfungen von campaign279 schlugen fehl: Die Katakomben zogen zwei Skelette, Lanze und Hild beendeten den Kampf im Eröffnungszug. `aliasBooksFlameLance` prüfte noch `plan-c0.3` (Werkzeug auf `plan-c0.4` angepasst). |
| 2 | dito, Eröffnung mit Stabhieb | 62/65 | Kampf wieder im Eröffnungszug beendet. Die Diagnose las das letzte Kampfereignis, `encounter.ended` hat kein Log; korrigiert. |
| Diagnose | `campaign281` unverändert auf .282 | 62/62 | Hier zogen die Katakomben drei Skelette. |
| 3 | Brett ohne Einstiegsjagd | 62/65 | Diagnose belegt zwei Skelette: Hild trifft, Alarics Lanze tötet das erste, Hild das zweite vor seinem zweiten Zug. Kein Sprint beteiligt, kein Produktfehler. |
| 4 | Brett .281 | 66/67 | Sprint im Panel gesendet. Die Prüfung las wieder das Endereignis ohne Log, weil Hild das letzte Skelett im selben Zug fällte; korrigiert. |
| 5 | Brett .281 | 61/64 | Wieder zwei Skelette: Der Seed einer Produktkampagne ist zufällig, also hängen die Kampfprüfungen am Zufall. |
| 6 | Brett .281, Seed-Pin | 61/65 | Der Pin griff nicht: Sein Wächter las die Nachrichten der Charaktererstellung als gespielte Züge. Umgestellt auf den gefalteten Zug (`turn ≤ creation.turn`). |
| 7, 8 | Brett .281 bzw. ohne Einstiegsjagd, **Seed 11 gepinnt** | **68/68**, **69/69** | Seed 11 ergibt drei Skelette (offline mit der Engine bestimmt, `tests/v4/harness.js`). Er wird als Vorbedingung vor dem ersten Story-Zug in den Startrecord gesetzt und danach zurückgesetzt. |
| **9 (final)** | Build 4.3.0-c.6.6.282 (Versionsänderung uncommittet auf `b3c7b7aa`), Brett ohne Einstiegsjagd, Seed 11 | **OK 69/69**, 0 Seitenfehler, kein Schlüssel im Browser | – |

Die .282-Prüfungen des finalen Laufs:

| Prüfung | Ergebnis |
|---|---|
| Startbrett | genau eine Engine-Einstiegsjagd „Cull one wolf at the west pasture“ als Karte; 5 Karten, ein Brettaufruf |
| Startstadt | einmal, nur im ersten Erzähleraufruf |
| Sprint im Panel | „Sprint heran“ und „Sprint weg“ angeboten; „Sprint weg“ über das Panel ist Alarics ganzer Zug auf der Linie (x 0 → −2), ohne Schlag, ohne Planneraufruf (nur Erzähler und Extractor) |

Alle Prüfungen aus .279 und .281 sind ebenfalls grün: K1/K2, Kampflinie und Taktik im Entwurf, Vertrag v2 über Karte und Auftragsfenster, Regenerate, Edit, Speichern/Laden.

**Modern-Replay-Prompt-Fingerabdrücke**, ermittelt mit `tools/replay/modern.mjs` und `AVERETH_REPLAY_AUDIT` als Vergleich .281 (`8d49ec3a`) → final. Final und der Stand vor dem Gegenreview sind gleich: 0 Prompt-, 0 Ausgabe- und 0 Weltänderungen.

| Rolle | geändert | Grund |
|---|---|---|
| plan | 126/126 | `plan-c0.4` |
| extract | 128/128 | `delta-1.21` |
| extract_repair, plan_repair | je 10/10 | enthalten den versionierten Vertrag |
| narrator | 6/118 | Sprint-Positionen im Kampfblock (cypress-250#63); Startstadtvorstellung (martin-251#7, rook-250#7); RECORDED GOODS mit Bedingung/Grenze (oriole-251#75, K6); Ankunftskarte über die Ankunftskette (quill-244#85, K8); Carried-Zeile (sage-248#99, K11) |
| party_decision | 0/6 | – |
| board | 0/1 | ein späteres Brett; die Startbrettzeile gilt nur für das erste |
| forge | 0/1 | – |

Ausgaben ändern sich in 19 von 298 Fällen, jede Änderung hat eine .282-Ursache:

| Ursache | Fälle |
|---|---|
| `level.up` mit `need` (K1) | 8 |
| `anchor_development` statt `anchor_first_contact` als Ablehnungsgrund (K4 S10; einer davon mit `level.up`) | 4 |
| PULSE-Motiv `null` bei gewöhnlicher Ankunft (K12 E10-05) | 2 |
| Hinweisschlüssel mit Inhaltsversion (K12a) | 2 |
| Gegnersprint der Schnappschildkröten (K9) | 1 |
| PRICE STANDS (quill-244#86, K6 S13) | 1 |
| `skill.learned` mit `goal` (K1) | 1 |

Welthashes ändern sich in 267/298 Fällen durch neue Zustandsfelder (Fold-Index `marks`, `need`/`goal`).

**Version** (nur in diesem Abschlusscommit):
- `ENGINE_VERSION` und `NARRATOR_CONTRACT_REVISION` (`src/util.js`), `manifest.json`, `package.json` und die Revisionszeile des Narratorvertrags v4: `4.3.0-c.6.6.282`.
- Vertragsversionen je einmal angehoben: `delta-1.21` (K5), `plan-c0.4` (K9), `board-5.7` (K3).
- Unverändert: `cmd-1.10` (Sprint gehört zum Kampfvokabular des Planners, nicht zu `content/commands.json`), `extract-5.31` (Schemaform folgt `delta-1.21`), `interp-4.6`.
- Narratorvertrag inhaltlich unverändert.

**Volllauf auf dem Abschlussstand:** 4.297/4.297.

**Installation gegenüber .281:**
- Extensionordner `avereth-engine` vollständig ersetzen.
- Description der Avereth-Karte durch `content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen (nur die Revisionszeile ist neu).
- World Info `lorebook/Avereth_World_Lore_v0.14.json` neu importieren (#47–49).
- Keine neuen Einstellungen oder Schalter.
- Neue Kampagne.

---

## Gezielte Restkorrektur nach dem GPT-Diffreview: GPT-282-R1 und GPT-282-R2

Auftrag: nur diese beiden Befunde, auf Produkt `c31c7847`. Keine Versionsänderung, keine neue Gesamtabnahme. Die Gesamtabnahme oben bleibt die Abnahme von `c31c7847`.

### GPT-282-R1 – mechanische Kampfhaltung: **bestätigt**

**Ursache.** `stanceShown` (K4, Gegenreview) prüfte Urheber, Ziel und Verneinung, aber nicht, ob die Tat die gemeldete Haltung trägt. Eine neutrale Tat mit Ziel genügte.
- „Maren smiled at Alaric“ als `hostile`: −20 gebucht, `mayOpenFight` danach frei.
- „Good morning, Alaric“ als `ally`: Seite `ally`.

**Änderung.** Nur in `v4/world.js stanceRefusal`, nach `stanceShown`, mit den vorhandenen Lesern:
- **hostile** verlangt einen Angriff der Person (`envelope.js attackCommitted`), gelesen im Satz des Belegs und in den Nachbarsätzen (dasselbe Fenster wie das Ziel in `stanceShown`). Andere Anwesende außerhalb seiner Seite gelten als fremde Ziele. Blick, Wort, Drohung und gezogene Waffe sind nach der Engine-Regel kein Angriff; der Beleg bleibt dann sozial (`attitude_social`).
- **ally** verlangt einen Angriff der Person auf jemand anderen als Alaric oder eine Zusage in eigenen Worten in erster Person (`STANCE_PLEDGE`: will/shall/'ll/won't, „I'm with“, „refuses to let“).
- `stand_down` ist unverändert.
- Ebenfalls unverändert: `attackCommitted`, S11-Trennung, Parteiregel, NPC-Autonomie. Kein Modellaufruf.

**Tests.**
- `tests/v4/r282_r1r2.test.js` 1 und 2: auf `c31c7847` rot, jetzt grün. Schutz: Angriff → −20; „cudgel raised. Maren attacks Alaric.“ → −20; gezogene Waffe → sozial; Angriff auf Dole → sozial; „I won't let them take you“ und Angriff auf den Banditen → `ally`.
- Schutzdateien: `fixes_4_2_1`, `gen35_envelope`, `patch_protect107`, `planner_c4`, `r281_c1`, `r281_c3`, `r281_gr2_social`, `r282_k4`, `r282_review`.

**Angepasst:** `r281_c1`, C-1-Kampfhaltung und C-1-Invariante. Der Beleg war „kicked the table over and drew his knife, glaring at Alaric“, also eine gezogene Waffe und damit genau die geschlossene Lücke. Er ist jetzt ein Angriff („… lunged at Alaric with his knife“). „Eine Haltung ist kein begonnener Kampf“ wird ohne `hostile`-Meldung geprüft.

**Grenze.** Feindselige Gesten ohne Angriff (Stoßen, Anspucken, gezogene Waffe) bleiben sozial, bis die Geschichte angreift. Eine Zusage ohne die Erstperson-Form („Nobody touches him while I stand“) bleibt ebenfalls sozial, ebenso ein schützender Schritt ohne Angriff oder Zusage.

### GPT-282-R2 – konkrete TAKE-Autorität und Herkunft: **bestätigt** (beide Teile)

**Ursache.** Der eine Leser `takeStepsFor` las die Besitzautorität über `sameWant` (ein gemeinsames Wort).
- **TAKE „brass buckle“:** autorisierte das gleichzeitig gemeldete Messingsiegel des Vertrags in seine Hand („brass“). `bindReported` band die Ankersache zwar seit dem Gegenreview nach dem Kopfwort, ihr Besitzwechsel hing aber an `takeStepsFor`.
- **Geschenk:** `takeArrival` zählte jede nicht gekaufte Übergabe als Ankunft seines TAKE. Ein Heiltrank aus dem Regal, dazu drückt Wren ihm einen Ausdauertrank in die Hand: Der Heiltrank entstand nicht, sein TAKE galt durch das Geschenk als erfüllt.
- **USE:** Auch die Auswahl der bedingten USE las bei einem einzigen genommenen Ding `sameWant`.

**Änderung** (`v4/world.js`):
- `takeStepsFor` liest über `sameGoods` (die Wörter des einen Namens alle im anderen: „the brass seal“, „the seal“). Suche und Auswahlhilfen behalten `sameWant`.
- Die Auswahl der bedingten USE liest ebenfalls `sameGoods`.
- `takeArrival`: Ein Ding, das in dieser Antwort in der Hand einer lebenden Person entsteht und ihm übergeben wird, ist deren Geschenk. Es zählt nur als Ankunft seines TAKE, wenn es dessen Ware ist. Ein vorher bestehendes Ding dieser Person, das per ID übergeben wird, bleibt der Erwerb seines TAKE von ihr (die angebotene Tasche, C19).
- Kein neues Herkunftsfeld, keine neue Inventarlogik.

**Tests.**
- `tests/v4/r282_r1r2.test.js` 3 und 4: auf `c31c7847` rot, jetzt grün. Schutz: „the brass seal“ bindet und nimmt das Siegel; das Geschenk bleibt seines, der genommene Heiltrank wird getrunken.
- Schutzdateien: alle 28 `tests/v4`-Dateien mit TAKE-Befehlen, dazu `continuity210_objects` (C19/C21: per ID übergebene Tasche), `r282_k2`, `r282_k3`.

**Grenze.**
- Eine Namensvariante, deren Wörter nicht im anderen Namen enthalten sind („the miller's seal“ für „brass survey seal“), gibt keine Besitzautorität. Das Ding bleibt gefunden, ein weiterer TAKE mit seinem Namen nimmt es.
- Ein Geschenk, das der Extractor ohne Geber direkt in Alarics Hand meldet, ist nicht von einem Fund unterscheidbar (keine Herkunftsvokabel, E2-A).

### Ausgeführt

Nur die gezielten Tests: `r282_r1r2` (4/4) und die genannten Schutzdateien, zusammen 374/374 grün. Keine Node-Suite, kein Replay, keine Hostkampagne, kein ST-Lauf.

---

## OR282 – gezielte Korrektur nach der natürlichen OpenRouter-Serie .282 (Wirtschaft und Bewegung)

Auftrag: die vier Pflichtpunkte aus Serienbericht §13 (GPT-Neubewertung) eigenständig prüfen und die bestätigten in einem gebündelten Paket korrigieren. Basis ist der Entwicklungsstand `6699fb75` (IMM .283; die IMM-Korrekturen bleiben unberührt). Keine Versionsänderung, keine Providerrequests. Eigene Bewertung je Befund im Serienbericht §14 auf main.

Alle vier Punkte sind **bestätigt**. Ursachen an den unveränderten Originalchats A3/B3/C3 nachgestellt (Zustand `foldChat` vor der jeweiligen Nachricht, Originalbefehle bzw. Originalextraktion).

### Wirtschaft

**C01 – erweiterter Leistungsumfang als Preiserhöhung verworfen.**
- **Ursache:** `offerLines` (`v4/world.js`) las die Identität einer Position über `sameWant` in beiden Richtungen, ein gemeinsames Wort genügte, auch für die Antwort auf seine eigene Bestellung eines anderen Loses. „loft …, and stew with bread for two“ für 4 cp galt deshalb als dieselbe Position wie das Loft für 2 cp. Folge: `PRICE STANDS`, kein Kauf, kein `delta.rejected`.
- **Änderung:** Seine eigene offene Kaufanfrage am Ort (BUY mit Limit, dieselbe Entscheidung, die die Buchung danach beantwortet) nennt das Los, das der Verkäufer bepreisen soll. Eine gemeldete Zeile, die dieses Los ist (`trade.js purchaseLines`), während die stehende Position es nicht ist, beantwortet seine Bestellung. Sie bepreist die Position nicht neu und fällt nicht unter deren Preis. Jede andere Meldung derselben Position behält S13 unverändert (`sameArticle` wie bisher, beidseitig `sameWant`; Gear nach genauem Namen).
  - Ein erster Ansatz über die Richtung der Schlüsselwörter („nennt die neue Meldung mehr, ist es ein Paket“) hätte im Modern-Replay `quill-244#86` den Preisschutz für eine Umschreibung gelöst („Mend manual“ 15 cp neben „Primer of Mend“ 10 cp). Er wurde deshalb verworfen. Der Fall ist jetzt unverändert, derselbe Mechanismus (Umschreibung mit eigenem Wort) ist Schutzfall im Test.
- **Grenze:**
  - Ein Paket, das der Verkäufer ohne seine vorherige Bestellung anbietet, fällt weiter unter den Preis der stehenden Position (`PRICE STANDS`). Bestellt er das Los danach ausdrücklich, wird es zu dessen Gesamtpreis gebucht.
  - Die Leistungsart siehe Restkorrektur unten.
- **Restkorrektur nach dem GPT-Codegegenreview (Serienbericht §15.2, P2):** Der Paketkauf buchte 4 cp, gewährte aber `service.granted: other`, weil die Extraktion das Paket so meldete. Die bezahlte Übernachtung fehlte deshalb im Zustand (`paidLodging` leer, `pauseSafety` `exposed`); das alte Loftangebot blieb als scheinbar unbezahlt kaufbar.
  - **Änderung** (`offerLines`, `v4/world.js`): Die Antwort auf seine Bestellung, die eine stehende Dienstleistungsposition desselben Verkäufers umfasst (deren Wörter, wie sie ohne seine Bestellung dieselbe Position wäre), trägt deren Leistungsart, wenn sie selbst keine eigene nennt (`other` oder keine). Gibt es genau eine solche Art. Preis und Wörter bleiben die der Zeile. Keine Wortliste, kein Paketframework, keine neue Sperre.
  - **Original C M236:** einmal −4 cp, `service.granted: lodging`, nach dem Fold der Ereignisse dieselbe Lage, `paidLodging` Whitlow 4 cp, Katalog „paid“, `pauseSafety` `safe`.
  - **Kontrolle mit dem archivierten Plan M245 auf diesem Stand:** Die Annahme des alten Loftangebots für dieselbe Nacht wird nicht mehr still gebucht; die bestehende Schutzregel für ein bereits bezahltes Bett (`trade.js paidAgainWhy`, .185) fragt nach (0 cp statt −2 cp). Eine weitere Nacht bleibt kaufbar: Ein neues Angebot Whitlows „for another night“ wird angenommen (−2 cp, Test).
  - **Grenze:** Nennt die Extraktion für das Paket eine andere bestimmte Art (etwa `meal`), bleibt diese. Umfasst die Antwort mehrere stehende Positionen verschiedener Art, bleibt die eigene. Die Nachfrage beim alten Loftangebot kommt aus der bestehenden Regel, deren Erkennung „mehrerer Dinge“ auch „for Alaric and Corren“ liest; sie sperrt nichts, sondern verlangt einen neuen Gesamtpreis.
  - **Tests:** `r282_or282` Test 1 erweitert, auf `825860c6` rot (`other`), jetzt grün, 6/6. 63 Dateien mit Angebots-, Kauf- und Unterkunftsfällen 744/744. `test:replay` unverändert OK (Batch 31/31, Modern 0 offen; kein Korpusfall nimmt diesen Pfad). `test:core` am Endstand: 354 Dateien, 3654/3654 grün.

**C03 – ausgezahlte Partyanteile nach kombinierter Reise und Abgabe nicht mitgeteilt.**
- **Ursache:** Die Abgabe bei Ankunft (`world.js`, Ankunftspfad und nachgelagerte Wiederholung) zahlte die Anteile ohne Rückmeldung aus. Die Zusage vor der Antwort nannte nur die Bruttobelohnung. Der Plannerkatalog kannte nur offene Ansprüche, die Zahlungskarte keinen Anspruchsbezug. Der Erzähler bereitete deshalb eine manuelle Teilung vor, und eine zweite Zahlung von 35 cp wurde bestätigt.
- **Änderung:** Eine Abrechnungsdarstellung `guild.js settlementSplit` für Theke und Ankunft (die Thekenzeile ist unverändert).
  - Die Ankunft meldet `TURNED IN — … Paid now: …; Alaric retains …; wallet …; Outstanding/No outstanding shares`.
  - Die bedingte Zusage (`commands.js`) nennt vorab die Anteile aus einem Trockenlauf von `completeContract` auf einer Kopie: „From it the engine pays the shares at once on his arrival … Nobody splits the coin by hand afterwards.“
  - `party_rewards.js settledShares` liest aus Ansprüchen und Gutschriften die in den letzten drei Zügen vollständig gezahlten Anteile. Der Katalog nennt sie als „Already settled“ für anwesende Empfänger, die Zahlungskarte vermerkt „was already paid by the engine at its turn-in; this card would be an additional payment“.
  - Es wird nichts neu gebucht. Eine ausdrückliche zusätzliche Gabe bleibt über die Karte möglich.
- **Grenze:** Keine Sperre gleicher Beträge. Ob eine spätere freie Zahlung trotz Hinweis eine Gabe ist, entscheidet weiterhin der Spieler mit `#pay`.

**A01/B01 – kanonische Registrierungsgebühr: Beleg und Empfänger widersprüchlich zugeordnet.**
- **Ursache:** `payArgument` (`v4/finance_evidence.js`) prüft hinter dem Geldausdruck eine positive Argumentgrenze. In A M7 „pay the two silver registration fee“ folgt der Zweck selbst, das ergab `unclear`. In B M27 stand die Empfängerquote „the clerk“ im zweiten Satz, gesucht wurde nur im Satz des Geldes, das ergab `other`. Beide Male 0 cp und erneute Zustimmungsfrage.
- **Änderung:**
  - Der vom Befehl genannte Zweck (`for`, ohne Artikel) darf unmittelbar hinter dem Geld stehen. Danach gilt dieselbe Grenze.
  - Die Empfängerquote wird zuerst im Satz des Geldes gesucht, sonst in derselben Nachricht. Die Namensprüfung des Empfängers ist unverändert.
- **Schutz (Test):** Frage, fremdes Zitat, falscher Betrag und eine Nachricht, die den Empfänger nicht nennt, zahlen weiterhin nichts.

### Bewegung

**B03/C05 – lokaler Ansatz versprach mehr, als die Welt übernimmt.**
- **Ursache:** Für `go.to {scene}` (LOCAL APPROACH) sagte die Erzählanweisung „if the route takes him out to the selected local site, show his actual arrival“. Die Übernahme einer gemeldeten Ankunft (`reportedContinuation`, `world.js`) nimmt jedoch nur einen Ort derselben Siedlung, nie ein Dungeon- oder Populationsgebiet. Der Planner hatte keine Angabe, wie weit „this scene“ reicht.
  - C M209/M211 („climb the shepherd's track … toward the gorse bank“) wurden lokale Ansätze aus der Gildenhalle. Der Erzähler zeigte die Weide, M210 wurde mit `no_go` verworfen, und die Szene blieb in der Halle.
  - Dasselbe geschah bei C M285 und B M389 (Schachtkopf außerhalb jeder Siedlung).
- **Änderung:** Eine gemeinsame Reichweite `movement.js localReach` mit `localRestricted`.
  - **Erzähler:** Die LOCAL-APPROACH-Zeile nennt sie: „if the way takes him to a site of <Siedlung>, show his actual arrival there; he does not leave <Siedlung> in this reply“, sonst „he stays at <Ort>: his standpoint changes within it“, dazu „Going beyond is a journey of its own“.
  - **Planner:** Eine Kontextzeile `LOCAL REACH` (außerhalb von Kampf und Dungeon) nennt dieselbe Grenze und den Weg darüber hinaus als GO mit bekannter ID oder `{new}`.
  - **Welt:** `world.js` liest dieselbe Reichweite. Die Prüfung ist gleichwertig zur bisherigen, keine Lockerung.
- **Schutz (Test):**
  - Ein Ansatz zu einem neuen Ort der Stadt wird weiter übernommen. M210 bleibt verworfen.
  - Das bekannte Gebiet über das Reise-HUD und ein neues Ziel per `{new}` sind Reisen. Bleiben ist keine Bewegung.
  - Im Populationsgebiet gilt der Standpunkt.
- **Grenze:**
  - Ob der Planner natürliche Aufbrüche damit häufiger als GO liest, belegen vorgegebene Befehle nicht. Das kann nur eine natürliche Probe zeigen.
  - Ein in die Siedlung eingebettetes Dungeon nennt die Zeile nicht eigens. Die Übernahme verweigert es weiterhin.
  - Eine Ankunftsmeldung des Extractors bei bloßem Standpunktwechsel wird wie bisher verworfen.

### Tests und Abnahme

- `tests/v4/r282_or282.test.js` (6 Tests) mit `tests/v4/fixtures/or282_originals.json.gz`. Die Fixture enthält die Originalzustände A M7, B M27, B M389 sowie C M209, M210, M236 und M269–M271 aus den finalen Originalchats. Alle 6 Tests sind auf `6699fb75` rot und jetzt grün. Die reinen Schutzannahmen in Test 3 und 6 (Thekenzeile, HUD-Reise, `{new}`-Reise, Bleiben) gelten auch auf `6699fb75`. Rot sind diese beiden Tests dort nur wegen der neuen Ankunfts- bzw. Reichweitenzeile.
- `npm run test:core`: 354 Dateien, 3654/3654 grün (vor der C01-Verfeinerung). Danach alle 48 Dateien mit Angebots-, Kauf- und Preisfällen erneut: 524/524 grün.
- `npm run test:replay` (Modellvertrag: Planner-, Erzähler- und Katalogzeilen):
  - **Batch:** 2.235 Fälle, 31 abweichend, alle `protocol`. Einzige Abweichung ist jeweils die neue Systemzeile `TURNED IN — …` der Abgabe bei Ankunft; Ereignisse und Welt sind gleich. Mit exaktem Fingerabdruck in `tests/replay/reference/accepted.json`.
  - **Modern:** 298 Fälle, 121 geändert.
    - 113 nur Promptfingerabdrücke (`plan`/`plan_repair` 106, `extract` 11 überlappend). Zeilenweise geprüft: Geändert sind ausschließlich die neuen Zeilen `LOCAL REACH` und `Already settled`. Abnahme über je eine begründete Regel in `modern_accepted.json`.
    - 8 mit exaktem Eintrag: die Abgabezusage mit Anteilen (cypress-250#69, hearth-243#57, moss-242#53), die Systemzeile bei Ankunft (cypress-250#70, hearth-243#58 mit offenem Anteil Ossens, moss-242#54) und die LOCAL-APPROACH-Zeile (hearth-243#81 in Alderwatch, rook-250#15 an der alten Brücke außerhalb jeder Siedlung). Bei ihnen ändert sich die Welt nur in `last.outcome` (aus den Ereignissen abgeleitet: Einzige Ereignisdifferenz ist der aufgezeichnete Aktionstext).
  - Auf `6699fb75` sind beide Korpusvergleiche ohne Abweichung; alle Änderungen stammen aus diesem Paket.
- Kein Hostbezug (kein `host.js`, kein Einstellungs- oder Paketpfad): kein ST-Lauf. Keine Providerrequests.
- `docs/TESTS.md`: Dateizahlen nachgeführt (core 354; ui 36 schon seit IMM .283).

### Getrennte Werkzeugkorrektur (Auswertung, kein Produkt)

Eigener Commit nach der Produktkorrektur. Die Originalarchive der Serie bleiben unverändert. Die korrigierte Auswertung liegt als neue Ableitung auf main (`testrun_10b/openrouter-20261202-282-naturserie/neubewertung/claude_auswertungskorrektur.md`).

- **A07 – `agreement_pc_without_presence`:** `tools/st_live/live/npc_pulse.mjs` prüfte die Anwesenheit am Ende der Antwort. Jetzt gilt der Zustand vor der Antwort plus deren Ereignisse bis zur Absprache.
  - Die beiden Meldungen der Serie (A M38 Denner, C M324 Whitlow) waren Fehlalarme: Die Person war bei der Absprache anwesend und blieb erst danach in derselben Antwort zurück.
  - Test in `tests/live_runner/npc_pulse_runner.test.js`, rot auf `6699fb75`: Dieselbe Absprache vor dem Weiterziehen ist zulässig, danach bleibt sie ein Verstoß.
- **A08 – Spielereingaben fortgesetzter Läufe:** `tools/st_live/live/report.mjs` las `ev.turns[t.turn - 1]`. Die Auswertung zählt kumulativ, der Lauf ab 1.
  - Wird ein Lauf auf einem bestehenden Chat fortgesetzt (die lokale, nicht committete Fortsetzungsanpassung der Serie), sind seine Züge die letzten des Chats.
  - Bei frischen Läufen ist der Versatz 0, das Verhalten ist dort unverändert.
  - Test in `tests/live_runner/live_runner.test.js`, rot auf `6699fb75`.
- `npm run test:tools`: 37 Dateien, 249/249 grün.
