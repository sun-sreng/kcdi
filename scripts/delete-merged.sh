#!/usr/bin/env bash

# Deletes local and remote branches already merged into the base branch.
#
# bash ./scripts/delete-merged.sh          # default base = main
# bash ./scripts/delete-merged.sh develop  # custom base

set -euo pipefail

BASE_BRANCH="${1:-main}"
PROTECTED="^(${BASE_BRANCH}|main|master|develop)$"

git checkout "$BASE_BRANCH"
git pull --ff-only
git fetch --prune origin
git worktree prune # drop entries whose folders are already gone

# A branch checked out in another worktree can't be deleted until that worktree
# is removed (`git branch` marks those with "+", so parse refs instead).
worktree_branches="$(git worktree list --porcelain | sed -n 's|^branch refs/heads/||p')"

while read -r branch; do
  [[ -z "$branch" || "$branch" =~ $PROTECTED ]] && continue

  if git show-ref --verify --quiet "refs/remotes/origin/$branch"; then
    echo "🗑 Deleting remote branch: $branch"
    git push origin --delete "$branch"
  fi

  if grep -Fxq -- "$branch" <<<"$worktree_branches"; then
    worktree_path="$(git worktree list --porcelain | awk -v ref="branch refs/heads/$branch" '
      /^worktree / { path = substr($0, 10) }
      $0 == ref    { print path }')"
    # Keep a worktree with real changes. The inlang cache is generated: inlang writes
    # its own .gitignore for it at runtime, which fresh worktrees may not have yet.
    changes="$(git -C "$worktree_path" status --porcelain | grep -v 'project\.inlang/cache/' || true)"
    if [[ -n "$changes" ]]; then
      echo "⏭ Keeping worktree $worktree_path and local branch $branch: it has changes"
      echo "$changes" | sed 's/^/   /'
      continue
    fi

    echo "🗑 Removing worktree: $worktree_path"
    git worktree remove --force "$worktree_path"
  fi

  echo "🗑 Deleting local branch: $branch"
  git branch -d "$branch"
done < <(git for-each-ref --format='%(refname:short)' --merged "$BASE_BRANCH" refs/heads/)
