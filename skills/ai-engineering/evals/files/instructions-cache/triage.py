"""Ticket triage: one Responses API call per customer message."""

from pathlib import Path

from openai import OpenAI

MODEL = "gpt-6.2-sol"  # was "gpt-6.1-sol" until 2026-12-14
PLAYBOOK = Path("playbook.md").read_text()  # ~11,000 tokens, changes monthly
client = OpenAI()


def reply(customer_message: str, previous_response_id: str | None) -> tuple[str, str]:
    resp = client.responses.create(
        model=MODEL,
        instructions=PLAYBOOK,
        input=[{"role": "user", "content": customer_message}],
        previous_response_id=previous_response_id,
    )
    log_usage(resp.id, resp.usage)
    return resp.id, resp.output_text
