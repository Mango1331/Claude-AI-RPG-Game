// Turn cards on a regenerate (ST deletes the last answer, then a new one arrives) and on a swipe, on the 843-message
// chat: fold calls of the projection, how many start at message 0, time. (E4 row 7: "höchstens ein Durchlauf beim Laden
// und ein Nachfold je Antwort".)
import { foldChat, createProjection, LONG843, U20, content, mod, ms } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
for (const [name, src] of [['User20 (53)', U20().chat], ['guild-warrior (843)', LONG843()]]) {
    const chat = structuredClone(src);
    let calls = 0, zero = 0, folded = 0;
    const fold = (c, end = c.length, start = null) => { calls++; if (!start) zero++; folded += end - (start?.index ?? 0); return foldChat(c, end, start); };
    const p = createProjection({ fold });
    const cards = () => p.turns(chat, turnPairs(chat), (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    const step = (label, change) => { change(); calls = 0; zero = 0; folded = 0; const t = performance.now(); p.current(chat); cards(); console.log(`  ${label.padEnd(58)} ${String(ms(performance.now() - t)).padStart(7)} ms · ${calls} fold calls · ${zero} from message 0 · ${folded} messages folded`); };
    console.log(name);
    step('load (first read and 12 cards)', () => {});
    step('nothing changed', () => {});
    const last = chat.at(-1);
    for (let k = 0; k < 3; k++) {
        step(`regenerate ${k + 1}: last answer deleted (MESSAGE_DELETED)`, () => { chat.length -= 1; p.invalidate(chat.length); });
        step(`regenerate ${k + 1}: new answer arrived`, () => { chat.push(structuredClone(last)); });
    }
    step('swipe of the last answer (text and record object)', () => { const m = chat.at(-1); m.swipe_id = (m.swipe_id ?? 0) + 1; m.mes += ' x'; m.extra = structuredClone(m.extra); });
    step('one further turn (2 messages appended)', () => { chat.push(structuredClone(src.at(-2)), structuredClone(src.at(-1))); });
}
