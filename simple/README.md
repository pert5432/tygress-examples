Simple example of how to use Tygress

To launch:

- Copy contents of `.env-example` to `.env` and fill in your real `DATABASE_URL`
- Make sure the database from your `DATABASE_URL` env var exists
- Run migrations with `tygress --config ./src/db.ts migration:run`
- Run `seed` function from `src/seed.ts` if you want some data to play with
- Run `yarn start`
