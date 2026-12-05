// For each turn where the candidate entered a person the reference did not: where that person was booked before the turn,
// relative to where Alaric was (same place, same settlement, lineage, realm).  node a1_where.mjs <engine> <diff.json>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, ...files] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { foldChat } = await imp('src/host.js');
const { settlementOf, lineage } = await imp('src/v4/places.js').catch(async () => imp('src/v4/world.js'));
const roots = { A2: 'abc2/runs/A2', C2: 'abc2/runs/C2', CM: 'abc2/runs/CM', A: 'abc/runs/A', B: 'abc/runs/B', C: 'abc/runs/C' };
const S = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad';
for (const f of files) for (const x of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    const e = x.fields.entered; if (!e) continue;
    const added = (e.cand || []).filter((id) => !(e.ref || []).includes(id));
    if (!added.length) continue;
    const [v, run] = x.run.split('/');
    const chat = fs.readFileSync(path.join(S, roots[v], run, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    let n = 0, u = -1; for (let i = 0; i < chat.length; i++) if (chat[i].is_user && ++n === x.turn) { u = i; break; }
    const st = foldChat(chat.slice(0, u + 1)).state;
    const here = st.scene.at;
    for (const id of added) {
        const ent = st.entities[id]; const at = ent?.at ?? null;
        const lin = (p) => { const out = []; for (let q = p, k = 0; q && st.places[q] && k < 12; q = st.places[q].parent, k++) out.push(q); return out; };
        const town = (p) => lin(p).find((q) => st.places[q].kind === 'settlement') || null;
        const realm = (p) => lin(p).find((q) => st.places[q].kind === 'realm') || null;
        const rel = !at ? 'unplaced' : at === here ? 'same' : lin(here).includes(at) ? 'ancestor' : lin(at).includes(here) ? 'descendant' : town(at) && town(at) === town(here) ? 'same_town' : !town(at) && !town(here) && realm(at) === realm(here) ? 'same_realm_out' : 'elsewhere';
        console.log(x.run.slice(0, 18), 'T' + x.turn, id, ent?.name || '', '| at', at, '| here', here, '|', rel);
    }
}
