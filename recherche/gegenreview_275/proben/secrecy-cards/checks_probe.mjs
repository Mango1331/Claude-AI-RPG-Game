// Every check.recorded of the archive set: what the turn card tells of it and what the System panel of that reply told.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
const kinds = {}; const ex = {};
let pulseRolled = 0, pulseOnCard = 0, cardsAll = 0;
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const p = chat[u].extra?.avereth || null, a = chat[r].extra?.avereth || null, b = u > 0 ? st[u - 1] : empty;
        if (!b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        const m = turnChanges(b, st[r], p, a, content); cardsAll++;
        const all = [...m.items.map((x) => x.text), ...m.details].join('\n');
        const evs = [...(p?.events || []), ...(a?.events || [])];
        const pr = evs.filter((e) => e.t === 'pulse.rolled'); pulseRolled += pr.length;
        if (pr.length && /pulse|PULSE|Ereigniswurf|Begegnungswurf/i.test(all)) pulseOnCard++;
        for (const pe of pr) if (Number.isFinite(pe.d.roll) && new RegExp(`d100 ${pe.d.roll}\\b`).test(all) && !evs.some((e) => e.t === 'check.recorded' && e.d.roll === pe.d.roll)) pulseOnCard++;
        const panel = playerFacingLines(a?.panel || '').map((l) => l.replace(/^`|`$/g, ''));
        for (const e of evs.filter((x) => x.t === 'check.recorded')) {
            const c = e.d;
            const k = `${c.search ? 'search' : c.aim ? `feature:${c.aim}` : /stealth/i.test(c.what || '') ? c.what : c.by === 'narrator' ? 'narrator check' : 'other'} ${c.automatic ? 'automatic' : c.success ? 'success' : 'failure'}`;
            kinds[k] = (kinds[k] || 0) + 1;
            ex[k] ||= { name, u, r, record: JSON.stringify(c).slice(0, 260), chip: m.items.filter((x) => x.group === 'check').map((x) => x.text), details: m.details.filter((d) => /d100/.test(d)), panel: panel.filter((l) => /CHECK|SEARCH|STEALTH/.test(l)).map((l) => l.slice(0, 170)) };
        }
    }
}
console.log('check.recorded kinds', kinds);
console.log('pulse.rolled events in paired turns:', pulseRolled, '| turn cards that tell a PULSE roll:', pulseOnCard, 'of', cardsAll);
for (const [k, v] of Object.entries(ex)) console.log(`\n# ${k}\n`, JSON.stringify(v, null, 1));
