#!/usr/bin/env node
// Targeted counter-checks for the corrections after the GPT review (WIRT-GPT-01/02/03/04/05/07). Not a matrix, not a
// release test: a handful of focused probes, each a pure function of (engine, data files, seeds).
//   node sim/checks.mjs [--old DIR] [--seeds N] [--out DIR]
// --old DIR: a checkout of the previous prototype (economy-lab of commit c796d6cf) to show the old behaviour beside
// the corrected one where that is meaningful (G1, G2, G5, subset).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { makeLab, DATA } from './lab.mjs';
import { loadCombat, makeCombat } from './combat_interface.mjs';
import { rng } from './rng.mjs';
import { STRATEGIES } from './strategies.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const SEEDS = +opt('seeds', 20);
const OLD = opt('old', null);
const OUT = path.resolve(opt('out', path.join(HERE, '../out/checks')));
mkdirSync(OUT, { recursive: true });
const CK = path.join(DATA, 'checks');
const CLASSES = ['warrior', 'mage', 'rogue'];
const med = (a) => { const v = a.filter((x) => x != null).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length / 2)] : null; };
const mean = (a) => { const v = a.filter((x) => x != null); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
const r2 = (x) => (x == null ? '–' : (+x).toFixed(2));
const r0 = (x) => (x == null ? '–' : Math.round(x));
const res = {};
const md = ['# Gegenproben nach dem GPT-Review (G1–G7)', '', `Seeds je Zelle: ${SEEDS}. Prüfdaten unter data/checks/ sind ausdrücklich keine Messungen.`, ''];

const lab = await makeLab();
const P = lab.P;
const old = OLD ? {
    ci: await import(pathToFileURL(path.join(OLD, 'economy-lab/sim/combat_interface.mjs'))),
    lab: await import(pathToFileURL(path.join(OLD, 'economy-lab/sim/lab.mjs'))),
    market: await import(pathToFileURL(path.join(OLD, 'economy-lab/sim/market.mjs'))),
} : null;

// ------------------------------------------------------------------------------------------------ G1 combat interface
{
    const base = path.join(DATA, 'combat_provisional.json');
    const N = 4000;
    const ctx = { level: 10, rank: 'F', cls: 'warrior', gearLE: 0, workLevel: 11, companions: 0, firstClear: true };
    const probe = (mk, spec, activity, family = null) => {
        const c = mk(P, spec, {});
        const r = rng(4242);
        let fail = 0, cov = 0, covN = 0, multi = 0, distinct = 0, enc = 0, withM = 0, failWithM = 0;
        for (let i = 0; i < N; i++) {
            const o = c.outcome(activity, { ...ctx, family }, r);
            if (o.failed) fail++;
            const anyMeasured = o.coverage ? o.coverage.measured > 0 : o.encounter_rounds != null; // old: encounter layer used
            if (anyMeasured) { withM++; if (o.failed) failWithM++; }
            if (o.coverage) { if (o.coverage.share != null) { cov += o.coverage.share; covN++; } enc += o.encounters.length; }
            const groups = o.encounters?.filter((e) => e.kind === 'normal' || e.kind === 'elite');
            if (groups && groups.length > 1) { multi++; if (new Set(groups.map((e) => e.foes.map((f) => `${f.level}${f.type}`).join(','))).size > 1) distinct++; }
        }
        return { fail_rate: +(fail / N).toFixed(4), fail_rate_if_any_measured: withM ? +(failWithM / withM).toFixed(4) : null, any_measured_share: +(withM / N).toFixed(3), coverage: covN ? +(cov / covN).toFixed(3) : null, encounters_per_activity: +(enc / N).toFixed(2), multi_fight: multi, distinct_groups_share: multi ? +(distinct / multi).toFixed(3) : null };
    };
    const prov = loadCombat(base);
    const part = loadCombat(base, path.join(CK, 'import_partial.json'));
    const clear = prov.work_board.families.clear;
    const g1 = {
        status_partial_import: part.status,
        dungeon: { provisional: probe(makeCombat, prov, 'dungeon'), partial_import: probe(makeCombat, part, 'dungeon') },
        clear: { provisional: probe(makeCombat, prov, 'guild_quest', clear), partial_import: probe(makeCombat, part, 'guild_quest', clear) },
    };
    if (old) {
        const oprov = old.ci.loadCombat(base), opart = old.ci.loadCombat(base, path.join(CK, 'import_partial.json'));
        g1.dungeon_old = { provisional: probe(old.ci.makeCombat, oprov, 'dungeon'), partial_import: probe(old.ci.makeCombat, opart, 'dungeon') };
    }
    // booked values: a row with booked xp/loot/coins is taken as booked, not recomputed
    const booked = loadCombat(base, path.join(CK, 'import_booked.json'));
    const cb = makeCombat(P, booked, {});
    const rb = rng(77);
    let bx = 0, bn = 0, wonNormal = 0;
    for (let i = 0; i < 500; i++) {
        const o = cb.outcome('hunt', { ...ctx, family: null }, rb);
        const wn = o.encounters.filter((e) => e.result === 'won' && e.kind === 'normal').length;
        wonNormal += wn; bx += o.bookedXp || 0; bn++;
    }
    g1.booked = { won_normal_encounters: wonNormal, booked_xp_total: bx, xp_per_won_normal: wonNormal ? +(bx / wonNormal).toFixed(1) : null };
    res.G1 = g1;
    md.push('## G1 Kampfschnittstelle je Begegnung (WIRT-GPT-01)', '',
        `Prüfimport nur für normale Begegnungen (sicherer Sieg); Status des Imports: **${part.status}**. ${N} Aktivitäten je Zelle, PC L10, Arbeitsstufe 11.`, '',
        '| Aktivität | Fassung | Fehlschlagquote ohne Import | mit Teilimport | davon: Aktivitäten mit mind. einer Importzeile | Fehlschlagquote dort | Abdeckung (Anteil gemessener Begegnungen) | Begegnungen je Aktivität | unterschiedliche Kampfgruppen |', '|---|---|---|---|---|---|---|---|---|',
        `| Dungeon (Wächter, Boss) | korrigiert | ${r2(g1.dungeon.provisional.fail_rate)} | ${r2(g1.dungeon.partial_import.fail_rate)} | ${r2(g1.dungeon.partial_import.any_measured_share)} | ${r2(g1.dungeon.partial_import.fail_rate_if_any_measured)} | ${r2(g1.dungeon.partial_import.coverage)} | ${g1.dungeon.partial_import.encounters_per_activity} | ${r2(g1.dungeon.partial_import.distinct_groups_share)} |`,
        ...(old ? [`| Dungeon (Wächter, Boss) | alt c796d6cf | ${r2(g1.dungeon_old.provisional.fail_rate)} | ${r2(g1.dungeon_old.partial_import.fail_rate)} | ${r2(g1.dungeon_old.partial_import.any_measured_share)} | ${r2(g1.dungeon_old.partial_import.fail_rate_if_any_measured)} | nicht ausgewiesen | – | nein (erste Gruppe für jeden Kampf) |`] : []),
        `| Auftrag Familie clear | korrigiert | ${r2(g1.clear.provisional.fail_rate)} | ${r2(g1.clear.partial_import.fail_rate)} | ${r2(g1.clear.partial_import.any_measured_share)} | ${r2(g1.clear.partial_import.fail_rate_if_any_measured)} | ${r2(g1.clear.partial_import.coverage)} | ${g1.clear.partial_import.encounters_per_activity} | ${r2(g1.clear.partial_import.distinct_groups_share)} |`, '',
        'Alte Fassung: Sobald eine Importzeile irgendeinen Kampf traf, entfiel das vorläufige Risiko für die ganze Aktivität, Wächter und Boss eingeschlossen (Fehlschlagquote dort 0). Korrigiert behalten nicht abgedeckte Begegnungen ihr vorläufiges Risiko, und die Abdeckung wird ausgewiesen.', '',
        `Gebuchte Werte: ${g1.booked.won_normal_encounters} gewonnene normale Begegnungen mit Prüfzeile xp 123 ergeben ${g1.booked.xp_per_won_normal} gebuchte XP je Begegnung (keine Neuberechnung).`, '');
}

// ------------------------------------------------------------------------------------------------ G2 death and reload
{
    const deadly = path.join(CK, 'import_deadly.json');
    const L = await makeLab({ measured: deadly });
    const runs = { reload: [], end: [] };
    const traces = [];
    for (const policy of ['reload', 'end']) for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
        const trace = [];
        const s = L.run({ cls, strategy: 'beobachtet', variant: 'V0_ist', seed: 31 * i + cls.length, maxInputs: 300, stopLevel: 40, deathPolicy: policy, trace });
        runs[policy].push({ toL9: s.levelAt[9] ?? null, deaths100: 100 * s.deaths / s.inputs, lost100: 100 * s.lost_inputs / s.inputs, ended: s.ended, level: s.level, inputs: s.inputs });
        if (policy === 'reload') traces.push(...trace);
    }
    const restored = traces.filter((t) => t.after.xp === t.snap.xp && t.after.level === t.snap.level && t.after.gold === t.snap.gold && t.after.materials === t.snap.materials).length;
    const gained = traces.filter((t) => t.before.xp !== t.snap.xp || t.before.level !== t.snap.level).length; // XP between snapshot and death (none expected: nothing is booked before the outcome)
    const g2 = {
        reload: { deaths100_now: +mean(runs.reload.map((r) => r.deaths100)).toFixed(2), deaths: traces.length, restored_exactly: restored, xp_booked_in_fatal_activity: gained, toL9: med(runs.reload.map((r) => r.toL9)), deaths100: +mean(runs.reload.map((r) => r.deaths100)).toFixed(2), lost_inputs_per_100: +mean(runs.reload.map((r) => r.lost100)).toFixed(1) },
        end: { runs: runs.end.length, ended_by_death: runs.end.filter((r) => r.ended === 'death').length, ended_before_L9: runs.end.filter((r) => r.ended === 'death' && r.toL9 == null).length, median_level_at_end: med(runs.end.map((r) => r.level)) },
    };
    if (old) {
        const OL = await old.lab.makeLab({ measured: deadly });
        const o = [];
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) { const s = OL.run({ cls, strategy: 'beobachtet', variant: 'V0_ist', seed: 31 * i + cls.length, maxInputs: 300, stopLevel: 40 }); o.push({ toL9: s.levelAt[9] ?? null, deaths100: 100 * s.deaths / s.inputs, xpCombat: s.ledgerXp?.combat || 0 }); }
        g2.old = { toL9: med(o.map((r) => r.toL9)), deaths100: +mean(o.map((r) => r.deaths100)).toFixed(2), note: 'alte Fassung: halbe Gegnerzahl als XP und Beute auch bei Tod, Kampagne läuft mit Todeszähler weiter' };
    }
    res.G2 = g2;
    md.push('## G2 Tod, Rücksprung und lebender Rückzug (WIRT-GPT-02)', '',
        'Prüfimport: jede Begegnung 10 % Tod, 10 % Rückzug. Strategie beobachtet, V0, bis 300 Eingaben.', '',
        `- Rücksprung (Standard, ENT-470): ${g2.reload.deaths} Tode, davon **${g2.reload.restored_exactly}** exakt auf den Stand vor der Aktivität zurückgesetzt (XP, Level, Gold, Material); in der tödlichen Aktivität gebuchte XP: **${g2.reload.xp_booked_in_fatal_activity}**. Verlorene Eingaben je 100: ${g2.reload.lost_inputs_per_100}. Eingaben bis L9: ${r0(g2.reload.toL9)}; Tode je 100 Eingaben ${g2.reload.deaths100}.`,
        `- Endgültiger Tod (Politik end): ${g2.end.ended_by_death} von ${g2.end.runs} Läufen enden durch Tod, ${g2.end.ended_before_L9} davon vor L9; medianes Endlevel ${g2.end.median_level_at_end}. Solche Läufe zählen nicht in Fortschrittsstatistiken.`,
        ...(old ? [`- Alte Fassung mit gleichem Import: Eingaben bis L9 ${r0(g2.old.toL9)} (korrigiert ${r0(g2.reload.toL9)}); Tod je 100 Eingaben ${g2.old.deaths100}. ${g2.old.note}.`] : []), '');
}

// ------------------------------------------------------------------------------------------------ G3 bookings and commissions
{
    const rows = [];
    const cases = { normal: STRATEGIES.auftraggeber, knapp: { ...STRATEGIES.auftraggeber, reserve: 0, horizon_inputs: 400, comfort: 1 } };
    const out = {};
    for (const [name, strat] of Object.entries(cases)) {
        let minGold = Infinity, comm = 0, waited = 0, unmet = {}, depBal = 0, priceSum = 0, pendingDep = 0, errors = 0;
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
            let s;
            try { s = lab.run({ cls, strategy: strat, variant: 'V4_auftrag', seed: 7919 * i + 13 * cls.length, maxInputs: 700, stopLevel: 29 }); } catch (e) { errors++; continue; }
            minGold = Math.min(minGold, s.minGold);
            comm += s.commissions.length;
            waited += s.commissions.filter((c) => c.waited_for_gold > 0).length;
            for (const [k, v] of Object.entries(s.unmet)) unmet[k] = (unmet[k] || 0) + v;
            depBal += -((s.ledger['gear:deposit'] || 0) + (s.ledger['gear:balance'] || 0));
            priceSum += s.commissions.reduce((a, c) => a + c.price, 0);
            if (s.pending) pendingDep += s.pending.paid;
        }
        out[name] = { min_gold: minGold, booking_errors: errors, commissions_collected: comm, collected_after_waiting_for_gold: waited, unmet_voluntary_costs: unmet, deposit_plus_balance: depBal, collected_prices_plus_open_deposits: priceSum + pendingDep };
    }
    if (old) { // the old prototype booked the balance unchecked: measure its lowest gold in the tight case
        const OL = await old.lab.makeLab();
        let minOld = Infinity, negRuns = 0;
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
            const s = OL.run({ cls, strategy: { ...cases.knapp, party_share: 0 }, variant: 'V4_auftrag', seed: 7919 * i + 13 * cls.length, maxInputs: 700, stopLevel: 29 });
            const m = Math.min(...s.timeline.map((t) => t.gold)); minOld = Math.min(minOld, m); if (m < 0) negRuns++;
        }
        out.old_knapp = { min_gold_at_checkpoints: minOld, runs_with_negative_gold: negRuns };
    }
    res.G3 = out;
    md.push('## G3 Buchungen und Auftragsanfertigung (WIRT-GPT-03)', '',
        'Variante V4_auftrag, Strategie auftraggeber; Fall „knapp“: keine Rücklage, Horizont 400 Eingaben, Herberge jede Nacht.', '',
        '| Fall | kleinstes Gold | Buchungsfehler | abgeholte Aufträge | davon nach Warten auf Restgold | unbezahlbare freiwillige Kosten | Anzahlung + Rest | Preise abgeholt + offene Anzahlungen |', '|---|---|---|---|---|---|---|---|',
        ...['normal', 'knapp'].map((k) => `| ${k} | ${out[k].min_gold} | ${out[k].booking_errors} | ${out[k].commissions_collected} | ${out[k].collected_after_waiting_for_gold} | ${JSON.stringify(out[k].unmet_voluntary_costs)} | ${out[k].deposit_plus_balance} | ${out[k].collected_prices_plus_open_deposits} |`),
        ...(old ? ['', `Alte Fassung, Fall knapp: kleinstes Gold an Kontrollpunkten ${out.old_knapp.min_gold_at_checkpoints}, Läufe mit negativem Gold ${out.old_knapp.runs_with_negative_gold}.`] : []), '');
}

// ------------------------------------------------------------------------------------------------ G4 work board
{
    const { calibrate } = await import('./calibrate.mjs');
    const c = await calibrate({ seeds: SEEDS, lab });
    let q = 0, inp = 0, xq = 0, xc = 0, fam = {}, gaps = [];
    for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
        const s = lab.run({ cls, strategy: 'beobachtet', variant: 'V0_ist', seed: 1000 * i + cls.length, maxInputs: 140, stopLevel: 40 });
        q += s.quests; inp += s.inputs; xq += s.ledgerXp?.quest || 0; xc += s.ledgerXp?.combat || 0; gaps.push(...s.workLevels);
        for (const [k, v] of Object.entries(s.families)) fam[k] = (fam[k] || 0) + v;
    }
    const tot = Object.values(fam).reduce((a, b) => a + b, 0);
    gaps.sort((a, b) => a - b);
    res.G4 = { inputs_to: c.inputsTo, xp_per_input: c.xpPer, quests_per_100: +(100 * q / inp).toFixed(2), quest_xp_share: +(xq / (xq + xc)).toFixed(2), work_gap: { p25: gaps[gaps.length >> 2], median: gaps[gaps.length >> 1], p75: gaps[(3 * gaps.length) >> 2] }, family_share: Object.fromEntries(Object.entries(fam).map(([k, v]) => [k, +(v / tot).toFixed(3)])) };
    const f = (b) => `${b.median} (${b.p25}–${b.p75})`;
    md.push('## G4 Auftragsbrett nach Familien und Gebietsgefahr (WIRT-GPT-04)', '',
        'Strategie beobachtet, V0, bis 140 Eingaben. Beobachtet: Mensch (.283–.290, alte Questregeln) L5 25,5 · L9 52; .307k (G1) L5 35. Alter Prototyp: L5 41 · L9 77,5.', '',
        `- Eingaben bis L5 ${f(c.inputsTo[5])}, L9 ${f(c.inputsTo[9])}, L11 ${f(c.inputsTo[11])}, L15 ${f(c.inputsTo[15])}.`,
        `- Quests je 100 Eingaben ${res.G4.quests_per_100} (beobachtet 5,5–5,6); Anteil Quest-XP ${res.G4.quest_xp_share} (beobachtet 0,37–0,62).`,
        `- Abstand Auftragsstufe − PC-Level: Median ${res.G4.work_gap.median} (${res.G4.work_gap.p25} bis ${res.G4.work_gap.p75}); die Stufe kommt aus der Gebietsgefahr, der PC wählt nur unter den Angeboten.`,
        `- Familienanteile: ${Object.entries(res.G4.family_share).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${Math.round(100 * v)} %`).join(', ')}.`, '');
}

// ------------------------------------------------------------------------------------------------ G5 market identity
{
    const out = {};
    for (const variant of ['V1_stufen', 'V2_regional', 'V3_reisehaendler', 'V5_auktion']) {
        const { makeMarket } = await import('./market.mjs');
        const mk = makeMarket(P, lab.spec, variant, { effectFactors: lab.effectFactors });
        const c = mk.campaign(7);
        const day = 5;
        const city = c.stockAt('city', 'city:3', day);
        const asKey = (o) => `${o.key}@${o.price}`;
        const full = new Set(city.map(asKey));
        const subsets = {};
        for (const [cls, rank] of [['warrior', 'F'], ['mage', 'F'], ['rogue', 'E'], ['warrior', 'E']]) {
            const usable = Object.values(lab.spec.class_bases[cls]).flat();
            const mine = c.forPc(city, usable, rank);
            subsets[`${cls}/${rank}`] = { offers: mine.length, all_in_shared_stock: mine.every((o) => full.has(asKey(o))) };
        }
        // bought stays bought
        const pick = city.find((o) => o.stock !== 'ample');
        let boughtGone = null, nextPeriodBack = null;
        if (pick) {
            c.markBought(pick);
            boughtGone = !c.stockAt('city', 'city:3', day).some((o) => o.key === pick.key);
            const later = pick.stock === 'weekly' ? day + 7 : pick.stock === 'daily' ? day + 1 : day + 30;
            nextPeriodBack = c.stockAt('city', 'city:3', later).some((o) => o.base === pick.base && o.quality === pick.quality && o.rank === pick.rank);
        }
        const c2 = mk.campaign(8);
        out[variant] = { stock: city.length, by_pc: subsets, bought_gone_same_period: boughtGone, restocked_next_period: nextPeriodBack, other_campaign_differs: JSON.stringify(c2.stockAt('city', 'city:3', day).map((o) => o.effects)) !== JSON.stringify(city.map((o) => o.effects)),
            hubs: c.hubs().map((h) => `${h.realm}:${h.days}`) };
    }
    if (old) {
        const OM = old.market;
        const spec = OM.loadMarketSpec(path.join(OLD, 'economy-lab/data/market_variants.json'));
        const m1 = OM.makeMarket(P, spec, 'V1_stufen', { effectFactors: lab.effectFactors });
        const fF = m1.stockAt('city', 5, 'warrior', 'F').filter((o) => o.rank === 'F'), fE = m1.stockAt('city', 5, 'warrior', 'E').filter((o) => o.rank === 'F');
        const fx = (l) => l.map((o) => `${o.base}/${o.quality}:${o.effects.join('+')}`).sort().join('|');
        const m2 = OM.makeMarket(P, spec, 'V2_regional', { effectFactors: lab.effectFactors });
        const hw = m2.stockAt('regional_hub', 5, 'warrior', 'F'), hm = m2.stockAt('regional_hub', 5, 'mage', 'F');
        const m3 = OM.makeMarket(P, spec, 'V3_reisehaendler', { effectFactors: lab.effectFactors });
        out.old = { same_city_F_goods_for_F_and_E_pc: fx(fF) === fx(fE), regional_hub_warrior_vs_mage_bases: [[...new Set(hw.map((o) => o.base))], [...new Set(hm.map((o) => o.base))]],
            travelling_ranks_F_pc: [...new Set(m3.travelling(1, 'warrior', 'F').map((o) => o.rank))], travelling_ranks_E_pc: [...new Set(m3.travelling(1, 'warrior', 'E').map((o) => o.rank))] };
    }
    res.G5 = out;
    md.push('## G5 Stabile Markt-Identität (WIRT-GPT-05)', '',
        'Kampagne 7, Stadt city:3, Tag 5. Das Lager wird ohne Klasse und Rang des PC erzeugt; die Klasse wählt nur Nutzbares, das Rangschloss nur den Zugang.', '',
        '| Variante | Lager | Teilmengen je PC im gemeinsamen Lager | gekauft bleibt gekauft | Nachschub nächste Periode | andere Kampagne anderes Lager |', '|---|---|---|---|---|---|',
        ...['V1_stufen', 'V2_regional', 'V3_reisehaendler', 'V5_auktion'].map((v) => `| ${v} | ${out[v].stock} | ${Object.entries(out[v].by_pc).map(([k, x]) => `${k} ${x.offers}${x.all_in_shared_stock ? ' ✓' : ' ✗'}`).join(', ')} | ${out[v].bought_gone_same_period} | ${out[v].restocked_next_period} | ${out[v].other_campaign_differs} |`),
        '', `Regionalbörsen als feste Orte je Reich (Kampagne 7): ${out.V2_regional.hubs.join(', ')}.`,
        ...(old ? ['', `Alte Fassung: gleiche F-Ware derselben Stadt für F- und E-PC: ${out.old.same_city_F_goods_for_F_and_E_pc}; Regionalbörse Krieger ${JSON.stringify(out.old.regional_hub_warrior_vs_mage_bases[0])} gegenüber Magier ${JSON.stringify(out.old.regional_hub_warrior_vs_mage_bases[1])} (Klassenheimat); Reisehändler-Ränge F-PC ${JSON.stringify(out.old.travelling_ranks_F_pc)}, E-PC ${JSON.stringify(out.old.travelling_ranks_E_pc)}.`] : []), '');
}

// ------------------------------------------------------------------------------------------------ G7 party shares
{
    const out = {};
    for (const n of [0, 1, 2]) {
        const strat = { ...STRATEGIES.sofortkaeufer, companions: n, party_power_le: [0, 1.5, 2.5][n] };
        const rows = [];
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
            const s = lab.run({ cls, strategy: strat, variant: 'V0_ist', seed: 7919 * i + 13 * cls.length, maxInputs: 700, stopLevel: 29 });
            const guild = s.ledger['quest:guild'] || 0, out_ = s.ledger['quest:share_out'] || 0;
            const xpAll = Object.values(s.ledgerXp || {}).reduce((a, b) => a + b, 0);
            rows.push({ payOwn: guild ? (guild + out_) / guild : null, xpOwn: xpAll / (xpAll + s.xpShared), toE: s.rankAt.E ?? null, goldEndF: s.goldAtRankEnd.F ?? null, deaths100: 100 * s.deaths / s.inputs });
        }
        out[n] = { pay_own_share: +mean(rows.map((r) => r.payOwn)).toFixed(3), xp_own_share: +mean(rows.map((r) => r.xpOwn)).toFixed(3), toE: med(rows.map((r) => r.toE)), goldEndF: med(rows.map((r) => r.goldEndF)), deaths100: +mean(rows.map((r) => r.deaths100)).toFixed(2) };
    }
    res.G7 = out;
    md.push('## G7 Gruppenanteile (WIRT-GPT-07)', '',
        'Sofortkäufer V0 mit 0, 1, 2 Begleitern; Teilung wie splitPool (PC zuerst), Schutzperson nicht beteiligt; Kampfkraftzuschlag der Begleiter vorläufig 1,5 bzw. 2,5 LE.', '',
        '| Begleiter | eigener Lohnanteil | eigener XP-Anteil | Eingaben bis E | Gold Ende F | Tod je 100 |', '|---|---|---|---|---|---|',
        ...[0, 1, 2].map((n) => `| ${n} | ${r2(out[n].pay_own_share)} | ${r2(out[n].xp_own_share)} | ${r0(out[n].toE)} | ${r0(out[n].goldEndF)} | ${r2(out[n].deaths100)} |`), '');
}

// ------------------------------------------------------------------------------------------------ small subset: do headline claims shift?
{
    const cells = [['V0_ist', 'beobachtet'], ['V0_ist', 'sofortkaeufer'], ['V0_ist', 'gruppe1'], ['V1_stufen', 'sofortkaeufer'], ['V2_regional', 'zielsparer'], ['V3_reisehaendler', 'sofortkaeufer'],
        ['V4_auftrag', 'sofortkaeufer'], ['V4_auftrag', 'auftraggeber'], ['V4_auftrag', 'gruppe1'], ['V5_auktion', 'auktionsjaeger']];
    const run1 = (L, variant, strategy) => {
        const rows = [];
        for (const cls of CLASSES) for (let i = 1; i <= SEEDS; i++) {
            const s = L.run({ cls, strategy, variant, seed: 7919 * i + 13 * cls.length, maxInputs: 700, stopLevel: 29 });
            const gear = -Object.entries(s.byRank.F || {}).filter(([k]) => k === 'gear' || k.startsWith('gear:')).reduce((a, [, v]) => a + v, 0);
            const leAt = (n) => { if (n == null) return null; let v = 0; for (const t of s.timeline) { if (t.input <= n) v = t.le; else break; } return v; };
            const incE = Object.values(s.byRank.E || {}).filter((v) => v > 0).reduce((a, x) => a + x, 0);
            const gearE = -Object.entries(s.byRank.E || {}).filter(([k]) => k === 'gear' || k.startsWith('gear:')).reduce((a, [, v]) => a + v, 0);
            const won = (s.auctions || []).filter((a) => a.won != null);
            rows.push({ toE: s.rankAt.E ?? null, inE: s.rankAt.D != null && s.rankAt.E != null ? s.rankAt.D - s.rankAt.E : null, goldEndF: s.goldAtRankEnd.F ?? null, gearF: gear, buys: s.purchases.length, deaths100: 100 * s.deaths / s.inputs, lost100: s.lost_inputs != null ? 100 * s.lost_inputs / s.inputs : null,
                leEndF: leAt(s.rankAt.E), leEndE: leAt(s.rankAt.D), gearShareE: incE ? gearE / incE : null, firstBuy: s.purchases[0]?.level ?? null, aucWin: won.length ? won.filter((a) => a.won).length / won.length : null });
        }
        return { toE: med(rows.map((r) => r.toE)), inE: med(rows.map((r) => r.inE)), goldEndF: med(rows.map((r) => r.goldEndF)), gearF: med(rows.map((r) => r.gearF)), buys: med(rows.map((r) => r.buys)), deaths100: +mean(rows.map((r) => r.deaths100)).toFixed(2), lost100: mean(rows.map((r) => r.lost100)),
            leEndF: med(rows.map((r) => r.leEndF)), leEndE: med(rows.map((r) => r.leEndE)), gearShareE: med(rows.map((r) => r.gearShareE)), firstBuy: med(rows.map((r) => r.firstBuy)), aucWin: mean(rows.map((r) => r.aucWin)) };
    };
    const OL = old ? await old.lab.makeLab() : null;
    const out = [];
    for (const [v, s] of cells) out.push({ variant: v, strategy: s, now: run1(lab, v, s), old: OL ? run1(OL, v, s === 'gruppe1' ? 'gruppe' : s) : null });
    res.subset = out;
    md.push('## Kleine Teilmenge: verschieben sich die Kernaussagen?', '',
        'Medianwerte über 3 Klassen × Seeds; „alt“ = Prototyp c796d6cf (dort „gruppe“ mit 33 % Lohnabzug ohne XP-Teilung).', '',
        '| Variante | Strategie | bis E (alt → neu) | Dauer E | Gold Ende F | Ausrüstung F | Käufe | Tod je 100 | verlorene Eingaben je 100 |', '|---|---|---|---|---|---|---|---|---|',
        ...out.map((o) => `| ${o.variant} | ${o.strategy} | ${o.old ? r0(o.old.toE) + ' → ' : ''}${r0(o.now.toE)} | ${o.old ? r0(o.old.inE) + ' → ' : ''}${r0(o.now.inE)} | ${o.old ? r0(o.old.goldEndF) + ' → ' : ''}${r0(o.now.goldEndF)} | ${o.old ? r0(o.old.gearF) + ' → ' : ''}${r0(o.now.gearF)} | ${o.old ? r0(o.old.buys) + ' → ' : ''}${r0(o.now.buys)} | ${o.old ? r2(o.old.deaths100) + ' → ' : ''}${r2(o.now.deaths100)} | ${r2(o.now.lost100)} |`), '',
        '| Variante | Strategie | LE Ende F (alt → neu) | LE Ende E | Ausrüstungsanteil am E-Einkommen | erster Kauf bei Level | Auktions-Siegquote |', '|---|---|---|---|---|---|---|',
        ...out.map((o) => `| ${o.variant} | ${o.strategy} | ${o.old ? r2(o.old.leEndF) + ' → ' : ''}${r2(o.now.leEndF)} | ${o.old ? r2(o.old.leEndE) + ' → ' : ''}${r2(o.now.leEndE)} | ${o.old ? r2(o.old.gearShareE) + ' → ' : ''}${r2(o.now.gearShareE)} | ${o.old ? r0(o.old.firstBuy) + ' → ' : ''}${r0(o.now.firstBuy)} | ${o.old && o.old.aucWin != null ? r2(o.old.aucWin) + ' → ' : ''}${r2(o.now.aucWin)} |`), '');
}

writeFileSync(path.join(OUT, 'checks.json'), JSON.stringify({ meta: { engine: P.version, seeds: SEEDS, old: OLD ? 'c796d6cf' : null }, ...res }, null, 1));
writeFileSync(path.join(OUT, 'CHECKS.md'), md.join('\n'));
console.log(md.join('\n'));
