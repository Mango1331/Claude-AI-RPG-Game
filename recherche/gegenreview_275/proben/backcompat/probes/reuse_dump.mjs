// The narrator's engine block for a player record an OLDER build stored (swipe or regenerate after the update): the
// chat is cut after each player message, its stored record stays, prepareGenerationAsync(type 'swipe') builds the block.
// Usage: node reuse_dump.mjs <p270|p275> <out.json> <spec>...
import fs from 'node:fs';
import { ROOTS, mod, productContent, loadJsonl, fixtures, canonical, sha, REPO } from './lib.mjs';
const [build, outFile, ...specs] = process.argv.slice(2);
const root = ROOTS[build];
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js');
const content = await productContent(root);
const settings = { enabled: true, compactOutput: false, budget: 1400, rulesBudget: 800, recentTurns: 4, depth: 0, hud: 'closed', historyTurns: 4, stripTrackers: true, recoverReports: true, runtime: 'v4', planner: true, settingsRev: 2 };
const fx = fixtures(); const out = {}; let n = 0;
for (const spec of specs) {
    const chat = spec.startsWith('fixture:') ? fx[spec.slice(8)].chat : loadJsonl(`${REPO}/${spec}`);
    for (let u = 0; u < chat.length; u++) {
        const m = chat[u], r = host.rec(m);
        if (!m.is_user || !r || m.avereth_inactive || m.avereth_unplayed) continue;
        const a = structuredClone(chat.slice(0, u + 1));
        let res, threw = null;
        try { res = await runtime.prepareGenerationAsync(a, content, { type: 'swipe', settings, llm: async () => { throw new Error('unscripted'); } }); } catch (e) { threw = String(e.message).slice(0, 200); }
        const ctx = res?.context;
        out[`${spec}#${u}`] = { action: res?.action || null, notice: res?.notice || null, threw, context: ctx ? sha(typeof ctx === 'string' ? ctx : canonical(ctx)) : null, bytes: ctx ? (typeof ctx === 'string' ? ctx : canonical(ctx)).length : 0, lore: res?.loreKeys ? sha(canonical(res.loreKeys)) : null, record_untouched: sha(canonical(host.rec(a[u]))) === sha(canonical(r)) || (res?.action === 'panels') };
        n++;
    }
}
fs.writeFileSync(outFile, JSON.stringify(out));
console.log(`${build}: ${n} stored player records reused -> ${outFile}`);
