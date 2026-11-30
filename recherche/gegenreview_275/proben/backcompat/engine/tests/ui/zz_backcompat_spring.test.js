// Counter-probe (reviewer backcompat): a reply read by this build for a player record an OLDER build stored.
// The User20 fixture keeps message 49 exactly as .270 wrote it: a GO with `stop` and a spring conditional WITHOUT
// path/index. Swiping or re-reading reply 50 after the update must still book that trap at its room.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';

const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const S2 = 'loc.old_crown_catacombs.l1_s2';

test('backcompat: reply 50 read again for the STORED .270 record of message 49 (old-shape spring, old stop)', async () => {
    const chat = structuredClone(FX.chat.slice(0, 51));
    const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    const spring = o.conditionals.find((k) => k.kind === 'spring');
    assert.equal(rec(chat[49]).build, '4.3.0-c.6.6.270');
    assert.deepEqual([spring.at, spring.path, spring.index, spring.passed], [S2, undefined, undefined, undefined], 'the old shape');
    assert.equal(o.auth.gos.find((g) => g.stop)?.stop, S2, 'the old stop');
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    await runExtraction(chat, 50, content, async () => FX.answers['50'][0].content);
    const events = rec(chat[50]).events, s = foldChat(chat).state;
    assert.equal(s.scene.at, S2, 'the walk ends at the old stop');
    assert.equal(events.filter((e) => e.t === 'check.recorded' && e.d.feature === 'feat.1').length, 1, 'the trap roll of the old record is booked once');
    assert.deepEqual([s.features['feat.1'].hidden, s.features['feat.1'].status], [false, 'disabled'], 'the trap is found and spent');
    assert.equal(s.quests['quest.clear_old_crown_catacombs_level_1'].status, 'active', 'no turn-in without the arrival');
});
