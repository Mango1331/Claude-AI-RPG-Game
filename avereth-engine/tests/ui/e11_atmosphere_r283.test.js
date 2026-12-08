// IMM .283 rest patch after the independent GPT review (recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md on main).
// K1 – the life cycle of the atmosphere player (GPT-283-R1–R3): a choice made while a channel is muted starts nothing
// until it is unmuted, then exactly that choice once; the end, error and load events of a title still act after a resume
// (unmute, Dynamic Audio off); a change of chat or campaign invalidates paused and pending media too (no old title at its
// old place), while the player's own preferences and an explicit lock stay. K3 – the cosmetic inn of a confirmed
// innkeeper (IMM report §8.1) in tests/ui/e11_atmosphere_background.test.js and e11_atmosphere_audio_select.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL, town, street2, inn, fight, flush, rig } from './atmosphere_rig.js';
import { availableTracks } from '../../src/ui/model/audio_select.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const bgm = (R) => R.requests.filter((x) => x.includes('/bgm/'));
const soundingMusic = (R) => R.playing().filter((x) => x.src.includes('/bgm/'));
const elOf = (R, file) => R.audios.find((x) => x.src.endsWith(encodeURIComponent(file)));

test('R1 muted → next title → unmute: no request while muted, the chosen title starts once after unmuting, never stuck in "loading"', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const first = R.s().music.track;
    R.a.toggleMute('music');
    await R.clock.advance(600);
    assert.equal(R.s().music.status, 'muted');
    const n = bgm(R).length;
    R.a.next('music');
    await flush();
    await R.clock.advance(600);
    assert.equal(bgm(R).length, n, 'muted: no media is asked for');
    assert.equal(R.s().music.status, 'muted');
    const chosen = R.s().music.track;
    assert.notEqual(chosen, first, 'the choice changed while muted');
    assert.equal(R.s().music.held, 'hand');
    assert.equal(soundingMusic(R).length, 0, 'nothing sounds while muted');
    R.a.toggleMute('music');
    await flush();
    await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(R.s().music.track, chosen);
    assert.deepEqual(bgm(R).slice(n).map((x) => decodeURIComponent(x).split('/').pop()), [C.tracks[chosen].files.at(-1)], 'the chosen title exactly once');
    assert.equal(soundingMusic(R).length, 1);
    assert.equal(R.s().music.level, 1);
    R.a.destroy();
});

test('R1 a start still loading when the channel is muted leaves no "loading" behind; unmuting plays the current choice', async () => {
    const R = rig({ mode: 'defer' });
    await R.go(town);
    R.a.toggleMute('music');
    await flush();
    for (const x of R.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await R.clock.advance(1000);
    assert.equal(R.s().music.status, 'muted');
    assert.equal(soundingMusic(R).length, 0);
    R.mode = 'resolve';
    R.a.toggleMute('music');
    await flush();
    await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(soundingMusic(R).length, 1);
    R.a.destroy();
});

test('R2 after unmuting: the end of a short title goes on with the next one; a file error goes on with the next file or title', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    const t1 = R.s().music.track, el = elOf(R, R.s().music.file);
    el.duration = 3; el.currentTime = 3; // shorter than two cross-fades: only the end event goes on
    const n = bgm(R).length;
    el.onended?.();
    await flush();
    assert.equal(bgm(R).length, n + 1, 'the next title is asked for');
    assert.notEqual(R.s().music.track, t1);
    await R.clock.advance(3000);
    assert.equal(soundingMusic(R).length, 1);
    // the same after a pause: the playing file fails → the next title, the file is skipped for the session
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    const bad = R.s().music.file, m = bgm(R).length;
    elOf(R, bad).onerror?.();
    await flush();
    assert.ok(R.s().failed.includes(`music/${bad}`));
    assert.equal(bgm(R).length, m + 1);
    assert.equal(R.s().music.status, 'playing');
    R.a.destroy();
});

test('R2 after Dynamic Audio was on and off: end and error events of the resumed title act', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    R.dyn = true; await R.clock.advance(1600);
    assert.equal(R.s().music.status, 'dynamic');
    R.dyn = false; await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    const el = elOf(R, R.s().music.file), t1 = R.s().music.track, n = bgm(R).length;
    el.duration = 3; el.currentTime = 3;
    el.onended?.();
    await flush();
    assert.equal(bgm(R).length, n + 1);
    assert.notEqual(R.s().music.track, t1);
    R.a.destroy();
});

test('R3 a chat change while muted, with the same music category and a new seed: after unmuting a fresh start, not the old title at 420 gold', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    old.currentTime = 42; old.duration = 180;
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.pick('ambient', 'avereth_ambient_rain_westpark'); await flush(); // an explicit lock stays across the change
    R.a.setVolume('ambient', 22);
    const n = bgm(R).length;
    R.a.update({ situation: street2, files: ALL, campaign: 777, chatKey: 'chat-B', enabled: true });
    await flush(); await R.clock.advance(1500);
    assert.equal(R.s().music.status, 'muted', 'still muted (the preference stays)');
    assert.equal(old.src, '', 'the paused element of the old chat is emptied');
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(bgm(R).length, n + 1, 'a fresh start in the new chat');
    const now = soundingMusic(R);
    assert.equal(now.length, 1);
    assert.equal(now[0].currentTime, 0, 'not at the old place');
    assert.equal(R.s().ambient.track, 'avereth_ambient_rain_westpark', 'the lock stays');
    assert.equal(R.s().ambient.vol, 22);
    R.a.destroy();
});

test('R3 a chat change while Dynamic Audio pauses the channels: after it ends a fresh start; a play() of the old chat answering late starts nothing', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    old.currentTime = 42; old.duration = 180;
    R.dyn = true; await R.clock.advance(1600);
    assert.equal(R.s().music.status, 'dynamic');
    const n = bgm(R).length;
    R.a.update({ situation: street2, files: ALL, campaign: 778, chatKey: 'chat-C', enabled: true });
    await flush(); await R.clock.advance(1500);
    assert.equal(old.src, '');
    R.dyn = false; await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(bgm(R).length, n + 1);
    assert.equal(soundingMusic(R)[0].currentTime, 0);
    // a start of the old chat still loading when the chat changes never sounds
    const D = rig({ mode: 'defer' });
    await D.go(town);
    D.a.update({ situation: inn, files: ALL, campaign: 5, chatKey: 'chat-D', enabled: true });
    await flush();
    for (const x of D.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await D.clock.advance(4000);
    const s = D.s();
    assert.equal(s.music.cat, 'inn');
    for (const x of D.playing()) assert.ok(x.src.includes(encodeURIComponent(s.music.file)) || x.src.includes(encodeURIComponent(s.ambient.file)), x.src);
    assert.ok(!['loading'].includes(s.music.status) || D.audios.some((x) => x.pending.length));
    R.a.destroy(); D.a.destroy();
});

test('K1 late events of an emptied element (end, error, metadata after a chat change or a replaced start) act on nothing', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    const handlers = { ended: old.onended, error: old.onerror, meta: old.onloadedmetadata };
    R.a.update({ situation: inn, files: ALL, campaign: 9, chatKey: 'chat-E', enabled: true });
    await flush(); await R.clock.advance(3000);
    const before = { req: R.requests.length, failed: R.s().failed.length, track: R.s().music.track };
    // the old title's element is empty or carries the new chat's title: an old event changes nothing of the old title
    if (!old.src) { handlers.error(); handlers.ended(); handlers.meta(); }
    await flush();
    assert.equal(R.requests.length, before.req);
    assert.equal(R.s().failed.length, before.failed);
    assert.equal(R.s().music.track, before.track);
    assert.equal(R.s().music.status, 'playing');
    // a start replaced while it loads: its element's error is not the current title's
    const D = rig({ mode: 'defer' });
    await D.go(town);
    const first = D.audios.find((x) => x.pending.length && x.src.includes('/bgm/'));
    await D.go(inn); // takes over (the same or the other element)
    for (const x of D.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await D.clock.advance(3000);
    const sel = D.s().music;
    if (!first.src.includes(encodeURIComponent(sel.file))) { first.onerror?.(); await flush(); assert.equal(D.s().failed.length, 0, 'not the current title: no failure booked'); }
    assert.equal(D.s().music.status, 'playing');
    R.a.destroy(); D.a.destroy();
});

// ---------------------------------------------------------------------------------------------------------------- R6
// GPT-283-R6 (review §6.3): after the player went on by itself to another title (its end, the early cross-fade, a return
// after a fight), an unchanged refresh of the same situation named the first title of the category again: the bar, the
// lock and the next title used another title than the one that plays.
const trackOf = (file) => Object.keys(C.tracks).find((id) => C.tracks[id].files.includes(file)) || null;
const settlementTitles = () => availableTracks('music', 'settlement', ALL.music);
/** The playing music title ends (shorter than two cross-fades: its end event goes on). */
async function endTitle(R) {
    const el = elOf(R, R.s().music.file);
    el.duration = 3; el.currentTime = 3;
    el.onended();
    await flush();
    await R.clock.advance(3000);
}
/** What the bar shows and what sounds agree: one music element, its file is the shown title's. */
function agrees(R, track, what) {
    const s = R.s().music;
    assert.equal(s.track, track, `${what}: the shown title`);
    assert.equal(s.title, C.tracks[track].title, `${what}: its name`);
    assert.equal(trackOf(s.file), track, `${what}: the loaded file is the shown title's`);
    const sounding = soundingMusic(R);
    assert.equal(sounding.length, 1, `${what}: one music element sounds`);
    assert.ok(sounding[0].src.endsWith(encodeURIComponent(s.file)), `${what}: the sounding element holds that file`);
}

test('R6 the automatic end of a title, then an unchanged refresh: the shown title is the one that plays; locking keeps it; the next title goes on from it', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const first = R.s().music.track;
    await endTitle(R);
    const second = R.s().music.track;
    assert.notEqual(second, first, 'the end went on with the next title');
    const n = bgm(R).length;
    await R.go(town); // an ordinary refresh of the host with the same situation
    await R.clock.advance(1000);
    agrees(R, second, 'after the refresh');
    assert.equal(bgm(R).length, n, 'nothing restarts');
    // the lock takes the title that plays: no restart, no switch
    R.a.toggleLock('music');
    await flush();
    await R.clock.advance(1000);
    assert.equal(R.s().music.lock, second, 'the lock holds the title that plays');
    agrees(R, second, 'locked');
    assert.equal(bgm(R).length, n, 'locking the running title loads nothing');
    // unlocked again and refreshed: it goes on; the next title follows the one that plays (exactly one new start)
    R.a.toggleLock('music');
    await flush();
    await R.go(town);
    agrees(R, second, 'unlocked');
    assert.equal(bgm(R).length, n);
    const list = settlementTitles(), after = list[(list.indexOf(second) + 1) % list.length];
    assert.notEqual(after, second);
    R.a.next('music');
    await flush();
    await R.clock.advance(3000);
    agrees(R, after, 'the next title');
    assert.deepEqual(bgm(R).slice(n).map((x) => decodeURIComponent(x).split('/').pop()), [C.tracks[after].files.at(-1)], 'the next title exactly once');
    R.a.destroy();
});

test('R6 the early cross-fade into the next title and the return after a fight, each with an unchanged refresh after it', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const first = R.s().music.track;
    const el = elOf(R, R.s().music.file);
    el.duration = 60; el.currentTime = 59; // longer than two cross-fades: the cross-fade begins before the end
    await R.clock.advance(500);
    await R.clock.advance(3000);
    const second = R.s().music.track;
    assert.notEqual(second, first, 'the cross-fade went on with the next title');
    agrees(R, second, 'after the cross-fade');
    let n = bgm(R).length;
    await R.go(town);
    await R.clock.advance(500);
    agrees(R, second, 'cross-fade, then the refresh');
    assert.equal(bgm(R).length, n, 'nothing restarts');
    // a fight and back: the music returns to the title that played before it, and a refresh keeps naming it
    await R.go(fight);
    await R.clock.advance(3000);
    assert.equal(R.s().music.cat, 'combat');
    await R.go(town);
    await R.clock.advance(3000);
    agrees(R, second, 'back after the fight');
    n = bgm(R).length;
    await R.go(town);
    await R.clock.advance(500);
    agrees(R, second, 'back after the fight, then the refresh');
    assert.equal(bgm(R).length, n);
    R.a.toggleLock('music');
    await flush();
    assert.equal(R.s().music.lock, second);
    assert.equal(bgm(R).length, n, 'the lock takes the title that plays');
    R.a.destroy();
});

test('R6 muted or paused for Dynamic Audio: the paused title is shown; a title chosen meanwhile is shown waiting, nothing loads, it plays once after', async () => {
    const R = rig();
    const newFiles = (n) => bgm(R).slice(n).map((x) => decodeURIComponent(x).split('/').pop());
    await R.go(town);
    await R.clock.advance(3000);
    await endTitle(R);
    const second = R.s().music.track;
    // muted: the paused title stays the shown one, also after a refresh
    R.a.toggleMute('music');
    await R.clock.advance(600);
    await R.go(town);
    assert.equal(R.s().music.status, 'muted');
    assert.equal(R.s().music.track, second, 'muted: the paused title');
    assert.equal(trackOf(R.s().music.file), second);
    let n = bgm(R).length;
    // the next title while muted: shown and held, nothing loads; after unmuting it plays once
    R.a.next('music');
    await flush();
    await R.go(town);
    const chosen = R.s().music.track;
    assert.notEqual(chosen, second, 'the choice made while muted is shown');
    assert.equal(R.s().music.held, 'hand');
    assert.equal(R.s().music.status, 'muted');
    assert.equal(bgm(R).length, n, 'nothing loads while muted');
    assert.equal(soundingMusic(R).length, 0);
    R.a.toggleMute('music');
    await flush();
    await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    agrees(R, chosen, 'after unmuting');
    assert.deepEqual(newFiles(n), [C.tracks[chosen].files.at(-1)], 'the chosen title exactly once');
    // Dynamic Audio: the paused title is shown; unchanged, it resumes (no new request)
    n = bgm(R).length;
    R.dyn = true;
    await R.clock.advance(1600);
    assert.equal(R.s().music.status, 'dynamic');
    await R.go(town);
    assert.equal(R.s().music.track, chosen, 'Dynamic Audio: the paused title');
    R.dyn = false;
    await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    agrees(R, chosen, 'resumed after Dynamic Audio');
    assert.equal(bgm(R).length, n, 'resumed, not loaded again');
    // the next title while Dynamic Audio pauses the channel: shown, nothing loads; after it, played once
    R.dyn = true;
    await R.clock.advance(1600);
    R.a.next('music');
    await flush();
    await R.go(town);
    const chosen2 = R.s().music.track;
    assert.notEqual(chosen2, chosen, 'the choice made during Dynamic Audio is shown');
    assert.equal(R.s().music.status, 'dynamic');
    assert.equal(bgm(R).length, n, 'nothing loads during Dynamic Audio');
    R.dyn = false;
    await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    agrees(R, chosen2, 'after Dynamic Audio');
    assert.deepEqual(newFiles(n), [C.tracks[chosen2].files.at(-1)], 'the chosen title exactly once');
    R.a.destroy();
});

// ---------------------------------------------------------------------------------------------------------------- K3
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { placeTrade } from '../../src/v4/settlement.js';
import { placeClass, atmosphereSituation } from '../../src/ui/model/atmosphere.js';
import { musicCategory, ambientCategory } from '../../src/ui/model/audio_select.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const KETTLE = 'loc.ashbridge.the_copper_kettle', KEEPER = 'npc.npccopper_kettle_innkeeper';
const kettleAt = (n = 73) => foldChat(SC.s01_stadt.chat.slice(0, n)).state;

test('K3 an individually named inn with a confirmed innkeeper there: tavern picture and tavern music, inside murmur; the mechanical trade reading is unchanged', () => {
    const s = kettleAt(73);
    assert.equal(s.scene.at, KETTLE);
    assert.equal(placeTrade(s, content, KETTLE), null, 'the shared trade reading (shop search) stays as it is');
    assert.equal(placeClass(s, content, KETTLE).fn, 'inn');
    const sit = atmosphereSituation(s, content, { chat: SC.s01_stadt.chat.slice(0, 73) });
    assert.equal(musicCategory(sit).cat, 'inn');
    assert.equal(ambientCategory(sit).cat, 'interior');
    // later in the campaign the innkeeper is at the Copper Kettle while he is elsewhere: the place stays an inn
    const later = kettleAt(111);
    later.scene.at = KETTLE; later.scene.present = ['pc'];
    later.clock.minute += 1440; // a day later: the room he took there is over (a lodging makes a guest room first)
    assert.equal(later.entities[KEEPER].at, KETTLE);
    assert.equal(placeClass(later, content, KETTLE).fn, 'inn');
    // a room of it (Room 3): the inn's music by day
    later.places[`${KETTLE}.room_3`] = { id: `${KETTLE}.room_3`, name: 'Room 3', kind: 'interior', parent: KETTLE, tags: [], by: 'reply', realm: 'realm.duskreach' };
    later.scene.at = `${KETTLE}.room_3`;
    later.clock.minute = Math.floor(later.clock.minute / 1440) * 1440 + 10 * 60;
    const room = atmosphereSituation(later, content, { chat: [] });
    assert.equal(room.fn, 'guest_room');
    assert.equal(musicCategory(room).cat, 'inn');
});

test('K3 no inn without a confirmed innkeeper at that very place: elsewhere, dead, another trade, a temple or cottage name, a street, look-alike words', () => {
    const base = () => { const s = kettleAt(111); s.scene.at = KETTLE; s.scene.present = ['pc']; s.clock.minute += 1440; return s; };
    let s = base(); s.entities[KEEPER].at = 'loc.ashbridge.guild_hall';
    assert.equal(placeClass(s, content, KETTLE).fn, null, 'the innkeeper is elsewhere');
    s = base(); s.entities[KEEPER].status = 'dead';
    assert.equal(placeClass(s, content, KETTLE).fn, null, 'a dead innkeeper keeps no inn');
    for (const f of Object.values(s.facts)) if (f.s === KEEPER && f.p === 'occupation') f.until = { turn: 1, minute: 0 };
    s = base();
    for (const f of Object.values(s.facts)) if (f.s === KEEPER && f.p === 'occupation') f.o = 'innocent bystander';
    s.entities[KEEPER].descriptors = ['innkeeping-minded stranger'];
    assert.equal(placeClass(s, content, KETTLE).fn, null, 'only the words innkeeper/innkeep/tavernkeeper themselves count, no part of a word');
    // a confirmed other function of the place wins: a smithy by its trade, a temple or a cottage by its name
    const add = (id, name, kind = 'site') => { const x = base(); x.places[id] = { id, name, kind, parent: 'loc.ashbridge', tags: [], by: 'reply', realm: 'realm.duskreach' }; x.scene.at = id; x.entities[KEEPER].at = id; return x; };
    assert.equal(placeClass(add('loc.ashbridge.iron_forge', 'Iron Forge Smithy'), content, 'loc.ashbridge.iron_forge').fn, 'smith');
    assert.equal(placeClass(add('loc.ashbridge.chapel_of_dawn', 'Chapel of the Dawn'), content, 'loc.ashbridge.chapel_of_dawn').fn, 'temple');
    assert.equal(placeClass(add('loc.ashbridge.millers_cottage', "the Miller's Cottage"), content, 'loc.ashbridge.millers_cottage').fn, 'cottage');
    // the market street where the innkeeper shops: a street, never an inn
    const street = kettleAt(111);
    street.entities[KEEPER].at = street.scene.at;
    const c = placeClass(street, content, street.scene.at);
    assert.equal(c.frame, 'street');
    assert.notEqual(c.fn, 'inn');
});
