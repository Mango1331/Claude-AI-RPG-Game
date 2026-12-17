'use strict';
// Synthetic drawing only. All positions, effects and z-order come from the same
// display list. One tile is anchored at (112,208) relative to its upper left.
const W = 1024, H = 512, TW = 288, TH = 224, AX = 112, AY = 208;
const PHASES = models[0].tracks.root.length, BOLT = models.length * PHASES;
const COLS = 9, ROWS = Math.ceil((BOLT + 1) / COLS);
const ns = 'http://www.w3.org/2000/svg';
const tileX = i => i % COLS * TW, tileY = i => Math.floor(i / COLS) * TH;
const shadow = '<ellipse cx="0" cy="-1" rx="57" ry="9" fill="#14152a" opacity=".38"/>';
const light = `<radialGradient id="aether"><stop stop-color="#fffdd5"/>
    <stop offset=".18" stop-color="#7cffff" stop-opacity=".85"/>
    <stop offset="1" stop-color="#18c6ff" stop-opacity="0"/></radialGradient>`;
const bolt = `<g transform="translate(0 -36)">
    <ellipse rx="95" ry="42" fill="url(#aether)"/>
    <path d="M-104 18Q-22 -10 15 -7L36 0L17 7Q-15 0 -104 18" fill="#08cbff"/>
    <path d="M-95 11Q-17 -4 -6 -3L-2 -13L2 -4L35 0L3 3L-1 14L-5 3Z" fill="#fffedd"/>
    <path d="M-80 -9l30 2m4 22l13 -3m8 -27l13 -2" stroke="#fffedd" stroke-width="2.5"/></g>`;
const pose = body => shadow + '<g transform="translate(-64 -156.8) scale(.8)">' + body + '</g>';
function canvas(width = W, height = H) {
    return Object.assign(document.createElement('canvas'), { width, height });
}

// Bake one atlas per session from Avereth's joint tracks. Never load a remote image.
let atlasPromise;
function atlas() {
    return atlasPromise ??= (async () => {
        const sheet = canvas(COLS * TW, ROWS * TH);
        const cells = [];
        for (let i = 0; i <= BOLT; i++) {
            const m = models[Math.floor(i / PHASES)];
            const glyph = m ? pose(m.body.replace(/data-joint="(.*?)"(?: transform="([^"]*)")?/g,
                (tag, name) => m.tracks[name] ? 'transform="' + m.tracks[name][i % PHASES] + '"' : tag)) : bolt;
            cells.push(`<svg x="${tileX(i)}" y="${tileY(i)}" width="${TW}" height="${TH}">
                <g transform="translate(${AX} ${AY})">${glyph}</g></svg>`);
        }
        const image = new Image();
        const xml = `<svg xmlns="${ns}" width="${sheet.width}" height="${sheet.height}"
            stroke-linejoin="round" stroke-linecap="round"><defs>${light}</defs>${cells.join('')}</svg>`;
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
        await image.decode();
        sheet.getContext('2d').drawImage(image, 0, 0);
        return sheet;
    })();
}

function vector() {
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '<defs>' + light + '</defs>';
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const slots = [];
    function mount(i, model) {
        const group = slots[i]?.group ?? svg.appendChild(document.createElementNS(ns, 'g'));
        group.innerHTML = model ? pose(model.body) : bolt;
        const joints = [...group.querySelectorAll('[data-joint]')].flatMap(node => {
            const track = model.tracks[node.dataset.joint];
            return track ? [{node, track}] : [];
        });
        return slots[i] = {group, joints, model};
    }
    return {
        el: svg,
        draw(list, n) {
            for (let i = 0; i < n; i++) {
                const {x, y, tile, scale} = list[i];
                const model = models[Math.floor(tile / PHASES)];
                const s = slots[i] && slots[i].model === model ? slots[i] : mount(i, model);
                if (s.tile !== tile) {
                    for (const j of s.joints) j.node.setAttribute('transform', j.track[tile % PHASES]);
                    s.tile = tile;
                }
                if (s.x !== x || s.y !== y || s.scale !== scale) {
                    s.group.setAttribute('transform', `translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`);
                    Object.assign(s, {x, y, scale});
                }
            }
            while (slots.length > n) slots.pop().group.remove();
            return n;
        }
    };
}

function blit(ctx, sheet, tile, x, y, scale) {
    ctx.setTransform(scale, 0, 0, Math.abs(scale), x, y);
    ctx.drawImage(sheet, tileX(tile), tileY(tile), TW, TH, -AX, -AY, TW, TH);
}

async function bitmap(grouped) {
    const sheet = await atlas();
    const el = canvas(), ctx = el.getContext('2d');
    const cache = new Map();
    function rank(item) {
        const id = item.tile + ':' + item.rank;
        if (cache.has(id)) return cache.get(id);
        const stride = 110, resolution = .36;
        const strip = canvas(Math.ceil((TW + stride * (item.rank - 1)) * resolution), Math.ceil(TH * resolution));
        const brush = strip.getContext('2d');
        for (let i = 0; i < item.rank; i++) {
            blit(brush, sheet, item.tile, (AX + i * stride) * resolution, AY * resolution, resolution);
        }
        if (cache.size >= 64) cache.delete(cache.keys().next().value);
        cache.set(id, strip);
        return strip;
    }
    return {
        el,
        draw(list, n) {
            ctx.resetTransform();
            ctx.clearRect(0, 0, W, H);
            for (let i = 0; i < n; i++) {
                const item = list[i];
                if (!grouped || item.rank === 1) {
                    blit(ctx, sheet, item.tile, item.x, item.y, item.scale);
                } else {
                    const image = rank(item);
                    ctx.setTransform(item.pitch / 110, 0, 0, Math.abs(item.scale), item.x, item.y);
                    ctx.drawImage(image, -AX, -AY, TW + 110 * (item.rank - 1), TH);
                }
            }
            return n;
        }
    };
}

async function instanced() {
    const sheet = await atlas(), el = canvas();
    const gl = el.getContext('webgl2', {alpha:true, antialias:false});
    if (!gl) throw Error('WebGL 2 ist in diesem Browser nicht verfügbar.');
    const program = gl.createProgram();
    function attach(type, code) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, '#version 300 es\n' + code);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `
        layout(location=0) in vec4 item;
        out vec2 uv;
        void main(){
            vec2 q=vec2(gl_VertexID & 1, gl_VertexID >> 1);
            vec2 dims=vec2(${TW}, ${TH});
            vec2 p=item.xy+(q*dims-vec2(${AX}, ${AY}))*vec2(item.z,abs(item.z));
            gl_Position=vec4((p/vec2(${W}, ${H})*2.-1.)*vec2(1,-1),0,1);
            vec2 cell=vec2(mod(item.w,${COLS}.), floor(item.w/${COLS}.));
            uv=(cell+q)/vec2(${COLS},${ROWS});
        }`);
    attach(gl.FRAGMENT_SHADER, `
        precision highp float;
        in vec2 uv;
        uniform sampler2D tiles;
        out vec4 color;
        void main(){color=texture(tiles,uv);}`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const buf = gl.createBuffer(), data = new Float32Array(4 * 1024);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(0, 1);
    return {
        el,
        draw(list, n) {
            gl.clear(gl.COLOR_BUFFER_BIT);
            for (let i = 0; i < n; i++) {
                const {x, y, tile, scale} = list[i];
                data[4*i] = x; data[4*i+1] = y; data[4*i+2] = scale; data[4*i+3] = tile;
            }
            if (n) {
                gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, 4 * n);
                gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
            }
            return n ? 1 : 0;
        },
        dispose() {
            gl.deleteBuffer(buf); gl.deleteTexture(texture); gl.deleteProgram(program);
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        }
    };
}

async function pixi() {
    if (!window.PIXI) await new Promise((ok, fail) => {
        const script = document.createElement('script');
        script.onload = ok;
        script.onerror = () => fail(Error('PixiJS braucht das optionale lokale Paket aus der Anleitung. Die anderen Ansichten sind direkt verfügbar.'));
        script.src = '.local/package/dist/pixi.min.js';
        document.head.append(script);
    });
    const sheet = await atlas();
    const renderer = new PIXI.WebGLRenderer();
    await renderer.init({width:W, height:H, backgroundAlpha:0, antialias:false, resolution:1});
    const root = new PIXI.Container(), source = new PIXI.CanvasSource({resource:sheet});
    const textures = Array.from({length: BOLT + 1}, (_, i) =>
        new PIXI.Texture({source, frame:new PIXI.Rectangle(tileX(i), tileY(i), TW, TH)}));
    const pool = [];
    let draws = 0;
    for (const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']) {
        const gl = renderer.gl, original = gl[name].bind(gl);
        gl[name] = (...args) => { draws++; return original(...args); };
    }
    return {
        el: renderer.canvas,
        draw(list, n) {
            draws = 0;
            for (let i = 0; i < n; i++) {
                const {x, y, tile, scale} = list[i];
                if (!pool[i]) {
                    const sprite = root.addChild(new PIXI.Sprite(textures[tile]));
                    sprite.pivot.set(AX, AY);
                    pool.push(sprite);
                }
                const sprite = pool[i];
                sprite.visible = true;
                sprite.texture = textures[tile];
                sprite.position.set(x, y);
                sprite.scale.set(scale, Math.abs(scale));
            }
            for (let i = n; i < pool.length; i++) pool[i].visible = false;
            renderer.render(root);
            return draws;
        },
        dispose() {
            root.destroy({children:true});
            for (const texture of textures) texture.destroy();
            source.destroy();
            renderer.destroy();
        }
    };
}

const drivers = {svg:vector, canvas:() => bitmap(false), gl:instanced, pixi, lod:() => bitmap(true)};
