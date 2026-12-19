#!/usr/bin/env sh
# Builds the installable test package of the standalone client: the engine, content, narrator assets and the client,
# without the stage's images and audio (the client does not load them) and without any local key or save.
set -e
cd "$(dirname "$0")/../.."
build=$(node -p "require('./avereth-engine/package.json').version")
out="${1:-avereth-client-$build.zip}"
rm -f "$out"
zip -r -q "$out" avereth-engine/client avereth-engine/src avereth-engine/content avereth-engine/presets avereth-engine/lorebook \
    avereth-engine/style.css avereth-engine/package.json avereth-engine/manifest.json \
    -x '*.webp' '*.png' '*.wav' 'avereth-engine/client/local.config.json' '*/saves/*'
echo "$out ($(du -h "$out" | cut -f1))"
