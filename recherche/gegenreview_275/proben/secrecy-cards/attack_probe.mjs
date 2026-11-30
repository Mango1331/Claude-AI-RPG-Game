// F4: "Angreifen…" on a person card against the targets "Kampf beginnen" can show (availableActions().targets; the
// composer draws the fight control only when that list is not empty: action_composer.js:333).
import { mod, fixture, content as loadContent } from './lib.mjs';
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const ai = await mod('src/action_input.js');
const { tacticalHere } = await mod('src/v4/scene_handles.js');
const content = await loadContent();
const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
for (const [k, n] of [['s08_handel', 55], ['s07_kampf', 25], ['s01_stadt', 67], ['s02_gildenbrett', 15], ['s09_party', 41]]) {
    const s = foldChat(SC[k].chat, n).state;
    const t = ai.availableActions(s, content);
    console.log(`\n${k}@${n}: place ${s.scene.place}; relevant=${JSON.stringify(s.scene.relevant)} threats=${JSON.stringify(s.scene.threats)}`);
    console.log('  targets of "Kampf beginnen":', t.targets.map((x) => `${x.label}·${x.band}`).join(', ') || '(none: the control is not drawn)');
    for (const p of peopleModel(s, content)) console.log(`  card ${p.label.padEnd(28)} band=${String(p.band).padEnd(8)} Angreifen…=${p.actions.attack}  in target list=${t.targets.some((x) => x.id === p.id)}`);
    // would the engine accept the attack the mark prepares? (the composer's own check of the draft)
    const basic = t.actions.find((a) => a.kind === 'attack');
    for (const p of peopleModel(s, content).filter((x) => x.actions.attack && !t.targets.some((y) => y.id === x.id)).slice(0, 1)) {
        const v = ai.validateActionSelection({ id: 'probe', kind: 'attack', skill: basic.skill, target: p.id, approach: false }, s, content);
        console.log(`  draft "${basic.label} → ${p.label}" valid for the engine: ${v.ok}${v.ok ? '' : ` (${v.reason})`}`);
    }
}
