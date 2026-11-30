import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
export const RUNS = '/home/user/Claude-AI-RPG-Game/testrun_10b';
export function loadChat(rel) {
    const full = path.isAbsolute(rel) ? rel : path.join(RUNS, rel);
    const text = /\.gz$/.test(full) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
export const CHATS = [
    'archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz',
    'user-20261129-004725-268/originals/chat.jsonl',
    'user-20261128-163231-265/originals_266/chat.jsonl.gz',
    'user-20261126-233937-220/originals/chat.jsonl',
    'user-20261124-014928-208/originals/chat.jsonl',
    'openrouter-20261127-moss-242/chat.jsonl.gz',
    'openrouter-20261127-juniper-249/chat.jsonl.gz',
    'openrouter-20261127-willow-247/chat.jsonl.gz',
    'openrouter-20261127-z-234/chat.jsonl.gz',
    'openrouter-20261127-t-232/chat.jsonl.gz',
    'openrouter-20261127-flint-243/chat.jsonl.gz',
    'openrouter-20261127-i-227/chat.jsonl.gz',
    'openrouter-20261127-m-230/chat.jsonl.gz',
    'openrouter-20261127-w-233/chat.jsonl.gz',
    'openrouter-20261127-fern-250/chat.jsonl.gz',
    'openrouter-20261128-fundament-262/Candidate/chat.jsonl.gz',
];
