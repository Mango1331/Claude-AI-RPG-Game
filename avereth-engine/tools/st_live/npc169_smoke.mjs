// Real ST host / scripted provider (NPC E2-A, .169): User04's three integrity situations in SillyTavern, each from the
// original chat up to the player turn (tests/v4/fixtures/user04_qol159.json.gz): the return to the Guild hall (I72
// prose; met of the narrated crossbowman), the acceptance handled by the older clerk (I73/I74; handled_by of a new
// person), and GO + conditional turn-in with the clerk the original I64 prose shows by pronoun. Plus save/reload and
// the outgoing extractor request (its met/desk shapes). The provider is scripted: this proves the host path, never
// that a free extractor fills met/handled_by from natural prose.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
// ADAPTED MOCK (Arch-P5): the User04 recording predates the area model of Arch-Paket 3; its hunting state is carried over
// as in the tests (tests/helpers/area_model.js areaChat), so the status line reads no historic hunt as a problem
import { areaChat } from '../../tests/helpers/area_model.js';
import { foldChat } from '../../src/host.js';

const f = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/user04_qol159.json.gz', import.meta.url))));
const HALL = 'loc.alderwatch.guild_hall', BOW = 'npc.npcbench_crossbowman', CLERKS = 'npc.npcguild_clerks';
const TITAN = 'quest.slay_the_marsh_titan_of_hollowmere', CATA = 'quest.clear_the_old_crown_catacombs_level_1';
const cmds = (i) => f.chat[i].extra.avereth.events.find((e) => e.t === 'cmd.interpreted').d.commands;
const arrive = { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null, scene: null };
const BACK = '*I head back over to the adventurers hall*';
const met72 = structuredClone(f.extractions['72']);
met72.expected['1'].met = [{ who: BOW, evidence: 'the stocky man with the crossbow sat over fresh maps again' }];
const older = { seq: 1, type: 'person.new', ref: 'older_clerk', name: null, role: 'clerk', desc: ['older man with ink-stained fingers weighing something on a small brass scale'], armed: null, present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null, scene: null };
export const npc169Turns = [
    { key: 'npc169met', player: BACK, plan: { commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I head back over to the adventurers hall', within: null }] }, reply: f.chat[72].mes, answer: met72 },
    // Arch-P5 (Rückbau §13.8): the turns npc170left and npc171stoodleft (.170/.171: a clerk the reply shows leaving before he
    // came, reported as met, was refused by the engine's reading of the evidence words, met_evidence) are gone with that
    // language check: who the reply shows there is the report's (§13.5, §13.6), not a sentence reading of the engine
    { key: 'npc169accept', player: f.chat[73].mes, plan: { commands: cmds(73) }, reply: f.chat[74].mes,
        answer: { scene: HALL, expected: { 1: { handled_by: { who: 'older_clerk', evidence: 'The older clerk took it, read the client line, then looked up at Alaric over the top of the slip' } } }, deltas: [older] } },
    { key: 'npc169turnin', player: f.chat[63].mes, plan: { commands: cmds(63) }, reply: f.chat[64].mes,
        answer: { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null, met: null }, 2: { handled_by: { who: CLERKS, evidence: 'she said, and took the slip' } } }, deltas: [arrive, { seq: 2, type: 'enter', who: CLERKS, evidence: null, scene: null }] } },
];
const allText = (request) => (request?.messages || []).map((m) => String(m.content)).join('\n');

export async function npc169Smoke({ page, send, idle, calls, onReload, out }) {
    const seed = async (end) => {
        await page.evaluate(async (prefix) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...prefix); await c.saveChat(); await c.reloadCurrentChat(); },
            areaChat(f.chat.slice(0, end), (c) => foldChat(c)).map((m) => ({ name: m.is_user ? 'Alaric' : 'Avereth', ...m })));
        onReload();
        await page.waitForTimeout(600);
    };
    const snapshot = () => page.evaluate(async () => {
        const { foldChat, rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat, folded = foldChat(chat), s = folded.state;
        const user = chat.findLast((m) => m.is_user), r = chat.at(-1)?.is_user ? null : rec(chat.at(-1));
        // Arch-P5: a coupled journey books his arrival and its dependent steps with his message (Arch-Paket 3, §13.4.2): the
        // turn-in at the hall he arrives at is resolved there and then (cmd.resolved), no deferred step completed in the reply
        const userEvents = (rec(user)?.events || []).filter((e) => ['cmd.resolved', 'cmd.completed', 'quest.status'].includes(e.t)).map((e) => ({ t: e.t, d: e.d }));
        const outcome = rec(user)?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        return { errors: folded.errors, present: s.scene.present, at: s.scene.at, knowledge: s.knowledge, coin: s.entities.pc.sheet.gold, quests: Object.fromEntries(Object.entries(s.quests).map(([k, q]) => [k, q.status])),
            entities: Object.values(s.entities).filter((e) => e.kind === 'npc').map((e) => ({ id: e.id, traits: e.traits || '' })),
            outcome: outcome ? { known_at: outcome.known_at || null, desk: outcome.desk || null, expected_keys: outcome.expected_keys } : null,
            replyEvents: (r?.events || []).map((e) => ({ t: e.t, d: ['scene.entered', 'knowledge.gained', 'delta.rejected', 'cmd.completed', 'entity.created'].includes(e.t) ? (e.t === 'entity.created' ? { id: e.d.entity.id, traits: e.d.entity.traits } : e.d) : null })),
            userEvents, extraction: r?.extraction?.status || null };
    });
    const checks = {}, evidence = [];
    const play = async (key, end) => {
        await seed(end);
        const before = await snapshot(), n = calls.length;
        await send(npc169Turns.find((t) => t.key === key).player); await idle();
        const st = await snapshot();
        const extract = calls.slice(n).filter((c) => c.purpose === 'extract');
        const narr = calls.slice(n).findLast((c) => c.purpose === 'narrator');
        evidence.push({ key, outcome: st.outcome, userEvents: st.userEvents, quests: st.quests, replyEvents: st.replyEvents.filter((e) => e.d), extractorCalls: extract.length,
            extractorExpected: allText(extract.at(-1)).split('\n').filter((l) => /^expected — /.test(l)), narratorPeopleOf: allText(narr).split('\n').filter((l) => /^PEOPLE OF |^- npc\./.test(l)) });
        return { st, before, extract, narr };
    };
    const ev = (st, t) => st.replyEvents.filter((e) => e.t === t);
    // 1. the return: the narrated crossbowman is met; the others stay out; the extractor is asked for met
    const a = await play('npc169met', 71);
    checks.metKnownAt = JSON.stringify([...(a.st.outcome?.known_at?.['1'] || [])].sort()) === JSON.stringify([CLERKS, BOW].sort());
    checks.metEntered = ev(a.st, 'scene.entered').some((e) => e.d.id === BOW) && a.st.present.includes(BOW) && !a.st.present.includes(CLERKS);
    // Arch-P5 (Arch-Paket 2, §13.5): PEOPLE OF <place> in place of KNOWN AT and the arrival cards (catalog.js peopleOf); the
    // narrator and the extractor read the same block, and the extractor's met names its ids (content/deltas.json go.met)
    const peopleOf = (text) => /^PEOPLE OF Adventurers' Guild hall, Alderwatch \(known there;/m.test(text) && text.includes(`- ${CLERKS} — `) && text.includes(`- ${BOW} — `);
    checks.metAsked = a.extract.length === 1 && peopleOf(allText(a.extract[0])) && /id of PEOPLE OF the reply shows there/.test(allText(a.extract[0]));
    checks.metNarratorPeopleOf = peopleOf(allText(a.narr));
    checks.metApplied = !a.st.errors.length && a.st.extraction === 'applied' && a.st.coin === a.before.coin;
    await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); await SillyTavern.getContext().reloadCurrentChat(); });
    onReload(); await page.waitForTimeout(800);
    const re = await snapshot();
    checks.reloadKeepsPresence = !re.errors.length && JSON.stringify(re.present) === JSON.stringify(a.st.present);
    // (1b/1c of .170/.171, met_evidence: gone, see npc169Turns)
    // 2. I73/I74: the older clerk is a new person who knows the acceptance; the wiry woman stays the bystander
    const b = await play('npc169accept', 73);
    const made = ev(b.st, 'entity.created').map((e) => e.d).find((e) => /older man/.test(e.traits || ''));
    checks.acceptDesk = JSON.stringify(b.st.outcome?.desk) === JSON.stringify({ 1: { quest: TITAN, kind: 'accept' } }) && b.st.outcome?.expected_keys?.['1'] === 'desk';
    checks.acceptNewClerk = !!made && made.id !== CLERKS && !ev(b.st, 'scene.entered').some((e) => e.d.id === CLERKS);
    checks.acceptHandlerKnows = ev(b.st, 'knowledge.gained').filter((e) => e.d.about === `f.pc.accepted.${TITAN}`).map((e) => e.d.who).join() === made?.id;
    checks.acceptNoBooking = b.st.quests[TITAN] === 'active' && b.st.coin === b.before.coin && !b.st.errors.length && b.st.extraction === 'applied';
    checks.acceptAskedDesk = /handled_by: the Guild person|"handled_by":/.test(allText(b.extract.at(-1))) && b.extract.length === 1;
    // 3. I63/I64: GO + conditional turn-in; the pronoun handler learns the completion after its cmd.completed
    const c = await play('npc169turnin', 63);
    const done = c.st.replyEvents.findIndex((e) => e.t === 'cmd.completed' && e.d.seq === 2 && e.d.ok);
    const knew = c.st.replyEvents.findIndex((e) => e.t === 'knowledge.gained' && e.d.who === CLERKS && e.d.about === `f.pc.completed.${CATA}`);
    // Arch-P5: the turn-in of the coupled journey is resolved with his message (Arch-Paket 3: cmd.resolved and the contract
    // completed in his record), so before the handler shown in the reply learns of it; a deferred one completes in the reply
    const doneWithMessage = c.st.userEvents.some((e) => e.t === 'cmd.resolved' && e.d.seq === 2 && e.d.status === 'resolved')
        && c.st.userEvents.some((e) => e.t === 'quest.status' && e.d.id === CATA && e.d.to === 'completed' && e.d.step === 2);
    checks.turnInDesk = JSON.stringify(c.st.outcome?.desk) === JSON.stringify({ 2: { quest: CATA, kind: 'turn_in' } });
    checks.turnInHandlerKnows = knew >= 0 && (doneWithMessage || (done >= 0 && knew > done)) && c.st.quests[CATA] === 'completed';
    checks.turnInApplied = !c.st.errors.length && c.st.extraction === 'applied' && c.extract.length === 1;
    fs.writeFileSync(path.join(out, 'npc169_requests.json'), JSON.stringify(evidence, null, 2));
    return checks;
}
