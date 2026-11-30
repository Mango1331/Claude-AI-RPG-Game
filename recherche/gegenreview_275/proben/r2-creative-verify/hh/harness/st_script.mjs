// stand-in for SillyTavern's /script.js: the two things index.js reads from it
export let isChatSaving = false;
export function setChatSaving(v) { isChatSaving = !!v; }
export function cancelDebouncedChatSave() { globalThis.__stCancelDebounced = (globalThis.__stCancelDebounced || 0) + 1; }
