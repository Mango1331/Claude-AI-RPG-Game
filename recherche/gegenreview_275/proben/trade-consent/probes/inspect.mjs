import { load, scenarios } from './lib.mjs';
const E = await load(process.argv[2] || 'p275');
const SC = scenarios();
for (const name of (process.argv[3] || 's08_handel,s07_kampf,s09_party').split(',')) {
    const sc = SC[name];
    console.log(`\n=== ${name} source=${sc.source} index=${sc.index} len=${sc.chat.length}`);
    let last = '';
    for (let i = 1; i <= sc.chat.length; i++) {
        const f = E.foldChat(sc.chat, i);
        const s = f.state;
        if (!s.scene) continue;
        const offers = Object.values(s.offers || {}).filter(o => o.status === 'open').map(o => `${o.id}${o.bid ? '(bid)' : ''}@${o.seller}`);
        const party = Object.values(s.party?.members || {}).map(m => `${m.who}:${m.mode}`);
        const line = `at=${s.scene.at} present=${JSON.stringify(s.scene.present)} offers=${JSON.stringify(offers)} party=${JSON.stringify(party)} coin=${s.entities.pc?.sheet?.coin_cp} enc=${!!s.encounter} dec=${(s.decisions||[]).map(d=>d.id+':'+d.kind+':'+(d.state||'')).join(',')}`;
        if (line !== last) console.log(`[${i}] ${sc.chat[i-1].is_user ? 'U' : 'A'} ${line}`);
        last = line;
    }
}
