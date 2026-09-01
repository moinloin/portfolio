#!/bin/sh
# PostToolUse hook: format files edited by Claude with Prettier.
# CI runs `prettier --check .`, so unformatted files fail the pipeline.
file=$(jq -r '.tool_input.file_path // empty')
[ -n "$file" ] || exit 0

case "$file" in
	*.ts | *.js | *.mjs | *.svelte | *.scss | *.css | *.json | *.md | *.yml | *.yaml | *.html)
		cd "$CLAUDE_PROJECT_DIR" && npx prettier --write --ignore-unknown "$file" >/dev/null 2>&1 || true
		;;
esac
exit 0
