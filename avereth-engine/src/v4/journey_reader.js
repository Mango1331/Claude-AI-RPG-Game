// The gate and catalogue can be loaded in either order (including a UI-only entry).
// Keep the injected finder in a leaf module, independent of both import graphs.
let find = () => null;
export function useJourneyCompanion(fn) { find = fn; }
export function journeyCompanion(state) { return find(state); }
