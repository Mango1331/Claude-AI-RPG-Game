// People cards in a fight: the distance on the card against the fight's own distance (the combat HUD's), and the
// "Angreifen…" jump against the target list of "Kampf beginnen"; over the archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { availableActions } = await mod('src/action_input.js');
const { lineBand } = await mod('src/party_line.js');
const { worldRows } = await mod('src/hud.js');
const content = await loadContent();
let fightStates = 0, fightCards = 0, wrongBand = 0, noBandShown = 0, calmStates = 0, attackNoTarget = 0, attackCards = 0, statesWithDeadEnd = 0, deadEndNoTargets = 0;
const ex = [], ex2 = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].is_user) continue;
        const people = peopleModel(s, content);
        if (s.encounter) {
            fightStates++;
            for (const p of people) {
                const c = s.encounter.combatants?.[p.id]; if (!c || p.dead) continue;
                fightCards++;
                const fb = s.encounter.line && Object.hasOwn(s.encounter.line.x, p.id) ? lineBand(s.encounter.line, 'pc', p.id) : c.current?.band;
                if (c.current?.defeated || c.current?.escaped) continue;
                if (p.band !== fb) { wrongBand++; if (!p.band) noBandShown++; if (ex.length < 6) ex.push({ name, i, id: p.id, label: p.label, card: p.band, fight: fb, scene: s.scene.positions?.[p.id]?.band || null }); }
            }
        } else if (!s.pending_combat?.length && s.entities.pc.status !== 'dead') {
            calmStates++;
            const targets = new Set(availableActions(s, content).targets.map((t) => t.id));
            const attackable = people.filter((p) => p.actions.attack);
            attackCards += attackable.length;
            const miss = attackable.filter((p) => !targets.has(p.id));
            attackNoTarget += miss.length;
            if (miss.length) { statesWithDeadEnd++; if (!targets.size) deadEndNoTargets++; if (ex2.length < 5) ex2.push({ name, i, miss: miss.map((p) => `${p.label} [${p.kind}, band ${p.band}]`), targets: targets.size }); }
        }
    }
}
console.log({ fightStates, fightCards, wrongBand, noBandShown, calmStates, attackCards, attackNoTarget, statesWithDeadEnd, deadEndNoTargets });
console.log(JSON.stringify(ex, null, 1));
console.log(JSON.stringify(ex2, null, 1));
