// Patch 7.2A: the extension's settings as SillyTavern saved them, brought to this build. Settings saved before
// 4.3.0-c.6.6.21 carry no settingsRev: their planner value stays, unchanged, as legacyPlanner, the path of the campaigns
// started before (they carry no path of their own: src/v4/runtime.js campaignPath), so no running game changes its
// path; the planner setting itself becomes the new default for new campaigns, V4-C. Pure: index.js stores the result.
export const SETTINGS_REV = 2;

/**
 * Kampfregie (Fachplan 12, P1): the combat modes a player chooses in the settings. The director's table has more rows
 * (src/v4/combat_director.js VOICES: hybrid, hybrid_strict, commentary), read by tests and the replay only.
 */
export const PLAYER_MODES = Object.freeze(['adaptive', 'narrated', 'mechanical']);
/**
 * Kampfregie (P2, P3): the default combat mode and its revision. A saved choice made under another revision, or a value
 * outside PLAYER_MODES, takes this default once; the player's choice after it stays. A fallback for running installs is
 * one line: a new revision with its mode (e.g. {mode: 'narrated', rev: <next>}).
 */
// .303 (N2 a): adaptive is the default from this build on; rev 2 moves every saved choice to it once
export const COMBAT_DEFAULT = Object.freeze({ mode: 'adaptive', rev: 2 });

/**
 * @param {object|undefined} saved what SillyTavern holds (extensionSettings.avereth), or nothing on a fresh install
 * @param {object} defaults index.js DEFAULTS
 * @returns {object} the settings to use and store
 */
export function migrateSettings(saved, defaults) {
    const s = saved && !saved.settingsRev ? { ...saved, legacyPlanner: !!saved.planner, planner: true, settingsRev: SETTINGS_REV } : saved;
    const out = { ...defaults, ...(s || {}) };
    // Kampfregie (P2): a combat mode saved under another default revision (COMBAT_DEFAULT.rev), or one outside the player's
    // modes (an experiment build's), takes the current default once: a fallback reaches saved settings too. Only where the
    // host's defaults carry the mode (index.js DEFAULTS)
    if ('combatNarration' in defaults && (s?.combatNarrationRev !== COMBAT_DEFAULT.rev || !PLAYER_MODES.includes(out.combatNarration))) {
        Object.assign(out, { combatNarration: COMBAT_DEFAULT.mode, combatNarrationRev: COMBAT_DEFAULT.rev });
    }
    return out;
}
