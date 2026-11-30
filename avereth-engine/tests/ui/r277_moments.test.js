// .277 K4 (User21 R2-07): the Guild clerk saw both of Alaric's turn-ins (his own witnessed knowledge of the completed
// contracts, M44 and M78), yet his card showed only their first meeting: the turn-ins were Alaric's own episodes. The
// card and #npc now show the shared memories and the turn-ins the person actually saw, in the order of time; nothing
// invented, nothing a person only heard of, no turn-in twice; deleting the turn-in takes it away. Fixture: the archived
// avereth records of testrun_10b/user-20261130-143042-276 with its continuation (fortsetzung_2, M49-M78).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { peopleModel } from '../../src/ui/model/people.js';
import { runCommands } from '../../src/commands.js';
import { momentsWith } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const card = (s, id) => peopleModel(s, content).find((p) => p.id === id);

test('R2-07 User21 M78: the clerk\'s card shows their first meeting and both turn-ins he saw', () => {
    const s = foldChat(chat).state;
    assert.deepEqual(s.scene.present, ['pc', 'npc.clerk']);
    for (const q of ['clear_glimmerdeep_grotto_level_1', 'thin_the_barrow_ghouls']) assert.equal(s.knowledge['npc.clerk'][`f.pc.completed.quest.${q}`].source, 'witnessed');
    const m = card(s, 'npc.clerk').moments.map((x) => x.text);
    assert.equal(m.length, 3);
    assert.match(m[0], /^first saw Alaric at Adventurers' Guild hall, Glassmere/);
    assert.deepEqual(m.slice(1), ['Contract turned in: Clear Glimmerdeep Grotto, Level 1', 'Contract turned in: Thin the Barrow Ghouls']);
    const r = runCommands(s, content, '#npc clerk');
    const npc = (r.panels || []).join('\n');
    assert.match(npc, /Shared moments:\n- \[[^\]]+\] first saw Alaric[^\n]*\n- \[[^\]]+\] Contract turned in: Clear Glimmerdeep Grotto, Level 1\n- \[[^\]]+\] Contract turned in: Thin the Barrow Ghouls/);
});

test('only what the person saw: his companions saw the first turn-in, not the second; told is not seen; a turn-in deleted is gone', () => {
    const s = foldChat(chat).state;
    const doran = momentsWith(s, 'npc.doran').map((x) => x.text);
    assert.ok(doran.includes('Contract turned in: Clear Glimmerdeep Grotto, Level 1'), 'Doran stood at the counter in M44');
    assert.ok(!doran.some((t) => /Thin the Barrow Ghouls/.test(t)), 'the party had parted: he was not there in M78');
    const told = structuredClone(s);
    told.knowledge['npc.doran']['f.pc.completed.quest.clear_glimmerdeep_grotto_level_1'].source = 'told:npc.clerk';
    assert.ok(!momentsWith(told, 'npc.doran').some((x) => /Contract turned in/.test(x.text)), 'heard of it: no shared moment');
    // the message of the second turn-in deleted (M77/M78): that turn-in is gone from the card
    const before = foldChat(chat, 77).state;
    assert.deepEqual(momentsWith(before, 'npc.clerk').filter((x) => /Contract turned in/.test(x.text)).map((x) => x.text), ['Contract turned in: Clear Glimmerdeep Grotto, Level 1']);
});
