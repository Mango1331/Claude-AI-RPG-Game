import fs from 'node:fs';
const ENG = '<arbeitsordner>/av289/avereth-engine';
const { foldChat } = await import(ENG + '/src/host.js');
const src = fs.readFileSync('<repo>/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/engine/chats.js', 'utf8');
const chats = JSON.parse(src.slice(src.indexOf('=') + 1).trim().replace(/;\s*$/, ''));
const hits = new Map();
for (const [name, c] of Object.entries(chats)) {
  const chat = c.chat || c.messages || c; if (!Array.isArray(chat)) continue;
  for (let end = 1; end <= chat.length; end++) {
    let s; try { s = foldChat(chat, end).state; } catch { continue; }
    for (const id of s.scene?.present || []) {
      const conc = (s.scene?.concealed || []).includes(id), full = s.scene?.positions?.[id]?.cover === 'full';
      if (conc || full) { const k = `${name}:${id}`; if (!hits.has(k)) hits.set(k, { end, conc, full, enc: !!s.encounter }); }
    }
  }
}
console.log('Fälle', hits.size); for (const [k, v] of hits) console.log(k, JSON.stringify(v));
