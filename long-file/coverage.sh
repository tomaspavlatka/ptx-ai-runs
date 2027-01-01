#!/bin/sh
# Prints which lines of a file the harness sent to the model, in a run saved with --output-format stream-json.
# Counts only the Read tool. Every other tool is listed, because its output can hold lines of the file too.
# Usage: ./coverage.sh run.jsonl prices.ts
jq -rs --arg file "$2" '
  [.[] | select(.type == "user") | .tool_use_result | objects | .file? | objects
    | select(.filePath == $file or (.filePath | endswith("/" + $file)))
    | {from: .startLine, to: (.startLine + .numLines - 1), total: .totalLines}] as $reads
  | (reduce ($reads | sort_by(.from) | .[]) as $read ({seen: 0, last: 0};
      ([$read.from, .last + 1] | max) as $from
      | if $read.to >= $from then {seen: (.seen + $read.to - $from + 1), last: $read.to} else . end)) as $sum
  | ($reads[] | "READ     lines \(.from) to \(.to) of \(.total)"),
    (if $reads == [] then "READ     nothing"
     else "TOTAL    \($sum.seen) of \($reads[0].total) lines, \($sum.seen * 100 / $reads[0].total | floor)%" end),
    (.[] | select(.type == "assistant") | .message.content[] | select(.type == "tool_use" and .name != "Read")
      | "OTHER    \(.name) \(.input | tojson | .[0:160])")' "$1"
