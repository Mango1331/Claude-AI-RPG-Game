// Q7: every typed selection an older build stored on a message (extra.avereth_action_input), read by ONE build:
// the fold's own check of the booked input (inputRecordError), the selection checked again against the state it was
// made in (validateActionSelection), its lowering to commands (hudCommands), the label shown (display_text).
// Usage: node q7_selections.mjs <p270|p275> <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, loadJsonl, allExports, fixtures, REPO, canonical, sha } from './lib.mjs';
const [build, outFile] = process.argv.slice(2);
const root = ROOTS[build];
const host = await mod(root, 'src/host.js'), ai = await mod(root, 'src/action_input.js');
const content = await productContent(root);
const out = {}; const tally = {};
const scan = (name, chat) => {
    chat.forEach((m, i) => {
        const a = m.extra?.avereth_action_input;
        if (!a) return;
        const r = host.rec(m);
        const before = host.foldChat(chat, i).state;
        let v; try { v = ai.validateActionSelection(a.selection, before, content); } catch (e) { v = { threw: String(e.message).slice(0, 150) }; }
        let cmds; try { cmds = ai.hudCommands(a.selection); } catch (e) { cmds = { threw: String(e.message).slice(0, 150) }; }
        const row = { kind: a.selection.kind, mode: a.mode, keys: Object.keys(a).sort().join(','), fields: Object.keys(a.selection).sort().join(','),
            hash_ok: r?.action_input_hash === ai.actionInputHash(ai.actionInputOf(m)), input_error: host.inputRecordError(m, i),
            valid: v.threw ? `THREW ${v.threw}` : v.ok ? 'ok' : `refused: ${v.reason}`, mapped: v.ok ? sha(canonical(v.mapped)) : null, commands: sha(canonical(cmds)),
            booked: (r?.events || []).length, action_error: r?.action_error || null, display: m.extra.display_text ? sha(m.extra.display_text) : null, shows_label: !!m.extra.display_text && /avereth-action-sent/.test(m.extra.display_text) };
        out[`${name}#${i}`] = row;
        const k = `${row.kind}/${row.mode} → ${row.valid.startsWith('refused') ? 'refused' : row.valid}${row.booked ? '' : ' (stored record booked nothing)'}`;
        tally[k] = (tally[k] || 0) + 1;
    });
};
for (const f of allExports()) scan(f.slice(REPO.length + 1), loadJsonl(f));
for (const [k, v] of Object.entries(fixtures())) scan(`fixture:${k}`, v.chat);
fs.writeFileSync(outFile, JSON.stringify(out));
const rows = Object.values(out);
console.log(build, 'selections', rows.length, '| hash matches record', rows.filter((r) => r.hash_ok).length, '| input errors', rows.filter((r) => r.input_error).length, '| with stored label markup', rows.filter((r) => r.shows_label).length);
console.log(JSON.stringify(tally, null, 1));
const odd = Object.entries(out).filter(([, r]) => r.valid !== 'ok' && r.booked);
for (const [k, r] of odd.slice(0, 8)) console.log('BOOKED BUT NOW REFUSED', k, JSON.stringify(r).slice(0, 300));
