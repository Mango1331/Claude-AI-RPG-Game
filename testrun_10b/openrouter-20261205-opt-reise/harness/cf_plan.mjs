// Offline counterfactual of the planner stage: every player message is prepared again with the given engine (its own
// content rules) from the recorded chat before it, the model calls answered from the record (planner raw in order; board
// and forge from their records). Prints the turns whose command resolutions or narrator-facing engine lines differ from
// the record.  node cf_plan.mjs <engine root> <out.json> <run dir>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, out, ...dirs] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { prepareGenerationAsync } = await imp('src/v4/runtime.js');
const { assertOwnership } = await imp('src/v4/world.js');
assertOwnership(false);
const content = await loadProductContent();
const res = (r) => (r?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.seq}:${e.d.type}:${e.d.status}${e.d.reason ? `(${e.d.reason})` : ''}`);
const drops = (r) => (r?.events || []).filter((e) => e.t === 'cmd.interpreted').flatMap((e) => (e.d.dropped || []).map((x) => `${x.type}:${x.rule}`));
const result = {};
for (const dir of dirs) {
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    const turns = [];
    let n = 0;
    for (let u = 0; u < chat.length; u++) {
        if (!chat[u].is_user) continue;
        n++;
        const r0 = chat[u].extra?.avereth;
        if (!r0?.plan?.raw?.length) continue;
        const answers = { plan: [...r0.plan.raw], board: r0.board?.raw ? [].concat(r0.board.raw) : [], forge: r0.forge?.raw ? [].concat(r0.forge.raw) : [] };
        const llm = async ({ purpose }) => {
            const key = /^plan/.test(purpose) ? 'plan' : /board/.test(purpose) ? 'board' : /forge/.test(purpose) ? 'forge' : 'plan';
            const a = answers[key].shift();
            if (a == null) throw new Error(`no recorded answer for ${purpose}`);
            return { content: a, finish_reason: 'stop' };
        };
        let rec;
        try {
            const c2 = structuredClone(chat.slice(0, u));
            const msg = structuredClone(chat[u]);
            delete msg.extra.avereth;
            c2.push(msg);
            const ret = await prepareGenerationAsync(c2, content, { llm });
            rec = c2[u].extra?.avereth || { error: `no record (${JSON.stringify(ret).slice(0, 120)})` };
        } catch (e) { rec = { error: String(e.message).slice(0, 160) }; }
        const a = { res: res(r0), drops: drops(r0) }, b = rec.error ? { error: rec.error } : { res: res(rec), drops: drops(rec) };
        const same = JSON.stringify(a) === JSON.stringify(b);
        turns.push({ turn: n, same, record: a, replay: b });
    }
    const key = `${path.basename(path.dirname(dir))}/${path.basename(dir)}`;
    result[key] = turns;
    console.log(key, 'turns', turns.length, 'same', turns.filter((t) => t.same).length, 'errors', turns.filter((t) => t.replay.error).length);
}
fs.writeFileSync(out, JSON.stringify(result));
