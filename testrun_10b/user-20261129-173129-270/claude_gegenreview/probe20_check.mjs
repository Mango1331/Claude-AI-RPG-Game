// Prints the events of chosen messages after an offline replay chat (written by replay20.mjs <out>) – compact.
import fs from 'node:fs';
const [chatPath, ...idx] = process.argv.slice(2);
const chat = JSON.parse(fs.readFileSync(chatPath, 'utf8'));
for (const i of idx.map(Number)) for (const e of chat[i].extra.avereth.events || []) console.log(i, e.t, JSON.stringify(e.d).slice(0, 180));
