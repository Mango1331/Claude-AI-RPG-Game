// K1-288 #20 in the isolated host, followed by a new, addressed introduction.
// The original prefix and six unsorted deltas live on the documentation branch.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { openPane } from './hub_helpers.mjs';

const clerk = 'npc.alderwatch_guild_scribe';
const hall = 'loc.alderwatch.guild_hall';
const archive = 'testrun_10b/openrouter-20261205-opt-reise/K1-seed288-explorativ/chat.jsonl.xz';
let replies;
export const guildStepResponse = purpose => replies?.[purpose];

export async function guildStepSmoke({ page, send, idle, calls, out, onReload }) {
    const docs = process.env.AVERETH_RESEARCH_ROOT;
    if (!docs) throw new Error('guild_step needs AVERETH_RESEARCH_ROOT (documentation checkout containing ' + archive + ')');
    const original = execFileSync('xz', ['-dc', path.resolve(docs, archive)], { encoding: 'utf8', maxBuffer: 32 << 20 })
        .trim().split('\n').map(line => JSON.parse(line)).filter(m => 'mes' in m);
    const before = original.slice(0, 39);
    const player = original[39];
    const narration = original[40];
    const report = narration.extra.avereth.extraction.raw;
    const checks = {};
    const snapshot = () => page.evaluate(async (clerk) => {
        const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat;
        const { state, errors } = foldChat(chat);
        return {
            at: state.scene.at, inScene: state.scene.present.includes(clerk),
            nameSource: state.knowledge[clerk]?.['f.pc.name']?.source || null,
            end: chat.at(-1)?.extra?.avereth?.extraction?.status,
            lastPlayer: chat.findLast(m => m.is_user)?.mes,
            moves: (chat.at(-1)?.extra?.avereth?.events || []).filter(e => e.t === 'scene.moved').map(e => e.d.at),
            errors: errors.length
        };
    }, clerk);
    const reload = async () => {
        await idle();
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); });
        onReload();
        await idle();
    };
    try {
        await idle();
        await page.evaluate(async (prefix) => {
            const c = SillyTavern.getContext();
            c.chat.splice(0, c.chat.length, ...prefix.map(m => ({ ...m, name: m.is_user ? c.name1 : c.name2 })));
            delete c.chatMetadata.pending_action_input;
            await c.saveChat(); await c.reloadCurrentChat();
        }, before);
        onReload();
        await idle();
        const firstCall = calls.length;
        replies = {
            plan: player.extra.avereth.plan.raw[0],
            narrator: narration.mes, extract: JSON.stringify(report),
            board: fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8')
        };
        await send(player.mes);
        const arrival = await snapshot();
        checks.originalOrder = report.deltas.find(d => d.ref === clerk && d.at === hall).seq
            < report.deltas.find(d => d.type === 'arrive' && d.at === hall).seq;
        checks.twoMoves = JSON.stringify(arrival.moves) === JSON.stringify(['loc.alderwatch.main_street_of_alderwatch', hall]);
        checks.originalExtraction = calls.slice(firstCall).filter(c => c.purpose === 'extract').length === 1 && arrival.end === 'applied';
        checks.clerkAtDestination = arrival.at === hall && arrival.inScene && !arrival.nameSource;
        await reload();
        const loaded = await snapshot();
        checks.reloadBeforeMeeting = loaded.inScene && loaded.at === hall && loaded.errors === 0;
        await openPane(page, 'present');
        const talk = page.locator('[data-av-talk="' + clerk + '"]');
        checks.addressableAfterReload = await talk.count() === 1;
        checks.correctTarget = false;
        checks.introductionReachedClerk = false;
        let after;
        if (checks.addressableAfterReload) {
            await talk.click();
            const draft = await page.inputValue('#send_textarea');
            checks.correctTarget = draft.includes(clerk);
            replies = {
                plan: '{"commands":[]}',
                narrator: 'The clerk listens as Alaric says, "My name is Alaric Red." He repeats the name aloud and nods.',
                extract: JSON.stringify({ scene: null, expected: {}, deltas: [
                    { seq: 1, type: 'learn', who: clerk, s: 'Alaric', p: 'name', o: 'Alaric Red', how: 'told', from: 'pc' }
                ] })
            };
            await send('My name is Alaric Red. ' + draft);
            await reload();
            after = await snapshot();
            checks.introductionReachedClerk = after.at === hall && after.inScene && after.lastPlayer.includes(clerk)
                && after.nameSource === 'told:pc' && after.end === 'applied' && after.errors === 0;
        }
        fs.writeFileSync(path.join(out, 'guild_step.json'), JSON.stringify({ archive, arrival, loaded, after, checks }, null, 2));
        return checks;
    } finally { replies = null; }
}
