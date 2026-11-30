// Q5: the extension settings across the update and back. DEFAULTS is read out of each build's index.js (one literal).
import fs from 'node:fs';
import { ROOTS, mod } from './lib.mjs';
const defaultsOf = (root) => { const src = fs.readFileSync(`${root}/index.js`, 'utf8'); const m = /const DEFAULTS = (\{.*?\});\n/s.exec(src); return new Function('SETTINGS_REV', `return ${m[1]}`)(2); };
const d270 = defaultsOf(ROOTS.p270), d275 = defaultsOf(ROOTS.p275);
const m270 = (await mod(ROOTS.p270, 'src/settings.js')).migrateSettings, m275 = (await mod(ROOTS.p275, 'src/settings.js')).migrateSettings;
console.log('new default keys in .275:', JSON.stringify(Object.fromEntries(Object.entries(d275).filter(([k]) => !(k in d270)))));
console.log('keys removed or changed:', JSON.stringify(Object.keys(d270).filter((k) => !(k in d275) || JSON.stringify(d270[k]) !== JSON.stringify(d275[k]))));
// a profile as .270 saved it (its defaults, with the player's own choices), loaded by .275
const saved270 = { ...d270, hud: 'open', budget: 1600, actionTextMode: 'hud_roleplay', wordSwaps: 'ledger=register' };
const on275 = m275(structuredClone(saved270), d275);
console.log('.270 profile on .275 → turnCards', on275.turnCards, '| sceneBackground', on275.sceneBackground, '| backgroundMap', JSON.stringify(on275.backgroundMap), '| his own values kept:', ['hud', 'budget', 'actionTextMode', 'wordSwaps', 'planner', 'runtime', 'settingsRev'].every((k) => on275[k] === saved270[k]));
console.log('   every .270 key unchanged:', Object.keys(saved270).every((k) => JSON.stringify(on275[k]) === JSON.stringify(saved270[k])), '| added keys:', Object.keys(on275).filter((k) => !(k in saved270)).join(','));
console.log('   the default map is the shared DEFAULTS object (never written in place by index.js editBackgroundMap):', on275.backgroundMap === d275.backgroundMap);
// a very old profile (no settingsRev) on both builds
const ancient = { enabled: true, planner: false, budget: 1200 };
console.log('profile without settingsRev → .270', JSON.stringify(Object.fromEntries(['planner', 'legacyPlanner', 'settingsRev'].map((k) => [k, m270(structuredClone(ancient), d270)[k]]))), ' .275', JSON.stringify(Object.fromEntries(['planner', 'legacyPlanner', 'settingsRev', 'turnCards', 'sceneBackground'].map((k) => [k, m275(structuredClone(ancient), d275)[k]]))));
// the player turned both off and mapped a picture on .275; back on .270
const saved275 = { ...on275, turnCards: false, sceneBackground: false, backgroundMap: { 'loc.alderwatch.guild_hall': 'my_hall.jpg' } };
const back = m270(structuredClone(saved275), d270);
console.log('.275 profile on .270 → kept as stored (ignored there):', JSON.stringify({ turnCards: back.turnCards, sceneBackground: back.sceneBackground, backgroundMap: back.backgroundMap }), '| every other key equal:', Object.keys(d270).every((k) => JSON.stringify(back[k]) === JSON.stringify(saved275[k])));
const again = m275(structuredClone(back), d275);
console.log('…and on .275 again: his choices are still there:', again.turnCards === false && again.sceneBackground === false && again.backgroundMap['loc.alderwatch.guild_hall'] === 'my_hall.jpg');
// which .270 source lines read the new keys (none expected)
const src270 = fs.readFileSync(`${ROOTS.p270}/index.js`, 'utf8');
console.log('.270 index.js mentions turnCards/sceneBackground/backgroundMap:', /turnCards|sceneBackground|backgroundMap/.test(src270));
