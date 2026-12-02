# Forschung .283 (Claude): isolierter Forschungsprototyp, KEIN Produktcode.
# Patcht eine KOPIE der installierten Erweiterung in der Sandbox um drei anbieterunabhängige Bausteine:
#   K2  action_persistence.js: ein Klon statt zwei, keine Signatur vor dem Prior-GET (R2), Textvergleich vor kanonischem
#       Vergleich mit kanonischem Rückfall (gleiche Annahmemenge)
#   K1  index.js onMessageReceived: Weltjob startet, während die Pending-Speicherung (#3) läuft; die Anwendung wartet auf
#       deren Bestätigung (Gate) zusätzlich zu afterHostSaves
#   A2c index.js Interceptor: Dirty-Speicherung (#2) läuft parallel zum Narrator-Aufruf; die Narrator-Antwort wird erst an
#       ST übergeben, wenn #2 bestätigt ist (Gate im Fetch-Weg); scheitert #2, wird die Antwort verworfen (Fehler)
# Aufruf: python3 -I paket_patch.py <kopie-der-erweiterung> [K1,K2,A2c]
import sys, pathlib
root = pathlib.Path(sys.argv[1]); parts = set((sys.argv[2] if len(sys.argv) > 2 else 'K1,K2,A2c').split(','))
def sub(path, old, new):
    p = root / path; s = p.read_text()
    assert s.count(old) == 1, (path, old[:80], s.count(old)); p.write_text(s.replace(old, new))
if 'K2' in parts:
    f = 'src/v4/action_persistence.js'
    sub(f, "    async function verify(origin, snapshot, frozenSignature) {",
           "    async function verify(origin, snapshot, frozenSignature, same = null) {")
    sub(f, "        if (!Array.isArray(saved) || recordSignature(saved.slice(1)) !== (frozenSignature ?? recordSignature(snapshot.slice(1)))",
           "        if (!Array.isArray(saved) || !(same ? same(saved.slice(1)) : recordSignature(saved.slice(1)) === (frozenSignature ?? recordSignature(snapshot.slice(1))))")
    # K2.1 (R1, ein Klon): write() behält seinen Klon (Vertrag: Eingabe bleibt unverändert, Test R1 prüft das);
    # save() übergibt die lebenden Objekte ohne eigenen Klon
    sub(f, "        const snapshot = structuredClone([{chat_metadata:c.chatMetadata || {},user_name:'unused',character_name:'unused'},...c.chat]);",
           "        // K2 (Prototyp): kein eigener Klon; write() klont genau einmal\n        const snapshot = [{chat_metadata:c.chatMetadata || {},user_name:'unused',character_name:'unused'},...c.chat];")
    sub(f, "        const frozenSignature = recordSignature(frozen.chat.slice(1));",
           "        // K2 (Prototyp): Textvergleich zuerst; kanonischer Vergleich nur bei Abweichung (gleiche Annahmemenge)\n"
           "        const frozenText = JSON.stringify(frozen.chat.slice(1)); let frozenCanon = null;\n"
           "        const canon = () => frozenCanon ??= recordSignature(frozen.chat.slice(1));\n"
           "        const same = x => JSON.stringify(x) === frozenText || recordSignature(x) === canon();")
    sub(f, "            if (frozenSignature !== recordSignature(active().chat)\n",
           "            if (!same(active().chat)\n")
    sub(f, "            // Reject a delayed native snapshot after in-memory game/input changes.\n            if (frozenSignature !== recordSignature(active().chat)) throw new Error('Stale chat snapshot');\n",
           "            // K2/R2 (Prototyp): die Prüfung nach dem Prior-GET deckt den verspäteten Snapshot ab\n")
    sub(f, "            if (!matching(frozen) || !isCurrent() || frozenSignature !== recordSignature(active().chat)",
           "            if (!matching(frozen) || !isCurrent() || !same(active().chat)")
    sub(f, "            await verify(origin, frozen.chat, frozenSignature);",
           "            await verify(origin, frozen.chat, null, same);")
    sub(f, "                && recordSignature(active().chat)===frozenSignature",
           "                && same(active().chat)")
if 'K1' in parts:
    f = 'index.js'
    sub(f, "async function afterHostSaves(isCurrent, apply) {\n",
           "let pendingGate = null; // K1 (Prototyp): Bestätigung der Pending-Speicherung #3\n"
           "async function afterHostSaves(isCurrent, apply) {\n"
           "    if (pendingGate && !(await pendingGate)) return {changed:false,cancelled:true};\n")
    sub(f, "        rerender(c, Number(messageId));\n        await saveAtOrigin(c);\n        // MESSAGE_RECEIVED can finish saving after the user switched chats.",
           "        rerender(c, Number(messageId));\n"
           "        // K1 (Prototyp): Weltjob startet während #3; angewandt wird erst nach bestätigter #3 (afterHostSaves)\n"
           "        const saved3 = saveAtOrigin(c);\n"
           "        if (r.extract) { pendingGate = saved3.then(() => true, () => false); startWorld(Number(messageId)); }\n"
           "        await saved3;\n"
           "        // MESSAGE_RECEIVED can finish saving after the user switched chats.")
    sub(f, "        if (r.extract) startWorld(Number(messageId));\n", "")
if 'A2c' in parts:
    f = 'index.js'
    sub(f, "        if (r.errors?.length) console.warn('[Avereth] fold errors', r.errors);\n        if (r.dirty) await saveAtOrigin(c);\n",
           "        if (r.errors?.length) console.warn('[Avereth] fold errors', r.errors);\n"
           "        // A2c (Prototyp): #2 läuft parallel zum Narrator; dessen Antwort wird erst nach bestätigter #2 übergeben\n"
           "        if (r.dirty) { const g = saveAtOrigin(c).then(() => true, () => false); dirtyGate = g; }\n")
    sub(f, "globalThis.fetch = async function (url, options) {\n",
           "let dirtyGate = null; // A2c (Prototyp)\n"
           "globalThis.fetch = async function (url, options) {\n"
           "    if (dirtyGate && String(url).endsWith('/api/backends/chat-completions/generate')) {\n"
           "        const gate = dirtyGate; const response = await averethFetch(url, options); const ok = await gate;\n"
           "        if (dirtyGate === gate) dirtyGate = null;\n"
           "        if (!ok) throw new Error('Dirty save failed; narrator answer discarded');\n"
           "        return response;\n"
           "    }\n"
           "    return averethFetch(url, options);\n"
           "};\n"
           "async function averethFetch(url, options) {\n")
    # the original override ends with '};' after narratorProviderResponse(...); turn it into a function end
    sub(f, "        save: () => saveAtOrigin(ctx()),\n    });\n};\n",
           "        save: () => saveAtOrigin(ctx()),\n    });\n}\n")
print('patched', sorted(parts))
