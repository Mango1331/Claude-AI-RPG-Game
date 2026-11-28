# User18 · Fortsetzung auf .266 · Claude-Gegenreview

28.11.2026 · Produkt `89a0989fa40f39e909044c79f420cda136cf78fc` (Build 4.3.0-c.6.6.266) · Narrator-Karte mit Revisionszeile .211, inhaltlich identisch mit .266 · GLM-5.3-Flash

Dieser Bericht ergänzt die GPT-Reviews [REVIEW_04](../testrun_10b/user-20261128-163231-265/REVIEW_04_266.md), [REVIEW_05](../testrun_10b/user-20261128-163231-265/REVIEW_05_266.md) und [REVIEW_06](../testrun_10b/user-20261128-163231-265/REVIEW_06_266_FINAL.md) mit dem Spielerfeedback 04–06. Er ersetzt sie nicht. Vorheriger Claude-Bericht: [Gegenreview .265](AVERETH_USER18_265_CLAUDE_GEGENREVIEW.md).

Für den Bericht gab es keine Produktänderung, keinen Providerrequest und keine Änderung am persönlichen SillyTavern-Profil. Die einzige Codeänderung ist ein Analyse-Diff in einer lokalen Kopie, abgeschaltet ohne `U18_FIX=1`. Skripte: [claude_user18_266](claude_user18_266/README.md).

## 1. Kurzfassung

- **Die GPT-Befunde R9–R16 sind im Kern bestätigt.** Bei vier Befunden ist die Ursache jetzt genauer belegt. Bei allen vier liegt der Fehler im Prompt, den die Engine dem Narrator schickt, nicht in der Spielmechanik:
  1. **Auszahlung (R9):** Die TURNS-IN-Zeile nennt nur den Bruttobetrag. Sie sagt außerdem, Alarics Besitz bleibe unberührt, obwohl die Engine im selben Schritt 22 cp an Dann und 21 cp an Sera auszahlt. Eine Gegenprobe ergänzt die Zeile um die gebuchten Anteile.
  2. **Falscher Betrag im Solo-Abschluss (R14):** Die Engine meldet Beträge in cp, im Kopfblock steht Alarics Geld aber in Gold/Silber/Kupfer. Das Modell machte aus 130 cp „one silver and thirty copper“ (= 40 cp).
  3. **Anwesende fallen aus dem Prompt (R13):** In 21 von 25 Narrationen der Fortsetzung wurde der Block mit den Anwesenden aus dem Budget gestrichen. Er hat Priorität 1, die Erinnerung an abwesende Bekannte dagegen Priorität 0 und bleibt immer.
  4. **Ortswechsel (R15):** Der Planner las „follow the directions“ als Bewegung innerhalb der Szene, nicht als Weg zu einem neuen Ort, obwohl die Befehlsbeschreibung das vorsieht. Der Narrator verließ die Halle trotzdem. Die Extraktion kann danach nur einen Standpunkt melden.
- **Die `across`-Restlücke aus meinem .266-Diffcheck ist reproduziert.** An der Reiseetappe vor Old Crown (M48) wird eine Sichtung mit `across` als Schwellensichtung verworfen. Praktisch wiegt das wenig: Ohne `across` greift dort ohnehin die Populationspflicht für Kreaturen im Freien.
- **Der Sichtungsfix aus .266 ist im echten Lauf nicht ausgelöst worden.** Die neue Extraktion von M28 enthält kein `across`. Die vier Echsen entstanden auf dem normalen Weg.
- **Die Offline-Reproduktion ist treu.** Alle 58 Verarbeitungsschritte ab M28 sind eventgleich, einschließlich der HUD-Eingaben, Kampfzüge und des Dungeonlaufs.

## 2. Quellen und Archiv

Die drei Uploads stimmen per SHA-256 mit den finalen Quellen aus REVIEW_06 überein. Sie liegen unter `testrun_10b/user-20261128-163231-265/originals_266/`, gzip-komprimiert (Stufe 9, `mtime=0`). Maschinenlesbar: [source_checksums_266.json](../testrun_10b/user-20261128-163231-265/source_checksums_266.json). Manifest: [SOURCE_MANIFEST_04_266](../testrun_10b/user-20261128-163231-265/SOURCE_MANIFEST_04_266.md).

| Datei | Inhalt | SHA-256 Inhalt |
|---|---:|---|
| Chat (6) | 1.657.699 B | `95627243…` = Original |
| Eventexport (6) | 418.509 B | `e5737c74…` = Original |
| ST-Log `ST_2026-11-28_20-30-27(2)` | 9.138.862 B, redigiert | privates Original 9.138.852 B, `78772a7e…` |

**ST-Log:**
- **Redaktion:** Genau eine Pfadangabe im Logkopf enthält den Windows-Benutzernamen. Er ist durch `<redacted>` ersetzt (UTF-16LE). Andere personenbezogene Angaben oder E-Mail-Adressen enthält das Log nicht.
- **Frühere Uploads:** Die beiden früheren Logs dieser ST-Sitzung (1.600.120 und 7.807.246 B) sind byteidentische Präfixe des privaten Originals. Die Hashes aus REVIEW_04 und REVIEW_05 sind am Präfix nachgerechnet.
- **Neue ST-Sitzung:** Das Log `16-31-23` aus `originals/` ist kein Präfix, denn die Fortsetzung lief in einer neuen ST-Sitzung.

**Chat:** Die ersten 28 Zeilen (Kopf bis M27) sind byteidentisch mit dem .265-Archiv. Ab M28 folgt die Fortsetzung. `restore_log.py` prüft jetzt beide Manifeste.

## 3. Reproduktion

`st_answers266.py` ordnet alle 69 physischen Requests und Antworten zu:
- 17 Planner-Antworten
- 25 Narrationen (textgleich geprüft)
- 26 Extraktionen und eine Extraktionsreparatur

Party-Entscheidungshelfer gab es in diesem Abschnitt nicht: Die Auflösung der Party (M39) läuft nativ ohne Modell. `replay266.mjs` spielt ab M28 alle Antworten durch die echte Runtime auf `89a0989f`:

| Prüfung | Ergebnis |
|---|---|
| Schritte ab M28 | 58/58 eventgleich, 0 Foldfehler |
| Endzustand | Guild hall, 19:15 (Minute 1155), wie im Original |
| Redigiertes Log | identische Zuordnung (`answers.json` bytegleich) |

Damit sind alle folgenden Aussagen zu Prompts und Zuständen am tatsächlich gesendeten Material geprüft, nicht nur an den gespeicherten Diagnosen.

## 4. Befunde zu den GPT-Reviews

### R9 · Auszahlung und Erzählkontinuität: bestätigt, Ursache genauer

**Buchung.** Die Buchung ist richtig: Brutto 65 cp, Ansprüche Dann 22 und Sera 21, sofort bezahlt, Alaric behält 22. Er hatte 30 cp, danach 52 cp.

**Was der Narrator in M38 tatsächlich bekam:**
- im Kopfblock `Coin 5 Silver 2 Copper` (= 52 cp, also schon nach der Auszahlung);
- unter PARTY AGREEMENTS „equal shares of shared quest work“;
- als einzige Handlungszeile:

> TURNS IN — "Cull the Millpond Gnashers": … the Guild accepts the turn-in and pays 65 cp. The slip's READY seal is the proof: nothing else is handed over, **and what he carries stays his unless he gives it away himself.**

**Ursache.** Die Zeile stammt aus `handoverTerms` (`guild.js:470–473`) und `commands.js:1661`. Sie entsteht ohne Blick auf `settleQuest` (`party_rewards.js:76`), das im selben Schritt zahlt. Der Narrator sieht also brutto 65, Endstand 52, „gleiche Anteile“ und den Hinweis, es habe nichts den Besitzer gewechselt. Daraus erfand er die offene Teilung „Thirty-two and a third“.

**Gegenprobe** (`fix_settlement_line.analysis.diff`, `settlement_line266.mjs`). Die Zeile lautet mit der Ergänzung:

> … pays 65 cp. Shares paid on the spot from it: Dann Weaver 22 cp, Sera 21 cp; Alaric keeps 22 cp and now carries 52 cp. Nothing is left to divide.

Nur das Outcome von M37 ändert sich, alle übrigen Events bleiben gleich. Ob das Modell die Zeile befolgt, ist nicht belegt; dafür braucht es eine freigegebene Narrationsprobe.

**Folgeturns.** Das nächste Prompt (M42) enthält keine Auszahlung mehr, PARTY AGREEMENTS ist nach der Auflösung leer. Der eigene falsche Satz aus M38 steht dagegen im Chatverlauf. Der Narrator wiederholt ihn, und die Extraktion übernimmt ihn als dauerhaften `share_terms`-Fakt. Die Ursache liegt also in M38. Eine korrekte Abschlusszeile verhindert die Folgefehler am wahrscheinlichsten. Eine zusätzliche Erinnerungsschicht ist dafür nicht nötig.

**Namen und Vorstellung.** Die Karten zeigen nur, was der NPC über Alaric weiß („knows him by name“, „does NOT know his name“). Was Alaric über den NPC weiß, zeigen sie nicht, etwa dass Dann sich schon vorgestellt hat. Die Engine kennt das (`known_name`), gibt es aber nicht an den Narrator weiter. Darum wirkt die zweite Vorstellung in M42 natürlich. Vorschlag: In der vorhandenen Karte ein kurzer Zusatz „Alaric knows the name“, keine neue Gedächtnisschicht.

### R10 · Kampf: bestätigt

- **Kein Ambush beim ersten Schlag.** Die neue Extraktion von M28 meldet für die Echsen weder `aware` noch `unaware` (geprüft an der archivierten Antwort). Darum gilt First Strike ohne Ambush-Faktor. Die Beschreibung „basking“ legt Unaufmerksamkeit nahe, beweist sie aber nicht. GPTs Empfehlung bleibt richtig: nur gezielt prüfen, ob eine klar unbeobachtete Sichtung als `unaware` gemeldet wird.
- **Sera mit Long Lunge.** Bestätigt. `npcAttackSkill` (`combat.js:1043–1060`) prüft die Waffenfamilie nur bei Munitionsskills. Nahkampfskills ohne Munition stehen jeder Waffe offen, auch dem Bogen. Das ist eine gezielte Kompatibilitätsfrage, kein Aggro-System.
- **Zielwahl und Schaden:** Ich habe nichts Abweichendes gefunden.

### R11 · HUD: bestätigt, zwei kleine Ergänzungen

- **Schwarzer Hintergrund.** `#avereth-party-panel … { background:#000 }` kam mit `.266` neu in `style.css`. Ohne diese Zeile gilt die normale `avereth-shop`-Darstellung.
- **Ziele mit interner ID.** `tacticOptions` nimmt `entity.name || target`, unbenannte Kreaturen erscheinen daher mit interner ID. Die Kampftabelle nutzt dagegen lesbare Labels.
- **Ergänzung 1:** X-Referenzen werden doppelt mit Präfix versehen: `npc.npcbarman` wird zu `npc.npcnpcbarman`, `npc.lean_fellow` zu `npc.npclean_fellow`.
- **Ergänzung 2:** Die interne Referenz landet zusätzlich als Beschreibung (`descriptors`) der Person. Folgen in Prosa oder HUD habe ich nicht gesehen. Das ist ein kleiner Hygienepunkt und kein Blocker.

### R12 · Attributspunkte-HUD: Spielerentscheidung

Keine eigene Prüfung. Alle vier Zuweisungen über `#assign` sind korrekt gebucht. Der Tippfehler `#assugn` wurde sauber abgewiesen.

### R13 · Anwesende, Erinnerung, Threads: bestätigt, Ursache genauer

**Prioritäten im Budget.** `context.js:823–826, 839, 780, 955, 1011–1019`:

| Abschnitt | Priorität | Wirkung |
|---|---:|---|
| `present` (anwesende Personen mit Karte) | 1 | wird gestrichen, wenn er nicht passt |
| `npc_continuity` (abwesende Bekannte, „KNOWN PEOPLE“) | 0 | bleibt immer |
| `guild_authority`, `help` | 0 | bleiben immer |
| bekannte Dungeons in der Halle | 2 | kommt trotzdem durch |

**Wie gepackt wird.** Das Packen geht nach Priorität, überspringt aber, was nicht passt. Ein großer `present`-Block mit 289 Tokens fällt heraus, kleinere Abschnitte mit niedrigerer Priorität (Dungeons, 94 Tokens) rücken nach.

**Ausmaß.** In der Fortsetzung fiel `present` in **21 von 25** Narrationen weg. In M84–M92 traf es die Gesprächspartner Clerk, Abenteurerpaar und Barman. Gleichzeitig wurden 289 Tokens Erinnerung an die abwesenden Dann und Sera mitgeschickt. Kompakte Karten gibt es nur für Personen mit erkanntem Gesprächsbezug (`focusNpcIds`). „The pair“ und „hello again“ werden nicht erkannt, deshalb war die Liste leer.

**Vorschlag:**
- Eine **kompakte Anwesenheitszeile** mit Priorität 0: Handle, Bezeichnung, Distanz, Wahrnehmung, eine Zeile pro Person.
- Der volle `present`-Block bleibt Priorität 1.
- Die Erinnerung an abwesende Bekannte bekommt Priorität 1 oder 2, ohne Budgeterhöhung.

Im Dungeon schadet der Wegfall weniger, weil die Akteure dort im `dungeon`-Block mit Priorität 0 stehen.

**Threads.** Bestätigt mit einer Feinheit. `thread.t5.1` wurde in M82 und M84 durch `thread.set` komplett ersetzt. Die neuen Fassungen stammen aus Hörensagen von Personen außerhalb von `who` (dem Abenteurerpaar). Die Abrede der Beteiligten („tomorrow“, „Two Stools by evening“) ist damit aus dem aktuellen Text verschwunden. Vorschlag: Meldet jemand außerhalb von `who` einen Thread, wird das als zusätzlicher Bericht angehängt und ersetzt den Text nicht. Ein neues Memory-System braucht es dafür nicht.

### R14 · Solo-Dungeon: Positivbefund bestätigt, ein Zahlenfehler genauer

Der Dungeonteil (Stealth, Ambush ×1,5, Abschlüsse, Rückkehr, Abgabe) ist eventgleich reproduziert.

**Der falsche Betrag in M80** („one silver and thirty copper“ statt 130 cp):
- Im Prompt stand `pays 130 cp`, im Kopfblock `Coin 1 Gold 8 Silver 2 Copper`.
- Beträge laufen in cp, der Besitz in Münzen; 1 Gold sind 100 cp, 1 Silber 10 cp.
- Das Modell rechnete die Hunderterstelle von 130 in „ein Silber“ um, das ergibt 40 cp.

Vorschlag: Beträge in Handlungszeilen in derselben Stückelung wie im Kopfblock, also „130 cp (1 Gold 3 Silver)“. Das ist eine Formatfrage, keine neue Prüfung.

### R15 · Lokale Annäherung statt Ortswechsel: bestätigt, Ursache genauer

**M87, „go look for the two stools“.** Der Planner meldete `go to:{scene:"the two stools"}`. Das ist vertretbar, weil kein eigener Ort „Two Stools“ angelegt war, nur Threadtext.

**M91, „follow the directions and look for him“.** Der Barman hatte den Weg hinaus Richtung Mühltor beschrieben. Der Planner meldete wieder `to:{scene:"the mill gate end"}`. Die Befehlsbeschreibung sieht für „actual travel, entry or crossing“ ausdrücklich `{"new":"place name"}` vor. Das ist also eine falsche Einordnung durch den Planner.

**Was danach geschah:**
- Die Engine buchte eine LOCAL APPROACH („within the scene to the extent possible“).
- Der Narrator verließ die Halle trotzdem.
- Die Extraktion kann für eine Annäherung nur einen Standpunkt melden. Es gab kein `scene.moved`, die vier Personen der Halle blieben anwesend.

Vorschlag in zwei Stufen, ohne neue Wortliste:
1. Planner-Hinweis schärfen: Verlässt die Handlung das aktuelle Gebäude oder Gelände, gilt `new`, auch bei beschriebenem Weg.
2. Die Extraktion darf auf eine gebuchte Annäherung statt eines Standpunkts ein `left_for` mit Ortsname melden. Die Engine bucht das dann wie ein `go new` mit Ankunft. Es gibt keinen ungewählten Aufbruch, weil der Spieler die Bewegung gewählt hat.

### R16 · Zeit und Wahrnehmung: bestätigt

- **Zeit.** In der ganzen Kampagne gab es nur zwei Zeitbuchungen aus der Erzählung (M8, M16). Alles andere war Reise oder Rast. Ab M78 lief keine Zeit mehr, weil Gespräche und Annäherungen nur über einen `time`-Delta der Extraktion Zeit verbrauchen und dieser nie kam. Vorschlag: Im Erwartungsfeld einer gebuchten Annäherung Minuten abfragen (0 ist erlaubt). Keine feste Mindestdauer.
- **Wahrnehmung, Widerspruch in der Engine.** Für den Barman bucht die Engine selbst `knowledge.gained … f.pc.appearance, witnessed`: Er hat Alaric gesehen. Die Wahrnehmung bleibt aber `unknown`, weil die Extraktion kein `aware` meldete, obwohl M90 ein direktes Gespräch ist. Vorschlag:
  - Direkte Anrede, Antwort oder Bedienung durch eine anwesende Person setzt `aware`, sofern die Extraktion nichts anderes meldet.
  - Für nicht feindliche Personen kann das HUD „unknown“ ausblenden.
  - Bloße Ko-Präsenz bleibt ausdrücklich ausgenommen, Stealth und `unaware` bleiben erhalten.

### Restlücke `across` (.266-Diffcheck): reproduziert, geringe Tragweite

`probe266_across.mjs` setzt in M48 an, der Etappe Orchard track. `approaching` steht dort auf Old Crown. Eine Sichtung „Across the orchard, a red deer …“ mit `across` wird als `dungeon_sight` verworfen. Mit `across:null` scheitert sie an einer anderen Regel: Kreaturen im Freien brauchen eine bekannte Population, und für die Etappe gibt es keine.

Echte Fehlfälle sind deshalb nur Kreaturen mit gültiger Population auf dem Weg zu einem Dungeon. Die Korrektur bleibt klein: Der Schwellenpfad gilt nur, wenn Alaric an der Schwelle des Dungeons steht, nicht schon, sobald `approaching` gesetzt ist. Sinnvoll im selben Paket, aber nicht vorrangig.

## 5. Laufzeit der Fortsetzung

| Aufruf | Anzahl | Summe | Median | Max |
|---|---:|---:|---:|---:|
| Planner | 17 | 113,5 s | 6,0 s | 18,4 s |
| Narrator | 25 | 743,7 s | 25,5 s | 63,9 s |
| Extraktion | 26 + 1 Reparatur | 592,6 s | 22,7 s | 42,5 s |

Native Befehle (`#assign`, `#rest`, `#party`) kosten keinen Modellaufruf. Die Wartezeit wird von Narrator und Extraktion bestimmt. Einen Leerlauf durch die Engine habe ich nicht gefunden.

## 6. Empfehlung für .267

Alle Punkte bauen auf vorhandenen Strukturen auf. Es gibt keine neue Validierungsschicht, keinen Umbau von Shares, XP, Dungeon oder Progression, und der Narrator Contract bleibt auf der .211-Basis.

| Prio | Paket | Konkreter Vorschlag | Beleg |
|---|---|---|---|
| 1 | Geld im Narratorprompt | TURNS IN nennt gebuchte Anteile und den Rest. Beträge in derselben Stückelung wie der Kopfblock. | M38/M42, M80; Gegenprobe |
| 1 | Anwesende vor abwesender Erinnerung | Kompakte Anwesenheitszeile mit Priorität 0; `npc_continuity` auf Priorität 1–2 | 21/25 Narrationen |
| 1 | Ortswechsel bei lokaler Annäherung | Planner-Hinweis „Gelände verlassen = new“; optional `left_for` in der Extraktion | M91/M92 |
| 2 | Zeit bei Annäherung und Gespräch | Minuten im Erwartungsfeld (0 erlaubt), keine Mindestdauer | M78–M92 |
| 2 | Wahrnehmung bei direkter Interaktion | Ableitung wie oben, HUD ohne „unknown“ für nicht feindliche Personen | M88/M90 |
| 2 | Threads nicht destruktiv überschreiben | Updates von Dritten anhängen, Abreden der Beteiligten behalten | M82/M84 |
| 2 | Namenskenntnis des Spielers | Zusatz „Alaric knows the name“ in der vorhandenen Karte | M42 |
| 3 | HUD | Hintergrund `#000` entfernen, lesbare Ziellabels, Attributspunkte-HUD entfernen, doppelte ID-Präfixe beheben | R11, R12 |
| 3 | Kampf | Nahkampfskills nur mit passender Waffenfamilie; Zielwahl nur beobachten | R10 |
| 3 | `across` auf der Etappe | Schwellenpfad nur an der Dungeonschwelle | Probe M48 |

## 7. Offene Punkte

- **Narrationsqualität:** Ob GLM die korrigierten Geld- und Anwesenheitszeilen tatsächlich nutzt, lässt sich offline nicht belegen. Dafür braucht es eine separat freigegebene Narrationsprobe auf M37/M38 und M83/M84.
- **Active-Scene-Hinweis:** Dass der Spieler den Hinweis nicht gesehen hat, ist nur an den gespeicherten Panelzeilen geprüft, nicht im echten Browser.
- **Analyse-Diff:** Er ist ein Machbarkeitsbeleg, kein Produktpatch. Die Suite habe ich damit nicht laufen lassen, weil er ohne `U18_FIX=1` wirkungslos ist.
