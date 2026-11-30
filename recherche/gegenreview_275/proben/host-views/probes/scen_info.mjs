// Offline: what each fixture scenario's final state looks like (place, fight, tabs), for planning the host views.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const engine = process.argv[2];
const { foldChat } = await import(path.join(engine, 'src/host.js'));
const { tabStates } = await import(path.join(engine, 'src/ui/view/hub.js'));
const { loadProductContent } = await import(path.join(engine, 'tests/helpers.js'));
const { travelOptions } = await import(path.join(engine, 'src/v4/travel_options.js'));
const { tradePartners } = await import(path.join(engine, 'src/trade_input.js'));
const { dungeonOf } = await import(path.join(engine, 'src/v4/dungeon.js'));
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/v4/fixtures/user20_270.json.gz'))));
const info = (name, chat) => {
    const f = foldChat(chat), s = f.state;
    const t = travelOptions(s, content);
    const last = chat.at(-1);
    const lastReply = chat.findLastIndex((m) => !m.is_user && !m.is_system);
    const tabs = tabStates(s, content, { travel: t.options.filter((o) => !o.disabled).length, travelBlocked: t.blocked || null, trade: s?.entities?.pc?.sheet ? tradePartners(s).length : 0, partyShown: !!s?.party || (s?.mode === 'story' && s?.meta?.ruleset >= 2), map: !!(s?.scene?.at && dungeonOf(s, s.scene.at)), restOk: !s.encounter });
    console.log(name, JSON.stringify({ n: chat.length, errors: f.errors.length, at: s.scene?.at, place: s.places?.[s.scene?.at]?.name, encounter: !!s.encounter, pending: s.pending_combat?.length || 0, mode: s.mode,
        lastIsUser: !!last.is_user, lastSystem: !!last.is_system, lastReply, lastLen: String(last.mes || '').length,
        tabs: Object.fromEntries(Object.entries(tabs).filter(([, v]) => v.shown).map(([k, v]) => [k, (v.disabled ? 'X' : '') + (v.count ?? '')])),
        present: s.scene?.present?.length, quests: Object.values(s.quests || {}).map((q) => q.status).join(','), party: Object.keys(s.party?.members || {}).length,
        decisions: (s.decisions || []).map((d) => d.kind).join(','), free: s.entities.pc.sheet?.free_points || 0 }));
};
for (const [k, v] of Object.entries(SC)) info(k, v.chat);
info('user20_full', U20.chat);
info('user20_49', U20.chat.slice(0, 49));
info('user20_25', U20.chat.slice(0, 25));
console.log(Object.keys(SC).map((k) => `${k}: source=${SC[k].source} index=${SC[k].index}`).join('\n'));
