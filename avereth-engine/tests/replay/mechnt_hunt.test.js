// Mechanik-Naturtest (GPT-MECH-01): a world hunt from the board counts its kind in its countryside (huntWhyNot, ENT-420
// N4 B for general culls); the engine checks no single beast, pack leader, den or farm. Its notice's description ("one
// large adder nesting … by the milestones", "a scarred old lynx that takes chickens by night") stood, until a989a370, as
// the contract's whole terms where the story reads them: the clerk's contract memory at acceptance, the narrator's
// quest memory ("desired outcome … these are its whole terms"), the catalog's desired outcome and the board, while only
// the HUD knew the count rule. In the natural test X-D-31103 #15–#22 the clerk sent him back for "the one the contract
// wants … by that milestone". Now: limited to the kind the engine supports – each of them states the count rule as the
// terms and the notice's beast or farm as only where they were seen, not a condition. Protections: the count itself (the
// generous family and countryside rule) and the terms of a Dungeon clearance and of other contracts stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const { goalText, defeatTally, huntTermsText } = await import(path.join(root, 'src/v4/guild.js'));
const { buildContext } = await import(path.join(root, 'src/context.js'));
const { buildCatalog } = await import(path.join(root, 'src/v4/catalog.js'));
const { runCommands } = await import(path.join(root, 'src/commands.js'));
const { isV2 } = await import(path.join(root, 'src/v4/contract_terms.js'));
const scripted = (list) => { const q = [...list]; return async ({ purpose }) => { const n = q.shift(); if (!n) throw new Error(`no recorded answer for ${purpose}`); return n.content; }; };

const folded = (id) => E.host.foldChat(structuredClone(loadNaturtest(id).messages)).state;
const narratorLine = (s, title) => {
    const text = JSON.stringify(buildContext(s, E.content, { input: 'I look around.', c: true, ruleset: 2 }));
    const at = text.indexOf(`- ${title} |`);
    assert.ok(at >= 0, `no quest memory line for ${title}`);
    return text.slice(at).split('\\n')[0];
};
const VIPER = 'quest.viper_at_the_verge', LYNX = 'quest.cull_the_henhouse_lynx';

test('MECH-01 X-D-31103 #11: the clerk\'s contract memory at acceptance is the count rule, the notice\'s adder only where it was reported', async () => {
    const run = loadNaturtest('X-D-31103');
    const i = 11;
    assert.match(run.messages[i].mes, /accept the contract/);
    const chat = structuredClone(run.messages.slice(0, i));
    const user = structuredClone(run.messages[i]);
    delete user.extra.avereth;
    chat.push(user);
    await E.runtime.prepareGenerationAsync(chat, E.content, { llm: scripted(run.answers[i] || []) });
    const events = E.host.rec(chat[i]).events;
    assert.ok(events.some((e) => e.t === 'quest.status' && e.d.id === VIPER && e.d.to === 'active'));
    const line = JSON.stringify(events).match(/Contract memory: [^"]*/)?.[0] || '';
    // a989a370: "Contract memory: 1 one large adder nesting in the sunny gravel by the milestones … killed at public roadside verge outside Glassmere."
    assert.match(line, /^Contract memory: 1 kill — counts: grown adder kind, level 1\+, killed in his fights anywhere in Glassmere countryside; /);
    assert.match(line, /the notice's one large adder nesting in the sunny gravel by the milestones .* is only where they were seen, not a condition/);
});

test('MECH-01 X-D-31103 and K13-W: quest memory, catalog, board and quest panel state the count rule as the terms', () => {
    for (const [id, qid, kind] of [['X-D-31103', VIPER, 'adder'], ['K13-W', LYNX, 'lynx']]) {
        const s = folded(id);
        const q = s.quests[qid];
        const line = narratorLine(s, q.title);
        assert.match(line, new RegExp(`\\| desired outcome: 1 kill — counts: grown ${kind} kind, level 1\\+, killed in his fights anywhere in \\w+ countryside; the notice's `), id);
        assert.doesNotMatch(line, /desired outcome: 1 (?:one large adder|a scarred old lynx)/, id);
        assert.doesNotMatch(line, /remembered work: DEFEAT/, id);
        const info = buildCatalog(s, E.content, { c: true }).quests.find((x) => x.id === qid).info;
        assert.match(info, new RegExp(`desired outcome: 1 kill — counts: grown ${kind} kind[^·]*; its notice is only where they were seen, not a condition`), id);
        assert.doesNotMatch(info, /desired outcome: 1 (?:one large adder|a scarred old lynx)/, id);
        // the board shows it before he takes it (a989a370: only "(1) · 1 kills total · …")
        assert.match(goalText(s, E.content, { ...q, status: 'listed' }, { board: true, danger: true }), new RegExp(`^ \\(1\\) · counts: grown ${kind} kind, level 1\\+, killed in his fights anywhere in \\w+ countryside · 1 kills total`), id);
        const panel = runCommands(s, E.content, `#quest ${q.title}`).panels.join('\n');
        assert.match(panel, new RegExp(`\\nCounts: grown ${kind} kind, level 1\\+, killed in his fights anywhere in \\w+ countryside; the notice's `), id);
    }
});

test('MECH-01 protections: the count keeps its family and countryside rule; other contracts keep their terms', () => {
    // the count is not narrowed to the notice's beast: three adders and two lynxes of the countryside count
    assert.deepEqual(defeatTally(folded('X-D-31103'), E.content, folded('X-D-31103').quests[VIPER]).map((t) => [t.done, t.qty]), [[3, 1]]);
    const k13w = folded('K13-W');
    assert.deepEqual(defeatTally(k13w, E.content, k13w.quests[LYNX]).map((t) => [t.done, t.qty]), [[2, 1]]);
    // a Dungeon clearance and a contract to recover a thing: no count rule, their own desired outcome and remembered work
    for (const [id, qid] of [['K13-R', 'quest.clear_glimmerdeep_grotto_level_1'], ['W-41', 'quest.secure_the_old_crown_catacombs_level_1'], ['R-53-T1', 'quest.recover_the_wardens_land_ledger']]) {
        const s = folded(id);
        const q = s.quests[qid];
        assert.equal(huntTermsText ? huntTermsText(s, q) : '', '', id); // undefined on a989a370 (the protection runs there too)
        const info = buildCatalog(s, E.content, { c: true }).quests.find((x) => x.id === qid)?.info || '';
        assert.doesNotMatch(info, /counts: grown|where they were seen/, id);
        if (!isV2(q)) {
            const line = narratorLine(s, q.title);
            assert.ok(line.includes(`desired outcome: ${q.desired_end_state}`), id);
            assert.doesNotMatch(line, /where they were seen/, id);
        }
        assert.doesNotMatch(runCommands(s, E.content, `#quest ${q.title}`).panels.join('\n'), /\nCounts: /, id);
    }
});
