// What a folded state holds that the hero does not know (tokens to search for in rendered output), and perturbations of
// hidden state (the rendered output of my dimension must not change with them).
const norm = (t) => String(t ?? '').toLowerCase();
const INNER = new Set(['agenda', 'plans', 'plan', 'attitude', 'mood', 'intent', 'intention', 'secret', 'manner', 'voice', 'interest', 'motive', 'goal', 'fear', 'wants', 'loyalty', 'price_limit', 'limit']);

export function secretsOf(s) {
    const out = [];
    const add = (cat, token, note = '') => { const t = String(token || '').trim(); if (t.length >= 4) out.push({ cat, token: t, note }); };
    const visibleFeat = new Set(Object.values(s.features || {}).filter((f) => !f.hidden).map((f) => norm(f.name)));
    for (const f of Object.values(s.features || {})) if (f.hidden) {
        out.push({ cat: 'hidden_feature_id', re: new RegExp(`${f.id.replace('.', '\\.')}(?![0-9])`), token: f.id, note: f.name });
        add(visibleFeat.has(norm(f.name)) ? 'hidden_feature_name_shared_with_visible' : 'hidden_feature_name', f.name, `${f.id} at ${f.at}`);
    }
    for (const l of Object.values(s.links || {})) if (l.hidden) { add('hidden_link_id', l.id); add('hidden_link_name', l.name, l.id); }
    const seenSpecies = new Set(Object.values(s.entities || {}).filter((e) => e.kind === 'creature').map((e) => norm(e.species)));
    const seenNames = new Set(Object.values(s.entities || {}).map((e) => norm(e.name)).filter(Boolean));
    for (const x of Object.values(s.dungeons || {})) {
        for (const [n, fl] of Object.entries(x.floors || {})) {
            const run = x.run?.floors?.[n]?.slots || [];
            for (const sl of fl.slots || []) {
                const r = run.find((y) => y.id === sl.id);
                if (r?.met_turn != null) continue;
                const nm = (sl.name || r?.name || '').replace(/^the /i, '');
                if (nm && !seenNames.has(norm(nm))) add('unmet_slot_name', nm, `${x.id} floor ${n} slot ${sl.id}`);
                for (const sp of [].concat(sl.species || [], r?.species || [])) if (!seenSpecies.has(norm(sp))) add('unmet_slot_species', sp, `${x.id} floor ${n} slot ${sl.id}`);
            }
            if (fl.manifest) add('floor_manifest', String(fl.manifest).slice(0, 40), `${x.id} floor ${n}`);
        }
        for (const p of x.parties || []) {
            const leaderId = `npc.${p.id.replace(/^party\./, 'party_')}`;
            const met = (s.memories || []).some((m) => (m.who || []).includes(leaderId) || (m.witnesses || []).includes(leaderId) || (m.about || []).includes(leaderId)) || (s.scene?.present || []).includes(leaderId) || !!s.scene?.since?.[leaderId];
            add(met ? 'company_name_met' : 'company_name_unmet', p.name.replace(/^the /i, ''), x.id);
            add(met ? 'company_leader_met' : 'company_leader_unmet', p.leader, x.id);
        }
    }
    for (const f of Object.values(s.facts || {})) {
        if (f.until) continue;
        if (f.visibility === 'secret') add(f.s === 'pc' ? 'secret_fact_pc' : 'secret_fact_npc', String(f.o).slice(0, 60), `${f.s} ${f.p}`);
        else if (INNER.has(f.p) && s.entities?.[f.s]?.kind === 'npc' && String(f.o).length >= 8) add(`inner_fact_${f.p}`, String(f.o).slice(0, 60), f.s);
    }
    for (const r of Object.values(s.relations || {})) for (const h of r.history || []) if (h.why && String(h.why).length >= 12) add('attitude_reason', String(h.why).slice(0, 50), r.id);
    for (const c of Object.values(s.claims || {})) if (String(c.o).length >= 12) add('claim', String(c.o).slice(0, 50), c.id);
    for (const m of s.memories || []) if (!(m.who || []).includes('pc') && !(m.witnesses || []).includes('pc') && String(m.text).length >= 16) add('memory_without_pc', String(m.text).replace(/\{pc\}/g, '').slice(0, 40), m.id);
    return out;
}

export function searchIn(text, secrets) {
    const low = text.toLowerCase();
    return secrets.filter((x) => (x.re ? x.re.test(text) : low.includes(x.token.toLowerCase())));
}

const members = (s) => new Set(Object.values(s.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => m.who));
export const GROUPS = {
    relations(s) {
        s.relations ||= {};
        for (const r of Object.values(s.relations)) r.value = r.value >= 20 ? -60 : 60;
        for (const id of s.scene?.present || []) if (id !== 'pc' && s.entities[id]?.kind === 'npc' && !s.relations[`rel.${id}.attitude.pc`])
            s.relations[`rel.${id}.attitude.pc`] = { id: `rel.${id}.attitude.pc`, a: id, type: 'attitude', b: 'pc', value: 60, since: { turn: 1, minute: 1 }, history: [{ turn: 1, minute: 1, delta: 60, why: 'ZZWHY secretly admires him' }] };
    },
    npc_numbers(s) {
        const mine = members(s);
        for (const e of Object.values(s.entities || {})) {
            if (e.id === 'pc' || mine.has(e.id) || s.encounter?.combatants?.[e.id]) continue;
            if (Number.isInteger(e.level)) e.level += 3;
            if (e.profile) { for (const k of ['level', 'max_hp', 'hp', 'atk', 'def', 'mdef', 'init']) if (Number.isFinite(e.profile[k])) e.profile[k] += 7; }
            if (e.sheet) {
                e.sheet.level = (e.sheet.level || 1) + 2; e.sheet.xp = (e.sheet.xp || 0) + 77; e.sheet.coin_cp = (e.sheet.coin_cp || 0) + 111;
                for (const k of Object.keys(e.sheet.stats || {})) e.sheet.stats[k] += 3;
                for (const k of ['hp', 'mp', 'sta']) if (Number.isFinite(e.sheet[k]) && e.sheet[k] > 2) e.sheet[k] -= 1;
            }
        }
    },
    temperament(s) { for (const e of Object.values(s.entities || {})) { if (e.sheet?.generated) e.sheet.generated.temperament = 'ZZreckless'; if (e.id !== 'pc') { delete e.wary; e.card = { zz: 1 }; } } },
    secret_facts(s) { for (const f of Object.values(s.facts || {})) if (f.visibility === 'secret' || (INNER.has(f.p) && s.entities?.[f.s]?.kind === 'npc')) f.o = `ZZFACT ${f.o}`; },
    npc_minds(s) {
        for (const who of Object.keys(s.knowledge || {})) if (who !== 'pc') s.knowledge[who] = {};
        for (const c of Object.values(s.claims || {})) { c.o = `ZZCLAIM ${c.o}`; c.truth = 'false'; }
        for (const m of s.memories || []) if (!(m.who || []).includes('pc') && !(m.witnesses || []).includes('pc')) m.text = `ZZMEM ${m.text}`;
    },
    hidden_features(s) {
        s.features ||= {};
        for (const f of Object.values(s.features)) if (f.hidden) { f.name = `ZZTRAP ${f.name}`; f.difficulty = 'very_hard'; f.stat = 'WIL'; f.harm = 'sta'; }
        const at = s.scene?.at; if (!at) return;
        const near = new Set([at, ...Object.values(s.links || {}).filter((l) => l.a === at || l.b === at).map((l) => (l.a === at ? l.b : l.a))]);
        let n = 0;
        for (const p of near) { const id = `feat.zz${++n}`; s.features[id] = { id, at: p, name: `ZZNEW pit ${n}`, kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 1, minute: 1 }, history: [], by: 'reply' }; }
        for (const l of Object.values(s.links || {})) if (l.hidden) l.name = `ZZWAY ${l.name || ''}`;
    },
    dungeon_hidden(s) {
        for (const x of Object.values(s.dungeons || {})) {
            for (const [n, fl] of Object.entries(x.floors || {})) {
                const run = x.run?.floors?.[n];
                for (const sl of fl.slots || []) {
                    const r = run?.slots?.find((y) => y.id === sl.id);
                    if (r?.met_turn != null) continue;
                    if (sl.name) sl.name = `the ZZBOSS ${sl.name}`;
                    sl.species = Array.isArray(sl.species) ? sl.species.map((t) => `zzbeast ${t}`) : `zzbeast ${sl.species}`;
                    if (r) { if (r.name) r.name = `the ZZBOSS ${r.name}`; r.species = `zzbeast ${r.species}`; if (Number.isInteger(r.count)) r.count += 2; if (Array.isArray(r.levels)) r.levels = r.levels.map((v) => v + 5).concat(r.levels.map((v) => v + 5)).slice(0, r.count); }
                }
                if (fl.manifest) fl.manifest = `ZZMANIFEST ${fl.manifest}`;
                if (run && Number.isInteger(run.parts)) run.parts += 3;
            }
            for (const p of x.parties || []) { p.name = `the ZZCOMPANY ${p.name}`; p.leader = `ZZLEADER ${p.leader}`; p.size += 2; }
            x.ahead = null;
        }
    },
    pulse(s) { if (s.pulse) { s.pulse.misses = (s.pulse.misses || 0) + 7; s.pulse.recent = []; s.pulse.counts = { outdoor: 9, settlement: 9, dungeon: 9 }; } },
    hidden_progress(s) {
        if (s.growth) { s.growth.marks = {}; s.growth.pairs = {}; }
        if (s.career?.stats) for (const k of Object.keys(s.career.stats)) s.career.stats[k] += 5;
    },
    offer_values(s) { for (const o of Object.values(s.offers || {})) for (const l of o.lines || []) if (l.profile && Number.isFinite(l.profile.value_cp)) l.profile.value_cp += 999; },
};
export function perturb(s, names = Object.keys(GROUPS)) { const c = structuredClone(s); for (const n of names) GROUPS[n](c); return c; }
