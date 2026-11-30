// How often the situations of the findings occur in real archived campaigns (a sample of testrun_10b, read-only):
//  A "Aufheben" offered while a non-companion person stands there, or at a place whose keeper is not in the scene
//  B an open payment card in the status bar
//  C "Einladen" on the card of a hostile person; of a person he has no name for
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { load, root } from './lib.mjs';
const E = await load('p275');
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const people = await import(`${root('p275')}/src/ui/model/people.js`);
const BASE = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const dirs = fs.readdirSync(BASE).filter((d) => /^(openrouter-202611(2[4-9])|user-202611(2[4-9]))/.test(d));
const files = [];
for (const d of dirs) for (const sub of fs.readdirSync(path.join(BASE, d), { withFileTypes: true })) {
    if (sub.isDirectory()) { const f = path.join(BASE, d, sub.name, 'chat.jsonl.gz'); if (fs.existsSync(f)) files.push(f); }
    else if (/chat\.jsonl(\.gz)?$/.test(sub.name)) files.push(path.join(BASE, d, sub.name));
}
const LIMIT = Number(process.argv[2] || 40);
const pick = files.filter((_, i) => i % Math.max(1, Math.floor(files.length / LIMIT)) === 0).slice(0, LIMIT);
const stat = { chats: 0, skipped: 0, states: 0, takeOffered: 0, takeWithPersonHere: 0, takeKeeperAbsent: 0, payCardStates: 0, payCardChats: 0, hostileInvite: 0, unnamedInvite: 0, inviteCards: 0 };
const ex = [];
const t0 = Date.now();
for (const f of pick) {
    let chat;
    try { const raw = f.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(f)).toString() : fs.readFileSync(f, 'utf8'); chat = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((o) => 'mes' in o); } catch { stat.skipped++; continue; }
    const whole = E.foldChat(chat);
    if (whole.failures?.length || !whole.state.meta?.started || whole.state.meta.runtime !== 'v4') { stat.skipped++; continue; }
    stat.chats++;
    let card = false; const seen = new Set();
    for (let i = 2; i <= chat.length; i++) {
        if (chat[i - 1].is_user || chat[i - 1].is_system) continue;
        const s = E.foldChat(chat, i).state;
        if (!s.scene?.at || !s.entities.pc?.sheet || s.mode !== 'story') continue;
        stat.states++;
        const member = (id) => s.party?.members?.[id] && s.party.members[id].mode !== 'left';
        const g = panes.presentModel(s, E.content).ground.filter((x) => x.take);
        if (g.length) {
            stat.takeOffered++;
            const others = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead' && !member(id));
            const keepers = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.status !== 'dead' && e.at === s.scene.at && !s.scene.present.includes(e.id));
            const key = `${s.scene.at}|${g.map((x) => x.id)}`;
            if (others.length) { stat.takeWithPersonHere++; if (!seen.has('p' + key)) { seen.add('p' + key); ex.push(`A1 ${path.relative(BASE, f)}@${i}: ${g.map((x) => x.name)} with ${others.map((id) => s.entities[id].name || s.entities[id].descriptors?.[0] || id)} at ${s.places[s.scene.at]?.name}`); } }
            if (keepers.length) { stat.takeKeeperAbsent++; if (!seen.has('k' + key)) { seen.add('k' + key); ex.push(`A2 ${path.relative(BASE, f)}@${i}: ${g.map((x) => x.name)} keeper not listed ${keepers.map((e) => e.name || e.descriptors?.[0])} at ${s.places[s.scene.at]?.name}`); } }
        }
        if (panes.paymentsModel(s, E.content).length) { stat.payCardStates++; card = true; }
        for (const p of people.peopleModel(s, E.content)) if (p.actions.invite) { stat.inviteCards++; if (p.hostile) stat.hostileInvite++; if (!s.entities[p.id].name) stat.unnamedInvite++; }
    }
    if (card) stat.payCardChats++;
}
console.log(JSON.stringify(stat), `(${files.length} files found, ${pick.length} sampled, ${Math.round((Date.now() - t0) / 1000)} s)`);
for (const x of ex.slice(0, 25)) console.log(x.slice(0, 260));
