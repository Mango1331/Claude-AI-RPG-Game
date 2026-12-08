import { loadChat } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { attributeVariant } from '../../src/v4/place_book.js';
for (const f of process.argv.slice(2)) {
    let s;
    try { s = foldChat(loadChat(f)).state; } catch (e) { console.log(f, 'fold fails', String(e.message).slice(0, 80)); continue; }
    const all = Object.values(s.places).filter(p => p.kind !== 'settlement' && p.kind !== 'realm');
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++)
        if (attributeVariant(all[i].name, all[j].name)) console.log(f.split('/').slice(-3).join('/'), JSON.stringify(all[i].name), all[i].by || '', '~', JSON.stringify(all[j].name), all[j].by || '');
}
