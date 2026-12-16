// Lists functions (incl. nested, object methods) with line spans, regex literal counts and patch-history comment counts.
import * as acorn from '/opt/node-tools/node_modules/acorn/dist/acorn.mjs';
import fs from 'node:fs';
const ROOT = '/home/user/a0/avereth-engine/';
export function analyse(file) {
  const src = fs.readFileSync(ROOT + file, 'utf8');
  const comments = [];
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true, onComment: comments });
  const fns = [];
  const regexes = [];
  (function walk(node, parentName) {
    if (!node || typeof node.type !== 'string') return;
    let name = null;
    if (node.type === 'FunctionDeclaration') name = node.id?.name;
    if (node.type === 'Property' && (node.value?.type === 'FunctionExpression' || node.value?.type === 'ArrowFunctionExpression')) name = node.key?.name ?? node.key?.value;
    if (node.type === 'VariableDeclarator' && (node.init?.type === 'ArrowFunctionExpression' || node.init?.type === 'FunctionExpression')) name = node.id?.name;
    if (name) fns.push({ name, start: node.loc.start.line, end: node.loc.end.line, parent: parentName });
    if (node.type === 'Literal' && node.regex) regexes.push(node.loc.start.line);
    if (node.type === 'NewExpression' && node.callee?.name === 'RegExp') regexes.push(node.loc.start.line);
    for (const k of Object.keys(node)) {
      if (k === 'loc') continue;
      const v = node[k];
      if (Array.isArray(v)) v.forEach(c => walk(c, name || parentName)); else if (v && typeof v.type === 'string') walk(v, name || parentName);
    }
  })(ast, null);
  const tag = /(Build \.\d+|\.\d{3}\b|Nutzertest|Naturtest|Mechanik|Patch \d|User\d+|GPT-|Arch-?P|Paket \d|Prototype C|live \d|review of|KR2|N9|ENT-\d+|Etappe|Fachplan)/i;
  const commentLines = comments.reduce((n, c) => n + (c.loc.end.line - c.loc.start.line + 1), 0);
  const tagged = comments.filter(c => tag.test(c.value)).length;
  return { file, lines: src.split('\n').length, fns, regexes, comments: comments.length, commentLines, tagged, src };
}
