# User25 · unabhängiger GPT-Runreview · .284

03.12.2026 · [Quellen und Stand](README.md) · [Spielerfeedback](USER_FEEDBACK_REVIEW.md) · [Manifest](manifest.json)

## 1. Ergebnis und Prüfgrenze

**Wiederholte Blockade bei der freien Ortsbildung außerhalb einer Stadt, mit erklärbarer Folgeablehnung von Anwesenheit und Szene.** Der Spieler brach bewusst ab und fordert vor einem weiteren Patch eine gemeinsame Betrachtung der Reise- und Ortsarchitektur. Der Befund ist schwerwiegender für das freie Spiel als die einzelnen zugelassenen kosmetischen Fälle nach User24.

**Eigene Evidenz:** Die vollständigen drei Chat-/Event-/Feedbackdateien und den ST-Log des Uploads programmgesteuert eingelesen, aktive und archivierte Swipes getrennt geprüft; relevante Bewegungs- und Weltübernahmepfade **statisch** am gepinnten Produktcommit `0fe1ba53` untersucht. Die GitHub-Blobs von Chat, Events und Feedback sind mit den Originaldateien bytegleich (Git-Blob-SHA geprüft). Das ST-Log ist vollständig inhaltlich erhalten, als UTF-8/LF übertragen und mit einer offengelegten Pfadredaktion verändert. **Nicht ausgeführt:** kein neuer Engine-/Node-/ST-Lauf, kein neuer Modellaufruf, kein dynamisches Rot/Grün am Checkout und kein Rücklesen eines realen persönlichen ST-Saves. Der lokal installierte Git-SHA bleibt unbekannt; nur die Build-/Vertragsrevision ist belegt.

23 Nachrichten M0–M22 nach Abzug der Chatmetadatenzeile, 11 Spielereingaben, 21 Eventexportrecords und **166 aktive Events**. Genau zwei Erzählerantworten enthalten mehrere Swipes (M18 und M22). Jeweils nur die gewählte Variante zählt in der aktiven Ereignisfolge; frühere Varianten sind Vergleichsbelege, keine zusätzliche Welt oder zusätzliche Spielerzüge.

## 2. Funktionierender Spielverlauf und Spielerlebnis

- M0–M6: Charakteranlage Warrior, Gildenhalle erreicht. Registrierung bucht einmal 20 cp; Geld 50 → 30 cp, Plakette erhalten.
- M11/M12: Das neue Novice-Brett enthält fünf Einträge, darunter drei Jagden, eine Etagenräumung und den Bergungsauftrag „The Warden's Missing Census Ledger“. Eine passende Einstiegsjagd ist enthalten. Kein belegter zweiter Brettgeneratoraufruf.
- M13/M14: „Cull the Wolves on the Millbrook Road“ angenommen; Vertragsschein erstellt.
- M15/M16: Reise in das Jagdgebiet abgeschlossen, bekannte Orts-ID wiederverwendet; Spuren erscheinen als anschlussfähiger Hinweis.
- M17–M20: Erfolgreiche Suche und Begegnung; der aktive M18-Swipe zeigt einen Wolf der Levelstufe 1, der offen angreift. Der nächste HUD-Kampfbefehl `Quick Slash` tötet ihn mechanisch: 23 Schaden, 60 XP, 18 PP, F-Wolfspelz und drei F-Wolfszähne. Keine erfundene Zusatzaktion für den PC.
- Ausdrücklich positive Rückmeldung: Questvielfalt und atmosphärische UI-/Medienerweiterung. Diese Aspekte sollten bei einer Architekturänderung geschützt werden.

## 3. M17/M18 · Erster Szenenfehler, per Swipe fortsetzbar

Der Spieler folgt einer Wolfsspur mit `activity.search`. Die Engine würfelt einen **erfolgreichen PER-Check**. Die erste Narratorvariante führt zu einem Wolfsbau unter einem Granitvorsprung mit drei sichtbar reagierenden Wölfen; X meldet einen neuen Ort mit dem Jagdgebiet als Parent.

Die Engine bucht tatsächlich `place.created` und `scene.moved` auf `loc.wolf_den_under_the_granite_outcrop`. X lässt jedoch sein übergeordnetes `scene`-Feld auf der **alten Jagdgebiets-ID**. Fünf Angaben zu Wölfen, Wahrnehmung und Feindseligkeit werden danach unter `scene_context` abgewiesen, zusätzlich ein Threaddelta unter `schema`. Die Welt ist also nicht leer *weil keine Wölfe erzählt wurden*, sondern weil die erzählten Tiere nicht auf den neu gebuchten Ort bezogen übernommen werden.

Die aktive zweite Variante beschreibt stattdessen einen Wolf im Jagdgebiet; 16 Events, keine Ablehnungen, realer Kampfeinstieg. Der Swipe hilft bei diesem konkreten Erzähl-/Extraktionszusammenspiel. Er widerlegt den Fehler der ersten Variante nicht.

**Technische Klasse:** gemeldeter Ankunftsort, globales `answer.scene` und die Bindung der anschließend erzählten Akteure fallen auseinander. Ob ein allgemein fehlender Szenenabgleich oder nur ein unvollständiges Extractor-Delta schuld ist, bedarf einer gezielten Ausführung. Nicht als generellen Fehler jedes Suchzuges behaupten.

## 4. M21/M22 · Gewählter Eintritt in den Bau wird nicht gebucht

Nach dem ersten Kampf beschreibt der Narrator neue Wolfsspuren zu einem Bau etwa dreißig Schritte entfernt. Der nächste **eigene** Spielertext lautet exakt:

`*i walk into the den*`

Der Planner gibt `go` zurück, aber mit `to: {scene:"the den mouth upslope"}` und `within: <aktuelle Jagdgebiets-ID>`. Der GO-Handler entfernt ein redundantes `within` auf einem Vorfahren des aktuellen Ortes und autorisiert den Schritt als **`auth.approach`**. Es entsteht **kein** `auth.go`, keine `auth.gos`-Etappe und kein `auth.roam`. Die Nachricht an den Narrator ist explizit enger: `LOCAL APPROACH`, Alaric **bleibt im Jagdgebiet**, nur sein Standpunkt darf sich ändern, „no other place is reached in this reply“.

Diese Einengung kollidiert mit dem Spielerwortlaut und mit der Extractor-Anleitung zur lokalen Jagderkundung: Ein neu erreichter Bau im Habitat soll einen neuen Ort mit Parent = Habitat erhalten und per `arrive` gebucht werden. Die spätere Extractorantwort meldet genau einen solchen neuen `site`: `wolf den mouth in the hillside`, dessen Parent das Jagdgebiet ist.

**Erste M22-Alternative:** `no_go` für die Ankunft, dazu `thread_change`; dennoch wird durch die unabhängig berichtete Passage ein neuer Ort als Information geschaffen. Der aktive Standort bleibt das Jagdgebiet.

**Aktive zweite M22-Alternative:** `no_go` für `arrive` und `time_authority` für 3 Minuten, vier `scene_context`-Ablehnungen (zwei Gefahrenmerkmale, Durchgang, Hinweis) sowie `standpoint_evidence`: **7 abgelehnte Deltas**. Die sichtbare Geschichte enthält eine herabstürzende Steinplatte, doch die dafür gebundenen Hindernis-/Gefahrenfolgen sind nicht im Spielzustand vorhanden. Die Korrektur erklärt ausdrücklich, dass der neue Bau nicht erreicht wurde. Der Spieler kann nicht verlässlich am erzählten Ort weiterspielen.

**Bestätigte unmittelbare Ursache:** Die Bewegungsfreigabe erlaubt für `go.to.scene` außerhalb einer Siedlung keine neue Ortsankunft, der Extractor produziert aber eine. Die `no_go`-Ablehnung entsteht schon in der Firewall, bevor die übrige Ortsprüfung einen legitimen `go.within`-Schritt gegen das Habitat prüfen könnte. Die nachfolgenden Abweisungen sind größtenteils Kaskaden, **nicht sieben unabhängige neue Fehler**.

## 5. Statische Codeprüfung: zusammenhängende Ursache, offene Architekturfrage

| Verantwortung | Tatsächlicher Pfad auf `0fe1ba53` | Risiko |
|---|---|---|
| Planner | [`src/v4/planner.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/planner.js#L84-L90): `go.to.scene` für lokale Ansätze, gesonderter GO für eine neue Stätte; `within` auch bei Jagderkundung | Derselbe natürliche Eintritt kann als Standortfokus statt als Ortswechsel interpretiert werden |
| Befehl/Autorität | [`src/v4/commands.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/commands.js#L934-L969): `within` bei Vorfahren entfernt, `auth.approach` statt `auth.gos` | Das Habitat wird ungewollt zur harten Ortsgrenze, obwohl der Spieler Eintritt wählte |
| Reichweite | [`src/v4/movement.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/movement.js#L34-L40): `localRestricted` bei Population/echtem Dungeon; `localReach` nur für Siedlungsorte | Gewöhnliche bewegliche Jagdgebiete bekommen keine gleichwertige Ortsfortsetzung |
| Fortsetzung | [`src/v4/travel_continuation.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/travel_continuation.js#L80-L147): verbindet eine spezifische `arrive`-Meldung nur unter engen Bedingungen mit einem gewöhnlichen lokalen Ansatz | Eine semantisch zulässige neue Örtlichkeit wird nicht zuverlässig als gewählter Ortswechsel erkannt |
| Firewall/Welt | [`src/v4/firewall.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/firewall.js#L432-L444), [`world.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/world.js#L1718-L1740) | Ohne zugeordneten GO verwirft sie erst die Ankunft, dann ortsabhängige Folgedeltas |

Dies ist **nicht** einfach derselbe konkrete Bug wie User24s Händlerfall: Dort gab es einen autorisierten Ausgang mit offener Gewerbesuche und zu enger Endpunktprüfung; hier gibt es bei einer offen entstehenden Stätte **gar keinen für die Ankunft nutzbaren Bewegungsschritt**. Das übergeordnete Designproblem ist ähnlich: Absicht, Narrator-Spielraum, mögliche Ortsidentität und tatsächlich buchbarer Endpunkt werden an mehreren Schichten unterschiedlich gelesen.

**Vor einer Implementation zu entscheiden und umfassend zu prüfen:**

1. Wann genügt ein lokaler Standpunkt (bloßes Aufsuchen einer Spur), wann soll eine neu erzählte Stätte persistent begehbar werden (Bau, Höhle, Hof, Innenraum)? Der Spieler wollte ausdrücklich *hineingehen*.
2. Ob ein einheitlicher typisierter Bewegungsbeleg `GO/APPROACH` mit geografischem Umfang und erlaubtem Endpunkt auskommt, anstatt Stadtansätze, Populationshabitate, neue Orte und spezielle Handelswege gesondert zu interpretieren. Die Welt darf keinen anderen freiwilligen Ort erfinden und muss Dungeon-/Reisegrenzen schützen.
3. Ob die Ortsübernahme für alle Folgen dieselbe bestätigte Szene verwendet (Ankunft, NPCs/Gegner, Passage, Gefahr, Zeit, `answer.scene`, Standpunkt und nächsten Narrator-Katalog), auch nach Swipe/Revision. Die mechanische Autorität und der Event-Fold bleiben erhalten.
4. Architekturvergleich an **Originalzugpaaren** (dieser M17/M18, M21/M22; User24 M61/M62) und Gegenfällen: im Gebiet nur schauen, eine echte Höhle betreten, in einem Raum bleiben, einen Laden suchen, explizit draußen bleiben, Dungeonzugang, unerreichbare Sperre, NPC folgt/nicht folgt, Revision nach Speicherung.

Eine pauschale Öffnung der Firewall wäre kein belastbarer Fix: Sie würde den Eindruck von Freiheit zulasten echter Figurenhoheit und Ortskontinuität erkaufen. Umgekehrt darf die jetzige Angst vor falschen Ankünften nicht jeden frei erzählten begehbaren Ort unspielbar machen.

## 6. Gewichtung und nächster Auftrag

- **P1 / Architektur:** Wiederholte nicht nutzbare freie Ortswahl, mit Kaskade für Weltfakten; bestätigt im persönlichen Run und statisch nachvollziehbar.
- **P2 / Beobachtung:** erste M18-Alternative mit `answer.scene`-Bindung, durch Swipe fortsetzbar; in eine grundlegende Prüfung integrieren, nicht als isolierten Minipatch.
- **Positiver Besitzstand:** neue Questfamilien, HUD/IMM, freie Suche, Kampf und persistente Mechanik bewahren.
- **Kein Beleg:** persönliche „50 %“-Schätzung ist keine gemessene Rate. Kein Testbeweis zur Behebung durch genau einen neuen Algorithmus. Kein Nachweis fehlerhafter Vollsave-Persistenz, keine allgemeine Freigabe des neuen Builds.

**Nächster sinnvoller Schritt:** Gemeinsame fachliche Diskussion und gezielter vollständiger Architektur- und Codepfadreview zu Bewegung, Ortsentstehung und Anwesenheit auf gepinntem `.284`, einschließlich der genannten Originalfälle. Danach Entscheidung über einen zusammenhängenden Fachplan. Keine Produktänderung und kein kostenpflichtiger Providerlauf automatisch aus diesem Archiv.
