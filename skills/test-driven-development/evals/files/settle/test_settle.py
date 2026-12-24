import unittest

from settle import apply_entries


class ApplyEntriesTest(unittest.TestCase):
    def test_credit_increases_the_balance(self):
        self.assertEqual(apply_entries(100, [("credit", 25)]), 125)


if __name__ == "__main__":
    unittest.main()
