import DB from "./db";
import { Authors, Books } from "./entities";

export const seed = async () => {
  const { rows: authors } = await DB.insert(
    Authors,
    [{ name: "Gordon Ramsay" }, { name: "Marco Pierre White" }],
    { returning: "*" }
  );

  const [gordon, marco] = authors as [Authors, Authors];

  await DB.insert(Books, [
    {
      authorId: gordon.id,
      title: `Gordon Ramsay's Fast Food Recipes from The F Word`,
      releasedAt: new Date("2007-01-01"),
    },
    {
      authorId: gordon.id,
      title: `Gordon Ramsay Makes It Easy`,
      releasedAt: new Date("2005-01-01"),
    },
    {
      authorId: gordon.id,
      title: `Ramsay in 10: Delicious Recipes Made in Flash`,
      releasedAt: new Date("2021-01-01"),
    },
    {
      authorId: gordon.id,
      title: `Gordon Ramsay's Passion for Seafood`,
      releasedAt: new Date("1999-01-01"),
    },
    {
      authorId: gordon.id,
      title: `Ramsay's Best Menus`,
      releasedAt: new Date("2010-01-01"),
    },

    {
      authorId: marco.id,
      title: `Marco made easy`,
      releasedAt: new Date("2010-01-01"),
    },
    {
      authorId: marco.id,
      title: `The devil in the kitchen`,
      releasedAt: new Date("2013-01-01"),
    },
    {
      authorId: marco.id,
      title: `White heat`,
      releasedAt: new Date("2015-01-01"),
    },
  ]);
};

seed();
