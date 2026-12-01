// The System block the player sees above a reply (src/display.js): every line comes from the engine's records.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { turnPanel } from '../../src/display.js';
import { showPanel } from '../../src/host.js';

const content = await loadContent();

function withOutcome(outcome) {
    const g = new Game(content).ranger();
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id: 'npc.bram', kind: 'npc', name: 'Bram', descriptors: [], status: 'alive', location: g.state.scene.location } } });
    g.state.last = { ...g.state.last, outcome };
    return g.state;
}
const board = (bramHp, pcHp = 80) => ({
    round: 2, order: [{ id: 'pc', init: 9 }, { id: 'npc.bram', init: 8 }],
    hp: [{ id: 'pc', hp: pcHp, max: 80, state: null }, { id: 'npc.bram', hp: bramHp, max: 105, state: bramHp === 0 ? 'defeated' : null }],
    pc: { mp: 60, max_mp: 60, sta: 76, max_sta: 100, arrows: 18 },
});
const shot = (strikes, extra = {}) => ({ round: 1, actor: 'pc', kind: 'attack', target: 'npc.bram', skill_name: 'Power Shot', cost: { resource: 'sta', amount: 12, before: 88, after: 76 }, ammo: { item: 'standard_arrow', used: 1 }, strikes, ...extra });

test('combat start: Initiative, Turn order, each action with its damage, HP before - damage = after, everyone\'s HP', () => {
    const state = withOutcome({
        kind: 'combat', started: { reason: 'x', order: 'Alaric > Bram', ambush: false }, next: "Alaric's Turn (Round 2)", board: board(71, 64),
        records: [
            shot([{ target: 'npc.bram', final: 34, absorbed: 0, hp_before: 105, hp_after: 71 }]),
            { round: 1, actor: 'npc.bram', kind: 'attack', target: 'pc', skill_name: 'Basic Attack', cost: { resource: 'sta', amount: 5, before: 100, after: 95 }, strikes: [{ target: 'pc', final: 16, absorbed: 0, hp_before: 80, hp_after: 64 }] },
        ],
    });
    const lines = turnPanel(state, content).split('\n');
    assert.deepEqual(lines, [
        '`COMBAT START`',
        '`Initiative: Alaric 9 · Bram 8 → Turn order: Alaric › Bram`',
        '`— Round 1 —`',
        '`Alaric: Power Shot → Bram · STA 88 - 12 = 76 · 1 arrow`',
        '`  34 damage → Bram HP 105 - 34 = 71`',
        '`Bram: Basic Attack → Alaric`',
        '`  16 damage → Alaric HP 80 - 16 = 64`',
        '`HP: Alaric 64/80 · Bram 71/105`',
        '`Alaric: MP 60/60 · STA 76/100 · Arrows 18`',
        "`Next: Alaric's Turn (Round 2)`",
    ]);
});

test('a fighter without a bow or quiver sees no arrow count (the Warrior\'s fight showed "Arrows 0")', () => {
    const g = new Game(content);
    g.turn('Warrior');
    g.turn('Power Strike + Guard');
    g.state.last = { ...g.state.last, outcome: { kind: 'combat', started: { reason: 'x', order: 'Alaric', ambush: false }, board: { ...board(71), pc: { mp: 60, max_mp: 60, sta: 88, max_sta: 100, arrows: 0 } }, records: [] } };
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id: 'npc.bram', kind: 'npc', name: 'Bram', descriptors: [], status: 'alive', location: g.state.scene.location } } });
    assert.ok(turnPanel(g.state, content).split('\n').includes('`Alaric: MP 60/60 · STA 88/100`'));
});

test('Ambush crits, cover, defensive reductions, Barrier, overkill and multi-hit read like a game log', () => {
    const state = withOutcome({
        kind: 'combat', started: null, next: null, board: board(0), ended: { defeated: ['npc.bram'], escaped: [], xp_awarded: 20, pc_dead: false, pc_escaped: false }, levelups: [],
        records: [
            shot([{ target: 'npc.bram', crit: { ambush: true, multiplier: 1.5 }, final: 51, absorbed: 10, hp_before: 105, hp_after: 64 }], { opening: true, round: 0 }),
            shot([{ target: 'npc.bram', cover: '-25%', reduced: ['Deflect -25%'], final: 17, absorbed: 0, hp_before: 64, hp_after: 47 }], { round: 1 }),
            { ...shot([
                { target: 'npc.bram', cover: 'ignored', final: 12, absorbed: 0, hp_before: 47, hp_after: 35 },
                { target: 'npc.bram', final: 40, absorbed: 0, hp_before: 35, hp_after: 0, defeated: true },
            ], { round: 2 }), skill_name: 'Twin Shot', ammo: { item: 'standard_arrow', used: 2 } },
        ],
    });
    state.entities.pc.sheet.xp = 20; // the award is already applied when the reply is processed
    const text = turnPanel(state, content);
    assert.match(text, /`Alaric: Power Shot \(AMBUSH opening\) → Bram · STA 88 - 12 = 76 · 1 arrow`\n` {2}51 damage AMBUSH CRIT ×1\.5 \(10 absorbed by Barrier\) → Bram HP 105 - 41 = 64`/);
    assert.match(text, /` {2}17 damage \(cover -25%, Deflect -25%\) → Bram HP 64 - 17 = 47`/);
    assert.match(text, /Twin Shot → Bram · STA 88 - 12 = 76 · 2 arrows/);
    assert.match(text, /Bram #1: 12 damage \(cover ignored\) → Bram HP 47 - 12 = 35/);
    assert.match(text, /Bram #2: 40 damage → Bram HP 35 - 40 → 0 DEFEATED/);
    assert.match(text, /`HP: Alaric 80\/80 · Bram 0\/105 \(defeated\)`/);
    assert.match(text, /`COMBAT END — Bram defeated · \+20 XP → XP 20\/100`/);
    assert.doesNotMatch(text, /MISS|HIT \(|d100|Next:/);
    // a record saved before Combat V3 (an encounter continued from an old chat) still reads correctly
    const old = withOutcome({ kind: 'combat', started: null, next: null, board: board(105), records: [shot([{ target: 'npc.bram', hit: { chance: 63, roll: 89, success: false } }])] });
    assert.match(turnPanel(old, content), /` {2}MISS \(hit 63% · d100 89\)`/);
});

test('checks show chance and roll; nothing resolved shows nothing', () => {
    const stealth = withOutcome({ kind: 'check', check: { label: 'Stealth (AGI 6) vs Detection of Bram (PER 5)', chance: 54.55, roll: 57, success: false } });
    assert.equal(turnPanel(stealth, content), '`CHECK — Stealth (AGI 6) vs Detection of Bram (PER 5): 54.55% · d100 57 → FAILURE`');
    const alone = withOutcome({ kind: 'check', check: { label: 'Stealth', automatic: true, success: true, note: 'nobody present to notice (automatic, no roll)' } });
    assert.equal(turnPanel(alone, content), '`CHECK — Stealth: automatic success (nobody present to notice)`');
    const told = withOutcome({ kind: 'narrative', check_die: 40 });
    assert.equal(turnPanel(told, content), '');
    assert.equal(turnPanel(told, content, { what: 'climb the wall', chance: 60, roll: 40, success: true }), '`CHECK — climb the wall: 60% · d100 40 → SUCCESS`');
});

test('coin, items, rest, quests and Quest XP a reply changed read like a game log (Testrun 3 request)', () => {
    const g = new Game(content).ranger();
    g.input('I look around.');
    g.reply({ new: [{ ref: 'Mara', name: 'Mara', kind: 'npc', desc: ['fletcher'] }], quests: [{ title: 'Rats in the Cellar', status: 'offered', giver: 'Mara', level: 10, type: 'minor' }] }, 'Mara the fletcher has work.');
    g.input('"Deal." *I buy three arrows from her for 6 copper.*');
    const before = g.state;
    const r = g.reply({
        quests: [{ title: 'Rats in the Cellar', status: 'active' }], coin: [{ who: 'pc', cp: -6, why: 'three arrows' }],
        items: [{ item: 'Standard Arrow', qty: 3, from: 'Mara', to: 'pc', why: 'bought' }],
    });
    assert.deepEqual(turnPanel(before, content, null, r).split('\n'), [
        '`ITEM +3 Standard Arrow → 23 carried · bought`',
        '`COIN -6 Copper → 4 Silver 4 Copper · three arrows`',
        '`QUEST ACCEPTED — Rats in the Cellar (Mara)`',
    ]);
    g.input('I clear out the cellar and rest.');
    const b2 = g.state;
    const r2 = g.reply({ quests: [{ title: 'Rats in the Cellar', status: 'completed' }], recover: [{ sta: 5, why: 'short rest' }] }, 'Mara pays.');
    const lines = turnPanel(b2, content, null, r2).split('\n');
    // Current reward calibration crosses four thresholds; the panel must show all level-ups and the final carryover.
    const xp = Math.round(10 * content.rules.xp.quest_base_per_level * 1.5) * content.rules.xp.reward_multiplier;
    assert.ok(xp >= 1000 && xp < 1500, 'four Level thresholds');
    assert.deepEqual(lines, ['`QUEST COMPLETED — Rats in the Cellar (Mara)`', `\`+${xp} XP → XP ${xp - 1000}/500 · Quest XP: Rats in the Cellar (XP basis Level 10, minor)\``, '`LEVEL UP → Level 2 (+5 free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`', '`LEVEL UP → Level 3 (+5 free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`', '`LEVEL UP → Level 4 (+5 free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`', '`LEVEL UP → Level 5 (+5 free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`']);
    assert.equal(turnPanel(b2, content, null, { ...r2, events: [] }), '', 'nothing changed, nothing shown');
});

test('an attack the reply reported is fixed and shown with it: Initiative, Turn order, the Turns before Alaric\'s, HP, Range', () => {
    const g = new Game(content).ranger();
    g.input('I look around.');
    g.reply({ new: [{ ref: 'wolf', kind: 'creature', species: 'wolf', band: 'MEDIUM' }] });
    g.input('I watch the wolf.');
    const before = g.state;
    const r = g.reply({ combat: { by: 'wolf' } });
    // the wolf by its target label for this fight (an unnamed creature: its look and a letter); faster than Alaric, its
    // first Turn is played with the reply (it closes in), his own waits for the player
    assert.deepEqual(turnPanel(before, content, null, r).split('\n'), [
        '`COMBAT START — Wolf A attacks Alaric`',
        '`Initiative: Wolf A 12 · Alaric 9 → Turn order: Wolf A › Alaric`',
        '`— Round 1 —`',
        // .282 K9 (S2): one step does not bring it into reach: it sprints two (until .282 "moves closer (MEDIUM → SHORT)")
        '`Wolf A: sprints closer (whole turn: MEDIUM → SHORT → ENGAGED) — closing distance`',
        '`COMBAT TARGETS — Wolf A [ENGAGED]`',
        '`HP: Wolf A 23/23 · Alaric 80/80`',
        '`Range: Wolf A ENGAGED`',
        '`Alaric: MP 60/60 · STA 100/100 · Arrows 20`',
        '`Next: Alaric\'s Turn (Round 1)`',
        // every legal attack lands (Combat V3): the choice is shown as the damage each deals to the wolf (DEF 0, variance ±10%)
        '`Alaric\'s attacks vs Wolf A: Basic Attack 16–19 · Aimed Shot 24–29 · Power Shot 30–37 damage`',
    ]);
    assert.deepEqual([r.state.encounter.round, r.state.encounter.current], [1, 'pc']);
});


test('Avereth System display uses one distinct HTML card while the saved panel and narration remain separate', () => {
    const msg = { mes: 'The narration remains ordinary prose.', extra: { avereth: { v: 3 } } };
    const raw = [
        '`COMBAT START`',
        '`HP: Bandit 90/90 · Alaric 80/80`',
        '`Alaric: not possible — Arcane Burst is out of range (nothing spent, nothing rolled)`',
    ].join('\n');
    showPanel(msg, raw, '<details class="avereth-hud">HUD</details>');
    // the card the live build of 07.10.2026 showed (c.6.4 code): one open block of lines above the narration; the
    // collapsible "COMBAT LOG" this test once expected never shipped (c.6.6: test and CSS follow the build)
    assert.match(msg.extra.display_text, /^<div class="avereth-system-panel avereth-system-combat"><div class="avereth-system-line avereth-system-heading">COMBAT START<\/div>/);
    assert.match(msg.extra.display_text, /avereth-system-heading[^>]*>COMBAT START</);
    assert.match(msg.extra.display_text, /avereth-system-state[^>]*>HP: Bandit 90\/90/);
    assert.match(msg.extra.display_text, /avereth-system-warning[^>]*>Alaric: not possible/);
    assert.match(msg.extra.display_text, /<\/div><\/div>\n\nThe narration remains ordinary prose\.\n\n<details class="avereth-hud">HUD<\/details>$/);
    assert.doesNotMatch(msg.extra.display_text, /`COMBAT START`/);

    const tactical = { mes: 'Narration.', extra: { avereth: { v: 3 } } };
    showPanel(tactical, [
        '`COMBAT START`',
        '`COMBAT TARGETS — Bandit Leader [SHORT]`',
        '`HP: Bandit Leader 90/90 · Alaric 80/80`',
        '`Range: Bandit Leader SHORT`',
        '`Alaric: MP 56/72 · STA 100/100`',
        '`Next: Alaric\'s Turn (Round 2)`',
        '`Alaric\'s attacks vs Bandit Leader: Flame Lance 30–37 damage`',
    ].join('\n'), '<details class="avereth-hud avereth-combat-hud" open>TACTICAL</details>');
    assert.doesNotMatch(tactical.extra.display_text, /COMBAT TARGETS|HP: Bandit Leader|Range: Bandit Leader|Alaric: MP|Next: Alaric/);
    assert.match(tactical.extra.display_text, /COMBAT START/);
    assert.match(tactical.extra.display_text, /Flame Lance 30–37 damage/);
    assert.match(tactical.extra.display_text, /TACTICAL/);
});
