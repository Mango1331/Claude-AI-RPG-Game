import { foldChat, clone, content, loadJsonl, rec, imp } from './vlib.mjs';
const { tacticalHere } = await imp('src/v4/scene_handles.js');
const { heldThreats } = await imp('src/v4/pulse.js');
const chat = loadJsonl('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
for (let i = 426; i <= 446; i++) { const m = chat[i]; const ev = (rec(m)?.events || []).map((e) => e.t).filter((t) => /encounter|combat|entity.status|intent|scene|fled|awareness|position/.test(t)); console.log(i, m.is_user ? 'U' : m.is_system ? 'S' : 'A', JSON.stringify(String(m.mes).slice(0, 260)), ev.join(',')); }
const s = foldChat(clone(chat.slice(0, 439))).state;
const foes = tacticalHere(s, { friendly: false });
for (const id of foes) console.log('FOE', id, JSON.stringify(s.entities[id]).slice(0, 700), 'pos', JSON.stringify(s.scene.positions?.[id]), 'aw', s.scene.awareness?.[id], 'intent', JSON.stringify(s.scene.intents?.[id] || s.intents?.[id] || null));
console.log('held', heldThreats(s));
console.log('present', s.scene.present.map((id) => `${id}:${s.entities[id]?.kind}:${s.entities[id]?.status}`).join(' '));
