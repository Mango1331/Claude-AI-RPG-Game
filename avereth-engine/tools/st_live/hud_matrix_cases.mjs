// Mechanikrunde N10 B (ENT-426, Fachplan Naturtest-Mechanikverbesserungen §9.4 item 3, §12.6 package 6): the HUD matrix.
// One table of deterministic cases (class × band × aware/unaware × before/in a fight × approach/sprint/attack/step × the
// way: free text, HUD clicks, mixed), the start states they need (the natural test's own chats, folded as played, with
// the band and the awareness of the case added as events of the last record), and the expectation of each case from the
// rule (N5 B, ENT-421; the sprint of .282 K9; ranges of the class skills; the Ambush rules), never from what the build did.
// Used twice: tests/live_runner/hud_matrix.test.js plays every case through the engine (the HUD input record as the
// composer writes it, the planner answer for words); tools/st_live/hud_matrix_smoke.mjs plays them in SillyTavern with
// real clicks on the composer and the combat panel (tools/st_live/live/driver.mjs act) and the mock provider.
// "Getrennte Züge" (step, then the attack as a second turn) are cases of their own (act "split"), never counted as one.
import { loadNaturtest, userIndex } from '../replay/naturtest.mjs';

export const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
const bi = (b) => BANDS.indexOf(b);

// the start states: the same creature before and in its fight where the run has both
export const BASES = {
    warrior: { pre: ['K13-W', 49], fight: ['K13-W', 51], target: 'mon.clynx_trench', skill: 'warrior.basic_attack', reach: 'ENGAGED', resource: 'sta' },
    rogue: { pre: ['K14-R', 9], fight: ['K14-R', 11], target: 'mon.npccreatureferal_dog_verge', skill: 'rogue.basic_attack', reach: 'ENGAGED', resource: 'sta' },
    mage: { pre: ['M-59', 16], fight: ['M-59', 23], target: 'mon.cradderverge', fightTarget: 'mon.cbarley_boars_2', skill: 'mage.arcane_bolt', reach: 'MEDIUM', resource: 'mp' },
};
// N9-02 (Nutzertest P3-W-43001-N8 #79): the wolf at the rail gap, aware of him and minded to back off; the HUD's
// "Näher gehen → Heavy Slash" opens the fight, the wolf acts first (Initiative) and backs off, his step is his Turn's.
// Kept apart from the 58 cases of the matrix (its own coverage and counts); played in the browser with
// AVERETH_HUD_MATRIX_ONLY=n9 (tools/st_live/hud_matrix_smoke.mjs) and in tests/replay/nutzertest_n9_approach.test.js.
export const NUTZER_BASES = {
    warrior_n9: { pre: ['tests/replay/fixtures/nutzertest/P3-W-43001-N8.json.gz', 79], target: 'mon.monwolves_trail_pair_2', skill: 'warrior.heavy_slash', reach: 'ENGAGED', resource: 'sta', name: 'the grey wolf at the gap' },
};
const baseOf = (cls) => BASES[cls] || NUTZER_BASES[cls];
export const targetOf = (c) => (c.fight === 'in' ? baseOf(c.cls).fightTarget || baseOf(c.cls).target : baseOf(c.cls).target);

// the table: [class, before/in, band, aware?, act, way]
const T = [
    // Warrior (reach ENGAGED)
    ['warrior', 'pre', 'MEDIUM', false, 'approach', 'hud'], ['warrior', 'pre', 'MEDIUM', false, 'approach', 'free'], ['warrior', 'pre', 'MEDIUM', false, 'approach', 'mixed'],
    ['warrior', 'pre', 'MEDIUM', true, 'approach', 'hud'], ['warrior', 'pre', 'MEDIUM', true, 'approach', 'free'],
    ['warrior', 'pre', 'SHORT', false, 'approach', 'hud'], ['warrior', 'pre', 'SHORT', true, 'approach', 'mixed'],
    ['warrior', 'pre', 'LONG', false, 'approach', 'hud'], ['warrior', 'pre', 'ENGAGED', true, 'attack', 'hud'], ['warrior', 'pre', 'ENGAGED', false, 'attack', 'free'],
    ['warrior', 'pre', 'MEDIUM', true, 'attack', 'hud'], ['warrior', 'pre', 'MEDIUM', true, 'attack', 'free'],
    ['warrior', 'pre', 'MEDIUM', true, 'sprint', 'hud'], ['warrior', 'pre', 'MEDIUM', true, 'sprint', 'free'],
    ['warrior', 'pre', 'MEDIUM', true, 'step', 'hud'], ['warrior', 'pre', 'SHORT', false, 'split', 'hud'],
    ['warrior', 'in', 'LONG', true, 'approach', 'hud'], ['warrior', 'in', 'MEDIUM', true, 'approach', 'free'], ['warrior', 'in', 'SHORT', true, 'approach', 'mixed'],
    ['warrior', 'in', 'MEDIUM', true, 'sprint', 'hud'], ['warrior', 'in', 'LONG', true, 'sprint', 'free'],
    ['warrior', 'in', 'ENGAGED', true, 'attack', 'hud'], ['warrior', 'in', 'MEDIUM', true, 'attack', 'hud'], ['warrior', 'in', 'MEDIUM', true, 'attack', 'free'],
    // Rogue (reach ENGAGED)
    ['rogue', 'pre', 'MEDIUM', false, 'approach', 'hud'], ['rogue', 'pre', 'MEDIUM', false, 'approach', 'free'],
    ['rogue', 'pre', 'MEDIUM', true, 'approach', 'hud'], ['rogue', 'pre', 'MEDIUM', true, 'approach', 'mixed'],
    ['rogue', 'pre', 'SHORT', false, 'approach', 'mixed'], ['rogue', 'pre', 'SHORT', true, 'approach', 'hud'],
    ['rogue', 'pre', 'LONG', true, 'approach', 'free'], ['rogue', 'pre', 'ENGAGED', false, 'attack', 'hud'],
    ['rogue', 'pre', 'SHORT', true, 'attack', 'hud'], ['rogue', 'pre', 'SHORT', true, 'sprint', 'free'], ['rogue', 'pre', 'SHORT', false, 'step', 'hud'],
    ['rogue', 'in', 'MEDIUM', true, 'approach', 'hud'], ['rogue', 'in', 'SHORT', true, 'approach', 'free'], ['rogue', 'in', 'LONG', true, 'sprint', 'hud'],
    ['rogue', 'in', 'ENGAGED', true, 'attack', 'free'], ['rogue', 'in', 'SHORT', true, 'attack', 'hud'], ['rogue', 'in', 'MEDIUM', true, 'step', 'hud'],
    // Mage (reach MEDIUM)
    ['mage', 'pre', 'LONG', false, 'approach', 'hud'], ['mage', 'pre', 'LONG', false, 'approach', 'free'], ['mage', 'pre', 'LONG', true, 'approach', 'hud'], ['mage', 'pre', 'LONG', true, 'approach', 'mixed'],
    ['mage', 'pre', 'MEDIUM', false, 'attack', 'hud'], ['mage', 'pre', 'MEDIUM', true, 'attack', 'free'], ['mage', 'pre', 'SHORT', true, 'attack', 'mixed'],
    ['mage', 'pre', 'LONG', true, 'attack', 'hud'], ['mage', 'pre', 'LONG', true, 'attack', 'free'], ['mage', 'pre', 'LONG', false, 'sprint', 'free'],
    ['mage', 'pre', 'LONG', true, 'step', 'hud'], ['mage', 'pre', 'LONG', false, 'split', 'hud'],
    ['mage', 'in', 'LONG', true, 'approach', 'hud'], ['mage', 'in', 'LONG', true, 'approach', 'free'], ['mage', 'in', 'MEDIUM', true, 'attack', 'hud'],
    ['mage', 'in', 'LONG', true, 'attack', 'hud'], ['mage', 'in', 'LONG', true, 'sprint', 'mixed'],
];
export const CASES = T.map(([cls, fight, band, aware, act, way]) => ({ id: `${cls}-${fight}-${band}-${aware ? 'aware' : 'unaware'}-${act}-${way}`, cls, fight, band, aware, act, way }));
/** N9-02: the first Turn of a fight his own HUD selection opens, the one he steps toward acting before him (ids start n9-). */
export const NUTZER_CASES = [['warrior_n9', 'pre', 'SHORT', true, 'approach', 'hud'], ['warrior_n9', 'pre', 'SHORT', true, 'approach', 'free']]
    .map(([cls, fight, band, aware, act, way]) => ({ id: `n9-${cls}-${fight}-${band}-${aware ? 'aware' : 'unaware'}-${act}-${way}`, cls, fight, band, aware, act, way }));
// one group per situation: its ways must agree (a HUD refused before sending agrees with a free text refused in its
// turn); User29 P04: a sprint before a fight is compared too (the HUD offers it with a foe here, as words name it)
export const groupOf = (c) => `${c.cls}-${c.fight}-${c.band}-${c.aware ? 'aware' : 'unaware'}-${c.act}`;
/** The turns of a case: one, or for "split" the step and then the attack alone as the next turn (from one band nearer). */
export const turnsOf = (c) => (c.act === 'split' ? [{ ...c, act: 'step' }, { ...c, act: 'attack', band: BANDS[bi(c.band) - 1] }] : [c]);

/** The start chat of a case: the run's chat to the turn, the case's band and awareness added to its last record. */
export function seedChat(c) {
    const b = baseOf(c.cls);
    const [run, turn] = c.fight === 'in' ? b.fight : b.pre;
    const r = loadNaturtest(run);
    const chat = structuredClone(r.messages.slice(0, userIndex(r, turn)));
    const last = chat.findLast((m) => !m.is_user && m.extra?.avereth?.events);
    const target = targetOf(c);
    if (c.fight === 'pre') {
        last.extra.avereth.events.push({ t: 'scene.position', d: { id: target, band: c.band, cover: 'none' } });
        last.extra.avereth.events.push({ t: 'scene.awareness', d: { id: target, level: c.aware ? 'aware' : 'unaware' } });
    }
    return { chat, last, target };
}
/** In a fight the band is the encounter's: the case's band as a full encounter replacement (folded state of the seed). */
export function withFightBand(chat, state, c) {
    if (c.fight !== 'in') return chat;
    const enc = structuredClone(state.encounter);
    enc.combatants[targetOf(c)].current.band = c.band;
    chat.findLast((m) => !m.is_user && m.extra?.avereth?.events).extra.avereth.events.push({ t: 'encounter.updated', d: { encounter: enc } });
    return chat;
}

// his words for the free and the mixed way, and the planner's answer for them (the mock provider's, scripted)
export function wordsOf(c) {
    const name = baseOf(c.cls).name || { warrior: 'the lynx', rogue: 'the dog', mage: c.fight === 'in' ? 'the bigger boar' : 'the adder' }[c.cls];
    return {
        approach: `I close in on ${name} and strike.`, attack: `I strike at ${name}.`, sprint: `I sprint at ${name}.`, step: `I walk toward ${name}.`, split: `I walk toward ${name}.`,
    }[c.act];
}
export function planOf(c) {
    const t = targetOf(c), skill = baseOf(c.cls).skill, quote = wordsOf(c);
    const move = { type: 'move', dir: 'closer', target: t, quote };
    const hit = { type: 'use_skill', skill, target: t, quote };
    // .282 K9 (plan-c0.4): sprint true in a fight; User29 P04 (story prompt of Ruleset 2): before one too, with a foe here
    const cmds = { approach: [move, hit], attack: [hit], sprint: [{ ...move, sprint: true }], step: [move], split: [move] }[c.act];
    return { commands: cmds.map((x, i) => ({ seq: i + 1, ...x })) };
}

/**
 * The HUD steps of a case as the runner names the page's controls (tools/st_live/live/hud.mjs): before a fight the
 * draft's own "Kampf beginnen" buttons and target buttons, in a fight the combat panel's skill and target buttons; the
 * step as the "Nebenaktion" "Näher gehen" (the composer puts it first), the sprint as its button.
 */
export function hudSteps(c) {
    const t = targetOf(c), skill = baseOf(c.cls).skill;
    const pick = c.fight === 'in' ? [`select-skill:${skill}`, `select-target:${t}`] : [`action:skill:${skill}`, `aim:${t}`];
    const aim = c.fight === 'in' ? `select-target:${t}` : `aim:${t}`;
    switch (c.act) {
    // N9-02: the composer puts "Näher gehen" with an attack first itself (HUD-01, src/action_composer.js minor.onchange);
    // a further "⇄ Tauschen" turned it back to attack → step and the composer refused the turn
    case 'approach': return [...pick, 'minor=move:closer', 'action-send'];
    case 'attack': return [...pick, 'action-send'];
    case 'sprint': return ['action:sprint:closer', aim, 'action-send'];
    case 'step': case 'split': return ['action:move:closer', aim, 'action-send'];
    default: throw new Error(c.act);
    }
}
/** The selection the composer drafts for these steps (the engine test's HUD input; the browser makes its own). */
export function selectionOf(c, uid = (k) => `m-${k}`) {
    const t = targetOf(c), skill = baseOf(c.cls).skill;
    const attack = { id: uid('a'), kind: 'attack', skill, target: t, approach: false };
    switch (c.act) {
    case 'approach': return { id: attack.id, kind: 'phase', steps: [{ kind: 'move', id: uid('s'), dir: 'closer', target: t }, attack] };
    case 'attack': return attack;
    case 'sprint': return { id: uid('r'), kind: 'sprint', dir: 'closer', target: t };
    default: return { id: uid('s'), kind: 'move', dir: 'closer', target: t };
    }
}

/** What a turn did, read the same way in the engine test and in the browser (the record and the folded chat). */
export function observe(before, after, record, { sent = true, reason = null } = {}) {
    const outcome = (record?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome || null;
    const band = (s, id) => s.encounter?.combatants?.[id]?.current?.band || s.scene?.positions?.[id]?.band || null;
    const mine = (outcome?.records || []).filter((r) => r.actor === 'pc');
    return {
        sent, reason,
        pc: mine.map((r) => r.kind),
        // his step: a move of his own, the concealed approach inside his opening strike (record.move), or a scene step
        // An earlier enemy turn may already have closed the declared gap.
        met: mine[0]?.kind === 'attack' && mine[0].band === 'ENGAGED' && !mine[0].move &&
            outcome.records.slice(0, outcome.records.indexOf(mine[0])).some(r => r.actor === mine[0].target && r.move?.from === 1 && r.move.to === 0),
        stepped: mine.some((r) => r.kind === 'move' || r.move) || !!outcome?.approach?.to,
        opened: (record?.events || []).some((e) => e.t === 'encounter.started'),
        ambush: !!(record?.events || []).some((e) => e.t === 'encounter.started' && e.d?.encounter?.ambush),
        others: (outcome?.records || []).filter((r) => r.actor !== 'pc').length,
        approach: outcome?.approach ? { from: outcome.approach.from, to: outcome.approach.to || null, opened: !!outcome.approach.opened, notMade: !!outcome.approach.attack_not_made } : null,
        notMade: !!outcome?.approach?.attack_not_made || mine.some((r) => r.attack_not_made),
        notStarted: !!outcome?.not_started, illegal: outcome?.illegal || null, kind: outcome?.kind || null,
        fightBefore: !!before.encounter, fightAfter: !!after.encounter,
        bands: (id) => [band(before, id), band(after, id)],
        spent: (res) => (before.entities?.pc?.sheet?.[res] ?? 0) - (after.entities?.pc?.sheet?.[res] ?? 0),
        dice: (after.rng?.n ?? 0) - (before.rng?.n ?? 0),
    };
}
/** A short, comparable account of what a turn did (the ways of one situation must give the same one). */
export const signature = (o) => (o.sent ? `${o.opened ? 'opened' : o.fightBefore ? 'fight' : 'calm'}${o.ambush ? '+ambush' : ''}:${o.pc.join('/') || (o.stepped ? 'scene-step' : 'nothing')}${o.notMade ? ':not-made' : ''}` : 'refused');

/** The rule's expectation for a case (N5 B, the Ambush rules, the sprint of .282 K9): null when it holds, else what failed. */
export function judge(c, o, t = targetOf(c)) {
    const reach = bi(baseOf(c.cls).reach), b = bi(c.band), [from, to] = o.bands(t);
    const res = baseOf(c.cls).resource;
    const fail = [];
    const want = (ok, what) => { if (!ok) fail.push(what); };
    const attacked = o.pc.includes('attack');
    const nothing = () => { want(!o.pc.length, 'no record of his'); want(from === to, 'nobody moved'); want(o.spent(res) === 0, 'nothing spent'); want(!o.opened && o.fightAfter === o.fightBefore, 'no fight started or ended'); };
    if (!o.sent) {
        // the HUD refuses before sending only what the rule refuses: an attack out of reach without a step
        want(c.way !== 'free' && c.act === 'attack' && b > reach, `nothing was sent although the rule allows the action (${o.reason || 'no reason'})`);
        return fail.length ? fail : null;
    }
    if (c.fight === 'pre') {
        switch (c.act) {
        case 'step': case 'split':
            // a step closer before a fight is the scene's step
            want(!o.opened && !o.fightAfter, 'no fight'); want(to === BANDS[b - 1], `one band nearer (${c.band} → ${BANDS[b - 1]}), was ${to}`);
            want(!attacked && o.spent(res) === 0, 'no attack, nothing spent'); break;
        case 'sprint':
            // User29 P04 (Fachplan §6 P04): before a fight a sprint is two of the scene's steps as his whole action (one
            // where one reaches); nothing starts, no attack, nothing spent
            want(!o.opened && !o.fightAfter, 'no fight'); want(to === BANDS[Math.max(0, b - 2)], `two bands nearer (${c.band} → ${BANDS[Math.max(0, b - 2)]}), was ${to}`);
            want(!attacked && o.spent(res) === 0, 'no attack, nothing spent'); break;
        case 'approach':
            if (!c.aware && b - 1 > reach) {
                want(!o.opened && o.notStarted, 'a scene step: nothing starts'); want(to === BANDS[b - 1], `one band nearer, was ${to}`);
                want(o.notMade && !attacked, 'the attack is not made'); want(o.spent(res) === 0 && o.dice === 0, 'nothing spent, no die');
            } else if (!c.aware) {
                want(o.opened && o.ambush && attacked, 'in reach after his step: his concealed approach strikes, the fight opens with it (Ambush)');
                if (b > reach) want(o.stepped, 'his step brings him into reach');
            } else {
                want(o.opened && !o.ambush, 'an aware, hostile one: the fight opens, no ambush, no free approach'); want(o.stepped || (b === 1 && o.met), 'his step or earlier contact with his target');
                want(o.others > 0, 'it acts in the order'); want(attacked !== o.notMade, 'his attack made, or said not made');
                if (!attacked) want(o.spent(res) === 0, 'the attack not made costs nothing');
            }
            break;
        case 'attack':
            if (b <= reach) want(o.opened && attacked && o.ambush === !c.aware, 'in reach: the fight opens with his attack (an ambush on an unaware one)');
            else { nothing(); want(/no movement was declared/.test(o.illegal || ''), `refused whole: ${o.illegal}`); }
            break;
        }
    } else {
        want(o.fightBefore, 'a fight before');
        switch (c.act) {
        case 'step':
            want(o.pc[0] === 'move' && !attacked, 'his step is his turn'); want(from === c.band, 'the band of the case'); break;
        case 'approach':
            want(o.pc[0] === 'move', 'his step first');
            if (b - 1 > reach) { want(!attacked && o.notMade, 'still out of reach: the attack is not made'); want(o.spent(res) === 0, 'the attack not made costs nothing'); }
            else want(attacked, 'in reach after his step: his attack');
            break;
        case 'attack':
            if (b <= reach) want(attacked, 'in reach: his attack');
            else { want(!o.pc.length, 'out of reach and no step: nothing of his'); want(o.spent(res) === 0, 'nothing spent'); want(/no movement was declared/.test(o.illegal || ''), `refused whole: ${o.illegal}`); }
            break;
        case 'sprint':
            want(o.pc.length === 1 && o.pc[0] === 'sprint', 'a sprint is the whole turn, no attack'); break;
        }
    }
    return fail.length ? fail : null;
}
