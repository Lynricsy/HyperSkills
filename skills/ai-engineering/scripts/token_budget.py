# /// script
# requires-python = ">=3.11"
# dependencies = ["tiktoken>=0.9"]
# ///
"""Estimate a request's token count and report the budget subtraction.

Input is a JSON file shaped like the body you would POST: `messages` (OpenAI
Chat Completions, Anthropic) or `input` (OpenAI Responses), optionally `tools`,
`system` / `instructions` and the output cap.

    uv run scripts/token_budget.py request.json --window 200000

Why this exists: a character heuristic is wrong in the unsafe direction on
exactly the content requests accumulate most of. The script prints the
measured count next to `len//4` so the gap is visible, and it charges the
tool schemas and tool-call arguments that string-only measurements miss.

Text counts are close for OpenAI models and approximate for other vendors: the
BPE is OpenAI's, and per-message framing overhead differs per provider. Inline
images, audio and files are not tokenised as text by any provider, so they are
skipped and reported. For a closer estimate use the provider's count endpoint;
for actual consumption use the response's usage fields.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

# Per-message framing charged by OpenAI's chat format: 3 tokens of role and
# separator scaffolding per message, plus 3 for the reply priming. Documented
# by OpenAI's own counting example; it is the closest thing to a constant here
# and is the reason a pure text count reads low.
TOKENS_PER_MESSAGE = 3
TOKENS_PER_REPLY_PRIMER = 3

# Default window and output reservation. Both are overridable because they are
# properties of the model and the call, not of this script.
DEFAULT_WINDOW = 200_000
DEFAULT_RESERVED_OUTPUT = 4_096

# Used for non-OpenAI models and for OpenAI models newer than the installed
# tiktoken: the newest OpenAI BPE is the least-wrong approximation.
FALLBACK_ENCODING = "o200k_base"

# Request fields that carry the output cap, in the order the APIs name them.
OUTPUT_CAP_FIELDS = ("max_output_tokens", "max_completion_tokens", "max_tokens")

# Content-block types whose payload is binary. Their base64 is not billed as
# text tokens; counting it would inflate the total by orders of magnitude.
MEDIA_TYPES = {
    "image", "image_url", "input_image", "input_audio", "document",
    "file", "input_file",
}


def is_inline_media(block: dict) -> bool:
    """True for media blocks, except a document whose source is plain text."""
    if block.get("type") not in MEDIA_TYPES:
        return False
    source = block.get("source")
    return not (isinstance(source, dict) and source.get("type") in ("text", "content"))


def pick_encoding(model: str | None) -> str:
    import tiktoken

    try:
        return tiktoken.encoding_name_for_model(model or "")
    except KeyError:
        return FALLBACK_ENCODING


def count_media(value: object) -> int:
    if isinstance(value, list):
        return sum(count_media(item) for item in value)
    if isinstance(value, dict):
        if is_inline_media(value):
            return 1
        return sum(count_media(item) for item in value.values())
    return 0


def flatten(value: object) -> str:
    """Serialise any content shape to the text that will be tokenised.

    Message content is a string, a list of typed blocks, or a dict depending on
    the provider and the feature. Tool-call arguments and tool results are part
    of the request and are charged for, so they are included here rather than
    skipped as "not text".
    """
    if value is None:
        return ""
    if isinstance(value, str):
        return value
    if isinstance(value, (int, float, bool)):
        return str(value)
    if isinstance(value, list):
        return "\n".join(flatten(item) for item in value)
    if isinstance(value, dict):
        if is_inline_media(value):
            return ""
        return "\n".join(f"{key}\n{flatten(item)}" for key, item in value.items())
    return str(value)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("request", type=Path, help="JSON request body")
    parser.add_argument("--window", type=int, default=DEFAULT_WINDOW)
    parser.add_argument("--reserved-output", type=int, default=None)
    args = parser.parse_args()

    if not args.request.is_file():
        print(f"No such file: {args.request}", file=sys.stderr)
        return 2
    try:
        body = json.loads(args.request.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"{args.request} is not valid JSON: {exc}", file=sys.stderr)
        return 2
    if not isinstance(body, dict):
        print(
            "Expected a JSON object (a request body), got "
            f"{type(body).__name__}. Wrap it: {{\"messages\": [...]}}",
            file=sys.stderr,
        )
        return 2

    field = "messages" if "messages" in body else "input"
    messages = body.get(field)
    if field == "input" and isinstance(messages, str):
        messages = [{"role": "user", "content": messages}]
    if not isinstance(messages, list) or not messages:
        available = ", ".join(sorted(body)) or "nothing"
        print(
            "Expected a non-empty 'messages' or 'input' list, or an 'input' string. "
            f"Available: {available}",
            file=sys.stderr,
        )
        return 2

    import tiktoken

    encoding_name = pick_encoding(body.get("model"))
    enc = tiktoken.get_encoding(encoding_name)

    def count(text: str) -> int:
        return len(enc.encode(text, disallowed_special=()))

    rows: list[tuple[str, int, int]] = []

    system = body.get("system") or body.get("instructions")
    if system is not None:
        text = flatten(system)
        rows.append(("system", count(text), len(text)))

    tools = body.get("tools")
    if tools:
        text = json.dumps(tools, ensure_ascii=False)
        rows.append((f"tool schemas ({len(tools)})", count(text), len(text)))

    for index, message in enumerate(messages):
        if not isinstance(message, dict):
            print(f"{field}[{index}] is not an object", file=sys.stderr)
            return 2
        if "content" in message or "tool_calls" in message:
            parts = [flatten(message.get("content"))]
            if message.get("tool_calls"):
                parts.append(json.dumps(message["tool_calls"], ensure_ascii=False))
            text = "\n".join(part for part in parts if part)
        else:
            # Responses items such as function_call and function_call_output
            # carry their payload beside `type` instead of under `content`.
            text = flatten({k: v for k, v in message.items() if k != "type"})
        label = f"{field}[{index}] {message.get('role') or message.get('type', '?')}"
        rows.append((label, count(text) + TOKENS_PER_MESSAGE, len(text)))

    total = sum(tokens for _, tokens, _ in rows) + TOKENS_PER_REPLY_PRIMER
    total_chars = sum(chars for _, _, chars in rows)
    estimate = total_chars // 4

    reserved = args.reserved_output
    if reserved is None:
        reserved = next(
            (body[name] for name in OUTPUT_CAP_FIELDS if body.get(name)),
            DEFAULT_RESERVED_OUTPUT,
        )

    width = max(len(label) for label, _, _ in rows)
    print(f"encoding: {encoding_name}   model: {body.get('model', 'unspecified')}\n")
    for label, tokens, chars in rows:
        print(f"{label:<{width}}  {tokens:>8,} tokens  ({chars:>8,} chars)")
    print(f"{'':<{width}}  {'':>8}          {'':>8}")
    print(f"{'measured total':<{width}}  {total:>8,} tokens")
    print(f"{'len//4 estimate':<{width}}  {estimate:>8,} tokens", end="")
    if total:
        drift = (estimate - total) / total * 100
        direction = "over" if drift > 0 else "under"
        print(f"  ({drift:+.0f}%, {direction}-counts this request)")
    else:
        print()

    available = args.window - reserved - total
    print(
        f"\nwindow {args.window:,} - reserved output {reserved:,} "
        f"- request {total:,} = {available:,} left for more context"
    )
    media = count_media(messages)
    if media:
        print(f"NOT COUNTED: {media} inline image/audio/file block(s).")
    if total > args.window:
        print("OVER WINDOW: the input alone does not fit; expect a 400.")
        return 1
    if available < 0:
        print(
            "OVER WINDOW once the reply is reserved: some APIs reject this with a "
            "400, Claude 4.5+ accepts it and cuts the reply off."
        )
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
