// Refused arrivals by the records themselves (delta.rejected arrive with a NOT_ARRIVED rule, or expected/arrival_evidence)
// against the turn card's visible chips; and refused planner-path commands of game relevance. Archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const { NOT_ARRIVED_RULES } = await mod('src/display.js');
const content = await loadContent();
const T = { pairs: 0, refusedArrival: 0, told: 0, notTold: 0, notToldNoCard: 0, byRule: {}, byRuleNotTold: {}, withGoKnown: 0, withGoNew: 0, withoutGo: 0 };
const cmds = {}; const ex = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const p = chat[u].extra?.avereth || null, a = chat[r].extra?.avereth || null, b = u > 0 ? st[u - 1] : empty;
        if (!b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        T.pairs++;
        const m = turnChanges(b, st[r], p, a, content);
        const texts = m.items.map((x) => x.text);
        const o = (p?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const rej = (a?.events || []).filter((e) => e.t === 'delta.rejected' && ((e.d.item?.type === 'arrive' && NOT_ARRIVED_RULES.has(e.d.rule)) || (e.d.item?.type === 'expected' && e.d.rule === 'arrival_evidence')));
        if (rej.length) {
            T.refusedArrival++;
            const told = texts.some((t) => /^Reise unterbrochen/.test(t));
            const gos = o?.auth?.gos || [];
            if (!gos.length) T.withoutGo++; else if (gos.some((g) => typeof g.to === 'string')) T.withGoKnown++; else T.withGoNew++;
            for (const e of rej) { T.byRule[e.d.rule] = (T.byRule[e.d.rule] || 0) + 1; if (!told) T.byRuleNotTold[e.d.rule] = (T.byRuleNotTold[e.d.rule] || 0) + 1; }
            if (told) T.told++; else { T.notTold++; if (!turnCardHtml(m)) T.notToldNoCard++; }
        }
        // planner-path refusals of game relevance (not a system action, not a halt reason)
        const native = (p?.events || []).some((e) => e.t === 'cmd.interpreted' && e.d?.source === 'native');
        if (!native) for (const x of (o?.resolutions || []).filter((y) => y.status === 'refused' && !['walk stopped', 'rest interrupted', 'arrival pending'].includes(y.reason) && ['buy', 'pay', 'offer.accept', 'sell', 'quest.turn_in', 'quest.accept', 'give', 'go', 'take', 'use', 'equip'].includes(y.type))) {
            const chip = texts.some((t) => /nicht erfolgt|nicht abgegeben|nicht angenommen|Nicht aufgenommen|Reise unterbrochen|Weiterreise|Nicht benutzt|Nicht ausgerüstet|Nicht ausgeführt/.test(t));
            const k = `${x.type} refused`; cmds[k] ||= { n: 0, chip: 0, reasons: {} }; cmds[k].n++; if (chip) cmds[k].chip++; cmds[k].reasons[x.reason] = (cmds[k].reasons[x.reason] || 0) + 1;
            if (!chip && ex.length < 4 && ['buy', 'quest.turn_in'].includes(x.type)) ex.push({ name, u, r, type: x.type, reason: x.reason, card: texts });
        }
    }
}
console.log(T);
for (const [k, v] of Object.entries(cmds)) console.log(k.padEnd(22), 'turns', String(v.n).padStart(3), 'card tells it', v.chip, '| reasons', JSON.stringify(v.reasons).slice(0, 260));
console.log(JSON.stringify(ex, null, 1));
