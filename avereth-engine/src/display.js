import { encounterArea } from './v4/domain.js';
import { endPanelLine } from './v4/turn_end.js';
import { trueDungeonOf } from './v4/dungeon.js';
import { offerAvailability } from './v4/trade.js';
import { openCard } from './v4/native_pay.js';
// What the player sees of the mechanics: a System block at the top of a reply, rendered from the engine's own records,
// so the numbers on screen are exactly the numbers that were rolled and applied (Initiative, Turn order, every roll,
// HP before - damage = HP after, everyone's HP and distance, Alaric's resources, checks, and what the reply changed:
// coin, items, quests, XP, rest). host.js shows it through SillyTavern's extra.display_text: display only; the prompt
// keeps the plain reply (the model already gets these numbers in the engine block, and a numbers block in the chat
// history would invite it to write its own).
import { playerLabel, truth } from './knowledge.js';
import { deriveCharacter } from './derived.js';
import { formatGold } from './economy.js';
import { bandIndex, itemLabel } from './util.js';
import { damagePreview, combatTargets, targetLabel, partialCoverAt, distance } from './combat.js';
import { sceneHandle, tacticalHere, sideOf, sellerHandle } from './v4/scene_handles.js';
import { livingOf, gateCard, floorAt, entryGroup } from './v4/living.js';
import { masteryChange } from './proficiency_display.js';
import { skillOf } from './content.js';
import { promotion, SLIP_READY, slipId, engineCountText } from './v4/guild.js';
import { isV2 } from './v4/contract_terms.js';
import { offerCard } from './v4/items.js';
import { hintPanelLines } from './v4/reply_hints.js';
import { shownRejections } from './v4/rejection_visibility.js';

const sys = (text) => `\`${text}\``;
// a combatant by its target label (from the board of that step, which outlives the fight), anyone else as the player knows them
const namer = (state, board) => (id) => board?.labels?.[id] || targetLabel(state, id, (x) => playerLabel(state, x));
const targetsText = (targets) => `COMBAT TARGETS — ${targets.map((x) => `${x.label} [${x.band}${x.cover && x.cover !== 'none' ? `, ${x.cover} cover` : ''}]`).join(' · ')}`;

/**
 * The System block for the reply to this player turn ('' when nothing was resolved).
 * @param {object} state state after the player's turn (its outcome is state.last.outcome)
 * @param {object} [narratorCheck] a Core #7 check the reply resolved with the CHECK DIE (as the engine recomputed it)
 * @param {object} [reply] the processed reply (engine.narratorReply): its events and state, and the fight its report
 *   opened (Initiative, Turn order and HP are shown before anyone acts)
 */
export function turnPanel(state, content, narratorCheck = null, reply = null) {
    const o = state.last?.outcome;
    const lines = [];
    // a combat step in which nothing happened is not shown when the reply's own fight lines follow (someone joined)
    const idle = o?.kind === 'combat' && !o.records?.length && !o.note && !o.illegal && !o.started && !o.ended && !o.approach;
    if (o?.kind === 'combat' && !(idle && reply?.opened)) lines.push(...combatLines(state, content, o));
    if (o?.kind === 'check' && o.check) lines.push(checkLine(o.check));
    if (o?.kind === 'note' && o.notice) lines.push(sys(o.notice));
    lines.push(...planLines(o));
    if (narratorCheck) lines.push(sys(`CHECK — ${narratorCheck.what}: ${narratorCheck.chance}% · d100 ${narratorCheck.roll} → ${narratorCheck.success ? 'SUCCESS' : 'FAILURE'}`));
    // what the report changed; the fight it opened shows its own steps and HP below
    if (reply?.events && reply.state) lines.push(...changeLines(state, reply.state, content, reply.opened ? reply.events.slice(0, reply.opened.from) : reply.events));
    if (reply?.opened && reply.state) lines.push(...openedLines(reply.state, content, reply.opened));
    // Test 5 run: six replies without a report left place, people and the quest behind the story, unseen by the player
    // (never the tag itself in display text: the streaming regex hides everything from "<avereth>" on, the HUD included)
    // Test 5 run 2: the missing report is asked for separately (host.js reportRequest) while the player reads
    const secs = reply?.recovery?.ms ? ` (${(reply.recovery.ms / 1000).toFixed(1)} s)` : '';
    if (reply && reply.report_error) {
        const why = reply.report_error === 'no <avereth> report' ? '' : ` (${String(reply.report_error).replace(/[<>]/g, '')})`;
        if (reply.recovery === 'pending') lines.push(sys(`NO FACT REPORT${why}: asking for it separately, the HUD follows in a moment.`));
        else if (reply.recovery?.late) lines.push(sys(`NO FACT REPORT${why}, and the separate request came too late${secs}: the next turn had started without it. Nothing this reply established was recorded; the next report may add it.`));
        else lines.push(sys(`NO FACT REPORT${why}${reply.recovery?.failed ? `, and the separate request brought none${secs}` : ''}: nothing this reply established was recorded, the HUD may lag behind the story. Swipe to retry, or go on: the next report may add it.`));
    } else if (reply?.recovery?.from && reply.recovery.from !== 'attackers' && reply.recovery.from !== 'place') {
        lines.push(sys(`REPORT RECOVERED: the reply had no fact report, a separate request supplied it${secs}.`));
    }
    // attackers the report committed without identifying them (delta.js: "rat pack — …"): never one silent combatant
    if (reply?.attackers?.length) {
        const cut = (t) => (t.length > 80 ? `${t.slice(0, 80).replace(/\s+\S*$/, '')} …` : t);
        const who = reply.attackers.map((a) => `"${cut(String(a.by).replace(/[<>]/g, ''))}"`).join(', ');
        if (reply.recovery === 'pending') lines.push(sys(`ATTACKERS NOT IDENTIFIED YET — ${who}: asking for them separately; the fight and its target list follow in a moment.`));
        else lines.push(sys(`ATTACKERS NOT IDENTIFIED — ${who}${reply.recovery?.from === 'attackers' ? `, and the separate request named none${reply.recovery.late ? ' in time' : ''}${secs}` : ''}: they are not in the fight. The next report may introduce them.`));
    } else if (reply?.recovery?.from === 'attackers') lines.push(sys(`ATTACKERS IDENTIFIED: a separate request named them${secs}.`));
    // the city reached from the start without a spot in it (delta.js): where the reply ends is asked for separately
    if (reply?.unplaced) {
        const city = String(reply.unplaced.city).replace(/[<>]/g, '');
        if (reply.recovery === 'pending') lines.push(sys(`PLACE NOT REPORTED YET — the report named ${city}, not the spot Alaric is at: asking for it separately; the HUD follows in a moment.`));
        else lines.push(sys(`PLACE NOT REPORTED — the report named ${city}, not the spot${reply.recovery?.from === 'place' ? `, and the separate request named none${reply.recovery.late ? ' in time' : ''}${secs}` : ''}: Alaric's place is ${city}, and everyone the reply met is listed with him. The next report may name the spot.`));
    } else if (reply?.recovery?.from === 'place') lines.push(sys(`PLACE REPORTED: ${String(reply.state?.scene.place || '').replace(/[<>]/g, '')}, named by a separate request${secs}.`));
    return lines.join('\n');
}

/**
 * The engine's own answer to an attack in a fight whose target is unclear (engine.js playerTurn): a System panel in
 * place of a story turn. Nothing was spent or rolled; the fight waits for the player to name a target by its label.
 */
export function targetQuestion(state, content, intent) {
    const name = namer(state, null);
    const skill = skillOf(content, intent.skill, state)?.name || 'Attack';
    if (!state.encounter) {
        const scene = (state.scene?.present || []).filter((id) => id !== 'pc' && state.entities[id]?.status !== 'dead').map((id) => {
            const e = state.entities[id];
            const pos = state.scene.positions?.[id];
            return { id, label: sceneHandle(state, content, id), band: pos?.band || null, hp: e.profile?.hp ?? e.sheet?.hp ?? null, max: e.profile?.max_hp ?? null };
        });
        const ask = intent.kind === 'ambiguous_target'
            ? `which target — ${intent.candidates.map((id) => sceneHandle(state, content, id)).join(' or ')}?`
            : intent.dead ? `${intent.ref} is already dead; no one else is attacked in its place.`
            : intent.ref ? `"${intent.ref}" is not a valid target in the active scene.` : 'there is no valid target in the active scene.';
        return [
            '[SYSTEM // ATTACK — TARGET NEEDED]',
            `${name('pc')}'s ${skill}: ${ask} Nothing was spent or rolled.`,
            scene.length ? `ACTIVE SCENE — ${scene.map((x) => `${x.label}${x.hp !== null ? ` · HP ${x.hp}/${x.max ?? x.hp}` : ''}${x.band ? ` · ${x.band}` : ''}`).join(' | ')}` : 'ACTIVE SCENE — no targetable actor',
        ].join('\n');
    }
    const targets = combatTargets(state.encounter).filter(t=>visibleToPc(state,t.id));
    const ask = intent.kind === 'ambiguous_target' ? `which target — ${intent.candidates.map(name).join(' or ')}?`
        : intent.dead ? `${intent.ref} is already dead; no one else is attacked in its place.`
        : intent.ref ? `"${intent.ref}" is not a target in this fight.` : 'no target in this fight.';
    return [
        '[SYSTEM // COMBAT — TARGET NEEDED]',
        `${name('pc')}'s ${skill}: ${ask} Nothing was spent or rolled.`,
        targets.length ? targetsText(targets) : 'COMBAT TARGETS — none left',
        targets.length ? `Name one, for example: *${skill} on ${targets[0].label}*` : '',
    ].filter(Boolean).join('\n');
}

/**
 * Coin, items, rest, quests and Quest XP the reply's fact report changed for Alaric, one line each, like a game's
 * loot log: "COIN +30 gold → 78 gold · ear bounty".
 */
function changeLines(before, after, content, events) {
    const out = [];
    const sheet = before.entities.pc?.sheet;
    if (!sheet) return out;
    const inv = { ...sheet.inventory };
    const now = { hp: sheet.hp, mp: sheet.mp, sta: sheet.sta };
    let lvl = sheet.level;
    const dv = deriveCharacter(after.entities.pc.sheet, content);
    const max = { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta };
    const per = content.rules.progression.xp_to_next_per_level;
    const label = (id) => (after.entities[id] ? playerLabel(after, id) : String(id));
    const why = (d) => (d.why ? ` · ${d.why}` : '');
    const QUEST = { offered: 'OFFERED', active: 'ACCEPTED', completed: 'COMPLETED', failed: 'FAILED', abandoned: 'GIVEN UP' };
    for (const [i, e] of events.entries()) {
        const d = e.d || {};
        if (e.t === 'coin.changed' && d.id === 'pc') out.push(sys(`COIN ${d.delta < 0 ? '-' : '+'}${formatGold(Math.abs(d.delta))} → ${formatGold(d.value)}${why(d)}`));
        else if (e.t === 'item.changed' && d.id === 'pc') {
            inv[d.item] = (inv[d.item] || 0) + d.qty;
            out.push(sys(`ITEM ${d.qty < 0 ? '-' : '+'}${Math.abs(d.qty)} ${d.name || itemLabel(after, content, d.item)} → ${Math.max(0, inv[d.item])} carried${why(d)}`));
        } else if (e.t === 'resource.changed' && d.id === 'pc' && now[d.resource] !== undefined) {
            out.push(sys(`${d.resource.toUpperCase()} ${now[d.resource]} + ${d.value - now[d.resource]} = ${d.value}/${max[d.resource]}${why(d)}`));
            now[d.resource] = d.value;
        } else if (e.t === 'quest.set' && d.held) {
            // reported completed, not turned in: the contract stays active until it is (delta.js)
            out.push(sys(d.held === 'turn-in by name' ? `QUEST STILL ACTIVE — ${d.quest.title}: more than one Guild contract is active; one is turned in by its name`
                : `QUEST STILL ACTIVE — ${d.quest.title}: a Guild contract is completed when it is turned in at a Guild front desk`));
        } else if (e.t === 'quest.set' && before.quests[d.quest.id]?.status !== d.quest.status) {
            const tags = [d.quest.rank, d.quest.giver ? label(d.quest.giver) : null].filter(Boolean);
            out.push(sys(`QUEST ${QUEST[d.quest.status] || d.quest.status.toUpperCase()} — ${d.quest.title}${tags.length ? ` (${tags.join(' · ')})` : ''}`));
        } else if (e.t === 'xp.changed' && d.id === 'pc') {
            // the award and where it lands: level-ups that follow it carry the final Level and XP
            let [level, xp] = [lvl, d.xp];
            for (const x of events.slice(i + 1)) {
                if (x.t !== 'level.up') break;
                [level, xp] = [x.d.level, x.d.xp_after];
            }
            out.push(sys(`+${d.amount} XP → XP ${xp}/${level * per}${d.reason ? ` · ${d.reason}` : ''}`));
        } else if (e.t === 'skill.progress' && d.id === 'pc' && /^check:/.test(d.key || '')) {
            // Patch 9B-1: a check of real difficulty with a learned Skill (a fight's progress is told at its end, endLines)
            out.push(sys(progressText(d, after, content)));
        } else if (e.t === 'level.up' && d.id === 'pc') {
            if (d.level === content.rules.ranks.bands.find(x=>x.rank==='E')?.min) {
                const guild = promotion(after,content);
                out.push(sys(`POWER RANK E — E gear and eligible E manuals, stones and instruction are now usable. P5 techniques can develop from qualifying experience. Choose a class at a safe moment (#class). Guild: ${guild.text || guild.reason}.`));
            }
            lvl = d.level;
            out.push(sys(`LEVEL UP → Level ${d.level} (+${d.free_points} free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`));
        } else if (e.t === 'quest.ready' && !isV2(after.quests[d.id])) {
            // a contract v2's READY is told from its goal below (User23 R1)
            const q = after.quests[d.id];
            out.push(sys(`QUEST READY FOR TURN-IN — ${q?.title || d.id}${d.note ? ` · ${d.note}` : ''}`));
        } else if (e.t === 'quest.status' && QUEST[d.to] && d.to !== 'offered') {
            const q = after.quests[d.id];
            out.push(sys(`QUEST ${QUEST[d.to]} — ${q?.title || d.id}${q?.rank ? ` (${q.rank})` : ''}`));
            // 4.3.0-c.6.6.5: the slip of a contract turned in stays with the Guild (src/v4/domain.js)
            const slip = before.objects?.[`obj.slip.${String(d.id).replace(/^quest\./, '')}`];
            if (d.to === 'completed' && slip?.holder?.entity === 'pc' && after.objects?.[slip.id]?.holder?.entity !== 'pc') out.push(sys(`ITEM - ${slip.name} → filed at the Guild desk`));
        } else if (e.t === 'quest.created' && d.quest.status === 'offered') {
            out.push(sys(`QUEST OFFERED — ${d.quest.title}${d.quest.giver ? ` (${label(d.quest.giver)})` : ''}`));
        } else if (e.t === 'guild.registered') {
            out.push(sys(`GUILD — registered, Guild Rank ${d.rank} · Power Rank ${d.power_rank}`));
        } else if (e.t === 'guild.promoted') {
            out.push(sys(`GUILD — promoted to ${d.rank}`));
        } else if (e.t === 'object.created' && d.object.holder?.entity === 'pc') {
            out.push(sys(`ITEM + ${d.object.name}${d.object.qty > 1 || d.object.unit ? ` (${d.object.qty}${d.object.unit ? ` ${d.object.unit}` : ''})` : ''}`));
        } else if (e.t === 'object.moved' && (d.to?.entity === 'pc' || before.objects?.[d.id]?.holder?.entity === 'pc')) {
            const o = after.objects[d.split || d.id] || before.objects?.[d.id];
            out.push(sys(d.to?.entity === 'pc' ? `ITEM + ${o?.name || d.id}` : `ITEM - ${o?.name || d.id} → ${d.to?.entity ? label(d.to.entity) : 'left here'}`));
        } else if (e.t === 'object.added' && after.objects?.[d.id]?.holder?.entity === 'pc') {
            out.push(sys(`ITEM + ${after.objects[d.id].name} ×${d.qty} (now ×${after.objects[d.id].qty})`));
        } else if (e.t === 'object.consumed' && before.objects?.[d.id]?.holder?.entity === 'pc') {
            out.push(sys(`ITEM - ${before.objects[d.id].name}${d.by === 'guild' ? ' → handed in at the desk' : ' (used)'}`));
        } else if (e.t === 'service.granted') {
            out.push(sys(`SERVICE — ${d.what || d.service}${d.by ? ` (${label(d.by)})` : ''}`));
        }
    }
    // User23 R1 (QUEST-01/08): a contract v2 is ready by its goal, and its Guild seal shows that state (guild.js slipMarks:
    // READY, OPEN AGAIN, READY again): READY is told where the seal turns READY, with the story's words where it gave them;
    // never the story's word alone (world.js), a fulfilment without it as well
    // User30 .289 (B1, C30-04): a hunt the engine counts as well, its seal READY by the count; where the story's
    // quest.ready told it above already, not a second time
    for (const e of events.filter((x) => x.t === 'object.marked' && x.d?.by === 'guild' && x.d.mark === SLIP_READY)) {
        const q = Object.values(after.quests || {}).find((x) => (isV2(x) || x.count_rule) && x.kind === 'guild_contract' && x.status === 'active' && slipId(x) === e.d.id);
        if (!q) continue;
        const note = events.findLast((x) => x.t === 'quest.ready' && x.d?.id === q.id)?.d?.note;
        if (!isV2(q) && events.some((x) => x.t === 'quest.ready' && x.d?.id === q.id)) continue;
        out.push(sys(`QUEST READY FOR TURN-IN — ${q.title} · ${isV2(q) ? note || 'its goal is met (the engine\'s check)' : `the engine's count is met (${engineCountText(after, content, q)})`}`));
    }
    return out;
}

const COIN_KIND = { sale: 'SALE COMPLETE', purchase: 'PURCHASE COMPLETE', payout: 'GUILD PAYOUT', paid: 'PAID', received: 'COIN RECEIVED' };
const STATUS_WORD = { resolved: 'booked', authorized: 'allowed', conditional: 'if', pending: 'open', refused: 'refused', clarify: 'unclear' };

/**
 * Runtime V4: what the engine understood of the player's message and how it resolved each command (with the words it
 * rests on), what it did not take as a decision, and what the reply's world changes were (src/v4/runtime.js).
 */
function commandLines(o) {
    const out = [];
    if (o.interp_failed) out.push(sys('INTERPRETER FAILED — nothing Alaric decided could be read; Regenerate tries again.'));
    for (const r of o.resolutions || []) {
        const quote = r.quote ? `"${String(r.quote).replace(/[<>`]/g, '').slice(0, 70)}" → ` : '';
        out.push(sys(`UNDERSTOOD — ${quote}${r.type} (${STATUS_WORD[r.status] || r.status}${r.reason ? `: ${r.reason}` : ''})`));
    }
    // 4.3.0-c.6.6.5: a SEARCH the engine rolled, with its result (live 15.10.2026: the failed hour in the market showed none)
    for (const k of o.search_checks || []) out.push(sys(k.stat === null && !Number.isInteger(k.roll)
        // N10.1 (ENT-446): an ordinary search or hunt is no check; a roll is that of the hidden thing at stake
        ? `${k.hunt ? 'HUNT' : 'SEARCH'} — ${String(k.what).replace(/[<>`]/g, '')} (no roll)`
        : `SEARCH — ${String(k.what).replace(/[<>`]/g, '')} (${k.stat} ${k.actor} vs ${k.opposition}): ${k.chance}% · d100 ${k.roll} → ${(k.hidden_success ?? k.success) ? 'SUCCESS' : 'FAILURE'}`));
    // 4.3.0-c.6.6.6: coin the engine booked this turn, as the loot and the XP are shown (live 18.10.2026: a sale of 280
    // left no trace in the System block); from its coin events only, never from an offer
    for (const k of o.coin || []) {
        out.push(sys(`${COIN_KIND[k.kind] || 'COIN'} · ${k.delta < 0 ? '-' : '+'}${Math.abs(k.delta)} gold${k.why ? ` · ${String(k.why).replace(/[<>`]/g, '').slice(0, 160)}` : ''}`));
        out.push(sys(`COIN: ${k.before} → ${k.after} gold`));
    }
    for (const x of o.dropped || []) out.push(sys(`NOT A DECISION — ${x.quote ? `"${String(x.quote).replace(/[<>`]/g, '').slice(0, 70)}" ` : ''}(${x.type}: ${x.rule})`));
    // prototype C: the time and recovery the engine booked for this turn
    for (const x of o.engine_lines || []) out.push(sys(String(x).replace(/[<>`]/g, '')));
    return out;
}

/**
 * .185 (Z1.1; natural batch 13.11.2026, Rogue T40/T41: the card dec.pay.t38.1 stood only in the narrator's lines, the
 * player never saw "#pay"): every payment card still open where he is, with payee, purpose, amount, wallet and the
 * command that pays exactly it. Read from the state the panel shows (a paid, replaced or lapsed card is no longer in
 * it); the card's rules and #pay are unchanged.
 */
function paymentCardLines(s, content) {
    const t = (x) => String(x).replace(/[<>`]/g, '');
    const coin = s.entities?.pc?.sheet?.gold ?? 0;
    // Mechanikrunde N9 B (ENT-425): the purchase, sale and receipt cards are listed the same way (native_pay.js openCard)
    return (s.decisions || []).filter((d) => openCard(d) && d.turn === s.turn && d.at === s.scene?.at)
        .map((d) => {
            const other = s.entities[d.seller] ? playerLabel(s, d.seller) : d.seller;
            const what = d.what && d.what !== 'a payment' ? t(d.what).slice(0, 80) : null;
            if (d.route === 'sale') return sys(`SALE CARD — NOT SOLD: ${what} to ${t(other)} for ${d.amount_gold} gold · wallet ${coin} gold → ${coin + d.amount_gold} gold · to sell exactly this, send on its own: #pay ${t(d.id)}`);
            // Nutzertest D1 (ENT-428): the Guild's registration fee at its hall
            if (d.route === 'registration') return sys(`REGISTRATION CARD — NOT REGISTERED: the Guild's registration fee, ${d.amount_gold} gold (one-time) · wallet ${coin} gold → ${coin - d.amount_gold < 0 ? 'not enough coin' : `${coin - d.amount_gold} gold`} · to pay it and register, send on its own: #pay ${t(d.id)}`);
            if (d.route === 'receipt') return sys(`RECEIPT CARD — NOT BOOKED: ${d.amount_gold} gold from ${t(other)}${what ? ` (${what})` : ''} · wallet ${coin} gold → ${coin + d.amount_gold} gold · to take exactly this, send on its own: #pay ${t(d.id)}`);
            const after = coin - d.amount_gold;
            return sys(`${d.route === 'offer' ? 'PURCHASE CARD' : 'PAYMENT CARD'} — NOT PAID: ${d.amount_gold} gold to ${t(other)}${what ? ` for ${what}` : ''} · wallet ${coin} gold → ${after < 0 ? 'not enough coin' : `${after} gold`} · to pay exactly this, send on its own: #pay ${t(d.id)}`);
        });
}

/**
 * The System block of a reply in a V4 campaign: the commands of the turn (or the V3 resolution of a fight or a check),
 * then what the reply changed once the extractor has read it, what the engine refused, a fight the reply opened.
 * reply: {pending} while the extractor reads, else the world result (src/v4/world.js), with {incomplete} when the takeover
 * was incomplete (Arch-Paket 4: lines dropped, or none usable and the turn's standard results booked).
 */
export function worldPanel(state, content, reply = {}) {
    const o = state.last?.outcome;
    const lines = [];
    const current = reply.state || state;
    const area = !trueDungeonOf(current, current.scene.at) ? encounterArea(current, current.scene.at) : null;
    if (area) lines.push(sys(`AREA LEVELS — ${area.name}: ${area.encounter_levels.join('–')} · typical new foes; species and encounter numbers affect danger`));
    // Count only actually visible, living threats. Contract totals never imply simultaneous opponents.
    const visible = tacticalHere(current).filter(id => !current.scene.concealed.includes(id)
        && current.scene.positions?.[id]?.cover !== 'full' && sideOf(current, id) === 'hostile'
        && !current.encounter?.combatants?.[id]?.current?.defeated && !current.encounter?.combatants?.[id]?.current?.escaped && !current.encounter?.combatants?.[id]?.current?.surrendered);
    if (visible.length > 1) lines.push(sys(`VISIBLE THREATS — ${visible.length} visible; contract kill totals are not this encounter's group size. A step back is not a completed escape.`));
    // A concretely visible actor becoming relevant before Combat gets a player-facing handle + Range immediately
    // above the same narration that revealed them. Creatures also have their already locked HP; NPC HP stays hidden
    // until the combat profile is materialised. This is scene information, not Initiative, and starts no fight.
    // 4.3.0-c.6.6: only the actors that matter now (tacticalHere: creatures, people the story marked relevant on the
    // planner path, attackers), not every clerk and keeper with a range (c.6.4 listed them all; A shows creatures, as before)
    if (reply?.state && reply?.events) {
        const before = new Set(state.scene?.present || []);
        const tactical = new Set(tacticalHere(reply.state));
        const revealed = (reply.state.scene?.present || []).filter((id) => {
            const e = reply.state.entities?.[id];
            if (!e || !tactical.has(id)) return false;
            // U28-17 (User28 T51/T53): a creature the engine set into the scene with his message, before the narration
            // (the quarry his hunt found), is revealed by this narration as well; its presence began this turn
            // (scene.since), so a later turn does not announce it again
            const staged = e.kind === 'creature' && state.scene?.since?.[id] === state.turn;
            return !before.has(id) || staged || (e.kind === 'creature' && !state.entities?.[id]?.profile);
        });
        for (const id of revealed) {
            const e = reply.state.entities[id];
            const pos = reply.state.scene.positions?.[id];
            const p = e.profile;
            const hp = p ? ` · HP ${p.hp ?? p.max_hp}/${p.max_hp}` : '';
            const armed = e.kind === 'npc' ? truth(reply.state,id,'armed')[0]?.o : null;
            const threat = e.kind === 'npc' && visible.includes(id) ? ` · hostile${armed ? ', visibly armed with '+armed : ''}` : '';
            lines.push(sys(`ACTIVE SCENE — ${sceneHandle(reply.state, content, id)}${hp}${threat} · ${pos.band}${pos.cover && pos.cover !== 'none' ? ` · ${pos.cover} cover` : ''}`));
        }
    }
    if (o?.kind === 'v4') lines.push(...commandLines(o), ...paymentCardLines(reply.state || state, content));
    else if (o?.kind === 'combat') lines.push(...combatLines(state, content, o));
    else if (o?.kind === 'check' && o.check) lines.push(checkLine(o.check));
    else if (o?.kind === 'note' && o.notice) lines.push(sys(o.notice));
    lines.push(...planLines(o));
    // a record of before Arch-Paket 4 (a world reading that failed without booking anything)
    if (reply.failed) lines.push(sys(`WORLD NOT RECORDED — ${String(reply.failed).replace(/[<>`]/g, '')}. Nothing of this reply changed the game state; swipe to retry, or go on.`));
    // Arch-Paket 4 (§13.7.5): the hints under the reply, each with the swipe hint (overreach, an incomplete world takeover
    // whose standard results stand, a P booking left open; the coupled journey's own line follows with the System lines)
    for (const line of hintPanelLines(reply)) lines.push(sys(line));
    if (reply.events && reply.state) {
        lines.push(...changeLines(state, reply.state, content, reply.opened ? reply.events.slice(0, reply.opened.from) : reply.events));
        const check = reply.events.find((e) => e.t === 'check.recorded' && e.d.by === 'narrator');
        if (check) lines.push(sys(`CHECK — ${check.d.what}${check.d.stat ? ` (${check.d.stat})` : ''}: d100 ${check.d.roll} → ${check.d.success ? 'SUCCESS' : 'FAILURE'} (as the story judged it)`));
        const arrivalStealth = reply.events.find(e => e.t === 'check.recorded' && e.d.by === 'engine' && e.d.what === 'arrival stealth');
        if (arrivalStealth) lines.push(checkLine(arrivalStealth.d));
    }
    for (const x of reply.system || []) lines.push(sys(String(x).replace(/[<>`]/g, '')));
    // .287 (V4): a refusal without consequence stays out of the count – the changed flag of a thread that is no request or plan
    // (a sign, a rumour: only those change), whose own update stands; #audit and the event export keep it
    const flagOnly = (r) => {
        if (r.type !== 'thread.change' || r.rule !== 'thread_change') return false;
        const id = (reply.events || []).find((e) => e.t === 'delta.rejected' && e.d.rule === 'thread_change' && e.d.item?.seq === r.seq)?.d.item?.id;
        const t = id ? reply.state?.threads?.[id] : null;
        return !!t && !['request', 'plan'].includes(t.kind);
    };
    // User29 P26 (Fachplan §6 P26): the count names only what the player is to know (src/v4/rejection_visibility.js): the
    // engine's own bookkeeping without consequence stays in #audit and the export; an unknown rule counts as a detail
    const withItem = (r) => ({ ...r, item: (reply.events || []).find((e) => e.t === 'delta.rejected' && e.d.rule === r.rule && (e.d.item?.seq ?? 0) === r.seq)?.d.item });
    const refused = shownRejections((reply.rejected || []).map(withItem), { state, after: reply.state, threadFlagOnly: flagOnly });
    if (refused.length) lines.push(sys(`ENGINE REFUSED ${refused.length} reported change${refused.length > 1 ? 's' : ''} (${[...new Set(refused.map((r) => r.rule))].join(', ')}): see #audit or the event export`));
    // Fachplan Reise/Ort/Szene §4.9 (E1): the player sees in plain words from the reply's turn end that a way did not
    // arrive (src/v4/turn_end.js). Arch-P5 (Rückbau §13.8): the reading of refused arrive reports (NOT ARRIVED, .190 N2)
    // is gone with them; since Arch-Paket 3 his ways arrive by default and no report of an arrival is refused
    const endLine = reply.end ? endPanelLine(reply.end, reply.state || state) : null;
    if (endLine) lines.push(sys(endLine));
    if (reply.opened && reply.state) lines.push(...openedLines(reply.state, content, reply.opened));
    // Patch 8.1 (§4): the reply that brings him to a Living Dungeon's gate shows its System card (once, on arrival)
    const at = reply.state && reply.events?.findLast((e) => e.t === 'scene.moved')?.d.at;
    if (at && at === reply.state.scene.at && livingOf(reply.state, at)) lines.push(...gateCard(reply.state, content, at, { group: entryGroup(reply.state) }).map(sys));
    if (at && at === reply.state.scene.at) {
        const root = trueDungeonOf(reply.state, at), dungeon = livingOf(reply.state, root);
        const floor = floorAt(reply.state, at), priorRoot = trueDungeonOf(state, state.scene.at);
        if (dungeon && floor > 0 && (root !== priorRoot || floor !== floorAt(state, state.scene.at))) {
            const rank = dungeon.floors[floor]?.rank;
            const span = rank ? (rank.min === rank.max ? rank.min : `${rank.min}–${rank.max}`) : null;
            lines.push(sys(`ENTERED — ${dungeon.name}, Level ${floor}${span ? ` · Rank ${span}` : ''}`));
        }
    }
    const market = reply.state || state;
    // User30 .289 (B7, C30-23): the open offers here on his arrival (or a reply without events, as before); otherwise
    // only what this reply opened and the wares of one who came into the scene now, not every standing stock again
    const evs = reply.events || [];
    const arrived = !evs.length || evs.some((e) => e.t === 'scene.moved');
    const opened = new Set(evs.filter((e) => e.t === 'offer.created').map((e) => e.d?.offer?.id));
    const came = new Set(evs.filter((e) => e.t === 'scene.entered').map((e) => e.d?.id));
    if (!market.encounter && (arrived || opened.size || came.size)) {
        for (const offer of Object.values(market.offers || {}).filter(o => o.status === 'open' && !o.bid && !o.gate
            && !offerAvailability(market, o) && (arrived || opened.has(o.id) || came.has(o.seller))).slice(-6)) {
            lines.push(...offerCard(market, content, offer, { seller: sellerHandle(market, content, offer.seller) }).map(sys));
        }
    }
    return lines.join('\n');
}

/**
 * A fight the reply's report started (or someone joining it): the fixed order, the Turns before Alaric's first one
 * (engine.js openCommitted), everyone's HP, and who acts next.
 */
import { visibleToPc } from './party_line.js';
function visibleBoard(state,b) {
    if(!b || !state.scene?.concealed?.length)return b;
    const seen=id=>visibleToPc(state,id);
    return {...b,order:b.order.filter(x=>seen(x.id)),hp:b.hp.filter(x=>seen(x.id)),
        labels:Object.fromEntries(Object.entries(b.labels || {}).filter(([id])=>seen(id))),
        ...(b.first?{first:{before:b.first.before.filter(seen),ambush:seen(b.first.ambush)?b.first.ambush:null}}:{})};
}
function visibleRecords(state,records) {
    return records.filter(r=>visibleToPc(state,r.actor) && visibleToPc(state,r.target))
        .map(r=>r.strikes?{...r,strikes:r.strikes.filter(k=>visibleToPc(state,k.target))}:r);
}
function openedLines(state, content, op) {
    const b = visibleBoard(state,op.board);
    op={...op,ids:op.ids.filter(id=>visibleToPc(state,id)),records:visibleRecords(state,op.records || [])};
    if(!op.ids.length && !op.records.length) return [];
    const name = namer(state, b);
    const out = [];
    const order = b.order.map((x) => name(x.id)).join(' › ');
    const who = op.ids.map(name).join(', ');
    const ambush = b.first?.ambush || op.records?.some((r) => r.opening);
    if (op.kind === 'started') {
        out.push(sys(`COMBAT START${ambush ? ' — AMBUSH' : ''} — ${who} ${op.ids.length > 1 ? 'attack' : 'attacks'} ${name('pc')}`));
        out.push(sys(`Initiative: ${b.order.map((x) => `${name(x.id)} ${x.init}`).join(' · ')} → Turn order: ${order}`));
    } else out.push(sys(`COMBAT — ${who} ${op.ids.length > 1 ? 'join' : 'joins'} the fight (Initiative ${op.ids.map((id) => b.order.find((x) => x.id === id)?.init).join(', ')}) → Turn order: ${order}`));
    // the Turns before Alaric's first one, then the targets and positions as he meets them
    out.push(...roundLines(name, op.records || []), ...targetsLine(b), ...boardLines(state, b));
    if (op.ended) out.push(...endLines(state, content, name, op.ended, op.levelups, op.loot, op.rewardLines));
    else if (!b.first) out.push(sys(`Next: ${name('pc')}'s Turn (Round ${b.round})`));
    else {
        const pre = b.first.ambush ? `${name(b.first.ambush)}'s Opening Action (Ambush), then ` : '';
        const before = b.first.before;
        out.push(sys(`Next: ${pre}Round 1 — ${before.length ? `${before.map(name).join(' › ')} ${before.length > 1 ? 'act' : 'acts'} before ${name('pc')}` : `${name('pc')} acts first`}`));
    }
    out.push(...optionsLine(state, content));
    return out;
}

/**
 * Alaric's usable attacks and the damage each deals to the nearest opponent right now (display only, nothing rolled):
 * every legal attack lands (Combat V3), so the choice is about damage, cost and cover.
 */
function optionsLine(state, content) {
    const enc = state.encounter;
    if (!enc) return [];
    const foes = Object.values(enc.combatants).filter((c) => visibleToPc(state,c.id) && c.side === 'hostile' && !c.current.defeated && !c.current.escaped && !c.current.surrendered && c.current.band);
    if (!foes.length) return [];
    const near = foes.sort((a, b) => bandIndex(a.current.band) - bandIndex(b.current.band))[0];
    const opts = damagePreview(enc, content, near.id, state);
    if (!opts.length) return [];
    const dmg = (o) => `${o.strikes > 1 ? `${o.strikes}×` : ''}${o.min === o.max ? o.min : `${o.min}–${o.max}`}${o.cover === 'ignored' ? ' (ignores cover)' : ''}`;
    // User29 P25 (Fachplan §6 P25): the label only where the engine's own rule lets it work (combat.js partialCoverAt: not
    // ENGAGED, a sidestep counted as such), with its number from the rules
    const at = enc.line ? distance(enc, 'pc', near.id) : near.current.band;
    const pct = content.rules?.cover?.partial_damage_reduction_pct;
    const cover = partialCoverAt(near, at) && Number.isFinite(pct)
        ? ` (${near.current.cover === 'partial' ? 'partial cover' : 'sidestep'}: -${pct}%)` : '';
    return [sys(`${playerLabel(state, 'pc')}'s attacks vs ${near.label || playerLabel(state, near.id)}${cover}: ${opts.map((o) => `${o.name} ${dmg(o)}`).join(' · ')} damage`)];
}

/**
 * The opponents still fighting, by the labels the player targets them with, in the order they entered the fight
 * ("COMBAT TARGETS — Cellar Rat A [ENGAGED] · Cellar Rat B [SHORT]"): at the start, when someone joins or drops out.
 */
function targetsLine(b) {
    const hp = new Map(b.hp.map((x) => [x.id, x]));
    const targets = Object.entries(b.labels || {}).map(([id, label]) => ({ id, label, ...hp.get(id) })).filter((x) => x.hp !== undefined && !x.state);
    return targets.length ? [sys(targetsText(targets))] : [];
}

/** Everyone's HP, the distance of each opponent to Alaric (Range Band, cover) and Alaric's resources. */
function boardLines(state, b) {
    const name = namer(state, b);
    const out = [sys(`HP: ${b.hp.map((x) => `${name(x.id)} ${x.hp}/${x.max}${x.state ? ` (${x.state})` : ''}`).join(' · ')}`)];
    const range = b.hp.filter((x) => x.band && !x.state);
    if (range.length) out.push(sys(`Range: ${range.map((x) => `${name(x.id)} ${x.band}${x.cover && x.cover !== 'none' ? ` (${x.cover} cover)` : ''}`).join(' · ')}`));
    // arrows only for someone who carries a quiver or arrows (the Pre-Test-5 Warrior's fight showed "Arrows 0")
    const arrows = state.entities.pc?.sheet?.equipment?.quiver || b.pc.arrows > 0 ? ` · Arrows ${b.pc.arrows}` : '';
    out.push(sys(`${name('pc')}: MP ${b.pc.mp}/${b.pc.max_mp} · STA ${b.pc.sta}/${b.pc.max_sta}${arrows}`));
    return out;
}

/** Prototype C (src/v4/planner.js): a world use outside a fight, and the parts of the message not taken this turn. */
function planLines(o) {
    const out = [];
    if (o?.kind === 'ability_world') {
        const cost = o.cost ? ` · ${o.cost.resource.toUpperCase()} ${o.cost.before} - ${o.cost.amount} = ${o.cost.after}` : '';
        // Patch 6: on an obstacle or hazard the engine's own check and its result
        const roll = o.feature ? `CHECK ${o.feature.text}` : `check die d100 ${o.check_die}`;
        out.push(sys(`Alaric: ${o.skill_name} on ${String(o.feature?.name || o.target_text).replace(/[<>`]/g, '')}${cost}${o.ammo ? ` · ${o.ammo.used} arrow${o.ammo.used > 1 ? 's' : ''}` : ''} — ${roll}`));
    }
    for (const n of o?.plan_notes || []) out.push(sys(`NOT TAKEN — ${String(n).replace(/[<>`]/g, '')}`));
    // Patch 9C-1: a Skill the engine booked as learned this turn (src/v4/growth.js finalizeGrowth)
    for (const l of o?.learned || []) out.push(sys(`NEW SKILL — ${l.name} (${l.category} · ${l.cost.amount} ${l.cost.resource.toUpperCase()}) · ${l.source === 'stone' ? 'drawn from' : l.source === 'material' ? 'studied from' : 'learned from'} ${String(l.teacher).replace(/[<>`]/g, '')} · #skill ${l.name}`));
    // Patch 9C-2b: a Skill Stone the engine could not book stays whole
    for (const f of (o?.learn_failed || []).filter((x) => x.object)) out.push(sys(`NOT LEARNED — ${String(f.name).replace(/[<>`]/g, '')}: ${String(f.errors.join('; ')).replace(/[<>`]/g, '')} · the stone stays whole`));
    // Patch 9C-2c: a development offered (not his yet), a Passive booked, a complete training with no slot for it
    const t = (x) => String(x).replace(/[<>`]/g, '');
    for (const p of o?.passive_offers || []) out.push(sys(`POSSIBLE PASSIVE — ${t(p.text)} · not his yet: accept or decline it in his own words (#passives shows it)`));
    for (const g of o?.booked?.passives || []) out.push(sys(`NEW PASSIVE — ${t(g.text)} · slots ${g.slots}${g.replaced ? ` · given up for good: ${t(g.replaced)}` : ''}`));
    // 9C completion (src/v4/skill_growth.js): a Skill development offered (not his yet), and one booked
    for (const p of o?.class_offers || []) out.push(sys(`POSSIBLE CLASS — ${t(p.text)} · choose one, or postpone (#class)`));
    for (const p of o?.booked?.classes || []) out.push(sys(`CLASS EVOLVED — ${t(p.text)} · #class · #feats`));
    for (const p of o?.skill_offers || []) out.push(sys(`POSSIBLE SKILL — ${t(p.text)}${p.replaces ? ` · it would replace ${t(p.replaces)} (Proficiency kept)` : ' · a new Skill beside his others'} · not his yet: accept or decline it in his own words (#skills shows it)`));
    for (const g of o?.booked?.skills || []) out.push(sys(g.replaced ? `EVOLVED — ${t(g.replaced)} → ${t(g.text)} · P${g.prof} kept · #skill ${t(g.name)}` : `NEW SKILL — ${t(g.text)} · #skill ${t(g.name)}`));
    for (const f of (o?.learn_failed || []).filter((x) => x.source === 'practice' && x.notice)) out.push(sys(`NO PASSIVE YET — ${t(f.technique)}: ${t(f.errors.join('; '))}`));
    // Review of 9C-2b (R2): a complete goal whose manual is not in his hands
    for (const f of (o?.learn_failed || []).filter((x) => x.source === 'material' && x.notice)) out.push(sys(`NOT LEARNED YET — ${String(f.technique).replace(/[<>`]/g, '')} from ${String(f.name).replace(/[<>`]/g, '')}: ${String(f.errors.join('; ')).replace(/[<>`]/g, '')} · ${f.lp}/${f.need} LP kept`));
    return out;
}

function checkLine(c) {
    if (c.automatic) return sys(`CHECK — ${c.label}: automatic success (${String(c.note || 'uncontested').replace(/ \(automatic, no roll\)$/, '')})`);
    return sys(`CHECK — ${c.label}: ${c.chance}% · d100 ${c.roll} → ${c.success ? 'SUCCESS' : 'FAILURE'}`);
}

function combatLines(state, content, o) {
    // N5 B (Mechanikrunde, ENT-421): the step closer made, the attack out of reach not made
    if (o.not_started && o.approach) return [sys(`APPROACH — ${namer(state, o.board)(o.approach.target)}: ${o.approach.from} → ${o.approach.to}. No fight started.`),
        sys(`ATTACK NOT MADE — ${o.approach.attack_not_made}. Nothing spent, nothing rolled.`)];
    if (o.not_started) return [sys(`COMBAT — not possible: ${o.illegal}. Nothing spent, nothing rolled.`)];
    const b = visibleBoard(state,o.board);
    const name = namer(state, b);
    const out = [];
    // a start the previous reply already showed (the fight its report opened) is not repeated
    if (o.started && b && !o.started.previewed) {
        out.push(sys(o.started.joined ? `COMBAT — ${o.started.reason}` : `COMBAT START${o.started.ambush ? ' — AMBUSH' : ''}`));
        out.push(sys(`Initiative: ${b.order.map((x) => `${name(x.id)} ${x.init}`).join(' · ')} → Turn order: ${b.order.map((x) => name(x.id)).join(' › ')}`));
    }
    // the Turns the reply that opened the fight already showed (o.shown) are the narrator's to tell, not shown again
    const records = visibleRecords(state,o.records.slice(o.shown || 0));
    out.push(...roundLines(name, records));
    if (o.note) out.push(sys(o.notice || o.note));
    if (o.illegal) out.push(sys(`${name('pc')}: not possible — ${o.illegal} (nothing spent, nothing rolled)`));
    // the targets again when the set changed: the start, a joiner, someone down, fled or surrendered
    const changed = (o.started && !o.started.previewed) || o.started?.joined || records.some((r) => r.escaped || r.kind === 'surrender' || (r.strikes || []).some((x) => x.defeated));
    if (b && !o.ended && changed) out.push(...targetsLine(b));
    if (b) out.push(...boardLines(state, b));
    if (o.ended) out.push(...endLines(state, content, name, o.ended, o.levelups, o.loot, o.rewardLines));
    else if (o.next) {
        out.push(sys(`Next: ${o.next}`));
        if (state.encounter?.current === 'pc') out.push(...optionsLine(state, content));
    }
    return out;
}

/** Resolved steps under their Round headers ("— Round 1 —"; an Ambush Opening Action is Round 0). */
function roundLines(name, records) {
    const out = [];
    let round = null;
    for (const r of records) {
        if (r.round !== round) {
            round = r.round;
            out.push(sys(round === 0 ? (r.first_strike ? '— First Strike (no Ambush) —' : '— Opening Action (Ambush) —') : `— Round ${round} —`));
        }
        out.push(...recordLines(name, r));
    }
    return out;
}

function endLines(state, content, name, e, levelups = [], loot = null, rewardLines = []) {
    const fates = [...e.defeated.map((id) => `${name(id)} defeated`), ...e.escaped.filter((id) => id !== 'pc').map((id) => `${name(id)} escaped`)];
    if (e.pc_dead) fates.push(`${name('pc')} is dead`);
    if (e.reason==='negotiated') fates.push('settlement agreed');
    if (e.pc_escaped) fates.push(`${name('pc')} escaped`);
    const sheet = state.entities.pc.sheet;
    const xp = e.xp_awarded ? ` · +${e.xp_awarded} XP → XP ${sheet.xp}/${sheet.level * content.rules.progression.xp_to_next_per_level}` : '';
    // Prototype C (4.3.0-c.6.6.5): the automatic loot the fight's end booked (src/v4/loot.js), what came in by this fight
    const got = (loot || []).length ? [sys('LOOT ACQUIRED:'), ...loot.map((l) => sys(`  ${l}`))] : [];
    // Patch 9B-1: the Proficiency Progress of the fight, booked at its end
    // .277 (User21 UI-09): his own Proficiency Progress; a companion's stays booked and is shown in the party pane
    const pp = (e.pp || []).filter((p) => !p.id || p.id === 'pc').map((p) => sys(progressText({ ...p, name: skillOf(content, p.skill, state)?.name || p.skill }, state, content)));
    // Patch 9C-1: the Learning Progress the fight gave a learning goal (src/v4/growth.js)
    const lp = (e.lp || []).map((l) => sys(`LEARNING +${l.lp} LP ${l.goal} → ${l.total}/${l.need}${l.total >= l.need ? ' (complete)' : ''}`));
    return [sys(`COMBAT END${fates.length ? ` — ${fates.join(', ')}` : ''}${xp}`), ...got, ...rewardLines.map(sys), ...pp, ...lp, ...levelups.map((lv) => sys(`LEVEL UP → ${lv} (+5 free Stat Points) · spend them with #assign <STAT> <n>, e.g. #assign INT 3 WIL 2`))];
}

/** Patch 9B-1: one Skill's Proficiency Progress: "+18 PP Razor Cut → P1 18/75", a promotion named. */
function progressText(p, state, content) {
    const up = p.from && p.to.prof > p.from.prof ? ` · PROFICIENCY P${p.from.prof} → P${p.to.prof}` : '';
    const detail = up && masteryChange(state, content, skillOf(content, p.skill, state), p.from.prof, p.to.prof, p.id);
    return `SKILL +${p.gained} PP ${p.name} → P${p.to.prof}${p.to.prof >= 5 ? ' (max)' : ` ${p.to.pp}/${p.need}`}${up}${detail ? ' · ' + detail : ''}`;
}

function recordLines(name, r) {
    const who = `${name(r.actor)}${r.turned ? ` (turns on Alaric, ${r.turned})` : ''}`;
    // only Alaric's resources are shown; NPC costs stay in #combat / #audit
    const cost = r.actor === 'pc' && r.cost ? ` · ${r.cost.resource.toUpperCase()} ${r.cost.before} - ${r.cost.amount} = ${r.cost.after}` : '';
    const ammo = r.ammo ? ` · ${r.ammo.used} arrow${r.ammo.used > 1 ? 's' : ''}` : r.item ? ` · ${String(r.item_name || 'item').replace(/[<>`]/g, '')} ${r.used_up || 'used up'}` : '';
    if (r.kind === 'attack') {
        const move = r.move ? (r.move.change
            ? ` (moves closer: ${String(r.move.change).replace(/ -> /g, ' → ')})`
            : ` (moves ${r.move.from} → ${r.move.to})`) : '';
        const back = r.after_move ? ` · then steps back (${String(r.after_move.change).replace(/ -> /g, ' → ')})` : '';
        // User29 P24 (Fachplan §6 P24): an area attack names the band it struck and the foe it was aimed by (the record's
        // area_band and target, as booked), and how many it struck; never the first struck as if it were the aim. A record
        // without area_band (a single target, an older record) keeps the line as it was; no anchor is made up
        const struck = new Set((r.strikes || []).filter((s) => !(s.hit && !s.hit.success)).map((s) => s.target)).size;
        const aim = r.area_band ? `Band ${r.area_band}${r.target ? ` (Anker: ${name(r.target)})` : ''} · ${struck} getroffen` : name(r.strikes?.[0]?.target || r.target);
        const lines = [sys(`${who}${move}: ${r.skill_name}${r.opening ? ' (AMBUSH opening)' : ''}${r.first_strike ? ' (FIRST STRIKE)' : ''} → ${aim}${cost}${ammo}${back}`)];
        const many = (r.strikes || []).length > 1;
        for (const [i, s] of (r.strikes || []).entries()) {
            const pre = many ? `${name(s.target)}${r.strikes.every((x) => x.target === s.target) ? ` #${i + 1}` : ''}: ` : '';
            // a record from before Combat V3 may still carry a missed Hit roll
            if (s.hit && !s.hit.success) { lines.push(sys(`  ${pre}MISS (hit ${s.hit.chance}% · d100 ${s.hit.roll})`)); continue; }
            const crit = s.crit?.ambush ? ` AMBUSH CRIT ×${s.crit.multiplier}` : '';
            const mods = [s.cover === 'ignored' ? 'cover ignored' : s.cover ? `cover ${s.cover}` : null, ...(s.reduced || [])].filter(Boolean);
            // HP before - damage = HP after; a Barrier takes its share first, and HP never go below 0 (shown as "→ 0")
            const toHp = s.final - (s.absorbed || 0);
            const barrier = s.absorbed ? ` (${s.absorbed} absorbed by Barrier)` : '';
            const hp = s.hp_before - toHp < 0 ? `${s.hp_before} - ${toHp} → ${s.hp_after}` : `${s.hp_before} - ${toHp} = ${s.hp_after}`;
            lines.push(sys(`  ${pre}${s.final} damage${crit}${mods.length ? ` (${mods.join(', ')})` : ''}${barrier} → ${name(s.target)} HP ${hp}${s.defeated ? ' DEFEATED' : ''}`));
        }
        return lines;
    }
    if (r.kind === 'sidestep') return [sys(`${who}: Ausweichen · −25 % Distanzschaden bis zum nächsten eigenen Zug`)];
    if (r.kind === 'skill') return [sys(`${who}: ${r.skill_name}${cost}${r.effects?.length ? ` — ${r.effects.join('; ')}` : ''}`)];
    // Patch 7.2: a restorative drunk as his main action
    if (r.kind === 'item' && r.restore) return [sys(`${who}: ${r.step ? `moves (${String(r.step).replace(/ -> /g, ' → ')}), then ` : ''}drinks ${String(r.item_name).replace(/[<>`]/g, '')} → ${r.restore.resource.toUpperCase()} ${r.restore.before} + ${r.restore.amount} = ${r.restore.after}${r.restore.amount < r.restore.of ? ` (max ${r.restore.max})` : ''}${ammo}`)];
    const change = String(r.change || '').replace(/ -> /g, ' → ');
    // N5 B (Mechanikrunde, ENT-421): his step made, the attack with it still out of reach not made
    if (r.kind === 'move' && r.attack_not_made) return [sys(`${who}: moves ${r.dir}${change ? ` (${change})` : ''}`), sys(`ATTACK NOT MADE — ${r.attack_not_made}. Nothing spent for it.`)];
    if (r.kind === 'move' || r.kind === 'flee') return [sys(`${who}: ${r.kind === 'flee' ? 'flees' : `moves ${r.dir}`}${change ? ` (${change})` : ''}${r.escaped ? ' — ESCAPED' : ''}${r.why ? ` — ${r.why}` : ''}`)];
    // .282 K9 (S2): two steps, the whole turn
    if (r.kind === 'sprint') return [sys(`${who}: sprints ${r.dir} (whole turn${change ? `: ${change}` : ''})${r.why ? ` — ${r.why}` : ''}`)];
    if (r.kind === 'cover') return [sys(`${who}: takes cover (${change})`)];
    if (r.kind === 'surrender') return [sys(`${who}: SURRENDERS`)];
    if (r.kind === 'hold') return [sys(`${who}: holds${r.why ? ` — ${r.why}` : ''}`)];
    if (r.kind === 'ability_world') return [sys(`${who}: ${r.skill_name} on ${String(r.target_text).replace(/[<>`]/g, '')}${cost}${ammo} — check die d100 ${r.check_die}`)];
    return [sys(`${who}: ${r.kind}`)];
}
