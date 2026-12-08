import { loadChat, playTurn } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
const chat = loadChat(process.argv[2]);
const list = process.argv.slice(3).map(Number); // reply message indices
for (const x of list) {
    const u = x - 1;
    let r;
    try { r = await playTurn(chat.slice(0, u), chat[u], chat[x]); } catch (e) { console.log(`M${x} replay stops: ${String(e.message).slice(0, 300)}`); continue; }
    const ev = rec(r.chat[r.x]).events || [];
    const s = foldChat(r.chat).state;
    console.log(`M${x} at=${s.scene.at} anc=${(()=>{let a=[],p=s.scene.at;while(p&&s.places[p]){a.push(p);p=s.places[p].parent}return a.join('>')})()}`);
    for (const e of ev) if (/reject/.test(e.t)) console.log(`  REJ ${e.d.rule} ${e.d.item?.type} ${String(e.d.reason).slice(0, 200)}`);
    for (const e of ev) if (e.t === 'entity.created' && e.d.entity?.kind === 'creature') console.log(`  NEW ${e.d.entity.id} pop=${e.d.entity.population_at}`);
}
