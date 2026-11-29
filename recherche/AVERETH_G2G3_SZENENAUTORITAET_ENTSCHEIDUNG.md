# G2/G3: begrenzte Szenenautorität – Machbarkeit und Entscheidungsvorlage (29.11.2026)

Abschluss der Architekturuntersuchung zu [„Engine bucht zuerst“](DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md) und [Phase 1](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md).

**Umgesetzt in .270** auf Nutzerauftrag, ohne Erweiterung des Umfangs: [Abnahme .270](AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md).

**Fachentscheidung des Nutzers, Grundlage dieser Vorlage:**
- Architektur A bleibt; keine Vorabbuchung von Reisen, keine Umkehr der Ankunftsregel, keine Kanonänderung.
- G1 ist zurückgestellt.
- G2 und G3 werden gemeinsam als Weiterentwicklung der bestehenden Szenenautorität geprüft.

**Rahmen dieser Prüfung:**
- Produktbasis ist .269 ([95787651](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6)).
- Der Prototyp lag nur lokal in einer Wegwerfkopie. Es gab keine Produktänderung, keine neue Version, keine Modellaufrufe und keine Kanonänderung.

## Ergebnis in Kürze

1. **G2/G3 lassen sich ohne Sonderregeln umsetzen.**
   - Zwei Dateien, +38/−8 Zeilen, keine Regex, keine neue Validierungsschicht.
   - Genutzt werden nur vorhandene Bausteine:
     - Reisehaltregel aus .181;
     - Bewegungsnachweis `allowedArrival` und Ortsbuch aus .190;
     - `placeIdentity`/`resolvePlace` und die Abfolgeregel `sceneSteps`.
2. **Zielfälle:**
   - 6 von 6 Personen, deren Ort die Engine bestimmen kann, werden mit richtigem Ort übernommen.
   - Die beiden übrigen Zielfälle (Wächter) bleiben zu Recht verworfen. Dort verlässt die Narration den Dungeon ohne GO; jede Zuordnung zum aktuellen Ort wäre falsch. Das ist ein Planner-Fall (G1).
   - Gemessen an der Vorgabe „mindestens 7 von 8 korrekt übernommen“ sind es 6. Aber alle 8 Fälle werden richtig behandelt, und keine Person steht am falschen Ort.
3. **Keine unbegründete Regression:**
   - Testsuite: 3686 von 3686.
   - Moderne Replay-Kette: 0 geänderte Fälle.
   - Historisches Replay: genau eine Abweichung, beabsichtigt und begründet (b18-warrior#222, §4).
   - Archiv: Von 14 archivierten Antworten, auf die die Änderung überhaupt wirken kann, ändern sich genau die 3 Zielantworten.
   - Swipe und Reload sind stabil; es entstehen keine Ortsduplikate und keine zusätzlichen Halte.
4. **Überflüssig wird keine bestehende Ortsauflösungsregel.**
   - Die Änderung schließt eine Lücke zwischen vorhandenen Regeln und beseitigt eine Inkonsistenz (`person.new.at` in `sceneSteps`).
   - Komplexität entfällt nicht. Es kommt aber auch kaum neue hinzu.
5. **Empfehlung:** G2/G3 als kleinen Patch .270 umsetzen, nach Nutzerfreigabe, mit Rot/Grün-Tests aus diesem Bericht. Der Nutzen ist selten, wiegt im Einzelfall aber schwer. Ein Beispiel: vier Wegelagerer samt Zollforderung, Bedrohung und Hindernis gingen in einer Antwort vollständig verloren.

## 1. AP1 – Messbericht präzisiert

Die Korrekturen stehen im [Phase-1-Bericht §9](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md#9-präzisierung-ap1-29112026). Die Kurzfassung, §5 und §6 sind angepasst.

| Größe | Band .261–.268 |
|---|---|
| technische Ankunftsverluste trotz richtiger Bewegungsautorisierung | 0 (zuletzt .235; 14 insgesamt) |
| räumliche Divergenzen zwischen Narration und Zustand | 6 Narrationen: 5 Planner (e-rank T14, Hargun T47, BRepeat04 T28, User17 T11, User18 T36), 1 Narrator (User19 T11) |
| verfehlte Absicht ohne Divergenz | 3 (.264 T10 falsch positiv, ortsidentitaet T12, fundament T11) |
| GO-Schritte am Ziel | 63 von 77. Die frühere Angabe „11 nicht erreicht“ war falsch: richtig sind 14, davon 10 Zwischenhalte und 4 ohne Wechsel |

**Phase-1-Zielmenge richtiggestellt:**
- Von den „8 vorab bestimmbaren“ Szenenablehnungen sind nach Nachlesen 6 durch die Engine bestimmbar.
- Der Fall „Wegstück einer Fortsetzung“ ist in Wahrheit eine Person am Ziel, die vor dem `arrive` gemeldet wurde.

**Grenzen der Auswertung:** Vorfilter, Deduplikation pro Planner-Entscheidung, Bandmittel und Datenbasis bis .268 sind in §9 dokumentiert.

## 2. Die sechs Zielpersonen und ihre Ursache

Die Fälle wurden aus den archivierten Originalen nachgespielt: gespeicherte Präfixe, gespeicherte Rohextraktion, kein Provider. Die Nachspielung mit .269 trifft die archivierten Ereignisse genau.

| Fall | Quelle | Was die Extraktion meldete | .269 |
|---|---|---|---|
| Z1 | narrator-ab-265 AStory #22, „I head west for the Old Crown Catacombs“, PULSE offen | kein `arrive`; Pilgerin mit `at: {new: "Roadside rise by the millstream path", site, realm}` | Halt ins Reich gebucht, Pilgerin verworfen |
| Z2 | narrator-ab-265 BCase07 #24, „I head along the ford road towards Alderwatch“, PULSE offen | kein `arrive`; Szene und vier Wegelagerer am bekannten Ort `loc.roadside_west_of_alderwatch` | Halt ins Reich, 12 Deltas verworfen (Personen, Wahrnehmung, Position, Zoll, Thread, Hindernis) |
| Z3 | User18-B .268 #42, Fortsetzung zur Gildenhalle | Schreiber `seq 4` mit `at` Gildenhalle, `arrive` dort erst `seq 5` | Schreiber verworfen |
| Z4 (nicht Ziel) | narrator-ab-265 BRepeat04 #28, „I walk to the entrance … and listen“, lokale Annäherung in `l1_s1` | `arrive` zur Kapelle ohne GO, zwei Wächter dort | `arrive:no_go`, Wächter verworfen. **Richtig so.** |

Die Ursache bei Z1/Z2: Die Reisehaltregel aus .181 kennt nur den Halt „auf der Straße des Reichs“. Meldet die Extraktion den Halteort nicht als `arrive`, sondern nur über die Szene oder `person.new.at`, findet die Szenenprüfung den genannten Ort nicht wieder.

In den 6 Geschwisternarrationen desselben Zuges mit `arrive {new}` gelang die Zuordnung. Die Lücke liegt also in der Engine, nicht im Kanon.

Bei Z3: `sceneSteps` setzt Beobachtungen, die unmittelbar vor ihrer eigenen Ankunft gemeldet werden, schon heute hinter die Ankunft. Es las dabei aber nur `d.scene`. Die World liest bei `person.new` dagegen `d.at` (`sceneOf`).

## 3. AP2 – Entwurf (als Prototyp geprüft)

**G2, Halteidentität des Reisehalts.**
- Die bestehende Reservierung aus .181 bleibt der Auslöser: offenes Reise-PULSE-Fenster, autorisierter Schritt nach draußen, kein `arrive` in der Antwort.
- Diese Reservierung ist bereits swipe-fest: Sie folgt deterministisch aus `outcome.auth` und `pulse.rolled` am Spielerzug. Ein eigenes gespeichertes Reservierungsobjekt ist nicht nötig.
- Neu ist nur, welcher Ort der Halt wird. Den Ort nennt der erste lokale Schritt fern vom Ausgangsort: eine dort anwesende Person oder Kreatur, oder die eigene Szene der Antwort. Erlaubt sind:
  - ein **bekannter Ort draußen**, sofern der Bewegungsnachweis aus .190 (`allowedArrival`) den Schritt dort vor seinem Ziel enden lässt;
  - ein **neuer Ort** (`site` oder `wilderness`) in diesem Reich, angelegt erst in diesem Moment über die normale Ortsanlage.
- Ausgeschlossen bleiben:
  - Ziel und Ausgangsort;
  - Orte in einer Siedlung;
  - Dungeons und ihre Räume;
  - unbekannte IDs;
  - fremde Elternorte.

  In diesen Fällen gilt unverändert der Halt aus .181 auf der Straße des Reichs.
- Endet die Antwort ohne einen solchen Schritt, gibt es keinen zusätzlichen Halt. Ein offenes PULSE-Fenster kann also wie bisher ohne eigenen Halteort enden.
- Später gemeldete Schritte derselben Antwort mit derselben Ortsreferenz gelten als am Halt.
- Der Halt bleibt Durchgang (`transit`): keine Ankunft am Ziel, keine Reisezeit, kein Ziel, keine Abgabe.

**G3, Szenenzuordnung vor dem `arrive`.** `sceneSteps` liest bei `person.new` dessen `at`, wie die World es tut. Die bestehende Regel ordnet nur dann um, wenn alle diese Bedingungen erfüllt sind:
- ein einziger Besuch;
- keine Zeitänderung dazwischen;
- keine Transaktion;
- `present !== false`.

**Erhalten bleiben ausdrücklich** (geprüft, §4):
- entfernte Sichtungen (`present:false`) und Gerüchte ohne eigene Szene;
- autonomes Kommen und Gehen von NPCs (unverändert);
- mehrteilige Bewegungen und mehrere Aufenthaltsorte in einer Antwort: Reihenfolge und `atStart` wie in .181;
- Party: Begleiter folgen wie beim Halt aus .181;
- Dungeon-Slots und Schwellen: Dungeonorte sind nie Halt;
- Spielerhoheit und Zugangshindernisse: kein Ortswechsel ohne autorisierten GO. Der Halt liegt nur auf einem Schritt, den der Spieler selbst gewählt hat.

Keine pauschale Anwesenheit aufgrund einer Erwähnung: Anwesend wird nur, wer nach den bestehenden Regeln anwesend ist.

## 4. AP3 – Offline-Machbarkeit

| Kriterium | Ergebnis |
|---|---|
| Zielfälle übernommen | Z1 1/1, Z2 4/4, Z3 1/1. Der Schreiber wird als der bekannte `npc.npcguild_counter_woman` erkannt, nicht neu angelegt. Z4 bleibt verworfen (richtig). |
| keine Person am falschen Ort | erfüllt. Halt-Personen stehen am Halteort; beim Weiterziehen bleiben sie dort wie im Kontrollfall mit `arrive {new}`. |
| keine neuen Ortsduplikate | erfüllt: 0 Duplikate je Parent und Name. Z2 nutzt den bekannten Ort, Z1 legt genau einen neuen an. |
| keine ungewählte Spielerbewegung | erfüllt. Kontrollen K3/K4 (Hargun, kein GO) sind unverändert, ebenso alle Negativproben. |
| keine erzwungenen zusätzlichen Halte | erfüllt. 3 archivierte PULSE-Reisen ohne `arrive` und ohne genannten Halteort bleiben identisch. |
| keine zusätzlichen Pflicht-Modellaufrufe | erfüllt; reine World-Logik |
| Save/Reload/Swipe/Regenerate | 22 von 22 Fällen in beiden Engines identisch, nach der Normalisierung des Replay-Werkzeugs, in zwei Läufen |
| mechanische Regressionen | keine unbegründeten (siehe unten) |

**Regressionsprüfung:**

| Prüfung | .269 | Prototyp |
|---|---|---|
| Node-Testsuite | 3686/3686 | 3686/3686 |
| moderne Replay-Kette (298 Fälle) | 0 geändert | 0 geändert |
| historisches Replay (2235 Fälle) | 0 offen | 1 offen: b18-warrior#222 |
| Archivantworten, auf die G2/G3 wirken kann (`find_candidates.py`) | – | 14, davon genau die 3 Zielantworten geändert |

**b18-warrior#222** ist dasselbe G3-Muster. Der Gildenschreiber wird vor der Ankunft in der Gildenhalle gemeldet, die schon .269 bucht. Er ist jetzt der bekannte `npc.npcguild_clerk` statt verworfen. Die Abweichung ist beabsichtigt und wäre bei einer Umsetzung mit Begründung in die akzeptierte Liste aufzunehmen.

**Negativproben** sind abgewandelte Rohantworten von Z2 (`cases_negative.json`):
- Gerücht ohne eigene Szene;
- Personen in der Gildenhalle der Stadt;
- Personen am Dungeontor;
- Personen in einem Dungeonraum;
- unbekannte ID;
- neuer Ort mit städtischem Elternort;
- Personen am Ausgangsort.

Alle sieben verhalten sich exakt wie .269. Bei „nur entfernt gesichtet“ wird der Halt an der eigenen Szene der Antwort angelegt; die Personen bleiben abwesend.

**Wird etwas überflüssig?** Keine bestehende Regel. Die folgenden bleiben unverzichtbar:
- der Reichshalt aus .181 als Rückfall;
- die Szenenprüfung `scene_context` für echte Fremdorte;
- der Weg über `arrive {new}`;
- die Korrekturzeilen aus K6a und STAY.

Seltener werden nur die Korrekturen „Alaric remains at Valedorn Crown. The other scene was not reached …“, die in Z1/Z2 an das nächste Modell gingen.

## 5. Entscheidungsvorlage

| Frage | Antwort |
|---|---|
| Lässt sich G2/G3 ohne umfangreiche Sonderregeln umsetzen? | Ja: +38/−8 Zeilen, ausschließlich vorhandene Bausteine, keine Regex |
| Wirkung | Im Band .261–.268 werden 6 der 14 Szenenablehnungen behoben, 3 weitere schon durch .269. Es verbleiben 5: 2× fehlender GO, 2× Narration verlässt den Dungeon, 1 Kreatur nach unbestätigter Ankunft. Diese sind Planner- bzw. Kanonfälle. |
| Häufigkeit | selten: im ganzen Archiv 14 Antworten mit möglicher Wirkung, 3 geändert, plus 1 im historischen Korpus. Im Einzelfall geht aber eine ganze Begegnung verloren. |
| Risiken | Ein bekannter Ort draußen wird Halt, wenn die Extraktion ihn als Szene nennt und der Bewegungsnachweis ihn erlaubt (Z2). Ob die Extraktion den richtigen bekannten Ort wählt, prüft die Engine nicht weiter als heute bei `arrive`. |
| Offene Grenze | Unbekannte IDs als Halt bleiben beim Reichshalt. Dafür gibt es im Archiv keinen Fall; eine Namensableitung aus IDs wäre eine Heuristik. |
| Empfehlung | **Umsetzen als .270** nach Nutzerfreigabe. Grundlage ist der Prototyp-Diff [`prototype_gegen_95787651.diff`](g23_szenenautoritaet/prototype_gegen_95787651.diff). |

**Pflichtumfang einer Umsetzung (keine Modellaufrufe):**
- Rot/Grün-Tests für Z1–Z3 auf den archivierten Präfixen und für Z4 (bleibt verworfen).
- Tests für die Kontrollen K1–K4 und die Negativproben N1–N8.
- Swipe- und Reload-Test.
- Begründeter Eintrag für b18-warrior#222 in einer neuen akzeptierten Liste.
- Volle Suite und beide Replays.

**Abbruchkriterien:** Die Umsetzung wird abgebrochen und .269 beibehalten, wenn eine der folgenden Bedingungen eintritt:
- Die Umsetzung braucht mehr als den hier geprüften Umfang, etwa Namensableitung, neue Regex oder eine weitere Prüfschicht.
- Eine Negativprobe ändert sich.
- Im historischen oder modernen Replay tritt eine weitere Abweichung auf.

**Danach endet die Architekturuntersuchung.**
- Offen bleiben G1 (Planner, zurückgestellt) und die Wirkung im echten Spiel. Die Wirkung zeigt sich nur in natürlichen Läufen; die gehören zur normalen Usertest-Beobachtung, nicht zu einer weiteren Forschungsrunde.
- Die Kanonfrage C ist nach der Fachentscheidung erledigt.

## 6. Reproduktion

Skripte und Fälle liegen unter [`g23_szenenautoritaet/`](g23_szenenautoritaet/README.md). Sie lesen nur archivierte Originale, laufen gegen eine beliebige Engine-Kopie und machen keine Modellaufrufe.
