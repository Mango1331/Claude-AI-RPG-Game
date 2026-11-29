// Side costs next to the fold on the same chats: validateState and renderHud (what renderDebug / a reply's display
// run after a fold), availableActions/knownRoutes (what the composer derives), and how much of the saved chat is stored
// HUD markup. Usage: node extras.mjs <engine root> <testrun_10b> <src> [...]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const [root, runs, ...sources] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const [host, validate, hud, contentMod, actionInput, routes, util] = await Promise.all([mod('src/host.js'), mod('src/validate.js'), mod('src/hud.js'), mod('src/content.js'), mod('src/action_input.js'), mod('src/v4/known_routes.js'), mod('src/util.js')]);
const content = await contentMod.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(root, 'content', n), 'utf8')));
function load(src) {
    const [file, member] = src.split('::'); const full = path.join(runs, file); let text;
    if (!member) text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    else text = (/\.zip$/.test(file) ? execFileSync('unzip', ['-p', full, member], { maxBuffer: 1 << 30 }) : execFileSync('tar', ['xzOf', full, member], { maxBuffer: 1 << 30 })).toString('utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[(s.length - 1) >> 1]; };
const timed = (fn) => { for (let i = 0; i < 10; i++) fn(); const ms = []; for (let i = 0; i < 5; i++) { const t = performance.now(); fn(); ms.push(performance.now() - t); } return Math.round(median(ms) * 100) / 100; };
for (const src of sources) {
    const chat = load(src);
    const s = host.foldChat(chat).state;
    const len = (x) => (x === undefined ? 0 : JSON.stringify(x).length);
    const row = { src, messages: chat.length,
        validateState_ms: timed(() => validate.validateState(s, content)), validate_problems: validate.validateState(s, content).length,
        renderHud_closed_ms: timed(() => hud.renderHud(s, content, 'closed')), hud_chars: hud.renderHud(s, content, 'closed').length,
        availableActions_ms: timed(() => actionInput.availableActions(s, content)), knownRoutes_ms: timed(() => routes.knownRoutes(s)),
        state_hash_ms: timed(() => util.hash32(JSON.stringify(s))),
        chat_chars: len(chat),
        records_chars: chat.reduce((a, m) => a + len(m.extra?.avereth), 0),
        events_chars: chat.reduce((a, m) => a + len(m.extra?.avereth?.events), 0),
        record_hud_chars: chat.reduce((a, m) => a + (m.extra?.avereth?.hud?.length || 0), 0),
        record_panel_chars: chat.reduce((a, m) => a + (m.extra?.avereth?.panel?.length || 0), 0),
        display_text_chars: chat.reduce((a, m) => a + (m.extra?.display_text?.length || 0), 0),
        swipe_info_chars: chat.reduce((a, m) => a + len(m.swipe_info), 0),
        swipes_chars: chat.reduce((a, m) => a + len(m.swipes), 0),
        mes_chars: chat.reduce((a, m) => a + (m.mes?.length || 0), 0),
        messages_with_several_swipes: chat.filter((m) => (m.swipes?.length || 0) > 1).length,
        top_level_flags: [...new Set(chat.flatMap((m) => Object.keys(m).filter((k) => k.startsWith('avereth_'))))],
        extra_keys: [...new Set(chat.flatMap((m) => Object.keys(m.extra || {})))].filter((k) => /avereth|display_text/.test(k)),
        extraction_status: Object.entries(chat.reduce((a, m) => { const x = m.extra?.avereth?.extraction?.status; if (x) a[x] = (a[x] || 0) + 1; return a; }, {})).map(([k, n]) => `${k}:${n}`).join(' '),
    };
    console.log(JSON.stringify(row));
}
