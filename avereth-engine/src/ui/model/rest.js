// E6 (UI masterplan §6.6, action catalog §3.3): what the rest pane tells of the place, from the engine's own reading
// (src/v4/pulse.js pauseSafety): only the kind of place, never a chance and nothing hidden. The rest itself keeps its
// PULSE and time rules (F2); this line only explains why a rest here may be interrupted.
import { pauseSafety } from '../../v4/pulse.js';

const LINES = {
    dungeon: 'Im Dungeon: Eine Rast kann jederzeit unterbrochen werden.',
    safe: 'Unter einem Dach: Hier rastet es sich ruhig.',
    street: 'Auf der Straße: Leute kommen vorbei; eine Rast kann gestört werden.',
    exposed: 'Unter freiem Himmel: Eine Rast kann gestört werden.',
};
/** The qualitative line of this place for a rest ('' without a place). */
export function restPlaceLine(s, content) {
    if (!s?.scene?.at || !s.places?.[s.scene.at]) return '';
    return LINES[pauseSafety(s, content)] || '';
}
