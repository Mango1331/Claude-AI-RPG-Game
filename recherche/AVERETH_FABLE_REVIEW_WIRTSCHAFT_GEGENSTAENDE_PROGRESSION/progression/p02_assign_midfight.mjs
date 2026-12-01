// #assign through the product command path: limits, and what a mid-fight assignment does to the running encounter
import { imp } from './lib.mjs';
const { loadProductContent, Game } = await imp('tests/helpers.js');
const { awardXp } = await imp('src/progression.js');
const { applyEvent } = await imp('src/state.js');
const { scaleCreature } = await imp('src/npcgen.js');
const { deriveCharacter } = await imp('src/derived.js');
const content = await loadProductContent();
const g = new Game(content); g.input('Warrior'); const pool = content.classes.get('warrior').skill_pool.slice(0,2).map(id=>content.skills.get(id).name).join(' + '); g.input(pool);
console.log('ruleset', g.state.meta.ruleset, 'mode', g.state.mode, 'skills', Object.keys(g.state.entities.pc.sheet.skills));
// level up via the product function, booked through the log
const ev = awardXp(g.state.entities.pc.sheet, 230, content, 'probe'); g.log.push(...ev); ev.forEach(e => applyEvent(g.state, e));
const sh = () => g.state.entities.pc.sheet;
console.log('after award: L', sh().level, 'xp', sh().xp, 'free', sh().free_points);
for (const cmd of ['#assign VIT 11', '#assign VIT 2 VIT 2', '#assign VIT 2.5', '#assign VIT -1', '#assign luck 1', '#assign VIT 0']) { const r = g.input(cmd); console.log(cmd, '=>', (r.command?.panels||r.panels||[]).join(' | ').slice(0,120), '| free', sh().free_points); }
// a creature and a fight
const p = scaleCreature(content.anchors.get('wolf'), 1, 'normal', content);
const add = (e) => { g.log.push(e); applyEvent(g.state, e); };
add({ t: 'entity.created', d: { entity: { id: 'mon.wolf', kind: 'creature', name: null, descriptors: ['wolf'], anchor: 'wolf', species: 'wolf', status: 'alive', location: g.state.scene.location, profile: { ...p, max_hp: 400, hp: 400 } } } });
add({ t: 'scene.entered', d: { id: 'mon.wolf', band: 'ENGAGED', cover: 'none' } });
add({ t: 'scene.awareness', d: { id: 'mon.wolf', level: 'aware' } });
let r = g.input('I attack the wolf');
console.log('encounter', !!g.state.encounter, g.state.encounter?.id, 'pc fixed max_hp', g.state.encounter?.combatants.pc.fixed.max_hp, 'STR', g.state.encounter?.combatants.pc.fixed.stats?.STR, 'sheet hp', sh().hp);
r = g.input('#assign VIT 3 STR 2');
console.log('mid-fight assign =>', (r.command?.panels||[]).join(' | ').slice(0,160));
console.log('sheet: VIT', sh().stats.VIT, 'STR', sh().stats.STR, 'free', sh().free_points, 'derived maxHp', deriveCharacter(sh(), content).maxHp);
console.log('encounter snapshot: max_hp', g.state.encounter?.combatants.pc.fixed.max_hp, 'STR', g.state.encounter?.combatants.pc.fixed.stats?.STR, 'def', g.state.encounter?.combatants.pc.fixed.def);
r = g.input('I attack the wolf');
const rec = r.events.find(e => e.t === 'encounter.updated')?.d.encounter.log?.findLast(x => x.actor === 'pc');
console.log('next attack record uses', JSON.stringify(rec?.strikes?.[0]?.steps || rec)?.slice(0, 300));
console.log('snapshot after next turn: max_hp', g.state.encounter?.combatants.pc.fixed.max_hp, 'STR', g.state.encounter?.combatants.pc.fixed.stats?.STR);
