// How often do the hidden states of interest occur in the archived chats? (events of the records)
import { listChatFiles, loadChat } from './lib_chats.mjs';
const files = listChatFiles();
let nChats = 0, nMsgs = 0;
const tally = {};
const examples = {};
const hit = (k, file, i, extra) => { tally[k] = (tally[k] || 0) + 1; (examples[k] ||= []); if (examples[k].length < 4) examples[k].push(`${file.replace('/home/user/Claude-AI-RPG-Game/', '')}#${i} ${extra || ''}`); };
const chatsWith = {};
for (const file of files) {
    let chat; try { chat = loadChat(file); } catch (e) { continue; }
    if (!chat.length) continue;
    nChats++; nMsgs += chat.length;
    const seenHere = new Set();
    chat.forEach((m, i) => {
        const r = m?.extra?.avereth || (m?.extra && Object.values(m.extra).find((v) => v && typeof v === 'object' && Array.isArray(v.events)));
        if (!r?.events) return;
        for (const e of r.events) {
            const mark = (k, x) => { hit(k, file, i, x); seenHere.add(k); };
            if (e.t === 'feature.set' && e.d?.feature?.hidden) mark(`feature.hidden.${e.d.feature.kind}.${e.d.feature.status}.${e.d.feature.trigger || '-'}${e.d.feature.on ? '.on' : ''}`, e.d.feature.name);
            if (e.t === 'link.set' && e.d?.link?.hidden) mark('link.hidden', `${e.d.link.a}->${e.d.link.b} ${e.d.link.name || ''}`);
            if (e.t === 'link.set' && e.d?.link?.feature) mark('link.with_feature', `${e.d.link.id} ${e.d.link.feature} hidden=${e.d.link.hidden}`);
            if (e.t === 'place.updated' && e.d?.set?.known === 'false') mark('place.disproved', e.d.id);
            if (e.t === 'place.updated' && e.d?.set?.dungeon && (e.d.set.dungeon.hidden || []).length) mark('dungeon.hidden_fields', `${e.d.id} ${JSON.stringify(e.d.set.dungeon.hidden)}`);
            if (e.t === 'place.updated' && e.d?.set?.dungeon && e.d.set.dungeon.real && !(e.d.set.dungeon.guild || []).length) mark('dungeon.real_no_guild', `${e.d.id} hidden=${JSON.stringify(e.d.set.dungeon.hidden)}`);
            if (e.t === 'place.created' && e.d?.place?.known === 'reported') mark(`place.reported.by_${e.d.place.by}`, e.d.place.id);
            if (e.t === 'place.created') mark(`place.created.by_${e.d.place.by}.${e.d.place.kind}`, e.d.place.id);
            if (e.t === 'fact.asserted' || e.t === 'fact.set' || e.t === 'fact.added') { const f = e.d?.fact || e.d; if (f?.visibility === 'secret') mark(`fact.secret.${f.p}`, `${f.s} ${String(f.o).slice(0, 50)}`); }
        }
    });
    for (const k of seenHere) chatsWith[k] = (chatsWith[k] || 0) + 1;
}
console.log('chat files', files.length, 'loaded', nChats, 'messages', nMsgs);
for (const k of Object.keys(tally).sort()) console.log(String(tally[k]).padStart(6), 'events in', String(chatsWith[k]).padStart(4), 'chats ', k, '\n         e.g.', (examples[k] || []).slice(0, 2).join('\n              '));
