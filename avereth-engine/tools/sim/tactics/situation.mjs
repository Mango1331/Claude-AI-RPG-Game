// A combat situation in the adventurer's scene: the foes stand where he is, as the product has them after a reply
// reported them (port of Simulator V2 spawn): one creature.new per group through applyWorld (the extractor's delta,
// species word mapping back to the body plan), then level and type fixed (entity.updated) and the profile drawn by the
// engine (materialise). Mixed groups are several groups of one situation; they share one group id, so the engine's
// groupJoiners treat them as one hostile group. Persons (NPC foes) come by person.new with a template role and a hostile
// attitude, their sheet by materialise.
//
// Placing foes is a LAB MAPPING of what a narrator reports (status "lab"); their profiles, levels' effects, gear,
// sheets and everything after are the engine's.
//
// situation = {tag, band='MEDIUM', opening='pc'|'foe', foes: [{anchor, species?, level, count=1, type='normal', band?} |
//              {npc: template, cls?, level, count=1, band?}]}
// level: a number, [lo, hi] (drawn by the situation's lab stream), or null (the engine draws it as materialise does:
// a creature's population window, else its area's, else the content rule); for a person 'encounter': the level the world
// sets for a new hostile person at an open PULSE danger (world.js: npcgen.js encounterHumanLevel on the area's levels).
// species: the narrator's word for them (e.g. a contract's "slate crow" on the body plan raptor); default a word that maps back.
import { applyWorld } from '../../../src/v4/world.js';
import { materialise } from '../../../src/engine.js';
import { speciesAnchor, npcTemplate } from '../../../src/content.js';
import { encounterHumanLevel, roadHumanWindow } from '../../../src/npcgen.js';
import { encounterArea } from '../../../src/v4/domain.js';
import { Dice } from '../../../src/rng.js';
import { seedOf } from '../core/rng.mjs';

const speciesCache = new WeakMap();
/** A species word the product maps back to this body plan (content.js speciesAnchor), as a narrator would name it. */
export function speciesFor(c, id) {
  let m = speciesCache.get(c); if (!m) speciesCache.set(c, (m = new Map()));
  if (m.has(id)) return m.get(id);
  const a = c.anchors.get(id);
  if (!a) throw Error(`unknown anchor ${id}`);
  const words = [...(a.aliases || []), a.name, id.replace(/_/g, ' ')].map((x) => String(x).toLowerCase());
  const w = words.find((x) => speciesAnchor(c, x, id)?.id === id);
  if (!w) throw Error(`no species word maps to anchor ${id}`);
  m.set(id, w);
  return w;
}

function bookWorld(adv, delta, prose) {
  const report = state => applyWorld(state, adv.c, { deltas: [delta] }, { msg: 0, prose });
  const w = report(adv.s);
  // A local field action may leave no planner outcome. The legacy reader then folds a
  // whole skittish flock into background fauna despite the explicit threat. In this
  // case alone, discard the unbooked reading and use the planner's threat semantics.
  // Book only its events, so the temporary context never becomes an action or a GO.
  if (!adv.s.last?.outcome && delta.type === 'creature.new' && delta.threat === true &&
      w.events.some(e => e.t === 'fact.asserted' && e.d.fact?.p === 'background_fauna')) {
    const current = report({ ...adv.s, last: { ...adv.s.last, outcome: { kind: 'v4', auth: { c: true } } } });
    adv.journal.book(current.events, { module: 'tactics', cause: 'spawn', observe: false });
    return current;
  }
  if (w.state) adv.journal.adopt(w.state, w.events || [], { module: 'tactics', cause: 'spawn' });
  else adv.journal.book(w.events || [], { module: 'tactics', cause: 'spawn' });
  return w;
}

/** Put the situation's foes into his scene. Returns {ids, groups:[{spec, ids}], notes}. */
export function spawn(adv, situation) {
  const c = adv.c, tag = situation.tag || `s${adv.counters.spawn || 0}`;
  adv.count('spawn');
  const lab = adv.streams.get(`situation:${tag}`);
  const ids = [], groups = [], notes = [], refOf = {}, returned = [];
  let mainGroup = null;
  for (const [k, g] of (situation.foes || []).entries()) {
    const n = g.count ?? 1;
    const band = g.band || situation.band || 'MEDIUM';
    const levels = Array.from({ length: n }, () => (Array.isArray(g.level) ? lab.int(g.level[0], g.level[1]) : g.level === 'encounter' ? null : g.level ?? null));
    let made, back = [];
    if (g.npc) {
      made = [];
      for (let i = 0; i < n; i++) {
        const ref = `per.${tag}_${k}_${i}`;
        // a first name of their own for each member of a group (src/skill_composer.js names a signature technique by the first
        // name; two of the same first name and step would define one skill twice, src/state.js: a product edge case, reported)
        const w = bookWorld(adv, { type: 'person.new', ref, name: `${i ? FIRST[(i - 1) % FIRST.length] : g.name || 'Brigand'} ${tag}${k}${i}`, role: g.npc, desc: [`a hostile ${g.npc}`], present: true, band }, `A hostile ${g.npc} stands in his way.`);
        const id = (w.events || []).find((e) => e.t === 'entity.created')?.d.entity.id;
        if (!id) throw Error(`npc ${g.npc} not created: ${JSON.stringify(w.rejected || []).slice(0, 200)}`);
        made.push(id);
        // the world's level for a new hostile person at an open PULSE danger (world.js), with the world's own key
        if (g.level === 'encounter') levels[i] = encounterHumanLevel(npcTemplate(c, 2, g.npc), roadHumanWindow(c, encounterArea(adv.s, adv.s.scene.at)?.encounter_levels, g.land), `${adv.s.rng.seed}|${adv.s.scene.at}|${id}`);
      }
      adv.journal.book(made.flatMap((id, j) => [
        { t: 'entity.updated', d: { id, set: { template: g.npc, group: mainGroup ||= `grp.${tag}`, ...(g.cls ? { class: g.cls } : {}), ...(levels[j] ? { level: levels[j] } : {}) } } },
        { t: 'relation.set', d: { rel: { id: `rel.${id}.attitude.pc`, a: id, type: 'attitude', b: 'pc', value: -100, since: { turn: adv.s.turn, minute: adv.s.clock.minute }, history: [] } } },
        { t: 'scene.position', d: { id, band, cover: 'none' } },
        // a hostile person is a marked threat of the scene (as the road and the story mark them): without it an area
        // attack at him opens the fight with him as a bystander (src/v4/scene_handles.js sideOf/tacticalHere)
        { t: 'scene.tactical', d: { id, relevant: true, threat: true } },
      ]), { module: 'tactics', cause: 'spawn' });
    } else {
      const a = c.anchors.get(g.anchor);
      if (!a) throw Error(`unknown anchor ${g.anchor}`);
      const joinRef = refOf[a.id];
      const delta = { type: 'creature.new', ref: joinRef || `cre.${tag}_${k}`, ...(joinRef ? { more: true } : {}), species: g.species || speciesFor(c, a.id), anchor: a.id, count: n,
        threat: true, present: true, life_stage: 'adult', population: 'independent', desc: Array.from({ length: n }, () => `a ${a.name.toLowerCase()}`), band };
      const w = bookWorld(adv, delta, `${n} ${a.name} ahead.`);
      made = (w.events || []).filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
      // world.js Patch 5/BACK-01: a living group of this kind he left at this very place a short while ago comes back as
      // itself, hurt as it was (scene.entered), and only those beyond it are new. They stay as the product has them
      // (level, profile, wounds); the situation's level and type apply to the new ones only
      back = (w.events || []).filter((e) => e.t === 'scene.entered' && !made.includes(e.d.id) && adv.s.entities[e.d.id]?.anchor === a.id).map((e) => e.d.id);
      if (made.length + back.length !== n) throw Error(`spawn ${g.anchor}: ${made.length}+${back.length}/${n} ${JSON.stringify(w.rejected || []).slice(0, 300)}`);
      if (back.length) notes.push(`${back.join(', ')}: the product brought back the ${g.anchor} he left here before (world.js Patch 5), hurt as it was`);
      refOf[a.id] ||= `cre.${tag}_${k}`;
      const group = adv.s.entities[made[0] || back[0]].group || `cre.${tag}_${k}`;
      mainGroup ||= group;
      adv.journal.book(made.map((id, j) => ({ t: 'entity.updated', d: { id, set: { ...(levels[j] ? { level: levels[j] } : {}), type: g.type || 'normal', profile: null, ...(group !== mainGroup || !adv.s.entities[id].group ? { group: mainGroup } : {}) } } })),
        { module: 'tactics', cause: 'spawn' });
    }
    // the engine draws profiles/sheets with the situation's own dice (never the fight's)
    const dice = new Dice(seedOf(adv.seed, tag, k));
    // one by one, as the product's emit applies each event at once (engine.js): two members drawing the same
    // technique must see each other's id (skill_composer.js freeId), else both book dyn.<same> and state.js refuses
    for (const id of made) {
      const ev = [];
      materialise(adv.s, c, dice, (e) => ev.push(e), id);
      adv.journal.book(ev, { module: 'tactics', cause: 'spawn' });
    }
    for (const id of made) {
      const e = adv.s.entities[id];
      if (!g.npc && e.anchor !== g.anchor) notes.push(`${id}: the product read the body plan ${e.anchor} for ${g.anchor}`);
    }
    const all = [...made, ...back];
    returned.push(...back);
    ids.push(...all);
    groups.push({ spec: g, ids: all });
  }
  return { ids, groups, notes, returned };
}

/** What a situation's foes are, as rows (anchor/template, level, type) after the engine drew them. */
export function foeRows(adv, ids) {
  return ids.map((id) => { const e = adv.s.entities[id]; return { id, anchor: e.anchor || null, npc: e.template || null, level: e.profile?.level ?? e.sheet?.level ?? e.level ?? null, type: e.type || 'normal' }; });
}

/** The case keys of a situation (situationOf). */
const FIRST = ['Corwin', 'Dalla', 'Edrik', 'Fenna', 'Garet', 'Hilde', 'Ivo', 'Jorun'];
export const SITUATION_KEYS = ['foes', 'npc', 'foe', 'gap', 'count', 'type', 'band', 'opening', 'behaviour'];

/** The situation of a case: explicit foes, or one foe kind with count and level gap. */
export function situationOf(cs) {
  const foes = cs.foes || [{ ...(cs.npc ? { npc: cs.npc } : { anchor: cs.foe || 'wolf' }), level: Math.max(1, (cs.level || 1) + (cs.gap ?? 0)), count: cs.count ?? 1, ...(cs.type && cs.type !== 'normal' ? { type: cs.type } : {}) }];
  return { foes, band: cs.band || 'MEDIUM', ...(cs.opening ? { opening: cs.opening } : {}), ...(cs.behaviour ? { behaviour: cs.behaviour } : {}) };
}
