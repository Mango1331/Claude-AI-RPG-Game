// Variants: alternative values without changing product files.
//
// A variant is {id, label?, patches?: [...], lab?: {...}}.
//  - patches change CONTENT data before the engine indexes it (core/engine.mjs loadEngine). The engine then computes with
//    them by its own rules: attributes, class growth, anchors, prices, XP thresholds, damage, costs, regeneration …
//    {target: "rules.json:recovery.per_hour_pct.hp", set: 15}
//    {target: "monsters.json:anchors[id=wolf].atk", mul: 1.1}
//    {target: "monsters.json:anchors[*].hp", add: 2}
//    Path grammar: <file>:<seg>(.<seg>)*, seg = key | key[n] | key[*] | key[field=value].
//  - lab parameters steer mechanics the product does NOT have (registered by the modules, e.g. a travel speed from AGI).
//    They are always reported with product:false; an unknown name is an error.
// A variant changes values, never rules: a different rule needs an engine version (Tactical §1, Leitlinie 2).
// Balancing II exception, marked: the lab branch's engine copy has switchable lab rules under rules.json lab_rules or fe (absent
// = the product's rule); a variant sets them like a value, its rows are never product rows.

const LAB = new Map();
/** A module declares a lab parameter it understands (name, default, what it means). */
export function registerLabParam(name, { def = null, desc }) {
  if (!/^[a-z][a-z0-9_]*\.[a-z0-9_.]+$/.test(name)) throw Error(`lab parameter ${name}: use module.name`);
  LAB.set(name, { def, desc });
}
export const labParams = () => Object.fromEntries([...LAB].map(([k, v]) => [k, { ...v }]));
/** The value of a lab parameter in a variant (its default where the variant does not set it). */
export function labValue(variant, name) {
  if (!LAB.has(name)) throw Error(`unknown lab parameter ${name}`);
  const v = variant?.lab?.[name];
  return v === undefined ? LAB.get(name).def : v;
}

function parseTarget(target) {
  const m = /^([a-z_/]+\.json):(.+)$/.exec(target || '');
  if (!m) throw Error(`patch target ${target}: expected <file>.json:<path>`);
  const segs = m[2].split('.').map((s) => {
    const x = /^([^[\]]+)(?:\[([^\]]+)\])?$/.exec(s);
    if (!x) throw Error(`patch target ${target}: bad segment ${s}`);
    return { key: x[1], sel: x[2] ?? null };
  });
  return { file: m[1], segs };
}

export function normaliseVariant(v) {
  if (v == null || v === 'product') return { id: 'product', label: 'product content (unchanged)', patches: [], lab: {}, product: true, key: 'product' };
  if (typeof v !== 'object' || !v.id) throw Error('a variant needs an id');
  const patches = (v.patches || []).map((p) => {
    const ops = ['set', 'mul', 'add'].filter((k) => k in p);
    if (ops.length !== 1) throw Error(`variant ${v.id}: patch ${p.target} needs exactly one of set/mul/add`);
    if (ops[0] !== 'set' && !Number.isFinite(p[ops[0]])) throw Error(`variant ${v.id}: ${ops[0]} needs a number`);
    return { ...parseTarget(p.target), target: p.target, op: ops[0], value: p[ops[0]], round: p.round !== false };
  });
  for (const k of Object.keys(v.lab || {})) if (!LAB.has(k)) throw Error(`variant ${v.id}: unknown lab parameter ${k}`);
  const lab = { ...(v.lab || {}) };
  return { id: v.id, label: v.label || v.id, patches, lab, product: !patches.length && !Object.keys(lab).length,
    key: JSON.stringify([v.id, patches.map((p) => [p.target, p.op, p.value]), lab]) };
}

/** Apply the patches of one content file to its parsed JSON (a copy; the input is not changed). */
export function applyPatches(file, json, patches) {
  const mine = patches.filter((p) => p.file === file);
  if (!mine.length) return json;
  const out = structuredClone(json);
  for (const p of mine) {
    let nodes = [out];
    p.segs.forEach((seg, i) => {
      const last = i === p.segs.length - 1;
      const next = [];
      for (const n of nodes) {
        // Balancing II: a lab rule switch (rules.json:lab_rules...) may be created by a set; the engine copy of the lab reads
        // it (src/combat.js, src/v4/items.js, src/npcgen.js, src/engine.js), the product has none
        const labRule = p.file === 'rules.json' && ['lab_rules', 'fe'].includes(p.segs[0].key) && p.op === 'set';
        if (labRule && n && typeof n === 'object' && !(seg.key in n) && seg.sel == null) { if (last) { apply(n, seg.key, p); continue; } n[seg.key] = {}; }
        if (n == null || typeof n !== 'object' || !(seg.key in n)) throw Error(`patch ${p.target}: no ${seg.key}`);
        if (seg.sel == null) { if (last) apply(n, seg.key, p); else next.push(n[seg.key]); continue; }
        const arr = n[seg.key];
        if (!Array.isArray(arr)) throw Error(`patch ${p.target}: ${seg.key} is no array`);
        const idx = seg.sel === '*' ? arr.map((_, k) => k) : /^\d+$/.test(seg.sel) ? [Number(seg.sel)]
          : (() => { const [f, val] = seg.sel.split('='); return arr.map((x, k) => (String(x?.[f]) === val ? k : -1)).filter((k) => k >= 0); })();
        if (!idx.length) throw Error(`patch ${p.target}: selector [${seg.sel}] matches nothing`);
        for (const k of idx) { if (last) apply(arr, k, p); else next.push(arr[k]); }
      }
      nodes = next;
    });
  }
  return out;
}
function apply(obj, key, p) {
  if (p.op === 'set') { obj[key] = structuredClone(p.value); return; }
  if (!Number.isFinite(obj[key])) throw Error(`patch ${p.target}: ${p.op} on a non-number`);
  const was = obj[key];
  obj[key] = p.op === 'mul' ? was * p.value : was + p.value;
  // whole content values stay whole (the engine's formulas expect whole stats) unless the patch says round:false
  if (Number.isInteger(was) && p.round !== false) obj[key] = Math.round(obj[key]);
}
