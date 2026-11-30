// Forschung B (.276): the kind choice of an open PULSE window, replicated outside the engine for the simulations,
// and checked against the engine itself (resolveCommands with rules.pulse.force {open:true}, no kind).
// ENG=<worktree>/avereth-engine node kind_replica.mjs
const ENG = process.env.ENG;
const imp = (p) => import(`${ENG}/${p}`);
const { hash32 } = await imp('src/util.js');
export const PHASES = ['day', 'evening', 'night'];
/** Replica of pulse.js kindOf (frames outside a Dungeon; pause barring by safety; danger halved without backing). */
export function replicaKind(rules, { seed, turn, frame, phase, recent = [], backed = true, barred = null }) {
    const i = PHASES.indexOf(phase);
    const w = Object.fromEntries(Object.entries(rules.pulse.kinds[frame] || {}).map(([k, v]) => [k, v[i] ?? v[0]]));
    if (barred) for (const k of barred) delete w[k];
    if (w.danger && !backed) w.danger = Math.floor(w.danger / 2);
    const last = recent.at(-1)?.kind;
    for (const r of recent.slice(0, -1)) if (w[r.kind]) w[r.kind] = Math.ceil(w[r.kind] / 2);
    if (last && w[last] != null && Object.entries(w).some(([k, v]) => k !== last && v > 0)) w[last] = 0;
    const entries = Object.entries(w).filter(([, v]) => v > 0);
    const total = entries.reduce((a, [, v]) => a + v, 0);
    if (!total) return null;
    let r = parseInt(hash32(`${seed}|${turn}|pulse.kind`), 16) % total;
    for (const [k, v] of entries) { if (r < v) return k; r -= v; }
    return entries.at(-1)[0];
}
if (process.argv[1]?.endsWith('kind_replica.mjs')) {
    const { loadProductContent } = await imp('tests/helpers.js');
    const L = await imp('tests/v4/patch8_lib.js');
    const { resolveCommands } = await imp('src/v4/commands.js');
    const { applyEvent } = await imp('src/state.js');
    const { clone } = await imp('src/util.js');
    const { Dice } = await imp('src/rng.js');
    const { lineage } = await imp('src/v4/domain.js');
    const content = await loadProductContent();
    content.rules.pulse.force = { open: true };
    const g = await L.campaign(content);
    const base = g.state();
    const KINDS = ['meeting', 'life', 'trouble', 'obstacle', 'trace', 'strange', 'danger'];
    const places = [['loc.alderwatch', 'street'], ['loc.alderwatch.guild_hall', 'inside'], [null, 'travel']];
    let n = 0, same = 0; const bad = [];
    for (let k = 0; k < 400; k++) {
        const [at, frame] = places[k % places.length];
        const s = clone(base);
        const emit = (e) => applyEvent(s, e);
        emit({ t: 'turn.begun', d: { turn: s.turn + 1 + k, input_hash: 'x' + k, input: 'I look around ' + k } });
        s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + [600, 1230, 1400][k % 3];
        if (at) s.scene.at = at; else s.scene.at = 'loc.alderwatch.guild_hall';
        const recent = Array.from({ length: k % 5 }, (_, j) => ({ turn: j, frame, kind: KINDS[(k * 7 + j * 3) % KINDS.length] }));
        s.pulse = { v: 1, misses: 0, recent, pause: null, counts: { outdoor: 0, settlement: 0, dungeon: 0 } };
        const cmds = frame === 'travel' ? [{ seq: 1, type: 'go', to: 'loc.crownheart', quote: 'I set out for Crownheart' }] : [];
        const ctx = resolveCommands(s, content, cmds, emit, { c: true, msg: 1, dice: Dice.from(s) });
        const p = ctx.auth.pulse;
        if (!p?.rolled) continue;
        const backed = lineage(s, s.scene.at).some((id) => s.places[id]?.population || Array.isArray(s.places[id]?.encounter_levels));
        const mine = replicaKind(content.rules, { seed: s.meta?.seed ?? s.rng?.seed ?? 0, turn: s.turn, frame: p.frame, phase: p.phase, recent, backed });
        n++; if (mine === p.kind) same++; else bad.push({ frame: p.frame, phase: p.phase, engine: p.kind, replica: mine });
    }
    console.log(JSON.stringify({ checked: n, identical: same, mismatches: bad.slice(0, 5) }));
}
