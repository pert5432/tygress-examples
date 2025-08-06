import { Column, ManyToOne, PrimaryKey, Table } from "tygress";
import { Authors } from "./authors";

@Table("books")
export class Books {
  @PrimaryKey({ name: "id", type: "UUID", default: () => "gen_random_uuid()" })
  id: number;

  @Column({ name: "author_id", type: "UUID" })
  authorId: string;

  @Column({ name: "title", type: "TEXT" })
  title: string;

  @Column({ name: "released_at", type: "TIMESTAMPTZ" })
  releasedAt: Date;

  @ManyToOne(() => Authors, "books", "authorId")
  author: Authors;
}
