# SillyTavern-Probe (isoliert) am Handelskandidaten

Kandidat `e9929a83` (Engine 4.3.0-c.6.6.303 mit den Handelsstufen 0–2). Der Vermerk „uncommitted changes“ im Bericht betrifft nur den nicht versionierten Ausgabeordner `out/` des Vergleichs.

- SillyTavern 1.19.1 (82b64a4), Node 22.23.5, Chromium 158.0.8127.88
- Engine 4.3.0-c.6.6.303, checkout e9929a83 (uncommitted changes)
- Sandbox /tmp/avereth-st-sandbox

| Mode | Result | Checks | Failed | Page errors | Seconds |
|---|---|---|---|---|---|
| campaign_current | OK | 77/77 | – | 0 | 144 |
| stage | FAILED | 54/55 | noUnexpectedBrowserError | 1 | 69 |
| hud_matrix | OK | 98/98 | – | 0 | 565 |

**Not checked here:** natural model behaviour (the mock provider answers scripted plans and reports); personal SillyTavern profiles (never used); other SillyTavern versions than 1.19.1.

## Vergleich auf dem Ausgangsbuild KI-5 (`996833b8`), nur Modus stage

- SillyTavern 1.19.1 (82b64a4), Node 22.23.5, Chromium 158.0.8127.88
- Engine 4.3.0-c.6.6.303, checkout 996833b8
- Sandbox /tmp/avereth-st-sandbox

| Mode | Result | Checks | Failed | Page errors | Seconds |
|---|---|---|---|---|---|
| stage | FAILED | 54/55 | noUnexpectedBrowserError | 1 | 69 |

**Not checked here:** natural model behaviour (the mock provider answers scripted plans and reports); personal SillyTavern profiles (never used); other SillyTavern versions than 1.19.1.
