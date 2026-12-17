// .277 K2 (User21 UI points, decisions E3/E4, ENT-40): place kinds and compact Dungeon targets, the character pane without
// repetitions and without a distribution area, the fight's card with Alaric's own progress only (companions' in the party
// pane), the schematic map, the old HUD's character and party parts hidden by default. Fixture: the archived avereth records
// of testrun_10b/user-20261130-143042-276.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { turnPanel } from '../../src/display.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { sheetModel } from '../../src/ui/model/panes.js';
import { sheetHtml } from '../../src/ui/view/hub.js';
import { partyView } from '../../src/party.js';
import { renderHud } from '../../src/hud.js';
import { dungeonMapModel } from '../../src/ui/model/dungeon_map.js';
import { dungeonMapHtml } from '../../src/ui/view/dungeon_map_svg.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const css = fs.readFileSync(new URL('../../style.css', import.meta.url), 'utf8');

test('UI-09 User21 M37: the fight\'s card names Alaric\'s own progress and Level only; the companions\' stay booked and show in the party pane', async () => {
    const c = structuredClone(chat.slice(0, 38));
    const original = c[37].extra.avereth;
    delete c[37].extra.avereth; // the boss fight is played again by the engine (typed action, no model)
    // User29 P05 (Fachplan §6 P05, F3): a companion without a formation now starts on Alaric's side of the line at the band
    // the scene gives; until AP1 all four started on the Queen's side (+band), where the archived fight was booked. This
    // test is about the fight's card, not its start: the four keep that place by their explicit formation front (x +1)
    const k = c.findLastIndex((m, j) => j < 37 && m.extra?.avereth?.events);
    for (const m of Object.values(foldChat(c, 37).state.party.members))
        c[k].extra.avereth.events.push({ t: 'party.member', d: { ...structuredClone(m), formation: 'front', previous: m.revision } });
    if (c[37].extra.avereth_action_input) c[37].extra.avereth_action_input.base_revision = actionPrefix(c, 37);
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async (req) => { throw new Error(`no model: ${req.purpose}`); } });
    assert.equal(r.action, 'context');
    // Kampfregie .303 (E22, ENT-501): the fight's end books its time in every mode, one event after the archived ones
    assert.deepEqual(c[37].extra.avereth.events.map((e) => e.t), [...original.events.map((e) => e.t), 'time.advanced'], 'the same fight is booked');
    assert.equal(c[37].extra.avereth.events.at(-1).d.why, 'combat');
    const s = foldChat(c).state;
    const panel = turnPanel(s, content), lines = Array.isArray(panel) ? panel.join('\n') : String(panel);
    assert.equal((lines.match(/LEVEL UP/g) || []).length, 1);
    assert.match(lines, /LEVEL UP → Level 3 \(\+5 free Stat Points\)/);
    assert.deepEqual(lines.match(/SKILL \+\d+ PP [^→]+/g).map((x) => x.trim()), ['SKILL +18 PP Flame Lance']);
    for (const id of ['npc.doran', 'npc.brenna', 'npc.sera', 'npc.tam']) {
        assert.equal(s.entities[id].sheet.level, 4, id);
        assert.equal(s.entities[id].sheet.free_points, 0, `${id}: the engine spent the points`);
    }
    const sera = partyView(s, content, false, 'npc.sera').join('\n');
    assert.match(sera, /L4 /);
    assert.match(sera, /Guarded Cut P2 \(4 PP\)/);
});

test('UI-01/UI-04: the kind of a town and a compact Dungeon target; its description is a detail', () => {
    const s = foldChat(chat, 13).state; // at the Guild hall of Glassmere after reading the board
    const opts = travelOptions(s, content).options;
    const asterhall = opts.find((o) => o.to === 'loc.asterhall');
    assert.match(asterhall.sub, /^Hauptstadt/);
    assert.doesNotMatch(opts.map((o) => o.sub).join('|'), /Siedlung/);
    const grotto = opts.find((o) => o.to === 'loc.glimmerdeep_grotto');
    assert.equal(grotto.sub, 'Dungeon · Rang F');
    assert.match(grotto.detail, /Rank F/);
    assert.ok(grotto.sub.length < 20, 'the button stays small');
});

test('UI-05/ENT-40: the character pane keeps stats, combat values, Skills one by one, Passives and effects; no distribution area', () => {
    const s = foldChat(chat, 34).state; // after #assign INT 3 WIL 2
    const m = sheetModel(s, content);
    assert.deepEqual(m.rows.map((r) => r.key), ['Stats', 'Combat', 'Effects']);
    assert.deepEqual(m.skills.map((k) => k.title.split(' P')[0]), ['Basic Attack', 'Flame Lance', 'Arcane Wave']);
    assert.ok(m.skills[1].detail.includes('[SYSTEM // SKILL] Flame Lance'));
    const html = sheetHtml(m);
    assert.doesNotMatch(html, /Ausgerüstet|Mitgeführt|Münzen|Aufträge|Ressourcen|Stufe/);
    assert.match(html, /<details class="av-skill"><summary>Flame Lance P1/);
    assert.doesNotMatch(html, /data-av-assign|data-av-pt-plus/);
    const free = structuredClone(s);
    free.entities.pc.sheet.free_points = 5;
    assert.match(sheetHtml(sheetModel(free, content)), /5 freie Attributpunkte – verteilen mit #assign/);
});

test('UI-08: the map\'s labels fit inside their boxes; no way runs under a box; the boxes are opaque', () => {
    const s = foldChat(chat, 41).state; // the Queen's part, all four parts of level 1 known
    const html = dungeonMapHtml(dungeonMapModel(s, content));
    const boxes = [...html.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="(\d+)" height="(\d+)"/g)].map((m) => m.slice(1).map(Number));
    assert.ok(boxes.length >= 5);
    const spans = [...html.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((m) => m[1].replace(/&[a-z]+;/g, '·'));
    assert.ok(spans.includes('Teil 4'), spans.join('|'));
    assert.ok(spans.every((t) => [...t].length <= 19), spans.join('|'));
    for (const m of html.matchAll(/<line class="av-map-way[^"]*" x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)) {
        const [x1, y1, x2, y2] = m.slice(1).map(Number);
        for (const [x, y] of [[x1, y1], [x2, y2], [(x1 + x2) / 2, (y1 + y2) / 2]]) {
            assert.ok(!boxes.some(([bx, by, w, h]) => x > bx + 0.5 && x < bx + w - 0.5 && y > by + 0.5 && y < by + h - 0.5), `a way point ${x},${y} lies inside a box`);
        }
    }
    for (const sel of ['.av-map .av-map-node rect', '.av-map .av-map-seen rect', '.av-map .av-map-here rect']) {
        const rule = css.split('\n').find((l) => l.startsWith(sel));
        assert.ok(rule && !/fill: rgba/.test(rule), `${sel} is opaque`);
    }
});

test('E4: the old character panel and party line are hidden unless the player shows them; World and combat panels stay', () => {
    const s = foldChat(chat, 41).state;
    const hud = renderHud(s, content, 'closed');
    // the character panel is the HUD panel directly followed by the World panel (also in answers stored before .277)
    assert.match(hud, /^<details class="avereth-hud"><summary>Alaric — [\s\S]*<\/details>\n<details class="avereth-hud"><summary>World/);
    assert.match(hud, /<div class="avereth-party">/);
    // a later sibling (~), not the next one (+): SillyTavern renders the line break between the two panels as <br>
    // (host check campaign277 on .277: with + the panel stayed shown)
    assert.match(css, /body:not\(\.av-legacy-hud\) \.mes_text details\[class\*="avereth-hud"\]:not\(\[class\*="combat"\]\):has\(~ details\[class\*="avereth-hud"\]:not\(\[class\*="combat"\]\)\),/);
    // only the character panel has a later non-combat panel after it (the World panel is the last one)
    assert.equal((hud.match(/<details class="avereth-hud">/g) || []).length, 2);
    assert.match(css, /body:not\(\.av-legacy-hud\) \.mes_text div\[class\*="avereth-party"\] \{ display: none; \}/);
    const rules = css.split('/* .277 (decision E4)')[1].split('\n').filter((l) => l.startsWith('body:not'));
    assert.equal(rules.length, 2);
    assert.ok(rules.every((l) => !/combat/.test(l) || /:not\(\[class\*="combat"\]\)/.test(l)), 'combat panels stay');
});
