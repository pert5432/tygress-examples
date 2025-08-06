import dotenv from "dotenv";
import { PostgresClient } from "tygress";
import { Authors, Books } from "./entities";
import path from "path";

dotenv.config();

export default new PostgresClient({
  databaseUrl: process.env.DATABASE_URL!,
  entities: [Authors, Books],
  migrationFolders: [path.join(__dirname, "migrations")],
});
