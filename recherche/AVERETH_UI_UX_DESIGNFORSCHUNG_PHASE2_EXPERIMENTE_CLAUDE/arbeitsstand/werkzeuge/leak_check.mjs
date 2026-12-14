import fs from 'node:fs';
const ENG = '<arbeitsordner>/av289/avereth-engine';
const { foldChat } = await import(ENG + '/src/host.js');
const { truth } = await import(ENG + '/src/knowledge.js');
const src = fs.readFileSync('<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/engine/chats.js', 'utf8');
const chats = JSON.parse(src.slice(src.indexOf('=') + 1).trim().replace(/;\s*$/, ''));
const hits = new Map();
for (const [name, c] of Object.entries(chats)) {
  const chat = c.chat || c.messages || c;
  if (!Array.isArray(chat)) { console.log('skip', name, Object.keys(c)); continue; }
  for (let end = 1; end <= chat.length; end += 1) {
    let s; try { s = foldChat(chat, end).state; } catch { continue; }
    for (const id of s.scene?.present || []) {
      const e = s.entities?.[id]; if (!e || e.kind !== 'npc') continue;
      const all = truth(s, id, 'occupation');
      const lax = all[0]?.o || null;
      const strict = all.find((f) => (f.visibility || 'public') === 'public' || s.knowledge?.pc?.[f.id])?.o || null;
      if (lax !== strict) { const k = `${name}:${id}`; if (!hits.has(k)) hits.set(k, { end, lax, strict, vis: all.map(f=>f.visibility) }); }
    }
  }
}
console.log('Abweichungen', hits.size); for (const [k, v] of hits) console.log(k, JSON.stringify(v));
