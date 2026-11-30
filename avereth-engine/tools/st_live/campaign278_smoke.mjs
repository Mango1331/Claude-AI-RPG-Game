// .278: a new mock campaign on this build (SillyTavern 1.19.1, isolated sandbox, mock provider), played as a player plays
// one, through Fachplan B package 1 and Fachplan C stage C-0 in their natural order:
//  - the start on the verge outside Alderwatch, an open place (B1 1C): the rest pane says so, a rest there has the
//    street's safety;
//  - the Guild: the hall, his registration, the board, the Dungeon contract;
//  - a companion by invitation (Hild) and a moment of the two of them the story tells (C-0: last personal);
//  - the way to the Catacombs with a passing event on it (B1 1A: told in passing, he arrives in the same reply);
//  - the entry into the Catacombs with her;
//  - the way back out of the Catacombs and on to the Guild hall, halted on the road (B1 1A/1B: a blocking obstacle;
//    his later step of the message is refused 'road halted'); then on to the hall (out of the gallery first: with the
//    gallery's skeletons beside him the road draws no window);
//  - #npc and the person card: what they lived through together, as Alaric lived it (C-0); the narrator's card of her;
//  - the model calls of each narrated turn: plan, narrator, extract, nothing more (T-03);
//  - saved, reloaded, continued, one revision (swipe and back), saved and reloaded again (R-01).
// Mock answers only; no provider. Writes campaign278_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { openPane, closePane } from './hub_helpers.mjs';

const BOARD = fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8');
const HALL = 'loc.alderwatch.guild_hall', VERGE = 'loc.alderwatch.verge', CATA = 'loc.old_crown_catacombs';
const REST_VERGE = 'I sit down in the grass of the verge and rest for an hour.';
const TO_CATA = 'Hild and I set off west for the Old Crown Catacombs.';
const OUT = 'We back out of the gallery and climb the stair to the chapel again.';
const BACK = 'We walk back to the Guild hall in Alderwatch, then I buy a loaf at the market.';
const ON = 'We find a way around the washed-out ford and go on to the Guild hall with Hild.';
// rules.pulse.force entries of the installed copy (run_c.mjs): exactly these messages get the window named here
export const CAMPAIGN278_FORCE = [
    { open: false, when: REST_VERGE },
    { open: false, when: OUT },
    { open: true, kind: 'trace', when: TO_CATA },
    { open: true, kind: 'obstacle', cue: 'crossing', when: BACK },
    { open: false, when: ON },
];

let replies = null;
export const campaign278Response = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

export async function campaign278Smoke({ page, idle, calls, send, getDriver, setDriver, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const checks = {}, notes = {};
    const look = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js');
        const f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const events = c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0);
        const members = Object.fromEntries(Object.entries(s.party?.members || {}).map(([id, m]) => [id, m.mode]));
        return { length: c.chat.length, events, errors: (f.errors || []).length, failures: (f.failures || []).length, turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.coin_cp,
            members, present: s.scene.present.slice(), memories: (s.memories || []).length,
            verify: globalThis.averethProjection?.verify?.() ?? null,
            status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ').trim() || '', cards: document.querySelectorAll('#chat .av-turncard').length,
            last: { swipe: c.chat.at(-1)?.swipe_id ?? 0, swipes: c.chat.at(-1)?.swipes?.length ?? 0 } };
    }, base);
    const same = (a, b) => ['length', 'events', 'turn', 'minute', 'at', 'hp', 'mp', 'coin', 'memories'].every((k) => a[k] === b[k]) && JSON.stringify(a.members) === JSON.stringify(b.members);
    // the record of the last player message: its PULSE decision, its resolutions and the outcome's lines
    const lastTurn = () => page.evaluate(() => {
        const m = SillyTavern.getContext().chat.findLast((x) => x.is_user && x.extra?.avereth?.events);
        const ev = m?.extra?.avereth?.events || [];
        const o = ev.findLast((e) => e.t === 'outcome.recorded')?.d.outcome || {};
        return { pulse: ev.find((e) => e.t === 'pulse.rolled')?.d || null, resolutions: (o.resolutions || []).map((r) => ({ seq: r.seq, type: r.type, status: r.status, reason: r.reason || null })),
            actions: o.actions || [], road: (o.extra || []).filter((l) => l.startsWith('THE ROAD')), gos: (o.auth?.gos || []).map((g) => ({ to: g.to, halt: g.halt || null })) };
    });
    const reply = (commands, narrator, deltas = [], expected = {}) => { replies = { plan: JSON.stringify({ commands }), narrator, extract: JSON.stringify({ scene: 'here', expected, deltas, memory: null }) }; };
    const purposesSince = (n) => calls.slice(n).map((c) => c.purpose);
    const travelClick = async (key) => {
        await openPane(page, 'travel');
        await page.locator(`[data-avereth-travel="${key}"]`).click().catch(() => {});
        await page.waitForTimeout(150);
        await page.locator('#avereth-action-send').click().catch(() => {});
        await page.waitForTimeout(500);
        await idle();
    };
    const created = await page.evaluate(() => structuredClone(SillyTavern.getContext().chat));
    try {
        // ------------------------------------------------------------------ the start on the verge (B1 1C)
        const start = await look();
        notes.start = start;
        checks.freshCampaign = start.errors === 0 && start.failures === 0 && start.at === VERGE;
        await openPane(page, 'rest');
        notes.restLine = await page.evaluate(() => document.querySelector('#avereth-rest-place')?.textContent || '');
        await closePane(page, 'rest');
        checks.restPaneSaysOpenPlace = /offenen Platz/.test(notes.restLine);
        let n = calls.length;
        reply([{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: REST_VERGE.replace(/\.$/, '') }], 'He sits in the grass of the verge and rests while the carts creak past.', [], { 1: { minutes: 60, done: true } });
        await send(REST_VERGE);
        await idle();
        const rested = await lastTurn();
        notes.rest = { pulse: rested.pulse, calls: purposesSince(n) };
        checks.vergeRestIsStreet = rested.pulse?.exposure === 'pause' && rested.pulse?.safety === 'street' && rested.pulse?.frame === 'street';
        checks.narratedTurnThreeCalls = JSON.stringify(notes.rest.calls) === JSON.stringify(['plan', 'narrator', 'extract']);
        // ------------------------------------------------------------------ the Guild
        replies = { narrator: 'He walks into Alderwatch to the Guild hall. A Guild clerk sits behind the counter.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
            { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
            { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['Guild clerk behind the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }], memory: null }) };
        await travelClick(`go:${HALL}:`);
        replies = null;
        const hall = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            return { at: s.scene.at, clerk: s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc') || null };
        }, base);
        notes.hall = hall;
        checks.atGuildHall = hall.at === HALL && !!hall.clerk;
        reply([{ seq: 1, type: 'guild.register', quote: 'Register me' }, { seq: 2, type: 'pay', to: hall.clerk, amount_cp: 20, for: 'the fee', quote: 'here are the 2 silver', money: { quote: '2 silver', currency_quote: null }, recipient_quote: null }],
            'The clerk writes him into the ledger and hands him a Guild plate.');
        await send('Register me, please; here are the 2 silver.');
        await idle();
        replies = { plan: JSON.stringify({ commands: [{ seq: 1, type: 'board.read', rank: null, quote: 'I read the board.' }] }), board: BOARD, narrator: 'He reads the notices pinned to the board.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await send('I read the board.');
        await idle();
        replies = null;
        const listed = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            const q = Object.values(s.quests).find((x) => x.dungeon === 'loc.old_crown_catacombs' || /Catacombs/.test(x.title));
            return { member: s.guild?.membership?.rank || null, quest: q?.id || null, title: q?.title || null };
        }, base);
        notes.listed = listed;
        if (listed.quest) {
            const take = `I take the contract "${listed.title}".`;
            reply([{ seq: 1, type: 'quest.accept', quest: listed.quest, quote: take }], 'The clerk logs the contract and hands him the slip.');
            await send(take);
            await idle();
        }
        checks.registeredWithContract = listed.member === 'Novice' && !!listed.quest;
        // ------------------------------------------------------------------ a companion and a moment of the two (C-0)
        reply([{ seq: 1, type: 'other', what: 'greet', quote: 'I nod to the sellsword by the counter.' }],
            'A scarred sellsword named Hild leans on the counter and looks him over.',
            [{ seq: 1, type: 'person.new', ref: 'p.hild', name: 'Hild', role: 'sellsword', desc: ['scarred sellsword'], armed: 'short sword', present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }]);
        await send('I nod to the sellsword by the counter.');
        await idle();
        const hild = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            return Object.values(s.entities).find((e) => e.name === 'Hild' && s.scene.present.includes(e.id))?.id || null;
        }, base);
        notes.hild = hild;
        if (hild) {
            replies = { party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'accept' }); } };
            await page.fill('#send_textarea', '#party');
            await page.click('#send_but');
            await page.waitForSelector('#avereth-party-panel[open]', { timeout: 10000 }).catch(() => {});
            const box = page.locator(`#avereth-party-panel input[value="${hild}"]`);
            if (await box.count()) await box.check();
            await page.locator('#avereth-party-panel [data-party-action="invite"]').first().click().catch(() => {});
            await idle();
            replies = null;
            await closePane(page, 'party').catch(() => {});
            reply([{ seq: 1, type: 'other', what: 'ask Hild about her scar', quote: 'I ask Hild about the scar on her jaw.' }],
                'Hild touches the scar. "The bridge at Fennick," she says, and tells him how she held it alone until the militia came.',
                [{ seq: 1, type: 'memory', text: 'Hild told Alaric how she got the scar on her jaw holding the bridge at Fennick alone', who: [hild, 'pc'], imp: 6 }]);
            await send('I ask Hild about the scar on her jaw.');
            await idle();
        }
        const party = await look();
        notes.party = party.members;
        checks.companionFollows = !!hild && party.members[hild] === 'follow';
        // ------------------------------------------------------------------ to the Catacombs, a passing event (B1 1A)
        n = calls.length;
        reply([{ seq: 1, type: 'go', to: CATA, quote: TO_CATA.replace(/\.$/, '') }], 'On the way west they pass fresh cart tracks that turn off into the heather; by noon they reach the ruined chapel above the catacombs.',
            [{ seq: 1, type: 'arrive', at: CATA, with: null, forced_by: null }], { 1: { arrived: true, at: CATA, with: null } });
        await send(TO_CATA);
        await idle();
        const way = await lastTurn();
        const there = await look();
        notes.passing = { pulse: way.pulse, road: way.road, at: there.at, calls: purposesSince(n) };
        checks.passingEventTold = way.pulse?.open === true && way.pulse?.kind === 'trace' && way.pulse?.passing === true && way.pulse?.halt === false && way.road.some((l) => /in passing/i.test(l));
        checks.arrivedPastThePassingEvent = there.at === CATA && there.present.includes(hild) && there.errors === 0;
        checks.travelTurnThreeCalls = JSON.stringify(notes.passing.calls) === JSON.stringify(['plan', 'narrator', 'extract']);
        // ------------------------------------------------------------------ into the Catacombs with her
        const first = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), { firstSection } = await import(base + 'src/v4/movement.js');
            return firstSection(foldChat(SillyTavern.getContext().chat).state, 'loc.old_crown_catacombs');
        }, base);
        notes.firstSection = first;
        replies = { narrator: 'They go down the chapel stair into the first gallery.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: first, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: first, with: null, forced_by: null }], memory: null }) };
        await travelClick(`go:${CATA}:enter`);
        replies = null;
        const inside = await look();
        notes.inside = { at: inside.at, present: inside.present };
        checks.enteredWithHer = !!first && inside.at === first && inside.present.includes(hild) && inside.errors === 0;
        // ------------------------------------------------------------------ the way back, halted on the road (B1 1A)
        // out of the gallery first: with the gallery's skeletons beside him no window is drawn (they are what happens)
        reply([{ seq: 1, type: 'go', to: CATA, quote: OUT.replace(/\.$/, '') }], 'They back away from the niches and climb the stair to the ruined chapel.',
            [{ seq: 1, type: 'arrive', at: CATA, with: null, forced_by: null }], { 1: { arrived: true, at: CATA, with: null } });
        await send(OUT);
        await idle();
        const chapel = await look();
        notes.chapel = { at: chapel.at, present: chapel.present };
        checks.backAtTheChapel = chapel.at === CATA && chapel.present.includes(hild) && chapel.errors === 0;
        reply([{ seq: 1, type: 'go', to: HALL, quote: 'We walk back to the Guild hall in Alderwatch' }, { seq: 2, type: 'other', what: 'buy a loaf at the market', quote: 'then I buy a loaf at the market' }],
            'Out of the chapel and down the track east, the ford over the Wend is gone: the night\'s rain has torn it away and brown water runs fast where the stones were.', []);
        await send(BACK);
        await idle();
        const halted = await lastTurn();
        const road = await look();
        notes.halt = { pulse: halted.pulse, resolutions: halted.resolutions, actions: halted.actions, road: halted.road, gos: halted.gos, at: road.at };
        checks.haltOnTheWayBack = halted.pulse?.open === true && halted.pulse?.kind === 'obstacle' && halted.pulse?.halt === true && halted.pulse?.cue === 'crossing'
            && halted.gos.some((g) => g.to === HALL && g.halt === 'road');
        checks.laterStepRefused = halted.resolutions.some((r) => r.seq === 2 && r.status === 'refused' && r.reason === 'road halted') && halted.actions.some((l) => /^2\. NOT DONE/.test(l));
        checks.notAtTheHall = road.at !== HALL && road.errors === 0 && road.failures === 0;
        reply([{ seq: 1, type: 'go', to: HALL, quote: ON.replace(/\.$/, '') }], 'Half a mile upstream a fallen alder spans the water; they cross it and reach the Guild hall before dusk.',
            [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], { 1: { arrived: true, at: HALL, with: null } });
        n = calls.length;
        await send(ON);
        await idle();
        const back = await look();
        notes.on = { at: back.at, present: back.present };
        checks.onToTheHall = back.at === HALL && back.present.includes(hild) && back.errors === 0;
        // the narrator's card of Hild in this turn: what they lived through together from her side, her last personal moment
        const narr = calls.slice(n).find((c) => c.purpose === 'narrator');
        const prompt = (narr?.messages || []).map((m) => String(m.content)).join('\n');
        const card = prompt.split('\n').filter((l) => l.includes(`[${hild}]`) || /^\s+(?:shared with Alaric|last personal|toward Alaric):/.test(l));
        notes.narratorCard = card;
        checks.narratorCardHistory = card.some((l) => /shared with Alaric: .*in his party since D\d/.test(l)) && card.some((l) => /last personal: .*scar on her jaw/.test(l)) && !/no established attitude/.test(prompt);
        // T-04 (C-0 0.10): the reply's record keeps the narrator's diagnosis with the social share and Hild's delivered fields
        const diag = await page.evaluate(() => SillyTavern.getContext().chat.findLast((m) => !m.is_user && m.extra?.avereth?.narration?.context)?.extra.avereth.narration.context || null);
        notes.diagnosis = diag ? { social: diag.social, focus: diag.focusNpcIds } : null;
        checks.replyKeepsSocialDiagnosis = !!diag?.social && Array.isArray(diag.social.entries) && Number.isFinite(diag.social.allowance)
            && ((diag.social.cards?.[hild] || []).includes('history') || (diag.social.companions?.[hild] || []).includes('mechanics'));
        // ------------------------------------------------------------------ #npc and the person card (C-0, Alaric's side)
        await page.fill('#send_textarea', '#npc Hild');
        await page.click('#send_but');
        await page.waitForTimeout(800);
        await idle();
        const panel = await page.evaluate(() => [...document.querySelectorAll('#chat .mes .mes_text')].map((e) => e.innerText).findLast((t) => t.includes('[SYSTEM // NPC]')) || '');
        notes.npcPanel = panel;
        checks.npcLivedThroughTogether = /Lived through together: met D\d at Adventurers' Guild hall[^\n]*; in his party since D\d/.test(panel) && !/ENGINE STANCE|toward Alaric/.test(panel);
        await openPane(page, 'present');
        const personCard = await page.evaluate((id) => [...document.querySelectorAll('#avereth-present .av-card')].map((c) => c.textContent).find((t) => /Hild/.test(t)) || '', hild);
        await closePane(page, 'present');
        notes.personCard = personCard;
        checks.personCardHistory = /Gemeinsam erlebt/.test(personCard) && /in his party since D\d/.test(personCard);
        // ------------------------------------------------------------------ saved, reloaded, continued, revised (R-01)
        const played = await look();
        notes.played = played;
        checks.playedConsistent = played.errors === 0 && played.failures === 0 && played.verify === true && played.cards > 0;
        await getDriver().reload();
        setDriver();
        await idle();
        const reloaded = await look();
        notes.reloaded = reloaded;
        checks.reloadSameState = same(played, reloaded) && reloaded.errors === 0 && reloaded.verify === true && reloaded.status === played.status;
        reply([{ seq: 1, type: 'other', what: 'talk with Hild', quote: 'I thank Hild for the crossing.' }], 'Hild shrugs. "Alders are good for something."');
        await send('I thank Hild for the crossing.');
        await idle();
        const cont = await look();
        notes.cont = cont;
        checks.continuedAfterReload = cont.length === reloaded.length + 2 && cont.events > reloaded.events && cont.errors === 0 && cont.verify === true && cont.members[hild] === 'follow';
        const before = calls.length;
        replies = { narrator: 'Hild only nods and checks the edge of her sword.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await page.locator('#chat .last_mes .swipe_right').click();
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
        await idle();
        replies = null;
        const swiped = await look();
        notes.swiped = { ...swiped, calls: purposesSince(before) };
        checks.swipeNewVersion = swiped.last.swipe === 1 && swiped.last.swipes === 2 && swiped.errors === 0 && swiped.verify === true && calls.length > before;
        checks.swipeNoNewPurpose = notes.swiped.calls.every((p) => ['narrator', 'extract'].includes(p));
        await page.locator('#chat .last_mes .swipe_left').click();
        await page.waitForTimeout(600);
        await idle();
        const backAgain = await look();
        notes.back = backAgain;
        checks.swipeBackSameState = backAgain.last.swipe === 0 && same(cont, backAgain) && backAgain.errors === 0 && backAgain.verify === true;
        await getDriver().reload();
        setDriver();
        await idle();
        const again = await look();
        notes.again = again;
        checks.revisionSavedAndReloaded = same(backAgain, again) && again.last.swipe === 0 && again.last.swipes === 2 && again.errors === 0 && again.verify === true;
        // T-03: the purposes the campaign asked the model for (the mock's own log), none beyond the known ones
        notes.purposes = [...new Set(calls.map((c) => c.purpose))];
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'campaign278_notes.json'), JSON.stringify(notes, null, 2));
        await page.evaluate(async (chat) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat); await c.saveChat(); await c.reloadCurrentChat(); }, created).catch(() => {});
        setDriver();
        await idle().catch(() => {});
    }
    return checks;
}
