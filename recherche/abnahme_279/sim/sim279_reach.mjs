// Avereth .279 · K3.4 – Zielwahl nach echter Reichweite: gezielte Simulation über die echten Produktpfade
// (V2-Bibliothek der E-Kalibrierung: playerTurn → combatTurn → runCombat, Partylinie, Begleiter-KI). Kein Variantenkode:
// dieselben Szenarien laufen gegen zwei Engine-Stände (.278 = Produkt vor K3, .279 = mit reach) und werden verglichen.
// Aufbau wie der User22-Gegenreview (gegenreview/sim_zielwahl_kiting.mjs), ergänzt um die K3.4-Fälle: Startbänder
// MEDIUM/LONG, Fernkämpfer, Personen als Gegner, mehrere erreichbare Gegner, Schutz/Fokus, Ressourcenmangel, Linienrand,
// Initiativreihenfolge (ausgewertet getrennt nach „Alaric handelt direkt vor dem Gegner“).
// Aufruf: node sim279_reach.mjs <engine-root> <simv2lib.mjs> <n> [szenario,…]
import { pathToFileURL } from 'node:url';
const [root, libPath, nArg = '60', only = ''] = process.argv.slice(2);
const { lib } = await import(pathToFileURL(libPath).href);
const L = await lib(root);
const N = Number(nArg);
const BI = (b) => ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].indexOf(b);

// ---- Alarics Spielweisen (nur HUD-Wissen), wie im Gegenreview
function bestAttack(api, foe) {
    const p = api.preview(foe.id).filter((x) => !/arcane_wave|cleave|fan_of_blades/.test(x.skill)).sort((a, b) => (b.min + b.max) - (a.min + a.max));
    for (const x of p) { const a = { kind: 'attack', skill: x.skill, target: foe.id }; if (api.legal(a)) return a; const m = { ...a, move: 'closer', move_target: foe.id }; if (api.legal(m)) return m; }
    return null;
}
const target = (v) => [...v.foes].sort((a, b) => a.hp - b.hp || BI(a.band) - BI(b.band))[0];
const STYLES = {
    kite: (v, s, api) => { const f = target(v); const a = f && bestAttack(api, f); if (!a) return f ? { kind: 'move', dir: 'closer', target: f.id } : { kind: 'hold' };
        if (a.move) return a; const ph = { kind: 'attack', skill: a.skill, target: f.id, phase: [{ kind: 'attack', skill: a.skill, target: f.id }, { kind: 'move', dir: 'away', target: f.id }] };
        return api.legal(ph) ? ph : a; },
    stand: (v, s, api) => { const f = target(v); const a = f && bestAttack(api, f); return a || (f ? { kind: 'move', dir: 'closer', target: f.id } : { kind: 'hold' }); },
};
const SINGLE = { mage: 'mage.flame_lance', warrior: 'warrior.heavy_slash', rogue: 'rogue.piercing_thrust' };
const strategy = (style, ids = []) => ({ opening: () => ({ stealth: false }), firstAttack: (v, s, api) => { const f = [...v.foes, ...v.allies.filter((a) => ids.includes(a.id))].sort((a, b) => BI(a.band) - BI(b.band))[0];
    const melee = v.me.cls !== 'mage' && f.band !== 'ENGAGED';
    const a = { kind: 'attack', skill: SINGLE[v.me.cls], target: f.id, ...(melee ? { move: 'closer', move_target: f.id } : {}) };
    if (style !== 'kite' || a.move) return a;
    const ph = { kind: 'attack', skill: a.skill, target: f.id, phase: [{ kind: 'attack', skill: a.skill, target: f.id }, { kind: 'move', dir: 'away', target: f.id }] };
    return api.legal(ph) ? ph : a; }, act: STYLES[style] });

// ---- Szenarien
const CHIEF = { anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' };
const duo = (o) => ({ cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [CHIEF], style: 'kite', ...o });
const SC = {
    // Original Chief (User22 T19–T22): Mage L2 + Krieger-Begleiter L2 vorn, Palisade Chief L7 elite
    u22_chief_kite: duo({}),
    u22_chief_stand: duo({ style: 'stand' }),
    // Mage + Nahkampfbegleiter gegen Gruppen
    u22_pair_kite: duo({ foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }] }),
    u22_pair_stand: duo({ foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'stand' }),
    u22_wolf_kite: duo({ foes: [{ anchor: 'wolf', levels: [4], band: 'SHORT' }] }),
    three_goblins_kite: duo({ foes: [{ anchor: 'goblin', levels: [2, 2, 3], band: 'SHORT', bands: ['SHORT', 'SHORT', 'MEDIUM'] }] }),
    // Mage allein
    u22_chief_solo_kite: { cls: 'mage', level: 2, foes: [CHIEF], style: 'kite' },
    u22_solo_l3_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [3], band: 'SHORT' }], style: 'kite' },
    u22_solo_l3_stand: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [3], band: 'SHORT' }], style: 'stand' },
    u22_solo_pair_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'kite' },
    // Startbänder MEDIUM / LONG
    chief_medium_kite: duo({ foes: [{ ...CHIEF, band: 'MEDIUM' }] }),
    chief_long_kite: duo({ foes: [{ ...CHIEF, band: 'LONG' }] }),
    // Fernkämpfer (Goblin-Schamane, MEDIUM magisch) mit Nahkämpfer
    shaman_pair_kite: duo({ foes: [{ anchor: 'goblin', levels: [3], band: 'SHORT' }, { anchor: 'goblin_shaman', levels: [3], band: 'MEDIUM' }] }),
    shaman_solo_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin_shaman', levels: [3], band: 'MEDIUM' }], style: 'kite' },
    // Personen als Gegner (Vorlagen bandit, hunter mit Bogen)
    bandit_duo_kite: duo({ foes: [], persons: [{ template: 'bandit', level: 4, band: 'SHORT' }] }),
    hunter_duo_kite: duo({ foes: [], persons: [{ template: 'hunter', level: 4, band: 'MEDIUM' }] }),
    bandits_duo_kite: duo({ foes: [], persons: [{ template: 'bandit', level: 3, band: 'SHORT' }, { template: 'bandit', level: 3, band: 'MEDIUM' }] }),
    // Schutz / Fokus des Begleiters
    chief_protect_kite: duo({ compPriority: { kind: 'protect', target: 'pc' } }),
    pair_focus_kite: duo({ foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], compPriority: 'target_last' }),
    // Ressourcenmangel (Mage mit 10 MP)
    chief_lowmp_kite: duo({ mp: 10 }),
    // andere Klassen mit Begleiter (Begleiterlast)
    u22_warrior_stand: duo({ cls: 'warrior', style: 'stand' }),
    u22_rogue_kite: duo({ cls: 'rogue' }),
    chief_duo_kite_L4: duo({ level: 4, comp: { cls: 'warrior', level: 4 } }),
};

/** A person as foe: person.new through applyWorld, its template and level, its sheet by materialise (as a companion, no party). */
function addFoePerson(s, p, i, seed) {
    const ref = `per.sim_foe_${i}`;
    const name = ['Varek', 'Moll', 'Grisk'][i];
    const w = L.applyWorld(s, L.c, { deltas: [{ type: 'person.new', ref, name, role: p.template, desc: [`an armed ${p.template}`], present: true }] }, { msg: 0, prose: `${name}, an armed ${p.template}, blocks the way.` });
    const s2 = w.state || (L.book(s, w.events), s);
    const id = Object.keys(s2.entities).find((k) => s2.entities[k].kind === 'npc' && s2.entities[k].name === name);
    if (!id) throw Error(`foe ${name} not created: ${JSON.stringify(w.rejected || []).slice(0, 200)}`);
    L.book(s2, [{ t: 'entity.updated', d: { id, set: { level: p.level, template: p.template } } }]);
    return { state: s2, id };
}

const names = only ? only.split(',') : Object.keys(SC);
const rows = [];
for (const name of names) {
    const sc = SC[name];
    const agg = { n: 0, win: 0, pcDead: 0, compDead: 0, rounds: 0, pcHpLost: 0, compHpLost: 0, foeTurns: 0, onPc: 0, onComp: 0, movesOnly: 0, pcEdge: 0, before: 0, movesOnlyBefore: 0, foeTurnsBefore: 0, errors: 0 };
    for (let i = 0; i < N; i++) {
        const seed = (L.hash(name) ^ (i * 2654435761)) >>> 0;
        try {
            let s = L.newPc({ cls: sc.cls, level: sc.level, kit: 'aoe', gear: 'starter', potions: 0 }, seed);
            if (sc.mp != null) s.entities.pc.sheet.mp = sc.mp;
            let comp = null;
            if (sc.comp) { const r = L.addCompanion(s, { ...sc.comp, gear: 'template' }, 0, seed); s = r.state; comp = r.id; s.scene.positions[comp] = { band: sc.compBand || 'ENGAGED', cover: 'none' }; }
            const foes = [];
            if (sc.foes.length) {
                const section = { id: 'sec', role: sc.foes[0].role || 'minion', band: sc.foes[0].band, groups: sc.foes.map((f) => ({ anchor: f.anchor, levels: f.levels, type: f.type || 'normal', role: f.role || 'minion', band: f.band, bands: f.bands })) };
                const sp = L.spawn(s, section, `k3_${i}`, sc.foes[0].band); s = sp.state; foes.push(...sp.ids);
            }
            for (const [k, p] of (sc.persons || []).entries()) {
                const r = addFoePerson(s, p, k, seed); s = r.state; foes.push(r.id);
                const dice = new L.Dice((seed ^ L.hash(r.id)) >>> 0);
                const { materialise } = await import(pathToFileURL(root + '/src/engine.js').href);
                materialise(s, L.c, dice, (e) => L.book(s, [e]), r.id);
                s.scene.positions[r.id] = { band: p.band, cover: 'none' };
            }
            if (comp && sc.compPriority) {
                const pr = sc.compPriority === 'target_last' ? { kind: 'target', target: foes.at(-1) } : sc.compPriority;
                s.party.members[comp].priority = pr;
            }
            const hp0 = s.entities.pc.sheet.hp, chp0 = comp ? s.entities[comp].sheet.hp : 0;
            const r = L.fight(s, strategy(sc.style, foes));
            const st = r.state, out = r.out;
            agg.n++;
            const won = foes.every((id) => st.entities[id]?.status === 'dead' || out.summary?.defeated?.includes(id));
            if (won && st.entities.pc.status !== 'dead') agg.win++;
            if (st.entities.pc.status === 'dead') agg.pcDead++;
            if (comp && st.entities[comp]?.status === 'dead') agg.compDead++;
            agg.rounds += Math.max(0, ...out.records.map((x) => x.round || 0));
            agg.pcHpLost += Math.max(0, hp0 - (st.entities.pc.status === 'dead' ? 0 : st.entities.pc.sheet.hp)) / hp0;
            if (comp) agg.compHpLost += Math.max(0, chp0 - (st.entities[comp].status === 'dead' ? 0 : st.entities[comp].sheet.hp)) / chp0;
            const order = out.order || [];
            const pcAt = order.indexOf('pc');
            const before = order.length > 1 && foes.includes(order[(pcAt + 1) % order.length]);
            if (before) agg.before++;
            for (const rec of out.records) {
                if (!foes.includes(rec.actor) || rec.reaction) continue;
                const steps = rec.steps || [rec];
                agg.foeTurns++; if (before) agg.foeTurnsBefore++;
                const hits = steps.flatMap((x) => x.strikes || []);
                if (hits.some((k) => k.target === 'pc')) agg.onPc++;
                else if (hits.some((k) => k.target === comp)) agg.onComp++;
                else if (steps.some((x) => x.kind === 'move' || x.move)) { agg.movesOnly++; if (before) agg.movesOnlyBefore++; }
            }
            if (out.records.some((x) => x.actor === 'pc' && /edge of the encounter/i.test(x.illegal || ''))) agg.pcEdge++;
            if (process.env.K3_TRACE === name && i === Number(process.env.K3_TRACE_I || 0)) {
                const lbl = (id) => id === 'pc' ? 'PC' : id === comp ? 'BEGL' : (foes.indexOf(id) >= 0 ? 'G' + foes.indexOf(id) : id);
                for (const rec of out.records) for (const x of (rec.steps || [rec])) console.error(`R${x.round} ${lbl(x.actor)} ${x.kind}${x.dir ? ' ' + x.dir : ''}${x.change ? ' (' + x.change + ')' : ''} -> ${(x.strikes || []).map((k) => lbl(k.target) + ' ' + Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0))).join(',')}${x.why ? ' [' + x.why + ']' : ''}`);
                console.error('END line', JSON.stringify(st.encounter?.line?.x || null), 'order', order.map(lbl).join('>'), 'won', won);
            }
        } catch (err) { agg.errors++; if (process.env.K3_DEBUG) console.error(name, i, err.stack.split('\n').slice(0, 3).join(' | ')); }
    }
    const p = (x) => (agg.n ? Math.round(100 * x / agg.n) : null);
    rows.push({ szenario: name, n: agg.n, fehler: agg.errors, sieg: p(agg.win), pc_tot: p(agg.pcDead), begl_tot: p(agg.compDead), runden: agg.n ? +(agg.rounds / agg.n).toFixed(1) : null,
        pc_lp_verlust: p(agg.pcHpLost), begl_lp_verlust: p(agg.compHpLost), gegnerzuege: agg.foeTurns, auf_pc: agg.onPc, auf_begleiter: agg.onComp, nur_bewegung: agg.movesOnly,
        pc_vor_gegner_laeufe: agg.before, nur_bewegung_pc_vor_gegner: agg.movesOnlyBefore, gegnerzuege_pc_vor_gegner: agg.foeTurnsBefore, pc_am_rand: agg.pcEdge });
}
console.log(JSON.stringify(rows));
