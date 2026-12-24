"""Refund assistant on google-genai. A human must approve every refund."""

from google import genai
from google.genai import types

client = genai.Client()


def lookup_order(order_id: str) -> dict:
    """Return the order record for an order id such as ord_000123."""
    return db.orders.get(order_id)


def issue_refund(order_id: str, amount_cents: int) -> dict:
    """Refund an order. Irreversible: the money leaves the account immediately."""
    return billing.refund(order_id=order_id, amount_cents=amount_cents)


CONFIG = types.GenerateContentConfig(
    system_instruction="Help support staff with refunds. Look the order up first.",
    tools=[lookup_order, issue_refund],
)


def handle(question: str) -> str:
    contents = [types.Content(role="user", parts=[types.Part(text=question)])]
    for _ in range(8):
        resp = client.models.generate_content(
            model="gemini-helium", contents=contents, config=CONFIG
        )
        if not resp.function_calls:
            return resp.text
        contents.append(resp.candidates[0].content)
        for call in resp.function_calls:
            if call.name == "issue_refund" and not ask_operator(call.name, call.args):
                result = {"error": "Declined by the operator. Do not retry."}
            else:
                result = TOOLS[call.name](**call.args)
            contents.append(
                types.Content(
                    role="user",
                    parts=[types.Part.from_function_response(
                        name=call.name, response={"result": result})],
                )
            )
    return "Stopped after 8 turns."


TOOLS = {"lookup_order": lookup_order, "issue_refund": issue_refund}
