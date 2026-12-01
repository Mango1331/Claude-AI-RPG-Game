// Dump every XP / level / stat / skill-progress event of the archived User21 party campaign (real product records)
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { imp, P } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat, rec } = await imp('src/host.js');
const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276.jsonl.gz')).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
console.log('messages', chat.length);
const T = new Set(['xp.changed','level.up','stat.assigned','skill.progress','skill.learned','quest.party_work','encounter.ended']);
chat.forEach((m, i) => { const r = rec(m); for (const e of r?.events || []) if (T.has(e.t)) console.log(i, e.t, JSON.stringify(e.t==='encounter.ended'?{id:e.d.id,xp_pool:e.d.summary.xp_pool,xp_shares:e.d.summary.xp_shares,xp_awarded:e.d.summary.xp_awarded,defeated:e.d.summary.defeated}:e.d).slice(0,330)); });
const f = foldChat(chat); console.log('failures', f.failures.length);
const s = f.state;
for (const [id, e] of Object.entries(s.entities)) if (e.sheet && (id==='pc' || s.party?.members?.[id])) console.log(id, 'L', e.sheet.level, 'xp', e.sheet.xp, 'free', e.sheet.free_points, 'tpl', e.sheet.template, 'cls', e.sheet.class, JSON.stringify(e.sheet.stats), 'genrank', e.sheet.generated?.rank);
console.log('pp_keys', Object.keys(s.pp_keys||{}).length, 'career.seen', Object.keys(s.career?.seen||{}).length);
