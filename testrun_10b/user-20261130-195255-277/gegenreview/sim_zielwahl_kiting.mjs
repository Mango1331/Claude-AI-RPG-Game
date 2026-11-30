// User22 Gegenreview · R5/R7: Zielwahl, Verfolgung und Mage-Kiting mit echten Produktpfaden (V2-Bibliothek der
// E-Kalibrierung: playerTurn → combatTurn → runCombat, Partylinie, Begleiter-KI). Varianten der Gegner-Zielwahl nur in
// einer isolierten Kopie (U22_TARGET, src/party_line.js), nie im Produkt.
// Aufruf: U22_TARGET=product|reach|reach_threat|sapient_reach node sim_zielwahl_kiting.mjs <engine-root> <n> [szenario,…]
import { lib } from '../../../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/simv2lib.mjs';
const [root, nArg = '40', only = ''] = process.argv.slice(2);
const L = await lib(root);
const N = Number(nArg);
const BI = (b) => ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].indexOf(b);

// --- Spielweisen Alarics (nur HUD-Wissen: Brett, Bänder, eigene Werte, Vorschau, Legalität)
function bestAttack(api, foe, cls) {
    const p = api.preview(foe.id).filter((x) => !/arcane_wave|cleave|fan_of_blades/.test(x.skill)).sort((a, b) => (b.min + b.max) - (a.min + a.max));
    for (const x of p) { const a = { kind: 'attack', skill: x.skill, target: foe.id }; if (api.legal(a)) return a; const m = { ...a, move: 'closer', move_target: foe.id }; if (api.legal(m)) return m; }
    return null;
}
const target = (v) => [...v.foes].sort((a, b) => a.hp - b.hp || BI(a.band) - BI(b.band))[0];
const STYLES = {
    // wie User22 M25/M43: Angriff, danach Rückschritt (Neben-Aktion) in einem geordneten Zug, solange der Rand nicht erreicht ist
    kite: (v, s, api) => { const f = target(v); const a = f && bestAttack(api, f); if (!a) return f ? { kind: 'move', dir: 'closer', target: f.id } : { kind: 'hold' };
        if (a.move) return a; const ph = { kind: 'attack', skill: a.skill, target: f.id, phase: [{ kind: 'attack', skill: a.skill, target: f.id }, { kind: 'move', dir: 'away', target: f.id }] };
        return api.legal(ph) ? ph : a; },
    // stehen bleiben: nur angreifen
    stand: (v, s, api) => { const f = target(v); const a = f && bestAttack(api, f); return a || (f ? { kind: 'move', dir: 'closer', target: f.id } : { kind: 'hold' }); },
};
// Eröffnung vor dem Kampf (die HUD-Vorschau gibt es erst im Kampf): Klassen-Einzelangriff; Nahkämpfer mit Annäherung, der Mage
// (Flame Lance, Reichweite LONG) ohne
const SINGLE = { mage: 'mage.flame_lance', warrior: 'warrior.heavy_slash', rogue: 'rogue.piercing_thrust' };
const strategy = (style) => ({ opening: () => ({ stealth: false }), firstAttack: (v, s, api) => { const f = [...v.foes].sort((a, b) => BI(a.band) - BI(b.band))[0];
    const melee = v.me.cls !== 'mage' && f.band !== 'ENGAGED';
    const a = { kind: 'attack', skill: SINGLE[v.me.cls], target: f.id, ...(melee ? { move: 'closer', move_target: f.id } : {}) };
    if (style !== 'kite' || a.move) return a;
    const ph = { kind: 'attack', skill: a.skill, target: f.id, phase: [{ kind: 'attack', skill: a.skill, target: f.id }, { kind: 'move', dir: 'away', target: f.id }] };
    return api.legal(ph) ? ph : a; }, act: STYLES[style] });

// --- Szenarien (Werte wie User22 T19–T22 soweit aus dem GPT-Review bekannt: Mage L2, Begleiter L2, Palisade Chief L7 elite guard)
const SC = {
    chief_duo_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    chief_duo_stand: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    chief_solo_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    chief_solo_stand: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    warrior_duo: { cls: 'warrior', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    rogue_duo: { cls: 'rogue', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    rogue_duo_kite: { cls: 'rogue', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    spear_pair_duo_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'kite' },
    wolf_duo_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, foes: [{ anchor: 'wolf', levels: [4], band: 'SHORT' }], style: 'kite' },
    // User22-Aufstellung: Begleiter vorn (SHORT vor Alaric), Gegner dahinter (MEDIUM)
    u22_chief_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    u22_chief_stand: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    u22_chief_solo_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    u22_chief_solo_stand: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    u22_warrior_kite: { cls: 'warrior', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    u22_warrior_stand: { cls: 'warrior', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    u22_rogue_kite: { cls: 'rogue', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    u22_rogue_stand: { cls: 'rogue', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
    u22_pair_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'kite' },
    u22_pair_stand: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'stand' },
    u22_wolf_kite: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'wolf', levels: [4], band: 'SHORT' }], style: 'kite' },
    u22_wolf_stand: { cls: 'mage', level: 2, comp: { cls: 'warrior', level: 2 }, compBand: 'SHORT', foes: [{ anchor: 'wolf', levels: [4], band: 'SHORT' }], style: 'stand' },
    // Solo-Mage gegen gleichstarken Nahkämpfer, beide in Reichweite gestartet (Nutzerfeedback User22: "Angriff plus Zurückweichen zu stark")
    u22_solo_l3_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [3], band: 'SHORT' }], style: 'kite' },
    u22_solo_l3_stand: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [3], band: 'SHORT' }], style: 'stand' },
    u22_solo_pair_kite: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'kite' },
    u22_solo_pair_stand: { cls: 'mage', level: 2, foes: [{ anchor: 'goblin', levels: [2, 3], band: 'SHORT', bands: ['SHORT', 'MEDIUM'] }], style: 'stand' },
    chief_duo_kite_L4: { cls: 'mage', level: 4, comp: { cls: 'warrior', level: 4 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'kite' },
    chief_duo_stand_L4: { cls: 'mage', level: 4, comp: { cls: 'warrior', level: 4 }, foes: [{ anchor: 'goblin', levels: [7], type: 'elite', role: 'guard', band: 'SHORT' }], style: 'stand' },
};
const names = only ? only.split(',') : Object.keys(SC);
const rows = [];
for (const name of names) {
    const sc = SC[name];
    const agg = { name, variant: process.env.U22_TARGET || 'product', n: 0, win: 0, pcDead: 0, compDead: 0, rounds: 0, pcHpLost: 0, foeAttacksOnPc: 0, foeAttacksOnComp: 0, foeMovesOnly: 0, foeTurns: 0, pcEdge: 0 };
    for (let i = 0; i < N; i++) {
        const seed = (L.hash(name) ^ (i * 2654435761)) >>> 0;
        let s = L.newPc({ cls: sc.cls, level: sc.level, kit: 'aoe', gear: 'starter', potions: 0 }, seed);
        let comp = null;
        if (sc.comp) { const r = L.addCompanion(s, { ...sc.comp, gear: 'template' }, 0, seed); s = r.state; comp = r.id;
            // Begleiter neben Alaric (ENGAGED zu ihm), wie Dole vor dem Chief
            s.scene.positions[comp] = { band: sc.compBand || 'ENGAGED', cover: 'none' }; }
        const section = { id: 'sec', role: sc.foes[0].role || 'minion', band: sc.foes[0].band, groups: sc.foes.map((f) => ({ anchor: f.anchor, levels: f.levels, type: f.type || 'normal', role: f.role || 'minion', band: f.band, bands: f.bands })) };
        const sp = L.spawn(s, section, `u22_${i}`, sc.foes[0].band); s = sp.state;
        const hp0 = s.entities.pc.sheet.hp;
        const r = L.fight(s, strategy(sc.style));
        const st = r.state, out = r.out;
        agg.n++;
        const foes = sp.ids;
        const won = foes.every((id) => st.entities[id]?.status === 'dead' || out.summary?.defeated?.includes(id));
        if (won && st.entities.pc.status !== 'dead') agg.win++;
        if (st.entities.pc.status === 'dead') agg.pcDead++;
        if (comp && st.entities[comp]?.status === 'dead') agg.compDead++;
        agg.rounds += Math.max(0, ...out.records.map((x) => x.round || 0));
        agg.pcHpLost += Math.max(0, hp0 - (st.entities.pc.status === 'dead' ? 0 : st.entities.pc.sheet.hp)) / hp0;
        for (const rec of out.records) {
            if (!foes.includes(rec.actor) || rec.reaction) continue;
            const steps = rec.steps || [rec];
            agg.foeTurns++;
            const hits = steps.flatMap((x) => x.strikes || []);
            if (hits.some((k) => k.target === 'pc')) agg.foeAttacksOnPc++;
            else if (hits.some((k) => k.target === comp)) agg.foeAttacksOnComp++;
            else if (steps.some((x) => x.kind === 'move' || x.move)) agg.foeMovesOnly++;
        }
        if (out.records.some((x) => x.actor === 'pc' && /edge of the encounter/i.test(x.illegal || ''))) agg.pcEdge++;
        if (process.env.U22_TRACE && i === Number(process.env.U22_TRACE_I || 0)) {
            const lbl = (id) => id === 'pc' ? 'PC' : id === comp ? 'BEGL' : (foes.indexOf(id) >= 0 ? 'G' + foes.indexOf(id) : id);
            const lineAt = [];
            for (const rec of out.records) for (const x of (rec.steps || [rec])) console.error(`R${x.round} ${lbl(x.actor)} ${x.kind}${x.dir ? ' ' + x.dir : ''}${x.move ? ' move:' + (x.move.change || x.move.dir || '') : ''}${x.change ? ' (' + x.change + ')' : ''} -> ${(x.strikes || []).map((k) => lbl(k.target) + (k.hit === false ? ' miss' : ' ' + Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0)))).join(',')}${x.why ? ' [' + x.why + ']' : ''}`);
            console.error('END line', JSON.stringify(st.encounter?.line?.x || null), 'pc hp', st.entities.pc.sheet.hp, 'won', won);
        }
    }
    const p = (x) => Math.round(100 * x / agg.n);
    rows.push({ szenario: name, variante: agg.variant, n: agg.n, sieg: p(agg.win), pc_tot: p(agg.pcDead), begl_tot: p(agg.compDead), runden: +(agg.rounds / agg.n).toFixed(1), pc_lp_verlust: Math.round(100 * agg.pcHpLost / agg.n),
        gegnerzuege: agg.foeTurns, auf_pc: agg.foeAttacksOnPc, auf_begleiter: agg.foeAttacksOnComp, nur_bewegung: agg.foeMovesOnly });
}
console.log(JSON.stringify(rows));
