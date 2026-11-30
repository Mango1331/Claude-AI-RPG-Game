import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, playerFacingLines } from '../../src/host.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { turnCardHtml, turnPairs } from '../../src/ui/view/turncard.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const outcomeOf = (r) => (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
test('lead: refused steps and refused arrivals against the turn card', () => {
    let turns = 0, refusedTurns = 0, told = 0, silent = 0, noCard = 0, shown = 0;
    for (const [name, chat] of [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
        const pairs = turnPairs(chat, 9999);
        for (const [u, r] of pairs) {
            turns++;
            const before = foldChat(chat.slice(0, u)).state, after = foldChat(chat.slice(0, r + 1)).state;
            const player = rec(chat[u]), answer = rec(chat[r]);
            const o = outcomeOf(player);
            const refused = (o?.resolutions || []).filter((x) => x.status === 'refused' && ['quest.turn_in', 'buy', 'sell', 'pay', 'give', 'go', 'quest.accept'].includes(x.type));
            const notArrived = (answer?.events || []).filter((e) => e.t === 'delta.rejected' && (e.d.item?.type === 'arrive' || (e.d.item?.type === 'expected' && e.d.rule === 'arrival_evidence')));
            if (!refused.length && !notArrived.length) continue;
            refusedTurns++;
            const m = turnChanges(before, after, player, answer, content);
            const notes = m.items.filter((i) => i.group === 'note' || /unterbrochen|nicht/.test(i.text));
            if (notes.length) told++; else { silent++; if (!turnCardHtml(m)) noCard++;
                if (shown++ < 5) console.log(name, `${u}->${r}`, '| refused', JSON.stringify(refused.map((x) => [x.type, x.reason])), '| rejected arrivals', JSON.stringify(notArrived.map((e) => [e.d.item?.type, e.d.rule])), '| card', JSON.stringify(m.items.map((i) => i.text)), '| player text', JSON.stringify(String(chat[u].mes).slice(0, 90))); }
        }
    }
    console.log('turn pairs', turns, '| with a refused game step or refused arrival', refusedTurns, '| card tells it', told, '| card silent', silent, '| of those no card at all', noCard);
});
