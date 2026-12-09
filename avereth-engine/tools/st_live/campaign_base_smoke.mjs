// Repository-Konsolidierung 02.12.2026: the BASE of the standing mock campaign campaign_current
// (tools/st_live/campaign_current_smoke.mjs). Until .282 this file was campaign279_smoke.mjs, the run of .279 that
// .281 and .282 extended by hooks; it is no ISOLATED mode of its own any more. Later builds add short hooks to
// campaign_current_smoke.mjs (ext: board, afterContract, inFight, afterRevision, opening), never a new campaign file.
// The description of the run below is the original one of .279.
// .279: a new mock campaign on this build (SillyTavern 1.19.1, isolated sandbox, mock provider), played as a player plays
// one, through the .279 corrections and the .278 base (B1, C-0) in their natural order:
//  - K1: at the Guild he gives his name himself ("I'm Alaric"): the clerk learns it from him (told:pc); a sellsword who
//    only stands by learns nothing;
//  - K2: the sellsword offers sixty-forty: no agreement, a share the engine cannot book, told as such, the talk open;
//    his own "split fifty-fifty and we team up" is the ordinary invitation, decided by her own answer;
//  - GPT-278-02 with B1 1A: a new clerk asks him something at the hall before he sets out (stays at the hall), a passing
//    event on the way, the arrival in the same reply;
//  - into the Catacombs with her; a fight: the combat line in the panel (K4.1), "Taktik an Hild …" in the draft
//    (K4.2), the fight played to its end through the panel;
//  - the model calls of each narrated turn (plan, narrator, extract; none for a HUD action's plan);
//  - saved, reloaded, continued, one revision (swipe and back), saved and reloaded again (R-01).
// Mock answers only; no provider. Writes campaign279_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { openPane, closePane } from './hub_helpers.mjs';
import { toJsonLines } from '../extract_adapter.mjs';

const BOARD = fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8');
const HALL = 'loc.alderwatch.guild_hall', CATA = 'loc.old_crown_catacombs';
const REGISTER = "I'm Alaric. Register me, please; here are the 20 gold.";
const ASK_HILD = 'I ask Hild whether she would walk the Catacombs with me.';
const FIFTY = 'Split fifty-fifty and we team up.';
const TO_CATA = 'Hild and I set off west for the Old Crown Catacombs.';
// rules.pulse.force entries of the installed copy (run_c.mjs): exactly these messages get the window named here
export const CAMPAIGN_BASE_FORCE = [
    { open: true, kind: 'trace', when: TO_CATA },
    { open: false, when: REGISTER },
    { open: false, when: ASK_HILD },
    { open: false, when: FIFTY },
];

let replies = null;
export const campaignBaseResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

// .281 (Etappe 14, 4b): `ext` lets a later campaign (tools/st_live/campaign281_smoke.mjs) play this very run on its build
// with its own board answer (board), its own steps after the contract is taken (afterContract) and after the last
// reload (afterRevision), and its own notes file (name); without it the run is the one of .279.
// .282: and its own steps in the fight once it is opened through the panel (inFight), the skill of the opening attack
// (opening, default Flame Lance); the hooks name the number of model calls before the run (startCalls).
export async function campaignBaseSmoke({ page, idle, calls, send, getDriver, setDriver, out }, ext = {}) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const checks = {}, notes = {};
    const look = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js');
        const f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const events = c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0);
        const members = Object.fromEntries(Object.entries(s.party?.members || {}).map(([id, m]) => [id, m.mode]));
        return { length: c.chat.length, events, errors: (f.errors || []).length, failures: (f.failures || []).length, turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.gold,
            members, present: s.scene.present.slice(), memories: (s.memories || []).length, encounter: !!s.encounter, pcStatus: s.entities.pc.status,
            verify: globalThis.averethProjection?.verify?.() ?? null,
            status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ').trim() || '', cards: document.querySelectorAll('#chat .av-turncard').length,
            last: { swipe: c.chat.at(-1)?.swipe_id ?? 0, swipes: c.chat.at(-1)?.swipes?.length ?? 0 } };
    }, base);
    const same = (a, b) => ['length', 'events', 'turn', 'minute', 'at', 'hp', 'mp', 'coin', 'memories'].every((k) => a[k] === b[k]) && JSON.stringify(a.members) === JSON.stringify(b.members);
    const state = (fn, arg = null) => page.evaluate(async ({ base, src, arg }) => {
        const { foldChat } = await import(base + 'src/host.js'), s = foldChat(SillyTavern.getContext().chat).state;
        return new Function('s', 'arg', src)(s, arg);
    }, { base, src: fn, arg });
    const lastRecord = () => page.evaluate(() => { const c = SillyTavern.getContext(); const m = c.chat.findLast((x) => !x.is_user && x.extra?.avereth?.events); return { events: (m?.extra?.avereth?.events || []).map((e) => ({ t: e.t, d: e.d })), corrections: m?.extra?.avereth?.corrections || [] }; });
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
    const startCalls = calls.length;
    const hooks = (more) => ({ page, base, calls, send, idle, getDriver, setDriver, look, state, same, reply, purposesSince, lastRecord, checks, notes, startCalls, setReplies: (r) => { replies = r; }, ...more });
    try {
        const start = await look();
        checks.freshCampaign = start.errors === 0 && start.failures === 0;
        // ------------------------------------------------------------------ the Guild; his name from himself (K1)
        // .287 (QUEST-06, ENT-406): his way to the hall posts the board of the day before the story (runtime.js arrivalBoard):
        // the board's answer belongs to this turn now; the reading below shows it without a call
        const arriving = calls.length;
        replies = { board: ext.board ?? BOARD, narrator: 'He walks into Alderwatch to the Guild hall. A Guild clerk sits behind the counter.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
            { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
            { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['Guild clerk behind the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
            { seq: 3, type: 'person.new', ref: 'p.hild', name: 'Hild', role: 'sellsword', desc: ['scarred sellsword leaning on the counter'], armed: 'short sword', present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }], memory: null }) };
        await travelClick(`go:${HALL}:`);
        replies = null;
        notes.arrivalCalls = purposesSince(arriving);
        checks.arrivalPostsBoardOnce = notes.arrivalCalls.filter((p) => p === 'board').length === 1;
        const hall = await state("const hild = Object.values(s.entities).find((e) => e.name === 'Hild')?.id || null; return { at: s.scene.at, clerk: s.scene.present.find((id) => id !== 'pc' && id !== hild && s.entities[id]?.kind === 'npc') || null, hild };");
        notes.hall = hall;
        checks.atGuildHall = hall.at === HALL && !!hall.clerk && !!hall.hild;
        let n = calls.length;
        reply([{ seq: 1, type: 'guild.register', quote: 'Register me' }, { seq: 2, type: 'pay', to: hall.clerk, amount_gold: 20, for: 'the fee', quote: 'here are the 20 gold', money: { quote: '20 gold' }, recipient_quote: null }],
            'The clerk dips his pen. "Alaric, then," he says, writes him into the ledger and slides a Guild plate across the counter.',
            [{ seq: 1, type: 'learn', who: hall.clerk, s: 'Alaric', p: 'name', o: 'Alaric', how: 'told', from: 'pc' }, { seq: 2, type: 'learn', who: hall.hild, s: 'Alaric', p: 'name', o: 'Alaric', how: 'witnessed', from: null }]);
        await send(REGISTER);
        await idle();
        const named = await state("const k = (id) => s.knowledge?.[id]?.['f.pc.name'] || null; return { clerk: k(arg.clerk), hild: k(arg.hild), member: s.guild?.membership?.rank || null };", hall);
        notes.named = { ...named, calls: purposesSince(n) };
        checks.k1NameFromHimself = named.clerk?.source === 'told:pc' && named.member === 'Novice';
        checks.k1NoProxy = !named.hild || named.hild.source !== 'witnessed';
        checks.narratedTurnThreeCalls = JSON.stringify(notes.named.calls) === JSON.stringify(['plan', 'narrator', 'extract']);
        const reading = calls.length;
        replies = { plan: JSON.stringify({ commands: [{ seq: 1, type: 'board.read', rank: null, quote: 'I read the board.' }] }), narrator: 'He reads the notices pinned to the board.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await send('I read the board.');
        await idle();
        replies = null;
        notes.readingCalls = purposesSince(reading);
        checks.readingWithoutBoardCall = JSON.stringify(notes.readingCalls) === JSON.stringify(['plan', 'narrator', 'extract']);
        const listed = await state("const q = Object.values(s.quests).find((x) => x.dungeon === 'loc.old_crown_catacombs' || /Catacombs/.test(x.title)); return { quest: q?.id || null, title: q?.title || null };");
        if (listed.quest) {
            const take = `I take the contract "${listed.title}".`;
            reply([{ seq: 1, type: 'quest.accept', quest: listed.quest, quote: take }], 'The clerk logs the contract and hands him the slip.');
            await send(take);
            await idle();
        }
        notes.listed = listed;
        checks.contractTaken = !!listed.quest;
        if (ext.afterContract) await ext.afterContract(hooks({ hall, listed }));
        // ------------------------------------------------------------------ sixty-forty is talk; fifty-fifty is his invitation (K2)
        const PARTY = { object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: listed.quest, combat: true, share: null, amount: null, money: null };
        reply([{ seq: 1, type: 'other', what: 'ask Hild to come along', quote: ASK_HILD.replace(/\.$/, '') }],
            'Hild weighs him up. "Sixty-forty, my share the sixty, and I walk the Catacombs with you," Hild says.',
            [{ seq: 1, type: 'party', act: 'offer', who: hall.hild, ...PARTY, quote: 'Sixty-forty, my share the sixty, and I walk the Catacombs with you,' }]);
        await send(ASK_HILD);
        await idle();
        const talk = await lastRecord();
        const open = await state("return Object.values(s.party?.agreements || {}).filter((a) => a.who === arg && a.phase === 'open').length;", hall.hild);
        const card = await page.evaluate(() => [...document.querySelectorAll('#chat .av-turncard')].at(-1)?.textContent || '');
        notes.sixty = { rejected: talk.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule), corrections: talk.corrections, open, card };
        checks.k2SixtyIsTalk = notes.sixty.rejected.includes('party_share') && open === 0 && talk.corrections.some((c) => /PARTY DISCUSSION — "Sixty-forty" is a share the engine cannot book/.test(c));
        checks.k2TurnNote = /Anteil wie 60:40 ist nicht buchbar/.test(card);
        n = calls.length;
        replies = { plan: JSON.stringify({ commands: [{ seq: 1, type: 'party', act: 'invite', who: hall.hild, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null, quote: FIFTY.replace(/\.$/, '') }] }),
            party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'accept' }); },
            narrator: 'Hild grins and offers her hand. "Fifty-fifty it is."', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await send(FIFTY);
        await idle();
        const joined = await state("const m = s.party?.members?.[arg]; const a = m && s.party.agreements[m.agreement]; return { mode: m?.mode || null, half: !!a?.terms?.half, cp: a?.terms?.cp ?? null };", hall.hild);
        notes.fifty = { ...joined, calls: purposesSince(n) };
        checks.k2FiftyIsInvitation = joined.mode === 'follow' && !joined.half && joined.gold == null && notes.fifty.calls[0] === 'plan' && notes.fifty.calls.includes('party_decision');
        // ------------------------------------------------------------------ a new clerk before he sets out; a passing event (GPT-278-02, B1 1A)
        n = calls.length;
        // .281 (Etappe 14): since .280 (Fable F5, extractor rule in content/deltas.json: "On a reply with a GO, give each person
        // newly met its place ... the place he set out from when met there before he left") the extractor reports the
        // apprentice met at the door with at: the hall; a newcomer without a place is the PULSE window's, met on the way
        // (the same at 502b4c76 and .281). The mock answered at: null as before .280; the check below is unchanged.
        reply([{ seq: 1, type: 'go', to: CATA, quote: TO_CATA.replace(/\.$/, '') }],
            'At the door a young apprentice with ink-stained fingers catches his sleeve and asks him to bring back a rubbing of the chapel stones. Then they set off west. On the road fresh cart tracks turn off into the heather; by noon they reach the ruined chapel above the catacombs.',
            [{ seq: 1, type: 'person.new', ref: 'p.apprentice', name: null, role: 'apprentice', desc: ['young apprentice with ink-stained fingers'], armed: null, present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null },
                { seq: 2, type: 'arrive', at: CATA, with: null, forced_by: null }], { 1: { arrived: true, at: CATA, with: null } });
        // ADAPTED MOCK (Arch-P4, Fachplan §13.7.1): the old answer above gives the apprentice met at the door before he set out
        // his place with at: the hall (present: true, the .280 rule for a reply with a GO). The line contract says this with
        // here: false and away {where} (content/deltas.json person; world.js books such a newcomer at that place).
        // tools/extract_adapter.mjs does not carry `at` of a present person, so the answer served is the converted one with
        // that person line (and without its band, which is only for someone in the scene) written as the current contract
        // has it. The old answer stays unchanged; the check below is unchanged.
        replies.extract = toJsonLines(replies.extract).split('\n').map((l) => JSON.parse(l))
            .filter((o) => !(o.type === 'position' && o.who === 'p.apprentice'))
            .map((o) => JSON.stringify(o.type === 'person' && o.ref === 'p.apprentice' ? { ...o, here: false, away: { where: HALL } } : o)).join('\n');
        await send(TO_CATA);
        await idle();
        const there = await look();
        const apprentice = await state("const id = Object.keys(s.entities).find((k) => s.entities[k].kind === 'npc' && /apprentice/i.test(k + ' ' + JSON.stringify(s.entities[k].descriptors || s.entities[k].desc || ''))); return id ? { id, at: s.entities[id].at ?? (s.scene.present.includes(id) ? s.scene.at : null) } : null;");
        notes.passing = { at: there.at, apprentice, calls: purposesSince(n) };
        checks.gpt02ApprenticeStaysAtHall = apprentice?.at === HALL;
        checks.arrivedPastThePassingEvent = there.at === CATA && there.present.includes(hall.hild) && there.errors === 0;
        checks.travelTurnThreeCalls = JSON.stringify(notes.passing.calls) === JSON.stringify(['plan', 'narrator', 'extract']);
        // ------------------------------------------------------------------ into the Catacombs with her; a fight (K3, K4)
        const first = await page.evaluate(async (base) => {
            const { foldChat } = await import(base + 'src/host.js'), { firstSection } = await import(base + 'src/v4/movement.js');
            return firstSection(foldChat(SillyTavern.getContext().chat).state, 'loc.old_crown_catacombs');
        }, base);
        replies = { narrator: 'They go down the chapel stair into the first gallery; bones stir in the niches.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: first, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: first, with: null, forced_by: null }], memory: null }) };
        await travelClick(`go:${CATA}:enter`);
        replies = null;
        const foes = await state("return s.scene.present.filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead');");
        notes.inside = { first, foes };
        checks.enteredWithHer = (await look()).present.includes(hall.hild) && foes.length > 0;
        // the opening attack through the action draft ("Kampf beginnen": skill, target, send)
        replies = { narrator: 'Fire leaps from his staff into the first of the risen bones; Hild steps up beside the niches.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        n = calls.length;
        await page.evaluate(() => document.querySelector('.avereth-combat-start')?.setAttribute('open', ''));
        await page.locator(`[data-avereth-action="skill:${ext.opening || 'mage.flame_lance'}"]`).first().click();
        await page.locator(`[data-avereth-aim="${foes[0]}"]`).first().click();
        await page.waitForTimeout(200);
        await page.locator('#avereth-action-send').click();
        await page.waitForTimeout(500);
        await idle();
        const opened = await look();
        const line = await page.evaluate(() => {
            const p = [...document.querySelectorAll('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)')].at(-1);
            const l = p?.querySelector('[data-line-bands]');
            const ask = document.querySelector('#avereth-tactic-ask');
            return { cells: p?.querySelectorAll('[data-line-reach]').length || 0, figures: [...(p?.querySelectorAll(':is(.avereth-line-name,.custom-avereth-line-name)') || [])].map((b) => b.textContent.trim()).filter((t) => t !== 'Alaric'),
                bands: l ? JSON.parse(l.dataset.lineBands) : null, ask: ask && !ask.hidden ? ask.querySelector('summary')?.textContent : null };
        });
        // the opening turn as booked (a diagnosis when the fight ends within it)
        const log = await page.evaluate(() => { const u = SillyTavern.getContext().chat.findLast((m) => m.is_user); const e = (u?.extra?.avereth?.events || []).filter((x) => /^encounter\.(started|updated|ended)$/.test(x.t)).map((x) => x.d.encounter || x.d).filter((x) => x.log).at(-1);
            return (e?.log || []).map((r) => [r.round, r.actor, r.kind, r.change || r.dir || null, (r.strikes || []).map((k) => `${k.target}:${k.hp_before}->${k.hp_after}`).join(' ')]); });
        notes.fight = { opened: opened.encounter, line, calls: purposesSince(n), log };
        checks.fightOpened = opened.encounter && opened.errors === 0;
        checks.k4LineInPanel = line.cells === 7 && line.figures.some((t) => /Hild/.test(t)) && line.figures.length >= 2 && !!line.bands?.pc;
        checks.k4TacticInDraft = line.ask === 'Taktik an Hild …';
        checks.hudTurnNoPlan = !notes.fight.calls.includes('plan') && notes.fight.calls.includes('narrator');
        if (ext.inFight && opened.encounter) await ext.inFight(hooks({ hall, listed, foes }));
        // the fight to its end through the panel (a target and an attack he can pay for, sent)
        for (let i = 0; i < 14; i++) {
            const now = await look();
            if (!now.encounter || now.pcStatus === 'dead') break;
            const pick = await page.evaluate(() => {
                const p = [...document.querySelectorAll('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)')].at(-1);
                const t = [...(p?.querySelectorAll('[class*="avereth-combat-row"]:not([class*="other-row"]):not([class*="visible-row"]) [data-avereth-select-target]') || [])][0]?.dataset.averethSelectTarget;
                const lance = p?.querySelector('[data-avereth-select-skill="mage.flame_lance"]');
                const usable = lance && !lance.closest('[class*="avereth-skill-unusable"]');
                return { target: t || null, skill: usable ? 'mage.flame_lance' : 'mage.basic_attack' };
            });
            if (!pick.target) break;
            replies = { narrator: 'The fight goes on in the gallery.', extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
            const panel = page.locator('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)').last();
            await panel.locator(`[class*="avereth-combat-table"] [data-avereth-select-target="${pick.target}"]`).click();
            await panel.locator(`[data-avereth-select-skill="${pick.skill}"]`).click();
            await page.waitForTimeout(150);
            await page.locator('#avereth-action-send').click();
            await page.waitForTimeout(400);
            await idle();
        }
        replies = null;
        const after = await look();
        const record = await state("const m = (s.memories || []).findLast((x) => x.kind === 'combat'); return m ? { fates: m.fight?.fates || null, allies: m.fight?.allies || null, hasSpans: 'fate_at' in (m.fight || {}) || 'when' in (m.fight || {}) } : null;");
        notes.afterFight = { encounter: after.encounter, pc: after.pcStatus, record };
        checks.fightEnded = !after.encounter && after.pcStatus !== 'dead' && after.errors === 0 && after.failures === 0;
        checks.fightRecorded = !!record?.allies?.includes(hall.hild);
        // ------------------------------------------------------------------ saved, reloaded, continued, revised (R-01)
        const played = await look();
        notes.played = played;
        checks.playedConsistent = played.errors === 0 && played.failures === 0 && played.verify === true && played.cards > 0;
        await getDriver().reload();
        setDriver();
        await idle();
        const reloaded = await look();
        checks.reloadSameState = same(played, reloaded) && reloaded.errors === 0 && reloaded.verify === true;
        reply([{ seq: 1, type: 'other', what: 'talk with Hild', quote: 'I thank Hild for holding the niches.' }], 'Hild wipes her blade. "Bones are slow. Mostly."');
        await send('I thank Hild for holding the niches.');
        await idle();
        const cont = await look();
        notes.cont = cont;
        checks.continuedAfterReload = cont.length === reloaded.length + 2 && cont.events > reloaded.events && cont.errors === 0 && cont.verify === true && cont.members[hall.hild] === 'follow';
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
        checks.swipeBackSameState = backAgain.last.swipe === 0 && same(cont, backAgain) && backAgain.errors === 0 && backAgain.verify === true;
        await getDriver().reload();
        setDriver();
        await idle();
        const again = await look();
        checks.revisionSavedAndReloaded = same(backAgain, again) && again.last.swipe === 0 && again.last.swipes === 2 && again.errors === 0 && again.verify === true;
        if (ext.afterRevision) await ext.afterRevision(hooks({ hall, listed, reloaded, cont, again }));
        notes.purposes = [...new Set(calls.map((c) => c.purpose))];
    } catch (error) {
        checks.error = String(error?.stack || error).slice(0, 600);
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, `${ext.name || 'campaign_base'}_notes.json`), JSON.stringify({ checks, notes }, null, 2));
        await page.evaluate(async (chat) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat); await c.saveChat(); await c.reloadCurrentChat(); }, created).catch(() => {});
        setDriver();
        await idle().catch(() => {});
    }
    return checks;
}
