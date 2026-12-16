// R7 aggregate: reads turns.<src>.json (turns.mjs) and writes results.json + prints a summary.
import fs from 'node:fs';
const DIR = new URL('.', import.meta.url).pathname;
const { stats, quant, sum } = await import(DIR + 'lib-stats.mjs');
const DATASETS = {
    IIB_298: ['iib.mara', 'iib.linn', 'iib.ivo'], // pilot excluded: identical prefix of ivo (12/12 turns)
    FIX_270_288: ['u20_270', 'u21_276', 'u22_277', 'u24_283', 'u26_286', 'u28_287', 'u29_287', 'u30_288'],
};
const load = (n) => JSON.parse(fs.readFileSync(DIR + 'turns.' + n + '.json', 'utf8'));
const isCombat = (t) => t.cat !== 'none';
const P = (c) => (/^plan|^interpret/.test(c.purpose) ? 'planner' : /^extract/.test(c.purpose) ? 'extractor' : c.purpose === 'narrator' ? 'narrator' : /^forge/.test(c.purpose) ? 'forge' : /^party/.test(c.purpose) ? 'party_decision' : c.purpose);
const inputClass = (t) => t.inputKind === 'hud' ? 'hud_' + (t.hud?.text || '?') : t.inputKind;

// ---------- X contribution classification (rule-based; see R7-measure.md §X for the rules and the judgment calls)
function classifyAdded(added, t) {
    // pair same-type adds with removes (X changed an engine default: e.g. time minutes, memory text) -> 'modified'
    const out = [];
    for (const e of added) {
        if (e.t === 'delta.rejected') continue;
        let cls;
        switch (e.t) {
            case 'combat.intent': case 'dungeon.booked': cls = 'a_derivable'; break;
            case 'quest.ready': cls = 'a_derivable'; break; // engine goal/count/dungeon_clear check decides readiness; X adds a note
            case 'resource.changed': cls = 'a_derivable'; break;
            case 'fact.asserted': case 'time.advanced': case 'scene.position': case 'scene.awareness': case 'scene.tactical': case 'entity.updated': cls = 'b_embellish'; break;
            case 'memory.recorded': case 'knowledge.gained': cls = 'c_social_memory'; break;
            case 'thread.set': cls = 'c_hook'; break;
            case 'entity.created': case 'scene.entered': case 'object.created': case 'object.moved': case 'object.marked': cls = 'c_new_entity_object'; break;
            case 'quest.detailed': case 'quest.progressed': cls = 'c_quest_info'; break;
            case 'combat.pending': case 'combat.pending_cleared': case 'encounter.started': cls = 'c_fight_trigger'; break;
            case 'pulse.outcome': cls = 'engine_default_modified'; break;
            default: cls = 'other:' + e.t;
        }
        out.push({ t: e.t, cls });
    }
    // an entity.updated/scene.entered that belongs to an entity the same reply created is part of that new entity
    const created = new Set(added.filter((e) => e.t === 'entity.created').map((e) => e.d?.entity?.id));
    for (const [i, e] of added.filter((x) => x.t !== 'delta.rejected').entries()) {
        if (['entity.updated', 'scene.entered', 'scene.tactical', 'scene.position', 'scene.awareness', 'knowledge.gained'].includes(e.t) && created.has(e.d?.id || e.d?.who)) out[i].cls = 'c_new_entity_object';
    }
    // memory/time/pulse that the nothing-run also booked with another payload are modifications of engine defaults
    return out;
}

function turnModel(t) {
    const by = {};
    for (const c of t.calls) {
        const p = P(c);
        const b = by[p] ??= { n: 0, ms: 0, prompt: 0, completion: 0, cached: 0, usd: 0, msKnown: 0 };
        b.n++; if (Number.isFinite(c.ms)) { b.ms += c.ms; b.msKnown++; }
        b.prompt += c.prompt || 0; b.completion += c.completion || 0; b.cached += c.cached || 0; b.usd += c.usd || 0;
    }
    return by;
}
const callsMs = (t, f = () => true) => sum(t.calls.filter(f).map((c) => c.ms));

function datasetReport(name, srcs) {
    const all = srcs.flatMap((s) => load(s).turns.map((t) => ({ ...t })));
    const combat = all.filter(isCombat), story = all.filter((t) => !isCombat(t));
    const fights = new Map();
    for (const t of combat) { const id = t.src + '/' + (t.enc?.id || 'u' + t.u); (fights.get(id) || fights.set(id, []).get(id)).push(t); }
    const R = { sources: srcs, builds: [...new Set(all.map((t) => t.build))], turns: all.length, combatTurns: combat.length, fights: fights.size };
    R.byCat = Object.fromEntries(['start', 'mid', 'end', 'start_end', 'start_by_reply'].map((c) => [c, combat.filter((t) => t.cat === c).length]));
    R.byInput = combat.reduce((n, t) => ({ ...n, [inputClass(t)]: (n[inputClass(t)] || 0) + 1 }), {});
    R.byHudKind = combat.filter((t) => t.hud).reduce((n, t) => ({ ...n, [t.hud.kind]: (n[t.hud.kind] || 0) + 1 }), {});
    R.party = { party: combat.filter((t) => t.party).length, solo: combat.filter((t) => !t.party).length };
    R.foes = combat.reduce((n, t) => { const k = [...new Set(t.enc?.foes || [])].sort().join('+') || '?'; return { ...n, [k]: (n[k] || 0) + 1 }; }, {});
    R.foeTypes = combat.reduce((n, t) => { const k = [...new Set(t.enc?.foeTypes || [])].sort().join('+') || '?'; return { ...n, [k]: (n[k] || 0) + 1 }; }, {});
    R.negotiation = combat.filter((t) => t.negotiation).length;
    R.turnsPerFight = stats([...fights.values()].map((v) => v.filter((t) => t.cat !== 'start_by_reply').length + (v.some((t) => t.cat === 'start_by_reply') ? 0 : 0)));
    R.fightsByLength = [...fights.values()].reduce((n, v) => { const k = v.filter((t) => t.cat !== 'start_by_reply').length; return { ...n, [k]: (n[k] || 0) + 1 }; }, {});

    // ---------- model calls
    const purposeStats = (turns) => {
        const o = {};
        for (const p of ['planner', 'narrator', 'extractor', 'forge', 'party_decision', 'board']) {
            const cs = turns.flatMap((t) => t.calls.filter((c) => P(c) === p));
            if (!cs.length) continue;
            o[p] = { calls: cs.length, ms: stats(cs.map((c) => c.ms)), prompt: stats(cs.map((c) => c.prompt)), completion: stats(cs.map((c) => c.completion)), cached: sum(cs.map((c) => c.cached)), usd: Math.round(sum(cs.map((c) => c.usd)) * 1e6) / 1e6, repairs: cs.filter((c) => /_(repair|recovery|emergency)$/.test(c.purpose)).length };
        }
        return o;
    };
    R.calls = { combat: purposeStats(combat), story: purposeStats(story) };
    R.callsByCat = Object.fromEntries(Object.keys(R.byCat).map((c) => [c, purposeStats(combat.filter((t) => t.cat === c))]));
    R.callsPerTurn = { combat: stats(combat.map((t) => t.calls.length)), story: stats(story.map((t) => t.calls.length)) };
    R.modelMsPerTurn = { combat: stats(combat.map((t) => callsMs(t))), story: stats(story.filter((t) => t.calls.length).map((t) => callsMs(t))) };
    const totMs = sum(all.map((t) => callsMs(t))), cMs = sum(combat.map((t) => callsMs(t)));
    const totUsd = sum(all.flatMap((t) => t.calls.map((c) => c.usd))), cUsd = sum(combat.flatMap((t) => t.calls.map((c) => c.usd)));
    const totTok = sum(all.flatMap((t) => t.calls.map((c) => (c.prompt || 0) + (c.completion || 0)))), cTok = sum(combat.flatMap((t) => t.calls.map((c) => (c.prompt || 0) + (c.completion || 0))));
    R.share = {
        turns: +(combat.length / all.length).toFixed(3),
        modelMs: { total: totMs, combat: cMs, share: +(cMs / totMs).toFixed(3) },
        usd: totUsd ? { total: +totUsd.toFixed(6), combat: +cUsd.toFixed(6), share: +(cUsd / totUsd).toFixed(3) } : null,
        tokens: { total: totTok, combat: cTok, share: totTok ? +(cTok / totTok).toFixed(3) : null, note: name.startsWith('FIX') ? 'fixtures: narrator tokens not recorded; extractor+planner only' : 'all roles' },
        calls: { total: sum(all.map((t) => t.calls.length)), combat: sum(combat.map((t) => t.calls.length)) },
    };
    if (name.startsWith('IIB')) {
        const st = combat.filter((t) => t.step);
        R.stepLatency = {
            note: 'II-B step wall time = UI decision + engine + model calls + ST/browser; player_ms = local stub player (decision) time',
            combat_step_ms: stats(st.map((t) => t.step.ms)), combat_model_ms: stats(st.map((t) => callsMs(t))),
            combat_nonmodel_nonplayer_ms: stats(st.map((t) => t.step.ms - (t.step.player_ms || 0) - callsMs(t))),
            story_step_ms: stats(story.filter((t) => t.step && t.calls.length).map((t) => t.step.ms)),
        };
    }

    // ---------- narrator length
    const nl = (ts) => ({ n: ts.filter((t) => t.narr).length, chars: stats(ts.filter((t) => t.narr).map((t) => t.narr.chars)), words: stats(ts.filter((t) => t.narr).map((t) => t.narr.words)) });
    R.narratorLength = { combat: nl(combat), story: nl(story.filter((t) => t.calls.some((c) => P(c) === 'narrator') || (name.startsWith('FIX') && t.narr && t.xStatus))), byCat: Object.fromEntries(Object.keys(R.byCat).map((c) => [c, nl(combat.filter((t) => t.cat === c))])) };

    // ---------- X yield
    const xy = (ts) => {
        const withX = ts.filter((t) => t.xcf && !t.xcf.error);
        const acc = {}, cls = {}, rej = {}, rejRule = {};
        let zero = 0, zeroNoRej = 0;
        for (const t of withX) {
            const c = classifyAdded(t.xcf.added || [], t);
            t._xcls = c;
            if (!c.length) zero++;
            if (!c.length && !t.rejected.length) zeroNoRej++;
            for (const x of c) { acc[x.t] = (acc[x.t] || 0) + 1; cls[x.cls] = (cls[x.cls] || 0) + 1; }
            for (const r of t.rejected) { rej[r.type] = (rej[r.type] || 0) + 1; rejRule[r.rule] = (rejRule[r.rule] || 0) + 1; }
        }
        const turnsWithC = withX.filter((t) => t._xcls.some((x) => x.cls.startsWith('c_'))).length;
        const turnsOnlyAB = withX.filter((t) => t._xcls.length && !t._xcls.some((x) => x.cls.startsWith('c_'))).length;
        return { turnsWithX: withX.length, reproduced: withX.filter((t) => t.xcf.reproduced).length, zeroAccepted: zero, zeroAcceptedAndNoRejected: zeroNoRej, turnsWithC, turnsOnlyAorB: turnsOnlyAB, acceptedByType: acc, acceptedByClass: cls, rejectedByType: rej, rejectedByRule: rejRule, rejectedTotal: sum(Object.values(rej)) };
    };
    R.xYield = { combat: xy(combat), story: xy(story), byCat: Object.fromEntries(Object.keys(R.byCat).map((c) => [c, xy(combat.filter((t) => t.cat === c))])) };
    R.xYieldMidHud = xy(combat.filter((t) => t.cat === 'mid' && t.inputKind === 'hud'));

    // ---------- counterfactual variants (ESTIMATE from recorded timings)
    const NX = (c) => ['narrator', 'extractor'].includes(P(c));
    const triggersB = (t, broad, endOnly = false) => {
        const why = [];
        if (['start', 'end', 'start_end', 'start_by_reply'].includes(t.cat) && !(endOnly && t.cat === 'start')) why.push(t.cat);
        if (t.inputKind === 'free' || t.inputKind === 'hash') why.push('free_text');
        if (t.hud?.text === 'custom') why.push('hud_custom_text');
        if (t.hud?.kind === 'flee') why.push('flee');
        if (t.negotiation) why.push('negotiation');
        if (!endOnly && (t.enc?.foeTypes || []).some((x) => ['boss', 'elite'].includes(x))) why.push('boss_elite');
        if (broad && t.party) why.push('party');
        if (broad && (t.enc?.foes || []).some((f) => f !== 'beast')) why.push('talkable_foe');
        return why;
    };
    const variant = (keep) => {
        let calls = 0, ms = 0, prompt = 0, completion = 0, usd = 0, nx = 0;
        const kept = [];
        for (const t of combat) for (const c of t.calls) {
            if (!keep(t, c)) continue;
            calls++; ms += c.ms || 0; prompt += c.prompt || 0; completion += c.completion || 0; usd += c.usd || 0; if (NX(c)) nx++;
        }
        return { calls, nxCalls: nx, ms, prompt, completion, usd: +usd.toFixed(6) };
    };
    const C = variant(() => true);
    // A1: no N/X on start/mid rounds; at the fight end one N (the end turn's recorded N stands for the summary), no X;
    // A2: as A1 plus the X of the end turn. Planner calls of free text in a fight are dropped (A has no free text in fights);
    // a start_by_reply is a story turn whose reply opened the fight: unchanged. forge/party_decision unchanged.
    const endish = (t) => ['end', 'start_end'].includes(t.cat);
    const A1 = variant((t, c) => t.cat === 'start_by_reply' || (P(c) === 'narrator' && endish(t)) || ['forge', 'party_decision'].includes(P(c)));
    const A2 = variant((t, c) => t.cat === 'start_by_reply' || (NX(c) && endish(t)) || ['forge', 'party_decision'].includes(P(c)));
    const B1 = variant((t, c) => !NX(c) || triggersB(t, false).length > 0);
    const B2 = variant((t, c) => !NX(c) || triggersB(t, true).length > 0);
    // B3: lean, but a plain fight start and an elite/boss alone are no trigger (the first round is shown by the stage; one N at the end)
    const B3 = variant((t, c) => !NX(c) || triggersB(t, false, true).length > 0);
    const rel = (v) => ({ ...v, saved: { calls: C.calls - v.calls, ms: C.ms - v.ms, msShare: +((C.ms - v.ms) / C.ms).toFixed(3), tokens: (C.prompt + C.completion) - (v.prompt + v.completion), usd: +(C.usd - v.usd).toFixed(6), sessionMsShare: +((C.ms - v.ms) / totMs).toFixed(3) } });
    R.variants = { note: 'ESTIMATE: recorded per-call times/tokens of the combat turns, calls removed per rule; no new calls modelled except where stated', C, A1: rel(A1), A2: rel(A2), B1: rel(B1), B2: rel(B2), B3: rel(B3) };
    // projection for longer fights (k player turns, solo, HUD only): calls and model time with the medians of this dataset
    const med = (p, cat) => quant(combat.filter((t) => !cat || cat.includes(t.cat)).flatMap((t) => t.calls.filter((c) => P(c) === p).map((c) => c.ms)), 0.5);
    const mN = med('narrator'), mX = med('extractor');
    R.projection = { note: 'PROJECTION, not measured: a fight of k HUD rounds; median N/X ms of this dataset', medianN: mN, medianX: mX,
        rows: [1, 2, 3, 5, 8].map((k) => ({ k, C: { calls: 2 * k, ms: k * (mN + mX) }, A1: { calls: 1, ms: mN }, A2: { calls: 2, ms: mN + mX }, B_lean_noTriggersMid: { calls: Math.min(2 * k, 4), ms: Math.min(k, 2) * (mN + mX) } })) };
    R.bTriggers = { lean: combat.reduce((n, t) => { const w = triggersB(t, false); const k = w.length ? w.join('+') : 'NONE(skip N/X)'; return { ...n, [k]: (n[k] || 0) + 1 }; }, {}), broad: combat.reduce((n, t) => { const w = triggersB(t, true); const k = w.length ? 'triggered' : 'NONE(skip N/X)'; return { ...n, [k]: (n[k] || 0) + 1 }; }, {}) };
    // what X contributions would be lost in B1 (turns without trigger)
    R.lostInB3 = combat.filter((t) => !triggersB(t, false, true).length).map((t) => ({ src: t.src, u: t.u, cat: t.cat, x: (t._xcls || []).map((x) => x.t + ':' + x.cls) })).filter((x) => x.x.length);
    R.bTriggers.endOnly = combat.reduce((n, t) => { const w = triggersB(t, false, true); const k = w.length ? w.join('+') : 'NONE(skip N/X)'; return { ...n, [k]: (n[k] || 0) + 1 }; }, {});
    R.lostInB1 = combat.filter((t) => !triggersB(t, false).length).map((t) => ({ src: t.src, u: t.u, cat: t.cat, x: (t._xcls || []).map((x) => x.t + ':' + x.cls), rejected: t.rejected.map((r) => r.type + ':' + r.rule) }));
    R.lostInA_midStart = combat.filter((t) => ['start', 'mid'].includes(t.cat)).map((t) => ({ src: t.src, u: t.u, cat: t.cat, input: inputClass(t), x: (t._xcls || []).map((x) => x.t + ':' + x.cls) })).filter((x) => x.x.length);
    // per fight: calls today
    R.perFight = { callsToday: stats([...fights.values()].map((v) => sum(v.map((t) => t.calls.length)))), modelMsToday: stats([...fights.values()].map((v) => sum(v.map((t) => callsMs(t))))) };
    R.perSource = Object.fromEntries(srcs.map((sname) => { const ts = all.filter((t) => t.src === sname), cs = ts.filter(isCombat); const tm = sum(ts.map((t) => callsMs(t))), cm = sum(cs.map((t) => callsMs(t))); return [sname, { build: ts[0]?.build, turns: ts.length, combat: cs.length, fights: new Set(cs.map((t) => t.enc?.id || t.u)).size, modelMs: tm, combatModelMs: cm, share: tm ? +(cm / tm).toFixed(3) : null, narratorMsMissing: cs.filter((t) => t.narr && !t.calls.some((c) => P(c) === 'narrator')).length }]; }));
    R.turnList = combat.map((t) => ({ src: t.src, u: t.u, cat: t.cat, input: inputClass(t), hud: t.hud?.kind || null, party: t.party, foes: t.enc?.foes || [], calls: t.calls.map((c) => P(c) + ':' + c.ms), narrWords: t.narr?.words ?? null, x: (t._xcls || []).map((x) => x.t + ':' + x.cls), rejected: t.rejected.map((r) => r.type + ':' + r.rule), reproduced: t.xcf?.reproduced ?? null, b1: triggersB(t, false), text: t.text.slice(0, 90) }));
    return R;
}

const results = { generated: new Date().toISOString(), engineForReplay: 'product .298 (8ba56b4e, git archive) for X counterfactual replays; reader/projection from A0 .302', datasets: {} };
for (const [k, v] of Object.entries(DATASETS)) results.datasets[k] = datasetReport(k, v);
fs.writeFileSync(DIR + 'results.json', JSON.stringify(results, null, 1));
for (const [k, R] of Object.entries(results.datasets)) {
    console.log('\n######', k, 'builds', R.builds.join(','), 'turns', R.turns, 'combat', R.combatTurns, 'fights', R.fights);
    console.log('byCat', JSON.stringify(R.byCat), 'byInput', JSON.stringify(R.byInput), 'hudKind', JSON.stringify(R.byHudKind), 'party', JSON.stringify(R.party), 'foes', JSON.stringify(R.foes), 'foeTypes', JSON.stringify(R.foeTypes), 'neg', R.negotiation);
    console.log('fightsByLength', JSON.stringify(R.fightsByLength), 'perFight', JSON.stringify(R.perFight));
    console.log('calls combat', JSON.stringify(R.calls.combat));
    console.log('calls story', JSON.stringify(R.calls.story));
    console.log('callsPerTurn', JSON.stringify(R.callsPerTurn), 'modelMsPerTurn', JSON.stringify(R.modelMsPerTurn));
    console.log('share', JSON.stringify(R.share));
    if (R.stepLatency) console.log('stepLatency', JSON.stringify(R.stepLatency));
    console.log('narr', JSON.stringify(R.narratorLength.combat), 'story', JSON.stringify(R.narratorLength.story));
    console.log('xYield combat', JSON.stringify(R.xYield.combat));
    console.log('xYield story', JSON.stringify({ ...R.xYield.story, acceptedByType: undefined, rejectedByType: undefined }));
    console.log('xYield midHud', JSON.stringify(R.xYieldMidHud));
    for (const c of Object.keys(R.byCat)) console.log('  xYield', c, JSON.stringify({ n: R.xYield.byCat[c].turnsWithX, zero: R.xYield.byCat[c].zeroAccepted, withC: R.xYield.byCat[c].turnsWithC, cls: R.xYield.byCat[c].acceptedByClass }));
    console.log('variants', JSON.stringify(R.variants));
    console.log('bTriggers', JSON.stringify(R.bTriggers));
    console.log('perSource', JSON.stringify(R.perSource));
    console.log('projection', JSON.stringify(R.projection));
    console.log('lostInB3', JSON.stringify(R.lostInB3));
    console.log('lostInA', JSON.stringify(R.lostInA_midStart));
}
