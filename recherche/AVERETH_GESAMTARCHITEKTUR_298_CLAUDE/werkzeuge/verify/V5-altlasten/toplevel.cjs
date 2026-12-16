const acorn = require('/opt/node-tools/node_modules/acorn');
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
let aw; for (const n of ast.body) { const d = n.declaration || n; if (d.type==='FunctionDeclaration' && d.id?.name==='applyWorld') aw=d; }
let lets=0, letNames=[], helpers=0, coll=0, stmtLines=0, helperLines=0, switchLines=0;
for (const st of aw.body.body) {
  const lines = st.loc.end.line - st.loc.start.line + 1;
  if (st.type==='FunctionDeclaration') { helpers++; helperLines+=lines; continue; }
  if (st.type==='VariableDeclaration') {
    let isFn=false;
    for (const d of st.declarations) {
      if (d.init && /Function/.test(d.init.type)) { helpers++; isFn=true; }
      else if (st.kind==='let') { lets++; letNames.push(d.id.name||'?'); }
      else if (d.init && ((d.init.type==='NewExpression' && /^(Set|Map)$/.test(d.init.callee.name)) || d.init.type==='ArrayExpression' || d.init.type==='ObjectExpression')) coll++;
    }
    if (isFn) { helperLines+=lines; continue; }
  }
  stmtLines += lines;
}
console.log({topLevelLets: lets, topLevelHelpers: helpers, topLevelCollections: coll, helperLines, nonHelperStmtLines: stmtLines});
