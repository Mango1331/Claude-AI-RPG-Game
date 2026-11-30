// Q6: the party: the card's "#party invite <id>" is a request the person decides; the claim payment; companions' things.
// Usage: node q6_party.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const T = makeTurns(E);
const SC = scenarios();
const pa = await import(`${root(rootName)}/src/v4/party_actions.js`);
const sysLine = (chat) => (T.record(chat)?.command?.panels || []).join(' / ').replace(/\n/g, ' ⏎ ');
const members = (s) => Object.values(s.party?.members || {}).map((m) => `${m.who}:${m.mode}`);
const out = [];
const log = (...a) => { console.log(...a); };
// ---------- A. the invitation from a person card: exactly "#party invite <id>"
{
    const base = structuredClone(SC.s09_party.chat.slice(0, 14)); // guild hall: counter woman, wiry adventurer, sera; no party yet
    const s = T.state(base);
    log('A. s09@14 present', JSON.stringify(s.scene.present), 'party', members(s), 'invites offered:', pa.partyControls(s, E.content).filter((a) => a.act === 'invite').map((a) => `${a.ref} "${a.label}"`));
    const who = 'npc.sera';
    const variants = {
        'no answer (model fails)': async () => { throw new Error('provider down'); },
        'empty answer': async () => '',
        'decision accept': async (req) => JSON.stringify({ invitation: invitationOf(req), who, decision: 'accept' }),
        'decision decline': async (req) => JSON.stringify({ invitation: invitationOf(req), who, decision: 'decline' }),
        'accept for another person': async (req) => JSON.stringify({ invitation: invitationOf(req), who: 'npc.npcwiry_adventurer', decision: 'accept' }),
        'accept with a wrong invitation id': async () => JSON.stringify({ invitation: 'party.x', who, decision: 'accept' }),
        'accept with extra fields': async (req) => JSON.stringify({ invitation: invitationOf(req), who, decision: 'accept', gift_cp: 50 }),
        'counter without a quest': async (req) => JSON.stringify({ invitation: invitationOf(req), who, decision: 'counter', quest: 'quest.none', cp: 10 }),
        'yes in plain words': async () => 'Yes, gladly!',
    };
    function invitationOf(req) { const m = (req.messages || []).find((x) => x.role === 'user'); try { return JSON.parse(m.content).invitation; } catch { return null; } }
    for (const [name, answer] of Object.entries(variants)) {
        const chat = structuredClone(base), calls = [];
        const before = T.ledger(T.state(chat));
        const r = await T.system(chat, `#party invite ${who}`, async (req) => { calls.push(req.purpose); return answer(req); });
        const st = T.state(chat), after = T.ledger(st);
        log(`   [${name}] -> ${r.action || r.thrown} calls=${JSON.stringify(calls)} | ${sysLine(chat).slice(0, 160)} | party ${JSON.stringify(members(st))} | events ${T.brief(chat, ['party.member', 'party.agreement', 'party.claim', 'coin.changed', 'object.moved', 'object.created']).map((x) => x.slice(0, 90)).join(' | ') || '(none)'} | coin same: ${JSON.stringify(before.coin) === JSON.stringify(after.coin)}`);
    }
    // the prompt the person decides on: no word of consent from the click
    {
        const chat = structuredClone(base); let seen = null;
        await T.system(chat, `#party invite ${who}`, async (req) => { seen = req; return JSON.stringify({ invitation: invitationOf(req), who, decision: 'decline' }); });
        log('   decision request (system):', JSON.stringify(seen.messages?.[0]?.content).slice(0, 400));
        log('   decision request (user):', String(seen.messages?.[1]?.content).slice(0, 500));
    }
    // a second invitation after a decline in the same situation: no second ask
    {
        const chat = structuredClone(base); const calls = [];
        await T.system(chat, `#party invite ${who}`, async (req) => { calls.push(req.purpose); return JSON.stringify({ invitation: invitationOf(req), who, decision: 'decline' }); });
        chat.push({ mes: sysLine(chat), is_user: false, is_system: true, extra: {} });
        await T.system(chat, `#party invite ${who}`, async (req) => { calls.push(req.purpose); return JSON.stringify({ invitation: invitationOf(req), who, decision: 'accept' }); });
        log('   invited again after a decline: calls', JSON.stringify(calls), '|', sysLine(chat), '| party', JSON.stringify(members(T.state(chat))));
    }
    // other refs: somebody absent, a creature, the pc, a name, a dead PC
    for (const ref of ['npc.garrick', 'pc', 'Sera', 'npc.sera,npc.npcwiry_adventurer']) {
        const chat = structuredClone(base), calls = [];
        const r = await T.system(chat, `#party invite ${ref}`, async (req) => { calls.push(req.purpose); return JSON.stringify({ invitation: invitationOf(req), who: JSON.parse((req.messages || []).find((x) => x.role === 'user').content).who, decision: 'accept' }); });
        log(`   ref "${ref}" -> ${r.action || r.thrown} calls=${JSON.stringify(calls)} | ${sysLine(chat).slice(0, 200)} | party ${JSON.stringify(members(T.state(chat)))}`);
    }
}
// ---------- B. hostile people at the gate: the card offers "Einladen"; what the click can do
{
    const base = structuredClone(SC.s09_party.chat.slice(0, 37));
    const s = T.state(base);
    log('\nB. s09@37 invites offered:', pa.partyControls(s, E.content).filter((a) => a.act === 'invite').map((a) => a.ref));
    const chat = structuredClone(base), calls = [];
    const r = await T.system(chat, '#party invite npc.npcambush_leader', async (req) => { calls.push(req.purpose); const u = JSON.parse(req.messages.find((x) => x.role === 'user').content); return JSON.stringify({ invitation: u.invitation, who: u.who, decision: 'decline' }); });
    log('   invite the bandit leader ->', r.action || r.thrown, 'calls', JSON.stringify(calls), '|', sysLine(chat), '| party', JSON.stringify(members(T.state(chat))));
}
// ---------- C. the claim payment
{
    const CLAIM = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear/npc.ossen';
    const base = structuredClone(SC.s08_handel.chat.slice(0, 47));
    const paid = T.state(base), row = paid.party.claims[CLAIM];
    log('\nC. s08@47 claim', JSON.stringify(row), 'coin pc', paid.entities.pc.sheet.coin_cp, 'ossen', paid.entities['npc.ossen'].sheet.coin_cp, 'pay offered:', pa.partyControls(paid, E.content).filter((a) => a.act === 'pay').map((a) => a.label));
    // the same claim made due again by events (the coin moved back with it): a state with an open claim
    const due = inject(structuredClone(base), [
        { t: 'party.claim', d: { ...row, paid: 0, previous: row.revision } },
        { t: 'coin.changed', d: { id: 'pc', value: paid.entities.pc.sheet.coin_cp + row.paid, delta: row.paid, why: 'probe: claim unpaid' } },
        { t: 'coin.changed', d: { id: 'npc.ossen', value: paid.entities['npc.ossen'].sheet.coin_cp - row.paid, delta: -row.paid, why: 'probe: claim unpaid' } },
    ]);
    const f = E.foldChat(due);
    const s = f.state;
    log('   due variant: fold errors', JSON.stringify(f.errors), 'claim', JSON.stringify(s.party.claims[CLAIM]), 'coin pc', s.entities.pc.sheet.coin_cp, 'ossen', s.entities['npc.ossen'].sheet.coin_cp);
    log('   pay offered:', pa.partyControls(s, E.content).filter((a) => a.act === 'pay').map((a) => `${a.ref} | ${a.label}`));
    for (const text of [`#party pay ${CLAIM} 165`, `#party pay ${CLAIM} 166`, `#party pay ${CLAIM} 100`, `#party pay ${CLAIM} 0`, `#party pay ${CLAIM} -5`, `#party pay ${CLAIM} 1.5`, `#party pay ${CLAIM}`, `#party pay quest.none/npc.ossen 10`, `#party pay ${CLAIM} 165 extra`]) {
        const chat = structuredClone(due), before = T.ledger(T.state(chat));
        const r = await T.system(chat, text);
        const st = T.state(chat), after = T.ledger(st);
        log(`   "${text.replace(CLAIM, '<claim>')}" -> ${r.action || r.thrown} | ${sysLine(chat).slice(0, 150)} | events ${T.brief(chat, T.MONEY).map((x) => x.slice(0, 110)).join(' | ') || '(none)'} | pc ${before.coin.pc}->${after.coin.pc} ossen ${before.coin['npc.ossen']}->${after.coin['npc.ossen']} sum ${before.coin.pc + before.coin['npc.ossen']}->${after.coin.pc + after.coin['npc.ossen']} claim paid ${st.party.claims[CLAIM].paid}/${st.party.claims[CLAIM].amount}`);
    }
    // twice: pay, then the same command again (a double click that got through), and a regenerate of the message
    {
        const chat = structuredClone(due);
        await T.system(chat, `#party pay ${CLAIM} 165`);
        const ev = JSON.stringify(T.events(chat));
        const g = await T.run(chat, T.forbid, 'regenerate');
        log('   regenerate of the pay message ->', g.action, 'unchanged', JSON.stringify(T.events(chat)) === ev);
        chat.push({ mes: sysLine(chat), is_user: false, is_system: true, extra: {} });
        const r2 = await T.system(chat, `#party pay ${CLAIM} 165`);
        const st = T.state(chat);
        log('   second pay ->', r2.action, '|', sysLine(chat), '| pc', st.entities.pc.sheet.coin_cp, 'ossen', st.entities['npc.ossen'].sheet.coin_cp);
    }
    // not enough coin: is the button offered, what does the command do
    {
        const poor = inject(structuredClone(due), [{ t: 'coin.changed', d: { id: 'pc', value: 100, delta: 100 - s.entities.pc.sheet.coin_cp, why: 'probe: poor' } }]);
        const ps = T.state(poor);
        log('   poor (100 cp): pay offered', pa.partyControls(ps, E.content).filter((a) => a.act === 'pay').length, '| partyView claim line:', (await import(`${root(rootName)}/src/party.js`)).partyView(ps, E.content, false, 'npc.ossen').filter((l) => /cp paid/.test(l)));
        const r = await T.system(poor, `#party pay ${CLAIM} 165`);
        log('   poor pays 165 ->', r.action, '|', sysLine(poor), '| coin', T.state(poor).entities.pc.sheet.coin_cp);
    }
}
