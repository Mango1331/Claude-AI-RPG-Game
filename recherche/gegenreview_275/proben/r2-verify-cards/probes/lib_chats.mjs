// loads archived chats (JSONL exports; first line is a header) and yields {file, chat}
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
export const REPO = '/home/user/Claude-AI-RPG-Game';
export function listChatFiles(root = path.join(REPO, 'testrun_10b')) {
    const out = [];
    const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p);
        else if (/(?:^|[.\-_])chat(?:-\d+)?\.jsonl(?:\.gz)?$/.test(e.name) || /\.chat\.jsonl(?:\.gz)?$/.test(e.name)) out.push(p);
    } };
    walk(root);
    return out.sort();
}
export function loadChat(file) {
    const raw = fs.readFileSync(file);
    const text = (file.endsWith('.gz') ? gunzipSync(raw) : raw).toString('utf8').trim();
    const lines = text.split('\n');
    const rows = [];
    for (const l of lines) { try { rows.push(JSON.parse(l)); } catch { /* skip */ } }
    // header line has no "mes"
    return rows.filter((r) => r && typeof r === 'object' && 'mes' in r);
}
