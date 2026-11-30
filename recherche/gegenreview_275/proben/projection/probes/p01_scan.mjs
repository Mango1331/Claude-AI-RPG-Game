// Scan every archived chat export: size, inactive/unplayed messages, fold failures (candidates for the probes).
import fs from 'node:fs'; import path from 'node:path';
import { foldChat, rec, loadJsonl, REPO, mod } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const st = fs.statSync(p); if (st.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/.test(f)) files.push(p); } };
walk(path.join(REPO, 'testrun_10b'));
const rows = [];
for (const f of files) {
    let chat; try { chat = loadJsonl(f); } catch { continue; }
    if (!chat.length) continue;
    let fold; try { fold = foldChat(chat); } catch (e) { rows.push({ f, n: chat.length, threw: String(e.message).slice(0, 80) }); continue; }
    rows.push({ f: path.relative(path.join(REPO, 'testrun_10b'), f), n: chat.length, rec: chat.filter((m) => rec(m)).length, inactive: chat.filter((m) => m.avereth_inactive).length,
        unplayed: chat.filter((m) => m.avereth_unplayed).length, swipes: chat.filter((m) => (m.swipes?.length || 0) > 1).length, failures: fold.failures.length, rt: runtime.campaignRuntime(chat), support: runtime.campaignSupport(chat)?.reason || 'ok' });
}
rows.sort((a, b) => b.n - a.n);
fs.writeFileSync(new URL('../out/scan.json', import.meta.url), JSON.stringify(rows, null, 1));
console.log('files', rows.length);
console.log('longest:'); for (const r of rows.slice(0, 12)) console.log(JSON.stringify(r));
console.log('with inactive:'); for (const r of rows.filter((r) => r.inactive).slice(0, 12)) console.log(JSON.stringify(r));
console.log('with unplayed:'); for (const r of rows.filter((r) => r.unplayed).slice(0, 8)) console.log(JSON.stringify(r));
console.log('with failures:'); for (const r of rows.filter((r) => r.failures).slice(0, 12)) console.log(JSON.stringify(r));
console.log('threw:'); for (const r of rows.filter((r) => r.threw).slice(0, 8)) console.log(JSON.stringify(r));
