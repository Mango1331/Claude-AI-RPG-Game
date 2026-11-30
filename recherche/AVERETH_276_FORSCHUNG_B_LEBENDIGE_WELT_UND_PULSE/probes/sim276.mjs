// Forschung B (.276): PULSE event models replayed over the historical eligible rolls (census of the User19 review,
// 494 deduplicated rolls in 87 sequences) and over synthetic sessions. Chance functions are the product's own
// (pulse.js pulseWindow / pulseChance of the .276 worktree); the kind choice is the replica checked 400/400 against
// the engine (kind_replica.mjs). Alternatives are research models only, never product code.
// ENG=<worktree>/avereth-engine CENSUS=<pulse_census.json.gz> node sim276.mjs [runs]
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const { pulseWindow, pulseChance } = await imp('src/v4/pulse.js');
const { PULSE_REGION } = await imp('src/v4/domain.js');
const content = await loadProductContent();
const R = content.rules.pulse;
const RUNS = Number(process.argv[2] || 4000);
const census = JSON.parse(gunzipSync(readFileSync(process.env.CENSUS)).toString());
// --------------------------------------------------------------------------- deterministic PRNG for the replays
function mulberry(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const PH = ['day', 'evening', 'night'];
// --------------------------------------------------------------------------- kind choice (replica) with a uniform draw
function kindWeights(frame, phase, recent, { barred = null, backed = true, recency = true } = {}) {
    const i = PH.indexOf(phase);
    const w = Object.fromEntries(Object.entries(R.kinds[frame] || {}).map(([k, v]) => [k, v[i] ?? v[0]]));
    if (barred) for (const k of barred) delete w[k];
    if (w.danger && !backed) w.danger = Math.floor(w.danger / 2);
    if (recency) {
        const last = recent.at(-1)?.kind;
        for (const r of recent.slice(0, -1)) if (w[r.kind]) w[r.kind] = Math.ceil(w[r.kind] / 2);
        if (last && w[last] != null && Object.entries(w).some(([k, v]) => k !== last && v > 0)) w[last] = 0;
    }
    return Object.entries(w).filter(([, v]) => v > 0);
}
function pick(entries, u) { const tot = entries.reduce((a, [, v]) => a + v, 0); if (!tot) return null; let r = u * tot; for (const [k, v] of entries) { if (r < v) return k; r -= v; } return entries.at(-1)[0]; }
// --------------------------------------------------------------------------- chance models
const legacyBase = (frame, phase) => { let b = R.base[frame][phase]; const leg = content.rules.travel?.leg_event_pct; if (frame === 'travel' && Number.isFinite(leg)) b = b * leg / R.base.travel.day; return b; };
const MODELS = {
    // .268: multiplied streak, one shared count over all frames
    c268: (x, st) => ({ p: pulseChance(content, legacyBase(x.frame, x.phase), st.misses) }),
    // .276 (= .269): additive, region counts; Dungeon keeps the multiplied rule with its own count
    c276: (x, st) => pulseWindow(content, x.frame, x.phase, legacyBase(x.frame, x.phase), st.counts[PULSE_REGION[x.frame]]),
    // research: a route travelled before without a stop counts as known (env travel 7 -> 4); the user's own example value
    known: (x, st) => { const w = pulseWindow(content, x.frame, x.phase, legacyBase(x.frame, x.phase), st.counts[PULSE_REGION[x.frame]]); return x.frame === 'travel' && x.knownRoute ? { ...w, p: Math.max(0, w.p - 3) } : w; },
    // research: after an open window the next roll of the same region keeps its count at 0 and loses 3 points ("Nachklang")
    after: (x, st) => { const w = pulseWindow(content, x.frame, x.phase, legacyBase(x.frame, x.phase), st.counts[PULSE_REGION[x.frame]]); return st.justOpened[PULSE_REGION[x.frame]] ? { ...w, p: Math.max(0, w.p - 3) } : w; },
};
// --------------------------------------------------------------------------- sequences from the census
const bySeq = new Map();
for (const r of census) { const k = `${r.src.split('::')[0]}|${r.seed}`; if (!bySeq.has(k)) bySeq.set(k, []); bySeq.get(k).push(r); }
const area = (id) => (id ? id.split('.').slice(0, 2).join('.') : null);
const sequences = [...bySeq.values()].map((v) => {
    v.sort((a, b) => a.turn - b.turn);
    const seen = new Set();
    return v.map((r) => {
        let knownRoute = false;
        if (r.exposure === 'travel' && r.go_target) { const key = [area(r.at), area(r.go_target)].sort().join('>'); knownRoute = seen.has(key); seen.add(key); }
        return { frame: r.frame, phase: r.phase, exposure: r.exposure, turn: r.turn, knownRoute, pauseSafety: r.exposure === 'pause' ? (r.frame === 'inside' ? 'safe' : r.frame === 'street' ? 'street' : r.frame === 'dungeon' ? 'dungeon' : 'exposed') : null };
    });
});
const BARRED = { dungeon: [], safe: ['danger', 'obstacle', 'trouble'], street: ['danger', 'obstacle'], exposed: [] };
const INTERRUPTS = { dungeon: ['danger'], safe: [], street: ['trouble'], exposed: ['danger', 'obstacle', 'strange'] };
const STOPS = { all: null, pass: new Set(['danger', 'obstacle']) };
// --------------------------------------------------------------------------- one replay
function replay(model, { runs = RUNS, recency = true, deck = false, stop = 'all', seed0 = 1, seqs = sequences } = {}) {
    const m = { rolls: 0, open: 0, byFrame: {}, kinds: {}, travelRolls: 0, travelStops: 0, travelHooks: 0, pauseRolls: 0, pauseCut: 0,
        sameConsec: 0, consecPairs: 0, b2b: 0, clusters35: 0, seqs: 0, longestQuiet: [], hookShare: 0, firstTravelOpen: 0, firstTravel: 0, knownTravel: 0, knownTravelOpen: 0 };
    const rnd = mulberry(seed0);
    for (let run = 0; run < runs; run++) for (const seq of (typeof seqs === 'function' ? seqs(rnd) : seqs)) {
        const st = { misses: 0, counts: { outdoor: 0, settlement: 0, dungeon: 0 }, recent: [], justOpened: {}, decks: {} };
        const opens = []; let quiet = 0, longest = 0, firstTravelSeen = false;
        seq.forEach((x, idx) => {
            const { p } = MODELS[model](x, st);
            const open = rnd() * 100 < p;
            m.rolls++; const f = (m.byFrame[x.frame] ||= { rolls: 0, open: 0 }); f.rolls++;
            if (x.exposure === 'travel') { m.travelRolls++; if (!firstTravelSeen) { firstTravelSeen = true; m.firstTravel++; if (open) m.firstTravelOpen++; } if (x.knownRoute) { m.knownTravel++; if (open) m.knownTravelOpen++; } }
            if (x.exposure === 'pause') m.pauseRolls++;
            const region = PULSE_REGION[x.frame];
            st.justOpened[region] = false;
            if (!open) { st.misses++; st.counts[region]++; quiet++; longest = Math.max(longest, quiet); return; }
            quiet = 0; st.misses = 0; st.counts[region] = 0; st.justOpened[region] = true;
            const barred = x.exposure === 'pause' ? BARRED[x.pauseSafety] : null;
            let kind;
            if (deck) {
                // research: a shuffle bag per frame and day part, refilled with the frame's weights / 5 cards each
                const key = `${x.frame}|${x.phase}|${x.pauseSafety || ''}`;
                let d = st.decks[key];
                if (!d || !d.length) { d = []; for (const [k, v] of kindWeights(x.frame, x.phase, [], { barred, recency: false })) for (let c = 0; c < Math.max(1, Math.round(v / 5)); c++) d.push(k); st.decks[key] = d; }
                const j = Math.floor(rnd() * d.length); kind = d.splice(j, 1)[0];
            } else kind = pick(kindWeights(x.frame, x.phase, st.recent, { barred, recency }), rnd());
            m.open++; f.open++; m.kinds[kind] = (m.kinds[kind] || 0) + 1;
            if (['trace', 'strange'].includes(kind)) m.hookShare++;
            if (x.exposure === 'travel') { if (!STOPS[stop] || STOPS[stop].has(kind)) m.travelStops++; else m.travelHooks++; }
            if (x.exposure === 'pause' && INTERRUPTS[x.pauseSafety]?.includes(kind)) m.pauseCut++;
            if (opens.length) { m.consecPairs++; if (opens.at(-1).kind === kind) m.sameConsec++; if (opens.at(-1).idx === idx - 1) m.b2b++; }
            opens.push({ idx, kind });
            st.recent = [...st.recent, { kind }].slice(-R.recent);
        });
        m.seqs++; m.longestQuiet.push(longest);
        // a cluster: three open windows within five consecutive rolls
        for (let i = 0; i + 2 < opens.length; i++) if (opens[i + 2].idx - opens[i].idx <= 4) { m.clusters35++; break; }
    }
    const pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 : null);
    m.longestQuiet.sort((a, b) => a - b);
    return {
        model, recency, deck, stop,
        perTen: Math.round((1000 * m.open) / m.rolls) / 100,
        frames: Object.fromEntries(Object.entries(m.byFrame).map(([k, v]) => [k, pct(v.open, v.rolls)])),
        travelStopPerLeg: pct(m.travelStops, m.travelRolls), travelHookPerLeg: pct(m.travelHooks, m.travelRolls),
        firstTravelOpen: pct(m.firstTravelOpen, m.firstTravel), knownRouteOpen: pct(m.knownTravelOpen, m.knownTravel),
        pauseCut: pct(m.pauseCut, m.pauseRolls),
        sameKindConsecutive: pct(m.sameConsec, m.consecPairs), backToBack: pct(m.b2b, m.consecPairs),
        seqWith3in5: pct(m.clusters35, m.seqs), longestQuietMedian: m.longestQuiet[Math.floor(m.longestQuiet.length / 2)], longestQuietP95: m.longestQuiet[Math.floor(m.longestQuiet.length * 0.95)],
        followHooksShare: pct(m.hookShare, m.open),
        kinds: Object.fromEntries(Object.entries(m.kinds).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, pct(v, m.open)])),
    };
}
// --------------------------------------------------------------------------- synthetic multi-day sessions
// One in-game day of a profile, as eligible rolls (combat, DUNGEON AHEAD and other excluded turns are left out).
// clock: hour of day; each roll advances the clock by its typical minutes. Profiles are assumptions, not corpus data.
const phaseOf = (h) => (h >= 6 && h < 19 ? 'day' : h >= 19 && h < 22 ? 'evening' : 'night');
function day(profile, rnd) {
    const out = []; let h = 8;
    const add = (frame, exposure, minutes, extra = {}) => { out.push({ frame, exposure, phase: phaseOf(Math.floor(h) % 24), ...extra }); h += minutes / 60; };
    const town = (n) => { for (let i = 0; i < n; i++) add(rnd() < 0.7 ? 'inside' : 'street', 'scene', 20); };
    if (profile === 'guild') {            // board, trade, talk; one trip out to a habitat and back; inn at night
        town(6); add('travel', 'travel', 90, { knownRoute: rnd() < 0.6 }); for (let i = 0; i < 6; i++) add('wild', 'scene', 30);
        add('travel', 'travel', 90, { knownRoute: true }); town(5); out.push({ frame: 'inside', exposure: 'pause', phase: 'night', pauseSafety: 'safe' });
    } else if (profile === 'explorer') {  // overland: three legs, wilderness scenes, a camp under the sky
        town(2); for (let leg = 0; leg < 3; leg++) { add('travel', 'travel', 120, { knownRoute: false }); for (let i = 0; i < 3; i++) add('wild', 'scene', 30); }
        h = Math.max(h, 21); out.push({ frame: 'wild', exposure: 'pause', phase: 'night', pauseSafety: 'exposed' });
    } else {                              // delver: to the Dungeon, inside it, combined return (no window), inn
        town(4); add('travel', 'travel', 60, { knownRoute: rnd() < 0.7 }); add('wild', 'scene', 15);
        for (let i = 0; i < 10; i++) add('dungeon', 'scene', 20); out.push({ frame: 'dungeon', exposure: 'pause', phase: 'day', pauseSafety: 'dungeon' });
        for (let i = 0; i < 4; i++) add('dungeon', 'scene', 20); town(4); out.push({ frame: 'inside', exposure: 'pause', phase: 'night', pauseSafety: 'safe' });
    }
    return out;
}
const sessions = (profile, days) => (rnd) => [Array.from({ length: days }, () => day(profile, rnd)).flat()];
const synthetic = {};
for (const profile of ['guild', 'explorer', 'delver']) {
    const len = day(profile, mulberry(9)).length;
    synthetic[profile] = { rollsPerDay: len, c276: replay('c276', { runs: RUNS, seqs: sessions(profile, 3), seed0: 7 }), pass: replay('c276', { runs: RUNS, stop: 'pass', seqs: sessions(profile, 3), seed0: 7 }), known: replay('known', { runs: RUNS, seqs: sessions(profile, 3), seed0: 7 }), c268: replay('c268', { runs: RUNS, seqs: sessions(profile, 3), seed0: 7 }) };
}
const results = [
    replay('c268'), replay('c276'), replay('c276', { recency: false }), replay('c276', { deck: true }),
    replay('c276', { stop: 'pass' }), replay('known'), replay('after'),
];
console.log(JSON.stringify({ rolls: census.length, sequences: sequences.length, runs: RUNS, knownRouteRolls: sequences.flat().filter((x) => x.knownRoute).length, results, synthetic }, null, 1));
