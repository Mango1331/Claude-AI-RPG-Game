// Free reproduction (no model calls) of K3-24049b inputs 3 and 4 with the archived answers (plan, narrator, extractor) on a
// given engine: where the world books the thief after each reply, and which presence deltas it refuses.
// Usage: node thief_replay.mjs <engine> <chat.jsonl> <reply index>…
const [engine, file, ...xs] = process.argv.slice(2);
const { loadChat, playTurn } = await import(`${engine}/tests/helpers/movement_chain.js`);
const { foldChat, rec } = await import(`${engine}/src/host.js`);
const chat = loadChat(file);
for (const x of xs.map(Number)) {
    const u = x - 1;
    let r;
    try { r = await playTurn(chat.slice(0, u), chat[u], chat[x]); } catch (e) { console.log(`M${x} replay stops: ${String(e.message).slice(0, 300)}`); continue; }
    const ev = rec(r.chat[r.x]).events || [];
    const s = foldChat(r.chat).state;
    const who = (id) => `${id}@${s.entities[id]?.at ?? '?'}${s.scene.present.includes(id) ? ' (present)' : ''}`;
    console.log(`M${x} scene=${s.scene.at} · ${['npc.thief', 'npc.woman_satchel'].filter((id) => s.entities[id]).map(who).join(' · ')}`);
    for (const e of ev) if (/reject/.test(e.t) && /presence/.test(e.d.rule)) console.log(`  REJ ${e.d.rule} ${e.d.item?.type} ${e.d.item?.who} ${String(e.d.reason).slice(0, 160)}`);
    for (const e of ev) if (e.t === 'scene.entered' || (e.t === 'entity.updated' && e.d.set?.at)) console.log(`  ${e.t} ${JSON.stringify(e.d).slice(0, 140)}`);
}
