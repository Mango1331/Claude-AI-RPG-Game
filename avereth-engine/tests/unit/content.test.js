// Content pack integrity: schemas, cross references, verbatim sources, and rule constants tied to their Core text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadContent, readJson, ROOT } from '../helpers.js';
import { validateSchema } from '../../src/validate.js';
import { REPORT_KEYS } from '../../src/delta.js';

const FILES = ['classes', 'monsters', 'npc_templates', 'gear', 'lore', 'rules_text', 'narrator', 'campaign_start', 'rules'];

test('every content file validates against its JSON Schema', async () => {
    for (const f of FILES) {
        const data = await readJson(`content/${f}.json`);
        const schema = await readJson(`schemas/${f}.schema.json`);
        assert.deepEqual(validateSchema(data, schema), [], `${f}.json`);
    }
});

test('schema validator rejects malformed content', async () => {
    const schema = await readJson('schemas/classes.schema.json');
    const bad = { classes: [{ id: 'X', name: '', favored: ['STR'], basic_attack: 'x', skill_pool: [], growth_text: '' }], skills: [], affinity: {} };
    const errors = validateSchema(bad, schema);
    assert.ok(errors.length >= 4, errors.join('\n'));
});

test('cross references resolve (classes, skills, kits, items, templates, locations)', async () => {
    const c = await loadContent();
    for (const cls of c.classes.values()) {
        assert.ok(c.skills.has(cls.basic_attack), cls.basic_attack);
        for (const sid of cls.skill_pool) assert.ok(c.skills.has(sid), sid);
        for (const item of c.kits[cls.id]) assert.ok(c.items.has(item), item);
    }
    for (const s of c.skills.values()) if (s.ammo) assert.ok(c.items.has(s.ammo.item), s.ammo.item);
    for (const t of c.templates.values()) for (const sid of t.skills || []) assert.ok(c.skills.has(sid), `${t.id}: ${sid}`);
    for (const sid of Object.values(c.npc.weapon_family_basic)) assert.ok(c.skills.has(sid), sid);
    for (const l of c.locations.values()) assert.ok(c.factions.has(l.realm), l.realm);
    for (const id of c.start.start_locations) assert.ok(c.locations.has(id), id);
    for (const item of c.gear.bootstrap.items) assert.ok(c.items.has(item), item);
});

test('narrator.json embeds the contract file verbatim and its report keys equal the validator keys', async () => {
    const c = await loadContent();
    const txt = await readFile(path.join(ROOT, 'content', c.narrator.contract_file), 'utf8');
    assert.equal(c.narrator.contract_text, txt.replace(/\r\n/g, '\n'));
    assert.deepEqual(Object.keys(c.narrator.report.keys).sort(), [...REPORT_KEYS].sort());
    assert.match(txt, /ENGINE AUTHORITY/);
    assert.match(txt, /CHECK DIE/);
});

test('every numeric rule constant is stated in the verbatim Core text it came from', async () => {
    const c = await loadContent();
    const r = c.rules;
    const text = (id) => c.rulesText.get(id).text;
    const has = (id, needle) => assert.ok(text(id).includes(needle), `${id} should contain "${needle}"`);
    has('core.2', `Max HP = ${r.derived.max_hp.base} + Level×${r.derived.max_hp.per_level} + VIT×${r.derived.max_hp.per_vit}`);
    has('core.2', `Max MP = INT×${r.derived.max_mp.per_int} + WIL×${r.derived.max_mp.per_wil}`);
    has('core.2', `Max STA = ${r.derived.max_sta_human}`);
    // N10-02 (ENT-444): until N9 floor(1.5 × AGI)
    has('core.2', 'Initiative = floor(AGI + PER × 0.5)');
    assert.deepEqual([r.derived.init.agi_factor, r.derived.init.per_factor, r.derived.init.floor], [1, 0.5, true]);
    has('core.2', `Base DEF = floor(VIT/${r.derived.base_def_divisor})`);
    has('core.2', `Base MDEF = floor(WIL/${r.derived.base_mdef_divisor})`);
    has('core.3', `XP_TO_NEXT = Current Level × ${r.progression.xp_to_next_per_level}`);
    has('core.3', `grant exactly ${r.progression.free_points_per_level} free Stat Points`);
    has('core.3', 'Level-up does not refill');
    // Combat V3 (docs/REVIEW_V3.md): no Hit Chance, no Crit Chance, Partial Cover -25% damage, Ambush Crit ×1.50
    assert.equal(r.hit, undefined);
    has('core.10', 'There is no generic Hit Chance and no Hit roll. A legal attack connects');
    has('core.10', `the covered target takes -${r.cover.partial_damage_reduction_pct}% damage`);
    has('core.12', `deal -${r.cover.partial_damage_reduction_pct}% damage (Aimed Shot and Precision Thrust ignore it)`);
    has('core.11', 'There is no Crit Chance and no Crit roll.');
    has('core.11', 'deals Critical Damage ×1.50');
    assert.equal(r.crit.multiplier, 1.5);
    assert.deepEqual(Object.keys(r.crit).sort(), ['multiplier', 'only', 'src']);
    has('core.11', `Modified Power ×${r.damage.defense_floor_share.toFixed(2)}`);
    has('core.11', `${r.damage.variance_min.toFixed(2)} to ${r.damage.variance_max.toFixed(2)}`);
    has('core.11', `${r.damage.resistance_factor * 100}%`);
    has('core.24', 'guaranteed Critical Hit (×1.50), for Alaric and for Monsters/NPCs alike');
    has('core.24', 'Initiative = floor(AGI + PER × 0.5)');
    has('core.25', `Base XP = defeated target Level*${r.xp.base_per_level}`);
    has('core.25', 'same x1; +1 x2; +2 x4; +3+ x8; -1 x0.5; -2 or lower x0.25');
    assert.deepEqual(r.xp.rank_gap, { '-2': 0.25, '-1': 0.5, 0: 1, 1: 2, 2: 4, 3: 8 });
    has('core.25', 'Normal x1; Elite x1.5; Boss x2.5');
    has('core.25', 'Minor/routine x1.5; Standard x2; Dangerous x3; Major/Dungeon/major objective x5');
    has('core.25', `Quest Base XP = Recommended Level*${r.xp.quest_base_per_level}`);
    for (const v of ['P2: Cost ×0.95', 'P3: Cost ×0.95; damaging Modified Power ×1.05', 'P4: Cost ×0.925; damaging Modified Power ×1.15', 'P5: Cost ×0.90; damaging Modified Power ×1.20']) has('core.5', v);
    assert.deepEqual(Object.values(r.proficiency.levels).map((l) => l.power), [1, 1, 1.05, 1.15, 1.2]);
    assert.ok(Object.values(r.proficiency.levels).every((l) => !('hit_pp' in l)));
    for (const pct of Object.values(r.checks.modifier_pct)) has('core.8', `±${pct}%`);
    // Paket 1C (ENT-417): gold is the only coin; no denomination ratio is left to state (until A0: 10 Copper = 1 Silver,
    // 10 Silver = 1 Gold from rules.currency)
    assert.equal(r.currency, undefined);
    has('core.22', 'Avereth has one coin: gold. Every price, fee, wage, bounty, reward and purse is a whole number of gold');
    has('core.22', 'There are no other coins, no exchange rates, no fractions of a coin and no change; copper and silver are metals, never money.');
    assert.equal(r.checks.difficulty_scores.status, 'proposed');
    assert.equal(r.checks.creature_detection.status, 'proposed');
});

test('skill numbers equal their verbatim source text (no transcription drift)', async () => {
    const c = await loadContent();
    for (const s of c.skills.values()) {
        if (s.cost) assert.match(s.source_text, new RegExp(`Cost: ${s.cost.amount} ${s.cost.resource.toUpperCase()}`), s.id);
        if (s.attack) {
            assert.match(s.source_text, new RegExp(`Base Power: ${s.attack.base}\\b`), s.id);
            for (const t of s.attack.scaling) assert.ok(s.source_text.includes(`${t.stat} × ${t.text}`), `${s.id} ${t.stat} × ${t.text}`);
        }
    }
});

// N10-03 (ENT-445): until N9 "no PER damage scaling" (Combat V3); now PER scales exactly the two aimed attacks the user
// named, each within its former coefficient (Piercing Thrust AGI 1.75 → 0.75 + PER 1.00, Bow Shot AGI 1.25 → 0.50 + PER 0.75)
test('No Hit roll fields, only the specified attacks scale raw power from PER, defensive Skills reduce damage', async () => {
    const c = await loadContent();
    const perSkills = [];
    for (const s of c.skills.values()) {
        if (s.attack) {
            assert.equal(s.attack.hit_mod, undefined, s.id);
            if (s.attack.scaling.some((t) => t.stat === 'PER')) perSkills.push(s.id);
        }
        for (const e of s.effects) {
            assert.notEqual(e.kind, 'incoming_hit_penalty', s.id);
            assert.equal(e.hit_pp, undefined, s.id);
        }
        assert.doesNotMatch(`${s.source_text}\n${s.effect_text || ''}`, /Hit Chance|Hit Modifier|Crit Chance|hit and critical check/i, s.id);
    }
    assert.deepEqual([...c.skills.values()].filter((s) => s.attack?.ignores_partial_cover).map((s) => s.id).sort(), ['duelist.precision_thrust', 'ranger.aimed_shot', 'rogue.piercing_thrust', 'rogue.reedline_shot']);
    for (const a of c.anchors.values()) assert.equal(a.hit, undefined, a.id);
    assert.equal(c.monsters.scaling.hit, undefined);
    for (const k of ['elite', 'boss', 'variation']) assert.equal(c.monsters[k].hit_pp, undefined, k);
    assert.doesNotMatch(c.monsters.fauna_text, /Base Hit|Hit1|Hit ±|\/ Hit \/|\| Hit \|/);
    // the old Hit/Crit formulas with PER stay gone; N10-02's Initiative names PER × 0.5 and is no Hit formula
    for (const r of c.rulesText.values()) assert.doesNotMatch(r.text.replaceAll('floor(AGI + PER × 0.5)', ''), /PER\s*[×x*]\s*0\.5|PER\s*\/\s*10|floor\(PER|\+25 percentage points Crit|Base Hit Chance/, r.id);
    const extra = c.rules.fe?.arsenal ? ['rogue.twin_fang'] : [];
    assert.deepEqual(perSkills.sort(), ['rogue.piercing_thrust', 'rogue.reedline_shot', ...extra, 'weapon.bow_shot']);
    const terms = (id) => c.skills.get(id).attack.scaling.map((t) => [t.stat, t.coef]);
    assert.deepEqual(terms('rogue.piercing_thrust'), [['AGI', 0.75], ['PER', 1]]);
    assert.deepEqual(terms('weapon.bow_shot'), [['AGI', 0.5], ['PER', 0.75]]);
    if (extra.length) {
        assert.deepEqual(terms('rogue.twin_fang'), [['AGI', 0.5], ['PER', 0.625]]);
        const fang = c.skills.get('rogue.twin_fang');
        assert.equal(fang.attack.share, 0.5);
        assert.equal(fang.strikes, 2);
        assert.match(fang.source_text, /Uses: 50% of ATK per strike/);
        assert.deepEqual(terms('mage.thunderstone'), [['INT', 1.375], ['WIL', 1]]);
        assert.deepEqual(terms('warrior.stormstep'), [['STR', 1.125], ['WIL', 0.5]]);
        assert.equal(c.skills.get('warrior.stormstep').range.extra_band, c.rules.fe.combat.approach !== false);
    }
});

test('Active rule retrieval and the three technique cards describe the indexed abilities and crit limits', async () => {
    const {Game}=await import('../helpers.js');
    const {rulesTextFor}=await import('../../src/content.js');
    const {buildContext}=await import('../../src/context.js');
    const {skillDetails}=await import('../../src/commands.js');
    const {flatEffectValue}=await import('../../src/skills.js');
    const c=await loadContent();
    const fe=c.rules.fe, combat=fe?.combat;
    const all=rulesTextFor(c,2).map(r=>r.text).join('\n');
    const g=new Game(c);
    g.turn('Warrior');
    g.turn(fe?.arsenal ? 'Long Measure: Storm Step + Heavy Slash' : 'Guard + Heavy Slash');
    const query=buildContext(g.state,c,{systemQuery:'How does a regular critical hit and the Ambush Crit roll work?'}).text;
    if(combat && combat.crit!==false){
        for(const text of [all,query]){
            assert.doesNotMatch(text,/no Crit roll|no Hit or Crit roll|roll no Hit and no Crit|Critical Hit happens only/i);
            assert.ok(text.includes((combat.cap ?? 45)+'%'));
            assert.ok(text.includes('×'+(combat.maxMult ?? 2.4)));
        }
        const heavy=skillDetails(g.state,c,'Heavy Slash');
        assert.equal(heavy.includes('combined ×'),combat.ambushRoll!==false);
    }else assert.match(all,/There is no Crit Chance and no Crit roll/);
    if(!fe?.arsenal){
        assert.match(all,/pool of six/);
        return;
    }
    assert.doesNotMatch(all,/pool of six|six exact starter Skills/);
    for(const [cls,choice,id] of [
        ['Warrior','Storm Step + Guard','warrior.stormstep'],
        ['Rogue','Twin Fang + Evasive Step','rogue.twin_fang'],
        ['Mage','Thunderstone + Flame Lance','mage.thunderstone'],
    ]){
        const game=new Game(c);
        game.turn(cls);
        game.turn(choice);
        const sk=c.skills.get(id);
        const card=skillDetails(game.state,c,sk.name);
        assert.ok(card.includes('Cost: '+sk.cost.amount+' '+sk.cost.resource.toUpperCase()));
        assert.ok(card.includes('Base Power '+sk.attack.base+' |'));
        for(const term of sk.attack.scaling)assert.ok(card.includes(term.stat+' ×'+term.coef));
        assert.ok(all.includes(sk.source_text));
        if(id==='warrior.stormstep'){
            game.state.entities.pc.sheet.skills[id].prof=5;
            const expected=flatEffectValue(c,fe.arsenal.ward ?? 8,5);
            assert.ok(skillDetails(game.state,c,sk.name).includes('Current effect: MDEF +'+expected+' after the attack'));
        }
    }
});
