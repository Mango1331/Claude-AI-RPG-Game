// F4: combat_line.js moveOf liest r.after_move vor r.move. Schließt eine Aktion auf, trifft und weicht zurück und endet
// am Ausgangspunkt (Zusatzband-Skill mit anschließendem Schritt zurück), zeigt die Linie eine "before"-Marke am
// Zwischenpunkt, obwohl die Figur steht, wo sie stand.
import { mod } from './_engine.mjs';
const { combatLine } = await mod('src/ui/model/combat_line.js');
const c = (id, side) => ({ id, side, current: { hp: 10 }, fixed: { max_hp: 10 } });
// so schreibt attackAction den Record: kein move (Start gleich Ende), after_move als Text "1 → 0"
const state = { encounter: { line: { lo: -3, hi: 3, x: { pc: 0, 'mon.a': 2 } }, combatants: { pc: c('pc', 'ally'), 'mon.a': c('mon.a', 'hostile') },
    log: [{ round: 1, actor: 'pc', kind: 'attack', strikes: [{ target: 'mon.a' }], after_move: { dir: 'away', change: '1 → 0' } }] } };
const pc = combatLine(state, (id) => id).figures.find((f) => f.id === 'pc');
console.log(`Alaric steht bei x=${pc.x}; Marke "before" bei x=${pc.before} (${pc.beforeBand}) – erwartet: keine Marke`);
