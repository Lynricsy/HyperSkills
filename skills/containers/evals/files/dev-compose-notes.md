# orders-dev, open problems

1. Since Ana put `migrate` behind the `tools` profile, `docker compose up` stops with an
   error about `migrate` and starts nothing. `docker compose up api` does the same. Ana
   says the profile is needed: nobody wants a migration on every start.
2. Before that change, a machine with an empty `pgdata` volume behaved oddly on the first
   start. `db` was reported healthy after about two seconds, while the seed scripts
   (roughly 20 s) were still running, and `api` died with `connect ECONNREFUSED
   172.20.0.2:5432`. The second start was always fine. The healthcheck already names the
   user and the database, so we think it is a Docker networking race and plan to add
   `sleep 30` to the api command.
3. Files that `api` creates in the bind mount are owned by root on Linux. Compose prints
   two warnings above the error; nobody has looked at them.
