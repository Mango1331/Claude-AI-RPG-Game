import {visiblePatterns,swarmCue} from './v4/monster_patterns.js';
import { visibleToPc } from './party_line.js';
import { skillDetails } from './commands.js';
import { skillOfferLines } from './v4/skill_growth.js';
import { partyView } from './party.js';
import { questVisible } from './content.js';
import { populationsAround, populationOf } from './v4/population.js';
import { className } from './v4/class_growth.js';
// Player HUD (Runtime V3, docs/RUNTIME_V3.md): the Character and World panels the player sees under each reply,
// rendered from the canonical state and nothing else. It replaces the tracker blocks the narrator used to write
// (Megumin <Character_Sheet> / <World_State>), which cost a third of every reply and drifted from the engine.
//
// A view, never a second state: renderHud(state) is a pure function of the fold. It is shown through SillyTavern's
// extra.display_text (like the System block above the reply) and never enters a prompt, which quotes the plain
// message text. It shows only what the player may know: no NPC attitudes, agendas, secrets or hidden numbers.
import { promotionPp } from './skills.js';
import { effectsNow } from './proficiency_display.js';
import { weaponNeed, skillRequirements, deriveCharacter, rawPowerText, weaponAttackOf } from './derived.js';
import { rulesetOf, skillOf } from './content.js';
import { effectiveStats, passiveTotals, skillCostAmount, statsText, passivesOf, passiveSlots, QUALITY_TEXT } from './passives.js';
import { passiveOffers } from './v4/passive_growth.js';
import { currentThreads, threadHere, LOCAL_KINDS } from './threads.js';
import { goalLines } from './v4/intents.js';
import { formatGold } from './economy.js';
import { anyLabel, playerLabel, statusOf, truth, currentFacts, propText } from './knowledge.js';
import { combatLine, bandRank } from './ui/model/combat_line.js';
import { bandIndex, formatClock, itemLabel, normText } from './util.js';
import { knownHandle, knownRole, visibleFact, visibleGround, visiblePeople } from './ui/model/visibility.js';
import { attackTargetHere } from './v4/scene_handles.js';
import { dungeonOf, trueDungeonOf, dungeonText, exitsFrom, exitText } from './v4/dungeon.js';
import { knownPlace } from './v4/place_book.js';
import { hallOf, settlementOf, lineage, placeTrail } from './v4/domain.js';
import { hudRows as livingRows, floorAt } from './v4/living.js';
import { goalText, huntHereText, contractReady } from './v4/guild.js';
import { isV2 } from './v4/contract_terms.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const draftButton = (label, text) => `<button type="button" class="avereth-draft" data-avereth-draft="${attr(text)}" title="Prepare an editable message; nothing is sent">${esc(label)}</button>`;
const list = (xs, none = '—') => (xs.length ? xs.join(' · ') : none);

// Patch 10A: consistent, non-repeating location names in expanded and collapsed HUD.
function locationLabels(state, content) {
    // User29 P28: a V4 place reads as its lineage (realm · Umland or settlement · place), not the realm as a "location"
    const trail = placeTrail(state, state.scene?.at, { realm: true });
    if (trail.length) {
        const brief = placeTrail(state, state.scene.at);
        const spot = String(state.scene.place || '').trim();
        // the spot only where it adds a word: "Adventurers' Guild hall, Ashbridge" or "Warrens › part 2" repeat the chain
        const told = (x) => trail.some((part) => normText(part) === normText(x));
        const detail = spot && !told(spot) && !spot.split(/\s*[,›·]\s*/).every(told) ? ` — ${spot}` : '';
        return { full: `${trail.join(' · ')}${detail}`, brief: `${brief.join(' · ')}${detail}` };
    }
    const loc = state.entities[state.scene.location] || content.locations.get(state.scene.location) || state.places?.[state.scene.location];
    const name = loc?.name || 'unknown';
    const realm = loc?.realm ? content.factions.get(loc.realm)?.name || null : null;
    const parts = [name];
    if (realm && normText(realm) !== normText(name)) parts.push(realm);
    const spot = String(state.scene.place || '').trim();
    const detail = spot && !parts.some((part) => normText(part) === normText(spot)) ? ` — ${spot}` : '';
    return { full: `${parts.join(', ')}${detail}`, brief: `${name}${detail}` };
}

/** Current canonical room mapping, including the established level-1 fallback. */
function dungeonLevel(state) {
    const root = trueDungeonOf(state, state.scene.at);
    return root ? (floorAt(state, state.scene.at) === 0 ? 'Dungeon entrance' : `Dungeon level ${floorAt(state, state.scene.at)}`) : '';
}
const awareness = (s, id) => ['aware', 'unaware', 'suspicious'].includes(s.scene.awareness?.[id]) ? s.scene.awareness[id] : 'unknown';

/** Official listings only, with their risk visible and descriptive detail collapsed. No board mutation. */
/**
 * MV-18 (.317): the options of a clarification panel as draft buttons: a click puts the option into his input (the
 * composer-only draft action, src/ui_actions.js), nothing is sent, nothing rolled; he completes or changes his message
 * and sends it himself. Only the last message of the chat shows them (style.css): after a new reply or a swipe they are
 * gone. Returns '' for any other panel.
 */
export function clarifyDrafts(panel) {
    const lines = String(panel || '').split('\n');
    if (!lines.some((l) => l.trim() === '[SYSTEM // CLARIFY]')) return '';
    const options = (lines.find((l) => l.startsWith('Options: ')) || '').slice(9).split(' · ').map((o) => o.trim()).filter(Boolean).slice(0, 8);
    if (!options.length) return '';
    return `<div class="avereth-clarify-options" role="group" aria-label="Answer options">${options.map((o) => draftButton(o, o)).join(' ')}</div>`;
}

export function renderBoardCards(state, content, board) {
    if (!board?.listings?.length || board.failed) return '';
    const quests = board.listings.map(id => state.quests[id]).filter(Boolean);
    if (!quests.length) return '';
    return `<section class="avereth-board" data-board-lines="${quests.length + 1}" aria-label="Official Guild board"><h4>Guild board · ${esc(board.rank)}</h4>${quests.map(q => {
        const duplicate = quests.some(other => other.id !== q.id && normText(other.title) === normText(q.title));
        const details = [q.task || q.desired_end_state, q.client ? `Client: ${q.client}` : '', duplicate ? `Contract: ${q.id}` : ''].filter(Boolean);
        return `<article class="avereth-board-card"><header><strong>${esc(q.title)}</strong><button type="button" data-avereth-quest="${attr(q.id)}">Accept</button></header><div class="avereth-board-meta">${esc(q.rank || board.rank)} · quest level ${esc(q.level)} · reward: ${esc(formatGold(q.payout_gold || 0))}</div><p>${esc(goalText(state, content, q, { board: true, danger: true }).replace(/^ — /, ''))}</p>${details.length ? `<details><summary>Contract details</summary><div>${details.map(esc).join('<br>')}</div></details>` : ''}</article>`;
    }).join('')}</section>`;
}

/** Only show a requested board actually reached at its canonical branch. */
export function boardView(state, content, board) {
    const hall = hallOf(state, state.scene.at);
    return hall && settlementOf(state, hall) === board?.branch ? renderBoardCards(state, content, board) : '';
}

function condition(hp, max) {
    const r = hp / max;
    if (hp <= 0) return 'dead';
    if (r >= 0.99) return 'unhurt';
    if (r >= 0.7) return 'lightly wounded';
    if (r >= 0.4) return 'wounded';
    if (r >= 0.15) return 'badly wounded';
    return 'near death';
}

/** Guild Rank as the Guild established it (fact pc guild_rank), or null for a non-member. */
import { currentGuildRank } from './knowledge.js';
export const guildRankOf = currentGuildRank;

/** Alaric's sheet as rows [label, value] (tests read these; the HTML is only their layout). */
export function characterRows(state, content, {showFreePoints=false} = {}) {
    const e = state.entities.pc;
    const s = e.sheet;
    const dv = deriveCharacter(s, content);
    const cls = s.class ? className(s, content) : 'no Class yet';
    const per = content.rules.progression.xp_to_next_per_level;
    const stats = effectiveStats(s, content);
    const mods = passiveTotals(s, content).cost;
    const skills = Object.entries(s.skills).map(([id, known]) => {
        const sk = skillOf(content, id, state);
        if (!sk) return id;
        const cost = skillCostOf(sk, known, content, mods, true);
        const pp = known.prof >= 5 ? 'max' : `${known.pp || 0}/${promotionPp(content, sk, state)} PP`;
        const effects = effectsNow(content, sk, stats, known.prof, rulesetOf(state));
        const bits = [`${sk.name} P${known.prof} (${pp})`, `Rank ${sk.rank || '—'}`,
            cost ? `${cost.amount} ${cost.resource.toUpperCase()}` : 'free'];
        if (skillRequirements(sk)) bits.push('Requires ' + skillRequirements(sk));
        if (sk.ammo) bits.push(`${sk.ammo.qty} ${content.items.get(sk.ammo.item)?.name || sk.ammo.item} with bow`);
        if (sk.range) bits.push([sk.range.band, sk.range.area].filter(Boolean).join(' '));
        if (sk.attack) bits.push(`Raw Power ${rawPowerText(sk, stats, dv)}`);
        if (effects.length) {
            const extra = effectShort({ effects: sk.effects.filter(e => ['reposition', 'next_attack_buff', 'incoming_damage_reduction', 'damage_reduction_next'].includes(e.kind)) });
            if (extra) effects.push(extra);
        }
        const effect = effects.join(', ') || effectShort(sk) || sk.effect_text;
        if (effect && !/^none[.]?$/i.test(effect)) bits.push(effect);
        return bits.join(' · ');
    });
    const weapon = weaponAttackOf(s, content, rulesetOf(state)); // Patch 9A: his weapon's own attack, no learned Skill
    if (weapon) skills.push(`${weapon.skill.name} (weapon)`);
    const equip = Object.values(s.equipment || {}).map((r) => (typeof r === 'string' ? content.items.get(r)?.name || r : r.name));
    const inv = Object.entries(s.inventory || {}).map(([k, q]) => `${itemLabel(state, content, k)}${q > 1 ? ` ×${q}` : ''}`);
    const quests = Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active' || q.status === 'offered')
        .map((q) => `${q.title} (${[q.status, q.status === 'active' && isV2(q) && contractReady(state, content, q, { c: true }).ok ? 'READY for turn-in' : null, q.rank, q.giver ? playerLabel(state, q.giver) : null, q.reward ? `reward ${q.reward}` : null].filter(Boolean).join(' · ')})`);
    // Patch 10A.3: keep the expanded sheet scannable as a campaign accumulates gear and contracts.
    const brief = (items, limit, command) => `${list(items.slice(0, limit))}${items.length > limit ? ` · +${items.length - limit} more (${command})` : ''}`;
    const fx = state.encounter?.combatants?.pc?.current?.effects || [];
    return [
        ['Level', `${s.level} ${cls} · Power Rank ${dv.rank} · Guild Rank ${guildRankOf(state) || '— (not registered)'}${e.status === 'dead' ? ' · DEAD' : ''}`],
        ['Resources', `HP ${s.hp}/${dv.maxHp} (${condition(s.hp, dv.maxHp)}) · MP ${s.mp}/${dv.maxMp} · STA ${s.sta}/${dv.maxSta} · XP ${s.xp}/${s.level * per}`],
        ['Stats', `${statsText(s, content, ' · ')}${s.free_points || showFreePoints ? ` · Free Stat Points ${s.free_points ?? 0}` : ''}`],
        ['Combat', `ATK ${dv.atk} · MATK ${dv.matk} · DEF ${dv.def} · MDEF ${dv.mdef} · Initiative ${dv.init}`],
        ['Skills', skills.join('\n') || '—'],
        // Patch 9C-2c: his Passive slots, and a development offered to him (not his yet)
        ...((passivesOf(s).length || passiveOffers(state).length)
            ? [['Passives', `${passivesOf(s).length}/${passiveSlots(content)}${passivesOf(s).length ? ` · ${passivesOf(s).map((p) => `${p.name}${p.quality ? ` (${QUALITY_TEXT[p.quality]})` : ''}`).join(' · ')}` : ''}${passiveOffers(state).length ? ` · offered: ${passiveOffers(state).map((d) => d.passive.name).join(', ')} (#passives)` : ''}`]] : []),
        ['Equipped', list(equip)],
        ['Carried', brief(inv, 8, '#bag')],
        ['Coin', formatGold(s.gold)],
        ['Quests', brief(quests, 3, '#quests')],
        ['Effects', list(fx.map((x) => x.name))],
    ];
}

/** Where and when, who is here, the fight, the open threads: as rows [label, value]. Only player-knowable things. */
export function worldRows(state, content) {
    const location = locationLabels(state, content);
    const status = statusOf(state, state.scene.location);
    const rows = [
        ['Time', formatClock(state.clock.minute)],
        ['Location', `${location.full}${status !== 'exists' && status !== 'alive' ? ` (${String(status).toUpperCase()})` : ''}`],
    ];
    const local = lineage(state, state.scene.at).map(id => state.places[id]);
    const area = local.find(place => place.encounter_levels);
    if (area) rows.push(['Known danger', `${area.name}: L${area.encounter_levels.join('–')}`]);
    // Arch-Paket 3 (§13.4.5): the populations of the area he is in
    for (const p of populationsAround(state, state.scene.at)) {
        const seen = state.scene.present.filter(id => visibleToPc(state,id) && populationOf(state, state.entities[id])?.key === p.key && statusOf(state, id) !== 'dead');
        const contract = Object.values(state.quests).some(q => questVisible(state,q) && q.hunt?.area === p.area && q.hunt.species === p.species);
        if (seen.length || contract) rows.push(['Known population', `${p.species}${contract ? ' · L'+p.levels.join('–') : ''}${seen.length ? ' · visible '+seen.length : ''}`]);
    }
    // T7 (Mechanikrunde, ENT-418–420): the animals here an active hunt of his counts, and those of its family it does not
    for (const q of Object.values(state.quests).filter(q => q.status === 'active' && q.hunt?.area && (q.taker || 'pc') === 'pc' && questVisible(state, q))) {
        const line = huntHereText({ ...state, scene: { ...state.scene, present: visiblePeople(state) } }, content, q);
        if (line) rows.push(['Hunt', line]);
    }
    const weather = truth(state, state.scene.location, 'weather').find(f => visibleFact(state, f));
    if (weather) rows.push(['Weather', weather.o]);
    // Patch 7: in a dungeon, the ways from here he knows (never a hidden one); the whole of it is #map
    // review of Patch 7: a true Dungeon as he knows it (Rank, theme; nothing hidden from him)
    const real = trueDungeonOf(state, state.scene.at);
    const classed = real ? dungeonText(state, real) : null;
    if (real) rows.push(['Dungeon level', dungeonLevel(state)]);
    const living = livingRows(state);
    rows.push(...living.filter(([label]) => label === 'Dungeon cycle'));
    if (classed) rows.push(['Dungeon', `${state.places[real].name} — ${classed.replace(/^a Dungeon: /, '')}`]);
    if (dungeonOf(state, state.scene.at)) rows.push(['Exits', list(exitsFrom(state, state.scene.at).map((e) => exitText(state, e, { ids: false })), 'none known yet (#map)')]);
    // Patch 8: a Living Dungeon's levels as he knows them, its cycle and how many are inside (src/v4/living.js)
    rows.push(...living.filter(([label]) => label !== 'Dungeon cycle'));
    const enc = state.encounter;
    // in a fight everyone by the target label the combat panel shows (Cellar Rat A), else as the player knows them
    // Runtime V4 shows the stable scene handle before a fight (Wolf A); V3 as the player knows them
    const label = (id) => knownHandle(state, content, id);
    const present = visiblePeople(state).map((id) => {
        const e = state.entities[id];
        const c = enc?.combatants?.[id];
        const role = e.kind === 'npc' ? knownRole(state, id) : null;
        // Patch 8.4.2: the dead lie where they fell, at no range band and in no cover (no fighting target)
        const dead = statusOf(state, id) === 'dead';
        const band = dead ? null : c?.current?.band || state.scene.positions[id]?.band;
        const cover = c?.current?.cover || state.scene.positions[id]?.cover;
        const bits = [role, dead ? 'dead' : c ? `HP ${c.current.hp}/${c.fixed.max_hp}` : null, band ? `${band}${cover && cover !== 'none' ? `, ${cover} cover` : ''}` : null].filter(Boolean);
        return `${label(id)}${bits.length ? ` (${bits.join(', ')})` : ''}${!dead && (band || state.scene.awareness?.[id]) ? ` [awareness: ${awareness(state, id)}]` : ''}`;
    });
    rows.push(['Present', list(present, 'nobody besides Alaric')]);
    const ground = Object.values(state.objects || {}).filter(o => visibleGround(state, o));
    if (ground.length) rows.push(['On the ground', ground.map(o => `${o.name}${o.qty > 1 ? ` ×${o.qty}` : ''}${o.unit ? ` ${o.unit}` : ''} ${ground.some(x => x !== o && x.name === o.name) ? ` (${o.id})` : ''}`).join(' · ') + ' — take by name; nothing collected automatically']);
    if (enc) {
        const current = enc.round === 0 ? 'starting' : `Round ${enc.round}, ${visibleToPc(state,enc.current)?label(enc.current):'…'} to act`;
        rows.push(['Combat', `${current} · Turn order ${enc.order.filter(id=>visibleToPc(state,id)).map(label).join(' › ')}`]);
    } else if (state.pending_combat?.some(p => visibleToPc(state, p.by))) {
        rows.push(['Combat', `${state.pending_combat.filter(p => visibleToPc(state, p.by)).map(p => label(p.by)).join(', ')} committed to attack`]);
    }
    const quests = Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active').map((q) => `${q.title}${q.kind === 'guild_contract' ? goalText(state, content, q, { danger: true }) : ''}`);
    if (quests.length) rows.push(['Active quests', `${list(quests.slice(0, 3))}${quests.length > 3 ? ` · +${quests.length - 3} more (#quests)` : ''}`]);
    // Patch 2: his goals; the hints of this place; a few lasting leads. Everything else is in #journal
    const goals = goalLines(state, { max: 3, ids: false }).map((g) => `${g.status === 'paused' ? '(paused) ' : ''}${g.text}`);
    if (goals.length) {
        const total = Object.values(state.intents || {}).filter((i) => i.status === 'active' || i.status === 'paused').length;
        rows.push(['Goals', `${list(goals)}${total > goals.length ? ` · +${total - goals.length} more (#journal)` : ''}`]);
    }
    const current = currentThreads(state);
    const deadlines = current.filter((t) => t.kind === 'deadline').map((t) => t.text);
    if (deadlines.length) rows.push(['Deadlines', list(deadlines)]);
    const here = current.filter((t) => t.kind !== 'deadline' && threadHere(state, t)).slice(0, 3);
    if (here.length) rows.push(['Here', list(here.map((t) => `${t.text} (${t.kind})`))]);
    const leads = current.filter((t) => t.kind !== 'deadline' && !here.includes(t) && !LOCAL_KINDS.has(t.kind)).slice(0, 3);
    if (leads.length) rows.push(['Leads', list(leads.map((t) => `${t.text} (${t.kind})`))]);
    const more = Object.values(state.threads).length - here.length - leads.length - deadlines.length;
    if (more > 0) rows.push(['Journal', `${more} more (older or settled): #journal`]);
    // world events Alaric can know where he stands: the hard facts about this place (a burned bridge, a sealed gate)
    const known = currentFacts(state, f => f.hard && visibleFact(state, f) && (f.s === state.scene.at || f.s === state.scene.location)
        && visibleToPc(state, f.o) && !state.features?.[f.o]?.hidden && !state.objects?.[f.o]?.hidden
        && (!state.places?.[f.o] || knownPlace(state, f.o))).slice(-3)
        .map(f => propText(state, f, content, id => state.entities[id] ? knownHandle(state, content, id) : anyLabel(state, content, id)));
    if (known.length) rows.push(['Known here', list(known)]);
    return rows;
}

function panel(title, summary, rows, open, extra = '') {
    const body = rows.map(([k, v]) => `<b>${esc(k)}</b>: ${esc(v).replaceAll('\n', '<br>')}`).join('<br>');
    return `<details class="avereth-hud"${open ? ' open' : ''}><summary>${esc(title)} — ${esc(summary)}</summary><div class="avereth-hud-body">${body}${extra}</div></details>`;
}

function groundItems(state) {
    const objects = Object.values(state.objects || {}).filter(o => visibleGround(state, o));
    if (!objects.length) return '';
    return `<section class="avereth-ground"><b>On the ground</b><ul>${objects.map(o => {
        const duplicate = objects.some(other => other.id !== o.id && normText(other.name) === normText(o.name));
        const ref = duplicate ? ` (object ${o.id})` : '';
        return `<li class="avereth-ground-item"><span>${esc(o.name)}${o.qty > 1 ? ` ×${o.qty}` : ''}${o.unit ? ` ${esc(o.unit)}` : ''}${duplicate ? ` (${esc(o.id)})` : ''}</span>${draftButton('✎ Take', `I take "${o.name}"${ref} from the ground.`)}</li>`;
    }).join('')}</ul></section>`;
}

/** Patch 9A: a skill's kind in the combat HUD: it attacks; else a defense ("Defensive", also "Defensive / Utility"); else a utility. */
function skillKind(skill) {
    if (skill.attack) return 'attack';
    return /Defensive/.test(skill.category || '') ? 'defense' : 'utility';
}

/** What an action costs him now (its Proficiency's cost factor), or null. */
function skillCostOf(skill, known, content, mods = null, meaningfulMastery = false) {
    if (!skill.cost || !skill.cost.amount) return null;
    // Patch 9B-2: the cost the fight books, his Passives' reductions too
    return { resource: skill.cost.resource, amount: skillCostAmount(content, skill, known?.prof || 1, mods, meaningfulMastery) };
}

/** A few words of what a defense or utility does (from its effects; the full text is #skill). */
function effectShort(skill) {
    const until = (e) => (/next_turn/.test(e.until || '') ? ' till his next turn' : '');
    const words = (skill.effects || []).map((e) => {
        switch (e.kind) {
            case 'temp_def': return `+DEF${until(e)}`;
            case 'temp_mdef': return `+MDEF${until(e)}`;
            case 'barrier': return `barrier${until(e)}`;
            case 'incoming_damage_reduction': case 'damage_reduction_next': return `−${e.pct}% damage taken${until(e)}`;
            case 'reposition': return `move ${e.bands || 1} band`;
            case 'next_attack_buff': return `next ${e.scope === 'ranged' ? 'ranged ' : ''}attack +${e.power_pct}%`;
            // Patch 9B-2
            case 'heal': return 'restores HP';
            case 'restore': return `restores ${e.resource.toUpperCase()}`;
            default: return null;
        }
    }).filter(Boolean);
    return words.join(', ') || null;
}

/**
 * .279 (K4.1, User22 R5/U4; GPT-279-06): the combat line, a passive position overview. A thin track with its seven
 * points (each with its band to Alaric), a small marker per figure in its side's colour and shape with its name under
 * the point, several figures on one point side by side, a faint hollow ring where one stood before it moved since his
 * last action. No buttons and no HP: choosing stays with the table and the skill row; the action composer only
 * highlights the chosen target's marker (data-line-id) and shades the points the chosen attack reaches
 * (data-line-reach, data-line-range), and writes the band to the chosen target into the table (data-line-bands). All
 * values come from src/ui/model/combat_line.js (enc.line.x, lineBand); nothing here measures a distance.
 */
function combatLineHtml(line) {
    const attr = (v) => esc(v).replace(/"/g, '&quot;');
    const side = (f) => (f.side === 'pc' ? 'pc' : f.side === 'hostile' ? 'hostile' : f.side === 'ally' ? 'ally' : 'other');
    const tip = (f) => (f.side === 'pc' ? 'Alaric' : `${f.label} · ${f.toPc} from Alaric · x ${f.x}${f.moveOnly ? ' · moved without attacking' : ''}`);
    const dot = (f) => `<span class="avereth-line-dot avereth-line-${side(f)}" data-line-id="${attr(f.id)}" title="${attr(tip(f))}"></span>`;
    const ghost = (f) => `<span class="avereth-line-dot avereth-line-ghost avereth-line-${side(f)}" title="${attr(`${f.label} stood here before moving`)}"></span>`;
    const name = (f) => `<span class="avereth-line-name avereth-line-${side(f)}" data-line-id="${attr(f.id)}" title="${attr(tip(f))}">${esc(f.label)}</span>`;
    const points = line.cells.map((c) => {
        const here = line.figures.filter((f) => f.x === c.x);
        const field=line.field?.edge===c.x+0.5 ? line.field : null;
        const marker=field ? `<strong title="${attr(field.hint)}">${field.active?'↔ ':''}${esc(field.label)}</strong>` : '';
        const was = line.figures.filter((f) => f.before === c.x);
        return `<div class="avereth-line-point${here.length > 1 ? ' avereth-line-stack' : ''}" data-line-reach="${bandRank(c.band)}" title="${attr(`${c.band} from Alaric`)}"><span class="avereth-line-band">${esc(c.band)}</span><span class="avereth-line-dots">${here.map(dot).join('')}${was.map(ghost).join('')}</span>${here.length ? `<span class="avereth-line-names">${here.map(name).join('')}</span>` : ''}</div>${marker}`;
    }).join('');
    const moves = line.moved.map((m) => `${esc(m.label)} ${esc(m.from)} → ${esc(m.to)}${m.moveOnly ? ' <span class="avereth-line-moveonly-note">(moved, no attack)</span>' : ''}`).join(' · ');
    return `<div class="avereth-line" data-line-bands="${attr(JSON.stringify(line.bands))}" data-line-range=""><div class="avereth-line-title"><strong>Line</strong> · same point = ENGAGED</div><div class="avereth-line-track">${points}</div>${moves ? `<div class="avereth-line-moves">Since your last action: ${moves}</div>` : ''}</div>`;
}

function combatHud(state, content) {
    const enc = state.encounter;
    if (!enc) return '';
    const pc = enc.combatants.pc;
    const name = (id) => knownHandle(state, content, id);
    const foes = Object.values(enc.combatants)
        .filter((x) => visibleToPc(state,x.id) && x.side === 'hostile' && !x.current.defeated && !x.current.escaped && !x.current.surrendered)
        .sort((a, b) => bandIndex(a.current.band) - bandIndex(b.current.band) || name(a.id).localeCompare(name(b.id)));
    const range = (b) => `<span class="avereth-range avereth-range-${String(b || 'unknown').toLowerCase()}">${esc(b || '—')}</span>`;
    // .279 (K4.1, variant D): under the band to Alaric the composer names the band to the chosen target (data-line-of)
    const toTarget = (id) => (enc.line ? `<small class="avereth-line-to" data-line-of="${esc(id)}"></small>` : '');
    const alerts=visiblePatterns(state);
    const cue=id=>{
        const text=alerts.find(p=>p.actor===id)?.cue || swarmCue(enc.combatants[id]);
        return text ? '<small role="status">'+esc(text)+'</small>' : '';
    };
    const rows = foes.map((x) => `<div class="avereth-combat-row"><span class="avereth-combat-name"><button type="button" data-avereth-select-target="${esc(x.id)}">${esc(name(x.id))}</button>${cue(x.id)}</span><span class="avereth-combat-hp">${x.current.hp}/${x.fixed.max_hp}</span><span class="avereth-combat-range">${range(x.current.band)}${toTarget(x.id)}</span><span class="avereth-combat-cover">${esc(x.current.cover && x.current.cover !== 'none' ? x.current.cover : '—')}<small class="avereth-awareness">${esc(awareness(state, x.id))}</small></span></div>`).join('');
    // Patch 10A: non-hostile combatants already in Initiative also deserve a row.
    // This is presentation-only: it never creates an ally or changes the encounter.
    const othersInFight = Object.values(enc.combatants)
        .filter((x) => x.id !== 'pc' && visibleToPc(state,x.id) && x.side !== 'hostile' && !x.current.defeated && !x.current.escaped && !x.current.surrendered)
        .sort((a, b) => bandIndex(a.current.band) - bandIndex(b.current.band) || name(a.id).localeCompare(name(b.id)));
    const otherRows = othersInFight.map((x) => `<div class="avereth-combat-row avereth-combat-other-row"><span class="avereth-combat-name"><button type="button" data-avereth-select-target="${esc(x.id)}">${esc(name(x.id))}</button>${cue(x.id)}</span><span class="avereth-combat-hp">${x.current.hp}/${x.fixed.max_hp}</span><span class="avereth-combat-range">${range(x.current.band)}${toTarget(x.id)}</span><span class="avereth-combat-cover">${esc(x.current.cover && x.current.cover !== 'none' ? x.current.cover : '—')}<small class="avereth-awareness">${esc(awareness(state, x.id))}</small></span></div>`).join('');
    // Keep tactical context the player can already see even when those actors have not formally joined the encounter yet.
    // This is display-only: it never makes a bystander hostile or inserts them into Initiative.
    const visible = (state.scene?.present || []).filter((id) => id !== 'pc' && visibleToPc(state,id) && state.entities?.[id] && !enc.combatants[id] && statusOf(state, id) !== 'dead')
        .map((id) => ({ id, band: state.scene.positions?.[id]?.band || null, cover: state.scene.positions?.[id]?.cover || 'none' }))
        .filter((x) => x.band)
        .sort((a, b) => bandIndex(a.band) - bandIndex(b.band) || knownHandle(state, content, a.id).localeCompare(knownHandle(state, content, b.id)));
    // .277 (User21 R2-06): one he could attack (attackTargetHere: here, alive, no companion of his) can be chosen as the
    // target like the fighters; choosing marks it only, as in "Kampf beginnen": the attack is his to send (the engine
    // then checks reach and lets it enter the fight), nothing makes it hostile or a fighter before that
    const pick = (id) => attackTargetHere(state, id) && !(state.party?.members?.[id] && state.party.members[id].mode !== 'left');
    const visibleRows = visible.map((x) => `<div class="avereth-combat-row avereth-combat-visible-row"><span class="avereth-combat-name">${pick(x.id) ? `<button type="button" data-avereth-select-target="${esc(x.id)}">${esc(knownHandle(state, content, x.id))}</button>` : esc(knownHandle(state, content, x.id))}</span><span class="avereth-combat-hp">—</span><span class="avereth-combat-range">${range(x.band)}</span><span class="avereth-combat-cover">${esc(x.cover && x.cover !== 'none' ? x.cover : '—')}<small class="avereth-awareness">${esc(awareness(state, x.id))}</small></span></div>`).join('');
    const order = enc.order.filter((id) => visibleToPc(state,id) && enc.combatants[id] && !enc.combatants[id].current.defeated && !enc.combatants[id].current.escaped && !enc.combatants[id].current.surrendered)
        .map((id) => id === enc.current ? `<strong>${esc(name(id))}</strong>` : esc(name(id))).join(' <span class="avereth-turn-arrow">›</span> ');
    // Patch 9A: every action he has in this fight (his Skills and his weapon's attack), by kind: attacks with reach and
    // cost, defenses and utilities with cost and a short effect; one he cannot pay now stays listed, marked
    const known = Object.entries(pc.fixed.actions || {}).map(([sid, v]) => [skillOf(content, sid, state), v]).filter(([s]) => s);
    const skillRow = (kind) => known.filter(([s]) => skillKind(s) === kind).map(([s, v]) => {
        const cost = skillCostOf(s, v, content, pc.fixed.passive?.cost, true);
        const need = weaponNeed(s, pc.fixed.weapon_family, pc.fixed.offhand);
        const short = cost && Number(pc.current[cost.resource] ?? 0) < cost.amount ? cost.resource.toUpperCase()
            : s.ammo && pc.fixed.weapon_family === 'bow' && (pc.current.ammo?.[s.ammo.item] || 0) < s.ammo.qty ? 'arrows' : null;
        const bits = [cost ? `${cost.amount} ${cost.resource.toUpperCase()}` : null, s.ammo && pc.fixed.weapon_family === 'bow' ? `${s.ammo.qty} arrow` : null, kind === 'attack' ? null : effectShort(s)].filter(Boolean).join(', ');
        const reach = kind === 'attack' ? ` <span class="avereth-skill-range">${range(s.range?.band)}${(s.effects || []).some((e) => e.kind === 'area') ? ' AoE' : ''}</span>` : '';
        const reachMark = kind === 'attack' && bandRank(s.range?.band) >= 0 ? ` data-avereth-skill-reach="${bandRank(s.range.band)}"` : '';
        return `<span class="avereth-skill${need || short ? ' avereth-skill-unusable' : ''}"><button type="button" data-avereth-select-skill="${esc(s.id)}"${reachMark}>${esc(s.name)}</button>${reach}${bits ? ` <span class="avereth-skill-cost">(${esc(bits)})</span>` : ''}${need || short ? ` <span class="avereth-skill-short">${need ? "needs " + esc(need) : "not enough " + esc(short)}</span>` : ''}</span>`;
    }).join(' · ');
    const attacks = skillRow('attack');
    const defenses = skillRow('defense');
    const utilities = skillRow('utility');
    const current = enc.current === 'pc' ? "Alaric's turn" : `${visibleToPc(state,enc.current)?name(enc.current):'…'} to act`;
    const arrows = Object.values(pc.current.ammo || {}).reduce((a, n) => a + n, 0);
    const arrowText = arrows || state.entities.pc?.sheet?.equipment?.quiver ? ` · Arrows ${arrows}` : '';
    const line = combatLine(state, name);
    const lineHtml = line ? `${combatLineHtml(line)}\n` : '';
    const firstStrike = enc.first_strike && !enc.ambush && state.last?.outcome?.started && state.last.outcome.records?.some(r => r.actor === 'pc' && r.kind === 'attack' && r.round === 0);
    return `<details class="avereth-hud avereth-combat-hud" open><summary>⚔ COMBAT · Round ${enc.round} · ${esc(current)}${dungeonLevel(state) ? ` · ${esc(dungeonLevel(state))}` : ''}</summary><div class="avereth-combat-body">
<div class="avereth-combat-resources"><strong>Alaric</strong> · HP ${pc.current.hp}/${pc.fixed.max_hp} · MP ${pc.current.mp}/${pc.fixed.max_mp} · STA ${pc.current.sta}/${pc.fixed.max_sta}${arrowText}</div>
${lineHtml}<div class="avereth-combat-table"><div class="avereth-combat-row avereth-combat-head"><span>Target</span><span>HP</span><span>Range</span><span>Cover / awareness</span></div>${rows || '<div class="avereth-combat-empty">No active enemies</div>'}${otherRows ? `<div class="avereth-combat-subhead">Other combatants · not hostile</div>${otherRows}` : ''}${visibleRows ? `<div class="avereth-combat-subhead">Visible · not in the fight yet</div>${visibleRows}` : ''}</div>
<div class="avereth-combat-meta"><strong>Turn order</strong> · ${order}</div>
${firstStrike ? '<details class="avereth-combat-help"><summary>First Strike explained</summary>Your opening attack used your action of round 1. A faster opponent can act twice before your next action: once in round 1 and again early in round 2. A true ambush is a separate opening; awareness alone does not grant one.</details>' : ''}
<div class="avereth-combat-meta"><strong>Attack</strong> · ${attacks || '—'}</div>
${defenses ? `<div class="avereth-combat-meta"><strong>Defense</strong> · ${defenses}</div>\n` : ''}${utilities ? `<div class="avereth-combat-meta"><strong>Utility</strong> · ${utilities}</div>\n` : ''}</div></details>`;
}

/**
 * The HUD shown under a reply: the Character panel and the World panel. mode: 'closed' (folded, the summary line
 * shows the essentials), 'open', or 'off' (''). Empty before the campaign has a character.
 */
export function targetChoices(state, content, candidates, sourceIndex) {
    return '<div class="avereth-target-choices">' + candidates.filter(id => visibleToPc(state,id) && state.scene.present.includes(id) && statusOf(state,id) !== 'dead').map(id =>
        `<button type="button" data-avereth-target-choice="${esc(id).replaceAll('"','&quot;')}" data-source="${sourceIndex}">${esc(knownHandle(state,content,id))}</button>`
    ).join(' ') + '</div>';
}

/**
 * .280 (Fable U1): the HUD mode a reply is drawn in. Without "Altes Charakter- und Party-HUD" (settings.legacyHud) the
 * old character panel and party line are not built at all ("+world": the World panel and the fight's panel only);
 * replies stored before keep theirs, hidden by the style as before, and turning the setting on draws them again from
 * the next reply on.
 */
export const hudMode = (settings = {}) => (settings.legacyHud === true || settings.hud === 'off' ? settings.hud || 'closed' : `${settings.hud || 'closed'}+world`);

export function renderHud(state, content, mode = 'closed', options = {}) {
    const worldOnly = typeof mode === 'string' && mode.endsWith('+world');
    if (worldOnly) mode = mode.slice(0, -'+world'.length);
    if (mode === 'off' || !state.meta?.started || !state.entities.pc?.sheet) return '';
    const crew = worldOnly ? [] : partyView(state,content,true);
    const party = crew.length ? '<div class="avereth-party">Party · '+crew.map(esc).join(' · ')+'</div>' : '';
    if (state.encounter) return combatHud(state, content)+party;
    const s = state.entities.pc.sheet;
    const dv = deriveCharacter(s, content);
    const open = mode === 'open';
    const cls = s.class ? className(s, content) : 'no Class';
    const location = locationLabels(state, content);
    const others = state.scene.present.filter((id) => id !== 'pc' && visibleToPc(state,id) && state.entities[id] && statusOf(state, id) !== 'dead').length;
    const charSummary = `L${s.level} ${cls} · HP ${s.hp}/${dv.maxHp} · MP ${s.mp}/${dv.maxMp} · STA ${s.sta}/${dv.maxSta} · ${formatGold(s.gold)}`;
    const rows = characterRows(state, content, options);
    const previews = rows.find(([label]) => label === 'Skills')[1].split('\n');
    const worldSummary = `${formatClock(state.clock.minute).split(' (')[0]} · ${location.brief}${dungeonLevel(state) ? ` · ${dungeonLevel(state)}` : ''}${others ? ` · ${others} present` : ''}`;
    return [
        ...(worldOnly ? [] : [panel(state.entities.pc.name || 'Alaric', charSummary, rows.filter(([label]) => label !== 'Skills'), open,
            '<div><b>Skills</b>' + Object.keys(s.skills).map((id, index) =>
                `<details class="avereth-skill-detail"><summary>${esc(previews[index])}</summary><pre>${esc(skillDetails(state,content,id))}</pre></details>`
            ).join('') + previews.slice(Object.keys(s.skills).length).map(esc).join(' · ') + skillOfferLines(state,content).map(line=>`<div>${esc(line)}</div>`).join('') + '</div>')]),
        panel('World', worldSummary, worldRows(state, content).filter(([label]) => label !== 'On the ground'), open, groundItems(state)),
    ].join('\n')+party;
}
