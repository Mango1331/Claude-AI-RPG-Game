// One local, pre-rendered bank. Only a user gesture can open this output.
// Play at the visual beat or drop the cue. Loading and resume never queue audio.
import { preference, remember } from './preferences.js';
import { bank } from './sfx-bank.js';

const clamp = (n, min, max, fallback) => Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;

// One accent per result plate, even when e.g. three levels and gold arrive together.
// This consumes the already filtered reward model, never raw inventory or threats.
export function rewardCue(m) {
    if (!m) return null;
    if (m.dungeon || (m.victory && m.boss)) return 'boss';
    if (m.special) return 'reward';
    if (m.levels?.length || m.rank) return 'level';
    if (m.learned?.length) return 'learn';
    if (m.victory) return 'victory';
    if (m.completed) return 'complete';
    if (m.accepted) return 'quest';
    if (m.guild || m.registered) return 'register';
    if (m.gold) return m.gold > 0 ? 'gain' : 'pay';
    if (m.transfer || m.received || m.items?.length) return 'give';
    return null;
}

export function createStageSfx(env = globalThis) {
    let volume = clamp(preference('sfxVolume', 45), 0, 100, 45);
    let muted = preference('sfxMuted', false);
    let output, master, buffer, loading;
    let scene = new Set();
    const voices = new Set();
    const last = new Map();
    const level = () => muted ? 0 : (volume / 100) ** 1.5;

    function silence() {
        for (const voice of voices) {
            voice.onended = null;
            voice.disconnect();
            try { voice.stop(); } catch { /* Already ended. */ }
        }
        voices.clear();
    }

    function stop() {
        scene = new Set();
        last.clear();
        silence();
    }

    function update() {
        if (!level()) silence();
        if (master) master.gain.setTargetAtTime(level(), output.currentTime, .008);
    }

    function hidden() {
        if (env.document?.hidden) silence();
    }

    async function readBank(context) {
        const response = await env.fetch(new URL('./sfx.wav', import.meta.url));
        if (!response.ok) return false;
        const decoded = await context.decodeAudioData(await response.arrayBuffer());
        if (output !== context) return false;
        buffer = decoded;
        return true;
    }

    async function unlock() {
        if (!level()) return false;
        try {
            if (!output) {
                const Audio = env.AudioContext || env.webkitAudioContext;
                if (!Audio) return false;
                output = new Audio();
                master = output.createGain();
                master.gain.value = level();
                master.connect(output.destination);
                output.onstatechange = () => { if (output?.state !== 'running') silence(); };
                env.document?.addEventListener('visibilitychange', hidden);
                env.addEventListener?.('pagehide', stop);
            }
            const context = output;
            const resume = context.state === 'running' ? null : context.resume();
            if (!buffer && !loading) {
                loading = readBank(context).finally(() => { if (context === output) loading = null; });
            }
            await Promise.all([resume, loading]);
            return context === output && context.state === 'running' && !!buffer;
        } catch { return false; } // Autoplay denied, missing bank or unsupported audio.
    }

    function play(name, { gain = 1, pan = 0, key } = {}) {
        if (!Object.hasOwn(bank, name)) return false;
        if (key != null) {
            const id = name + ':' + key;
            if (scene.has(id)) return false;
            scene.add(id); // A muted, throttled or late beat is consumed too.
        }
        if (!level() || !buffer || output.state !== 'running' || env.document?.hidden) return false;
        const now = output.currentTime;
        // A simultaneous area effect has a single sound. Keep the loudest possible
        // sum below full scale, including at the top setting (3 x .32 peak).
        if (now - last.get(name) < .065) return false;
        try {
            const [offset, duration] = bank[name];
            const voice = output.createBufferSource();
            voice.buffer = buffer;
            const trim = output.createGain();
            trim.gain.value = clamp(gain, 0, 1, 1);
            voice.connect(trim);
            if (pan && output.createStereoPanner) {
                const stereo = output.createStereoPanner();
                stereo.pan.value = clamp(pan, -1, 1, 0);
                trim.connect(stereo);
                stereo.connect(master);
            } else trim.connect(master);
            if (voices.size >= 3) {
                const oldest = voices.values().next().value;
                oldest.stop();
                voices.delete(oldest);
            }
            voice.onended = () => voices.delete(voice);
            voice.start(0, offset, duration);
            voices.add(voice);
            last.set(name, now);
            return true;
        } catch { return false; }
    }

    function dispose() {
        stop();
        if (!output) return;
        env.document?.removeEventListener('visibilitychange', hidden);
        env.removeEventListener?.('pagehide', stop);
        output.onstatechange = null;
        output.close().catch(() => {});
        output = master = buffer = loading = null;
    }

    return {
        unlock, play, stop, dispose,
        scope() {
            const current = scene;
            return (name, options) => scene === current && play(name, options);
        },
        get muted() { return muted; },
        get volume() { return volume; },
        setVolume(n) {
            volume = Math.round(clamp(Number(n), 0, 100, volume));
            remember('sfxVolume', volume);
            update();
        },
        setMuted(on) {
            muted = !!on;
            remember('sfxMuted', muted);
            update();
        },
    };
}

export const stageSfx = createStageSfx();
