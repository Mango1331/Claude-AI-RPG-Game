// User24 counter-review: Glimmerdeep F1 instance draws and NPC pre-claims over campaign seeds, with the product's own code.
// Usage: node sample.mjs <repo-root> [engine-dir]
//   engine-dir defaults to <repo-root>/avereth-engine if present, else the product commit 606540fb is extracted read-only
//   (git archive) into ./engine next to this script. Nothing in the repository is written.
// Output: sample.json next to this script.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(process.argv[2] || '.');
let engine = process.argv[3] ? path.resolve(process.argv[3]) : path.join(repo, 'avereth-engine');
if (!fs.existsSync(path.join(engine, 'src/v4/living.js'))) {
    engine = path.join(HERE, 'engine', 'avereth-engine');
    if (!fs.existsSync(path.join(engine, 'src/v4/living.js'))) {
        fs.mkdirSync(path.join(HERE, 'engine'), { recursive: true });
        const tar = execFileSync('git', ['-C', repo, 'archive', '606540fb', 'avereth-engine']);
        execFileSync('tar', ['-x', '-C', path.join(HERE, 'engine')], { input: tar });
    }
}
const version = JSON.parse(fs.readFileSync(path.join(engine, 'manifest.json'), 'utf8')).version;
const load = (name) => import(pathToFileURL(path.join(engine, name)));
const { foldChat } = await load('src/host.js');
const { applyEvent } = await load('src/state.js');
const living = await load('src/v4/living.js');
const { establishEvents, runNow, syncEvents, spansFor } = living;
const { trackOf } = await load('src/v4/sections.js');
const { defeatXp } = await load('src/progression.js');
const { loadProductContent } = await load('tests/helpers.js');
const content = await loadProductContent();

const ROOT = 'loc.glimmerdeep_grotto';
const RUN = path.join(repo, 'testrun_10b/user-20261202-204327-283/originals');
const chat = fs.readFileSync(path.join(RUN, 'chat.jsonl'), 'utf8').trim().split(/\r?\n/).slice(1).map((l) => JSON.parse(l));
const recorded = JSON.parse(fs.readFileSync(path.join(RUN, 'events.json'), 'utf8'));
const evAt = (i) => recorded.find((m) => m.i === i)?.events || [];

// state just before M27 (the GO that established the Dungeon at turn 13, minute 668)
const f = foldChat(chat, 27);
assert.deepEqual(f.errors, []);
const base = f.state;
assert.equal(base.rng.seed, 777704589);
assert.equal(base.clock.minute, 668);
assert.ok(!base.dungeons?.[ROOT]);

const clone = (x) => structuredClone(x);
const typeOf = (role) => content.rules.living.role_type[role] || 'normal';
const xpOf = (sl) => sl.levels.reduce((n, lv) => n + defeatXp(lv, typeOf(sl.role), 'F', content, 1), 0);
const summarise = (run) => {
    const slots = run.floors[1].slots.map((sl) => ({ id: sl.id, role: sl.role, species: sl.species, count: sl.count, levels: sl.levels, base_xp: xpOf(sl) }));
    return { slots, foes: slots.reduce((n, s) => n + s.count, 0), base_xp: slots.reduce((n, s) => n + s.base_xp, 0), pace: run.floors[1].pace };
};

function established(seed, minute = 668) {
    const s = clone(base);
    s.rng.seed = seed >>> 0;
    s.clock.minute = minute;
    s.turn += 1; // M27 turn.begun precedes the GO that establishes the Dungeon
    const evs = [];
    const emit = (e) => { applyEvent(s, e); evs.push(e); };
    for (const e of establishEvents(s, content, ROOT)) emit(e);
    return { s, evs, emit };
}

// ---------------------------------------------------------------- validation against the original M27/M28
{
    const { s, evs, emit } = established(777704589, 668);
    const orig = evAt(27).find((e) => e.t === 'dungeon.established');
    assert.deepEqual(JSON.parse(JSON.stringify(evs[0])), orig, 'establishment reproduces M27');
    s.clock.minute = 788; // M28: 120 min travel, sync with him at the gate (not inside)
    const out = [];
    syncEvents(s, content, (e) => { emit(e); out.push(e); });
    const want = evAt(28).filter((e) => e.t === 'dungeon.party' || e.t === 'dungeon.slot' || e.t === 'dungeon.booked');
    const got = out.filter((e) => e.t === 'dungeon.party' || e.t === 'dungeon.slot' || e.t === 'dungeon.booked');
    assert.deepEqual(JSON.parse(JSON.stringify(got)), want, 'party bookings reproduce M28');
}

// ---------------------------------------------------------------- seeds
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0); }; }
const rnd = mulberry32(20261202);
const N = Number(process.env.N || 200);
const seeds = Array.from({ length: N }, () => rnd());

const hist = (xs) => { const h = {}; for (const x of xs) h[x] = (h[x] || 0) + 1; return Object.fromEntries(Object.entries(h).sort((a, b) => Number(a[0]) - Number(b[0]) || String(a[0]).localeCompare(String(b[0])))); };
const mean = (xs) => Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) / 100;

// ---------------------------------------------------------------- A: instance draws per cycle
const cycles = {};
const per = [];
for (const seed of seeds) {
    const { s } = established(seed);
    const x = s.dungeons[ROOT];
    const row = { seed, parties: x.parties.map((p) => ({ id: p.id, size: p.size })), track_length: trackOf(x, 1).length };
    for (const c of [1, 2, 3]) {
        const t = clone(s);
        t.clock.minute = x.cycle_start + (c - 1) * x.reset_min;
        row[`c${c}`] = summarise(c === 1 ? x.run : runNow(t, content, ROOT));
    }
    per.push(row);
}
for (const c of [1, 2, 3]) {
    const rows = per.map((r) => r[`c${c}`]);
    const sl = (id) => rows.map((r) => r.slots.find((x) => x.id === id));
    cycles[`cycle_${c}`] = {
        foes_total: hist(rows.map((r) => r.foes)), foes_mean: mean(rows.map((r) => r.foes)),
        beetle_count: hist(sl('beetles').map((x) => x.count)), slime_count: hist(sl('slimes').map((x) => x.count)),
        beetle_species: hist(sl('beetles').map((x) => x.species)), slime_species: hist(sl('slimes').map((x) => x.species)),
        minion_levels: hist([...sl('beetles'), ...sl('slimes')].flatMap((x) => x.levels)),
        queen_level: hist(sl('queen').map((x) => x.levels[0])), queen_level_mean: mean(sl('queen').map((x) => x.levels[0])),
        base_xp_mean: mean(rows.map((r) => r.base_xp)), base_xp_min: Math.min(...rows.map((r) => r.base_xp)), base_xp_max: Math.max(...rows.map((r) => r.base_xp)),
        share_foes_le_5: Math.round((rows.filter((r) => r.foes <= 5).length / rows.length) * 1000) / 10,
        share_queen_5: Math.round((sl('queen').filter((x) => x.levels[0] === 5).length / rows.length) * 1000) / 10,
    };
}
const coupling = {};
for (const c of [1, 2, 3]) coupling[`cycle_${c}`] = hist(per.map((r) => { const b = r[`c${c}`].slots; return `${b[0].species} + ${b[1].count}x ${b[1].species}`; }));
const trackLengths = hist(per.map((r) => r.track_length));
const paceShapes = hist(per.map((r) => r.c1.pace.join(',')));
const partyPairs = hist(per.map((r) => r.parties.map((p) => `${p.id}(${p.size})`).join(' + ')));
const sameAcross = per.filter((r) => JSON.stringify(r.c1.slots) === JSON.stringify(r.c2.slots)).length;
const user24 = (() => { const { s } = established(777704589); const x = s.dungeons[ROOT]; const t = clone(s); t.clock.minute = x.cycle_start + x.reset_min; const t3 = clone(s); t3.clock.minute = x.cycle_start + 2 * x.reset_min; return { c1: summarise(x.run), c2: summarise(runNow(t, content, ROOT)), c3: summarise(runNow(t3, content, ROOT)), track_length: trackOf(x, 1).length, parties: x.parties }; })();
const roleSpans = spansFor(content, { min: 'F', max: 'F' });
const c1rows = per.map((r) => r.c1);
const percentileOf = (v, xs) => Math.round((xs.filter((x) => x <= v).length / xs.length) * 1000) / 10;

// ---------------------------------------------------------------- B: NPC pre-claims before his first entry (cycle 1)
// Assumption: the Dungeon is established by his GO at departure minute E (as at M27); he is outside until he reaches the
// gate at E+T and goes in from there without waiting (as M28-M30: 120 min travel, the floor step at 803 found him inside).
// A company can then take a slot only with an enter step in (E, E+T-floor_min]. One sync at E+T equals per-turn syncs
// while he is outside (occupancy and the 'not before his eyes' rule only read his own position).
function preclaim(seed, E, T) {
    const { s, emit } = established(seed, E);
    s.clock.minute = E + T;
    const out = [];
    syncEvents(s, content, (e) => { emit(e); out.push(e); });
    const taken = out.filter((e) => e.t === 'dungeon.slot' && e.d.set?.taken).map((e) => ({ slot: e.d.slot, party: e.d.set.taken.party, minute: e.d.set.taken.minute }));
    const run = s.dungeons[ROOT].run.floors[1];
    const left = run.slots.filter((sl) => !sl.taken);
    return { taken, foes_left: left.reduce((n, sl) => n + sl.count, 0), xp_left: left.reduce((n, sl) => n + xpOf(sl), 0), xp_lost: run.slots.filter((sl) => sl.taken).reduce((n, sl) => n + xpOf(sl), 0) };
}
const preclaims = {};
for (const T of [120, 240]) {
    for (const E of [480, 555, 600, 668, 735, 780, 900]) {
        const rows = seeds.map((seed) => preclaim(seed, E, T));
        const k = rows.map((r) => r.taken.length);
        preclaims[`E${E}_T${T}`] = {
            departure_minute: E, arrival_at_gate: E + T, clock: `${String(Math.floor(E / 60)).padStart(2, '0')}:${String(E % 60).padStart(2, '0')}`,
            slots_taken: hist(k), share_at_least_one: Math.round((k.filter((n) => n > 0).length / k.length) * 1000) / 10,
            slots_taken_by_id: hist(rows.flatMap((r) => r.taken.map((t) => t.slot))),
            foes_left_for_him: hist(rows.map((r) => r.foes_left)), foes_left_mean: mean(rows.map((r) => r.foes_left)),
            xp_lost_mean_when_taken: rows.some((r) => r.taken.length) ? mean(rows.filter((r) => r.taken.length).map((r) => r.xp_lost)) : 0,
            xp_left_mean: mean(rows.map((r) => r.xp_left)),
            share_xp_left_le_user24_1050: Math.round((rows.filter((r) => r.xp_left <= 1050).length / rows.length) * 1000) / 10,
            share_foes_left_le_3: Math.round((rows.filter((r) => r.foes_left <= 3).length / rows.length) * 1000) / 10,
        };
    }
}
const pc = content.rules.living.party;
const window = (E, T) => Math.max(0, Math.min(E + T - pc.floor_min, pc.enter_min[1]) - Math.max(E + 1, pc.enter_min[0]) + 1);
const analytic = Object.fromEntries([[120, 668], [120, 480], [120, 900], [240, 668]].map(([T, E]) => {
    const p1 = (pc.visit_pct / 100) * window(E, T) / (pc.enter_min[1] - pc.enter_min[0] + 1);
    return [`E${E}_T${T}`, { per_company: Math.round(p1 * 10000) / 100, two_companies_at_least_one: Math.round((1 - (1 - p1) ** 2) * 10000) / 100, note: 'ignores the capacity check (6) for the second company' }];
}));

// ---------------------------------------------------------------- C: return in a later cycle (he stays outside meanwhile)
function laterCycle(seed, delta) {
    const { s, emit } = established(seed, 668);
    const x = s.dungeons[ROOT];
    s.clock.minute = x.cycle_start + x.reset_min + delta;
    const out = [];
    syncEvents(s, content, (e) => { emit(e); out.push(e); });
    const y = s.dungeons[ROOT];
    const run = y.run.floors[1];
    return { cycle: y.cycle, taken: run.slots.filter((sl) => sl.taken).map((sl) => sl.id), cleared: run.cleared?.credit || null };
}
const later = {};
for (const delta of [120, 720, 1440, 2880, 4200]) {
    const rows = seeds.map((seed) => laterCycle(seed, delta));
    assert.ok(rows.every((r) => r.cycle === 2));
    later[`reset_plus_${delta}min`] = {
        slots_taken: hist(rows.map((r) => r.taken.length)), share_at_least_one: Math.round((rows.filter((r) => r.taken.length).length / rows.length) * 1000) / 10,
        cleared_by_others: Math.round((rows.filter((r) => r.cleared === 'others').length / rows.length) * 1000) / 10,
    };
}

// ---------------------------------------------------------------- D: earlier personal Glimmerdeep runs re-drawn with this code
const historical = [];
for (const dir of ['testrun_10b/archiv/user-20261104-162404', 'testrun_10b/archiv/user-20261105-050449', 'testrun_10b/archiv/user-20261118-011503', 'testrun_10b/user-20261130-143042-276', 'testrun_10b/user-20261202-204327-283']) {
    const d = path.join(repo, dir, 'originals');
    let ev = null, est = null, file = null;
    for (const n of fs.readdirSync(d).filter((n) => /events\.json$/.test(n)).sort()) {
        const all = JSON.parse(fs.readFileSync(path.join(d, n), 'utf8'));
        const hit = all.flatMap((m) => m.events.map((e) => ({ i: m.i, e }))).find((y) => y.e.t === 'dungeon.established' && y.e.d.dungeon.id === ROOT);
        if (hit) { ev = all; est = hit; file = n; break; }
    }
    if (!est) continue;
    const x = est.e.d.dungeon;
    const seed = Number(String(x.seed).split('|')[0]);
    const redraw = summarise(established(seed, x.since.minute).s.dungeons[ROOT].run);
    const orig = summarise({ floors: { 1: { ...x.run.floors[1], slots: x.run.floors[1].slots } } });
    const taken = ev.flatMap((m) => m.events).filter((e) => e.t === 'dungeon.slot' && e.d.id === ROOT && e.d.set?.taken).length;
    historical.push({ run: dir, file, message: est.i, seed, established_minute: x.since.minute, foes: orig.foes, queen: orig.slots.find((y) => y.id === 'queen').levels[0], beetles: orig.slots[0].count, slimes: orig.slots[1].count, base_xp: orig.base_xp, npc_taken_slots: taken, redraw_matches_record: JSON.stringify(redraw.slots) === JSON.stringify(orig.slots) });
}

const result = {
    engine: { dir: engine, version }, seeds: { n: N, generator: 'mulberry32(20261202), uint32' },
    validation: 'seed 777704589: establishEvents reproduces the M27 dungeon.established event exactly; syncEvents at minute 788 reproduces the M28 dungeon.party/slot/booked events exactly',
    profile: { spans_F: roleSpans, slots: content.dungeons.get(ROOT).living.floors[1].slots, reset_days: content.dungeons.get(ROOT).living.reset_days, capacity: content.dungeons.get(ROOT).living.capacity, party_rules: pc },
    user24: { ...user24, percentile_foes_c1: percentileOf(user24.c1.foes, c1rows.map((r) => r.foes)), percentile_base_xp_c1: percentileOf(user24.c1.base_xp, c1rows.map((r) => r.base_xp)) },
    instance_draws: cycles, c1_equals_c2_for_seeds: sameAcross, coupled_binary_draws: coupling, track_length: trackLengths, pace_c1: paceShapes, company_pairs: partyPairs,
    preclaim_before_first_entry: preclaims, preclaim_analytic: analytic,
    later_cycle_return: later,
    historical_personal_glimmerdeep_runs: historical,
};
fs.writeFileSync(path.join(HERE, N === 200 ? 'sample.json' : `sample_n${N}.json`), JSON.stringify(result, null, 1));
console.log(JSON.stringify({ validation: result.validation, coupling, trackLengths, paceShapes, partyPairs, user24: result.user24, cycles: Object.fromEntries(Object.entries(cycles).map(([k, v]) => [k, { foes: v.foes_total, mean: v.foes_mean, queen: v.queen_level, xp: v.base_xp_mean, le5: v.share_foes_le_5 }])), preclaims: Object.fromEntries(Object.entries(preclaims).map(([k, v]) => [k, [v.slots_taken, v.share_at_least_one]])), analytic, later, historical }, null, 1));
