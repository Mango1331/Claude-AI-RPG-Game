// Avereth · Fachplan E · Simulator V2: player strategies (GPT-E-04). Decisions use only what the HUD shows the player:
// the combat board (labels, HP, bands, who struck him and how hard – the records he saw), his own sheet and potions,
// the damage ranges of his usable attacks (damagePreview) and whether an action is offered now (legality). Never hidden
// values (ATK/DEF/Initiative of foes, their intents, future dice).
//
// Profiles kept for comparability with V1 (Fachplan E):
//   V  vorsichtig: under 40 % HP a healing draught as main action, without draught a defensive Skill (alternating);
//      resource draught under 15 %; focus the weakest, area attack against 2+ foes.
//   A  entschlossen: as V without draught/defensive main actions.
//   AT Tränke vor Rast: A, draughts out of combat before the rest decision.
//   AN Notfalltrank: A, a healing draught under 25 % HP, never a defensive Skill.
// Class strategies (new, K):
//   WK Warrior: finish a foe the HUD shows killable this turn (fewer enemy actions), else the foe that hurt him most;
//      Cleave when 2+ foes stand engaged with him; Guard/Deflect only in real danger (under 45 % HP and struck by 2+ foes in
//      the last round, nothing killable); emergency draught when the next hit he has seen could kill him; retreat when
//      hopeless (under 15 %, no draught, foes' remaining HP over three of his best hits).
//   MK Mage: range first – a foe engaged with him that struck him: step away (minor) and cast (major) in one ordered
//      turn; Arcane Wave against 2+ foes in one band; MP management (cheapest damaging spell under 30 % MP unless a lance
//      kills; a mana draught only when he can cast nothing); Ward in real danger; same retreat rule.
//   RK Rogue: declared stealth before an encounter (solo), opening on the nearest reachable foe (a true Ambush only if
//      the product's check succeeded); then focus the killable/weakest; attack then Evasive Step (minor, away) in one
//      ordered turn when 2+ foes struck him or under 50 % HP; Fan of Blades against 3+ foes in a band; same retreat rule.
// Rest (all): before a section when under 70 % HP or 50 % of his resource (V1 rule), K also tops up to 90 % before a
// guard or boss; a companion under 70 % HP also asks for rest. Hours from rules.recovery, at most 8.

const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
const bi = (b) => Math.max(0, BANDS.indexOf(b));
const DEFENSIVE_PREF = { warrior: ['warrior.guard', 'warrior.deflect'], mage: ['mage.arcane_ward', 'mage.focused_ward'], rogue: ['rogue.evasive_step'] };
const AREA = { warrior: 'warrior.cleave', mage: 'mage.arcane_wave', rogue: 'rogue.fan_of_blades' };
const SINGLE = { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' };

export function strategies(L) {
  const c = L.c;
  const resKey = (v) => (v.me.cls === 'mage' ? 'mp' : 'sta');
  const resPct = (v) => (v.me[resKey(v)] / Math.max(1, v.me[resKey(v) === 'mp' ? 'maxMp' : 'maxSta']));
  const hpPct = (v) => v.me.hp / Math.max(1, v.me.maxHp);
  const avg = (p) => ((p.min + p.max) / 2) * (p.strikes || 1);

  /** best single-target attack against a foe from the HUD preview (usable now, after one approach) */
  function bestOn(api, foe) {
    const p = api.preview(foe.id).sort((a, b) => avg(b) - avg(a));
    for (const x of p) { const act = { kind: 'attack', skill: x.skill, target: foe.id, move: 'closer', move_target: foe.id }; if (api.legal(act)) return { act, p: x }; }
    return null;
  }
  function cheapest(api, foe, v) {
    const p = api.preview(foe.id).map((x) => ({ x, k: L.skillOf(c, x.skill, null) })).sort((a, b) => ((a.k?.cost?.amount || 0) - (b.k?.cost?.amount || 0)) || (avg(b.x) - avg(a.x)));
    for (const { x } of p) { const act = { kind: 'attack', skill: x.skill, target: foe.id, move: 'closer', move_target: foe.id }; if (api.legal(act)) return { act, p: x }; }
    return null;
  }
  function areaOn(api, v, minFoes) {
    const area = AREA[v.me.cls]; if (!v.skills.some((k) => k.id === area)) return null;
    const byBand = {}; for (const f of v.foes) (byBand[f.band] ||= []).push(f);
    const groups = Object.values(byBand).filter((g) => g.length >= minFoes).sort((a, b) => b.length - a.length || bi(a[0].band) - bi(b[0].band));
    for (const g of groups) for (const f of g) { const act = { kind: 'attack', skill: area, target: f.id, move: 'closer', move_target: f.id }; if (api.legal(act)) return act; }
    return null;
  }
  function defensive(api, v, last) {
    if (last && DEFENSIVE_PREF[v.me.cls].includes(last)) return null;
    for (const id of DEFENSIVE_PREF[v.me.cls]) if (v.skills.some((k) => k.id === id)) { const act = { kind: 'skill', skill: id }; if (api.legal(act)) return act; }
    return null;
  }
  const drinkAct = (api, kind) => { const act = { kind: 'item', item: `obj.sim.${kind}.pc` }; return api.legal(act) ? act : null; };
  const killable = (api, v) => v.foes.map((f) => ({ f, b: bestOn(api, f) })).filter((x) => x.b && x.b.p.min * (x.b.p.strikes || 1) >= x.f.hp);
  const threat = (v) => [...v.foes].sort((a, b) => (b.dealt - a.dealt) || (a.hp - b.hp));
  const weakest = (v) => [...v.foes].sort((a, b) => a.hp - b.hp || bi(a.band) - bi(b.band));

  /**
   * V1 policy, ported literally from Fachplan E simplanlib.mjs tactical() (V, A, AN): foes by current HP (weakest first);
   * under potionAt a healing draught, else a defensive Skill unless the last action was one; a resource draught under
   * 15 % (V1 did not gate it by potionAt); with 2+ foes every known area attack is tried on every foe with an approach
   * (Cleave declared on a caster out of reach steps toward it and strikes those engaged); then the best single attack
   * of the HUD preview on the weakest foe it can reach; else a step closer to the weakest.
   */
  function legacy({ potionAt = 0.4, defensive: useDef = true }) {
    let last = null;
    const DEF = new Set(Object.values(DEFENSIVE_PREF).flat());
    return {
      opening: () => ({ stealth: false }),
      firstAttack: (v, s, api) => openingAttack(v, s, api),
      act(v, s, api) {
        let a = null;
        const foes = [...v.foes].sort((x, y) => x.hp - y.hp);
        if (hpPct(v) < potionAt) {
          if (v.potions.hp > 0) a = drinkAct(api, 'hp');
          if (!a && useDef && !DEF.has(last)) for (const k of v.skills.filter((k) => DEF.has(k.id))) { const x = { kind: 'skill', skill: k.id }; if (api.legal(x)) { a = x; break; } }
        }
        if (!a && resPct(v) < 0.15 && v.potions.res > 0) a = drinkAct(api, 'res');
        if (!a && foes.length >= 2) outer: for (const k of v.skills.filter((k) => k.attack && k.area)) for (const f of foes) { const x = { kind: 'attack', skill: k.id, target: f.id, move: 'closer' }; if (api.legal(x)) { a = x; break outer; } }
        if (!a) outer2: for (const f of foes) {
          const p = api.preview(f.id).filter((x) => !(L.skillOf(c, x.skill, null)?.effects || []).some((e) => e.kind === 'area')).sort((x, y) => avg(y) - avg(x));
          for (const x of p) { const act = { kind: 'attack', skill: x.skill, target: f.id, move: 'closer' }; if (api.legal(act)) { a = act; break outer2; } }
        }
        if (!a && foes.length) a = { kind: 'move', dir: 'closer', target: foes[0].id };
        last = a?.skill || a?.kind; return a || { kind: 'hold' };
      },
    };
  }

  /** the declared attack that opens a fight: an area attack into a band of 2+, else his best single technique, else basic */
  function openingAttack(v, s, api, target = null) {
    const area = AREA[v.me.cls]; const single = SINGLE[v.me.cls];
    const known = new Set(Object.keys(s.entities.pc.sheet.skills));
    const byBand = {}; for (const f of v.foes) (byBand[f.band] ||= []).push(f);
    const near = [...v.foes].sort((a, b) => bi(a.band) - bi(b.band));
    const t = target || near[0];
    const band = byBand[t?.band] || [];
    const evolvedSingle = [...known].find((id) => id.startsWith(`${v.me.cls}.`) && id !== single && (L.skillOf(c, id, s)?.evolved_from === single || L.skillOf(c, id, s)?.rank === 'E') && L.skillOf(c, id, s)?.attack);
    const skill = band.length >= 2 && known.has(area) ? area : known.has(single) ? single : evolvedSingle || `${v.me.cls}.basic_attack`;
    return { kind: 'attack', skill, target: t.id, move: 'closer', move_target: t.id };
  }

  /** class strategies (K) */
  function classStrategy(cls, { stealth = cls === 'rogue', party = false, ablate = {} } = {}) {
    let last = null;
    const retreat = (v, api) => {
      if (ablate.noRetreat || hpPct(v) >= (ablate.retreatAt ?? 0.15) || (v.potions.hp > 0 && !ablate.retreatAnyway)) return null;
      const best = Math.max(1, ...v.foes.map((f) => { const b = bestOn(api, f); return b ? avg(b.p) : 0; }));
      const left = v.foes.reduce((n, f) => n + f.hp, 0);
      return left > 3 * best ? { kind: 'flee' } : null;
    };
    const emergency = (v, api) => (!ablate.noEmergency && v.potions.hp > 0 && hpPct(v) < 0.3 && v.maxHitTaken > 0 && v.me.hp <= v.maxHitTaken * 1.2 ? drinkAct(api, 'hp') : null);
    const danger = (v, ks) => !ablate.noDefensive && hpPct(v) < 0.45 && v.foes.filter((f) => f.struckLastRound).length >= 2 && !ks.length;
    const focus = (v) => (ablate.weakest ? weakest(v) : threat(v));
    return {
      opening: (v) => ({ stealth: stealth && !party && v.foes.length > 0 }),
      firstAttack(v, s, api) {
        const near = [...v.foes].sort((a, b) => bi(a.band) - bi(b.band));
        return openingAttack(v, s, api, near[0]);
      },
      act(v, s, api) {
        let a = retreat(v, api) || emergency(v, api);
        const ks = a ? [] : killable(api, v);
        if (!a && cls === 'mage') {
          const engaged = v.foes.filter((f) => f.band === 'ENGAGED' && f.dealt > 0);
          if (engaged.length && !ks.length && !ablate.noKite) {
            const tgt = (v.foes.filter((f) => f.band !== 'ENGAGED').length ? weakest(v) : threat(v))[0];
            const b = tgt && (resPct(v) < 0.3 ? cheapest(api, tgt, v) : bestOn(api, tgt));
            if (b) { const ph = { kind: 'attack', skill: b.act.skill, target: tgt.id, phase: [{ kind: 'move', dir: 'away', target: engaged[0].id }, { kind: 'attack', skill: b.act.skill, target: tgt.id }] }; if (api.legal(ph)) a = ph; }
          }
          if (!a && danger(v, ks)) a = defensive(api, v, last);
          if (!a && ks.length) a = ks.sort((x, y) => (y.f.dealt - x.f.dealt) || (x.f.hp - y.f.hp))[0].b.act;
          if (!a && v.foes.length >= 2 && resPct(v) >= 0.2) a = areaOn(api, v, 2);
          if (!a) { const t = focus(v)[0]; const b = t && (resPct(v) < 0.3 ? cheapest(api, t, v) : bestOn(api, t)); if (b) a = b.act; }
          if (!a && v.potions.res > 0) a = drinkAct(api, 'res');
        }
        if (!a && cls === 'warrior') {
          if (danger(v, ks)) a = defensive(api, v, last);
          if (!a && ks.length) a = ks.sort((x, y) => (y.f.dealt - x.f.dealt) || (x.f.hp - y.f.hp))[0].b.act;
          // a foe that strikes him from range: Cleave declared on it steps toward it and still strikes those engaged
          const shooter = !a && !ablate.noAdvance ? v.foes.filter((f) => f.band !== 'ENGAGED' && f.dealt > 0).sort((x, y) => y.dealt - x.dealt)[0] : null;
          if (shooter && v.foes.some((f) => f.band === 'ENGAGED') && v.skills.some((k) => k.id === AREA.warrior)) { const x = { kind: 'attack', skill: AREA.warrior, target: shooter.id, move: 'closer' }; if (api.legal(x)) a = x; }
          if (!a && v.foes.filter((f) => f.band === 'ENGAGED').length >= 2) a = areaOn(api, v, 2);
          if (!a) for (const f of focus(v)) { const b = bestOn(api, f); if (b) { a = b.act; break; } }
        }
        if (!a && cls === 'rogue') {
          let main = null;
          if (ks.length) main = ks.sort((x, y) => (y.f.dealt - x.f.dealt) || (x.f.hp - y.f.hp))[0].b.act;
          if (!main && v.foes.length >= 3) main = areaOn(api, v, 3);
          if (!main) for (const f of weakest(v)) { const b = bestOn(api, f); if (b) { main = b.act; break; } }
          const pressed = !ablate.noEvasive && (v.foes.filter((f) => f.struckLastRound).length >= 2 || hpPct(v) < 0.5);
          if (main && pressed && v.skills.some((k) => k.id === 'rogue.evasive_step')) {
            const ph = { kind: 'attack', skill: main.skill, target: main.target, phase: [{ kind: 'attack', skill: main.skill, target: main.target }, { kind: 'skill', skill: 'rogue.evasive_step', dir: 'away' }] };
            if (api.legal(ph)) main = ph;
          }
          a = main;
        }
        if (!a && v.foes.length) a = { kind: 'move', dir: 'closer', target: [...v.foes].sort((x, y) => bi(x.band) - bi(y.band))[0].id };
        last = a?.skill || a?.kind; return a || { kind: 'hold' };
      },
    };
  }

  /** hours of rest that bring him (and a companion) back over the thresholds (rules.recovery), at most 8 */
  function restHoursFor(s, { hp = 0.7, res = 0.5, topUp = null } = {}, need = false) {
    const pct = c.rules.recovery.per_hour_pct;
    const who = ['pc', ...Object.values(s.party?.members || {}).filter((m) => m.mode === 'follow' && s.entities[m.who]?.status !== 'dead').map((m) => m.who)];
    let hours = 0;
    for (const id of who) {
      const sh = s.entities[id]?.sheet; if (!sh) continue;
      const dv = L.deriveCharacter(sh, c); const max = { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta };
      const rk = sh.class === 'mage' ? 'mp' : 'sta';
      const low = sh.hp / max.hp < (topUp ?? hp) || (id === 'pc' && sh[rk] / max[rk] < (topUp ? Math.min(topUp, 0.8) : res));
      if (!low && !need) continue;
      if (!low) continue;
      const targetHp = Math.min(1, (topUp ?? hp) + (topUp ? 0 : 0.2)); const targetRes = Math.min(1, (topUp ? Math.min(topUp, 0.8) : res) + (topUp ? 0 : 0.3));
      let h = 0; const cur = { hp: sh.hp, mp: sh.mp, sta: sh.sta };
      while (h < 8 && (cur.hp / max.hp < targetHp || (id === 'pc' && cur[rk] / max[rk] < targetRes))) { h++; for (const k of ['hp', 'mp', 'sta']) cur[k] = Math.min(max[k], cur[k] + Math.floor(max[k] * pct[k] / 100)); }
      hours = Math.max(hours, Math.max(1, h));
    }
    return hours;
  }

  const restPolicy = (mode, ablate = {}) => (v, s, next) => {
    if (mode === 'none') return 0;
    if (mode === 'K' && !ablate.noTopUp && (next.role === 'guard' || next.role === 'boss')) return restHoursFor(s, { topUp: 0.9 });
    return restHoursFor(s, {});
  };

  /**
   * make(profile, cls, {rest, party}) – profile: V | A | AT | AN | K; rest: 'needed' | 'none'
   */
  function make(profile, cls, { rest = 'needed', party = false, stealth = undefined, ablate = {} } = {}) {
    const base = profile === 'V' ? legacy({ potionAt: 0.4, defensive: true })
      : profile === 'A' || profile === 'AT' ? legacy({ potionAt: 0, defensive: false })
      : profile === 'AN' ? legacy({ potionAt: 0.25, defensive: false })
      : classStrategy(cls, { party, ablate, ...(stealth !== undefined ? { stealth } : {}) });
    if (stealth !== undefined && profile !== 'K') base.opening = (v) => ({ stealth: stealth && v.foes.length > 0 });
    base.restHours = restPolicy(rest === 'none' ? 'none' : profile === 'K' ? 'K' : 'needed', ablate);
    base.beforeSection = profile === 'AT' ? (v) => {
      return { drink: ['hp', 'hp', 'hp', 'res', 'res', 'res'], until: { hp: 0.7, res: 0.5 } };
    } : null;
    base.name = `${profile}${rest === 'none' ? '0' : ''}${base.opening({ foes: [1], me: { cls } }).stealth ? '+S' : ''}`;
    return base;
  }

  return { make, restHoursFor };
}
