# Speech synthesis and recognition

## Contents

- [Synthesis: the response is not a playable file](#synthesis-the-response-is-not-a-playable-file)
- [Synthesis: input limits and where to split](#synthesis-input-limits-and-where-to-split)
- [Synthesis: keeping voice and pacing stable across segments](#synthesis-keeping-voice-and-pacing-stable-across-segments)
- [Synthesis: joining segments](#synthesis-joining-segments)
- [Synthesis: markup is read aloud](#synthesis-markup-is-read-aloud)
- [Synthesis: directing a performance](#synthesis-directing-a-performance)
- [Synthesis: disclosure is mandatory](#synthesis-disclosure-is-mandatory)
- [Recognition: request limits](#recognition-request-limits)
- [Recognition: the 30-second window and its three consequences](#recognition-the-30-second-window-and-its-three-consequences)
- [Recognition: split on silence, then re-add the offset](#recognition-split-on-silence-then-re-add-the-offset)
- [Recognition: the prompt field is hallucination fuel](#recognition-the-prompt-field-is-hallucination-fuel)
- [Recognition: diarisation is a different model](#recognition-diarisation-is-a-different-model)
- [Recognition: repetition and low-resource languages](#recognition-repetition-and-low-resource-languages)
- [Recognition: input conversion is not your job](#recognition-input-conversion-is-not-your-job)

## Synthesis: the response is not a playable file

Hosted speech endpoints commonly return raw PCM — 24 kHz, 16-bit, mono, with
no container and no header [official]. The same is true of realtime audio
sockets and of streamed synthesis, which is what makes it a general trap
rather than one vendor's quirk.

The format is a property of the model generation and the request mode, not of
the vendor. One vendor's earlier speech models return headerless PCM by
default, while its current generation returns a complete WAV with a RIFF
header for a non-streaming request and headerless PCM for a streaming one,
with the encoding selectable per request [official]. Decide from the declared
MIME type (`audio/l16` versus `audio/wav`) or from the first four bytes
reading `RIFF` — never from the model you think you are calling. Keep just
one container layer. A nested header becomes audible sample data, while
headerless samples need a container for a file-based decoder. An extension
cannot substitute for the header.

Writing that header, remuxing into another container, resampling to a target
rate, and normalising loudness are deterministic operations: same input, same
bytes. They belong in the deterministic toolchain, and it needs three facts
from you — sample rate, bit depth, channel count — because raw PCM carries
none of them. Getting the rate wrong does not error; it changes the pitch.

OpenAI's `/v1/audio/speech` models (`tts-1`, `tts-1-hd`, `gpt-4o-mini-tts`) are
deprecated and shut down on 2027-01-06. The named replacement,
`gpt-realtime-2.1-mini`, runs on the Realtime API and is not accepted by that
endpoint, so the migration changes the transport, not just a model string
[official]. Do not start new work on them.

Where the endpoint offers an encoded output format instead, taking it removes
this whole class of problem. Raw PCM is worth the extra step only when you are
streaming or concatenating before encoding.

## Synthesis: input limits and where to split

Every synthesis endpoint caps a single request, but the cap is per provider
and per model, and the providers do not even agree on the unit: one counts
characters of input, another counts tokens of a session context window.
Read the limit off the model you resolved, the same way you resolved the
model — a number carried over from another vendor's endpoint is a bug that
only shows up on long input.

Two failure shapes follow from the cap, and they need different handling:

- The request is rejected. Benign: you find out immediately.
- The request succeeds and the audio is truncated, with the truncation
  reported only in the response's finish or stop reason. Check that field on
  every response; a job that writes whatever came back ships half a chapter
  and reports success.

A per-minute request quota is the second constraint, and it is the one that
decides wall-clock time for long-form work: a chapter split into dozens of
segments spends minutes queueing even when every call is fast. Look the quota
up for the account and model in use, build it into the client as an enforced
limit rather than a comment, and derive the job's concurrency from it.

Where you split matters more than that you split. Split on sentence or
paragraph boundaries; never on a fixed character count. A fixed-length cut
lands mid-clause, and the model gives each segment the falling intonation of a
completed sentence, so the listener hears the text break even though the audio
is continuous. Pack whole sentences up to the cap, and prefer a paragraph
boundary when one is available within the last quarter of the budget.

## Synthesis: keeping voice and pacing stable across segments

Each request is independent. Two segments of the same chapter are two
unrelated performances unless you make them identical inputs:

- Same voice, same model version, same output format on every segment of one
  deliverable. A mid-job model change is audible.
- Same style instructions string, byte for byte. Paraphrasing the direction
  between segments changes the delivery.
- Instruction following is model-dependent: on models that predate
  instruction-following synthesis, a style instruction is accepted and ignored
  [official]. Silent ignoring is the failure — you will hear no change and
  conclude the wording was too weak. Check the model's schema for the field
  before spending iterations on the prose.
- Some drift in energy and speaking rate survives all of this. Audition the
  segment boundaries rather than only the first segment.

## Synthesis: joining segments

Concatenating segments back to back produces speech that sounds hurried and
unnatural, because each segment starts at its first phoneme. Insert deliberate
silence at joins — short between sentences, longer between paragraphs and
sections — and keep the values consistent across the deliverable.

Insertion and concatenation are deterministic work — same input, same bytes —
and belong to the deterministic toolchain. Two constraints travel with the
hand-off: every segment must share one sample rate and channel count before
joining, and joining encoded segments by byte concatenation corrupts the
result for most formats. Join in the PCM domain, then encode once.

## Synthesis: markup is read aloud

Markdown, HTML and templating syntax reach the model as text and are performed
as text: asterisks become spoken emphasis artefacts or literal readings, list
bullets become audible, link syntax becomes a recitation of the URL, and code
fences get read character by character.

Flatten to plain prose before synthesis — strip markup, expand abbreviations
that should be spoken in full, and decide explicitly what happens to code
blocks, tables and footnotes, which usually means omitting them rather than
narrating them.

## Synthesis: directing a performance

Direction syntax belongs to the model generation, so resolve the model before
writing any direction. Instruction-following TTS now comes in two incompatible
shapes [official]:

**Verbatim-transcript models** (Gemini 3.8 TTS and its successors). The text
field is read as a transcript: every word in it may be spoken, including
headings, `Speaker:` prefixes and production notes. Direction is split by
scope:

- **Who is speaking** — age, gender, accent, timbre, persona — lives in the
  voice: a library voice chosen by accent or a designed voice ID, created once
  and reused. Keep speaker identity out of the transcript and avoid
  repeating persona instructions that can introduce drift.
- **How a whole turn is delivered** — emotion, pace, prosody, sustained
  states such as impatience — goes in a separate, short style field
  (`speech_metadata.style`, a few words). Start with no style at all; when
  the emotion changes mid-line, split it into separate turns rather than
  stacking directions.
- **Point-in-time events** go inline in angle brackets at the exact word:
  human vocal sounds (`<sigh>`, `<laugh>`, `<gasp>`, `<breath>`) and pauses
  (`<short pause>`, `<long pause>` — there is no medium pause; use `...`).
  Disfluencies are written as words (`uhm`), emphasis as CAPITALS.

**Earlier instruction-following models** (Gemini 3.1 / 2.5 TTS and similar).
The prompt is a direction sheet, four blocks in order [official]:

1. **Audio profile** — who the voice belongs to: age, register, texture.
2. **The scene** — where they are, who they are addressing, emotional state.
3. **Director's notes** — style, accent, pacing. Accents work better when
   specified to a locality rather than a country.
4. **Transcript** — the words, with square-bracket inline tags. A short
   pause is on the order of 250 ms, a medium pause 500 ms, a long pause
   1000 ms or more.

Per-dimension labels that these models respond to: voice affect, tone,
pacing, emotion, pronunciation, pauses, emphasis, delivery [official].
Porting a four-block prompt to a verbatim-transcript model unchanged is the
failure to look for: the headings and notes are read aloud.

On both shapes, tags are written in English even when the spoken line is not
— `<sigh> Je ne sais pas` works, a translated tag does not.

On a verbatim-transcript model, submit alternative deliveries separately.
Reuse the voice and transcript, varying only the style. Earlier models can
accept multiple labelled variants inside one request.

## Synthesis: disclosure is mandatory

Provider usage policies require a clear disclosure to end users that the voice
is AI-generated [official]. This is a policy obligation, not a courtesy, and
it applies wherever the audio is published — not only where a user might be
deceived.

Put a visible label on the playback control or provide a spoken preamble.
Check it at the point of consumption; metadata alone is unlikely to survive
an entire delivery pipeline.

## Recognition: request limits

OpenAI file transcription accepts up to 25 MB per upload in FLAC, MP3,
MP4, MPEG, MPGA, M4A, Ogg, WAV or WebM format [official]. Check the actual
byte length. For ordinary recorded speech use `gpt-transcribe`. A recording
longer than 30 seconds can still fit in a single request.

## Recognition: the 30-second window and its three consequences

Local Whisper uses sliding 30-second windows. Its low-level `pad_or_trim`
prepares a single window, whereas `transcribe` iterates over the recording.
Keep this implementation detail separate from hosted API validation.
For existing OpenAI `gpt-4o-transcribe-diarize` integrations, recordings
over 30 seconds require `chunking_strategy="auto"` or a voice activity
detection configuration. That model shuts down on 2027-02-26, together with
`whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe` and
`/v1/audio/translations` [official].

Three consequences that get misdiagnosed as model quality:

1. **Timestamp drift.** Segment timestamps accumulate error across windows, so
   subtitle timing that is right at the start is late by the end. Do not
   derive precise cue times from a single long-file transcription; re-anchor
   per chunk.
2. **Words cut at boundaries.** A word straddling a window edge is split
   across two decodes and often comes back twice, or garbled, or not at all.
3. **Hallucinated speech in silence.** A window containing only silence, music
   or noise still gets decoded, and the model is trained to emit text. It
   invents a plausible sentence — commonly a stock phrase from the training
   data. The transcript looks fluent and is fiction.

The underlying causes are documented by the model authors: large-scale weakly
supervised training produces text that was never spoken, because the model
mixes predicting the next word with transcribing the audio [official].

## Recognition: split on silence, then re-add the offset

The standard mitigation for all three consequences is to segment before
transcribing, using voice activity detection or silence detection, and to
transcribe each speech region separately [official]. Local recognition
tooling ships VAD for exactly this reason.

Two rules make the result usable:

- Cut in silence, not on a clock. A boundary inside speech reintroduces
  boundary-cut words.
- Each chunk's timestamps are relative to the chunk. Add the chunk's start
  offset to every timestamp before merging, and keep the offsets in the
  record — this is the step that is silently forgotten, producing a transcript
  where every cue after the first chunk is early by a growing amount.

Dropping non-speech regions entirely is also what suppresses the silence
hallucinations: text can only be invented for audio that was submitted.

## Recognition: the prompt field is hallucination fuel

The prompt or keyword field exists to bias decoding towards domain vocabulary —
product names, jargon, proper nouns — and it works. It also raises the
probability of those exact strings appearing where they were not said, because
biasing decoding is the whole mechanism.

Keep the list short and specific to the audio in hand, never a generic
glossary, and treat an unexpectedly perfect appearance of a prompted term as
suspect. Where a literal keyword list parameter is offered separately from a
free-text prompt, prefer it: it states intent without supplying a sentence for
the model to complete.

## Recognition: diarisation is a different model

Whether diarisation is a separate model or a mode depends on the provider. On
`gemini-transcribe-1` it is a mode, limited to 8 speakers and to recordings of
15 minutes, so longer audio is split or transcribed without labels [official].
On OpenAI it is served by a separate model, which may reject the prompt
parameter entirely [official]. That is a real capability loss, not an inconvenience: the
vocabulary-biasing technique used to rescue recognition accuracy is
unavailable exactly when you also want speakers labelled. OpenAI names
`gpt-transcribe` as the replacement for its deprecated diarisation model but
documents no speaker labels for it, so plan a separate diariser before the
shutdown [official].

Known-speaker references are also capped — around four [official]. Beyond
that, speakers come back as anonymous labels that are consistent within one
request and meaningless across requests, so cross-file speaker identity has to
be resolved by your own code.

Decide up front which you need. Running both models over the same audio and
merging transcripts on timestamps is possible, but the two segmentations will
not align exactly, and reconciling them is more work than it looks.

## Recognition: repetition and low-resource languages

The sequence-to-sequence architecture is prone to emitting repeated text, and
beam search and temperature scheduling only partly mitigate it [official].
Repetition is machine-detectable: a repeated n-gram loop within a segment is
almost always a decode failure rather than a speaker repeating themselves.
Flag it, re-decode the affected chunk, and do not ship it silently.

Both this and hallucination are markedly worse for low-resource languages
[official]. Where accuracy matters in one of those, budget for sampled human
review rather than for a better prompt.

## Recognition: input conversion is not your job

Local recognition binaries typically accept only 16-bit WAV and need audio at
16 kHz mono. Converting to it is a deterministic transcode — same input, same
bytes — and belongs to the deterministic toolchain. This reference constrains only
what recognition needs from the result: 16 kHz, mono, 16-bit PCM in a WAV
container, under the endpoint's size cap, with any leading silence preserved
rather than trimmed, since trimming shifts every timestamp downstream.

The split matters because the two halves fail differently. A wrong sample rate
is a parameter bug with a deterministic fix. A transcript containing a
sentence nobody said is an inherent property of probabilistic recognition, and
the fix is segmentation, detection and review — not a better command line.

<!-- sources: openai-skills-speech, openai-skills-transcribe, google-genmedia-skills, google-gemini-docs, openai-whisper, whisper-cpp, openai-docs -->
