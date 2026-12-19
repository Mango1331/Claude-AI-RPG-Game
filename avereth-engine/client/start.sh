#!/usr/bin/env sh
# Avereth standalone client: starts the local server (offline without a key) and opens the browser.
cd "$(dirname "$0")/.." || exit 1
exec node client/serve.mjs "$@"
