#!/bin/bash
# PostToolUse(Edit|Write): format the edited TS/TSX file, then type-check the project.
# Exit 2 feeds tsc errors back to Claude. Never renders (too heavy per edit).
cd "$CLAUDE_PROJECT_DIR" || exit 0
file=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).tool_input.file_path||"")}catch{console.log("")}})')
case "$file" in
  *.ts|*.tsx) ;;
  *) exit 0 ;;
esac
npx --no-install prettier --write "$file" >/dev/null 2>&1
out=$(npx --no-install tsc --noEmit 2>&1) || { echo "$out" | head -30 >&2; exit 2; }
exit 0
