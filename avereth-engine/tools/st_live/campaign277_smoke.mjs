// .277: a new mock campaign on this build (SillyTavern 1.19.1, isolated sandbox, mock provider). It starts as the player
// starts one (greeting, class, Skills) and then plays the .277 corrections in their natural order:
//  - start knowledge (K3, decision E1-B): his spot, Alderwatch with its Guild hall and the realm; no other place offered;
//    the old HUD's character panel hidden by default, the World panel shown (K2, decision E4);
//  - a pane open when he sends a narrated turn is closed (K2, decision E3);
//  - a place heard of by report (place.reported): offered in "Wege & Ziele" as known only by report;
//  - the Guild: his registration, the board, the Dungeon contract;
//  - a mixed party: one companion by invitation (ordinary share), one with his own fee bound to the contract (K1.1);
//  - the trip to the Dungeon with both: the gate card counts all three (K1.4), "Eintreten" offered, the entry;
//  - saved, reloaded, continued, one revision (swipe and back), saved and reloaded again.
// Mock answers only; no provider. Writes campaign277_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { openPane, closePane } from './hub_helpers.mjs';

// the Board generator's answer (tests/v4/patch8_lib.js progressionBoard, as the generator writes it): four hunts and the
// Dungeon contract of the Old Crown Catacombs
const BOARD = fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8');
const HALL = 'loc.alderwatch.guild_hall';

let replies = null;
export const campaign277Response = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

const CATA = 'loc.old_crown_catacombs';
const PANES = ['#avereth-travel', '#avereth-rest', '#avereth-party-panel', '#avereth-trade', '#avereth-quests', '#avereth-present', '#avereth-inventory', '#avereth-sheet', '#avereth-map'];

export async function campaign277Smoke({ page, idle, calls, send, getDriver, setDriver, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const checks = {}, notes = {};
    const look = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), { knownPlace } = await import(base + 'src/v4/place_book.js');
        const f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const events = c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0);
        const members = Object.fromEntries(Object.entries(s.party?.members || {}).map(([id, m]) => [id, m.mode]));
        const agreements = Object.values(s.party?.agreements || {}).map((a) => ({ who: a.who, phase: a.phase, cp: a.terms?.cp ?? null, half: !!a.terms?.half }));
        return { length: c.chat.length, events, errors: (f.errors || []).length, failures: (f.failures || []).length, turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.coin_cp,
            known: Object.keys(s.places).filter((id) => knownPlace(s, id)).sort(), cata: s.places['loc.old_crown_catacombs']?.known ?? null,
            members, agreements, present: s.scene.present.slice(),
            verify: globalThis.averethProjection?.verify?.() ?? null, legacy: document.body.classList.contains('av-legacy-hud'),
            status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ').trim() || '', cards: document.querySelectorAll('#chat .av-turncard').length,
            last: { swipe: c.chat.at(-1)?.swipe_id ?? 0, swipes: c.chat.at(-1)?.swipes?.length ?? 0 } };
    }, base);
    const same = (a, b) => ['length', 'events', 'turn', 'minute', 'at', 'hp', 'mp', 'coin'].every((k) => a[k] === b[k]) && JSON.stringify(a.members) === JSON.stringify(b.members) && JSON.stringify(a.known) === JSON.stringify(b.known);
    const ways = async () => {
        await openPane(page, 'travel');
        await page.waitForTimeout(200);
        const list = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].map((b) => ({ key: b.dataset.averethTravel, text: b.innerText.replace(/\s+/g, ' ').trim(), disabled: !!b.disabled })));
        await closePane(page, 'travel');
        return list;
    };
    const lastAnswer = () => page.evaluate(() => {
        const els = [...document.querySelectorAll('#chat .mes:not([is_user="true"])')], el = els.at(-1);
        const text = el?.querySelector('.mes_text')?.innerText || '';
        const hud = [...(el?.querySelectorAll('.mes_text details[class*="avereth-hud"]') || [])].map((d) => ({ summary: d.querySelector('summary')?.textContent || '', shown: getComputedStyle(d).display !== 'none' }));
        const party = [...(el?.querySelectorAll('.mes_text div[class*="avereth-party"]') || [])].map((d) => getComputedStyle(d).display !== 'none');
        const between = (() => { const d = el?.querySelectorAll('.mes_text details[class*="avereth-hud"]'); if (!d || d.length < 2) return null; const out = []; for (let n = d[0].nextSibling; n && n !== d[1]; n = n.nextSibling) out.push(n.nodeName); return out; })();
        return { text, hud, party, between };
    });
    const openPanes = () => page.evaluate((sels) => sels.filter((s) => document.querySelector(s)?.open), PANES);
    const reply = (commands, narrator, deltas = [], expected = {}) => { replies = { plan: JSON.stringify({ commands }), narrator, extract: JSON.stringify({ scene: 'here', expected, deltas, memory: null }) }; };
    // the campaign as created: run_c plays its standard turns after this mode, from where the campaign began
    const created = await page.evaluate(() => structuredClone(SillyTavern.getContext().chat));
    try {
        // ------------------------------------------------------------------ the start (K3, E4)
        const start = await look();
        notes.start = start;
        checks.freshCampaign = start.errors === 0 && start.failures === 0 && start.turn >= 1 && start.length >= 3;
        checks.startKnowsOnlyHisCity = start.known.includes('loc.alderwatch') && start.known.includes('loc.alderwatch.guild_hall') && start.known.some((id) => id.startsWith('realm.'))
            && start.known.every((id) => id === 'loc.alderwatch' || id.startsWith('loc.alderwatch.') || id.startsWith('realm.')) && start.cata === 'unknown';
        const firstWays = await ways();
        notes.firstWays = firstWays;
        checks.startWaysOnlyHisCity = firstWays.length > 0 && firstWays.every((w) => !/go:loc\.(?!alderwatch)/.test(w.key));
        // ------------------------------------------------------------------ E3: a narrated turn closes the open pane
        await openPane(page, 'quests');
        const openBefore = await openPanes();
        reply([{ seq: 1, type: 'other', what: 'look around and listen', quote: 'I look around and listen for a while.' }], 'Carts creak along the road; a carter waters his mule at the trough.');
        await send('I look around and listen for a while.');
        await idle();
        const openAfter = await openPanes();
        notes.e3 = { openBefore, openAfter };
        checks.narratedTurnClosesPane = openBefore.includes('#avereth-quests') && openAfter.length === 0;
        const firstHud = await lastAnswer();
        notes.firstHud = firstHud;
        checks.legacyHudHidden = !start.legacy && firstHud.hud.length >= 2 && firstHud.hud[0].shown === false && firstHud.hud.some((h) => /World/.test(h.summary) && h.shown)
            && firstHud.party.every((shown) => !shown);
        // ------------------------------------------------------------------ K3: a place heard of by report
        const cata = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state, p = s.places['loc.old_crown_catacombs'];
            return p ? { name: p.name, kind: p.kind, parent: p.parent } : null;
        }, base);
        notes.cata = cata;
        const ask = 'I ask the carter whether there is any work for an adventurer around here.';
        const told = "\"Old Crown Catacombs,\" the carter says. \"Beneath a ruined chapel an hour's ride west. The temple wardens pay the Guild to keep them culled.\"";
        reply([{ seq: 1, type: 'other', what: 'ask the carter about work', quote: ask }], told,
            [{ seq: 1, type: 'place.reported', place: { new: { name: cata?.name || 'Old Crown Catacombs', kind: cata?.kind || 'dungeon', parent: cata?.parent || null } }, by: null, how: 'told', where: "beneath a ruined chapel an hour's ride west of Alderwatch", false: null }]);
        await send(ask);
        await idle();
        const heard = await look();
        notes.heard = { cata: heard.cata, known: heard.known };
        checks.reportMakesItKnown = heard.cata === 'reported' && heard.errors === 0;
        const reportWays = await ways();
        notes.reportWays = reportWays;
        const cataWay = reportWays.find((w) => w.key.startsWith(`go:${CATA}:`));
        checks.reportedWayOffered = !!cataWay && /nur durch Bericht bekannt/.test(cataWay.text) && !cataWay.disabled;
        // ------------------------------------------------------------------ the Guild: registration, board, contract
        replies = { narrator: 'He walks into Alderwatch to the Guild hall. A Guild clerk sits behind the counter.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
            { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
            { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['Guild clerk behind the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }], memory: null }) };
        await openPane(page, 'travel');
        await page.locator(`[data-avereth-travel="go:${HALL}:"]`).click().catch(() => {});
        await page.waitForTimeout(150);
        await page.locator('#avereth-action-send').click().catch(() => {});
        await page.waitForTimeout(500);
        await idle();
        replies = null;
        const hall = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            return { at: s.scene.at, clerk: s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc') || null };
        }, base);
        notes.hall = hall;
        checks.atGuildHall = hall.at === HALL && !!hall.clerk;
        const register = 'Register me, please; here are the 2 silver.';
        reply([{ seq: 1, type: 'guild.register', quote: 'Register me' }, { seq: 2, type: 'pay', to: hall.clerk, amount_cp: 20, for: 'the fee', quote: 'here are the 2 silver', money: { quote: '2 silver', currency_quote: null }, recipient_quote: null }],
            'The clerk writes him into the ledger and hands him a Guild plate.');
        await send(register);
        await idle();
        replies = { plan: JSON.stringify({ commands: [{ seq: 1, type: 'board.read', rank: null, quote: 'I read the board.' }] }), board: BOARD, narrator: 'He reads the notices pinned to the board.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await send('I read the board.');
        await idle();
        replies = null;
        const listed = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            const q = Object.values(s.quests).find((x) => x.dungeon === 'loc.old_crown_catacombs' || /Catacombs/.test(x.title));
            return { member: s.guild?.membership?.rank || null, quest: q?.id || null, title: q?.title || null, status: q?.status || null };
        }, base);
        notes.listed = listed;
        checks.registeredAndBoardRead = listed.member === 'Novice' && !!listed.quest && listed.status === 'listed';
        if (listed.quest) {
            const take = `I take the contract "${listed.title}".`;
            reply([{ seq: 1, type: 'quest.accept', quest: listed.quest, quote: take }], 'The clerk logs the contract and hands him the slip.');
            await send(take);
            await idle();
        }
        // ------------------------------------------------------------------ K1.1: a mixed party
        const meet = 'I nod to the two adventurers by the counter.';
        const fee = 'I will fight with you for ten copper.';
        reply([{ seq: 1, type: 'other', what: 'greet', quote: meet }],
            `A scarred sellsword named Hild leans on the counter. Beside her a lean hunter named Brann shoulders his bow. Brann says, "${fee}"`,
            [{ seq: 1, type: 'person.new', ref: 'p.hild', name: 'Hild', role: 'sellsword', desc: ['scarred sellsword'], armed: 'short sword', present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
                { seq: 2, type: 'person.new', ref: 'p.brann', name: 'Brann', role: 'hunter', desc: ['lean hunter with a bow'], armed: 'hunting bow', present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
                { seq: 3, type: 'party', act: 'offer', who: 'p.brann', object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: listed.quest, combat: true, share: null, amount: 10, money: 'ten copper', quote: fee }]);
        await send(meet);
        await idle();
        const met = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
            const id = (name) => Object.values(s.entities).find((e) => e.name === name && s.scene.present.includes(e.id))?.id || null;
            const brann = id('Brann');
            return { hild: id('Hild'), brann, offer: Object.values(s.party?.agreements || {}).find((a) => a.who === brann && a.phase === 'open')?.id || null, quest: Object.values(s.quests).find((q) => q.status === 'active')?.id || null };
        }, base);
        notes.met = met;
        checks.contractActive = !!met.quest && met.quest === listed.quest;
        checks.travellersMet = !!met.hild && !!met.brann;
        checks.feeOffered = !!met.offer;
        if (met.offer) {
            const yes = 'Yes, Brann, I accept: ten copper.';
            reply([{ seq: 1, type: 'party', act: 'accept', who: met.brann, agreement: met.offer, quote: yes }], 'Brann nods and falls in beside him.');
            await send(yes);
            await idle();
        }
        if (met.hild) {
            replies = { party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'accept' }); } };
            await page.fill('#send_textarea', '#party');
            await page.click('#send_but');
            await page.waitForSelector('#avereth-party-panel[open]', { timeout: 10000 }).catch(() => {});
            const box = page.locator(`#avereth-party-panel input[value="${met.hild}"]`);
            if (await box.count()) await box.check();
            await page.locator('#avereth-party-panel [data-party-action="invite"]').first().click().catch(() => {});
            await idle();
            replies = null;
            await closePane(page, 'party').catch(() => {});
        }
        const party = await look();
        notes.party = { members: party.members, agreements: party.agreements };
        checks.mixedParty = party.members[met.hild] === 'follow' && party.members[met.brann] === 'follow'
            && party.agreements.some((a) => a.who === met.brann && a.phase === 'accepted' && a.cp === 10) && !party.agreements.some((a) => a.who === met.hild && a.cp > 0);
        // ------------------------------------------------------------------ K1.4: the trip to the Dungeon with both
        replies = { narrator: 'The three of them walk west and reach the ruined chapel by noon.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: CATA, with: null, forced_by: null }], memory: null }) };
        await openPane(page, 'travel');
        const cataKey = await page.evaluate((cata) => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].map((b) => b.dataset.averethTravel).find((k) => k.startsWith(`go:${cata}:`) && !k.endsWith(':enter')) || null, CATA);
        notes.cataKey = cataKey;
        await page.locator(`[data-avereth-travel="${cataKey}"]`).click().catch(() => {});
        await page.waitForTimeout(150);
        await page.locator('#avereth-action-send').click().catch(() => {});
        await page.waitForTimeout(500);
        await idle();
        replies = null;
        const gate = await look();
        const gateAnswer = await lastAnswer();
        notes.gate = { at: gate.at, present: gate.present, members: gate.members, card: gateAnswer.text.split('\n').filter((l) => /Status:|His party|ENTRY/.test(l)) };
        checks.tripWithParty = gate.at === CATA && gate.present.includes(met.hild) && gate.present.includes(met.brann) && gate.errors === 0;
        checks.gateCardCountsParty = /Status: \w+ · Inside: \d+\/\d+ · His party: 3 \(Alaric \+ 2\)/.test(gateAnswer.text);
        const full = /Status: FULL/.test(gateAnswer.text);
        notes.gateFull = full;
        const gateWays = await ways();
        const enterWay = gateWays.find((w) => w.key === `go:${CATA}:enter`);
        notes.enterWay = enterWay || null;
        // the card and the way agree: open, "Eintreten" can be chosen; full, it is offered but closed
        checks.enterMatchesCard = !!enterWay && (full ? !!enterWay.disabled : !enterWay.disabled);
        if (enterWay && !enterWay.disabled) {
            const first = await page.evaluate(async (base) => {
                const { foldChat } = await import(base + 'src/host.js'), { firstSection } = await import(base + 'src/v4/movement.js');
                return firstSection(foldChat(SillyTavern.getContext().chat).state, 'loc.old_crown_catacombs');
            }, base);
            notes.firstSection = first;
            replies = { narrator: 'They go down the chapel stair into the first gallery.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: first, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: first, with: null, forced_by: null }], memory: null }) };
            await openPane(page, 'travel');
            await page.locator(`[data-avereth-travel="go:${CATA}:enter"]`).click().catch(() => {});
            await page.waitForTimeout(150);
            await page.locator('#avereth-action-send').click().catch(() => {});
            await page.waitForTimeout(500);
            await idle();
            replies = null;
            const inside = await look();
            notes.inside = { at: inside.at, present: inside.present };
            checks.enteredWithParty = inside.at === first && inside.present.includes(met.hild) && inside.present.includes(met.brann) && inside.errors === 0;
        }
        const played = await look();
        notes.played = played;
        checks.playedConsistent = played.errors === 0 && played.failures === 0 && played.verify === true && played.cards > 0;
        // ------------------------------------------------------------------ saved, reloaded, continued
        await getDriver().reload();
        setDriver();
        await idle();
        const reloaded = await look();
        notes.reloaded = reloaded;
        checks.reloadSameState = same(played, reloaded) && reloaded.errors === 0 && reloaded.verify === true;
        checks.reloadSameStatus = reloaded.status === played.status && reloaded.cards > 0;
        reply([{ seq: 1, type: 'other', what: 'listen in the gallery', quote: 'I stop and listen in the dark gallery.' }], 'Water drips somewhere ahead. Hild raises her sword; Brann nocks an arrow.');
        await send('I stop and listen in the dark gallery.');
        await idle();
        const cont = await look();
        notes.cont = cont;
        checks.continuedAfterReload = cont.length === reloaded.length + 2 && cont.events > reloaded.events && cont.errors === 0 && cont.verify === true
            && cont.members[met.hild] === 'follow' && cont.members[met.brann] === 'follow';
        // ------------------------------------------------------------------ a revision: a new version of the answer and back
        const n = calls.length;
        replies = { narrator: 'Somewhere ahead, bones scrape on stone.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await page.locator('#chat .last_mes .swipe_right').click();
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
        await idle();
        replies = null;
        const swiped = await look();
        notes.swiped = { ...swiped, calls: calls.length - n };
        checks.swipeNewVersion = swiped.last.swipe === 1 && swiped.last.swipes === 2 && swiped.errors === 0 && swiped.verify === true && calls.length > n;
        await page.locator('#chat .last_mes .swipe_left').click();
        await page.waitForTimeout(600);
        await idle();
        const back = await look();
        notes.back = back;
        checks.swipeBackSameState = back.last.swipe === 0 && same(cont, back) && back.errors === 0 && back.verify === true;
        await getDriver().reload();
        setDriver();
        await idle();
        const again = await look();
        notes.again = again;
        checks.revisionSavedAndReloaded = same(back, again) && again.last.swipe === 0 && again.last.swipes === 2 && again.errors === 0 && again.verify === true;
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'campaign277_notes.json'), JSON.stringify(notes, null, 2));
        await page.evaluate(async (chat) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat); await c.saveChat(); await c.reloadCurrentChat(); }, created).catch(() => {});
        setDriver();
        await idle().catch(() => {});
    }
    return checks;
}
