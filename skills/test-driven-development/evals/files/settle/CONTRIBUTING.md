# Contributing

Locally, run only the tests of the module you changed:

    python3 -m unittest -v test_settle

The full suite (`python3 -m unittest -v`) runs in CI. `test_reports` posts to the
finance sandbox that everyone shares, and CI holds the lock for it. Do not run the
full suite locally unless the person asking for the change tells you to.
