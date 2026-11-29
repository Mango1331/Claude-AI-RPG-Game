# Abnahme .270 – begrenzte Szenenautorität G2/G3 (29.11.2026)

| | |
|---|---|
| Build | `4.3.0-c.6.6.270` |
| Branch | `experiment/211-openrouter-helper-single-runner` |
| Produktcommit | [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c), Remote-HEAD geprüft |
| Basis | .269 [95787651](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6) |
| Grundlage | [G2/G3-Entscheidungsvorlage](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md), geprüfter Prototyp |
| Vollständiger Diff | [`abnahme_270/diff_269_270.diff`](abnahme_270/diff_269_270.diff); die Fixture ist binär, ihr Inhalt ist unten beschrieben |

**Umgesetzt hat Claude auf ausdrücklichen Nutzerauftrag.**
- Architektur A und der Design-Kanon bleiben unverändert.
- Unverändert bleiben auch: die Planner-Fassung (G1 zurückgestellt), PULSE-Werte und Prompt-Texte.
- Im Narrator Contract änderte sich nur die Revisionszeile.
- Es gab keine Modellaufrufe.

## 1. Änderung

Die Änderung umfasst zwei Produktdateien: `src/v4/world.js` (+35/−6) und `src/v4/extract.js` (+4/−2). Sie entspricht dem geprüften Prototyp-Diff; nur die Kommentare wurden für den Produktstand umformuliert.

**G2 – Ort des Reisehalts.**
- Der Halt des offenen Reise-PULSE-Fensters aus .181 wird der Ort, den der erste lokale Schritt fern vom Ausgangsort nennt, also eine dort angetroffene Person oder Kreatur oder die eigene Szene der Antwort.
- Erlaubt ist ein bekannter Ort draußen, an dem der Bewegungsnachweis aus .190 (`allowedArrival`) den Schritt vor seinem Ziel enden lässt, oder ein neuer `site`/`wilderness`-Ort in diesem Reich, angelegt erst in diesem Moment.
- In allen anderen Fällen gilt unverändert der Halt auf der Straße des Reichs:
  - kein genannter Ort;
  - Ort in einer Siedlung;
  - Dungeon oder Raum;
  - Ziel oder Ausgangsort;
  - unbekannte ID;
  - fremder Elternort.
- Der Halt bleibt Durchgang: keine Ankunft, keine Reisezeit, keine Abgabe am Ziel.

**G3 – Szenenzuordnung vor dem `arrive`.** `sceneSteps` liest bei `person.new` dessen `at`, wie es die World (`sceneOf`) tut. Die Umordnung geschieht wie bisher nur bei einem einzigen Besuch und nur, wenn die Beobachtung unmittelbar vor ihrer Ankunft gemeldet wird.

Neu sind keine Routenarchitektur, keine Regex, keine Namensableitung aus IDs, keine Prüfschicht und kein Modellaufruf.

## 2. Produktregressionen (`tests/replay/g23_270.test.js`, 16 Tests)

Die Fixture `tests/replay/g23/originals.json.gz` (300 KB) enthält archivierte Originale aus main `testrun_10b`:
- je Fall die Nachrichten 0 bis zum Fallindex;
- gemeinsame Nachrichten nur einmal;
- nur die reinen Anzeigefelder `hud`/`panel` entfernt.

Die Rohextraktion ist die aufgezeichnete Antwort. Die Originale selbst bleiben unverändert.

Die Spalten „auf .269“ und „auf .270“ zeigen das Ergebnis desselben Tests auf dem jeweiligen Build.

| Test | Erwartung | auf .269 | auf .270 |
|---|---|---|---|
| Z1 Pilgerin (narrator-ab-265 AStory #22) | neuer Halteort im Reich, Pilgerin anwesend, Halt kein Ziel | rot | grün |
| Z2 vier Wegelagerer (BCase07 #24) | bekannter Ort am Weg, kein neuer Ort; Personen, Zoll und Thread übernommen | rot (12 Ablehnungen) | grün |
| Z3 Gildenschreiber (User18-B .268 #42) | bekannte Schreiberin anwesend, keine neue Person, Party dabei | rot | grün |
| Z4 Wächter (BRepeat04 #28) | `arrive:no_go` und beide `person.new:scene_context` bleiben | grün | grün |
| K1–K4 Kontrollen | `arrive {new}` am Halt unverändert; ohne GO keine Bewegung | grün | grün |
| N1 nur entfernt gesichtet | Halt an der eigenen Szene der Antwort, niemand anwesend: die dokumentierte zulässige Halteanlage | rot | grün |
| N2–N8 Gerücht, Stadt, Dungeontor, Dungeonraum, unbekannte ID, städtischer Elternort, Ausgangsort | Verhalten wie .269, kein Ort angelegt, nie das Ziel | grün | grün |
| G3-Ordnungsschutz | `present:false`, ortlose Person und zweiter Besuch bleiben vor dem `arrive` | rot | grün |
| Präfix-Wiederverarbeitung | gleiche Ereignisse; Save/Reload faltet zum gleichen Zustand | grün | grün |
| Revisionen wie von ST gespeichert | zweiter Swipe ohne Pilgerin bucht den Reichshalt; Ort und Person von Swipe 0 existieren dort nicht; zurück zu Swipe 0 ohne Neuextraktion; Reload auf beiden Swipes | – | grün |

Die Zeile „Präfix-Wiederverarbeitung“ ist **kein Browser-Swipe**. Es ist eine deterministische Wiederverarbeitung desselben Präfixes. Der Revisionstest arbeitet auf Host-Ebene mit `swipes`/`swipe_id`/`swipe_info`, so wie SillyTavern sie speichert, und mit `onSwipedV4`.

## 3. Abnahmeläufe

| Prüfung | Ergebnis |
|---|---|
| Node-Suite | 3702/3702 (.269: 3686, dazu 16 neue) |
| historisches Replay | 2235 Fälle, 1408 abweichend, alle akzeptiert, 0 offen. Kategorien gegen .269: inherited 1407, semantic 1, unexplained 0 |
| b18-warrior#222 | in `accepted_g23_270.json` (erbt `accepted_pulse269.json`) aufgenommen. Begründung: G3; die vor der Ankunft gemeldete Schreiberin ist jetzt der bekannte `npc.npcguild_clerk` statt verworfen. Ankunft, Zeit, Ziel und Fakten sind unverändert. |
| modernes Replay | 298 Fälle, 0 geändert, 0 Known-Error geändert; dieselben 6 unvollständigen physischen Pfade wie .269 |
| **nativer Browser-Swipe** | `tools/st_live/continuity_revision_smoke.mjs` auf SillyTavern 1.19 (`7e8663cd`) mit Chromium: **313/313 OK** ([Log](abnahme_270/st_revision_smoke_270.log)). Er prüft native Swipes, Bearbeitungen, späte Saves und Wiederherstellung, aber keinen G2-spezifischen Fall. |
| nativer Save/Reload | `isolated.mjs --mode native_world`: 31/31 OK ([Log](abnahme_270/st_native_world_270.log)) |
| User19-Wiederherstellungsweg | `abnahme_269/restore19_269.mjs` auf dem User19-Originalsave: Ausgabe von .270 byte-identisch mit .269. Dazu gehören M16/M18/M20 neu extrahiert, T11, Nebenhandlung, Rückkehr, Bogen, Quests, RNG und Reload. |

Der historische Commit `e276cbd8`, den der Revisions-Smoke liest, musste im flachen Klon nachgeladen werden.

**Nicht geprüft:**
- Die übrigen ST-Smokes (`standard`, `failsoft`, Party u. a.) liefen nicht. .270 ändert keine Host-, UI- oder Prompt-Datei.
- Bei .269 standen dort 5 bekannte, veraltete npc169/172-Erwartungen.

## 4. Grenzen

- Die Wirkung ist selten. Im Archiv betrifft sie 3 Antworten, im historischen Korpus 1.
- Ob die Extraktion für einen bekannten Halteort den richtigen Ort wählt (Z2), prüft die Engine so weit wie bei einem `arrive`, nicht weiter.
- Unbekannte IDs bleiben beim Reichshalt.
- Die Wächterfälle (Z4) und der fehlende GO bleiben Planner-Fälle (G1, zurückgestellt).
- Die Wirkung im echten Spiel zeigt sich erst im nächsten persönlichen Spieltest.

## 5. Fortsetzung

1. Unabhängiger GPT-Diffreview .269 → .270 anhand von [`diff_269_270.diff`](abnahme_270/diff_269_270.diff) und dieses Berichts.
2. Danach der nächste persönliche Spieltest.
   - Für die Fortsetzung von User19 auf demselben Chat gilt die [Wiederherstellungsanleitung der .269-Abnahme §5](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#5-wiederherstellung-und-fortsetzung-von-user19) mit Build .270.
   - .270 braucht keine Zustandsmigration: Gespeicherte Ereignisse falten unverändert, neu ist nur die Anwendung künftiger Antworten.

Die Architekturuntersuchung „Engine bucht zuerst“ ist damit abgeschlossen: [Diskussion](DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md) · [Phase 1](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [G2/G3](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md).
