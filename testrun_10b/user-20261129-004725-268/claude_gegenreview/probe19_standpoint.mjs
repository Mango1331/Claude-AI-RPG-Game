// U19 M18: why the T9 standpoint was not taken over (narratedEvent on the full quote and on its parts).
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2);
const {narratedEvent} = await import(pathToFileURL(path.join(root, 'src/v4/narration_evidence.js')).href);
const prose = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse)[18].mes;
const sp = JSON.parse(JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers[18][0].content).expected['1'].standpoint;
for (const q of [sp, ...sp.split(/, and /)]) console.log(JSON.stringify({q, r: narratedEvent(prose, q)}));
