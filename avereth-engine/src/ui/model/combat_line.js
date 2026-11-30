// .279 (K4.1, User22 R5/U4): the combat line of the HUD, as data. Positions are the fight's own enc.line.x; every band
// (each point of the line to Alaric, each figure to Alaric and to every other figure) is the product's lineBand. The
// view draws these values and computes no distance of its own. Movement is what the fight log booked since Alaric's
// last action began (his own step included): where each figure stood before it moved, and a foe whose whole Turn was a
// move without an attack.
import { lineBand } from '../../party_line.js';

const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
export const bandRank = (band) => BANDS.indexOf(band);
const active = (c) => c && !c.current.defeated && !c.current.escaped && !c.current.surrendered;

/** The positions a record moved its actor between (the line's x values), if it says so. */
function moveOf(r) {
    const out = [];
    for (const m of [r, r.after_move, r.move]) {
        if (!m) continue;
        if (Number.isFinite(m.from) && Number.isFinite(m.to)) out.push([m.from, m.to]);
        const c = typeof m.change === 'string' && /(-?\d+)\s*→\s*(-?\d+)/.exec(m.change);
        if (c) out.push([Number(c[1]), Number(c[2])]);
    }
    return out;
}

/** Where Alaric's last action began in the log (the start of what the HUD shows as this round's movement). */
function windowStart(log) {
    let i = log.findLastIndex((r) => r.actor === 'pc');
    if (i < 0) return 0;
    while (i > 0 && log[i - 1].actor === 'pc' && log[i - 1].round === log[i].round) i -= 1;
    return i;
}

/**
 * @param {object} state the campaign state (its encounter with a line)
 * @param {(id: string) => string} label the name the combat panel shows (the same handle as its target buttons)
 * @returns {null | {lo:number, hi:number, cells:{x:number, band:string}[], figures:object[], bands:object, moved:object[]}}
 */
export function combatLine(state, label) {
    const enc = state?.encounter;
    if (!enc?.line?.x || !Number.isFinite(enc.line.x.pc)) return null;
    const line = enc.line;
    const ids = Object.keys(line.x).filter((id) => id === 'pc' || active(enc.combatants[id]));
    const cells = [];
    for (let x = line.lo; x <= line.hi; x++) cells.push({ x, band: lineBand({ x: { pc: line.x.pc, at: x } }, 'pc', 'at') });
    const log = enc.log || [];
    const since = log.slice(windowStart(log));
    const before = {}, turns = {};
    for (const r of since) {
        for (const [from] of moveOf(r)) if (!(r.actor in before)) before[r.actor] = from;
        const key = `${r.actor}|${r.round}`;
        const t = (turns[key] ||= { actor: r.actor, moved: false, struck: false, other: false });
        if (moveOf(r).length) t.moved = true;
        if ((r.strikes || []).length || r.kind === 'attack') t.struck = true;
        if (!['move', 'attack'].includes(r.kind)) t.other = true;
    }
    const moveOnly = new Set(Object.values(turns).filter((t) => t.moved && !t.struck && !t.other && t.actor !== 'pc' && enc.combatants[t.actor]?.side === 'hostile').map((t) => t.actor));
    const figures = ids.map((id) => {
        const c = enc.combatants[id];
        const was = Number.isFinite(before[id]) && before[id] !== line.x[id] ? before[id] : null;
        return {
            id, label: id === 'pc' ? 'Alaric' : label(id), side: id === 'pc' ? 'pc' : c.side, x: line.x[id],
            hp: c?.current.hp ?? null, max: c?.fixed.max_hp ?? null, toPc: id === 'pc' ? null : lineBand(line, 'pc', id),
            before: was, beforeBand: was === null ? null : lineBand({ x: { pc: line.x.pc, at: was } }, 'pc', 'at'), moveOnly: moveOnly.has(id),
        };
    });
    const bands = Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.filter((b) => b !== a).map((b) => [b, lineBand(line, a, b)]))]));
    // what the others did, told by their band to Alaric where he stands now (his own step is the ghost in the line)
    const moved = figures.filter((f) => f.before !== null && f.id !== 'pc').map((f) => ({ id: f.id, label: f.label, from: f.beforeBand, to: f.toPc, moveOnly: f.moveOnly,
        dir: bandRank(f.toPc) < bandRank(f.beforeBand) ? 'closer' : bandRank(f.toPc) > bandRank(f.beforeBand) ? 'away' : 'along' }));
    return { lo: line.lo, hi: line.hi, pcX: line.x.pc, cells, figures, bands, moved };
}

