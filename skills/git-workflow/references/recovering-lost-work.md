# Recovering lost work

Verified against: git 2.98.0

## Contents

- [What is recoverable and what is not](#what-is-recoverable-and-what-is-not)
- [First move: the reflog](#first-move-the-reflog)
- [When gc has already run](#when-gc-has-already-run)
- [Reflog expiry defaults](#reflog-expiry-defaults)
- [Deleted branches](#deleted-branches)
- [Commits no reflog covers](#commits-no-reflog-covers)
- [Dropped stashes](#dropped-stashes)
- [Uncommitted work](#uncommitted-work)
- [Worktrees and lost recovery paths](#worktrees-and-lost-recovery-paths)
- [Recovery playbook by symptom](#recovery-playbook-by-symptom)

## What is recoverable and what is not

Everything that ever became a git object is recoverable until the object is pruned, and pruning
only happens when nothing — including a reflog entry — references it. The boundary is therefore
not "committed vs uncommitted" but "hashed vs never hashed".

| State | Recoverable? |
|---|---|
| committed, branch moved away | yes — reflog |
| committed, branch deleted | yes — HEAD reflog, or `fsck` |
| committed, reflog expired and gc run | no |
| stashed, then dropped | yes — `fsck --unreachable` |
| `git add`ed, then overwritten | yes — the blob exists; `fsck --unreachable` finds it |
| edited in the working tree only | **no** |

## First move: the reflog

```bash
git reflog                       # HEAD's movements in this worktree
git reflog show <branch>         # that branch's own movements
git reflog --date=iso            # with timestamps, for "yesterday"
```

Every reset, checkout, commit, rebase, merge and amend appears there. Verified after a
`git reset --hard HEAD~1`:

```
6c4bad0 HEAD@{0}: reset: moving to HEAD~1
1d634d8 HEAD@{1}: commit: three          <- the lost commit
```

Recover by naming the SHA, not the `@{n}` form, which shifts as new entries arrive:

```bash
git branch recover/three 1d634d8         # safest: a new branch, nothing else moves
git reset --hard 1d634d8                 # only if you are sure the current tip is disposable
git cherry-pick 1d634d8                  # take just that commit onto where you are
```

`ORIG_HEAD` is the one-step shortcut: rebase, merge, reset and pull all set it to the
pre-operation tip, so `git reset --hard ORIG_HEAD` undoes the most recent of those. It is
overwritten by the next such operation, so it is not a substitute for the reflog.

## When gc has already run

`git gc --prune=now` sounds final and is not. Verified: the commit orphaned by a `reset --hard`
survives `git gc --prune=now` untouched, because the reflog entry still references it. What
actually destroys it is expiring the reflog first:

```
$ git gc --prune=now
$ git cat-file -t 1d634d8
commit                                   <- STILL ALIVE

$ git reflog expire --expire=now --expire-unreachable=now --all
$ git gc --prune=now
$ git cat-file -t 1d634d8
fatal: Not a valid object name           <- GONE for good
```

So "I already ran gc" is not a reason to stop looking. Two corollaries:

- `git fsck --unreachable` reports *nothing* while the reflog still holds the commit, because a
  reflog entry counts as reachable. Pass `--no-reflogs` to see what would die if the reflog were
  expired.
- Never suggest `git reflog expire --expire-unreachable=now --all` as a cleanup step while a
  recovery is still open. It is the one command that turns a recoverable loss into a permanent one.

## Reflog expiry defaults

Nothing is set in a default install; these are git's built-in values:

| Setting | Default | Applies to |
|---|---|---|
| `gc.reflogExpire` | 90 days | entries for commits still reachable |
| `gc.reflogExpireUnreachable` | 30 days | entries for commits nothing else reaches |

`git gc` expires reflog entries before pruning. The 30-day default concerns entries that
still exist. Once a reflog is deleted, its expiry setting offers no protection. Other refs,
surviving reflogs and pruning policy determine how long the object remains available.

Reflogs are off by default in bare repositories (`core.logAllRefUpdates`), which is why a
force-push to a bare remote has no reflog on the server side to recover from. Recovery in that
case comes from someone's clone.

## Deleted branches

`git branch -D` removes the branch's own reflog file along with the ref. Verified:

```
$ git branch -D doomed
Deleted branch doomed (was 1d1c007).
$ git reflog show doomed
fatal: ambiguous argument 'doomed': unknown revision or path not in the working tree.
$ git reflog                              # HEAD's reflog still has it
1d1c007 HEAD@{1}: commit: work on doomed
$ git branch doomed 1d1c007               # recovered
```

Check the HEAD reflog in the original worktree if available, then other surviving refs and
reflogs. If the commit is unreachable and its SHA unknown, search the object database.

## Commits no reflog covers

```bash
git fsck --unreachable --no-reflogs
git fsck --lost-found            # additionally writes them under .git/lost-found/
```

`--no-reflogs` is the important half: without it, reflog-held objects are reachable and the output
is misleadingly empty. Inspect candidates before adopting them:

```bash
git log --oneline --reflog --not --all              # still in a reflog but on no ref
git show --stat <candidate-sha>
git branch recover/<slug> <candidate-sha>
```

`fsck` output is unordered and includes trees and blobs. Filter to commits, then read each one's
subject and stat; a repository with a long history can have dozens of unreachable commits from
ordinary rebases, and most of them are not what you want.

## Dropped stashes

`git stash drop` unlinks the entry but leaves the commits. They appear in no reflog, so only `fsck`
finds them. One stash leaves at least two unreachable commits: the stash itself, a merge with the
subject `WIP on <branch>` (or `On <branch>: <message>`), and its `index on <branch>` parent.
Applying the parent fails with `is not a stash-like commit`, so list the merges only:

```bash
git fsck --unreachable --no-reflogs | awk '$2 == "commit" { print $3 }' |
  xargs -r git log --no-walk --merges --format='%H %ci %s'
git stash show -p <sha>       # check the content first
git stash apply <sha>
```

`git stash apply <sha>` works on a raw stash commit, not only on a `stash@{n}` name. A stash commit
has two or three parents (HEAD, the index state, and untracked files if `-u` was used), so
`git show --stat <sha>` under-reports it; `git stash show -p <sha>` shows the change properly.

## Uncommitted work

This is the one git cannot help with. Verified:

```
$ echo "hours of uncommitted work" > f
$ git checkout -- f
$ cat f
committed                                 <- the edit is gone
$ git fsck --unreachable --no-reflogs
                                          <- nothing; it was never an object
```

`git checkout -- <path>`, `git restore <path>`, `git reset --hard`, `git clean -fd`, `git stash`
followed by a bad `pop`, and a `git checkout` that overwrites — all discard working-tree state that
no object records.

But a single `git add` is enough to make it survivable, because staging hashes the content:

```
$ git add f && git rev-parse :f
cdb2c0fa8c14521e29cbac55de94f25fceb1ea54
$ git restore --source=HEAD --staged --worktree f     # the edit is "lost"
$ git cat-file -p cdb2c0fa8c14521e29cbac55de94f25fceb1ea54
work again                                             <- still there
```

So: before running anything destructive against a dirty tree, `git add -A` or
`git stash push -u` first. And on an IDE or editor with local history, say so — that is often the
only remaining copy.

## Worktrees and lost recovery paths

A linked worktree has its own reflog, stored in its administrative directory. Remove the worktree
and that reflog is deleted with it. Verified: after removing a worktree and then deleting its
branch, expiring reflogs and running `gc --prune=now`, the commit is unrecoverable — there was
never a HEAD reflog entry for it in the main checkout.

Record the SHA before cleanup. Remove the linked worktree before deleting its checked-out
branch. Even after both reflogs disappear, `git branch rescue <sha>` can anchor a surviving
commit. With no known SHA, inspect `git fsck --unreachable --no-reflogs` candidates before
garbage collection. Once pruned, the object must come from another copy.

## Recovery playbook by symptom

| Symptom | First command |
|---|---|
| "I reset --hard and lost a commit" | `git reflog` |
| "My rebase ate commits" | `git reflog`, then `git range-diff <upstream> <old-tip> HEAD` |
| "I force-pushed over someone's work" | their clone's `git reflog`; or `git fsck` on the remote if you can reach it |
| "I deleted the branch" | `git reflog` (HEAD), then `git branch <name> <sha>` |
| "I dropped a stash" | `git fsck --unreachable`, then `git stash apply <sha>` |
| "I amended and lost the old message" | `git reflog`, then `git show <old-sha>` |
| "A merge went wrong and completed" | `git reset --hard ORIG_HEAD` |
| "I lost uncommitted edits" | nothing in git; check the editor's local history |

<!-- sources: addyosmani-git, mattpocock-guardrails, obra-finishing, git-docs -->
