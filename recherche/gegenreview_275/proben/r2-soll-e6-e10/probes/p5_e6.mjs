// Probe 5 (E6): what the turn-in shows against what it pays with a companion; the first board look of a day through
// the typed choice (generator call, no planner; a failing generator books nothing); the quest model's reasons.
import { content, SC, U20, foldChat, rec, typed, planned, booked, events, types, outcome, out, prepareGenerationAsync, actionPrefix } from './lib.mjs';
import { validateActionSelection } from '../engine/src/action_input.js';
import { questsModel, boardHere } from '../engine/src/ui/model/panes.js';
import { questsHtml } from '../engine/src/ui/view/hub.js';
import { hallOf } from '../engine/src/v4/domain.js';

// (a) s08_handel at 46: Ossen is credited with the dock bear before the turn-in
{
    const chat = structuredClone(SC.s08_handel.chat.slice(0, 46)), s = foldChat(chat).state;
    const list = questsModel(s, content);
    for (const q of list.filter((x) => x.guild)) {
        const check = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q.id }, s, content);
        out('\n(a) contract', [q.title, 'reward(model)', q.reward, 'turnIn', q.turnIn, 'check.ok', check.ok, 'preview', check.preview || check.reason]);
        const html = questsHtml(list);
        out('  button text', (html.match(/data-av-turnin="[^"]*">([^<]*)</) || [])[1] || (html.match(/>Abgeben[^<]*</) || [])[0]);
        if (check.ok) {
            const a = structuredClone(chat), coin0 = s.entities.pc.sheet.coin_cp;
            await typed(a, { kind: 'quest.turn_in', quest: q.id }, { text: 'Abgeben' });
            out('  coin delta of the PC after the typed turn-in', foldChat(a).state.entities.pc.sheet.coin_cp - coin0);
            out('  coin events', booked(a).filter((e) => e.t === 'coin.changed').map((e) => [e.d.id, e.d.delta, e.d.why]));
        }
    }
    out('  here is a hall', !!hallOf(s, s.scene.at));
}
// (b) the first look at the board of a day through the typed choice
{
    let found = null;
    for (const [id, sc] of Object.entries(SC)) {
        for (let n = 5; n <= sc.chat.length && !found; n += 2) {
            let s; try { s = foldChat(sc.chat, n).state; } catch { continue; }
            if (!s?.entities?.pc?.sheet || s.mode !== 'story' || !boardHere(s)) continue;
            const chat = structuredClone(sc.chat.slice(0, n)), calls = [];
            chat.push({ mes: 'Gildenbrett lesen', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'board.read' }, text: 'Gildenbrett lesen', label: 'Gildenbrett lesen' } } });
            let r; try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); return 'not json'; } }); } catch (e) { r = { action: 'threw ' + e.message.slice(0, 80) }; }
            if (calls.length) found = { id, n, calls, action: r.action, notice: (r.notice || '').slice(0, 120), panels: (r.panels || []).join(' | ').slice(0, 200), types: types(chat), board: rec(chat.at(-1))?.board };
        }
        if (found) break;
    }
    out('\n(b) typed board.read on a day without a board (generator answers rubbish)', found);
}
// (c) the reasons of the quest model outside a hall, ready and not ready
{
    for (const [n, label] of [[15, 'hall, not ready'], [17, 'road, not ready'], [53, 'road, ready?'], [67, 'hall, ready']]) {
        const s = foldChat(SC.s01_stadt.chat, n).state;
        out(`\n(c) s01_stadt@${n} (${label})`, questsModel(s, content).map((q) => ({ t: q.title.slice(0, 28), ready: q.ready, turnIn: q.turnIn, hall: q.hallName, target: q.targetName, readyText: (q.readyText || '').slice(0, 70) })));
    }
}
