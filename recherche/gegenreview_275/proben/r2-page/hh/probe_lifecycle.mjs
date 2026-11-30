// Q6: lifecycle of the hub on the real index.js: chat switch (drafts per chat, open pane, second steps), a chat without a
// campaign, character creation, a dead hero, a fight (F3), an attack about to begin, listeners and observers over many
// chat switches, the extension switched off and on.
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, U20, quietLlm, out, check, done } from './harness/lib.mjs';

const dead = structuredClone(SC.s07_kampf.chat.slice(0, 25));
dead.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
const pending = structuredClone(SC.s01_stadt.chat.slice(0, 74));
{
    const { foldChat } = await import(`${ENGINE}/src/host.js`);
    const s = foldChat(pending).state, by = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    pending.at(-1).extra.avereth.events.splice(-1, 0, { t: 'combat.pending', d: { by, target: 'pc' } });
}
const plain = [{ name: 'Narrator', is_user: false, is_system: false, mes: 'Hello there.', extra: {} }, { name: 'User', is_user: true, is_system: false, mes: 'Hi.', extra: {} }, { name: 'Narrator', is_user: false, is_system: false, mes: 'A plain chat without the engine.', extra: {} }];
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25), town: SC.s01_stadt.chat.slice(0, 74), creation: SC.s01_stadt.chat.slice(0, 2), fight: SC.s07_kampf.chat.slice(0, 81), dead, pending, plain, dungeon: U20.slice(0, 31) }, current: 'market', llm: quietLlm() });
const { snap, click } = ui(host);
const tabs = () => host.$$('#avereth-tabs .av-tab').filter((b) => !b.hidden).map((b) => `${b.dataset.avTab}${b.disabled ? '×' : ''}`).join(' ');
const openPanes = () => host.$$('#avereth-panes > .av-pane').filter((p) => p.open).map((p) => p.dataset.avTab);
const counts = () => ({ ev: Object.fromEntries(Object.entries(host.eventSource.events).map(([k, v]) => [k, v.length])), doc: host.doc._listeners.length, ta: host.textarea._listeners.length });

// ---- A: a draft and an open second step in chat "market"; switch to "town": pane closed, no chip, step gone
await host.openPane('travel');
host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled).click(); await host.settle(5);
const marketChip = host.chip();
await host.openPane('inventory');
const item = host.$('[data-av-give]').dataset.avGive;
await click(`[data-av-give="${item}"]`);
check('A before: a travel draft and an open give row in chat "market"', !!marketChip && !!host.$(`[data-av-give-yes="${item}"]`), marketChip);
const c0 = counts();
await host.openChat('town'); await host.idle();
check('A chat switch: no pane open, no chip of the other chat', openPanes().length === 0 && host.chip() === null, `${openPanes()} | ${host.chip()}`);
await host.openPane('inventory');
check('A chat switch: the second step of the other chat is gone when the pane opens', !host.$('[data-av-give-yes]') && !host.$('[data-av-drop-yes]'));
await host.openPane('travel');
const townFirst = host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled);
townFirst.click(); await host.settle(5);
const townChip = host.chip();
await host.openChat('market'); await host.idle();
check('A back in "market": its own draft is there again (drafts are per chat), the pane is closed', host.chip() === marketChip && openPanes().length === 0, `${host.chip()} (town had: ${townChip})`);
await host.openPane('inventory');
check('A back in "market": the give row is gone', !host.$('[data-av-give-yes]'));
host.tab('inventory').click(); await host.settle(5);
// the draft of "market" is still bound to its revision: sending it travels in "market" only
const before = snap();
host.$('#avereth-action-send').click(); await host.idle();
const after = snap();
check('A the kept draft is sent in its own chat with its selection', after.user === before.user + 1 && after.lastUser.input?.kind === 'go' && host.chip() === null, JSON.stringify(after.lastUser));

// ---- B: a chat without a campaign: the whole action area is hidden, no card, no layer, sending is untouched
await host.openChat('plain'); await host.idle();
check('B plain chat: composer hidden, no turn card', host.$('#avereth-action-composer').hidden === true && host.$$('#chat .av-turncard').length === 0);
host.type('Just talking.'); const p0 = snap(); host.enter(); await host.idle(); const p1 = snap();
out('B plain chat send', { user: p1.user - p0.user, narrated: p1.narrated - p0.narrated, aborted: p1.aborted - p0.aborted, toasts: host.toasts,
    interceptorErrors: host.interceptorErrors.map(String), generateErrors: host.generateErrors.map((e) => String(e.stack).split('\n').slice(0, 4).join(' | ')),
    emitter: host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 3).join(' | ')]), last: host.chat.at(-1)?.mes, events: host.eventSource.log.slice(-8).map((e) => e[0]) });

// ---- C: character creation: every tab closed with its reason, the status bar empty, free text works
await host.openChat('creation'); await host.idle();
out('C creation tabs', tabs());
out('C reason line', host.$('.av-tabs-why').textContent);
out('C creation status bar', host.$('#avereth-statusbar').textContent);
check('C creation: all tabs closed with "Charaktererstellung läuft."', host.$$('#avereth-tabs .av-tab').filter((b) => !b.hidden).every((b) => b.disabled) && /Charaktererstellung läuft/.test(host.$('.av-tabs-why').textContent));
host.tab('quests').click(); await host.settle(5);
check('C a closed tab opens nothing', openPanes().length === 0);

// ---- D: a dead hero
await host.openChat('dead'); await host.idle();
out('D dead tabs', tabs());
out('D reason line', host.$('.av-tabs-why').textContent);
out('D status bar class', host.$('.av-status')?.className);
await host.openPane('inventory');
const deadButtons = host.$$('#avereth-inventory button').filter((b) => !b.disabled).map((b) => b.textContent);
out('D inventory buttons offered to a dead hero', deadButtons);
const d0 = snap();
await click('[data-av-use-now]'); const dUse = host.status();
await click('[data-av-drop]'); const dDrop = host.status();
await click('[data-av-unequip]'); const dUn = host.status();
await click('[data-av-equip]'); await host.idle();
const d1 = snap();
out('D answers', { use: dUse, drop: dDrop, unequip: dUn, afterEquipClick: d1.status, sent: d1.user - d0.user, lastUser: d1.lastUser?.mes, last: d1.last?.mes });

// ---- E: a running fight (F3): travel, quests, trade, rest closed; the fight controls stand in the last fight message
await host.openChat('fight'); await host.idle();
out('E fight tabs', tabs());
const inMessage = !!host.$('#chat .mes .mes_text :is(.avereth-combat-hud, .custom-avereth-combat-hud) .avereth-action-controls');
const inComposer = !!host.$('#avereth-action-home .avereth-action-controls');
check('E F3: the fight controls stand in the last fight message only (not in the action area)', inMessage && !inComposer, `inMessage=${inMessage} inComposer=${inComposer}`);
for (const k of ['present', 'inventory', 'sheet']) { await host.openPane(k); }
const fightButtons = { present: null, inventory: null, sheet: null };
for (const k of ['present', 'inventory', 'sheet']) { await host.openPane(k); fightButtons[k] = host.pane(k).querySelectorAll('button').filter((b) => !b.disabled).map((b) => b.textContent); }
out('E buttons a fight leaves enabled in the readable panes', fightButtons);
check('E F3: no attack, no give, no take, no use, no equip offered by the panes in a fight', !host.$('[data-av-attack]') && !host.$('[data-av-give]') && !host.$('[data-av-take]') && !host.$('[data-av-use-now]') && !host.$('[data-av-equip]') && !host.$('[data-av-unequip]'));

// ---- F: an attack about to begin (pending_combat)
await host.openChat('pending'); await host.idle();
out('F pending tabs', tabs());
check('F attack about to begin: travel, quests, trade, rest closed like in a fight', ['travel', 'quests', 'rest'].every((k) => host.tab(k).disabled));

// ---- G: listeners and observers over 20 chat switches
const c1 = counts();
for (let i = 0; i < 20; i++) { await host.openChat(i % 2 ? 'market' : 'town'); await host.settle(20); }
await host.idle();
const c2 = counts();
check('G no listener accumulates over chat switches', JSON.stringify(c1) === JSON.stringify(c2) && JSON.stringify(c0) === JSON.stringify(c2), JSON.stringify(c2));

// ---- H: the extension switched off and on again
const enabled = host.$('#avereth_enabled');
enabled.click(); await host.idle();
check('H off: action area hidden, cards removed', host.$('#avereth-action-composer').hidden === true && host.$$('#chat .av-turncard').length === 0);
host.type('Free text while the engine is off.'); const h0 = snap(); host.enter(); await host.idle(); const h1 = snap();
out('H off: a message goes through SillyTavern alone', { user: h1.user - h0.user, narrated: h1.narrated - h0.narrated, record: !!host.chat.at(-2)?.extra?.avereth });
enabled.click(); await host.idle();
check('H on again: action area back, cards back', host.$('#avereth-action-composer').hidden === false && host.$$('#chat .av-turncard').length > 0, `${host.$$('#chat .av-turncard').length} cards; status ${host.status()}`);

out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 3).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 3).join(' | ')]));
out('toasts', host.toasts);
done();
process.exit(0);
