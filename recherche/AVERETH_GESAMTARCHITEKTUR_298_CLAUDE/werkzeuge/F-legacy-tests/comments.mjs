import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'
const require = createRequire('/opt/node-tools/node_modules/'); const acorn = require('acorn')
const ROOT = '/home/user/a0/avereth-engine'
const files = []; (function w(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) w(p); else if (p.endsWith('.js')) files.push(p) } })(path.join(ROOT,'src')); files.push(path.join(ROOT,'index.js'))
// merge consecutive line comments into blocks
const lead = /^\s*\*?\s*(?:\(?\s*)?(?:(?:Build|build|Patch|patch|Hotfix|hotfix|Fix|fix|Review|review|Audit|audit|Arch(?:itecture)?[- ]?(?:patch|Paket|P)\s*\w*|Gen \d\.\d|User\d+|N\d+|P\d+|AP\d|K\d|T\d|E\d|D\d|B\d|C-?\d|F\d|G\d|S\d|M\d|U\d+|GPT[- ]\w+|Mechanikrunde|Fachplan|Prototype C|prototype C|Package [A-Z]|package [A-Z]|Paket|Etappe|Questarchitektur|Repository-Konsolidierung|Architekturtransformation|live(?: run)? \d|natural batch|final review|B1 review)\b|4\.3\.0-c\.6\.6\.\d+|c\.6\.6\.\d+|\.\d{2,3}\b)/
const anywhere = /(4\.3\.0-c\.6\.6\.\d+|c\.6\.6\.\d+|(?:^|[\s(])\.\d{2,3}\b|\bPatch \d|\bHotfix\b|\bUser\d+\b|\bEtappe\b|\breview of\b|\bArch-P\d|\bArch-Paket|\bENT-\d+|\bGPT-\w+|\blive(?: run)? \d{1,2}\.\d{1,2}|\bnatural batch|\bFachplan\b|\bMechanikrunde\b|\bbuild \.\d+|\b20\d{6}-\d{6}Z)/
let tot = 0, led = 0, any = 0, totBytes = 0, nBlocks = 0, nLed = 0, nAny = 0
const per = {}
const samples = { led: [], plain: [] }
for (const f of files) {
  const raw = fs.readFileSync(f, 'utf8'); totBytes += Buffer.byteLength(raw)
  const cm = []; acorn.parse(raw, { ecmaVersion: 'latest', sourceType: 'module', locations: true, onComment: cm })
  const blocks = []
  for (const c of cm) { const last = blocks.at(-1); if (last && c.type === 'Line' && last.type === 'Line' && c.loc.start.line === last.end + 1) { last.text += '\n' + c.value; last.end = c.loc.end.line; last.chars += c.end - c.start } else blocks.push({ type: c.type, text: c.value, end: c.loc.end.line, chars: c.end - c.start }) }
  let fl = 0, fa = 0, ft = 0
  for (const b of blocks) { nBlocks++; tot += b.chars; ft += b.chars; const isLed = lead.test(b.text.replace(/^\*+\s*/, '')); const isAny = anywhere.test(b.text); if (isLed) { led += b.chars; fl += b.chars; nLed++ } if (isAny) { any += b.chars; fa += b.chars; nAny++ }
    if (isLed && samples.led.length < 400) samples.led.push(b.text.slice(0, 140).replace(/\n/g, ' ')); if (!isAny && samples.plain.length < 400) samples.plain.push(b.text.slice(0, 140).replace(/\n/g, ' ')) }
  per[path.relative(ROOT, f)] = { comment: ft, led: fl, any: fa }
}
console.log({ files: files.length, totBytes, commentChars: tot, commentShare: (tot / totBytes).toFixed(3), blocks: nBlocks, ledBlocks: nLed, ledChars: led, ledShareOfComments: (led / tot).toFixed(3), anyBlocks: nAny, anyChars: any, anyShareOfComments: (any / tot).toFixed(3) })
const pick = (a, n) => { const out = []; for (let i = 0; i < n; i++) out.push(a[Math.floor((i * 7919) % a.length)]); return out }
console.log('--- led samples'); for (const s of pick(samples.led, 8)) console.log(' ', s)
console.log('--- plain samples'); for (const s of pick(samples.plain, 8)) console.log(' ', s)
fs.writeFileSync('/tmp/claude-0/s/736343001774/scratchpad/F-legacy-tests/comments_per_file.json', JSON.stringify(per, null, 1))
