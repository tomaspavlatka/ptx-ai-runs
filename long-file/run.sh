#!/bin/sh
# Runs the prompt on a fresh copy of repo/ and saves the log as run-<number>.jsonl. Usage: ./run.sh 1
set -e
cd "$(dirname "$0")"
number=${1:?Usage: ./run.sh 1}
log="$PWD/run-$number.jsonl"
if [ -e "$log" ]; then
  echo "$log exists already, use another number"
  exit 1
fi
# Outside this repository, so that Claude Code cannot see make.ts, which names the wrong function.
work=$(mktemp -d)
cp repo/prices.ts "$work"
cd "$work"
git init -q
claude -p "Review prices.ts. Does every function do what its comment says? Do not change any files." \
  --model "${MODEL:-claude-opus-5-5}" \
  --safe-mode \
  --permission-mode manual \
  --output-format stream-json \
  --verbose < /dev/null > "$log"
echo "Saved $log"
