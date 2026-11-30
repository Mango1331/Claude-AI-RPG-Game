// q1: which features of the Old Crown Catacombs are known/hidden at U20@35 and @53 (map notes come from featuresAt, not hidden)
import { content, U20, foldChat, out } from './lib.mjs';
import { featuresAt } from '../engine/src/v4/features.js';
for (const n of [31, 35, 53]) {
  const s = foldChat(U20, n).state;
  out(`U20@${n} here`, s.scene.at);
  out('  all features', Object.values(s.features || {}).map((f) => [f.id, f.name, f.at?.split('.').pop(), f.kind, f.status, 'hidden=' + !!f.hidden, f.known ?? null, f.found ?? null]));
  out('  featuresAt l1_s3 (not hidden)', featuresAt(s, 'loc.old_crown_catacombs.l1_s3').filter((f) => !f.hidden).map((f) => [f.id, f.at, f.status]));
}
