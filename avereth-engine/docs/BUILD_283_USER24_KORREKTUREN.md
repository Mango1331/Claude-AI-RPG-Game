# Build .283 – User24-Korrekturen: lokale Händlersuche und Handels-HUD

Auftrag: Fachplan „Reise und Handels-HUD“ mit der Klarstellung ENT-400 (main: `testrun_10b/user-20261202-204327-283/FACHPLAN_REISE_UND_HANDELS_HUD.md`). Basis `606540fb` (Remote-HEAD vor Beginn und vor dem Commit geprüft). `ENGINE_VERSION` bleibt `4.3.0-c.6.6.283` wie beim User23-Paket. Keine Providerrequests, kein Hostpfad.

## Modellverträge

| Vertrag | Stand |
|---|---|
| Planner | **`plan-c0.4` → `plan-c0.5`** (`planner.js PLANNER_VERSION`): Die Zeile LOCAL REACH nennt in einem Ort einer Siedlung zusätzlich den Weg hinaus in die Siedlung selbst („out of <hier> into <Stadt> itself is go.to = the id of <Stadt>, or a focus that names <Stadt>“). Sonst unverändert. |
| Erzähler | Karte unverändert, `Contract revision: 4.3.0-c.6.6.282`. **Geändert sind Aufgabenzeilen des Engine-Kontexts:** LOCAL APPROACH bzw. GOES und FINDS im gemeinsamen Fall Ausgang + Händlersuche sowie Korrekturtexte (eigener Weg statt „did not voluntarily travel“, Herabstufung nach außen, nicht bestätigter Ausgang, anderer Laden). |
| Extraktor | `extract-5.31` unverändert. |
| Befehle | `commands.json` `cmd-1.10` unverändert. |

## §1 Reise · Ausgang aus dem Gebäude mit offener Händlersuche

**Ursache (Gegenreview bestätigt):** Der Planner legte den Ausgang aus dem Bad als lokale Annäherung mit Fokus „into Glassmere“ an. Deren Endpunkt durfte nur ein Ort *in* Glassmere sein, nicht Glassmere selbst und kein Laden, den Alaric nicht gewählt hatte. M62 endete deshalb im Bad mit „did not voluntarily travel“. Ein GO nach `loc.glassmere` hätte die Suche bis zur Ankunft zurückgestellt („arrival pending“) und einen nicht gewählten Laden als Zwischenhalt gebucht.

**Änderung**
- `settlement.js findTrades` liefert zusätzlich Stadt, gefundene Gewerbe und die jetzt offenen (`tradeOpenNow`: tagsüber alle, abends und nachts Gasthäuser, wie die FINDS-Zeile sagt).
- `commands.js tradeWalk`: Ausgang und gewöhnliche Händlersuche derselben Nachricht werden **eine** Aufgabe (`auth.tradeWalk`). Das gilt in beiden Plannerformen: Annäherung von hier, deren Fokus die Siedlung und keinen anderen Ort von ihr nennt, oder GO zur eigenen Siedlung (`localReach`). Die Suche läuft im selben Zug (Ausnahme von `afterTravel` nur für diesen Fall). Suchzeit und PULSE-Wurf einmal, keine zusätzliche Modellanfrage.
- `travel_continuation.js`: Eine erzählte Ankunft in der Siedlung oder an einem ihrer Orte beendet diesen Weg. Den Endort entscheidet die Welt.
- `world.js tradeWalkEnd`: Endet der Weg in der Siedlung oder auf offenem Grund (Straße, Platz), wird das gebucht. Ein Laden wird gebucht, wenn er zu den gesuchten Gewerben gehört, jetzt offen ist und die Antwort Alaric drinnen zeigt. Drinnen heißt: Die Ankunftsklausel nennt Ort und Alaric, oder die Szene ist der Ort und eine dort berichtete Person reagiert zitiert nach der Ankunft. Sonst wird bei erzählter Ankunft auf die Siedlung herabgestuft, mit Korrektur. Innenraum, Personen und Fakten fallen dann mit der Szene.
- `world.js` Standpunkt: Beim gemeinsamen Weg nur draußen. Ohne bestätigte Ankunft bleibt kein Straßenstandpunkt im Bad, mit Korrektur zum gebuchten Ort.
- `world.js` Korrektur: Ein genehmigter eigener Weg heißt nie „did not voluntarily travel“.
- `world.js otherShop`: Auf dem Weg zu einem gewählten Ort derselben Siedlung ist ein anderer Laden kein Zwischenhalt. Es gilt die engere Wahl. Gassen und Plätze bleiben Zwischenhalte (.181 P2-2).
- `planner.js` LOCAL REACH (plan-c0.5) und `turn.js` (Auth serialisierbar).
- Überland, Dungeon, gesperrte Wege und Kampf bleiben unverändert.

## §2 Handel · der Tab beschreibt eine ausführbare Handlung

**Ursache:** Hatte ein Angebot keine wählbare Zeile (Bad `offer.t58.3`, nur Dienste) oder war noch keine Menge eingetragen, meldete `tradeDraft` stets „Zuerst Ware und Menge auswählen.“. Beim Bad war das nicht erfüllbar.

**Änderung**
- `trade_input.js offerRows`: Eine gemeinsame Regel für die Zeilen des Panels und für den Hinweis. Ein Paketgebot mit ungepreister Zeile ist ein Los ohne Felder. Sonst gelten die wählbaren Zeilen mit ihrer Höchstmenge.
- `tradeDraft` ohne Position nennt in dieser Reihenfolge:
  1. den eigenen Grund des Angebots;
  2. „Keine direkt wählbare Position: Dienste und Gebühren werden im Gespräch vereinbart. Schreib als normale Chatnachricht, was du davon nehmen willst.“;
  3. „Die angebotene Ware ist derzeit in keiner Menge verfügbar.“;
  4. die Mengeneingabe.
- Mit gültiger Menge bleibt es bei „Kaufen · N cp“. Kein zusätzlicher Dialog, kein Direktkauf eines Dienstes, kein Autoschließen. „Verhandeln“ ist unverändert.
- `ui_trade.js drawRows` liest `offerRows`. Dienste stehen als Textzeile mit Preis.

## Tests und Abnahme

- **`tests/v4/r283_user24.test.js`** (8 Tests) mit `tests/v4/fixtures/user24_originals.json.gz`. Die Fixture enthält den Originalchat M0–M62 ohne Kontodaten und die archivierten Extractorantworten zu M52–M62.
  - R1 über die Runtime: archivierte Plannerantwort, unveränderte Prosa, archivierte Extraktion, Refold des gespeicherten Chats, Außenvariante.
  - R2 und R3: GO-Form; Gegenproben für Bleiben, festen Laden (GO und Fokus), Schmied, Abend, Suche allein und Ausgang allein.
  - H1: M58, M52, M59 über Planner mit Reparatur und M60-Extraktion.
  - H2: gemischtes Angebot und Paketgebot aus User08.
  - **Auf `606540fb` rot:** 7 von 8. **Schutzfall auf beiden grün:** H1 M59 (genau einmal −8 cp).
- **`r282_or282` B03/C05:** Die erwartete LOCAL-REACH-Zeile in der Gildenhalle trägt den neuen Zusatz, als überholter Wortlaut gekennzeichnet. Plannerversion in vier Tests auf `plan-c0.5` gesetzt.
- **`npm run test:quick -- r283_user24 r282_or282 trade_hud_207 r281_trade …`** (12 Dateien): 113/113.
- **`npm run test:core`:** 356 Dateien, 3668/3668.
- **`npm run test:replay`:**
  - Replay-Tests 65/65.
  - Batch: 2.235 Fälle; die 31 bekannten Abweichungen sind unverändert mit exaktem Fingerabdruck abgenommen, keine neue.
  - Modern: 298 Fälle, 5 neu offen, einzeln am Vorzustand gegen `606540fb` geprüft und in `modern_accepted.json` eingetragen. Danach 0 offen.
    - `lantern-244#80`, `linden-246#78`, `rook-250#16`: nur Korrekturtext (eigener Weg), Welt gleich.
    - `hearth-243#57`, `hearth-243#81`: bereits abgenommene Fälle; nur der Plannerprompt (LOCAL REACH) hat sich geändert.
    - Alle 98 geänderten `plan`/`plan_repair`-Prompts unterscheiden sich nur in LOCAL REACH; die Regelbegründung ist ergänzt.
  - Referenz nicht neu geschrieben (`--rebase` nach dem unabhängigen Review).
- **Gerendertes Panel** (Chromium, lokaler Testhost, Originalchat): Die Probe liegt im Runordner auf `main`.
- Kein Hostbezug, daher kein ST-Lauf.
