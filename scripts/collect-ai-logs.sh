#!/usr/bin/env bash
# Collect common AI export files into ai-logs/ (non-destructive)
set -euo pipefail
mkdir -p ai-logs

echo "Collecting Claude files (if present)..."
CLAUDE_DIR="$HOME/.claude/projects"
if [ -d "$CLAUDE_DIR" ]; then
  find "$CLAUDE_DIR" -maxdepth 2 -type f \( -name "*.md" -o -name "*.jsonl" -o -name "*.txt" \) -exec cp -n {} ai-logs/ \;
fi

echo "Moving latest Cursor export from Downloads (if any)..."
shopt -s nullglob
for f in "$HOME/Downloads"/cursor-export-*; do
  cp -n "$f" ai-logs/ || true
done

# Generic copy for Cascade / Codeium manual exports that may be placed in Downloads
for pattern in "*codeium*" "*cascade*" "*windsurf*"; do
  for f in "$HOME/Downloads"/*$pattern*; do
    cp -n "$f" ai-logs/ || true
  done
done

echo "Done. Files in ai-logs/:"
ls -la ai-logs || true

echo "Reminder: review and sanitize files in ai-logs/ before committing (remove secrets)."
