#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-ai-engineering-workflow-starter}"
VISIBILITY="${2:---public}"

if [ ! -d ".git" ]; then
  git init -b main
fi

git add .
git commit -m "chore: initial modular AI engineering workflow repository" || true

if command -v gh >/dev/null 2>&1; then
  gh repo create "$REPO_NAME" "$VISIBILITY" --source=. --remote=origin --push
  echo ""
  echo "Repository published! Enable 'Template repository' in GitHub Settings to reuse in 1 click."
else
  echo ""
  echo "Git repository initialized locally."
  echo "Install GitHub CLI (gh) or add your remote manually:"
  echo "  git remote add origin https://github.com/<your-username>/$REPO_NAME.git"
  echo "  git push -u origin main"
fi
