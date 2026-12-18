import fs from 'node:fs';
import path from 'node:path';
import { ROOT, ENGINE_VERSION, loadEngine } from '../core/engine.mjs';
import { startClassIds, KITS, STYLES } from '../core/character.mjs';
import { TASKS, loadTask } from '../core/tasks.mjs';
import { PROFILE_NAMES } from '../core/profiles.mjs';
import { BUILDS } from '../progression/develop.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { CATEGORIES } from '../tactics/crosscheck.mjs';
import { BEHAVIOURS } from '../tactics/behaviour.mjs';
import { profiles } from '../travel/profiles.mjs';
import { starterPool } from '../../../src/content.js';
import { gearBases } from '../../../src/v4/items.js';
import { BANDS } from '../../../src/util.js';

const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const names = map => Object.fromEntries([...map].map(([id, x]) => [id, x.name || x.label || id]));

// Addressable numeric leaves and the monster choices used in the balance examples. Dotted IDs (notably skills) need an array index
// in the runner's patch grammar. Keep a second, readable path for the picker.
function targets(c) {
  const values = {};
  const files = { classes: 'Fähigkeiten', monsters: 'Monster', npc_templates: 'Personen',
    gear: 'Ausrüstung', prices: 'Preise', rules: 'Regeln' };
  const sections = { guild: 'Gilde', recovery: 'Erholung', pulse: 'PULSE', travel: 'Reise' };
  for (const [key, category] of Object.entries(files)) {
    const file = c.manifest.files[key];
    const raw = read(path.join(ROOT, 'content', file));
    function walk(node, target, group, title, field) {
      if (Number.isFinite(node)) {
        values[target] = { group, title, field: field || title, original: node };
      } else if (node && typeof node === 'object' && !Array.isArray(node)) {
        for (const [k, child] of Object.entries(node)) {
          if (/^_|[.\[\]]|^(version|src|source_line)$/.test(k)) continue;
          const part = field ? field + '.' + k : k;
          const next = target + '.' + k;
          if (!Array.isArray(child)) {
            walk(child, next, group, child?.name || title, child?.name ? '' : part);
            continue;
          }
          child.forEach((v, i) => {
            const id = /^[\w-]+$/.test(v?.id || '') ? 'id=' + v.id : i;
            const label = v?.name || v?.label || v?.id;
            walk(v, next + '[' + id + ']', group, label || title, label ? '' : part + '[' + i + ']');
          });
        }
      }
    }
    for (const [k, node] of Object.entries(raw)) {
      if (k.startsWith('_') || k === 'version') continue;
      const group = key === 'rules' ? sections[k] || category : category;
      if (Array.isArray(node)) node.forEach((v, i) => {
        const id = /^[\w-]+$/.test(v?.id || '') ? 'id=' + v.id : i;
        const label = v?.name || v?.label || v?.id || k + ' ' + i;
        walk(v, file + ':' + k + '[' + id + ']', group, v?.class ? label + ' · ' + v.class : label, '');
      });
      else walk(node, file + ':' + k, group, k, '');
    }
    if (key === 'monsters') {
      const types = [...new Set(raw.anchors.map(a => a.damage_type))];
      for (const a of raw.anchors) {
        for (const [field, choices] of Object.entries({ damage_type: types, range: BANDS })) {
          values[file + ':anchors[id=' + a.id + '].' + field] = {
            group: category, title: a.name, field, original: a[field], choices,
          };
        }
      }
    }
    if (key === 'monsters') values[file + ':anchors[*].hp'] = {
      group: category, title: 'Alle Monster', field: 'hp', original: Object.fromEntries(raw.anchors.map(a => [a.id, a.hp])),
    };
  }
  for (const [i, skill] of read(path.join(ROOT, 'content', c.manifest.files.classes)).skills.entries()) {
    const cost = values['classes.json:skills[' + i + '].cost.amount'];
    if (cost) cost.field = skill.cost.resource.toUpperCase() + '-Kosten';
  }
  return values;
}

export async function catalog() {
  const { c } = await loadEngine();
  const classes = startClassIds(c);
  const keys = {};
  for (const task of Object.keys(TASKS)) keys[task] = (await loadTask(task)).keys;
  const dir = path.join(ROOT, 'tools/sim/configs');
  const templates = {};
  for (const file of fs.readdirSync(dir, { recursive: true }).sort()) {
    if (!file.endsWith('.json')) continue;
    const config = read(path.join(dir, file));
    if (Object.hasOwn(keys, config.task)) templates[file.split(path.sep).join('/')] = config;
  }
  return {
    version: ENGINE_VERSION, templates, keys, targets: targets(c),
    classes: Object.fromEntries(classes.map(id => [id, c.classes.get(id).name])),
    pools: Object.fromEntries(classes.map(id => [id, starterPool(c, id, { ruleset: 2 })])),
    kits: KITS, skills: names(c.skills), stats: c.rules.stats, styles: [...Object.keys(STYLES[classes[0]]), 'favored'],
    gear: gearBases(c).map(({ name, kind }) => ({ name,
      slot: c.gear.instances.gear_kinds.find(g => g.id === kind).slot, effects: c.equipment.pools.get(kind) || [] })),
    effects: names(c.equipment.definitions), quality: c.gear.instances.quality.map(q => q.tier),
    places: names(c.locations), monsters: names(c.anchors), npcs: names(c.templates),
    bands: BANDS, behaviours: Object.keys(BEHAVIOURS), profiles: PROFILE_NAMES, builds: BUILDS,
    categories: Object.fromEntries(Object.entries(CATEGORIES).map(([k, list]) => [k, list.map(x => x.id)])),
    modes: Object.keys(profiles).filter(id => profiles[id].column), strategies: STRATEGIES,
    markets: Object.keys(read(new URL('../econ/data/market_variants.json', import.meta.url)).variants),
  };
}
