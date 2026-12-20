// The same minute boundary for combat settlement and a departure within it.
// The world clock advances only once, on settlement.
export const ROUND_SECONDS=10;
export const combatMinutes=rounds=>Math.max(1,Math.ceil(rounds*ROUND_SECONDS/60));
