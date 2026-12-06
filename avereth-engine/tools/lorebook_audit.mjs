// Trigger audit of the Avereth lorebook against the real testruns: replays each fixture through the engine the way
// the extension does and runs SillyTavern's World Info activation (tools/wi_sim.mjs) before every generation, with the
// engine's Lore Bridge keys. The chat is what SillyTavern 1.19.1 scans: messages as "Name: text" (World Info "Include
// Names", on by default), the narrator's replies as processReply stores them (fact report and tracker blocks removed),
// and no System messages: a '#' command is hidden like /hide and its System panel is a system message (index.js
// 'panels'), so neither is in SillyTavern's coreChat (script.js:4496) nor counts toward the scan depth.
// Usage: node tools/lorebook_audit.mjs [budget=1800] [depth=2] [lorebook path]
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContent } from '../tests/helpers.js';
import { prepareGeneration, processReply } from '../src/host.js';
import { loadLorebook, activate } from './wi_sim.mjs';

// the names of tools/st_live/setup.mjs (persona Alaric, card Avereth); SillyTavern prefixes every scanned message with them
export const NAMES = { user: 'Alaric', char: 'Avereth', system: 'Avereth System' };

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const json = async (rel) => JSON.parse(await readFile(path.join(ROOT, rel), 'utf8'));
export const LOREBOOK = 'lorebook/Avereth_World_Lore_v0.15.json';

/** For every turn of a fixture: the scan messages and the Lore Bridge keys SillyTavern would see. */
export async function scanWindows(content, fixture) {
    const fx = await json(fixture);
    const msg = (mes, user = false) => (user ? { name: NAMES.user, is_user: true, is_system: false, mes, extra: {} } : { name: NAMES.char, is_user: false, is_system: false, mes, swipe_id: 0, swipes: [mes], swipe_info: [{ extra: {} }], extra: {} });
    const chat = [msg(fx.greeting)];
    processReply(chat, 0, content, { seed: fx.seed });
    const out = [];
    for (const t of fx.turns) {
        chat.push(msg(t.input, true));
        const gen = prepareGeneration(chat, content, { type: 'normal', settings: { engineLore: false } });
        // character creation is answered by a System panel: no generation, so no World Info scan
        const system = gen.action === 'panels';
        if (system) chat.at(-1).is_system = true; // the command is hidden from later prompts (index.js 'panels')
        out.push({ input: t.input, messages: chat.map(({ name, mes, is_system }) => ({ name, mes, is_system })), keys: gen.loreKeys || [], system });
        chat.push(system ? { ...msg(t.reply), name: NAMES.system, is_system: true } : msg(t.reply));
        processReply(chat, chat.length - 1, content);
    }
    return out;
}

async function main() {
    const [budget = 1800, depth = 2, book = LOREBOOK] = process.argv.slice(2);
    // the content the fixtures were played with: the product plus the world before Lorebook v0.14 (tests/legacy_world.json)
    const content = await loadContent();
    const entries = loadLorebook(path.resolve(ROOT, book));
    const all = [];
    for (const fixture of ['tests/testrun_v2/fixture.json', 'tests/testrun_v3/fixture.json', 'tests/testrun_v4/fixture.json']) {
        console.log(`\n${fixture} — budget ${budget}, scan depth ${depth}, Lore Bridge on`);
        console.log('| Turn | Input | Tokens | Entries (besides the two constant ones) | Dropped by budget |');
        console.log('|---|---|---|---|---|');
        for (const [i, w] of (await scanWindows(content, fixture)).entries()) {
            if (w.system) {
                console.log(`| ${i + 1} | ${w.input.slice(0, 36).replace(/\|/g, '/')} | – | System panel, no generation | |`);
                continue;
            }
            // the Lore Bridge is one extension prompt: its keys joined by '\n' (index.js setLoreKeys)
            const r = activate(entries, w.messages, { depth: Number(depth), budget: Number(budget), inject: [w.keys.join('\n')] });
            all.push(r.tokens);
            const name = (x) => x.e.comment.replace(/^[A-Z ]+— /, '');
            console.log(`| ${i + 1} | ${w.input.slice(0, 36).replace(/\|/g, '/')} | ${r.tokens} | ${r.kept.filter((x) => x.how !== 'constant').map((x) => `${name(x)} [${x.key}]`).join('; ')} | ${r.cut.map(name).join('; ')} |`);
        }
    }
    console.log(`\n${all.length} generations: World Info ${Math.min(...all)}–${Math.max(...all)} tokens, average ${Math.round(all.reduce((a, b) => a + b, 0) / all.length)}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
