// Q7/Q8/Q9: (1) the one kind of change the stamp cannot see (projection.js:9: an event object changed IN PLACE under the
// same record and list) made deliberately; (2) what verify mode notices of it; (3) what a selection made from the stale
// projection does in the composer's own checks and in the authoritative turn path; (4) that the turn path books the same
// with a stale, a fresh and no projection at all.
import { foldChat, createProjection, actionPrefix, rec, same, U20, content, mod, validateActionSelection } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const Q = 'quest.clear_old_crown_catacombs_level_1';
const fx = U20();
const base = () => structuredClone(fx.chat.slice(0, 13));          // the hall, the board read, before "Annehmen" (13)
const selection = { id: 'sel-1', kind: 'quest.accept', quest: Q };
const out = {};

// ---- (1) the blind spot, made on purpose
const chat = base();
const p = createProjection({ verify: true });
const h0 = p.current(chat), r0 = p.revision(chat);
const ev = rec(chat[11]).events.filter((e) => e.t === 'quest.created').at(-1);
ev.d.quest.id = 'quest.something_else';                             // IN PLACE: same record, same list, same event object
const stale = p.current(chat), full = foldChat(chat);
out.blindSpot = {
    staleHeadReturned: stale === h0,
    projectedQuests: Object.keys(stale.state.quests).length, projectedHasQuest: Q in stale.state.quests,
    trueQuests: Object.keys(full.state.quests).length, trueHasQuest: Q in full.state.quests,
    revisionStale: p.revision(chat) === r0 && r0 !== actionPrefix(chat),
};
// ---- (2) verify mode
out.verify = { constructorVerifyRecorded: p.stats().mismatches.length, foldsSinceTheChange: p.stats().folds, explicitVerifySame: p.verify(chat).same };

// ---- (3) a selection made from the stale projection
const uiCheck = validateActionSelection(selection, p.current(chat).state, content);     // what the pane and the draft see
const trueCheck = validateActionSelection(selection, foldChat(chat).state, content);
const staleStamp = p.revision(chat);
// the composer's bind (action_composer.js:567): the message that appeared at `index` against the draft's stamp
const label = 'Annehmen: Clear Old Crown Catacombs Level 1';
chat.push({ name: 'User', is_user: true, is_system: false, mes: label, extra: {} });
const index = chat.length - 1;
out.selection = { uiAccepts: uiCheck.ok, truthAccepts: trueCheck.ok, truthReason: trueCheck.reason || null,
    composerBindAccepts: actionPrefix(chat, index) === staleStamp };
// suppose the binding had gone through all the same: the turn path with the stale stamp
chat[index].extra.avereth_action_input = { v: 1, id: 'in-1', revision: 1, base_revision: staleStamp, encounter: null, mode: 'hud_roleplay', selection, text: label, label };
let llmCalls = 0;
const res = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { llmCalls++; throw new Error('no model call expected'); } });
out.turnPathWithStaleStamp = { action: res.action, notice: res.notice, events: rec(chat[index]).events.length, action_error: rec(chat[index]).action_error, llmCalls,
    questStatusAfter: foldChat(chat).state.quests[Q]?.status ?? '(no such quest)' };
// ... and with a correct stamp but the selection of the stale view
const chat2 = base(); rec(chat2[11]).events.filter((e) => e.t === 'quest.created').at(-1).d.quest.id = 'quest.something_else';
chat2.push({ name: 'User', is_user: true, is_system: false, mes: label, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat2), encounter: null, mode: 'hud_roleplay', selection, text: label, label } } });
const res2 = await runtime.prepareGenerationAsync(chat2, content, { type: 'normal', llm: async () => { throw new Error('no model call expected'); } });
out.turnPathWithTrueStampAndStaleSelection = { action: res2.action, notice: res2.notice, events: rec(chat2.at(-1)).events.length };
// the next read heals: the appended message changed the stamps
out.healedByNextMessage = { sameAsFullFold: same(p.current(chat).state, foldChat(chat).state), revisionRight: p.revision(chat) === actionPrefix(chat) };

// ---- (4) independence: the same typed turn with (a) no projection, (b) a fresh projection read before and after,
// (c) a projection made stale on purpose (its fold replaced by one that always returns an old state)
async function play(projectionKind) {
    const c = base();
    let proj = null;
    if (projectionKind === 'fresh') proj = createProjection();
    if (projectionKind === 'stale') { const old = foldChat(c, 5); proj = createProjection({ fold: () => ({ state: structuredClone(old.state), errors: [], failures: [] }) }); }
    proj?.current(c); proj?.revision(c);
    c.push({ name: 'User', is_user: true, is_system: false, mes: label, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(c), encounter: null, mode: 'hud_roleplay', selection, text: label, label } } });
    proj?.current(c);
    const r = await runtime.prepareGenerationAsync(c, content, { type: 'normal', llm: async () => { throw new Error('no model call expected'); } });
    proj?.current(c);
    const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (['ms', 'engine_ms', 'fold_ms', 'wait_ms', 'perf', 'folds'].includes(k) ? undefined : v)));
    return { action: r.action, record: strip(rec(c.at(-1))), state: foldChat(c).state, projectedPlace: proj ? proj.current(c).state.scene?.at ?? null : null };
}
const [none, fresh, staleRun] = [await play('none'), await play('fresh'), await play('stale')];
out.independence = { action: [none.action, fresh.action, staleRun.action], sameRecordFreshVsNone: same(none.record, fresh.record), sameRecordStaleVsNone: same(none.record, staleRun.record),
    sameStateStaleVsNone: same(none.state, staleRun.state), questStatus: none.state.quests[Q].status, staleProjectionShowed: staleRun.projectedPlace, truthIs: none.state.scene.at };
console.log(JSON.stringify(out, null, 1));
