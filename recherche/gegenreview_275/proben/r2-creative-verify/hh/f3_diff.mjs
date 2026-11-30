// r2-creative-verify F3: the full next planner request with nothing between vs. with '#status' between (a pure display
// line: the state is the same), as a line diff. Stand-in host with the real index.js.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC } from './harness/lib.mjs';

async function nextPlan(between) {
    let phase = 'walk'; const plans = [];
    const llm = async ({ purpose, messages }) => {
        if (purpose === 'plan') { plans.push({ phase, text: messages.map((m) => m.content).join('\n') }); return JSON.stringify({ commands: [] }); }
        if (purpose === 'extract') return JSON.stringify({ expected: {}, deltas: phase === 'walk' ? [{ seq: 1, type: 'arrive', at: 'loc.crownheart', evidence: 'he passes its gate' }] : [] });
        return '{}';
    };
    const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm,
        narrate: async () => (phase === 'walk' ? 'He walks on and on until the spires of Crownheart rise before him; he passes its gate.' : 'He asks around for an inn.') });
    const { click } = ui(host);
    const send = async (t) => { host.type(t); await click('#send_but', { settle: 10 }); await host.idle(); };
    await send('*I stroll through the market and keep walking*');
    if (between) { phase = 'between'; await send(between); }
    phase = 'next'; await send('*I look for an inn here*');
    return plans.findLast((p) => p.phase === 'next').text.split('\n');
}
const a = await nextPlan(null), b = await nextPlan('#status');
const onlyA = a.filter((l) => !b.includes(l)), onlyB = b.filter((l) => !a.includes(l));
console.log('lines only WITHOUT #status between:', JSON.stringify(onlyA.map((l) => l.slice(0, 200)), null, 1));
console.log('lines only WITH #status between:', JSON.stringify(onlyB.map((l) => l.slice(0, 200)), null, 1));
console.log('request lengths', a.length, b.length);
process.exit(0);
