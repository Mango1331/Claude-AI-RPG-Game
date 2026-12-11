// Nutzertest Phase 2, wave D (N6-R-42008, Rogue, user profile user_v3, candidate N6 adb2d3ca): in the Guild hall the morning
// after, "Annehmen" on the chat board card of the day before: the contract he had turned in now said why (BOARD-03), the
// one in his own hands too, but the expired notice of the Mossback Warrens said only "Dieser Vertrag ist hier nicht mehr
// annehmbar"; after five clicks the run ended at the look limit (#59), as N4-R-42008 #32 before BOARD-02. BOARD-03 now
// names the expired notice and where today's are.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest } from '../../tools/replay/naturtest.mjs';
import { validateActionSelection } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(root);
const run = loadNaturtest('tests/replay/fixtures/nutzertest/N6-R-42008.json.gz');
const state = E.host.foldChat(run.messages).state;
const reason = (quest) => validateActionSelection({ id: 'x', kind: 'quest.accept', quest }, state, E.content);

test('BOARD-03 N6-R-42008 #59: the expired notice of the day before names why and where today\'s board is', () => {
    assert.equal(state.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(state.quests['quest.clear_mossback_warrens_level_1'].status, 'expired');
    const r = reason('quest.clear_mossback_warrens_level_1');
    assert.equal(r.ok, false);
    assert.match(r.reason, /^Dieser Vertrag ist hier nicht mehr annehmbar \(der Aushang ist abgelaufen: die Gilde erneuert ihr Brett jeden Tag; die Aushänge von heute hängen am Brett in der Gildenhalle/);
});

test('BOARD-03 N6-R-42008 #59: a contract turned in and one in his hands keep their own reasons', () => {
    assert.equal(reason('quest.the_brand_iron_at_the_bramble_kiln').reason, 'Dieser Vertrag ist hier nicht mehr annehmbar (er hat ihn schon abgegeben und ist bezahlt)');
    assert.equal(reason('quest.boars_rooting_up_the_barley_stooks').reason, 'Dieser Vertrag ist hier nicht mehr annehmbar (er gehört ihm schon: Reiter Quests)');
});
