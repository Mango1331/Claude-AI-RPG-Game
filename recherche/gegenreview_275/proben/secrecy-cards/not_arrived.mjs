// Refused arrivals ("NOT ARRIVED" in the System panel) against the turn card, over the archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
let total = 0, withChip = 0, noCard = 0, onlyDetail = 0; const rules = {}, ex = [];
const cat = { buyRefusedPanel: 0, buyChip: 0, turnInRefused: 0, turnInChip: 0, goRefused: 0, goChip: 0 };
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const a = chat[r].extra?.avereth, b = u > 0 ? st[u - 1] : empty;
        if (!a?.panel || !b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        const shown = playerFacingLines(a.panel).map((l) => l.replace(/^`|`$/g, ''));
        const m = turnChanges(b, st[r], chat[u].extra?.avereth || null, a, content);
        const texts = m.items.map((x) => x.text);
        const na = shown.find((l) => /^NOT ARRIVED/.test(l));
        if (na) {
            total++;
            const rej = (a.events || []).filter((e) => e.t === 'delta.rejected' && e.d.item?.type === 'arrive').map((e) => e.d.rule);
            for (const x of rej) rules[x] = (rules[x] || 0) + 1;
            const chip = texts.some((t) => /^Reise unterbrochen/.test(t));
            if (chip) withChip++; else { if (!turnCardHtml(m)) noCard++; if (m.details.some((d) => /^arrive abgelehnt/.test(d))) onlyDetail++; if (ex.length < 5) ex.push({ name, u, r, player: String(chat[u].mes).slice(0, 110), panel: na, gos: (chat[u].extra?.avereth?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome?.auth?.gos?.map((g) => g.to || g.name) || [], card: texts, details: m.details }); }
        }
        if (shown.some((l) => /^NOT BOUGHT|ACTION NOT POSSIBLE — .*→ (buy|pay|offer\.accept): (?!arrival pending)/.test(l))) { cat.buyRefusedPanel++; if (texts.some((t) => /Kauf nicht|Zahlung nicht/.test(t))) cat.buyChip++; }
        if (shown.some((l) => /^TURN-IN REFUSED|ACTION NOT POSSIBLE — .*→ quest\.turn_in: /.test(l))) { cat.turnInRefused++; if (texts.some((t) => /Auftrag nicht abgegeben/.test(t))) cat.turnInChip++; }
        if (shown.some((l) => /^ACTION NOT POSSIBLE — .*→ go: /.test(l))) { cat.goRefused++; if (texts.some((t) => /Reise unterbrochen|Weiterreise nicht/.test(t))) cat.goChip++; }
    }
}
console.log({ notArrivedPanels: total, cardTellsIt: withChip, noCardAtAll: noCard, onlyInFoldedDetails: onlyDetail, rules });
console.log(cat);
console.log(JSON.stringify(ex, null, 1));
