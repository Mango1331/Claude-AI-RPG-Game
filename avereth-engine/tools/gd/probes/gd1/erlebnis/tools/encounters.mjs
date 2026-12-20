import fs from 'fs';
const ev = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const encs = {}; let cur = null;
const skillUse = {}; let pcActions = 0, repeatSame = 0, lastSkill = null;
const xpEv = []; const coin = []; const levels = [];
for (const b of ev) for (const e of b.events || []) {
  if (e.t === 'encounter.started') {
    const en = e.d.encounter; cur = en.id;
    const foes = Object.values(en.combatants).filter(c => c.side !== 'pc' && c.id !== 'pc');
    encs[cur] = { i: b.i, foes: foes.map(f => `${f.name || f.id}(L${f.fixed?.level}${f.fixed?.rank||''}${f.fixed?.type&&f.fixed.type!=='normal'?','+f.fixed.type:''})`), hp0: en.combatants.pc.current.hp, max: en.combatants.pc.fixed.max_hp, lvl: en.combatants.pc.fixed.level, rounds: 0, pcSkills: [], ambush: null, enemyStrikes: 0, dmgTaken: 0, hpMin: en.combatants.pc.current.hp };
  }
  if (e.t === 'outcome.recorded' && e.d.outcome?.kind === 'combat' && cur) {
    const o = e.d.outcome; const E = encs[cur];
    if (o.started) E.ambush = !!o.started.ambush;
    for (const r of o.records || []) {
      E.rounds = Math.max(E.rounds, r.round);
      if (r.actor === 'pc' && r.kind === 'attack') { E.pcSkills.push(r.skill_name); pcActions++; skillUse[r.skill_name] = (skillUse[r.skill_name] || 0) + 1; if (r.skill_name === lastSkill) repeatSame++; lastSkill = r.skill_name; }
      if (r.actor === 'pc' && r.kind !== 'attack') { E.pcSkills.push('['+r.kind+']'); }
      if (r.actor !== 'pc' && r.kind === 'attack') for (const s of r.strikes || []) if (s.target === 'pc') { E.enemyStrikes++; E.dmgTaken += s.final; E.hpMin = Math.min(E.hpMin, s.hp_after); }
    }
  }
  if (e.t === 'encounter.ended') { const E = encs[e.d.id]; if (E) { E.end = e.d.summary; E.iEnd = b.i; } lastSkill = null; }
  if (e.t === 'xp.changed') xpEv.push({ i: b.i, ...e.d });
  if (e.t === 'level.up') levels.push({ i: b.i, ...e.d });
}
let tot = { n: 0, rounds: 0, dmg: 0, ambush: 0, nearDeath: 0 };
for (const [id, E] of Object.entries(encs)) {
  tot.n++; tot.rounds += E.rounds + 1; tot.dmg += E.dmgTaken; if (E.ambush) tot.ambush++; if (E.hpMin / E.max < 0.3) tot.nearDeath++;
  console.log(`${id} M${E.i}-${E.iEnd} L${E.lvl} foes=${E.foes.length} [${E.foes.join(', ')}] ambush=${E.ambush} rounds=${E.rounds + 1} HP ${E.hp0}->min ${E.hpMin}/${E.max} taken=${E.dmgTaken} enemyHits=${E.enemyStrikes} xp=${E.end?.xp_awarded} dead=${E.end?.pc_dead} pc=[${E.pcSkills.join('>')}]`);
}
console.log('TOTAL', JSON.stringify(tot), 'pcAttackActions', pcActions, 'sameSkillAsPrev', repeatSame, 'skillUse', JSON.stringify(skillUse));
console.log('levelups', levels.map(l => `M${l.i}:${l.level ?? l.to ?? JSON.stringify(l).slice(0,40)}`).join(' '));
