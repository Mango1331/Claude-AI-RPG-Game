// distinct archived turns with a refusal of game relevance and whether the card tells it at all
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { NOT_ARRIVED_RULES } = await mod('src/display.js');
const content = await loadContent();
let pairs = 0, turnsArr = 0, turnsCmd = 0, either = 0, eitherUntold = 0, steps = 0;
const TYPES = ['buy', 'pay', 'offer.accept', 'sell', 'quest.turn_in', 'quest.accept', 'give', 'go'];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const p = chat[u].extra?.avereth || null, a = chat[r].extra?.avereth || null, b = u > 0 ? st[u - 1] : empty;
        if (!b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        pairs++;
        const o = (p?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const native = (p?.events || []).some((e) => e.t === 'cmd.interpreted' && e.d?.source === 'native');
        const arr = (a?.events || []).some((e) => e.t === 'delta.rejected' && ((e.d.item?.type === 'arrive' && NOT_ARRIVED_RULES.has(e.d.rule)) || (e.d.item?.type === 'expected' && e.d.rule === 'arrival_evidence')));
        const ref = native ? [] : (o?.resolutions || []).filter((y) => y.status === 'refused' && !['walk stopped', 'rest interrupted', 'arrival pending'].includes(y.reason) && TYPES.includes(y.type));
        steps += ref.length;
        if (arr) turnsArr++; if (ref.length) turnsCmd++;
        if (!arr && !ref.length) continue;
        either++;
        const m = turnChanges(b, st[r], p, a, content);
        if (!m.items.some((x) => (x.group === 'note' || x.group === 'where') && ['warn', 'bad'].includes(x.tone))) eitherUntold++;
    }
}
console.log({ pairs, turnsWithRefusedArrival: turnsArr, turnsWithRefusedGameStep: turnsCmd, refusedGameSteps: steps, turnsWithEither: either, ofThoseCardHasNoWarningChipAtAll: eitherUntold });
