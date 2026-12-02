// Fachplan IMM §8.5 (Build .283): "Mediendateien prüfen" – the files SillyTavern lists against the runtime catalog: what
// of the pack is there, what is missing, which known capitals have no picture of their own. Pure (the lists come from
// /api/backgrounds/all and /api/assets/get); nothing is fetched or written here.
import { MEDIA_CATALOG as C } from './media_catalog.js';

const VARIANTS = ['day', 'evening', 'night'];
const base = (f) => String(f).split('/').pop();
const stem = (f) => base(f).replace(/\.(jpg|jpeg|png|webp)$/i, '').toLowerCase();

/** The pictures, music and ambient files of the pack (canonical names) and which of them SillyTavern lists. */
export function mediaReport({ backgrounds = [], music = [], ambient = [] } = {}) {
    const have = new Set([...backgrounds].map(stem));
    const pics = [...new Set([...Object.values(C.families).flatMap((f) => VARIANTS.map((v) => f[v]).filter(Boolean)), ...C.pack_extra])];
    const aliasOk = (st) => { const a = Object.entries(C.aliases).filter(([, [fam, v]]) => C.families[fam][v] === st).map(([k]) => k); return a.some((x) => have.has(x)); };
    const picMissing = pics.filter((st) => !have.has(st) && !aliasOk(st));
    const audio = (ch, list) => {
        const got = new Set([...list].map((f) => base(f).toLowerCase()));
        const want = Object.values(C.tracks).filter((t) => t.ch === ch).map((t) => t.files.at(-1));
        const ogg = Object.values(C.tracks).filter((t) => t.ch === ch && t.files.length > 1).map((t) => t.files[0]);
        return { total: want.length, present: want.filter((f) => got.has(f)).length, missing: want.filter((f) => !got.has(f)), ogg: ogg.filter((f) => got.has(f)).length };
    };
    const m = audio('music', music), a = audio('ambient', ambient);
    const capitals = Object.keys(C.stable_places);
    return {
        pictures: { total: pics.length, present: pics.length - picMissing.length, missing: picMissing.map((x) => `${x}.png`) },
        music: m, ambient: a,
        capitals_without_image: capitals,
        complete: !picMissing.length && !m.missing.length && !a.missing.length,
    };
}

/** The report as the settings show it (German, short). */
export function mediaReportText(r, names = {}) {
    const caps = r.capitals_without_image.map((id) => names[id] || id.replace(/^loc\./, '')).join(', ');
    const lines = [`Bilder ${r.pictures.present}/${r.pictures.total}, Musik ${r.music.present}/${r.music.total}, Umgebung ${r.ambient.present}/${r.ambient.total}${r.music.ogg + r.ambient.ogg ? ` (OGG-Kopien: ${r.music.ogg + r.ambient.ogg})` : ''}.`];
    const miss = [...r.pictures.missing, ...r.music.missing, ...r.ambient.missing];
    if (miss.length) lines.push(`Fehlt (${miss.length}): ${miss.slice(0, 12).join(', ')}${miss.length > 12 ? ' …' : ''}`);
    lines.push(`Kein eigenes Bild, allgemeines Motiv: ${caps}.`);
    if (!r.complete) lines.push('Installation: im Engine-Ordner tools\\media\\Install-AverethMedia.ps1 (Vorschau, dann -Ausfuehren); danach Chat neu öffnen und erneut prüfen.');
    return lines.join('\n');
}
