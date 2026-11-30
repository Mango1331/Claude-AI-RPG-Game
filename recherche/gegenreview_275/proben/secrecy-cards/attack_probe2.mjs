// F4 over the archive set: person cards that offer "Angreifen…" while the person is no target of "Kampf beginnen", and
// whether the engine would take the typed attack the mark prepares (validateActionSelection of Basic Attack on them).
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const ai = await mod('src/action_input.js');
const content = await loadContent();
const T = { calmStates: 0, offers: 0, offersNotInTargetList: 0, statesWithSuchAnOffer: 0, statesWhereNoFightControlAtAll: 0, ofThoseEngineWouldRefuseTheDraft: 0, reasons: {}, kinds: {} };
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].is_user || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead' || s.mode === 'creation') continue;
        T.calmStates++;
        const a = ai.availableActions(s, content), listed = new Set(a.targets.map((t) => t.id));
        const basic = a.actions.find((x) => x.kind === 'attack');
        const cards = peopleModel(s, content).filter((p) => p.actions.attack);
        T.offers += cards.length;
        const miss = cards.filter((p) => !listed.has(p.id));
        T.offersNotInTargetList += miss.length;
        if (miss.length) { T.statesWithSuchAnOffer++; if (!listed.size) T.statesWhereNoFightControlAtAll++; }
        for (const p of miss) {
            T.kinds[p.kind] = (T.kinds[p.kind] || 0) + 1;
            if (!basic) continue;
            const v = ai.validateActionSelection({ id: 'probe', kind: 'attack', skill: basic.skill, target: p.id, approach: false }, s, content);
            if (!v.ok) { T.ofThoseEngineWouldRefuseTheDraft++; T.reasons[v.reason] = (T.reasons[v.reason] || 0) + 1; }
        }
    }
}
console.log(T);
