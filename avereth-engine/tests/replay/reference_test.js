import test from 'node:test';

// Direct node --test and the strict profiles always include the historical comparisons.
// Keep checks of present-day semantics in ordinary tests, even in the same file.
export function referenceTest(name, check) {
    if (process.env.AVERETH_REPLAY_SCOPE !== 'current') test('Historical reference · ' + name, check);
}
