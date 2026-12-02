// IMM T1 (Fachplan IMM §7, §11.1; Build .283): the runtime catalog against the installation manifest (the user's IST list:
// 97 pictures, 15 music titles, 11 ambient sounds) and the lore. Unique names, every family and title in the manifest,
// pools without aliases, the shared motif keys of the six byte-equal pairs, fixed and stable places only lore ids.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const manifest = JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8'));
const lore = JSON.parse(fs.readFileSync(new URL('../../content/lore.json', import.meta.url), 'utf8'));
const byKind = (k) => manifest.files.filter((f) => f.kind === k);
const stem = (n) => n.replace(/\.[a-z0-9]+$/, '');
const VARIANTS = ['day', 'evening', 'night'];

test('T1 manifest: 123 files of the user IST list (97/15/11, 825,607,056 bytes), flat safe names, six OGG candidates over 30 MiB', () => {
    assert.equal(manifest.schema, 'avereth-media-manifest-1');
    assert.equal(manifest.files.length, 123);
    assert.deepEqual([byKind('background').length, byKind('music').length, byKind('ambient').length], [97, 15, 11]);
    assert.equal(manifest.files.reduce((n, f) => n + f.bytes, 0), 825607056);
    assert.equal(manifest.source.sha256, '3caa9f442372e8d5e1fd33ecb5a4868f467032987b9f58d0fb51c0d18afc1b0f');
    const names = manifest.files.flatMap((f) => [f.name, f.ogg].filter(Boolean));
    assert.equal(new Set(names).size, names.length, 'unique names');
    for (const n of names) assert.match(n, /^avereth_[a-z0-9_]+\.(png|wav|mp3|ogg|flac)$/, n);
    for (const f of byKind('background')) assert.match(f.name, /\.png$/);
    const ogg = manifest.files.filter((f) => f.ogg);
    assert.deepEqual(ogg.map((f) => f.name).sort(), ['avereth_ambient_forest_bavarian_forest.wav', 'avereth_ambient_rain_westpark.wav', 'avereth_ambient_river_isar_wind.wav',
        'avereth_music_road_exploration.wav', 'avereth_music_road_sunset_plains.wav', 'avereth_music_village_harvest_season.wav']);
    for (const f of ogg) assert.ok(f.bytes > manifest.ogg.min_bytes && f.ogg === `${stem(f.name)}.ogg`);
    assert.deepEqual(manifest.target_dirs, { background: 'backgrounds', music: 'assets/bgm', ambient: 'assets/ambient' });
});

test('T1 catalog: every picture of the manifest is a family variant or an alias, each exactly once; aliases are no pool variants', () => {
    const pics = new Set(byKind('background').map((f) => stem(f.name)));
    const famStems = Object.values(C.families).flatMap((f) => VARIANTS.map((v) => f[v]).filter(Boolean));
    assert.equal(new Set(famStems).size, famStems.length, 'no stem in two families or two variants');
    for (const s of famStems) assert.ok(pics.has(s), `${s} is in the manifest`);
    const aliasesInPack = Object.keys(C.aliases).filter((a) => pics.has(a));
    assert.deepEqual(aliasesInPack.sort(), ['avereth_wilderness', 'avereth_wilderness_night'], 'only the compatibility name of the wilds is in the IST');
    assert.equal(famStems.length + aliasesInPack.length, 97, 'all 97 pictures are reachable');
    assert.equal(Object.keys(C.aliases).length, 32, '30 removed historical names and the wilds');
    for (const [a, [fam, v]] of Object.entries(C.aliases)) {
        assert.ok(C.families[fam]?.[v], `${a} → ${fam}.${v}`);
        assert.ok(!famStems.includes(a), `${a} is no family variant`);
    }
    for (const [pool, fams] of Object.entries(C.pools)) {
        for (const f of fams) { assert.ok(C.families[f], `${pool}: ${f} is a family`); assert.equal(C.families[f].cat, pool); }
        assert.equal(new Set(fams).size, fams.length);
    }
    const pooled = Object.values(C.pools).flat();
    for (const [k, f] of Object.entries(C.families)) assert.equal(pooled.filter((x) => x === k).length, /^fixed_/.test(f.cat) ? 0 : 1, k);
    assert.equal(Object.keys(C.families).length, 49);
    assert.equal(Object.keys(C.pools).length, 23);
});

test('T1 catalog: the six byte-equal pairs share one motif key (cosmetic dedup assumption, no hash proof); fixed towns have day, evening and night', () => {
    const motif = (k) => C.families[k].motif;
    assert.equal(motif('interior_01'), motif('guest_room_01'));
    assert.equal(motif('interior_02'), motif('bookshop_01'));
    assert.equal(motif('road_01'), motif('forest_03'));
    assert.equal(motif('road_03'), motif('mountain_01'));
    assert.equal(motif('street_01'), motif('market_02'));
    assert.deepEqual(C.aliases.avereth_wilderness, ['forest_01', 'day']);
    // the same byte size of two day images means the same motif key, and only then
    const bytes = new Map(byKind('background').map((f) => [stem(f.name), f.bytes]));
    const fams = Object.entries(C.families);
    for (const [a, fa] of fams) for (const [b, fb] of fams) if (a < b && fa.day && fb.day) assert.equal(bytes.get(fa.day) === bytes.get(fb.day), fa.motif === fb.motif, `${a}/${b}`);
    for (const k of Object.values(C.fixed_places)) for (const v of VARIANTS) assert.ok(C.families[k][v], `${k}.${v}`);
    const evenings = Object.entries(C.families).filter(([, f]) => f.evening).map(([k]) => k).sort();
    assert.deepEqual(evenings, ['alderwatch', 'ashbridge', 'glassmere'], 'evening images: only the three fixed towns');
});

test('T1 catalog: fixed and stable places are lore ids; every title is in the manifest; pools and labels agree', () => {
    const ids = new Set();
    const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.id === 'string') ids.add(o.id); Object.values(o).forEach(walk); } };
    walk(lore);
    for (const id of [...Object.keys(C.fixed_places), ...Object.keys(C.fixed_dungeons), ...Object.keys(C.stable_places)]) assert.ok(ids.has(id), `${id} is a lore place`);
    assert.deepEqual(Object.keys(C.stable_places).sort(), ['loc.asterhall', 'loc.blackgate', 'loc.cinder_throne', 'loc.crownheart', 'loc.thornheart']);
    for (const p of Object.values(C.stable_places)) assert.ok(C.pools[p], p);
    for (const d of Object.values(C.fixed_dungeons)) { assert.ok(C.families[d.gate]); assert.ok(C.families[d.inside]); }
    const audio = new Map(manifest.files.filter((f) => f.kind !== 'background').map((f) => [f.name, f]));
    const oggs = new Set(manifest.files.map((f) => f.ogg).filter(Boolean));
    const used = new Set();
    for (const [id, t] of Object.entries(C.tracks)) {
        const original = t.files.at(-1);
        assert.ok(audio.has(original), `${id}: ${original}`);
        assert.equal(audio.get(original).kind, t.ch);
        for (const f of t.files.slice(0, -1)) assert.ok(oggs.has(f), `${id}: optional ${f} is a manifest OGG copy`);
        used.add(original);
    }
    assert.equal(used.size, 26, 'all 15 music and 11 ambient files have a title');
    for (const [ch, pools] of [['music', C.music_pools], ['ambient', C.ambient_pools]]) {
        for (const [cat, list] of Object.entries(pools)) {
            assert.ok(C.labels[ch][cat], `${ch} label ${cat}`);
            for (const id of list) { assert.equal(C.tracks[id].ch, ch); assert.equal(C.tracks[id].cat, cat); }
        }
        assert.equal(Object.values(pools).flat().length, ch === 'music' ? 15 : 11);
    }
    assert.ok(Object.isFrozen(C) && Object.isFrozen(C.families.ashbridge) && Object.isFrozen(C.pools.road));
});

test('T1 "Mediendateien prüfen": the full pack is 97/15/11 and complete; an alias or another extension counts; missing files and capitals are named', async () => {
    const { mediaReport, mediaReportText } = await import('../../src/ui/model/media_check.js');
    const full = mediaReport({ backgrounds: byKind('background').map((f) => f.name), music: byKind('music').map((f) => `assets/bgm/${f.name}`), ambient: byKind('ambient').map((f) => f.name) });
    assert.deepEqual([full.pictures.present, full.pictures.total, full.music.present, full.music.total, full.ambient.present, full.ambient.total, full.complete], [97, 97, 15, 15, 11, 11, true]);
    assert.match(mediaReportText(full), /^Bilder 97\/97, Musik 15\/15, Umgebung 11\/11\./);
    const pics = byKind('background').map((f) => f.name).filter((n) => n !== 'avereth_inn.png').map((n) => (n === 'avereth_city.png' ? 'Avereth_City.webp' : n));
    const r = mediaReport({ backgrounds: [...pics, 'avereth_inn_01.png'], music: [], ambient: [] });
    assert.equal(r.pictures.present, 97, 'the historical alias of the inn and a WebP copy count');
    assert.equal(r.complete, false);
    assert.equal(r.music.missing.length, 15);
    const text = mediaReportText(r, { 'loc.crownheart': 'Crownheart' });
    assert.match(text, /Musik 0\/15/);
    assert.match(text, /Kein eigenes Bild, allgemeines Motiv: Crownheart, asterhall/);
    assert.match(text, /Install-AverethMedia\.ps1/);
});
