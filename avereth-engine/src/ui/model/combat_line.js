import {fieldView} from '../../v4/battlefield.js';
// .279 (K4.1, User22 R5/U4): the combat line of the HUD, as data. Positions are the fight's own enc.line.x; every band
// (each point of the line to Alaric, each figure to Alaric and to every other figure) is the product's lineBand. The
// view draws these values and computes no distance of its own. Movement is what the fight log booked since Alaric's
// last action began (his own step included): where each figure stood before it moved, and a foe whose whole Turn was a
// move without an attack.
import { lineBand,visibleToPc } from '../../party_line.js';

const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
export const bandRank = (band) => BANDS.indexOf(band);
const active = (c) => c && !c.current.defeated && !c.current.escaped && !c.current.surrendered;

// .280 (Fable F16): a record's own positions (from, to) first; the text of an older record ("1 → 0") only where it has
// no numbers
const positions = (m) => (m && Number.isFinite(m.from) && Number.isFinite(m.to) ? [m.from, m.to]
    : (() => { const c = typeof m?.change === 'string' && /(-?\d+)\s*→\s*(-?\d+)/.exec(m.change); return c ? [Number(c[1]), Number(c[2])] : null; })());
/** Did this record move its actor on the line? */
const movedBy = (r) => [r, r.move, r.after_move].some((m) => m && positions(m));
/**
 * Where the actor stood when this record began: a step's own from; an attack's net move (approach) from; with only a
 * step back after it (closing in, striking, falling back to where it began: no net move), where it ended, which is
 * where it began – never the point it struck from.
 */
function startOf(r) {
    const own = Number.isFinite(r.from) && Number.isFinite(r.to) ? [r.from, r.to] : null;
    if (own) return own[0];
    const move = positions(r.move);
    if (move) return move[0];
    const back = positions(r.after_move);
    return back ? back[1] : null;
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
    const ids = Object.keys(line.x).filter((id) => id === 'pc' || visibleToPc(state,id) && active(enc.combatants[id]));
    const cells = [];

    const log = enc.log || [];
    const since = log.slice(windowStart(log));
    const before = {}, turns = {};
    for (const r of since) {
        // the first booked position of the window is where it stood before (no point passed on the way)
        const start = movedBy(r) ? startOf(r) : null;
        if (start !== null && !(r.actor in before)) before[r.actor] = start;
        const key = `${r.actor}|${r.round}`;
        const t = (turns[key] ||= { actor: r.actor, moved: false, struck: false, other: false });
        if (movedBy(r)) t.moved = true;
        if ((r.strikes || []).length || r.kind === 'attack') t.struck = true;
        if (!['move', 'sprint', 'attack'].includes(r.kind)) t.other = true; // .282 K9: a sprint is movement
    }
    const moveOnly = new Set(Object.values(turns).filter((t) => t.moved && !t.struck && !t.other && t.actor !== 'pc' && enc.combatants[t.actor]?.side === 'hostile').map((t) => t.actor));
    const figures = ids.map((id) => {
        const c = enc.combatants[id];
        const was = Number.isFinite(before[id]) && before[id] !== line.x[id] ? before[id] : null;
        return {
            id, label: id === 'pc' ? (state.entities?.pc?.name || 'You') : label(id), side: id === 'pc' ? 'pc' : c.side, x: line.x[id],
            hp: c?.current.hp ?? null, max: c?.fixed.max_hp ?? null, toPc: id === 'pc' ? null : lineBand(line, 'pc', id),
            before: was, beforeBand: was === null ? null : lineBand({ x: { pc: line.x.pc, at: was } }, 'pc', 'at'), moveOnly: moveOnly.has(id),
        };
    });
    const bands = Object.fromEntries(ids.map((a) => [a, Object.fromEntries(ids.filter((b) => b !== a).map((b) => [b, lineBand(line, a, b)]))]));
    // what the others did, told by their band to Alaric where he stands now (his own step is the ghost in the line)
    const moved = figures.filter((f) => f.before !== null && f.id !== 'pc').map((f) => ({ id: f.id, label: f.label, from: f.beforeBand, to: f.toPc, moveOnly: f.moveOnly,
        dir: bandRank(f.toPc) < bandRank(f.beforeBand) ? 'closer' : bandRank(f.toPc) > bandRank(f.beforeBand) ? 'away' : 'along' }));
    // Seven nearby cells and occupied positions (including booked departures). Never allocate a
    // board the size of a raw gap. The limits here describe this view only.
    const center=Number.isFinite(line.lo) && line.x.pc>=-3 && line.x.pc<=3 ? 0 : line.x.pc;
    const points=new Set(Array.from({length:7},(_,i)=>center+i-3));
    for(const f of figures) for(const n of [f.x,f.before]) if(Number.isFinite(n)) points.add(n);
    const field=fieldView(enc);
    if (field) { points.add(Math.floor(field.edge)); points.add(Math.ceil(field.edge)); }
    for(const x of [...points].sort((a,b)=>a-b)) cells.push({x,band:lineBand({x:{pc:line.x.pc,at:x}},'pc','at')});
    return { lo: cells[0].x, hi: cells.at(-1).x, pcX: line.x.pc, cells, figures, bands, moved, ...(field ? {field} : {}) };
}

