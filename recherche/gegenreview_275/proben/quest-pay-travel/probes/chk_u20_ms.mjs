import { engine, rootOf, U20 } from './lib.mjs';
const E = await engine(rootOf('275'));
const ex = [], na = [];
for (const m of U20.chat) { const r = E.rec(m); if (!r || m.is_user) continue; if (Number.isFinite(r.extraction?.ms)) ex.push(r.extraction.ms); if (Number.isFinite(r.narration?.ms)) na.push(r.narration.ms); }
const med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] / 1000 : null; };
console.log(JSON.stringify({ replies: U20.chat.filter((m) => !m.is_user).length, extraction_n: ex.length, extraction_median_s: med(ex), extraction_max_s: ex.length ? Math.max(...ex) / 1000 : null, narration_n: na.length, narration_median_s: med(na), keys: Object.keys(E.rec(U20.chat[50])?.extraction || {}) }));
