// Take only the drawing and sampled public poses. No game state is exported.
import { copyFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

if (!process.argv[2]) throw Error('node export.mjs /pfad/zu/avereth-engine');
const stage = pathToFileURL(resolve(process.argv[2], 'src/ui/stage') + '/');
const { rig, playRig } = await import(new URL('rig.js', stage));
const frames = 20;
const number = /-?[\d.]+/g;
function sample(keys, t) {
    const next = keys.findIndex(k => k.offset >= t);
    const b = keys[next];
    if (b.offset === t) return b.transform;
    const a = keys[next - 1];
    const f = (t - a.offset) / (b.offset - a.offset);
    const end = b.transform.match(number).map(Number);
    let i = 0;
    return a.transform.replace(number, v => +(+v + f * (end[i++] - +v)).toFixed(3));
}

function exportModel([archetype, weapon, action]) {
    const svg = rig({ archetype, weapon });
    const tracks = {};
    const joints = [...svg.matchAll(/data-joint="(.*?)"/g)].map(([, joint]) => ({
        dataset: { joint },
        animate(keys) {
            if (keys[0].transform) {
                tracks[joint] = Array.from({length: frames}, (_, i) =>
                    sample(keys, i / frames).replaceAll(/px|deg/g, '')
                        .replace(/scaleX\((.*?)\)/g, 'scale($1,1)').replace(/scaleY\((.*?)\)/g, 'scale(1,$1)'));
            }
            return {};
        }
    }));
    playRig({ matches: () => true, dataset: { rig: archetype, weapon }, querySelectorAll: () => joints }, action);
    const body = svg.slice(svg.indexOf('>') + 1, -6);
    return { archetype, body, tracks };
}
const models = [
    ['mage', 'staff', 'bolt'], ['warrior', 'sword', 'slash'],
    ['goblin', 'axe', 'attack'], ['wolf', '', 'attack']
].map(exportModel);
await writeFile('figuren.js', '// Aus A0 .306 mit export.mjs erzeugt.\nconst models = ' + JSON.stringify(models, null, 2) + ';\n');
await copyFile(new URL('scenery/meadow.webp', stage), 'wiese.webp');
