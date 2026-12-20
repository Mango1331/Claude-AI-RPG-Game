// E6 (UI masterplan §6.6, action catalog §3.3): what the rest pane tells of the place, from the engine's own reading
// (src/v4/pulse.js pauseSafety): only the kind of place, never a chance and nothing hidden. The rest itself keeps its
// PULSE and time rules (F2); this line only explains why a rest here may be interrupted.
import { pauseSafety } from '../../v4/pulse.js';
import { townExposure } from '../../v4/settlement.js';

const LINES = {
    dungeon: 'Dungeon rest may be interrupted at any time.',
    safe: 'Sheltered. Check permission for the chosen duration.',
    street: 'Passing travellers may interrupt roadside rest.',
    // .278 B1 (1C, 1D): an open place of a town, a place of a town nothing marks as a building, a sheltered camp
    open: 'Passersby may interrupt your rest.',
    unknown: 'Unsecured interior. Rest may be interrupted.',
    sheltered: 'Sheltered camp. Safe from weather, but other dangers remain.',
    exposed: 'Open sky. Rest may be interrupted.',
};
/** The qualitative line of this place for a rest ('' without a place). */
export function restPlaceLine(s, content) {
    if (!s?.scene?.at || !s.places?.[s.scene.at]) return '';
    const safety = pauseSafety(s, content);
    if (safety === 'street') {
        const town = townExposure(s, content);
        if (town === 'open') return LINES.open;
        if (town === null) return LINES.unknown;
    }
    return LINES[safety] || '';
}
