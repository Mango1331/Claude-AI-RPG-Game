// E3 (UI masterplan §6.4): the panels of the composer are panes of one tab row since build .272. Smokes open a pane by
// its tab (the pane's own summary is no longer a control); before .272 by the summary of its details element.
const PANES = { travel: '#avereth-travel', rest: '#avereth-rest', party: '#avereth-party-panel', trade: '#avereth-trade', quests: '#avereth-quests', present: '#avereth-present', inventory: '#avereth-inventory', sheet: '#avereth-sheet', map: '#avereth-map' };

/** Open the pane of this tab (no-op when it is open already). */
export async function openPane(page, key) {
    const pane = page.locator(PANES[key]);
    if (await pane.evaluate((e) => e.open).catch(() => false)) return;
    const tab = page.locator(`#avereth-tab-${key}`);
    if (await tab.count()) await tab.click();
    else await pane.locator('summary').first().click();
    await page.waitForFunction((sel) => document.querySelector(sel)?.open === true, PANES[key], { timeout: 10000 });
}

/** Close the pane of this tab (no-op when it is closed). */
export async function closePane(page, key) {
    const pane = page.locator(PANES[key]);
    if (!(await pane.evaluate((e) => e.open).catch(() => false))) return;
    const tab = page.locator(`#avereth-tab-${key}`);
    if (await tab.count()) await tab.click();
    else await pane.locator('summary').first().click();
}
