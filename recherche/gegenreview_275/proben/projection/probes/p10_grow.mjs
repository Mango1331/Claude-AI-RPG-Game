// Q1 (part A): grow archived chats message by message through ONE projection; at every step the head must be deep-strict
// equal (state, errors, failures) to a plain full fold; the revision stamp must equal actionPrefix (sampled on long chats).
// usage: node p10_grow.mjs [name ...]
import path from 'node:path';
import { foldChat, createProjection, actionPrefix, same, firstDiff, U20, SCENARIOS, LONG843, loadJsonl, REPO } from './lib.mjs';
const T = path.join(REPO, 'testrun_10b');
const all = {
    user20: () => U20().chat,
    ...Object.fromEntries(Object.entries(SCENARIOS()).map(([k, v]) => [k, () => v.chat])),
    warrior843: LONG843,
    warrior713: () => loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz')),
    mage353: () => loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz')),
    rogue177: () => loadJsonl(path.join(T, 'archiv/batch-20261103-103117Z/originals/003-guild-rogue.chat.jsonl.gz')),
    revision211: () => loadJsonl(path.join(T, 'openrouter-20261124-langzeit-211/revision-211/original-chat.jsonl.gz')),
    revzahlung211: () => loadJsonl(path.join(T, 'openrouter-20261124-langzeit-211/revision-zahlung-211/original-chat.jsonl.gz')),
    user218: () => loadJsonl(path.join(T, 'user-20261126-085419-218/originals/chat.jsonl')),
    user268: () => loadJsonl(path.join(T, 'user-20261129-004725-268/originals/chat.jsonl')),
};
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(all);
let bad = 0;
for (const name of names) {
    const chat = all[name]();
    const p = createProjection();
    const growing = [];
    const t0 = performance.now();
    let steps = 0, revChecks = 0, mism = 0;
    for (const m of chat) {
        growing.push(structuredClone(m));
        const head = p.current(growing), full = foldChat(growing);
        steps++;
        const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
        if (diff.length) { mism++; if (mism <= 3) console.log(`  MISMATCH ${name} prefix ${growing.length}: ${diff} ${firstDiff(head.state, full.state)}`); }
        // the revision stamp of the UI against the turn path's own (every step on short chats, sampled on long ones)
        if (chat.length <= 200 || growing.length % 25 === 0 || growing.length > chat.length - 12) {
            revChecks++;
            if (p.revision(growing) !== actionPrefix(growing)) { mism++; console.log(`  REVISION MISMATCH ${name} prefix ${growing.length}`); }
        }
    }
    const st = p.stats();
    bad += mism;
    console.log(`${name.padEnd(14)} ${String(chat.length).padStart(4)} msgs  steps ${steps}  mismatches ${mism}  revision checks ${revChecks}  folds ${st.folds} (full ${st.full}, resumed ${st.resumed})  checkpoints ${JSON.stringify(st.checkpoints)}  ${Math.round(performance.now() - t0)} ms`);
}
console.log(bad ? `FAIL: ${bad} mismatches` : 'OK: projection == full fold at every step');
