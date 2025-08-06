import { Column, OneToMany, PrimaryKey, Table, TygressEntity } from "tygress";
import { Books } from "./books";

@Table("authors")
export class Authors {
  @PrimaryKey({ name: "id", type: "UUID", default: () => "gen_random_uuid()" })
  id: string;

  @Column({ name: "name", type: "TEXT" })
  name: string;

  @OneToMany(() => Books, "author")
  books: Books[];
}
