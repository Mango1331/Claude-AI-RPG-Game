// Probe 10 (catalog §3.7 Skill Stone, F2): a valid Skill Stone through the typed `use` turn: no planner, the Forge call stays.
import { content, SC, U20, foldChat, rec, typed, booked, types, outcome, out, actionPrefix, prepareGenerationAsync } from './lib.mjs';
import { stoneActivation } from '../engine/src/v4/growth.js';
import { returnStone } from '../engine/src/v4/living.js';
import { inventoryModel } from '../engine/src/ui/model/panes.js';
import { inventoryHtml } from '../engine/src/ui/view/hub.js';
import { validateActionSelection } from '../engine/src/action_input.js';
let found = 0;
for (const [id, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
    for (let n = 3; n <= chat.length && found < 2; n++) {
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter) continue;
        for (const o of Object.values(s.objects || {}).filter((x) => x.holder?.entity === 'pc')) {
            const st = stoneActivation(s, content, o), back = returnStone(s, content, o);
            if ((st && !st.refuse) || (back && !back.refuse)) {
                found++;
                const item = inventoryModel(s, content).groups.flatMap((g) => g.items).find((i) => i.id === o.id);
                out(`${id}@${n}`, { object: o.name, stone: !!st, back: !!back, useAs: item?.useAs });
                const html = inventoryHtml(inventoryModel(s, content));
                out('  pane button', (html.match(new RegExp(`<button[^>]*data-av-use-turn="${o.id.replace(/\./g, '\\.')}"[^>]*>[^<]*</button>`)) || [''])[0].slice(0, 200));
                const c = structuredClone(chat.slice(0, n)), calls = [];
                c.push({ mes: `Benutzen: ${o.name}`, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(c), encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'use', object: o.id }, text: `Benutzen: ${o.name}`, label: `Benutzen: ${o.name}` } } });
                let r; try { r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async (q) => { calls.push(q.purpose); if (q.purpose.startsWith('forge')) return JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name: 'Probe Skill', flavor: 'x' })) }); throw new Error('unexpected ' + q.purpose); } }); } catch (e) { r = { action: 'threw ' + e.message }; }
                out('  typed use: action / calls', [r.action, calls]);
                out('  booked', booked(c).map((e) => e.t));
                out('  line', outcome(c)?.actions?.[0]?.slice(0, 200));
                break;
            }
        }
    }
}
out('states with a usable stone found', found);
