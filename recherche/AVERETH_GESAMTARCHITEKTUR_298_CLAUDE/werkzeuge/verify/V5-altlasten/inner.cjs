const acorn = require('/opt/node-tools/node_modules/acorn');
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
let aw;
for (const n of ast.body) { const d = n.declaration || n; if (d.type==='FunctionDeclaration' && d.id?.name==='applyWorld') aw=d; }
// direct statements of applyWorld body (top-level of function body)
let decls=0, fnHelpers=0, lets=0, consts=0, collections=0, switches=0, cases=0, directLines=0;
const helperNames=[];
function isFn(x){return x && /Function/.test(x.type);}
// count helpers declared at any block depth inside applyWorld but not inside another function
function scan(n, inFn) {
  if (!n || typeof n.type!=='string') return;
  if (n.type==='FunctionDeclaration' && !inFn) { fnHelpers++; helperNames.push(n.id.name); }
  if (n.type==='VariableDeclaration' && !inFn) {
    for (const d of n.declarations) {
      if (isFn(d.init)) { fnHelpers++; helperNames.push(d.id.name); }
      else { if (n.kind==='let') lets++; else if (n.kind==='const') { consts++; if (d.init && (d.init.type==='NewExpression' && /Set|Map/.test(d.init.callee.name) || d.init.type==='ArrayExpression' || d.init.type==='ObjectExpression')) collections++; } }
    }
  }
  if (n.type==='SwitchStatement' && !inFn) { switches++; cases+=n.cases.length; }
  const nowFn = /Function/.test(n.type);
  for (const k of Object.keys(n)) { if (k==='loc') continue; const v=n[k];
    if (Array.isArray(v)) v.forEach(c=>scan(c, inFn||nowFn)); else if (v && typeof v.type==='string') scan(v, inFn||nowFn); }
}
for (const st of aw.body.body) scan(st, false);
console.log({fnHelpers, lets, consts, collections, switches, cases});
// switch locations
function findSwitch(n,inFn){ if(!n||typeof n.type!=='string')return; if(n.type==='SwitchStatement'&&!inFn) console.log('switch at', n.loc.start.line, '-', n.loc.end.line, 'cases', n.cases.length); const nf=/Function/.test(n.type); for(const k of Object.keys(n)){if(k==='loc')continue;const v=n[k]; if(Array.isArray(v))v.forEach(c=>findSwitch(c,inFn||nf)); else if(v&&typeof v.type==='string')findSwitch(v,inFn||nf);} }
for (const st of aw.body.body) findSwitch(st,false);
// also switches inside helpers
function allSwitch(n){ if(!n||typeof n.type!=='string')return; if(n.type==='SwitchStatement') console.log(' any switch', n.loc.start.line,'-',n.loc.end.line,'cases',n.cases.length); for(const k of Object.keys(n)){if(k==='loc')continue;const v=n[k]; if(Array.isArray(v))v.forEach(allSwitch); else if(v&&typeof v.type==='string')allSwitch(v);} }
allSwitch(aw.body);
