// Which special situations do the archived chats hold at a point where a player could continue (before a player message
// or at the head)? negotiation open, pending combat, journey under way, payment card open, pending extraction, dead PC...
import { ROOTS, mod, loadJsonl, allExports, fixtures, REPO } from './lib.mjs';
const host = await mod(ROOTS.p275, 'src/host.js');
const cat = await mod(ROOTS.p275, 'src/v4/catalog.js');
const found = {}; const first = {};
const note = (k, where) => { found[k] = (found[k] || 0) + 1; (first[k] ||= []).push(where); };
const scan = (name, chat) => {
    for (let end = 2; end <= chat.length; end++) {
        if (!(end === chat.length || (chat[end].is_user && !chat[end].is_system))) continue;
        const s = host.foldChat(chat, end).state, w = `${name}@${end}`;
        if (!s.meta?.started) continue;
        if (s.encounter?.negotiation) note(`negotiation:${s.encounter.negotiation.stage}`, w);
        if (s.pending_combat?.length) note('pending_combat', w);
        if (s.encounter && !s.encounter.negotiation) note('combat', w);
        if (s.entities.pc?.status === 'dead') note('dead pc', w);
        if (s.mode === 'creation') note('creation', w);
        if (s.scene?.approaching) note('journey: scene.approaching', w);
        try { if (cat.journeyReady(s, { c: true })) note('journey: journeyReady', w); } catch { note('journeyReady threw', w); }
        if ((s.decisions || []).some((d) => d.kind === 'payment' && d.state === 'needs_confirmation')) note('payment card open', w);
        if ((s.decisions || []).some((d) => ['passive', 'skill', 'class'].includes(d.kind) && d.state !== 'closed')) note('development offer open', w);
        if (s.pulse?.pause) note('pulse pause open', w);
        if (Object.values(s.features || {}).some((f) => f.hidden && f.kind === 'hazard' && f.status === 'active')) note('hidden active trap exists', w);
        if (Object.values(s.party?.members || {}).some((m) => m.mode === 'wait')) note('companion waits', w);
        if (Object.values(s.party?.claims || {}).some((c) => c.amount - c.paid > 0)) note('party claim open', w);
        if (Object.values(s.offers || {}).some((o) => o.status === 'open' && o.bid)) note('open bid', w);
        const last = chat[end - 1], lr = host.rec(last);
        if (lr?.extraction && lr.extraction.status !== 'applied') note(`last reply extraction ${lr.extraction.status}`, w);
        if (last.is_user) note('head is a player message (no reply yet)', w);
    }
};
for (const [k, v] of Object.entries(fixtures())) scan(`fixture:${k}`, v.chat);
for (const f of allExports()) scan(f.slice(REPO.length + 1), loadJsonl(f));
import('node:fs').then((fs) => fs.writeFileSync(process.argv[2] || '/dev/null', JSON.stringify(first)));
for (const [k, n] of Object.entries(found).sort((a, b) => b[1] - a[1])) console.log(String(n).padStart(5), k, ' e.g.', first[k].slice(0, 3).join(' | '));
