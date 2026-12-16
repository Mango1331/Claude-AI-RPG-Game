import fs from 'node:fs';
import { knownByName } from '/home/user/a0/avereth-engine/src/v4/known.js';
import { resolvePlaceRef } from '/home/user/a0/avereth-engine/src/v4/place_book.js';
import { placeIdentity } from '/home/user/a0/avereth-engine/src/v4/place_refs.js';
const s = JSON.parse(fs.readFileSync('/tmp/claude-0/s/736343001774/scratchpad/B-world-memory/state288.json', 'utf8'));
s.scene.at = 'loc.alderwatch.market_district_of_alderwatch';
const realm = 'realm.valedorn_crown';
const variants = ['The Mitre and Key', 'Mitre and Key', 'the mitre & key', 'Hart & Hide — Buyer of Beast Parts', 'Hart & Hide - Buyer of Beast Parts', 'Hart and Hide', "Adventurers' Guild hall", 'Adventurers Guild hall', 'Old Crown Catacombs', 'the Old Crown Catacombs', 'Crownheart'];
for (const v of variants) {
  const a = knownByName(s, v, realm, { reportedOnly: false })?.id || null;
  const b = resolvePlaceRef(s, { new: v }, { from: s.scene.at });
  const c = placeIdentity(s, { new: { name: v, kind: 'site', parent: 'loc.alderwatch' } }, null, { c: true });
  console.log(v.padEnd(38), '| knownByName:', String(a).padEnd(40), '| place_book:', JSON.stringify(b).slice(0, 70).padEnd(70), '| placeIdentity:', c);
}
