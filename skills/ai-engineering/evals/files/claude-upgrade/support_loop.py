"""Support agent loop. Adaptive thinking is on; runs last 20-80 turns."""

import anthropic

MODEL = "claude-opus-5-6"  # was "claude-opus-5" until Monday
client = anthropic.Anthropic()

KEEP_RECENT = 12


def tools_for(messages: list[dict], all_tools: dict[str, dict]) -> list[dict]:
    """Never offer the refund tool on a turn that has just read customer text."""
    if read_customer_text_last_turn(messages):
        return [t for name, t in all_tools.items() if name != "issue_refund"]
    return list(all_tools.values())


def trim(messages: list[dict]) -> list[dict]:
    """Keep the task and the most recent turns; cut on a whole tool exchange."""
    if len(messages) <= KEEP_RECENT + 1:
        return messages
    cut = next_exchange_boundary(messages, len(messages) - KEEP_RECENT)
    return messages[:1] + messages[cut:]


def run(system: str, task: str, all_tools: dict[str, dict]) -> str:
    messages = [{"role": "user", "content": task}]
    for _ in range(80):
        messages = trim(messages)
        resp = client.messages.create(
            model=MODEL,
            max_tokens=8_000,
            thinking={"type": "adaptive"},
            system=f"{system}\nCurrent time: {now_iso()}",
            tools=tools_for(messages, all_tools),
            messages=messages,
        )
        messages.append({"role": "assistant", "content": resp.content})
        if resp.stop_reason != "tool_use":
            return final_text(resp)
        messages.append({"role": "user", "content": run_tools(resp)})
    return stop("turn_cap", messages)
