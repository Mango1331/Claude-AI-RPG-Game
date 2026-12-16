import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'
const dirs = process.argv.slice(2)
for (const d of dirs) for (const f of fs.readdirSync(d).filter(x => x.endsWith('.json.gz') || x.endsWith('.json'))) {
  let j; try { const b = fs.readFileSync(path.join(d, f)); j = JSON.parse(f.endsWith('.gz') ? zlib.gunzipSync(b) : b) } catch (e) { console.log(f, 'ERR', e.message); continue }
  const chat = Array.isArray(j) ? j : j.chat || j.messages || j.records || null
  let start = null
  const scan = (o, depth = 0) => { if (start || !o || typeof o !== 'object' || depth > 8) return; if (o.t === 'campaign.started') { start = o.d; return } for (const v of Array.isArray(o) ? o : Object.values(o)) scan(v, depth + 1) }
  scan(j)
  console.log(f, start ? JSON.stringify({ runtime: start.runtime, path: start.path, ruleset: start.ruleset, engine_version: start.engine_version, private_quests: start.private_quests }) : 'no campaign.started', Array.isArray(chat) ? chat.length : typeof j)
}
