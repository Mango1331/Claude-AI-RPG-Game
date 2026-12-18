// Experiments T2 (when should the player flee?) and T3 (foe behaviour overlays vs. the productive baseline).
// node exp_behaviour.mjs <n> <out.json> [t2|t3]
// T3 overlays are research-only: they set the narrated intents the product already honours (enc.intents flee) before the
// foes' Turns. The productive baseline (overlay null) is the current NPC AI on planner path c: it fights to the death.
import fs from 'node:fs';
import { build, play, pcC, hostiles, view } from './gateway.mjs';
import { kplus, greedy } from './policies.mjs';
const [nArg, outFile, only] = process.argv.slice(2);
const n = Number(nArg || 30);
const SEED0 = 9000;
const out = { engine: JSON.parse(fs.readFileSync(new URL('../../../package.json', import.meta.url))).version, node: process.version, seeds: [SEED0, SEED0 + n - 1], t2: [], t3: [] };

// ---- T2: flee thresholds -------------------------------------------------------------------------------------------
const fleeAt = (x) => { const base = kplus({ flee: false }); return (ctx) => {
  const v = view(ctx); if (x === 'start' || v.me.hp / v.me.maxHp < x) return { kind: 'flee', why: `flee<${x}` }; return base(ctx); }; };
const T2 = [
  { id: 'F-W5-bear-boss (hopeless)', cls: 'warrior', level: 5, foes: [{ anchor: 'bear', level: 8, type: 'boss', count: 1 }], band: 'SHORT' },
  { id: 'F-R8-bear-elite (hopeless)', cls: 'rogue', level: 8, foes: [{ anchor: 'bear', level: 9, type: 'elite', count: 1 }], band: 'SHORT' },
  { id: 'F-M8-wolf3 (hopeless, pack)', cls: 'mage', level: 8, foes: [{ anchor: 'wolf', level: 8, count: 3 }], band: 'MEDIUM' },
  { id: 'F-W12-shaman2 (close)', cls: 'warrior', level: 12, foes: [{ anchor: 'goblin_shaman', level: 12, count: 2 }], band: 'MEDIUM' },
].map((s) => ({ ...s, potions: { hp: 2, res: 1 } }));
const THRESH = ['start', 0.75, 0.5, 0.3, 0.15, 'never'];
if (!only || only === 't2') for (const sc of T2) for (const x of THRESH) {
  const r = { scenario: sc.id, fleeAt: x, n, win: 0, death: 0, fled: 0, other: 0, rounds: 0, perSeed: '' };
  for (let s = 0; s < n; s++) {
    const ctx = build(sc, SEED0 + s); const o = play(ctx, x === 'never' ? kplus({ flee: false }) : fleeAt(x));
    r[o in r ? o : 'other']++; r.rounds += ctx.enc.round; r.perSeed += o[0];
  }
  r.rounds /= n; out.t2.push(r);
  console.log(`T2 ${sc.id.padEnd(30)} flee<${String(x).padEnd(5)} win ${String(r.win).padStart(3)} death ${String(r.death).padStart(3)} fled ${String(r.fled).padStart(3)} rounds ${r.rounds.toFixed(1)}`);
}

// ---- T3: foe behaviour overlays (research only) --------------------------------------------------------------------
const startCount = new WeakMap();
const OVERLAYS = {
  'productive (fights to death)': null,
  'self-preserving (flee <35 % HP)': (ctx, f) => (f.current.hp / f.fixed.max_hp < 0.35 ? 'flee' : null),
  'skittish (flee <60 % HP)': (ctx, f) => (f.current.hp / f.fixed.max_hp < 0.6 ? 'flee' : null),
  'group break (half the pack down -> all flee)': (ctx, f) => {
    if (!startCount.has(ctx.enc)) startCount.set(ctx.enc, Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile').length);
    return hostiles(ctx).length <= startCount.get(ctx.enc) / 2 ? 'flee' : null;
  },
};
const T3 = [
  { id: 'F-R6-wolf4', cls: 'rogue', level: 6, foes: [{ anchor: 'wolf', level: 7, count: 4 }], band: 'SHORT' },
  { id: 'F-W5-wolf3', cls: 'warrior', level: 5, foes: [{ anchor: 'wolf', level: 6, count: 3 }], band: 'SHORT' },
  { id: 'F-W8-shaman2', cls: 'warrior', level: 8, foes: [{ anchor: 'goblin_shaman', level: 8, count: 2 }], band: 'MEDIUM' },
  { id: 'F-W5-goblin3', cls: 'warrior', level: 5, foes: [{ anchor: 'goblin', level: 6, count: 3 }], band: 'SHORT' },
  { id: 'F-M12-boar-elite', cls: 'mage', level: 12, foes: [{ anchor: 'boar', level: 13, type: 'elite', count: 1 }], band: 'SHORT' },
  { id: 'F-R10-boar2', cls: 'rogue', level: 10, foes: [{ anchor: 'boar', level: 10, count: 2 }], band: 'SHORT' },
  { id: 'F-R10-skeleton3', cls: 'rogue', level: 10, foes: [{ anchor: 'skeleton', level: 10, count: 3 }], band: 'SHORT' },
].map((s) => ({ ...s, potions: { hp: 2, res: 1 } }));
if (!only || only === 't3') for (const sc of T3) for (const [pn, pol] of [['kplus', kplus], ['greedy', greedy]]) for (const [on, ov] of Object.entries(OVERLAYS)) {
  const r = { scenario: sc.id, player: pn, overlay: on, n, win: 0, death: 0, fled: 0, other: 0, killed: 0, escaped: 0, hpEnd: 0, rounds: 0, potHp: 0, xpShare: 0 };
  for (let s = 0; s < n; s++) {
    const ctx = build(sc, SEED0 + s); const o = play(ctx, pol(), { overlay: ov });
    r[o in r ? o : 'other']++;
    const foes = Object.values(ctx.enc.combatants).filter((x) => x.side === 'hostile');
    const k = foes.filter((x) => x.current.defeated).length, e = foes.filter((x) => x.current.escaped).length;
    r.killed += k; r.escaped += e; r.xpShare += k / foes.length;
    r.hpEnd += o === 'win' ? pcC(ctx).current.hp / pcC(ctx).fixed.max_hp : 0; r.rounds += ctx.enc.round; r.potHp += ctx.lab.potionsUsed.hp;
  }
  r.hpEnd = r.win ? r.hpEnd / r.win : null; r.killed /= n; r.escaped /= n; r.xpShare /= n; r.rounds /= n; r.potHp /= n; out.t3.push(r);
  console.log(`T3 ${sc.id.padEnd(16)} ${pn.padEnd(6)} ${on.padEnd(46)} win ${String(r.win).padStart(3)} death ${String(r.death).padStart(3)} hpEnd ${r.hpEnd?.toFixed(2) ?? '  - '} killed ${r.killed.toFixed(2)} escaped ${r.escaped.toFixed(2)} xpShare ${r.xpShare.toFixed(2)} pot ${r.potHp.toFixed(2)} rounds ${r.rounds.toFixed(1)}`);
}
if (outFile) fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
