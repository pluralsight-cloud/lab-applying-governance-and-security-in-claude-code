#!/bin/bash
# PreToolUse hook: ask before a commit on main, allow on feature branches.
# The current branch is context the command text never carries, which is
# exactly what a permission pattern rule cannot check.
branch=$(git rev-parse --abbrev-ref HEAD 2>/dev/null)

if [ "$branch" = "main" ] || [ "$branch" = "master" ]; then
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"Commit is on %s. Approve to commit to a protected branch."}}' "$branch"
else
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"allow","permissionDecisionReason":"Commit is on feature branch %s."}}' "$branch"
fi