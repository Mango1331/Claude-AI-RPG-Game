'use strict';
// Each row shares a phase origin. In the distance the Canvas LOD driver
// pre-composes up to five lookalikes and advances them in lockstep.
const by = id => document.getElementById(id);
const presets = {
    2:[1, 268, 0], 10:[2, 158, 108], 30:[3, 106, 73],
    100:[5, 58, 39], 300:[10, 39, 26], 600:[15, 29, 19.5]
};
const list = Array.from({length:1024}, () => ({}));
let count = 100, zoom = 1, mode = 'canvas', output;
let n, visible, draws;
function project(t) {
    const [rows, height, pitch] = presets[count];
    const size = height * zoom, scale = size / 160;
    const reduce = mode === 'lod' && size < 60;
    const p = t / 1480;
    n = visible = 0;
    function put(x, y, tile, scale, rank = 1, step = 0) {
        const a = x + step * (rank - 1), radius = Math.abs(scale) * 176;
        if (Math.max(a,x) < -radius || Math.min(a,x) > W + radius || y < -radius || y > H + 208 * Math.abs(scale)) return;
        const item = list[n++];
        item.x = x; item.y = y; item.tile = tile;
        item.scale = scale; item.rank = rank; item.pitch = step;
        if (tile !== BOLT) visible += rank;
    }
    // Keep effect slots after every actor, so a new bolt never shifts the SVG pool.
    for (let r = 0; r < rows * 2; r++) {
        const effects = r >= rows, row = r % rows;
        const cols = Math.floor(count / 2 / rows) + (row < count / 2 % rows ? 1 : 0);
        const f = rows === 1 ? .5 : row / (rows - 1);
        const y = 375 + ((rows === 1 ? 64 : (f - .5) * 230) + (count === 10 ? -14 : 0)) * zoom;
        const phase = (p + row * .216) % 1;
        const gap = count === 2 ? 280 : count === 10 ? 152 : 88;
        const front = (gap + (1 - f) * (count === 2 ? 0 : 20)) * zoom;
        if (!effects) for (const dir of [1,-1]) {
            for (let c = 0; c < cols; c += reduce ? 5 : 1) {
                const team = dir === 1 ? 0 : 2;
                const model = team + ((Math.floor(c / 5) + r) % 2);
                const beat = (phase + (reduce ? 0 : c * .063) + (dir === 1 ? 0 : .38)) % 1;
                const tile = model * PHASES + (reduce ? 4 * Math.floor(beat * 5) : Math.floor(beat * PHASES));
                const rank = reduce ? Math.min(cols - c, 5) : 1;
                const x = W/2 - dir * (front + pitch * zoom * (c + rank - 1));
                put(x, y, tile, dir * scale, rank, dir * pitch * zoom);
            }
        }
        // Identical decorative bolts and tails in all four renderers.
        if (effects && row % 2 === 0 && phase > .47 && phase < .88) {
            const u = (phase - .47) / .41;
            const x = W/2 - front + 54 * scale + (2 * front - 54 * scale) * u;
            put(x, y - size * (.36 + .12 * Math.sin(Math.PI * u)), BOLT, scale * (.54 + .22 * Math.sin(Math.PI * u)));
        }
    }
}

let time = 0, last = null, handle = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let sampleStart, samples;
function paint() {
    project(time);
    draws = output.draw(list, n);
}
function tick(now) {
    handle = 0;
    if (!output || paused || document.hidden) return;
    if (last !== null) time += now - last;
    last = now;
    paint();
    if (!sampleStart) { sampleStart = now; samples = 0; }
    else samples++;
    if (now - sampleStart >= 600) {
        by('fps').textContent = (1000 * samples / (now - sampleStart)).toFixed(1);
        sampleStart = null;
        readout();
    }
    handle = requestAnimationFrame(tick);
}
function readout() {
    by('visible').textContent = visible;
    by('draws').textContent = draws;
    by('unit').textContent = mode === 'svg' ? 'SVG-Gruppen' : ['gl', 'pixi'].includes(mode) ? 'GL-Aufrufe' : 'Bildaufrufe';
    by('play').textContent = paused ? 'Abspielen' : 'Anhalten';
    by('magnify').textContent = Math.round(100 * zoom) + ' %';
    by('detail').textContent = mode === 'lod' && presets[count][1] * zoom < 60 ? 'Blöcke · 5 Posen' : 'Einzeln · 20 Posen';
}
function resume() {
    cancelAnimationFrame(handle);
    last = sampleStart = null;
    by('fps').textContent = '–';
    if (output && !document.hidden) {
        paint(); readout();
        if (!paused) handle = requestAnimationFrame(tick);
    }
}
async function setDriver(value) {
    by('mode').disabled = true;
    by('hint').textContent = 'Bühne wird vorbereitet …';
    cancelAnimationFrame(handle);
    output?.dispose?.();
    output = null;
    by('field').replaceChildren();
    try {
        mode = value;
        output = await drivers[value]();
        by('field').replaceChildren(output.el);
        by('mode').value = value;
        by('hint').textContent = '';
        resume();
    } finally { by('mode').disabled = false; }
}
function select(number) {
    count = Number(number);
    by('zoom').max = count === 2 ? 1.4 : 3;
    zoom = Number(by('zoom').value);
    for (const b of document.querySelectorAll('[data-n]')) b.setAttribute('aria-pressed', Number(b.dataset.n) === count);
    resume();
}
function magnify(value) {
    zoom = Number(value);
    by('zoom').value = zoom;
    resume();
}
function error(e) { by('hint').textContent = e.message; }
by('mode').onchange = e => setDriver(e.target.value).catch(error);
by('zoom').oninput = e => magnify(e.target.value);
by('play').onclick = () => { paused = !paused; resume(); };
by('step').onclick = () => { paused = true; time += 1480 / PHASES; resume(); };
for (const b of document.querySelectorAll('[data-n]')) b.onclick = () => select(b.dataset.n);
document.addEventListener('visibilitychange', resume);

const params = new URLSearchParams(location.search);
if (params.has('probe')) paused = true;
select(Object.hasOwn(presets, params.get('n')) ? params.get('n') : 100);
const backend = params.get('driver');
const ready = setDriver(Object.hasOwn(drivers, backend) ? backend : 'canvas');
ready.catch(error);
if (params.has('probe')) window.probe = {
    ready, select, magnify,
    sample(ms) { time = ms; paint(); },
    stats() { return { visible, draws }; }
};
