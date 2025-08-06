import { PostgresConnection } from "tygress";

export const name: string = "1754494202Init";

export const up = async (conn: PostgresConnection): Promise<void> => {
  await conn.query(`
      CREATE TABLE authors (
        id UUID DEFAULT gen_random_uuid() NOT NULL,
        name TEXT NOT NULL,
        CONSTRAINT "authors_pk" PRIMARY KEY ("id")
      );`
    );

  await conn.query(`
      CREATE TABLE books (
        id UUID DEFAULT gen_random_uuid() NOT NULL,
        author_id UUID NOT NULL,
        title TEXT NOT NULL,
        released_at TIMESTAMPTZ NOT NULL,
        CONSTRAINT "books_pk" PRIMARY KEY ("id")
      );`
    );

  await conn.query(`
      ALTER TABLE books
        ADD CONSTRAINT "books_author_fk" FOREIGN KEY ("author_id") REFERENCES "authors" ("id") ON DELETE RESTRICT ON UPDATE RESTRICT;`
    );
};

export const down = async (conn: PostgresConnection): Promise<void> => {
  await conn.query(`
      ALTER TABLE books
        DROP CONSTRAINT "books_author_fk";`
    );

  await conn.query(`
      DROP TABLE books`
    );

  await conn.query(`
      DROP TABLE authors`
    );
};
