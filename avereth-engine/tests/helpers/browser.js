import { loadPlaywright, chromiumPath } from '../../tools/st_live/live/driver.mjs';

export const pw = loadPlaywright();
export const executablePath = chromiumPath(pw?.chromium);
export const skip = pw ? false : 'Playwright unavailable';
export function testBrowser(options = {}) {
    return pw.chromium.launch({ executablePath, ...options });
}
