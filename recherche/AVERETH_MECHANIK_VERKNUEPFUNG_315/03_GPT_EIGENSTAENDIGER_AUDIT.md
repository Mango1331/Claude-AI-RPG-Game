# Avereth – eigenständiger GPT-Audit: Spielgefühl und Verknüpfungen nach U37

**19.12.2026 · Keine Produktimplementierung · Kein neuer Balancepatch und keine automatische Freigabe.**

## 1. Auftrag und andere Perspektive

Das ist ausdrücklich **nicht** die zweite Überprüfung von Claudes 19 Befunden. Die Gegenreview dazu steht bereits in [02_GPT_GEGENREVIEW.md](02_GPT_GEGENREVIEW.md). Hier wurde die vorhandene Architektur erneut ausgehend von den über viele Nutzerdiskussionen entstandenen Spielzielen betrachtet:

- Als Spieler möchte ich durch Ausrüstung, Skillwahl, Attribute, Training und tatsächliches Kämpfen bewusst eine spätere Klasse anstreben – auch entgegen dem üblichen Archetyp. Die Engine liefert Möglichkeiten, der Narrator Identität und Atmosphäre.
- Als Rogue bzw. agiler Duellant möchte ich gezielt einzelne starke Gegner suchen, Distanz, Initiative, Eröffnung, Ressourcen und Ausrüstung abwägen. Eine alternative Ausrüstung soll eine echte Wahl sein, kein Klassenverbot.
- Die freie Welt muss nach dem Gilden-Einstieg selbst tragen: Atlas öffnen, Gefahr einschätzen, aufbrechen, beobachten, kämpfen oder vermeiden, Ressourcen finden, verkaufen und daraus wieder Entwicklung ermöglichen. Die Gilde bleibt eine Option, nicht der einzige Spielmotor.
- Videospielartige Klarheit: bekannte Informationen und mechanische Entscheidungen direkt abrufbar, keine Freitext-Pflicht für einen vorhandenen Engine-Vorgang. Keine unnötigen automatischen Handlungen oder Offenlegung von Geheimwissen.
- Kleine Anschlüsse und konkrete Fehlerkorrekturen vor neuen Systemen; bestehende Balance, Save-Stabilität, PULSE, Consent, Quest- und Inventarwahrheit schützen.

**Referenz:** A0 `experiment/211-openrouter-helper-single-runner` bei `2449bca04f95fa7edb65c8144cbcb2e3bf3017f8` (.316-Korrekturkandidat). main zum Beginn: `575321de93d98544f005dd5dc63d1e43a6bf5feb`. Die lokale Quellenauswahl umfasste 222 gegen Git-Blob-SHA abgeglichene Dateien aus Produktmodulen, UI und Content, ergänzt um die weiteren JSON-Dateien des geladenen originalen Contentpacks. Kein Anspruch auf vollständige Zeilenprüfung aller 222 Dateien. Die .316-Releaseabnahme ist ein separater Auftrag.

Eigenständig den vollständigen U37-Chat/Eventexport bis M268 für konkrete Spielketten und relevante Originalfälle herangezogen; gezielte Ausführung der tatsächlichen Produktfunktionen mit kleinen kontrollierten Zuständen. Das sind **keine vollständigen Kampf- oder OpenRouter-Simulationen**. Die ergänzenden statischen Befunde werden als solche markiert. Erst am Ende Abgrenzung zu MV-01–19 und U37.

## 2. Ergebnis – was jetzt am meisten Spielgefühl bringt

| Priorität | Befund | Charakter |
|---|---|---|
| Hoch | GV-01 – tatsächliche Waffenpraxis zählt nicht durchgängig für Klasse | reproduziert |
| Hoch | GV-02 – Mobility-Klasse bietet bei gleicher Qualität schlechtere Defense | reproduziert, Regelwahl |
| Hoch | GV-03 – Weiterentwicklung nach zurückgestellter E-Wahl ändert Angebot nicht | reproduziert, Regelwahl |
| Hoch | GV-04 – PULSE-Trainingsausnahme unterdrückt auch echte Reise | reproduzierter Klassifizierungsfehler |
| Hoch | GV-05 – freies Sammeln kann falsches Dungeon-Vorkommen abernten | reproduziert |
| Mittel-hoch | GV-06 – Dungeon-Ressource und passender Ankauf sind nicht verbunden | reproduziert |
| Mittel-hoch | GV-07 – Handel weiß nicht, welches Lehrbuch ein Lernziel benötigt | reproduziert |
| Mittel | GV-08 – kein konkreter Grund für ausbleibende Proficiency | Originalfälle + Code |
| Mittel | GV-09 – schwere Rüstung, Mobilität und Übergang in den Kampf | reproduzierte Regelgrenze, Entscheidung |
| Mittel | GV-10 – Ausbildung und Skillquellen nicht vollständig bedienbar | Code |
| Mittel | GV-11 – Gefahrenwissen aus Begegnungen verliert Gruppen-/Beobachtungskontext | Originalfälle + Code |
| Klein | GV-12 – falsche Rastmeldung bei geringer Dauer | reproduziert |

Zusätzlich §4: ein bewusst begrenzter Ausblick für selbst gewählte Jagd, nicht als sofortige neue Spawngeneration. Die 12 IDs sind nicht 12 gleich große Fehler, und nicht alle sollten ohne Nutzerentscheidung umgesetzt werden.

## 3. Befunde und kleine Lösungsansätze

### GV-01 – tatsächlich genutzte Waffe und Klassenrichtung laufen auseinander

**Problem.** Codex B3 ist eine gute Grundlage: `src/v4/feats.js::noteContribution` speichert bei echtem Schaden die Waffenfamilie zum Zeitpunkt des Treffers; `Agile`, `Strike` und Rüstungsdaten sind neu. Aber `fightFeats` überspringt Waffenangriffe ohne gelernten Skill, und `class_growth.js::directions` wertet `weapon.bow` nicht als Präzisionsbeleg. Bei einem ursprünglich als Warrior gestarteten Bogenschützen bleibt daher trotz tatsächlicher Nutzung der Klasse der Starterpfad übrig.

**Gegenprobe:** Level-15-Warrior, STR 15/VIT 7/AGI 17/PER 18/INT 5/WIL 5, gelernter Basic Attack und Heavy Slash. Fünf kontrollierte abgeschlossene Begegnungsdatensätze mit jeweils tatsächlichem Bow-Shot-Schaden und persönlichem Sieg über gleichstufigen Gegner; über die realen Funktionen `noteContribution → fightFeats → applyCareerEvent → directions`, keine simulierten vollständigen Kampfrunden. Ergebnis: `style = { 'weapon.bow': 5 }`, angebotene Richtungen **offense, defense**, keine precision.

**Kleine Korrektur:** tatsächliche, qualifizierte Waffenaktionen als normalisierte **Spielstilbelege** auswerten. Kein Wechsel der Skill-Tags (PP, Kosten und Schaden hängen daran); Waffenpraxis und Skillpraxis nicht doppelt zählen. Bow-Shot kann Precision stützen, STR-Waffe offensiven Stil, AGI-/Präzisionsführung Mobilität/Precision entsprechend tatsächlicher Aktion. Einzelne ausgerüstete Waffe ohne Einsatz zählt nicht. Bestehende schwere Rüstungs- und Agile-Nachweise bewahren. Keine neue feste Klassenliste und keine garantierte Wunschklasse.

**Abnahme:** gleiche Ziele und Attributstände, fünf F/E-Begegnungen pro Gegenprofil; Warrior/Bogen, Rogue/STR-Langwaffe, Warrior/Quick Slash (STR+AGI), Rogue/Razor Cut plus Long Lunge; Wechsel in derselben Phase, gelerntes vs. intrinsisches Waffenmanöver, Items, keine doppelte Zählung, alte Karriere bleibt gültig. Dies sind kleine deterministische Kontrasttests, keine erneute globale Balance-Suite.

### GV-02 – eine agile Klassenrichtung muss sich auch agil spielen

**Problem.** Der User wollte den agilen Duellisten gezielt anstreben. U37 M169 hat tatsächlich drei Klassen angeboten, darunter Swift Rogue (Mobility), gewählt wurde M173 Needle-Edge Rogue (Precision). Die Mobility-Identität klingt nach Beweglichkeit, hat aber im Generator `class_growth.js::traitFor` keine Mobilitätswirkung. Bei normaler Qualität sind Defense und Mobility beide DEF +4 und physische Resistenz +8%; Defense immer, Mobility nur in Combat mit engagiertem Gegner. Bei gleichzeitigem Angebot ist die bedingte Variante mechanisch unterlegen (vorbehaltlich anderer bereits vorhandener Boni/Caps), statt ein eigenständiges Spielangebot.

**Gegenprobe:** Level-15-Warrior mit Charge, AGI 25, Karriere Martial 5/Mobility 5/offense 5/Agile 5. `classDrafts` liefert offense, mobility und defense. Mobility: DEF +4/8% Resist, scope combat + foe_engaged; Defense dieselben Werte always. Rare Defense kann zusätzlich Max-HP enthalten. Kein reiner Beschreibungsfehler.

**Empfehlung:** drei Klassenrichtungen sollen **funktional unterscheidbar** sein, nicht nur unterschiedliche Namen tragen. Kleiner Entwurf mit vorhandenen Effektprimitiven: Mobility auf tatsächlich genutzte Mobilitäts-/AGI-Techniken ausrichten (etwa geeignete Ressourcenreduktion oder ein vorhandener agiler Effekt, im gleichen E-Budget), Defense auf Mitigation. Nicht voreilig pauschal AGI/Extra-Bewegung/zweite Aktion hinzufügen. Bestehende Caps und F/E-Balance schützen. Für Precision dürfen ein Bogen-/Präzisionsbuild und der Nahkampf-Duellist aus derselben Stilfamilie mechanisch unterschiedliche sinnvolle Profile erhalten, soweit bereits vorhandene Effektprimitive und Evidenz das tragen. **Entscheidung vor Regeländerung.** Nicht jede Klasse braucht ein neues Effekt-System.

### GV-03 – „Later“ bedeutet heute Wahl verschieben, nicht den Build weiterentwickeln

**Problem.** `classDrafts` gibt nichts zurück, sobald `classOffer(s)` existiert. `offerClass` friert Evidenz und Optionen ein; `classLines` sagt ausdrücklich, dass dieselben Optionen bleiben. Das ist absichtlich replay-sicher, widerspricht aber teilweise dem Wunsch, den Run selbst auf eine Klasse hinzuentwickeln: Wer Level 15 unvorbereitet erreicht, bekommt beim nächsten sicheren regulären Zug seinen Pfad eingefroren. Danach andere Waffe, Attribute oder Lehrer auszuprobieren hat keine Auswirkung mehr auf die offene E-Wahl.

**Gegenprobe:** das Angebot offense/mobility/defense des agilen Warriors aus GV-02 gebucht. Anschließend den kontrollierten Karriere-/Skillzustand auf starke Arcane- und Precision-Evidenz geändert. Aktuelle `directions`: precision/arcane/hybrid; gespeicherte Wahl weiterhin offense/mobility/defense; `classDrafts` liefert 0. Das ist eine Funktionsprobe der Regel, kein behaupteter realer Klassenwechsel des Testspielers.

**Empfehlung:** vor E sichtbare Tendenzen beibehalten, bei vorgemerkter Stat-Verteilung lesbare Vorschau der tatsächlichen Richtungen (keine Garantie/Forge-Aufrufe). **Eine bewusste Entwicklungsphase zulassen**, z. B. „noch nicht festlegen“ und später auf Wunsch neue Optionen aus tatsächlich neu erworbenen, substanziellen Belegen erzeugen. Kein beliebiges Reroll, keine Gratis-Neubenennung ohne Evidenz, letzte angenommene Klasse nie ändern, Qualität nur nach bestehenden Regeln; alte offene Wahl nicht still überschreiben. Alternative, wenn die einmalige frühe Auswahl gewollt ist: Zeitpunkt vorab klar anzeigen. Nutzerregelentscheidung; mit MV-07 (Verwaltungsakt) koordinieren, aber nicht mit ihm verwechseln.

### GV-04 – ein Lernschritt darf die gefährliche Reise nicht sicher machen

**Problem.** `pulse.js::pulseBegin` setzt für das **gesamte** geordnete Nachrichtenpaket `reason='learning'`, sobald irgendein Schritt train/study ist. `settle` nutzt dieses statische Ausschlussmerkmal auch bei travel; der mapped-road-Ausnahmefall gilt nur für repeat, nicht learning. Ein gekoppelter Reise-/Lernwunsch kann dadurch die PULSE-Behandlung einer echten Reise aussetzen. Sogar ein nur geplanter, anschließend ggf. ungültiger Lernschritt reicht für diese Klassifizierung. Reine Verwaltung/Training ohne Ereignis war absichtlich gewählt, nicht jedoch zwingend die Befreiung fremder Expositionen.

**Ausgeführte Gegenprobe:** `pulseBegin` mit einer gewöhnlichen Außenszene, `{c:true}`, ohne laufenden Kampf. GO allein: reason null; TRAIN allein: learning; GO→TRAIN: learning; TRAIN→GO: learning; GO→TRAIN(invalid): learning. Statischer `settle`-Pfad bestätigt die Nutzung des reason. Kein vollständiger Welt-Replay dieser kombinierten Nachricht.

**Korrektur:** reine Lernnachricht weiterhin nach bisheriger Regel; echte Reise oder andere Exposition nicht durch den Lernteil ausschließen. Nur eine zulässige PULSE-Entscheidung pro bisheriger Architektur, korrekt vor tatsächlichem Reisen/Weltaktion, bei Halt kein unverdientes Lern-/Zeitereignis. Separat entscheiden, ob *langes isoliertes Outdoor-Training* auch unter PULSE fallen soll; nicht als Nebenwirkung allgemeiner Verwaltungsbefreiung einführen. Schutzfälle: nur lernen, Reise dann Training sicher angekommen, Trainingswunsch ungültig, umgekehrte Reihenfolge, unterbrochene Reise, Dungeon, Swipe.

### GV-05 – falsches Sammelziel kann die gesamte Dungeon-Ader abbuchen

**Problem.** Es gibt in Glimmerdeep tatsächlich eine Engine-Ressource (Content lore, Level 1, drei Glimmer Crystal Shards, Wert 4 je Stück) und einmalige Zyklusbuchung. `living.js::gatherEvents` wählt bei fehlender Wortübereinstimmung jedoch `nodes[0]`. Somit wird eine völlig andere Sammelabsicht auf demselben Level als Kristallsammeln interpretiert; die ganze Ader ist verbraucht. Die Wahl ist außerdem levelweit, keine bestätigte Fundstelle im konkreten Raum.

**Ausgeführt:** minimales Dungeon-/Zyklusmodell mit tatsächlichem Content-Knoten aus Glimmerdeep; einmal `gatherEvents(...,'pick up moss')`, einmal `...,'gather glimmer crystal'` (unveränderter Ausgangszustand je Aufruf). Beide liefern drei Kristallsplitter und `dungeon.resource left=0`. Der reguläre activity-Handler übernimmt genau diese Events. Das beweist die Fehlzuordnung, nicht dass ein entsprechender U37-Freitext tatsächlich vorkam.

**Korrektur:** eine konkrete benannte oder bewusst generische vorhandene sichtbare Ressource auswählen, sonst keine Buchung dieser Ader. Allgemeines Sammeln bleibt im Weltpfad; bei mehreren sichtbaren Knoten explizit wählen. Die Ader erst im passenden bereits gefundenen Raum/erreichbaren Levelkontext als verfügbar zeigen; keine geheimen Ressourcenvorkommen verraten. Kleine kontextuelle „Gather“-Aktion (bestehender Handler, kein zweiter Lootpfad), Restmenge/Zyklus bei bekannter Stelle anzeigen; Schutz vor Doppelbuchung bei Reload/Swipe, Gegner nicht überspringen, abgelaufene Zyklen korrekt.

### GV-06 – die Ressource hat einen Wert, aber der Ressourcenhändler kauft sie nicht automatisch

**Problem.** Der echte Knoten aus GV-05 erzeugt `kind:resource`, `source.how:gathered`, `value_gold:4`, aber kein `material`. `counter.js::resale` unterscheidet Material als resource mit material oder source.how loot; damit ist der Schatz beim `loot`-Aufkäufer keine mechanische Ankaufware.

**Ausgeführt:** die echten aus `gatherEvents` stammenden drei Splitter in eine minimale friedliche Verkaufsszene mit berechtigtem anwesendem Händler gelegt. `ankaufGold`: loot → null, general goods → 6 Gold für drei. Ein erzähltes Angebot bleibt möglich; das ist eine Lücke der mechanischen Anschlussstrecke, **kein allgemeines Verkaufsverbot**.

**Empfehlung:** vorhandene Ressourcentypen bewusst mit geeigneten bestehenden Gewerben verbinden (bei Kristallen z. B. Material- oder Arcane-Händler – Design der bestehenden Handelsklassen beachten); Ressourcenknoten mit demselben typisierten Materialprofil bzw. gut definierten Ressourcenkategorien versehen. Nicht jeden beliebigen narrativ gesammelten Gegenstand pauschal wertvoll machen. Bestehende Werte und Marge erhalten; Kauf-Rückverkauf, Quellen, Menge, Zyklen und keine Duplikation testen. Kein neuer globaler Wirtschaftstest.

### GV-07 – laufender Lernplan und Verkauf sind nicht gegenseitig sichtbar

**Problem.** Ein gebundenes Handbuch wird in `growth.js::grantSource` noch zur Finalisierung benötigt (oder qualifizierter gleichwertiger Ersatz, vorhandene sinnvolle Schutzregel). Der Handelsfilter `counter.js::clean` beachtet u. a. Quests, Marks und Erlösabreden, nicht die Bindung an ein Lernziel. Der Spieler kann ein Buch mit viel investiertem LP in der mechanischen Kasse abgeben, ohne dass derselbe Lernbezug als konkrete Warnung sichtbar ist.

**Ausgeführt:** eigener Rogue, normales gehaltenes F-Ward-Handbuch „Primer of Ward“ mit Wert 60, über reale `learningActivity` 60 min studiert (10/100 LP, `growth.opened`, Quelle obj.book). Die erzeugte Zielbindung in den kontrollierten Zustand übernommen; `ankaufGold` beim Arcane-Händler bietet weiterhin 30 Gold. Kein tatsächlicher Verkauf ausgeführt; `grantSource` erklärt die anschließende blockierte Finalisierung ohne gleichwertige Quelle.

**Mini-Verbesserung:** Inventar, regelgebundene Verkaufskarte und Weggeben/Abwerfen zeigen „Benötigt für Ward · 10/100 LP“, beim letzten geeigneten Exemplar kurz bestätigen. Nicht grundsätzlich sperren – Spieler soll bewusst den Lernplan aufgeben oder Quelle wechseln können. Nur tatsächliche Bindung und Gleichwertigkeit aus der bestehenden Growth-Logik, keine Doppelbuchung oder Export eines neuen Reservationssystems. Parallel auch bezahlte Lektionen als Lernzugang anzeigen, ohne sie als bloße wiederholbare Ware zu verbuchen.

### GV-08 – Spieler sieht XP, aber nicht warum eine bewusst benutzte Technik kein PP erhielt

**Originalfälle:** U37 M113 (PC L9, Gegner L3, Long Lunge), M115 (L9 vs L2, Razor Cut), M163 (L14 vs L5, Long Lunge), M169 (L14 vs L7, Long Lunge). Die Encounter-Snapshots zeigen jeweils `pp.used` für den Skill, `pp.offense[skill] = false` und im Endereignis keine PP-Gutschrift. M169 entsteht trotzdem der E-Klassenentscheid. Kein Fehler der XP-Gutschrift.

**Code:** `skills.js::skillFightQualifies` und `noteActorUse` trennen sinnvolle Benutzung von tatsächlicher Gegnereignung (F-Angriff bis vier, sonst nach aktuellem Regelwert zwei Level darunter; tatsächliches Ziel und Kampfabschluss). `fightFeats` zählt Skill-Stil auch dann, wenn die PP-Qualifikation fehlt. Das kann absichtlich die Spielpraxis vom Meisterschaftsfortschritt trennen. Die UI zeigt Skillfortschritt und allgemeine Aussage („eligible uses“), Belohnungskarten für tatsächlich gutgeschriebene PP; bei einem bewusst verwendeten Skill fehlt der konkrete Grund.

**Verbesserung:** kurzer einmaliger Endhinweis bei einer verwendeten noch nicht gemeisterten Technik: „Keine PP – Gegner zu schwach“ (oder andere aus den Engine-Gates tatsächlich folgende Gründe). Klassenstilbeleg getrennt ausweisen, wenn er tatsächlich gebucht wird; nicht behaupten, XP und PP hätten dieselbe Qualifikation. Vor dem Kampf nur auf bereits bekannte Leveldaten hinweisen, keine Geheimwerte aufdecken. Kein PP-Multiplikator-/Skill-Balancepatch; ggf. separat entscheiden, ob leichte Kämpfe als Klassenstilbeleg weiterhin in voller Stärke gelten sollen. User soll wissen, wie er gezielt trainiert, nicht durch Raten.

### GV-09 – Rüstung als Spielwahl auch über den Begegnungsübergang prüfen

**Problem/Regelgrenze:** B5 ist ausdrücklich keine Klassensperre. Schwere Rüstung kostet beim **Combat Sprint** 5 STA (3 ab STR 15), mittel 2, leicht 0; normale Bewegung unverändert. Starter Heavy 6 DEF/2 MDEF gegenüber Light 2 DEF/3 MDEF. Der Unterschied ist bewusst schmal und wird beim stillen Schleichen oder für einen stationären Kämpfer nicht automatisch wirksam. Außerdem erfolgt derselbe Zwei-Band-Sprint vor einer nicht sofort abfangenden Begegnung in `scene_handles.js::sceneSprint`/`commands.js::sceneSprintStep` ohne Rüstungs-/STA-Buchung.

**Ausgeführt:** Rogue mit schwerer Rüstung, STR 5, 0 STA; sichtbarer nicht sofort abfangender (wary/unaware) Gegner MEDIUM. `interceptors` leer; `sceneSprint`: zwei Bänder bis ENGAGED, Awareness wechselt. `combat.js::sprintAction` bei entsprechender Kampflage: illegal „Combat sprint requires 5 STA in this armor.“ Der Szenenhandler bucht Position/Awareness, keinen Rüstungspreis. Kein kompletter Opening-Round-Replay; offene Gegner, die nach A2 abfangen, werden anders aufgelöst.

**Empfehlung:** gezielt prüfen, wie sinnvoll leicht/mittel/schwer für den vom User gewünschten agilen Duellisten wirklich sind – kein blanket nerf. Entweder gleiche Kosten bei gleichartigem taktischem Sprint vor/in der Begegnung oder bewusst als andere Aktion beschriften. STR-Schwelle und Vorschau überall gleich, legitimes Anschleichen nicht als Sprint behandeln, kein doppelter Abzug beim Übergang. Erst nach Nutzerentscheidung, ob zusätzlicher konkreter Tradeoff (z. B. begrenzte mobile Aktion in schwerer Rüstung) gewünscht ist, mit kleinen bestehenden F/E-Kontrastfällen absichern. Keine neue große Balance-Simulation. Die aktuelle Codex-Implementierung als Ausgangspunkt behalten.

### GV-10 – Ausbildung/Skillquellen: bestehende Möglichkeiten vor dem Kauf und Lernen sichtbar machen

**Codebefund.** `growth.js::teacherTags`, `teacherNow`, `trainingOfferWhy`, `stoneActivation`, `sourceTarget` beherrschen Disziplinen, Quellen, E-Rang und Qualifikation. `action_input.js` bindet typed train nur learn/teacher/minutes/until; learn_rank, tags, aspects sind bewusst nicht Teil des typed Katalogs und werden in learnCheck auf null gesetzt. Der Anfänger-Standard/F-Pfad ist bequem, aber gezielte Kombination bzw. E-Lektion über Lehrer bleibt in Freitext. `ui/model/panes.js::inventoryModel` zeigt Use bei gültigem Stone, bei Ablehnung entfällt er; die konkrete Rückgabe von `stoneActivation` (Rang, bereits bekannte Technik etc.) wird im Modell nicht als Grund weitergereicht. Das ist besonders relevant, wenn der Spieler bewusst neue Disziplinen erreichen will.

**Mini-Verbesserung, gestuft:** (a) bekannte/angebotene Lernquelle mit Rang, tatsächlich bekanntem Profil und konkretem Nicht-einsetzbar-Grund anzeigen (keine unentdeckten Lehrerdaten); (b) nach vorhandener Lehrzusage in derselben Lernkarte gültige Technik/Rang/Disziplin auswählen, bestehende Engine-Prüfung erneut anwenden. Keine Änderung der Lehrberechtigung, Quellenkosten, LP-Raten oder eines Skillprofils; freiwillige Freitext-Abmachung bleibt möglich. Nur eine nachgewiesene bestehende Funktion anschließen, keine neue Skillbibliothek. C/D+ bleiben später.

### GV-11 – Atlas: aus erlebten Begegnungen lernen, nicht nur aus einem toten Monster

**Code/Originalfälle.** C1 hat sinnvolle bekannte Risiko-/Scout-Informationen. `atlas-model.js::fieldNotes` beschreibt Quest-Berichte mit Levels/Gruppe, für frühere Begegnung jedoch nur tote Nicht-Slot-Creatures mit sichtbarer Encounter-Todesfact, individuell als Spezies/Level. Lebend gesehene, vermiedene, geflohene oder kapitulierte Gegner werden über diesen Pfad nicht erinnert. Selbst fünf gleiche Wölfe (U37 M208/221: sichtbares Rudel, später fünf besiegt) ergeben keinen bekannten Rudelgrößenhinweis in diesem Pfad. Das Wissen um eine Gefahr soll gerade dem Rogue helfen, ihr **auszuweichen**, statt für einen Atlas-Eintrag gezwungen zu sein, sie zu töten.

**Mini-Verbesserung:** Atlas-Feldnotiz aus bereits tatsächlich sichtbarer/berichteter Begegnung mit Art, bekannter ungefährer Stärke, gemeinsam beobachteter Gruppe, Ort und Zeitpunkt/Quelle. Falls das in bestehenden Fakten nicht verlässlich erhalten ist, kompakte beobachtungsgebundene Engine-Notiz statt globaler Entitätensuche. Datum und Quelle sichtbar („vor zwei Tagen gesehen“, nicht garantierter Spawn). Keine unbekannten Levels/Populationen offenlegen; ein Einzelkampf beweist keine Solopopulation, eine alte Gruppe keine aktuelle Präsenz. Berichte an passende übergeordnete bekannte Region verknüpfen, nicht überall global anzeigen. Diese Erweiterung berührt MV-15; sie ist ein zusätzlicher konkreter Bedarf aus dem gewünschten Solo-Jagdstil, nicht noch eine zweite Populationsanzeige.

### GV-12 – kurze Rast behauptet volle Ressourcen, obwohl keine voll ist

**Gegenprobe:** `commands.js::recoveryEvents`, Level-5-Rogue, max 100 HP/60 MP/100 STA, aktuelle Werte 10/10/10, 1 Minute Rast: **„nothing to recover (HP, MP and STA are full)“**. Tatsächlich entsteht durch Rundung kein ganzzahliger Punkt. 5 Minuten ergeben STA 10→14, 15 Minuten HP 10→12, MP 10→12, STA 10→22, 60 Minuten HP 10→20, MP 10→19, STA 10→60.

**Kleine Korrektur:** volle Ressourcen und Zeit zu kurz für einen ganzen Punkt unterscheiden, mit tatsächlicher Ressourcenvorschau (MV-17). Bewusst prüfen, ob segmentierte Rasten bei PULSE-Abbruch durch Rundung anders behandelt werden sollen. Die bestehende explizite Abrundung pro gebuchter Rast nicht ohne Entscheidung in fractional rest umschreiben. Keine unbegrenzte kostenlose Wiederholung oder neue Regenerationsbalance.

## 4. Freie Welt – ein kleiner Plan als Produktidee, nicht als neue Engine

Der Nutzerwunsch „als Rogue gegen einzelne starke Gegner jagen“ ist konkreter als „Gebietsreise ermöglichen“. Die neue C1-Reise ist ein guter Einstieg, aber `quarry.js::chosenQuarry` verlangt genau einen passenden offenen Jagdvertrag; die allgemeine stärkere Suche in `pulse.js::searchSought` verwendet Populationen, die eigentliche freie Begegnung besitzt keine garantierte Auswahl einer Einzelquarry. Claude hatte freie deterministische Jagd bereits als später notiert. Ich würde sie nicht jetzt fälschlich als neuen kleinen Bug darstellen, **aber die vorhandene freie Suche näher an den Benutzerwunsch bringen**:

1. Reise zu gewähltem Gebiet (C1/MV01), kein Gildenauftrag erforderlich.
2. Bekannte Feldnotizen inklusive Gruppenstärke (GV-11) und konkrete Suchabsicht **aus vorhandenen Spielerinformationen**, z. B. „Nach einzelnen gefährlicheren Tieren Ausschau halten“, „Rudel vermeiden“. Der Spieler darf auch ohne Suchtreffer weiterreisen.
3. Bestehender Such-/PULSE-/Narratorpfad verarbeitet die Absicht; eine Begegnung ist möglich, nicht garantiert, kein vorgegaukelter Engine-Spawn. Die explizite Wahl zwischen Beobachten, leise annähern, angreifen oder umgehen nutzt vorhandene Mechanik; keine Kampfautomatik.
4. Über tatsächliche Loot-/Gather-/Handels- und Growth-Anschlüsse (GV-05–08) ergibt sich ein kompletter freier Erkundungszyklus. Die Gilde ist Belohnungs-/Auftraggeberoption, nicht Voraussetzung.

Erst für garantierte bzw. deterministische freie Einzelquarry müsste der gemeinsame Population-/Contact-Vertrag gezielt erweitert werden. Kein künstliches Spawn-Menü, keine freie Wahl eines versteckten Gegners oder garantierter Solo-Kampf, keine neuen Questfamilien allein für dieses Ziel. Das ist ein sinnvoller nächster kleiner Fachplan nach dem Patch; kein zusätzlicher Großauftrag jetzt.

## 5. Abgrenzung und Priorisierung

- GV-01/03/08/10 knüpfen an U37/B3 an, sind **kein Auftrag, das bestehende B3 zu ersetzen**. GV-02 ist ein zusätzlicher konkreter Nachweis zur Trait-Auswahl; gründlich auf Budget prüfen.
- GV-04 ist nicht MV-07 (PULSE bei Menüannahmen), betrifft reale gemischte Welt-/Lernaktionen. Gemeinsame saubere Klassifizierung nutzen.
- GV-05/06/07 gehen über MV-14/16 hinaus: *welcher* real gesammelte Gegenstand in den Bestand kommt, geeigneter mechanischer Käufer, Bindung eines Gegenstands an einen Lernplan. Vorhandene Questobjektsicherung erhalten; nicht jeden Loot als Questgut markieren.
- GV-09 ist keine Wiederholung der allgemeinen U37-Rüstungssperre – B5 hat sie bewusst nicht eingebaut und die Sprintmechanik eingeführt. Es geht um konkrete Folgewirkung und konsistente taktische Kosten.
- GV-11 und GV-12 gezielt in MV-15/MV-17 aufnehmen. Nicht separat dieselbe Anzeige implementieren. §4 konkretisiert Claudes späteren Jagdpunkt um einen schmaleren, nicht garantierenden Schritt.
- Erhaltenswerte Funktionen: echte Ausrüstungs-/Waffenwechseltransaktion, persistente Skilldefinitionen, Proficiency an sinnvollen Einsätzen, separater Power-/Guild-Rank, Atlas-Favoriten und bestehende bekannte Questziele, automatisch einmaliger Kill-Loot, E-Questabschluss, Shop-Öffnungszeiten, Dungeon-Zyklus und persistierte Lernquellen. Nichts davon neu erfinden.

**Vorgeschlagene Eingliederung in die bisherigen Folgepakete (erst nach .316-Gegenreview, ein Produktbranch-Schreiber):**

| Bündel | GPT-Zusatz | Abnahme |
|---|---|---|
| Welt und Reise | GV-04, GV-05, GV-11, GV-12; mit MV-01/04/05/17/15 | gezielte Expositions-, Reise-/Rast- und Ressourcenknotenfälle, keine API-Runs |
| Kampf und Charakter | GV-01/02/03/08/09/10; mit MV-07/08/09/10/12/13 | kleine kontrollierte Builds, keine F/E-Neusimulation; Regelentscheidungen vorher |
| Handel und Abschluss | GV-06/07; mit MV-02/03/06/11/14/16/18/19 | konkrete Quelle→Nutzung→Verkauf-/Abbruchfälle, keine neue Wirtschaftsarchitektur |

**Nutzerentscheidungen vor der Umsetzung:**
G1 tatsächliche Waffenpraxis in Klasse (empfohlen ja, ohne Klassenlock); G2 Mobility als mechanisch eigenständige Variante (ja, budgetneutral); G3 bewusst spätere Klassenauswahl aus neu belegter Entwicklung (ja, kein Reroll); G4 reine Lernaktionen weiter PULSE-frei, gemischte echte Reise normal (ja; Outdoor-Training separates Thema); G5 gleiche taktische Sprintkosten vor/in Kampf (empfohlen ja, wenn es wirklich der gleiche Sprint ist, keine Änderung gewöhnlicher Reise/Schleichwege). Die restlichen Änderungen sind zielgerichtete Anschluss-/Anzeigekorrekturen oder die begrenzte spätere Produktidee, keine automatische Freigabe.

## 6. Grenzen und Nachvollziehbarkeit

Die Funktionsproben von GV-01–07, 09 und 12 verwendeten echte .316-Module und das geladene Contentpack, aber kleine künstliche State-/Encounter-Fixtures. Bei GV-01 waren es fünf künstliche Abschlussdatensätze, keine fünf simulierten Kämpfe; bei GV-04 wurde das statische PULSE-Gate, nicht ein vollständiger Turn getestet; GV-09 vergleicht die beiden Bewegungsfunktionen und den statischen Szenehandler. GV-05/06 verwendeten den echten Lore-Knoten; GV-07 demonstriert Preisangebot und bestehendes Lernquellen-Gate, nicht einen tatsächlich ausgeführten Verkauf. GV-08 stützt sich auf die dokumentierten Originalevents; GV-10/11 vornehmlich statischer Verknüpfungsabgleich, ergänzt durch Originalfall. Diese Unterschiede sind wichtig. Kein vollständiger Browser-/Release-Smoke und keine neue kostenpflichtige Simulation. Kein Produktcode und keine Spielstände verändert.

**Fazit:** Die größte zusätzliche Lücke liegt im Übergang **Spielstil → Klassenvorschlag → tatsächlich anderer Spielstil**. Die zweite ist der freie Erkundungszyklus über vorhandene Weltressourcen, Wissen, Handel und Lernentwicklung. Die Fehler sind mehrheitlich lokal lösbar. Kein Grund, die bereits abgenommene F/E-Balance jetzt grundsätzlich neu aufzuspannen.
