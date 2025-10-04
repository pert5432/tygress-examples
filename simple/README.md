Simple example of how to use Tygress

To launch:

- Copy contents of `.env-example` to `.env` and fill in your real `DATABASE_URL`
- Run `tygress db:create` to create your database
- Run migrations with `tygress migration:run` to make your database match Tygress entities
- Run `npx tsx src/seed.ts` if you want some data to play with
- Run `yarn start`
