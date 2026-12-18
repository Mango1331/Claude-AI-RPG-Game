#!/usr/bin/env node
// Experiment runner. Usage:
//   node sim/run.mjs [experiment ...] [--seeds N] [--out DIR] [--combat measured.json]
// Experiments: calibrate, matrix, afford, trips, effects, rankcurve, sensitivity, all (default).
// Every result is a pure function of (engine version, data files, seeds); the JSON carries all three.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeLab } from './lab.mjs';
import { calibrate } from './calibrate.mjs';
import { band, fmt, mean, q } from './stats.mjs';
import { RANKS, QUALITIES } from './product.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const SEEDS = +opt('seeds', 20);
const OUT = path.resolve(opt('out', path.join(HERE, '../out/sim')));
const which = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const want = (k) => !which.length || which.includes('all') || which.includes(k);
mkdirSync(OUT, { recursive: true });

const lab = await makeLab({ measured: opt('combat', null) });
const { P, W, E } = lab;
const CLASSES = ['warrior', 'mage', 'rogue'];
const VARIANTS = Object.keys(lab.spec.variants);
const STRATS = Object.keys(lab.STRATEGIES);
const meta = { engine: P.version, engine_root: P.root, combat: lab.spec_combat.status, combat_import: lab.spec_combat.import_source || null, death_policy: 'reload', seeds: SEEDS, generated: new Date().toISOString().slice(0, 10) };
const md = [];
const save = (name, data) => writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify({ meta, ...data }, null, 1));
const r0 = (x) => (x == null ? '–' : Math.round(x));
const r2 = (x) => (x == null ? '–' : (+x).toFixed(2));

// --------------------------------------------------------------------------------------------- run summary helpers
/** gear spending of a ledger: purchases, commission deposits and balances (categories gear, gear:deposit, gear:balance) */
const gearOf = (led) => -Object.entries(led || {}).filter(([k]) => k === 'gear' || k.startsWith('gear:')).reduce((a, [, v]) => a + v, 0);
function summary(s) {
    const inc = (led) => Object.values(led || {}).filter((v) => v > 0).reduce((a, b) => a + b, 0);
    const spend = (led) => -Object.values(led || {}).filter((v) => v < 0).reduce((a, b) => a + b, 0);
    const inF = (s.rankAt.E ?? s.inputs) - 0, inE = s.rankAt.D != null && s.rankAt.E != null ? s.rankAt.D - s.rankAt.E : null;
    const leAt = (n) => { let v = 0; for (const t of s.timeline) { if (t.input <= n) v = t.le; else break; } return v; };
    return {
        inputs: s.inputs, level: s.level, toE: s.rankAt.E ?? null, toD: s.rankAt.D ?? null, inF, inE,
        goldEndF: s.goldAtRankEnd.F ?? null, goldEndE: s.goldAtRankEnd.E ?? null,
        incF: inc(s.byRank.F), incE: inc(s.byRank.E), spendF: spend(s.byRank.F), spendE: spend(s.byRank.E),
        gearF: gearOf(s.byRank.F), gearE: gearOf(s.byRank.E),
        leEndF: s.rankAt.E != null ? leAt(s.rankAt.E) : null, leEndE: s.rankAt.D != null ? leAt(s.rankAt.D) : null,
        buys: s.purchases.length, firstUpgradeLevel: s.firstUpgrade?.level ?? null, firstUpgradeHow: s.firstUpgrade?.how ?? null,
        firstBuyLevel: s.purchases[0]?.level ?? null,
        trips: s.trips.filter((t) => t.why !== 'relocate').length, tripInputs: s.trips.filter((t) => t.why !== 'relocate').reduce((a, t) => a + t.inputs, 0),
        auctions: s.auctions.length, auctionWins: s.auctions.filter((a) => a.won).length, commissions: s.purchases.filter((p) => p.how === 'commission').length,
        deaths: s.deaths, fails: s.fails, quests: s.quests, reloads: s.reloads, lost_inputs: s.lost_inputs, ended: s.ended, minGold: s.minGold,
        coverage: s.coverage.encounters ? +(s.coverage.measured / s.coverage.encounters).toFixed(3) : null, unmet: s.unmet,
        ledger: s.ledger, byRank: s.byRank, purchases: s.purchases,
    };
}

// --------------------------------------------------------------------------------------------- E1 calibrate
if (want('calibrate')) {
    const c = await calibrate({ seeds: SEEDS, lab });
    const c3 = await calibrate({ seeds: SEEDS, lab, segment: 'ai_knowing_C3' });
    save('calibrate', { sim: { rows: c.rows, inputsTo: c.inputsTo, xpPer: c.xpPer }, observed_user_human: c.observed, observed_ai_knowing_C3: c3.observed });
    md.push('## E1 Kalibrierung (Strategie beobachtet, Variante V0_ist)', '');
    md.push('| Eingaben | Sim Level | Sim Gold |', '|---|---|---|');
    for (const r of c.rows) md.push(`| ${r.input} | ${fmt(r.level)} | ${fmt(r.gold)} |`);
    md.push('', `Eingaben bis Level (Sim): ${Object.entries(c.inputsTo).map(([k, v]) => `L${k} ${fmt(v)}`).join('; ')}`);
    const o = c.observed?.inputs_to_level || {}, o3 = c3.observed?.inputs_to_level || {};
    md.push(`Beobachtet Mensch (.283-.290, alte Questregeln): ${Object.entries(o).map(([k, v]) => `L${k} ${v.median} (n=${v.n})`).join('; ')}`);
    md.push(`Beobachtet .307k (G1): ${Object.entries(o3).map(([k, v]) => `L${k} ${v.median} (n=${v.n})`).join('; ')}`);
    md.push(`XP je Eingabe bis Eingabe 66: Sim ${fmt(c.xpPer)}; Mensch ${c.observed?.xp_per_input?.median?.toFixed(0)}; .307k ${c3.observed?.xp_per_input?.median?.toFixed(0)}`, '');
}

// --------------------------------------------------------------------------------------------- E2 matrix
let matrix = null;
if (want('matrix') || want('afford') || want('trips')) {
    matrix = [];
    for (const variant of VARIANTS) for (const strategy of STRATS) for (const cls of CLASSES) {
        const rs = [];
        for (let i = 1; i <= SEEDS; i++) rs.push(summary(lab.run({ cls, strategy, variant, seed: 7919 * i + 13 * cls.length, maxInputs: 700, stopLevel: 29 })));
        matrix.push({ variant, strategy, cls, runs: rs });
    }
}
const agg = (rows, f) => band(rows.flatMap((m) => m.runs.map(f)));
if (want('matrix')) {
    const table = [];
    for (const variant of VARIANTS) for (const strategy of STRATS) {
        const rows = matrix.filter((m) => m.variant === variant && m.strategy === strategy);
        table.push({
            variant, strategy,
            toE: agg(rows, (r) => r.toE), inE: agg(rows, (r) => r.inE),
            goldEndF: agg(rows, (r) => r.goldEndF), goldEndE: agg(rows, (r) => r.goldEndE),
            incF100: agg(rows, (r) => (r.inF ? 100 * r.incF / r.inF : null)), incE100: agg(rows, (r) => (r.inE ? 100 * r.incE / r.inE : null)),
            gearShareF: agg(rows, (r) => (r.incF ? r.gearF / r.incF : null)), gearShareE: agg(rows, (r) => (r.incE ? r.gearE / r.incE : null)),
            spendShareE: agg(rows, (r) => (r.incE ? r.spendE / r.incE : null)),
            leEndF: agg(rows, (r) => r.leEndF), leEndE: agg(rows, (r) => r.leEndE),
            buys: agg(rows, (r) => r.buys), firstBuyLevel: agg(rows, (r) => r.firstBuyLevel),
            trips: agg(rows, (r) => r.trips), tripInputs: agg(rows, (r) => r.tripInputs),
            auctionWinRate: mean(rows.flatMap((m) => m.runs.map((r) => (r.auctions ? r.auctionWins / r.auctions : null)))),
            commissions: agg(rows, (r) => r.commissions), deaths100: mean(rows.flatMap((m) => m.runs.map((r) => 100 * r.deaths / r.inputs))),
        });
    }
    // class view (variant V1_stufen, strategy sofortkaeufer and zielsparer)
    const classes = [];
    for (const v of ['V0_ist', 'V2_regional']) for (const st of ['sofortkaeufer', 'zielsparer']) for (const cls of CLASSES) {
        const m = matrix.find((x) => x.variant === v && x.strategy === st && x.cls === cls);
        const firsts = {};
        for (const r of m.runs) { const p = r.purchases[0]; if (p) { const k = `${p.rank}-${p.quality}-${p.base}`; firsts[k] = (firsts[k] || 0) + 1; } }
        const slotSpend = {};
        for (const r of m.runs) for (const p of r.purchases) { const k = p.base; slotSpend[k] = (slotSpend[k] || 0) + p.price; }
        classes.push({ variant: v, strategy: st, cls, leEndF: band(m.runs.map((r) => r.leEndF)), leEndE: band(m.runs.map((r) => r.leEndE)), gearF: band(m.runs.map((r) => r.gearF)), gearE: band(m.runs.map((r) => r.gearE)), goldEndE: band(m.runs.map((r) => r.goldEndE)), first_purchase: Object.entries(firsts).sort((a, b) => b[1] - a[1]).slice(0, 3), spend_by_base: slotSpend, toE: band(m.runs.map((r) => r.toE)) });
    }
    // spending categories, pooled, per variant x strategy (E rank)
    save('matrix', { table, classes, raw: matrix.map((m) => ({ variant: m.variant, strategy: m.strategy, cls: m.cls, runs: m.runs.map(({ purchases, byRank, ledger, ...x }) => ({ ...x, ledger, purchases: purchases.map((p) => `${p.how}:${p.rank}/${p.quality}/${p.base}${p.effects?.length ? '+' + p.effects.join('+') : ''}@${p.price}@L${p.level}:+${p.gain}`) })) })) });
    md.push('## E2 Strategien × Sortimentsvarianten (F→Ende E, alle Klassen gepoolt)', '');
    md.push('| Variante | Strategie | Eingaben bis E | Eingaben in E | Gold Ende F | Gold Ende E | Einn./100 F | Einn./100 E | Ausr.-Anteil F | Ausr.-Anteil E | LE Ende F | LE Ende E | Käufe | 1. Kauf bei L | Reisen | Auktion Siegquote | Aufträge |');
    md.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    for (const t of table) md.push(`| ${t.variant} | ${t.strategy} | ${fmt(t.toE)} | ${fmt(t.inE)} | ${fmt(t.goldEndF)} | ${fmt(t.goldEndE)} | ${fmt(t.incF100)} | ${fmt(t.incE100)} | ${fmt(t.gearShareF)} | ${fmt(t.gearShareE)} | ${fmt(t.leEndF)} | ${fmt(t.leEndE)} | ${fmt(t.buys)} | ${fmt(t.firstBuyLevel)} | ${fmt(t.trips)} | ${t.auctionWinRate == null ? '–' : r2(t.auctionWinRate)} | ${fmt(t.commissions)} |`);
    md.push('', '### Klassen (Sofortkäufer und Zielsparer)', '');
    md.push('| Variante | Strategie | Klasse | LE Ende F | LE Ende E | Ausrüstung F | Ausrüstung E | Gold Ende E | häufigster 1. Kauf | Ausgaben je Grundart |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const c of classes) md.push(`| ${c.variant} | ${c.strategy} | ${c.cls} | ${fmt(c.leEndF)} | ${fmt(c.leEndE)} | ${fmt(c.gearF)} | ${fmt(c.gearE)} | ${fmt(c.goldEndE)} | ${c.first_purchase.map(([k, n]) => `${k} (${n})`).join(', ')} | ${Object.entries(c.spend_by_base).map(([k, v]) => `${k} ${v}`).join(', ')} |`);
    md.push('');
}

// --------------------------------------------------------------------------------------------- E3 afford
if (want('afford')) {
    // income per input by rank from the baseline (no gear purchases) and the inputs per level
    const base = matrix.filter((m) => m.variant === 'V0_ist' && m.strategy === 'beobachtet');
    const ipi = { F: q(base.flatMap((m) => m.runs.map((r) => r.incF / r.inF)), 0.5), E: q(base.flatMap((m) => m.runs.map((r) => (r.inE ? r.incE / r.inE : null))), 0.5) };
    const ipl = { F: q(base.flatMap((m) => m.runs.map((r) => r.inF / 14)), 0.5), E: q(base.flatMap((m) => m.runs.map((r) => (r.inE ? r.inE / 15 : null))), 0.5) };
    const realMinPerInput = 3.3; // user_human median (out/calibration.json)
    const rows = [];
    const ref = { F: 8, E: 22 };
    for (const rank of ['F', 'E']) for (const [base_, cls] of [['martial_weapon', 'warrior'], ['arcane_focus', 'mage'], ['heavy_armor', 'warrior'], ['light_armor', 'rogue'], ['shield', 'warrior']]) for (const qual of QUALITIES) {
        const price = P.gearPrice(base_, qual, rank);
        if (price == null) continue;
        const slot = { martial_weapon: 'weapon', arcane_focus: 'weapon', heavy_armor: 'armor', light_armor: 'armor', shield: 'offhand' }[base_];
        const st = P.starter(cls);
        const set = { weapon: st[0], armor: st[1], offhand: null, [slot]: P.gearProfile(base_, qual, rank) };
        const le = W.levelEquivalent(cls, ref[rank], W.totals(st), W.totals(Object.values(set)));
        const inputs = price / ipi[rank];
        rows.push({ rank, base: base_, quality: qual, cls, price, le: +le.toFixed(2), gold_per_le: le > 0.01 ? Math.round(price / le) : null, inputs_to_afford: Math.round(inputs), real_hours: +(inputs * realMinPerInput / 60).toFixed(1), levels_meanwhile: +(inputs / ipl[rank]).toFixed(1), share_of_rank_income: +(price / (ipi[rank] * ipl[rank] * (rank === 'F' ? 14 : 15))).toFixed(2) });
    }
    save('afford', { income_per_input: ipi, inputs_per_level: ipl, real_min_per_input: realMinPerInput, rows });
    md.push('## E3 Zeit bis zur Leistbarkeit (Einkommen der Basislinie ohne Ausrüstungskäufe)', '');
    md.push(`Einkommen je Eingabe: F ${r2(ipi.F)}, E ${r2(ipi.E)} Gold; Eingaben je Level: F ${r2(ipl.F)}, E ${r2(ipl.E)}; Realzeit ${realMinPerInput} min je Eingabe (Mensch).`, '');
    md.push('| Rang | Grundart | Qualität | Preis | LE (Klasse, ggü. Start) | Gold je LE | Eingaben bis leistbar | Realstunden | Level in der Zeit | Anteil am Rangeinkommen |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const r of rows) md.push(`| ${r.rank} | ${r.base} | ${r.quality} | ${r.price} | ${r.le} (${r.cls}) | ${r.gold_per_le ?? '–'} | ${r.inputs_to_afford} | ${r.real_hours} | ${r.levels_meanwhile} | ${r.share_of_rank_income} |`);
    md.push('');
}

// --------------------------------------------------------------------------------------------- E4 trips
if (want('trips')) {
    const tr = [];
    for (const m of matrix) for (const r of m.runs) for (const p of r.purchases) if (String(p.how).startsWith('trip:') || p.how === 'auction') tr.push({ variant: m.variant, strategy: m.strategy, cls: m.cls, how: p.how, gain: p.gain, alt: p.local_alt_gain ?? null, price: p.price, level: p.level });
    const by = {};
    for (const t of tr) (by[`${t.variant}|${t.how}`] ||= []).push(t);
    const rows = Object.entries(by).map(([k, v]) => ({ key: k, n: v.length, gain: band(v.map((x) => x.gain)), local_alt: band(v.map((x) => x.alt)), extra_gain: band(v.filter((x) => x.alt != null).map((x) => x.gain - x.alt)), price: band(v.map((x) => x.price)) }));
    // trip economics: what a trip costs in inputs and what the same inputs would earn in XP-levels
    const ipl = 6.3;
    const tripCost = Object.fromEntries(Object.entries(lab.spec.world.days).map(([k, d]) => [k, { inputs: Math.round(d * 2 * 4), levels_of_progress: +(d * 2 * 4 / ipl).toFixed(2) }]));
    // regional vs no regional, same strategy: LE at end of E
    const cmp = [];
    for (const st of ['zielsparer', 'sofortkaeufer', 'auftraggeber', 'auktionsjaeger']) for (const v of VARIANTS) {
        const rows2 = matrix.filter((m) => m.variant === v && m.strategy === st);
        cmp.push({ strategy: st, variant: v, leEndE: agg(rows2, (r) => r.leEndE), tripInputs: agg(rows2, (r) => r.tripInputs), inE: agg(rows2, (r) => r.inE) });
    }
    save('trips', { trip_cost: tripCost, purchases: rows, comparison: cmp });
    md.push('## E4 Reisen, Aufträge, Auktionen', '');
    md.push(`Reisekosten (hin und zurück, 4 Eingaben je Reisetag, 6,3 Eingaben je Level): ${Object.entries(tripCost).filter(([, v]) => v.inputs).map(([k, v]) => `${k} ${v.inputs} Eingaben ≈ ${v.levels_of_progress} Level`).join('; ')}`, '');
    md.push('| Variante·Kaufweg | n | LE-Gewinn | bester lokaler Gewinn zum selben Budget | Mehrgewinn | Preis |', '|---|---|---|---|---|---|');
    for (const r of rows) md.push(`| ${r.key} | ${r.n} | ${fmt(r.gain)} | ${fmt(r.local_alt)} | ${fmt(r.extra_gain)} | ${fmt(r.price)} |`);
    md.push('', '| Strategie | Variante | LE Ende E | Reise-Eingaben | Eingaben in E |', '|---|---|---|---|---|');
    for (const c of cmp) md.push(`| ${c.strategy} | ${c.variant} | ${fmt(c.leEndE)} | ${fmt(c.tripInputs)} | ${fmt(c.inE)} |`);
    md.push('');
}

// --------------------------------------------------------------------------------------------- E5 effects
if (want('effects')) {
    const rows = lab.effectRows;
    const flat = [0, 0.15, 0.3];
    const ev = rows.map((r) => ({ ...r, flat: Object.fromEntries(flat.map((f) => [f, Math.round(r.base_price * f)])) }));
    const dead = rows.filter((r) => r.le === 0).map((r) => `${r.effect}@${r.base}/${r.rank}`);
    const perEffect = {};
    for (const r of rows) (perEffect[r.effect] ||= []).push(r);
    const summaryRows = Object.entries(perEffect).map(([k, v]) => ({ effect: k, condition: v[0].condition, le_median: q(v.map((x) => x.le), 0.5), le_max: Math.max(...v.map((x) => x.le)), prem_F: band(v.filter((x) => x.rank === 'F').map((x) => x.equal_value_premium)), prem_E: band(v.filter((x) => x.rank === 'E').map((x) => x.equal_value_premium)), factor_spread: [Math.min(...v.map((x) => x.equal_value_factor ?? 0)), Math.max(...v.map((x) => x.equal_value_factor ?? 0))] }));
    save('effects', { rows: ev, per_effect: summaryRows, dead_combinations: dead, candidate_factors: lab.effectFactors, gold_per_le: Object.fromEntries(['warrior', 'mage', 'rogue'].flatMap((c) => ['martial_weapon', 'arcane_focus', 'heavy_armor', 'light_armor', 'shield'].filter((b) => E.users(b).includes(c)).map((b) => [`${c}/${b}`, { F: Math.round(E.goldPerLE(c, b, 'F').perLE), E: Math.round(E.goldPerLE(c, b, 'E').perLE) }]))) });
    md.push('## E5 Effektbepreisung (überragend, Referenzlevel F8/E22)', '');
    md.push('| Effekt | Bedingung | LE Median | LE max | Gleichwert-Aufschlag F (Gold) | E (Gold) | Faktorspanne über Grundarten |', '|---|---|---|---|---|---|---|');
    for (const r of summaryRows) md.push(`| ${r.effect} | ${r.condition ?? '–'} | ${r2(r.le_median)} | ${r2(r.le_max)} | ${fmt(r.prem_F)} | ${fmt(r.prem_E)} | ${r2(r.factor_spread[0])}–${r2(r.factor_spread[1])} |`);
    md.push('', `Wirkungslose Kombinationen (Klasse, die die Grundart trägt, profitiert nicht): ${dead.join(', ') || 'keine'}`, '');
}

// --------------------------------------------------------------------------------------------- E6 rank curve
if (want('rankcurve')) {
    const bands = P.rankBands();
    const rows = [];
    // inputs and gold per rank from a long baseline run (pay bands end at L29: beyond that the last band repeats)
    const long = [];
    for (let i = 1; i <= Math.min(SEEDS, 10); i++) long.push(lab.run({ cls: 'warrior', strategy: 'beobachtet', variant: 'V0_ist', seed: 31 * i, maxInputs: 3000, stopLevel: 104 }));
    for (const rk of RANKS) {
        const [lo, hi] = bands[rk];
        const xpNeed = Array.from({ length: hi - lo + 1 }, (_, k) => (lo + k) * 100).reduce((a, b) => a + b, 0);
        const mid = Math.round((lo + hi) / 2);
        const pb = P.payBands().find((b) => mid <= b[0]) || P.payBands().at(-1);
        const inputs = q(long.map((s) => { const a = s.rankAt[rk], b = s.rankAt[RANKS[RANKS.indexOf(rk) + 1]]; return a != null && b != null ? b - a : null; }), 0.5);
        const income = q(long.map((s) => { const l = s.byRank[rk]; return l ? Object.values(l).filter((v) => v > 0).reduce((a, b) => a + b, 0) : null; }), 0.5);
        const w = (qq) => P.gearPrice('martial_weapon', qq, rk);
        const a = (qq) => P.gearPrice('heavy_armor', qq, rk);
        const wp = P.gearProfile('martial_weapon', 'exceptional', rk);
        rows.push({
            rank: rk, levels: [lo, hi], xp_need: xpNeed, quest_xp_standard_mid: P.questXp(mid, 'standard'), defeat_xp_mid: P.defeatXp(mid, 'normal', rk),
            pay_band_mid: pb ? [pb[1], pb[2]] : null, pay_band_beyond_table: mid > P.payBands().at(-1)[0],
            inputs_in_rank: inputs, income_in_rank: income,
            weapon_common: w('common'), weapon_exceptional: w('exceptional'), weapon_exc_points: P.gearPoints(wp), armor_exceptional: a('exceptional'),
            guide_factor: P.guideFactor(rk), loot_factor: P.lootRankFactor(rk), manual: P.skillSource('manual', rk), stone: P.skillSource('stone', rk),
        });
    }
    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1], b = rows[i];
        b.ratio = Object.fromEntries(['xp_need', 'quest_xp_standard_mid', 'income_in_rank', 'weapon_common', 'weapon_exceptional', 'weapon_exc_points', 'armor_exceptional', 'loot_factor', 'guide_factor', 'manual', 'stone'].map((k) => [k, a[k] && b[k] ? +(b[k] / a[k]).toFixed(2) : null]));
        b.ratio.pay_mid = a.pay_band_mid && b.pay_band_mid ? +(((b.pay_band_mid[0] + b.pay_band_mid[1]) / (a.pay_band_mid[0] + a.pay_band_mid[1]))).toFixed(2) : null;
    }
    save('rankcurve', { rows });
    md.push('## E6 Rangkurve F…S (Produktwerte; ab D außerhalb der Lohntabelle)', '');
    md.push('| Rang | Level | XP-Bedarf | Quest-XP (std, Mitte) | Lohnband Mitte | Eingaben im Rang | Einkommen im Rang | Waffe gew. | Waffe außerg. (Punkte) | schwere Rüstung außerg. | Beute-Faktor | Richtwert-Faktor | Handbuch | Stein |', '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    for (const r of rows) md.push(`| ${r.rank} | ${r.levels.join('–')} | ${r.xp_need} | ${r.quest_xp_standard_mid} | ${r.pay_band_mid ? r.pay_band_mid.join('–') : '–'}${r.pay_band_beyond_table ? ' (Tabellenende)' : ''} | ${r0(r.inputs_in_rank)} | ${r0(r.income_in_rank)} | ${r.weapon_common ?? '–'} | ${r.weapon_exceptional ?? '–'} (${r.weapon_exc_points ?? '–'}) | ${r.armor_exceptional ?? '–'} | ${r.loot_factor} | ${r.guide_factor} | ${r.manual ?? '–'} | ${r.stone ?? '–'} |`);
    md.push('', 'Verhältnis zum Vorrang:', '', '| Rang | XP-Bedarf | Quest-XP | Lohn | Einkommen | Waffe gew. | Waffe außerg. | Waffenpunkte | Rüstung außerg. | Beute | Richtwert |', '|---|---|---|---|---|---|---|---|---|---|---|');
    for (const r of rows.slice(1)) md.push(`| ${r.rank} | ${r.ratio.xp_need ?? '–'} | ${r.ratio.quest_xp_standard_mid ?? '–'} | ${r.ratio.pay_mid ?? '–'} | ${r.ratio.income_in_rank ?? '–'} | ${r.ratio.weapon_common ?? '–'} | ${r.ratio.weapon_exceptional ?? '–'} | ${r.ratio.weapon_exc_points ?? '–'} | ${r.ratio.armor_exceptional ?? '–'} | ${r.ratio.loot_factor ?? '–'} | ${r.ratio.guide_factor ?? '–'} |`);
    md.push('');
}

// --------------------------------------------------------------------------------------------- E7 sensitivity
if (want('sensitivity')) {
    const cases = [
        { name: 'mitte', mode: 'mid' }, { name: 'niedrig (Kampf leicht)', mode: 'low' }, { name: 'hoch (Kampf schwer)', mode: 'high' },
        { name: 'gezogen (Basis)', mode: null },
        { name: 'Ausrüstungsgewicht 0,5', mode: null, strat: { gearWeight: 0.5 } },
        { name: 'Reserve 100, Mindestgewinn 0,3', mode: null, strat: { reserve: 100, min_gain: 0.3 } },
        { name: 'Arbeit unter Level (−2…0)', mode: null, strat: { work_offset: [-2, -1, 0] } },
    ];
    const out = [];
    for (const c of cases) for (const variant of ['V0_ist', 'V2_regional']) {
        const rs = [];
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
            const strategy = { ...lab.STRATEGIES.sofortkaeufer, ...(c.strat || {}) };
            rs.push(summary(lab.run({ cls, strategy, variant, seed: 104729 * i + cls.length, maxInputs: 700, stopLevel: 29, mode: c.mode })));
        }
        out.push({ case: c.name, variant, toE: band(rs.map((r) => r.toE)), inE: band(rs.map((r) => r.inE)), goldEndF: band(rs.map((r) => r.goldEndF)), goldEndE: band(rs.map((r) => r.goldEndE)), leEndE: band(rs.map((r) => r.leEndE)), buys: band(rs.map((r) => r.buys)), deaths100: mean(rs.map((r) => 100 * r.deaths / r.inputs)) });
    }
    save('sensitivity', { cases: out });
    md.push('## E7 Sensitivität (Sofortkäufer)', '');
    md.push('| Fall | Variante | Eingaben bis E | Eingaben in E | Gold Ende F | Gold Ende E | LE Ende E | Käufe | Tode/100 Eingaben |', '|---|---|---|---|---|---|---|---|---|');
    for (const o of out) md.push(`| ${o.case} | ${o.variant} | ${fmt(o.toE)} | ${fmt(o.inE)} | ${fmt(o.goldEndF)} | ${fmt(o.goldEndE)} | ${fmt(o.leEndE)} | ${fmt(o.buys)} | ${r2(o.deaths100)} |`);
    md.push('');
}

const head = [`# Simulationsergebnisse (automatisch erzeugt)`, '', `Engine ${meta.engine}, Kampfdaten: ${meta.combat}, Seeds je Zelle: ${SEEDS}, Stand ${meta.generated}.`, 'Werte: Median (p25–p75). LE = Level-Äquivalent der Ausrüstung gegenüber der Startausrüstung (vorläufiges Kampfkraftmodell). Beobachtung und Modell, keine Balanceentscheidung.', ''];
writeFileSync(path.join(OUT, 'RESULTS.md'), [...head, ...md].join('\n') + '\n');
console.log(`wrote ${OUT}`);
