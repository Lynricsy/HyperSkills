# Finishing a branch

Verified against: git 2.98.0

## Contents

- [Order of operations](#order-of-operations)
- [Verify before integrating](#verify-before-integrating)
- [Establish the base](#establish-the-base)
- [Present the integration choice](#present-the-integration-choice)
- [Merging locally](#merging-locally)
- [Has it landed?](#has-it-landed)
- [Deleting the branch](#deleting-the-branch)
- [Cleaning up the worktree](#cleaning-up-the-worktree)
- [Pruning remote-tracking refs](#pruning-remote-tracking-refs)
- [Discarding work](#discarding-work)

## Order of operations

Cleanup happens last, and only after the work is demonstrably somewhere else. Every step below is
ordered so that nothing is deleted while it is still the only copy.

```
tests green -> base confirmed -> integration chosen -> integrated & re-verified
            -> worktree removed -> branch deleted -> tracking refs pruned
```

## Verify before integrating

Run the project's full suite on the tree that is about to be integrated. A green run from earlier
in the session proves something about a tree that no longer exists.

If it fails, report the failures and stop. The integration menu comes after a green suite, not
alongside it — and "probably flaky" is a claim that needs the second run to back it.

## Establish the base

The base is whatever this work forked from, which is not always the default branch. It is usually
named in the branch's upstream, the plan, or the conversation:

```bash
git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}'   # fails if none is set
git merge-base HEAD origin/<candidate>
git log --oneline --left-right --boundary HEAD...origin/<candidate>
```

Confirm it before merging. Merging into the wrong base is expensive to undo and, once pushed, is
not undoable at all without a rewrite.

## Present the integration choice

Integration is the user's decision, not an inference from "the work looks done". Offer exactly:

1. Merge back into `<base>` locally.
2. Push the branch and open a pull request (the mechanics of that belong to the `github` skill).
3. Keep the branch as it is.

On a detached HEAD in an externally managed workspace, option 1 is not available — there is no
branch to merge — so offer the push (`git push origin HEAD:refs/heads/<name>`) and the keep-as-is.

Discarding the work is not on this menu. It happens only in response to an explicit request; see
the last section.

## Merging locally

```bash
main_root=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$main_root"                       # worktree removal later must run from outside it
git switch <base>
git merge --ff-only origin/<base>     # fail loudly rather than invent a merge
git merge <branch>
<project tests>                       # on the merged result, not on the branch
```

A failure on the merged result stops everything: nothing has been pushed, the merge is local and
recoverable with `git reset --hard ORIG_HEAD`, and the branch and worktree stay where they are
while you investigate.

Capture the worktree path *before* changing directory — `git rev-parse --show-toplevel` answers
differently once you have moved.

## Has it landed?

Before deleting anything, establish that the work exists somewhere else. Ancestry is not the only
way work lands, and `git branch --merged` only understands ancestry:

```bash
git branch --merged <base>            # ancestors of base, including branches with no commits yet
git cherry -v <base> <branch>         # '-' matching patch ID, '+' no matching patch ID
git diff --stat <base> <branch>       # empty => the trees agree, whatever the history says
git log --oneline <base>..<branch>    # what is still unique to the branch
```

A branch created for work that has not started is an ancestor of the base too, so
`git branch --merged` offers it for deletion while an agent is still using it. Its reflog tells the
two apart: `git reflog show <branch>` has only the `branch: Created from` entry.

A squash of several commits can leave every individual patch marked `+`. Conflict edits can
change the patch ID too. Conversely, `-` ignores whitespace, including significant indentation.
It can also refer to a change that was later reverted. Compare the final file contents with
`git diff <base> <branch> -- <paths>` and inspect any differences against the intended behavior.

Check whether a tracking branch has disappeared:

```bash
git fetch --prune
git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads   # look for [gone]
```

`[gone]` only establishes that the tracked ref is missing locally. Confirm where the work
landed before removing any local copy.

## Deleting the branch

```bash
git branch -d <branch>     # checks the upstream if available, otherwise HEAD
git branch -D <branch>     # unconditional
```

A branch can be fully pushed to its own upstream and still contain work missing from `main`.
Check the intended base explicitly. If `-d` refuses, preserve the branch until the user
authorizes deletion and you can show where its work survives.

`git branch -D` deletes the branch's own reflog along with the ref. Verified:

```
$ git branch -D doomed
Deleted branch doomed (was 1d1c007).
$ git reflog show doomed
fatal: ambiguous argument 'doomed': unknown revision or path not in the working tree.
```

Record the tip with `git rev-parse <branch>` before cleanup. If the original commits must
survive, keep a reference to them. A written SHA alone does not protect objects from pruning.

## Cleaning up the worktree

Clean up only worktrees this workflow created; anything else belongs to the host environment or
another agent and gets left alone.

```bash
cd "$main_root"                        # removal must run from outside the worktree
git worktree remove "$worktree_path"
git worktree prune                     # clears any stale registration
```

A refusal is information:

```
fatal: '<path>' contains modified or untracked files, use --force to delete it
```

Show what is at stake and let the user choose:

```bash
git -C "$worktree_path" status --porcelain -uall
```

Commit them to the branch, move them into the main checkout, or delete them — the third being
unrecoverable. `--force` on your own initiative destroys files that exist in no other place.

Order: remove the worktree **before** deleting the branch. A branch checked out in a worktree
cannot be deleted, and if the worktree directory was removed by hand the lock survives until
`git worktree prune` (verified: `error: cannot delete branch 'feat' used by worktree at ...`).
Removal deletes the worktree's HEAD reflog. Branch deletion removes the branch reflog.
If the commit survives, restore it with `git branch rescue <sha>`. Check surviving refs and
reflogs or use `git fsck --unreachable --no-reflogs` to find an unreachable tip.

## Pruning remote-tracking refs

```bash
git fetch --prune                          # drop refs/remotes/* whose remote branch is gone
git config --global fetch.prune true       # make it the default
git remote prune origin --dry-run          # see what would go, without fetching
```

Pruning is tidiness, not push safety. A stale tracking ref makes `--force-with-lease` refuse, which
is the safe outcome; once `--prune` has removed the ref for a branch deleted on the remote, the
same push succeeds and re-creates that branch (verified).

## Discarding work

Only in response to an explicit request to throw the work away. Show exactly what will be lost and
require an unambiguous confirmation before running anything:

```
This will permanently delete:
- branch <name>
- commits: <the list from git log --oneline <base>..<branch>>
- worktree at <path>, including <n> uncommitted files

Confirm by replying: discard
```

Only after confirmation, remove the worktree and run `git branch -D <branch>`. Explain that
there is no guaranteed recovery window for discarded commits. Files never recorded by Git
need a separate backup before removal.

<!-- sources: obra-finishing, obra-worktrees, parham-worktree, getsentry-commit, florian-worktree-clean, git-docs -->
