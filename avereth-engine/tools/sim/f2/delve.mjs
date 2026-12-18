// Frontier II. One paid Guild expedition from L1. No laboratory contracts, magic
// refills or artificial dungeon rosters. V4 owns gate, movement, slots and rewards.
import { createAdventurer } from '../core/adventurer.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { adventure } from '../adventure/loop.mjs';
import { accept, turnIn, enterHall, leaveHall, register, readBoard } from '../adventure/guild.mjs';
import { check } from '../adventure/invariants.mjs';
import { econModel } from '../econ/model.mjs';
import { town, hpPotions, inputsOf } from '../econ/career.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { develop, buildOf } from '../progression/develop.mjs';
import { journey, placeAt } from '../travel/journey.mjs';
import { fight } from '../tactics/fight.mjs';
import { playerTurnV4, replyTurnV4 } from '../../../src/v4/turn.js';
import { gateState, entryGroup, syncEvents, insideOf } from '../../../src/v4/living.js';
import { sectionExits } from '../../../src/v4/sections.js';
import { contractSettlement } from '../../../src/v4/guild.js';
import { passivesOf } from '../../../src/passives.js';
import { deriveCharacter } from '../../../src/derived.js';
import { membership } from '../../../src/v4/domain.js';

const homes = ['loc.glassmere', 'loc.ashbridge', 'loc.alderwatch'];
const sum = list => list.reduce((n, x) => n + x, 0);
const before = a => ({
  hp: a.pc.hp, mp: a.pc.mp, sta: a.pc.sta, level: a.pc.level, gold: a.pc.gold,
  potions: hpPotions(a), xp: sum(Object.values(a.journal.totals().xp)), minute: a.minute, inputs: inputsOf(a),
});
const book = (a, events, cause) => a.journal.book(events, { module: 'delve', cause });
function validate(cs) {
  if (!['mage','warrior','rogue'].includes(cs.cls)) throw Error('Choose a starting class.');
  if (!homes.includes(cs.home ?? homes[0])) throw Error('Choose a home with a local dungeon.');
  if (![1,2].includes(cs.floor ?? 1)) throw Error('Only local floors 1 and 2 are covered.');
  if (![0,1,2].includes(cs.companions ?? 0)) throw Error('companions: 0, 1 or 2');
  if (cs.prelude != null && !(Number.isInteger(cs.prelude) && cs.prelude >= 0 && cs.prelude <= 15))
    throw Error('prelude: 0–15 completed Guild notices from L1');
  for (const k of ['rest','shop']) if (cs[k] != null && typeof cs[k] !== 'boolean') throw Error(k + ': boolean');
}
function road(a, to) {
  // A scripted V4 GO has already been resolved. The next road leg is a separate
  // input. Open its turn without a second GO or PULSE draw: journey owns both.
  // Otherwise applyWorld would replay the old destination at the first road halt.
  if (a.s.last?.outcome?.auth?.go || a.s.last?.outcome?.auth?.gos?.length) {
    const t = playerTurnV4(a.s, a.c, 'I travel to ' + a.s.places[to].name + '.', { c:true, commands:[], skipPulse:true });
    a.journal.adopt(t.state, t.events, {module:'delve', cause:'road-turn'});
  }
  const x = journey(a, { to, danger: { choice: 'judge' } });
  a.count('inputs.travel', (x.stretches?.length || 0) + x.halts.length);
  for (const h of x.halts) if (h.fight) a.count('inputs.fight', h.fight.decisions);
  return { outcome: x.outcome, minutes: x.minutes, at: x.at, halts: x.halts, rests: x.rests };
}

// A scripted reply like tests/v4/patch8_lib.js, limited to a pre-authorised
// arrival and the precise slot the engine reserved, including a wandering patrol.
// No answer specifies success, levels, HP, quantities of loot or quest credit.
function act(a, root, command, quote, cause) {
  const start = a.minute;
  const t = playerTurnV4(a.s, a.c, quote, { c: true, commands: [{ seq:1, ...command, quote }] });
  a.count(cause === 'rest' ? 'inputs.rest' : 'inputs.site');
  const go = t.outcome?.auth?.gos?.[0];
  const move = command.type === 'go';
  if (!t.outcome) return { refused: t.command?.panels?.[0] || 'not resolved' };
  a.journal.adopt(t.state, t.events, {module:'delve', cause});
  if (move && !go) return { refused: t.outcome.actions[0] };
  const d = a.s.dungeons[root], ahead = d.ahead?.turn === a.s.turn ? d.ahead : null;
  const slot = ahead && d.run.floors[ahead.floor].slots.find(s => s.id === ahead.slot);
  // PULSE wander meets the party HERE (pulse.js). The extractor reports a
  // stop before setting out, so the reserved creatures bind on the right floor.
  const halt = move && ahead?.wander;
  const expected = move && !halt ? {1:{arrived:true, at:go.to || null, with:null}} : {};
  const deltas = halt ? [{seq:1,type:'halt',step:go.seq,minutes:0}] : [];
  if (slot && !slot.entities.length) {
    if (slot.roster) throw Error('A mixed slot needs the full roster adapter.');
    deltas.push({seq:2, type:'creature.new', ref:slot.ref, species:slot.species, anchor:slot.anchor,
      desc:[slot.species], count:slot.count, present:true, band:'MEDIUM', threat:true});
  }
  const reply = replyTurnV4(a.s, a.c, {expected,deltas}, {prose: halt ? 'The patrol reaches them before they can leave.' : move ? 'The party walks on.' : 'The party pauses.'});
  if (halt && reply.state.scene.at !== a.s.scene.at) throw Error('A wandering encounter cannot move to the destination.');
  a.journal.adopt(reply.state, reply.events, {module:'delve', cause});
  const ids = slot ? a.s.dungeons[root].run.floors[ahead.floor].slots.find(s => s.id === slot.id).entities : [];
  if (slot && !slot.entities.length && ids.length !== slot.count)
    throw Error('The promised slot was not bound: ' + JSON.stringify(reply.rejected).slice(0,200));
  const live = ids.filter(id => a.s.scene.present.includes(id) && a.s.entities[id].status === 'alive');
  if (live.some(id => a.s.entities[id].slot?.dungeon !== root || a.s.entities[id].slot.id !== slot.id))
    throw Error('Foreign dungeon slot');
  return { to: a.s.scene.at, floor: ahead?.floor, minutes: a.minute - start, slot: slot?.id || null, wander: !!ahead?.wander,
    interrupted: !!halt || t.events.some(e => e.t === 'pulse.rolled' && e.d.halt), ids: live };
}

function resolveRoom(a, step, row, build) {
  const begin = a.journal.raw.length;
  const f = fight(a, {existing:step.ids, opening:'foe', tag:'delve.' + step.slot}, {path:'play', trace:'none'});
  a.count('inputs.fight', f.decisions);
  row.fights.push({slot:step.slot, wander:step.wander, foes:f.foes, level:f.pc_level, outcome:f.outcome, rounds:f.rounds,
    executed:f.executed, skills:f.strikes.skills, hp:f.before.hp, before:f.before, after:f.after,
    xp:f.xp, gold:f.gold, potions:f.items_used, rejections:f.rejections, fallbacks:f.fallbacks});
  if (f.outcome === 'win') develop(a, build, begin);
  return f.outcome;
}

function explore(a, q, row, cs) {
  const root = q.dungeon;
  syncEvents(a.s, a.c, e => book(a, [e], 'gate'), {touch:[root]});
  const group = entryGroup(a.s, {c:true}), g = gateState(a.s, a.c, root, {group});
  row.gate = {group, fee:a.s.dungeons[root].gate.fee_gold, waived:g.waived?.id || null,
    refused:g.refuse || null, due:g.fee || 0, occupancy:g.occupancy.total};
  if (g.refuse || g.fee) return 'gate'; // never assume a fee was paid
  const ready = () => contractSettlement(a.s, a.c, a.s.quests[q.id]).ok;
  for (let k=0; k<24; k++) {
    // The current public exits identify the stairs. No peek at unvisited slots.
    const down = sectionExits(a.s).some(s => s.startsWith('down to level '));
    const previous = a.s.scene.at;
    const step = act(a, root, {type:'go',to:{new:down ? 'down':'on'}}, down ? 'I go down.' : 'I go on.', 'section');
    row.steps.push(step);
    if (step.refused || (a.s.scene.at === previous && !step.wander)) return 'blocked';
    if (!step.ids.length) continue;
    const outcome = resolveRoom(a, step, row, cs.build);
    if (outcome !== 'win') return outcome;
    if (ready()) return 'ready';
    if (a.pc.level >= 30) return 'rank_limit';
    const risk = a.profile.risk;
    const depleted = () => {
      const d = deriveCharacter(a.pc, a.c);
      return a.pc.hp / d.maxHp < risk.restBelow || a.pc.mp / d.maxMp < risk.restBelow || a.pc.sta / d.maxSta < risk.restBelow;
    };
    if (cs.rest && depleted()) {
      const pause = act(a, root, {type:'activity',kind:'rest',minutes:120}, 'I rest for two hours.', 'rest');
      row.rests.push(pause);
      if (pause.ids?.length) {
        const patrol = resolveRoom(a, pause, row, cs.build);
        if (patrol !== 'win') return patrol;
        if (ready()) return 'ready';
        if (a.pc.level >= 30) return 'rank_limit';
      }
    }
    if (!hpPotions(a) && a.pc.hp < deriveCharacter(a.pc,a.c).maxHp * risk.turnBackAt) return 'retreat';
  }
  return 'limit';
}

function loot(a, from) {
  const out = [];
  for (const e of a.journal.raw.slice(from)) {
    const o = e.t === 'object.created' ? e.d.object : e.t === 'object.added' ? a.s.objects[e.d.id] : null;
    if (o?.source?.how !== 'loot') continue;
    out.push({id:o.id, what:o.name, holder:o.holder?.entity || null, qty:e.d.qty ?? o.qty ?? 1, piece:o.profile?.piece_id || null});
  }
  return out;
}

export async function delve(cs, { c, seed, profile = resolveProfile(cs.profile, cs.profile_overrides) }) {
  validate(cs);
  const { home=homes[0], prelude=0, floor=1, shop=false } = cs;
  const companions = ['warrior','mage'].slice(0,cs.companions ?? 0).map(cls => ({cls}));
  const a = createAdventurer(c, {cls:cs.cls, kit:cs.kit || 'aoe', stats:buildOf(cs.build).stats, companions}, {seed,profile});
  const initial = before(a), model = await econModel();
  const row = { cls:cs.cls, initial, prelude, home, companions:companions.length, floor, purchases:[], fights:[], steps:[],
    rests:[], loot:[], gross:0, pay:0, quest_xp:0, cleared:false, reached:false, returned:false, source:'guild' };
  const finish = outcome => {
    const violations = check(a, 'delve', {gold0:initial.gold}).filter(v => !(v.rule === 'alive' && a.pc.hp === 0));
    if (violations.length) throw Error('delve: ' + JSON.stringify(violations));
    const totals = a.journal.totals(), end = before(a);
    // Keep gross career totals separate from this trip and the immediately preceding market visit.
    if (row.pre_market) row.trip = { net:end.gold-row.pre_market.gold, xp:end.xp-row.pre_market.xp,
      minutes:end.minute-row.pre_market.minute, inputs:end.inputs-row.pre_market.inputs,
      room_xp:sum(row.fights.map(f => f.xp.pc || 0)), room_gold:sum(row.fights.map(f => f.gold)) };
    if (a.minute !== initial.minute + sum(Object.values(totals.minutes))) throw Error('Inconsistent clock');
    return {...row, outcome, end, crossed_30:end.level>=30, minutes:a.minute-initial.minute, inputs:inputsOf(a), level:a.pc.level, gold:a.pc.gold,
      paid:row.gross>0, net:a.pc.gold-initial.gold, xp:sum(Object.values(totals.xp)), gold_by:totals.gold, xp_by:totals.xp,
      minutes_by:totals.minutes, passives:passivesOf(a.pc).map(p=>p.id), companion_status: Object.values(a.s.party?.members || {}).map(m => a.s.entities[m.who]?.status)};
  };
  if (!placeAt(a,home) && a.s.scene.at !== home) throw Error('Unable to start in ' + home);
  // Identical optional prelude in both purchase arms. No potion or upgraded equipment at creation.
  const starter = {...STRATEGIES.sofortkaeufer, comfort:0, sell:0, potion_stock:0, gear:'none'};
  if (prelude) {
    const r = adventure(a,model,{home, strategy:starter, build:cs.build, maxContracts:prelude+3, maxDays:30, stopLevel:30,
      fallback:'wait', encounter:'groups', kinds:['hunt','catch','drive'], stopTurnIns:prelude, deathPolicy:'end', danger:{choice:'judge'}});
    if (r.fallbacks || r.violations.length) throw Error('Unexpected prelude state ' + JSON.stringify(r.violations));
    row.prior = r.contracts.map(x => ({ id:x.id, kind:x.kind, outcome:x.outcome, pay:x.pay, xp:x.quest_xp }));
    row.idle_minutes = r.idle_minutes;
    row.registration = r.registration.fee;
    if (a.pc.level >= 30) return finish('prelude_rank_limit');
    if (row.prior.filter(x => x.outcome === 'done').length < prelude || a.s.scene.at !== home) return finish('prelude_'+r.ended);
  } else {
    enterHall(a);
    const paid = register(a);
    row.registration = paid.fee;
    if (!paid.ok) return finish('registration');
    leaveHall(a);
  }
  const visit = { purchases:row.purchases, sales:[], targets:[], refused:[], unmet:{}, worn_later:[], assumptions:new Set() };
  row.pre_market = before(a);
  town(a,model,shop ? {...STRATEGIES.sofortkaeufer, reserve:0, comfort:0, potion_stock:1} : starter,visit);
  row.sales = visit.sales;
  row.unmet = visit.unmet;
  row.worn_later = visit.worn_later;
  row.gear = a.describe().gear;
  row.skills = a.describe().skills;
  enterHall(a);
  const b = readBoard(a);
  row.board = {rank:membership(a.s)?.rank, listed:b.listed.length, offers:b.listed.filter(q => q.clear || q.target).map(q => q.id)};
  const q = b.listed.find(x => x.floor === floor && c.dungeons.get(x.dungeon)?.near === home &&
    x.objectives?.length === 1 && (x.clear || x.target));
  if (!q) return finish('no_notice');
  row.notice = {id:q.id, block:q.objectives[0].block, site:q.dungeon, level:q.level, ...q.settle.full};
  if (accept(a,q).status !== 'resolved') return finish('refused');
  leaveHall(a);
  row.start = before(a);
  row.outbound = road(a,q.dungeon);
  if (row.outbound.outcome !== 'arrived') return finish('out_'+row.outbound.outcome);
  row.reached = true;
  const entered = a.journal.raw.length;
  row.work = explore(a,q,row,cs);
  // Each wandering group comes from a distinct free slot. Keep the decision
  // to leave after resolving it, even on a failed quest or flight from combat.
  let last = row.work;
  while (last !== 'death' && last !== 'unfinished' && insideOf(a.s,q.dungeon)) {
    row.exit = act(a,q.dungeon,{type:'go',to:q.dungeon},'I return to the gate.','exit');
    if (!row.exit.wander) break;
    const stops = row.exit_halts ||= [];
    if (!row.exit.ids.length || stops.some(x => x.ids.some(id => row.exit.ids.includes(id))))
      throw Error('Expected a new patrol before leaving.');
    stops.push(row.exit);
    last = resolveRoom(a,row.exit,row,cs.build);
  }
  row.loot = loot(a,entered);
  row.gear_rolls = a.journal.raw.slice(entered).filter(e => e.t === 'dungeon.gear_checked')
    .map(e => ({floor:e.d.floor, piece:e.d.piece || null}));
  row.cleared = !!a.s.dungeons[q.dungeon].run.floors[floor]?.cleared;
  if (last === 'death' || last === 'unfinished') return finish(last);
  if (a.s.scene.at !== q.dungeon) return finish('exit_blocked');
  row.back = road(a,home);
  if (row.back.outcome !== 'arrived' || a.s.scene.at !== home) return finish('back_'+row.back.outcome);
  row.returned = true;
  enterHall(a);
  if (row.work !== 'ready') return finish(row.work);
  const g = a.pc.gold, cursor = a.journal.raw.length;
  const r = turnIn(a,q);
  if (r.status !== 'resolved') return finish('refused_proof');
  const receipts = r.events.filter(e => e.t === 'transaction.completed' && e.d.quest === q.id && e.d.from === 'guild');
  if (receipts.length !== 1 || receipts[0].d.gold !== q.settle.full.pay_gold ||
      !r.events.some(e => e.t === 'proof.checked' && e.d.ok && e.d.quest === q.id) ||
      a.s.quests[q.id].status !== 'completed') throw Error('Missing or inconsistent receipt');
  row.gross = receipts[0].d.gold;
  row.pay = a.pc.gold - g;
  row.quest_xp = sum(r.events.filter(e => e.t === 'xp.changed' && e.d.id === 'pc' && e.d.quest === q.id).map(e => e.d.amount));
  row.shares = r.events.filter(e => ['xp.changed','coin.changed'].includes(e.t) && e.d.id !== 'pc')
    .map(e => ({who:e.d.id, ...(e.t === 'xp.changed' ? {xp:e.d.amount}:{gold:e.d.delta})}));
  row.proof = a.s.quests[q.id].perf;
  if (!row.proof?.length || row.pay + sum(row.shares.map(x=>x.gold || 0)) !== row.gross ||
      row.quest_xp + sum(row.shares.map(x=>x.xp || 0)) !== q.settle.full.xp)
    throw Error('Unaccounted Guild shares or missing performance.');
  develop(a,cs.build,cursor);
  return finish('done');
}

export const delveTask = { keys:['cls','kit','build','companions','rest','shop','home','prelude','floor'], check:validate, run:delve };
