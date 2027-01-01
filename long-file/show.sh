#!/bin/sh
# Prints who did what in a run saved with --output-format stream-json. Usage: ./show.sh run.jsonl
jq -r '
  if .type == "system" and .subtype == "init" then
    "VERSION  \(.claude_code_version)  \(.model)"
  elif .type == "assistant" then
    .message.content[]
    | if .type == "tool_use" then "MODEL    \(.name) \(.input | tojson)"
      elif .type == "text" then "MODEL    \(.text)"
      else empty end
  elif .type == "user" then
    .message.content | arrays | .[] | select(.type == "tool_result")
    | (.content | if type == "array" then map(.text // "") | join(" ") else tostring end) as $text
    | "HARNESS  \(if .is_error then "refused or failed: " else "" end)\($text | gsub("\n"; " ") | .[0:100])"
  elif .type == "result" then
    "TIME     \(.duration_ms / 1000 | round) seconds"
  else empty end' "$1"
