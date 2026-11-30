// Survey S1 (read-only over the archived chats): at every story decision point (before a player message; mode story, no
// fight, no pending fight, PC alive), are hostile creatures/threats present? Which system actions does the UI then offer
// at once (Benutzen system with an effect, Ausrüsten/Ablegen, Rasten) while #take is refused ("foes")? What did the
// next reply of the archive do (a fight started?). Also: threats held for PULSE but not "at hand" for #take.
// Usage: node zz/s1_foes_survey.mjs <out.json>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { loadProductContent } from '../tests/helpers.js';
import { foldChat, rec } from '../src/host.js';
import { tacticalHere } from '../src/v4/scene_handles.js';
import { heldThreats } from '../src/v4/pulse.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
import { carriedObjects } from '../src/v4/trade.js';
import { restoreOf } from '../src/v4/items.js';
import { deriveCharacter } from '../src/derived.js';
const content = await loadProductContent();
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const res = { files: 0, points: 0, foes: 0, heldOnly: 0, foesChats: new Set(), useWithEffect: 0, nextFight: 0, nextFightAfterPlayer: 0, examples: [], heldOnlyExamples: [], errors: [] };
for (const file of files) {
    let chat;
    try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch (e) { res.errors.push(`${file}: ${e.message}`); continue; }
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    res.files++;
    const rel = path.relative(ROOT, file);
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        let f;
        try { f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch (e) { res.errors.push(`${rel}@${i}: ${e.message}`); break; }
        if (f.failures.length) { res.errors.push(`${rel}@${i}: fold failure ${f.failures[0].type}`); break; }
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet || s.mode !== 'story') continue;
        if (s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
        if (!chat[i + 1]?.is_user) continue; // a decision point the archive answered
        res.points++;
        const T = tacticalHere(s, { friendly: false }), H = heldThreats(s);
        if (!T.length && !H.length) continue;
        if (!T.length && H.length) { res.heldOnly++; if (res.heldOnlyExamples.length < 12) res.heldOnlyExamples.push({ file: rel, at: i, held: H.map((id) => `${id}:${s.entities[id]?.kind}:${s.scene.positions?.[id]?.band || 'no band'}`) }); }
        if (!T.length) continue;
        res.foes++; res.foesChats.add(rel);
        const dv = deriveCharacter(s.entities.pc.sheet, content);
        const sh = s.entities.pc.sheet;
        const inv = inventoryModel(s, content);
        const now = inv.groups.flatMap((g) => g.items).filter((x) => x.useAs === 'system');
        const effect = now.filter((x) => { const rp = restoreOf(content, s.objects[x.id]); if (!rp) return false; const max = { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta }[rp.resource]; return (sh[rp.resource] ?? 0) < max; });
        if (effect.length) res.useWithEffect++;
        // what the archive's next message pair did: did a fight start in the player's turn or its reply?
        const evU = rec(chat[i + 1])?.events || [], evR = rec(chat[i + 2])?.events || [];
        const fight = [...evU, ...evR].some((e) => ['encounter.started', 'combat.pending'].includes(e.t));
        if (fight) res.nextFight++;
        if (res.examples.length < 40) res.examples.push({ file: rel, at: i, place: s.places[s.scene.at]?.name, foes: T.map((id) => `${s.entities[id]?.name || id} [${s.scene.positions?.[id]?.band}] aware:${s.scene.awareness?.[id] ?? '?'}`), hp: `${sh.hp}/${dv.maxHp}`, useNow: now.map((x) => x.name), useWithEffect: effect.map((x) => x.name), player: String(chat[i + 1].mes).slice(0, 100), fightNext: fight });
    }
}
res.foesChats = res.foesChats.size;
fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
console.log(`files ${res.files}; story decision points ${res.points}; with foes at hand (no fight) ${res.foes} in ${res.foesChats} chats; of these a fight began in the next player turn or reply ${res.nextFight}; a restorative with effect offered as "Benutzen" (system) ${res.useWithEffect}; threats held for PULSE but not at hand ${res.heldOnly}; errors ${res.errors.length}`);
