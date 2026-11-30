import { load, user20 } from './lib.mjs';
const L = await load();
const U = user20();
for (const i of ['6', '20', '30']) {
    console.log(`--- reply ${i}: ${JSON.stringify(U.chat[i].mes).slice(0, 500)}`);
    for (const a of U.answers[i]) console.log(a.purpose, a.content.slice(0, 2600));
}
