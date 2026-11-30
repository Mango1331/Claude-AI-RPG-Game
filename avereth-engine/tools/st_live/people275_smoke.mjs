// E10 (M5, build .275, UI masterplan §6.9, F9): the people of the scene as cards in the real SillyTavern host, on an
// archived game state (tests/ui/fixtures/scenarios.json.gz, the Alderwatch market with Ossen following and a merchant).
// Checked: the cards show the scene's labels and the agreement with Ossen, opening and reading make no event and no
// call; "Ansprechen…" puts his own words with the one person named into the input; "Handel" opens the trade pane with
// that person; "Geben…" opens the inventory with that person as the recipient; "Angreifen…" only marks the target under
// "Kampf beginnen" (no attack, no event, no call); "Einladen" is the party's request (one party_decision call, no
// planner); screenshots.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { openPane } from './hub_helpers.mjs';

let replies = null;
export const peopleResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

export async function peopleSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const checks = {}, shots = [];
    async function seed(chat) {
        await page.evaluate(async () => {
            const host = await import('/script.js');
            for (let quiet = 0, i = 0; quiet < 6 && i < 400; i++) { await new Promise((r) => setTimeout(r, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; }
        });
        await idle();
        await page.evaluate(async (chat) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat.map((m) => ({ ...m, name: m.is_user ? c.name1 : c.name2 })));
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, chat);
        onReload(); await idle();
    }
    const snap = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), s = foldChat(c.chat).state;
        return { length: c.chat.length, events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0), members: Object.fromEntries(Object.entries(s.party?.members || {}).map(([k, m]) => [k, m.mode])), encounter: !!s.encounter };
    }, base);
    const quiet = async (label, work) => {
        const before = await snap(), n = calls.length;
        await work();
        const after = await snap();
        checks[label] = calls.length === n && before.events === after.events && before.length === after.length;
    };
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(150);
        const file = path.join(out, `people275_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    const MERCHANT = 'npc.npcstallholder', OSSEN = 'npc.ossen';
    try {
        await page.setViewportSize({ width: 1180, height: 900 });
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 25)));
        await quiet('presentOpenNoCall', async () => { await openPane(page, 'present'); await page.waitForTimeout(120); });
        const cards = await page.evaluate(() => [...document.querySelectorAll('#avereth-present .av-cards-people .av-card')].map((c) => c.innerText));
        checks.cardsShown = cards.some((t) => /Ossen/.test(t) && /split the catacombs job/.test(t)) && cards.some((t) => /Merchant/.test(t));
        await shot('present');
        await shot('present', 760);
        await page.setViewportSize({ width: 1180, height: 900 });
        // "Ansprechen…": his own words with the one person named, nothing sent
        await quiet('talkNoCall', async () => {
            await page.locator(`[data-av-talk="${MERCHANT}"]`).click();
            checks.talkDraft = (await page.inputValue('#send_textarea')) === `I speak to Merchant. (Target: Merchant, ${MERCHANT}.)`;
            await page.fill('#send_textarea', '');
        });
        // "Handel": the trade pane with this person
        await openPane(page, 'present');
        await quiet('tradeJumpNoCall', async () => {
            await page.locator(`[data-av-trade-with="${MERCHANT}"]`).click();
            await page.waitForTimeout(250);
            checks.tradeWithPerson = await page.evaluate((id) => document.querySelector('#avereth-trade')?.open && document.querySelector('#avereth-trade select[aria-label="Gegenpartei"]')?.value === id, MERCHANT);
        });
        // "Geben…": the inventory with this person as the recipient
        await openPane(page, 'present');
        await quiet('giveJumpNoCall', async () => {
            await page.locator(`[data-av-give-to="${OSSEN}"]`).click();
            await page.waitForTimeout(150);
            const item = await page.evaluate(() => document.querySelector('[data-av-give]')?.dataset.avGive || null);
            // review of .275: a control that is not drawn fails its own check instead of removing the checks behind it
            checks.giveItemFound = !!item;
            checks.giveNote = /Geben an Ossen/.test(await page.locator('#avereth-inventory').innerText());
            if (item) {
                await page.locator(`[data-av-give="${item}"]`).click();
                checks.giveRecipientChosen = (await page.locator(`[data-av-give-select="${item}"]`).inputValue()) === OSSEN;
                await page.locator('[data-av-cancel]').first().click();
            }
        });
        // "Angreifen…": only the marked target under "Kampf beginnen"
        await openPane(page, 'present');
        const attackable = await page.evaluate(() => document.querySelector('[data-av-attack]')?.dataset.avAttack || null);
        if (attackable) await quiet('attackMarksOnly', async () => {
            await page.locator(`[data-av-attack="${attackable}"]`).click();
            await page.waitForTimeout(150);
            checks.attackTargetMarked = await page.evaluate((id) => !!document.querySelector('.avereth-combat-start')?.open && document.querySelector(`[data-avereth-aim="${id}"]`)?.getAttribute('aria-pressed') === 'true', attackable);
            checks.attackNoFight = !(await snap()).encounter;
            await shot('attack_marked');
        });
        checks.attackOffered = !!attackable;
        // "Einladen": the party's request; the person decides (here: no)
        await openPane(page, 'present');
        const invitee = await page.evaluate(() => document.querySelector('[data-av-invite]')?.dataset.avInvite || null);
        checks.inviteOffered = !!invitee && invitee !== OSSEN;
        if (invitee) {
            replies = { party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'decline' }); } };
            const n = calls.length;
            await page.locator(`[data-av-invite="${invitee}"]`).click();
            await idle();
            replies = null;
            const after = await snap();
            checks.inviteIsRequest = calls.slice(n).filter((c) => c.purpose === 'party_decision').length === 1 && calls.slice(n).filter((c) => c.purpose === 'plan').length === 0 && after.members[invitee] !== 'follow';
        }
        // review of .275: a skill already chosen follows the mark of a person card (its draft kept attacking the old
        // target); the goblin scouts of s01_stadt at 19
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 19)));
        const chipText = () => page.evaluate(() => document.querySelector('#avereth-action-chip [role="status"]')?.textContent || '');
        const [A, B] = await page.evaluate(() => [...document.querySelectorAll('[data-avereth-aim]')].map((b) => b.dataset.averethAim));
        checks.twoTargets = !!(A && B);
        if (A && B) await quiet('attackFollowsQuiet', async () => {
            const name = (id) => page.evaluate((id) => (document.querySelector(`[data-avereth-aim="${id}"]`)?.textContent || '').split(' · ')[0], id);
            const [nameA, nameB] = [await name(A), await name(B)];
            await page.locator('[data-avereth-action="skill:mage.basic_attack"]').click();
            await page.locator(`[data-avereth-aim="${A}"]`).click();
            const chipA = await chipText();
            await openPane(page, 'present');
            await page.locator(`[data-av-attack="${B}"]`).click();
            await page.waitForTimeout(150);
            const chipB = await chipText();
            checks.attackMarkFollowsDraft = !!nameA && !!nameB && chipA.includes(nameA) && chipB.includes(nameB) && !chipB.includes(nameA);
            await page.locator('#avereth-action-clear').click();
        });
        // review of .275: an open hint of "Kampf beginnen" ("Aktionsziel wählen.") stops a hub system action before
        // anything is written into the input (the command stayed there, refused)
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 25)));
        await page.evaluate(() => { const d = document.querySelector('.avereth-combat-start'); if (d) d.open = true; });
        await quiet('hintSystemQuiet', async () => {
            await page.locator('[data-avereth-action="skill:mage.basic_attack"]').click();
            await page.waitForTimeout(150);
            const hinted = /Aktionsziel wählen/.test(await chipText());
            await openPane(page, 'inventory');
            await page.locator('[data-av-use-now="obj.t23.trail_ration"]').click();
            await page.waitForTimeout(400);
            const status = await page.evaluate(() => document.querySelector('#avereth-action-status')?.textContent || '');
            checks.hintStopsSystemAction = hinted && (await page.inputValue('#send_textarea')) === '' && /Aktionsziel wählen/.test(status);
            // second review of .275: the rest is held back with the same reason (it wrote "#rest" and left it, refused)
            await openPane(page, 'rest');
            const rest = await page.evaluate(() => ({ disabled: document.querySelector('#avereth-rest button')?.disabled === true, reason: document.querySelector('#avereth-rest-reason')?.textContent || '' }));
            checks.restHeldByHint = rest.disabled && /Aktionsziel wählen/.test(rest.reason);
            await page.fill('#send_textarea', '');
            await page.locator('#avereth-action-clear').click().catch(() => {});
        });
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'people275_smoke.json'), JSON.stringify({ checks, shots }, null, 1));
    }
    return checks;
}
