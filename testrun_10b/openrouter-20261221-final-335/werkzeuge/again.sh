set -eu
cd /workspace/fpass
export AVERETH_ST_DIR=/workspace/we/$1/st/SillyTavern AVERETH_ST_PORT=$2
shift 2
unset OPENROUTER_API_KEY
node staged.mjs "$@"
