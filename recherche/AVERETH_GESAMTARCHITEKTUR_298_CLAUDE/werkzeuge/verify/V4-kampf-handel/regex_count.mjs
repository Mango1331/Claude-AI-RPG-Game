import * as acorn from '/opt/node-tools/node_modules/acorn/dist/acorn.mjs';
import fs from 'node:fs';
const files = process.argv.slice(2);
for (const f of files) {
  const src = fs.readFileSync(f,'utf8');
  let n=0, ctor=0;
  const ast = acorn.parse(src,{ecmaVersion:'latest',sourceType:'module'});
  (function walk(node){ if(!node||typeof node.type!=='string')return; if(node.type==='Literal'&&node.regex)n++; if(node.type==='NewExpression'&&node.callee?.name==='RegExp')ctor++; for(const k in node){const v=node[k]; if(Array.isArray(v))v.forEach(walk); else if(v&&typeof v.type==='string')walk(v);} })(ast);
  console.log(f, 'regex-literale', n, 'new RegExp', ctor, 'zeilen', src.split('\n').length);
}
