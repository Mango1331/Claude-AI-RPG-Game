// System panel: which engine lines reach the player (playerFacingLines), over the archive set; refusal reasons; and
// whether the turn card tells a game-relevant refusal the panel tells.
import fs from 'node:fs';
import { mod, content as loadContent, R } from './lib.mjs';
import { chatSet } from './chats.mjs';
import { secretsOf, searchIn } from './secrets.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
const kinds = {}, dropped = {}, reasons = {}, secretHits = [], refusalNoChip = {}, refusalEx = {}, examples = {};
const head = (l) => { const t = l.replace(/^`|`$/g, ''); const m = /^([A-Z][A-Z0-9 '\/&-]{2,40}?)(?: —| ·|:| \(|$)/.exec(t); return m ? m[1].trim() : (/^\[SYSTEM/.test(t) ? t.split(']')[0] + ']' : t.slice(0, 18)); };
let pairsN = 0, panels = 0;
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    const pairOf = new Map(turnPairs(chat, 99999).map(([u, r]) => [r, u]));
    for (let i = 0; i < chat.length; i++) {
        const r = chat[i].extra?.avereth; if (!r?.panel || chat[i].is_user) continue;
        panels++;
        const all = String(r.panel).split('\n').filter(Boolean);
        const shown = playerFacingLines(r.panel);
        const shownSet = new Set(shown);
        for (const l of shown) { const k = head(l); kinds[k] = (kinds[k] || 0) + 1; examples[k] ||= l.slice(0, 230); }
        for (const l of all) if (!shownSet.has(l)) { const k = head(l); dropped[k] = (dropped[k] || 0) + 1; }
        for (const l of shown) { const m = /^`?ACTION (?:NOT POSSIBLE|NEEDS CLARIFICATION) — .*?(?:→ )?([\w.]+): (.+?)`?$/.exec(l); if (m) reasons[`${m[1]}: ${m[2]}`] = (reasons[`${m[1]}: ${m[2]}`] || 0) + 1; }
        // secrets of the state after the reply and before the player message in the shown lines
        const u = pairOf.get(i);
        const secrets = [...secretsOf(st[i]), ...(u != null && u > 0 ? secretsOf(st[u - 1]) : [])].filter((x) => !['secret_fact_pc', 'floor_manifest'].includes(x.cat));
        for (const h of searchIn(shown.join('\n'), secrets)) secretHits.push({ name, i, cat: h.cat, token: h.token, note: h.note, line: shown.find((l) => (h.re ? h.re.test(l) : l.toLowerCase().includes(h.token.toLowerCase())))?.slice(0, 260) });
        if (u == null) continue;
        pairsN++;
        const b = u > 0 ? st[u - 1] : empty;
        if (!b?.entities?.pc?.sheet || !st[i]?.entities?.pc?.sheet) continue;
        const m = turnChanges(b, st[i], chat[u].extra?.avereth || null, r, content);
        const warn = m.items.filter((x) => ['note', 'where'].includes(x.group) && ['warn', 'bad'].includes(x.tone));
        for (const l of shown) {
            const t = l.replace(/^`|`$/g, '');
            const k = /^(ACTION NOT POSSIBLE|ACTION NEEDS CLARIFICATION|NOT BOUGHT|NOT SOLD|TURN-IN REFUSED|NOT ACCEPTED|NOT ARRIVED|PAYMENT CARD — NOT PAID|WORLD NOT RECORDED|NOT OFFERED|NOT A BINDING OFFER|NOT A BINDING BID|QUEST STILL ACTIVE|NOT TAKEN|NOT DONE)/.exec(t)?.[1];
            if (!k) continue;
            const sub = k.startsWith('ACTION') ? `${k} [${(/(?:→ )?([\w.]+): /.exec(t.split(' — ').slice(1).join(' — ')) || [])[1] || '?'}]` : k;
            const key = `${sub} => card ${warn.length ? 'has a warning chip' : 'has NO warning chip'}`;
            refusalNoChip[key] = (refusalNoChip[key] || 0) + 1;
            if (!warn.length) refusalEx[sub] ||= { name, u, r: i, line: t.slice(0, 200), items: m.items.map((x) => x.text) };
        }
    }
}
fs.writeFileSync(`${R}/agents/secrecy-cards/panel_lines_result.json`, JSON.stringify({ kinds, dropped, reasons, secretHits, refusalNoChip, refusalEx, examples }, null, 1));
const sort = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]));
console.log('panels', panels, 'pairs', pairsN);
console.log('SHOWN kinds', sort(kinds));
console.log('DROPPED kinds', sort(dropped));
console.log('secret hits', secretHits.length, JSON.stringify(secretHits.slice(0, 12), null, 0));
console.log('refusal vs chip', sort(refusalNoChip));
