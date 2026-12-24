# Structured output

Verified against: openai 3.74.1, anthropic 2.24.0, pydantic 2.14.4, google-genai 3.12.0.

## Contents

- [Three levels of enforcement](#three-levels-of-enforcement)
- [What strict mode does to your model class](#what-strict-mode-does-to-your-model-class)
- [Optional fields under strict mode](#optional-fields-under-strict-mode)
- [The non-success outcomes](#the-non-success-outcomes)
- [Provider schema dialects](#provider-schema-dialects)
- [Claude models later than 5.5](#claude-models-later-than-55)
- [Field descriptions are part of the contract](#field-descriptions-are-part-of-the-contract)
- [Validation is not authorisation](#validation-is-not-authorisation)
- [Designing the schema for the model, not the database](#designing-the-schema-for-the-model-not-the-database)
- [Old patterns](#old-patterns)

## Three levels of enforcement

| Level | What it guarantees | What it does not |
|---|---|---|
| Prompt asks for JSON | Nothing | Output may be prose, fenced, or truncated |
| JSON mode (`response_format={"type": "json_object"}`) | The text parses as JSON | Keys, types, enums, nesting — all unchecked |
| Schema mode (strict JSON schema / `output_config.format` / `response_schema`) | A successfully completed JSON output conforms to the schema | That every response contains one, or that the values are *correct* |

The middle level is the dangerous one, because it looks like the third. Code
that does `json.loads(message.content)` on JSON mode output and then
`Model(**data)` is doing schema validation *after* the fact, at which point a
missing key is an exception in production rather than a constraint the
provider enforced.

Use the SDK helper that combines the schema and the parse:

```python
completion = client.chat.completions.parse(
    model=MODEL,
    messages=[...],
    response_format=CatalogueEntry,      # a pydantic BaseModel
)
decision = completion.choices[0].message.parsed
```

## What strict mode does to your model class

`openai.lib._pydantic.to_strict_json_schema` — the conversion the SDK applies
to your Pydantic class — is not a pass-through. Given

```python
from pydantic import BaseModel

class Chapter(BaseModel):
    title: str

class CatalogueEntry(BaseModel):
    isbn: str
    language: str = "fr"
    edition: int | None = None
    chapters: list[Chapter]
```

it produces a schema in which:

- `additionalProperties: false` is added to every object, including nested
  `$defs`. A model that invents a key now fails rather than being silently
  dropped — this is the part you want.
- **every** property is listed in `required`, including `language` and
  `edition`.
- the `default` on `edition` is stripped; the `default` on `language`
  survives in the schema but the field is required anyway, so nothing ever
  defaults.

[verified: openai 3.74.1]

## Optional fields under strict mode

There are no optional fields under strict mode. There are nullable required
fields. The practical consequences, in the order teams discover them:

1. The model cannot omit `edition`; it can return `null` when the source
   does not specify an edition. Treat an unknown edition differently from
   a first edition.
2. Checking for the key alone does not tell you whether the edition is
   known. Exclude unknown values before computing a maximum.
3. Python-side defaults never apply. `language: str = "fr"` still leaves
   the language to the model. Give it an enum or set it in code instead.

The rule that follows: fields the model must not decide do not belong in the
schema. Put them in the code that consumes the parsed object.

For genuinely optional data, model it as a nullable union and test the value:

```python
def latest_known(entries: list[CatalogueEntry]) -> int | None:
    return max((e.edition for e in entries if e.edition is not None), default=None)
```

## The non-success outcomes

A schema-mode call has several ways not to give you an object, and they need
different handlers. Collapsing them into `except Exception` is why the same
bug gets rediscovered. Signals below are OpenAI's unless named; on Anthropic
the same decisions hang off `stop_reason`, and only `end_turn` means there is
JSON to parse.

| Outcome | Signal | Right response |
|---|---|---|
| Truncation | `finish_reason == "length"`; SDK `parse()` raises `LengthFinishReasonError`. Anthropic: `max_tokens` or `model_context_window_exceeded` | Raise the output budget, or reduce what you asked for — retrying identically truncates identically |
| Never matched | Anthropic, models later than 5.5: HTTP 200 with `stop_reason: "schema_enforcement_failed"` | Discard it, resend the original request a bounded number of times, then log or hand to a person |
| Refusal | `message.refusal` is set; `message.parsed` is `None` and **no exception is raised** | Treat as a decision, not an error: log it, return the refusal path |
| Content filter | `finish_reason == "content_filter"`; SDK raises `ContentFilterFinishReasonError` | Terminal for this input; do not retry |
| Invalid schema | 400 from the provider at request time | Fix the schema; never retried |

Two details that cost real time:

- `LengthFinishReasonError` and `ContentFilterFinishReasonError` subclass
  `OpenAIError`, not `APIStatusError`. A retry decorator that catches
  `APIError` will not catch them, and one that catches everything will retry
  a truncation forever at full price [verified: openai 3.74.1].
- On a refusal, the SDK's parse helper returns `None` rather than raising:
  content is only parsed when `message.content and not message.refusal`. Code
  written as `if result.parsed:` therefore reads a refusal as an empty
  result — the model declined and your pipeline recorded "nothing to do"
  [verified: openai 3.74.1 `maybe_parse_content`].

Without the SDK helper, check `finish_reason` *before* parsing. A JSON decode
error is the symptom; the length condition is the cause, and it is available.
Anthropic's `messages.parse()` does not make that check for you: it validates
every text block first, so a cut-off reply surfaces as a Pydantic
`ValidationError` with the stop reason out of reach. Where truncation is
realistic, call `messages.create()` and test `stop_reason` yourself
[verified: anthropic 2.24.0].

## Provider schema dialects

The schema languages are similar enough to be mistaken for the same one.

| Feature | OpenAI strict | Anthropic `output_config.format` / `strict: true` tools | Gemini `response_schema` |
|---|---|---|---|
| `$ref` / `$defs` | supported | supported; no external `$ref`, no recursive schemas | supported (`ref`, `defs` fields exist on `types.Schema` in google-genai 3.12.0) |
| Unions | `anyOf` | `anyOf` | `any_of` |
| Nullability | `anyOf: [T, null]` | `anyOf: [T, null]` | `nullable: true` |
| Every field required | enforced | not enforced; up to Claude 5.5, at most 24 optional properties per request | not enforced |
| Key order | schema order | up to Claude 5.5, schema order; list optional properties last, because one that is skipped cannot be filled in afterwards | `property_ordering` |
| Unconstrained object (`dict`) | accepted by the converter, rejected by the API | a raw schema is rejected (only `additionalProperties: false` is allowed); the Python and TypeScript helpers instead send an object with no properties, which can only come back as `{}` | accepted |

Two traps:

- A `dict[str, Any]` field passes the local conversion. On OpenAI it then
  fails at the API, on the first real call rather than at import; through
  Anthropic's helper it succeeds and silently loses the data
  [verified: openai 3.74.1, anthropic 2.24.0 `transform_schema`]. Type the
  object, or use a list of `{key, value}` pairs when keys are unknown.
- Reusing one Pydantic class across two providers works only if you convert
  per provider. Hand-writing a second copy of the schema guarantees they
  diverge; generate both from the class.

## Claude models later than 5.5

Structured outputs behave differently on Claude models numbered above 5.5
(Opus 5.6, Sonnet 5.6; Fable 5.2 counts as earlier). A working extractor
changes under you when only the model id moves [official]:

- **The output can fail to match.** HTTP 200, `stop_reason:
  "schema_enforcement_failed"`, `content` empty or cut short, and the tokens
  are billed. Keep the failed response out of the history: append it with
  "try again" and you are correcting a reply that was never valid.
- **Optional means skippable.** The model may omit an optional property even
  when the input has its value. Make the property required and nullable.
- **Most non-standard keywords are a 400** naming the keyword: OpenAPI's
  `nullable` or a custom `x-label`, for example, including ones passed via
  Pydantic's `json_schema_extra`. The SDK helpers for JSON outputs move them into
  `description`; raw schemas and strict tools do not. Write nullability as
  `"type": ["string", "null"]`, or an `anyOf` branch beside `enum`/`const`.
- **`max_tokens` needs about twice the output you expect**, thinking
  included, because output that is not returned can count against it.
- **The JSON is in the last `text` block** when server tools ran, not
  `content[0]`.

## Field descriptions are part of the contract

`duration: int` tells the model the name and type, not whether a narrated
chapter's duration is measured in seconds or milliseconds.

Every field that has a unit, a format, a range, or a source gets a
description:

```python
from typing import Literal
from pydantic import BaseModel, Field

class Track(BaseModel):
    duration: int = Field(description="Running time in seconds, excluding the intro.")
    channel: Literal["mono", "stereo"] = Field(
        description="Channel layout reported by the audio probe."
    )
```

Enums beat free strings everywhere you have a closed set: they remove a class
of downstream normalisation code, and they are enforced by the provider
rather than by a `match` statement that falls through to `else: pass`.

## Validation is not authorisation

A parsed, schema-valid object is a well-formed *claim*. Before it causes a
side effect, every field the model produced is checked against something the
model did not write:

- Does the manuscript belong to the selected imprint?
- Does the rights record permit distribution in this territory?
- Did the destination come from the approved distribution list?

A schema alone cannot prevent an unauthorised release.

## Designing the schema for the model, not the database

- Flat beats deep. Every level of nesting is another place the model can get
  the bracket structure right and the semantics wrong.
- Ask for decisions, not prose: `needs_review: bool` plus
  `reason: Literal[...]` is checkable; `summary: str` is not.
- Include a field for "I could not determine this", explicitly. Without one,
  a required field forces a guess, and the guess is indistinguishable from a
  finding.
- Do not ask for computed values you can compute. A `page_count` the model
  sums is a field you have to verify; derive it in code.

## Old patterns

<details>
<summary>Function calling as a structured-output workaround</summary>

Before schema-constrained responses existed, the standard trick was to
declare a single "tool" whose parameters were the desired shape and force the
model to call it. It still works, but OpenAI, Anthropic (`output_config.format`)
and Gemini all constrain the response itself now, and for a pure extraction the
tool route adds a tool-call round trip and an extra failure mode (the model
answering in text instead of calling the tool). Use the response-schema path for
extraction; keep tools for actions.

</details>

<details>
<summary>Regex or "grab the first {…} block" parsing</summary>

Pulling JSON out of prose with a regex was necessary when no mode enforced
it. It fails on nested braces, on JSON inside a fenced block with a language
tag, and on truncation — where it happily returns a prefix that parses.
Delete it when you adopt schema mode; leaving it as a fallback means
truncated output silently becomes a partial record.

</details>

<!-- sources: openai-agents-python, anthropics-claude-api, vercel-ai-sdk, google-skills, langchain-skills, openai-docs, anthropic-docs -->
