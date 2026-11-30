// "Aufheben" offered, by the build era of the archived campaign: nobody else there / a non-companion person there / an
// object lying anywhere at a place where a person (not a companion) is known to stay (entity.at).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { load, root } from './lib.mjs';
const E = await load('p275');
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const BASE = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const dirs = fs.readdirSync(BASE).filter((d) => /^(openrouter-202611(2[4-9])|user-202611(2[4-9]))/.test(d));
const rows = {};
for (const d of dirs) {
    const files = [];
    for (const sub of fs.readdirSync(path.join(BASE, d), { withFileTypes: true })) {
        if (sub.isDirectory()) { const f = path.join(BASE, d, sub.name, 'chat.jsonl.gz'); if (fs.existsSync(f)) files.push(f); }
        else if (/chat\.jsonl(\.gz)?$/.test(sub.name)) files.push(path.join(BASE, d, sub.name));
    }
    for (const f of files) {
        let chat; try { const raw = f.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(f)).toString() : fs.readFileSync(f, 'utf8'); chat = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((o) => 'mes' in o); } catch { continue; }
        const whole = E.foldChat(chat); if (whole.failures?.length || whole.state.meta?.runtime !== 'v4') continue;
        const build = Number((chat.map((m) => m.extra?.avereth?.build).filter(Boolean).at(-1) || d).match(/(\d{3})\D*$/)?.[1] || 0);
        const era = build >= 262 ? '.262-.270' : build >= 236 ? '.236-.261' : '.208-.235';
        const r = (rows[era] ||= { chats: 0, states: 0, offered: 0, alone: 0, person: 0, personNotHisOwn: 0, chatsWithPersonCase: new Set(), lyingAtInhabited: 0, ex: [] });
        r.chats++;
        const s1 = whole.state; const member1 = (id) => s1.party?.members?.[id] && s1.party.members[id].mode !== 'left';
        for (const o of Object.values(s1.objects)) if (o.holder?.loc && !o.laid_by_pc && Object.values(s1.entities).some((e) => e.kind === 'npc' && e.status !== 'dead' && e.at === o.holder.loc && !member1(e.id))) { r.lyingAtInhabited++; if (r.ex.length < 6) r.ex.push(`${o.name} @ ${s1.places[o.holder.loc]?.name}`); }
        for (let i = 2; i <= chat.length; i++) {
            if (chat[i - 1].is_user || chat[i - 1].is_system) continue;
            const s = E.foldChat(chat, i).state;
            if (!s.scene?.at || !s.entities.pc?.sheet || s.mode !== 'story') continue;
            r.states++;
            const g = panes.presentModel(s, E.content).ground.filter((x) => x.take);
            if (!g.length) continue;
            r.offered++;
            const member = (id) => s.party?.members?.[id] && s.party.members[id].mode !== 'left';
            const others = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead' && !member(id));
            if (others.length) { r.person++; if (g.some((x) => !s.objects[x.id]?.laid_by_pc && !s.objects[x.id]?.had_pc)) { r.personNotHisOwn++; r.chatsWithPersonCase.add(f); } } else r.alone++;
        }
    }
}
for (const [era, r] of Object.entries(rows).sort()) console.log(era, JSON.stringify({ ...r, ex: undefined, chatsWithPersonCase: r.chatsWithPersonCase.size }), '\n   lying at an inhabited place at the end:', r.ex.join(' | '));
