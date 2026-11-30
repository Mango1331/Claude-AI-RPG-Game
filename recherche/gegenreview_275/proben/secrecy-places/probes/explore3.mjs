// per prefix of a chat: where he is, the situation, hidden things in state, the unexplored stubs
import { foldChat, fixtures, T, SEC, D, content } from './lib_ui.mjs';
import { loadChat } from './lib_chats.mjs';
const FX = fixtures();
const spec = process.argv[2] || 'u20';
const chat = spec === 'u20' ? FX.U20.chat : spec.startsWith('sc:') ? FX.SC[spec.slice(3)].chat : loadChat(spec);
let last = '';
for (let n = 1; n <= chat.length; n++) {
    const s = foldChat(chat, n).state;
    if (!s.scene?.at || !s.places?.[s.scene.at]) continue;
    const sit = T.travelSituation(s);
    const t = T.travelOptions(s, content);
    const root = D.trueDungeonOf(s, s.scene.at);
    const pos = SEC.positionOf(s, s.scene.at);
    const len = pos && pos.k ? SEC.trackLength(s, pos.root, pos.level) : null;
    const hid = Object.values(s.features || {}).filter((f) => f.hidden).map((f) => `${f.id}@${f.at.split('.').pop()}:${f.status}`).join(',');
    const line = `${s.scene.at} ${sit.kind} k=${pos?.k ?? '-'}/${len ?? '-'} enc=${!!s.encounter} blocked=${t.blocked || '-'} stubs=[${t.options.filter((o) => typeof o.to === 'object' && o.to).map((o) => o.label + (o.disabled ? ' (X)' : '')).join(' | ')}] hiddenFeat=[${hid}] opts=${t.options.length}`;
    if (line !== last) console.log(String(n - 1).padStart(4), line);
    last = line;
}
