// Refutation probes on the pure progression functions (product modules, product content)
import { imp } from './lib.mjs';
const { loadProductContent, Game } = await imp('tests/helpers.js');
const { defeatXp, questXp, splitPool, awardXp } = await imp('src/progression.js');
const { advancePp, learnSkill, promotionPp, ppAward } = await imp('src/skills.js');
const { rankOf } = await imp('src/derived.js');
const { applyEvent, fold } = await imp('src/state.js');
const content = await loadProductContent();
// R1 integrality of Defeat XP / Quest XP
let bad = 0, n = 0;
for (let lvl = 1; lvl <= 110; lvl++) for (const type of ['normal', 'elite', 'boss', undefined]) for (const pr of content.rules.ranks.order) for (const st of [1, 1.0333, 1.37, 2.5, Math.SQRT2]) { const x = defeatXp(lvl, type, pr, content, st); n++; if (!Number.isInteger(x) || x < 0) bad++; }
for (let lvl = 1; lvl <= 110; lvl++) for (const t of ['minor', 'standard', 'dangerous', 'major', 'weird', undefined]) { const x = questXp(lvl, t, content); n++; if (!Number.isInteger(x)) bad++; }
console.log('R1 defeatXp/questXp non-integer results:', bad, 'of', n, '| unknown target type ->', defeatXp(3, 'guardian', 'F', content));
// R2 splitPool
bad = 0;
for (let pool = 0; pool < 400; pool++) for (let k = 1; k <= 6; k++) { const ids = Array.from({ length: k }, (_, i) => 'm' + i); const sh = splitPool(pool, ids); if (Object.values(sh).reduce((a, b) => a + b, 0) !== pool || Object.values(sh).some(v => !Number.isInteger(v))) bad++; }
console.log('R2 splitPool sum/integer violations:', bad, '| dup ids', JSON.stringify(splitPool(10, ['pc', 'a', 'a'])), '| nobody', JSON.stringify(splitPool(10, [])));
// R3 PC award carry-over, replay equals live state
const g = new Game(content); g.input('Mage'); g.input('Arcane Bolt + Arcane Ward');
const add = (es) => { g.log.push(...es); es.forEach(e => applyEvent(g.state, e)); };
add(awardXp(g.state.entities.pc.sheet, 99, content, 'a')); add(awardXp(g.state.entities.pc.sheet, 1, content, 'b')); add(awardXp(g.state.entities.pc.sheet, 1400 * 15, content, 'c'));
const sh = g.state.entities.pc.sheet; const cum = 99 + 1 + 21000; const expect = sh.xp + 100 * (sh.level * (sh.level - 1) / 2);
console.log('R3 PC after 3 awards: L', sh.level, 'xp', sh.xp, 'free', sh.free_points, '(expected free', (sh.level - 1) * 5, ') cumulative', expect, '=', cum, '| replay equal:', JSON.stringify(fold(g.log).entities.pc.sheet) === JSON.stringify(sh), '| rank', rankOf(sh.level, content));
// R4 proficiency thresholds
for (const c of [1, 2, 3]) { const need = promotionPp(content, { complexity: c }); console.log(`R4 C${c} need ${need}:`, JSON.stringify([advancePp(content, { prof: 1, pp: need - 1 }, { complexity: c }, 0 + 0.0001 > 0 ? 0 : 0), advancePp(content, { prof: 1, pp: need - 13 }, { complexity: c }, 12), advancePp(content, { prof: 1, pp: need - 12 }, { complexity: c }, 12), advancePp(content, { prof: 4, pp: need - 1 }, { complexity: c }, 500), advancePp(content, { prof: 5, pp: 0 }, { complexity: c }, 12), advancePp(content, { prof: 1, pp: 0 }, { complexity: c }, need * 4 + 7)])); }
// R5 learning a Skill he knows already (the reducer would reset prof/pp)
g.state.entities.pc.sheet.skills['mage.arcane_bolt'] = { prof: 3, pp: 40 };
console.log('R5 learnSkill on a known Skill ->', JSON.stringify(learnSkill(g.state, content, 'pc', 'mage.arcane_bolt')));
console.log('   learnSkill of an E-rank static? flame lance at L16 ->', JSON.stringify(learnSkill(g.state, content, 'pc', 'mage.flame_lance').events.map(e => e.t)));
console.log('   ppAward mage arcane bolt', ppAward(content, g.state.entities.pc.sheet, content.skills.get('mage.arcane_bolt')));
