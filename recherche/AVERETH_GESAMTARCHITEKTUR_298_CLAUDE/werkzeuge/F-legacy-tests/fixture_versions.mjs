import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'
const ROOT = '/home/user/a0/avereth-engine/tests'
const files = []; (function w(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) w(p); else if (/\.json(\.gz)?$/.test(p)) files.push(p) } })(ROOT)
const res = { total: 0, withStart: 0, byRuntime: {}, preContract: 0, rs1: 0, pathA: 0, bytesPre: 0, bytesAll: 0, builds: {} }
const parse = (n) => { const m = /c\.6\.6\.(\d+)/.exec(n || ''); return m ? +m[1] : null }
for (const f of files) {
  const b = fs.readFileSync(f); res.bytesAll += b.length
  let j; try { j = JSON.parse(f.endsWith('.gz') ? zlib.gunzipSync(b) : b) } catch { continue }
  res.total++
  const starts = []
  const scan = (o, d = 0) => { if (!o || typeof o !== 'object' || d > 9) return; if (o.t === 'campaign.started' && o.d) { starts.push(o.d); return } for (const v of Array.isArray(o) ? o : Object.values(o)) scan(v, d + 1) }
  scan(j)
  if (!starts.length) continue
  res.withStart++
  const s = starts[0]
  const rt = `${s.runtime || 'v3'}/${s.path || '-'}/r${s.ruleset ?? 1}`
  res.byRuntime[rt] = (res.byRuntime[rt] || 0) + 1
  const build = parse(s.engine_version)
  const bucket = build == null ? 'unknown' : build < 132 ? '<132' : build < 200 ? '132-199' : build < 280 ? '200-279' : '>=280'
  res.builds[bucket] = (res.builds[bucket] || 0) + 1
  if (rt !== 'v4/c/r2' || build == null || build < 132) { res.preContract++; res.bytesPre += b.length }
}
console.log(JSON.stringify(res, null, 1))
