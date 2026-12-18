// N2 (Naturtest .307k): browser check of the victory plate over the combat board on build .311. Marked sandbox only:
// AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern node stage_n2_victory.mjs
// Seed: the original chat of A3-magier-r3 up to Bell Vale, three river slimes present (messages 0-18). Played with clicks:
// Kampf -> Flame Lance -> River Slime A -> Aktion senden. The kill ends the fight; with the plate open he opens Kampf again,
// the plate stays over the board (the original A3 S33).
// Checked: the plate overlaps River Slime B, the point under B's centre is B, the close button is live, a real click on
// B arrives within 5 s and closes the plate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
const ENGINE = '/home/user/a3/avereth-engine';
const { runPlaytest } = await import(ENGINE + '/tools/st_live/stage_smoke.mjs');
const { campaignStart } = await import(ENGINE + '/src/v4/campaign_start.js');
const { ENGINE_VERSION } = await import(ENGINE + '/src/util.js');

await runPlaytest(async ({ page, idle, seed, shot, check, details }) => {
    const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./seed.json.gz', import.meta.url))));
    campaignStart(chat).engine_version = ENGINE_VERSION;
    const first = chat.find(m => m.extra?.avereth?.events?.some(e => e.t === 'campaign.started'));
    if (first.swipe_info?.[first.swipe_id ?? 0]) first.swipe_info[first.swipe_id ?? 0].extra = structuredClone(first.extra);
    await seed(chat);
    details.version = await page.evaluate(async () => (await import('/scripts/extensions/third-party/avereth-engine/src/util.js')).ENGINE_VERSION);
    const ids = await page.evaluate(async () => {
        const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const { state } = foldChat(SillyTavern.getContext().chat);
        return Object.fromEntries(state.scene.present.map(id => [state.entities[id]?.name || id, id]));
    });
    details.present = ids;
    // the diagnosis of the original abort (auswertung/diag/diag.jsonl): River Slime B is mon.cr_slime_foam_bellvale_2
    const A = 'mon.cr_slime_foam_bellvale_1', B = 'mon.cr_slime_foam_bellvale_2';
    assert.ok(Object.values(ids).includes(A) && Object.values(ids).includes(B), 'river slimes A and B present: ' + JSON.stringify(ids));
    if (!await page.locator('#avs-stage').isVisible()) await page.locator('#avs-enter').click();
    const lance = page.locator('[data-avs-action="skill:mage.flame_lance"]');
    if (!await lance.isVisible()) await page.getByRole('button', { name: 'Kampf', exact: true }).first().click();
    await lance.waitFor();
    await lance.click();
    await page.locator(`[data-avs-figure="${A}"]`).click();
    await page.locator('#avereth-action-send').waitFor({ state: 'visible' });
    details.plan = (await page.locator('.ac-plan').textContent()).trim();
    await page.locator('#avereth-action-send').click();
    await idle();
    const plate = page.locator('#avs-rewards .avr-toast');
    await plate.waitFor({ state: 'visible', timeout: 20000 });
    await page.waitForTimeout(1500);
    await shot('n2-plate-scene');
    // as in the original (A3 S33): with the plate still open he opens the combat board again from the menu
    await page.getByRole('button', { name: 'Kampf', exact: true }).first().click();
    await page.locator(`.avs-combat [data-avs-figure="${B}"]`).waitFor();
    await page.waitForTimeout(500);
    details.plateOnBoard = await plate.count();
    assert.equal(details.plateOnBoard, 1, 'the plate is still open over the combat board');
    await shot('n2-plate');
    details.geo = await page.evaluate(id => {
        const fig = document.querySelector(`.avs-combat [data-avs-figure="${id}"]`), toast = document.querySelector('#avs-rewards .avr-toast');
        const close = toast.querySelector('.avr-close'), f = fig.getBoundingClientRect(), t = toast.getBoundingClientRect(), c = close.getBoundingClientRect();
        const cx = f.x + f.width / 2, cy = f.y + f.height / 2;
        const inT = cx > t.left && cx < t.right && cy > t.top && cy < t.bottom;
        return { fighting: document.querySelector('#avs-stage').classList.contains('avs-fighting'), plateText: toast.textContent.replace(/\s+/g, ' ').trim().slice(0, 120),
            centreUnderPlate: inT, centreHitsFigure: fig.contains(document.elementFromPoint(cx, cy)),
            closeLive: close.contains(document.elementFromPoint(c.x + c.width / 2, c.y + c.height / 2)), figure: [f.x, f.y, f.width, f.height].map(Math.round), plate: [t.x, t.y, t.width, t.height].map(Math.round) };
    }, B);
    assert.equal(details.geo.fighting, true, 'combat board active');
    assert.equal(details.geo.centreUnderPlate, true, 'the plate lies over the centre of River Slime B (the original situation)');
    assert.equal(details.geo.centreHitsFigure, true, 'the point under the plate reaches the figure');
    assert.equal(details.geo.closeLive, true, 'the close button stays live');
    const t0 = Date.now();
    await page.locator(`.avs-combat [data-avs-figure="${B}"]`).click({ timeout: 5000 });
    details.clickMs = Date.now() - t0;
    await page.waitForTimeout(300);
    details.plateAfter = await plate.count();
    assert.equal(details.plateAfter, 0, 'the step on the board closed the plate');
    details.pressed = await page.locator(`.avs-combat [data-avs-figure="${B}"]`).getAttribute('aria-pressed');
    details.draft = (await page.locator('.ac-plan').textContent().catch(() => '')).trim();
    await shot('n2-after');
    check.n2Victory = true;
});
