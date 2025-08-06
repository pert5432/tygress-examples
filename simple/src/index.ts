import DB from "./db";
import { Authors } from "./entities";

const main = async () => {
  console.log(await DB.select(Authors, { joins: { books: true } }));
};

main();
