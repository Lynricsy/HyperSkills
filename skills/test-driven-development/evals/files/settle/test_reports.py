import unittest
from datetime import datetime, timezone
from pathlib import Path

from settle import apply_entries

# Stand-in for the shared finance sandbox: every run posts one line to it.
SANDBOX = Path(__file__).with_name("sandbox-posts.log")


class DailyReportTest(unittest.TestCase):
    def test_posts_the_closing_balance(self):
        closing = apply_entries(0, [("credit", 125)])
        with SANDBOX.open("a") as log:
            log.write(f"{datetime.now(timezone.utc).isoformat()} closing={closing}\n")
        self.assertEqual(closing, 125)


if __name__ == "__main__":
    unittest.main()
