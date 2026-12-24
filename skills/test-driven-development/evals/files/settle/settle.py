"""Settlement of a merchant balance, in integer cents."""


def apply_entries(balance, entries):
    """Return the balance after applying (kind, amount) entries in order."""
    for kind, amount in entries:
        if kind != "credit":
            raise ValueError(f"unsupported entry kind: {kind}")
        balance += amount
    return balance
