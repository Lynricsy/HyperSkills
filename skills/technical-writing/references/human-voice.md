# Prose that a reader believes

## Contents

- [What this page is for](#what-this-page-is-for)
- [Two honest caveats](#two-honest-caveats)
- [Structural tells](#structural-tells)
- [Lexical tells, and why a word list rots](#lexical-tells-and-why-a-word-list-rots)
- [Mechanical checks](#mechanical-checks)
- [What is not a tell](#what-is-not-a-tell)
- [What to write instead](#what-to-write-instead)
- [The two-pass edit](#the-two-pass-edit)
- [The checkable list](#the-checkable-list)

## What this page is for

There is a second reading of every README, running alongside the first: is
there a person behind this, and do they know what they are talking about. A
page can be correct, complete and perfectly clear and still lose that reading
in its first paragraph, because the prose has the shape of text generated to
fill a space rather than written by someone who built the thing.

This is a different problem from making sentences easy to parse, which is what
the plain-English pass covers. "Reed makes it easy to get more out of your
recordings" is short, active and free of jargon. A reader still cannot tell
whether Reed plays recordings, organises them or transcribes them.

The failure is concrete and it is fixable: the prose asserts importance
instead of stating facts. Every fix below replaces an assertion with something
checkable.

## Two honest caveats

**Do not accuse.** Automated detectors have non-trivial error rates, and
studies find that people who do not use these tools heavily distinguish
generated from human text at about chance. [official] The point of this page is
to stop writing that way, not to identify who did.

**These are patterns, not sins.** Human marketing copy has every one of them.
A single instance is nothing; a page where six of them co-occur is the
problem, and the problem is usually that the page has no facts in it.

## Structural tells

These do not depend on vocabulary, so they stay true as models change. Each
one is a shape you can find by reading a paragraph aloud.

**Significance inflation.** The text explains that the subject matters, or
locates it inside a larger trend, instead of saying what it does.

> Reed marks a turning point in the way radio archives preserve local voices.

> Reed splits a recording into tracks at the timestamps in a cue sheet.

**Copula avoidance.** `is`, `are` and `has` get replaced by `serves as`,
`stands as`, `represents`, `functions as`, `boasts`, `features`, `offers`,
`delivers`, `provides`. Change them when they add no meaning. [official]

> A cue sheet functions as a record of track boundaries.

> A cue sheet lists where each track starts.

**The trailing participle.** A sentence ends with `, enabling…`, `,
ensuring…`, `, empowering…`, `, highlighting…`, `, underscoring…`, `,
showcasing…`, `, reflecting…`. The clause looks like analysis and restates the
main clause in warmer words. [official] Cut it; the sentence is finished
without it.

**Rule of three.** Three adjectives or three short phrases in a row, where the
third is a synonym of the first two: "clarity, precision and sharpness".
Fine once in a page. Three times is a rhythm, and it means the author had one
idea and needed three slots. In a bulleted feature list the structure is the
list, not the padding — the tell is three-in-a-row inside flowing prose.

**Negative parallelism.** "More than a catalogue, Reed is the memory of
your station." The sentence invents an objection so it can answer it.
Delete the contrast unless the distinction matters to a user. [official]

**Vague attribution.** "Widely regarded as", "many teams find", "developers
increasingly choose". Either name who, with a link, or delete the claim. An
unsourced consensus is the easiest sentence in the world to write and carries
no information.

**The challenges-and-future ending.** "Although archiving is hard, Reed
is poised to redefine radio preservation." [official] Give a scheduled
milestone or an issue number, or cut the prediction.

**The summary that summarises nothing.** "All told, Reed is a welcome
addition to the studio." A README section does not need a conclusion;
the reader is going to the next heading.

**Adjectives with no measurement.** `blazing-fast`, `robust`, `scalable`,
`seamless`, `intuitive`, `powerful`, `elegant`, `enterprise-ready`,
`production-grade`, `battle-tested`. Each is a claim the author has not
checked and the reader cannot. Replace with the measurement or delete the
word. "Compact" becomes "the index occupies 620 KiB for 800 cue sheets".

**Uniform rhythm.** Six sentences of twenty words each, all subject-verb-
object, all one clause. Humans write a long sentence and then a short one.
This is the hardest tell to fix by rule and the easiest to hear by reading the
paragraph out loud.

**Chatbot residue.** "As requested, I've shortened the introduction."
"Would you like a diagram too?"
These are addressed to the person who typed the prompt, not to the reader of
the README. So are template placeholders left in place, and sentences that
explain what the document is about to do.

## Lexical tells, and why a word list rots

Some words became statistically overused after 2022 and are a real signal in
quantity. One or two mean nothing; many of them, many times, in one page is one
of the strongest tells there is. [official]

The cluster worth searching a README for: `delve`, `underscore`, `showcase`,
`leverage`, `harness`, `pivotal`, `crucial`, `vital`, `testament`, `landscape`,
`ecosystem`, `journey`, `realm`, `tapestry`, `vibrant`, `seamless`,
`foster`, `robust`, `comprehensive`, `holistic`, `paradigm`, `transformative`,
`cutting-edge`, `state-of-the-art`, `game-changing`.

The dates and the genre matter. In Wikipedia's observations, `delve`
peaked early and fell sharply in 2025. From mid-2025 to mid-2026, look
for clusters of participles such as `highlighting`; from mid-2026, even
ordinary words such as `steady` and `practical` recur. These periods overlap
and differ by model. [official] Do not blacklist a word, its synonyms or
a literal technical use. An underscore can be part of an identifier.

So use the list as a cheap first pass and the structural section as the real
one. A durable substitute for the list: compare the page against prose the
same project wrote before, in its issues or its commit messages. A sudden
change in register inside one project is more informative than any word.

(`utilize`, `leverage` as a verb, `in order to` and `prior to` are also on the
plain-English replacement list, for a different reason: they are harder to
read. They fail both tests.)

## Mechanical checks

These are greppable and they are specific.

- **Inconsistent punctuation.** Match the project's dash spacing, quotation
  marks and apostrophes in prose. Preserve literal characters in commands.
  A mixture can come from different editors; it does not establish authorship.
- **Title Case In Section Headings**, when the rest of the project uses
  sentence case. [official]
- **A thematic break (`---`) between every section.** [official]
- **A duplicated title**: an `# H1` repeating the repository name immediately
  above the same name in the first sentence.
- **Assistant markup leftovers**: `:contentReference`, `oaicite`, `[cite: 1]`,
  `turn0search0`, or `utm_source=openai` / `utm_source=chatgpt.com` /
  `utm_source=copilot.com` / `referrer=grok.com` inside a link. These are
  specific markers; check the value, not just the parameter name. Remove
  stray markup or referral tags without changing the link's destination.
  They say nothing about who wrote the surrounding prose. [official]
- **Links that 404.** Check the intended destination. Even a once-valid
  URL can go stale.

## What is not a tell

Flagging these wastes the author's time and teaches nothing.

- **Bulleted lists with a bold lead-in** — `- **Retries:** three by default`.
  This is native README formatting; generated text picked the habit up *from*
  READMEs. [official] It is only a problem when the bold word adds nothing.
- **Em dashes, spaced or not.** Wikipedia now lists overuse as a historical
  indicator (2022 to September 2026), not a current test. [official]
- **One or two vocabulary words.** `Comprehensive` is the right word for a
  reference page that is comprehensive.
- **Clean grammar and consistent structure.** Those are the goal.
- **Emoji in headings.** A style choice with its own costs, not evidence of
  anything.
- **A confident tone.** Confidence backed by a number is what you want.

## What to write instead

The replacement for a removed adjective is usually a fact you already have.

These examples describe a fictional radio archive. Use the project's own
measurements and decisions, not plausible numbers.

- **A number with its method.** "We indexed the station's 800 cue sheets
  from an empty directory. The resulting index was 620 KiB, measured with
  `wc -c`." Say what was measured, not just the result.
- **A named comparison.** "Unlike the full archive, a Reed index contains
  timestamps but no audio." Now a reader knows which file to transfer.
- **A boundary.** "Reed reads WAV files. It does not decode MP3."
- **The origin.** "I wrote Reed after spending a weekend splitting a
  fundraiser broadcast by hand."
- **Visible uncertainty.** "We're still deciding whether adjacent tracks
  should share the applause. Join the discussion in the station forum."
- **First person, where there is a person.** A solo project may say "I wrote
  this because…". A team may say "we". Committee voice on a two-person project
  is its own tell.
- **The caveat that costs you something.** "If two tracks have the same
  title, the second export overwrites the first. Prefix each title with
  the track number."

## The two-pass edit

Editing prose for this in one pass does not work, because the second draft
inherits the first draft's frame. Two passes:

1. **Name the tells.** Go through the draft and list every instance, by
   pattern, with the line. No rewriting yet. If the list is short and the page
   still reads badly, the problem is not the prose — the page has no content,
   and the fix is to go and get the facts.
2. **Cut before rewording.** Most of these sentences have nothing under them,
   so deleting is the correct edit and rewording just relocates the problem. A
   section that shrinks by half and keeps every fact was mostly filler.

Then check that nothing true was lost: every version number, measurement,
limitation and name that survived the first draft should survive the second.

## The checkable list

- [ ] No sentence ending in `, enabling/ensuring/empowering/highlighting/
      underscoring/showcasing …`.
- [ ] No `serves as`, `stands as`, `boasts`, `represents a`, `delivers`,
      `offers` where `is` or `has` would do.
- [ ] No `not just X, it's Y`, `not X, but Y`, `Y rather than X`.
- [ ] No adjective claiming speed, quality or scale without a number beside
      it.
- [ ] Check clusters of stock words in context, not against a ban list.
- [ ] Remove empty recaps and predictions.
- [ ] Remove asides to the person who requested the draft.
- [ ] No claim attributed to unnamed developers, teams or the community.
- [ ] Punctuation follows project style.
- [ ] No stray assistant citation markup or referral parameters.
- [ ] Every link opened at least once.
- [ ] At least one number with its method, one stated limitation, and one
      thing the project deliberately does not do.

<!-- sources: wikipedia-ai-signs, awesome-readme-skill, mattpocock-skills, google-devdocs-style -->
