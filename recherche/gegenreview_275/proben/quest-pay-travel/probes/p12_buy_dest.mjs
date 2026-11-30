// Probe 12: "go to the market and buy X for at most N" (a purchase bound to the arrival) per travel outcome.
import { engine, rootOf, SC, scripted, forcePulse, say, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const host = await E.imp('src/host.js');
const STALL = 'loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market', TOWN = 'loc.alderwatch', SHOP = 'loc.alderwatch.deylmeres_readings_requisites';
const TEXT = "I go to the provisioner's stall and buy a trail ration for at most 5 copper.";
const plan = [{ seq: 1, type: 'go', to: STALL, quote: "I go to the provisioner's stall" }, { seq: 2, type: 'buy', what: 'trail ration', from: null, qty: 1, max_cp: 5, any_price: false, price_evidence: { basis: 'total', quote: '5 copper', currency_quote: null }, quote: 'buy a trail ration for at most 5 copper' }];
const offer = (seller, cp, said) => ({ type: 'offer', seller, lines: [{ what: 'trail ration', kind: 'goods', service: null, qty: 1, price_cp: cp, said, effect: null, teaches: null, equipment: null, base: null, quality: null, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said, currency_quote: null } }] });
const facts = (chat) => { const s = E.foldChat(chat).state; return { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, rations: Object.values(s.objects).filter((o) => /ration/i.test(o.name) && o.holder?.entity === 'pc').map((o) => `${o.name}×${o.qty ?? 1}`), decisions: (s.decisions || []).filter((d) => d.kind === 'purchase').map((d) => `${d.id}@${d.at}`), openOffers: Object.values(s.offers).filter((o) => o.status === 'open' && !o.canon).map((o) => `${o.id}:${o.seller}@${o.at}`),
    purchases: chat.flatMap((m) => host.messageEvents(m).filter((e) => e.t === 'transaction.completed' && e.d.from === 'pc')).map((e) => `${e.d.cp}cp→${e.d.to}`) }; };
async function run(label, { force = { open: false }, prose, extraction, swipe = null }) {
    await forcePulse(E.content, force, async () => {
        const chat = structuredClone(SC.s10_charakter.chat);
        const before = facts(chat);
        await say(E, chat, TEXT, plan);
        const u = chat.length - 1;
        const rr = await reply(E, chat, prose, extraction);
        const a = chat.length - 1;
        const out = { player: summary(E, chat, u).resolutions, before, after: facts(chat), reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a)?.items, res: rr.res };
        if (swipe) {
            const msg = chat[a];
            msg.swipes = [msg.mes]; msg.swipe_info = [{ extra: structuredClone(msg.extra) }, { extra: {} }]; msg.swipe_id = 1; delete msg.extra.display_text;
            E.onSwipedV4(chat, a);
            await E.prepareGenerationAsync(chat, E.content, { type: 'swipe', llm: scripted([]) });
            msg.mes = swipe.prose; msg.swipes[1] = swipe.prose; delete msg.extra.avereth;
            E.processReplyAny(chat, a, E.content, {});
            await E.runExtraction(chat, a, E.content, scripted([{ purpose: 'extract', content: JSON.stringify(swipe.extraction) }]));
            out.afterSwipe = facts(chat);
        }
        show(label, out);
    });
}
const SAID4 = '"Four copper for a trail ration," the stallholder says.', SAID9 = '"Nine copper for a trail ration," the stallholder says.';
const arrived = (cp, said) => ex({ 1: true, 2: { priced: true, taken_anyway: false } }, [{ type: 'arrive', at: STALL, with: null, forced_by: null }, { type: 'person.new', ref: 'npc.npcstallholder', name: null, role: 'stallholder', desc: ['stallholder'], armed: null, present: true, relevant: null, threat: null, at: null, band: null, distinct_from: null, individual_rank: null }, offer('npc.npcstallholder', cp, said)]);
await run('P1 arrives, 4 copper named (within the limit)', { prose: `He reaches the stall. ${SAID4}`, extraction: arrived(4, 'Four copper'), swipe: { prose: `He reaches the stall again. ${SAID4}`, extraction: arrived(4, 'Four copper') } });
await run('P2 arrives, 9 copper named (above the limit)', { prose: `He reaches the stall. ${SAID9}`, extraction: arrived(9, 'Nine copper') });
await run('P3 stops in the town; a hawker there names 4 copper', { prose: `In the town a hawker stops him. "Four copper for a trail ration," the hawker says.`, extraction: ex({ 1: false, 2: { priced: true, taken_anyway: false } }, [{ type: 'arrive', at: TOWN, with: null, forced_by: null }, { type: 'person.new', ref: 'hawker', name: null, role: 'hawker', desc: ['a hawker with a tray'], armed: null, present: true, relevant: null, threat: null, at: null, band: null, distinct_from: null, individual_rank: null }, offer('hawker', 4, 'Four copper')]) });
await run('P4 OPEN window: a pedlar on the road names 4 copper (road stop)', { force: { open: true, kind: 'meeting' }, prose: `Halfway a pedlar waves him down. "Four copper for a trail ration," the pedlar says.`, extraction: ex({ 1: false, 2: { priced: true, taken_anyway: false } }, [{ type: 'person.new', ref: 'pedlar', name: null, role: 'pedlar', desc: ['a pedlar with a pack'], armed: null, present: true, relevant: null, threat: null, at: null, band: null, distinct_from: null, individual_rank: null }, offer('pedlar', 4, 'Four copper')]) });
await run('P5 no arrival; the warden at the gate names 4 copper', { prose: `He lingers at the gate. "Four copper for a trail ration," the chapel warden says.`, extraction: ex({ 1: false, 2: { priced: true, taken_anyway: false } }, [offer('npc.npcchapel_warden', 4, 'Four copper')]) });
