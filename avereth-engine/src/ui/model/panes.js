import {cargoNote} from '../../v4/battlefield.js';
import {cargoReceivers} from '../../v4/field_cargo.js';
import {armorLine,itemOf} from '../../derived.js';
import {gearFeature} from '../../gear.js';
// E3 (UI masterplan §6.4): the display panes "Aufträge", "Anwesende", "Inventar" and "Charakter" as pure functions of
// the projected state: only what the HUD, #quests, #bag and #npc already show the player. The actions they offer are the
// existing ones (a travel draft to a goal, "Benutzen" of an item the combat composer offers, #equip, the "Take…" draft
// for the ground); the typed actions of E6–E8 come on top later. No DOM, no write, nothing hidden.
import { contracts, placeName, hallOf, hallOfSettlement, settlementOf } from '../../v4/domain.js';
import { questVisible } from '../../content.js';
import { defeatTally, contractReady, contractSettlement, readyText, goalText } from '../../v4/guild.js';
import { isV2 } from '../../v4/contract_terms.js';
import { questTarget, turnInHall } from '../../v4/quest_target.js';
import { formatClock } from '../../util.js';
import { goalState, windowEnd } from '../../v4/objectives.js';
import { blockOf, searchSite } from '../../v4/quests/blocks.js';
import { awarenessOf, knownHandle, knownRole, knownSeller, visibleGround, visiblePeople } from './visibility.js';
import { sideOf } from '../../v4/scene_handles.js';
import { occupation, resolved, fieldOptions } from '../../v4/field.js';
import { statusOf } from '../../knowledge.js';
import { featuresAt } from '../../v4/features.js';
import { carriedObjects, heldUnits, wareOnSale } from '../../v4/trade.js';
import { visibleToPc } from '../../party_line.js';
import { openCard } from '../../v4/native_pay.js';
import { useOf, profileOf, equipmentComparison, upgradeOver, restoreOf, restoreText } from '../../v4/items.js';
import { validateActionSelection, stoneAloneText } from '../../action_input.js';
import { returnStone } from '../../v4/living.js';
import { stoneActivation, learningNeed } from '../../v4/growth.js';
import { characterRows } from '../../hud.js';
import { skillDetails } from '../../commands.js';
import { takeBlocked, adminBlocked } from '../../v4/native_actions.js';
import { formatGold } from '../../economy.js';
import { quiverView } from '../../v4/ammo.js';

/**
 * Active contracts and quests: title, state, the goal and whether it is ready (the engine's own count). E6: what can be
 * done with each (action catalog §3.1): turning in only at a Guild hall and only when the engine counts it ready (else
 * the reason, and outside a hall the way to one), giving up (with the confirmation of the pane), and the board here.
 */
export function questsModel(s, content) {
    const out = [];
    const desk = hallOf(s, s.scene?.at);
    for (const q of Object.values(s.quests || {}).filter((x) => questVisible(s, x) && ['active', 'offered'].includes(x.status))) {
        const here = desk && (!q.paths || s.scene.at === q.source.board);
        const guild = q.kind === 'guild_contract';
        const active = q.status === 'active';
        const ready = guild && active ? contractReady(s, content, q, { c: true }) : null;
        // .281 Gegenreview 2 (Fachplan D §8.3 N3, ENT-120 O4-C): a contract v2 is turned in by what the desk settles (the
        // same gate as the planner path and the typed turn-in, action_input.js): its full goal, or its reached partial
        // tier where the full goal can no longer be met; "bereit" stays the full goal (§8.2)
        const settles = guild && active && isV2(q) ? contractSettlement(s, content, q) : null;
        const can = settles ? settles.ok : !!ready?.ok;
        // .282 K13 (ST281-B1): a contract v2 leads "Zum Ziel" to its site anchor's place (Fachplan D §8.2), as a hunt does;
        // MV-06 (.317): one reading with the travel list and the pin (src/v4/quest_target.js)
        const target = questTarget(s, q);
        const hall = guild && active && can && !here ? turnInHall(s, q) : null;
        // .281 Etappe 12 Teil C (D1a; Fachplan D §8.2): a contract v2's goal lines, each objective with ✓ once met, and its
        // partial tier (reached or not, the amount fixed on its notice; settled at his explicit choice, or at his turn-in
        // where the full goal can no longer be met: Gegenreview 2)
        const g = guild && active && isV2(q) ? goalState(s, content, q) : null;
        // Nutzertest D4 (ENT-431): the place of a thing to recover is where it was lost, a hint (found anywhere, it counts);
        // the REACH of it in a recover contract is no condition of the full goal
        const note = (o) => o.block === 'RECOVER' && o.where ? ` (lost near ${o.where}, finds elsewhere also count)` : searchSite(q, o) ? ' (optional for full reward)' : o.where ? ` (search area ${o.where})` : '';
        const tally = g && q.hunt ? defeatTally(s,content,q) : [];
        const goals = g && q.paths ? [{ text: goalText(s, content, q).replace(/^ — /, ''), done: g.ready, impossible: g.impossible,
            ...(q.fieldJob ? {counter:g.ready?'Goal met · return to the clerk':g.impossible?'Both paths lost':
                q.rescue?'Deliver medicine or help the courier':'Deliver medicine or defeat the raider'} : {}) }]
            : g ? (q.objectives || []).map((o) => {
            const end = windowEnd(q, o);
            const time = end === null ? '' : ` · ${({ by: 'until', at: 'on the deadline', hold: 'continuously until' })[o.window.judge]} ${formatClock(end)}`;
            const terms = o.work || o.block === 'SUPPLY' ? blockOf(o.block).line(o, q) : `${o.block === 'DEFEAT' ? o.qty + ' ' : ''}${o.what || o.id}${note(o)}`;
            const count = o.block==='DEFEAT' && tally.find(t=>t.what===o.what);
            const freed = o.block==='FREE' && (occupation(s,o)?.members || []).filter(id=>resolved(s,id)).length;
            const counter = count ? `Defeat ${o.what} · ${Math.min(count.done,count.qty)}/${count.qty}`
                : o.block==='FREE' && o.count ? `Clear ${o.where} · ${g.objectives[o.id]?.met ? o.count : freed}/${o.count}` : null;
            return { text: counter ? counter+time : `${blockOf(o.block)?.label || o.block}: ${terms}${time}`, ...(counter?{counter}:{}),
                ...(searchSite(q, o) ? { optional: true } : {}), done: !!g.objectives[o.id]?.met, impossible: !!g.objectives[o.id]?.impossible };
        }) : null;
        // MV-03 (.317): a reached partial tier while the full goal is still open is his own choice at a desk (claim): the
        // typed quest.turn_in with partial, not only words in the chat; with the full goal impossible it is the turn-in itself
        const choice = g && q.tiers?.partial && g.partial && !g.ready && !g.impossible;
        const partial = g && q.tiers?.partial ? { name: q.tiers.partial.name, reached: g.partial, pay: q.settle?.partial?.pay_gold ?? 0, ...(g.impossible ? { impossible: true } : {}),
            ...(choice ? { claim: here ? { ok: true } : { ok: false, reason: 'Turn in quests at a guild hall.' } } : {}) } : null;
        out.push({ id: q.id, title: q.title, status: q.status, rank: q.rank || null, guild, ready: !!ready?.ok, ...(goals ? { goals, partial } : {}),
            readyText: guild && active ? readyText(s, content, q, { c: true }) : null,
            goal: guild ? goalText(s, content, q, { danger: true }).replace(/^ — /, '') : (q.desired_end_state || ''),
            reward: Number.isInteger(q.payout_gold) ? q.payout_gold : null, target: target && s.places[target] ? target : null,
            targetName: target && s.places[target] ? placeName(s, target) : null,
            turnIn: guild && active ? (here ? (can ? { ok: true, ...(settles ? { pay: settles.amounts.pay_gold ?? 0 } : {}) } : { ok: false, reason: 'Not ready to turn in.' }) : { ok: false, reason: 'Turn in quests at a guild hall.' }) : null,
            hall: hall && s.places[hall] ? hall : null, hallName: hall && s.places[hall] ? placeName(s, hall) : null,
            // MV-02 (.317): the field work open to him here (the same options as the stage sheet and the pin; the handler
            // derives them again at execution)
            ...(active ? { field: fieldOptions(s, q).map((o) => ({ act: o.act, id: o.id, label: o.label })) } : {}),
            abandon: active ? { desk: !!here, guild } : null });
    }
    return out;
}
/**
 * E8 (action catalog §3.4): the payment cards open now (the card's own rules, as display.js lists them: needs
 * confirmation, this turn, this place): amount, payee, purpose and the wallet after it. Paying is exactly #pay <id>.
 */
export function paymentsModel(s, content) {
    const coin = s.entities?.pc?.sheet?.gold ?? 0;
    // Mechanikrunde N9 B (ENT-425): the purchase, sale and receipt cards in the same row (route: what the row says; a
    // sale or receipt brings coin, so it is never short of it)
    return (s.decisions || []).filter((d) => openCard(d) && d.turn === s.turn && d.at === s.scene?.at && visibleToPc(s, d.seller))
        .map((d) => {
            const incoming = d.route === 'sale' || d.route === 'receipt';
            return { id: d.id, route: d.route, amount: d.amount_gold, amountText: formatGold(d.amount_gold), payee: d.route === 'registration' && d.seller === 'guild' ? 'Guild' : knownSeller(s, content, d.seller),
                what: d.what && d.what !== 'a payment' ? String(d.what).slice(0, 80) : null, enough: incoming || coin >= d.amount_gold,
                afterText: formatGold(incoming ? coin + d.amount_gold : Math.max(0, coin - d.amount_gold)) };
        });
}

/** E6: the Guild board of the hall he is in (reading it is a typed turn; the first look of a day asks the generator). */
/**
 * AP-16 (I311, Ivo .298): with several contracts under way, the one of the place he stands at leads the book and its pin:
 * a field choice of it here, or its goal place is where he is or around him. Otherwise the order stays as it was.
 */
export function hereFirst(s, rows) {
    const at = s?.scene?.at;
    const around = (id) => { for (let p = at, n = 0; p && n < 16; p = s.places?.[p]?.parent, n++) if (p === id) return true; return false; };
    const here = (row) => { const q = s.quests?.[row.id]; return !!q && (fieldOptions(s, q).length > 0 || (!!row.target && around(row.target))); };
    return rows.map((row, i) => [row, here(row) ? 0 : 1, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([row]) => row);
}
export const boardHere = (s) => !!hallOf(s, s?.scene?.at) && !s?.encounter && !s?.pending_combat?.length;

/** People and creatures of the scene as the HUD shows them; the ground's free objects; the known features here. */
export function presentModel(s, content) {
    const people = visiblePeople(s).map((id) => {
        const e = s.entities[id];
        const dead = statusOf(s, id) === 'dead';
        const role = e.kind === 'npc' ? knownRole(s, id) : null;
        const member = s.party?.members?.[id];
        return { id, label: knownHandle(s, content, id), kind: e.kind, role, dead, hostile: !dead && sideOf(s, id) === 'hostile',
            band: dead ? null : s.scene.positions?.[id]?.band || null, awareness: dead ? null : awarenessOf(s,id,content),
            party: member && member.mode !== 'left' ? member.mode : null };
    });
    // E7 (F2): a free object on the ground is taken at once (#take, the handler's own checks); a ware on sale is bought
    const calm = !s.encounter && !s.pending_combat?.length;
    const ground = Object.values(s.objects || {}).filter((o) => visibleGround(s, o))
        .map((o) => { const sale = !!wareOnSale(s, o), why = sale ? null : takeBlocked(s, o); return { id: o.id, name: o.name+(o.fieldCargo?' · '+cargoNote(s,o.source.anchor):''), qty: o.qty ?? 1, unit: o.unit || null, sale, take: calm && !sale && !why, why: calm && !sale ? why : null }; });
    const features = featuresAt(s, s.scene?.at).filter((f) => !f.hidden).map((f) => ({ id: f.id, name: f.name, kind: f.kind, status: f.status }));
    return { people, ground, features };
}

const CATEGORY = [['equipment', 'Equipment'], ['consumable', 'Consumables'], ['food', 'Food'], ['tool', 'Tools and supplies']];

/**
 * What he carries, by kind, with the units he holds; what he wears; his coin. E7 (action catalog §3.2, F2): per item the
 * actions this state allows: "Benutzen" as a system action for an ordinary restorative or food outside a fight, as a
 * turn of its own for what the existing check lets him use otherwise (a tool, a Return Stone, a valid Skill Stone);
 * "Ausrüsten", "Fallen lassen" (asked again for a contract's piece), "Geben…" to a person here; for worn gear
 * "Ablegen". In a fight only the fight controls act (F3): the pane is for reading then.
 */
export function inventoryModel(s, content, { usable = [] } = {}) {
    const sh = s.entities.pc.sheet;
    const calm = !s.encounter && !s.pending_combat?.length;
    // .276 (review C4): with a foe at hand nothing goes by the silent system path; a restorative or food is a turn of the
    // story ("Benutzen…"), equipping, taking off and dropping are his own words (src/v4/native_actions.js adminBlocked)
    const foes = calm && !!adminBlocked(s);
    const worn = Object.entries(sh.equipment || {}).filter(([, r]) => r).map(([slot, r]) => ({ slot, feature:[armorLine(itemOf(r,content),sh,content),gearFeature(r?.profile)].filter(Boolean).join(' · ') || null, name: typeof r === 'string' ? content.items.get(r)?.name || r : r?.name || String(r), unequip: calm && !foes }));
    const can = new Set(usable);
    const people = calm ? visiblePeople(s).filter((id) => s.entities[id]?.kind === 'npc' && statusOf(s, id) !== 'dead' && sideOf(s, id) !== 'hostile')
        .map((id) => ({ id, label: knownHandle(s, content, id) })) : [];
    const items = carriedObjects(s, content).map((o) => {
        const units = heldUnits(s, o.id);
        const use = useOf(content, o);
        const quest = !!o.for_quests?.length;
        if (o.fieldCargo) {
            const receivers=cargoReceivers(s,o);
            return {id:o.id,name:o.name,units,use,quest,usable:false,equippable:false,useAs:null,drop:false,
                give:people.some(p=>receivers.includes(p.id)),receivers,receiver:receivers.length===1?receivers[0]:null,hint:cargoNote(s,o.source.anchor),compare:null};
        }
        // own gear by its profile; the sheet's template gear (the starter staff he took off) by its item's slot, as the
        // equip handler wears it
        const tpl = o.template ? content.items.get(o.template) : null;
        const p = profileOf(content, o) || (tpl?.slot && !['ammo', 'container'].includes(tpl.slot) ? tpl : null);
        const restore = restoreOf(content, o);
        const plain = !!restore || use === 'food';
        // a turn of its own: a tool, a Return Stone, a Skill Stone that can teach (the existing check decides); gear is
        // worn (Ausrüsten) and loot parts are traded, both stay open to free text
        const back = returnStone(s, content, o);
        const kind = use === 'tool' || (back && !back.refuse) || (stoneActivation(s, content, o) && !stoneActivation(s, content, o).refuse);
        const turn = calm && (!plain || foes) && (!!kind || plain) && validateActionSelection({ id: 'probe', kind: 'use', object: o.id }, s, content).ok;
        // .281 (ENT-345, R7): before he uses it: a Return Stone carries only him, whoever is with him stays
        const alone = turn && back?.behind?.length ? `${stoneAloneText(s, content, back.behind).replace(/^t/, 'T')}.` : null;
        // GV-10 (.317): a Skill Stone that cannot teach him now says why (the engine's own refusal), not a missing button
        const stone = stoneActivation(s, content, o);
        // GV-07 (.317): a manual an open learning goal still needs says so before he sells, gives or drops it
        const need = learningNeed(s, content, o.id);
        const hint = restore ? '+' + restoreText(s, content, restore) + ' per use' : alone || (stone?.refuse ? `Cannot learn from it now: ${stone.refuse}.` : null)
            || (need ? `${need.text.charAt(0).toUpperCase()}${need.text.slice(1)}.` : null);
        return { id: o.id, name: o.name, units, use, quest, ...(need?.last ? { bound: need.text } : {}), usable: can.has(o.id), equippable: calm && !foes && use === 'equipment' && !!p, ...(hint ? { hint } : {}),
            useAs: calm ? (plain && !foes ? 'system' : turn ? 'turn' : null) : null, drop: calm && !foes, give: calm && people.length > 0,
            compare: use === 'equipment' && p ? equipmentComparison(s, content, p) || null : null,
            ...(use === 'equipment' && p && upgradeOver(s, content, p) ? { better: upgradeOver(s, content, p) } : {}) };
    }).filter((x) => x.units > 0);
    const groups = CATEGORY.map(([key, label]) => ({ key, label, items: items.filter((x) => (key === 'tool' ? !['equipment', 'consumable', 'food'].includes(x.use) : x.use === key)) }))
        .filter((g) => g.items.length);
    // .318: the quiver, its arrows at hand and in reserve, and the arrows of the last fight to gather here
    return { worn, groups, gold: sh.gold, count: items.length, people, calm, foes, quiver: quiverView(s, content) };
}

const SHEET_LABEL = { Level: 'Level', Resources: 'Resources', Stats: 'Stats', Combat: 'Combat stats', Skills: 'Skills', Passives: 'Passive', Equipped: 'Equipped', Carried: 'Carried', Coin: 'Coins', Quests: 'Quests', Effects: 'Effects' };
// .277 (User21 UI-05, E4): what the status bar, the inventory and the quest pane already show (level, resources, coin,
// worn and carried things, contracts) is not repeated here; the sheet keeps his stats, combat values, Skills (each one
// opened on its own), Passives and effects
const SHEET_KEYS = ['Stats', 'Combat', 'Passives', 'Effects'];
/** The character sheet as the HUD's own rows, with German labels, and his Skills one by one. */
export function sheetModel(s, content) {
    const all = characterRows(s, content, { showFreePoints: true });
    const rows = all.filter(([k]) => SHEET_KEYS.includes(k)).map(([k, v]) => ({ key: k, label: SHEET_LABEL[k] || k, value: v }));
    const ids = Object.keys(s.entities.pc.sheet.skills || {});
    const lines = (all.find(([k]) => k === 'Skills')?.[1] || '').split('\n').filter((l) => l && l !== '—');
    const skills = lines.map((line, i) => {
        const bits = line.split(' · ');
        return { title: bits.slice(0, 3).join(' · '), more: bits.slice(3).join(' · '), detail: ids[i] ? skillDetails(s, content, ids[i]) : '' };
    });
    return { rows, skills, freePoints: s.entities.pc.sheet.free_points || 0 };
}
