// U38 (.321): the original chat of the personal Rogue/Bow run on .320 (main testrun_10b/user-20261219-100943-320/
// originale/chat.original.jsonl.gz, byte-identical), folded by the product to the state before a message. Test data only.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { foldChat } from '../../src/host.js';

export const U38 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/u38_chat.jsonl.gz', import.meta.url))).toString('utf8')
    .trim().split('\n').slice(1).map((line) => JSON.parse(line));
/** The state after message i (0-based, without the metadata line, as the U38 review counts). */
export const u38At = (i) => foldChat(U38, i + 1).state;
