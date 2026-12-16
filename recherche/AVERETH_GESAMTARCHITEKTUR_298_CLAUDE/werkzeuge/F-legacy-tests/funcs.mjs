// Function-level analysis (acorn from /opt/node-tools, read-only; not a project dependency).
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire('/opt/node-tools/node_modules/')
const acorn = require('acorn')
const walk = require('acorn-walk')

const ROOT = '/home/user/a0/avereth-engine'
const OUT = '/tmp/claude-0/s/736343001774/scratchpad/F-legacy-tests'
function files(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) files(p, acc); else if (/\.m?js$/.test(e.name)) acc.push(p)
  }
  return acc
}
const SRC = [path.join(ROOT, 'index.js'), ...files(path.join(ROOT, 'src'))]
const TESTS = [...files(path.join(ROOT, 'tests')), ...files(path.join(ROOT, 'tools'))]
const rel = p => path.relative(ROOT, p)

function resolve(from, spec) {
  if (!spec.startsWith('.')) return null
  const p = path.resolve(path.dirname(from), spec.replace(/\?.*$/, ''))
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p
  if (fs.existsSync(p + '.js')) return p + '.js'
  return null
}

const mods = new Map()
const parseErrors = []
function load(file) {
  const raw = fs.readFileSync(file, 'utf8')
  const comments = []
  let ast
  try { ast = acorn.parse(raw, { ecmaVersion: 'latest', sourceType: 'module', locations: true, onComment: comments, allowHashBang: true }) }
  catch (e) { parseErrors.push([rel(file), e.message]); return null }
  const m = { file, raw, ast, comments, decls: new Map(), imports: new Map(), ns: new Map(), exports: new Map(), init: new Set(), allFns: [] }
  const top = (name, node, start, end) => m.decls.set(name, { name, node, start, end, refs: new Set(), file })
  for (const st of ast.body) {
    let d = st
    if (st.type === 'ImportDeclaration') {
      const t = resolve(file, st.source.value)
      for (const s of st.specifiers) {
        if (s.type === 'ImportNamespaceSpecifier') m.ns.set(s.local.name, t)
        else m.imports.set(s.local.name, { file: t, name: s.type === 'ImportDefaultSpecifier' ? 'default' : (s.imported.name ?? s.imported.value) })
      }
      continue
    }
    if (st.type === 'ExportNamedDeclaration' || st.type === 'ExportDefaultDeclaration') {
      if (st.source) { // re-export
        const t = resolve(file, st.source.value)
        for (const s of st.specifiers) m.exports.set(s.exported.name, { reexport: { file: t, name: s.local.name } })
        continue
      }
      if (st.declaration) d = st.declaration
      else { for (const s of st.specifiers) m.exports.set(s.exported.name, { local: s.local.name }); continue }
      if (st.type === 'ExportDefaultDeclaration' && !d.id) { top('default', d, st.loc.start.line, st.loc.end.line); m.exports.set('default', { local: 'default' }); continue }
    }
    if (st.type === 'ExportAllDeclaration') continue
    const exported = st !== d
    if (d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') {
      top(d.id.name, d, st.loc.start.line, st.loc.end.line)
      if (exported) m.exports.set(st.type === 'ExportDefaultDeclaration' ? 'default' : d.id.name, { local: d.id.name })
    } else if (d.type === 'VariableDeclaration') {
      for (const v of d.declarations) {
        const names = []
        walk.simple({ type: 'Program', body: [], sourceType: 'module' }, {})
        collectPatternNames(v.id, names)
        for (const n of names) { top(n, v, v.loc.start.line, v.loc.end.line); if (exported) m.exports.set(n, { local: n }) }
      }
    } else {
      // module-level statement: refs are init roots
      m.initNodes = (m.initNodes || []).concat([st])
    }
  }
  // all function lengths (incl. nested)
  walk.full(ast, n => {
    if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') {
      m.allFns.push({ len: n.loc.end.line - n.loc.start.line + 1, line: n.loc.start.line, name: n.id?.name || null })
    }
  })
  return m
}
function collectPatternNames(p, out) {
  if (!p) return
  if (p.type === 'Identifier') out.push(p.name)
  else if (p.type === 'ObjectPattern') for (const pr of p.properties) collectPatternNames(pr.value ?? pr.argument, out)
  else if (p.type === 'ArrayPattern') for (const e of p.elements) collectPatternNames(e, out)
  else if (p.type === 'RestElement') collectPatternNames(p.argument, out)
  else if (p.type === 'AssignmentPattern') collectPatternNames(p.left, out)
}
for (const f of [...SRC, ...TESTS]) { const m = load(f); if (m) mods.set(f, m) }

// resolve a binding in module m to a node key "file#name"
function exportTarget(file, name, depth = 0) {
  const m = mods.get(file); if (!m || depth > 5) return null
  const e = m.exports.get(name)
  if (!e) return null
  if (e.reexport) return exportTarget(e.reexport.file, e.reexport.name, depth + 1)
  return m.decls.has(e.local) ? `${file}#${e.local}` : (m.imports.has(e.local) ? resolveLocal(m, e.local) : null)
}
function resolveLocal(m, name) {
  if (m.decls.has(name)) return `${m.file}#${name}`
  const im = m.imports.get(name)
  if (im && im.file) return exportTarget(im.file, im.name)
  return null
}
// collect references
function refsOf(m, node) {
  const out = new Set()
  walk.full(node, n => {
    if (n.type === 'Identifier') { const k = resolveLocal(m, n.name); if (k) out.add(k) }
    if (n.type === 'MemberExpression' && n.object.type === 'Identifier' && m.ns.has(n.object.name) && !n.computed) {
      const t = m.ns.get(n.object.name); const k = t && exportTarget(t, n.property.name); if (k) out.add(k)
    }
  })
  return out
}
const graph = new Map() // key -> Set(keys)
const meta = new Map()
const initRoots = new Map() // file -> Set(keys)
for (const [f, m] of mods) {
  for (const [name, d] of m.decls) {
    const key = `${f}#${name}`
    const r = refsOf(m, d.node); r.delete(key)
    graph.set(key, r)
    meta.set(key, { file: rel(f), name, start: d.start, end: d.end, lines: d.end - d.start + 1, src: SRC.includes(f), exported: [...m.exports.values()].some(e => e.local === name) })
  }
  const init = new Set()
  for (const st of m.initNodes || []) for (const k of refsOf(m, st)) init.add(k)
  // namespace imports used dynamically (ns[x]) -> all exports
  for (const [local, t] of m.ns) {
    const dyn = new RegExp('\\b' + local + '\\s*\\[').test(m.raw)
    if (dyn && t && mods.get(t)) for (const ex of mods.get(t).exports.keys()) { const k = exportTarget(t, ex); if (k) init.add(k) }
  }
  initRoots.set(f, init)
}
fs.writeFileSync(path.join(OUT, 'fn_meta.json'), JSON.stringify(Object.fromEntries(meta)))
fs.writeFileSync(path.join(OUT, 'fn_graph.json'), JSON.stringify(Object.fromEntries([...graph].map(([k, v]) => [k, [...v]]))))
fs.writeFileSync(path.join(OUT, 'fn_init.json'), JSON.stringify(Object.fromEntries([...initRoots].map(([k, v]) => [k, [...v]]))))

// per-file metrics for big files
const report = {}
const histRe = /(\b\d\.\d\.\d-c\.\d|\bc\.6\.6\.\d+|\.\d{2,3}\b\s*[,:)(]|\bbuild\s*\.?\d|\bPatch\s*\d|\bHotfix|\bUser\d+|\bEtappe\b|\breview of\b|\bReview\b|\bArch(?:itecture)?[- ]?(?:patch|Paket|P\d)|\bFachplan\b|\bENT-\d+|\bGPT-|\bMechanikrunde|\baudit\b|\blive (?:run )?\d{1,2}\.\d{1,2}|\bnatural batch|\bGen \d\.\d|\bpackage [A-Z]\b|\bPaket\b|\bB1\b|\bprototype C\b|\bPrototype C\b|\bbefore \.\d+|\bsince \.\d+|\bfrom \.\d+|\(\.\d+\)|\bAP\d\b|\bP\d{2}\b|\bF\d[a-z]?\b|\bK\d+-|\bN\d+ [A-Z]\b|\bC\d\b|\b(?:formerly|retired|no longer|used to|was\b|were\b|earlier)|\b20\d\d[01]\d[0-3]\d)/
for (const f of SRC) {
  const m = mods.get(f); if (!m) continue
  const lines = m.raw.split('\n')
  const commentChars = m.comments.reduce((a, c) => a + (c.end - c.start), 0)
  const commentLinesSet = new Set(); for (const c of m.comments) for (let l = c.loc.start.line; l <= c.loc.end.line; l++) commentLinesSet.add(l)
  // comment-only lines
  let commentOnly = 0; lines.forEach((l, i) => { if (/^\s*(\/\/|\/\*|\*)/.test(l) && commentLinesSet.has(i + 1)) commentOnly++ })
  const hist = m.comments.filter(c => histRe.test(c.value))
  const histChars = hist.reduce((a, c) => a + (c.end - c.start), 0)
  const lens = m.allFns.map(x => x.len).sort((a, b) => a - b)
  const topFns = [...m.decls.values()].filter(d => /Function|Arrow/.test(d.node.type) || /Function|Arrow/.test(d.node.init?.type || ''))
  const topLens = topFns.map(d => d.end - d.start + 1).sort((a, b) => a - b)
  const q = (arr, p) => arr.length ? arr[Math.min(arr.length - 1, Math.floor(p * arr.length))] : 0
  report[rel(f)] = {
    bytes: Buffer.byteLength(m.raw), lines: lines.length, long200: lines.filter(l => l.length > 200).length, long400: lines.filter(l => l.length > 400).length,
    maxLine: Math.max(...lines.map(l => l.length)), exports: m.exports.size, topDecls: m.decls.size,
    topFns: topFns.length, topFnMedian: q(topLens, 0.5), topFnP90: q(topLens, 0.9), topFnMax: topLens.at(-1) || 0,
    topFnOver100: topLens.filter(x => x > 100).length, topFnOver200: topLens.filter(x => x > 200).length,
    biggestTop: topFns.map(d => [d.name, d.end - d.start + 1, d.start]).sort((a, b) => b[1] - a[1]).slice(0, 6),
    allFns: lens.length, commentChars, commentShare: +(commentChars / Buffer.byteLength(m.raw)).toFixed(3), commentOnlyLines: commentOnly,
    histCommentChars: histChars, histShareOfComments: +(histChars / (commentChars || 1)).toFixed(3), comments: m.comments.length, histComments: hist.length,
  }
}
fs.writeFileSync(path.join(OUT, 'file_metrics.json'), JSON.stringify(report, null, 1))
console.log('parsed', mods.size, 'errors', parseErrors.length, parseErrors.slice(0, 5))
const exRes = {}
for (const [f, m] of mods) { exRes[f] = {}; for (const name of m.exports.keys()) exRes[f][name] = exportTarget(f, name) }
fs.writeFileSync(path.join(OUT, 'fn_exports.json'), JSON.stringify(exRes))
