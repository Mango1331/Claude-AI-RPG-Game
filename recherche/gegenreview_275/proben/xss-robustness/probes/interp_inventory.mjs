// Task 1 helper: every ${...} interpolation of the HTML/SVG producing files, with its line, split into those that pass
// through an escape helper at the top level and the others (to be judged by reading). A crude scanner of template literals.
import fs from 'node:fs'; import path from 'node:path';
import { ROOT } from './lib.mjs';
const files = ['src/ui/view/hub.js', 'src/ui/view/components.js', 'src/ui/view/turncard.js', 'src/ui/view/dungeon_map_svg.js', 'src/ui/view/background_layer.js', 'src/action_composer.js'];
for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
    const lines = src.split('\n');
    let raw = 0, escd = 0; const rows = [];
    lines.forEach((line, i) => {
        // top-level interpolations of this line: scan for ${ and match braces
        for (let k = 0; k < line.length; k++) {
            if (line[k] === '$' && line[k + 1] === '{') {
                let d = 1, j = k + 2;
                while (j < line.length && d) { if (line[j] === '{') d++; else if (line[j] === '}') d--; j++; }
                const expr = line.slice(k + 2, j - 1).trim();
                const isEsc = /^(esc|escape)\(/.test(expr);
                if (isEsc) escd++; else { raw++; rows.push(`${f}:${i + 1}  \${${expr.length > 110 ? `${expr.slice(0, 107)}...` : expr}}`); }
            }
        }
    });
    console.log(`== ${f}: ${escd} interpolations directly escaped, ${raw} others`);
    for (const r of rows) console.log('   ', r);
}
