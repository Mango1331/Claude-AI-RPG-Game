const acorn = require('/opt/node-tools/node_modules/acorn');
const fs = require('fs');
const [,, file, ...names] = process.argv;
const src = fs.readFileSync(file, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true, allowHashBang: true });
const tops = [];
const all = [];
function walk(n, depth, parentFn) {
  if (!n || typeof n.type !== 'string') return;
  let fn = parentFn;
  if (/Function/.test(n.type)) {
    const name = n.id?.name || null;
    const rec = { name, start: n.loc.start.line, end: n.loc.end.line, lines: n.loc.end.line - n.loc.start.line + 1, depth };
    all.push(rec);
    fn = rec;
    depth++;
  }
  for (const k of Object.keys(n)) {
    if (k === 'loc') continue;
    const v = n[k];
    if (Array.isArray(v)) v.forEach(c => walk(c, depth, fn)); else if (v && typeof v.type === 'string') walk(v, depth, fn);
  }
}
walk(ast, 0, null);
const top = all.filter(f => f.depth === 0).sort((a,b)=>b.lines-a.lines);
console.log('file lines', src.split('\n').length);
console.log('top-level fns by size:', JSON.stringify(top.slice(0,12)));
for (const nm of names) {
  const f = all.find(x => x.name === nm && x.depth === 0) || all.find(x=>x.name===nm);
  if (!f) { console.log(nm, 'not found'); continue; }
  const inner = all.filter(x => x.start >= f.start && x.end <= f.end && x !== f);
  const innerDirect = inner.filter(x => x.depth === f.depth + 1);
  const namedInner = inner.filter(x => x.name && x.depth === f.depth+1);
  console.log(nm, JSON.stringify(f), 'inner fns (all nested)', inner.length, 'direct', innerDirect.length, 'named direct (decl)', namedInner.length);
}
