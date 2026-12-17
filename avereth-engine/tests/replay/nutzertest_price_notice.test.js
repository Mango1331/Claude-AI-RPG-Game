// Nutzertest Phase 1 (11.12.2026), N1-T-41004 (Rogue, Stand N1 a4f346c6) turn 10: the smith offers to make a dagger
// ("Or I make you one new. Three days, three gold, my standard pattern."). The engine fixes ordinary F-rank gear at its
// retail price (common F-Rank dagger, 80 gold) and the line is conditional (three days' wait). The screen showed two
// notices for the same line: "NOT A BINDING OFFER — common F-Rank dagger (80 gold): … It cannot be bought yet." and
// "PRICE CONFIRMED — common F-Rank dagger: 80 gold for 1. The engine price is binding; …".
// Fix (world.js offer lines): a line that is not binding yet keeps its one notice, with the engine's price; "binding" is
// said only of a firm line (turn 5: the chalked hatchet, a firm line, keeps its PRICE CONFIRMED as before).
// Open rule question, not changed here: the engine's retail price replaces the price the story chalks for ordinary gear
// (hatchet 6 → 80), while creative gear keeps its told price.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N1-T-41004.json.gz';
const E = await engineAt(root);
const notices = async (turn) => {
    const t = await replayTurn(E, RUN, turn, { reply: true });
    assert.deepEqual(t.errors, []);
    return E.host.rec(t.chat[t.index + 1])?.system || [];
};

test('Nutzertest N1-T-41004 #10: a conditional line says "not binding" once, with the engine price; no "binding" notice beside it', async () => {
    const sys = await notices(10);
    assert.ok(sys.some((x) => /^NOT A BINDING OFFER — common F-Rank dagger \(80 gold\): it is conditional/.test(x)), JSON.stringify(sys));
    // until this fix: also "PRICE CONFIRMED — common F-Rank dagger: 80 gold for 1. The engine price is binding; …"
    assert.ok(!sys.some((x) => /^PRICE CONFIRMED — common F-Rank dagger/.test(x)), JSON.stringify(sys));
    assert.ok(!sys.some((x) => /^PREISSCHILD — .*dagger/.test(x)), JSON.stringify(sys));
});

// Handel Stufe 1.2 (Fachplan Handel 11 §7.2: „PRICE CONFIRMED“ entfällt): die feste Zeile zeigt jetzt das Preisschild
test('Nutzertest N1-T-41004 #5 protected: a firm line of ordinary gear shows its price tag at the engine price', async () => {
    const sys = await notices(5);
    assert.ok(sys.some((x) => /^PREISSCHILD — Hoblin · common F-Rank hatchet · 80 Gold \(erzählt: 6 Gold; es gilt der Engine-Preis\)$/.test(x)), JSON.stringify(sys));
});
