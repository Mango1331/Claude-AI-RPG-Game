import { feSkillCrit } from './combat.js';
import { questVisible, starterPool } from './content.js';
import { questNotes, huntTermsText } from './v4/guild.js';
// System commands (System #1-#10) answered by the engine from state + content: zero LLM calls, zero story time,
// no combat Turn advance. Only #assign changes state (an explicitly defined state-changing command, System #1).
// #system <question> is the one natural-language query; it is passed to the narrator in System-only mode.
import { skillRequirements, deriveCharacter, rawPowerText, itemOf, actionsOf, weaponAttackOf } from './derived.js';
import { goalLines, abandonGoal, inFight } from './v4/growth.js';
import { linkBook, selectLink } from './v4/links.js';
import { skillOfferLines, lineageText } from './v4/skill_growth.js';
import { workshop } from './v4/workshop.js';
import { classPaths,classLines, className, classOffer, classRenewal } from './v4/class_growth.js';
import { featLines } from './v4/feats.js';
import { effectsNow, masteryChange } from './proficiency_display.js';
import { carriedObjects } from './v4/trade.js';
import { profileOf, sourceText, equipmentComparison, restoreOf, restoreText } from './v4/items.js';
import { formatGold } from './economy.js';
import { findSkill, rulesetOf, startClasses, skillOf, startStyles, styleOf } from './content.js';
import { passiveTotals, skillCostAmount, passivesOf, passiveText, effectiveStats, statsText, passiveSlots } from './passives.js';
import { passiveLines, passiveOffers } from './v4/passive_growth.js';
import { promotionPp, effectFactor, affinityFor } from './skills.js';
import { assignStat } from './progression.js';
import { knowledgeOf, memoriesOf, memoryText, momentsWith, propText, anyLabel, playerLabel, statusOf, sharedHistory, historyText } from './knowledge.js';
import { applyEvent } from './state.js';
import { skillSummary } from './context.js';
import { clone, itemLabel, joinList, normText, formatClock, ENGINE_VERSION } from './util.js';
import { currentThreads, threadHere } from './threads.js';
import { knownNote } from './v4/known.js';
import { dungeonOf, mapText } from './v4/dungeon.js';
import { nativePay } from './v4/native_pay.js';
import { endIntentEvents } from './v4/intents.js';
import { sceneHandle } from './v4/scene_handles.js';
import { validateState, stateHints } from './validate.js';

const HELP = [
    ['#status', 'full current status (alias #stats)'], ['#skills', 'all known Skills; #skills accept|decline <offer> answers an offered Skill (no time passes)'], ['#skill <name>', 'full Skill definition with current values'],
    ['#skills link <pair> | off', 'equip one earned skill pair outside combat or deactivate it'],
    ['#workshop','quotes, paid orders and Guild guarantee'], ['#feats', 'lifetime career and exceptional deeds'], ['#class', 'Base Class, growth, evolution; #class choose <n> | later | renew answers an open class choice (no time passes)'], ['#passives', 'Passive slots, his Passives and developments offered to him'], ['#domain', 'Domain state'], ['#equipment', 'equipped Gear and totals'],
    ['#bag', 'inventory and coin (alias #inventory)'], ['#item <name>', 'Item definition'], ['#quests', 'known Quests'],
    ['#quest <name>', 'Quest details'], ['#effects', 'active effects'], ['#effect <name>', 'effect details'],
    ['#combat', 'encounter audit (read-only)'], ['#system <question>', 'mechanics question answered by the System'],
    ['#equip <item>', 'equip an item from the bag'], ['#unequip <slot or item>', 'take off worn gear (into the bag)'],
    ['#take <object id> [n]', 'take a free object from the ground here'], ['#drop <inventory id> [n]', 'put something from the bag down here'],
    ['#use <inventory id>', 'a healing item or food, outside a fight'], ['#quiver', 'arrows at hand and in reserve; #quiver fill | load|unload <arrow> [n] | use <arrow>|plain | recover (outside a fight)'], ['#rest <minutes>', 'choose a duration, e.g. #rest 30 or #rest 2h, or #rest until dawn / morning / noon / evening / night'], ['#practice <Skill> <minutes>', 'practise a Skill he knows like a rest, e.g. #practice Evasive Step 1h (a disturbance can cut it short; PP once a day after 60 min)'],
    ['#field', 'field work for an active contract here (also #field <act> <id>)'], ['#party <invite|tactic|wait|follow|remove|disband|…>', 'party management'],
    ['#passives accept|decline <offer>', 'answer an offered Passive at once'], ['#goal', 'open travel goals; #goal drop <id> gives one up (the way already walked stays)'],
    ['#assign <STAT> <n>', 'spend free Stat Points outside a fight (state-changing)'], ['#abandon <learning id>', 'give up a learning goal for good; its place is free (state-changing)'], ['#pay <card id>', 'confirm exactly that payment, purchase, sale or receipt card (alone in the message)'], ['#npc <name>', 'what Alaric knows about someone'],
    ['#log [n]', "Alaric's recent memories"], ['#journal', 'goals, places known by report, open and settled threads'], ['#map', 'the rooms and ways of the dungeon you are in, as far as you know them'], ['#audit', 'rolls, rejected reports and corrections of the last turn; integrity of the campaign record'], ['#help', 'this list'],
];

/** Split "#status #skill Power Shot" into commands (left to right, System #1). */
// Nutzertest N4 CMD-01 (N2-W-42001-T1 #27): "#passives accept" after "POSSIBLE PASSIVE … accept or decline it (#passives)"
// showed the list and passed over "accept" in silence; he believed the Passive taken, it stayed open to the end. The list
// commands only show: an answer word after one says so and names the way (his own words; the planner books
// development.accept/decline), nothing is booked by the command.
function onlyShows(command, what, arg) {
    const m = /^(accept|accepts|take|takes|learn|choose|decline|declines|refuse|reject)\b/i.exec(String(arg || '').trim());
    if (!m) return '';
    const no = /^(decline|declines|refuse|reject)$/i.test(m[1]);
    // User29 P16 (E5): outside a fight "#passives accept|decline <offer>" answers an offered Passive (src/v4/native_actions.js);
    // what reaches the list here is a fight, an older rule set or another word
    if (command === 'passives') return `\nNOTHING BOOKED — this list only shows them. Outside a fight, answer an offered Passive with #passives accept <offer> (add "replace <Passive>" when all slots are held) or #passives decline <offer>; or say it in his own words.`;
    return `\nNOTHING BOOKED — #${command} only shows them. To ${no ? 'decline' : 'take'} an offered ${what}, say it in his own words (for example "${no ? `I decline the ${what.toLowerCase()}` : `I take the ${what.toLowerCase()}`}").`;
}

export function splitCommands(text) {
    const out = [];
    const re = /#([a-z]+)([^#]*)/gi;
    let m;
    while ((m = re.exec(String(text)))) out.push({ name: m[1].toLowerCase(), arg: m[2].trim() });
    return out;
}

function pcSheet(state) {
    return state.entities.pc.sheet;
}

function skillCost(skill, prof, content, sheet = null, meaningfulMastery = false) {
    if (!skill.cost) return 'none';
    // Patch 9B-2: what the fight books, his Passives' cost reductions too (src/passives.js skillCostAmount)
    const mods = sheet ? passiveTotals(sheet, content).cost : null;
    const amount = skillCostAmount(content, skill, prof, mods, meaningfulMastery);
    const mult = content.rules.proficiency.levels[String(prof || 1)].cost;
    return `${amount} ${skill.cost.resource.toUpperCase()}${mult !== 1 || amount !== skill.cost.amount ? ` (base ${skill.cost.amount})` : ''}`;
}

function status(state, content) {
    const e = state.entities.pc;
    const s = e.sheet;
    const dv = deriveCharacter(s, content);
    const cls = s.class ? className(s, content) : 'none (Character Creation)';
    const fx = pcEffects(state);
    return [
        '[SYSTEM // STATUS]',
        `${e.name} | ${e.race || 'Human'} | Level ${s.level} | XP ${s.xp}/${s.level * content.rules.progression.xp_to_next_per_level} | Power Rank ${dv.rank} | Class: ${cls}`,
        `HP ${s.hp}/${dv.maxHp} | MP ${s.mp}/${dv.maxMp} | STA ${s.sta}/${dv.maxSta}`,
        `${statsText(s, content)} | Free Stat Points ${s.free_points}`,
        `ATK ${dv.atk} | MATK ${dv.matk} | DEF ${dv.def} (base ${dv.baseDef}) | MDEF ${dv.mdef} (base ${dv.baseMdef}) | Initiative ${dv.init} (floor(AGI + PER × 0.5))`,
        `Active Effects: ${fx.length ? fx.map((x) => x.name).join(', ') : 'none'} | Domain: NOT YET UNLOCKED`,
        // Patch 9B-2: his Passives (their lasting bonuses are in the values above), only when he has any
        ...(passivesOf(s).length ? [`Passives: ${passivesOf(s).map((p) => p.name).join(', ')} (#class for what they do)`] : []),
        `Equipment: ${equipmentList(s, content).join(', ') || 'none'}`,
    ].join('\n');
}

/**
 * Character creation answered by the engine as a System panel, like a command: no narrator call (System #12 is a
 * menu, not a scene). Pre-Test-5 run: a narrator shown the real Warrior pool presented an invented one, then narrated
 * "CHARACTER CREATION COMPLETE" over the engine's rejection; the campaign stayed in creation without anyone seeing it.
 * The panel shows the real step, the real pool with values, what was recognized and, at the end, the finished sheet.
 */
export function creationPanel(state, content, outcome) {
    const s = pcSheet(state);
    const dv = deriveCharacter(s, content);
    const step = state.mode === 'creation' ? state.creation.step : 3;
    const cls = s.class ? content.classes.get(s.class) : null;
    const classMenu = () => [
        'Choose your Base Class (reply with its name, for example "Warrior"):',
        // Patch 9A: the starting classes of this campaign's ruleset (a new campaign: Warrior, Mage, Rogue)
        ...startClasses(content, rulesetOf(state)).map((c) => `- ${c.name} — Favored Stats ${c.favored.join(' / ')}`),
    ];
    // U38 (.321): the class's starting styles, each with its kit and its pool (one style: as before)
    const poolMenu = () => {
        const styles = startStyles(content, cls.id, rulesetOf(state));
        const n = content.start.creation.choose_skills;
        const gear = (x) => `${x.kit.map((id) => gearText(content.items.get(id))).join(', ')}${Object.entries(x.carry || {}).map(([k, q]) => `, ${content.items.get(k)?.name || k} ×${q}`).join('')}`;
        if (styles.length === 1) {
            const pool = styles[0].pool.map((id) => content.skills.get(id));
            return [
                `Choose exactly ${n} Skills from the ${cls.name} Base Pool (for example "${pool[0].name} + ${pool[1].name}"):`,
                ...pool.map((sk) => `- ${skillSummary(sk)}`),
                `Starter Gear, equipped when Step 2 is complete: ${gear(styles[0])}.`,
            ];
        }
        const first = styles[1] || styles[0];
        return [
            `Choose one starting style and exactly ${n} Skills from its pool (for example "${first.name}: ${first.pool.slice(0, n).map((id) => content.skills.get(id).name).join(' + ')}"). The style gives its Starter Gear once; later any weapon and any Skill source stays open:`,
            ...styles.flatMap((x) => [
                `STYLE ${x.name.toUpperCase()}${x.text ? ` — ${x.text}` : ''}`,
                `  Starter Gear: ${gear(x)}.`,
                ...x.pool.map((id) => `  - ${skillSummary(content.skills.get(id))}`),
            ]),
        ];
    };
    if (outcome?.kind === 'creation.complete') {
        const st = status(state, content).split('\n').slice(1);
        return [
            '[SYSTEM // CHARACTER CREATION COMPLETE]',
            `SKILLS SELECTED: ${outcome.skills.map((id) => `${content.skills.get(id).name} (P1)`).join(', ')}`,
            ...(startStyles(content, s.class, rulesetOf(state)).length > 1 ? [`STARTING STYLE: ${styleOf(content, s.class, outcome.style, rulesetOf(state))?.name || outcome.style}`] : []),
            `STARTER GEAR EQUIPPED: ${outcome.kit.map((id) => gearText(content.items.get(id))).join(', ')}`,
            ...st,
            `Carried: ${Object.entries(s.inventory).map(([k, q]) => `${itemLabel(state, content, k)}${q > 1 ? ` ×${q}` : ''}`).join(', ') || 'nothing'} | Coin ${formatGold(s.gold)}`,
            'The story begins with your next message: write what Alaric does.',
        ].join('\n');
    }
    if (outcome?.kind === 'creation.step2') {
        return [
            '[SYSTEM // CHARACTER CREATION — STEP 2/2]',
            `CLASS SELECTED: ${cls.name.toUpperCase()} — favored ${cls.favored.join(' +1, ')} +1 · Basic Attack granted (P1)`,
            `STR ${s.stats.STR} | VIT ${s.stats.VIT} | AGI ${s.stats.AGI} | INT ${s.stats.INT} | PER ${s.stats.PER} | WIL ${s.stats.WIL} | Max HP ${dv.maxHp} | Max MP ${dv.maxMp} | Max STA ${dv.maxSta} | Initiative ${dv.init}`,
            ...poolMenu(),
        ].join('\n');
    }
    // not a valid choice: say why and show the current step again
    const recognized = outcome?.recognized?.length ? ` Recognized: ${outcome.recognized.map((id) => content.skills.get(id)?.name || id).join(', ')}.` : '';
    return [
        `[SYSTEM // CHARACTER CREATION — STEP ${step}/2]`,
        `Not a valid ${step === 1 ? 'Base Class' : 'Skill'} choice: ${String(outcome?.reason || 'nothing chosen').replace(/\.$/, '')}.${recognized}`,
        ...(step === 1 ? classMenu() : poolMenu()),
        'The story begins once character creation is complete.',
    ].join('\n');
}

function gearText(it) {
    const bits = ['atk', 'matk', 'def', 'mdef'].filter((k) => it[k]).map((k) => `${k.toUpperCase()} ${it[k]}`);
    // U38 (.321): a quiver by what it holds (its capacity, the arrows it comes with)
    if (it.slot === 'quiver') bits.push(`holds ${it.capacity ?? 20}`, ...Object.entries(it.contains || {}).map(([k, q]) => `${q} ${k === 'standard_arrow' ? 'Standard Arrows' : k}`));
    return `${it.name}${it.rank ? ` [${it.rank}]` : ''}${bits.length ? ` (${bits.join(', ')})` : ''}`;
}

function equipmentList(s, content) {
    return Object.values(s.equipment).map((ref) => {
        const it = itemOf(ref, content);
        const bits = ['atk', 'matk', 'def', 'mdef'].filter((k) => it[k]).map((k) => `${k.toUpperCase()} ${it[k]}`);
        const contents = it.slot === 'quiver' ? `Standard Arrow ×${s.inventory.standard_arrow || 0}` : '';
        return `${it.name}${it.rank ? ` [${it.rank}]` : ''}${bits.length || contents ? ` (${[...bits, contents].filter(Boolean).join(', ')})` : ''}`;
    });
}

function skills(state, content) {
    const s = pcSheet(state);
    const lines = ['[SYSTEM // SKILLS]'];
    for (const [id, v] of Object.entries(s.skills)) {
        const sk = skillOf(content, id, state);
        if (!sk) { lines.push(`${id} | UNKNOWN DEFINITION`); continue; }
        lines.push(`${sk.name}${sk.dynamic ? ' (learned in this campaign)' : ''} | ${sk.category} | Rank ${sk.rank || '-'} | Complexity ${sk.complexity || '-'} | P${v.prof} (${ppText(content, sk, v, state)}) | Tags ${joinList(sk.tags, '-')}${aspectsText(sk)} | Cost ${skillCost(sk, v.prof, content, s, true)}`);
    }
    if (lines.length === 1) lines.push('No Skills known yet.');
    // Patch 9A: the plain attack of the weapon he holds, no learned Skill (it comes and goes with the weapon)
    const w = weaponAttackOf(s, content, rulesetOf(state));
    if (w) lines.push(`${w.skill.name} | weapon attack of the equipped ${w.weapon.name} (not a learned Skill) | Cost ${skillCost(w.skill, 1, content, s, true)}${w.skill.ammo ? ` + ${w.skill.ammo.qty} arrow` : ''}`);
    // Patch 9C-1: the techniques he is learning, with their source and Learning Progress (src/v4/growth.js)
    const goals = goalLines(state);
    if (goals.length) lines.push('LEARNING:', ...goals, '  (to give a goal up for good: #abandon <id>)');
    // 9C completion (src/v4/skill_growth.js): the Skills offered to him, and the Skills his own evolved from
    const offered = skillOfferLines(state, content);
    if (offered.length) lines.push(...offered);
    for (const pair of linkBook(state,content))
        lines.push((pair.active?'ACTIVE LINK':'LINK')+' · '+pair.name+' · '+pair.note+
            (pair.key?' · #skills link '+(pair.active?'off':pair.key):''));
    lines.push('Use #skill <Skill Name> for full details.');
    return lines.join('\n');
}

/** Review of 9B-1: a dynamic Skill's thematic aspects (metadata, no effect), when it has any. */
const aspectsText = (sk) => (sk.aspects?.length ? ` | Aspects ${sk.aspects.join(', ')}` : '');

/** Patch 9B-1: his PP toward the next Proficiency (its threshold by the Skill's Complexity), "max" at P5. */
function ppText(content, sk, v, state) {
    return v.prof >= 5 ? 'PP max' : `PP ${v.pp || 0}/${promotionPp(content, sk, state)}`;
}

export function skillDetails(state, content, arg) {
    const s = pcSheet(state);
    const sk = findSkill(content, arg, s.class, state);
    if (!sk) return `[SYSTEM // SKILL]\nUNKNOWN SKILL "${arg}".`;
    const known = actionsOf(s, content, rulesetOf(state), state)[sk.id]; // Patch 9A: his weapon's attack too
    // 9C completion: one he evolved from names what it became
    const became = (s.skill_history || []).find((h) => h.id === sk.id);
    if (!known && became) return `[SYSTEM // SKILL]\n${sk.name} evolved into ${skillOf(content, became.evolved_to, state)?.name || became.evolved_to}: #skill ${skillOf(content, became.evolved_to, state)?.name || became.evolved_to}.`;
    if (!known) return `[SYSTEM // SKILL]\n${sk.name} is not a Skill Alaric knows.`;
    const dv = deriveCharacter(s, content);
    const prof = content.rules.proficiency.levels[String(known.prof)];
    const lines = [`[SYSTEM // SKILL] ${sk.name}`, `Category ${sk.category} | Rank ${sk.rank || '-'} | Complexity ${sk.complexity || '-'} | ${known.weapon ? `weapon attack of the equipped ${known.weapon} (not a learned Skill)` : `Proficiency P${known.prof} (${ppText(content, sk, known, state)})`} | Tags ${joinList(sk.tags, '-')}${aspectsText(sk)}`];
    if (skillRequirements(sk)) lines.push("Requires " + skillRequirements(sk));
    lines.push(`Cost: ${skillCost(sk, known.prof, content, s, true)}${sk.ammo ? ` | Ammo: ${sk.ammo.qty} ${content.items.get(sk.ammo.item)?.name || sk.ammo.item} when fired from a bow` : ''}`);
    if (sk.range) lines.push(`Range: ${sk.range.band}${sk.range.extra_band ? ' (EXTRA-BAND movement: may move one additional band and must end ENGAGED)' : ''}${sk.range.area ? ` | Area: ${sk.range.area}` : ''}`);
    if (sk.attack) {
        lines.push(`Base Power ${sk.attack.base} | Scaling ${sk.attack.scaling.map((t) => `${t.stat} ×${t.text ?? t.coef}`).join(' + ')} | Uses ${sk.attack.share === 1 ? '' : `${sk.attack.share * 100}% of `}${sk.attack.uses} | ${sk.attack.damage_type}`);
        const roll = content.rules.fe && feSkillCrit(state, content, sk);
        const ambush = content.rules.fe && feSkillCrit(state, content, sk, true);
        const combined = ambush ? ' · '+Math.round(100 * ambush.chance)+'% combined ×'+
            Number((ambush.productMult + ambush.mult - 1).toFixed(4)) : '';
        const info = content.rules.fe
            ? ` · ${roll ? Math.round(100 * roll.chance) + '% crit ×' + roll.mult + ' per strike now' : 'no regular crit now'} · true ambush ×${content.rules.crit.multiplier} guaranteed${combined}`
            : ` (no Hit or Crit roll; only a true Ambush Opening Action crits ×${content.rules.crit.multiplier})`;
        lines.push(`A legal attack always lands${info}${sk.attack.ignores_partial_cover ? ' | ignores Partial Cover' : ''}${sk.strikes > 1 ? ` | ${sk.strikes} strikes (separate damage each)` : ''}`);
        lines.push(`Current Raw Power: ${rawPowerText(sk, effectiveStats(s, content), dv)}${prof.power !== 1 ? ` (×${prof.power} Proficiency on Modified Power)` : ''}`);
    }
    if (sk.effect_text && !/^none\.?$/i.test(sk.effect_text)) lines.push(`Effect: ${sk.effect_text}`);
    if (sk.flavor) lines.push(`Description (appearance only, no mechanical effect): ${sk.flavor}`);
    // Patch 9B-1: the numbers its effects give now, at his Proficiency (the same values src/combat.js books)
    const now = effectsNow(content, sk, effectiveStats(s, content), known.prof, rulesetOf(state));
    if (now.length) lines.push(`Current effect: ${now.join(' | ')}${effectFactor(content, known.prof) !== 1 ? ` (×${effectFactor(content, known.prof)} Proficiency, rounded)` : ''}`);
    if (!known.weapon && s.class) lines.push(`Proficiency Progress: ${ppText(content, sk, known, state)} · Affinity ×${affinityFor(content, s.class, sk)} (highest of its tags)`);
    if (!known.weapon && known.prof > 1) lines.push('Last promotion: ' + masteryChange(state, content, sk, known.prof - 1, known.prof));
    const lineage = lineageText(state, content, sk.id);
    if (lineage) lines.push(lineage);
    return lines.join('\n');
}

function klass(state, content) {
    const s = pcSheet(state);
    if (!s.class) return '[SYSTEM // CLASS]\nNo Base Class selected yet (Character Creation).';
    const c = content.classes.get(s.class);
    const head = ['[SYSTEM // CLASS]', `Base Class: ${c.name} | Rank ${deriveCharacter(s, content).rank} | Favored Stats: ${c.favored.join(' / ')}`, `Class Growth: ${c.growth_text}`];
    // Patch 9A: no class evolution is tied to a Level any more; organic class growth is not unlocked yet (Patch 9D)
    // Patch 9B-2: the Passives he actually has, each with what it does and when
    const passives = passivesOf(s);
    const plist = passives.length ? ['Passives:', ...passives.map((p) => `- ${passiveText(p)}`)] : ['Passives: none'];
    // Patch 9C-2c: his slots and what is offered to him (src/v4/passive_growth.js)
    plist.push(`Passive slots: ${passives.length}/${passiveSlots(content)}${passiveOffers(state).length ? ` · ${passiveOffers(state).length} development${passiveOffers(state).length > 1 ? 's' : ''} offered` : ''} (#passives)`);
    return [...head, ...classLines(state, content), ...plist].join('\n');
    const next = [15, 30, 45, 60, 75, 90].find((l) => l > s.level);
    return [...head, 'Evolution history: none', `Next known evolution milestone: Level ${next ?? '-'}`].join('\n');
}

function equipment(state, content) {
    const s = pcSheet(state);
    const dv = deriveCharacter(s, content);
    const lines = ['[SYSTEM // EQUIPMENT]'];
    for (const [slot, ref] of Object.entries(s.equipment)) {
        const it = itemOf(ref, content);
        const bits = ['atk', 'matk', 'def', 'mdef'].filter((k) => it[k]).map((k) => `${k.toUpperCase()} ${it[k]}`);
        lines.push(`${slot}: ${it.name}${it.rank ? ` [${it.rank}]` : ''}${bits.length ? ` — ${bits.join(', ')}` : ''}${it.slot === 'quiver' ? ` — Standard Arrow ×${s.inventory.standard_arrow || 0}` : ''}`);
    }
    lines.push(`Totals from Gear: ATK ${dv.atk} | MATK ${dv.matk} | DEF +${dv.gearDef} | MDEF +${dv.gearMdef}`);
    return lines.join('\n');
}

function bag(state, content) {
    const s = pcSheet(state);
    const lines = ['[SYSTEM // BAG]'];
    for (const o of carriedObjects(state, content)) {
        const profile = o.template ? content.items.get(o.template) : profileOf(content, o);
        const source = sourceText(profile) || restoreText(state, content, restoreOf(content, o));
        lines.push(o.name + (profile?.rank ? ' [' + profile.rank + ']' : '') + ' ×' + (o.qty ?? 1)
            + (o.template === 'standard_arrow' && s.equipment.quiver ? ' (in quiver)' : '') + (source ? ' · ' + source : ''));
    }
    if (lines.length === 1) lines.push('empty');
    lines.push(`Coin: ${formatGold(s.gold)}`);
    return lines.join('\n');
}

function item(state, content, arg) {
    const s = pcSheet(state);
    const t = normText(arg);
    const owned = new Map();
    for (const o of carriedObjects(state, content)) {
        const profile = o.template ? content.items.get(o.template) : profileOf(content, o);
        owned.set(o.id, { ...o, ...profile, id: o.id, name: o.name, carried: o.qty ?? 1 });
    }
    for (const [slot, ref] of Object.entries(s.equipment || {})) {
        const equipped = itemOf(ref, content);
        if (!equipped) continue;
        const id = equipped.object || (state.objects?.[equipped.id] ? equipped.id : 'item.' + equipped.id);
        const object = state.objects?.[id];
        owned.set(id, { ...owned.get(id), ...object, ...profileOf(content, object), ...equipped, id, equipped: slot });
    }
    const items = [...owned.values()];
    const exact = owned.get(arg) || owned.get('item.' + arg);
    const names = items.filter(o => normText(o.name) === t);
    const hits = exact ? [exact] : names.length ? names : items.filter(o => t && normText(o.name).includes(t));
    if (!hits.length) return '[SYSTEM // ITEM]\nAlaric has no item called "' + arg + '".';
    if (hits.length > 1) return '[SYSTEM // ITEM]\nChoose an exact ID:\n' + hits.map(o => o.name + ' · #item ' + o.id).join('\n');
    const [it] = hits;
    const lines = [`[SYSTEM // ITEM] ${it.name}`, `Rank ${it.rank || 'unranked'} | type ${it.slot || '-'}${it.family ? ` (${it.family.replace(/_/g, ' ')})` : ''}`];
    const bits = ['atk', 'matk', 'def', 'mdef'].filter((k) => it[k]).map((k) => `${k.toUpperCase()} ${it[k]}`);
    if (bits.length) lines.push(bits.join(' | '));
    if (it.contains) lines.push(`Contains: ${Object.entries(it.contains).map(([k]) => `${content.items.get(k)?.name || k} ×${s.inventory[k] || 0}`).join(', ')}`);
    if (it.note) lines.push(it.note);
    if (it.quality) lines.push('Quality: ' + it.quality);
    if (!it.equipped && ['weapon','armor','offhand'].includes(it.slot)) lines.push(equipmentComparison(state, content, it));
    const source = sourceText(it);
    if (source) lines.push(source);
    const dose = restoreText(state, content, restoreOf(content, it));
    if (dose) lines.push('Restores ' + dose);
    if (it.kind === 'attack' && it.power != null) lines.push('Power: ' + it.power);
    if (it.uses != null) lines.push('Uses: ' + it.uses);
    if (it.equipped) lines.push('Equipped (' + it.equipped + ')');
    if (it.carried) lines.push('Carried ×' + it.carried);
    return lines.join('\n');
}

function quests(state, content, arg) {
    const list = Object.values(state.quests).filter(q => questVisible(state, q));
    if (arg) {
        const q = list.find((x) => normText(x.title).includes(normText(arg)));
        if (!q) return `[SYSTEM // QUEST]\nNo known Quest "${arg}".`;
        return [`[SYSTEM // QUEST] ${q.title}`, `Status: ${q.status}${q.rank ? ` | Quest Rank: ${q.rank}` : ''}${q.giver ? ` | Issuer: ${playerLabel(state, q.giver)}` : ''}`, ...(q.task ? [`Task: ${q.task}`] : []), ...(huntTermsText(state, q) ? [`Counts: ${huntTermsText(state, q).replace(/^.*? — counts: /, '')}`] : []), ...questNotes(state, content, q).map((n) => `- ${n}`),
            ...q.history.map((h) => `  ${formatClock(h.minute)}: ${h.status}`)].join('\n');
    }
    if (!list.length) return '[SYSTEM // QUESTS]\nNo Quests.';
    // User23 R1: a contract v2's notes as its goal stands now (guild.js questNotes)
    return ['[SYSTEM // QUESTS]', ...list.map((q) => { const notes = questNotes(state, content, q); return `${q.title}${q.rank ? ` (${q.rank})` : ''} — ${q.status}${notes.length ? ` — ${notes.at(-1)}` : ''}`; })].join('\n');
}

function pcEffects(state) {
    return state.encounter ? state.encounter.combatants.pc.current.effects : [];
}

function effects(state, content, arg) {
    const fx = pcEffects(state);
    const list = arg ? fx.filter((x) => normText(x.name).includes(normText(arg))) : fx;
    if (!list.length) return `[SYSTEM // EFFECTS]\n${arg ? `No active effect "${arg}".` : 'No active effects.'}`;
    return ['[SYSTEM // EFFECTS]', ...list.map((x) => `${x.name}: ${effectText(x)} | source ${x.source === 'pc' ? 'Alaric' : x.source} | until ${x.expires.replace(/_/g, ' ')}`)].join('\n');
}

function effectText(x) {
    if (x.kind === 'temp_def') return `DEF +${x.value}`;
    if (x.kind === 'temp_mdef') return `MDEF +${x.value}`;
    if (x.kind === 'barrier') return `Barrier ${x.hp} HP`;
    if (x.kind === 'incoming_damage_reduction') return `incoming damage -${x.pct}%`;
    if (x.kind === 'damage_reduction_next') return `next damage taken -${x.pct}%`;
    if (x.kind === 'next_attack_buff') return `next ${x.scope === 'ranged' ? 'ranged ' : ''}attack +${x.power_pct}% power`;
    return x.kind;
}

function combat(state) {
    const enc = state.encounter;
    if (!enc) return `[SYSTEM // COMBAT]\nCombat: INACTIVE${state.pending_combat?.length ? ` (PENDING: ${state.pending_combat.map((p) => playerLabel(state, p.by)).join(', ')} committed an attack; resolved on the next story message)` : ''}. A dangerous scene stays INACTIVE until a hostile commitment.`;
    const name = (id) => enc.combatants[id]?.label || playerLabel(state, id); // the target labels of the combat panel
    const phase = enc.round === 0 ? 'STARTING | Turn order fixed; Round 1 resolves with the next story message' : `ACTIVE | Round ${enc.round} | Current actor: ${name(enc.current)}`;
    const lines = [`[SYSTEM // COMBAT] ${enc.id} | ${phase}`, `Turn order: ${enc.order.map(name).join(' > ')}`];
    for (const c of Object.values(enc.combatants)) {
        const f = c.fixed;
        const cur = c.current;
        const st = cur.defeated ? 'DEFEATED' : cur.escaped ? 'ESCAPED' : cur.surrendered ? 'SURRENDERED' : 'active';
        if (c.model === 'character') {
            lines.push(`${c.name} (${c.side}) L${f.level} ${f.rank} ${f.class || ''} | STR ${f.stats.STR} VIT ${f.stats.VIT} AGI ${f.stats.AGI} INT ${f.stats.INT} PER ${f.stats.PER} WIL ${f.stats.WIL} | HP ${cur.hp}/${f.max_hp} MP ${cur.mp}/${f.max_mp} STA ${cur.sta}/${f.max_sta} | ATK ${f.atk} MATK ${f.matk} DEF ${f.def} MDEF ${f.mdef} | Init ${f.init} | ${cur.band || 'PC'}${cur.cover !== 'none' ? ` ${cur.cover} cover` : ''} | ${st}${f.defeat_xp !== undefined ? ` | DefeatXP ${f.defeat_xp}` : ''}`);
            lines.push(`   actions: ${Object.entries(f.actions).map(([id, v]) => `${id} P${v.prof}`).join(', ')}`);
        } else {
            lines.push(`${c.name} (${f.body_plan}) L${f.level} ${f.rank} ${f.type} | HP ${cur.hp}/${f.max_hp} | ATK ${f.atk} DEF ${f.def} MDEF ${f.mdef} Init ${f.init} | ${f.attack.name} (${f.attack.damage_type}, ${f.attack.range}) | ${cur.band}${cur.cover !== 'none' ? ` ${cur.cover} cover` : ''} | ${st} | DefeatXP ${f.defeat_xp}`);
        }
        if (cur.effects.length) lines.push(`   effects: ${cur.effects.map((x) => `${x.name} (${effectText(x)})`).join(', ')}`);
    }
    lines.push(`Defeated: ${joinList(enc.defeated.map(name))} | Escaped: ${joinList(enc.escaped.map(name))} | Pending Combat XP: ${enc.pending_xp}`);
    return lines.join('\n');
}

function npc(state, content, arg) {
    const words = value => ' ' + normText(value).replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
    const t = words(arg);
    const rowsByName = Object.values(state.entities).filter(x => ['npc', 'creature'].includes(x.kind)).map(x => {
        const label = playerLabel(state, x.id);
        const hidden = words(x.name).trim().split(' ').filter(w => w && !words(x.known_name ?? x.name).includes(' ' + w + ' '));
        const clues = (x.descriptors || []).filter(d => !/[_.]/.test(d) && !hidden.some(w => words(d).includes(' ' + w + ' ')));
        return {entity: x, label, clues, handle: sceneHandle(state, content, x.id)};
    });
    const exact = rowsByName.filter(r => [r.label, r.handle].some(label => words(label) === t));
    const hits = exact.length ? exact : rowsByName.filter(r => [r.label, r.handle, ...r.clues].some(label => words(label).includes(t)));
    if (!hits.length || !t.trim()) return `[SYSTEM // NPC]\nAlaric knows nobody called "${arg}".`;
    if (hits.length > 1) return `[SYSTEM // NPC]\nWhich person? ${hits.map(r => [r.handle, r.clues[0]].filter(Boolean).join(' · ')).join(' / ')}. Use a known full name or description.`;
    const {entity: e, label, clues} = hits[0];
    const publicLabel = id => state.entities[id] ? playerLabel(state, id) : anyLabel(state, content, id);
    const rows = knowledgeOf(state, 'pc', [e.id]).map((r) => `- ${propText(state, r, content, publicLabel)}${r.stance !== 'knows' ? ` (${r.stance})` : ''}${r.outdated ? ' (outdated)' : ''}`);
    // .277 (R2-07): their shared memories and the turn-ins this person saw, as on the person card
    const mems = momentsWith(state, e.id).slice(-5).map((m) => `- [${formatClock(m.minute).split(' (')[0]}] ${m.text}`);
    // NPC E2-B (D1): the open agreements of Alaric and this person (promise/debt threads with both as parties); one
    // between NPCs, a settled one or one without parties is none of his here
    const agreed = Object.values(state.threads || {}).filter((x) => x.status === 'open' && ['promise', 'debt'].includes(x.kind)
        && (x.who || []).includes('pc') && (x.who || []).includes(e.id)).map((x) => `- ${x.text}`);
    const st = statusOf(state, e.id);
    // .278 C-0 (Fachplan C §4.2, §6, GPT-C-06): what they lived through together, as Alaric lived it (no one's thoughts,
    // no hidden reading of the person: their own wounds, notes or anchors are not shown)
    const together = e.kind === 'npc' ? historyText(state, e.id, sharedHistory(state, e.id, { viewer: 'pc' }), { form: 'player', name: (id) => playerLabel(state, id) }) : '';
    // only as much of a name as the story has said (delta.js known_name)
    return [`[SYSTEM // NPC] ${label}`, `Known as: ${[...new Set([label, ...clues])].join(', ')}${st === 'dead' ? ' | DEAD' : ''}${state.scene.present.includes(e.id) ? ' | present' : ''}`,
        rows.length ? `Alaric knows:\n${rows.join('\n')}` : 'Alaric knows nothing beyond what he has seen.', together ? `Lived through together: ${together}` : '', agreed.length ? `Open between you:\n${agreed.join('\n')}` : '', mems.length ? `Shared moments:\n${mems.join('\n')}` : ''].filter(Boolean).join('\n');
}

function log(state, content, arg) {
    const n = Math.min(30, Math.max(1, parseInt(arg, 10) || 8));
    const mems = memoriesOf(state, 'pc').slice(-n);
    if (!mems.length) return '[SYSTEM // LOG]\nNothing recorded yet.';
    return ['[SYSTEM // LOG]', ...mems.map((m) => `[${formatClock(m.minute).split(' (')[0]}] ${memoryText(state, m, 'pc')}`)].join('\n');
}

/**
 * .281 F4a (Fachplan F §7.2, ENT-328 F-P10 A; ENT-269): the integrity of the campaign record, only on the player's #audit and
 * never per turn: validateState and its hints on the current state, and the log scan of the active messages before this
 * command when the host hands it in (src/validate.js scanChat). A display: nothing is booked, blocked or changed.
 */
function integrityLines(state, content, log) {
    const problems = validateState(state, content), hints = stateHints(state);
    // the log scan: its problems, and (User29 P35) notes that are not problems, e.g. reasoning markup removed from replies
    const scanned = typeof log === 'function' ? log() : null;
    const found = Array.isArray(scanned) ? scanned : scanned?.problems || (scanned ? [] : null);
    const notes = Array.isArray(scanned) ? [] : scanned?.notes || [];
    const L = [`Integrity (read only): state ${problems.length ? `${problems.length} problem${problems.length > 1 ? 's' : ''}` : 'whole'}`
        + ` | log ${found ? (found.length ? `${found.length} problem${found.length > 1 ? 's' : ''}` : 'every once-only booking booked once') : 'not scanned here'}`];
    const all = [...problems, ...(found || [])];
    for (const p of all.slice(0, 8)) L.push(`- ${p}`);
    if (all.length > 8) L.push(`- … ${all.length - 8} more`);
    for (const h of hints.slice(0, 4)) L.push(`Note: ${h}`);
    for (const n of notes.slice(-4)) L.push(`Note: ${n}`);
    return L;
}

function audit(state, content, log = null) {
    const o = state.last.outcome;
    const lines = ['[SYSTEM // AUDIT] last resolved turn'];
    const name = (id) => o?.board?.labels?.[id] || playerLabel(state, id);
    if (o?.records) for (const r of o.records) for (const s of r.strikes || []) lines.push(`${name(r.actor)} ${r.skill_name || ''} -> ${name(s.target)}: ${s.hit ? `hit ${s.hit.chance}% d100 ${s.hit.roll} | ` : ''}${s.crit?.ambush ? 'AMBUSH CRIT | ' : ''}${s.steps ? s.steps.join(' → ') : `${s.final} damage`}`);
    if (o?.check) lines.push(`${o.check.label}: ${o.check.chance ?? '-'}% d100 ${o.check.roll ?? '-'} ${o.check.success ? 'SUCCESS' : 'FAILURE'}`);
    if (o?.check_die) lines.push(`Check die issued: d100 ${o.check_die}${state.last.check ? ` (used for "${state.last.check.what}": ${state.last.check.chance}% -> ${state.last.check.success ? 'SUCCESS' : 'FAILURE'})` : ' (unused)'}`);
    // V4's rejected deltas are saved after the reply: show rule and reason only on explicit audit.
    for (const r of state.last.rejected) lines.push(`Rejected world report [${r.rule || 'rule'}]: ${r.reason || 'not accepted'}`);
    if (state.last.extract_error) lines.push(`World report FAILED: ${state.last.extract_error} (world state not updated from the reply)`);
    for (const r of state.last.overreach || []) lines.push(`Narrator overreach [${r.kind}]: ${r.what} (not applied)`);
    // User29 P33: a thing the story laid out beside the engine's grant of its kind and number, its identity open (world.js)
    for (const x of Object.values(state.objects || {}).filter((x) => x?.source?.possible_duplicate_of?.length && x.holder?.loc).slice(-4))
        lines.push(`Possible engine duplicate: ${x.name}${x.qty > 1 ? ` ×${x.qty}` : ''} (${x.id}, turn ${x.source.turn}) may retell the engine's grant ${x.source.possible_duplicate_of.join(', ')}; it lies where the story put it, no credit to Alaric, a take of it is not booked`);
    if (lines.length === 1) lines.push('No rolls or recorded world-report problems in the last turn. This is normal.');
    if (state.meta?.started) lines.push(...integrityLines(state, content, log));
    lines.push(`RNG: seed ${state.rng.seed} | draws ${state.rng.n} | Engine ${ENGINE_VERSION}`);
    return lines.join('\n');
}

/** Patch 7: the dungeon he is in (or was in last), as far as he knows it (src/v4/dungeon.js). */
function dungeonMap(state) {
    const d = dungeonOf(state, state.scene.at) || [...(state.scene.history || [])].reverse().map((id) => dungeonOf(state, id)).find(Boolean);
    return d ? `[SYSTEM // MAP]\n${mapText(state, d)}` : '[SYSTEM // MAP]\nNo dungeon explored yet: #map shows the rooms and ways of one he is in.';
}

/**
 * Patch 2: the journal. Alaric's goals, the places he knows only by report, the threads that matter now, and the older
 * or settled ones: everything he can know, nothing an NPC keeps to themselves. Read-only.
 */
function journal(state, content) {
    const L = ['[SYSTEM // JOURNAL]'];
    const day = (m) => formatClock(m ?? 0).split(' (')[0];
    const goals = Object.values(state.intents || {});
    L.push('GOALS:');
    if (!goals.length) L.push('  none');
    for (const st of ['active', 'paused', 'done', 'dropped']) {
        for (const i of goals.filter((x) => x.status === st)) L.push(`  [${st}] ${i.goal}${i.place && state.places?.[i.place] ? ` → ${state.places[i.place].name}` : ''} (since ${day(i.since?.minute)})`);
    }
    const known = Object.values(state.places || {}).filter((p) => p.known === 'reported' || p.known === 'false');
    if (known.length) {
        L.push('PLACES KNOWN BY REPORT:');
        for (const p of known) L.push(`  ${p.name} — ${knownNote(state, p, (id) => playerLabel(state, id))}`);
    }
    const all = Object.values(state.threads || {});
    const current = currentThreads(state);
    L.push('OPEN THREADS:');
    if (!current.length) L.push('  none');
    for (const t of current) L.push(`  (${t.kind}) ${t.text}${threadHere(state, t) ? ' [here]' : ''}`);
    const faded = all.filter((t) => t.status === 'open' && !current.includes(t));
    if (faded.length) {
        // .281 Etappe 11 (C-2): an intention whose time is over is history here too
        L.push(`NO LONGER CURRENT (signs and dangers of places he has left${faded.some((t) => t.kind === 'plan') ? '; intentions whose time is over' : ''}):`);
        for (const t of faded.slice(-10)) L.push(`  (${t.kind}) ${t.text} — ${day(t.updated?.minute)}`);
    }
    const settled = all.filter((t) => t.status === 'resolved');
    if (settled.length) {
        L.push('SETTLED:');
        for (const t of settled.slice(-10)) L.push(`  (${t.kind}) ${t.text} — ${t.resolution || 'resolved'}`);
    }
    return L.join('\n');
}

// Read-only #assign projection. Only the derived values, free count and proposed
// command leave this module. The UI never applies events or receives the scratch state.
export function pointPreview(s, content, picks) {
    const pairs = content.rules.stats.filter(k => Number.isSafeInteger(picks[k]) && picks[k] > 0);
    const command = '#assign ' + pairs.map(k => k + ' ' + picks[k]).join(' ');
    const before = deriveCharacter(s.entities.pc.sheet, content);
    const current = { before, after: before, command: null, left: s.entities.pc.sheet.free_points || 0 };
    if (!pairs.length || inFight(s) || s.entities.pc.status === 'dead') return current;
    const { events } = runCommands(s, content, command);
    if (events.length !== pairs.length || events.some(e => e.t !== 'stat.assigned')) return current;
    const copy = clone(s);
    for (const e of events) applyEvent(copy, e);
    return { before, after: deriveCharacter(copy.entities.pc.sheet, content), command, left: copy.entities.pc.sheet.free_points };
}

/**
 * Run a '#' command line.
 * @returns {{panels: string[], events: object[], llm: null | {kind: 'system', question: string}}}
 */
export function runCommands(state, content, text, { auditLog = null } = {}) {
    const panels = [];
    const events = [];
    let llm = null;
    let s = state;
    for (const { name, arg } of splitCommands(text)) {
        switch (name) {
            case 'status': case 'stats': panels.push(status(s, content)); break;
            case 'skills': {
                if (!/^link\b/i.test(arg)) {
                    panels.push(skills(s, content) + onlyShows('skills', 'Skill', arg));
                    break;
                }
                const change=selectLink(s,content,arg.slice(4).trim());
                if (change.event) {
                    if (s===state) s=clone(state);
                    applyEvent(s,change.event);
                    events.push(change.event);
                }
                panels.push('[SYSTEM // LINK]\n'+change.text);
                break;
            }
            case 'skill': panels.push(arg ? skillDetails(s, content, arg) : skills(s, content)); break;
            // MV-07/GV-03 (.317): "later" is no turn and changes nothing; "renew" closes the open choice on his word when
            // his evidence has really changed (classRenewal), the new options come at his next safe regular turn
            case 'workshop': {
                if (arg && !/^#workshop\s+[^#]+$/i.test(text.trim())) {
                    panels.push('Confirm one workshop action at a time with the exact command shown.');
                    break;
                }
                const r=workshop(s,content,arg);
                if (r.events.length && s===state) s=clone(state);
                for(const e of r.events) {applyEvent(s,e); events.push(e);}
                panels.push('[SYSTEM // WORKSHOP]\n'+r.text);
                break;
            }
            case 'class': {
                if (/^prefer\b/i.test(arg)) {
                    const key=arg.slice(6).trim().toLowerCase();
                    const path=classPaths(s).find(x=>[x.name.toLowerCase(),x.id].includes(key));
                    if (s.entities.pc.sheet.evolution || classOffer(s) || s.encounter || !path && key!=='none') {
                        panels.push('Choose a listed direction before an offer opens.'); break;
                    }
                    if(s===state) s=clone(state);
                    const e={t:'class.preferred',d:{direction:path?.id || null}};
                    applyEvent(s,e); events.push(e);
                    panels.push(path ? path.name+' · preferred once earned. '+path.how : 'Preference cleared.');
                    break;
                }
                if (!arg && !classOffer(s) && !s.entities.pc.sheet.evolution) panels.push(...classPaths(s).map(x=>x.name+' · '+(x.earned?'earned':x.how)+' · #class prefer '+x.name));
                if (/^later$/i.test(arg)) {
                    panels.push(classOffer(s) ? '[SYSTEM // CLASS]\nCLASS CHOICE POSTPONED — the same options stay available in #class; nothing about him changes, no time passes.' : '[SYSTEM // CLASS]\nNo class choice is open. Nothing changed.');
                    break;
                }
                if (/^renew$/i.test(arg)) {
                    const r = classRenewal(s, content);
                    if (!r.ok) { panels.push(`[SYSTEM // CLASS]\nNOT RENEWED — ${r.why}. The open choice stays as it is.`); break; }
                    if (s === state) s = clone(state);
                    const e = { t: 'decision.closed', d: { id: classOffer(s).id, status: 'renewed' } };
                    applyEvent(s, e); events.push(e);
                    panels.push(`[SYSTEM // CLASS]\nCLASS CHOICE RENEWED — his evidence now points to ${r.now.join(', ')}. New options are offered at his next safe regular turn; the former ones are closed. No time passed.`);
                    break;
                }
                if (/^choose\b/i.test(arg) && !classOffer(s)) { panels.push('[SYSTEM // CLASS]\nNo class choice is open. Nothing changed.'); break; }
                panels.push(klass(s, content)); break;
            }
            case 'passives': panels.push(['[SYSTEM // PASSIVES]', ...(passiveLines(s, content))].join('\n') + onlyShows('passives', 'Passive', arg)); break;
            case 'feats': panels.push(featLines(state, content).join('\n')); break;
            case 'domain': panels.push('[SYSTEM // DOMAIN]\nSTATUS: NOT YET UNLOCKED'); break;
            case 'equipment': panels.push(equipment(s, content)); break;
            case 'bag': case 'inventory': panels.push(bag(s, content)); break;
            case 'item': panels.push(arg ? item(s, content, arg) : bag(s, content)); break;
            case 'quests': panels.push(quests(s, content, '')); break;
            case 'quest': panels.push(quests(s, content, arg)); break;
            case 'effects': case 'effect': panels.push(effects(s, content, name === 'effect' ? arg : '')); break;
            case 'combat': panels.push(combat(s)); break;
            case 'npc': panels.push(arg ? npc(s, content, arg) : '[SYSTEM // NPC]\nUsage: #npc <name>'); break;
            case 'log': panels.push(log(s, content, arg)); break;
            case 'journal': panels.push(journal(s, content)); break;
            case 'map': panels.push(dungeonMap(s)); break;
            case 'audit': panels.push(audit(s, content, auditLog)); break;
            case 'help': panels.push(['[SYSTEM // HELP]', ...HELP.map(([c, d]) => `${c.padEnd(20)} — ${d}`)].join('\n')); break;
            case 'system': llm = { kind: 'system', question: arg }; break;
            case 'assign': {
                // "#assign INT 3" or "#assign INT 3 WIL 1 AGI 1": the whole command is checked first and applied whole
                // or not at all (no partial assignment); a stat named twice is refused, not added up
                const free = pcSheet(s).free_points;
                // .281 Etappe 7 (Wirtschaftsreview B12, ENT-357): no distribution while a fight runs or is about to begin
                // (its combatants fight with the values they began it with): nothing is assigned, said plainly
                if (inFight(s)) {
                    panels.push(`[SYSTEM // ASSIGN]\nNOT APPLIED — not during a fight. Stat Points are assigned once the fight is over, with #assign as usual. Nothing was assigned; his stats and his ${free} Free Stat Point${free === 1 ? '' : 's'} stay as they are.`);
                    break;
                }
                const parsed = parseAssign(arg, content);
                const total = parsed.pairs.reduce((a, p) => a + p.amount, 0);
                const error = parsed.error || (total > free ? `${total} points asked, only ${free} free Stat Point${free === 1 ? '' : 's'} available` : null);
                if (error) {
                    panels.push(`[SYSTEM // ASSIGN]\nNOT APPLIED — ${error}. Nothing was assigned.\nUsage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: ${content.rules.stats.join(', ')}\nFree Stat Points: ${free}`);
                    break;
                }
                const lines = ['[SYSTEM // ASSIGN]'];
                if (s === state) s = clone(state);
                for (const { stat, amount } of parsed.pairs) {
                    const r = assignStat(pcSheet(s), stat, amount, content);
                    if (r.errors) throw new Error(`#assign: ${r.errors.join(' ')}`); // checked above
                    for (const e of r.events) { applyEvent(s, e); events.push(e); }
                    lines.push(`${stat} +${amount} -> ${pcSheet(s).stats[stat]}`);
                }
                lines.push(`Free Stat Points left: ${pcSheet(s).free_points} (current HP/MP/STA are not refilled)`);
                panels.push(lines.join('\n'));
                break;
            }
            // .281 Etappe 7 (Wirtschaftsreview B10, ENT-356): he gives up a learning goal for good (src/v4/growth.js abandonGoal)
            case 'abandon': {
                const r = abandonGoal(s, content, arg);
                if (r.refuse) { panels.push(`[SYSTEM // LEARNING]\nNOT GIVEN UP — ${r.refuse}. Nothing changed.\nUsage: #abandon <learning id>, e.g. #abandon learn.1`); break; }
                if (s === state) s = clone(state);
                for (const e of r.events) { applyEvent(s, e); events.push(e); }
                panels.push(`[SYSTEM // LEARNING]\n${r.line}`);
                break;
            }
            // MV-04: he gives up a travel goal (the intent.drop handler's own events): no turn, time or PULSE, and no
            // step undone. Where he stands and the way already walked stay as they are.
            case 'goal': case 'goals': {
                const open = Object.values(s.intents || {}).filter((i) => i.status === 'active' || i.status === 'paused');
                const drop = /^drop\s+(\S+)$/i.exec(arg);
                if (!drop) {
                    panels.push(['[SYSTEM // GOALS]', ...(open.length ? open.map((i) => `  ${i.id} — ${i.goal} (${i.status})`) : ['  no open travel goal']),
                        ...(open.length ? ['  (to give one up: #goal drop <id>; nothing else changes)'] : [])].join('\n'));
                    break;
                }
                const goal = open.find((i) => i.id === drop[1]);
                if (!goal) { panels.push(`[SYSTEM // GOALS]\nNOT GIVEN UP — no open goal "${drop[1].slice(0, 40)}". Nothing changed.`); break; }
                if (s === state) s = clone(state);
                for (const e of endIntentEvents(s, goal.id, 'dropped', 'he gave it up')) { applyEvent(s, e); events.push(e); }
                panels.push(`[SYSTEM // GOALS]\nGOAL DROPPED — "${goal.goal}". He no longer travels on toward it; where he stands and the way already walked stay as they are.`);
                break;
            }
            case 'pay': {
                // Build .144 (S1): the only payer of a free payment card; the whole message must be "#pay <id>" (Mechanikrunde
                // N9 B: also the confirmation of a purchase, sale or receipt card)
                // (src/v4/native_pay.js), never a # fragment inside other words or beside other commands
                const r = nativePay(s, content, text);
                if (r.paid) {
                    if (s === state) s = clone(state);
                    for (const e of r.events) { applyEvent(s, e); events.push(e); }
                }
                panels.push(`[SYSTEM // PAY]\n${r.line}`);
                break;
            }
            // E7 (F2): the administration commands act in the story only (src/v4/native_actions.js); in a fight or at the
            // character's creation they wait, said plainly instead of "unknown"
            case 'equip': case 'unequip': case 'take': case 'drop': case 'use': case 'rest':
                panels.push(`[SYSTEM // ${name.toUpperCase()}]\n${s.mode === 'creation' ? 'Finish creating the character first.' : 'Finish the current encounter before using this command.'} Nothing was changed.`); break;
            default: panels.push(`[SYSTEM]\nUnknown command #${name}. Use #help.`);
        }
    }
    return { panels, events, llm };
}

// Patch 8.4.1 (live 22.10.2026 05:43, turn 19: "I put two of the five free points into WIL, two into INT, and the last
// one into VIT"): words that spend free Stat Points. Only #assign spends them (an explicitly state-changing command,
// System #1); words are no command. The planner booked them as "other", the narrator was told to tell them as they
// happen, and a better Alaric was told while his five points stayed free.
const SPEND = /\b(?:put|puts|putting|assign|assigns|assigning|spend|spends|spending|invest|invests|investing|allocate|allocates|allocating|distribute|distributes|distributing|add|adds|adding|place|places|placing|pour|pours|pouring|raise|raises|raising|increase|increases|increasing)\b/i;
const POINTS = /\b(?:free|stat|attribute|ability)\s+points?\b|\bpoints?\s+(?:into|in|to|on)\b/i;
const STAT_NAMES = ['strength', 'vitality', 'agility', 'intelligence', 'perception', 'willpower'];
/** Do these words spend free Stat Points ("two points into WIL", "assign my stat points")? */
export function spendsStatPoints(text, content) {
    const t = String(text || '');
    if (!SPEND.test(t)) return false;
    const stats = [...(content?.rules?.stats || []), ...STAT_NAMES].join('|');
    const pair = new RegExp(`\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|the last one|the rest)\\b[^.;!?]{0,30}?\\b(?:into|in|to|on)\\s+(?:my\\s+)?(?:${stats})\\b`, 'i');
    return POINTS.test(t) || pair.test(t);
}
/** What the player is told when words spend Stat Points (the engine's refusal reason, the planner's note). */
export function assignHint(free, fight = false) {
    // .281 Etappe 7 (ENT-357): in a fight the command waits too, and the player is told so
    return `Stat Points are spent only with the command #assign <STAT> <n>${fight ? ', and only once the fight is over (not during it)' : ''}, e.g. #assign WIL 2 INT 2 VIT 1; Free Stat Points: ${free}`;
}

/**
 * The STAT/number pairs of #assign, in their order: "INT 3 WIL 1", "INT +3", "INT 3, WIL 1". Any token that is not part
 * of a valid pair makes the whole command invalid.
 * @returns {{pairs: {stat: string, amount: number}[], error: string|null}}
 */
export function parseAssign(arg, content) {
    const tokens = String(arg ?? '').replace(/,/g, ' ').replace(/\+/g, ' ').trim().split(/\s+/).filter(Boolean);
    const pairs = [];
    if (!tokens.length) return { pairs, error: 'no stat given' };
    if (tokens.length % 2) return { pairs, error: `"${tokens.join(' ')}" is not a list of <STAT> <n> pairs` };
    for (let i = 0; i < tokens.length; i += 2) {
        const stat = tokens[i].toUpperCase();
        const n = tokens[i + 1];
        if (!content.rules.stats.includes(stat)) return { pairs, error: `unknown stat "${tokens[i]}"` };
        if (!/^\d+$/.test(n) || Number(n) <= 0) return { pairs, error: `${stat}: "${n}" is not a positive whole number` };
        if (pairs.some((p) => p.stat === stat)) return { pairs, error: `${stat} is named twice (name each stat once)` };
        pairs.push({ stat, amount: Number(n) });
    }
    return { pairs, error: null };
}
