// Classify planner repairs of recorded runs by re-parsing the first answer with A0's parsePlan on A0's fold (approximation).
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const E='/home/user/a0/avereth-engine/';
const { loadProductContent } = await import(E+'tests/helpers.js');
const H = await import(E+'src/host.js');
const P = await import(E+'src/v4/planner.js');
const C = await import(E+'src/v4/catalog.js');
const content = await loadProductContent();
const files = execSync(`find /home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261211-nutzertest/kampagnen /home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261210-mechanik-naturtest/kampagnen -name chat.jsonl.xz`).toString().trim().split('\n');
const cls = {}; let n = 0, foldErr = 0;
const bump = (k) => cls[k] = (cls[k] || 0) + 1;
for (const f of files) {
  let chat;
  try { chat = execSync(`xz -dc '${f}'`, { maxBuffer: 1 << 28 }).toString().split('\n').slice(1).filter(Boolean).map(l => JSON.parse(l)); } catch { continue; }
  for (let u = 0; u < chat.length; u++) {
    const m = chat[u]; const r = H.rec(m);
    if (!m.is_user || !r?.plan?.repaired || (r.plan.raw || []).length < 2) continue;
    n++;
    let before;
    try { const fold = H.foldChat(chat, u); if (fold.failures?.length) { foldErr++; continue; } before = fold.state; } catch { foldErr++; continue; }
    try {
      const p = H.lastReplyIndex(chat, u);
      const catalog = C.buildCatalog(before, content, { known: true, c: true, caps: true, mentions: [m.mes, p >= 0 ? chat[p].mes : ''].join('\n'), player: m.mes });
      const ctx = P.withContentSkills(P.planContext(before, content, catalog), content, before);
      const first = P.parsePlan(r.plan.raw[0], content.commandVocab, ctx, m.mes);
      if (!first.commands) {
        const e = (first.errors || []).join(' | ');
        const sub = /unexpected property/.test(e) ? 'unexpected_property' : /not in \[/.test(e) ? 'enum_value' : /missing required|is missing/.test(e) ? 'missing_field' : /matches none of anyOf/.test(e) ? 'anyOf' : 'rest';
        bump('invalid:' + (/JSON|json object|must be one JSON/i.test(e) ? 'format' : /price words|the money|max_gold|min_gold|agreed_gold|amount|currency|coin words/i.test(e) ? 'price/money evidence' : /quote/i.test(e) ? 'quote(other)' : /target|id|not in the CATALOG|unknown/i.test(e) ? 'reference' : 'other:'+sub));
        if (false && !/JSON|price words|the money|max_gold|min_gold|agreed_gold|amount|currency|coin words|quote|target|id|not in the CATALOG|unknown/i.test(e) && (globalThis.o=(globalThis.o||0)+1)<=8) console.log('OTHER:', e.slice(0,200));
      } else if (first.hints?.length) bump('valid+hint:' + (/price|gold|money|amount|coin/i.test(first.hints.join(' ')) ? 'price/money' : 'other'));
      else {
        const mh = P.ineffectiveMoves(before, ctx, first.commands);
        bump(mh.length ? 'valid+ineffective_move' : 'valid_now(other/journey or drift)');
      }
    } catch (e) { bump('error'); }
  }
}
console.log('repaired plans', n, 'fold errors', foldErr, cls);
