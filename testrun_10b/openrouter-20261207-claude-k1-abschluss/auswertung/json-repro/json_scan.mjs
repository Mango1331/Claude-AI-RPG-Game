// Further candidate "Extraktorbericht ohne schließende Klammer": scans archived chat-completions for extractor answers that
// the product's tolerantJson rejects, and records whether the repair answer was accepted. Read-only; no provider calls.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const [engine, ...files] = process.argv.slice(2);
const { tolerantJson } = await import(`${engine}/src/delta.js`);
const read = (f) => f.endsWith('.xz') ? execFileSync('xz', ['-dc', f], { maxBuffer: 1 << 30 }).toString() : f.endsWith('.gz') ? execFileSync('gzip', ['-dc', f], { maxBuffer: 1 << 30 }).toString() : readFileSync(f, 'utf8');
const content = (r) => r?.response?.choices?.[0]?.message?.content ?? null;
let calls = 0, extracts = 0;
for (const f of files) {
    const rows = read(f).split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i]; calls++;
        if (!/extract/.test(r.role || r.purpose || '')) continue;
        extracts++;
        const c = content(r); if (c == null) continue;
        const t = tolerantJson(c);
        if (t.value) continue;
        let pos = null, kind = 'other';
        try { JSON.parse(c.trim().replace(/^```(?:json)?\s*|\s*```$/g, '')); } catch (e) { pos = Number((/position (\d+)/.exec(e.message) || /char (\d+)/.exec(e.message) || [])[1]); }
        const s = c.trim();
        // missing closer: inserting one '}' before the next ', {"seq"' makes the answer parse
        // position-guided: where JSON.parse stops at the start of the next delta ('{"seq"' after a comma), one '}' is missing
        // there; repeated up to 5 times (several deltas can lack their closer)
        let cand = s, fixed = 0;
        for (let k = 0; k < 5 && !tolerantJson(cand).value; k++) {
            let p = null; try { JSON.parse(cand); } catch (e) { p = Number((/position (\d+)/.exec(e.message) || [])[1]); }
            if (!Number.isFinite(p) || !/^\{\s*"seq"/.test(cand.slice(p)) || !/,\s*$/.test(cand.slice(0, p))) break;
            const comma = cand.slice(0, p).search(/,\s*$/); cand = cand.slice(0, comma) + '}' + cand.slice(comma); fixed++;
        }
        if (tolerantJson(cand).value && fixed) kind = `missing-closer-before-next-delta x${fixed}`;
        else if (!/\}\s*$/.test(s)) kind = 'truncated';
        const next = rows[i + 1]; const rep = next && /extract/.test(next.role || '') && next.repair ? content(next) : undefined;
        const repOk = rep === undefined ? 'no-repair' : (tolerantJson(rep ?? '').value ? 'repair-ok' : (rep === c ? 'repair-identical-invalid' : 'repair-invalid'));
        console.log([f.replace(/^.*testrun_10b\//, '').replace(/^.*originals\//, 'lokal:'), r.turn ?? '', r.repair ? 'repair' : 'first', kind, repOk, r.response?.choices?.[0]?.finish_reason ?? ''].join('\t'));
    }
}
console.error(`files ${files.length}, calls ${calls}, extractor calls ${extracts}`);
