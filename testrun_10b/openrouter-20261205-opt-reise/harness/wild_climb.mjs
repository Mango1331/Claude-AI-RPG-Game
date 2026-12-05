// Wilderness places the extractor proposed under a place of a settlement that placeParent climbed out to the realm/region.
//   node wild_climb.mjs <run dir>...
import fs from 'node:fs';
import path from 'node:path';
for (const dir of process.argv.slice(2)) {
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    let n = 0;
    const places = {};
    for (const m of chat) {
        if (m.is_user) { n++; continue; }
        const a = m.extra?.avereth || {};
        const raw = JSON.stringify(a.extraction?.raw || {});
        for (const e of a.events || []) {
            if (e.t !== 'place.created') continue;
            const p = e.d.place; places[p.id] = p;
            if (p.kind !== 'wilderness') continue;
            const esc = p.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const mm = raw.match(new RegExp(`"name":"${esc}","kind":"wilderness","parent":("[^"]*"|null|\\{[^}]*\\})`));
            const proposed = mm ? mm[1] : '?';
            const pk = mm && /^"/.test(proposed) ? places[JSON.parse(proposed)]?.kind || (JSON.parse(proposed).startsWith('loc.') ? '?' : 'realm?') : '';
            if (proposed !== '?' && proposed !== 'null' && JSON.parse(proposed) !== p.parent) console.log(`${path.basename(path.dirname(dir))}/${path.basename(dir).slice(0, 15)} T${n} ${p.name} | proposed ${proposed} (${pk}) -> ${p.parent}`);
            else if (proposed === 'null') console.log(`${path.basename(path.dirname(dir))}/${path.basename(dir).slice(0, 15)} T${n} ${p.name} | proposed null (scene) -> ${p.parent}`);
        }
    }
}
