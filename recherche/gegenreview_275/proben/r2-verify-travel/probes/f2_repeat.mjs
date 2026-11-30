// F2 (travel-typed): PULSE 'repeat' for the same typed travel card on consecutive turns, against free text.
// run: ENGINE=<root> node probes/f2_repeat.mjs   (typed parts only on .275)
import { BUILD, content, chatOf, foldChat, travel, runTyped, runPlanned, reply, selectionOf, pulseOf, last } from './lib.mjs';
const noArrival = (chat, mes) => reply(chat, mes, { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
const show = (name, chat) => console.log(`  ${name.padEnd(46)} text=${JSON.stringify(chat.at(-1).mes).padEnd(40)} pulse=${JSON.stringify(pulseOf(chat))} ${last(chat)?.action_error || ''}`);
const optTo = (chat, to) => travel?.travelOptions(foldChat(chat).state, content).options.find((x) => x.to === to && !x.disabled);
console.log(`=== build ${BUILD}`);

// A: s02_gildenbrett, at the Guild hall of Alderwatch, overland to Crownheart; the reply does not move him
{
    const CH = 'loc.crownheart';
    console.log('A: s02_gildenbrett, Crownheart, reply without arrival in between');
    // free text, the same words twice (both builds)
    const f = chatOf('s02_gildenbrett');
    await runPlanned(f, 'I set out for Crownheart.', [{ seq: 1, type: 'go', to: CH, quote: 'I set out for Crownheart' }]); show('T1 free text', f);
    await noArrival(f, 'He packs his things at the hall and talks to the clerk about the road; the day slips away before he leaves.');
    const f2 = structuredClone(f);
    await runPlanned(f2, 'I set out for Crownheart.', [{ seq: 1, type: 'go', to: CH, quote: 'I set out for Crownheart' }]); show('T2 free text, the same words', f2);
    const f3 = structuredClone(f);
    await runPlanned(f3, 'Now I really leave for Crownheart.', [{ seq: 1, type: 'go', to: CH, quote: 'Now I really leave for Crownheart' }]); show('T2 free text, other words', f3);
    if (BUILD === '275') {
        const t = chatOf('s02_gildenbrett');
        await runTyped(t, selectionOf(optTo(t, CH))); show('T1 typed card', t);
        await noArrival(t, 'He packs his things at the hall and talks to the clerk about the road; the day slips away before he leaves.');
        const o2 = optTo(t, CH);
        console.log(`    card offered again: ${JSON.stringify(o2?.label)} group=${o2?.group}`);
        const t2 = structuredClone(t); await runTyped(t2, selectionOf(o2)); show('T2 typed, same card, empty text field', t2);
        const t3 = structuredClone(t); await runTyped(t3, selectionOf(o2), { text: 'Alaric shoulders his pack and goes.' }); show('T2 typed, same card, own roleplay text', t3);
        const g = structuredClone(t);
        const { runGo } = await import('./lib.mjs');
        await runGo(g, CH); show('T2 #go (after a typed T1)', g);
        const gg = chatOf('s02_gildenbrett'); await runGo(gg, CH); await noArrival(gg, 'He packs his things at the hall; the day slips away before he leaves.'); await runGo(gg, CH); show('T2 #go after #go', gg);
    }
}
// B: s05_pulse_halt: he stands on the road west of Alderwatch after an interrupted leg; continue twice
if (BUILD === '275') {
    console.log('B: s05_pulse_halt, on the road after an interrupted leg (previous input was free text)');
    const c = chatOf('s05_pulse_halt');
    const s = foldChat(c).state;
    const o = travel.travelOptions(s, content).options.find((x) => x.group === 'underway' && !x.disabled);
    console.log(`    card: ${JSON.stringify(o?.label)} -> ${o?.to}`);
    await runTyped(c, selectionOf(o)); show('T13 typed "Weiter nach" (after free text)', c);
    await noArrival(c, 'The strangers on the road keep him talking; the light goes and he makes camp by the verge.');
    const o2 = travel.travelOptions(foldChat(c).state, content).options.find((x) => x.to === o.to && !x.disabled);
    console.log(`    card again: ${JSON.stringify(o2?.label)}`);
    const c2 = structuredClone(c); await runTyped(c2, selectionOf(o2)); show('T14 typed, the same card again', c2);
    const c3 = structuredClone(c); await runPlanned(c3, 'At first light I walk on to Alderwatch.', [{ seq: 1, type: 'go', to: o.to, quote: 'At first light I walk on to Alderwatch' }]); show('T14 free text, own words', c3);
}
