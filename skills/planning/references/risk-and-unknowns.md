# Risk and unknowns

## Contents

- [Classify the unknown before scheduling it](#classify-the-unknown-before-scheduling-it)
- [Front-load the one that can invalidate the plan](#front-load-the-one-that-can-invalidate-the-plan)
- [Designing an investigation step](#designing-an-investigation-step)
- [Investigations that are worth a step](#investigations-that-are-worth-a-step)
- [The risk table](#the-risk-table)
- [Assumptions as risk with a blast radius](#assumptions-as-risk-with-a-blast-radius)
- [Markers for unresolved points](#markers-for-unresolved-points)
- [Risks that are not risks](#risks-that-are-not-risks)

## Classify the unknown before scheduling it

Unknowns behave differently and need different steps. Sort each one:

| Kind | Example | What it gets |
|---|---|---|
| Answerable by reading | Does the raster reader expose missing cells? | Nothing. Read it now, before planning. |
| Answerable by running | Does printing work without a display? | An investigation step, first |
| Decision | Should users be able to edit the interval? | A question to the requester |
| External | Is redistribution of the sample tiles allowed? | A dependency with an owner and date |
| Genuinely unknowable now | How will this behave at ten times the volume? | A recorded risk with a trigger, not a step |

The failure mode is filing an *answerable by reading* unknown as a risk. "Risk:
the reader may discard the mask" is not a risk; it is a question with an
answer sitting in the repository, and writing it as a risk means the plan was
built without reading the code it changes.

## Front-load the one that can invalidate the plan

Order unknowns by how much of the plan dies if the answer is bad, not by how
interesting they are. The one that can invalidate the most goes first, as
cheaply as it can be answered.

The reason is arithmetic: everything built before an unknown is settled rests
on a guess. If the guess was wrong, that work is redone — and the later the
unknown is settled, the more work there is to redo.

A plan to reuse a preview component for headless printing assumes the
component can run without a display. Try rendering one line without a
window before committing to that design. Discovering a dependency on a GPU
surface after implementing the entire print path would force a rewrite.

The cheapest thing that answers it is rarely the full implementation. Order of
preference:

1. Read the code or the spec. Free.
2. Run the existing tool and observe (an offscreen rendering probe, a
   migration on a scratch database, one command with `--dry-run`).
3. A throwaway script that exercises the one behaviour in question.
4. A prototype that gets deleted. Label it throwaway before starting, and say
   what will be deleted.

Anything beyond that is not an investigation, it is the build step. If the only
way to answer the question is to build the feature, say so and plan the build
with the unknown recorded as a risk.

## Designing an investigation step

An investigation step answers exactly one question and its deliverable is the
answer, written down.

```markdown
## Step 1 — Investigation: can the preview renderer print headlessly?

Question: does the renderer require a display server?
Do: run its line-drawing example in the headless build environment and
  inspect the resulting page, not just the process exit code.
Accept: record the command, environment and whether the line is visible.
  If not, split the renderer from the geometry before implementing print.
Timebox: stop at the first conclusive result. Do not build the print path.
```

Three properties make it a step rather than a detour:

- **One question.** An investigation with three questions returns three partial
  answers.
- **A stated consequence for each answer.** If both answers lead to the same
  plan, the investigation is not worth doing.
- **A stop condition.** Investigations expand without one: reading turns into
  refactoring, and the answer arrives with a half-built feature attached.

## Investigations that are worth a step

Recurring cases where twenty minutes up front routinely saves a rewrite:

- **A generated artefact with multiple consumers.** Regenerate in isolation
  and check the most restrictive consumer. Count incompatible outputs
  before estimating the migration.
- **A migration on a forward-only tool.** Apply it to a scratch database and
  read the resulting shape. The shape has to be right the first time.
- **A dependency upgrade.** Upgrade in isolation, build, run the suite. The
  answer is the list of breakages, which is the actual plan.
- **A third-party behaviour a step depends on.** Rate limits, pagination
  semantics, whether an API is idempotent. Read the official docs, then verify
  the one behaviour with a real call — documented and actual behaviour diverge
  most often exactly here.
- **A performance assumption load-bearing for the design.** One measurement
  beats three paragraphs of reasoning, and it is usually a single command.

## The risk table

Risks that survive investigation get recorded, each with an owner and a
trigger:

```markdown
## Risks
| # | Risk | If it happens | Trigger to act | Owner |
|---|---|---|---|---|
| R1 | Labels overlap | Cull minor labels in preview | Dense tile shows collisions | preview maintainer |
| R2 | Full tiles exceed device memory | Process in strips | Peak RSS above device limit | geometry lead |
| R3 | Sample licence not cleared | Substitute synthetic terrain | Still unresolved at packaging | data owner |
```

The trigger column is what makes the table useful later. A risk without a
trigger is never revisited: nobody can say whether it has happened. With one,
the plan tells its executor when to come back to it.

Risks are not steps. A risk that needs work now is a step; the table is for
things that may need work later.

## Assumptions as risk with a blast radius

Every assumption is a risk whose probability nobody knows. What makes it
manageable is the blast radius, so record that and not a likelihood:

```markdown
## Assumptions
A1. Source elevations are metres. If false, normalise in the reader.
A2. One palette is enough. If false, add style controls to the preview.
A3. Printed pages are monochrome. If false, revisit the print tests.
```

Sorting assumptions by blast radius tells you which one to spend a question on.
A2 is worth a round trip; A3 is not, and asking about it dilutes the questions
that matter.

An assumption with no dependents is noise — delete it. An assumption whose
dependents are the whole plan is not an assumption but the decision the plan is
waiting on: move it to the questions.

## Markers for unresolved points

Where an unknown blocks a specific sentence rather than the whole plan, mark it
in place:

```markdown
Do: label major contours at intervals of
[NEEDS CLARIFICATION: spacing in metres — survey lead to confirm].
```

Two reasons in-place markers beat a separate open-questions list: the unknown
stays attached to the decision it affects, and a draft still containing markers
is visibly not ready. A plan with an open-questions section at the bottom gets
executed from the top.

Resolve every marker before the plan is agreed. A marker that survives into
execution becomes an improvisation by whoever hits it.

## Risks that are not risks

Drop these; they crowd out the real ones:

- **"The requirements may change."** Always true, never actionable.
- **"The estimate may be wrong."** Not a risk about the work.
- **"A dependency may have a vulnerability."** True of every dependency; it
  belongs to whatever process watches for that, not to this plan.
- **Anything whose mitigation is "be careful" or "monitor closely".** If there
  is no action, there is no risk entry — there is an acknowledgement, and it
  belongs in a sentence.
- **A restatement of a step's difficulty.** "Risk: the migration is complex" is
  the step's description, not a risk. The risk would be a specific way it fails.

The test: can you write what happens if it occurs, and what tells you it has
occurred? If not, it is a worry rather than a risk, and worries do not go in
plans.

<!-- sources: copilot-plan, addy-planning, obra-brainstorming, speckit-docs -->
