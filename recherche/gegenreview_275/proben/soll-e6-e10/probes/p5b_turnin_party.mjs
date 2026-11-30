// Probe 5b: a turn-in the desk splits with a companion: what the pane shows, what the check previews, what is paid.
import { content, SC, foldChat, typed, booked, out } from './lib.mjs';
import { validateActionSelection } from '../engine/src/action_input.js';
import { questsModel } from '../engine/src/ui/model/panes.js';
import { questsHtml } from '../engine/src/ui/view/hub.js';
let n = 0;
for (const [id, sc] of Object.entries(SC)) {
    for (let i = 5; i <= sc.chat.length; i += 1) {
        let s; try { s = foldChat(sc.chat, i).state; } catch { continue; }
        if (!s?.entities?.pc?.sheet || s.mode !== 'story') continue;
        const list = questsModel(s, content).filter((q) => q.turnIn?.ok);
        for (const q of list) {
            const work = s.quests[q.id].party_work;
            const check = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q.id }, s, content);
            if (!check.ok) continue;
            if (check.preview.net === check.preview.pay && !work) continue;
            n++;
            const html = questsHtml(questsModel(s, content));
            out(`${id}@${i}`, { title: q.title, payout: q.reward, preview: check.preview, party_work: work, button: (html.match(/data-av-turnin="[^"]*">([^<]*)</) || [])[1] });
            const a = structuredClone(sc.chat.slice(0, i)), coin0 = s.entities.pc.sheet.coin_cp;
            await typed(a, { kind: 'quest.turn_in', quest: q.id }, { text: 'Abgeben' });
            out('   PC coin delta after the typed turn-in', foldChat(a).state.entities.pc.sheet.coin_cp - coin0);
            out('   coin/claim events', booked(a).filter((e) => /coin|claim|party/.test(e.t)).map((e) => [e.t, e.d.id ?? e.d.who ?? '', e.d.delta ?? e.d.amount ?? '']));
            if (n >= 2) break;
        }
        if (n >= 2) break;
    }
    if (n >= 2) break;
}
out('states found', n);
