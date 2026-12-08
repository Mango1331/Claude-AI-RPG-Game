import { loadChat } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { placeLabel, placeWords } from '../../src/v4/place_book.js';
for (const f of process.argv.slice(2)) {
    let s;
    try { s = foldChat(loadChat(f)).state; } catch (e) { console.log(f, 'fold fails', e.message.slice(0, 80)); continue; }
    const all = Object.values(s.places);
    for (const p of all.filter(p => p.population && p.by === 'guild')) {
        const L = placeLabel(p.name);
        for (const o of all) {
            if (o.id === p.id || o.kind === 'settlement') continue;
            const l = placeLabel(o.name);
            if (l.endsWith(' ' + L) || L.endsWith(' ' + l)) console.log(f.split('/').slice(-2).join('/'), 'HABITAT', JSON.stringify(p.name), p.id, '~', JSON.stringify(o.name), o.id, o.by || '');
        }
    }
}
