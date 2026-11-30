import { load, scenarios, user20 } from './lib.mjs';
const root = process.argv[2] || process.cwd();
const { content, foldChat } = await load(root);
const { hallOf } = await import(`${root}/src/v4/domain.js`);
const { contractReady } = await import(`${root}/src/v4/guild.js`);
const SC = scenarios(root);
const all = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: user20(root).chat };
for (const [name, chat] of Object.entries(all)) {
    console.log(`\n=== ${name} (${chat.length} msgs)`);
    let last = '';
    for (let n = 1; n <= chat.length; n++) {
        if (n < chat.length && !chat[n]?.is_user) continue; // states right before a player message, and the head
        const f = foldChat(chat, n); const s = f.state;
        if (!s?.entities?.pc?.sheet) continue;
        const q = Object.values(s.quests || {}).filter((x) => ['active'].includes(x.status)).map((x) => `${x.id}[${x.kind === 'guild_contract' ? (contractReady(s, content, x, { c: true }).ok ? 'READY' : 'notready') : 'private'}]`);
        const offers = (s.decisions || []).map((d) => `${d.kind}:${d.id}${d.state ? '/' + d.state : ''}`);
        const goals = Object.values(s.growth?.goals || {}).map((g) => `${g.id}:${g.lp}/${g.need}`);
        const line = `at=${s.scene.at} hall=${!!hallOf(s, s.scene.at)} enc=${!!s.encounter} pend=${s.pending_combat?.length || 0} present=${(s.scene.present || []).filter((x) => x !== 'pc').join(',')} q=${q.join(',')} dec=${offers.join(',')} goals=${goals.join(',')} free=${s.entities.pc.sheet.free_points || 0} coin=${s.entities.pc.sheet.coin_cp} lvl=${s.entities.pc.sheet.level} fail=${(f.failures || []).length}`;
        if (line !== last) console.log(String(n).padStart(4), line);
        last = line;
    }
}
