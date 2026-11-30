// The same bypass with the archived prose and time deltas (R3b): the trap catches him in part 2; the extraction reports
// part 3, part 2 (where the trap springs) and the hall, with the minutes the archived extraction gave.
import { content, FX, upTo, playerAgain, scores, NEVER, outcomeOf, evs, foldChat, rec, scripted, processReplyAny, runExtraction, S3, S2, HALL, QUEST } from './lib.mjs';
await scores({ moderate: NEVER }, async () => {
    for (const [name, withS2] of [['archived extraction (part 3, hall)', false], ['the same + an arrival in part 2 where the trap springs', true]]) {
        const chat = upTo(50);
        await playerAgain(chat, 49, FX.answers['49']);
        const before = foldChat(chat.slice(0, 49)).state;
        const ex = JSON.parse(FX.answers['50'][0].content);
        if (withS2) { const i = ex.deltas.findIndex((d) => d.type === 'feature'); ex.deltas.splice(i, 0, { seq: 2.5, type: 'arrive', at: S2, evidence: 'In the second gallery the floor betrayed itself' }); ex.deltas.forEach((d, n) => { d.seq = n + 1; }); }
        delete chat[50].extra.avereth;
        processReplyAny(chat, 50, content, {});
        await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex) }]));
        const s = foldChat(chat).state;
        console.log(`${name}:\n   deltas ${ex.deltas.map((d) => d.type === 'arrive' ? 'arrive ' + d.at.split('.').at(-1) : d.type === 'time' ? `time ${d.minutes}` : d.type).join(' | ')}\n   FINAL at ${s.scene.at.split('.').at(-1)} | minutes booked ${evs(chat, 50, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)} | rejected ${evs(chat, 50, 'delta.rejected').map((e) => e.d.rule).join(',') || '-'} | HP ${before.entities.pc.sheet.hp} -> ${s.entities.pc.sheet.hp} | feat.1 ${s.features['feat.1'].status} | quest ${s.quests[QUEST].status} | coin ${evs(chat, 50, 'coin.changed').reduce((n, e) => n + e.d.delta, 0)}`);
    }
});
