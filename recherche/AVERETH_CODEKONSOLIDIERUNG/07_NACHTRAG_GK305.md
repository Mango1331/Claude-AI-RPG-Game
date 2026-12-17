# Codekonsolidierung Phase 1 · Nachtrag zum GPT-Gegenreview (GK305-01)

**17.12.2026 · Claude · A0 `experiment/211-openrouter-helper-single-runner` · [`004374b8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/004374b8) auf `17460c01`** · Anlass: [GPT-Gegenreview Phase 1](06_GPT_GEGENREVIEW_PHASE_1.md) · Bericht: [Umsetzung Phase 1](05_UMSETZUNG_PHASE_1.md)

Version bleibt `4.3.0-c.6.6.305`. Es gab weder Vollsuite noch ST-Matrix noch Anbieteraufruf.

## 1 · GK305-01: Abgewiesene Kampagnen bleiben unberührt

**Befund:** Ein vor .305 begonnener Chat wurde zwar beim Spielen abgewiesen. Die Revisions- und Restore-Hooks prüften aber nur `runtime === 'v4'`. Bei Chatwechsel, Swipe, Löschen und Init setzten sie deshalb weiter Revisionsmarken (`avereth_fork`/`parent`/`inactive`). Außerdem schrieben sie Panel und HUD zurück und konnten über `saveAtOrigin` speichern.

**Korrektur:** `campaignSupport` ist jetzt der gemeinsame Guard vor allen mutierenden Hooks. Eine Kompatibilitätsschicht kommt nicht hinzu.

| Stelle | Änderung |
|---|---|
| `src/v4/runtime.js` `refreshRevisionDisplay` | Kehrt bei abgewiesener Kampagne mit `[]` zurück: keine Reconcile-Marken, kein Neuschreiben der Anzeige. `onSwipedV4` läuft darüber. |
| `src/v4/runtime.js` `restoreStoredReply` | Kehrt bei abgewiesener Kampagne mit `false` zurück: kein Panel, kein HUD. |
| `index.js` | Neu ist `playable(chat)`: Runtime `v4` und keine Abweisung. Der Guard gilt für CHAT_CHANGED, MESSAGE_SWIPED/DELETED (einschließlich `saveAtOrigin`), das Init-Ende und `restoreRow`. |

Natives ST-Verhalten bleibt unverändert. .305-Chats und eine noch nicht gestartete Begrüßung verhalten sich wie bisher, weil `campaignSupport` für sie `null` liefert.

## 2 · Tests (gezielt)

- **Neuer Schutzfall** in `tests/v4/history_storage.test.js`: Ein .305-Chat und seine Kopie mit Startbuild .304 durchlaufen beide `restoreStoredReply`, `refreshRevisionDisplay` und einen Swipe mit `onSwipedV4`.
  - .305: Die Antwort wird wiederhergestellt, die Folgezeile wird inaktive Revision.
  - .304: Der Chat bleibt byte-gleich.
  - Gegenprobe: Ohne den Guard in `runtime.js` schlägt der Fall fehl.
- **Ursache für die Anpassung in `stage_trade_routine.test.js`:** Der Fall „re-generation and prior reply swipe“ nutzt das Shop-Fixture `shopChat`. Es beruht auf einem Szenario-Chat mit Startbuild .218, entspricht sonst aber dem .305-Protokoll (v4/c/2/false). Durch den Guard wurde es korrekt als abgewiesen behandelt.
- **Anpassung:** Der Testfall stempelt den Startbuild auf `ENGINE_VERSION`. `history_storage` macht das mit seinem Fixture bereits genauso. Das gemeinsame Fixture selbst bleibt unverändert, weil zehn weitere Testdateien es nutzen und `compactCampaign` vom Build abhängt.
- **Geprüft wurden nur die Dateien, die die Hooks direkt oder über Revisionsmarken berühren**, in einem gebündelten `test:quick`-Lauf.

| Lauf | Ergebnis |
|---|---|
| `npm run test:quick --` mit `tests/v4/runtime.test.js`, `history_storage`, `r281_integrity`, `campaign_current`, `stage_trade_routine`, `tests/ui/projection`, `stage_books`, `stage_portraits`, `stage_portraits_cast`, `tests/unit/test_profiles` | **10 Dateien, 65/65, 3,2 s** |
| Modul-Ladeprobe `src` (ohne `ui/stage`) | 276 geladen, 0 Fehler |
| `node --check` `index.js`, `runtime.js` | OK |

Wie in Bericht 05 beschrieben, gibt es am finalen Baum weiterhin **keinen vollständig grünen Release-Lauf**.

## 3 · `tools/p0` historisch gekennzeichnet

`tools/p0/README.md` ist neu und kennzeichnet die P0-Spike-Werkzeuge als historisch. Sie gehören nicht zur Testarchitektur 2.0 und werden nicht gepflegt. `s1_interpreter.mjs` trägt zusätzlich einen Kopfvermerk, dass es seit .305 nicht mehr lauffähig ist. Es wurde nicht repariert.

## 4 · ST

Den Erweiterungsordner `avereth-engine/` erneut vollständig ersetzen; geändert sind nur `index.js` und `src/v4/runtime.js`. Karte, Presets, Lorebook und `deltas.json` bleiben unverändert, ein Neuimport ist nicht nötig.
